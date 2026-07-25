import type { Project } from '@/lib/contracts'
import type { RetentionSample, RetroEntry, RetroMetrics } from '@/lib/retro-store'

export type RetroMetricKey =
  | 'completionRate'
  | 'fiveSecRetention'
  | 'twoSecBounce'
  | 'interactionRate'
  | 'avgWatchRatio'

export type ScienceBenchmark = {
  metric: RetroMetricKey
  label: string
  excellent: number
  pass: number
  unit: string
  direction: 'higher' | 'lower'
}

/** 2026 科普/知识类短视频基准：excellent/pass 为判定阈值（direction=lower 时为“不高于”） */
export const SCIENCE_BENCHMARKS: ScienceBenchmark[] = [
  { metric: 'completionRate', label: '完播率', excellent: 15, pass: 6, unit: '%', direction: 'higher' },
  { metric: 'fiveSecRetention', label: '5 秒留存率', excellent: 40, pass: 25, unit: '%', direction: 'higher' },
  { metric: 'twoSecBounce', label: '2 秒跳出率', excellent: 25, pass: 35, unit: '%', direction: 'lower' },
  { metric: 'interactionRate', label: '互动率', excellent: 3, pass: 1, unit: '%', direction: 'higher' },
  { metric: 'avgWatchRatio', label: '平均播放占比', excellent: 35, pass: 25, unit: '%', direction: 'higher' },
]

export type BenchmarkVerdict = 'excellent' | 'pass' | 'below'

export type FindingLevel = 'good' | 'warn' | 'bad'

export type Finding = {
  id: string
  level: FindingLevel
  metric: string
  title: string
  detail: string
  shotSequences?: number[]
}

/** 互动率 =（赞+评+藏+转）/ 播放 ×100。缺播放量或四项互动全部未填时返回 null（视为未回填，不参与诊断） */
export function computeInteractionRate(metrics: RetroMetrics): number | null {
  if (metrics.views === undefined || metrics.views <= 0) return null
  if (
    metrics.likes === undefined &&
    metrics.comments === undefined &&
    metrics.saves === undefined &&
    metrics.shares === undefined
  ) {
    return null
  }
  const engagement = (metrics.likes ?? 0) + (metrics.comments ?? 0) + (metrics.saves ?? 0) + (metrics.shares ?? 0)
  return (engagement / metrics.views) * 100
}

export function benchmarkVerdict(metricKey: RetroMetricKey, value: number | null | undefined): BenchmarkVerdict | null {
  if (value === null || value === undefined || Number.isNaN(value)) return null
  const benchmark = SCIENCE_BENCHMARKS.find((item) => item.metric === metricKey)
  if (!benchmark) return null
  if (benchmark.direction === 'higher') {
    if (value >= benchmark.excellent) return 'excellent'
    if (value >= benchmark.pass) return 'pass'
    return 'below'
  }
  if (value <= benchmark.excellent) return 'excellent'
  if (value <= benchmark.pass) return 'pass'
  return 'below'
}

/** 供对照表复用：按指标键取本次数值（互动率为派生值） */
export function resolveMetricValue(metrics: RetroMetrics, metricKey: RetroMetricKey): number | null {
  if (metricKey === 'interactionRate') return computeInteractionRate(metrics)
  const value = metrics[metricKey]
  return value === undefined ? null : value
}

function formatNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

const GOOD_DETAILS: Record<RetroMetricKey, (value: string) => string> = {
  completionRate: (value) => `完播率 ${value}%，达到垂类头部基准（15-20%）。这支视频的信息节奏可以作为后续选题的模板。`,
  fiveSecRetention: (value) => `5 秒留存 ${value}%，达到优秀基准（40-50%）。开场钩子有效，可沿用这套开头结构。`,
  twoSecBounce: (value) => `2 秒跳出 ${value}%，处于优质区间（15-25%）。首帧画面与首句台词留人成功。`,
  interactionRate: (value) => `互动率 ${value}%，达到头部基准（3-5%）。结尾 CTA 与内容共鸣有效，可复用同类结尾。`,
  avgWatchRatio: (value) => `平均播放占比 ${value}%，达到优秀基准（35-45%）。时长与信息密度匹配良好。`,
}

/* ====================== 自基准与跨记录趋势 ======================
 * 行业基准是二三级来源；自己最近 N 支视频的自基准更可靠。
 * 以下全部为纯函数：自基准中位数、自基准感知判定、趋势序列、连续下滑预警。
 */

/** 趋势图与 trend-decline 预警覆盖的核心指标（与趋势区的指标选择器一致） */
export const TREND_CORE_METRICS: RetroMetricKey[] = ['completionRate', 'fiveSecRetention', 'twoSecBounce', 'interactionRate']

/** 自基准最少样本：有该指标的记录不足 3 条时自基准不成立，回退行业基准 */
export const SELF_BASELINE_MIN_ENTRIES = 3
/** 自基准取样窗口：只看最近 10 条，更早的数据不再代表当前水平 */
export const SELF_BASELINE_WINDOW = 10
/** 与自基准的“接近”带宽：±10% */
export const SELF_BASELINE_NEAR_RATIO = 0.1
/** trend-decline：连续变差的窗口长度（最近 3 条） */
export const TREND_DECLINE_WINDOW = 3
/** trend-decline：相对累计变差超过 20% 才预警（以窗口首值为分母） */
export const TREND_DECLINE_DROP_RATIO = 0.2

export type TrendPoint = { date: string; value: number }

/** 趋势序列：按 publishedAt 升序输出 {date, value}，缺该指标的记录跳过（互动率为派生值） */
export function buildTrendSeries(entries: RetroEntry[], metricKey: RetroMetricKey): TrendPoint[] {
  const points: TrendPoint[] = []
  for (const entry of entries) {
    const value = resolveMetricValue(entry.metrics, metricKey)
    if (value === null) continue
    points.push({ date: entry.publishedAt, value })
  }
  return points.sort((a, b) => a.date.localeCompare(b.date))
}

/** 自基准：最近 SELF_BASELINE_WINDOW 条内有该指标的记录 ≥3 条时取中位数，否则返回 null */
export function computeSelfBaseline(entries: RetroEntry[], metricKey: RetroMetricKey): number | null {
  const values = buildTrendSeries(entries, metricKey)
    .slice(-SELF_BASELINE_WINDOW)
    .map((point) => point.value)
  if (values.length < SELF_BASELINE_MIN_ENTRIES) return null
  const sorted = values.sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

export type SelfBaselineVerdict = 'above' | 'near' | 'below'

export type SelfAwareVerdict =
  | { source: 'self'; verdict: SelfBaselineVerdict; baseline: number; sampleCount: number }
  | { source: 'industry'; verdict: BenchmarkVerdict | null; sampleCount: number }

/**
 * 自基准感知判定：自基准存在且本次有值时返回相对判定（与中位差距在 ±10% 内为“接近”），
 * 否则回退行业基准判定。sampleCount = 有该指标的记录总数，供“积累中 N/3”展示。
 */
export function selfAwareVerdict(
  metricKey: RetroMetricKey,
  value: number | null | undefined,
  entries: RetroEntry[],
): SelfAwareVerdict {
  const sampleCount = buildTrendSeries(entries, metricKey).length
  const baseline = computeSelfBaseline(entries, metricKey)
  if (baseline === null || value === null || value === undefined || Number.isNaN(value)) {
    return { source: 'industry', verdict: benchmarkVerdict(metricKey, value), sampleCount }
  }
  const near = Math.abs(value - baseline) <= baseline * SELF_BASELINE_NEAR_RATIO
  return { source: 'self', verdict: near ? 'near' : value > baseline ? 'above' : 'below', baseline, sampleCount }
}

/**
 * trend-decline：最近 3 条有该指标的记录连续变差且相对累计变差 >20% 时预警，每指标最多一条。
 * direction=lower 的指标（如 2 秒跳出率）“变差”= 数值连续走高。
 */
function trendDeclineFindings(entries: RetroEntry[]): Finding[] {
  const findings: Finding[] = []
  for (const metricKey of TREND_CORE_METRICS) {
    const benchmark = SCIENCE_BENCHMARKS.find((item) => item.metric === metricKey)
    if (!benchmark) continue
    const recent = buildTrendSeries(entries, metricKey).slice(-TREND_DECLINE_WINDOW)
    if (recent.length < TREND_DECLINE_WINDOW) continue
    const higherIsBetter = benchmark.direction === 'higher'
    const worsening = recent.every((point, index) => {
      if (index === 0) return true
      return higherIsBetter ? point.value < recent[index - 1].value : point.value > recent[index - 1].value
    })
    if (!worsening) continue
    const first = recent[0].value
    const last = recent[recent.length - 1].value
    // higher 方向连续下降时 first 必然 >0；lower 方向 first=0 起涨视为无限涨幅，直接预警
    const exceeded = higherIsBetter
      ? (first - last) / first > TREND_DECLINE_DROP_RATIO
      : first === 0 || (last - first) / first > TREND_DECLINE_DROP_RATIO
    if (!exceeded) continue
    const change = Math.abs(last - first)
    const ratioText = first > 0 ? `，相对变差 ${formatNumber((change / first) * 100)}%` : ''
    findings.push({
      id: `trend-decline-${metricKey}`,
      level: 'warn',
      metric: metricKey,
      title: `${benchmark.label}连续三集${higherIsBetter ? '下滑' : '抬升'}`,
      detail: `最近三条发布记录的${benchmark.label}从 ${formatNumber(first)}${benchmark.unit} 一路${higherIsBetter ? '降到' : '升到'} ${formatNumber(last)}${benchmark.unit}（累计 ${formatNumber(change)} 个百分点${ratioText}，预警线 20%）。连续三集变差通常不是单集手气问题：回看这三集的结构变化——开场钩子模板、节奏密度、时长是否一起改了，对照更早表现好的一支把结构还原回去。`,
    })
  }
  return findings
}

/**
 * 按科普行业基准诊断一条发布记录，把数据结论映射回具体镜头序号。
 * 指标未回填则跳过对应规则；shotSequences 已按项目实际镜头数收敛。
 * 传入 history（该项目全部发布记录）时追加跨记录趋势预警 trend-decline
 * （最近 3 条同指标连续变差且累计 >20%，每指标最多一条）；不传则行为与单条诊断完全一致。
 */
export function diagnose(entry: RetroEntry, project: Project, history?: RetroEntry[]): Finding[] {
  const findings: Finding[] = []
  const metrics = entry.metrics
  const shotCount = project.shots.length
  const clampSequences = (sequences: number[]) => {
    const valid = [...new Set(sequences)].filter((sequence) => sequence >= 1 && sequence <= shotCount)
    return valid.length > 0 ? valid.sort((a, b) => a - b) : undefined
  }
  const interactionRate = computeInteractionRate(metrics)

  if (metrics.twoSecBounce !== undefined) {
    if (metrics.twoSecBounce > 35) {
      findings.push({
        id: 'bounce-high',
        level: 'bad',
        metric: 'twoSecBounce',
        title: '第 1 镜钩子失效',
        detail: `2 秒跳出 ${formatNumber(metrics.twoSecBounce)}%，优质基准 15-25%，超过 35% 说明开头弱。建议重做第 1 镜：前 2 秒直接抛出反常识结论或最强画面，删掉自我介绍与背景铺垫。`,
        shotSequences: clampSequences([1]),
      })
    } else if (metrics.twoSecBounce > 25) {
      findings.push({
        id: 'bounce-mid',
        level: 'warn',
        metric: 'twoSecBounce',
        title: '开头钩子偏弱',
        detail: `2 秒跳出 ${formatNumber(metrics.twoSecBounce)}%，优质基准 15-25%。开头留人尚可但仍有流失，可给第 1 镜叠加一个视觉冲突：具体数字、强对比或悬念提问。`,
        shotSequences: clampSequences([1]),
      })
    }
  }

  if (metrics.fiveSecRetention !== undefined && metrics.fiveSecRetention < 25) {
    findings.push({
      id: 'retention-low',
      level: 'bad',
      metric: 'fiveSecRetention',
      title: '前两镜信息效率不足',
      detail: `5 秒留存 ${formatNumber(metrics.fiveSecRetention)}%，优秀基准 40-50%。观众在 5 秒内没等到信息增量：把核心问题提前到第 1-2 镜，确保 3-5 秒处出现第一个“原来如此”。`,
      shotSequences: clampSequences([1, 2]),
    })
  }

  if (
    metrics.completionRate !== undefined &&
    metrics.completionRate < 8 &&
    metrics.fiveSecRetention !== undefined &&
    metrics.fiveSecRetention >= 40
  ) {
    const start = Math.max(1, Math.ceil(shotCount * 0.4))
    const end = Math.min(shotCount, Math.ceil(shotCount * 0.8))
    const middle: number[] = []
    for (let sequence = start; sequence <= end; sequence += 1) middle.push(sequence)
    findings.push({
      id: 'mid-sag',
      level: 'bad',
      metric: 'completionRate',
      title: '中后段节奏塌了',
      detail: `完播率 ${formatNumber(metrics.completionRate)}%（及格基准 6-8%），但 5 秒留存 ${formatNumber(metrics.fiveSecRetention)}% 已达优秀线——观众不是被开头劝退，而是在中后段流失。检查全片 40%-80% 位置的镜头：删并重复论证，每隔一段安排一次新钩子或转折。`,
      shotSequences: clampSequences(middle),
    })
  }

  if (interactionRate !== null && interactionRate < 1) {
    findings.push({
      id: 'cta-weak',
      level: 'bad',
      metric: 'interactionRate',
      title: '结尾 CTA 偏弱',
      detail: `互动率 ${formatNumber(interactionRate)}%（(赞+评+藏+转)/播放），头部基准 3-5%，及格线 1%。最后一镜给一个具体动作指令：抛一个观众能答的问题引评论，或给一个“值得收藏”的理由。`,
      shotSequences: clampSequences([shotCount]),
    })
  }

  if (metrics.avgWatchRatio !== undefined && metrics.avgWatchRatio < 25) {
    findings.push({
      id: 'ratio-low',
      level: 'bad',
      metric: 'avgWatchRatio',
      title: '整体信息密度或时长超载',
      detail: `平均播放占比 ${formatNumber(metrics.avgWatchRatio)}%，优秀基准 35-45%。整体被划走得早：压缩到关键论点、删掉低信息镜头，或把长内容拆成系列短片。`,
    })
  }

  for (const benchmark of SCIENCE_BENCHMARKS) {
    const value = resolveMetricValue(metrics, benchmark.metric)
    if (value === null) continue
    if (benchmarkVerdict(benchmark.metric, value) !== 'excellent') continue
    findings.push({
      id: `good-${benchmark.metric}`,
      level: 'good',
      metric: benchmark.metric,
      title: `${benchmark.label}达到头部水平`,
      detail: GOOD_DETAILS[benchmark.metric](formatNumber(value)),
    })
  }

  if (history && history.length > 0) findings.push(...trendDeclineFindings(history))

  return findings
}

/* ====================== 留存曲线形态诊断 ======================
 * 依据 docs/research/2026-07-20-留存曲线形态学调研.md 第 3 章诊断表与 4.3 规则草案。
 * 阈值全部为导出常量（百分比口径），后续可换成“自己近 10 支视频”的自基准。
 */

/** 采样点少于 3 个不做曲线形态诊断（报告 4.1：最少 3 点出粗诊断） */
export const RETENTION_MIN_SAMPLES = 3
/** 进度 10% 处留存低于此值判开场悬崖（报告 R1：retentionAt(10) < 60；30 秒档可放宽到 20% 处） */
export const RETENTION_OPENING_FLOOR = 60
/** 相邻采样点留存跌幅超过此百分点判中段断崖（报告形态 6：“突然直落 10-20 个百分点”，取中低值防稀疏采样误报） */
export const RETENTION_CLIFF_DROP = 12
/** 进度 25%→90% 累计缓降达到此百分点，且终点低于地板值，判缓坡阴跌（报告 R7/形态 5） */
export const RETENTION_SLOW_BLEED_DROP = 15
/** 缓坡阴跌的终点留存地板：终点 < 20% 才算“阴跌”，与正常缓降（报告形态 0b）区分 */
export const RETENTION_SLOW_BLEED_FLOOR = 20
/** 最后 10% 进度留存跌幅超过此百分点判结尾坠崖（报告 R6/形态 9） */
export const RETENTION_END_DROP = 10
/** 曲线形态健康（缓坡+尾稳）要求终点留存不低于此值 */
export const RETENTION_HEALTHY_END_FLOOR = 20

function sortedShots(project: Project) {
  return [...project.shots].sort((a, b) => a.sequence - b.sequence)
}

/**
 * 按镜头时长前缀和把视频进度百分比映射到镜头序号（1 基）。
 * 边界点归属下一镜（prefix[i] <= t < prefix[i+1]），100% 归最后一镜；无镜头时返回 0。
 */
export function mapPercentToShot(project: Project, atPercent: number): number {
  const shots = sortedShots(project)
  if (shots.length === 0) return 0
  const totalSec = shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  if (totalSec <= 0) return shots[0].sequence
  const t = (Math.min(100, Math.max(0, atPercent)) / 100) * totalSec
  let prefix = 0
  for (const shot of shots) {
    prefix += shot.durationSec
    if (t < prefix) return shot.sequence
  }
  return shots[shots.length - 1].sequence
}

export function sortRetentionSamples(samples: RetentionSample[]): RetentionSample[] {
  return [...samples].sort((a, b) => a.atPercent - b.atPercent)
}

/**
 * 曲线在任意进度处的线性插值留存。开播恒为 100（首个采样点之前按 (0,100) 插值），
 * 最后一个采样点之后取末值不外推；无采样点返回 null。
 */
export function retentionAt(samples: RetentionSample[], atPercent: number): number | null {
  if (samples.length === 0) return null
  const sorted = sortRetentionSamples(samples)
  const points = sorted[0].atPercent > 0 ? [{ atPercent: 0, value: 100 }, ...sorted] : sorted
  if (atPercent <= points[0].atPercent) return points[0].value
  const last = points[points.length - 1]
  if (atPercent >= last.atPercent) return last.value
  for (let i = 0; i < points.length - 1; i += 1) {
    const from = points[i]
    const to = points[i + 1]
    if (atPercent < from.atPercent || atPercent > to.atPercent) continue
    if (to.atPercent === from.atPercent) return to.value
    const ratio = (atPercent - from.atPercent) / (to.atPercent - from.atPercent)
    return from.value + (to.value - from.value) * ratio
  }
  return last.value
}

const MOMENT_KIND_LABELS: Record<'dip' | 'spike' | 'rewatch', string> = {
  dip: '流失点',
  spike: '兴趣峰',
  rewatch: '重看峰',
}

function shotRef(sequence: number): string {
  return sequence >= 1 ? `第 ${String(sequence).padStart(2, '0')} 镜` : '（分镜为空，无法定位镜头）'
}

/**
 * 留存曲线形态诊断：把曲线采样点与关键时刻标注按报告诊断表落成 Finding。
 * 曲线与标注都为空时返回 []（旧数据向后兼容）；采样点不足 3 个时跳过形态规则、只处理标注。
 */
export function diagnoseRetention(entry: RetroEntry, project: Project): Finding[] {
  const findings: Finding[] = []
  const shotCount = project.shots.length
  const clampSequences = (sequences: number[]) => {
    const valid = [...new Set(sequences)].filter((sequence) => sequence >= 1 && sequence <= shotCount)
    return valid.length > 0 ? valid.sort((a, b) => a - b) : undefined
  }
  const samples = sortRetentionSamples(entry.retention ?? [])
  const moments = entry.keyMoments ?? []

  if (samples.length >= RETENTION_MIN_SAMPLES) {
    const coversOpening = samples[0].atPercent <= 10
    const coversTail = samples[samples.length - 1].atPercent >= 90
    const coversMid = samples[0].atPercent <= 25 && coversTail

    // 规则 1：开场悬崖——前 10% 留存跌破阈值（报告形态 1）
    const at10 = retentionAt(samples, 10)
    if (coversOpening && at10 !== null && at10 < RETENTION_OPENING_FLOOR) {
      findings.push({
        id: 'curve-opening-cliff',
        level: 'bad',
        metric: 'retentionCurve',
        title: '开场悬崖：前 10% 留人失败',
        detail: `进度 10% 处留存只剩 ${formatNumber(at10)}%（健康线 ≥${RETENTION_OPENING_FLOOR}%）。观众没等到标题封面的承诺兑现：重写第 1 镜钩子（前 2 秒直给反常识结论或最强画面），删掉片头 Logo 与自我介绍类镜头，把最有冲击力的画面前移到首帧。`,
        shotSequences: clampSequences([1, 2]),
      })
    }

    // 规则 2：中段断崖——相邻采样点跌幅超阈值，按前缀和落到具体镜头（报告形态 6）
    let cliffCount = 0
    for (let i = 0; i < samples.length - 1; i += 1) {
      const from = samples[i]
      const to = samples[i + 1]
      const midPercent = (from.atPercent + to.atPercent) / 2
      if (midPercent <= 10 || midPercent >= 90) continue
      const drop = from.value - to.value
      if (drop <= RETENTION_CLIFF_DROP) continue
      cliffCount += 1
      const sequence = mapPercentToShot(project, midPercent)
      findings.push({
        id: `curve-mid-cliff-${from.atPercent}`,
        level: 'bad',
        metric: 'retentionCurve',
        title: `中段断崖：进度 ${formatNumber(from.atPercent)}%→${formatNumber(to.atPercent)}% 掉了 ${formatNumber(drop)} 个百分点`,
        detail: `留存从 ${formatNumber(from.value)}% 直落到 ${formatNumber(to.value)}%（断崖阈值 ${RETENTION_CLIFF_DROP} 点），按镜头时长映射落在${shotRef(sequence)}附近。检查该镜是否离题/节奏塌：离题闲聊直接删镜，赞助或推广段挪到自然转场点并压到 45 秒内，信息过载段拆成两镜、中间加一个类比或小结喘息镜。`,
        shotSequences: clampSequences([sequence]),
      })
    }

    const at90 = retentionAt(samples, 90)
    const at100 = retentionAt(samples, 100)

    // 规则 3：结尾坠崖——最后 10% 大跌，CTA 前移（报告形态 9）
    if (coversTail && at90 !== null && at100 !== null && at90 - at100 > RETENTION_END_DROP) {
      const startSequence = mapPercentToShot(project, 90)
      const tailSequences: number[] = []
      for (let sequence = startSequence; sequence <= shotCount; sequence += 1) tailSequences.push(sequence)
      findings.push({
        id: 'curve-end-cliff',
        level: 'bad',
        metric: 'retentionCurve',
        title: '结尾坠崖：观众在结尾前批量离场',
        detail: `最后 10% 进度留存掉了 ${formatNumber(at90 - at100)} 个百分点（阈值 ${RETENTION_END_DROP} 点）。观众提前识别出“内容已结束”：把 CTA 台词前移、嵌进最后一个内容镜内部而不是单独占镜，总结换说法复述且压到 5 秒内，删掉“今天就到这里”式告别语——内容讲完即停。`,
        shotSequences: clampSequences(tailSequences),
      })
    }

    // 规则 4：平台期后缓坡（缓坡阴跌）——无局部断崖但持续缓降、终点极低（报告形态 5）
    if (coversMid && cliffCount === 0 && at100 !== null && at100 < RETENTION_SLOW_BLEED_FLOOR) {
      const at25 = retentionAt(samples, 25)
      const midDrop = at25 === null || at90 === null ? 0 : at25 - at90
      if (midDrop >= RETENTION_SLOW_BLEED_DROP) {
        const midSequences: number[] = []
        const startSequence = mapPercentToShot(project, 25)
        const endSequence = mapPercentToShot(project, 90)
        for (let sequence = startSequence; sequence <= endSequence; sequence += 1) midSequences.push(sequence)
        findings.push({
          id: 'curve-slow-bleed',
          level: 'warn',
          metric: 'retentionCurve',
          title: '平台期后持续缓坡：中后段信息密度不足',
          detail: `曲线无局部断崖，但进度 25%→90% 累计缓降 ${formatNumber(midDrop)} 个百分点、终点留存只剩 ${formatNumber(at100)}%（阴跌线 <${RETENTION_SLOW_BLEED_FLOOR}%）。观众是被“渐渐没意思”磨走的：逐镜核对“每镜一个新信息点”，合并或删除无新信息的镜头，压缩过长镜头时长，删掉复述与废话转场。`,
          shotSequences: clampSequences(midSequences),
        })
      }
    }
  }

  // 规则 5/6：关键时刻标注——dip 落镜排查；spike/rewatch 标记高价值片段（报告形态 6/7）
  moments.forEach((moment, index) => {
    const sequence = mapPercentToShot(project, moment.atPercent)
    const noteSuffix = moment.note.trim() ? `（标注备注：${moment.note.trim()}）` : ''
    if (moment.kind === 'dip') {
      findings.push({
        id: `curve-moment-dip-${index}`,
        level: 'bad',
        metric: 'retentionCurve',
        title: `标注流失点：进度 ${formatNumber(moment.atPercent)}% 观众离场`,
        detail: `你在平台曲线上标注了流失点，按镜头时长映射落在${shotRef(sequence)}。检查该镜是否离题/节奏塌：回看该镜及前后各一镜，离题镜直接删，赞助段移到自然转场点，同一刺激持续超过 60 秒就拆镜加视觉变化。${noteSuffix}`,
        shotSequences: clampSequences([sequence]),
      })
    } else {
      findings.push({
        id: `curve-moment-${moment.kind}-${index}`,
        level: 'good',
        metric: 'retentionCurve',
        title: `${MOMENT_KIND_LABELS[moment.kind]}：进度 ${formatNumber(moment.atPercent)}% 被观众反复观看`,
        detail: `${shotRef(sequence)}是观众用注意力投票选出的高价值片段：考虑把它的内容模式做成下一支的开场钩子，或剪成独立短视频分发。若峰后紧跟流失，则多半是“看不懂被迫回看”，应拆镜重讲并加图解字幕。${noteSuffix}`,
        shotSequences: clampSequences([sequence]),
      })
    }
  })

  // 规则 7：曲线形态健康——缓坡+尾稳的正反馈（报告形态 0a/0b）
  if (samples.length >= RETENTION_MIN_SAMPLES) {
    const coversOpening = samples[0].atPercent <= 10
    const coversTail = samples[samples.length - 1].atPercent >= 90
    const at100 = retentionAt(samples, 100)
    const hasNegative = findings.some((finding) => finding.level !== 'good')
    if (coversOpening && coversTail && !hasNegative && at100 !== null && at100 >= RETENTION_HEALTHY_END_FLOOR) {
      findings.push({
        id: 'curve-healthy',
        level: 'good',
        metric: 'retentionCurve',
        title: '曲线形态健康：缓坡 + 尾稳',
        detail: `开场留人达标、全程无断崖、结尾稳住（终点留存 ${formatNumber(at100)}%），整体符合“小幅开场下跌后近似平线”的理想形态。把这支视频的结构（各段时长配比、A/B-Roll 交替密度、再钩位置）记录为模板，后续选题直接复用。`,
      })
    }
  }

  return findings
}

/* ---------- SVG 渲染用纯函数（组件内只做 JSX 拼装，几何计算在此便于测试） ---------- */

export type RetentionChartPoint = { x: number; y: number; atPercent: number; value: number }

/** 把采样点换算成图表坐标：x = 进度 0-100 → 0-width，y = 留存 100-0 → 0-height（SVG y 轴向下） */
export function buildRetentionPoints(samples: RetentionSample[], width: number, height: number): RetentionChartPoint[] {
  return sortRetentionSamples(samples).map((sample) => ({
    x: (sample.atPercent / 100) * width,
    y: (1 - sample.value / 100) * height,
    atPercent: sample.atPercent,
    value: sample.value,
  }))
}

export type ShotTrackSegment = { sequence: number; x: number; width: number; durationSec: number }

/** 镜头轨道：每镜一段、宽度 ∝ durationSec，与留存曲线共用同一条进度 x 轴 */
export function buildShotTrack(project: Project, width: number): ShotTrackSegment[] {
  const shots = sortedShots(project)
  const totalSec = shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  if (shots.length === 0 || totalSec <= 0) return []
  let prefix = 0
  return shots.map((shot) => {
    const x = (prefix / totalSec) * width
    prefix += shot.durationSec
    return { sequence: shot.sequence, x, width: (shot.durationSec / totalSec) * width, durationSec: shot.durationSec }
  })
}
