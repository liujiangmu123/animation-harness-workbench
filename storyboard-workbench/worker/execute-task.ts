import type { GenerationTask } from '@/lib/contracts'
import { executeGptImage } from '@/worker/executors/gpt-image'
import { executeSvgGen } from '@/worker/executors/svg-gen'
import { executeRemotion } from '@/worker/executors/remotion'
import { executeHyperframes } from '@/worker/executors/hyperframes'
import { executeTts } from '@/worker/executors/tts'
import { executeAssemble } from '@/worker/executors/assemble'
import { executeVideoGenTask } from '@/worker/executors/video-gen-task'

export type ExecuteContext = {
  /** 优雅停机信号:执行器应尽快取消在途请求/子进程 */
  signal?: AbortSignal
}

export async function executeTask(task: GenerationTask, context: ExecuteContext = {}) {
  if (task.executor === 'gpt-image') return executeGptImage(task, context)
  if (task.executor === 'svg-gen') return executeSvgGen(task, context)
  if (task.executor === 'remotion') return executeRemotion(task)
  if (task.executor === 'hyperframes') return executeHyperframes(task, context)
  if (task.executor === 'tts') return executeTts(task, context)
  if (task.executor === 'assemble') return executeAssemble(task, context)
  if (task.executor === 'video-gen') return executeVideoGenTask(task, context)
  throw new Error(`执行器 ${task.executor} 需要对应本地运行时`)
}
