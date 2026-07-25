'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Captions, CircleDashed, Crop, Film, ImageIcon, Mic, Music2, Pause, Play, SkipBack, SkipForward, Volume2, X } from 'lucide-react'
import type { AssetVersion, Project, Shot } from '@/lib/contracts'
import { buildTimeline, formatTimecode, hasNarrationAudio, narrationCoverage, shotAtTime } from '@/lib/animatic/timeline'
import { AnimaticStage } from '@/components/preview/AnimaticStage'
import '@/app/styles/animatic.css'

const RATES = [0.5, 1, 1.5, 2]

function displayAsset(shot: Shot): AssetVersion | undefined {
  return shot.assetVersions.find((version) => version.id === shot.activeAssetId) || shot.assetVersions.at(-1)
}

type NarrationPoolEntry = { audio: HTMLAudioElement; url: string }

/** 释放池中一条配音音频：停播 + 摘掉 src + load() 让浏览器归还网络/解码资源 */
function releaseNarrationAudio(entry: NarrationPoolEntry) {
  entry.audio.pause()
  entry.audio.removeAttribute('src')
  entry.audio.load()
}

export function AnimaticDialog({ project, open, onClose }: { project: Project; open: boolean; onClose: () => void }) {
  const timeline = useMemo(
    () => buildTimeline(project.shots.map((shot) => ({ id: shot.id, durationSec: shot.durationSec }))),
    [project.shots],
  )
  const total = timeline.totalDuration

  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [rate, setRate] = useState(1)
  const [subtitleOn, setSubtitleOn] = useState(true)
  const [safeOn, setSafeOn] = useState(false)
  const [speechOn, setSpeechOn] = useState(false)
  const [volume, setVolume] = useState(1)

  const timeRef = useRef(0)
  const rateRef = useRef(rate)
  rateRef.current = rate
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const keyHandlerRef = useRef<(event: KeyboardEvent) => void>(() => {})
  /** 真配音音频池：shotId → 预建的 HTMLAudioElement（preload=metadata），open 期间常驻 */
  const narrationPoolRef = useRef<Map<string, NarrationPoolEntry>>(new Map())

  const speechAvailable = typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined'

  const coverage = useMemo(() => narrationCoverage(project.shots), [project.shots])

  const hit = shotAtTime(timeline, time)
  const currentShot = hit ? project.shots[hit.index] : null
  const currentAsset = currentShot ? displayAsset(currentShot) : undefined
  const mediaUrl = currentAsset ? `/api/projects/${project.id}/assets/${currentAsset.id}` : null
  const currentHasNarration = currentShot ? hasNarrationAudio(currentShot) : false

  // 词级字幕词表：有真配音时字幕跟配音词表（audio-first，即使台词后改也以音频实际内容为准）；
  // 无配音的估算词表在台词改动（快照不匹配）后回退整句，避免字幕与台词两张皮
  const subtitleWords = useMemo(() => {
    const narration = currentShot?.narration
    if (!currentShot || !narration || !Array.isArray(narration.words) || narration.words.length === 0) return undefined
    if (currentHasNarration) return narration.words
    return narration.textSnapshot.trim() === currentShot.scriptText.trim() ? narration.words : undefined
  }, [currentShot, currentHasNarration])

  const seek = (target: number) => {
    const clamped = Math.min(Math.max(0, target), total)
    timeRef.current = clamped
    setTime(clamped)
  }
  const togglePlay = () => {
    if (total <= 0) return
    if (!playing && timeRef.current >= total) seek(0)
    setPlaying((value) => !value)
  }
  const stepShot = (direction: -1 | 1) => {
    if (!hit || timeline.entries.length === 0) return
    const nextIndex = Math.min(Math.max(0, hit.index + direction), timeline.entries.length - 1)
    seek(timeline.entries[nextIndex].start)
  }

  // 打开时归零并自动播放；关闭时停 rAF（playing=false）、暂停视频与全部配音、取消朗读
  useEffect(() => {
    if (open) {
      timeRef.current = 0
      setTime(0)
      setPlaying(true)
      return
    }
    setPlaying(false)
    videoRef.current?.pause()
    for (const entry of narrationPoolRef.current.values()) entry.audio.pause()
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel()
  }, [open])
  useEffect(() => () => { if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel() }, [])

  // 配音池维护：open 期间为每个带真配音的镜头预建 audio（preload=metadata）；
  // 配音资产变更/移除时释放旧元素。卸载时整池释放。
  useEffect(() => {
    if (!open) return
    const pool = narrationPoolRef.current
    const wanted = new Map<string, string>()
    for (const shot of project.shots) {
      const assetId = shot.narration?.assetId
      if (assetId && hasNarrationAudio(shot)) wanted.set(shot.id, `/api/projects/${project.id}/assets/${assetId}`)
    }
    for (const [shotId, entry] of pool) {
      if (wanted.get(shotId) !== entry.url) {
        releaseNarrationAudio(entry)
        pool.delete(shotId)
      }
    }
    for (const [shotId, url] of wanted) {
      if (pool.has(shotId)) continue
      const audio = new Audio()
      audio.preload = 'metadata'
      audio.src = url
      pool.set(shotId, { audio, url })
    }
  }, [open, project.id, project.shots])
  useEffect(() => () => {
    for (const entry of narrationPoolRef.current.values()) releaseNarrationAudio(entry)
    narrationPoolRef.current.clear()
  }, [])

  // 主时钟：rAF + performance.now 累计，暂停即不挂载（冻结）
  useEffect(() => {
    if (!open || !playing || total <= 0) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const next = Math.min(timeRef.current + ((now - last) / 1000) * rateRef.current, total)
      last = now
      timeRef.current = next
      setTime(next)
      if (next >= total) { setPlaying(false); return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [open, playing, total])

  // 视频与主时钟同步：偏差 >0.3s 才校正；视频比镜头短则停末帧
  useEffect(() => {
    const video = videoRef.current
    if (!open || !video || !hit || !currentAsset || currentAsset.kind === 'image') return
    const videoDuration = video.duration
    const hasDuration = Number.isFinite(videoDuration) && videoDuration > 0
    const target = hasDuration ? Math.min(hit.localTime, Math.max(0, videoDuration - 0.05)) : hit.localTime
    if (Math.abs(video.currentTime - target) > 0.3) video.currentTime = target
    video.playbackRate = rate
    const wantPlay = playing && (!hasDuration || hit.localTime < videoDuration)
    if (wantPlay) {
      if (video.ended) video.currentTime = target
      if (video.paused) video.play().catch(() => {})
    } else if (!video.paused) {
      video.pause()
    }
  })

  // 真配音与主时钟同步（与视频同一套纪律）：当前镜头 seek 到局部时间并播放，
  // 偏差 >0.3s 才校正；音频比镜头短（尾部余量）则自然停在结尾；离开镜头/暂停即 pause。
  useEffect(() => {
    if (!open) return
    const pool = narrationPoolRef.current
    const currentId = currentShot && currentHasNarration ? currentShot.id : null
    for (const [shotId, entry] of pool) {
      const audio = entry.audio
      if (shotId !== currentId || !hit) {
        if (!audio.paused) audio.pause()
        continue
      }
      const audioDuration = audio.duration
      const hasDuration = Number.isFinite(audioDuration) && audioDuration > 0
      const target = hasDuration ? Math.min(hit.localTime, Math.max(0, audioDuration - 0.05)) : hit.localTime
      if (Math.abs(audio.currentTime - target) > 0.3) audio.currentTime = target
      audio.playbackRate = rate
      audio.volume = volume
      const wantPlay = playing && (!hasDuration || hit.localTime < audioDuration)
      if (wantPlay) {
        if (audio.ended) audio.currentTime = target
        if (audio.paused) audio.play().catch(() => {})
      } else if (!audio.paused) {
        audio.pause()
      }
    }
  })

  // 台词朗读：仅无真配音的镜头在开关开启时朗读（真配音镜头自动用配音，互斥）；
  // 切镜/暂停/关闭/关掉开关时 cancel
  const speechIndex = open && playing && speechOn && speechAvailable && !currentHasNarration ? (hit?.index ?? -1) : -1
  useEffect(() => {
    if (speechIndex < 0) return
    window.speechSynthesis.cancel()
    const text = project.shots[speechIndex]?.scriptText.trim()
    if (!text) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = Math.min(4, Math.max(0.5, rateRef.current))
    window.speechSynthesis.speak(utterance)
    return () => window.speechSynthesis.cancel()
  }, [speechIndex, project.shots])

  // 快捷键：Space 播放/暂停，←/→ 跳镜头起点
  keyHandlerRef.current = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null
    if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
    if (event.code === 'Space') { event.preventDefault(); togglePlay() }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); stepShot(-1) }
    else if (event.key === 'ArrowRight') { event.preventDefault(); stepShot(1) }
  }
  useEffect(() => {
    if (!open) return
    const listener = (event: KeyboardEvent) => keyHandlerRef.current(event)
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [open])

  // 当前镜头在轨道栏中自动滚动可见
  useEffect(() => {
    trackRef.current?.querySelector('[data-current]')?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' })
  }, [hit?.index])

  if (!open) return null
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="dialog-panel animatic-panel"
        role="dialog"
        aria-modal="true"
        aria-label="样片预览"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="dialog-header">
          <h2>样片预览</h2>
          <span className="animatic-header-meta">
            {project.shots.length} 个镜头 · 总长 {formatTimecode(total)} · {project.aspectRatio}
            <em className="animatic-coverage" title="带真配音音频的镜头数 / 总镜头数">
              <Music2 size={11} aria-hidden />配音 {coverage.withNarration}/{coverage.total} 镜
            </em>
          </span>
          <button className="icon-button" onClick={onClose} aria-label="关闭"><X size={18} /></button>
        </header>
        <div className="animatic-body">
          {project.shots.length === 0 || !hit || !currentShot ? (
            <div className="animatic-empty">
              <p>暂无镜头</p>
              <span>请先在分镜表中添加镜头，再来预览成片节奏。</span>
            </div>
          ) : (
            <>
              <AnimaticStage
                shot={currentShot}
                shotIndex={hit.index}
                asset={currentAsset}
                mediaUrl={mediaUrl}
                localTime={hit.localTime}
                duration={hit.entry.duration}
                aspect={project.aspectRatio}
                subtitleOn={subtitleOn}
                safeOn={safeOn}
                videoRef={videoRef}
                words={subtitleWords}
              />
              <div className="animatic-progress" role="group" aria-label="镜头进度条">
                {timeline.entries.map((entry, index) => {
                  const shot = project.shots[index]
                  const isCurrent = index === hit.index
                  const fill = index < hit.index ? 100 : isCurrent ? (hit.localTime / entry.duration) * 100 : 0
                  return (
                    <button
                      key={entry.shotId}
                      type="button"
                      className={`animatic-progress-seg ${isCurrent ? 'is-current' : ''}`}
                      style={{ flexGrow: entry.duration }}
                      title={`镜头 ${shot.sequence} · ${entry.duration.toFixed(1)}s`}
                      aria-label={`跳转到镜头 ${shot.sequence}（${entry.duration.toFixed(1)} 秒）`}
                      onClick={(event) => {
                        const rect = event.currentTarget.getBoundingClientRect()
                        const fraction = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0
                        seek(entry.start + Math.min(Math.max(0, fraction), 1) * entry.duration)
                      }}
                    >
                      <i style={{ width: `${fill}%` }} aria-hidden />
                    </button>
                  )
                })}
              </div>
              <div className="animatic-controls">
                <div className="animatic-transport">
                  <button className="icon-button" onClick={() => stepShot(-1)} aria-label="上一镜（←）" title="上一镜（←）"><SkipBack size={16} /></button>
                  <button className="icon-button" onClick={togglePlay} disabled={total <= 0} aria-label={playing ? '暂停（Space）' : '播放（Space）'} title={playing ? '暂停（Space）' : '播放（Space）'}>
                    {playing ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  <button className="icon-button" onClick={() => stepShot(1)} aria-label="下一镜（→）" title="下一镜（→）"><SkipForward size={16} /></button>
                  <span className="animatic-timecode" aria-label="时间码">{formatTimecode(time)} / {formatTimecode(total)}</span>
                </div>
                <div className="animatic-options">
                  <label className="animatic-rate">
                    速率
                    <select value={rate} onChange={(event) => setRate(Number(event.target.value))} aria-label="播放速率">
                      {RATES.map((value) => <option key={value} value={value}>{value}×</option>)}
                    </select>
                  </label>
                  <button
                    type="button"
                    className={`animatic-toggle ${subtitleOn ? 'is-on' : ''}`}
                    aria-pressed={subtitleOn}
                    aria-label={`字幕${subtitleOn ? '（开）' : '（关）'}`}
                    onClick={() => setSubtitleOn((value) => !value)}
                  >
                    <Captions size={14} />字幕{subtitleOn ? ' 开' : ' 关'}
                  </button>
                  <button
                    type="button"
                    className={`animatic-toggle ${safeOn ? 'is-on' : ''}`}
                    aria-pressed={safeOn}
                    aria-label={`安全区遮罩${safeOn ? '（开）' : '（关）'}`}
                    onClick={() => setSafeOn((value) => !value)}
                  >
                    <Crop size={14} />安全区{safeOn ? ' 开' : ' 关'}
                  </button>
                  <button
                    type="button"
                    className={`animatic-toggle ${speechOn ? 'is-on' : ''}`}
                    aria-pressed={speechOn}
                    aria-label={`配音/朗读${speechOn ? '（开）' : '（关）'}`}
                    disabled={!speechAvailable}
                    title={speechAvailable ? '带真配音的镜头自动播放配音；开启后无配音镜头用语音合成朗读台词（实验性）' : '当前浏览器不支持语音合成（speechSynthesis）；带真配音的镜头仍会自动播放配音'}
                    onClick={() => setSpeechOn((value) => !value)}
                  >
                    <Mic size={14} />配音/朗读{speechOn ? ' 开' : ' 关'}
                  </button>
                  <label className="animatic-volume" title="配音音量">
                    <Volume2 size={14} aria-hidden />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={Math.round(volume * 100)}
                      aria-label="配音音量（百分比）"
                      onChange={(event) => setVolume(Number(event.target.value) / 100)}
                    />
                    <span className="animatic-volume-value">{Math.round(volume * 100)}%</span>
                  </label>
                </div>
              </div>
              <div className="animatic-track" ref={trackRef} role="group" aria-label="镜头轨道">
                {timeline.entries.map((entry, index) => {
                  const shot = project.shots[index]
                  const asset = displayAsset(shot)
                  const isCurrent = index === hit.index
                  const narrated = hasNarrationAudio(shot)
                  const assetLabel = asset ? (asset.kind === 'image' ? '图片素材' : '视频素材') : '未生成素材'
                  const narrationLabel = narrated ? '，已配音' : ''
                  return (
                    <button
                      key={entry.shotId}
                      type="button"
                      className={`animatic-track-item ${isCurrent ? 'is-current' : ''}`}
                      data-current={isCurrent ? 'true' : undefined}
                      aria-current={isCurrent ? 'true' : undefined}
                      aria-label={`跳转到镜头 ${shot.sequence}（${entry.duration.toFixed(1)} 秒，${assetLabel}${narrationLabel}）`}
                      title={`镜头 ${shot.sequence} · ${entry.duration.toFixed(1)}s · ${assetLabel}${narrated ? ' · 已配音' : ''}`}
                      onClick={() => seek(entry.start)}
                    >
                      <strong>{String(shot.sequence).padStart(2, '0')}</strong>
                      <span>{entry.duration.toFixed(1)}s</span>
                      {asset ? (asset.kind === 'image' ? <ImageIcon size={12} aria-hidden /> : <Film size={12} aria-hidden />) : <CircleDashed size={12} aria-hidden />}
                      {narrated && <Music2 className="animatic-track-note" size={11} aria-hidden />}
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
