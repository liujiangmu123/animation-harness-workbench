import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AppError, errorResponse } from '@/lib/errors'
import { getPolishProvider, lintNarrationText, polishText } from '@/lib/narration-polish'
import { getProject, updateProject } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string; shotId: string }> }

const BodySchema = z.object({ apply: z.boolean().default(false) }).catch({ apply: false })

/** 旁白润色（单镜）：默认只返回 { original, polished, notes, issues } 给前端对比确认，不落盘；
 *  body { apply: true } 时把润色稿直接写回 shot.scriptText。
 *  文本服务未配置时降级 501：AI 润色缺席，本地体检结果照样返回。 */
export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId, shotId } = await params
    const body = BodySchema.parse(await request.json().catch(() => ({})))
    const project = await getProject(projectId)
    const shot = project.shots.find((item) => item.id === shotId)
    if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)
    if (!shot.scriptText.trim()) throw new AppError('POLISH_NO_SCRIPT', '该镜头没有台词，无从润色', 400)

    const original = shot.scriptText
    const issues = lintNarrationText(original)
    const provider = await getPolishProvider()
    if (!provider) {
      return NextResponse.json(
        {
          error: {
            code: 'TEXT_PROVIDER_MISSING',
            message: '未配置文本模型服务（地址/模型/API Key）：仅返回本地体检结果，未做 AI 润色',
            retryable: false,
          },
          data: { shotId, sequence: shot.sequence, original, polished: null, notes: [], issues, applied: false },
        },
        { status: 501 },
      )
    }

    const { polished, notes } = await polishText(original, provider, issues)
    let applied = false
    if (body.apply) {
      await updateProject(projectId, {
        shots: project.shots.map((item) => (item.id === shotId ? { ...item, scriptText: polished } : item)),
      })
      applied = true
    }
    return NextResponse.json({ data: { shotId, sequence: shot.sequence, original, polished, notes, issues, applied } })
  } catch (error) {
    return errorResponse(error)
  }
}
