import { Img, Loop, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import type { RenderAsset } from './props'
import { SvgSceneLayer } from './svg-layer'

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

/** Ken Burns 缓慢推拉:方向与推/拉由镜头序号决定,完全确定性;still=止め絵锁定起始构图 */
export function KenBurnsImage({ src, seed, still }: { src: string; seed: number; still?: boolean }) {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const drift = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP)
  const progress = still ? 0 : drift
  const zoomIn = seed % 2 === 1
  const directions: Array<[number, number]> = [
    [-1, -0.5],
    [1, -0.6],
    [-0.7, 0.8],
    [0.9, 0.6],
  ]
  const [dirX, dirY] = directions[Math.abs(seed) % directions.length]
  const scale = zoomIn ? 1.06 + 0.09 * progress : 1.15 - 0.09 * progress
  const translateX = dirX * 1.1 * progress
  const translateY = dirY * 0.9 * progress
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <Img
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
        }}
      />
    </div>
  )
}

function resolveVideoSrc(src: string): string {
  // 保留 static: 前缀作为公共目录降级通道;默认走 file:// 绝对地址
  if (src.startsWith('static:')) return staticFile(src.slice('static:'.length))
  return src
}

/** 视频素材:按镜头时长裁剪;已知素材时长且短于镜头时循环补满 */
export function SceneVideo({ asset }: { asset: RenderAsset }) {
  const { fps, durationInFrames } = useVideoConfig()
  const src = resolveVideoSrc(asset.src)
  const style = { width: '100%', height: '100%', objectFit: 'cover' } as const
  const assetFrames =
    asset.durationSec && asset.durationSec > 0 ? Math.max(1, Math.floor(asset.durationSec * fps)) : null
  if (assetFrames && assetFrames < durationInFrames) {
    return (
      <Loop durationInFrames={assetFrames}>
        <OffthreadVideo src={src} style={style} />
      </Loop>
    )
  }
  return <OffthreadVideo src={src} style={style} />
}

/** 素材统一入口:图片走 Ken Burns(still 时静止),SVG 走内联分层动画,视频走 OffthreadVideo */
export function MediaLayer({ asset, seed, still }: { asset: RenderAsset; seed: number; still?: boolean }) {
  if (asset.kind === 'svg') return <SvgSceneLayer src={asset.src} seed={seed} still={still} />
  if (asset.kind === 'image') return <KenBurnsImage src={asset.src} seed={seed} still={still} />
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <SceneVideo asset={asset} />
    </div>
  )
}
