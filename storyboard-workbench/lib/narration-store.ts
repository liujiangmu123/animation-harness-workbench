import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import {
  GenerationTaskSchema,
  ShotNarrationSchema,
  type GenerationTask,
  type NarrationWord,
  type Project,
  type ShotNarration,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { findAsset } from '@/lib/asset-store'
import { atomicWriteJson, getProject, getProjectDir, readDesign, readMotion, readStyleMeta, updateProject } from '@/lib/project-store'
import { getProviderConfig } from '@/lib/settings-store'
import { ensureTaskFolders, listTasks } from '@/lib/task-store'
import { resolveInside, safeId } from '@/lib/path-safety'

// ---------- 估算回退（无语音 API 时的词级时间戳） ----------

/** 标点停顿分级基准（毫秒，词级同步工艺调研 §5.2 校准）：
 *  句号/问号/叹号 360、分号/冒号 240、逗号/顿号 180、破折号/省略号 350。
 *  基准值为常速语音口径，estimateWordTimings 会随 durationMs 整体缩放（停顿只占时间不产生词条）。 */
const SENTENCE_PAUSE_MS = 360
const CLAUSE_PAUSE_MS = 240
const COMMA_PAUSE_MS = 180
const DASH_PAUSE_MS = 350

const SENTENCE_PAUSE = new Set(['。', '．', '.', '？', '?', '！', '!'])
const CLAUSE_PAUSE = new Set(['；', ';', '：', ':'])
const COMMA_PAUSE = new Set(['，', ',', '、'])
const DASH_PAUSE = new Set(['…', '—', '–', '―'])

/** 语速自适应缩放后单个停顿的保底毫秒数：短于约 60ms 的停顿听感上不存在，
 *  也会让意群切分（splitPhrases）失去停顿信号，因此压缩时停顿不被压到此值以下。 */
const PAUSE_FLOOR_MS = 60

/** 中文旁白经验语速约 4~5 字/秒：每音节 220ms（估算权重单位 = 音节，一个汉字一个音节） */
export const ESTIMATE_MS_PER_UNIT = 220

type TimingUnit = { kind: 'word'; text: string; weight: number } | { kind: 'pause'; baseMs: number }

/** 标点 → 停顿基准毫秒；非停顿标点返回 null（括号/引号等不计时长） */
function pauseMsFor(token: string): number | null {
  if (SENTENCE_PAUSE.has(token)) return SENTENCE_PAUSE_MS
  if (CLAUSE_PAUSE.has(token)) return CLAUSE_PAUSE_MS
  if (COMMA_PAUSE.has(token)) return COMMA_PAUSE_MS
  if (DASH_PAUSE.has(token)) return DASH_PAUSE_MS
  return null
}

/** 数字串按中文量词读法估音节数（18 → 十八 = 2、205 → 二百零五 = 4、1998 → 一千九百九十八 = 7）。
 *  简化规则：非零数字各 1 音节，个位以外每位再加 1 个单位音节（十/百/千/万…），
 *  中间连续零合读一声「零」，首位「一十X」按口语省读「一」。目前仅百分数走量词读法。 */
function chineseQuantitySyllables(digits: string): number {
  const stripped = digits.replace(/^0+/, '')
  if (!stripped) return 1 // 全零：读「零」
  let count = 0
  let pendingZero = false
  for (let i = 0; i < stripped.length; i++) {
    const digit = stripped[i]
    const place = stripped.length - 1 - i // 0=个位 1=十位 2=百位…
    if (digit === '0') {
      pendingZero = true
      continue
    }
    if (pendingZero) {
      count += 1 // 中间的零合读一声「零」
      pendingZero = false
    }
    if (!(i === 0 && digit === '1' && place === 1)) count += 1 // 数字本身；「一十X」口语省「一」
    if (place > 0) count += 1 // 单位音节（简化：个位以外每位一个）
  }
  return Math.max(1, count)
}

/** 英文单词按元音团简易计数估音节（优于按字母长度）：
 *  连续元音（含 y）算一个音节核；结尾哑音 e（make/time）减一，但 -le 结尾除外（table）；
 *  无元音串与 ≤4 字母的全大写缩写按逐字母读（"AI" → 2、"GDP" → 3）。 */
function englishSyllables(letters: string): number {
  if (letters.length <= 4 && /^[A-Z]+$/.test(letters)) return letters.length
  const lower = letters.toLowerCase()
  let groups = (lower.match(/[aeiouy]+/g) ?? []).length
  if (groups === 0) return letters.length
  if (groups > 1 && /e$/.test(lower) && !/le$/.test(lower)) groups -= 1
  return Math.max(1, groups)
}

/** 词 token 的音节权重（数字串按读法展开估长）：
 *  - 纯数字串按逐位读法（"1998" 读一九九八 = 4 音节），小数按「整数位数 + 点 + 小数位数」（"3.5" 读三点五 = 3）；
 *  - 带 % 的数字读作「百分之X」：3（百分之）+ 量词读法音节（"18%" 读百分之十八 = 5）；
 *  - 拉丁字母按元音团估音节；混合 token（如 "MP3"）按字母段/数字段分别累加。 */
function wordSyllables(token: string): number {
  const percent = /[%％]$/.test(token)
  const body = percent ? token.slice(0, -1) : token
  const decimal = body.match(/^(\d+)[.．](\d+)$/)
  if (percent && (decimal || /^\d+$/.test(body))) {
    const intPart = decimal ? decimal[1] : body
    const decPart = decimal ? decimal[2] : ''
    return 3 + chineseQuantitySyllables(intPart) + (decPart ? 1 + decPart.length : 0)
  }
  if (decimal) return decimal[1].length + 1 + decimal[2].length
  if (/^\d+$/.test(body)) return body.length
  let syllables = 0
  for (const segment of body.matchAll(/[A-Za-z]+|\d+/g)) {
    syllables += /^\d/.test(segment[0]) ? segment[0].length : englishSyllables(segment[0])
  }
  return Math.max(1, syllables)
}

/** 台词切分：中文（及其他非拉丁文字）逐字（一字一音节）、连续拉丁字母/数字为一词
 *  （允许小数点与结尾百分号，"3.5%" 为一个词）、空白忽略、
 *  标点归并为分级停顿（连续标点合并取最大基准值）、其余符号不计时长。 */
function tokenize(text: string): TimingUnit[] {
  const units: TimingUnit[] = []
  // 三段词形：数字(可带小数)+百分号 ｜ 一般字母数字串(可带小数段) ｜ 空白 ｜ 其余单字符
  for (const match of text.matchAll(/\d+(?:[.．]\d+)?[%％]|[A-Za-z0-9]+(?:[.．]\d+)*|\s+|./gsu)) {
    const token = match[0]
    if (/^[A-Za-z0-9]/.test(token)) {
      units.push({ kind: 'word', text: token, weight: wordSyllables(token) })
      continue
    }
    if (/^\s+$/.test(token)) continue
    const pauseMs = pauseMsFor(token)
    if (pauseMs !== null) {
      const last = units[units.length - 1]
      if (last && last.kind === 'pause') last.baseMs = Math.max(last.baseMs, pauseMs)
      else units.push({ kind: 'pause', baseMs: pauseMs })
      continue
    }
    if (/[\p{P}\p{S}]/u.test(token)) continue
    units.push({ kind: 'word', text: token, weight: 1 })
  }
  return units
}

/** 无 API 的词级时间戳估算：音节加权 + 标点分级停顿，总时长归一到 durationMs。
 *  语速自适应：总时长约束下音节与停顿整体缩放，但单个停顿保底 PAUSE_FLOOR_MS；
 *  极端压缩下保底会吃光词预算时，放弃保底退回纯比例压缩以保证不超时。
 *  输出保证整数毫秒、单调不减、最后一个 endMs ≤ durationMs。 */
export function estimateWordTimings(text: string, durationMs: number): NarrationWord[] {
  const units = tokenize(text)
  let wordWeight = 0
  let pauseBaseMs = 0
  for (const unit of units) {
    if (unit.kind === 'word') wordWeight += unit.weight
    else pauseBaseMs += unit.baseMs
  }
  if (wordWeight <= 0) return []
  const safeDuration = Math.max(0, Math.floor(durationMs))
  // 名义时长（常速）→ 缩放系数：durationMs 更短则整体加快，更长则放慢
  const scale = safeDuration / (wordWeight * ESTIMATE_MS_PER_UNIT + pauseBaseMs)
  const scaledPause = (baseMs: number) => Math.max(PAUSE_FLOOR_MS, baseMs * scale)
  let pauseTotal = 0
  for (const unit of units) if (unit.kind === 'pause') pauseTotal += scaledPause(unit.baseMs)
  const usePauseFloor = safeDuration - pauseTotal > 0
  if (!usePauseFloor) pauseTotal = pauseBaseMs * scale
  const msPerSyllable = (safeDuration - pauseTotal) / wordWeight
  const result: NarrationWord[] = []
  let cursor = 0
  let previousEnd = 0
  for (const unit of units) {
    if (unit.kind === 'pause') {
      cursor += usePauseFloor ? scaledPause(unit.baseMs) : unit.baseMs * scale
      continue
    }
    const startMs = Math.min(Math.max(previousEnd, Math.round(cursor)), safeDuration)
    cursor += msPerSyllable * unit.weight
    const endMs = Math.min(Math.max(startMs, Math.round(cursor)), safeDuration)
    result.push({ text: unit.text, startMs, endMs })
    previousEnd = endMs
  }
  return result
}

/** 完全没有音频时长可用时的兜底：音节数 × 220ms + 分级停顿基准值（毫秒） */
export function estimateDurationMs(text: string): number {
  let total = 0
  for (const unit of tokenize(text)) total += unit.kind === 'word' ? unit.weight * ESTIMATE_MS_PER_UNIT : unit.baseMs
  return Math.round(total)
}

// ---------- 意群切分（供本地校验与 UI 消费的纯函数） ----------

/** 相邻词间隙超过此值视为停顿信号 = 意群边界（调研 §5.2：>400ms 即停顿） */
const PHRASE_GAP_MS = 400

/** 触发意群切分的句读标点（API 转写词常自带标点，如「你好，」「world.」）；
 *  排除数字前的小数点与冒号（"3.5"、"18:30" 不是句读）。 */
const PHRASE_PUNCT_RE = /[，。、！？；…,!?;]|[：:](?!\d)|\.(?!\d)/

/** 把词级时间戳聚合为意群（phrase）。切分规则：
 *  1. 相邻词间隙 >400ms 处切分（长停顿 = 意群边界）；
 *  2. 词文本含句读标点时在该词之后切分；
 *  3. 每个意群至少 1 词；text 为成员词文本顺序拼接（相邻拉丁词之间补空格防粘连）。
 *  纯函数：不修改入参；空词表返回空数组。 */
export function splitPhrases(words: NarrationWord[]): Array<{ startMs: number; endMs: number; text: string; wordCount: number }> {
  const phrases: Array<{ startMs: number; endMs: number; text: string; wordCount: number }> = []
  let bucket: NarrationWord[] = []
  const flush = () => {
    if (bucket.length === 0) return
    let text = ''
    for (const word of bucket) {
      if (text && /[A-Za-z0-9]$/.test(text) && /^[A-Za-z0-9]/.test(word.text)) text += ' '
      text += word.text
    }
    phrases.push({
      startMs: bucket[0].startMs,
      endMs: bucket[bucket.length - 1].endMs,
      text,
      wordCount: bucket.length,
    })
    bucket = []
  }
  for (let i = 0; i < words.length; i++) {
    bucket.push(words[i])
    const next = words[i + 1]
    if (PHRASE_PUNCT_RE.test(words[i].text) || (next !== undefined && next.startMs - words[i].endMs > PHRASE_GAP_MS)) flush()
  }
  flush()
  return phrases
}

// ---------- 对齐质检（词级时间戳可信度评估） ----------

/** 首词起点上限：配音音频开头不应有超长静音（超过多半是对齐漂移） */
const AUDIT_FIRST_START_MAX_MS = 1500
/** 末词终点与音频总时长的相对偏差上限（15%） */
const AUDIT_TAIL_DEVIATION_RATIO = 0.15
/** 单词合理时长域：短于 60ms 听感上不存在，长于 2500ms 多半是漂移或吞词 */
const AUDIT_WORD_MIN_MS = 60
const AUDIT_WORD_MAX_MS = 2500
/** 词总时长 / 音频时长的覆盖率下限：低于 40% 说明大段音频没有词覆盖 */
const AUDIT_MIN_COVERAGE_RATIO = 0.4

/** 词级时间戳质检（纯函数）。分级语义：
 *  - bad：结构不可信，调用方应弃用该词表（时间非单调/相互重叠、末词终点与 durationMs
 *    偏差 >15%、覆盖率 <40%、词表为空或 durationMs 非法）；
 *  - warn：可用但有瑕疵（首词起点 >1500ms、存在超出 60~2500ms 合理域的词）；
 *  - ok：全部通过，issues 为空。 */
export function auditWordTimings(words: NarrationWord[], durationMs: number): { level: 'ok' | 'warn' | 'bad'; issues: string[] } {
  const badIssues: string[] = []
  const warnIssues: string[] = []
  if (words.length === 0) badIssues.push('词表为空')
  if (!Number.isFinite(durationMs) || durationMs <= 0) badIssues.push(`音频时长非法（${durationMs}ms）`)
  if (badIssues.length > 0) return { level: 'bad', issues: badIssues }

  for (let i = 0; i < words.length; i++) {
    const word = words[i]
    if (word.startMs < 0 || word.endMs < word.startMs || (i > 0 && word.startMs < words[i - 1].endMs)) {
      badIssues.push(`第 ${i + 1} 个词「${word.text}」时间非单调或与前词重叠`)
      break // 一处失序即整表不可信，无需继续枚举
    }
  }

  const lastEndMs = words[words.length - 1].endMs
  const tailDeviation = Math.abs(lastEndMs - durationMs) / durationMs
  if (tailDeviation > AUDIT_TAIL_DEVIATION_RATIO) {
    badIssues.push(`末词终点 ${lastEndMs}ms 与音频时长 ${durationMs}ms 偏差 ${Math.round(tailDeviation * 100)}%（>15%）`)
  }

  let coveredMs = 0
  let outOfRangeCount = 0
  for (const word of words) {
    const wordMs = Math.max(0, word.endMs - word.startMs)
    coveredMs += wordMs
    if (wordMs < AUDIT_WORD_MIN_MS || wordMs > AUDIT_WORD_MAX_MS) outOfRangeCount += 1
  }
  const coverage = coveredMs / durationMs
  if (coverage < AUDIT_MIN_COVERAGE_RATIO) badIssues.push(`词覆盖率 ${Math.round(coverage * 100)}%（<40%）`)

  if (words[0].startMs > AUDIT_FIRST_START_MAX_MS) warnIssues.push(`首词起点 ${words[0].startMs}ms（>1500ms）`)
  if (outOfRangeCount > 0) warnIssues.push(`${outOfRangeCount} 个词时长超出 60~2500ms 合理域`)

  if (badIssues.length > 0) return { level: 'bad', issues: [...badIssues, ...warnIssues] }
  if (warnIssues.length > 0) return { level: 'warn', issues: warnIssues }
  return { level: 'ok', issues: [] }
}

// ---------- 转写对齐（OpenAI 兼容 /audio/transcriptions） ----------

function mimeForAudioName(fileName: string): string {
  const lower = fileName.toLowerCase()
  if (lower.endsWith('.wav')) return 'audio/wav'
  if (lower.endsWith('.ogg')) return 'audio/ogg'
  if (lower.endsWith('.flac')) return 'audio/flac'
  if (lower.endsWith('.m4a') || lower.endsWith('.mp4')) return 'audio/mp4'
  if (lower.endsWith('.weba') || lower.endsWith('.webm')) return 'audio/webm'
  return 'audio/mpeg'
}

type SpeechProviderConfig = { baseUrl: string; model: string; apiKey: string; voice?: string; transcribeModel?: string }

export async function getSpeechProvider(): Promise<SpeechProviderConfig> {
  return (await getProviderConfig('speech')) as SpeechProviderConfig
}

/** 调语音服务做词级转写对齐；服务未配置、请求失败或返回无词级信息时返回 null（调用方回退估算）。 */
export async function transcribeAlign(
  audio: Buffer,
  fileName: string,
  text: string,
  options: { timeoutMs?: number } = {},
): Promise<{ words: NarrationWord[]; durationMs?: number } | null> {
  try {
    const provider = await getSpeechProvider()
    if (!provider.apiKey || !provider.baseUrl) return null
    const form = new FormData()
    form.append('file', new Blob([new Uint8Array(audio)], { type: mimeForAudioName(fileName) }), fileName)
    form.append('model', provider.transcribeModel || 'whisper-1')
    form.append('response_format', 'verbose_json')
    form.append('timestamp_granularities[]', 'word')
    // 已知台词作为提示词提升转写与对齐质量（whisper prompt 上限约 224 token，截断即可）
    if (text.trim()) form.append('prompt', text.trim().slice(0, 600))
    const response = await fetch(`${provider.baseUrl.replace(/\/+$/, '')}/audio/transcriptions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${provider.apiKey}` },
      body: form,
      signal: AbortSignal.timeout(options.timeoutMs ?? 30_000),
    })
    if (!response.ok) return null
    const payload = (await response.json()) as { duration?: unknown; words?: Array<{ word?: unknown; start?: unknown; end?: unknown }> }
    if (!Array.isArray(payload.words)) return null
    const words: NarrationWord[] = []
    for (const raw of payload.words) {
      const wordText = typeof raw?.word === 'string' ? raw.word.trim() : ''
      const start = Number(raw?.start)
      const end = Number(raw?.end)
      if (!wordText || !Number.isFinite(start) || !Number.isFinite(end)) continue
      const startMs = Math.max(0, Math.round(start * 1000))
      const endMs = Math.max(startMs, Math.round(end * 1000))
      words.push({ text: wordText, startMs, endMs })
    }
    if (words.length === 0) return null
    const durationSec = Number(payload.duration)
    return { words, durationMs: Number.isFinite(durationSec) && durationSec > 0 ? Math.round(durationSec * 1000) : undefined }
  } catch {
    return null
  }
}

// ---------- ffprobe 时长探测 ----------

/** 用 ffprobe 读音频真实时长（毫秒）；未安装或解析失败返回 null。 */
export function probeDurationMs(absolutePath: string): Promise<number | null> {
  return new Promise((resolve) => {
    try {
      execFile(
        'ffprobe',
        ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', absolutePath],
        { windowsHide: true, encoding: 'utf8', signal: AbortSignal.timeout(15_000) },
        (error, stdout) => {
          if (error) return resolve(null)
          const seconds = Number.parseFloat(String(stdout).trim())
          resolve(Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds * 1000) : null)
        },
      )
    } catch {
      resolve(null)
    }
  })
}

// ---------- 镜头配音读写 ----------

function requireShot(project: Project, shotId: string) {
  const shot = project.shots.find((item) => item.id === shotId)
  if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)
  return shot
}

/** 合并写回 shot.narration（ShotNarrationSchema 兜底缺省值与合法性） */
export async function applyNarration(projectId: string, shotId: string, patch: Partial<ShotNarration>): Promise<Project> {
  const project = await getProject(projectId)
  const shot = requireShot(project, shotId)
  const narration = ShotNarrationSchema.parse({ ...(shot.narration ?? {}), ...patch })
  return updateProject(projectId, {
    shots: project.shots.map((item) => (item.id === shotId ? { ...item, narration } : item)),
  })
}

/** 对镜头已有配音做词级对齐：先试转写 API（alignedBy='api'），失败回退估算（alignedBy='estimate'）。 */
export async function alignShotNarration(projectId: string, shotId: string): Promise<Project> {
  const project = await getProject(projectId)
  const shot = requireShot(project, shotId)
  const narration = shot.narration
  if (!narration?.assetId) throw new AppError('NARRATION_AUDIO_MISSING', '该镜头还没有配音音频，请先生成或上传', 400)
  const { asset, absolutePath } = await findAsset(projectId, narration.assetId)
  const audio = await readFile(absolutePath)

  const aligned = await transcribeAlign(audio, asset.fileName, shot.scriptText)
  if (aligned) {
    const lastEnd = aligned.words[aligned.words.length - 1]?.endMs ?? 0
    const durationMs =
      aligned.durationMs ?? (narration.durationMs > 0 ? narration.durationMs : (await probeDurationMs(absolutePath)) ?? lastEnd)
    // API 词表先过质检：bad（失序/漂移/覆盖不足）时弃用，落到下方估算回退（与转写失败同路径）
    if (auditWordTimings(aligned.words, durationMs).level !== 'bad') {
      return applyNarration(projectId, shotId, {
        words: aligned.words,
        durationMs,
        alignedBy: 'api',
        textSnapshot: shot.scriptText,
      })
    }
  }

  const durationMs = narration.durationMs > 0 ? narration.durationMs : ((await probeDurationMs(absolutePath)) ?? 0)
  if (durationMs <= 0) {
    throw new AppError(
      'NARRATION_DURATION_UNKNOWN',
      '无法确定配音时长：转写服务不可用且 ffprobe 未检测到音频时长，请安装 FFmpeg 后重试',
      500,
    )
  }
  return applyNarration(projectId, shotId, {
    words: estimateWordTimings(shot.scriptText, durationMs),
    durationMs,
    alignedBy: 'estimate',
    textSnapshot: shot.scriptText,
  })
}

/** 把配音真实时长批量写入镜头 durationSec：clamp(round1((durationMs + tailMs) / 1000), 0.5, 600)。 */
export async function syncShotDurations(projectId: string, shotIds?: string[]): Promise<Project> {
  const project = await getProject(projectId)
  const target = shotIds && shotIds.length > 0 ? new Set(shotIds) : null
  const shots = project.shots.map((shot) => {
    if (target && !target.has(shot.id)) return shot
    const narration = shot.narration
    if (!narration || narration.durationMs <= 0) return shot
    const durationSec = Math.min(600, Math.max(0.5, Math.round((narration.durationMs + narration.tailMs) / 100) / 10))
    return { ...shot, durationSec }
  })
  return updateProject(projectId, { shots })
}

// ---------- TTS 任务创建 ----------

/** 为镜头创建 TTS 配音任务（不走 createTasks：它会跳过 manual 镜头且 executor 跟随 generationMethod）。 */
export async function createTtsTask(projectId: string, shotId: string, voice?: string): Promise<GenerationTask> {
  const project = await getProject(projectId)
  const shot = requireShot(project, shotId)
  if (!shot.scriptText.trim()) throw new AppError('SCRIPT_TEXT_EMPTY', '该镜头台词为空，无法生成配音', 400)
  const existing = await listTasks(projectId)
  if (existing.some((task) => task.shotId === shotId && task.executor === 'tts' && (task.status === 'pending' || task.status === 'running'))) {
    throw new AppError('TTS_TASK_IN_FLIGHT', '该镜头已有配音任务在排队或执行中', 409)
  }
  const design = await readDesign(projectId)
  const motion = await readMotion(projectId)
  const styleMeta = await readStyleMeta(projectId)
  const id = `task_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  // 音色随 narration 快照携带（TaskInputSchema 会剥离未知顶层字段，narration.voice 不会丢）
  const narrationSnapshot = ShotNarrationSchema.parse({ ...(shot.narration ?? {}), ...(voice?.trim() ? { voice: voice.trim() } : {}) })
  const task = GenerationTaskSchema.parse({
    version: '1.0',
    id,
    projectId,
    shotId,
    kind: 'asset',
    executor: 'tts',
    status: 'pending',
    progress: 0,
    attempt: 0,
    maxAttempts: 3,
    input: {
      aspectRatio: project.aspectRatio,
      durationSec: shot.durationSec,
      rollType: shot.rollType,
      mediaType: shot.mediaType,
      scriptText: shot.scriptText,
      visualPrompt: shot.visualPrompt,
      notes: shot.notes,
      design,
      motion,
      shotMotion: shot.motion,
      style: styleMeta ?? undefined,
      narration: narrationSnapshot,
      beats: shot.beats,
      referenceAssets: [],
    },
    createdAt: new Date().toISOString(),
  })
  await ensureTaskFolders(projectId)
  await atomicWriteJson(resolveInside(getProjectDir(projectId), 'tasks', 'pending', `${safeId(id)}.json`), task)
  return task
}
