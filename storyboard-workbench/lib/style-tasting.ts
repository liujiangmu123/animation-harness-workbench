import type { MotionEnergy, StylePreset } from '@/lib/contracts'
import { recommendStyles } from '@/lib/library/style-recommender'

/**
 * 品味试吃板（多方案原型）：fablezhidao 模式 2 的机制化——品味是「未知的已知」，
 * 见了才认得，所以不给 6 个相似的高分项，而给 count 个彼此距离最大的迥异方向供反应。
 * - 候选池：style-recommender 的 top 24（推荐解决「找得到」，本模块解决「认得出」）；
 *   推荐不足 count 时按名字稳定序回填补齐，试吃板永远开得出来，质量随命中度自然降级。
 * - 选点：贪心最远点采样——先取最高分推荐当锚，再迭代取「到已选集合最小距离最大」者。
 * - 纯函数、零 IO、确定性：所有排序与并列一律稳定 tie-break，同输入同输出。
 *   空 brief 不在此拒绝（HTTP 层负责 400），会退化成纯对比板。
 */

export interface TastingOption {
  styleId: string
  name: string
  category: string
  /** 它代表哪个方向：由差异维度自动生成的一行标签，如「暗色·未来感·高能量」 */
  axisNote: string
  /** 它与其他选项拉开的最大差异：取对组内距离贡献最大的维度成句 */
  contrastReason: string
}

export interface TastingBoard {
  brief: string
  options: TastingOption[]
  /** 本板实际拉开差异的维度标签（固定维度顺序），可直接当 UI 图例 */
  axes: string[]
  /** 反应引导：帮创作者把「见了才认得」的品味逼成语言 */
  reactionGuide: string[]
}

export type TastingCount = 3 | 4 | 5

/**
 * 风格距离权重表：所有距离贡献只允许取自这里，满配上限 3+2×4+3+3+2=19。
 * 权重依据：
 * - 类别不同 +3：方向差的最粗刻度，一眼就能感知「这是另一路东西」；
 * - firstImpression 四轴（priceFeel/noiseFeel/timeFeel/edgeFeel）逐轴不同各 +2：
 *   V3 的 3 秒整体感刻度，四轴合计 +8 是最大头——试吃板拼的正是第一眼；
 *   轴值留空（无立场）或整个 firstImpression 缺失时该轴不计，
 *   即缺 V3 的候选自动降级为 类别+明度+情绪词（能量档 schema 恒有默认值，仍参与）；
 * - palette.bg 明度差分档 +0~3：缩略图墙上最先被扫到的物理量（暗底 vs 亮底）；
 * - mood 词集 Jaccard 距离 ×3：气质语义的连续量；
 * - motionDefaults.energy 档不同 +2：动效性格差。
 */
export const TASTING_DISTANCE_WEIGHTS = {
  /** 类别不同一次性 +3 */
  categoryMismatch: 3,
  /** 第一眼四轴逐轴不同各 +2（双方该轴都有立场才比较） */
  impressionAxisMismatch: 2,
  /** 背景明度差每跨过 BG_LUMINANCE_STEPS 一档 +1，最多 +3 */
  bgLuminancePerStep: 1,
  /** mood 词集 Jaccard 距离（0~1）的放大倍数 */
  moodJaccardScale: 3,
  /** 能量档（calm/medium/high）不同一次性 +2 */
  energyMismatch: 2,
} as const

/** 背景明度差的分档阈值（相对亮度 0~1）：差值每达到一个阈值记一档 */
export const BG_LUMINANCE_STEPS = [0.15, 0.35, 0.55] as const

/** 推荐候选池大小：足够装下多个类别的高分项，又不至于让贪心在弱相关项里乱跳 */
const CANDIDATE_POOL_SIZE = 24

const DEFAULT_COUNT: TastingCount = 4

/** 并列排序用的中文排序规则（与 style-recommender 同刻度） */
const NAME_COLLATION_LOCALE = 'zh-Hans-CN'

// ---- 明度 ----

/** 感知亮度（Rec.601 加权），输入非法色值时取中间明度 0.5，避免 NaN 传染 */
function hexLuminance(hex: string): number {
  const raw = hex.trim().replace(/^#/, '')
  const expanded =
    raw.length === 3
      ? raw
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : raw
  if (!/^[0-9a-fA-F]{6}$/.test(expanded)) return 0.5
  const r = parseInt(expanded.slice(0, 2), 16)
  const g = parseInt(expanded.slice(2, 4), 16)
  const b = parseInt(expanded.slice(4, 6), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

function luminanceStepGap(a: StylePreset, b: StylePreset): number {
  const diff = Math.abs(hexLuminance(a.palette.bg) - hexLuminance(b.palette.bg))
  return BG_LUMINANCE_STEPS.filter((step) => diff >= step).length
}

/** axisNote/描述用的明度档标签 */
const LUMINANCE_DARK_MAX = 0.35
const LUMINANCE_MID_MAX = 0.65

function luminanceBin(style: StylePreset): string {
  const lum = hexLuminance(style.palette.bg)
  if (lum < LUMINANCE_DARK_MAX) return '暗色'
  if (lum < LUMINANCE_MID_MAX) return '中明度'
  return '亮色'
}

// ---- mood ----

function moodJaccardDistance(a: string[], b: string[]): number {
  const setA = new Set(a.map((word) => word.trim()).filter(Boolean))
  const setB = new Set(b.map((word) => word.trim()).filter(Boolean))
  if (setA.size === 0 && setB.size === 0) return 0
  let intersection = 0
  for (const word of setA) if (setB.has(word)) intersection += 1
  const union = setA.size + setB.size - intersection
  return union === 0 ? 0 : 1 - intersection / union
}

// ---- 第一眼四轴 ----

type ImpressionAxis = 'priceFeel' | 'noiseFeel' | 'timeFeel' | 'edgeFeel'

/** 描述用全量值标签（含无立场），axisNote 另有「只挑有立场值」的短标签表 */
const PRICE_FEEL_FULL: Record<string, string> = { premium: '高级感', neutral: '中性', 'playful-cheap': '顽皮平价', '': '未标注' }
const NOISE_FEEL_FULL: Record<string, string> = { quiet: '安静', balanced: '均衡', busy: '热闹', '': '未标注' }
const TIME_FEEL_FULL: Record<string, string> = {
  nostalgic: '怀旧感',
  timeless: '永恒感',
  futuristic: '未来感',
  retrofuture: '复古未来',
  contemporary: '当下感',
  '': '未标注',
}
const EDGE_FEEL_FULL: Record<string, string> = { sharp: '锐利', balanced: '均衡', gentle: '柔和', '': '未标注' }

const ENERGY_LABELS: Record<MotionEnergy, string> = { calm: '低能量', medium: '中能量', high: '高能量' }

// ---- 差异维度（距离函数与 axes/contrastReason 的单一事实源）----

interface DimensionSpec {
  label: string
  /** 本维度对一对风格的距离贡献（styleDistance = 各维度贡献之和） */
  pairGap(a: StylePreset, b: StylePreset): number
  /** 把「self 在本维度与其余选项的差异」说成一句人话 */
  describe(self: StylePreset, others: StylePreset[]): string
}

function impressionValue(style: StylePreset, axis: ImpressionAxis): string {
  return style.firstImpression?.[axis] ?? ''
}

function impressionDimension(axis: ImpressionAxis, axisLabel: string, valueLabels: Record<string, string>): DimensionSpec {
  return {
    label: `第一眼·${axisLabel}`,
    pairGap: (a, b) => {
      const va = impressionValue(a, axis)
      const vb = impressionValue(b, axis)
      return va !== '' && vb !== '' && va !== vb ? TASTING_DISTANCE_WEIGHTS.impressionAxisMismatch : 0
    },
    describe: (self, others) => {
      const selfLabel = valueLabels[impressionValue(self, axis)] ?? '未标注'
      const otherLabels = [...new Set(others.map((other) => valueLabels[impressionValue(other, axis)] ?? '未标注'))]
      return `第一眼${axisLabel}走「${selfLabel}」，其余为「${otherLabels.join('/')}」`
    },
  }
}

/** 维度固定顺序 = axes 输出顺序 = contrastReason 并列时的优先顺序 */
const DIMENSIONS: DimensionSpec[] = [
  {
    label: '类别',
    pairGap: (a, b) => (a.category !== b.category ? TASTING_DISTANCE_WEIGHTS.categoryMismatch : 0),
    describe: (self, others) => {
      const differing = others.filter((other) => other.category !== self.category).length
      return differing === others.length
        ? `全组唯一的「${self.category}」类`
        : `类别「${self.category}」与其余 ${differing} 个选项不同`
    },
  },
  impressionDimension('priceFeel', '价格感', PRICE_FEEL_FULL),
  impressionDimension('noiseFeel', '热闹度', NOISE_FEEL_FULL),
  impressionDimension('timeFeel', '时间感', TIME_FEEL_FULL),
  impressionDimension('edgeFeel', '边缘感', EDGE_FEEL_FULL),
  {
    label: '背景明度',
    pairGap: (a, b) => luminanceStepGap(a, b) * TASTING_DISTANCE_WEIGHTS.bgLuminancePerStep,
    describe: (self, others) => {
      const otherBins = [...new Set(others.map(luminanceBin))]
      return `背景明度「${luminanceBin(self)}」，其余为「${otherBins.join('/')}」`
    },
  },
  {
    label: '情绪词',
    pairGap: (a, b) => moodJaccardDistance(a.mood, b.mood) * TASTING_DISTANCE_WEIGHTS.moodJaccardScale,
    describe: (self) => {
      const words = self.mood.slice(0, 3).join('、')
      return words ? `情绪词（${words}）与其余选项基本不重叠` : '情绪基调与其余选项拉开（本项未标情绪词）'
    },
  },
  {
    label: '能量档',
    pairGap: (a, b) => (a.motionDefaults.energy !== b.motionDefaults.energy ? TASTING_DISTANCE_WEIGHTS.energyMismatch : 0),
    describe: (self, others) => {
      const otherLabels = [...new Set(others.map((other) => ENERGY_LABELS[other.motionDefaults.energy]))]
      return `能量档「${ENERGY_LABELS[self.motionDefaults.energy]}」，其余为「${otherLabels.join('/')}」`
    },
  },
]

/** 全部差异维度标签（固定顺序），axes 恒为它的子集 */
export const TASTING_DIMENSION_LABELS: readonly string[] = DIMENSIONS.map((dim) => dim.label)

/** 风格距离 = 各差异维度贡献之和（权重见 TASTING_DISTANCE_WEIGHTS），对称、确定 */
export function styleDistance(a: StylePreset, b: StylePreset): number {
  return DIMENSIONS.reduce((sum, dim) => sum + dim.pairGap(a, b), 0)
}

// ---- 候选池与贪心选点 ----

function stableNameOrder(a: StylePreset, b: StylePreset): number {
  return a.name.localeCompare(b.name, NAME_COLLATION_LOCALE) || a.id.localeCompare(b.id)
}

/** 候选池 = 推荐 top 24（保序：分数高在前）；不足 count 时按名字稳定序回填到 count */
function buildCandidatePool(brief: string, styles: StylePreset[], count: number): StylePreset[] {
  const byId = new Map(styles.map((style) => [style.id, style]))
  const pool: StylePreset[] = []
  const seen = new Set<string>()
  for (const rec of recommendStyles(brief, styles, CANDIDATE_POOL_SIZE)) {
    const style = byId.get(rec.styleId)
    if (!style || seen.has(style.id)) continue
    pool.push(style)
    seen.add(style.id)
  }
  if (pool.length >= count) return pool
  const backfill = styles.filter((style) => !seen.has(style.id)).sort(stableNameOrder)
  for (const style of backfill) {
    if (pool.length >= count) break
    pool.push(style)
    seen.add(style.id)
  }
  return pool
}

/**
 * 贪心最远点采样：锚点取池首（最高分推荐），之后每轮在剩余候选里取
 * 「到已选集合的最小距离」最大者；并列取池序靠前者（分数高/名字序稳定）。
 */
function selectContrastSet(pool: StylePreset[], count: number): StylePreset[] {
  if (pool.length <= count) return [...pool]
  const selected: StylePreset[] = [pool[0]]
  const remaining = pool.slice(1)
  while (selected.length < count && remaining.length > 0) {
    let bestIndex = 0
    let bestMinDistance = -1
    for (let i = 0; i < remaining.length; i += 1) {
      const minDistance = Math.min(...selected.map((picked) => styleDistance(remaining[i], picked)))
      if (minDistance > bestMinDistance) {
        bestMinDistance = minDistance
        bestIndex = i
      }
    }
    selected.push(remaining.splice(bestIndex, 1)[0])
  }
  return selected
}

// ---- 选项文案 ----

/** axisNote 用的短标签：只挑有立场的值（neutral/balanced/留空无区分度，不进标签） */
const AXIS_NOTE_LABELS: ReadonlyArray<readonly [ImpressionAxis, Record<string, string>]> = [
  ['timeFeel', { nostalgic: '怀旧感', timeless: '永恒感', futuristic: '未来感', retrofuture: '复古未来', contemporary: '当下感' }],
  ['noiseFeel', { quiet: '安静', busy: '热闹' }],
  ['priceFeel', { premium: '高级感', 'playful-cheap': '顽皮平价' }],
  ['edgeFeel', { sharp: '锐利', gentle: '柔和' }],
]

/** 至多 2 个第一眼标签：明度+能量恒在，整行不超过 4 段保持一眼可读 */
const AXIS_NOTE_MAX_IMPRESSION_TOKENS = 2

function buildAxisNote(style: StylePreset): string {
  const tokens: string[] = [luminanceBin(style)]
  const impression = style.firstImpression
  if (impression) {
    for (const [axis, labels] of AXIS_NOTE_LABELS) {
      const label = labels[impression[axis]]
      if (label) tokens.push(label)
      if (tokens.length > AXIS_NOTE_MAX_IMPRESSION_TOKENS) break
    }
  }
  if (tokens.length === 1 && style.mood.length > 0) tokens.push(style.mood[0])
  tokens.push(ENERGY_LABELS[style.motionDefaults.energy])
  return tokens.join('·')
}

function buildContrastReason(self: StylePreset, others: StylePreset[]): string {
  if (others.length === 0) return '本板只有一个选项，无对比维度'
  let best = DIMENSIONS[0]
  let bestTotal = -1
  for (const dim of DIMENSIONS) {
    const total = others.reduce((sum, other) => sum + dim.pairGap(self, other), 0)
    if (total > bestTotal) {
      best = dim
      bestTotal = total
    }
  }
  if (bestTotal <= 0) return '与其余选项量化差异小，更多是气质与笔法的差别'
  return `与其余选项差异最大：${best.describe(self, others)}`
}

function buildAxes(selected: StylePreset[]): string[] {
  return DIMENSIONS.filter((dim) =>
    selected.some((a, i) => selected.slice(i + 1).some((b) => dim.pairGap(a, b) > 0)),
  ).map((dim) => dim.label)
}

/** fablezhidao 式反应引导：淘汰比喜欢诚实、联想暴露基因、放弃暴露排序、说不清的感觉也要说 */
function buildReactionGuide(count: number): string[] {
  return [
    '先说第一眼最想淘汰哪个、为什么——淘汰的理由往往比喜欢的理由更诚实。',
    '哪个让你想到你频道已有的视频？想清楚这次是要延续那种印象，还是要摆脱它。',
    `如果只能留一个方向做完整支片子，其余 ${count - 1} 个里先放弃哪个最不心疼？`,
    '有没有哪个说不出为什么、但想多看两眼的？把那个感觉描述出来，哪怕词不准确。',
    '想象这几个方向出现在推荐流封面里：哪个你自己会点开？',
    '如果全都不对，说出它们共同缺了什么——那就是下一轮候选的搜索方向。',
  ]
}

/**
 * 为一句话简介开一板「品味试吃」：count 个彼此距离最大的迥异方向 + 差异标注 + 反应引导。
 * 同输入同输出；不修改传入的 styles 数组；库存不足 count 时有多少上多少。
 */
export function buildTastingBoard(brief: string, styles: StylePreset[], count: TastingCount = DEFAULT_COUNT): TastingBoard {
  const normalizedBrief = brief.trim()
  const pool = buildCandidatePool(normalizedBrief, styles, count)
  const selected = selectContrastSet(pool, count)
  const options: TastingOption[] = selected.map((style, index) => ({
    styleId: style.id,
    name: style.name,
    category: style.category,
    axisNote: buildAxisNote(style),
    contrastReason: buildContrastReason(style, selected.filter((_, otherIndex) => otherIndex !== index)),
  }))
  return {
    brief: normalizedBrief,
    options,
    axes: buildAxes(selected),
    reactionGuide: buildReactionGuide(count),
  }
}
