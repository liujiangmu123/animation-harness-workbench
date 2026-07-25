import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { listProjectSnapshots } from '@/lib/project-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ projectId: string }> }

/** GET：项目历史快照列表（新→旧），含文件名/保存时间/大小/镜头数 */
export async function GET(_request: Request, context: Context) {
  try {
    const { projectId } = await context.params
    return NextResponse.json({ data: await listProjectSnapshots(projectId) })
  } catch (error) {
    return errorResponse(error)
  }
}
