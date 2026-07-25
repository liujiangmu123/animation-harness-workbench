import { readdir } from 'node:fs/promises'
import path from 'node:path'
import { GenerationTaskSchema, type GenerationTask } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { getProjectDir, listProjects, readJson } from '@/lib/project-store'
import { getSettings } from '@/lib/settings-store'
import { claimTask, ensureTaskFolders, failTask, finishTask, isTaskRunning } from '@/lib/task-store'
import { executeTask } from '@/worker/execute-task'
import { log, pushCapped, summarizeDurations, type TaskDurationRecord } from '@/worker/logger'
import { REAPER_INTERVAL_MS, reapStaleRunningTasks } from '@/worker/reaper'

const EXECUTORS: GenerationTask['executor'][] = ['gpt-image', 'svg-gen', 'remotion', 'hyperframes', 'tts', 'assemble', 'video-gen']

// 空闲退避:1s 起步,每次空转 ×1.5,封顶 5s;领到任务立即重置
const IDLE_BACKOFF_START_MS = 1_000
const IDLE_BACKOFF_MAX_MS = 5_000
const IDLE_BACKOFF_FACTOR = 1.5
// 领取瞬时锁短退避:claimTask 抛 TASK_CLAIM_RETRY(503, retryable=true)时任务仍在 pending,
// 环境锁(杀软/索引器)通常亚秒级消退——用固定 2s(+抖动)尽快重试,与空闲指数退避区分
const CLAIM_RETRY_BACKOFF_MS = 2_000
// 优雅停机:停止领新任务后最多等在途任务 30s
const SHUTDOWN_GRACE_MS = 30_000

const shutdownController = new AbortController()
let stopping = false
const activeTasks = new Map<string, { slot: number; startedAt: number }>()

// 任务耗时指标:内存环形窗口保留最近 200 条,每完成 20 个任务输出一次按执行器聚合的摘要
const METRICS_WINDOW_CAP = 200
const METRICS_SUMMARY_EVERY = 20
let durationWindow: TaskDurationRecord[] = []
let metricsCompletedCount = 0

function recordTaskDuration(executor: string, durationMs: number) {
  durationWindow = pushCapped(durationWindow, { executor, durationMs }, METRICS_WINDOW_CAP)
  metricsCompletedCount += 1
  if (metricsCompletedCount % METRICS_SUMMARY_EVERY === 0) {
    log('info', 'metrics', { note: '任务耗时摘要(按执行器,毫秒)', completedTotal: metricsCompletedCount, windowSize: durationWindow.length, byExecutor: summarizeDurations(durationWindow) })
  }
}

function requestStop(signalName: string) {
  if (stopping) {
    log('warn', '再次收到停止信号,立即退出', { signal: signalName, activeCount: activeTasks.size, activeTaskIds: [...activeTasks.keys()].join(',') })
    process.exit(130)
  }
  stopping = true
  log('info', '收到停止信号:停止领取新任务,等待在途任务完成', { signal: signalName, activeCount: activeTasks.size, activeTaskIds: [...activeTasks.keys()].join(','), graceMs: SHUTDOWN_GRACE_MS })
  shutdownController.abort()
  setTimeout(() => {
    log('error', '优雅停机超时,强制退出', { activeCount: activeTasks.size, activeTaskIds: [...activeTasks.keys()].join(',') })
    process.exit(1)
  }, SHUTDOWN_GRACE_MS).unref()
}

process.on('SIGINT', () => requestStop('SIGINT'))
process.on('SIGTERM', () => requestStop('SIGTERM'))
// 未捕获异常不得杀死整个 Worker:记录后继续(单槽失败已有 try/catch,这里兜底事件回调等游离异常)
process.on('uncaughtException', (error) => log('error', '未捕获异常(已记录,Worker 继续运行)', { error }))
process.on('unhandledRejection', (reason) => log('error', '未处理的 Promise 拒绝(已记录,Worker 继续运行)', { error: reason }))

/** 可被停止信号提前打断的休眠 */
function idleSleep(ms: number) {
  return new Promise<void>((resolve) => {
    if (shutdownController.signal.aborted) { resolve(); return }
    const onAbort = () => { clearTimeout(timer); resolve() }
    const timer = setTimeout(() => { shutdownController.signal.removeEventListener('abort', onAbort); resolve() }, ms)
    shutdownController.signal.addEventListener('abort', onAbort, { once: true })
  })
}

async function runTask(slot: number, task: GenerationTask) {
  const startedAt = Date.now()
  activeTasks.set(task.id, { slot, startedAt })
  log('info', '领取任务', { slot, taskId: task.id, projectId: task.projectId, executor: task.executor, kind: task.kind, attempt: task.attempt })
  try {
    const result = await executeTask(task, { signal: shutdownController.signal })
    const durationMs = Date.now() - startedAt
    if (await isTaskRunning(task.projectId, task.id)) {
      await finishTask(task, result)
      log('info', '任务完成', { slot, taskId: task.id, projectId: task.projectId, executor: task.executor, durationMs })
      recordTaskDuration(task.executor, durationMs)
    } else {
      log('warn', '任务已不在 running(可能被取消),跳过回填', { slot, taskId: task.id, projectId: task.projectId, executor: task.executor, durationMs })
    }
  } catch (error) {
    const durationMs = Date.now() - startedAt
    try {
      if (await isTaskRunning(task.projectId, task.id)) {
        await failTask(task, error instanceof Error ? error.message : String(error))
      }
      log('error', '任务失败', { slot, taskId: task.id, projectId: task.projectId, executor: task.executor, durationMs, error })
    } catch (markError) {
      log('error', '任务失败且标记失败状态时再次出错', { slot, taskId: task.id, projectId: task.projectId, durationMs, error: markError })
    }
  } finally {
    activeTasks.delete(task.id)
  }
}

type ClaimOutcome = { task: GenerationTask | null; sawClaimRetry: boolean }

/**
 * 扫描各项目 pending 目录并领取首个匹配执行器的任务。
 * 扫描语义与 task-store.claimNextTask 一致(按项目顺序、每项目只试首个匹配、失败换下一项目、
 * 损坏任务文件跳过),但不吞 retryable 领取失败:task-store 的 claimNextTask 用 catch-continue
 * 把 TASK_CLAIM_RETRY(503, retryable=true)吞成 null,Worker 只能按"空闲"退避——行为对但不可见。
 * 这里改为直接调 claimTask,把 503 记 warn(带 code)并回传标记,让工作槽做有区别的短退避。
 */
async function claimNextTaskObservable(slot: number): Promise<ClaimOutcome> {
  let sawClaimRetry = false
  for (const project of await listProjects()) {
    const pendingDir = path.join(getProjectDir(project.id), 'tasks', 'pending')
    let names: string[]
    try {
      names = await readdir(pendingDir)
    } catch {
      continue // 目录不存在:项目没有 pending 任务
    }
    let candidate: GenerationTask | null = null
    for (const name of names.filter((value) => value.endsWith('.json'))) {
      try {
        const parsed = GenerationTaskSchema.parse(await readJson(path.join(pendingDir, name)))
        if (EXECUTORS.includes(parsed.executor)) { candidate = parsed; break }
      } catch {
        continue // 损坏/写入途中的任务文件:跳过,与 task-store 扫描行为一致
      }
    }
    if (!candidate) continue
    try {
      // 领取仲裁依赖 running/ 目录存在(O_EXCL 创建不建父目录);只在有候选任务时重建,避免每轮空转都写盘
      await ensureTaskFolders(project.id)
      return { task: await claimTask(project.id, candidate.id), sawClaimRetry }
    } catch (error) {
      // retryable(TASK_CLAIM_RETRY 503):pending 未被消费,只是环境瞬时锁——记录并标记短退避
      if (error instanceof AppError && error.retryable) {
        sawClaimRetry = true
        log('warn', '领取任务遇瞬时锁,将短退避后重试', { slot, code: error.code, status: error.status, taskId: candidate.id, projectId: project.id, executor: candidate.executor })
      }
      continue // 409(对手先赢)等不可重试错误:沿用既有 catch-continue 语义,换下一项目
    }
  }
  return { task: null, sawClaimRetry }
}

/** 单个工作槽:claim→execute→finish/fail 循环,任何异常记录后继续,不得让循环退出 */
async function slotLoop(slot: number) {
  let idleDelayMs = IDLE_BACKOFF_START_MS
  while (!stopping) {
    let task: GenerationTask | null = null
    let claimRetryPending = false
    try {
      const outcome = await claimNextTaskObservable(slot)
      task = outcome.task
      claimRetryPending = task === null && outcome.sawClaimRetry
    } catch (error) {
      log('warn', '领取任务出错,按空闲退避后重试', { slot, error })
    }
    if (!task) {
      if (stopping) break
      if (claimRetryPending) {
        // 队列非空只是瞬时锁:固定 2s 短退避(+抖动防踩踏),并重置空闲退避——与空转的指数退避区分
        idleDelayMs = IDLE_BACKOFF_START_MS
        await idleSleep(CLAIM_RETRY_BACKOFF_MS + Math.floor(Math.random() * 200))
      } else {
        await idleSleep(idleDelayMs + Math.floor(Math.random() * 200))
        idleDelayMs = Math.min(IDLE_BACKOFF_MAX_MS, Math.round(idleDelayMs * IDLE_BACKOFF_FACTOR))
      }
      continue
    }
    idleDelayMs = IDLE_BACKOFF_START_MS
    // 已领取的任务即使处于停机流程也要跑完(执行器会响应停止信号快速取消)
    await runTask(slot, task)
  }
  log('info', '工作槽已退出', { slot })
}

async function main() {
  const settings = await getSettings().catch((error) => {
    log('warn', '读取设置失败,并发数回退为 1', { error })
    return null
  })
  const concurrency = Math.min(8, Math.max(1, settings?.defaults.concurrency ?? 1))
  log('info', 'Codex 分镜台任务 Worker 已启动', { pid: process.pid, concurrency, executors: EXECUTORS.join(','), platform: process.platform, reaperIntervalMs: REAPER_INTERVAL_MS })

  // 启动先回收一次宿主崩溃遗留的僵尸任务,之后按 REAPER_INTERVAL_MS(默认 5 分钟,可用环境变量覆盖)一轮
  await reapStaleRunningTasks({ isActive: (taskId) => activeTasks.has(taskId) })
  const reaperTimer = setInterval(() => {
    void reapStaleRunningTasks({ isActive: (taskId) => activeTasks.has(taskId) })
  }, REAPER_INTERVAL_MS)
  reaperTimer.unref()

  const slots = Array.from({ length: concurrency }, (_, index) =>
    slotLoop(index + 1).catch((error) => log('error', '工作槽异常退出', { slot: index + 1, error })),
  )
  await Promise.all(slots)
  clearInterval(reaperTimer)
  log('info', 'Worker 已优雅退出', { activeCount: activeTasks.size })
}

main().catch((error) => {
  log('error', 'Worker 启动失败', { error })
  process.exitCode = 1
})
