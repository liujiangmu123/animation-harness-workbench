/**
 * 运动预设质量审计（纯函数，数据层守门）。
 * 每个预设必须答得出六件事：时长窗合法（min≤recommended≤max）、意图（为什么存在）、
 * promptFragment（给图像/视频生成器的提示词片段）、gsapHint（给 HyperFrames/Remotion 的实现提示）、
 * 适用对象、旁白同步建议（科普口播对齐是核心场景）。
 * 内置预设另检查 id 前缀与类别一致（渲染管线按 id 前缀映射音效与动效族）。
 */
import { MotionCategorySchema, type MotionCategory, type MotionPreset } from '@/lib/contracts'

export type MotionAuditField =
  | 'durationMs'
  | 'intent'
  | 'promptFragment'
  | 'gsapHint'
  | 'applicableTo'
  | 'narrationSync'
  | 'id'

export type MotionAuditIssue = {
  presetId: string
  field: MotionAuditField
  message: string
}

/** id 前缀约定：渲染器与音效映射按前缀识别预设族，内置预设必须遵守 */
export const CATEGORY_ID_PREFIX: Record<MotionCategory, string> = {
  entrance: 'ent-',
  exit: 'ext-',
  emphasis: 'emp-',
  transition: 'trn-',
  camera: 'cam-',
  choreography: 'cho-',
  ambient: 'amb-',
  data: 'dat-',
  text: 'txt-',
}

/**
 * 升格扩展包前缀审计表（2026-07-20 预设升格）：这些前缀标记预设的"来源族"
 * （physics 演示 / shotcraft 移植），不是运动类别——category 挂九类枚举内最近语义
 * （sc- 包横跨 6 类，单一新枚举值无法承载，故不扩 MotionCategorySchema）。
 * 内置前缀审计对这些前缀改为校验"category ∈ 声明集合"；sfx-map 已按 id 逐条补映射。
 */
export const EXTENSION_ID_PREFIXES: Record<string, readonly MotionCategory[]> = {
  // 物理演示包：循环演示挂 ambient、一次性演示挂 emphasis、两体对接挂 choreography
  'phy-': ['ambient', 'emphasis', 'choreography'],
  // shotcraft 移植包：14 式按语义分挂 6 类
  'sc-': ['data', 'entrance', 'emphasis', 'text', 'transition', 'camera'],
}

/** 命中升格扩展包前缀时返回 [前缀, 允许类别集合]，未命中返回 undefined */
function matchExtensionPrefix(presetId: string): [string, readonly MotionCategory[]] | undefined {
  for (const [prefix, categories] of Object.entries(EXTENSION_ID_PREFIXES)) {
    if (presetId.startsWith(prefix)) return [prefix, categories]
  }
  return undefined
}

export function auditMotionPreset(preset: MotionPreset): MotionAuditIssue[] {
  const issues: MotionAuditIssue[] = []
  const push = (field: MotionAuditField, message: string) => issues.push({ presetId: preset.id, field, message })

  const { min, max, recommended } = preset.durationMs
  if (!(min <= recommended && recommended <= max)) {
    push('durationMs', `时长窗不合法：要求 min≤recommended≤max，实际 ${min}/${recommended}/${max}`)
  }
  if (!preset.intent.trim()) push('intent', '缺少意图说明——说不出为什么存在的预设是噪声')
  if (!preset.promptFragment.trim()) push('promptFragment', '缺少 promptFragment——图像/视频生成器拿不到该动效的提示词片段')
  if (!preset.gsapHint.trim()) push('gsapHint', '缺少 gsapHint——HyperFrames/Remotion 没有实现提示')
  if (preset.applicableTo.filter((item) => item.trim()).length === 0) {
    push('applicableTo', '缺少适用对象——使用者不知道该把它用在什么元素上')
  }
  if (!preset.narrationSync.trim()) push('narrationSync', '缺少旁白同步建议——科普口播对齐是核心场景，不能留白')
  if (preset.builtIn) {
    const extension = matchExtensionPrefix(preset.id)
    if (extension) {
      // 升格扩展包：前缀标记来源族，审计改为校验类别落在该族声明的集合内
      const [prefix, categories] = extension
      if (!categories.includes(preset.category)) {
        push('id', `升格包前缀「${prefix}」允许类别 ${categories.join('/')}，实际「${preset.category}」（${preset.id}）`)
      }
    } else if (!preset.id.startsWith(CATEGORY_ID_PREFIX[preset.category])) {
      push('id', `内置预设 id 前缀应为「${CATEGORY_ID_PREFIX[preset.category]}」（类别 ${preset.category}），实际「${preset.id}」`)
    }
  }
  return issues
}

export function auditMotionPresets(presets: MotionPreset[]): MotionAuditIssue[] {
  const issues = presets.flatMap(auditMotionPreset)
  const counts = new Map<string, number>()
  for (const preset of presets) counts.set(preset.id, (counts.get(preset.id) ?? 0) + 1)
  for (const [id, count] of counts) {
    if (count > 1) issues.push({ presetId: id, field: 'id', message: `预设 id「${id}」重复出现 ${count} 次，渲染映射会指向不确定的一个` })
  }
  return issues
}

/** 每类最少预设数：科普视频重度使用数据揭示与关键词浮现，data/text 要求更高 */
export const CATEGORY_MIN_COUNT = 3
export const HEAVY_USE_MIN_COUNT: Partial<Record<MotionCategory, number>> = { data: 4, text: 4 }

export type MotionCoverageIssue = {
  category: MotionCategory
  count: number
  required: number
  message: string
}

export function auditMotionCoverage(presets: MotionPreset[]): MotionCoverageIssue[] {
  const counts = new Map<MotionCategory, number>()
  for (const preset of presets) counts.set(preset.category, (counts.get(preset.category) ?? 0) + 1)
  const issues: MotionCoverageIssue[] = []
  for (const category of MotionCategorySchema.options) {
    const required = HEAVY_USE_MIN_COUNT[category] ?? CATEGORY_MIN_COUNT
    const count = counts.get(category) ?? 0
    if (count < required) {
      issues.push({ category, count, required, message: `${category} 类只有 ${count} 个预设，要求 ≥${required}` })
    }
  }
  return issues
}
