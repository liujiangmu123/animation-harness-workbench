import { ShotNarrationSchema, type GenerationTask, type NarrationWord } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { addNarrationAudio } from '@/lib/asset-store'
import {
  estimateDurationMs,
  estimateWordTimings,
  getSpeechProvider,
  probeDurationMs,
  transcribeAlign,
} from '@/lib/narration-store'
import { getProject, getProjectDir, updateProject } from '@/lib/project-store'
import { completeExternalTask } from '@/lib/task-store'
import { resolveInside } from '@/lib/path-safety'
import { log } from '@/worker/logger'

const SPEECH_TIMEOUT_MS = 60_000

function combineSignal(outer?: AbortSignal): AbortSignal {
  const timeout = AbortSignal.timeout(SPEECH_TIMEOUT_MS)
  return outer ? AbortSignal.any([outer, timeout]) : timeout
}

/**
 * 剥离台词里的舞台指示:（旁白压低）/(whoosh)/【画面：地球】/[SFX] 这类括号内容
 * 不该被读出来。支持中英文圆括号与方括号,嵌套括号循环剥到不动点;
 * 书名号《》属于要朗读的内容,不动。括号连同内容整体移除(英文词间原有空格保留),
 * 多余空白折叠、首尾修剪。
 */
export function stripStageDirections(text: string): string {
  let current = text
  const pattern = /（[^（）]*）|\([^()]*\)|【[^【】]*】|\[[^[\]]*\]/g
  for (let i = 0; i < 10; i += 1) {
    const next = current.replace(pattern, '')
    if (next === current) break
    current = next
  }
  return current.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim()
}

/** 从任务 input 里解析音色：顶层 voice（若快照未被 schema 剥离）→ narration.voice */
function voiceFromInput(input: Record<string, unknown>): string {
  if (typeof input.voice === 'string' && input.voice.trim()) return input.voice.trim()
  const narration = input.narration
  if (narration && typeof narration === 'object') {
    const voice = (narration as Record<string, unknown>).voice
    if (typeof voice === 'string' && voice.trim()) return voice.trim()
  }
  return ''
}

/**
 * TTS 配音任务：合成 → 落资产（不动画面素材指针）→ ffprobe 时长 → 词级对齐（API 失败回退估算）
 * → 写回 shot.narration → 自行完结任务（completeExternalTask）。
 * 自行完结是必须的：worker 通用的 finishTask 会把产物按"画面素材"回填并改写 activeAssetId，
 * 而配音音频只能追加版本；完结后 isTaskRunning 为 false，worker 主循环会自动跳过 finishTask。
 */
export async function executeTts(task: GenerationTask, context: { signal?: AbortSignal } = {}) {
  const shotId = task.shotId
  if (!shotId) throw new AppError('TTS_SHOT_REQUIRED', '配音任务缺少镜头标识', 400)
  const input = task.input as Record<string, unknown>
  const scriptText = typeof input.scriptText === 'string' ? input.scriptText : ''
  // 舞台指示（括号内容）只进分镜不进嘴：合成与对齐都用清洗后的文本
  const speechText = stripStageDirections(scriptText)
  if (!speechText.trim()) throw new AppError('SCRIPT_TEXT_EMPTY', '任务台词为空（或全是舞台指示），无法生成配音', 400)

  const provider = await getSpeechProvider()
  if (!provider.apiKey) throw new AppError('SPEECH_API_KEY_MISSING', '未配置语音服务 API Key（可在设置页语音服务填写，或复用文本服务 Key）', 400)
  if (!provider.baseUrl) throw new AppError('SPEECH_BASE_URL_MISSING', '未配置语音服务地址', 400)
  const model = provider.model || 'gpt-4o-mini-tts'
  const voice = voiceFromInput(input) || provider.voice || 'alloy'

  // 1. 语音合成（OpenAI 兼容 /audio/speech）
  const endpoint = `${provider.baseUrl.replace(/\/+$/, '')}/audio/speech`
  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
      // 中文台词补 instructions：gpt-4o-mini-tts 系中文有口音且 speed 参数无效，语速语调只能走指令
      body: JSON.stringify({
        model,
        voice,
        input: speechText,
        response_format: 'mp3',
        ...(/[\u4e00-\u9fff]/.test(speechText)
          ? { instructions: '以标准普通话朗读，发音清晰自然，科普讲解口吻，语速适中偏从容，多音字按语境正确读音。' }
          : {}),
      }),
      signal: combineSignal(context.signal),
    })
  } catch (error) {
    if (context.signal?.aborted) throw new AppError('WORKER_STOPPING', '优雅停机，取消语音合成', 499)
    const reason = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
    throw new AppError('SPEECH_PROVIDER_NETWORK', `语音服务网络错误（单次超时 ${SPEECH_TIMEOUT_MS}ms）：${reason}`, 502, true)
  }
  if (!response.ok) {
    const summary = (await response.text().catch(() => '')).slice(0, 300)
    const retryable = response.status === 429 || response.status >= 500
    throw new AppError('SPEECH_PROVIDER_ERROR', `语音服务返回 ${response.status}：${summary || '(空响应体)'}`, 502, retryable)
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.byteLength === 0) throw new AppError('SPEECH_PROVIDER_EMPTY', '语音服务返回了空音频', 502, true)

  // 2. 写入音频资产（role narration：只追加版本，source=task.id 供任务回填幂等判断）
  const fileName = `${task.id}.mp3`
  const { asset } = await addNarrationAudio({
    projectId: task.projectId,
    shotId,
    buffer,
    mimeType: 'audio/mpeg',
    originalName: fileName,
    generator: 'tts',
    model,
    source: task.id,
  })

  // 3. ffprobe 真实时长（失败为 0，交给后续对齐/估算兜底）
  const absolutePath = resolveInside(getProjectDir(task.projectId), asset.relativePath)
  let durationMs = (await probeDurationMs(absolutePath)) ?? 0

  // 4. 词级对齐：转写 API 优先，失败回退估算
  let words: NarrationWord[] = []
  let alignedBy: 'api' | 'estimate' = 'estimate'
  let durationEstimated = false
  const aligned = await transcribeAlign(buffer, fileName, speechText)
  if (aligned) {
    words = aligned.words
    alignedBy = 'api'
    if (durationMs <= 0) durationMs = aligned.durationMs ?? words[words.length - 1]?.endMs ?? 0
  }
  if (durationMs <= 0) {
    // ffprobe 与转写都拿不到时长：按字数估算（中文每字约 220ms + 标点停顿）
    durationMs = estimateDurationMs(speechText)
    durationEstimated = true
    log('warn', 'TTS 时长探测失败，已按字数估算', { taskId: task.id, projectId: task.projectId, executor: 'tts', durationMs })
  }
  if (alignedBy === 'estimate') words = estimateWordTimings(speechText, durationMs)

  // 5. 一次写回 shot.narration，顺带把 claimTask 置为 running 的 taskStatus 归位
  //    （配音不影响画面素材状态：有激活画面素材恢复 completed，否则回 idle）
  const project = await getProject(task.projectId)
  const shot = project.shots.find((item) => item.id === shotId)
  if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在，配音结果无处写回', 404)
  const narration = ShotNarrationSchema.parse({
    ...(shot.narration ?? {}),
    assetId: asset.id,
    source: 'tts',
    voice,
    model: durationEstimated ? 'estimated' : model,
    durationMs,
    words,
    alignedBy,
    textSnapshot: scriptText,
  })
  await updateProject(task.projectId, {
    shots: project.shots.map((item) =>
      item.id === shotId ? { ...item, narration, taskStatus: item.activeAssetId ? 'completed' : 'idle' } : item,
    ),
  })

  // 6. 自行完结任务并返回产物描述
  const output = {
    relativePath: asset.relativePath,
    mimeType: 'audio/mpeg',
    fileName: asset.fileName,
    fileSize: asset.fileSize,
    model,
    source: 'tts',
  }
  await completeExternalTask(task.projectId, task.id, output)
  return { buffer, ...output }
}
