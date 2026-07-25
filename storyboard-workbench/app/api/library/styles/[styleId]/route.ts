import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { deleteCustomStyle, getStyle } from '@/lib/library-store'
import { isStyleAuditPassed } from '@/lib/library/style-audit'

type Context = { params: Promise<{ styleId: string }> }

/** 单风格全量详情（design 全文 + promptKit + V3 字段）：浏览页用 summary 列表 + 本路由按需取详情 */
export async function GET(_request: Request, { params }: Context) {
  try {
    const { styleId } = await params
    const style = await getStyle(styleId)
    return NextResponse.json({ data: { ...style, auditPassed: isStyleAuditPassed(style) } })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const { styleId } = await params
    await deleteCustomStyle(styleId)
    return NextResponse.json({ data: { deleted: true } })
  } catch (error) {
    return errorResponse(error)
  }
}
