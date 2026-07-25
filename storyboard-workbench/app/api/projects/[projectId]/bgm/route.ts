import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { ProjectBgmSchema } from '@/lib/contracts'
import { AppError, errorResponse } from '@/lib/errors'
import { resolveInside, safeFileName } from '@/lib/path-safety'
import { getProject, getProjectDir, updateProject } from '@/lib/project-store'

export const runtime = 'nodejs'

const ALLOWED_AUDIO_MIME = new Set([
  'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/aac', 'audio/webm', 'audio/ogg', 'audio/flac',
])

const MAX_BGM_BYTES = 100 * 1024 * 1024

function bgmExtension(mimeType: string, originalName: string) {
  const fromName = path.extname(originalName).toLowerCase().replace(/[^.a-z0-9]/g, '')
  if (fromName) return fromName
  if (mimeType === 'audio/wav' || mimeType === 'audio/x-wav') return '.wav'
  if (mimeType === 'audio/ogg') return '.ogg'
  if (mimeType === 'audio/flac') return '.flac'
  if (mimeType === 'audio/aac' || mimeType === 'audio/mp4') return '.m4a'
  return '.mp3'
}

function parseDb(raw: FormDataEntryValue | null): number | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined
  const value = Number(raw)
  return Number.isFinite(value) ? value : undefined
}

/** POST multipart：file 必填，gainDb/duckDb 可选；写入 <项目>/assets/bgm/ 并更新项目 meta */
export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    const form = await request.formData()
    const file = form.get('file')
    if (!(file instanceof File)) throw new AppError('BGM_FILE_REQUIRED', '请选择 BGM 音频文件', 400)
    if (!ALLOWED_AUDIO_MIME.has(file.type)) throw new AppError('UNSUPPORTED_MEDIA', 'BGM 仅支持常见音频格式', 415)
    const buffer = Buffer.from(await file.arrayBuffer())
    if (buffer.byteLength > MAX_BGM_BYTES) throw new AppError('FILE_TOO_LARGE', 'BGM 文件不能超过 100MB', 413)

    const projectDir = getProjectDir(projectId)
    const directory = resolveInside(projectDir, 'assets', 'bgm')
    await mkdir(directory, { recursive: true })
    const storedName = `bgm_${Date.now()}${bgmExtension(file.type, file.name)}`
    const absolutePath = resolveInside(directory, storedName)
    await writeFile(absolutePath, buffer)

    // 旧 BGM 文件顺手清掉，避免项目目录里滚雪球
    if (project.bgm?.relativePath) {
      await rm(resolveInside(projectDir, project.bgm.relativePath), { force: true }).catch(() => {})
    }

    const bgm = ProjectBgmSchema.parse({
      relativePath: path.relative(projectDir, absolutePath).replaceAll('\\', '/'),
      fileName: safeFileName(file.name),
      gainDb: parseDb(form.get('gainDb')) ?? project.bgm?.gainDb ?? 0,
      duckDb: parseDb(form.get('duckDb')) ?? project.bgm?.duckDb ?? -12,
    })
    const updated = await updateProject(projectId, { bgm })
    return NextResponse.json({ data: updated }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}

/** GET：流式返回当前 BGM 音频（供 UI 预览试听） */
export async function GET(_request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    if (!project.bgm) throw new AppError('BGM_NOT_FOUND', '项目还没有 BGM', 404)
    const absolutePath = resolveInside(getProjectDir(projectId), project.bgm.relativePath)
    const buffer = await readFile(absolutePath)
    const ext = path.extname(absolutePath).toLowerCase()
    const mime = ext === '.wav' ? 'audio/wav' : ext === '.ogg' ? 'audio/ogg' : ext === '.flac' ? 'audio/flac' : ext === '.m4a' ? 'audio/mp4' : 'audio/mpeg'
    return new NextResponse(new Uint8Array(buffer), {
      headers: { 'Content-Type': mime, 'Cache-Control': 'no-store' },
    })
  } catch (error) {
    return errorResponse(error)
  }
}

/** DELETE：移除 BGM 文件并清空项目 meta */
export async function DELETE(_request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    const project = await getProject(projectId)
    if (project.bgm?.relativePath) {
      await rm(resolveInside(getProjectDir(projectId), project.bgm.relativePath), { force: true }).catch(() => {})
    }
    const updated = await updateProject(projectId, { bgm: undefined })
    return NextResponse.json({ data: updated })
  } catch (error) {
    return errorResponse(error)
  }
}
