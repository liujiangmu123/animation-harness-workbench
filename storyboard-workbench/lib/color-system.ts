import type { Project, Shot } from '@/lib/contracts'

/**
 * 色彩系统:单镜配色体检 + 全片色彩弧线的纯函数层(无 IO、无副作用)。
 * 理论底座见 docs/research/2026-07-20-色彩心理学与影视色彩调研.md:
 * - 60-30-10 面积纪律(行业启发式,原则 #20)与 Romano《超人总动员》「每场戏压缩到 3-4 个主色」(原则 #14);
 * - 强调色唯一:Itten 面积/数量对比——越亮越饱和的颜色应占越小面积(原则 #16/#17);
 * - 皮克斯色彩脚本:全片色彩弧线映射情绪弧线,低谷「抽色不换色相」(原则 #8/#10);
 * - 情绪主旋钮是明度与饱和度:亮→愉悦、饱和→唤醒(Valdez & Mehrabian,基石一)。
 */

export type ColorTone = 'warm' | 'cool' | 'neutral'
export type ColorLevel = 'error' | 'warn' | 'info'

export type ColorWord = {
  /** 词面:中文按子串最长优先匹配;英文(含空格短语)按词边界匹配,大小写不敏感 */
  word: string
  /** 近似色相角 0-360;无彩色(黑白灰银)为 null */
  hue: number | null
  tone: ColorTone
  /** 近似 hex,供色彩弧线渲染;中英同义词刻意共用同一 hex(禁词同族判定也依赖这一点) */
  hex: string
}

export type ColorMention = ColorWord

export type ShotColorAnalysis = {
  /** 去重保序的颜色词命中 */
  mentions: ColorMention[]
  /** 暖冷多数决:warm 多为 warm、cool 多为 cool,平手或无命中为 neutral(中性词不投票) */
  dominantTone: ColorTone
  colorCount: number
}

export type ColorArcEntry = {
  /** 1 起、按分镜表当前顺序 */
  shotSequence: number
  /** 首个颜色词的 hex;无颜色词时回退 styleBg,再无则 null(UI 画斜纹占位) */
  swatch: string | null
  tone: ColorTone
  /** 宽容读取 shot.science.narrativeRole,缺失则不带 */
  narrativeRole?: string
  /** UI 补充字段:格宽 ∝ durationSec */
  durationSec: number
  /** UI 补充字段:hover 列出全部颜色词 */
  words: string[]
}

export type ColorFinding = {
  id: string
  level: ColorLevel
  /** 1 起、按分镜表当前顺序;全片级发现不带 */
  shotSequence?: number
  title: string
  detail: string
}

export type ColorStats = {
  /** 提到 ≥1 个颜色词的镜头占比(0-1,两位小数) */
  colorfulShotRatio: number
  /** 平均每镜颜色词数(两位小数) */
  avgColorCount: number
  /** 暖色词占全部颜色词的比例(0-1,两位小数;中性词计入分母) */
  warmRatio: number
  /** 色彩弧线中不同 swatch 的数量(不含 null) */
  arcVariety: number
}

export type ColorReport = { findings: ColorFinding[]; stats: ColorStats }

/** lintColors 的风格参数:StylePreset 与 ProjectStyleMeta 都可结构化赋值 */
export type ColorSystemStyle = {
  palette?: { bg?: string } | null
  promptKit?: { bannedWords?: string[] } | null
}

// ---------------------------------------------------------------------------
// 词表
// ---------------------------------------------------------------------------

/**
 * 中英文颜色词表(77 词)。取词纪律:
 * - 单字词只保留色彩义压倒性的「红橙黄绿蓝紫黑」;易误伤的家族用双字词
 *   (金色≠金属、银色≠银河、粉色≠粉末、灰色≠灰尘、白色≠蛋白质、青色≠青蛙);
 * - 「深浅暖冷荧光」修饰以复合词收录,匹配时最长优先,避免「深红」被拆成「红」。
 */
export const COLOR_WORDS: ReadonlyArray<ColorWord> = [
  // —— 中文·暖 ——
  { word: '红', hue: 0, tone: 'warm', hex: '#e03131' },
  { word: '深红', hue: 355, tone: 'warm', hex: '#9c1f2e' },
  { word: '橙红', hue: 15, tone: 'warm', hex: '#e8590c' },
  { word: '酒红', hue: 350, tone: 'warm', hex: '#7f2a3a' },
  { word: '粉红', hue: 340, tone: 'warm', hex: '#f783ac' },
  { word: '粉色', hue: 340, tone: 'warm', hex: '#f8a5c2' },
  { word: '品红', hue: 320, tone: 'warm', hex: '#d6336c' },
  { word: '荧光粉', hue: 330, tone: 'warm', hex: '#ff6ec7' },
  { word: '橙', hue: 30, tone: 'warm', hex: '#f08c00' },
  { word: '橘色', hue: 28, tone: 'warm', hex: '#f76707' },
  { word: '琥珀', hue: 42, tone: 'warm', hex: '#f59f00' },
  { word: '金色', hue: 45, tone: 'warm', hex: '#d4a017' },
  { word: '黄', hue: 52, tone: 'warm', hex: '#fcc419' },
  { word: '暖黄', hue: 48, tone: 'warm', hex: '#ffd43b' },
  { word: '米色', hue: 40, tone: 'warm', hex: '#ede0c8' },
  { word: '棕色', hue: 25, tone: 'warm', hex: '#8d5524' },
  { word: '褐色', hue: 22, tone: 'warm', hex: '#6d4c41' },
  { word: '暖灰', hue: null, tone: 'warm', hex: '#a8a29e' },
  // —— 中文·冷 ——
  { word: '绿', hue: 125, tone: 'cool', hex: '#2f9e44' },
  { word: '墨绿', hue: 150, tone: 'cool', hex: '#0b5345' },
  { word: '浅绿', hue: 120, tone: 'cool', hex: '#8ce99a' },
  { word: '荧光绿', hue: 110, tone: 'cool', hex: '#39ff14' },
  { word: '青色', hue: 180, tone: 'cool', hex: '#0c8599' },
  { word: '青绿', hue: 168, tone: 'cool', hex: '#12b886' },
  { word: '湖蓝', hue: 195, tone: 'cool', hex: '#15aabf' },
  { word: '天蓝', hue: 205, tone: 'cool', hex: '#4dabf7' },
  { word: '蓝', hue: 220, tone: 'cool', hex: '#1971c2' },
  { word: '深蓝', hue: 222, tone: 'cool', hex: '#1864ab' },
  { word: '浅蓝', hue: 208, tone: 'cool', hex: '#a5d8ff' },
  { word: '藏青', hue: 225, tone: 'cool', hex: '#24344d' },
  { word: '靛蓝', hue: 245, tone: 'cool', hex: '#4263eb' },
  { word: '紫', hue: 275, tone: 'cool', hex: '#7048e8' },
  { word: '冷灰', hue: null, tone: 'cool', hex: '#9aa5b1' },
  // —— 中文·无彩 ——
  { word: '黑', hue: null, tone: 'neutral', hex: '#111111' },
  { word: '白色', hue: null, tone: 'neutral', hex: '#f8f9fa' },
  { word: '雪白', hue: null, tone: 'neutral', hex: '#f4f8fb' },
  { word: '灰色', hue: null, tone: 'neutral', hex: '#868e96' },
  { word: '银色', hue: null, tone: 'neutral', hex: '#c0c4c9' },
  // —— 英文·warm ——
  { word: 'red', hue: 0, tone: 'warm', hex: '#e03131' },
  { word: 'dark red', hue: 355, tone: 'warm', hex: '#9c1f2e' },
  { word: 'crimson', hue: 348, tone: 'warm', hex: '#dc143c' },
  { word: 'scarlet', hue: 8, tone: 'warm', hex: '#f03e3e' },
  { word: 'coral', hue: 12, tone: 'warm', hex: '#ff7f50' },
  { word: 'orange', hue: 30, tone: 'warm', hex: '#f08c00' },
  { word: 'amber', hue: 42, tone: 'warm', hex: '#ffbf00' },
  { word: 'gold', hue: 45, tone: 'warm', hex: '#d4a017' },
  { word: 'golden', hue: 45, tone: 'warm', hex: '#d4a017' },
  { word: 'yellow', hue: 52, tone: 'warm', hex: '#fcc419' },
  { word: 'beige', hue: 40, tone: 'warm', hex: '#ede0c8' },
  { word: 'ivory', hue: 48, tone: 'warm', hex: '#f6f1e1' },
  { word: 'brown', hue: 25, tone: 'warm', hex: '#8d5524' },
  { word: 'pink', hue: 340, tone: 'warm', hex: '#f783ac' },
  { word: 'neon pink', hue: 330, tone: 'warm', hex: '#ff6ec7' },
  { word: 'magenta', hue: 320, tone: 'warm', hex: '#d6336c' },
  // —— 英文·cool ——
  { word: 'green', hue: 125, tone: 'cool', hex: '#2f9e44' },
  { word: 'dark green', hue: 140, tone: 'cool', hex: '#1e5e3e' },
  { word: 'light green', hue: 120, tone: 'cool', hex: '#8ce99a' },
  { word: 'neon green', hue: 110, tone: 'cool', hex: '#39ff14' },
  { word: 'emerald', hue: 145, tone: 'cool', hex: '#0ca678' },
  { word: 'teal', hue: 180, tone: 'cool', hex: '#0c8599' },
  { word: 'turquoise', hue: 174, tone: 'cool', hex: '#2dd4bf' },
  { word: 'cyan', hue: 190, tone: 'cool', hex: '#22b8cf' },
  { word: 'sky blue', hue: 205, tone: 'cool', hex: '#4dabf7' },
  { word: 'blue', hue: 220, tone: 'cool', hex: '#1971c2' },
  { word: 'dark blue', hue: 222, tone: 'cool', hex: '#1864ab' },
  { word: 'light blue', hue: 208, tone: 'cool', hex: '#a5d8ff' },
  { word: 'navy', hue: 225, tone: 'cool', hex: '#24344d' },
  { word: 'navy blue', hue: 225, tone: 'cool', hex: '#24344d' },
  { word: 'indigo', hue: 245, tone: 'cool', hex: '#4263eb' },
  { word: 'purple', hue: 275, tone: 'cool', hex: '#7048e8' },
  { word: 'violet', hue: 268, tone: 'cool', hex: '#7950f2' },
  { word: 'lavender', hue: 265, tone: 'cool', hex: '#b197fc' },
  // —— 英文·neutral ——
  { word: 'black', hue: null, tone: 'neutral', hex: '#111111' },
  { word: 'white', hue: null, tone: 'neutral', hex: '#f8f9fa' },
  { word: 'gray', hue: null, tone: 'neutral', hex: '#868e96' },
  { word: 'grey', hue: null, tone: 'neutral', hex: '#868e96' },
  { word: 'silver', hue: null, tone: 'neutral', hex: '#c0c4c9' },
]

export const TONE_LABELS: Record<ColorTone, string> = { warm: '暖', cool: '冷', neutral: '中性' }

/** 强调系词:用于 accent-everywhere 检测(荧光/发光/glow/neon 一族),不算颜色词本身 */
export const ACCENT_EMPHASIS_WORDS: ReadonlyArray<string> = [
  '荧光',
  '发光',
  '霓虹',
  'glow',
  'glowing',
  'neon',
  'fluorescent',
  'luminous',
]

// —— 阈值(全部导出,便于测试与 UI 引用) ——
/** 规则 a:单镜颜色词数上限(> 即报) */
export const COLOR_OVERLOAD_MAX = 4
/** 规则 b:强调词镜头占比阈值(≥ 即报) */
export const ACCENT_EVERYWHERE_RATIO = 0.7
/** 规则 b:最少镜头数——单镜项目谈不上「到处都是」 */
export const ACCENT_MIN_SHOTS = 2
/** 规则 d:同一 swatch 占比阈值(≥ 即报) */
export const ARC_FLATLINE_RATIO = 0.8
/** 规则 d:最少镜头数——镜头太少时「弧线平直」是常态,不值得报 */
export const ARC_FLATLINE_MIN_SHOTS = 5
/** 规则 e:禁词同族判定的色相容差(度,环形距离) */
export const PALETTE_CONFLICT_HUE_TOLERANCE = 15
/** 规则 f:冷色+黑系颜色词占比阈值(≥ 即报) */
export const MOOD_COOL_DARK_RATIO = 0.6

/** 「黑系」词面(mood-mismatch 用):tone 为 neutral 但语义偏暗的词 */
const DARK_NEUTRAL_WORDS = new Set(['黑', 'black'])

const LEVEL_RANK: Record<ColorLevel, number> = { error: 0, warn: 1, info: 2 }

/** 匹配时最长优先,保证「深红」不被拆成「红」、「navy blue」不被拆成「blue」 */
const SORTED_COLOR_WORDS: ReadonlyArray<ColorWord> = [...COLOR_WORDS].sort(
  (a, b) => b.word.length - a.word.length,
)

// ---------------------------------------------------------------------------
// 提取与单镜分析
// ---------------------------------------------------------------------------

const LATIN_RE = /[a-z]/

function isLatinLetter(char: string | undefined): boolean {
  return char !== undefined && LATIN_RE.test(char.toLowerCase())
}

/**
 * 从提示词中提取颜色词:去重(同词只记首次)、保序(按首次出现位置)。
 * 中文子串匹配、英文词边界匹配;同一位置最长词优先并消费该片段,复合词不重复计内层词。
 */
export function extractColorMentions(prompt: string): ColorMention[] {
  if (!prompt) return []
  const lower = prompt.toLowerCase()
  const seen = new Set<string>()
  const mentions: ColorMention[] = []
  let i = 0
  while (i < lower.length) {
    let matched: ColorWord | null = null
    for (const entry of SORTED_COLOR_WORDS) {
      const word = entry.word.toLowerCase()
      if (!lower.startsWith(word, i)) continue
      // 英文词边界:词面以拉丁字母开头/结尾时,紧邻字符不得是拉丁字母(排除 tired/bored/glowing 内嵌)
      if (isLatinLetter(word[0]) && isLatinLetter(lower[i - 1])) continue
      if (isLatinLetter(word[word.length - 1]) && isLatinLetter(lower[i + word.length])) continue
      matched = entry
      break
    }
    if (matched === null) {
      i += 1
      continue
    }
    const key = matched.word.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      mentions.push({ ...matched })
    }
    i += matched.word.length
  }
  return mentions
}

/** 词面包含检测(强调系词用):中文子串、英文词边界,大小写不敏感 */
function containsToken(prompt: string, token: string): boolean {
  if (!prompt) return false
  const lower = prompt.toLowerCase()
  const target = token.toLowerCase()
  let from = 0
  while (from <= lower.length - target.length) {
    const at = lower.indexOf(target, from)
    if (at === -1) return false
    const startOk = !isLatinLetter(target[0]) || !isLatinLetter(lower[at - 1])
    const endOk = !isLatinLetter(target[target.length - 1]) || !isLatinLetter(lower[at + target.length])
    if (startOk && endOk) return true
    from = at + 1
  }
  return false
}

/** 该提示词是否提到强调系词(荧光/发光/glow/neon 一族) */
export function hasAccentEmphasis(prompt: string): boolean {
  return ACCENT_EMPHASIS_WORDS.some((word) => containsToken(prompt, word))
}

function dominantToneOf(mentions: ColorMention[]): ColorTone {
  let warm = 0
  let cool = 0
  for (const mention of mentions) {
    if (mention.tone === 'warm') warm += 1
    else if (mention.tone === 'cool') cool += 1
  }
  if (warm > cool) return 'warm'
  if (cool > warm) return 'cool'
  return 'neutral'
}

/** 单镜配色分析:从 visualPrompt(可能含「主体:/辅助:/背景:」三段,整体扫描)提取颜色词并判定主色温 */
export function analyzeShotColor(shot: Pick<Shot, 'visualPrompt'>): ShotColorAnalysis {
  const mentions = extractColorMentions(shot.visualPrompt)
  return { mentions, dominantTone: dominantToneOf(mentions), colorCount: mentions.length }
}

// ---------------------------------------------------------------------------
// 全片色彩弧线
// ---------------------------------------------------------------------------

/** 宽容读取叙事角色:science 缺失或结构异常时一律视为无角色 */
function roleOf(shot: Shot): string {
  const role: unknown = shot.science?.narrativeRole
  return typeof role === 'string' ? role : ''
}

/**
 * 全片色彩弧线(迷你 color script):每镜取首个颜色词的 hex 作为 swatch,
 * 无颜色词时回退 styleBg,再无则 null。皮克斯用同一工具把情绪弧线画成色彩弧线(调研 §3)。
 */
export function buildColorArc(project: Pick<Project, 'shots'>, styleBg?: string): ColorArcEntry[] {
  return project.shots.map((shot, index) => {
    const { mentions, dominantTone } = analyzeShotColor(shot)
    const role = roleOf(shot)
    return {
      shotSequence: index + 1,
      swatch: mentions[0]?.hex ?? styleBg ?? null,
      tone: dominantTone,
      durationSec: shot.durationSec,
      words: mentions.map((mention) => mention.word),
      ...(role !== '' ? { narrativeRole: role } : {}),
    }
  })
}

// ---------------------------------------------------------------------------
// 配色体检(六规则 + 统计)
// ---------------------------------------------------------------------------

function pad2(sequence: number): string {
  return String(sequence).padStart(2, '0')
}

function pct(ratio: number): number {
  return Math.round(ratio * 100)
}

function round2(value: number): number {
  return Math.round(value * 100) / 100
}

function circularHueDistance(a: number, b: number): number {
  const diff = Math.abs(a - b) % 360
  return Math.min(diff, 360 - diff)
}

/** 禁词同族判定:词面相等/互为子串、hex 相同(中英同义词),或色相环距 ≤ 容差 */
function wordsCollide(a: ColorWord, b: ColorWord): boolean {
  const wordA = a.word.toLowerCase()
  const wordB = b.word.toLowerCase()
  if (wordA === wordB || wordA.includes(wordB) || wordB.includes(wordA)) return true
  if (a.hex.toLowerCase() === b.hex.toLowerCase()) return true
  if (a.hue !== null && b.hue !== null) return circularHueDistance(a.hue, b.hue) <= PALETTE_CONFLICT_HUE_TOLERANCE
  return false
}

/**
 * 配色体检:六条启发式规则 + 全片统计。
 * a color-overload / b accent-everywhere / e palette-conflict 为 warn;
 * c tone-whiplash / d arc-flatline / f mood-mismatch 为 info。
 */
export function lintColors(project: Pick<Project, 'shots' | 'science'>, style?: ColorSystemStyle): ColorReport {
  const shots = project.shots
  const findings: ColorFinding[] = []
  const analyses = shots.map((shot) => analyzeShotColor(shot))
  const arc = buildColorArc({ shots }, style?.palette?.bg)

  // a. color-overload:单镜颜色词 > 4(去重后计数)
  analyses.forEach((analysis, index) => {
    if (analysis.colorCount <= COLOR_OVERLOAD_MAX) return
    const words = analysis.mentions.map((mention) => `「${mention.word}」`).join('、')
    findings.push({
      id: `color-overload-${index + 1}`,
      level: 'warn',
      shotSequence: index + 1,
      title: '单镜颜色过载',
      detail: `该镜头提到 ${analysis.colorCount} 个颜色词(${words})。60-30-10 的世界只需要 3-4 种颜色——皮克斯《超人总动员》的色彩脚本把每场戏压缩到 3-4 个主色。建议保留主导色、次级色和一个强调色,其余删掉。`,
    })
  })

  // b. accent-everywhere:≥70% 镜头提到强调系词(荧光/发光/glow/neon)
  if (shots.length >= ACCENT_MIN_SHOTS) {
    const accentCount = shots.filter((shot) => hasAccentEmphasis(shot.visualPrompt)).length
    const ratio = accentCount / shots.length
    if (ratio >= ACCENT_EVERYWHERE_RATIO) {
      findings.push({
        id: 'accent-everywhere',
        level: 'warn',
        title: '强调色满天飞',
        detail: `全片 ${shots.length} 个镜头里有 ${accentCount} 个(${pct(ratio)}%)提到荧光/发光/glow/neon 类强调词。强调到处都是等于没有强调——Itten 面积对比:越亮越饱和的颜色应占越小面积,强调色只留给少数焦点镜头(面积 ≤10-15%)。`,
      })
    }
  }

  // c. tone-whiplash:相邻镜 warm↔cool 骤变;前镜接缝带 chapter/contrast 意图或后镜是钩子视为刻意对撞,不报
  for (let i = 1; i < shots.length; i += 1) {
    const prevTone = analyses[i - 1].dominantTone
    const currentTone = analyses[i].dominantTone
    const flipped =
      (prevTone === 'warm' && currentTone === 'cool') || (prevTone === 'cool' && currentTone === 'warm')
    if (!flipped) continue
    const seamIntent = shots[i - 1].motion.seam?.intent
    if (seamIntent === 'chapter' || seamIntent === 'contrast') continue
    if (roleOf(shots[i]) === 'hook') continue
    findings.push({
      id: `tone-whiplash-${i + 1}`,
      level: 'info',
      shotSequence: i + 1,
      title: '色温骤变',
      detail: `镜头 ${pad2(i)}→${pad2(i + 1)} 色温从${TONE_LABELS[prevTone]}骤变到${TONE_LABELS[currentTone]},且接缝没有「章节/对比」意图、后镜也不是钩子。色温骤变会打断情绪——情绪转换优先通过饱和度/明度档位过渡(皮克斯《飞屋环游记》低谷抽色不换色相)。若是刻意对撞,请给前镜接缝标注 chapter/contrast 意图。`,
    })
  }

  // d. arc-flatline:≥80% 镜头 swatch 相同(≥5 镜才有意义)
  if (shots.length >= ARC_FLATLINE_MIN_SHOTS) {
    const counts = new Map<string, number>()
    for (const entry of arc) {
      if (entry.swatch === null) continue
      counts.set(entry.swatch, (counts.get(entry.swatch) ?? 0) + 1)
    }
    let topSwatch: string | null = null
    let topCount = 0
    for (const [hex, count] of counts) {
      if (count > topCount) {
        topSwatch = hex
        topCount = count
      }
    }
    if (topSwatch !== null && topCount / shots.length >= ARC_FLATLINE_RATIO) {
      findings.push({
        id: 'arc-flatline',
        level: 'info',
        title: '色彩弧线平直',
        detail: `${topCount}/${shots.length} 个镜头(${pct(topCount / shots.length)}%)的主色都是 ${topSwatch},全片色彩弧线近乎一条直线。皮克斯色彩脚本把情绪弧线画成色彩弧线——高潮段可色彩升温(提饱和、转暖),低谷段抽色(降饱和、不换色相),让色彩节拍跟着叙事走。`,
      })
    }
  }

  // e. palette-conflict:镜头颜色词撞上 style.promptKit.bannedWords 中的颜色词(同词/同族色相)
  const bannedEntries = (style?.promptKit?.bannedWords ?? [])
    .map((raw) => ({ raw, mentions: extractColorMentions(raw) }))
    .filter((entry) => entry.mentions.length > 0)
  if (bannedEntries.length > 0) {
    analyses.forEach((analysis, index) => {
      const hits: string[] = []
      for (const mention of analysis.mentions) {
        const banned = bannedEntries.find((entry) =>
          entry.mentions.some((bannedWord) => wordsCollide(mention, bannedWord)),
        )
        if (banned) hits.push(`「${mention.word}」撞上禁词「${banned.raw}」`)
      }
      if (hits.length === 0) return
      findings.push({
        id: `palette-conflict-${index + 1}`,
        level: 'warn',
        shotSequence: index + 1,
        title: '撞上风格禁词',
        detail: `提示词颜色与当前风格的禁用词冲突:${hits.join('、')}。禁词表是逐字纪律——同族色相入侵是头号风格漂移源,建议换用风格 palette 内的颜色词。`,
      })
    })
  }

  // f. mood-mismatch:受众为儿童且全片颜色词以冷色+黑为主(宽容读取,无数据不报)
  const audience: unknown = project.science?.audience
  if (audience === 'children') {
    const allMentions = analyses.flatMap((analysis) => analysis.mentions)
    if (allMentions.length > 0) {
      const coolDark = allMentions.filter(
        (mention) => mention.tone === 'cool' || DARK_NEUTRAL_WORDS.has(mention.word.toLowerCase()),
      )
      const ratio = coolDark.length / allMentions.length
      if (ratio >= MOOD_COOL_DARK_RATIO) {
        findings.push({
          id: 'mood-mismatch',
          level: 'info',
          title: '儿童向色调偏冷偏黑',
          detail: `受众设定为儿童,但全片颜色词里有 ${pct(ratio)}% 是冷色或黑色系。明度驱动愉悦、饱和度驱动唤醒(Valdez & Mehrabian)——儿童科普建议提高明度、掺入暖色(黄-喜、橙-趣味是跨文化高置信关联)。`,
        })
      }
    }
  }

  findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || (a.shotSequence ?? 0) - (b.shotSequence ?? 0))

  const totalMentions = analyses.reduce((sum, analysis) => sum + analysis.colorCount, 0)
  const warmMentions = analyses.reduce(
    (sum, analysis) => sum + analysis.mentions.filter((mention) => mention.tone === 'warm').length,
    0,
  )
  const colorfulShots = analyses.filter((analysis) => analysis.colorCount > 0).length
  const arcVariety = new Set(arc.filter((entry) => entry.swatch !== null).map((entry) => entry.swatch)).size

  const stats: ColorStats = {
    colorfulShotRatio: shots.length > 0 ? round2(colorfulShots / shots.length) : 0,
    avgColorCount: shots.length > 0 ? round2(totalMentions / shots.length) : 0,
    warmRatio: totalMentions > 0 ? round2(warmMentions / totalMentions) : 0,
    arcVariety,
  }

  return { findings, stats }
}
