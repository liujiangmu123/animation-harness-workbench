import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { applySeriesToProject } from '@/lib/series-store'

type Context = { params: Promise<{ projectId: string }> }

/** 把系列资产快照式应用到项目:风格 + DESIGN/MOTION 托管区块 + 角色合并 + EP 登记(+可选片头/片尾模板插入) */
export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const { seriesId, insertTemplates } = z
      .object({ seriesId: z.string().min(1), insertTemplates: z.boolean().default(false) })
      .parse(await request.json())
    return NextResponse.json({ data: await applySeriesToProject(seriesId, projectId, { insertTemplates }) })
  } catch (error) {
    return errorResponse(error)
  }
}
