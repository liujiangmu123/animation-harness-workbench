import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { restoreFromTrash } from '@/lib/project-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** POST { entry }：把回收站条目恢复为项目；原 id 被占用时自动换带后缀的新 id。 */
export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as { entry?: unknown }
    if (typeof body.entry !== 'string' || !body.entry) {
      throw new AppError('TRASH_ENTRY_REQUIRED', '缺少回收站条目名 entry', 400)
    }
    return NextResponse.json({ data: await restoreFromTrash(body.entry) })
  } catch (error) {
    return errorResponse(error)
  }
}
