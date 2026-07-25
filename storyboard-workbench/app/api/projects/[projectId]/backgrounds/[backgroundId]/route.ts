import { readFile } from 'node:fs/promises'
import { NextResponse } from 'next/server'
import { deleteBackground, resolveBackgroundFile } from '@/lib/background-store'
import { AppError, errorResponse } from '@/lib/errors'
import { getProject } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string; backgroundId: string }> }

/** 背景板文件流式读取（浏览器预览端消费）与删除（引用它的镜头 backgroundId 一并清空） */
export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId, backgroundId } = await params
    const project = await getProject(projectId)
    const background = (project.backgrounds ?? []).find((item) => item.id === backgroundId)
    if (!background) throw new AppError('BACKGROUND_NOT_FOUND', '背景板不存在', 404)
    const buffer = await readFile(resolveBackgroundFile(projectId, background)).catch(() => null)
    if (!buffer) throw new AppError('BACKGROUND_FILE_MISSING', '背景板文件缺失', 404)
    return new NextResponse(new Uint8Array(buffer), {
      headers: { 'Content-Type': background.mimeType, 'Cache-Control': 'no-cache' },
    })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const { projectId, backgroundId } = await params
    return NextResponse.json({ data: await deleteBackground(projectId, backgroundId) })
  } catch (error) {
    return errorResponse(error)
  }
}
