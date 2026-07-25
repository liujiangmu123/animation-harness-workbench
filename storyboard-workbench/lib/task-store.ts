import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { GenerationTaskSchema, type GenerationTask, type TaskCastMember } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { addAssetFromBuffer } from '@/lib/asset-store'
import { listCharacters, matchCastForShot } from '@/lib/character-store'
import { atomicWriteJson, getProject, getProjectDir, listProjects, readDesign, readJson, readMotion, readStyleMeta, updateProject } from '@/lib/project-store'
import { resolveInside, safeId } from '@/lib/path-safety'

const FOLDERS = ['pending', 'running', 'completed', 'failed'] as const
type TaskFolder = (typeof FOLDERS)[number]

function folder(projectId: string, state: TaskFolder) {
  return resolveInside(getProjectDir(projectId), 'tasks', state)
}

function taskFile(projectId: string, state: TaskFolder, taskId: string) {
  return resolveInside(folder(projectId, state), `${safeId(taskId)}.json`)
}

export async function ensureTaskFolders(projectId: string) {
  await Promise.all(FOLDERS.map((state) => mkdir(folder(projectId, state), { recursive: true })))
}

async function tasksInFolder(projectId: string, state: TaskFolder): Promise<GenerationTask[]> {
  await ensureTaskFolders(projectId)
  const names = await readdir(folder(projectId, state))
  const result: GenerationTask[] = []
  for (const name of names.filter((value) => value.endsWith('.json'))) {
    try { result.push(GenerationTaskSchema.parse(await readJson(path.join(folder(projectId, state), name)))) } catch { continue }
  }
  return result
}

export async function listTasks(projectId: string) {
  const groups = await Promise.all(FOLDERS.map((state) => tasksInFolder(projectId, state)))
  const tasks = groups.flat().sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  for (const task of tasks.filter((item) => item.status === 'completed' && item.output && item.shotId)) {
    await reconcileTaskOutput(task).catch(() => undefined)
  }
  return tasks
}

function executorFor(method: string): GenerationTask['executor'] {
  if (method === 'gpt-image') return 'gpt-image'
  if (method === 'svg-gen') return 'svg-gen'
  if (method === 'remotion') return 'remotion'
  if (method === 'hyperframes') return 'hyperframes'
  if (method === 'custom') return 'custom'
  return 'codex'
}

export async function createTasks(projectId: string, shotIds: string[]): Promise<GenerationTask[]> {
  const project = await getProject(projectId)
  const design = await readDesign(projectId)
  const motion = await readMotion(projectId)
  const styleMeta = await readStyleMeta(projectId)
  // 角色库读取失败不阻塞任务创建,cast 直通管道降级为空
  const characters = await listCharacters(projectId).catch(() => [])
  const existing = await listTasks(projectId)
  const tasks: GenerationTask[] = []
  for (const shotId of [...new Set(shotIds)]) {
    const shot = project.shots.find((item) => item.id === shotId)
    if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)
    if (shot.generationMethod === 'manual') continue
    if (existing.some((task) => task.shotId === shotId && (task.status === 'pending' || task.status === 'running'))) continue
    const id = `task_${randomUUID().replaceAll('-', '').slice(0, 16)}`
    const rejection = shot.assetVersions.find((asset) => asset.id === shot.activeAssetId)?.reviewNote
    const cast: TaskCastMember[] = matchCastForShot(shot, characters).map((member) => ({ name: member.name, role: member.role, appearance: member.appearance, wardrobe: member.wardrobe, traits: member.traits }))
    const task: GenerationTask = {
      version: '1.0', id, projectId, shotId, kind: 'asset', executor: executorFor(shot.generationMethod), status: 'pending', progress: 0, attempt: 0, maxAttempts: 3,
      input: { aspectRatio: project.aspectRatio, durationSec: shot.durationSec, rollType: shot.rollType, mediaType: shot.mediaType, scriptText: shot.scriptText, visualPrompt: shot.visualPrompt, notes: shot.notes, design, motion, shotMotion: shot.motion, style: styleMeta ?? undefined, narration: shot.narration, beats: shot.beats, rejectionReason: rejection || undefined, referenceAssets: shot.activeAssetId ? [shot.activeAssetId] : [], cast },
      createdAt: new Date().toISOString(),
    }
    await ensureTaskFolders(projectId)
    await atomicWriteJson(taskFile(projectId, 'pending', id), task)
    tasks.push(task)
  }
  if (tasks.length) await updateProject(projectId, { status: 'producing', shots: project.shots.map((shot) => tasks.some((task) => task.shotId === shot.id) ? { ...shot, taskStatus: 'pending' } : shot) })
  return tasks
}

/** seam 转场视频任务 input 的机读形态（executor='video-gen' 专用，走 GenerationTaskSchema.input 的宽容 record 分支） */
export type SeamVideoTaskInput = {
  kind: 'seam-video'
  fromShotId: string
  toShotId: string
  /** 前镜末帧 = 前镜激活图片素材（项目内相对路径） */
  firstFrameAsset: string
  /** 后镜首帧 = 后镜激活图片素材（项目内相对路径） */
  lastFrameAsset: string
  /** 前镜 seam 契约快照（任务创建时冻结，缺省走通用运动模板） */
  seam?: Record<string, unknown>
  provider: 'kling' | 'seedance' | 'runway'
  aspectRatio: '16:9' | '9:16' | '1:1'
}

/** seam 转场视频支持的画幅（三家服务商交集）；4:3 / 4:5 项目暂不支持 AI 过渡 */
const SEAM_VIDEO_RATIOS = new Set(['16:9', '9:16', '1:1'])

/**
 * 创建 seam 转场视频任务（AI 补间：前镜末帧 + 后镜首帧 → 1-2s 形变过渡）。
 * 前置校验全部在创建时做完（图片素材齐备、画幅支持），Worker 领到即可直跑；
 * 产物挂前镜资产版本（executor 侧回填后还原 activeAssetId，不顶掉正片素材）。
 */
export async function createSeamVideoTask(
  projectId: string,
  fromShotId: string,
  options: { provider?: 'kling' | 'seedance' | 'runway' } = {},
): Promise<GenerationTask> {
  const project = await getProject(projectId)
  if (!SEAM_VIDEO_RATIOS.has(project.aspectRatio)) {
    throw new AppError('SEAM_VIDEO_RATIO', `AI 过渡视频只支持 16:9 / 9:16 / 1:1 画幅（当前 ${project.aspectRatio}）`, 422)
  }
  const fromIndex = project.shots.findIndex((shot) => shot.id === fromShotId)
  if (fromIndex === -1) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)
  const toShot = project.shots[fromIndex + 1]
  if (!toShot) throw new AppError('SEAM_VIDEO_LAST_SHOT', '这是最后一个镜头，后面没有可衔接的镜头', 422)
  const fromShot = project.shots[fromIndex]

  const frameAssetOf = (shot: typeof fromShot, label: string): string => {
    const asset = shot.assetVersions.find((item) => item.id === shot.activeAssetId) ?? shot.assetVersions.at(-1)
    if (!asset) throw new AppError('SEAM_VIDEO_NO_FRAME', `${label}还没有素材——先生成/上传画面再做 AI 过渡`, 422)
    if (!asset.mimeType.startsWith('image/')) {
      throw new AppError('SEAM_VIDEO_NO_FRAME', `${label}的激活素材是 ${asset.mimeType}，AI 过渡需要图片首尾帧（视频帧提取暂不支持）`, 422)
    }
    return asset.relativePath
  }

  const existing = await listTasks(projectId)
  if (existing.some((task) => task.executor === 'video-gen' && task.shotId === fromShotId && (task.status === 'pending' || task.status === 'running'))) {
    throw new AppError('SEAM_VIDEO_DUPLICATE', '该接缝已有进行中的 AI 过渡任务', 409)
  }

  const input: SeamVideoTaskInput = {
    kind: 'seam-video',
    fromShotId,
    toShotId: toShot.id,
    firstFrameAsset: frameAssetOf(fromShot, `第 ${fromIndex + 1} 镜`),
    lastFrameAsset: frameAssetOf(toShot, `第 ${fromIndex + 2} 镜`),
    ...(fromShot.motion.seam ? { seam: fromShot.motion.seam as unknown as Record<string, unknown> } : {}),
    provider: options.provider ?? 'kling',
    aspectRatio: project.aspectRatio as SeamVideoTaskInput['aspectRatio'],
  }
  const id = `task_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const task = GenerationTaskSchema.parse({
    version: '1.0', id, projectId, shotId: fromShotId, kind: 'asset', executor: 'video-gen',
    status: 'pending', progress: 0, attempt: 0, maxAttempts: 2, createdAt: new Date().toISOString(), input,
  })
  await ensureTaskFolders(projectId)
  await atomicWriteJson(taskFile(projectId, 'pending', id), task)
  return task
}

export async function createRenderTask(projectId: string, executor: 'remotion' | 'hyperframes') {
  const project = await getProject(projectId)
  const design = await readDesign(projectId)
  const motion = await readMotion(projectId)
  const styleMeta = await readStyleMeta(projectId)
  const id = `task_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const task = GenerationTaskSchema.parse({ version: '1.0', id, projectId, kind: 'final-render', executor, status: 'pending', progress: 0, attempt: 0, maxAttempts: 2, createdAt: new Date().toISOString(), input: { aspectRatio: project.aspectRatio, title: project.title, design, motion, style: styleMeta ?? undefined, scenes: project.shots.map((shot) => ({ id: shot.id, scriptText: shot.scriptText, visualPrompt: shot.visualPrompt, durationSec: shot.durationSec, rollType: shot.rollType, motion: shot.motion, narration: shot.narration, beats: shot.beats, activeAssetId: shot.activeAssetId })) } })
  await ensureTaskFolders(projectId)
  await atomicWriteJson(taskFile(projectId, 'pending', id), task)
  await updateProject(projectId, { status: 'producing' })
  return task
}

// ===== Windows 领取仲裁与瞬时锁重试 =====
// 疆域事实(本机 win32 + Node 24 纯 fs 探针,20/20 轮复现):两个并发 fs.rename(pending→running)
// 会"双双成功"——libuv 在 Windows 上按已打开的句柄改名(MoveFileEx 语义),输家的句柄仍指向
// 同一文件对象,第二次改名等于原地改名,连 ENOENT 都不报。因此 rename 在 Windows 上不能充当
// 领取仲裁原语;仲裁改用 O_CREAT|O_EXCL 独占创建(writeFile flag 'wx'),该原语在 NTFS 与
// POSIX 上均为原子操作,并发时恰好一个成功、其余得 EEXIST(同探针 20/20 轮验证)。
//
// 错误码依据(中文注释按硬性约束写明):
// - EEXIST : 独占创建撞车 → 对手先赢 → 409(沿用既有 TASK_NOT_AVAILABLE 语义)
// - ENOENT : pending 源已消失 → 已被领取或取消 → 409(同上)
// - EPERM / EACCES / EBUSY : Windows 杀软/搜索索引器持有瞬时文件锁的典型错误码,
//   graceful-fs 对 win32 rename 按 EACCES/EPERM 指数退避(isaacs/node-graceful-fs#119),
//   rimraf 的 Windows 实现对 EBUSY 等做退避重试,npm/write-file-atomic#227 记录了同类现场
//   → 指数退避重试,穷尽后抛 TASK_CLAIM_RETRY(503, retryable=true),调用方稍后可重试
const TRANSIENT_FS_CODES = new Set(['EPERM', 'EACCES', 'EBUSY'])
// 5 次退避:10/40/160/640/1280ms,总计约 2.1 秒(参考 graceful-fs 指数退避,上限收紧到秒级)
const TRANSIENT_RETRY_DELAYS_MS = [10, 40, 160, 640, 1280]

function errorCode(error: unknown): string | undefined {
  return typeof error === 'object' && error !== null && 'code' in error ? String((error as NodeJS.ErrnoException).code) : undefined
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * 执行文件系统操作,仅对 EPERM/EACCES/EBUSY(Windows 瞬时锁)做指数退避重试;
 * 其余错误码不重试、原样抛出,重试穷尽后抛出最后一次的原始错误,由调用方映射语义。
 */
async function retryTransientFs<T>(action: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await action()
    } catch (error) {
      if (!TRANSIENT_FS_CODES.has(errorCode(error) ?? '') || attempt >= TRANSIENT_RETRY_DELAYS_MS.length) throw error
      await sleep(TRANSIENT_RETRY_DELAYS_MS[attempt])
    }
  }
}

export async function claimTask(projectId: string, taskId: string): Promise<GenerationTask> {
  const source = taskFile(projectId, 'pending', taskId)
  const target = taskFile(projectId, 'running', taskId)
  // 领取尝试单元:读 pending 源 → 组装 running → 独占创建 running 文件。
  // 整个单元参与瞬时锁重试:每次重试都重新读源,源消失(对手领走/任务取消)立即改判 409,
  // 不会在重试窗口内误报 503;数据也始终取自最新快照,不会用旧 attempt 覆盖新状态。
  const attemptClaim = async (): Promise<GenerationTask> => {
    let raw: unknown
    try {
      raw = await readJson(source)
    } catch (error) {
      // ENOENT:pending 源不存在 → 已被领取或任务不存在 → 409(既有语义)
      if (errorCode(error) === 'ENOENT') throw new AppError('TASK_NOT_AVAILABLE', '任务已被领取或不存在', 409)
      throw error
    }
    const task = GenerationTaskSchema.parse(raw)
    const running = GenerationTaskSchema.parse({ ...task, status: 'running', startedAt: new Date().toISOString(), progress: 1, attempt: task.attempt + 1 })
    // O_CREAT|O_EXCL 独占创建:NTFS/POSIX 均保证并发时恰一成功,输家得 EEXIST(见文件头疆域注释)
    await writeFile(target, `${JSON.stringify(running, null, 2)}\n`, { encoding: 'utf8', flag: 'wx' })
    return running
  }
  let running: GenerationTask
  try {
    running = await retryTransientFs(attemptClaim)
  } catch (error) {
    if (error instanceof AppError) throw error
    const code = errorCode(error)
    // EPERM/EACCES/EBUSY 重试穷尽:环境瞬时锁(杀软/索引器),pending 未被消费,报 503 供调用方稍后重试
    if (code && TRANSIENT_FS_CODES.has(code)) throw new AppError('TASK_CLAIM_RETRY', '任务领取遇到文件系统瞬时锁,请稍后重试', 503, true)
    // EEXIST(对手已创建 running,对手先赢)及其余文件系统错误码:沿用既有保守语义,一律 409
    if (code) throw new AppError('TASK_NOT_AVAILABLE', '任务已被领取或不存在', 409)
    // 非文件系统错误(如任务文件损坏的 Zod 解析错误)原样抛出,保持既有行为
    throw error
  }
  // 防 ABA 误领:独占创建成功但源已消失 = 读快照后任务已被对手领走并完成/取消(target 曾被释放),
  // 本次 running 文件是误建僵尸 → 回滚删除并按 409 处理
  if (!existsSync(source)) {
    await rm(target, { force: true }).catch(() => undefined)
    throw new AppError('TASK_NOT_AVAILABLE', '任务已被领取或不存在', 409)
  }
  // 领取后双重确认:回读 target 校验(防杀软隔离/写入损坏);失败回滚删除 target,任务可被重新领取
  const verified = GenerationTaskSchema.safeParse(await readJson(target).catch(() => undefined))
  if (!verified.success) {
    await rm(target, { force: true }).catch(() => undefined)
    throw new AppError('TASK_CLAIM_RETRY', '领取后校验任务文件失败,已回滚,请稍后重试', 503, true)
  }
  // 赢家消费 pending 源;瞬时锁重试穷尽则回滚领取,避免 pending/running 双存导致任务被重复执行
  try {
    await retryTransientFs(() => rm(source, { force: true }))
  } catch {
    await rm(target, { force: true }).catch(() => undefined)
    throw new AppError('TASK_CLAIM_RETRY', '任务领取后清理源文件失败,已回滚,请稍后重试', 503, true)
  }
  const project = await getProject(projectId)
  if (running.shotId) await updateProject(projectId, { shots: project.shots.map((shot) => shot.id === running.shotId ? { ...shot, taskStatus: 'running' } : shot) })
  return verified.data
}

export async function claimNextTask(executors: GenerationTask['executor'][]): Promise<GenerationTask | null> {
  for (const project of await listProjects()) {
    const pending = await tasksInFolder(project.id, 'pending')
    const task = pending.find((item) => executors.includes(item.executor))
    if (!task) continue
    try { return await claimTask(project.id, task.id) } catch { continue }
  }
  return null
}

export async function isTaskRunning(projectId: string, taskId: string) {
  try { await readJson(taskFile(projectId, 'running', taskId)); return true } catch { return false }
}

export async function finishTask(task: GenerationTask, result: { buffer: Buffer; mimeType: string; fileName: string; model?: string; source: string }) {
  if (!task.shotId) {
    const outputFile = resolveInside(getProjectDir(task.projectId), 'renders', result.fileName)
    await mkdir(path.dirname(outputFile), { recursive: true })
    await writeFile(outputFile, result.buffer)
    const completed = GenerationTaskSchema.parse({ ...task, status: 'completed', progress: 100, finishedAt: new Date().toISOString(), output: { relativePath: path.relative(getProjectDir(task.projectId), outputFile).replaceAll('\\','/'), mimeType: result.mimeType, fileName: result.fileName, fileSize: result.buffer.byteLength, model: result.model, source: result.source } })
    await atomicWriteJson(taskFile(task.projectId, 'completed', task.id), completed)
    // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
    await retryTransientFs(() => rm(taskFile(task.projectId, 'running', task.id), { force: true }))
    await updateProject(task.projectId, { status: 'review' })
    return completed
  }
  const project = await addAssetFromBuffer({ projectId: task.projectId, shotId: task.shotId, buffer: result.buffer, mimeType: result.mimeType, originalName: result.fileName, prompt: 'visualPrompt' in task.input ? String(task.input.visualPrompt) : '', generator: task.executor, model: result.model, source: task.id })
  const asset = project.shots.find((shot) => shot.id === task.shotId)?.assetVersions.at(-1)
  if (!asset) throw new AppError('TASK_OUTPUT_INVALID', '素材回填失败', 500)
  const completed = GenerationTaskSchema.parse({ ...task, status: 'completed', progress: 100, finishedAt: new Date().toISOString(), output: { relativePath: asset.relativePath, mimeType: asset.mimeType, fileName: asset.fileName, fileSize: asset.fileSize, model: asset.model, source: task.id } })
  await atomicWriteJson(taskFile(task.projectId, 'completed', task.id), completed)
  // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
  await retryTransientFs(() => rm(taskFile(task.projectId, 'running', task.id), { force: true }))
  return completed
}

export async function completeExternalTask(projectId: string, taskId: string, output: GenerationTask['output']) {
  const runningFile = taskFile(projectId, 'running', taskId)
  let task: GenerationTask
  try { task = GenerationTaskSchema.parse(await readJson(runningFile)) } catch { task = GenerationTaskSchema.parse(await readJson(taskFile(projectId, 'pending', taskId))) }
  const completed = GenerationTaskSchema.parse({ ...task, status: 'completed', progress: 100, finishedAt: new Date().toISOString(), output })
  await atomicWriteJson(taskFile(projectId, 'completed', taskId), completed)
  // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
  await Promise.all([retryTransientFs(() => rm(runningFile, { force: true })), retryTransientFs(() => rm(taskFile(projectId, 'pending', taskId), { force: true }))])
  await reconcileTaskOutput(completed)
  return completed
}

async function reconcileTaskOutput(task: GenerationTask) {
  if (!task.output || !task.shotId) return
  const project = await getProject(task.projectId)
  const shot = project.shots.find((item) => item.id === task.shotId)
  if (!shot || shot.assetVersions.some((asset) => asset.source === task.id)) return
  const absolute = resolveInside(getProjectDir(task.projectId), task.output.relativePath)
  await addAssetFromBuffer({ projectId: task.projectId, shotId: task.shotId, buffer: await readFile(absolute), mimeType: task.output.mimeType, originalName: task.output.fileName, generator: task.executor, model: task.output.model, source: task.id })
}

export async function failTask(task: GenerationTask, error: string) {
  const failed = GenerationTaskSchema.parse({ ...task, status: 'failed', error, progress: 0, finishedAt: new Date().toISOString() })
  await atomicWriteJson(taskFile(task.projectId, 'failed', task.id), failed)
  // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
  await retryTransientFs(() => rm(taskFile(task.projectId, 'running', task.id), { force: true }))
  const project = await getProject(task.projectId)
  if (task.shotId) await updateProject(task.projectId, { shots: project.shots.map((shot) => shot.id === task.shotId ? { ...shot, taskStatus: 'failed' } : shot) })
  return failed
}

export async function cancelTask(projectId: string, taskId: string) {
  const all = await listTasks(projectId)
  const task = all.find((item) => item.id === taskId)
  if (!task || (task.status !== 'pending' && task.status !== 'running')) throw new AppError('TASK_NOT_CANCELLABLE', '任务当前不能取消', 409)
  const cancelled = GenerationTaskSchema.parse({ ...task, status: 'cancelled', error: '用户取消', finishedAt: new Date().toISOString() })
  await atomicWriteJson(taskFile(projectId, 'failed', taskId), cancelled)
  // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
  await Promise.all([retryTransientFs(() => rm(taskFile(projectId, 'pending', taskId), { force: true })), retryTransientFs(() => rm(taskFile(projectId, 'running', taskId), { force: true }))])
  const project = await getProject(projectId)
  if (task.shotId) await updateProject(projectId, { shots: project.shots.map((shot) => shot.id === task.shotId ? { ...shot, taskStatus: 'idle' } : shot) })
  return cancelled
}

export async function retryTask(projectId: string, taskId: string) {
  const failedFile = taskFile(projectId, 'failed', taskId)
  const task = GenerationTaskSchema.parse(await readJson(failedFile))
  if (task.attempt >= task.maxAttempts) throw new AppError('TASK_RETRY_LIMIT', '任务已达到最大重试次数', 409)
  const pending = GenerationTaskSchema.parse({ ...task, status: 'pending', error: undefined, progress: 0, startedAt: undefined, finishedAt: undefined })
  await atomicWriteJson(taskFile(projectId, 'pending', taskId), pending)
  // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
  await retryTransientFs(() => rm(failedFile, { force: true }))
  const project = await getProject(projectId)
  if (task.shotId) await updateProject(projectId, { shots: project.shots.map((shot) => shot.id === task.shotId ? { ...shot, taskStatus: 'pending' } : shot) })
  return pending
}
