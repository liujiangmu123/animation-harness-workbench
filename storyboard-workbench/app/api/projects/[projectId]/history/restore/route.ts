import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { restoreProjectSnapshot } from '@/lib/project-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ projectId: string }> }

/** POST { file }：回滚到指定快照。回滚前当前版本会自动存为 -before-restore 快照。 */
export async function POST(request: Request, context: Context) {
  try {
    const { projectId } = await context.params
    const body = (await request.json().catch(() => ({}))) as { file?: unknown }
    if (typeof body.file !== 'string' || !body.file) {
      throw new AppError('SNAPSHOT_FILE_REQUIRED', '缺少快照文件名 file', 400)
    }
    return NextResponse.json({ data: await restoreProjectSnapshot(projectId, body.file) })
  } catch (error) {
    return errorResponse(error)
  }
}
