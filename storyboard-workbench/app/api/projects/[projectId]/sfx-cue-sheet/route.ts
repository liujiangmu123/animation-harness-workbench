import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { buildSfxCueSheet, cueSheetToCsv, cueSheetToMarkdown, type SfxCueSheetRow } from '@/lib/library/sfx-map'
import { getProject } from '@/lib/project-store'
import { findSfxByEventType } from '@/lib/sfx-library-store'

type Context = { params: Promise<{ projectId: string }> }

/** 每条提示附全局音效库候选（tag 匹配 + 名字关键词兜底，前 3 个）；库为空时为空数组 */
async function attachCandidates(rows: SfxCueSheetRow[]) {
  const candidatesByType = new Map<SfxCueSheetRow['sfxType'], Array<{ id: string; name: string }>>()
  for (const sfxType of new Set(rows.map((row) => row.sfxType))) {
    candidatesByType.set(
      sfxType,
      (await findSfxByEventType(sfxType)).slice(0, 3).map(({ id, name }) => ({ id, name })),
    )
  }
  return rows.map((row) => ({ ...row, candidates: candidatesByType.get(row.sfxType) ?? [] }))
}

/** 音效提示单：按镜头运动预设与事件→音效映射表生成（?format=markdown / ?format=csv 输出文本文件） */
export async function GET(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    const rows = buildSfxCueSheet(project)
    const format = new URL(request.url).searchParams.get('format')
    if (format === 'markdown') {
      return new NextResponse(cueSheetToMarkdown(rows), {
        headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
      })
    }
    if (format === 'csv') {
      return new NextResponse(cueSheetToCsv(rows), {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="sfx-cue-sheet-${projectId}.csv"`,
        },
      })
    }
    return NextResponse.json({ data: { rows: await attachCandidates(rows) } })
  } catch (error) {
    return errorResponse(error)
  }
}
