'use client'

/**
 * 单镜「真渲染」实时预览对话框：@remotion/player 直接挂载成片同一个 StoryboardComposition，
 * props 经 lib/render-props 与 worker 渲染同一条构建通路（预览即所渲），改节拍/文案/时长即时可见，
 * 不必等 worker 渲出 mp4。与 BeatPreview（CSS 近似预演）互补：这里是逐帧真渲染。
 */

import { Component, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { Player } from '@remotion/player'
import type { Project, ProjectStyleMeta, Shot } from '@/lib/contracts'
import {
  buildShotPreviewScene,
  colorGradeForShot,
  compositionDimensions,
  previewAssetProp,
  previewNarrationSrc,
  styleRenderProp,
} from '@/lib/render-props'
import { FPS, normalizeScenes, totalFrames, type StoryboardProps } from '@/remotion/props'
import { Dialog } from '@/components/ui/Dialog'

/**
 * 惰性加载渲染组合：对话框首次打开才拉取组合 chunk（含全套场景/转场代码），不进编辑器首屏包。
 * 必须定义在模块顶层——每次渲染新建函数会让 Player 反复重挂组件。
 */
const lazyStoryboardComposition = () =>
  import('@/remotion/StoryboardComposition').then((module) => ({ default: module.StoryboardComposition }))

// ---------- 错误边界：渲染组合抛错只降级为错误卡片，绝不炸掉编辑器 ----------

type BoundaryState = { error: Error | null }

class PreviewErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error }
  }

  render() {
    if (this.state.error) return <PreviewErrorCard message={this.state.error.message} />
    return this.props.children
  }
}

function PreviewErrorCard({ message }: { message: string }) {
  return (
    <div
      role="alert"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        minHeight: 220,
        padding: 20,
        borderRadius: 6,
        background: 'rgba(196,61,61,.06)',
        border: '1px dashed rgba(196,61,61,.4)',
        color: 'var(--danger, #c43d3d)',
        textAlign: 'center',
      }}
    >
      <strong style={{ fontSize: 13 }}>预览渲染出错</strong>
      <span style={{ fontSize: 12, opacity: 0.85, wordBreak: 'break-all', maxWidth: 560 }}>{message}</span>
      <span style={{ fontSize: 11, color: 'var(--muted, #6d777d)' }}>
        编辑器不受影响；请检查该镜头的素材/配音/节拍数据后重开预览。
      </span>
    </div>
  )
}

// ---------- 预览主体 ----------

const FOOT_NOTE_STYLE: CSSProperties = { margin: 0, fontSize: 11, lineHeight: 1.6, color: 'var(--muted, #6d777d)' }

function PreviewBody({ project, shot, shotIndex }: { project: Project; shot: Shot; shotIndex: number }) {
  // undefined = 风格快照请求中；null = 项目无风格（与 worker 的 styleMeta ?? undefined 同口径降级）
  const [styleMeta, setStyleMeta] = useState<ProjectStyleMeta | null | undefined>(undefined)
  const [styleFailed, setStyleFailed] = useState(false)
  const [loop, setLoop] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch(`/api/projects/${project.id}/style-meta`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`))))
      .then((body: { data: ProjectStyleMeta | null }) => {
        if (!cancelled) setStyleMeta(body.data ?? null)
      })
      .catch(() => {
        // 读不到风格快照时按无风格预览（渲染端遇到同样情况也是缺省主题），并亮出近似提示
        if (!cancelled) {
          setStyleMeta(null)
          setStyleFailed(true)
        }
      })
    return () => {
      cancelled = true
    }
  }, [project.id])

  // 与 worker 单镜头渲染分支完全同参的 scene 快照（skipRemotionGenerated / 无 sources / 无 BGM / 同位置调色档）
  const scenes = useMemo(
    () => [
      buildShotPreviewScene(
        project.id,
        shot,
        shotIndex >= 0 ? colorGradeForShot(project.colorScript, shotIndex, project.shots.length) : undefined,
        project.backgrounds,
      ),
    ],
    [project.id, project.colorScript, project.shots.length, shot, shotIndex],
  )
  // 时长口径与 Root.tsx 的 calculateMetadata 完全一致：totalFrames 统一处理配音覆盖与接缝
  const durationInFrames = useMemo(() => totalFrames(scenes, FPS), [scenes])
  const { width, height } = compositionDimensions(project.aspectRatio)

  // Player 的 inputProps 与 worker 写入 props.json 的文档同构（title/aspectRatio/scenes/style）。
  // scenes 为归一化前快照，组合端 normalizeScenes 兜底——与渲染器读 props.json 的路径一致；
  // 契约类型与渲染类型仅在可选性上有差（如 seam.intent），故经 unknown 断言交给组合端归一化。
  const inputProps = useMemo(
    () =>
      ({
        title: project.title,
        aspectRatio: project.aspectRatio,
        scenes,
        style: styleRenderProp(styleMeta ?? undefined),
      }) as unknown as StoryboardProps,
    [project.title, project.aspectRatio, scenes, styleMeta],
  )

  // 预跑归一化收集告警（与 worker 渲染前的告警同源），例如配音时长覆盖 durationSec
  const warnings = useMemo(() => {
    const list: string[] = []
    normalizeScenes(scenes, { warnings: list })
    return list
  }, [scenes])

  // 预览与成片的已知差异：非空时显示「预览近似」角标（详情见 docs/research 报告差异清单）
  const approximations = useMemo(() => {
    const reasons: string[] = []
    const asset = previewAssetProp(project.id, shot, { skipRemotionGenerated: true })
    if (asset?.kind === 'video') reasons.push('视频素材：预览用浏览器 <Video> 播放，成片由 OffthreadVideo 逐帧抽取，帧对齐可能有细微差异')
    if (previewNarrationSrc(project.id, shot)) reasons.push('配音音量：成片经 loudnorm 响度归一（-14 LUFS），预览为原始响度')
    if (styleFailed) reasons.push('风格快照读取失败，本次预览未应用项目风格')
    return reasons
  }, [project.id, shot, styleFailed])

  const portrait = height >= width
  const playerStyle: CSSProperties = portrait
    ? { height: 'min(58vh, 640px)', maxWidth: '100%' }
    : { width: '100%', maxHeight: '58vh' }

  return (
    <div style={{ padding: '14px 22px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          background: '#14181b',
          borderRadius: 6,
          overflow: 'hidden',
          minHeight: 240,
        }}
      >
        {styleMeta === undefined ? (
          <div
            style={{
              display: 'grid',
              placeItems: 'center',
              minHeight: 240,
              color: 'rgba(244,248,249,.6)',
              fontSize: 12,
            }}
          >
            正在读取项目风格快照…
          </div>
        ) : (
          <PreviewErrorBoundary>
            <Player
              lazyComponent={lazyStoryboardComposition}
              inputProps={inputProps}
              durationInFrames={durationInFrames}
              fps={FPS}
              compositionWidth={width}
              compositionHeight={height}
              style={playerStyle}
              controls
              loop={loop}
              autoPlay
              doubleClickToFullscreen
              acknowledgeRemotionLicense
              renderLoading={() => (
                <div style={{ display: 'grid', placeItems: 'center', width: '100%', height: '100%', color: 'rgba(244,248,249,.6)', fontSize: 12 }}>
                  正在加载渲染组件…
                </div>
              )}
              errorFallback={({ error }) => <PreviewErrorCard message={error.message} />}
            />
          </PreviewErrorBoundary>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, color: 'var(--muted, #6d777d)', fontVariantNumeric: 'tabular-nums' }}>
          第 {String(shotIndex + 1).padStart(2, '0')} 镜 · {(durationInFrames / FPS).toFixed(1)}s · {durationInFrames} 帧 · {width}×{height}
        </span>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--muted, #6d777d)', cursor: 'pointer' }}>
          <input type="checkbox" checked={loop} onChange={(event) => setLoop(event.target.checked)} />
          循环播放
        </label>
        <span style={{ flex: 1 }} />
        {approximations.length > 0 && (
          <span
            title={approximations.join('\n')}
            style={{
              fontSize: 11,
              fontWeight: 620,
              padding: '2px 9px',
              borderRadius: 999,
              background: 'rgba(196,123,31,.1)',
              border: '1px solid rgba(196,123,31,.4)',
              color: 'var(--warning, #a06a14)',
              cursor: 'help',
            }}
          >
            预览近似 {approximations.length}
          </span>
        )}
      </div>
      <p style={FOOT_NOTE_STYLE}>
        真渲染预览：与成片同一渲染组件、同一 props 构建通路（与「单镜头渲染」任务同参：不含 BGM 与片尾来源页）。
        修改台词/时长/节拍后重开即为最新状态。
      </p>
      {warnings.length > 0 && (
        <p style={{ ...FOOT_NOTE_STYLE, color: 'var(--warning, #a06a14)' }}>{warnings.join('；')}</p>
      )}
    </div>
  )
}

// ---------- 对话框外壳 ----------

export function ShotPlayerPreview({
  project,
  shot,
  open,
  onClose,
}: {
  project: Project
  shot: Shot | null
  open: boolean
  onClose: () => void
}) {
  if (!shot || !open) return null
  const shotIndex = project.shots.findIndex((item) => item.id === shot.id)
  return (
    <Dialog open={open} title={`镜头 ${String((shotIndex === -1 ? 0 : shotIndex) + 1).padStart(2, '0')} · 实时预览（真渲染）`} onClose={onClose} wide>
      {/* key 按镜头重置错误边界与循环开关，切换镜头时 Player 干净重挂 */}
      <PreviewBody key={shot.id} project={project} shot={shot} shotIndex={shotIndex === -1 ? 0 : shotIndex} />
    </Dialog>
  )
}
