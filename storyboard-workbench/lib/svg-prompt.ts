/**
 * SVG 素材生成的提示词组装与产物消毒（纯函数层，svg-gen 执行器与测试共用）。
 *
 * 提示词组装镜像 buildImagePrompt 的槽位纪律：
 *   主体段（每镜头可变）→ svgKit 风格段（逐字锁定）→ 色板行 → 工程规范（固定）→ 驳回原因。
 * 风格沉淀边界：svgKit 来自项目 style.json 快照（系列级复用资产），主体描述来自镜头
 * visualPrompt（一次性，不沉淀）——对应「风格可复用、元素不沉淀」的分层模型。
 *
 * 产物消毒（sanitizeSvg）安全与渲染红线：
 * - 剥 markdown 围栏与说明文字，只留首个 <svg> 根元素；
 * - 禁 <script>/<foreignObject>/事件属性/外部 href（SVG 会内联进 Remotion 文档上下文）；
 * - 禁 SMIL <animate*> 与 CSS animation（Remotion 逐帧渲染下不与帧同步，动画由渲染层帧驱动）；
 * - 强制 viewBox 存在且与画幅比例一致（±2% 容差）。
 */

import type { SvgStyleKit } from '@/lib/contracts'

/** 画幅 → viewBox 尺寸（与 lib/render-props.ts compositionDimensions 同表，SVG 用户单位即渲染像素） */
export function svgCanvasOf(aspectRatio: string): { width: number; height: number } {
  if (aspectRatio === '16:9') return { width: 1920, height: 1080 }
  if (aspectRatio === '1:1') return { width: 1080, height: 1080 }
  if (aspectRatio === '4:3') return { width: 1440, height: 1080 }
  if (aspectRatio === '4:5') return { width: 1080, height: 1350 }
  return { width: 1080, height: 1920 }
}

/** 分层约定：渲染层按顶层 <g id> 识别层并编排入场动画，id 词表是生成端与渲染端的共同契约 */
export const SVG_LAYER_CONVENTION = {
  background: 'bg',
  mainPrefix: 'main',
  decoPrefix: 'deco',
  linesPrefix: 'lines',
} as const

/** system prompt：SVG 工程规范（固定逐字，不随镜头变化——生成质量的结构底座） */
export function buildSvgSystemPrompt(): string {
  return `You are a senior vector illustrator who writes production-grade SVG code by hand.

Output contract (hard rules):
1. Output ONLY the raw SVG markup. No markdown fences, no explanations, no XML prolog.
2. Root element: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 W H"> with the exact W H given by the user. No width/height attributes on the root.
3. Structure top-level layers as <g> groups in paint order, each with a semantic id:
   - <g id="bg">: full-bleed background (must cover the whole viewBox; a background rect first).
   - <g id="main-*">: one group per main subject (e.g. id="main-planet"). Keep 1-3 main groups.
   - <g id="deco-*">: decorative motif groups (e.g. id="deco-stars"). Keep 0-4 deco groups.
   - <g id="lines-*">: optional stroke-only linework meant to be draw-animated (paths with stroke, fill="none").
4. Self-contained: no <script>, no <foreignObject>, no <image>, no external href/url() references, no <text> elements (typography is handled by the renderer).
5. NO animation of any kind: no SMIL (<animate>, <animateTransform>), no CSS animations/transitions, no <style> blocks with keyframes. Animation is applied by the host renderer per frame.
6. Prefer semantic primitives (<rect>, <circle>, <ellipse>, <polygon>) over <path> where possible; round path coordinates to 1 decimal; keep total element count under 120.
7. Styling via presentation attributes (fill, stroke, stroke-width, opacity, stroke-linecap, stroke-linejoin). Gradients/filters must be defined in <defs> and referenced by local #id only.
8. Composition: keep a clear focal hierarchy, generous negative space, and leave the bottom 15% visually calm (subtitle safe area).
9. Use ONLY the colors from the given palette line (tints/shades of them are allowed via opacity).`
}

export type SvgPromptInput = {
  /** 镜头画面描述（主体段，一次性） */
  visualPrompt: string
  /** 画幅比例（决定 viewBox） */
  aspectRatio: string
  /** 项目风格快照里的 SVG 风格套件（沉淀层） */
  svgKit?: SvgStyleKit
  /** 素材角色：全画幅场景 / 透明底元素贴纸 */
  assetRole?: 'scene' | 'sticker'
  /** 驳回重做原因（正向化驳回模板产出，逐字进 prompt） */
  rejectionReason?: string
}

/** user prompt 组装：主体段 → 风格段（svgKit 逐字）→ 色板 → 画布 → 分层期望 → 驳回原因 */
export function buildSvgUserPrompt(input: SvgPromptInput): string {
  const { width, height } = svgCanvasOf(input.aspectRatio)
  const role = input.assetRole ?? 'scene'
  const kit = input.svgKit
  const parts: string[] = []

  parts.push(`Subject brief:\n${input.visualPrompt.trim() || 'an abstract composition expressing calm curiosity'}`)

  if (kit?.svgStylePrompt?.trim()) {
    const styleLines = [`Style lock (follow verbatim, style over subject): ${kit.svgStylePrompt.trim()}`]
    if (kit.strokeSpec?.trim()) styleLines.push(`Stroke spec: ${kit.strokeSpec.trim()}`)
    if (kit.gradientPolicy?.trim()) styleLines.push(`Fill & gradient policy: ${kit.gradientPolicy.trim()}`)
    if (kit.motifs?.length) styleLines.push(`Decorative motif pool (pick 1-3, do not invent others): ${kit.motifs.join(', ')}`)
    if (kit.bannedInSvg?.length) styleLines.push(`Never use: ${kit.bannedInSvg.join(', ')}`)
    parts.push(styleLines.join('\n'))
  }

  if (kit?.paletteLine?.trim()) parts.push(`Palette (only these colors): ${kit.paletteLine.trim()}`)

  parts.push(
    role === 'sticker'
      ? `Canvas: viewBox "0 0 ${width} ${height}", transparent background — OMIT the <g id="bg"> group entirely; the subject floats on transparency with 8% padding.`
      : `Canvas: viewBox "0 0 ${width} ${height}", full-bleed scene — the <g id="bg"> group must fully cover the canvas.`,
  )

  if (input.rejectionReason?.trim()) parts.push(`Revision request (fix these while keeping everything else):\n${input.rejectionReason.trim()}`)

  return parts.join('\n\n')
}

// ---------------------------------------------------------------------------
// 产物消毒
// ---------------------------------------------------------------------------

export type SanitizedSvg = {
  svg: string
  warnings: string[]
}

const EVENT_ATTR_RE = /\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi
const EXTERNAL_HREF_RE = /\s(?:xlink:href|href)\s*=\s*(?:"(?!#)[^"]*"|'(?!#)[^']*')/gi
const FENCE_RE = /```(?:svg|xml|html)?/gi

/** 抽取首个 <svg>…</svg> 根元素；找不到时抛错（模型输出彻底跑偏） */
function extractSvgRoot(raw: string): string {
  const cleaned = raw.replace(FENCE_RE, '')
  const start = cleaned.search(/<svg[\s>]/i)
  if (start < 0) throw new Error('模型输出中找不到 <svg> 根元素')
  const end = cleaned.lastIndexOf('</svg>')
  if (end < 0) throw new Error('模型输出中 <svg> 未闭合')
  return cleaned.slice(start, end + '</svg>'.length)
}

/** 按标签名整体剔除（含内容），返回 [结果, 是否剔除过] */
function stripElement(svg: string, tag: string): [string, boolean] {
  const re = new RegExp(`<${tag}[\\s\\S]*?<\\/${tag}>|<${tag}[^>]*\\/>`, 'gi')
  const hit = re.test(svg)
  return [svg.replace(re, ''), hit]
}

/** viewBox 解析：返回 [w, h]，缺失/非法返回 null */
export function parseViewBox(svg: string): [number, number] | null {
  const match = svg.match(/viewBox\s*=\s*["']\s*([\d.+-]+)[\s,]+([\d.+-]+)[\s,]+([\d.+-]+)[\s,]+([\d.+-]+)\s*["']/i)
  if (!match) return null
  const w = Number(match[3])
  const h = Number(match[4])
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null
  return [w, h]
}

/**
 * SVG 消毒主入口：结构抽取 → 危险元素/属性剔除 → 动画剔除 → viewBox 校验。
 * @param raw 模型原始输出
 * @param aspectRatio 期望画幅（viewBox 比例偏差 >2% 时记 warning，不阻断——渲染层 preserveAspectRatio 兜底）
 */
export function sanitizeSvg(raw: string, aspectRatio: string): SanitizedSvg {
  const warnings: string[] = []
  let svg = extractSvgRoot(raw)

  for (const tag of ['script', 'foreignObject', 'style', 'animate', 'animateTransform', 'animateMotion', 'set', 'image']) {
    const [next, hit] = stripElement(svg, tag)
    if (hit) warnings.push(`剔除了 <${tag}> 元素（工程规范禁用）`)
    svg = next
  }

  if (EVENT_ATTR_RE.test(svg)) {
    svg = svg.replace(EVENT_ATTR_RE, '')
    warnings.push('剔除了事件处理属性（on*）')
  }
  EVENT_ATTR_RE.lastIndex = 0

  if (EXTERNAL_HREF_RE.test(svg)) {
    svg = svg.replace(EXTERNAL_HREF_RE, '')
    warnings.push('剔除了外部 href 引用（仅允许 #local 引用）')
  }
  EXTERNAL_HREF_RE.lastIndex = 0

  if (!/xmlns\s*=/.test(svg)) {
    svg = svg.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"')
    warnings.push('补齐了缺失的 xmlns 命名空间')
  }

  const box = parseViewBox(svg)
  if (!box) throw new Error('SVG 缺少合法 viewBox，无法定尺寸')
  const expected = svgCanvasOf(aspectRatio)
  const gotRatio = box[0] / box[1]
  const wantRatio = expected.width / expected.height
  if (Math.abs(gotRatio - wantRatio) / wantRatio > 0.02) {
    warnings.push(`viewBox 比例 ${box[0]}x${box[1]} 与画幅 ${aspectRatio} 偏差超 2%，渲染按 cover 适配`)
  }

  // 根元素上的 width/height 移除（尺寸由渲染容器决定，避免固定像素干扰缩放）
  svg = svg.replace(/(<svg[^>]*?)\s(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*')/gi, '$1').replace(/(<svg[^>]*?)\s(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*')/gi, '$1')

  return { svg: svg.trim(), warnings }
}

/** 顶层图层清单：渲染层与验收界面共用的轻量解析（不依赖 DOM，正则抓根下第一层 <g id>） */
export function listTopLayers(svg: string): string[] {
  const ids: string[] = []
  // 去掉 defs 段避免误抓渐变分组
  const withoutDefs = svg.replace(/<defs[\s\S]*?<\/defs>/gi, '')
  const re = /<g\s[^>]*id\s*=\s*["']([^"']+)["']/gi
  let match: RegExpExecArray | null
  while ((match = re.exec(withoutDefs)) !== null) {
    ids.push(match[1])
  }
  return [...new Set(ids)]
}
