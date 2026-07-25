import type { StylePreset } from '@/lib/contracts'

/**
 * 程序化风格缩略图：用 palette 全量色彩 + category 母题 + lighting 光效层 + texture 颗粒
 * 生成 320×180 的 SVG data URI。
 * - 纯函数、不依赖 DOM、无外部请求；同一风格输入永远得到相同输出（确定性）。
 * - 每个类别有专属构图母题（<g data-motif="…"> 标记），300+ 卡片在网格里可被"扫读"识别。
 * - lighting.model 文本被归类为 5 种光效层之一（<g data-light="…"> 标记）。
 * - texture.grainLevel 档位映射颗粒密度（feTurbulence baseFrequency）与透明度。
 * - mood 首词参与随机种子：同 id 同 mood 稳定，不同风格细节（旋转/位置）有区分度。
 */

export const THUMB_WIDTH = 320
export const THUMB_HEIGHT = 180

export type MotifKind =
  | 'channel'
  | 'studio'
  | 'trend'
  | 'movement'
  | 'illustration'
  | 'print'
  | 'craft'
  | 'science'
  | 'nihon'
  | 'diagram'
  | 'tech'
  | 'culture'
  | 'kids'
  | 'cinema'
  | 'pixel'
  | 'vinyl'
  | 'browser'
  | 'facade'
  | 'artframe'
  | 'lens'
  | 'generic'

/** 类别 → 母题：各搜集类 + 核心类目各有专属构图，未知类别走通用兜底 */
const CATEGORY_MOTIFS: Record<string, MotifKind> = {
  频道基因: 'channel',
  工作室语言: 'studio',
  趋势前沿: 'trend',
  网络美学: 'trend',
  情绪色彩: 'trend',
  设计流派: 'movement',
  设计: 'movement',
  建筑空间: 'facade',
  插画传统: 'illustration',
  插画大师: 'illustration',
  世界插画工艺: 'illustration',
  当代艺术家: 'illustration',
  美术史经典: 'artframe',
  印刷媒介: 'print',
  唱片亚文化: 'vinyl',
  信息设计: 'diagram',
  材质工艺: 'craft',
  'AI原生美学': 'craft',
  科学影像: 'science',
  科幻视觉: 'science',
  博物志: 'science',
  日式美学: 'nihon',
  科教: 'diagram',
  科普: 'diagram',
  科技: 'tech',
  工程: 'tech',
  数字艺术: 'tech',
  当代数字美学: 'tech',
  网站美学: 'browser',
  人文: 'culture',
  文化: 'culture',
  世界文化: 'culture',
  中华美学: 'culture',
  儿童: 'kids',
  绘本传统: 'kids',
  电影: 'cinema',
  影视: 'cinema',
  电影视觉: 'cinema',
  摄影流派: 'cinema',
  摄影拓展: 'lens',
  游戏: 'pixel',
  游戏美术: 'pixel',
}

export function resolveMotifKind(category: string): MotifKind {
  return CATEGORY_MOTIFS[category] ?? 'generic'
}

export type LightMode = 'rim' | 'flat' | 'emissive' | 'single' | 'soft'

/**
 * 把 lighting.model 的自由文本归类为光效层。优先级：轮廓光（逆光剪影）＞平光（无光影
 * 体系）＞自发光（辉光/霓虹）＞单光源（柔光箱/窗光/顶光…）；无信息时给最轻的 soft。
 */
export function resolveLightMode(model: string | undefined): LightMode {
  const text = (model ?? '').trim()
  if (!text) return 'soft'
  if (/逆光|轮廓光|剪影|背光/.test(text)) return 'rim'
  if (/平光|无光|均匀|flat/i.test(text)) return 'flat'
  if (/自发光|辉光|发光|霓虹|荧光|灯箱|glow|neon/i.test(text)) return 'emissive'
  if (/单|柔光|窗光|烛光|射灯|顶光|天光|侧光|主光|三点|棚拍|棚光|布光/.test(text)) return 'single'
  return 'soft'
}

interface ThumbInk {
  bg: string
  primary: string
  secondary: string
  accentA: string
  accentB: string
}

interface MotifFragment {
  defs: string
  body: string
}

const COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/

/** 自定义风格的色值来自用户输入，只放行 hex，异常值回退到确定的中性色 */
function safeColor(value: string | undefined, fallback: string): string {
  if (!value) return fallback
  const trimmed = value.trim()
  return COLOR_PATTERN.test(trimmed) ? trimmed : fallback
}

/** FNV-1a：把 style.id + mood 首词变成稳定的 32 位种子 */
function hashSeed(input: string): number {
  let hash = 0x811c9dc5
  for (let index = 0; index < input.length; index++) {
    hash ^= input.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

/** mulberry32：确定性伪随机序列，只用于母题构图的少量参数抖动 */
function createRng(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** 数值统一保留 1 位小数，保证字符串稳定且紧凑 */
function n(value: number): string {
  return String(Math.round(value * 10) / 10)
}

/* ---------- 构图母题（每个母题都用满 primary/secondary/accentA/accentB 四色） ---------- */

/** 频道基因：圆角视频卡片 + 播放键 + 进度条 + 频道头像与标题条 */
function motifChannel(ink: ThumbInk, rng: () => number): MotifFragment {
  const x = 74 + (rng() - 0.5) * 18
  const y = 26 + (rng() - 0.5) * 10
  const progress = 46 + rng() * 62
  const body = [
    `<rect x="${n(x)}" y="${n(y)}" width="172" height="104" rx="12" fill="${ink.secondary}" opacity="0.3"/>`,
    `<rect x="${n(x)}" y="${n(y)}" width="172" height="104" rx="12" fill="none" stroke="${ink.secondary}" stroke-width="1.5" opacity="0.75"/>`,
    `<circle cx="${n(x + 86)}" cy="${n(y + 44)}" r="21" fill="${ink.accentA}"/>`,
    `<polygon points="${n(x + 80)},${n(y + 33)} ${n(x + 80)},${n(y + 55)} ${n(x + 98)},${n(y + 44)}" fill="${ink.bg}"/>`,
    `<rect x="${n(x + 14)}" y="${n(y + 84)}" width="144" height="5" rx="2.5" fill="${ink.primary}" opacity="0.3"/>`,
    `<rect x="${n(x + 14)}" y="${n(y + 84)}" width="${n(progress)}" height="5" rx="2.5" fill="${ink.accentB}"/>`,
    `<circle cx="${n(x + 14 + progress)}" cy="${n(y + 86.5)}" r="4.5" fill="${ink.accentB}"/>`,
    `<circle cx="${n(x + 12)}" cy="${n(y + 122)}" r="10" fill="${ink.accentB}" opacity="0.9"/>`,
    `<rect x="${n(x + 30)}" y="${n(y + 112)}" width="98" height="8" rx="4" fill="${ink.primary}" opacity="0.8"/>`,
    `<rect x="${n(x + 30)}" y="${n(y + 126)}" width="66" height="8" rx="4" fill="${ink.secondary}" opacity="0.85"/>`,
  ].join('')
  return { defs: '', body }
}

/** 工作室语言：斜切胶片色带 + 齿孔行 + 强调圆点 */
function motifStudio(ink: ThumbInk, rng: () => number): MotifFragment {
  const slant = 44 + rng() * 20
  const x1 = -46 + rng() * 14
  const x2 = 84 + rng() * 12
  const x3 = 176 + rng() * 12
  const band = (x: number, width: number, fill: string, opacity: number) =>
    `<polygon points="${n(x + slant)},0 ${n(x + width + slant)},0 ${n(x + width)},180 ${n(x)},180" fill="${fill}" opacity="${n(opacity)}"/>`
  const holes = [0, 1, 2, 3, 4]
    .map((i) => `<rect x="${n(26 + i * 62)}" y="9" width="13" height="9" rx="2" fill="${ink.primary}" opacity="0.55"/>`)
    .join('')
  const body = [
    band(x1, 112, ink.accentA, 1),
    band(x2, 76, ink.accentB, 0.92),
    band(x3, 128, ink.secondary, 0.8),
    `<line x1="${n(x2 + slant)}" y1="0" x2="${n(x2)}" y2="180" stroke="${ink.primary}" stroke-width="3" opacity="0.85"/>`,
    `<circle cx="${n(x3 + 66)}" cy="52" r="9" fill="${ink.primary}" opacity="0.9"/>`,
    holes,
  ].join('')
  return { defs: '', body }
}

/** 趋势前沿：柔焦渐变色斑 + 高光微粒 */
function motifTrend(ink: ThumbInk, rng: () => number): MotifFragment {
  const blob = (id: string, color: string) =>
    `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="0.95"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`
  const ax = 102 + (rng() - 0.5) * 36
  const ay = 72 + (rng() - 0.5) * 24
  const bx = 224 + (rng() - 0.5) * 36
  const by = 106 + (rng() - 0.5) * 24
  const defs = blob('ta', ink.accentA) + blob('tb', ink.accentB) + blob('tc', ink.secondary)
  const body = [
    `<ellipse cx="${n(ax)}" cy="${n(ay)}" rx="96" ry="80" fill="url(#ta)"/>`,
    `<ellipse cx="${n(bx)}" cy="${n(by)}" rx="90" ry="74" fill="url(#tb)" opacity="0.9"/>`,
    `<ellipse cx="168" cy="42" rx="72" ry="54" fill="url(#tc)" opacity="0.75"/>`,
    `<circle cx="${n(bx - 30)}" cy="${n(ay + 10)}" r="5" fill="${ink.primary}" opacity="0.9"/>`,
    `<circle cx="${n(ax + 18)}" cy="${n(by + 24)}" r="3" fill="${ink.primary}" opacity="0.7"/>`,
  ].join('')
  return { defs, body }
}

/** 设计流派：几何三件套（圆/三角/方）踩在基线上 */
function motifMovement(ink: ThumbInk, rng: () => number): MotifFragment {
  const circleX = 88 + (rng() - 0.5) * 20
  const triangleShift = (rng() - 0.5) * 16
  const squareTilt = (rng() - 0.5) * 14
  const body = [
    `<line x1="26" y1="138" x2="294" y2="138" stroke="${ink.primary}" stroke-width="2.5" opacity="0.6"/>`,
    `<circle cx="${n(circleX)}" cy="92" r="40" fill="${ink.accentA}"/>`,
    `<polygon points="${n(166 + triangleShift)},132 ${n(204 + triangleShift)},58 ${n(242 + triangleShift)},132" fill="${ink.accentB}" opacity="0.95"/>`,
    `<rect x="250" y="92" width="44" height="44" fill="${ink.secondary}" transform="rotate(${n(squareTilt)} 272 114)"/>`,
  ].join('')
  return { defs: '', body }
}

/** 插画传统：有机叶形 + 手绘曲线 + 散点 */
function motifIllustration(ink: ThumbInk, rng: () => number): MotifFragment {
  const dx = (rng() - 0.5) * 16
  const dy = (rng() - 0.5) * 10
  const body = [
    `<path d="M${n(40 + dx)},168 Q150,150 ${n(262 + dx)},70" fill="none" stroke="${ink.secondary}" stroke-width="2" opacity="0.65"/>`,
    `<path d="M${n(84 + dx)},${n(150 + dy)} Q${n(54 + dx)},64 ${n(132 + dx)},34 Q${n(158 + dx)},116 ${n(84 + dx)},${n(150 + dy)} Z" fill="${ink.accentA}"/>`,
    `<path d="M${n(84 + dx)},${n(150 + dy)} Q${n(106 + dx)},96 ${n(130 + dx)},40" fill="none" stroke="${ink.bg}" stroke-width="2.5" opacity="0.55"/>`,
    `<path d="M${n(188 + dx)},158 Q${n(178 + dx)},92 ${n(246 + dx)},66 Q${n(260 + dx)},132 ${n(188 + dx)},158 Z" fill="${ink.accentB}" opacity="0.92"/>`,
    `<circle cx="${n(268 + dx)}" cy="44" r="4" fill="${ink.primary}" opacity="0.85"/>`,
    `<circle cx="${n(288 + dx)}" cy="62" r="2.5" fill="${ink.primary}" opacity="0.7"/>`,
    `<circle cx="${n(252 + dx)}" cy="30" r="2.5" fill="${ink.primary}" opacity="0.7"/>`,
  ].join('')
  return { defs: '', body }
}

/** 印刷媒介：网点底纹 + 双色错版叠印 + 裁切角线 */
function motifPrint(ink: ThumbInk, rng: () => number): MotifFragment {
  const misX = 5 + rng() * 4
  const misY = 4 + rng() * 4
  const defs = `<pattern id="ht" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.7" fill="${ink.primary}" opacity="0.75"/></pattern>`
  const body = [
    `<rect x="40" y="108" width="152" height="52" fill="url(#ht)"/>`,
    `<rect x="72" y="42" width="140" height="86" fill="${ink.accentA}" opacity="0.85"/>`,
    `<rect x="${n(72 + misX)}" y="${n(42 + misY)}" width="140" height="86" fill="${ink.accentB}" opacity="0.6"/>`,
    `<path d="M280,20 h20 M290,10 v20" stroke="${ink.secondary}" stroke-width="1.5" opacity="0.85"/>`,
    `<path d="M280,158 h20 M290,148 v20" stroke="${ink.secondary}" stroke-width="1.5" opacity="0.85"/>`,
  ].join('')
  return { defs, body }
}

/** 材质工艺：黏土胖形 + 缝线虚线描边 + 指压高光 */
function motifCraft(ink: ThumbInk, rng: () => number): MotifFragment {
  const blobX = 94 + (rng() - 0.5) * 20
  const bumpR = 32 + rng() * 8
  const body = [
    `<rect x="${n(blobX + 9)}" y="63" width="132" height="84" rx="40" fill="${ink.secondary}" opacity="0.45"/>`,
    `<circle cx="${n(blobX + 132)}" cy="104" r="${n(bumpR)}" fill="${ink.secondary}" opacity="0.45"/>`,
    `<rect x="${n(blobX)}" y="52" width="132" height="84" rx="40" fill="${ink.accentA}"/>`,
    `<circle cx="${n(blobX + 126)}" cy="94" r="${n(bumpR)}" fill="${ink.accentB}"/>`,
    `<rect x="${n(blobX + 11)}" y="63" width="110" height="62" rx="29" fill="none" stroke="${ink.primary}" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.55"/>`,
    `<circle cx="${n(blobX + 34)}" cy="78" r="12" fill="${ink.primary}" opacity="0.5"/>`,
  ].join('')
  return { defs: '', body }
}

/** 科学影像：同心环 + 中心光晕 + 轨道微粒 */
function motifScience(ink: ThumbInk, rng: () => number): MotifFragment {
  const cx = 160 + (rng() - 0.5) * 26
  const cy = 90 + (rng() - 0.5) * 12
  const defs = `<radialGradient id="glow"><stop offset="0" stop-color="${ink.accentA}" stop-opacity="0.9"/><stop offset="0.55" stop-color="${ink.accentA}" stop-opacity="0.35"/><stop offset="1" stop-color="${ink.accentA}" stop-opacity="0"/></radialGradient>`
  const specks = [0, 1, 2]
    .map(() => {
      const angle = rng() * Math.PI * 2
      const distance = 82 + rng() * 40
      return `<circle cx="${n(cx + Math.cos(angle) * distance)}" cy="${n(cy + Math.sin(angle) * distance * 0.55)}" r="2" fill="${ink.primary}" opacity="0.7"/>`
    })
    .join('')
  const body = [
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="76" fill="url(#glow)"/>`,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="60" fill="none" stroke="${ink.secondary}" stroke-width="1.5" stroke-dasharray="3 5" opacity="0.5"/>`,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="44" fill="none" stroke="${ink.accentB}" stroke-width="1.5" opacity="0.6"/>`,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="24" fill="${ink.accentA}" opacity="0.65"/>`,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="16" fill="${ink.primary}"/>`,
    specks,
  ].join('')
  return { defs, body }
}

/** 日式美学：日轮 + 霞带 + 波浪浪头 + 落款印章 */
function motifNihon(ink: ThumbInk, rng: () => number): MotifFragment {
  const sunX = 206 + (rng() - 0.5) * 30
  const sunY = 60 + (rng() - 0.5) * 12
  const phase = (rng() - 0.5) * 22
  const wave = (y: number, opacity: number) =>
    `<path d="M${n(-24 + phase)},${n(y)} q26,-24 52,0 t52,0 t52,0 t52,0 t52,0 t52,0" fill="none" stroke="${ink.secondary}" stroke-width="2.5" opacity="${n(opacity)}"/>`
  const foam = [0, 1, 2]
    .map((i) => `<circle cx="${n(30 + phase + i * 104 + rng() * 18)}" cy="${n(140 - rng() * 8)}" r="2.5" fill="${ink.primary}" opacity="0.85"/>`)
    .join('')
  const body = [
    `<circle cx="${n(sunX)}" cy="${n(sunY)}" r="42" fill="${ink.accentA}"/>`,
    `<rect x="0" y="${n(sunY + 22)}" width="${THUMB_WIDTH}" height="11" fill="${ink.primary}" opacity="0.16"/>`,
    wave(152, 0.9),
    wave(166, 0.5),
    foam,
    `<rect x="282" y="16" width="22" height="30" rx="3" fill="${ink.accentB}"/>`,
    `<path d="M287,24 h12 M287,31 h12 M293,24 v15" stroke="${ink.bg}" stroke-width="2"/>`,
  ].join('')
  return { defs: '', body }
}

/** 科教/科普：图解框架线——坐标轴 + 折线节点 + 高亮点与标注引线 */
function motifDiagram(ink: ThumbInk, rng: () => number): MotifFragment {
  const lift = (rng() - 0.5) * 20
  const p1 = { x: 58, y: 122 + lift * 0.4 }
  const p2 = { x: 124, y: 88 + lift }
  const p3 = { x: 190, y: 104 - lift * 0.6 }
  const p4 = { x: 258, y: 52 + lift * 0.5 }
  const node = (p: { x: number; y: number }) =>
    `<circle cx="${n(p.x)}" cy="${n(p.y)}" r="4.5" fill="${ink.bg}" stroke="${ink.primary}" stroke-width="2"/>`
  const body = [
    `<path d="M40,20 V148 H292" fill="none" stroke="${ink.secondary}" stroke-width="1.5" opacity="0.55"/>`,
    `<line x1="40" y1="84" x2="292" y2="84" stroke="${ink.secondary}" stroke-width="1" stroke-dasharray="2 6" opacity="0.4"/>`,
    `<path d="M${n(p1.x)},${n(p1.y)} L${n(p2.x)},${n(p2.y)} L${n(p3.x)},${n(p3.y)} L${n(p4.x)},${n(p4.y)}" fill="none" stroke="${ink.primary}" stroke-width="2.5"/>`,
    node(p1),
    node(p2),
    node(p3),
    `<circle cx="${n(p4.x)}" cy="${n(p4.y)}" r="11" fill="none" stroke="${ink.accentA}" stroke-width="1.5" opacity="0.5"/>`,
    `<circle cx="${n(p4.x)}" cy="${n(p4.y)}" r="6.5" fill="${ink.accentA}"/>`,
    `<path d="M${n(p2.x)},${n(p2.y - 8)} V44 H${n(p2.x + 26)}" fill="none" stroke="${ink.accentB}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
    `<rect x="${n(p2.x + 26)}" y="37" width="34" height="14" rx="3" fill="${ink.accentB}" opacity="0.92"/>`,
  ].join('')
  return { defs: '', body }
}

/** 科技/工程：底层网格 + 等距立方体 + 电路走线 */
function motifTech(ink: ThumbInk, rng: () => number): MotifFragment {
  const ox = 182 + (rng() - 0.5) * 26
  const oy = 86 + (rng() - 0.5) * 12
  const grid = [64, 128, 192, 256]
    .map((x) => `<line x1="${x}" y1="18" x2="${x}" y2="162" stroke="${ink.secondary}" stroke-width="1" opacity="0.2"/>`)
    .join('')
    + [56, 112].map((y) => `<line x1="24" y1="${y}" x2="296" y2="${y}" stroke="${ink.secondary}" stroke-width="1" opacity="0.2"/>`).join('')
  const body = [
    grid,
    `<polygon points="${n(ox)},${n(oy - 38)} ${n(ox + 38)},${n(oy - 19)} ${n(ox)},${n(oy)} ${n(ox - 38)},${n(oy - 19)}" fill="${ink.accentA}"/>`,
    `<polygon points="${n(ox - 38)},${n(oy - 19)} ${n(ox)},${n(oy)} ${n(ox)},${n(oy + 46)} ${n(ox - 38)},${n(oy + 27)}" fill="${ink.accentB}" opacity="0.95"/>`,
    `<polygon points="${n(ox + 38)},${n(oy - 19)} ${n(ox)},${n(oy)} ${n(ox)},${n(oy + 46)} ${n(ox + 38)},${n(oy + 27)}" fill="${ink.secondary}"/>`,
    `<path d="M40,140 H96 V116 H148" fill="none" stroke="${ink.primary}" stroke-width="2"/>`,
    `<circle cx="40" cy="140" r="3.5" fill="${ink.primary}"/>`,
    `<circle cx="148" cy="116" r="3.5" fill="${ink.primary}"/>`,
  ].join('')
  return { defs: '', body }
}

/** 人文/文化：双层图案边框 + 角饰菱形 + 中央纹章 */
function motifCulture(ink: ThumbInk, rng: () => number): MotifFragment {
  const mx = 160 + (rng() - 0.5) * 14
  const diamond = (cx: number, cy: number, r: number, fill: string, opacity = 1) =>
    `<polygon points="${n(cx)},${n(cy - r)} ${n(cx + r)},${n(cy)} ${n(cx)},${n(cy + r)} ${n(cx - r)},${n(cy)}" fill="${fill}" opacity="${n(opacity)}"/>`
  const corners = [
    [16, 14],
    [304, 14],
    [16, 166],
    [304, 166],
  ]
    .map(([cx, cy]) => diamond(cx, cy, 8, ink.accentA))
    .join('')
  const frieze = [0, 1, 2, 3, 4, 5].map((i) => diamond(70 + i * 36, 150, 5, ink.secondary, 0.85)).join('')
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7]
    .map((i) => {
      const angle = (Math.PI / 4) * i
      const x1 = mx + Math.cos(angle) * 36
      const y1 = 82 + Math.sin(angle) * 36
      const x2 = mx + Math.cos(angle) * 43
      const y2 = 82 + Math.sin(angle) * 43
      return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${ink.primary}" stroke-width="1.5" opacity="0.7"/>`
    })
    .join('')
  const body = [
    `<rect x="16" y="14" width="288" height="152" fill="none" stroke="${ink.accentB}" stroke-width="2"/>`,
    `<rect x="24" y="22" width="272" height="136" fill="none" stroke="${ink.secondary}" stroke-width="1" opacity="0.6"/>`,
    corners,
    `<circle cx="${n(mx)}" cy="82" r="34" fill="none" stroke="${ink.primary}" stroke-width="2"/>`,
    `<circle cx="${n(mx)}" cy="82" r="19" fill="${ink.accentA}" opacity="0.9"/>`,
    ticks,
    frieze,
  ].join('')
  return { defs: '', body }
}

/** 儿童：太阳与光芒 + 双层山丘 + 云朵与纸屑 */
function motifKids(ink: ThumbInk, rng: () => number): MotifFragment {
  const sunX = 250 + (rng() - 0.5) * 24
  const rays = [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const angle = (Math.PI / 3) * i + 0.3
      return `<line x1="${n(sunX + Math.cos(angle) * 28)}" y1="${n(44 + Math.sin(angle) * 28)}" x2="${n(sunX + Math.cos(angle) * 38)}" y2="${n(44 + Math.sin(angle) * 38)}" stroke="${ink.accentB}" stroke-width="3" stroke-linecap="round"/>`
    })
    .join('')
  const confetti = [0, 1, 2]
    .map((i) => `<circle cx="${n(40 + i * 52 + rng() * 20)}" cy="${n(30 + rng() * 40)}" r="3" fill="${i === 1 ? ink.secondary : ink.primary}" opacity="0.85"/>`)
    .join('')
  const body = [
    `<circle cx="${n(sunX)}" cy="44" r="21" fill="${ink.accentB}"/>`,
    rays,
    `<rect x="56" y="34" width="56" height="17" rx="8.5" fill="${ink.primary}" opacity="0.85"/>`,
    `<circle cx="86" cy="32" r="10" fill="${ink.primary}" opacity="0.85"/>`,
    confetti,
    `<path d="M0,180 Q86,104 180,148 T320,128 L320,180 Z" fill="${ink.accentA}" opacity="0.95"/>`,
    `<path d="M0,180 Q70,142 150,168 T320,158 L320,180 Z" fill="${ink.secondary}" opacity="0.85"/>`,
  ].join('')
  return { defs: '', body }
}

/** 电影/影视：上下遮幅 + 地平线落日 + 远山剪影 + 星点与字幕条 */
function motifCinema(ink: ThumbInk, rng: () => number): MotifFragment {
  const sunX = 190 + (rng() - 0.5) * 60
  const defs = `<radialGradient id="cin"><stop offset="0" stop-color="${ink.accentA}" stop-opacity="0.7"/><stop offset="1" stop-color="${ink.accentA}" stop-opacity="0"/></radialGradient>`
  const body = [
    `<circle cx="${n(sunX)}" cy="108" r="52" fill="url(#cin)"/>`,
    `<circle cx="${n(sunX)}" cy="106" r="24" fill="${ink.accentB}"/>`,
    `<path d="M0,112 L58,86 L104,108 L150,92 L206,112 L320,112 L320,156 L0,156 Z" fill="${ink.secondary}" opacity="0.75"/>`,
    `<line x1="0" y1="112" x2="320" y2="112" stroke="${ink.secondary}" stroke-width="1.5" opacity="0.9"/>`,
    `<circle cx="${n(58 + rng() * 40)}" cy="${n(40 + rng() * 16)}" r="1.8" fill="${ink.primary}" opacity="0.9"/>`,
    `<circle cx="${n(238 + rng() * 40)}" cy="${n(34 + rng() * 18)}" r="1.5" fill="${ink.primary}" opacity="0.8"/>`,
    `<rect x="118" y="142" width="84" height="4" rx="2" fill="${ink.primary}" opacity="0.6"/>`,
    `<rect x="0" y="0" width="${THUMB_WIDTH}" height="24" fill="#05060a" opacity="0.82"/>`,
    `<rect x="0" y="156" width="${THUMB_WIDTH}" height="24" fill="#05060a" opacity="0.82"/>`,
  ].join('')
  return { defs, body }
}

/** 游戏：像素小怪（天线/眼睛/脚垫） + 虚线地面 */
function motifPixel(ink: ThumbInk, rng: () => number): MotifFragment {
  const cell = 16
  const ox = 112 + Math.round((rng() - 0.5) * 3) * cell
  const oy = 38 + Math.round((rng() - 0.5) * 2) * cell
  const at = (col: number, row: number, fill: string, opacity = 1) =>
    `<rect x="${n(ox + col * cell)}" y="${n(oy + row * cell)}" width="${cell}" height="${cell}" fill="${fill}" opacity="${n(opacity)}"/>`
  const bodyCells = [
    [1, 1], [2, 1], [3, 1], [4, 1], [5, 1],
    [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
    [1, 3], [2, 3], [3, 3], [4, 3], [5, 3],
  ]
    .map(([col, row]) => at(col, row, ink.accentA))
    .join('')
  const body = [
    at(1, 0, ink.accentB),
    at(5, 0, ink.accentB),
    bodyCells,
    at(2, 2, ink.bg),
    at(4, 2, ink.bg),
    at(1, 4, ink.secondary),
    at(5, 4, ink.secondary),
    at(0, 4, ink.secondary, 0.6),
    at(6, 4, ink.secondary, 0.6),
    `<line x1="32" y1="${n(oy + 5 * cell + 14)}" x2="288" y2="${n(oy + 5 * cell + 14)}" stroke="${ink.primary}" stroke-width="2.5" stroke-dasharray="8 8"/>`,
  ].join('')
  return { defs: '', body }
}

/** 唱片亚文化：黑胶大盘 + 同心刻纹 + 中心圆标色条 + 唱臂斜线 */
function motifVinyl(ink: ThumbInk, rng: () => number): MotifFragment {
  const cx = 128 + (rng() - 0.5) * 26
  const cy = 92 + (rng() - 0.5) * 12
  const armTilt = 0.9 + (rng() - 0.5) * 0.26
  const pivotX = 282 + (rng() - 0.5) * 12
  const pivotY = 30 + (rng() - 0.5) * 8
  const headX = cx + Math.cos(armTilt) * 44
  const headY = cy - Math.sin(armTilt) * 44
  const grooves = [52, 43, 34]
    .map((r) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" fill="none" stroke="${ink.primary}" stroke-width="1" opacity="0.28"/>`)
    .join('')
  const body = [
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="62" fill="${ink.accentA}"/>`,
    grooves,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="22" fill="${ink.accentB}"/>`,
    `<rect x="${n(cx - 13)}" y="${n(cy - 9)}" width="26" height="4" rx="2" fill="${ink.secondary}"/>`,
    `<rect x="${n(cx - 9)}" y="${n(cy + 4)}" width="18" height="4" rx="2" fill="${ink.secondary}"/>`,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="3.5" fill="${ink.bg}"/>`,
    `<line x1="${n(pivotX)}" y1="${n(pivotY)}" x2="${n(headX)}" y2="${n(headY)}" stroke="${ink.secondary}" stroke-width="3" stroke-linecap="round"/>`,
    `<circle cx="${n(pivotX)}" cy="${n(pivotY)}" r="7" fill="${ink.secondary}"/>`,
    `<circle cx="${n(headX)}" cy="${n(headY)}" r="4" fill="${ink.primary}"/>`,
  ].join('')
  return { defs: '', body }
}

/** 网站美学：浏览器窗框 + 红绿灯圆点 + 地址栏胶囊 + 内容色块与文字条 */
function motifBrowser(ink: ThumbInk, rng: () => number): MotifFragment {
  const x = 52 + (rng() - 0.5) * 14
  const y = 28 + (rng() - 0.5) * 8
  const blockH = 44 + rng() * 22
  const body = [
    `<rect x="${n(x)}" y="${n(y)}" width="216" height="124" rx="10" fill="${ink.bg}" stroke="${ink.secondary}" stroke-width="2"/>`,
    `<line x1="${n(x)}" y1="${n(y + 24)}" x2="${n(x + 216)}" y2="${n(y + 24)}" stroke="${ink.secondary}" stroke-width="1" opacity="0.55"/>`,
    `<circle cx="${n(x + 15)}" cy="${n(y + 12)}" r="4" fill="${ink.accentA}"/>`,
    `<circle cx="${n(x + 29)}" cy="${n(y + 12)}" r="4" fill="${ink.accentB}"/>`,
    `<circle cx="${n(x + 43)}" cy="${n(y + 12)}" r="4" fill="${ink.primary}"/>`,
    `<rect x="${n(x + 58)}" y="${n(y + 6)}" width="146" height="12" rx="6" fill="${ink.secondary}" opacity="0.3"/>`,
    `<rect x="${n(x + 14)}" y="${n(y + 38)}" width="118" height="${n(blockH)}" rx="4" fill="${ink.accentA}" opacity="0.92"/>`,
    `<rect x="${n(x + 144)}" y="${n(y + 38)}" width="58" height="${n(blockH * 0.6)}" rx="4" fill="${ink.accentB}" opacity="0.9"/>`,
    `<rect x="${n(x + 14)}" y="${n(y + 50 + blockH)}" width="150" height="8" rx="4" fill="${ink.primary}" opacity="0.8"/>`,
  ].join('')
  return { defs: '', body }
}

/** 建筑空间：地平线上主副双楼 + 网格窗洞 + 日/月 + 檐口细线 */
function motifFacade(ink: ThumbInk, rng: () => number): MotifFragment {
  const groundY = 150
  const mainH = 92 + rng() * 26
  const subH = 54 + rng() * 22
  const phase = 10 + rng() * 8
  const mainX = 92
  const mainTop = groundY - mainH
  const windows: string[] = []
  for (let row = 0; row < 5; row++) {
    const wy = mainTop + phase + row * 20
    if (wy + 11 > groundY - 8) break
    for (let col = 0; col < 4; col++) {
      windows.push(`<rect x="${n(mainX + 10 + col * 16)}" y="${n(wy)}" width="9" height="11" fill="${ink.bg}" opacity="0.9"/>`)
    }
  }
  const body = [
    `<circle cx="254" cy="44" r="20" fill="${ink.accentB}"/>`,
    `<rect x="182" y="${n(groundY - subH)}" width="54" height="${n(subH)}" fill="${ink.secondary}" opacity="0.92"/>`,
    `<rect x="${n(mainX)}" y="${n(mainTop)}" width="76" height="${n(mainH)}" fill="${ink.accentA}"/>`,
    `<rect x="${n(mainX - 5)}" y="${n(mainTop - 4)}" width="86" height="4" fill="${ink.primary}"/>`,
    windows.join(''),
    `<line x1="20" y1="${groundY}" x2="300" y2="${groundY}" stroke="${ink.primary}" stroke-width="2" opacity="0.65"/>`,
  ].join('')
  return { defs: '', body }
}

/** 美术史经典：双层装裱画框 + 框内主副两笔弧形笔触 + 角落签名短线 */
function motifArtframe(ink: ThumbInk, rng: () => number): MotifFragment {
  const bend = (rng() - 0.5) * 30
  const lift = (rng() - 0.5) * 14
  const body = [
    `<rect x="58" y="22" width="204" height="136" fill="${ink.bg}" stroke="${ink.accentB}" stroke-width="7"/>`,
    `<rect x="70" y="34" width="180" height="112" fill="none" stroke="${ink.primary}" stroke-width="1.5" opacity="0.7"/>`,
    `<path d="M88,${n(118 + lift)} C126,${n(48 + bend)} 196,${n(140 - bend)} 234,${n(64 + lift)}" fill="none" stroke="${ink.accentA}" stroke-width="13" stroke-linecap="round"/>`,
    `<path d="M100,${n(132 + lift * 0.5)} Q160,${n(112 - bend * 0.6)} 222,${n(126 + lift * 0.5)}" fill="none" stroke="${ink.secondary}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M206,140 h26" stroke="${ink.primary}" stroke-width="2" opacity="0.8"/>`,
  ].join('')
  return { defs: '', body }
}

/** 摄影拓展：镜筒圆环 + 六片光圈叶片留中心孔 + 对焦刻度弧 + 高光点 */
function motifLens(ink: ThumbInk, rng: () => number): MotifFragment {
  const cx = 160 + (rng() - 0.5) * 22
  const cy = 90
  const rotate = rng() * 1.04
  const step = Math.PI / 3
  const skew = 0.42
  const outer = 52
  const inner = 20
  const blades = [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = rotate + i * step
      const points = [
        [cx + Math.cos(a) * outer, cy + Math.sin(a) * outer],
        [cx + Math.cos(a + step) * outer, cy + Math.sin(a + step) * outer],
        [cx + Math.cos(a + step + skew) * inner, cy + Math.sin(a + step + skew) * inner],
        [cx + Math.cos(a + skew) * inner, cy + Math.sin(a + skew) * inner],
      ]
        .map(([px, py]) => `${n(px)},${n(py)}`)
        .join(' ')
      return `<polygon points="${points}" fill="${ink.accentA}" stroke="${ink.bg}" stroke-width="1.5"/>`
    })
    .join('')
  const ticks = [0, 1, 2, 3, 4]
    .map((i) => {
      const t = Math.PI + 0.5 + i * 0.3
      return `<line x1="${n(cx + Math.cos(t) * 62)}" y1="${n(cy + Math.sin(t) * 62)}" x2="${n(cx + Math.cos(t) * 70)}" y2="${n(cy + Math.sin(t) * 70)}" stroke="${ink.primary}" stroke-width="1.5" opacity="0.8"/>`
    })
    .join('')
  const arcStart = Math.PI + 0.36
  const arcEnd = Math.PI + 2.06
  const body = [
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="66" fill="none" stroke="${ink.secondary}" stroke-width="3"/>`,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="57" fill="none" stroke="${ink.secondary}" stroke-width="1" opacity="0.6"/>`,
    blades,
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="13" fill="${ink.bg}"/>`,
    `<path d="M${n(cx + Math.cos(arcStart) * 66)},${n(cy + Math.sin(arcStart) * 66)} A66,66 0 0 1 ${n(cx + Math.cos(arcEnd) * 66)},${n(cy + Math.sin(arcEnd) * 66)}" fill="none" stroke="${ink.primary}" stroke-width="1.5" opacity="0.85"/>`,
    ticks,
    `<circle cx="${n(cx - 24)}" cy="${n(cy - 30)}" r="7" fill="${ink.accentB}" opacity="0.92"/>`,
  ].join('')
  return { defs: '', body }
}

/** 通用兜底：取景框 + 圆形焦点 + 版式占位条 */
function motifGeneric(ink: ThumbInk, rng: () => number): MotifFragment {
  const sunX = 232 + (rng() - 0.5) * 20
  const body = [
    `<rect x="14" y="14" width="292" height="152" rx="8" fill="none" stroke="${ink.secondary}" stroke-width="1.5" opacity="0.5"/>`,
    `<circle cx="${n(sunX)}" cy="64" r="30" fill="${ink.accentA}"/>`,
    `<rect x="36" y="52" width="30" height="30" rx="7" fill="${ink.accentB}" opacity="0.9"/>`,
    `<rect x="36" y="104" width="118" height="12" rx="6" fill="${ink.primary}" opacity="0.85"/>`,
    `<rect x="36" y="126" width="84" height="12" rx="6" fill="${ink.secondary}" opacity="0.8"/>`,
  ].join('')
  return { defs: '', body }
}

const MOTIF_RENDERERS: Record<MotifKind, (ink: ThumbInk, rng: () => number) => MotifFragment> = {
  channel: motifChannel,
  studio: motifStudio,
  trend: motifTrend,
  movement: motifMovement,
  illustration: motifIllustration,
  print: motifPrint,
  craft: motifCraft,
  science: motifScience,
  nihon: motifNihon,
  diagram: motifDiagram,
  tech: motifTech,
  culture: motifCulture,
  kids: motifKids,
  cinema: motifCinema,
  pixel: motifPixel,
  vinyl: motifVinyl,
  browser: motifBrowser,
  facade: motifFacade,
  artframe: motifArtframe,
  lens: motifLens,
  generic: motifGeneric,
}

/* ---------- 光效层：lighting.model → 一层径向/线性渐变 ---------- */

function lightLayer(mode: LightMode, ink: ThumbInk): MotifFragment {
  const rect = `<rect width="${THUMB_WIDTH}" height="${THUMB_HEIGHT}" fill="url(#lx)"/>`
  switch (mode) {
    case 'flat':
      // 平光体系没有方向光——保留空标记组，让输出仍可断言光效模式
      return { defs: '', body: `<g data-light="flat"/>` }
    case 'single': {
      const defs =
        `<radialGradient id="lx" cx="0.24" cy="0.16" r="0.95">` +
        `<stop offset="0" stop-color="#ffffff" stop-opacity="0.24"/>` +
        `<stop offset="0.55" stop-color="#ffffff" stop-opacity="0.05"/>` +
        `<stop offset="1" stop-color="#000000" stop-opacity="0.16"/>` +
        `</radialGradient>`
      return { defs, body: `<g data-light="single">${rect}</g>` }
    }
    case 'rim': {
      const defs =
        `<radialGradient id="lx" cx="0.5" cy="0.5" r="0.74">` +
        `<stop offset="0" stop-color="#000000" stop-opacity="0.18"/>` +
        `<stop offset="0.62" stop-color="#000000" stop-opacity="0.02"/>` +
        `<stop offset="0.87" stop-color="#ffffff" stop-opacity="0.16"/>` +
        `<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>` +
        `</radialGradient>`
      return { defs, body: `<g data-light="rim">${rect}</g>` }
    }
    case 'emissive': {
      const defs =
        `<radialGradient id="lx" cx="0.5" cy="0.46" r="0.62">` +
        `<stop offset="0" stop-color="${ink.accentA}" stop-opacity="0.38"/>` +
        `<stop offset="0.6" stop-color="${ink.accentA}" stop-opacity="0.12"/>` +
        `<stop offset="1" stop-color="${ink.accentA}" stop-opacity="0"/>` +
        `</radialGradient>`
      return { defs, body: `<g data-light="emissive">${rect}</g>` }
    }
    case 'soft': {
      const defs =
        `<linearGradient id="lx" x1="0" y1="0" x2="0" y2="1">` +
        `<stop offset="0" stop-color="#ffffff" stop-opacity="0.08"/>` +
        `<stop offset="0.5" stop-color="#ffffff" stop-opacity="0"/>` +
        `</linearGradient>`
      return { defs, body: `<g data-light="soft">${rect}</g>` }
    }
  }
}

/* ---------- 颗粒层：grainLevel 档位 → 噪点密度与透明度 ---------- */

/** 档位越高 baseFrequency 越大（颗粒越密越细碎） */
const GRAIN_FREQUENCY: Record<1 | 2 | 3, string> = { 1: '0.55', 2: '0.8', 3: '1.05' }

function grainLayer(style: StylePreset): MotifFragment {
  const rawLevel = style.texture?.grainLevel ?? 0
  if (rawLevel <= 0) return { defs: '', body: '' }
  const level = (Math.min(3, Math.max(1, Math.round(rawLevel))) as 1 | 2 | 3)
  const configured = style.rendering?.grainOverlayOpacity ?? 0
  const opacity = configured > 0 ? configured : Math.min(0.24, level * 0.07)
  const defs =
    '<filter id="grain" x="0" y="0" width="100%" height="100%">' +
    `<feTurbulence type="fractalNoise" baseFrequency="${GRAIN_FREQUENCY[level]}" numOctaves="2" stitchTiles="stitch"/>` +
    '<feColorMatrix type="saturate" values="0"/>' +
    '</filter>'
  const body = `<rect width="${THUMB_WIDTH}" height="${THUMB_HEIGHT}" filter="url(#grain)" opacity="${opacity}" data-grain="${level}"/>`
  return { defs, body }
}

/* ---------- 主入口 ---------- */

/** 用 palette / category / lighting / texture / mood 生成缩略图 SVG data URI（320×180，确定性输出） */
export function styleThumbDataUri(style: StylePreset): string {
  const ink: ThumbInk = {
    bg: safeColor(style.palette.bg, '#14181b'),
    primary: safeColor(style.palette.primary, '#e8eef1'),
    secondary: safeColor(style.palette.secondary, '#8fa1ab'),
    accentA: safeColor(style.palette.accent[0], '#11a8be'),
    accentB: safeColor(style.palette.accent[1] ?? style.palette.accent[0], '#ffc857'),
  }
  // mood 首词进入种子：同 id 同 mood 输出稳定；mood 不同的风格构图细节自然分化
  const moodWord = style.mood[0]?.trim() ?? ''
  const rng = createRng(hashSeed(`${style.id}::${moodWord}`))
  const motifKind = resolveMotifKind(style.category)
  const motif = MOTIF_RENDERERS[motifKind](ink, rng)
  const light = lightLayer(resolveLightMode(style.lighting?.model), ink)
  const grain = grainLayer(style)

  let defs = motif.defs + light.defs + grain.defs
  let vignetteRect = ''
  const vignette = style.rendering?.vignette ?? 0
  if (vignette > 0) {
    defs +=
      `<radialGradient id="vg" cx="0.5" cy="0.5" r="0.76">` +
      `<stop offset="0.55" stop-color="#000000" stop-opacity="0"/>` +
      `<stop offset="1" stop-color="#000000" stop-opacity="1"/>` +
      `</radialGradient>`
    const opacity = Math.round(Math.min(0.5, vignette * 0.5) * 1000) / 1000
    vignetteRect = `<rect width="${THUMB_WIDTH}" height="${THUMB_HEIGHT}" fill="url(#vg)" opacity="${opacity}"/>`
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${THUMB_WIDTH}" height="${THUMB_HEIGHT}" viewBox="0 0 ${THUMB_WIDTH} ${THUMB_HEIGHT}">` +
    (defs ? `<defs>${defs}</defs>` : '') +
    `<rect width="${THUMB_WIDTH}" height="${THUMB_HEIGHT}" fill="${ink.bg}"/>` +
    `<g data-motif="${motifKind}">${motif.body}</g>` +
    light.body +
    vignetteRect +
    grain.body +
    '</svg>'
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
