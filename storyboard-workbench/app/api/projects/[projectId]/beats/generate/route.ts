import { NextResponse } from 'next/server'
import { generateAllBeats } from '@/lib/beat-generator'
import { errorResponse } from '@/lib/errors'

type Context = { params: Promise<{ projectId: string }> }

/** AI 节拍单（全项目批量）：串行处理所有有配音的镜头，单镜失败跳过不中断 */
export async function POST(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const project = await generateAllBeats(projectId)
    return NextResponse.json({ data: project })
  } catch (error) {
    return errorResponse(error)
  }
}
