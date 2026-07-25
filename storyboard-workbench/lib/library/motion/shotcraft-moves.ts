import type { z } from 'zod'
import { MotionPresetSchema, type MotionPreset } from '@/lib/contracts'

// ── shotcraft 精选动效移植包（sc- 前缀，14 式）────────────────────────────
// 来源：05video-shotcraft参考 仓库的 106 张镜头配方卡（references/shots/*.md），
// 按"科普解说动画"标准精选 14 张移植——配音驱动讲概念、图形/文字/图表元素多，
// 只取通用动效词汇，避开产品 UI 截图专属卡（row-embed / command-palette-summon 等）。
// 纯知识提炼：不 import 参考仓库任何代码；帧数按 30fps 换算（1f≈33ms）。
// 选卡与落选说明见 docs/research/2026-07-20-shotcraft动效移植清单.md。
//
// 2026-07-20 升格：本包已作为一等内置成员并入 BUILTIN_MOTION_PRESETS（builtIn: true）。
// 原文件头注册说明列出的升格前置条件逐条落实情况：
// ① 前缀审计——motion-audit.ts 的 EXTENSION_ID_PREFIXES 已登记 sc- → 类别集合
//    （data/entrance/emphasis/text/transition/camera），内置前缀审计按"前缀族 +
//    类别集合"放行，CATEGORY_ID_PREFIX 九类表保持不变；
// ② 音效映射——sfx-map.ts 已为 sc- 十四式逐条补映射规则（音效语义从各条 intent/
//    params/narrationSync 的声音知识提炼），"全部内置预设均有音效映射规则"守门测试可命中；
// ③ 类别归属——MotionCategorySchema 不扩枚举（sc- 是来源族标记不是运动类别，
//    14 式横跨 6 类无法用单一枚举承载），category 挂枚举内最近语义并由审计表背书。
//
// 差异化声明（与既有近亲的分工，移植时逐条核对过）：
// - sc-digit-roll（全屏大字报逐位错峰锁定仪式）vs dat-counter-roll（常规数据滚轮，各位同起波次收锁）；
// - sc-svg-trace（可见笔头描线圈注+闭合冲黑+交棒）vs ent-draw-on（线条本体的描画登场）；
// - sc-marker-underline（马克笔质感：变宽笔形/毛糙/跟字势）vs emp-underline-draw（书面感均匀底线）；
// - sc-text-mask（字形即取景窗+放大接管）vs ent-mask-reveal（幕布擦开）/txt-mask-rise（行框裁切升起）；
// - sc-primitive-morph（入场级原型就地长成容器）vs trn-shape-morph（转场级两镜语义形变）；
// - sc-circle-iris（单段扩张+圆对圆语义匹配）vs trn-iris-grow（双段开合+黑腰、位置语义）；
// - sc-line-carry（连续绘制无切点的线条接力）vs trn-graphic-match（切点两侧同形跳跃，终究是切）；
// - sc-impact-feedback（顿帧+反馈物+负片帧的组合套件）vs emp-hit-stop / emp-shake（单件技法）；
// - sc-freeze-annotate（段内定格圈注，无切点）vs trn-speed-ramp（跨切点钟形变速，转场缝技法）；
// - sc-spotlight-sweep（行进式匀速扫掠显影）vs emp-dim-spotlight（静态聚光压暗周围）；
// - sc-timeline-travel（三段变速+逐格弹卡+急停推近）vs cam-pan（通用匀速平移）；
// - sc-sand-fill（粒子落体堆积成柱，颗粒质感）vs dat-bar-grow（条形连续生长）；
// - sc-segment-build（乱序点亮、意义延迟揭晓）vs ent-draw-on / sc-svg-trace（看着被描画，过程可读）。

const SHOTCRAFT_MOTION_SEEDS: Array<z.input<typeof MotionPresetSchema>> = [
  // ── 数据讲解 ──────────────────────────────────────────────
  {
    id: 'sc-digit-roll',
    name: '里程表数字滚动',
    nameEn: 'Odometer Digit Roll',
    category: 'data',
    intent: '科普数据揭晓的"机械系"王牌：核心数字不是飞进来的，是"算出来的"——每个数位像老虎机滚轮独立纵向滚动带残影，从左到右逐位过冲停稳，全部锁定瞬间整体加深脉冲。滚动自带悬念（它会停在几？），逐位锁定自带节奏（哒、哒、哒）。与 dat-counter-roll（各位同起、波次收锁的常规数据滚轮）分工：本预设是全屏级大字报仪式，一支片只给最重要的一个王牌数（"99.98%""10 万倍"级）。来源卡：odometer-digit-roll。',
    energy: 'high',
    durationMs: { min: 1800, max: 3000, recommended: 2400 },
    easing: 'power2.out（逐位减速至目标 +0.5 行过冲）→ 200ms 弹回整数锁定',
    params: '每位独立 0-9 纵列滚轮（overflow hidden 数位盒，必须 tabular-nums 等宽否则整行抖动）；位 i 于 660+i×230ms 起、530ms 减速至目标过冲半格、200ms 弹回锁定；滚动期每位叠 2 个错帧残影副本（±0.5 行高、opacity 0.25/0.12，按速度门控停稳自动摘）；全体锁定帧整体加深脉冲 265ms + 1.035 微缩放 + 标签条淡入；小数点/% 等符号位全程驻场不滚；数位 ≤6（大数换缩写：12.4M 不写 12,400,000）',
    applicableTo: ['数据图表', '标题'],
    narrationSync: '起滚对齐数字的铺垫语（"结果是——"）制造悬念；个位锁定的"哒"落在数字读出的重读音节；终值脉冲后保持 ≥1.5s 静止，让旁白展开解读这个数意味着什么',
    forbidden: ['从右往左停或全位同时停（读作倒着算 / 失去哒哒哒节奏）', '无过冲滑到即停（机械感减半）', '滚动中途显示乱数（各位必须滚真值的数字，暂停党会抓"假滚动"）', '超过 6 位不换缩写（每多一位多 230ms 错峰，8 位滚完观众等不起）', '残影 3 个以上副本（高速下糊成一条，可数才是残影）'],
    promptFragment: 'a giant metric rolls like a mechanical odometer, each digit spinning on its own vertical reel with faint motion trails, locking left to right with a tiny overshoot click, then one dark pulse',
    gsapHint: 'digits.forEach((reel, i) => tl.to(reel, { y: -(target[i] + 0.5) * rowH, duration: 0.53, ease: "power2.out" }, 0.66 + i * 0.23).to(reel, { y: -target[i] * rowH, duration: 0.2, ease: "power1.out" }, ">"))；全体锁定后 tl.to(panel, { filter: "brightness(0.82)", scale: 1.035, duration: 0.13, yoyo: true, repeat: 1 })（Remotion：posAt(f, i) 纯帧函数逐位驱动，残影副本按相邻帧速度门控）',
    builtIn: true,
  },
  {
    id: 'sc-sand-fill',
    name: '粒子落斗成柱',
    nameEn: 'Particle Sand Fill',
    category: 'data',
    intent: '数量/比例的颗粒化可视化：柱状图不长高而是"下雨下出来"——方点粒子逐颗坠落堆积成柱，堆满后凝成实体、数值弹出。数据的"量"变成看得见的"一颗一颗攒出来"，专配"积累/汇聚"语义的科普段落（降雨量、人口聚集、碳排放累积）。与 dat-bar-grow（条形连续生长的标准登场）分工：本预设强调颗粒质感与积累过程，量有实体。来源卡：particle-sand-fill。',
    energy: 'high',
    durationMs: { min: 3000, max: 5000, recommended: 4200 },
    easing: 'power2.in（重力加速坠落）；触堆积面即停 + 15% 单次回弹；标签 back.out(1.2)',
    params: '每柱约 50 颗 14px 方点粒子逐颗坠落（粒径低于 10px 不可感——原案 4px 被 QA 加码 3.5 倍）；落地帧闭式预解析：堆积高度 = 已落数 × 粒径，禁真碰撞模拟（帧确定性是渲染正确的前提）；触面 15% 单次回弹；柱间错峰 200ms 逐柱启动（"雨势推移"感）；堆满 → 粒子面淡出凝成实体柱 + 顶部数值标签弹出；仅适合 3-5 根柱的量级对比',
    applicableTo: ['数据图表'],
    narrationSync: '起雨对齐"一点点积累/不断汇聚"语义词；每柱堆满对齐该项读出；标签弹出对齐数值读出；末柱完成后旁白给对比结论（"足足是前者的三倍"）',
    forbidden: ['粒径小于可感阈（10px 以下单颗不可辨，堆积感失效）', '真物理碰撞模拟或逐帧状态累积（渲染帧确定性被破坏）', '十几根柱硬套（雨帘太多读作噪声，密集图表回常规入场）', '粒子态直接定格收尾（显脏，必须凝成实体柱）', '反向播放当"碎块解体"用（构筑与破坏方向语义相反）'],
    promptFragment: 'square grains rain down and pile up column by column, each landing with a tiny bounce, until every heap solidifies into a clean bar and its value pops on top',
    gsapHint: 'particles.forEach((p, i) => tl.to(p, { y: p.landY, duration: 0.5, ease: "power2.in", onComplete: () => bounce(p) }, colDelay + i * 0.02))；堆满后 tl.to(grainLayer, { autoAlpha: 0, duration: 0.3 }).from(solidBar, { autoAlpha: 0, duration: 0.3 }, "<").from(label, { scale: 0.7, autoAlpha: 0, duration: 0.33, ease: "back.out(1.2)" })（Remotion：每颗粒子落点/落帧编译期闭式解析）',
    builtIn: true,
  },
  // ── 图解描画 ──────────────────────────────────────────────
  {
    id: 'sc-svg-trace',
    name: '描边生长圈注',
    nameEn: 'Draw SVG Trace',
    category: 'entrance',
    intent: '科普图解的"被点名入场"：一条带可见笔头的墨线沿元素轮廓跑一圈把它"画"出来，闭合瞬间冲黑加粗打句号、描边层淡出与内容交棒——概念示意图/图表/卡片像被一支看不见的笔当场描出来，适合"接下来讲它"的点名时刻。与 ent-draw-on（线条本体的描画登场：logo/折线/路径，线就是主体）分工：本预设的线是画笔、主体是被圈注的容器，独有笔头层 + 闭合闪 + 内容交棒三段结构。来源卡：draw-svg-trace。',
    energy: 'medium',
    durationMs: { min: 600, max: 2500, recommended: 1900 },
    easing: 'power2.inOut（描边整圈，起收有呼吸）；闭合闪回落 power1.out',
    params: 'SVG 设 pathLength=1 免测周长，strokeDashoffset 1→0 约 1330ms 描完一圈；笔头 = 同路径叠更粗短 dash 层（4→7px、dash 长 0.045，天然跑在最前——笔头细于主线就消失）；闭合闪：描边 66ms 冲纯黑 + 4→8px 加粗、200ms 回落（白底上加深加粗，不用发光）；交棒：描边层 330ms 淡出、元素自身边框淡入、同窗内容 265ms 淡入；下划线短版 600ms 单向生长后常驻',
    applicableTo: ['卡片', '数据图表', '标题', '图像'],
    narrationSync: '起笔对齐概念名词的点名句（"我们来看看细胞膜"）；闭合冲黑帧对齐名词重读音节；内容淡入期旁白展开定义',
    forbidden: ['无笔头裸描边（只是"边框在变长"，有笔头才是"有人在画"）', '描边路径与元素真实轮廓圆角不吻合（交棒瞬间错型穿帮）', '内容抢在闭合前淡入（"画"的因果断裂）', '同屏多元素排队各画一圈（读作加载动画——一次点名画一个）', '描边超过 2s（读作加载中，不是在画）'],
    promptFragment: 'a visible pen nib traces the element outline in one continuous stroke, the line flashing darker and thicker as the loop closes, then handing off to the content fading in',
    gsapHint: 'tl.fromTo(outline, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.33, ease: "power2.inOut" }).to(outline, { stroke: "#111", strokeWidth: 8, duration: 0.07 }).to(outline, { strokeWidth: 4, duration: 0.2, ease: "power1.out" }).to(outline, { autoAlpha: 0, duration: 0.33 }).from(content, { autoAlpha: 0, duration: 0.27 }, "<")（DrawSVGPlugin；笔头层用短 dash 同相位驱动）',
    builtIn: true,
  },
  {
    id: 'sc-skeleton-reveal',
    name: '骨架三级显影',
    nameEn: 'Skeleton Reveal',
    category: 'entrance',
    intent: '结构讲解的"从无到有"三级显影：手绘涂鸦占位（想法）→ 灰条骨架（结构）→ 真实内容（实体），每次跃迁都是一拍"变成真的"爽点。科普讲"任何系统从概念到成型"的构建叙事（建筑设计→施工→落成、假说→模型→实证、界面从草图到产品），骨架借加载态语法，观众看到灰条就知道"内容要来了"，预期免费。来源卡：skeleton-reveal。',
    energy: 'medium',
    durationMs: { min: 4000, max: 7000, recommended: 5700 },
    easing: '涂鸦缩退 power1.in；骨架弹入 back.out(1.2)；逐行滚入 power2.out；推近 power2.inOut',
    params: '三级跃迁：①涂鸦占位约 1s——种子抖动粗圆头线稿（11-14px），每 165ms 换一套种子做"煮沸"（静止的手绘读作贴图）；②换真一拍约 300ms——涂鸦 265ms 加速缩退（scale -14%）+ 骨架同帧弹入，交叠不留空场；③骨架行逐行错峰 200ms 滚入后短暂停留（观众登记"结构"）；④显影约 3s——灰条逐行错峰 430ms 变真内容（双层 opacity 互换 + 头像 scale 0.7→1），伴随镜头 1→1.34 推近给"凑近看清"的视线动机；文字逐词 83ms 步进上浮，末词 +465ms 晚半拍收尾顿点',
    applicableTo: ['全场景', '卡片', '图像'],
    narrationSync: '涂鸦期对齐"最初只是个想法"语义；换真一拍对齐"变成现实/落地"转折词；逐行显影期旁白逐项展开各部分；末词晚半拍配收尾语气',
    forbidden: ['三级布局不同构（涂鸦/骨架/真内容槽位错位后"显影"变成"换了个页面"，叙事断裂）', '涂鸦画得太像成品（第一级和第二级没差，跃迁感消失）', '换真一拍拖成 crossfade（必须快而果断，拖长就没有"跃迁"）', '全屏同帧显影（读作换图，必须逐行有节奏地变真）'],
    promptFragment: 'a wobbling hand-drawn doodle snaps into a gray skeleton layout, then each placeholder bar develops row by row into real content while the camera pushes in, three fidelity jumps from idea to real thing',
    gsapHint: 'tl.to(doodle, { scale: 0.86, autoAlpha: 0, duration: 0.27, ease: "power1.in" }).from(skeleton, { scale: 0.92, autoAlpha: 0, duration: 0.4, ease: "back.out(1.2)" }, "<0.1").from(rows, { y: 520, duration: 0.73, ease: "power2.out", stagger: 0.2 }).to(stage, { scale: 1.34, duration: 2.5, ease: "power2.inOut" })（涂鸦煮沸：feTurbulence 每 5 帧换 seed；显影 = 骨架/内容双层 opacity 互换逐行错峰）',
    builtIn: true,
  },
  {
    id: 'sc-primitive-morph',
    name: '原型呼吸变形',
    nameEn: 'Morph From Primitive',
    category: 'entrance',
    intent: '概念转化的图形化入场：画面中心一个描边正圆先鼓一口气（迪士尼 anticipation 的图形学翻译——圆"吸气"观众就知道它要变），随即轮廓连续变形为圆角卡片/容器，内容再淡入。"抽象原型就地长成具体载体"，科普讲"从概念到实体""从一个点到一套结构"的开题原语。与 trn-shape-morph（转场级两镜语义形变换景）分工：本预设是入场级——主体在同一场景内诞生，不换景。仅适用矢量轮廓主体。来源卡：morph-from-primitive。',
    energy: 'medium',
    durationMs: { min: 1700, max: 2800, recommended: 2200 },
    easing: 'power2.inOut（呼吸拍与轮廓变形共用，interpolate 全 clamp）',
    params: '静置 330ms → 呼吸拍 scale 1→1.12→1（660ms；低于 1.1 读不出"吸气"、高于 1.2 像要爆炸）→ SVG path 插值 800ms 长成圆角容器 → 落定 66ms 后内容 400ms 淡入；圆与圆角矩形须写成同构 path（M + 8 段 cubic，圆角段 kappa = 4/3·tan(Δθ/4)，逐命令数值 lerp）；中段呈"桶形"过渡是正常形态，出现自交/尖刺才是锚点方位角没对齐',
    applicableTo: ['图标', '卡片', '图像'],
    narrationSync: '呼吸拍对齐概念转化引导语（"它慢慢变成了…"）；变形完成帧对齐新概念名词读出；内容淡入期旁白展开新载体的细节',
    forbidden: ['变形中途叠其他动画（morph 本身是全部信息，同时飞入/变色会把"长出来"稀释成"乱动"）', '位图截图硬 morph（只对矢量轮廓成立）', '两端 path 命令数不同构（中途闪跳）', '呼吸幅度低于 1.1 或超过 1.2（读不出预备 / 像要爆炸不是要变形）', '内容抢在变形完成前进场（跟着轮廓一起扭）'],
    promptFragment: 'a plain outlined circle takes one anticipatory breath, swelling slightly, then its contour continuously morphs into a rounded card whose content gently fades in',
    gsapHint: 'tl.to(circle, { scale: 1.12, duration: 0.33, ease: "power2.inOut", yoyo: true, repeat: 1 }).to(shape, { morphSVG: cardPath, duration: 0.8, ease: "power2.inOut" }).from(content, { autoAlpha: 0, duration: 0.4 }, "+=0.07")（MorphSVGPlugin；Remotion 无插件时用同构 path 逐命令 lerp 生成 d 字符串，帧驱动全确定性）',
    builtIn: true,
  },
  // ── 重点强调 ──────────────────────────────────────────────
  {
    id: 'sc-marker-underline',
    name: '马克笔下划线',
    nameEn: 'Marker Underline',
    category: 'emphasis',
    intent: '科普重点词的"手批注"强调：打印体标题里突然出现一笔手绘马克笔，用材质反差把一个词从排版里拎出来——像老师拿笔在讲义上圈重点。命门有三：快（270-400ms 一笔呵成）、近（贴着字底）、跟字势（斜体词左低右高微上斜）。与 emp-underline-draw（书面感均匀细底线）分工：本预设是马克笔质感——变宽笔形 + 毛糙边缘 + 跟随字势，手写感/人味调性专用。来源卡：marker-underline-title。',
    energy: 'calm',
    durationMs: { min: 200, max: 470, recommended: 330 },
    easing: 'power2.out（起笔快收笔略缓 = 手劲）',
    params: '标题完全落定后 130-270ms 起笔（划线是"看完标题后的强调"，同动就抢戏）；SVG path 从左到右 270-400ms 描完；笔形中段最宽约 0.12em、首尾约 0.6 倍（起笔收笔略细）；边缘轻噪声毛糙（太糙读作故障、全平滑读作 CSS 边框）；贴字底约 -0.1em；斜体词中轴左低右高微上斜 2-4°、正体字水平微抖；画完常驻',
    applicableTo: ['标题', '正文'],
    narrationSync: '起笔正对关键词读出的重读音节（眼看到笔画过、耳听到词读出，双通道同击）；一句话只划一个词',
    forbidden: ['划线斜向与字势相反（左高右低一眼假——原片返工判例）', '划线超过 470ms（读作进度条不是笔迹）', '等宽笔形（读作机器线，变宽才是手笔）', '离字底过远（读作分隔线不是强调）', '一屏两条以上（读作装饰线，强调即唯一）'],
    promptFragment: 'a rough marker stroke underlines the keyword left to right in a third of a second, thickest in the middle with ragged edges, rising slightly to match the italic slant',
    gsapHint: 'gsap.fromTo(markerPath, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.33, ease: "power2.out", delay: 0.2 })（path 预置变宽笔形与噪声毛边；斜体标题的 path 整体微上斜 2-4°，正体则水平）',
    builtIn: true,
  },
  {
    id: 'sc-impact-feedback',
    name: '命中反馈套件',
    nameEn: 'Impact Feedback Kit',
    category: 'emphasis',
    intent: '结论落定的"命中一瞬"：元素砸到位却没有"砸到了"的那几帧，落位读作 PPT 飞入——游戏 juice 与动漫 impact frames 的共同答案是把时间咬住，冲量才传到观众手上。三通道按强度取档：顿帧、反馈物上浮、封顶档负片冲击帧。科普用于重磅结论/关键数据砸落、并列论点连打。与 emp-hit-stop（单件顿帧）、emp-shake（单件震屏）分工：本预设是可阶梯组合的反馈套件，寄生在落位动作上。来源卡：impact-feedback。',
    energy: 'high',
    durationMs: { min: 130, max: 600, recommended: 470 },
    easing: '砸落 power1.in 加速；顿帧 none（时间冻结）；震屏 expo.out 指数衰减',
    params: '命中帧三通道按强度取档：①全局顿帧 66ms（连背景一起冻结——只冻主体读作掉帧；唯闪白等"冻结期也要发生"的效果用真实帧驱动）；②反馈物：结论标签/数值 scale 1.4→1 上浮 40-60px、400ms 渐隐；连发时脉冲峰值 1.3/1.45/1.6 逐次加码 + 旋转 -2/-4/-6°（三次一样大读不出"越打越狠"）；③封顶档：撞停起 100ms 整幅负片反色 + 约 30 根放射集中线（每 33-66ms 换形态）+ 红青 ±8px 色散副本，第 4 帧全撤，接 6px 指数衰减震屏约 400ms 收干',
    applicableTo: ['卡片', '标题', '数据图表', '全场景'],
    narrationSync: '命中帧钉在结论句重读音节（提前 1-2 帧起砸，音画同帧落地）；连发档各命中对齐并列论点逐个读出；负片封顶档保留给全片最重的一句话',
    forbidden: ['顿帧只冻主体不冻背景（读作那张卡掉帧，不是时间被咬住）', '负片帧超过 100ms（观众开始"看清"负片，魔术穿帮）', '负片档全片超过 1 次（强调级封顶，重复即贬值）', '与其他帧号 remap 类预设同镜叠用（两套 remap 打架读作故障）', '反馈物渐隐超过 530ms（拖泥带水，遮住下一击）'],
    promptFragment: 'the element slams into place and time bites down for two frames, a feedback number pops and floats up, and on the heaviest hit the whole frame inverts for a flash with radial impact lines',
    gsapHint: '命中帧 tl.addPause(hitTime, () => gsap.delayedCall(0.066, () => tl.play()))（全局顿帧）；gsap.from(label, { scale: 1.4, y: 50, autoAlpha: 0, duration: 0.4, ease: "power2.out" })；封顶档 gsap.set(stage, { filter: "invert(1) grayscale(1)" }) 后 0.1s clearProps，接 gsap.fromTo(stage, { x: 6 }, { x: 0, duration: 0.4, ease: "expo.out" })',
    builtIn: true,
  },
  {
    id: 'sc-freeze-annotate',
    name: '定格圈注',
    nameEn: 'Freeze Frame Annotate',
    category: 'emphasis',
    intent: '关键瞬间的"停课划重点"：流动画面在关键一刻瞬时定格，强调色马克笔圈出重点、箭头点题，再解冻以稍快速率追回时长——帧号非线性 remap 的教学标注款（化学反应的临界一刻、动作分解的关键帧、图表里的异常点）。原卡明确"教学解说语境用定格标注"。与 trn-speed-ramp（跨切点钟形变速，转场缝技法）分工：本预设是段内时间操作、无切点，定格期就是讲解窗。来源卡：speed-ramp-freeze。',
    energy: 'high',
    durationMs: { min: 2500, max: 5000, recommended: 4000 },
    easing: 'none（定格瞬时切换，无缓入——定格要干脆）；圈注描边 power1.out；解冻段速率 >1 补偿',
    params: '源动画匀速，输出帧做非线性 remap（斜率即速率）；定格段斜率 = 0、时长 ≥1500ms（短了凝视不成立）；定格期强调色马克笔 SVG 椭圆 265ms 描边圈住目标 + 箭头 200ms 点题，feTurbulence（scale≈7）给手绘抖动；解冻段斜率 >1 补偿时长、圈注 265ms 淡出；变速款变体：快段斜率 ≥2、慢窗斜率 ≈0.2（至少 10 倍反差才可感），快段包运动模糊、慢窗裸渲；圈注目标必须锐利、对位屏中',
    applicableTo: ['全场景', '图像', '数据图表'],
    narrationSync: '定格帧对齐"注意看这里/关键就在这一刻"；圈注描边期旁白点名圈住的目标；解冻对齐"我们继续"语义，补偿加速段旁白过渡到下一句',
    forbidden: ['定格带缓入缓出（拖成慢动作，定格必须瞬时切换）', '快慢斜率反差低于 10 倍（读不出"慢下来了"）', '圈注描边超过 400ms（像加载动画不像手批）', '圈注无手绘抖动（读作机械标注）', '音效钉源帧不钉输出帧（画面动作在输出时间轴上发生）', '一支片超过 2 次（划重点太多等于没有重点）'],
    promptFragment: 'the moving scene freezes dead on the key instant, a wobbly hand-drawn marker ellipse circles the target with an arrow, then time unfreezes and runs slightly faster to catch up',
    gsapHint: 'tl.to(anim, { timeScale: 0, duration: 0 }, 1.33)（瞬停）；定格期 gsap.fromTo(circleMark, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.27, ease: "power1.out" })；解冻 tl.to(anim, { timeScale: 1.6, duration: 0 }, "+=1.5")（Remotion：src = interpolate(frame, [0,40,85,135], [0,88,97,207]) 式帧号 remap，定格段斜率 0）',
    builtIn: true,
  },
  {
    id: 'sc-spotlight-sweep',
    name: '聚光扫掠显影',
    nameEn: 'Spotlight Sweep Reveal',
    category: 'emphasis',
    intent: '黑场注意力引导——光即叙事：聚光既是照明也是运镜和剪辑，光到哪里哪里登场、光走即谢幕。科普用于逐区介绍复杂结构（解剖图、机械构造、星图、分层示意）的探照灯语法：观众只能看见光给看的东西，介绍顺序被光路预编。命门是严格匀速——缓动会让光有"主观意图"，匀速才读作探照灯的机械扫掠。与 emp-dim-spotlight（静态聚光：压暗周围钉住单主体）分工：本预设是行进式扫掠，光头持续移动巡礼多个目标。来源卡：spotlight-sweep-moves。',
    energy: 'medium',
    durationMs: { min: 3500, max: 4500, recommended: 4000 },
    easing: 'none（聚光移动/扩张严格匀速——机械探照灯语义豁免匀速禁令）',
    params: '黑场里 radial 显影罩跟随光头匀速移动，范围外全黑、光到即亮光走即暗；显影罩边缘 feather 约 15%（太硬像圆形遮罩、太糊没有"照到/照不到"的界线）；贴边光线 3-4 层辉光（宽糊 blur26 + 中层 blur9 + 亮芯 + 彩色偏移层）随扫光同步走、严格贴图形/面板边缘（光在"抚摸"结构，不是描边动画）；角落显影变体：径向半径 linear 扩张、终值恰好片尾覆盖全屏（终值过大 = 前 1/4 就饱和、观感假匀速）',
    applicableTo: ['全场景', '图像', '数据图表'],
    narrationSync: '光头到达各区域对齐部件逐个点名（"这里是线粒体…旁边是内质网"）；扫过节奏与列举语速锁定——光比读名提前约 200ms 到位；全亮帧对齐总结句',
    forbidden: ['聚光移动加缓动（光有了主观意图，机械扫掠语义崩坏——匀速是命门）', '裸聚光无贴边光线（没有身份签名，返工判例）', '径向扩张终值过大（提前饱和，亮度爬升必须全程平滑）', '辉光层数不足（读作细线描边不是"光"）', '同屏两个光源（焦点即唯一）'],
    promptFragment: 'a searchlight sweeps across a pitch-black scene at strictly constant speed, whatever it touches lights up and sinks back into darkness as it moves on, a soft glow hugging the structure edges',
    gsapHint: 'gsap.fromTo(stage, { "--spot-x": "110%" }, { "--spot-x": "-10%", duration: 4, ease: "none" })（CSS mask: radial-gradient(circle 340px at var(--spot-x) 40%, #fff 70%, transparent 85%)；贴边辉光层用同一变量同步驱动，与光头同行）',
    builtIn: true,
  },
  // ── 文字揭示 ──────────────────────────────────────────────
  {
    id: 'sc-text-mask',
    name: '文字取景窗',
    nameEn: 'Text As Mask',
    category: 'text',
    intent: '科普章节关键词与实景/图解画面二合一：超粗大标题字内部透出缓慢平移的画面（"OCEAN 字内透出海流"），字是门、世界在门里——观众同时读到词和画面质感；结尾字形放大 26 倍胀开溢出，门里的世界接管全屏，兼任章节转场。解决"标题和画面抢屏幕"的老问题。与 ent-mask-reveal（幕布擦开看元素）、txt-mask-rise（行框裁切升起）分工：本预设的字形本身是取景窗，且带放大接管段。来源卡：text-as-mask。',
    energy: 'high',
    durationMs: { min: 3000, max: 5000, recommended: 3700 },
    easing: 'none（字内画面匀速漂移）→ cubic-bezier(0.4,0,0.2,1)（放大接管单段完成）',
    params: '字号 ≥360px、字重 900（笔画就是视口，细字重等于把画面塞进门缝）；字内画面 scale 1.15 + 匀速漂移约 83px/s 共 2.7s（字形静止、内容流动＝"窗外有世界"的错觉本体，漂移方向选画面信息密的轴）；放大接管 1000ms 单段：mask 容器 scale 1→26，transform-origin 必须钉在实心笔画内；内容层反向 scale(1/maskS) 补偿，画面不随遮罩几何畸变；接管后段叠一个共享变换的无遮罩全屏层淡入，兜底字缝深底残余',
    applicableTo: ['标题', '全场景'],
    narrationSync: '字形登场对齐章节关键词读出；漂移段旁白铺垫语境（观众边听边透过字看世界）；放大接管起点对齐"走进/深入"类引导语，接管完成帧接本章第一句',
    forbidden: ['细字重（笔画即视口，细字什么都看不见）', 'transform-origin 钉在字腔空洞（放大后透出的是底色不是画面）', 'mask 层与内容层合在一层驱动（画面跟着字形胀成 26 倍废片）', '与字腔穿越类转场同片并用（同为"字里长出世界"，读作同一招使两次）'],
    promptFragment: 'a massive ultra-bold word acts as a window with footage drifting slowly inside the letterforms, then the type swells over twentyfold and the world inside takes over the whole frame',
    gsapHint: 'gsap.to(footage, { x: -220, duration: 2.7, ease: "none" })（字内漂移）；接管 tl.to(maskWrap, { scale: 26, duration: 1, ease: "power2.inOut" }, 2.7).to(inner, { scale: 1.15 / 26, duration: 1, ease: "power2.inOut" }, "<")（origin 手推钉在实心笔画；换词/换字体后必须重调）',
    builtIn: true,
  },
  {
    id: 'sc-segment-build',
    name: '断笔成字',
    nameEn: 'Stroke Segment Build',
    category: 'text',
    intent: '悬念揭晓的文字登场（《异形》片头判例）：标题拆成十几段互不相连的笔画乱序逐段点亮，前 70% 时间观众只看到神秘碎段，最后几段落位的瞬间突然读出是什么字——"认出的那一刻"就是钩子。科普用于答案揭晓、核心术语/数字首亮（设问"答案是什么？"后吊足悬念再揭）。与 ent-draw-on / sc-svg-trace（看着字被描画、过程可读）分工：本预设是意义延迟揭晓，悬念型。来源卡：stroke-segment-build。',
    energy: 'medium',
    durationMs: { min: 3200, max: 5000, recommended: 4200 },
    easing: 'power2.out（每段沿笔画方向滑入）；落位脉冲 sine.inOut',
    params: '标题拆约 16 段互不相连笔画段（4-6 字母词最佳；SVG 粗方端帽线段）；乱序逐段点亮：每段 200ms（opacity 0→1 + 沿笔画方向 12px 滑入）、段间隔 200ms 错峰；乱序表手工排：跨字母乱跳、"可读性钥匙段"（如 H 的中横）压到最后 2-3 段；总时长 60-70% 处仍应读不出字（抽中段帧自问"能猜出来吗"，能猜出就重排）；末段落位帧整字 scale 1→1.06-1.10→1 脉冲 265ms；未亮段条件不渲染（非 opacity 0，收尾真静止的前提）',
    applicableTo: ['标题'],
    narrationSync: '点亮期旁白设问铺垫（"这种物质叫什么？"）与渐进提示；末段落位帧对齐答案词读出——视觉识别瞬间与听觉揭晓同帧；脉冲后静止期旁白展开解释',
    forbidden: ['顺序点亮（没有悬念，退化成慢版描画）', '钥匙段早出（提前泄底，悬念白吊）', '拆段太碎（读作噪点，段太少悬念期又太短）', '标题用观众不认识的生造词（没有"认出"可言）', '长词硬套（不可读期难控制、段数爆炸，4-6 字母最佳）'],
    promptFragment: 'a title materializes from a dozen disconnected stroke segments lighting up in scrambled order, unreadable until the final pieces land and the word snaps into meaning with a subtle pulse',
    gsapHint: 'shuffled.forEach((seg, i) => tl.from(seg, { autoAlpha: 0, x: seg.dx, y: seg.dy, duration: 0.2, ease: "power2.out" }, i * 0.2))；末段后 tl.to(word, { scale: 1.08, duration: 0.13, yoyo: true, repeat: 1, ease: "sine.inOut" })（乱序表手排、钥匙段压末位；未亮段条件卸载）',
    builtIn: true,
  },
  // ── 转场语法 ──────────────────────────────────────────────
  {
    id: 'sc-circle-iris',
    name: '圆心匹配光圈',
    nameEn: 'Circle Match Iris',
    category: 'transition',
    intent: '同形转场的科普落地："这个对象的圆变成它的数据的圆"——光圈从前景一个真实圆形元素（细胞/行星/圆形图标）的圆心炸开，圈内新景的圆形图表（占比环/轨道图）恰好接在同一个圆上，圆形本身完成叙事（这个东西 → 这个东西的展开）。匹配剪辑给光圈一个语义锚点。与 trn-iris-grow（双段开合 + 黑腰、位置语义标点）分工：本预设是单段扩张 + 圆对圆语义匹配，且自带图表生长承接段。来源卡：circle-match-iris。',
    energy: 'high',
    durationMs: { min: 3000, max: 5300, recommended: 4300 },
    easing: 'power2.inOut（光圈扩张）；圆环 sweep power2.out；锚点脉冲 sine.inOut',
    params: '定睛引导：开圈前锚点圆形元素 2 次 scale 1→1.15 脉冲 + 两道扩散光环（约 1s，把视线钉在圆上再动）；光圈 clip-path circle 从锚点圆心 22→2100px（1500ms）炸开；新景圆环在扩张约 40% 进度即同心生长（22→170px）——接圆发生在扩张中途，不是开完圈再画图；中央数字随 sweep 同步计数；命门：两景的圆严格同心——圆心写死为一组共享常量，clip-path、新景圆环、脉冲光环全部引用同一组（坐标各算各的必然错心，偏移超过 10px 一眼穿帮）',
    applicableTo: ['全场景', '数据图表', '图像'],
    narrationSync: '定睛脉冲对齐旧对象的收束句；光圈炸开对齐"展开来看/深入它的内部"引导语；圆环 sweep 与数字计数期对齐新数据读出',
    forbidden: ['两景圆心各算各的（必然错心穿帮，必须共享同一组常量）', '开完圈再画图表（匹配感归零，退化成普通转场 + 普通图表动画）', '锚点用圆角方块冒充真圆（开圈瞬间方圆错型一眼假）', '语义不成对（圆对圆只是形，"这个圆的内容变成它的展开"才是匹配成立的因）', '圈内新景再叠入场动效（本预设自带图表生长段）'],
    promptFragment: 'an iris wipe bursts open from the exact center of a circular element, and inside the expanding circle a ring chart grows on that very same circle, the shape itself carrying the story',
    gsapHint: 'tl.to(anchor, { scale: 1.15, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }).fromTo(sceneB, { clipPath: `circle(22px at ${CX}px ${CY}px)` }, { clipPath: `circle(2100px at ${CX}px ${CY}px)`, duration: 1.5, ease: "power2.inOut" }).fromTo(ring, { drawSVG: "0%" }, { drawSVG: "72%", duration: 1.8, ease: "power2.out" }, "-=0.9")（CX/CY 共享常量；数字与 sweep 同步计数）',
    builtIn: true,
  },
  {
    id: 'sc-line-carry',
    name: '线条接力转场',
    nameEn: 'Line Carry Transition',
    category: 'transition',
    intent: '元素连续性转场：根本不换景——一条线牵着观众走过去。场景 A 的线状构件（进度条/下划线/DNA 链）走满后末端延伸出画，镜头跟线横移进入新世界，线在移动中拐直角围出场景 B 的框，框闭合内容淡入，观众的眼睛从头到尾没离开这条线。科普用于两个有图形亲缘的概念衔接（下划线→图表轴、时间线→结构框）。与 trn-graphic-match（切点两侧同形跳跃，终究是切）分工：本预设是连续绘制、全程无切点，图形连续性本身即转场。来源卡：line-carry-transition。',
    energy: 'medium',
    durationMs: { min: 3300, max: 5500, recommended: 4100 },
    easing: 'power2.inOut（镜头横移，线生长与镜头同曲线绑定＝同速）',
    params: '线体 6px 实线（太细横移中读丢、虚线读作未完成态）；镜头（世界容器 translateX）横移 1920px / 2s（约 32px/f，更远的横移等比拉长时长别提速）；命门：横移段线生长与镜头位移同速锁定（drawn = 基长 + 相机位移），笔头钉在画面约 78% 偏右处——永不出画也永不落后，失速观众就跟丢线；拐角直角硬拐不倒圆（圆角丢制图感）；框闭合后 B 内容再淡入；笔头墨点 200ms 消散并条件卸载（残留即毁静止）',
    applicableTo: ['全场景', '数据图表'],
    narrationSync: '线延伸出画对齐承上启下句（"顺着这条线索…"）；横移段旁白过渡语；框闭合帧对齐新主题名词读出，内容淡入期接续展开',
    forbidden: ['线生长与镜头失速脱钩（观众跟丢线 = 跟丢转场）', '拐角倒圆角（软拐丢掉制图感）', '凭空起线（线必须是已有图形构件的自然延伸，无来由的线读作屏保）', '框未闭合内容先出（线的悬念白搭）', '全片超过 1 次（招牌转场，第二次出现魔法穿帮）', '横移快于 40px/f（笔头拖影跟丢）'],
    promptFragment: 'a finished progress line extends off the card, the camera travels alongside it, and mid-journey the line bends at sharp right angles to frame the next scene, no cut anywhere',
    gsapHint: 'tl.to(world, { x: -1920, duration: 2, ease: "power2.inOut" }, 1.1).fromTo(inkPath, { drawSVG: "28%" }, { drawSVG: "100%", duration: 2.6, ease: "power2.inOut" }, "<")（线与镜头绑同一条缓动曲线保证同速；Remotion：drawn = 1100 + camX 逐帧解析；笔头墨点随线端定位，框闭合后条件卸载）',
    builtIn: true,
  },
  // ── 叙事运镜 ──────────────────────────────────────────────
  {
    id: 'sc-timeline-travel',
    name: '时间轴旅行',
    nameEn: 'Timeline Travel',
    category: 'camera',
    intent: '历史/流程叙事的时间旅行：镜头沿水平刻度轴三段变速横移（缓起→冲刺→急刹），里程碑刻度依次掠过、每过一格对应卡片从刻度线上弹立，急停在末刻度并推近——速度本身讲"进程漫长/发展迅速"，急停推近讲"现在最重要"。科普用于演化史、技术里程碑、实验流程、地质年代。与 cam-pan（通用匀速平移运镜）分工：本预设是三段变速 + 逐格弹卡 + 急停推近的叙事型组合，变速曲线即叙事曲线。来源卡：timeline-travel。',
    energy: 'high',
    durationMs: { min: 3500, max: 5300, recommended: 4300 },
    easing: '分段变速：输入断点 [0,0.15,0.88,1] → 输出 [0,0.055,0.9,1]（缓起→冲刺→末 12% 急刹）；弹卡 back.out(1.4)；推近 power2.out',
    params: '世界层 translateX 分段变速横移约 2.9s；主刻度 3-5 个 + 次刻度小点若干（次刻度是速度感的参照物，删掉就感觉不到快）；相机到达刻度前 200ms 卡片起弹（底边为轴 scaleY 立起、明显过冲——到了才弹观众已经错过）；急停帧起 330ms scale 1→1.28 推近末刻度；接真静止 ≥1s（急停后余韵，时间预算前置留足）；中段冲刺快到卡片糊时可对快速段叠运动模糊',
    applicableTo: ['全场景', '数据图表'],
    narrationSync: '起步对齐"让我们回到最初/纵观整个历程"；冲刺段旁白留白或快速列举年代；急停推近帧对齐"今天/现在"或末项里程碑读出——推近即点题',
    forbidden: ['全程匀速（廉价 PPT 横滚，中段不够快就没有旅行感）', '相机到了刻度才弹卡（观众已经错过，必须提前约 200ms）', '删掉次刻度参照物（感觉不到速度）', '急停不推近（只是"停了"不是"到了"）', '急停后静止不足 1s（余韵不足，末刻度信息没读完）'],
    promptFragment: 'the camera races along a horizontal timeline, milestone cards springing upright just before it passes each tick, then brakes hard at the final mark and pushes in to hold',
    gsapHint: 'tl.to(world, { x: -3200, duration: 2.9, ease: CustomEase.create("travel", "0.3,0.02,0.85,0.95") })；各刻度 tl.from(card, { scaleY: 0, transformOrigin: "bottom", duration: 0.4, ease: "back.out(1.4)" }, arriveTime - 0.2)；急停后 gsap.to(stage, { scale: 1.28, duration: 0.33, ease: "power2.out" })（Remotion：interpolate(frame, [0,21,123,140], [0,176,2880,3200]) 式分段变速）',
    builtIn: true,
  },
]

/**
 * shotcraft 精选动效移植包（14 式，sc- 前缀）。
 * 2026-07-20 升格为一等内置成员（builtIn: true）：EXTENSION_ID_PREFIXES 已登记 sc- 前缀审计、
 * sfx-map 已逐条补映射（见文件头升格说明）；由 motion-seeds barrel 并入 BUILTIN_MOTION_PRESETS，
 * 本导出保留供包级守门测试与渲染管线按 id 直接引用；模块内完成 schema 校验后导出。
 */
export const SHOTCRAFT_MOTION_PRESETS: MotionPreset[] = SHOTCRAFT_MOTION_SEEDS.map((preset) =>
  MotionPresetSchema.parse(preset),
)
