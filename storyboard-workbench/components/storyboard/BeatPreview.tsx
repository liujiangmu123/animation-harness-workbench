'use client'

import { useEffect, useMemo, useState } from 'react'
import { Play, Square } from 'lucide-react'
import type { BeatEvent, ShotNarration } from '@/lib/contracts'
import { Button } from '@/components/ui/Button'
import '@/app/styles/narration-beats.css'

// ---------- 时序引擎（纯函数，可单测；语义与 remotion/scenes.tsx 渲染端对齐，见各注释） ----------

export type BeatLayerRole = 'title' | 'main' | 'note'

export type LayerPose = {
  visible: boolean
  scale: number
  opacity: number
  translateY: number
}

/** enter 缓入窗口：渲染端 BEAT_ENTER_SEC=0.32（snappy 区间 240-400ms 取 320ms）同参 */
export const PREVIEW_ENTER_MS = 320
/** exit 缓出窗口：渲染端 BEAT_EXIT_SEC=0.24（退:入 ≈ 0.75，退场者不再需要注意力） */
export const PREVIEW_EXIT_MS = 240
/** 撞拍脉冲半宽：预览简化为 atMs 前后各 300ms 对称包络（渲染端为 attack 100ms/decay 280ms，峰值同样钉在 atMs） */
export const PREVIEW_PULSE_HALF_MS = 300
/** 脉冲峰值幅度：scale 1.06，与渲染端 emphasize 撞拍一致 */
export const PREVIEW_PULSE_SCALE = 0.06
/** draw 浮现窗口：渲染端 DRAW_SWEEP_MS=700 的 clip-path 扫入，预览简化为同窗淡入 */
export const PREVIEW_DRAW_MS = 700
/** 入场/退场竖向位移（px，迷你舞台尺度） */
export const PREVIEW_RISE_PX = 10

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const easeOutCubic = (t: number) => 1 - (1 - clamp01(t)) ** 3
const easeInQuad = (t: number) => clamp01(t) ** 2

// 与 remotion/scenes.tsx 的 beatLayerRole 正则语义逐字对齐；预览器不 import remotion 模块，
// 避免把 Remotion 运行时拖进对话框 bundle（两端映射若调整需同步维护）。
const TITLE_TARGET = /标题|题目|口号|title|heading|headline/i
const NOTE_TARGET = /标注|注释|注解|说明|备注|脚注|字幕|台词|caption|annotation|subtitle|label/i

/** 把 beat.target（自由文本元素名）映射到预览三层：标题类 → title，标注/字幕类 → note，其余 → main */
export function beatLayerRole(target: string): BeatLayerRole {
  if (TITLE_TARGET.test(target)) return 'title'
  if (NOTE_TARGET.test(target)) return 'note'
  return 'main'
}

/**
 * 时序引擎：给定节拍表与层角色，算出 tMs 时刻该层位姿。
 * 时序语义与渲染端 useBeatLayerStyle（remotion/scenes.tsx）一致，参数做预览级简化：
 * - enter：atMs 前隐藏，atMs 起 320ms 缓入（easeOutCubic 前载减速：上移淡入）；
 * - emphasize：scale 峰值 1.06 恰落 atMs，前后 300ms 包络（渲染端 attack 100/decay 280 攻短衰长）；
 * - exit：atMs 起 240ms 加速缓出（轻微上移），之后保持隐藏；
 * - count/swap：简化为同款撞拍脉冲（渲染端分别是数字滚动 / 三型换件）；
 * - draw：简化为 atMs 起 700ms 浮现（渲染端为 clip-path 扫入），atMs 前隐藏；
 * - camera 属全景层，不参与元素分层（与渲染端 layerBeatsOf 口径一致）。
 * 该层无任何节拍时默认可见静止——未被节拍点名的层不做戏。
 */
export function layerPoseAt(beats: BeatEvent[], layerRole: BeatLayerRole, tMs: number): LayerPose {
  const own = beats
    .filter((beat) => beat.action !== 'camera' && beatLayerRole(beat.target) === layerRole)
    .sort((a, b) => a.atMs - b.atMs)
  let opacity = 1
  let scale = 1
  let translateY = 0

  const enter = own.find((beat) => beat.action === 'enter')
  if (enter) {
    if (tMs < enter.atMs) return { visible: false, opacity: 0, scale: 1, translateY: PREVIEW_RISE_PX }
    const p = easeOutCubic((tMs - enter.atMs) / PREVIEW_ENTER_MS)
    opacity *= p
    translateY += (1 - p) * PREVIEW_RISE_PX
  }

  const draw = own.find((beat) => beat.action === 'draw')
  if (draw) {
    if (tMs < draw.atMs) return { visible: false, opacity: 0, scale: 1, translateY: 0 }
    opacity *= easeOutCubic((tMs - draw.atMs) / PREVIEW_DRAW_MS)
  }

  for (const beat of own) {
    if (beat.action !== 'emphasize' && beat.action !== 'count' && beat.action !== 'swap') continue
    const envelope = 1 - Math.abs(tMs - beat.atMs) / PREVIEW_PULSE_HALF_MS
    if (envelope > 0) scale *= 1 + PREVIEW_PULSE_SCALE * easeOutCubic(envelope)
  }

  const exit = own.find((beat) => beat.action === 'exit')
  if (exit && tMs >= exit.atMs) {
    if (tMs >= exit.atMs + PREVIEW_EXIT_MS) return { visible: false, opacity: 0, scale: 1, translateY: -PREVIEW_RISE_PX }
    const p = easeInQuad((tMs - exit.atMs) / PREVIEW_EXIT_MS)
    opacity *= 1 - p
    translateY += -PREVIEW_RISE_PX * p
  }

  return { visible: opacity > 0.001, opacity, scale, translateY }
}

// ---------- 预览组件（9:16 迷你舞台，CSS 实时预演，不渲染视频） ----------

type Props = {
  beats: BeatEvent[]
  narration?: ShotNarration
  /** 播放头毫秒：父组件 audio timeupdate 状态（-1 = 未在播放位置） */
  currentMs: number
  /** 音频是否播放中：播放时 rAF 补间平滑推进，暂停时静止在 currentMs */
  playing: boolean
}

const LAYER_ROLES: BeatLayerRole[] = ['title', 'main', 'note']
const LAYER_FALLBACK_LABELS: Record<BeatLayerRole, string> = { title: '标题层', main: '主体层', note: '标注层' }

export function BeatPreview({ beats, narration, currentMs, playing }: Props) {
  const [clockMs, setClockMs] = useState(0)
  const [simPlaying, setSimPlaying] = useState(false)
  const hasAudio = Boolean(narration?.assetId)

  /** 预演总长：有音频 = durationMs + tailMs；无音频按末拍 + 1.2s 收势（至少 1s） */
  const totalMs = useMemo(() => {
    const audioMs = narration && narration.durationMs > 0 ? narration.durationMs + (narration.tailMs ?? 400) : 0
    if (audioMs > 0) return audioMs
    const lastBeatMs = beats.reduce((max, beat) => Math.max(max, beat.atMs), 0)
    return Math.max(1000, lastBeatMs + 1200)
  }, [narration, beats])

  // 音频播放中：timeupdate 只有 ~4Hz，以最近一次 currentMs 为基准用 rAF 逐帧外推补间；
  // 每次 timeupdate（currentMs 变化）重建基准，消除外推漂移。
  useEffect(() => {
    if (!playing) return
    const baseMs = Math.max(0, currentMs)
    const baseAt = performance.now()
    let raf = requestAnimationFrame(function tick() {
      setClockMs(Math.min(totalMs, baseMs + (performance.now() - baseAt)))
      raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [playing, currentMs, totalMs])

  // 暂停/未播放：播放头静止在 currentMs（-1 视为 0，即回到开场位姿）
  useEffect(() => {
    if (playing || simPlaying) return
    setClockMs(Math.max(0, currentMs))
  }, [playing, simPlaying, currentMs])

  // 模拟播放：无音频时按 totalMs 走虚拟时钟，到尾自动停（随后静止效果把播放头归零待重播）
  useEffect(() => {
    if (!simPlaying) return
    const baseAt = performance.now()
    let raf = requestAnimationFrame(function tick() {
      const t = performance.now() - baseAt
      if (t >= totalMs) {
        setClockMs(totalMs)
        setSimPlaying(false)
        return
      }
      setClockMs(t)
      raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [simPlaying, totalMs])

  /** 每层命中的 target 名字标签（去重；camera 不参与分层） */
  const targetNames = useMemo(() => {
    const names: Record<BeatLayerRole, string[]> = { title: [], main: [], note: [] }
    for (const beat of beats) {
      if (beat.action === 'camera') continue
      const role = beatLayerRole(beat.target)
      if (!names[role].includes(beat.target)) names[role].push(beat.target)
    }
    return names
  }, [beats])

  return (
    <div className="beat-preview">
      <div className="beat-preview-stage" role="img" aria-label="节拍预览舞台（9:16）">
        {LAYER_ROLES.map((role) => {
          const pose = layerPoseAt(beats, role, clockMs)
          const label = targetNames[role].join(' · ') || LAYER_FALLBACK_LABELS[role]
          return (
            <div
              key={role}
              data-testid={`beat-preview-layer-${role}`}
              data-visible={pose.visible ? 'true' : 'false'}
              className={`beat-preview-layer beat-preview-layer-${role}`}
              style={{
                opacity: pose.opacity,
                transform: `translateY(${pose.translateY}px) scale(${pose.scale})`,
              }}
            >
              <span className="beat-preview-target" title={label}>{label}</span>
            </div>
          )
        })}
        <span className="beat-preview-clock" aria-hidden="true">
          {(clockMs / 1000).toFixed(1)}s / {(totalMs / 1000).toFixed(1)}s
        </span>
      </div>
      <div className="beat-preview-side">
        {!hasAudio && (
          <Button
            icon={simPlaying ? <Square size={14} /> : <Play size={14} />}
            title={`无音频：按虚拟时钟预演 ${(totalMs / 1000).toFixed(1)} 秒`}
            onClick={() => setSimPlaying((current) => !current)}
          >
            {simPlaying ? '停止' : '模拟播放'}
          </Button>
        )}
        <p className="beat-preview-hint">
          target 名映射三层：标题类 → 顶部条，标注/字幕类 → 底部条，其余 → 中央主块。
          {hasAudio ? '播放上方音频，播放头随声实时预演节拍时序。' : '尚无音频，可用「模拟播放」按虚拟时钟预演节拍时序。'}
        </p>
      </div>
    </div>
  )
}
