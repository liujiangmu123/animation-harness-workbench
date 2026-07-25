/** 与工作台一致的颜色体系:墨色 / 纸白 / 青色强调,深浅两种场景底色交替 */

export const INK = '#14181b'
export const PAPER = '#edf2f3'
export const ACCENT = '#11a8be'
export const FONT_STACK = '"Noto Sans SC","Microsoft YaHei",sans-serif'

export type SceneTheme = {
  dark: boolean
  bg: string
  text: string
  muted: string
  faint: string
  line: string
  panel: string
  /** 项目风格覆盖的强调色,缺省回落到内置 ACCENT */
  accent?: string
  /** 标题类元素的展示字体,缺省继承正文字体栈 */
  displayFont?: string
}

const DARK_THEME: SceneTheme = {
  dark: true,
  bg: INK,
  text: '#f4f8f9',
  muted: 'rgba(244,248,249,0.62)',
  faint: 'rgba(244,248,249,0.38)',
  line: 'rgba(244,248,249,0.14)',
  panel: 'rgba(244,248,249,0.055)',
}

const LIGHT_THEME: SceneTheme = {
  dark: false,
  bg: PAPER,
  text: '#151b1e',
  muted: 'rgba(21,27,30,0.64)',
  faint: 'rgba(21,27,30,0.4)',
  line: 'rgba(21,27,30,0.13)',
  panel: 'rgba(21,27,30,0.05)',
}

export function themeFor(index: number): SceneTheme {
  return index % 2 === 0 ? DARK_THEME : LIGHT_THEME
}

/** 素材铺底时统一使用深色主题的文字体系(配合暗色渐变压底) */
export const MEDIA_THEME = DARK_THEME

function parseHex(color: string): [number, number, number] | null {
  const match = /^#([0-9a-fA-F]{6})$/.exec(color.trim())
  if (!match) return null
  const value = parseInt(match[1], 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

/** #rrggbb 转半透明 rgba;非 hex 颜色放弃透明度原样返回 */
function withAlpha(color: string, alpha: number): string {
  const rgb = parseHex(color)
  if (!rgb) return color
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`
}

/** 相对亮度(0-1),非 hex 视为深色底 */
function luminanceOf(color: string): number {
  const rgb = parseHex(color)
  if (!rgb) return 0
  return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255
}

/** 由项目风格色板构建场景主题:bg 亮度决定深浅,文字系从 primary 派生透明度阶 */
export function themeFromPalette(
  palette: { bg: string; primary: string },
  options: { accent?: string; displayFont?: string } = {},
): SceneTheme {
  return {
    dark: luminanceOf(palette.bg) < 0.5,
    bg: palette.bg,
    text: palette.primary,
    muted: withAlpha(palette.primary, 0.64),
    faint: withAlpha(palette.primary, 0.4),
    line: withAlpha(palette.primary, 0.14),
    panel: withAlpha(palette.primary, 0.055),
    accent: options.accent,
    displayFont: options.displayFont,
  }
}

/** 依据文本长度收缩字号,保证长文在各比例下不溢出;返回 0~1 缩放系数 */
export function fitScale(length: number, comfortable: number, minimum: number): number {
  if (length <= comfortable) return 1
  return Math.max(minimum, Math.sqrt(comfortable / Math.max(1, length)))
}

// ---------- 电影质感层:letterbox 遮幅 / 确定性胶片颗粒 / 字幕安全区(全部纯函数) ----------

/** 遮幅比例:2.39:1(影院与蓝光发行标准 scope 画幅) */
export const LETTERBOX_RATIO = 2.39

/**
 * letterbox 单侧黑边高度(px):可视区高 = width/ratio,余量对半分给上下黑边。
 * 画幅本身已宽于 ratio(黑边算出负值)或输入非法时返回 0(不加遮幅)。
 * 16:9(1920×1080)→ ≈138px/侧,与影院发行遮幅口径一致;竖屏 9:16 会得到很深的黑边,
 * 属刻意的极端风格选择(letterbox 默认关闭,开关权在 style.rendering)。
 */
export function letterboxBarHeight(width: number, height: number, ratio: number = LETTERBOX_RATIO): number {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return 0
  if (!Number.isFinite(ratio) || ratio <= 0) return 0
  return Math.max(0, (height - width / ratio) / 2)
}

/** 字幕基准底边距(占画高 %):与既有 MediaCaption 的 12.5% 完全一致 */
export const CAPTION_BASE_BOTTOM_PCT = 12.5
/** letterbox 开启时字幕距黑边上缘的额外安全余量(占画高 %) */
export const CAPTION_LETTERBOX_MARGIN_PCT = 3

/**
 * 字幕底边距(占画高 %):letterbox 关闭时恒为基准 12.5%(旧渲染不变);
 * 开启时抬到「黑边高度 + 3% 余量」与基准的较大者,保证字幕永不压进黑边。
 */
export function captionBottomPct(width: number, height: number, letterbox: boolean): number {
  if (!letterbox) return CAPTION_BASE_BOTTOM_PCT
  const bar = letterboxBarHeight(width, height)
  const barPct = height > 0 ? (bar / height) * 100 : 0
  return Math.max(CAPTION_BASE_BOTTOM_PCT, barPct + CAPTION_LETTERBOX_MARGIN_PCT)
}

/** 颗粒散列固定种子(任意常数,一经发布不改,保证跨机器逐帧可复现) */
export const GRAIN_BASE_SEED = 0x9e3779b9

/**
 * 帧号 → feTurbulence 种子的确定性散列(xorshift/mix 风格整数搅拌,无 Math.random):
 * 同帧恒同值、相邻帧充分去相关;输出截到 [0,99989] 供 SVG seed 属性使用。
 */
export function grainSeed(frame: number, base: number = GRAIN_BASE_SEED): number {
  const f = Number.isFinite(frame) ? Math.trunc(frame) : 0
  let h = (f ^ base) >>> 0
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b) >>> 0
  h = (h ^ (h >>> 16)) >>> 0
  return h % 99990
}

/** 颗粒纹理保持帧数:同一纹理停 2 帧(30fps → 15Hz 沸腾,胶片颗粒跳动的经济档) */
export const GRAIN_HOLD_FRAMES = 2
/** 颗粒纹理循环池:12 张独立纹理循环(周期 24 帧 ≈0.8s,肉眼不可辨重复),控制唯一贴图数量 */
export const GRAIN_POOL_SIZE = 12

/** 帧号 → 颗粒种子(纯函数):2 帧一换、12 张一循环,跨渲染逐帧可复现 */
export function grainSeedForFrame(frame: number): number {
  const f = Number.isFinite(frame) && frame > 0 ? Math.trunc(frame) : 0
  return grainSeed(Math.trunc(f / GRAIN_HOLD_FRAMES) % GRAIN_POOL_SIZE)
}

/**
 * 胶片颗粒贴图(SVG feTurbulence data URI):baseFrequency 0.9 ≈ 35mm 细颗粒,
 * 由外部传入确定性散列种子实现「颗粒沸腾」;强度经 style.rendering.grainOverlayOpacity
 * (0-1)控制,克制区间 ≈0.1-0.2(超过 0.25 开始吃暗部细节)。
 */
export function grainDataUri(seed: number): string {
  const s = Number.isFinite(seed) ? Math.max(0, Math.trunc(seed)) : 0
  return `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${s}' stitchTiles='stitch'/></filter><rect width='140' height='140' filter='url(%23n)' opacity='0.55'/></svg>")`
}
