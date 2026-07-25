import { randomUUID } from 'node:crypto'
import { z } from 'zod'
import {
  EMPTY_SHOT_MOTION,
  MotionVectorSchema,
  SeamSpecSchema,
  ShotElementSchema,
  type AspectRatio,
  type MotionPreset,
  type Project,
  type Shot,
  type ShotMotion,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { listMotionPresets } from '@/lib/library-store'
import {
  clampNumber,
  clampString,
  coerceEnum,
  dedupeAdjacent,
  describeEnumRepair,
  describeNumberRepair,
  DUPLICATE_SCRIPT_WARNING,
  extractJsonBlock,
  summarizeRepairs,
} from '@/lib/llm-json'
import { buildTransitionCheatSheet } from '@/lib/library/seam-rules'
import { readDesign, readMotion } from '@/lib/project-store'
import { getProviderConfig } from '@/lib/settings-store'

export const ScriptRequestSchema = z.object({
  theme: z.string().trim().min(1),
  aspectRatio: z.enum(['16:9', '9:16', '1:1', '4:3', '4:5']),
  shotCount: z.number().int().min(1).max(100),
  audience: z.string().default('内容创作者'),
  tone: z.string().default('清晰、直接、有节奏'),
  replace: z.boolean().default(true),
})

export type ScriptContext = { design?: string; motion?: string }

const GeneratedMotionSchema = z
  .object({
    // 单字段类型错乱回退空串,不让整镜失败(向量/seam 既有 catch 同理)
    entrance: z.string().catch(''),
    emphasis: z.string().catch(''),
    exit: z.string().catch(''),
    transitionOut: z.string().catch(''),
    camera: z.string().catch(''),
    syncNotes: z.string().catch(''),
    // 接缝规划字段：模型输出格式不稳时静默丢弃，不让整份脚本失败
    entranceVector: MotionVectorSchema.optional().catch(undefined),
    exitVector: MotionVectorSchema.optional().catch(undefined),
    seam: SeamSpecSchema.optional().catch(undefined),
  })
  .default({ ...EMPTY_SHOT_MOTION })
  .catch({ ...EMPTY_SHOT_MOTION })

// 枚举/数值/必填字符串全部宽容接收:畸形值不再在 parse 层抛错作废整次生成,
// 由 generateShots 的规范化管道逐字段修复降级并记录(coerceEnum/clampNumber/clampString)
const GeneratedShotSchema = z.object({
  rollType: z.unknown(),
  mediaType: z.unknown(),
  durationSec: z.unknown(),
  scriptText: z.string().catch(''),
  visualPrompt: z.string().catch(''),
  generationMethod: z.unknown(),
  notes: z.string().catch(''),
  motion: GeneratedMotionSchema,
  // 元素编排清单：模型漏填或格式不稳时静默丢弃，保持旧行为
  elements: z.array(ShotElementSchema).optional().catch(undefined),
  // 能量档标注：模型漏填或写了非法值时静默丢弃，回退 lib/energy-curve 的推断
  energy: z.enum(['calm', 'low', 'medium', 'high']).optional().catch(undefined),
})

const GeneratedResponseSchema = z.object({ shots: z.array(GeneratedShotSchema) })

/** 生成脚本路径的合法 generationMethod(与 SYSTEM_PROMPT 输出约定一致,tts 由配音管线专用不在此列) */
const SCRIPT_GENERATION_METHODS = ['codex', 'gpt-image', 'remotion', 'hyperframes', 'manual', 'custom'] as const
const ROLL_TYPES = ['a-roll', 'b-roll'] as const
const MEDIA_TYPES = ['image', 'video', 'motion', 'manual'] as const
/** 台词/画面提示词钳制上限(字符),与 lib/science/generator 的镜头管道同刻度 */
const SCRIPT_TEXT_MAX = 600
const VISUAL_PROMPT_MAX = 800

const CATEGORY_ORDER = ['entrance', 'exit', 'emphasis', 'transition', 'camera', 'choreography', 'ambient', 'data', 'text']
const CATEGORY_LABELS: Record<string, string> = {
  entrance: '入场',
  exit: '退场',
  emphasis: '强调',
  transition: '转场',
  camera: '镜头',
  choreography: '编排',
  ambient: '氛围',
  data: '数据',
  text: '文字',
}

// 运动库尚未就绪时的最小可用 id 清单，保证 prompt 始终有约束可依
const FALLBACK_CHEAT_SHEET = `【入场】ent-slide-fade / ent-pop-scale / ent-mask-reveal / ent-blur-focus / ent-text-cascade / ent-draw-on / ent-rise
【退场】ext-slide-accel / ext-shrink-fade / ext-mask-close
【强调】emp-pulse / emp-underline-draw / emp-count-up / emp-highlight-sweep / emp-shake
【转场】trn-push / trn-wipe-mask / trn-zoom-through / trn-match-carry / trn-hard-cut
【镜头】cam-push-in / cam-pull-back / cam-pan / cam-whip-pan / cam-crash-zoom`

/** 知识附注单条截断：速查表覆盖 130+ 预设，附注只取开头要点控 token */
function clipKnowledgeNote(text: string, max: number): string {
  const trimmed = text.trim()
  return trimmed.length > max ? `${trimmed.slice(0, max)}…` : trimmed
}

/**
 * 配方卡知识附注（shotcraft 知识工程维度）：tuningNotes/knownPitfalls/soundHint 存在才拼入。
 * 各字段首句即要点（数据层写作约定），截断到 60/50/40 字符——10 条示范预设合计增量 <1.6k 字符。
 */
function presetKnowledgeSuffix(preset: MotionPreset): string {
  const extras: string[] = []
  if (preset.tuningNotes?.trim()) extras.push(`手感:${clipKnowledgeNote(preset.tuningNotes, 60)}`)
  const pitfall = preset.knownPitfalls?.find((item) => item.trim())
  if (pitfall) extras.push(`坑:${clipKnowledgeNote(pitfall, 50)}`)
  if (preset.soundHint?.trim()) extras.push(`声:${clipKnowledgeNote(preset.soundHint, 40)}`)
  return extras.length ? `｜${extras.join('｜')}` : ''
}

async function buildMotionCheatSheet(): Promise<string> {
  try {
    const presets = await listMotionPresets()
    if (!presets.length) return FALLBACK_CHEAT_SHEET
    const byCategory = new Map<string, string[]>()
    for (const preset of presets) {
      const rows = byCategory.get(preset.category) ?? []
      rows.push(`${preset.id}｜${preset.name}｜${preset.intent}${presetKnowledgeSuffix(preset)}`)
      byCategory.set(preset.category, rows)
    }
    const groups = CATEGORY_ORDER.filter((category) => byCategory.has(category)).map(
      (category) => `【${CATEGORY_LABELS[category] || category}】\n${(byCategory.get(category) || []).join('\n')}`,
    )
    return groups.join('\n\n') || FALLBACK_CHEAT_SHEET
  } catch {
    return FALLBACK_CHEAT_SHEET
  }
}

function clip(text: string, max = 4000) {
  return text.length > max ? `${text.slice(0, max)}\n（内容过长，已截断）` : text
}

// 提示词导出供测试与文档消费；叙事结构纪律依据 docs/research/2026-07-20-叙事结构与脚本工艺调研.md
export const SYSTEM_PROMPT = `你是一名资深科普视频编导，同时兼任动效导演。你要为一支科普短视频输出完整的分镜脚本，并为每个镜头设计运动规格。

编导要求：
1. 台词全部口语化，像在对一个聪明的朋友讲话；第一镜必须有钩子（反直觉事实、悬念提问或冲突）。
2. 每个镜头只承载一个信息点，台词与画面严格对应，信息推进有节奏。
3. visualPrompt 必须具体可拍且按三段式书写：第一段写主体（它是什么＋在画面哪里＋处于什么状态），第二段写辅助元素（各用一短句写明与主体的空间关系、如何支撑主体），第三段用一句话写背景氛围。写清构图、光线、色彩与材质，不写抽象概念。
4. A-Roll 是真人口播镜头，B-Roll 是插入画面；两者交替，开头节奏快、中段展开、结尾收束。
5. 为每个镜头标注能量档 energy（calm 静息/low 讲解基线/medium 兴趣点/high 峰值）：开场钩子与高潮揭示镜用 high，普通讲解用 low 或 medium，总结收尾回落到 low；全片 high 不超过 2-3 镜，避免连续同档走平。

叙事结构纪律（决定观众留不留，违反任一条即废稿）：
1. 开场钩子四型强制选一，第一句话就是内容：A 反直觉陈述（"你以为X，其实Y"，X 必须是观众真实持有的误区）；B 悬念问题（具体、可回答、片尾必答）；C 惊人数字（具体量化＋反差参照物，配 count-up）；D 画面钩子（最震撼画面前置，旁白后跟）。严禁"大家好""今天我们来讲XX""欢迎回来"式寒暄开场。
2. 先抛问题造知识缺口，再填补：戳破常识前先用一句复述该常识（缺口需要地基）；钩子提出的核心问题是全片宏缺口，只在高潮镜释放，中段禁止提前泄底。
3. 镜头衔接遵守 But & Therefore 法则：相邻镜头的关系必须能用"但是"（转折）或"所以/因此"（因果）连接，偶尔"接着"（顺承）；连续 3 镜以上只能用"然后/还有"连接即为并列流水账，禁止。列举类内容必须包装成递进阶梯（从小到大/从常见到反常），衔接关系与 seam.intent 对应（转折 contrast、因果 cause-effect）。
4. 节奏换挡：每 3-4 个镜头做一次可感知换挡——语速、镜头时长、情绪能量至少一项明显改变（密集快讲后放慢出结论、连续 B-Roll 后回 A-Roll、信息高峰后留白金句）。全片匀速即催眠。
5. 概念预算：每镜头最多引入 1 个新概念（一镜同时出现 2 个新名词即过载，拆镜）；新概念先给类比或具体例子（观众已知域），正式定义或机制随后才出现。
6. 回扣闭环：最后一镜必须回扣开场钩子——回答开头的问题、翻转开头的直觉、或让开场的数字/画面以新意义重现，三选一；升华或行动号召压缩为回扣之后的 ≤1 句；严禁"好了""感谢观看""记得三连"式告别腔，结尾戛然而止。

元素编排纪律（每个 B-Roll 必须输出 elements 数组）：
1. 每镜列出 elements：主体（role="protagonist"）有且只有 1 个；辅助（role="support"）最多 2 个；氛围/背景元素合并成 1 条（role="ambient"），不逐一罗列陈设。
2. 元素 name 用简短语义名（如"地球"「柱状图」），后续节拍单的 target 会引用它；description 写该元素的视觉描述，与 visualPrompt 三段式一一对应。
3. 每个元素声明归宿 fate：讲完就退场填 "exit"；被下一个元素替换填 "swap"；殿后到镜尾填 "persist"。没有归宿的元素是悬挂元素，会变成永久视觉噪音。
4. 跨镜头主角连续性：相邻镜头共享同一主体时，两镜 elements 里用同一个 name，并在 description 里显式写"同一主体"，外观描述保持一致，防止跨镜视觉漂移。
5. 画面里出现图表（柱状图/折线图/饼图等）时，图表本身必须是 elements 里的一条（主体或辅助），不能只写在 visualPrompt 里。

动效导演要求：
1. 每个镜头输出 motion 对象：{"entrance","emphasis","exit","transitionOut","camera","syncNotes","seam","exitVector","entranceVector"}。
2. entrance/emphasis/exit/transitionOut/camera 只能从用户提供的运动预设速查表中选 id 填入，或留空字符串；不要自造 id。
3. syncNotes 必须写成「旁白读到X时，……」的格式，说明动画与台词的对齐关系。
4. A-Roll 真人口播镜头的 motion 各字段可全部留空。
5. 严格遵守用户提供的 MOTION.md 运动总纲中的所有硬规则（入场减速、退场加速、禁止裸淡入、禁止同帧齐动等）。

转场规划规则（你写的是"缝"不是"幕"）：
1. 每个镜头的 seam 描述它与下一镜的关系。先判定叙事关系（顺承 sequence/并列 parallel/转折 contrast/放大细节 zoom-in-detail/拉远全局 zoom-out-context/时间流逝 time-passage/时间压缩 time-compress/因果 cause-effect/类比 analogy/章节 chapter/揭示 reveal/爆点 impact），填入 seam.intent，再查下方转场选型表按行内优先级选 seam.presetId。说不出关系的一律 trn-hard-cut。最后一镜 seam 可省略。
${buildTransitionCheatSheet()}
2. 连续性契约必须履行并写进画面提示词：
   - 选 trn-match-carry / trn-shape-morph：seam.carryOver 填 [{"element":"元素名","fromRole":"hero","toRole":"prop","transform":"scale-down"}]，且该元素名词必须同时出现在前后两镜的 visualPrompt 里，颜色形状描述一致；
   - 选 trn-zoom-through：seam.zoomTarget 填目标子框架（窗/屏/圆框/放大镜），前镜 visualPrompt 里必须存在它，后镜即是它的内部世界；
   - 选 trn-push / trn-whip-pan 等运动类：写出 exitVector 与下一镜 entranceVector（{"angle":0-360,"speed":"slow/medium/fast","anchor":"承载矢量的主元素"}，0=向右 90=向上 180=向左），角度差 ≤30°，前镜元素向 X 方向退场，后镜元素从对侧入场同向运动。
3. 矢量守恒：本镜 exitVector 与下一镜 entranceVector 默认同向（角度差≤30°、速度档相同或相邻）；只有 intent 为 contrast/impact 时允许对撞（150-180°），并必须填 seam.sfx 重音音效。
4. 声音先行：章节第一句若是提问，seam.audioBridge 填 {"type":"J","offsetMs":800}；章节结论句可用 {"type":"L","offsetMs":600} 拖入下一镜。错位不得切断词语。
5. 预算：全片以 trn-hard-cut 为主（≥60% 接缝）；花式转场（zoom/whip/morph/flash）合计 ≤2 次/分钟，同一种不连续使用两次；trn-flash-cut 全片 ≤3 次且必须对应爆点；叠化只用于时间流逝，overlapFrames ≤45。
6. 转场窗口只能落在句读间隙（syncNotes 中标注的停顿处），任何转场不得覆盖台词音节。

只输出 JSON，结构如下，不要输出任何 JSON 之外的文字：
{"shots":[{"rollType":"a-roll 或 b-roll","mediaType":"image/video/motion/manual","durationSec":数字,"scriptText":"台词","visualPrompt":"画面提示","generationMethod":"codex/gpt-image/remotion/hyperframes/manual/custom","notes":"备注","energy":"calm/low/medium/high","elements":[{"name":"元素名","role":"protagonist/support/ambient","description":"元素视觉描述","fate":"exit/swap/persist"}],"motion":{"entrance":"","emphasis":"","exit":"","transitionOut":"","camera":"","syncNotes":"","seam":{"presetId":"trn-hard-cut","intent":"sequence","carryOver":[],"zoomTarget":"","sfx":""},"exitVector":{"angle":180,"speed":"medium","anchor":"主元素"},"entranceVector":{"angle":180,"speed":"medium","anchor":"主元素"}}}]}`

function buildUserPrompt(parsed: z.infer<typeof ScriptRequestSchema>, context: ScriptContext, cheatSheet: string) {
  const sections = [
    `主题：${parsed.theme}`,
    `受众：${parsed.audience}`,
    `语气：${parsed.tone}`,
    `画面比例：${parsed.aspectRatio}`,
    `镜头数量：${parsed.shotCount}（严格输出这么多个镜头）`,
  ]
  if (context.design?.trim()) sections.push(`【DESIGN.md 视觉规范（visualPrompt 必须符合）】\n${clip(context.design)}`)
  if (context.motion?.trim()) sections.push(`【MOTION.md 运动总纲（motion 设计必须遵守）】\n${clip(context.motion)}`)
  sections.push(
    `【运动预设速查表（motion 字段只能从下列 id 中选，格式：id｜中文名｜意图，部分预设附「手感/坑/声」调校要点——选用时遵守）】\n${cheatSheet}`,
  )
  sections.push(
    '要求：A-Roll 与 B-Roll 交替编排；B-Roll 镜头必须填写完整 motion、seam 与 elements 元素清单（主体恒 1、辅助 ≤2、氛围合并 1 条、每个元素声明 fate 归宿）；接缝以 trn-hard-cut 为主，花式转场只用在有明确叙事动机的缝上（因果用元素接力、放大细节用缩放穿越、转折用对撞硬切+重音）。',
  )
  return sections.join('\n\n')
}

function localMotion(isARoll: boolean, index: number): ShotMotion {
  if (isARoll) return { ...EMPTY_SHOT_MOTION }
  return index % 2
    ? {
        entrance: 'ent-rise',
        emphasis: 'emp-underline-draw',
        exit: 'ext-shrink-fade',
        transitionOut: 'trn-wipe-mask',
        camera: 'cam-pull-back',
        syncNotes: '旁白读到关键结论时，标题底线划出强调',
      }
    : {
        entrance: 'ent-slide-fade',
        emphasis: 'emp-underline-draw',
        exit: 'ext-slide-accel',
        transitionOut: 'trn-push',
        camera: 'cam-push-in',
        syncNotes: '旁白读到本镜信息点时，正文行依次进入',
      }
}

function localShot(theme: string, ratio: AspectRatio, index: number, count: number): Shot {
  const position = index / Math.max(1, count - 1)
  const isARoll = index === 0 || index === count - 1 || index % 3 === 0
  const lines = position === 0
    ? `你有没有发现，${theme}真正麻烦的，往往不是开始，而是后面的执行？`
    : position >= 1
      ? `把每一步放回同一个工作台，${theme}才真正变成可以持续完成的事情。`
      : position < 0.45
        ? `问题在于，信息、素材和任务总是在不同工具之间反复搬运。`
        : `更有效的做法，是让脚本、镜头、素材和验收始终保持对应。`
  const bRollPrompt = position < 0.5
    ? `${ratio} 真实工作场景，创作者在多个窗口、素材文件夹和任务列表之间快速切换，画面干净，信息密度高，自然光，留出字幕安全区。`
    : `${ratio} 制作工作台界面，结构化分镜表与素材预览一一对应，镜头任务正在完成，克制的青色强调，真实产品摄影质感。`
  return {
    id: `shot_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
    sequence: index + 1,
    rollType: isARoll ? 'a-roll' : 'b-roll',
    mediaType: isARoll ? 'video' : index % 2 ? 'image' : 'motion',
    durationSec: isARoll ? 5 : 3,
    scriptText: lines,
    visualPrompt: isARoll
      ? `${ratio} 真人正面口播，中近景，人物看向镜头，背景简洁偏暗，语气冷静直接，画面右侧留字幕空间。`
      : bRollPrompt,
    generationMethod: isARoll ? 'manual' : index % 2 ? 'gpt-image' : 'hyperframes',
    notes: isARoll ? '真人口播，前 0.5 秒直接抛出观点。' : '素材运动克制，避免无意义转场。',
    motion: localMotion(isARoll, index),
    assetVersions: [],
    taskStatus: 'idle',
    reviewStatus: 'unreviewed',
  }
}

function scriptFailure(reason: string) {
  return new AppError('SCRIPT_GENERATION_FAILED', `脚本生成失败：${reason}`, 502, true)
}

const appendNote = (notes: string, line: string) => (notes ? `${notes}\n${line}` : line)

export async function generateShots(input: z.infer<typeof ScriptRequestSchema>, context: ScriptContext = {}): Promise<Shot[]> {
  const parsed = ScriptRequestSchema.parse(input)
  const provider = await getProviderConfig('text')
  if (!provider.apiKey || !provider.baseUrl || !provider.model) {
    console.warn('[script-generator] 未配置文本服务，使用本地模板脚本（仅占位，建议在设置中配置文本模型）')
    return Array.from({ length: parsed.shotCount }, (_, index) => localShot(parsed.theme, parsed.aspectRatio, index, parsed.shotCount))
  }
  try {
    const cheatSheet = await buildMotionCheatSheet()
    const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/chat/completions`
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
      body: JSON.stringify({
        model: provider.model,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(parsed, context, cheatSheet) },
        ],
      }),
    })
    if (!response.ok) throw scriptFailure(`文本服务返回 ${response.status}: ${(await response.text()).slice(0, 200)}`)
    const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
    const content = result.choices?.[0]?.message?.content || ''
    if (!content.trim()) throw scriptFailure('模型返回了空内容')
    const extracted = extractJsonBlock(content)
    if (!extracted.ok) throw scriptFailure(`模型输出不是有效的分镜 JSON（${extracted.error}）`)
    let generated: z.infer<typeof GeneratedResponseSchema>
    try {
      generated = GeneratedResponseSchema.parse(extracted.value)
    } catch {
      throw scriptFailure('模型输出不是有效的分镜 JSON')
    }
    if (!generated.shots.length) throw scriptFailure('模型没有返回任何镜头')
    // 复读检测：相邻镜头台词逐字重复时在该镜 notes 打标（模型退化的典型症状，人工改写提示）
    const duplicateIndices = new Set(dedupeAdjacent(generated.shots.map((shot) => shot.scriptText)))
    const allRepairs: string[] = [...extracted.repairs]
    const shots = Array.from({ length: parsed.shotCount }, (_, index) => {
      const shot = generated.shots[index] ?? generated.shots[generated.shots.length - 1]
      // 规范化管道：枚举近似修正、数值钳制、超长截断——单字段畸形降级修复并留痕，不作废整镜
      const rollType = coerceEnum(shot.rollType, ROLL_TYPES, 'b-roll')
      const mediaType = coerceEnum(shot.mediaType, MEDIA_TYPES, 'image')
      const generationMethod = coerceEnum(shot.generationMethod, SCRIPT_GENERATION_METHODS, 'gpt-image')
      const durationSec = clampNumber(shot.durationSec, 0.5, 600, rollType.value === 'a-roll' ? 5 : 3)
      const scriptText = clampString(shot.scriptText, SCRIPT_TEXT_MAX)
      const visualPrompt = clampString(shot.visualPrompt, VISUAL_PROMPT_MAX)
      const repairs = [
        describeEnumRepair('镜头类型', shot.rollType, rollType),
        describeEnumRepair('媒介类型', shot.mediaType, mediaType),
        describeEnumRepair('生成方式', shot.generationMethod, generationMethod),
        describeNumberRepair('时长', shot.durationSec, durationSec),
        scriptText.clamped ? `台词超长截断至 ${SCRIPT_TEXT_MAX} 字` : '',
        visualPrompt.clamped ? `画面提示超长截断至 ${VISUAL_PROMPT_MAX} 字` : '',
      ].filter(Boolean)
      allRepairs.push(...repairs)
      let notes = shot.notes
      if (duplicateIndices.has(index)) notes = appendNote(notes, DUPLICATE_SCRIPT_WARNING)
      return {
        id: `shot_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
        sequence: index + 1,
        rollType: rollType.value,
        mediaType: mediaType.value,
        durationSec: durationSec.value,
        scriptText: scriptText.value,
        visualPrompt: visualPrompt.value,
        generationMethod: generationMethod.value,
        notes,
        motion: {
          entrance: shot.motion.entrance.trim(),
          emphasis: shot.motion.emphasis.trim(),
          exit: shot.motion.exit.trim(),
          // seam.presetId 是权威转场声明；transitionOut 保持同步供旧渲染路径消费
          transitionOut: (shot.motion.seam?.presetId || shot.motion.transitionOut).trim(),
          camera: shot.motion.camera.trim(),
          syncNotes: shot.motion.syncNotes.trim(),
          ...(shot.motion.entranceVector ? { entranceVector: shot.motion.entranceVector } : {}),
          ...(shot.motion.exitVector ? { exitVector: shot.motion.exitVector } : {}),
          ...(shot.motion.seam ? { seam: shot.motion.seam } : {}),
        },
        ...(shot.elements ? { elements: shot.elements } : {}),
        ...(shot.energy ? { energy: shot.energy } : {}),
        assetVersions: [],
        taskStatus: 'idle' as const,
        reviewStatus: 'unreviewed' as const,
      }
    })
    // 修复动作汇总写入末镜 notes（单行折叠），保证生成质量问题可追溯而不打断产出
    const summary = summarizeRepairs(allRepairs)
    if (summary && shots.length > 0) {
      const last = shots[shots.length - 1]
      last.notes = appendNote(last.notes, `⚙生成修复：${summary}`)
    }
    return shots
  } catch (error) {
    if (error instanceof AppError) throw error
    throw scriptFailure(error instanceof Error ? error.message : String(error))
  }
}

export async function populateProjectScript(project: Project, request?: Partial<z.infer<typeof ScriptRequestSchema>>) {
  const [design, motion] = await Promise.all([
    readDesign(project.id).catch(() => ''),
    readMotion(project.id).catch(() => ''),
  ])
  return generateShots(
    {
      theme: request?.theme || project.brief || project.title,
      aspectRatio: request?.aspectRatio || project.aspectRatio,
      shotCount: request?.shotCount || Math.max(1, project.shots.length),
      audience: request?.audience || '内容创作者',
      tone: request?.tone || '清晰、直接、有节奏',
      replace: request?.replace ?? true,
    },
    { design, motion },
  )
}
