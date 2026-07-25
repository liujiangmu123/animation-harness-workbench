'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { ChevronDown, Plus, Trash2 } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import type { CoverStatus, CoverVariant } from '@/lib/cover-store'
import type { RetroEntry, RetroKeyMomentKind, RetroMetrics, RetroPlatform } from '@/lib/retro-store'
import {
  SCIENCE_BENCHMARKS,
  SELF_BASELINE_MIN_ENTRIES,
  SELF_BASELINE_WINDOW,
  TREND_CORE_METRICS,
  benchmarkVerdict,
  buildRetentionPoints,
  buildShotTrack,
  buildTrendSeries,
  computeSelfBaseline,
  diagnose,
  diagnoseRetention,
  mapPercentToShot,
  resolveMetricValue,
  retentionAt,
  selfAwareVerdict,
  type BenchmarkVerdict,
  type Finding,
  type FindingLevel,
  type RetroMetricKey,
  type ScienceBenchmark,
  type SelfBaselineVerdict,
} from '@/lib/retro-benchmarks'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/retro.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
}

const PLATFORM_LABELS: Record<RetroPlatform, string> = {
  douyin: '抖音',
  bilibili: 'B 站',
  wechat: '视频号',
  xiaohongshu: '小红书',
  other: '其他',
}

const COVER_STATUS_LABELS: Record<CoverStatus, string> = {
  draft: '草稿',
  candidate: '候选',
  published: '已发布',
  retired: '退役',
}

type MetricKey = keyof RetroMetrics

const METRIC_FIELDS: { key: MetricKey; label: string; unit: string }[] = [
  { key: 'views', label: '播放量', unit: '次' },
  { key: 'completionRate', label: '完播率', unit: '%' },
  { key: 'fiveSecRetention', label: '5 秒留存率', unit: '%' },
  { key: 'twoSecBounce', label: '2 秒跳出率', unit: '%' },
  { key: 'avgWatchSec', label: '平均播放时长', unit: '秒' },
  { key: 'avgWatchRatio', label: '平均播放占比', unit: '%' },
  { key: 'likes', label: '点赞', unit: '个' },
  { key: 'comments', label: '评论', unit: '条' },
  { key: 'shares', label: '转发', unit: '次' },
  { key: 'saves', label: '收藏', unit: '次' },
]

const VERDICT_LABELS: Record<BenchmarkVerdict, string> = { excellent: '优秀', pass: '及格', below: '待改进' }

const SELF_VERDICT_LABELS: Record<SelfBaselineVerdict, string> = { above: '高于自基准', near: '接近自基准', below: '低于自基准' }

/** 自基准判定的色调：near 中性；above/below 好坏取决于指标方向（跳出率越低越好） */
function selfVerdictTone(verdict: SelfBaselineVerdict, direction: 'higher' | 'lower'): 'up' | 'down' | 'flat' {
  if (verdict === 'near') return 'flat'
  return (verdict === 'above') === (direction === 'higher') ? 'up' : 'down'
}

const FINDING_GROUPS: { level: FindingLevel; title: string; badge: string }[] = [
  { level: 'bad', title: '需要修复', badge: '问题' },
  { level: 'warn', title: '建议关注', badge: '预警' },
  { level: 'good', title: '做对了的', badge: '亮点' },
]

type RetentionRow = { atPercent: string; value: string }
type MomentRow = { atPercent: string; kind: RetroKeyMomentKind; note: string }

const MOMENT_KIND_OPTIONS: { value: RetroKeyMomentKind; label: string }[] = [
  { value: 'dip', label: '流失点 dip' },
  { value: 'spike', label: '兴趣峰 spike' },
  { value: 'rewatch', label: '重看峰 rewatch' },
]

/** “标准 8 点”快捷回填的进度刻度：开场两拐点 + 四分位 + 结尾 */
const STANDARD_PERCENTS = [0, 5, 10, 25, 50, 75, 90, 100]

type FormState = {
  platform: RetroPlatform
  publishedAt: string
  url: string
  notes: string
  /** 关联的封面变体 id，空串 = 不关联 */
  coverVariantId: string
  titleUsed: string
  /** 曝光/展现量原始输入（封面 CTR 分母，可空） */
  impressions: string
  metrics: Record<MetricKey, string>
  retention: RetentionRow[]
  keyMoments: MomentRow[]
}

function emptyForm(): FormState {
  return {
    platform: 'douyin',
    publishedAt: new Date().toISOString().slice(0, 10),
    url: '',
    notes: '',
    coverVariantId: '',
    titleUsed: '',
    impressions: '',
    metrics: Object.fromEntries(METRIC_FIELDS.map((field) => [field.key, ''])) as Record<MetricKey, string>,
    retention: [],
    keyMoments: [],
  }
}

/** 中位数：空数组返回 null */
function median(values: number[]): number | null {
  if (values.length === 0) return null
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

/** 变体播放合计低于此阈值时样本太小，不判胜负（A/B 测试最低样本量的粗口径） */
export const COVER_COMPARE_MIN_VIEWS = 1000

export type CoverCompareRow = {
  variantId: string
  label: string
  entryCount: number
  totalViews: number
  medianCompletion: number | null
  verdict: 'lead' | 'insufficient' | 'none'
}

/**
 * 封面变体对比（纯函数，供诊断区渲染与单测）：
 * 把带 coverVariantId 的发布记录按变体分组，统计发布次数、播放合计与完播中位。
 * 带变体的记录不足 2 条时不出表；变体播放合计 < 1000 标「数据不足不判胜」；
 * 存在 ≥2 个合格变体（播放足量且有完播数据）时，完播中位最高者标「领先」。
 */
export function buildCoverComparison(
  entries: RetroEntry[],
  covers: Pick<CoverVariant, 'id' | 'label'>[],
): CoverCompareRow[] {
  const grouped = new Map<string, RetroEntry[]>()
  for (const entry of entries) {
    if (!entry.coverVariantId) continue
    const list = grouped.get(entry.coverVariantId) ?? []
    list.push(entry)
    grouped.set(entry.coverVariantId, list)
  }
  const taggedCount = [...grouped.values()].reduce((sum, list) => sum + list.length, 0)
  if (taggedCount < 2) return []
  const labelById = new Map(covers.map((variant) => [variant.id, variant.label]))
  const rows: CoverCompareRow[] = [...grouped.entries()].map(([variantId, list]) => {
    const views = list.map((entry) => entry.metrics.views).filter((value): value is number => value !== undefined)
    const completions = list.map((entry) => entry.metrics.completionRate).filter((value): value is number => value !== undefined)
    const totalViews = views.reduce((sum, value) => sum + value, 0)
    return {
      variantId,
      label: labelById.get(variantId) ?? '已删变体',
      entryCount: list.length,
      totalViews,
      medianCompletion: median(completions),
      verdict: totalViews < COVER_COMPARE_MIN_VIEWS ? 'insufficient' : 'none',
    }
  })
  const qualified = rows.filter((row) => row.verdict !== 'insufficient' && row.medianCompletion !== null)
  if (qualified.length >= 2) {
    const best = qualified.reduce((a, b) => ((b.medianCompletion as number) > (a.medianCompletion as number) ? b : a))
    best.verdict = 'lead'
  }
  return rows.sort((a, b) => a.label.localeCompare(b.label, 'zh-Hans-CN'))
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  const body = await response.json().catch(() => null)
  if (!response.ok) throw new Error(body?.error?.message || '请求失败')
  return body.data as T
}

function formatValue(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

function formatCount(value: number): string {
  return value >= 10000 ? `${(value / 10000).toFixed(1)} 万` : formatValue(value)
}

function rangeText(benchmark: ScienceBenchmark): string {
  const prefix = benchmark.direction === 'higher' ? '≥' : '≤'
  return `${prefix}${benchmark.excellent}${benchmark.unit} 优秀 · ${prefix}${benchmark.pass}${benchmark.unit} 及格`
}

/** 图表几何常量：viewBox 坐标系，渲染时随容器等比缩放 */
const CHART = { width: 520, height: 160, trackHeight: 24, gap: 14, left: 34, right: 10, top: 8, bottom: 20 }

function RetentionCurveChart({ entry, project }: { entry: RetroEntry; project: Project }) {
  const points = buildRetentionPoints(entry.retention, CHART.width, CHART.height)
  const track = buildShotTrack(project, CHART.width)
  const dips = entry.keyMoments.filter((moment) => moment.kind === 'dip')
  const peaks = entry.keyMoments.filter((moment) => moment.kind !== 'dip')
  const dipSequences = new Set(dips.map((moment) => mapPercentToShot(project, moment.atPercent)))
  const trackTop = CHART.height + CHART.gap
  const viewWidth = CHART.left + CHART.width + CHART.right
  const viewHeight = CHART.top + trackTop + CHART.trackHeight + CHART.bottom
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ')
  const areaPath = points.length >= 2
    ? `${linePath} L${points[points.length - 1].x.toFixed(1)},${CHART.height} L${points[0].x.toFixed(1)},${CHART.height} Z`
    : ''
  const xFor = (atPercent: number) => (atPercent / 100) * CHART.width
  const yFor = (atPercent: number) => {
    const value = retentionAt(entry.retention, atPercent)
    return value === null ? 0 : (1 - value / 100) * CHART.height
  }
  return (
    <div className="retro-chart-wrap">
      <svg className="retro-chart" viewBox={`0 0 ${viewWidth} ${viewHeight}`} role="img" aria-label="留存曲线与镜头轨道">
        <g transform={`translate(${CHART.left},${CHART.top})`}>
          {[0, 25, 50, 75, 100].map((tick) => {
            const y = (1 - tick / 100) * CHART.height
            return (
              <g key={tick}>
                <line className="retro-chart-grid" x1={0} y1={y} x2={CHART.width} y2={y} />
                <text className="retro-chart-axis" x={-6} y={y + 3} textAnchor="end">{tick}</text>
              </g>
            )
          })}
          {areaPath && <path className="retro-chart-area" d={areaPath} />}
          {points.length >= 2 && <path className="retro-chart-line" d={linePath} />}
          {points.map((point, index) => (
            <circle key={`pt-${index}-${point.atPercent}`} className="retro-chart-dot" cx={point.x} cy={point.y} r={3}>
              <title>{`进度 ${point.atPercent}% · 留存 ${point.value}%`}</title>
            </circle>
          ))}
          {dips.map((moment, index) => {
            const x = xFor(moment.atPercent)
            return (
              <g key={`dip-${index}`}>
                <line className="retro-chart-dipline" x1={x} y1={yFor(moment.atPercent)} x2={x} y2={trackTop} />
                <circle className="retro-chart-dip" cx={x} cy={yFor(moment.atPercent)} r={3.5}>
                  <title>{`流失点 · 进度 ${moment.atPercent}%${moment.note ? ` · ${moment.note}` : ''}`}</title>
                </circle>
              </g>
            )
          })}
          {peaks.map((moment, index) => {
            const x = xFor(moment.atPercent)
            const y = yFor(moment.atPercent)
            return (
              <path key={`peak-${index}`} className="retro-chart-peak" d={`M${x},${y - 6} L${x + 4.5},${y + 2} L${x - 4.5},${y + 2} Z`}>
                <title>{`${moment.kind === 'spike' ? '兴趣峰' : '重看峰'} · 进度 ${moment.atPercent}%${moment.note ? ` · ${moment.note}` : ''}`}</title>
              </path>
            )
          })}
          {track.map((segment, index) => (
            <g key={segment.sequence}>
              <rect
                className={`retro-track-seg ${index % 2 === 1 ? 'retro-track-seg-alt' : ''} ${dipSequences.has(segment.sequence) ? 'retro-track-seg-hot' : ''}`}
                x={segment.x}
                y={trackTop}
                width={Math.max(segment.width, 0.5)}
                height={CHART.trackHeight}
              >
                <title>{`镜 ${String(segment.sequence).padStart(2, '0')} · ${segment.durationSec}s`}</title>
              </rect>
              {segment.width >= 18 && (
                <text className="retro-track-label" x={segment.x + segment.width / 2} y={trackTop + CHART.trackHeight / 2 + 3} textAnchor="middle">
                  {segment.sequence}
                </text>
              )}
            </g>
          ))}
          {[0, 25, 50, 75, 100].map((tick) => (
            <text key={`x-${tick}`} className="retro-chart-axis" x={xFor(tick)} y={trackTop + CHART.trackHeight + 14} textAnchor={tick === 0 ? 'start' : tick === 100 ? 'end' : 'middle'}>
              {tick}%
            </text>
          ))}
        </g>
      </svg>
      <p className="retro-chart-caption">纵轴 = 留存 %，横轴 = 视频进度 %；下方轨道每段一个镜头（宽度 ∝ 时长），红色虚线为标注的流失点，落点镜头段已高亮。</p>
    </div>
  )
}

const TREND_METRIC_OPTIONS: { key: RetroMetricKey; label: string }[] = TREND_CORE_METRICS.map((key) => ({
  key,
  label: SCIENCE_BENCHMARKS.find((benchmark) => benchmark.metric === key)?.label ?? key,
}))

/** 趋势图几何常量：与留存曲线同一 viewBox 缩放策略 */
const TREND_CHART = { width: 520, height: 150, left: 40, right: 12, top: 10, bottom: 22 }

/** 跨记录趋势折线：x 按发布先后等距（每条记录一格），行业基准带为浅色背景，自基准中位为虚线 */
function TrendChart({ entries, metricKey }: { entries: RetroEntry[]; metricKey: RetroMetricKey }) {
  const benchmark = SCIENCE_BENCHMARKS.find((item) => item.metric === metricKey)
  const series = buildTrendSeries(entries, metricKey)
  const baseline = computeSelfBaseline(entries, metricKey)
  if (!benchmark) return null
  if (series.length < 2) {
    return (
      <div className="retro-curve-guide">
        「{benchmark.label}」目前只有 {series.length} 条已回填的发布记录，积累到 2 条即可看到趋势折线（自基准中位需要 {SELF_BASELINE_MIN_ENTRIES} 条）。每次发布后把平台数据填进来，这条线会自动延长。
      </div>
    )
  }
  const yMax = Math.max(...series.map((point) => point.value), benchmark.excellent, benchmark.pass, baseline ?? 0) * 1.12 || 1
  const xFor = (index: number) => (index / (series.length - 1)) * TREND_CHART.width
  const yFor = (value: number) => (1 - value / yMax) * TREND_CHART.height
  const linePath = series
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${xFor(index).toFixed(1)},${yFor(point.value).toFixed(1)}`)
    .join(' ')
  const bandTop = yFor(Math.max(benchmark.excellent, benchmark.pass))
  const bandHeight = Math.abs(yFor(benchmark.excellent) - yFor(benchmark.pass))
  const viewWidth = TREND_CHART.left + TREND_CHART.width + TREND_CHART.right
  const viewHeight = TREND_CHART.top + TREND_CHART.height + TREND_CHART.bottom
  return (
    <div className="retro-chart-wrap">
      <svg className="retro-chart" viewBox={`0 0 ${viewWidth} ${viewHeight}`} role="img" aria-label={`${benchmark.label}跨记录趋势`}>
        <g transform={`translate(${TREND_CHART.left},${TREND_CHART.top})`}>
          {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
            const value = yMax * fraction
            const y = yFor(value)
            return (
              <g key={fraction}>
                <line className="retro-chart-grid" x1={0} y1={y} x2={TREND_CHART.width} y2={y} />
                <text className="retro-chart-axis" x={-6} y={y + 3} textAnchor="end">{formatValue(value)}</text>
              </g>
            )
          })}
          <rect className="retro-trend-band" x={0} y={bandTop} width={TREND_CHART.width} height={Math.max(bandHeight, 0.5)}>
            <title>{`行业基准带：及格 ${benchmark.pass}${benchmark.unit} ↔ 优秀 ${benchmark.excellent}${benchmark.unit}`}</title>
          </rect>
          {baseline !== null && (
            <g>
              <line className="retro-trend-baseline" x1={0} y1={yFor(baseline)} x2={TREND_CHART.width} y2={yFor(baseline)} />
              <text className="retro-trend-baseline-label" x={TREND_CHART.width - 4} y={yFor(baseline) - 4} textAnchor="end">
                自基准中位 {formatValue(baseline)}{benchmark.unit}
              </text>
            </g>
          )}
          <path className="retro-trend-line" d={linePath} />
          {series.map((point, index) => (
            <circle key={`${point.date}-${index}`} className="retro-chart-dot" cx={xFor(index)} cy={yFor(point.value)} r={3}>
              <title>{`${point.date.slice(0, 10)} · ${benchmark.label} ${formatValue(point.value)}${benchmark.unit}`}</title>
            </circle>
          ))}
          {series.map((point, index) => {
            if (index !== 0 && index !== series.length - 1) return null
            return (
              <text
                key={`date-${index}`}
                className="retro-chart-axis"
                x={xFor(index)}
                y={TREND_CHART.height + 14}
                textAnchor={index === 0 ? 'start' : 'end'}
              >
                {point.date.slice(0, 10)}
              </text>
            )
          })}
        </g>
      </svg>
      <p className="retro-chart-caption">
        横轴按发布先后等距排列（每条记录一格），纵轴为 {benchmark.label}{benchmark.unit}；绿色背景带 = 行业「及格 ↔ 优秀」区间，虚线 = 最近 {SELF_BASELINE_WINDOW} 条的自基准中位。
      </p>
    </div>
  )
}

function BenchmarkQuickTable() {
  return (
    <div className="retro-table-wrap">
      <table className="retro-table">
        <thead><tr><th>指标</th><th>科普行业基准</th></tr></thead>
        <tbody>
          {SCIENCE_BENCHMARKS.map((benchmark) => (
            <tr key={benchmark.metric}>
              <td>{benchmark.label}</td>
              <td className="retro-table-range">{rangeText(benchmark)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function RetroDialog({ project, open, onClose }: Props) {
  const [entries, setEntries] = useState<RetroEntry[] | null>(null)
  const [covers, setCovers] = useState<CoverVariant[] | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [curveOpen, setCurveOpen] = useState(false)
  const [trendOpen, setTrendOpen] = useState(true)
  const [trendMetric, setTrendMetric] = useState<RetroMetricKey>('completionRate')
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)

  const applyStandardPoints = () =>
    setForm((current) => {
      const valueByPercent = new Map(current.retention.map((row) => [row.atPercent.trim(), row.value]))
      return {
        ...current,
        retention: STANDARD_PERCENTS.map((percent) => ({
          atPercent: String(percent),
          value: valueByPercent.get(String(percent)) ?? '',
        })),
      }
    })

  const patchRetentionRow = (index: number, patch: Partial<RetentionRow>) =>
    setForm((current) => ({
      ...current,
      retention: current.retention.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    }))

  const patchMomentRow = (index: number, patch: Partial<MomentRow>) =>
    setForm((current) => ({
      ...current,
      keyMoments: current.keyMoments.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    }))

  const load = useCallback(async () => {
    try {
      setEntries(await requestJson<RetroEntry[]>(`/api/projects/${project.id}/retro`))
    } catch (error) {
      setEntries([])
      window.alert(error instanceof Error ? error.message : '加载发布记录失败')
    }
  }, [project.id])

  // 封面变体列表加载失败时按“无变体”静默降级：封面绑定是可选增强，不打断复盘主流程
  const loadCovers = useCallback(async () => {
    try {
      const variants = await requestJson<CoverVariant[]>(`/api/projects/${project.id}/covers`)
      setCovers(variants)
      const published = variants.find((variant) => variant.status === 'published')
      if (published) {
        setForm((current) =>
          current.coverVariantId
            ? current
            : {
                ...current,
                coverVariantId: published.id,
                titleUsed: current.titleUsed.trim() ? current.titleUsed : published.titleCandidate,
              },
        )
      }
    } catch {
      setCovers([])
    }
  }, [project.id])

  useEffect(() => {
    if (!open) return
    setEntries(null)
    setCovers(null)
    load()
    loadCovers()
  }, [open, load, loadCovers])

  /** 切换封面变体：标题为空或仍等于上一个变体的候选标题时，自动带出新变体的 titleCandidate（可改） */
  const pickCover = (variantId: string) =>
    setForm((current) => {
      const next = covers?.find((variant) => variant.id === variantId)
      const previous = covers?.find((variant) => variant.id === current.coverVariantId)
      const untouched = current.titleUsed.trim() === '' || (previous !== undefined && current.titleUsed === previous.titleCandidate)
      return {
        ...current,
        coverVariantId: variantId,
        titleUsed: next && untouched ? next.titleCandidate : current.titleUsed,
      }
    })

  useEffect(() => {
    if (!entries || entries.length === 0) return
    if (!selectedId || !entries.some((entry) => entry.id === selectedId)) setSelectedId(entries[0].id)
  }, [entries, selectedId])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!form.publishedAt) return window.alert('请选择发布日期')
    const metrics: Partial<Record<MetricKey, number>> = {}
    for (const field of METRIC_FIELDS) {
      const raw = form.metrics[field.key].trim()
      if (!raw) continue
      const value = Number(raw)
      if (Number.isNaN(value)) return window.alert(`「${field.label}」请填写数字`)
      metrics[field.key] = value
    }
    const retention: { atPercent: number; value: number }[] = []
    for (const row of form.retention) {
      const atRaw = row.atPercent.trim()
      const valueRaw = row.value.trim()
      if (!atRaw && !valueRaw) continue
      const atPercent = Number(atRaw)
      const value = Number(valueRaw)
      if (!atRaw || !valueRaw || Number.isNaN(atPercent) || Number.isNaN(value)) {
        return window.alert('留存曲线每行需要同时填写「进度 %」和「留存 %」两个数字')
      }
      if (atPercent < 0 || atPercent > 100 || value < 0 || value > 100) {
        return window.alert('留存曲线的进度与留存都必须在 0-100 之间')
      }
      retention.push({ atPercent, value })
    }
    retention.sort((a, b) => a.atPercent - b.atPercent)
    const keyMoments: { atPercent: number; kind: RetroKeyMomentKind; note: string }[] = []
    for (const row of form.keyMoments) {
      const atRaw = row.atPercent.trim()
      if (!atRaw && !row.note.trim()) continue
      const atPercent = Number(atRaw)
      if (!atRaw || Number.isNaN(atPercent) || atPercent < 0 || atPercent > 100) {
        return window.alert('关键时刻的「进度 %」必须是 0-100 之间的数字')
      }
      keyMoments.push({ atPercent, kind: row.kind, note: row.note.trim() })
    }
    keyMoments.sort((a, b) => a.atPercent - b.atPercent)
    const impressionsRaw = form.impressions.trim()
    let impressions: number | undefined
    if (impressionsRaw) {
      const value = Number(impressionsRaw)
      if (Number.isNaN(value) || value < 0) return window.alert('「曝光量」请填写不小于 0 的数字')
      impressions = value
    }
    setSubmitting(true)
    try {
      const entry = await requestJson<RetroEntry>(`/api/projects/${project.id}/retro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: form.platform,
          publishedAt: form.publishedAt,
          url: form.url.trim(),
          notes: form.notes.trim(),
          // 空串不入库：schema 里 coverVariantId 为可选字段，JSON.stringify 会丢弃 undefined
          coverVariantId: form.coverVariantId || undefined,
          titleUsed: form.titleUsed.trim(),
          impressions,
          metrics,
          retention,
          keyMoments,
        }),
      })
      setForm(emptyForm())
      setFormOpen(false)
      setSelectedId(entry.id)
      await load()
    } catch (error) {
      window.alert(error instanceof Error ? error.message : '保存发布记录失败')
    } finally {
      setSubmitting(false)
    }
  }

  const remove = async (entry: RetroEntry) => {
    if (!window.confirm(`删除「${PLATFORM_LABELS[entry.platform]} · ${entry.publishedAt}」这条发布记录？`)) return
    try {
      await requestJson(`/api/projects/${project.id}/retro?entryId=${encodeURIComponent(entry.id)}`, { method: 'DELETE' })
      if (selectedId === entry.id) setSelectedId(null)
      await load()
    } catch (error) {
      window.alert(error instanceof Error ? error.message : '删除发布记录失败')
    }
  }

  const selected = entries?.find((entry) => entry.id === selectedId) ?? null
  const findings = selected ? [...diagnose(selected, project, entries ?? []), ...diagnoseRetention(selected, project)] : []
  const coverComparison = buildCoverComparison(entries ?? [], covers ?? [])

  const shotLine = (sequence: number) => {
    const shot = project.shots.find((item) => item.sequence === sequence)
    if (!shot) return null
    const text = shot.scriptText.trim().replace(/\s+/g, ' ')
    return text ? (text.length > 20 ? `${text.slice(0, 20)}…` : text) : '（暂无台词）'
  }

  const renderFinding = (finding: Finding, badge: string) => (
    <li key={finding.id} className={`retro-finding retro-finding-${finding.level}`}>
      <span className="retro-finding-badge">{badge}</span>
      <div className="retro-finding-main">
        <p className="retro-finding-title">{finding.title}</p>
        <p className="retro-finding-detail">{finding.detail}</p>
        {finding.shotSequences && finding.shotSequences.length > 0 && (
          <div className="retro-finding-shots">
            <strong>→ 检查镜头 {finding.shotSequences.map((sequence) => String(sequence).padStart(2, '0')).join('、')}</strong>
            {finding.shotSequences.map((sequence) => {
              const excerpt = shotLine(sequence)
              if (excerpt === null) return null
              return (
                <span key={sequence} className="retro-shot-line">
                  <b>镜 {String(sequence).padStart(2, '0')}</b>
                  <span>{excerpt}</span>
                </span>
              )
            })}
          </div>
        )}
      </div>
    </li>
  )

  return (
    <Dialog open={open} title="发布复盘" onClose={onClose} wide>
      <div className="retro-body">
        {entries !== null && entries.length === 0 && !formOpen ? (
          <div className="retro-empty">
            <h3>还没有发布记录</h3>
            <p>发布后把平台后台数据填进来，自动对照科普行业基准生成诊断：哪一镜把观众赶走了、哪一段节奏塌了、结尾 CTA 灵不灵，都会映射回具体镜头。</p>
            <Button variant="primary" icon={<Plus size={15} />} onClick={() => setFormOpen(true)}>添加第一条记录</Button>
            <BenchmarkQuickTable />
          </div>
        ) : (
          <>
            <div className="retro-list-pane">
              <div className="retro-list-head">
                <h3>发布记录</h3>
                <Button icon={<Plus size={14} />} onClick={() => setFormOpen((value) => !value)}>{formOpen ? '收起表单' : '添加记录'}</Button>
              </div>
              {formOpen && (
                <form className="retro-form" onSubmit={submit}>
                  <div className="retro-form-grid">
                    <label>平台
                      <select value={form.platform} onChange={(event) => setForm((current) => ({ ...current, platform: event.target.value as RetroPlatform }))}>
                        {Object.entries(PLATFORM_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                      </select>
                    </label>
                    <label>发布日期
                      <input type="date" value={form.publishedAt} onChange={(event) => setForm((current) => ({ ...current, publishedAt: event.target.value }))} />
                    </label>
                    <label className="retro-form-span">链接（可空）
                      <input type="text" value={form.url} placeholder="https://…" onChange={(event) => setForm((current) => ({ ...current, url: event.target.value }))} />
                    </label>
                  </div>
                  <p className="retro-form-section">封面与标题（关联封面工作坊变体，积累封面 A/B 数据）</p>
                  {covers !== null && covers.length === 0 ? (
                    <p className="retro-cover-hint">未建变体——先去「封面工作坊」创建候选封面，再回来关联，同一内容换封面多发几次就能对比出胜负。</p>
                  ) : (
                    <div className="retro-form-grid">
                      <label>封面版本
                        <select value={form.coverVariantId} disabled={covers === null} onChange={(event) => pickCover(event.target.value)}>
                          <option value="">{covers === null ? '正在加载变体…' : '不关联'}</option>
                          {(covers ?? []).map((variant) => (
                            <option key={variant.id} value={variant.id}>{variant.label}（{COVER_STATUS_LABELS[variant.status]}）</option>
                          ))}
                        </select>
                      </label>
                      <label>曝光量（可空）
                        <input
                          type="text"
                          inputMode="numeric"
                          value={form.impressions}
                          placeholder="次，封面 CTR 分母"
                          onChange={(event) => setForm((current) => ({ ...current, impressions: event.target.value }))}
                        />
                      </label>
                      <label className="retro-form-span">实际标题
                        <input
                          type="text"
                          value={form.titleUsed}
                          placeholder="选变体自动带出标题候选，可改成实际发布用的标题"
                          onChange={(event) => setForm((current) => ({ ...current, titleUsed: event.target.value }))}
                        />
                      </label>
                      {(() => {
                        const picked = covers?.find((variant) => variant.id === form.coverVariantId)
                        if (!picked) return null
                        return (
                          <p className="retro-form-span retro-cover-meta">
                            <span className={`retro-cover-status retro-cover-status-${picked.status}`}>{COVER_STATUS_LABELS[picked.status]}</span>
                            {picked.overlayText.trim() && <span>封面大字：{picked.overlayText.trim()}</span>}
                          </p>
                        )
                      })()}
                    </div>
                  )}
                  <p className="retro-form-section">平台数据（填了什么就诊断什么，留空的指标自动跳过）</p>
                  <div className="retro-form-grid">
                    {METRIC_FIELDS.map((field) => (
                      <label key={field.key}>{field.label}
                        <input
                          type="text"
                          inputMode="decimal"
                          value={form.metrics[field.key]}
                          placeholder={field.unit}
                          onChange={(event) => setForm((current) => ({ ...current, metrics: { ...current.metrics, [field.key]: event.target.value } }))}
                        />
                      </label>
                    ))}
                  </div>
                  <div className={`retro-curve-editor ${curveOpen ? 'open' : ''}`}>
                    <button type="button" className="retro-curve-toggle" onClick={() => setCurveOpen((value) => !value)}>
                      <ChevronDown size={14} className="retro-curve-chevron" />
                      <span>留存曲线（可选，进度 % → 留存 %）</span>
                      <small>{form.retention.filter((row) => row.atPercent.trim() && row.value.trim()).length > 0 ? `已填 ${form.retention.filter((row) => row.atPercent.trim() && row.value.trim()).length} 点` : '未回填'}</small>
                    </button>
                    {curveOpen && (
                      <div className="retro-curve-body">
                        <p className="retro-curve-hint">对照平台后台的留存曲线逐点读数，推荐 5-12 个点；填了曲线，诊断会精确到镜头。</p>
                        <div className="retro-curve-actions">
                          <Button type="button" onClick={applyStandardPoints}>标准 8 点</Button>
                          <Button
                            type="button"
                            variant="ghost"
                            icon={<Plus size={13} />}
                            onClick={() => setForm((current) => ({ ...current, retention: [...current.retention, { atPercent: '', value: '' }] }))}
                          >
                            加采样点
                          </Button>
                        </div>
                        {form.retention.length > 0 && (
                          <div className="retro-curve-rows">
                            <div className="retro-curve-row retro-curve-row-head"><span>进度 %</span><span>留存 %</span><span /></div>
                            {form.retention.map((row, index) => (
                              <div key={index} className="retro-curve-row">
                                <input type="text" inputMode="decimal" value={row.atPercent} placeholder="如 25" onChange={(event) => patchRetentionRow(index, { atPercent: event.target.value })} />
                                <input type="text" inputMode="decimal" value={row.value} placeholder="如 48" onChange={(event) => patchRetentionRow(index, { value: event.target.value })} />
                                <button type="button" className="retro-row-remove" aria-label="删除采样点" onClick={() => setForm((current) => ({ ...current, retention: current.retention.filter((_, i) => i !== index) }))}>
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        <p className="retro-form-section">关键时刻标注（平台曲线上肉眼可见的尖峰 / 凹陷）</p>
                        {form.keyMoments.length > 0 && (
                          <div className="retro-curve-rows">
                            {form.keyMoments.map((row, index) => (
                              <div key={index} className="retro-curve-row retro-moment-row">
                                <input type="text" inputMode="decimal" value={row.atPercent} placeholder="进度 %" onChange={(event) => patchMomentRow(index, { atPercent: event.target.value })} />
                                <select value={row.kind} onChange={(event) => patchMomentRow(index, { kind: event.target.value as RetroKeyMomentKind })}>
                                  {MOMENT_KIND_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                                </select>
                                <input type="text" value={row.note} placeholder="备注，如“赞助段开始”" onChange={(event) => patchMomentRow(index, { note: event.target.value })} />
                                <button type="button" className="retro-row-remove" aria-label="删除关键时刻" onClick={() => setForm((current) => ({ ...current, keyMoments: current.keyMoments.filter((_, i) => i !== index) }))}>
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        <Button
                          type="button"
                          variant="ghost"
                          icon={<Plus size={13} />}
                          onClick={() => setForm((current) => ({ ...current, keyMoments: [...current.keyMoments, { atPercent: '', kind: 'dip', note: '' }] }))}
                        >
                          加关键时刻
                        </Button>
                      </div>
                    )}
                  </div>
                  <label>备注
                    <textarea value={form.notes} placeholder="发布时间段、封面版本、标题方案等" onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} />
                  </label>
                  <div className="retro-form-actions">
                    <Button type="button" variant="ghost" onClick={() => setFormOpen(false)}>取消</Button>
                    <Button type="submit" variant="primary" disabled={submitting}>{submitting ? '保存中…' : '保存记录'}</Button>
                  </div>
                </form>
              )}
              {entries === null && <p className="retro-loading">正在加载发布记录…</p>}
              {entries !== null && entries.length > 0 && (
                <ul className="retro-entry-list">
                  {entries.map((entry) => (
                    <li key={entry.id}>
                      <div
                        className={`retro-entry ${entry.id === selectedId ? 'selected' : ''}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedId(entry.id)}
                        onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') setSelectedId(entry.id) }}
                      >
                        <div className="retro-entry-main">
                          <span className="retro-entry-title">
                            <span className="retro-platform">{PLATFORM_LABELS[entry.platform]}</span>
                            <span className="retro-entry-date">{entry.publishedAt.slice(0, 10)}</span>
                          </span>
                          <span className="retro-chip-row">
                            {entry.coverVariantId && covers !== null && (
                              <span className="retro-chip retro-chip-cover">
                                封面 {covers.find((variant) => variant.id === entry.coverVariantId)?.label ?? '已删变体'}
                              </span>
                            )}
                            {entry.metrics.views !== undefined && <span className="retro-chip">播放 {formatCount(entry.metrics.views)}</span>}
                            {entry.metrics.completionRate !== undefined && <span className="retro-chip">完播 {formatValue(entry.metrics.completionRate)}%</span>}
                            {entry.retention.length > 0 && <span className="retro-chip">曲线 {entry.retention.length} 点</span>}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="retro-entry-delete"
                          aria-label="删除记录"
                          onClick={(event) => { event.stopPropagation(); remove(entry) }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="retro-report-pane">
              {selected ? (
                <>
                  <div className="retro-report-head">
                    <h3>诊断报告 · {PLATFORM_LABELS[selected.platform]} · {selected.publishedAt.slice(0, 10)}</h3>
                    {selected.url && <p><a href={selected.url} target="_blank" rel="noreferrer">{selected.url}</a></p>}
                    {selected.titleUsed && <p>标题：{selected.titleUsed}{selected.impressions !== undefined && ` ｜ 曝光 ${formatCount(selected.impressions)}`}</p>}
                    {selected.notes && <p>备注：{selected.notes}</p>}
                  </div>
                  <div className="retro-table-wrap">
                    <table className="retro-table">
                      <thead><tr><th>指标</th><th>本次</th><th>科普基准</th><th>判定</th><th>自基准</th></tr></thead>
                      <tbody>
                        {SCIENCE_BENCHMARKS.map((benchmark) => {
                          const value = resolveMetricValue(selected.metrics, benchmark.metric)
                          const verdict = benchmarkVerdict(benchmark.metric, value)
                          const self = selfAwareVerdict(benchmark.metric, value, entries ?? [])
                          return (
                            <tr key={benchmark.metric}>
                              <td>{benchmark.label}</td>
                              <td className="retro-table-value">{value === null ? '—' : `${formatValue(value)}${benchmark.unit}`}</td>
                              <td className="retro-table-range">{rangeText(benchmark)}</td>
                              <td>
                                {verdict ? (
                                  <span className={`retro-verdict retro-verdict-${verdict}`}><i className="retro-dot" />{VERDICT_LABELS[verdict]}</span>
                                ) : (
                                  <span className="retro-verdict-none">未回填</span>
                                )}
                              </td>
                              <td>
                                {value === null ? (
                                  <span className="retro-verdict-none">—</span>
                                ) : self.source === 'self' ? (
                                  <span
                                    className={`retro-verdict retro-self-${selfVerdictTone(self.verdict, benchmark.direction)}`}
                                    title={`自基准中位 ${formatValue(self.baseline)}${benchmark.unit}（±10% 内算接近，样本 ${self.sampleCount} 条）`}
                                  >
                                    <i className="retro-dot" />{SELF_VERDICT_LABELS[self.verdict]}
                                  </span>
                                ) : (
                                  <span className="retro-verdict-none">积累中 {self.sampleCount}/{SELF_BASELINE_MIN_ENTRIES}</span>
                                )}
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className={`retro-trend-block ${trendOpen ? 'open' : ''}`}>
                    <button type="button" className="retro-curve-toggle" onClick={() => setTrendOpen((value) => !value)}>
                      <ChevronDown size={14} className="retro-curve-chevron" />
                      <span>趋势（跨发布记录）</span>
                      <small>行业基准是参考，自己的近 {SELF_BASELINE_WINDOW} 条才是基线</small>
                    </button>
                    {trendOpen && (
                      <div className="retro-trend-body">
                        <div className="retro-trend-tabs" role="tablist" aria-label="趋势指标选择">
                          {TREND_METRIC_OPTIONS.map((option) => (
                            <button
                              key={option.key}
                              type="button"
                              role="tab"
                              aria-selected={trendMetric === option.key}
                              className={`retro-trend-tab ${trendMetric === option.key ? 'active' : ''}`}
                              onClick={() => setTrendMetric(option.key)}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                        <TrendChart entries={entries ?? []} metricKey={trendMetric} />
                      </div>
                    )}
                  </div>
                  {coverComparison.length > 0 && (
                    <div className="retro-cover-compare">
                      <h4>封面变体对比（跨发布记录，同变体取合计/中位）</h4>
                      <div className="retro-table-wrap">
                        <table className="retro-table">
                          <thead><tr><th>变体</th><th>发布次数</th><th>播放合计</th><th>完播中位</th><th>判定</th></tr></thead>
                          <tbody>
                            {coverComparison.map((row) => (
                              <tr key={row.variantId}>
                                <td><span className="retro-chip retro-chip-cover">封面 {row.label}</span></td>
                                <td>{row.entryCount}</td>
                                <td className="retro-table-value">{formatCount(row.totalViews)}</td>
                                <td className="retro-table-value">{row.medianCompletion === null ? '—' : `${formatValue(row.medianCompletion)}%`}</td>
                                <td>
                                  {row.verdict === 'lead' ? (
                                    <span className="retro-verdict retro-verdict-excellent"><i className="retro-dot" />领先</span>
                                  ) : row.verdict === 'insufficient' ? (
                                    <span className="retro-compare-note">数据不足不判胜</span>
                                  ) : (
                                    <span className="retro-verdict-none">—</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="retro-compare-caption">变体播放合计不足 {COVER_COMPARE_MIN_VIEWS} 时样本太小，不判胜负；封面对比只在内容相同、仅换包装（封面 × 标题）时才有意义。</p>
                    </div>
                  )}
                  <div className="retro-curve-block">
                    <h4>留存曲线 × 镜头轨道</h4>
                    {selected.retention.length > 0 ? (
                      <RetentionCurveChart entry={selected} project={project} />
                    ) : (
                      <div className="retro-curve-guide">从平台后台把留存曲线读 8 个点填进来，诊断会精确到镜头。编辑记录时展开「留存曲线」段，点「标准 8 点」即可按 0/5/10/25/50/75/90/100 的进度刻度回填。</div>
                    )}
                  </div>
                  {findings.length === 0 && (
                    <div className="retro-report-placeholder">已回填的指标未触发任何诊断规则。补充完播率、留存、互动数据后可得到更完整的结论。</div>
                  )}
                  {FINDING_GROUPS.map((group) => {
                    const items = findings.filter((finding) => finding.level === group.level)
                    if (items.length === 0) return null
                    return (
                      <div key={group.level} className="retro-finding-group">
                        <h4>{group.title}</h4>
                        <ul className="retro-entry-list">{items.map((finding) => renderFinding(finding, group.badge))}</ul>
                      </div>
                    )
                  })}
                </>
              ) : (
                <div className="retro-report-placeholder">
                  {entries === null ? '正在加载…' : '选择左侧一条发布记录，查看基准对照与镜头级诊断。'}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </Dialog>
  )
}
