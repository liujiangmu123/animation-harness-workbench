import type { StylePreset } from '@/lib/contracts'

/**
 * 风格预设质量审计：检查一个风格是否具备「可直接投产」的最小完整度。
 * 纯函数、零 IO——列表 API 对每个风格现算 auditPassed，UI 用它挂防回归角标。
 */

const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/
const MOTION_ENERGY_VALUES = new Set(['calm', 'medium', 'high'])

/** 返回缺陷清单；空数组表示通过审计 */
export function auditStylePreset(style: StylePreset): string[] {
  const defects: string[] = []

  const kit = style.promptKit
  if (!kit) {
    defects.push('缺少 promptKit：无法逐字锁定图像提示词')
  } else {
    if (!kit.styleSuffix.trim()) defects.push('promptKit.styleSuffix 为空')
    if (!kit.paletteLine.trim()) defects.push('promptKit.paletteLine 为空')
    if (!kit.negativePrompt.trim()) defects.push('promptKit.negativePrompt 为空')
    if (kit.bannedWords.filter((word) => word.trim()).length < 1) {
      defects.push('promptKit.bannedWords 至少需要 1 个非空禁用词')
    }
  }

  const paletteEntries: Array<[string, string]> = [
    ['palette.bg', style.palette.bg],
    ['palette.primary', style.palette.primary],
    ['palette.secondary', style.palette.secondary],
    ...style.palette.accent.map((color, index): [string, string] => [`palette.accent[${index}]`, color]),
  ]
  for (const [label, color] of paletteEntries) {
    if (!HEX_COLOR_PATTERN.test(color.trim())) defects.push(`${label} 非法 hex 色值：${color || '(空)'}`)
  }

  if (!style.design.includes('字幕安全区')) defects.push('design 文档缺少「字幕安全区」约定')
  if (!style.design.includes('禁止项')) defects.push('design 文档缺少「禁止项」章节')

  if (!MOTION_ENERGY_VALUES.has(style.motionDefaults.energy)) {
    defects.push('motionDefaults.energy 未设置有效档位')
  }

  return defects
}

export function isStyleAuditPassed(style: StylePreset): boolean {
  return auditStylePreset(style).length === 0
}
