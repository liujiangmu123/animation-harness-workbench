import type { AssemblePlan } from '@/lib/assemble-plan'
import type { NarrationWord, Shot } from '@/lib/contracts'

/**
 * 渲后音画同步回测——纯函数核心（无 I/O，全部可测）。
 *
 * 方法论：shotcraft music-beat-sync.md「渲后从成片抽音轨回测切点误差 ≤3f」——
 * 成片不是渲完就完了，要客观验证"声音和画面是否真的对上了"。
 *
 * 管线分四步（CLI 壳 scripts/verify-sync.ts 负责 I/O 串联）：
 * 1. WAV PCM 解析（parseWav）→ 短时 RMS 能量包络（computeRmsEnvelope）
 * 2. 语音起始检测：能量阈值 + 滞回 + 最短持续时长（detectSpeechSegments，VAD 简化版）
 * 3. 预期起点表：从 assemble 计划 + 实测段时长复算每镜在成片时间轴上的配音起点
 *    （computeSegmentTimeline / buildExpectedOnsets，口径与 lib/assemble-plan.ts
 *    buildFfmpegArgs 的 xfade/acrossfade 偏移公式严格一致）
 * 4. 误差表与评级：检测起点 vs 预期起点逐镜比对（matchOnsets → summarize），
 *    ≤50ms 绿 / ≤100ms（约 3 帧 @30fps）黄 / 更大或漏检 红
 *
 * 路线 B（转写对齐增强）：buildExpectedWordTimeline + explodeToCharTimeline +
 * diffWordTimelines 提供词级 diff 的纯函数部分；API 调用复用
 * lib/narration-store.ts 的 transcribeAlign，由 CLI --transcribe 开关触发。
 */

// ---------- 与 assemble-plan.ts 保持一致的口径常量（该文件归其他所有权，不改它，这里复刻数值） ----------

/** cut 在 xfade 混合链里的单帧级淡化时长（秒），与 assemble-plan 的 CUT_SEC 一致 */
const CUT_SEC = 0.033

// ---------- 评级阈值 ----------

/** 绿：误差 ≤50ms（约 1.5 帧 @30fps，听感不可察） */
export const GRADE_GREEN_MS = 50
/** 黄：误差 ≤100ms（约 3 帧 @30fps，shotcraft 回测合格线上限） */
export const GRADE_YELLOW_MS = 100

// ---------- 1. WAV PCM 解析 ----------

export type WavData = {
  sampleRate: number
  /** 原始声道数（samples 已合并为单声道） */
  channels: number
  /** 单声道化后的样本序列，取值 [-1, 1]（多声道取各声道均值） */
  samples: Float32Array
  durationMs: number
}

/**
 * 解析 16bit PCM WAV（RIFF/WAVE 容器）。多声道自动合并为单声道（均值）。
 * 只支持 audioFormat=1（未压缩 PCM）+ 16bit——CLI 抽轨时用 pcm_s16le 保证命中。
 * 未知 chunk（LIST/fact 等）按规范跳过（含奇数长度补齐字节）。
 */
export function parseWav(input: Buffer | Uint8Array): WavData {
  const buffer = Buffer.isBuffer(input) ? input : Buffer.from(input.buffer, input.byteOffset, input.byteLength)
  if (buffer.length < 44) throw new Error('WAV 数据过短，不是合法的 RIFF 文件')
  if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error('不是 RIFF/WAVE 格式（缺少 RIFF/WAVE 魔数）')
  }
  let sampleRate = 0
  let channels = 0
  let bitsPerSample = 0
  let dataOffset = -1
  let dataLength = 0
  let cursor = 12
  while (cursor + 8 <= buffer.length) {
    const chunkId = buffer.toString('ascii', cursor, cursor + 4)
    const chunkSize = buffer.readUInt32LE(cursor + 4)
    const body = cursor + 8
    if (chunkId === 'fmt ') {
      if (chunkSize < 16 || body + 16 > buffer.length) throw new Error('WAV fmt 块长度非法')
      const audioFormat = buffer.readUInt16LE(body)
      if (audioFormat !== 1) throw new Error(`仅支持未压缩 PCM（audioFormat=1），实际为 ${audioFormat}`)
      channels = buffer.readUInt16LE(body + 2)
      sampleRate = buffer.readUInt32LE(body + 4)
      bitsPerSample = buffer.readUInt16LE(body + 14)
    } else if (chunkId === 'data') {
      dataOffset = body
      dataLength = Math.min(chunkSize, buffer.length - body)
    }
    // chunk 体按 2 字节对齐，奇数长度补 1 字节
    cursor = body + chunkSize + (chunkSize % 2)
  }
  if (sampleRate <= 0 || channels <= 0) throw new Error('WAV 缺少 fmt 块或参数非法')
  if (bitsPerSample !== 16) throw new Error(`仅支持 16bit PCM，实际为 ${bitsPerSample}bit`)
  if (dataOffset < 0) throw new Error('WAV 缺少 data 块')

  const frameCount = Math.floor(dataLength / (2 * channels))
  const samples = new Float32Array(frameCount)
  for (let i = 0; i < frameCount; i += 1) {
    let sum = 0
    for (let ch = 0; ch < channels; ch += 1) {
      sum += buffer.readInt16LE(dataOffset + (i * channels + ch) * 2)
    }
    samples[i] = sum / channels / 32768
  }
  return { sampleRate, channels, samples, durationMs: Math.round((frameCount / sampleRate) * 1000) }
}

// ---------- 2. 短时 RMS 能量包络 ----------

export type EnergyEnvelope = {
  /** 每帧 RMS 能量（[0,1] 量级） */
  rms: Float64Array
  /** 帧移（毫秒）：第 i 帧对应音频时刻 i × hopMs */
  hopMs: number
  windowMs: number
}

/**
 * 短时 RMS 能量序列：窗口默认 20ms、帧移默认 10ms。
 * 第 i 帧覆盖样本 [i×hop, i×hop+win)，时刻取窗口起点（onset 语义偏保守，误差 ≤ hopMs）。
 * 样本数不足一个窗口时输出单帧（全量 RMS）；空输入输出空序列。
 */
export function computeRmsEnvelope(
  samples: Float32Array,
  sampleRate: number,
  options: { windowMs?: number; hopMs?: number } = {},
): EnergyEnvelope {
  if (!Number.isFinite(sampleRate) || sampleRate <= 0) throw new Error(`采样率非法（${sampleRate}）`)
  const windowMs = options.windowMs ?? 20
  const hopMs = options.hopMs ?? 10
  if (windowMs <= 0 || hopMs <= 0) throw new Error('窗口与帧移必须为正')
  const win = Math.max(1, Math.round((windowMs / 1000) * sampleRate))
  const hop = Math.max(1, Math.round((hopMs / 1000) * sampleRate))
  const total = samples.length
  if (total === 0) return { rms: new Float64Array(0), hopMs, windowMs }
  const frameCount = total >= win ? Math.floor((total - win) / hop) + 1 : 1
  const rms = new Float64Array(frameCount)
  for (let i = 0; i < frameCount; i += 1) {
    const start = i * hop
    const end = Math.min(total, start + win)
    let sum = 0
    for (let j = start; j < end; j += 1) sum += samples[j] * samples[j]
    rms[i] = Math.sqrt(sum / Math.max(1, end - start))
  }
  return { rms, hopMs, windowMs }
}

// ---------- 3. 语音起始检测（VAD 简化版：阈值 + 滞回 + 最短持续） ----------

export type SpeechSegment = {
  /** 语音段起点（毫秒，即回测用的 onset） */
  startMs: number
  endMs: number
  peakRms: number
}

export type DetectOptions = {
  /** 进入阈值 = max(地板 × enterRatio, 峰值 × peakRatio, minEnterRms) */
  enterRatio?: number
  peakRatio?: number
  /** 绝对下限：全静音时地板与峰值都为 0，靠它压住数值噪声 */
  minEnterRms?: number
  /** 退出阈值 = 进入阈值 × exitRatio（滞回，防能量在阈值附近抖动导致碎段） */
  exitRatio?: number
  /** 噪声地板取能量分布的该分位数（0~1） */
  floorPercentile?: number
  /** 语音候选须持续超过该时长才确认（过滤咔哒声/音效尖峰） */
  minSpeechMs?: number
  /** 语音段内低于退出阈值须持续超过该时长才收段（词间自然停顿不断段） */
  minSilenceMs?: number
}

function percentile(sortedAscending: Float64Array, p: number): number {
  if (sortedAscending.length === 0) return 0
  const index = Math.min(sortedAscending.length - 1, Math.max(0, Math.floor(p * (sortedAscending.length - 1))))
  return sortedAscending[index]
}

/**
 * 从能量包络检测语音段。状态机三态：
 * 静默 →（能量 ≥ 进入阈值）候选 →（持续 ≥ minSpeechMs）确认语音（onset = 候选首帧时刻）；
 * 候选期内一旦跌破进入阈值即作废（尖峰过滤，此阶段不用滞回）；
 * 语音态跌破退出阈值开始计静默，连续 ≥ minSilenceMs 才收段（段尾 = 静默首帧时刻）。
 * 阈值自适应：噪声地板（分位数）与全局峰值双锚点，配 BGM 铺底时地板锚点起作用。
 */
export function detectSpeechSegments(envelope: EnergyEnvelope, options: DetectOptions = {}): SpeechSegment[] {
  const {
    enterRatio = 4,
    peakRatio = 0.1,
    minEnterRms = 0.001,
    exitRatio = 0.5,
    floorPercentile = 0.2,
    minSpeechMs = 120,
    minSilenceMs = 300,
  } = options
  const { rms, hopMs } = envelope
  if (rms.length === 0) return []

  const sorted = Float64Array.from(rms).sort()
  const floor = percentile(sorted, floorPercentile)
  const peak = sorted[sorted.length - 1]
  const enter = Math.max(floor * enterRatio, peak * peakRatio, minEnterRms)
  const exit = enter * exitRatio
  const minSpeechFrames = Math.max(1, Math.ceil(minSpeechMs / hopMs))
  const minSilenceFrames = Math.max(1, Math.ceil(minSilenceMs / hopMs))

  const segments: SpeechSegment[] = []
  type State = 'silence' | 'candidate' | 'speech'
  let state: State = 'silence'
  let candidateStart = 0
  let silenceStart = 0
  let silenceCount = 0
  let segmentStart = 0
  let segmentPeak = 0

  const closeSegment = (endFrame: number) => {
    segments.push({ startMs: segmentStart * hopMs, endMs: endFrame * hopMs, peakRms: segmentPeak })
  }

  for (let i = 0; i < rms.length; i += 1) {
    const value = rms[i]
    if (state === 'silence') {
      if (value >= enter) {
        state = 'candidate'
        candidateStart = i
      }
      continue
    }
    if (state === 'candidate') {
      if (value < enter) {
        state = 'silence' // 未满最短持续即跌落：视为尖峰，作废
        continue
      }
      if (i - candidateStart + 1 >= minSpeechFrames) {
        state = 'speech'
        segmentStart = candidateStart
        segmentPeak = 0
        for (let j = candidateStart; j <= i; j += 1) segmentPeak = Math.max(segmentPeak, rms[j])
        silenceCount = 0
      }
      continue
    }
    // state === 'speech'
    if (value >= exit) {
      segmentPeak = Math.max(segmentPeak, value)
      silenceCount = 0
      continue
    }
    if (silenceCount === 0) silenceStart = i
    silenceCount += 1
    if (silenceCount >= minSilenceFrames) {
      closeSegment(silenceStart)
      state = 'silence'
      silenceCount = 0
    }
  }
  // 收尾：仍在语音态（或静默计数未满）时以最后位置收段
  if (state === 'speech') closeSegment(silenceCount > 0 ? silenceStart : rms.length)
  else if (state === 'candidate' && rms.length - candidateStart >= minSpeechFrames) {
    segmentStart = candidateStart
    segmentPeak = 0
    for (let j = candidateStart; j < rms.length; j += 1) segmentPeak = Math.max(segmentPeak, rms[j])
    closeSegment(rms.length)
  }
  return segments
}

// ---------- 4. 预期起点表（复算 assemble 的成片时间轴） ----------

export type SegmentTimeline = {
  /** 各段画面在成片中的起点（毫秒） */
  videoStartMs: number[]
  /** 各段音轨在成片中的起点（毫秒）；J 声桥使音频先于画面 |audioOffsetMs| 入场 */
  audioStartMs: number[]
  /** 成片估算总时长（毫秒） */
  totalMs: number
}

/**
 * 由 assemble 计划 + 实测段时长复算各段在成片时间轴上的起点。
 * 口径与 buildFfmpegArgs 严格一致：
 * - 单段 / 全 cut（concat demuxer 流复制）：起点 = 前序段实测时长累计和；
 * - xfade 链：d_k = clamp(想要的重叠, 单帧, 两侧段长一半)，
 *   offset_k = max(0, offset_{k-1} + dur_{k-1} - d_k)；
 *   音频 acrossfade 交叉窗 = d_k + jLead_k（J 桥加宽 + 尾部 apad 等长静音守恒），
 *   推得音频段起点 = offset_k - jLead_k（J 桥即"声音提前入场"）。
 * @param durationsSec 与 plan.segments 对齐的 ffprobe 实测时长（秒），与 assemble 执行器同源
 */
export function computeSegmentTimeline(plan: AssemblePlan, durationsSec: number[]): SegmentTimeline {
  const n = plan.segments.length
  if (durationsSec.length !== n) throw new Error(`段时长数组长度（${durationsSec.length}）与计划段数（${n}）不一致`)
  if (n === 0) return { videoStartMs: [], audioStartMs: [], totalMs: 0 }

  if (n === 1 || plan.allCut) {
    const videoStartMs: number[] = []
    let cursor = 0
    for (let i = 0; i < n; i += 1) {
      videoStartMs.push(Math.round(cursor * 1000))
      cursor += durationsSec[i]
    }
    return { videoStartMs, audioStartMs: [...videoStartMs], totalMs: Math.round(cursor * 1000) }
  }

  const videoStartMs: number[] = [0]
  const audioStartMs: number[] = [0]
  let offset = 0
  let lastD = 0
  for (let k = 1; k < n; k += 1) {
    const seam = plan.seams[k - 1]
    const wanted = seam.type === 'cut' ? CUT_SEC : seam.durationMs / 1000
    const d = Math.max(CUT_SEC, Math.min(wanted, durationsSec[k - 1] / 2, durationsSec[k] / 2))
    offset = Math.max(0, offset + durationsSec[k - 1] - d)
    const jLeadSec = seam.audioOffsetMs < 0 ? -seam.audioOffsetMs / 1000 : 0
    videoStartMs.push(Math.round(offset * 1000))
    audioStartMs.push(Math.round((offset - jLeadSec) * 1000))
    lastD = d
  }
  // 总时长 = 最后一次转场起点 + 转场时长 + 末段剩余（即 offset + dur_last）
  return { videoStartMs, audioStartMs, totalMs: Math.round((offset + durationsSec[n - 1]) * 1000) }
}

export type ExpectedOnset = {
  shotId: string
  sequence: number
  /** 在 plan.segments 中的下标 */
  segmentIndex: number
  /** 该段音轨在成片中的起点（毫秒） */
  audioStartMs: number
  /** 预期首语音时刻（成片时间轴，毫秒）；镜头无词级时间戳时为 null（无法回测，标 skip） */
  expectedMs: number | null
  /** 预期首词文本（辅助人工核对） */
  firstWord: string
  /** 词表来源：api / estimate / manual / ''（空 = 无词表） */
  alignedBy: string
}

/**
 * 构建每镜"预期配音起点"表：段音轨起点 + 镜头内首词 startMs。
 * 首词 startMs 来自 shot.narration.words（audio-first：词级时间戳即镜头内配音的真实起点，
 * alignedBy='api' 最可信；'estimate' 的首词通常从 0 起，误差里会混入 TTS 头部静音）。
 * 无 narration 或词表为空的镜头 expectedMs=null——没有预期就不制造假预期。
 */
export function buildExpectedOnsets(shots: Shot[], plan: AssemblePlan, durationsSec: number[]): ExpectedOnset[] {
  const timeline = computeSegmentTimeline(plan, durationsSec)
  const byId = new Map(shots.map((shot) => [shot.id, shot]))
  return plan.segments.map((segment, index) => {
    const shot = byId.get(segment.shotId)
    const words = shot?.narration?.words ?? []
    const first = words[0]
    return {
      shotId: segment.shotId,
      sequence: segment.sequence,
      segmentIndex: index,
      audioStartMs: timeline.audioStartMs[index],
      expectedMs: first ? timeline.audioStartMs[index] + first.startMs : null,
      firstWord: first?.text ?? '',
      alignedBy: shot?.narration?.alignedBy ?? '',
    }
  })
}

// ---------- 5. 误差表计算与评级 ----------

export type SyncGrade = 'green' | 'yellow' | 'red'

/** 评级：|误差| ≤50ms 绿 / ≤100ms（约 3f@30fps）黄 / 更大或漏检（null）红 */
export function gradeDelta(deltaMs: number | null): SyncGrade {
  if (deltaMs === null) return 'red'
  const abs = Math.abs(deltaMs)
  if (abs <= GRADE_GREEN_MS) return 'green'
  if (abs <= GRADE_YELLOW_MS) return 'yellow'
  return 'red'
}

export type SyncCheckEntry = {
  shotId: string
  sequence: number
  expectedMs: number | null
  /** 命中的检测语音起点（毫秒）；窗口内无可用起点时 null */
  detectedMs: number | null
  /** 检测 − 预期（毫秒，正 = 声音偏晚）；无法比对时 null */
  deltaMs: number | null
  /** skip = 该镜无词级时间戳，无法回测 */
  grade: SyncGrade | 'skip'
  firstWord: string
  alignedBy: string
}

/**
 * 预期起点 × 检测语音段的逐镜匹配（两序列均按时间升序，贪心 + 消费制）：
 * 每个预期点在 ±maxMatchMs 窗口内、且未被更早预期点消费的检测起点中取 |误差| 最小者；
 * 消费制保证两镜不会共享同一个检测起点（防止漏检被邻镜起点掩盖成假绿）。
 * expectedMs=null 的镜头输出 grade='skip'，不参与消费。
 */
export function matchOnsets(
  expected: ExpectedOnset[],
  detected: SpeechSegment[],
  options: { maxMatchMs?: number } = {},
): SyncCheckEntry[] {
  const maxMatchMs = options.maxMatchMs ?? 1500
  const onsets = detected.map((segment) => segment.startMs)
  let cursor = 0 // 已消费到的检测起点下标（时间有序：早镜头消费过的不再给晚镜头）
  const ordered = [...expected].sort((a, b) => a.audioStartMs - b.audioStartMs)
  const entries: SyncCheckEntry[] = []
  for (const item of ordered) {
    const base = {
      shotId: item.shotId,
      sequence: item.sequence,
      expectedMs: item.expectedMs,
      firstWord: item.firstWord,
      alignedBy: item.alignedBy,
    }
    if (item.expectedMs === null) {
      entries.push({ ...base, detectedMs: null, deltaMs: null, grade: 'skip' })
      continue
    }
    let bestIndex = -1
    let bestAbs = Number.POSITIVE_INFINITY
    for (let j = cursor; j < onsets.length; j += 1) {
      const delta = onsets[j] - item.expectedMs
      if (delta > maxMatchMs) break // 后面只会更晚，提前收
      const abs = Math.abs(delta)
      if (abs <= maxMatchMs && abs < bestAbs) {
        bestAbs = abs
        bestIndex = j
      }
    }
    if (bestIndex < 0) {
      entries.push({ ...base, detectedMs: null, deltaMs: null, grade: 'red' })
      continue
    }
    const deltaMs = onsets[bestIndex] - item.expectedMs
    cursor = bestIndex + 1
    entries.push({ ...base, detectedMs: onsets[bestIndex], deltaMs, grade: gradeDelta(deltaMs) })
  }
  return entries
}

export type SyncSummary = {
  green: number
  yellow: number
  red: number
  skipped: number
  /** 已匹配条目的最大绝对误差；无匹配时 null */
  maxAbsDeltaMs: number | null
  /** 总评：有红即红，无红有黄即黄，全绿为绿；一条可比对的都没有时 none */
  overall: SyncGrade | 'none'
}

export function summarize(entries: SyncCheckEntry[]): SyncSummary {
  let green = 0
  let yellow = 0
  let red = 0
  let skipped = 0
  let maxAbsDeltaMs: number | null = null
  for (const entry of entries) {
    if (entry.grade === 'skip') {
      skipped += 1
      continue
    }
    if (entry.grade === 'green') green += 1
    else if (entry.grade === 'yellow') yellow += 1
    else red += 1
    if (entry.deltaMs !== null) {
      const abs = Math.abs(entry.deltaMs)
      if (maxAbsDeltaMs === null || abs > maxAbsDeltaMs) maxAbsDeltaMs = abs
    }
  }
  const graded = green + yellow + red
  const overall: SyncSummary['overall'] = graded === 0 ? 'none' : red > 0 ? 'red' : yellow > 0 ? 'yellow' : 'green'
  return { green, yellow, red, skipped, maxAbsDeltaMs, overall }
}

// ---------- 6. Markdown 报告渲染 ----------

const GRADE_LABEL: Record<SyncGrade | 'skip', string> = {
  green: '🟢 绿',
  yellow: '🟡 黄',
  red: '🔴 红',
  skip: '⚪ 跳过',
}

/** 毫秒 → mm:ss.mmm（便于在播放器里人工定位） */
export function fmtTimeMs(ms: number): string {
  const total = Math.max(0, Math.round(ms))
  const minutes = Math.floor(total / 60000)
  const seconds = Math.floor((total % 60000) / 1000)
  const millis = total % 1000
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(millis).padStart(3, '0')}`
}

export type ReportMeta = {
  projectId: string
  projectTitle: string
  videoPath: string
  videoDurationMs: number | null
  detectedSegmentCount: number
  generatedAt: string
  /** 附加说明段（如路线 B 词级 diff 的结果），逐条渲染为独立小节 */
  extraSections?: Array<{ title: string; body: string }>
}

/** 渲染 Markdown 回测报告（写盘由 CLI 负责） */
export function renderMarkdownReport(entries: SyncCheckEntry[], summary: SyncSummary, meta: ReportMeta): string {
  const lines: string[] = []
  lines.push('# 渲后音画同步回测报告')
  lines.push('')
  lines.push(`- 项目：${meta.projectTitle}（\`${meta.projectId}\`）`)
  lines.push(`- 成片：\`${meta.videoPath}\``)
  if (meta.videoDurationMs !== null) lines.push(`- 成片时长：${fmtTimeMs(meta.videoDurationMs)}（${meta.videoDurationMs}ms）`)
  lines.push(`- 检测到语音段：${meta.detectedSegmentCount} 段`)
  lines.push(`- 生成时间：${meta.generatedAt}`)
  lines.push('')
  lines.push(`## 总评：${summary.overall === 'none' ? '⚪ 无可比对镜头' : GRADE_LABEL[summary.overall]}`)
  lines.push('')
  lines.push(`| 绿（≤${GRADE_GREEN_MS}ms） | 黄（≤${GRADE_YELLOW_MS}ms ≈3f@30fps） | 红（更大/漏检） | 跳过（无词表） | 最大误差 |`)
  lines.push('|---|---|---|---|---|')
  lines.push(
    `| ${summary.green} | ${summary.yellow} | ${summary.red} | ${summary.skipped} | ${summary.maxAbsDeltaMs === null ? '—' : `${summary.maxAbsDeltaMs}ms`} |`,
  )
  lines.push('')
  lines.push('## 每镜误差表')
  lines.push('')
  lines.push('| # | 镜头 | 预期起点 | 检测起点 | 误差 | 评级 | 首词 | 词表来源 |')
  lines.push('|---|---|---|---|---|---|---|---|')
  for (const entry of entries) {
    const expected = entry.expectedMs === null ? '—' : `${fmtTimeMs(entry.expectedMs)}`
    const detected = entry.detectedMs === null ? '—' : `${fmtTimeMs(entry.detectedMs)}`
    const delta = entry.deltaMs === null ? '—' : `${entry.deltaMs > 0 ? '+' : ''}${entry.deltaMs}ms`
    lines.push(
      `| ${entry.sequence} | \`${entry.shotId}\` | ${expected} | ${detected} | ${delta} | ${GRADE_LABEL[entry.grade]} | ${entry.firstWord || '—'} | ${entry.alignedBy || '—'} |`,
    )
  }
  lines.push('')
  lines.push('> 误差 = 检测起点 − 预期起点（正值 = 实际声音偏晚）。预期起点 = 段音轨在成片中的起点 + 镜头内首词 startMs。')
  lines.push('> 词表来源为 estimate 时首词通常从 0ms 起，误差里会混入 TTS 音频头部静音，偏黄属预期，红仍需人工复核。')
  lines.push('> 成片带 BGM 时能量检测的地板抬高，起点可能偏移；建议用 --transcribe 走转写对齐复核。')
  for (const section of meta.extraSections ?? []) {
    lines.push('')
    lines.push(`## ${section.title}`)
    lines.push('')
    lines.push(section.body)
  }
  lines.push('')
  return lines.join('\n')
}

// ---------- 7. 路线 B：全片词级时间轴与转写 diff（纯函数部分） ----------

/**
 * 把各镜词级时间戳平移到成片时间轴，拼成全片预期词表。
 * 平移量 = 该镜段音轨起点（computeSegmentTimeline().audioStartMs）。
 * xfade 交叠或 J 桥提前时相邻镜词表可能轻微交错，diff 算法不要求严格单调。
 */
export function buildExpectedWordTimeline(shots: Shot[], plan: AssemblePlan, durationsSec: number[]): NarrationWord[] {
  const timeline = computeSegmentTimeline(plan, durationsSec)
  const byId = new Map(shots.map((shot) => [shot.id, shot]))
  const result: NarrationWord[] = []
  plan.segments.forEach((segment, index) => {
    const words = byId.get(segment.shotId)?.narration?.words ?? []
    const shift = timeline.audioStartMs[index]
    for (const word of words) {
      result.push({ text: word.text, startMs: word.startMs + shift, endMs: word.endMs + shift })
    }
  })
  return result
}

const CJK_CHAR_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u

/** 词内文本归一化：去标点符号与空白、拉丁字母小写化。返回空串代表纯标点词（diff 时跳过）。 */
export function normalizeWordText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\p{P}\p{S}\s]/gu, '')
}

/**
 * 词表 → 字级时间轴：CJK 逐字拆开（时间在词内按字数线性均分），拉丁/数字词保持整词。
 * 用途：统一两侧粒度——估算词表按字（中文一字一词），whisper 转写常按词组返回，
 * 不拆粒度 diff 会大面积错配。
 */
export function explodeToCharTimeline(words: NarrationWord[]): NarrationWord[] {
  const result: NarrationWord[] = []
  for (const word of words) {
    const normalized = normalizeWordText(word.text)
    if (!normalized) continue
    const chars = [...normalized]
    const cjkCount = chars.filter((ch) => CJK_CHAR_RE.test(ch)).length
    // 纯拉丁/数字词（无 CJK 字符）整词保留
    if (cjkCount === 0) {
      result.push({ text: normalized, startMs: word.startMs, endMs: word.endMs })
      continue
    }
    // 含 CJK：逐字元拆分；连续拉丁段并为一个 token
    const tokens: string[] = []
    let latin = ''
    for (const ch of chars) {
      if (CJK_CHAR_RE.test(ch)) {
        if (latin) {
          tokens.push(latin)
          latin = ''
        }
        tokens.push(ch)
      } else {
        latin += ch
      }
    }
    if (latin) tokens.push(latin)
    const span = Math.max(0, word.endMs - word.startMs)
    tokens.forEach((token, index) => {
      const startMs = Math.round(word.startMs + (span * index) / tokens.length)
      const endMs = Math.round(word.startMs + (span * (index + 1)) / tokens.length)
      result.push({ text: token, startMs, endMs })
    })
  }
  return result
}

export type WordDiffEntry = {
  text: string
  expectedMs: number
  /** 转写侧命中的起点；未命中（漏读/错配）为 null */
  actualMs: number | null
  deltaMs: number | null
  grade: SyncGrade
}

export type WordDiffResult = {
  entries: WordDiffEntry[]
  /** 预期词中被转写命中的比例（0~1） */
  matchedRatio: number
  summary: SyncSummary
}

/** LCS 规模上限（两侧字数乘积受内存约束；4000×4000 ≈ 64MB DP 表已是上限） */
const LCS_MAX_TOKENS = 4000

/**
 * 词级 diff（路线 B 核心纯函数）：两侧先统一为字级时间轴，再按 LCS 最长公共子序列对齐
 * （容忍转写的插入/漏读/错字），匹配对输出起点误差并按同一套阈值评级；
 * 未匹配的预期字记 actualMs=null（红）。转写多出的字不产条目（不属于"预期没对上"）。
 */
export function diffWordTimelines(expected: NarrationWord[], actual: NarrationWord[]): WordDiffResult {
  const e = explodeToCharTimeline(expected)
  const a = explodeToCharTimeline(actual)
  if (e.length > LCS_MAX_TOKENS || a.length > LCS_MAX_TOKENS) {
    throw new Error(`词级 diff 规模超限（预期 ${e.length} / 转写 ${a.length}，上限 ${LCS_MAX_TOKENS}）：请分段回测`)
  }
  const m = e.length
  const n = a.length
  // LCS DP 表：dp[i][j] = e[i..] 与 a[j..] 的最长公共子序列长度
  const dp = new Uint32Array((m + 1) * (n + 1))
  const at = (i: number, j: number) => i * (n + 1) + j
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      dp[at(i, j)] =
        e[i].text === a[j].text
          ? dp[at(i + 1, j + 1)] + 1
          : Math.max(dp[at(i + 1, j)], dp[at(i, j + 1)])
    }
  }
  const entries: WordDiffEntry[] = []
  let matched = 0
  let i = 0
  let j = 0
  while (i < m) {
    if (j < n && e[i].text === a[j].text && dp[at(i, j)] === dp[at(i + 1, j + 1)] + 1) {
      const deltaMs = a[j].startMs - e[i].startMs
      entries.push({ text: e[i].text, expectedMs: e[i].startMs, actualMs: a[j].startMs, deltaMs, grade: gradeDelta(deltaMs) })
      matched += 1
      i += 1
      j += 1
    } else if (j < n && dp[at(i, j + 1)] >= dp[at(i + 1, j)]) {
      j += 1 // 转写侧多出的字：跳过，不产条目
    } else {
      entries.push({ text: e[i].text, expectedMs: e[i].startMs, actualMs: null, deltaMs: null, grade: 'red' })
      i += 1
    }
  }
  const summaryEntries: SyncCheckEntry[] = entries.map((entry, index) => ({
    shotId: '',
    sequence: index + 1,
    expectedMs: entry.expectedMs,
    detectedMs: entry.actualMs,
    deltaMs: entry.deltaMs,
    grade: entry.grade,
    firstWord: entry.text,
    alignedBy: '',
  }))
  return { entries, matchedRatio: m === 0 ? 0 : matched / m, summary: summarize(summaryEntries) }
}

/** 词级 diff 结果 → Markdown 小节正文（供 renderMarkdownReport 的 extraSections 用） */
export function renderWordDiffSection(diff: WordDiffResult, options: { maxRows?: number } = {}): string {
  const maxRows = options.maxRows ?? 40
  const lines: string[] = []
  lines.push(
    `转写命中率 ${(diff.matchedRatio * 100).toFixed(1)}%；` +
      `绿 ${diff.summary.green} / 黄 ${diff.summary.yellow} / 红 ${diff.summary.red}` +
      `${diff.summary.maxAbsDeltaMs === null ? '' : `；最大误差 ${diff.summary.maxAbsDeltaMs}ms`}`,
  )
  lines.push('')
  const problems = diff.entries.filter((entry) => entry.grade !== 'green')
  if (problems.length === 0) {
    lines.push('全部预期字命中且误差 ≤50ms。')
    return lines.join('\n')
  }
  lines.push('| 字/词 | 预期起点 | 转写起点 | 误差 | 评级 |')
  lines.push('|---|---|---|---|---|')
  for (const entry of problems.slice(0, maxRows)) {
    const actual = entry.actualMs === null ? '—（漏配）' : fmtTimeMs(entry.actualMs)
    const delta = entry.deltaMs === null ? '—' : `${entry.deltaMs > 0 ? '+' : ''}${entry.deltaMs}ms`
    lines.push(`| ${entry.text} | ${fmtTimeMs(entry.expectedMs)} | ${actual} | ${delta} | ${GRADE_LABEL[entry.grade]} |`)
  }
  if (problems.length > maxRows) lines.push(`| … 其余 ${problems.length - maxRows} 条略 | | | | |`)
  return lines.join('\n')
}
