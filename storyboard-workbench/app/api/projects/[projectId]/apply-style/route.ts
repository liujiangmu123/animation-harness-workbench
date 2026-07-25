import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { applyStyleToProject } from '@/lib/library-store'
import { readStyleMeta } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string }> }

/** 当前项目已应用的风格（读 style.json 快照），供选择器高亮「当前」 */
export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const meta = await readStyleMeta(projectId)
    return NextResponse.json({ data: { styleId: meta?.styleId ?? '', name: meta?.name ?? '' } })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const { styleId } = z.object({ styleId: z.string().min(1) }).parse(await request.json())
    const { style, preservedBlocks } = await applyStyleToProject(projectId, styleId)
    return NextResponse.json({
      data: { applied: true, styleId: style.id, name: style.name, preservedBlocks },
    })
  } catch (error) {
    return errorResponse(error)
  }
}
