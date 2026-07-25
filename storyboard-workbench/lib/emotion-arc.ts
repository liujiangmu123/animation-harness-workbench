/**
 * 情绪弧线引擎（纯函数零 IO）：把「效价 valence × 唤醒 arousal」双轴状态变成驱动全管线的镜头级机读建议。
 *
 * 理论底座：docs/research/2026-07-20-情绪弧线工程.md（下称「报告」）。
 * 分工：lib/energy-curve.ts 管 A 轴（唤醒，快慢强弱）的全片形状体检；本文件管 V 轴（效价，好恶悲喜）
 * 与双轴协同——同为高能，欢快弹跳（mood-joy-playful）与警报急停（mood-alert-hazard）在能量曲线上等高，
 * 情绪上却一个 +2 一个 −2（报告 §0.1）。效价轴补上这只眼睛，并把每镜双轴状态翻译成
 * 动画能量档 / mood- 情绪风格 / 声音档位 / 色彩方向四路建议。
 *
 * 刻度约定：
 * - valence ∈ [−2, +2]：报告工程刻度（报告 §2 局限 (c)）。
 * - arousal ∈ [1, 5]：报告能量档 E1→1 / E2→2 / E3→3 / E4→4，报告标注「全片峰」的段取 5；
 *   与运动库三档词汇（MotionEnergySchema：calm/medium/high）的换算见 emotionToEnergy——
 *   calm≈E1-E2（energy-curve EXPLICIT_ENERGY_SCORE 刻度 25-40 分）、medium≈E3（55）、high≈E4（75）。
 * - ShotEmotionState 为本模块自有类型，不进 contracts schema、不修改任何既有契约。
 *
 * 全部函数为确定性纯函数：无 IO、无时钟、无随机。
 */

// ---------------------------------------------------------------------------
// 类型
// ---------------------------------------------------------------------------

/** 弧线模板的一个连续段：fromPos 含、toPos 不含（末段含 1）；(valence, arousal) 为段中心目标值 */
export interface EmotionSegment {
  fromPos: number
  toPos: number
  valence: number
  arousal: number
  label: string
  dangerNote: string
}

export interface EmotionArcTemplate {
  id: string
  name: string
  shape: string
  suitedFor: string
  durationBand: string
  /** 覆盖 0..1 连续不重叠 */
  segments: EmotionSegment[]
}

/** 镜头级双轴状态 + 四路机读建议（energy=动画能量档 / moodStyleId=情绪风格 / soundStage+soundValence=声音 / colorDirection=色彩） */
export interface ShotEmotionState {
  valence: number
  arousal: number
  label: string
  energy: 'calm' | 'medium' | 'high'
  moodStyleId: string
  /** 声音推力档：S0 静默/极稀薄（A≈1）→ S1 稀薄铺底 → S2 铺底推进 → S3 build 渐强 → S4 峰值落锤（A≈5） */
  soundStage: 'S0' | 'S1' | 'S2' | 'S3' | 'S4'
  /** 调式方向：换效价动调式（报告 §3.3 BGM 双轴口径）——bright≈大调、dark≈小调、neutral≈和声悬置 */
  soundValence: 'bright' | 'neutral' | 'dark'
  /**
   * 相对上一镜的色彩方向：ΔV 动色温（warm-up/cool-down），效价平走时 ΔA 动饱和度（saturate/desaturate）。
   * 依据 Suk & Irtel 结构方程结论：valence 主要由明度/色温解释、arousal 主要由色度解释
   * （报告 §3.1 与 emotion-palette 文件头引证）。首镜恒为 hold。
   */
  colorDirection: 'warm-up' | 'cool-down' | 'desaturate' | 'saturate' | 'hold'
}

export interface EmotionCurveFinding {
  level: 'error' | 'warn'
  code: string
  message: string
  /** states 数组下标（0 起）；全片级发现不带 */
  shotIndexes?: number[]
}

// ---------------------------------------------------------------------------
// 八条弧线模板（报告 §5，逐段 V/A 取报告数值；A 档换算 E1→1 … E4→4、全片峰→5）
// ---------------------------------------------------------------------------

export const EMOTION_ARC_TEMPLATES: EmotionArcTemplate[] = [
  {
    // 模板 A：Man in a hole = 票房最高形状（Reagan/Del Vecchio）+ Muller 误区先行。
    // 逐段刻度：自信 +1/2 → 惊讶坍塌 −1/4 → 困惑 −1.5/3 → 重建 0/3 → 顿悟 +1.5/4 → 释然 +1/2。
    id: 'man-in-hole',
    name: 'A 入洞出洞·误解坍塌',
    shape: 'fall-rise',
    suitedFor: '辟谣/误解纠正、健康营养、生活常识',
    durationBand: '30-120s',
    segments: [
      { fromPos: 0, toPos: 0.12, valence: 1, arousal: 2, label: '自信开场', dangerNote: '稻草人误区——观众不真持有的误解就没有坍塌可言' },
      { fromPos: 0.12, toPos: 0.22, valence: -1, arousal: 4, label: '惊讶坍塌', dangerNote: '坍塌不够狠=无感、过狠=焦虑；必须踩在观众刚点头的瞬间（2-5s 划走窗口）' },
      { fromPos: 0.22, toPos: 0.35, valence: -1.5, arousal: 3, label: '困惑谷底', dangerNote: '谷底超 15-20s 无进展信号，困惑转挫败（30% 流失位）' },
      { fromPos: 0.35, toPos: 0.75, valence: 0, arousal: 3, label: '重建爬升', dangerNote: '60% 流失位：全 explain 无类比/证据脉冲=效价平线，每级重建要有微 payoff' },
      { fromPos: 0.75, toPos: 0.92, valence: 1.5, arousal: 4, label: '顿悟回扣', dangerNote: '揭示句被 BGM 盖住；无 2-4s 消化拍' },
      { fromPos: 0.92, toPos: 1, valence: 1, arousal: 2, label: '释然收束', dangerNote: '告别腔；升华超 1 句变说教' },
    ],
  },
  {
    // 模板 B：Loewenstein 缺口 + Veritasium 熵弧。④ 深挖阶梯报告为 −0.5↔+1 波动，
    // 段值取中值 +0.25（E2-E3 锯齿取 2.5）——锯齿感留给镜头级微 payoff 与模板 D；⑤ 大揭示为全片峰取 A=5。
    id: 'curiosity-fuse',
    name: 'B 好奇引信·谜题深挖',
    shape: '波动上行',
    suitedFor: '现象解密、物理化学机制',
    durationBand: '60s-3min+',
    segments: [
      { fromPos: 0, toPos: 0.08, valence: 0.5, arousal: 4, label: '谜题抛出', dangerNote: '前 3s 无具体缺口=划走；概念名可扣留（熵片手法）' },
      { fromPos: 0.08, toPos: 0.25, valence: 1, arousal: 2, label: '自信喂养', dangerNote: '超 20s 无新信息踩兴趣点红线' },
      { fromPos: 0.25, toPos: 0.35, valence: -1, arousal: 4, label: '常识翻车', dangerNote: '翻车须踩在观众刚作答的瞬间；泄底太早毁后半程' },
      { fromPos: 0.35, toPos: 0.7, valence: 0.25, arousal: 2.5, label: '深挖阶梯', dangerNote: '30%/60% 流失位——每级须小 payoff；连续两个未闭合微环=弃看风险' },
      { fromPos: 0.7, toPos: 0.85, valence: 2, arousal: 5, label: '大揭示 Aha', dangerNote: 'POE：先留半拍让观众预估再揭示，否则顿悟属于讲述者而非观众' },
      { fromPos: 0.85, toPos: 1, valence: 1.5, arousal: 1.5, label: '敬畏收束', dangerNote: '收在峰顶无余韵；敬畏拍 <4s 立不住' },
    ],
  },
  {
    // 模板 C：Kurzgesagt 五段（四象限全覆盖）。④ 转调报告为「0→+1.5」，段值取起点 0，
    // 升势由段中心插值向 ⑤ 释然自然完成（与 A④「0→+1」取 0 同一约定）。
    id: 'abyss-candle',
    name: 'C 深渊与烛光',
    shape: '深谷后翻转',
    suitedFor: '宇宙/深时/文明存续等存在尺度题材（儿童向禁用）',
    durationBand: '2-10min',
    segments: [
      { fromPos: 0, toPos: 0.08, valence: -1, arousal: 4, label: '可怕的大问题', dangerNote: '恐吓过度→焦虑划走；stakes 必须量化' },
      { fromPos: 0.08, toPos: 0.3, valence: 1.5, arousal: 2, label: '可爱铺垫', dangerNote: '反差是设计，但超 60-90s 观众忘了威胁（rehook 周期）' },
      { fromPos: 0.3, toPos: 0.6, valence: -1.5, arousal: 3.5, label: '尺度扩张', dangerNote: '扩张要有台阶（尺度蒙太奇逐级），匀速拉远=平线；60% 流失位' },
      { fromPos: 0.6, toPos: 0.8, valence: 0, arousal: 2, label: '温柔转调', dangerNote: 'pivot 过早=廉价安慰（结论是挣来的）；过晚=绝望离场' },
      { fromPos: 0.8, toPos: 1, valence: 1.5, arousal: 1, label: '释然收束', dangerNote: '拖尾超 15s；峰终定律——最后一镜的情绪就是观众带走的情绪' },
    ],
  },
  {
    // 模板 D：loop ladder 锯齿上行。报告环①②③（V −0.5→+1 / −0.5→+1.5 / −1→+1.5）逐环拆成
    // 「小好奇 + 小顿悟」两段以显式表达锯齿与峰值递进；⑤ 大统一报告明言「E4 全片峰」取 A=5。
    id: 'stair-loops',
    name: 'D 阶梯连环·小谜大统一',
    shape: '锯齿上行',
    suitedFor: '清单式多机制、系列长片',
    durationBand: '3min+',
    segments: [
      { fromPos: 0, toPos: 0.08, valence: 0.5, arousal: 4, label: '总钩子', dangerNote: '大谜题不具体=后面各环没有向心力' },
      { fromPos: 0.08, toPos: 0.19, valence: -0.5, arousal: 3, label: '环1·小好奇', dangerNote: '环内微缺口未闭合就开下环' },
      { fromPos: 0.19, toPos: 0.3, valence: 1, arousal: 2, label: '环1·小顿悟', dangerNote: '并列地狱：各环等高=目录不是故事' },
      { fromPos: 0.3, toPos: 0.41, valence: -0.5, arousal: 3, label: '环2·小好奇', dangerNote: '环间必须 But/Therefore 硬连接' },
      { fromPos: 0.41, toPos: 0.52, valence: 1.5, arousal: 2.5, label: '环2·小顿悟', dangerNote: '峰值必须递进：环 2 顶点要高于环 1' },
      { fromPos: 0.52, toPos: 0.64, valence: -1, arousal: 3, label: '环3·小好奇', dangerNote: '超过 4 环必然疲劳，砍环不压速' },
      { fromPos: 0.64, toPos: 0.75, valence: 1.5, arousal: 3, label: '环3·小顿悟', dangerNote: '环 3 顶点是大统一的跳板，别提前泄底' },
      { fromPos: 0.75, toPos: 0.9, valence: 2, arousal: 5, label: '大统一 Aha', dangerNote: '缺大统一=清单散场；统一必须真正复用各环的知识' },
      { fromPos: 0.9, toPos: 1, valence: 1, arousal: 2, label: '回扣收束', dangerNote: '逐环复述式总结=拖尾，回扣大谜题一句即可' },
    ],
  },
  {
    // 模板 E：Icarus 下载量高但负峰终禁令要求补第三拍回正（rise-fall-rise 小尾）。
    id: 'icarus-warning',
    name: 'E 伊卡洛斯警示',
    shape: 'rise-fall-rise 小尾',
    suitedFor: '安全科普、健康风险、技术双刃剑',
    durationBand: '30-90s',
    segments: [
      { fromPos: 0, toPos: 0.25, valence: 1.5, arousal: 3, label: '惊叹爬升', dangerNote: '吹太久反转迟到；25% 内必须转' },
      { fromPos: 0.25, toPos: 0.45, valence: -2, arousal: 4, label: '反转坠落', dangerNote: '血腥恐吓是风格硬禁项；数据不实=信任崩' },
      { fromPos: 0.45, toPos: 0.75, valence: -1, arousal: 3, label: '机制拆解', dangerNote: '沉溺恐惧超 30-40% 时长不给出路；60% 流失位' },
      { fromPos: 0.75, toPos: 1, valence: 1, arousal: 3, label: '行动指引小尾', dangerNote: '结尾停在恐惧=负峰终、转发塌方；行动必须具体到今天能做' },
    ],
  },
  {
    // 模板 F：Cinderella 变体（振荡→裁决）。报告 ④「±1 交替」拆成得意/再打脸两段显式振荡；⑤ 裁决全片峰取 A=5。
    id: 'duel-verdict',
    name: 'F 双厨对决·争议裁决',
    shape: '振荡→裁决',
    suitedFor: '学界争议、网络论战、到底谁对',
    durationBand: '60s-3min',
    segments: [
      { fromPos: 0, toPos: 0.12, valence: 0, arousal: 4, label: '争议亮相', dangerNote: '双方 stakes 不具体（要到「赌 1 万美元」级才算）' },
      { fromPos: 0.12, toPos: 0.3, valence: 1, arousal: 3, label: '正方回合', dangerNote: '单方论证超 30s 变讲座' },
      { fromPos: 0.3, toPos: 0.45, valence: -1, arousal: 4, label: '反方打脸', dangerNote: '打脸无新证据=复读；惊讶要真' },
      { fromPos: 0.45, toPos: 0.575, valence: 1, arousal: 3.5, label: '拉锯·得意', dangerNote: '每回合必须有新证据' },
      { fromPos: 0.575, toPos: 0.7, valence: -1, arousal: 4, label: '拉锯·再打脸', dangerNote: '超过 3 回合疲劳' },
      { fromPos: 0.7, toPos: 0.88, valence: 2, arousal: 5, label: '裁决揭示', dangerNote: '先让观众押注（POE）；裁决不给数字=烂尾' },
      { fromPos: 0.88, toPos: 1, valence: 1, arousal: 2, label: '收束边界', dangerNote: '赢家通吃式嘲讽——幽默变攻击触发信任惩罚' },
    ],
  },
  {
    // 模板 G：怀旧甜-苦-回甘。③ 转折消逝 A 取 2.5：报告 §0.2 图把「怀旧苦面」钉在 Q3 负性低唤醒，
    // 表格 E 列（E3）与运动列（low≈E2）之间取中，保证苦面落在低唤醒侧。
    id: 'time-fade',
    name: 'G 时光褪色·今昔回响',
    shape: '甜-苦-回甘',
    suitedFor: '历史科普、老技术考古、城市变迁',
    durationBand: '60s-3min',
    segments: [
      { fromPos: 0, toPos: 0.1, valence: 1, arousal: 2, label: '旧物开场', dangerNote: '前 5s 仍需钩子事件，怀旧不豁免 3 秒生死线' },
      { fromPos: 0.1, toPos: 0.35, valence: 1.5, arousal: 3, label: '黄金时代', dangerNote: '纯赞美无知识增量' },
      { fromPos: 0.35, toPos: 0.6, valence: -1, arousal: 2.5, label: '转折消逝', dangerNote: '纯挽歌不行——消逝的机制才是科普；60% 流失位' },
      { fromPos: 0.6, toPos: 0.85, valence: 2, arousal: 3.5, label: '遗产揭示', dangerNote: '缺「它活在今天的 X 里」反转则中段塌掉，全片变怀旧 MV' },
      { fromPos: 0.85, toPos: 1, valence: 1, arousal: 1.5, label: '珍惜收束', dangerNote: '煽情超 1 句变说教' },
    ],
  },
  {
    // 模板 H：34s 绝对秒表归一化（3/8/20/28/34s → 0.088/0.235/0.588/0.824）。
    // ① 炸点报告为「±1.5 可染色」，取正染色 +1.5——速查表 H 的谷位在 3-8s（蓄压段），炸点按惊喜处理；E4 炸点开机即峰取 A=5。
    id: 'one-shot-punch',
    name: 'H 一击即中·短打脉冲',
    shape: '压缩双拍',
    suitedFor: '抖音短打、单结论冷知识、任何模板的预告版',
    durationBand: '≤45s',
    segments: [
      { fromPos: 0, toPos: 0.088, valence: 1.5, arousal: 5, label: '惊讶炸点', dangerNote: '1.9s 中位划走点——第一帧就要有事件' },
      { fromPos: 0.088, toPos: 0.235, valence: -0.5, arousal: 3, label: '一问蓄压', dangerNote: '问题不具体则蓄压失败' },
      { fromPos: 0.235, toPos: 0.588, valence: 1, arousal: 3, label: '快解机制', dangerNote: '塞第二个概念=过载（新概念预算）' },
      { fromPos: 0.588, toPos: 0.824, valence: 2, arousal: 4, label: '顿悟钉死', dangerNote: '结论句被吞（定格 ≥800ms 铁律）' },
      { fromPos: 0.824, toPos: 1, valence: 1, arousal: 2, label: '干净离场', dangerNote: '告别腔；拖过 34s 完播档滑落' },
    ],
  },
]

// ---------------------------------------------------------------------------
// 阈值常量
// ---------------------------------------------------------------------------

/** A 轴高/低唤醒分界（象限判定与 mood 映射共用）：3=E3 兴趣档起算——报告 §0.2 图把好奇（E3）钉在 Q1，故界上归高 */
const AROUSAL_HIGH_MIN = 3
/** 情绪平线：连续镜数下限（报告 §6.2 取能量 R3 平原同参「4 镜起查」） */
const FLATLINE_MIN_RUN = 4
/** 情绪平线：相邻效价差判「不动」的带宽（报告 §6.2「|ΔV|<0.5」） */
const FLATLINE_DELTA = 0.5
/** 双轴锁死：皮尔逊相关红线与最小镜数（报告 V-R5；短序列相关不稳定，<6 镜不查） */
const LOCKSTEP_MIN_SHOTS = 6
const LOCKSTEP_CORR = 0.9
/** 无谷红线：全片 minV 高于此值=没有负半区（报告 V-R3） */
const NO_VALLEY_MAX = -0.5

// ---------------------------------------------------------------------------
// 工具
// ---------------------------------------------------------------------------

function round2(value: number): number {
  return Math.round(value * 100) / 100
}

function fmt(value: number): string {
  return String(round2(value))
}

/** 象限判定：V 以 0 为界（≥0 正）、A 以 3 为界（≥3 高）——与 emotionToMoodStyle 同口径 */
function quadrantOf(valence: number, arousal: number): 'Q1' | 'Q2' | 'Q3' | 'Q4' {
  if (arousal >= AROUSAL_HIGH_MIN) return valence >= 0 ? 'Q1' : 'Q2'
  return valence >= 0 ? 'Q4' : 'Q3'
}

/** 皮尔逊相关系数；任一序列零方差时相关无定义，返回 null（调用方跳过该规则） */
function pearson(xs: number[], ys: number[]): number | null {
  const n = xs.length
  let meanX = 0
  let meanY = 0
  for (let i = 0; i < n; i += 1) {
    meanX += xs[i]
    meanY += ys[i]
  }
  meanX /= n
  meanY /= n
  let sxy = 0
  let sxx = 0
  let syy = 0
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - meanX
    const dy = ys[i] - meanY
    sxy += dx * dy
    sxx += dx * dx
    syy += dy * dy
  }
  if (sxx === 0 || syy === 0) return null
  return sxy / Math.sqrt(sxx * syy)
}

// ---------------------------------------------------------------------------
// 双轴 → 四路建议换算
// ---------------------------------------------------------------------------

/**
 * 唤醒档 → 运动库能量三档：1-2→calm、3→medium、4-5→high；
 * 插值产生的中间值按 2.5 / 3.5 分界。与 lib/energy-curve.ts 的能量词汇换算：
 * calm≈E1-E2（25-40 分）、medium≈E3（55 分）、high≈E4（75 分）。
 */
export function emotionToEnergy(arousal: number): 'calm' | 'medium' | 'high' {
  if (arousal < 2.5) return 'calm'
  if (arousal < 3.5) return 'medium'
  return 'high'
}

/**
 * 象限 → mood- 风格映射（返回值全部是 lib/library/styles/emotion-palette.ts 的真实内置 id，由测试 import 校验）。
 * 象限口径与 lint 一致：V 以 0 为界（≥0 正）、A 以 3 为界（≥3 高）。
 *
 * | 象限 | 条件 | 风格 |
 * | Q1 正性高唤醒 | V≥+1.5 | mood-joy-playful（欢快/顿悟顶点的糖果亮） |
 * | Q1 正性高唤醒 | 0≤V<+1.5 | mood-curiosity-spark（好奇载波/期待张力） |
 * | Q2 负性高唤醒 | A≥4 | mood-alert-hazard（急性警报指令拍） |
 * | Q2 负性高唤醒 | 3≤A<4 | mood-tension-noir（低速高压的「憋」） |
 * | Q4 正性低唤醒 | V≥+1.5 | mood-wonder-awe（敬畏，报告钉 V+1.5/E1-E2） |
 * | Q4 正性低唤醒 | A<2 | mood-calm-breath（最低唤醒呼吸拍） |
 * | Q4 正性低唤醒 | 其余 | mood-trust-clinical（讲解基线态） |
 * | Q3 负性低唤醒 | −1<V<0 | mood-nostalgia-fade（怀旧苦面——Q3 的既有住户） |
 * | Q3 负性低唤醒 | V≤−1 | mood-tension-noir（Q3 沉重/哀伤为风格缺口，报告 §7 机制四的最近替代：tension-noir 去饱和变体；待第 9 个 mood- 风格补齐） |
 */
export function emotionToMoodStyle(valence: number, arousal: number): string {
  if (arousal >= AROUSAL_HIGH_MIN) {
    if (valence >= 0) return valence >= 1.5 ? 'mood-joy-playful' : 'mood-curiosity-spark'
    return arousal >= 4 ? 'mood-alert-hazard' : 'mood-tension-noir'
  }
  if (valence >= 0) {
    if (valence >= 1.5) return 'mood-wonder-awe'
    return arousal < 2 ? 'mood-calm-breath' : 'mood-trust-clinical'
  }
  return valence <= -1 ? 'mood-tension-noir' : 'mood-nostalgia-fade'
}

const SOUND_STAGES = ['S0', 'S1', 'S2', 'S3', 'S4'] as const

/** 唤醒档 → 声音推力档：四舍五入到整数档后平移（A1→S0 … A5→S4），BGM 密度/推力与唤醒同轴（报告 §3.3「换唤醒动速度与密度」） */
function soundStageOf(arousal: number): ShotEmotionState['soundStage'] {
  const index = Math.min(5, Math.max(1, Math.round(arousal))) - 1
  return SOUND_STAGES[index]
}

/** 效价 → 调式方向：|V|≥0.5 才动调式（半档内视为悬置），换效价动调式（报告 §3.3） */
function soundValenceOf(valence: number): ShotEmotionState['soundValence'] {
  if (valence >= 0.5) return 'bright'
  if (valence <= -0.5) return 'dark'
  return 'neutral'
}

/** 相邻镜色彩方向：ΔV≥0.5 动色温、效价平走时 ΔA≥0.5 动饱和度、双轴皆平则 hold（阈值同 0.5 半档口径） */
function colorDirectionOf(
  prev: { valence: number; arousal: number } | undefined,
  current: { valence: number; arousal: number },
): ShotEmotionState['colorDirection'] {
  if (prev === undefined) return 'hold'
  const deltaV = current.valence - prev.valence
  if (deltaV >= 0.5) return 'warm-up'
  if (deltaV <= -0.5) return 'cool-down'
  const deltaA = current.arousal - prev.arousal
  if (deltaA >= 0.5) return 'saturate'
  if (deltaA <= -0.5) return 'desaturate'
  return 'hold'
}

// ---------------------------------------------------------------------------
// 模板 → 镜头级状态分配
// ---------------------------------------------------------------------------

/**
 * 按弧线模板给 shotCount 个镜头分配双轴情绪状态。
 *
 * 采样：每镜取归一化中心位置 (i+0.5)/n 落段；「段内向段中心线性过渡」实现为：
 * 把每段 (V, A) 视为段中心的锚点值，镜头值在相邻段中心之间线性插值——进入段后
 * 从边界混合值向段中心目标值线性靠拢，首末中心之外取端值（无外推）。
 *
 * 关键段钉扎：谷底段（全模板 minV，同值取先）与峰值段（全模板 maxV，同值取后）的
 * 中心值强制落在离段中心最近的未占用镜头上（同距取先，确定性）。作用有二：
 * 1) shotCount < 段数时关键段不被跳过——谷与峰是弧线骨架，兴奋转移要求「谷深换峰高」；
 * 2) 任意 shotCount 下全片都真正触达模板情绪极值，插值平滑不会磨掉落差（报告 V-R3）。
 * 钉扎顺序：峰先钉、谷后钉且不夺峰——shotCount=1 的退化情形保住正峰（峰终定律，V-R1）。
 */
export function assignShotEmotions(templateId: string, shotCount: number): ShotEmotionState[] {
  const template = EMOTION_ARC_TEMPLATES.find((item) => item.id === templateId)
  if (template === undefined) {
    throw new Error(
      `未知情绪弧线模板 id：${templateId}（可用：${EMOTION_ARC_TEMPLATES.map((item) => item.id).join(' / ')}）`,
    )
  }
  const count = Math.floor(shotCount)
  if (count <= 0) return []

  const segments = template.segments
  const centers = segments.map((segment) => (segment.fromPos + segment.toPos) / 2)
  const positions = Array.from({ length: count }, (_, index) => (index + 0.5) / count)

  const sample = (pos: number, pick: (segment: EmotionSegment) => number): number => {
    if (pos <= centers[0]) return pick(segments[0])
    const last = centers.length - 1
    if (pos >= centers[last]) return pick(segments[last])
    let k = 0
    while (centers[k + 1] < pos) k += 1
    const t = (pos - centers[k]) / (centers[k + 1] - centers[k])
    return pick(segments[k]) + (pick(segments[k + 1]) - pick(segments[k])) * t
  }

  const segmentIndexOf = (pos: number): number => {
    for (let i = 0; i < segments.length; i += 1) {
      if (pos >= segments[i].fromPos && pos < segments[i].toPos) return i
    }
    return segments.length - 1
  }

  const raw = positions.map((pos) => ({
    valence: sample(pos, (segment) => segment.valence),
    arousal: sample(pos, (segment) => segment.arousal),
    label: segments[segmentIndexOf(pos)].label,
  }))

  let peakSeg = 0
  let valleySeg = 0
  segments.forEach((segment, index) => {
    if (segment.valence >= segments[peakSeg].valence) peakSeg = index
    if (segment.valence < segments[valleySeg].valence) valleySeg = index
  })
  const pinned = new Set<number>()
  const pinTo = (segIndex: number): void => {
    const center = centers[segIndex]
    let best = -1
    let bestDist = Number.POSITIVE_INFINITY
    for (let i = 0; i < count; i += 1) {
      if (pinned.has(i)) continue
      const dist = Math.abs(positions[i] - center)
      if (dist < bestDist) {
        best = i
        bestDist = dist
      }
    }
    if (best < 0) return
    pinned.add(best)
    const segment = segments[segIndex]
    raw[best] = { valence: segment.valence, arousal: segment.arousal, label: segment.label }
  }
  pinTo(peakSeg)
  if (valleySeg !== peakSeg) pinTo(valleySeg)

  const rounded = raw.map((entry) => ({
    valence: round2(entry.valence),
    arousal: round2(entry.arousal),
    label: entry.label,
  }))

  return rounded.map((entry, index) => ({
    valence: entry.valence,
    arousal: entry.arousal,
    label: entry.label,
    energy: emotionToEnergy(entry.arousal),
    moodStyleId: emotionToMoodStyle(entry.valence, entry.arousal),
    soundStage: soundStageOf(entry.arousal),
    soundValence: soundValenceOf(entry.valence),
    colorDirection: colorDirectionOf(index > 0 ? rounded[index - 1] : undefined, entry),
  }))
}

// ---------------------------------------------------------------------------
// 情绪曲线体检（六条规则，全部只建议不阻断；仅 EM-ENDING-NEGATIVE 为 error）
// ---------------------------------------------------------------------------

/**
 * 六条规则（阈值取报告 §6 情绪密度纪律与 §6.4 V-R 规则）：
 * - EM-FLATLINE       warn  连续 ≥4 镜 |ΔV|<0.5 且累计时长 ≥20/30/45s（按总时长 ≤60s/≤180s/>180s 分档）
 * - EM-QUADRANT-COVERAGE warn 总时长 >60s 只覆盖 1 个象限；>180s 覆盖 <3 个象限（V±/A 以 3 为界）
 * - EM-ENDING-NEGATIVE error 末镜 valence <0（负峰终）
 * - EM-ENDING-OVERSHOOT warn 末镜 valence >1.5（峰终不收顶）
 * - EM-AXIS-LOCKSTEP  warn  镜头数 ≥6 且 V/A 序列皮尔逊 |r|>0.9（两轴同相锁死）
 * - EM-NO-VALLEY      warn  全片 minV >−0.5（没有谷就没有落差）
 * durationsSec 与 states 按下标对齐，缺失项按 0 计；返回按 error→warn 排序（同级保持规则顺序）。
 */
export function lintEmotionCurve(states: ShotEmotionState[], durationsSec: number[]): EmotionCurveFinding[] {
  const findings: EmotionCurveFinding[] = []
  const count = states.length
  if (count === 0) return findings

  const durationOf = (index: number): number => {
    const value = durationsSec[index]
    return typeof value === 'number' && value > 0 ? value : 0
  }
  let totalSec = 0
  for (let i = 0; i < count; i += 1) totalSec += durationOf(i)

  // a. EM-FLATLINE：情绪平线。匀速爬坡（每镜微动 <0.5）同样命中——
  // 报告模板 A④ 恰要求重建段走锯齿微 payoff，而非无事件的缓坡（McKee「电荷不变的场景是非事件」）。
  const flatlineSec = totalSec <= 60 ? 20 : totalSec <= 180 ? 30 : 45
  let runStart = 0
  for (let i = 1; i <= count; i += 1) {
    const broken = i === count || Math.abs(states[i].valence - states[i - 1].valence) >= FLATLINE_DELTA
    if (!broken) continue
    const runLength = i - runStart
    if (runLength >= FLATLINE_MIN_RUN) {
      let runSec = 0
      for (let j = runStart; j < i; j += 1) runSec += durationOf(j)
      if (runSec >= flatlineSec) {
        findings.push({
          level: 'warn',
          code: 'EM-FLATLINE',
          message: `镜 ${runStart + 1}~${i} 连续 ${runLength} 镜效价近乎不动（|ΔV|<${FLATLINE_DELTA}），累计 ${fmt(runSec)}s ≥ ${flatlineSec}s（全片 ${fmt(totalSec)}s 档）——情绪平线：电荷不变的连续镜头是非事件堆叠，请插入效价转折、类比/证据脉冲或微 payoff。`,
          shotIndexes: Array.from({ length: runLength }, (_, offset) => runStart + offset),
        })
      }
    }
    runStart = i
  }

  // b. EM-QUADRANT-COVERAGE：象限覆盖（报告 V-R5；Kurzgesagt 五段覆盖全四象限）。
  const quadrants = new Set<string>()
  for (const state of states) quadrants.add(quadrantOf(state.valence, state.arousal))
  if (totalSec > 180 && quadrants.size < 3) {
    findings.push({
      level: 'warn',
      code: 'EM-QUADRANT-COVERAGE',
      message: `全片 ${fmt(totalSec)}s（>180s）仅覆盖 ${quadrants.size} 个情绪象限，长片应 ≥3：情绪没换过房间，高潮应是象限迁移事件（V-R5）。`,
    })
  } else if (totalSec > 60 && quadrants.size < 2) {
    findings.push({
      level: 'warn',
      code: 'EM-QUADRANT-COVERAGE',
      message: `全片 ${fmt(totalSec)}s（>60s）只覆盖 1 个情绪象限，应 ≥2：单一象限=全片一种心情，观众无落差可感（V-R5）。`,
    })
  }

  // c/d. 结尾双规则（报告 V-R1：末镜收正不收顶，峰终定律）。
  const last = states[count - 1]
  if (last.valence < 0) {
    findings.push({
      level: 'error',
      code: 'EM-ENDING-NEGATIVE',
      message: `末镜效价 ${fmt(last.valence)} < 0——负峰终：观众对全片的记忆 ≈ 峰值与结尾的均值，负收尾让「整支片都难受」、转发意愿塌方；末镜应收正 V∈[+0.5,+1.5]（V-R1）。`,
      shotIndexes: [count - 1],
    })
  } else if (last.valence > 1.5) {
    findings.push({
      level: 'warn',
      code: 'EM-ENDING-OVERSHOOT',
      message: `末镜效价 ${fmt(last.valence)} > 1.5——峰终不收顶：收在情绪最高点没有余韵，末镜应回落到 V∈[+0.5,+1.5]（V-R1，与能量 R8 同构）。`,
      shotIndexes: [count - 1],
    })
  }

  // e. EM-AXIS-LOCKSTEP：双轴同相锁死（报告 V-R5）。零方差时相关无定义，跳过。
  if (count >= LOCKSTEP_MIN_SHOTS) {
    const r = pearson(
      states.map((state) => state.valence),
      states.map((state) => state.arousal),
    )
    if (r !== null && Math.abs(r) > LOCKSTEP_CORR) {
      findings.push({
        level: 'warn',
        code: 'EM-AXIS-LOCKSTEP',
        message: `效价与唤醒逐镜相关 r=${fmt(r)}（|r|>${LOCKSTEP_CORR}）——两轴同相锁死，情绪退化成「嗨/丧」一条对角线；高潮是象限迁移事件，不是单轴事件（V-R5）。`,
      })
    }
  }

  // f. EM-NO-VALLEY：没有谷就没有落差（报告 V-R3：谷深换峰高，兴奋转移）。
  let minIndex = 0
  for (let i = 1; i < count; i += 1) {
    if (states[i].valence < states[minIndex].valence) minIndex = i
  }
  if (states[minIndex].valence > NO_VALLEY_MAX) {
    findings.push({
      level: 'warn',
      code: 'EM-NO-VALLEY',
      message: `全片最低效价 ${fmt(states[minIndex].valence)} > ${NO_VALLEY_MAX}——没有负半区就没有落差可爬；坍塌/紧张段要挖出真正的谷，谷深换峰高（V-R3，兴奋转移）。`,
      shotIndexes: [minIndex],
    })
  }

  const rank: Record<EmotionCurveFinding['level'], number> = { error: 0, warn: 1 }
  findings.sort((a, b) => rank[a.level] - rank[b.level])
  return findings
}
