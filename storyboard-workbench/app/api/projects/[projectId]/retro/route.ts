import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { addRetroEntry, deleteRetroEntry, listRetroEntries } from '@/lib/retro-store'

type Context = { params: Promise<{ projectId: string }> }

export async function GET(_request: Request, { params }: Context) {
  try { const { projectId } = await params; return NextResponse.json({ data: await listRetroEntries(projectId) }) } catch (error) { return errorResponse(error) }
}

export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    return NextResponse.json({ data: await addRetroEntry(projectId, await request.json()) }, { status: 201 })
  } catch (error) { return errorResponse(error) }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const entryId = new URL(request.url).searchParams.get('entryId')
    if (!entryId) throw new AppError('INVALID_INPUT', '缺少 entryId 查询参数', 400)
    await deleteRetroEntry(projectId, entryId)
    return NextResponse.json({ data: { deleted: true } })
  } catch (error) { return errorResponse(error) }
}
