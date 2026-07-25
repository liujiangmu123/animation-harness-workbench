/**
 * 全局音效资产库（跨项目复用）：.storyboard-data/sfx-library/ 下存音频文件 + index.json。
 * tag 体系对齐 sfx-map 的事件类型枚举（SfxCue['type']），供音效提示单联动给出库内候选。
 */
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { z } from 'zod'
import type { SfxCue } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { SFX_TYPE_SEARCH_KEYWORDS } from '@/lib/library/sfx-map'
import { resolveInside } from '@/lib/path-safety'
import { DATA_ROOT, atomicWriteJson } from '@/lib/project-store'

export type SfxEventType = SfxCue['type']

/** 事件类型枚举的运行时值（zod 校验与前端下拉都要用）；顺序与 sfx-map 类型表一致 */
export const SFX_EVENT_TYPES = [
  'whoosh', 'pop', 'tick', 'impact', 'riser', 'ding', 'rumble', 'shimmer', 'custom',
] as const satisfies readonly SfxEventType[]

// 编译期对齐检查：contracts 枚举若新增值而此表未跟上，这里会直接报错
type AssertNever<T extends never> = T
type _SfxEventTypesCoverEnum = AssertNever<Exclude<SfxEventType, (typeof SFX_EVENT_TYPES)[number]>>

/** 音频 MIME 白名单：与 lib/asset-store.ts 的音频口径一致（该文件未导出常量，此处复制） */
export const SFX_ALLOWED_MIME = new Set([
  'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/aac', 'audio/webm', 'audio/ogg', 'audio/flac',
])

const MAX_SFX_BYTES = 50 * 1024 * 1024

/** 扩展名推断：与 asset-store.extensionFor 的音频分支同口径 */
function audioExtensionFor(mimeType: string, originalName: string): string {
  const fromName = path.extname(originalName).toLowerCase().replace(/[^.a-z0-9]/g, '')
  if (fromName) return fromName
  return mimeType === 'audio/wav' || mimeType === 'audio/x-wav' ? '.wav'
    : mimeType === 'audio/ogg' ? '.ogg'
    : mimeType === 'audio/webm' ? '.weba'
    : mimeType === 'audio/flac' ? '.flac'
    : mimeType === 'audio/aac' || mimeType === 'audio/mp4' ? '.m4a'
    : '.mp3'
}

const SfxLibraryEntrySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  tags: z.array(z.enum(SFX_EVENT_TYPES)).default([]),
  durationMs: z.number().positive().optional(),
  sizeBytes: z.number().int().nonnegative(),
  mimeType: z.string().min(1),
  /** 库目录内的实际存储文件名（id + 扩展名） */
  fileName: z.string().min(1),
  createdAt: z.string().min(1),
  /**
   * 授权记录（可选，向后兼容旧索引）：入库时记下授权名称，需署名的授权（CC-BY 等）
   * 把署名要求一并写进来（如 "CC-BY 4.0（署名：Kevin MacLeod / incompetech.com）"）
   */
  license: z.string().min(1).optional(),
  /** 素材来源页 URL（授权追溯用；批量导入时也可以是来源站主页） */
  sourceUrl: z.string().min(1).optional(),
})

export type SfxLibraryEntry = z.infer<typeof SfxLibraryEntrySchema>

const SfxIndexSchema = z.object({ version: z.literal('1.0'), entries: z.array(SfxLibraryEntrySchema) })

export const SFX_LIBRARY_ROOT = path.join(DATA_ROOT, 'sfx-library')
export const SFX_INDEX_FILE = path.join(SFX_LIBRARY_ROOT, 'index.json')

async function readIndex(): Promise<SfxLibraryEntry[]> {
  try {
    return SfxIndexSchema.parse(JSON.parse(await readFile(SFX_INDEX_FILE, 'utf8'))).entries
  } catch {
    return []
  }
}

/** 写索引走 temp+rename 原子写（atomicWriteJson），中途崩溃不会留下半截 index.json */
async function writeIndex(entries: SfxLibraryEntry[]) {
  await mkdir(SFX_LIBRARY_ROOT, { recursive: true })
  await atomicWriteJson(SFX_INDEX_FILE, { version: '1.0', entries })
}

// 索引变更是「读-改-写」三步：多文件并发上传时靠进程内串行锁防止互相覆盖
let indexMutations: Promise<unknown> = Promise.resolve()
function withIndexLock<T>(mutate: () => Promise<T>): Promise<T> {
  const run = indexMutations.then(mutate, mutate)
  indexMutations = run.then(() => undefined, () => undefined)
  return run
}

/** 列出全部音效，新的在前 */
export async function listSfx(): Promise<SfxLibraryEntry[]> {
  return (await readIndex()).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function addSfx(input: {
  buffer: Buffer
  mimeType: string
  name: string
  tags?: SfxEventType[]
  /** 音频时长（毫秒）：由上传端探测（浏览器 metadata 或 ffprobe），探测不到则缺省 */
  durationMs?: number
  /** 授权名称（含署名要求），如 "Pixabay Content License" / "CC0" / "CC-BY 4.0（署名：xxx）" */
  license?: string
  /** 素材来源页 URL（授权追溯用） */
  sourceUrl?: string
}): Promise<SfxLibraryEntry> {
  if (!SFX_ALLOWED_MIME.has(input.mimeType)) throw new AppError('UNSUPPORTED_MEDIA', '音效库仅支持常见音频格式', 415)
  if (input.buffer.byteLength === 0) throw new AppError('EMPTY_FILE', '音频文件为空', 400)
  if (input.buffer.byteLength > MAX_SFX_BYTES) throw new AppError('FILE_TOO_LARGE', '单个音效不能超过 50MB', 413)
  const id = `sfx_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const fileName = `${id}${audioExtensionFor(input.mimeType, input.name)}`
  const entry = SfxLibraryEntrySchema.parse({
    id,
    name: input.name.trim() || fileName,
    tags: [...new Set(input.tags ?? [])],
    ...(input.durationMs && input.durationMs > 0 ? { durationMs: Math.round(input.durationMs) } : {}),
    sizeBytes: input.buffer.byteLength,
    mimeType: input.mimeType,
    fileName,
    createdAt: new Date().toISOString(),
    ...(input.license?.trim() ? { license: input.license.trim() } : {}),
    ...(input.sourceUrl?.trim() ? { sourceUrl: input.sourceUrl.trim() } : {}),
  })
  return withIndexLock(async () => {
    await mkdir(SFX_LIBRARY_ROOT, { recursive: true })
    await writeFile(resolveInside(SFX_LIBRARY_ROOT, fileName), input.buffer)
    await writeIndex([...(await readIndex()), entry])
    return entry
  })
}

export async function updateSfxTags(sfxId: string, tags: SfxEventType[]): Promise<SfxLibraryEntry> {
  return withIndexLock(async () => {
    const entries = await readIndex()
    const index = entries.findIndex((entry) => entry.id === sfxId)
    if (index === -1) throw new AppError('SFX_NOT_FOUND', '音效不存在', 404)
    const updated = SfxLibraryEntrySchema.parse({ ...entries[index], tags: [...new Set(tags)] })
    entries[index] = updated
    await writeIndex(entries)
    return updated
  })
}

export async function removeSfx(sfxId: string): Promise<void> {
  await withIndexLock(async () => {
    const entries = await readIndex()
    const entry = entries.find((item) => item.id === sfxId)
    if (!entry) throw new AppError('SFX_NOT_FOUND', '音效不存在', 404)
    await rm(resolveInside(SFX_LIBRARY_ROOT, entry.fileName), { force: true })
    await writeIndex(entries.filter((item) => item.id !== sfxId))
  })
}

/** 供 API 流式返回音频（<audio> 试听）：索引里没有记 404，文件丢失也记 404 */
export async function readSfxAudio(sfxId: string) {
  const entry = (await readIndex()).find((item) => item.id === sfxId)
  if (!entry) throw new AppError('SFX_NOT_FOUND', '音效不存在', 404)
  const absolutePath = resolveInside(SFX_LIBRARY_ROOT, entry.fileName)
  try {
    return { entry, buffer: await readFile(absolutePath), stats: await stat(absolutePath) }
  } catch {
    throw new AppError('SFX_FILE_MISSING', '音效文件缺失或不可读', 404)
  }
}

/** 事件类型 → 名字兜底关键词：类型名本身 + sfx-map 检索词表拆词（≥2 字符，中英皆留） */
function keywordTokensOf(eventType: SfxEventType): string[] {
  const tokens = SFX_TYPE_SEARCH_KEYWORDS[eventType]
    .toLowerCase()
    .split(/[\s/（）()、；;，,]+/)
    .filter((token) => token.length >= 2)
  return [...new Set([eventType, ...tokens])]
}

/**
 * 按事件类型找库内候选：tag 精确匹配优先，名字关键词兜底（未打标的素材也能被检索到）。
 * 返回顺序：tag 命中（新的在前）→ 名字命中（新的在前）。
 */
export async function findSfxByEventType(eventType: SfxEventType): Promise<SfxLibraryEntry[]> {
  const entries = await listSfx()
  const tagged = entries.filter((entry) => entry.tags.includes(eventType))
  const taggedIds = new Set(tagged.map((entry) => entry.id))
  const tokens = keywordTokensOf(eventType)
  const byName = entries.filter(
    (entry) => !taggedIds.has(entry.id) && tokens.some((token) => entry.name.toLowerCase().includes(token)),
  )
  return [...tagged, ...byName]
}
