/**
 * svg-gen 执行器：文本模型直接书写 SVG 矢量素材（背景场景 / 元素贴纸）。
 *
 * 与 gpt-image 的分工：gpt-image 走扩散模型产位图，svg-gen 走代码生成产矢量——
 * 矢量素材天生可被 Remotion 内联分层动画（见 remotion/svg-layer.tsx），且体积小、无限清晰。
 * 风格一致性：提示词组装消费项目 style.json 快照中的 svgKit（沉淀层，系列复用），
 * 主体描述来自镜头 visualPrompt（一次性层）——见 lib/svg-prompt.ts 的槽位纪律。
 *
 * 产物校验失败时把消毒错误逐字反馈给模型重试一次（自修复回路），仍失败则任务失败留痕。
 */

import { ProjectStyleMetaSchema, type GenerationTask } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { getProviderConfig } from '@/lib/settings-store'
import { buildSvgSystemPrompt, buildSvgUserPrompt, listTopLayers, sanitizeSvg, type SvgPromptInput } from '@/lib/svg-prompt'
import { log } from '@/worker/logger'

const REQUEST_TIMEOUT_MS = 180_000
const RETRY_DELAYS_MS = [2_000, 8_000]

function combineSignals(outer?: AbortSignal): AbortSignal {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  return outer ? AbortSignal.any([outer, timeout]) : timeout
}

function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const onAbort = () => { clearTimeout(timer); reject(new AppError('WORKER_STOPPING', '优雅停机，取消重试等待', 499)) }
    const timer = setTimeout(() => { signal?.removeEventListener('abort', onAbort); resolve() }, ms)
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

type TextProvider = { baseUrl: string; model: string; apiKey: string }

/** 429/5xx/网络错误自动重试（对齐 gpt-image 执行器的退避节奏），其余错误直接抛出 */
async function chatCompletion(
  provider: TextProvider,
  messages: Array<{ role: string; content: string }>,
  task: GenerationTask,
  outerSignal?: AbortSignal,
): Promise<string> {
  const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/chat/completions`
  const label = `SVG 文本服务(${provider.model} 任务 ${task.id})`
  let lastError: unknown = new AppError('SVG_PROVIDER_ERROR', `${label}未知失败`, 502, true)
  for (let attempt = 1; attempt <= RETRY_DELAYS_MS.length + 1; attempt++) {
    if (outerSignal?.aborted) throw new AppError('WORKER_STOPPING', `优雅停机，取消${label}`, 499)
    let retryable = false
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
        body: JSON.stringify({
          model: provider.model,
          messages,
          temperature: 0.6,
          max_tokens: 16_000,
        }),
        signal: combineSignals(outerSignal),
      })
      if (response.ok) {
        const payload = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
        const content = payload.choices?.[0]?.message?.content ?? ''
        if (!content.trim()) throw new AppError('SVG_PROVIDER_EMPTY', `${label}返回了空内容`, 502, true)
        return content
      }
      retryable = response.status === 429 || response.status >= 500
      const summary = (await response.text().catch(() => '')).slice(0, 300)
      lastError = new AppError('SVG_PROVIDER_ERROR', `${label}返回 ${response.status}：${summary || '(空响应体)'}`, 502, retryable)
    } catch (error) {
      if (error instanceof AppError && !error.retryable) throw error
      if (outerSignal?.aborted) throw new AppError('WORKER_STOPPING', `优雅停机，取消${label}`, 499)
      retryable = true
      const reason = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
      lastError = new AppError('SVG_PROVIDER_NETWORK', `${label}网络错误（单次超时 ${REQUEST_TIMEOUT_MS}ms）：${reason}`, 502, true)
    }
    if (!retryable || attempt > RETRY_DELAYS_MS.length) throw lastError
    const delayMs = RETRY_DELAYS_MS[attempt - 1]
    log('warn', 'svg-gen 请求重试', { taskId: task.id, attempt, delayMs })
    await sleep(delayMs, outerSignal)
  }
  throw lastError
}

/** task.input → 提示词输入（style 快照里的 svgKit 是沉淀层唯一来源，与图片链路同源 style.json） */
export function svgPromptInputOf(input: Record<string, unknown>): SvgPromptInput {
  const styleParsed = ProjectStyleMetaSchema.safeParse(input.style)
  const svgKit = styleParsed.success ? styleParsed.data.svgKit : undefined
  const visualPrompt = String(input.visualPrompt ?? '')
  // 画面提示里显式声明贴纸/透明底时切 sticker 角色，默认全画幅场景
  const wantsSticker = /透明底|贴纸|sticker|transparent background/i.test(visualPrompt)
  return {
    visualPrompt,
    aspectRatio: String(input.aspectRatio ?? '16:9'),
    svgKit,
    assetRole: wantsSticker ? 'sticker' : 'scene',
    rejectionReason: typeof input.rejectionReason === 'string' && input.rejectionReason.trim() ? input.rejectionReason : undefined,
  }
}

export async function executeSvgGen(task: GenerationTask, context: { signal?: AbortSignal } = {}) {
  const provider = await getProviderConfig('text')
  if (!provider.apiKey) throw new AppError('TEXT_API_KEY_MISSING', '未配置文本服务 API Key（SVG 生成走文本模型），请在设置页配置', 400)
  if (!provider.baseUrl || !provider.model) throw new AppError('TEXT_API_NOT_CONFIGURED', '文本服务地址或模型未配置，无法生成 SVG', 400)

  const input = task.input as Record<string, unknown>
  const promptInput = svgPromptInputOf(input)
  const systemPrompt = buildSvgSystemPrompt()
  const userPrompt = buildSvgUserPrompt(promptInput)

  const messages: Array<{ role: string; content: string }> = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ]

  let lastFailure = ''
  for (let round = 1; round <= 2; round++) {
    const raw = await chatCompletion(provider, messages, task, context.signal)
    try {
      const { svg, warnings } = sanitizeSvg(raw, promptInput.aspectRatio)
      const layers = listTopLayers(svg)
      if (warnings.length > 0) log('warn', 'svg-gen 产物消毒告警', { taskId: task.id, warnings })
      log('info', 'svg-gen 产出', { taskId: task.id, bytes: svg.length, layers, round })
      return {
        buffer: Buffer.from(svg, 'utf-8'),
        mimeType: 'image/svg+xml',
        fileName: `${task.id}.svg`,
        model: provider.model,
        source: 'svg-gen',
      }
    } catch (error) {
      lastFailure = error instanceof Error ? error.message : String(error)
      log('warn', 'svg-gen 产物校验失败，带错误反馈重试', { taskId: task.id, round, error: lastFailure })
      // 自修复回路：把模型上一轮输出与校验错误一起回喂，要求只输出修正后的完整 SVG
      messages.push({ role: 'assistant', content: raw.slice(0, 12_000) })
      messages.push({
        role: 'user',
        content: `Your previous output failed validation: ${lastFailure}. Re-output the COMPLETE corrected SVG only, following every rule in the system prompt.`,
      })
    }
  }
  throw new AppError('SVG_OUTPUT_INVALID', `SVG 产物两轮均未通过校验：${lastFailure}`, 502, true)
}
