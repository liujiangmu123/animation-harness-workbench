import { z } from 'zod'

/**
 * 图生视频（首尾帧直译）独立契约 —— P0-② 转场缝合执行器的数据层。
 *
 * 设计依据：docs/research/2026-07-20-图生视频执行器调研.md
 * - 核心场景：两镜交界处用「前镜末帧 + 后镜首帧」作为首尾帧约束，
 *   让图生视频模型生成 1-2 秒的形变过渡（morph / 元素连续变换 / 镜头运动延续），
 *   这是 ffmpeg xfade 做不到的能力。
 * - 独立文件：不修改 lib/contracts.ts（executor 枚举接线交下一波）。
 * - 时长注意：主流 API 最短档位为 3-5 秒（可灵 v2.x 固定 5/10 秒），
 *   seam 实际需要 1-2 秒 —— 约定「按 API 最短稳定档生成，装配时变速压缩」，
 *   所以 durationSec 表达的是请求 API 的生成时长，不是 seam 的最终时长。
 */

// ---------- 服务商与档位 ----------

/** 图生视频服务商：可灵（主选，国内直连）/ 即梦 Seedance（备选，火山方舟）/ Runway（国际备选） */
export const VideoGenProviderSchema = z.enum(['kling', 'seedance', 'runway'])

/** 统一分辨率档位，各 adapter 负责映射到服务商真实参数（如 Runway 映射为像素比例字符串） */
export const VideoGenResolutionSchema = z.enum(['480p', '720p', '1080p'])

/** 首尾帧生视频支持的画面比例（三家交集：16:9 / 9:16 / 1:1） */
export const VideoGenAspectRatioSchema = z.enum(['16:9', '9:16', '1:1'])

// ---------- 请求 / 结果 ----------

/**
 * 图生视频请求：首帧 + 尾帧 + 转场提示词。
 * firstFramePath / lastFramePath 接受本地绝对路径（执行器读文件转 Base64/DataURI）
 * 或 http(s) URL（直接透传给服务商）。
 */
export const VideoGenRequestSchema = z.object({
  provider: VideoGenProviderSchema,
  /** 首帧图片：本地绝对路径或公网 URL（seam 场景 = 前镜末帧） */
  firstFramePath: z.string().min(1),
  /** 尾帧图片：本地绝对路径或公网 URL（seam 场景 = 后镜首帧） */
  lastFramePath: z.string().min(1),
  /** 正向提示词：描述两帧之间的运动与变化过程（可灵上限 2500 字符，取最严格值） */
  prompt: z.string().min(1).max(2500),
  /** 负向提示词：防闪烁/防跳切/防身份漂移（Runway 不支持，adapter 静默忽略） */
  negativePrompt: z.string().max(2500).default(''),
  /** 请求 API 的生成时长（秒）。各 adapter 会夹到服务商支持的档位（可灵 5/10、Seedance 4-15、Runway 5/10） */
  durationSec: z.number().int().min(1).max(15).default(5),
  resolution: VideoGenResolutionSchema.default('720p'),
  aspectRatio: VideoGenAspectRatioSchema.default('16:9'),
  /** 覆盖服务商默认模型（空串 = 用 adapter 内置默认，也可用环境变量 KLING_MODEL 等覆盖） */
  model: z.string().default(''),
  /** 随机种子（仅 Runway/部分服务商支持；同 seed 不保证跨 checkpoint 复现，见调研） */
  seed: z.number().int().optional(),
})

/** 图生视频产物：视频落盘路径 + 耗时 + 成本估算 */
export const VideoGenResultSchema = z.object({
  /** 视频文件的本地绝对路径（服务商返回的 URL 有效期只有 24h-14d，必须落盘） */
  videoPath: z.string().min(1),
  provider: VideoGenProviderSchema,
  /** 实际使用的模型名 */
  model: z.string().default(''),
  /** 服务商侧任务 ID（排障用） */
  taskId: z.string().default(''),
  /** 生成视频的时长（秒） */
  durationSec: z.number().positive(),
  /** 从提交到下载完成的总耗时（毫秒） */
  elapsedMs: z.number().nonnegative(),
  /** 成本估算（人民币元），按调研的公开单价表推算，实际以账单为准 */
  costEstimateCny: z.number().nonnegative(),
  fileSize: z.number().nonnegative().default(0),
})

export type VideoGenProvider = z.infer<typeof VideoGenProviderSchema>
export type VideoGenResolution = z.infer<typeof VideoGenResolutionSchema>
export type VideoGenAspectRatio = z.infer<typeof VideoGenAspectRatioSchema>
export type VideoGenRequest = z.infer<typeof VideoGenRequestSchema>
export type VideoGenResult = z.infer<typeof VideoGenResultSchema>

// ---------- 成本估算 ----------

/**
 * 每秒单价表（人民币元/秒，720p 无声档为基准，来源见调研报告价格表）：
 * - kling：官方 3.0 标准档 0.6 元/秒（无声），1080p 走 pro 档 0.8 元/秒
 * - seedance：2.0 fast 720p ≈ 1.0 元/秒，480p ≈ 0.5，1080p 需标准版 ≈ 2.8
 * - runway：gen4_turbo $0.05/秒 ≈ 0.36 元/秒（按 1 USD = 7.2 CNY），不分档
 */
const COST_PER_SECOND_CNY: Record<VideoGenProvider, Record<VideoGenResolution, number>> = {
  kling: { '480p': 0.6, '720p': 0.6, '1080p': 0.8 },
  seedance: { '480p': 0.5, '720p': 1.0, '1080p': 2.8 },
  runway: { '480p': 0.36, '720p': 0.36, '1080p': 0.36 },
}

/** 纯函数：按服务商公开单价估算一次生成的成本（元）。仅作预算参考，实际以账单为准。 */
export function estimateVideoGenCostCny(
  provider: VideoGenProvider,
  durationSec: number,
  resolution: VideoGenResolution,
): number {
  const perSecond = COST_PER_SECOND_CNY[provider][resolution]
  return Math.round(perSecond * durationSec * 100) / 100
}

// ---------- seam 直译：SeamSpec → 图生视频请求 ----------

/**
 * SeamSpec 的结构性子集（与 lib/contracts.ts 的 SeamSpecSchema 字段对齐但零依赖）。
 * seam 模块由另一代理独占演进，这里用鸭子类型解耦：只读用到的字段，全部可缺省。
 */
export type SeamSpecLike = {
  /** 接缝叙事意图（sequence/contrast/zoom-in-detail/analogy/…，见 SeamIntentSchema） */
  intent?: string
  /** 跨镜存活元素：前镜的主角变成下一镜的道具/背景 */
  carryOver?: Array<{
    element: string
    fromRole?: string
    toRole?: string
    transform?: string
  }>
  /** 推近/拉远的目标元素 */
  zoomTarget?: string
  /** 遮罩形状（circle/inset/diagonal），有值时补一句形状引导 */
  maskShape?: string
  /** 人写的补充说明，原样附加 */
  note?: string
}

/**
 * 意图 → 运动过程模板。
 * 调研提炼的核心技巧（详见调研报告第 6 节）：
 * 1. 描述两帧之间的「运动/变化过程」，不要复述画面内容（复述内容会让模型自由发挥）；
 * 2. 提示词要写「如何到达尾帧」——模型在提示词与尾帧冲突时优先提示词，导致尾帧被忽略；
 * 3. 用 gradually / smoothly / continuously 这类词显式要求插值感；
 * 4. 首尾帧差异大时模型会自作主张剪一刀（镜头切换），必须用 one continuous shot 压制。
 */
const INTENT_MOTION_TEMPLATES: Record<string, string> = {
  sequence:
    'the scene flows forward naturally, motion continues in the same direction and smoothly settles into the ending frame',
  parallel:
    'the scene transforms laterally as if sliding to a parallel moment, elements glide across and reassemble into the ending frame',
  contrast:
    'the scene flips with a bold reversal, colors and shapes invert progressively until they settle into the ending frame',
  'zoom-in-detail':
    'the camera pushes in continuously, the target grows to fill the frame and resolves into the ending frame',
  'zoom-out-context':
    'the camera pulls back continuously, revealing the wider surroundings until the view matches the ending frame',
  'time-passage':
    'time passes within the same framing, lighting and details gradually shift until the scene becomes the ending frame',
  'time-compress':
    'time-lapse style compression, changes accumulate rapidly yet smoothly until the scene becomes the ending frame',
  'cause-effect':
    'the initial action releases its energy, the consequence unfolds and settles into the ending frame',
  analogy:
    'the main subject seamlessly morphs into its counterpart, silhouettes stay aligned during the transformation into the ending frame',
  chapter:
    'a clean sweeping motion carries the whole frame away like a page turn, unveiling the ending frame',
  reveal:
    'an occluding element moves aside, gradually revealing the ending frame behind it',
  impact:
    'a burst of decisive motion, energy radiates outward and snaps into the ending frame',
}

/** 意图缺失/未识别时的通用运动模板 */
const FALLBACK_MOTION_TEMPLATE =
  'elements move and transform continuously from the first frame into the ending frame'

/** carryOver.transform → 元素连续性描述（跨镜存活元素是科普动画 seam 的王牌，必须逐名点名） */
const CARRY_OVER_TEMPLATES: Record<string, (element: string) => string> = {
  position: (element) => `the ${element} stays visible the whole time and travels continuously to its new position`,
  'scale-up': (element) => `the ${element} stays visible the whole time and grows steadily until it dominates the frame`,
  'scale-down': (element) => `the ${element} stays visible the whole time and shrinks steadily into the background`,
  morph: (element) => `the ${element} keeps its silhouette and smoothly morphs into its new form without disappearing`,
}

/** 遮罩形状 → 形状引导语（可选增强：让形变沿指定几何路径发生） */
const MASK_SHAPE_HINTS: Record<string, string> = {
  circle: 'the transformation radiates from the center in a circular sweep',
  inset: 'the new scene expands outward from an inset rectangle',
  diagonal: 'the transformation sweeps diagonally across the frame',
}

/**
 * 固定尾缀：一致性保护词。
 * 调研结论：首尾帧生成最常见的翻车是中段闪烁、身份漂移（集中在片段 50-70% 处）与
 * 模型自作主张的跳切；正向的稳定性描述比堆负面词更有效（自回归模型上正向替代才是被执行的那半）。
 */
export const SEAM_PROMPT_SUFFIX =
  'one continuous shot, no cut, seamless smooth transition, consistent art style, same color palette, stable lighting direction'

/** 固定负向提示词：压制跳切/闪烁/身份漂移/风格漂移（Runway 不支持负向词，adapter 忽略） */
export const SEAM_NEGATIVE_PROMPT =
  'abrupt cut, scene switch, camera cut, flicker, strobing, jitter, identity change, subject replacement, teleporting objects, style drift, morphing into unrelated content'

/**
 * 纯函数：把 SeamSpec 的转场语义直译成图生视频提示词。
 * 输出结构：[意图运动模板] + [carryOver 元素连续性逐条] + [遮罩形状引导] + [note 原样] + [固定一致性尾缀]。
 */
export function buildSeamTransitionPrompt(seam: SeamSpecLike): {
  prompt: string
  negativePrompt: string
} {
  const parts: string[] = []
  const intentTemplate = seam.intent ? INTENT_MOTION_TEMPLATES[seam.intent] : undefined
  let motion = intentTemplate ?? FALLBACK_MOTION_TEMPLATE
  // zoomTarget 有值时把「the target」具体化（zoom 类意图模板里留了这个语义槽）
  if (seam.zoomTarget?.trim()) {
    motion = motion.replace('the target', `the ${seam.zoomTarget.trim()}`)
    if (!motion.includes(seam.zoomTarget.trim())) {
      motion = `${motion}, keeping the ${seam.zoomTarget.trim()} as the focal anchor`
    }
  }
  parts.push(motion)

  for (const carry of seam.carryOver ?? []) {
    const element = carry.element?.trim()
    if (!element) continue
    const template = CARRY_OVER_TEMPLATES[carry.transform ?? 'position'] ?? CARRY_OVER_TEMPLATES.position
    parts.push(template(element))
  }

  if (seam.maskShape && MASK_SHAPE_HINTS[seam.maskShape]) {
    parts.push(MASK_SHAPE_HINTS[seam.maskShape])
  }

  if (seam.note?.trim()) parts.push(seam.note.trim())

  parts.push(SEAM_PROMPT_SUFFIX)
  return { prompt: parts.join('. '), negativePrompt: SEAM_NEGATIVE_PROMPT }
}

/**
 * 纯函数：seam 直译入口 —— 前镜末帧 + 后镜首帧 + SeamSpec → 完整图生视频请求。
 *
 * durationSec 默认 5：调研结论是 5 秒档是各家插值最平滑的档位（也是可灵 v2.x 的最短档），
 * 生成后在装配阶段变速压缩到 seam 的实际过渡时长（1-2 秒），比直接请求短时长更稳。
 */
export function buildSeamVideoRequest(
  prevShotLastFrame: string,
  nextShotFirstFrame: string,
  seamSpec: SeamSpecLike,
  overrides: Partial<VideoGenRequest> = {},
): VideoGenRequest {
  const { prompt, negativePrompt } = buildSeamTransitionPrompt(seamSpec)
  return VideoGenRequestSchema.parse({
    provider: 'kling',
    firstFramePath: prevShotLastFrame,
    lastFramePath: nextShotFirstFrame,
    prompt,
    negativePrompt,
    durationSec: 5,
    resolution: '720p',
    aspectRatio: '16:9',
    ...overrides,
  })
}
