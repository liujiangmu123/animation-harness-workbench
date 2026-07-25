import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { GenerationTaskSchema } from '@/lib/contracts'
import { errorResponse } from '@/lib/errors'
import { getProject, getProjectDir, atomicWriteJson, updateProject } from '@/lib/project-store'
import { ensureTaskFolders, listTasks } from '@/lib/task-store'
import { resolveInside, safeId } from '@/lib/path-safety'

/** POST：创建全片拼装任务（kind final-render / executor assemble）入队；已有在途拼装任务时幂等返回它 */
export async function POST(_request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    const existing = (await listTasks(projectId)).find(
      (task) => task.executor === 'assemble' && (task.status === 'pending' || task.status === 'running'),
    )
    if (existing) return NextResponse.json({ data: existing }, { status: 200 })
    const id = `task_${randomUUID().replaceAll('-', '').slice(0, 16)}`
    const task = GenerationTaskSchema.parse({
      version: '1.0',
      id,
      projectId,
      kind: 'final-render',
      executor: 'assemble',
      status: 'pending',
      progress: 0,
      attempt: 0,
      maxAttempts: 2,
      createdAt: new Date().toISOString(),
      input: { aspectRatio: project.aspectRatio, title: project.title, shotCount: project.shots.length },
    })
    await ensureTaskFolders(projectId)
    await atomicWriteJson(resolveInside(getProjectDir(projectId), 'tasks', 'pending', `${safeId(id)}.json`), task)
    await updateProject(projectId, { status: 'producing' })
    return NextResponse.json({ data: task }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
