/**
 * shotcraft 技法工具箱:从参考仓库(05video-shotcraft参考)拆解移植的确定性动效纯函数。
 * 覆盖六组技法:确定性伪随机(mulberry32/hashSeed)、拖拽层级错帧(lagged)、
 * 落地弹与 press 缓动(settleBezier/pressBounce)、硬加速节拍(accelInterval)、
 * 残影参数(ghostTrail)、冲击震屏(impactShakeAt)。
 * 全部为纯函数:无随机源、无时间源、无 DOM,同输入恒同输出,渲染逐帧可复现。
 * 技法出处、参数验收口径与推导:docs/research/2026-07-20-shotcraft源码技法拆解.md。
 */

// ---------- 确定性伪随机 ----------

/**
 * mulberry32 确定性伪随机数发生器:同一种子永远产出同一序列(shotcraft helpers/rand.ts 同算法)。
 * 用于「一个元素要抽多个随机量」的流式场景:const rand = mulberry32(hashSeed('pile', k)),
 * 依次 rand() 取抖动 x/y/旋转。全程整数位运算,跨平台逐位一致;渲染端禁止 Math.random。
 */
export function mulberry32(seed: number): () => number {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * 从任意字符串/数字组合派生 32 位无符号种子(xmur3 风格混合)。
 * 同参数恒同种子;参数顺序敏感;各 part 间以不可见分隔符相接,('a','b') 与 ('ab') 不同种;
 * 数字内部加 '#' 前缀,与同形字符串产出不同种子(hashSeed(12) ≠ hashSeed('12')),
 * 避免元素名恰为数字时与序号种子撞车。
 */
export function hashSeed(...parts: Array<string | number>): number {
  const text = parts.map((part) => (typeof part === 'number' ? `#${part}` : part)).join('\u001f')
  let h = 0x9e3779b9
  for (let i = 0; i < text.length; i += 1) {
    h = Math.imul(h ^ text.charCodeAt(i), 0x85ebca6b)
    h = (h << 13) | (h >>> 19)
  }
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b)
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35)
  return (h ^ (h >>> 16)) >>> 0
}

// ---------- 拖拽层级错帧(follow-through) ----------

/**
 * 拖拽层级错帧:返回滞后层应采样的驱动帧,喂给与主体同一条纯轨迹函数。
 * 模式来自 shotcraft helpers/motion.ts 的 lagged:滞后层 = 主体轨迹在 frame−lagFrames
 * 处的取值,逐层加大 lag(阴影 2f、残影 4f)即得「卡体先停、阴影随后、残影最后消散」
 * 的层级停稳,全程无逐帧状态累积。
 * 相比参考实现额外加两道夹钳:
 * - 上界 baseDone:frame ≥ baseDone+lagFrames 后恒返回 baseDone,即使轨迹本身不落定
 *   (如正弦漂浮)也保证全体层在期限后逐帧完全相同(真静止验收口径);
 * - 下界 0:避免把负帧喂给只定义在 [0,∞) 的轨迹(滞后层在开场 lagFrames 帧内持起始姿态)。
 */
export function lagged(frame: number, baseDone: number, lagFrames: number): number {
  return Math.max(0, Math.min(frame - lagFrames, baseDone))
}

// ---------- 落地弹 / press 回弹缓动 ----------

/**
 * cubic-bezier 求解器(与 CSS/Remotion Easing.bezier 同构,自实现以保持本模块零依赖):
 * 牛顿迭代 8 轮 + 二分兜底解 x(u)=t,返回 y(u)。y 控制点越界(y2>1)时产生过冲——
 * 这正是「落地弹」的来源;t 越界一律截断到端点值(落定后无残振)。
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by
  const sampleX = (u: number) => ((ax * u + bx) * u + cx) * u
  const sampleY = (u: number) => ((ay * u + by) * u + cy) * u
  const sampleDX = (u: number) => (3 * ax * u + 2 * bx) * u + cx
  const solveU = (x: number) => {
    let u = x
    for (let i = 0; i < 8; i += 1) {
      const err = sampleX(u) - x
      if (Math.abs(err) < 1e-7) return u
      const slope = sampleDX(u)
      if (Math.abs(slope) < 1e-6) break
      u -= err / slope
    }
    // 二分兜底:x1/x2∈[0,1] 时 x(u) 在 [0,1] 上单调,必然收敛
    let lo = 0
    let hi = 1
    u = x
    while (hi - lo > 1e-7) {
      if (sampleX(u) < x) lo = u
      else hi = u
      u = (lo + hi) / 2
    }
    return u
  }
  return (t: number) => {
    if (t <= 0) return 0
    if (t >= 1) return 1
    return sampleY(solveU(t))
  }
}

/**
 * 落地弹(shotcraft SceneFlyIn SETTLE_EASE 验收参数 bezier(0.3,0,0.25,1.15)):
 * 行程在 ~87% 时间处过冲 ≈1.3% 再落回 1,配合悬停高度归零读作「轻压落座」;
 * 过冲远低于 12% 的「廉价 spring」禁区。
 */
export const settleBezier = cubicBezier(0.3, 0, 0.25, 1.15)

/** 俯冲减速入位(SceneFlyIn DIVE_EASE bezier(0.3,0,0.2,1)):与 settleBezier 组成「冲—悬—落」两段节拍 */
export const diveBezier = cubicBezier(0.3, 0, 0.2, 1)

/** 页面相机运镜缺省(PageCam ease bezier(0.33,0,0.15,1)):比 diveBezier 收尾更绵长的滑行 */
export const camGlideBezier = cubicBezier(0.33, 0, 0.15, 1)

/** press 触底深度:落定瞬间 scale 下探到 0.996(shotcraft 发牌触地验收参数,「被按了一下」的触感) */
export const PRESS_DEPTH = 0.004
/** press 全程帧数:下探 1 帧 + 回弹 1 帧(30fps 下 ≈67ms,只可感不可见) */
export const PRESS_DUR_FRAMES = 2

/** press 触底回弹包络:p∈(0,1) 三角形下探 1→(1−depth)→1,窗口外(含非法 p)恒 1 */
export function pressBounce(p: number, depth: number = PRESS_DEPTH): number {
  if (!(p > 0 && p < 1)) return 1
  return 1 - depth * (1 - Math.abs(2 * p - 1))
}

/**
 * press 的时间域封装:t 越过 touchAt 起 dur 个单位内走完 pressBounce
 * (t/touchAt/dur 单位一致即可,帧或毫秒都行);窗口外与 dur≤0 时恒 1,可直接乘进 scale。
 */
export function pressScaleAt(t: number, touchAt: number, dur: number, depth: number = PRESS_DEPTH): number {
  if (dur <= 0) return 1
  return pressBounce((t - touchAt) / dur, depth)
}

// ---------- 硬加速节拍(间隔线性收缩) ----------

/**
 * k 号元素的累计出发偏移——shotcraft 发牌公式 base·k − shrink·k·(k−1) 的守卫版。
 * 相邻间隔 gap(j) = base − 2·shrink·j 逐元素线性收缩,节奏读作「从从容到炫技的连发」;
 * minGap 为间隔下限,触底后余下元素以 minGap 等间隔出发,保证偏移单调不减
 * (shrink 给猛了也不会出现后者先于前者出发)。
 * shotcraft 原式 4k − 0.0792·k(k−1)(26 张卡,间隔 4f 收缩到 ≈0.2f)即
 * accelInterval(k, 4, 0.0792);0.0792 的来历见 accelShrinkFor。
 */
export function accelInterval(k: number, base: number, shrink: number, minGap = 0): number {
  const n = Math.max(0, Math.floor(k))
  const step = Math.max(0, base)
  const floor = Math.min(Math.max(0, minGap), step)
  if (n === 0) return 0
  if (shrink <= 0) return step * n
  // 间隔首次触底的序号:gap(j) ≤ floor ⟺ j ≥ (base−floor)/(2·shrink)
  const cut = Math.ceil((step - floor) / (2 * shrink))
  if (n <= cut) return step * n - shrink * n * (n - 1)
  const head = step * cut - shrink * cut * (cut - 1)
  return head + (n - cut) * floor
}

/**
 * 由「元素总数 + 首间隔 + 末间隔」反解 shrink:令最后一个间隔 gap(count−2) 恰等于 minGap,
 * 即 shrink = (base − minGap) / (2·(count−2))。
 * shotcraft 的魔数 0.0792 ≈ accelShrinkFor(26, 4, 0.2)——26 张卡、首间隔 4f、末间隔 0.2f。
 * count < 3(不足两个间隔)或 minGap ≥ base 时返回 0,退化为等间隔。
 */
export function accelShrinkFor(count: number, base: number, minGap: number): number {
  if (count < 3 || minGap >= base) return 0
  return (base - minGap) / (2 * (count - 2))
}

// ---------- 残影参数(ghost trail) ----------

/** 残影滞后比例:落后本体 5% 全程行程(路径矢量 × 0.05 回退) */
export const GHOST_LAG_RATIO = 0.05
/** 残影模糊半径(px) */
export const GHOST_BLUR_PX = 6
/** 残影峰值不透明度:opacity = 0.25·(1−progress),随行程线性消散 */
export const GHOST_OPACITY_PEAK = 0.25
/** 残影可见窗:行程进入 (0.02, 0.98) 才渲染,窗外整层卸载(不留 opacity 0 的壳) */
export const GHOST_VISIBLE_MIN = 0.02
export const GHOST_VISIBLE_MAX = 0.98

export type GhostTrail = {
  /** 是否渲染残影层;false 时消费端应整层不挂载 */
  visible: boolean
  /** 残影位置 = 本体位置 + (起点−终点)矢量 × lagRatio,即向来路回退 5% 行程 */
  lagRatio: number
  /** 残影不透明度:0.25·(1−progress) */
  opacity: number
  /** 残影 blur 半径(px) */
  blurPx: number
}

/**
 * 飞行残影参数(shotcraft SceneFlyIn 发牌 ghost 的验收参数组):
 * progress 为本体飞行进度(0→1,通常取 dive 段缓动后的插值)。
 * 用法:残影层复制本体内容,位置沿全程矢量向来路回退 lagRatio,
 * 叠 blur(blurPx px) 与 opacity;visible=false 时不渲染该层。
 */
export function ghostTrail(progress: number): GhostTrail {
  const visible = progress > GHOST_VISIBLE_MIN && progress < GHOST_VISIBLE_MAX
  return {
    visible,
    lagRatio: GHOST_LAG_RATIO,
    opacity: visible ? GHOST_OPACITY_PEAK * (1 - progress) : 0,
    blurPx: GHOST_BLUR_PX,
  }
}

// ---------- 冲击震屏(确定性衰减) ----------

/** 震屏包络低于此幅度(px)一律精确归零:保证衰减尾逐帧相同(真静止),不留亚像素抖动 */
export const SHAKE_CUTOFF_PX = 0.05

/**
 * 冲击震屏偏移(shotcraft AnimeImpact 撞停震屏的移植):
 * atFrame 起以 ampPx 为起始包络、时间常数 tau(帧)指数衰减;双轴取不相称频率正弦
 * (3.7 与 5.1 rad/帧,相位差 0.9)避免走出可辨的周期轨迹,y 轴幅度压到 0.7 倍。
 * 纯帧函数,默认参数(6px, τ=2.2)下 ≈12 帧收干,收干后精确返回 (0,0)。
 */
export function impactShakeAt(
  frame: number,
  atFrame: number,
  ampPx = 6,
  tau = 2.2,
): { x: number; y: number } {
  const since = frame - atFrame
  if (!Number.isFinite(since) || since < 0) return { x: 0, y: 0 }
  const env = ampPx * Math.exp(-since / Math.max(tau, 1e-6))
  if (env < SHAKE_CUTOFF_PX) return { x: 0, y: 0 }
  return {
    x: env * Math.sin(since * 3.7),
    y: env * 0.7 * Math.sin(since * 5.1 + 0.9),
  }
}
