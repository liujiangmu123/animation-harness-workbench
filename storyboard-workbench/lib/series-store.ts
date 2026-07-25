import { randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { z } from 'zod'
import {
  ProjectCharacterSchema,
  listCharacters,
  upsertCharacter,
  type ProjectCharacter,
} from '@/lib/character-store'
import {
  EMPTY_SHOT_MOTION,
  GenerationMethodSchema,
  MediaTypeSchema,
  RollTypeSchema,
  ShotMotionSchema,
  type Project,
  type Shot,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { applyStyleToProject } from '@/lib/library-store'
import {
  DATA_ROOT,
  atomicWriteJson,
  getProject,
  readDesign,
  readJson,
  readMotion,
  readStyleMeta,
  updateProject,
  writeDesign,
  writeMotion,
} from '@/lib/project-store'
import { resolveInside, safeId } from '@/lib/path-safety'

// 系列 = 跨集资产的家:.storyboard-data/series/<seriesId>/ 下存 series.json 主文件,
// 以及从母本项目快照来的 DESIGN.md / MOTION.md / characters.json。
// 继承全部走「快照式拷贝」,不做活引用:系列后续变化不自动穿透既有项目,需显式重新应用。
export const SERIES_ROOT = path.join(DATA_ROOT, 'series')

// ---------------- Schema ----------------

export const SeriesEpisodeSchema = z.object({
  projectId: z.string().min(1),
  episodeNo: z.number().int().positive(),
  title: z.string().default(''),
  addedAt: z.string(),
})

/**
 * 系列镜头模板 = Shot 的可复用子集(MOGRT 护栏理念:锁 motion 与版式参数,暴露台词槽)。
 * 实例态字段(assetVersions/taskStatus/reviewStatus/narration/beats/science 等)一律不入模板;
 * scriptText/visualPrompt/notes 支持 {series}/{episode} 占位符,实例化时替换为系列名/EPn。
 */
export const SeriesShotTemplateSchema = z.object({
  rollType: RollTypeSchema,
  mediaType: MediaTypeSchema,
  durationSec: z.number().min(0.5).max(600),
  scriptText: z.string().default(''),
  visualPrompt: z.string().default(''),
  generationMethod: GenerationMethodSchema,
  notes: z.string().default(''),
  motion: ShotMotionSchema.default(EMPTY_SHOT_MOTION),
})

/** 包装件模板:opener 品牌片头(应用时插 shots 头部)、ender 片尾卡(追加尾部) */
export const SeriesTemplatesSchema = z.object({
  opener: z.array(SeriesShotTemplateSchema).optional(),
  ender: z.array(SeriesShotTemplateSchema).optional(),
})

export const SeriesSchema = z.object({
  version: z.literal('1.0'),
  id: z.string().min(1),
  title: z.string().trim().min(1).max(60),
  tagline: z.string().default(''),
  styleId: z.string().default(''),
  namingPattern: z.string().default('EP{n} {title}'),
  episodes: z.array(SeriesEpisodeSchema).default([]),
  templates: SeriesTemplatesSchema.optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const SeriesCreateInputSchema = z.object({
  title: z.string().trim().min(1).max(60),
  tagline: z.string().trim().max(200).default(''),
})

export const SeriesRenameInputSchema = z.object({
  title: z.string().trim().min(1).max(60),
  tagline: z.string().trim().max(200).optional(),
})

export type Series = z.infer<typeof SeriesSchema>
export type SeriesEpisode = z.infer<typeof SeriesEpisodeSchema>
export type SeriesCreateInput = z.infer<typeof SeriesCreateInputSchema>
export type SeriesShotTemplate = z.infer<typeof SeriesShotTemplateSchema>
export type SeriesTemplates = z.infer<typeof SeriesTemplatesSchema>

export type ApplySeriesOptions = {
  /** true 时把系列 opener/ender 模板实例化插入项目 shots 首尾(默认 false,行为与旧签名一致) */
  insertTemplates?: boolean
}

export type ApplySeriesSummary = {
  /** 本次应用生效的注入项:'style' | 'design' | 'motion' | 'templates' */
  injected: string[]
  /** 实际合并进项目角色库的角色数(同名跳过不计) */
  charactersAdded: number
  /** 项目在系列中的集号(重复应用保持原集号) */
  episodeNo: number
  /** 本次实际插入的模板镜头数(opener+ender;未开启或幂等跳过时为 0) */
  templateShotsInserted: number
}

// ---------------- 托管区块(照 character-store 的实现模式) ----------------

export const SERIES_DESIGN_START = '<!-- series:start -->'
export const SERIES_DESIGN_END = '<!-- series:end -->'
export const SERIES_MOTION_START = '<!-- series-motion:start -->'
export const SERIES_MOTION_END = '<!-- series-motion:end -->'

/** 纯文本变换:已有区块原位整块替换(幂等),否则注入文首,标记外内容原样保留。 */
export function upsertManagedBlock(document: string, block: string, startMark: string, endMark: string): string {
  const start = document.indexOf(startMark)
  if (start !== -1) {
    const endIndex = document.indexOf(endMark)
    const blockEnd = endIndex !== -1 ? endIndex + endMark.length : document.length
    return document.slice(0, start) + block + document.slice(blockEnd)
  }
  const rest = document.replace(/^\s+/, '')
  return rest ? `${block}\n\n${rest}` : `${block}\n`
}

/** 纯文本变换:移除一个托管区块,标记外内容保留(与 character-store 同一逻辑,快照清洗用)。 */
function removeBlock(text: string, startMark: string, endMark: string): string {
  const start = text.indexOf(startMark)
  if (start === -1) return text
  const endIndex = text.indexOf(endMark)
  const blockEnd = endIndex !== -1 ? endIndex + endMark.length : text.length
  const before = text.slice(0, start).replace(/\s+$/, '')
  const after = text.slice(blockEnd).replace(/^\s+/, '')
  if (!before) return after ? `${after}\n` : ''
  return after ? `${before}\n\n${after}` : `${before}\n`
}

/** 纯文本变换:移除一个「## 标题」小节(与 library-store 同一逻辑)。 */
function removeSection(markdown: string, header: string): string {
  const start = markdown.indexOf(header)
  if (start === -1) return markdown
  const rest = markdown.slice(start + header.length)
  const next = rest.search(/\n## /)
  const tail = next === -1 ? '' : rest.slice(next + 1)
  return `${markdown.slice(0, start)}${tail}`.trimEnd()
}

/**
 * DESIGN.md 快照清洗:角色走 characters.json 单独携带,托管区块留在快照里会在
 * 注入目标项目时产生嵌套标记(character-store 会误认第一对标记),必须剥掉;
 * 源项目自身的 series 区块同理(从系列成员再创建新系列的场景);
 * 「## 项目补充」改名为「## 母本项目补充」——快照注入目标项目后,换风格流程按
 * 「## 项目补充」提取本集补充段,母本的同名标题会让它抓错段落、破坏幂等。
 */
function sanitizeDesignSnapshot(design: string): string {
  let text = design
  text = removeBlock(text, '<!-- characters:start -->', '<!-- characters:end -->')
  text = removeBlock(text, '<!-- elements:start -->', '<!-- elements:end -->')
  text = removeBlock(text, SERIES_DESIGN_START, SERIES_DESIGN_END)
  text = text.replaceAll('## 项目补充', '## 母本项目补充')
  return text.trim()
}

/** MOTION.md 快照清洗:风格运动倾向由 styleId 携带(应用时重新生成),series 区块防嵌套剥掉。 */
function sanitizeMotionSnapshot(motion: string): string {
  let text = removeBlock(motion, SERIES_MOTION_START, SERIES_MOTION_END)
  text = removeSection(text, '## 风格运动倾向')
  return text.trim()
}

function renderSeriesBlock(startMark: string, endMark: string, heading: string, body: string): string {
  return `${startMark}\n${heading}\n\n${body.trim()}\n${endMark}`
}

// ---------------- 存储位置 ----------------

export function getSeriesDir(id: string) {
  return resolveInside(SERIES_ROOT, safeId(id))
}

function getSeriesFile(id: string) {
  return resolveInside(getSeriesDir(id), 'series.json')
}

async function ensureSeriesRoot() {
  await mkdir(SERIES_ROOT, { recursive: true })
}

async function statOrNull(target: string) {
  try {
    return await stat(target)
  } catch {
    return null
  }
}

async function readSeriesDoc(seriesId: string, fileName: 'DESIGN.md' | 'MOTION.md'): Promise<string> {
  try {
    return await readFile(resolveInside(getSeriesDir(seriesId), fileName), 'utf8')
  } catch {
    return ''
  }
}

async function readSeriesCharacters(seriesId: string): Promise<ProjectCharacter[]> {
  let raw: unknown
  try {
    raw = await readJson(resolveInside(getSeriesDir(seriesId), 'characters.json'))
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

// ---------------- CRUD ----------------

export async function listSeries(): Promise<Series[]> {
  await ensureSeriesRoot()
  const entries = await readdir(SERIES_ROOT, { withFileTypes: true })
  const list: Series[] = []
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    try {
      list.push(SeriesSchema.parse(await readJson(path.join(SERIES_ROOT, entry.name, 'series.json'))))
    } catch {
      // 坏 series.json:跳过该目录,不阻断列表
      continue
    }
  }
  return list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function getSeries(id: string): Promise<Series> {
  try {
    return SeriesSchema.parse(await readJson(getSeriesFile(id)))
  } catch (error) {
    if (error instanceof AppError) throw error
    throw new AppError('SERIES_NOT_FOUND', '系列不存在或数据已损坏', 404)
  }
}

/**
 * 从既有项目创建系列(反向入口,真实工作流是先做出第 1 集再栏目化):
 * 把项目的 DESIGN.md / MOTION.md / characters.json 快照为系列母本,
 * 读 style.json 记下 styleId,项目自动登记为 EP1。源项目文件只读不动。
 */
export async function createSeriesFromProject(projectId: string, rawInput: unknown): Promise<Series> {
  const input = SeriesCreateInputSchema.parse(rawInput)
  const project = await getProject(projectId)
  await ensureSeriesRoot()

  let design = ''
  try {
    design = sanitizeDesignSnapshot(await readDesign(projectId))
  } catch {
    design = ''
  }
  let motion = ''
  try {
    motion = sanitizeMotionSnapshot(await readMotion(projectId))
  } catch {
    motion = ''
  }
  const characters = await listCharacters(projectId)
  const styleMeta = await readStyleMeta(projectId)

  const id = `series_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const now = new Date().toISOString()
  const series = SeriesSchema.parse({
    version: '1.0',
    id,
    title: input.title,
    tagline: input.tagline,
    styleId: styleMeta?.styleId ?? '',
    namingPattern: 'EP{n} {title}',
    episodes: [{ projectId: project.id, episodeNo: 1, title: project.title, addedAt: now }],
    createdAt: now,
    updatedAt: now,
  })

  const dir = getSeriesDir(id)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'DESIGN.md'), design ? `${design}\n` : '', 'utf8')
  await writeFile(path.join(dir, 'MOTION.md'), motion ? `${motion}\n` : '', 'utf8')
  await atomicWriteJson(resolveInside(dir, 'characters.json'), characters)
  await atomicWriteJson(getSeriesFile(id), series)
  return series
}

export async function renameSeries(seriesId: string, rawInput: unknown): Promise<Series> {
  const input = SeriesRenameInputSchema.parse(rawInput)
  const current = await getSeries(seriesId)
  const updated = SeriesSchema.parse({
    ...current,
    title: input.title,
    ...(input.tagline !== undefined ? { tagline: input.tagline } : {}),
    updatedAt: new Date().toISOString(),
  })
  await atomicWriteJson(getSeriesFile(seriesId), updated)
  return updated
}

/** 删除系列:只删系列目录,已登记的项目(及其内已继承的快照内容)一概不动。 */
export async function deleteSeries(seriesId: string): Promise<void> {
  const dir = getSeriesDir(seriesId)
  if (!(await statOrNull(dir))) throw new AppError('SERIES_NOT_FOUND', '系列不存在', 404)
  await rm(dir, { recursive: true, force: true })
}

// ---------------- 镜头组模板(包装件半边:opener 片头 / ender 片尾) ----------------

/**
 * 幂等标记:实例化镜头的 notes 以此开头。apply 时项目里已存在带同槽位标记的镜头,
 * 该槽位整组跳过不再插入(防重复应用叠片头);capture 时反向剥掉,防标记随二次抓取滚雪球。
 */
export const SERIES_TEMPLATE_MARKERS = {
  opener: '[系列模板:opener]',
  ender: '[系列模板:ender]',
} as const

export const CaptureTemplatesInputSchema = z.object({
  openerShotIds: z.array(z.string().min(1)).default([]),
  enderShotIds: z.array(z.string().min(1)).default([]),
})

/** 抓取剥离:只留 Shot 的可复用子集,assetVersions/taskStatus/narration/beats/science 等实例态一概不带 */
function toShotTemplate(shot: Shot): SeriesShotTemplate {
  const stripMarkers = (text: string) =>
    text
      .replaceAll(SERIES_TEMPLATE_MARKERS.opener, '')
      .replaceAll(SERIES_TEMPLATE_MARKERS.ender, '')
      .trim()
  return SeriesShotTemplateSchema.parse({
    rollType: shot.rollType,
    mediaType: shot.mediaType,
    durationSec: shot.durationSec,
    scriptText: shot.scriptText,
    visualPrompt: shot.visualPrompt,
    generationMethod: shot.generationMethod,
    notes: stripMarkers(shot.notes),
    motion: structuredClone(shot.motion),
  })
}

/**
 * 从项目镜头抓取系列 opener/ender 模板(存进 series.json 的 templates 字段):
 * - 镜头按传入 id 数组的顺序入组(调用方决定播放次序),id 找不到抛 404;
 * - 台词/画面里的 {series}/{episode} 原样保留,应用时才替换;
 * - 传空数组 = 清空该槽位;两组全空则移除 templates 字段。源项目只读不动。
 */
export async function captureTemplatesFromProject(
  seriesId: string,
  projectId: string,
  rawInput: unknown,
): Promise<Series> {
  const input = CaptureTemplatesInputSchema.parse(rawInput)
  const series = await getSeries(seriesId)
  const project = await getProject(projectId)
  const shotById = new Map(project.shots.map((shot) => [shot.id, shot]))

  const pick = (shotIds: string[]): SeriesShotTemplate[] =>
    shotIds.map((shotId) => {
      const shot = shotById.get(shotId)
      if (!shot) throw new AppError('SHOT_NOT_FOUND', `项目中不存在镜头 ${shotId}`, 404)
      return toShotTemplate(shot)
    })

  const opener = pick(input.openerShotIds)
  const ender = pick(input.enderShotIds)
  const templates: SeriesTemplates = {
    ...(opener.length > 0 ? { opener } : {}),
    ...(ender.length > 0 ? { ender } : {}),
  }

  const updated = SeriesSchema.parse({
    ...series,
    // 两组全空 = 显式清空;undefined 值不会被 JSON 序列化,series.json 里该键消失
    templates: opener.length > 0 || ender.length > 0 ? templates : undefined,
    updatedAt: new Date().toISOString(),
  })
  await atomicWriteJson(getSeriesFile(seriesId), updated)
  return updated
}

/** 占位符替换:{series}=系列名,{episode}=EPn(台词/画面/备注同规则) */
function fillPlaceholders(text: string, seriesTitle: string, episodeNo: number): string {
  return text.replaceAll('{series}', seriesTitle).replaceAll('{episode}', `EP${episodeNo}`)
}

/** 模板实例化为普通镜头:新 id、占位符替换、notes 头部打幂等标记,实例态字段全新(下游管线零改动) */
function instantiateTemplateShot(
  template: SeriesShotTemplate,
  slot: keyof typeof SERIES_TEMPLATE_MARKERS,
  seriesTitle: string,
  episodeNo: number,
): Shot {
  const marker = SERIES_TEMPLATE_MARKERS[slot]
  const notes = fillPlaceholders(template.notes, seriesTitle, episodeNo)
  return {
    id: `shot_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
    sequence: 1, // updateProject 落盘时按最终位置统一重排
    rollType: template.rollType,
    mediaType: template.mediaType,
    durationSec: template.durationSec,
    scriptText: fillPlaceholders(template.scriptText, seriesTitle, episodeNo),
    visualPrompt: fillPlaceholders(template.visualPrompt, seriesTitle, episodeNo),
    generationMethod: template.generationMethod,
    notes: notes ? `${marker} ${notes}` : marker,
    motion: structuredClone(template.motion),
    assetVersions: [],
    taskStatus: 'idle',
    reviewStatus: 'unreviewed',
  }
}

/** opener 插头部、ender 追尾部;已带同槽位标记的项目跳过该槽位(幂等)。返回实际插入数。 */
async function insertTemplateShots(series: Series, projectId: string, episodeNo: number): Promise<number> {
  const openerTemplates = series.templates?.opener ?? []
  const enderTemplates = series.templates?.ender ?? []
  if (openerTemplates.length === 0 && enderTemplates.length === 0) return 0

  // 重新取项目:前序步骤只动 DESIGN/MOTION/style.json,但防御并行编辑下的镜头列表陈旧
  const project = await getProject(projectId)
  const hasMarker = (slot: keyof typeof SERIES_TEMPLATE_MARKERS) =>
    project.shots.some((shot) => shot.notes.includes(SERIES_TEMPLATE_MARKERS[slot]))

  const openers = hasMarker('opener')
    ? []
    : openerTemplates.map((template) => instantiateTemplateShot(template, 'opener', series.title, episodeNo))
  const enders = hasMarker('ender')
    ? []
    : enderTemplates.map((template) => instantiateTemplateShot(template, 'ender', series.title, episodeNo))
  if (openers.length === 0 && enders.length === 0) return 0

  await updateProject(projectId, { shots: [...openers, ...project.shots, ...enders] })
  return openers.length + enders.length
}

// ---------------- 继承核心 ----------------

/**
 * 把系列资产快照式应用到项目(全部拷贝,不做活引用):
 * 1. styleId 非空 → 先套用风格(applyStyleToProject 会整体重写 DESIGN.md,必须先做);
 * 2. 系列 DESIGN.md 以 <!-- series:start/end --> 托管区块注入项目 DESIGN.md 文首,已存在则整块替换(幂等);
 * 3. 系列 MOTION.md 同理注入 <!-- series-motion:start/end -->;
 * 4. 系列角色深拷贝进项目角色库,同名跳过(refAssetId 指向源项目素材,不携带);
 * 5. 项目登记进 episodes,集号 = 当前最大 +1;已登记则保持原集号不重复登记;
 * 6. options.insertTemplates 为 true 时,opener/ender 模板实例化插入 shots 首尾(带幂等标记防重复)。
 */
export async function applySeriesToProject(
  seriesId: string,
  projectId: string,
  options: ApplySeriesOptions = {},
): Promise<ApplySeriesSummary> {
  const series = await getSeries(seriesId)
  const project = await getProject(projectId)
  const injected: string[] = []

  // 1) 风格:失败(如自定义风格已删)只告警,不阻断其余继承
  if (series.styleId) {
    try {
      await applyStyleToProject(projectId, series.styleId)
      injected.push('style')
    } catch (error) {
      console.warn(`[series-store] 系列 ${seriesId} 的风格 ${series.styleId} 应用失败(继续其余继承):`, error)
    }
  }

  // 2) DESIGN.md 托管区块
  const seriesDesign = (await readSeriesDoc(seriesId, 'DESIGN.md')).trim()
  if (seriesDesign) {
    const block = renderSeriesBlock(
      SERIES_DESIGN_START,
      SERIES_DESIGN_END,
      `## 系列视觉规范(来自系列「${series.title}」快照,由系列功能整块维护,请勿手改)`,
      seriesDesign,
    )
    const current = await readDesign(projectId)
    const next = upsertManagedBlock(current, block, SERIES_DESIGN_START, SERIES_DESIGN_END)
    if (next !== current) await writeDesign(projectId, next)
    injected.push('design')
  }

  // 3) MOTION.md 托管区块
  const seriesMotion = (await readSeriesDoc(seriesId, 'MOTION.md')).trim()
  if (seriesMotion) {
    const block = renderSeriesBlock(
      SERIES_MOTION_START,
      SERIES_MOTION_END,
      `## 系列运动规范(来自系列「${series.title}」快照,由系列功能整块维护,请勿手改)`,
      seriesMotion,
    )
    const current = await readMotion(projectId)
    const next = upsertManagedBlock(current, block, SERIES_MOTION_START, SERIES_MOTION_END)
    if (next !== current) await writeMotion(projectId, next)
    injected.push('motion')
  }

  // 4) 角色合并:复用 character-store 的写入函数(自动同步角色托管区块),单个失败跳过不阻断
  let charactersAdded = 0
  const seriesCharacters = await readSeriesCharacters(seriesId)
  if (seriesCharacters.length > 0) {
    const taken = new Set((await listCharacters(projectId)).map((character) => character.name))
    for (const character of seriesCharacters) {
      if (taken.has(character.name)) continue
      try {
        await upsertCharacter(projectId, {
          name: character.name,
          role: character.role,
          aliases: character.aliases.map((alias) => alias.trim()).filter(Boolean),
          appearance: character.appearance,
          wardrobe: character.wardrobe,
          traits: character.traits.map((trait) => trait.trim()).filter(Boolean),
          alwaysInclude: character.alwaysInclude,
          notes: character.notes,
        })
        taken.add(character.name)
        charactersAdded += 1
      } catch (error) {
        console.warn(`[series-store] 系列角色「${character.name}」合并失败(跳过):`, error)
      }
    }
  }

  // 5) 集册登记
  const existing = series.episodes.find((episode) => episode.projectId === projectId)
  let episodeNo: number
  if (existing) {
    episodeNo = existing.episodeNo
  } else {
    episodeNo = series.episodes.reduce((max, episode) => Math.max(max, episode.episodeNo), 0) + 1
    const now = new Date().toISOString()
    const updated = SeriesSchema.parse({
      ...series,
      episodes: [...series.episodes, { projectId, episodeNo, title: project.title, addedAt: now }],
      updatedAt: now,
    })
    await atomicWriteJson(getSeriesFile(seriesId), updated)
  }

  // 6) 包装件:登记之后做,{episode} 占位符才能拿到最终集号
  let templateShotsInserted = 0
  if (options.insertTemplates) {
    templateShotsInserted = await insertTemplateShots(series, projectId, episodeNo)
    if (templateShotsInserted > 0) injected.push('templates')
  }

  return { injected, charactersAdded, episodeNo, templateShotsInserted }
}

/** 项目归属查询:遍历系列找 episodes 里含该项目的第一个系列。 */
export async function seriesOfProject(projectId: string): Promise<{ series: Series; episodeNo: number } | null> {
  for (const series of await listSeries()) {
    const episode = series.episodes.find((entry) => entry.projectId === projectId)
    if (episode) return { series, episodeNo: episode.episodeNo }
  }
  return null
}
