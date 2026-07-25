import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { listTrash } from '@/lib/project-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** GET：回收站条目列表（新→旧），含项目名与删除时间 */
export async function GET() {
  try {
    return NextResponse.json({ data: await listTrash() })
  } catch (error) {
    return errorResponse(error)
  }
}
