/**
 * 项目体检：一键全维度诊断（L1 分镜层静态规则，纯函数、无 IO）。
 * 规则来源：
 * - script-*：docs/科普创作指南 + lib/script-generator.ts 系统提示词（第一镜钩子、每镜一个信息点、A/B 交替、口语化）；
 * - motion-*：lib/library/motion-constitution.ts 运动总纲（禁裸淡入、旁白同步、重音密度）
 *   以及 ae-motion-director skill「AI 味快诊 14 条」中适用于分镜层面的移植
 *   （节奏平均/万物淡入/全片单一缓动/万物皆弹——逐帧视觉类条款不在本层）；
 * - seam-*：直接复用 lib/library/seam-rules.ts 的 lintSeams，不重复实现；三档级别原样映射
 *   （error→error / warning→warn / info→info，info 是建议不是问题，夸大成 warn 会污染体检结论）；
 *   presetIds 由调用方（qc route）从运动库注入，preset-not-found 与接缝体检对话框同一口径；
 * - comp-*：docs/research/2026-07-20-元素编排与视觉层级调研.md 元素编排章条文（E1-E10）
 *   ——主体唯一、辅助超编、悬挂元素、逐项揭示、焦点密度、图表宿主；
 *   COMP-07~09（节拍目标对齐、归宿兑现、主体先行）是元素编排 × 节拍单的联动规则，
 *   需 elements+beats 双前提，缺任一静默跳过；
 *   未声明 elements 的项目全部静默跳过（旧项目零噪音）；
 * - feel-*：docs/research/2026-07-20-动画手感参数化调研.md FEEL 系草案中可对 project JSON
 *   静态判定的条目（强调密度、hit-stop 配额、长镜头空窗）；报告草案标为阻断的条目
 *   因静态 id 启发式检测有不确定性，一律降档为 warn；
 * - sound-*：lib/library/sfx-map.ts 的事件驱动映射思路（高能量运动必配音效）；
 * - asset-* / style-*：生产完备性（验收素材、失败任务、风格快照、双 MD 文档）；
 * - rhythm-* / motion-preset-overuse：video-shotcraft 参考体系的节奏与手法纪律移植
 *   （05video-shotcraft参考 references/aesthetic-rules.md R1-R3/P4 + SKILL.md 核心理念 4，
 *   见 docs/research/2026-07-20-shotcraft工作流与质量体系借鉴.md）
 *   ——主角手法复用过度、节拍密度缺呼吸、结尾无 rest。
 * 启发式一律保守：宁可漏报不误报；证据不足（上下文未提供、样本太少）时跳过规则。
 */
import type { Project, Shot } from '@/lib/contracts'
import { lintSeams } from '@/lib/library/seam-rules'

export type QcSeverity = 'error' | 'warn' | 'info'

export type QcIssue = {
  /** 稳定规则 id，前缀即所属维度 */
  rule: string
  severity: QcSeverity
  /** 「镜3」/「缝2→3」/「全片」 */
  location: string
  message: string
  fixHint: string
}

export type QcSectionId = 'script' | 'motion' | 'composition' | 'seam' | 'sound' | 'asset' | 'style'

export type QcSection = {
  id: QcSectionId
  title: string
  issues: QcIssue[]
}

export type QcSummary = { errors: number; warnings: number; infos: number; score: number }

export type QcReport = { sections: QcSection[]; summary: QcSummary }

/**
 * Project 对象之外的项目侧数据（任务队列 / style.json 快照 / DESIGN.md / MOTION.md / 运动库预设 id）。
 * 全部可选：未提供的维度直接跳过对应规则，保证 runQcReport(project) 单参调用也成立。
 */
export type QcContext = {
  /** 每镜头累计失败任务数（shotId → count） */
  failedTaskCounts?: Record<string, number>
  /** 是否存在 style.json 风格快照 */
  styleApplied?: boolean
  /** DESIGN.md 内容 */
  designDoc?: string
  /** MOTION.md 内容 */
  motionDoc?: string
  /** 运动库全量预设 id：提供时接缝检查会校验 seam.presetId / transitionOut 引用有效性（与接缝体检对话框同一口径） */
  presetIds?: string[]
}

const SECTION_TITLES: Record<QcSectionId, string> = {
  script: '脚本编导',
  motion: '运动设计',
  composition: '元素编排',
  seam: '接缝转场',
  sound: '声音设计',
  asset: '素材生产',
  style: '风格规范',
}

/** 语速基准：4.5 字/秒，±35% 之外判严重失配 */
const CHARS_PER_SECOND = 4.5
const RATE_TOLERANCE = 0.35
/** 语速检查的最小台词字数：太短的文案不做时长推断（保守） */
const RATE_MIN_CHARS = 8
const SHOT_MAX_SEC = 15
const SHOT_MIN_SEC = 1.5
/** 连续同型镜头（A/B 交替断裂）判定：连续 3 个以上（即 ≥4）才报 */
const SAME_ROLL_RUN_MAX = 3
const SYNC_NOTES_MISSING_MAX = 0.5
const IMAGE_LONG_SHOT_SEC = 8
const REPEAT_FAILURE_MIN = 3
/** 节奏平均（移植自 ae-motion-director「节奏平均」条款）：镜头时长变异系数低于此值即 for 循环味 */
const RHYTHM_CV_MIN = 0.1
/** 单一预设/万物皆弹（移植条款）判定所需的最小样本量 */
const MONOTONE_MIN_SAMPLES = 4
const POP_EPIDEMIC_RATIO = 0.6
/**
 * 主角动效复用上限（移植自 shotcraft P4「一种动画手法全片只当一次主角」）：
 * 宣传片原文是「只当一次」，科普片镜头量更大、手法库有限，口径放宽到 ≤2 镜；
 * 同一入场预设在 >2 个镜头担任主角动效即同质化返工信号。
 */
const PRESET_LEAD_USAGE_MAX = 2
/** 节拍密度上限（移植自 shotcraft R3「节奏宁慢勿快」）：单镜平均事件数/秒超过此值即节拍排满、缺少呼吸 */
const BEAT_DENSITY_MAX_PER_SEC = 2.5
/** 节拍密度检查的最小事件数：样本太少不足以判定「排满」（保守，宁可漏报） */
const BEAT_DENSITY_MIN_EVENTS = 4
/** 结尾静止窗下限（移植自 shotcraft R2「批量动效收尾 0.5s 静止」的底线档）：最后一个内容节拍（exit 豁免）距镜头结束小于此值即结尾无 rest */
const ENDING_REST_MIN_MS = 300

const WEIGHTS: Record<QcSeverity, number> = { error: 8, warn: 3, info: 1 }

const shotLabel = (shot: Shot) => `镜${shot.sequence}`
const seamLabel = (seamIndex: number) => `缝${seamIndex + 1}→${seamIndex + 2}`

/** 去掉空白、标点、符号后按字符计数（中文一字一拍的近似） */
function countDialogueChars(text: string): number {
  return text.replace(/[\s\p{P}\p{S}]/gu, '').length
}

const HOOK_MARKS = ['？', '?', '！', '!', '吗', '呢']
const HOOK_WORDS = [
  '为什么', '凭什么', '难道', '居然', '竟然', '其实', '真相', '秘密', '误区', '错了',
  '颠覆', '没想到', '意想不到', '惊人', '但', '反而', '你以为', '原来', '万万没',
]

/** 钩子特征探测（检测面故意放宽：漏检会造成误报，所以命中任一特征即认定有钩子） */
function hasHookFeature(text: string): boolean {
  if (/[0-9０-９%％‰]/.test(text)) return true
  return HOOK_MARKS.some((mark) => text.includes(mark)) || HOOK_WORDS.some((word) => text.includes(word))
}

/** 入场/转场 id 里出现这些词即认为有方向/诞生/揭示动机，不算裸淡入 */
const FADE_MOTIVATION_WORDS = [
  'slide', 'mask', 'rise', 'pop', 'draw', 'blur', 'fly', 'wipe', 'zoom',
  'scale', 'morph', 'cascade', 'push', 'dissolve', 'reveal',
]

function isNakedFadeId(presetId: string): boolean {
  const id = presetId.toLowerCase()
  if (!id.includes('fade')) return false
  return !FADE_MOTIVATION_WORDS.some((word) => id.includes(word))
}

/** 高能量运动预设（对应 sfx-map 能量档 ≥2 的家族），出现即要求声音支撑 */
const HIGH_ENERGY_PATTERN = /whip|flash|crash|collision|impact|zoom-through|infinite-zoom|speed-ramp|shake/i

function transitionIdOf(shot: Shot): string {
  return shot.motion?.seam?.presetId || shot.motion?.transitionOut || ''
}

function motionPresetIds(shot: Shot): string[] {
  const motion = shot.motion
  if (!motion) return []
  return [motion.entrance, motion.emphasis, motion.exit, motion.camera, transitionIdOf(shot)].filter(Boolean)
}

const isBRoll = (shot: Shot) => shot.rollType === 'b-roll'

// ---------- script-* ----------

function checkScript(project: Project): QcIssue[] {
  const issues: QcIssue[] = []
  const shots = project.shots

  // 第一镜钩子：疑问句/数字反差/冲突词启发式，空台词不判（由 A-Roll 空台词规则兜底）
  const first = shots[0]
  if (first && first.scriptText.trim() && !hasHookFeature(first.scriptText)) {
    issues.push({
      rule: 'script-first-shot-no-hook',
      severity: 'warn',
      location: shotLabel(first),
      message: '第一镜台词未检出钩子特征（疑问、数字反差或冲突转折词），平铺直叙的开场留不住人。',
      fixHint: '用反直觉事实、悬念提问或数字反差重写第一句——前 3 秒决定完播率。',
    })
  }

  for (const shot of shots) {
    const chars = countDialogueChars(shot.scriptText)

    // 台词字数与时长严重失配：4.5 字/秒 ±35% 之外
    if (chars >= RATE_MIN_CHARS && shot.durationSec > 0) {
      const rate = chars / shot.durationSec
      const low = CHARS_PER_SECOND * (1 - RATE_TOLERANCE)
      const high = CHARS_PER_SECOND * (1 + RATE_TOLERANCE)
      if (rate > high || rate < low) {
        const suggested = (chars / CHARS_PER_SECOND).toFixed(1)
        issues.push({
          rule: 'script-dialogue-duration-mismatch',
          severity: 'warn',
          location: shotLabel(shot),
          message: `台词 ${chars} 字配 ${shot.durationSec}s（≈${rate.toFixed(1)} 字/秒），超出 4.5 字/秒 ±35% 的可读区间，${rate > high ? '旁白念不完' : '画面拖着旁白等'}。`,
          fixHint: `按 4.5 字/秒把本镜调到约 ${suggested}s，或增删台词与之匹配。`,
        })
      }
    }

    // 空台词的 A-Roll：口播镜头没有口播内容，无法执行
    if (shot.rollType === 'a-roll' && !shot.scriptText.trim()) {
      issues.push({
        rule: 'script-aroll-empty-dialogue',
        severity: 'error',
        location: shotLabel(shot),
        message: 'A-Roll 口播镜头没有台词，这个镜头拍不出来。',
        fixHint: '补写口播台词，或把该镜改为 B-Roll。',
      })
    }

    // visualPrompt 为空的 B-Roll：无法生成素材
    if (isBRoll(shot) && !shot.visualPrompt.trim()) {
      issues.push({
        rule: 'script-broll-empty-prompt',
        severity: 'error',
        location: shotLabel(shot),
        message: 'B-Roll 缺少画面描述（visualPrompt），素材生成无从下手。',
        fixHint: '写清主体、构图、光线、色彩与画面运动——具体可拍，不写抽象概念。',
      })
    }

    // 单镜时长越界
    if (shot.durationSec > SHOT_MAX_SEC) {
      issues.push({
        rule: 'script-shot-too-long',
        severity: 'warn',
        location: shotLabel(shot),
        message: `单镜 ${shot.durationSec}s 超过 ${SHOT_MAX_SEC}s，科普短视频里观众会在长镜头里走神。`,
        fixHint: '拆成两个信息点更小的镜头，或中途换景别/加强调动作。',
      })
    } else if (shot.durationSec < SHOT_MIN_SEC) {
      issues.push({
        rule: 'script-shot-too-short',
        severity: 'warn',
        location: shotLabel(shot),
        message: `单镜 ${shot.durationSec}s 短于 ${SHOT_MIN_SEC}s，信息还没被看清就切走了。`,
        fixHint: '并入相邻镜头，或加长到至少 1.5s。',
      })
    }
  }

  // 连续同型镜头：A/B-Roll 交替断裂（连续 3 个以上，即 ≥4 才报，保守）
  let runStart = 0
  for (let i = 1; i <= shots.length; i += 1) {
    if (i < shots.length && shots[i].rollType === shots[runStart].rollType) continue
    const runLength = i - runStart
    if (runLength > SAME_ROLL_RUN_MAX) {
      issues.push({
        rule: 'script-roll-monotony',
        severity: 'warn',
        location: `镜${shots[runStart].sequence}-镜${shots[i - 1].sequence}`,
        message: `连续 ${runLength} 个${shots[runStart].rollType === 'a-roll' ? 'A-Roll' : 'B-Roll'}，A/B 交替节奏断裂。`,
        fixHint: '在长串中间插入另一类型镜头：口播段配插画，画面段回到人。',
      })
    }
    runStart = i
  }

  // 节奏平均（移植自 ae-motion-director「AI 味快诊」节奏平均条款）：等长镜头是 for 循环味
  if (shots.length >= 5) {
    const durations = shots.map((shot) => shot.durationSec)
    const mean = durations.reduce((sum, value) => sum + value, 0) / durations.length
    if (mean > 0) {
      const variance = durations.reduce((sum, value) => sum + (value - mean) ** 2, 0) / durations.length
      const cv = Math.sqrt(variance) / mean
      if (cv < RHYTHM_CV_MIN) {
        issues.push({
          rule: 'script-uniform-rhythm',
          severity: 'info',
          location: '全片',
          message: `全片 ${shots.length} 个镜头时长几乎等长（变异系数 ${cv.toFixed(2)}），等距节拍是典型的 AI 生成指纹。`,
          fixHint: '按信息重量重新分配时长：重点镜头加长，过渡镜头收短，做出 0.3 以上的节拍变异。',
        })
      }
    }
  }

  return issues
}

// ---------- motion-* ----------

function checkMotion(project: Project): QcIssue[] {
  const issues: QcIssue[] = []
  const shots = project.shots
  const bRolls = shots.filter(isBRoll)

  for (const shot of shots) {
    if (!isBRoll(shot)) continue

    if (!shot.motion?.entrance?.trim()) {
      issues.push({
        rule: 'motion-missing-entrance',
        severity: 'warn',
        location: shotLabel(shot),
        message: 'B-Roll 未指定入场预设，元素怎么进画面没有答案。',
        fixHint: '入场三选一：方向位移（ent-slide）、诞生 pop（ent-pop）、遮罩揭示（ent-mask）。',
      })
    }

    // 最后一镜豁免：结尾应当定格收束，可以没有退场
    const isLast = shot === shots[shots.length - 1]
    if (!isLast && !shot.motion?.exit?.trim()) {
      issues.push({
        rule: 'motion-missing-exit',
        severity: 'warn',
        location: shotLabel(shot),
        message: 'B-Roll 未指定退场预设，元素会在切镜时凭空消失。',
        fixHint: '退场用加速离开（ext-slide-accel / ext-shrink-fade），方向延续既有动线。',
      })
    }

    // 裸淡入嫌疑：入场 id 含 fade 且无任何方向/诞生/揭示语义
    const entrance = shot.motion?.entrance ?? ''
    if (entrance && isNakedFadeId(entrance)) {
      issues.push({
        rule: 'motion-naked-fade',
        severity: 'warn',
        location: shotLabel(shot),
        message: `入场「${entrance}」只有透明度变化，疑似裸淡入——观众不知道它从哪来（运动总纲硬禁令 4）。`,
        fixHint: '换成带方向位移、缩放 pop 或遮罩揭示的入场预设。',
      })
    }

    // 转场 fade 且无遮罩语义（时间流逝语义的叠化豁免）
    const transitionId = transitionIdOf(shot)
    const seam = shot.motion?.seam
    const timeIntent = seam?.intent === 'time-passage' || seam?.intent === 'time-compress'
    if (transitionId && isNakedFadeId(transitionId) && !seam?.maskShape && !timeIntent) {
      issues.push({
        rule: 'motion-naked-fade',
        severity: 'warn',
        location: shotLabel(shot),
        message: `转场「${transitionId}」是无遮罩语义的淡化，且未声明时间流逝意图——裸淡入嫌疑。`,
        fixHint: '说不出叙事关系就改 trn-hard-cut；确是时间流逝则声明 seam.intent=time-passage。',
      })
    }
  }

  // syncNotes 缺失率 >50%：动画与旁白失去对齐依据
  if (bRolls.length >= 2) {
    const missing = bRolls.filter((shot) => !shot.motion?.syncNotes?.trim()).length
    const ratio = missing / bRolls.length
    if (ratio > SYNC_NOTES_MISSING_MAX) {
      issues.push({
        rule: 'motion-syncnotes-sparse',
        severity: 'warn',
        location: '全片',
        message: `${bRolls.length} 个 B-Roll 中 ${missing} 个缺 syncNotes（${Math.round(ratio * 100)}%），动画与旁白的对齐关系没人知道。`,
        fixHint: '每个 B-Roll 写一句「旁白读到X时，……」，让动画踩在台词上。',
      })
    }
  }

  // emphasis 全片零使用：没有视觉重音，画面死板（样本 ≥3 个 B-Roll 才判）
  if (bRolls.length >= 3 && shots.every((shot) => !shot.motion?.emphasis?.trim())) {
    issues.push({
      rule: 'motion-no-emphasis',
      severity: 'warn',
      location: '全片',
      message: '全片没有任何强调动作（emphasis），旁白重读处没有视觉重拍，画面死板。',
      fixHint: '给关键信息点配 emp-pulse / emp-count-up / emp-underline-draw，每 10 秒至少 1 次视觉重音。',
    })
  }

  // camera 全片零使用：只提示
  if (bRolls.length >= 3 && shots.every((shot) => !shot.motion?.camera?.trim())) {
    issues.push({
      rule: 'motion-no-camera',
      severity: 'info',
      location: '全片',
      message: '全片没有任何镜头运动（camera），所有画面都是固定机位。',
      fixHint: '在揭示重要结论的镜头用 cam-push-in，拉远全局用 cam-pull-back——运镜要有动机。',
    })
  }

  // 全片单一入场预设（移植自「全片单一缓动」条款）
  const entrances = bRolls.map((shot) => shot.motion?.entrance?.trim() ?? '').filter(Boolean)
  if (entrances.length >= MONOTONE_MIN_SAMPLES && new Set(entrances).size === 1) {
    issues.push({
      rule: 'motion-monotone-entrance',
      severity: 'info',
      location: '全片',
      message: `${entrances.length} 个 B-Roll 全部使用同一个入场预设「${entrances[0]}」，全片单一运动性格是 AI 指纹。`,
      fixHint: '主角/次级元素换不同性格的入场，全片至少 2-3 种缓动性格。',
    })
  }

  // 万物皆弹（移植条款）：>60% 入场是 pop 类
  if (entrances.length >= MONOTONE_MIN_SAMPLES) {
    const popCount = entrances.filter((id) => id.toLowerCase().includes('pop')).length
    if (popCount / entrances.length > POP_EPIDEMIC_RATIO) {
      issues.push({
        rule: 'motion-bounce-epidemic',
        severity: 'info',
        location: '全片',
        message: `${entrances.length} 个入场里 ${popCount} 个是 pop 弹出类（>60%），万物皆弹会让弹性从惊喜变成口头禅。`,
        fixHint: '弹性只留给真正的惊喜时刻，其余入场改滑入/遮罩揭示。',
      })
    }
  }

  // 主角动效复用过度（移植自 shotcraft P4「一种手法全片只当一次主角」，科普片放宽到 ≤2）：
  // 主角动效取镜头的 entrance——元素怎么登场就是这一镜的主要展示手法；
  // emphasis/camera 是高频通用动作（脉冲、推近），不按「只当一次主角」论，不计入。
  // 与 motion-monotone-entrance（全片全同才报，管单一性格）语义互补：本条管「某一手法用太多次」。
  if (entrances.length >= MONOTONE_MIN_SAMPLES) {
    const usage = new Map<string, number>()
    for (const id of entrances) usage.set(id, (usage.get(id) ?? 0) + 1)
    for (const [presetId, count] of usage) {
      if (count <= PRESET_LEAD_USAGE_MAX) continue
      issues.push({
        rule: 'motion-preset-overuse',
        severity: 'warn',
        location: '全片',
        message: `入场预设「${presetId}」在 ${count} 个镜头中担任主角动效（>${PRESET_LEAD_USAGE_MAX} 镜上限），同一手法反复当主角是同质化返工信号。`,
        fixHint: '一种手法全片最多当 2 次主角：给重复镜头换不同家族的入场（滑入/pop/遮罩/描画），或合并讲同一件事的镜头。',
      })
    }
  }

  return issues
}

// ---------- comp-* / feel-* / rhythm-* （元素编排与节拍节奏） ----------

/** 逐项揭示的最小错峰（编排章 E1：信息图逐项揭示、相邻 enter ≥300ms） */
const ENTER_STAGGER_MIN_MS = 300
/** 焦点密度窗口：任意 1s 内 enter/swap 超过 2 个即焦点过密（同时在动 ≤2 的节拍面投影） */
const FOCUS_WINDOW_MS = 1000
const FOCUS_WINDOW_MAX_EVENTS = 2
/** 辅助元素编制上限（编排章 E1：主体恒 1、辅助 ≤2） */
const SUPPORT_MAX = 2
/** 图表关键词（编排章 E9）：visualPrompt 提到图表时 elements 必须有对应宿主条目 */
const CHART_KEYWORDS = ['图表', '柱状', '折线', '饼图', '曲线']
/** FEEL-01：镜头内强调密度上限 1 次/3s（重音过密=重音失效） */
const EMPHASIZE_SECONDS_PER_HIT = 3
/** FEEL-02：hit-stop 类重音（顿帧/震屏/撞击变焦）全片配额 ≤2 次 */
const HIT_STOP_PATTERN = /hit-?stop|freeze|shake|crash/i
const HIT_STOP_BUDGET = 2
/** FEEL-03：>8s 长镜头的节拍单必须留出 ≥800ms 的无事件空窗（喘息落点） */
const LONG_SHOT_REST_SEC = 8
const REST_WINDOW_MIN_MS = 800

/** beats.target 与元素名的宽松匹配：全等或互为包含（「地球特写」↔「地球」），降低误报 */
function targetMatchesElement(target: string, elementName: string): boolean {
  if (!target || !elementName) return false
  return target === elementName || target.includes(elementName) || elementName.includes(target)
}

/** 文字层语义名：标题/字卡/标注这类文字目标是节拍的合法 target，不要求出现在元素表里 */
const TEXT_LAYER_NAME_PATTERN = /标题|字卡|字幕|标注|标签|文字|文本|大字|关键词|角标|序号|来源|数字/

/** target 是否文字层语义名——COMP-07 与 beat-generator 生成后处理共用口径 */
export function isTextLayerSemanticName(target: string): boolean {
  return TEXT_LAYER_NAME_PATTERN.test(target)
}

/**
 * beats.target 归一到元素表：全等 → 包含 → 去空格宽松，逐档降级，返回命中的元素 name（未命中 null）。
 * beat-generator 生成后处理与 COMP-07 对齐检查共用，保证「归一」与「体检」是同一把尺子。
 */
export function matchBeatTargetToElement(target: string, elementNames: string[]): string | null {
  const trimmed = target.trim()
  if (!trimmed) return null
  for (const name of elementNames) if (name === trimmed) return name
  for (const name of elementNames) if (name && (trimmed.includes(name) || name.includes(trimmed))) return name
  const bareTarget = trimmed.replace(/\s+/g, '')
  if (!bareTarget) return null
  for (const name of elementNames) {
    const bareName = name.replace(/\s+/g, '')
    if (bareName && (bareTarget.includes(bareName) || bareName.includes(bareTarget))) return name
  }
  return null
}

/** COMP-07：target 既不在元素表也非文字层语义名的节拍占比阈值（超过才告警，容忍零星笔误） */
const TARGET_UNALIGNED_MAX_RATIO = 0.3

function checkComposition(project: Project): QcIssue[] {
  const issues: QcIssue[] = []
  let hitStopCount = 0

  for (const shot of project.shots) {
    const beats = [...(shot.beats ?? [])].sort((a, b) => a.atMs - b.atMs)

    // ---- feel-*：只依赖节拍单与运动预设 id，不要求 elements 声明 ----

    // FEEL-01 强调过密：>1 次/3s 的 emphasize 让重音失去意义
    const emphasizeCount = beats.filter((event) => event.action === 'emphasize').length
    if (emphasizeCount > shot.durationSec / EMPHASIZE_SECONDS_PER_HIT) {
      issues.push({
        rule: 'feel-01-emphasis-density',
        severity: 'warn',
        location: shotLabel(shot),
        message: `${shot.durationSec}s 镜头里排了 ${emphasizeCount} 次 emphasize（超过 1 次/3s），重音过密等于没有重音。`,
        fixHint: '只给旁白重读的关键词留强调，其余节拍删除或降级为次级动作。',
      })
    }

    // FEEL-02 计数：hit-stop 类重音（顿帧/震屏/撞击变焦）
    const presetIds = [...beats.map((event) => event.presetId), shot.motion?.emphasis ?? '', shot.motion?.camera ?? '']
    hitStopCount += presetIds.filter((id) => id && HIT_STOP_PATTERN.test(id)).length

    // FEEL-03 长镜头无喘息：>8s 且节拍排满全程，找不到 ≥800ms 空窗（含开头留白与镜尾余韵）
    if (shot.durationSec > LONG_SHOT_REST_SEC && beats.length > 0) {
      const durationMs = shot.durationSec * 1000
      let maxGap = beats[0].atMs
      for (let i = 1; i < beats.length; i += 1) maxGap = Math.max(maxGap, beats[i].atMs - beats[i - 1].atMs)
      maxGap = Math.max(maxGap, durationMs - beats[beats.length - 1].atMs)
      if (maxGap < REST_WINDOW_MIN_MS) {
        issues.push({
          rule: 'feel-03-no-rest-window',
          severity: 'warn',
          location: shotLabel(shot),
          message: `${shot.durationSec}s 长镜头的节拍排满全程，最长空窗仅 ${Math.round(maxGap)}ms（<${REST_WINDOW_MIN_MS}ms），观众没有喘息落点。`,
          fixHint: 'burst 之后要有 rest：删减次要节拍，给关键信息点后留 ≥800ms 的无事件空窗。',
        })
      }
    }

    // rhythm-beat-density 节拍过密（移植自 shotcraft R3「节奏宁慢勿快」）：
    // 与 FEEL-01（只数 emphasize）和 COMP-05（1s 窗口峰值）互补，本条管全镜平均密度——
    // 平均每秒超过 2.5 个事件的镜头没有任何呼吸空间，节奏返工是单向的：过快必返工、放慢从未被否。
    if (beats.length >= BEAT_DENSITY_MIN_EVENTS && shot.durationSec > 0) {
      const density = beats.length / shot.durationSec
      if (density > BEAT_DENSITY_MAX_PER_SEC) {
        issues.push({
          rule: 'rhythm-beat-density',
          severity: 'warn',
          location: shotLabel(shot),
          message: `${shot.durationSec}s 镜头排了 ${beats.length} 个节拍事件（≈${density.toFixed(1)} 个/秒 > ${BEAT_DENSITY_MAX_PER_SEC}/秒），画面缺少呼吸——节拍是重音不是逐字翻译。`,
          fixHint: '一个信息点一拍，砍掉次要事件；初版默认放慢一档——历史反馈只有「太快」从没有「太慢」。',
        })
      }
    }

    // rhythm-ending-rest 结尾无 rest（移植自 shotcraft R2「批量动效收尾 0.5s 静止」）：
    // 最后一个内容事件起拍太晚（距镜头结束 <300ms），信息还没落定呼吸就切镜了。
    // exit 豁免：接缝章约定「exit 开始后的画面必须完整可裁」——退场落在镜尾吃 handle 是合法编排，不算抢 rest。
    if (shot.durationSec > 0) {
      const durationMs = shot.durationSec * 1000
      const contentBeats = beats.filter((event) => event.action !== 'exit')
      const lastContent = contentBeats[contentBeats.length - 1]
      if (lastContent) {
        const restMs = durationMs - lastContent.atMs
        if (restMs < ENDING_REST_MIN_MS) {
          issues.push({
            rule: 'rhythm-ending-rest',
            severity: 'warn',
            location: shotLabel(shot),
            message: `最后一个内容节拍（${lastContent.action}「${lastContent.target}」）距镜头结束仅 ${Math.round(restMs)}ms（<${ENDING_REST_MIN_MS}ms），信息还没落定呼吸就切镜了。`,
            fixHint: '把最后一拍提前，给镜头结尾留 ≥300ms 静止（批量动效收尾建议 0.5s）；或加长镜头尾余量。',
          })
        }
      }
    }

    // ---- comp-*：镜头未声明 elements 时静默跳过（旧项目零噪音） ----
    const elements = shot.elements ?? []
    if (!elements.length) continue

    // COMP-01 主体唯一（编排章 E2）：protagonist 恒为 1
    const protagonists = elements.filter((element) => element.role === 'protagonist')
    if (protagonists.length !== 1) {
      issues.push({
        rule: 'comp-01-protagonist-unique',
        severity: 'warn',
        location: shotLabel(shot),
        message:
          protagonists.length === 0
            ? `声明了 ${elements.length} 个元素却没有主体（protagonist），观众不知道该看哪。`
            : `一镜声明了 ${protagonists.length} 个主体（${protagonists.map((element) => element.name).join('、')}），双主元素会互相抢焦点。`,
        fixHint: '主体恒为 1 个：留一个当唯一焦点，其余降级为 support，或拆成两个镜头。',
      })
    }

    // COMP-02 辅助超编（编排章 E1）：support ≤2
    const supports = elements.filter((element) => element.role === 'support')
    if (supports.length > SUPPORT_MAX) {
      issues.push({
        rule: 'comp-02-support-overflow',
        severity: 'warn',
        location: shotLabel(shot),
        message: `辅助元素 ${supports.length} 个（${supports.map((element) => element.name).join('、')}）超过 2 个上限，叙事元素同屏应 ≤3。`,
        fixHint: '砍到 ≤2 个：把纯陈设合并进 ambient 背景条目，或拆镜分批出场。',
      })
    }

    // COMP-03 悬挂元素（编排章 E4）：无 fate 且节拍单里也找不到 exit/swap 归宿
    for (const element of elements) {
      // 背景氛围不占叙事元素预算，天然殿后，不判悬挂
      if (element.role === 'ambient') continue
      if (element.fate !== '') continue
      const hasBeatFate = beats.some(
        (event) => (event.action === 'exit' || event.action === 'swap') && targetMatchesElement(event.target, element.name),
      )
      if (!hasBeatFate) {
        issues.push({
          rule: 'comp-03-dangling-element',
          severity: 'info',
          location: shotLabel(shot),
          message: `元素「${element.name}」没有归宿：未声明 fate，节拍单里也没有对应的 exit/swap——悬挂元素会变成永久视觉噪音。`,
          fixHint: '归宿三选一：讲完就走（fate=exit）、被替换（fate=swap）、显式殿后（fate=persist）。',
        })
      }
    }

    // COMP-04 同秒双 enter（编排章 E1 逐项揭示）：不同元素错峰 <300ms
    const enters = beats.filter((event) => event.action === 'enter')
    for (let i = 1; i < enters.length; i += 1) {
      const gap = enters[i].atMs - enters[i - 1].atMs
      if (gap < ENTER_STAGGER_MIN_MS && enters[i].target !== enters[i - 1].target) {
        issues.push({
          rule: 'comp-04-simul-enter',
          severity: 'warn',
          location: shotLabel(shot),
          message: `「${enters[i - 1].target}」与「${enters[i].target}」的 enter 只隔 ${Math.round(gap)}ms（<300ms），同时进场没人是主角。`,
          fixHint: '按重要性错峰 ≥300ms：主体先到（先到即重要），辅助元素随后跟进。',
        })
        break
      }
    }

    // COMP-05 焦点过密：任意 1s 窗口内 >2 个 enter/swap，兴趣中心换得太快
    const focusEvents = beats.filter((event) => event.action === 'enter' || event.action === 'swap')
    for (let i = 0; i < focusEvents.length; i += 1) {
      const windowStart = focusEvents[i].atMs
      const inWindow = focusEvents.filter(
        (event) => event.atMs >= windowStart && event.atMs < windowStart + FOCUS_WINDOW_MS,
      ).length
      if (inWindow > FOCUS_WINDOW_MAX_EVENTS) {
        issues.push({
          rule: 'comp-05-focus-churn',
          severity: 'warn',
          location: shotLabel(shot),
          message: `${(windowStart / 1000).toFixed(1)}s 起的 1 秒内有 ${inWindow} 个 enter/swap，焦点切换过密，观众追不上。`,
          fixHint: '每秒新增元素 ≤2：砍掉次要节拍、错峰摊开，或拆成两个镜头。',
        })
        break
      }
    }

    // COMP-06 图表无宿主（编排章 E9）：visualPrompt 提到图表但 elements 里没有对应条目
    const chartWord = CHART_KEYWORDS.find((word) => shot.visualPrompt.includes(word))
    if (chartWord) {
      const hasHost = elements.some((element) =>
        CHART_KEYWORDS.some((word) => element.name.includes(word) || element.description.includes(word)),
      )
      if (!hasHost) {
        issues.push({
          rule: 'comp-06-chart-no-host',
          severity: 'info',
          location: shotLabel(shot),
          message: `画面提示提到「${chartWord}」但 elements 里没有图表条目，凭空弹出的图表是 PPT 感的第一来源。`,
          fixHint: '把图表写进 elements（主体或辅助）并给它物理宿主：从道具/视线/框架放大而来。',
        })
      }
    }

    // ---- COMP-07~09：元素表 × 节拍单联动，双前提缺任一（无 elements 已在上方跳过 / 无 beats 在此跳过）即静默 ----
    if (!beats.length) continue
    const elementNames = elements.map((element) => element.name)

    // COMP-07 节拍目标未对齐：target 既归一不到元素表又非文字层语义名的比例 >30%
    const unaligned = beats.filter(
      (event) => !matchBeatTargetToElement(event.target, elementNames) && !isTextLayerSemanticName(event.target),
    )
    const unalignedRatio = unaligned.length / beats.length
    if (unalignedRatio > TARGET_UNALIGNED_MAX_RATIO) {
      const samples = unaligned.slice(0, 3).map((event) => event.target).join('、')
      issues.push({
        rule: 'comp-07-target-unaligned',
        severity: 'warn',
        location: shotLabel(shot),
        message: `${beats.length} 个节拍里 ${unaligned.length} 个 target（${samples}）对不上元素表也非文字层语义名（${Math.round(unalignedRatio * 100)}% > 30%），渲染器会找不到目标。`,
        fixHint: '把 target 改成 elements.name 原文，或把缺席的元素补进元素表；文字层用「标题/字卡/标注」类语义名。',
      })
    }

    // COMP-08 归宿未兑现：fate=exit/swap 声明了却没有对应节拍——编排意图停在纸面
    for (const element of elements) {
      if (element.fate !== 'exit' && element.fate !== 'swap') continue
      const fulfilled = beats.some(
        (event) => event.action === element.fate && targetMatchesElement(event.target, element.name),
      )
      if (!fulfilled) {
        issues.push({
          rule: 'comp-08-fate-unfulfilled',
          severity: 'info',
          location: shotLabel(shot),
          message: `元素「${element.name}」声明了 fate=${element.fate}，节拍单里却没有对应的 ${element.fate} 事件，归宿停在纸面。`,
          fixHint: `在节拍单里给「${element.name}」补一拍 ${element.fate}（锚定它被讲完/被替代的短语尾），或把 fate 改回 persist。`,
        })
      }
    }

    // COMP-09 主体迟到：先到即重要——protagonist 的首个 enter 不得晚于任何 support 的 enter
    const protagonist = elements.find((element) => element.role === 'protagonist')
    if (protagonist) {
      const firstEnterOf = (name: string): number | null => {
        const hit = beats.find((event) => event.action === 'enter' && targetMatchesElement(event.target, name))
        return hit ? hit.atMs : null
      }
      const protagonistEnterAt = firstEnterOf(protagonist.name)
      if (protagonistEnterAt !== null) {
        const earlySupport = elements.find((element) => {
          if (element.role !== 'support') return false
          const at = firstEnterOf(element.name)
          return at !== null && at < protagonistEnterAt
        })
        if (earlySupport) {
          issues.push({
            rule: 'comp-09-protagonist-late',
            severity: 'info',
            location: shotLabel(shot),
            message: `辅助元素「${earlySupport.name}」比主体「${protagonist.name}」先 enter，先到即重要——观众会把第一个进场的当主角。`,
            fixHint: '把主体的 enter 提到本镜第一个元素事件，辅助元素随后错峰跟进。',
          })
        }
      }
    }
  }

  // FEEL-02 全片 hit-stop 配额：顿帧/震屏/撞击变焦合并计 ≤2 次
  if (hitStopCount > HIT_STOP_BUDGET) {
    issues.push({
      rule: 'feel-02-hitstop-budget',
      severity: 'warn',
      location: '全片',
      message: `全片 hit-stop 类重音（顿帧/震屏/撞击变焦）共 ${hitStopCount} 次，超过 ≤2 次配额——重拳打多了就不疼了。`,
      fixHint: '只保留真正的能量尖峰，其余降级为 emp-pulse 等轻强调。',
    })
  }

  return issues
}

// ---------- seam-* （复用 lintSeams，不重复实现） ----------

const SEAM_FIX_HINTS: Record<string, string> = {
  'collision-needs-contrast': '把 seam.intent 改为 contrast/impact，或把两侧矢量调成同向（角度差 ≤30°）。',
  'collision-needs-sfx': '对撞必配重音：在 seam.sfx 填 impact/whoosh 类音效。',
  'vector-gray-zone': '调整入退场矢量角度：顺接压到 ≤30°，或对撞拉到 ≥150°。',
  'relay-speed-mismatch': '同向接力两侧速度档改为相同或相邻档。',
  'overlap-exceeds-shot': '压缩 overlapFrames，或加长相邻镜头时长。',
  'dissolve-too-long': '叠化压到 60 帧（2s）以内。',
  'audio-bridge-too-long': '声桥 offsetMs 压到 2000ms 以内。',
  'carry-element-missing': '把跨镜元素名写进前后两镜的 visualPrompt，颜色形状描述保持一致。',
  'zoom-needs-target': '在前镜画面里安排窗/屏/圆框等子画框，并填 seam.zoomTarget。',
  'no-consecutive-same-fancy': '相邻两条缝换不同技法，或其中一条改回硬切。',
  'fancy-budget': '把说不出叙事关系的缝改回 trn-hard-cut（硬切应占 ≥60% 接缝）。',
  'flash-cut-budget': '削减 trn-flash-cut 到全片 ≤3 次，只保留真正的能量尖峰。',
  'preset-not-found': '检查 seam.presetId / transitionOut 的拼写，改成运动库里真实存在的预设 id（「运动库」页可查全量 id），或清空回退硬切。',
  'hero-not-unique': '一条缝只保留一个 toRole=hero 的跨镜元素，把其余元素的 toRole 改为 prop 或 background——每一时刻画面主体只能有一个。',
  'hero-chain-break': '在本缝 carryOver 补一条旧主角的降级交接（fromRole=hero→toRole=background），让它以配角身份退场后再把新主体立为 hero。',
  'hero-static-handoff': '把该主体交接的 transform 改为 scale-up（放大细节）或 scale-down（拉远全局），让主体的尺寸变化与缩放意图一致。',
  'multi-hero-prompt': '画面提示词只保留一个「主体:」声明，其余元素改写进辅助/背景描述。',
}

function checkSeams(project: Project, context: QcContext): QcIssue[] {
  // presetIds 与接缝体检对话框同源（运动库全量 id）；空数组按未提供处理，避免把所有花式转场误报为不存在
  const options = context.presetIds?.length ? { presetIds: context.presetIds } : {}
  return lintSeams(project, options).map((issue) => {
    const shot = issue.shotIndex !== undefined ? project.shots[issue.shotIndex] : undefined
    return {
      rule: `seam-${issue.rule}`,
      severity: issue.level === 'error' ? 'error' as const : issue.level === 'info' ? 'info' as const : 'warn' as const,
      // 缝级规则定位到缝，镜头级规则（如 multi-hero-prompt）定位到镜，全片级兜底
      location: issue.seamIndex >= 0 ? seamLabel(issue.seamIndex) : shot ? shotLabel(shot) : '全片',
      message: issue.message,
      fixHint: SEAM_FIX_HINTS[issue.rule] ?? issue.suggestion ?? '见 MOTION.md 接缝宪法对应条款。',
    }
  })
}

// ---------- sound-* ----------

function checkSound(project: Project): QcIssue[] {
  const issues: QcIssue[] = []
  const shots = project.shots

  for (let i = 0; i < shots.length; i += 1) {
    const shot = shots[i]
    const highEnergyIds = motionPresetIds(shot).filter((id) => HIGH_ENERGY_PATTERN.test(id))
    const hasCue = (shot.sound?.sfx?.length ?? 0) > 0 || Boolean(shot.motion?.seam?.sfx)
    if (highEnergyIds.length > 0 && !hasCue) {
      issues.push({
        rule: 'sound-high-energy-no-sfx',
        severity: 'warn',
        location: shotLabel(shot),
        message: `高能量运动「${highEnergyIds.join('、')}」没有任何音效支撑，视觉尖峰配静音会显得廉价。`,
        fixHint: '在镜头 sound.sfx 或 seam.sfx 补一条对应 cue（whoosh/impact），峰值对齐视觉事件帧。',
      })
    }

    // J/L 声桥错位为 0：等于没有桥
    const bridge = shot.motion?.seam?.audioBridge
    if (bridge && bridge.type !== 'none' && bridge.offsetMs === 0) {
      issues.push({
        rule: 'sound-bridge-zero-offset',
        severity: 'warn',
        location: seamLabel(i),
        message: `声桥声明为 ${bridge.type} 型但 offsetMs=0，声画同步切等于没有桥。`,
        fixHint: 'J/L 桥给 300-800ms 错位，且不得切断词语。',
      })
    }
  }

  // 全片零 sfx：只在已有运动编排的项目上提示（空白草稿不打扰）
  const hasAnyMotion = shots.some((shot) => motionPresetIds(shot).length > 0)
  const hasAnySfx = shots.some((shot) => (shot.sound?.sfx?.length ?? 0) > 0 || Boolean(shot.motion?.seam?.sfx))
  if (shots.length >= 3 && hasAnyMotion && !hasAnySfx) {
    issues.push({
      rule: 'sound-no-sfx',
      severity: 'info',
      location: '全片',
      message: '全片没有任何音效 cue，动效再好也是默片。',
      fixHint: '用「音效提示单」按运动预设自动生成对照表，再挑重点补 cue。',
    })
  }

  return issues
}

// ---------- asset-* ----------

function checkAssets(project: Project, context: QcContext): QcIssue[] {
  const issues: QcIssue[] = []

  for (const shot of project.shots) {
    if (isBRoll(shot)) {
      const hasApproved = shot.assetVersions.some((asset) => asset.reviewStatus === 'approved')
      if (!hasApproved) {
        const hasAny = shot.assetVersions.length > 0
        issues.push({
          rule: 'asset-broll-unapproved',
          severity: 'warn',
          location: shotLabel(shot),
          message: hasAny
            ? `B-Roll 有 ${shot.assetVersions.length} 个素材版本但没有一个通过验收。`
            : 'B-Roll 还没有任何素材版本。',
          fixHint: hasAny ? '在素材预览里验收或打回重生成。' : '点「生成」创建素材任务，或手动上传素材。',
        })
      }

      // 静态图配长镜头：8s 以上的 image 建议升级为动效
      if (shot.mediaType === 'image' && shot.durationSec > IMAGE_LONG_SHOT_SEC) {
        issues.push({
          rule: 'asset-static-image-long-shot',
          severity: 'info',
          location: shotLabel(shot),
          message: `静态图素材配 ${shot.durationSec}s 长镜头，画面会静止过久（死帧风险）。`,
          fixHint: '把媒介换成 motion 动效，或至少加 cam-push-in 等运镜保活。',
        })
      }
    }

    // 反复失败的任务：依赖任务队列上下文，未提供则跳过
    const failedCount = context.failedTaskCounts?.[shot.id] ?? 0
    if (failedCount >= REPEAT_FAILURE_MIN) {
      issues.push({
        rule: 'asset-repeat-failures',
        severity: 'warn',
        location: shotLabel(shot),
        message: `该镜头已累计 ${failedCount} 次失败任务，提示词或生成方式可能有系统性问题。`,
        fixHint: '检查 visualPrompt 是否可拍、生成方式是否匹配媒介，改写后再试。',
      })
    }
  }

  return issues
}

// ---------- style-* ----------

function checkStyle(context: QcContext): QcIssue[] {
  const issues: QcIssue[] = []

  if (context.styleApplied === false) {
    issues.push({
      rule: 'style-not-applied',
      severity: 'warn',
      location: '全片',
      message: '项目未应用任何风格快照（无 style.json），各镜头素材没有统一的色板与质感契约。',
      fixHint: '在编辑器点「应用风格」选一个风格预设，锁定色板/字体/运动性格。',
    })
  }

  if (context.designDoc !== undefined && !context.designDoc.trim()) {
    issues.push({
      rule: 'style-design-doc-empty',
      severity: 'warn',
      location: '全片',
      message: 'DESIGN.md 缺失或为空，素材生成没有视觉规范可依。',
      fixHint: '在「视觉规范」里补齐视觉方向与禁止项。',
    })
  }

  if (context.motionDoc !== undefined && !context.motionDoc.trim()) {
    issues.push({
      rule: 'style-motion-doc-empty',
      severity: 'warn',
      location: '全片',
      message: 'MOTION.md 缺失或为空，动效生成失去运动总纲约束。',
      fixHint: '在「运动规范」里恢复运动总纲（新项目默认自带）。',
    })
  }

  return issues
}

// ---------- 汇总 ----------

export function runQcReport(project: Project, context: QcContext = {}): QcReport {
  const sections: QcSection[] = [
    { id: 'script', title: SECTION_TITLES.script, issues: checkScript(project) },
    { id: 'motion', title: SECTION_TITLES.motion, issues: checkMotion(project) },
    { id: 'composition', title: SECTION_TITLES.composition, issues: checkComposition(project) },
    { id: 'seam', title: SECTION_TITLES.seam, issues: checkSeams(project, context) },
    { id: 'sound', title: SECTION_TITLES.sound, issues: checkSound(project) },
    { id: 'asset', title: SECTION_TITLES.asset, issues: checkAssets(project, context) },
    { id: 'style', title: SECTION_TITLES.style, issues: checkStyle(context) },
  ]

  let errors = 0
  let warnings = 0
  let infos = 0
  for (const section of sections) {
    for (const issue of section.issues) {
      if (issue.severity === 'error') errors += 1
      else if (issue.severity === 'warn') warnings += 1
      else infos += 1
    }
  }
  const score = Math.max(0, 100 - errors * WEIGHTS.error - warnings * WEIGHTS.warn - infos * WEIGHTS.info)

  return { sections, summary: { errors, warnings, infos, score } }
}
