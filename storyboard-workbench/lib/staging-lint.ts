import type { Project, Shot } from '@/lib/contracts'

/**
 * 构图体检（Staging Lint）：把迪士尼 staging 原则变成可静态检查的规则。
 * 依据：Thomas & Johnston《The Illusion of Life》(1981)——staging 是「把一个想法呈现得完全、明确无误」；
 * Lasseter (SIGGRAPH 1987)——一次只让观众看到一个想法，否则主要动作会被抢戏（upstaged）；
 * 剪影测试——姿态压成纯黑剪影仍应可读，分镜阶段即应检查。
 * 书写约定：visualPrompt 推荐写成「主体: … / 辅助: … / 背景: …」三段式，主体唯一。
 */

export type StagingLevel = 'error' | 'warn' | 'info'

export type StagingFinding = {
  id: string
  level: StagingLevel
  /** 1 起、按分镜表当前顺序的镜头号；全片级发现不带 */
  shotSequence?: number
  title: string
  detail: string
}

export type PromptStructure = {
  hero?: string
  support?: string
  background?: string
  structured: boolean
}

export type StagingStats = {
  shotCount: number
  /** 结构化率：声明了非空主体段的镜头占比 */
  structuredRatio: number
  avgElementCount: number
  /** 主体链完整度：相邻 hero 相同或接缝有 carryOver 的接缝占比；无接缝时记 1（链上没有断点） */
  heroChainRatio: number
}

export type StagingReport = { findings: StagingFinding[]; stats: StagingStats }

export const HERO_MISSING_MIN_ELEMENTS = 4
export const ELEMENT_OVERLOAD_MAX = 6
export const SUPPORT_HERO_RATIO = 1.5
export const STAGNANT_RUN = 3
export const CHAIN_WARN_RATIO = 0.5

const MARKER_RE = /(主体|主角|辅助|背景)\s*[:：]/g
const ELEMENT_SPLIT_RE = /[、，,;；。！？\n]|和|与|以及/
const CONTENT_RE = /[\p{Script=Han}A-Za-z0-9]/u
const LEVEL_RANK: Record<StagingLevel, number> = { error: 0, warn: 1, info: 2 }

/** 统一排序：error → warn → info，同级按镜头号（全片级发现排最前）；供提示词体检复用 */
export function compareStagingFindings(a: StagingFinding, b: StagingFinding): number {
  return LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || (a.shotSequence ?? 0) - (b.shotSequence ?? 0)
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

function round2(value: number): number {
  return Math.round(value * 100) / 100
}

function charCount(text: string): number {
  return [...text].length
}

function cleanSegment(raw: string): string {
  return raw.replace(/^[\s，,。;；、]+/, '').replace(/[\s，,。;；、]+$/, '')
}

/** 解析三段式标记：容错全角/半角冒号，「主角」是「主体」的同义词；标记后为空视为未声明 */
export function parsePromptStructure(prompt: string): PromptStructure {
  const matches = [...prompt.matchAll(MARKER_RE)]
  const segments: { hero?: string; support?: string; background?: string } = {}
  matches.forEach((match, index) => {
    const label = match[1]
    const key = label === '辅助' ? 'support' : label === '背景' ? 'background' : 'hero'
    const start = (match.index ?? 0) + match[0].length
    const end = index + 1 < matches.length ? matches[index + 1].index ?? prompt.length : prompt.length
    const value = cleanSegment(prompt.slice(start, end))
    if (segments[key] === undefined && value !== '') segments[key] = value
  })
  return { ...segments, structured: segments.hero !== undefined }
}

/** 元素计数启发式：按顿号/逗号/分号/句号/「和」「与」「以及」切分后数含实词的片段 */
export function estimateElementCount(prompt: string): number {
  if (!prompt.trim()) return 0
  const withoutMarkers = prompt.replace(MARKER_RE, '\n')
  return withoutMarkers.split(ELEMENT_SPLIT_RE).filter((part) => CONTENT_RE.test(part)).length
}

/** 生成三段式模板：原 prompt 保留为主体段初值，供一键插入 */
export function buildStructuredPromptTemplate(shot: Pick<Shot, 'visualPrompt'>): string {
  return `主体: ${shot.visualPrompt.trim()}\n辅助: \n背景: `
}

function countHeroMarkers(prompt: string): number {
  let count = 0
  for (const match of prompt.matchAll(MARKER_RE)) if (match[1] === '主体' || match[1] === '主角') count += 1
  return count
}

/** 宽容读取接缝 carryOver：motion/seam 缺失或结构异常时一律视为无交接 */
function seamCarryOverCount(shot: Shot): number {
  const motion: unknown = shot.motion
  if (typeof motion !== 'object' || motion === null) return 0
  const seam = (motion as { seam?: unknown }).seam
  if (typeof seam !== 'object' || seam === null) return 0
  const carryOver = (seam as { carryOver?: unknown }).carryOver
  return Array.isArray(carryOver) ? carryOver.length : 0
}

export function lintStaging(project: Project): StagingReport {
  const shots = project.shots
  const findings: StagingFinding[] = []
  const parses = shots.map((shot) => parsePromptStructure(shot.visualPrompt))
  const elementCounts = shots.map((shot) => estimateElementCount(shot.visualPrompt))

  shots.forEach((shot, index) => {
    const sequence = index + 1
    const parsed = parses[index]
    const elementCount = elementCounts[index]

    if (!parsed.structured && elementCount >= HERO_MISSING_MIN_ELEMENTS) {
      findings.push({
        id: `hero-missing-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '未声明主体',
        detail: `画面约有 ${elementCount} 个元素却没有声明主体，生成器会平均用力。建议用「主体:」标记唯一主角，把其余元素移到「辅助:」「背景:」。`,
      })
    }

    if (countHeroMarkers(shot.visualPrompt) >= 2) {
      findings.push({
        id: `multi-hero-${sequence}`,
        level: 'error',
        shotSequence: sequence,
        title: '声明了多个主体',
        detail: '「主体:」（或「主角:」）标记出现了不止一次，而一屏只能有一个主体。Staging 原则要求一次只呈现一个想法，请保留唯一主角，其余改为「辅助:」或「背景:」。',
      })
    }

    if (elementCount > ELEMENT_OVERLOAD_MAX) {
      findings.push({
        id: `element-overload-${sequence}`,
        level: 'warn',
        shotSequence: sequence,
        title: '元素过载',
        detail: `画面罗列了约 ${elementCount} 个元素，世界级动画的一屏通常 ≤3 个叙事元素。把次要项移到「背景:」，或拆分成多个镜头。`,
      })
    }

    if (parsed.hero !== undefined && parsed.support !== undefined) {
      const heroLen = charCount(parsed.hero)
      const supportLen = charCount(parsed.support)
      if (supportLen > heroLen * SUPPORT_HERO_RATIO) {
        findings.push({
          id: `hero-support-collision-${sequence}`,
          level: 'warn',
          shotSequence: sequence,
          title: '辅助喧宾夺主',
          detail: `辅助段 ${supportLen} 字，比主体段（${heroLen} 字）还详细，喧宾夺主。辅助只为强化主体存在，请精简辅助描述，或把关键细节还给主体段。`,
        })
      }
    }

    if (parsed.hero !== undefined) {
      const parallelNouns = parsed.hero.split('、').map((part) => part.trim()).filter((part) => part.length > 0)
      if (parallelNouns.length >= 2) {
        findings.push({
          id: `silhouette-unreadable-${sequence}`,
          level: 'info',
          shotSequence: sequence,
          title: '主体剪影不可读',
          detail: `主体段「${parsed.hero}」包含 ${parallelNouns.length} 个并列名词，主体本身是复合体，剪影测试难以通过。建议收敛为单一可辨形状，把其余并列项移到「辅助:」。`,
        })
      }
    }
  })

  let runStart = 0
  for (let i = 1; i <= shots.length; i += 1) {
    const headQualifies = parses[runStart].hero !== undefined && shots[runStart].mediaType === 'image'
    const continues =
      i < shots.length &&
      headQualifies &&
      shots[i].mediaType === 'image' &&
      parses[i].hero !== undefined &&
      parses[i].hero === parses[runStart].hero
    if (continues) continue
    const runLength = i - runStart
    if (runLength >= STAGNANT_RUN && headQualifies) {
      findings.push({
        id: `hero-stagnant-${runStart + 1}-${i}`,
        level: 'info',
        shotSequence: runStart + 1,
        title: '主体连续静止',
        detail: `主体「${parses[runStart].hero}」连续 ${runLength} 镜完全相同且都是静态图。建议变化景别（特写/全景交替），或让主体做一次交接（在接缝处配置 carryOver）。`,
      })
    }
    runStart = i
  }

  for (let i = 0; i + 1 < shots.length; i += 1) {
    const prevHero = parses[i].hero
    const nextHero = parses[i + 1].hero
    if (prevHero === undefined || nextHero === undefined || prevHero === nextHero) continue
    if (seamCarryOverCount(shots[i]) > 0) continue
    findings.push({
      id: `hero-jump-${i + 2}`,
      level: 'info',
      shotSequence: i + 2,
      title: '主体硬切换',
      detail: `主体从「${prevHero}」直接换成「${nextHero}」，上一镜主角瞬间消失。考虑在运动设计里为该接缝配置 carryOver 交接，让前镜主角降级为道具/背景后再退场。`,
    })
  }

  findings.sort(compareStagingFindings)

  const structuredCount = parses.filter((parsed) => parsed.structured).length
  const seamTotal = Math.max(shots.length - 1, 0)
  let intactSeams = 0
  for (let i = 0; i + 1 < shots.length; i += 1) {
    const sameHero = parses[i].hero !== undefined && parses[i].hero === parses[i + 1].hero
    if (sameHero || seamCarryOverCount(shots[i]) > 0) intactSeams += 1
  }

  const stats: StagingStats = {
    shotCount: shots.length,
    structuredRatio: shots.length > 0 ? round2(structuredCount / shots.length) : 0,
    avgElementCount: shots.length > 0 ? round1(elementCounts.reduce((sum, count) => sum + count, 0) / shots.length) : 0,
    heroChainRatio: seamTotal > 0 ? round2(intactSeams / seamTotal) : 1,
  }

  return { findings, stats }
}
