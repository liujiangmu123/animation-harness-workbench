import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { createSeamVideoTask, createTasks, listTasks } from '@/lib/task-store'

type Context = { params: Promise<{ projectId: string }> }

// 两种创建形态：批量镜头素材任务 / seam 转场视频任务（AI 补间，executor='video-gen'）
const BodySchema = z.union([
  z.object({ shotIds: z.array(z.string()).min(1) }),
  z.object({
    seamVideo: z.object({
      fromShotId: z.string().min(1),
      provider: z.enum(['kling', 'seedance', 'runway']).optional(),
    }),
  }),
])

export async function GET(_request: Request, { params }: Context) {
  try { const { projectId } = await params; return NextResponse.json({ data: await listTasks(projectId) }) } catch (error) { return errorResponse(error) }
}

export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const body = BodySchema.parse(await request.json())
    if ('seamVideo' in body) {
      const task = await createSeamVideoTask(projectId, body.seamVideo.fromShotId, { provider: body.seamVideo.provider })
      return NextResponse.json({ data: [task] }, { status: 201 })
    }
    return NextResponse.json({ data: await createTasks(projectId, body.shotIds) }, { status: 201 })
  } catch (error) { return errorResponse(error) }
}
