import { NextResponse } from 'next/server'
import { DEMO_STYLE_ID, buildDemoProject, demoProjectTitle } from '@/lib/demo-project'
import { errorResponse } from '@/lib/errors'
import { applyStyleToProject } from '@/lib/library-store'
import { createProject, updateProject } from '@/lib/project-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** 一键创建内置示例项目《为什么天空是蓝色的》：纯本地数据，不调用任何外部 API */
export async function POST() {
  try {
    const demo = buildDemoProject()
    const created = await createProject({
      title: demoProjectTitle(new Date()),
      brief: demo.brief,
      aspectRatio: demo.aspectRatio,
      shotCount: demo.shots.length,
      visualDirection: '',
      generateScript: false,
    })
    // 风格是锦上添花：应用失败不毁掉刚创建的示例项目（重点在示范数据本身）
    try {
      await applyStyleToProject(created.id, DEMO_STYLE_ID)
    } catch (error) {
      console.warn('[projects/demo] 示例项目风格应用失败（继续创建）：', error)
    }
    const project = await updateProject(created.id, {
      shots: demo.shots,
      science: demo.science,
      status: 'draft',
    })
    return NextResponse.json({ data: project }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
