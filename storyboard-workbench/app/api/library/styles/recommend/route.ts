import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { listStyles } from '@/lib/library-store'
import { recommendStyles } from '@/lib/library/style-recommender'

// GET /api/library/styles/recommend?brief=一句话简介&topN=6
// 按内容简介从风格库（内置+自定义）推荐最匹配的候选风格。

const DEFAULT_TOP_N = 6
const MIN_TOP_N = 1
const MAX_TOP_N = 20

/** topN 采用夹取而非拒绝：非法值回落默认，越界值收敛到边界 */
function clampTopN(raw: string | null): number {
  if (raw === null || raw.trim() === '') return DEFAULT_TOP_N
  const parsed = Number(raw)
  if (!Number.isFinite(parsed)) return DEFAULT_TOP_N
  return Math.min(MAX_TOP_N, Math.max(MIN_TOP_N, Math.floor(parsed)))
}

export async function GET(request: Request) {
  try {
    const searchParams = new URL(request.url).searchParams
    const brief = (searchParams.get('brief') ?? '').trim()
    if (!brief) throw new AppError('BAD_REQUEST', '缺少必填参数 brief：请提供一句话内容简介', 400)
    const topN = clampTopN(searchParams.get('topN'))
    const styles = await listStyles()
    return NextResponse.json({ data: recommendStyles(brief, styles, topN) })
  } catch (error) {
    return errorResponse(error)
  }
}
