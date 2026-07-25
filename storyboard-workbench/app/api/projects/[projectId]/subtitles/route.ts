import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { getProject } from '@/lib/project-store'
import { buildSubtitleCues, toKaraokeVtt, toSrt, toVtt } from '@/lib/subtitle-export'

type Context = { params: Promise<{ projectId: string }> }

function attachment(body: string, contentType: string, fileName: string) {
  return new NextResponse(body, {
    headers: { 'Content-Type': contentType, 'Content-Disposition': `attachment; filename="${fileName}"` },
  })
}

/** 字幕导出：?format=srt|vtt|karaoke-vtt（缺省 srt），从配音词级时间戳跨镜头合成 */
export async function GET(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    const format = new URL(request.url).searchParams.get('format') || 'srt'
    if (format === 'srt') return attachment(toSrt(buildSubtitleCues(project)), 'text/plain; charset=utf-8', 'subtitles.srt')
    if (format === 'vtt') return attachment(toVtt(buildSubtitleCues(project)), 'text/vtt; charset=utf-8', 'subtitles.vtt')
    if (format === 'karaoke-vtt') return attachment(toKaraokeVtt(project), 'text/vtt; charset=utf-8', 'subtitles.karaoke.vtt')
    throw new AppError('SUBTITLE_FORMAT_INVALID', `未知字幕格式：${format}（支持 srt / vtt / karaoke-vtt）`, 400)
  } catch (error) {
    return errorResponse(error)
  }
}
