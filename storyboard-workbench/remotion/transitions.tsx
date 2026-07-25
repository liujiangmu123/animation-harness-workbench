/**
 * 自定义转场 presentation:官方包未覆盖的失焦叠化/缩放穿越/甩镜/形状承接,
 * 以及闪切白帧层与冲击帧白闪层。
 * 参数值域取自 docs/research/2026-07-20-转场科学调研.md §1(T6/T12/T17/T18)。
 */
import type { FC } from 'react'
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion'
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions'
import { clamp01, impactFlash } from './easing'
import { IMPACT_PEAK_FRAME } from './props'

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

/** 矢量角度 → 屏幕方向分量(0=向右 90=向上;CSS y 轴向下,故取负 sin) */
export function directionOf(angle: number): { x: number; y: number } {
  const rad = (angle * Math.PI) / 180
  return { x: Math.cos(rad), y: -Math.sin(rad) }
}

// ---------- 失焦叠化:模糊三角波掩护下的中段透明度交叉(禁裸 crossfade) ----------

type DefocusProps = Record<string, unknown>

const DefocusPresentation: FC<TransitionPresentationComponentProps<DefocusProps>> = ({
  children,
  presentationProgress,
  presentationDirection,
}) => {
  const blur = Math.sin(presentationProgress * Math.PI) * 20
  const opacity =
    presentationDirection === 'exiting'
      ? interpolate(presentationProgress, [0.3, 0.7], [1, 0], CLAMP)
      : interpolate(presentationProgress, [0.3, 0.7], [0, 1], CLAMP)
  return <AbsoluteFill style={{ filter: `blur(${blur}px)`, opacity }}>{children}</AbsoluteFill>
}

export const defocusDissolve = (): TransitionPresentation<DefocusProps> => ({
  component: DefocusPresentation,
  props: {},
})

// ---------- 缩放穿越:出侧 1→ratio 放大、入侧 1/ratio→1 反向对称,同一进度曲线保证速率连续 ----------

type ZoomThroughProps = { zoomRatio: number }

const ZoomThroughPresentation: FC<TransitionPresentationComponentProps<ZoomThroughProps>> = ({
  children,
  presentationProgress,
  presentationDirection,
  passedProps,
}) => {
  const ratio = passedProps.zoomRatio > 1 ? passedProps.zoomRatio : 4
  const p = presentationProgress
  const exiting = presentationDirection === 'exiting'
  const scale = exiting ? 1 + (ratio - 1) * p : 1 / ratio + (1 - 1 / ratio) * p
  const opacity = exiting
    ? interpolate(p, [0.55, 0.85], [1, 0], CLAMP)
    : interpolate(p, [0.15, 0.5], [0, 1], CLAMP)
  const blur = Math.sin(p * Math.PI) * 6
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, opacity, filter: `blur(${blur}px)` }}>
      {children}
    </AbsoluteFill>
  )
}

export const zoomThrough = (props: ZoomThroughProps): TransitionPresentation<ZoomThroughProps> => ({
  component: ZoomThroughPresentation,
  props,
})

// ---------- 甩镜:两景同向平移、模糊峰值在中点,方向来自前镜退场矢量 ----------

type WhipPanProps = { angle: number }

const WhipPanPresentation: FC<TransitionPresentationComponentProps<WhipPanProps>> = ({
  children,
  presentationProgress,
  presentationDirection,
  passedProps,
}) => {
  const dir = directionOf(passedProps.angle)
  const p = presentationProgress
  const travel = 110
  const transform =
    presentationDirection === 'exiting'
      ? `translate(${dir.x * p * travel}%, ${dir.y * p * travel}%)`
      : `translate(${-dir.x * (1 - p) * travel}%, ${-dir.y * (1 - p) * travel}%)`
  const blur = Math.sin(p * Math.PI) * 18
  return <AbsoluteFill style={{ transform, filter: `blur(${blur}px)` }}>{children}</AbsoluteFill>
}

export const whipPan = (props: WhipPanProps): TransitionPresentation<WhipPanProps> => ({
  component: WhipPanPresentation,
  props,
})

// ---------- 形状承接:后镜从对位遮罩里长出,前镜保持落定姿态垫底(seam.maskShape 选形) ----------

/**
 * 遮罩形状 → 当前进度的 clip-path(纯函数):
 * circle 自中心长到 120%(盖满对角)、inset 自中心矩形向四边展开、
 * diagonal 自左上角三角扫到 200%(盖满全幅);custom/未知回落 circle。
 */
export function matchShapeClipPath(shape: string, progress: number): string {
  const t = clamp01(progress)
  if (shape === 'inset') {
    const inset = (1 - t) * 50
    return `inset(${inset}% ${inset}% ${inset}% ${inset}%)`
  }
  if (shape === 'diagonal') {
    const reach = t * 200
    return `polygon(0% 0%, ${reach}% 0%, 0% ${reach}%)`
  }
  return `circle(${t * 120}% at 50% 50%)`
}

type MatchShapeProps = { shape: string }

const MatchShapePresentation: FC<TransitionPresentationComponentProps<MatchShapeProps>> = ({
  children,
  presentationProgress,
  presentationDirection,
  passedProps,
}) => {
  const p = presentationProgress
  if (presentationDirection === 'exiting') {
    // 前镜不做位移:保持落定姿态轻微沉降,遮罩盖满前才让位
    const opacity = interpolate(p, [0.7, 1], [1, 0], CLAMP)
    const scale = 1 + 0.03 * p
    return <AbsoluteFill style={{ opacity, transform: `scale(${scale})` }}>{children}</AbsoluteFill>
  }
  return <AbsoluteFill style={{ clipPath: matchShapeClipPath(passedProps.shape, p) }}>{children}</AbsoluteFill>
}

export const matchShape = (props: MatchShapeProps): TransitionPresentation<MatchShapeProps> => ({
  component: MatchShapePresentation,
  props,
})

// ---------- 压黑转场:压入全黑 → 黑场停顿 → 新景从黑中显影(trn-dip-black,幕级标点) ----------

/** 压黑段终点(进度):前 40% 时间把黑幕升满(power2.in,越黑越快) */
export const DIP_BLACK_COVER_END = 0.4
/** 显影段起点(进度):后 40% 时间新景从黑中显影(power2.out);中间 20% 为纯黑场 */
export const DIP_BLACK_REVEAL_START = 0.6

/**
 * 黑幕不透明度(纯函数):p∈[0,0.4] power2.in 升到 1,之后恒 1
 * (黑幕挂在入景侧顶层,转场窗结束随 presentation 卸载,不需要回落)。
 */
export function dipBlackVeilOpacityAt(progress: number): number {
  const p = clamp01(progress)
  if (p >= DIP_BLACK_COVER_END) return 1
  const t = p / DIP_BLACK_COVER_END
  return t * t
}

/**
 * 入景内容不透明度(纯函数):p<0.6 恒 0(压黑与黑场期零元素),
 * p∈[0.6,1] power2.out 显影到 1;端点精确 0/1。
 */
export function dipBlackContentOpacityAt(progress: number): number {
  const p = clamp01(progress)
  if (p <= DIP_BLACK_REVEAL_START) return 0
  const t = (p - DIP_BLACK_REVEAL_START) / (1 - DIP_BLACK_REVEAL_START)
  return 1 - (1 - t) * (1 - t)
}

type DipToBlackProps = Record<string, unknown>

/**
 * 幕级压黑:入景侧(叠在出景之上)以黑幕先盖满画面(压黑 40%),黑场停 20%,
 * 再让新景内容从黑中显影(40%);出景侧原样垫底被黑幕吞没,自身不做动画
 * (suppressExit 已由组合端下发,黑幕就是它的退场)。
 * 语义:章节终止符——唯一让画面归零的转场(trn-dip-black,全片 ≤2 次的配额由 lint 把关)。
 */
const DipToBlackPresentation: FC<TransitionPresentationComponentProps<DipToBlackProps>> = ({
  children,
  presentationProgress,
  presentationDirection,
}) => {
  if (presentationDirection === 'exiting') {
    return <AbsoluteFill>{children}</AbsoluteFill>
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: dipBlackVeilOpacityAt(presentationProgress) }} />
      <AbsoluteFill style={{ opacity: dipBlackContentOpacityAt(presentationProgress) }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  )
}

export const dipToBlack = (): TransitionPresentation<DipToBlackProps> => ({
  component: DipToBlackPresentation,
  props: {},
})

// ---------- 闪切白帧层:配合 TransitionSeries.Overlay 使用,不占时间轴 ----------

/** 上升 2 帧、保持 2 帧、衰减 6 帧;Overlay offset 让峰值平台骑在切点上 */
export function FlashLayer() {
  const frame = useCurrentFrame()
  const opacity = interpolate(frame, [0, 2, 4, 10], [0, 1, 1, 0], CLAMP)
  return <AbsoluteFill style={{ background: '#ffffff', opacity, pointerEvents: 'none' }} />
}

// ---------- 冲击帧白闪层:峰值恰 1 帧 + 指数衰减 2-3 帧,比 FlashLayer 更短更硬 ----------

/** 峰值不透明度压到 0.92(留一丝上景轮廓,禁纯白刺眼),暖白降低相机闪光灯感 */
export function ImpactFlashLayer() {
  const frame = useCurrentFrame()
  const opacity = 0.92 * impactFlash(frame, IMPACT_PEAK_FRAME)
  if (opacity <= 0) return null
  return <AbsoluteFill style={{ background: '#fff8ec', opacity, pointerEvents: 'none' }} />
}
