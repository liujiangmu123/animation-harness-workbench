/**
 * 字幕翻译器：把 projectToSrt 产出的中文 SRT 逐条翻译成目标语言（出海分发用）。
 *
 * 结构分离（字幕翻译的业界标准做法）：编号与时间轴只在本地解析、从不送入模型，
 * 每批（≤20 条）只把台词文本发给 chat completions，译文按 id 对号回填，时间轴逐字符原样保留。
 * 保号铁律：模型输出必须与该批 id 一一对应——条数相等、id 齐全、译文非空；
 * 解析或保号校验失败对同一批重试 1 次，仍失败抛 AppError（不静默吞错）。
 */
import { z } from 'zod'
import { AppError } from '@/lib/errors'
import { getProviderConfig } from '@/lib/settings-store'

export const SubtitleLangSchema = z.enum(['en', 'ja', 'es'])
export type SubtitleLang = z.infer<typeof SubtitleLangSchema>

export type SrtCue = { id: number; start: string; end: string; text: string }

/** 每批送入模型的字幕条数上限：批太大易触发截断输出，破坏保号 */
export const SUBTITLE_BATCH_SIZE = 20
const TRANSLATE_TIMEOUT_MS = 60_000

export const SUBTITLE_LANG_LABELS: Record<SubtitleLang, string> = { en: '英文', ja: '日文', es: '西班牙文' }

// ---------- SRT 纯解析（不调 AI，独立可测） ----------

/** 小时位放宽到 2 位以上：兼容超长视频；毫秒固定 3 位与 projectToSrt 一致 */
const TIMELINE_RE = /^(\d{2,}:\d{2}:\d{2},\d{3})\s*-->\s*(\d{2,}:\d{2}:\d{2},\d{3})$/

/** 解析 SRT 文本为结构化 cue 列表。容忍 BOM 与 \r\n；块结构非法（缺时间轴/编号非正整数）直接抛错，
 *  静默丢字幕比报错更糟。cue 内多行文本原样保留（projectToSrt 超 40 字会折两行）。 */
export function parseSrt(srtText: string): SrtCue[] {
  const normalized = srtText.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const blocks = normalized.split(/\n{2,}/).map((block) => block.trim()).filter(Boolean)
  const cues: SrtCue[] = []
  for (const block of blocks) {
    const lines = block.split('\n')
    if (lines.length < 3) throw new Error(`SRT 块不完整（应为 编号/时间轴/文本 三段）：「${block.slice(0, 40)}」`)
    const id = Number(lines[0].trim())
    if (!Number.isInteger(id) || id <= 0) throw new Error(`SRT 编号不是正整数：「${lines[0].slice(0, 20)}」`)
    const timeline = lines[1].trim().match(TIMELINE_RE)
    if (!timeline) throw new Error(`SRT 时间轴格式非法：「${lines[1].slice(0, 40)}」`)
    cues.push({ id, start: timeline[1], end: timeline[2], text: lines.slice(2).join('\n') })
  }
  return cues
}

/** cue 列表重组为 SRT 文本：与 projectToSrt 同一收尾口径（条目间空行、末尾单个换行、空列表返回空串） */
export function serializeSrt(cues: SrtCue[]): string {
  if (!cues.length) return ''
  return `${cues.map((cue) => `${cue.id}\n${cue.start} --> ${cue.end}\n${cue.text}`).join('\n\n')}\n`
}

// ---------- 提示词与模型输出协议（纯函数，独立可测） ----------

/** 行长按语言分口径：拉丁语系 42 字符/行（Netflix 标准），日文 CJK 约 13 全角字符/行 */
export function buildSystemPrompt(lang: SubtitleLang): string {
  const lineRule = lang === 'ja' ? '单行不超过 13 个全角字符' : '单行不超过 42 个字符（含空格）'
  return `你是短视频字幕翻译：把中文口播字幕逐条翻译成${SUBTITLE_LANG_LABELS[lang]}，供出海分发。

铁律（任何一条违反即废）：
1. 保号：输出条目与输入一一对应——id 原样返回、条数相等，禁止合并、拆分、增删任何条目
2. 只译文本：不要输出编号与译文之外的任何解释
3. 口语化：译文是给观众看的口播字幕，用自然口语，不要书面腔与直译腔
4. 行长：${lineRule}；超长时在语义断点处用换行符 \\n 折行，最多两行
5. 术语与数字：专有名词用目标语言通行写法，数字与单位按目标语言习惯

只输出 JSON，结构：{"items":[{"id":1,"text":"译文"}]}`
}

const TranslatedItemsSchema = z.object({
  items: z.array(z.object({ id: z.number().int(), text: z.string() })),
})

/** 解析模型返回内容（纯函数）：剥 Markdown 围栏，直接 JSON 失败时截取最外层花括号再试 */
export function parseTranslateResponse(content: string): unknown {
  const cleaned = content
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')
    .trim()
  try {
    return JSON.parse(cleaned)
  } catch {
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start < 0 || end <= start) throw new Error('模型输出中找不到 JSON 对象')
    try {
      return JSON.parse(cleaned.slice(start, end + 1))
    } catch {
      throw new Error('模型输出不是有效的 JSON')
    }
  }
}

/** Zod 校验 + 保号校验：条数相等且每个送出的 id 都有非空译文，返回 id → 译文映射 */
function alignBatch(batch: SrtCue[], raw: unknown): Map<number, string> {
  const parsed = TranslatedItemsSchema.safeParse(raw)
  if (!parsed.success) throw new Error(`译文结构校验失败：${parsed.error.issues[0]?.message ?? '未知字段错误'}`)
  if (parsed.data.items.length !== batch.length) {
    throw new Error(`保号校验失败：送出 ${batch.length} 条，模型返回 ${parsed.data.items.length} 条`)
  }
  const byId = new Map(parsed.data.items.map((item) => [item.id, item.text.trim()]))
  for (const cue of batch) {
    if (!byId.get(cue.id)) throw new Error(`保号校验失败：编号 ${cue.id} 的译文缺失或为空`)
  }
  return byId
}

// ---------- chat completions 调用 ----------

type TextProviderConfig = { baseUrl: string; model: string; apiKey: string }

/** 调一次模型返回原始 content。网络错误 / provider 非 2xx / 空内容分别抛带 code 的 AppError（不参与本地重试） */
async function requestBatch(batch: SrtCue[], lang: SubtitleLang, config: TextProviderConfig): Promise<string> {
  const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`
  // cue 内的视觉折行对翻译是噪音：合成单行送出，译文折行交给模型按行长约束重折
  const items = batch.map((cue) => ({ id: cue.id, text: cue.text.replace(/\s*\n\s*/g, ' ') }))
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
          { role: 'system', content: buildSystemPrompt(lang) },
          { role: 'user', content: JSON.stringify({ targetLang: lang, items }) },
        ],
      }),
      signal: AbortSignal.timeout(TRANSLATE_TIMEOUT_MS),
    })
  } catch (error) {
    const reason = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
    throw new AppError('SUBTITLE_NETWORK', `字幕翻译失败：文本服务网络错误（单次超时 ${TRANSLATE_TIMEOUT_MS}ms）——${reason}`, 502, true)
  }
  if (!response.ok) {
    const summary = (await response.text().catch(() => '')).slice(0, 200)
    const retryable = response.status === 429 || response.status >= 500
    throw new AppError('SUBTITLE_PROVIDER_ERROR', `字幕翻译失败：文本服务返回 ${response.status}：${summary || '(空响应体)'}`, 502, retryable)
  }
  const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const content = result.choices?.[0]?.message?.content || ''
  if (!content.trim()) throw new AppError('SUBTITLE_EMPTY_CONTENT', '字幕翻译失败：模型返回了空内容', 502, true)
  return content
}

/** 同一批解析/保号失败重试 1 次（重新调模型），第二次仍失败抛 AppError */
async function translateBatchWithRetry(batch: SrtCue[], lang: SubtitleLang, config: TextProviderConfig): Promise<Map<number, string>> {
  let lastError: Error | null = null
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const content = await requestBatch(batch, lang, config)
    try {
      return alignBatch(batch, parseTranslateResponse(content))
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
    }
  }
  throw new AppError('SUBTITLE_PARSE_FAILED', `字幕翻译失败（重试 1 次后仍不合格）：${lastError?.message ?? '未知错误'}`, 502, true)
}

/** 把 SRT 文本逐条翻译成目标语言：时间轴与编号原样，仅替换文本。
 *  未配置文本模型抛 501（结构化报错，不静默）；空字幕抛 400。 */
export async function translateSrt(srtText: string, targetLang: SubtitleLang): Promise<string> {
  const cues = parseSrt(srtText)
  if (!cues.length) throw new AppError('SUBTITLE_EMPTY', '字幕为空：项目还没有带台词的镜头，无从翻译', 400)
  const config = await getProviderConfig('text')
  if (!config.apiKey || !config.baseUrl || !config.model) {
    throw new AppError('SUBTITLE_PROVIDER_MISSING', '字幕翻译需要文本模型：请先在「设置 → 文本服务」配置 API Key、接口地址与模型', 501)
  }
  const provider: TextProviderConfig = { baseUrl: config.baseUrl, model: config.model, apiKey: config.apiKey }
  const translated = new Map<number, string>()
  // 顺序执行避免并发触发限流；单批失败立即抛出，不产出半翻译文件
  for (let at = 0; at < cues.length; at += SUBTITLE_BATCH_SIZE) {
    const batch = cues.slice(at, at + SUBTITLE_BATCH_SIZE)
    for (const [id, text] of await translateBatchWithRetry(batch, targetLang, provider)) translated.set(id, text)
  }
  return serializeSrt(cues.map((cue) => ({ ...cue, text: translated.get(cue.id) ?? cue.text })))
}
