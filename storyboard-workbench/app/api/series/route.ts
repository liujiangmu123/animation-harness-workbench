import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { createSeriesFromProject, listSeries } from '@/lib/series-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return NextResponse.json({ data: await listSeries() })
  } catch (error) {
    return errorResponse(error)
  }
}

const CreateBodySchema = z.object({
  projectId: z.string().min(1),
  title: z.string().trim().min(1).max(60),
  tagline: z.string().trim().max(200).optional(),
})

/** 从既有项目创建系列:项目的 DESIGN/MOTION/角色库快照为系列母本,项目登记为 EP1 */
export async function POST(request: Request) {
  try {
    const { projectId, title, tagline } = CreateBodySchema.parse(await request.json())
    const series = await createSeriesFromProject(projectId, { title, ...(tagline !== undefined ? { tagline } : {}) })
    return NextResponse.json({ data: series }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
