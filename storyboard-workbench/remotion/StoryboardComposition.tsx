import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, Audio, Easing, Freeze, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { TransitionSeries, linearTiming } from '@remotion/transitions'
import type { TransitionPresentation } from '@remotion/transitions'
import { slide, type SlideDirection } from '@remotion/transitions/slide'
import { wipe, type WipeDirection } from '@remotion/transitions/wipe'
import { clockWipe } from '@remotion/transitions/clock-wipe'
import { MediaLayer } from './media'
import {
  FLASH_OVERLAY_FRAMES,
  FLASH_OVERLAY_OFFSET,
  IMPACT_OVERLAY_FRAMES,
  IMPACT_OVERLAY_OFFSET,
  SOURCES_PAGE_SEC,
  bgmVolumeAt,
  collectSources,
  energyOf,
  maBeatFreezeFrame,
  narrationWindows,
  normalizeScenes,
  normalizeStyle,
  pad2,
  personaOf,
  planAudio,
  planSeams,
  sanitizeBgm,
  sceneFrames,
  sceneStartFrames,
  type RenderBgm,
  type RenderCarryOver,
  type RenderEnergy,
  type RenderMotion,
  type RenderScene,
  type RenderVectorSpeed,
  type SeamPlan,
  type StoryboardProps,
} from './props'
import { FlashLayer, ImpactFlashLayer, defocusDissolve, dipToBlack, directionOf, matchShape, whipPan, zoomThrough } from './transitions'
import { ghostTrail } from './motion-toolkit'
import { tameTsume, type EasingPersona } from './easing'
import { ARollScene, BeatCamera, BeatLayer, BRollScene, HookScene, MediaCaption, scheduleLayerBeats, SourcesPage } from './scenes'
import { TextureOverlay } from './texture-overlay'
import {
  ACCENT,
  INK,
  MEDIA_THEME,
  captionBottomPct,
  themeFor,
  themeFromPalette,
  type SceneTheme,
} from './theme'
import { fontStackOf } from './fonts'

export type { RenderAsset, RenderScene, StoryboardProps } from './props'

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

/**
 * 判定某个场景的展示序号与是否为片头 hook:
 * - 新版 props 带 sequence,序号为 1 即 hook;
 * - 旧版多场景 props(final-render)按渲染顺序推断;
 * - 旧版单场景 props(单镜头预览)不做 hook,保持普通卡片。
 */
function sequenceOf(scene: RenderScene, index: number, total: number): number {
  if (scene.sequence && scene.sequence > 0) return scene.sequence
  return total > 1 ? index + 1 : 0
}

// ---------- 场景内部动画:按 motion.entrance/exit 的 id 前缀族做入退场 ----------

/** 入场位移距离(相对短边比例),按矢量速度档位分级 */
const ENTER_DIST: Record<RenderVectorSpeed, number> = { static: 0, slow: 0.06, medium: 0.1, fast: 0.16 }
/** 退场位移距离,退场比入场走得更远以示加速离开 */
const EXIT_DIST: Record<RenderVectorSpeed, number> = { static: 0, slow: 0.08, medium: 0.13, fast: 0.2 }

/** 入场 id 缺省运动方向:滑入默认向左行进,升起默认向上 */
function defaultEnterAngle(entrance: string): number {
  if (entrance.startsWith('ent-rise')) return 90
  return 180
}

/**
 * 运动外壳:把 motion.entrance/exit 编排为整卡的入退场(interpolate + spring)。
 * 入场压缩在前 0.5s 内完成、退场从「时长-0.5s」才开始,与 hyperframes 的 handle 余量口径一致;
 * 相邻缝是花式转场时对应侧被抑制(转场 presentation 已接管该侧运动)。
 * persona(personaOf 裁决的缓动人格)存在时接管入场进度曲线;缺省沿用旧逻辑:
 * energy=high 时入场进度换 tameTsume 两段式缓动(前 70% 时间蓄力爬到 15%、后 30% 爆发到位),
 * 其余 power3.out——启发式推断的旧数据由此保持逐帧不变。
 * energy=calm 时退场运动被抑制(止め絵:入场完成后保持完全静止,交给 ExitGroup 淡出)。
 * A-roll 或 motion 为空时保持现状。
 */
function MotionShell({
  motion,
  rollType,
  energy,
  persona,
  suppressEntrance,
  suppressExit,
  children,
}: {
  motion?: RenderMotion
  rollType: string
  energy: RenderEnergy
  persona?: EasingPersona
  suppressEntrance: boolean
  suppressExit: boolean
  children: ReactNode
}) {
  const frame = useCurrentFrame()
  const { fps, durationInFrames, width, height } = useVideoConfig()
  if (!motion || rollType === 'a-roll') return <AbsoluteFill>{children}</AbsoluteFill>
  const base = Math.min(width, height)
  const window = Math.max(2, Math.min(Math.round(fps * 0.5), Math.floor(durationInFrames / 3)))
  const high = energy === 'high'
  const calm = energy === 'calm'

  let translateX = 0
  let translateY = 0
  let scale = 1
  let opacity = 1
  let filter: string | undefined
  let clipPath: string | undefined
  // 残影层(shotcraft ghost trail 接线):ent-smear / ext-obake 命中时携带独立的透明度与回退偏移
  let ghost: { opacity: number; blurPx: number; offsetX: number; offsetY: number } | null = null

  const entrance = motion.entrance
  if (entrance && !suppressEntrance) {
    const linear = interpolate(frame, [0, window], [0, 1], CLAMP)
    const eased = interpolate(frame, [0, window], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) })
    const progress = persona ? persona.fn(linear) : high ? tameTsume(linear) : eased
    if (entrance.startsWith('ent-pop')) {
      // 高级档弹性 ζ≈0.78:ζ = damping/(2√(stiffness·mass)) = 17/(2√120) ≈ 0.776,
      // 过冲 e^(−ζπ/√(1−ζ²)) ≈ 2%(felt not seen);原 damping:200 为过阻尼无弹,pop 名不副实,
      // 而 Remotion 默认 damping:10(ζ0.5,过冲 16%)在廉价区,均不可用;人格存在时由人格曲线接管
      const sprung = spring({ frame, fps, config: { damping: 17, stiffness: 120, mass: 1 }, durationInFrames: window })
      scale *= 0.8 + 0.2 * (persona || high ? progress : sprung)
      opacity *= interpolate(frame, [0, Math.max(2, Math.round(window * 0.6))], [0, 1], CLAMP)
    } else if (entrance.startsWith('ent-blur')) {
      filter = `blur(${(1 - progress) * 10}px)`
      opacity *= progress
    } else if (entrance.startsWith('ent-mask') || entrance.startsWith('ent-draw')) {
      clipPath = `inset(0% ${(1 - progress) * 100}% 0% 0%)`
    } else {
      // ent-slide / ent-rise / ent-smear 及未知 id:位移 + 淡入;矢量存在时从矢量反方向入画、按矢量方向运动
      const angle = motion.entranceVector?.angle ?? defaultEnterAngle(entrance)
      const dir = directionOf(angle)
      const smear = entrance.startsWith('ent-smear')
      // smear 缺省快挡矢量:残影只有在速度足够时才读作「拖出的形」而不是重影
      const dist = base * ENTER_DIST[motion.entranceVector?.speed ?? (smear ? 'fast' : 'medium')]
      translateX += -dir.x * dist * (1 - progress)
      translateY += -dir.y * dist * (1 - progress)
      opacity *= progress
      if (smear) {
        const trail = ghostTrail(progress)
        // 残影向来路(矢量反方向)回退全程行程的 lagRatio,行程窗外整层不挂载
        if (trail.visible) ghost = { opacity: trail.opacity, blurPx: trail.blurPx, offsetX: dir.x * dist * trail.lagRatio * -1, offsetY: dir.y * dist * trail.lagRatio * -1 }
      }
    }
  }

  const exit = motion.exit
  if (exit && !suppressExit && !calm) {
    const progress = interpolate(frame, [durationInFrames - window, durationInFrames], [0, 1], {
      ...CLAMP,
      easing: Easing.in(Easing.quad),
    })
    if (exit.startsWith('ext-shrink')) {
      scale *= 1 - 0.1 * progress
      opacity *= 1 - progress
    } else if (exit.startsWith('ext-mask')) {
      clipPath = `inset(0% ${progress * 100}% 0% 0%)`
      translateY += -14 * progress
      opacity *= 1 - progress
    } else {
      // ext-slide / ext-obake 及未知 id:加速位移出画;矢量存在时按 angle/speed 执行
      const angle = motion.exitVector?.angle ?? 180
      const dir = directionOf(angle)
      const obake = exit.startsWith('ext-obake')
      const dist = base * EXIT_DIST[motion.exitVector?.speed ?? (obake ? 'fast' : 'medium')]
      translateX += dir.x * dist * progress
      translateY += dir.y * dist * progress
      opacity *= 1 - progress
      if (obake && progress > 0) {
        // お化け退场:残影在身后(行进反方向)拖尾消散,消散节奏与入场残影同参数组
        const trail = ghostTrail(progress)
        if (trail.visible) ghost = { opacity: trail.opacity, blurPx: trail.blurPx, offsetX: -dir.x * dist * trail.lagRatio, offsetY: -dir.y * dist * trail.lagRatio }
      }
    }
  }

  const style: CSSProperties = {
    opacity,
    transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
    filter,
    clipPath,
  }
  const body = <AbsoluteFill style={style}>{children}</AbsoluteFill>
  if (!ghost) return body
  // 残影层与本体平级(不嵌套):透明度是绝对值 0.25·(1−p),不吃本体 opacity;内容复制本体,模糊 6px
  return (
    <AbsoluteFill>
      <AbsoluteFill
        aria-hidden
        style={{
          opacity: ghost.opacity,
          transform: `translate(${translateX + ghost.offsetX}px, ${translateY + ghost.offsetY}px) scale(${scale})`,
          filter: `blur(${ghost.blurPx}px)`,
          clipPath,
        }}
      >
        {children}
      </AbsoluteFill>
      {body}
    </AbsoluteFill>
  )
}

// ---------- 场景块 ----------

function SceneBlock({
  scene,
  index,
  total,
  vmin,
  styleTheme,
  accent,
  captionBottom,
  suppressEntrance,
  suppressExit,
}: {
  scene: RenderScene
  index: number
  total: number
  vmin: number
  styleTheme?: SceneTheme
  accent?: string
  /** 字幕底边距(占画高 %),letterbox 开启时由组合端抬升;缺省 12.5% 与旧版一致 */
  captionBottom?: number
  suppressEntrance: boolean
  suppressExit: boolean
}) {
  const { fps } = useVideoConfig()
  const baseTheme = styleTheme ?? themeFor(index)
  const theme: SceneTheme = accent ? { ...baseTheme, accent } : baseTheme
  const sequence = sequenceOf(scene, index, total)
  const displaySequence = sequence > 0 ? sequence : index + 1
  const isHook = sequence === 1
  const energy = energyOf(scene)
  const persona = personaOf(scene)
  // hook 卡不消费 beats 分层(保留自身编排),其余场景有 beats 时进入节拍驱动模式
  const beatsDriven = !isHook && Boolean(scene.beats && scene.beats.length > 0)
  let inner: ReactNode
  if (scene.asset || scene.background) {
    const mediaTheme: SceneTheme = { ...MEDIA_THEME, accent: theme.accent, displayFont: theme.displayFont }
    inner = (
      <AbsoluteFill style={{ background: INK }}>
        {/* 背景板(两层素材模型):垫底完全静置(分层入场动画不随镜头重放)——前景素材/节拍动画都发生在它之上 */}
        {scene.background && (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }} aria-hidden>
            <Img src={scene.background.src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        {scene.asset && (
          <BeatLayer
            // scheduleLayerBeats:同帧多层触发时素材主层按层级错峰 2-5 帧(撞拍类豁免)
            beats={beatsDriven ? scheduleLayerBeats(scene.beats, 'main', fps) : []}
            defaults={{ delay: 0, distance: vmin * 4, mode: 'none' }}
            fill
          >
            <MediaLayer asset={scene.asset} seed={displaySequence} still={energy === 'calm'} />
          </BeatLayer>
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(16,20,23,0.5) 0%, rgba(16,20,23,0) 16%, rgba(16,20,23,0) 52%, rgba(16,20,23,0.74) 100%)',
          }}
        />
        {isHook ? (
          <HookScene scene={scene} theme={mediaTheme} vmin={vmin} sequence={displaySequence} overMedia />
        ) : (
          <MediaCaption scene={scene} vmin={vmin} accent={theme.accent} bottomPct={captionBottom} />
        )}
      </AbsoluteFill>
    )
  } else {
    inner = (
      <AbsoluteFill style={{ background: theme.bg }}>
        {isHook ? (
          <HookScene scene={scene} theme={theme} vmin={vmin} sequence={displaySequence} overMedia={false} />
        ) : scene.rollType === 'a-roll' ? (
          <ARollScene scene={scene} theme={theme} vmin={vmin} sequence={displaySequence} />
        ) : (
          <BRollScene scene={scene} theme={theme} vmin={vmin} sequence={displaySequence} />
        )}
      </AbsoluteFill>
    )
  }
  const shell = (
    <MotionShell
      motion={scene.motion}
      rollType={scene.rollType}
      energy={energy}
      persona={persona}
      // 有 beats 时元素分层自带入场,抑制整卡 entrance 避免双重入场;退场保留
      suppressEntrance={suppressEntrance || beatsDriven}
      suppressExit={suppressExit}
    >
      <BeatCamera beats={beatsDriven ? scene.beats : undefined}>{inner}</BeatCamera>
    </MotionShell>
  )
  // 色彩脚本调色档:套在场景最外层(MotionShell 之外),转场重叠期两景各带各的档位,
  // 恒等档(undefined)零成本直通——与「无 colorScript 行为与现状一致」的降级语义同源
  return scene.colorGrade ? <AbsoluteFill style={{ filter: scene.colorGrade }}>{shell}</AbsoluteFill> : shell
}

// ---------- 接缝 presentation 选择 ----------

/** 矢量角度 → 官方 slide/wipe 的四向:方向语义 = 前镜内容的退场行进方向 */
function slideDirectionOf(angle: number | undefined): SlideDirection {
  if (angle === undefined) return 'from-right'
  const dir = directionOf(angle)
  if (Math.abs(dir.x) >= Math.abs(dir.y)) return dir.x > 0 ? 'from-left' : 'from-right'
  return dir.y > 0 ? 'from-top' : 'from-bottom'
}

function wipeDirectionOf(angle: number | undefined): WipeDirection {
  if (angle === undefined) return 'from-right'
  const dir = directionOf(angle)
  if (Math.abs(dir.x) >= Math.abs(dir.y)) return dir.x > 0 ? 'from-left' : 'from-right'
  return dir.y > 0 ? 'from-top' : 'from-bottom'
}

type AnyPresentation = TransitionPresentation<Record<string, unknown>>

function presentationFor(plan: SeamPlan, width: number, height: number): AnyPresentation {
  if (plan.kind === 'slide') return slide({ direction: slideDirectionOf(plan.exitAngle) }) as unknown as AnyPresentation
  if (plan.kind === 'wipe') return wipe({ direction: wipeDirectionOf(plan.exitAngle) }) as unknown as AnyPresentation
  if (plan.kind === 'clock-wipe') return clockWipe({ width, height }) as unknown as AnyPresentation
  if (plan.kind === 'defocus') return defocusDissolve() as unknown as AnyPresentation
  if (plan.kind === 'zoom') return zoomThrough({ zoomRatio: plan.zoomRatio }) as unknown as AnyPresentation
  if (plan.kind === 'match-shape') return matchShape({ shape: plan.maskShape }) as unknown as AnyPresentation
  if (plan.kind === 'dip-black') return dipToBlack() as unknown as AnyPresentation
  return whipPan({ angle: plan.exitAngle ?? 180 }) as unknown as AnyPresentation
}

function timingFor(plan: SeamPlan) {
  if (plan.kind === 'defocus') return linearTiming({ durationInFrames: plan.overlapFrames })
  if (plan.kind === 'whip') {
    return linearTiming({ durationInFrames: plan.overlapFrames, easing: Easing.inOut(Easing.quad) })
  }
  if (plan.kind === 'match-shape') {
    // 形状承接吃タメツメ:遮罩先缓慢顶出(蓄),过半后瞬间张满(爆)
    return linearTiming({ durationInFrames: plan.overlapFrames, easing: (t) => tameTsume(t, 0.55) })
  }
  if (plan.kind === 'dip-black') {
    // 压黑三段式(压黑 40%/黑场 20%/显影 40%)的缓动内嵌在 presentation 的相位函数里,
    // timing 必须走纯线性,否则黑场平台的时间占比会被外层缓动挤压
    return linearTiming({ durationInFrames: plan.overlapFrames })
  }
  return linearTiming({ durationInFrames: plan.overlapFrames, easing: Easing.inOut(Easing.cubic) })
}

// ---------- carryOver 接力层 ----------

/**
 * 跨镜存活元素的占位图形卡片:转场期在顶层用 element 文本做接力。
 * TODO: 精确起止 rect 需要布局系统提供前后两镜元素坐标,当前按「前镜右下 1/3 → 后镜左上」约定插值。
 */
function CarryCard({
  carry,
  overlapFrames,
  vmin,
  accent,
}: {
  carry: RenderCarryOver
  overlapFrames: number
  vmin: number
  accent: string
}) {
  const frame = useCurrentFrame()
  const progress = interpolate(frame, [0, Math.max(1, overlapFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  })
  const left = interpolate(progress, [0, 1], [62, 8])
  const top = interpolate(progress, [0, 1], [58, 12])
  const scale =
    carry.transform === 'scale-down'
      ? interpolate(progress, [0, 1], [1, 0.62])
      : carry.transform === 'scale-up'
        ? interpolate(progress, [0, 1], [0.75, 1.2])
        : 1
  const borderRadius = carry.transform === 'morph' ? vmin * (0.8 + progress * 6) : vmin * 0.8
  return (
    <div
      style={{
        position: 'absolute',
        left: `${left}%`,
        top: `${top}%`,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        display: 'flex',
        alignItems: 'center',
        gap: vmin * 1.2,
        padding: `${vmin * 1.5}px ${vmin * 2.2}px`,
        background: 'rgba(20,24,27,0.88)',
        border: `${Math.max(2, vmin * 0.3)}px solid ${accent}`,
        borderRadius,
        color: '#f4f8f9',
        fontSize: vmin * 2.6,
        fontWeight: 700,
        maxWidth: '40%',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}
    >
      <span style={{ width: vmin * 1.1, height: vmin * 1.1, borderRadius: '50%', background: accent, flexShrink: 0 }} />
      {carry.element}
    </div>
  )
}

// ---------- 全局包装:顶部进度条 + 项目标题角标 + 镜头序号角标 ----------

function Chrome({
  title,
  scenes,
  vmin,
  accent,
  starts,
  bodyEndFrame,
  hasSources,
  styleTheme,
}: {
  title: string
  scenes: RenderScene[]
  vmin: number
  accent: string
  starts: number[]
  bodyEndFrame: number
  hasSources: boolean
  styleTheme?: SceneTheme
}) {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  // 接缝会让后续场景整体前移,活动场景 = 起始帧 ≤ 当前帧的最后一个场景
  let activeIndex = 0
  for (let index = 0; index < starts.length; index += 1) {
    if (frame >= starts[index]) activeIndex = index
  }
  const onSourcesPage = hasSources && frame >= bodyEndFrame
  const scene = onSourcesPage ? undefined : scenes[activeIndex]
  const dark = onSourcesPage
    ? true
    : scene?.asset
      ? true
      : (styleTheme ?? themeFor(activeIndex)).dark
  const color = dark ? 'rgba(244,248,249,0.82)' : 'rgba(21,27,30,0.72)'
  const shadow = dark ? '0 1px 8px rgba(10,14,16,0.5)' : undefined
  const progress = durationInFrames > 1 ? Math.min(1, (frame + 1) / durationInFrames) : 1
  const sequence = scene ? sequenceOf(scene, activeIndex, scenes.length) || activeIndex + 1 : 0
  // 单镜头预览时总数未知,只标注镜头序号;成片模式显示 NN / MM
  const badge = onSourcesPage
    ? '参考来源'
    : scenes.length === 1
      ? `第 ${pad2(sequence)} 镜`
      : `${pad2(sequence)} / ${pad2(scenes.length)}`
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: Math.max(3, vmin * 0.5), background: dark ? 'rgba(244,248,249,0.14)' : 'rgba(21,27,30,0.12)' }}>
        <div style={{ width: `${progress * 100}%`, height: '100%', background: accent }} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: vmin * 2.4,
          left: '4.5%',
          right: '4.5%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: vmin * 2,
        }}
      >
        <div
          style={{
            fontSize: vmin * 2,
            fontWeight: 700,
            letterSpacing: vmin * 0.18,
            color,
            textShadow: shadow,
            maxWidth: '62%',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: vmin * 2,
            fontWeight: 700,
            letterSpacing: vmin * 0.2,
            color,
            textShadow: shadow,
            fontVariantNumeric: 'tabular-nums',
            flexShrink: 0,
          }}
        >
          {badge}
        </div>
      </div>
    </div>
  )
}

// ---------- 组合入口 ----------

/** 音频地址解析:static: 前缀走 Remotion 公共目录,其余(data URL 等)原样使用 */
function resolveAudioSrc(src: string): string {
  if (src.startsWith('static:')) return staticFile(src.slice('static:'.length))
  return src
}

/**
 * style.rendering.cssVars → 根节点 CSS 自定义属性(纯函数):
 * 只放行 -- 前缀的自定义属性键,防止风格数据覆盖根节点布局属性(background 等);
 * 变量沿层叠继承进全部子树,风格作者可在字体名等处以 var() 引用。旧 props 无 cssVars 时返回空对象。
 */
export function rootCssVars(cssVars: Record<string, string> | undefined): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [key, value] of Object.entries(cssVars ?? {})) {
    if (key.startsWith('--')) vars[key] = value
  }
  return vars
}

/**
 * BGM 循环铺底 + 旁白 ducking:音量按合成时间轴逐帧取 bgmVolumeAt(旁白窗口内压到
 * dbToGain(duckDb),150ms 渐变沿)。frame 必须在 <Audio loop> 之外取——loop 内部的
 * 帧号按迭代重置,会让 ducking 窗口错位;这里以数字音量逐帧下发,渲染端按帧采集。
 */
function BgmTrack({ bgm, windows }: { bgm: RenderBgm; windows: Array<{ from: number; to: number }> }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const volume = bgmVolumeAt(frame, windows, fps, bgm)
  return <Audio loop src={resolveAudioSrc(bgm.src)} volume={volume} />
}

export function StoryboardComposition(props: StoryboardProps) {
  const { fps, width, height } = useVideoConfig()
  const scenes = normalizeScenes(props.scenes, { fps })
  const style = normalizeStyle(props.style)
  const sources = collectSources(scenes)
  const vmin = Math.min(width, height) / 100
  const plans = planSeams(scenes, fps)
  const starts = sceneStartFrames(scenes, fps)
  const bodyEndFrame = starts[starts.length - 1] + sceneFrames(scenes[scenes.length - 1].durationSec, fps)

  const accent = style?.palette?.accent[0] || props.accent || ACCENT
  const displayFont = style?.fonts?.display ? fontStackOf(style.fonts.display) : undefined
  const styleTheme = style?.palette
    ? themeFromPalette(style.palette, { accent, displayFont })
    : undefined
  const rootBackground = style?.palette?.bg ?? INK
  const rootFont = fontStackOf(style?.fonts?.body)
  // letterbox 开启时字幕安全区抬升到黑边之上;关闭时恒为基准 12.5%(旧渲染不变)
  const captionBottom = captionBottomPct(width, height, style?.rendering?.letterbox === true)

  // 有花式缝时前后镜由转场 presentation 接管对应侧运动,抑制场景自带入退场避免叠加;
  // ma-beat 間拍缝同样抑制退场(冻结帧必须是落定姿态,不能带着退场位移)
  const seriesChildren: ReactNode[] = []
  scenes.forEach((scene, index) => {
    const inbound = index > 0 ? plans[index - 1] : undefined
    const outbound = index < plans.length ? plans[index] : undefined
    const frames = sceneFrames(scene.durationSec, fps)
    const freezeAt =
      outbound && outbound.kind === 'ma-beat' && outbound.holdFrames > 0
        ? maBeatFreezeFrame(frames, outbound.holdFrames)
        : undefined
    const block = (
      <SceneBlock
        scene={scene}
        index={index}
        total={scenes.length}
        vmin={vmin}
        styleTheme={styleTheme}
        accent={accent}
        captionBottom={captionBottom}
        suppressEntrance={Boolean(inbound && inbound.overlapFrames > 0)}
        suppressExit={Boolean(outbound && (outbound.overlapFrames > 0 || outbound.kind === 'ma-beat'))}
      />
    )
    seriesChildren.push(
      <TransitionSeries.Sequence key={`scene-${index}`} durationInFrames={frames}>
        {freezeAt === undefined ? (
          block
        ) : (
          // 間拍停帧:末尾 holdFrames 冻结在落定帧上(画面全停、音轨照走),随后硬切
          <Freeze frame={freezeAt} active={(f) => f >= freezeAt}>
            {block}
          </Freeze>
        )}
      </TransitionSeries.Sequence>,
    )
    if (outbound) {
      if (outbound.overlapFrames > 0) {
        seriesChildren.push(
          <TransitionSeries.Transition
            key={`seam-${index}`}
            timing={timingFor(outbound)}
            presentation={presentationFor(outbound, width, height)}
          />,
        )
      } else if (outbound.kind === 'flash') {
        // 闪切走 Overlay:白帧骑在切点上,不吃时间轴
        seriesChildren.push(
          <TransitionSeries.Overlay
            key={`seam-${index}`}
            durationInFrames={FLASH_OVERLAY_FRAMES}
            offset={FLASH_OVERLAY_OFFSET}
          >
            <FlashLayer />
          </TransitionSeries.Overlay>,
        )
      } else if (outbound.kind === 'impact') {
        // 冲击帧:切点 1 帧白闪 + 2-3 帧指数衰减,同样不吃时间轴
        seriesChildren.push(
          <TransitionSeries.Overlay
            key={`seam-${index}`}
            durationInFrames={IMPACT_OVERLAY_FRAMES}
            offset={IMPACT_OVERLAY_OFFSET}
          >
            <ImpactFlashLayer />
          </TransitionSeries.Overlay>,
        )
      }
    }
  })
  if (sources.length > 0) {
    seriesChildren.push(
      <TransitionSeries.Sequence key="sources" durationInFrames={Math.max(1, Math.round(SOURCES_PAGE_SEC * fps))}>
        <SourcesPage sources={sources} vmin={vmin} accent={accent} />
      </TransitionSeries.Sequence>,
    )
  }

  // 配音音轨:每景 <Audio> 从场景起点播放;J/L 声桥由 planAudio 折算为窗口偏移(画面不动)
  const audioPlans = planAudio(scenes, fps)
  const audioLayers: ReactNode[] = []
  scenes.forEach((scene, index) => {
    const plan = audioPlans[index]
    if (!plan || !scene.narrationSrc) return
    audioLayers.push(
      <Sequence key={`narration-${index}`} from={plan.from} durationInFrames={plan.durationInFrames} layout="none">
        <Audio src={resolveAudioSrc(scene.narrationSrc)} />
      </Sequence>,
    )
  })

  // BGM 循环铺底:旁白窗口(planAudio 并集)内自动 duck,无 bgm 时与现状一致
  const bgm = sanitizeBgm(props.bgm)
  const duckWindows = bgm ? narrationWindows(scenes, fps) : []

  // carryOver 接力层:前后两镜都无素材且缝有重叠窗口时,顶层渲染占位接力卡
  const carryLayers: ReactNode[] = []
  plans.forEach((plan, index) => {
    if (plan.overlapFrames < 6 || plan.carryOver.length === 0) return
    if (scenes[index].asset || scenes[index + 1].asset) return
    carryLayers.push(
      <Sequence
        key={`carry-${index}`}
        from={starts[index + 1]}
        durationInFrames={plan.overlapFrames}
        layout="absolute-fill"
      >
        <CarryCard carry={plan.carryOver[0]} overlapFrames={plan.overlapFrames} vmin={vmin} accent={accent} />
      </Sequence>,
    )
  })

  return (
    <AbsoluteFill
      style={{
        background: rootBackground,
        fontFamily: rootFont,
        WebkitFontSmoothing: 'antialiased',
        // 风格 cssVars 注入根节点(仅 -- 前缀),沿层叠继承供全子树 var() 引用
        ...rootCssVars(style?.rendering?.cssVars),
      }}
    >
      <TransitionSeries>{seriesChildren}</TransitionSeries>
      {audioLayers}
      {bgm ? <BgmTrack bgm={bgm} windows={duckWindows} /> : null}
      {carryLayers}
      {/* 质感后处理层(halftone/颗粒/vignette/letterbox)读取 style.rendering */}
      <TextureOverlay rendering={style?.rendering} />
      <Chrome
        title={props.title || '分镜台'}
        scenes={scenes}
        vmin={vmin}
        accent={accent}
        starts={starts}
        bodyEndFrame={bodyEndFrame}
        hasSources={sources.length > 0}
        styleTheme={styleTheme}
      />
    </AbsoluteFill>
  )
}
