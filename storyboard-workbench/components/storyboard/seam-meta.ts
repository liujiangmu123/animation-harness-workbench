import type { AudioBridge, MotionVector, SeamCarryOver, SeamIntent, SeamSpec, SfxCue } from '@/lib/contracts'
import { SEAM_INTENT_TEXT, type HeroChainNode, type SeamLintLevel } from '@/lib/library/seam-rules'

export const SEAM_LINT_LEVEL_ORDER: SeamLintLevel[] = ['error', 'warning', 'info']

export const SEAM_LINT_LEVEL_LABELS: Record<SeamLintLevel, string> = {
  error: '错误',
  warning: '警告',
  info: '提示',
}

/** 主体交接链节点：主体名的来源说明（悬停提示用） */
export const HERO_SOURCE_LABELS: Record<HeroChainNode['heroSource'], string> = {
  seam: '来自上一条缝的主体交接（carryOver toRole=hero）',
  prompt: '来自本镜画面提示词的「主体:」声明',
  none: '本镜未声明主体：可在画面提示词写「主体: ×××」，或在上一镜接缝里配置主体交接',
}

export const SEAM_INTENT_ORDER: SeamIntent[] = [
  'sequence',
  'parallel',
  'contrast',
  'zoom-in-detail',
  'zoom-out-context',
  'time-passage',
  'time-compress',
  'cause-effect',
  'analogy',
  'chapter',
  'reveal',
  'impact',
]

/** 意图中文名与 lint 层同源（seam-rules.SEAM_INTENT_TEXT），避免两处漂移 */
export const SEAM_INTENT_LABELS: Record<SeamIntent, string> = SEAM_INTENT_TEXT

/** 意图覆盖率低于此值时，体检统计条显示橙色提示（转场只是装饰而非论证） */
export const SEAM_INTENT_COVERAGE_WARN_RATIO = 0.4

export const VECTOR_SPEED_ORDER: MotionVector['speed'][] = ['static', 'slow', 'medium', 'fast']

export const VECTOR_SPEED_LABELS: Record<MotionVector['speed'], string> = {
  static: '静止',
  slow: '慢速',
  medium: '中速',
  fast: '快速',
}

export const CARRY_ROLE_ORDER: SeamCarryOver['fromRole'][] = ['hero', 'prop', 'background']

export const CARRY_ROLE_LABELS: Record<SeamCarryOver['fromRole'], string> = {
  hero: '主角',
  prop: '道具',
  background: '背景',
}

export const CARRY_TRANSFORM_ORDER: SeamCarryOver['transform'][] = ['position', 'scale-up', 'scale-down', 'morph']

export const CARRY_TRANSFORM_LABELS: Record<SeamCarryOver['transform'], string> = {
  position: '位移',
  'scale-up': '放大',
  'scale-down': '缩小',
  morph: '形变',
}

export const AUDIO_BRIDGE_ORDER: AudioBridge['type'][] = ['none', 'J', 'L']

export const AUDIO_BRIDGE_LABELS: Record<AudioBridge['type'], string> = {
  none: '无',
  J: 'J 桥（下镜声音先行）',
  L: 'L 桥（本镜声音滞后）',
}

export const MASK_SHAPE_ORDER: SeamSpec['maskShape'][] = ['', 'circle', 'inset', 'diagonal', 'custom']

export const MASK_SHAPE_LABELS: Record<SeamSpec['maskShape'], string> = {
  '': '无',
  circle: '圆形',
  inset: '内框',
  diagonal: '对角线',
  custom: '自定义',
}

export const SFX_TYPE_ORDER: SfxCue['type'][] = [
  'whoosh',
  'pop',
  'tick',
  'impact',
  'riser',
  'ding',
  'rumble',
  'shimmer',
  'custom',
]

export const SFX_TYPE_LABELS: Record<SfxCue['type'], string> = {
  whoosh: '呼啸 whoosh',
  pop: '弹出 pop',
  tick: '滴答 tick',
  impact: '重击 impact',
  riser: '上扬 riser',
  ding: '叮声 ding',
  rumble: '低鸣 rumble',
  shimmer: '微光 shimmer',
  custom: '自定义 custom',
}

export const SFX_SLOT_LABELS: Record<'entrance' | 'emphasis' | 'exit' | 'transitionOut' | 'camera' | 'manual', string> = {
  entrance: '入场',
  emphasis: '强调',
  exit: '退场',
  transitionOut: '转场',
  camera: '镜头',
  manual: '人工',
}
