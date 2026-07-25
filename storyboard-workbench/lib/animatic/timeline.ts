/** 动态样片预览的时间轴数学：纯函数，node 环境可测。 */

export const MIN_SHOT_SECONDS = 0.5

export type TimelineShotInput = { id: string; durationSec: number }

export type TimelineEntry = {
  shotId: string
  start: number
  end: number
  duration: number
}

export type Timeline = {
  entries: TimelineEntry[]
  totalDuration: number
}

export type TimelineHit = {
  entry: TimelineEntry
  index: number
  /** 镜头内局部时间（秒），已钳制到 [0, duration] */
  localTime: number
}

export function buildTimeline(shots: readonly TimelineShotInput[]): Timeline {
  const entries: TimelineEntry[] = []
  let cursor = 0
  for (const shot of shots) {
    const raw = Number.isFinite(shot.durationSec) ? shot.durationSec : 0
    const duration = Math.max(MIN_SHOT_SECONDS, raw)
    entries.push({ shotId: shot.id, start: cursor, end: cursor + duration, duration })
    cursor += duration
  }
  return { entries, totalDuration: cursor }
}

/** t 越界时钳制到首/尾；段边界 t=end 归属下一镜。空时间轴返回 null。 */
export function shotAtTime(timeline: Timeline, t: number): TimelineHit | null {
  const { entries, totalDuration } = timeline
  if (entries.length === 0) return null
  if (!Number.isFinite(t) || t <= 0) return { entry: entries[0], index: 0, localTime: 0 }
  const lastIndex = entries.length - 1
  if (t >= totalDuration) {
    return { entry: entries[lastIndex], index: lastIndex, localTime: entries[lastIndex].duration }
  }
  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index]
    if (t < entry.end) return { entry, index, localTime: t - entry.start }
  }
  return { entry: entries[lastIndex], index: lastIndex, localTime: entries[lastIndex].duration }
}

/** mm:ss.d 格式；负数与非法输入按 0 处理。 */
export function formatTimecode(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0
  const tenths = Math.round(safe * 10)
  const minutes = Math.floor(tenths / 600)
  const rest = tenths - minutes * 600
  const secs = Math.floor(rest / 10)
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${rest % 10}`
}

// ---------- 真配音轨（宽容读取 Shot 局部形状，保持本文件零依赖可 node 测） ----------

export type NarrationShotLike = {
  narration?: { assetId?: unknown } | null
  assetVersions?: ReadonlyArray<{ id?: unknown; mimeType?: unknown } | null | undefined> | null
}

export type NarrationWordLike = { startMs: number; endMs: number }

/**
 * 镜头是否带可播放的真配音：narration.assetId 非空且指向一条 mimeType 为 audio/* 的素材版本。
 * 与 previewNarrationSrc 同判据（不含内联渲染的 25MB 上限——样片走 HTTP 流式播放，不受内联限制）。
 */
export function hasNarrationAudio(shot: NarrationShotLike): boolean {
  const assetId = typeof shot.narration?.assetId === 'string' ? shot.narration.assetId : ''
  if (!assetId) return false
  const versions = Array.isArray(shot.assetVersions) ? shot.assetVersions : []
  return versions.some(
    (version) => version?.id === assetId && typeof version.mimeType === 'string' && version.mimeType.startsWith('audio/'),
  )
}

/** 配音覆盖率：withNarration = 带可播真配音的镜头数，total = 全部镜头数。 */
export function narrationCoverage(shots: readonly NarrationShotLike[]): { withNarration: number; total: number } {
  let withNarration = 0
  for (const shot of shots) if (hasNarrationAudio(shot)) withNarration += 1
  return { withNarration, total: shots.length }
}

/**
 * 当前应高亮的词下标（卡拉OK语义）：
 * - 空词表 / localMs 非法 / 早于首词 startMs → -1（尚未开口，无高亮）；
 * - 命中某词 [startMs, endMs) → 该词；
 * - 落在词间停顿 → 保持前一词（避免高亮空窗闪烁）；
 * - 到达/超过末词 endMs → 保持末词（尾部余量期间常亮收尾）。
 * 依赖词表按 startMs 单调不减（narration-store 的估算与 API 对齐质检均保证）。
 */
export function activeWordIndex(words: readonly NarrationWordLike[], localMs: number): number {
  if (words.length === 0 || !Number.isFinite(localMs)) return -1
  if (localMs < words[0].startMs) return -1
  for (let index = words.length - 1; index >= 0; index -= 1) {
    if (localMs >= words[index].startMs) return index
  }
  return -1
}
