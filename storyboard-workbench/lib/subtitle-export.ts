import type { NarrationWord, Project, Shot } from '@/lib/contracts'
import { splitPhrases } from '@/lib/narration-store'
import { countSpeechUnits } from '@/lib/pacing'

/** 单条字幕 cue（项目绝对时间轴，毫秒）。
 *  words 仅在词级时间戳能完整覆盖 text 时保留（供卡拉OK VTT 渲染逐词标签）；
 *  回退整段 cue 或与无词 cue 合并后为 undefined。
 *  cpsExceeded：延长与合并都无法把阅读速度压进 MAX_CPS 时保留原状并打标（供体检/UI 披露）。 */
export type SubtitleCue = {
  startMs: number
  endMs: number
  text: string
  words?: NarrationWord[]
  cpsExceeded?: boolean
}

/** 单条 cue 文本上限（码点数）：Netflix 简中 Timed Text Style Guide 每行 16 个全角字符
 *  （必要时可放宽 18，本仓库取标准值）。超长意群先按逗号拆，仍超再按词边界贪心硬拆 */
export const MAX_CUE_CHARS = 16
/** 竖屏（9:16）cue 文本上限：BBC 字幕指南在线口径竖屏字幕区域 ≤90% 画宽 ≈25 个拉丁字符，
 *  全角汉字宽 ≈2 拉丁字符 → 推导 12-13 字/行，取 13（与 lib/a11y-lint.ts 的 LINE_LIMITS.portrait 同源） */
export const MAX_CUE_CHARS_PORTRAIT = 13
/** 最短显示时长：Netflix TTSG 硬线 5/6 秒（24fps 即 20 帧，短于此的事件被平台质检拒收）——
 *  更短的 cue 一闪而过不可读：优先延长（不越过下一条起点），延不满则与下一条合并 */
export const MIN_CUE_DURATION_MS = 833
/** 字幕阅读速度上限（字/秒）：Netflix 简中 TTSG 成人节目 ≤9 CPS（儿童 7、极限 11，导出层取成人标准档；
 *  按受众分档报警是体检层 lib/a11y-lint.ts CPS_LIMITS 的职责）。
 *  字数口径与体检层一致：countSpeechUnits（CJK 每字 1、连续拉丁串每串 1.5、标点空白不计） */
export const MAX_CPS = 9
/** 相邻 cue 最小可感知间隔（2 帧 @24fps ≈83ms）：Netflix 反闪跳纪律——间隔要么 ≥2 帧要么收拢。
 *  SRT/VTT 生态下落在 (0, 83ms) 的「尴尬微间隔」直接贴齐（延长前条出点到后条起点，视觉连续无闪跳；
 *  方向遵循 Netflix「延长前条 out-time」而非回拉后条，保证后条与语音起点同步） */
export const MIN_CUE_GAP_MS = 83

// ---------- 文本拼接（与 splitPhrases 的规则一致） ----------

/** 相邻拉丁/数字词之间需补空格防粘连 */
function needsSpace(left: string, right: string): boolean {
  return /[A-Za-z0-9]$/.test(left) && /^[A-Za-z0-9]/.test(right)
}

function joinWordTexts(words: NarrationWord[]): string {
  let text = ''
  for (const word of words) {
    if (text && needsSpace(text, word.text)) text += ' '
    text += word.text
  }
  return text
}

function joinCueTexts(left: string, right: string): string {
  return left + (needsSpace(left, right) ? ' ' : '') + right
}

function codePointLength(text: string): number {
  return [...text].length
}

// ---------- 超长意群拆分 ----------

/** 逗号类标点（顿号视同逗号）。splitPhrases 已在句读处切分，意群内部一般不含逗号，
 *  此分支是手工编辑词表等场景的防线；真正的 ≤MAX_CUE_CHARS 保证靠词边界硬拆。 */
const COMMA_RE = /[，,、]/

/** 超长意群拆分为多个词块（每块文本 ≤ maxChars 码点，缺省 MAX_CUE_CHARS，竖屏传 MAX_CUE_CHARS_PORTRAIT）：
 *  1. 不超长直接原样返回一块；
 *  2. 先在含逗号词之后切（语义边界优先）；
 *  3. 仍超长的片段按词边界贪心硬拆（单个词本身超长时无法再拆，原样保留）。
 *  纯函数：不修改入参，每个词恰好归属一个块且顺序不变。 */
export function splitOverlongCueWords(words: NarrationWord[], maxChars: number = MAX_CUE_CHARS): NarrationWord[][] {
  if (words.length === 0) return []
  if (codePointLength(joinWordTexts(words)) <= maxChars) return [words]
  const chunks: NarrationWord[][] = []
  for (const piece of splitAfterCommaWords(words)) {
    if (codePointLength(joinWordTexts(piece)) <= maxChars) chunks.push(piece)
    else chunks.push(...greedySplitByBudget(piece, maxChars))
  }
  return chunks
}

function splitAfterCommaWords(words: NarrationWord[]): NarrationWord[][] {
  const pieces: NarrationWord[][] = []
  let bucket: NarrationWord[] = []
  for (let i = 0; i < words.length; i++) {
    bucket.push(words[i])
    if (i < words.length - 1 && COMMA_RE.test(words[i].text)) {
      pieces.push(bucket)
      bucket = []
    }
  }
  if (bucket.length > 0) pieces.push(bucket)
  return pieces
}

function greedySplitByBudget(words: NarrationWord[], maxChars: number): NarrationWord[][] {
  const chunks: NarrationWord[][] = []
  let bucket: NarrationWord[] = []
  let bucketText = ''
  for (const word of words) {
    const joined = bucketText ? bucketText + (needsSpace(bucketText, word.text) ? ' ' : '') + word.text : word.text
    if (bucket.length > 0 && codePointLength(joined) > maxChars) {
      chunks.push(bucket)
      bucket = [word]
      bucketText = word.text
    } else {
      bucket.push(word)
      bucketText = joined
    }
  }
  if (bucket.length > 0) chunks.push(bucket)
  return chunks
}

// ---------- 跨镜头 cue 合成 ----------

/** 镜头时长口径（毫秒）：narration.durationMs 优先（与词级时间戳同源的 audio-first 主时间轴），
 *  没有配音时长则回退 durationSec 字段。 */
function shotDurationMs(shot: Shot): number {
  const narrationMs = shot.narration?.durationMs ?? 0
  return Math.round(narrationMs > 0 ? narrationMs : shot.durationSec * 1000)
}

/** 跨镜头时间轴合成字幕 cue（纯函数）：
 *  - 镜头按数组顺序累计起始偏移；无台词镜头不出 cue 但仍占时间轴；
 *  - 有词级时间戳的镜头：splitPhrases 切意群（一意群一条 cue，首词起点/末词终点 + 镜头偏移），
 *    超长意群再经 splitOverlongCueWords 拆分（行长预算按画幅分档：竖屏 13、其余 16）；
 *  - 无词级数据但有台词的镜头：整段台词一条 cue，时长 = 镜头时长；
 *  - 最后统一执行 cue 纪律（enforceCueDiscipline）：相邻不重叠 + 最短显示/阅读速度 + 反闪跳间隔。 */
export function buildSubtitleCues(project: Project): SubtitleCue[] {
  // 竖屏字幕区域更窄，行长上限收紧到 13 字（与 lib/a11y-lint.ts 的 LINE_LIMITS.portrait 同口径）
  const maxCueChars = project.aspectRatio === '9:16' ? MAX_CUE_CHARS_PORTRAIT : MAX_CUE_CHARS
  const raw: SubtitleCue[] = []
  let offsetMs = 0
  for (const shot of project.shots) {
    const durationMs = shotDurationMs(shot)
    const words = shot.narration?.words ?? []
    if (words.length > 0) {
      // splitPhrases 顺序消费每个词且不重排，可按 wordCount 还原意群的成员词
      let consumed = 0
      for (const phrase of splitPhrases(words)) {
        const members = words.slice(consumed, consumed + phrase.wordCount)
        consumed += phrase.wordCount
        for (const chunk of splitOverlongCueWords(members, maxCueChars)) {
          raw.push({
            startMs: offsetMs + chunk[0].startMs,
            endMs: offsetMs + chunk[chunk.length - 1].endMs,
            text: joinWordTexts(chunk),
            words: chunk.map((word) => ({ text: word.text, startMs: word.startMs + offsetMs, endMs: word.endMs + offsetMs })),
          })
        }
      }
    } else {
      const text = shot.scriptText.replace(/\s+/g, ' ').trim()
      if (text) raw.push({ startMs: offsetMs, endMs: offsetMs + durationMs, text })
    }
    offsetMs += durationMs
  }
  return enforceCueDiscipline(raw)
}

/** 单条 cue 要求的最短显示毫秒数：最短停留（Netflix 833ms 硬线）与阅读速度（≤MAX_CPS 字/秒）
 *  两个口径取较大者——字多的 cue 光满足 833ms 仍然读不完 */
function requiredDisplayMs(text: string): number {
  return Math.max(MIN_CUE_DURATION_MS, Math.ceil((countSpeechUnits(text) * 1000) / MAX_CPS))
}

/** cue 纪律（保持顺序，不重排文本）：
 *  1. 相邻不重叠（后 cue start ≥ 前 cue end）：优先把前条尾巴收到后条起点——字幕在下一句
 *     语音起点消失最自然（跨镜头词表尾部超出镜头时长是常见来源）；若两条起点倒挂，
 *     把后条起点抬到前条终点；
 *  2. 可读性双口径（Netflix TTSG）：时长须 ≥ requiredDisplayMs（最短停留 ∨ CPS 折算）。
 *     能延长到下一条起点之前就延长到刚好达标；空隙不足时与下一条合并后复检（合并文本可能
 *     超过 MAX_CUE_CHARS——可读时长优先于字数上限）。合并只前瞻一步：合并后仍无望满足 CPS
 *     且时长已过 833ms 硬线时，顶满空隙保留并打 cpsExceeded 标注（防止超速台词级联吞并整片 cue）；
 *  3. 反闪跳（Netflix 间隔纪律）：相邻间隔落在 (0, MIN_CUE_GAP_MS) 的微间隔贴齐——延长前条
 *     出点到后条起点，视觉连续显示，不产生一闪而过的空档。
 *  合并只在双方都有完整词级数据时保留 words，否则丢弃，保证卡拉OK文本与词一致。 */
function enforceCueDiscipline(raw: SubtitleCue[]): SubtitleCue[] {
  const cues = raw.map((cue) => ({ ...cue, endMs: Math.max(cue.endMs, cue.startMs) }))
  for (let i = 1; i < cues.length; i++) {
    const prev = cues[i - 1]
    const cue = cues[i]
    if (cue.startMs < prev.endMs) {
      prev.endMs = Math.max(prev.startMs, Math.min(prev.endMs, cue.startMs))
      if (cue.startMs < prev.endMs) {
        cue.startMs = prev.endMs
        cue.endMs = Math.max(cue.endMs, cue.startMs)
      }
    }
  }
  for (let i = 0; i < cues.length; i++) {
    const cue = cues[i]
    while (true) {
      const required = requiredDisplayMs(cue.text)
      if (cue.endMs - cue.startMs >= required) break
      const next = cues[i + 1]
      // 可用显示上界 = 下一条起点（末条无界）；空隙足够就延长到刚好达标
      const budgetMs = next ? next.startMs - cue.startMs : Infinity
      if (budgetMs >= required) {
        cue.endMs = cue.startMs + required
        break
      }
      // 合并可行性前瞻一步：合并后的可用上界到下下条起点为止
      const joinedText = joinCueTexts(cue.text, next.text)
      const afterNext = cues[i + 2]
      const mergedBudgetMs = afterNext ? afterNext.startMs - cue.startMs : Infinity
      if (requiredDisplayMs(joinedText) <= mergedBudgetMs || budgetMs < MIN_CUE_DURATION_MS) {
        // 合并有望达标，或空隙连 833ms 硬线都放不下（一闪而过的 cue 绝不保留，必须合并）
        cue.endMs = Math.max(cue.endMs, next.endMs)
        cue.text = joinedText
        cue.words = cue.words && next.words ? [...cue.words, ...next.words] : undefined
        cues.splice(i + 1, 1)
        continue
      }
      // 空隙 ≥833ms 但 CPS 无解：顶满空隙（能读多久读多久），保留并标注超速
      cue.endMs = next.startMs
      cue.cpsExceeded = true
      break
    }
  }
  for (let i = 1; i < cues.length; i++) {
    const gap = cues[i].startMs - cues[i - 1].endMs
    if (gap > 0 && gap < MIN_CUE_GAP_MS) cues[i - 1].endMs = cues[i].startMs
  }
  return cues
}

// ---------- 序列化 ----------

function pad(value: number, width: number): string {
  return String(value).padStart(width, '0')
}

function timeParts(totalMs: number) {
  const ms = Math.max(0, Math.round(totalMs))
  return {
    hours: Math.floor(ms / 3_600_000),
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
    millis: ms % 1000,
  }
}

/** SRT 时间戳：HH:MM:SS,mmm（毫秒用逗号） */
function srtTimestamp(totalMs: number): string {
  const t = timeParts(totalMs)
  return `${pad(t.hours, 2)}:${pad(t.minutes, 2)}:${pad(t.seconds, 2)},${pad(t.millis, 3)}`
}

/** VTT 时间戳：HH:MM:SS.mmm（毫秒用点）；short 且不足 1 小时省略小时段（词内标签用 mm:ss.mmm） */
function vttTimestamp(totalMs: number, options: { short?: boolean } = {}): string {
  const t = timeParts(totalMs)
  const rest = `${pad(t.minutes, 2)}:${pad(t.seconds, 2)}.${pad(t.millis, 3)}`
  return options.short && t.hours === 0 ? rest : `${pad(t.hours, 2)}:${rest}`
}

/** cue 文本行安全化：内部换行会破坏块结构，时间箭头是两种格式的保留符 */
function safeTextLine(text: string): string {
  return text.replace(/\s*\r?\n\s*/g, ' ').replaceAll('-->', '→')
}

/** VTT cue 文本转义：& < > 是 WebVTT 标签语法字符 */
function escapeVttText(text: string): string {
  return safeTextLine(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

/** SRT：序号 + HH:MM:SS,mmm --> HH:MM:SS,mmm + 文本 + 空行；空 cue 列表输出空字符串（合法空文件） */
export function toSrt(cues: SubtitleCue[]): string {
  const blocks = cues.map(
    (cue, index) => `${index + 1}\n${srtTimestamp(cue.startMs)} --> ${srtTimestamp(cue.endMs)}\n${safeTextLine(cue.text)}`,
  )
  return blocks.length > 0 ? `${blocks.join('\n\n')}\n` : ''
}

/** WebVTT：WEBVTT 头 + 空行 + 编号 cue（HH:MM:SS.mmm）；空 cue 列表输出仅含头的合法文件 */
export function toVtt(cues: SubtitleCue[]): string {
  const lines: string[] = ['WEBVTT', '']
  cues.forEach((cue, index) => {
    lines.push(String(index + 1), `${vttTimestamp(cue.startMs)} --> ${vttTimestamp(cue.endMs)}`, escapeVttText(cue.text), '')
  })
  return lines.join('\n')
}

/** 卡拉OK WebVTT（词级 timed text）：cue 内用 <mm:ss.mmm> 词内时间标签标记每个后续词的起点，
 *  支持 timed text 的播放器可据此逐词高亮；无完整词级数据的 cue 退化为普通文本。 */
export function toKaraokeVtt(project: Project): string {
  const cues = buildSubtitleCues(project)
  const lines: string[] = ['WEBVTT', '']
  cues.forEach((cue, index) => {
    lines.push(String(index + 1), `${vttTimestamp(cue.startMs)} --> ${vttTimestamp(cue.endMs)}`, karaokeCueText(cue), '')
  })
  return lines.join('\n')
}

function karaokeCueText(cue: SubtitleCue): string {
  const words = cue.words
  if (!words || words.length === 0) return escapeVttText(cue.text)
  let text = escapeVttText(words[0].text)
  let previousTagMs = cue.startMs
  for (let i = 1; i < words.length; i++) {
    // WebVTT 要求词内标签时间严格递增且晚于 cue 起点
    const tagMs = Math.max(words[i].startMs, previousTagMs + 1)
    previousTagMs = tagMs
    const space = needsSpace(words[i - 1].text, words[i].text) ? ' ' : ''
    text += `${space}<${vttTimestamp(tagMs, { short: true })}>${escapeVttText(words[i].text)}`
  }
  return text
}
