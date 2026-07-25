import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { AssetVersion, Project } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { getProject, getProjectDir, updateProject } from '@/lib/project-store'
import { resolveInside, safeFileName, safeId } from '@/lib/path-safety'

const ALLOWED_MIME = new Set([
  'image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml',
  'video/mp4', 'video/webm', 'video/quicktime',
  'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/aac', 'audio/webm', 'audio/ogg', 'audio/flac',
])

function extensionFor(mimeType: string, original: string) {
  const fromName = path.extname(original).toLowerCase().replace(/[^.a-z0-9]/g, '')
  if (fromName) return fromName
  if (mimeType.startsWith('audio/')) {
    return mimeType === 'audio/wav' || mimeType === 'audio/x-wav' ? '.wav'
      : mimeType === 'audio/ogg' ? '.ogg'
      : mimeType === 'audio/webm' ? '.weba'
      : mimeType === 'audio/flac' ? '.flac'
      : mimeType === 'audio/aac' || mimeType === 'audio/mp4' ? '.m4a'
      : '.mp3'
  }
  return mimeType === 'image/png' ? '.png' : mimeType === 'image/webp' ? '.webp' : mimeType === 'image/svg+xml' ? '.svg' : mimeType.startsWith('image/') ? '.jpg' : mimeType === 'video/webm' ? '.webm' : mimeType === 'video/quicktime' ? '.mov' : '.mp4'
}

export async function addAssetFromBuffer(input: {
  projectId: string
  shotId: string
  buffer: Buffer
  mimeType: string
  originalName: string
  prompt?: string
  generator?: string
  model?: string
  source?: string
  /** visual（默认）：图/视频素材，更新 activeAssetId 与验收状态；narration：配音音频，只追加版本不动画面素材指针 */
  role?: 'visual' | 'narration'
}): Promise<Project> {
  if (!ALLOWED_MIME.has(input.mimeType)) throw new AppError('UNSUPPORTED_MEDIA', '仅支持常见图片、视频和音频格式', 415)
  if (input.buffer.byteLength > 500 * 1024 * 1024) throw new AppError('FILE_TOO_LARGE', '单个素材不能超过 500MB', 413)
  const role = input.role ?? 'visual'
  const isAudio = input.mimeType.startsWith('audio/')
  if (role === 'narration' && !isAudio) throw new AppError('UNSUPPORTED_MEDIA', '配音素材必须是音频格式', 415)
  const project = await getProject(input.projectId)
  const shot = project.shots.find((item) => item.id === input.shotId)
  if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)
  const id = `asset_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const directory = resolveInside(getProjectDir(input.projectId), 'assets', safeId(input.shotId))
  await mkdir(directory, { recursive: true })
  const storedName = `${id}${extensionFor(input.mimeType, input.originalName)}`
  const absolutePath = resolveInside(directory, storedName)
  await writeFile(absolutePath, input.buffer)
  const asset: AssetVersion = {
    id,
    kind: isAudio ? 'audio' : input.mimeType.startsWith('image/') ? 'image' : 'video',
    relativePath: path.relative(getProjectDir(input.projectId), absolutePath).replaceAll('\\', '/'),
    mimeType: input.mimeType,
    fileName: safeFileName(input.originalName),
    fileSize: input.buffer.byteLength,
    prompt: input.prompt || shot.visualPrompt,
    generator: input.generator || 'manual',
    model: input.model,
    source: input.source || 'local-upload',
    reviewStatus: 'unreviewed',
    reviewNote: '',
    createdAt: new Date().toISOString(),
  }
  if (role === 'narration') {
    return updateProject(input.projectId, {
      shots: project.shots.map((item) =>
        item.id === input.shotId ? { ...item, assetVersions: [...item.assetVersions, asset] } : item,
      ),
    })
  }
  return updateProject(input.projectId, {
    status: 'review',
    coverAssetId: project.coverAssetId || id,
    shots: project.shots.map((item) => item.id === input.shotId ? { ...item, assetVersions: [...item.assetVersions, asset], activeAssetId: id, taskStatus: 'completed', reviewStatus: 'unreviewed' } : item),
  })
}

export async function saveUploadedAsset(projectId: string, shotId: string, file: File) {
  return addAssetFromBuffer({ projectId, shotId, buffer: Buffer.from(await file.arrayBuffer()), mimeType: file.type, originalName: file.name })
}

/** 追加一条配音音频资产并返回其版本记录（不改动画面素材指针） */
export async function addNarrationAudio(input: {
  projectId: string
  shotId: string
  buffer: Buffer
  mimeType: string
  originalName: string
  generator?: string
  model?: string
  source?: string
}): Promise<{ project: Project; asset: AssetVersion }> {
  const project = await addAssetFromBuffer({ ...input, prompt: '', role: 'narration' })
  const shot = project.shots.find((item) => item.id === input.shotId)
  const asset = shot?.assetVersions[shot.assetVersions.length - 1]
  if (!asset || asset.kind !== 'audio') throw new AppError('INTERNAL', '配音资产写入失败', 500)
  return { project, asset }
}

export async function findAsset(projectId: string, assetId: string) {
  const project = await getProject(projectId)
  for (const shot of project.shots) {
    const asset = shot.assetVersions.find((version) => version.id === assetId)
    if (asset) return { project, shot, asset, absolutePath: resolveInside(getProjectDir(projectId), asset.relativePath) }
  }
  throw new AppError('ASSET_NOT_FOUND', '素材不存在', 404)
}

export async function readAsset(projectId: string, assetId: string) {
  const found = await findAsset(projectId, assetId)
  return { ...found, buffer: await readFile(found.absolutePath), stats: await stat(found.absolutePath) }
}

export async function updateAsset(projectId: string, assetId: string, action: 'activate' | 'approve' | 'reject' | 'cover', note = '') {
  const { project, shot } = await findAsset(projectId, assetId)
  if (action === 'reject' && !note.trim()) throw new AppError('REVIEW_NOTE_REQUIRED', '驳回时必须填写原因', 400)
  const shots = project.shots.map((item) => {
    if (item.id !== shot.id) return item
    if (action === 'activate') return { ...item, activeAssetId: assetId }
    if (action === 'cover') return item
    const status = action === 'approve' ? 'approved' as const : 'rejected' as const
    return {
      ...item,
      reviewStatus: status,
      assetVersions: item.assetVersions.map((asset) => asset.id === assetId ? { ...asset, reviewStatus: status, reviewNote: note } : asset),
    }
  })
  const allApproved = shots.length > 0 && shots.every((item) => {
    const active = item.assetVersions.find((version) => version.id === item.activeAssetId)
    return Boolean(active && active.reviewStatus === 'approved')
  })
  return updateProject(projectId, { shots, status: allApproved ? 'done' : 'review', coverAssetId: action === 'cover' ? assetId : project.coverAssetId })
}

export async function deleteAsset(projectId: string, assetId: string) {
  const { project, shot, absolutePath } = await findAsset(projectId, assetId)
  await rm(absolutePath, { force: true })
  const shots = project.shots.map((item) => {
    if (item.id !== shot.id) return item
    const versions = item.assetVersions.filter((asset) => asset.id !== assetId)
    return { ...item, assetVersions: versions, activeAssetId: item.activeAssetId === assetId ? versions.at(-1)?.id : item.activeAssetId, reviewStatus: 'unreviewed' as const }
  })
  return updateProject(projectId, { shots, coverAssetId: project.coverAssetId === assetId ? undefined : project.coverAssetId })
}
