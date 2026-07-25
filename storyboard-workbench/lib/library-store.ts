import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename } from 'node:fs/promises'
import path from 'node:path'
import { z } from 'zod'
import {
  MotionPresetSchema,
  StylePresetSchema,
  type MotionPreset,
  type StylePreset,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { BUILTIN_MOTION_PRESETS, CUSTOM_MOTION_PRESETS } from '@/lib/library/motion-seeds'
import { BUILTIN_STYLES } from '@/lib/library/style-seeds'
import { MOTION_CONSTITUTION } from '@/lib/library/motion-constitution'
import { svgKitOf } from '@/lib/svg-style-kit'
import {
  DATA_ROOT,
  atomicWriteJson,
  readDesign,
  readMotion,
  writeDesign,
  writeMotion,
  writeStyleMeta,
} from '@/lib/project-store'

// 内置条目常驻代码（真相源随版本升级），用户自建条目落在数据目录。
export const LIBRARY_ROOT = path.join(DATA_ROOT, 'library')
const CUSTOM_STYLES_FILE = path.join(LIBRARY_ROOT, 'custom-styles.json')
const CUSTOM_MOTION_FILE = path.join(LIBRARY_ROOT, 'custom-motion-presets.json')

const CustomStylesSchema = z.object({ version: z.literal('1.0'), styles: z.array(StylePresetSchema) })
const CustomMotionSchema = z.object({ version: z.literal('1.0'), presets: z.array(MotionPresetSchema) })

/**
 * 自建库文件的防覆灭读取（盲点扫描 E 的 R5）：
 * - 文件不存在 → 正常空库；
 * - 文件在但解析失败 = 损坏（半写/手编出错）→ 先把原件改名隔离为 .corrupt-<ts> 再回退空，
 *   否则下一次新增会以「空库+新条目」写回，把用户尚可手工抢救的数据永久覆灭。
 */
async function readCustomCollection<T>(file: string, parse: (raw: string) => T[]): Promise<T[]> {
  let raw: string
  try {
    raw = await readFile(file, 'utf8')
  } catch {
    return []
  }
  try {
    return parse(raw)
  } catch {
    try {
      await rename(file, `${file}.corrupt-${Date.now()}`)
    } catch {
      // 隔离失败（文件被占用等）：保持只读回退；不再额外破坏
    }
    return []
  }
}

async function readCustomStyles(): Promise<StylePreset[]> {
  return readCustomCollection(CUSTOM_STYLES_FILE, (raw) => {
    const parsed = CustomStylesSchema.parse(JSON.parse(raw))
    return parsed.styles.map((style) => ({ ...style, builtIn: false }))
  })
}

async function writeCustomStyles(styles: StylePreset[]) {
  await mkdir(LIBRARY_ROOT, { recursive: true })
  await atomicWriteJson(CUSTOM_STYLES_FILE, { version: '1.0', styles })
}

async function readCustomMotionPresets(): Promise<MotionPreset[]> {
  return readCustomCollection(CUSTOM_MOTION_FILE, (raw) => {
    const parsed = CustomMotionSchema.parse(JSON.parse(raw))
    return parsed.presets.map((preset) => ({ ...preset, builtIn: false }))
  })
}

async function writeCustomMotionPresets(presets: MotionPreset[]) {
  await mkdir(LIBRARY_ROOT, { recursive: true })
  await atomicWriteJson(CUSTOM_MOTION_FILE, { version: '1.0', presets })
}

/** bannedWords 会被逐词编译成剔除正则：空白词会误删空格，这里统一 trim 去空 */
function normalizeStyle(style: StylePreset): StylePreset {
  if (!style.promptKit) return style
  const bannedWords = style.promptKit.bannedWords.map((word) => word.trim()).filter(Boolean)
  return { ...style, promptKit: { ...style.promptKit, bannedWords } }
}

export async function listStyles(): Promise<StylePreset[]> {
  const builtIns = BUILTIN_STYLES.map((style) => normalizeStyle({ ...style, builtIn: true }))
  return [...builtIns, ...(await readCustomStyles()).map(normalizeStyle)]
}

export async function getStyle(styleId: string): Promise<StylePreset> {
  const style = (await listStyles()).find((item) => item.id === styleId)
  if (!style) throw new AppError('STYLE_NOT_FOUND', '风格预设不存在', 404)
  return style
}

export async function addCustomStyle(input: unknown): Promise<StylePreset> {
  const parsed = StylePresetSchema.omit({ id: true, builtIn: true }).parse(input)
  const style: StylePreset = {
    ...parsed,
    id: `style_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
    builtIn: false,
  }
  const existing = await readCustomStyles()
  await writeCustomStyles([style, ...existing])
  return style
}

export async function deleteCustomStyle(styleId: string) {
  if (BUILTIN_STYLES.some((style) => style.id === styleId)) {
    throw new AppError('STYLE_BUILTIN', '内置风格不能删除', 409)
  }
  const existing = await readCustomStyles()
  if (!existing.some((style) => style.id === styleId)) {
    throw new AppError('STYLE_NOT_FOUND', '风格预设不存在', 404)
  }
  await writeCustomStyles(existing.filter((style) => style.id !== styleId))
}

export async function listMotionPresets(): Promise<MotionPreset[]> {
  const builtIns = BUILTIN_MOTION_PRESETS.map((preset) => ({ ...preset, builtIn: true }))
  // cus- 代码包（motion-extract skill 的写入目标）也要出现在 API/UI，否则用户照文档入库成功却在界面找不到
  const codeCustoms = CUSTOM_MOTION_PRESETS.map((preset) => ({ ...preset, builtIn: false }))
  return [...builtIns, ...codeCustoms, ...(await readCustomMotionPresets())]
}

export async function getMotionPreset(presetId: string): Promise<MotionPreset> {
  const preset = (await listMotionPresets()).find((item) => item.id === presetId)
  if (!preset) throw new AppError('MOTION_PRESET_NOT_FOUND', '运动预设不存在', 404)
  return preset
}

export async function addCustomMotionPreset(input: unknown): Promise<MotionPreset> {
  const parsed = MotionPresetSchema.omit({ id: true, builtIn: true }).parse(input)
  const preset: MotionPreset = {
    ...parsed,
    id: `motion_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
    builtIn: false,
  }
  const existing = await readCustomMotionPresets()
  await writeCustomMotionPresets([preset, ...existing])
  return preset
}

export async function deleteCustomMotionPreset(presetId: string) {
  if (BUILTIN_MOTION_PRESETS.some((preset) => preset.id === presetId)) {
    throw new AppError('MOTION_PRESET_BUILTIN', '内置运动预设不能删除', 409)
  }
  if (CUSTOM_MOTION_PRESETS.some((preset) => preset.id === presetId)) {
    throw new AppError(
      'MOTION_PRESET_CODE_PACK',
      'cus- 代码包预设不能通过 API 删除，请编辑 lib/library/motion/custom-moves.ts',
      409,
    )
  }
  const existing = await readCustomMotionPresets()
  if (!existing.some((preset) => preset.id === presetId)) {
    throw new AppError('MOTION_PRESET_NOT_FOUND', '运动预设不存在', 404)
  }
  await writeCustomMotionPresets(existing.filter((preset) => preset.id !== presetId))
}

export function getMotionConstitution(): string {
  return MOTION_CONSTITUTION
}

const PROJECT_SUPPLEMENT_HEADER = '## 项目补充'
const STYLE_MOTION_HEADER = '## 风格运动倾向'

function extractSection(markdown: string, header: string): string {
  const start = markdown.indexOf(header)
  if (start === -1) return ''
  const rest = markdown.slice(start + header.length)
  const next = rest.search(/\n## /)
  const body = next === -1 ? rest : rest.slice(0, next)
  return body.trim()
}

function removeSection(markdown: string, header: string): string {
  const start = markdown.indexOf(header)
  if (start === -1) return markdown
  const rest = markdown.slice(start + header.length)
  const next = rest.search(/\n## /)
  const tail = next === -1 ? '' : rest.slice(next + 1)
  return `${markdown.slice(0, start)}${tail}`.trimEnd()
}

function renderStyleMotionSection(style: StylePreset): string {
  const md = style.motionDefaults
  const lines = [
    `- 风格：${style.name}（${style.id}）`,
    `- 能量档位：${md.energy}`,
    md.easePersona ? `- 缓动人格：${md.easePersona}` : '',
    md.entranceStyle ? `- 入场倾向：${md.entranceStyle}` : '',
    md.transitionStyle ? `- 转场倾向：${md.transitionStyle}` : '',
    md.notes ? `- 备注：${md.notes}` : '',
  ].filter(Boolean)
  return `${STYLE_MOTION_HEADER}\n\n${lines.join('\n')}\n`
}

/**
 * DESIGN.md 托管区块白名单：换风格整体重写文档时必须原样存活。
 * - 文首组（series）：系列快照由 series-store 的 upsertManagedBlock 注入文档最前，
 *   回填时同样置于风格正文之前，保住「系列规范先于本集内容」的语义；
 * - 文末组（characters / elements）：角色库与旧版元素表，回填在「## 项目补充」之后。
 * MOTION.md 的 series-motion 区块不在此列——applyStyleToProject 对 MOTION.md 只做
 * 「删旧风格段 + 文末追加」，不整体重写，区块天然存活（仅检测上报，见下）。
 */
const LEADING_BLOCK_NAMES = ['series'] as const
const TRAILING_BLOCK_NAMES = ['characters', 'elements'] as const

const SERIES_MOTION_START_MARK = '<!-- series-motion:start -->'

interface ManagedBlockExtraction {
  /** 去掉托管区块后的剩余文本（用于安全提取「## 项目补充」，避免区块被重复带入） */
  remainder: string
  /** 回填到文首的区块文本（含 start/end 标记本身，series-store 注入语义要求置顶） */
  leading: string[]
  /** 回填到文末的区块文本（含 start/end 标记本身），按 characters → elements 顺序 */
  trailing: string[]
  /** 实际找到的区块名，回传给前端做「已保留」提示 */
  names: string[]
}

function extractManagedBlocks(markdown: string): ManagedBlockExtraction {
  const leading: string[] = []
  const trailing: string[] = []
  const names: string[] = []
  let remainder = markdown
  const take = (name: string, bucket: string[]) => {
    const pattern = new RegExp(`<!--\\s*${name}:start\\s*-->[\\s\\S]*?<!--\\s*${name}:end\\s*-->`, 'g')
    const matches = remainder.match(pattern)
    if (!matches || matches.length === 0) return
    bucket.push(...matches.map((block) => block.trim()))
    names.push(name)
    remainder = remainder.replace(pattern, '\n')
  }
  for (const name of LEADING_BLOCK_NAMES) take(name, leading)
  for (const name of TRAILING_BLOCK_NAMES) take(name, trailing)
  return { remainder, leading, trailing, names }
}

export interface ApplyStyleResult {
  style: StylePreset
  /** 本次换风格时被原样保留的托管区块名（如 ['series', 'characters', 'series-motion']） */
  preservedBlocks: string[]
}

/**
 * 把风格预设应用到项目：
 * - DESIGN.md 整体替换为风格预设内容（series 托管区块回填文首，「## 项目补充」段与
 *   characters/elements 托管区块回填风格正文之后）
 * - MOTION.md 注入/替换「## 风格运动倾向」段（series-motion 区块在文首，天然存活，仅检测上报）
 * - style.json 写入机读风格快照（渲染器与外部代理使用）
 */
export async function applyStyleToProject(projectId: string, styleId: string): Promise<ApplyStyleResult> {
  const style = await getStyle(styleId)

  let previousDesign = ''
  try {
    previousDesign = await readDesign(projectId)
  } catch {
    previousDesign = ''
  }
  const { remainder, leading, trailing, names } = extractManagedBlocks(previousDesign)
  const supplement = extractSection(remainder, PROJECT_SUPPLEMENT_HEADER)
  const parts = [...leading, style.design.trimEnd()]
  if (supplement) parts.push(`${PROJECT_SUPPLEMENT_HEADER}\n\n${supplement}`)
  parts.push(...trailing)
  await writeDesign(projectId, `${parts.join('\n\n')}\n`)

  const motion = removeSection(await readMotion(projectId), STYLE_MOTION_HEADER)
  await writeMotion(projectId, `${motion.trimEnd()}\n\n${renderStyleMotionSection(style)}`)
  // series-motion 不做摘取-回填：MOTION.md 未被整体重写，区块原位存活，这里只检测上报
  if (motion.includes(SERIES_MOTION_START_MARK)) names.push('series-motion')

  await writeStyleMeta(projectId, {
    version: '1.0',
    styleId: style.id,
    name: style.name,
    palette: style.palette,
    fonts: style.fonts,
    mood: style.mood,
    motionDefaults: style.motionDefaults,
    mediumClaim: style.mediumClaim,
    ...(style.promptKit ? { promptKit: style.promptKit } : {}),
    // SVG 风格套件（沉淀层）：预设显式携带优先，缺失时现场编译——349 个存量风格无需重提即可走 svg-gen 链路
    svgKit: svgKitOf(style),
    ...(style.rendering ? { rendering: style.rendering } : {}),
    // V3 拼装原料必须随快照直通（盲点扫描 A 的 P0-1：漏搬则 buildImagePrompt 的 V3 槽位在生产路径永不触发）
    ...(style.surface ? { surface: style.surface } : {}),
    ...(style.referenceAnchors.length > 0 ? { referenceAnchors: style.referenceAnchors } : {}),
    ...(style.lightingScript ? { lightingScript: style.lightingScript } : {}),
    ...(style.negativeDiscipline.length > 0 ? { negativeDiscipline: style.negativeDiscipline } : {}),
  })
  return { style, preservedBlocks: names }
}
