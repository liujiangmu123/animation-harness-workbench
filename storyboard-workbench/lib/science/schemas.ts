import { z } from 'zod'

// 独立于 contracts.ts(仅依赖 zod),由 contracts.ts 反向引入,避免循环依赖
export const NarrativeRoleSchema = z.enum(['hook', 'problem', 'explain', 'analogy', 'evidence', 'summary', 'cta'])
export const FactCheckSchema = z.enum(['unverified', 'verified', 'disputed'])
export const ScienceAudienceSchema = z.enum(['children', 'general', 'professional'])
// problem 角色的子类型(调研折中方案:不动 7 角色枚举):question=提问 / anomaly=异常现象 / misconception=误解纠正
export const ProblemKindSchema = z.enum(['question', 'anomaly', 'misconception'])

export const ScienceSourceSchema = z.object({
  title: z.string().min(1),
  url: z.string().optional(),
  note: z.string().optional(),
})

// 新字段全部 optional/default,旧 project.json 无这些键也照常解析(向后兼容硬约束)
export const ShotScienceSchema = z.object({
  narrativeRole: NarrativeRoleSchema.default('explain'),
  analogy: z.string().default(''),
  sources: z.array(ScienceSourceSchema).default([]),
  factCheck: FactCheckSchema.default('unverified'),
  problemKind: ProblemKindSchema.optional(),
  // 误解镜头的“因果替代解释”一句话:回答“如果误解不成立,真正的原因是什么”
  refutation: z.string().default(''),
  // 该镜头是否闭合了某个前面打开的信息缺口(R2:缺口必闭环)
  gapClosed: z.boolean().optional(),
})

export const ProjectScienceSchema = z.object({
  topic: z.string().default(''),
  audience: ScienceAudienceSchema.default('general'),
  keyTakeaway: z.string().default(''),
  misconceptions: z.array(z.string()).default([]),
  // 全片打开的信息缺口清单,由生成器写入;每条缺口都应有 gapClosed=true 的镜头对应
  openLoops: z.array(z.string()).default([]),
})

// 选题盲区扫描(生成前的可选步骤):把“未知的未知”前置探测为四组清单;全部新增导出,不动既有 schema(向后兼容)
export const TopicBlindspotRequestSchema = z.object({
  topic: z.string().trim().min(1),
  audience: ScienceAudienceSchema.default('general'),
})

export const TopicBlindspotScanSchema = z.object({
  // 观众常见误解:观众会脱口而出、可被证据证伪的断言原话
  misconceptions: z.array(z.string()).max(5).default([]),
  // 反直觉惊奇点:“观众以为 X,实际上 Y”
  surprises: z.array(z.string()).max(5).default([]),
  // 认知缺口:观众自以为懂、追问一句“为什么”就卡壳的点
  gaps: z.array(z.string()).max(5).default([]),
  // 科普翻车点:过度简化/伦理红线/绝对化表述——仅提醒,不进生成 payload
  pitfalls: z.array(z.string()).max(3).default([]),
  // 本地通用模板时的显式降级标注(不静默失败);模型定制结果该字段为空字符串
  notice: z.string().default(''),
})

export type NarrativeRole = z.infer<typeof NarrativeRoleSchema>
export type FactCheckStatus = z.infer<typeof FactCheckSchema>
export type ScienceAudience = z.infer<typeof ScienceAudienceSchema>
export type ProblemKind = z.infer<typeof ProblemKindSchema>
export type ScienceSource = z.infer<typeof ScienceSourceSchema>
export type ShotScience = z.infer<typeof ShotScienceSchema>
export type ProjectScience = z.infer<typeof ProjectScienceSchema>
export type TopicBlindspotScan = z.infer<typeof TopicBlindspotScanSchema>

export const NARRATIVE_ROLE_LABELS: Record<NarrativeRole, string> = {
  hook: '钩子',
  problem: '认知缺口',
  explain: '解释',
  analogy: '类比',
  evidence: '证据',
  summary: '总结',
  cta: '行动引导',
}

export const SCIENCE_AUDIENCE_LABELS: Record<ScienceAudience, string> = {
  children: '儿童',
  general: '大众',
  professional: '专业',
}

export const FACT_CHECK_LABELS: Record<FactCheckStatus, string> = {
  unverified: '未核实',
  verified: '已核实',
  disputed: '有争议',
}
