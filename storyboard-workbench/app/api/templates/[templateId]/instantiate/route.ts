import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { instantiateTemplateToProject } from '@/lib/template-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * POST /api/templates/[templateId]/instantiate：模板 + 用户输入 → 实例化落盘新项目。
 * body 见 TemplateInstantiateInputSchema（topic 必填）；返回新项目 id 与完整项目。
 */
export async function POST(request: Request, context: { params: Promise<{ templateId: string }> }) {
  try {
    const { templateId } = await context.params
    const project = await instantiateTemplateToProject(templateId, await request.json())
    return NextResponse.json({ data: { projectId: project.id, project } }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
