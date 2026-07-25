/**
 * 节拍编导规则（V3 配音驱动动画）。
 * 规则来源：docs/2026-07-20-V3设计-配音驱动动画.md §3 + 运动总纲「旁白同步八规则」
 * + docs/research/2026-07-20-词级同步工艺深化调研.md（lead/lag 分两类校准、留白拍、密度纪律）
 * + docs/research/2026-07-20-元素编排与视觉层级调研.md（节拍生成的元素编排约束）。
 * BEAT_MAPPING_RULES 同时供 AI 提示词与运动总纲文档渲染，是词→事件映射的唯一真相源；
 * lintBeats 违反不阻断生成，只产出告警清单供 UI 与 AI 自检消费（与 seam-rules 同范式）。
 */
import type { BeatEvent, NarrationWord, Shot } from '@/lib/contracts'

export type BeatMappingRule = {
  /** 台词触发条件（词类或句式） */
  trigger: string
  /** 映射到的节拍动作 */
  action: BeatEvent['action']
  /** 推荐运动预设 id（提示词参考，非强制） */
  presetHint: string
  /** 编导意图与执行细节 */
  note: string
}

/**
 * lead/lag 与密度纪律：视觉相对听觉的错位常数（毫秒）。
 * 事件分两类给时机——预载类（enter/字卡：先出画面让眼睛就位，刻意可感知地提前 200-500ms）
 * 与撞拍类（emphasize/swap/draw/count-impact：动作峰值必须落在感知同步窗内，提前 2-4 帧，宁早勿晚、绝不滞后）。
 */
export const LEAD_LAG = {
  /** 预载类：图形元素 enter 提前锚词起点 200ms——「200ms 法则」区间下沿：眼先到位、耳来确认，制造「我已见过」的认知放松（原 120ms 对预载不够可感知、对撞拍又超过 4 帧，两头不讨好） */
  enterLeadMs: 200,
  /** 预载类：文字/字卡类目标 enter 提前 300ms——文字需要「读」，须在锚词读出前基本落定且落定后可读 ≥0.5s（karaoke 行级 lead-in ≈0.9s 为上界参照），字卡须可读 */
  textEnterLeadMs: 300,
  /** 撞拍类：emphasize/swap/draw/count-impact 的动作峰值统一提前约 3 帧（100ms @30fps）——手势语音同步律（重拍先于或止于重读音节、绝不滞后）与动画铁律「视觉撞拍提前 2-4 帧，绝不晚 1 帧」，宁早勿晚 */
  impactLeadMs: 100,
  /** count 与锚词同步起：数字滚动就是读数本身，提前或滞后都会让观众数不上来 */
  countLeadMs: 0,
  /** count 滚动时长下限：短于 400ms 沦为闪变（快语速读短数字时兜底） */
  countMinMs: 400,
  /** count 滚动时长上限：超过 1.2s 的滚数被观众读作炫耀/浪费时间（生产环境实证被集体屏蔽），1s 内读作自信 */
  countMaxMs: 1200,
  /**
   * exit 滞后——锚定「短语结尾」：atMs = 被引用短语最后一个词（短语）的 endMs + 200ms。
   * 依据是「淡出钉在音频引用结束」原则（fade-out trap）：退场不是撞拍事件而是状态终止，
   * 画面多留一拍几乎不可察觉，话没说完画面先没则制造摸空感。
   * 勘误：ITU BT.1359 的 −125ms 宽容侧是「画面早」（自然界声音总是后到），画面晚的察觉阈只有 +45ms——
   * 旧注释把宽容方向写反了；退场滞后的依据不是 ITU 同步窗，而是状态终止语义。
   */
  exitLagMs: 200,
  /** 独立事件最小间隔（尤其列举逐项 enter，禁止同秒爆发） */
  minGapMs: 300,
  /** 同组列举项 stagger 下限：组内错峰 150-300ms（2-5 帧）产生「涌入感」而非同时爆炸；整组按一个逻辑焦点计密度 */
  staggerGapMs: 150,
  /** 同一 target 两次事件的最小间隔：更密的重复触发产生「碎嘴/频闪」效应——卡结构峰值，中间让它流动 */
  sameTargetGapMs: 600,
  /** 首拍上限：超过即画面冷启动 */
  firstBeatMaxMs: 800,
  /** 任意 1000ms 窗口内事件数上限（峰值防爆阈；巡航密度靠每句/每意群预算管） */
  maxPerSecond: 2,
  /** 每句焦点预算：1 个主事件 + ≤2 个从属事件（Vox「一板一意」/「每句台词对应一个视觉动作」行规） */
  maxPerSentence: 3,
  /** 每句主事件（enter/swap/camera）上限：一句只换一次视觉焦点 */
  mainPerSentenceMax: 1,
  /** camera 动作每镜头上限 */
  cameraMaxPerShot: 2,
  /** 尾拍静默：镜头结束前 500ms 内禁新 enter——最后一拍留给收势 settle，新元素来不及被看清 */
  tailQuietMs: 500,
  /** 呼吸窗：长镜头至少留一段 ≥800ms 的无事件区间——停顿（hold）是观众理解发生的地方 */
  breathWindowMs: 800,
  /** 长镜头判定阈值：时间窗超过 8s 的镜头必须留呼吸窗 */
  breathShotMinMs: 8000,
  /** 停顿判定：相邻词间隙超过 400ms 即视为停顿/句边界（近似切句）；停顿窗口内不排新事件 */
  pauseGapMs: 400,
  /** normalizeBeats 抖动合并窗：同 target 相邻同 action 事件间隔小于此值视为同一动作的重复抖动，自动合并保留更早一拍 */
  mergeWindowMs: 300,
} as const

/** 词→动画事件映射规则表（≥20 条，供提示词渲染与文档引用） */
export const BEAT_MAPPING_RULES: BeatMappingRule[] = [
  {
    trigger: '名词/实体首次读出',
    action: 'enter',
    presetHint: 'ent-slide-fade / ent-pop-scale / ent-rise',
    note: `图形元素入场（预载类），atMs = 词 startMs - ${LEAD_LAG.enterLeadMs}ms（眼先到位、耳来确认）；文字/字卡类目标改用 ${LEAD_LAG.textEnterLeadMs}ms 提前量（字卡须可读）；同一元素只入场一次`,
  },
  {
    trigger: '数字/百分比/年份',
    action: 'count',
    presetHint: 'dat-number-roll / emp-count-up',
    note: `数字滚动与词同步起（lead ${LEAD_LAG.countLeadMs}ms），滚动时长≈读数时长并夹在 [${LEAD_LAG.countMinMs}, ${LEAD_LAG.countMaxMs}]ms，落定不晚于词尾 +200ms`,
  },
  {
    trigger: '转折词（但是/然而/其实/可是/相反）',
    action: 'swap',
    presetHint: 'cam-push-in / cam-whip-pan',
    note: `对比元素 swap（旧观点换新观点）：新元素撞拍提前 ${LEAD_LAG.impactLeadMs}ms 压转折后首个实义词；旧元素在转折词处即走（被否定内容不适用「留到读完」）；无对比元素时改用 camera 急推表「揭露」`,
  },
  {
    trigger: '递进列举（第一/第二/然后/接着/最后）',
    action: 'enter',
    presetHint: 'cho-stagger-list / ent-slide-fade',
    note: `列表项逐项 enter，各项锚定各自的序数词；组内相邻错峰 ≥${LEAD_LAG.staggerGapMs}ms（涌入感）、独立事件仍 ≥${LEAD_LAG.minGapMs}ms，整组按一个逻辑焦点计密度，禁止同秒爆发`,
  },
  {
    trigger: '强调词（关键/最重要/注意/记住）',
    action: 'emphasize',
    presetHint: 'emp-pulse / emp-highlight-sweep / txt-keyword-pop',
    note: `撞拍类：atMs = 锚词 startMs - ${LEAD_LAG.impactLeadMs}ms，动作峰值压重拍词首字，宁早勿晚；硬重音用 pop（打过极值弹回）、软重音用 highlight（缓进定格）二选一，一拍只强调一个目标`,
  },
  {
    trigger: '因果词（所以/因此/导致）',
    action: 'draw',
    presetHint: 'ent-draw-on / dat-line-draw',
    note: `因→果之间的箭头/连线描画生长，方向从因指向果；起点提前 ${LEAD_LAG.impactLeadMs}ms（撞拍类），描画时长≈因果短语时长，勿超句尾`,
  },
  {
    trigger: '比较句（比/相当于/等于）',
    action: 'enter',
    presetHint: 'ent-pop-scale',
    note: `两个被比较元素并置 enter + 比例化 scale（大小差即数量差），错峰 ${LEAD_LAG.staggerGapMs}-${LEAD_LAG.minGapMs}ms 入场不齐动`,
  },
  {
    trigger: '问句结尾（吗/呢/？）',
    action: 'camera',
    presetHint: 'amb-breathing',
    note: '镜头 settle + 悬停保活，不排新事件——问号后的静默期禁新事件，留白给观众思考，答案交给下一镜',
  },
  {
    trigger: '否定词（不是/并非/不会）',
    action: 'exit',
    presetHint: 'ext-shrink-fade / emp-shake',
    note: `被否定元素 exit，锚定「短语尾」：atMs = 被否定短语最后一个词的 endMs + ${LEAD_LAG.exitLagMs}ms（话没说完画面不走）；若需在否定瞬间打叉，叉是 emphasize 撞拍（提前 ${LEAD_LAG.impactLeadMs}ms），exit 随其后`,
  },
  {
    trigger: '专名/术语首现',
    action: 'enter',
    presetHint: 'txt-keyword-pop / ent-text-cascade',
    note: `术语标注文字入场（txt- 类），atMs = 词 startMs - ${LEAD_LAG.textEnterLeadMs}ms（文字要读、提前更多），落定后停留 ≥1.5s；与其指代的图形元素错峰出现，先图后字`,
  },
  {
    trigger: '过程动词（分裂/融合/爆炸/流动）',
    action: 'emphasize',
    presetHint: 'emp-shake / emp-pulse',
    note: `该元素在动词处打动作帧（撞拍类）：动作峰值帧 = 动词首字 startMs - ${LEAD_LAG.impactLeadMs}ms（约 3 帧，绝不滞后）；attack 干脆（4-8 帧），落定加短 settle`,
  },
  {
    trigger: '地点/方位词（左边/内部/深处/表面）',
    action: 'camera',
    presetHint: 'cam-pan / cam-push-in',
    note: '镜头 pan/推向该方位，运动方向与词义一致；起点对齐意群边界而非单词，时长 ≥600ms；不与任何 enter 同处 500ms 窗（移动画框时塞新元素=双重注意力抢夺）；受每镜 camera 预算约束',
  },
  {
    trigger: '引用数据来源（据/来自/研究显示）',
    action: 'enter',
    presetHint: 'ent-slide-fade',
    note: '来源角标小字入场（画面角落，不抢主体），停留到该数据讲完',
  },
  {
    trigger: '句号后的新句首',
    action: 'enter',
    presetHint: 'ent-slide-fade',
    note: '若新句引入新对象则新元素 enter；只是继续解释同一对象则不排事件，靠保活维持——「显式不排事件」也是一种编排决定',
  },
  {
    trigger: '时间推进词（后来/几年后/如今/最终）',
    action: 'swap',
    presetHint: 'cam-pull-back',
    note: '同一元素的时间状态切换（旧态换新态），或镜头拉远交代时间跨度',
  },
  {
    trigger: '总结词（总之/一句话/这就是为什么）',
    action: 'emphasize',
    presetHint: 'emp-underline-draw / emp-highlight-sweep',
    note: `主结论元素最后一次强调，此后到音频结束进入尾拍静默（结束前 ${LEAD_LAG.tailQuietMs}ms 内禁新 enter）——收尾定格给观众记住它的时间`,
  },
  {
    trigger: '同一名词/实体再次读出',
    action: 'emphasize',
    presetHint: 'emp-pulse / emp-highlight-sweep',
    note: `已在场元素轻强调（脉冲一次即可），禁止重复 enter；同一 target 两次事件间隔 ≥${LEAD_LAG.sameTargetGapMs}ms，防碎嘴效应`,
  },
  {
    trigger: '指代词（这/那/它/这就是）指向已在场元素',
    action: 'emphasize',
    presetHint: 'emp-highlight-sweep',
    note: '对被指代元素做指示性轻高亮（扫光/描边），绝不新建元素——指代是回看不是引入',
  },
  {
    trigger: '程度递进（越来越/更/最/急剧）',
    action: 'emphasize',
    presetHint: 'emp-pulse / dat-bar-grow',
    note: `目标元素强度 ramp（scale/色彩饱和度随短语渐强），峰值落在程度词重音帧（词首字 startMs - ${LEAD_LAG.impactLeadMs}ms）`,
  },
  {
    trigger: `逗号/换气停顿（相邻词间隙 ${LEAD_LAG.pauseGapMs}-600ms）`,
    action: 'camera',
    presetHint: 'amb-breathing',
    note: '留白拍：不排新事件——当前焦点保活微呼吸；停顿是观众理解发生的地方，别用动画填满它',
  },
  {
    trigger: '句间长停顿（词间隙 >600ms）或金句/数据后的刻意留白',
    action: 'emphasize',
    presetHint: 'emp-underline-draw / amb-breathing',
    note: '留白拍：停顿起点让当前重点元素 settle 定格并保持到停顿结束；停顿窗口内禁止任何 enter',
  },
  {
    trigger: '长句（配音 >8s 或 >25 字）',
    action: 'enter',
    presetHint: 'cho-stagger-list / cam-pan',
    note: '按意群拆焦点：每 3-6s 换一个视觉注意力落点，一个意群至多 1 个主事件；禁止把多个并行动画怼进一句',
  },
  {
    trigger: `音频最后 ${LEAD_LAG.tailQuietMs}ms（尾拍）`,
    action: 'camera',
    presetHint: 'amb-breathing / cam-pull-back',
    note: `尾拍静默：禁新 enter；最后一个事件不晚于音频结束 - ${LEAD_LAG.tailQuietMs}ms，给收势 settle 留时间`,
  },
  {
    trigger: '功能词/虚词（的/了/在/和/是/就/也/都/这个/那个）',
    action: 'emphasize',
    presetHint: 'emp-pulse（移锚至实义词后用）',
    note: '功能词禁排（负面清单）：虚词与连接词永不作为动画锚点 anchor；信息重拍恰在虚词附近时，把锚移到同意群最近的实义词（名词/动词/数字）上',
  },
]

export type BeatLintLevel = 'error' | 'warn' | 'info'

export type BeatLintIssue = {
  level: BeatLintLevel
  rule: string
  message: string
  /** 违规节拍在 shot.beats 里的下标（全局性问题不带） */
  beatIndex?: number
}

/** 节拍时间窗上限：有配音时 = 音频时长 + 尾余量；无配音回退镜头时长 */
export function beatWindowMs(shot: Shot): number {
  const narration = shot.narration
  if (narration && narration.durationMs > 0) return narration.durationMs + narration.tailMs
  return Math.round(shot.durationSec * 1000)
}

/** 切句：相邻词间隙 > pauseGapMs 视为句边界，取间隙中点为切点（容纳 enter/字卡的跨界提前量） */
function sentenceCuts(words: NarrationWord[]): number[] {
  const cuts: number[] = []
  for (let i = 1; i < words.length; i += 1) {
    const gap = words[i].startMs - words[i - 1].endMs
    if (gap > LEAD_LAG.pauseGapMs) cuts.push(words[i - 1].endMs + gap / 2)
  }
  return cuts
}

const MAIN_ACTIONS = new Set<BeatEvent['action']>(['enter', 'swap', 'camera'])

export function lintBeats(shot: Shot): BeatLintIssue[] {
  const issues: BeatLintIssue[] = []
  const beats = shot.beats ?? []
  if (!beats.length) return issues
  const narration = shot.narration
  const maxMs = beatWindowMs(shot)

  if (!narration || narration.words.length === 0) {
    issues.push({
      level: 'warn',
      rule: 'beats-without-words',
      message: '节拍已存在但没有词级时间戳：请先生成/上传配音并对齐，否则 atMs 无锚点可校',
    })
  }
  if (narration && narration.textSnapshot && narration.textSnapshot.trim() !== shot.scriptText.trim()) {
    issues.push({
      level: 'warn',
      rule: 'alignment-stale',
      message: '台词已改动（textSnapshot 与 scriptText 不一致），词级对齐与节拍锚点已过期：请重新对齐后再生成节拍',
    })
  }

  beats.forEach((beat, index) => {
    if (beat.atMs > maxMs) {
      issues.push({
        level: 'error',
        rule: 'beat-out-of-range',
        message: `第 ${index + 1} 拍 atMs=${beat.atMs} 超出镜头时间窗 ${maxMs}ms（配音时长+尾余量），渲染时会被丢弃`,
        beatIndex: index,
      })
    }
    if (index > 0 && beat.atMs < beats[index - 1].atMs) {
      issues.push({
        level: 'error',
        rule: 'beats-unordered',
        message: `第 ${index + 1} 拍 atMs=${beat.atMs} 早于前一拍 ${beats[index - 1].atMs}，节拍表必须按时间升序`,
        beatIndex: index,
      })
    }
  })

  // 同 target：emphasize/exit 不得早于它的 enter（无 enter 视为元素在首帧已在场，不告警）
  const firstEnterAt = new Map<string, number>()
  for (const beat of beats) {
    if (beat.action !== 'enter') continue
    const known = firstEnterAt.get(beat.target)
    if (known === undefined || beat.atMs < known) firstEnterAt.set(beat.target, beat.atMs)
  }
  beats.forEach((beat, index) => {
    if (beat.action !== 'emphasize' && beat.action !== 'exit') return
    const enterAt = firstEnterAt.get(beat.target)
    if (enterAt !== undefined && beat.atMs < enterAt) {
      issues.push({
        level: 'warn',
        rule: 'action-before-enter',
        message: `「${beat.target}」在 ${beat.atMs}ms ${beat.action === 'exit' ? '退场' : '被强调'}，但它 ${enterAt}ms 才入场`,
        beatIndex: index,
      })
    }
  })

  const sortedAt = beats.map((beat) => beat.atMs).sort((a, b) => a - b)
  if (sortedAt[0] > LEAD_LAG.firstBeatMaxMs) {
    issues.push({
      level: 'warn',
      rule: 'cold-open',
      message: `首拍 ${sortedAt[0]}ms 晚于 ${LEAD_LAG.firstBeatMaxMs}ms，开场画面冷启动：第一个元素应更早入场`,
    })
  }

  // 密度：任意 1000ms 窗口内事件 > maxPerSecond 告警（同一密集簇只报一次）
  for (let i = 0; i < sortedAt.length; ) {
    let end = i
    while (end + 1 < sortedAt.length && sortedAt[end + 1] < sortedAt[i] + 1000) end += 1
    const count = end - i + 1
    if (count > LEAD_LAG.maxPerSecond) {
      issues.push({
        level: 'warn',
        rule: 'beat-density',
        message: `${sortedAt[i]}ms 起的 1 秒内挤了 ${count} 个事件（上限 ${LEAD_LAG.maxPerSecond}）：重音互相残杀，删到只留信息点`,
      })
      i = end + 1
    } else {
      i += 1
    }
  }

  const cameraCount = beats.filter((beat) => beat.action === 'camera').length
  if (cameraCount > LEAD_LAG.cameraMaxPerShot) {
    issues.push({
      level: 'warn',
      rule: 'camera-budget',
      message: `camera 事件 ${cameraCount} 次超过每镜上限 ${LEAD_LAG.cameraMaxPerShot} 次：镜头乱飞会抢元素的戏`,
    })
  }

  // 同一 target 相邻事件间隔过小：高频重触发产生「碎嘴/频闪」效应
  const byTarget = new Map<string, Array<{ atMs: number; index: number }>>()
  beats.forEach((beat, index) => {
    const list = byTarget.get(beat.target) ?? []
    list.push({ atMs: beat.atMs, index })
    byTarget.set(beat.target, list)
  })
  for (const [target, list] of byTarget) {
    const ordered = [...list].sort((a, b) => a.atMs - b.atMs)
    for (let i = 1; i < ordered.length; i += 1) {
      const delta = ordered[i].atMs - ordered[i - 1].atMs
      if (delta < LEAD_LAG.sameTargetGapMs) {
        issues.push({
          level: 'warn',
          rule: 'same-target-chatter',
          message: `「${target}」在 ${ordered[i - 1].atMs}ms 与 ${ordered[i].atMs}ms 连续触发（间隔 ${delta}ms < ${LEAD_LAG.sameTargetGapMs}ms）：同目标高频重触发是碎嘴效应，合并或删一拍`,
          beatIndex: ordered[i].index,
        })
      }
    }
  }

  // 尾拍静默：镜头结束前 tailQuietMs 内的新 enter 来不及被看清
  beats.forEach((beat, index) => {
    if (beat.action !== 'enter') return
    if (beat.atMs > maxMs - LEAD_LAG.tailQuietMs) {
      issues.push({
        level: 'warn',
        rule: 'tail-enter',
        message: `第 ${index + 1} 拍在镜头结束前 ${maxMs - beat.atMs}ms 处才 enter「${beat.target}」：尾拍 ${LEAD_LAG.tailQuietMs}ms 应留给收势 settle，新元素来不及看清`,
        beatIndex: index,
      })
    }
  })

  // 呼吸窗：长镜头必须有一段 ≥breathWindowMs 的无事件区间（含首拍前与末拍后）
  if (maxMs > LEAD_LAG.breathShotMinMs) {
    let maxGap = sortedAt[0]
    for (let i = 1; i < sortedAt.length; i += 1) maxGap = Math.max(maxGap, sortedAt[i] - sortedAt[i - 1])
    maxGap = Math.max(maxGap, maxMs - sortedAt[sortedAt.length - 1])
    if (maxGap < LEAD_LAG.breathWindowMs) {
      issues.push({
        level: 'warn',
        rule: 'no-breath',
        message: `镜头长 ${maxMs}ms（>${LEAD_LAG.breathShotMinMs}ms）却没有任何 ≥${LEAD_LAG.breathWindowMs}ms 的无事件呼吸窗：事件排满不给观众消化时间，删一两拍留白`,
      })
    }
  }

  // 词表相关规则：每句主事件预算 + 停顿间隙排拍提示
  const words = narration?.words ?? []
  if (words.length > 0) {
    // 每句（按词间 >pauseGapMs 停顿近似切句）主事件 enter/swap/camera 至多 1 个：一句一个视觉焦点
    const cuts = sentenceCuts(words)
    const perSentence = new Map<number, number>()
    for (const beat of beats) {
      if (!MAIN_ACTIONS.has(beat.action)) continue
      let seg = 0
      while (seg < cuts.length && beat.atMs >= cuts[seg]) seg += 1
      perSentence.set(seg, (perSentence.get(seg) ?? 0) + 1)
    }
    for (const [seg, count] of perSentence) {
      if (count <= LEAD_LAG.mainPerSentenceMax) continue
      const from = seg === 0 ? 0 : Math.round(cuts[seg - 1])
      const to = seg < cuts.length ? Math.round(cuts[seg]) : maxMs
      issues.push({
        level: 'warn',
        rule: 'sentence-main-budget',
        message: `第 ${seg + 1} 句（约 ${from}-${to}ms，按词间 >${LEAD_LAG.pauseGapMs}ms 停顿切句）安排了 ${count} 个主事件（enter/swap/camera），每句至多 ${LEAD_LAG.mainPerSentenceMax} 个：一句只换一次视觉焦点，其余降为从属或删除`,
      })
    }

    // 停顿间隙内排事件：停顿是理解发生的地方（info 提示；为下一词预载的 enter 可自行豁免）
    beats.forEach((beat, index) => {
      for (let i = 1; i < words.length; i += 1) {
        const prevEnd = words[i - 1].endMs
        const nextStart = words[i].startMs
        if (nextStart - prevEnd <= LEAD_LAG.pauseGapMs) continue
        if (beat.atMs > prevEnd && beat.atMs < nextStart) {
          issues.push({
            level: 'info',
            rule: 'event-in-pause',
            message: `第 ${index + 1} 拍（${beat.atMs}ms）落在 ${prevEnd}-${nextStart}ms 的停顿间隙里：停顿是观众理解发生的地方，尽量别用动画填满；若是为下一词预载的 enter 可保留`,
            beatIndex: index,
          })
          break
        }
      }
    })
  }

  return issues
}

/**
 * 排序（稳定）、clamp 越界、去重（同 atMs 同 target 同 action）、
 * 抖动合并（同 target 相邻同 action 间隔 < mergeWindowMs 只保留更早一拍）——AI 输出落库前的自动修正。
 */
export function normalizeBeats(beats: BeatEvent[], shot: Shot): BeatEvent[] {
  const maxMs = beatWindowMs(shot)
  const clamped = beats.map((beat) => ({
    ...beat,
    atMs: Math.min(Math.max(Math.round(beat.atMs), 0), maxMs),
  }))
  clamped.sort((a, b) => a.atMs - b.atMs)
  // 同 target 同 action 且与上一保留拍间隔 < mergeWindowMs 视为同一动作的抖动重复：保留更早一拍（lead 语义取早不取晚）
  const lastKeptAt = new Map<string, number>()
  const result: BeatEvent[] = []
  for (const beat of clamped) {
    const key = `${beat.action}|${beat.target}`
    const prev = lastKeptAt.get(key)
    if (prev !== undefined && beat.atMs - prev < LEAD_LAG.mergeWindowMs) continue
    lastKeptAt.set(key, beat.atMs)
    result.push(beat)
  }
  return result
}
