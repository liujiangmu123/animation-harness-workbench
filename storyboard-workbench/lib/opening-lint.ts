import type { BeatEvent, Project, Shot } from '@/lib/contracts'
import { countSpeechUnits } from '@/lib/pacing'

/**
 * 开场体检（Opening Lint）：把《黄金三秒开场工程》的开场三秒宪法变成可静态检查的规则。
 * 依据：docs/research/2026-07-20-黄金三秒开场工程.md——
 * - 宪法二：中位滑走点 1.9s，首镜首个视觉事件须 ≤500ms（15 帧）
 * - 宪法三：motion-first，首镜 entrance/camera 双空且无节拍 = 静帧冷启动
 * - 宪法五：首句 ≤14 字（4.5 字/s × 3s ≈ 13.5 字）
 * - 宪法六：0.5s 内须有声音事件（人声/音效/BGM 任一）
 * - 宪法八：0-3s 新概念 ≤1、同屏运动主体 ≤2（enter 的不同 target 数收紧为 ≤2）
 * - 宪法十 + §4 自杀行为清单：问候语/元话语开场（30s 留存 38.2% vs 均值 54.1%）、首镜超长
 * 与 lib/pacing.ts / lib/staging-lint.ts 同形态的纯函数零 IO；只检查开场窗口
 * （OP-BANNED-PHRASE 查前两镜，其余只查第 1 镜），全片级检查仍归节奏/构图体检。
 * 修复建议引用 lib/library/opening-patterns.ts 的模式卡 id 与运动预设 id。
 */

export interface OpeningFinding {
  level: 'error' | 'warn'
  code: string
  shotId?: string
  message: string
  fix: string
}

/** 宪法二收紧值：开场第 1 镜首个视觉事件上限（全片通用值为 LEAD_LAG.firstBeatMaxMs=800） */
export const OPENING_FIRST_EVENT_MAX_MS = 500
/** 宪法六：前 0.5s 内必须有声音事件 */
export const OPENING_EARLY_SOUND_MAX_MS = 500
/** 开场窗口：0-3000ms（30fps 下 90 帧） */
export const OPENING_WINDOW_MS = 3000
/** 首镜时长健康区间（宪法十：3-8s 内必须切走或换挡；<2s 装不下钩子） */
export const OPENING_SHOT_MIN_SEC = 2
export const OPENING_SHOT_MAX_SEC = 8
/** 宪法五：首句口播字数上限 */
export const OPENING_FIRST_LINE_MAX_UNITS = 14
/** 宪法八收紧值：0-3s 内 enter 的不同 target 数上限 */
export const OPENING_ENTER_TARGETS_MAX = 2

/**
 * 开场自杀短语表（§4 自杀行为 1/4/7 的可判定词表）：问候语、元话语、求三连——
 * 信息量为零却消耗掉滑走判断窗口（中位滑走点 1.9s，问候语还没说完一半人已走）。
 * 超集覆盖 lib/pacing.ts 的 GREETING_OPENERS（5 词），在开场前两镜升为 error。
 */
export const OPENING_BANNED_PHRASES: readonly string[] = [
  '大家好',
  '哈喽',
  '哈啰',
  '欢迎回来',
  '欢迎来到',
  '欢迎收看',
  '我是你们的',
  '本期视频',
  '这期视频',
  '本期我们',
  '今天给大家',
  '今天我们',
  '话不多说',
  '废话不多说',
  '先赞后看',
  '记得三连',
  '开始之前',
  '在开始之前',
  '让我们先',
  '首先我们',
]

const SENTENCE_SPLIT_RE = /[。！？!?\n]/
const LEVEL_RANK: Record<OpeningFinding['level'], number> = { error: 0, warn: 1 }

/** 首镜的「视觉事件起始」节拍动作：入场、镜头运动、描画（OP-FIRST-EVENT-LATE 口径） */
const VISUAL_ONSET_ACTIONS: ReadonlyArray<BeatEvent['action']> = ['enter', 'camera', 'draw']

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

/** 首句：按句读切分后的第一个非空片段 */
export function firstSentenceOf(text: string): string {
  return (
    text
      .split(SENTENCE_SPLIT_RE)
      .map((part) => part.trim())
      .find((part) => part !== '') ?? ''
  )
}

/** 首个命中的自杀短语（无命中返回 undefined） */
export function findBannedPhrase(text: string): string | undefined {
  return OPENING_BANNED_PHRASES.find((phrase) => text.includes(phrase))
}

function beatsOf(shot: Shot): BeatEvent[] {
  return shot.beats ?? []
}

/** 首镜 ≤500ms 内是否有可验证的声音事件：带 atMs 的 sfx cue（无时间锚的 cue 无法证明前半秒有声） */
function hasEarlySfx(shot: Shot): boolean {
  const cues = shot.sound?.sfx ?? []
  return cues.some((cue) => cue.atMs !== undefined && cue.atMs <= OPENING_EARLY_SOUND_MAX_MS)
}

function hasNarration(shot: Shot): boolean {
  return shot.narration !== undefined && shot.narration.source !== 'none'
}

export function lintOpening(project: Project): OpeningFinding[] {
  const findings: OpeningFinding[] = []
  const first = project.shots[0]
  if (first === undefined) return findings

  const beats = beatsOf(first)

  // OP-MOTION-MISSING（error）：entrance 与 camera 双空且无 enter/camera 节拍——开场画面是死的。
  // 宪法三：motion onset 自下而上捕获注意且无法被忽略；静帧+旁白=冷启动（Abrams & Christ 2003）。
  const hasMotionSlot = first.motion.entrance.trim() !== '' || first.motion.camera.trim() !== ''
  const hasOnsetBeat = beats.some((beat) => beat.action === 'enter' || beat.action === 'camera')
  if (!hasMotionSlot && !hasOnsetBeat) {
    findings.push({
      level: 'error',
      code: 'OP-MOTION-MISSING',
      shotId: first.id,
      message: '首镜 entrance 与 camera 双空且无 enter/camera 节拍——开场画面是死的。运动起始（motion onset）是唯一无法被观众忽略的注意捕获信号，静帧冷启动 = 划走。',
      fix: '给首镜配 entrance（推荐 ent-pop-scale / ent-smear-in）或 camera（推荐 cam-push-in / cam-crash-zoom），静物场景至少加 amb-breathing 保活；或直接套用模式卡 open-payoff-first / open-mid-action 让画面 0 帧就在动。',
    })
  }

  // OP-FIRST-EVENT-LATE（warn）：有节拍单时首个 enter/camera/draw 节拍晚于 500ms。
  // 宪法二：中位滑走点 1.9s（P25=1.3s），800ms 的全片阈值在开场镜收紧至 500ms=15 帧。
  if (beats.length > 0) {
    const onsetBeats = beats.filter((beat) => VISUAL_ONSET_ACTIONS.includes(beat.action))
    if (onsetBeats.length > 0) {
      const firstOnsetMs = Math.min(...onsetBeats.map((beat) => beat.atMs))
      if (firstOnsetMs > OPENING_FIRST_EVENT_MAX_MS) {
        findings.push({
          level: 'warn',
          code: 'OP-FIRST-EVENT-LATE',
          shotId: first.id,
          message: `首镜第一个视觉事件（enter/camera/draw 节拍）在 ${firstOnsetMs}ms 才进，超过开场镜上限 ${OPENING_FIRST_EVENT_MAX_MS}ms（15 帧）。中位滑走点已压到 1.9 秒，首拍每晚 100ms 都在烧窗口。`,
          fix: `把首个视觉节拍压进 ${OPENING_FIRST_EVENT_MAX_MS}ms 内：0ms 起 cam-push-in 缓推、或 ~200ms ent-pop-scale 入场——参照模式卡 open-riddle（0 帧起推）/ open-myth-bust（200ms 主体落位）的时间线。`,
        })
      }
    }
  }

  // OP-BANNED-PHRASE（error）：前两镜台词命中开场自杀短语表。
  // §4 自杀行为 1/4/7：「大家好」式开场 30s 留存 38.2% vs 均值 54.1%（-15.9pp）；元话语 = 谈论视频本身而非内容本身。
  for (const shot of project.shots.slice(0, 2)) {
    const text = shot.scriptText.trim()
    if (text === '') continue
    const phrase = findBannedPhrase(text)
    if (phrase !== undefined) {
      findings.push({
        level: 'error',
        code: 'OP-BANNED-PHRASE',
        shotId: shot.id,
        message: `第 ${shot.sequence} 镜台词命中开场自杀短语「${phrase}」。问候语/元话语信息量为零，却消耗掉滑走判断窗口的全部 2-3 秒，此类开场 30 秒留存比均值低 15.9 个百分点。`,
        fix: '删掉问候与元话语，第一句话就是内容：套用模式卡首句模板重写——open-myth-bust「你以为X，其实Y」、open-number-shock「数字+反差参照物」、open-riddle 具体问句（均 ≤14 字）。',
      })
    }
  }

  // OP-SHOT1-LENGTH（warn）：首镜时长出界。宪法十：3 秒钩子只买到下一个 10 秒的门票，首镜 3-8s 内必须切走或换挡。
  if (first.durationSec < OPENING_SHOT_MIN_SEC || first.durationSec > OPENING_SHOT_MAX_SEC) {
    const tooShort = first.durationSec < OPENING_SHOT_MIN_SEC
    findings.push({
      level: 'warn',
      code: 'OP-SHOT1-LENGTH',
      shotId: first.id,
      message: `首镜 ${first.durationSec}s，${tooShort ? `短于 ${OPENING_SHOT_MIN_SEC}s——装不下「首帧海报+首个事件+首句钩子」的最小编排` : `超过 ${OPENING_SHOT_MAX_SEC}s——开场后每 0.5-1s 仍需一个视觉事件，超长首镜必然出现死段`}。`,
      fix: tooShort
        ? `首镜拉到 ${OPENING_SHOT_MIN_SEC}-${OPENING_SHOT_MAX_SEC}s，按模式卡 open-myth-bust 的 0-3s 时间线装满：0ms 首帧动起来 → ≤500ms 首拍 → ~800ms 字卡 → ~1800ms 反转。`
        : `把首镜压进 ${OPENING_SHOT_MIN_SEC}-${OPENING_SHOT_MAX_SEC}s，多出的内容拆到第 2 镜换挡（参照 open-payoff-first：3s 处切「几小时前」或原理入口）。`,
    })
  }

  // OP-NO-SOUND-EARLY（warn）：无 ≤500ms 的 sfx cue、无配音、项目无 BGM——前半秒是无声的。
  // 宪法六：开口前 0.5s 静默显著提升滑走概率；0.5s 内须有人声/音效/BGM 任一。
  if (!hasEarlySfx(first) && !hasNarration(first) && project.bgm === undefined) {
    findings.push({
      level: 'warn',
      code: 'OP-NO-SOUND-EARLY',
      shotId: first.id,
      message: `首镜没有任何 ≤${OPENING_EARLY_SOUND_MAX_MS}ms 的音效 cue（无时间锚的 cue 不算数）、没有配音、项目也没有 BGM——前半秒是无声的。开口前 0.5 秒的静默会显著提升滑走概率。`,
      fix: `三选一补上首声：在首镜 sound.sfx 加一条 atMs ≤${OPENING_EARLY_SOUND_MAX_MS} 的 cue（whoosh/tick/impact）、给项目配 0 帧起拍的 BGM、或生成首镜配音让人声 0 帧起——参照 open-number-shock 的 0 帧 tick 连击。刻意静默开场是高风险特例，见 open-silence-break。`,
    })
  }

  // OP-CONCEPT-OVERLOAD（warn）：0-3000ms 内 enter 的不同 target 数 >2。
  // 宪法八：注意瞬脱 200-500ms、快速运动时 MOT 容量降至 1-2——开场是打开缺口的地方，不是塞信息的地方。
  const enterTargets = new Set(
    beats
      .filter((beat) => beat.action === 'enter' && beat.atMs <= OPENING_WINDOW_MS)
      .map((beat) => beat.target),
  )
  if (enterTargets.size > OPENING_ENTER_TARGETS_MAX) {
    findings.push({
      level: 'warn',
      code: 'OP-CONCEPT-OVERLOAD',
      shotId: first.id,
      message: `首镜 0-${OPENING_WINDOW_MS}ms 内有 ${enterTargets.size} 个不同 target 入场（${[...enterTargets].join('、')}），超过开场预算 ${OPENING_ENTER_TARGETS_MAX} 个。注意瞬脱会把 0.5s 内的第二条关键信息「眨掉」，开场同屏运动主体上限 1-2。`,
      fix: `把 0-3s 内入场的 target 收敛到 ≤${OPENING_ENTER_TARGETS_MAX} 个：次要元素延到 3s 后或删除；确需多元素时用 cho-stagger-list 错峰 150-300ms 逐个进——参照 open-everyone-wrong 的气泡错峰纪律。`,
    })
  }

  // OP-HOOK-EMPTY（error）/ OP-FIRST-LINE-LONG（warn）：首镜台词为空白 / 首句超 14 字。
  // 宪法五：中文 4.5 字/s × 3s ≈ 13.5 字——首句超 14 字则 3 秒内读不完第一个信息点。
  const script = first.scriptText.trim()
  if (script === '') {
    findings.push({
      level: 'error',
      code: 'OP-HOOK-EMPTY',
      shotId: first.id,
      message: '首镜台词为空白——开场没有钩子。0 帧起说话（enter already speaking）是最强共识，无声开场把弃留判断全押在画面上。',
      fix: '给首镜写一句 ≤14 字的钩子：从模式卡选一张（open-myth-bust / open-number-shock / open-riddle），直接套 firstLineTemplates；纯画面开场须改用 open-payoff-first 并在 1.5s 处补第一句。',
    })
  } else {
    const firstLine = firstSentenceOf(script)
    const units = round1(countSpeechUnits(firstLine))
    if (units > OPENING_FIRST_LINE_MAX_UNITS) {
      findings.push({
        level: 'warn',
        code: 'OP-FIRST-LINE-LONG',
        shotId: first.id,
        message: `首镜第一句「${firstLine}」约 ${units} 字，超过 ${OPENING_FIRST_LINE_MAX_UNITS} 字上限。中文口播 4.5 字/s，3 秒窗口读不完第一个信息点，而中位滑走点只有 1.9 秒。`,
        fix: `首句压到 ≤${OPENING_FIRST_LINE_MAX_UNITS} 字：长钩子拆两句、第一句先扎进去，具体名词/数字前置到句首 3 字内——套用 open-myth-bust / open-number-shock 的 firstLineTemplates。`,
      })
    }
  }

  findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level])
  return findings
}
