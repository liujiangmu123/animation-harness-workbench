import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 情绪色彩风格包（8 个，id 前缀 mood-）。
 * 以情绪为第一组织原则：每个风格是「一种情绪的完整视觉方案」，直接回应「颜色对感觉的影响」。
 * 心理学依据（各 design 的风格定位章逐条标注来源）：
 * - Wilms & Oberfeld（2018, Psychological Research）：唤醒度随饱和度与明度上升，色相蓝→绿→红唤醒递增，皮电反应同步验证
 * - Jonauskaite & Mohr（2024, Psychonomic Bulletin & Review 128 年系统综述）：黄/橙↔正性高唤醒、蓝/绿/白↔正性低唤醒、黑↔负性高唤醒、灰↔负性低唤醒
 * - Suk & Irtel 数据的结构方程模型（IJAE）：valence 主要由明度与色度解释，arousal 主要由色度解释
 * - Keltner & Haidt（2003, Cognition and Emotion）：敬畏 = 感知宏大 + 认知顺应；Shiota et al.（2007）：星空/巨物是稳定诱发物
 * - 皮克斯色彩脚本：《飞屋环游记》饱和度承载情绪弧线（Lou Romano 色彩脚本，/Film 2009）；《头脑特工队》Joy=金黄+最强辉光（Computer Graphics World 2015）
 * - 品牌色研究：蓝→信任 74%/胜任 68%（JMSR 2025, n=285）；Labrecque & Milne（2012, JAMS）：色彩-人格一致性比色彩本身更能预测信赖
 * - 惊悚/警示惯例：冷调去饱和+低调布光增强悬疑恐惧（IJFMR 2024 恐怖片调色实证）；黄黑=ISO 3864/RAL 1003 工业安全色与自然界警戒色
 * 本文件只导出种子，不自行注册——BUILTIN_STYLES 的接入由主线完成。
 */
export const EMOTION_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'mood-wonder-awe',
    name: '敬畏之蓝',
    nameEn: 'Awe Blue',
    category: '情绪色彩',
    description: '为「敬畏」设计的完整视觉方案：近黑深空蓝里唯一一点暖光，微小观察者面对只露出局部的巨物。人小天大，庄严而不冰冷。',
    suitableFor: '天文宇宙、地质深时、演化尺度、数学之美等需要「感知宏大」的题材',
    palette: {
      bg: '#0B1026',
      primary: '#E9EEFF',
      secondary: '#223055',
      accent: ['#FFAE5C'],
    },
    fonts: { display: '思源黑体 Light / Space Grotesk', body: '思源黑体 / Noto Sans SC' },
    mood: ['敬畏', '宏大', '沉静', '自我消隐'],
    forbidden: [
      '双光源同屏（暖光唯一，多一点敬畏就少一分）',
      '满屏星星与热闹配色（宏大需要空旷）',
      '纯黑背景与写实照片质感',
      '快切与弹跳等高唤醒动效气质',
      '把观察者画大（人小才见天大）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '屏息的缓：power2.out 极缓入场，sine.inOut 长周期漂移，零弹性零过冲',
      entranceStyle: '缓慢浮现与淡入，巨物先于观察者入画；暖光最后亮起收束视线',
      transitionStyle: '缓推缓拉镜头与失焦叠化；跨尺度用极缓的缩放穿越',
      notes: '情绪-运动一致性：敬畏=低唤醒高庄重，一切动作 ≥1.2s、过冲为 0，镜头只做缓推缓拉；唯一的「活」是暖光 5-8s 周期的光晕呼吸；禁快切与弹跳',
    },
    mediumClaim: 'flat vector-painterly cosmic scene with a single warm light source in vast darkness',
    lighting: {
      model: '单点暖光模型：暖橙光点是画面唯一光源，其余一切被它微弱照亮',
      shadow: '无投影，深度靠同色相明度分层；暗部染蓝黑 #070C1C，禁纯黑',
      gradeName: 'awe-cold-field-warm-point',
    },
    promptKit: {
      styleSuffix:
        'vast deep-space scene in near-black indigo #0B1026, one tiny observer silhouette dwarfed by an immense celestial structure, single warm amber light #FFAE5C as the only glow, starlight white #E9EEFF details, layered cold blue depth #223055, extreme scale contrast, generous dark negative space, slow cinematic grandeur, flat vector-painterly hybrid, soft radial gradients only, no photorealism',
      negativePrompt:
        'no photorealism, no lens flare, no multiple light sources, no busy star clutter, no purple-blue AI gradient palette, no bright daylight, no pure black background, no text, no watermark',
      paletteLine:
        'Palette: deep-space indigo #0B1026, starlight white #E9EEFF, cold depth blue #223055, warm amber light #FFAE5C',
      bannedWords: ['photorealistic', 'lens flare', 'busy', 'daylight', 'colorful'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0B1026',
        '--primary': '#E9EEFF',
        '--secondary': '#223055',
        '--accent': '#FFAE5C',
      },
      grainOverlayOpacity: 0.03,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '安静而巨大，像屏住呼吸仰望一件比自己大一万倍的东西',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'vast scale contrast, hushed dark grandeur, single warm focal glow',
    },
    temperature: {
      axis: 'cool',
      register: 'cosmic-hush',
      kelvinHint: '',
      promptWords: 'cold indigo depths with one warm amber counterpoint',
    },
    feelLexicon: [
      { feel: '人小天大', channel: 'composition', promptPhrase: 'tiny observer silhouette below an immense partially-visible structure', avoidWords: ['full view', 'crowded'] },
      { feel: '屏息宁静', channel: 'color', promptPhrase: 'near-black indigo field with vast empty darkness', avoidWords: ['busy', 'colorful'] },
      { feel: '一点温度', channel: 'light', promptPhrase: 'single warm amber glow #FFAE5C breathing slowly', avoidWords: ['multiple lights', 'lens flare'] },
    ],
    negativeDiscipline: [
      { avoid: 'multiple light sources', insteadSay: 'one warm amber glow as the only light', severity: 'hard' },
      { avoid: 'busy starfield', insteadSay: 'sparse star clusters with vast dark voids', severity: 'hard' },
      { avoid: 'lens flare', insteadSay: 'soft radial glow layered in the same hue', severity: 'soft' },
    ],
    consistencyRecipe:
      '每图重申不变项：near-black indigo #0B1026 底、单点暖光 #FFAE5C 唯一光源、观察者剪影 ≤5% 画高、留白 ≥55%。同尺度章节同批生成；迭代声明 keep the single warm glow and scale contrast, change only the subject。',
    design: `# 视觉规范：敬畏之蓝

## 风格定位

**情绪心理学依据**：敬畏（awe）由「感知宏大 + 认知顺应」两个核心评估触发——对象大到超出习惯参照系，迫使心智重组；星空与巨物是最稳定的诱发物（来源：Keltner & Haidt, 2003, Cognition and Emotion；Shiota et al., 2007）。同时蓝色系稳定对应「正性低唤醒」情绪，低明度暗场进一步压低唤醒、抬高庄重（来源：Jonauskaite & Mohr, 2024, Psychonomic Bulletin and Review 系统综述）。

视觉方案：把「人小天大」直接写进画面。近黑的深空蓝铺满六成以上面积，唯一一点暖橙光既是焦点也是尺度参照——观察者永远渺小，巨物永远只露出局部（局部比全貌更宏大）。低唤醒的冷底加一点暖光的温度，让敬畏庄严而不冰冷。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #0B1026 | 深空蓝黑，禁纯黑 | 约 65% |
| 主色 | #E9EEFF | 星光白：主体亮面、文字 | 约 20% |
| 结构色 | #223055 | 远景巨物、层叠深度 | 约 15% |
| 强调 | #FFAE5C | 单点暖光：唯一光源与焦点 | ≤8%，一屏一处 |

- 色板调研依据：深蓝暗场=低唤醒庄重（Jonauskaite & Mohr, 2024）；单点暖光对应敬畏诱发场景「黑暗天幕中的光」（Keltner & Haidt 敬畏研究的星空原型）。
- 单点暖光纪律：暖橙一屏只出现一处，它是光源、是主角、是尺度锚。
- 深度靠同色相明度分层（#0B1026 → #223055 → 更亮），禁跨色相渐变。

## 字体

- 标题：思源黑体 Light（回退 Space Grotesk），细字重是「面对宏大时的轻声」
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：72 / 44 / 28 / 18px；关键数字可超大号独占一屏（尺度即内容）

## 构图与版式

- 大尺度对比构图：观察者剪影 ≤ 画面高度 5%，巨物占 ≥60% 且只露局部
- 焦点唯一：暖光点落在三分线交点，四周留大片深空
- 留白（深空）≥55%；一屏视觉分组 ≤2
- 地平线压到下 1/5，或干脆无地平线（悬浮于空间）

## 图形与材质语言

- 扁平矢量为骨、柔和径向渐变为肉：巨物边缘带微弱大气光
- 细颗粒 3% 消色带；暗部染蓝黑 #070C1C，禁纯黑
- 巨物表面细节用同色相刻线暗示，不用写实纹理
- 观察者永远是简洁剪影：不给表情细节，让观众代入

## 情绪-运动一致性

- 敬畏=低唤醒高庄重：一切动作 ≥1.2s，过冲为 0
- 镜头只做缓推缓拉（模拟屏息接近），禁快切、禁弹跳
- 唯一允许的「活」：暖光 5-8s 周期的光晕呼吸

## 图像生成提示词修饰段

vast deep-space scene in near-black indigo #0B1026, one tiny observer silhouette dwarfed by an immense celestial structure, single warm amber light #FFAE5C as the only glow, starlight white #E9EEFF details, layered cold blue depth #223055, extreme scale contrast, generous dark negative space, slow cinematic grandeur, flat vector-painterly hybrid, soft radial gradients only, no photorealism

## 字幕安全区

- 底部 12% 高度为字幕安全区：主体、暖光焦点与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止双光源同屏（暖光唯一）
- 禁止满屏星星与热闹配色（宏大需要空旷）
- 禁止纯黑背景与写实照片质感
- 禁止快切、弹跳等高唤醒动效气质进入画面设计
- 禁止把观察者画大（人小才见天大）
`,
    builtIn: true,
  },
  {
    id: 'mood-curiosity-spark',
    name: '好奇火花',
    nameEn: 'Curiosity Spark',
    category: '情绪色彩',
    description: '为「好奇」设计的完整视觉方案：暗幕上一束明亮姜黄的探照灯，主体永远半在光里半在暗里。光去哪里，问题就在哪里。',
    suitableFor: '悬念开题、未解之谜、科学史侦探叙事、任何需要「先设问后揭晓」的结构',
    palette: {
      bg: '#241D12',
      primary: '#F7EFDC',
      secondary: '#59492E',
      accent: ['#FFA51F'],
    },
    fonts: { display: '思源黑体 Bold / Space Grotesk', body: '思源黑体 / Noto Sans SC' },
    mood: ['好奇', '悬念', '兴奋', '探寻'],
    forbidden: [
      '全屏均匀照明（黑暗是本风格的一半词汇）',
      '光锥硬边（审讯感破坏好奇的友好）',
      '姜黄之外的第二强调色',
      '霓虹发光与彩虹渐变',
      '把关键信息放进纯黑区（可暗不可无）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '探照灯的节奏：power3.inOut 扫动，停顿-加速-停顿的搜寻感，小幅犹疑后落定',
      entranceStyle: '光锥扫入揭示：元素在光到达的瞬间浮现，与光同步',
      transitionStyle: '光圈式遮罩揭示（iris）与光锥扫场换景；设问处光缩小、揭晓处光展开',
      notes: '情绪-运动一致性：好奇=中唤醒的搜寻，动作带「发现前的迟疑」（短暂减速再落定）；揭示永远与光同步；禁一次性全亮——没有悬念就没有好奇',
    },
    mediumClaim: 'flat theatrical illustration lit by a single soft-edged searchlight cone',
    lighting: {
      model: '单束探照灯模型：光源在画外侧上方，姜黄光锥是画面唯一强照明',
      shadow: '光锥之外一切沉入暖暗部；光内饱和、光外去饱和约 60%',
      gradeName: 'searchlight-suspense',
    },
    promptKit: {
      styleSuffix:
        'dark warm stage #241D12 with a single bright ginger spotlight cone #FFA51F sweeping across, half-revealed objects emerging from shadow at the beam edge, warm paper-white #F7EFDC highlights, umber understructure #59492E, strong light-dark suspense contrast, theatrical searchlight storytelling, flat illustration with soft-edged light cone, subtle dust motes inside the beam, no photorealism, no full illumination',
      negativePrompt:
        'no full illumination, no flat even lighting, no photorealism, no neon glow, no rainbow colors, no cluttered background, no hard-edged spotlight border, no text, no watermark',
      paletteLine:
        'Palette: dark stage umber #241D12, warm paper white #F7EFDC, deep umber #59492E, ginger spotlight #FFA51F',
      bannedWords: ['fully lit', 'flat lighting', 'neon', 'photorealistic', 'rainbow'],
    },
    rendering: {
      cssVars: {
        '--bg': '#241D12',
        '--primary': '#F7EFDC',
        '--secondary': '#59492E',
        '--accent': '#FFA51F',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0.25,
    },
    firstImpression: {
      oneLiner: '一束光在黑暗里找答案，像刚掀开幕布的第一秒',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'theatrical spotlight suspense, half-revealed shapes, warm ginger glow',
    },
    temperature: {
      axis: 'warm',
      register: 'stage-lamp-warm',
      kelvinHint: '3200K tungsten spotlight',
      promptWords: 'dark warm stage pierced by a bright ginger beam',
    },
    feelLexicon: [
      { feel: '悬念开题', channel: 'light', promptPhrase: 'a ginger spotlight cone revealing only part of the subject', avoidWords: ['fully lit', 'even lighting'] },
      { feel: '追光而行', channel: 'composition', promptPhrase: 'clues scattered along the soft beam edge leading the eye', avoidWords: ['centered symmetry'] },
      { feel: '火花一闪', channel: 'color', promptPhrase: 'small ginger spark glyphs #FFA51F at the discovery point', avoidWords: ['neon glow'] },
    ],
    negativeDiscipline: [
      { avoid: 'full illumination', insteadSay: 'a single spotlight cone surrounded by warm darkness', severity: 'hard' },
      { avoid: 'hard-edged spotlight', insteadSay: 'soft feathered beam edge', severity: 'hard' },
      { avoid: 'neon glow', insteadSay: 'warm tungsten-like ginger stage light', severity: 'soft' },
    ],
    consistencyRecipe:
      '每图重申不变项：暗幕底 #241D12、姜黄光锥唯一强调、柔和羽化光边、主体半揭示。同悬念段落同批生成；迭代声明 keep spotlight discipline and beam softness, change only what the light reveals。',
    design: `# 视觉规范：好奇火花

## 风格定位

**情绪心理学依据**：黄/橙色相稳定对应「正性高唤醒」情绪（兴趣、兴奋、愉悦），且明度与饱和度的提升会直接抬高唤醒度（来源：Jonauskaite & Mohr, 2024 系统综述；Wilms & Oberfeld, 2018, Psychological Research）。本风格再叠加高对比阴影的「信息缺口」策略——未被照亮的空间会让观众主动投射与补全，这是惊悚类型片高对比暗部惯例的正向运用（来源：IJFMR, 2024 恐怖片色彩分级实证的阴影分析）。

视觉方案：暗暖的舞台幕布上，一束姜黄探照灯是画面的叙事者。光锥内=已知（明亮、细节丰富），光锥边缘=正在揭晓，黑暗=悬念。开题、设问、反转，都用「光去哪里」来讲。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #241D12 | 暗幕褐黑（暖暗部） | 约 55% |
| 主色 | #F7EFDC | 暖纸白：光内主体与文字 | 约 20% |
| 结构色 | #59492E | 暗金褐：光锥边缘过渡、暗部结构 | 约 15% |
| 强调 | #FFA51F | 姜黄探照灯：光锥、火花、重点 | ≤15% |

- 色板调研依据：明亮黄橙=正性高唤醒（Jonauskaite & Mohr, 2024）；暗底强光的对比策略提升唤醒与注意（Wilms & Oberfeld, 2018 饱和/明度-唤醒实证）。
- 姜黄即「好奇」本体：光锥、火花、下划重点共用同一色，不设第二强调。
- 光锥边缘必须柔和（羽化约画面宽 5-8%），硬边会变成审讯灯。

## 字体

- 标题：思源黑体 Bold（回退 Space Grotesk）
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：68 / 42 / 28 / 18px；设问句可放大做画面主角

## 构图与版式

- 光锥构图：光源在画外上方或侧上方，光锥对角切入画面
- 半揭示纪律：主体约 60% 在光内、40% 在暗中
- 线索与问号散在光锥边缘，诱导视线跟着光走
- 一屏一个问题；暗部留足呼吸，禁填满

## 图形与材质语言

- 扁平插画 + 单层柔边光锥（径向渐变一层，同色相）
- 光内饱和、光外去饱和约 60%，亮暗两个世界共用一套形
- 尘埃微粒只出现在光柱内（3-4% 透明度），暗部干净
- 火花元素（小星形/十字闪）一屏 ≤3 处，只标发现时刻

## 情绪-运动一致性

- 好奇=中唤醒的搜寻：探照灯扫动是主运动，停顿-加速-停顿
- 元素在光到达的瞬间浮现（揭示与光同步）
- 禁一次性全亮：没有悬念就没有好奇

## 图像生成提示词修饰段

dark warm stage #241D12 with a single bright ginger spotlight cone #FFA51F sweeping across, half-revealed objects emerging from shadow at the beam edge, warm paper-white #F7EFDC highlights, umber understructure #59492E, strong light-dark suspense contrast, theatrical searchlight storytelling, flat illustration with soft-edged light cone, subtle dust motes inside the beam, no photorealism, no full illumination

## 字幕安全区

- 底部 12% 高度为字幕安全区：光锥落点与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止全屏均匀照明（黑暗是词汇的一半）
- 禁止光锥硬边（好奇是友好的，不是审讯）
- 禁止姜黄之外的第二强调色
- 禁止霓虹发光与彩虹渐变
- 禁止把关键信息放进纯黑区（可暗不可无）
`,
    builtIn: true,
  },
  {
    id: 'mood-trust-clinical',
    name: '信任临床',
    nameEn: 'Clinical Trust',
    category: '情绪色彩',
    description: '为「信任」设计的完整视觉方案：医疗级蓝白、精确网格、仪器般的标注。信任感来自秩序、克制与从头到尾的一致。',
    suitableFor: '健康医学、公共卫生、循证科普、金融与数据安全等需要权威感的题材',
    palette: {
      bg: '#F4F9FC',
      primary: '#0F3D5C',
      secondary: '#C4D9E6',
      accent: ['#005EB8', '#31A88F'],
    },
    fonts: { display: '思源黑体 Medium / IBM Plex Sans', body: '思源黑体 / Noto Sans SC' },
    mood: ['信任', '冷静', '专业', '确定性'],
    forbidden: [
      '戏剧化光影与暖调滤镜（临床光是均匀的）',
      '装饰性动画与花哨图标',
      '蓝青之外的第三色（红只留给风险数据本身）',
      '手绘抖动与噪点做旧',
      '密集排版（拥挤=焦虑=不可信）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '仪器的稳定：power2.out 均匀入场，零过冲零弹跳，节奏如读数落定',
      entranceStyle: '淡入与网格对齐滑入，数据逐项浮现，每项落位即静止',
      transitionStyle: '干净的横向整体推移；章节间用白场极短过渡，禁花式转场',
      notes: '情绪-运动一致性：信任=低唤醒确定性，零过冲、零弹跳，所有元素落位即静止；数据变化用匀速计数（机械语义豁免）；禁装饰性动画',
    },
    mediumClaim: 'clean clinical flat vector infographic on a white-blue gridded field',
    lighting: {
      model: '均匀无影的临床白光，全画面亮度一致',
      shadow: '无投影或 2px 极浅投影；层级靠色阶与线宽，不靠光影',
      gradeName: 'clinical-neutral',
    },
    promptKit: {
      styleSuffix:
        'clinical medical infographic style, clean white-blue field #F4F9FC, precise fine grid and measured annotations, deep clinical blue ink #0F3D5C line work, trusted institutional blue #005EB8 focal elements, soft light-blue panels #C4D9E6, restrained teal #31A88F positive indicators, generous white space, orderly symmetric layout, flat 2D vector precision, calm evidence-based mood, no photorealism, no decorative flourishes',
      negativePrompt:
        'no photorealism, no decorative flourishes, no warm dramatic lighting, no hand-drawn wobble, no grunge texture, no dark backgrounds, no rainbow colors, no text, no watermark',
      paletteLine:
        'Palette: clinical white-blue #F4F9FC, deep clinical ink #0F3D5C, pale panel blue #C4D9E6, institutional blue #005EB8, clinical teal #31A88F',
      bannedWords: ['dramatic', 'grunge', 'photorealistic', 'ornate', 'moody'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4F9FC',
        '--primary': '#0F3D5C',
        '--secondary': '#C4D9E6',
        '--accent': '#005EB8',
        '--accent-2': '#31A88F',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '干净而确定，像一份被仔细核对过的体检报告',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'clinical order, precise grid alignment, calm blue authority',
    },
    temperature: {
      axis: 'cool',
      register: 'clinical-cool',
      kelvinHint: '5600K neutral daylight',
      promptWords: 'clean blue-white clinical field with even shadowless light',
    },
    feelLexicon: [
      { feel: '秩序可信', channel: 'composition', promptPhrase: 'strict grid alignment with measured annotation marks', avoidWords: ['hand-drawn', 'tilted'] },
      { feel: '专业冷静', channel: 'color', promptPhrase: 'institutional blue #005EB8 on a clean white-blue field', avoidWords: ['dramatic', 'moody'] },
      { feel: '健康正向', channel: 'color', promptPhrase: 'restrained teal #31A88F on positive indicators only', avoidWords: ['red', 'alarm'] },
    ],
    negativeDiscipline: [
      { avoid: 'dramatic moody lighting', insteadSay: 'even shadowless clinical daylight across the frame', severity: 'hard' },
      { avoid: 'hand-drawn wobble', insteadSay: 'precise grid-aligned vector lines', severity: 'hard' },
      { avoid: 'decorative flourishes', insteadSay: 'plain functional shapes with generous white space', severity: 'soft' },
    ],
    consistencyRecipe:
      '每图重申不变项：临床白蓝底 #F4F9FC、机构蓝 #005EB8 焦点唯一、网格严格对齐、零装饰。同报告章节同批生成；迭代声明 keep grid, palette and flat lighting identical, change only the data subject。',
    design: `# 视觉规范：信任临床

## 风格定位

**情绪心理学依据**：问卷实证中蓝色最稳定触发「信任」（74% 受访者）与「胜任」（68%）联想，且信任类色彩显著正向预测感知质量与推荐意愿（来源：Journal of Marketing and Social Research, 2025, n=285 调查）；Labrecque & Milne（2012, JAMS）进一步表明「色彩与品牌人格的一致性」比色彩本身更能预测信赖——因此本风格把一致性制度化：全片只有一套蓝，网格从头精确到尾。蓝色同时对应「正性低唤醒」情绪，适配医疗语境的安心感（Jonauskaite & Mohr, 2024 系统综述）。

视觉方案：医疗级蓝白。冷静的白蓝底、精确的细网格、仪器般的标注。信任感来自三件事：秩序（网格）、克制（低装饰）、一致（同一套蓝贯穿全片，机构蓝取自医疗系统实际使用的标准蓝 #005EB8）。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F4F9FC | 临床白，向蓝微染 | 约 55% |
| 主色 | #0F3D5C | 深医蓝墨：文字、主线条 | 约 20% |
| 结构色 | #C4D9E6 | 浅蓝面板、网格 | 约 15% |
| 强调-蓝 | #005EB8 | 机构信任蓝：焦点数据、关键结论 | ≤10% |
| 强调-青 | #31A88F | 临床青绿：正向指标、健康态 | ≤5% |

- 色板调研依据：蓝→信任 74%/胜任 68%（JMSR 2025）；#005EB8 为英国国家医疗体系标准蓝，属真实医疗机构在用色；一致性纪律出自 Labrecque & Milne（2012）。
- 红色只允许出现在「风险数据本身」，且一屏至多一处小面积。

## 字体

- 标题：思源黑体 Medium（回退 IBM Plex Sans）
- 正文：思源黑体（回退 Noto Sans SC）；读数与指标一律等宽数字
- 字号阶梯：60 / 38 / 26 / 17px；行距放宽 1.6 倍保持可读

## 构图与版式

- 对称或近对称版式：秩序感是第一信任信号
- 8px 网格严格对齐，无倾斜元素（与手绘风相反的世界）
- 图表极简：细线 + 清晰刻度 + 单位标注，禁三维图表
- 留白 ≥40%；一屏一个论点，论据 ≤3 条

## 图形与材质语言

- 1.5px 细线图标，圆角统一 4px（小而克制）
- 面板浅蓝底、直角或小圆角、无投影或 2px 极浅投影
- 无颗粒无纸纹：干净=可信
- 医学元素用示意图语言（切面、标注线），禁写实器官照片

## 情绪-运动一致性

- 信任=低唤醒确定性：零过冲、零弹跳，元素落位即静止
- 数据变化用匀速计数（机械语义豁免），节奏如仪器读数
- 转场只做干净横移与淡入淡出，禁装饰性动画

## 图像生成提示词修饰段

clinical medical infographic style, clean white-blue field #F4F9FC, precise fine grid and measured annotations, deep clinical blue ink #0F3D5C line work, trusted institutional blue #005EB8 focal elements, soft light-blue panels #C4D9E6, restrained teal #31A88F positive indicators, generous white space, orderly symmetric layout, flat 2D vector precision, calm evidence-based mood, no photorealism, no decorative flourishes

## 字幕安全区

- 底部 12% 高度为字幕安全区：图表、标注与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止戏剧化光影与暖调滤镜（临床光均匀）
- 禁止装饰性动画与花哨图标
- 禁止蓝青之外的第三色（红仅限风险数据本身）
- 禁止手绘抖动与噪点做旧
- 禁止密集排版（拥挤=焦虑=不可信）
`,
    builtIn: true,
  },
  {
    id: 'mood-alert-hazard',
    name: '警示危险',
    nameEn: 'Hazard Alert',
    category: '情绪色彩',
    description: '为「警觉」设计的完整视觉方案：沥青黑底、信号黄斜纹、模板喷涂图形符号，红色只留给唯一的危险点。像安全标识一样三秒可读。',
    suitableFor: '安全科普、风险机制、灾害预防、法规警示等需要高唤醒注意的题材',
    palette: {
      bg: '#17150F',
      primary: '#F5F1E4',
      secondary: '#3B3627',
      accent: ['#F9A800', '#E03C31'],
    },
    fonts: { display: '思源黑体 Heavy / Archivo Black', body: '思源黑体 / Noto Sans SC' },
    mood: ['警觉', '紧迫', '高对比', '指令感'],
    forbidden: [
      '渐变与柔和圆角（信号必须锐利）',
      '低对比灰调（警示失效即失败）',
      '红色多点使用（唯一危险点纪律）',
      '血腥恐吓画面（警示是保护不是惊吓）',
      '装饰性元素稀释信号密度',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '警报的果断：expo.out 急进急停，动作快而准，无弹性无犹豫',
      entranceStyle: '方向滑入急停，警示条纹先行入画框定危险区',
      transitionStyle: '硬切为主；重音处允许一次黄黑闪切，节拍对齐警报',
      notes: '情绪-运动一致性：警示=高唤醒指令，动作 0.2-0.4s 快而准、落位即停；闪烁按警报节拍且 ≤2 次/镜头；禁弹性与装饰性缓动——命令不撒娇',
    },
    mediumClaim: 'flat industrial signage graphics with stencil pictograms and caution stripes',
    lighting: {
      model: '标识牌式平光：无光影叙事，最大化图底对比',
      shadow: '无投影；层级全靠黄黑白三档对比',
      gradeName: 'hazard-high-contrast',
    },
    promptKit: {
      styleSuffix:
        'industrial hazard warning aesthetic, asphalt black field #17150F, bold safety yellow #F9A800 diagonal caution stripes and frames, high-contrast white #F5F1E4 stencil pictograms, sparse signal red #E03C31 reserved for the single danger point, thick geometric shapes with hard edges, strong figure-ground separation, flat 2D signage style, urgent disciplined composition, no photorealism, no gradients, no decorative texture',
      negativePrompt:
        'no gradients, no photorealism, no decorative texture, no rounded soft shapes, no muted low-contrast palette, no multiple red elements, no gore, no text, no watermark',
      paletteLine:
        'Palette: asphalt black #17150F, warning white #F5F1E4, dark olive #3B3627, signal yellow #F9A800, signal red #E03C31',
      bannedWords: ['gradient', 'pastel', 'soft', 'photorealistic', 'decorative'],
    },
    rendering: {
      cssVars: {
        '--bg': '#17150F',
        '--primary': '#F5F1E4',
        '--secondary': '#3B3627',
        '--accent': '#F9A800',
        '--accent-2': '#E03C31',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '响亮而不容置疑，像车间墙上那块黄黑警示牌',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'high-contrast hazard signage, bold stencil shapes, urgent clarity',
    },
    temperature: {
      axis: 'mixed',
      register: 'industrial-alarm',
      kelvinHint: '',
      promptWords: 'hot signal yellow against cold asphalt black',
    },
    feelLexicon: [
      { feel: '立即注意', channel: 'color', promptPhrase: 'bold safety yellow #F9A800 stripes framing the hazard zone', avoidWords: ['pastel', 'muted'] },
      { feel: '唯一危险点', channel: 'color', promptPhrase: 'one small signal red #E03C31 element at the danger point', avoidWords: ['multiple red', 'blood'] },
      { feel: '瞬间可读', channel: 'composition', promptPhrase: 'oversized stencil pictogram centered like a road sign', avoidWords: ['decorative', 'ornate'] },
    ],
    negativeDiscipline: [
      { avoid: 'gradient', insteadSay: 'pure flat signal colors with hard boundaries', severity: 'hard' },
      { avoid: 'soft rounded shapes', insteadSay: 'thick hard-edged geometric blocks', severity: 'hard' },
      { avoid: 'gore', insteadSay: 'abstract pictogram standing for the hazard', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：沥青黑底 #17150F、信号黄 #F9A800 斜纹语法、红点唯一、图形符号 ≥30% 画面。同警示系列同批生成；迭代声明 keep stripe framing and stencil weight, change only the pictogram。',
    design: `# 视觉规范：警示危险

## 风格定位

**情绪心理学依据**：黑色稳定对应「负性高唤醒」情绪，黄色对应「正性高唤醒」且可见性最高——黄黑并置同时给出「注意」与「危险」两个信号（来源：Jonauskaite & Mohr, 2024 系统综述）；高饱和高明度显著提升唤醒度与皮电反应（来源：Wilms & Oberfeld, 2018, Psychological Research）。黄黑斜纹同时是 ISO 3864 安全标识与 RAL 1003 信号黄的工业惯例，也是蜂类警戒色（aposematism）的自然语法——人类对它的警觉近乎本能。

视觉方案：工业警示语言的科普化。沥青黑底、信号黄斜纹与边框、模板喷涂式白色图形符号，红色只留给「唯一的危险点」。高对比、大图形、瞬间可读——像安全标识一样，三秒内必须看懂。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #17150F | 沥青黑 | 约 50% |
| 主色 | #F5F1E4 | 警示白：图形符号、文字 | 约 20% |
| 结构色 | #3B3627 | 暗橄榄：次级结构、暗部 | 约 10% |
| 强调-黄 | #F9A800 | 信号黄（RAL 1003 工业标准色）：斜纹、边框、焦点 | ≤20% |
| 强调-红 | #E03C31 | 信号红：唯一危险点 | ≤5% |

- 色板调研依据：黑↔负性高唤醒、黄↔高唤醒高可见（Jonauskaite & Mohr, 2024）；#F9A800 取自 RAL 1003 信号黄工业安全色标准；高饱和高明度提升唤醒有皮电证据（Wilms & Oberfeld, 2018）。
- 红色一屏至多一处、面积小——危险点唯一才可信。

## 字体

- 标题：思源黑体 Heavy（回退 Archivo Black），全大写、紧字距
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：80 / 46 / 28 / 18px；警示语可做黄底黑字条幅

## 构图与版式

- 标识牌构图：粗边框 + 居中大图形 + 底部说明的三段式
- 斜纹 45° 只出现在边框或危险区边界，不做满屏装饰
- 图形符号占画面 ≥30%：符号即论点
- 一屏一个指令；信息层级黄>白>橄榄，绝不并列

## 图形与材质语言

- 模板喷涂质感（stencil）：图形带细微断口，像被喷在铁皮上
- 厚实几何、硬边直角，无圆角软化
- 无渐变：信号色必须纯，色块边界干脆
- 轻微磨损纹理 ≤4% 透明度（工业感，不是做旧风格化）

## 情绪-运动一致性

- 警示=高唤醒指令：动作 0.2-0.4s、expo.out 急停
- 闪烁按警报节拍且 ≤2 次/镜头，禁常亮频闪
- 禁弹性、禁装饰性缓动：命令不撒娇

## 图像生成提示词修饰段

industrial hazard warning aesthetic, asphalt black field #17150F, bold safety yellow #F9A800 diagonal caution stripes and frames, high-contrast white #F5F1E4 stencil pictograms, sparse signal red #E03C31 reserved for the single danger point, thick geometric shapes with hard edges, strong figure-ground separation, flat 2D signage style, urgent disciplined composition, no photorealism, no gradients, no decorative texture

## 字幕安全区

- 底部 12% 高度为字幕安全区：斜纹、图形符号与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止渐变与柔和圆角（信号必须锐利）
- 禁止低对比灰调（警示失效即失败）
- 禁止红色多点使用（唯一危险点纪律）
- 禁止血腥恐吓画面（警示是保护不是惊吓）
- 禁止装饰性元素稀释信号密度
`,
    builtIn: true,
  },
  {
    id: 'mood-calm-breath',
    name: '平静呼吸',
    nameEn: 'Calm Breath',
    category: '情绪色彩',
    description: '为「平静」设计的完整视觉方案：被晨雾洗过的低饱和薄荷与雾灰，羽化边缘、水平流动。画面本身就该让心率慢下来。',
    suitableFor: '心理健康、睡眠科学、冥想呼吸、慢生活与自然疗愈类题材',
    palette: {
      bg: '#EDF3EF',
      primary: '#43514B',
      secondary: '#CBDCD3',
      accent: ['#93BCAB', '#D8C4A5'],
    },
    fonts: { display: '思源黑体 Light / Noto Sans SC', body: '思源黑体 / Noto Sans SC' },
    mood: ['平静', '舒缓', '低唤醒', '呼吸感'],
    forbidden: [
      '高饱和色闯入（一颗荧光色就毁掉全部低唤醒铺垫）',
      '硬对比边缘与锐角',
      '密集信息与多焦点',
      '快节奏动效气质',
      '纯白死底（雾白才有温度）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '呼吸的周期：sine.inOut 一切位移，如潮汐涨落，无加速冲刺',
      entranceStyle: '极缓淡入与轻浮起，元素像雾里显形',
      transitionStyle: '长叠化（≥1s）与极缓横移；禁硬切',
      notes: '情绪-运动一致性：平静=最低唤醒，全片节奏对齐呼吸周期（约 5s 一吸一呼），位移幅度 ≤2%；长叠化转场 ≥1s；禁任何突发动作与硬切',
    },
    mediumClaim: 'matte flat illustration in low-saturation mint and fog tones with feathered edges',
    lighting: {
      model: '漫射的阴天晨光：无方向、无高光点',
      shadow: '无投影，仅极浅的同色相明度过渡',
      gradeName: 'mist-low-chroma',
    },
    promptKit: {
      styleSuffix:
        'soft muted mint and fog-grey palette, airy field #EDF3EF, low-saturation sage shapes #93BCAB with gentle rounded contours, pale mint panels #CBDCD3, grey-green ink #43514B for quiet line work, one warm sand accent #D8C4A5, wide breathing negative space, slow horizontal flow, matte flat illustration with feathered soft edges, hushed meditative stillness, no high saturation, no hard contrast, no clutter',
      negativePrompt:
        'no high saturation, no hard contrast edges, no clutter, no neon colors, no dramatic shadows, no fast busy patterns, no pure white background, no text, no watermark',
      paletteLine:
        'Palette: mist mint #EDF3EF, grey-green ink #43514B, pale mint #CBDCD3, sage green #93BCAB, warm sand #D8C4A5',
      bannedWords: ['vibrant', 'neon', 'dramatic', 'busy', 'saturated'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDF3EF',
        '--primary': '#43514B',
        '--secondary': '#CBDCD3',
        '--accent': '#93BCAB',
        '--accent-2': '#D8C4A5',
      },
      grainOverlayOpacity: 0.02,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '轻而慢，像清晨雾里的一次深呼吸',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'misty low-saturation calm, airy negative space, soft feathered edges',
    },
    temperature: {
      axis: 'cool',
      register: 'morning-mist-cool',
      kelvinHint: '',
      promptWords: 'soft misty mint coolness with a single warm sand touch',
    },
    feelLexicon: [
      { feel: '深呼吸', channel: 'combo', promptPhrase: 'wide airy negative space with slow horizontal shapes', avoidWords: ['dense', 'vertical spikes'] },
      { feel: '雾的温柔', channel: 'surface', promptPhrase: 'feathered soft edges as if seen through morning mist', avoidWords: ['crisp', 'sharp'] },
      { feel: '安放身心', channel: 'color', promptPhrase: 'low-saturation sage #93BCAB and pale mint #CBDCD3 fields', avoidWords: ['vibrant', 'neon'] },
    ],
    negativeDiscipline: [
      { avoid: 'high saturation', insteadSay: 'mist-washed low-chroma tones', severity: 'hard' },
      { avoid: 'hard contrast edges', insteadSay: 'feathered soft transitions between shapes', severity: 'hard' },
      { avoid: 'busy patterns', insteadSay: 'two or three large quiet shapes', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：雾薄荷底 #EDF3EF、全场低饱和、羽化边缘、留白 ≥50%。同主题镜头同批生成；迭代声明 keep the low-chroma mist palette and soft edges, change only the subject。',
    design: `# 视觉规范：平静呼吸

## 风格定位

**情绪心理学依据**：唤醒度主要由色度/饱和度驱动——饱和度降下来，神经唤醒就降下来（来源：Wilms & Oberfeld, 2018, Psychological Research 的情绪评分与皮电证据；Suk & Irtel 数据的结构方程模型同样把 arousal 主要归因于 chroma）；绿、蓝绿与白稳定对应「正性低唤醒」情绪（来源：Jonauskaite & Mohr, 2024 系统综述）。两条证据合成一句话：低饱和的薄荷与雾灰，是可视化的深呼吸。

视觉方案：晨雾中的薄荷世界。一切颜色都被雾「洗」过——低饱和、高明度、彼此相邻不吵架。圆润的形状、羽化的边缘、缓慢的水平流动。画面本身应该让观众的心率慢下来。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #EDF3EF | 雾薄荷白 | 约 55% |
| 主色 | #43514B | 灰绿墨：文字、细线 | 约 15% |
| 结构色 | #CBDCD3 | 浅薄荷：大色面、面板 | 约 20% |
| 强调-绿 | #93BCAB | 鼠尾草绿：主体图形 | ≤15% |
| 强调-沙 | #D8C4A5 | 暖沙：唯一暖点缀 | ≤5% |

- 色板调研依据：低饱和=低唤醒（Wilms & Oberfeld, 2018；Suk & Irtel SEM）；绿/蓝绿/白↔正性低唤醒（Jonauskaite & Mohr, 2024）。全板饱和度刻意压在低档。
- 暖沙是唯一暖色，剂量以「一杯茶」为上限——多了就醒了。

## 字体

- 标题：思源黑体 Light（细字重即轻声）
- 正文：思源黑体（回退 Noto Sans SC），行距 1.8 倍——排版也要呼吸
- 字号阶梯：60 / 38 / 26 / 18px；禁全大写与紧字距

## 构图与版式

- 水平构图为主：横线=平静，斜线=张力（本风格几乎不用斜线）
- 大面积留白 ≥50%；一屏一个概念，元素 ≤3
- 视线动线缓慢单向（左→右），不折返
- 元素之间距离放宽 1.5 倍常规间距

## 图形与材质语言

- 圆角与有机曲线，无锐角
- 边缘羽化 2-4px（雾的语言），形与底轻轻相融
- 无描边或极浅描边；颗粒 2% 仅用于消色带
- 山、水、云等自然母题用大色面简化，细节极少

## 情绪-运动一致性

- 平静=最低唤醒：全片节奏对齐呼吸周期（约 5s 一吸一呼）
- 位移幅度 ≤2%、sine.inOut；长叠化转场 ≥1s
- 禁任何突发动作与硬切

## 图像生成提示词修饰段

soft muted mint and fog-grey palette, airy field #EDF3EF, low-saturation sage shapes #93BCAB with gentle rounded contours, pale mint panels #CBDCD3, grey-green ink #43514B for quiet line work, one warm sand accent #D8C4A5, wide breathing negative space, slow horizontal flow, matte flat illustration with feathered soft edges, hushed meditative stillness, no high saturation, no hard contrast, no clutter

## 字幕安全区

- 底部 12% 高度为字幕安全区：主体与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止高饱和色闯入（一颗荧光色毁掉全部低唤醒铺垫）
- 禁止硬对比边缘与锐角
- 禁止密集信息与多焦点
- 禁止快节奏动效气质进入画面设计
- 禁止纯白死底（雾白才有温度）
`,
    builtIn: true,
  },
  {
    id: 'mood-joy-playful',
    name: '欢快游乐',
    nameEn: 'Playful Joy',
    category: '情绪色彩',
    description: '为「喜悦」设计的完整视觉方案：糖果多巴胺色但纪律化——金黄一主、粉青二辅，圆滚滚的形状永远在弹跳的边缘。',
    suitableFor: '儿童向科普、趣味冷知识、节日主题、任何需要高唤醒正性情绪的轻内容',
    palette: {
      bg: '#FFF4DE',
      primary: '#3A2E23',
      secondary: '#FFC933',
      accent: ['#FF6F91', '#3EC5C0'],
    },
    fonts: { display: '思源圆体 Bold / Baloo 2', body: '思源黑体 / Noto Sans SC' },
    mood: ['喜悦', '活力', '甜', '弹性'],
    forbidden: [
      '灰黑阴影与阴郁滤镜',
      '三色之外的第四种糖果色（多巴胺需要纪律）',
      '锐角与威胁性图形',
      '写实质感混入',
      '满屏彩纸屑（庆祝要留白才响亮）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '玩具的弹性：back.out(1.7) 弹入是默认人格，squash 6-10% 给形体肉感',
      entranceStyle: '弹性放大与逐个蹦入（错峰级联），入场自带小预备动作',
      transitionStyle: '彩色遮罩擦除与图形接力变形；节拍轻快对齐音乐重拍',
      notes: '情绪-运动一致性：欢快=高唤醒正性，允许过冲 8-12% 但单元素只弹一次（弹三次就烦人）；群组错峰级联入场，禁齐动；禁阴郁减速与冷色闪切',
    },
    mediumClaim: 'candy-bright flat illustration with chubby rounded shapes and warm outlines',
    lighting: {
      model: '晴天高调光：均匀明亮，无光影戏剧',
      shadow: '阴影用加深的暖色（可可褐系），永不用灰黑',
      gradeName: 'candy-high-key',
    },
    promptKit: {
      styleSuffix:
        'playful candy-bright flat illustration, cream field #FFF4DE, joyful golden yellow #FFC933 as the dominant hero color, candy pink #FF6F91 and aqua teal #3EC5C0 as the only two support accents, chubby rounded shapes with bouncy silhouettes, warm cocoa outlines #3A2E23, a few confetti dots used sparingly, sunny high-key lighting feel, saturated but disciplined three-color scheme, cheerful energetic composition, no photorealism, no dark shadows',
      negativePrompt:
        'no photorealism, no dark or grey shadows, no desaturated colors, no sharp corners, no fourth candy color, no chaotic confetti flood, no scary elements, no text, no watermark',
      paletteLine:
        'Palette: cream #FFF4DE, warm cocoa #3A2E23, golden joy yellow #FFC933, candy pink #FF6F91, aqua teal #3EC5C0',
      bannedWords: ['gloomy', 'desaturated', 'sharp', 'photorealistic', 'dark'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FFF4DE',
        '--primary': '#3A2E23',
        '--secondary': '#FFC933',
        '--accent': '#FF6F91',
        '--accent-2': '#3EC5C0',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '亮而甜，像打开糖果盒的那一下',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'candy-bright cheer, bouncy rounded forms, sunny golden dominance',
    },
    temperature: {
      axis: 'warm',
      register: 'sunny-candy-warm',
      kelvinHint: '',
      promptWords: 'sunlit cream warmth with golden yellow dominance',
    },
    feelLexicon: [
      { feel: '开心到弹起来', channel: 'composition', promptPhrase: 'chubby rounded shapes mid-bounce on a low stage horizon', avoidWords: ['static', 'rigid'] },
      { feel: '金黄主场', channel: 'color', promptPhrase: 'dominant golden yellow #FFC933 with pink and teal as small sidekicks', avoidWords: ['rainbow', 'four colors'] },
      { feel: '庆祝一下', channel: 'combo', promptPhrase: 'a few confetti dots around the hero moment', avoidWords: ['confetti flood'] },
    ],
    negativeDiscipline: [
      { avoid: 'grey shadows', insteadSay: 'warmed deeper candy tones for shading', severity: 'hard' },
      { avoid: 'fourth accent color', insteadSay: 'golden yellow hero with pink and teal only', severity: 'hard' },
      { avoid: 'sharp corners', insteadSay: 'chubby arcs and rounded ends everywhere', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶油底 #FFF4DE、金黄一主粉青二辅、可可描边、圆弧轮廓。同故事线同批生成；迭代声明 keep the three-color candy discipline and rounded forms, change only the props。',
    design: `# 视觉规范：欢快游乐

## 风格定位

**情绪心理学依据**：黄色与橙色跨研究稳定对应「喜悦」等正性高唤醒情绪，明亮且饱和的颜色同时抬高愉悦度与唤醒度（来源：Jonauskaite & Mohr, 2024 系统综述；Wilms & Oberfeld, 2018 的 valence/arousal 实证）；皮克斯《头脑特工队》把 Joy 角色设定为金黄色并赋予全片最强的辉光，是「黄=喜悦」的工业级实践（来源：Computer Graphics World, 2015 制作访谈）。

视觉方案：糖果店的多巴胺，但有纪律。金黄做绝对主角，糖果粉与水鸭青只做两个辅助——「一主二辅」让欢快不塌成杂乱。奶油底、圆滚滚的形状、可可色描边，一切都停在弹跳的前一帧。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FFF4DE | 奶油底 | 约 50% |
| 主色 | #3A2E23 | 暖可可墨：描边、文字（代替黑） | 约 15% |
| 结构色 | #FFC933 | 欢乐金黄：主角色面 | 约 20% |
| 强调-粉 | #FF6F91 | 糖果粉：次级焦点 | ≤10% |
| 强调-青 | #3EC5C0 | 水鸭青：冷点缀、平衡暖场 | ≤5% |

- 色板调研依据：黄/橙↔正性高唤醒喜悦（Jonauskaite & Mohr, 2024）；金黄主角色相沿用《头脑特工队》Joy 的金黄实践（CGW 2015）；明亮饱和提升愉悦与唤醒（Wilms & Oberfeld, 2018）。
- 一主二辅纪律：金黄面积必须明显大于粉与青之和，第四种糖果色零容忍。

## 字体

- 标题：思源圆体 Bold（回退 Baloo 2，圆头字形）
- 正文：思源黑体（回退 Noto Sans SC），字号偏大行距偏松
- 字号阶梯：66 / 42 / 30 / 22px；数字可做成糖果块造型

## 构图与版式

- 舞台式构图：低地平线，角色与道具站在「地面」上
- 弧线排布：元素沿弧线站位，直线太严肃
- 彩纸屑点缀 ≤5 粒/屏，只在庆祝时刻出现
- 一屏一个笑点；留白 ≥35% 让欢快有回声

## 图形与材质语言

- 圆头圆脑：一切轮廓由圆弧构成，没有一个尖角
- 可可色 2-3px 圆头描边，或无描边纯色块
- 平涂 + 一层高光形状（果冻感），禁写实光泽
- 阴影用加深的暖色（可可系），永不用灰黑

## 情绪-运动一致性

- 欢快=高唤醒正性：back.out(1.7) 弹入、squash 6-10%
- 群组错峰级联入场（欢闹但不齐动）
- 单元素只弹一次：弹三次就烦人
- 禁阴郁减速与冷色闪切

## 图像生成提示词修饰段

playful candy-bright flat illustration, cream field #FFF4DE, joyful golden yellow #FFC933 as the dominant hero color, candy pink #FF6F91 and aqua teal #3EC5C0 as the only two support accents, chubby rounded shapes with bouncy silhouettes, warm cocoa outlines #3A2E23, a few confetti dots used sparingly, sunny high-key lighting feel, saturated but disciplined three-color scheme, cheerful energetic composition, no photorealism, no dark shadows

## 字幕安全区

- 底部 12% 高度为字幕安全区：角色、道具与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止灰黑阴影与阴郁滤镜
- 禁止三色之外的第四种糖果色（多巴胺需要纪律）
- 禁止锐角与威胁性图形
- 禁止写实质感混入
- 禁止满屏彩纸屑（庆祝要留白才响亮）
`,
    builtIn: true,
  },
  {
    id: 'mood-nostalgia-fade',
    name: '怀旧褪色',
    nameEn: 'Nostalgia Fade',
    category: '情绪色彩',
    description: '为「怀旧」设计的完整视觉方案：晒褪了色的胶片暖棕——暖还在，艳退了。黑位抬高、高光泛乳、细颗粒常驻。',
    suitableFor: '历史科普、口述记忆、老技术考古、城市变迁等回望型题材',
    palette: {
      bg: '#F0E3CB',
      primary: '#5C4632',
      secondary: '#C7B08E',
      accent: ['#C0684B', '#7B8E74'],
    },
    fonts: { display: '思源宋体 Bold / Fraunces', body: '思源黑体 / Noto Sans SC' },
    mood: ['怀旧', '温暖', '微苦甜', '时间感'],
    forbidden: [
      '高饱和「新」颜色（褪色是本风格的灵魂）',
      '纯黑与纯白（黑位抬高、高光泛乳）',
      '现代数码锐利边缘',
      '冷蓝主导（怀旧的底色是暖的）',
      '过度做旧（划痕污渍 ≤2 处/屏，怀旧不是破烂）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '旧放映机的温柔：power2.inOut 缓动，节奏整体放慢两成',
      entranceStyle: '叠化浮现，像相片在显影液里慢慢清晰',
      transitionStyle: '长叠化（≥1.2s）与翻页式推移；章节像翻过相册一页',
      notes: '情绪-运动一致性：怀旧=低唤醒微苦甜，节奏放慢 20%；允许 1-2px 画面呼吸漂移（放映机 gate weave）；叠化 ≥1.2s 像显影；禁锐利快切与现代 UI 动效',
    },
    mediumClaim: 'faded film-print illustration with warm sun-bleached tones and fine grain',
    lighting: {
      model: '午后窗光穿过一张褪色相片：柔、暖、低对比',
      shadow: '黑位抬高的暖褐软影，无深黑',
      gradeName: 'kodachrome-fade',
    },
    promptKit: {
      styleSuffix:
        'faded film nostalgia style, aged photo-paper cream #F0E3CB, sun-bleached warm browns #5C4632 and khaki #C7B08E, washed-out brick red #C0684B with muted moss green #7B8E74 accents, lifted blacks and lowered saturation like an old kodachrome print, soft vignette corners, fine film grain, gentle halation on highlights, mid-century snapshot composition, tender bittersweet warmth, no crisp digital sharpness, no vivid saturation',
      negativePrompt:
        'no crisp digital sharpness, no vivid saturated colors, no modern UI elements, no pure white highlights, no cold blue cast, no heavy HDR contrast, no clean vector flatness, no text, no watermark',
      paletteLine:
        'Palette: aged paper cream #F0E3CB, faded brown #5C4632, old khaki #C7B08E, washed brick red #C0684B, faded moss green #7B8E74',
      bannedWords: ['crisp', 'vivid', 'digital', 'neon', 'HDR'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F0E3CB',
        '--primary': '#5C4632',
        '--secondary': '#C7B08E',
        '--accent': '#C0684B',
        '--accent-2': '#7B8E74',
      },
      grainOverlayOpacity: 0.14,
      halftone: false,
      vignette: 0.22,
    },
    firstImpression: {
      oneLiner: '暖而旧，像午后翻到一张晒褪色的老照片',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'sun-faded warmth, aged print softness, bittersweet haze',
    },
    temperature: {
      axis: 'warm',
      register: 'sun-faded-warm',
      kelvinHint: '',
      promptWords: 'faded amber warmth of an old print, no cold cast',
    },
    feelLexicon: [
      { feel: '时间的痕迹', channel: 'surface', promptPhrase: 'fine film grain with lifted blacks and milky highlights', avoidWords: ['crisp digital', 'clean'] },
      { feel: '记忆的暖', channel: 'color', promptPhrase: 'sun-bleached warm browns and washed-out brick red', avoidWords: ['vivid', 'cold blue'] },
      { feel: '相册一页', channel: 'composition', promptPhrase: 'subject framed like a carefully placed snapshot with soft vignette', avoidWords: ['dynamic diagonal'] },
    ],
    negativeDiscipline: [
      { avoid: 'vivid saturation', insteadSay: 'sun-faded colors drained by decades', severity: 'hard' },
      { avoid: 'pure black shadows', insteadSay: 'lifted warm-brown blacks like an old print', severity: 'hard' },
      { avoid: 'crisp digital edges', insteadSay: 'slightly softened contours with film grain', severity: 'soft' },
    ],
    consistencyRecipe:
      '每图重申不变项：老相纸底 #F0E3CB、全板去饱和 30-40%、黑位抬高、颗粒与渐晕常驻。同回忆段落同批生成；迭代声明 keep the faded grade, grain and vignette, change only the scene。',
    design: `# 视觉规范：怀旧褪色

## 风格定位

**情绪心理学依据**：皮克斯《飞屋环游记》色彩脚本是「饱和度=情绪曲线」的教科书——记忆与幸福段落用暖黄橙高饱和承载怀旧与幸福，失落段落整体去饱和转灰；暖色承载「记忆里的好」，褪色承载「时间带走的部分」（来源：Lou Romano《飞屋环游记》色彩脚本解析，/Film, 2009；The Art of Pixar 色彩脚本分析）。明暗与暖冷对比也是皮克斯传达情绪转折的首选手段（来源：CCSJ 期刊对四部皮克斯长片色彩脚本的分析）。

视觉方案：一叠晒褪了色的老照片。暖棕基调、抬高的黑位、压低的饱和度，高光带一点乳白光晕。像六十年代的柯达克罗姆胶片放了六十年——暖还在，艳退了。「暖」与「褪」的组合正是怀旧的双重滋味：甜与苦。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F0E3CB | 老相纸米黄 | 约 50% |
| 主色 | #5C4632 | 褪色深褐：主体、文字（黑位上限） | 约 20% |
| 结构色 | #C7B08E | 旧纸卡其：次级色面 | 约 15% |
| 强调-红 | #C0684B | 褪色砖红：焦点（饱和度刻意压低） | ≤10% |
| 强调-绿 | #7B8E74 | 褪色苔绿：自然与配角 | ≤5% |

- 色板调研依据：暖黄橙承载怀旧幸福、去饱和承载失落（《飞屋环游记》色彩脚本，/Film 2009）；全板整体去饱和 30-40%——任何颜色都不允许「新」。
- 黑位抬高：画面最深处是 #5C4632 系暖褐，不是黑；高光泛乳不到纯白。

## 字体

- 标题：思源宋体 Bold（回退 Fraunces，人文衬线）
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：62 / 40 / 26 / 18px；日期与地名可用打字机风格点缀

## 构图与版式

- 相册式构图：主体居中偏上，像被精心摆进相框
- 四角轻渐晕（约 0.22），视线向中心聚拢
- 可用白边相纸框做分镜设备，一屏至多一框
- 地平线允许 1-2° 轻微倾斜（手持相机的记忆感）

## 图形与材质语言

- 扁平插画 + 胶片颗粒（0.12-0.15 常驻）
- 高光带乳白光晕（halation），边缘微微柔化
- 色块之间允许轻微漏色与套印偏移（印刷年代感）
- 做旧克制：划痕污渍 ≤2 处/屏，怀旧不是破烂

## 情绪-运动一致性

- 怀旧=低唤醒微苦甜：节奏整体放慢 20%
- 叠化像相片显影（≥1.2s）；允许 1-2px gate weave 画面漂移
- 禁锐利快切与现代 UI 动效

## 图像生成提示词修饰段

faded film nostalgia style, aged photo-paper cream #F0E3CB, sun-bleached warm browns #5C4632 and khaki #C7B08E, washed-out brick red #C0684B with muted moss green #7B8E74 accents, lifted blacks and lowered saturation like an old kodachrome print, soft vignette corners, fine film grain, gentle halation on highlights, mid-century snapshot composition, tender bittersweet warmth, no crisp digital sharpness, no vivid saturation

## 字幕安全区

- 底部 12% 高度为字幕安全区：相纸框与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止高饱和「新」颜色（褪色是灵魂）
- 禁止纯黑与纯白（黑位抬高、高光泛乳）
- 禁止现代数码锐利边缘
- 禁止冷蓝主导（怀旧的底色是暖的）
- 禁止过度做旧（怀旧不是破烂）
`,
    builtIn: true,
  },
  {
    id: 'mood-tension-noir',
    name: '紧张低压',
    nameEn: 'Tension Noir',
    category: '情绪色彩',
    description: '为「紧张」设计的完整视觉方案：暗室绿黑、病态绿色罩、吞掉边缘的暗部，一小点血红是唯一威胁信号。压得越久越有力。',
    suitableFor: '悬案推理、病毒与流行病、风险机制、犯罪科学等需要压迫感的题材',
    palette: {
      bg: '#0D1310',
      primary: '#C9D6C4',
      secondary: '#26362C',
      accent: ['#96AD62', '#B03A2E'],
    },
    fonts: { display: '思源黑体 Medium / IBM Plex Mono', body: '思源黑体 / Noto Sans SC' },
    mood: ['紧张', '不安', '压迫', '悬疑'],
    forbidden: [
      '明亮欢快色闯入（一点暖阳就泄压）',
      '血腥与直白恐怖图像（紧张靠暗示不靠冲击）',
      '均匀照明（暗部是主角）',
      '红点多处使用（威胁唯一才可信）',
      '霓虹发光（病态绿是浸染不是发光）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '低压的逼近：power1.inOut 极缓推进，长静止蓄力，突发重音一次到位',
      entranceStyle: '从阴影中缓慢显形，元素比预期晚半拍出现',
      transitionStyle: '缓推镜头压迫 + 黑场过渡；揭示点允许一次骤停硬切',
      notes: '情绪-运动一致性：紧张=负性低速高压，90% 时间极缓（缓推 ≥8s），把唯一一次快动作留给惊吓点/揭示点；长静止是武器——不动比动更吓人；禁连续快切稀释压迫',
    },
    mediumClaim: 'low-key noir graphic scene graded in desaturated institutional green',
    lighting: {
      model: '单个硬光源的低调布光（low-key），长影子',
      shadow: '深绿黑暗部吞掉主体边缘，暗部占比 ≥50%',
      gradeName: 'institutional-green-lowkey',
    },
    promptKit: {
      styleSuffix:
        'low-key suspense thriller grading, darkroom green-black #0D1310, desaturated institutional green cast #96AD62 over pale grey-green surfaces #C9D6C4, deep murky shadows #26362C swallowing edges, one small blood-red detail #B03A2E as the threat cue, hard single-source light with long shadows, oppressive negative space, muted colors drained of warmth, cinematic noir framing, flat graphic style, no bright colors, no daylight, no comfort warmth',
      negativePrompt:
        'no bright cheerful colors, no daylight, no warm cozy tones, no flat even lighting, no gore or explicit violence, no neon glow, no rainbow colors, no text, no watermark',
      paletteLine:
        'Palette: darkroom green-black #0D1310, pale grey-green #C9D6C4, deep green shadow #26362C, institutional green #96AD62, blood red #B03A2E',
      bannedWords: ['cheerful', 'daylight', 'vibrant', 'cozy', 'gore'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0D1310',
        '--primary': '#C9D6C4',
        '--secondary': '#26362C',
        '--accent': '#96AD62',
        '--accent-2': '#B03A2E',
      },
      grainOverlayOpacity: 0.1,
      halftone: false,
      vignette: 0.3,
    },
    firstImpression: {
      oneLiner: '沉而紧，像走进一间灯管嗡嗡作响的档案室',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'low-key green gloom, oppressive shadows, single threat accent',
    },
    temperature: {
      axis: 'cool',
      register: 'sickly-green-cold',
      kelvinHint: '4000K failing fluorescent',
      promptWords: 'cold institutional green cast over darkness',
    },
    feelLexicon: [
      { feel: '压着不说', channel: 'light', promptPhrase: 'hard single-source light casting long shadows that swallow edges', avoidWords: ['even lighting', 'bright'] },
      { feel: '哪里不对', channel: 'color', promptPhrase: 'desaturated institutional green cast #96AD62 over every surface', avoidWords: ['warm cozy', 'fresh green'] },
      { feel: '威胁信号', channel: 'color', promptPhrase: 'one tiny blood-red detail #B03A2E in the gloom', avoidWords: ['gore', 'multiple red'] },
    ],
    negativeDiscipline: [
      { avoid: 'bright cheerful colors', insteadSay: 'desaturated green-cast gloom', severity: 'hard' },
      { avoid: 'even lighting', insteadSay: 'one hard light source with deep swallowing shadows', severity: 'hard' },
      { avoid: 'explicit gore', insteadSay: 'implied threat through a single small red detail', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：绿黑底 #0D1310、病态绿色罩、单硬光源、红点 ≤1 处。同案件章节同批生成；迭代声明 keep the green cast, low-key light and threat budget, change only the evidence。',
    design: `# 视觉规范：紧张低压

## 风格定位

**情绪心理学依据**：对恐怖/惊悚片的调色实证分析显示，冷调、去饱和与低调布光（low-key）显著增强观众的悬疑与恐惧感知，高对比暗部让观众把自己的恐惧投射进未照亮的空间（来源：IJFMR, 2024 恐怖片色彩分级研究）；病态绿/体制绿是类型片标记「腐败、病变、失常」的稳定惯例——《电锯惊魂》系列的污渍绿、《七宗罪》的浑浊去饱和都是范例（来源：Spoiler Town 惊悚色彩心理分析；恐怖片色彩符号学研究）。

视觉方案：暗室里的绿。近黑的绿黑底、被病态绿浸染的灰绿表面、吞掉主体边缘的暗部，一小点血红是唯一的威胁信号。画面九成时间是压着的——压得越久，那一成的爆发越有力。紧张感本身就是注意力。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #0D1310 | 暗室绿黑 | 约 55% |
| 主色 | #C9D6C4 | 病房灰绿白：主体、文字 | 约 20% |
| 结构色 | #26362C | 深绿暗部：阴影、结构 | 约 15% |
| 强调-绿 | #96AD62 | 病态绿（体制绿惯例）：浸染色、异常信号 | ≤10% |
| 强调-红 | #B03A2E | 血色红：唯一威胁点 | ≤3% |

- 色板调研依据：冷调去饱和+低调布光增强悬疑恐惧（IJFMR 2024 实证）；病态绿/体制绿=腐败病变的类型惯例（惊悚色彩分析中的污渍绿范例）。
- 全板去暖：任何颜色不得携带舒适的暖味；红点是唯一「热」信号。

## 字体

- 标题：思源黑体 Medium（回退 IBM Plex Mono，档案感）
- 正文：思源黑体（回退 Noto Sans SC）；证物编号与时间戳用等宽字体
- 字号阶梯：58 / 36 / 24 / 16px；标题字距略收紧

## 构图与版式

- 低调布光构图：单硬光源、长影子，暗部占比 ≥50%
- 边缘失守：主体一部分永远沉在暗里（完整=安全=无张力）
- 负空间压迫：主体挤在画面一侧，大片暗部悬在另一侧
- 红点一屏至多一处且小；线索元素用档案贴片语言排布

## 图形与材质语言

- 扁平图形 + 胶片颗粒 0.1 常驻；渐晕 0.3 收缩视野
- 一切表面带绿色色罩（灰绿浸染），像旧荧光灯管下的房间
- 线索/档案元素：等宽字标签、胶带贴片、图钉与细线
- 禁发光效果：病态绿是「浸染」不是「霓虹」

## 情绪-运动一致性

- 紧张=负性低速高压：90% 时间极缓（缓推 ≥8s，power1.inOut）
- 唯一一次快动作留给惊吓点/揭示点，一次到位
- 长静止是武器：不动比动更吓人
- 禁连续快切稀释压迫感

## 图像生成提示词修饰段

low-key suspense thriller grading, darkroom green-black #0D1310, desaturated institutional green cast #96AD62 over pale grey-green surfaces #C9D6C4, deep murky shadows #26362C swallowing edges, one small blood-red detail #B03A2E as the threat cue, hard single-source light with long shadows, oppressive negative space, muted colors drained of warmth, cinematic noir framing, flat graphic style, no bright colors, no daylight, no comfort warmth

## 字幕安全区

- 底部 12% 高度为字幕安全区：主体、线索元素与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。

## 禁止项

- 禁止明亮欢快色闯入（一点暖阳就泄压）
- 禁止血腥与直白恐怖图像（紧张靠暗示不靠冲击）
- 禁止均匀照明（暗部是主角）
- 禁止红点多处使用（威胁唯一才可信）
- 禁止霓虹发光（病态绿是浸染不是发光）
`,
    builtIn: true,
  },
]
