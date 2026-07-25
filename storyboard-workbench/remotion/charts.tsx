/**
 * 数据图表动画组件库:科普视频「数字会说话」的四个刚需场景(柱状生长/折线绘制/计数板/进度环),
 * 由配音节拍驱动,挂载点在 scenes.tsx 的 beat 分发处(主层节拍 note 命中 chart 载荷时代替文本占位块)。
 *
 * ## 数据来源约定(零契约变更,将来 beat 生成器可直接产出)
 * 图表数据经 beat.note 字段携带结构化载荷:note 以 `chart:` 前缀跟 JSON,例:
 *   chart:{"type":"bar","values":[34,67,89],"labels":["甲","乙","丙"],"unit":"%"}
 * 字段约定:
 * - type   必填,"bar" | "line" | "counter" | "ring";
 * - values 必填,数字数组:非数字/非有限数(如 1e999)连同配对 label 成对过滤(保持对齐),
 *          上限 CHART_MAX_VALUES=12 个;counter/ring 只消费 values[0],ring 语义为 0-100 百分比;
 * - labels 可选,字符串数组,与 values 按下标配对,过滤/截断后始终与 values 等长(缺位补空串);
 * - unit   可选,数值后缀(如 "%"、"亿"),缺省空串。
 * 解析入口 parseChartPayload:前缀不符 / JSON 坏 / 字段缺失或非法 → null,绝不 throw。
 *
 * ## 手感纪律(与 scenes.tsx 同一口径)
 * - 无廉价弹:柱状生长 power3.out(高阻尼 spring 等效,零过冲),每根 stagger ≈3 帧 @30fps;
 * - 折线 power2.inOut 匀称绘制,端点光点与 dashoffset 共用同一弧长参数,面积渐变随线推进;
 * - 计数板 power3.out 离散滚动(quantize 到目标值小数位),tabular-nums + 千分位;
 * - 进度环闭合时 +4% 定格脉冲(≤7% 过冲纪律),脉冲结束精确回 1;
 * - 全部纯函数驱动(无随机无时间源),颜色一律取 SceneTheme(项目 palette 消费口径),无硬编码彩色。
 */

import { useId } from 'react'
import { useCurrentFrame, useVideoConfig } from 'remotion'
import { clamp01, easeInOutCubic, easeOutCubic } from './easing'
import type { RenderBeat } from './props'
import { ACCENT, fitScale, type SceneTheme } from './theme'

// ---------- 载荷解析(纯函数) ----------

export type ChartType = 'bar' | 'line' | 'counter' | 'ring'

export type ChartPayload = {
  type: ChartType
  /** 过滤后的有限数值,1-12 个;counter/ring 只消费 values[0] */
  values: number[]
  /** 与 values 等长的标签(过滤/截断保持下标配对,缺位补空串) */
  labels: string[]
  /** 数值后缀,如 "%"、"亿";缺省空串 */
  unit: string
}

export const CHART_NOTE_PREFIX = 'chart:'
export const CHART_MAX_VALUES = 12

const CHART_TYPES: readonly ChartType[] = ['bar', 'line', 'counter', 'ring']

/**
 * 从 beat.note 解析图表载荷:前缀不符 / JSON 坏 / type 或 values 缺失非法 → null,绝不 throw。
 * values 与 labels 成对过滤(非有限数连同其 label 一起剔除,保证对齐),上限 12 对。
 */
export function parseChartPayload(note: string): ChartPayload | null {
  if (typeof note !== 'string') return null
  const trimmed = note.trim()
  if (!trimmed.startsWith(CHART_NOTE_PREFIX)) return null
  let raw: unknown
  try {
    raw = JSON.parse(trimmed.slice(CHART_NOTE_PREFIX.length))
  } catch {
    return null
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const data = raw as Record<string, unknown>
  const type = CHART_TYPES.find((entry) => entry === data.type)
  if (!type) return null
  if (!Array.isArray(data.values)) return null
  const rawLabels = Array.isArray(data.labels) ? data.labels : []
  const values: number[] = []
  const labels: string[] = []
  for (let i = 0; i < data.values.length && values.length < CHART_MAX_VALUES; i += 1) {
    const value = data.values[i]
    if (typeof value !== 'number' || !Number.isFinite(value)) continue
    values.push(value)
    const label = rawLabels[i]
    labels.push(typeof label === 'string' ? label : '')
  }
  if (values.length === 0) return null
  return { type, values, labels, unit: typeof data.unit === 'string' ? data.unit : '' }
}

// ---------- 时长与动画纯函数 ----------

/** 各图表类型动画时长(ms),一律落在 600-1200ms 纪律区间 */
export const CHART_DURATION_MS: Record<ChartType, number> = {
  bar: 1000,
  line: 1200,
  counter: 900,
  ring: 800,
}

export function chartDurationMs(type: ChartType): number {
  return CHART_DURATION_MS[type]
}

/** 柱间 stagger 占总时长比例:0.1 × 1000ms = 100ms = 3 帧 @30fps(3-4 帧纪律) */
export const BAR_STAGGER_SHARE = 0.1
/** 每根柱子的最小生长窗占总进度比:柱数多(>7)时按比压缩 stagger,保住生长时间 */
export const BAR_MIN_WINDOW = 0.4

/**
 * 柱状逐根生长:progress∈[0,1] → 每根柱子的高度进度 0-1。
 * 第 i 根延迟 i×step 启动(step=stagger 占比,柱数多时压缩到 (1-BAR_MIN_WINDOW)/(n-1)),
 * 生长曲线 power3.out(高阻尼 spring 等效,无过冲);后根永不早于前根(stagger 单调),
 * progress=1 时全部精确到 1。
 */
export function barHeightsAt(
  progress: number,
  values: number[],
  staggerShare: number = BAR_STAGGER_SHARE,
): number[] {
  const n = values.length
  if (n === 0) return []
  const p = clamp01(progress)
  const share = Number.isFinite(staggerShare) ? Math.max(0, staggerShare) : BAR_STAGGER_SHARE
  const step = n > 1 ? Math.min(share, (1 - BAR_MIN_WINDOW) / (n - 1)) : 0
  const window = Math.max(1e-6, 1 - step * (n - 1))
  return values.map((_, index) => easeOutCubic(clamp01((p - index * step) / window)))
}

/** 目标值的小数位数(离散化步长口径),上限 3 位 */
export function decimalsOf(value: number): number {
  if (!Number.isFinite(value)) return 0
  const text = String(value)
  const dot = text.indexOf('.')
  return dot === -1 ? 0 : Math.min(3, text.length - dot - 1)
}

/**
 * 计数板取值:0 → target,缓动 power3.out,并离散化到 target 自身的小数位
 * (整数目标按整数步进滚动)。端点精确:progress 0 → 0、1 → target。
 */
export function counterValueAt(progress: number, target: number): number {
  if (!Number.isFinite(target)) return 0
  const factor = 10 ** decimalsOf(target)
  return Math.round(target * easeOutCubic(clamp01(progress)) * factor) / factor
}

/** 千分位格式化(确定性,不走 locale):decimals 为保留小数位 */
export function formatCounter(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return '0'
  const negative = value < 0
  const fixed = Math.abs(value).toFixed(Math.max(0, Math.min(6, decimals)))
  const [int, frac] = fixed.split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${negative ? '-' : ''}${grouped}${frac ? `.${frac}` : ''}`
}

/** 进度环弧线在总进度的前 82% 内画完,余下窗口留给闭合脉冲 */
export const RING_SWEEP_END = 0.82
/** 闭合脉冲幅度 +4%(≤7% 过冲纪律) */
export const RING_PULSE_SCALE = 0.04

/**
 * 进度环弧线扫过比例:power2.inOut 匀称推进,在 RING_SWEEP_END 处到 1 并保持。
 * 端点精确 0/1,全程单调非减。
 */
export function ringSweepAt(progress: number): number {
  const p = clamp01(progress)
  return easeInOutCubic(Math.min(1, p / RING_SWEEP_END))
}

/**
 * 进度环闭合脉冲的 scale 包络:弧线画完(RING_SWEEP_END)前恒为 1,
 * 随后快攻(前 30% 窗口 easeOutCubic 冲到 1.04)缓落(余下窗口 easeInOutCubic 回 1),
 * progress=1 时精确回 1。
 */
export function ringPulseScaleAt(progress: number): number {
  const p = clamp01(progress)
  if (p <= RING_SWEEP_END) return 1
  const u = (p - RING_SWEEP_END) / (1 - RING_SWEEP_END)
  if (u < 0.3) return 1 + RING_PULSE_SCALE * easeOutCubic(u / 0.3)
  return 1 + RING_PULSE_SCALE * (1 - easeInOutCubic((u - 0.3) / 0.7))
}

// ---------- 折线几何(内部纯函数) ----------

const LINE_VIEW_W = 100
const LINE_VIEW_H = 56
const LINE_TOP = 6
const LINE_BOTTOM = 52
const LINE_LEFT = 3
const LINE_RIGHT = 97

type LinePoint = { x: number; y: number }

/** 数值 → viewBox 坐标:x 等距,y 以 min(0,最小值) 为基线归一;调用方保证 values ≥2 个 */
function linePoints(values: number[]): LinePoint[] {
  const lo = Math.min(0, ...values)
  const hi = Math.max(...values)
  const span = hi - lo > 0 ? hi - lo : 1
  const n = values.length
  return values.map((value, index) => ({
    x: LINE_LEFT + ((LINE_RIGHT - LINE_LEFT) * index) / (n - 1),
    y: LINE_BOTTOM - ((LINE_BOTTOM - LINE_TOP) * (value - lo)) / span,
  }))
}

/** 折线上弧长占比 fraction 处的点:与 pathLength 归一的 dashoffset 完全同参,光点贴住绘制前沿 */
function polylinePointAt(points: LinePoint[], fraction: number): LinePoint {
  const t = clamp01(fraction)
  const lengths: number[] = []
  let total = 0
  for (let i = 1; i < points.length; i += 1) {
    const d = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y)
    lengths.push(d)
    total += d
  }
  if (total <= 0) return points[0]
  let remain = t * total
  for (let i = 0; i < lengths.length; i += 1) {
    if (remain <= lengths[i] || i === lengths.length - 1) {
      const k = lengths[i] > 0 ? Math.min(1, remain / lengths[i]) : 1
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * k,
        y: points[i].y + (points[i + 1].y - points[i].y) * k,
      }
    }
    remain -= lengths[i]
  }
  return points[points.length - 1]
}

const fmt = (value: number) => Number(value.toFixed(2))

// ---------- 图表组件(progress 驱动,颜色取 SceneTheme) ----------

export type ChartComponentProps = {
  payload: ChartPayload
  /** 0-1,由挂载方按 beat 时刻与 chartDurationMs 换算 */
  progress: number
  theme: SceneTheme
  vmin: number
}

/** 柱状图:逐根 stagger 生长,顶部数值随高度滚动(tabular-nums),底部基线 + 标签行 */
export function AnimatedBarChart({ payload, progress, theme, vmin }: ChartComponentProps) {
  const accent = theme.accent ?? ACCENT
  const heights = barHeightsAt(progress, payload.values)
  const max = Math.max(...payload.values, 0)
  const n = payload.values.length
  const valueSize = vmin * (n > 6 ? 1.8 : 2.4)
  const hasLabels = payload.labels.some((label) => label.length > 0)
  return (
    <div style={{ width: '100%', maxWidth: vmin * 76, display: 'flex', flexDirection: 'column', gap: vmin * 1.2 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: vmin * 1.8,
          height: vmin * 30,
          borderBottom: `${Math.max(2, vmin * 0.28)}px solid ${theme.line}`,
        }}
      >
        {payload.values.map((value, index) => {
          const grow = heights[index]
          const norm = max > 0 ? Math.max(0, value) / max : 0
          return (
            <div
              key={index}
              style={{
                flex: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: vmin * 0.9,
              }}
            >
              <div
                style={{
                  fontSize: valueSize,
                  fontWeight: 800,
                  color: theme.text,
                  fontVariantNumeric: 'tabular-nums',
                  whiteSpace: 'nowrap',
                  opacity: grow,
                }}
              >
                {formatCounter(value * grow, decimalsOf(value))}
                {payload.unit}
              </div>
              <div
                style={{
                  width: '58%',
                  height: Math.max(vmin * 0.4, norm * grow * vmin * 24),
                  background: accent,
                  borderRadius: `${vmin * 0.5}px ${vmin * 0.5}px 0 0`,
                }}
              />
            </div>
          )
        })}
      </div>
      {hasLabels ? (
        <div style={{ display: 'flex', gap: vmin * 1.8 }}>
          {payload.labels.map((label, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                minWidth: 0,
                textAlign: 'center',
                fontSize: vmin * 2,
                color: theme.muted,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {label}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** 折线图:路径 dashoffset 0→1 绘制,端点光点贴前沿,下方面积渐变随线推进(clip 到前沿 x) */
export function AnimatedLineChart({ payload, progress, theme, vmin }: ChartComponentProps) {
  const rawId = useId()
  const id = `chart-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const accent = theme.accent ?? ACCENT
  const values = payload.values.length >= 2 ? payload.values : [payload.values[0], payload.values[0]]
  const points = linePoints(values)
  const drawn = easeInOutCubic(clamp01(progress))
  const tip = polylinePointAt(points, drawn)
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${fmt(point.x)} ${fmt(point.y)}`).join(' ')
  const areaPath = `${linePath} L${fmt(points[points.length - 1].x)} ${LINE_BOTTOM} L${fmt(points[0].x)} ${LINE_BOTTOM} Z`
  const hasLabels = payload.labels.some((label) => label.length > 0)
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: vmin * 1 }}>
      <svg
        viewBox={`0 0 ${LINE_VIEW_W} ${LINE_VIEW_H}`}
        preserveAspectRatio="xMidYMax meet"
        style={{ width: '100%', maxWidth: vmin * 72, height: vmin * 40, display: 'block' }}
      >
        <defs>
          <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity={0.3} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <rect x="0" y="0" width={Math.max(0, fmt(tip.x))} height={LINE_VIEW_H} />
          </clipPath>
        </defs>
        <line x1={LINE_LEFT} y1={LINE_BOTTOM} x2={LINE_RIGHT} y2={LINE_BOTTOM} stroke={theme.line} strokeWidth={0.6} />
        <path d={areaPath} fill={`url(#${id}-area)`} clipPath={`url(#${id}-clip)`} />
        {drawn > 0 ? (
          <path
            d={linePath}
            fill="none"
            stroke={accent}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - drawn}
          />
        ) : null}
        {drawn > 0 ? (
          <>
            <circle cx={fmt(tip.x)} cy={fmt(tip.y)} r={2.8} fill={accent} opacity={0.28} />
            <circle cx={fmt(tip.x)} cy={fmt(tip.y)} r={1.25} fill={accent} />
          </>
        ) : null}
      </svg>
      {hasLabels ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: vmin * 72 }}>
          {payload.labels.map((label, index) => (
            <span key={index} style={{ fontSize: vmin * 1.9, color: theme.muted }}>
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** 计数板:大数字 0 滚到 values[0](power3.out 离散),千分位 + unit 后缀,labels[0] 为副标 */
export function AnimatedCounter({ payload, progress, theme, vmin }: ChartComponentProps) {
  const accent = theme.accent ?? ACCENT
  const target = payload.values[0]
  const decimals = decimalsOf(target)
  const finalText = formatCounter(target, decimals) + payload.unit
  const scale = fitScale(finalText.length, 9, 0.45)
  const label = payload.labels[0] ?? ''
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: vmin * 1.8 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: vmin * 1.2 }}>
        <span
          style={{
            fontSize: vmin * 11 * scale,
            fontWeight: 800,
            lineHeight: 1.05,
            color: theme.text,
            fontFamily: theme.displayFont,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {formatCounter(counterValueAt(progress, target), decimals)}
        </span>
        {payload.unit ? (
          <span style={{ fontSize: vmin * 4.6 * Math.max(scale, 0.6), fontWeight: 700, color: accent }}>
            {payload.unit}
          </span>
        ) : null}
      </div>
      <div style={{ width: vmin * 7, height: vmin * 1, background: accent }} />
      {label ? (
        <div style={{ fontSize: vmin * 2.4, letterSpacing: vmin * 0.2, color: theme.muted }}>{label}</div>
      ) : null}
    </div>
  )
}

/** 进度环:values[0] 按 0-100 百分比扫弧(dashoffset),中心数值同参滚动,闭合时 +4% 定格脉冲 */
export function AnimatedProgressRing({ payload, progress, theme, vmin }: ChartComponentProps) {
  const accent = theme.accent ?? ACCENT
  const target = payload.values[0]
  const fraction = clamp01(target / 100)
  const sweep = ringSweepAt(progress)
  const pulse = ringPulseScaleAt(progress)
  const size = vmin * 32
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const decimals = decimalsOf(target)
  const centerText = formatCounter(target, decimals) + payload.unit
  const textScale = fitScale(centerText.length, 6, 0.55)
  const label = payload.labels[0] ?? ''
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: vmin * 1.8 }}>
      <div style={{ position: 'relative', width: size, height: size, transform: `scale(${pulse})` }}>
        <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <circle cx={50} cy={50} r={radius} fill="none" stroke={theme.line} strokeWidth={7} />
          <circle
            cx={50}
            cy={50}
            r={radius}
            fill="none"
            stroke={accent}
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - fraction * sweep)}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: size * 0.19 * textScale,
              fontWeight: 800,
              color: theme.text,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {formatCounter(target * sweep, decimals)}
            {payload.unit}
          </span>
        </div>
      </div>
      {label ? (
        <div style={{ fontSize: vmin * 2.4, letterSpacing: vmin * 0.2, color: theme.muted }}>{label}</div>
      ) : null}
    </div>
  )
}

// ---------- 节拍挂载件 ----------

export type ChartBeatMatch = { beat: RenderBeat; payload: ChartPayload }

/** 在一层节拍中找出首个携带 chart 载荷的节拍(多个命中取最早的一个);无命中返回 null */
export function findChartBeat(beats: RenderBeat[]): ChartBeatMatch | null {
  for (const beat of beats) {
    const payload = parseChartPayload(beat.note)
    if (payload) return { beat, payload }
  }
  return null
}

/** 节拍驱动的图表挂载件:动画起点 = beat.atMs,时长按图表类型(chartDurationMs,600-1200ms) */
export function BeatChart({
  payload,
  atMs,
  theme,
  vmin,
}: {
  payload: ChartPayload
  atMs: number
  theme: SceneTheme
  vmin: number
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const ms = (frame * 1000) / fps
  const progress = clamp01((ms - atMs) / chartDurationMs(payload.type))
  if (payload.type === 'bar') return <AnimatedBarChart payload={payload} progress={progress} theme={theme} vmin={vmin} />
  if (payload.type === 'line') return <AnimatedLineChart payload={payload} progress={progress} theme={theme} vmin={vmin} />
  if (payload.type === 'counter') return <AnimatedCounter payload={payload} progress={progress} theme={theme} vmin={vmin} />
  return <AnimatedProgressRing payload={payload} progress={progress} theme={theme} vmin={vmin} />
}
