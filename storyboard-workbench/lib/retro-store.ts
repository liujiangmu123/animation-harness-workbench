import { randomUUID } from 'node:crypto'
import { z } from 'zod'
import { AppError } from '@/lib/errors'
import { atomicWriteJson, getProject, getProjectDir, readJson } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'

export const RetroPlatformSchema = z.enum(['douyin', 'bilibili', 'wechat', 'xiaohongshu', 'other'])

export const RetroMetricsSchema = z.object({
  views: z.number().nonnegative().optional(),
  completionRate: z.number().min(0).max(100).optional(),
  fiveSecRetention: z.number().min(0).max(100).optional(),
  twoSecBounce: z.number().min(0).max(100).optional(),
  avgWatchSec: z.number().nonnegative().optional(),
  avgWatchRatio: z.number().min(0).max(100).optional(),
  likes: z.number().nonnegative().optional(),
  comments: z.number().nonnegative().optional(),
  shares: z.number().nonnegative().optional(),
  saves: z.number().nonnegative().optional(),
})

/** 留存曲线采样点：视频进度百分比 → 该处仍在观看的观众百分比（开播=100） */
export const RetentionSampleSchema = z.object({
  atPercent: z.number().min(0).max(100),
  value: z.number().min(0).max(100),
})

export const RetroKeyMomentKindSchema = z.enum(['dip', 'spike', 'rewatch'])

/** 平台曲线上肉眼可见的异常点标注：dip=流失点，spike=兴趣峰，rewatch=重看峰 */
export const RetroKeyMomentSchema = z.object({
  atPercent: z.number().min(0).max(100),
  kind: RetroKeyMomentKindSchema,
  note: z.string().default(''),
})

export const RetroEntrySchema = z.object({
  id: z.string().min(1),
  platform: RetroPlatformSchema,
  publishedAt: z.iso.date().or(z.iso.datetime()),
  url: z.string().default(''),
  metrics: RetroMetricsSchema.default({}),
  /** 留存曲线手动回填采样点（推荐 5-12 个），空数组=未回填，曲线诊断整体跳过 */
  retention: z.array(RetentionSampleSchema).default([]),
  keyMoments: z.array(RetroKeyMomentSchema).default([]),
  /** 本次发布使用的封面版本 id（封面库由封面模块维护，这里只存关联，不做存在性强校验） */
  coverVariantId: z.string().optional(),
  /** 本次发布实际使用的标题（封面/标题 A/B 复盘用） */
  titleUsed: z.string().default(''),
  /** 曝光/展现量（封面 CTR 分母；平台无此口径时留空） */
  impressions: z.number().nonnegative().optional(),
  notes: z.string().default(''),
  createdAt: z.iso.datetime(),
})

export const RetroEntryInputSchema = RetroEntrySchema.omit({ id: true, createdAt: true })

export type RetroPlatform = z.infer<typeof RetroPlatformSchema>
export type RetroMetrics = z.infer<typeof RetroMetricsSchema>
export type RetentionSample = z.infer<typeof RetentionSampleSchema>
export type RetroKeyMomentKind = z.infer<typeof RetroKeyMomentKindSchema>
export type RetroKeyMoment = z.infer<typeof RetroKeyMomentSchema>
export type RetroEntry = z.infer<typeof RetroEntrySchema>
export type RetroEntryInput = z.infer<typeof RetroEntryInputSchema>

function getRetroFile(projectId: string) {
  return resolveInside(getProjectDir(projectId), 'retro.json')
}

export async function listRetroEntries(projectId: string): Promise<RetroEntry[]> {
  await getProject(projectId)
  let raw: unknown
  try {
    raw = await readJson(getRetroFile(projectId))
  } catch {
    return []
  }
  if (!Array.isArray(raw)) return []
  const entries: RetroEntry[] = []
  for (const item of raw) {
    const parsed = RetroEntrySchema.safeParse(item)
    if (parsed.success) entries.push(parsed.data)
  }
  return entries.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export async function addRetroEntry(projectId: string, rawInput: unknown): Promise<RetroEntry> {
  await getProject(projectId)
  const parsed = RetroEntryInputSchema.safeParse(rawInput)
  if (!parsed.success) {
    const first = parsed.error.issues[0]
    const where = first ? first.path.map((segment) => String(segment)).join('.') : ''
    throw new AppError(
      'INVALID_RETRO_INPUT',
      where ? `发布记录数据不合法（${where}）` : '发布记录数据不合法',
      400,
      false,
      parsed.error.issues,
    )
  }
  const entry: RetroEntry = {
    ...parsed.data,
    id: `retro_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
    createdAt: new Date().toISOString(),
  }
  const entries = await listRetroEntries(projectId)
  await atomicWriteJson(getRetroFile(projectId), [...entries, entry])
  return entry
}

export async function deleteRetroEntry(projectId: string, entryId: string): Promise<void> {
  await getProject(projectId)
  const entries = await listRetroEntries(projectId)
  const remaining = entries.filter((entry) => entry.id !== entryId)
  if (remaining.length === entries.length) {
    throw new AppError('RETRO_NOT_FOUND', '发布记录不存在或已删除', 404)
  }
  await atomicWriteJson(getRetroFile(projectId), remaining)
}
