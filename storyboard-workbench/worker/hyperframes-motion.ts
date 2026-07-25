// HyperFrames 渲染端「运动预设 → GSAP 代码片段」前缀族映射(纯函数,无 IO)。
//
// 背景:运动库已扩到 111+ 预设(日式タメツメ/止め絵/残影/冲击帧、物理包、节奏包、
// 视线引导包、数据感知包),而 worker/executors/hyperframes.ts 的 RUNTIME_SCRIPT 只
// 映射了少数基础动效,新预设族此前全部回退默认滑入。本模块按 id 前缀/关键词族
// (非逐 id 硬编码)生成挂在主 timeline(RUNTIME_SCRIPT 的全局 var tl)上的 tween
// 代码字符串,由 hyperframes.ts 内嵌进单文件 HTML,在 RUNTIME_SCRIPT 之后执行——
// 两个 <script> 共享同一全局作用域,q()/setupCountUp()/tl 均可直接引用。
//
// 参照物:lib/library/motion-seeds.ts 各预设自带的 gsapHint(数值尽量直译)。
//
// 硬约束(HyperFrames 确定性契约,hyperframes.heygen.com/concepts/determinism):
// - 所有 tween 挂唯一 paused 主 timeline,绝对时间定位(第三参),seek 幂等;
// - 禁 delayedCall/setTimeout/Math.random/repeat:-1(循环动效一律有限次 yoyo);
// - 非零时刻起播且 from 态可见的 fromTo 一律 immediateRender:false + 前置 set 门,
//   避免构建期把 from 态渲染到画面上;
// - 计数器用 proxy 对象 + onUpdate(seek-safe),不用 wall-clock;
// - gsap.min.js 公版核心不含 DrawSVG/MorphSVG/Flip/MotionPath 插件,gsapHint 中
//   涉及这些插件的实现一律降级为 clipPath/scaleX/brightness 等核心属性等价物。

// ---------- 计划输入(由 hyperframes.ts 按场景组装) ----------

export type SceneMotionPlan = {
  index: number
  /** 场景起点(秒,主时间轴绝对时间) */
  start: number
  durationSec: number
  sceneCount: number
  entrance: string
  emphasis: string
  exit: string
  /** motion.camera 运镜 id(可选,缺省不接管相机) */
  camera?: string
  /** seam.presetId 优先于 transitionOut(与 RUNTIME_SCRIPT 同口径),归属本镜出侧 */
  transitionId: string
  /** seam.maskShape,供 iris/match-shape 消费 */
  maskShape: string
  /** exitVector.angle(无矢量为 null,方向回退向左) */
  exitAngle: number | null
  hasEntranceVector: boolean
  hasExitVector: boolean
  hasEnterBeats: boolean
  hasEmphasisBeats: boolean
  hasExitBeats: boolean
}

/** camera 为可选键:仅接管时置 true(保持既有 {entrance,exit,transition} 消费方形状不变) */
export type SceneOverrides = { entrance: boolean; exit: boolean; transition: boolean; camera?: boolean }

// ---------- 小工具 ----------

/** 秒数字面量:最多 3 位小数并去尾零,保证注入代码里的时间可读且稳定 */
export function fmtSec(value: number): string {
  return String(Math.round(value * 1000) / 1000)
}

/** 矢量角度 → 屏幕方向分量(与 RUNTIME_SCRIPT dirOf 同语义;Node 端预先算好嵌入代码) */
function dirOf(angle: number | null): { x: number; y: number } {
  if (angle === null || !Number.isFinite(angle)) return { x: -1, y: 0 }
  const rad = (angle * Math.PI) / 180
  return { x: Math.round(Math.cos(rad) * 100) / 100, y: Math.round(-Math.sin(rad) * 100) / 100 }
}

/** 与 RUNTIME_SCRIPT handleOf 同口径:入/出场 handle 余量 */
function handleOf(duration: number): number {
  return Math.min(0.5, duration * 0.35)
}

// ---------- 前缀族判定 ----------
// 原则:按 id 前缀 + 关键词归族,同族预设共享一套 GSAP 手法;
// RUNTIME_SCRIPT 已实现的内建 id 返回 null(不接管,保持现状不回归);
// 未识别 id 也返回 null —— 显式回退现有默认(滑入/默认转场)。

/** RUNTIME_SCRIPT normalizeEntrance 已映射的入场 id(不接管) */
const ENTRANCE_BUILTIN = new Set([
  'ent-slide-fade', 'ent-pop-scale', 'ent-rise', 'ent-blur-focus', 'ent-mask-reveal',
  'ent-draw-on', 'ent-text-cascade', 'txt-word-by-word', 'txt-keyword-pop',
])

/** RUNTIME_SCRIPT 已有专属分支的强调 id(不接管) */
const EMPHASIS_BUILTIN = new Set(['emp-pulse', 'emp-shake', 'emp-count-up', 'emp-underline-draw'])

/** RUNTIME_SCRIPT addExit 已映射(或语义等同默认)的退场 id(不接管) */
const EXIT_BUILTIN = new Set(['ext-slide-accel', 'ext-shrink-fade', 'ext-mask-close'])

/** RUNTIME_SCRIPT addTransition/addSeamPrep 已映射的转场 id(不接管) */
const TRANSITION_BUILTIN = new Set([
  'trn-push', 'trn-wipe-mask', 'trn-zoom-through', 'trn-infinite-zoom', 'trn-whip-pan',
  'trn-shape-morph', 'trn-speed-ramp', 'trn-world-pan', 'trn-flash-cut', 'trn-hard-cut',
  'trn-defocus-dissolve', 'trn-match-carry',
])

type FamilyRule = { family: string; test: RegExp }

const ENTRANCE_FAMILIES: FamilyRule[] = [
  { family: 'smear', test: /smear/ },                          // ent-smear-in:残影克隆层
  { family: 'impact', test: /impact/ },                        // ent-impact-frame:放射闪层+震屏
  { family: 'weight', test: /weight-drop/ },                   // ent-weight-drop:落地 squash
  // cho- 编舞族:模板可编舞元素为 title/lines(index/kicker 的 y+autoAlpha 被 RUNTIME_SCRIPT
  // 无条件驱动、underline 的 scaleX 归强调窗底线,编舞入场不触碰这三者,防同属性双驱动)
  { family: 'choAccel', test: /accel-cascade/ },               // cho-accel-cascade:等比收缩间隔(先于 -cascade 关键词)
  { family: 'choRitard', test: /ritard/ },                     // cho-ritard-line:等比拉长间隔渐慢收束
  { family: 'choStagger', test: /stagger-list/ },              // cho-stagger-list:非等差错峰(stagger ease)
  { family: 'choWeight', test: /weight-timing/ },              // cho-weight-timing:按视觉质量分档时距
  { family: 'choHandoff', test: /hero-handoff/ },              // cho-hero-handoff:主体退位+新主体接力
  { family: 'choHeroFirst', test: /hero-first/ },              // cho-hero-first:主角完整三段式先行,配角 30% 跟进
  { family: 'choOffbeat', test: /offbeat/ },                   // cho-sync-offbeat:辅助元素错足半拍(250ms)
  { family: 'choChain', test: /drag-chain/ },                  // cho-drag-chain:同曲线非等距延迟追随
  { family: 'cascade', test: /-cascade/ },                     // ent-reading-cascade / cho-stagger-cascade
  { family: 'anticip', test: /anticip/ },                      // ent-anticip-in:预备反向两段式
  { family: 'stacc', test: /stacc/ },                          // ent-stacc-pop:断奏等拍 pop
  { family: 'glide', test: /inertia|legato|glide/ },           // 惯性滑行/连奏长曲线
  { family: 'guide', test: /guide/ },                          // ent-guide-sweep:引导线降级为底线先行
  { family: 'bar', test: /^dat-(bar|area)/ },                  // dat-bar-grow 等放入场槽:行条生长
  // dat- SVG 族:按需注入的极简内联图表(折线/饼环/误差带),入场槽驱动其登场描画
  { family: 'chartLine', test: /^dat-line/ },                  // dat-line-draw / dat-line-comet:polyline 描线
  { family: 'chartPie', test: /^dat-(pie|progress-ring)/ },    // dat-pie-sweep / dat-progress-ring:circle 扇形扫开
  { family: 'chartBand', test: /^dat-error/ },                 // dat-error-settle:均值先行+误差带对称渐显
]

const EMPHASIS_FAMILIES: FamilyRule[] = [
  { family: 'tame', test: /tame/ },                            // emp-tame-tsume / dat-tame-reveal:蓄力→爆发两段式
  { family: 'tome', test: /tome/ },                            // emp-tome-e / txt-tome-kanji:止め絵停帧(微推豁免)
  { family: 'hit', test: /hit-stop/ },                         // emp-hit-stop:预备-冻结空档-弹出
  { family: 'accent', test: /accent-pulse|beat-accent/ },      // 撞拍脉冲(攻短衰长)
  { family: 'triplet', test: /triplet/ },                      // emp-triplet-tap:三连击
  { family: 'squash', test: /squash/ },                        // emp-squash-pop:压扁弹起(体积守恒)
  { family: 'hold', test: /moving-hold/ },                     // emp-moving-hold:活性停顿(有限 yoyo)
  { family: 'nudge', test: /mass-nudge/ },                     // emp-mass-nudge:elastic 冲击衰减
  { family: 'pendulum', test: /pendulum/ },                    // emp-pendulum-settle:衰减摆
  { family: 'dim', test: /dim-spotlight|spotlight-dim/ },      // 环境降亮聚光(含 dat-spotlight-dim)
  { family: 'gaze', test: /gaze-pulse/ },                      // emp-gaze-pulse:轻脉冲
  { family: 'number', test: /number-roll|counter-roll|tempo-ticker/ }, // 数字滚动(proxy 计数)
  { family: 'ghost', test: /diff-ghost/ },                     // dat-diff-ghost:旧值残影对照
  // cho- 编舞族的强调窗成员:环绕取景(辅助元素绕主体一周)与主体交接(退位+接力)
  { family: 'orbit', test: /orbit-frame/ },                    // cho-orbit-frame:ie/k 双卫星错相位环绕
  { family: 'handoff', test: /hero-handoff/ },                 // cho-hero-handoff:标题退居辅助位,正文接力放大
]

const EXIT_FAMILIES: FamilyRule[] = [
  { family: 'obake', test: /obake/ },                          // ext-obake-out:残影拉丝退场
  { family: 'zip', test: /anticip/ },                          // ext-anticip-zip:后坐-弹射
  { family: 'brake', test: /friction|brake/ },                 // ext-friction-brake:推撞摩擦
  { family: 'gravity', test: /gravity|fall/ },                 // ext-gravity-fall:自由落体
  { family: 'defocus', test: /defocus|recede/ },               // ext-defocus-recede:失焦退居背景
]

const TRANSITION_FAMILIES: FamilyRule[] = [
  { family: 'maBeat', test: /ma-beat|rest-cut/ },              // 間拍/休止:静止一拍后硬切
  { family: 'iris', test: /iris/ },                            // trn-iris-grow:圆形 clip-path 收/开
  { family: 'whipTilt', test: /whip-tilt/ },                   // 纵向甩切(横向 whip-pan 已内建,不接管)
  { family: 'matchShape', test: /match-shape/ },               // 剪影窗口承接
  { family: 'dezaki', test: /dezaki/ },                        // 三回 PAN:前镜末尾三段递进推移
  { family: 'dipBlack', test: /dip-black/ },                   // 压黑三段式(需全局黑场层)
]

function familyOf(id: string, rules: FamilyRule[], builtin: Set<string>): string | null {
  if (!id || builtin.has(id)) return null
  for (const rule of rules) if (rule.test.test(id)) return rule.family
  // 未识别 id:显式回退 —— 返回 null,渲染走 RUNTIME_SCRIPT 现有默认(滑入/默认转场)
  return null
}

export function entranceFamilyOf(id: string): string | null {
  // ent-text-cascade 属内建 cascade,builtin 集先于 -cascade 关键词排除,避免误接管
  return familyOf(id, ENTRANCE_FAMILIES, ENTRANCE_BUILTIN)
}
export function emphasisFamilyOf(id: string): string | null {
  // amb- 前缀在强调槽位表示「氛围层动作」,归 ambient 分派(见 buildAmbientTween)
  if (/^amb-/.test(id)) return 'ambient'
  return familyOf(id, EMPHASIS_FAMILIES, EMPHASIS_BUILTIN)
}
export function exitFamilyOf(id: string): string | null {
  return familyOf(id, EXIT_FAMILIES, EXIT_BUILTIN)
}
export function transitionFamilyOf(id: string): string | null {
  return familyOf(id, TRANSITION_FAMILIES, TRANSITION_BUILTIN)
}

const AMBIENT_FAMILIES: FamilyRule[] = [
  // 视差差速(双层同向不同速);drift 不作关键词——amb-float-drift 是原地往返,归 float
  { family: 'parallax', test: /parallax|depth/ },
  { family: 'float', test: /float|buoy|breath|glow|drift/ },   // 漂浮/呼吸/光晕:有限 yoyo 微动
]

export function ambientFamilyOf(id: string): string | null {
  if (!id) return null
  for (const rule of AMBIENT_FAMILIES) if (rule.test.test(id)) return rule.family
  return null
}

// ---------- 运镜族判定 ----------
// RUNTIME_SCRIPT addCamera 已有专属分支的 4 个 id 不接管;cam-push-in/cam-push-focus
// 语义上被 addCamera 的兜底轻推(scale 1→1.05)覆盖,不入族、显式回退。

const CAMERA_BUILTIN = new Set(['cam-pull-back', 'cam-pan', 'cam-whip-pan', 'cam-crash-zoom'])

const CAMERA_FAMILIES: FamilyRule[] = [
  { family: 'kanada', test: /kanada/ },        // cam-kanada-pers:广角冲拉(姿态硬跳+前后景反向)
  { family: 'rollWhip', test: /roll-whip/ },   // cam-roll-whip 在 camera 槽:镜尾滚转甩出
  { family: 'dollyZoom', test: /dolly-zoom/ }, // cam-dolly-zoom:容器推近+主体反向补偿
]

export function cameraFamilyOf(id: string): string | null {
  return familyOf(id, CAMERA_FAMILIES, CAMERA_BUILTIN)
}

/**
 * dat- SVG 族的图表结构类型(按需注入极简内联 SVG 的依据,与 fx-flash/fx-clone 同协议):
 * line=折线描画(polyline pathLength 归一 + dashoffset),pie=扇形/进度环(circle dasharray),
 * band=误差带(均值线先行 + 渐变 rect 对称展开)。非 dat- SVG 族返回 null(不注入)。
 */
export function sceneChartKind(entranceId: string): 'line' | 'pie' | 'band' | null {
  const family = entranceFamilyOf(entranceId)
  if (family === 'chartLine') return 'line'
  if (family === 'chartPie') return 'pie'
  if (family === 'chartBand') return 'band'
  return null
}

// ---------- HTML 结构按需注入判定 ----------

/** 冲击帧族需要 per-clip 放射闪层 .fx-flash(负片放射线,区别于全局白闪 #flash-layer) */
export function sceneNeedsFlash(entranceId: string): boolean {
  return entranceFamilyOf(entranceId) === 'impact'
}

/** 残影族(smear 入场/obake 退场/diff-ghost 对照)需要标题克隆层 .fx-clone ×2 */
export function sceneNeedsClones(ids: { entrance: string; emphasis: string; exit: string }): boolean {
  return (
    entranceFamilyOf(ids.entrance) === 'smear' ||
    exitFamilyOf(ids.exit) === 'obake' ||
    emphasisFamilyOf(ids.emphasis) === 'ghost'
  )
}

/** 压黑转场需要全局黑场层 #dip-layer(任一镜的出侧转场命中即注入一次) */
export function anyNeedsDipLayer(transitionIds: string[]): boolean {
  return transitionIds.some((id) => transitionFamilyOf(id) === 'dipBlack')
}

// ---------- 接管决策 ----------
// 有对应节拍(beats)的槽位不接管:BeatEvent 的时序契约由 RUNTIME_SCRIPT 的 V3 节拍
// 调度负责,注入代码与其争抢同一元素会破坏「峰值钉帧」语义 —— 保守回退。

export function resolveSceneOverrides(plan: SceneMotionPlan): SceneOverrides {
  const isLast = plan.index === plan.sceneCount - 1
  const transition =
    plan.index < plan.sceneCount - 1 && transitionFamilyOf(plan.transitionId) !== null
  // bakeExit 与 RUNTIME_SCRIPT 同口径:多镜非末镜恒烘焙;单镜需显式声明出侧意图
  const bakeExit = !isLast || (plan.sceneCount === 1 && !!(plan.exit || plan.transitionId || plan.hasExitVector))
  // 超短镜头(<1.2s)不接管:族编排有固定节拍长度,塞不进去;回退运行时的紧凑默认
  const longEnough = plan.durationSec >= 1.2
  const overrides: SceneOverrides = {
    entrance: longEnough && !plan.hasEnterBeats && entranceFamilyOf(plan.entrance) !== null,
    // 转场接管时前镜出侧动作由转场代码统一负责,标准退场让位(否则同元素双驱动)
    exit: longEnough && !plan.hasExitBeats && bakeExit && !transition && exitFamilyOf(plan.exit) !== null,
    transition,
  }
  // 运镜接管:cam 容器只有 addCamera 一个驱动方,置 true 让 RUNTIME_SCRIPT 跳过兜底轻推;
  // roll-whip 滚甩归镜尾出侧,与扩展转场接管互斥(转场片段已全权负责镜尾)
  const camFamily = cameraFamilyOf(plan.camera || '')
  if (longEnough && camFamily !== null && !(camFamily === 'rollWhip' && transition)) overrides.camera = true
  return overrides
}

// ---------- 入场族 builder ----------
// 片段引用场景 IIFE 头部声明的局部变量:t=标题 ct=内容 ls=正文行数组 u=底线
// c0/c1=残影克隆 fx=放射闪层(不存在时为 null,片段自带守卫)。

/** 正文行跟随入场(多数族共用的收尾):错峰滑升,避免正文裸淡入 */
function linesFollow(at: number): string {
  return `if (ls.length) tl.fromTo(ls, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.28, ease: 'power3.out', stagger: 0.05 }, ${fmtSec(at)})`
}

/**
 * 入场 tween 代码片段。at=入场起点(绝对秒),durationSec=基准入场时长。
 * 未识别/内建 id 返回 null —— 回退 RUNTIME_SCRIPT 默认入场。
 */
export function buildEntranceTween(presetId: string, at: number, durationSec: number): string | null {
  const family = entranceFamilyOf(presetId)
  if (!family) return null
  const dur = Math.max(0.2, Math.min(0.5, durationSec))
  const lines: string[] = []
  if (family === 'smear') {
    // スミア残影:主体 2-3 帧拉长飞入收形(hint 直译,起始透明度 0.6 改 0——
    // 保证任意时刻回退寻址时 from 态不可见);克隆层错峰 0.03/0.06、起点更远、
    // 透明度递减:0.02s 攻击帧从隐藏跳到峰值透明度,再同向飞入并消散(拖尾)
    lines.push(
      `tl.fromTo(t, { x: 150, scaleX: 2.2, autoAlpha: 0, transformOrigin: 'left center' }, { x: 8, scaleX: 1, autoAlpha: 1, duration: 0.08, ease: 'none' }, ${fmtSec(at)})`,
      `tl.to(t, { x: 0, scaleX: 1, duration: 0.15, ease: 'back.out(1.4)' }, ${fmtSec(at + 0.08)})`,
      `if (c0) tl.fromTo(c0, { x: 190, scaleX: 2.2, autoAlpha: 0, transformOrigin: 'left center' }, { autoAlpha: 0.4, duration: 0.02, ease: 'none' }, ${fmtSec(at + 0.03)})`,
      `if (c0) tl.to(c0, { x: 24, autoAlpha: 0, duration: 0.13, ease: 'power1.out' }, ${fmtSec(at + 0.05)})`,
      `if (c1) tl.fromTo(c1, { x: 230, scaleX: 2.2, autoAlpha: 0, transformOrigin: 'left center' }, { autoAlpha: 0.2, duration: 0.02, ease: 'none' }, ${fmtSec(at + 0.06)})`,
      `if (c1) tl.to(c1, { x: 40, autoAlpha: 0, duration: 0.13, ease: 'power1.out' }, ${fmtSec(at + 0.08)})`,
      linesFollow(at + 0.16),
    )
  } else if (family === 'impact') {
    // 冲击帧:1-2 帧放射闪层(set 对 = 0 时长态切换,seek 幂等)+ 主体 expo 砸入;
    // 震屏由 buildSceneMotionScript 视 entranceVector 占用情况追加
    lines.push(
      `if (fx) { tl.set(fx, { autoAlpha: 1 }, ${fmtSec(at)}); tl.set(fx, { autoAlpha: 0 }, ${fmtSec(at + 0.05)}) }`,
      `tl.fromTo(t, { scale: 1.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.12, ease: 'expo.out' }, ${fmtSec(at)})`,
      linesFollow(at + 0.12),
    )
  } else if (family === 'weight') {
    // 重量坠落:power2.in 加速落地 + 底边 squash 回正(体积守恒),hint 三段直译
    lines.push(
      `tl.fromTo(t, { y: -180, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power2.in' }, ${fmtSec(at)})`,
      `tl.to(t, { scaleY: 0.95, scaleX: 1.05, transformOrigin: 'center bottom', duration: 0.08, ease: 'power1.out' }, ${fmtSec(at + 0.3)})`,
      `tl.to(t, { scaleY: 1, scaleX: 1, duration: 0.2, ease: 'power2.out' }, ${fmtSec(at + 0.38)})`,
      linesFollow(at + 0.34),
    )
  } else if (family === 'cascade') {
    // 阅读级联:标题先行,正文行按 DOM 序(本模板纵排即 Z 型阅读序)0.075s 错峰
    lines.push(
      `tl.fromTo(t, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' }, ${fmtSec(at)})`,
      `if (ls.length) tl.fromTo(ls, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out', stagger: 0.075 }, ${fmtSec(at + 0.08)})`,
    )
  } else if (family === 'anticip') {
    // 预备反向:先向来向反方向后拉(power1.in)再全速入位(power3.out),预备:主段 ≈ 1:3
    lines.push(
      `tl.fromTo(t, { x: 20, autoAlpha: 0 }, { x: 34, autoAlpha: 1, duration: 0.12, ease: 'power1.in' }, ${fmtSec(at)})`,
      `tl.to(t, { x: 0, duration: 0.34, ease: 'power3.out' }, ${fmtSec(at + 0.12)})`,
      linesFollow(at + 0.18),
    )
  } else if (family === 'stacc') {
    // 断奏 pop:等拍 stagger、power4.out 绝不带回弹(节奏包纪律)
    lines.push(
      `tl.fromTo([t].concat(ls), { scale: 0.94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.2, ease: 'power4.out', stagger: 0.12 }, ${fmtSec(at)})`,
    )
  } else if (family === 'glide') {
    // 惯性滑行/连奏:单条长曲线滑入(恒定摩擦匀减速),禁拆分
    lines.push(
      `tl.fromTo(t, { x: 120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: ${fmtSec(Math.max(0.5, dur * 1.6))}, ease: 'power2.out' }, ${fmtSec(at)})`,
      linesFollow(at + 0.2),
    )
  } else if (family === 'guide') {
    // 引导线:DrawSVG 不可用,降级为底线先扫(scaleX)引视线,目标随后 pop
    lines.push(
      `if (u) tl.fromTo(u, { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'power2.inOut' }, ${fmtSec(at)})`,
      `tl.fromTo(t, { scale: 0.88, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25, ease: 'back.out(1.2)' }, ${fmtSec(at + 0.2)})`,
      linesFollow(at + 0.3),
    )
  } else if (family === 'bar') {
    // 数据条生长(入场槽):正文行当条,自左 scaleX 生长(transformOrigin left),标题常规升入
    lines.push(
      `tl.fromTo(t, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' }, ${fmtSec(at)})`,
      `if (ls.length) tl.fromTo(ls, { scaleX: 0.001, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 }, ${fmtSec(at + 0.1)})`,
    )
  } else if (family === 'choStagger') {
    // 列表错峰(hint 直译):标题+正文按重要性序(模板 DOM 序即重要性序)0.09s each,
    // stagger.ease power1.in 造非等差级联(前密后疏,治「精确等差的 for 循环味」);
    // index/kicker 的 y+autoAlpha 由 RUNTIME_SCRIPT 恒驱动,编舞让位防同属性双驱动
    lines.push(
      `tl.fromTo([t].concat(ls), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: 'power3.out', stagger: { each: 0.09, ease: 'power1.in' } }, ${fmtSec(at)})`,
    )
  } else if (family === 'choHeroFirst') {
    // 主角优先(hint 直译):标题 0.8s power4.out 完整三段式落定;配角(正文)在主角
    // 落定前 0.3s 起步("-=0.3" 绝对化为 at+0.5),幅度 24px = 主角 80px 的 30%
    lines.push(
      `tl.fromTo(t, { y: 80, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power4.out' }, ${fmtSec(at)})`,
      `if (ls.length) tl.fromTo(ls, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: 'power2.out', stagger: 0.08 }, ${fmtSec(at + 0.5)})`,
    )
  } else if (family === 'choWeight') {
    // 重量时距(hint 三档直译,"<0.1"/"<0.12" 绝对化):模板质量谱 u(细线)<ls(正文)<t(特大标题)
    // ——轻档底线 0.2s 干脆先行、中档正文 0.38s、重档标题 0.55s power4.out 深减速最后
    // 落定收全组重音 + 3% 微沉回正(重物停得慢)
    lines.push(
      `if (u) tl.fromTo(u, { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: 'power3.out' }, ${fmtSec(at)})`,
      `if (ls.length) tl.fromTo(ls, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.38, ease: 'power3.out', stagger: 0.1 }, ${fmtSec(at + 0.1)})`,
      `tl.fromTo(t, { y: 72, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power4.out' }, ${fmtSec(at + 0.22)})`,
      `tl.to(t, { y: 2, duration: 0.08, ease: 'power1.out' }, ${fmtSec(at + 0.77)})`,
      `tl.to(t, { y: 0, duration: 0.12, ease: 'power2.out' }, ${fmtSec(at + 0.85)})`,
    )
  } else if (family === 'choHandoff') {
    // 主体交接·入场版(hint 直译量级收敛到模板安全区:原 x-320/y180 会把标题推出版心,
    // 改左移 26px 退居辅助位):标题先登场为主角 → 缩小 40%(0.6)+降饱和退位 → 正文
    // 从其动线末端同向(向左)接力入场放大为新主角,交接窗内两者同屏但焦点唯一
    lines.push(
      `tl.fromTo(t, { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' }, ${fmtSec(at)})`,
      `tl.to(t, { scale: 0.6, x: -26, filter: 'saturate(0.7) brightness(0.82)', transformOrigin: 'left center', duration: 0.5, ease: 'power2.inOut' }, ${fmtSec(at + 0.55)})`,
      `if (ls.length) tl.fromTo(ls, { x: 120, scale: 0.85, autoAlpha: 0 }, { x: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: 'power3.out', stagger: 0.06, transformOrigin: 'left center' }, ${fmtSec(at + 0.8)})`,
    )
  } else if (family === 'choOffbeat') {
    // 切分错拍(hint 直译):主体压正拍 0.32s 落定;辅助刻意错足半拍("+=0.25" 绝对化
    // 为主体落定后 +0.25 = at+0.57)、幅度 20px ≤ 主体 50%、彼此再错 0.07s
    lines.push(
      `tl.fromTo(t, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.32, ease: 'power3.out' }, ${fmtSec(at)})`,
      `if (ls.length) tl.fromTo(ls, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.26, ease: 'power3.out', stagger: 0.07 }, ${fmtSec(at + 0.57)})`,
    )
  } else if (family === 'choChain') {
    // 拖拽链随动(hint 直译):领头标题+正文行沿同一路径同曲线(power2.inOut)入场,
    // 级差非等距 0.09/0.11/0.13…s(0.07+0.02i 累加,治「级间精确等距的技术延迟感」)
    lines.push(
      `;[t].concat(ls).forEach(function (el, ci) { tl.fromTo(el, { x: 140, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.inOut' }, ${fmtSec(at)} + ci * 0.07 + ci * (ci + 1) * 0.01) })`,
    )
  } else if (family === 'choAccel') {
    // 渐快级联(hint 直译):显式等比 gaps 240→80ms(相邻比 ≈0.75 才是感知均匀加速),
    // 单元素时长恒 0.24s(变的是间隔不是时值),末元素落定即整组重音
    lines.push(
      `var gapsA = [0, 0.24, 0.42, 0.555, 0.655, 0.735]`,
      `;[t].concat(ls).forEach(function (el, ci) { tl.fromTo(el, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.24, ease: 'power3.out' }, ${fmtSec(at)} + gapsA[Math.min(ci, 5)]) })`,
    )
  } else if (family === 'choRitard') {
    // 渐慢收束(hint 直译):accelerando 的镜像,显式 gaps 80→240ms 等比拉长,
    // 末元素间隔最长即收束重音,之后自然留白(渐慢之后必有休止)
    lines.push(
      `var gapsR = [0, 0.08, 0.185, 0.325, 0.51, 0.75]`,
      `;[t].concat(ls).forEach(function (el, ci) { tl.fromTo(el, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.28, ease: 'power2.out' }, ${fmtSec(at)} + gapsR[Math.min(ci, 5)]) })`,
    )
  } else if (family === 'chartLine') {
    // 折线描画:注入的 polyline 带 pathLength=100 归一(浏览器路径实测差异被校准,
    // 确定性描线的标准做法),stroke-dashoffset 100→0 = gsapHint drawSVG 的核心属性等价物;
    // 收笔端点数据点以 r 属性从 0 pop 亮起(92→100% 语义);dat-line-comet 的 MotionPath
    // 彗点降级为同一描线+收笔亮点(公版核心无 MotionPathPlugin)。折点为确定性占位序列,
    // 真实数据由未来 chart 载荷驱动(雏形先可视)
    lines.push(
      `tl.fromTo(t, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' }, ${fmtSec(at)})`,
      linesFollow(at + 0.08),
      `if (cl) tl.fromTo(cl, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power3.out', immediateRender: false }, ${fmtSec(at + 0.15)})`,
      `if (cd) tl.fromTo(cd, { attr: { r: 0 } }, { attr: { r: 7 }, duration: 0.18, ease: 'back.out(1.2)', immediateRender: false }, ${fmtSec(at + 1.3)})`,
    )
  } else if (family === 'chartPie') {
    // 扇形扫开:circle pathLength=100 + stroke-dasharray「份额 余量」数值对 tween
    // (自 12 点顺时针,rotate(-90) 静态写在标记里;gsapHint conic 方案的 SVG 等价物);
    // 占位份额 62%(与 hint 示例一致,真实占比由未来 chart 载荷驱动);落定帧数值标签
    // 92→100% pop;dat-progress-ring 变体加 1.5% 收口角度过冲后回定(hint 直译,≤4% 克制)
    const ring = /progress-ring/.test(presetId)
    lines.push(
      `tl.fromTo(t, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' }, ${fmtSec(at)})`,
      linesFollow(at + 0.08),
      `if (ca) tl.fromTo(ca, { strokeDasharray: '0 100' }, { strokeDasharray: '62 38', duration: 0.9, ease: 'power3.out', immediateRender: false }, ${fmtSec(at + 0.15)})`,
    )
    if (ring) {
      lines.push(
        `if (ca) tl.to(ca, { strokeDasharray: '63.5 36.5', duration: 0.08, ease: 'power1.out' }, ${fmtSec(at + 1.05)})`,
        `if (ca) tl.to(ca, { strokeDasharray: '62 38', duration: 0.12, ease: 'power2.out' }, ${fmtSec(at + 1.13)})`,
      )
    }
    lines.push(
      `if (cx) tl.fromTo(cx, { autoAlpha: 0, scale: 0.92, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'power2.out' }, ${fmtSec(at + 1.05)})`,
    )
  } else if (family === 'chartBand') {
    // 误差带对称浮现(hint 直译):均值线先落定 → 静置一拍 → 渐变带 rect 自中心 scaleY
    // 对称展开一次即静止(带用中实边透 linearGradient,无描边无硬边——A19 教训);
    // 均值/带宽为确定性占位,真实区间由未来 chart 载荷驱动
    lines.push(
      `tl.fromTo(t, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: 'power3.out' }, ${fmtSec(at)})`,
      linesFollow(at + 0.08),
      `if (cm) tl.fromTo(cm, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, ${fmtSec(at + 0.15)})`,
      `if (cb) tl.fromTo(cb, { scaleY: 0, autoAlpha: 0, transformOrigin: '50% 50%' }, { scaleY: 1, autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, ${fmtSec(at + 0.8)})`,
    )
  }
  return lines.length ? lines.join('\n') : null
}

// ---------- 强调族 builder ----------

/**
 * 强调 tween 代码片段。midT=强调峰值时刻(绝对秒),dwell=强调后的驻留窗(秒,
 * 供 dim 恢复/停帧长度使用),chargeMax=蓄力段允许的最大提前量(不越入入场窗,
 * 防止与入场 tween 在同属性上重叠)。未识别/内建 id 返回 null —— 回退现状(只画底线)。
 */
export function buildEmphasisTween(presetId: string, midT: number, dwell: number, chargeMax = 0.55): string | null {
  const family = emphasisFamilyOf(presetId)
  if (!family || family === 'ambient') return null
  const lines: string[] = []
  if (family === 'tame') {
    // タメツメ两段式:蓄力段占大头(power1.in 只走小行程)→ 2-4 帧爆发(expo.out)→ 落定
    const charge = Math.max(0.15, Math.min(0.55, dwell, chargeMax))
    lines.push(
      `tl.to(t, { scale: 0.96, x: -10, duration: ${fmtSec(charge)}, ease: 'power1.in' }, ${fmtSec(midT - charge)})`,
      `tl.to(t, { scale: 1.06, x: 0, duration: 0.1, ease: 'expo.out' }, ${fmtSec(midT)})`,
      `tl.to(t, { scale: 1, duration: 0.15, ease: 'power2.out' }, ${fmtSec(midT + 0.1)})`,
    )
  } else if (family === 'tome') {
    // 止め絵:停帧本身就是内容 —— 不添加任何元素级动作,只给内容 1.5% 匀速微推
    // (出崎式止め絵微推,匀速豁免);作用于 ct 避免与 addCamera 的 cam tween 争用
    lines.push(
      `tl.fromTo(ct, { scale: 1 }, { scale: 1.015, duration: ${fmtSec(Math.max(0.3, dwell))}, ease: 'none', immediateRender: false }, ${fmtSec(midT)})`,
    )
  } else if (family === 'hit') {
    // hit-stop 顿帧:预备下压 → [midT, midT+0.08] 无任何补间(=完全冻结)→ 弹出落定
    // (set+to 而非 fromTo:set 回退寻址时还原捕获的前态,不留 1.04 残留)
    lines.push(
      `tl.to(t, { scale: 0.985, duration: 0.08, ease: 'power2.in', transformOrigin: 'left center' }, ${fmtSec(midT - 0.08)})`,
      `tl.set(t, { scale: 1.04 }, ${fmtSec(midT + 0.08)})`,
      `tl.to(t, { scale: 1, duration: 0.14, ease: 'power2.out' }, ${fmtSec(midT + 0.08)})`,
    )
  } else if (family === 'accent') {
    // 撞拍脉冲:攻短(0.08 power3.out)衰长(0.24 power2.inOut),峰值钉在 midT
    lines.push(
      `tl.to(t, { scale: 1.06, duration: 0.08, ease: 'power3.out', transformOrigin: 'left center' }, ${fmtSec(midT)})`,
      `tl.to(t, { scale: 1, duration: 0.24, ease: 'power2.inOut' }, ${fmtSec(midT + 0.08)})`,
    )
  } else if (family === 'triplet') {
    // 三连音:190ms 间隔三击,幅度递增(hint 直译)
    const amps = [1.03, 1.05, 1.08]
    amps.forEach((amp, i) => {
      lines.push(
        `tl.to(t, { scale: ${amp}, duration: 0.09, ease: 'power2.out' }, ${fmtSec(midT + i * 0.19)})`,
        `tl.to(t, { scale: 1, duration: 0.09, ease: 'power2.in' }, ${fmtSec(midT + i * 0.19 + 0.09)})`,
      )
    })
  } else if (family === 'squash') {
    // 压扁弹起:scaleY 压 10% 且 scaleX 反向补偿(体积守恒),back.out(1.2) 回正
    lines.push(
      `tl.to(t, { scaleY: 0.9, scaleX: 1.1, transformOrigin: 'center bottom', duration: 0.08, ease: 'power2.in' }, ${fmtSec(midT - 0.08)})`,
      `tl.to(t, { scaleY: 1, scaleX: 1, duration: 0.24, ease: 'back.out(1.2)' }, ${fmtSec(midT)})`,
    )
  } else if (family === 'hold') {
    // 活性停顿:±1.5% 呼吸微动;repeat 必须有限 —— 周期按驻留窗整分(禁 repeat:-1)
    const span = Math.max(0.8, dwell)
    const n = Math.max(1, Math.round(span / 1.6))
    const leg = span / (2 * n)
    lines.push(
      `tl.fromTo(t, { scale: 1 }, { scale: 1.015, rotation: 0.4, duration: ${fmtSec(leg)}, ease: 'sine.inOut', yoyo: true, repeat: ${2 * n - 1}, immediateRender: false }, ${fmtSec(midT)})`,
    )
  } else if (family === 'nudge') {
    // 质量推撞:瞬时受击位移(set)+ elastic.out(1, 0.3) 冲击衰减(弹性纪律豁免档)
    lines.push(
      `tl.set(t, { x: 14 }, ${fmtSec(midT)})`,
      `tl.to(t, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' }, ${fmtSec(midT)})`,
    )
  } else if (family === 'pendulum') {
    // 衰减摆:顶部锚点,角度 6→-3.5→1.8→0 递减(hint 直译);总长 1.2s 按驻留窗
    // 等比压缩,防止尾段越过镜尾把主时间线撑长(data-duration 契约)
    const f = Math.min(1, Math.max(0.5, (dwell + 0.45) / 1.2))
    const s1 = 0.45 * f
    const s2 = 0.4 * f
    const s3 = 0.35 * f
    lines.push(
      `tl.set(t, { rotation: 6, transformOrigin: 'top center' }, ${fmtSec(midT)})`,
      `tl.to(t, { rotation: -3.5, duration: ${fmtSec(s1)}, ease: 'sine.inOut' }, ${fmtSec(midT)})`,
      `tl.to(t, { rotation: 1.8, duration: ${fmtSec(s2)}, ease: 'sine.inOut' }, ${fmtSec(midT + s1)})`,
      `tl.to(t, { rotation: 0, duration: ${fmtSec(s3)}, ease: 'sine.out' }, ${fmtSec(midT + s1 + s2)})`,
    )
  } else if (family === 'dim') {
    // 环境降亮聚光:kicker/序号/背景降亮退成语境,主体 pop;驻留后恢复(先恢复再退场)
    lines.push(
      `var dimEls = []`,
      `if (k) dimEls.push(k)`,
      `if (ie) dimEls.push(ie)`,
      `if (bg) dimEls.push(bg)`,
      `if (dimEls.length) tl.to(dimEls, { opacity: 0.45, filter: 'brightness(0.55) saturate(0.6)', duration: 0.25, ease: 'power2.out' }, ${fmtSec(midT)})`,
      `tl.to(t, { scale: 1.05, duration: 0.2, ease: 'power2.out' }, ${fmtSec(midT + 0.05)})`,
      `if (dimEls.length) tl.to(dimEls, { opacity: 1, filter: 'brightness(1) saturate(1)', duration: 0.3, ease: 'power2.out' }, ${fmtSec(midT + dwell)})`,
      `tl.to(t, { scale: 1, duration: 0.25, ease: 'power2.inOut' }, ${fmtSec(midT + dwell)})`,
    )
  } else if (family === 'gaze') {
    // 视线脉冲:一次 3% 轻搏动(sine 对称,yoyo 1 次)
    lines.push(
      `tl.to(t, { scale: 1.03, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 1 }, ${fmtSec(midT)})`,
    )
  } else if (family === 'number') {
    // 数字滚动:复用 RUNTIME_SCRIPT 全局 setupCountUp,proxy+onUpdate(seek-safe 计数铁律);
    // tempo-ticker 变体用 steps 等拍跳变
    const ease = /tempo/.test(presetId) ? 'steps(4)' : 'power1.inOut'
    const rollDur = Math.max(0.4, Math.min(1.2, dwell))
    lines.push(
      `var cnt = lw ? setupCountUp(lw) : null`,
      `if (!cnt && t) cnt = setupCountUp(t)`,
      `if (cnt) { var pxy = { v: 0 }; tl.to(pxy, { v: cnt.target, duration: ${fmtSec(rollDur)}, ease: '${ease}', onUpdate: function () { cnt.el.textContent = pxy.v.toFixed(cnt.decimals) } }, ${fmtSec(midT)}) }`,
    )
  } else if (family === 'ghost') {
    // 差值残影:克隆层作旧值 ghost(降饱和左移),主体 pop 表新值,对照后 ghost 消散
    lines.push(
      `if (c0) tl.fromTo(c0, { autoAlpha: 0, x: 0 }, { autoAlpha: 0.4, x: -16, filter: 'saturate(0.35)', duration: 0.3, ease: 'power2.out', immediateRender: false }, ${fmtSec(midT - 0.05)})`,
      `if (c0) tl.to(c0, { autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, ${fmtSec(midT + Math.max(0.5, dwell))})`,
      `tl.to(t, { scale: 1.04, duration: 0.15, ease: 'power2.out' }, ${fmtSec(midT)})`,
      `tl.to(t, { scale: 1, duration: 0.2, ease: 'power2.inOut' }, ${fmtSec(midT + 0.15)})`,
    )
  }
  return lines.length ? lines.join('\n') : null
}

// ---------- 氛围族 builder(强调槽位的 amb- 预设) ----------

/**
 * 氛围 tween:从 startSec 持续到 endSec。float=内容漂浮(有限 yoyo 整分周期,
 * 结束时回到原位,不与退场窗重叠);parallax=背景/序号双层同向差速。
 * 未识别 id 或窗口过短返回 null。
 */
export function buildAmbientTween(presetId: string, startSec: number, endSec: number): string | null {
  const family = ambientFamilyOf(presetId)
  const span = Math.round((endSec - startSec) * 1000) / 1000
  if (!family || span < 0.8) return null
  if (family === 'parallax') {
    // 差速视差:bg 慢层 / 序号快层同向漂移(blob 的 x/y 已被 RUNTIME_SCRIPT breathe 占用,
    // 选 bg.x 与 index.x 两条空闲属性,避免同属性双驱动)
    return [
      `if (bg) tl.fromTo(bg, { x: 0 }, { x: -14, duration: ${fmtSec(span)}, ease: 'power1.inOut', immediateRender: false }, ${fmtSec(startSec)})`,
      `if (ie) tl.fromTo(ie, { x: 0 }, { x: -34, duration: ${fmtSec(span)}, ease: 'power1.inOut', immediateRender: false }, ${fmtSec(startSec)})`,
    ].join('\n')
  }
  // float/glow:内容整体 ±6px 漂浮;周期按窗口整分保证有限 repeat 且结束恰好回原位
  const n = Math.max(1, Math.round(span / 3.4))
  const leg = span / (2 * n)
  return `if (ct) tl.fromTo(ct, { y: 0 }, { y: -6, duration: ${fmtSec(leg)}, ease: 'sine.inOut', yoyo: true, repeat: ${2 * n - 1}, immediateRender: false }, ${fmtSec(startSec)})`
}

// ---------- 退场族 builder ----------

/**
 * 退场 tween:exitAt=退场起点(绝对秒),hout=出侧 handle 余量,angle=退场矢量角度。
 * 未识别 id 返回 null 回退 RUNTIME_SCRIPT 默认退场(addExit)。
 */
export function buildExitTween(presetId: string, exitAt: number, hout: number, angle: number | null): string | null {
  const family = exitFamilyOf(presetId)
  if (!family) return null
  const d = dirOf(angle)
  const lines: string[] = []
  if (family === 'obake') {
    // オバケ拉丝:主体(标题)expo.in 冲出画外,克隆层留在原位作递次消散的残像
    // (残影只淡出不位移——它是速度的余像;0.02s 攻击帧从隐藏跳峰值再衰减,
    // 保证任意寻址顺序下非窗口期不可见);其余内容随后快速收干净
    lines.push(
      `tl.to(t, { x: ${fmtSec(d.x * 260)}, y: ${fmtSec(d.y * 260)}, autoAlpha: 0, duration: 0.18, ease: 'expo.in' }, ${fmtSec(exitAt)})`,
      `if (c0) tl.fromTo(c0, { x: 0, y: 0, autoAlpha: 0 }, { autoAlpha: 0.4, duration: 0.02, ease: 'none' }, ${fmtSec(exitAt + 0.03)})`,
      `if (c0) tl.to(c0, { autoAlpha: 0, duration: 0.11, ease: 'power1.in' }, ${fmtSec(exitAt + 0.05)})`,
      `if (c1) tl.fromTo(c1, { x: 0, y: 0, autoAlpha: 0 }, { autoAlpha: 0.2, duration: 0.02, ease: 'none' }, ${fmtSec(exitAt + 0.06)})`,
      `if (c1) tl.to(c1, { autoAlpha: 0, duration: 0.11, ease: 'power1.in' }, ${fmtSec(exitAt + 0.08)})`,
      `tl.to(ct, { autoAlpha: 0, duration: 0.16, ease: 'power2.in' }, ${fmtSec(exitAt + 0.08)})`,
    )
  } else if (family === 'zip') {
    // 后坐-弹射:先向出画反方向后坐 0.1s,再 expo.in 弹射(hint 直译,方向按矢量)
    lines.push(
      `tl.to(ct, { x: ${fmtSec(-d.x * 18)}, y: ${fmtSec(-d.y * 18)}, duration: 0.1, ease: 'power1.out' }, ${fmtSec(exitAt)})`,
      `tl.to(ct, { x: ${fmtSec(d.x * 240)}, y: ${fmtSec(d.y * 240)}, autoAlpha: 0, duration: 0.14, ease: 'expo.in' }, ${fmtSec(exitAt + 0.1)})`,
    )
  } else if (family === 'brake') {
    // 推撞摩擦:先短促推入(power2.in)再长滑离场(power2.out),速度连续
    const slide = Math.max(0.2, Math.min(0.35, hout - 0.12))
    lines.push(
      `tl.to(ct, { x: ${fmtSec(d.x * 44)}, y: ${fmtSec(d.y * 44)}, duration: 0.12, ease: 'power2.in' }, ${fmtSec(exitAt)})`,
      `tl.to(ct, { x: ${fmtSec(d.x * 340)}, y: ${fmtSec(d.y * 340)}, autoAlpha: 0, duration: ${fmtSec(slide)}, ease: 'power2.out' }, ${fmtSec(exitAt + 0.12)})`,
    )
  } else if (family === 'gravity') {
    // 自由落体:预备微沉 → power2.in 加速坠落(落体解析解),带 2.5→7° 顺势旋转
    lines.push(
      `tl.to(ct, { y: 6, rotation: 2.5, duration: 0.09, ease: 'power1.out' }, ${fmtSec(exitAt)})`,
      `tl.to(ct, { y: 320, rotation: 7, autoAlpha: 0, duration: 0.33, ease: 'power2.in' }, ${fmtSec(exitAt + 0.09)})`,
    )
  } else if (family === 'defocus') {
    // 失焦退居:模糊+降亮+微缩下沉一体化退成背景(hint 直译,补 autoAlpha 收干净)
    lines.push(
      `tl.to(ct, { filter: 'blur(8px) brightness(0.75)', scale: 0.88, y: 14, autoAlpha: 0, duration: ${fmtSec(Math.min(0.45, hout))}, ease: 'power2.inOut' }, ${fmtSec(exitAt)})`,
    )
  }
  return lines.length ? lines.join('\n') : null
}

// ---------- 转场族 builder ----------

/**
 * 镜间转场:boundary=切点(绝对秒,即后镜 start),maskShape=seam.maskShape,
 * prevDurationSec 供 dezaki 计算前镜末尾的推移窗。接管时前镜标准退场已被抑制
 * (RUNTIME_SCRIPT 按 overrides.transition 跳过),前镜出侧动作由本片段统一负责。
 * 未识别 id 返回 null 回退 addTransition 默认。
 */
export function buildTransitionTween(
  presetId: string,
  prevIndex: number,
  nextIndex: number,
  boundary: number,
  maskShape: string,
  prevDurationSec: number,
): string | null {
  const family = transitionFamilyOf(presetId)
  if (!family) return null
  const prev = `'#scene-${prevIndex}'`
  const next = `'#scene-${nextIndex}'`
  const lines: string[] = []
  if (family === 'maBeat') {
    // 間拍/休止切:前镜退场已被抑制 → 镜尾自然全静止(間),切点 0 帧硬切。
    // 静止本身就是切点预告,不加任何缓冲动作。
    lines.push(
      `tl.to(${prev}, { autoAlpha: 0, duration: 0.02, ease: 'none' }, ${fmtSec(boundary)})`,
      `tl.fromTo(${next}, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: 'none' }, ${fmtSec(boundary)})`,
    )
  } else if (family === 'iris') {
    // 圆形光圈:前镜收圆(power2.in)→ 后镜自另一锚点开圆(power2.out);
    // maskShape='inset' 时换矩形收缩/展开(seam 消费)
    const closeFrom = maskShape === 'inset' ? `'inset(0% 0% 0% 0%)'` : `'circle(150% at 62% 40%)'`
    const closeTo = maskShape === 'inset' ? `'inset(50% 50% 50% 50%)'` : `'circle(0% at 62% 40%)'`
    const openFrom = maskShape === 'inset' ? `'inset(50% 50% 50% 50%)'` : `'circle(0% at 38% 55%)'`
    const openTo = maskShape === 'inset' ? `'inset(0% 0% 0% 0%)'` : `'circle(150% at 38% 55%)'`
    lines.push(
      `tl.fromTo(${prev}, { clipPath: ${closeFrom} }, { clipPath: ${closeTo}, duration: 0.35, ease: 'power2.in', immediateRender: false }, ${fmtSec(boundary - 0.35)})`,
      `tl.to(${prev}, { autoAlpha: 0, duration: 0.04, ease: 'none' }, ${fmtSec(boundary)})`,
      `tl.fromTo(${next}, { clipPath: ${openFrom}, autoAlpha: 1 }, { clipPath: ${openTo}, duration: 0.4, ease: 'power2.out', immediateRender: false }, ${fmtSec(boundary)})`,
    )
  } else if (family === 'whipTilt') {
    // 纵向甩切:前镜上甩+纵向模糊渐增,后镜自下方同向入画、blur 渐清(峰值=切点帧)
    lines.push(
      `tl.to(${prev}, { yPercent: -140, duration: 0.17, ease: 'power2.in' }, ${fmtSec(boundary - 0.17)})`,
      `tl.fromTo(${prev}, { filter: 'blur(0px)' }, { filter: 'blur(12px)', duration: 0.17, ease: 'power2.in', immediateRender: false }, ${fmtSec(boundary - 0.17)})`,
      `tl.fromTo(${next}, { yPercent: 140, autoAlpha: 1, filter: 'blur(12px)' }, { yPercent: 0, filter: 'blur(0px)', duration: 0.16, ease: 'power3.out', immediateRender: false }, ${fmtSec(boundary)})`,
    )
  } else if (family === 'matchShape') {
    // 形状承接:前镜内容先降剪影(brightness 0),后镜内容在剪影态里显影,
    // 交叉只发生在双方都是剪影态的窗口内(禁裸叠化)
    lines.push(
      `tl.to(q('content-${prevIndex}'), { filter: 'brightness(0)', duration: 0.2, ease: 'power2.in' }, ${fmtSec(boundary - 0.24)})`,
      `tl.fromTo(${next}, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04, ease: 'none' }, ${fmtSec(boundary)})`,
      `tl.to(${prev}, { autoAlpha: 0, duration: 0.06, ease: 'none' }, ${fmtSec(boundary + 0.04)})`,
      `tl.fromTo(q('content-${nextIndex}'), { filter: 'brightness(0)' }, { filter: 'brightness(1)', duration: 0.25, ease: 'power2.out', immediateRender: false }, ${fmtSec(boundary + 0.02)})`,
    )
  } else if (family === 'dezaki') {
    // 出崎三回 PAN:前镜末尾对整节(section,scale 无他者占用)做三段递进推近,
    // 段间 set 硬跳、方向恒定,推移窗按前镜时长压缩(不设下限,防越入更早镜头),
    // 末段顶到切点后 0 帧硬切
    const win = Math.min(2, prevDurationSec * 0.55)
    const u = win / 2
    const t0 = boundary - win
    lines.push(
      `tl.fromTo(${prev}, { scale: 1 }, { scale: 1.12, duration: ${fmtSec(0.66 * u)}, ease: 'power2.out', immediateRender: false }, ${fmtSec(t0)})`,
      `tl.set(${prev}, { scale: 1.3, x: -40 }, ${fmtSec(t0 + 0.7 * u)})`,
      `tl.to(${prev}, { scale: 1.45, duration: ${fmtSec(0.6 * u)}, ease: 'power2.out' }, ${fmtSec(t0 + 0.7 * u)})`,
      `tl.set(${prev}, { scale: 1.6, x: -90 }, ${fmtSec(t0 + 1.34 * u)})`,
      `tl.to(${prev}, { scale: 1.75, duration: ${fmtSec(0.56 * u)}, ease: 'power2.out' }, ${fmtSec(t0 + 1.34 * u)})`,
      `tl.to(${prev}, { autoAlpha: 0, duration: 0.02, ease: 'none' }, ${fmtSec(boundary)})`,
      `tl.fromTo(${next}, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: 'none' }, ${fmtSec(boundary)})`,
    )
  } else if (family === 'dipBlack') {
    // 压黑三段式:压黑(power2.in)→ 黑场硬切 → 显影(power2.out);黑场层为按需注入的全局 #dip-layer
    lines.push(
      `tl.to('#dip-layer', { autoAlpha: 1, duration: 0.4, ease: 'power2.in' }, ${fmtSec(boundary - 0.45)})`,
      `tl.to(${prev}, { autoAlpha: 0, duration: 0.02, ease: 'none' }, ${fmtSec(boundary)})`,
      `tl.fromTo(${next}, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: 'none' }, ${fmtSec(boundary)})`,
      `tl.to('#dip-layer', { autoAlpha: 0, duration: 0.4, ease: 'power2.out' }, ${fmtSec(boundary + 0.05)})`,
    )
  }
  return lines.length ? lines.join('\n') : null
}

// ---------- 场景级组装 ----------

/** 与 RUNTIME_SCRIPT 同口径的入场窗/强调时点计算(注入代码与运行时时序对齐) */
function sceneTimings(plan: SceneMotionPlan) {
  const { start, durationSec: d, index } = plan
  const hin = handleOf(d)
  const lead = index === 0 ? 0.04 : 0.1
  const inStart = start + lead
  const inEnd = start + Math.max(hin, lead + 0.2)
  const entDur = Math.max(0.24, Math.min(0.36, (inEnd - inStart) * 0.72))
  const exitAt = start + d - hin
  const midT = Math.max(inEnd + 0.15, Math.min(start + d * 0.45, start + d - hin - 0.55))
  const dwell = Math.max(0.35, Math.min(1.2, exitAt - midT - 0.5))
  return { inStart, inEnd, entDur, exitAt, midT, dwell, hout: hin }
}

/**
 * 单场景的运动接管脚本(IIFE)。无任何接管片段时返回空串。
 * 片段共享 IIFE 头部的局部变量声明;强调族无需 override 标志——RUNTIME_SCRIPT
 * 对未知 emphasis 本就只画底线不加动作,注入动作是纯增量。
 */
export function buildSceneMotionScript(plan: SceneMotionPlan): string {
  const overrides = resolveSceneOverrides(plan)
  const timing = sceneTimings(plan)
  const parts: string[] = []

  if (overrides.entrance) {
    const code = buildEntranceTween(plan.entrance, timing.inStart, timing.entDur)
    if (code) {
      parts.push(code)
      // 冲击帧震屏占用 ct.x:有 entranceVector 时让位(vector 已驱动 ct 的 x/y)
      if (entranceFamilyOf(plan.entrance) === 'impact' && !plan.hasEntranceVector) {
        parts.push(
          `if (ct) tl.fromTo(ct, { x: 10 }, { x: 0, duration: 0.35, ease: 'elastic.out(1, 0.3)', immediateRender: false }, ${fmtSec(timing.inStart + 0.05)})`,
        )
      }
    }
  }

  // 强调:beats 声明的撞拍/计数优先级更高(运行时 V3 节拍调度),此时不注入;
  // 时长门槛与运行时一致(D>=1.8 才有强调空间)
  if (!plan.hasEmphasisBeats && plan.durationSec >= 1.8) {
    const family = emphasisFamilyOf(plan.emphasis)
    if (family === 'ambient') {
      const code = buildAmbientTween(plan.emphasis, timing.inEnd, timing.exitAt)
      if (code) parts.push(code)
    } else {
      // chargeMax:蓄力段不越入入场窗(同属性 tween 重叠会触发 overwrite,寻址顺序敏感)
      const chargeMax = Math.max(0.1, timing.midT - timing.inEnd - 0.05)
      const code = buildEmphasisTween(plan.emphasis, timing.midT, timing.dwell, chargeMax)
      if (code) parts.push(code)
    }
  }

  if (overrides.exit) {
    const code = buildExitTween(plan.exit, timing.exitAt, timing.hout, plan.exitAngle)
    if (code) parts.push(code)
  }

  if (!parts.length) return ''
  const i = plan.index
  // IIFE 头部集中取元素:t=标题 ct=内容 lw/ls=正文 k=眉题 ie=序号 bg=背景 u=底线
  // c0/c1=残影克隆 fx=放射闪层(未注入结构时为 null,片段自带 if 守卫)
  return [
    `;(function () {`,
    `var t = q('title-${i}'), ct = q('content-${i}'), lw = q('lines-${i}'), k = q('kicker-${i}'), ie = q('index-${i}'), bg = q('bg-${i}'), u = q('underline-${i}')`,
    `var c0 = q('fx-clone-${i}-0'), c1 = q('fx-clone-${i}-1'), fx = q('fx-flash-${i}')`,
    `var ls = lw ? Array.prototype.slice.call(lw.querySelectorAll('.line')) : []`,
    parts.join('\n'),
    `})();`,
  ].join('\n')
}

/**
 * 相邻镜转场脚本(IIFE)。boundary=后镜 start。前镜未被接管(resolveSceneOverrides
 * .transition=false)时返回空串,回退 RUNTIME_SCRIPT addTransition 默认。
 */
export function buildTransitionScript(prevPlan: SceneMotionPlan, boundary: number): string {
  if (!resolveSceneOverrides(prevPlan).transition) return ''
  const code = buildTransitionTween(
    prevPlan.transitionId,
    prevPlan.index,
    prevPlan.index + 1,
    boundary,
    prevPlan.maskShape,
    prevPlan.durationSec,
  )
  if (!code) return ''
  return [`;(function () {`, code, `})();`].join('\n')
}

/** 全片运动接管脚本:场景片段 + 转场片段顺序拼接;全部回退时返回空串(不注入 script) */
export function buildMotionScripts(plans: SceneMotionPlan[]): string {
  const chunks: string[] = []
  for (const plan of plans) {
    const scene = buildSceneMotionScript(plan)
    if (scene) chunks.push(scene)
  }
  for (let i = 1; i < plans.length; i++) {
    const trn = buildTransitionScript(plans[i - 1], plans[i].start)
    if (trn) chunks.push(trn)
  }
  return chunks.join('\n')
}
