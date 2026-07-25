import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AppError, errorResponse } from '@/lib/errors'
import { getPolishProvider, lintNarrationText, polishText, type PolishIssue } from '@/lib/narration-polish'
import { getProject, updateProject } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string }> }

const BodySchema = z.object({ apply: z.boolean().default(false) }).catch({ apply: false })

type ShotPolishResult = {
  shotId: string
  sequence: number
  original: string
  issues: PolishIssue[]
  polished?: string
  notes?: string[]
  error?: string
}

/** 旁白润色（全项目批量）：串行处理所有有台词的镜头（避免并发打爆 provider），单镜失败记入结果继续；
 *  默认只返回逐镜头对比结果，body { apply: true } 时把润色成功的镜头一次性写回。
 *  文本服务未配置时降级 501：返回逐镜头本地体检结果。 */
export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const body = BodySchema.parse(await request.json().catch(() => ({})))
    const project = await getProject(projectId)
    const eligible = project.shots.filter((shot) => shot.scriptText.trim())
    if (!eligible.length) throw new AppError('POLISH_NO_SCRIPT', '没有任何镜头有台词，无从润色', 400)

    const provider = await getPolishProvider()
    if (!provider) {
      const results: ShotPolishResult[] = eligible.map((shot) => ({
        shotId: shot.id,
        sequence: shot.sequence,
        original: shot.scriptText,
        issues: lintNarrationText(shot.scriptText),
      }))
      return NextResponse.json(
        {
          error: {
            code: 'TEXT_PROVIDER_MISSING',
            message: '未配置文本模型服务（地址/模型/API Key）：仅返回本地体检结果，未做 AI 润色',
            retryable: false,
          },
          data: { results, applied: false },
        },
        { status: 501 },
      )
    }

    const results: ShotPolishResult[] = []
    const polishedByShot = new Map<string, string>()
    for (const shot of eligible) {
      const issues = lintNarrationText(shot.scriptText)
      const base = { shotId: shot.id, sequence: shot.sequence, original: shot.scriptText, issues }
      try {
        const { polished, notes } = await polishText(shot.scriptText, provider, issues)
        polishedByShot.set(shot.id, polished)
        results.push({ ...base, polished, notes })
      } catch (error) {
        results.push({ ...base, error: error instanceof Error ? error.message : String(error) })
      }
    }
    if (polishedByShot.size === 0) {
      throw new AppError(
        'POLISH_ALL_FAILED',
        `全部 ${eligible.length} 个镜头的润色都失败了。首个错误——${results[0]?.error ?? '未知'}`,
        502,
        true,
      )
    }

    let applied = false
    if (body.apply) {
      await updateProject(projectId, {
        shots: project.shots.map((shot) => {
          const polished = polishedByShot.get(shot.id)
          return polished === undefined ? shot : { ...shot, scriptText: polished }
        }),
      })
      applied = true
    }
    return NextResponse.json({ data: { results, applied } })
  } catch (error) {
    return errorResponse(error)
  }
}
