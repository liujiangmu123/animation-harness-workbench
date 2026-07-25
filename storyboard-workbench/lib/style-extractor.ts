import { z } from 'zod'
import {
  StylePresetSchema,
  type StyleFeelEntry,
  type StyleNegativeDisciplineEntry,
  type StylePreset,
  type StyleReferenceAnchor,
} from '@/lib/contracts'

/**
 * 从参考图/网站提取风格：纯函数层。
 * - buildExtractionPrompt：视觉模型的系统提示词（要求严格 JSON；支持多图聚合与网站证据注入）
 * - buildExtractionUserText：用户消息文案（按图片数量与证据有无切换措辞）
 * - extractWebsiteEvidence / formatWebsiteEvidence：零依赖解析网页 HTML 里的色值/字体/CSS 变量
 * - parseExtractionResult：容错解析模型输出 → 组装完整 StylePreset（含 12 章 DESIGN.md 与 V3 字段）
 * 不依赖网络与文件系统，网络调用在 app/api/library/styles/extract 路由完成。
 */

// ---------------------------------------------------------------------------
// 提示词
// ---------------------------------------------------------------------------

export const EXTRACTION_USER_TEXT = '请分析这张参考图的视觉风格，并严格按系统约定输出 JSON（不要输出 JSON 之外的任何文字）。'

/** 提示词构建选项：imageCount 控制单图/多图聚合措辞，websiteEvidence 为已格式化的网站抓取证据文本 */
export interface ExtractionPromptOptions {
  imageCount?: number
  websiteEvidence?: string
}

/** 按输入形态生成用户消息文案：单图 / 多图聚合 / 仅网站证据（无图） */
export function buildExtractionUserText(imageCount: number, options: { hasWebsiteEvidence?: boolean } = {}): string {
  if (imageCount <= 0) {
    return '本次没有参考图，请仅依据系统提示中的「网站抓取证据」推断这套视觉风格，并严格按系统约定输出 JSON（不要输出 JSON 之外的任何文字）。证据未覆盖的维度按你的专业判断给出保守推断。'
  }
  if (imageCount === 1) {
    return options.hasWebsiteEvidence
      ? '请结合这张参考图与系统提示中的「网站抓取证据」分析视觉风格，并严格按系统约定输出 JSON（不要输出 JSON 之外的任何文字）。'
      : EXTRACTION_USER_TEXT
  }
  return `这 ${imageCount} 张参考图来自同一套目标风格，请聚合分析它们的共性视觉风格，并严格按系统约定输出 JSON（不要输出 JSON 之外的任何文字）。`
}

/** 多图聚合纪律：只描述跨图稳定共性，防止把单图特例写进风格 */
function buildMultiImageDiscipline(imageCount: number): string {
  return `
多图聚合纪律（本次共 ${imageCount} 张参考图，输出仍是一个 JSON 对象）：
A. 这些图共享同一套目标风格：只提取跨图稳定复现的共性（色板、光线、材质、构图习惯），单张图独有的偶然元素一律不写。
B. colors 优先取「在多张图中都出现或明显同族」的颜色；某张图独有的抢眼色最多降级为 accent，且要在 note 里注明来源不稳。
C. styleSuffix、lightingScript.promptLine、negativeDiscipline 都针对共性写；若某张图与其他图明显不是一套风格，忽略该图并在 description 末尾用一句话说明。
D. 拿不准是否共性的特征（出现于不足半数图片），宁可不写。`
}

/** 网站证据注入块：证据是机器抓取的辅助信号，画面观察优先 */
function buildWebsiteEvidenceSection(evidence: string, hasImages: boolean): string {
  const trust = hasImages
    ? '证据仅作交叉验证：与画面观察冲突时，以画面为准；hex 色值可优先采信证据（它来自站点源码，比目测取色更准）。'
    : '本次没有可看的画面，证据是唯一信息源：色板以证据中的高频色值为主体组装，其余维度（光线/材质/构图）基于证据体现的品牌气质做保守推断，并在 description 中注明「由网站源码推断」。'
  return `
网站抓取证据（来自目标网页 HTML/CSS 的机器解析，可能含噪声）：
${evidence}

证据使用纪律：${trust}`
}

export function buildExtractionPrompt(options: ExtractionPromptOptions = {}): string {
  const imageCount = options.imageCount ?? 1
  const websiteEvidence = options.websiteEvidence?.trim() ?? ''
  const sections = [buildBaseExtractionPrompt()]
  if (imageCount > 1) sections.push(buildMultiImageDiscipline(imageCount))
  if (websiteEvidence) sections.push(buildWebsiteEvidenceSection(websiteEvidence, imageCount > 0))
  return sections.join('\n')
}

function buildBaseExtractionPrompt(): string {
  return `你是一名资深视觉风格分析师，为科普动画工作台服务。用户会给你参考素材（一张或多张参考图，可能附带目标网站的源码线索），你要把它的视觉风格拆解为「可复刻」的结构化描述：换一个主体、按你的描述重新生成，观众仍能认出是同一套风格。

只输出一个 JSON 对象，不要输出任何 JSON 之外的文字、注释或 markdown 围栏。字段与要求：
{
  "name": "中文风格名（3-8 字，有画面感，不带『风格』二字）",
  "nameEn": "英文风格名（Title Case）",
  "category": "类别，从：科普/科教/人文/自然/复古/插画/摄影/设计/通用 中取一",
  "description": "一句话中文描述这套风格的气质与出处（40-80 字）",
  "suitableFor": "适合的科普题材，中文顿号或逗号分隔（如：天文、生态、历史）",
  "colors": [{ "hex": "#RRGGBB", "role": "bg|surface|primary|secondary|accent|text", "note": "中文用途注释" }],
  "mood": ["中文情绪词"],
  "mediumClaim": "一句英文媒介宣称：这套画面假装自己是什么媒介（如 gouache illustration on textured paper）",
  "fonts": { "display": "标题字体建议（中文可用系统字族名）", "body": "正文字体建议" },
  "firstImpression": { "oneLiner": "第一眼 3 秒内的整体感，中文一句话", "priceFeel": "premium|neutral|playful-cheap|", "noiseFeel": "quiet|balanced|busy|", "timeFeel": "nostalgic|timeless|futuristic|retrofuture|", "edgeFeel": "sharp|balanced|gentle|", "promptWords": "对应英文提示词短语" },
  "temperature": { "axis": "warm|neutral|cool|mixed", "register": "格调一词（如 scholarly-cool / cozy-warm）", "kelvinHint": "色温提示如 3200K，仅光线可信的具象风格填写，否则留空", "promptWords": "英文短语" },
  "surface": { "finish": "matte|eggshell|satin|gloss|mixed", "tactileWord": "触觉隐喻（中文，如 冷压水彩纸/磨砂塑料）", "imperfection": "表面瑕疵特征（中文）", "promptWords": "英文短语" },
  "texture": { "heroTexture": "主材质（中文）", "secondary": ["次要材质"], "grainLevel": 0, "grainPromptWord": "颗粒的英文提示词", "edgeQuality": "边缘品质（中文，如 干净矢量边/湿边水痕）", "agingLevel": "做旧程度（中文，可空）" },
  "lighting": { "model": "光线模型（中文，如 单侧柔光/平光无投影）", "shadow": "阴影处理（中文）", "gradeName": "调色风格名" },
  "lightingScript": { "keySource": "主光源（英文）", "direction": "光的方向（英文）", "quality": "soft|hard|mixed|flat|", "fillAndShadow": "辅光与阴影（英文）", "rim": "轮廓光（英文）", "atmosphere": "空气氛围（英文）", "contrastRatio": "明暗比（英文，如 gentle 2:1）", "promptLine": "以上八维压缩成一行英文，可逐字进 prompt" },
  "composition": { "density": "sparse|balanced|dense", "notes": "构图特征中文描述：视线动线、留白比例、网格感、字幕安全区可行性" },
  "referenceAnchors": [{ "term": "有名有姓的流派/媒介/工艺/年代锚点（英文）", "type": "medium|process|movement|era|filmStock|camera|deceasedArtist|genre|place", "strength": "primary|secondary", "legality": "safe|caution|avoid", "contentLeak": "该锚点会渗漏什么内容偏好（中文）" }],
  "styleSuffix": "英文风格后缀，60-90 词：逗号分隔的短语序列，依次覆盖媒介宣称、色板关键词（带 hex）、材质、光线、构图、质感收尾，可直接逐字拼进图像生成 prompt",
  "negativeDiscipline": [{ "avoid": "要避免的英文词", "insteadSay": "正向替代的英文说法", "severity": "hard" }],
  "feelLexicon": [{ "feel": "中文感觉词", "channel": "color|light|surface|composition|combo", "promptPhrase": "对应英文词组", "avoidWords": ["易引起漂移的英文词"] }],
  "bannedWords": ["生成时需程序化剔除的英文词"],
  "forbidden": ["中文禁止项，写清为什么"],
  "consistencyRecipe": "中文一段话：批量生成如何保持一致（不变项重申、同批冻结模型参数、参考图策略）",
  "motionDefaults": { "energy": "calm|medium|high", "easePersona": "缓动人格建议（中文）", "entranceStyle": "入场倾向（中文）", "transitionStyle": "转场倾向（中文）", "notes": "运动备注" },
  "svgKit": { "svgStylePrompt": "面向『LLM 手写 SVG 代码』的英文风格描述 60-120 词：把这套风格翻译成矢量图形语言——造型几何（geometric/organic/rounded）、图形词汇、边角处理、色彩策略、留白密度；不写光影摄影词（bokeh/grain/lens），写图形结构词", "strokeSpec": "线条规格英文短语（如 no strokes filled shapes only / uniform 2px rounded strokes）", "gradientPolicy": "渐变与质感策略英文（如 flat solid fills only / one subtle same-hue linear gradient allowed）", "motifs": ["该风格的装饰母题英文词组 2-4 个（如 scattered tiny stars）"], "bannedInSvg": ["SVG 里最容易破坏该风格的画法英文 3-5 个（如 drop shadows）"] }
}

分析纪律：
1. colors 输出 8-12 个，hex 必须是从图中实际取色的 6 位十六进制；bg、primary、secondary 三个角色必须出现，accent 给 1-2 个。
2. styleSuffix 只描述风格，不描述图中具体内容主体（不要把图里的猫、建筑、人物写进去）；60-90 个英文单词。svgKit.svgStylePrompt 同理只写风格不写主体，且必须是矢量图形语言（造型/线条/色块），不是摄影光影语言。
3. negativeDiscipline 恰好 3 条，写「这套风格最容易被画错的方向」，每条必配正向替代 insteadSay。
4. referenceAnchors 给 1-3 个，primary 至多 1 个；在世艺术家与商业 IP 一律不写，改用媒介/工艺/流派/年代锚点。
5. 所有枚举字段严格取给定值之一；没把握的可选枚举填空字符串。
6. 温度轴 axis 与构图密度 density 必须给出明确判断；firstImpression.oneLiner 必须是人话而不是术语堆砌。
7. 只输出 JSON 对象本身。`
}

// ---------------------------------------------------------------------------
// 网站证据解析（零依赖：正则抓 HTML/内联 CSS 的色值、字体、CSS 变量与元信息）
// ---------------------------------------------------------------------------

/** 网站抓取证据的结构化结果：全部字段可空，空结果代表页面解析不出可用信号 */
export interface WebsiteEvidence {
  /** 页面标题（<title>） */
  title: string
  /** meta description */
  description: string
  /** meta theme-color */
  themeColor: string
  /** CSS 自定义属性中的颜色（变量名 → hex），保序取前 24 条 */
  cssVariables: Array<{ name: string; hex: string }>
  /** 页面内出现的 hex/rgb 颜色按出现频次降序，最多 24 条 */
  colorFrequency: Array<{ hex: string; count: number }>
  /** font-family 声明中的字体族（去重保序，最多 12 条） */
  fontFamilies: string[]
}

const GENERIC_FONT_KEYWORDS = new Set([
  'inherit', 'initial', 'unset', 'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui',
  'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'math', 'emoji', 'fangsong',
  '-apple-system', 'blinkmacsystemfont',
])

/** rgb()/rgba() 转 hex；分量越界或不完整时返回空串 */
function rgbToHex(body: string): string {
  const parts = body.split(/[\s,/]+/).filter(Boolean).slice(0, 3)
  if (parts.length < 3) return ''
  const channels: number[] = []
  for (const part of parts) {
    const value = part.endsWith('%') ? Math.round((parseFloat(part) / 100) * 255) : Math.round(parseFloat(part))
    if (!Number.isFinite(value) || value < 0 || value > 255) return ''
    channels.push(value)
  }
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
}

/** 匹配 8/6/3 位 hex：8 位裁掉透明度通道，3 位交给 normalizeHex 扩展 */
function collectHexColors(source: string): string[] {
  const result: string[] = []
  for (const match of source.matchAll(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)) {
    const token = match[1].length === 8 ? `#${match[1].slice(0, 6)}` : `#${match[1]}`
    const hex = normalizeHex(token)
    if (hex) result.push(hex)
  }
  for (const match of source.matchAll(/rgba?\(([^)]+)\)/g)) {
    const hex = rgbToHex(match[1])
    if (hex) result.push(hex)
  }
  return result
}

/** 从 HTML 文本抓风格证据：色值频次、CSS 颜色变量、字体族、标题与主题色。纯函数，不发网络请求。 */
export function extractWebsiteEvidence(html: string): WebsiteEvidence {
  const title = html.match(/<title[^>]*>([^<]{0,300})<\/title>/i)?.[1]?.trim() ?? ''
  const description =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']{0,400})["']/i)?.[1]?.trim() ??
    html.match(/<meta[^>]+content=["']([^"']{0,400})["'][^>]+name=["']description["']/i)?.[1]?.trim() ??
    ''
  const themeColorRaw =
    html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']{0,50})["']/i)?.[1]?.trim() ??
    html.match(/<meta[^>]+content=["']([^"']{0,50})["'][^>]+name=["']theme-color["']/i)?.[1]?.trim() ??
    ''
  const themeColor = normalizeHex(themeColorRaw) || (themeColorRaw.startsWith('rgb') ? rgbToHex(themeColorRaw.replace(/^rgba?\(|\)$/g, '')) : '')

  // CSS 颜色变量：--name: <hex|rgb>（含内联 <style> 与 style="" 属性）
  const cssVariables: Array<{ name: string; hex: string }> = []
  const seenVariables = new Set<string>()
  for (const match of html.matchAll(/--([a-zA-Z0-9_-]{1,60})\s*:\s*(#[0-9a-fA-F]{3,8}\b|rgba?\([^)]+\))/g)) {
    const hex = collectHexColors(match[2])[0] ?? ''
    if (!hex || seenVariables.has(match[1])) continue
    seenVariables.add(match[1])
    cssVariables.push({ name: `--${match[1]}`, hex })
    if (cssVariables.length >= 24) break
  }

  // 全文色值频次：不做黑白过滤（纯白/纯黑可能就是设计主色），按频次降序交给模型自行判断主次
  const frequency = new Map<string, number>()
  for (const hex of collectHexColors(html)) {
    frequency.set(hex, (frequency.get(hex) ?? 0) + 1)
  }
  const colorFrequency = [...frequency.entries()]
    .map(([hex, count]) => ({ hex, count }))
    .sort((a, b) => b.count - a.count || a.hex.localeCompare(b.hex))
    .slice(0, 24)

  // 字体族：font-family 声明逐个拆分，剔除通用族关键字与 var() 引用。
  // 开头允许（可能被 JSON 转义的）引号：带引号的字体名只取首个（主字体是最强信号），未加引号的字体列表整段捕获后按逗号拆分。
  const fontFamilies: string[] = []
  const seenFonts = new Set<string>()
  for (const match of html.matchAll(/font-family\s*:\s*(?:\\?["'])?([^;{}<>"'\\]{1,200})/gi)) {
    for (const rawName of match[1].split(',')) {
      const name = rawName.trim().replace(/\s*!important$/i, '').trim()
      if (!name || name.startsWith('var(') || GENERIC_FONT_KEYWORDS.has(name.toLowerCase())) continue
      const key = name.toLowerCase()
      if (seenFonts.has(key)) continue
      seenFonts.add(key)
      fontFamilies.push(name)
      if (fontFamilies.length >= 12) break
    }
    if (fontFamilies.length >= 12) break
  }

  return { title, description, themeColor, cssVariables, colorFrequency, fontFamilies }
}

/** 证据是否值得注入提示词：至少要有颜色或字体信号，光有标题没意义 */
export function hasUsableWebsiteEvidence(evidence: WebsiteEvidence): boolean {
  return evidence.colorFrequency.length > 0 || evidence.cssVariables.length > 0 || evidence.fontFamilies.length > 0
}

/** 把结构化证据格式化为提示词注入文本（buildExtractionPrompt 的 websiteEvidence 参数） */
export function formatWebsiteEvidence(evidence: WebsiteEvidence, options: { url?: string } = {}): string {
  const lines: string[] = []
  if (options.url) lines.push(`- 页面地址：${options.url}`)
  if (evidence.title) lines.push(`- 页面标题：${evidence.title}`)
  if (evidence.description) lines.push(`- 页面描述：${evidence.description}`)
  if (evidence.themeColor) lines.push(`- 声明的主题色 theme-color：${evidence.themeColor}`)
  if (evidence.cssVariables.length) {
    lines.push(`- CSS 颜色变量（变量名暗示用途）：${evidence.cssVariables.map((entry) => `${entry.name}=${entry.hex}`).join('，')}`)
  }
  if (evidence.colorFrequency.length) {
    lines.push(`- 源码色值按频次：${evidence.colorFrequency.map((entry) => `${entry.hex}×${entry.count}`).join('，')}`)
  }
  if (evidence.fontFamilies.length) {
    lines.push(`- 字体族声明：${evidence.fontFamilies.join('，')}`)
  }
  return lines.join('\n')
}

// ---------------------------------------------------------------------------
// 模型输出的容错 schema（每个字段都能在缺失/类型错误时退回默认值）
// ---------------------------------------------------------------------------

const LooseString = z.string().catch('')
const LooseStringArray = z.array(z.string().catch('')).catch([])

const RawColorSchema = z
  .object({ hex: LooseString, role: LooseString, note: LooseString })
  .catch({ hex: '', role: '', note: '' })

const RawFirstImpressionSchema = z.object({
  oneLiner: LooseString,
  priceFeel: z.enum(['premium', 'neutral', 'playful-cheap', '']).catch(''),
  noiseFeel: z.enum(['quiet', 'balanced', 'busy', '']).catch(''),
  timeFeel: z.enum(['nostalgic', 'timeless', 'futuristic', 'retrofuture', '']).catch(''),
  edgeFeel: z.enum(['sharp', 'balanced', 'gentle', '']).catch(''),
  promptWords: LooseString,
})

const RawTemperatureSchema = z.object({
  axis: z.enum(['warm', 'neutral', 'cool', 'mixed']).catch('neutral'),
  register: LooseString,
  kelvinHint: LooseString,
  promptWords: LooseString,
})

const RawSurfaceSchema = z.object({
  finish: z.enum(['matte', 'eggshell', 'satin', 'gloss', 'mixed']).catch('matte'),
  tactileWord: LooseString,
  imperfection: LooseString,
  promptWords: LooseString,
})

const RawTextureSchema = z.object({
  heroTexture: LooseString,
  secondary: LooseStringArray,
  grainLevel: z.coerce.number().int().min(0).max(3).catch(0),
  grainPromptWord: LooseString,
  edgeQuality: LooseString,
  agingLevel: LooseString,
})

const RawLightingSchema = z.object({ model: LooseString, shadow: LooseString, gradeName: LooseString })

const RawLightingScriptSchema = z.object({
  keySource: LooseString,
  direction: LooseString,
  quality: z.enum(['soft', 'hard', 'mixed', 'flat', '']).catch(''),
  fillAndShadow: LooseString,
  rim: LooseString,
  atmosphere: LooseString,
  contrastRatio: LooseString,
  promptLine: LooseString,
})

const RawCompositionSchema = z.object({
  density: z.enum(['sparse', 'balanced', 'dense']).catch('balanced'),
  notes: LooseString,
})

const RawAnchorSchema = z
  .object({
    term: LooseString,
    type: z
      .enum(['medium', 'process', 'movement', 'era', 'filmStock', 'camera', 'deceasedArtist', 'genre', 'place'])
      .catch('genre'),
    strength: z.enum(['primary', 'secondary']).catch('secondary'),
    legality: z.enum(['safe', 'caution', 'avoid']).catch('safe'),
    contentLeak: LooseString,
  })
  .catch({ term: '', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '' })

const RawNegativeSchema = z
  .object({ avoid: LooseString, insteadSay: LooseString, severity: z.enum(['hard', 'soft']).catch('hard') })
  .catch({ avoid: '', insteadSay: '', severity: 'hard' })

const RawFeelSchema = z
  .object({
    feel: LooseString,
    channel: z.enum(['color', 'light', 'surface', 'composition', 'combo']).catch('combo'),
    promptPhrase: LooseString,
    avoidWords: LooseStringArray,
  })
  .catch({ feel: '', channel: 'combo', promptPhrase: '', avoidWords: [] })

const RawMotionDefaultsSchema = z.object({
  energy: z.enum(['calm', 'medium', 'high']).catch('medium'),
  easePersona: LooseString,
  entranceStyle: LooseString,
  transitionStyle: LooseString,
  notes: LooseString,
})

const RawSvgKitSchema = z
  .object({
    svgStylePrompt: LooseString,
    strokeSpec: LooseString,
    gradientPolicy: LooseString,
    motifs: LooseStringArray,
    bannedInSvg: LooseStringArray,
  })
  .catch({ svgStylePrompt: '', strokeSpec: '', gradientPolicy: '', motifs: [], bannedInSvg: [] })

const RawExtractionSchema = z.object({
  name: LooseString,
  nameEn: LooseString,
  category: LooseString,
  description: LooseString,
  suitableFor: LooseString,
  colors: z.array(RawColorSchema).catch([]),
  mood: LooseStringArray,
  mediumClaim: LooseString,
  fonts: z.object({ display: LooseString, body: LooseString }).catch({ display: '', body: '' }),
  firstImpression: RawFirstImpressionSchema.catch(RawFirstImpressionSchema.parse({})),
  temperature: RawTemperatureSchema.catch(RawTemperatureSchema.parse({})),
  surface: RawSurfaceSchema.catch(RawSurfaceSchema.parse({})),
  texture: RawTextureSchema.catch(RawTextureSchema.parse({})),
  lighting: RawLightingSchema.catch(RawLightingSchema.parse({})),
  lightingScript: RawLightingScriptSchema.catch(RawLightingScriptSchema.parse({})),
  composition: RawCompositionSchema.catch(RawCompositionSchema.parse({})),
  referenceAnchors: z.array(RawAnchorSchema).catch([]),
  styleSuffix: LooseString,
  negativeDiscipline: z.array(RawNegativeSchema).catch([]),
  feelLexicon: z.array(RawFeelSchema).catch([]),
  bannedWords: LooseStringArray,
  forbidden: LooseStringArray,
  consistencyRecipe: LooseString,
  motionDefaults: RawMotionDefaultsSchema.catch(RawMotionDefaultsSchema.parse({})),
  eraArtifacts: LooseStringArray,
  svgKit: RawSvgKitSchema.catch(RawSvgKitSchema.parse({})),
})

type RawExtraction = z.infer<typeof RawExtractionSchema>

// ---------------------------------------------------------------------------
// 文本与颜色工具
// ---------------------------------------------------------------------------

/** 剥掉 markdown 围栏与 JSON 前后的说明性杂文，只留首个 { 到末个 } 之间的载荷 */
function extractJsonPayload(raw: string): string {
  const text = raw.trim()
  const first = text.indexOf('{')
  const last = text.lastIndexOf('}')
  if (first === -1 || last <= first) return text
  return text.slice(first, last + 1)
}

const HEX6_PATTERN = /^#[0-9a-fA-F]{6}$/
const HEX3_PATTERN = /^#([0-9a-fA-F]{3})$/

/** 归一化 hex：6 位保留（统一大写），3 位扩展成 6 位；其他一律视为非法返回空串 */
function normalizeHex(value: string): string {
  const trimmed = value.trim()
  if (HEX6_PATTERN.test(trimmed)) return trimmed.toUpperCase()
  const short = trimmed.match(HEX3_PATTERN)
  if (short) return `#${short[1].split('').map((ch) => ch + ch).join('')}`.toUpperCase()
  return ''
}

const KNOWN_ROLES = new Set(['bg', 'surface', 'primary', 'secondary', 'accent', 'text'])

interface NamedColor {
  hex: string
  role: string
  note: string
}

/** 剔除非法 hex、归一化角色名、去重，最多保留 16 条 */
function normalizeColors(colors: RawExtraction['colors']): NamedColor[] {
  const seen = new Set<string>()
  const result: NamedColor[] = []
  for (const entry of colors) {
    const hex = normalizeHex(entry.hex)
    if (!hex) continue
    const role = entry.role.trim().toLowerCase()
    const normalizedRole = KNOWN_ROLES.has(role) ? role : ''
    const key = `${normalizedRole}:${hex}`
    if (seen.has(key)) continue
    seen.add(key)
    result.push({ hex, role: normalizedRole, note: entry.note.trim() })
    if (result.length >= 16) break
  }
  return result
}

function channelValues(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ]
}

function luminance(hex: string): number {
  const [r, g, b] = channelValues(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function saturation(hex: string): number {
  const [r, g, b] = channelValues(hex)
  return Math.max(r, g, b) - Math.min(r, g, b)
}

interface AssembledPalette {
  bg: string
  primary: string
  secondary: string
  accent: string[]
}

/** 按角色映射色板；缺角色时按亮度/饱和度推断兜底（bg 取最暗、primary 取最亮、accent 取最艳） */
function assemblePalette(colors: NamedColor[]): AssembledPalette {
  const byRole = (role: string) => colors.filter((color) => color.role === role)
  const sortedByLuminance = [...colors].sort((a, b) => luminance(a.hex) - luminance(b.hex))

  const bg = byRole('bg')[0]?.hex ?? sortedByLuminance[0].hex
  const primary =
    byRole('primary')[0]?.hex ?? byRole('text')[0]?.hex ?? sortedByLuminance[sortedByLuminance.length - 1].hex
  const secondary =
    byRole('secondary')[0]?.hex ??
    byRole('surface')[0]?.hex ??
    sortedByLuminance[Math.floor(sortedByLuminance.length / 2)].hex

  let accent = byRole('accent').map((color) => color.hex).slice(0, 2)
  if (accent.length === 0) {
    // 兜底取最艳色：允许与 secondary 重合（艳色强调比退化成主色更符合「强调」语义）
    const used = new Set([bg, primary])
    const candidate = [...colors]
      .filter((color) => !used.has(color.hex))
      .sort((a, b) => saturation(b.hex) - saturation(a.hex))[0]
    accent = [candidate?.hex ?? primary]
  }
  return { bg, primary, secondary, accent }
}

/** 生成 URL 安全 slug；中文名等提炼不出字符时退回 extracted */
function slugify(nameEn: string, name: string): string {
  const base = (nameEn || name)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
    .replace(/-+$/g, '')
  return base || 'extracted'
}

// ---------------------------------------------------------------------------
// DESIGN.md 生成（12 章，结构对齐内置风格，含审计关键词「字幕安全区」「禁止项」）
// ---------------------------------------------------------------------------

const PRICE_FEEL_LABELS: Record<string, string> = { premium: '贵感', neutral: '中性', 'playful-cheap': '活泼平价' }
const NOISE_FEEL_LABELS: Record<string, string> = { quiet: '安静', balanced: '均衡', busy: '热闹' }
const TIME_FEEL_LABELS: Record<string, string> = { nostalgic: '怀旧', timeless: '恒久', futuristic: '未来', retrofuture: '复古未来' }
const EDGE_FEEL_LABELS: Record<string, string> = { sharp: '锐利', balanced: '均衡', gentle: '柔和' }
const DENSITY_LABELS: Record<string, string> = { sparse: '疏朗（大留白）', balanced: '均衡', dense: '密集（高信息密度）' }
const AXIS_LABELS: Record<string, string> = { warm: '暖', neutral: '中性', cool: '冷', mixed: '冷暖混合' }
const FINISH_LABELS: Record<string, string> = { matte: '哑光 matte', eggshell: '蛋壳光 eggshell', satin: '缎光 satin', gloss: '亮光 gloss', mixed: '混合 mixed' }

interface DesignInput {
  name: string
  nameEn: string
  description: string
  extraction: RawExtraction
  colors: NamedColor[]
  styleSuffix: string
  paletteLine: string
  negativePrompt: string
  forbidden: string[]
  negativeDiscipline: StyleNegativeDisciplineEntry[]
  referenceAnchors: StyleReferenceAnchor[]
  feelLexicon: StyleFeelEntry[]
  consistencyRecipe: string
  fonts: { display: string; body: string }
}

function buildDesignMarkdown(input: DesignInput): string {
  const { extraction, colors } = input
  const fi = extraction.firstImpression
  const impressionTags = [
    fi.priceFeel && `价格感：${PRICE_FEEL_LABELS[fi.priceFeel] ?? fi.priceFeel}`,
    fi.noiseFeel && `噪度：${NOISE_FEEL_LABELS[fi.noiseFeel] ?? fi.noiseFeel}`,
    fi.timeFeel && `时间感：${TIME_FEEL_LABELS[fi.timeFeel] ?? fi.timeFeel}`,
    fi.edgeFeel && `边缘感：${EDGE_FEEL_LABELS[fi.edgeFeel] ?? fi.edgeFeel}`,
  ].filter(Boolean)

  const colorRows = colors.map(
    (color) => `| ${color.role || '—'} | ${color.hex} | ${color.note || '—'} |`,
  )

  const anchorLines = input.referenceAnchors.length
    ? input.referenceAnchors.map(
        (anchor) =>
          `- ${anchor.term}（${anchor.type} / ${anchor.strength} / ${anchor.legality}）${anchor.contentLeak ? `：内容渗漏——${anchor.contentLeak}` : ''}`,
      )
    : ['- 本次提取未识别出有名有姓的稳定锚点，复刻以色板与材质描述为准']

  const feelLines = input.feelLexicon.map(
    (entry) =>
      `- ${entry.feel}（${entry.channel}）→ \`${entry.promptPhrase}\`${entry.avoidWords.length ? `（避开：${entry.avoidWords.join(', ')}）` : ''}`,
  )

  const forbiddenLines = [
    ...input.forbidden.map((item) => `- ${item}`),
    ...input.negativeDiscipline.map(
      (entry) => `- 避免 ${entry.avoid}${entry.insteadSay ? `（改说：${entry.insteadSay}）` : ''}`,
    ),
    '- 禁止生成乱码文字与错误品牌标识',
    '- 禁止水印与签名',
  ]

  const ls = extraction.lightingScript
  const texture = extraction.texture

  return `# 视觉规范：${input.name}

> 本风格由参考图自动提取生成${input.nameEn ? ` · ${input.nameEn}` : ''}。

## 风格宣言

${input.description}

- 第一眼：${fi.oneLiner || '（模型未给出，一句话概括请在入库后补写）'}
${extraction.mediumClaim ? `- 媒介宣称：${extraction.mediumClaim}` : '- 媒介宣称：以提示词后缀首句为准'}

## 第一眼定位

- 一句话：${fi.oneLiner || '—'}
${impressionTags.length ? impressionTags.map((tag) => `- ${tag}`).join('\n') : '- 四轴档位：本次提取未给出明确立场'}
${fi.promptWords ? `- 提示词短语：${fi.promptWords}` : ''}

## 色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
${colorRows.join('\n')}

- 色板取自参考图实际取色；强调色一次只服务一个语义焦点，避免多点齐亮
- 大面积铺色优先 bg 与 surface 角色，正文对比度向 primary 靠拢

## 字体

- 标题：${input.fonts.display}
- 正文：${input.fonts.body}
- 读数与坐标优先等宽数字，避免跳动

## 构图与版式

- 密度：${DENSITY_LABELS[extraction.composition.density]}
${extraction.composition.notes ? `- ${extraction.composition.notes}` : '- 主体清晰居于视觉焦点，辅助元素沿视线动线排布'}
- 字幕安全区：底部 12% 高度留空，两侧各留 6% 边距

## 材质与表面

${texture.heroTexture ? `- 主材质：${texture.heroTexture}${texture.secondary.filter(Boolean).length ? `；次要材质：${texture.secondary.filter(Boolean).join('、')}` : ''}` : '- 主材质：以表面处理与颗粒档位为准'}
- 表面处理：${FINISH_LABELS[extraction.surface.finish]}${extraction.surface.tactileWord ? `；触感隐喻：${extraction.surface.tactileWord}` : ''}
${extraction.surface.imperfection ? `- 瑕疵特征：${extraction.surface.imperfection}` : ''}
- 颗粒档位：${texture.grainLevel}/3${texture.grainPromptWord ? `（${texture.grainPromptWord}）` : ''}
${texture.edgeQuality ? `- 边缘品质：${texture.edgeQuality}` : ''}
${extraction.surface.promptWords ? `- 提示词短语：${extraction.surface.promptWords}` : ''}

## 光线脚本

${extraction.lighting.model ? `- 光线模型：${extraction.lighting.model}${extraction.lighting.shadow ? `；阴影：${extraction.lighting.shadow}` : ''}${extraction.lighting.gradeName ? `；调色：${extraction.lighting.gradeName}` : ''}` : '- 光线模型：以下方八维光谱为准'}
${ls.keySource ? `- 主光源：${ls.keySource}${ls.direction ? `｜方向：${ls.direction}` : ''}${ls.quality ? `｜软硬：${ls.quality}` : ''}` : ''}
${ls.fillAndShadow ? `- 辅光与阴影：${ls.fillAndShadow}${ls.rim ? `｜轮廓光：${ls.rim}` : ''}` : ''}
${ls.atmosphere ? `- 氛围：${ls.atmosphere}${ls.contrastRatio ? `｜明暗比：${ls.contrastRatio}` : ''}` : ''}
${ls.promptLine ? `- 逐字锁定行：${ls.promptLine}` : '- 逐字锁定行：待首批校准图验收后补写'}

## 温度与格调

- 暖冷轴：${AXIS_LABELS[extraction.temperature.axis]}${extraction.temperature.register ? `；格调：${extraction.temperature.register}` : ''}${extraction.temperature.kelvinHint ? `；色温提示：${extraction.temperature.kelvinHint}` : ''}
${extraction.temperature.promptWords ? `- 提示词短语：${extraction.temperature.promptWords}` : '- 提示词短语：以复刻钥匙章节的后缀为准'}

## 参照锚点

${anchorLines.join('\n')}

## 复刻钥匙（图像生成提示词修饰段）

${input.styleSuffix}

- 色板行：${input.paletteLine}
- 负面提示：${input.negativePrompt}
${feelLines.length ? `\n感觉词典（上游写画面提示词时查表）：\n\n${feelLines.join('\n')}` : ''}

## 一致性规程

${input.consistencyRecipe}

## 禁止项

${forbiddenLines.join('\n')}
`
    .replace(/\n{3,}/g, '\n\n')
}

// ---------------------------------------------------------------------------
// 主装配
// ---------------------------------------------------------------------------

const MIN_VALID_COLORS = 3
const DEFAULT_DISPLAY_FONT = '思源黑体 Medium'
const DEFAULT_BODY_FONT = '思源黑体 / Noto Sans SC'
const DEFAULT_CONSISTENCY_RECIPE =
  '同批生成冻结同一模型、尺寸与质量参数；每张图逐字重申 styleSuffix 与色板行，不做同义词改写；修改单图时声明 change only the subject, keep palette, lighting and texture the same；跨批次以首批验收图作为风格参考图。'

function compileNegativePrompt(entries: StyleNegativeDisciplineEntry[]): string {
  const parts = entries.map((entry) => {
    const phrase = entry.avoid.trim()
    return /^no\s/i.test(phrase) ? phrase : `no ${phrase}`
  })
  for (const required of ['no text', 'no watermark']) {
    if (!parts.some((part) => part.toLowerCase().includes(required))) parts.push(required)
  }
  return parts.join(', ')
}

/** styleSuffix 缺失时的兜底编译：把各维度英文短语拼成可用后缀，保证 promptKit 过审计 */
function compileFallbackSuffix(extraction: RawExtraction, paletteLine: string): string {
  const fragments = [
    extraction.mediumClaim,
    paletteLine.replace(/^Palette:\s*/, 'palette of '),
    extraction.surface.promptWords,
    extraction.texture.grainPromptWord,
    extraction.lightingScript.promptLine,
    extraction.temperature.promptWords,
    extraction.firstImpression.promptWords,
  ]
    .map((item) => item.trim())
    .filter(Boolean)
  return fragments.join(', ') || 'clean flat illustration style, balanced composition, restrained palette, soft even lighting'
}

/**
 * 容错解析视觉模型输出并组装完整 StylePreset。
 * @param raw 模型原始输出（可能带 markdown 围栏或说明性杂文）
 * @param options.now 时间戳注入点（测试用，缺省 Date.now()）——id 带 base36 时间戳后缀防撞
 */
export function parseExtractionResult(raw: string, options: { now?: number } = {}): StylePreset {
  let data: unknown
  try {
    data = JSON.parse(extractJsonPayload(raw))
  } catch {
    throw new Error('视觉模型输出不是有效 JSON，无法解析为风格草稿')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('视觉模型输出不是 JSON 对象，无法解析为风格草稿')
  }
  const extraction = RawExtractionSchema.parse(data)

  const colors = normalizeColors(extraction.colors)
  if (colors.length < MIN_VALID_COLORS) {
    throw new Error(`提取结果的合法 hex 颜色不足 ${MIN_VALID_COLORS} 个（实际 ${colors.length} 个），无法组装色板`)
  }
  const palette = assemblePalette(colors)

  const name = extraction.name.trim() || '未命名提取风格'
  const nameEn = extraction.nameEn.trim()
  const now = options.now ?? Date.now()
  const id = `custom-${slugify(nameEn, name)}-${now.toString(36)}`

  const paletteLine = `Palette: ${colors.map((color) => (color.role ? `${color.role} ${color.hex}` : color.hex)).join(', ')}`

  // 一个风格只允许 1 个 primary 锚点：保留首个，其余降级为 secondary
  let primarySeen = false
  const referenceAnchors: StyleReferenceAnchor[] = extraction.referenceAnchors
    .filter((anchor) => anchor.term.trim())
    .slice(0, 3)
    .map((anchor) => {
      const strength = anchor.strength === 'primary' && !primarySeen ? 'primary' : 'secondary'
      if (anchor.strength === 'primary') primarySeen = true
      return { ...anchor, term: anchor.term.trim(), strength }
    })

  const negativeDiscipline: StyleNegativeDisciplineEntry[] = extraction.negativeDiscipline
    .filter((entry) => entry.avoid.trim())
    .slice(0, 5)
    .map((entry) => ({ ...entry, avoid: entry.avoid.trim(), insteadSay: entry.insteadSay.trim() }))

  const feelLexicon: StyleFeelEntry[] = extraction.feelLexicon
    .filter((entry) => entry.feel.trim() && entry.promptPhrase.trim())
    .slice(0, 6)
    .map((entry) => ({
      ...entry,
      feel: entry.feel.trim(),
      promptPhrase: entry.promptPhrase.trim(),
      avoidWords: entry.avoidWords.map((word) => word.trim()).filter(Boolean),
    }))

  const styleSuffix = extraction.styleSuffix.trim() || compileFallbackSuffix(extraction, paletteLine)
  const negativePrompt = compileNegativePrompt(negativeDiscipline)
  const bannedWords = extraction.bannedWords.map((word) => word.trim()).filter(Boolean)
  if (bannedWords.length === 0) bannedWords.push('watermark')

  // SVG 风格套件：模型产出优先（矢量图形语言最准），svgStylePrompt 为空时不落字段——
  // applyStyleToProject 会用 compileSvgKit 从其余字段现场编译兜底
  const rawSvgKit = extraction.svgKit
  const svgStylePrompt = rawSvgKit.svgStylePrompt.trim()
  const svgKit = svgStylePrompt
    ? {
        svgStylePrompt,
        paletteLine: `background ${palette.bg}, primary ${palette.primary}, secondary ${palette.secondary}, accent ${palette.accent.join(' / ')}`,
        strokeSpec: rawSvgKit.strokeSpec.trim(),
        gradientPolicy: rawSvgKit.gradientPolicy.trim(),
        motifs: rawSvgKit.motifs.map((item) => item.trim()).filter(Boolean).slice(0, 6),
        bannedInSvg: rawSvgKit.bannedInSvg.map((item) => item.trim()).filter(Boolean).slice(0, 8),
      }
    : undefined

  const forbidden = extraction.forbidden.map((item) => item.trim()).filter(Boolean)
  const consistencyRecipe = extraction.consistencyRecipe.trim() || DEFAULT_CONSISTENCY_RECIPE
  const description = extraction.description.trim() || extraction.firstImpression.oneLiner.trim() || '从参考图提取的自定义风格'
  const fonts = {
    display: extraction.fonts.display.trim() || DEFAULT_DISPLAY_FONT,
    body: extraction.fonts.body.trim() || DEFAULT_BODY_FONT,
  }

  const texture = extraction.texture
  const hasTexture =
    Boolean(texture.heroTexture.trim() || texture.grainPromptWord.trim() || texture.edgeQuality.trim() || texture.agingLevel.trim()) ||
    texture.secondary.some((item) => item.trim()) ||
    texture.grainLevel > 0
  const lighting = extraction.lighting
  const hasLighting = Boolean(lighting.model.trim() || lighting.shadow.trim() || lighting.gradeName.trim())

  const design = buildDesignMarkdown({
    name,
    nameEn,
    description,
    extraction,
    colors,
    styleSuffix,
    paletteLine,
    negativePrompt,
    forbidden,
    negativeDiscipline,
    referenceAnchors,
    feelLexicon,
    consistencyRecipe,
    fonts,
  })

  return StylePresetSchema.parse({
    id,
    name,
    nameEn,
    category: extraction.category.trim() || '通用',
    description,
    suitableFor: extraction.suitableFor.trim(),
    palette,
    fonts,
    mood: extraction.mood.map((word) => word.trim()).filter(Boolean).slice(0, 8),
    forbidden,
    motionDefaults: {
      energy: extraction.motionDefaults.energy,
      easePersona: extraction.motionDefaults.easePersona.trim(),
      entranceStyle: extraction.motionDefaults.entranceStyle.trim(),
      transitionStyle: extraction.motionDefaults.transitionStyle.trim(),
      notes: extraction.motionDefaults.notes.trim(),
    },
    mediumClaim: extraction.mediumClaim.trim(),
    ...(hasTexture
      ? {
          texture: {
            heroTexture: texture.heroTexture.trim(),
            secondary: texture.secondary.map((item) => item.trim()).filter(Boolean),
            grainLevel: texture.grainLevel,
            grainPromptWord: texture.grainPromptWord.trim(),
            edgeQuality: texture.edgeQuality.trim(),
            agingLevel: texture.agingLevel.trim(),
          },
        }
      : {}),
    ...(hasLighting
      ? { lighting: { model: lighting.model.trim(), shadow: lighting.shadow.trim(), gradeName: lighting.gradeName.trim() } }
      : {}),
    eraArtifacts: extraction.eraArtifacts.map((item) => item.trim()).filter(Boolean),
    promptKit: { styleSuffix, negativePrompt, paletteLine, bannedWords },
    ...(svgKit ? { svgKit } : {}),
    firstImpression: extraction.firstImpression,
    temperature: extraction.temperature,
    surface: extraction.surface,
    referenceAnchors,
    lightingScript: extraction.lightingScript,
    feelLexicon,
    negativeDiscipline,
    consistencyRecipe,
    design,
    builtIn: false,
  })
}
