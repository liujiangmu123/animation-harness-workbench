import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { addNarrationAudio } from '@/lib/asset-store'
import { alignShotNarration, applyNarration, probeDurationMs } from '@/lib/narration-store'
import { getProjectDir } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'

export const runtime = 'nodejs'

type Context = { params: Promise<{ projectId: string; shotId: string }> }

/** 上传配音音频：落资产 → ffprobe 时长 → 自动对齐（API 失败回退估算；两者皆不可用时保持未对齐） */
export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId, shotId } = await params
    const file = (await request.formData()).get('file')
    if (!(file instanceof File)) throw new AppError('NARRATION_FILE_REQUIRED', '请选择音频文件', 400)
    const { asset } = await addNarrationAudio({
      projectId,
      shotId,
      buffer: Buffer.from(await file.arrayBuffer()),
      mimeType: file.type,
      originalName: file.name,
      generator: 'upload',
      source: 'narration-upload',
    })
    const absolutePath = resolveInside(getProjectDir(projectId), asset.relativePath)
    const durationMs = (await probeDurationMs(absolutePath)) ?? 0
    // 新音频替换旧对齐结果：words/alignedBy/textSnapshot 先清空，由下面的对齐重建
    let project = await applyNarration(projectId, shotId, {
      assetId: asset.id,
      source: 'upload',
      durationMs,
      words: [],
      alignedBy: '',
      textSnapshot: '',
    })
    try {
      project = await alignShotNarration(projectId, shotId)
    } catch {
      // 转写不可用且 ffprobe 缺失时对齐失败：音频已入库，保持未对齐状态，可稍后手动重试
    }
    return NextResponse.json({ data: project }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
