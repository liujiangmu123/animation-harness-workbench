import { NextResponse } from 'next/server'
import { runDataDoctor } from '@/lib/data-doctor'
import { errorResponse } from '@/lib/errors'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** GET:对 .storyboard-data 执行只读数据体检(绝不修改磁盘),返回 { data: DataDoctorReport } */
export async function GET() {
  try {
    return NextResponse.json({ data: await runDataDoctor() })
  } catch (error) {
    return errorResponse(error)
  }
}
