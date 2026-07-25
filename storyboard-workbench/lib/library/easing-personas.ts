import { z } from 'zod'
import {
  MotionCategorySchema,
  MotionEnergySchema,
  type MotionCategory,
  type MotionEnergy,
} from '@/lib/contracts'

/**
 * 缓动人格数据库（库层数据字典）。
 *
 * 把风格库 motionDefaults.easePersona 与运动预设 easing 里的自由文本，钉死为
 * "人格 id → 曲线参数 → 情绪语义 → 适用场景" 的结构化条目，供渲染器（GSAP/Remotion）、
 * 文档与 UI 统一引用。与 remotion 渲染端的 EASING_PERSONAS 是两层：本文件是库层字典，
 * 渲染端另有实现；id 按常识命名对齐，但不强制耦合。
 *
 * 数值出处（2026-07-20 调研）：
 * - GSAP ease 家族语义：gsap.com/resources/getting-started/Easing（.out 入场 / .in 退场 /
 *   .inOut 位置重排；power2.out 为行业默认；expo=果断、sine=柔和有机、back=过冲玩趣、
 *   elastic=弹簧余摆、bounce=碰撞、circ=圆弧急缓）。
 * - cubic-bezier 权威值：easings.net（easeOutQuart=[0.25,1,0.5,1]、easeOutQuint=[0.22,1,0.36,1]、
 *   easeOutExpo=[0.16,1,0.3,1]、easeInOutSine=[0.37,0,0.63,1]、easeInOutCubic=[0.65,0,0.35,1]、
 *   easeOutCubic=[0.33,1,0.68,1]、easeInQuad=[0.11,0,0.5,0]、easeInOutExpo=[0.87,0,0.13,1]、
 *   easeOutBack=[0.34,1.56,0.64,1]，对应 back 系数 c1≈1.70158）。
 *   GSAP power1/2/3/4 分别等价 Penner quad/cubic/quart/quint，故可直接借用上表。
 * - Material Design 时长/曲线令牌：MD 标准曲线 [0.4,0,0.2,1]、减速入场 [0,0,0.2,1]；
 *   MD3 时长档 short 50-200ms / medium 250-400ms / long 450-600ms / extra-long 700-1050ms，
 *   本表 durationHintMs 的窗口据此与库内运动预设（motion-seeds）实测值折中。
 * - spring 对应感觉：react-spring 预设 gentle{120,14} / wobbly{180,12} / stiff{210,20} /
 *   molasses{280,120}（tension≈stiffness、friction≈damping）。高刚度+高阻尼≈expo/power.out
 *   急停；低阻尼≈back/elastic 过冲余摆；springApprox 仅对"落定型"人格给出，循环/两段式人格不适用。
 * - 弹性纪律（库内审美宪法）：常规内容 back 系数封顶 1.4（过冲≈7%）；1.7 档专供玩具/儿童向。
 */

export const EasingSpringApproxSchema = z.object({
  stiffness: z.number().positive(),
  damping: z.number().positive(),
})

export const EasingPersonaSchema = z.object({
  /** kebab-case 唯一标识 */
  id: z.string().regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/, 'id 必须为 kebab-case'),
  /** 中文人格名 */
  name: z.string().min(1),
  /** 一句情绪描述 */
  feel: z.string().min(1),
  /** GSAP ease 字符串；两段式等无法用内置 ease 表达的写 "custom: xxx" */
  gsap: z.string().min(1),
  /** CSS cubic-bezier 四元组（x1,y1,x2,y2），或 'linear' */
  cssBezier: z.union([
    z.literal('linear'),
    z.tuple([z.number(), z.number(), z.number(), z.number()]),
  ]),
  /** 弹簧近似参数（仅"落定型"人格提供） */
  springApprox: EasingSpringApproxSchema.optional(),
  /** 适配的能量档 */
  energyFit: z.array(MotionEnergySchema).min(1),
  /** 适用场景（中文，至少 2 例） */
  useFor: z.array(z.string().min(1)).min(2),
  /** 禁忌场景 */
  avoidFor: z.array(z.string().min(1)).min(1),
  /** 该人格的典型时长窗（毫秒） */
  durationHintMs: z
    .object({ min: z.number().positive(), max: z.number().positive() })
    .refine((d) => d.min < d.max, { message: 'durationHintMs.min 必须小于 max' }),
})

export type EasingPersona = z.infer<typeof EasingPersonaSchema>
export type EasingSpringApprox = z.infer<typeof EasingSpringApproxSchema>

export const EASING_PERSONAS: EasingPersona[] = [
  {
    id: 'decisive-halt',
    name: '果断急停',
    feel: '起步即全速、临近终点骤然刹住，像自信的人把话说完就停——干脆、笃定、不拖泥带水。',
    gsap: 'expo.out',
    // easeOutExpo（easings.net 权威值）
    cssBezier: [0.16, 1, 0.3, 1],
    springApprox: { stiffness: 320, damping: 32 },
    energyFit: ['medium', 'high'],
    useFor: ['标题甩入卡点', '强调元素快速到位', '快节奏段落的图卡切换', 'UI 即时反馈'],
    avoidFor: ['抒情慢段（急停显得不耐烦）', '常驻循环动效（急停语义会反复打断呼吸感）'],
    durationHintMs: { min: 200, max: 500 },
  },
  {
    id: 'steady-authority',
    name: '沉稳权威',
    feel: '缓起缓收、中段匀实，像主持人有条不紊的转身——克制、可信、没有情绪波澜。',
    gsap: 'power2.inOut',
    // easeInOutCubic；Material 标准曲线 [0.4,0,0.2,1] 是它的 UI 近亲
    cssBezier: [0.65, 0, 0.35, 1],
    springApprox: { stiffness: 100, damping: 26 },
    energyFit: ['calm', 'medium'],
    useFor: ['镜头推拉与横移', '面板/布局重排', '章节间的庄重转场', '两个可见位置间的搬运'],
    avoidFor: ['入场动效（inOut 起步慢，入场显拖沓，入场请用 .out 系）', '打击感强调'],
    durationHintMs: { min: 400, max: 1200 },
  },
  {
    id: 'light-friendly',
    name: '轻快友好',
    feel: '快到位后带一次约 7% 的小过冲再落回，像朋友打招呼时的轻俏点头——亲切、有生气但不闹。',
    gsap: 'back.out(1.4)',
    // 由 easeOutBack=[0.34,1.56,0.64,1]（c1≈1.70158，过冲≈9.7%）按 1.4 系数调低 y1 至过冲≈6-7%
    cssBezier: [0.34, 1.45, 0.64, 1],
    springApprox: { stiffness: 220, damping: 17 },
    energyFit: ['medium', 'high'],
    useFor: ['图标/徽章弹入', '按钮与轻交互反馈', '数据卡片逐个登场', '轻松语气的词卡'],
    avoidFor: ['庄重/悼念题材', '同屏大面积连用（万物皆弹是廉价感头号来源）'],
    durationHintMs: { min: 200, max: 400 },
  },
  {
    id: 'bouncy-toy',
    name: '弹跳玩具',
    feel: '近 10% 的明显过冲加一次可见余振，像发条玩具蹦到桌上——欢脱、卡通、自带笑点。',
    gsap: 'back.out(1.7)',
    // easeOutBack 权威值（c1≈1.70158 即 back.out(1.7)，过冲≈9.7%）
    cssBezier: [0.34, 1.56, 0.64, 1],
    springApprox: { stiffness: 260, damping: 12 },
    energyFit: ['high'],
    useFor: ['玩具感角色登场', '儿童向片头元素', '贴纸/表情包弹出'],
    avoidFor: ['科普正文与数据图表', '权威口吻段落（库内弹性纪律：常规内容 back 封顶 1.4，此档专供玩具/儿童向风格）'],
    durationHintMs: { min: 250, max: 500 },
  },
  {
    id: 'mechanical-precise',
    name: '机械精准',
    feel: '全程匀速、到点即停，零减速礼貌——急停不是缺陷而是机械语义本身：机器不需要缓冲情绪。',
    gsap: 'none',
    cssBezier: 'linear',
    energyFit: ['medium'],
    useFor: ['雷达扫描线/传送带/跑马灯', '进度条与加载指示', '机械臂、齿轮等设备运动'],
    avoidFor: ['有机体与角色动作（匀速位移是手感硬禁令，仅机械语义豁免）', '情绪化入场'],
    durationHintMs: { min: 200, max: 3000 },
  },
  {
    id: 'silky-premium',
    name: '丝滑高级',
    feel: '高速进入后极长的减速尾巴，像高档轿车滑入车位——奢侈、从容，贵在"收"而不在"冲"。',
    gsap: 'power4.out',
    // easeOutQuint（GSAP power4 = quint）
    cssBezier: [0.22, 1, 0.36, 1],
    springApprox: { stiffness: 120, damping: 24 },
    energyFit: ['calm', 'medium'],
    useFor: ['高端品牌大标题落位', '遮罩揭示扫过', '主视觉入场', '描边收笔后的整体落定'],
    avoidFor: ['打击/卡点场合（尾巴太长压不住拍）', '玩具感弹跳语境'],
    durationHintMs: { min: 400, max: 900 },
  },
  {
    id: 'natural-breath',
    name: '呼吸自然',
    feel: '正弦式的匀称起伏，无始无终，像安静的呼吸——有机、催眠、几乎不被察觉才算成功。',
    gsap: 'sine.inOut',
    // easeInOutSine（easings.net 权威值）
    cssBezier: [0.37, 0, 0.63, 1],
    energyFit: ['calm'],
    useFor: ['待机呼吸缩放（2-4% 幅度）', '光晕明暗循环', '镜头常驻微漂移'],
    avoidFor: ['入场/退场（循环人格不回答"从哪来到哪去"）', '需要明确落定感的动作'],
    durationHintMs: { min: 1500, max: 4000 },
  },
  {
    id: 'charge-burst',
    name: '蓄力爆发',
    feel: '两段式自定义曲线：前 30-40% 缓慢蓄力（可带 2-4% 反向后拉），随后指数级爆发冲向终点急停——憋一口气再放。单条 bezier 以 easeInOutExpo 近似其"慢-炸-停"骨架，真两段（含后拉）需渲染端自定义曲线实现。',
    gsap: 'custom: tame-tsume',
    // easeInOutExpo（easings.net 权威值）作单曲线近似
    cssBezier: [0.87, 0, 0.13, 1],
    energyFit: ['high'],
    useFor: ['主角冲出/冲入画面', '揭晓前的憋与放', '打斗起手式', '蓄力型转场甩镜'],
    avoidFor: ['信息型正文动效（观众等不起蓄力）', '短于 400ms 的场合（蓄力段被压没）'],
    durationHintMs: { min: 500, max: 1000 },
  },
  {
    id: 'jelly-elastic',
    name: '果冻弹性',
    feel: '弱参数弹簧余摆：首摆约 12-15% 过冲，之后一两次快速衰减的轻晃，像戳了一下果冻——软、Q、有肉感。bezier 只能表达首摆，完整余摆需 elastic/spring 运行时。',
    gsap: 'elastic.out(1, 0.5)',
    // 单摆近似：quint-out 时间骨架 + 1.7 过冲档；完整余摆无法用单条 bezier 表达
    cssBezier: [0.22, 1.7, 0.36, 1],
    springApprox: { stiffness: 180, damping: 9 },
    energyFit: ['high'],
    useFor: ['软体/果冻材质形变', '气泡与语音球弹出', 'Q 弹按钮反馈'],
    avoidFor: ['庄重或精密科技语境', '文字正文（余摆干扰阅读）', '每屏多元素齐弹'],
    durationHintMs: { min: 600, max: 1200 },
  },
  {
    id: 'heavy-landing',
    name: '重物落地',
    feel: '加速砸到位后弹起一次（约 10-13%）再坐实——一次回弹语义：重物只弹一下，余弹裁掉或压到 2% 以下。bezier 为"触地-回坐"近似，多次真实弹跳请用 bounce.out 运行时。',
    gsap: 'bounce.out',
    // 合理近似：约 50% 处触地、回弹 ~12% 后落定（单条 bezier 无法表达多次弹跳）
    cssBezier: [0.35, 1.8, 0.65, 0.5],
    springApprox: { stiffness: 420, damping: 16 },
    energyFit: ['medium', 'high'],
    useFor: ['重型元素/印章砸落', '大数字落定的分量感', '柱状图重落强调'],
    avoidFor: ['轻盈元素（羽毛不会砸地）', '连续多元素落地（轰炸感）', '柔和抒情段'],
    durationHintMs: { min: 400, max: 800 },
  },
  {
    id: 'float-drift',
    name: '悬浮漂移',
    feel: '超长周期的正弦往复，位移小、速度慢到几乎静止，像失重舱里的尘埃——空灵、恍惚、时间感被拉长。',
    gsap: 'sine.inOut',
    // 同 easeInOutSine，与"呼吸自然"的区别在周期（3-8s）与用途（往复位移而非缩放呼吸）
    cssBezier: [0.37, 0, 0.63, 1],
    energyFit: ['calm'],
    useFor: ['云/尘埃/气泡常驻漂浮', '卡片悬浮 idle 状态', '太空/水下失重场景'],
    avoidFor: ['需要明确到位感的入场', '快节奏段落（漂移会显得失控）'],
    durationHintMs: { min: 3000, max: 8000 },
  },
  {
    id: 'urgent-alert',
    name: '紧急警示',
    feel: '加速冲入、以最高速抵达，短时长下读作"急促逼近"——压迫、警觉，快感来自 100-250ms 的窗口而非曲线本身。',
    gsap: 'power1.in',
    // easeInQuad（GSAP power1 = quad）
    cssBezier: [0.11, 0, 0.5, 0],
    energyFit: ['high'],
    useFor: ['警报图标急促出现', '倒计时数字切换', '元素被"抽走"式快速退场', '红色警示闪现前奏'],
    avoidFor: ['长时长入场（ease-in 拉长即迟钝拖沓）', '平静叙述段落'],
    durationHintMs: { min: 100, max: 250 },
  },
  {
    id: 'solemn-slow',
    name: '庄重缓慢',
    feel: '温和的减速落位拉到超长时长，像纪念碑前缓缓抬头——肃穆、郑重，慢本身就是敬意。',
    gsap: 'power2.out',
    // easeOutCubic（GSAP power2 = cubic），庄重感来自 800ms+ 的长时窗
    cssBezier: [0.33, 1, 0.68, 1],
    springApprox: { stiffness: 60, damping: 22 },
    energyFit: ['calm'],
    useFor: ['纪念性标题浮现', '历史/悼念题材图像缓入', '庄重章节的收束定格'],
    avoidFor: ['快节奏营销片', '活泼儿童向内容', '短于 600ms 的场合（庄重感立不住）'],
    durationHintMs: { min: 800, max: 2000 },
  },
  {
    id: 'playful-wiggle',
    name: '俏皮抖动',
    feel: '围绕落点的一次左右甩摆后归位，像小狗甩水——耍宝、抢戏，是彩蛋级调料而非常规动作。需 CustomWiggle 类插件；bezier 仅近似一次往复摆动。',
    gsap: 'custom: wiggle',
    // 单次往复摆近似（y1 上摆、y2 下摆再归位）；完整多次抖动需 CustomWiggle/keyframes
    cssBezier: [0.36, 1.9, 0.64, -0.9],
    energyFit: ['high'],
    useFor: ['表情包式强调（全片限 1-2 次）', '儿童向角色打招呼', 'UI 彩蛋互动'],
    avoidFor: [
      '文字主体与正文（严禁：抖动毁可读性）',
      '数据图表与权威叙事',
      '单次时长超过 600ms 或旋转幅度超过 ±6°',
      '同一分镜内重复使用',
    ],
    durationHintMs: { min: 300, max: 600 },
  },
]

/** 九类运动预设类别 → 推荐人格 id（按推荐优先级排序） */
export const CATEGORY_PERSONA_MAP: Record<MotionCategory, string[]> = {
  entrance: ['silky-premium', 'light-friendly', 'decisive-halt', 'solemn-slow'],
  exit: ['urgent-alert', 'charge-burst', 'decisive-halt'],
  emphasis: ['decisive-halt', 'light-friendly', 'jelly-elastic', 'heavy-landing', 'playful-wiggle'],
  transition: ['steady-authority', 'decisive-halt', 'silky-premium', 'charge-burst'],
  camera: ['steady-authority', 'silky-premium', 'natural-breath', 'solemn-slow'],
  choreography: ['light-friendly', 'silky-premium', 'charge-burst', 'bouncy-toy'],
  ambient: ['natural-breath', 'float-drift'],
  data: ['silky-premium', 'decisive-halt', 'mechanical-precise', 'heavy-landing'],
  text: ['silky-premium', 'light-friendly', 'urgent-alert', 'solemn-slow'],
}

const personaIndex = new Map(EASING_PERSONAS.map((persona) => [persona.id, persona]))

export function getPersona(id: string): EasingPersona | undefined {
  return personaIndex.get(id)
}

export function personasForEnergy(energy: MotionEnergy): EasingPersona[] {
  return EASING_PERSONAS.filter((persona) => persona.energyFit.includes(energy))
}

/** 返回该运动类别的推荐人格 id 数组（副本，按优先级排序） */
export function suggestPersonaForCategory(category: MotionCategory): string[] {
  return [...CATEGORY_PERSONA_MAP[category]]
}

/** 中文一段描述：人格名 + 情绪 + GSAP 写法 + 时长窗 + 适用/禁忌，供文档与 AI 提示词直接引用 */
export function describePersona(id: string): string {
  const persona = personaIndex.get(id)
  if (!persona) return ''
  const bezier =
    persona.cssBezier === 'linear'
      ? 'linear'
      : `cubic-bezier(${persona.cssBezier.join(', ')})`
  const spring = persona.springApprox
    ? `；spring 近似 stiffness ${persona.springApprox.stiffness} / damping ${persona.springApprox.damping}`
    : ''
  return (
    `${persona.name}（${persona.id}）：${persona.feel}` +
    `｜GSAP：${persona.gsap}；CSS：${bezier}${spring}` +
    `｜典型时长 ${persona.durationHintMs.min}-${persona.durationHintMs.max}ms` +
    `｜适用：${persona.useFor.join('、')}` +
    `｜避免：${persona.avoidFor.join('、')}`
  )
}

// 供测试与调用方校验类别映射覆盖完整九类
export const MOTION_CATEGORIES = MotionCategorySchema.options
