import type { Project, Shot } from '@/lib/contracts'

export type PacingAudience = 'children' | 'general' | 'professional'
export type PacingPlatform = 'douyin' | 'bilibili' | 'wechat' | 'xiaohongshu' | 'none'
export type PacingLevel = 'error' | 'warn' | 'info'

export type Finding = {
  id: string
  level: PacingLevel
  /** 1 起、按分镜表当前顺序的镜头号；全片级发现不带 */
  shotSequence?: number
  title: string
  detail: string
  suggestedDurationSec?: number
}

export type PacingStats = {
  totalSec: number
  speechSec: number
  speechRatio: number
  shotCount: number
  avgShotSec: number
  /** 口播可朗读性得分 0-100（启发式，公式见 computeReadabilityScore） */
  readabilityScore: number
  longestGapSec?: number
}

export type PacingReport = { findings: Finding[]; stats: PacingStats }
export type AnalyzeOptions = { platform?: PacingPlatform; audience?: PacingAudience }
export type PlatformBudget = { label: string; idealSec: number; hardSec: number }

/** 中文口播舒适区约 240-300 字/分钟；儿童向更慢、专业快讲更快（字/秒） */
export const SPEECH_RATES: Record<PacingAudience, number> = { children: 3.5, general: 4.5, professional: 5 }

export const AUDIENCE_LABELS: Record<PacingAudience, string> = { children: '儿童', general: '大众', professional: '专业' }

export const PLATFORM_BUDGETS: Record<PacingPlatform, PlatformBudget> = {
  douyin: { label: '抖音', idealSec: 60, hardSec: 180 },
  bilibili: { label: 'B站', idealSec: 600, hardSec: 1800 },
  wechat: { label: '视频号', idealSec: 180, hardSec: 600 },
  xiaohongshu: { label: '小红书', idealSec: 90, hardSec: 600 },
  none: { label: '不限', idealSec: Infinity, hardSec: Infinity },
}

export const SPEECH_BUFFER_SEC = 0.6
export const OVERLOAD_TOLERANCE = 1.15
export const IDLE_RATIO = 0.5
export const IDLE_MIN_SEC = 3
export const HOOK_MAX_SEC = 5
export const INTEREST_GAP_SEC = 20
export const MONOTONE_RUN = 4
export const MONOTONE_MIN_SEC = 3
export const SUGGEST_MIN_SEC = 1
export const SUGGEST_MAX_SEC = 600

const STRONG_INTEREST_ROLES = new Set(['analogy', 'evidence', 'hook'])
const LEVEL_RANK: Record<PacingLevel, number> = { error: 0, warn: 1, info: 2 }
const CJK_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

function fmtSec(value: number): string {
  return String(round1(value))
}

/** 宽容读取叙事角色：science 缺失或结构异常时一律视为无角色 */
function roleOf(shot: Shot): string {
  const role: unknown = shot.science?.narrativeRole
  return typeof role === 'string' ? role : ''
}

/** 口播有效字数：CJK 每字记 1，连续拉丁字母/数字串每串记 1.5（读英文单词较慢），标点空白忽略 */
export function countSpeechUnits(text: string): number {
  if (!text) return 0
  let units = 0
  for (const char of text) if (CJK_RE.test(char)) units += 1
  const latinRuns = text.match(/[A-Za-z0-9]+/g)
  if (latinRuns) units += latinRuns.length * 1.5
  return units
}

export function estimateSpeechSeconds(text: string, audience: PacingAudience = 'general'): number {
  const units = countSpeechUnits(text)
  if (units <= 0) return 0
  return round1(units / SPEECH_RATES[audience])
}

/** 有台词镜头的建议时长：口播秒数 + 换气缓冲，钳制到 [1, 600] 后向上取 0.5 步进（十分位整数运算避免浮点误差）；无台词返回 null */
export function suggestedDurationSec(shot: Pick<Shot, 'scriptText'>, audience: PacingAudience = 'general'): number | null {
  const speechSec = estimateSpeechSeconds(shot.scriptText, audience)
  if (speechSec <= 0) return null
  const tenths = Math.round(speechSec * 10) + Math.round(SPEECH_BUFFER_SEC * 10)
  const clamped = Math.min(Math.max(tenths, SUGGEST_MIN_SEC * 10), SUGGEST_MAX_SEC * 10)
  return Math.min(Math.ceil(clamped / 5) * 5, SUGGEST_MAX_SEC * 10) / 10
}

// ---------------------------------------------------------------------------
// 剪辑节奏统计（V2）：ASL / 标准差 / 变异系数 / 脉冲模式串
// ---------------------------------------------------------------------------

/** 短镜头判定：时长 < ASL × 0.7 */
export const RHYTHM_SHORT_RATIO = 0.7
/** 长镜头判定：时长 > ASL × 1.4 */
export const RHYTHM_LONG_RATIO = 1.4
/** 脉冲僵直判定：变异系数 CV 低于该值即近乎等长 */
export const RHYTHM_FLAT_CV = 0.15
/** 锯齿失控判定：变异系数 CV 高于该值即忽长忽短无模式 */
export const RHYTHM_CHAOTIC_CV = 0.9
/** rhythm-flat 最少镜头数：镜头太少时「均匀」是常态，不值得报 */
export const RHYTHM_MIN_SHOTS = 5

/**
 * 平台典型 ASL（平均镜头时长）经验参考区间（秒）。
 * 经验来源：短视频信息流普遍 2-4 秒快切、B站中长视频 4-8 秒；
 * 院线参照系为 Cutting 等人对 1935-2010 年好莱坞片的统计——当代片 ASL 已降到 4 秒以下。
 * 仅是经验参考、不是硬性标准，偏离只出 info 提示。
 */
export const PLATFORM_ASL_REFERENCES: Partial<Record<PacingPlatform, { min: number; max: number }>> = {
  douyin: { min: 2, max: 4 },
  bilibili: { min: 4, max: 8 },
}

export type CutRhythm = {
  /** ASL：平均镜头时长（秒，1 位小数） */
  asl: number
  /** 时长总体标准差（秒，1 位小数） */
  stdDev: number
  /** 变异系数 = 标准差 / ASL（无量纲，2 位小数） */
  cv: number
  /** 脉冲模式串：每镜按 短/中/长 归档后拼接，如「长短短长短短」 */
  pattern: string
  /** 脉冲僵直：全部为「中」且 CV < RHYTHM_FLAT_CV */
  flat: boolean
  /** 锯齿失控：CV > RHYTHM_CHAOTIC_CV */
  chaotic: boolean
}

/** 剪辑节奏统计：ASL、标准差、变异系数与长短脉冲模式串（短/长阈值随均值自适应） */
export function analyzeCutRhythm(shots: Array<Pick<Shot, 'durationSec'>>): CutRhythm {
  if (shots.length === 0) return { asl: 0, stdDev: 0, cv: 0, pattern: '', flat: false, chaotic: false }
  const durations = shots.map((shot) => shot.durationSec)
  const mean = durations.reduce((sum, value) => sum + value, 0) / durations.length
  const variance = durations.reduce((sum, value) => sum + (value - mean) ** 2, 0) / durations.length
  const stdDev = Math.sqrt(variance)
  const cv = mean > 0 ? Math.round((stdDev / mean) * 100) / 100 : 0
  const buckets = durations.map((value) =>
    value < mean * RHYTHM_SHORT_RATIO ? '短' : value > mean * RHYTHM_LONG_RATIO ? '长' : '中',
  )
  return {
    asl: round1(mean),
    stdDev: round1(stdDev),
    cv,
    pattern: buckets.join(''),
    flat: cv < RHYTHM_FLAT_CV && buckets.every((bucket) => bucket === '中'),
    chaotic: cv > RHYTHM_CHAOTIC_CV,
  }
}

// ---------------------------------------------------------------------------
// 台词口语化检查（V2）：书面语词表 / 长句 / 裸数字 / 念不出的内容
// ---------------------------------------------------------------------------

/** 单句口播字数上限（以。！？!?分割计）：超过就一口气念不完 */
export const SENTENCE_MAX_UNITS = 35

export type BookishPhrase = {
  /** 书面语原词 */
  written: string
  /** 口播替代建议 */
  spoken: string
  /** 可选精确匹配（用于「即/且」等易误伤的单字连词）；缺省按子串匹配 */
  re?: RegExp
}

/** 书面语 → 口播替代对照表：口播脚本常见「文章腔」，念出来会显得端着 */
export const BOOKISH_PHRASES: ReadonlyArray<BookishPhrase> = [
  { written: '综上所述', spoken: '所以说' },
  { written: '由此可见', spoken: '所以你看' },
  { written: '众所周知', spoken: '大家都知道' },
  { written: '与此同时', spoken: '这时候' },
  { written: '换言之', spoken: '换句话说' },
  { written: '首先', spoken: '先说' },
  { written: '其次', spoken: '然后' },
  { written: '再次', spoken: '接着' },
  { written: '此外', spoken: '另外' },
  { written: '然而', spoken: '但是' },
  { written: '因此', spoken: '所以' },
  { written: '因而', spoken: '所以' },
  { written: '由于', spoken: '因为' },
  { written: '倘若', spoken: '如果' },
  { written: '其中', spoken: '这里面' },
  { written: '即可', spoken: '就行' },
  { written: '即', spoken: '也就是', re: /(?<![立随当旋])即(?![使将刻便兴可日时期])/ },
  { written: '亦', spoken: '也' },
  { written: '且', spoken: '而且', re: /(?<![而并暂姑况尚])且(?![慢])/ },
  { written: '进行了', spoken: '做了' },
  { written: '进行', spoken: '做', re: /进行(?![了曲])/ },
  { written: '得以', spoken: '才能' },
  { written: '基于上述', spoken: '照前面说的' },
  { written: '基于', spoken: '根据', re: /基于(?!上述)/ },
  { written: '上述', spoken: '前面说的', re: /(?<!基于)上述/ },
  { written: '旨在', spoken: '是为了' },
  { written: '并非', spoken: '不是' },
  { written: '笔者', spoken: '我' },
  { written: '之际', spoken: '的时候' },
  { written: '愈发', spoken: '越来越' },
  { written: '极为', spoken: '特别' },
  { written: '诸多', spoken: '很多' },
  { written: '据悉', spoken: '听说' },
]

const URL_RE = /(?:https?:\/\/|www\.)[\w\-./?%&=#:+~]+/gi
const BRACKET_RE = /[（(][^（）()]+[）)]|[【\[][^【】\[\]]+[】\]]/
const LATIN_RUN_RE = /[A-Za-z][A-Za-z0-9_\-./]{11,}/
const BARE_NUMBER_RE = /\d{5,}/g

/** 大数字的量级化建议：123456 → 「约 12 万」 */
function approximateNumber(raw: string): string {
  const value = Number(raw)
  if (!Number.isFinite(value)) return '约 X 万'
  if (value >= 1e8) return `约 ${Math.round(value / 1e8)} 亿`
  return `约 ${Math.round(value / 1e4)} 万`
}

/**
 * 台词口语化检查：书面语命中、单句过长、裸大数字、念不出的内容（网址/括号残留/英文长串）。
 * 返回的 findings 与 analyzeProject 同构；analyzeProject 会并入并统一排序，也可独立调用。
 */
export function lintSpokenLanguage(shots: Array<Pick<Shot, 'scriptText'>>, audience: PacingAudience = 'general'): Finding[] {
  const findings: Finding[] = []
  shots.forEach((shot, index) => {
    const sequence = index + 1
    const text = shot.scriptText
    if (!text || text.trim() === '') return

    const bookishHits = BOOKISH_PHRASES.filter((entry) => (entry.re ? entry.re.test(text) : text.includes(entry.written)))
    if (bookishHits.length > 0) {
      const pairs = bookishHits.map((entry) => `「${entry.written}」→「${entry.spoken}」`).join('、')
      findings.push({
        id: `bookish-phrase-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '台词书面腔',
        detail: `台词命中书面语 ${bookishHits.length} 处：${pairs}。口播念出来会显得端着，建议换成口语说法。`,
      })
    }

    const sentences = text
      .split(/[。！？!?\n]/)
      .map((part) => part.trim())
      .filter((part) => part !== '')
    const overUnits = sentences.map((sentence) => countSpeechUnits(sentence)).filter((units) => units > SENTENCE_MAX_UNITS)
    if (overUnits.length > 0) {
      const maxUnits = Math.max(...overUnits)
      const breathSec = fmtSec(round1(maxUnits / SPEECH_RATES[audience]))
      findings.push({
        id: `sentence-too-long-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '单句过长',
        detail: `${overUnits.length > 1 ? `有 ${overUnits.length} 句超过 ${SENTENCE_MAX_UNITS} 字，` : ''}最长一句约 ${Math.round(maxUnits)} 字，按${AUDIENCE_LABELS[audience]}语速要一口气念 ${breathSec} 秒，念不完也听不清。建议拆成两句，或把中间的逗号改成句号。`,
      })
    }

    const bareNumbers = text.match(BARE_NUMBER_RE) ?? []
    if (bareNumbers.length > 0) {
      findings.push({
        id: `number-unreadable-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '数字不好念',
        detail: `台词包含 ${bareNumbers.length} 处裸数字（如「${bareNumbers[0] ?? ''}」），口播念不顺、观众也记不住。建议改成量级说法（${approximateNumber(bareNumbers[0] ?? '')}）或用参照物类比。`,
      })
    }

    const urls = text.match(URL_RE) ?? []
    const textWithoutUrls = urls.length > 0 ? text.replace(URL_RE, ' ') : text
    const hasBracket = BRACKET_RE.test(text)
    const hasLatinRun = LATIN_RUN_RE.test(textWithoutUrls)
    if (urls.length > 0 || hasBracket || hasLatinRun) {
      const kinds: string[] = []
      const advice: string[] = []
      if (urls.length > 0) {
        kinds.push('网址')
        advice.push('网址念不出来，改成「链接放在评论区/简介」')
      }
      if (hasBracket) {
        kinds.push('括号残留')
        advice.push('括号里的备注不会被念出，删掉或写进正文')
      }
      if (hasLatinRun) {
        kinds.push('英文长串')
        advice.push('长英文串建议换成中文说法或缩写')
      }
      findings.push({
        id: `unreadable-token-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '口播念不出的内容',
        detail: `台词包含${kinds.join('、')}，念稿时会卡住。${advice.join('；')}。`,
      })
    }
  })
  return findings
}

// ---------------------------------------------------------------------------
// 口播可朗读性检查（V3）：气口 / 定语链 / 被动密度 / 句长单调 / 疑问后长句 / 列举密度 / 开场问候
// 规格来源：docs/research/2026-07-20-口播表演与提词工艺调研.md「台词可朗读性规则草案（12 条）」
// 与 lintSpokenLanguage（书面语词表/单句过长/裸数字/念不出内容）主题互补不重叠；analyzeProject 统一并入。
// ---------------------------------------------------------------------------

/**
 * A-Roll 真人实拍语速参考档（字/秒）：适老/慢讲档。
 * 出处：调研报告§2 方向1——真人口播比 TTS 多表演性停顿，按 4.0-4.2 字/秒预估时长
 * （Rodero 180wpm ≈ 中文 240-270 字/分的下沿）。独立常量，不改动既有 SPEECH_RATES 三档。
 */
export const SPEECH_RATE_ELDERLY = 4.0

/** R2 气口间距：一口气舒适念 12-16 字，>16 字无任何标点必然中途憋气或偷气。出处：播音「气口≠标点」工艺 + 提词器行规范（报告§2 方向4） */
export const BREATH_MAX_UNITS = 16
/** R4 长定语链：12 字窗口内 ≥3 个「的」即书面语定语堆叠。出处：中文口语 vs 书面语对照（报告§2 方向4） */
export const DE_CHAIN_WINDOW = 12
export const DE_CHAIN_MIN = 3
/** R6 被动句密度：「被」字句占比 >30% 且 ≥2 句才报（单句样本无密度意义）。出处：广播写作主动语态原则（报告§2 方向4） */
export const PASSIVE_RATIO = 0.3
export const PASSIVE_MIN_HITS = 2
/** R12 变体 句长单调：连续 ≥4 句相邻字数差 <3，句句等长是「念稿节奏」的稿面前兆。出处：Rodero 系列——韵律「有变化」优于恒定（报告§2 方向1） */
export const SENTENCE_MONOTONE_RUN = 4
export const SENTENCE_MONOTONE_DIFF = 3
/** R9 疑问后接长句：问号后紧跟 >30 字长句 = 提问后没给观众想的时间。出处：修辞性提问后必须停、回应停顿类型学（报告§2 方向1） */
export const QUESTION_FOLLOWUP_UNITS = 30
/** R3 列举密度：单句内逗号+顿号 ≥4，耳朵跟不上超过 3 项的口头列举。出处：广播写作「一句一意」（报告§2 方向4） */
export const LIST_PAUSE_MIN = 4
/** R11 开场问候语模板：前 3 秒要钩子不要问候。出处：短视频口播共识 + hook 单独录制实践（报告§2 方向5、§3 R11） */
export const GREETING_OPENERS: ReadonlyArray<string> = ['大家好', '哈喽', '哈啰', '欢迎来到', '欢迎收看']

/** 「被」字被动句（排除被子/被单等名词误报，启发式，故仅 info 级消费） */
const PASSIVE_RE = /(?<![棉铺盖叠])被(?![子罩窝褥单])/u
/** 无停顿片段切分：任何标点/符号/空白都算一次气口机会 */
const RUN_SPLIT_RE = /[\p{P}\p{S}\s]+/u
const SENTENCE_SPLIT_RE = /[。！？!?\n]/

function splitSentences(text: string): string[] {
  return text.split(SENTENCE_SPLIT_RE).map((part) => part.trim()).filter((part) => part !== '')
}

/**
 * 口播可朗读性检查：气口间距、长定语链、被动句密度、句长单调、疑问后长句、列举密度、开场问候。
 * 全部 a-roll 或有台词镜头适用（按「有台词」判定）；findings 与 analyzeProject 同构，可独立调用。
 */
export function lintSpeechDelivery(shots: Array<Pick<Shot, 'scriptText' | 'rollType'>>): Finding[] {
  const findings: Finding[] = []
  let greetingChecked = false
  shots.forEach((shot, index) => {
    const sequence = index + 1
    const text = shot.scriptText.trim()
    if (text === '') return

    const sentences = splitSentences(text)
    const runs = text.split(RUN_SPLIT_RE).filter((run) => run !== '')

    // R2 气口间距（warn）：相邻标点之间的连续字数超过一口气上限
    const longestRun = runs.reduce((max, run) => Math.max(max, countSpeechUnits(run)), 0)
    if (longestRun > BREATH_MAX_UNITS) {
      findings.push({
        id: `speech-breath-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '一口气念不完',
        detail: `最长一段连续约 ${Math.round(longestRun)} 字没有任何标点，超过一口气的舒适上限 ${BREATH_MAX_UNITS} 字，念到中途必然憋气或偷气。建议在语义边界补逗号，或直接拆成短句（气口≠标点，备稿要先划呼吸段落）。`,
      })
    }

    // R4 长定语链（info）：无标点片段内 12 字窗口出现 ≥3 个「的」
    let deHit = false
    for (const run of runs) {
      const positions: number[] = []
      ;[...run].forEach((char, at) => {
        if (char === '的') positions.push(at)
      })
      for (let i = 0; i + DE_CHAIN_MIN - 1 < positions.length; i += 1) {
        if (positions[i + DE_CHAIN_MIN - 1] - positions[i] < DE_CHAIN_WINDOW) {
          deHit = true
          break
        }
      }
      if (deHit) break
    }
    if (deHit) {
      findings.push({
        id: `speech-de-chain-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '长定语链',
        detail: `台词出现「的…的…的」堆叠（${DE_CHAIN_WINDOW} 字内 ≥${DE_CHAIN_MIN} 个「的」），是书面语定语链的典型稿面。建议把长定语拆成独立短句，或删掉可有可无的修饰。`,
      })
    }

    // R6 被动句密度（info）：「被」字句占比 >30% 且 ≥2 句
    const passiveHits = sentences.filter((sentence) => PASSIVE_RE.test(sentence)).length
    if (sentences.length > 0 && passiveHits >= PASSIVE_MIN_HITS && passiveHits / sentences.length > PASSIVE_RATIO) {
      findings.push({
        id: `speech-passive-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '被动句扎堆',
        detail: `${passiveHits} / ${sentences.length} 句是「被」字句，占比超过 ${Math.round(PASSIVE_RATIO * 100)}%。被动句念出来冷淡、事不关己，建议改成主谓宾直给的主动句（谁做了什么）。`,
      })
    }

    // R12 变体 句长单调（info）：连续 ≥4 句相邻字数差 <3
    const lens = sentences.map((sentence) => countSpeechUnits(sentence))
    let monoRun = 1
    let monoMax = 1
    for (let i = 1; i < lens.length; i += 1) {
      monoRun = Math.abs(lens[i] - lens[i - 1]) < SENTENCE_MONOTONE_DIFF ? monoRun + 1 : 1
      if (monoRun > monoMax) monoMax = monoRun
    }
    if (monoMax >= SENTENCE_MONOTONE_RUN) {
      findings.push({
        id: `speech-monotone-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '句长无变化',
        detail: `连续 ${monoMax} 句字数几乎相同（相邻差 <${SENTENCE_MONOTONE_DIFF} 字），句句等长听感催眠。建议长短句交替：关键结论给短句，铺垫解释给长句。`,
      })
    }

    // R9 疑问后接长句（info）：问号后紧跟 >30 字长句
    const parts = text.split(/(?<=[。！？!?])/).map((part) => part.trim()).filter((part) => part !== '')
    for (let i = 0; i + 1 < parts.length; i += 1) {
      if (!/[？?]$/.test(parts[i])) continue
      const nextUnits = countSpeechUnits(parts[i + 1])
      if (nextUnits > QUESTION_FOLLOWUP_UNITS) {
        findings.push({
          id: `speech-question-${sequence}`,
          level: 'info',
          shotSequence: sequence,
          title: '提问后没留半拍',
          detail: `问号后紧跟约 ${Math.round(nextUnits)} 字的长句。提问的价值在于让观众想一下，建议问号后停一拍，或把后面的长句拆短再说。`,
        })
        break
      }
    }

    // R3 列举密度（warn）：单句内逗号+顿号 ≥4
    const denseSentence = sentences.find((sentence) => (sentence.match(/[，、,]/g) ?? []).length >= LIST_PAUSE_MIN)
    if (denseSentence) {
      const count = (denseSentence.match(/[，、,]/g) ?? []).length
      findings.push({
        id: `speech-list-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '口头列举过密',
        detail: `单句里有 ${count} 个逗号/顿号级列举，耳朵最多跟得上 3 项。建议拆成多句，或改成「第一…第二…」逐条说。`,
      })
    }

    // R11 开场问候语模板（warn）：仅检查全片第一个有台词的 A-Roll 镜头首句
    if (!greetingChecked && shot.rollType === 'a-roll') {
      greetingChecked = true
      const first = sentences[0] ?? ''
      const matched = GREETING_OPENERS.find((opener) => first.startsWith(opener)) ?? (first.startsWith('我是') && first.includes('今天') ? '我是XX今天' : '')
      if (matched !== '') {
        findings.push({
          id: `speech-greeting-${sequence}`,
          level: 'warn',
          shotSequence: sequence,
          title: '开场问候语模板',
          detail: `开场第一句是「${matched}」式问候。前 3 秒定生死，问候语不携带任何信息，建议把最反常识的结论或悬念直接放到第一句，问候挪后或删掉。`,
        })
      }
    }
  })
  return findings
}

/** 计入可朗读性得分的发现 id 前缀（speech-overload 属时长问题，不计入） */
export const READABILITY_FINDING_PREFIXES: ReadonlyArray<string> = [
  'speech-breath-',
  'speech-de-chain-',
  'speech-passive-',
  'speech-monotone-',
  'speech-question-',
  'speech-list-',
  'speech-greeting-',
  'bookish-phrase-',
  'sentence-too-long-',
  'number-unreadable-',
  'unreadable-token-',
]

/**
 * 口播可朗读性得分（0-100 启发式），按命中密度扣分。公式：
 *   score = max(0, 100 - round(100 × Σ(级别权重) / max(1, 全稿句数)))
 *   级别权重：error=1、warn=0.5、info=0.2；仅统计 READABILITY_FINDING_PREFIXES 前缀的发现。
 * 直觉：平均每句一个 error 级可读性问题 → 0 分；全稿零命中 → 100 分。句数按 。！？!? 与换行切分。
 */
export function computeReadabilityScore(shots: Array<Pick<Shot, 'scriptText'>>, findings: Finding[]): number {
  const sentenceCount = shots.reduce((sum, shot) => sum + splitSentences(shot.scriptText).length, 0)
  const weights: Record<PacingLevel, number> = { error: 1, warn: 0.5, info: 0.2 }
  const weighted = findings.reduce(
    (sum, finding) => (READABILITY_FINDING_PREFIXES.some((prefix) => finding.id.startsWith(prefix)) ? sum + weights[finding.level] : sum),
    0,
  )
  return Math.max(0, 100 - Math.round((weighted / Math.max(1, sentenceCount)) * 100))
}

export function analyzeProject(project: Project, options: AnalyzeOptions = {}): PacingReport {
  const platform = options.platform ?? 'none'
  const audience = options.audience ?? 'general'
  const budget = PLATFORM_BUDGETS[platform]
  const shots = project.shots
  const findings: Finding[] = []

  const totalSecRaw = shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const totalSec = round1(totalSecRaw)
  const speechSecRaw = shots.reduce((sum, shot) => sum + estimateSpeechSeconds(shot.scriptText, audience), 0)

  const withRoleCount = shots.filter((shot) => roleOf(shot) !== '').length
  const rolesEnabled = shots.length > 0 && withRoleCount * 2 >= shots.length

  shots.forEach((shot, index) => {
    const sequence = index + 1
    const speechSec = estimateSpeechSeconds(shot.scriptText, audience)
    const units = countSpeechUnits(shot.scriptText)

    if (speechSec > 0 && speechSec > shot.durationSec * OVERLOAD_TOLERANCE) {
      const suggestion = suggestedDurationSec(shot, audience)
      findings.push({
        id: `speech-overload-${sequence}`,
        level: 'error',
        shotSequence: sequence,
        title: '台词超载',
        detail: `台词约 ${Math.round(units)} 字需 ${fmtSec(speechSec)} 秒（按${AUDIENCE_LABELS[audience]}语速 ${SPEECH_RATES[audience]} 字/秒），镜头仅 ${fmtSec(shot.durationSec)} 秒。建议校准时长，或把台词删减到约 ${Math.floor(shot.durationSec * SPEECH_RATES[audience])} 字以内。`,
        ...(suggestion !== null ? { suggestedDurationSec: suggestion } : {}),
      })
    } else if (speechSec > 0 && shot.durationSec >= IDLE_MIN_SEC && speechSec < shot.durationSec * IDLE_RATIO) {
      findings.push({
        id: `visual-idle-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '画面留白过多',
        detail: `台词仅约 ${fmtSec(speechSec)} 秒，镜头却有 ${fmtSec(shot.durationSec)} 秒，超过一半时间没有口播支撑。建议缩短镜头，或补充画面动作、图表演进等视觉信息填满留白。`,
      })
    }

    if (shot.durationSec > INTEREST_GAP_SEC) {
      findings.push({
        id: `shot-too-long-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: `单镜头超过 ${INTEREST_GAP_SEC} 秒`,
        detail: `该镜头长 ${fmtSec(shot.durationSec)} 秒且中途无任何切换。观众每 15-20 秒需要一个新兴趣点，建议拆分成多个镜头，或在镜头内安排反转、实验、数据揭示等新刺激。`,
      })
    }
  })

  const first = shots[0]
  if (first) {
    if (first.durationSec > HOOK_MAX_SEC) {
      findings.push({
        id: 'hook-too-long',
        level: 'warn',
        shotSequence: 1,
        title: '开场钩子过长',
        detail: `第 1 镜头长 ${fmtSec(first.durationSec)} 秒，而前 3 秒定生死（2 秒内无信息就会被划走）。建议把最强的悬念或反常识画面压进开场 ${HOOK_MAX_SEC} 秒以内。`,
      })
    }
    if (first.scriptText.trim() === '') {
      findings.push({
        id: 'hook-silent',
        level: 'warn',
        shotSequence: 1,
        title: '开场无台词',
        detail: '第 1 镜头没有口播。开场 2 秒内没有信息输入极易被划走，建议加一句钩子台词（提问、反常识结论或悬念）。',
      })
    }
  }

  let longestGapSec: number | undefined
  if (rolesEnabled) {
    const starts: number[] = []
    const resets: number[] = [0]
    let cursor = 0
    shots.forEach((shot, index) => {
      starts.push(cursor)
      const strong = STRONG_INTEREST_ROLES.has(roleOf(shot))
      // 切入 B-roll（含 B-roll 之间换素材）或 A/B 互切都算轻兴趣点；只有 A-roll 接 A-roll 不算
      const lightCut = index > 0 && (shot.rollType === 'b-roll' || shot.rollType !== shots[index - 1].rollType)
      if ((strong || lightCut) && cursor > 0) resets.push(cursor)
      cursor += shot.durationSec
    })
    const boundaries = [...resets, cursor]
    let longest = 0
    for (let i = 0; i + 1 < boundaries.length; i += 1) {
      const from = boundaries[i]
      const to = boundaries[i + 1]
      const gap = to - from
      if (gap > longest) longest = gap
      if (gap <= INTEREST_GAP_SEC) continue
      const shotIndex = starts.indexOf(from)
      // 恰好等于单个镜头跨度的区间由 shot-too-long 规则负责，避免重复报告
      const coversSingleShot = shotIndex !== -1 && Math.abs(starts[shotIndex] + shots[shotIndex].durationSec - to) < 1e-6
      if (coversSingleShot) continue
      findings.push({
        id: `interest-gap-${Math.round(from)}-${Math.round(to)}`,
        level: 'warn',
        ...(shotIndex !== -1 ? { shotSequence: shotIndex + 1 } : {}),
        title: '兴趣点间隔过大',
        detail: `第 ${Math.round(from)}~${Math.round(to)} 秒缺少新兴趣点：连续 ${fmtSec(gap)} 秒没有类比、证据、钩子角色的镜头，也没有 B-roll 画面切换。建议在该区间插入一次反转、实验画面或数据证据。`,
      })
    }
    longestGapSec = round1(longest)
  }

  if (rolesEnabled && shots.length > 0) {
    const closing = shots.slice(-2)
    const hasClosing = closing.some((shot) => roleOf(shot) === 'summary' || roleOf(shot) === 'cta')
    if (!hasClosing) {
      findings.push({
        id: 'missing-closing',
        level: 'info',
        title: '缺少总结/行动引导',
        detail: '最后两个镜头都不是「总结」或「行动引导」角色。科普片结尾建议先用一句话收束核心结论，再给一个行动指令（关注、动手验证、留个思考题）。',
      })
    }
  }

  if (totalSec > budget.hardSec) {
    findings.push({
      id: 'over-hard-budget',
      level: 'error',
      title: `超出${budget.label}时长硬上限`,
      detail: `全片 ${fmtSec(totalSec)} 秒，超过${budget.label}硬上限 ${budget.hardSec} 秒，可能无法发布或被截断。必须删减镜头或拆分成多集。`,
    })
  } else if (totalSec > budget.idealSec) {
    findings.push({
      id: 'over-ideal-budget',
      level: 'warn',
      title: `超出${budget.label}理想时长`,
      detail: `全片 ${fmtSec(totalSec)} 秒，超出${budget.label}理想时长 ${budget.idealSec} 秒，完播率会明显下降。建议优先压缩解释性长镜头，或拆分成多集。`,
    })
  }

  let runStart = 0
  for (let i = 1; i <= shots.length; i += 1) {
    const boundary = i === shots.length || shots[i].durationSec !== shots[runStart].durationSec
    if (!boundary) continue
    const runLength = i - runStart
    if (runLength >= MONOTONE_RUN && shots[runStart].durationSec >= MONOTONE_MIN_SEC) {
      findings.push({
        id: `monotone-${runStart + 1}-${i}`,
        level: 'info',
        shotSequence: runStart + 1,
        title: '节奏单调',
        detail: `镜头 ${runStart + 1}~${i} 连续 ${runLength} 个镜头时长完全相同（均 ${fmtSec(shots[runStart].durationSec)} 秒），节奏容易催眠。建议长短交替：重点信息给长镜头，过渡与转场用短镜头。`,
      })
    }
    runStart = i
  }

  const rhythm = analyzeCutRhythm(shots)
  if (shots.length >= RHYTHM_MIN_SHOTS && rhythm.cv < RHYTHM_FLAT_CV) {
    findings.push({
      id: 'rhythm-flat',
      level: 'info',
      title: '节奏过于均匀',
      detail: `全片 ${shots.length} 个镜头时长近乎均匀（CV ${rhythm.cv}，低于 ${RHYTHM_FLAT_CV}），信息重点难以浮出。建议给关键镜头加时长对比：核心结论用长镜头压住，过渡铺垫用短镜头带过。`,
    })
  }
  if (rhythm.chaotic) {
    const patternPreview = rhythm.pattern.length > 24 ? `${rhythm.pattern.slice(0, 24)}…` : rhythm.pattern
    findings.push({
      id: 'rhythm-chaotic',
      level: 'warn',
      title: '节奏忽长忽短',
      detail: `镜头时长忽长忽短缺乏模式（CV ${rhythm.cv}，超过 ${RHYTHM_CHAOTIC_CV}），观众抓不住呼吸感。建议建立「长-短-短」类节奏组，让长短交替形成稳定脉冲。当前模式：${patternPreview}。`,
    })
  }
  const aslReference = PLATFORM_ASL_REFERENCES[platform]
  if (shots.length > 0 && aslReference && (rhythm.asl < aslReference.min || rhythm.asl > aslReference.max)) {
    const tooSlow = rhythm.asl > aslReference.max
    findings.push({
      id: 'asl-platform',
      level: 'info',
      title: `ASL 偏离${budget.label}参考`,
      detail: `全片 ASL（平均镜头时长）${fmtSec(rhythm.asl)} 秒，${tooSlow ? '高于' : '低于'}${budget.label}典型区间 ${aslReference.min}-${aslReference.max} 秒（经验参考值）。${tooSlow ? '节奏偏慢，观众容易走神，考虑拆分长镜头、加快画面切换。' : '节奏偏快，信息可能来不及消化，考虑合并过碎的镜头。'}`,
    })
  }

  findings.push(...lintSpokenLanguage(shots, audience))
  findings.push(...lintSpeechDelivery(shots))

  findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || (a.shotSequence ?? 0) - (b.shotSequence ?? 0))

  const stats: PacingStats = {
    totalSec,
    speechSec: round1(speechSecRaw),
    speechRatio: totalSecRaw > 0 ? Math.round((speechSecRaw / totalSecRaw) * 100) / 100 : 0,
    shotCount: shots.length,
    avgShotSec: shots.length > 0 ? round1(totalSecRaw / shots.length) : 0,
    readabilityScore: computeReadabilityScore(shots, findings),
    ...(longestGapSec !== undefined ? { longestGapSec } : {}),
  }

  return { findings, stats }
}
