/**
 * 旁白润色器：把书面化台词改造成口播友好的版本（TTS 与真人配音共用）。
 *
 * 两层设计：
 * - lintNarrationText：纯本地体检（不调 AI）——长句 / 文言残留 / 括号夹注 / 裸大数字 / 英文缩写连串；
 * - polishText：调 chat completions 润色，铁律是意思零改变、术语保留、只动表达。
 *
 * 与下游的约定（worker/executors/tts.ts 的 stripStageDirections）：润色稿里的拼音注音括号
 * （如「重（chóng）新」）在 TTS 合成前会被整体剥除、不会读出来；真人配音稿保留括号当读法提示。
 * 因此 lint 对纯拉丁内容的括号（拼音注音 / 术语缩写标注）豁免，只报中文语义夹注。
 */
import { AppError } from '@/lib/errors'
import { getProviderConfig } from '@/lib/settings-store'

export type PolishIssueKind =
  | 'long-sentence'
  | 'literary-word'
  | 'parenthetical'
  | 'bare-large-number'
  | 'ascii-abbr-run'

export type PolishIssue = {
  kind: PolishIssueKind
  /** 问题处的原文摘录（带省略号的上下文片段） */
  excerpt: string
  /** 给用户/AI 看的修改提示语 */
  suggestion: string
}

export type PolishResult = { polished: string; notes: string[] }

export type PolishProviderConfig = { baseUrl: string; model: string; apiKey: string }

/** 单句可念字数上限：中文旁白约 4.5 字/秒（narration-store 口径 220ms/字），28 字 ≈ 6 秒出头，超过一口气念不完 */
export const MAX_SENTENCE_CHARS = 28
/** 润色目标句长：拆句后每句 ≤20 字（约 4.4 秒），句间用句号制造换气口 */
export const TARGET_SENTENCE_CHARS = 20

export const POLISH_ISSUE_LABELS: Record<PolishIssueKind, string> = {
  'long-sentence': '长句',
  'literary-word': '文言残留',
  parenthetical: '括号夹注',
  'bare-large-number': '裸大数字',
  'ascii-abbr-run': '缩写连串',
}

// ---------- 本地体检（纯函数，不调 AI） ----------

type FoundIssue = { at: number; issue: PolishIssue }

/** 句末停顿标点（逗号顿号不算：一口气的口径是句号级停顿之间） */
const SENTENCE_END_RE = /[。！？；…!?;\n]+/g

/** 中英文圆括号与方括号（与 stripStageDirections 同一套括号族） */
const PARENTHETICAL_RE = /（[^（）]*）|\([^()]*\)|【[^【】]*】|\[[^[\]]*\]/g

/** 括号内容为纯拉丁串（拼音注音/英文缩写标注）时豁免：TTS 剥掉后语义不丢 */
const LATIN_ONLY_RE =
  /^[A-Za-züÜāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛ0-9\s.·'ˉˊˇˋ˙,-]+$/

/** 连续 ≥5 位的裸数字（有中文分位单位的写法如「3.7万」数字串短，不会命中） */
const BARE_NUMBER_RE = /\d{5,}/g

/** ≥2 个全大写缩写连串（空格或、/和/与/及连接），逐字母念很拗口 */
const ABBR_RUN_RE = /[A-Z]{2,10}(?:(?:\s*[、/和与及]\s*|\s+)[A-Z]{2,10})+/g

/** 书面文言残留词表：allow 为白名单词（该字在这些常用口语词里不算病） */
const LITERARY_RULES: Array<{ word: string; allow?: string[]; hint: string }> = [
  { word: '此乃', hint: '改成「这就是」' },
  {
    word: '其',
    allow: ['其实', '其中', '其他', '其它', '其余', '其次', '尤其', '极其', '与其', '其间', '莫名其妙'],
    hint: '改成「它的」「这个」等具体指代',
  },
  {
    word: '之',
    // 「分之」覆盖「百分之/千分之/万分之」——数字口语读法自带，不算病
    allow: ['之间', '之前', '之后', '之内', '之外', '之中', '之上', '之下', '之一', '之类', '之所以', '总之', '反之', '分之', '之处', '随之'],
    hint: '改成「的」',
  },
  { word: '即', allow: ['即使', '即便', '立即', '随即', '即将', '即时', '即刻'], hint: '改成「就是」「也就是」' },
  { word: '亦', hint: '改成「也」' },
  { word: '乃', hint: '改成「是」「就是」' },
  { word: '皆', hint: '改成「都」' },
  { word: '矣', hint: '删去或改成「了」' },
  { word: '遂', hint: '改成「于是」「就」' },
]

/** 可念字数：去掉空白与标点符号后的字符数（汉字一字一音节，拉丁字母近似一字符一权重） */
function speakableCharCount(sentence: string): number {
  return Array.from(sentence.replace(/[\s\p{P}\p{S}]+/gu, '')).length
}

/** 问题处上下文摘录：前后各带 6 个字符，越界侧省略号 */
function contextAround(text: string, index: number, length: number): string {
  const start = Math.max(0, index - 6)
  const end = Math.min(text.length, index + length + 6)
  const prefix = start > 0 ? '…' : ''
  const suffix = end < text.length ? '…' : ''
  return `${prefix}${text.slice(start, end).replace(/\s+/g, ' ')}${suffix}`
}

function clipExcerpt(raw: string, max = 24): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ')
  return Array.from(trimmed).length > max ? `${Array.from(trimmed).slice(0, max).join('')}…` : trimmed
}

function lintLongSentences(text: string, found: FoundIssue[]) {
  const segments: Array<{ sentence: string; at: number }> = []
  let start = 0
  for (const match of text.matchAll(SENTENCE_END_RE)) {
    const at = match.index ?? 0
    segments.push({ sentence: text.slice(start, at), at: start })
    start = at + match[0].length
  }
  segments.push({ sentence: text.slice(start), at: start })
  for (const { sentence, at } of segments) {
    const chars = speakableCharCount(sentence)
    if (chars <= MAX_SENTENCE_CHARS) continue
    found.push({
      at,
      issue: {
        kind: 'long-sentence',
        excerpt: clipExcerpt(sentence),
        suggestion: `单句 ${chars} 个字一口气念不完（约 ${(chars * 0.22).toFixed(1)} 秒）：拆成 ≤${TARGET_SENTENCE_CHARS} 字的短句，用句号制造换气口`,
      },
    })
  }
}

/** 该命中位置是否落在某个白名单词内（如「其」命中但实为「其实」的一部分） */
function isAllowedHit(text: string, index: number, word: string, allow?: string[]): boolean {
  if (!allow) return false
  for (const allowWord of allow) {
    let offset = allowWord.indexOf(word)
    while (offset >= 0) {
      const start = index - offset
      if (start >= 0 && text.startsWith(allowWord, start)) return true
      offset = allowWord.indexOf(word, offset + 1)
    }
  }
  return false
}

function lintLiteraryWords(text: string, found: FoundIssue[]) {
  const consumed = new Set<number>()
  // 长词优先（「此乃」命中后不再让「乃」重复报）
  const rules = [...LITERARY_RULES].sort((a, b) => b.word.length - a.word.length)
  for (const rule of rules) {
    let from = 0
    for (;;) {
      const index = text.indexOf(rule.word, from)
      if (index < 0) break
      from = index + 1
      if (consumed.has(index)) continue
      if (isAllowedHit(text, index, rule.word, rule.allow)) continue
      for (let i = index; i < index + rule.word.length; i++) consumed.add(i)
      found.push({
        at: index,
        issue: {
          kind: 'literary-word',
          excerpt: contextAround(text, index, rule.word.length),
          suggestion: `书面文言词「${rule.word}」口播生硬：${rule.hint}`,
        },
      })
    }
  }
}

function lintParentheticals(text: string, found: FoundIssue[]) {
  for (const match of text.matchAll(PARENTHETICAL_RE)) {
    const inner = match[0].slice(1, -1).trim()
    // 拼音注音 / 术语缩写标注（纯拉丁且含字母）豁免：TTS 剥掉后语义不丢
    if (inner && /[A-Za-z]/.test(inner) && LATIN_ONLY_RE.test(inner)) continue
    found.push({
      at: match.index ?? 0,
      issue: {
        kind: 'parenthetical',
        excerpt: clipExcerpt(match[0]),
        suggestion: 'TTS 会整体剥除括号不朗读：舞台指示可保留，语义补充请改写进正文，否则信息会丢',
      },
    })
  }
}

function lintBareLargeNumbers(text: string, found: FoundIssue[]) {
  for (const match of text.matchAll(BARE_NUMBER_RE)) {
    const at = match.index ?? 0
    found.push({
      at,
      issue: {
        kind: 'bare-large-number',
        excerpt: contextAround(text, at, match[0].length),
        suggestion: `大数字「${match[0]}」直接念很费劲：改口语读法，如「37000公里」→「三万七千公里」或「约 3.7 万公里」`,
      },
    })
  }
}

function lintAbbreviationRuns(text: string, found: FoundIssue[]) {
  for (const match of text.matchAll(ABBR_RUN_RE)) {
    found.push({
      at: match.index ?? 0,
      issue: {
        kind: 'ascii-abbr-run',
        excerpt: clipExcerpt(match[0]),
        suggestion: '连续英文缩写逐字母念很拗口：首次出现给中文说法（如「GPS，也就是全球定位系统」），或拆开逐个介绍',
      },
    })
  }
}

/** 台词口播体检（纯函数，不调 AI）：返回按出现位置排序的问题清单，干净文本返回空数组 */
export function lintNarrationText(text: string): PolishIssue[] {
  const found: FoundIssue[] = []
  lintLongSentences(text, found)
  lintLiteraryWords(text, found)
  lintParentheticals(text, found)
  lintBareLargeNumbers(text, found)
  lintAbbreviationRuns(text, found)
  return found.sort((a, b) => a.at - b.at).map((item) => item.issue)
}

// ---------- 润色提示词组装（纯函数，供测试与 polishText 共用） ----------

export function buildPolishPrompt(text: string, issues: PolishIssue[]): { system: string; user: string } {
  const system = `你是科普视频的旁白润色师：把书面化台词改写成口播友好的版本，让 TTS 和真人配音都能一口气读顺。

铁律（任何一条都不可违反）：
1. 意思零改变：不新增信息、不删减信息、不改变任何事实与数值的本义
2. 专业术语原样保留：术语可以加口语解释，但不得替换成不准确的近义说法
3. 只动表达：改句式、用词、停顿与读法；不改观点、结构与信息顺序

改法清单：
- 长句拆短：每句 ≤${TARGET_SENTENCE_CHARS} 字、一句只说一件事；句间自然停顿用句号制造——逗号顿号给不出足够气口
- 书面词换口语词：「其」→「它的/这」、「之」→「的」、「即」→「就是」、「亦」→「也」、「乃」→「就是」、「皆」→「都」
- 数字口语化：大数字改成顺口的读法，如「37000公里」→「三万七千公里」，或保留阿拉伯写法但标注读法「约 3.7 万公里」；百分数读成「百分之几」
- 多音字防误读：易错多音字后面紧跟拼音括号标注读法，如「重（chóng）新」——下游 TTS 会剥除括号内容不朗读，真人配音稿保留括号当读法提示
- 英文缩写口语化：连串缩写拆开说，首次出现给中文说法，如「GPS，也就是全球定位系统」
- 舞台指示括号（如「（音效：轰隆）」）原样保留：那是给制作看的，不是要读的

只输出 JSON，不要输出任何 JSON 之外的文字，结构：
{"polished":"润色后的完整台词","notes":["每处改动一句说明，讲清改了什么、为什么更好念"]}`

  const numbered = issues.map(
    (issue, index) => `${index + 1}. [${POLISH_ISSUE_LABELS[issue.kind]}]「${issue.excerpt}」——${issue.suggestion}`,
  )
  const user = [
    '请润色下面这段旁白台词：',
    text,
    numbered.length > 0
      ? `本地体检发现 ${issues.length} 处问题，润色时优先处理：\n${numbered.join('\n')}`
      : '本地体检未发现明显问题：通读一遍，只把不上口的表达改顺即可，能不动就不动。',
  ].join('\n\n')
  return { system, user }
}

// ---------- 模型输出解析（容错：围栏 / 混说明文字 / 缺字段） ----------

/** 解析模型返回的润色 JSON（纯函数）：剥 Markdown 围栏、截取最外层花括号、字段级容错。
 *  polished 缺失或为空视为失败抛错；notes 缺失/畸形回退为空数组、非字符串项丢弃。 */
export function parsePolishResponse(content: string): PolishResult {
  const cleaned = content
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')
    .trim()
  let raw: unknown
  try {
    raw = JSON.parse(cleaned)
  } catch {
    // response_format 不被 provider 支持时，内容可能混有说明文字：截取最外层花括号
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start < 0 || end <= start) throw new Error('模型输出中找不到 JSON')
    try {
      raw = JSON.parse(cleaned.slice(start, end + 1))
    } catch {
      throw new Error('模型输出不是有效的 JSON')
    }
  }
  if (!raw || typeof raw !== 'object') throw new Error('模型输出不是 JSON 对象')
  const record = raw as { polished?: unknown; notes?: unknown }
  if (typeof record.polished !== 'string' || !record.polished.trim()) {
    throw new Error('模型输出缺少 polished 字段（或为空）')
  }
  const notes = Array.isArray(record.notes)
    ? record.notes.filter((note): note is string => typeof note === 'string').map((note) => note.trim()).filter(Boolean)
    : []
  return { polished: record.polished.trim(), notes }
}

// ---------- AI 润色调用 ----------

const POLISH_TIMEOUT_MS = 60_000

/** 读文本服务配置；未配齐（缺 Key/地址/模型）返回 null，调用方走 501 降级（只回本地 lint） */
export async function getPolishProvider(): Promise<PolishProviderConfig | null> {
  const config = await getProviderConfig('text')
  if (!config.apiKey || !config.baseUrl || !config.model) return null
  return { baseUrl: config.baseUrl, model: config.model, apiKey: config.apiKey }
}

/** 调 chat completions 润色台词。issues 缺省时内部先做本地体检并注入提示词。
 *  失败抛带明确 code 的 AppError（网络 / provider 状态码 / 空内容 / 解析失败分开报）。 */
export async function polishText(
  text: string,
  config: PolishProviderConfig,
  issues: PolishIssue[] = lintNarrationText(text),
): Promise<PolishResult> {
  if (!text.trim()) throw new AppError('POLISH_TEXT_EMPTY', '台词为空，无从润色', 400)
  const { system, user } = buildPolishPrompt(text, issues)
  const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`
  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
      body: JSON.stringify({
        model: config.model,
        temperature: 0.3,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
      signal: AbortSignal.timeout(POLISH_TIMEOUT_MS),
    })
  } catch (error) {
    const reason = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
    throw new AppError('POLISH_NETWORK', `旁白润色失败：文本服务网络错误（单次超时 ${POLISH_TIMEOUT_MS}ms）——${reason}`, 502, true)
  }
  if (!response.ok) {
    const summary = (await response.text().catch(() => '')).slice(0, 200)
    const retryable = response.status === 429 || response.status >= 500
    throw new AppError('POLISH_PROVIDER_ERROR', `旁白润色失败：文本服务返回 ${response.status}：${summary || '(空响应体)'}`, 502, retryable)
  }
  const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const content = result.choices?.[0]?.message?.content || ''
  if (!content.trim()) throw new AppError('POLISH_EMPTY_CONTENT', '旁白润色失败：模型返回了空内容', 502, true)
  try {
    return parsePolishResponse(content)
  } catch (error) {
    throw new AppError('POLISH_PARSE_FAILED', `旁白润色失败：${error instanceof Error ? error.message : String(error)}`, 502, true)
  }
}
