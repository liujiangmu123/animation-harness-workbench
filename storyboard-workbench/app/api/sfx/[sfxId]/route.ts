import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { SFX_EVENT_TYPES, readSfxAudio, removeSfx, updateSfxTags } from '@/lib/sfx-library-store'

export const runtime = 'nodejs'

type Context = { params: Promise<{ sfxId: string }> }

/** 音频文件流（供 <audio> 试听）：支持 Range，Content-Type 取自索引记录 */
export async function GET(request: Request, { params }: Context) {
  try {
    const { sfxId } = await params
    const { entry, buffer, stats } = await readSfxAudio(sfxId)
    const headers = {
      'Content-Type': entry.mimeType,
      'Accept-Ranges': 'bytes',
      'Content-Disposition': `inline; filename="${encodeURIComponent(entry.fileName)}"`,
    }
    const range = request.headers.get('range')
    if (!range) return new NextResponse(buffer, { headers })
    const match = /bytes=(\d+)-(\d*)/.exec(range)
    if (!match) return new NextResponse(null, { status: 416 })
    const start = Number(match[1])
    const end = match[2] ? Math.min(Number(match[2]), stats.size - 1) : stats.size - 1
    if (start > end || start >= stats.size) return new NextResponse(null, { status: 416 })
    return new NextResponse(buffer.subarray(start, end + 1), {
      status: 206,
      headers: { ...headers, 'Content-Range': `bytes ${start}-${end}/${stats.size}`, 'Content-Length': String(end - start + 1) },
    })
  } catch (error) {
    return errorResponse(error)
  }
}

/** 改标签：tags 全量替换（事件类型枚举，对齐 sfx-map） */
export async function PATCH(request: Request, { params }: Context) {
  try {
    const { sfxId } = await params
    const { tags } = z.object({ tags: z.array(z.enum(SFX_EVENT_TYPES)) }).parse(await request.json())
    return NextResponse.json({ data: await updateSfxTags(sfxId, tags) })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const { sfxId } = await params
    await removeSfx(sfxId)
    return NextResponse.json({ data: { ok: true } })
  } catch (error) {
    return errorResponse(error)
  }
}
