/**
 * 封面工作坊存储:每项目 covers.json 管理封面变体(CoverVariant)。
 * 设计依据 docs/research/2026-07-20-封面与标题科学调研.md 第 4 节"A/B 工作流设计草案":
 * 变体 = 底图(从项目素材提升)× 封面大字 × 配套标题 × 诚实性登记 × 人工清单,
 * status 流转 draft → candidate → published(全局唯一)→ retired。
 * 存储模式与 lib/retro-store.ts 同构:纯数组 + 原子写 + 坏条目跳过。
 */

import { randomUUID } from 'node:crypto'
import { z } from 'zod'
import { findAsset } from '@/lib/asset-store'
import { lintCoverVariant } from '@/lib/cover-lint'
import { AppError } from '@/lib/errors'
import { atomicWriteJson, getProject, getProjectDir, readJson } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'

export const CoverStatusSchema = z.enum(['draft', 'candidate', 'published', 'retired'])

export const CoverVariantSchema = z.object({
  id: z.string().min(1),
  /** 变体名:默认按 A/B/C… 自动分配,也可写语义名如"好奇缺口版" */
  label: z.string().trim().min(1).max(24),
  /** 底图:从项目素材提升的图片 AssetVersion.id;可空(纯文字概念稿) */
  sourceAssetId: z.string().min(1).optional(),
  /** 封面大字(登记后才能做字数/与标题重复度的静态体检) */
  overlayText: z.string().default(''),
  /** 配套标题候选(封面×标题=包装组合,对齐 YouTube 三种测试模式) */
  titleCandidate: z.string().default(''),
  /** 诚实性自查:封面承诺对应视频哪一镜兑现(清单第 8 条的载体) */
  honestyNote: z.string().default(''),
  /** 人工清单勾选状态(键 = cover-lint MANUAL_CHECKLIST_ITEMS 的条目 id) */
  checklist: z.record(z.string(), z.boolean()).default({}),
  status: CoverStatusSchema.default('draft'),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})

export const CoverVariantInputSchema = z.object({
  /** 带 id = 更新既有变体;不带 = 新建 */
  id: z.string().min(1).optional(),
  /** 缺省时新建自动分配 A/B/C…;更新时保留原名 */
  label: z.string().trim().min(1).max(24).optional(),
  sourceAssetId: z.string().min(1).optional(),
  overlayText: z.string().default(''),
  titleCandidate: z.string().default(''),
  honestyNote: z.string().default(''),
  checklist: z.record(z.string(), z.boolean()).default({}),
  /** 缺省时新建为 draft、更新保留原状态;显式传入则走与 setStatus 相同的唯一性收敛 */
  status: CoverStatusSchema.optional(),
})

export type CoverStatus = z.infer<typeof CoverStatusSchema>
export type CoverVariant = z.infer<typeof CoverVariantSchema>
export type CoverVariantInput = z.infer<typeof CoverVariantInputSchema>

const AUTO_LABELS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function getCoversFile(projectId: string) {
  return resolveInside(getProjectDir(projectId), 'covers.json')
}

/** 自动变体名:未被占用的最小字母 A/B/C…;26 个用尽后退化为 V27、V28… */
function nextAutoLabel(taken: ReadonlySet<string>): string {
  for (const letter of AUTO_LABELS) if (!taken.has(letter)) return letter
  let index = AUTO_LABELS.length + 1
  while (taken.has(`V${index}`)) index += 1
  return `V${index}`
}

/** published 全局唯一:保留 keepId 的 published,其余 published 自动降为 candidate */
function demoteOtherPublished(variants: CoverVariant[], keepId: string, now: string): CoverVariant[] {
  return variants.map((variant) =>
    variant.id !== keepId && variant.status === 'published'
      ? { ...variant, status: 'candidate' as const, updatedAt: now }
      : variant,
  )
}

export async function listCoverVariants(projectId: string): Promise<CoverVariant[]> {
  await getProject(projectId)
  let raw: unknown
  try {
    raw = await readJson(getCoversFile(projectId))
  } catch {
    return []
  }
  if (!Array.isArray(raw)) return []
  const variants: CoverVariant[] = []
  for (const item of raw) {
    const parsed = CoverVariantSchema.safeParse(item)
    if (parsed.success) variants.push(parsed.data)
  }
  // 创建序即 A/B/C 序,阅读稳定
  return variants.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

/** 新建或更新一个变体:label 去重、sourceAssetId 必须指向项目内图片素材、published 唯一性收敛 */
export async function upsertCoverVariant(projectId: string, rawInput: unknown): Promise<CoverVariant> {
  const parsed = CoverVariantInputSchema.safeParse(rawInput)
  if (!parsed.success) {
    const first = parsed.error.issues[0]
    const where = first ? first.path.map((segment) => String(segment)).join('.') : ''
    throw new AppError('INVALID_COVER_INPUT', where ? `封面变体数据不合法（${where}）` : '封面变体数据不合法', 400, false, parsed.error.issues)
  }
  const input = parsed.data
  if (input.sourceAssetId) {
    const { asset } = await findAsset(projectId, input.sourceAssetId)
    if (asset.kind !== 'image') throw new AppError('COVER_SOURCE_NOT_IMAGE', '封面底图必须是图片素材', 400)
  }
  const variants = await listCoverVariants(projectId)
  const now = new Date().toISOString()

  let next: CoverVariant
  if (input.id) {
    const existing = variants.find((variant) => variant.id === input.id)
    if (!existing) throw new AppError('COVER_NOT_FOUND', '封面变体不存在或已删除', 404)
    next = CoverVariantSchema.parse({
      ...existing,
      label: input.label ?? existing.label,
      sourceAssetId: input.sourceAssetId,
      overlayText: input.overlayText,
      titleCandidate: input.titleCandidate,
      honestyNote: input.honestyNote,
      checklist: input.checklist,
      status: input.status ?? existing.status,
      updatedAt: now,
    })
  } else {
    const taken = new Set(variants.map((variant) => variant.label))
    next = CoverVariantSchema.parse({
      id: `cover_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
      label: input.label ?? nextAutoLabel(taken),
      sourceAssetId: input.sourceAssetId,
      overlayText: input.overlayText,
      titleCandidate: input.titleCandidate,
      honestyNote: input.honestyNote,
      checklist: input.checklist,
      status: input.status ?? 'draft',
      createdAt: now,
      updatedAt: now,
    })
  }

  if (variants.some((variant) => variant.id !== next.id && variant.label === next.label)) {
    throw new AppError('COVER_LABEL_TAKEN', `变体名「${next.label}」已存在，换一个名字`, 409)
  }

  let merged = input.id
    ? variants.map((variant) => (variant.id === next.id ? next : variant))
    : [...variants, next]
  if (next.status === 'published') merged = demoteOtherPublished(merged, next.id, now)
  await atomicWriteJson(getCoversFile(projectId), merged)
  return next
}

export async function removeCoverVariant(projectId: string, variantId: string): Promise<void> {
  const variants = await listCoverVariants(projectId)
  const remaining = variants.filter((variant) => variant.id !== variantId)
  if (remaining.length === variants.length) {
    throw new AppError('COVER_NOT_FOUND', '封面变体不存在或已删除', 404)
  }
  await atomicWriteJson(getCoversFile(projectId), remaining)
}

/** 状态流转:置为 published 时其余 published 自动降为 candidate(发布位全局唯一) */
export async function setCoverStatus(projectId: string, variantId: string, rawStatus: unknown): Promise<CoverVariant[]> {
  const parsed = CoverStatusSchema.safeParse(rawStatus)
  if (!parsed.success) throw new AppError('INVALID_COVER_STATUS', '无效的封面状态', 400)
  const status = parsed.data
  const variants = await listCoverVariants(projectId)
  const target = variants.find((variant) => variant.id === variantId)
  if (!target) throw new AppError('COVER_NOT_FOUND', '封面变体不存在或已删除', 404)
  const now = new Date().toISOString()
  let next = variants.map((variant) => (variant.id === variantId ? { ...variant, status, updatedAt: now } : variant))
  if (status === 'published') next = demoteOtherPublished(next, variantId, now)
  await atomicWriteJson(getCoversFile(projectId), next)
  return next
}

// ---------------------------------------------------------------------------
// 可发布性判断(纯函数)
// ---------------------------------------------------------------------------

export type CoverPublishGuard = {
  /** 是否存在至少 1 个通过自动体检(无 error 级发现)的 candidate */
  publishable: boolean
  /** 通过体检的 candidate id 列表 */
  readyVariantIds: string[]
  /** 当前已发布变体(若有) */
  publishedVariantId?: string
  reason: string
}

export function coverPublishGuard(variants: CoverVariant[]): CoverPublishGuard {
  const published = variants.find((variant) => variant.status === 'published')
  const candidates = variants.filter((variant) => variant.status === 'candidate')
  const ready = candidates.filter((variant) => lintCoverVariant(variant).every((finding) => finding.level !== 'error'))
  const base: CoverPublishGuard = {
    publishable: ready.length > 0,
    readyVariantIds: ready.map((variant) => variant.id),
    ...(published ? { publishedVariantId: published.id } : {}),
    reason: '',
  }
  if (variants.length === 0) return { ...base, reason: '还没有封面变体——先创建 2-3 个概念级不同的候选' }
  if (candidates.length === 0) return { ...base, reason: '没有 candidate 状态的变体——先把走完人工清单的草稿升为候选' }
  if (ready.length === 0) return { ...base, reason: `有 ${candidates.length} 个候选，但都存在 error 级体检问题，修完再发布` }
  return { ...base, reason: `${ready.length} 个候选通过自动体检，可设为发布` }
}
