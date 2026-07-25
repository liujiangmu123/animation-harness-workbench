import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AppError, errorResponse } from '@/lib/errors'
import { SFX_EVENT_TYPES, addSfx, listSfx } from '@/lib/sfx-library-store'

export const runtime = 'nodejs'

/** 全局音效库列表 */
export async function GET() {
  try {
    return NextResponse.json({ data: { entries: await listSfx() } })
  } catch (error) {
    return errorResponse(error)
  }
}

const TagsSchema = z.array(z.enum(SFX_EVENT_TYPES)).default([])

/** tags 随 multipart 以 JSON 字符串传来（如 '["whoosh","pop"]'），空串视为未打标 */
function parseTags(raw: FormDataEntryValue | null) {
  if (typeof raw !== 'string' || !raw.trim()) return []
  try {
    return TagsSchema.parse(JSON.parse(raw))
  } catch {
    throw new AppError('INVALID_TAGS', 'tags 必须是事件类型枚举的 JSON 数组', 400)
  }
}

function parseDurationMs(raw: FormDataEntryValue | null): number | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined
  const value = Number(raw)
  return Number.isFinite(value) && value > 0 ? value : undefined
}

/** 可选文本字段（license/sourceUrl）：空串视为未填 */
function parseOptionalText(raw: FormDataEntryValue | null): string | undefined {
  return typeof raw === 'string' && raw.trim() ? raw.trim() : undefined
}

/** 上传音效（multipart，与素材上传同模式）：file 必填；name/tags/durationMs/license/sourceUrl 选填 */
export async function POST(request: Request) {
  try {
    const form = await request.formData()
    const file = form.get('file')
    if (!(file instanceof File)) throw new AppError('SFX_FILE_REQUIRED', '请选择音频文件', 400)
    const name = form.get('name')
    const entry = await addSfx({
      buffer: Buffer.from(await file.arrayBuffer()),
      mimeType: file.type,
      name: typeof name === 'string' && name.trim() ? name.trim() : file.name,
      tags: parseTags(form.get('tags')),
      durationMs: parseDurationMs(form.get('durationMs')),
      license: parseOptionalText(form.get('license')),
      sourceUrl: parseOptionalText(form.get('sourceUrl')),
    })
    return NextResponse.json({ data: entry }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
