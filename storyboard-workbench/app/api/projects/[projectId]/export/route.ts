import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import {
  exportProjectZip,
  projectToBeatSheetMarkdown,
  projectToCsv,
  projectToNarrationScriptMarkdown,
  projectToQcReportMarkdown,
  projectToSourcesMarkdown,
  projectToSrt,
  projectToTeleprompter,
} from '@/lib/export-service'
import type { QcContext } from '@/lib/library/qc-rules'
import { listMotionPresets } from '@/lib/library-store'
import { buildPitchDeckHtml } from '@/lib/pitch-deck'
import { getProject, readDesign, readMotion, readStyleMeta } from '@/lib/project-store'
import { SubtitleLangSchema, SUBTITLE_LANG_LABELS, translateSrt } from '@/lib/subtitle-translate'
import { listTasks } from '@/lib/task-store'

// ASCII 回退名给旧客户端，filename*（RFC 5987）保证中文文件名在现代浏览器正确显示
function contentDisposition(fileName: string) {
  const fallback = fileName.replace(/[^\x20-\x7E]+/g, '_').replace(/["\\]/g, '_') || 'export'
  return `attachment; filename="${fallback}"; filename*=UTF-8''${encodeURIComponent(fileName)}`
}

function textAttachment(body: string, contentType: string, fileName: string) {
  return new NextResponse(body, { headers: { 'Content-Type': contentType, 'Content-Disposition': contentDisposition(fileName) } })
}

/** 与 /qc 路由同口径收集体检上下文，导出的 QC 报告与页面体检结果一致 */
async function collectQcContext(projectId: string): Promise<QcContext> {
  const [tasks, styleMeta, designDoc, motionDoc, presets] = await Promise.all([
    listTasks(projectId).catch(() => []),
    readStyleMeta(projectId).catch(() => null),
    readDesign(projectId).catch(() => ''),
    readMotion(projectId).catch(() => ''),
    // 与 /qc 路由同源：运动库全量 id 注入接缝检查，preset-not-found 两处口径一致
    listMotionPresets().catch(() => []),
  ])
  const failedTaskCounts: Record<string, number> = {}
  for (const task of tasks) {
    if (task.status !== 'failed' || !task.shotId) continue
    failedTaskCounts[task.shotId] = (failedTaskCounts[task.shotId] ?? 0) + Math.max(1, task.attempt)
  }
  return {
    failedTaskCounts,
    styleApplied: styleMeta !== null,
    designDoc,
    motionDoc,
    presetIds: presets.map((preset) => preset.id),
  }
}

export async function GET(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const format = new URL(request.url).searchParams.get('format') || 'zip'
    const project = await getProject(projectId)
    if (format === 'json') return textAttachment(JSON.stringify(project, null, 2), 'application/json; charset=utf-8', `${project.title}.json`)
    if (format === 'csv') return textAttachment(projectToCsv(project), 'text/csv; charset=utf-8', `${project.title}-分镜表.csv`)
    if (format === 'srt') return textAttachment(projectToSrt(project), 'application/x-subrip; charset=utf-8', `${project.title}-字幕.srt`)
    if (format === 'srt-translated') {
      // lang 非法直接 400（带允许值清单），不静默回退某个默认语言
      const lang = SubtitleLangSchema.safeParse(new URL(request.url).searchParams.get('lang'))
      if (!lang.success) throw new AppError('SUBTITLE_LANG_INVALID', '翻译字幕需要 lang 参数：en（英文）/ ja（日文）/ es（西班牙文）', 400)
      const translated = await translateSrt(projectToSrt(project), lang.data)
      return textAttachment(translated, 'application/x-subrip; charset=utf-8', `${project.title}-字幕-${SUBTITLE_LANG_LABELS[lang.data]}.${lang.data}.srt`)
    }
    if (format === 'teleprompter') return textAttachment(projectToTeleprompter(project), 'text/plain; charset=utf-8', `${project.title}-提词稿.txt`)
    if (format === 'sources') return textAttachment(projectToSourcesMarkdown(project), 'text/markdown; charset=utf-8', `${project.title}-科普信源清单.md`)
    if (format === 'qc-report') return textAttachment(projectToQcReportMarkdown(project, await collectQcContext(projectId)), 'text/markdown; charset=utf-8', `${project.title}-QC体检报告.md`)
    if (format === 'beat-sheet') return textAttachment(projectToBeatSheetMarkdown(project), 'text/markdown; charset=utf-8', `${project.title}-节拍单.md`)
    if (format === 'narration-script') return textAttachment(projectToNarrationScriptMarkdown(project), 'text/markdown; charset=utf-8', `${project.title}-配音稿.md`)
    if (format === 'design') return textAttachment(await readDesign(projectId), 'text/markdown; charset=utf-8', 'DESIGN.md')
    if (format === 'pitch') {
      const deck = await buildPitchDeckHtml(projectId)
      return textAttachment(deck.html, 'text/html; charset=utf-8', deck.fileName)
    }
    const archive = await exportProjectZip(projectId)
    return new NextResponse(new Uint8Array(archive.buffer), { headers: { 'Content-Type': 'application/zip', 'Content-Disposition': contentDisposition(archive.fileName) } })
  } catch (error) { return errorResponse(error) }
}
