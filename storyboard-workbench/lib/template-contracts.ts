/**
 * 成片模板契约（ProjectTemplate）——独立于 lib/contracts.ts 的模板层 schema。
 *
 * 设计依据：docs/research/2026-07-20-shotcraft模板工程拆解与成片模板方案.md 下篇 §8。
 * 三条设计原则（模板片教训直译）：
 * 1. 模板 = 冻结参数 + 开槽内容：motion/seam/时长占比/节拍模式冻结；台词/画面提示/元素名开槽。
 * 2. 相对锚定、绝不裸数值：时长存占比（durationRatio）不存绝对秒；节拍存模式（beatPattern）
 *    不存绝对时刻——换主题后配音变、时刻全失效，模式才是可迁移资产（sound-design §4.5 硬规则）。
 * 3. 骨架是默认不是令：实例化后用户可自由偏离，lint 只建议不阻断。
 *
 * 本文件刻意与 contracts.ts 解耦（只 import 组合、不反向修改），避免与并行契约改动冲突。
 */
import { z } from 'zod'
import {
  AspectRatioSchema,
  BeatEventSchema,
  ProjectSchema,
  ShotElementSchema,
} from '@/lib/contracts'
import { NarrativeRoleSchema, ScienceAudienceSchema } from '@/lib/science/schemas'

/** 槽位能量档：对齐 E1 静息 / E2 讲解基线 / E3 兴趣点 / E4 峰值（与渲染端 RenderEnergy 同词表） */
export const TemplateEnergyTierSchema = z.enum(['calm', 'low', 'medium', 'high'])

/**
 * 可锁定维度（TEMPLATE.md「可换项 vs 不可动项」边界表的机读版）：
 * 实例化时原样继承、UI 中标记「模板锁定」。这些是几十轮返工沉淀的质感参数，改了等于重做调校。
 */
export const TemplateLockedFieldSchema = z.enum([
  'motion', // 五槽运动预设 + 矢量（缓动/手法 = 质感所在）
  'seam', // 接缝契约（intent/presetId/carryOver 结构/audioBridge）
  'beatPattern', // 节拍模式（锁编排意图，不锁毫秒时刻）
  'durationRatio', // 时长占比（audio-first：绝对时长由新配音决定，占比维持全片形状）
  'rollType', // A/B roll 属性
])

/** 默认锁定集：rollType 不默认锁（换主题时画面来源可能变） */
export const DEFAULT_TEMPLATE_LOCKED: z.infer<typeof TemplateLockedFieldSchema>[] = [
  'motion',
  'seam',
  'beatPattern',
  'durationRatio',
]

/** 开槽项：实例化时需要按新主题替换的内容维度（默认全开——内容必换是模板的存在意义） */
export const TemplateReplaceConfigSchema = z.object({
  scriptText: z.boolean().default(true), // 台词必换
  visualPrompt: z.boolean().default(true), // 画面提示按新主题重写
  elements: z.boolean().default(true), // 元素名随主题换，role/fate 结构保留
})

/**
 * 节拍模式条目：beats 的抽象签名（方案 §8.3）。
 * 锁定的是「这一镜有一次数字滚动、主角在首名词入场」这类编排意图，
 * 毫秒级对位交给实例化后的配音对齐链路（TTS → 词级对齐 → beat 重排）。
 */
export const TemplateBeatPatternSchema = z.object({
  action: BeatEventSchema.shape.action, // 复用 BeatEvent 动作枚举（enter/emphasize/exit/...）
  targetRole: ShotElementSchema.shape.role, // 目标元素职能（protagonist/support/ambient）
  presetId: z.string().default(''), // 绑定的运动预设（参数，冻结）
  anchorRule: z.string().default(''), // 人读锚定规则，如「原锚词『蓝色的』——新台词中选同职能的词」
})

/** 槽位示范：抽取时保留源项目原文，供 AI 改写时参照结构与语气（骨架本体已开槽清空） */
export const TemplateSlotExampleSchema = z.object({
  scriptText: z.string().default(''),
  visualPrompt: z.string().default(''),
  /** 元素占位名 → 源项目原名（如 {{element:1}} → 太阳光束），改写元素名时的对照表 */
  elementNames: z.record(z.string(), z.string()).default({}),
})

/** 模板槽位：骨架项目中一个镜头的「可换/锁定」契约，与 skeleton.shots 一一对应 */
export const TemplateSlotSchema = z.object({
  shotId: z.string().min(1), // 指向 skeleton.shots[].id
  role: NarrativeRoleSchema, // 段位职责（钩子/缺口/讲解/类比/证据/总结/CTA）
  energy: TemplateEnergyTierSchema, // 该槽位的能量档（抽取时由能量分折算）
  /** 时长占比：该镜时长 ÷ 全片时长（骨架实测值）。换主题后按新配音校验偏差，>±30% 提示拆/合镜头 */
  durationRatio: z.number().min(0).max(1),
  replace: TemplateReplaceConfigSchema.default(() => ({ scriptText: true, visualPrompt: true, elements: true })),
  locked: z.array(TemplateLockedFieldSchema).default(() => [...DEFAULT_TEMPLATE_LOCKED]),
  beatPattern: z.array(TemplateBeatPatternSchema).default([]),
  /** 替换指引：TEMPLATE.md「逐镜头适配」的镜头级对应物，人读 */
  guide: z.string().default(''),
  example: TemplateSlotExampleSchema.optional(),
})

/**
 * 能量骨架段位（promo-energy-arc 段位表的机读版）：
 * 全片形状的声明——每段接受哪些叙事角色、占多少时长、能量落在哪个分带。
 * shotRange 指骨架项目内的镜序范围（1 起闭区间）；抽象段位（如短片省略的 CTA）可缺省。
 */
export const TemplateArcSegmentSchema = z
  .object({
    name: z.string().min(1), // 段名，如「开场钩子」
    roles: z.array(NarrativeRoleSchema).min(1), // 该段位接受的叙事角色
    shotRange: z.tuple([z.number().int().min(1), z.number().int().min(1)]).optional(),
    ratioRange: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]), // 时长占比区间
    energyBand: z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]), // 能量分区间（对齐 energy-curve 0-100 口径）
    note: z.string().default(''), // 职责说明与已知坑
  })
  .refine(
    (segment) =>
      segment.ratioRange[0] <= segment.ratioRange[1] &&
      segment.energyBand[0] <= segment.energyBand[1] &&
      (!segment.shotRange || segment.shotRange[0] <= segment.shotRange[1]),
    { message: '段位区间下界不得大于上界' },
  )

/** 模板元信息：作者 / 来源项目溯源 / 模板内容版本（区别于 schema version） */
export const TemplateMetaSchema = z.object({
  author: z.string().default(''),
  sourceProjectId: z.string().default(''), // 溯源：从哪个项目抽取
  sourceTitle: z.string().default(''),
  revision: z.string().default('1'),
})

export const ProjectTemplateSchema = z
  .object({
    version: z.literal('1.0'),
    id: z.string().min(1),
    name: z.string().min(1).max(120),
    description: z.string().default(''),
    aspectRatio: AspectRatioSchema,
    /**
     * 骨架项目：完整 Project 快照。内容字段已开槽清空为占位符（{{script:...}} 等），
     * narration 词表/时长保留作对齐示范，素材引用已清空，参数字段（motion/seam/beats 结构）原样冻结。
     */
    skeleton: ProjectSchema,
    slots: z.array(TemplateSlotSchema).min(1), // 与 skeleton.shots 一一对应
    arc: z.array(TemplateArcSegmentSchema).default([]), // 能量骨架（全片形状的机读表达）
    styleId: z.string().default(''), // 默认风格（可换：风格是数据）
    meta: TemplateMetaSchema.default(() => ({ author: '', sourceProjectId: '', sourceTitle: '', revision: '1' })),
    builtIn: z.boolean().default(false),
    createdAt: z.string().datetime(),
  })
  .superRefine((template, ctx) => {
    // 槽位表与骨架镜头必须按顺序一一对应：实例化按下标配对，错位即数据损坏
    if (template.slots.length !== template.skeleton.shots.length) {
      ctx.addIssue({
        code: 'custom',
        path: ['slots'],
        message: `槽位表（${template.slots.length}）必须与骨架镜头（${template.skeleton.shots.length}）一一对应`,
      })
      return
    }
    template.slots.forEach((slot, index) => {
      if (slot.shotId !== template.skeleton.shots[index].id) {
        ctx.addIssue({
          code: 'custom',
          path: ['slots', index, 'shotId'],
          message: `槽位 ${index + 1} 的 shotId「${slot.shotId}」与骨架同位镜头「${template.skeleton.shots[index].id}」不对应`,
        })
      }
    })
  })

// ---------------------------------------------------------------------------
// API 输入契约
// ---------------------------------------------------------------------------

/** POST /api/templates：从现有项目抽取模板存为用户模板 */
export const ExtractTemplateRequestSchema = z.object({
  projectId: z.string().min(1),
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().default(''),
  author: z.string().trim().default(''),
  /** 默认风格：留空时取项目 style.json 的 styleId */
  styleId: z.string().trim().default(''),
  /** 逐镜覆盖：guide 指引 / replace 开槽项 / locked 锁定项（键为源项目 shotId） */
  perShot: z
    .record(
      z.string(),
      z.object({
        guide: z.string().default(''),
        replace: TemplateReplaceConfigSchema.partial().optional(),
        locked: z.array(TemplateLockedFieldSchema).optional(),
      }),
    )
    .default({}),
})

/** POST /api/templates/[templateId]/instantiate：模板 + 用户输入 → 新项目 */
export const TemplateInstantiateInputSchema = z.object({
  /** 新主题（必填）：写入 science.topic 并替换文本中的 {{topic}} 占位符 */
  topic: z.string().trim().min(1).max(200),
  /** 新项目标题；缺省时由主题与模板名拼出 */
  title: z.string().trim().max(120).default(''),
  brief: z.string().trim().default(''),
  audience: ScienceAudienceSchema.default('general'),
  keyTakeaway: z.string().trim().default(''),
  /** 台词草稿：skeleton shotId → 新台词。缺省的槽位保留占位文本，待 AI 改写环节填充 */
  scripts: z.record(z.string(), z.string()).default({}),
  /** 目标总时长（秒）：缺省时沿用骨架总时长。各镜时长 = durationRatio × 目标总时长 */
  targetDurationSec: z.number().min(5).max(3600).optional(),
  /** 覆盖模板默认风格 */
  styleId: z.string().trim().default(''),
})

// ---------------------------------------------------------------------------
// 类型导出
// ---------------------------------------------------------------------------

export type TemplateEnergyTier = z.infer<typeof TemplateEnergyTierSchema>
export type TemplateLockedField = z.infer<typeof TemplateLockedFieldSchema>
export type TemplateReplaceConfig = z.infer<typeof TemplateReplaceConfigSchema>
export type TemplateBeatPattern = z.infer<typeof TemplateBeatPatternSchema>
export type TemplateSlotExample = z.infer<typeof TemplateSlotExampleSchema>
export type TemplateSlot = z.infer<typeof TemplateSlotSchema>
export type TemplateArcSegment = z.infer<typeof TemplateArcSegmentSchema>
export type TemplateMeta = z.infer<typeof TemplateMetaSchema>
export type ProjectTemplate = z.infer<typeof ProjectTemplateSchema>
export type ExtractTemplateRequest = z.infer<typeof ExtractTemplateRequestSchema>
export type TemplateInstantiateInput = z.infer<typeof TemplateInstantiateInputSchema>
/** 实例化输入的宽松形态（parse 前）：调用方可省略带默认值的字段 */
export type TemplateInstantiateInputDraft = z.input<typeof TemplateInstantiateInputSchema>
