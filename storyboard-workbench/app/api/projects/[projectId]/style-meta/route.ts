import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { readStyleMeta } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string }> }

/**
 * 项目风格快照只读端点：@remotion/player 实时预览用它拿到与渲染任务 input.style
 * 完全同源的 style.json 内容（readStyleMeta 同一函数），保证预览与成片走同一份风格。
 * 项目未应用风格时 data 为 null——与 worker 侧 styleMeta ?? undefined 的降级口径一致。
 */
export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    return NextResponse.json({ data: await readStyleMeta(projectId) })
  } catch (error) {
    return errorResponse(error)
  }
}
