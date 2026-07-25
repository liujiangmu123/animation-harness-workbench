import { readFile } from 'node:fs/promises'
import { z } from 'zod'
import {
  ProjectStyleMetaSchema,
  TaskCastMemberSchema,
  type GenerationTask,
  type StyleNegativeDisciplineEntry,
  type StyleReferenceAnchor,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { findAsset } from '@/lib/asset-store'
import { castToPromptLines } from '@/lib/cast-utils'
import { getProject, getProjectDir } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'
import { getProviderConfig } from '@/lib/settings-store'
import { log } from '@/worker/logger'

const REQUEST_TIMEOUT_MS = 120_000
const RETRY_DELAYS_MS = [2_000, 8_000]

/**
 * gpt-image-1 只支持 1024x1024 / 1536x1024 / 1024x1536 三种尺寸,
 * 项目五种比例取最接近:竖版(9:16、4:5)→1024x1536,横版(16:9、4:3)→1536x1024,1:1→1024x1024。
 */
export function sizeForAspectRatio(aspectRatio: string): '1024x1536' | '1536x1024' | '1024x1024' {
  if (aspectRatio === '9:16' || aspectRatio === '4:5') return '1024x1536'
  if (aspectRatio === '16:9' || aspectRatio === '4:3') return '1536x1024'
  return '1024x1024'
}

function combineSignals(outer?: AbortSignal): AbortSignal {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  return outer ? AbortSignal.any([outer, timeout]) : timeout
}

function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const onAbort = () => { clearTimeout(timer); reject(new AppError('WORKER_STOPPING', '优雅停机,取消重试等待', 499)) }
    const timer = setTimeout(() => { signal?.removeEventListener('abort', onAbort); resolve() }, ms)
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

/** 429/5xx/网络错误/超时自动重试(2s/8s 指数退避),其余错误直接抛出 */
async function fetchWithRetry(
  label: string,
  taskId: string,
  doFetch: (signal: AbortSignal) => Promise<Response>,
  outerSignal?: AbortSignal,
): Promise<Response> {
  let lastError: unknown = new AppError('IMAGE_PROVIDER_ERROR', `${label}未知失败`, 502, true)
  for (let attempt = 1; attempt <= RETRY_DELAYS_MS.length + 1; attempt++) {
    if (outerSignal?.aborted) throw new AppError('WORKER_STOPPING', `优雅停机,取消${label}`, 499)
    let retryable = false
    let status: number | string = 'network'
    try {
      const response = await doFetch(combineSignals(outerSignal))
      if (response.ok) return response
      status = response.status
      retryable = response.status === 429 || response.status >= 500
      const summary = (await response.text().catch(() => '')).slice(0, 300)
      lastError = new AppError('IMAGE_PROVIDER_ERROR', `${label}返回 ${response.status}:${summary || '(空响应体)'}`, 502, retryable)
    } catch (error) {
      if (outerSignal?.aborted) throw new AppError('WORKER_STOPPING', `优雅停机,取消${label}`, 499)
      // 网络错误或 AbortSignal.timeout 触发的 TimeoutError:均视为可重试
      retryable = true
      const reason = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
      lastError = new AppError('IMAGE_PROVIDER_NETWORK', `${label}网络错误(单次超时 ${REQUEST_TIMEOUT_MS}ms):${reason}`, 502, true)
    }
    if (!retryable || attempt > RETRY_DELAYS_MS.length) throw lastError
    const delayMs = RETRY_DELAYS_MS[attempt - 1]
    log('warn', 'gpt-image 请求重试', { taskId, attempt, delayMs, status, error: lastError })
    await sleep(delayMs, outerSignal)
  }
  throw lastError
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** 程序化剔除会覆盖色板/质感的冲突词（vibrant/glossy/3D render…），风格一致性工程手段之一 */
function stripBannedWords(text: string, banned: string[]): string {
  let output = text
  for (const word of banned) {
    const trimmed = word.trim()
    if (!trimmed) continue
    output = output.replace(new RegExp(escapeRegExp(trimmed), 'gi'), '')
  }
  return output.replace(/ {2,}/g, ' ')
}

/** V3 锚点短语：primary 在前 secondary 在后（一锚原则），legality=avoid 的历史遗留锚点不入 prompt */
function anchorPhrase(anchors: StyleReferenceAnchor[]): string {
  const usable = anchors.filter((anchor) => anchor.legality !== 'avoid' && anchor.term.trim())
  return [
    ...usable.filter((anchor) => anchor.strength === 'primary'),
    ...usable.filter((anchor) => anchor.strength !== 'primary'),
  ]
    .map((anchor) => anchor.term.trim())
    .join(', ')
}

/** V3 负面纪律生效条目：hard 进每个 prompt；soft 仅在主体段真的踩了禁令词时启用（防负面表稀释注意力） */
function activeDiscipline(entries: StyleNegativeDisciplineEntry[], rawSubject: string): StyleNegativeDisciplineEntry[] {
  return entries.filter((entry) => {
    const avoid = entry.avoid.trim()
    if (!avoid) return false
    if (entry.severity === 'hard') return true
    return new RegExp(escapeRegExp(avoid), 'i').test(rawSubject)
  })
}

// ---------- 跨镜头视觉一致性（纯函数区,详见 docs/research/2026-07-20-跨镜头视觉一致性调研.md） ----------

/** 前情外观锚句最大长度：过长的锚段会稀释注意力,调研结论是锚段控制在 2-3 句内效果最佳 */
export const CONSISTENCY_ANCHOR_MAX_CHARS = 240
/** 逐名点名保持的元素数量上限（与 MAX_CAST_PER_SHOT 同思路,防提示词被点名单淹没） */
export const CONSISTENCY_MAX_ELEMENT_NAMES = 6

/** 一致性计算所需的镜头轻量视图（Project.shots 的结构子集,保持纯函数可测） */
export type ConsistencyShotLike = {
  id: string
  visualPrompt: string
  activeAssetId?: string
  reviewStatus?: string
  elements?: Array<{ name: string; fate?: string }>
}

/**
 * 纯函数:选出当前镜头之前最近的「已定稿」镜头作为一致性锚。
 * 定稿 = activeAssetId 非空;其中 review 通过（approved）的优先,都没通过则取最近一个有素材的。
 * 首镜头或前序全部无素材时返回 null（行为与升级前一致:不注入任何一致性上下文）。
 */
export function pickAnchorShot<T extends ConsistencyShotLike>(shots: T[], currentShotId: string): T | null {
  const index = shots.findIndex((shot) => shot.id === currentShotId)
  if (index <= 0) return null
  const staged = shots.slice(0, index).filter((shot) => Boolean(shot.activeAssetId))
  if (staged.length === 0) return null
  const approved = [...staged].reverse().find((shot) => shot.reviewStatus === 'approved')
  return approved ?? staged[staged.length - 1]
}

/**
 * 从前序镜头的 visualPrompt 提炼「前情外观锚」:取首段前几句（主体描述通常开头就写),
 * 拼到 CONSISTENCY_ANCHOR_MAX_CHARS 截止;首句就超长时硬截断并加省略号。
 */
function extractAppearanceAnchor(visualPrompt: string): string {
  const firstParagraph = (visualPrompt.trim().split(/\n{2,}/)[0] ?? '').replace(/\s+/g, ' ').trim()
  if (!firstParagraph) return ''
  const sentences = firstParagraph.split(/(?<=[。．.!?！？;；])\s*/).map((part) => part.trim()).filter(Boolean)
  let anchor = ''
  for (const sentence of sentences.slice(0, 3)) {
    const candidate = anchor ? `${anchor} ${sentence}` : sentence
    if (candidate.length > CONSISTENCY_ANCHOR_MAX_CHARS) break
    anchor = candidate
  }
  return anchor || `${firstParagraph.slice(0, CONSISTENCY_ANCHOR_MAX_CHARS)}…`
}

/** 当前镜头需逐名点名保持的元素:fate=persist 的 + 与锚镜头同名（跨镜头存活）的,去重限量 */
function recurringElementNames(current: ConsistencyShotLike | undefined, anchor: ConsistencyShotLike): string[] {
  const anchorNames = new Set(
    (anchor.elements ?? []).map((element) => element.name.trim()).filter(Boolean),
  )
  const names: string[] = []
  for (const element of current?.elements ?? []) {
    const name = element.name.trim()
    if (!name) continue
    if (element.fate === 'persist' || anchorNames.has(name)) names.push(name)
  }
  return [...new Set(names)].slice(0, CONSISTENCY_MAX_ELEMENT_NAMES)
}

/**
 * 纯函数:组装跨镜头一致性段。调研结论（2026-07-20 跨镜头视觉一致性调研）:
 * 文字侧一致性的关键是「同一段外观描述逐字复用」——这里复用前序定稿镜头 visualPrompt 的
 * 主体句原文作为锚,再显式声明不变项（比例/配色/材质),persist 元素逐名点名。
 * 无前序定稿镜头（首镜头）时返回空串,拼装行为与升级前逐字节一致。
 */
export function buildConsistencyBlock(shots: ConsistencyShotLike[], currentShotId: string): string {
  const anchorShot = pickAnchorShot(shots, currentShotId)
  if (!anchorShot) return ''
  const anchor = extractAppearanceAnchor(anchorShot.visualPrompt)
  if (!anchor) return ''
  const lines = [
    `Continuity lock — maintain the exact same character/element design as established in the previous approved shot: ${anchor}; same proportions, same color scheme, same material finish.`,
  ]
  const current = shots.find((shot) => shot.id === currentShotId)
  const names = recurringElementNames(current, anchorShot)
  if (names.length > 0) lines.push(`Recurring elements to keep visually identical: ${names.join(', ')}.`)
  return lines.join('\n')
}

/**
 * V3 提示词组装（V2 全兼容：8 个 V3 字段全空时输出与 V2 逐字节一致）。
 * 槽位：主体段（可变）→ cast → 跨镜头一致性段（可选,来自 buildConsistencyBlock）
 * → [锚点短语+styleSuffix 逐字+surface 触感词] → 光线行 → 色板行
 * → 内联负面段 → V3 负面纪律（正向替代 + 内联否定）。
 * 四层负面中文本层的两层在此执行：禁词过滤（bannedWords ∪ negativeDiscipline 禁令词）+ 内联否定与正向替代注入；
 * 渲染层兜底（rendering.postFx）与正向占位（suffix 编译期）不在运行时做。
 * consistencyBlock 缺省为空串:不传时输出与旧版逐字节一致（首镜头/读不到项目时自动落在这条路径）。
 */
export function buildImagePrompt(input: Record<string, unknown>, consistencyBlock = ''): string {
  const styleParsed = ProjectStyleMetaSchema.safeParse(input.style)
  const style = styleParsed.success ? styleParsed.data : undefined
  const kit = style?.promptKit
  const discipline = style?.negativeDiscipline ?? []
  // 禁词过滤层：negativeDiscipline 的禁令词与 bannedWords 一并从可变段剔除（discipline 为空时与 V2 完全一致）
  const banned = [...(kit?.bannedWords ?? []), ...discipline.map((entry) => entry.avoid)]
  const rawSubject = String(input.visualPrompt ?? '')
  const subject = stripBannedWords(rawSubject, banned)
  const parts: string[] = [subject]
  // 角色外观锁定:无论是否有 promptKit 都拼接(cast 直通管道,不依赖 DESIGN.md 是否随附)
  const cast = z.array(TaskCastMemberSchema).catch([]).parse(input.cast)
  const castLines = castToPromptLines(cast)
    .map((line) => stripBannedWords(line, banned).trim())
    .filter(Boolean)
  if (castLines.length > 0) parts.push(castLines.join('\n'))
  // 跨镜头一致性段:紧跟 cast（同属主体外观锁定语义）,先风格区注入;锚句源自前序 visualPrompt 原文,同样过禁词
  const continuity = stripBannedWords(consistencyBlock, banned).trim()
  if (continuity) parts.push(continuity)
  if (kit?.styleSuffix?.trim()) {
    // 风格锁定区：锚点短语进 suffix 前部，styleSuffix 保持逐字，surface 触感词组殿后同段
    const styleBlock = [
      anchorPhrase(style?.referenceAnchors ?? []),
      kit.styleSuffix.trim(),
      style?.surface?.promptWords?.trim() ?? '',
    ]
      .filter(Boolean)
      .join(', ')
    parts.push(styleBlock)
    // 光线行槽位：风格锁定区之后、色板行之前（lightingScript.promptLine 为逐字锁定的编译产物）
    const lightingLine = style?.lightingScript?.promptLine?.trim()
    if (lightingLine) parts.push(lightingLine)
    if (kit.paletteLine?.trim()) parts.push(kit.paletteLine.trim())
    if (kit.negativePrompt?.trim()) parts.push(kit.negativePrompt.trim())
  } else {
    if (typeof input.design === 'string' && input.design) parts.push(input.design)
    if (style) {
      const paletteLine = `Palette: background ${style.palette.bg}, primary ${style.palette.primary}, secondary ${style.palette.secondary}, accent ${style.palette.accent.join(' / ')}.`
      parts.push(style.mediumClaim ? `${style.mediumClaim}. ${paletteLine}` : paletteLine)
    }
  }
  // V3 约束区（prompt 尾部）：正向替代词组占住语义空间，再补内联否定串——自回归模型上正向替代才是被执行的那半
  const active = activeDiscipline(discipline, rawSubject)
  const insteadLine = active.map((entry) => entry.insteadSay.trim()).filter(Boolean).join(', ')
  if (insteadLine) parts.push(insteadLine)
  const negationLine = active.map((entry) => `no ${entry.avoid.trim()}`).join(', ')
  if (negationLine) parts.push(negationLine)
  if (input.rejectionReason) parts.push(`修正要求:${input.rejectionReason}`)
  return parts.filter(Boolean).join('\n\n')
}

/**
 * Retake 局部编辑指令（edits 图生图专用,与 buildImagePrompt 的从零生成语义区分）:
 * 驳回原因置顶作为编辑指令 → 「保持构图与未提及部分不变」锁定句 →
 * 风格锁定段沿用 buildImagePrompt 的 suffix 逻辑（锚点短语+styleSuffix 逐字+surface 触感词+光线行+色板行+内联负面段）。
 * 不拼主体段与 cast:原图已承载主体与角色外观,编辑指令越聚焦,非编辑区越稳（edits 社区实践）。
 */
export function buildEditPrompt(input: Record<string, unknown>): string {
  const styleParsed = ProjectStyleMetaSchema.safeParse(input.style)
  const style = styleParsed.success ? styleParsed.data : undefined
  const kit = style?.promptKit
  const banned = [...(kit?.bannedWords ?? []), ...(style?.negativeDiscipline ?? []).map((entry) => entry.avoid)]
  const reason = stripBannedWords(String(input.rejectionReason ?? ''), banned).trim()
  const parts: string[] = [
    `对输入图片做局部修改,修正要求:${reason}`,
    '保持构图与未提及部分不变:画面布局、镜头角度、主体位置与姿态、配色、光线全部与输入图片保持一致,只修改修正要求提到的部分。',
  ]
  if (kit?.styleSuffix?.trim()) {
    const styleBlock = [
      anchorPhrase(style?.referenceAnchors ?? []),
      kit.styleSuffix.trim(),
      style?.surface?.promptWords?.trim() ?? '',
    ]
      .filter(Boolean)
      .join(', ')
    parts.push(styleBlock)
    const lightingLine = style?.lightingScript?.promptLine?.trim()
    if (lightingLine) parts.push(lightingLine)
    if (kit.paletteLine?.trim()) parts.push(kit.paletteLine.trim())
    if (kit.negativePrompt?.trim()) parts.push(kit.negativePrompt.trim())
  }
  return parts.filter(Boolean).join('\n\n')
}

// ---------- 一致性上下文装载（IO 区:读 project 与前序定稿素材,失败时静默降级为无一致性注入） ----------

type ReferenceImage = { buffer: Buffer; mimeType: string; fileName: string }

/** gpt-image-1 edits 端点接受的参考图格式（png/webp/jpg,gif 等其余格式跳过参考图直接走纯提示词） */
const REFERENCE_MIME = new Set(['image/png', 'image/webp', 'image/jpeg'])

/**
 * 读取跨镜头一致性上下文:一致性段（注入 prompt）+ 前序定稿镜头的图片资产（作参考图随请求发送）。
 * 默认启用,无需配置——首镜头/读不到项目/锚镜头素材非图片时自动降级为空,请求行为与升级前一致。
 */
async function loadConsistencyContext(task: GenerationTask): Promise<{ block: string; reference: ReferenceImage | null }> {
  if (!task.shotId) return { block: '', reference: null }
  const project = await getProject(task.projectId).catch(() => null)
  if (!project) return { block: '', reference: null }
  const shots = project.shots
  const block = buildConsistencyBlock(shots, task.shotId)
  const anchorShot = pickAnchorShot(shots, task.shotId)
  const asset = anchorShot?.assetVersions.find((version) => version.id === anchorShot.activeAssetId)
  if (!asset || asset.kind !== 'image' || !REFERENCE_MIME.has(asset.mimeType)) return { block, reference: null }
  try {
    const buffer = await readFile(resolveInside(getProjectDir(task.projectId), asset.relativePath))
    if (buffer.byteLength === 0) return { block, reference: null }
    return { block, reference: { buffer, mimeType: asset.mimeType, fileName: asset.fileName || 'reference.png' } }
  } catch (error) {
    log('warn', 'gpt-image 参考图读取失败,退回纯提示词一致性', { taskId: task.id, projectId: task.projectId, error })
    return { block, reference: null }
  }
}

/**
 * Retake 局部编辑上下文:驳回原因非空且 input.referenceAssets[0] 能解析为图片素材文件时,
 * 读取被驳回原图作为 edits 输入图（保构图只改局部）。任一环节失败（素材不存在/非图片/空文件/读盘失败）
 * 返回 null 并在日志说明,由调用方回退 generations 从零生成——回退不静默。
 */
async function loadRetakeReference(task: GenerationTask, input: Record<string, unknown>): Promise<ReferenceImage | null> {
  const reason = typeof input.rejectionReason === 'string' ? input.rejectionReason.trim() : ''
  const assetId = Array.isArray(input.referenceAssets) ? input.referenceAssets[0] : undefined
  if (!reason || typeof assetId !== 'string' || !assetId) return null
  try {
    const { asset, absolutePath } = await findAsset(task.projectId, assetId)
    if (asset.kind !== 'image' || !REFERENCE_MIME.has(asset.mimeType)) {
      log('warn', 'gpt-image 驳回参考素材不是可编辑图片,回退 generations 从零生成', { taskId: task.id, projectId: task.projectId, assetId, kind: asset.kind, mimeType: asset.mimeType })
      return null
    }
    const buffer = await readFile(absolutePath)
    if (buffer.byteLength === 0) {
      log('warn', 'gpt-image 驳回参考素材为空文件,回退 generations 从零生成', { taskId: task.id, projectId: task.projectId, assetId })
      return null
    }
    return { buffer, mimeType: asset.mimeType, fileName: asset.fileName || 'retake.png' }
  } catch (error) {
    log('warn', 'gpt-image 驳回参考素材解析失败,回退 generations 从零生成', { taskId: task.id, projectId: task.projectId, assetId, error })
    return null
  }
}

type ImageProvider = { baseUrl: string; model: string; apiKey: string }

function requestGeneration(provider: ImageProvider, prompt: string, size: string, task: GenerationTask, outerSignal?: AbortSignal) {
  const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/images/generations`
  return fetchWithRetry(
    `图片服务(${provider.model} ${size} 任务 ${task.id})`,
    task.id,
    (signal) => fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
      body: JSON.stringify({ model: provider.model, prompt, size, n: 1, response_format: 'b64_json' }),
      signal,
    }),
    outerSignal,
  )
}

/**
 * 参考图路径:gpt-image-1 的 /images/edits 端点（multipart/form-data,官方支持最多 16 张输入图,
 * 这里发前序定稿镜头 1 张)。不发 input_fidelity——调研结论:high 档偏向像素级复刻输入,
 * 会抑制「同一角色换构图/换姿势」的再创作,默认档更适合分镜场景;也不发 response_format(edits 不接受)。
 */
function requestEditWithReference(provider: ImageProvider, prompt: string, size: string, task: GenerationTask, reference: ReferenceImage, outerSignal?: AbortSignal, labelPrefix = '图片服务-参考图') {
  const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/images/edits`
  return fetchWithRetry(
    `${labelPrefix}(${provider.model} ${size} 任务 ${task.id})`,
    task.id,
    (signal) => {
      // FormData 必须每次重试重建:上一次请求已消费 body 流
      const form = new FormData()
      form.append('model', provider.model)
      form.append('prompt', prompt)
      form.append('size', size)
      form.append('n', '1')
      form.append('image', new Blob([new Uint8Array(reference.buffer)], { type: reference.mimeType }), reference.fileName)
      return fetch(endpoint, { method: 'POST', headers: { Authorization: `Bearer ${provider.apiKey}` }, body: form, signal })
    },
    outerSignal,
  )
}

export async function executeGptImage(task: GenerationTask, context: { signal?: AbortSignal } = {}) {
  const provider = await getProviderConfig('image')
  if (!provider.apiKey) throw new AppError('IMAGE_API_KEY_MISSING', '未配置图片服务 API Key', 400)
  const input = task.input as Record<string, unknown>
  const consistency = await loadConsistencyContext(task)
  const prompt = buildImagePrompt(input, consistency.block)
  const size = sizeForAspectRatio(String(input.aspectRatio ?? ''))
  const requestLabel = `图片服务(${provider.model} ${size} 任务 ${task.id})`

  let response: Response | null = null
  const retake = await loadRetakeReference(task, input)
  if (retake) {
    // Retake 局部编辑路径:被驳回原图作 edits 输入 + 驳回原因作编辑指令,保构图只改局部
    log('info', 'gpt-image 驳回重做走局部编辑(保构图)', { taskId: task.id, projectId: task.projectId, referenceBytes: retake.buffer.byteLength })
    try {
      response = await requestEditWithReference(provider, buildEditPrompt(input), size, task, retake, context.signal, '图片服务-驳回重做')
    } catch (error) {
      // 优雅停机原样上抛;其余失败（网关不支持 edits/参数不被认可等）回退 generations——
      // 从零生成的提示词里仍带「修正要求」段,行为不比升级前差,且回退在日志留痕不静默
      if (error instanceof AppError && error.code === 'WORKER_STOPPING') throw error
      log('warn', 'gpt-image 驳回局部编辑失败,回退 generations 从零生成', { taskId: task.id, error })
      response = null
    }
  } else if (consistency.reference) {
    log('info', 'gpt-image 跨镜头一致性注入', { taskId: task.id, projectId: task.projectId, blockChars: consistency.block.length, referenceBytes: consistency.reference.buffer.byteLength })
    try {
      response = await requestEditWithReference(provider, prompt, size, task, consistency.reference, context.signal)
    } catch (error) {
      // 优雅停机原样上抛;其余失败（网关不支持 edits/参数不被认可等）降级纯提示词生成,保证不比升级前差
      if (error instanceof AppError && error.code === 'WORKER_STOPPING') throw error
      log('warn', 'gpt-image 参考图请求失败,降级纯提示词生成', { taskId: task.id, error })
      response = null
    }
  }
  if (!response) response = await requestGeneration(provider, prompt, size, task, context.signal)
  const result = (await response.json().catch((error: unknown) => {
    throw new AppError('IMAGE_PROVIDER_ERROR', `${requestLabel}响应不是合法 JSON:${error instanceof Error ? error.message : String(error)}`, 502, true)
  })) as { data?: Array<{ b64_json?: string; url?: string }> }
  const image = result.data?.[0]
  if (!image) throw new AppError('IMAGE_PROVIDER_EMPTY', `${requestLabel}没有返回素材`, 502, true)

  let buffer: Buffer | null = null
  if (image.b64_json) {
    buffer = Buffer.from(image.b64_json, 'base64')
  } else if (image.url) {
    const download = await fetchWithRetry(
      `图片下载(任务 ${task.id})`,
      task.id,
      (signal) => fetch(image.url as string, { signal }),
      context.signal,
    )
    buffer = Buffer.from(await download.arrayBuffer())
  }
  if (!buffer || buffer.byteLength === 0) throw new AppError('IMAGE_PROVIDER_EMPTY', `${requestLabel}图片结果无法读取`, 502, true)
  return { buffer, mimeType: 'image/png', fileName: `${task.id}.png`, model: provider.model, source: 'gpt-image' }
}
