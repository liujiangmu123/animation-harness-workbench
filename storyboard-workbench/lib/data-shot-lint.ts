import type { Project, Shot } from '@/lib/contracts'
import { compareStagingFindings, type StagingFinding } from '@/lib/staging-lint'

/**
 * 数据镜头体检（Data Shot Lint）：把动画统计图表的感知科学变成可静态检查的规则。
 * 依据：docs/research/2026-07-20-动画统计图表感知调研.md §3/§3.1（DS1-DS8）——
 * 括注的 A/B 编号与 R 规则均指向该报告的证据清单与设计规则。
 * 与构图体检（lib/staging-lint.ts）同形态的纯函数，Finding 结构复用 StagingFinding，
 * 在「构图·提示词·数据镜头体检」对话框里作为第三个规则源统一分组排序。
 *
 * 「数据镜头」判定启发式：visualPrompt/scriptText 命中图表词表（DATA_SHOT_KEYWORDS），
 * 或 motion 任一槽位命中 dat- 前缀预设；双轴/3D 饼图等否决词本身就是图表语义，同样计入。
 */

export type DataShotFinding = StagingFinding & {
  /** DS1 专用：按公式算出的建议时长（秒）。本体检不改时长（那是节奏体检的职责），只在 detail 写明建议值 */
  suggestedDurationSec?: number
}

export type DataShotStats = {
  /** 判定为数据镜头的镜头数 */
  dataShotCount: number
  /** 达标率：无 error/warn 发现的数据镜头占比（info 不扣分）；无数据镜头时记 1 */
  passRatio: number
}

export type DataShotReport = { findings: DataShotFinding[]; stats: DataShotStats }

// ── DS1 时长预算公式（A24 串行比较每秒 2-3 次 + A28/A29 静读折算 + R16 尾帧静置）──
export const DATA_SETUP_SEC = 0.8
export const DATA_PER_NUMBER_SEC = 0.5
export const DATA_READOUT_SEC = 1.5
/** durationSec 低于建议时长的 70% 才报 error（预算是设计规则草案，留弹性） */
export const DATA_BUDGET_RATIO = 0.7

/** 台词中的数字 token（数据点数下限）：连续数字（可带小数与百分号）计一个 */
export const NUMBER_TOKEN_RE = /\d+(?:\.\d+)?%?/g

/**
 * 图表关键词表（判定数据镜头用，命中 visualPrompt 或 scriptText 任意其一即算）。
 * 中文按子串匹配，ASCII 词按词边界匹配（避免 pie 命中 piece）。
 */
export const DATA_SHOT_KEYWORDS: readonly string[] = [
  '柱状', '柱形', '条形图', '堆叠柱', '折线', '曲线', '饼图', '环形图', '扇形图',
  '散点', '直方图', '热力图', '面积图', '雷达图', '漏斗图', '仪表盘', '排行榜',
  '图表', '数据', '坐标轴', '趋势线', '误差棒', '误差带', '小倍数', '象形图',
  'chart', 'graph', 'plot', 'pie', 'axis', 'histogram', 'scatter', 'data', 'slopegraph',
]

/** DS2 双轴否决（R10：A9 混乱且垫底 / A10 误导图最高频手法 / B1 OR≈6.3） */
export const DUAL_AXIS_RE = /双\s*[yY]?\s*轴|左轴.*右轴|dual[-\s]?axis/i

/** DS3 截断语义词（命中且无声明词时 warn；A13/A14） */
export const TRUNCATION_WORDS: readonly string[] = ['截断', '非零起点', '放大区间', 'truncated', 'truncation']
/** DS3 截断声明词（有声明即豁免 warn） */
export const TRUNCATION_DECLARED_WORDS: readonly string[] = [
  '标注起点', '起点值标注', '起点标注', '断轴符号', '声明起点', 'axis break',
]
/** DS3 柱形语义词（长度编码，零基线是感知契约，R11） */
export const BAR_CHART_WORDS: readonly string[] = ['柱状', '柱形', '条形图', '堆叠柱', 'bar']
/** DS3「从 X 开始/起」非零起点（数字后只允许紧跟百分号，避免误伤「从 12 点起扫」的钟面语义） */
export const NONZERO_START_RE = /[从自]\s*(\d+(?:\.\d+)?)\s*[%％]?\s*(?:开始|起)/

/** DS5 结论词（最后揭示类镜头的启发式；R16 尾帧带走结论） */
export const CONCLUSION_WORDS: readonly string[] = [
  '结论', '总之', '所以', '因此', '最终', '答案', '结果', '也就是说', '意味着', '证明',
]

/** DS6 比较任务词（R5：动画属于讲述，比较属于静态；A16/A23） */
export const COMPARISON_WORDS: readonly string[] = [
  '比较', '对比', '谁更', '差多少', '相比', '哪个更', '多多少', '少多少',
]

/** DS7 3D 饼图/立体图表否决（A6 体积编码层级垫底、B1 OR≈4.2） */
export const PIE_3D_RE = /3d\s*饼|立体饼|立体柱|3d[-\s]?pie|exploded[-\s]?pie/i

const ASCII_ONLY_RE = /^[\x20-\x7e]+$/

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const MATCHER_CACHE = new Map<string, (lowerText: string) => boolean>()

function matcherFor(word: string): (lowerText: string) => boolean {
  const cached = MATCHER_CACHE.get(word)
  if (cached) return cached
  const lower = word.toLowerCase()
  let matcher: (lowerText: string) => boolean
  if (ASCII_ONLY_RE.test(lower)) {
    const re = new RegExp(`(?<![a-z0-9])${escapeRegExp(lower)}(?![a-z0-9])`)
    matcher = (text) => re.test(text)
  } else {
    matcher = (text) => text.includes(lower)
  }
  MATCHER_CACHE.set(word, matcher)
  return matcher
}

function hitsAny(text: string, words: readonly string[]): boolean {
  const lower = text.toLowerCase()
  return words.some((word) => matcherFor(word)(lower))
}

function firstHit(text: string, words: readonly string[]): string | undefined {
  const lower = text.toLowerCase()
  return words.find((word) => matcherFor(word)(lower))
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

function round2(value: number): number {
  return Math.round(value * 100) / 100
}

/** 台词数字 token 计数（数据点数下限） */
export function countNumberTokens(scriptText: string): number {
  return scriptText.match(NUMBER_TOKEN_RE)?.length ?? 0
}

/** DS1 建议时长公式：铺陈 0.8s + 台词数字个数 × 0.5s + 静读 1.5s */
export function suggestedDataShotDurationSec(scriptText: string): number {
  return round1(DATA_SETUP_SEC + countNumberTokens(scriptText) * DATA_PER_NUMBER_SEC + DATA_READOUT_SEC)
}

/** 宽容读取 motion 各槽位里命中 dat- 前缀的预设 id（结构异常时视为无） */
export function datPresetIdsOf(shot: Shot): string[] {
  const motion: unknown = shot.motion
  if (typeof motion !== 'object' || motion === null) return []
  const slots = ['entrance', 'emphasis', 'exit', 'transitionOut', 'camera'] as const
  const ids: string[] = []
  for (const slot of slots) {
    const value = (motion as Record<string, unknown>)[slot]
    if (typeof value === 'string' && value.startsWith('dat-')) ids.push(value)
  }
  return ids
}

/** 宽容读取 science.sources 数量（缺失或结构异常一律记 0） */
function sourceCountOf(shot: Shot): number {
  const science: unknown = shot.science
  if (typeof science !== 'object' || science === null) return 0
  const sources = (science as { sources?: unknown }).sources
  return Array.isArray(sources) ? sources.length : 0
}

/** 数据镜头判定：词表命中 visualPrompt/scriptText，或 motion 命中 dat- 预设，或命中双轴/3D 否决词 */
export function isDataShot(shot: Shot): boolean {
  const text = `${shot.visualPrompt}\n${shot.scriptText}`
  return (
    hitsAny(text, DATA_SHOT_KEYWORDS) ||
    datPresetIdsOf(shot).length > 0 ||
    DUAL_AXIS_RE.test(shot.visualPrompt) ||
    PIE_3D_RE.test(shot.visualPrompt)
  )
}

export function lintDataShots(project: Project): DataShotReport {
  const findings: DataShotFinding[] = []
  let dataShotCount = 0
  let passCount = 0

  project.shots.forEach((shot, index) => {
    if (!isDataShot(shot)) return
    dataShotCount += 1
    const sequence = index + 1
    const before = findings.length
    const datIds = datPresetIdsOf(shot)
    const numberCount = countNumberTokens(shot.scriptText)
    const suggested = suggestedDataShotDurationSec(shot.scriptText)

    // DS1 时长预算（error）：读图是串行比较（A24 每秒 2-3 次），预算不足=信息在被加工前就消失
    if (shot.durationSec < suggested * DATA_BUDGET_RATIO) {
      findings.push({
        id: `ds1-duration-budget-${sequence}`,
        level: 'error',
        shotSequence: sequence,
        title: 'DS1 数据镜头时长不足',
        detail: `台词含 ${numberCount} 个数字，建议时长 ≈ 铺陈 ${DATA_SETUP_SEC}s + ${numberCount}×${DATA_PER_NUMBER_SEC}s + 静读 ${DATA_READOUT_SEC}s = ${suggested}s，当前 ${shot.durationSec}s 不足建议值的 70%。观众读图是串行比较、每秒只完成 2-3 次（A24），要么砍数据点，要么加时长。本体检不改时长，调整请走节奏体检。`,
        suggestedDurationSec: suggested,
      })
    }

    // DS2 禁双轴（error）：误导图表最高频手法（A10 占 5.4%、B1 OR≈6.3）
    if (DUAL_AXIS_RE.test(shot.visualPrompt)) {
      findings.push({
        id: `ds2-dual-axis-${sequence}`,
        level: 'error',
        shotSequence: sequence,
        title: 'DS2 双轴图禁用',
        detail: '提示词含双轴语义。两根可独立缩放的轴等于把任意两条线摆成任意关系（A9 混乱且准确率垫底、A10 误导图最高频手法、B1 误答比值比 OR≈6.3）。替代方案按优先级：索引化（同基期=100）→ 上下分列双图 → 连接散点/斜率连线（dat-slope-connect）。',
      })
    }

    // DS3 截断需声明（warn）+ 柱形非零起点（error，A13：83.5% 被试中招且教学不可消除）
    const hasTruncationWord = hitsAny(shot.visualPrompt, TRUNCATION_WORDS)
    const hasDeclaration = hitsAny(shot.visualPrompt, TRUNCATION_DECLARED_WORDS)
    if (hasTruncationWord && !hasDeclaration) {
      findings.push({
        id: `ds3-truncation-undeclared-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: 'DS3 轴截断未声明',
        detail: '提示词含「截断/非零起点/放大区间」类语义却没有起点声明。截断效应稳健存在（A13：d=0.48-1.26）且断轴标记也不能消除夸大（A14）——轴范围是修辞选择，必须画面标注起点值并声明（补「标注起点」「断轴符号」等描述）。',
      })
    }
    const nonZeroStart = NONZERO_START_RE.exec(shot.visualPrompt)
    if (hitsAny(shot.visualPrompt, BAR_CHART_WORDS) && nonZeroStart && Number(nonZeroStart[1]) !== 0) {
      findings.push({
        id: `ds3-bar-truncated-${sequence}`,
        level: 'error',
        shotSequence: sequence,
        title: 'DS3 柱形图非零起点',
        detail: `柱形是长度编码，零基线是感知契约，截断即造假（R11/A15）；截断柱形 83.5% 观众中招且事先教学不可消除（A13）。「从 ${nonZeroStart[1]} 开始」请改为从零生长，或换折线/散点（位置编码可不从零，但须标注起点值与量程）。`,
      })
    }

    // DS4 同窗多变化（warn）：一帧一变化（R6/A25 并发瞬态互相淹没）
    if (datIds.length >= 2) {
      findings.push({
        id: `ds4-multi-change-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: 'DS4 同窗多变化',
        detail: `该镜配置了 ${datIds.length} 个数据动画预设（${datIds.join('、')}）。变化盲视实验（A25/A26）：并发瞬态互相淹没，同一时刻只允许一处语义变化——「一帧一变化」（R6）。请错开 ≥300ms、留一个主表演，或拆成多个镜头。`,
      })
    }

    // DS5 尾帧静置缺失（info）：最后揭示类镜头须留 ≥1.5s 静帧（A30/R16）
    if (shot.durationSec < suggested && hitsAny(shot.scriptText, CONCLUSION_WORDS)) {
      findings.push({
        id: `ds5-end-hold-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: 'DS5 尾帧静置不足',
        detail: `台词含结论词而时长（${shot.durationSec}s）低于建议值（${suggested}s）。数据镜头最后一拍应是「全数据 + 结论标注」的静帧，静置 ≥${DATA_READOUT_SEC}s 再切走（A30：尾帧承载 take-home 并停顿；R16）。`,
      })
    }

    // DS6 比较任务须静态（warn）：动画属于讲述，比较属于静态（R5/A16/A23）
    const comparisonWord = firstHit(shot.scriptText, COMPARISON_WORDS)
    if (comparisonWord !== undefined && datIds.length > 0) {
      findings.push({
        id: `ds6-compare-needs-static-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: 'DS6 比较任务配了动画',
        detail: `台词命中比较语义（「${comparisonWord}」）且该镜配有数据动画。比较任务下动画更慢更不准（A16：分析语境比小倍数慢 82% 且错误更多；A23 复现）——被比较的序列应同时静止在屏（小倍数/并列条，见 dat-multiples-cascade），动画只留给讲述段。`,
      })
    }

    // DS7 3D 饼图兜底（error）：体积编码在感知层级垫底（A6 第 5 级、B1 OR≈4.2）
    if (PIE_3D_RE.test(shot.visualPrompt)) {
      findings.push({
        id: `ds7-pie-3d-${sequence}`,
        level: 'error',
        shotSequence: sequence,
        title: 'DS7 3D 饼图/立体图表禁用',
        detail: '提示词含 3D 饼图/立体图表语义。体积与曲率在图形感知层级垫底（A6 第 5 级），3D 饼图误答比值比 OR≈4.2（B1），透视还会额外扭曲近远扇区。请改平面环图/饼图（≤5 块、12 点起顺时针降序），需要精确比较时换条形图。',
      })
    }

    // DS8 无来源（warn）：无来源数据是全域否决项（§4 通用否决项）
    if (sourceCountOf(shot) === 0) {
      findings.push({
        id: `ds8-no-source-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: 'DS8 数据无来源',
        detail: '数据镜头未登记任何数据来源（science.sources 为空）。无来源数据是图表纪律的全域否决项——请在科普字段补上来源（机构/论文/年份），并考虑画面常驻来源行。',
      })
    }

    const failed = findings.slice(before).some((finding) => finding.level === 'error' || finding.level === 'warn')
    if (!failed) passCount += 1
  })

  findings.sort(compareStagingFindings)

  return {
    findings,
    stats: {
      dataShotCount,
      passRatio: dataShotCount > 0 ? round2(passCount / dataShotCount) : 1,
    },
  }
}
