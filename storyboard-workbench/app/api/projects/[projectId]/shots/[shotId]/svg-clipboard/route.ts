import { NextResponse } from 'next/server'
import { z } from 'zod'
import { addAssetFromBuffer } from '@/lib/asset-store'
import { AppError, errorResponse } from '@/lib/errors'
import { getProject, readStyleMeta } from '@/lib/project-store'
import { buildSvgSystemPrompt, buildSvgUserPrompt, listTopLayers, sanitizeSvg } from '@/lib/svg-prompt'

type Context = { params: Promise<{ projectId: string; shotId: string }> }

/**
 * SVG 素材的剪贴板 BYO-AI 通道（免 API 配置，任意外部 AI 可用）：
 * - GET：导出该镜头的完整 SVG 生成指令（system 规范 + user 主体/风格段），与 svg-gen 执行器
 *   发给模型的内容同源（buildSvgSystemPrompt/buildSvgUserPrompt），不存在两套 prompt 漂移。
 * - POST { svg }：把外部 AI 回复的 SVG 原文贴回——经与执行器同一把 sanitizeSvg 消毒后落库为
 *   镜头素材版本（generator 'svg-paste'），分层契约与自动链路产物完全一致。
 */

const PasteSchema = z.object({
  svg: z.string().min(40, '粘贴的内容太短，看起来不是完整的 SVG'),
})

export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId, shotId } = await params
    const project = await getProject(projectId)
    const shot = project.shots.find((item) => item.id === shotId)
    if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)
    const styleMeta = await readStyleMeta(projectId)
    const rejection = shot.assetVersions.find((asset) => asset.id === shot.activeAssetId)?.reviewNote
    const wantsSticker = /透明底|贴纸|sticker|transparent background/i.test(shot.visualPrompt)
    const userPrompt = buildSvgUserPrompt({
      visualPrompt: shot.visualPrompt,
      aspectRatio: project.aspectRatio,
      svgKit: styleMeta?.svgKit,
      assetRole: wantsSticker ? 'sticker' : 'scene',
      rejectionReason: rejection || undefined,
    })
    const prompt = [buildSvgSystemPrompt(), '', userPrompt].join('\n')
    return NextResponse.json({ data: { prompt, hasSvgKit: Boolean(styleMeta?.svgKit?.svgStylePrompt) } })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId, shotId } = await params
    const { svg: rawSvg } = PasteSchema.parse(await request.json().catch(() => ({})))
    const project = await getProject(projectId)
    const shot = project.shots.find((item) => item.id === shotId)
    if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)

    let sanitized: { svg: string; warnings: string[] }
    try {
      sanitized = sanitizeSvg(rawSvg, project.aspectRatio)
    } catch (error) {
      throw new AppError(
        'SVG_PASTE_INVALID',
        `粘贴内容无法通过 SVG 校验：${error instanceof Error ? error.message : String(error)}。请确认外部 AI 输出了完整 <svg> 标记（可要求它「只输出 SVG 代码」后重试）。`,
        422,
        true,
      )
    }
    const layers = listTopLayers(sanitized.svg)
    const updated = await addAssetFromBuffer({
      projectId,
      shotId,
      buffer: Buffer.from(sanitized.svg, 'utf-8'),
      mimeType: 'image/svg+xml',
      originalName: `paste-${shotId}.svg`,
      prompt: shot.visualPrompt,
      generator: 'svg-paste',
      source: 'clipboard',
    })
    const asset = updated.shots.find((item) => item.id === shotId)?.assetVersions.at(-1)
    return NextResponse.json({ data: { asset, layers, warnings: sanitized.warnings } }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError('BAD_REQUEST', error.issues[0]?.message || '请求参数不合法', 400))
    }
    return errorResponse(error)
  }
}
