import {
  NARRATIVE_ROLE_LABELS,
  type NarrativeRole,
  type ProjectScience,
  type ScienceAudience,
  type ShotScience,
} from '@/lib/science/schemas'

// 文案依据《知识图解科学调研》KG 规则:KG-01 箭头随角色 / KG-02 图表匹配 / KG-11 连线到项+失效边界
const ROLE_VISUAL_DIRECTIVES: Record<NarrativeRole, string> = {
  hook: '前 3 秒必须出现强视觉反差或大号数字,瞬间抓住注意力',
  problem: '用问号、留白或对比制造悬念,情绪是好奇而不是焦虑',
  explain: '一屏一个概念,按“现象→原理→行动”推进,信息密度克制;因果关系用箭头标注方向,纯结构图禁装饰性箭头',
  analogy: '本体与喻体同框对照,逐项连线一一对应,并标注类比失效边界',
  evidence: '数据图表精确干净,柱形必须从零基线起,标注来源与样本量;因果关系用箭头标注方向,纯结构图禁装饰性箭头',
  summary: '复述核心结论的版式,底部保留参考来源提示',
  cta: '单一明确的动作指令,配合关注/评论引导版式',
}

// problemKind=misconception 的专属画面指令:误解先行呈现并与正解形成对照(反驳文本范式的画面版)
const MISCONCEPTION_VISUAL_DIRECTIVE = '先呈现误解的画面表述(标注“常见误解”),视觉上与正解形成对照,正解占据主导视觉权重'

const AUDIENCE_VISUAL_DIRECTIVES: Record<ScienceAudience, string> = {
  children: '面向儿童:明亮卡通插画、大色块,画面里几乎不出现文字',
  general: '面向大众:真实场景为主,叠加简洁图形与关键词',
  professional: '面向专业观众:严谨示意图与数据图表,术语标注精确',
}

// 把镜头的科普字段融合进画面生成提示词,供素材生成任务使用
export function buildScienceVisualPrompt({ basePrompt, science, audience, projectScience }: {
  basePrompt: string
  science?: ShotScience | null
  audience?: ScienceAudience
  projectScience?: ProjectScience | null
}): string {
  const effectiveAudience = audience ?? projectScience?.audience
  if (!science && !effectiveAudience && !projectScience?.topic) return basePrompt
  const lines = [basePrompt.trim()]
  if (science) {
    lines.push(`叙事角色:${NARRATIVE_ROLE_LABELS[science.narrativeRole]}——${ROLE_VISUAL_DIRECTIVES[science.narrativeRole]}`)
    // problemKind/refutation 为并行演进的新字段:宽容读取,旧数据缺省时静默跳过
    if (science.problemKind === 'misconception') lines.push(`误解纠正画面:${MISCONCEPTION_VISUAL_DIRECTIVE}`)
    const refutation = (science.refutation ?? '').trim()
    if (refutation) lines.push(`因果替代解释:${refutation},正解画面要能独立成立,不靠误解画面撑场`)
    if (science.analogy.trim()) lines.push(`类比可视化:${science.analogy.trim()},画面要让本体与喻体的对应关系一眼可见`)
    const titles = science.sources.map((source) => source.title.trim()).filter(Boolean)
    if (titles.length) {
      const suffix = science.factCheck === 'verified' ? '' : '(信息待核实,以“资料整理中”样式弱化呈现)'
      lines.push(`信源标注:画面固定位置以小字标注“${titles.join('、')}”,保留字幕安全区${suffix}`)
    }
  }
  if (projectScience?.topic) lines.push(`核心知识点:${projectScience.topic},画面信息不得偏离该知识点`)
  if (effectiveAudience) lines.push(AUDIENCE_VISUAL_DIRECTIVES[effectiveAudience])
  return lines.filter(Boolean).join('\n')
}
