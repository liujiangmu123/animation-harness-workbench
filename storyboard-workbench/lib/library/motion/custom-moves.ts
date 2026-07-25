import type { MotionPreset } from '@/lib/contracts'

// ── 用户自定义动效包（custom moves，cus- 前缀）────────────────────────────
// 本文件是 motion-extract skill（skills/motion-extract/SKILL.md）的**唯一代码写入目标**：
// 用户看到好动效（视频 / GIF / 竞品效果 / X 上的 demo）→ AI 逐帧观察提参数 →
// 写配方卡（docs/motion-cards/<id>.md）→ 人审通过 → 转成 MotionPreset 追加进本数组。
//
// ⚠️ 注册说明（同 PHYSICS_MOTION_PRESETS / SHOTCRAFT_MOTION_PRESETS 挂靠包惯例）：
// - **禁止**并入 BUILTIN_MOTION_PRESETS——cus- 前缀在 MotionCategorySchema 九类枚举
//   （contracts.ts，只读）中无对应类别，CATEGORY_ID_PREFIX 前缀审计与 sfx-map 前缀映射
//   均不识别 cus-，并入主表会击穿"全部内置预设均有音效映射规则"守门测试。
// - 以独立包导出（builtIn: false 跳过内置前缀审计），渲染管线可按 id 直接引用；
//   barrel（lib/library/motion-seeds.ts）已 re-export 本数组。
// - 本包不做模块顶层 parse（与 phy- 包同策略、区别于 sc- 包）：AI 频繁写入的模块顶层
//   parse 一旦挂掉会连坐炸穿整个 barrel；运行时合法性由 scripts/validate-motion.ts
//   （写入后必跑）与 tests/lib/custom-moves.test.ts（持续守门）负责。
//
// 格式要求（写入前逐条核对，全部由 scripts/validate-motion.ts 机器强制）：
// - id：cus- 前缀 + kebab-case 语义名（如 cus-card-flip-reveal），全库唯一
//   （与内置九类 + phy- + sc- 包对撞检查）；配方卡文件名与 id 同名。
// - category：挂靠九类枚举内最近语义（entrance / exit / emphasis / transition /
//   camera / choreography / ambient / data / text）。
// - durationMs：min ≤ recommended ≤ max（帧数按来源 fps 换算，本库 30fps 惯例 1f≈33ms）。
// - forbidden：≥2 条，从配方卡"已知坑"提炼，格式"错误做法（感官后果 / 数值边界）"。
// - promptFragment：纯英文 ≤50 词（供 AI 图像 / 视频生成器直接拼接）。
// - 弹性纪律：back 系数 ≤1.4；elastic 仅允许 elastic.out(1, 0.3)（震屏 / 落地衰减）；
//   bounce 全禁；匀速（none / linear）必须在 easing 注明豁免语义（机械 / 天体 / 扫掠）。
// - intent：标注"来源卡：docs/motion-cards/<id>.md"并写明与库内近亲预设的分工。
// - 写入后必跑：npx tsx scripts/validate-motion.ts（逐条 pass / fail 表格），
//   再跑 npx vitest run tests/lib/custom-moves.test.ts（barrel 聚合与全库对撞守门）。
//
// 示例条目（完整字段形状，首条入库时照此结构填写）：
// {
//   id: 'cus-card-flip-reveal',
//   name: '卡片翻面揭示',
//   nameEn: 'Card Flip Reveal',
//   category: 'emphasis',
//   intent: '"功能→成果"的语义翻面：卡片正反两面是一对因果，翻面动作本身就是"所以呢？"的回答。来源卡：docs/motion-cards/cus-card-flip-reveal.md；与 ent-mask-reveal（幕布擦开的揭示型入场）分工：本预设服务已在场元素的正反面因果揭示。',
//   energy: 'medium',
//   durationMs: { min: 700, max: 1100, recommended: 870 },
//   easing: 'power2.inOut（翻转主段冲到 192°）→ power1.out（12° 过冲回落锁定 180°）',
//   params: 'perspective 1200px + preserve-3d 双面各自 backface hidden；翻转 18f 冲 192° 再 8f 回落 180°；侧棱高光随角度 35°→145° 扫过、90° 最薄帧峰值 0.32 加深灰；多卡错峰 10f/卡、≤4 卡',
//   applicableTo: ['卡片', '数据图表'],
//   narrationSync: '翻停帧对齐结论数字的重读音节；末卡落定真静止 ≥1.3s 让旁白展开解读',
//   forbidden: ['无过冲直停 180°（生硬停表感）', '高光峰值错开 90° 最薄帧（读作贴图错误）', '一排超过 4 张卡同时翻（读作整墙翻面）'],
//   promptFragment: 'a card flips 180 degrees on its Y axis, a thin light band sweeping across at the thinnest moment, revealing a bold metric on the back',
//   gsapHint: 'tl.to(card, { rotationY: 192, duration: 0.6, ease: "power2.inOut" }).to(card, { rotationY: 180, duration: 0.27, ease: "power1.out" })',
//   audienceFeeling: '"翻过来看结果"——观众应读出正反面的因果关系，而不是"换了张图"。',
//   tuningNotes: '翻转 <14f 看不到侧棱最薄瞬间；>28f 读作慢慢转。12° 过冲是落定确认，砍掉立即生硬。',
//   knownPitfalls: ['正反两面必须语义成对（界面→它的成果）：翻出无关内容，翻面就只是花哨的换图'],
//   soundHint: '每卡翻停帧一声轻"啪"（80-120ms，-16dB）钉在停帧不给起翻帧；三连啪节奏感翻倍。',
//   holdRestMs: 1300,
//   builtIn: false,
// },

export const CUSTOM_MOTION_PRESETS: MotionPreset[] = [
  {
    id: 'cus-split-flap-title',
    name: '翻牌屏标题',
    nameEn: 'Split-Flap Title',
    category: 'text',
    intent:
      '机场翻牌屏式标题宣告：每字符一个深底机械翻格，翻过 2 个乱码后咔哒停在目标字，左→右级联成波——标题是被"播报"出来的，翻找自带悬念、逐格落定自带节奏，配倒计时/指标揭晓/章节宣告等需要机械宣告腔的一拍。来源卡：docs/motion-cards/cus-split-flap-title.md；与 txt-typewriter-beat（打字机"人写出来"的叙述感）分工：本预设是车站大屏"机器播报"的宣告感；与 sc-digit-roll（数位滚轮"算出来"的王牌数字）分工：本预设服务文字标题的字符翻找，不做逐位滚动语义。',
    energy: 'medium',
    durationMs: { min: 1100, max: 2500, recommended: 1930 },
    easing: 'power2.in（单叶掉落重力加速，5f 两段式）→ power1.out（新叶拍下回亮）→ 停定 power2.out 下沉回弹咔哒',
    params:
      '每字符深底翻牌格（上下两半 overflow hidden + 中缝铰链线 4px）；字符序列固定 2 乱码→1 乱码→目标字（首态乱码）；单次翻牌 5f（域 4-7f）：前半旧字上半叶 rotateX 0→-90 掉落 + brightness 1→0.55，后半新字下半叶 90→0 拍下回亮；每格翻 3 次（域 2-4）；字符间 stagger 4f 左→右级联；停定咔哒 translateY 0→6→-1.5→0px；开头 ≥20f 乱码静止建立、结尾 ≥15f 停定静止；乱码用 seed 正弦哈希禁 Math.random；格 118×156px、perspective 420、深底 #262624 浅字 #f4f4f2 等宽粗体',
    applicableTo: ['标题'],
    narrationSync: '级联起翻比标题读出提前 150-300ms（翻找是铺垫）；末字符停定咔哒帧对齐句尾重读音节（整排锁定=宣告完成）；锁定后 ≥500ms 静止让旁白接续',
    forbidden: [
      '只翻 rotateX 不做明暗差（叶片立体感消失，读作平面贴图错误——明暗比旋转本身更被肉眼读到）',
      '停定咔哒下沉小于 6px（4px 无感判例：只剩滑动，没有"咔哒"的画面体）',
      '不给 ≥20f 乱码静止建立段直接开翻（观众没认出翻牌屏，读作故障闪烁）',
      '一支片使用超过 1 次（机械宣告腔太抢，重复即贬值；与打字机/压印同片时留给最重的标题）',
      '乱码用 Math.random（逐帧渲染乱码乱跳且不可复现，必须 seed 正弦哈希）',
    ],
    promptFragment:
      'a dark split-flap departure board, each character cell flipping through scrambled glyphs, top half falling with gravity while the new bottom half slaps down, cascading left to right in a wave, every cell clacking to a stop with a tiny settle',
    gsapHint:
      '每格每次翻牌：tl.to(topLeaf, { rotationX: -90, filter: "brightness(0.55)", duration: 0.083, ease: "power2.in" }).fromTo(bottomLeaf, { rotationX: 90 }, { rotationX: 0, filter: "brightness(1)", duration: 0.083, ease: "power1.out" })，每格重复 3 次换字；停定咔哒 tl.to(cell, { y: 6, duration: 0.1, ease: "power1.in" }).to(cell, { y: -1.5, duration: 0.07 }).to(cell, { y: 0, duration: 0.06, ease: "power2.out" })；字符间 stagger 0.133s（Remotion：flipAt(f - i*4) 纯帧函数逐格驱动，乱码 seed = sin(i*127.3)*43758 取小数）',
    tuningNotes:
      '单次翻牌 5f 的 power2.in 重力感是命门（匀速立即读作电子屏假翻，此头不得降档；>7f 读作慢动作故障）；stagger 4f 是波浪甜点（≤2f 整排齐翻无波、≥8f 尾字等太久）；咔哒下沉 6px 是可感下限（4px 无感），肉眼不可感时加大幅度别调曲线；掉落叶 brightness 变暗到 0.55（浅于 0.7 读不出转轴）；perspective >800 叶片透视变形夸张。',
    knownPitfalls: [
      '明暗差省略：只做 rotateX 不做 brightness，叶片立体感消失读作平面贴图错误（明暗比旋转更被肉眼读到）',
      '停定下沉 4px 无感判例：可感下限 6px，不可感时加幅度不调曲线',
      '直接开翻无建立段：观众没认出"翻牌屏"读作故障闪烁（建立 ≥20f）',
      '参考实现在灰阶占位素材上调校：参数是起点非定稿，首次实战须以真实素材回验',
    ],
    soundHint:
      '每格停定咔哒帧钉短促机械拍打（tick 族：typewriter/camera-click 音色起步；只许滞后 0~+20ms 不许提前）；防机枪感：双样本交替 + 逐次 -2dB；字符 >8 格时只给首格、波峰中点与末格三声重音，其余静默；同类元素同音、拟音与动作等长。',
    audienceFeeling: '"车站大屏正在播报"——机械宣告的仪式感与复古质感，而不是花哨的文字特效。',
    holdRestMs: 500,
    builtIn: false,
  },
]
