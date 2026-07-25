/**
 * 成片模板核心逻辑（纯函数三件套）：
 * - extractTemplate：从现有项目抽取模板——内容字段开槽清空为占位文本，参数字段冻结锁定
 * - instantiateTemplate：模板 + 用户输入 → 新项目——槽位替换、id 重生成、时长按占比重排、
 *   节拍保留模式清空时刻（待配音对齐链路重算）
 * - lintTemplateFit：实例化项目与模板骨架的能量/结构 diff 体检（只建议不阻断）
 *
 * 设计依据：docs/research/2026-07-20-shotcraft模板工程拆解与成片模板方案.md 下篇 §8/§9。
 * 核心思想（Ink Press 拆解直译）：几十轮返工沉淀的是参数（缓动/时值/hold/接缝句式），
 * 不是内容（台词/画面/元素名）——模板 = 把参数冻结、把内容开槽。
 */
import { randomUUID } from 'node:crypto'
import {
  ProjectSchema,
  type BeatEvent,
  type Project,
  type Shot,
  type ShotElement,
  type ShotNarration,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { TIER_HIGH_MIN, TIER_MID_MIN, shotEnergy, type PresetEnergyById } from '@/lib/energy-curve'
import { NARRATIVE_ROLE_LABELS, type NarrativeRole } from '@/lib/science/schemas'
import {
  DEFAULT_TEMPLATE_LOCKED,
  ProjectTemplateSchema,
  TemplateInstantiateInputSchema,
  type ProjectTemplate,
  type TemplateArcSegment,
  type TemplateBeatPattern,
  type TemplateEnergyTier,
  type TemplateInstantiateInputDraft,
  type TemplateLockedField,
  type TemplateReplaceConfig,
  type TemplateSlot,
} from '@/lib/template-contracts'

// ---------------------------------------------------------------------------
// 槽位占位文本：机读可辨识（{{...}} 包裹），实例化/AI 改写按占位符定位替换
// ---------------------------------------------------------------------------

/** 主题占位符：出现在骨架 title/science.topic 等处，实例化时整体替换为新主题 */
export const TOPIC_PLACEHOLDER = '{{topic}}'

export function scriptSlotPlaceholder(sequence: number, role: NarrativeRole): string {
  return `{{script:shot-${sequence}:${role}}}`
}

export function visualSlotPlaceholder(sequence: number, role: NarrativeRole): string {
  return `{{visual:shot-${sequence}:${role}}}`
}

/** 元素占位名全项目统一编号：跨镜同名元素共用同一占位，保住 seam.carryOver 的跨镜身份 */
export function elementSlotPlaceholder(index: number): string {
  return `{{element:${index}}}`
}

// ---------------------------------------------------------------------------
// 能量档折算：0-100 能量分 → 四档（E1 calm / E2 low / E3 medium / E4 high）
// ---------------------------------------------------------------------------

/** E2 讲解基线档下界（E3/E4 分界线复用 energy-curve 的 TIER_MID_MIN/TIER_HIGH_MIN） */
export const TIER_LOW_MIN = 40

export function energyTierOf(score: number): TemplateEnergyTier {
  if (score >= TIER_HIGH_MIN) return 'high'
  if (score >= TIER_MID_MIN) return 'medium'
  if (score >= TIER_LOW_MIN) return 'low'
  return 'calm'
}

// ---------------------------------------------------------------------------
// 工具
// ---------------------------------------------------------------------------

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

function round4(value: number): number {
  return Math.round(value * 10000) / 10000
}

/** durationSec 契约钳制（与 demo-project makeShot 同口径：0.5-600s，精度 0.1s） */
function clampDurationSec(sec: number): number {
  return Math.min(600, Math.max(0.5, round1(sec)))
}

function shortId(length: number): string {
  return randomUUID().replaceAll('-', '').slice(0, length)
}

/** 宽容读取叙事角色：science 缺失时按 schema 默认视为 explain */
function roleOfShot(shot: Shot): NarrativeRole {
  return shot.science?.narrativeRole ?? 'explain'
}

/** 角色默认替换指引（抽取时可被 perShot.guide 覆盖，seeds 会提供更丰富的手写指引） */
function defaultSlotGuide(role: NarrativeRole): string {
  return `叙事角色「${NARRATIVE_ROLE_LABELS[role]}」：按新主题改写台词与画面主体描述；元素只换名不换 role/fate 结构；运动、接缝与节拍模式为模板锁定项，保持原样。`
}

// ---------------------------------------------------------------------------
// extractTemplate：项目 → 模板
// ---------------------------------------------------------------------------

/** 逐镜抽取配置覆盖（键为源项目 shotId） */
export type ExtractPerShotOverride = {
  guide?: string
  replace?: Partial<TemplateReplaceConfig>
  locked?: TemplateLockedField[]
}

export type ExtractTemplateConfig = {
  name: string
  /** 缺省自动生成 template_xxx；内置模板传固定 id 保确定性 */
  id?: string
  description?: string
  author?: string
  styleId?: string
  /** 能量骨架段位表：抽取不自动推导（骨架是从成片反推的结论，须人工核定），由调用方提供 */
  arc?: TemplateArcSegment[]
  perShot?: Record<string, ExtractPerShotOverride>
  /** 运动预设能量表（预设 id → 能量档）：用于折算槽位能量档，缺省时只按角色基础分折算 */
  presetEnergyById?: PresetEnergyById
  builtIn?: boolean
  /** 缺省当前时间；内置模板传固定值保确定性 */
  createdAt?: string
}

/** 全项目元素名 → 占位名（按首次出现顺序编号；同名元素跨镜共用，保住 carryOver 身份链） */
function buildElementNameMap(project: Project): Map<string, string> {
  const map = new Map<string, string>()
  for (const shot of project.shots) {
    for (const element of shot.elements ?? []) {
      if (!map.has(element.name)) map.set(element.name, elementSlotPlaceholder(map.size + 1))
    }
  }
  return map
}

/** 文本内的元素名替换为占位名（长名优先，避免短名吃掉长名的一部分） */
function replaceNamesInText(text: string, nameMap: Map<string, string>): string {
  if (!text) return text
  let result = text
  for (const [name, placeholder] of [...nameMap.entries()].sort((a, b) => b[0].length - a[0].length)) {
    result = result.split(name).join(placeholder)
  }
  return result
}

/** 节拍 → 模式条目：锁编排意图（动作/目标职能/预设），锚定规则转为人读文字 */
function beatToPattern(beat: BeatEvent, elementRoleByName: Map<string, ShotElement['role']>): TemplateBeatPattern {
  const parts = [beat.anchor ? `原锚词「${beat.anchor}」` : '', beat.note].filter(Boolean)
  return {
    action: beat.action,
    targetRole: elementRoleByName.get(beat.target) ?? 'support',
    presetId: beat.presetId,
    anchorRule: parts.join('；'),
  }
}

/**
 * 从现有项目抽取模板：
 * - 内容字段按 replace 配置开槽——scriptText/visualPrompt 清空为占位文本、元素改占位名并清空描述，
 *   原文存进 slot.example 作 AI 改写参照
 * - 参数字段全部冻结原样保留——motion/seam/sound 钉帧/narration 词表（对齐示范）/notes 工艺备注
 * - 每镜折算 durationRatio（时长占比）与能量档，节拍抽象成 beatPattern 模式
 */
export function extractTemplate(project: Project, config: ExtractTemplateConfig): ProjectTemplate {
  if (project.shots.length === 0) {
    throw new AppError('TEMPLATE_EMPTY_PROJECT', '项目没有镜头，无法抽取模板', 400)
  }
  const templateId = config.id ?? `template_${shortId(12)}`
  const createdAt = config.createdAt ?? new Date().toISOString()
  const presetEnergyById = config.presetEnergyById ?? {}
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const nameMap = buildElementNameMap(project)

  const slots: TemplateSlot[] = []
  const skeletonShots: Shot[] = []

  for (const shot of project.shots) {
    const override = config.perShot?.[shot.id]
    const role = roleOfShot(shot)
    const replace: TemplateReplaceConfig = {
      scriptText: true,
      visualPrompt: true,
      elements: true,
      ...override?.replace,
    }
    const locked = override?.locked ?? [...DEFAULT_TEMPLATE_LOCKED]
    const elementRoleByName = new Map((shot.elements ?? []).map((element) => [element.name, element.role]))
    const sortedBeats = [...(shot.beats ?? [])].sort((a, b) => a.atMs - b.atMs)

    // 槽位示范：原文留档，供 AI 改写时参照结构与语气
    const exampleNames: Record<string, string> = {}
    if (replace.elements) {
      for (const element of shot.elements ?? []) {
        const placeholder = nameMap.get(element.name)
        if (placeholder) exampleNames[placeholder] = element.name
      }
    }

    slots.push({
      shotId: shot.id,
      role,
      energy: energyTierOf(shotEnergy(shot, presetEnergyById)),
      durationRatio: round4(shot.durationSec / totalSec),
      replace,
      locked,
      beatPattern: sortedBeats.map((beat) => beatToPattern(beat, elementRoleByName)),
      guide: override?.guide || defaultSlotGuide(role),
      example: {
        scriptText: shot.scriptText,
        visualPrompt: shot.visualPrompt,
        elementNames: exampleNames,
      },
    })

    // 骨架镜头：内容开槽、参数冻结、素材引用清空、任务/评审状态复位
    const seam = shot.motion.seam
    skeletonShots.push({
      ...shot,
      scriptText: replace.scriptText ? scriptSlotPlaceholder(shot.sequence, role) : shot.scriptText,
      visualPrompt: replace.visualPrompt ? visualSlotPlaceholder(shot.sequence, role) : shot.visualPrompt,
      motion: {
        ...shot.motion,
        ...(seam
          ? {
              seam: {
                ...seam,
                carryOver: seam.carryOver.map((carry) => ({
                  ...carry,
                  element: replace.elements ? (nameMap.get(carry.element) ?? carry.element) : carry.element,
                })),
                zoomTarget: replace.elements ? replaceNamesInText(seam.zoomTarget, nameMap) : seam.zoomTarget,
              },
            }
          : {}),
      },
      // 节拍保留原 atMs/anchor 作对齐示范（实例化时才清空时刻）；target 跟随元素占位名
      beats: shot.beats?.map((beat) => ({
        ...beat,
        target: replace.elements ? (nameMap.get(beat.target) ?? beat.target) : beat.target,
      })),
      elements: shot.elements?.map((element) =>
        replace.elements ? { ...element, name: nameMap.get(element.name) ?? element.name, description: '' } : { ...element },
      ),
      assetVersions: [],
      activeAssetId: undefined,
      taskStatus: 'idle',
      reviewStatus: 'unreviewed',
    })
  }

  const skeleton: Project = {
    version: '1.0',
    id: `${templateId}-skeleton`,
    title: TOPIC_PLACEHOLDER,
    brief: '',
    aspectRatio: project.aspectRatio,
    status: 'draft',
    shots: skeletonShots,
    createdAt,
    updatedAt: createdAt,
    science: {
      topic: TOPIC_PLACEHOLDER,
      audience: project.science?.audience ?? 'general',
      keyTakeaway: '',
      misconceptions: [],
      openLoops: [],
    },
  }

  return ProjectTemplateSchema.parse({
    version: '1.0',
    id: templateId,
    name: config.name,
    description: config.description ?? '',
    aspectRatio: project.aspectRatio,
    skeleton,
    slots,
    arc: config.arc ?? [],
    styleId: config.styleId ?? '',
    meta: {
      author: config.author ?? '',
      sourceProjectId: project.id,
      sourceTitle: project.title,
      revision: '1',
    },
    builtIn: config.builtIn ?? false,
    createdAt,
  })
}

// ---------------------------------------------------------------------------
// instantiateTemplate：模板 + 用户输入 → 新项目
// ---------------------------------------------------------------------------

export type InstantiateOptions = {
  /** 时间与 id 注入口（测试确定性用）；缺省 randomUUID + 当前时间 */
  now?: Date
  idFactory?: (kind: 'project' | 'shot') => string
}

function defaultIdFactory(kind: 'project' | 'shot'): string {
  return kind === 'project' ? `project_${shortId(16)}` : `shot_${shortId(12)}`
}

/** 节拍清空时刻保留模式：atMs 归零、anchor 清空（原锚词转入 note），待新配音对齐后重排 */
function clearBeatTiming(beat: BeatEvent): BeatEvent {
  const parts = [beat.anchor ? `原锚词「${beat.anchor}」` : '', beat.note].filter(Boolean)
  return { ...beat, atMs: 0, anchor: '', note: `待对齐${parts.length ? `：${parts.join('；')}` : ''}` }
}

/** 配音复位为「待重配」：结构保留、tailMs（hold 呼吸预算，冻结参数）继承 */
function resetNarration(narration: ShotNarration): ShotNarration {
  return {
    assetId: '',
    source: 'none',
    voice: '',
    model: '',
    durationMs: 0,
    tailMs: narration.tailMs,
    words: [],
    alignedBy: '',
    textSnapshot: '',
  }
}

/**
 * 实例化模板为新项目：
 * - id 全部重生成（项目 + 每镜）
 * - 槽位替换：scripts 给了新台词的槽用新台词，其余保留占位文本待 AI 改写；{{topic}} 全文替换
 * - 时长按占比重排：durationSec = durationRatio × 目标总时长（audio-first：配音生成后再精确化）
 * - beats 保留模式清空时刻、narration 复位待重配、素材引用清空
 * - 锁定项（motion/seam/sound/notes 等参数）原样继承
 */
export function instantiateTemplate(
  rawTemplate: ProjectTemplate,
  rawInput: TemplateInstantiateInputDraft,
  options: InstantiateOptions = {},
): Project {
  const template = ProjectTemplateSchema.parse(rawTemplate)
  const input = TemplateInstantiateInputSchema.parse(rawInput)
  const now = options.now ?? new Date()
  const idFactory = options.idFactory ?? defaultIdFactory
  const nowIso = now.toISOString()

  const skeletonTotalSec = template.skeleton.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const targetTotalSec = input.targetDurationSec ?? skeletonTotalSec
  const fillTopic = (text: string) => text.split(TOPIC_PLACEHOLDER).join(input.topic)

  const shots: Shot[] = template.skeleton.shots.map((shot, index) => {
    const slot = template.slots[index]
    const userScript = input.scripts[shot.id]?.trim()
    return {
      ...shot,
      id: idFactory('shot'),
      sequence: index + 1,
      durationSec: clampDurationSec(slot.durationRatio * targetTotalSec),
      scriptText: userScript ? userScript : fillTopic(shot.scriptText),
      visualPrompt: fillTopic(shot.visualPrompt),
      narration: shot.narration ? resetNarration(shot.narration) : undefined,
      beats: shot.beats?.map(clearBeatTiming),
      assetVersions: [],
      activeAssetId: undefined,
      taskStatus: 'idle',
      reviewStatus: 'unreviewed',
      // 叙事结构（角色/缺口闭环）继承；主题绑定的内容（类比/来源/核实状态）清空待重建
      science: shot.science
        ? { ...shot.science, analogy: '', sources: [], factCheck: 'unverified', refutation: '' }
        : undefined,
    }
  })

  const title = (input.title || `${input.topic}（${template.name}）`).slice(0, 120)
  return ProjectSchema.parse({
    version: '1.0',
    id: idFactory('project'),
    title,
    brief:
      input.brief ||
      `由模板「${template.name}」实例化，主题：${input.topic}。运动/接缝/节拍模式/时长占比继承模板锁定项；台词与画面按占位符待填充，配音生成后时长与节拍将精确重排。`,
    aspectRatio: template.aspectRatio,
    status: 'draft',
    shots,
    createdAt: nowIso,
    updatedAt: nowIso,
    science: {
      topic: input.topic,
      audience: input.audience,
      keyTakeaway: input.keyTakeaway,
      misconceptions: [],
      openLoops: [],
    },
  } satisfies Project)
}

// ---------------------------------------------------------------------------
// lintTemplateFit：实例化项目 vs 模板骨架的 diff 体检
// ---------------------------------------------------------------------------

export type TemplateFitLevel = 'warn' | 'info'

export type TemplateFitFinding = {
  id: string
  level: TemplateFitLevel
  /** 1 起、按分镜表当前顺序的镜头号；全片级发现不带 */
  shotSequence?: number
  title: string
  detail: string
}

export type TemplateFitStats = {
  slotCount: number
  shotCount: number
  totalSec: number
  /** 锁定占比槽位中实际占比与模板占比的最大相对偏差（0-n，0.3 = 30%） */
  maxRatioDeviation: number
}

export type TemplateFitReport = { findings: TemplateFitFinding[]; stats: TemplateFitStats }

/** 时长占比容差：偏差 > ±30% 提示改台词/接受偏差/拆合镜头（方案 §9.1 步 5） */
export const DURATION_RATIO_TOLERANCE = 0.3
/** 段位占比对照的绝对容差（吸收 durationRatio 四位小数舍入误差） */
const ARC_RATIO_EPSILON = 0.005

const FIT_LEVEL_RANK: Record<TemplateFitLevel, number> = { warn: 0, info: 1 }

/** motion 五个预设槽位（与 energy-curve 同口径；syncNotes/vector/seam 不参与漂移比对） */
const MOTION_PRESET_FIELDS = ['entrance', 'emphasis', 'exit', 'transitionOut', 'camera'] as const

/** 节拍动作分布签名：动作 → 次数（时刻无关，纯模式比对） */
function beatActionSignature(actions: readonly BeatEvent['action'][]): string {
  const counts = new Map<string, number>()
  for (const action of actions) counts.set(action, (counts.get(action) ?? 0) + 1)
  return [...counts.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([action, count]) => `${action}×${count}`)
    .join(' ')
}

/**
 * 模板贴合度体检（骨架是默认不是令：全部发现只建议不阻断）：
 * 1. template-shot-count（info）：镜头数偏离骨架（拆/合镜头后 arc 对照自动跳过）
 * 2. slot-role-mismatch（info）：槽位叙事角色被改
 * 3. slot-duration-deviation（warn）：锁定占比槽位偏差 > ±30%——台词过长/过短
 * 4. locked-motion-drift / locked-seam-drift / locked-rolltype-drift（info）：锁定参数被手动改动
 * 5. beat-pattern-drift（info）：节拍动作分布偏离模板模式
 * 6. arc-ratio / arc-energy（info）：段位实际占比/能量落出模板 arc 声明的区间带
 */
export function lintTemplateFit(
  template: ProjectTemplate,
  project: Project,
  presetEnergyById: PresetEnergyById = {},
): TemplateFitReport {
  const findings: TemplateFitFinding[] = []
  const slotCount = template.slots.length
  const shotCount = project.shots.length
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  let maxRatioDeviation = 0

  if (shotCount !== slotCount) {
    findings.push({
      id: 'template-shot-count',
      level: 'info',
      title: '镜头数量偏离骨架',
      detail: `模板骨架 ${slotCount} 镜，当前项目 ${shotCount} 镜。拆/合镜头是合法偏离（骨架是默认不是令），但 arc 段位对照将跳过；建议拆镜时让新镜继承同槽位锁定项、占比均分。`,
    })
  }

  const pairCount = Math.min(slotCount, shotCount)
  for (let index = 0; index < pairCount; index += 1) {
    const slot = template.slots[index]
    const shot = project.shots[index]
    const skeletonShot = template.skeleton.shots[index]
    const seq = index + 1

    // 2. 叙事角色比对
    const role = shot.science?.narrativeRole ?? ''
    if (role !== slot.role) {
      findings.push({
        id: `slot-role-mismatch-${seq}`,
        level: 'info',
        shotSequence: seq,
        title: '槽位叙事角色偏离',
        detail: `镜头 ${seq} 槽位角色应为「${NARRATIVE_ROLE_LABELS[slot.role]}」，当前为「${role ? (NARRATIVE_ROLE_LABELS as Record<string, string>)[role] ?? role : '未标注'}」。角色驱动能量基础分与段位归属，改角色等于改全片形状——确认是刻意偏离再保留。`,
      })
    }

    // 3. 时长占比偏差（仅锁定占比的槽位）
    if (slot.locked.includes('durationRatio') && totalSec > 0 && slot.durationRatio > 0) {
      const actualRatio = shot.durationSec / totalSec
      const deviation = Math.abs(actualRatio - slot.durationRatio) / slot.durationRatio
      maxRatioDeviation = Math.max(maxRatioDeviation, deviation)
      if (deviation > DURATION_RATIO_TOLERANCE) {
        const longer = actualRatio > slot.durationRatio
        findings.push({
          id: `slot-duration-deviation-${seq}`,
          level: 'warn',
          shotSequence: seq,
          title: '时长占比偏离锁定值',
          detail: `镜头 ${seq} 实际占全片 ${(actualRatio * 100).toFixed(1)}%，模板锁定 ${(slot.durationRatio * 100).toFixed(1)}%，偏差 ${(deviation * 100).toFixed(0)}% 超过 ±30%——此槽位台词${longer ? '过长，建议删句' : '过短，建议补一句'}。三选一：改台词 / 接受偏差 / ${longer ? '拆镜（新镜继承同槽位锁定项、占比均分）' : '与相邻镜合并'}。`,
        })
      }
    }

    // 4a. 锁定运动漂移
    if (slot.locked.includes('motion')) {
      const drifted = MOTION_PRESET_FIELDS.filter((field) => shot.motion[field] !== skeletonShot.motion[field])
      if (drifted.length > 0) {
        findings.push({
          id: `locked-motion-drift-${seq}`,
          level: 'info',
          shotSequence: seq,
          title: '已偏离模板锁定项（运动）',
          detail: `镜头 ${seq} 的运动槽位 ${drifted.join('、')} 与模板骨架不一致。缓动与手法是几十轮返工沉淀的质感所在（TEMPLATE.md：改了等于重做调校）——确认是刻意偏离再保留。`,
        })
      }
    }

    // 4b. 锁定接缝漂移（presetId + intent 两个结构字段）
    if (slot.locked.includes('seam')) {
      const seam = shot.motion.seam
      const skeletonSeam = skeletonShot.motion.seam
      const presetDrift = (seam?.presetId ?? '') !== (skeletonSeam?.presetId ?? '')
      const intentDrift = (seam?.intent ?? '') !== (skeletonSeam?.intent ?? '')
      if (presetDrift || intentDrift) {
        findings.push({
          id: `locked-seam-drift-${seq}`,
          level: 'info',
          shotSequence: seq,
          title: '已偏离模板锁定项（接缝）',
          detail: `镜头 ${seq} 接缝的 ${[presetDrift ? '转场预设' : '', intentDrift ? '叙事意图' : ''].filter(Boolean).join('与')} 与模板骨架不一致。接缝句式是全片交棒语法的一部分，逐缝改动会破坏能量曲线的交接节奏。`,
        })
      }
    }

    // 4c. 锁定 rollType 漂移
    if (slot.locked.includes('rollType') && shot.rollType !== skeletonShot.rollType) {
      findings.push({
        id: `locked-rolltype-drift-${seq}`,
        level: 'info',
        shotSequence: seq,
        title: '已偏离模板锁定项（A/B roll）',
        detail: `镜头 ${seq} 的 rollType 由模板的 ${skeletonShot.rollType} 改为 ${shot.rollType}。`,
      })
    }

    // 5. 节拍模式漂移：动作分布签名比对（时刻无关）
    if (slot.locked.includes('beatPattern') && slot.beatPattern.length > 0) {
      const expected = beatActionSignature(slot.beatPattern.map((pattern) => pattern.action))
      const actual = beatActionSignature((shot.beats ?? []).map((beat) => beat.action))
      if (expected !== actual) {
        findings.push({
          id: `beat-pattern-drift-${seq}`,
          level: 'info',
          shotSequence: seq,
          title: '节拍模式偏离模板',
          detail: `镜头 ${seq} 节拍动作分布为「${actual || '无节拍'}」，模板模式为「${expected}」。模板锁的是编排意图（本镜有几次入场/强调/数字滚动），毫秒对位由配音对齐链路重算——分布变了说明编排意图已改。`,
        })
      }
    }
  }

  // 6. arc 段位对照：仅在结构未拆合（数量一致）时执行，避免镜序范围错位误报
  if (shotCount === slotCount && totalSec > 0) {
    for (const segment of template.arc) {
      if (!segment.shotRange) continue
      const [from, to] = segment.shotRange
      if (to > shotCount) continue
      const segmentShots = project.shots.slice(from - 1, to)
      const segmentSec = segmentShots.reduce((sum, shot) => sum + shot.durationSec, 0)
      const ratio = segmentSec / totalSec
      if (ratio < segment.ratioRange[0] - ARC_RATIO_EPSILON || ratio > segment.ratioRange[1] + ARC_RATIO_EPSILON) {
        findings.push({
          id: `arc-ratio-${segment.name}`,
          level: 'info',
          shotSequence: from,
          title: `段位「${segment.name}」占比出带`,
          detail: `段位「${segment.name}」（镜头 ${from}~${to}）实际占全片 ${(ratio * 100).toFixed(1)}%，模板段位带为 ${(segment.ratioRange[0] * 100).toFixed(0)}%-${(segment.ratioRange[1] * 100).toFixed(0)}%。${segment.note ? `段位说明：${segment.note}` : ''}`,
        })
      }
      segmentShots.forEach((shot, offset) => {
        const energy = shotEnergy(shot, presetEnergyById)
        if (energy < segment.energyBand[0] || energy > segment.energyBand[1]) {
          findings.push({
            id: `arc-energy-${segment.name}-${from + offset}`,
            level: 'info',
            shotSequence: from + offset,
            title: `段位「${segment.name}」能量出带`,
            detail: `镜头 ${from + offset} 能量分 ${energy}，超出段位「${segment.name}」能量带 ${segment.energyBand[0]}-${segment.energyBand[1]}。建议调运动档或确认为刻意兴趣点（骨架画底、实际压线、偏差点名）。`,
          })
        }
      })
    }
  }

  findings.sort(
    (a, b) => FIT_LEVEL_RANK[a.level] - FIT_LEVEL_RANK[b.level] || (a.shotSequence ?? 0) - (b.shotSequence ?? 0),
  )

  return {
    findings,
    stats: {
      slotCount,
      shotCount,
      totalSec: round1(totalSec),
      maxRatioDeviation: Math.round(maxRatioDeviation * 1000) / 1000,
    },
  }
}
