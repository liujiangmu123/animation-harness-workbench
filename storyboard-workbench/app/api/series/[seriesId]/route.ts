import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AppError, errorResponse } from '@/lib/errors'
import { captureTemplatesFromProject, deleteSeries, getSeries, renameSeries } from '@/lib/series-store'

type Context = { params: Promise<{ seriesId: string }> }

export async function GET(_request: Request, { params }: Context) {
  try {
    const { seriesId } = await params
    return NextResponse.json({ data: await getSeries(seriesId) })
  } catch (error) {
    return errorResponse(error)
  }
}

const CaptureTemplatesBodySchema = z.object({
  action: z.literal('capture-templates'),
  projectId: z.string().min(1),
  openerShotIds: z.array(z.string().min(1)).default([]),
  enderShotIds: z.array(z.string().min(1)).default([]),
})

/** 系列动作端点(带 action 判别,当前仅 capture-templates):从项目镜头抓取 opener/ender 模板存进 series.json */
export async function POST(request: Request, { params }: Context) {
  try {
    const { seriesId } = await params
    const body = await request.json()
    const parsed = CaptureTemplatesBodySchema.safeParse(body)
    if (!parsed.success) throw new AppError('SERIES_ACTION_INVALID', '不支持的系列动作或参数不合法', 400)
    const { projectId, openerShotIds, enderShotIds } = parsed.data
    return NextResponse.json({
      data: await captureTemplatesFromProject(seriesId, projectId, { openerShotIds, enderShotIds }),
    })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const { seriesId } = await params
    return NextResponse.json({ data: await renameSeries(seriesId, await request.json()) })
  } catch (error) {
    return errorResponse(error)
  }
}

/** 删除系列:只删系列目录,已登记的项目与其已继承内容一概不动 */
export async function DELETE(_request: Request, { params }: Context) {
  try {
    const { seriesId } = await params
    await deleteSeries(seriesId)
    return NextResponse.json({ data: { deleted: true } })
  } catch (error) {
    return errorResponse(error)
  }
}
