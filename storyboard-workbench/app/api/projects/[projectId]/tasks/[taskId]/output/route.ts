import { readFile } from 'node:fs/promises'
import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { getProjectDir } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'
import { listTasks } from '@/lib/task-store'

export async function GET(_request: Request, { params }: { params: Promise<{ projectId: string; taskId: string }> }) {
  try {
    const { projectId, taskId } = await params
    const task = (await listTasks(projectId)).find((item) => item.id === taskId)
    if (!task?.output) throw new AppError('TASK_OUTPUT_NOT_FOUND', '任务还没有可下载结果', 404)
    const buffer = await readFile(resolveInside(getProjectDir(projectId), task.output.relativePath))
    return new NextResponse(buffer, { headers: { 'Content-Type': task.output.mimeType, 'Content-Disposition': `attachment; filename="${encodeURIComponent(task.output.fileName)}"` } })
  } catch (error) { return errorResponse(error) }
}
