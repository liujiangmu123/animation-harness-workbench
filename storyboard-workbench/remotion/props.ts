/**
 * 渲染 props 契约与纯工具函数。
 * 所有新字段均为 optional 且有默认值,旧任务 props.json(仅 scriptText/visualPrompt/durationSec/rollType)仍可渲染。
 * 接缝(seam)与总帧数在此统一计算:组合端与 calculateMetadata 必须走同一套 planSeams/totalFrames 口径。
 * 日式节奏语法:seam.presetId/intent 可映射到間拍停帧(ma-beat)/形状承接(match-shape)/冲击帧(impact),
 * energy 能量档(scene.energy / motion.energy,可选)驱动タメツメ入场与止め絵 calm 模式。
 */

import { easingPersona, personaForEnergy, type EasingPersona, type EasingPersonaId } from './easing'

export type RenderAssetKind = 'image' | 'video' | 'svg'

export type RenderAsset = {
  kind: RenderAssetKind
  /** 图片/SVG 为 data URL(预览端 SVG 为 HTTP 资产地址);视频为 file:// URL(或 static:<相对名> 走 Remotion 公共目录) */
  src: string
  /** 视频素材时长(秒),已知且短于镜头时长时循环补满 */
  durationSec?: number
}

export type RenderVectorSpeed = 'static' | 'slow' | 'medium' | 'fast'

/** 运动矢量:角度 0=向右 90=向上 180=向左 270=向下(屏幕坐标语义) */
export type RenderVector = {
  angle?: number
  speed: RenderVectorSpeed
  anchor: string
}

export type RenderCarryOver = {
  element: string
  fromRole: string
  toRole: string
  transform: string
}

/** 接缝规格快照(SeamSpec 的渲染子集,归属前镜) */
export type RenderSeam = {
  presetId: string
  intent: string
  overlapFrames?: number
  carryOver: RenderCarryOver[]
  audioBridge?: { type: string; offsetMs: number }
  zoomTarget: string
  maskShape: string
  sfx: string
  note: string
}

/** 场景能量档:calm=止め絵(入场完成后完全静止);high=タメツメ蓄力爆发入场;缺省 medium 保持现状 */
export type RenderEnergy = 'calm' | 'low' | 'medium' | 'high'

/** ShotMotion 的渲染快照,全部字段防御性归一化 */
export type RenderMotion = {
  entrance: string
  emphasis: string
  exit: string
  transitionOut: string
  camera: string
  syncNotes: string
  entranceVector?: RenderVector
  exitVector?: RenderVector
  seam?: RenderSeam
  /** 可选能量档标记(契约暂无此字段,worker 传递后全量激活;缺省按预设 id 启发式推断) */
  energy?: RenderEnergy
}

export type RenderNarrationWord = { text: string; startMs: number; endMs: number }

/** 叙事角色(science.narrativeRole 的渲染子集,词表与 lib/science/schemas 的 NarrativeRoleSchema 一致) */
export type RenderNarrativeRole = 'hook' | 'problem' | 'explain' | 'analogy' | 'evidence' | 'summary' | 'cta'

/** 任务 cast 快照的渲染子集:克制原则——渲染端只出姓名标签,不带外观/服装细节 */
export type RenderCastMember = { name: string; role: string }

/** ShotNarration 的渲染快照:durationMs>0 时决定镜头时长,words 驱动逐词字幕 */
export type RenderNarration = {
  durationMs: number
  tailMs: number
  words: RenderNarrationWord[]
}

export type RenderBeatAction = 'enter' | 'emphasize' | 'exit' | 'camera' | 'swap' | 'count' | 'draw'

/** BeatEvent 的渲染快照(atMs 相对镜头/音频起点),坏条目在归一化时被过滤 */
export type RenderBeat = {
  atMs: number
  action: RenderBeatAction
  target: string
  presetId: string
  /** 节拍备注:hit-stop（"重音"）与 swap 三型（"形变/硬切"）判定的第二信号 */
  note: string
}

export type RenderScene = {
  scriptText: string
  visualPrompt: string
  durationSec: number
  rollType: string
  /** 镜头在项目中的序号(1 起),用于角标与 Ken Burns 轨迹种子 */
  sequence?: number
  /** 激活素材,缺省为无素材排版 */
  asset?: RenderAsset
  /** 该镜头引用的信源标题,聚合后生成片尾参考来源页 */
  sources?: string[]
  /** 镜头运动编排(入场/退场/接缝),缺省保持旧版排版动画 */
  motion?: RenderMotion
  /** 配音元数据(时长/尾部余量/词级时间戳),durationMs>0 时覆盖 durationSec */
  narration?: RenderNarration
  /** 配音音频地址(data URL 或 static:相对名走公共目录),worker 侧填充 */
  narrationSrc?: string
  /** 节拍事件表:镜头内元素动画的词级调度,缺省保持整卡 MotionShell */
  beats?: RenderBeat[]
  /** 场景级能量档(优先于 motion.energy 与启发式推断),缺省按 energyOf 推断 */
  energy?: RenderEnergy
  /** 可选缓动人格覆盖(easing.EASING_PERSONAS 的 id);缺省按 energy 经 personaForEnergy 映射 */
  easingPersonaId?: EasingPersonaId
  /** 叙事角色(shot.science.narrativeRole),无素材排版卡上以角色角标显示;缺省不出角标 */
  narrativeRole?: RenderNarrativeRole
  /** 该镜头锁定的角色名单(任务 input.cast 的克制子集),无素材占位卡上显示角色名标签 */
  cast?: RenderCastMember[]
  /** 全片色彩脚本编译出的本镜调色滤镜(lib/color-script cssFilter),套在场景容器上;缺省零调色 */
  colorGrade?: string
  /** 背景板(两层素材模型):背景层垫底静置,asset 作为前景层叠加;缺省单层素材渲染 */
  background?: RenderAsset
}

export type RenderPalette = { bg: string; primary: string; secondary: string; accent: string[] }
export type RenderFonts = { display: string; body: string }
export type RenderRendering = {
  cssVars: Record<string, string>
  grainOverlayOpacity: number
  halftone: boolean
  vignette: number
  /** 2.39:1 遮幅黑边开关(契约 StyleRenderingSchema 暂无此字段,style.json 带上即透传激活),默认关 */
  letterbox: boolean
}

/** ProjectStyleMeta 的渲染子集 */
export type RenderStyle = {
  palette?: RenderPalette
  fonts?: RenderFonts
  rendering?: RenderRendering
}

/** 项目级 BGM 快照:src 为 file:// / data: / static:相对名(worker 侧解析绝对路径后写入) */
export type RenderBgm = {
  src: string
  /** 铺底基准增益 dB(-40..6),默认 0 */
  gainDb: number
  /** 旁白区间压低量 dB(-40..0),默认 -12 */
  duckDb: number
}

export type StoryboardProps = {
  aspectRatio: string
  title: string
  scenes: RenderScene[]
  /** 可选强调色,默认工作台青色 */
  accent?: string
  /** 项目风格快照(色板/字体/渲染端后处理),缺省保持内置主题 */
  style?: RenderStyle
  /** 项目 BGM(循环铺底 + 旁白 ducking),缺省与现状一致无配乐 */
  bgm?: RenderBgm
  /** 归一化告警(如 narration 时长覆盖 durationSec),仅供调试,组合端不消费 */
  warnings?: string[]
}

export const FPS = 30
/** 片尾参考来源页固定时长(秒) */
export const SOURCES_PAGE_SEC = 2
/** 闪切白帧总长(帧):上升 2 保持 2 衰减 6 */
export const FLASH_OVERLAY_FRAMES = 10
/** 闪切 Overlay 相对切点的偏移,使白色峰值恰好骑在切点上 */
export const FLASH_OVERLAY_OFFSET = 2
/** 冲击帧 Overlay 总长(帧):峰值 1 帧 + 指数衰减 2-3 帧,居中骑在切点上 */
export const IMPACT_OVERLAY_FRAMES = 6
export const IMPACT_OVERLAY_OFFSET = 0
/** 冲击帧峰值所在的 Overlay 本地帧号(时长 6、居中时恰为切点帧) */
export const IMPACT_PEAK_FRAME = 3
/** 間拍停帧时长(秒):默认 0.3,值域 0.2-0.4(切前静止拍的人眼可读窗口) */
export const MA_BEAT_HOLD_SEC = 0.3
export const MA_BEAT_HOLD_MIN_SEC = 0.2
export const MA_BEAT_HOLD_MAX_SEC = 0.4

const FALLBACK_SCENE: RenderScene = {
  scriptText: '镜头预览',
  visualPrompt: '等待生成内容',
  durationSec: 3,
  rollType: 'b-roll',
}

export function sceneFrames(durationSec: number, fps: number): number {
  const seconds = Number.isFinite(durationSec) && durationSec > 0 ? durationSec : 3
  return Math.max(1, Math.round(seconds * fps))
}

function sanitizeAsset(value: unknown): RenderAsset | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as { kind?: unknown; src?: unknown; durationSec?: unknown }
  if (raw.kind !== 'image' && raw.kind !== 'video' && raw.kind !== 'svg') return undefined
  if (typeof raw.src !== 'string' || raw.src.length === 0) return undefined
  const durationSec =
    typeof raw.durationSec === 'number' && Number.isFinite(raw.durationSec) && raw.durationSec > 0
      ? raw.durationSec
      : undefined
  return { kind: raw.kind, src: raw.src, durationSec }
}

function textOf(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function sanitizeVector(value: unknown): RenderVector | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const angle =
    typeof raw.angle === 'number' && Number.isFinite(raw.angle)
      ? ((raw.angle % 360) + 360) % 360
      : undefined
  const speed =
    raw.speed === 'static' || raw.speed === 'slow' || raw.speed === 'medium' || raw.speed === 'fast'
      ? raw.speed
      : 'medium'
  return { angle, speed, anchor: textOf(raw.anchor) }
}

function sanitizeCarryOver(value: unknown): RenderCarryOver[] {
  if (!Array.isArray(value)) return []
  const list: RenderCarryOver[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const raw = item as Record<string, unknown>
    const element = textOf(raw.element).trim()
    if (!element) continue
    list.push({
      element,
      fromRole: textOf(raw.fromRole) || 'hero',
      toRole: textOf(raw.toRole) || 'prop',
      transform: textOf(raw.transform) || 'position',
    })
  }
  return list
}

function sanitizeSeam(value: unknown): RenderSeam | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const overlapFrames =
    typeof raw.overlapFrames === 'number' && Number.isFinite(raw.overlapFrames) && raw.overlapFrames > 0
      ? Math.trunc(raw.overlapFrames)
      : undefined
  const bridge = raw.audioBridge
  const audioBridge =
    bridge && typeof bridge === 'object'
      ? {
          // 契约字段是 type,历史草稿里写过 mode,两者都认
          type:
            textOf((bridge as Record<string, unknown>).type) ||
            textOf((bridge as Record<string, unknown>).mode) ||
            'none',
          offsetMs:
            typeof (bridge as Record<string, unknown>).offsetMs === 'number' &&
            Number.isFinite((bridge as Record<string, unknown>).offsetMs)
              ? Math.max(0, Number((bridge as Record<string, unknown>).offsetMs))
              : 0,
        }
      : undefined
  return {
    presetId: textOf(raw.presetId),
    intent: textOf(raw.intent),
    overlapFrames,
    carryOver: sanitizeCarryOver(raw.carryOver),
    audioBridge,
    zoomTarget: textOf(raw.zoomTarget),
    maskShape: textOf(raw.maskShape),
    sfx: textOf(raw.sfx),
    note: textOf(raw.note),
  }
}

function sanitizeWords(value: unknown): RenderNarrationWord[] {
  if (!Array.isArray(value)) return []
  const words: RenderNarrationWord[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const raw = item as Record<string, unknown>
    const text = textOf(raw.text)
    if (!text.trim()) continue
    const startMs = typeof raw.startMs === 'number' && Number.isFinite(raw.startMs) && raw.startMs >= 0 ? raw.startMs : undefined
    const endMs = typeof raw.endMs === 'number' && Number.isFinite(raw.endMs) && raw.endMs >= 0 ? raw.endMs : undefined
    if (startMs === undefined || endMs === undefined || endMs < startMs) continue
    words.push({ text, startMs, endMs })
  }
  words.sort((a, b) => a.startMs - b.startMs)
  return words
}

/** narration 快照归一化:非法值按 schema 默认值兜底,既无时长也无词表时整体归 undefined */
export function sanitizeNarration(value: unknown): RenderNarration | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const durationMs =
    typeof raw.durationMs === 'number' && Number.isFinite(raw.durationMs) && raw.durationMs > 0
      ? raw.durationMs
      : 0
  const tailMs =
    typeof raw.tailMs === 'number' && Number.isFinite(raw.tailMs) && raw.tailMs >= 0
      ? Math.min(raw.tailMs, 5000)
      : 400
  const words = sanitizeWords(raw.words)
  if (durationMs <= 0 && words.length === 0) return undefined
  return { durationMs, tailMs, words }
}

const BEAT_ACTIONS: readonly RenderBeatAction[] = ['enter', 'emphasize', 'exit', 'camera', 'swap', 'count', 'draw']

/** beats 归一化:过滤坏条目(atMs 非负数、action 合法、target 非空)并按 atMs 升序排序 */
export function sanitizeBeats(value: unknown): RenderBeat[] | undefined {
  if (!Array.isArray(value)) return undefined
  const beats: RenderBeat[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const raw = item as Record<string, unknown>
    const atMs = raw.atMs
    if (typeof atMs !== 'number' || !Number.isFinite(atMs) || atMs < 0) continue
    const action = BEAT_ACTIONS.find((entry) => entry === raw.action)
    if (!action) continue
    const target = textOf(raw.target).trim()
    if (!target) continue
    beats.push({ atMs, action, target, presetId: textOf(raw.presetId), note: textOf(raw.note) })
  }
  if (beats.length === 0) return undefined
  beats.sort((a, b) => a.atMs - b.atMs)
  return beats
}

const ENERGY_LEVELS: readonly RenderEnergy[] = ['calm', 'low', 'medium', 'high']

/** 能量档归一化:非法值一律 undefined(交给 energyOf 启发式),保证旧 props 行为不变 */
export function sanitizeEnergy(value: unknown): RenderEnergy | undefined {
  return ENERGY_LEVELS.find((level) => level === value)
}

/**
 * 调色滤镜白名单(色相锁死纪律,lib/color-script.ts 同口径):
 * 只放行 saturate/brightness/sepia/hue-rotate 四个函数的空格串联,任何其他函数/表达式一律拒收——
 * colorGrade 来自任务快照(外部可写),渲染端必须按注入面处理。
 */
const COLOR_GRADE_RE = /^(?:(?:saturate|brightness)\(\d+(?:\.\d+)?\)|sepia\(\d+(?:\.\d+)?%\)|hue-rotate\(-?\d+(?:\.\d+)?deg\))(?:\s+(?:(?:saturate|brightness)\(\d+(?:\.\d+)?\)|sepia\(\d+(?:\.\d+)?%\)|hue-rotate\(-?\d+(?:\.\d+)?deg\)))*$/

/** 调色滤镜归一化:非字符串/空串/越出白名单一律 undefined(零调色,旧 props 行为不变) */
export function sanitizeColorGrade(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  if (trimmed === '') return undefined
  return COLOR_GRADE_RE.test(trimmed) ? trimmed : undefined
}

/** 缓动人格 id 归一化:必须命中 EASING_PERSONAS 词典,未知/非字符串一律 undefined(回落能量档映射) */
export function sanitizeEasingPersonaId(value: unknown): EasingPersonaId | undefined {
  if (typeof value !== 'string') return undefined
  return easingPersona(value)?.id
}

const NARRATIVE_ROLES: readonly RenderNarrativeRole[] = [
  'hook',
  'problem',
  'explain',
  'analogy',
  'evidence',
  'summary',
  'cta',
]

/** 叙事角色归一化:必须命中七角色词表,未知/非字符串一律 undefined(旧 props 不出角标) */
export function sanitizeNarrativeRole(value: unknown): RenderNarrativeRole | undefined {
  return NARRATIVE_ROLES.find((role) => role === value)
}

/** 单镜头最多显示的角色标签数(与 lib/cast-utils 的 MAX_CAST_PER_SHOT 同值,避免标签淹没排版卡) */
export const MAX_CAST_LABELS = 4

/** cast 归一化:只保留 name 非空的条目并截到 MAX_CAST_LABELS,全坏/非数组归 undefined */
export function sanitizeCast(value: unknown): RenderCastMember[] | undefined {
  if (!Array.isArray(value)) return undefined
  const cast: RenderCastMember[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const raw = item as Record<string, unknown>
    const name = textOf(raw.name).trim()
    if (!name) continue
    cast.push({ name, role: textOf(raw.role).trim() })
    if (cast.length >= MAX_CAST_LABELS) break
  }
  return cast.length > 0 ? cast : undefined
}

/**
 * 场景缓动人格裁决(纯函数):
 * - scene.easingPersonaId 显式点名优先;
 * - 其次显式能量档(scene.energy > motion.energy)经 personaForEnergy 查表
 *   (calm=沉稳 steady/low=呼吸 breath/medium=轻快 brisk/high=蓄爆 tame-burst);
 * - 二者皆无(旧 props/仅启发式能量)返回 undefined:消费端保持既有缓动曲线,
 *   保证未标注的旧数据逐帧渲染不变(启发式 high 的タメツメ入场仍由 MotionShell 按 energyOf 负责)。
 */
export function personaOf(
  scene: Pick<RenderScene, 'energy' | 'motion' | 'easingPersonaId'>,
): EasingPersona | undefined {
  const explicit = easingPersona(scene.easingPersonaId)
  if (explicit) return explicit
  const energy = scene.energy ?? scene.motion?.energy
  return energy ? personaForEnergy(energy) : undefined
}

/**
 * 场景能量档裁决:scene.energy > motion.energy > 启发式推断。
 * 启发式只在已有 motion 数据里找高能量信号(impact 缝意图/pop 入场/shake 强调),
 * 全部缺席回 medium——即现状节奏,保证未标注的旧数据渲染不变。
 */
export function energyOf(scene: Pick<RenderScene, 'energy' | 'motion'>): RenderEnergy {
  if (scene.energy) return scene.energy
  const motion = scene.motion
  if (motion?.energy) return motion.energy
  if (motion) {
    if (motion.seam?.intent === 'impact') return 'high'
    if (motion.entrance.startsWith('ent-pop')) return 'high'
    if (motion.emphasis.startsWith('emp-shake')) return 'high'
  }
  return 'medium'
}

/** 对任意来源的 motion 做防御性归一化;完全无效时返回 undefined 保持旧版排版 */
export function sanitizeMotion(value: unknown): RenderMotion | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  return {
    entrance: textOf(raw.entrance),
    emphasis: textOf(raw.emphasis),
    exit: textOf(raw.exit),
    transitionOut: textOf(raw.transitionOut),
    camera: textOf(raw.camera),
    syncNotes: textOf(raw.syncNotes),
    entranceVector: sanitizeVector(raw.entranceVector),
    exitVector: sanitizeVector(raw.exitVector),
    seam: sanitizeSeam(raw.seam),
    energy: sanitizeEnergy(raw.energy),
  }
}

/** 风格快照归一化:palette 必须至少有 bg+primary 才生效,数值截到 0-1 */
export function normalizeStyle(value: unknown): RenderStyle | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const style: RenderStyle = {}
  const palette = raw.palette
  if (palette && typeof palette === 'object') {
    const p = palette as Record<string, unknown>
    const bg = textOf(p.bg).trim()
    const primary = textOf(p.primary).trim()
    const accent = Array.isArray(p.accent)
      ? p.accent.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      : []
    if (bg && primary) style.palette = { bg, primary, secondary: textOf(p.secondary).trim(), accent }
  }
  const fonts = raw.fonts
  if (fonts && typeof fonts === 'object') {
    const f = fonts as Record<string, unknown>
    const display = textOf(f.display).trim()
    const body = textOf(f.body).trim()
    if (display || body) style.fonts = { display, body }
  }
  const rendering = raw.rendering
  if (rendering && typeof rendering === 'object') {
    const r = rendering as Record<string, unknown>
    const clamp01 = (input: unknown) =>
      typeof input === 'number' && Number.isFinite(input) ? Math.min(1, Math.max(0, input)) : 0
    const cssVars: Record<string, string> = {}
    if (r.cssVars && typeof r.cssVars === 'object') {
      for (const [key, val] of Object.entries(r.cssVars as Record<string, unknown>)) {
        if (typeof val === 'string') cssVars[key] = val
      }
    }
    style.rendering = {
      cssVars,
      grainOverlayOpacity: clamp01(r.grainOverlayOpacity),
      halftone: r.halftone === true,
      vignette: clamp01(r.vignette),
      letterbox: r.letterbox === true,
    }
  }
  return style.palette || style.fonts || style.rendering ? style : undefined
}

/** 配音驱动的时长口径:durationSec 与 (durationMs+tailMs)/1000 偏差超过该值时以配音为准 */
export const NARRATION_DURATION_TOLERANCE_MS = 200

/**
 * 对任意来源的 scenes 做防御性归一化,保证组合端字段齐全。
 * narration.durationMs>0 且与 durationSec 偏差 > 200ms 时,durationSec 被替换为
 * ceil((durationMs+tailMs)/1000 × fps)/fps(帧对齐,sceneFrames 取整后恰为 ceil 口径),
 * 并向 options.warnings 追加一条告警;偏差在容差内时 durationSec 仍是渲染权威。
 */
export function normalizeScenes(
  value: unknown,
  options: { warnings?: string[]; fps?: number } = {},
): RenderScene[] {
  const fps = options.fps && options.fps > 0 ? options.fps : FPS
  const list = Array.isArray(value) ? value : []
  const scenes: RenderScene[] = []
  for (const item of list) {
    if (!item || typeof item !== 'object') continue
    const raw = item as Record<string, unknown>
    const narration = sanitizeNarration(raw.narration)
    let durationSec =
      typeof raw.durationSec === 'number' && Number.isFinite(raw.durationSec) && raw.durationSec > 0
        ? raw.durationSec
        : 3
    if (narration && narration.durationMs > 0) {
      // 与 store 侧 durationSec 值域(0.5-600s)保持一致,防异常时长撑爆渲染
      const targetSec = Math.min(600, Math.max(0.5, (narration.durationMs + narration.tailMs) / 1000))
      if (Math.abs(durationSec - targetSec) * 1000 > NARRATION_DURATION_TOLERANCE_MS) {
        const frames = Math.max(1, Math.ceil(targetSec * fps))
        const replaced = frames / fps
        options.warnings?.push(
          `场景${scenes.length + 1}:配音 ${narration.durationMs}ms+尾部 ${narration.tailMs}ms 与 durationSec ${durationSec}s 偏差超 ${NARRATION_DURATION_TOLERANCE_MS}ms,时长以配音为准(${frames} 帧 = ${Math.round(replaced * 100) / 100}s)`,
        )
        durationSec = replaced
      }
    }
    scenes.push({
      scriptText: typeof raw.scriptText === 'string' ? raw.scriptText : '',
      visualPrompt: typeof raw.visualPrompt === 'string' ? raw.visualPrompt : '',
      durationSec,
      rollType: raw.rollType === 'a-roll' ? 'a-roll' : 'b-roll',
      sequence:
        typeof raw.sequence === 'number' && Number.isFinite(raw.sequence) && raw.sequence > 0
          ? Math.trunc(raw.sequence)
          : undefined,
      asset: sanitizeAsset(raw.asset),
      sources: Array.isArray(raw.sources)
        ? raw.sources.filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0)
        : undefined,
      motion: sanitizeMotion(raw.motion),
      narration,
      narrationSrc:
        typeof raw.narrationSrc === 'string' && raw.narrationSrc.length > 0 ? raw.narrationSrc : undefined,
      beats: sanitizeBeats(raw.beats),
      energy: sanitizeEnergy(raw.energy),
      easingPersonaId: sanitizeEasingPersonaId(raw.easingPersonaId),
      narrativeRole: sanitizeNarrativeRole(raw.narrativeRole),
      cast: sanitizeCast(raw.cast),
      colorGrade: sanitizeColorGrade(raw.colorGrade),
      background: sanitizeAsset(raw.background),
    })
  }
  return scenes.length > 0 ? scenes : [FALLBACK_SCENE]
}

/** 去重聚合所有镜头的信源,决定是否追加片尾来源页 */
export function collectSources(scenes: RenderScene[]): string[] {
  const seen = new Set<string>()
  const output: string[] = []
  for (const scene of scenes) {
    if (!Array.isArray(scene.sources)) continue
    for (const raw of scene.sources) {
      const text = typeof raw === 'string' ? raw.trim() : ''
      if (!text || seen.has(text)) continue
      seen.add(text)
      output.push(text)
    }
  }
  return output
}

// ---------- 接缝规划:一条缝 = 前镜 seam 与相邻两镜时长共同决定的转场安排 ----------

export type SeamKind =
  | 'none'
  | 'slide'
  | 'wipe'
  | 'clock-wipe'
  | 'defocus'
  | 'zoom'
  | 'whip'
  | 'flash'
  | 'impact'
  | 'ma-beat'
  | 'match-shape'
  | 'dip-black'

export type SeamPlan = {
  kind: SeamKind
  presetId: string
  /** TransitionSeries 转场吃掉的重叠帧;none/flash/impact/ma-beat 为 0(不占时间轴) */
  overlapFrames: number
  /** 間拍停帧帧数,仅 ma-beat 非 0:前镜末尾冻结该帧数后硬切 */
  holdFrames: number
  /** 前镜退场矢量角度(0=右 90=上 180=左 270=下),无矢量时 undefined */
  exitAngle?: number
  /** 缩放穿越的倍率,默认 4 */
  zoomRatio: number
  maskShape: string
  carryOver: RenderCarryOver[]
}

/** 各预设默认重叠帧(30fps 基准,取自转场调研 §1 参数值域;match-shape 取形变推荐 0.66s,
 *  dip-black 取压黑三段式推荐 1s = 压黑 0.4s + 黑场 0.2s + 显影 0.4s) */
const SEAM_DEFAULT_OVERLAP: Record<
  Exclude<SeamKind, 'none' | 'flash' | 'impact' | 'ma-beat'>,
  number
> = {
  slide: 15,
  wipe: 15,
  'clock-wipe': 15,
  defocus: 30,
  zoom: 12,
  whip: 10,
  'match-shape': 20,
  'dip-black': 30,
}

/**
 * 库内 21 个 trn- 预设中语义本体就是「0 帧硬切」的家族:连续性契约(动作相位/色板构图/
 * 机位锁定)全部由两镜素材与提示词保证,渲染端的正确落地就是干净直拼——
 * 显式列出以区别于「未实现而回退」的未知 id(与 lib/library/seam-rules.ts 切族口径一致)。
 */
const SEAM_HARD_CUT_PRESETS: ReadonlySet<string> = new Set([
  'trn-hard-cut',
  'trn-match-action',
  'trn-color-carry',
  'trn-jump-cut',
])

/**
 * seam.presetId/intent → 转场类型的纯映射:
 * - 已知 presetId 直接裁决(硬切家族 SEAM_HARD_CUT_PRESETS 显式直拼;
 *   trn-graphic-match 沿用既有口径按演出型形状承接渲染,同形同位的隐喻由遮罩显影放大);
 * - 未知/空 presetId 回退叙事意图:impact→冲击帧闪切、chapter→間拍停帧切、analogy→形状承接;
 * - 二者皆无 → 硬切(旧数据行为不变)。
 * 未实现语义的已知 id(trn-match-carry/trn-speed-ramp/trn-world-pan/trn-occlusion-wipe/
 * trn-data-handoff/trn-dezaki-pan)同样落末行硬切回退——差距清单见渲染器疆域审计报告。
 */
export function seamKindOf(presetId: string, maskShape: string, intent = ''): SeamKind {
  if (presetId === 'trn-push') return 'slide'
  if (presetId === 'trn-wipe-mask') return maskShape === 'circle' ? 'clock-wipe' : 'wipe'
  if (presetId === 'trn-defocus-dissolve') return 'defocus'
  if (presetId === 'trn-zoom-through' || presetId === 'trn-infinite-zoom') return 'zoom'
  if (presetId === 'trn-whip-pan') return 'whip'
  if (presetId === 'trn-flash-cut') return 'flash'
  if (presetId === 'trn-impact-cut') return 'impact'
  if (presetId === 'trn-ma-beat' || presetId === 'trn-still-cut') return 'ma-beat'
  if (presetId === 'trn-shape-morph' || presetId === 'trn-graphic-match' || presetId === 'trn-match-shape') {
    return 'match-shape'
  }
  if (presetId === 'trn-dip-black') return 'dip-black'
  if (SEAM_HARD_CUT_PRESETS.has(presetId)) return 'none'
  if (intent === 'impact') return 'impact'
  if (intent === 'chapter') return 'ma-beat'
  if (intent === 'analogy') return 'match-shape'
  return 'none'
}

/**
 * 规划每条缝的转场:只有前镜声明了 seam(presetId 或 intent 命中)才产生特殊处理。
 * overlapFrames 取 seam 指定值或预设默认值,并 clamp 到相邻两镜较短时长的 1/3 以内;
 * 退化到 2 帧以下时按硬切处理(转场太短只会闪一下)。
 * ma-beat 不吃重叠:holdFrames 取 seam.overlapFrames 或默认 0.3s,clamp 到 0.2-0.4s,
 * 且不超过前镜时长 1/3(短镜头停不出「静」的对比时放弃間拍)。
 */
export function planSeams(scenes: RenderScene[], fps: number): SeamPlan[] {
  const plans: SeamPlan[] = []
  for (let i = 0; i < scenes.length - 1; i += 1) {
    const seam = scenes[i].motion?.seam
    const presetId = seam?.presetId ?? ''
    const maskShape = seam?.maskShape ?? ''
    let kind = seamKindOf(presetId, maskShape, seam?.intent ?? '')
    const prevFrames = sceneFrames(scenes[i].durationSec, fps)
    const nextFrames = sceneFrames(scenes[i + 1].durationSec, fps)
    const maxOverlap = Math.floor(Math.min(prevFrames, nextFrames) / 3)
    let overlapFrames = 0
    if (kind !== 'none' && kind !== 'flash' && kind !== 'impact' && kind !== 'ma-beat') {
      const wanted =
        seam?.overlapFrames && seam.overlapFrames > 0 ? seam.overlapFrames : SEAM_DEFAULT_OVERLAP[kind]
      overlapFrames = Math.min(wanted, maxOverlap)
      if (overlapFrames < 2) {
        kind = 'none'
        overlapFrames = 0
      }
    }
    // 闪切/冲击帧 Overlay 骑在切点上,两侧场景都要有足额余量,不足则退化硬切
    if (kind === 'flash' && Math.min(prevFrames, nextFrames) < FLASH_OVERLAY_FRAMES) kind = 'none'
    if (kind === 'impact' && Math.min(prevFrames, nextFrames) < IMPACT_OVERLAY_FRAMES) kind = 'none'
    let holdFrames = 0
    if (kind === 'ma-beat') {
      const minHold = Math.max(1, Math.round(MA_BEAT_HOLD_MIN_SEC * fps))
      const maxHold = Math.max(minHold, Math.round(MA_BEAT_HOLD_MAX_SEC * fps))
      const wanted =
        seam?.overlapFrames && seam.overlapFrames > 0
          ? seam.overlapFrames
          : Math.round(MA_BEAT_HOLD_SEC * fps)
      holdFrames = Math.min(maxHold, Math.max(minHold, wanted))
      if (prevFrames < holdFrames * 3) {
        kind = 'none'
        holdFrames = 0
      }
    }
    plans.push({
      kind,
      presetId,
      overlapFrames,
      holdFrames,
      exitAngle: scenes[i].motion?.exitVector?.angle,
      zoomRatio: 4,
      maskShape,
      carryOver: seam?.carryOver ?? [],
    })
  }
  return plans
}

/** 场景尾部整体淡出的帧窗(scenes.tsx 的 useExit 与間拍冻结点共用同一口径) */
export function exitFadeFrames(durationInFrames: number): number {
  return Math.min(8, Math.max(3, Math.floor(durationInFrames / 4)))
}

/**
 * 間拍冻结帧(场景本地帧号):停帧起点必须早于尾部淡出窗起点,
 * 保证冻住的是「完整落定」的画面而非半透明的退场中间态。
 */
export function maBeatFreezeFrame(durationInFrames: number, holdFrames: number): number {
  return Math.max(0, durationInFrames - 1 - Math.max(holdFrames, exitFadeFrames(durationInFrames)))
}

/** 每个场景在组合时间轴上的起始帧(转场重叠会把后续场景整体前移) */
export function sceneStartFrames(scenes: RenderScene[], fps: number): number[] {
  const plans = planSeams(scenes, fps)
  const starts: number[] = []
  let cursor = 0
  for (let i = 0; i < scenes.length; i += 1) {
    starts.push(cursor)
    cursor += sceneFrames(scenes[i].durationSec, fps)
    if (i < plans.length) cursor -= plans[i].overlapFrames
  }
  return starts
}

/**
 * 与组合内 TransitionSeries 完全一致的总帧数计算(供 calculateMetadata 使用):
 * 正片 = Σ场景帧 - Σ花式缝重叠帧;有信源时追加片尾来源页。
 */
export function totalFrames(scenes: unknown, fps: number): number {
  const normalized = normalizeScenes(scenes, { fps })
  const starts = sceneStartFrames(normalized, fps)
  const last = normalized[normalized.length - 1]
  const body = starts[starts.length - 1] + sceneFrames(last.durationSec, fps)
  const outro = collectSources(normalized).length > 0 ? Math.max(1, Math.round(SOURCES_PAGE_SEC * fps)) : 0
  return Math.max(1, body + outro)
}

// ---------- 音轨规划:每景配音的时间窗与 J/L 声桥偏移 ----------

export type AudioPlan = {
  /** 音频序列起始帧(合成时间轴);J 声桥会把它移到画面切点之前 */
  from: number
  /** 音频序列时长(帧);J 桥左扩窗口保持尾部不被裁,L 桥向缝后延长 */
  durationInFrames: number
}

/**
 * 每景配音音轨的时间窗:基线与画面场景完全对齐(starts[i] 起、场景帧数长)。
 * seam.audioBridge 直接偏移、不做交叉淡化:
 * - J(先闻其声):下一景音频提前 offsetMs 进入,画面切点不动 → 后景窗口起点前移并等量加长;
 * - L(余音):上一景音频延后 offsetMs 退出 → 前景窗口等量加长;
 * offset 一律 clamp 到被侵入相邻景一半时长以内。无 narrationSrc 的场景返回 undefined。
 * 传入的 scenes 必须已经过 normalizeScenes(时长口径才与画面一致)。
 */
export function planAudio(scenes: RenderScene[], fps: number): Array<AudioPlan | undefined> {
  const starts = sceneStartFrames(scenes, fps)
  const frames = scenes.map((scene) => sceneFrames(scene.durationSec, fps))
  const plans: Array<AudioPlan | undefined> = scenes.map((scene, index) =>
    scene.narrationSrc ? { from: starts[index], durationInFrames: frames[index] } : undefined,
  )
  for (let i = 0; i < scenes.length - 1; i += 1) {
    const bridge = scenes[i].motion?.seam?.audioBridge
    if (!bridge || bridge.offsetMs <= 0) continue
    const wanted = Math.round((bridge.offsetMs / 1000) * fps)
    if (wanted <= 0) continue
    if (bridge.type === 'J') {
      // J 桥侵入前景尾部:clamp 到前景一半时长
      const plan = plans[i + 1]
      if (!plan) continue
      const offset = Math.min(wanted, Math.floor(frames[i] / 2))
      if (offset <= 0) continue
      const shift = Math.min(offset, plan.from)
      plan.from -= shift
      plan.durationInFrames += shift
    } else if (bridge.type === 'L') {
      // L 桥侵入后景头部:clamp 到后景一半时长
      const plan = plans[i]
      if (!plan) continue
      const offset = Math.min(wanted, Math.floor(frames[i + 1] / 2))
      if (offset <= 0) continue
      plan.durationInFrames += offset
    }
  }
  return plans
}

// ---------- BGM:归一化、ducking 音量包络 ----------

/** BGM 快照归一化:src 缺失/非法时整体归 undefined(与现状一致无配乐) */
export function sanitizeBgm(value: unknown): RenderBgm | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const src = typeof raw.src === 'string' ? raw.src.trim() : ''
  if (!src) return undefined
  const gainDb =
    typeof raw.gainDb === 'number' && Number.isFinite(raw.gainDb)
      ? Math.min(6, Math.max(-40, raw.gainDb))
      : 0
  const duckDb =
    typeof raw.duckDb === 'number' && Number.isFinite(raw.duckDb)
      ? Math.min(0, Math.max(-40, raw.duckDb))
      : -12
  return { src, gainDb, duckDb }
}

/** dB → 线性增益:10^(db/20),0dB=1.0、-12dB≈0.251 */
export function dbToGain(db: number): number {
  return 10 ** (db / 20)
}

/** ducking 渐变沿时长(毫秒):150ms 降/升,调研报告 §ducking 口径 */
export const DUCK_FADE_MS = 150

/**
 * 旁白占用的时间窗(帧,合成时间轴):即 planAudio 各景窗口的并集,重叠窗口合并。
 * BGM 在这些窗口内压低音量(duck)。
 */
export function narrationWindows(scenes: RenderScene[], fps: number): Array<{ from: number; to: number }> {
  const raw = planAudio(scenes, fps)
    .filter((plan): plan is AudioPlan => Boolean(plan))
    .map((plan) => ({ from: plan.from, to: plan.from + plan.durationInFrames }))
    .sort((a, b) => a.from - b.from)
  const merged: Array<{ from: number; to: number }> = []
  for (const window of raw) {
    const last = merged[merged.length - 1]
    if (last && window.from <= last.to) last.to = Math.max(last.to, window.to)
    else merged.push({ ...window })
  }
  return merged
}

/**
 * BGM 在某帧的音量(线性增益):基准 = dbToGain(gainDb),旁白窗口内乘 dbToGain(duckDb),
 * 窗口边沿用 150ms 线性渐变(降沿在窗口起点前完成、升沿从窗口终点开始),避免音量跳变。
 * 纯函数,组合端每帧调用;fade 帧数至少 1 帧防除零。
 */
export function bgmVolumeAt(
  frame: number,
  windows: Array<{ from: number; to: number }>,
  fps: number,
  bgm: Pick<RenderBgm, 'gainDb' | 'duckDb'>,
): number {
  const base = dbToGain(bgm.gainDb)
  const duck = dbToGain(bgm.duckDb)
  const fade = Math.max(1, Math.round((DUCK_FADE_MS / 1000) * fps))
  // duckFactor 取所有窗口的最小值(最深压低):相邻窗口渐变沿重叠时以更低者为准
  let factor = 1
  for (const window of windows) {
    if (frame < window.from - fade || frame > window.to + fade) continue
    let t: number
    if (frame < window.from) t = 1 - (window.from - frame) / fade
    else if (frame > window.to) t = 1 - (frame - window.to) / fade
    else t = 1
    factor = Math.min(factor, 1 + (duck - 1) * Math.min(1, Math.max(0, t)))
  }
  return base * factor
}

/** 毫秒 → 帧(向下取整,保证事件不早于其时间点触发) */
export function msToFrame(ms: number, fps: number): number {
  return Math.max(0, Math.floor((ms / 1000) * fps))
}

export function pad2(value: number): string {
  return String(Math.max(0, Math.trunc(value))).padStart(2, '0')
}

export function formatSec(seconds: number): string {
  return `${Math.round(seconds * 10) / 10}s`
}
