import { randomUUID } from 'node:crypto'
import { stat } from 'node:fs/promises'
import { z } from 'zod'
import type { Project } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import {
  CHARACTER_ROLES,
  CHARACTER_ROLE_LABEL,
  MAX_CHARACTER_REF_IMAGES,
  castReferenceNote,
  castToPromptLines,
  matchCastForShot,
  resolveRefAssetIds,
} from '@/lib/cast-utils'
import { atomicWriteJson, getProject, getProjectDir, readDesign, readJson, writeDesign } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'

// 纯函数在 lib/cast-utils.ts(无 fs 依赖,worker/客户端可直接 import),这里 re-export 方便服务端统一取用
export {
  CHARACTER_ROLES,
  CHARACTER_ROLE_LABEL,
  MAX_CHARACTER_REF_IMAGES,
  castReferenceNote,
  castToPromptLines,
  matchCastForShot,
  resolveRefAssetIds,
}

export const ProjectCharacterSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(40),
  role: z.enum(CHARACTER_ROLES),
  aliases: z.array(z.string()).default([]),
  appearance: z.string().max(2000).default(''),
  wardrobe: z.string().max(500).default(''),
  traits: z.array(z.string()).default([]),
  /** 旧单参考图字段:保留以兼容既有数据,读取端一律经 resolveRefAssetIds 合并视图取图 */
  refAssetId: z.string().optional(),
  /** 多角度定妆参考图(assetId 数组,渲染/写入以 MAX_CHARACTER_REF_IMAGES 封顶) */
  refAssetIds: z.array(z.string()).default([]),
  /** 参考图角度备注:assetId → "正面/侧面/全身"等 */
  refNotes: z.record(z.string(), z.string()).default({}),
  alwaysInclude: z.boolean().default(false),
  notes: z.string().default(''),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const CharacterUpsertInputSchema = z.object({
  id: z.string().min(1).optional(),
  name: z.string().trim().min(1).max(40),
  role: z.enum(CHARACTER_ROLES),
  aliases: z.array(z.string().trim().min(1)).default([]),
  appearance: z.string().max(2000).default(''),
  wardrobe: z.string().max(500).default(''),
  traits: z.array(z.string().trim().min(1)).default([]),
  refAssetId: z.string().optional(),
  refAssetIds: z.array(z.string()).default([]),
  refNotes: z.record(z.string(), z.string()).default({}),
  alwaysInclude: z.boolean().default(false),
  notes: z.string().default(''),
})

export type ProjectCharacter = z.infer<typeof ProjectCharacterSchema>
export type CharacterUpsertInput = z.infer<typeof CharacterUpsertInputSchema>

const CHARACTERS_START = '<!-- characters:start -->'
const CHARACTERS_END = '<!-- characters:end -->'
// 旧元素库遗留区块:同步时一并清除(元素库已被角色库替代)
const LEGACY_ELEMENTS_START = '<!-- elements:start -->'
const LEGACY_ELEMENTS_END = '<!-- elements:end -->'

function charactersFile(projectId: string) {
  return resolveInside(getProjectDir(projectId), 'characters.json')
}

function legacyElementsFile(projectId: string) {
  return resolveInside(getProjectDir(projectId), 'elements.json')
}

/** 旧元素库条目中 kind==='character' 的形状(只认迁移需要的字段) */
const LegacyCharacterElementSchema = z.object({
  id: z.string().min(1),
  kind: z.literal('character'),
  name: z.string().trim().min(1).max(40),
  description: z.string().max(2000).default(''),
  traits: z.array(z.string()).default([]),
  refAssetId: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

async function fileExists(file: string): Promise<boolean> {
  try {
    await stat(file)
    return true
  } catch {
    return false
  }
}

/**
 * 一次性迁移:characters.json 不存在但 elements.json 存在时,把旧元素库里的
 * character 条目转换为角色写入 characters.json(elements.json 只读不动)。
 * 返回 null 表示无可迁移来源。
 */
async function migrateFromLegacyElements(projectId: string): Promise<ProjectCharacter[] | null> {
  let raw: unknown
  try {
    raw = await readJson(legacyElementsFile(projectId))
  } catch {
    return null
  }
  if (!Array.isArray(raw)) return null
  const migrated: ProjectCharacter[] = []
  for (const entry of raw) {
    const parsed = LegacyCharacterElementSchema.safeParse(entry)
    if (!parsed.success) continue
    migrated.push(
      ProjectCharacterSchema.parse({
        id: parsed.data.id,
        name: parsed.data.name,
        role: 'figure',
        aliases: [],
        appearance: parsed.data.description,
        wardrobe: '',
        traits: parsed.data.traits,
        refAssetId: parsed.data.refAssetId,
        alwaysInclude: false,
        notes: '',
        createdAt: parsed.data.createdAt,
        updatedAt: parsed.data.updatedAt,
      }),
    )
  }
  await atomicWriteJson(charactersFile(projectId), migrated)
  return migrated
}

export async function listCharacters(projectId: string): Promise<ProjectCharacter[]> {
  await getProject(projectId)
  const file = charactersFile(projectId)
  if (!(await fileExists(file))) {
    return (await migrateFromLegacyElements(projectId)) ?? []
  }
  let raw: unknown
  try {
    raw = await readJson(file)
  } catch {
    return []
  }
  if (!Array.isArray(raw)) return []
  const characters: ProjectCharacter[] = []
  for (const entry of raw) {
    const parsed = ProjectCharacterSchema.safeParse(entry)
    if (parsed.success) characters.push(parsed.data)
  }
  return characters
}

/**
 * 参考图字段落盘归一:数组去空白/保序去重并按 MAX_CHARACTER_REF_IMAGES 裁剪;
 * refNotes 只保留合并视图(数组∪旧单值)内 assetId 的非空备注。旧字段 refAssetId 原样保留。
 */
function normalizeRefImageFields(input: CharacterUpsertInput): Pick<ProjectCharacter, 'refAssetId' | 'refAssetIds' | 'refNotes'> {
  const refAssetId = input.refAssetId || undefined
  const refAssetIds = resolveRefAssetIds({ refAssetIds: input.refAssetIds }).slice(0, MAX_CHARACTER_REF_IMAGES)
  const visible = new Set(resolveRefAssetIds({ refAssetId, refAssetIds }))
  const refNotes: Record<string, string> = {}
  for (const [assetId, note] of Object.entries(input.refNotes)) {
    const trimmed = note.trim()
    if (trimmed && visible.has(assetId)) refNotes[assetId] = trimmed
  }
  return { refAssetId, refAssetIds, refNotes }
}

export async function upsertCharacter(projectId: string, rawInput: unknown): Promise<ProjectCharacter> {
  const input = CharacterUpsertInputSchema.parse(rawInput)
  const characters = await listCharacters(projectId)
  const taken = characters.some((character) => character.name === input.name && character.id !== input.id)
  if (taken) throw new AppError('CHARACTER_NAME_TAKEN', `已存在同名角色「${input.name}」`, 409)
  const now = new Date().toISOString()
  const refFields = normalizeRefImageFields(input)
  let saved: ProjectCharacter
  if (input.id) {
    const index = characters.findIndex((character) => character.id === input.id)
    if (index === -1) throw new AppError('CHARACTER_NOT_FOUND', '角色不存在', 404)
    saved = ProjectCharacterSchema.parse({
      ...characters[index],
      name: input.name,
      role: input.role,
      aliases: input.aliases,
      appearance: input.appearance,
      wardrobe: input.wardrobe,
      traits: input.traits,
      ...refFields,
      alwaysInclude: input.alwaysInclude,
      notes: input.notes,
      updatedAt: now,
    })
    characters[index] = saved
  } else {
    saved = ProjectCharacterSchema.parse({
      id: `char_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
      name: input.name,
      role: input.role,
      aliases: input.aliases,
      appearance: input.appearance,
      wardrobe: input.wardrobe,
      traits: input.traits,
      ...refFields,
      alwaysInclude: input.alwaysInclude,
      notes: input.notes,
      createdAt: now,
      updatedAt: now,
    })
    characters.push(saved)
  }
  await atomicWriteJson(charactersFile(projectId), characters)
  await syncCharactersToDesign(projectId)
  return saved
}

export async function deleteCharacter(projectId: string, characterId: string): Promise<void> {
  const characters = await listCharacters(projectId)
  const remaining = characters.filter((character) => character.id !== characterId)
  if (remaining.length === characters.length) throw new AppError('CHARACTER_NOT_FOUND', '角色不存在', 404)
  await atomicWriteJson(charactersFile(projectId), remaining)
  await syncCharactersToDesign(projectId)
}

function findAssetRelativePath(project: Project, assetId: string): string | undefined {
  for (const shot of project.shots) {
    const asset = shot.assetVersions.find((version) => version.id === assetId)
    if (asset) return asset.relativePath
  }
  return undefined
}

function renderCharactersBlock(characters: ProjectCharacter[], project: Project): string {
  const ordered = [...characters].sort(
    (a, b) => CHARACTER_ROLES.indexOf(a.role) - CHARACTER_ROLES.indexOf(b.role),
  )
  const lines: string[] = [CHARACTERS_START, '## 角色外观锁定表(由角色库自动维护,请勿手改)', '']
  for (const character of ordered) {
    lines.push(`### ${character.name}`)
    lines.push(`- 角色定位:${CHARACTER_ROLE_LABEL[character.role]}`)
    lines.push(`- 外观锁定:${character.appearance}`)
    if (character.wardrobe) lines.push(`- 服装:${character.wardrobe}`)
    if (character.traits.length > 0) lines.push(`- 关键特征:${character.traits.join(' / ')}`)
    // 多角度定妆参考图:合并视图(数组+旧单值)按上限渲染,每条 relativePath 可带角度备注
    for (const assetId of resolveRefAssetIds(character).slice(0, MAX_CHARACTER_REF_IMAGES)) {
      const relativePath = findAssetRelativePath(project, assetId)
      if (!relativePath) continue
      const note = character.refNotes[assetId]?.trim()
      lines.push(note ? `- 参考图:${relativePath}(${note})` : `- 参考图:${relativePath}`)
    }
    lines.push('')
  }
  lines.push(CHARACTERS_END)
  return lines.join('\n')
}

/** 纯文本变换:移除一个托管区块,标记外内容原样保留(与旧元素库同一逻辑)。 */
function removeBlock(design: string, startMark: string, endMark: string): string {
  const start = design.indexOf(startMark)
  if (start === -1) return design
  const endIndex = design.indexOf(endMark)
  const blockEnd = endIndex !== -1 ? endIndex + endMark.length : design.length
  const before = design.slice(0, start).replace(/\s+$/, '')
  const after = design.slice(blockEnd).replace(/^\s+/, '')
  if (!before) return after ? `${after}\n` : ''
  return after ? `${before}\n\n${after}` : `${before}\n`
}

/**
 * 纯文本变换:替换/追加/移除 DESIGN.md 中的角色托管区块,标记外内容保持原样;
 * 同时清除旧元素库遗留的 elements 托管区块(迁移清场)。
 */
export function applyCharactersBlock(design: string, characters: ProjectCharacter[], project: Project): string {
  const cleaned = removeBlock(design, LEGACY_ELEMENTS_START, LEGACY_ELEMENTS_END)
  if (characters.length === 0) return removeBlock(cleaned, CHARACTERS_START, CHARACTERS_END)
  const block = renderCharactersBlock(characters, project)
  const start = cleaned.indexOf(CHARACTERS_START)
  const endIndex = cleaned.indexOf(CHARACTERS_END)
  const blockEnd = endIndex !== -1 ? endIndex + CHARACTERS_END.length : cleaned.length
  if (start !== -1) return cleaned.slice(0, start) + block + cleaned.slice(blockEnd)
  const trimmed = cleaned.replace(/\s+$/, '')
  return trimmed ? `${trimmed}\n\n${block}\n` : `${block}\n`
}

export async function syncCharactersToDesign(projectId: string): Promise<string> {
  const project = await getProject(projectId)
  const characters = await listCharacters(projectId)
  const design = await readDesign(projectId)
  const next = applyCharactersBlock(design, characters, project)
  if (next !== design) await writeDesign(projectId, next)
  return next
}
