import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { createTtsTask } from '@/lib/narration-store'

export const runtime = 'nodejs'

type Context = { params: Promise<{ projectId: string; shotId: string }> }

const BodySchema = z.object({ voice: z.string().trim().optional() })

/** 为镜头创建 TTS 配音任务（在途任务未完结时返回 409） */
export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId, shotId } = await params
    const raw = await request.json().catch(() => ({}))
    const { voice } = BodySchema.parse(raw ?? {})
    const task = await createTtsTask(projectId, shotId, voice || undefined)
    return NextResponse.json({ data: task }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
