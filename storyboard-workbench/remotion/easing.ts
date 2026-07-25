/**
 * 日式运动语法的确定性缓动库:タメツメ(蓄力爆发)/間拍停帧/冲击帧。
 * 全部为纯函数(无随机、无时间源),供 interpolate/linearTiming 的 easing 与叠层不透明度使用。
 */

/** 进度截断到 [0,1],非有限值按 0 处理 */
export function clamp01(t: number): number {
  if (!Number.isFinite(t)) return 0
  return t < 0 ? 0 : t > 1 ? 1 : t
}

export function easeInCubic(t: number): number {
  const x = clamp01(t)
  return x * x * x
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t)
  const inv = 1 - x
  return 1 - inv * inv * inv
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t)
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}

/** タメツメ默认时间配比:前 70% 时间蓄力、后 30% 爆发(调研口径 蓄 65-75%/爆 25-35%) */
export const TAME_DEFAULT_CHARGE_RATIO = 0.7
/** 蓄力段末端到达的进度(~15%):动作在爆发前只完成一小截,张力全在时间占比里 */
export const TAME_CHARGE_PROGRESS = 0.15

/**
 * タメツメ两段式缓动:
 * - 蓄力段 t∈[0,chargeRatio]:ease-in-out 三次曲线缓慢推进到 chargeProgress(默认 15%);
 * - 爆发段 t∈(chargeRatio,1]:ease-out 三次曲线从 chargeProgress 冲到 100%(入段瞬时速度
 *   ≈ 3(1-chargeProgress)/(1-chargeRatio) ≈ 8.5 倍平均速度,即"啪地弹出"),随后减速落定。
 * 分段点 C0 连续(左右极限均为 chargeProgress),整体单调递增,f(0)=0、f(1)=1。
 */
export function tameTsume(
  t: number,
  chargeRatio: number = TAME_DEFAULT_CHARGE_RATIO,
  chargeProgress: number = TAME_CHARGE_PROGRESS,
): number {
  const x = clamp01(t)
  const ratio = Number.isFinite(chargeRatio) ? Math.min(0.95, Math.max(0.05, chargeRatio)) : TAME_DEFAULT_CHARGE_RATIO
  const peak = Number.isFinite(chargeProgress)
    ? Math.min(0.6, Math.max(0.01, chargeProgress))
    : TAME_CHARGE_PROGRESS
  if (x <= ratio) return peak * easeInOutCubic(x / ratio)
  return peak + (1 - peak) * easeOutCubic((x - ratio) / (1 - ratio))
}

/**
 * 間拍停帧缓动:前 (1-holdRatio) 时间内按 ease(默认 ease-out 三次)正常完成 0→1,
 * 末段 holdRatio 时间完全静止保持 1(止め絵的"动作先落定、画面停住等切")。
 * holdRatio 截到 [0,0.9];f(0)=0、f(1)=1、t≥1-holdRatio 时恒为 1。
 */
export function maBeatHold(
  t: number,
  holdRatio: number,
  ease: (v: number) => number = easeOutCubic,
): number {
  const x = clamp01(t)
  const hold = Number.isFinite(holdRatio) ? Math.min(0.9, Math.max(0, holdRatio)) : 0
  const active = 1 - hold
  if (x >= active) return 1
  return ease(x / active)
}

/** 冲击帧逐帧衰减系数:命中后每帧余 35%,3 帧内衰减到 5% 以下 */
export const IMPACT_DECAY = 0.35

/**
 * 冲击帧不透明度:命中帧(frame===atFrame)返回 1,随后按 0.35^d 指数衰减
 * (+1 帧 0.35、+2 帧 0.12、+3 帧 0.04),低于 0.02 归 0;命中前恒为 0。
 */
export function impactFlash(frame: number, atFrame: number): number {
  const d = frame - atFrame
  if (!Number.isFinite(d) || d < 0) return 0
  const value = IMPACT_DECAY ** d
  return value < 0.02 ? 0 : value
}

// ---------- 缓动人格库:确定性命名缓动(全部纯函数,t∈[0,1] 端点=0/1,无随机无时间源) ----------

/**
 * back.out 过冲缓动(通用式):s 控制过冲幅度。
 * 峰值出现在 x=-2s/(3(s+1)),s=1.4 时过冲 ≈7%(轻快档,低于 12% 的「廉价 spring」禁区);
 * s=1.70158 为 CSS 经典参数(过冲 ≈10%)。
 */
export function easeBackOut(t: number, s = 1.4): number {
  const x = clamp01(t) - 1
  return 1 + (s + 1) * x * x * x + s * x * x
}

/** 果断人格衰减指数:2^(-10t) 为 CSS/GSAP expo.out 经典参数,前 35% 时间完成 ≈91% 行程 */
export const RESOLUTE_EXPO_RATE = 10
const RESOLUTE_NORM = 1 - 2 ** -RESOLUTE_EXPO_RATE

/**
 * 果断:expo.out 归一化闭式 (1−2^(−10t))/(1−2^(−10))——
 * 起步斜率 ≈6.9 倍平均速度(入画即到位),全程单调、处处可导、无过冲,端点精确 0/1。
 */
export function easeResolute(t: number): number {
  const x = clamp01(t)
  if (x >= 1) return 1
  return (1 - 2 ** (-RESOLUTE_EXPO_RATE * x)) / RESOLUTE_NORM
}

/** 弹性人格物理参数:ζ=0.6(过冲 e^(−ζπ/√(1−ζ²)) ≈9.5%,出「过冲>12% 禁区」)、ωn=10(一个归一时长内落定) */
export const SPRINGY_ZETA = 0.6
export const SPRINGY_OMEGA = 10
const SPRINGY_DECAY = SPRINGY_ZETA * SPRINGY_OMEGA
const SPRINGY_OMEGA_D = SPRINGY_OMEGA * Math.sqrt(1 - SPRINGY_ZETA * SPRINGY_ZETA)

/** 欠阻尼弹簧阶跃响应闭式解(未修尾):x(t) = 1 − e^(−ζωt)·(cos ω_d t + (ζω/ω_d)·sin ω_d t) */
function springyRaw(x: number): number {
  return (
    1 -
    Math.exp(-SPRINGY_DECAY * x) *
      (Math.cos(SPRINGY_OMEGA_D * x) + (SPRINGY_DECAY / SPRINGY_OMEGA_D) * Math.sin(SPRINGY_OMEGA_D * x))
  )
}

/** 闭式解在 t=1 的残差(≈0.15%),按 t 线性回填保证 f(1) 精确=1 */
const SPRINGY_TAIL = 1 - springyRaw(1)

/**
 * 弹性:简化 spring 的确定性闭式近似(等效 Remotion spring{damping:12,stiffness:100,mass:1} 档)。
 * 首峰在 t=π/ω_d≈0.39、过冲 ≈9.5%,随后余振收敛;端点精确 0/1。
 */
export function easeSpringy(t: number): number {
  const x = clamp01(t)
  if (x <= 0) return 0
  if (x >= 1) return 1
  return springyRaw(x) + SPRINGY_TAIL * x
}

/** 机械人格的急停点:匀速推进到 85% 时间即到位,余下时间完全静止 */
export const MECHANICAL_STOP_T = 0.85

/** 机械:匀速直线推进 + 急停(无减速缓冲=机器指令感),f 在停点后恒为 1 */
export function easeMechanical(t: number): number {
  const x = clamp01(t)
  return Math.min(1, x / MECHANICAL_STOP_T)
}

/** 呼吸:sine.inOut,(1−cos πt)/2,起止皆柔的对称节律 */
export function easeBreath(t: number): number {
  return (1 - Math.cos(Math.PI * clamp01(t))) / 2
}

/** 丝滑:power4.out(五次方减速),无过冲、半程已完成 ≈97% 行程、收尾极长 */
export function easeSilky(t: number): number {
  const inv = 1 - clamp01(t)
  return 1 - inv * inv * inv * inv * inv
}

export type EasingPersonaId =
  | 'resolute'
  | 'steady'
  | 'brisk'
  | 'springy'
  | 'mechanical'
  | 'breath'
  | 'tame-burst'
  | 'silky'

export type EasingPersona = {
  id: EasingPersonaId
  /** 中文人格名 */
  label: string
  /** 归一化缓动:t∈[0,1] → 进度,端点精确 0/1 */
  fn: (t: number) => number
  /** 中文情绪描述:选型时读这句 */
  feel: string
}

const PERSONA_RESOLUTE: EasingPersona = {
  id: 'resolute',
  label: '果断',
  fn: easeResolute,
  feel: '干脆利落:前 1/3 时间完成九成行程,落定不拖泥带水',
}
const PERSONA_STEADY: EasingPersona = {
  id: 'steady',
  label: '沉稳',
  fn: easeInOutCubic,
  feel: '从容进出:对称加减速(power2.inOut),像重物被稳稳放下',
}
const PERSONA_BRISK: EasingPersona = {
  id: 'brisk',
  label: '轻快',
  fn: (t) => easeBackOut(t, 1.4),
  feel: '跃然入位:back.out(1.4) 小过冲 ≈7% 后回弹,俏皮但不廉价',
}
const PERSONA_SPRINGY: EasingPersona = {
  id: 'springy',
  label: '弹性',
  fn: easeSpringy,
  feel: 'Q 弹落定:欠阻尼弹簧(ζ0.6)首峰过冲 ≈9.5%,余振迅速收敛',
}
const PERSONA_MECHANICAL: EasingPersona = {
  id: 'mechanical',
  label: '机械',
  fn: easeMechanical,
  feel: '指令执行:匀速推进、到位急停,不带人情味的精确',
}
const PERSONA_BREATH: EasingPersona = {
  id: 'breath',
  label: '呼吸',
  fn: easeBreath,
  feel: '气息起伏:sine.inOut 对称节律,适合静景的缓慢显隐',
}
const PERSONA_TAME_BURST: EasingPersona = {
  id: 'tame-burst',
  label: '蓄爆',
  fn: (t) => tameTsume(t),
  feel: 'タメツメ:前 70% 时间蓄力憋住,最后 30% 瞬间爆发到位',
}
const PERSONA_SILKY: EasingPersona = {
  id: 'silky',
  label: '丝滑',
  fn: easeSilky,
  feel: '高级滑行:五次方长尾减速,入画极快、收尾如丝般延绵',
}

/** 缓动人格全表:入场/强调动画的「性格」词典,按 id 精确选用或经 personaForEnergy 按能量档映射 */
export const EASING_PERSONAS: readonly EasingPersona[] = [
  PERSONA_RESOLUTE,
  PERSONA_STEADY,
  PERSONA_BRISK,
  PERSONA_SPRINGY,
  PERSONA_MECHANICAL,
  PERSONA_BREATH,
  PERSONA_TAME_BURST,
  PERSONA_SILKY,
]

const PERSONA_BY_ID = new Map<string, EasingPersona>(EASING_PERSONAS.map((persona) => [persona.id, persona]))

/** 按 id 取人格;未知/缺省返回 undefined(调用方回落能量档映射) */
export function easingPersona(id: string | undefined): EasingPersona | undefined {
  return id ? PERSONA_BY_ID.get(id) : undefined
}

/** 能量档字面量(与 props.RenderEnergy 同构,此处独立定义避免反向依赖) */
export type EnergyLevel = 'calm' | 'low' | 'medium' | 'high'

/**
 * energy → 人格的默认映射(纯查表):
 * calm=沉稳(止め絵落定后静止,对称减速最服帖)、low=呼吸(轻声细语)、
 * medium=轻快(默认叙事节奏加一点弹跳感)、high=蓄爆(タメツメ,与 MotionShell 高能量入场同族)。
 * 果断/机械/丝滑/弹性不入默认映射,经 scene.easingPersonaId 显式点名使用。
 */
const ENERGY_PERSONA_TABLE: Record<EnergyLevel, EasingPersona> = {
  calm: PERSONA_STEADY,
  low: PERSONA_BREATH,
  medium: PERSONA_BRISK,
  high: PERSONA_TAME_BURST,
}

/** energy → 人格 id 的只读快照(报告/断言用) */
export const ENERGY_PERSONA: Readonly<Record<EnergyLevel, EasingPersonaId>> = {
  calm: ENERGY_PERSONA_TABLE.calm.id,
  low: ENERGY_PERSONA_TABLE.low.id,
  medium: ENERGY_PERSONA_TABLE.medium.id,
  high: ENERGY_PERSONA_TABLE.high.id,
}

export function personaForEnergy(energy: EnergyLevel): EasingPersona {
  return ENERGY_PERSONA_TABLE[energy]
}
