import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { syncShotDurations } from '@/lib/narration-store'

export const runtime = 'nodejs'

type Context = { params: Promise<{ projectId: string }> }

const BodySchema = z.object({ shotIds: z.array(z.string()).optional() })

/** 批量把配音真实时长（durationMs + tailMs）写入镜头 durationSec */
export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const raw = await request.json().catch(() => ({}))
    const { shotIds } = BodySchema.parse(raw ?? {})
    return NextResponse.json({ data: await syncShotDurations(projectId, shotIds) })
  } catch (error) {
    return errorResponse(error)
  }
}
