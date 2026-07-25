import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { buildHeroChain, buildSeamStats, buildSeamUpgradeHints, lintSeams } from '@/lib/library/seam-rules'
import { listMotionPresets } from '@/lib/library-store'
import { getProject } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string }> }

/**
 * 接缝校验：矢量守恒/花式预算/契约完整性/主体交接/预设引用有效性/蒙太奇节奏告警清单
 * + 主体交接链概览 + 意图覆盖统计 + 未声明意图缝的建议 chip（仅扩展字段，旧消费方无感）。
 */
export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const [project, presets] = await Promise.all([getProject(projectId), listMotionPresets()])
    const issues = lintSeams(project, { presetIds: presets.map((preset) => preset.id) })
    return NextResponse.json({
      data: {
        issues,
        chain: buildHeroChain(project),
        stats: buildSeamStats(project),
        upgradeHints: buildSeamUpgradeHints(project),
      },
    })
  } catch (error) {
    return errorResponse(error)
  }
}
