import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { runQcReport, type QcContext } from '@/lib/library/qc-rules'
import { listMotionPresets } from '@/lib/library-store'
import { getProject, readDesign, readMotion, readStyleMeta } from '@/lib/project-store'
import { listTasks } from '@/lib/task-store'

type Context = { params: Promise<{ projectId: string }> }

/** 项目体检：脚本/运动/接缝/声音/素材/风格六维度诊断报告 */
export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    const [tasks, styleMeta, designDoc, motionDoc, presets] = await Promise.all([
      listTasks(projectId).catch(() => []),
      readStyleMeta(projectId).catch(() => null),
      readDesign(projectId).catch(() => ''),
      readMotion(projectId).catch(() => ''),
      // 与 seam-lint route 同源：运动库全量 id 注入接缝检查，preset-not-found 两处口径一致
      listMotionPresets().catch(() => []),
    ])
    const failedTaskCounts: Record<string, number> = {}
    for (const task of tasks) {
      if (task.status !== 'failed' || !task.shotId) continue
      // attempt = 实际跑过的次数：一条重试 3 次的失败任务即「3 次失败」
      failedTaskCounts[task.shotId] = (failedTaskCounts[task.shotId] ?? 0) + Math.max(1, task.attempt)
    }
    const context: QcContext = {
      failedTaskCounts,
      styleApplied: styleMeta !== null,
      designDoc,
      motionDoc,
      presetIds: presets.map((preset) => preset.id),
    }
    return NextResponse.json({ data: runQcReport(project, context) })
  } catch (error) {
    return errorResponse(error)
  }
}
