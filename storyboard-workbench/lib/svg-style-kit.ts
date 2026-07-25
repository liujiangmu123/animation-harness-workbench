/**
 * SVG 风格套件编译器（风格沉淀层的纯函数兜底）。
 *
 * 两条产出路径：
 * 1. 图片提取链路：视觉模型直接输出 svgKit（style-extractor 的提取 prompt 已含该字段）——最准；
 * 2. 本文件 compileSvgKit：从 StylePreset 既有字段（palette/texture/lighting/firstImpression/
 *    styleSuffix）确定性编译——覆盖 349 个内置风格与旧自建风格，应用风格时自动派生，开箱可用。
 *
 * 设计依据（2026-07 调研结论）：
 * - LLM 写 SVG 是代码生成而非扩散采样，风格维度是图形语言/线条/渐变策略，不是光影质感词；
 * - 名词锚点优于形容词堆砌；色板必须给 hex；禁项写「最容易破坏该风格的画法」。
 */

import type { StylePreset, SvgStyleKit } from '@/lib/contracts'

/** grainLevel 档位 → SVG 质感策略（SVG 的颗粒走 feTurbulence 或点阵，不存在胶片颗粒） */
function gradientPolicyOf(preset: StylePreset): string {
  const grain = preset.texture?.grainLevel ?? 0
  const finish = preset.surface?.finish ?? 'matte'
  const parts: string[] = []
  if (finish === 'gloss' || finish === 'satin') {
    parts.push('subtle linear gradients allowed for sheen (max 2 stops, same-hue)')
  } else {
    parts.push('flat solid fills preferred; at most one subtle same-hue linear gradient for depth')
  }
  if (grain >= 2) parts.push('optional fine grain via single feTurbulence overlay at low opacity')
  else parts.push('no noise filters')
  return parts.join('; ')
}

/** 边缘品质中文描述 → 线条规格英文短语（描述性映射，未命中给保守默认） */
function strokeSpecOf(preset: StylePreset): string {
  const edge = `${preset.texture?.edgeQuality ?? ''} ${preset.firstImpression?.edgeFeel ?? ''}`
  if (/矢量|干净|锐|sharp|clean/i.test(edge)) return 'crisp geometric edges, no strokes or hairline 1.5px strokes, stroke-linejoin round'
  if (/柔|gentle|soft|水|湿/i.test(edge)) return 'rounded corners everywhere, 2-3px soft strokes with stroke-linecap round, organic blob shapes welcome'
  return 'consistent 2px strokes with round caps, or clean filled shapes without strokes — pick one and keep it uniform'
}

/** 从 palette 组装 SVG 色板行（role + hex，逐字进生成 prompt） */
export function svgPaletteLineOf(preset: StylePreset): string {
  const { bg, primary, secondary, accent } = preset.palette
  return `background ${bg}, primary ${primary}, secondary ${secondary}, accent ${accent.join(' / ')}`
}

/** mood 中文情绪词 → 英文母题池的保守派生（无 feelLexicon 时的兜底：给通用几何母题） */
function motifsOf(preset: StylePreset): string[] {
  const fromLexicon = preset.feelLexicon
    .map((entry) => entry.promptPhrase.trim())
    .filter(Boolean)
    .slice(0, 4)
  if (fromLexicon.length > 0) return fromLexicon
  return ['scattered dots', 'thin concentric arcs', 'small plus marks', 'offset outline shapes']
}

/** 禁项：negativeDiscipline 的 avoid 词 + SVG 通病（跨风格恒禁） */
function bannedInSvgOf(preset: StylePreset): string[] {
  const fromDiscipline = preset.negativeDiscipline.map((entry) => entry.avoid.trim()).filter(Boolean).slice(0, 4)
  const universal = ['drop shadows', 'blur filters', 'photorealistic detail', 'embedded raster images', 'text elements']
  return [...new Set([...fromDiscipline, ...universal])]
}

/**
 * StylePreset → SvgStyleKit 确定性编译（纯函数，无 IO）。
 * svgStylePrompt 组装顺序：媒介宣称（转矢量语境）→ 第一眼气质 → 造型几何 → 温度 → 构图密度。
 * 有 styleSuffix 时抽取其风格核心短语拼前部——styleSuffix 是逐字锁定资产，语义最浓。
 */
export function compileSvgKit(preset: StylePreset): SvgStyleKit {
  const impression = preset.firstImpression
  const fragments: string[] = []
  // 媒介宣称转写为矢量插画语境：位图媒介（水彩/胶片）在 SVG 里表达为其图形化转译
  if (preset.mediumClaim.trim()) {
    fragments.push(`flat vector illustration interpreting the look of ${preset.mediumClaim.trim()}`)
  } else {
    fragments.push('flat vector illustration')
  }
  if (impression?.promptWords?.trim()) fragments.push(impression.promptWords.trim())
  if (preset.temperature?.promptWords?.trim()) fragments.push(preset.temperature.promptWords.trim())
  // styleSuffix 的前 40 词作为风格核心并入（剔除明显位图词）
  const suffix = preset.promptKit?.styleSuffix?.trim() ?? ''
  if (suffix) {
    const trimmed = suffix
      .split(/,\s*/)
      .filter((phrase) => !/film grain|bokeh|depth of field|photograph|lens|35mm|8k|render/i.test(phrase))
      .slice(0, 8)
      .join(', ')
    if (trimmed) fragments.push(trimmed)
  }
  fragments.push('geometric simplified shapes, generous negative space, cohesive visual weight')

  return {
    svgStylePrompt: fragments.filter(Boolean).join(', '),
    paletteLine: svgPaletteLineOf(preset),
    strokeSpec: strokeSpecOf(preset),
    gradientPolicy: gradientPolicyOf(preset),
    motifs: motifsOf(preset),
    bannedInSvg: bannedInSvgOf(preset),
  }
}

/** 风格预设的 svgKit 取用统一入口：显式字段优先，缺失时现场编译（应用风格/任务组装共用） */
export function svgKitOf(preset: StylePreset): SvgStyleKit {
  if (preset.svgKit && preset.svgKit.svgStylePrompt.trim()) return preset.svgKit
  return compileSvgKit(preset)
}
