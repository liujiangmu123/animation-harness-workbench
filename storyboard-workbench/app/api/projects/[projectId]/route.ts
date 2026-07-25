import { NextResponse } from 'next/server'
import { ProjectSchema } from '@/lib/contracts'
import { errorResponse } from '@/lib/errors'
import { getProject, trashProject, updateProject } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string }> }

export async function GET(_request: Request, context: Context) {
  try {
    const { projectId } = await context.params
    return NextResponse.json({ data: await getProject(projectId) })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function PATCH(request: Request, context: Context) {
  try {
    const { projectId } = await context.params
    const body = (await request.json()) as Record<string, unknown>
    const current = await getProject(projectId)
    const patch = ProjectSchema.partial().parse(body)
    return NextResponse.json({ data: await updateProject(projectId, { ...patch, id: current.id }) })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function DELETE(_request: Request, context: Context) {
  try {
    const { projectId } = await context.params
    // 软删除:项目整体进回收站,可从 /api/projects/trash 恢复
    await trashProject(projectId)
    return NextResponse.json({ data: { deleted: true } })
  } catch (error) {
    return errorResponse(error)
  }
}
