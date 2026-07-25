import type { StylePreset } from '@/lib/contracts'

// 风格推荐器：输入一句话内容简介（brief），对风格库逐条打分并返回 topN 候选。
// 纯函数、零 IO、无分词依赖——中文一律「包含」语义，英文不区分大小写包含。

export interface StyleRecommendation {
  styleId: string
  name: string
  score: number
  /** 每个加分来源的人话描述（UI 可直接展示），如「题材命中：天文」「情绪命中：敬畏」 */
  reasons: string[]
}

/**
 * 评分权重表：所有加分只允许取自这里，禁止魔法数字散落。
 * 权重排序的依据：
 * - suitableFor 是风格作者亲手写的「什么题材适合我」，可信度最高 → 单价最高；
 * - mood 词短、含义密度高，误伤少 → 次之；
 * - description 文案长、偶然命中多 → 单价低且总分封顶；
 * - name 命中通常意味着用户直接点名 → 中等单价、一次性；
 * - 类别助攻是「题材关键词 → 类别」的先验映射，用来把同题材的整类风格托上来。
 */
export const SCORE_TABLE = {
  /** 题材命中：brief 与 suitableFor 短语级匹配，每命中一个短语 */
  suitableForPerPhrase: 12,
  /** 情绪命中：brief 含 mood 中的词，每词 */
  moodPerWord: 8,
  /** 描述命中：brief 的 2-4 字子串出现在 description 中，每词 */
  descriptionPerWord: 3,
  /** 描述命中总封顶（防长文案刷分） */
  descriptionCap: 9,
  /** 名称命中：brief 子串命中 style.name，一次性 */
  nameHit: 6,
  /** 类别助攻：brief 命中题材关键词且风格类别在映射目标中，每条映射一次 */
  categoryAssistPerRule: 6,
} as const

/** suitableFor 的短语分隔符（顿号/逗号/分号/斜杠） */
const PHRASE_SEPARATORS = /[、，,;；/]/
/** 短语参与匹配的最小长度：单字短语噪声太大 */
const MIN_PHRASE_LENGTH = 2
/** brief 中文探针子串的长度范围：2-4 字覆盖绝大多数中文题材词 */
const CJK_PROBE_MIN = 2
const CJK_PROBE_MAX = 4
/** 英文探针词的最小长度 */
const MIN_ASCII_WORD_LENGTH = 2
/** 并列排序用的中文排序规则 */
const NAME_COLLATION_LOCALE = 'zh-Hans-CN'

const CJK_RUN_PATTERN = /[\u4e00-\u9fff]+/g
/** 归一化（小写）后提取英文词：整词匹配，避免 'ai' 误中 'email' 这类子串 */
const ASCII_WORD_PATTERN = /[a-z][a-z0-9+#.-]*/g
const ASCII_ONLY_PATTERN = /^[a-z0-9+#.-]+$/

export interface TopicCategoryRule {
  /** brief 中出现任一关键词即视为命中本条（中文包含、英文整词） */
  readonly keywords: readonly string[]
  /** 命中后获得助攻的风格类别（须与 style.category 完全一致） */
  readonly categories: readonly string[]
}

/** 题材关键词 → 类别的先验映射表。类别取值均为风格库真实存在的 category。 */
export const TOPIC_CATEGORY_RULES: readonly TopicCategoryRule[] = [
  { keywords: ['宇宙', '星系', '黑洞', '天文', '星云', '太空', '行星', '恒星'], categories: ['科普', '科幻视觉', '摄影拓展'] },
  { keywords: ['历史', '文物', '朝代', '考古', '古代', '文明史'], categories: ['中华美学', '世界文化', '博物志'] },
  { keywords: ['编程', '代码', '算法', '软件', '程序员', '开源'], categories: ['当代数字美学', '网站美学', '信息设计'] },
  { keywords: ['数学', '物理', '定理', '公式', '推导', '几何'], categories: ['科教', '科普', '信息设计'] },
  { keywords: ['生物', '细胞', '基因', '动物', '植物', '生态', '演化'], categories: ['博物志', '科学影像', '绘本传统'] },
  { keywords: ['机械', '工程', '结构', '建筑', '桥梁', '制造'], categories: ['工程', '建筑空间', '材质工艺'] },
  { keywords: ['化学', '材料', '实验', '元素周期'], categories: ['科学影像', '材质工艺', '科教'] },
  { keywords: ['音乐', '唱片', '乐队', '摇滚', '专辑', '嘻哈'], categories: ['唱片亚文化', '情绪色彩', '数字艺术'] },
  { keywords: ['游戏', '像素', '电竞', '关卡', '主机'], categories: ['游戏美术', '数字艺术', '网络美学'] },
  { keywords: ['电影', '镜头', '胶片', '摄影', '纪录片'], categories: ['电影视觉', '摄影流派', '摄影拓展'] },
  { keywords: ['儿童', '童话', '绘本', '亲子', '睡前'], categories: ['儿童', '绘本传统', '插画传统'] },
  { keywords: ['日本', '和风', '浮世绘', '俳句', '物哀'], categories: ['日式美学', '世界文化'] },
  { keywords: ['数据', '统计', '图表', '经济', '金融', '报告'], categories: ['信息设计', '网站美学', '设计'] },
  { keywords: ['人工智能', '机器学习', '神经网络', '大模型', 'ai'], categories: ['AI原生美学', '科技', '当代数字美学'] },
  { keywords: ['心理', '情绪', '冥想', '睡眠', '意识', '焦虑'], categories: ['情绪色彩', '趋势前沿'] },
  { keywords: ['诗词', '水墨', '书法', '国风', '瓷器', '园林', '汉字'], categories: ['中华美学', '人文', '材质工艺'] },
  { keywords: ['赛博', '虚拟', '元宇宙', '互联网', '科幻'], categories: ['网络美学', '科幻视觉', '当代数字美学'] },
  { keywords: ['地理', '地图', '地缘', '城市', '旅行'], categories: ['频道基因', '世界文化', '建筑空间'] },
]

interface BriefProbes {
  /** trim + 小写后的完整 brief（中文子串包含 + 英文不区分大小写包含的统一基准） */
  norm: string
  /** 中文 2-4 字连续子串 ∪ 英文词（去重），用于「brief 子串出现在对方文本中」方向的匹配 */
  tokens: string[]
  /** 英文词集合：题材关键词表里的英文词按整词匹配 */
  asciiWords: Set<string>
}

function buildBriefProbes(brief: string): BriefProbes {
  const norm = brief.trim().toLowerCase()
  const tokens = new Set<string>()
  const asciiWords = new Set<string>()
  for (const run of norm.match(CJK_RUN_PATTERN) ?? []) {
    for (let size = CJK_PROBE_MIN; size <= CJK_PROBE_MAX; size += 1) {
      for (let start = 0; start + size <= run.length; start += 1) {
        tokens.add(run.slice(start, start + size))
      }
    }
  }
  for (const word of norm.match(ASCII_WORD_PATTERN) ?? []) {
    if (word.length < MIN_ASCII_WORD_LENGTH) continue
    asciiWords.add(word)
    tokens.add(word)
  }
  return { norm, tokens: [...tokens], asciiWords }
}

/** 短语命中 = 短语（≥2 字）整体出现在 brief 中，或 brief 的探针子串出现在短语中 */
function matchSuitableForPhrases(probes: BriefProbes, suitableFor: string): string[] {
  if (!suitableFor) return []
  const matched = new Set<string>()
  for (const raw of suitableFor.split(PHRASE_SEPARATORS)) {
    const phrase = raw.trim()
    if (phrase.length < MIN_PHRASE_LENGTH || matched.has(phrase)) continue
    const phraseNorm = phrase.toLowerCase()
    if (probes.norm.includes(phraseNorm) || probes.tokens.some((token) => phraseNorm.includes(token))) {
      matched.add(phrase)
    }
  }
  return [...matched]
}

function matchMoodWords(probes: BriefProbes, mood: string[]): string[] {
  const matched: string[] = []
  const seen = new Set<string>()
  for (const raw of mood) {
    const word = raw.trim()
    if (!word || seen.has(word)) continue
    seen.add(word)
    if (probes.norm.includes(word.toLowerCase())) matched.push(word)
  }
  return matched
}

/**
 * 描述命中：返回参与计分的探针词（数量已按封顶截断）。
 * 长词优先并吸收自己的碎片子串（如选中「宇宙尺度」后不再计「宇宙」），
 * 让 reasons 呈现信息量最大的词，同时满足「去重、封顶」。
 */
function matchDescriptionTokens(probes: BriefProbes, description: string): string[] {
  if (!description) return []
  const descriptionNorm = description.toLowerCase()
  const hits = probes.tokens.filter((token) => descriptionNorm.includes(token))
  hits.sort((a, b) => b.length - a.length || a.localeCompare(b, NAME_COLLATION_LOCALE))
  const maxSelectable = Math.floor(SCORE_TABLE.descriptionCap / SCORE_TABLE.descriptionPerWord)
  const selected: string[] = []
  for (const token of hits) {
    if (selected.length >= maxSelectable) break
    if (selected.some((picked) => picked.includes(token))) continue
    selected.push(token)
  }
  return selected
}

function matchName(probes: BriefProbes, name: string): boolean {
  const nameNorm = name.toLowerCase()
  return probes.tokens.some((token) => nameNorm.includes(token))
}

interface ActiveTopicRule {
  keyword: string
  categories: readonly string[]
}

/** 先按 brief 解析一次命中的映射条目（与具体风格无关），每条映射只取第一个命中的关键词 */
function matchTopicRules(probes: BriefProbes): ActiveTopicRule[] {
  const active: ActiveTopicRule[] = []
  for (const rule of TOPIC_CATEGORY_RULES) {
    const keyword = rule.keywords.find((word) =>
      ASCII_ONLY_PATTERN.test(word) ? probes.asciiWords.has(word) : probes.norm.includes(word),
    )
    if (keyword) active.push({ keyword, categories: rule.categories })
  }
  return active
}

function scoreStyle(style: StylePreset, probes: BriefProbes, activeRules: ActiveTopicRule[]): StyleRecommendation {
  let score = 0
  const reasons: string[] = []

  const phrases = matchSuitableForPhrases(probes, style.suitableFor)
  score += phrases.length * SCORE_TABLE.suitableForPerPhrase
  reasons.push(...phrases.map((phrase) => `题材命中：${phrase}`))

  const moods = matchMoodWords(probes, style.mood)
  score += moods.length * SCORE_TABLE.moodPerWord
  reasons.push(...moods.map((word) => `情绪命中：${word}`))

  const descriptionTokens = matchDescriptionTokens(probes, style.description)
  if (descriptionTokens.length > 0) {
    score += Math.min(descriptionTokens.length * SCORE_TABLE.descriptionPerWord, SCORE_TABLE.descriptionCap)
    reasons.push(`描述命中：${descriptionTokens.join('、')}`)
  }

  if (matchName(probes, style.name)) {
    score += SCORE_TABLE.nameHit
    reasons.push(`名称命中：${style.name}`)
  }

  for (const rule of activeRules) {
    if (rule.categories.includes(style.category)) {
      score += SCORE_TABLE.categoryAssistPerRule
      reasons.push(`类别助攻：${rule.keyword} → ${style.category}`)
    }
  }

  return { styleId: style.id, name: style.name, score, reasons }
}

/**
 * 从风格库中为一句话简介推荐最匹配的 topN 个风格。
 * - 得分为 0 的不进结果；
 * - 并列分数按 name 中文序（再按 styleId）排序，保证同一输入结果完全稳定；
 * - 不修改传入的 styles 数组。
 */
export function recommendStyles(brief: string, styles: StylePreset[], topN = 6): StyleRecommendation[] {
  const probes = buildBriefProbes(brief)
  const limit = Math.max(0, Math.floor(topN))
  if (!probes.norm || limit === 0) return []
  const activeRules = matchTopicRules(probes)
  return styles
    .map((style) => scoreStyle(style, probes, activeRules))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.name.localeCompare(b.name, NAME_COLLATION_LOCALE) ||
        a.styleId.localeCompare(b.styleId),
    )
    .slice(0, limit)
}
