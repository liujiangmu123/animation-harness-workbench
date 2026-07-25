import type { z } from 'zod'
import type { MotionPresetSchema } from '@/lib/contracts'
import type { SfxRule } from '@/lib/library/sfx-map'

// ── 数据感知运动预设包（data perception：本文件不自行注册，由 motion-seeds 与 sfx-map 合并注册）──
// 哲学：动画不只能装饰数据，还能诚实地承载统计语义——但每个预设必须先回答
// "这段运动在感知科学上帮助理解还是欺骗眼睛"。
// 规格出处（2026-07-20 调研 docs/research/2026-07-20-动画统计图表感知调研.md §5 预设缺口清单）：
// - A1 Heer & Robertson 2007：分阶段动画显著降低追踪错误且被偏好，但每阶段须配足约 1s、
//   全镜阶段 ≤2（重度分段错误率上升、观众笑场）；必须重缩放坐标时让网格线持久存在充当地标；
//   对象恒常性——同一图元不得跨过渡复用去表示另一条数据。
// - A16/A23 Robertson 2008 + Brehmer 2019：动画属于讲述、比较属于静态——分析语境动画慢 82%
//   且更不准，小倍数显著更准（dat-multiples-cascade 的存在理由）。
// - A21/A22 Hullman 2015 + Kale 2019：HOPs 假设结果图（~400ms/帧的抽样动画）在概率判断上
//   显著优于误差棒与小提琴图——"动画本体承载统计语义"的最强正面证据（dat-hop-sample）。
// - A17/A18/A19 柱内偏差 + 误差棒全有全无 + 硬边界被读成实体：误差用关于均值对称的连续渐变、
//   在均值落定后一拍浮现（dat-error-settle）。
// - A25/A26 变化盲视：无瞬态的变化不可见，变化必须被演出来并有注意引导（dat-diff-ghost）。
// - A6 Cleveland & McGill 感知层级：数量=重复可点数、面积不可比（dat-unit-stamp 的 ISOTYPE 铁律）；
//   斜率=第 3 级可读方向（dat-slope-connect）。
// - A11 连接散点/配对时序可无讲解被理解 + R10 全域禁双轴（dat-slope-connect 是双轴的合法替代出口）。
// - A30 尾帧承载 take-home 并停顿；R16 说到哪亮到哪（全包 narrationSync 守 ±200ms deictic 纪律）。
// 弹性纪律（motion-seeds 头注）：数据语境 back 系数 ≤1.2、严肃数据过冲 ≤4-6%、禁 elastic/bounce；
// 匀速仅限机械/离散语义豁免（dat-hop-sample 的帧间硬切是抽样离散语义，不是插值偷懒）。
// 差异化声明：dat-morph-staged（在场图型间分阶段变形）vs dat-axis-reveal（登场铺陈的轴先行）；
// dat-scale-rebase（在场轴系的诚实重标定）vs dat-axis-reveal（轴的首次登场）；
// dat-hop-sample（分布抽样的离散闪现）vs dat-scatter-pop（散点云登场分批弹入）；
// dat-error-settle（均值后置的对称误差带）vs dat-spotlight-dim（在场图元聚光强调）;
// dat-multiples-cascade（同构小图阵列的比较编排）vs cho-stagger-cascade（通用元素分波级联）；
// dat-diff-ghost（数值更新的新旧残影对比）vs dat-rank-shuffle（名次交换的 FLIP 超车）；
// dat-unit-stamp（ISOTYPE 图标方阵逐枚盖章）vs dat-counter-roll（单一大数的滚轮数字）；
// dat-slope-connect（两期配对的斜率连线）vs dat-line-draw（时间轴趋势的折线描画）。
// 本库 30fps 惯例：1 帧≈33ms。渲染管线按 id 映射，勿改动已有 id。

export const DATA_PERCEPTION_MOTION_PRESETS: Array<z.input<typeof MotionPresetSchema>> = [
  {
    id: 'dat-morph-staged',
    name: '图表形态分阶段变形',
    nameEn: 'Staged Chart Morph',
    category: 'data',
    intent: '同一数据换一种图型再讲一遍：柱↔环、堆叠↔分组、散点↔柱之间的形态变换拆成两个先后阶段——先改形状属性、再落新位（或反之），每阶段约 1s。分阶段是 Heer & Robertson 2007（A1）证据最强的结论：追踪错误显著下降且被试显著偏好；而把动作拆到原子反而翻车。图元身份全程连续（同一根柱变成同一块扇区），中间帧保持合法统计图形。区别：dat-axis-reveal 是图表首次登场的轴先行铺陈，本预设服务已在场数据的图型间变换。',
    energy: 'medium',
    durationMs: { min: 1600, max: 2400, recommended: 2000 },
    easing: 'power2.inOut（第一阶段：形状属性变换）→ power3.out（第二阶段：落位新坐标，两段式）',
    params: '两阶段各 800-1200ms（A1：每阶段配足约 1s，半秒挤两段正是散点 timestep 翻车的原因）；段间间歇 120-200ms 给视线换锚；第一阶段只动形状属性（柱宽/圆角/弧度），第二阶段只动位置——轴变换与数值变化永不同窗（R1）；图元身份连续、禁 remove+append；中间帧任意暂停都应是一张合法图表；变形期间禁换色。',
    applicableTo: ['数据图表'],
    narrationSync: '第一阶段起动对齐「换个角度看/如果按占比」类转换语（±200ms 内），第二阶段落定帧对齐新图型被点名的瞬间；变形期间旁白不抛新数字',
    forbidden: ['单阶段直接插值（轴与数值同窗变化，违 R1 分阶段铁律）', '拆到 3 段以上（A1：重度分段错误率上升、观众笑场，R2 全镜阶段 ≤2）', '变形中途换色（对象恒常性被打断，A1）', '同一图元跨过渡复用去表示另一条数据（A1 对象恒常性）'],
    promptFragment: 'the chart morphs between two forms in two clean stages, shape attributes first then positions, each element keeping its identity, every in-between frame still a legal chart',
    gsapHint: 'tl.to(bars, { borderRadius: "50%", width: arcWidth, duration: 1.0, ease: "power2.inOut" }).to(bars, { x: (i) => targetX[i], y: (i) => targetY[i], duration: 1.0, ease: "power3.out" }, "+=0.15")（同一 DOM 元素跨形态存续；Remotion：两段 interpolate 分帧窗接力，禁同帧混动形状与位置）',
    builtIn: true,
  },
  {
    id: 'dat-scale-rebase',
    name: '轴刻度重标定',
    nameEn: 'Axis Scale Rebase',
    category: 'data',
    intent: '数据超出量程或切换对数轴时的诚实缩放：网格线持久保留、随缩放滑动充当地标（A1：能不重缩放就不重缩放，必须重缩放时让网格线持久存在），旧刻度淡出、新刻度自同侧滑入接力，数据在轴变换期完全冻结（R1）。量程是修辞选择，必须被看见地声明（A14）。区别：dat-axis-reveal 是轴系的首次登场，本预设是在场轴系的量程变更仪式。',
    energy: 'medium',
    durationMs: { min: 800, max: 1600, recommended: 1200 },
    easing: 'power2.inOut（网格滑动与刻度接力，两端平滑）',
    params: '网格线全程可见并随缩放连续滑动（地标不断线）；旧刻度 200-300ms 淡出、新刻度带 4-8px 微位移滑入接力（禁裸淡入）；轴变换期数据层冻结，变换完成 ≥120ms 后数据才恢复动作（R1 轴与数据分窗）；切对数轴须同帧标注「对数刻度」声明；重标定一镜一次。',
    applicableTo: ['数据图表'],
    narrationSync: '重标定起点对齐「把尺子放大/换个量程」类台词（±200ms 内），完成帧在下一个数字读出前 ≥200ms；旁白必须口头声明量程变化',
    forbidden: ['轴与数据同窗变化（R1 分阶段铁律）', '网格线瞬时消失再重画（地标断裂，A1）', '不声明就切对数轴（轴范围是修辞选择、必须被声明，A14）', '借重标定溜进非零起点柱形（R11 零基线契约）'],
    promptFragment: 'the axis rescales honestly: gridlines persist and slide as landmarks, old tick labels fade out while new ticks take over, the data frozen until the new scale settles',
    gsapHint: 'tl.to(grid, { y: gridShift, duration: 0.6, ease: "power2.inOut" }, 0).to(oldTicks, { autoAlpha: 0, duration: 0.25, ease: "power2.out" }, 0).from(newTicks, { autoAlpha: 0, y: 6, duration: 0.3, ease: "power2.out" }, 0.3)（数据层子时间线 timeScale 置 0 冻结，轴完成后恢复）',
    builtIn: true,
  },
  {
    id: 'dat-hop-sample',
    name: '假设结果抽样',
    nameEn: 'Hypothetical Outcome Sampling',
    category: 'data',
    intent: '不确定性的动画原生表达（HOPs）：把分布画成一帧帧随机抽样的闪现（约 400ms/帧），观众用人人都会的「数帧」直觉读出概率——Hullman 2015（A21）实证其在「B 超过 A 的概率」类判断上显著优于误差棒与小提琴图，Kale 2019（A22）复现于含噪趋势。结尾收敛到均值+对称渐变区间的静帧定格（A30 尾帧带走结论）。配「可能/大概率/不一定」台词。区别：dat-scatter-pop 是散点云的登场编排，本预设的每一帧是同一统计量的另一种可能。',
    energy: 'medium',
    durationMs: { min: 2800, max: 7000, recommended: 4500 },
    easing: 'none（抽样帧间硬切——抽样即离散，帧间禁补间；收敛定格段 power2.out）',
    params: '350-450ms/帧、8-15 帧（A21 原型约 400ms/帧；快于 300ms 单帧读不出）；各帧为分布的等可能样本、用固定随机种子保证可复现；帧间硬切零过渡（离散语义豁免，插值会伪造不存在的中间态）；结尾收敛到均值+关于均值对称的渐变区间，静帧定格 ≥1.5s；一镜一个统计量。',
    applicableTo: ['数据图表'],
    narrationSync: '首帧闪现对齐「可能/不一定/大概率」类不确定性词（±200ms 内）；抽样期覆盖旁白解释段；收敛定格帧对齐结论句重音',
    forbidden: ['帧率快于 300ms/帧（单帧读不出，数帧直觉失效，A21）', '无收敛定格直接切走（尾帧必须汇总 take-home，A30/R16）', '抽样帧带缓动补间（抽样是离散事件，插值即撒谎）', '与其他数据动画同窗（R6 一帧一变化）'],
    promptFragment: 'hypothetical outcome plot: random draws from the distribution flash one per beat with hard cuts, like counting frames, then converge into a frozen mean with a soft symmetric band',
    gsapHint: 'samples.forEach((s, i) => tl.set(s, { autoAlpha: 1 }, i * 0.4).set(s, { autoAlpha: 0 }, i * 0.4 + 0.4))；收敛段 tl.to(meanBand, { autoAlpha: 1, duration: 0.5, ease: "power2.out" })（set=硬切；固定种子；Remotion：frame 整除 12 换样本，禁插值）',
    builtIn: true,
  },
  {
    id: 'dat-error-settle',
    name: '误差带对称浮现',
    nameEn: 'Error Band Settle',
    category: 'data',
    intent: '不确定性的后置呈现：均值（点/线）先落定，静置一拍后，关于均值对称的连续渐变误差带自中心向两侧呼吸式展开一次即静止。三条实证叠成本预设：均值柱会诱发柱内偏差（A17：柱是容器隐喻）、误差棒被全有或全无地读（A18：改对称连续渐变）、有边界的不确定性形状被读成实体（A19：不确定性锥教训，带必须无硬边）。区别：dat-spotlight-dim 强调在场图元，本预设为均值补上"它有多不确定"的第二层信息。',
    energy: 'calm',
    durationMs: { min: 600, max: 1200, recommended: 800 },
    easing: 'power2.out（自中心向外一次展开，临界阻尼不回弹）',
    params: '均值先落定并静置 300-400ms（一拍）；误差带自均值中心向两侧对称展开 300-600ms，一次即静止；带用关于均值对称的连续渐变（中心实、边缘透明至 0），禁描边禁硬边界；均值永远比带亮一档（主从不倒挂）；优先点+区间而非实心柱承载均值（R14）。',
    applicableTo: ['数据图表'],
    narrationSync: '带展开起点对齐「误差/波动/上下浮动」类词（±200ms 内），展开完成在下一个数字读出前；旁白不提不确定性时不展开',
    forbidden: ['实心柱承载均值+误差（A17 柱内偏差：柱内值被高估）', '误差带画成硬边界实体形状（A19：边界会被读成实体增长）', '带先于均值出现（先有结论再有波动，主从倒挂）', '展开后反复呼吸循环（一次展开即静止，循环是视觉噪音）'],
    promptFragment: 'the mean settles first, one beat later a soft gradient uncertainty band breathes open symmetrically around it, continuous and edgeless, then holds perfectly still',
    gsapHint: 'tl.from(mean, { autoAlpha: 0, y: 6, duration: 0.3, ease: "power2.out" }).fromTo(band, { scaleY: 0, transformOrigin: "center" }, { scaleY: 1, autoAlpha: 0.35, duration: 0.45, ease: "power2.out" }, "+=0.35")（band 用 CSS 线性渐变、无描边；Remotion：带展开单段 interpolate、extrapolateRight clamp）',
    builtIn: true,
  },
  {
    id: 'dat-multiples-cascade',
    name: '小倍数阵列点亮',
    nameEn: 'Small Multiples Cascade',
    category: 'data',
    intent: '比较语义的静态化编排：同构小图 2×2/3×2 逐格点亮（格间 60-90ms 紧凑错峰、按叙事序），主角格最后进场并唯一高亮，全阵列到齐后整体静置——观众在静止中完成比较。Robertson 2008（A16）：分析比较任务下小倍数显著更准、动画慢 82% 且更不准；Brehmer 2019（A23）在手机复现。这是 R5「凡台词要求比较，画面必须静止并列」的预设化出口。区别：cho-stagger-cascade 是通用元素的分波级联登场，本预设的每一格是同构图表、点亮只为进入静态比较。',
    energy: 'medium',
    durationMs: { min: 400, max: 900, recommended: 650 },
    easing: 'power2.out（单格淡入带微位移，临界阻尼）',
    params: '格间错峰 60-90ms、按叙事序（先讲哪格先亮哪格）；单格动画 150-200ms：opacity 补满 + 4-8px 微位移（禁裸淡入）；阵列 ≤6 格（超过先聚合类目）；主角格最后进场并获唯一高亮；全阵列到齐后整体静置 ≥1.5s，比较结论在静止中读出（静置由镜头时长承担，不计入动画窗）。',
    applicableTo: ['数据图表'],
    narrationSync: '每格点亮对齐对应类目被点名（±200ms 内）；「谁更/差多少」类比较结论词必须落在全阵列静止之后',
    forbidden: ['多格同帧齐亮（硬禁令，错峰即叙事序）', '到齐前抛比较结论（R5：比较属于静态）', '阵列超过 6 格（串行比较预算爆表，A24）', '到齐后继续逐格动画（比较在静止中完成，A16/A23）'],
    promptFragment: 'small multiples light up cell by cell in narrative order with a tight stagger, the hero cell last with the only highlight, then the whole grid holds still for comparison',
    gsapHint: 'tl.from(cells, { autoAlpha: 0, y: 6, duration: 0.18, ease: "power2.out", stagger: 0.075 }).from(heroCell, { autoAlpha: 0, y: 6, duration: 0.2, ease: "power2.out" })（主角格最后 + 唯一高亮；到齐后禁任何补间）',
    builtIn: true,
  },
  {
    id: 'dat-diff-ghost',
    name: '幽灵残影对比',
    nameEn: 'Diff Ghost Overlay',
    category: 'data',
    intent: '变化盲视的对策性预设：数值更新时旧状态降为 30-40% 饱和的残影留在原位，新值以动画进场，新旧之间的差值标签/箭头点亮——把「变化本身」变成被指认的对象。Rensink（A25/A26）：变化发生在瞬态被淹没时，观众对巨大变化也视而不见；无瞬态的瞬时替换天然有 ≥10% 概率被错过。残影同时守住对象恒常性（A1）：旧值没有消失，只是退成参照。区别：dat-rank-shuffle 演名次交换的位置变化，本预设演同一对象的数值变化。',
    energy: 'medium',
    durationMs: { min: 500, max: 1000, recommended: 700 },
    easing: 'power2.out（旧值降档与新值进场皆临界阻尼；禁跳变）',
    params: '旧状态 200-300ms 内降至 30-40% 饱和度/不透明度、原位留作残影；新值动画进场 300-500ms（生长/滑动，禁瞬时替换）；差值标签或箭头在新值落定帧点亮（92→100% pop）；残影在结论读完后 300ms 内淡出；一次只更新一个数值（R6）。',
    applicableTo: ['数据图表'],
    narrationSync: '新值进场对齐「变成/涨到/降到」类动词（±200ms 内）；差值标签点亮帧压在新数字的重读音节上',
    forbidden: ['旧值瞬时消失（A25 变化盲视：无瞬态的变化不可见）', '新旧同色同饱和（读不出谁是现在时）', '残影常驻到下一次变化（残影是对比装置不是背景噪音）', '同窗更新多个数值（R6 一帧一变化）'],
    promptFragment: 'on update the old value stays in place as a desaturated ghost while the new value animates in at full color, a delta label lighting up between them, change made visible',
    gsapHint: 'tl.to(oldBar, { filter: "saturate(0.35)", opacity: 0.4, duration: 0.25, ease: "power2.out" }).from(newBar, { scaleY: 0, transformOrigin: "bottom", duration: 0.4, ease: "power2.out" }).from(deltaLabel, { autoAlpha: 0, scale: 0.92, duration: 0.15, ease: "power2.out" })',
    builtIn: true,
  },
  {
    id: 'dat-unit-stamp',
    name: '单位图标盖章计数',
    nameEn: 'Unit Pictogram Stamp',
    category: 'data',
    intent: 'ISOTYPE 语法的运动版：等尺寸图标按 5/10 一组逐枚盖章入列（枚间 60-90ms、组间停半拍），数量=重复而非放大——Cleveland 层级（A6）的直接应用：重复可以点数（位置/计数语义），面积不可比（放大图标即把数量降级到第 4 级编码）。与 dat-counter-roll 数字同步递增，图标是数字的证词。配「每 X 个人里有 Y 个」类台词。区别：dat-counter-roll 是单一大数的滚轮仪式，本预设把量演成可点数的实体方阵。',
    energy: 'medium',
    durationMs: { min: 600, max: 1500, recommended: 1000 },
    easing: 'power3.out（单枚盖章：微缩落定，快而干脆）',
    params: '等尺寸图标逐枚盖章：单枚 scale 115→100% + opacity 同窗补满、≤120ms；枚间 60-90ms、按 5/10 一组、组间停 150-250ms（半拍，供旁白换气）；数量=重复，图标尺寸全程恒定；与计数器同拍递增（图标到、数字到）；一屏 ≤4 行类目；行内按阅读方向填充。',
    applicableTo: ['数据图表', '图标'],
    narrationSync: '首枚盖章对齐「每 X 个里有 Y 个」类台词起点（±200ms 内）；末枚落定帧对齐数字读完；计数器与盖章严格同拍',
    forbidden: ['图标放大表数量（ISOTYPE 首要铁律：数量=重复不是面积，A6 面积不可比）', '一屏超过 4 行类目（方阵变墙纸，点数失效）', '盖章与计数器脱钩（图标是数字的证词）', '全部图标同帧齐现（硬禁令）'],
    promptFragment: 'equal-sized pictogram units stamp into rows one by one in groups of five, quantity shown by repetition never by scaling, the counter ticking up in sync with each stamp',
    gsapHint: 'icons.forEach((icon, i) => tl.from(icon, { scale: 1.15, autoAlpha: 0, duration: 0.1, ease: "power3.out" }, i * 0.075 + Math.floor(i / 5) * 0.2))（计数器 snap 同拍递增；Remotion：每枚独立帧窗 interpolate、组间空拍）',
    builtIn: true,
  },
  {
    id: 'dat-slope-connect',
    name: '斜率连线两期对比',
    nameEn: 'Slopegraph Connect',
    category: 'data',
    intent: '双轴图的合法替代出口（R10 全域禁双轴的正路之一）：左右两栏共同标尺端点先后落定，连线按叙事序逐条描出——斜率是第 3 级感知通道（A6），可读方向与相对幅度；配对时序的连接表达无需讲解即可被理解（A11 连接散点同族证据）。上升线与下降线用语义色区分，主角线最后描且唯一饱和。配「从 A 期到 B 期」台词。区别：dat-line-draw 描的是连续时间轴趋势，本预设只连两期端点、讲配对变化的方向。',
    energy: 'medium',
    durationMs: { min: 700, max: 2000, recommended: 1200 },
    easing: 'power2.out（连线描画减速收笔）；端点落定 power3.out',
    params: '左右两栏端点先后落定（先 A 期后 B 期，栏间错峰 150-250ms）；连线按叙事序逐条描出、一次只描一条（R6），单条 250-400ms 减速收笔；上升线与下降线语义色区分（升暖降冷或按风格包）；已描完的线降一档饱和退成语境，主角线最后描且唯一饱和；≤8 条，超过先聚合。',
    applicableTo: ['数据图表'],
    narrationSync: '每条线起笔对齐对应类目点名（±200ms 内）；主角线收笔帧对齐「从 A 到 B」结论数字读完的瞬间',
    forbidden: ['全部连线同帧齐画（硬禁令，R6 一帧一变化）', '双 Y 轴混入（R10 全域禁双轴——本预设就是它的替代品）', '超过 8 条线不聚合（线网糊成毛线团）', '上升下降同色（斜率方向是结论，方向必须语义色）'],
    promptFragment: 'a slopegraph draws itself: paired endpoints settle on two shared scales, then connecting lines trace one at a time, risers and fallers in semantic colors, the hero line last',
    gsapHint: 'tl.from(dotsA, { autoAlpha: 0, y: 4, duration: 0.2, ease: "power3.out", stagger: 0.05 }).from(dotsB, { autoAlpha: 0, y: 4, duration: 0.2, ease: "power3.out", stagger: 0.05 }, "+=0.18")；lines.forEach((line) => tl.fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.3, ease: "power2.out" }))（主角线最后；Remotion：dashoffset 分线接力）',
    builtIn: true,
  },
]

/**
 * 数据感知包音效映射规则（结构与 sfx-map.ts SFX_RULES 对齐，由 sfx-map 末尾 spread 合并注册）。
 * 覆盖本包全部 8 个预设：6 条出声（轻 tick/whoosh，gainDb 全部 ≤-14——数据动画克制配声）、
 * 2 条显式静默——抽样闪现逐帧配声=自我淹没（A25 同窗噪声），误差带是均值的余波不是事件。
 * 前缀均不与既有 SFX_RULES/预设 id 交叠（dat-scale 不命中 dat-scatter-pop、dat-slope 不命中 dat-slice-pull）。
 */
export const DATA_PERCEPTION_SFX_RULES: SfxRule[] = [
  {
    prefix: 'dat-morph',
    sfxType: 'whoosh',
    anchor: '第二阶段落位完成帧',
    durationHint: '400-800ms（覆盖第二阶段）',
    peakOffsetHint: 'peak 对齐落位帧；文件头提前约 150ms',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'soft whoosh morph transform sweep',
    note: '两阶段共用一声、peak 藏在落位帧；第一阶段形状变换静默（一次变形不配两次重音）',
  },
  {
    prefix: 'dat-scale',
    sfxType: 'tick',
    anchor: '新刻度接力落定帧',
    durationHint: '30-120ms',
    peakOffsetHint: '0~+20ms 于新刻度落定帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft tick click scale lock ui',
    note: '只给新刻度落定配一声；网格滑动全程静默（地标迁移不是事件）',
  },
  {
    prefix: 'dat-hop',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '抽样帧逐帧配声=自我淹没（并发瞬态互相掩蔽）；需要仪式感时只在收敛定格帧压一声 -20dB 极轻 tick',
  },
  {
    prefix: 'dat-error',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '误差带是均值的余波不是事件，配声会把不确定性升级成惊吓；均值落定的声由主图动画规则承担',
  },
  {
    prefix: 'dat-multiples',
    sfxType: 'whoosh',
    anchor: '首格点亮帧→主角格落定帧（级联总窗）',
    durationHint: '300-600ms（覆盖级联总窗）',
    peakOffsetHint: 'peak 对齐主角格落定帧；文件头提前约 120ms',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh cascade grid group',
    note: '整阵列一声，绝不逐格配（琐碎）；到齐后的静置比较期全程静默',
  },
  {
    prefix: 'dat-diff',
    sfxType: 'tick',
    anchor: '差值标签点亮帧',
    durationHint: '30-120ms',
    peakOffsetHint: '0~+20ms 于标签点亮帧',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'tick delta accent ui soft',
    note: '一次更新一声：配给「变化本身」（差值标签）而不是新值动画；残影降档与淡出静默',
  },
  {
    prefix: 'dat-unit',
    sfxType: 'tick',
    anchor: '每组首枚图标盖章帧',
    durationHint: '30-80ms/组',
    peakOffsetHint: '0~+20ms 于各组首枚落定帧',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'stamp tick tap soft ui count',
    note: '按组配声（一组一声）绝不逐枚（琐碎）；末组可换 -14dB 软 thud 收重音',
  },
  {
    prefix: 'dat-slope',
    sfxType: 'whoosh',
    anchor: '主角线描画全程',
    durationHint: '250-400ms（≈主角线描画时长）',
    peakOffsetHint: 'peak 对齐主角线收笔帧；起播对齐起笔帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh draw line sweep',
    note: '只给最后的主角线配声，其余连线静默（一镜一声，收笔即重音）',
  },
]
