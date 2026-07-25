import { NextResponse } from 'next/server'
import { z } from 'zod'
import { addBackgroundFromSvg, promoteAssetToBackground } from '@/lib/background-store'
import { AppError, errorResponse } from '@/lib/errors'
import { getProject } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string }> }

/**
 * 项目背景板（两层素材模型的沉淀层）：
 * - GET：背景板列表；
 * - POST { fromAssetId, name? }：把镜头素材提升为背景板；
 * - POST { svg, name? }：剪贴板 BYO-AI 通道——外部 AI 回复的 SVG 原文消毒后落库为背景板。
 */

const PromoteSchema = z.object({ fromAssetId: z.string().min(1), name: z.string().default('') })
const PasteSchema = z.object({ svg: z.string().min(40, '粘贴的内容太短，看起来不是完整的 SVG'), name: z.string().default('') })

export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    return NextResponse.json({ data: project.backgrounds ?? [] })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
    if (!body || typeof body !== 'object') throw new AppError('BAD_REQUEST', '请求体必须是 JSON 对象', 400)

    if (typeof body.fromAssetId === 'string') {
      const { fromAssetId, name } = PromoteSchema.parse(body)
      const project = await promoteAssetToBackground(projectId, fromAssetId, name)
      return NextResponse.json({ data: { project, background: project.backgrounds?.at(-1) } }, { status: 201 })
    }
    if (typeof body.svg === 'string') {
      const { svg, name } = PasteSchema.parse(body)
      try {
        const { project, background, warnings } = await addBackgroundFromSvg(projectId, svg, name)
        return NextResponse.json({ data: { project, background, warnings } }, { status: 201 })
      } catch (error) {
        if (error instanceof AppError) throw error
        throw new AppError(
          'SVG_PASTE_INVALID',
          `粘贴内容无法通过 SVG 校验：${error instanceof Error ? error.message : String(error)}`,
          422,
          true,
        )
      }
    }
    throw new AppError('BAD_REQUEST', '请提供 fromAssetId（提升素材）或 svg（粘贴背景）', 400)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError('BAD_REQUEST', error.issues[0]?.message || '请求参数不合法', 400))
    }
    return errorResponse(error)
  }
}
