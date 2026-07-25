// LLM JSON 输出的鲁棒解析与规范化工具(纯函数,无 IO)。
// 社区实践参照(jsonrepair / llm-json-repair 思路):
// - 字符串感知的括号计数扫描:提取首个平衡 {…} 块,字符串内的花括号与转义引号不参与计数;
// - 尾逗号容忍:直接 parse 失败后做一次字符串感知的尾逗号清理再试;
// - 修复动作结构化返回,由调用方决定记录位置(不静默修复)。

export const REPAIR_FENCE = '剥离代码围栏'
export const REPAIR_BLOCK = '剔除JSON外的解说文字'
export const REPAIR_TRAILING_COMMA = '清理尾逗号'

export type ExtractJsonResult =
  | { ok: true; value: unknown; repairs: string[] }
  | { ok: false; error: string; snippet: string }

/** 字符串感知扫描:返回 start 处 { 对应的闭合 } 下标;未闭合(截断输出)返回 -1 */
function scanBalancedEnd(text: string, start: number): number {
  let depth = 0
  let inString = false
  let escaped = false
  for (let i = start; i < text.length; i++) {
    const ch = text[i]
    if (inString) {
      if (escaped) escaped = false
      else if (ch === '\\') escaped = true
      else if (ch === '"') inString = false
      continue
    }
    if (ch === '"') inString = true
    else if (ch === '{') depth += 1
    else if (ch === '}') {
      depth -= 1
      if (depth === 0) return i
    }
  }
  return -1
}

/** 字符串感知的尾逗号清理:仅删除后随 } 或 ] 的逗号,字符串值里的逗号不受影响 */
function stripTrailingCommas(json: string): string {
  let output = ''
  let inString = false
  let escaped = false
  for (let i = 0; i < json.length; i++) {
    const ch = json[i]
    if (inString) {
      output += ch
      if (escaped) escaped = false
      else if (ch === '\\') escaped = true
      else if (ch === '"') inString = false
      continue
    }
    if (ch === '"') {
      inString = true
      output += ch
      continue
    }
    if (ch === ',') {
      let next = i + 1
      while (next < json.length && /\s/.test(json[next])) next += 1
      if (json[next] === '}' || json[next] === ']') continue
    }
    output += ch
  }
  return output
}

function tryParseBlock(block: string): { value: unknown; repairs: string[] } | null {
  try {
    return { value: JSON.parse(block), repairs: [] }
  } catch {
    const cleaned = stripTrailingCommas(block)
    if (cleaned === block) return null
    try {
      return { value: JSON.parse(cleaned), repairs: [REPAIR_TRAILING_COMMA] }
    } catch {
      return null
    }
  }
}

/**
 * 从模型返回文本中提取 JSON 对象:
 * 整体直接 parse 的快路径 → 优先完整代码围栏内部、再全文,逐个平衡 {…} 块尝试
 * (某块解析失败则跳到该块之后继续,避免把解说文字里的花括号碎片当结果),
 * 每块先直接 parse、失败再做尾逗号清理。全部失败返回结构化错误,snippet 为原文前 200 字供日志定位。
 */
export function extractJsonBlock(text: string): ExtractJsonResult {
  const snippet = text.slice(0, 200)
  const trimmed = text.trim()
  if (!trimmed) return { ok: false, error: '模型返回内容为空', snippet }
  try {
    return { ok: true, value: JSON.parse(trimmed), repairs: [] }
  } catch {
    // 进入修复路径
  }
  const candidates: Array<{ body: string; baseRepairs: string[] }> = []
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i)
  if (fenced?.[1]?.includes('{')) candidates.push({ body: fenced[1], baseRepairs: [REPAIR_FENCE] })
  candidates.push({ body: trimmed, baseRepairs: [] })
  let firstError = ''
  for (const { body, baseRepairs } of candidates) {
    let from = body.indexOf('{')
    while (from !== -1) {
      const end = scanBalancedEnd(body, from)
      if (end === -1) break
      const block = body.slice(from, end + 1)
      const parsed = tryParseBlock(block)
      if (parsed) {
        return { ok: true, value: parsed.value, repairs: [...baseRepairs, ...(block !== body ? [REPAIR_BLOCK] : []), ...parsed.repairs] }
      }
      if (!firstError) {
        try {
          JSON.parse(block)
        } catch (error) {
          firstError = error instanceof Error ? error.message : String(error)
        }
      }
      // 从下一个 { 继续(而非跳过整块):外层块因非法键损坏时仍可能从内层恢复出合法对象
      from = body.indexOf('{', from + 1)
    }
  }
  return { ok: false, error: `未找到可解析的平衡JSON块${firstError ? `(首块错误:${firstError})` : ''}`, snippet }
}

/** 按码点截断超长字符串,截断时以“…”结尾且总长恰为 max(防镜头字段超长撑爆提示词/界面) */
export function clampString(value: string, max: number): { value: string; clamped: boolean } {
  const chars = Array.from(value)
  if (chars.length <= max) return { value, clamped: false }
  if (max <= 1) return { value: max === 1 ? '…' : '', clamped: true }
  return { value: `${chars.slice(0, max - 1).join('')}…`, clamped: true }
}

export type ClampNumberResult = { value: number; status: 'kept' | 'clamped' | 'fallback' }

/** 数值钳制:接受数字或数字字符串;非有限值回退 fallback,越界钳到边界(而非整体作废) */
export function clampNumber(value: unknown, min: number, max: number, fallback: number): ClampNumberResult {
  const num =
    typeof value === 'number' ? value
    : typeof value === 'string' && value.trim() !== '' ? Number(value)
    : Number.NaN
  if (!Number.isFinite(num)) return { value: fallback, status: 'fallback' }
  if (num < min) return { value: min, status: 'clamped' }
  if (num > max) return { value: max, status: 'clamped' }
  return { value: num, status: 'kept' }
}

export type CoerceEnumResult<T extends string> = { value: T; status: 'exact' | 'coerced' | 'fallback' }

// 归一口径:小写并去掉空格/连字符/下划线,让 "A-Roll"/"b roll"/"gpt image" 都能命中合法值
const normalizeToken = (value: string) => value.toLowerCase().replace(/[\s\-_]+/g, '')

/**
 * 枚举近似匹配:精确命中 → 归一后相等 → 归一后唯一前缀命中,否则回退 fallback。
 * status 区分 exact/coerced/fallback,供调用方记录修复动作(不静默)。
 */
export function coerceEnum<T extends string>(value: unknown, allowed: readonly T[], fallback: T): CoerceEnumResult<T> {
  if (typeof value === 'string') {
    const exact = allowed.find((item) => item === value)
    if (exact) return { value: exact, status: 'exact' }
    const norm = normalizeToken(value)
    if (norm) {
      const equal = allowed.filter((item) => normalizeToken(item) === norm)
      if (equal.length === 1) return { value: equal[0], status: 'coerced' }
      const prefixed = allowed.filter((item) => normalizeToken(item).startsWith(norm))
      if (prefixed.length === 1) return { value: prefixed[0], status: 'coerced' }
    }
  }
  return { value: fallback, status: 'fallback' }
}

/** 相邻重复台词检测(模型复读):返回与上一条 trim 后完全相同的下标;空串不计入 */
export function dedupeAdjacent(texts: string[]): number[] {
  const duplicates: number[] = []
  for (let i = 1; i < texts.length; i++) {
    const current = texts[i].trim()
    if (current && current === texts[i - 1].trim()) duplicates.push(i)
  }
  return duplicates
}

/** 修复动作摘要:供写入末镜 notes 的单行文本;超过 shown 条折叠计数;无修复返回空串(不写注记) */
export function summarizeRepairs(repairs: string[], shown = 6): string {
  if (!repairs.length) return ''
  const head = repairs.slice(0, shown)
  const rest = repairs.length > shown ? `(等共${repairs.length}处)` : ''
  return `模型输出修复记录:${head.join('、')}${rest}`
}

/** 相邻镜头台词完全相同时追加到该镜 notes 的警示文案(不静默丢弃台词) */
export const DUPLICATE_SCRIPT_WARNING = '⚠模型复读,请改写'

/** 原始值的日志预览:非字符串序列化,超长按码点截断 */
export function previewValue(value: unknown, max = 24): string {
  const raw = typeof value === 'string' ? value : (JSON.stringify(value) ?? String(value))
  const chars = Array.from(raw)
  return chars.length > max ? `${chars.slice(0, max).join('')}…` : raw
}

/** 枚举修复动作的统一描述:exact 返回空串(无需记录) */
export function describeEnumRepair(label: string, raw: unknown, result: CoerceEnumResult<string>): string {
  if (result.status === 'exact') return ''
  if (result.status === 'coerced') return `${label}近似修正"${previewValue(raw)}"→"${result.value}"`
  return raw === undefined ? `${label}缺失,回退"${result.value}"` : `${label}非法值"${previewValue(raw)}",回退"${result.value}"`
}

/** 数值修复动作的统一描述:kept 返回空串 */
export function describeNumberRepair(label: string, raw: unknown, result: ClampNumberResult): string {
  if (result.status === 'kept') return ''
  if (result.status === 'clamped') return `${label}越界钳制为${result.value}`
  return raw === undefined ? `${label}缺失,回退${result.value}` : `${label}非法值"${previewValue(raw)}",回退${result.value}`
}
