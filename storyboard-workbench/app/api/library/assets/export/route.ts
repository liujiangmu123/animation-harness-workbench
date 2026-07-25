import { NextResponse } from 'next/server'
import { z } from 'zod'
import { ASSET_EXPORT_LIMIT, exportAssetsZip } from '@/lib/asset-search'
import { AppError, errorResponse } from '@/lib/errors'

const BodySchema = z.object({
  items: z
    .array(
      z.object({
        projectId: z.string().trim().min(1).max(120),
        assetId: z.string().trim().min(1).max(120),
      }),
    )
    .min(1, '请至少选择一条素材')
    .max(ASSET_EXPORT_LIMIT, `一次最多打包 ${ASSET_EXPORT_LIMIT} 条素材`),
})

// ASCII 回退名给旧客户端，filename*（RFC 5987）保证中文文件名在现代浏览器正确显示（与项目导出路由同模式）
function contentDisposition(fileName: string) {
  const fallback = fileName.replace(/[^\x20-\x7E]+/g, '_').replace(/["\\]/g, '_') || 'export'
  return `attachment; filename="${fallback}"; filename*=UTF-8''${encodeURIComponent(fileName)}`
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as unknown
    if (!body || typeof body !== 'object') throw new AppError('BAD_REQUEST', '请求体必须是 JSON 对象', 400)
    const { items } = BodySchema.parse(body)
    const archive = await exportAssetsZip(items)
    return new NextResponse(new Uint8Array(archive.buffer), {
      headers: { 'Content-Type': 'application/zip', 'Content-Disposition': contentDisposition(archive.fileName) },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError('BAD_REQUEST', error.issues[0]?.message || '请求参数不合法', 400))
    }
    return errorResponse(error)
  }
}
