import type { MotionEnergy, Shot, ShotEnergy, ShotMotion } from '@/lib/contracts'
import type { NarrativeRole } from '@/lib/science/schemas'

/**
 * 能量曲线（纯函数）：把每个镜头折算成 0-100 的能量分，输出全片张弛曲线与体检发现。
 *
 * 理论底座：docs/research/2026-07-20-节奏与能量曲线调研.md（下称「调研」）。
 * 分工：lib/pacing.ts 管局部切换密度（这一段闷不闷），本文件管全片能量的宏观形状
 * （高潮在哪、蓄力够不够、结尾收在哪个高度）——见调研 §0 第 3 条。
 * 所有规则只建议不阻断（调研 §3 分级建议，呼应 Murch 六准则的权重序）。
 * 能量来源两级：Shot.energy 显式标注（导演钉档，EXPLICIT_ENERGY_SCORE 直取）优先，
 * 未标注按角色+运动+时长推断——落地方案见 docs/research/2026-07-20-能量曲线落地报告.md。
 * 时长信号配音感知：镜头带真实配音（narration.durationMs > 0）时，时长修正改按
 * (durationMs + tailMs) / 1000 取实长（audio-first 主时间轴，契约注释「镜头时长 =
 * durationMs + tailMs」，与 worker 端 narrationAwareDuration 同口径），durationSec 仅作估算兜底。
 */

// ---------------------------------------------------------------------------
// 类型
// ---------------------------------------------------------------------------

/** shotEnergy 只依赖这六个字段；传入完整 Shot 亦可 */
export type EnergyShotInput = Pick<
  Shot,
  'durationSec' | 'rollType' | 'motion' | 'science' | 'energy' | 'narration'
>

/** 曲线上的一个数据点；start 为按时长累计的起点秒，shotSequence 从 1 起、按分镜表当前顺序 */
export type EnergyPoint = {
  shotSequence: number
  energy: number
  start: number
  duration: number
  /** true = 能量分来自导演显式标注（Shot.energy）；缺省 = 推断值（面板以半透明区分） */
  explicit?: boolean
  /** true = 时长来自真实配音 (narration.durationMs + tailMs)/1000；缺省 = durationSec 估算 */
  narrationAware?: boolean
}

export type EnergyLevel = 'warn' | 'info'

export type EnergyFinding = {
  id: string
  level: EnergyLevel
  /** 1 起、按分镜表当前顺序的镜头号；全片级发现不带 */
  shotSequence?: number
  title: string
  detail: string
}

export type EnergyStats = {
  /** 全片平均能量（1 位小数） */
  avgEnergy: number
  /** 全片峰值能量 */
  peakEnergy: number
  /** 峰值位置：最后一个最高能量连续段的时间中点 ÷ 总时长（0-100 整数百分比，调研 R1 口径） */
  peakAtPercent: number
  /** 谷底数：能量方向由降转升的拐点个数 */
  valleyCount: number
  /** 张弛交替度启发式得分 0-100，公式见 rhythmScore 计算处注释 */
  rhythmScore: number
  /** 时长走真实配音口径（narration.durationMs > 0）的镜头数；0 = 全片仍是 durationSec 估算 */
  narrationAwareCount: number
}

export type EnergyReport = { findings: EnergyFinding[]; stats: EnergyStats }

/** 运动预设 id → 能量档（来自 GET /api/library/motion 的 presets[].energy） */
export type PresetEnergyById = Record<string, MotionEnergy>

// ---------------------------------------------------------------------------
// 能量档常量（调研 §3.0：E1 静息 / E2 讲解基线 / E3 兴趣点 / E4 峰值）
// ---------------------------------------------------------------------------

/** E3 兴趣档下界：开场钩子至少要到这一档（调研 R2「首镜能量档 ≥ E3」） */
export const TIER_MID_MIN = 55
/** E4 峰值档下界：全片至少要有一镜到这一档才算有高潮（调研 R1「若无任何 E4 镜 → 全片没有峰」） */
export const TIER_HIGH_MIN = 70

/**
 * 显式能量档 → 能量分：Shot.energy 四档与渲染端 RenderEnergy 同刻度，
 * 分值取各档中枢（拆解报告 §10.2 映射建议：calm→25 / low→40 / medium→55 / high→75），
 * 与 E1-E4 阈值对齐——medium 恰在 E3 下界（TIER_MID_MIN=55）、high 过 E4 下界（TIER_HIGH_MIN=70）。
 * 标注即导演意图钉死：不再叠加运动加成与时长修正（与渲染端 energyOf「显式值优先、不混合」同语义）。
 */
export const EXPLICIT_ENERGY_SCORE: Record<ShotEnergy, number> = {
  calm: 25,
  low: 40,
  medium: 55,
  high: 75,
}

/**
 * 叙事角色基础分。档位对应关系取自调研 §3.0 静态推导表：
 * hook=E4（70）；problem/analogy=E3（60/55）；explain/summary=E2（40/45）。
 * evidence 基础分留在 50（E2-E3 之间）：调研 §4 说证据揭示「短促有力」，其峰值靠
 * 短镜修正（+8）与 high 运动加成（+22）自然顶上去，而不是靠基础分。
 * cta 取 65：调研 §4 cta 行为 E2-E3、「结尾段清晰而有能量」，R8 允许小翘尾收束。
 */
export const ROLE_BASE_ENERGY: Record<NarrativeRole, number> = {
  hook: 70,
  problem: 60,
  analogy: 55,
  evidence: 50,
  summary: 45,
  cta: 65,
  explain: 40,
}

/** 无叙事角色时按 rollType 兜底：B-roll 自带一次画面切换、算轻兴趣点（调研 §3.0 修正项「A↔B 互切 +0.5 档」），故略高于 A-roll */
export const NO_ROLE_BASE_ENERGY: Record<Shot['rollType'], number> = {
  'a-roll': 45,
  'b-roll': 50,
}

/**
 * 运动加成：取该镜 motion 五字段（entrance/emphasis/exit/transitionOut/camera）
 * 命中预设的最高能量档。calm 不加成；high 的 +22 足以把 E3 角色推进 E4 峰值档
 * （55+22=77），对应调研 §2.5「能量档 ↔ 运动强度」与 R1 的 E4 判定。
 */
export const MOTION_ENERGY_BONUS: Record<MotionEnergy, number> = {
  calm: 0,
  medium: 10,
  high: 22,
}

/**
 * 时长修正：短镜提速加分、长镜降速减分（调研 R13「能量-镜长负相关」：Murch 动作
 * 25 切/分 vs 对白 6 切/分；副歌切换密度约为主歌两倍）。
 * 2.5s 取抖音 ASL 参考区间 2-4s 的下沿附近（lib/pacing.ts PLATFORM_ASL_REFERENCES）；
 * 12s 略超教育类「一次视觉变化 7-10s」的上限（调研 §2.4 Editing Machine 口径）。
 */
export const SHORT_SHOT_SEC = 2.5
export const SHORT_SHOT_BONUS = 8
export const LONG_SHOT_SEC = 12
export const LONG_SHOT_PENALTY = -8

/**
 * 配音感知开关：true 时，镜头带真实配音（narration.durationMs > 0）的时长信号
 * 改按 (durationMs + tailMs) / 1000 取实长（契约 ShotNarrationSchema 注释「镜头时长 =
 * durationMs + tailMs」的 audio-first 口径，与 worker/executors 的 narrationAwareDuration
 * 同一换算），durationSec 只在未配音时兜底。影响：shotEnergy 的时长修正、曲线 X 轴累计、
 * R5/R14 等依赖时长的规则。导出为常量开关便于回退对照（置 false 即恢复纯 durationSec 行为）。
 */
export const NARRATION_AWARE_DURATION = true

// ---------------------------------------------------------------------------
// 体检阈值
// ---------------------------------------------------------------------------

/** 平原疲劳：连续同带镜头数下限，取调研 R3 区间「4-6 镜」的下沿 4 */
export const PLATEAU_RUN = 4
/** 平原疲劳：能量带宽（差值 < 10 视为「同档」，约等于调研 §3.0 半档） */
export const PLATEAU_BAND = 10
/** 高潮前置红线：峰值中点落在前 40% 报偏移（调研 R1「若 < 0.4 → 高潮前置」） */
export const CLIMAX_EARLY_PERCENT = 40
/** 高潮压尾红线：峰值中点落在最后 10% 报偏移（调研 R1 可调区间 [0.5, 0.9] 的上界） */
export const CLIMAX_LATE_PERCENT = 90
/** 建议高潮区 60-75%：三幕派（77-99% 前的蓄力）、黄金分割派（61.8%）与数据派（S 级剧本 60-75% 下探后急升）的交集，见调研 R1 与 §2.2 */
export const CLIMAX_IDEAL_MIN_PERCENT = 60
export const CLIMAX_IDEAL_MAX_PERCENT = 75
/** 锯齿疲劳：相邻能量跳变红线（调研 R10「|ΔE| ≥ 2 档」的 0-100 分制换算，约 1.5 档） */
export const SAWTOOTH_JUMP = 45
/** 锯齿疲劳：至少要有这么多次跳变才谈得上「锯齿」（单次大跳只是一次强转折） */
export const SAWTOOTH_MIN_JUMPS = 2

/** rhythmScore：|ΔE| 小于该值视为近平段、不改变方向 */
export const RHYTHM_FLAT_EPSILON = 5
/** rhythmScore 理想摆幅带下界 = 平原带宽（R3）；上界 = 锯齿红线（R10） */
export const RHYTHM_AMPLITUDE_MIN = 10
export const RHYTHM_AMPLITUDE_MAX = 45

/** 峰前蓄力谷（R4）：回看峰前的镜头数，取调研「主峰之前 1-3 镜」区间的工程化 1-2 镜 */
export const PRE_PEAK_LOOKBACK = 2
/** 峰前蓄力谷（R4）：峰前镜与峰值差 < 10（同带无反差，约调研 §3.0 半档）即缺谷 */
export const PRE_PEAK_DROP = 10
/** 峰后消化拍（R5）：峰后一镜与峰值差 < 5（不足调研「回落 ≥1 档」的下限信号）视为没落下来 */
export const POST_PEAK_DROP = 5
/** 峰后消化拍（R5）：消化拍最短时长，取调研「时长 ≥ 2-4s」区间中位 3s */
export const DIGEST_MIN_SEC = 3
/** 三段峰值递进（R7）：镜数下限，不足三段各约 2 镜时样本太碎、跳过（调研按时长三等分） */
export const TRIPTYCH_MIN_SHOTS = 6
/** 高能占比走廊（R14）：energy ≥ 70（E4 高潮档，调研原文以 E≥3 表述、本实现从严取 E4）时长占比下界 20% */
export const HIGH_ENERGY_RATIO_MIN = 0.2
/** 高能占比走廊（R14）：高能时长占比上界 45%（MrBeast 教训：全程高能=麻木） */
export const HIGH_ENERGY_RATIO_MAX = 0.45

const LEVEL_RANK: Record<EnergyLevel, number> = { warn: 0, info: 1 }

// ---------------------------------------------------------------------------
// 工具
// ---------------------------------------------------------------------------

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

function fmtSec(value: number): string {
  return String(round1(value))
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** 宽容读取叙事角色：science 缺失或结构异常时一律视为无角色（与 lib/pacing.ts 同口径） */
function roleOf(shot: EnergyShotInput): string {
  const role: unknown = shot.science?.narrativeRole
  return typeof role === 'string' ? role : ''
}

/** 宽容读取显式能量档：非四档合法值一律视为未标注（与渲染端 sanitizeEnergy 同口径） */
export function explicitEnergyOf(shot: EnergyShotInput): ShotEnergy | undefined {
  const value: unknown = shot.energy
  return value === 'calm' || value === 'low' || value === 'medium' || value === 'high' ? value : undefined
}

/**
 * 有效时长（秒）：带真实配音时取 (durationMs + tailMs)/1000（audio-first），否则回落 durationSec。
 * 宽容读取：narration 缺失/结构异常/durationMs ≤ 0（如「待重配」复位态）一律走 durationSec 估算。
 */
export function effectiveDurationSec(shot: EnergyShotInput): { sec: number; narrationAware: boolean } {
  if (NARRATION_AWARE_DURATION) {
    const narration = shot.narration
    const durationMs: unknown = narration?.durationMs
    if (typeof durationMs === 'number' && Number.isFinite(durationMs) && durationMs > 0) {
      const tailMsRaw: unknown = narration?.tailMs
      const tailMs = typeof tailMsRaw === 'number' && Number.isFinite(tailMsRaw) && tailMsRaw > 0 ? tailMsRaw : 0
      return { sec: (durationMs + tailMs) / 1000, narrationAware: true }
    }
  }
  return { sec: shot.durationSec, narrationAware: false }
}

/** motion 五个预设槽位（syncNotes 是备注、vector/seam 是结构体，均不参与能量） */
const MOTION_PRESET_FIELDS = ['entrance', 'emphasis', 'exit', 'transitionOut', 'camera'] as const

function motionBonus(motion: ShotMotion | undefined, presetEnergyById: PresetEnergyById): number {
  if (!motion) return 0
  let best = 0
  for (const field of MOTION_PRESET_FIELDS) {
    const presetId = motion[field]
    if (typeof presetId !== 'string' || presetId === '') continue
    const energy = presetEnergyById[presetId]
    if (energy === undefined) continue
    best = Math.max(best, MOTION_ENERGY_BONUS[energy])
  }
  return best
}

// ---------------------------------------------------------------------------
// 能量计算
// ---------------------------------------------------------------------------

/**
 * 单镜能量分 0-100：
 * - 显式标注（Shot.energy）优先：直接取 EXPLICIT_ENERGY_SCORE 档位分，导演意图钉死；
 * - 未标注走推断：角色基础分 + 运动加成（五字段最高档） + 时长修正，钳制到 [0, 100]。
 * 时长修正的时长口径见 effectiveDurationSec（带真实配音的镜头按配音实长）。
 * 运动库缺失（presetEnergyById 为空）时推断自然降级为「无加成」。
 */
export function shotEnergy(shot: EnergyShotInput, presetEnergyById: PresetEnergyById): number {
  const explicit = explicitEnergyOf(shot)
  if (explicit !== undefined) return EXPLICIT_ENERGY_SCORE[explicit]
  const role = roleOf(shot)
  const base =
    (ROLE_BASE_ENERGY as Record<string, number | undefined>)[role] ?? NO_ROLE_BASE_ENERGY[shot.rollType]
  const bonus = motionBonus(shot.motion, presetEnergyById)
  const { sec } = effectiveDurationSec(shot)
  const durationAdjust = sec < SHORT_SHOT_SEC ? SHORT_SHOT_BONUS : sec > LONG_SHOT_SEC ? LONG_SHOT_PENALTY : 0
  return clamp(base + bonus + durationAdjust, 0, 100)
}

/** 全片能量曲线：x 按时长累计（start），y 为能量分；顺序与 project.shots 一致 */
export function buildEnergyCurve(
  project: { shots: readonly EnergyShotInput[] },
  presetEnergyById: PresetEnergyById,
): EnergyPoint[] {
  let cursor = 0
  return project.shots.map((shot, index) => {
    const { sec, narrationAware } = effectiveDurationSec(shot)
    const point: EnergyPoint = {
      shotSequence: index + 1,
      energy: shotEnergy(shot, presetEnergyById),
      start: cursor,
      duration: sec,
      ...(explicitEnergyOf(shot) !== undefined ? { explicit: true } : {}),
      ...(narrationAware ? { narrationAware: true } : {}),
    }
    cursor += sec
    return point
  })
}

// ---------------------------------------------------------------------------
// 体检
// ---------------------------------------------------------------------------

const EMPTY_STATS: EnergyStats = {
  avgEnergy: 0,
  peakEnergy: 0,
  peakAtPercent: 0,
  valleyCount: 0,
  rhythmScore: 0,
  narrationAwareCount: 0,
}

/**
 * 时间轴三等分的各段峰值能量：镜头按时间中点归段，空段为 null。
 * R7（峰值递进）与 Dialog 的三等分虚线小标共用，保证两处口径一致。
 */
export function triptychPeaks(
  curve: EnergyPoint[],
  totalSec: number,
): [number | null, number | null, number | null] {
  const peaks: [number | null, number | null, number | null] = [null, null, null]
  if (totalSec <= 0) return peaks
  for (const point of curve) {
    const center = point.start + point.duration / 2
    const segment = Math.min(2, Math.max(0, Math.floor((center / totalSec) * 3)))
    const current = peaks[segment]
    peaks[segment] = current === null ? point.energy : Math.max(current, point.energy)
  }
  return peaks
}

/**
 * 全片能量体检：十条规则 + 统计。空曲线返回空发现与全零统计。
 * 规则分级遵循「故事形状层可 warn、其余 info 起步」的调研建议（§3 分级建议）。
 */
export function lintEnergy(curve: EnergyPoint[], totalSec: number): EnergyReport {
  const findings: EnergyFinding[] = []
  const count = curve.length
  if (count === 0) return { findings, stats: { ...EMPTY_STATS } }

  const energies = curve.map((point) => point.energy)
  const peakEnergy = Math.max(...energies)

  // 峰值位置：取「最后一个」达到峰值的连续段的时间中点。取最后而非最先，是因为调研 R7
  // 允许开场钩子做 E4 短闪（悬念预告），真正要校验位置的是后段的主峰完整揭示。
  let peakEnd = energies.lastIndexOf(peakEnergy)
  let peakBegin = peakEnd
  while (peakBegin > 0 && energies[peakBegin - 1] === peakEnergy) peakBegin -= 1
  const peakSegStart = curve[peakBegin].start
  const peakSegEnd = curve[peakEnd].start + curve[peakEnd].duration
  const peakAtPercent = totalSec > 0 ? clamp(Math.round(((peakSegStart + peakSegEnd) / 2 / totalSec) * 100), 0, 100) : 0

  // a. energy-plateau（warn）：连续 ≥4 镜能量差 <10（窗口内最大-最小 < 带宽，即「同档」）。调研 R3。
  let runFrom = 0
  while (runFrom < count) {
    let lo = energies[runFrom]
    let hi = energies[runFrom]
    let runTo = runFrom
    while (runTo + 1 < count) {
      const next = energies[runTo + 1]
      if (Math.max(hi, next) - Math.min(lo, next) >= PLATEAU_BAND) break
      lo = Math.min(lo, next)
      hi = Math.max(hi, next)
      runTo += 1
    }
    const runLength = runTo - runFrom + 1
    if (runLength >= PLATEAU_RUN) {
      const runSec = curve[runTo].start + curve[runTo].duration - curve[runFrom].start
      findings.push({
        id: `energy-plateau-${curve[runFrom].shotSequence}-${curve[runTo].shotSequence}`,
        level: 'warn',
        shotSequence: curve[runFrom].shotSequence,
        title: '平原疲劳',
        detail: `镜头 ${curve[runFrom].shotSequence}~${curve[runTo].shotSequence} 连续 ${runLength} 镜能量差不足 ${PLATEAU_BAND}，约 ${fmtSec(runSec)} 秒走平。调研 R3：能量档不变即「电荷不变的非事件」（McKee），持续同强度会让观众麻木。建议插入类比、证据或提问镜头，或给其中一镜换高能运动预设打断平原。`,
      })
      runFrom = runTo + 1
    } else {
      runFrom += 1
    }
  }

  // b. no-climax（warn）：峰值 < 70，全片没有 E4 峰值档镜头。调研 R1/R7。
  const hasClimax = peakEnergy >= TIER_HIGH_MIN
  if (!hasClimax) {
    findings.push({
      id: 'no-climax',
      level: 'warn',
      title: '全片无高潮',
      detail: `全片能量峰值仅 ${peakEnergy}，低于高潮档 ${TIER_HIGH_MIN}（调研 E4 峰值档）。调研 R1/R7：主峰是全片形状的锚点，「终章应比一切都精彩」（Schell 兴趣曲线）。建议给关键揭示镜头配 high 能量运动预设，或把钩子/证据揭示的叙事强度做足。`,
    })
  }

  // c. climax-position（info）：峰值中点落在前 40% 或最后 10%。仅在存在高潮（峰值 ≥70）时
  // 校验位置，与 no-climax 互斥，避免「没有高潮」和「高潮位置不对」同时出现。调研 R1。
  if (hasClimax && (peakAtPercent < CLIMAX_EARLY_PERCENT || peakAtPercent > CLIMAX_LATE_PERCENT)) {
    const early = peakAtPercent < CLIMAX_EARLY_PERCENT
    findings.push({
      id: 'climax-position',
      level: 'info',
      shotSequence: curve[peakBegin].shotSequence,
      title: '高潮位置偏移',
      detail: `高潮宜在 ${CLIMAX_IDEAL_MIN_PERCENT}-${CLIMAX_IDEAL_MAX_PERCENT}% 处，当前在 ${peakAtPercent}%。${
        early
          ? '调研 R1：主峰应落在全片 55-85%（三幕结构、黄金分割 61.8% 与剧本数据派的交集）；高潮前置会让后半程无以为继。'
          : '调研 R1/R8：主峰压死在片尾会挤掉回落与收束的空间，结尾应留出余韵。'
      }`,
    })
  }

  // d. flat-opening（warn）：第 1 镜 < 55，开场没到 E3 兴趣档。调研 R2。
  const first = curve[0]
  if (first.energy < TIER_MID_MIN) {
    findings.push({
      id: 'flat-opening',
      level: 'warn',
      shotSequence: first.shotSequence,
      title: '开场能量不足',
      detail: `第 1 镜能量仅 ${first.energy}，低于兴趣档 ${TIER_MID_MIN}——「开场即钩子」。调研 R2：前 3 秒定生死、前 15-30 秒定去留（YouTube 官方口径）。建议首镜用 hook 角色并配高能运动预设高开。`,
    })
  }

  // e. no-cooldown（info）：最后一镜 > 70，收在峰顶没有余韵。调研 R8。
  const last = curve[count - 1]
  if (last.energy > TIER_HIGH_MIN) {
    findings.push({
      id: 'no-cooldown',
      level: 'info',
      shotSequence: last.shotSequence,
      title: '结尾未回落',
      detail: `最后一镜能量 ${last.energy}，高于 ${TIER_HIGH_MIN}——「结尾未回落」。调研 R8：结尾应回落到中档留余韵，收在峰顶就没有消化拍（Murch 眨眼点）。建议末镜降能量，或在其后补总结/行动引导低能镜。`,
    })
  }

  // f. sawtooth-fatigue（info）：相邻差 >45 的次数 ≥ 镜数一半。调研 R10。
  let jumpCount = 0
  for (let i = 1; i < count; i += 1) {
    if (Math.abs(energies[i] - energies[i - 1]) > SAWTOOTH_JUMP) jumpCount += 1
  }
  if (jumpCount >= SAWTOOTH_MIN_JUMPS && jumpCount * 2 >= count) {
    findings.push({
      id: 'sawtooth-fatigue',
      level: 'info',
      title: '锯齿疲劳',
      detail: `相邻镜头能量跳变超过 ${SAWTOOTH_JUMP} 共 ${jumpCount} 次，已达镜头数（${count}）的一半——「锯齿疲劳」。调研 R10：电击式高低交替与平原同样有害，观众抓不住呼吸感。建议按「升-升-降」节奏组重排，让蓄力有过程、释放有落点。`,
    })
  }

  // g. no-buildup-valley（info）：主峰前 1-2 镜能量全部 ≥ 峰值−10，高潮从高位平地起跳。调研 R4。
  // 与 climax-position 同口径：仅在存在高潮（峰值 ≥70）时校验，避免与 no-climax 叠报。
  if (hasClimax && peakBegin > 0) {
    const before = energies.slice(Math.max(0, peakBegin - PRE_PEAK_LOOKBACK), peakBegin)
    if (before.every((value) => value >= peakEnergy - PRE_PEAK_DROP)) {
      findings.push({
        id: 'no-buildup-valley',
        level: 'info',
        shotSequence: curve[peakBegin - 1].shotSequence,
        title: '高潮前缺蓄力谷',
        detail: `峰值镜头（镜 ${curve[peakBegin].shotSequence}）之前 ${before.length} 镜能量均 ≥ ${peakEnergy - PRE_PEAK_DROP}（峰值 ${peakEnergy} − ${PRE_PEAK_DROP}），高潮前缺蓄力谷。调研 R4：「找不到山谷，就体会不到山峰」（《A Quiet Place》声音设计），jump scare 前的静默、音乐 drop 前的抽空是同一机制——高潮直接从高位起跳会泄力。建议前一镜降能量制造反差，或在峰前插一个安静短镜/留白。`,
      })
    }
  }

  // h. no-digest-beat（info）：峰后一镜能量 ≥ 峰值−5 且时长 <3s——既没回落也没停留。调研 R5。
  if (hasClimax && peakEnd + 1 < count) {
    const next = curve[peakEnd + 1]
    if (next.energy >= peakEnergy - POST_PEAK_DROP && next.duration < DIGEST_MIN_SEC) {
      findings.push({
        id: 'no-digest-beat',
        level: 'info',
        shotSequence: next.shotSequence,
        title: '高潮后需要消化拍',
        detail: `峰值镜头（镜 ${curve[peakEnd].shotSequence}）之后一镜能量 ${next.energy}（≥ 峰值 ${peakEnergy} − ${POST_PEAK_DROP}）且时长仅 ${fmtSec(next.duration)}s（< ${DIGEST_MIN_SEC}s），高潮后需要消化拍。调研 R5：最高潮后观众需要「眨眼」消化（Murch：想法收束处即眨眼点），峰后立刻接新峰等于没有落点。建议峰后一镜降能量并留足 2-4s 余韵。`,
      })
    }
  }

  // i. peak-not-ascending（info）：时间轴三等分，段内峰值应逐段抬高（前段峰 ≥ 后段峰即违例）。调研 R7。
  // 镜数 <6 时三段各不足 2 镜、样本太碎，跳过；镜头按时间中点归段，空段不参与比较。
  if (count >= TRIPTYCH_MIN_SHOTS) {
    const peaks = triptychPeaks(curve, totalSec)
    const present = peaks.filter((value): value is number => value !== null)
    const broken = present.some((value, index) => index > 0 && present[index - 1] >= value)
    if (present.length >= 2 && broken) {
      const label = peaks.map((value) => (value === null ? '—' : String(value))).join(' / ')
      findings.push({
        id: 'peak-not-ascending',
        level: 'info',
        title: '三段峰值未递进',
        detail: `把时间轴三等分后各段峰值为 ${label}，存在前段峰 ≥ 后段峰——峰值应逐段抬高。调研 R7：「高强度事件应排成强度递增」（关卡 pacing 铁律）、「终章应比一切都精彩」（Schell 兴趣曲线）；头重脚轻是科普片常见病——最炸的实验放开头当钩子后，正片无以为继。建议把更强的揭示留到后段，或给末段峰值镜头换更高能的运动预设。`,
      })
    }
  }

  // j. high-energy-ratio（warn）：energy ≥70 镜头时长占比应落在 20-45% 走廊。调研 R14。
  // 下界仅在存在高潮时校验（无任何 E4 镜时 no-climax 已报，避免同因叠报）。
  if (totalSec > 0) {
    const highSec = curve.reduce((sum, point) => sum + (point.energy >= TIER_HIGH_MIN ? point.duration : 0), 0)
    const highRatio = highSec / totalSec
    const highPercent = Math.round(highRatio * 100)
    const corridor = `${Math.round(HIGH_ENERGY_RATIO_MIN * 100)}-${Math.round(HIGH_ENERGY_RATIO_MAX * 100)}%`
    if (hasClimax && highRatio < HIGH_ENERGY_RATIO_MIN) {
      findings.push({
        id: 'high-energy-ratio',
        level: 'warn',
        title: '高能占比不足',
        detail: `能量 ≥${TIER_HIGH_MIN} 的高能镜头时长仅占全片 ${highPercent}%，低于走廊下界（建议 ${corridor}）——全片过平。调研 R14：全程低能是平原的全片版，高能段太稀薄撑不起张弛对比。建议给关键揭示/证据镜头提能量档，或压缩讲解段时长把高能占比抬回走廊。`,
      })
    } else if (highRatio > HIGH_ENERGY_RATIO_MAX) {
      findings.push({
        id: 'high-energy-ratio',
        level: 'warn',
        title: '高能占比过高',
        detail: `能量 ≥${TIER_HIGH_MIN} 的高能镜头时长占全片 ${highPercent}%，超过走廊上界（建议 ${corridor}）——过度刺激，观众将麻木。调研 R14：全程高能已被其发明者否定（MrBeast 自降切换密度并宣布「超刺激时代不管用了」），高能是稀缺资源，摊薄即贬值。建议让场景呼吸：插入低能蓄力/消化镜，把高能预算留给真正的峰。`,
      })
    }
  }

  findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || (a.shotSequence ?? 0) - (b.shotSequence ?? 0))

  // --- 统计 ---
  const avgEnergy = round1(energies.reduce((sum, value) => sum + value, 0) / count)

  // 方向翻转与谷底：忽略 |ΔE| < RHYTHM_FLAT_EPSILON 的近平段
  let reversals = 0
  let valleyCount = 0
  let meanAmplitude = 0
  let lastDirection = 0
  for (let i = 1; i < count; i += 1) {
    const diff = energies[i] - energies[i - 1]
    meanAmplitude += Math.abs(diff)
    if (Math.abs(diff) < RHYTHM_FLAT_EPSILON) continue
    const direction = diff > 0 ? 1 : -1
    if (lastDirection !== 0 && direction !== lastDirection) {
      reversals += 1
      if (direction === 1) valleyCount += 1
    }
    lastDirection = direction
  }
  meanAmplitude = count > 1 ? meanAmplitude / (count - 1) : 0

  /**
   * 节奏得分 rhythmScore（0-100，张弛交替度启发式）。公式：
   *   rhythmScore = round(100 × 翻转率 × 摆幅系数)
   *   翻转率   = 方向翻转次数 ÷ (镜数 − 2)；镜数 < 3 记 0
   *   摆幅系数 = 相邻能量差绝对值均值 m 的梯形映射：
   *              m ∈ [10, 45] → 1；m < 10 → m/10；m > 45 → max(0, 1 − (m−45)/45)
   * 依据：张弛 = 方向交替（调研 R9，Pearlman「张力与释放的循环」）× 适度摆幅
   * （下界 10 = 平原带宽 R3，上界 45 = 锯齿红线 R10）。
   * 全平曲线（m=0）与单调爬升（翻转 0 次）均为 0 分；等幅峰谷交替为满分。
   */
  const reversalRate = count >= 3 ? Math.min(1, reversals / (count - 2)) : 0
  const amplitudeFactor =
    meanAmplitude < RHYTHM_AMPLITUDE_MIN
      ? meanAmplitude / RHYTHM_AMPLITUDE_MIN
      : meanAmplitude <= RHYTHM_AMPLITUDE_MAX
        ? 1
        : Math.max(0, 1 - (meanAmplitude - RHYTHM_AMPLITUDE_MAX) / RHYTHM_AMPLITUDE_MAX)
  const rhythmScore = clamp(Math.round(100 * reversalRate * amplitudeFactor), 0, 100)

  const narrationAwareCount = curve.filter((point) => point.narrationAware === true).length

  return { findings, stats: { avgEnergy, peakEnergy, peakAtPercent, valleyCount, rhythmScore, narrationAwareCount } }
}

/** 一步到位：项目 → 曲线 → 体检（Dialog 与测试的便捷入口） */
export function analyzeEnergy(
  project: { shots: readonly EnergyShotInput[] },
  presetEnergyById: PresetEnergyById,
): { curve: EnergyPoint[]; report: EnergyReport; totalSec: number } {
  const curve = buildEnergyCurve(project, presetEnergyById)
  const totalSec = curve.reduce((sum, point) => sum + point.duration, 0)
  return { curve, report: lintEnergy(curve, totalSec), totalSec }
}

/**
 * 面板适配入口：直接从 shots 数组算曲线与体检，供流水线面板等只有镜头列表的场景用。
 * presetEnergyById 可省——运动库未加载/加载失败时降级为「无运动加成」（显式标注镜头不受影响）。
 */
export function analyzeShotsEnergy(
  shots: readonly EnergyShotInput[],
  presetEnergyById: PresetEnergyById = {},
): { curve: EnergyPoint[]; report: EnergyReport; totalSec: number } {
  return analyzeEnergy({ shots }, presetEnergyById)
}
