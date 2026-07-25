/**
 * 接缝校验器（纯函数 lint）。
 * 规则来源：docs/research/2026-07-20-转场科学调研.md §2 矢量规范 / §4 反模式 / §5.1；
 * 主体规则（hero-* 与 multi-hero-prompt）依据：match cut 依赖"共享主体贯穿缝两侧"（School of Motion《The Power of
 * Match Cuts》、Boris FX match cut 定义）、Walter Murch 的 eye trace（观众视线在切点前后应落在同一注意锚点）、
 * 动效视觉层级"每屏只允许一个焦点，其余元素降级为辅助"（Art of Style Frame 视觉层级六课）。
 * 蒙太奇意图升级（buildSeamStats / intent-monotone / fancy-run / audio-bridge-opportunity /
 * impact-needs-sync / zoom-chain / suggestSeamUpgrade）依据：
 * - Walter Murch《In the Blink of an Eye》Rule of Six——剪切动机排序 情绪 51% > 故事 23% > 节奏 10%
 *   > 视线 7% > 二维平面 5% > 三维空间 4%：转场首先回答叙事关系（情绪与故事），炫技属于只占 10% 的节奏层；
 * - J/L cut 适用场景（Adobe《J cuts and L cuts》、Boris FX 剪辑指南）：J 桥=下一段声音先行，
 *   制造期待/引入新场景，天然适配因果与揭示类接缝；L 桥=上一段声音滞后，留余韵/看反应；
 * - match on action 操作定义（Wikipedia "Cutting on action"）：切点两侧共享同一连续动作/主体，
 *   冲击型切点要有能量事件（音效锚点）承接，否则动作桥断裂泄力。
 * 违反不阻断生成，只产出告警清单供 UI 与 AI 自检消费。
 */
import type { MotionVector, Project, SeamIntent, SeamSpec, Shot } from '@/lib/contracts'

export type SeamLintLevel = 'error' | 'warning' | 'info'

export type SeamLintIssue = {
  level: SeamLintLevel
  rule: string
  /** 缝的索引 = 前镜在 shots 里的下标；镜头级/全片级规则为 -1 */
  seamIndex: number
  shotId: string
  /** 镜头级规则（如 multi-hero-prompt）标记所属镜头下标 */
  shotIndex?: number
  message: string
  /** 可直接复制的修复文本（如：把跨镜元素名补进画面提示词） */
  suggestion?: string
}

export type SeamLintOptions = {
  /** 运动库全部预设 id；提供时校验 seam.presetId / transitionOut 的引用有效性 */
  presetIds?: Iterable<string>
}

const FPS = 30
/** 花式转场（非硬切）预算：每分钟上限 */
const FANCY_PER_MINUTE = 2
const FLASH_CUT_MAX = 3
const DISSOLVE_MAX_FRAMES = 60
const SAME_DIRECTION_MAX_DEG = 30
const COLLISION_MIN_DEG = 150
const GRAY_ZONES: Array<[number, number]> = [
  [30, 60],
  [120, 150],
]

const HARD_CUT_IDS = new Set(['trn-hard-cut', ''])
const DISSOLVE_IDS = new Set(['trn-defocus-dissolve', 'trn-fade'])

/** 甩镜族（水平/纵向/滚转/相机甩）：共用"甩动段 8-16 帧"的时长纪律与频率配额 */
const WHIP_FAMILY = new Set(['trn-whip-pan', 'trn-whip-tilt', 'cam-whip-pan', 'cam-roll-whip'])
/**
 * 甩动段重叠帧上限：8-16 帧（典型 10 帧=切点前 5 后 5，shot-transitions E／转场科学调研 T6）。
 * 超过 16 帧糊不透——"速度没有证据"；急刹款的 ease-out 长尾（≈48 帧）属于后镜入场坡，不占缝重叠窗。
 */
const WHIP_MAX_OVERLAP_FRAMES = 16
/** 同一转场技法（非硬切）连续重复判机械的最小缝数——转场也要克制 */
const TRANSITION_STREAK_MIN = 3

/** 蒙太奇节奏：连续同意图（非 sequence）判语法单调的最小缝数 */
const INTENT_MONOTONE_MIN = 4
/** 连续花式转场（非硬切/叠化类）判堆料的最小缝数 */
const FANCY_RUN_MIN = 3
/** 连续放大细节判失去全局参照的最小缝数 */
const ZOOM_CHAIN_MIN = 2

/**
 * 接缝意图中文名（与 seam-meta 的 SEAM_INTENT_LABELS 保持一致；此处独立一份，
 * 让 lint 层不反向依赖 UI 层）。Record<SeamIntent, …> 由编译器保证 12 种全覆盖。
 */
export const SEAM_INTENT_TEXT: Record<SeamIntent, string> = {
  sequence: '顺承',
  parallel: '并列',
  contrast: '转折',
  'zoom-in-detail': '放大细节',
  'zoom-out-context': '拉远全局',
  'time-passage': '时间流逝',
  'time-compress': '时间压缩',
  'cause-effect': '因果',
  analogy: '类比',
  chapter: '章节',
  reveal: '揭示',
  impact: '爆点',
}

/** 画面提示词里的主体声明标记（与"构图体检"三段式约定一致，全/半角冒号都算） */
const HERO_MARKER_PATTERN = /主[体角][:：]/g
/** 主体标记后的短语（截到第一个标点为止），供主体交接链首镜取名 */
const HERO_PHRASE_PATTERN = /主[体角][:：]\s*([^，。、,;；.!?！？\n]{1,24})/

const SPEED_ORDER: Record<string, number> = { static: 0, slow: 1, medium: 2, fast: 3 }

function transitionIdOf(shot: Shot): string {
  const motion = shot.motion
  if (!motion) return ''
  if (motion.seam?.presetId) return motion.seam.presetId
  return motion.transitionOut ?? ''
}

function isFancy(presetId: string): boolean {
  return !HARD_CUT_IDS.has(presetId)
}

/** 两矢量夹角差（0-180） */
export function vectorAngleDiff(a: MotionVector, b: MotionVector): number | undefined {
  if (typeof a.angle !== 'number' || typeof b.angle !== 'number') return undefined
  const raw = Math.abs(a.angle - b.angle) % 360
  return raw > 180 ? 360 - raw : raw
}

function speedGap(a: MotionVector, b: MotionVector): number {
  return Math.abs((SPEED_ORDER[a.speed] ?? 2) - (SPEED_ORDER[b.speed] ?? 2))
}

export function lintSeams(project: Pick<Project, 'shots'>, options: SeamLintOptions = {}): SeamLintIssue[] {
  const issues: SeamLintIssue[] = []
  const shots = project.shots

  // 镜头级：一屏声明多个主体（与"构图体检"的三段式「主体:」标记约定呼应）。
  // 动效视觉层级铁律：每一时刻只允许一个视觉焦点，两个焦点互相稀释，观众首次注视（约 200ms）谁也赢不了。
  for (let i = 0; i < shots.length; i += 1) {
    const markers = shots[i].visualPrompt.match(HERO_MARKER_PATTERN)
    if (markers && markers.length >= 2) {
      issues.push({
        level: 'warning',
        rule: 'multi-hero-prompt',
        seamIndex: -1,
        shotIndex: i,
        shotId: shots[i].id,
        message: `第 ${i + 1} 镜画面提示词声明了 ${markers.length} 个主体（「主体:/主角:」标记出现 ${markers.length} 次）：一屏只能有一个视觉焦点，其余元素应降级为辅助`,
        suggestion: '只保留一个「主体:」声明，把其余元素改写进辅助/背景描述',
      })
    }
  }

  if (shots.length < 2) return issues

  const knownPresetIds = options.presetIds ? new Set(options.presetIds) : undefined
  const totalSec = shots.reduce((sum, shot) => sum + (shot.durationSec || 0), 0)
  let fancyCount = 0
  let flashCount = 0
  let prevFancyId = ''

  for (let i = 0; i < shots.length - 1; i += 1) {
    const shot = shots[i]
    const next = shots[i + 1]
    const seam = shot.motion?.seam
    const presetId = transitionIdOf(shot)
    const push = (level: SeamLintLevel, rule: string, message: string, suggestion?: string) => {
      issues.push({ level, rule, seamIndex: i, shotId: shot.id, message, ...(suggestion ? { suggestion } : {}) })
    }

    // 预设引用有效性：seam.presetId / transitionOut 指向的转场预设必须真实存在（typo 会让渲染器静默回退）
    if (knownPresetIds && presetId && !HARD_CUT_IDS.has(presetId) && !knownPresetIds.has(presetId)) {
      push(
        'error',
        'preset-not-found',
        `转场预设「${presetId}」在运动库中不存在（${seam?.presetId ? 'seam.presetId' : 'transitionOut'} 疑似笔误），渲染器会静默回退为默认转场`,
      )
    }

    if (isFancy(presetId)) {
      fancyCount += 1
      if (prevFancyId && prevFancyId === presetId) {
        push('warning', 'no-consecutive-same-fancy', `同种花式转场 ${presetId} 连续出现在相邻两条缝`)
      }
      prevFancyId = presetId
    } else {
      prevFancyId = ''
    }
    if (presetId === 'trn-flash-cut') flashCount += 1

    // 矢量守恒：前镜 exitVector vs 后镜 entranceVector
    const exitVec = shot.motion?.exitVector
    const entranceVec = next.motion?.entranceVector
    if (exitVec && entranceVec) {
      const diff = vectorAngleDiff(exitVec, entranceVec)
      const intent: SeamIntent | undefined = seam?.intent
      if (typeof diff === 'number') {
        if (diff >= COLLISION_MIN_DEG && intent !== 'contrast' && intent !== 'impact') {
          push(
            'error',
            'collision-needs-contrast',
            `矢量对撞（角度差 ${Math.round(diff)}°）只允许 intent=contrast/impact，当前 intent=${intent ?? '未声明'}`,
          )
        } else if (diff >= COLLISION_MIN_DEG && !seam?.sfx) {
          push('warning', 'collision-needs-sfx', '对撞矢量必须配重音音效（seam.sfx 为空）')
        } else if (GRAY_ZONES.some(([lo, hi]) => diff > lo && diff < hi)) {
          push(
            'warning',
            'vector-gray-zone',
            `矢量夹角 ${Math.round(diff)}° 落在 30-60°/120-150° 灰区，观感含糊：改为 ≤${SAME_DIRECTION_MAX_DEG}°（顺接）或 ≥${COLLISION_MIN_DEG}°（对撞）`,
          )
        }
        if (diff <= SAME_DIRECTION_MAX_DEG && speedGap(exitVec, entranceVec) > 1) {
          push('warning', 'relay-speed-mismatch', '同向接力两侧速度档相差超过一档（应相同或相邻）')
        }
      }
    }

    // overlapFrames 不得超过相邻任一镜头帧数（Remotion 硬性规则）
    if (seam?.overlapFrames && seam.overlapFrames > 0) {
      const maxOverlap = Math.min(shot.durationSec, next.durationSec) * FPS
      if (seam.overlapFrames > maxOverlap) {
        push(
          'error',
          'overlap-exceeds-shot',
          `overlapFrames=${seam.overlapFrames} 超过相邻镜头时长（上限 ${Math.floor(maxOverlap)} 帧）`,
        )
      }
    }

    // 叠化时长上限
    if (DISSOLVE_IDS.has(presetId) && seam?.overlapFrames && seam.overlapFrames > DISSOLVE_MAX_FRAMES) {
      push('warning', 'dissolve-too-long', `叠化 ${seam.overlapFrames} 帧超过 ${DISSOLVE_MAX_FRAMES} 帧（2s）上限，拖垮节奏`)
    }

    // 甩镜族时长上限：甩动段 8-16 帧才糊得透（shot-transitions E 甩 8 帧跨 1.5 屏、峰值速度 ≥300px/f）
    if (WHIP_FAMILY.has(presetId) && seam?.overlapFrames && seam.overlapFrames > WHIP_MAX_OVERLAP_FRAMES) {
      push(
        'warning',
        'whip-duration-overrun',
        `甩镜类转场 ${presetId} 的重叠窗 ${seam.overlapFrames} 帧超过 ${WHIP_MAX_OVERLAP_FRAMES} 帧上限——甩动段 8-16 帧（典型 10 帧）才糊得透，拖长即"速度没有证据"；急刹长尾属于后镜入场坡，不占缝重叠窗`,
        `把 overlapFrames 压回 8-${WHIP_MAX_OVERLAP_FRAMES} 帧；需要"刹车滑入"就让后镜用 ease-out 长尾入场（≤48 帧）并 hold 住落位`,
      )
    }

    // 声桥错位上限（schema 已限 2000，此处防未来放宽）
    if (seam?.audioBridge && seam.audioBridge.type !== 'none' && seam.audioBridge.offsetMs > 2000) {
      push('warning', 'audio-bridge-too-long', 'J/L 声桥错位超过 2000ms 会令观众困惑')
    }

    // carry 契约：跨镜元素必须同时出现在两镜画面提示词（设计文档里"只能靠自觉"的契约，在此变成规则）。
    // 主体感知报级（hero-orphan 并入本条）：涉及 hero 角色的元素缺失 = 主体交接落空，保持 error；
    // 纯 prop/background 的辅助元素缺失降为 warning——match cut 的成立靠"共享主体"，辅助元素断裂损失远小于主体断链。
    if (seam?.carryOver?.length) {
      const heroTargets: string[] = []
      for (const carry of seam.carryOver) {
        const element = carry.element.trim()
        if (!element) continue
        if (carry.toRole === 'hero') heroTargets.push(element)
        const inPrev = shot.visualPrompt.includes(element)
        const inNext = next.visualPrompt.includes(element)
        if (!inPrev || !inNext) {
          const missingSides = [!inPrev ? `第 ${i + 1} 镜` : '', !inNext ? `第 ${i + 2} 镜` : ''].filter(Boolean).join('与')
          const heroInvolved = carry.fromRole === 'hero' || carry.toRole === 'hero'
          const heroTail = carry.toRole === 'hero' && !inNext
            ? '；主体交接落空——下一镜宣称由它接任主角，画面提示词里却没有它'
            : ''
          push(
            heroInvolved ? 'error' : 'warning',
            'carry-element-missing',
            `跨镜元素「${element}」未同时出现在前后两镜的画面提示词（前镜:${inPrev ? '有' : '无'} 后镜:${inNext ? '有' : '无'}）——身份断裂，接力会退化成裸叠化${heroTail}`,
            `画面延续上一镜的「${element}」（同名同色同形），请把这段补进${missingSides}的画面提示词`,
          )
        }
      }

      // 主体唯一：一条缝只允许把一个元素立为下一镜主角（每一时刻画面主体只有一个，其余是辅助）
      if (heroTargets.length > 1) {
        push(
          'error',
          'hero-not-unique',
          `下一镜出现多个主角（${heroTargets.map((name) => `「${name}」`).join('、')}）：每一时刻画面主体只能有一个，观众的视线锚点无法同时落在两处`,
          '只保留一个 toRole=hero 的跨镜元素，把次要元素的 toRole 改为 prop 或 background',
        )
      }

      // 缩放意图下的主体交接应带尺寸变化：图形匹配切要求切点两侧位置/尺寸连续，缩放缝里 position 交接会显得主体"站着不动"
      if (seam.intent === 'zoom-in-detail' || seam.intent === 'zoom-out-context') {
        const zoomLabel = seam.intent === 'zoom-in-detail' ? '放大细节（zoom-in-detail）' : '拉远全局（zoom-out-context）'
        const wanted = seam.intent === 'zoom-in-detail' ? 'scale-up' : 'scale-down'
        for (const carry of seam.carryOver) {
          const element = carry.element.trim()
          if (!element || carry.toRole !== 'hero' || carry.transform !== 'position') continue
          push(
            'info',
            'hero-static-handoff',
            `主体「${element}」的交接 transform=position，但本缝意图是${zoomLabel}：主体应随缩放改变尺寸，纯位移会让缩放感落空`,
            `把「${element}」的 transform 改为 ${wanted}，让主体的尺寸变化与缩放意图一致`,
          )
        }
      }
    }

    // zoom 契约：缩放穿越必须有目标子框架
    if ((presetId === 'trn-zoom-through' || presetId === 'trn-infinite-zoom') && !seam?.zoomTarget) {
      push('warning', 'zoom-needs-target', `${presetId} 缺少 zoomTarget（前镜画面里必须存在窗/屏/圆框等次级画框）`)
    }

    // 声桥机会：因果/揭示类接缝是 J 桥（下一段声音先行）的最佳宿主——J cut 制造期待、引导观众进入下一镜
    if ((seam?.intent === 'cause-effect' || seam?.intent === 'reveal') && (!seam.audioBridge || seam.audioBridge.type === 'none')) {
      push(
        'info',
        'audio-bridge-opportunity',
        `本缝意图为${SEAM_INTENT_TEXT[seam.intent]}（${seam.intent}）却未配声音桥——因果/揭示类接缝配 J 桥（下一段声音先行）能制造期待，建议启用`,
        '把 seam.audioBridge 设为 type=J、offsetMs≈300-800ms，让下一镜的声音先行进入本镜结尾',
      )
    }

    // 爆点必配音效锚点：match on action 的冲击切靠切点上的能量事件承接，静音爆点等于自我拆台
    if (seam?.intent === 'impact' && !seam.sfx?.trim()) {
      push(
        'warning',
        'impact-needs-sync',
        '爆点（impact）接缝没有音效锚点（seam.sfx 为空），音画不同步会泄力——冲击切的能量要靠切点帧上的声音事件承接',
        '在 seam.sfx 填 impact/whoosh 类音效，峰值对齐切点帧',
      )
    }

    // 主体链断裂：上一条缝立起来的主角，在本缝既没被 carryOver 承接、下一镜画面提示词也不再提及——
    // 主角凭空蒸发，观众的视线锚点（eye trace）落空。优雅的做法是让它降级为辅助元素退场，再引入新主体。
    if (i >= 1 && seam?.carryOver?.length) {
      const prevSeam = shots[i - 1].motion?.seam
      const prevHeroes = (prevSeam?.carryOver ?? [])
        .map((carry) => (carry.toRole === 'hero' ? carry.element.trim() : ''))
        .filter(Boolean)
      if (prevHeroes.length > 0) {
        const currElements = seam.carryOver.map((carry) => carry.element.trim()).filter(Boolean)
        const chainAlive = prevHeroes.some((hero) => currElements.includes(hero))
        const allVanished = prevHeroes.every((hero) => !next.visualPrompt.includes(hero))
        if (!chainAlive && allVanished) {
          push(
            'info',
            'hero-chain-break',
            `主体链断裂：上一镜主角${prevHeroes.map((name) => `「${name}」`).join('、')}在本镜直接消失（本缝 carryOver 未承接，第 ${i + 2} 镜画面提示词也未再提及）——考虑让它降级为辅助元素退场（fromRole=hero→toRole=background）再引入新主体`,
            `在本缝 carryOver 加一条：element=「${prevHeroes[0]}」、fromRole=hero、toRole=background，让旧主角以配角身份退场，再把新主体立为 hero`,
          )
        }
      }
    }
  }

  // ---------- 蒙太奇节奏（跨缝 run 检测）：意图单调 / 花式连发 / 放大链 ----------
  // Murch 剪切动机排序：情绪 51% > 故事 23% > 节奏 10%——重复同一语法或连续炫技都是把宝押在 10% 的节奏层。
  const seamIntents: Array<SeamIntent | undefined> = []
  const seamFancyRun: boolean[] = []
  for (let i = 0; i < shots.length - 1; i += 1) {
    const presetId = transitionIdOf(shots[i])
    seamIntents.push(shots[i].motion?.seam?.intent)
    // 花式连发只统计"非硬切/叠化类"：叠化虽非硬切，但属于低调技法，不算炫技堆料
    seamFancyRun.push(isFancy(presetId) && !DISSOLVE_IDS.has(presetId))
  }
  const pushRun = (level: SeamLintLevel, rule: string, startIndex: number, message: string, suggestion?: string) => {
    issues.push({
      level,
      rule,
      seamIndex: startIndex,
      shotId: shots[startIndex].id,
      message,
      ...(suggestion ? { suggestion } : {}),
    })
  }

  let intentRunStart = 0
  for (let i = 1; i <= seamIntents.length; i += 1) {
    if (i < seamIntents.length && seamIntents[i] !== undefined && seamIntents[i] === seamIntents[intentRunStart]) continue
    const runLength = i - intentRunStart
    const intent = seamIntents[intentRunStart]
    if (intent && intent !== 'sequence' && runLength >= INTENT_MONOTONE_MIN) {
      pushRun(
        'info',
        'intent-monotone',
        intentRunStart,
        `第 ${intentRunStart + 1}-${i} 缝连续 ${runLength} 个${SEAM_INTENT_TEXT[intent]}（${intent}）意图，蒙太奇语法单调——同一种叙事关系连用会让观众预判下一步`,
        '把其中信息关系确实不同的缝改成更贴切的 intent（顺承/对比/因果各有技法族），只保留真正同构的关系',
      )
    }
    if (intent === 'zoom-in-detail' && runLength >= ZOOM_CHAIN_MIN) {
      pushRun(
        'info',
        'zoom-chain',
        intentRunStart,
        `第 ${intentRunStart + 1}-${i} 缝连续 ${runLength} 次放大细节（zoom-in-detail）同向推进——连续放大，观众会失去全局参照`,
        '在放大链末尾安排一次 zoom-out-context（拉远全局）回看全局，重建参照系',
      )
    }
    intentRunStart = i
  }

  // 转场技法克制：同一非硬切技法连续 ≥3 缝（含叠化——同技法三连即催眠，转场科学调研 §4"一集叠化三次以上"判例）
  const seamTechniques: string[] = []
  for (let i = 0; i < shots.length - 1; i += 1) seamTechniques.push(transitionIdOf(shots[i]))
  let streakStart = 0
  for (let i = 1; i <= seamTechniques.length; i += 1) {
    if (i < seamTechniques.length && seamTechniques[i] === seamTechniques[streakStart]) continue
    const runLength = i - streakStart
    const technique = seamTechniques[streakStart]
    if (technique && !HARD_CUT_IDS.has(technique) && runLength >= TRANSITION_STREAK_MIN) {
      pushRun(
        'warning',
        'transition-streak',
        streakStart,
        `第 ${streakStart + 1}-${i} 缝连续 ${runLength} 次使用同一转场技法 ${technique}——转场也要克制：同一技法连用观众会预判下一步，标点变成口头禅`,
        '只保留叙事动机最强的一处，其余改回 trn-hard-cut 或换族技法（见转场选型表同行备选）',
      )
    }
    streakStart = i
  }

  let fancyRunStart = -1
  for (let i = 0; i <= seamFancyRun.length; i += 1) {
    if (i < seamFancyRun.length && seamFancyRun[i]) {
      if (fancyRunStart < 0) fancyRunStart = i
      continue
    }
    if (fancyRunStart >= 0) {
      const runLength = i - fancyRunStart
      if (runLength >= FANCY_RUN_MIN) {
        pushRun(
          'warning',
          'fancy-run',
          fancyRunStart,
          `第 ${fancyRunStart + 1}-${i} 缝连续 ${runLength} 条缝都用花式转场——转场堆料：Murch 的剪切动机论中节奏只占 10%（情绪 51% > 故事 23% > 节奏 10%），连续炫技会稀释信息`,
          '把这段里说不出叙事关系的缝改回 trn-hard-cut，花式只留给最重要的一处',
        )
      }
      fancyRunStart = -1
    }
  }

  if (totalSec > 0) {
    const perMinute = fancyCount / (totalSec / 60)
    if (perMinute > FANCY_PER_MINUTE) {
      issues.push({
        level: 'warning',
        rule: 'fancy-budget',
        seamIndex: -1,
        shotId: '',
        message: `花式转场 ${fancyCount} 次 ≈ ${perMinute.toFixed(1)} 次/分钟，超过预算 ${FANCY_PER_MINUTE} 次/分钟——默认应是硬切（≥60% 接缝）`,
      })
    }
  }
  if (flashCount > FLASH_CUT_MAX) {
    issues.push({
      level: 'warning',
      rule: 'flash-cut-budget',
      seamIndex: -1,
      shotId: '',
      message: `trn-flash-cut 全片使用 ${flashCount} 次，超过 ${FLASH_CUT_MAX} 次上限（且必须对应内容能量尖峰）`,
    })
  }
  return issues
}

// ---------- 主体交接链（纯展示数据，供接缝体检的链视图消费） ----------

export type HeroChainNode = {
  /** 镜头下标（0 起） */
  shotIndex: number
  shotId: string
  /** 本镜主体名；空串 = 未声明 */
  hero: string
  /** 主体名来源：seam=上一条缝的 toRole=hero 交接；prompt=画面提示词「主体:」声明；none=未声明 */
  heroSource: 'seam' | 'prompt' | 'none'
}

export type HeroChainLink = {
  /** 缝索引 = 前镜下标 */
  seamIndex: number
  /** handoff=hero 有 carryOver 承接；break=断链 */
  status: 'handoff' | 'break'
  /** 悬停说明 */
  note: string
}

export type HeroChain = {
  nodes: HeroChainNode[]
  links: HeroChainLink[]
  /** 全片是否配置过任何接缝契约（false 时 UI 显示引导文案） */
  hasSeamData: boolean
}

function firstHeroOf(seam: Shot['motion']['seam']): string {
  for (const carry of seam?.carryOver ?? []) {
    if (carry.toRole === 'hero' && carry.element.trim()) return carry.element.trim()
  }
  return ''
}

function heroPhraseOf(visualPrompt: string): string {
  const matched = visualPrompt.match(HERO_PHRASE_PATTERN)
  return matched ? matched[1].trim() : ''
}

/**
 * 按镜头顺序构建主体交接链：每镜的主体名取上一条缝里 toRole=hero 的交接元素，
 * 没有交接时回退到本镜画面提示词的「主体:」声明；相邻镜的连线标记交接完好/断链。
 */
export function buildHeroChain(project: Pick<Project, 'shots'>): HeroChain {
  const shots = project.shots
  const nodes: HeroChainNode[] = shots.map((shot, index) => {
    const seamHero = index > 0 ? firstHeroOf(shots[index - 1].motion?.seam) : ''
    if (seamHero) return { shotIndex: index, shotId: shot.id, hero: seamHero, heroSource: 'seam' }
    const promptHero = heroPhraseOf(shot.visualPrompt)
    if (promptHero) return { shotIndex: index, shotId: shot.id, hero: promptHero, heroSource: 'prompt' }
    return { shotIndex: index, shotId: shot.id, hero: '', heroSource: 'none' }
  })

  const links: HeroChainLink[] = []
  for (let i = 0; i < shots.length - 1; i += 1) {
    const seam = shots[i].motion?.seam
    const hero = firstHeroOf(seam)
    if (hero) {
      links.push({ seamIndex: i, status: 'handoff', note: `交接完好：「${hero}」由第 ${i + 1} 镜交接为第 ${i + 2} 镜的主角` })
      continue
    }
    const note = !seam
      ? `断链：第 ${i + 1} 镜未配置接缝契约（seam），主体没有交接给下一镜`
      : (seam.carryOver?.length ?? 0) === 0
        ? `断链：第 ${i + 1} 镜的接缝没有 carryOver 跨镜元素，主体没有交接给下一镜`
        : `断链：第 ${i + 1} 镜的 carryOver 没有把任何元素立为下一镜主角（toRole=hero）`
    links.push({ seamIndex: i, status: 'break', note })
  }

  return {
    nodes,
    links,
    hasSeamData: shots.some((shot) => Boolean(shot.motion?.seam)),
  }
}

// ---------- 蒙太奇意图覆盖统计（纯展示数据，供接缝体检顶部统计条消费） ----------

export type SeamStats = {
  /** 缝总数 = 镜头数 − 1（不足两镜为 0） */
  totalSeams: number
  /** 声明了 intent 的缝数 */
  intentDeclared: number
  /** 意图覆盖率 0-1（无缝时为 0）；<0.4 时 UI 提示"转场只是装饰而非论证" */
  intentCoverage: number
  /** 12 种意图各自的缝数（键恒全 12 种，未用为 0） */
  intentDistribution: Record<SeamIntent, number>
  /** 花式转场（非硬切）缝数与占比 */
  fancyCount: number
  fancyRatio: number
  /** 声音桥使用数：J=下一段声音先行 / L=上一段声音滞后 */
  audioBridgeJ: number
  audioBridgeL: number
  /** 配置了 carryOver 跨镜元素的缝数与使用率 */
  carryOverUsed: number
  carryOverRate: number
}

/** 全片接缝的蒙太奇意图覆盖统计：Murch 排序里情绪与故事占 74%，意图声明就是接缝的"故事层"表态 */
export function buildSeamStats(project: Pick<Project, 'shots'>): SeamStats {
  const shots = project.shots
  const totalSeams = Math.max(0, shots.length - 1)
  const intentDistribution = Object.fromEntries(
    (Object.keys(SEAM_INTENT_TEXT) as SeamIntent[]).map((intent) => [intent, 0]),
  ) as Record<SeamIntent, number>

  let intentDeclared = 0
  let fancyCount = 0
  let audioBridgeJ = 0
  let audioBridgeL = 0
  let carryOverUsed = 0
  for (let i = 0; i < totalSeams; i += 1) {
    const seam = shots[i].motion?.seam
    if (seam?.intent) {
      intentDeclared += 1
      intentDistribution[seam.intent] += 1
    }
    if (isFancy(transitionIdOf(shots[i]))) fancyCount += 1
    if (seam?.audioBridge?.type === 'J') audioBridgeJ += 1
    if (seam?.audioBridge?.type === 'L') audioBridgeL += 1
    if ((seam?.carryOver?.length ?? 0) > 0) carryOverUsed += 1
  }

  return {
    totalSeams,
    intentDeclared,
    intentCoverage: totalSeams > 0 ? intentDeclared / totalSeams : 0,
    intentDistribution,
    fancyCount,
    fancyRatio: totalSeams > 0 ? fancyCount / totalSeams : 0,
    audioBridgeJ,
    audioBridgeL,
    carryOverUsed,
    carryOverRate: totalSeams > 0 ? carryOverUsed / totalSeams : 0,
  }
}

// ---------- 每缝意图建议（未声明 intent 的缝 → 依两镜叙事角色查映射表） ----------

/** 叙事角色中文名（science 扩展的宽容视图：未知角色回退原文，不依赖 science schema） */
const ROLE_TEXT: Record<string, string> = {
  hook: '钩子',
  problem: '认知缺口',
  explain: '解释',
  analogy: '类比',
  evidence: '证据',
  summary: '总结',
  cta: '行动引导',
}

const roleLabelOf = (role: string) => (role ? ROLE_TEXT[role] ?? role : '未声明')

/** 宽容读取镜头叙事角色：science 属并行迭代中的可选扩展，字段缺失/形态不符一律按空处理，绝不抛错 */
function narrativeRoleOf(shot: Shot): string {
  const science: unknown = (shot as { science?: unknown }).science
  if (!science || typeof science !== 'object') return ''
  const role = (science as Record<string, unknown>).narrativeRole
  return typeof role === 'string' ? role.trim() : ''
}

export type SeamIntentSuggestionRule = {
  /** 前镜叙事角色；省略 = 任意 */
  from?: string
  /** 后镜叙事角色；省略 = 任意 */
  to?: string
  intent: SeamIntent
  reason: string
}

/**
 * 叙事角色对 → 建议意图映射表（自上而下首条命中生效：配对精确规则在前，单侧通配在后）。
 * 依据科普叙事骨架 hook→problem→explain→analogy→evidence→summary/cta 的相邻关系语义。
 */
export const SEAM_INTENT_SUGGESTION_RULES: SeamIntentSuggestionRule[] = [
  { from: 'explain', to: 'evidence', intent: 'cause-effect', reason: '解释→证据是论证链：先讲机制再上数据，因果缝还可配 J 桥让证据的声音先行' },
  { from: 'problem', to: 'explain', intent: 'reveal', reason: '认知缺口→解释是揭示答案的时刻' },
  { from: 'hook', to: 'problem', intent: 'reveal', reason: '钩子抛出后揭开真正的认知缺口' },
  { from: 'evidence', to: 'evidence', intent: 'parallel', reason: '多组证据并列陈列，同权重对照' },
  { from: 'explain', to: 'explain', intent: 'sequence', reason: '连续解释顺承推进，一步接一步' },
  { to: 'analogy', intent: 'analogy', reason: '进入类比镜头：本体→喻体的映射切，让对应关系一眼可见' },
  { to: 'summary', intent: 'chapter', reason: '进入总结段，章节缝立起结构边界' },
  { to: 'cta', intent: 'chapter', reason: '进入行动引导收束段，章节缝立起结构边界' },
  { from: 'analogy', intent: 'analogy', reason: '离开类比镜头：喻体→本体收束映射' },
]

export type SeamUpgradeSuggestion = {
  intent: SeamIntent
  /** 建议意图的中文名 */
  intentLabel: string
  /** 建议依据（两镜叙事角色 + 规则理由） */
  reason: string
  /** 一键复制文本（体检对话框保持只读，复制后由用户粘进镜头运动设计） */
  copyText: string
}

/**
 * 对未声明 intent 的缝给出建议意图：宽容读取前后两镜的 science.narrativeRole 查映射表。
 * 已声明 intent 的缝与查不到角色/映射的缝返回 undefined——建议只补空白，不推翻人工声明。
 */
export function suggestSeamUpgrade(
  seam: SeamSpec | undefined,
  prevShot: Shot,
  nextShot: Shot,
): SeamUpgradeSuggestion | undefined {
  if (seam?.intent) return undefined
  const fromRole = narrativeRoleOf(prevShot)
  const toRole = narrativeRoleOf(nextShot)
  if (!fromRole && !toRole) return undefined
  const rule = SEAM_INTENT_SUGGESTION_RULES.find(
    (candidate) => (!candidate.from || candidate.from === fromRole) && (!candidate.to || candidate.to === toRole),
  )
  if (!rule) return undefined
  const intentLabel = SEAM_INTENT_TEXT[rule.intent]
  const reason = `前镜「${roleLabelOf(fromRole)}」→ 后镜「${roleLabelOf(toRole)}」：${rule.reason}`
  return {
    intent: rule.intent,
    intentLabel,
    reason,
    copyText: `建议 seam.intent=${rule.intent}（${intentLabel}）——${reason}`,
  }
}

export type SeamUpgradeHint = SeamUpgradeSuggestion & {
  /** 缝索引 = 前镜在 shots 里的下标 */
  seamIndex: number
  shotId: string
}

/** 全片扫描：为每条未声明意图的缝生成建议 chip 数据（查不到映射的缝静默跳过） */
export function buildSeamUpgradeHints(project: Pick<Project, 'shots'>): SeamUpgradeHint[] {
  const hints: SeamUpgradeHint[] = []
  for (let i = 0; i < project.shots.length - 1; i += 1) {
    const shot = project.shots[i]
    const suggestion = suggestSeamUpgrade(shot.motion?.seam, shot, project.shots[i + 1])
    if (suggestion) hints.push({ seamIndex: i, shotId: shot.id, ...suggestion })
  }
  return hints
}

// ---------- 转场选型决策表（shotcraft 镜头卡精读 + 转场科学调研的知识落地） ----------
// 知识出处（source 字段用简称，全称见 docs/research/2026-07-20-转场选型表落地.md）：
// - shot-transitions（镜头交棒六式，B 组精读 S-1）：白闪/穿暗场/虚焦/黑场字卡/甩镜/穿窗按能量落差选型；
//   "转场帧数从相邻镜头预算划"“转场不叠加，一缝一式"；
// - transition-hidden-cut（藏切三式，S-4）：前景遮挡横扫 14f + 三层糊 + ±40px 带风推挤；对撞开屏三件套同帧起跑；
//   暖色漏光 27f 爬升/43f 收敛——藏切的命门是"遮挡物必须真的全遮"；
// - transition-travel（穿越两式，S-5）：共享元素归位 25f 三属性同一进度 p、过冲 ≤3%、落座提亮 5f；字腔穿越 scale=28^t；
// - wipe-transitions（几何擦除，S-6）：边界必须带亮线（四层配方）、时钟扫描纯 linear、擦完摘罩；
// - page-turn-transitions（整页体块，A-7）：体块转场全片 ≤2 次、两端 ≥30f 静止、ease-in 让位；
// - print-texture-transitions（墨渗揭示，A-8）：feTurbulence 渗边 55-80f 慢转场，介质系同片 ≤2 次；
// - tear-streak-transitions（撕裂转场，B-14）：条带不碎块、硬切藏在抖动衰减中，仅限故障/断裂语义；
// - circle-match-iris（圆心匹配光圈，A 组精读）：两景的圆严格同心、接圆发生在扩张约 40% 进度、定睛脉冲先行；
// - line-carry-transition（线条接力，A 组精读·S 级）：一条线牵着镜头进新场景——线速=镜头速、笔头钉屏约 78%、
//   起点必须是已有图形的自然延伸、全片 ≤1 次（"元素跟随转场"的旗舰判例）；
// - 转场科学调研（trn 系 T1-T19 技法契约）：§2 矢量规范 / §3 意图→技法映射 / §4 反模式。

export type TransitionCandidate = {
  /** 库内运动预设 id（motion-seeds / transition-grammar 注册的真实 id，可通过 preset-not-found 校验） */
  technique: string
  /** 技法中文名 */
  label: string
  /** 提示词速查用的一句话参数钩子（时长帧数/方向/契约关键点） */
  brief: string
  /** 完整关键参数：时长帧数/缓动/方向连续性要求（供 UI 与文档消费） */
  params: string
  /** 禁忌清单 */
  forbidden: string[]
  /** 知识出处（卡名/调研章节） */
  source: string
}

export type TransitionSelectionRow = {
  /** 语义关系中文名（与 SEAM_INTENT_TEXT 一致） */
  relationLabel: string
  /** 场景语义关系的自然语言描述（同主体延续/主题切换/时间跳跃/因果推进…） */
  relationHint: string
  /** 推荐候选，按优先级降序（2-3 个） */
  candidates: TransitionCandidate[]
  /** 本关系整体禁忌（一句话，随选型表进 AI 提示词） */
  avoid: string
  /** 补充注（风格化替代等），可空 */
  note: string
}

/**
 * 两条世界级通则（凌驾选型表所有行）：
 * 1. 运动方向连续性——前一镜出口方向 = 后一镜入口方向；
 * 2. 元素跟随转场——一条线/一个元素跨越两镜承接视线。
 */
export const TRANSITION_UNIVERSAL_RULES: readonly string[] = [
  '方向连续性：前一镜出口方向=后一镜入口方向（exitVector 与 entranceVector 角度差 ≤30°、速度档相同或相邻）；对撞 150-180° 仅限转折/爆点且必配重音——出与入同向、速度曲线连续，是"同一条 take"错觉的地基（shot-transitions B 式／转场科学调研 §2）',
  '元素跟随：有共享元素的缝优先让它承接视线——前镜的主角变成后镜的道具/背景（carryOver），或一条线跨越两镜牵着观众走过去（line-carry：线速=镜头速、起点必须是已有图形的自然延伸、全片 ≤1 次）；观众的眼睛不离开承接物，就感觉不到"切"（line-carry-transition／转场科学调研 T14）',
  '预算纪律：默认硬切（≥60% 接缝）；花式转场 ≤2 次/分钟；同一技法连续 ≥3 缝即机械重复；转场帧数从相邻镜头预算划，不凭空加（shot-transitions 判例／转场科学调研 §4）',
]

/**
 * 转场选型决策表：语义关系（= seam.intent，Record 键由编译器保证 12 种全覆盖）→ 候选技法。
 * 行内候选按优先级降序；suggestTransition 会按两镜实况（元素重叠度/能量/矢量）动态调序。
 */
export const TRANSITION_SELECTION_TABLE: Record<SeamIntent, TransitionSelectionRow> = {
  sequence: {
    relationLabel: '顺承',
    relationHint: '同主体延续/空间相邻推进',
    candidates: [
      {
        technique: 'trn-hard-cut',
        label: '硬切踩点',
        brief: '0帧，切点踩句读；峰速切或静止切≥8帧',
        params: '转场本体 0 帧；切点对齐台词句读或音乐重拍（±2 帧）；切点速度二选一：峰速切（两侧 3 帧内速度 ≥峰值 60%）或静止切（前镜完全 settle ≥8 帧）；后镜兴趣点落在前镜视线落点 ±15% 画幅内（eye-trace）',
        forbidden: ['在元素减速中途切（速度 20-60% 峰值区间，打断感最强）', '切点与句读错位 >3 帧'],
        source: '转场科学调研 T1／shot-transitions',
      },
      {
        technique: 'trn-push',
        label: '推移接力',
        brief: '12-20帧同矢量刚体推移，方向=叙事前进向',
        params: '12-20 帧（400-670ms）power3.inOut；两景作为一个刚体平面同矢量同速移动；推移方向=该段叙事前进方向且与前镜内部元素动线不打架；接缝可带 40px 渐变阴影（物理接触证据）',
        forbidden: ['连续两次反向推移（来回横跳）', '两景速度不一致（露出"两张卡片"感）'],
        source: '转场科学调研 T8／bottom-push-stack-wipe',
      },
      {
        technique: 'trn-match-action',
        label: '动作衔接切',
        brief: '动作1/3处切，后镜同相位续，速度比0.8-1.25',
        params: '0 帧硬切；前镜动作进行到约 1/3 处切出，后镜从同一动作相位继续；速度比 0.8-1.25；出画侧与入画侧相对（左出→右入，运动方向不变）',
        forbidden: ['动作在前镜已完成又在后镜重来一遍（结巴）', '两侧速度差 >1.5×'],
        source: '转场科学调研 T2',
      },
    ],
    avoid: '叠化（错误的时间语义）',
    note: '',
  },
  parallel: {
    relationLabel: '并列',
    relationHint: '主题切换/同级并置列举',
    candidates: [
      {
        technique: 'trn-push',
        label: '推移接力',
        brief: '方向全片恒定，每项同式重复成节奏骨架',
        params: '12-20 帧；列举各项用同一方向、同一式重复——方向恒定是骨架感来源，换章推入可登记为固定中能量拍点',
        forbidden: ['中途换方向（节拍器散架）', '每项换不同花样（转场动物园）'],
        source: '转场科学调研 §3／bottom-push-stack-wipe',
      },
      {
        technique: 'trn-whip-pan',
        label: '甩镜转场',
        brief: '甩8-16帧双向速度必须匹配、刹车帧必须hold',
        params: '甩动段 8-16 帧（典型 10 帧=切点前 5 后 5）；双侧甩动方向一致（角度差 ≤15°）且双向速度必须匹配（切点两侧模糊量级相同）、亮度接近；两端 hold ≥20 帧；急刹款前 70% 路程用 30% 时间、长尾 ease-out ≈48 帧且刹车帧必须 hold 住落位（长尾 >60 帧偷走后镜入场）',
        forbidden: ['无模糊裸甩（速度没有证据）', '双侧方向相反或速度不匹配（业余感）', '一分钟连甩 ≥3 次', '刹车不落定就起下一动作'],
        source: 'shot-transitions E／WhipPanReal·WhipBrakeReal／转场科学调研 T6',
      },
      {
        technique: 'trn-splitslide-panel',
        label: '分屏条带推移',
        brief: '条带2-4错峰2-4帧，列举/结构点题',
        params: '旧景裂成 2-4 条平行条带，相邻反向或同向错峰 66-133ms（2-4 帧）滑出；ease-in 让位（滑出加速才是"让位"）；条带数与叙事数字对应时优先取该数',
        forbidden: ['条带 >4（百叶窗 PPT 感）', '与 trn-push 相邻连用（同族推移语法口吃）'],
        source: 'transition-grammar／page-turn-transitions B',
      },
    ],
    avoid: '每项换不同花样；同族推移相邻连用',
    note: '',
  },
  contrast: {
    relationLabel: '转折',
    relationHint: '对比并置/立场反转',
    candidates: [
      {
        technique: 'trn-hard-cut',
        label: '对撞硬切',
        brief: '对撞150-180°硬切+重音sfx同帧',
        params: '0 帧硬切+矢量对撞（前后矢量角度差 150-180°、速度比 ≈1.0）+重音音效与切点同帧——对撞是唯一合法的方向翻转，必须有转折叙事动机',
        forbidden: ['无叙事动机的对撞（观众大脑当机）', '不配重音音效（能量泄力）'],
        source: '转场科学调研 §2·§3',
      },
      {
        technique: 'trn-flip-card',
        label: '卡面翻转',
        brief: '翻转12-24帧90°侧棱藏切，两面语义成对',
        params: '绕垂直/水平轴翻转 12-24 帧；transformPerspective 800-1200px；90° 侧棱窗 1-2 帧=切换帧；两面必须语义成对（问题/答案、表象/真相、before/after）；侧棱高光峰值钉在 90°',
        forbidden: ['两面内容无对偶关系（只是花哨换图）', '翻转超过 180°（转圈炫技）', '无 perspective 的纯压扁（假 3D 纸片感）'],
        source: 'transition-grammar trn-flip-card／card-flip-reveal／page-turn-transitions A',
      },
      {
        technique: 'trn-flash-cut',
        label: '对撞开屏闪切',
        brief: 'VS对撞开屏，白闪三件套同帧起跑',
        params: '左右两半屏对撞撞合、撞击帧即切点；三件套严格同帧起跑：白闪 0.9→0 共 3 帧 + shake 12px·e^(−t/1.6) 5 帧收干 + 字块 back(2.6) 6 帧——错开一帧就散',
        forbidden: ['三件套错帧 ≥1 帧', '对比/对阵语义之外滥用（去掉 VS 就退化成斜缝 wipe）'],
        source: 'transition-hidden-cut B／转场科学调研 T17',
      },
    ],
    avoid: '任何柔和叠化（软技法消解转折的锋利）',
    note: '',
  },
  'zoom-in-detail': {
    relationLabel: '放大细节',
    relationHint: '空间纵深切入/总览→详情',
    candidates: [
      {
        technique: 'trn-zoom-through',
        label: '缩放穿越',
        brief: '10-15帧穿入zoomTarget子框架，窗与窗内景同一t',
        params: '单段 10-15 帧（穿窗全程 40-45 帧）；前镜必须存在 zoomTarget 次级画框（窗/屏/圆框/放大镜）；窗几何与窗内景同一个进度 t 驱动，窗内新景从 ≈0.42 反向补偿长到 1；纵深款窗内只 2 层视差（0.08/0.3、不加 blur）；穿完真停 ≥30 帧读清新景',
        forbidden: ['对空放大（没有目标子框架）', '窗内塞无关场景（沦为花哨擦除）', '放大后又叠滑动（复合失焦）'],
        source: 'shot-transitions F／PortalWipeV2／转场科学调研 T12',
      },
      {
        technique: 'trn-match-carry',
        label: '共享元素接力',
        brief: '小图标scale-up成后镜主角，12-24帧',
        params: '前镜小元素 12-24 帧位移+缩放成后镜主角；transform=scale-up 与缩放语义一致；缩放比 ≤6×（更大改用缩放穿越）',
        forbidden: ['接力途中偷换元素样式（身份断裂）'],
        source: '转场科学调研 T14',
      },
    ],
    avoid: '推移（丢失空间从属关系）；连续放大 ≥3 级不回看全局',
    note: '多级尺度阶梯（原子→细胞→人→星球）用 trn-infinite-zoom：每级 45-90 帧、方向恒定、整链 ≤4 级（转场科学调研 T13）',
  },
  'zoom-out-context': {
    relationLabel: '拉远全局',
    relationHint: '空间纵深拉出/详情→总览',
    candidates: [
      {
        technique: 'trn-zoom-through',
        label: '缩放穿越（反向）',
        brief: '反向拉出看全局，方向恒定不回摆',
        params: '缩放方向=out（概括），锚点对准 zoomTarget 中心；一次转场内不许反向；ease 出侧 power2.in、入侧 power3.out',
        forbidden: ['一次转场内缩放方向往复'],
        source: '转场科学调研 T12',
      },
      {
        technique: 'trn-match-carry',
        label: '共享元素归位',
        brief: '共享元素25帧归位总览槽位，过冲≤3%',
        params: '全屏特写元素收缩+位移+长圆角归位总览网格槽位：25 帧 bezier(0.4,0,0.2,1) 冲到 1.03 过冲 + 10 帧弹回；位置/尺寸/圆角共用同一条进度 p（三属性各走各的曲线立刻读作"变形"）；落座瞬间背景 5 帧提亮（"到家"的一拍）；槽位坐标精确到像素',
        forbidden: ['槽位坐标不精确（差几像素"归位"的严丝合缝感全无）', '过冲 >5%（果冻感）', '三属性各走各的曲线'],
        source: 'transition-travel A／转场科学调研 T14',
      },
      {
        technique: 'trn-world-pan',
        label: '世界平移长镜头',
        brief: '45-90帧巡航拉升，视差2-4层不急停',
        params: '45-90 帧 power1.inOut 巡航；视差 2-4 层、背景速度为前景 0.2-0.5×；镜头不急停、不反向；两景世界坐标间距 ≈1.2-2 屏宽',
        forbidden: ['镜头中途反向（jarring jump）', '移动中两侧都没有可看内容（空档期）'],
        source: '转场科学调研 T9',
      },
    ],
    avoid: '闪切（能量语义相反）',
    note: '',
  },
  'time-passage': {
    relationLabel: '时间流逝',
    relationHint: '时间跳跃·慢（"几年后""慢慢地"）',
    candidates: [
      {
        technique: 'trn-defocus-dissolve',
        label: '失焦叠化',
        brief: '20-45帧，模糊峰值中点，两景错开2-4帧起跑',
        params: '总 20-45 帧（上限 60 帧=2s）；模糊峰值 10-25px 在中点、透明度交叉窗占中间 40%——透明度交叉必须发生在双方都模糊的窗口内；两景错开 2-4 帧起跑（同帧起跑=整屏糊掉）；用在句子收尾的呼吸处',
        forbidden: ['>60 帧超长叠化（拖垮节奏）', '全片 ≥3 次（催眠）', '对高信息密度画面叠化（两张都读不清）'],
        source: '转场科学调研 T18／shot-transitions C',
      },
      {
        technique: 'trn-blink-cut',
        label: '眨眼切',
        brief: '合拢100-150ms+睁开150-250ms，短程时间省略',
        params: '上下软边弧形眼睑合拢 100-150ms→闭合腰 1-2 帧内换景→睁开 150-250ms（睁比合慢）；眼睑边缘羽化 20-40px、带 5-8% 弧度；总长 ≤500ms 零停顿',
        forbidden: ['硬直边眼睑（百叶窗 PPT 感）', '闭合停留 >3 帧（变压黑）', '非主观/非时间跳跃语境滥用'],
        source: 'transition-grammar trn-blink-cut',
      },
      {
        technique: 'trn-dip-black',
        label: '压黑过场',
        brief: '淡出6-10帧→黑场→淡入，长时间缺口',
        params: '前镜淡出 6-10 帧→黑场停顿 200-400ms→淡入后镜 6-10 帧；适用长时间缺口（章节级句号）',
        forbidden: ['短程时间跳跃用压黑（杀鸡用牛刀，改眨眼切）'],
        source: 'shot-transitions D',
      },
    ],
    avoid: '硬切（时间跳跃无提示，观众丢时间轴）',
    note: '',
  },
  'time-compress': {
    relationLabel: '时间压缩',
    relationHint: '时间跳跃·快（过程省略/快进）',
    candidates: [
      {
        technique: 'trn-jump-cut',
        label: '跳切序列',
        brief: '机位不动等距3-5跳，每跳12-24帧',
        params: '机位与构图完全不变、只有主体状态变化（跳切的反向契约：打破时间连续、严守空间连续）；每跳间隔 12-24 帧等距成节奏；跳数 3-5 次；配 tick/whoosh 音效',
        forbidden: ['间隔不等（节奏散乱）', '机位漂移（穿帮而非手法）'],
        source: '转场科学调研 T5',
      },
      {
        technique: 'trn-speed-ramp',
        label: '速度斜坡切',
        brief: '前末15-25帧加速2-4×后镜对称回落成钟形',
        params: '前镜最后 15-25 帧加速至 2-4×、后镜前 15-25 帧对称回落到 1×，跨切点连成一条钟形速度曲线；峰值处叠 2-4 帧方向模糊；快慢斜率反差 ≥10 倍才可感',
        forbidden: ['只加速前镜不接住后镜（观众被甩出去）', '对含台词的段落变速（音画错位）'],
        source: '转场科学调研 T7／speed-ramp-freeze',
      },
    ],
    avoid: '长叠化（与快进节奏矛盾）',
    note: '',
  },
  'cause-effect': {
    relationLabel: '因果',
    relationHint: '因果推进（"因此""这导致"）',
    candidates: [
      {
        technique: 'trn-match-carry',
        label: '共享元素接力',
        brief: '"因"物入"果"景：元素12-24帧接力，名字进两镜提示词',
        params: '"因"物理地变成"果"的一部分：主元素 12-24 帧位移+缩放（FLIP），背景更换在主元素运动的前 60% 内完成；元素名词必须同时出现在前后两镜 visualPrompt 且同色同形；一次接力 ≤2 个元素',
        forbidden: ['接力途中偷换颜色/形状（身份断裂）', '一次接力 >2 个元素（视线分裂）', '语义不同的两个元素强行接力'],
        source: '转场科学调研 T14／transition-travel A',
      },
      {
        technique: 'trn-data-handoff',
        label: '数据图表接力',
        brief: '数据不清零续走；line-carry线承接=线速同镜头速',
        params: '同一数据换一种看法：计数器跨切点续走 0.5-1s 不清零、轴重标定单独 8-12 帧先行；line-carry 范式（元素跟随的旗舰）：一条线牵着镜头进新场景——线生长与镜头位移严格同速（≈32px/f）、笔头钉屏约 78% 偏右、线的起点必须是已有图形的自然延伸（进度条走满/下划线画完）',
        forbidden: ['换图表类型时清屏重画（丢失"同一份数据"语感）', '凭空起线（读作屏保）', 'line-carry 全片 >1 次（招牌转场第二次即穿帮）'],
        source: '转场科学调研 T16／line-carry-transition',
      },
      {
        technique: 'trn-graphic-match',
        label: '图形匹配切',
        brief: '同形同位切，切点两侧静置8-15帧',
        params: '两镜主体轮廓相似（长宽比差 ≤20%）、中心偏移 ≤5% 画幅；切点前后各静置 8-15 帧，给观众读出"同形"的时间',
        forbidden: ['形状勉强相似但语义无关（观众困惑）'],
        source: '转场科学调研 T3',
      },
    ],
    avoid: '与两镜元素无关联的花式转场',
    note: '因果/揭示缝是 J 桥最佳宿主：audioBridge type=J、offsetMs 500-800ms 让"果"的声音先行（转场科学调研 T19）',
  },
  analogy: {
    relationLabel: '类比',
    relationHint: '类比映射（"就像""相当于"）',
    candidates: [
      {
        technique: 'trn-graphic-match',
        label: '图形匹配切',
        brief: '本体→喻体同形同位映射切，圆对圆方对方',
        params: '本体→喻体的同形同位切（骨头→卫星式）；图形亲缘匹配：圆对圆、方对方；颜色可对比（对比反而强化隐喻）；锚点同心变体：两景的圆严格同心、接圆发生在扩张约 40% 进度、开圈前锚点 2 次脉冲定睛',
        forbidden: ['匹配元素不在视线落点上', '圆角方块当圆形锚点（开圈瞬间方圆错型一眼假）'],
        source: '转场科学调研 T3／circle-match-iris',
      },
      {
        technique: 'trn-shape-morph',
        label: '形状形变',
        brief: '15-30帧语义相关形变，质心漂移≤10%',
        params: '15-30 帧；起止形状必须语义相关；形变期间质心漂移 ≤10% 画幅、颜色同步插值；SVG 锚点数对齐防蝴蝶结；一次只 morph 1-2 个主形状',
        forbidden: ['无关形状硬变（观众读不懂中间态）', '整景所有元素同时 morph（视觉噪音）', '裸 crossfade 冒充 morph'],
        source: '转场科学调研 T15',
      },
      {
        technique: 'trn-morph-simple',
        label: '简形中介变形',
        brief: '复杂形状走简形中介：收敛→圆→展开',
        params: '复杂/无关形状的变形桥：收敛段 250-400ms 收为圆/方/横杆简单中介形→中介态 100-300ms 窗内换景→展开段 250-400ms 长出新形状；中介形全片固定（翻译官要脸熟）',
        forbidden: ['中介态停留 >300ms（丢失连续感）', '起止形状语义相关且轮廓简单仍绕道中介（直接用 trn-shape-morph）'],
        source: 'transition-grammar trn-morph-simple',
      },
    ],
    avoid: '硬切（丢掉隐喻的可视化红利）',
    note: '',
  },
  chapter: {
    relationLabel: '章节',
    relationHint: '章节分隔/新话题大切换',
    candidates: [
      {
        technique: 'trn-dip-black',
        label: '黑场字卡',
        brief: '黑场字卡章节句号，30s片≤2次',
        params: '前镜淡出 6-10 帧→黑场字卡（打字机/压印，黑场停顿 200-400ms）→淡入后镜 6-10 帧；暗底字卡的字色用页面底色/等宽字（不像报错弹窗）',
        forbidden: ['一支 30s 片 >2 次（节奏碎）', '黑场死场无微动（保留微渐变/尘点）'],
        source: 'shot-transitions D',
      },
      {
        technique: 'trn-wipe-mask',
        label: '几何擦除',
        brief: '几何擦除12-24帧，边界必须带亮线',
        params: '12-24 帧；擦除边界必须带亮线（四层配方：26px 白 0.35 柔光+13px 白 0.60+9px 黑 0.55 暗描边+4px 白核；浅色区靠黑描边）；时钟扫描用纯 linear（加缓动就不是雷达是钟摆）；擦完条件卸载遮罩、亮线淡出与摘罩同帧；擦除方向延续前镜主导运动方向',
        forbidden: ['无亮线的 wipe（读作 PPT 转场）', '几何擦除全片 >2 次', '亮线淡出与摘罩不同帧（残线穿帮）'],
        source: 'wipe-transitions／转场科学调研 T10',
      },
      {
        technique: 'trn-cover-card',
        label: '卡片覆盖',
        brief: '新景卡片盖住旧景，投影先行宣告层级',
        params: '新景作为实体卡片滑入盖住旧景 12-20 帧；投影 8-16px 比卡缘早 2-3 帧触达（宣告层级）；旧景被覆盖中降 10-20% 亮度并微缩 2-3%（被压感）；落位过冲 ≤2%',
        forbidden: ['旧景同时移动（那是 trn-push）', '无投影平贴滑入（层级不可读，退化成 PPT 推入）'],
        source: 'transition-grammar trn-cover-card',
      },
    ],
    avoid: '悄无声息的硬切换章（观众迷路）；体块/介质系转场全片各 ≤2 次',
    note: '风格化章节缝按材质同源选：液体/生物主题用 trn-liquid-swipe（活液面前缘，讲水用水擦），纸墨/手绘风用墨渗揭示（55-80 帧慢转场，介质系同片合计 ≤2 次）——print-texture-transitions／transition-grammar',
  },
  reveal: {
    relationLabel: '揭示',
    relationHint: '悬念揭示（"答案是…"）',
    candidates: [
      {
        technique: 'trn-occlusion-wipe',
        label: '前景遮挡藏切',
        brief: '全屏遮挡物过境藏切：全遮2-4帧+J桥答案先声',
        params: '藏切要有全屏遮挡物过境：遮挡物横穿 10-18 帧（横扫典型 14 帧）、覆盖画面 ≥95-100% 保持 2-4 帧、切点藏在全遮帧内；遮挡物必须是场景内合法元素（飞过的卡片/放大的分子）；±40px 带风推挤（切前旧景被拖向扫掠方向、切后新景 13 帧回稳）；配 J 桥让答案的声音先行 500-800ms',
        forbidden: ['遮挡物没盖满就切（露一条缝魔术全穿帮，换素材后逐帧检查切点帧）', '凭空出现与场景无关的色块横穿（沦为廉价 wipe）'],
        source: 'transition-hidden-cut A／转场科学调研 T11·T19',
      },
      {
        technique: 'trn-invis-luma',
        label: '明度隐形切',
        brief: '推向画内明度源吞没≥90%换景，暗接暗',
        params: '前镜运动自然推向画内合法明度源（阴影/门洞/隧道/灯泡）；画面 ≥90% 被同一明度吞没的 2-4 帧内 0 帧换景；两侧明度差 ≤10% 同族（暗接暗、亮接亮）；两侧运动矢量同向（没入动量在退出时延续）',
        forbidden: ['明度源凭空出现（劣化版压黑）', '暗进亮出（切点自曝）', '覆盖不足 90% 就切（穿帮）'],
        source: 'transition-grammar trn-invis-luma／shot-transitions B',
      },
      {
        technique: 'trn-iris-grow',
        label: '光圈开合',
        brief: '光圈收拢旧主体→从新主体同心开启',
        params: '圆形遮罩向旧主体收拢闭合→黑腰 1-2 帧→从新主体位置生长开启；圆心必须锚主体而非画面几何中心；锚点同心版：两景的圆严格同心（圆心写死为同一组常量）、接圆发生在扩张约 40% 进度',
        forbidden: ['圆心锚画面几何中心而非主体', '黑腰 >3 帧（变压黑）', '两侧主体无关却共用圆心（假连续）'],
        source: 'transition-grammar trn-iris-grow／circle-match-iris',
      },
    ],
    avoid: '提前露出答案画面（悬念白搭）',
    note: '',
  },
  impact: {
    relationLabel: '爆点',
    relationHint: '高能强调/认知冲击',
    candidates: [
      {
        technique: 'trn-flash-cut',
        label: '曝光闪切',
        brief: '总6-12帧白闪盖切，必须对应能量尖峰',
        params: '上升 1-2 帧+白帧 1-2 帧+衰减 4-8 帧（总 6-12 帧，白闪跨骑切点两侧各 5 帧）；白色可换场景高光色（不刺眼）；必须对应内容能量尖峰；音效峰值对齐切点帧',
        forbidden: ['无动机白闪（最常见滥用）', '全片 >3 次', '连续多次白闪（WCAG 光敏风险）'],
        source: '转场科学调研 T17／shot-transitions A',
      },
      {
        technique: 'trn-whip-tilt',
        label: '纵甩转场',
        brief: '纵甩8-16帧，向下坠入向上跃升',
        params: '纵向甩动 8-16 帧藏切；向下甩=坠入更深层（宏观→微观）、向上甩=跃升（地面→太空）；双侧方向一致（≤15°）、模糊量级相同；与 whip-pan 共用甩镜族配额（一分钟 ≤3 次、相邻缝不连用）',
        forbidden: ['甩上接甩下（动量断裂）', '方向与语义相逆（讲"深入地下"却向上甩）', '与水平甩镜相邻连用（轴向乱跳）'],
        source: 'transition-grammar trn-whip-tilt',
      },
      {
        technique: 'cam-roll-whip',
        label: '滚转甩切',
        brief: '滚转15-30°藏切，全片≤2次',
        params: '绕镜轴急滚 15-30°、旋转模糊峰值帧藏切；两侧滚向一致（顺时针出→顺时针入）；同步 scale 105-110% 防露画布角；与甩镜/撞击变焦合并计高能配额（全片 ≤2 次）',
        forbidden: ['滚角 >45°（前庭抗议）', '两侧滚向相反（动量断裂）', '数据图表段使用（刻度拧歪读数作废）'],
        source: 'transition-grammar cam-roll-whip',
      },
    ],
    avoid: '高能转场与 whip/crash 系挤在一起互相稀释（能量预算）',
    note: '故障/断裂主题可用条带撕裂语义（16 横条错位抖动中藏硬切、条带不碎块、抖幅 ±70px）——tear-streak-transitions，库内暂无预设，渲染端遗留项',
  },
}

// ---------- 技法 → ffmpeg xfade 近似映射（assemble 落地能力边界） ----------

export type TransitionXfadeApprox = {
  /** ffmpeg 落地方式："cut"=concat 直拼（0 帧）；其余为 xfade 的 transition 名；requiresRenderer 技法此值为降级回退 */
  xfade: string
  /** 缺省重叠毫秒（cut 恒 0）；与 assemble-plan 执行表已收录项保持一致 */
  durationMs: number
  /** true=语义核心（元素跟随/形变插值/时间重映射/3D 旋转）ffmpeg 做不到，需渲染端跨镜实现（遗留项）；xfade 仅氛围近似 */
  requiresRenderer?: boolean
  /** 近似损失/使用说明 */
  note: string
}

/**
 * 技法→xfade 近似总表：覆盖选型表全部技法 + assemble-plan 执行表全部已收录项。
 * 与 lib/assemble-plan.ts 的 CUT_FAMILY / TRN_XFADE（执行子集）的一致性由测试校验；
 * 执行表未收录的技法运行时回退 fade（assemble-plan resolveSeam 的兜底），近似名在此仅为知识记录。
 */
export const TRANSITION_XFADE_APPROX: Record<string, TransitionXfadeApprox> = {
  // ── 切族（concat 直拼，契约靠两镜素材自身满足）──
  'trn-hard-cut': { xfade: 'cut', durationMs: 0, note: '无损：切点艺术在于素材两侧的峰速/静止状态' },
  'trn-match-action': { xfade: 'cut', durationMs: 0, note: '直拼；动作相位对齐（1/3 处切）靠两镜素材保证' },
  'trn-graphic-match': { xfade: 'cut', durationMs: 0, note: '直拼；同形同位靠两镜构图保证（长宽比差 ≤20%、中心偏移 ≤5%）' },
  'trn-color-carry': { xfade: 'cut', durationMs: 0, note: '直拼；背景色/构图继承靠两镜素材色板一致' },
  'trn-jump-cut': { xfade: 'cut', durationMs: 0, note: '直拼；机位构图不变靠素材，等距节奏靠镜头时长' },
  'trn-ma-beat': { xfade: 'cut', durationMs: 0, note: '直拼；间（ma）的呼吸留白靠前镜尾帧静止' },
  // ── xfade 可近似（几何/光学扫换，损失可接受）──
  'trn-push': { xfade: 'smoothleft', durationMs: 530, note: '方向按矢量应换 smoothright/up/down；执行表暂恒 left（方向化为遗留项）' },
  'trn-whip-pan': { xfade: 'slideleft', durationMs: 330, note: '无方向模糊，甩感打折；模糊峰值藏切需渲染端/素材内做' },
  'trn-whip-tilt': { xfade: 'slideup', durationMs: 330, note: '纵甩近似：slideup 无纵向模糊；执行表未收录，运行时回退 fade' },
  'trn-world-pan': { xfade: 'coverleft', durationMs: 2000, note: '世界巡游降级为覆盖滑入；真视差多层需渲染端' },
  'trn-wipe-mask': { xfade: 'wipeleft', durationMs: 600, note: 'maskShape=circle 时执行表换 circleopen；边界亮线不可近似' },
  'trn-occlusion-wipe': { xfade: 'wipeleft', durationMs: 465, note: '几何擦除近似；"实体遮挡物过境"的魔术感需素材内含遮挡物' },
  'trn-zoom-through': { xfade: 'zoomin', durationMs: 400, note: '单向放大近似；窗内景反向补偿（同一 t 驱动）需渲染端' },
  'trn-infinite-zoom': { xfade: 'zoomin', durationMs: 2000, note: '多级变焦链降级为单段放大；逐级预埋需渲染端' },
  'trn-flash-cut': { xfade: 'fadewhite', durationMs: 265, note: '白闪盖切语义完整保留；白色不可替换为场景高光色' },
  'trn-dip-black': { xfade: 'fadeblack', durationMs: 1000, note: '压黑语义完整保留；黑场字卡需另拼字卡镜头' },
  'trn-defocus-dissolve': { xfade: 'hblur', durationMs: 1000, note: '水平模糊叠化近似失焦；模糊峰值曲线不可调' },
  'trn-fade': { xfade: 'fade', durationMs: 500, note: '普通叠化（lint 的 DISSOLVE_IDS 兼容 id）' },
  'trn-match-shape': { xfade: 'fade', durationMs: 500, note: '同形同位靠两镜构图，微叠化软化切点' },
  'trn-iris-grow': { xfade: 'circleopen', durationMs: 800, note: '仅保留开启段；双段开合的黑腰与主体同心锚点需渲染端' },
  'trn-splitslide-panel': { xfade: 'hlslice', durationMs: 530, note: '水平条带切片近似分屏条带；错峰节奏不可调' },
  'trn-liquid-swipe': { xfade: 'hlwind', durationMs: 700, note: '风蚀条纹的有机边缘近似液缘；表面张力脉动需渲染端' },
  'trn-invis-luma': { xfade: 'fadeblack', durationMs: 530, note: '暗族明度切近似压黑；亮族语义应换 fadewhite；"画内合法明度源"靠素材' },
  'trn-flip-card': { xfade: 'squeezeh', durationMs: 600, note: '水平压扁近似 90° 侧棱帧；真 3D 透视翻转需渲染端' },
  'trn-blink-cut': { xfade: 'horzclose', durationMs: 350, note: '上下合拢近似眨眼；软边弧形眼睑与睁开失焦需渲染端' },
  'trn-cover-card': { xfade: 'coverleft', durationMs: 530, note: '语义同构：新景滑入覆盖、旧景不动；投影先行不可近似' },
  // ── requiresRenderer（语义核心 ffmpeg 做不到：元素跟随/形变插值/时间重映射/3D 旋转）──
  'trn-match-carry': { xfade: 'fade', durationMs: 600, requiresRenderer: true, note: '共享元素 FLIP 接力需渲染端跨镜插值；fade 仅氛围近似（元素连续性丢失）' },
  'trn-data-handoff': { xfade: 'fade', durationMs: 800, requiresRenderer: true, note: '数据实体连续（计数器不清零/轴重标定）需渲染端；fade 仅软化切点' },
  'trn-shape-morph': { xfade: 'circleopen', durationMs: 800, requiresRenderer: true, note: '路径形变插值需渲染端（flubber/MorphSVG）；circleopen 仅形状扩张氛围' },
  'trn-morph-simple': { xfade: 'circleopen', durationMs: 900, requiresRenderer: true, note: '简形中介三段式需渲染端；circleopen 仅中介圆的残影' },
  'trn-speed-ramp': { xfade: 'fadefast', durationMs: 400, requiresRenderer: true, note: '时间重映射（钟形速度曲线）需渲染端/预渲染变速段；fadefast 仅节奏暗示' },
  'cam-roll-whip': { xfade: 'fade', durationMs: 330, requiresRenderer: true, note: '旋转模糊藏切需渲染端（xfade 无旋转式）；执行表未收录，回退 fade' },
  'line-carry': { xfade: 'fade', durationMs: 800, requiresRenderer: true, note: '元素跟随的旗舰：一条线跨越两镜牵视线（线速=镜头速）——纯渲染端跨镜技法，无库内预设 id，禁填 seam.presetId；遗留项' },
}

// ---------- 转场选型函数（纯函数：按两镜实况给出建议清单） ----------

/** 元素连续类技法：靠"跨镜共享元素"成立，元素跟随原则的载体 */
const CARRY_TECHNIQUES = new Set([
  'trn-match-carry',
  'trn-graphic-match',
  'trn-shape-morph',
  'trn-morph-simple',
  'trn-data-handoff',
  'trn-match-shape',
])

/** 高能技法：能量档与两镜矢量速度匹配才成立 */
const HIGH_ENERGY_TECHNIQUES = new Set([
  'trn-whip-pan',
  'trn-whip-tilt',
  'cam-roll-whip',
  'trn-flash-cut',
  'trn-speed-ramp',
])

/** 稳定上浮：命中项保序提前，未命中项保序垫后 */
function liftBy<T>(list: T[], predicate: (item: T) => boolean): T[] {
  return [...list.filter(predicate), ...list.filter((item) => !predicate(item))]
}

/** 稳定下沉：命中项保序垫后 */
function sinkBy<T>(list: T[], predicate: (item: T) => boolean): T[] {
  return [...list.filter((item) => !predicate(item)), ...list.filter(predicate)]
}

/** 两镜共享元素：elements 语义名交集 + 前镜 carryOver 声明（去重，声明视为共享意图） */
export function sharedElementsOf(prev: Shot, next: Shot): string[] {
  const prevNames = new Set((prev.elements ?? []).map((element) => element.name.trim()).filter(Boolean))
  const shared: string[] = []
  for (const element of next.elements ?? []) {
    const name = element.name.trim()
    if (name && prevNames.has(name) && !shared.includes(name)) shared.push(name)
  }
  for (const carry of prev.motion?.seam?.carryOver ?? []) {
    const name = carry.element.trim()
    if (name && !shared.includes(name)) shared.push(name)
  }
  return shared
}

export type TransitionSuggestionCandidate = TransitionCandidate & {
  /** 按两镜实况生成的调序/降级说明（无特别依据时为空串） */
  adjustNote: string
}

export type TransitionSuggestion = {
  /** 判定的语义关系（= seam.intent 词汇表） */
  intent: SeamIntent
  intentLabel: string
  /** 关系来源：declared=缝已声明 / narrative-role=按两镜叙事角色推断 / default=查无依据回退顺承 */
  intentSource: 'declared' | 'narrative-role' | 'default'
  reason: string
  /** 两镜共享元素（元素跟随原则的判定输入） */
  sharedElements: string[]
  /** 建议清单（按优先级降序，含实况调序说明） */
  candidates: TransitionSuggestionCandidate[]
  /** 矢量对撞与灰区等实况警告 */
  warnings: string[]
  /** 世界级通则（方向连续性/元素跟随/预算），恒随建议返回 */
  universalRules: readonly string[]
}

/**
 * 转场选型：按两镜的叙事角色（intent 判定）、能量（矢量速度档）、元素重叠度给出建议清单。
 * 纯函数无 I/O；已声明 intent 的缝沿用声明，未声明的走叙事角色映射，都查不到回退顺承（默认硬切）。
 */
export function suggestTransition(prevShot: Shot, nextShot: Shot): TransitionSuggestion {
  const seam = prevShot.motion?.seam

  // 1. 语义关系判定
  let intent: SeamIntent = 'sequence'
  let intentSource: TransitionSuggestion['intentSource'] = 'default'
  let reason = '未声明 seam.intent 且两镜叙事角色查不到映射：按顺承处理——说不出叙事关系的缝一律硬切'
  if (seam?.intent) {
    intent = seam.intent
    intentSource = 'declared'
    reason = `本缝已声明 intent=${seam.intent}（${SEAM_INTENT_TEXT[seam.intent]}），按声明查选型表`
  } else {
    const upgrade = suggestSeamUpgrade(seam, prevShot, nextShot)
    if (upgrade) {
      intent = upgrade.intent
      intentSource = 'narrative-role'
      reason = upgrade.reason
    }
  }

  const row = TRANSITION_SELECTION_TABLE[intent]
  const shared = sharedElementsOf(prevShot, nextShot)

  // 2. 能量档：读两镜矢量速度
  const exitSpeed = prevShot.motion?.exitVector?.speed ?? ''
  const entranceSpeed = nextShot.motion?.entranceVector?.speed ?? ''
  const bothFast = exitSpeed === 'fast' && entranceSpeed === 'fast'
  const bothCalm =
    (exitSpeed === 'static' || exitSpeed === 'slow') && (entranceSpeed === 'static' || entranceSpeed === 'slow')

  let candidates: TransitionSuggestionCandidate[] = row.candidates.map((candidate) => ({
    ...candidate,
    adjustNote: '',
  }))
  const annotate = (predicate: (item: TransitionSuggestionCandidate) => boolean, note: string) => {
    candidates = candidates.map((item) =>
      predicate(item) ? { ...item, adjustNote: item.adjustNote ? `${item.adjustNote}；${note}` : note } : item,
    )
  }

  // 3. 能量调序（先于元素调序，让元素跟随原则最终占据首位）
  if (bothFast) {
    candidates = liftBy(candidates, (item) => HIGH_ENERGY_TECHNIQUES.has(item.technique))
    annotate(
      (item) => HIGH_ENERGY_TECHNIQUES.has(item.technique),
      '两镜矢量均为 fast：高能技法与内容能量匹配，上浮',
    )
  } else if (bothCalm) {
    candidates = sinkBy(candidates, (item) => HIGH_ENERGY_TECHNIQUES.has(item.technique))
    annotate(
      (item) => HIGH_ENERGY_TECHNIQUES.has(item.technique),
      '两镜能量低（slow/static）：高能技法会能量错配（抒情段甩镜是反模式），降级',
    )
  }

  // 4. 元素跟随原则：有共享元素让元素连续类承接视线；没有则先补契约
  if (shared.length > 0) {
    candidates = liftBy(candidates, (item) => CARRY_TECHNIQUES.has(item.technique))
    annotate(
      (item) => CARRY_TECHNIQUES.has(item.technique),
      `两镜共享元素「${shared[0]}」在场：元素跟随原则——优先让它承接视线（跨镜存活）`,
    )
  } else {
    candidates = sinkBy(candidates, (item) => CARRY_TECHNIQUES.has(item.technique))
    annotate(
      (item) => CARRY_TECHNIQUES.has(item.technique),
      '两镜无共享元素：元素连续类需先补 carryOver 契约并把元素名写进两镜画面提示词',
    )
  }

  // 5. 矢量实况警告（方向连续性通则的逐缝落地）
  const warnings: string[] = []
  const exitVec = prevShot.motion?.exitVector
  const entranceVec = nextShot.motion?.entranceVector
  if (exitVec && entranceVec) {
    const diff = vectorAngleDiff(exitVec, entranceVec)
    if (typeof diff === 'number') {
      if (diff >= COLLISION_MIN_DEG && intent !== 'contrast' && intent !== 'impact') {
        warnings.push(
          `两镜矢量对撞（角度差 ${Math.round(diff)}°）但语义关系是${SEAM_INTENT_TEXT[intent]}：对撞只服务转折/爆点——改同向（≤${SAME_DIRECTION_MAX_DEG}°）或改声明意图`,
        )
      } else if (GRAY_ZONES.some(([lo, hi]) => diff > lo && diff < hi)) {
        warnings.push(
          `矢量夹角 ${Math.round(diff)}° 落在 30-60°/120-150° 灰区，方向语义含糊：调成 ≤${SAME_DIRECTION_MAX_DEG}°（顺接）或 ≥${COLLISION_MIN_DEG}°（对撞）`,
        )
      }
    }
  }

  return {
    intent,
    intentLabel: SEAM_INTENT_TEXT[intent],
    intentSource,
    reason,
    sharedElements: shared,
    candidates,
    warnings,
    universalRules: TRANSITION_UNIVERSAL_RULES,
  }
}

/**
 * 选型表的紧凑文本（注入 AI 系统提示词）：每种语义关系一行（关系→按优先级的技法+参数钩子+禁忌），
 * 尾附两条世界级通则与预算纪律。可填的 presetId 只来自行内候选（全部是库内真实预设）；
 * line-carry 等 requiresRenderer 技法只以原则/范式说明出现，不提供为可填 id。
 */
export function buildTransitionCheatSheet(): string {
  const intents = Object.keys(SEAM_INTENT_TEXT) as SeamIntent[]
  const lines = intents.map((intent) => {
    const row = TRANSITION_SELECTION_TABLE[intent]
    const chain = row.candidates.map((candidate) => `${candidate.technique}（${candidate.brief}）`).join(' → ')
    return `- ${row.relationLabel} ${intent}｜${row.relationHint}：${chain}；禁:${row.avoid}`
  })
  const rules = TRANSITION_UNIVERSAL_RULES.map((rule, index) => `${index + 1}. ${rule}`).join('\n')
  return `【转场选型表（先判 seam.intent 语义关系，再按行内优先级选 seam.presetId）】\n${lines.join('\n')}\n【选型通则（凌驾所有行）】\n${rules}`
}
