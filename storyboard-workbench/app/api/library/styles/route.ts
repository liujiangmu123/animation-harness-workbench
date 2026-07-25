import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { addCustomStyle, listStyles } from '@/lib/library-store'
import { isStyleAuditPassed } from '@/lib/library/style-audit'
import { auditStyleA11y } from '@/lib/library/style-a11y'
import { toStyleSummary } from '@/components/library/style-summary'
import type { StylePreset } from '@/lib/contracts'

/**
 * GET /api/library/styles            —— 全量列表（349 内置 + 自定义，含 design 全文，约 3.5MB）
 * GET /api/library/styles?view=summary —— 浏览瘦身视图（仅卡片/筛选/缩略图字段，约 295KB，12x 瘦身）
 *
 * 向后兼容：不带参数（或 view 为其他值）时行为与历史完全一致，既有调用零破坏。
 * Next.js 16 下 GET route handler 默认不缓存（请求时执行），读 searchParams 不改变这一语义，
 * 两种视图都无需 route config。
 */

/** 无障碍评级（纯色板数学，全库毫秒级）：对比度分档 + 三型色盲分档，UI 与外部代理直接映射为徽章 */
function a11ySummary(style: StylePreset) {
  const report = auditStyleA11y(style)
  return { contrast: report.contrast, cvdSafe: report.cvdSafe }
}

export async function GET(request: Request) {
  try {
    const styles = await listStyles()
    const summaryView = new URL(request.url).searchParams.get('view') === 'summary'
    // auditPassed：提示词套件完整度角标（内置全过；自定义/回归缺陷会被标出）
    if (summaryView) {
      // summary 视图受字段白名单契约约束（tests/ui/style-summary-view.test.ts），
      // 不额外附加 a11y；浏览 UI 的徽章由 palette 客户端纯计算（同一 auditStyleA11y，结果一致）
      return NextResponse.json({
        data: styles.map((style) => ({ ...toStyleSummary(style), auditPassed: isStyleAuditPassed(style) })),
      })
    }
    return NextResponse.json({
      data: styles.map((style) => ({
        ...style,
        auditPassed: isStyleAuditPassed(style),
        a11y: a11ySummary(style),
      })),
    })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request) {
  try {
    const style = await addCustomStyle(await request.json())
    return NextResponse.json({ data: style }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
