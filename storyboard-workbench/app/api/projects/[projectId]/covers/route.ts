import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { listCoverVariants, removeCoverVariant, setCoverStatus, upsertCoverVariant } from '@/lib/cover-store'

type Context = { params: Promise<{ projectId: string }> }

export async function GET(_request: Request, { params }: Context) {
  try { const { projectId } = await params; return NextResponse.json({ data: await listCoverVariants(projectId) }) } catch (error) { return errorResponse(error) }
}

export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    return NextResponse.json({ data: await upsertCoverVariant(projectId, await request.json()) }, { status: 201 })
  } catch (error) { return errorResponse(error) }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const variantId = new URL(request.url).searchParams.get('variantId')
    if (!variantId) throw new AppError('INVALID_INPUT', '缺少 variantId 查询参数', 400)
    await removeCoverVariant(projectId, variantId)
    return NextResponse.json({ data: { deleted: true } })
  } catch (error) { return errorResponse(error) }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const body = (await request.json()) as { variantId?: unknown; status?: unknown }
    if (typeof body.variantId !== 'string' || !body.variantId) throw new AppError('INVALID_INPUT', '缺少 variantId', 400)
    return NextResponse.json({ data: await setCoverStatus(projectId, body.variantId, body.status) })
  } catch (error) { return errorResponse(error) }
}
