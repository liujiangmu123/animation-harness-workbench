import { randomUUID } from 'node:crypto'
import { z } from 'zod'
import { AspectRatioSchema, EMPTY_SHOT_MOTION, GenerationMethodSchema, MediaTypeSchema, RollTypeSchema, type Shot } from '@/lib/contracts'
import {
  clampNumber,
  clampString,
  coerceEnum,
  dedupeAdjacent,
  describeEnumRepair,
  DUPLICATE_SCRIPT_WARNING,
  extractJsonBlock,
  previewValue,
  summarizeRepairs,
} from '@/lib/llm-json'
import { getProviderConfig } from '@/lib/settings-store'
import {
  FactCheckSchema,
  NarrativeRoleSchema,
  ProblemKindSchema,
  ProjectScienceSchema,
  ScienceAudienceSchema,
  ScienceSourceSchema,
  ShotScienceSchema,
  TopicBlindspotRequestSchema,
  TopicBlindspotScanSchema,
  type NarrativeRole,
  type ProjectScience,
  type ScienceAudience,
  type TopicBlindspotScan,
} from '@/lib/science/schemas'

export const ScienceScriptRequestSchema = z.object({
  theme: z.string().trim().min(1),
  topic: z.string().trim().default(''),
  audience: ScienceAudienceSchema.default('general'),
  aspectRatio: AspectRatioSchema,
  shotCount: z.number().int().min(1).max(100),
  tone: z.string().trim().default(''),
  replace: z.boolean().default(true),
  // 观众真实持有的常见误解(R3:强制消费,只反驳用户声明的误解)
  misconceptions: z.array(z.string()).default([]),
  // 盲区扫描勾选并入的“重点覆盖”(惊奇点/认知缺口):每条至少一镜显式覆盖
  focusPoints: z.array(z.string()).default([]),
})

export type ScienceScriptRequest = z.input<typeof ScienceScriptRequestSchema>
type ParsedRequest = z.infer<typeof ScienceScriptRequestSchema>
export type ScienceScriptResult = { shots: Shot[]; science: ProjectScience }

const AUDIENCE_PROFILES: Record<ScienceAudience, { label: string; speech: string; visual: string; durationFactor: number }> = {
  children: { label: '儿童', speech: '句子短、语速慢,多用比喻和提问,完全不用术语', visual: '明亮卡通插画,大色块,画面里几乎不出现文字', durationFactor: 1.2 },
  general: { label: '大众', speech: '口语化,一句话一个信息点,术语一出现立刻用大白话解释', visual: '真实场景为主,叠加简洁图形与关键词', durationFactor: 1 },
  professional: { label: '专业', speech: '可保留必要术语,结论先行,证据链完整,不绕弯', visual: '严谨示意图与数据图表,标注精确', durationFactor: 0.9 },
}

const ROLE_PLAYBOOK: Record<NarrativeRole, { duration: number; rollType: Shot['rollType']; mediaType: Shot['mediaType']; generationMethod: Shot['generationMethod'] }> = {
  hook: { duration: 3, rollType: 'a-roll', mediaType: 'video', generationMethod: 'manual' },
  problem: { duration: 4, rollType: 'a-roll', mediaType: 'video', generationMethod: 'manual' },
  explain: { duration: 5, rollType: 'b-roll', mediaType: 'motion', generationMethod: 'hyperframes' },
  analogy: { duration: 5, rollType: 'b-roll', mediaType: 'image', generationMethod: 'gpt-image' },
  evidence: { duration: 4, rollType: 'b-roll', mediaType: 'motion', generationMethod: 'remotion' },
  summary: { duration: 5, rollType: 'a-roll', mediaType: 'video', generationMethod: 'manual' },
  cta: { duration: 3, rollType: 'a-roll', mediaType: 'video', generationMethod: 'manual' },
}

// 黄金结构分配:1 钩子 → 1-2 认知缺口 → 解释/类比/证据循环 → 1 总结CTA
export function allocateNarrativeRoles(count: number): NarrativeRole[] {
  if (count <= 0) return []
  if (count === 1) return ['hook']
  if (count === 2) return ['hook', 'summary']
  if (count === 3) return ['hook', 'explain', 'summary']
  const problemCount = count >= 8 ? 2 : 1
  const cycle: NarrativeRole[] = ['explain', 'analogy', 'evidence']
  const middle = Array.from({ length: count - 2 - problemCount }, (_, index) => cycle[index % cycle.length])
  return ['hook', ...(Array.from({ length: problemCount }, () => 'problem') as NarrativeRole[]), ...middle, 'summary']
}

const newShotId = () => `shot_${randomUUID().replaceAll('-', '').slice(0, 12)}`
const round1 = (value: number) => Math.round(Math.min(600, Math.max(0.5, value)) * 10) / 10

function hookScript(topic: string, audience: ScienceAudience): string {
  if (audience === 'children') return `你知道吗?${topic}里藏着一个连很多大人都会答错的小秘密——你敢猜一猜答案吗?`
  if (audience === 'professional') return `关于${topic},业内引用最多的那条经验,对照最新数据很可能恰好相反。给我 60 秒,用证据说话。`
  return `你以为${topic}就是你想的那样?其实大约七成人都理解错了——接下来 60 秒,只讲清真正的关键一步。`
}

function scriptFor(role: NarrativeRole, nth: number, topic: string, audience: ScienceAudience): string {
  switch (role) {
    case 'hook':
      return hookScript(topic, audience)
    case 'problem':
      return nth === 0
        ? `先别划走,想一个问题:我们几乎天天遇到${topic},可真要解释“为什么”,大多数人第一句就卡住。卡住的那一步,才是真正值得讲的。`
        : `更拧巴的是,网上的说法还互相打架:有人说完全没事,有人说千万别碰。到底信谁?别站队,往下看证据。`
    case 'explain':
      return nth % 3 === 0
        ? `先看现象:${topic}发生的时候,你最容易注意到的是____(填一个肉眼可见、人人有感的细节)。记住这个细节,原理就从它讲起。`
        : nth % 3 === 1
          ? `原理其实一句话:____(20 字以内说清机制),翻译成大白话就是____。记住,这条视频只讲这一个机制,别的以后再说。`
          : `搞懂之后你马上能做两件事:第一,____;第二,____(要具体到今天就能执行的步骤)。`
    case 'analogy':
      return `打个比方:${topic}就像小区的快递驿站——____对应包裹,____对应取件码(把角色一一对应填进去)。要是这个比方讲不通,就换水管、电梯再试,直到外行 30 秒内点头。`
    case 'evidence':
      return `先猜一下:关于${topic},____大概是多少?把你的估计记在心里。——揭晓:____ 年发表在《____》的研究,样本量 ____,结论是____(数字、机构、年份缺一不可)。和你猜的差了多少?这个落差就是今天最该记住的点。出处放在屏幕角落,片尾还有完整参考来源页。`
    case 'summary':
      return `回到开头那个没说完的问题——${topic},现在可以一句话带走:记住____就够了(把核心结论压缩到 20 字内,必须呼应并闭合开场缺口)。如果这条视频让你重新理解了它,转发给那个总和你争这件事的人;关注我,下期继续拆下一个误区。`
    case 'cta':
      return `如果你也遇到过${topic}的坑,评论区说说你的经历;关注我,每周拆一个被讲错的常识。`
  }
}

function visualFor(role: NarrativeRole, nth: number, ratio: string, topic: string, audience: ScienceAudience): string {
  const style = AUDIENCE_PROFILES[audience].visual
  switch (role) {
    case 'hook':
      return `${ratio} 真人正面口播,中近景直视镜头,背景干净偏暗,开场叠加一个大号反差关键词或数字,前 3 秒必须有明确视觉焦点,右侧留字幕安全区。`
    case 'problem':
      return `${ratio} 口播近景与黑屏白字提问交替,画面中央一个醒目的问号符号,节奏留半拍停顿,情绪是好奇而不是焦虑。`
    case 'explain':
      return nth % 3 === 0
        ? `${ratio} ${topic}的现象特写:聚焦一个可观察细节,画面只保留一个主体,${style}。`
        : nth % 3 === 1
          ? `${ratio} 图解动画:把${topic}的机制拆成 2-3 步依次点亮,一屏只出现一个概念,克制的强调色,信息密度低。`
          : `${ratio} 步骤清单卡片逐条弹出,编号醒目,每条不超过 8 个字,底部留字幕安全区。`
    case 'analogy':
      return `${ratio} 左右分屏对照插画:左侧是${topic}的抽象示意,右侧是日常事物(如快递驿站),同色连线一一对应,${style}。`
    case 'evidence':
      return `${ratio} 数据可视化动画(POE 微序列):先出现“你猜是多少?”的预估占位,再揭示真实数据;柱状图从零基线起,数字滚动呈现关键结论,画面固定位置标注来源与样本量,图表干净无装饰噪音。`
    case 'summary':
      return `${ratio} 真人口播收尾,中景缓慢推近,底部字幕条预留“参考来源见片尾”,结尾定格出关注引导版式。`
    case 'cta':
      return `${ratio} 真人口播特写,语气轻松,画面出现关注按钮动效引导,节奏干脆。`
  }
}

function notesFor(role: NarrativeRole, audience: ScienceAudience): string {
  const speech = AUDIENCE_PROFILES[audience].speech
  switch (role) {
    case 'hook':
      return `钩子=信息缺口:先说出观众已知或深信的一句,再当场打破(锚定“半懂反常”);纯视觉炸场不开缺口等于白炸,答案留给后续镜头兑现。前 3 秒必须具体、量化;示例数字发布前替换为可核实数据。受众:${speech}。`
    case 'problem':
      return '认知缺口:先让观众意识到“我居然说不清”,只抛问题不给答案,答案交给解释镜头;开出的缺口必须在后续镜头闭合,不许抛谜不解。'
    case 'explain':
      return `解释三段式:现象→原理→行动指引。每 15 秒安排一个新兴趣点(反转/证据/小实验);${speech}。`
    case 'analogy':
      return '电梯原则:30 秒让完全不懂的人听懂。类比只解释核心机制,别把细节全塞进比方里。'
    case 'evidence':
      return '证据镜头走 POE 微序列:先让观众预估→再揭示数据→点破落差。信源严谨性:关键结论必须标注论文/权威指南/样本量;核实完成前保持“未核实”,片尾统一放参考来源页。'
    case 'summary':
      return '总结+行动引导:必须回收并闭合开场打开的信息缺口,再给一个具体的社交动作(转发/评论/关注)。结尾画面保留参考来源页。'
    case 'cta':
      return '行动引导:动作指令要单一、具体,不要同时要求点赞+关注+转发。'
  }
}

function buildLocalShot(role: NarrativeRole, nth: number, index: number, input: ParsedRequest, topic: string): Shot {
  const playbook = ROLE_PLAYBOOK[role]
  return {
    id: newShotId(),
    sequence: index + 1,
    rollType: playbook.rollType,
    mediaType: playbook.mediaType,
    durationSec: round1(playbook.duration * AUDIENCE_PROFILES[input.audience].durationFactor),
    scriptText: scriptFor(role, nth, topic, input.audience),
    visualPrompt: visualFor(role, nth, input.aspectRatio, topic, input.audience),
    generationMethod: playbook.generationMethod,
    notes: notesFor(role, input.audience),
    motion: { ...EMPTY_SHOT_MOTION },
    assetVersions: [],
    taskStatus: 'idle',
    reviewStatus: 'unreviewed',
    science: ShotScienceSchema.parse({
      narrativeRole: role,
      analogy: role === 'analogy' ? `把${topic}的核心机制映射到日常事物(快递驿站/水管/电梯三选一),本体与喻体逐项连线一一对应,并标注类比失效边界` : '',
      sources: role === 'evidence'
        ? [{ title: '待核实:研究/权威指南名称(发布前替换)', note: '补齐年份、机构、样本量,核实后把 factCheck 改为 verified' }]
        : [],
      factCheck: 'unverified',
      // problem 子类型:首个是提问,其后呈现异常现象;误解纠正由 applyMisconceptionShot 覆盖
      problemKind: role === 'problem' ? (nth === 0 ? 'question' : 'anomaly') : undefined,
      // 总结镜头默认承担“闭合开场缺口”的职责(R2:缺口必闭环)
      gapClosed: role === 'summary' ? true : undefined,
    }),
  }
}

// R3/R4:强制消费用户声明的误解——首个 problem 镜头(无则回退首镜 hook)改造为误解纠正镜头,
// 只反驳用户声明的误解(禁自创稻草人),refutation 预填“因果替代解释”,并指派其后首个解释/证据镜头闭合该缺口
function applyMisconceptionShot(shots: Shot[], misconceptions: string[], input: ParsedRequest): void {
  const first = misconceptions[0]
  if (!first) return
  const target = shots.find((shot) => shot.science?.narrativeRole === 'problem') ?? shots[0]
  if (!target?.science) return
  target.science.problemKind = 'misconception'
  target.science.refutation = `如果“${first}”不成立,真正的机制是:____(一句话因果替代解释,发布前替换为可核实结论)`
  target.scriptText = `很多人一直相信:“${first}”。这句话流传得太广了——先别急着站队,接下来用证据看看它到底错在哪,真正的原因又是什么。`
  target.visualPrompt = `${input.aspectRatio} 分屏对照画面:左侧再现“${first}”的画面表述并加“常见误解”角标,右侧预留正解示意的位置,${AUDIENCE_PROFILES[input.audience].visual}。`
  target.notes = '误解纠正镜头:只反驳观众真实持有的误解,禁止自创稻草人;refutation 已预填因果替代解释模板,发布前替换为可核实表述,并由后续解释/证据镜头展开。'
  const closer = shots.find((shot) => shot.sequence > target.sequence && (shot.science?.narrativeRole === 'explain' || shot.science?.narrativeRole === 'evidence'))
  if (closer?.science) closer.science.gapClosed = true
}

// 盲区扫描并入的“重点覆盖”(惊奇点/认知缺口)在本地回退同样消费:
// 每条挂进一个镜头的 notes,优先钩子与证据镜头(与模型路径的指令一致),溢出的按序落到其余镜头
function applyFocusPoints(shots: Shot[], focusPoints: string[]): void {
  if (!focusPoints.length || !shots.length) return
  const preferred = shots.filter((shot) => shot.science?.narrativeRole === 'hook' || shot.science?.narrativeRole === 'evidence')
  const rest = shots.filter((shot) => !preferred.includes(shot))
  const targets = [...preferred, ...rest]
  focusPoints.forEach((point, index) => {
    const target = targets[index % targets.length]
    const line = `重点覆盖:${point}(此镜必须覆盖这一惊奇点/认知缺口,优先做成钩子的信息缺口或证据的 POE 素材)`
    target.notes = target.notes ? `${target.notes}\n${line}` : line
  })
}

// R2:缺口必闭环——打开的信息缺口若没有足额的 gapClosed 镜头,在最后一镜 notes 显式警示(不静默)。
// 无法把缺口精确映射到镜头,采用保守配额制:第 n 个闭合镜头视为闭合第 n 条缺口,超额缺口全部列入警示。
export function annotateUnclosedLoops(shots: Shot[], openLoops: string[]): Shot[] {
  const last = shots.at(-1)
  if (!last || !openLoops.length) return shots
  const closerCount = shots.filter((shot) => shot.science?.gapClosed === true).length
  const unclosed = openLoops.slice(closerCount)
  if (!unclosed.length) return shots
  const warning = `待闭合缺口:${unclosed.join('、')}`
  last.notes = last.notes ? `${last.notes}\n${warning}` : warning
  return shots
}

// 本地回退:无 API Key 或调用失败时按黄金结构生成有指导价值的脚本骨架
export function generateLocalScienceScript(rawInput: ScienceScriptRequest): ScienceScriptResult {
  const input = ScienceScriptRequestSchema.parse(rawInput)
  const topic = input.topic || input.theme
  const misconceptions = input.misconceptions.map((item) => item.trim()).filter(Boolean)
  const roles = allocateNarrativeRoles(input.shotCount)
  const seen: Partial<Record<NarrativeRole, number>> = {}
  const shots = roles.map((role, index) => {
    const nth = seen[role] ?? 0
    seen[role] = nth + 1
    return buildLocalShot(role, nth, index, input, topic)
  })
  if (misconceptions.length) applyMisconceptionShot(shots, misconceptions, input)
  // 顺序约束:applyMisconceptionShot 会整体改写目标镜头的 notes,重点覆盖必须在其后追加才不丢失
  applyFocusPoints(shots, input.focusPoints.map((item) => item.trim()).filter(Boolean))
  const openLoops = [
    `${topic}:开场打破“你以为的答案”之后,真正的解释是什么(由总结镜头闭合)`,
    ...(misconceptions.length ? [`误解“${misconceptions[0]}”需要一句因果替代解释来闭合`] : []),
  ]
  const science = ProjectScienceSchema.parse({
    topic,
    audience: input.audience,
    keyTakeaway: `关于${topic},只需要记住一句话:____(发布前替换为你最想让观众带走的结论)。`,
    misconceptions: misconceptions.length
      ? misconceptions
      : [
          `很多人以为${topic}是____,其实____(写出你要纠正的最常见说法)。`,
          `“${topic}跟我没关系”——恰恰相反,它直接影响____(写出与观众的利害关联)。`,
        ],
    openLoops,
  })
  return { shots: annotateUnclosedLoops(shots, openLoops), science }
}

const GeneratedScienceShotSchema = z.object({
  narrativeRole: NarrativeRoleSchema.catch('explain'),
  scriptText: z.string().catch(''),
  visualPrompt: z.string().catch(''),
  // 枚举与数值字段保留原始值直通规范化管道:coerceEnum 近似修正、clampNumber 越界钳制,
  // 修复动作记录进 repairs(替代旧 .catch 固定值的静默回退)
  durationSec: z.unknown(),
  rollType: z.unknown(),
  mediaType: z.unknown(),
  generationMethod: z.unknown(),
  analogy: z.string().catch(''),
  sources: z.array(ScienceSourceSchema).catch([]),
  factCheck: FactCheckSchema.catch('unverified'),
  notes: z.string().catch(''),
  problemKind: ProblemKindSchema.optional().catch(undefined),
  refutation: z.string().catch(''),
  gapClosed: z.boolean().optional().catch(undefined),
})

const GeneratedScienceResponseSchema = z.object({
  topic: z.string().catch(''),
  keyTakeaway: z.string().catch(''),
  misconceptions: z.array(z.string()).catch([]),
  openLoops: z.array(z.string()).catch([]),
  shots: z.array(GeneratedScienceShotSchema).min(1),
})

/** 镜头台词/画面提示词的钳制上限(字符):防单镜超长字段撑爆界面与下游提示词 */
const SCRIPT_TEXT_MAX = 600
const VISUAL_PROMPT_MAX = 800

const appendNote = (notes: string, line: string) => (notes ? `${notes}\n${line}` : line)

const SCIENCE_SYSTEM_PROMPT = [
  '你是资深科普短视频编导,严格按科普黄金结构编排镜头:',
  '钩子(第 1 镜,0-3 秒,信息缺口范式:先声明观众已知或深信的说法,再用反例当场打破,把观众锚定在“半懂反常”上;必须具体、量化,禁止只堆视觉奇观而不打开认知缺口,答案留给后续镜头兑现)',
  '→ 问题/认知缺口(problem 镜头用 problemKind 标注子类型:question=提问/anomaly=异常现象/misconception=误解纠正;缺口要具体到观众会答错的程度,并把全片打开的缺口逐条写进顶层 openLoops)',
  '→ 解释(现象→原理→行动指引三段式)→ 类比(电梯原则:30 秒让外行听懂,把抽象原理映射到日常事物,本体喻体一一对应)',
  '→ 证据(POE 微序列:先让观众预估一个数字或结果,再揭示真实数据,最后点破预估与真实的落差;关键结论必须标注信源:论文/权威指南/样本量)',
  '→ 总结+行动引导(末镜,总结必须回收开场打开的信息缺口并把该镜 gapClosed 设为 true;openLoops 里每个缺口都必须在某一镜闭合并把该镜 gapClosed 标 true;提示片尾参考来源页)。',
  '用户提供常见误解清单时必须逐条消费:为每条误解安排一个 problemKind="misconception" 的镜头,先复述该误解再明确指出它错了,该镜头的 refutation 字段必须写一句“因果替代解释”(回答“如果误解不成立,真正的原因是什么”),并由后续 explain/evidence 镜头展开;只反驳用户声明的误解,严禁自创用户没提过的错误说法。',
  '用户提供“重点覆盖”清单(来自选题盲区扫描的惊奇点/认知缺口)时,以下惊奇点/认知缺口必须在分镜中覆盖,每条至少一镜,并优先做成 hook 或 evidence 的素材(惊奇点做成 hook 的信息缺口或 evidence 的 POE 落差,认知缺口做成 problem 的提问并由后续镜头闭合)。',
  '台词必须口语化,禁止堆砌术语;每 15 秒安排一个新兴趣点(反转/证据/小实验);一个视频只讲清一个知识点。',
  '只输出 JSON:{"topic":"一句话核心知识点","keyTakeaway":"观众带走的一句话结论","misconceptions":["要纠正的常见误区"],"openLoops":["全片打开的信息缺口,每条都要有闭合镜头"],"shots":[{"narrativeRole":"hook|problem|explain|analogy|evidence|summary|cta","problemKind":"question|anomaly|misconception,仅 problem 类镜头填写,可省略","scriptText":"口语化台词","visualPrompt":"画面生成提示词","durationSec":3,"rollType":"a-roll|b-roll","mediaType":"image|video|motion|manual","generationMethod":"codex|gpt-image|remotion|hyperframes|manual|custom","analogy":"类比说明,可为空字符串","refutation":"误解镜头必填的一句因果替代解释,其余镜头可为空字符串","gapClosed":false,"sources":[{"title":"信源名称","url":"可选","note":"样本量/年份"}],"notes":"制作备注"}]}。',
  '第一个镜头 narrativeRole 必须是 hook,最后一个必须是 summary 或 cta,shots 数量必须与要求一致。',
].join('')

// 导出以便测试校验 focusPoints/misconceptions 是否进入提示词(入参可用 ScienceScriptRequestSchema.parse 构造)
export function buildScienceUserPrompt(input: ParsedRequest, topic: string): string {
  const profile = AUDIENCE_PROFILES[input.audience]
  const misconceptions = input.misconceptions.map((item) => item.trim()).filter(Boolean)
  const focusPoints = input.focusPoints.map((item) => item.trim()).filter(Boolean)
  return [
    `主题背景:${input.theme}`,
    `核心知识点(一个视频只讲这一个):${topic}`,
    `受众:${profile.label}(用词要求:${profile.speech})`,
    `语气:${input.tone || '清晰、口语化、有节奏'}`,
    `画面比例:${input.aspectRatio}(visualPrompt 以比例开头,视觉风格:${profile.visual})`,
    `镜头数:${input.shotCount}`,
    ...(misconceptions.length
      ? [`观众真实持有的常见误解(必须逐条安排 problemKind="misconception" 的镜头显式纠正,refutation 写因果替代解释;禁止反驳这份清单之外的说法):${misconceptions.map((item, index) => `${index + 1}. ${item}`).join(' ')}`]
      : []),
    ...(focusPoints.length
      ? [`重点覆盖(观众的惊奇点/认知缺口,必须在分镜中覆盖,每条至少一镜,并优先做成 hook 或 evidence 的素材):${focusPoints.map((item, index) => `${index + 1}. ${item}`).join(' ')}`]
      : []),
    'A-Roll 真人口播与 B-Roll 素材镜头交替,台词与画面严格对应。',
  ].join('\n')
}

function normalizeGenerated(
  generated: z.infer<typeof GeneratedScienceResponseSchema>,
  input: ParsedRequest,
  topic: string,
  parseRepairs: string[] = [],
): ScienceScriptResult {
  const local = generateLocalScienceScript(input)
  const repairs = [...parseRepairs]
  // ③数量对齐(既有策略:不足用本地模板补齐、多余截断)——保持策略,补上显式记录
  if (generated.shots.length < input.shotCount) repairs.push(`模型返回${generated.shots.length}镜<请求${input.shotCount}镜,缺口用本地模板补齐`)
  if (generated.shots.length > input.shotCount) repairs.push(`模型返回${generated.shots.length}镜>请求${input.shotCount}镜,已截断多余镜头`)
  const shots = Array.from({ length: input.shotCount }, (_, index): Shot => {
    const item = generated.shots[index]
    if (!item) return local.shots[index]
    const fallback = local.shots[index]
    const tag = `第${index + 1}镜`
    // ④非法枚举:近似修正(小写/去空格/唯一前缀),仍不中则按本地模板逻辑回退——修复降级而非作废
    const rollType = coerceEnum(item.rollType, RollTypeSchema.options, fallback.rollType)
    const mediaType = coerceEnum(item.mediaType, MediaTypeSchema.options, fallback.mediaType)
    const generationMethod = coerceEnum(item.generationMethod, GenerationMethodSchema.options, fallback.generationMethod)
    const duration = clampNumber(item.durationSec, 0.5, 600, fallback.durationSec)
    // ②字段超长钳制:台词 600 字/画面提示词 800 字
    const scriptText = clampString(item.scriptText.trim() || fallback.scriptText, SCRIPT_TEXT_MAX)
    const visualPrompt = clampString(item.visualPrompt.trim() || fallback.visualPrompt, VISUAL_PROMPT_MAX)
    for (const line of [
      describeEnumRepair(`${tag}rollType`, item.rollType, rollType),
      describeEnumRepair(`${tag}mediaType`, item.mediaType, mediaType),
      describeEnumRepair(`${tag}generationMethod`, item.generationMethod, generationMethod),
      duration.status === 'kept' ? '' : duration.status === 'clamped' ? `${tag}durationSec越界钳制为${duration.value}` : `${tag}durationSec非法,回退${duration.value}`,
      scriptText.clamped ? `${tag}scriptText超长截断至${SCRIPT_TEXT_MAX}字` : '',
      visualPrompt.clamped ? `${tag}visualPrompt超长截断至${VISUAL_PROMPT_MAX}字` : '',
    ]) {
      if (line) repairs.push(line)
    }
    return {
      id: newShotId(),
      sequence: index + 1,
      rollType: rollType.value,
      mediaType: mediaType.value,
      durationSec: round1(duration.value),
      scriptText: scriptText.value,
      visualPrompt: visualPrompt.value,
      generationMethod: generationMethod.value,
      notes: item.notes,
      motion: { ...EMPTY_SHOT_MOTION },
      assetVersions: [],
      taskStatus: 'idle',
      reviewStatus: 'unreviewed',
      science: ShotScienceSchema.parse({
        narrativeRole: item.narrativeRole,
        analogy: item.analogy,
        sources: item.sources,
        factCheck: item.factCheck,
        problemKind: item.problemKind,
        refutation: item.refutation,
        gapClosed: item.gapClosed,
      }),
    }
  })
  // ⑤模型复读检测:相邻镜头台词完全相同时在该镜 notes 显式警示,不静默丢弃
  for (const index of dedupeAdjacent(shots.map((shot) => shot.scriptText))) {
    shots[index].notes = appendNote(shots[index].notes, DUPLICATE_SCRIPT_WARNING)
    repairs.push(`第${index + 1}镜台词与上一镜完全重复`)
  }
  const first = shots[0]?.science
  if (first) first.narrativeRole = 'hook'
  const last = shots.at(-1)?.science
  if (shots.length > 1 && last && last.narrativeRole !== 'summary' && last.narrativeRole !== 'cta') last.narrativeRole = 'summary'
  // R3:用户声明的误解是唯一反驳对象,提供时以其为准,不采纳模型自创清单
  const userMisconceptions = input.misconceptions.map((item) => item.trim()).filter(Boolean)
  const science = ProjectScienceSchema.parse({
    topic: generated.topic.trim() || topic,
    audience: input.audience,
    keyTakeaway: generated.keyTakeaway.trim() || local.science.keyTakeaway,
    misconceptions: userMisconceptions.length
      ? userMisconceptions
      : generated.misconceptions.length
        ? generated.misconceptions.slice(0, 6)
        : local.science.misconceptions,
    openLoops: generated.openLoops.map((item) => item.trim()).filter(Boolean).slice(0, 8),
  })
  // 修复动作汇总:generateScienceShots 返回值无 warnings 通道,参照 openLoops 警示先例写进末镜 notes(不静默)
  const summary = summarizeRepairs(repairs)
  const lastShot = shots.at(-1)
  if (summary && lastShot) lastShot.notes = appendNote(lastShot.notes, summary)
  // R2:缺口必闭环——未闭合缺口在末镜 notes 显式警示,不静默
  return { shots: annotateUnclosedLoops(shots, science.openLoops), science }
}

export async function generateScienceShots(rawInput: ScienceScriptRequest): Promise<ScienceScriptResult> {
  const input = ScienceScriptRequestSchema.parse(rawInput)
  const topic = input.topic || input.theme
  const provider = await getProviderConfig('text')
  if (!provider.apiKey || !provider.baseUrl || !provider.model) return generateLocalScienceScript(input)
  try {
    const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/chat/completions`
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
      signal: AbortSignal.timeout(60_000),
      body: JSON.stringify({
        model: provider.model,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SCIENCE_SYSTEM_PROMPT },
          { role: 'user', content: buildScienceUserPrompt(input, topic) },
        ],
      }),
    })
    if (!response.ok) throw new Error(`文本服务返回 ${response.status}`)
    const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
    const extracted = extractJsonBlock(result.choices?.[0]?.message?.content || '')
    if (!extracted.ok) {
      // 提取失败无从修复:沿用既有本地回退,但把原因与原文开头留痕(不静默吞掉)
      console.warn(`[science-generator] 模型输出JSON提取失败(${extracted.error}),已回退本地模板;原文开头:${extracted.snippet}`)
      return generateLocalScienceScript(input)
    }
    const generated = GeneratedScienceResponseSchema.parse(extracted.value)
    return normalizeGenerated(generated, input, topic, extracted.repairs)
  } catch {
    return generateLocalScienceScript(input)
  }
}

// ===== 选题盲区扫描(生成前的可选步骤) =====
// 方法论前置:把“发现你的未知”嵌进产品——创作者动笔前先探测观众的未知的未知
// (误解/惊奇点/认知缺口)与自己的翻车盲区,再决定分镜讲什么。

export type TopicBlindspotInput = z.input<typeof TopicBlindspotRequestSchema>

// 模型输出的宽容解析层:单字段缺失或类型错乱不整体失败,先兜住再清洗限量
const RemoteBlindspotSchema = z.object({
  misconceptions: z.array(z.string()).catch([]),
  surprises: z.array(z.string()).catch([]),
  gaps: z.array(z.string()).catch([]),
  pitfalls: z.array(z.string()).catch([]),
})

function dedupeTrim(items: string[], limit: number): string[] {
  const seen = new Set<string>()
  const output: string[] = []
  for (const item of items) {
    const text = item.trim()
    if (!text || seen.has(text)) continue
    seen.add(text)
    output.push(text)
    if (output.length >= limit) break
  }
  return output
}

// 扫描提示词设计:与其给“聪明角色”,不如给可证伪的验收标准——
// 每条必须具体到“街头提问观众真会答错”的程度,并显式列出反面样例(禁空话/禁稻草人)
const BLINDSPOT_SYSTEM_PROMPT = [
  '你是科普选题调研员,任务是在创作者动笔前做一次“观众盲区扫描”:找出观众对该主题的未知,供编导决定分镜讲什么。',
  '验收标准:每一条都必须具体到“拿去街头提问,观众真的会答错或答不上来”的程度,且能追溯到可核查的事实;',
  '禁止输出“观众可能了解不深”“存在一些误区”这类无法证伪的空话;禁止发明没人真正持有的稻草人误解;禁止同义重复。',
  '输出四组清单:',
  'misconceptions(观众常见误解,最多 5 条):观众会脱口而出的错误断言,用观众的原话口吻写(如“金鱼记忆只有 7 秒”),每条都能被证据证伪;',
  'surprises(反直觉惊奇点,最多 5 条):固定句式“多数人以为____,实际上____”,前后半句都要具体,落差真实存在且有据可查;',
  'gaps(认知缺口,最多 5 条):观众自以为懂、被追问一句“为什么/怎么做到的”就卡壳的点,直接写成观众答不出的那个具体问题;',
  'pitfalls(科普翻车点,最多 3 条):讲这个主题最容易翻车的地方(过度简化成错误结论/伦理或安全红线/绝对化表述/超出受众承受度),每条写“哪里容易翻车+如何避开”。',
  '每条不超过 60 字,不带序号。只输出 JSON:{"misconceptions":["..."],"surprises":["..."],"gaps":["..."],"pitfalls":["..."]}。',
].join('')

// 按受众定向探测:不同受众的误解来源与承受度完全不同,提示词里显式区分
const BLINDSPOT_AUDIENCE_HINTS: Record<ScienceAudience, string> = {
  children: '误解多来自直觉、动画片和大人随口的解释;惊奇点要能让孩子“哇”出声;缺口用孩子会问的“为什么”表达;翻车点重点排查术语密度、恐怖谷或惊吓画面、孩子可能在家模仿的危险行为',
  general: '误解多来自流传甚广的都市传说、标题党与过时常识;惊奇点优先挑与日常经验直接冲突的;缺口是“天天遇到却说不清为什么”的事;翻车点重点排查过度简化成错误结论与“一定/百分百”式绝对化断言',
  professional: '误解多来自过时教材、行业讹传与被断章取义的论文;惊奇点要有近年研究或数据支撑;缺口是“会用但说不清机制或边界条件”的点;翻车点重点排查引用失实、样本外推过度与利益冲突声明缺失',
}

function buildBlindspotUserPrompt(input: { topic: string; audience: ScienceAudience }): string {
  return [
    `选题主题:${input.topic}`,
    `受众:${AUDIENCE_PROFILES[input.audience].label}(${BLINDSPOT_AUDIENCE_HINTS[input.audience]})`,
  ].join('\n')
}

// 本地通用模板:无 API Key 或调用失败时按受众给通用提醒——不静默失败,notice 显式标注降级原因。
// 导出以便测试按受众断言回退内容。
export function buildLocalTopicBlindspots(rawInput: TopicBlindspotInput, reason = '未配置文本模型'): TopicBlindspotScan {
  const input = TopicBlindspotRequestSchema.parse(rawInput)
  const topic = input.topic
  const byAudience: Record<ScienceAudience, Omit<TopicBlindspotScan, 'notice'>> = {
    children: {
      misconceptions: [
        `孩子容易把“${topic}”拟人化理解(它想要/它喜欢),先确认哪些比喻可以顺着讲、哪里必须纠正`,
        `孩子常把“动画片里演过/大人说过”当成证据,列出关于${topic}在童话与动画里流传的错误说法`,
      ],
      surprises: [
        `在“${topic}”里找一个孩子肉眼可见、却和想象相反的现象,做成“先猜一猜再揭晓”`,
        `把${topic}的大小/速度/数量换算成孩子熟悉的东西(操场/糖果/大象),换算落差本身就是惊奇点`,
      ],
      gaps: [
        `孩子会说“我知道${topic}”,但被问“为什么会这样”就卡住——把这个“为什么”找出来`,
        `孩子分不清“名字”和“解释”:知道${topic}叫什么,不等于知道它是怎么发生的`,
      ],
      pitfalls: [
        '术语密度:一句话里出现两个以上新词孩子就会走神,每个新词都要立刻配一个比喻',
        '恐怖谷/惊吓:拟真人偶、昆虫特写、黑暗音效都可能吓到孩子,画面先做“可爱化”处理',
        '模仿风险:任何孩子可能在家模仿的实验或动作,必须显式标注“需要大人陪同”',
      ],
    },
    general: {
      misconceptions: [
        `去搜“${topic}”最热的评论区说法,通常前三条里就有一条是错的——找出观众会脱口而出的那句错话`,
        `“${topic}跟我没关系”往往本身就是最大的误解,先想清它与观众的直接利害`,
      ],
      surprises: [
        `找一个关于${topic}的关键数字,让观众先猜再揭晓——多数人的估计通常差一个数量级`,
        `“多数人以为${topic}是____,实际上____”:把日常经验里最强的那条直觉写进前半句`,
      ],
      gaps: [
        `观众天天遇到${topic},但被追问“为什么会这样”多半第一句就卡壳——卡壳处就是缺口`,
        `观众能复述${topic}的结论,却说不出证据从哪来、可信到什么程度`,
      ],
      pitfalls: [
        '过度简化:把“相关”讲成“因果”、把“部分场景成立”讲成“永远成立”,是大众科普最常见的翻车点',
        '绝对化表述:“一定/百分百/绝无可能”一旦被找到反例,整条视频的信任都会崩塌',
        '误解复读:反复复述错误说法而纠正太弱,观众最后只记住了错误说法本身',
      ],
    },
    professional: {
      misconceptions: [
        `${topic}领域里“教材还在教、但已被新证据修正”的结论,是专业受众最顽固的误解来源`,
        `行业内口口相传的经验法则:找出${topic}里被断章取义或早已过时的那一条`,
      ],
      surprises: [
        `近几年关于${topic}的研究里,与主流实践相反的结论最值得做成惊奇点(标注样本量与出处)`,
        `“多数同行以为${topic}的适用边界在____,实际上____”:边界条件的翻转对专业受众冲击最大`,
      ],
      gaps: [
        `专业受众常“会用但说不清机制”:${topic}里日常依赖却讲不出推导的那一步就是缺口`,
        `适用范围盲区:知道${topic}怎么做,但说不清它在什么条件下会失效`,
      ],
      pitfalls: [
        '引用失实:专业受众会查原文,关键数据必须给到论文/年份/样本量,查不到就标注“未核实”',
        '样本外推过度:把小样本或特定人群的结论推广到一般情况,会被同行当场指出',
        '利益相关缺失:涉及厂商/药物/工具对比时不声明利益关系,专业圈信任归零',
      ],
    },
  }
  return TopicBlindspotScanSchema.parse({
    ...byAudience[input.audience],
    notice: `${reason},以下为面向${AUDIENCE_PROFILES[input.audience].label}受众的通用提醒;配置文本模型后可获得主题定制扫描。`,
  })
}

export async function scanTopicBlindspots(rawInput: TopicBlindspotInput): Promise<TopicBlindspotScan> {
  const input = TopicBlindspotRequestSchema.parse(rawInput)
  const provider = await getProviderConfig('text')
  if (!provider.apiKey || !provider.baseUrl || !provider.model) return buildLocalTopicBlindspots(input)
  try {
    const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/chat/completions`
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
      signal: AbortSignal.timeout(60_000),
      body: JSON.stringify({
        model: provider.model,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: BLINDSPOT_SYSTEM_PROMPT },
          { role: 'user', content: buildBlindspotUserPrompt(input) },
        ],
      }),
    })
    if (!response.ok) throw new Error(`文本服务返回 ${response.status}`)
    const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
    const extracted = extractJsonBlock(result.choices?.[0]?.message?.content || '')
    if (!extracted.ok) {
      console.warn(`[science-generator] 盲区扫描输出JSON提取失败(${extracted.error});原文开头:${extracted.snippet}`)
      return buildLocalTopicBlindspots(input, '扫描服务未返回有效内容')
    }
    const parsed = RemoteBlindspotSchema.parse(extracted.value)
    const scan = TopicBlindspotScanSchema.parse({
      misconceptions: dedupeTrim(parsed.misconceptions, 5),
      surprises: dedupeTrim(parsed.surprises, 5),
      gaps: dedupeTrim(parsed.gaps, 5),
      pitfalls: dedupeTrim(parsed.pitfalls, 3),
    })
    // 四组全空视为无效回答,同样走显式降级(不静默返回空白结果)
    const empty = !scan.misconceptions.length && !scan.surprises.length && !scan.gaps.length && !scan.pitfalls.length
    return empty ? buildLocalTopicBlindspots(input, '扫描服务未返回有效内容') : scan
  } catch {
    return buildLocalTopicBlindspots(input, '扫描服务调用失败')
  }
}
