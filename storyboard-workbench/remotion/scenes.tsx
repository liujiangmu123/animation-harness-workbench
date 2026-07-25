import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion'
import { BeatChart, findChartBeat } from './charts'
import { HiresText, KARAOKE_NOTE_PREFIX, KaraokeSentence, findKaraokeBeat } from './text-fx'
import { ACCENT, CAPTION_BASE_BOTTOM_PCT, INK, MEDIA_THEME, fitScale, type SceneTheme } from './theme'
import {
  energyOf,
  exitFadeFrames,
  formatSec,
  msToFrame,
  pad2,
  personaOf,
  type RenderBeat,
  type RenderBeatAction,
  type RenderCastMember,
  type RenderNarrationWord,
  type RenderNarrativeRole,
  type RenderScene,
} from './props'
import { TAME_CHARGE_PROGRESS, clamp01, easeInCubic, easeInOutCubic, easeOutCubic, tameTsume } from './easing'
import { PRESS_DUR_FRAMES, accelInterval, accelShrinkFor, pressScaleAt } from './motion-toolkit'

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const EASE_OUT = Easing.out(Easing.cubic)
const EASE_INOUT_QUAD = Easing.inOut(Easing.quad)

/** 缓动曲线形状:与 EasingPersona.fn 同构,t∈[0,1] */
type EaseFn = (t: number) => number

/** 入场:透明度 + 上移,节奏克制;delay 单位帧;ease 缺省 power3.out(人格存在时由其接管曲线) */
function useEnter(delay: number, distance: number, ease?: EaseFn) {
  const frame = useCurrentFrame()
  const progress = interpolate(frame - delay, [0, 14], [0, 1], { ...CLAMP, easing: ease ?? EASE_OUT })
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * distance}px)`,
  }
}

// ---------- beats 驱动的元素分层调度 ----------

export type BeatLayerRole = 'title' | 'main' | 'note'

const TITLE_TARGET = /标题|题目|口号|title|heading|headline/i
const NOTE_TARGET = /标注|注释|注解|说明|备注|脚注|字幕|台词|caption|annotation|subtitle|label/i

/**
 * 把 beat.target(自由文本的元素名)映射到渲染分层:
 * 标题类词 → title(kicker 行),标注/字幕类词 → note(副文/字幕层),
 * 其余(图像/数据/未识别元素)一律落到 main 主视觉层。
 */
export function beatLayerRole(target: string): BeatLayerRole {
  if (TITLE_TARGET.test(target)) return 'title'
  if (NOTE_TARGET.test(target)) return 'note'
  return 'main'
}

const EMPTY_BEATS: RenderBeat[] = []

/** 取某一层命中的节拍(camera 属于全景层,不参与元素分层) */
export function layerBeatsOf(beats: RenderBeat[] | undefined, role: BeatLayerRole): RenderBeat[] {
  if (!beats || beats.length === 0) return EMPTY_BEATS
  const hits = beats.filter((beat) => beat.action !== 'camera' && beatLayerRole(beat.target) === role)
  return hits.length > 0 ? hits : EMPTY_BEATS
}

// ---------- 手感参数与纯函数库(数值口径:docs/research/2026-07-20 两份调研) ----------

/** beats enter 入场窗(秒):snappy 区间 240-400ms 取 320ms;power3.out 前 1/3 时间走完 70% 行程(≥60% 判据) */
export const BEAT_ENTER_SEC = 0.32
/** pop 入场属撞拍族,短配狠:260ms */
export const BEAT_ENTER_POP_SEC = 0.26
/** beats exit 退场窗:入场的 ~75%(退场者不再需要注意力,社区口径 60-75%) */
export const BEAT_EXIT_SEC = 0.24
/** 撞拍脉冲 attack(动画提前起步量,峰值恰落 atMs)与 decay:攻短衰长 ≈ 1:2.8 */
export const PULSE_ATTACK_MS = 100
export const PULSE_DECAY_MS = 280
/** hit-stop 顿帧时长:2-3 帧 @30fps = 66-100ms 取 80ms;全片 ≤2 次的配额把关归 lint,渲染端只执行 */
export const HIT_STOP_MS = 80
/** count 滚动时长 clamp:短于 400ms 沦为闪变,长于 1200ms 被观众视为浪费时间 */
export const COUNT_MIN_MS = 400
export const COUNT_MAX_MS = 1200
export const COUNT_DEFAULT_MS = 800
/** draw 扫入时长(600-900ms 区间取 700ms)与完成时的 settle 回落(1.5% scale,180ms 归位) */
export const DRAW_SWEEP_MS = 700
export const DRAW_SETTLE_MS = 180
export const DRAW_SETTLE_SCALE = 0.015

/**
 * back.out 风格过冲缓动:s=1.2 时过冲 ≈5%,等效阻尼比 ζ≈0.7(标准弹性档,
 * Remotion spring{damping:14,stiffness:100,mass:1} 的 bezier 近似,SSIM 0.95 验证口径)。
 * s>1.4(过冲 >9.5%)趋近廉价区(ζ<0.55 即过冲 >12% 为禁区),本库不提供更大系数。
 */
export function backOut(t: number, s = 1.2): number {
  const x = clamp01(t) - 1
  return 1 + (s + 1) * x * x * x + s * x * x
}

/**
 * 撞拍脉冲包络(0→1→0),峰值恰落 atMs:
 * attack 段(atMs-attackMs → atMs)easeInCubic 加速冲顶——速度峰贴着 atMs,「hit」感落在词上;
 * decay 段(atMs → atMs+decayMs)1-decayEase 快离峰、缓落定(pop 短 settle 长);
 * decayEase 缺省 easeOutCubic,场景带缓动人格时由其接管衰减形状(峰值时刻不受影响)。
 */
export function pulseEnvelopeAt(
  tMs: number,
  atMs: number,
  attackMs: number = PULSE_ATTACK_MS,
  decayMs: number = PULSE_DECAY_MS,
  decayEase: (v: number) => number = easeOutCubic,
): number {
  if (tMs <= atMs - attackMs || tMs >= atMs + decayMs) return 0
  if (tMs <= atMs) return easeInCubic((tMs - (atMs - attackMs)) / attackMs)
  return 1 - decayEase((tMs - atMs) / decayMs)
}

/**
 * hit-stop 判定:emphasize 且 presetId 含 'hit' 或 note 含 '重音'。
 * RenderBeat 已透传 note,Remotion 与 HyperFrames 两端信号一致。
 */
export function isHitBeat(presetId: string, note?: string): boolean {
  if (/hit/i.test(presetId)) return true
  return typeof note === 'string' && note.includes('重音')
}

/** hit-stop 各段幅度:预备下压 1.5%(蓄力)、弹出 +7%、弹出 100ms、落定 260ms */
export const HIT_SQUASH = 0.015
export const HIT_POP_AMP = 0.07
export const HIT_POP_MS = 100
export const HIT_SETTLE_MS = 260

/**
 * hit-stop 顿帧脉冲的 scale 包络:
 * 预备(atMs-attack → atMs)轻微下压蓄力 → 冻结(atMs 起保持 HIT_STOP_MS 完全静止,
 * 即「顿帧」:2-3 帧被偷走的错觉)→ 弹出(easeOutCubic 冲到 1+HIT_POP_AMP)→ 落定回 1。
 */
export function hitStopScaleAt(tMs: number, atMs: number): number {
  const freezeEnd = atMs + HIT_STOP_MS
  const popEnd = freezeEnd + HIT_POP_MS
  const settleEnd = popEnd + HIT_SETTLE_MS
  if (tMs <= atMs - PULSE_ATTACK_MS || tMs >= settleEnd) return 1
  if (tMs <= atMs) return 1 - HIT_SQUASH * easeInCubic((tMs - (atMs - PULSE_ATTACK_MS)) / PULSE_ATTACK_MS)
  if (tMs <= freezeEnd) return 1 - HIT_SQUASH
  if (tMs <= popEnd) return 1 - HIT_SQUASH + (HIT_SQUASH + HIT_POP_AMP) * easeOutCubic((tMs - freezeEnd) / HIT_POP_MS)
  return 1 + HIT_POP_AMP * (1 - easeInOutCubic((tMs - popEnd) / HIT_SETTLE_MS))
}

// ---------- swap 三型 ----------

export type SwapKind = 'morph' | 'slot' | 'cut'

/**
 * swap 类型选择:presetId 前缀/关键词优先,note 关键词兜底;未命中默认 slot
 * (位置继承是替换动作的通用形态,与旧「出+入」行为族最接近)。
 */
export function swapKindOf(presetId: string, note?: string): SwapKind {
  const hint = `${presetId} ${note ?? ''}`
  if (/morph|形变|同物|渐变/i.test(hint)) return 'morph'
  if (/cut|hard|硬切|重音/i.test(hint)) return 'cut'
  return 'slot'
}

export type SwapPose = { opacity: number; translateX: number; scale: number }

const SWAP_IDLE: SwapPose = { opacity: 1, translateX: 0, scale: 1 }
/** swap 各型时长(秒):morph 出/入各 0.26 交叠 0.15;slot 出 0.24 入 0.28;cut 空档 2 帧+脉冲 0.24 */
export const SWAP_MORPH_LEG_SEC = 0.26
export const SWAP_MORPH_OVERLAP_SEC = 0.15
export const SWAP_SLOT_OUT_SEC = 0.24
export const SWAP_SLOT_IN_SEC = 0.28
export const SWAP_CUT_GAP_FRAMES = 2
export const SWAP_CUT_PULSE_SEC = 0.24

/**
 * swap 位姿(纯函数,tMs 为场景毫秒):
 * - morph(同物两态):旧态缩小淡出与新态放大淡入在同一锚点交叠 SWAP_MORPH_OVERLAP_SEC——
 *   单卡素材下新旧两态共用同一 DOM 层,以「透明度 V 谷(最低 0.3,身份不断)+ scale 连续下探回弹」近似,
 *   无位移(位置身份连续);真正的双层 morph 需要替换后素材,能力边界见注。
 * - slot(位置继承):旧态沿出向加速离场,新态从反侧带着同向速度入场(power3.out 减速接住),
 *   两段速度方向一致,读作「同一个槽位换内容」。
 * - cut(硬切+重音脉冲):atMs 起空 2 帧(硬切黑档),随后瞬时全显并以 1+6% 脉冲衰减落定。
 */
export function swapPoseAt(tMs: number, atMs: number, kind: SwapKind, distance: number, fps: number): SwapPose {
  if (tMs < atMs) return SWAP_IDLE
  if (kind === 'morph') {
    const totalMs = (SWAP_MORPH_LEG_SEC * 2 - SWAP_MORPH_OVERLAP_SEC) * 1000
    if (tMs >= atMs + totalMs) return SWAP_IDLE
    const u = (tMs - atMs) / totalMs
    if (u < 0.5) {
      const p = u / 0.5
      return { opacity: 1 - 0.7 * easeInCubic(p), translateX: 0, scale: 1 - 0.05 * easeInOutCubic(p) }
    }
    const p = (u - 0.5) / 0.5
    // 新态以 ζ0.7 档 backOut 回弹到位(峰值 ≈1.0026,felt not seen)
    return { opacity: 0.3 + 0.7 * easeOutCubic(p), translateX: 0, scale: 0.95 + 0.05 * backOut(p) }
  }
  if (kind === 'cut') {
    const gapMs = (SWAP_CUT_GAP_FRAMES / fps) * 1000
    if (tMs < atMs + gapMs) return { opacity: 0, translateX: 0, scale: 1 }
    const p = clamp01((tMs - atMs - gapMs) / (SWAP_CUT_PULSE_SEC * 1000))
    return { opacity: 1, translateX: 0, scale: 1 + 0.06 * (1 - easeOutCubic(p)) }
  }
  // slot
  const outMs = SWAP_SLOT_OUT_SEC * 1000
  const inMs = SWAP_SLOT_IN_SEC * 1000
  if (tMs < atMs + outMs) {
    const p = easeInCubic((tMs - atMs) / outMs)
    return { opacity: 1 - p, translateX: -distance * 0.5 * p, scale: 1 }
  }
  if (tMs < atMs + outMs + inMs) {
    const p = easeOutCubic((tMs - atMs - outMs) / inMs)
    return { opacity: p, translateX: distance * 0.6 * (1 - p), scale: 1 }
  }
  return SWAP_IDLE
}

// ---------- draw 方向与 settle ----------

export type DrawDirection = 'left' | 'right' | 'top' | 'center'

/** draw 扫入方向:presetId/note 关键词选择,默认自左向右 */
export function drawDirectionOf(presetId: string, note?: string): DrawDirection {
  const hint = `${presetId} ${note ?? ''}`
  if (/center|中心|居中|展开/i.test(hint)) return 'center'
  if (/right|从右|右起|rtl/i.test(hint)) return 'right'
  if (/top|从上|上起|下落|down/i.test(hint)) return 'top'
  return 'left'
}

/** draw 扫入的 clip-path:progress 0(全遮)→1(全开) */
export function drawClipPath(progress: number, direction: DrawDirection): string {
  const rest = (1 - clamp01(progress)) * 100
  if (direction === 'right') return `inset(0% 0% 0% ${rest}%)`
  if (direction === 'top') return `inset(0% 0% ${rest}% 0%)`
  if (direction === 'center') return `inset(0% ${rest / 2}% 0% ${rest / 2}%)`
  return `inset(0% ${rest}% 0% 0%)`
}

/** draw 的 scale 包络:扫入期间保持 +1.5%,扫完 180ms 内 easeOutCubic 回落到 1(轻微 settle) */
export function drawScaleAt(tMs: number, atMs: number, sweepMs: number = DRAW_SWEEP_MS): number {
  const sweepEnd = atMs + sweepMs
  if (tMs < sweepEnd) return 1 + DRAW_SETTLE_SCALE
  if (tMs >= sweepEnd + DRAW_SETTLE_MS) return 1
  return 1 + DRAW_SETTLE_SCALE * (1 - easeOutCubic((tMs - sweepEnd) / DRAW_SETTLE_MS))
}

// ---------- count 滚动时长 ----------

/**
 * count 滚动时长 = 读数时长:词表可用时取「atMs 到锚词 endMs」(落定不晚于词尾),
 * 否则退化为到下一节拍的间隔,再退默认 800ms;一律夹在 [400,1200]ms。
 */
export function countRollDurationMs(
  atMs: number,
  beats: RenderBeat[],
  words?: RenderNarrationWord[],
): number {
  const clampMs = (value: number) => Math.min(COUNT_MAX_MS, Math.max(COUNT_MIN_MS, value))
  if (words && words.length > 0) {
    const word = words.find((entry) => entry.endMs > atMs && entry.startMs <= atMs + 300)
    if (word && word.endMs - atMs > 0) return clampMs(word.endMs - atMs)
  }
  let nextAt: number | undefined
  for (const beat of beats) {
    if (beat.atMs > atMs && (nextAt === undefined || beat.atMs < nextAt)) nextAt = beat.atMs
  }
  if (nextAt !== undefined) return clampMs(nextAt - atMs)
  return COUNT_DEFAULT_MS
}

// ---------- 层间错峰 ----------

/** 层级错峰帧数表:同帧组内按层级次序滞后 0/2/5 帧(非等距防「技术延迟感」,带宽 2-6 帧) */
export const LAYER_STAGGER_FRAMES: readonly number[] = [0, 2, 5]
const LAYER_ORDER: Record<BeatLayerRole, number> = { title: 0, main: 1, note: 2 }
/** 错峰豁免:emphasize 峰值必须钉在 atMs(撞拍 impact),count 与读数同步起,camera 不参与分层 */
const STAGGER_EXEMPT: readonly RenderBeatAction[] = ['emphasize', 'count', 'camera']

/**
 * 层间错峰调度:同一触发帧上有 ≥2 个层启动可错峰动作(enter/swap/draw/exit)时,
 * 按 title→main→note 层级给后位层加 2/5 帧 stagger——禁完全同帧齐动(follow-through 原则),
 * 撞拍类(emphasize/count)保持原时刻,宁同帧不迟到。返回该层调整后的节拍表。
 */
export function scheduleLayerBeats(
  beats: RenderBeat[] | undefined,
  role: BeatLayerRole,
  fps: number,
): RenderBeat[] {
  const own = layerBeatsOf(beats, role)
  if (own.length === 0 || !beats) return own
  const frameRoles = new Map<number, Set<BeatLayerRole>>()
  for (const beat of beats) {
    if (STAGGER_EXEMPT.includes(beat.action)) continue
    const frame = msToFrame(beat.atMs, fps)
    const set = frameRoles.get(frame) ?? new Set<BeatLayerRole>()
    set.add(beatLayerRole(beat.target))
    frameRoles.set(frame, set)
  }
  let changed = false
  const scheduled = own.map((beat) => {
    if (STAGGER_EXEMPT.includes(beat.action)) return beat
    const roles = frameRoles.get(msToFrame(beat.atMs, fps))
    if (!roles || roles.size < 2) return beat
    const rank = [...roles].sort((a, b) => LAYER_ORDER[a] - LAYER_ORDER[b]).indexOf(role)
    const offset = LAYER_STAGGER_FRAMES[Math.min(Math.max(rank, 0), LAYER_STAGGER_FRAMES.length - 1)]
    if (offset <= 0) return beat
    changed = true
    return { ...beat, atMs: beat.atMs + (offset * 1000) / fps }
  })
  return changed ? scheduled : own
}

export type BeatLayerDefaults = {
  /** 该层无 enter 节拍时的默认入场延迟(帧) */
  delay: number
  /** 入场位移距离(px) */
  distance: number
  /** 'none':无节拍时保持静止不做默认入场(用于素材图像层,保持 V2 现状) */
  mode?: 'rise' | 'none'
  /** count 节拍找不到可滚动数字时退化为 emphasize 脉冲 */
  countAsEmphasize?: boolean
  /** 场景缓动人格曲线(personaOf(scene)?.fn):接管入场进度与撞拍衰减;缺省保持既有曲线 */
  ease?: EaseFn
}

/**
 * 把某一层命中的 beats 换算为当前帧样式(与 MotionShell 同一套插值口径):
 * - enter:atMs 前隐藏,atMs 起 240-400ms snappy 入场(前载 power3.out 级,前 1/3 时间 ≥60% 行程),
 *   presetId 按前缀族选动画(pop=ζ0.7 档 backOut 回弹/blur/mask|draw/默认上移淡入);
 *   落定后所有通道回到静止值,文字入场后无持续漂移(可读性优先);
 * - emphasize:攻短衰长的撞拍脉冲,attack 提前 100ms 起步使峰值恰落 atMs;
 *   presetId 含 'hit' 时走 hit-stop:atMs 处冻结 2-3 帧后弹出(note 信号只在 GSAP 端可用,能力边界);
 *   emp-shake 前缀为横向抖动,峰值位移同样钉在 atMs(cos 起振)并衰减;
 * - exit:atMs 起 0.24s 加速退场并保持隐藏(退:入 ≈ 0.75);
 * - swap:三型(morph/slot/cut,swapKindOf 按 presetId 关键词选择)——单卡素材拿不到替换后内容,
 *   三型均以 title/note/main 单层近似(详见 swapPoseAt 注释),真替换需双层素材,能力边界;
 * - draw:clip-path 按方向(drawDirectionOf)扫入 700ms power2.inOut,完成时 1.5% scale 轻微 settle;
 * - count:数字滚动由 useBeatCountText 处理文本,此处仅在退化时按 emphasize 脉冲。
 * 无 enter 节拍时维持默认入场节奏(与 V2 useEnter 完全同参),保证未被节拍点名的层不变。
 */
export function useBeatLayerStyle(layerBeats: RenderBeat[], defaults: BeatLayerDefaults): CSSProperties {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const ms = (frame * 1000) / fps
  const distance = defaults.distance
  let opacity = 1
  let translateX = 0
  let translateY = 0
  let scale = 1
  let clipPath: string | undefined
  let filter: string | undefined

  // 人格曲线接管入场进度形状;缺省(旧数据)保持 power3.out,逐帧不变
  const enterEase = defaults.ease ?? EASE_OUT
  const enter = layerBeats.find((beat) => beat.action === 'enter')
  if (enter) {
    const startF = msToFrame(enter.atMs, fps)
    const preset = enter.presetId
    const enterSec = preset.startsWith('ent-pop') ? BEAT_ENTER_POP_SEC : BEAT_ENTER_SEC
    const window = Math.max(2, Math.round(fps * enterSec))
    const progress = interpolate(frame, [startF, startF + window], [0, 1], { ...CLAMP, easing: enterEase })
    if (preset.startsWith('ent-pop')) {
      // 受控弹性:backOut(1.2) ≈ ζ0.7(过冲 5% 施于 0.85→1 行程,视觉过冲 ≈0.8%),替代无弹的线性 pop;
      // 场景带人格时由人格曲线接管弹出形状
      const linear = interpolate(frame, [startF, startF + window], [0, 1], CLAMP)
      scale *= 0.85 + 0.15 * (defaults.ease ?? backOut)(linear)
      opacity *= interpolate(frame, [startF, startF + Math.max(2, Math.round(window * 0.6))], [0, 1], CLAMP)
    } else if (preset.startsWith('ent-blur')) {
      filter = `blur(${(1 - progress) * 8}px)`
      opacity *= progress
    } else if (preset.startsWith('ent-mask') || preset.startsWith('ent-draw')) {
      clipPath = `inset(0% ${(1 - progress) * 100}% 0% 0%)`
    } else {
      translateY += (1 - progress) * distance
      opacity *= progress
    }
  } else if (defaults.mode !== 'none') {
    const progress = interpolate(frame - defaults.delay, [0, 14], [0, 1], { ...CLAMP, easing: enterEase })
    opacity *= progress
    translateY += (1 - progress) * distance
  }

  for (const beat of layerBeats) {
    const emphasizeLike =
      beat.action === 'emphasize' || (beat.action === 'count' && defaults.countAsEmphasize === true)
    if (!emphasizeLike) continue
    // karaoke 载荷节拍:逐词填色本身就是强调本体(type-rhythm-sync 纪律「字不动、属性动」),
    // 跳过整层脉冲,避免填色与 scale 撞拍双重强调
    if (beat.note.trim().startsWith(KARAOKE_NOTE_PREFIX)) continue
    if (beat.action === 'emphasize' && isHitBeat(beat.presetId, beat.note)) {
      // hit-stop:预备下压→atMs 冻结 2-3 帧→弹出落定;语义配额(全片 ≤2 次)把关在 lint,此处只执行
      scale *= hitStopScaleAt(ms, beat.atMs)
      continue
    }
    if (beat.presetId.startsWith('emp-shake')) {
      // 抖动峰值钉在 atMs:cos 起振首帧即最大位移(impact),随包络衰减
      const shakeMs = 400
      const p = (ms - beat.atMs) / shakeMs
      if (p >= 0 && p < 1) translateX += Math.cos(p * Math.PI * 5) * 6 * (1 - p)
      continue
    }
    // 撞拍脉冲:attack 提前 100ms 起步,scale 峰值(1.06)恰落 atMs,decay 280ms 落定(人格曲线可换衰减形状)
    scale *= 1 + 0.06 * pulseEnvelopeAt(ms, beat.atMs, PULSE_ATTACK_MS, PULSE_DECAY_MS, defaults.ease ?? easeOutCubic)
    // press 触底回弹(shotcraft 发牌触地参数):脉冲衰减归位瞬间再下探 0.4% 并 2 帧弹回,「落稳被按了一下」的触感
    scale *= pressScaleAt(ms, beat.atMs + PULSE_DECAY_MS, (PRESS_DUR_FRAMES / fps) * 1000)
  }

  const swap = layerBeats.find((beat) => beat.action === 'swap')
  if (swap) {
    const pose = swapPoseAt(ms, swap.atMs, swapKindOf(swap.presetId, swap.note), distance, fps)
    opacity *= pose.opacity
    translateX += pose.translateX
    scale *= pose.scale
  }

  const draw = layerBeats.find((beat) => beat.action === 'draw')
  if (draw) {
    const startF = msToFrame(draw.atMs, fps)
    const window = Math.max(2, Math.round(fps * (DRAW_SWEEP_MS / 1000)))
    // 600-900ms 扫入配 power2.inOut(速度峰在中段,「描画」应匀称而非爆发)
    const p = interpolate(frame, [startF, startF + window], [0, 1], { ...CLAMP, easing: EASE_INOUT_QUAD })
    clipPath = drawClipPath(p, drawDirectionOf(draw.presetId, draw.note))
    scale *= drawScaleAt(ms, draw.atMs)
  }

  const exit = layerBeats.find((beat) => beat.action === 'exit')
  if (exit) {
    const startF = msToFrame(exit.atMs, fps)
    const window = Math.max(2, Math.round(fps * BEAT_EXIT_SEC))
    const p = interpolate(frame, [startF, startF + window], [0, 1], { ...CLAMP, easing: Easing.in(Easing.quad) })
    opacity *= 1 - p
    translateY += -10 * p
  }

  const style: CSSProperties = {
    opacity,
    transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
  }
  if (clipPath) style.clipPath = clipPath
  if (filter) style.filter = filter
  return style
}

/** beats 分层容器:把某一层的节拍样式套在任意子树上(fill 时铺满父容器) */
export function BeatLayer({
  beats,
  defaults,
  fill,
  children,
}: {
  beats: RenderBeat[]
  defaults: BeatLayerDefaults
  fill?: boolean
  children: ReactNode
}) {
  const style = useBeatLayerStyle(beats, defaults)
  if (fill) return <AbsoluteFill style={style}>{children}</AbsoluteFill>
  return <div style={style}>{children}</div>
}

/** camera 节拍:每次触发推近一档(scale +0.05)并交替平移方向,模拟 Ken Burns 转折点 */
export function BeatCamera({ beats, children }: { beats: RenderBeat[] | undefined; children: ReactNode }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const cams = (beats ?? []).filter((beat) => beat.action === 'camera')
  if (cams.length === 0) return <AbsoluteFill>{children}</AbsoluteFill>
  let scale = 1
  let translateX = 0
  cams.forEach((beat, index) => {
    const startF = msToFrame(beat.atMs, fps)
    const window = Math.max(2, Math.round(fps * 0.8))
    const p = interpolate(frame, [startF, startF + window], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) })
    scale += 0.05 * p
    translateX += (index % 2 === 0 ? -1 : 1) * 8 * p
  })
  scale = Math.min(scale, 1.18)
  return <AbsoluteFill style={{ transform: `translateX(${translateX}px) scale(${scale})` }}>{children}</AbsoluteFill>
}

const NUMBER_RE = /\d+(?:\.\d+)?/

/** 文本是否含可供 count 节拍滚动的数字 */
export function hasCountableNumber(text: string): boolean {
  return NUMBER_RE.test(text)
}

/**
 * count 节拍:文本首个数字从 0 滚到原值;无 count 节拍或无数字时原样返回。
 * 滚动时长=读数时长(countRollDurationMs:词表→相邻节拍→默认 800ms,夹 [400,1200]ms);
 * 消费端文本容器须配 tabular-nums(等宽数字)防滚动抖动。
 */
export function useBeatCountText(text: string, layerBeats: RenderBeat[], words?: RenderNarrationWord[]): string {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const count = layerBeats.find((beat) => beat.action === 'count')
  if (!count) return text
  const match = NUMBER_RE.exec(text)
  if (!match || match.index === undefined) return text
  const target = parseFloat(match[0])
  const decimals = (match[0].split('.')[1] || '').length
  const startF = msToFrame(count.atMs, fps)
  const durationMs = countRollDurationMs(count.atMs, layerBeats, words)
  const window = Math.max(2, Math.round(fps * (durationMs / 1000)))
  const progress = interpolate(frame, [startF, startF + window], [0, 1], { ...CLAMP, easing: EASE_OUT })
  const value = (target * progress).toFixed(decimals)
  return text.slice(0, match.index) + value + text.slice(match.index + match[0].length)
}

// ---------- 字幕排印纪律:行宽/行数/停留/字号阶梯(常量抽取,数值与既有实现逐字节一致) ----------

/** 字幕最多行数:3 行以上开始遮挡画面主体(流媒体中文字幕惯例 1-2 行,排版卡容忍到 3) */
export const CAPTION_MAX_LINES = 3
/** a-roll 居中口播字幕单行舒适字数:3.9vmin 字号 × 84% 可用行宽实测 ≈14 全角字/行 */
export const CAPTION_AROLL_LINE_CHARS = 14
/** a-roll 舒适总字数 = 3 行 × 14 字;超出经 fitScale 平方根降字号 */
export const CAPTION_AROLL_COMFORT_CHARS = CAPTION_MAX_LINES * CAPTION_AROLL_LINE_CHARS
/** b-roll 左下字幕条字号更小(3vmin),单行 ≈17 字;52 沿用既有值(≈3 行×17.3 字)保证旧渲染不变 */
export const CAPTION_BROLL_COMFORT_CHARS = 52
/** 字号收缩下限:低于 0.58 倍的字幕在竖屏观看距离下不可读 */
export const CAPTION_MIN_FIT_SCALE = 0.58
/** 中文字幕读速(全角字/秒):流媒体字幕纪律 4-5 字/s 取中值 */
export const CAPTION_READ_CHARS_PER_SEC = 4.5
/** 字幕最短停留(秒):再短的字幕也要停足 1.5s(人眼注意捕获 + 读取的下限) */
export const CAPTION_MIN_DWELL_SEC = 1.5

/**
 * 字幕最短停留时长(秒,纯函数):max(1.5s, 字数/4.5)。
 * 渲染端时长权威是 durationSec/narration,此函数供上游(编排/lint)校验镜头时长
 * 是否停得住字幕;渲染端不据此改时长。
 */
export function captionMinDwellSec(charCount: number): number {
  const chars = Number.isFinite(charCount) && charCount > 0 ? charCount : 0
  return Math.max(CAPTION_MIN_DWELL_SEC, chars / CAPTION_READ_CHARS_PER_SEC)
}

/**
 * 字号阶梯(vmin 倍数,与各场景组件内联值一致):
 * hook 巨字 → a-roll 台词 → b-roll 画面设想 → a-roll 字幕 → b-roll 字幕条 → hook 副题 → 副文 → kicker → 页脚,
 * 严格递减;顶部两级比值 ≥1.5(大字场景的显著阶差),其余相邻比 ≈1.1-1.3。
 */
export const TYPE_SCALE_VMIN = {
  hookTitle: 8.4,
  arollBody: 5.4,
  brollBody: 4.6,
  captionARoll: 3.9,
  captionBRoll: 3,
  hookSubtitle: 2.7,
  note: 2.5,
  kicker: 2.1,
  meta: 1.9,
} as const

// ---------- 逐词字幕(karaoke) ----------

/**
 * 逐词字幕:整句始终完整显示(非打字机),当前词按帧换算毫秒落区间高亮为强调色。
 * 相邻拉丁词间补空格,中文词直接连排。
 */
export function KaraokeText({ words, accent }: { words: RenderNarrationWord[]; accent: string }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const ms = (frame * 1000) / fps
  return (
    <>
      {words.map((word, index) => {
        const active = ms >= word.startMs && ms < word.endMs
        const next = words[index + 1]
        const gap = next && /[A-Za-z0-9]$/.test(word.text) && /^[A-Za-z0-9]/.test(next.text) ? ' ' : ''
        return (
          <span key={`${index}-${word.startMs}`} style={active ? { color: accent } : undefined}>
            {word.text + gap}
          </span>
        )
      })}
    </>
  )
}

/**
 * 旁白词渲染选择件(karaoke: 载荷接入点,模仿 chart: 的解析接入模式):
 * 节拍表任意节拍 note 命中 karaoke: 载荷 → 金句子段逐词填色(KaraokeSentence,
 * 窗内词双层填色三式、窗外词保持旧高亮);无载荷 → 旧版整句常显+当前词变色,逐帧不变。
 * 载荷词与 narration.words 同时间系(镜头绝对毫秒),无需 atMs 偏移,故不受层间错峰影响。
 */
function NarrationText({
  beats,
  words,
  primary,
  muted,
  accent,
}: {
  beats: RenderBeat[]
  words: RenderNarrationWord[]
  primary: string
  muted: string
  accent: string
}) {
  const karaoke = findKaraokeBeat(beats)
  if (karaoke) {
    return <KaraokeSentence words={words} payload={karaoke.payload} primary={primary} muted={muted} accent={accent} />
  }
  return <KaraokeText words={words} accent={accent} />
}

/** 出场:场景最后几帧整体淡出并轻微上移(帧窗与間拍冻结点共用 exitFadeFrames 口径) */
function useExit() {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const window = exitFadeFrames(durationInFrames)
  const progress = interpolate(frame, [durationInFrames - window, durationInFrames], [0, 1], CLAMP)
  return {
    opacity: 1 - progress,
    transform: `translateY(${progress * -10}px)`,
  }
}

function ExitGroup({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const exit = useExit()
  return (
    <div style={{ position: 'absolute', inset: 0, ...exit, ...style }}>
      {children}
    </div>
  )
}

/**
 * 叙事角色 → 角标文案与色:词表与 lib/science/schemas 的 NARRATIVE_ROLE_LABELS 一致。
 * 渲染端本地重定义(组合 bundle 不引入 zod/schemas 依赖),两处如增删角色需同步。
 */
export const NARRATIVE_ROLE_BADGES: Record<RenderNarrativeRole, { label: string; color: string }> = {
  hook: { label: '钩子', color: '#ff5a36' },
  problem: { label: '认知缺口', color: '#f2a33c' },
  explain: { label: '解释', color: '#11a8be' },
  analogy: { label: '类比', color: '#8e6fe8' },
  evidence: { label: '证据', color: '#2fae6b' },
  summary: { label: '总结', color: '#4a90d9' },
  cta: { label: '行动引导', color: '#e4577f' },
}

/** 叙事角色色角标:kicker 行右侧的小色点 + 角色名;role 缺省(旧 props)不渲染,排版不变 */
function NarrativeRoleTag({ role, vmin }: { role?: RenderNarrativeRole; vmin: number }) {
  if (!role) return null
  const badge = NARRATIVE_ROLE_BADGES[role]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: vmin * 0.7,
        fontSize: vmin * TYPE_SCALE_VMIN.kicker,
        fontWeight: 700,
        letterSpacing: vmin * 0.2,
        color: badge.color,
      }}
    >
      <span style={{ width: vmin * 0.9, height: vmin * 0.9, borderRadius: '50%', background: badge.color, flexShrink: 0 }} />
      {badge.label}
    </span>
  )
}

/** 角色名标签行:无素材占位卡显示该镜锁定的角色(克制原则:仅姓名,外观细节只进提示词不进画面) */
function CastLabels({ cast, vmin, theme }: { cast?: RenderCastMember[]; vmin: number; theme: SceneTheme }) {
  if (!cast || cast.length === 0) return null
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: vmin * 1.1 }}>
      {cast.map((member, index) => (
        <span
          key={`${index}-${member.name}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: vmin * 0.8,
            padding: `${vmin * 0.5}px ${vmin * 1.4}px`,
            border: `1px solid ${theme.line}`,
            borderRadius: vmin * 2.4,
            fontSize: vmin * TYPE_SCALE_VMIN.meta,
            color: theme.muted,
          }}
        >
          <span
            style={{ width: vmin * 0.8, height: vmin * 0.8, borderRadius: '50%', background: theme.accent ?? ACCENT, flexShrink: 0 }}
          />
          {member.name}
        </span>
      ))}
    </div>
  )
}

/** 强调色小色块 + 标签文字的 kicker 章 */
function Kicker({ text, vmin, dark, accent }: { text: string; vmin: number; dark: boolean; accent?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: vmin * 1.3 }}>
      <div style={{ width: vmin * 3.4, height: vmin * 1.15, background: accent ?? ACCENT }} />
      <span
        style={{
          fontSize: vmin * TYPE_SCALE_VMIN.kicker,
          fontWeight: 700,
          letterSpacing: vmin * 0.42,
          color: dark ? 'rgba(244,248,249,0.78)' : 'rgba(21,27,30,0.72)',
        }}
      >
        {text}
      </span>
    </div>
  )
}

function clampLines(lines: number): CSSProperties {
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lines,
    overflow: 'hidden',
  }
}

type LayoutProps = { scene: RenderScene; theme: SceneTheme; vmin: number; sequence: number }

/**
 * 片头 hook 卡:大号标题 + 强调色块;可叠在素材之上。
 * 高能量场景标题走「大字砸入+停帧」:タメツメ缓动下巨字缓慢逼近(蓄)、瞬间砸落到位(爆),
 * 落定后完全静止;非高能量保持上移淡入,场景带缓动人格时由人格曲线接管
 * (高能量的砸入曲线同样可被显式人格覆盖,如 resolute 的 expo 砸落)。
 */
/**
 * hook 高能砸入的起始 scale(1.5 → 1),同时是标题 HiresText 的预栅格化倍率口径:
 * 砸入期标题被放大到 1.5 倍,合成层若按布局尺寸栅格化会先降采样后放大(发糊,
 * hires-rasterize-3d-text 卡根因),故标题以 1.5 倍字号预渲染再缩回装配。
 */
export const HOOK_SLAM_MAX_SCALE = 1.5

export function HookScene({ scene, theme, vmin, overMedia }: LayoutProps & { overMedia: boolean }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const title = scene.scriptText.trim() || scene.visualPrompt.trim() || '开场'
  const subtitle = scene.scriptText.trim() ? scene.visualPrompt.trim() : ''
  const persona = personaOf(scene)
  const kicker = useEnter(0, vmin * 2.2)
  const heading = useEnter(5, vmin * 3, persona?.fn)
  const slam = energyOf(scene) === 'high'
  const slamT = interpolate(frame, [3, 3 + Math.max(6, Math.round(fps * 0.6))], [0, 1], CLAMP)
  // 显式人格覆盖砸入曲线;缺省(含启发式 high)仍走タメツメ,旧数据逐帧不变
  const slamP = persona ? persona.fn(slamT) : tameTsume(slamT)
  const slamStyle: CSSProperties = {
    opacity: Math.min(1, slamP / TAME_CHARGE_PROGRESS),
    transform: `translateY(${(1 - slamP) * -vmin * 2.4}px) scale(${1 + (1 - slamP) * 0.5})`,
  }
  const headingStyle = slam ? slamStyle : heading
  const barProgress = interpolate(frame - 9, [0, 16], [0, 1], { ...CLAMP, easing: EASE_OUT })
  const sub = useEnter(13, vmin * 2.2)
  const scale = fitScale(title.length, 26, 0.44)
  const textColor = overMedia ? '#f4f8f9' : theme.text
  const accent = theme.accent ?? ACCENT
  return (
    <ExitGroup>
      <div
        style={{
          position: 'absolute',
          left: '7%',
          right: '7%',
          top: '12%',
          bottom: '13%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: vmin * 3.2,
        }}
      >
        <div style={kicker}>
          <Kicker text="开场" vmin={vmin} dark={overMedia || theme.dark} accent={accent} />
        </div>
        {/* 砸入动画(外层 headingStyle 的 scale 1.5→1)配 HiresText:标题按目标最大
            scale 预渲染高分辨率再缩回,放大期字形不发糊;非高能场景 maxScale=1 自动单层 */}
        <div style={headingStyle}>
          <HiresText
            maxScale={slam ? HOOK_SLAM_MAX_SCALE : 1}
            style={{
              ...clampLines(4),
              fontSize: vmin * TYPE_SCALE_VMIN.hookTitle * scale,
              lineHeight: 1.24,
              fontWeight: 800,
              letterSpacing: vmin * 0.1,
              color: textColor,
              fontFamily: theme.displayFont,
              textShadow: overMedia ? '0 2px 22px rgba(10,14,16,0.6)' : undefined,
            }}
          >
            {title}
          </HiresText>
        </div>
        <div
          style={{
            width: `${barProgress * 24 * Math.max(0.6, scale)}%`,
            height: vmin * 1.2,
            background: accent,
          }}
        />
        {subtitle ? (
          <div
            style={{
              ...sub,
              ...clampLines(2),
              fontSize: vmin * TYPE_SCALE_VMIN.hookSubtitle,
              lineHeight: 1.6,
              maxWidth: '82%',
              color: overMedia ? 'rgba(244,248,249,0.72)' : theme.muted,
              textShadow: overMedia ? '0 1px 10px rgba(10,14,16,0.55)' : undefined,
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    </ExitGroup>
  )
}

/** a-roll 无素材:台词大字居中偏左,底部保留字幕安全区;有 narration.words 时正文逐词高亮,
 *  节拍携带 karaoke: 载荷时金句子段升级为逐词填色(与 chart: 同为 note 载荷接入模式) */
export function ARollScene({ scene, theme, vmin, sequence }: LayoutProps) {
  const { fps } = useVideoConfig()
  const text = scene.scriptText.trim() || scene.visualPrompt.trim() || '(待补台词)'
  const words = scene.narration?.words ?? []
  const ease = personaOf(scene)?.fn
  const titleBeats = scheduleLayerBeats(scene.beats, 'title', fps)
  const mainBeats = scheduleLayerBeats(scene.beats, 'main', fps)
  const noteBeats = scheduleLayerBeats(scene.beats, 'note', fps)
  const label = useBeatLayerStyle(titleBeats, { delay: 0, distance: vmin * 2, ease })
  const body = useBeatLayerStyle(mainBeats, {
    delay: 6,
    distance: vmin * 2.8,
    countAsEmphasize: !hasCountableNumber(text),
    ease,
  })
  const meta = useBeatLayerStyle(noteBeats, { delay: 12, distance: vmin * 1.6, ease })
  const countedText = useBeatCountText(text, mainBeats, words)
  // 主层节拍 note 携带 chart: 载荷时,渲染数据图表代替台词占位块(动画起点=beat 时刻)
  const chart = findChartBeat(mainBeats)
  const scale = fitScale(text.length, 52, 0.48)
  const accent = theme.accent ?? ACCENT
  return (
    <ExitGroup>
      <div
        style={{
          position: 'absolute',
          left: '7%',
          right: '7%',
          top: '11%',
          bottom: '13%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: vmin * 3,
        }}
      >
        <div style={{ ...label, display: 'flex', alignItems: 'center', gap: vmin * 2 }}>
          <Kicker text="口播" vmin={vmin} dark={theme.dark} accent={accent} />
          <NarrativeRoleTag role={scene.narrativeRole} vmin={vmin} />
        </div>
        <div style={{ display: 'flex', gap: vmin * 2.6, alignItems: 'stretch', ...body }}>
          <div style={{ width: vmin * 0.7, background: accent, flexShrink: 0 }} />
          {chart ? (
            <BeatChart payload={chart.payload} atMs={chart.beat.atMs} theme={theme} vmin={vmin} />
          ) : (
            <div
              style={{
                ...clampLines(8),
                fontSize: vmin * TYPE_SCALE_VMIN.arollBody * scale,
                lineHeight: 1.55,
                fontWeight: 700,
                color: theme.text,
                maxWidth: '86%',
                // count 滚动用等宽数字防逐帧宽度抖动(对中文排版无副作用)
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {words.length > 0 ? (
                <NarrationText
                  beats={scene.beats ?? []}
                  words={words}
                  primary={theme.text}
                  muted={theme.muted}
                  accent={accent}
                />
              ) : (
                countedText
              )}
            </div>
          )}
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: vmin * 1.8 }}>
          <CastLabels cast={scene.cast} vmin={vmin} theme={theme} />
          <div
            style={{
              ...meta,
              fontSize: vmin * TYPE_SCALE_VMIN.meta,
              letterSpacing: vmin * 0.24,
              color: theme.faint,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            第 {pad2(sequence)} 镜 · A-ROLL · {formatSec(scene.durationSec)}
          </div>
        </div>
      </div>
    </ExitGroup>
  )
}

/**
 * b-roll 无素材:画面设想排版卡,含巨型序号做版面记忆点。
 * beats 分层:title=kicker 行、main=画面设想主文本、note=台词副文;
 * count 节拍滚动主文本首个数字,narration.words 存在时台词副文逐词高亮。
 */
export function BRollScene({ scene, theme, vmin, sequence }: LayoutProps) {
  const { fps } = useVideoConfig()
  const visual = scene.visualPrompt.trim()
  const script = scene.scriptText.trim()
  const main = visual || script || '(待补画面设想)'
  const secondary = visual ? script : ''
  const words = scene.narration?.words ?? []
  const ease = personaOf(scene)?.fn
  const titleBeats = scheduleLayerBeats(scene.beats, 'title', fps)
  const mainBeats = scheduleLayerBeats(scene.beats, 'main', fps)
  const noteBeats = scheduleLayerBeats(scene.beats, 'note', fps)
  const label = useBeatLayerStyle(titleBeats, { delay: 0, distance: vmin * 2, ease })
  const body = useBeatLayerStyle(mainBeats, {
    delay: 6,
    distance: vmin * 2.8,
    countAsEmphasize: !hasCountableNumber(main),
    ease,
  })
  const foot = useBeatLayerStyle(noteBeats, { delay: 13, distance: vmin * 2, ease })
  const countedMain = useBeatCountText(main, mainBeats, words)
  // 主层节拍 note 携带 chart: 载荷时,渲染数据图表代替画面设想占位块(动画起点=beat 时刻)
  const chart = findChartBeat(mainBeats)
  const scale = fitScale(main.length, 64, 0.5)
  return (
    <ExitGroup>
      <div
        style={{
          position: 'absolute',
          right: '4%',
          top: '5%',
          fontSize: vmin * 24,
          fontWeight: 800,
          lineHeight: 1,
          color: theme.panel,
          fontFamily: theme.displayFont,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {pad2(sequence)}
      </div>
      <div
        style={{
          position: 'absolute',
          left: '7%',
          right: '7%',
          top: '11%',
          bottom: '13%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: vmin * 3,
        }}
      >
        <div style={{ ...label, display: 'flex', alignItems: 'center', gap: vmin * 2 }}>
          <Kicker text="画面设想" vmin={vmin} dark={theme.dark} accent={theme.accent} />
          <NarrativeRoleTag role={scene.narrativeRole} vmin={vmin} />
        </div>
        {chart ? (
          <div style={{ ...body, maxWidth: '88%' }}>
            <BeatChart payload={chart.payload} atMs={chart.beat.atMs} theme={theme} vmin={vmin} />
          </div>
        ) : (
          <div
            style={{
              ...body,
              ...clampLines(6),
              fontSize: vmin * TYPE_SCALE_VMIN.brollBody * scale,
              lineHeight: 1.6,
              fontWeight: 650,
              color: theme.text,
              maxWidth: '88%',
              // count 滚动用等宽数字防逐帧宽度抖动(对中文排版无副作用)
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {countedMain}
          </div>
        )}
        {secondary ? (
          <div style={{ ...foot, display: 'flex', flexDirection: 'column', gap: vmin * 1.4, maxWidth: '80%' }}>
            <div style={{ height: 1, background: theme.line }} />
            <div style={{ ...clampLines(CAPTION_MAX_LINES), fontSize: vmin * TYPE_SCALE_VMIN.note, lineHeight: 1.7, color: theme.muted }}>
              台词:
              {words.length > 0 ? (
                <NarrationText
                  beats={scene.beats ?? []}
                  words={words}
                  primary={theme.text}
                  muted={theme.muted}
                  accent={theme.accent ?? ACCENT}
                />
              ) : (
                secondary
              )}
            </div>
          </div>
        ) : null}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: vmin * 1.8 }}>
          <CastLabels cast={scene.cast} vmin={vmin} theme={theme} />
          <div
            style={{
              fontSize: vmin * TYPE_SCALE_VMIN.meta,
              letterSpacing: vmin * 0.24,
              color: theme.faint,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            第 {pad2(sequence)} 镜 · B-ROLL · {formatSec(scene.durationSec)}
          </div>
        </div>
      </div>
    </ExitGroup>
  )
}

/**
 * 有素材场景的字幕层:a-roll 居中口播字幕,b-roll 左下角字幕条;有 narration.words 时逐词高亮,
 * 节拍携带 karaoke: 载荷时金句子段升级为逐词填色(NarrationText 分发)。
 * 折行由 CSS 按容器宽度自动完成,排印纪律经常量参数化:最多 CAPTION_MAX_LINES 行、
 * 舒适字数(CAPTION_*_COMFORT_CHARS)以内保持满字号、超出走 fitScale 平方根收缩到下限;
 * bottomPct 为字幕底边距(占画高 %),letterbox 开启时由 captionBottomPct 抬升出黑边。
 */
export function MediaCaption({
  scene,
  vmin,
  accent,
  bottomPct = CAPTION_BASE_BOTTOM_PCT,
}: {
  scene: RenderScene
  vmin: number
  accent?: string
  bottomPct?: number
}) {
  const { fps } = useVideoConfig()
  const text = scene.scriptText.trim() || (scene.rollType === 'b-roll' ? scene.visualPrompt.trim() : '')
  const noteBeats = scheduleLayerBeats(scene.beats, 'note', fps)
  const enter = useBeatLayerStyle(noteBeats, { delay: 4, distance: vmin * 1.8, ease: personaOf(scene)?.fn })
  if (!text) return null
  const words = scene.narration?.words ?? []
  const highlight = accent ?? ACCENT
  const content =
    words.length > 0 ? (
      <NarrationText
        beats={scene.beats ?? []}
        words={words}
        primary={MEDIA_THEME.text}
        muted={MEDIA_THEME.muted}
        accent={highlight}
      />
    ) : (
      text
    )
  if (scene.rollType === 'a-roll') {
    const scale = fitScale(text.length, CAPTION_AROLL_COMFORT_CHARS, CAPTION_MIN_FIT_SCALE)
    return (
      <ExitGroup>
        <div
          style={{
            position: 'absolute',
            left: '8%',
            right: '8%',
            bottom: `${bottomPct}%`,
            display: 'flex',
            justifyContent: 'center',
            ...enter,
          }}
        >
          <div
            style={{
              ...clampLines(CAPTION_MAX_LINES),
              fontSize: vmin * TYPE_SCALE_VMIN.captionARoll * scale,
              lineHeight: 1.5,
              fontWeight: 650,
              textAlign: 'center',
              color: '#f7fafb',
              textShadow: '0 2px 14px rgba(10,14,16,0.72)',
            }}
          >
            {content}
          </div>
        </div>
      </ExitGroup>
    )
  }
  const scale = fitScale(text.length, CAPTION_BROLL_COMFORT_CHARS, CAPTION_MIN_FIT_SCALE)
  return (
    <ExitGroup>
      <div style={{ position: 'absolute', left: '6%', right: '10%', bottom: `${bottomPct}%`, display: 'flex', ...enter }}>
        <div
          style={{
            display: 'flex',
            gap: vmin * 1.6,
            background: 'rgba(20,24,27,0.66)',
            padding: `${vmin * 1.7}px ${vmin * 2.4}px`,
            borderRadius: vmin * 0.8,
            maxWidth: '100%',
          }}
        >
          <div style={{ width: vmin * 0.55, background: accent ?? ACCENT, flexShrink: 0, borderRadius: vmin * 0.3 }} />
          <div
            style={{
              ...clampLines(CAPTION_MAX_LINES),
              fontSize: vmin * TYPE_SCALE_VMIN.captionBRoll * scale,
              lineHeight: 1.55,
              fontWeight: 600,
              color: '#f4f8f9',
            }}
          >
            {content}
          </div>
        </div>
      </div>
    </ExitGroup>
  )
}

/** 片尾参考来源页:2 秒,逐条浮现 */
export function SourcesPage({ sources, vmin, accent }: { sources: string[]; vmin: number; accent?: string }) {
  const frame = useCurrentFrame()
  const heading = useEnter(0, vmin * 2.4)
  const shown = sources.slice(0, 10)
  const overflow = sources.length - shown.length
  const itemScale = fitScale(shown.length + (overflow > 0 ? 1 : 0), 6, 0.62)
  // 群体入场硬加速节拍(shotcraft 发牌间隔收缩公式):首间隔 3 帧等差收缩到末间隔 1 帧,
  // 越后越快的连发感;等差和恰等于旧等间隔 2f 方案的总窗 2·(n−1) 帧,首条与末条时刻不变。
  // 条目不足 3(无从收缩)时回退旧等间隔,视觉基线不动。
  const enterShrink = accelShrinkFor(shown.length, 3, 1)
  const enterOffset = (index: number) => (enterShrink > 0 ? accelInterval(index, 3, enterShrink, 1) : index * 2)
  return (
    <div style={{ position: 'absolute', inset: 0, background: INK, color: '#f4f8f9' }}>
      <div
        style={{
          position: 'absolute',
          left: '9%',
          right: '9%',
          top: '12%',
          bottom: '12%',
          display: 'flex',
          flexDirection: 'column',
          gap: vmin * 2.6,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: vmin * 1.8, ...heading }}>
          <Kicker text="参考来源" vmin={vmin} dark accent={accent} />
          <div style={{ height: 1, background: 'rgba(244,248,249,0.16)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: vmin * 1.7 * itemScale, overflow: 'hidden' }}>
          {shown.map((source, index) => {
            const progress = interpolate(frame - 6 - enterOffset(index), [0, 12], [0, 1], { ...CLAMP, easing: EASE_OUT })
            return (
              <div
                key={`${index}-${source.slice(0, 24)}`}
                style={{
                  display: 'flex',
                  gap: vmin * 1.6,
                  alignItems: 'baseline',
                  opacity: progress,
                  transform: `translateY(${(1 - progress) * vmin * 1.6}px)`,
                }}
              >
                <span
                  style={{
                    fontSize: vmin * 2.1 * itemScale,
                    fontWeight: 800,
                    color: accent ?? ACCENT,
                    fontVariantNumeric: 'tabular-nums',
                    flexShrink: 0,
                  }}
                >
                  {pad2(index + 1)}
                </span>
                <span style={{ ...clampLines(2), fontSize: vmin * 2.6 * itemScale, lineHeight: 1.5, color: 'rgba(244,248,249,0.86)' }}>
                  {source}
                </span>
              </div>
            )
          })}
          {overflow > 0 ? (
            <div style={{ fontSize: vmin * 2.1 * itemScale, color: 'rgba(244,248,249,0.5)' }}>
              以及另外 {overflow} 条来源
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
