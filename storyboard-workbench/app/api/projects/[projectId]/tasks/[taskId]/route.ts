import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AppError, errorResponse } from '@/lib/errors'
import { cancelTask, claimTask, completeExternalTask, failTask, listTasks, retryTask } from '@/lib/task-store'

const BodySchema = z.object({
  action: z.enum(['cancel', 'retry', 'claim', 'complete', 'fail']),
  output: z.object({
    relativePath: z.string(),
    mimeType: z.string(),
    fileName: z.string(),
    fileSize: z.number(),
    model: z.string().optional(),
    source: z.string(),
  }).optional(),
  error: z.string().trim().min(1).max(2000).optional(),
}).superRefine((body, context) => {
  if (body.action === 'fail' && !body.error) {
    context.addIssue({ code: 'custom', path: ['error'], message: 'fail 操作必须提供失败原因' })
  }
})

export async function PATCH(request: Request, { params }: { params: Promise<{ projectId: string; taskId: string }> }) {
  try {
    const { projectId, taskId } = await params
    const body = BodySchema.parse(await request.json())
    let data
    if (body.action === 'cancel') data = await cancelTask(projectId, taskId)
    else if (body.action === 'retry') data = await retryTask(projectId, taskId)
    else if (body.action === 'claim') data = await claimTask(projectId, taskId)
    else if (body.action === 'complete') data = await completeExternalTask(projectId, taskId, body.output)
    else {
      const task = (await listTasks(projectId)).find((item) => item.id === taskId && item.status === 'running')
      if (!task) throw new AppError('TASK_NOT_FAILABLE', '只有运行中的任务可以标记失败', 409)
      data = await failTask(task, body.error!)
    }
    return NextResponse.json({ data })
  } catch (error) { return errorResponse(error) }
}
