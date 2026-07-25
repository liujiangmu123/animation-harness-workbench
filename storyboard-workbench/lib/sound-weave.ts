import { SfxCueSchema, type BeatEvent, type Project, type SfxCue, type Shot } from '@/lib/contracts'
import { BUILTIN_MOTION_PRESETS } from '@/lib/library/motion-seeds'
import { matchSfxRule } from '@/lib/library/sfx-map'

/**
 * 运动音效编织引擎（L0 纯函数零 IO）：把镜头节拍单（beats）与运动预设自动推导成
 * 毫秒级音效 cue——元素启动有声、切换有声、细微动作有隐含的低响度声（subtle 层）。
 * 依据：docs/research/2026-07-20-声音情绪骨架.md——
 * - C3 顿悟三段式：riser 蓄力 2s → 微真空 0.3-0.5s → 落锤 0~+40ms → 尾音留白（§7 C3）；
 * - 静默纪律：0.6s 是"呼吸"与"有事发生"的感知分界（§5）→ primary 层最小间隔 600ms；
 * - 开场克制：前 3 秒重音效 ≤1 记、满而不炸（§4.1）→ 镜头开场 0-400ms 至多 1 记 primary。
 * 与 lib/library/sfx-map.ts 的分工：SFX_RULES 按运动槽位出镜头级提示单（人读对照表），
 * 本引擎按 beat 逐节拍编织精确到毫秒的 cue（机器可执行）；接缝声复用 matchSfxRule 不重写映射。
 */

export type WeaveLayer = 'primary' | 'subtle'
export type SoundPhase = 'start' | 'peak' | 'settle'

export interface WeaveOptions {
  /** 每秒 primary 配额（按 1s 桶计，默认 1） */
  maxPrimaryPerSecond?: number
  /** subtle 层缺省增益（clamp 进 -20~-14，默认 -16）；签名显式声明的增益不受它影响 */
  subtleGainDb?: number
  /** 是否保留镜头既有手填 cue（默认 true）；false 时输出只含 auto 层 */
  keepUserCues?: boolean
}

export interface WovenCue extends SfxCue {
  /** primary=事件重音；subtle=隐含的低响度声（细微动作也有存在感） */
  layer: WeaveLayer
  source: 'auto' | 'user'
}

/** 签名声明的单条 cue：phase 决定相对 beat.atMs 的相位偏移 */
export interface SignatureCue {
  type: SfxCue['type']
  phase: SoundPhase
  layer: WeaveLayer
  /** 缺省时取层默认：primary -10 / subtle 取 options.subtleGainDb（默认 -16） */
  gainDb?: number
  event: string
  note?: string
  /** tick 连发：每隔 N ms 一发，铺满预设推荐时长（上限 MAX_BURST_CUES 防机枪） */
  repeatEveryMs?: number
}

/** 覆盖表条目：epiphany=true 时不走普通签名，整体展开 C3 顿悟三段式 */
export type SoundSignatureSpec =
  | { epiphany: true; cues?: undefined }
  | { epiphany?: undefined; cues: SignatureCue[] }

export interface SoundSignature {
  /** 命中层级：override 精确覆盖 / category 类别前缀默认 / action 节拍动作兜底 */
  source: 'override' | 'category' | 'action'
  epiphany: boolean
  cues: SignatureCue[]
}

// ── 纪律常数（数值出处见文件头调研文档）─────────────────────────────
/** auto cue 的 note 标记：路由据此在重织时剥离历史 auto 行（幂等） */
export const AUTO_NOTE_MARK = '[auto]'
export const PRIMARY_GAIN_RANGE = { min: -12, max: -4 } as const
export const SUBTLE_GAIN_RANGE = { min: -20, max: -14 } as const
export const DEFAULT_PRIMARY_GAIN_DB = -10
export const DEFAULT_SUBTLE_GAIN_DB = -16
/** 0.6s 感知下界（§5 静默纪律）：primary 相邻间隔硬下限 */
export const PRIMARY_MIN_GAP_MS = 600
/** 同一 target 元素 500ms 内不重复出声（跨节拍；同 beat 展开的声音句式内部豁免） */
export const SAME_TARGET_MIN_GAP_MS = 500
/** auto cue 与用户手填 cue 相距 <150ms 时放弃 auto */
export const USER_CUE_GUARD_MS = 150
/** 镜头开场窗：0-400ms 内至多 1 记 primary */
export const OPENING_WINDOW_MS = 400
/** 查不到预设推荐时长时的相位兜底 */
export const FALLBACK_DURATION_MS = 300
/** 接缝声钉在镜头末端前 200ms（peak 对齐落定帧的文件头提前量） */
export const SEAM_TAIL_MS = 200
/** tick 连发上限（sc-digit-roll 2400ms/120ms=20 发已是全库最长） */
export const MAX_BURST_CUES = 24

/** C3 顿悟三段式参数（§7 C3：riser -2000 / 落锤 +40 / shimmer 尾韵 +400） */
export const EPIPHANY_RISER_LEAD_MS = 2000
export const EPIPHANY_IMPACT_DELAY_MS = 40
export const EPIPHANY_SHIMMER_DELAY_MS = 400
export const EPIPHANY_PRESET_IDS: ReadonlySet<string> = new Set(['emp-hit-stop', 'dat-tame-reveal', 'emp-tome-e'])
const EPIPHANY_NOTE_RE = /揭晓|顿悟|reveal/i

/** 冲突时的保留优先级：保高弃低（§7 配方卡能量语义：落锤>铺垫>摩擦>轻点>氛围） */
export const SFX_TYPE_PRIORITY: Record<SfxCue['type'], number> = {
  impact: 8,
  riser: 7,
  whoosh: 6,
  pop: 5,
  ding: 4,
  tick: 3,
  shimmer: 2,
  rumble: 1,
  custom: 0,
}

const cueSig = (
  type: SfxCue['type'],
  phase: SoundPhase,
  layer: WeaveLayer,
  event: string,
  extra: Partial<Pick<SignatureCue, 'gainDb' | 'note' | 'repeatEveryMs'>> = {},
): SignatureCue => ({ type, phase, layer, event, ...extra })

/**
 * ① 精确覆盖表：高频预设的手工签名（39 条，其中 3 条展开 C3）。
 * 增益纪律：primary 落 -12~-4、subtle 落 -20~-14；类型/锚点语义与 sfx-map 规则一致。
 */
export const MOTION_SOUND_OVERRIDES: Record<string, SoundSignatureSpec> = {
  // ── 入场 ent- ──
  'ent-impact-frame': { cues: [cueSig('impact', 'start', 'primary', '冲击帧重音', { gainDb: -8, note: '与反色闪帧/震屏同帧，全片 ≤2 次' })] },
  'ent-pop-scale': { cues: [cueSig('pop', 'peak', 'primary', '弹性落定', { gainDb: -12, note: '缩放 overshoot 峰值帧' })] },
  'ent-slide-fade': { cues: [cueSig('whoosh', 'settle', 'subtle', '滑入落定', { gainDb: -14, note: '方向感与运动方向一致' })] },
  'ent-mask-reveal': { cues: [cueSig('whoosh', 'settle', 'subtle', '遮罩揭示完成', { gainDb: -16, note: '扫过声方向与遮罩展开一致' })] },
  'ent-draw-on': { cues: [cueSig('custom', 'start', 'subtle', 'pencil scratch', { gainDb: -18, note: '描画全程持续（≈推荐时长），收笔即收声' })] },
  'ent-rise': { cues: [cueSig('whoosh', 'settle', 'subtle', '升起落定', { gainDb: -14, note: '音高上行贴合升起语义' })] },
  'ent-smear-in': { cues: [cueSig('whoosh', 'settle', 'primary', '残影收形', { gainDb: -12, note: '短促锐利，方向与飞入一致' })] },
  'ent-weight-drop': { cues: [cueSig('impact', 'settle', 'primary', '落地砸定', { gainDb: -10, note: '重量感落地，峰值压落定帧后 0-40ms' })] },
  'ent-anticip-in': { cues: [cueSig('whoosh', 'settle', 'subtle', '主段落定', { gainDb: -14, note: '预备后拉段静默，whoosh 只给主段' })] },
  // ── 退场 ext- ──
  'ext-slide-accel': { cues: [cueSig('whoosh', 'start', 'subtle', '退场让位', { gainDb: -16, note: '音高下行' })] },
  'ext-obake-out': { cues: [cueSig('whoosh', 'start', 'primary', '残影消散', { gainDb: -12, note: '下行拖尾随残影收掉' })] },
  'ext-anticip-zip': { cues: [cueSig('whoosh', 'start', 'primary', '弹射出画', { gainDb: -12, note: '后坐段静默，弹射段短促下行' })] },
  // ── 强调 emp- ──
  'emp-hit-stop': { epiphany: true },
  'emp-tome-e': { epiphany: true },
  'emp-count-up': {
    cues: [
      cueSig('tick', 'start', 'subtle', '计数滚动', { gainDb: -18, repeatEveryMs: 120, note: 'tick 循环与读数同长，双样本交替防机枪' }),
      cueSig('ding', 'settle', 'primary', '计数定格', { gainDb: -12, note: '定格帧的听觉句号' }),
    ],
  },
  'emp-shake': { cues: [cueSig('rumble', 'start', 'primary', '震动重音', { gainDb: -10, note: '低频为主，避开旁白中频' })] },
  'emp-squash-pop': { cues: [cueSig('pop', 'peak', 'primary', '压扁反弹', { gainDb: -12, note: '压扁最深帧一声软 thud，弹起不另配' })] },
  'emp-pulse': { cues: [cueSig('tick', 'peak', 'subtle', '强调脉冲', { gainDb: -16, note: '每镜 ≤2 次防琐碎' })] },
  'emp-tame-tsume': {
    cues: [
      cueSig('riser', 'start', 'primary', '蓄力渐强', { gainDb: -12, note: 'タメツメ蓄力段 riser 渐强' }),
      cueSig('impact', 'settle', 'primary', '爆发落点', { gainDb: -8, note: '爆发帧压 impact，与蓄力 riser 成对' }),
    ],
  },
  // ── 转场 trn- ──
  'trn-whip-pan': { cues: [cueSig('whoosh', 'peak', 'primary', '甩镜最快点', { gainDb: -6, note: '包络匹配镜头速度曲线' })] },
  'trn-flash-cut': { cues: [cueSig('impact', 'peak', 'primary', '白帧闪切', { gainDb: -6, note: '闪切必配音效，全片 ≤3 次' })] },
  'trn-push': { cues: [cueSig('whoosh', 'peak', 'primary', '推移换景', { gainDb: -10, note: 'peak 对齐新画面落定' })] },
  'trn-zoom-through': { cues: [cueSig('whoosh', 'peak', 'primary', '穿越变焦', { gainDb: -10, note: '穿越最快段' })] },
  'trn-dezaki-pan': { cues: [cueSig('riser', 'start', 'primary', '三段递进', { gainDb: -12, note: '一条长 riser 托三段，第三段落定收干净' })] },
  // ── 运镜 cam- ──
  'cam-crash-zoom': {
    cues: [
      cueSig('whoosh', 'start', 'primary', '急推起动', { gainDb: -10, note: '起动气流，与到位 impact 成对' }),
      cueSig('impact', 'settle', 'primary', '急推到位', { gainDb: -8, note: '到位帧压重音' }),
    ],
  },
  'cam-push-in': { cues: [cueSig('riser', 'start', 'subtle', '缓推全程', { gainDb: -16, note: '只在揭示重要结论的推镜保留' })] },
  'cam-whip-pan': { cues: [cueSig('whoosh', 'peak', 'primary', '甩摇最快点', { gainDb: -10, note: '起播提前 10-20ms' })] },
  'cam-kanada-pers': { cues: [cueSig('whoosh', 'peak', 'primary', '金田冲拉', { gainDb: -10, note: '与姿态硬跳节奏咬合' })] },
  // ── 编排 cho- ──
  'cho-hero-handoff': { cues: [cueSig('whoosh', 'settle', 'subtle', '主角交接', { gainDb: -16, note: '一次交接一声，给新主体' })] },
  'cho-stagger-list': { cues: [cueSig('whoosh', 'start', 'subtle', '整组级联', { gainDb: -18, note: '整组只配一声，绝不逐条' })] },
  // ── 氛围 amb- ──
  'amb-breathing': { cues: [cueSig('rumble', 'start', 'subtle', '呼吸底床', { gainDb: -20, note: '持续氛围声，主体由 BGM 底床承担' })] },
  // ── 数据 dat- ──
  'dat-number-roll': {
    cues: [
      cueSig('tick', 'start', 'subtle', '数字滚动', { gainDb: -18, repeatEveryMs: 120, note: 'tick 连发与读数同长' }),
      cueSig('ding', 'settle', 'primary', '数字定格', { gainDb: -12, note: '"到账"的听觉句号' }),
    ],
  },
  'dat-bar-grow': {
    cues: [
      cueSig('riser', 'start', 'subtle', '柱体生长', { gainDb: -18, note: '随生长起止，只给主角柱' }),
      cueSig('tick', 'settle', 'subtle', '生长落定', { gainDb: -16, note: '落定帧轻点' }),
    ],
  },
  'dat-tame-reveal': { epiphany: true },
  'dat-map-plot': { cues: [cueSig('pop', 'start', 'subtle', '坐标点亮', { gainDb: -18, note: '只配主角点，音高最高' })] },
  // ── 文字 txt- ──
  'txt-tome-kanji': { cues: [cueSig('impact', 'peak', 'primary', '大字落地', { gainDb: -8, note: '与震屏同帧，停帧期间静默' })] },
  'txt-keyword-pop': { cues: [cueSig('pop', 'peak', 'subtle', '关键词轻点', { gainDb: -16, note: '与旁白重读音节同帧，一句最多 1 次' })] },
  // ── shotcraft sc- ──
  'sc-impact-feedback': { cues: [cueSig('impact', 'peak', 'primary', '命中帧重音', { gainDb: -8, note: '顿帧+反馈物+负片同帧' })] },
  'sc-digit-roll': {
    cues: [
      cueSig('tick', 'start', 'subtle', '逐位锁定', { gainDb: -16, repeatEveryMs: 120, note: '哒-哒-哒逐位锁定，双样本交替防机枪' }),
      cueSig('ding', 'settle', 'primary', '全体锁定', { gainDb: -12, note: '整体加深脉冲帧' }),
    ],
  },
}

/**
 * ② 类别前缀默认表：九族各一条兜底签名。
 * amb- 族是 subtle 层持续声（rumble/shimmer -18dB）——细微氛围也有隐含存在感。
 */
export const CATEGORY_SOUND_DEFAULTS: Record<string, { cues: SignatureCue[] }> = {
  'ent-': { cues: [cueSig('whoosh', 'settle', 'subtle', '入场落定', { gainDb: -16 })] },
  'ext-': { cues: [cueSig('whoosh', 'start', 'subtle', '退场让位', { gainDb: -18, note: '音高下行' })] },
  'emp-': { cues: [cueSig('tick', 'peak', 'subtle', '强调轻点', { gainDb: -16 })] },
  'trn-': { cues: [cueSig('whoosh', 'peak', 'primary', '转场换景', { gainDb: -10 })] },
  'cam-': { cues: [cueSig('whoosh', 'start', 'subtle', '运镜气流', { gainDb: -18 })] },
  'cho-': { cues: [cueSig('whoosh', 'start', 'subtle', '编排整组一声', { gainDb: -18, note: '整组一声不逐条' })] },
  'amb-': { cues: [cueSig('shimmer', 'start', 'subtle', '氛围持续层', { gainDb: -18, note: '持续声（rumble/shimmer 按语义二选一），主体由 BGM 底床承担' })] },
  'dat-': { cues: [cueSig('tick', 'settle', 'subtle', '数据落定', { gainDb: -18, note: '一镜一声，落定即重音' })] },
  'txt-': { cues: [cueSig('pop', 'peak', 'subtle', '文字轻点', { gainDb: -18 })] },
}

/** ③ 按 beat.action 兜底：预设查不到时的最后一级（enter/camera/emphasize 缺省增益走 subtleGainDb 选项） */
export const ACTION_SOUND_FALLBACKS: Record<BeatEvent['action'], SignatureCue> = {
  enter: cueSig('whoosh', 'settle', 'subtle', '元素启动'),
  emphasize: cueSig('pop', 'peak', 'subtle', '元素强调'),
  exit: cueSig('whoosh', 'start', 'subtle', '元素退场', { gainDb: -18, note: '音高下行' }),
  camera: cueSig('whoosh', 'start', 'subtle', '运镜'),
  swap: cueSig('whoosh', 'settle', 'primary', '元素切换', { gainDb: -10 }),
  count: cueSig('tick', 'start', 'primary', '计数', { gainDb: -12 }),
  draw: cueSig('custom', 'start', 'primary', '描画声', { gainDb: -12, note: '书写/描画类素材（pencil scratch）' }),
}

const PRESET_RECOMMENDED_MS = new Map<string, number>(
  BUILTIN_MOTION_PRESETS.map((preset) => [preset.id, preset.durationMs.recommended]),
)

/** 预设推荐时长（相位计算基准），查不到时 300ms 兜底 */
export function presetRecommendedMs(presetId: string): number {
  return PRESET_RECOMMENDED_MS.get(presetId) ?? FALLBACK_DURATION_MS
}

/** 相位 → 相对 beat.atMs 的偏移：start=0、peak=recommended×0.6、settle=recommended */
export function phaseOffset(phase: SoundPhase, recommendedMs: number): number {
  if (phase === 'start') return 0
  if (phase === 'peak') return Math.round(recommendedMs * 0.6)
  return recommendedMs
}

/** 签名解析三级链：精确覆盖 → 类别前缀默认 → beat.action 兜底（对任意输入都不落空） */
export function resolveSoundSignature(presetId: string, action: BeatEvent['action']): SoundSignature {
  const override = presetId ? MOTION_SOUND_OVERRIDES[presetId] : undefined
  if (override) return { source: 'override', epiphany: override.epiphany === true, cues: override.cues ?? [] }
  if (presetId) {
    for (const [prefix, spec] of Object.entries(CATEGORY_SOUND_DEFAULTS)) {
      if (presetId.startsWith(prefix)) return { source: 'category', epiphany: false, cues: spec.cues }
    }
  }
  return { source: 'action', epiphany: false, cues: [ACTION_SOUND_FALLBACKS[action]] }
}

// ── 编织内部结构 ─────────────────────────────────────────────────
type Candidate = {
  event: string
  type: SfxCue['type']
  atMs: number
  gainDb: number
  note: string
  layer: WeaveLayer
  /** 同一 beat/接缝展开的 cue 共享 group：设计好的声音句式内部豁免同 target 去重 */
  group: string
  /** beat.target；接缝声无目标记 '' */
  target: string
}

function clampGain(value: number, range: { min: number; max: number }): number {
  return Math.min(range.max, Math.max(range.min, value))
}

function compareText(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

function layerRank(layer: WeaveLayer): number {
  return layer === 'primary' ? 0 : 1
}

/** 冲突裁决顺序：primary 先于 subtle → 类型优先级降序 → 时间升序 → group/event 字典序（保证确定性） */
function compareKeep(a: Candidate, b: Candidate): number {
  return (
    layerRank(a.layer) - layerRank(b.layer) ||
    SFX_TYPE_PRIORITY[b.type] - SFX_TYPE_PRIORITY[a.type] ||
    a.atMs - b.atMs ||
    compareText(a.group, b.group) ||
    compareText(a.event, b.event)
  )
}

function isEpiphanyBeat(beat: BeatEvent): boolean {
  if (EPIPHANY_PRESET_IDS.has(beat.presetId)) return true
  return beat.action === 'emphasize' && EPIPHANY_NOTE_RE.test(beat.note)
}

/** C3 顿悟三段式展开：riser 蓄力 → 微真空（写进 note 的混音指令）→ 落锤 → shimmer 尾韵 */
function epiphanyCandidates(beat: BeatEvent, group: string): Candidate[] {
  return [
    {
      event: 'C3 riser 蓄力',
      type: 'riser',
      atMs: Math.max(0, beat.atMs - EPIPHANY_RISER_LEAD_MS),
      gainDb: -10,
      note: `${AUTO_NOTE_MARK}[C3] 揭晓前微真空 300-500ms：BGM 全抽`,
      layer: 'primary',
      group,
      target: beat.target,
    },
    {
      event: 'C3 落锤',
      type: 'impact',
      atMs: beat.atMs + EPIPHANY_IMPACT_DELAY_MS,
      gainDb: -6,
      note: `${AUTO_NOTE_MARK}[C3] 峰值压揭晓帧后 0-40ms，与揭晓词重读同帧`,
      layer: 'primary',
      group,
      target: beat.target,
    },
    {
      event: 'C3 尾韵',
      type: 'shimmer',
      atMs: beat.atMs + EPIPHANY_SHIMMER_DELAY_MS,
      gainDb: -16,
      note: `${AUTO_NOTE_MARK}[C3] 尾音留白：至 +1500ms 无新声音事件`,
      layer: 'subtle',
      group,
      target: beat.target,
    },
  ]
}

function candidateOf(beat: BeatEvent, group: string, cue: SignatureCue, atMs: number, subtleGainDb: number): Candidate {
  const range = cue.layer === 'primary' ? PRIMARY_GAIN_RANGE : SUBTLE_GAIN_RANGE
  const gainDb = clampGain(cue.gainDb ?? (cue.layer === 'primary' ? DEFAULT_PRIMARY_GAIN_DB : subtleGainDb), range)
  return {
    event: cue.event,
    type: cue.type,
    atMs: Math.max(0, Math.round(atMs)),
    gainDb,
    note: cue.note ? `${AUTO_NOTE_MARK} ${cue.note}` : AUTO_NOTE_MARK,
    layer: cue.layer,
    group,
    target: beat.target,
  }
}

function beatCandidates(shot: Shot, subtleGainDb: number): Candidate[] {
  const out: Candidate[] = []
  ;(shot.beats ?? []).forEach((beat, index) => {
    const group = `beat-${index}`
    const signature = resolveSoundSignature(beat.presetId, beat.action)
    if (isEpiphanyBeat(beat) || signature.epiphany) {
      out.push(...epiphanyCandidates(beat, group))
      return
    }
    const durationMs = presetRecommendedMs(beat.presetId)
    for (const cue of signature.cues) {
      const baseAtMs = beat.atMs + phaseOffset(cue.phase, durationMs)
      if (cue.repeatEveryMs && cue.repeatEveryMs > 0) {
        const count = Math.min(MAX_BURST_CUES, Math.max(1, Math.ceil(durationMs / cue.repeatEveryMs)))
        for (let i = 0; i < count; i += 1) {
          out.push(candidateOf(beat, group, cue, baseAtMs + i * cue.repeatEveryMs, subtleGainDb))
        }
      } else {
        out.push(candidateOf(beat, group, cue, baseAtMs, subtleGainDb))
      }
    }
  })
  return out
}

/** 接缝补声：seam.presetId（trn-*）存在且 seam.sfx 为空时，用 matchSfxRule 补一条转场声（静默规则 energy 0 不补） */
function seamCandidates(shot: Shot): Candidate[] {
  const seam = shot.motion?.seam
  if (!seam || !seam.presetId.startsWith('trn-') || seam.sfx.trim() !== '') return []
  const rule = matchSfxRule(seam.presetId)
  if (!rule || rule.energy === 0) return []
  const layer: WeaveLayer = rule.energy >= 2 ? 'primary' : 'subtle'
  const range = layer === 'primary' ? PRIMARY_GAIN_RANGE : SUBTLE_GAIN_RANGE
  return [
    {
      event: `接缝转场（${seam.presetId}）`,
      type: rule.sfxType,
      atMs: Math.max(0, Math.round(shot.durationSec * 1000) - SEAM_TAIL_MS),
      gainDb: clampGain(rule.gainDb, range),
      note: `${AUTO_NOTE_MARK}[seam] ${rule.anchor}；素材 ${rule.durationHint}`,
      layer,
      group: 'seam',
      target: '',
    },
  ]
}

function clashesSameTarget(cue: Candidate, kept: Candidate[]): boolean {
  return kept.some(
    (other) =>
      other.target !== '' &&
      other.target === cue.target &&
      other.group !== cue.group &&
      Math.abs(other.atMs - cue.atMs) < SAME_TARGET_MIN_GAP_MS,
  )
}

/** 同一 target 500ms 去重（跨 beat）：按裁决顺序贪心保留，组内句式豁免 */
function dedupeSameTarget(candidates: Candidate[]): Candidate[] {
  const kept: Candidate[] = []
  for (const cue of [...candidates].sort(compareKeep)) {
    if (!clashesSameTarget(cue, kept)) kept.push(cue)
  }
  return kept
}

type GateResult = { kept: Candidate[]; demoted: Candidate[] }

/** primary 相邻间隔 ≥600ms：按优先级贪心，落选者交给降级通道 */
function enforcePrimaryGap(primaries: Candidate[]): GateResult {
  const kept: Candidate[] = []
  const demoted: Candidate[] = []
  for (const cue of [...primaries].sort(compareKeep)) {
    if (kept.some((other) => Math.abs(other.atMs - cue.atMs) < PRIMARY_MIN_GAP_MS)) demoted.push(cue)
    else kept.push(cue)
  }
  return { kept, demoted }
}

/** 每秒 primary 配额（1s 桶）：超额者按优先级淘汰进降级通道 */
function enforcePrimaryBudget(primaries: Candidate[], maxPerSecond: number): GateResult {
  const kept: Candidate[] = []
  const demoted: Candidate[] = []
  const usedPerBucket = new Map<number, number>()
  for (const cue of [...primaries].sort(compareKeep)) {
    const bucket = Math.floor(cue.atMs / 1000)
    const used = usedPerBucket.get(bucket) ?? 0
    if (used < maxPerSecond) {
      usedPerBucket.set(bucket, used + 1)
      kept.push(cue)
    } else {
      demoted.push(cue)
    }
  }
  return { kept, demoted }
}

/** 镜头开场 0-400ms 内至多 1 记 primary（§4.1 开场克制） */
function enforceOpeningWindow(primaries: Candidate[]): GateResult {
  const kept: Candidate[] = []
  const demoted: Candidate[] = []
  let openingUsed = 0
  for (const cue of [...primaries].sort(compareKeep)) {
    if (cue.atMs < OPENING_WINDOW_MS) {
      if (openingUsed >= 1) {
        demoted.push(cue)
        continue
      }
      openingUsed += 1
    }
    kept.push(cue)
  }
  return { kept, demoted }
}

function toWovenCue(cue: Candidate): WovenCue {
  const core = SfxCueSchema.parse({ event: cue.event, type: cue.type, atMs: cue.atMs, gainDb: cue.gainDb, note: cue.note })
  return { ...core, layer: cue.layer, source: 'auto' }
}

function toUserWovenCue(cue: SfxCue): WovenCue {
  const core = SfxCueSchema.parse(cue)
  const layer: WeaveLayer = core.gainDb !== undefined && core.gainDb >= PRIMARY_GAIN_RANGE.min ? 'primary' : 'subtle'
  return { ...core, layer, source: 'user' }
}

function atOf(cue: WovenCue): number {
  return cue.atMs ?? Number.POSITIVE_INFINITY
}

function compareWovenOutput(a: WovenCue, b: WovenCue): number {
  return (
    atOf(a) - atOf(b) ||
    layerRank(a.layer) - layerRank(b.layer) ||
    SFX_TYPE_PRIORITY[b.type] - SFX_TYPE_PRIORITY[a.type] ||
    compareText(a.event, b.event) ||
    compareText(a.note, b.note)
  )
}

/**
 * 逐节拍编织单镜音效：beats + 运动预设 → 毫秒级 cue（primary 事件重音 + subtle 隐含低响度声）。
 * 输出确定性（同输入同输出）、按 atMs 升序、核心字段全部通过 SfxCueSchema 校验。
 */
export function weaveShotSfx(shot: Shot, options?: WeaveOptions): WovenCue[] {
  const maxPrimaryPerSecond = Math.max(1, Math.floor(options?.maxPrimaryPerSecond ?? 1))
  const subtleGainDb = clampGain(options?.subtleGainDb ?? DEFAULT_SUBTLE_GAIN_DB, SUBTLE_GAIN_RANGE)
  const keepUserCues = options?.keepUserCues ?? true
  const userCues = keepUserCues ? shot.sound?.sfx ?? [] : []

  let candidates = [...beatCandidates(shot, subtleGainDb), ...seamCandidates(shot)]

  // 用户手填保护：auto cue 与 user cue 相距 <150ms 时放弃 auto
  candidates = candidates.filter(
    (cue) => !userCues.some((user) => user.atMs !== undefined && Math.abs(user.atMs - cue.atMs) < USER_CUE_GUARD_MS),
  )

  candidates = dedupeSameTarget(candidates)

  // primary 密度纪律三道闸：600ms 间隔 → 每秒配额 → 开场窗；落选者降级为 subtle 保留
  const primaries = candidates.filter((cue) => cue.layer === 'primary')
  const subtles = candidates.filter((cue) => cue.layer === 'subtle')
  const afterGap = enforcePrimaryGap(primaries)
  const afterBudget = enforcePrimaryBudget(afterGap.kept, maxPrimaryPerSecond)
  const afterOpening = enforceOpeningWindow(afterBudget.kept)

  const keptCues = [...afterOpening.kept, ...subtles]
  for (const loser of [...afterGap.demoted, ...afterBudget.demoted, ...afterOpening.demoted]) {
    const asSubtle: Candidate = { ...loser, layer: 'subtle', gainDb: subtleGainDb }
    // 降级保留的前提：不与既留 cue 触发同 target 500ms 规则，否则彻底放弃
    if (!clashesSameTarget(asSubtle, keptCues)) keptCues.push(asSubtle)
  }

  const woven = [...keptCues.map(toWovenCue), ...userCues.map(toUserWovenCue)]
  woven.sort(compareWovenOutput)
  return woven
}

/** 全项目编织：Map 键为 shotId，迭代顺序即镜头顺序 */
export function weaveProjectSfx(project: Project, options?: WeaveOptions): Map<string, WovenCue[]> {
  const result = new Map<string, WovenCue[]>()
  for (const shot of project.shots) result.set(shot.id, weaveShotSfx(shot, options))
  return result
}
