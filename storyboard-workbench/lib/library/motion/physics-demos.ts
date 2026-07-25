import type { MotionPreset } from '@/lib/contracts'

// ── 物理演示预设包（physics demonstration，phy- 前缀，8 式）──────────
// 2026-07-20 升格：本包已作为一等内置成员并入 BUILTIN_MOTION_PRESETS（builtIn: true）。
// 升格前置条件逐条落实情况：
// ① 前缀审计——motion-audit.ts 的 EXTENSION_ID_PREFIXES 已登记 phy- → 类别集合，
//    内置前缀审计按"前缀族 + 类别集合"放行（CATEGORY_ID_PREFIX 九类表保持不变）；
// ② 音效映射——sfx-map.ts 已为 phy- 八式逐条补映射规则（碰撞 impact / 磁吸 tick /
//    浮力 pop / 摆动轻 whoosh / 循环演示显式静默），"全部内置预设均有音效映射规则"守门测试可命中；
// ③ 类别归属——MotionCategorySchema 不扩枚举（physics 是来源族语义不是运动类别，
//    且 sc- 包横跨 6 类同样无法用单一新枚举承载），category 挂枚举内最近语义并由审计表背书。
// 类别挂靠（枚举内最近语义）：循环演示（orbit/pendulum/wave/gear/particle）挂 ambient（周期时长
// 语义、豁免 ≤600ms 主动画上限）；一次性演示（collision/float）挂 emphasis、两体对接（magnet）挂
// choreography（一次性档，主动画 ≤600ms）。
// 数值出处：手感章（hit-stop 量表 66-100ms 与全片 ≤2 次配额、ζ 弹性档位表、三通道同帧漂移 ≤1 帧）
// + 硬禁令机械语义豁免（齿轮/扫描线/天体匀速合法）+ 中学物理事实性约束（单摆等时性、啮合齿轮反向
// 且速比=齿数反比、波传相位不传介质、浮力欠阻尼回复、动量传递、平方反比引力加速）——物理演示的
// 参数首先要对物理事实负责：ζ≈0.6 欠阻尼、匀角速等"违纪"参数在此是被演示的现象本体，
// 仅限演示语境，禁移植为通用 UI 手感。
// 差异化声明：phy-pendulum-swing（教具主角的等时往复演示）vs emp-pendulum-settle（悬挂物落位余波衰减）；
// phy-float-buoyancy（一次性入水上浮→过冲→阻尼归位事件）vs amb-buoy-float（水线常驻沉浮保活）；
// phy-collision-bounce（两体动量传递事件）vs emp-shake（单体高频冲击抖动）。本库 30fps 惯例：1 帧≈33ms。
export const PHYSICS_MOTION_PRESETS: MotionPreset[] = [
  {
    id: 'phy-orbit-spin',
    name: '轨道环绕',
    nameEn: 'Orbital Spin',
    category: 'ambient',
    intent: '天体/电子/卫星的轨道演示：绕行体沿倾角 15-25° 的椭圆轨道匀角速环绕宿主（机械/天体语义豁免匀速禁令），过远端时缩小变暗、被宿主遮挡，近端放大——前后穿插给出真三维轨道感。讲原子模型、行星系统、卫星组网的默认空间语境层。',
    energy: 'calm',
    durationMs: { min: 2500, max: 8000, recommended: 5000 },
    easing: 'none（匀角速，天体/机械语义豁免匀速禁令）',
    params: '轨道面倾角 15-25°（画面上呈短长轴比 ≈0.26-0.42 的椭圆）；单圈 2.5-8s 匀角速；绕行体过远端缩小 4-8%、降 20-30% 亮度、z 序落到宿主之后（近大远小 + 遮挡两重深度证据）；多绕行体相位错开、外轨慢内轨快（开普勒感）；轨道线本体 ≤15% 不透明度或不画',
    applicableTo: ['图像', '图标', '全场景'],
    narrationSync: '匀速循环是空间语境层，不撞拍；旁白点名绕行体时用 emp- 强调回应，轨道自身不加速不停摆',
    forbidden: ['单圈快于 2s（观众晕，且读不出轨道结构）', '绕行体全程等大无明暗（贴纸绕圈，纸片感）', '多绕行体同相位齐转（隐性齐动）', '讲解重音期间突然变速（轨道是背景不是演员）'],
    promptFragment: 'a moon-like body circles its host on a tilted elliptical orbit at constant angular speed, shrinking and dimming behind the far side, swelling as it passes in front',
    gsapHint: 'gsap.to(proxy, { angle: "+=360", duration: 5, ease: "none", repeat: -1, onUpdate: setOrbit })（setOrbit：x = R·cos(a)、y = R·sin(a)·sin(倾角)，scale/亮度/zIndex 按 sin(a) 前后判定；Remotion：a = (frame / period) × 2π 逐帧解析驱动，匀角速豁免）',
    builtIn: true,
  },
  {
    id: 'phy-pendulum-swing',
    name: '单摆往复',
    nameEn: 'Pendulum Swing',
    category: 'ambient',
    intent: '单摆作为主角教具的周期演示：绕顶部支点等时往复，端点减速、最低点最快（sine.inOut 的简谐本性）；讲阻尼时可开启振幅逐摆衰减——但周期恒定不变（等时性是本预设要守住的知识点）。配周期、频率、共振、节拍器语境。区别：emp-pendulum-settle 是悬挂物落位后 2-3 摆的余波衰减（强调余韵），本预设是持续往复的演示主体、摆角更大、可等幅循环。',
    energy: 'calm',
    durationMs: { min: 1600, max: 3200, recommended: 2400 },
    easing: 'sine.inOut（每半摆一段：端点减速回摆、最低点最快，简谐运动解析观感）',
    params: '变换原点锚顶部支点（transformOrigin top center）；摆角 ±15-25°（演示主角档，≤30° 防马戏）；单周期 1.6-3.2s 恒定——振幅衰减时周期不漂移（等时性）；等幅循环（讲周期）或每半摆衰减 3-8%（讲阻尼，可选）；摆绳只走 rotation 单通道；共振演示时多摆可同频不同相，须显式声明',
    applicableTo: ['图像', '图标'],
    narrationSync: '起摆对齐"周期/摆动/共振"被点名；讲"一个周期"时端点帧可作旁白数拍锚点；结论句读出前收摆或定格于最低点',
    forbidden: ['周期忽长忽短（等时性被破坏，知识性错误）', '端点加速最低点减速（简谐反转，物理谎言）', '摆角超过 30°（秋千杂技，且大摆角等时性本就不成立）', '无支点语义的元素强行摆（居中图形绕顶转是穿帮）'],
    promptFragment: 'a pendulum swings evenly around its top pivot, slowing at each end and fastest at the bottom, keeping a perfectly constant period even as its amplitude decays',
    gsapHint: 'gsap.fromTo(el, { rotation: 20 }, { rotation: -20, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "top center" })（衰减版改用 onRepeat 每半摆把目标角乘 0.94，duration 保持不变；Remotion：angle = A(t)·sin(2π·frame/period)，A(t) 衰减而 period 恒定）',
    builtIn: true,
  },
  {
    id: 'phy-collision-bounce',
    name: '碰撞反弹',
    nameEn: 'Collision Bounce',
    category: 'emphasis',
    intent: '两体碰撞的动量传递演示：入射体加速撞向目标，接触帧双方沿碰撞轴压缩 3-6% 并冻结 60ms（hit-stop 轻击档）——"力正在传递"的顿点——随后被撞方带走大部分速度弹开、入射方按质量比留余速或驻停。配撞击、传递、连锁反应、牛顿摆语境；力的因果一目了然。',
    energy: 'high',
    durationMs: { min: 300, max: 600, recommended: 450 },
    easing: 'power2.in（入射加速）→ none（接触冻结 60ms）→ power2.out（弹开减速，三段式）',
    params: '入射段 120-200ms power2.in 加速逼近；接触帧双方沿碰撞轴 squash 3-6%（体积守恒横向补偿），同帧全组冻结 60-66ms（2 帧，hit-stop 量表轻击档，与震屏合并计全片 ≤2 次配额）；分离段 150-250ms：被撞方以入射峰速的 60-80% 弹出减速，入射方留 0-40% 余速（质量比决定）；形变+音效+顿帧三通道互差 ≤1 帧',
    applicableTo: ['图标', '图像', '卡片'],
    narrationSync: '接触冻结帧压在"撞/碰/传给"的重读音节上（提前 2-4 帧、绝不迟到），同帧压 impact 音效；弹开在下一个词读出前完成',
    forbidden: ['弹开带多次余振（碰撞是一次性动量事件，余振 ≤1 次）', '双方同速对称弹开（动量凭空翻倍，假物理）', '无压缩直接反向（刚体瞬反，力没有作用过程）', '轻量装饰元素使用（hit-stop 配额与力不对等）'],
    promptFragment: 'the striker accelerates in, both bodies compress and freeze dead for two frames at contact, then the struck body carries the momentum away while the striker stalls',
    gsapHint: 'tl.to(a, { x: hitX, duration: 0.16, ease: "power2.in" }).to([a, b], { scaleX: 0.95, duration: 0.03, ease: "power1.out" }).to({}, { duration: 0.06 })（冻结空拍，期间子时间线 timeScale 压 0）.to(b, { x: "+=140", scaleX: 1, duration: 0.2, ease: "power2.out" }).to(a, { x: "-=16", scaleX: 1, duration: 0.14, ease: "power2.out" }, "<")（Remotion：冻结段重复渲染接触帧，禁裸 spring()）',
    builtIn: true,
  },
  {
    id: 'phy-wave-propagate',
    name: '波纹传播',
    nameEn: 'Wave Propagation',
    category: 'ambient',
    intent: '波的本质演示：一排质点各自原地简谐振动，相邻恒定相位差让波形包络向前推进——"介质不动、相位在走"正是本预设要演给观众的知识点。波峰高亮可随包络移动一程指认波长。配声波、光波、水波、地震波语境。',
    energy: 'calm',
    durationMs: { min: 1500, max: 4000, recommended: 2500 },
    easing: 'sine.inOut（质点简谐振动本性；包络推进由恒定相位差涌现）',
    params: '质点原地振幅 6-16px（或 scale ±4-8%）、周期 1.5-4s；相邻质点相位差恒定（波长 8-12 个单元，Δφ = 2π/8~2π/12）；质点绝不沿传播方向位移（介质原地振动是知识性关键）；波峰高亮点可随包络走 1-2 个波长指认"这是一个波长"；衰减演示：振幅沿传播距离每单元递减 5-10%',
    applicableTo: ['图像', '全场景', '图标'],
    narrationSync: '波源起振对齐"波/振动/传播"被点名；讲波长/频率时高亮一个波峰随包络走一程；重音期间频率不变',
    forbidden: ['质点跟着波跑（介质平移=知识性错误，波传的是相位不是物质）', '全部质点同相起伏（整体升降不是波）', '频率高于 2Hz（数不清周期，演示失效）', '波形中途无动机反向（回波须有边界反射语义）'],
    promptFragment: 'a row of particles bob in place with a fixed phase lag between neighbours, the wave crest visibly traveling forward while no particle ever moves along the direction of travel',
    gsapHint: 'dots.forEach((d, i) => gsap.to(d, { y: -12, duration: 1.25, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.12 }))（恒定 delay 递增=恒定相位差；Remotion：y_i = A·sin(2π·frame/period − i·Δφ) 逐帧解析驱动，衰减版 A 随 i 递减）',
    builtIn: true,
  },
  {
    id: 'phy-magnet-attract',
    name: '磁吸靠拢',
    nameEn: 'Magnetic Attract',
    category: 'choreography',
    intent: '引力/磁力的两体编排演示：被吸体从 80-240px 外起步，越近越快（power2.in，平方反比力的加速度递增观感），接触帧急停锁定——"咔哒"吸附；磁体同帧被反拽 2-4px（作用力与反作用力的证据帧）。配引力、磁吸、化学键结合、细胞受体对接语境。',
    energy: 'medium',
    durationMs: { min: 300, max: 600, recommended: 450 },
    easing: 'power2.in（加速度随距离递减而递增的吸近段）→ 急停锁定（两段式，锁定后 ≤1 次嵌合微震）',
    params: '吸近行程 80-240px、全程 power2.in 加速（越近越快）；轨迹带 8-12% 弧偏（磁力线入轨感）；接触帧急停锁定，零回弹或仅 1 次 ≤3px 嵌合微震；磁体同帧反向微动 2-4px 再归位（反作用力）；接触帧可闪 ≤2 帧吸附高光；三通道同帧（锁定+音效+高光互差 ≤1 帧）',
    applicableTo: ['图标', '卡片', '图像'],
    narrationSync: '接触锁定帧撞拍在"吸/结合/捕获"的重读音节（提前 2-4 帧、绝不迟到）；起吸提前 300-450ms 铺在"靠近"描述段',
    forbidden: ['匀速靠近（引力随距离增强，匀速是物理谎言）', '接触后大回弹（磁吸是锁定不是碰撞，回弹语义请改用 phy-collision-bounce）', '吸近用 ease-out（减速靠近读成斥力，方向感反了）', '磁体纹丝不动（没有反作用力的单口相声）'],
    promptFragment: 'the small body accelerates harder and harder along a slight arc as it nears the magnet, then snaps dead into contact with a single tiny seat-in shudder as the magnet recoils a hair',
    gsapHint: 'tl.to(chip, { x: dockX, y: dockY, duration: 0.32, ease: "power2.in" }).to(chip, { x: "+=2", duration: 0.04, yoyo: true, repeat: 1 }).to(magnet, { x: "-=3", duration: 0.05, yoyo: true, repeat: 1 }, "<")（Remotion：dist = interpolate(frame, [0, 10], [d0, 0], { easing: Easing.in(Easing.quad), extrapolateRight: "clamp" })，接触帧后锁定）',
    builtIn: true,
  },
  {
    id: 'phy-float-buoyancy',
    name: '浮力升降',
    nameEn: 'Buoyancy Rise & Settle',
    category: 'emphasis',
    intent: '浮力的一次性事件演示：物体入水后加速上浮、冲过水线 6-10% 行程，随后欠阻尼回复（ζ≈0.6）可见 2 次衰减震荡归位于水线——过冲与震荡在此不是手感缺陷，而是被演示的回复力本身。配浮力、密度分层、热气球、气泡上升语境。区别：amb-buoy-float 是水线常驻的 ±3-6px 沉浮保活，本预设是"上浮→过冲→归位"的一次性物理事件。',
    energy: 'medium',
    durationMs: { min: 400, max: 600, recommended: 550 },
    easing: 'power1.in（浮力净力加速上浮段）→ sine 衰减震荡归位（两段式，手写 ζ≈0.6 包络）',
    params: '上浮段 200-300ms 加速（浮力恒大于重力，越浮越快）；过冲水线 6-10% 行程（ζ≈0.6 档过冲 ≈9.5%），随后可见 2 次衰减震荡（每次幅度约为前次 1/3）、250-320ms 内归位定格；ζ≈0.6 与余振 2 次为物理演示豁免——被演示的就是欠阻尼回复本身，禁移植为通用 UI 弹性（UI 守 ζ≥0.7、余振 ≤1）；可叠 ±1° 摇摆滞后 1/4 相位（浮心摇摆）',
    applicableTo: ['图标', '图像', '卡片'],
    narrationSync: '过冲峰值帧对齐"浮/升上来"的重读音节（提前 2-4 帧）；归位定格在结论词读完前完成，随后交给 amb-buoy-float 保活',
    forbidden: ['震荡超过 2 次可见（演示衰减不是表演弹簧）', '非浮力语境挪用（ζ0.6 是演示豁免不是新常态，通用强调请守 ζ≥0.7）', '上浮全程减速（浮力加速上升，减速只发生在过水线后）', 'opacity 参与震荡（光学通道硬禁令）'],
    promptFragment: 'released underwater, the object accelerates upward, breaches past its waterline by a few percent, and bobs through two visibly decaying oscillations before resting exactly on the line',
    gsapHint: 'tl.to(el, { y: -H, duration: 0.24, ease: "power1.in" }).to(el, { y: -H * 1.09, duration: 0.09, ease: "power1.out" }).to(el, { y: -H * 0.97, duration: 0.1, ease: "sine.inOut" }).to(el, { y: -H * 1.01, duration: 0.09, ease: "sine.inOut" }).to(el, { y: -H, duration: 0.08, ease: "sine.out" })（手写 ζ≈0.6 衰减包络，禁 elastic；Remotion：分段 interpolate 同包络，不用 spring 以免触碰 damping ≥14 纪律）',
    builtIn: true,
  },
  {
    id: 'phy-gear-mesh',
    name: '齿轮啮合联动',
    nameEn: 'Gear Mesh Linkage',
    category: 'ambient',
    intent: '传动机制的主从联动演示：主动轮匀角速旋转（机械语义豁免），从动轮反向、转速严格按齿数反比联动，啮合点线速度相等（不滑齿）——"这里转一圈、那里转三圈"的机制感。起停带 100-150ms 惯量迟滞。配传动、杠杆机制、系统联动、变速箱语境。',
    energy: 'calm',
    durationMs: { min: 2000, max: 6000, recommended: 3000 },
    easing: 'none（匀角速主循环，齿轮机械语义豁免匀速禁令）；起停段 power1.in / power1.out 迟滞',
    params: '主动轮单圈 2-6s 匀角速；从动轮方向相反、角速度 = 主动轮 × 齿数比（大轮慢小轮快，速比严格=齿数反比）；啮合点两轮线速度相等（齿尖不滑齿）；链上第三轮按级联速比联动；起动/停止带 100-150ms 迟滞加减速（机构惯量）；主动轮可带高亮标注"动力从这来"',
    applicableTo: ['图标', '图像', '全场景'],
    narrationSync: '起转对齐"传动/带动/机制"被点名；讲速比时在从动轮整圈处打一次轻高亮；重音期间不变速',
    forbidden: ['相邻啮合齿轮同向旋转（必反向，知识性错误）', '速比与齿数比脱钩（大轮快转，穿帮）', '瞬时起停无迟滞（机构没有惯量的假感）', '啮合点滑齿（线速度不等，齿轮变装饰）'],
    promptFragment: 'a driver gear turns at constant speed while its meshed neighbour counter-rotates exactly by tooth ratio, teeth staying locked at the mesh point, the whole train spinning as one mechanism',
    gsapHint: 'gsap.to(driver, { rotation: "+=360", duration: 3, ease: "none", repeat: -1 }); gsap.to(follower, { rotation: "-=" + 360 * (zDriver / zFollower), duration: 3, ease: "none", repeat: -1 })（同 duration 按齿数比分配角度即联动；起动前置 0.12s power1.in 迟滞段；Remotion：angle = frame / period × 360，从动 = −angle × 齿比）',
    builtIn: true,
  },
  {
    id: 'phy-particle-flow',
    name: '粒子流动',
    nameEn: 'Particle Flow',
    category: 'ambient',
    intent: '流的可视化：粒子沿同一路径族批量流动（管径内带固定种子的横向散布），整体密度以长周期呼吸起伏——电流、血流、气流、数据流的通用演示层。流速与密度是叙事参数：旁白说"增大/受阻"，流场在 300ms 内响应到新稳态。',
    energy: 'calm',
    durationMs: { min: 2000, max: 6000, recommended: 4000 },
    easing: 'none（流场匀速推进，介质流动机械语义豁免）；密度呼吸 sine.inOut',
    params: '单粒子过屏 1.5-4s 近匀速；管径内横向偏移 ±20%（固定种子）、入流错峰 60-200ms 非等距；密度 ±20-30% 呼吸、周期 2-6s（血流语境取 0.8-1.2s 心搏周期）；粒径 2-6px、2-3 档混排；粒子只在管口淡入淡出（中途不生灭）；流速变化统一施加全体（新稳态 300ms 内到达并保持）',
    applicableTo: ['图像', '全场景'],
    narrationSync: '常驻语境层不撞拍；旁白讲"流量增大/受阻/加速"时流速与密度 300ms 内响应，响应完成帧可对齐该动词重音',
    forbidden: ['粒子等距同速排队（传送带感，必须种子扰动）', '密度呼吸超过 ±40%（忽多忽少像故障闪烁）', '粒子中途凭空消失/出现（连续性断裂，生灭只许在管口）', '个别粒子逆流（无叙事动机的乱流禁）'],
    promptFragment: 'particles stream along the channel in loose seeded lanes, their density breathing gently over seconds, the whole flow speeding up or thinning in response to the narration',
    gsapHint: 'particles.forEach((p, i) => gsap.to(p, { motionPath: { path: flowPath }, duration: 2.5 + seed(i), ease: "none", repeat: -1, delay: i * 0.11 + jitter(i) }))；密度层 gsap.to(group, { opacity: 0.78, duration: 2, ease: "sine.inOut", yoyo: true, repeat: -1 })（Remotion：progress_i = ((frame + offset_i) % loop) / loop 沿 path 取点，密度 = 0.75 + 0.25·sin(2π·frame/breath)）',
    builtIn: true,
  },
]
