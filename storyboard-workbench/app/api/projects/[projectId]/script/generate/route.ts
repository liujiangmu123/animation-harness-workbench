import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { backupProject, getProject, updateProject } from '@/lib/project-store'
import { generateScienceShots, scanTopicBlindspots, ScienceScriptRequestSchema } from '@/lib/science/generator'
import { TopicBlindspotRequestSchema } from '@/lib/science/schemas'
import { populateProjectScript, ScriptRequestSchema } from '@/lib/script-generator'

const ModeSchema = z.object({ mode: z.enum(['science', 'general', 'blindspot-scan']).default('general') })

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const body = (await request.json()) as Record<string, unknown>
    const { mode } = ModeSchema.parse(body)
    // 选题盲区扫描:只读调研,不落盘、不动镜头,复用本路由避免新增路由文件
    if (mode === 'blindspot-scan') {
      return NextResponse.json({ data: await scanTopicBlindspots(TopicBlindspotRequestSchema.parse(body)) })
    }
    const project = await getProject(projectId)
    if (mode === 'science') {
      const input = ScienceScriptRequestSchema.parse({
        ...body,
        theme: body.theme || project.brief || project.title,
        aspectRatio: body.aspectRatio || project.aspectRatio,
        shotCount: body.shotCount || Math.max(1, project.shots.length),
      })
      const { shots: generated, science } = await generateScienceShots(input)
      await backupProject(projectId)
      const shots = input.replace ? generated : [...project.shots, ...generated]
      return NextResponse.json({ data: await updateProject(projectId, { shots, status: 'draft', science }) })
    }
    const input = ScriptRequestSchema.parse(body)
    const generated = await populateProjectScript(project, input)
    await backupProject(projectId)
    const shots = input.replace ? generated : [...project.shots, ...generated]
    return NextResponse.json({ data: await updateProject(projectId, { shots, status: 'draft' }) })
  } catch (error) {
    return errorResponse(error)
  }
}
