import type { MotionCategory, MotionEnergy, MotionPreset } from '@/lib/contracts'

export const MOTION_CATEGORY_LABELS: Record<MotionCategory, string> = {
  entrance: '入场',
  exit: '退场',
  emphasis: '强调',
  transition: '转场',
  camera: '镜头',
  choreography: '编排',
  ambient: '氛围',
  data: '数据',
  text: '文字',
}

export const MOTION_CATEGORY_ORDER: MotionCategory[] = [
  'entrance',
  'exit',
  'emphasis',
  'transition',
  'camera',
  'choreography',
  'ambient',
  'data',
  'text',
]

export const MOTION_ENERGY_LABELS: Record<MotionEnergy, string> = {
  calm: '平缓',
  medium: '适中',
  high: '高能',
}

// ── 来源维度（内置 / shotcraft 移植包 / 物理演示包 / 用户自定义）──────────
// id 前缀是包身份的第一判据：sc-/phy- 挂靠包升格并入主表后 builtIn 会翻 true，
// 但前缀不变、仍应标为各自来源；其余预设按 builtIn 区分内置与自定义。
export type MotionSource = 'builtin' | 'shotcraft' | 'physics' | 'custom'

export const MOTION_SOURCE_LABELS: Record<MotionSource, string> = {
  builtin: '内置',
  shotcraft: 'shotcraft',
  physics: '物理',
  custom: '自定义',
}

export const MOTION_SOURCE_ORDER: MotionSource[] = ['builtin', 'shotcraft', 'physics', 'custom']

export function motionSourceOf(preset: Pick<MotionPreset, 'id' | 'builtIn'>): MotionSource {
  if (preset.id.startsWith('sc-')) return 'shotcraft'
  if (preset.id.startsWith('phy-')) return 'physics'
  return preset.builtIn ? 'builtin' : 'custom'
}
