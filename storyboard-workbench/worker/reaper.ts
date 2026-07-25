import { readdir } from 'node:fs/promises'
import path from 'node:path'
import { GenerationTaskSchema } from '@/lib/contracts'
import { getProjectDir, listProjects, readJson } from '@/lib/project-store'
import { failTask } from '@/lib/task-store'
import { log } from '@/worker/logger'

// ===== 可配置项(环境变量,非法值回退默认并告警) =====
// - STORYBOARD_TASK_TIMEOUT_MS   : running 超过该阈值视为宿主崩溃遗留,默认 30 分钟
//   (所有执行器超时上限为 20 分钟,正常在途任务不会到达默认阈值)
// - STORYBOARD_REAPER_INTERVAL_MS: 自愈扫描间隔,默认 5 分钟
const DEFAULT_STALE_RUNNING_MS = 30 * 60_000
const DEFAULT_REAPER_INTERVAL_MS = 5 * 60_000
// 低于 1 秒的值几乎必然是单位写错(把秒/分钟当毫秒),与非数字同样按非法处理
const MIN_ENV_MS = 1_000

/**
 * 纯函数:解析毫秒环境变量。未设置/空串按默认值(不算非法);
 * 非数字、非有限值或小于 1000ms 视为非法——回退默认,invalid 标记交由调用方告警。
 */
export function parseMsEnv(raw: string | undefined, fallback: number): { value: number; invalid: boolean } {
  if (raw === undefined || raw.trim() === '') return { value: fallback, invalid: false }
  const value = Number(raw)
  if (!Number.isFinite(value) || value < MIN_ENV_MS) return { value: fallback, invalid: true }
  return { value, invalid: false }
}

/** 模块加载时解析一次;仅非法值告警,合法/缺省导入无日志副作用 */
function resolveMsEnv(name: string, fallback: number): number {
  const raw = process.env[name]
  const parsed = parseMsEnv(raw, fallback)
  if (parsed.invalid) log('warn', '自愈配置:环境变量非法,回退默认值', { name, raw, fallbackMs: fallback })
  return parsed.value
}

const STALE_RUNNING_MS = resolveMsEnv('STORYBOARD_TASK_TIMEOUT_MS', DEFAULT_STALE_RUNNING_MS)
export const REAPER_INTERVAL_MS = resolveMsEnv('STORYBOARD_REAPER_INTERVAL_MS', DEFAULT_REAPER_INTERVAL_MS)

export type ReaperOptions = {
  /** 本进程正在执行的任务不回收(防止误杀在途任务) */
  isActive?: (taskId: string) => boolean
}

/**
 * 僵尸任务自愈:扫描各项目 tasks/running/,把 startedAt 距今超过超时阈值(默认 30 分钟,
 * 可用 STORYBOARD_TASK_TIMEOUT_MS 覆盖)的任务标记为失败。
 * 解析失败的文件跳过并告警;本函数不抛异常,返回回收数量。
 */
export async function reapStaleRunningTasks(options: ReaperOptions = {}): Promise<number> {
  const isActive = options.isActive ?? (() => false)
  let reaped = 0
  let projects
  try {
    projects = await listProjects()
  } catch (error) {
    log('warn', '自愈扫描:读取项目列表失败,本轮跳过', { error })
    return 0
  }
  for (const project of projects) {
    const runningDir = path.join(getProjectDir(project.id), 'tasks', 'running')
    let names: string[]
    try {
      names = await readdir(runningDir)
    } catch {
      continue // 目录不存在:项目没有 running 任务
    }
    for (const name of names.filter((value) => value.endsWith('.json'))) {
      let task
      try {
        task = GenerationTaskSchema.parse(await readJson(path.join(runningDir, name)))
      } catch (error) {
        log('warn', '自愈扫描:任务文件解析失败,已跳过', { projectId: project.id, file: name, error })
        continue
      }
      if (isActive(task.id)) continue
      const startedMs = task.startedAt ? Date.parse(task.startedAt) : Date.parse(task.createdAt)
      const ageMs = Date.now() - startedMs
      if (!Number.isFinite(startedMs) || ageMs <= STALE_RUNNING_MS) continue
      try {
        await failTask(task, `Worker 重启回收的超时任务:running 超过 ${Math.round(STALE_RUNNING_MS / 60_000)} 分钟,判定为宿主进程崩溃遗留`)
        reaped += 1
        log('warn', '自愈:已回收僵尸任务', { taskId: task.id, projectId: task.projectId, executor: task.executor, startedAt: task.startedAt, ageMs })
      } catch (error) {
        log('warn', '自愈:回收任务失败,下轮重试', { taskId: task.id, projectId: task.projectId, executor: task.executor, ageMs, error })
      }
    }
  }
  return reaped
}
