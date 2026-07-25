import {
  MotionCategorySchema,
  MotionEnergySchema,
  type MotionCategory,
  type MotionEnergy,
  type MotionPreset,
  type StylePreset,
} from '@/lib/contracts'
import { BUILTIN_MOTION_PRESETS } from '@/lib/library/motion-seeds'
import { BUILTIN_STYLES } from '@/lib/library/style-seeds'

/**
 * 库横向普查引擎（纯函数、只读、零 IO）。
 * 纵向审计（style-audit / motion-audit）回答"单条内容是否完整"；本引擎回答横向问题：
 * 349 个风格之间有没有实质重复（styleSuffix 语义撞车、palette 撞色）、
 * suitableFor 对十二个科普学科的覆盖有没有盲区、160 个运动预设的 promptFragment
 * 是否互相冗余、类别×能量与推荐时长是否聚集失衡。
 * 引擎只测量、只输出结构化表——差异化/删并建议一律留给报告（审计者不是修改者）。
 */

// ── 词袋与 Jaccard ──────────────────────────────────────────────

const CJK_RUN_PATTERN = /[\u4e00-\u9fff]+/g

/**
 * 中英混排提示词词袋。
 * 英文：小写后按非 [a-z0-9#] 切分，保留 ≥2 字符 token；'#' 进字符类让 hex 色值
 * （#101720）作为整体参与比较——两风格若只有色值不同，相似度会因此略降，正是"同构不同色"应有的读数。
 * 中文：按连续汉字段取 bigram（孤字段整段入袋）。没有这一支时，trn- 转场系的中文
 * promptFragment 会被切成近空集，两段互不相干的中文因残留同一个数字 token 而得出
 * Jaccard=1 的假阳性（普查实跑发现的判例：trn-hard-cut × trn-whip-pan）。
 */
export function tokenizeWordBag(text: string): Set<string> {
  const bag = new Set<string>()
  const lower = text.toLowerCase()
  for (const token of lower.split(/[^a-z0-9#]+/)) {
    if (token.length >= 2) bag.add(token)
  }
  for (const run of lower.match(CJK_RUN_PATTERN) ?? []) {
    if (run.length === 1) {
      bag.add(run)
      continue
    }
    for (let at = 0; at + 2 <= run.length; at += 1) bag.add(run.slice(at, at + 2))
  }
  return bag
}

/** 标准 Jaccard：|A∩B| / |A∪B|。双空集按 0 处理（空文本的"相同"没有普查意义）。 */
export function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  let intersection = 0
  for (const token of a) if (b.has(token)) intersection += 1
  const union = a.size + b.size - intersection
  return union === 0 ? 0 : intersection / union
}

export interface SimilarPair {
  aId: string
  bId: string
  aName: string
  bName: string
  similarity: number
}

interface BagEntry {
  id: string
  name: string
  bag: Set<string>
}

/** 全配对相似度，降序（同分按 id 对字典序），供"超阈值判重"与"TOP 榜"共用 */
function computeAllPairSimilarities(entries: BagEntry[]): SimilarPair[] {
  const pairs: SimilarPair[] = []
  for (let i = 0; i < entries.length; i += 1) {
    for (let j = i + 1; j < entries.length; j += 1) {
      pairs.push({
        aId: entries[i].id,
        bId: entries[j].id,
        aName: entries[i].name,
        bName: entries[j].name,
        similarity: jaccardSimilarity(entries[i].bag, entries[j].bag),
      })
    }
  }
  pairs.sort((a, b) => b.similarity - a.similarity || a.aId.localeCompare(b.aId) || a.bId.localeCompare(b.bId))
  return pairs
}

// ── 风格：styleSuffix 语义重复 ──────────────────────────────────

/** 疑似重复判定线：词袋 Jaccard > 0.6 表示逐字锁定区六成以上词汇相同，两风格大概率生成同一张画 */
export const SUFFIX_DUPLICATE_THRESHOLD = 0.6

function styleSuffixEntries(styles: StylePreset[]): BagEntry[] {
  return styles.map((style) => ({
    id: style.id,
    name: style.name,
    bag: tokenizeWordBag(style.promptKit?.styleSuffix ?? ''),
  }))
}

export function findStyleSuffixDuplicates(
  styles: StylePreset[],
  threshold = SUFFIX_DUPLICATE_THRESHOLD,
): SimilarPair[] {
  return computeAllPairSimilarities(styleSuffixEntries(styles)).filter((pair) => pair.similarity > threshold)
}

// ── 风格：palette 撞色 ──────────────────────────────────────────

/** 解析 #RGB / #RRGGBB / #RRGGBBAA 为 [r, g, b]；非法输入返回 undefined（普查不 throw，缺陷由纵向审计负责） */
export function hexToRgb(hex: string): [number, number, number] | undefined {
  const raw = hex.trim().replace(/^#/, '')
  const expanded = raw.length === 3 ? [...raw].map((ch) => ch + ch).join('') : raw.slice(0, 6)
  if (!/^[0-9a-fA-F]{6}$/.test(expanded)) return undefined
  return [0, 2, 4].map((at) => parseInt(expanded.slice(at, at + 2), 16)) as [number, number, number]
}

/**
 * 四色距离：bg/primary/secondary/accent[0] 逐角色对位比较（bg 占屏面积最大，角色错位的比较没有意义），
 * 四段 RGB 欧氏距离求和。单角色最大 √(3×255²)≈441.7，四色总和最大 ≈1766.9。
 * accent 第二色（324/349 个风格有）不参与——第四色取 accent[0]（主注色）。
 */
export function paletteDistance(a: StylePreset['palette'], b: StylePreset['palette']): number {
  const rolesA = [a.bg, a.primary, a.secondary, a.accent[0]]
  const rolesB = [b.bg, b.primary, b.secondary, b.accent[0]]
  let sum = 0
  for (let role = 0; role < 4; role += 1) {
    const rgbA = hexToRgb(rolesA[role])
    const rgbB = hexToRgb(rolesB[role])
    if (!rgbA || !rgbB) return Number.POSITIVE_INFINITY
    sum += Math.hypot(rgbA[0] - rgbB[0], rgbA[1] - rgbB[1], rgbA[2] - rgbB[2])
  }
  return sum
}

/**
 * 撞色判定线：四色欧氏和 < 100（≈ 单角色平均差 25，RGB 每通道偏差 ~14——并排看会认成同一套色板）。
 * 校准依据（2026-07-21 实跑 349 风格 60726 个配对）：距离中位数 635、p1=161；
 * 阈值 160 命中 600 对（恰为最像的 1%，作清单过宽），100 命中 105 对（0.17%），
 * 其中 <60 的 24 对属肉眼几乎不可分的严重撞色。
 */
export const PALETTE_COLLISION_THRESHOLD = 100

export interface PaletteCollisionPair {
  aId: string
  bId: string
  aName: string
  bName: string
  distance: number
}

function computeAllPaletteDistances(styles: StylePreset[]): PaletteCollisionPair[] {
  const pairs: PaletteCollisionPair[] = []
  for (let i = 0; i < styles.length; i += 1) {
    for (let j = i + 1; j < styles.length; j += 1) {
      pairs.push({
        aId: styles[i].id,
        bId: styles[j].id,
        aName: styles[i].name,
        bName: styles[j].name,
        distance: paletteDistance(styles[i].palette, styles[j].palette),
      })
    }
  }
  pairs.sort((a, b) => a.distance - b.distance || a.aId.localeCompare(b.aId) || a.bId.localeCompare(b.bId))
  return pairs
}

export function findPaletteCollisions(
  styles: StylePreset[],
  threshold = PALETTE_COLLISION_THRESHOLD,
): PaletteCollisionPair[] {
  return computeAllPaletteDistances(styles).filter((pair) => pair.distance < threshold)
}

// ── 风格：类别分布 / 学科覆盖 / mood 词频 / 能量分布 ────────────

export interface CategoryCountRow {
  category: string
  count: number
}

export function computeStyleCategoryDistribution(styles: StylePreset[]): CategoryCountRow[] {
  const counts = new Map<string, number>()
  for (const style of styles) counts.set(style.category, (counts.get(style.category) ?? 0) + 1)
  return [...counts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category, 'zh-Hans-CN'))
}

export const DISCIPLINES = [
  '物理',
  '化学',
  '生物',
  '医学',
  '天文',
  '地质',
  '数学',
  '工程',
  '历史',
  '心理',
  '经济',
  '环境',
] as const

export type Discipline = (typeof DISCIPLINES)[number]

/**
 * 学科 → suitableFor 关键词表（中文子串包含匹配）。
 * 取词原则：只收"出现即基本确定在谈该学科"的词，宁漏勿滥——覆盖表的目的是找盲区，
 * 泛词（如"自然""技术""实验"）会虚增覆盖数把盲区藏起来。
 * 一个关键词可服务多学科（如"生态"同时算生物与环境）：一个风格本就可支持多学科。
 */
export const DISCIPLINE_KEYWORDS: Record<Discipline, readonly string[]> = {
  物理: ['物理', '力学', '量子', '相对论', '电磁', '光学', '热力', '声学', '粒子', '波动'],
  化学: ['化学', '分子', '元素周期', '化合', '晶体', '催化', '有机合成', '反应机理'],
  生物: ['生物', '细胞', '基因', '演化', '进化', '动物', '植物', '生态', '微生物', '昆虫', '物种', '鸟类', '深海生命'],
  医学: ['医学', '医疗', '解剖', '疾病', '病毒', '疫苗', '药物', '健康', '人体', '大脑', '神经', '免疫', '临床'],
  天文: ['天文', '宇宙', '星空', '星系', '星云', '行星', '恒星', '黑洞', '太空', '银河', '航天', '深空', '星际'],
  地质: ['地质', '地球', '岩石', '矿物', '火山', '地震', '板块', '地貌', '化石', '冰川', '洞穴', '地理'],
  数学: ['数学', '几何', '定理', '公式', '推导', '概率', '统计', '拓扑', '微积分', '数论', '逻辑'],
  工程: ['工程', '机械', '建筑', '结构', '制造', '工业', '桥梁', '电路', '航空', '材料', '算法', '编程', '代码', '软件', '机器人'],
  历史: ['历史', '文明', '朝代', '考古', '文物', '古代', '战争', '中世纪', '文艺复兴', '近代', '王朝', '遗迹'],
  心理: ['心理', '情绪', '认知', '意识', '记忆', '梦境', '冥想', '焦虑', '孤独', '睡眠', '心智', '行为'],
  经济: ['经济', '金融', '商业', '市场', '货币', '贸易', '投资', '财经', '产业', '消费'],
  环境: ['环境', '气候', '生态', '污染', '可持续', '能源', '极地', '海洋', '碳排放', '环保'],
}

/** 返回一段 suitableFor 文案命中的学科清单（按 DISCIPLINES 声明顺序） */
export function matchDisciplines(suitableFor: string): Discipline[] {
  return DISCIPLINES.filter((discipline) =>
    DISCIPLINE_KEYWORDS[discipline].some((keyword) => suitableFor.includes(keyword)),
  )
}

export interface DisciplineCoverageRow {
  discipline: Discipline
  count: number
  styleIds: string[]
}

export function computeDisciplineCoverage(styles: StylePreset[]): DisciplineCoverageRow[] {
  const rows = new Map<Discipline, string[]>(DISCIPLINES.map((discipline) => [discipline, []]))
  for (const style of styles) {
    for (const discipline of matchDisciplines(style.suitableFor)) {
      rows.get(discipline)?.push(style.id)
    }
  }
  return DISCIPLINES.map((discipline) => {
    const styleIds = rows.get(discipline) ?? []
    return { discipline, count: styleIds.length, styleIds }
  })
}

export interface MoodFrequencyRow {
  word: string
  count: number
}

export function computeMoodFrequency(styles: StylePreset[], limit = 20): MoodFrequencyRow[] {
  const counts = new Map<string, number>()
  for (const style of styles) {
    for (const raw of style.mood) {
      const word = raw.trim()
      if (word) counts.set(word, (counts.get(word) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word, 'zh-Hans-CN'))
    .slice(0, Math.max(0, limit))
}

export type EnergyDistribution = Record<MotionEnergy, number>

function emptyEnergyDistribution(): EnergyDistribution {
  return Object.fromEntries(MotionEnergySchema.options.map((energy) => [energy, 0])) as EnergyDistribution
}

export function computeStyleEnergyDistribution(styles: StylePreset[]): EnergyDistribution {
  const distribution = emptyEnergyDistribution()
  for (const style of styles) distribution[style.motionDefaults.energy] += 1
  return distribution
}

// ── 预设：promptFragment 重复 / 类别×能量矩阵 / 时长聚集 / 空置率 ──

/** 预设 promptFragment 与 styleSuffix 用同一条判定线：>0.6 即六成词汇相同，动效提示词大概率互换无感 */
export const FRAGMENT_DUPLICATE_THRESHOLD = 0.6

function fragmentEntries(presets: MotionPreset[]): BagEntry[] {
  return presets.map((preset) => ({ id: preset.id, name: preset.name, bag: tokenizeWordBag(preset.promptFragment) }))
}

export function findFragmentDuplicates(
  presets: MotionPreset[],
  threshold = FRAGMENT_DUPLICATE_THRESHOLD,
): SimilarPair[] {
  return computeAllPairSimilarities(fragmentEntries(presets)).filter((pair) => pair.similarity > threshold)
}

export type CategoryEnergyMatrix = Record<MotionCategory, EnergyDistribution>

export function computeCategoryEnergyMatrix(presets: MotionPreset[]): CategoryEnergyMatrix {
  const matrix = Object.fromEntries(
    MotionCategorySchema.options.map((category) => [category, emptyEnergyDistribution()]),
  ) as CategoryEnergyMatrix
  for (const preset of presets) matrix[preset.category][preset.energy] += 1
  return matrix
}

export function computePresetEnergyDistribution(presets: MotionPreset[]): EnergyDistribution {
  const distribution = emptyEnergyDistribution()
  for (const preset of presets) distribution[preset.energy] += 1
  return distribution
}

export interface RecommendedDurationRow {
  ms: number
  count: number
}

export interface RecommendedDurationStats {
  /** 值 → 频次直方，频次降序（同频按 ms 升序） */
  histogram: RecommendedDurationRow[]
  distinctValues: number
  minMs: number
  maxMs: number
  medianMs: number
  /** 最高频推荐值占比：聚集度信号（schema 已挡 min≤recommended≤max 的窗口非法，这里量的是趋同） */
  topValueShare: number
}

export function computeRecommendedDurationStats(presets: MotionPreset[]): RecommendedDurationStats {
  const values = presets.map((preset) => preset.durationMs.recommended).sort((a, b) => a - b)
  const counts = new Map<number, number>()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  const histogram = [...counts.entries()]
    .map(([ms, count]) => ({ ms, count }))
    .sort((a, b) => b.count - a.count || a.ms - b.ms)
  const total = values.length
  return {
    histogram,
    distinctValues: histogram.length,
    minMs: total > 0 ? values[0] : 0,
    maxMs: total > 0 ? values[total - 1] : 0,
    medianMs: total > 0 ? values[Math.floor((total - 1) / 2)] : 0,
    topValueShare: total > 0 && histogram.length > 0 ? histogram[0].count / total : 0,
  }
}

export interface EmptyRateStats {
  empty: number
  total: number
  rate: number
}

export function computeNarrationSyncEmptyRate(presets: MotionPreset[]): EmptyRateStats {
  const empty = presets.filter((preset) => !preset.narrationSync.trim()).length
  return { empty, total: presets.length, rate: presets.length === 0 ? 0 : empty / presets.length }
}

// ── 总入口 ──────────────────────────────────────────────────────

/** TOP 榜长度：报告用"最像的前 N 对"观察阈值之下的次级冗余 */
const TOP_PAIRS_LIMIT = 15

export interface LibraryCensusReport {
  scale: { styleCount: number; presetCount: number }
  styles: {
    suffixDuplicatePairs: SimilarPair[]
    suffixTopPairs: SimilarPair[]
    paletteCollisionPairs: PaletteCollisionPair[]
    paletteTopPairs: PaletteCollisionPair[]
    categoryDistribution: CategoryCountRow[]
    disciplineCoverage: DisciplineCoverageRow[]
    moodTop: MoodFrequencyRow[]
    energyDistribution: EnergyDistribution
  }
  presets: {
    fragmentDuplicatePairs: SimilarPair[]
    fragmentTopPairs: SimilarPair[]
    categoryEnergyMatrix: CategoryEnergyMatrix
    energyDistribution: EnergyDistribution
    recommendedDuration: RecommendedDurationStats
    narrationSyncEmptyRate: EmptyRateStats
  }
}

/** 一次跑完全部横向普查表。默认吃内置库；参数化是为了单测喂已知小样本。 */
export function runLibraryCensus(
  styles: StylePreset[] = BUILTIN_STYLES,
  presets: MotionPreset[] = BUILTIN_MOTION_PRESETS,
): LibraryCensusReport {
  const suffixPairs = computeAllPairSimilarities(styleSuffixEntries(styles))
  const palettePairs = computeAllPaletteDistances(styles)
  const fragmentPairs = computeAllPairSimilarities(fragmentEntries(presets))
  return {
    scale: { styleCount: styles.length, presetCount: presets.length },
    styles: {
      suffixDuplicatePairs: suffixPairs.filter((pair) => pair.similarity > SUFFIX_DUPLICATE_THRESHOLD),
      suffixTopPairs: suffixPairs.slice(0, TOP_PAIRS_LIMIT),
      paletteCollisionPairs: palettePairs.filter((pair) => pair.distance < PALETTE_COLLISION_THRESHOLD),
      paletteTopPairs: palettePairs.slice(0, TOP_PAIRS_LIMIT),
      categoryDistribution: computeStyleCategoryDistribution(styles),
      disciplineCoverage: computeDisciplineCoverage(styles),
      moodTop: computeMoodFrequency(styles),
      energyDistribution: computeStyleEnergyDistribution(styles),
    },
    presets: {
      fragmentDuplicatePairs: fragmentPairs.filter((pair) => pair.similarity > FRAGMENT_DUPLICATE_THRESHOLD),
      fragmentTopPairs: fragmentPairs.slice(0, TOP_PAIRS_LIMIT),
      categoryEnergyMatrix: computeCategoryEnergyMatrix(presets),
      energyDistribution: computePresetEnergyDistribution(presets),
      recommendedDuration: computeRecommendedDurationStats(presets),
      narrationSyncEmptyRate: computeNarrationSyncEmptyRate(presets),
    },
  }
}
