import type { Project, Shot } from '@/lib/contracts'
import { NARRATIVE_ROLE_LABELS } from '@/lib/science/schemas'
import { compareStagingFindings, type StagingFinding } from '@/lib/staging-lint'

/**
 * 提示词质量体检（Prompt Quality）：量化 visualPrompt 在四个提示词维度与长度带上的完整度。
 * 依据：
 * - 景别语法（Wohl 六问框架/《Grammar of the Shot》，见 docs/research/2026-07-20-格式塔与构图语法调研.md F13/FC-01）：
 *   特写答「谁/情绪」，中景答「发生什么」，全景答「关系/尺度」——景别是信息功能选择器，
 *   也是生图最可控的构图杠杆，未声明时生成器默认输出居中中景。
 * - 分层提示词共识（SurePrompts/HotShot 2026 指南）：主体→构图→光线→材质分层声明能收窄模型的预测空间、显著提升稳定性；
 *   「dramatic lighting」是愿望，「rim light/顶光」才是指令——光线/材质要用簇紧词
 *   （见 docs/research/2026-07-20-风格描述科学与模板V3调研.md Q1 词汇有效性层级与词典 B/D/F 组）。
 * - 长度：物理细节不足时模型回退到「库存图均值」，过长则关键词权重被稀释（模型对靠后 token 响应递减）。
 * 评分：四维各 20 分（命中词表即得）+ 长度带 20 分（有效字数 15-120 满分，<15 得 0，≥200 得 5，120-200 线性下降）。
 */

export type PromptLengthBand = 'thin' | 'good' | 'bloated'

export type PromptDimensions = {
  shotType: boolean
  lighting: boolean
  material: boolean
  composition: boolean
  lengthBand: PromptLengthBand
}

export type PromptScore = {
  /** 0-100：四维 4×20 + 长度带 20 */
  score: number
  dimensions: PromptDimensions
  /** 未命中维度的中文名，固定顺序：景别 → 光线 → 材质 → 构图 */
  missing: string[]
}

/** 结构对齐 StagingFinding；suggestions 为可一键追加的补全短语（来自 suggestEnrichment，已按缺失维度过滤） */
export type PromptQualityFinding = StagingFinding & { suggestions?: string[] }

export type PromptQualityStats = {
  /** 参与评分的镜头数（mediaType 或 generationMethod 为 manual 的手工镜头不参与——其 visualPrompt 只是拍摄备注） */
  scoredShotCount: number
  /** 参与评分镜头的平均分（四舍五入取整；无可评镜头时为 0） */
  avgScore: number
}

export type PromptQualityReport = { findings: PromptQualityFinding[]; stats: PromptQualityStats }

export const DIMENSION_POINTS = 20
export const LENGTH_POINTS_FULL = 20
export const LENGTH_POINTS_BLOATED = 5
export const LENGTH_FULL_MIN = 15
export const LENGTH_FULL_MAX = 120
export const LENGTH_BLOATED_MAX = 200
export const PROMPT_THIN_SCORE = 40
export const UNIFORM_SHOTTYPE_RATIO = 0.8
export const UNIFORM_MIN_DECLARED = 3

/** 景别尺寸族：族名供「景别单调」统计；检测按数组顺序取第一个命中族 */
const SHOT_SCALE_FAMILIES: Array<{ family: string; words: readonly string[] }> = [
  { family: '特写', words: ['大特写', '特写', 'extreme close-up', 'close-up', 'close up', 'closeup', 'macro'] },
  { family: '近景', words: ['中近景', '近景', 'medium close-up', 'medium close up'] },
  { family: '中景', words: ['中景', 'medium shot', 'waist shot'] },
  { family: '全景', words: ['全景', 'full shot', 'full-body shot', 'wide shot', 'wide-angle', 'wide angle'] },
  { family: '远景', words: ['大远景', '远景', 'extreme wide shot', 'long shot', 'establishing shot', 'aerial view', 'aerial shot'] },
]

/** 机位角度词：计入景别维度（同属镜头语言声明），但不参与尺寸族单调统计 */
const SHOT_ANGLE_WORDS: readonly string[] = [
  '俯拍', '仰拍', '平视', '鸟瞰', '顶视', '低角度', '高角度',
  'low angle', 'high angle', "bird's eye", 'overhead view', 'top-down view', 'top down view', 'eye level', 'dutch angle',
]

export const SHOT_TYPE_WORDS: readonly string[] = [
  ...SHOT_SCALE_FAMILIES.flatMap((entry) => entry.words),
  ...SHOT_ANGLE_WORDS,
]

export const LIGHTING_WORDS: readonly string[] = [
  '逆光', '背光', '侧光', '顶光', '底光', '轮廓光', '主光', '辅光',
  '柔光', '硬光', '平光', '自然光', '环境光', '体积光', '丁达尔',
  '晨光', '夕阳', '黄昏', '金色时刻', '蓝调时刻',
  '霓虹', '烛光', '月光', '聚光', '剪影', '明暗对比', '高调光', '低调光', '冷光', '暖光',
  'rim light', 'backlight', 'backlit', 'side light', 'sidelight', 'key light', 'fill light',
  'soft light', 'soft lighting', 'hard light', 'hard lighting', 'diffused light', 'natural light', 'ambient light',
  'volumetric', 'god rays', 'golden hour', 'blue hour', 'chiaroscuro',
  'high-key', 'high key', 'low-key', 'low key',
  'neon', 'candlelight', 'moonlight', 'spotlight', 'studio lighting', 'tungsten', 'silhouette',
]

export const MATERIAL_WORDS: readonly string[] = [
  '质感', '纹理', '材质',
  '水彩', '水墨', '油画', '水粉', '丙烯', '蜡笔', '彩铅', '铅笔', '粉笔', '炭笔',
  '版画', '木刻', '剪纸', '拼贴', '胶片', '颗粒', '噪点', '网点', '半调',
  '磨砂', '哑光', '光泽', '金属', '玻璃', '陶瓷', '木纹', '纸面', '纸质', '牛皮纸',
  '布纹', '织物', '绒面', '毛毡', '毛绒', '皮革', '大理石', '黏土', '像素',
  'texture', 'textured', 'watercolor', 'ink wash', 'oil painting', 'gouache', 'acrylic',
  'crayon', 'colored pencil', 'graphite', 'charcoal', 'chalk', 'woodcut', 'paper cutout', 'collage',
  'film grain', 'grainy', 'halftone', 'risograph', 'screen print',
  'matte', 'glossy', 'frosted', 'brushed metal', 'metallic', 'glass', 'ceramic', 'wood grain',
  'kraft paper', 'paper texture', 'fabric', 'linen', 'felt', 'velvet', 'plush', 'leather', 'marble', 'clay', 'pixel art',
]

export const COMPOSITION_WORDS: readonly string[] = [
  '构图', '居中', '居左', '居右', '三分', '对称', '留白', '负空间',
  '前景', '景深', '虚化', '引导线', '框中框', '对角', '黄金分割', '分屏',
  'centered', 'rule of thirds', 'symmetrical', 'symmetric', 'symmetry', 'negative space',
  'foreground', 'depth of field', 'bokeh', 'leading lines', 'frame within a frame',
  'diagonal', 'golden ratio', 'split screen', 'split-screen', 'off-center', 'composition',
]

type DimensionKey = 'shotType' | 'lighting' | 'material' | 'composition'

const DIMENSION_ORDER: readonly DimensionKey[] = ['shotType', 'lighting', 'material', 'composition']

const DIMENSION_LABELS: Record<DimensionKey, string> = {
  shotType: '景别',
  lighting: '光线',
  material: '材质',
  composition: '构图',
}

const CONTENT_CHAR_RE = /[\p{Script=Han}A-Za-z0-9]/u
const ASCII_ONLY_RE = /^[\x20-\x7e]+$/

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

type WordMatcher = (lowerPrompt: string) => boolean

const MATCHER_CACHE = new Map<string, WordMatcher>()

/** 英文词按词边界匹配（避免 macro 命中 macroscopic），中文词按子串匹配 */
function matcherFor(word: string): WordMatcher {
  const cached = MATCHER_CACHE.get(word)
  if (cached) return cached
  const lower = word.toLowerCase()
  let matcher: WordMatcher
  if (ASCII_ONLY_RE.test(lower)) {
    const re = new RegExp(`(?<![a-z0-9])${escapeRegExp(lower)}(?![a-z0-9])`)
    matcher = (prompt) => re.test(prompt)
  } else {
    matcher = (prompt) => prompt.includes(lower)
  }
  MATCHER_CACHE.set(word, matcher)
  return matcher
}

function hitsAny(lowerPrompt: string, words: readonly string[]): boolean {
  return words.some((word) => matcherFor(word)(lowerPrompt))
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

/** 有效字数：汉字/字母/数字逐字符计数，标点与空白不计 */
export function countEffectiveChars(prompt: string): number {
  let count = 0
  for (const char of prompt) if (CONTENT_CHAR_RE.test(char)) count += 1
  return count
}

function lengthPoints(effectiveChars: number): number {
  if (effectiveChars < LENGTH_FULL_MIN) return 0
  if (effectiveChars <= LENGTH_FULL_MAX) return LENGTH_POINTS_FULL
  if (effectiveChars >= LENGTH_BLOATED_MAX) return LENGTH_POINTS_BLOATED
  const slope = (LENGTH_POINTS_FULL - LENGTH_POINTS_BLOATED) / (LENGTH_BLOATED_MAX - LENGTH_FULL_MAX)
  return round1(LENGTH_POINTS_FULL - (effectiveChars - LENGTH_FULL_MAX) * slope)
}

export function scorePrompt(prompt: string): PromptScore {
  const lower = prompt.toLowerCase()
  const hits: Record<DimensionKey, boolean> = {
    shotType: hitsAny(lower, SHOT_TYPE_WORDS),
    lighting: hitsAny(lower, LIGHTING_WORDS),
    material: hitsAny(lower, MATERIAL_WORDS),
    composition: hitsAny(lower, COMPOSITION_WORDS),
  }
  const effectiveChars = countEffectiveChars(prompt)
  const lengthBand: PromptLengthBand =
    effectiveChars < LENGTH_FULL_MIN ? 'thin' : effectiveChars <= LENGTH_FULL_MAX ? 'good' : 'bloated'
  const dimensionPoints = DIMENSION_ORDER.filter((key) => hits[key]).length * DIMENSION_POINTS
  const score = round1(dimensionPoints + lengthPoints(effectiveChars))
  const missing = DIMENSION_ORDER.filter((key) => !hits[key]).map((key) => DIMENSION_LABELS[key])
  return { score, dimensions: { ...hits, lengthBand }, missing }
}

/**
 * rollType × narrativeRole 补全短语查表。每行 4 个短语与四维一一对应（景别 → 光线 → 材质 → 构图），
 * 全部追加即可同时补齐四维。内容依据调研：
 * - 景别六问：hook 用特写/中近景造冲击，explain 用中景给动作，analogy/evidence 用全景交代关系与图表全貌，summary 用远景收束；
 * - 光线八维：柔和主光=可信亲和（A-roll 默认档），顶光=文档/证物感（evidence），逆光轮廓=剪影冲击（hook），平光无影=图解的诚实选择；
 * - 材质：纸面=档案证据感，颗粒=纪实粗粝，哑光/磨砂=克制反塑料感；
 * - 构图：快节奏镜头居中零搜索成本，类比用左右对称分屏，图表居中全幅，收尾大面积留白。
 */
const ENRICHMENT_TABLE: Record<string, readonly string[]> = {
  'a-roll:hook': ['中近景', '硬轮廓光', '磨砂纯色背景', '居中构图'],
  'a-roll:problem': ['近景', '低调侧光', '深色哑光质感', '三分偏置构图'],
  'a-roll:explain': ['中近景平视', '柔和主光', '哑光简洁背景', '适度留白'],
  'a-roll:analogy': ['中景平视', '柔和自然光', '道具材质纹理清晰', '主体与道具三分并置'],
  'a-roll:evidence': ['中近景', '柔和顶光', '纸面图表质感', '主体居左证据居右'],
  'a-roll:summary': ['中景平视', '高调柔光', '哑光质感', '对称构图'],
  'a-roll:cta': ['近景', '暖调柔光', '干净磨砂背景', '居中构图'],
  'b-roll:hook': ['大特写', '强逆光', '高对比颗粒质感', '居中冲击构图'],
  'b-roll:problem': ['特写', '低调硬光', '粗糙颗粒质感', '对角失衡构图'],
  'b-roll:explain': ['中景', '平光无影', '扁平哑光色块', '引导线指向主体'],
  'b-roll:analogy': ['全景', '柔和自然光', '统一材质纹理', '左右对称分屏'],
  'b-roll:evidence': ['全景平视', '顶光', '纸面质感', '图表居中构图'],
  'b-roll:summary': ['远景', '暖调夕阳光', '柔和颗粒质感', '大面积留白'],
  'b-roll:cta': ['特写', '聚光灯', '光泽质感', '居中构图'],
}

/**
 * 按 rollType × narrativeRole 查表返回四维补全短语（顺序固定：景别 → 光线 → 材质 → 构图各一条，
 * 每条短语都命中对应维度词表，追加即可补齐该维）；未配置 science 时叙事角色回退 explain。
 */
export function suggestEnrichment(shot: Pick<Shot, 'rollType' | 'science'>): string[] {
  const role = shot.science?.narrativeRole ?? 'explain'
  const row = ENRICHMENT_TABLE[`${shot.rollType}:${role}`] ?? ENRICHMENT_TABLE[`${shot.rollType}:explain`]
  return [...row]
}

/** 按缺失维度过滤补全短语（行内下标与 DIMENSION_ORDER 一一对应），避免追加已具备的维度 */
function filterSuggestionsByMissing(row: string[], missing: string[]): string[] {
  const missingSet = new Set(missing)
  return row.filter((_, index) => missingSet.has(DIMENSION_LABELS[DIMENSION_ORDER[index]]))
}

function detectScaleFamily(prompt: string): string | undefined {
  const lower = prompt.toLowerCase()
  for (const entry of SHOT_SCALE_FAMILIES) if (hitsAny(lower, entry.words)) return entry.family
  return undefined
}

/** 手工镜头（真人口播等）不参与提示词评分：其 visualPrompt 是拍摄备注而非生成指令 */
function isManualShot(shot: Shot): boolean {
  return shot.mediaType === 'manual' || shot.generationMethod === 'manual'
}

export function lintPromptQuality(project: Project): PromptQualityReport {
  const findings: PromptQualityFinding[] = []
  const scores: number[] = []

  project.shots.forEach((shot, index) => {
    if (isManualShot(shot)) return
    const sequence = index + 1
    const result = scorePrompt(shot.visualPrompt)
    scores.push(result.score)
    const enrichment = filterSuggestionsByMissing(suggestEnrichment(shot), result.missing)

    const thin = result.score < PROMPT_THIN_SCORE
    if (thin) {
      const missingNote = result.missing.length > 0 ? `缺失维度：${result.missing.join('、')}。` : ''
      findings.push({
        id: `prompt-thin-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '提示词过薄',
        detail: `提示词质量分 ${result.score}/100（有效字数 ${countEffectiveChars(shot.visualPrompt)} 字）。物理信息不足时生成器会回退到「库存图均值」，构图与风格都会漂移。${missingNote}可用下方短语按叙事角色一键补全。`,
        suggestions: enrichment,
      })
    }

    if (!thin && shot.visualPrompt.trim() !== '' && !result.dimensions.shotType) {
      const roleLabel = NARRATIVE_ROLE_LABELS[shot.science?.narrativeRole ?? 'explain']
      findings.push({
        id: `prompt-no-shottype-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '未声明景别',
        detail: `未声明景别，生成器默认输出居中中景。景别是叙事选择器——特写给情绪与细节，中景给动作，全景给关系与尺度。本镜叙事角色为「${roleLabel}」，可追加下方建议短语。`,
        suggestions: enrichment,
      })
    }

    if (result.dimensions.lengthBand === 'bloated') {
      findings.push({
        id: `prompt-bloated-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '提示词过长',
        detail: `有效字数 ${countEffectiveChars(shot.visualPrompt)} 字，超出 15-120 字甜区。提示词越长，关键词权重越被稀释（生成器对靠后的描述响应递减），建议删并重复修饰词，或把多余信息拆到其他镜头。`,
      })
    }
  })

  const declaredFamilies = project.shots
    .map((shot) => detectScaleFamily(shot.visualPrompt))
    .filter((family): family is string => family !== undefined)
  if (declaredFamilies.length >= UNIFORM_MIN_DECLARED) {
    const counts = new Map<string, number>()
    declaredFamilies.forEach((family) => counts.set(family, (counts.get(family) ?? 0) + 1))
    let topFamily = ''
    let topCount = 0
    counts.forEach((count, family) => {
      if (count > topCount) {
        topCount = count
        topFamily = family
      }
    })
    const ratio = topCount / declaredFamilies.length
    if (ratio >= UNIFORM_SHOTTYPE_RATIO) {
      findings.push({
        id: 'prompt-uniform-shottype',
        level: 'info',
        title: '景别单调',
        detail: `全片 ${declaredFamilies.length} 个声明了景别的镜头中有 ${topCount} 个同为「${topFamily}」（占 ${Math.round(ratio * 100)}%）。景别单调，特写与全景交替制造呼吸——细节与情绪收进特写，关系与尺度交给全景。`,
      })
    }
  }

  findings.sort(compareStagingFindings)

  const avgScore = scores.length > 0 ? Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length) : 0
  return { findings, stats: { scoredShotCount: scores.length, avgScore } }
}
