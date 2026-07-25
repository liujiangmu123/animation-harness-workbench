import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { listStyles } from '@/lib/library-store'
import { buildTastingBoard, type TastingCount } from '@/lib/style-tasting'

// GET /api/library/styles/tasting?brief=一句话简介&count=4
// 品味试吃板：从风格库（内置+自定义）选出 count 个彼此距离最大的迥异方向供创作者反应。
// 与 recommend 路由的分工：recommend 给「最像的」，tasting 给「最不一样的」。

const DEFAULT_COUNT: TastingCount = 4
const MIN_COUNT: TastingCount = 3
const MAX_COUNT: TastingCount = 5

/** count 采用夹取而非拒绝（同 recommend 路由的 topN 惯例）：非法值回落默认，越界值收敛到 3-5 */
function clampCount(raw: string | null): TastingCount {
  if (raw === null || raw.trim() === '') return DEFAULT_COUNT
  const parsed = Number(raw)
  if (!Number.isFinite(parsed)) return DEFAULT_COUNT
  return Math.min(MAX_COUNT, Math.max(MIN_COUNT, Math.floor(parsed))) as TastingCount
}

export async function GET(request: Request) {
  try {
    const searchParams = new URL(request.url).searchParams
    const brief = (searchParams.get('brief') ?? '').trim()
    if (!brief) throw new AppError('BAD_REQUEST', '缺少必填参数 brief：请提供一句话内容简介', 400)
    const count = clampCount(searchParams.get('count'))
    const styles = await listStyles()
    return NextResponse.json({ data: buildTastingBoard(brief, styles, count) })
  } catch (error) {
    return errorResponse(error)
  }
}
