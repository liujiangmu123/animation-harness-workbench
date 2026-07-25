import { NextResponse } from 'next/server'
import { CreateProjectInputSchema } from '@/lib/contracts'
import { errorResponse } from '@/lib/errors'
import { applyStyleToProject } from '@/lib/library-store'
import { createProject, listProjects } from '@/lib/project-store'
import { populateProjectScript } from '@/lib/script-generator'
import { updateProject } from '@/lib/project-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return NextResponse.json({ data: await listProjects() })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request) {
  try {
    const input = CreateProjectInputSchema.parse(await request.json())
    let project = await createProject(input)
    if (input.styleId) await applyStyleToProject(project.id, input.styleId)
    if (input.generateScript) {
      // 脚本生成失败不应毁掉刚创建的项目：保持 draft，用户可稍后在项目内重试
      try {
        const shots = await populateProjectScript(project)
        project = await updateProject(project.id, { shots, status: 'draft' })
      } catch (error) {
        console.error('[projects] 创建项目后脚本生成失败，项目保持 draft：', error)
        project = await updateProject(project.id, { status: 'draft' })
      }
    }
    return NextResponse.json({ data: project }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
