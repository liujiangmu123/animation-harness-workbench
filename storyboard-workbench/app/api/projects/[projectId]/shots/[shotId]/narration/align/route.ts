import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { alignShotNarration } from '@/lib/narration-store'

export const runtime = 'nodejs'

type Context = { params: Promise<{ projectId: string; shotId: string }> }

/** 重新对齐镜头配音：转写 API 优先，失败回退估算 */
export async function POST(_request: Request, { params }: Context) {
  try {
    const { projectId, shotId } = await params
    return NextResponse.json({ data: await alignShotNarration(projectId, shotId) })
  } catch (error) {
    return errorResponse(error)
  }
}
