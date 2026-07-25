/**
 * 项目级背景板存储（两层素材模型的沉淀层）。
 *
 * 背景板 = 一个风格/系列里不变的画面底：生成一次全片复用；镜头素材退化为前景层。
 * 不引入独立生成链路——背景来自两条既有通道：
 * 1. 「提升」：把某镜头已验收的场景素材复制到 backgrounds/ 登记（封面工作坊同款提升语义）；
 * 2. 「粘贴」：剪贴板 BYO-AI 通道的 SVG 原文，经生产同款 sanitizeSvg 消毒后落库。
 * 文件独立复制（不引用原素材路径）：素材版本可能被删除/驳回，背景板的生命周期独立于镜头。
 */

import { randomUUID } from 'node:crypto'
import { copyFile, mkdir, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Project, ProjectBackground } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { findAsset } from '@/lib/asset-store'
import { getProject, getProjectDir, updateProject } from '@/lib/project-store'
import { resolveInside, safeId } from '@/lib/path-safety'
import { sanitizeSvg } from '@/lib/svg-prompt'

const BACKGROUND_MIME = new Set(['image/svg+xml', 'image/png', 'image/jpeg', 'image/webp'])

function extensionFor(mimeType: string): string {
  if (mimeType === 'image/svg+xml') return '.svg'
  if (mimeType === 'image/png') return '.png'
  if (mimeType === 'image/webp') return '.webp'
  return '.jpg'
}

function backgroundsDir(projectId: string): string {
  return resolveInside(getProjectDir(projectId), 'backgrounds')
}

/** 背景文件绝对路径（流式读取路由与渲染两端共用的解析口径） */
export function resolveBackgroundFile(projectId: string, background: ProjectBackground): string {
  return resolveInside(getProjectDir(projectId), background.relativePath)
}

/** 把镜头素材提升为背景板：复制文件到 backgrounds/，登记 project.backgrounds */
export async function promoteAssetToBackground(projectId: string, assetId: string, name = ''): Promise<Project> {
  const { asset, absolutePath } = await findAsset(projectId, assetId)
  if (asset.kind !== 'image' || !BACKGROUND_MIME.has(asset.mimeType)) {
    throw new AppError('BACKGROUND_UNSUPPORTED', '背景板仅支持图片素材（SVG / PNG / JPEG / WebP）', 415)
  }
  const project = await getProject(projectId)
  const existing = project.backgrounds ?? []
  const id = `bg_${randomUUID().replaceAll('-', '').slice(0, 12)}`
  const directory = backgroundsDir(projectId)
  await mkdir(directory, { recursive: true })
  const storedName = `${id}${extensionFor(asset.mimeType)}`
  const target = resolveInside(directory, storedName)
  await copyFile(absolutePath, target)
  const info = await stat(target)
  const background: ProjectBackground = {
    id,
    name: name.trim() || `背景 ${existing.length + 1}`,
    relativePath: path.relative(getProjectDir(projectId), target).replaceAll('\\', '/'),
    mimeType: asset.mimeType,
    fileSize: info.size,
    source: `promoted:${assetId}`,
    prompt: asset.prompt,
    createdAt: new Date().toISOString(),
  }
  return updateProject(projectId, { backgrounds: [...existing, background] })
}

/** 剪贴板通道：外部 AI 回复的 SVG 原文 → 生产同款消毒 → 背景板落库 */
export async function addBackgroundFromSvg(
  projectId: string,
  rawSvg: string,
  name = '',
): Promise<{ project: Project; background: ProjectBackground; warnings: string[] }> {
  const project = await getProject(projectId)
  const existing = project.backgrounds ?? []
  const { svg, warnings } = sanitizeSvg(rawSvg, project.aspectRatio)
  const id = `bg_${randomUUID().replaceAll('-', '').slice(0, 12)}`
  const directory = backgroundsDir(projectId)
  await mkdir(directory, { recursive: true })
  const target = resolveInside(directory, `${id}.svg`)
  await writeFile(target, svg, 'utf-8')
  const background: ProjectBackground = {
    id,
    name: name.trim() || `背景 ${existing.length + 1}`,
    relativePath: path.relative(getProjectDir(projectId), target).replaceAll('\\', '/'),
    mimeType: 'image/svg+xml',
    fileSize: Buffer.byteLength(svg, 'utf-8'),
    source: 'clipboard',
    prompt: '',
    createdAt: new Date().toISOString(),
  }
  const updated = await updateProject(projectId, { backgrounds: [...existing, background] })
  return { project: updated, background, warnings }
}

/** 删除背景板：清条目与文件，引用它的镜头 backgroundId 一并清空（不留悬挂引用） */
export async function deleteBackground(projectId: string, backgroundId: string): Promise<Project> {
  const project = await getProject(projectId)
  const existing = project.backgrounds ?? []
  const background = existing.find((item) => item.id === safeId(backgroundId))
  if (!background) throw new AppError('BACKGROUND_NOT_FOUND', '背景板不存在', 404)
  await rm(resolveBackgroundFile(projectId, background), { force: true })
  return updateProject(projectId, {
    backgrounds: existing.filter((item) => item.id !== background.id),
    shots: project.shots.map((shot) => (shot.backgroundId === background.id ? { ...shot, backgroundId: undefined } : shot)),
  })
}
