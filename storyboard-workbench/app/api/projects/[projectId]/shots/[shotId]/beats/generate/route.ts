import { NextResponse } from 'next/server'
import { generateShotBeats } from '@/lib/beat-generator'
import { errorResponse } from '@/lib/errors'

type Context = { params: Promise<{ projectId: string; shotId: string }> }

/** AI 节拍单（单镜）：把该镜头配音的词级时间戳编排成元素动画事件，写回 shot.beats */
export async function POST(_request: Request, { params }: Context) {
  try {
    const { projectId, shotId } = await params
    const project = await generateShotBeats(projectId, shotId)
    return NextResponse.json({ data: project })
  } catch (error) {
    return errorResponse(error)
  }
}
