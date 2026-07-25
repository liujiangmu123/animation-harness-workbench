/**
 * 色彩脚本引擎:章节级调色弧线的纯函数层(零 IO、零副作用、全部确定性)。
 *
 * 分工边界:lib/color-system.ts 是「事后体检层」——从 visualPrompt 文本读出既成的颜色词;
 * 本模块是「事前意图层」——先把"颜色随情绪起伏被编曲"声明成全片弧线模板,再按镜头位置
 * 编译成渲染层可直接消费的 CSS filter。类型名刻意错开(本模块 ColorGradeSegment /
 * ShotColorGrade,color-system 已用 ColorArcEntry),两层互补不重叠。
 *
 * 理论底座:docs/research/2026-07-20-全片色彩脚本机制.md(下称「报告」)。
 * - 色相锁死纪律(报告 §6.3):风格身份住在色相里,情绪弧线住在饱和度/明度/色温里。
 *   promptKit(styleSuffix/paletteLine)一个字不动;滤镜只由 saturate/brightness/
 *   sepia+微量 hue-rotate 构成,任何段换算出的 |hue-rotate| 超 12° 即 error。
 * - 弧线形状(报告 §4.0,IJCAS 2023 八部动画逐幕 HSV 中位数):饱和度中点见峰(+10.9)、
 *   高潮前回撤(−8.8)、结局明度强释放(+6.7)——高潮拉的是明度对比而非饱和度。
 * - payoff 保留纪律(报告 §5.2):高潮前 payoff 色出场密度 <3%、全片只释放一次,
 *   释放窗应贴近高潮(能量曲线 R1 的 60-75% 高潮区)。
 *
 * 渲染层换算(全部确定性,零模型方差):
 * - saturate(1 + satDelta/100)、brightness(1 + lightDelta/100);
 * - 色温近似:暖移 sepia(|t|×0.6%) hue-rotate(−t×0.8°),冷移反向——满档 ±10 恰为报告
 *   「暖移 sepia(6%) hue-rotate(-8deg) 量级」,最大角 8° 低于 12° 安全上限;
 * - 三参数全零时输出空串(零成本恒等,与"无 colorScript 行为与现状一致"的降级语义同源)。
 */

// ---------------------------------------------------------------------------
// 类型
// ---------------------------------------------------------------------------

/** 弧线上的一段:位置区间 [fromPos, toPos)(末段含 1)共用同一组调色目标值 */
export interface ColorGradeSegment {
  /** 归一起点 ∈ [0,1],首段必须为 0;与上一段 toPos 严丝合缝 */
  fromPos: number
  /** 归一终点 ∈ [0,1],末段必须为 1 */
  toPos: number
  /** 饱和度偏移(百分点)∈ [-15,+15]:渲染层 saturate(1+Δ/100) */
  satDelta: number
  /** 明度偏移(百分点)∈ [-10,+10]:渲染层 brightness(1+Δ/100) */
  lightDelta: number
  /** 色温偏移 ∈ [-10,+10],正=暖移:sepia(|t|×0.6%) hue-rotate(−t×0.8°) 近似 */
  tempShift: number
  /** 一句话情绪/章节说明(工业原则 P3:先情绪节拍后参数) */
  note: string
}

export interface ColorArcTemplate {
  id: string
  name: string
  intent: string
  /** 对应哪类情绪弧线(自由文本,如「蓄势释放」) */
  emotionArcHint: string
  /** fromPos/toPos ∈ [0,1] 连续覆盖 0..1,不重叠不留缝 */
  segments: ColorGradeSegment[]
  /** payoff 色彩保留纪律(报告 §5.2):压制期密度上限与唯一释放窗 */
  payoff: { reserveAccent: boolean; maxDensityBeforePct: number; releaseWindow: [number, number] }
}

/** 单镜调色档:deltas 为插值后的实际值,cssFilter 可直接挂到场景容器 filter 上 */
export interface ShotColorGrade {
  satDelta: number
  lightDelta: number
  tempShift: number
  cssFilter: string
  segmentNote: string
}

export interface ColorScriptFinding {
  level: 'error' | 'warn'
  code: string
  message: string
}

// ---------------------------------------------------------------------------
// 数值域与换算常量(全部导出,便于测试与渲染层引用)
// ---------------------------------------------------------------------------

/** satDelta 允许域 ±15(百分点):滤镜安全域,更深的抽色(如 Up 式 −25)走提示词层执行 */
export const SAT_DELTA_LIMIT = 15
/** lightDelta 允许域 ±10(百分点):brightness 超出此域会破坏暗底风格的黑位 */
export const LIGHT_DELTA_LIMIT = 10
/** tempShift 允许域 ±10,正=暖移 */
export const TEMP_SHIFT_LIMIT = 10
/** 色温→sepia 强度:每档 0.6%,满档 ±10 → sepia(6%)(报告暖移 sepia(6%) 量级) */
export const TEMP_SEPIA_PCT_PER_UNIT = 0.6
/** 色温→hue-rotate:每档 0.8°,暖移为负角(满档 ±10 → ∓8°),绝不出现大角度旋转 */
export const TEMP_HUE_DEG_PER_UNIT = 0.8
/** 色相旋转安全上限(度):超过即破坏记忆色与肤色(报告 §6.3;远低于 trn-color-carry 的 30° 同族契约) */
export const HUE_ROTATE_SAFE_MAX_DEG = 12
/** CS-FLATLINE 最少镜头数:镜头太少时段间变化本就采样不出,不值得报(同 color-system ARC_FLATLINE_MIN_SHOTS 思路) */
export const FLATLINE_MIN_SHOTS = 4

/** 位置比较容差:段边界为手写小数,用绝对容差判连续/重叠/越界 */
const POS_EPS = 1e-6

const LEVEL_RANK: Record<ColorScriptFinding['level'], number> = { error: 0, warn: 1 }

// ---------------------------------------------------------------------------
// 8 条章节级色彩弧线模板(报告 §7 参数表,数值钳入本模块滤镜安全域)
// ---------------------------------------------------------------------------

/**
 * 模板取值纪律:
 * - 逐段数值取报告 §7 的 ΔS/ΔL 列;色温档 T(−3..+3)按 ×3 换算到 tempShift(±9 以内);
 * - 报告中超出滤镜安全域的值(T5 抽色 −25、T2 ΔL±15、T4 ΔL−18、T7 ΔS−22)钳到域边界,
 *   note 标注更深的档位由提示词附加行执行(报告 §6.3 方案 A 辅路);
 * - 相邻段三参数不得完全相同(CS-FLATLINE),payoff 释放窗全部落在 [0.5,1] 且宽度 ≤0.4。
 */
export const COLOR_ARC_TEMPLATES: ColorArcTemplate[] = [
  {
    id: 'arc-buildup-release',
    name: '蓄势释放',
    intent: '标准科普缺省:中点饱和峰、高潮前回撤、高潮明度释放、结局最亮收束(IJCAS 中位数形状)',
    emotionArcHint: '蓄势释放',
    segments: [
      { fromPos: 0, toPos: 0.1, satDelta: 0, lightDelta: 0, tempShift: 0, note: '开场钩子:基线起步,风格原貌零偏移' },
      { fromPos: 0.1, toPos: 0.35, satDelta: -4, lightDelta: -5, tempShift: -3, note: '设问蓄势:微沉微冷造缺口感' },
      { fromPos: 0.35, toPos: 0.5, satDelta: 10, lightDelta: 0, tempShift: 0, note: '讲解中点:饱和度峰放中段(IJCAS 幕一→中点 +10.9)' },
      { fromPos: 0.5, toPos: 0.65, satDelta: -8, lightDelta: -2, tempShift: -3, note: '高潮前回撤:为明度对比让路(IJCAS 中点→高潮 −8.8)' },
      { fromPos: 0.65, toPos: 0.85, satDelta: 12, lightDelta: 8, tempShift: 3, note: '高潮释放:payoff 色一次性回归,明度上行' },
      { fromPos: 0.85, toPos: 1, satDelta: -6, lightDelta: 6, tempShift: 3, note: '总结收束:全片最亮、低饱和(IJCAS 结局 +6.7)' },
    ],
    payoff: { reserveAccent: true, maxDensityBeforePct: 3, releaseWindow: [0.65, 0.85] },
  },
  {
    id: 'arc-mystery-reveal',
    name: '谜题揭晓',
    intent: '悬念开题/科学史侦探:暗场压谷蓄势,揭晓段三维度同时释放(绿野仙踪单色→全彩)',
    emotionArcHint: '谜题揭晓',
    segments: [
      { fromPos: 0, toPos: 0.15, satDelta: 0, lightDelta: -8, tempShift: -3, note: '谜面暗开场:看不全即悬念' },
      { fromPos: 0.15, toPos: 0.4, satDelta: -10, lightDelta: -10, tempShift: -6, note: '疑云加深:全片明度谷,payoff 全禁' },
      { fromPos: 0.4, toPos: 0.6, satDelta: -5, lightDelta: -6, tempShift: -3, note: '线索递进:逐段微升,黎明前最暗已过' },
      { fromPos: 0.6, toPos: 0.8, satDelta: 12, lightDelta: 10, tempShift: 6, note: '揭晓:三维度同时释放,全片唯一一次' },
      { fromPos: 0.8, toPos: 1, satDelta: 0, lightDelta: 5, tempShift: 3, note: '收束:回基线且比开场亮' },
    ],
    payoff: { reserveAccent: true, maxDensityBeforePct: 3, releaseWindow: [0.6, 0.8] },
  },
  {
    id: 'arc-alert-action',
    name: '警示行动',
    intent: '安全/健康/灾害:基线即安全,危机段明度谷+暖灼对比,行动段转赋能(TS3 焚化炉式)',
    emotionArcHint: '警示行动',
    segments: [
      { fromPos: 0, toPos: 0.15, satDelta: 0, lightDelta: 0, tempShift: 0, note: '正常态:基线即「安全」' },
      { fromPos: 0.15, toPos: 0.4, satDelta: -10, lightDelta: -9, tempShift: -6, note: '风险显形:去暖转沉(病态偏移由提示词层补足)' },
      { fromPos: 0.4, toPos: 0.65, satDelta: 8, lightDelta: -10, tempShift: 6, note: '危机峰值:明度谷+暖到烧灼的对比峰同章' },
      { fromPos: 0.65, toPos: 0.85, satDelta: 0, lightDelta: 8, tempShift: 3, note: '行动指引:从恐惧转赋能,回亮' },
      { fromPos: 0.85, toPos: 1, satDelta: -5, lightDelta: 5, tempShift: 3, note: '安全收束:回暖回亮,低饱和落地' },
    ],
    payoff: { reserveAccent: true, maxDensityBeforePct: 3, releaseWindow: [0.5, 0.65] },
  },
  {
    id: 'arc-wonder-awe',
    name: '敬畏沉思',
    intent: '天文/深时/尺度:变暗变冷离开日常,近黑底衬唯一暖亮点(Coco 灯点原则,亮点由提示词层携带)',
    emotionArcHint: '敬畏沉思',
    segments: [
      { fromPos: 0, toPos: 0.15, satDelta: 0, lightDelta: 5, tempShift: 3, note: '微观日常:从人的尺度出发,微暖' },
      { fromPos: 0.15, toPos: 0.4, satDelta: -5, lightDelta: -8, tempShift: -3, note: '尺度展开:变暗变冷=离开日常' },
      { fromPos: 0.4, toPos: 0.62, satDelta: -10, lightDelta: -10, tempShift: -6, note: '深空蓄势:全片明度谷,暗部靠发光元素密度而非底色提亮' },
      { fromPos: 0.62, toPos: 0.85, satDelta: 5, lightDelta: -8, tempShift: -6, note: '敬畏峰值:近黑底+唯一暖 payoff 亮点(亮点由提示词层给)' },
      { fromPos: 0.85, toPos: 1, satDelta: 0, lightDelta: 0, tempShift: 3, note: '回到地面:把观众放回人的尺度,一丝余温' },
    ],
    payoff: { reserveAccent: true, maxDensityBeforePct: 3, releaseWindow: [0.62, 0.85] },
  },
  {
    id: 'arc-empathy-heal',
    name: '共情治愈',
    intent: '心理健康/生命故事(Up 式):暖记忆基准→抽色不换色→色彩重逢,payoff 是「回来的颜色」',
    emotionArcHint: '共情治愈',
    segments: [
      { fromPos: 0, toPos: 0.18, satDelta: 10, lightDelta: 8, tempShift: 6, note: '美好常态:全片最暖最饱和的「记忆基准」' },
      { fromPos: 0.18, toPos: 0.42, satDelta: -15, lightDelta: -10, tempShift: -3, note: '失去低谷:抽色不换色相(更深抽色超滤镜安全域,走提示词层)' },
      { fromPos: 0.42, toPos: 0.62, satDelta: -12, lightDelta: -3, tempShift: 0, note: '缓慢回归:色彩一点点还给主角' },
      { fromPos: 0.62, toPos: 0.85, satDelta: 12, lightDelta: 10, tempShift: 6, note: '色彩重逢:payoff=开场主题色全量回归' },
      { fromPos: 0.85, toPos: 1, satDelta: 4, lightDelta: 5, tempShift: 3, note: '温暖余韵:比开场低半档——成熟的暖' },
    ],
    payoff: { reserveAccent: true, maxDensityBeforePct: 3, releaseWindow: [0.62, 0.85] },
  },
  {
    id: 'arc-misconception-flip',
    name: '误解翻转',
    intent: 'misconception 题材:误解世界微冷失衡,真相段骤然回正=翻转的视觉标点',
    emotionArcHint: '误解翻转',
    segments: [
      { fromPos: 0, toPos: 0.2, satDelta: -8, lightDelta: 0, tempShift: -3, note: '误解呈现:微冷失衡,「哪里不对劲」' },
      { fromPos: 0.2, toPos: 0.45, satDelta: 5, lightDelta: -8, tempShift: -3, note: '反例冲击:对比加大,误解开始崩' },
      { fromPos: 0.45, toPos: 0.6, satDelta: 0, lightDelta: 0, tempShift: 0, note: '真相机制:骤然回正=翻转的视觉标点(接缝宜 chapter/contrast)' },
      { fromPos: 0.6, toPos: 0.8, satDelta: 8, lightDelta: 8, tempShift: 3, note: '正解强化:正解占据主导视觉权重' },
      { fromPos: 0.8, toPos: 1, satDelta: 0, lightDelta: 4, tempShift: 0, note: '总结:停在干净的基线' },
    ],
    payoff: { reserveAccent: true, maxDensityBeforePct: 3, releaseWindow: [0.6, 0.8] },
  },
  {
    id: 'arc-chronicle',
    name: '时间编年',
    intent: '历史/考古/演化:远古褪色暖起步,每前进一个时代收一档做旧,当代=基线,未来更亮微冷',
    emotionArcHint: '时间演化',
    segments: [
      { fromPos: 0, toPos: 0.2, satDelta: -15, lightDelta: 4, tempShift: 6, note: '远古起点:褪色暖=最远的过去(更深做旧走提示词层 grain)' },
      { fromPos: 0.2, toPos: 0.4, satDelta: -11, lightDelta: 2, tempShift: 3, note: '发展期:做旧档位逐段回收' },
      { fromPos: 0.4, toPos: 0.6, satDelta: -6, lightDelta: 0, tempShift: 0, note: '近代:接近基线' },
      { fromPos: 0.6, toPos: 0.8, satDelta: 0, lightDelta: 0, tempShift: 0, note: '当代:基线=现在,核心论点落点' },
      { fromPos: 0.8, toPos: 1, satDelta: 5, lightDelta: 8, tempShift: -3, note: '未来展望:更亮微冷' },
    ],
    payoff: { reserveAccent: true, maxDensityBeforePct: 3, releaseWindow: [0.6, 0.8] },
  },
  {
    id: 'arc-dual-world',
    name: '双世界平行',
    intent: '现实案例↔抽象原理世界(Inside Out 式):低饱和现实与高饱和原理交替,高潮放在原理世界',
    emotionArcHint: '双世界平行',
    segments: [
      { fromPos: 0, toPos: 0.15, satDelta: -5, lightDelta: 0, tempShift: 0, note: 'A 现实世界:自然、低对比、材质感' },
      { fromPos: 0.15, toPos: 0.35, satDelta: 15, lightDelta: 5, tempShift: 0, note: 'B 原理世界:高饱和、自发光元素、图形化' },
      { fromPos: 0.35, toPos: 0.5, satDelta: -5, lightDelta: 0, tempShift: 0, note: '回 A:案例推进,切换接缝必须 chapter/contrast' },
      { fromPos: 0.5, toPos: 0.65, satDelta: 15, lightDelta: 5, tempShift: 0, note: '回 B:原理深化' },
      { fromPos: 0.65, toPos: 0.85, satDelta: 15, lightDelta: 8, tempShift: 3, note: 'B 高潮:峰值放在原理世界,微暖增亮' },
      { fromPos: 0.85, toPos: 1, satDelta: -5, lightDelta: 3, tempShift: 0, note: '回 A 收束:现实世界带走结论,比开场亮一点' },
    ],
    payoff: { reserveAccent: false, maxDensityBeforePct: 100, releaseWindow: [0.65, 0.85] },
  },
]

// ---------------------------------------------------------------------------
// 工具
// ---------------------------------------------------------------------------

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}

/** 两位小数,−0 归一为 0(保证 cssFilter 的恒等判断与字符串输出稳定) */
function round2(value: number): number {
  const rounded = Math.round(value * 100) / 100
  return rounded === 0 ? 0 : rounded
}

/** 滤镜数值:四位小数去浮点噪声后 String(),不带多余尾零 */
function fmtNum(value: number): string {
  const rounded = Math.round(value * 10000) / 10000
  return String(rounded === 0 ? 0 : rounded)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/** 按 fromPos 升序的副本:采样与相邻性判断都以位置序为准,不信任声明顺序 */
function sortedSegments(template: Pick<ColorArcTemplate, 'segments'>): ColorGradeSegment[] {
  return [...template.segments].sort((a, b) => a.fromPos - b.fromPos)
}

/** 位置所在段:fromPos 含、toPos 不含,末段含 1;越界回退端段(保持全函数) */
function segmentAt(sorted: ColorGradeSegment[], pos: number): ColorGradeSegment {
  const fallback = sorted[sorted.length - 1]
  return sorted.find((seg) => pos < seg.toPos) ?? fallback
}

// ---------------------------------------------------------------------------
// 单镜调色档
// ---------------------------------------------------------------------------

/**
 * 把三参数编译成 CSS filter。色相锁死纪律:只允许 saturate/brightness/sepia+微量
 * hue-rotate;暖移 = sepia + 负角 hue-rotate,冷移反向;三参数全零输出空串(零成本恒等)。
 */
function buildCssFilter(satDelta: number, lightDelta: number, tempShift: number): string {
  const parts: string[] = []
  if (satDelta !== 0) parts.push(`saturate(${fmtNum(1 + satDelta / 100)})`)
  if (lightDelta !== 0) parts.push(`brightness(${fmtNum(1 + lightDelta / 100)})`)
  if (tempShift !== 0) {
    parts.push(`sepia(${fmtNum(Math.abs(tempShift) * TEMP_SEPIA_PCT_PER_UNIT)}%)`)
    parts.push(`hue-rotate(${fmtNum(-tempShift * TEMP_HUE_DEG_PER_UNIT)}deg)`)
  }
  return parts.join(' ')
}

/**
 * 单镜调色档。归一位置 = shotIndex/(shotCount−1),shotCount≤1 时取 0.5(全片唯一镜落弧线中心)。
 *
 * 段内取值方案(规格给出「插值到段中值」与「段内渐变」二选一,此处选前者):
 * 把每段声明值当作立在段中点的控制点——位置恰在段中点时精确取声明值,相邻段中点之间线性
 * 过渡,首段中点之前/末段中点之后取平值。好处:跨章边界无硬跳(报告 §8 机制二「接缝插值」
 * 的静态版),且段中点/端点数值可被测试精确断言。segmentNote 始终取位置所在段(不随插值混合)。
 */
export function computeShotGrade(template: ColorArcTemplate, shotIndex: number, shotCount: number): ShotColorGrade {
  const sorted = sortedSegments(template)
  if (sorted.length === 0) {
    return { satDelta: 0, lightDelta: 0, tempShift: 0, cssFilter: '', segmentNote: '' }
  }
  const pos = shotCount <= 1 ? 0.5 : clamp01(shotIndex / (shotCount - 1))

  const mids = sorted.map((seg) => (seg.fromPos + seg.toPos) / 2)
  const first = sorted[0]
  const last = sorted[sorted.length - 1]
  let satDelta = first.satDelta
  let lightDelta = first.lightDelta
  let tempShift = first.tempShift
  if (pos >= mids[mids.length - 1]) {
    satDelta = last.satDelta
    lightDelta = last.lightDelta
    tempShift = last.tempShift
  } else if (pos > mids[0]) {
    for (let i = 0; i < sorted.length - 1; i += 1) {
      const midA = mids[i]
      const midB = mids[i + 1]
      if (pos < midA || pos > midB) continue
      const t = midB > midA ? (pos - midA) / (midB - midA) : 0
      satDelta = lerp(sorted[i].satDelta, sorted[i + 1].satDelta, t)
      lightDelta = lerp(sorted[i].lightDelta, sorted[i + 1].lightDelta, t)
      tempShift = lerp(sorted[i].tempShift, sorted[i + 1].tempShift, t)
      break
    }
  }

  const sat = round2(satDelta)
  const light = round2(lightDelta)
  const temp = round2(tempShift)
  return {
    satDelta: sat,
    lightDelta: light,
    tempShift: temp,
    cssFilter: buildCssFilter(sat, light, temp),
    segmentNote: segmentAt(sorted, pos).note,
  }
}

/** 全片逐镜调色档:顺序与镜头顺序一致;shotCount ≤ 0 返回空数组 */
export function computeProjectGrades(template: ColorArcTemplate, shotCount: number): ShotColorGrade[] {
  if (shotCount <= 0) return []
  return Array.from({ length: shotCount }, (_, index) => computeShotGrade(template, index, shotCount))
}

// ---------------------------------------------------------------------------
// 体检(五规则,全部确定性)
// ---------------------------------------------------------------------------

/**
 * 色彩脚本体检:
 * - CS-SEGMENT-GAP(error):segments 未连续覆盖 0..1(留缝/重叠/空段/端点越界);
 * - CS-DELTA-RANGE(error):任何段三参数越出允许域(±15/±10/±10);
 * - CS-HUE-SAFE(error):任何段换算出的 |hue-rotate| 超 12°(色相锁死红线,独立于域检查的兜底);
 * - CS-FLATLINE(warn):位置相邻两段三参数完全相同——色彩弧线失去叙事拍点(Lasseter:
 *   情绪越浓颜色越浓烈);shotCount < FLATLINE_MIN_SHOTS 时采样不出段间变化,不报;
 * - CS-PAYOFF-WINDOW(warn):releaseWindow 不在 [0.5,1] 内、宽度 >0.4 或起止反向——
 *   payoff 全片只释放一次且宜贴近高潮区(报告 §5.2)。
 * 发现按 error → warn 排序,同级保持发现顺序。
 */
export function lintColorScript(template: ColorArcTemplate, shotCount: number): ColorScriptFinding[] {
  const findings: ColorScriptFinding[] = []
  const push = (level: ColorScriptFinding['level'], code: string, message: string) => {
    findings.push({ level, code, message })
  }

  // —— CS-SEGMENT-GAP:连续覆盖 0..1 ——
  const sorted = sortedSegments(template)
  if (sorted.length === 0) {
    push('error', 'CS-SEGMENT-GAP', 'segments 为空——色彩弧线必须连续覆盖 0..1')
  } else {
    if (Math.abs(sorted[0].fromPos) > POS_EPS) {
      push('error', 'CS-SEGMENT-GAP', `首段 fromPos=${fmtNum(sorted[0].fromPos)} 未从 0 开始——开场镜头落在弧线之外`)
    }
    const tail = sorted[sorted.length - 1]
    if (Math.abs(tail.toPos - 1) > POS_EPS) {
      push('error', 'CS-SEGMENT-GAP', `末段 toPos=${fmtNum(tail.toPos)} 未覆盖到 1——结尾镜头落在弧线之外`)
    }
    sorted.forEach((seg, index) => {
      if (seg.toPos - seg.fromPos <= POS_EPS) {
        push(
          'error',
          'CS-SEGMENT-GAP',
          `第 ${index + 1} 段(按位置序)区间为空或反向:[${fmtNum(seg.fromPos)}, ${fmtNum(seg.toPos)}]`,
        )
      }
    })
    for (let i = 1; i < sorted.length; i += 1) {
      const gap = sorted[i].fromPos - sorted[i - 1].toPos
      if (gap > POS_EPS) {
        push(
          'error',
          'CS-SEGMENT-GAP',
          `第 ${i} 段与第 ${i + 1} 段之间留缝(${fmtNum(sorted[i - 1].toPos)} → ${fmtNum(sorted[i].fromPos)})——缝内镜头无档可落`,
        )
      } else if (gap < -POS_EPS) {
        push(
          'error',
          'CS-SEGMENT-GAP',
          `第 ${i} 段与第 ${i + 1} 段重叠(${fmtNum(sorted[i - 1].toPos)} > ${fmtNum(sorted[i].fromPos)})——同一位置出现两套档位`,
        )
      }
    }
  }

  // —— CS-DELTA-RANGE:三参数允许域 ——
  template.segments.forEach((seg, index) => {
    const over: string[] = []
    if (Math.abs(seg.satDelta) > SAT_DELTA_LIMIT) over.push(`satDelta=${fmtNum(seg.satDelta)} 超出 ±${SAT_DELTA_LIMIT}`)
    if (Math.abs(seg.lightDelta) > LIGHT_DELTA_LIMIT) over.push(`lightDelta=${fmtNum(seg.lightDelta)} 超出 ±${LIGHT_DELTA_LIMIT}`)
    if (Math.abs(seg.tempShift) > TEMP_SHIFT_LIMIT) over.push(`tempShift=${fmtNum(seg.tempShift)} 超出 ±${TEMP_SHIFT_LIMIT}`)
    if (over.length > 0) {
      push('error', 'CS-DELTA-RANGE', `第 ${index + 1} 段越域:${over.join('、')}——滤镜安全域之外会破坏风格身份,更深档位应走提示词层`)
    }
  })

  // —— CS-HUE-SAFE:色相锁死红线(独立换算兜底,不依赖 CS-DELTA-RANGE) ——
  template.segments.forEach((seg, index) => {
    const hueDeg = Math.abs(seg.tempShift * TEMP_HUE_DEG_PER_UNIT)
    if (hueDeg > HUE_ROTATE_SAFE_MAX_DEG) {
      push(
        'error',
        'CS-HUE-SAFE',
        `第 ${index + 1} 段 tempShift=${fmtNum(seg.tempShift)} 换算 hue-rotate ${fmtNum(hueDeg)}°,超过安全上限 ${HUE_ROTATE_SAFE_MAX_DEG}°——大角度色相旋转破坏记忆色与肤色(色相锁死纪律)`,
      )
    }
  })

  // —— CS-FLATLINE:位置相邻两段三参数零变化(镜头数不足以采样出变化时不报) ——
  if (shotCount >= FLATLINE_MIN_SHOTS) {
    for (let i = 1; i < sorted.length; i += 1) {
      const prev = sorted[i - 1]
      const curr = sorted[i]
      const flat =
        prev.satDelta === curr.satDelta && prev.lightDelta === curr.lightDelta && prev.tempShift === curr.tempShift
      if (flat) {
        push(
          'warn',
          'CS-FLATLINE',
          `位置相邻两段 [${fmtNum(prev.fromPos)}, ${fmtNum(prev.toPos)}) 与 [${fmtNum(curr.fromPos)}, ${fmtNum(curr.toPos)}) 三参数完全相同(ΔS=${fmtNum(curr.satDelta)}/ΔL=${fmtNum(curr.lightDelta)}/T=${fmtNum(curr.tempShift)})——弧线走平失去叙事拍点;若两章情绪确实相同请合并段`,
        )
      }
    }
  }

  // —— CS-PAYOFF-WINDOW:释放窗位置与宽度 ——
  const [releaseFrom, releaseTo] = template.payoff.releaseWindow
  const windowBad =
    releaseFrom > releaseTo + POS_EPS ||
    releaseFrom < 0.5 - POS_EPS ||
    releaseTo > 1 + POS_EPS ||
    releaseTo - releaseFrom > 0.4 + POS_EPS
  if (windowBad) {
    push(
      'warn',
      'CS-PAYOFF-WINDOW',
      `releaseWindow [${fmtNum(releaseFrom)}, ${fmtNum(releaseTo)}] 不合纪律:释放窗应落在 [0.5, 1] 内且宽度 ≤0.4——payoff 色全片只释放一次,且宜贴近高潮区(报告 §5.2)`,
    )
  }

  findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level])
  return findings
}
