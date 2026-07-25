import { appendFileSync, mkdirSync, renameSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'

// 与 lib/project-store.ts 的 DATA_ROOT 取值逻辑保持一致(自行实现,保证 Worker 层日志不依赖 lib 的加载副作用)
export const WORKER_DATA_ROOT = process.env.STORYBOARD_DATA_ROOT
  ? path.resolve(process.env.STORYBOARD_DATA_ROOT)
  : path.join(process.cwd(), '.storyboard-data')

const LOG_DIR = path.join(WORKER_DATA_ROOT, 'logs')
export const WORKER_LOG_FILE = path.join(LOG_DIR, 'worker.log')
const ROTATED_LOG_FILE = `${WORKER_LOG_FILE}.1`
const MAX_LOG_BYTES = 5 * 1024 * 1024

export type LogLevel = 'info' | 'warn' | 'error'
export type LogFields = Record<string, unknown> & {
  taskId?: string
  projectId?: string
  executor?: string
  durationMs?: number
  error?: unknown
}

// ===== 任务耗时指标(纯函数,供 Worker 累计与摘要) =====

export type TaskDurationRecord = { executor: string; durationMs: number }
export type DurationSummary = { count: number; p50: number; p95: number; max: number }

/**
 * 纯函数:环形累计——追加一条并裁剪到 cap 条以内(超出丢最旧),不变异入参数组。
 * Worker 用它维护"最近 N 条任务耗时"的内存窗口。
 */
export function pushCapped<T>(buffer: readonly T[], item: T, cap: number): T[] {
  const next = [...buffer, item]
  return next.length > cap ? next.slice(next.length - cap) : next
}

/**
 * 纯函数:按执行器聚合任务耗时的 P50/P95/max/count。
 * 分位数采用 nearest-rank 法:P(q) = 升序排列后第 ceil(q×n) 个样本(1-based),
 * 因此 n=1 时 P50=P95=max=唯一样本;空输入返回空对象。不变异入参。
 */
export function summarizeDurations(records: Array<{ executor: string; durationMs: number }>): Record<string, DurationSummary> {
  const groups = new Map<string, number[]>()
  for (const { executor, durationMs } of records) {
    const list = groups.get(executor)
    if (list) list.push(durationMs)
    else groups.set(executor, [durationMs])
  }
  const result: Record<string, DurationSummary> = {}
  for (const [executor, durations] of groups) {
    const sorted = [...durations].sort((a, b) => a - b)
    const rank = (q: number) => sorted[Math.max(0, Math.ceil(q * sorted.length) - 1)]
    result[executor] = { count: sorted.length, p50: rank(0.5), p95: rank(0.95), max: sorted[sorted.length - 1] }
  }
  return result
}

/** JSONL 里保留堆栈便于排障,超长截断 */
function serializeError(error: unknown): string {
  if (error instanceof Error) return (error.stack || `${error.name}: ${error.message}`).slice(0, 1500)
  if (typeof error === 'string') return error.slice(0, 1500)
  try {
    return (JSON.stringify(error) ?? String(error)).slice(0, 1500)
  } catch {
    return String(error).slice(0, 1500)
  }
}

/** console 只展示错误首行,避免刷屏 */
function shortError(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`.slice(0, 200)
  return serializeError(error).split('\n')[0].slice(0, 200)
}

function rotateIfNeeded(incomingBytes: number) {
  try {
    const size = statSync(WORKER_LOG_FILE).size
    if (size + incomingBytes <= MAX_LOG_BYTES) return
    rmSync(ROTATED_LOG_FILE, { force: true })
    renameSync(WORKER_LOG_FILE, ROTATED_LOG_FILE)
  } catch {
    // 文件不存在或被占用:跳过轮转,继续追加,下次再试
  }
}

// 文件写失败后暂停 30 秒再重试,避免磁盘异常时每条日志都抛错刷屏
let suppressFileUntil = 0

function writeLine(line: string) {
  if (Date.now() < suppressFileUntil) return
  try {
    mkdirSync(LOG_DIR, { recursive: true })
    rotateIfNeeded(Buffer.byteLength(line, 'utf8'))
    appendFileSync(WORKER_LOG_FILE, line, 'utf8')
  } catch (error) {
    suppressFileUntil = Date.now() + 30_000
    console.error(`[worker] [错误] 日志文件写入失败,30 秒内仅输出到控制台:${shortError(error)}`)
  }
}

function formatConsole(level: LogLevel, event: string, fields: LogFields): string {
  const parts: string[] = []
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null || value === '') continue
    if (key === 'error') parts.push(`错误=${shortError(value)}`)
    else if (key === 'durationMs') parts.push(`耗时=${value}ms`)
    else if (typeof value === 'object') {
      try {
        parts.push(`${key}=${JSON.stringify(value).slice(0, 120)}`)
      } catch {
        parts.push(`${key}=[object]`)
      }
    } else parts.push(`${key}=${String(value)}`)
  }
  const tag = level === 'error' ? '[错误] ' : level === 'warn' ? '[警告] ' : ''
  return `[worker] ${tag}${event}${parts.length ? ` ${parts.join(' ')}` : ''}`
}

/**
 * 结构化日志:JSON Lines 落盘到 .storyboard-data/logs/worker.log(超 5MB 轮转为 worker.log.1),
 * 同时输出人类可读的 console 一行。本函数保证不抛异常。
 */
export function log(level: LogLevel, event: string, fields: LogFields = {}) {
  const ts = new Date().toISOString()
  let line: string
  try {
    const entry: Record<string, unknown> = { ts, level, event, ...fields }
    if (entry.error !== undefined) entry.error = serializeError(fields.error)
    line = `${JSON.stringify(entry)}\n`
  } catch {
    line = `${JSON.stringify({ ts, level, event, note: '日志字段序列化失败' })}\n`
  }
  writeLine(line)
  const text = formatConsole(level, event, fields)
  if (level === 'error') console.error(text)
  else if (level === 'warn') console.warn(text)
  else console.log(text)
}
