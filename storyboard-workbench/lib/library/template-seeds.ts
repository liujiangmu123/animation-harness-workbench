/**
 * 内置成片模板种子：第一个内置模板 explainer-basic（科普讲解·基础五段式）。
 *
 * 骨架来源：buildDemoProject()《为什么天空是蓝色的》五镜示范项目——它是现成的全数据
 * skeleton 候选（台词/词级时间戳/节拍/元素/接缝齐全），经 extractTemplate 开槽冻结而成。
 * 能量段位表（EXPLAINER_ARC）按拆解报告下篇 §7.2 的六段科普骨架手工核定：
 * 骨架不是设计出来的，是从已验收成片反推的——本示例骨架是格式试车，不是质量标杆
 * （报告 §11 推进原则：P1 的正式模板应来自真实走完全流程的科普成片）。
 */
import { buildDemoProject, DEMO_STYLE_ID } from '@/lib/demo-project'
import type { PresetEnergyById } from '@/lib/energy-curve'
import { BUILTIN_MOTION_PRESETS } from '@/lib/library/motion-seeds'
import { extractTemplate } from '@/lib/project-template'
import type { ProjectTemplate, TemplateArcSegment } from '@/lib/template-contracts'

export const EXPLAINER_BASIC_TEMPLATE_ID = 'explainer-basic'

/** 内置模板的固定时间戳（与 demo-project 同口径）：保证种子构建为确定性纯函数 */
const SEED_TIMESTAMP = '2026-07-20T00:00:00.000Z'

/** 内置运动预设能量表：折算槽位能量档用（demo 项目只引用内置预设） */
const PRESET_ENERGY_BY_ID: PresetEnergyById = Object.fromEntries(
  BUILTIN_MOTION_PRESETS.map((preset) => [preset.id, preset.energy]),
)

/**
 * explainer-arc 能量段位表：科普讲解片的六段骨架（拆解报告 §7.2，promo-energy-arc 的科普版）。
 * - 占比带按本五镜骨架实测放宽（60s 标准配比见各段 note）；能量带对齐 energy-curve 0-100 口径
 * - 与 lintEnergy 六规则咬合：钩子高开（flat-opening）、峰值揭示（no-climax/climax-position）、
 *   总结回落（no-cooldown）——骨架的意义是让 lint 从事后报警变成事前默认满足
 * - 骨架是默认不是令：逐项目可有意识偏离，lintTemplateFit 只出 info 不阻断
 */
export const EXPLAINER_ARC: TemplateArcSegment[] = [
  {
    name: '开场钩子',
    roles: ['hook'],
    shotRange: [1, 1],
    ratioRange: [0.08, 0.28],
    energyBand: [70, 100],
    note: '反常识/数据冲击/痛点共鸣三选一，能量 E4 高开但不揭示答案（宣传片低开、科普片必须高开——flat-opening lint 把首镜 <55 定为 warn）。60s 标准占比 5-8%；本五镜短骨架的钩子兼开场铺垫，放宽到 28%。',
  },
  {
    name: '认知缺口',
    roles: ['problem'],
    shotRange: [2, 2],
    ratioRange: [0.1, 0.28],
    energyBand: [55, 90],
    note: '把「你不知道」钉死；核心概念第一次完整亮相——一个主角、一条完整动作弧 ≥3s（模板片 Q5 直接迁移）。60s 标准占比 10-15%。',
  },
  {
    name: '分步讲解',
    roles: ['explain', 'analogy', 'evidence'],
    shotRange: [3, 3],
    ratioRange: [0.12, 0.65],
    energyBand: [40, 90],
    note: '现象→原理逐层因果；类比镜与证据镜当高能镜、explain 镜当稳节奏镜交替排列，每 2-3 个讲解镜后插低能呼吸拍（章节字卡/間拍/慢镜 B-Roll）。已知坑：只堆高能量镜读作嘈杂。60s 标准占比 55-65%（本骨架压缩为单讲解镜）。',
  },
  {
    name: '峰值揭示',
    roles: ['evidence', 'explain'],
    shotRange: [4, 4],
    ratioRange: [0.1, 0.3],
    energyBand: [55, 100],
    note: '核心机制完整揭示或最强证据/反转——全片「原来如此」时刻，宜落在全片 60-75% 处。科普片峰值在揭示不在收尾（与宣传片能量曲线的本质差异）。信息密度最高的镜头放峰值之前。',
  },
  {
    name: '总结收尾',
    roles: ['summary'],
    shotRange: [5, 5],
    ratioRange: [0.1, 0.25],
    energyBand: [30, 70],
    note: '一句话钉死结论（换说法复述）；知识点元素回收谢幕（模板片 Q8 合影的科普版：全片出现过的图示在总结镜聚拢）。结尾回落留余韵——no-cooldown lint 把末镜 >70 定为 info。',
  },
  {
    name: '行动引导',
    roles: ['cta'],
    ratioRange: [0.03, 0.08],
    energyBand: [55, 70],
    note: '收藏/评论/转发的具体理由，E3 小翘尾收束。短片可大胆合并省略此段（本骨架未含 CTA 镜，故无镜序范围），但「开场 hold 与峰值揭示」两端不可省。',
  },
]

/** 构建内置模板 explainer-basic（纯函数，结果确定，可重复调用） */
export function buildExplainerBasicTemplate(): ProjectTemplate {
  return extractTemplate(buildDemoProject(), {
    id: EXPLAINER_BASIC_TEMPLATE_ID,
    name: '科普讲解·基础五段式',
    description:
      '钩子→认知缺口→分步讲解→峰值揭示→总结收尾的科普基础骨架，抽取自《为什么天空是蓝色的》全数据示范项目。锁定运动/接缝/节拍模式/时长占比（质感参数），开槽台词/画面提示/元素名（主题内容）。适合 60-90 秒单一问题科普片。',
    author: '内置',
    styleId: DEMO_STYLE_ID,
    arc: EXPLAINER_ARC,
    presetEnergyById: PRESET_ENERGY_BY_ID,
    builtIn: true,
    createdAt: SEED_TIMESTAMP,
    perShot: {
      shot_demo_01: {
        guide:
          '钩子槽：开场三公式（反常识/数据冲击/痛点共鸣）选一，抛出问题但不揭示答案；末句预告旅程制造期待。保留数字计数器位（count 节拍）——为新主题找一个可滚动的真实数据。接缝为缩放穿越（总→分），改写 visualPrompt 时必须保留一个可推进的次级画框（zoomTarget）。',
      },
      shot_demo_02: {
        guide:
          '认知缺口槽：把「你以为的」与「实际的」对撞，核心概念第一次完整亮相（一个主角、一条完整动作弧）。本镜有 swap 换角与 carryOver 埋点——新主题需指定一个贯穿全片的线索元素，在此镜提前登场，经接缝放大交棒下一镜。',
      },
      shot_demo_03: {
        guide:
          '分步讲解槽：点出机制学名，用数据标尺/图示拆解因果。carryOver 到位的主角用 emphasize 回应、不重复 enter；count 节拍绑定真实数值（science.sources 标注来源）。台词写「波长越短弹开越厉害」式的因果句，避免抽象术语堆砌。',
      },
      shot_demo_04: {
        guide:
          '峰值揭示槽（证据/反例）：用「那为什么不是 X」反问推进，给出最强证据或反转推论；一镜内可做场景转换（左右分栏/前后对比）。双元素错峰退场（+120/+370ms）与 J 声桥（下一镜声音先行）为锁定句式。',
      },
      shot_demo_05: {
        guide:
          '总结收尾槽：结论字卡换说法复述核心结论（不逐字重复），线索元素回归谢幕呼应全片；底线描画压最关键的数字/短语。末镜不设 seam 是合法收束形态；能量回落留余韵。',
      },
    },
  })
}

/** 内置模板清单（模板库 GET 列表的内置部分；用户自建模板落数据目录由 template-store 合并） */
export const BUILTIN_TEMPLATES: ProjectTemplate[] = [buildExplainerBasicTemplate()]
