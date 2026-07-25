/**
 * 全局渲染后处理质感层(style.rendering 的渲染端消费者),自下而上:
 * halftone 半调网点 → 胶片颗粒 → vignette 暗角 → 2.39:1 letterbox 黑边
 * (黑边压住其余质感层边缘保持利落)。
 *
 * - halftone:错位双层 radial-gradient 网点栅(45° 印刷网感),纯 CSS 静态纹理
 *   (印刷网点是版面结构,不随帧变化),multiply 混合让墨点在亮部咬色、暗部沉没;
 * - 颗粒:种子由帧号经 grainSeedForFrame 确定性散列(2 帧一换、12 张循环「沸腾」,
 *   无 Math.random),SVG feTurbulence data URI 平铺;
 * - vignette:径向渐变,中心 52% 保持干净、边缘按 0-1 强度压暗;
 * - letterbox:上下黑边把画面遮成 2.39:1(仅 rendering.letterbox=true 时,
 *   画幅本身更宽时自动为 0)。
 * rendering 缺省(旧 props)时整层不渲染,行为与旧版一致;全部输出为 progress/props
 * 的纯函数,同帧恒同像素(Remotion determinism 契约)。
 */
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import type { RenderRendering } from './props'
import { grainDataUri, grainSeedForFrame, letterboxBarHeight } from './theme'

// ---------- halftone 半调网点(确定性纯函数) ----------

/** 网点单元间距(px):5px @1080p ≈ 报纸网线的屏面观感,细到不与正文笔画打架 */
export const HALFTONE_SPACING_PX = 5
/** 网点半径(px):r/间距 = 0.2,错位双层后墨点覆盖率 ≈25%,浅灰阶网调 */
export const HALFTONE_DOT_RADIUS_PX = 1
/** 网点层不透明度:0.1 —— 印刷底纹压在胶片颗粒克制区间(0.1-0.2)的下沿,只可感不可读 */
export const HALFTONE_OPACITY = 0.1
/** 网点墨色:纯黑配 multiply 混合(亮部显点、暗部自然吃掉),不引入外来色相 */
export const HALFTONE_INK = '#000'

export type HalftoneTileCss = {
  backgroundImage: string
  backgroundSize: string
  backgroundPosition: string
}

/**
 * 半调网点平铺 CSS(纯函数):两层同参 radial-gradient 错位半格叠放,
 * 视觉上即 45° 印刷网栅;dot 边缘留 0.5px 渐晕抗锯齿。
 * 无随机、无时间源,同参恒同串;radius 上限 clamp 到半格防止网点连片。
 */
export function halftoneTileCss(
  spacing: number = HALFTONE_SPACING_PX,
  radius: number = HALFTONE_DOT_RADIUS_PX,
  ink: string = HALFTONE_INK,
): HalftoneTileCss {
  const s = Number.isFinite(spacing) && spacing > 0 ? spacing : HALFTONE_SPACING_PX
  const r = Number.isFinite(radius) && radius > 0 ? Math.min(radius, s / 2) : HALFTONE_DOT_RADIUS_PX
  const dot = `radial-gradient(circle, ${ink} ${r}px, transparent ${r + 0.5}px)`
  return {
    backgroundImage: `${dot}, ${dot}`,
    backgroundSize: `${s}px ${s}px, ${s}px ${s}px`,
    backgroundPosition: `0 0, ${s / 2}px ${s / 2}px`,
  }
}

// ---------- vignette 暗角(确定性纯函数) ----------

/**
 * vignette 径向渐变(纯函数):中心 52% 干净、边缘按 0-1 强度压暗。
 * 输出串与旧 RenderingOverlays 内联式逐字节一致(同输入),保证既有风格渲染不变;
 * 强度非法/越界时截到 [0,1]。
 */
export function vignetteBackground(strength: number): string {
  const v = Number.isFinite(strength) ? Math.min(1, Math.max(0, strength)) : 0
  return `radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,${v}) 100%)`
}

// ---------- 组合质感层组件 ----------

/**
 * 读取 style.rendering 渲染四层质感;grainOverlayOpacity/vignette 为 0、halftone=false、
 * letterbox=false 的层各自整层不挂载(真静止 = 无动画子树,也省合成层)。
 */
export function TextureOverlay({ rendering }: { rendering?: RenderRendering }) {
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  if (!rendering) return null
  const bar = rendering.letterbox ? letterboxBarHeight(width, height) : 0
  return (
    <>
      {rendering.halftone ? (
        <AbsoluteFill
          style={{
            ...halftoneTileCss(),
            backgroundRepeat: 'repeat',
            opacity: HALFTONE_OPACITY,
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          }}
        />
      ) : null}
      {rendering.grainOverlayOpacity > 0 ? (
        <AbsoluteFill
          style={{
            backgroundImage: grainDataUri(grainSeedForFrame(frame)),
            backgroundRepeat: 'repeat',
            opacity: rendering.grainOverlayOpacity,
            pointerEvents: 'none',
          }}
        />
      ) : null}
      {rendering.vignette > 0 ? (
        <AbsoluteFill
          style={{
            background: vignetteBackground(rendering.vignette),
            pointerEvents: 'none',
          }}
        />
      ) : null}
      {bar > 0 ? (
        <>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: bar, background: '#000', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: bar, background: '#000', pointerEvents: 'none' }} />
        </>
      ) : null}
    </>
  )
}
