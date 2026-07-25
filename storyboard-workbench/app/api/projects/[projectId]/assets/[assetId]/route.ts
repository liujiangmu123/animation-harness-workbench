import { NextResponse } from 'next/server'
import { z } from 'zod'
import { deleteAsset, readAsset, updateAsset } from '@/lib/asset-store'
import { errorResponse } from '@/lib/errors'

type Context = { params: Promise<{ projectId: string; assetId: string }> }

export async function GET(request: Request, { params }: Context) {
  try {
    const { projectId, assetId } = await params
    const { asset, buffer, stats } = await readAsset(projectId, assetId)
    const range = request.headers.get('range')
    const headers = { 'Content-Type': asset.mimeType, 'Accept-Ranges': 'bytes', 'Content-Disposition': `inline; filename="${encodeURIComponent(asset.fileName)}"` }
    if (!range) return new NextResponse(buffer, { headers })
    const match = /bytes=(\d+)-(\d*)/.exec(range)
    if (!match) return new NextResponse(null, { status: 416 })
    const start = Number(match[1])
    const end = match[2] ? Math.min(Number(match[2]), stats.size - 1) : stats.size - 1
    if (start > end || start >= stats.size) return new NextResponse(null, { status: 416 })
    return new NextResponse(buffer.subarray(start, end + 1), { status: 206, headers: { ...headers, 'Content-Range': `bytes ${start}-${end}/${stats.size}`, 'Content-Length': String(end - start + 1) } })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const { projectId, assetId } = await params
    const { action, note } = z.object({ action: z.enum(['activate', 'approve', 'reject', 'cover']), note: z.string().default('') }).parse(await request.json())
    return NextResponse.json({ data: await updateAsset(projectId, assetId, action, note) })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const { projectId, assetId } = await params
    return NextResponse.json({ data: await deleteAsset(projectId, assetId) })
  } catch (error) {
    return errorResponse(error)
  }
}
