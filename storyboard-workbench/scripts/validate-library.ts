/**
 * 资产库一键校验 CLI。
 *
 * 用法：
 *   npx tsx scripts/validate-library.ts            # 全库校验（风格 + 运动 + SFX + 模板）
 *   npx tsx scripts/validate-library.ts --lib styles   # 单库：styles | motion | sfx | templates
 *   pnpm validate:library                          # 等价于全库校验
 *
 * 设计：校验逻辑全部是可导入的纯函数（validateStyles / validateMotionPacks / validateSfxMap / validateTemplates），
 * 本文件的 CLI 壳只负责动态加载各库模块、组装输出与 exit code。
 * 测试见 tests/lib/validate-library.test.ts。
 *
 * 对"运行时的库"保持宽容：
 * - 并行代理可能正在写库——可选挂靠模块（如 motion/custom-moves）先探测文件存在再动态导入；
 * - barrel 在 import 时做 schema.parse，若并行写入导致 barrel 加载抛错，如实报告为该库的加载失败，
 *   不影响其他库继续校验。
 * 任何 fail 使进程以 exit 1 退出（模板库探测与 info 行不参与判定）。
 */
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { MotionPresetSchema, StylePresetSchema } from '@/lib/contracts'
import { CATEGORY_ID_PREFIX, EXTENSION_ID_PREFIXES } from '@/lib/library/motion-audit'

// ── 报告结构 ──────────────────────────────────────────────

export type CheckResult = {
  /** 检查项名称 */
  name: string
  pass: boolean
  /** 通过时为统计摘要，失败时为违规明细（超长截断） */
  detail: string
}

export type LibraryReport = {
  key: 'styles' | 'motion' | 'sfx' | 'templates'
  label: string
  /** 库的入口文件（提示读者去哪看） */
  source: string
  /** 徽章行片段，如「风格 349 条」 */
  badge: string
  checks: CheckResult[]
  /** 信息行：统计与提示，不参与 pass/fail 判定 */
  infos: string[]
}

/** 违规明细截断：最多列 max 条，其余折叠成「等 N 处」 */
export function formatOffenders(offenders: readonly string[], max = 8): string {
  if (offenders.length === 0) return ''
  const shown = offenders.slice(0, max).join('；')
  return offenders.length > max ? `${shown}；……等共 ${offenders.length} 处` : shown
}

/** 返回出现 2 次以上的值（按首次出现顺序） */
export function findDuplicates(values: readonly string[]): string[] {
  const counts = new Map<string, number>()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts.entries()].filter(([, count]) => count > 1).map(([value]) => value)
}

const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** 从未知条目里安全取字符串字段（schema 失败的条目也要能报出 id） */
function stringField(item: unknown, field: string): string {
  if (typeof item !== 'object' || item === null) return ''
  const value = (item as Record<string, unknown>)[field]
  return typeof value === 'string' ? value : ''
}

function idOf(item: unknown, index: number): string {
  return stringField(item, 'id') || `<第 ${index + 1} 条，无 id>`
}

/** zod 错误摘要：取前 2 条 issue 的 path+message */
function zodErrorSummary(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): string {
  return error.issues
    .slice(0, 2)
    .map((issue) => `${issue.path.join('.') || '(根)'}: ${issue.message}`)
    .join('，')
}

// ── 风格库校验 ────────────────────────────────────────────

/** V3 可选字段覆盖率统计口径：对象字段看是否填写，数组/字符串字段看是否非空 */
export function v3FieldCoverage(styles: readonly unknown[]): Array<{ field: string; count: number }> {
  const has = (style: Record<string, unknown>, field: string): boolean => {
    const value = style[field]
    if (value === undefined || value === null) return false
    if (Array.isArray(value)) return value.length > 0
    if (typeof value === 'string') return value.trim().length > 0
    if (field === 'firstImpression') return stringField(value, 'oneLiner').trim().length > 0
    return true
  }
  const fields = [
    'firstImpression',
    'temperature',
    'surface',
    'referenceAnchors',
    'lightingScript',
    'feelLexicon',
    'negativeDiscipline',
    'consistencyRecipe',
  ]
  return fields.map((field) => ({
    field,
    count: styles.filter((style) => typeof style === 'object' && style !== null && has(style as Record<string, unknown>, field)).length,
  }))
}

/**
 * 风格库校验：全量 schema、id 唯一 + kebab-case、中文名唯一、色板 hex 与 design 字数红线，
 * 外加 V3 字段覆盖率统计（info 行，不参与 pass/fail）。
 */
export function validateStyles(styles: readonly unknown[]): LibraryReport {
  const checks: CheckResult[] = []
  const total = styles.length

  // 1. 全量 schema 校验
  const schemaOffenders: string[] = []
  for (const [index, style] of styles.entries()) {
    const parsed = StylePresetSchema.safeParse(style)
    if (!parsed.success) schemaOffenders.push(`${idOf(style, index)}（${zodErrorSummary(parsed.error)}）`)
  }
  checks.push({
    name: 'StylePresetSchema 全量校验',
    pass: schemaOffenders.length === 0,
    detail: schemaOffenders.length === 0 ? `${total}/${total} 通过` : formatOffenders(schemaOffenders),
  })

  // 2. id 唯一
  const ids = styles.map((style, index) => idOf(style, index))
  const duplicateIds = findDuplicates(ids)
  checks.push({
    name: 'id 全局唯一',
    pass: duplicateIds.length === 0,
    detail: duplicateIds.length === 0 ? `${total} 个 id 无重复` : `重复 id：${formatOffenders(duplicateIds)}`,
  })

  // 3. id kebab-case（守门口径同 style-seeds-all.test.ts）
  const badIds = ids.filter((id) => !KEBAB_CASE.test(id))
  checks.push({
    name: 'id 命名规范（kebab-case）',
    pass: badIds.length === 0,
    detail: badIds.length === 0 ? '全部合规' : `非 kebab-case：${formatOffenders(badIds)}`,
  })

  // 4. 中文名唯一
  const duplicateNames = findDuplicates(styles.map((style) => stringField(style, 'name')).filter(Boolean))
  checks.push({
    name: '中文名唯一',
    pass: duplicateNames.length === 0,
    detail: duplicateNames.length === 0 ? '无重复' : `重复名称：${formatOffenders(duplicateNames)}`,
  })

  // 5. 质量红线：palette hex + design ≥800 字符（守门口径同 style-seeds-all.test.ts）
  const qualityOffenders: string[] = []
  for (const [index, style] of styles.entries()) {
    const id = idOf(style, index)
    const palette = (typeof style === 'object' && style !== null ? (style as Record<string, unknown>).palette : undefined) as
      | Record<string, unknown>
      | undefined
    if (typeof palette?.bg !== 'string' || !palette.bg.startsWith('#')) qualityOffenders.push(`${id}: palette.bg 非 hex`)
    if (typeof palette?.primary !== 'string' || !palette.primary.startsWith('#')) qualityOffenders.push(`${id}: palette.primary 非 hex`)
    if (stringField(style, 'design').length < 800) qualityOffenders.push(`${id}: design 文档不足 800 字符`)
  }
  checks.push({
    name: '质量红线（色板 hex / design 文档字数）',
    pass: qualityOffenders.length === 0,
    detail: qualityOffenders.length === 0 ? '全部达标' : formatOffenders(qualityOffenders),
  })

  // V3 覆盖率统计（信息行）
  const coverage = v3FieldCoverage(styles)
  const coverageLine = coverage
    .map(({ field, count }) => `${field} ${count}/${total}（${total > 0 ? Math.round((count / total) * 100) : 0}%）`)
    .join('、')

  return {
    key: 'styles',
    label: '风格库',
    source: 'lib/library/style-seeds.ts',
    badge: `风格 ${total} 条`,
    checks,
    infos: [`V3 字段覆盖率：${coverageLine}`],
  }
}

// ── 运动库校验 ────────────────────────────────────────────

export type MotionPackInput = {
  /** 导出名，如 BUILTIN_MOTION_PRESETS / SHOTCRAFT_MOTION_PRESETS */
  name: string
  presets: readonly unknown[]
}

/** 九类内置前缀集合（挂靠包 id 不得占用，避免蹭内置的前缀识别与音效映射审计豁免） */
const BUILTIN_PREFIXES = new Set(Object.values(CATEGORY_ID_PREFIX))

/**
 * 运动库校验（接收多个包合并校验）：全量 schema、跨包 id 唯一、前缀合规
 * （内置=类别前缀严格匹配，升格包前缀族 phy-/sc- 改为校验类别 ∈ 声明集合，
 * 与 motion-audit 的 EXTENSION_ID_PREFIXES 同口径；挂靠包=不得占用九类内置
 * 前缀且必须带前缀段）、durationMs 三值序、质量字段齐全（audit 六要素 + forbidden 非空）。
 */
export function validateMotionPacks(packs: readonly MotionPackInput[]): LibraryReport {
  const checks: CheckResult[] = []
  const all = packs.flatMap((pack) => pack.presets.map((preset) => ({ pack: pack.name, preset })))
  const total = all.length

  // 1. 全量 schema 校验
  const schemaOffenders: string[] = []
  const parsedPresets: Array<{ pack: string; preset: import('@/lib/contracts').MotionPreset }> = []
  for (const [index, { pack, preset }] of all.entries()) {
    const parsed = MotionPresetSchema.safeParse(preset)
    if (parsed.success) parsedPresets.push({ pack, preset: parsed.data })
    else schemaOffenders.push(`${idOf(preset, index)}（${pack}：${zodErrorSummary(parsed.error)}）`)
  }
  checks.push({
    name: 'MotionPresetSchema 全量校验',
    pass: schemaOffenders.length === 0,
    detail: schemaOffenders.length === 0 ? `${total}/${total} 通过` : formatOffenders(schemaOffenders),
  })

  // 2. 跨包 id 唯一（渲染管线按 id 映射，跨包重复会指向不确定的一个）
  const duplicateIds = findDuplicates(all.map(({ preset }, index) => idOf(preset, index)))
  checks.push({
    name: 'id 全局唯一（含挂靠包合并视角）',
    pass: duplicateIds.length === 0,
    detail: duplicateIds.length === 0 ? `${total} 个 id 无重复` : `重复 id：${formatOffenders(duplicateIds)}`,
  })

  // 3. 前缀合规
  const prefixOffenders: string[] = []
  for (const { pack, preset } of parsedPresets) {
    if (preset.builtIn) {
      // 升格包前缀族（phy-/sc-）：前缀标记来源族，改为校验类别落在声明集合内
      const extensionEntry = Object.entries(EXTENSION_ID_PREFIXES).find(([prefix]) => preset.id.startsWith(prefix))
      if (extensionEntry) {
        const [prefix, categories] = extensionEntry
        if (!categories.includes(preset.category)) {
          prefixOffenders.push(
            `${preset.id}（${pack}）: 升格包前缀「${prefix}」允许类别 ${categories.join('/')}，实际「${preset.category}」`,
          )
        }
        continue
      }
      const expected = CATEGORY_ID_PREFIX[preset.category]
      if (!preset.id.startsWith(expected)) {
        prefixOffenders.push(`${preset.id}（${pack}）: 内置预设类别 ${preset.category} 要求前缀「${expected}」`)
      }
    } else {
      const dashIndex = preset.id.indexOf('-')
      if (dashIndex <= 0) {
        prefixOffenders.push(`${preset.id}（${pack}）: 挂靠包预设 id 必须带「xxx-」前缀段`)
      } else if (BUILTIN_PREFIXES.has(preset.id.slice(0, dashIndex + 1))) {
        prefixOffenders.push(
          `${preset.id}（${pack}）: 挂靠包（builtIn=false）不得占用九类内置前缀「${preset.id.slice(0, dashIndex + 1)}」——要么改前缀，要么并入内置并补音效映射`,
        )
      }
    }
  }
  checks.push({
    name: 'id 前缀合规（内置=类别前缀 / 挂靠包=独立前缀）',
    pass: prefixOffenders.length === 0,
    detail: prefixOffenders.length === 0 ? '全部合规' : formatOffenders(prefixOffenders),
  })

  // 4. durationMs 三值序
  const durationOffenders: string[] = []
  for (const { preset } of parsedPresets) {
    const { min, max, recommended } = preset.durationMs
    if (!(min <= recommended && recommended <= max)) {
      durationOffenders.push(`${preset.id}: ${min}/${recommended}/${max} 不满足 min≤recommended≤max`)
    }
  }
  checks.push({
    name: 'durationMs 三值序（min≤recommended≤max）',
    pass: durationOffenders.length === 0,
    detail: durationOffenders.length === 0 ? '全部合规' : formatOffenders(durationOffenders),
  })

  // 5. 质量字段齐全（motion-audit 六要素口径 + forbidden 非空）
  const qualityOffenders: string[] = []
  for (const { preset } of parsedPresets) {
    const missing: string[] = []
    if (!preset.intent.trim()) missing.push('intent')
    if (!preset.promptFragment.trim()) missing.push('promptFragment')
    if (!preset.gsapHint.trim()) missing.push('gsapHint')
    if (preset.applicableTo.filter((item) => item.trim()).length === 0) missing.push('applicableTo')
    if (!preset.narrationSync.trim()) missing.push('narrationSync')
    if (preset.forbidden.length === 0) missing.push('forbidden')
    if (missing.length > 0) qualityOffenders.push(`${preset.id}: 缺 ${missing.join('/')}`)
  }
  checks.push({
    name: '质量字段齐全（intent/promptFragment/gsapHint/applicableTo/narrationSync/forbidden）',
    pass: qualityOffenders.length === 0,
    detail: qualityOffenders.length === 0 ? '全部齐全' : formatOffenders(qualityOffenders),
  })

  // 信息行：分包计数 + 类别覆盖
  const packLine = packs.map((pack) => `${pack.name} ${pack.presets.length} 条`).join(' / ')
  const categoryCounts = new Map<string, number>()
  for (const { preset } of parsedPresets) {
    categoryCounts.set(preset.category, (categoryCounts.get(preset.category) ?? 0) + 1)
  }
  const categoryLine = [...categoryCounts.entries()].map(([category, count]) => `${category} ${count}`).join('、')

  return {
    key: 'motion',
    label: '运动库',
    source: 'lib/library/motion-seeds.ts',
    badge: `运动 ${total} 条`,
    checks,
    infos: [`分包：${packLine}`, `类别分布：${categoryLine}`],
  }
}

// ── SFX 映射校验 ──────────────────────────────────────────

export type SfxMapInput = {
  /** 事件映射规则表（sfx-map.ts 的 SFX_RULES） */
  rules: ReadonlyArray<{ prefix: string; sfxType: string; energy: number; gainDb: number }>
  /** 声型 → 检索关键词（sfx-map.ts 的 SFX_TYPE_SEARCH_KEYWORDS） */
  typeKeywords: Readonly<Record<string, string>>
  /** 事件类型全集（sfx-library-store.ts 的 SFX_EVENT_TYPES，与 contracts 枚举有编译期对齐检查） */
  eventTypes: readonly string[]
  /** 全部内置运动预设 id（守门口径：每个内置预设都要有音效建议） */
  builtinPresetIds: readonly string[]
  /** 前缀匹配器（sfx-map.ts 的 matchSfxRule） */
  match: (presetId: string) => unknown
}

/**
 * SFX 映射校验：事件类型（声型）关键词全覆盖 + 含中文检索词、
 * 全部内置运动预设命中映射规则（节拍事件 → 音效建议的实质通道）、规则字段合规。
 */
export function validateSfxMap(input: SfxMapInput): LibraryReport {
  const checks: CheckResult[] = []
  const { rules, typeKeywords, eventTypes, builtinPresetIds, match } = input

  // 1. 事件类型关键词全覆盖（双向 diff：枚举里的每类都有词条，词条不引入未知类型）
  const missingTypes = eventTypes.filter((type) => !(typeKeywords[type] ?? '').trim())
  const unknownTypes = Object.keys(typeKeywords).filter((type) => !eventTypes.includes(type))
  const coveragePass = missingTypes.length === 0 && unknownTypes.length === 0
  checks.push({
    name: `事件类型（声型）关键词全覆盖（${eventTypes.length} 类）`,
    pass: coveragePass,
    detail: coveragePass
      ? `${eventTypes.length} 类声型全部有检索关键词`
      : formatOffenders([
          ...missingTypes.map((type) => `缺关键词：${type}`),
          ...unknownTypes.map((type) => `未知声型：${type}`),
        ]),
  })

  // 2. 关键词含中文（剪辑师中英混搜口径，同 seam-and-sfx.test.ts 守门）
  const noChineseTypes = eventTypes.filter((type) => !/[\u4e00-\u9fff]/.test(typeKeywords[type] ?? ''))
  checks.push({
    name: '声型关键词含中文检索词',
    pass: noChineseTypes.length === 0,
    detail: noChineseTypes.length === 0 ? '全部含中文' : `缺中文：${formatOffenders(noChineseTypes)}`,
  })

  // 3. 内置运动预设 100% 命中映射规则（音效提示单的覆盖保证）
  const unmapped = builtinPresetIds.filter((id) => !match(id))
  checks.push({
    name: `内置运动预设 100% 命中映射（${builtinPresetIds.length} 条）`,
    pass: unmapped.length === 0,
    detail: unmapped.length === 0 ? '全部命中' : `无映射规则：${formatOffenders([...unmapped])}`,
  })

  // 4. 映射规则字段合规：prefix 非空且唯一（重复 prefix 会被最长前缀匹配永久遮蔽）、gainDb/energy 值域
  const ruleOffenders: string[] = []
  for (const [index, rule] of rules.entries()) {
    const label = rule.prefix || `<第 ${index + 1} 条规则>`
    if (!rule.prefix.trim()) ruleOffenders.push(`${label}: prefix 为空`)
    if (!(rule.gainDb <= 0 && rule.gainDb >= -40)) ruleOffenders.push(`${label}: gainDb ${rule.gainDb} 超出 [-40, 0]`)
    if (!Number.isInteger(rule.energy) || rule.energy < 0 || rule.energy > 3) {
      ruleOffenders.push(`${label}: energy ${rule.energy} 超出 0-3 档`)
    }
  }
  const duplicatePrefixes = findDuplicates(rules.map((rule) => rule.prefix))
  for (const prefix of duplicatePrefixes) ruleOffenders.push(`prefix「${prefix}」重复定义（后者被遮蔽）`)
  checks.push({
    name: '映射规则字段合规（prefix 唯一 / gainDb / energy 档位）',
    pass: ruleOffenders.length === 0,
    detail: ruleOffenders.length === 0 ? `${rules.length} 条规则全部合规` : formatOffenders(ruleOffenders),
  })

  return {
    key: 'sfx',
    label: 'SFX 映射',
    source: 'lib/library/sfx-map.ts',
    badge: `SFX 映射 ${eventTypes.length} 类声型（${rules.length} 条规则）`,
    checks,
    infos: [],
  }
}

// ── CLI 壳：动态加载 + 输出 ───────────────────────────────

/** 库模块加载失败时的报告（并行代理可能写坏 barrel——如实报告，不影响其他库） */
function loadFailureReport(key: LibraryReport['key'], label: string, source: string, error: unknown): LibraryReport {
  const message = error instanceof Error ? error.message.split('\n')[0] : String(error)
  return {
    key,
    label,
    source,
    badge: `${label} 加载失败`,
    checks: [{ name: '模块加载', pass: false, detail: `import 抛错：${message}` }],
    infos: [],
  }
}

/** 宽松判断一个导出值是否像 MotionPreset 数组（挂靠包自动发现用）；空数组靠导出命名约定识别 */
function looksLikeMotionPresetArray(name: string, value: unknown): value is unknown[] {
  if (!Array.isArray(value)) return false
  if (value.length === 0) return /_(MOTION_)?PRESETS$/.test(name)
  return value.some(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as Record<string, unknown>).id === 'string' &&
      'durationMs' in (item as Record<string, unknown>),
  )
}

/** 扫描模块导出，自动收集全部 MotionPreset 数组（按数组引用去重，兼容 barrel re-export） */
function collectPacksFromModule(mod: Record<string, unknown>, seen: Set<unknown>): MotionPackInput[] {
  const packs: MotionPackInput[] = []
  for (const [name, value] of Object.entries(mod)) {
    if (!looksLikeMotionPresetArray(name, value) || seen.has(value)) continue
    seen.add(value)
    packs.push({ name, presets: value })
  }
  return packs
}

async function loadStylesReport(): Promise<LibraryReport> {
  try {
    const mod = await import('@/lib/library/style-seeds')
    return validateStyles(mod.BUILTIN_STYLES)
  } catch (error) {
    return loadFailureReport('styles', '风格库', 'lib/library/style-seeds.ts', error)
  }
}

/**
 * 升格包收编去重（2026-07-20 预设升格）：phy-/sc- 两包已并入 BUILTIN_MOTION_PRESETS
 * 主表，barrel 仍保留独立导出供包级守门测试与渲染管线引用——主表是 spread 后的新数组，
 * 按引用去重失效，改按 id 子集判定：包内每条 id 都被主表覆盖即视为已收编、跳过重复计数。
 * 部分重叠不剔除（那是错误状态，留给「id 全局唯一」检查报错）；空包保留（分包统计可见）。
 */
function dedupeAbsorbedPacks(packs: MotionPackInput[], notes: string[]): MotionPackInput[] {
  const builtinPack = packs.find((pack) => pack.name === 'BUILTIN_MOTION_PRESETS')
  if (!builtinPack) return packs
  const builtinIds = new Set(builtinPack.presets.map((preset, index) => idOf(preset, index)))
  return packs.filter((pack) => {
    if (pack === builtinPack || pack.presets.length === 0) return true
    const absorbed = pack.presets.every((preset, index) => builtinIds.has(idOf(preset, index)))
    if (absorbed) {
      notes.push(`${pack.name}（${pack.presets.length} 条）已升格并入 BUILTIN_MOTION_PRESETS，跳过重复计数`)
    }
    return !absorbed
  })
}

async function loadMotionPacks(): Promise<{ packs: MotionPackInput[]; notes: string[]; error?: unknown }> {
  const notes: string[] = []
  const seen = new Set<unknown>()
  let packs: MotionPackInput[] = []
  try {
    const barrel = (await import('@/lib/library/motion-seeds')) as Record<string, unknown>
    packs = dedupeAbsorbedPacks(collectPacksFromModule(barrel, seen), notes)
  } catch (error) {
    return { packs: [], notes, error }
  }
  // 可选挂靠模块：并行代理可能尚未创建，先探测文件存在再导入（避免 import 报错歧义）
  const optionalModules = [{ file: '../lib/library/motion/custom-moves.ts', note: 'custom-moves' }]
  for (const { file, note } of optionalModules) {
    const moduleUrl = new URL(file, import.meta.url)
    if (!existsSync(fileURLToPath(moduleUrl))) {
      notes.push(`可选挂靠模块 ${note} 不存在，跳过（正常，该模块按需创建）`)
      continue
    }
    try {
      const mod = (await import(moduleUrl.href)) as Record<string, unknown>
      const found = collectPacksFromModule(mod, seen)
      packs.push(...found)
      // found 为 0 通常意味着该模块的导出已被 barrel re-export 收编（同一数组引用被去重）
      notes.push(
        found.length > 0
          ? `检测到可选挂靠模块 ${note}，已并入校验（${found.length} 个导出包）`
          : `可选挂靠模块 ${note} 存在，其导出已经由 barrel 收编或暂无预设数组`,
      )
    } catch (error) {
      notes.push(`可选挂靠模块 ${note} 加载失败（读到并行写入的中间态？）：${error instanceof Error ? error.message.split('\n')[0] : String(error)}`)
    }
  }
  return { packs, notes }
}

async function loadMotionReport(): Promise<{ report: LibraryReport; builtinIds: string[] }> {
  const { packs, notes, error } = await loadMotionPacks()
  if (error !== undefined) {
    return { report: loadFailureReport('motion', '运动库', 'lib/library/motion-seeds.ts', error), builtinIds: [] }
  }
  const report = validateMotionPacks(packs)
  report.infos.push(...notes)
  const builtin = packs.find((pack) => pack.name === 'BUILTIN_MOTION_PRESETS')
  const builtinIds = (builtin?.presets ?? [])
    .map((preset, index) => idOf(preset, index))
    .filter((id) => !id.startsWith('<'))
  return { report, builtinIds }
}

async function loadSfxReport(builtinIds: readonly string[]): Promise<LibraryReport> {
  try {
    const [sfxMap, sfxStore] = await Promise.all([
      import('@/lib/library/sfx-map'),
      import('@/lib/sfx-library-store'),
    ])
    return validateSfxMap({
      rules: sfxMap.SFX_RULES,
      typeKeywords: sfxMap.SFX_TYPE_SEARCH_KEYWORDS,
      eventTypes: sfxStore.SFX_EVENT_TYPES,
      builtinPresetIds: builtinIds,
      match: sfxMap.matchSfxRule,
    })
  } catch (error) {
    return loadFailureReport('sfx', 'SFX 映射', 'lib/library/sfx-map.ts', error)
  }
}

// ── 模板库校验 ────────────────────────────────────────────

/** 槽位时长占比总和的允许偏差：骨架实测占比按镜头时长折算，四舍五入误差不应超过 ±5% */
export const TEMPLATE_RATIO_SUM_TOLERANCE = 0.05

/**
 * 模板库校验：全量 ProjectTemplateSchema（含槽位/骨架一一对应的 superRefine）、
 * id 唯一 + kebab-case、中文名唯一、槽位时长占比总和 ≈ 1、
 * beatPattern.presetId 命中内置运动预设、arc.shotRange 不越界骨架镜头数。
 */
export function validateTemplates(
  templates: readonly unknown[],
  schema: { safeParse: (value: unknown) => { success: boolean; error?: { issues: Array<{ path: PropertyKey[]; message: string }> } } },
  builtinPresetIds: readonly string[],
): LibraryReport {
  const checks: CheckResult[] = []
  const total = templates.length

  // 1. 全量 schema 校验（superRefine 已覆盖槽位表与骨架镜头的一一对应）
  const schemaOffenders: string[] = []
  for (const [index, template] of templates.entries()) {
    const result = schema.safeParse(template)
    if (!result.success && result.error) {
      schemaOffenders.push(`${idOf(template, index)}（${zodErrorSummary(result.error)}）`)
    }
  }
  checks.push({
    name: 'ProjectTemplateSchema 全量校验',
    pass: schemaOffenders.length === 0,
    detail: schemaOffenders.length === 0 ? `${total} 条全部通过（含槽位/骨架对应检查）` : formatOffenders(schemaOffenders),
  })

  // 2. id 唯一 + kebab-case
  const ids = templates.map((template, index) => idOf(template, index))
  const duplicateIds = findDuplicates(ids)
  checks.push({
    name: 'id 全局唯一',
    pass: duplicateIds.length === 0,
    detail: duplicateIds.length === 0 ? `${total} 个 id 无重复` : `重复 id：${formatOffenders(duplicateIds)}`,
  })
  const badIds = ids.filter((id) => !id.startsWith('<') && !KEBAB_CASE.test(id))
  checks.push({
    name: 'id kebab-case',
    pass: badIds.length === 0,
    detail: badIds.length === 0 ? '全部符合 kebab-case' : `不符合：${formatOffenders(badIds)}`,
  })

  // 3. 名称唯一
  const names = templates.map((template) => stringField(template, 'name')).filter((name) => name !== '')
  const duplicateNames = findDuplicates(names)
  checks.push({
    name: '模板名唯一',
    pass: duplicateNames.length === 0,
    detail: duplicateNames.length === 0 ? '无重名' : `重名：${formatOffenders(duplicateNames)}`,
  })

  // 4. 槽位时长占比总和 ≈ 1（audio-first：占比是唯一时长资产，总和漂移=实例化时长失真）
  const ratioOffenders: string[] = []
  for (const [index, template] of templates.entries()) {
    if (typeof template !== 'object' || template === null) continue
    const slots = (template as Record<string, unknown>).slots
    if (!Array.isArray(slots) || slots.length === 0) continue
    const sum = slots.reduce<number>((acc, slot) => {
      const ratio = typeof slot === 'object' && slot !== null ? (slot as Record<string, unknown>).durationRatio : 0
      return acc + (typeof ratio === 'number' && Number.isFinite(ratio) ? ratio : 0)
    }, 0)
    if (Math.abs(sum - 1) > TEMPLATE_RATIO_SUM_TOLERANCE) {
      ratioOffenders.push(`${idOf(template, index)}（Σ=${Math.round(sum * 1000) / 1000}）`)
    }
  }
  checks.push({
    name: '槽位时长占比总和 ≈ 1',
    pass: ratioOffenders.length === 0,
    detail: ratioOffenders.length === 0 ? `全部落在 1±${TEMPLATE_RATIO_SUM_TOLERANCE}` : formatOffenders(ratioOffenders),
  })

  // 5. beatPattern.presetId 命中内置运动预设（空串=不绑定，允许；cus- 自定义包不校验存在性）
  const builtinIdSet = new Set(builtinPresetIds)
  const presetOffenders: string[] = []
  for (const [index, template] of templates.entries()) {
    if (typeof template !== 'object' || template === null) continue
    const slots = (template as Record<string, unknown>).slots
    if (!Array.isArray(slots)) continue
    for (const slot of slots) {
      if (typeof slot !== 'object' || slot === null) continue
      const patterns = (slot as Record<string, unknown>).beatPattern
      if (!Array.isArray(patterns)) continue
      for (const pattern of patterns) {
        const presetId = typeof pattern === 'object' && pattern !== null ? stringField(pattern, 'presetId') : ''
        if (presetId === '' || presetId.startsWith('cus-') || builtinIdSet.has(presetId)) continue
        presetOffenders.push(`${idOf(template, index)} 引用未知预设「${presetId}」`)
      }
    }
  }
  checks.push({
    name: 'beatPattern 预设引用有效',
    pass: presetOffenders.length === 0,
    detail: presetOffenders.length === 0 ? '全部命中内置运动预设（或留空/cus- 自定义）' : formatOffenders(presetOffenders),
  })

  // 6. arc.shotRange 不越界骨架镜头数
  const rangeOffenders: string[] = []
  for (const [index, template] of templates.entries()) {
    if (typeof template !== 'object' || template === null) continue
    const record = template as Record<string, unknown>
    const skeleton = record.skeleton
    const shotCount =
      typeof skeleton === 'object' && skeleton !== null && Array.isArray((skeleton as Record<string, unknown>).shots)
        ? ((skeleton as Record<string, unknown>).shots as unknown[]).length
        : 0
    const arc = record.arc
    if (!Array.isArray(arc)) continue
    for (const segment of arc) {
      if (typeof segment !== 'object' || segment === null) continue
      const range = (segment as Record<string, unknown>).shotRange
      if (!Array.isArray(range) || range.length !== 2) continue
      const [from, to] = range
      if (typeof to === 'number' && to > shotCount) {
        rangeOffenders.push(`${idOf(template, index)} 段位「${stringField(segment, 'name')}」shotRange [${String(from)}, ${String(to)}] 越界（骨架仅 ${shotCount} 镜）`)
      }
    }
  }
  checks.push({
    name: 'arc 段位镜序不越界',
    pass: rangeOffenders.length === 0,
    detail: rangeOffenders.length === 0 ? '全部段位落在骨架镜头范围内' : formatOffenders(rangeOffenders),
  })

  return {
    key: 'templates',
    label: '模板库',
    source: 'lib/library/template-seeds.ts',
    badge: `模板 ${total} 条`,
    checks,
    infos: [],
  }
}

async function loadTemplatesReport(builtinIds: readonly string[]): Promise<LibraryReport> {
  try {
    const [seeds, contracts] = await Promise.all([
      import('@/lib/library/template-seeds'),
      import('@/lib/template-contracts'),
    ])
    return validateTemplates(seeds.BUILTIN_TEMPLATES, contracts.ProjectTemplateSchema, builtinIds)
  } catch (error) {
    return loadFailureReport('templates', '模板库', 'lib/library/template-seeds.ts', error)
  }
}

// ── 输出 ─────────────────────────────────────────────────

function printReport(report: LibraryReport): void {
  console.log(`\n【${report.label}】${report.source}`)
  for (const check of report.checks) {
    const mark = check.pass ? '[PASS]' : '[FAIL]'
    console.log(`  ${mark} ${check.name} —— ${check.detail}`)
  }
  for (const info of report.infos) console.log(`  [INFO] ${info}`)
}

export type CliOptions = { lib?: 'styles' | 'motion' | 'sfx' | 'templates' }

/** 解析 --lib styles|motion|sfx|templates（支持 --lib=styles 形式）；非法值返回 error */
export function parseCliArgs(argv: readonly string[]): { options: CliOptions; error?: string } {
  const options: CliOptions = {}
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    let value: string | undefined
    if (arg === '--lib') {
      value = argv[index + 1]
      index += 1
    } else if (arg.startsWith('--lib=')) {
      value = arg.slice('--lib='.length)
    } else {
      return { options, error: `未知参数「${arg}」，用法：--lib styles|motion|sfx|templates` }
    }
    if (value !== 'styles' && value !== 'motion' && value !== 'sfx' && value !== 'templates') {
      return { options, error: `--lib 只接受 styles|motion|sfx|templates，收到「${value ?? '(空)'}」` }
    }
    options.lib = value
  }
  return { options }
}

async function main(): Promise<void> {
  const { options, error } = parseCliArgs(process.argv.slice(2))
  if (error) {
    console.error(error)
    process.exit(2)
  }

  console.log('━━━ 资产库一键校验 validate-library ━━━')

  const reports: LibraryReport[] = []
  if (!options.lib || options.lib === 'motion' || options.lib === 'sfx' || options.lib === 'templates') {
    // SFX 与模板的「预设引用有效」检查依赖运动库的内置 id 清单，motion 先行加载
    const { report: motionReport, builtinIds } = await loadMotionReport()
    if (!options.lib || options.lib === 'motion') reports.push(motionReport)
    if (!options.lib || options.lib === 'sfx') reports.push(await loadSfxReport(builtinIds))
    if (!options.lib || options.lib === 'templates') reports.push(await loadTemplatesReport(builtinIds))
  }
  if (!options.lib || options.lib === 'styles') {
    reports.push(await loadStylesReport())
  }

  // 输出顺序固定：风格 → 运动 → SFX → 模板
  const order: Record<LibraryReport['key'], number> = { styles: 0, motion: 1, sfx: 2, templates: 3 }
  reports.sort((a, b) => order[a.key] - order[b.key])
  for (const report of reports) printReport(report)

  const failed = reports.flatMap((report) => report.checks.filter((check) => !check.pass))
  console.log('\n━━━ 总计 ━━━')
  console.log(reports.map((report) => report.badge).join(' | '))
  if (failed.length === 0) {
    console.log('结论：全部通过')
  } else {
    console.log(`结论：${failed.length} 项检查未通过（详见上方 [FAIL] 行）`)
    process.exit(1)
  }
}

// 仅直接运行时执行 CLI（被测试 import 时只暴露纯函数）；path.relative 兼容 Windows 大小写
const selfPath = fileURLToPath(import.meta.url)
const argvPath = process.argv[1] ? path.resolve(process.argv[1]) : ''
if (argvPath !== '' && path.relative(selfPath, argvPath) === '') {
  main().catch((error) => {
    console.error('校验器意外崩溃：', error)
    process.exit(1)
  })
}
