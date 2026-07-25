/**
 * 风格库无障碍评级(纯函数、零 IO、零依赖)。
 * 规格来源:docs/research/2026-07-20-无障碍与包容性设计调研.md §8。
 * 两条轴:
 * 1. 对比度轴——WCAG 相对亮度/对比比值(§2.3 公式),primary×bg 按 4.5/3 分档;
 * 2. 色盲轴——Machado 2009 severity=1.0 三型模拟矩阵(线性 RGB 域),
 *    对四组「区分职责色对」做模拟后可分性判定。
 */

export type CvdType = 'protan' | 'deutan' | 'tritan'
export type ContrastGrade = 'AA' | 'AA-large' | 'fail'
export type CvdGrade = 'safe' | 'caution' | 'risky'

export type PaletteLike = { bg: string; primary: string; secondary: string; accent: string[] }

export const CVD_TYPES: readonly CvdType[] = ['protan', 'deutan', 'tritan']

export const CVD_TYPE_LABELS: Record<CvdType, string> = {
  protan: '红色盲(protan)',
  deutan: '绿色盲(deutan)',
  tritan: '蓝色盲(tritan)',
}

/** WCAG 1.4.3:正文/字幕 AA 线 */
export const CONTRAST_AA = 4.5
/** WCAG 1.4.3:大字号(≥18pt 常规 / ≥14pt 粗体)放宽线;也是 1.4.11 非文本 3:1 */
export const CONTRAST_AA_LARGE = 3
/** 报告 §8.3:模拟后 WCAG 比值 <1.2 视为亮度轴塌缩(硬判据) */
export const CVD_HARD_RATIO = 1.2
/** 任务口径:模拟后比值 <1.5 进入「边缘带」(软判据) */
export const CVD_SOFT_RATIO = 1.5
/** 报告 §8.3:模拟后色相差 ≥30°(HSL 近似)仍视为可分的「色相救援」线 */
export const CVD_HUE_RESCUE_DEG = 30

/**
 * Machado, Oliveira & Fernandes 2009 severity=1.0 预计算矩阵(官方表,行主序 3×3)。
 * 必须作用于线性 RGB(R colorspace 2.1-0 的修正口径);每行系数和为 1,灰阶不变。
 */
export const MACHADO_MATRICES: Record<CvdType, readonly number[]> = {
  protan: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deutan: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritan: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
}

// ---------- hex / sRGB / 线性化 ----------

/** 解析 #rgb / #rrggbb 为 0-1 sRGB 通道;非法输入按黑色兜底(schema 层已保证合法,这里只防崩溃) */
function hexToSrgb(hex: string): [number, number, number] {
  const raw = hex.trim().replace(/^#/, '')
  const six = raw.length === 3 ? raw.split('').map((ch) => ch + ch).join('') : raw
  if (!/^[0-9a-fA-F]{6}$/.test(six)) return [0, 0, 0]
  return [
    parseInt(six.slice(0, 2), 16) / 255,
    parseInt(six.slice(2, 4), 16) / 255,
    parseInt(six.slice(4, 6), 16) / 255,
  ]
}

const srgbToLinear = (c: number): number => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const linearToSrgb = (c: number): number => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055)
const clamp01 = (value: number): number => Math.min(1, Math.max(0, value))

function srgbToHex(rgb: [number, number, number]): string {
  return `#${rgb.map((c) => Math.round(clamp01(c) * 255).toString(16).padStart(2, '0')).join('')}`
}

// ---------- WCAG 对比度 ----------

/** WCAG 相对亮度:hex → sRGB/255 → 线性化 → L = 0.2126R + 0.7152G + 0.0722B */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToSrgb(hex).map(srgbToLinear) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG 对比比值 (L1+0.05)/(L2+0.05),自动取亮者为分子,范围 1-21 */
export function contrastRatio(hexA: string, hexB: string): number {
  const la = relativeLuminance(hexA)
  const lb = relativeLuminance(hexB)
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}

/** 对比度分档:primary×bg,4.5 → AA,3 → AA-large(大字号粗体口径),否则 fail */
export function contrastGrade(palette: PaletteLike): ContrastGrade {
  const ratio = contrastRatio(palette.primary, palette.bg)
  if (ratio >= CONTRAST_AA) return 'AA'
  if (ratio >= CONTRAST_AA_LARGE) return 'AA-large'
  return 'fail'
}

// ---------- Machado 色盲模拟 ----------

/** 三型色盲模拟:线性 RGB 上左乘 3×3 矩阵,截断到 [0,1] 后转回 sRGB hex */
export function simulateCvd(hex: string, type: CvdType): string {
  const m = MACHADO_MATRICES[type]
  const [r, g, b] = hexToSrgb(hex).map(srgbToLinear) as [number, number, number]
  const lin: [number, number, number] = [
    m[0] * r + m[1] * g + m[2] * b,
    m[3] * r + m[4] * g + m[5] * b,
    m[6] * r + m[7] * g + m[8] * b,
  ]
  return srgbToHex([linearToSrgb(clamp01(lin[0])), linearToSrgb(clamp01(lin[1])), linearToSrgb(clamp01(lin[2]))])
}

/** HSL 色相(度);近灰(饱和度过低)返回 null——灰没有可依赖的色相 */
function hslHue(hex: string): number | null {
  const [r, g, b] = hexToSrgb(hex)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  if (delta < 0.03) return null
  let hue: number
  if (max === r) hue = ((g - b) / delta) % 6
  else if (max === g) hue = (b - r) / delta + 2
  else hue = (r - g) / delta + 4
  return ((hue * 60) % 360 + 360) % 360
}

/** 两色的环形色相差(度,0-180);任一为近灰时返回 0(无色相可救援) */
export function hueDeltaDeg(hexA: string, hexB: string): number {
  const ha = hslHue(hexA)
  const hb = hslHue(hexB)
  if (ha === null || hb === null) return 0
  const diff = Math.abs(ha - hb)
  return Math.min(diff, 360 - diff)
}

// ---------- 色盲轴评级 ----------

export type CvdPairCheck = {
  /** 模拟后 WCAG 对比比值 */
  ratio: number
  /** 模拟后色相差(度) */
  hueDelta: number
  /** 比值 <1.2 且色相差 <30°:基本不可分 */
  hardCollapse: boolean
  /** 比值 <1.5 且色相差 <30°:边缘(含 hard) */
  softCollapse: boolean
}

export type CvdPairDetail = {
  key: string
  label: string
  colors: [string, string]
  /** 未模拟时的原始对比比值 */
  baseRatio: number
  byType: Record<CvdType, CvdPairCheck>
}

function checkPair(hexA: string, hexB: string, type: CvdType): CvdPairCheck {
  const simA = simulateCvd(hexA, type)
  const simB = simulateCvd(hexB, type)
  const ratio = contrastRatio(simA, simB)
  const hueDelta = hueDeltaDeg(simA, simB)
  const hueCollapsed = hueDelta < CVD_HUE_RESCUE_DEG
  return {
    ratio,
    hueDelta,
    hardCollapse: ratio < CVD_HARD_RATIO && hueCollapsed,
    softCollapse: ratio < CVD_SOFT_RATIO && hueCollapsed,
  }
}

/** 四组区分职责色对(任务口径):主色×背景、次级×背景、强调×背景、强调1×强调2(如有) */
function distinguishPairs(palette: PaletteLike): Array<{ key: string; label: string; colors: [string, string] }> {
  const pairs: Array<{ key: string; label: string; colors: [string, string] }> = [
    { key: 'primary-bg', label: '主色×背景', colors: [palette.primary, palette.bg] },
    { key: 'secondary-bg', label: '次级×背景', colors: [palette.secondary, palette.bg] },
  ]
  const [a0, a1] = palette.accent
  if (a0 !== undefined) pairs.push({ key: 'accent0-bg', label: '强调×背景', colors: [a0, palette.bg] })
  if (a0 !== undefined && a1 !== undefined) pairs.push({ key: 'accent0-accent1', label: '强调1×强调2', colors: [a0, a1] })
  return pairs
}

function evaluatePairs(palette: PaletteLike): CvdPairDetail[] {
  return distinguishPairs(palette).map((pair) => ({
    ...pair,
    baseRatio: contrastRatio(pair.colors[0], pair.colors[1]),
    byType: {
      protan: checkPair(pair.colors[0], pair.colors[1], 'protan'),
      deutan: checkPair(pair.colors[0], pair.colors[1], 'deutan'),
      tritan: checkPair(pair.colors[0], pair.colors[1], 'tritan'),
    },
  }))
}

/**
 * 色盲综合分档:
 * - risky:任一色对在 protan/deutan 模拟下硬塌缩(比值 <1.2 且色相差 <30°);
 * - caution:仅 tritan 硬塌缩(人口 ~0.008%,降一档),或任一色对落入边缘带(<1.5 且色相差 <30°);
 * - safe:其余。
 */
export function cvdGrade(palette: PaletteLike): CvdGrade {
  return gradeFromPairs(evaluatePairs(palette))
}

function gradeFromPairs(pairs: CvdPairDetail[]): CvdGrade {
  let caution = false
  for (const pair of pairs) {
    for (const type of CVD_TYPES) {
      const check = pair.byType[type]
      if (check.hardCollapse && type !== 'tritan') return 'risky'
      if (check.hardCollapse || check.softCollapse) caution = true
    }
  }
  return caution ? 'caution' : 'safe'
}

// ---------- 综合审计 ----------

export type StyleA11yDetails = {
  /** primary×bg 原始比值 */
  textRatio: number
  /** 各 accent×bg 原始比值(非文本 3:1 口径) */
  accentRatios: number[]
  pairs: CvdPairDetail[]
  /** 中文可读说明,UI 可直接罗列 */
  notes: string[]
}

export type StyleA11yReport = {
  contrast: ContrastGrade
  cvdSafe: CvdGrade
  details: StyleA11yDetails
}

const round1 = (value: number): number => Math.round(value * 10) / 10

const CONTRAST_NOTES: Record<ContrastGrade, string> = {
  AA: '达到 WCAG AA(≥4.5:1),字幕与正文可放心使用',
  'AA-large': '仅达大字号档(≥3:1),小字号正文不可读,字幕需 ≥18pt 粗体',
  fail: '低于 3:1,烧录字幕与正文在此风格上不可读',
}

/** 风格无障碍审计:对比度分档 + 三型色盲分档 + 可解释明细(确定性、零 IO) */
export function auditStyleA11y(style: { palette: PaletteLike }): StyleA11yReport {
  const palette = style.palette
  const textRatio = contrastRatio(palette.primary, palette.bg)
  const accentRatios = palette.accent.map((hex) => contrastRatio(hex, palette.bg))
  const pairs = evaluatePairs(palette)
  const contrast = contrastGrade(palette)
  const cvdSafe = gradeFromPairs(pairs)

  const notes: string[] = [`主色×背景对比 ${round1(textRatio)}:1——${CONTRAST_NOTES[contrast]}`]
  accentRatios.forEach((ratio, index) => {
    if (ratio < CONTRAST_AA_LARGE) {
      notes.push(`强调色${palette.accent.length > 1 ? ` ${index + 1}` : ''}×背景对比仅 ${round1(ratio)}:1,低于非文本 3:1(WCAG 1.4.11),图表标记/图标会看不清`)
    }
  })
  let anyCollapse = false
  for (const pair of pairs) {
    for (const type of CVD_TYPES) {
      const check = pair.byType[type]
      if (!check.softCollapse) continue
      anyCollapse = true
      notes.push(
        `「${pair.label}」在${CVD_TYPE_LABELS[type]}模拟下对比 ${round1(check.ratio)}:1、色相差约 ${Math.round(check.hueDelta)}°,${check.hardCollapse ? '基本不可分' : '接近不可分'}`,
      )
    }
  }
  if (!anyCollapse) notes.push('三型色盲模拟下各区分职责色对均可分')

  return { contrast, cvdSafe, details: { textRatio, accentRatios, pairs, notes } }
}
