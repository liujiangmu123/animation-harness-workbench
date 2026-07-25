import type { Project, Shot } from '@/lib/contracts'
import { AUDIENCE_LABELS, countSpeechUnits, type Finding, type PacingLevel } from '@/lib/pacing'
import { CONTRAST_AA, CONTRAST_AA_LARGE, contrastRatio, type PaletteLike } from '@/lib/library/style-a11y'

/**
 * 无障碍体检(纯函数、零 IO):规格来源 docs/research/2026-07-20-无障碍与包容性设计调研.md §7。
 * 落地规则:R1 字幕停留过短、R2 字幕停留过长、R3 CPS 超标、R4 行长超标、R7 palette 对比度、
 * R8 色盲冲突色对、R9 只靠颜色措辞、R11 前庭高风险密度、R12 VIMS 危险频段、R13 闪烁频率、
 * R15 信息性音效缺兜底、R16 适老语速提示。
 * 未落地(不可静态检查或属其他模块领地):R5 cue 间隔(需导出侧 cue 时间轴)、R6 安全区断言(渲染
 * 常量在 remotion 层)、R10 红绿对撞建议(与 R8 重叠,留给色彩系统)、R14 闪帧颜色禁令(预设参数层
 * 属运动库审计)。
 * Finding 结构与排序语义与 lib/pacing.ts 对齐。
 */

export type A11yStyleInput = { name?: string; palette: PaletteLike }

/** 运动预设风险标注:体检只认这张映射,可由运动库在线构建(buildPresetRiskMap),失败时退回内置常量表 */
export type PresetRisk = { vestibular?: boolean; flash?: boolean; ambientPeriodMs?: number }

export type A11yLintOptions = {
  /** 项目当前应用的风格(用于 R7 palette 对比度);未应用时跳过该组规则 */
  style?: A11yStyleInput
  /** 预设 id → 风险标注;缺省用内置常量表 */
  presetRiskById?: Record<string, PresetRisk>
}

export type A11yStats = {
  /** 无障碍可读性分:100 - 15×error - 6×warn - 2×info,钳制 [0,100] */
  score: number
  /** 含 error/warn 发现的镜头数(全片级发现不计) */
  riskShotCount: number
  errorCount: number
  warnCount: number
  infoCount: number
  shotCount: number
  /** 全片最高字幕阅读速度(字/秒,1 位小数) */
  maxCps: number
}

export type A11yReport = { findings: Finding[]; stats: A11yStats }

// ---------- 阈值常量(出处见调研报告 §7 对应条目) ----------

/** R1:Netflix 最短停留硬线 5/6 秒 */
export const CUE_MIN_MS = 833
/** R1:DCMP 教育媒体最短停留(儿童受众 info 档) */
export const CUE_EDU_MIN_MS = 2000
/** R2:Netflix 单条 cue 上限 */
export const CUE_MAX_MS = 7000
/** R3:字幕阅读速度上限(Netflix 简中,字/秒);children 同时作用于 R1 教育档 */
export const CPS_LIMITS = {
  adult: { warn: 9, error: 11 },
  children: { warn: 7, error: 9 },
} as const
/** R4:单行字数上限(Netflix 简中 16;BBC 竖屏推导 13) */
export const LINE_LIMITS = { landscape: 16, portrait: 13 } as const
/** R4:两档之外的硬上限(超过必报 error) */
export const LINE_HARD_LIMIT = 20
/** R11:连续命中高风险预设的镜头数 */
export const VESTIBULAR_RUN = 3
/** R11:全片命中占比上限(镜头数 ≥ VESTIBULAR_RATIO_MIN_SHOTS 时启用) */
export const VESTIBULAR_RATIO = 0.3
export const VESTIBULAR_RATIO_MIN_SHOTS = 5
/** R12:VIMS 峰值频段 0.2-0.4Hz 对应的周期区间(闭区间,毫秒) */
export const VIMS_BAND_MS: readonly [number, number] = [2500, 5000]
/** R13:WCAG 2.3.1 红线,任意 1 秒内闪烁 ≤3 次 */
export const FLASH_PER_SECOND_LIMIT = 3
/** R13:库内纪律,全片闪烁类预设 ≤3 次 */
export const FLASH_FILM_BUDGET = 3
/** R16:大众受众口播语速高于此值时提示适老档(中文舒适区下沿 4 字/秒 + 缓冲) */
export const ELDERLY_TRIGGER_CPS = 4.2

// ---------- 高风险预设 id 族(从 lib/library/motion-seeds.ts 实际 id 整理) ----------

/** 前庭高风险族:缩放穿越/无限变焦/甩镜/速度斜坡/世界平移/三回PAN/撞击变焦/滑动变焦/金田透视/震屏 */
export const VESTIBULAR_RISK_PRESET_IDS: readonly string[] = [
  'trn-zoom-through',
  'trn-infinite-zoom',
  'trn-whip-pan',
  'trn-speed-ramp',
  'trn-world-pan',
  'trn-dezaki-pan',
  'cam-whip-pan',
  'cam-crash-zoom',
  'cam-dolly-zoom',
  'cam-kanada-pers',
  'emp-shake',
]

/** 闪烁类族:曝光闪切、冲击帧入场(各含 1 次对向亮度变化 = 1 次闪烁) */
export const FLASH_RISK_PRESET_IDS: readonly string[] = ['trn-flash-cut', 'ent-impact-frame']

/** 内置 ambient 预设的推荐周期(毫秒),供 R12 在运动库不可用时兜底 */
export const AMBIENT_PERIOD_MS_BY_ID: Record<string, number> = {
  'amb-breathing': 4000,
  'amb-float-drift': 6000,
  'amb-glow-pulse': 5000,
  'amb-parallax-drift': 12000,
}

const VESTIBULAR_ID_SET = new Set(VESTIBULAR_RISK_PRESET_IDS)
const FLASH_ID_SET = new Set(FLASH_RISK_PRESET_IDS)

/** 自定义预设的风险启发式(只对非内置预设启用,内置以 id 常量表为准) */
const VESTIBULAR_HINT_RE = /甩|震屏|穿越|骤推|冲拉|晕|whip|shake|crash|dolly/i
const FLASH_HINT_RE = /闪帧|闪切|白闪|频闪|闪光|strobe|flash/i

type PresetLike = {
  id: string
  category?: string
  name?: string
  intent?: string
  builtIn?: boolean
  durationMs?: { recommended?: number }
}

/** 从运动库预设列表构建风险映射:内置常量表打底,自定义预设按关键词启发式补充,ambient 周期取库内推荐值 */
export function buildPresetRiskMap(presets: PresetLike[]): Record<string, PresetRisk> {
  const map: Record<string, PresetRisk> = {}
  const assign = (id: string, patch: PresetRisk) => {
    map[id] = { ...map[id], ...patch }
  }
  for (const id of VESTIBULAR_RISK_PRESET_IDS) assign(id, { vestibular: true })
  for (const id of FLASH_RISK_PRESET_IDS) assign(id, { flash: true })
  for (const [id, ms] of Object.entries(AMBIENT_PERIOD_MS_BY_ID)) assign(id, { ambientPeriodMs: ms })
  for (const preset of presets) {
    const recommended = preset.durationMs?.recommended
    if (preset.category === 'ambient' && typeof recommended === 'number' && recommended > 0) {
      assign(preset.id, { ambientPeriodMs: recommended })
    }
    if (preset.builtIn === true) continue
    const text = `${preset.name ?? ''} ${preset.intent ?? ''}`
    if (map[preset.id]?.vestibular !== true && VESTIBULAR_HINT_RE.test(text)) assign(preset.id, { vestibular: true })
    if (map[preset.id]?.flash !== true && FLASH_HINT_RE.test(text)) assign(preset.id, { flash: true })
  }
  return map
}

// ---------- 词表(R8/R9/R15) ----------

type ColorFamily = { label: string; words: string[] }

const RED: ColorFamily = { label: '红', words: ['红色', '大红', '朱红', '红', 'red', 'crimson', 'scarlet'] }
const GREEN: ColorFamily = { label: '绿', words: ['绿色', '翠绿', '绿', 'green'] }
const BROWN: ColorFamily = { label: '棕', words: ['棕色', '褐色', '棕', '褐', 'brown'] }
const BLUE: ColorFamily = { label: '蓝', words: ['蓝色', '蓝', 'blue'] }
const PURPLE: ColorFamily = { label: '紫', words: ['紫色', '紫', 'purple', 'violet'] }
const YELLOW: ColorFamily = { label: '黄', words: ['黄色', '黄', 'yellow'] }
const PINK: ColorFamily = { label: '粉', words: ['粉色', '粉红', '粉', 'pink'] }

/** R8 冲突色对:红绿是 protan/deutan 双杀(warn),其余为次级冲突(info) */
const CVD_CONFLICT_PAIRS: Array<{ a: ColorFamily; b: ColorFamily; level: PacingLevel; reason: string }> = [
  { a: RED, b: GREEN, level: 'warn', reason: '红绿是红色盲/绿色盲的双杀混淆对' },
  { a: GREEN, b: BROWN, level: 'info', reason: '绿棕在红色盲下易混' },
  { a: RED, b: BROWN, level: 'info', reason: '红棕在红色盲下易混' },
  { a: BLUE, b: PURPLE, level: 'info', reason: '蓝紫在绿色盲下易混' },
  { a: YELLOW, b: PINK, level: 'info', reason: '黄粉在蓝色盲下易混' },
]

/** 双编码词:命中任一即视为已提供颜色之外的区分手段(WCAG G111 技法词) */
export const DUAL_ENCODING_WORDS: readonly string[] = [
  '形状', '图案', '纹理', '标注', '标签', '图例', '虚线', '实线', '点线', '描边', '轮廓', '箭头',
  '编号', '斜线', '网纹', '阴影线', 'label', 'shape', 'pattern', 'dashed', 'outline', 'marker', 'hatch', 'icon',
]

/** R9「只靠颜色区分」措辞 */
const COLOR_ONLY_PHRASES: readonly string[] = [
  '用颜色区分', '颜色区分', '用颜色标记', '颜色标记', '以颜色区别', '按颜色区分', '颜色对应',
  '红色表示', '红色代表', '绿色表示', '绿色代表', '蓝色表示', '蓝色代表', '黄色表示', '黄色代表',
  'color-coded', 'color coded', 'colour-coded',
]

/** R15:视觉事件词——提示词含任一即认为音效有画面对应 */
const VISUAL_EVENT_WORDS: readonly string[] = ['闪', '弹出', '揭示', '撞击', '出现', '亮起', '爆', '砸', '击中', '掉落', '点亮']

/** 信息性音效类型:承载叙事信息、听不到就丢信息的 cue */
const INFORMATIVE_SFX_TYPES = new Set(['ding', 'impact', 'riser'])

/** 拉丁词按词边界匹配(防 red 命中 covered),中文按子串匹配 */
function matchesWord(text: string, word: string): boolean {
  if (/^[a-z\s-]+$/i.test(word)) return new RegExp(`\\b${word.replace(/[-\s]/g, '[-\\s]')}\\b`, 'i').test(text)
  return text.includes(word)
}

// ---------- 工具 ----------

const LEVEL_RANK: Record<PacingLevel, number> = { error: 0, warn: 1, info: 2 }
const PHRASE_SPLIT_RE = /[，。！？!?；;、\n]+/

const round1 = (value: number): number => Math.round(value * 10) / 10
const fmt = (value: number): string => String(round1(value))

function phrasesOf(text: string): string[] {
  return text
    .split(PHRASE_SPLIT_RE)
    .map((part) => part.trim())
    .filter((part) => part !== '')
}

/** 镜头五槽位中的非空预设 id(entrance/emphasis/exit/transitionOut/camera) */
function motionSlotIds(shot: Shot): string[] {
  const motion = shot.motion
  return [motion.entrance, motion.emphasis, motion.exit, motion.transitionOut, motion.camera].filter((id) => id !== '')
}

function seamPresetId(shot: Shot): string {
  return shot.motion.seam?.presetId ?? ''
}

// ---------- 主入口 ----------

export function lintA11y(project: Project, options: A11yLintOptions = {}): A11yReport {
  const findings: Finding[] = []
  const shots = project.shots
  const audience = project.science?.audience ?? 'general'
  const cpsLimit = audience === 'children' ? CPS_LIMITS.children : CPS_LIMITS.adult
  const portrait = project.aspectRatio === '9:16'
  const lineLimit = portrait ? LINE_LIMITS.portrait : LINE_LIMITS.landscape
  const riskMap = options.presetRiskById

  const riskOf = (id: string): PresetRisk => {
    const fromMap = riskMap?.[id]
    return {
      vestibular: fromMap?.vestibular === true || VESTIBULAR_ID_SET.has(id),
      flash: fromMap?.flash === true || FLASH_ID_SET.has(id),
      ...(fromMap?.ambientPeriodMs !== undefined
        ? { ambientPeriodMs: fromMap.ambientPeriodMs }
        : AMBIENT_PERIOD_MS_BY_ID[id] !== undefined
          ? { ambientPeriodMs: AMBIENT_PERIOD_MS_BY_ID[id] }
          : {}),
    }
  }

  let maxCps = 0
  let speakingUnits = 0
  let speakingSec = 0
  const vestibularHits: boolean[] = []
  const flashCounts: number[] = []

  shots.forEach((shot, index) => {
    const sequence = index + 1
    const text = shot.scriptText
    const units = countSpeechUnits(text)
    const durationSec = shot.durationSec

    // ---- 字幕组:R1 / R2 / R3 / R4(简化口径:按句读切意群,时长按字数占比分摊镜头时长) ----
    if (units > 0 && durationSec > 0) {
      speakingUnits += units
      speakingSec += durationSec
      const cps = units / durationSec
      if (cps > maxCps) maxCps = cps

      if (cps > cpsLimit.error) {
        findings.push({
          id: `cps-over-${sequence}`,
          level: 'error',
          shotSequence: sequence,
          title: '字幕阅读速度严重超标',
          detail: `台词约 ${Math.round(units)} 字、镜头 ${fmt(durationSec)} 秒,字幕阅读速度约 ${fmt(cps)} 字/秒,超过${AUDIENCE_LABELS[audience]}受众极限 ${cpsLimit.error} 字/秒(Netflix 简中口径),读得完的观众是少数。必须删减台词或延长镜头。`,
        })
      } else if (cps > cpsLimit.warn) {
        findings.push({
          id: `cps-over-${sequence}`,
          level: 'warn',
          shotSequence: sequence,
          title: '字幕阅读速度超标',
          detail: `台词约 ${Math.round(units)} 字、镜头 ${fmt(durationSec)} 秒,字幕阅读速度约 ${fmt(cps)} 字/秒,超过${AUDIENCE_LABELS[audience]}受众上限 ${cpsLimit.warn} 字/秒(Netflix 简中口径)。「听得完」不等于「读得完」,建议精简台词。`,
        })
      }

      const phrases = phrasesOf(text)
      const phraseUnits = phrases.map((phrase) => countSpeechUnits(phrase))
      const totalUnits = phraseUnits.reduce((sum, value) => sum + value, 0)
      if (totalUnits > 0) {
        const durations = phraseUnits.filter((value) => value > 0).map((value) => (durationSec * 1000 * value) / totalUnits)
        const minMs = Math.min(...durations)
        if (minMs < CUE_MIN_MS) {
          findings.push({
            id: `cue-too-short-${sequence}`,
            level: 'warn',
            shotSequence: sequence,
            title: '字幕停留过短',
            detail: `按句读切分估算,该镜最短一条字幕仅停留约 ${Math.round(minMs)}ms,低于 Netflix 硬线 833ms,一闪而过读不完。建议延长镜头、删短句或与相邻意群合并。`,
          })
        } else if (audience === 'children' && minMs < CUE_EDU_MIN_MS) {
          findings.push({
            id: `cue-below-edu-${sequence}`,
            level: 'info',
            shotSequence: sequence,
            title: '字幕停留低于教育媒体标准',
            detail: `儿童受众下,该镜最短一条字幕估算停留约 ${Math.round(minMs)}ms,低于教育媒体(DCMP)2 秒下限。儿童阅读更慢,建议放宽镜头时长。`,
          })
        }

        const maxLen = Math.max(...phrases.map((phrase) => [...phrase].length))
        if (maxLen > LINE_HARD_LIMIT) {
          findings.push({
            id: `line-too-long-${sequence}`,
            level: 'error',
            shotSequence: sequence,
            title: '字幕行长严重超标',
            detail: `最长意群约 ${maxLen} 字,超过硬上限 ${LINE_HARD_LIMIT} 字,导出时会被强制硬拆或溢出安全区。建议在句中补句读,把单行控制在 ${lineLimit} 字以内。`,
          })
        } else if (maxLen > lineLimit) {
          findings.push({
            id: `line-too-long-${sequence}`,
            level: 'warn',
            shotSequence: sequence,
            title: '字幕行长超标',
            detail: `最长意群约 ${maxLen} 字,超过${portrait ? '竖屏 13' : '横屏 16'} 字/行标准(Netflix 简中/BBC 竖屏推导)。建议在句中加逗号断句,避免单行过长被缩小字号。`,
          })
        }
      }

      if ((shot.narration?.words.length ?? 0) === 0 && durationSec * 1000 > CUE_MAX_MS) {
        findings.push({
          id: `cue-too-long-${sequence}`,
          level: 'warn',
          shotSequence: sequence,
          title: '字幕停留过长(整段回退)',
          detail: `该镜 ${fmt(durationSec)} 秒且无词级时间戳,导出时整段台词会成为一条超过 7 秒的字幕(Netflix 上限 7s)。建议生成配音取得词级数据,或拆分镜头。`,
        })
      }
    }

    // ---- 色彩组:R8 冲突色对 / R9 只靠颜色措辞(提示词层启发式) ----
    const prompt = shot.visualPrompt
    if (prompt.trim() !== '') {
      const hasDual = DUAL_ENCODING_WORDS.some((word) => matchesWord(prompt, word))
      if (!hasDual) {
        for (const pair of CVD_CONFLICT_PAIRS) {
          const hitA = pair.a.words.some((word) => matchesWord(prompt, word))
          const hitB = pair.b.words.some((word) => matchesWord(prompt, word))
          if (!hitA || !hitB) continue
          findings.push({
            id: `cvd-conflict-${sequence}`,
            level: pair.level,
            shotSequence: sequence,
            title: '色盲冲突色对',
            detail: `画面提示词同镜提到「${pair.a.label}」与「${pair.b.label}」且无形状/标注等双编码词——${pair.reason},约每 20 人就有 1 人分不清。建议补形状、虚线或直接标注区分。`,
          })
          break
        }

        const phraseHit = COLOR_ONLY_PHRASES.find((phrase) => matchesWord(prompt, phrase))
        if (phraseHit !== undefined) {
          const dataShot =
            [...motionSlotIds(shot), seamPresetId(shot)].some((id) => id.startsWith('dat-')) ||
            shot.science?.narrativeRole === 'evidence'
          findings.push({
            id: `color-only-${sequence}`,
            level: dataShot ? 'warn' : 'info',
            shotSequence: sequence,
            title: '只靠颜色传达信息',
            detail: `提示词出现「${phraseHit}」类表述且无形状/标注词。颜色不得是传达信息的唯一手段(WCAG 1.4.1)${dataShot ? ',数据镜头上尤其致命' : ''}。建议补形状、图案或直接标注。`,
          })
        }
      }
    }

    // ---- 运动组:R11 前庭 / R12 频段 / R13 闪烁(五槽位 + 接缝预设) ----
    const slotIds = motionSlotIds(shot)
    const seamId = seamPresetId(shot)
    const allIds = seamId !== '' ? [...slotIds, seamId] : slotIds

    vestibularHits.push(allIds.some((id) => riskOf(id).vestibular === true))

    const ambientHits = [...new Set(slotIds)]
      .map((id) => ({ id, period: riskOf(id).ambientPeriodMs }))
      .filter((entry): entry is { id: string; period: number } => entry.period !== undefined && entry.period >= VIMS_BAND_MS[0] && entry.period <= VIMS_BAND_MS[1])
    if (ambientHits.length > 0) {
      const list = ambientHits.map((entry) => `「${entry.id}」(约 ${fmt(entry.period / 1000)}s)`).join('、')
      findings.push({
        id: `vims-band-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '循环动效落入晕动敏感频段',
        detail: `循环预设 ${list} 的周期落在视觉性晕动症最敏感的 0.2-0.4Hz(周期 2.5-5s)频段。建议把周期调到 6s 以上或 2s 以下,或降低幅度。`,
      })
    }

    const flashCount = allIds.filter((id) => riskOf(id).flash === true).length
    flashCounts.push(flashCount)
    if (flashCount > 0 && durationSec > 0 && flashCount / durationSec > FLASH_PER_SECOND_LIMIT) {
      findings.push({
        id: `flash-rate-${sequence}`,
        level: 'error',
        shotSequence: sequence,
        title: '闪烁频率超出光敏红线',
        detail: `该镜闪烁类预设合计 ${flashCount} 次 / ${fmt(durationSec)} 秒 ≈ ${fmt(flashCount / durationSec)} 次/秒,超过 WCAG 2.3.1 红线(每秒 ≤3 次),有诱发光敏性癫痫的生理风险。必须删减闪切/冲击帧。`,
      })
    }

    // ---- 声音组:R15 信息性音效缺画面兜底 ----
    const informativeSfx = (shot.sound?.sfx ?? []).find(
      (cue) => INFORMATIVE_SFX_TYPES.has(cue.type) && cue.event.trim() !== '',
    )
    if (
      informativeSfx !== undefined &&
      text.trim() === '' &&
      !VISUAL_EVENT_WORDS.some((word) => prompt.includes(word))
    ) {
      findings.push({
        id: `sfx-no-visual-${sequence}`,
        level: 'info',
        shotSequence: sequence,
        title: '信息性音效缺画面兜底',
        detail: `该镜音效「${informativeSfx.event}」(${informativeSfx.type})承载信息,但没有台词、画面提示词里也没有对应视觉事件——听障观众会完全错过。建议加画面动作,或在字幕中标注[音效]。`,
      })
    }
  })

  // ---- R11 前庭密度:连续 run 优先,占比兜底 ----
  let runStart = -1
  let hasRun = false
  for (let i = 0; i <= vestibularHits.length; i += 1) {
    const hit = i < vestibularHits.length && vestibularHits[i]
    if (hit && runStart < 0) runStart = i
    if (!hit && runStart >= 0) {
      const runLength = i - runStart
      if (runLength >= VESTIBULAR_RUN) {
        hasRun = true
        findings.push({
          id: `vestibular-run-${runStart + 1}-${i}`,
          level: 'warn',
          shotSequence: runStart + 1,
          title: '前庭高风险预设连用',
          detail: `镜头 ${runStart + 1}~${i} 连续 ${runLength} 镜使用前庭高风险运动预设(缩放穿越/甩镜/震屏类),前庭敏感观众(眩晕症/前庭型偏头痛)可能被迫弃看。建议隔镜穿插叠化、硬切等平缓转场。`,
        })
      }
      runStart = -1
    }
  }
  const vestibularCount = vestibularHits.filter(Boolean).length
  if (!hasRun && shots.length >= VESTIBULAR_RATIO_MIN_SHOTS && vestibularCount / shots.length > VESTIBULAR_RATIO) {
    findings.push({
      id: 'vestibular-ratio',
      level: 'warn',
      title: '前庭高风险预设占比过高',
      detail: `全片 ${Math.round((vestibularCount / shots.length) * 100)}% 的镜头(${vestibularCount}/${shots.length})使用前庭高风险预设,超过 30% 参考线,整体运动负荷偏高。建议把部分甩镜/穿越替换为叠化或硬切,并考虑提供减少动态的导出档。`,
    })
  }

  // ---- R13 全片级:配额与相邻连闪 ----
  const flashTotal = flashCounts.reduce((sum, value) => sum + value, 0)
  if (flashTotal > FLASH_FILM_BUDGET) {
    findings.push({
      id: 'flash-budget',
      level: 'warn',
      title: '闪烁类预设超全片配额',
      detail: `全片闪烁类预设(曝光闪切/冲击帧)共 ${flashTotal} 次,超过库内纪律「全片 ≤${FLASH_FILM_BUDGET} 次」。闪切的力量在稀缺,建议只保留能量最高的 ${FLASH_FILM_BUDGET} 处。`,
    })
  }
  for (let i = 0; i + 1 < flashCounts.length; i += 1) {
    if (flashCounts[i] > 0 && flashCounts[i + 1] > 0) {
      findings.push({
        id: `flash-adjacent-${i + 1}`,
        level: 'warn',
        shotSequence: i + 1,
        title: '相邻镜头连续闪烁',
        detail: `镜头 ${i + 1} 与 ${i + 2} 都含闪烁类预设,连续闪烁会叠加光敏风险(WCAG 2.3.1 按滑动 1 秒窗计数)。建议隔开或删除其一。`,
      })
    }
  }

  // ---- R7 palette 对比度(已应用风格时) ----
  const style = options.style
  if (style !== undefined) {
    const styleName = style.name !== undefined && style.name !== '' ? `「${style.name}」` : ''
    const textRatio = contrastRatio(style.palette.primary, style.palette.bg)
    if (textRatio < CONTRAST_AA_LARGE) {
      findings.push({
        id: 'palette-contrast',
        level: 'error',
        title: '风格主色对比度不足',
        detail: `当前风格${styleName}主色×背景对比仅 ${fmt(textRatio)}:1,低于 WCAG 最低 ${CONTRAST_AA_LARGE}:1,烧录字幕与正文在此风格上几乎不可读。建议更换高对比风格,或给字幕加深色底/描边。`,
      })
    } else if (textRatio < CONTRAST_AA) {
      findings.push({
        id: 'palette-contrast',
        level: 'warn',
        title: '风格主色对比度偏低',
        detail: `当前风格${styleName}主色×背景对比 ${fmt(textRatio)}:1,低于 AA 标准 ${CONTRAST_AA}:1(大字号粗体可放宽至 3:1)。小字号信息会看不清,建议加深文字色或加字幕底。`,
      })
    }
    const lowAccents = style.palette.accent
      .map((hex, index) => ({ hex, index, ratio: contrastRatio(hex, style.palette.bg) }))
      .filter((entry) => entry.ratio < CONTRAST_AA_LARGE)
    if (lowAccents.length > 0) {
      const list = lowAccents.map((entry) => `${entry.hex}(${fmt(entry.ratio)}:1)`).join('、')
      findings.push({
        id: 'palette-accent-contrast',
        level: 'info',
        title: '强调色非文本对比不足',
        detail: `强调色 ${list} 相对背景低于非文本 3:1(WCAG 1.4.11),图表数据标记与图标在背景上会看不清。建议调亮/调暗强调色拉开亮度差。`,
      })
    }
  }

  // ---- R16 适老提示(大众受众 + 全片口播语速偏快) ----
  if (audience === 'general' && speakingSec > 0) {
    const avgCps = speakingUnits / speakingSec
    if (avgCps > ELDERLY_TRIGGER_CPS) {
      findings.push({
        id: 'elderly-pace',
        level: 'info',
        title: '语速偏快,建议适老档',
        detail: `全片口播语速约 ${fmt(avgCps)} 字/秒,高于适老舒适区(≤4 字/秒,中文舒适区下沿)。老年观众对快语速的理解会断崖式下降,建议提供慢速档:语速 ≤4 字/秒、字幕 ≤7 字/秒、BGM 相对人声再让 3-6dB。`,
      })
    }
  }

  findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || (a.shotSequence ?? 0) - (b.shotSequence ?? 0))

  const errorCount = findings.filter((finding) => finding.level === 'error').length
  const warnCount = findings.filter((finding) => finding.level === 'warn').length
  const infoCount = findings.filter((finding) => finding.level === 'info').length
  const riskShotCount = new Set(
    findings
      .filter((finding) => finding.level !== 'info' && finding.shotSequence !== undefined)
      .map((finding) => finding.shotSequence),
  ).size

  const stats: A11yStats = {
    score: Math.max(0, Math.min(100, Math.round(100 - 15 * errorCount - 6 * warnCount - 2 * infoCount))),
    riskShotCount,
    errorCount,
    warnCount,
    infoCount,
    shotCount: shots.length,
    maxCps: round1(maxCps),
  }

  return { findings, stats }
}
