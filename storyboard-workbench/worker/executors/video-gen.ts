/**
 * 图生视频执行器骨架（P0-② 转场缝合）—— 本波不接线，仅提供可独立调用的实现。
 *
 * ┌──────────────────── 接线步骤（下一波做，本文件零改动即可挂载） ────────────────────┐
 * │ 1. lib/contracts.ts：GenerationTaskSchema.executor 枚举加 'video-gen'；             │
 * │    （可选）GenerationMethodSchema 加 'video-gen' 供镜头选择生成方式。               │
 * │ 2. worker/execute-task.ts：加分支                                                    │
 * │      if (task.executor === 'video-gen') return executeVideoGenTask(task, context)   │
 * │    executeVideoGenTask 为薄封装：从 task.input 里取 seam 快照与前后帧资产路径，      │
 * │    调 buildSeamVideoRequest() 组请求，再调本文件 executeVideoGen()，产物按           │
 * │    现有 finishTask 流程回填（mimeType video/mp4）。                                  │
 * │ 3. app/api：任务创建路由允许 executor='video-gen'（复用现有任务创建端点）。          │
 * │ 4. UI 触发点：分镜台 seam 编辑器（另一代理负责）加「生成 AI 过渡」按钮，             │
 * │    传前镜末帧 + 后镜首帧的资产相对路径。                                             │
 * │ 5. 环境变量（见下方 PROVIDER_ENV 表）配置任一服务商 Key 即可跑通。                   │
 * └──────────────────────────────────────────────────────────────────────────────────┘
 *
 * 服务商适配层（API 格式依据 docs/research/2026-07-20-图生视频执行器调研.md）：
 * - kling    可灵官方开放平台：JWT(AK/SK) 鉴权，POST /v1/videos/image2video，
 *            首尾帧字段 image + image_tail（纯 Base64 无前缀），轮询 GET 同路径 /{task_id}
 * - seedance 火山方舟：API Key 鉴权，POST /api/v3/contents/generations/tasks，
 *            content 数组 role=first_frame/last_frame（DataURI），轮询 GET 同路径 /{id}
 * - runway   Runway 开发者平台：API Key + X-Runway-Version 头，POST /v1/image_to_video，
 *            promptImage 数组 position=first/last（DataURI），轮询 GET /v1/tasks/{id}
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createHmac } from 'node:crypto'
import { tmpdir } from 'node:os'
import path from 'node:path'
import {
  VideoGenRequestSchema,
  VideoGenResultSchema,
  estimateVideoGenCostCny,
  type VideoGenProvider,
  type VideoGenRequest,
  type VideoGenResult,
} from '@/lib/video-gen-contracts'
import { AppError } from '@/lib/errors'
import { log } from '@/worker/logger'

// ---------- 常量 ----------

/** 单次 HTTP 请求超时（提交/轮询/下载共用） */
const REQUEST_TIMEOUT_MS = 60_000
/** 轮询间隔：可灵官方建议 ~10s、火山建议 8-15s，取下限兼顾响应速度 */
const POLL_INTERVAL_MS = 8_000
/** 任务总超时：实测 5 秒片生成 1-5 分钟，高峰期更久，留足余量 */
const POLL_TIMEOUT_MS = 15 * 60_000

/** 各服务商所需环境变量（报错信息与文档共用此表） */
export const PROVIDER_ENV: Record<VideoGenProvider, { keys: string[]; hint: string }> = {
  kling: {
    keys: ['KLING_ACCESS_KEY', 'KLING_SECRET_KEY'],
    hint: '可灵官方开放平台用 AccessKey+SecretKey 签 JWT；走 OpenAI 兼容网关时可只配 KLING_API_KEY（直接作 Bearer）',
  },
  seedance: {
    keys: ['ARK_API_KEY'],
    hint: '火山方舟控制台创建 API Key（即梦/Seedance 系列模型）',
  },
  runway: {
    keys: ['RUNWAY_API_KEY'],
    hint: 'Runway 开发者平台（dev.runwayml.com）创建的 API Key，与网页版订阅额度互不相通',
  },
}

// ---------- 通用小工具 ----------

function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer)
      reject(new AppError('WORKER_STOPPING', '优雅停机，取消图生视频等待', 499))
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

function combineSignals(outer?: AbortSignal): AbortSignal {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  return outer ? AbortSignal.any([outer, timeout]) : timeout
}

/** Base64URL 编码（JWT 用：+/ 换 -_，去掉 = 填充） */
function base64Url(input: Buffer | string): string {
  const buffer = typeof input === 'string' ? Buffer.from(input, 'utf8') : input
  return buffer.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** 帧图片的中间表示：URL 直接透传；本地文件读成 Base64（各 adapter 再转成自家要求的格式） */
export type FrameImage =
  | { kind: 'url'; url: string }
  | { kind: 'base64'; base64: string; mimeType: string }

const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
}

/** 读取帧图片：http(s) 视为公网 URL 透传，其余按本地绝对路径读文件 */
async function loadFrameImage(pathOrUrl: string): Promise<FrameImage> {
  if (/^https?:\/\//i.test(pathOrUrl)) return { kind: 'url', url: pathOrUrl }
  const mimeType = MIME_BY_EXT[path.extname(pathOrUrl).toLowerCase()]
  if (!mimeType) {
    throw new AppError('VIDEO_GEN_BAD_FRAME', `帧图片格式不支持（仅 png/jpg/webp）：${pathOrUrl}`, 400)
  }
  const buffer = await readFile(pathOrUrl).catch((error: unknown) => {
    const reason = error instanceof Error ? error.message : String(error)
    throw new AppError('VIDEO_GEN_BAD_FRAME', `帧图片读取失败：${pathOrUrl}（${reason}）`, 400)
  })
  if (buffer.byteLength === 0) throw new AppError('VIDEO_GEN_BAD_FRAME', `帧图片为空文件：${pathOrUrl}`, 400)
  return { kind: 'base64', base64: buffer.toString('base64'), mimeType }
}

/** DataURI 形式（Seedance/Runway 要求带前缀；可灵要求裸 Base64） */
function toDataUri(image: FrameImage): string {
  return image.kind === 'url' ? image.url : `data:${image.mimeType};base64,${image.base64}`
}

/** 裸 Base64 形式（可灵专用：文档明确要求不带 data: 前缀） */
function toRawBase64OrUrl(image: FrameImage): string {
  return image.kind === 'url' ? image.url : image.base64
}

// ---------- 纯函数区：鉴权 / 请求体 / 轮询解析（tests/lib/video-gen.test.ts 覆盖） ----------

/**
 * 可灵官方 JWT：HS256，payload = { iss: AccessKey, exp: now+30min, nbf: now-5s }。
 * 与官方 Python 示例 jwt.encode 逐字节对齐（header 含 typ: 'JWT'）。
 */
export function buildKlingJwt(accessKey: string, secretKey: string, nowSec = Math.floor(Date.now() / 1000)): string {
  const header = base64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = base64Url(JSON.stringify({ iss: accessKey, exp: nowSec + 1800, nbf: nowSec - 5 }))
  const signature = base64Url(createHmac('sha256', secretKey).update(`${header}.${payload}`).digest())
  return `${header}.${payload}.${signature}`
}

/** 可灵请求体：image=首帧、image_tail=尾帧（裸 Base64/URL），mode 由分辨率映射（720p→std / 1080p→pro） */
export function buildKlingRequestBody(request: VideoGenRequest, first: FrameImage, last: FrameImage) {
  return {
    model_name: request.model || 'kling-v1-6',
    image: toRawBase64OrUrl(first),
    image_tail: toRawBase64OrUrl(last),
    prompt: request.prompt,
    ...(request.negativePrompt ? { negative_prompt: request.negativePrompt } : {}),
    // 官方 duration 仅支持字符串 '5' | '10'：≤5 秒取 '5'，其余取 '10'
    duration: request.durationSec <= 5 ? '5' : '10',
    // 480p 档可灵没有，并入 std（720p）
    mode: request.resolution === '1080p' ? 'pro' : 'std',
    aspect_ratio: request.aspectRatio,
  }
}

/**
 * 火山方舟（即梦/Seedance）请求体：content 数组，图片项带 role=first_frame/last_frame。
 * 输出参数以文本参数形式附在提示词尾部（--resolution/--duration/--ratio 是方舟官方约定，
 * 对 seedance 1.0 与 2.0 系列通用；2.0 也接受顶层字段，但文本参数兼容面更大）。
 */
export function buildSeedanceRequestBody(request: VideoGenRequest, first: FrameImage, last: FrameImage) {
  const durationSec = Math.min(Math.max(request.durationSec, 4), 15)
  const textWithParams = `${request.prompt} --resolution ${request.resolution} --duration ${durationSec} --ratio ${request.aspectRatio}`
  return {
    model: request.model || 'doubao-seedance-1-0-lite-i2v-250428',
    content: [
      { type: 'text', text: textWithParams },
      { type: 'image_url', image_url: { url: toDataUri(first) }, role: 'first_frame' },
      { type: 'image_url', image_url: { url: toDataUri(last) }, role: 'last_frame' },
    ],
  }
}

/** Runway gen4_turbo 支持的比例映射（gen4_turbo 输出固定 720p 档，分辨率字段不参与） */
const RUNWAY_RATIO: Record<VideoGenRequest['aspectRatio'], string> = {
  '16:9': '1280:720',
  '9:16': '720:1280',
  '1:1': '960:960',
}

/** Runway 请求体：promptImage 数组 position=first/last；不支持负向提示词（静默忽略） */
export function buildRunwayRequestBody(request: VideoGenRequest, first: FrameImage, last: FrameImage) {
  return {
    model: request.model || 'gen4_turbo',
    promptImage: [
      { uri: toDataUri(first), position: 'first' },
      { uri: toDataUri(last), position: 'last' },
    ],
    promptText: request.prompt,
    duration: request.durationSec <= 5 ? 5 : 10,
    ratio: RUNWAY_RATIO[request.aspectRatio],
    ...(request.seed !== undefined ? { seed: request.seed } : {}),
  }
}

/** 轮询解析结果的统一形态 */
export type PollOutcome =
  | { state: 'pending' }
  | { state: 'succeeded'; videoUrl: string }
  | { state: 'failed'; reason: string }

/** 可灵轮询响应：data.task_status ∈ submitted/processing/succeed/failed，产物在 data.task_result.videos[0].url */
export function parseKlingPollResponse(json: unknown): PollOutcome {
  const data = (json as { data?: Record<string, unknown> })?.data ?? {}
  const status = String(data.task_status ?? '')
  if (status === 'succeed') {
    const result = data.task_result as { videos?: Array<{ url?: string }> } | undefined
    const url = result?.videos?.[0]?.url
    if (!url) return { state: 'failed', reason: '任务成功但未返回视频地址' }
    return { state: 'succeeded', videoUrl: url }
  }
  if (status === 'failed') {
    return { state: 'failed', reason: String(data.task_status_msg ?? '服务商未说明原因') }
  }
  return { state: 'pending' }
}

/** 火山方舟轮询响应：status ∈ queued/running/succeeded/failed/cancelled/expired，产物在 content.video_url */
export function parseSeedancePollResponse(json: unknown): PollOutcome {
  const body = (json as Record<string, unknown>) ?? {}
  const status = String(body.status ?? '')
  if (status === 'succeeded') {
    const content = body.content as { video_url?: string } | undefined
    if (!content?.video_url) return { state: 'failed', reason: '任务成功但未返回视频地址' }
    return { state: 'succeeded', videoUrl: content.video_url }
  }
  if (status === 'failed' || status === 'cancelled' || status === 'expired') {
    const error = body.error as { message?: string } | undefined
    return { state: 'failed', reason: error?.message ?? `任务状态 ${status}` }
  }
  return { state: 'pending' }
}

/** Runway 轮询响应：status ∈ PENDING/THROTTLED/RUNNING/SUCCEEDED/FAILED，产物在 output[0] */
export function parseRunwayPollResponse(json: unknown): PollOutcome {
  const body = (json as Record<string, unknown>) ?? {}
  const status = String(body.status ?? '')
  if (status === 'SUCCEEDED') {
    const output = body.output as string[] | undefined
    if (!output?.[0]) return { state: 'failed', reason: '任务成功但未返回视频地址' }
    return { state: 'succeeded', videoUrl: output[0] }
  }
  if (status === 'FAILED') {
    return { state: 'failed', reason: String(body.failure ?? body.failureCode ?? '服务商未说明原因') }
  }
  return { state: 'pending' }
}

// ---------- 服务商适配层 ----------

type ProviderAdapter = {
  /** 从环境变量组装鉴权头；未配 Key 时抛 VIDEO_GEN_API_KEY_MISSING */
  buildAuthHeaders(): Record<string, string>
  /** 提交任务端点（完整 URL） */
  submitUrl(): string
  /** 轮询端点（完整 URL） */
  pollUrl(taskId: string): string
  buildBody(request: VideoGenRequest, first: FrameImage, last: FrameImage): unknown
  /** 从提交响应中提取任务 ID */
  extractTaskId(json: unknown): string
  parsePoll(json: unknown): PollOutcome
  defaultModel: string
}

function requireEnv(provider: VideoGenProvider, name: string): string {
  const value = process.env[name]?.trim()
  if (!value) {
    const { keys, hint } = PROVIDER_ENV[provider]
    throw new AppError(
      'VIDEO_GEN_API_KEY_MISSING',
      `图生视频服务商 ${provider} 未配置密钥：需要环境变量 ${keys.join(' + ')}（${hint}）`,
      400,
    )
  }
  return value
}

const klingAdapter: ProviderAdapter = {
  buildAuthHeaders() {
    // 官方双 Key（JWT）优先；单 Key 兜底适配 OpenAI 兼容网关（直接 Bearer）
    const directKey = process.env.KLING_API_KEY?.trim()
    if (directKey) return { Authorization: `Bearer ${directKey}`, 'Content-Type': 'application/json' }
    const accessKey = requireEnv('kling', 'KLING_ACCESS_KEY')
    const secretKey = requireEnv('kling', 'KLING_SECRET_KEY')
    return { Authorization: `Bearer ${buildKlingJwt(accessKey, secretKey)}`, 'Content-Type': 'application/json' }
  },
  submitUrl() {
    const base = (process.env.KLING_BASE_URL || 'https://api-beijing.klingai.com').replace(/\/+$/, '')
    return `${base}/v1/videos/image2video`
  },
  pollUrl(taskId) {
    return `${this.submitUrl()}/${encodeURIComponent(taskId)}`
  },
  buildBody: buildKlingRequestBody,
  extractTaskId(json) {
    return String((json as { data?: { task_id?: string } })?.data?.task_id ?? '')
  },
  parsePoll: parseKlingPollResponse,
  defaultModel: 'kling-v1-6',
}

const seedanceAdapter: ProviderAdapter = {
  buildAuthHeaders() {
    const apiKey = requireEnv('seedance', 'ARK_API_KEY')
    return { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }
  },
  submitUrl() {
    const base = (process.env.SEEDANCE_BASE_URL || 'https://ark.cn-beijing.volces.com').replace(/\/+$/, '')
    return `${base}/api/v3/contents/generations/tasks`
  },
  pollUrl(taskId) {
    return `${this.submitUrl()}/${encodeURIComponent(taskId)}`
  },
  buildBody: buildSeedanceRequestBody,
  extractTaskId(json) {
    return String((json as { id?: string })?.id ?? '')
  },
  parsePoll: parseSeedancePollResponse,
  defaultModel: 'doubao-seedance-1-0-lite-i2v-250428',
}

const runwayAdapter: ProviderAdapter = {
  buildAuthHeaders() {
    const apiKey = requireEnv('runway', 'RUNWAY_API_KEY')
    return {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      // Runway 要求显式声明 API 版本日期，否则 400
      'X-Runway-Version': process.env.RUNWAY_VERSION || '2024-11-06',
    }
  },
  submitUrl() {
    const base = (process.env.RUNWAY_BASE_URL || 'https://api.dev.runwayml.com').replace(/\/+$/, '')
    return `${base}/v1/image_to_video`
  },
  pollUrl(taskId) {
    const base = (process.env.RUNWAY_BASE_URL || 'https://api.dev.runwayml.com').replace(/\/+$/, '')
    return `${base}/v1/tasks/${encodeURIComponent(taskId)}`
  },
  buildBody: buildRunwayRequestBody,
  extractTaskId(json) {
    return String((json as { id?: string })?.id ?? '')
  },
  parsePoll: parseRunwayPollResponse,
  defaultModel: 'gen4_turbo',
}

const ADAPTERS: Record<VideoGenProvider, ProviderAdapter> = {
  kling: klingAdapter,
  seedance: seedanceAdapter,
  runway: runwayAdapter,
}

// ---------- 主流程 ----------

export type VideoGenContext = {
  /** 优雅停机信号（对齐现有执行器约定） */
  signal?: AbortSignal
  /** 产物落盘目录，缺省为系统临时目录（接线后由调度层传项目资产目录） */
  outputDir?: string
}

async function fetchJson(label: string, url: string, init: RequestInit, outerSignal?: AbortSignal): Promise<unknown> {
  let response: Response
  try {
    response = await fetch(url, { ...init, signal: combineSignals(outerSignal) })
  } catch (error) {
    if (outerSignal?.aborted) throw new AppError('WORKER_STOPPING', `优雅停机，取消${label}`, 499)
    const reason = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
    throw new AppError('VIDEO_GEN_NETWORK', `${label}网络错误（单次超时 ${REQUEST_TIMEOUT_MS}ms）：${reason}`, 502, true)
  }
  if (!response.ok) {
    const summary = (await response.text().catch(() => '')).slice(0, 300)
    const retryable = response.status === 429 || response.status >= 500
    throw new AppError('VIDEO_GEN_PROVIDER_ERROR', `${label}返回 ${response.status}：${summary || '(空响应体)'}`, 502, retryable)
  }
  return response.json().catch((error: unknown) => {
    const reason = error instanceof Error ? error.message : String(error)
    throw new AppError('VIDEO_GEN_PROVIDER_ERROR', `${label}响应不是合法 JSON：${reason}`, 502, true)
  })
}

/**
 * 统一入口：首尾帧 → 提交任务 → 轮询 → 下载产物落盘。
 * 三家服务商全部是异步任务模型（提交拿 task_id，轮询到 succeed 后拿临时下载 URL），
 * 下载 URL 有效期最短仅 24 小时，所以必须在此处完成落盘而不是把 URL 交给上游。
 */
export async function executeVideoGen(rawRequest: VideoGenRequest, context: VideoGenContext = {}): Promise<VideoGenResult> {
  const request = VideoGenRequestSchema.parse(rawRequest)
  const adapter = ADAPTERS[request.provider]
  const headers = adapter.buildAuthHeaders()
  const startedAt = Date.now()

  const [first, last] = await Promise.all([loadFrameImage(request.firstFramePath), loadFrameImage(request.lastFramePath)])
  const body = adapter.buildBody(request, first, last)
  const label = `图生视频(${request.provider})`

  const submitJson = await fetchJson(`${label}提交`, adapter.submitUrl(), { method: 'POST', headers, body: JSON.stringify(body) }, context.signal)
  const taskId = adapter.extractTaskId(submitJson)
  if (!taskId) throw new AppError('VIDEO_GEN_PROVIDER_ERROR', `${label}提交后未返回任务 ID`, 502, true)
  log('info', '图生视频任务已提交', { provider: request.provider, taskId })

  // 轮询直到成功/失败/超时（每轮之间响应优雅停机信号）
  let videoUrl = ''
  const deadline = startedAt + POLL_TIMEOUT_MS
  for (;;) {
    if (Date.now() > deadline) {
      throw new AppError('VIDEO_GEN_TIMEOUT', `${label}任务 ${taskId} 超过 ${POLL_TIMEOUT_MS / 60_000} 分钟未完成`, 504, true)
    }
    await sleep(POLL_INTERVAL_MS, context.signal)
    const pollJson = await fetchJson(`${label}轮询`, adapter.pollUrl(taskId), { method: 'GET', headers: adapter.buildAuthHeaders() }, context.signal)
    const outcome = adapter.parsePoll(pollJson)
    if (outcome.state === 'succeeded') {
      videoUrl = outcome.videoUrl
      break
    }
    if (outcome.state === 'failed') {
      throw new AppError('VIDEO_GEN_TASK_FAILED', `${label}任务 ${taskId} 失败：${outcome.reason}`, 502)
    }
  }

  // 下载产物并落盘（服务商 URL 短时效，不能外泄给上游）
  let download: Response
  try {
    download = await fetch(videoUrl, { signal: combineSignals(context.signal) })
  } catch (error) {
    if (context.signal?.aborted) throw new AppError('WORKER_STOPPING', '优雅停机，取消视频下载', 499)
    const reason = error instanceof Error ? error.message : String(error)
    throw new AppError('VIDEO_GEN_NETWORK', `视频下载网络错误：${reason}`, 502, true)
  }
  if (!download.ok) throw new AppError('VIDEO_GEN_PROVIDER_ERROR', `视频下载返回 ${download.status}`, 502, true)
  const buffer = Buffer.from(await download.arrayBuffer())
  if (buffer.byteLength === 0) throw new AppError('VIDEO_GEN_EMPTY', `${label}返回了空视频文件`, 502, true)

  const outputDir = context.outputDir ?? path.join(tmpdir(), 'video-gen')
  await mkdir(outputDir, { recursive: true })
  const videoPath = path.join(outputDir, `video-gen-${request.provider}-${Date.now()}.mp4`)
  await writeFile(videoPath, buffer)

  return VideoGenResultSchema.parse({
    videoPath,
    provider: request.provider,
    model: request.model || adapter.defaultModel,
    taskId,
    durationSec: request.durationSec,
    elapsedMs: Date.now() - startedAt,
    costEstimateCny: estimateVideoGenCostCny(request.provider, request.durationSec, request.resolution),
    fileSize: buffer.byteLength,
  })
}
