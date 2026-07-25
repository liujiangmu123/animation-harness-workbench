/**
 * 独立视觉审查提示词（纯函数、无 IO）。
 * 移植自 video-shotcraft 六阶段流水线的阶段 6 验收纪律（05video-shotcraft参考
 * references/pipeline.md + SKILL.md 核心理念 8）：交付前必须派一个干净上下文的
 * AI 做第三方审查——它没有参与制作、不知道「应该长什么样」，只拿到成片帧序列、
 * 审美准则与分镜表，逐条输出带帧号证据的审查报告。制作者对自己的产出有确认偏差，
 * 独立审查替代的是用户当人肉 QA 的那几轮往返。
 *
 * 准则清单（VISUAL_REVIEW_CRITERIA）从运动总纲「镜头纪律与呼吸预算」章 +
 * shotcraft aesthetic-rules.md（R/Q/P 系判例）提炼，只保留看帧序列可判定的条目；
 * 声音类准则（S 系）不在此列——帧序列听不到声音，音画对齐走导出侧的 SFX 对帧核对。
 * 出处对照见 docs/research/2026-07-20-shotcraft工作流与质量体系借鉴.md。
 */
import type { Project } from '@/lib/contracts'

export type VisualReviewCriterion = {
  /** 稳定编号（V1-V12），报告逐条引用；编号一经发布不重排，新增只追加 */
  id: string
  /** 一句话标题 */
  title: string
  /** 可执行的判定标准（含数值阈值，审查者按帧号逐条核对） */
  standard: string
}

/** 默认帧率：与渲染管线一致（Remotion/HyperFrames 均按 30fps 出片） */
const DEFAULT_FPS = 30

/**
 * 独立视觉审查准则（12 条，全部可从帧序列判定）。
 * 分组：节奏呼吸（V1-V4）→ 镜头纪律（V5-V7）→ 运动质量（V8-V9）→ 可读性与一致性（V10-V12）。
 */
export const VISUAL_REVIEW_CRITERIA: VisualReviewCriterion[] = [
  {
    id: 'V1',
    title: '关键信息落定必须呼吸',
    standard:
      '标题/结论/数据字卡完全落定后静止保持 ≥1s（30 帧@30fps）再切镜；呼吸停顿给的是关键信息，不是随手给普通装饰元素。逐字卡记录「落定帧→切镜帧」的帧数差。',
  },
  {
    id: 'V2',
    title: '批量动效收尾要有静止句号',
    standard:
      '群体元素（列表逐条/卡片堆叠/发牌式入场）全部到位后，画面静止 ≥0.5s（15 帧）再切下一拍；满板即切、动作没做完就切镜均为违例。',
  },
  {
    id: 'V3',
    title: '开场单主角完整动作弧',
    standard:
      '第一镜只有一个视觉主角，且其动作弧完整（起-承-落）、总时长 ≥3s；开场多元素并舞、主体动作被切断均为违例。',
  },
  {
    id: 'V4',
    title: '镜尾内容动作留 rest',
    standard:
      '每镜最后一个内容动作（元素退场除外）完成后距切镜 ≥300ms（9 帧）；信息还没落定就切镜为违例。逐镜检查镜尾 10 帧内有没有仍在进行的入场/强调动作。',
  },
  {
    id: 'V5',
    title: '每个镜头只讲一个动效',
    standard:
      '逐镜记录主角手法：单个镜头内只有 1 种主角手法（飞入/堆叠/描画/翻页/推近等取一），其余动作是低幅度从属呼应（幅度明显小于主动作）；两种大动效并行抢戏为违例。',
  },
  {
    id: 'V6',
    title: '一种手法全片只当 ≤2 次主角',
    standard:
      '统计每种入场/编排手法担任镜头主角的次数：同一手法 >2 镜为同质化违例。逐镜记录主角手法名，输出手法×镜头对照。',
  },
  {
    id: 'V7',
    title: '重复镜头/重复信息一律删',
    standard:
      '每个镜头必须给出新信息：与前面镜头讲同一件事、复用同一构图同一素材的镜头为违例；对照分镜表逐镜回答「这一镜给了什么新信息」。',
  },
  {
    id: 'V8',
    title: '无死帧、无齐动',
    standard:
      '任何 >1.5s 的全画面完全静止（连续帧无可感知变化、保活缺失）为违例；两个以上元素同一帧同时启动为违例。抽查每镜入场段与长停顿段。',
  },
  {
    id: 'V9',
    title: '运动有方向有动机',
    standard:
      '逐镜检查每个元素的入场与落位：入场只有透明度变化（裸淡入，无方向/诞生/揭示动机）为违例；元素出现后悬空不落位（不嵌入画面布局的真实槽位）为违例。',
  },
  {
    id: 'V10',
    title: '文字可读且停留足够',
    standard:
      '每处文字停留时长 ≥（字数 ÷ 3 + 0.5）秒；暂停在任意文字帧检查：无溢出、无截断、无与其他元素叠压、字号在目标观看尺寸下可读。',
  },
  {
    id: 'V11',
    title: '字幕与主体互不侵犯',
    standard:
      '字幕/标注不进出血区、不遮挡画面主体、不被主体遮挡；同屏字幕不超过两行；字幕与台词内容逐镜对得上（对照分镜表台词列）。',
  },
  {
    id: 'V12',
    title: '风格与能量曲线一致',
    standard:
      '全片色板/字体/质感一致，无镜头突然换风格；能量高低交替有致（连续 ≥3 镜同等高能量为嘈杂违例），全片能量峰值唯一且落在高潮段，结尾收束干净。',
  },
]

/** Markdown 表格单元格转义：竖线与换行会破坏表格结构 */
function tableCell(text: string, maxChars = 60): string {
  const flat = text.replace(/\|/g, '／').replace(/\s+/g, ' ').trim()
  return flat.length > maxChars ? `${flat.slice(0, maxChars)}…` : flat
}

/** 渲染分镜表：帧区间按 fps 从镜头时长累计，审查者据此把帧号映射回镜头 */
function renderShotTable(project: Project, fps: number): string {
  const header = '| 镜 | 帧区间 | 时长 | 类型 | 台词 | 画面 | 节拍数 |'
  const divider = '|---|---|---|---|---|---|---|'
  let cursorFrame = 0
  const rows = project.shots.map((shot) => {
    const startFrame = cursorFrame
    const frameCount = Math.round(shot.durationSec * fps)
    cursorFrame += frameCount
    const endFrame = cursorFrame - 1
    const rollLabel = shot.rollType === 'a-roll' ? 'A-Roll' : 'B-Roll'
    return `| 镜${shot.sequence} | ${startFrame}-${endFrame} | ${shot.durationSec}s | ${rollLabel} | ${tableCell(shot.scriptText) || '（无台词）'} | ${tableCell(shot.visualPrompt) || '（无描述）'} | ${shot.beats?.length ?? 0} |`
  })
  return [header, divider, ...rows].join('\n')
}

/** 渲染准则清单：编号 + 标题 + 判定标准，供审查者逐条对照 */
function renderCriteria(): string {
  return VISUAL_REVIEW_CRITERIA.map(
    (criterion) => `- **${criterion.id} ${criterion.title}**：${criterion.standard}`,
  ).join('\n')
}

export type VisualReviewPromptOptions = {
  /** 帧率（默认 30）：分镜表帧区间与准则中的帧数阈值换算基准 */
  fps?: number
}

/**
 * 生成「独立视觉审查」任务提示词。
 * 用法：把本提示词连同成片帧序列（或成片视频+抽帧）交给一个干净上下文的 AI——
 * 不要给它任何制作过程上下文（设计稿、修改记录、内部讨论），独立性是审查有效性的前提。
 */
export function buildVisualReviewPrompt(project: Project, options: VisualReviewPromptOptions = {}): string {
  const fps = options.fps ?? DEFAULT_FPS
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const totalFrames = Math.round(totalSec * fps)

  return `# 独立视觉审查任务

你是一名独立视觉审查员，**未参与本片任何制作环节**——不知道它「应该长什么样」，只对拿到的成片帧负责。你的结论将替代用户做首轮质检，所以宁严勿宽：制作者对自己的产出有确认偏差，你的价值就在没有这份偏差。

## 你拿到的材料

1. **成片帧序列**：全片 ${totalFrames} 帧（${fps}fps，总长约 ${totalSec.toFixed(1)}s）。帧号是唯一证据坐标——所有结论都必须落到具体帧号。
2. **审美准则**：下方 ${VISUAL_REVIEW_CRITERIA.length} 条（${VISUAL_REVIEW_CRITERIA[0].id}-${VISUAL_REVIEW_CRITERIA[VISUAL_REVIEW_CRITERIA.length - 1].id}），逐条核对，一条不落。
3. **分镜表**：见下方，帧区间列用于把帧号映射回镜头。

## 项目信息

- 标题：${tableCell(project.title, 80)}
- 镜头数：${project.shots.length}
- 画幅：${project.aspectRatio}

## 分镜表

${renderShotTable(project, fps)}

## 审美准则（逐条核对）

${renderCriteria()}

## 输出要求

1. **逐条给结论**，格式严格如下（每条准则一行起步，违例条目展开写）：
   - 通过：\`V1 ✓\`
   - 违例：\`V4 ✗（镜3，第 340-352 帧：结论字卡还在放大中就切镜，镜尾 rest 为 0）\`——必须带镜号 + 帧号 + 一句现象描述。
2. **每条 ✗ 附修复建议**（一句话，指向具体镜头与调整量，如「镜3 字卡动画提前 15 帧起，镜尾留 12 帧静止」）。
3. **不许全 ✓ 交卷**：若你逐条核对后确实全部通过，每条 ✓ 后也要附一个你核对过的证据帧号（如 \`V1 ✓（镜2 字卡第 210 帧落定、第 245 帧切镜，hold 35 帧）\`）——没有帧号证据的 ✓ 视为未检查。
4. 报告末尾输出**违例汇总表**：\`| 准则 | 位置 | 现象 | 建议 |\`，按严重程度排序；最后给一句总体判断（可交付 / 修复后复检 / 需要返工）。
`
}
