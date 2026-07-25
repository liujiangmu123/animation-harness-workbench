/**
 * AI 节拍单生成（V3 配音驱动动画）：把旁白词级时间戳编排成镜头内元素动画事件。
 * 同步调用（非任务队列）；输出经 zod 宽松校验 + postprocessGeneratedBeats（target 归一到元素表、
 * chart: 载荷合法性校验）+ resolveKaraokeBeats（karaoke 锚点落料）+ normalizeBeats 自动修正后写回 shot.beats。
 * 镜头声明了 elements 时，提示词额外注入元素表硬约束与图表载荷约定（remotion/charts.tsx 的
 * chart: note 协议）；未声明 elements 的镜头仅多出无条件注入的 karaoke 约定段。
 *
 * ## karaoke 载荷两段式协议（生成端只让 AI 给锚点，毫秒由系统落料）
 * AI 产出锚点形态：note = karaoke:{"anchor":"金句原文","style":"fill"}——AI 编造的毫秒必然漂移，
 * 词级时间戳才是唯一真相源。resolveKaraokeBeats 在词表上模糊匹配 anchor（连续词序列，容忍标点差异），
 * 截取 words 回填成渲染端约定的完整载荷：karaoke:{"words":[{text,startMs,endMs}...],"style":"fill"}，
 * words 时间系与 shot.narration.words 一致（相对镜头起点），atMs 对齐句首词 startMs；匹配失败降级普通 emphasize。
 */
import { z } from 'zod'
import {
  BeatEventSchema,
  type BeatEvent,
  type MotionCategory,
  type NarrationWord,
  type Project,
  type Shot,
  type ShotElement,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { BEAT_MAPPING_RULES, LEAD_LAG, beatWindowMs, normalizeBeats } from '@/lib/library/beat-rules'
import { BUILTIN_MOTION_PRESETS, CUSTOM_MOTION_PRESETS } from '@/lib/library/motion-seeds'
import { soundPhrasePromptSection } from '@/lib/library/sfx-map'
import { isTextLayerSemanticName, matchBeatTargetToElement } from '@/lib/library/qc-rules'
import { getProject, updateProject } from '@/lib/project-store'
import { getProviderConfig } from '@/lib/settings-store'

type TextProvider = { baseUrl: string; model: string; apiKey: string }

// 单条坏事件静默丢弃（catch → null 再过滤），不让整份节拍单失败
const GeneratedBeatsSchema = z.object({
  beats: z.array(BeatEventSchema.nullable().catch(null)).catch([]),
})

/**
 * 节拍可用的预设类别：转场（transition）归接缝管，编排/氛围（choreography/ambient）是镜头级基线，都不进节拍单。
 * 按 category 而非 id 前缀筛选——升格包（sc-/phy-）和 cus- 代码包落在这六类里的预设自动进入速查表，无需维护前缀清单。
 */
const BEAT_CATEGORY_GROUPS: Array<{ category: MotionCategory; label: string }> = [
  { category: 'entrance', label: '入场' },
  { category: 'emphasis', label: '强调' },
  { category: 'exit', label: '退场' },
  { category: 'camera', label: '镜头' },
  { category: 'data', label: '数据' },
  { category: 'text', label: '文字' },
]

const BEAT_ELIGIBLE_PRESETS = [...BUILTIN_MOTION_PRESETS, ...CUSTOM_MOTION_PRESETS]

function buildBeatCheatSheet(): string {
  return BEAT_CATEGORY_GROUPS.map(({ category, label }) => {
    const rows = BEAT_ELIGIBLE_PRESETS.filter((preset) => preset.category === category).map(
      (preset) => `${preset.id}（${preset.name}）`,
    )
    return `【${label}】${rows.join('、')}`
  }).join('\n')
}

function renderRulesForPrompt(): string {
  return BEAT_MAPPING_RULES.map(
    (rule, index) => `${index + 1}. ${rule.trigger} → ${rule.action}（预设参考：${rule.presetHint}）——${rule.note}`,
  ).join('\n')
}

/**
 * 元素表硬约束 + 图表载荷约定：仅镜头声明了 elements 时注入。
 * chart: 载荷格式与 remotion/charts.tsx 顶部注释的协议逐字对齐（type/values/labels/unit）。
 */
function buildElementSections(): string {
  return `元素表硬约束（用户提示中给出了本镜元素表，逐条执行）：
- target 必须从元素表的 name 逐字选取；例外仅限文字层目标（标题/字卡/字幕/标注/标签/角标等语义名）
- 主体（protagonist）的 enter 必须是本镜第一个元素事件，辅助（support）不得早于它
- fate=exit 的元素必须编排一拍 exit（锚定它被讲完的短语尾）
- fate=swap 的元素必须编排一拍 swap，并在 note 注明换成了哪个新元素

图表载荷约定（数字可视化，note 结构化协议）：
- 台词在读一组数字/占比/增长趋势时，可产出一条 emphasize 或 enter 节拍，note 写成 chart: 前缀 + JSON，渲染器自动画成图表动画
- 格式：chart:{"type":"bar","values":[34,67,89],"labels":["甲","乙","丙"],"unit":"%"}（必须是合法 JSON，chart: 后不得混入其他文字）
- type 四选一：bar 柱状生长 / line 折线绘制 / counter 计数板 / ring 进度环（counter/ring 只消费 values[0]，ring 语义为 0-100 百分比）
- values 必填且必须来自台词原文读出的数字，禁止编造或凑数；labels 可选（与 values 按下标配对）；unit 可选（如 "%"、"亿"）
- 该节拍的 target 仍从元素表选（优先图表宿主元素）；每镜头不超过 1 处 chart: 载荷，台词没读数字就不用`
}

/**
 * 卡拉OK跟读载荷约定（金句逐词点亮，note 结构化协议）：无条件注入——金句强调与元素表无关。
 * AI 只给句子锚点与样式、绝不产毫秒：时间数据由 resolveKaraokeBeats 从词级时间戳截取回填。
 * 使用纪律出自 05video-shotcraft references/shots/type-rhythm-sync.md（B 式 karaoke-fill-sync）：
 * 只配金句/结论/定义句、普通叙述句禁用、全片 2-3 处封顶。
 */
function buildKaraokeSection(): string {
  return `卡拉OK跟读约定（金句逐词点亮，note 结构化协议）：
- 只有台词中的金句/关键结论/定义句（总结陈词、可引用的定义、点题句）配得上逐词点亮：产出一条 action=emphasize 节拍，note 写成 karaoke: 前缀 + JSON，渲染器让该句字幕随旁白逐词点亮、牵着视线跟读
- 格式：karaoke:{"anchor":"该句台词原文","style":"fill"}（必须是合法 JSON，karaoke: 后不得混入其他文字）
- anchor 必须逐字摘自台词原文（可含标点），禁止改写/缩写/拼接；style 三选一：fill 填色 / highlight 高亮 / underline 下划线，拿不准就用 fill
- 不要自己计算毫秒：只给 anchor 原句，系统会按词级时间戳自动对齐该句起止——你编的毫秒必然漂移
- 使用纪律：普通叙述句禁用（逐词高亮处处用会把观众烦死，处处点亮等于处处不亮）；每镜头至多 1 处，整支片子只该有 2-3 处；anchor 至少 4 个字、不超过一句话
- 该节拍的 target 写「字幕」或金句字卡的文字层语义名；atMs 先填该句首词的 startMs（系统会自动校正）`
}

/** 导出供测试纯函数校验提示词组装（无副作用）；hasElements=true 时追加元素表硬约束与图表约定段 */
export function buildSystemPrompt(options: { hasElements?: boolean } = {}): string {
  const elementSections = options.hasElements ? `\n${buildElementSections()}\n` : ''
  return `你是科普动画的节拍导演。旁白音频是主时间轴，你的任务：把台词的词级时间戳编排成镜头内元素动画的节拍单（beats），让每个视觉事件都锚定在具体的词上。

工作法（先切意群，再挑重拍词）：
1. 先把台词切成意群（一个意群一个信息点；词表中相邻词间隙 >${LEAD_LAG.pauseGapMs}ms 即停顿/意群边界），每 3-6 秒只换一个视觉焦点
2. 每个意群至多 1 个主事件（enter/swap/camera）+ 至多 2 个从属事件（emphasize/count/draw/exit）
3. 只有信息重拍词有资格当锚：数字、首现实体、强调词、动作动词、否定词；普通叙述退回意群级，锚意群首词
4. 功能词负面清单：的/了/在/和/是/就/也/都/而/这个/那个 等虚词与连接词永不作为 anchor——信息重拍恰在虚词附近时，把锚移到同意群最近的实义词（名词/动词/数字）上

事件分两类给时机（宁早勿晚，绝不滞后）：
- 预载类（enter/字卡）：提前出现让眼睛就位——图形元素 atMs = 锚词 startMs - ${LEAD_LAG.enterLeadMs}，文字/字卡类 atMs = 锚词 startMs - ${LEAD_LAG.textEnterLeadMs}（字卡须可读），不足 0 取 0
- 撞拍类（emphasize/swap/draw）：动作峰值必须压在重拍词首字上，atMs = 锚词 startMs - ${LEAD_LAG.impactLeadMs}（提前约 3 帧）
- count 与锚词同步起（lead ${LEAD_LAG.countLeadMs}ms），滚动时长≈读数时长并夹在 [${LEAD_LAG.countMinMs}, ${LEAD_LAG.countMaxMs}]ms
- exit 锚定「短语结尾」：atMs = 被否定/被替代内容所在短语最后一个词的 endMs + ${LEAD_LAG.exitLagMs}——旁白仍在谈论的元素不得退场

节拍事件 BeatEvent 字段：
- atMs：相对镜头起点（= 音频起点）的毫秒数
- action：enter 入场 / emphasize 强调 / exit 退场 / camera 镜头运动 / swap 元素替换 / count 数字滚动 / draw 连线描画
- target：元素名，必须与画面提示中出现的元素对应，渲染器靠它找到目标
- presetId：运动预设 id（只能从速查表选，或留空字符串）
- anchor：锚定词原文（必填——台词改动后靠它重新锚定）
- note：一句话说明编导意图

词→事件映射规则（逐条对照台词套用）：
${renderRulesForPrompt()}

密度与留白纪律：
- 相邻事件间隔 ≥${LEAD_LAG.minGapMs}ms（列举组内 stagger 可放宽到 ≥${LEAD_LAG.staggerGapMs}ms）；任意 1 秒窗口内最多 ${LEAD_LAG.maxPerSecond} 个事件；同一 target 两次事件间隔 ≥${LEAD_LAG.sameTargetGapMs}ms
- 首拍不晚于 ${LEAD_LAG.firstBeatMaxMs}ms（避免开场冷启动）；camera 事件每镜头最多 ${LEAD_LAG.cameraMaxPerShot} 次；镜头结束前 ${LEAD_LAG.tailQuietMs}ms 内禁新 enter（尾拍留给收势）
- 停顿窗口（相邻词间隙 >${LEAD_LAG.pauseGapMs}ms）内不排新事件；>600ms 的长停顿让当前重点元素定格 settle——停顿是观众理解发生的地方
- 配音超过 ${LEAD_LAG.breathShotMinMs / 1000} 秒的镜头，必须留至少一段 ≥${LEAD_LAG.breathWindowMs}ms 的无事件呼吸窗
- 不是每个词都要事件——只有信息点需要，宁缺毋滥；每多排一拍问自己：它在回答旁白刚说的哪个问题？答不上就删

${soundPhrasePromptSection()}

元素编排守恒（同屏预算）：
- 主体元素恒为 1 个：本镜第一个元素事件必须是主体的 enter，辅助元素 enter 不得早于主体
- 同屏被激活（已 enter 且未 exit/swap）的元素 ≤3：安排第 4 个元素 enter 前，必须先给某个在场元素排一个 exit 或 swap
- 同一元素只 enter 一次；再次提到已在场元素用 emphasize 轻脉冲，不重复 enter

${buildKaraokeSection()}
${elementSections}
运动预设 id 速查（presetId 只能从下列 id 中选，或留空）：
${buildBeatCheatSheet()}

输出前逐项自查：
① 首拍 ≤${LEAD_LAG.firstBeatMaxMs}ms？② 每句 ≤1 个主事件（enter/swap/camera）？③ exit 都锚在短语尾（endMs + ${LEAD_LAG.exitLagMs}ms）？④ 撞拍类（emphasize/swap/draw）都提前了 ${LEAD_LAG.impactLeadMs}ms？⑤ 功能词没有被用作锚？⑥ karaoke 只给了金句/结论/定义句且本镜 ≤1 处？

只输出 JSON，不要输出任何 JSON 之外的文字，结构：
{"beats":[{"atMs":880,"action":"enter","target":"线粒体","presetId":"ent-pop-scale","anchor":"线粒体","note":"名词首现入场"}]}
beats 按 atMs 升序排列；所有 atMs 必须落在词表时间范围内。`
}

const ELEMENT_ROLE_LABELS: Record<ShotElement['role'], string> = {
  protagonist: '主体',
  support: '辅助',
  ambient: '氛围',
}

const ELEMENT_FATE_LABELS: Record<Exclude<ShotElement['fate'], ''>, string> = {
  exit: '讲完退场（必须排一拍 exit）',
  swap: '被替换（必须排一拍 swap 并在 note 注明新元素）',
  persist: '殿后（保持到镜尾，不排退场）',
}

/** 元素表段落：一行一元素（name｜角色｜描述｜归宿），供 target 逐字对齐 */
function renderElementTable(elements: ShotElement[]): string {
  return elements
    .map((element) => {
      const parts = [element.name, ELEMENT_ROLE_LABELS[element.role]]
      if (element.description.trim()) parts.push(element.description.trim())
      parts.push(element.fate ? `归宿=${ELEMENT_FATE_LABELS[element.fate]}` : '归宿未声明')
      return `- ${parts.join('｜')}`
    })
    .join('\n')
}

/** 导出供测试纯函数校验提示词组装（无副作用） */
export function buildUserPrompt(shot: Shot, words: NarrationWord[], estimated: boolean): string {
  const narration = shot.narration
  const windowMs = beatWindowMs(shot)
  const motion = shot.motion
  const elements = shot.elements ?? []
  const sections = [
    `台词：${shot.scriptText}`,
    // endMs 一并给出：exit 锚短语尾、停顿检测（间隙 >400ms）都要用词的结束时间
    `词级时间戳（词@起点-结束ms，相邻词间隙即停顿）：\n${words.map((word) => `${word.text}@${word.startMs}-${word.endMs}`).join(' ')}`,
  ]
  if (estimated) {
    sections.push('注意：词表是按时长均分的估算值（未经 API 对齐，词间不存在真实停顿）：节拍只锚定到意群/短语级，atMs 量化到 250ms 网格、锚意群首词，不要追求逐字精度。')
  }
  sections.push(`画面提示（元素从这里来，target 必须与之对应）：${shot.visualPrompt.trim() || '（暂无，按台词里的实体自拟元素名）'}`)
  if (elements.length) {
    sections.push(`元素表（编导已声明；target 只能从下列 name 或文字层语义名中逐字选取，遵守系统约束里的元素表硬约束）：\n${renderElementTable(elements)}`)
  }
  const chosen = [
    motion.entrance ? `entrance=${motion.entrance}` : '',
    motion.emphasis ? `emphasis=${motion.emphasis}` : '',
    motion.exit ? `exit=${motion.exit}` : '',
  ].filter(Boolean)
  if (chosen.length) sections.push(`镜头已选运动预设（主角元素的入场/强调/退场优先沿用）：${chosen.join(' ')}`)
  if (motion.syncNotes.trim()) sections.push(`同步意图（编导手写参考，冲突时以词表时间为准）：${motion.syncNotes.trim()}`)
  sections.push(
    narration && narration.durationMs > 0
      ? `时间窗：atMs ∈ [0, ${windowMs}]（配音 ${narration.durationMs}ms + 尾余量 ${narration.tailMs}ms）`
      : `时间窗：atMs ∈ [0, ${windowMs}]（镜头时长换算）`,
  )
  return sections.join('\n\n')
}

/** 无对齐词表时的就地估算（只作生成输入，不落库）：中文逐字均分 */
function estimateWordsForBeats(text: string, durationMs: number): NarrationWord[] {
  const chars = Array.from(text.replace(/\s+/g, ''))
  if (!chars.length) return []
  const step = durationMs / chars.length
  return chars.map((char, index) => ({
    text: char,
    startMs: Math.round(index * step),
    endMs: Math.round((index + 1) * step),
  }))
}

function beatFailure(reason: string) {
  return new AppError('BEATS_GENERATION_FAILED', `节拍生成失败：${reason}`, 502, true)
}

function parseJsonContent(content: string): unknown {
  const cleaned = content.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
  try {
    return JSON.parse(cleaned)
  } catch {
    // response_format 不被 provider 支持时，内容可能混有说明文字：截取最外层花括号
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1))
    throw new Error('内容中找不到 JSON')
  }
}

const CHART_NOTE_PREFIX = 'chart:'
const TARGET_UNALIGNED_MARK = '[未对齐元素表]'

/** note 是否携带合法 chart: 载荷（仅查 JSON 合法性；type/values 的深校验由渲染端 parseChartPayload 兜底） */
function isValidChartNote(note: string): boolean {
  const trimmed = note.trim()
  if (!trimmed.startsWith(CHART_NOTE_PREFIX)) return false
  try {
    JSON.parse(trimmed.slice(CHART_NOTE_PREFIX.length))
    return true
  } catch {
    return false
  }
}

// ---------- karaoke 逐词点亮载荷（锚点 → 词序列落料） ----------

/** karaoke 载荷 note 前缀（与渲染端解析约定一致），导出供测试与文档对照 */
export const KARAOKE_NOTE_PREFIX = 'karaoke:'

/** karaoke 样式三选一（与渲染端约定一致），缺省/非法值一律归 fill */
const KARAOKE_STYLES = ['fill', 'highlight', 'underline'] as const
export type KaraokeStyle = (typeof KARAOKE_STYLES)[number]

/** 落料后的完整载荷（渲染端消费形态）：words 时间系与 shot.narration.words 一致（相对镜头起点） */
export type KaraokePayload = { words: NarrationWord[]; style: KaraokeStyle }

/** karaoke 数量纪律上限：金句手法 2-3 处封顶，超过即滥用（type-rhythm-sync 卡片纪律），导出供测试 */
export const KARAOKE_MAX_PER_SCOPE = 3

/** 匹配失败降级时留在 note 里的标记（与 [未对齐元素表] 同风格，供 UI 与人工排查） */
const KARAOKE_UNMATCHED_MARK = '[karaoke锚点未命中词表已降级]'

/** note 是否携带合法 karaoke: 载荷（仅查 JSON 合法性；锚点/词表深校验由 resolveKaraokeBeats 负责） */
function isValidKaraokeNote(note: string): boolean {
  const trimmed = note.trim()
  if (!trimmed.startsWith(KARAOKE_NOTE_PREFIX)) return false
  try {
    JSON.parse(trimmed.slice(KARAOKE_NOTE_PREFIX.length))
    return true
  } catch {
    return false
  }
}

/** 匹配用归一化：去掉标点/符号/空白、拉丁字符小写折叠——只留承载语义的字符做比对 */
function normalizeForAnchorMatch(text: string): string {
  return text.replace(/[\p{P}\p{S}\s]/gu, '').toLowerCase()
}

/**
 * 锚点句子 → 词表连续词序列模糊匹配（纯函数，导出供测试）。
 * 做法：词表逐词归一化后拼成长串并记录「字符下标 → 词下标」映射，锚点归一化后做子串定位；
 * 命中则把覆盖区间向外扩到词边界，返回连续词子数组。一个算法同时容忍三类差异：
 * 标点/空白差异（归一化消除）、AI 摘句多带/少带标点、锚点边界切在词中间（扩到词边界兜住整词）。
 * 多处命中取最早一处（金句在一镜台词里通常唯一）；找不到返回 null，由调用方降级处理。
 */
export function matchAnchorToWords(anchor: string, words: NarrationWord[]): NarrationWord[] | null {
  const target = normalizeForAnchorMatch(anchor)
  if (!target) return null
  let combined = ''
  const charToWord: number[] = []
  words.forEach((word, index) => {
    const normalized = normalizeForAnchorMatch(word.text)
    combined += normalized
    for (let i = 0; i < normalized.length; i += 1) charToWord.push(index)
  })
  const pos = combined.indexOf(target)
  if (pos < 0) return null
  const firstWord = charToWord[pos]
  const lastWord = charToWord[pos + target.length - 1]
  return words.slice(firstWord, lastWord + 1)
}

/** style 字段宽容收敛：非法/缺省一律 fill（渲染端拿到的永远是三选一之一） */
function coerceKaraokeStyle(value: unknown): KaraokeStyle {
  return typeof value === 'string' && (KARAOKE_STYLES as readonly string[]).includes(value)
    ? (value as KaraokeStyle)
    : 'fill'
}

/**
 * karaoke 锚点落料（纯函数，导出供测试）：把 AI 产出的锚点形态 note（karaoke:{"anchor":...,"style":...}）
 * 解析后在词表上匹配连续词序列，截取回填成渲染端消费的完整载荷（karaoke:{"words":[...],"style":...}），
 * 同时把 atMs 对齐到句首词 startMs、anchor 字段对齐到句首词原文（句子止点由载荷内最后一词的 endMs 表达，
 * BeatEvent 契约没有 durationMs 字段）。三条降级路径都不丢事件：
 * - JSON 坏：剥前缀保留其余文字（与 chart: 坏载荷同一先例）；
 * - 锚点在词表中找不到连续词序列：降级为普通事件，note 保留金句原文 + 降级标记；
 * - note 已是完整载荷形态（有 words 数组，人工编辑/二次处理场景）：原样保留不重复落料。
 * 每次降级都往 warnings 里记一条，由调用方决定日志口径。
 */
export function resolveKaraokeBeats(
  beats: BeatEvent[],
  words: NarrationWord[],
): { beats: BeatEvent[]; warnings: string[] } {
  const warnings: string[] = []
  const resolved = beats.map((beat, index) => {
    const trimmed = beat.note.trim()
    if (!trimmed.startsWith(KARAOKE_NOTE_PREFIX)) return beat
    let raw: unknown
    try {
      raw = JSON.parse(trimmed.slice(KARAOKE_NOTE_PREFIX.length))
    } catch {
      warnings.push(`第 ${index + 1} 拍 karaoke 载荷不是合法 JSON，已剥前缀降级为普通 ${beat.action}`)
      return { ...beat, note: trimmed.slice(KARAOKE_NOTE_PREFIX.length).trim() }
    }
    const record = (raw && typeof raw === 'object' ? raw : {}) as { anchor?: unknown; style?: unknown; words?: unknown }
    if (Array.isArray(record.words)) return beat
    const anchor = typeof record.anchor === 'string' ? record.anchor.trim() : ''
    const matched = anchor ? matchAnchorToWords(anchor, words) : null
    if (!matched || matched.length === 0) {
      warnings.push(
        `第 ${index + 1} 拍 karaoke 锚点「${anchor || '（空）'}」在词表里找不到连续词序列，已降级为普通 ${beat.action}`,
      )
      return { ...beat, note: anchor ? `强调金句「${anchor}」${KARAOKE_UNMATCHED_MARK}` : KARAOKE_UNMATCHED_MARK }
    }
    const payload: KaraokePayload = { words: matched, style: coerceKaraokeStyle(record.style) }
    return {
      ...beat,
      atMs: matched[0].startMs,
      anchor: matched[0].text,
      note: `${KARAOKE_NOTE_PREFIX}${JSON.stringify(payload)}`,
    }
  })
  return { beats: resolved, warnings }
}

/**
 * karaoke 节拍纪律校验（纯函数，导出供测试；违反不阻断生成，只产 warning 文案——与 lintBeats 同范式，
 * 但 beat-rules.ts 位于 lib/library/ 本任务不可改，故校验落在生成端）：
 * 1. karaoke 事件数量 > KARAOKE_MAX_PER_SCOPE 告警（传单镜 beats 查单镜、传全片拼接查全片）；
 * 2. 完整载荷的 words 时序校验：非空、每词 startMs ≤ endMs、相邻词 startMs 非降。
 */
export function lintKaraokeBeats(beats: BeatEvent[]): string[] {
  const warnings: string[] = []
  const karaokeBeats = beats
    .map((beat, index) => ({ beat, index }))
    .filter(({ beat }) => beat.note.trim().startsWith(KARAOKE_NOTE_PREFIX))
  if (karaokeBeats.length > KARAOKE_MAX_PER_SCOPE) {
    warnings.push(
      `karaoke 节拍共 ${karaokeBeats.length} 处，超过纪律上限 ${KARAOKE_MAX_PER_SCOPE}：逐词点亮只配金句/结论/定义句，处处点亮等于处处不亮，删到 ≤${KARAOKE_MAX_PER_SCOPE} 处`,
    )
  }
  for (const { beat, index } of karaokeBeats) {
    if (!isValidKaraokeNote(beat.note)) continue
    const parsed = JSON.parse(beat.note.trim().slice(KARAOKE_NOTE_PREFIX.length)) as { words?: unknown }
    if (!Array.isArray(parsed.words)) continue // 锚点形态（未落料）不做时序校验
    if (parsed.words.length === 0) {
      warnings.push(`第 ${index + 1} 拍 karaoke 载荷 words 为空数组：没有词可点亮，应降级或删除`)
      continue
    }
    let prevStart = -Infinity
    for (const [wordIndex, item] of parsed.words.entries()) {
      const word = (item && typeof item === 'object' ? item : {}) as { text?: unknown; startMs?: unknown; endMs?: unknown }
      if (typeof word.startMs !== 'number' || typeof word.endMs !== 'number') {
        warnings.push(`第 ${index + 1} 拍 karaoke 载荷第 ${wordIndex + 1} 词缺 startMs/endMs 数字字段`)
        break
      }
      if (word.endMs < word.startMs) {
        warnings.push(
          `第 ${index + 1} 拍 karaoke 载荷第 ${wordIndex + 1} 词 endMs=${word.endMs} 早于 startMs=${word.startMs}：词区间倒挂`,
        )
        break
      }
      if (word.startMs < prevStart) {
        warnings.push(
          `第 ${index + 1} 拍 karaoke 载荷第 ${wordIndex + 1} 词 startMs=${word.startMs} 早于前一词 ${prevStart}：words 必须按时间升序`,
        )
        break
      }
      prevStart = word.startMs
    }
  }
  return warnings
}

/**
 * AI 返回节拍的生成后处理（纯函数，导出供测试）：
 * 1. chart: note 合法性校验——坏 JSON 剥掉 chart: 前缀保留其余文字（渲染端遇坏载荷只会回退文本，先剥前缀避免协议噪音）；
 * 2. 有 elements 时 target 归一（全等→包含→去空格宽松，复用 QC 同一把尺子）：命中改写为元素表 name 原文；
 *    未命中且非文字层语义名的保留原文、note 追加 [未对齐元素表]（不丢弃，交 COMP-07 与人工裁决）；
 *    合法 chart:/karaoke: 载荷的 note 不追加标记（追加任何后缀都会弄坏 JSON，坏一处载荷比少一个标记更亏）。
 * karaoke: 坏 JSON 不在这里剥前缀——统一交 resolveKaraokeBeats 处理并记 warning。
 */
export function postprocessGeneratedBeats(beats: BeatEvent[], elements: ShotElement[]): BeatEvent[] {
  const elementNames = elements.map((element) => element.name)
  return beats.map((beat) => {
    let note = beat.note
    if (note.trim().startsWith(CHART_NOTE_PREFIX) && !isValidChartNote(note)) {
      note = note.trim().slice(CHART_NOTE_PREFIX.length).trim()
    }
    let target = beat.target
    if (elementNames.length) {
      const matched = matchBeatTargetToElement(target, elementNames)
      if (matched) {
        target = matched
      } else if (!isTextLayerSemanticName(target) && !isValidChartNote(note) && !isValidKaraokeNote(note)) {
        note = note ? `${note}${TARGET_UNALIGNED_MARK}` : TARGET_UNALIGNED_MARK
      }
    }
    if (note === beat.note && target === beat.target) return beat
    return { ...beat, target, note }
  })
}

/** enter 提前量可能把 atMs 减成负数；schema min(0) 会整条丢弃，先钳到 0 保住事件 */
function clampNegativeAtMs(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object') return raw
  const record = raw as { beats?: unknown }
  if (!Array.isArray(record.beats)) return raw
  const beats = record.beats.map((item) => {
    if (item && typeof item === 'object' && typeof (item as { atMs?: unknown }).atMs === 'number' && (item as { atMs: number }).atMs < 0) {
      return { ...(item as Record<string, unknown>), atMs: 0 }
    }
    return item
  })
  return { ...record, beats }
}

async function requestBeats(provider: TextProvider, shot: Shot, words: NarrationWord[], estimated: boolean): Promise<BeatEvent[]> {
  const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/chat/completions`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
    body: JSON.stringify({
      model: provider.model,
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: buildSystemPrompt({ hasElements: (shot.elements?.length ?? 0) > 0 }) },
        { role: 'user', content: buildUserPrompt(shot, words, estimated) },
      ],
    }),
  })
  if (!response.ok) throw beatFailure(`文本服务返回 ${response.status}: ${(await response.text()).slice(0, 200)}`)
  const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const content = result.choices?.[0]?.message?.content || ''
  if (!content.trim()) throw beatFailure('模型返回了空内容')
  let raw: unknown
  try {
    raw = parseJsonContent(content)
  } catch {
    throw beatFailure('模型输出不是有效的 JSON')
  }
  if (Array.isArray(raw)) raw = { beats: raw }
  let parsed: z.infer<typeof GeneratedBeatsSchema>
  try {
    parsed = GeneratedBeatsSchema.parse(clampNegativeAtMs(raw))
  } catch {
    throw beatFailure('模型输出不是有效的节拍 JSON')
  }
  const beats = parsed.beats.filter((beat): beat is BeatEvent => beat !== null)
  if (!beats.length) throw beatFailure('模型没有返回任何有效的节拍事件')
  return beats
}

/** 为单个镜头生成节拍单并写回 shot.beats，返回更新后的项目 */
export async function generateShotBeats(projectId: string, shotId: string): Promise<Project> {
  const project = await getProject(projectId)
  const shot = project.shots.find((item) => item.id === shotId)
  if (!shot) throw new AppError('SHOT_NOT_FOUND', '镜头不存在', 404)
  if (!shot.scriptText.trim()) {
    throw new AppError('BEATS_NO_SCRIPT', '该镜头没有台词，节拍无从锚定：请先写台词', 400)
  }
  const narration = shot.narration
  let words = narration?.words ?? []
  let estimated = false
  if (!words.length) {
    if (!narration || narration.durationMs <= 0) {
      throw new AppError(
        'NARRATION_REQUIRED',
        '该镜头还没有配音：请先生成 TTS 或上传录音——节拍锚定在配音的词级时间戳上，没有音频就没有主时间轴',
        400,
      )
    }
    words = estimateWordsForBeats(shot.scriptText, narration.durationMs)
    estimated = true
  }
  const provider = await getProviderConfig('text')
  if (!provider.apiKey || !provider.baseUrl || !provider.model) {
    throw new AppError(
      'TEXT_PROVIDER_MISSING',
      '未配置文本模型服务：请在设置页填写文本服务地址、模型与 API Key，或在配音对话框中手动编排节拍',
      400,
    )
  }
  const beats = await requestBeats(provider, shot, words, estimated)
  // karaoke 锚点落料在 postprocess（target 归一）之后、normalize（排序/去重）之前：落料会改写 atMs，须赶在排序前
  const karaokeResolved = resolveKaraokeBeats(postprocessGeneratedBeats(beats, shot.elements ?? []), words)
  for (const warning of karaokeResolved.warnings) {
    console.warn(`[beat-generator] 镜头 ${shot.sequence}（${shot.id}）${warning}`)
  }
  const normalized = normalizeBeats(karaokeResolved.beats, shot)
  for (const warning of lintKaraokeBeats(normalized)) {
    console.warn(`[beat-generator] 镜头 ${shot.sequence}（${shot.id}）${warning}`)
  }
  return updateProject(projectId, {
    shots: project.shots.map((item) => (item.id === shotId ? { ...item, beats: normalized } : item)),
  })
}

/** 全项目批量：串行处理有配音（durationMs>0）的镜头，避免并发打爆 provider；单镜失败跳过 */
export async function generateAllBeats(projectId: string): Promise<Project> {
  let project = await getProject(projectId)
  const eligible = project.shots.filter((shot) => (shot.narration?.durationMs ?? 0) > 0 && shot.scriptText.trim())
  if (!eligible.length) {
    throw new AppError(
      'NARRATION_REQUIRED',
      '没有任何镜头有配音：请先生成/上传配音再批量生成节拍（节拍锚定在配音时间戳上）',
      400,
    )
  }
  const failures: string[] = []
  for (const shot of eligible) {
    try {
      project = await generateShotBeats(projectId, shot.id)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      failures.push(`镜头 ${shot.sequence}：${message}`)
      console.warn(`[beat-generator] 镜头 ${shot.sequence}（${shot.id}）节拍生成失败，跳过：${message}`)
    }
  }
  if (failures.length === eligible.length) {
    throw new AppError('BEATS_GENERATION_FAILED', `全部 ${eligible.length} 个镜头的节拍生成都失败了。首个错误——${failures[0]}`, 502, true)
  }
  // 全片 karaoke 纪律复查：单镜生成时互相看不见，这里拼全片再查一次「金句手法 ≤3 处」
  for (const warning of lintKaraokeBeats(project.shots.flatMap((shot) => shot.beats ?? []))) {
    console.warn(`[beat-generator] 全片复查：${warning}`)
  }
  return project
}
