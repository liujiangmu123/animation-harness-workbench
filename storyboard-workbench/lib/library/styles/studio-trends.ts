import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 A · 工作室语言（20-28）与趋势前沿（29-40），共 21 个，id 前缀 st-。
 * 内容来源：docs/research/2026-07-20-风格搜集A-当代动效圈40式.md 条目 20-40；
 * 文档写法遵循 docs/research/2026-07-20-风格复刻方法论.md 的 DESIGN.md V2 十二章模板。
 * promptKit.styleSuffix 为逐字锁定区，禁止同义改写；英文 prompt 中不出现工作室/艺术家/频道名。
 */
export const STUDIO_TREND_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'st-shapeshift-maximal',
    name: '万物变形狂想',
    nameEn: 'Shapeshifting Maximalism',
    category: '工作室语言',
    description: '基础几何体在镜头里不停膨胀、繁殖、变形成超现实雕塑，三种高饱和荧光色在深底上对撞——高能到每一帧都在发生事件的品牌级动效语言。',
    suitableFor: '科技发布会包装、AI 概念、品牌科学传播开场、趋势盘点',
    palette: {
      bg: '#101014',
      primary: '#FFFFFF',
      secondary: '#3D5AFE',
      accent: ['#FF3D8A', '#C6FF00'],
    },
    fonts: { display: '思源黑体 Heavy / MiSans VF（可变轴）', body: '思源黑体 / HarmonyOS Sans' },
    mood: ['高能', '变形', '撞色', '未来'],
    forbidden: ['淡入淡出转场（转场必须是变形）', '低饱和灰调与米色底', '静止超过 1 秒的死帧', '2D 与 3D 元素割裂在不同镜头（必须同屏咬合）', '细碎装饰噪点（能量来自形体不是贴纸）'],
    motionDefaults: {
      energy: 'high',
      easePersona: '高能弹性：back.out(1.6) 弹入、expo.inOut 变形推进，动作永远处在过冲与追逐之中',
      entranceStyle: '弹性放大（ent-pop-scale）为主，几何种子先出再膨胀繁殖；标题用逐词级联（ent-text-cascade）',
      transitionStyle: '元素继承变形（trn-match-carry）与缩放穿越（trn-zoom-through），禁一切叠化',
      notes: '每 1-2 秒一个视觉事件；镜头与物体互相追逐（cam-whip-pan 在配额内使用）；同屏 2D 矢量与 3D 软胶必须互相咬合',
    },
    mediumClaim: 'a hybrid clean-vector and soft-3D render with self-illuminated gradient surfaces',
    texture: {
      heroTexture: 'self-illuminated gradient 3D surfaces with subsurface softness',
      secondary: ['clean vector flats', 'procedural particle fields'],
      grainLevel: 0,
      grainPromptWord: 'flawless digital finish, zero grain',
      edgeQuality: 'razor-sharp vector edges against soft 3D falloff',
      agingLevel: 'new',
    },
    lighting: {
      model: '棚拍级三维主光 + 自发光渐变作第二光源；深底上形体自己发光',
      shadow: '仅允许柔和接触影，无长投影；暗部由底色吞没',
      gradeName: 'vivid-gradient-pop',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'bold kinetic shape-animation frame, primitive spheres rings and cubes inflating and multiplying into surreal glossy sculptures, hybrid clean vector shapes and soft 3D materials with subsurface glow, self-illuminated gradient lighting on a near-black ground, electric ultramarine blue, hot magenta and acid lime high-saturation accents, procedural particle typography, seamless mid-morph energy with one dominant hero form, polished studio render, maximal brand-system composition, flawless digital finish with zero grain',
      negativePrompt: 'no crossfade look, no flat pastel palette, no film grain, no paper texture, no photorealistic humans, no muted desaturated colors, no thin outline icon style, no empty static composition, no drop shadows on text, no beige background, no text, no watermark',
      paletteLine: 'Palette: near-black #101014 ground, pure white #FFFFFF type, electric blue #3D5AFE, hot magenta #FF3D8A, acid lime #C6FF00',
      bannedWords: ['muted', 'vintage', 'grainy', 'pastel', 'minimalist'],
    },
    rendering: {
      cssVars: { '--bg': '#101014', '--primary': '#FFFFFF', '--secondary': '#3D5AFE', '--accent': '#FF3D8A', '--accent-2': '#C6FF00' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '高能而昂贵，像发布会开场前一秒仍在变形的品牌雕塑',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'primitives mid-morph into surreal sculptures, high-saturation collisions, maximal brand energy',
    },
    temperature: {
      axis: 'cool',
      register: 'electric-vivid',
      kelvinHint: '',
      promptWords: 'near-black cool ground electrified by magenta blue and acid lime',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'self-illuminated soft-gel sculpture',
      imperfection: 'none, flawless digital finish',
      promptWords: 'self-illuminated gradient surfaces, flawless digital finish, zero grain',
    },
    referenceAnchors: [
      { term: 'kinetic shape animation', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出抽象 logo 结尾构图，叙事帧需声明 no logo lockup' },
      { term: 'Meta Connect 2024 brand system', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '品牌案例锚带出真实品牌 logo 与 UI——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'studio key + self-illuminated gradients（棚光+形体自发光）',
      direction: 'key from upper front, glow from within',
      quality: 'soft',
      fillAndShadow: 'soft contact shadows only, darkness swallowed by ground',
      rim: 'gradient self-glow acts as rim',
      atmosphere: 'clean void',
      contrastRatio: 'high saturation contrast on dark field',
      promptLine: 'studio-lit soft key with self-illuminated gradient surfaces, soft contact shadows only, near-black ground',
    },
    feelLexicon: [
      { feel: '变形中', channel: 'composition', promptPhrase: 'primitive forms caught mid-morph, inflating and multiplying', avoidWords: ['static', 'posed'] },
      { feel: '高饱和对撞', channel: 'color', promptPhrase: 'electric blue, hot magenta and acid lime colliding on near-black', avoidWords: ['muted', 'pastel'] },
      { feel: '品牌级洁净', channel: 'surface', promptPhrase: 'flawless studio render with zero grain', avoidWords: ['grunge', 'noise'] },
    ],
    negativeDiscipline: [
      { avoid: 'crossfade look and static frames', insteadSay: 'forms always caught mid-morph with one dominant hero', severity: 'hard' },
      { avoid: 'muted desaturated palette', insteadSay: 'vivid high-saturation accent collisions', severity: 'hard' },
      { avoid: 'film grain and paper texture', insteadSay: 'flawless digital finish', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：near-black #101014 底、三高饱和撞色全员在场、主体处于变形中、2D 矢量与 3D 软胶咬合。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the hero form, keep the palette collision and morph energy the same。',
    design: `# DESIGN：万物变形狂想（Shapeshifting Maximalism）

## 一、元信息与定位
- id：st-shapeshift-maximal ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 20）
- 一句话 DNA：基础几何体膨胀繁殖成超现实雕塑，每一帧都在变形的高能标识系统。
- 家族/年代/地域：当代品牌动效 / 2020s / 北美商业动画工业
- 适用：发布会开场、AI 概念、章节 sting；不适用：需要长时间静读的图表段、沉静抒情段。

## 二、参考源流
- 源流：顶级商业动效工作室的品牌系统项目（Meta Connect 2024 视觉系统、加密平台程序化粒子广告一类），溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：bold kinetic shape animation with vivid gradients、procedural particle typography。
- 判断基准：画面是否「正处在变形途中」——静帧也要像被按了暂停的运动。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #101014 | near-black ground | 45% |
| 主色 | #FFFFFF | pure white | 15% |
| 结构 | #3D5AFE | electric ultramarine | 15% |
| 强调一 | #FF3D8A | hot magenta | 15% |
| 强调二 | #C6FF00 | acid lime | 10% |
- 温度：冷底 + 三高饱和撞色；饱和策略：vivid，禁任何降饱和处理。
- 渐变政策：允许且鼓励——但只用于形体自发光表面，背景保持纯深色。

## 四、光线模型
- 光源模型：棚拍级三维主光 + 形体自发光渐变作第二光源。
- 阴影规则：只有柔和接触影；无长投影，暗部交给深底吞没。
- 特效光政策：辉光只属于自发光表面本身，禁外挂 lens flare。
- 调色风格名：vivid-gradient-pop。

## 五、质感与瑕疵参数
- 主纹理：自发光渐变的 3D 软胶表面（subsurface 微透）。
- 次纹理：干净矢量平面、程序化粒子场（粒子可映射为 ASCII/字符阵列）。
- 颗粒等级：0/3（prompt 词：flawless digital finish, zero grain）。
- 瑕疵参数：无套准偏移、无纸纹、噪点 0%——洁净是本风格的质感立场。
- 边缘品质：矢量锐边与 3D 软边同屏对照；做旧等级：new。

## 六、形状与线条
- 形状基元：球、环、立方、胶囊——primitive 作种子，经膨胀、挤出、繁殖长成复杂结构。
- 圆角与轮廓：3D 体全圆润，2D 图形锐利；剪影在纯深底上必须可辨。
- 描边系统：无描边；形体边界由色彩与光自然形成。
- 负空间：深底即负空间，主体群占画面 40-60%，永远留出运动去处。

## 七、材质媒介宣称
- mediumClaim（逐字）：a hybrid clean-vector and soft-3D render with self-illuminated gradient surfaces。
- 材质隐喻：数据=粒子群；能量=发光渐变体；结构=矢量硬形。
- 表面处理：哑光软胶为主，高光小而润，禁镜面反射堆料。

## 八、构图与版式
- 默认景别：中景群像（形体阵列）、特写（单体变形瞬间）、大远景（雕塑全貌）。
- 视角：自由三维机位，但每镜一个明确主体；主体居中或黄金位。
- 留白：约 40%（深底区域）；密度上限：一屏一个变形事件 + 至多两组随从元素。
- 背景政策：纯深色或极暗渐变，禁背景图案。
- 字幕安全区：底部 12% 留空，变形体不侵入。

## 九、字体与图文政策
- display：思源黑体 Heavy / MiSans VF（用可变轴做字重动画）；body：思源黑体。
- 层级：大标题可占屏 40%，字重从 300 到 900 动画化。
- 图内文字政策：图像生成默认 no text；标题文字由 HTML 层叠加并参与变形。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
bold kinetic shape-animation frame, primitive spheres rings and cubes inflating and multiplying into surreal glossy sculptures, hybrid clean vector shapes and soft 3D materials with subsurface glow, self-illuminated gradient lighting on a near-black ground, electric ultramarine blue, hot magenta and acid lime high-saturation accents, procedural particle typography, seamless mid-morph energy with one dominant hero form, polished studio render, maximal brand-system composition, flawless digital finish with zero grain

NEGATIVE（内联负面，附加在主体描述之后）：
no crossfade look, no flat pastel palette, no film grain, no paper texture, no photorealistic humans, no muted desaturated colors, no thin outline icon style, no empty static composition, no drop shadows on text, no beige background, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: near-black #101014 ground, pure white #FFFFFF type, electric blue #3D5AFE, hot magenta #FF3D8A, acid lime #C6FF00

- 示例·远景：An immense field of primitive spheres and rings assembling themselves into a monumental arch, one tiny silhouette for scale, 接逐字后缀 + 色板行。
- 示例·中景：A cluster of soft 3D capsules caught mid-morph around a floating cube, particles spiraling into letterforms, 接逐字后缀 + 色板行。
- 示例·特写：Extreme close-up of a glossy sphere splitting into a swarm of particle typography, 接逐字后缀 + 色板行。
- 冲突词黑名单：muted / vintage / grainy / pastel / minimalist。

## 十一、动效人格
- 能量：high；缓动人格：back.out(1.6) 弹入 + expo.inOut 变形推进，动作在过冲与追逐中。
- 入场：弹性放大（ent-pop-scale）；标题逐词级联（ent-text-cascade）。
- 强调：脉冲缩放（emp-pulse）+ 关键词强调（txt-keyword-pop）。
- 退场：加速滑出（ext-slide-accel）——但优先让元素「变形成下一个东西」而非离场。
- 转场：元素继承（trn-match-carry）与缩放穿越（trn-zoom-through）；甩镜（cam-whip-pan）配额 ≤2。
- 禁忌：淡入淡出、静接静、任何超过 1 秒的无事件帧。

## 复刻钥匙

- **永远在变形途中**：静帧也要像被按了暂停的运动，primitive 种子膨胀繁殖成雕塑。
- **三高饱和撞色**：电光蓝、洋红、酸柠檬绿在近黑底上全员对撞，降饱和即散架。
- **2D/3D 同屏咬合**：矢量锐边与软胶渐变体互相咬合共舞，割裂在不同镜头即失去杂技感。

## 十二、验收清单
- [ ] 背景是近黑深底而非纯黑或灰底。
- [ ] 三个高饱和强调色全部在场且互相对撞。
- [ ] 画面中至少一个形体处于可读的「变形中」状态。
- [ ] 2D 矢量与 3D 软胶元素同屏且互相咬合。
- [ ] 无颗粒、无纸纹、无做旧痕迹。
- [ ] 阴影只有接触影，无长投影。
- [ ] 主体群占画面 40-60%，深底负空间 ≥40%。
- [ ] 无图内乱码文字；标题为 HTML 层叠加。
- [ ] Lineup test：与前 3 张已验收图并排看不跳戏。
- [ ] 眯眼测试：主变形体剪影依然可辨。
`,
    builtIn: true,
  },
  {
    id: 'st-handmade-warmth',
    name: '手作温度叙事',
    nameEn: 'Warm Handmade Storytelling',
    category: '工作室语言',
    description: '画布纹理的背景上，cel 手绘角色带着逐帧呼吸——先有故事才有画面的温柔派，让科学叙事像绘本短片一样贴近体温。',
    suitableFor: '公益倡导、心理健康、环保自然、人文科学故事、成长教育',
    palette: {
      bg: '#F6E8D6',
      primary: '#4A3F35',
      secondary: '#A98467',
      accent: ['#E76F51', '#6B9080'],
    },
    fonts: { display: '思源宋体 Medium / 霞鹜文楷', body: '思源黑体 / Noto Sans SC' },
    mood: ['温柔', '手作', '故事感', '黄昏'],
    forbidden: ['纯平涂无笔触的背景（画布必须有绘画证据）', '高饱和荧光色（全色板向暖压饱和）', '机械精确的直线与完美几何', '冷白光与灰黑硬投影', '快节奏弹跳堆砌（情绪先行）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '呼吸般柔和：power2.out 入场、sine.inOut 常驻漂浮，幅度小而连续，情绪先于动作',
      entranceStyle: '自下升起（ent-rise）与模糊聚焦（ent-blur-focus）；角色登场自带逐帧次级动作',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与遮罩擦除（trn-wipe-mask，用画布色块扫过）',
      notes: '镜头如手持般轻微浮动（amb-float-drift 常驻）；头发衣角有 cel 逐帧余摆；黄昏光比常驻，色永远暖一度',
    },
    mediumClaim: 'hand-painted cel animation frame on a textured canvas with warm gouache washes',
    texture: {
      heroTexture: 'painted canvas texture with visible brush strokes',
      secondary: ['fine paper grain', 'dry-brush edges on background shapes'],
      grainLevel: 1,
      grainPromptWord: 'subtle fine grain over painted texture',
      edgeQuality: 'soft painterly edges on backgrounds, clean confident cel lines on characters',
      agingLevel: 'lightly worn',
    },
    lighting: {
      model: '黄昏暖环境光包裹 + 单侧柔和窗光式主光',
      shadow: '柔和暖褐色阴影，禁灰黑；影缘发虚如水彩',
      gradeName: 'golden-hour-storybook',
    },
    eraArtifacts: ['手绘 cel 线条的轻微逐帧沸腾（line boil）', '画布纤维在平涂色块下若隐若现'],
    promptKit: {
      styleSuffix: 'hand-painted 2D animation still, cel-shaded characters with clean confident line work over painted canvas backgrounds, visible gouache brush strokes and subtle fine grain, warm golden-hour ambient light wrapping every shape, soft brown-tinted shadows, coral and sage accents on a cream ground, organic rounded silhouettes with gentle asymmetry, storybook emotional tone, generous breathing room around the hero, human-centered narrative illustration, tactile handcrafted warmth, matte finish',
      negativePrompt: 'no flat untextured fills, no neon saturated colors, no hard black shadows, no photorealism, no 3D render look, no vector icon style, no cold blue lighting, no sharp geometric precision, no lens flare, no glossy plastic surfaces, no text, no watermark',
      paletteLine: 'Palette: warm cream #F6E8D6 canvas, deep walnut #4A3F35 line and type, hazel #A98467 support, coral #E76F51 and sage green #6B9080 accents',
      bannedWords: ['vector', 'neon', 'glossy', 'futuristic', 'clinical'],
    },
    rendering: {
      cssVars: { '--bg': '#F6E8D6', '--primary': '#4A3F35', '--secondary': '#A98467', '--accent': '#E76F51', '--accent-2': '#6B9080' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '温柔而贴心，像黄昏画室里刚晾干的一页绘本原画',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'painted canvas warmth, cel characters with breathing lines, storybook golden hour',
    },
    temperature: {
      axis: 'warm',
      register: 'golden-hour-tender',
      kelvinHint: '黄昏约 3000-3500K',
      promptWords: 'golden-hour warmth wrapping every shape, colors always one degree warmer',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'gouache on woven canvas',
      imperfection: 'visible brush strokes, dry-brush edges, subtle line boil',
      promptWords: 'visible gouache brush strokes over canvas texture, subtle fine grain',
    },
    referenceAnchors: [
      { term: 'hand-painted cel animation', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出动画人物特写与大眼造型，环境帧需声明 environment focus' },
      { term: 'storybook illustration', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加页面边框与文字排版位' },
    ],
    lightingScript: {
      keySource: 'dusk ambient wrap + single window-light key（黄昏环境光+单侧窗光）',
      direction: 'soft from one side',
      quality: 'soft',
      fillAndShadow: 'warm brown-tinted shadows with watercolor-soft edges',
      rim: 'gentle warm backlight rim allowed',
      atmosphere: 'dusty golden air',
      contrastRatio: 'low ratio, tender and wrapped',
      promptLine: 'warm golden-hour ambient light with one soft window-light key, brown-tinted soft-edged shadows, no cold light',
    },
    feelLexicon: [
      { feel: '手作温度', channel: 'surface', promptPhrase: 'painted canvas backgrounds with visible brush direction', avoidWords: ['flat untextured fill'] },
      { feel: '情绪呼吸', channel: 'composition', promptPhrase: 'generous quiet space around a small emotional subject', avoidWords: ['dense clutter'] },
      { feel: '黄昏包裹', channel: 'light', promptPhrase: 'golden-hour glow wrapping organic rounded silhouettes', avoidWords: ['cold blue lighting'] },
    ],
    negativeDiscipline: [
      { avoid: 'flat untextured fills', insteadSay: 'painted canvas texture with visible gouache strokes', severity: 'hard' },
      { avoid: 'hard black shadows', insteadSay: 'soft brown-tinted shadows with blurred watercolor edges', severity: 'hard' },
      { avoid: 'neon saturated colors', insteadSay: 'muted warm palette with coral and sage accents', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：warm cream 画布 #F6E8D6、可见笔触、暖褐阴影、角色 cel 线与背景柔边并存。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the story moment, keep the canvas texture, palette warmth and shadow softness the same。',
    design: `# DESIGN：手作温度叙事（Warm Handmade Storytelling）

## 一、元信息与定位
- id：st-handmade-warmth ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 21）
- 一句话 DNA：画布笔触 + cel 手绘角色的绘本短片感，先有故事才有画面。
- 家族/年代/地域：叙事手绘动画 / 2010s-2020s / 北美精品工作室传统
- 适用：情绪先行的科学故事、公益与健康议题；不适用：高密度数据段、机械拆解段。

## 二、参考源流
- 源流：以「故事驱动」著称的温哥华系精品动画工作室的品牌短片传统，溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：hand-painted cel animation、painted canvas backgrounds、storybook tone。
- 判断基准：背景放大后能看到笔触方向；角色线条干净但边缘有体温。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F6E8D6 | warm cream canvas | 55% |
| 主色 | #4A3F35 | deep walnut | 15% |
| 结构 | #A98467 | hazel earth | 15% |
| 强调一 | #E76F51 | coral | 10% |
| 强调二 | #6B9080 | sage green | 5% |
- 温度：整体暖一度，冷色只允许鼠尾草绿这种被暖化的冷；饱和策略：muted 柔润。
- 渐变政策：禁数字渐变；明暗过渡由笔触疏密与洗染完成。

## 四、光线模型
- 光源模型：黄昏暖环境光包裹 + 单侧窗光式柔主光，光比小。
- 阴影规则：暖褐色、边缘发虚，像湿画法晕开；禁灰黑硬影。
- 特效光政策：可有轻柔逆光轮廓，禁辉光与 lens flare。
- 调色风格名：golden-hour-storybook。

## 五、质感与瑕疵参数
- 主纹理：画布纹理 + 可见笔触（背景永远是「画出来的」）。
- 次纹理：细纸纹颗粒、背景形状的干刷毛边。
- 颗粒等级：1/3（prompt 词：subtle fine grain over painted texture）。
- 瑕疵参数：cel 线条轻微逐帧沸腾（幅度 1px 级）；画布纤维透出平涂色块 3-5%。
- 边缘品质：背景柔画意边缘、角色干净 cel 线；做旧等级：lightly worn。

## 六、形状与线条
- 形状基元：有机曲线，人物比例温和写实，圆润轮廓带轻微不对称。
- 圆角与轮廓：无机械圆角概念——一切曲线出自手腕。
- 描边系统：角色用变宽度手绘线（深褐），背景多为无描边色块。
- 负空间：画面保留 30-40% 安静区域，供情绪呼吸。

## 七、材质媒介宣称
- mediumClaim（逐字）：hand-painted cel animation frame on a textured canvas with warm gouache washes。
- 材质隐喻：光=暖色洗染；水与风=干刷拖笔；记忆=更粗的颗粒与更浅的对比。
- 表面处理：matte，禁一切塑料光泽。

## 八、构图与版式
- 默认景别：中景人物叙事、近景表情、大远景环境定场。
- 视角：平视为主，镜头高度与角色视线齐平。
- 留白：≥30%；主体偏离中心 1/3 处，视线方向留白更多。
- 密度上限：一屏一个情绪事件；背景元素为主体服务不抢戏。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：思源宋体 Medium / 霞鹜文楷（人文手写感）；body：思源黑体。
- 层级：标题 56 / 副题 34 / 正文 24 / 注 17px，行距偏松。
- 图内文字政策：图像生成默认 no text；一切文字由 HTML 层叠加。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
hand-painted 2D animation still, cel-shaded characters with clean confident line work over painted canvas backgrounds, visible gouache brush strokes and subtle fine grain, warm golden-hour ambient light wrapping every shape, soft brown-tinted shadows, coral and sage accents on a cream ground, organic rounded silhouettes with gentle asymmetry, storybook emotional tone, generous breathing room around the hero, human-centered narrative illustration, tactile handcrafted warmth, matte finish

NEGATIVE（内联负面，附加在主体描述之后）：
no flat untextured fills, no neon saturated colors, no hard black shadows, no photorealism, no 3D render look, no vector icon style, no cold blue lighting, no sharp geometric precision, no lens flare, no glossy plastic surfaces, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: warm cream #F6E8D6 canvas, deep walnut #4A3F35 line and type, hazel #A98467 support, coral #E76F51 and sage green #6B9080 accents

- 示例·远景：A child and a grandmother walking through tall painted grass at dusk, tiny against a big warm sky, 接逐字后缀 + 色板行。
- 示例·中景：A young scientist at a wooden desk releasing a paper bird from cupped hands, waist-up view, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of two hands holding a sprouting seedling, brush-textured soil, 接逐字后缀 + 色板行。
- 冲突词黑名单：vector / neon / glossy / futuristic / clinical。

## 十一、动效人格
- 能量：calm；缓动人格：power2.out 入场、sine.inOut 漂浮，动作幅度小而连续。
- 入场：自下升起（ent-rise）与模糊聚焦（ent-blur-focus）。
- 强调：底线描画（emp-underline-draw）与轻脉冲（emp-pulse 幅度下限）。
- 退场：收缩消失（ext-shrink-fade）轻柔版。
- 转场：失焦叠化（trn-defocus-dissolve）、遮罩擦除（trn-wipe-mask 画布色块）；镜头浮动 amb-float-drift 常驻。
- 禁忌：高频弹跳、硬切连打、机械匀速运动。

## 复刻钥匙

- **画布上的绘画证据**：背景放大必须看到笔触方向与画布纤维，纯平涂即失去手作体温。
- **全色板暖一度**：黄昏光比常驻、冷色也要被暖化，冷白光与灰黑硬影即出戏。
- **双边缘品质并存**：角色干净 cel 线 + 背景柔画意边缘，两种边缘缺一不像。

## 十二、验收清单
- [ ] 背景可见笔触与画布纹理（放大 200% 检查）。
- [ ] 全色板偏暖，无荧光色混入。
- [ ] 阴影为暖褐色且边缘发虚。
- [ ] 角色线条干净、背景边缘柔和，两种边缘品质并存。
- [ ] 颗粒等级 1：细腻但可感。
- [ ] 构图留白 ≥30%，情绪有呼吸空间。
- [ ] 无 3D 渲染感、无矢量图标感。
- [ ] 无图内文字乱码。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：主体剪影与情绪姿态依然可读。
`,
    builtIn: true,
  },
  {
    id: 'st-perfect-curve',
    name: '完美曲线极简',
    nameEn: 'Perfect-Curve Minimalism',
    category: '工作室语言',
    description: '极少的形状配极致的缓动——暖白底上一根线、两个色块也能跳出芭蕾。画面为动画曲线服务，克制里全是编排的炫技。',
    suitableFor: '产品原理、抽象概念、信号与网络、品牌宣言、设计方法论',
    palette: {
      bg: '#F4F1EA',
      primary: '#17171B',
      secondary: '#B9B4A7',
      accent: ['#FF7A00', '#23A047'],
    },
    fonts: { display: '思源黑体 Medium / Inter Tight', body: '思源黑体 / Inter' },
    mood: ['克制', '精确', '音乐感', '轻盈'],
    forbidden: ['默认缓动与线性运动（每条曲线都要设计）', '第三种强调色', '装饰性纹理与颗粒', '满版密排（留白是主角）', '写实光影与照片元素'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '编舞级缓动：入场 back.out(1.4) 带预备与超调，元素间用延迟波接力，全片无一处默认 ease',
      entranceStyle: '弹性放大（ent-pop-scale）与方向滑入（ent-slide-fade），前置 2-4% 反向预备',
      transitionStyle: '元素继承（trn-match-carry）让图形跨景变形；整体推移（trn-push）作乐句换段',
      notes: '列表错峰（cho-stagger-list）用径向延迟变体；动静分明——静要全静、动要果断；每个动作三段式完整',
    },
    mediumClaim: 'a precision flat-vector composition with tactile matte 3D moments',
    texture: {
      heroTexture: 'immaculate flat vector surfaces',
      secondary: ['tactile matte clay material for occasional 3D beats'],
      grainLevel: 0,
      grainPromptWord: 'no grain, pristine flat finish',
      edgeQuality: 'razor-sharp geometric edges with uniform stroke weight',
      agingLevel: 'new',
    },
    lighting: {
      model: '2D 段为印刷式平光；3D 乐句用单柔光箱棚光',
      shadow: '2D 无阴影；3D 时刻仅一枚柔和接触影',
      gradeName: 'warm-paper-neutral',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'minimal motion-design frame, a few flawless geometric circles capsules and single-weight paths on a warm off-white ground, two bold accents of vivid orange and forest green, generous negative space over sixty percent, flat print-like light with no cast shadows, occasional tactile matte clay 3D object under one soft studio light, precise Swiss-adjacent layout, animation-first composition built around one elegant arc of movement, pristine flat finish, no texture',
      negativePrompt: 'no film grain, no paper texture, no gradients, no drop shadows in 2D scenes, no third accent color, no decorative clutter, no photorealism, no glossy reflections, no dense layouts, no default-looking stock icons, no text, no watermark',
      paletteLine: 'Palette: warm off-white #F4F1EA ground, near-black #17171B ink, warm gray #B9B4A7 support, vivid orange #FF7A00 and forest green #23A047 accents',
      bannedWords: ['grunge', 'textured', 'ornate', 'busy', 'dramatic'],
    },
    rendering: {
      cssVars: { '--bg': '#F4F1EA', '--primary': '#17171B', '--secondary': '#B9B4A7', '--accent': '#FF7A00', '--accent-2': '#23A047' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '克制而炫技，像一根线在空白舞台上跳完整支芭蕾',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'few flawless shapes on warm off-white, choreographed arc of movement, over sixty percent emptiness',
    },
    temperature: {
      axis: 'neutral',
      register: 'warm-paper-neutral',
      kelvinHint: '',
      promptWords: 'warm off-white ground with two vivid accent collisions',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'pristine print sheet with clay 3D moments',
      imperfection: 'none, zero grain zero misregistration',
      promptWords: 'pristine flat finish, no texture, occasional tactile matte clay object',
    },
    referenceAnchors: [
      { term: 'animation-first minimal design', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出图形化 logo 结尾感，叙事帧需声明 mid-choreography moment' },
      { term: 'Swiss-adjacent layout', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能追加网格线与版式框架元素' },
    ],
    lightingScript: {
      keySource: 'print-flat light, single softbox for 3D beats（2D 平光+3D 单柔光箱）',
      direction: 'non-directional in 2D, top-front for 3D',
      quality: 'flat',
      fillAndShadow: 'zero shadows in 2D, one soft contact shadow under 3D objects',
      rim: 'none',
      atmosphere: 'clean paper void',
      contrastRatio: 'low field contrast, accents pop',
      promptLine: 'flat print-like lighting with no cast shadows, one soft contact shadow only under occasional 3D objects',
    },
    feelLexicon: [
      { feel: '删无可删', channel: 'composition', promptPhrase: 'a few flawless geometric elements where removing any would break the layout', avoidWords: ['busy', 'decorative'] },
      { feel: '编舞感', channel: 'composition', promptPhrase: 'one elegant arc of movement organizing the whole frame', avoidWords: ['static grid dump'] },
      { feel: '双色对撞', channel: 'color', promptPhrase: 'vivid orange and forest green accents on warm off-white', avoidWords: ['third accent color', 'rainbow'] },
    ],
    negativeDiscipline: [
      { avoid: 'default-looking stock icons', insteadSay: 'flawless custom circles capsules and single-weight paths', severity: 'hard' },
      { avoid: 'film grain and texture', insteadSay: 'pristine flat vector finish', severity: 'hard' },
      { avoid: 'third accent color', insteadSay: 'orange and green as the only two accents', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：warm off-white #F4F1EA 底、双强调色橙绿、留白 ≥60%、等宽描边统一圆角。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the choreography subject, keep the emptiness ratio and two-accent discipline the same。',
    design: `# DESIGN：完美曲线极简（Perfect-Curve Minimalism）

## 一、元信息与定位
- id：st-perfect-curve ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 22）
- 一句话 DNA：极少的形状 + 极致的缓动，动画曲线本身就是内容。
- 家族/年代/地域：动效优先极简主义 / 2020s / 温哥华-国际线上工作室谱系
- 适用：抽象概念（信号/网络/平衡）、产品原理、宣言片；不适用：需要大量具象场景或人物叙事的题材。

## 二、参考源流
- 源流：以「追求完美动画曲线」著称的小型精品动效团队及其 2D/3D 融合实验短片，溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：animation-first minimal design、precise easing choreography、Swiss-adjacent layout。
- 判断基准：删掉任何一个元素都会破坏构图——元素少到不可再减。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F4F1EA | warm off-white | 60% |
| 主色 | #17171B | near-black ink | 15% |
| 结构 | #B9B4A7 | warm gray | 10% |
| 强调一 | #FF7A00 | vivid orange | 10% |
| 强调二 | #23A047 | forest green | 5% |
- 温度：中性偏暖；饱和策略：底色低饱和，双强调色高饱和对撞。
- 渐变政策：禁止；色彩只以纯色块出现。

## 四、光线模型
- 光源模型：2D 段无光照概念（印刷平光）；3D 乐句单柔光箱。
- 阴影规则：2D 段零阴影；3D 物体只有一枚柔接触影。
- 特效光政策：全禁——发光、辉光、光斑都不属于这个世界。
- 调色风格名：warm-paper-neutral。

## 五、质感与瑕疵参数
- 主纹理：无瑕矢量平面（质感立场是「没有质感」）。
- 次纹理：偶发 3D 乐句用哑光黏土/塑胶触感材质。
- 颗粒等级：0/3（prompt 词：no grain, pristine flat finish）。
- 瑕疵参数：套准偏移 0、纸纹 0、噪点 0%。
- 边缘品质：锐利几何边缘、描边等宽；做旧等级：new。

## 六、形状与线条
- 形状基元：正圆、胶囊、单权重路径线——几何纯度极高。
- 圆角与轮廓：圆角只出现在胶囊与端点，半径全局统一。
- 描边系统：等宽描边（2-3px 级），颜色取主色或强调色，无抖动。
- 负空间：≥60%，留白是画面的第一主角。

## 七、材质媒介宣称
- mediumClaim（逐字）：a precision flat-vector composition with tactile matte 3D moments。
- 材质隐喻：信号=沿路径滑行的圆点；网络=细线与节点；平衡=对称构图里的一次偏移。
- 表面处理：matte；3D 物体像手办黏土，禁反光。

## 八、构图与版式
- 默认景别：图形舞台全景、单元素特写、双元素对话构图。
- 视角：正视平面为主；3D 乐句用浅透视正机位。
- 留白：≥60%；主体常置于网格交点而非几何中心。
- 密度上限：一屏 ≤3 个表演元素。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：思源黑体 Medium / Inter Tight，小字号大留白；body：思源黑体。
- 层级：标题 48 / 正文 24 / 注 16px——字是配角，字号克制。
- 图内文字政策：图像生成默认 no text；文字由 HTML 层排版。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
minimal motion-design frame, a few flawless geometric circles capsules and single-weight paths on a warm off-white ground, two bold accents of vivid orange and forest green, generous negative space over sixty percent, flat print-like light with no cast shadows, occasional tactile matte clay 3D object under one soft studio light, precise Swiss-adjacent layout, animation-first composition built around one elegant arc of movement, pristine flat finish, no texture

NEGATIVE（内联负面，附加在主体描述之后）：
no film grain, no paper texture, no gradients, no drop shadows in 2D scenes, no third accent color, no decorative clutter, no photorealism, no glossy reflections, no dense layouts, no default-looking stock icons, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: warm off-white #F4F1EA ground, near-black #17171B ink, warm gray #B9B4A7 support, vivid orange #FF7A00 and forest green #23A047 accents

- 示例·远景：A single orange circle rolling along a long thin black path across an empty field of off-white, 接逐字后缀 + 色板行。
- 示例·中景：Two capsules exchanging a small green dot between them like a signal, 接逐字后缀 + 色板行。
- 示例·特写：Extreme close-up of a matte clay sphere resting at the end of a drawn path, one soft contact shadow, 接逐字后缀 + 色板行。
- 冲突词黑名单：grunge / textured / ornate / busy / dramatic。

## 十一、动效人格
- 能量：medium；缓动人格：back.out(1.4) 带预备-超调-回弹三段式，无默认 ease。
- 入场：弹性放大（ent-pop-scale）与方向滑入（ent-slide-fade）。
- 强调：脉冲缩放（emp-pulse）单次；数字跳动（emp-count-up）用于读数。
- 退场：加速滑出（ext-slide-accel），比入场快 40%。
- 转场：元素继承（trn-match-carry）图形跨景变形；整体推移（trn-push）换乐句；编排靠列表错峰（cho-stagger-list）径向延迟。
- 禁忌：linear 运动、装饰性常驻动效、两个主角同时表演。

## 复刻钥匙

- **元素少到不可再减**：一屏 ≤3 个表演元素、删掉任何一个都破坏构图——多余装饰即失格。
- **留白 ≥60%**：暖白空场是第一主角，画面为一条优雅的运动弧线服务。
- **橙绿双强调对撞**：低饱和底上只有两个高饱和强调色，第三色出现即散架。

## 十二、验收清单
- [ ] 一屏表演元素 ≤3 个，删无可删。
- [ ] 留白 ≥60%。
- [ ] 只有橙、绿两个强调色，无第三色。
- [ ] 零颗粒、零渐变、零投影（3D 乐句接触影除外）。
- [ ] 描边等宽且圆角半径统一。
- [ ] 3D 物体是哑光触感材质，无高反光。
- [ ] 构图对齐隐形网格，主体在网格交点。
- [ ] 无图内文字。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：构图重心与强调色焦点清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-candy-vignette',
    name: '糖果几何小剧场',
    nameEn: 'Candy Geometric Vignettes',
    category: '工作室语言',
    description: '把产品界面抽象成糖果色几何道具的小剧场：圆角卡片翻转成信封、豆豆眼小人穿场表演——严肃功能被演成轻喜剧折子戏。',
    suitableFor: '互联网产品原理、数字安全、效率工具、SaaS 功能科普',
    palette: {
      bg: '#F9F4EF',
      primary: '#22223B',
      secondary: '#4EA8DE',
      accent: ['#FF6B6B', '#FFC94D'],
    },
    fonts: { display: '思源黑体 Bold / 阿里巴巴普惠体 Round', body: '思源黑体 / Noto Sans SC' },
    mood: ['轻快', '玩具感', '幽默', '亲和'],
    forbidden: ['真实 UI 截图直接入画（界面必须道具化重绘）', '写实光影与柔和长投影（投影是错位色块）', '圆角半径混用（全局统一且偏大）', '深暗底色（世界是米白明亮的）', '复杂渐变'],
    motionDefaults: {
      energy: 'high',
      easePersona: '轻喜剧节奏：back.out(1.7) 弹性 pop 是默认入场，动作短促干脆，落点卡在笑点上',
      entranceStyle: '弹性放大（ent-pop-scale）为绝对主食；卡片道具自下升起（ent-rise）带轻回弹',
      transitionStyle: '元素继承（trn-match-carry）道具变形串场（卡片翻转成信封）；整体推移（trn-push）换幕',
      notes: '道具化 UI 参与表演而非展示；错位色块影随动作同步位移；每 3-5 秒一个小包袱，列表错峰（cho-stagger-list）常用',
    },
    mediumClaim: 'a flat candy-colored vector vignette with offset color-block shadows',
    texture: {
      heroTexture: 'clean flat vector fills',
      secondary: ['occasional soft grain inside shadow blocks'],
      grainLevel: 1,
      grainPromptWord: 'faint grain only inside shadow blocks',
      edgeQuality: 'crisp rounded-corner edges, uniform large radius',
      agingLevel: 'new',
    },
    lighting: {
      model: '印刷式平光，无真实光源',
      shadow: '错位色块假投影：形状向右下偏移 8-16px 的实色块，不模糊',
      gradeName: 'candy-flat-pop',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'playful flat vector vignette, candy palette of sky blue coral red and butter yellow on a warm cream stage, rounded UI cards reimagined as toy props, simple dot-eye characters with capsule bodies, offset solid color-block shadows instead of soft shadows, uniform oversized corner radius, flat print-like light, cheerful product-explainer theater, bouncy poses frozen mid-action, faint grain only inside shadow blocks, clean crisp edges, generous stage space around the props',
      negativePrompt: 'no realistic UI screenshots, no soft blurred drop shadows, no gradients, no dark background, no photorealism, no 3D render, no outlines thicker than fills, no tiny cluttered details, no corporate stock style, no metallic surfaces, no text, no watermark',
      paletteLine: 'Palette: warm cream #F9F4EF stage, deep indigo #22223B ink, sky blue #4EA8DE, coral red #FF6B6B, butter yellow #FFC94D',
      bannedWords: ['photorealistic', 'gradient', 'dark mode', 'corporate', 'skeuomorphic'],
    },
    rendering: {
      cssVars: { '--bg': '#F9F4EF', '--primary': '#22223B', '--secondary': '#4EA8DE', '--accent': '#FF6B6B', '--accent-2': '#FFC94D' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '轻快而亲和，像一盒被摆成小剧场的糖果色积木玩具',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'candy-colored UI props on cream stage, dot-eye performers, offset color-block shadows',
    },
    temperature: {
      axis: 'warm',
      register: 'candy-bright',
      kelvinHint: '',
      promptWords: 'warm cream stage balanced by sky-blue coolness and coral warmth',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth toy block surface',
      imperfection: 'faint grain only inside shadow blocks',
      promptWords: 'clean flat vector fills, faint grain inside shadow blocks only',
    },
    referenceAnchors: [
      { term: 'playful geometric product vignette', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出真实 UI 文本与按钮字样，需声明假文字为抽象横线' },
      { term: 'toy-like UI props', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '可能追加手机壳/电脑外框等硬件道具' },
    ],
    lightingScript: {
      keySource: 'print-flat stage light（印刷平光）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'offset solid color-block shadows shifted 8-16px, never blurred',
      rim: 'none',
      atmosphere: 'bright toy stage',
      contrastRatio: 'high candy saturation on cream',
      promptLine: 'flat print-like light, offset solid color-block shadows instead of soft shadows, bright cream stage',
    },
    feelLexicon: [
      { feel: 'UI 道具化', channel: 'composition', promptPhrase: 'rounded UI cards reimagined as holdable toy props', avoidWords: ['realistic screenshot'] },
      { feel: '轻喜剧节拍', channel: 'combo', promptPhrase: 'dot-eye characters frozen mid-action at the comedic beat', avoidWords: ['static lineup'] },
      { feel: '糖果平涂', channel: 'color', promptPhrase: 'candy palette of sky blue coral and butter yellow in solid fills', avoidWords: ['gradient', 'muted'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic UI screenshots', insteadSay: 'toy-prop UI cards with abstract dash lines as fake text', severity: 'hard' },
      { avoid: 'soft blurred drop shadows', insteadSay: 'offset solid color-block shadows shifted 8-16px', severity: 'hard' },
      { avoid: 'dark background', insteadSay: 'warm cream stage #F9F4EF', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：warm cream 舞台 #F9F4EF、错位色块影、全局统一大圆角、豆豆眼胶囊角色。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the prop and gag, keep the corner radius family, shadow offset and candy palette the same。',
    design: `# DESIGN：糖果几何小剧场（Candy Geometric Vignettes）

## 一、元信息与定位
- id：st-candy-vignette ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 23）
- 一句话 DNA：UI 道具化 + 糖果色几何小剧场，功能科普演成轻喜剧。
- 家族/年代/地域：产品动效插画 / 2015-2020s / 波特兰-旧金山产品动画圈
- 适用：互联网产品、数字安全、效率工具；不适用：庄重议题、暗色科技氛围。

## 二、参考源流
- 源流：以产品小剧场闻名的美系动效小团队为大型互联网品牌做的功能短片（密码管理器、营销 SaaS 一类案例），溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：playful geometric product vignette、toy-like UI props、dot-eye characters。
- 判断基准：UI 元素看起来「能拿在手里玩」，而不是屏幕截图。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F9F4EF | warm cream stage | 50% |
| 主色 | #22223B | deep indigo ink | 15% |
| 结构 | #4EA8DE | sky blue | 15% |
| 强调一 | #FF6B6B | coral red | 12% |
| 强调二 | #FFC94D | butter yellow | 8% |
- 温度：明亮暖底 + 清爽冷蓝平衡；饱和策略：糖果高饱和平涂。
- 渐变政策：禁止；色彩只以实色块出现。

## 四、光线模型
- 光源模型：印刷式平光，无真实光源与高光。
- 阴影规则：错位色块假投影——形状复制一份填实色（深一档或撞色），向右下偏移 8-16px，禁模糊。
- 特效光政策：全禁。
- 调色风格名：candy-flat-pop。

## 五、质感与瑕疵参数
- 主纹理：干净矢量平涂。
- 次纹理：阴影色块内允许极轻颗粒（只在影内，不上主形）。
- 颗粒等级：1/3（prompt 词：faint grain only inside shadow blocks）。
- 瑕疵参数：套准偏移 0；影内颗粒 4-6%；其余区域零噪点。
- 边缘品质：锐利圆角边缘、半径全局统一偏大；做旧等级：new。

## 六、形状与线条
- 形状基元：大圆角矩形卡片、胶囊、正圆；角色=胶囊身体+豆豆眼。
- 圆角与轮廓：全局一个大半径家族（卡片 24px 级、按钮 12px 级同比例）。
- 描边系统：默认无描边；需要时用主色细线（2px）且全局等宽。
- 负空间：舞台四周留 25-35% 空场，道具不贴边。

## 七、材质媒介宣称
- mediumClaim（逐字）：a flat candy-colored vector vignette with offset color-block shadows。
- 材质隐喻：数据=飞行的小圆点；安全=盾牌/锁道具化；消息=信封与纸飞机。
- 表面处理：matte 平涂，禁塑料高光。

## 八、构图与版式
- 默认景别：舞台全景（道具群）、中景（角色+道具互动）、特写（单道具变形瞬间）。
- 视角：正面舞台视角，轻微俯视 ≤10°。
- 留白：25-35%；主道具居中偏左，配角在视线动线上。
- 密度上限：一屏 1 个主道具 + ≤2 个配角。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：思源黑体 Bold / 阿里巴巴普惠体 Round（圆润亲和）；body：思源黑体。
- 层级：标题 56 / 副题 32 / 正文 22px；标签文字可做进卡片道具。
- 图内文字政策：图像生成默认 no text；卡片上的假文字用抽象横线代替。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
playful flat vector vignette, candy palette of sky blue coral red and butter yellow on a warm cream stage, rounded UI cards reimagined as toy props, simple dot-eye characters with capsule bodies, offset solid color-block shadows instead of soft shadows, uniform oversized corner radius, flat print-like light, cheerful product-explainer theater, bouncy poses frozen mid-action, faint grain only inside shadow blocks, clean crisp edges, generous stage space around the props

NEGATIVE（内联负面，附加在主体描述之后）：
no realistic UI screenshots, no soft blurred drop shadows, no gradients, no dark background, no photorealism, no 3D render, no outlines thicker than fills, no tiny cluttered details, no corporate stock style, no metallic surfaces, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: warm cream #F9F4EF stage, deep indigo #22223B ink, sky blue #4EA8DE, coral red #FF6B6B, butter yellow #FFC94D

- 示例·远景：A tiny stage full of rounded card props arranged like a toy city, one dot-eye character walking between them, 接逐字后缀 + 色板行。
- 示例·中景：A dot-eye character flipping a rounded card that folds into an envelope, abstract dash lines as fake text, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of a padlock prop popping open above a candy-colored card, offset yellow shadow block, 接逐字后缀 + 色板行。
- 冲突词黑名单：photorealistic / gradient / dark mode / corporate / skeuomorphic。

## 十一、动效人格
- 能量：high；缓动人格：back.out(1.7) 弹性 pop 默认，短促干脆，落点即笑点。
- 入场：弹性放大（ent-pop-scale）主食；道具自下升起（ent-rise）带一次回弹。
- 强调：脉冲缩放（emp-pulse）与关键词强调（txt-keyword-pop）。
- 退场：收缩消失（ext-shrink-fade），道具「啵」地一下收走。
- 转场：元素继承（trn-match-carry）道具变形串场；整体推移（trn-push）换幕；群组用列表错峰（cho-stagger-list）。
- 禁忌：叠化、缓慢漂移、超过 0.8s 的长动作。

## 复刻钥匙

- **UI 道具化**：界面元素重绘成「能拿在手里玩」的玩具道具，真实截图直接入画即失格。
- **错位色块假投影**：投影是向右下偏移 8-16px 的实色块、禁模糊——柔投影即出戏。
- **全局统一大圆角**：卡片按钮同比例一个大半径家族，圆角混用立即散架。

## 十二、验收清单
- [ ] UI 元素全部道具化重绘，无截图感。
- [ ] 投影全部是错位实色块，无模糊投影。
- [ ] 圆角半径全局统一且偏大。
- [ ] 五色齐全且高饱和平涂，无渐变。
- [ ] 角色是豆豆眼+胶囊体，表情靠姿态。
- [ ] 颗粒只出现在影块内。
- [ ] 舞台留白 25-35%，道具不贴边。
- [ ] 无图内真实文字，假文字为横线。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：主道具与角色剪影清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-retro-print-bounce',
    name: '复古印刷弹跳',
    nameEn: 'Textured Retro Bounce',
    category: '工作室语言',
    description: '丝网印刷套色 + 满屏呼吸的颗粒噪点，粗壮圆润的角色弹跳起来像胶版画活了——复古手作气质里全是欢脱的能量。',
    suitableFor: '生活科学、健康习惯、消费品原理、轻松盘点',
    palette: {
      bg: '#F5E9CF',
      primary: '#2B2B2B',
      secondary: '#E3B23C',
      accent: ['#C6472E', '#3E8989'],
    },
    fonts: { display: '站酷庆科黄油体 / 优设标题黑', body: '思源黑体 / Noto Sans SC' },
    mood: ['复古', '欢脱', '手作', '颗粒'],
    forbidden: ['干净无颗粒的平涂（肌理是主角）', '超过 5 个套色（色数即纪律）', '写实渲染与照片元素', '精确对位的套色（错位 1-3px 是灵魂）', '纤细优雅的角色比例（必须粗壮圆润）'],
    motionDefaults: {
      energy: 'high',
      easePersona: '胶版画的嗨劲：back.out(2) 大弹性 squash&stretch 做过头一点才对味，节奏跟着音乐走',
      entranceStyle: '弹性放大（ent-pop-scale）过冲上限用满；角色自下升起（ent-rise）带 squash 预备',
      transitionStyle: '遮罩擦除（trn-wipe-mask，套色色块扫过）与硬切（trn-hard-cut）卡节拍',
      notes: '逐帧烟雾水花点缀动作峰值；动作可循环 loop 化；颗粒常驻呼吸，squash 幅度可到 8-10%（本风格人格豁免）',
    },
    mediumClaim: 'a screen-printed animation still with heavy grain and misregistered ink layers on cream paper',
    texture: {
      heroTexture: 'heavy grain and noise filling every flat color',
      secondary: ['paper fiber texture', 'dry-brush cel line edges'],
      grainLevel: 3,
      grainPromptWord: 'heavy coarse grain, like vintage screen-print posters',
      edgeQuality: 'hand-drawn cel lines with confident wobble',
      agingLevel: 'aged',
    },
    lighting: {
      model: '印刷平光；明暗靠油墨深浅两档色阶',
      shadow: '第二油墨色的实色块阴影，允许 1-3px 套印错位',
      gradeName: 'riso-four-ink-warm',
    },
    eraArtifacts: ['套印错位 1-3px（大色块边缘可见第二色露边）', '油墨不均匀的印压深浅', '纸张纤维毛边'],
    promptKit: {
      styleSuffix: 'retro screen-print style animation frame, heavy coarse grain and noise texture filling every flat color, mustard brick-red and lake-teal ink layers slightly misregistered on cream uncoated paper, chunky huggable cartoon characters with confident hand-drawn cel lines, exaggerated bouncy poses frozen mid-squash, flat printed light with second-ink solid shadows, paper fiber texture, four-ink limited palette, vintage print poster energy, playful handcrafted warmth, no smooth surfaces anywhere',
      negativePrompt: 'no clean flat digital fills, no smooth gradients, no photorealism, no 3D render, no glossy highlights, no thin elegant characters, no perfectly aligned color layers, no pure white background, no neon colors, no soft blurred shadows, no text, no watermark',
      paletteLine: 'Palette: cream paper #F5E9CF, charcoal ink #2B2B2B, mustard #E3B23C, brick red #C6472E, lake teal #3E8989',
      bannedWords: ['sleek', 'polished', 'glossy', 'pristine', 'minimal'],
    },
    rendering: {
      cssVars: { '--bg': '#F5E9CF', '--primary': '#2B2B2B', '--secondary': '#E3B23C', '--accent': '#C6472E', '--accent-2': '#3E8989' },
      grainOverlayOpacity: 0.18,
      halftone: true,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '欢脱而怀旧，像六十年代丝网海报里的胖角色蹦了出来',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'heavy grain screen-print inks, chunky characters mid-squash, misregistered vintage poster energy',
    },
    temperature: {
      axis: 'warm',
      register: 'riso-vintage-warm',
      kelvinHint: '',
      promptWords: 'warm cream paper with mustard and brick-red inks, lake teal as the single cool',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'inked uncoated poster paper',
      imperfection: 'heavy coarse grain, 1-3px ink misregistration, uneven press pressure',
      promptWords: 'heavy coarse grain like vintage screen-print posters, visible misregistered ink layers',
    },
    referenceAnchors: [
      { term: 'retro screen-print animation', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '易带出海报边框与标题字块，无字帧需声明 no text' },
      { term: '1960s-70s silkscreen poster', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加年代排版元素与旧广告版式' },
    ],
    lightingScript: {
      keySource: 'flat printed light（印刷平光）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'second-ink solid shadow blocks with 1-3px misregistration',
      rim: 'none, highlights punched out as paper color',
      atmosphere: 'inky print-shop air',
      contrastRatio: 'two-step ink value contrast',
      promptLine: 'flat printed lighting, second-ink solid shadows with misregistration, highlights as paper cutouts',
    },
    feelLexicon: [
      { feel: '颗粒呼吸', channel: 'surface', promptPhrase: 'heavy grain and noise texture filling every flat color', avoidWords: ['clean flat fill', 'smooth'] },
      { feel: '胖角色欢脱', channel: 'composition', promptPhrase: 'chunky huggable characters frozen mid-squash bounce', avoidWords: ['thin elegant proportions'] },
      { feel: '套色错位', channel: 'surface', promptPhrase: 'ink layers slightly misregistered at color-block edges', avoidWords: ['perfectly aligned layers'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean flat digital fills', insteadSay: 'grain-filled ink layers on uncoated paper', severity: 'hard' },
      { avoid: 'smooth gradients', insteadSay: 'grain-density and halftone transitions between ink tones', severity: 'hard' },
      { avoid: 'thin elegant characters', insteadSay: 'chunky huggable rounded characters', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：cream 纸底 #F5E9CF、四油墨限色、满屏颗粒、套印错位 1-3px。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the character action, keep the ink palette, grain density and misregistration the same。',
    design: `# DESIGN：复古印刷弹跳（Textured Retro Bounce）

## 一、元信息与定位
- id：st-retro-print-bounce ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 24）
- 一句话 DNA：riso 套色 + 满屏颗粒，粗壮角色弹跳如胶版画复活。
- 家族/年代/地域：印刷复古动画 / 底特律-独立工作室谱系 / 复刻 1960-70s 丝网海报
- 适用：生活科学、健康、消费品等轻松题材；不适用：精密数据、庄重叙事。

## 二、参考源流
- 源流：以「手工缝制感」商业动画出名的美系小工作室（电商会员宣传片、cel 与 3D 混搭实验短片一类），溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：retro screen-print animation、misregistered ink layers、chunky huggable characters。
- 判断基准：任何一块平涂放大后都必须有颗粒在呼吸。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F5E9CF | cream uncoated paper | 45% |
| 主色 | #2B2B2B | charcoal ink | 20% |
| 结构 | #E3B23C | mustard | 15% |
| 强调一 | #C6472E | brick red | 12% |
| 强调二 | #3E8989 | lake teal | 8% |
- 温度：整体暖复古，湖青是唯一冷色；饱和策略：riso 油墨中饱和，禁荧光。
- 渐变政策：禁平滑渐变；过渡一律用颗粒密度或网点。

## 四、光线模型
- 光源模型：印刷平光，无写实光源；明暗=油墨两档深浅。
- 阴影规则：第二油墨色实色块，允许 1-3px 套印错位；禁柔和模糊投影。
- 特效光政策：禁辉光；高光用纸色镂空表达。
- 调色风格名：riso-four-ink-warm。

## 五、质感与瑕疵参数
- 主纹理：重颗粒噪点填满每一块平涂（heavy coarse grain）。
- 次纹理：纸张纤维、cel 线条的干刷边缘。
- 颗粒等级：3/3（prompt 词：heavy coarse grain, like vintage screen-print posters）。
- 瑕疵参数：套准偏移 1-3px（大色块边缘露第二色）；油墨印压不均；噪点覆盖 15-20%。
- 边缘品质：手绘 cel 线带自信抖动；做旧等级：aged。

## 六、形状与线条
- 形状基元：粗壮圆润的角色（frumpy huggable）、有机 blob、圆头四肢。
- 圆角与轮廓：一切圆润无锐角；轮廓靠炭黑手绘线。
- 描边系统：4-6px 手绘抖动线，转角允许出头。
- 负空间：留白 20-30%——比极简风满，但每屏仍只有一个主事件。

## 七、材质媒介宣称
- mediumClaim（逐字）：a screen-printed animation still with heavy grain and misregistered ink layers on cream paper。
- 材质隐喻：烟雾水花=逐帧手绘形状；速度=拉长的 smear 形变；开心=弹过头的 squash。
- 表面处理：matte 纸面，禁一切光泽。

## 八、构图与版式
- 默认景别：角色全身中景、动作特写、海报式满版构图。
- 视角：平视正面舞台。
- 留白：20-30%；角色动作朝向一侧留出运动空间。
- 密度上限：一屏 1 个角色主事件 + 2-3 个逐帧点缀。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：站酷庆科黄油体 / 优设标题黑（粗圆展示体）；body：思源黑体。
- 层级：标题 64 / 副题 36 / 正文 24px；标题可做套色错位效果。
- 图内文字政策：图像生成默认 no text；文字由 HTML 层加套色错位样式。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
retro screen-print style animation frame, heavy coarse grain and noise texture filling every flat color, mustard brick-red and lake-teal ink layers slightly misregistered on cream uncoated paper, chunky huggable cartoon characters with confident hand-drawn cel lines, exaggerated bouncy poses frozen mid-squash, flat printed light with second-ink solid shadows, paper fiber texture, four-ink limited palette, vintage print poster energy, playful handcrafted warmth, no smooth surfaces anywhere

NEGATIVE（内联负面，附加在主体描述之后）：
no clean flat digital fills, no smooth gradients, no photorealism, no 3D render, no glossy highlights, no thin elegant characters, no perfectly aligned color layers, no pure white background, no neon colors, no soft blurred shadows, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: cream paper #F5E9CF, charcoal ink #2B2B2B, mustard #E3B23C, brick red #C6472E, lake teal #3E8989

- 示例·远景：A chunky round character bouncing across a screen-printed park, frame-by-frame smoke puffs trailing behind, 接逐字后缀 + 色板行。
- 示例·中景：A huggable character mid-squash landing on a giant mustard cushion, ink layers visibly offset at the edges, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of two chunky hands catching a brick-red ball, heavy grain breathing inside every color, 接逐字后缀 + 色板行。
- 冲突词黑名单：sleek / polished / glossy / pristine / minimal。

## 十一、动效人格
- 能量：high；缓动人格：back.out(2) 大弹性，squash&stretch 做过头一点才对味。
- 入场：弹性放大（ent-pop-scale）过冲用满；自下升起（ent-rise）带 squash 预备。
- 强调：脉冲缩放（emp-pulse）与冲击抖动（emp-shake，配额内用在最重笑点）。
- 退场：加速滑出（ext-slide-accel）带 smear 拖影。
- 转场：遮罩擦除（trn-wipe-mask 套色色块）与硬切（trn-hard-cut）卡节拍。
- 禁忌：优雅缓慢的漂移、无颗粒的干净帧、精确机械运动。

## 复刻钥匙

- **每块平涂都有颗粒在呼吸**：满屏重颗粒是主角，干净数字平涂即失去胶版画生命。
- **套印错位 1-3px**：大色块边缘露出第二色是灵魂，精确对位反而失真。
- **粗壮圆润角色+过头弹性**：frumpy huggable 体型配 squash 做过头一点，纤细优雅即出戏。

## 十二、验收清单
- [ ] 每块平涂内都有可见颗粒（放大检查）。
- [ ] 套印错位 1-3px 在大色块边缘可见。
- [ ] 色数 ≤5（含纸色），无第六色混入。
- [ ] 角色粗壮圆润，无纤细比例。
- [ ] 阴影是第二油墨实色块。
- [ ] cel 线条有手绘抖动，4-6px 粗。
- [ ] 无平滑渐变、无光泽高光。
- [ ] 纸色背景非纯白。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：角色动势与主色块分布清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-deadpan-loop',
    name: '呆萌循环小品',
    nameEn: 'Deadpan Looping Characters',
    category: '工作室语言',
    description: '纯白底上的极简小人面无表情地陷入荒诞循环——用一格幽默替十句解说，永远讲不完的小故事。',
    suitableFor: '行为心理、日常冷知识、软件功能演示、开场 sting、循环动图',
    palette: {
      bg: '#FFFFFF',
      primary: '#1F2937',
      secondary: '#3B82F6',
      accent: ['#FF5C5C', '#FFB800'],
    },
    fonts: { display: '思源黑体 Bold / MiSans', body: '思源黑体 / MiSans' },
    mood: ['冷面', '荒诞', '简洁', '循环'],
    forbidden: ['任何纹理颗粒（造型和时机是全部武器）', '复杂表情（表演靠停顿不靠五官）', '背景装饰元素（纯白即舞台）', '一个循环里塞两个动词', '渐变与投影'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '喜剧节拍器：power3.out 干脆入位，动作与停顿（beat）交替，停顿本身就是包袱',
      entranceStyle: '方向滑入（ent-slide-fade）与弹性放大（ent-pop-scale）小幅版；角色走进画面比出现更常用',
      transitionStyle: '硬切（trn-hard-cut）为主；循环内部无转场概念，循环点藏进剧情',
      notes: '无缝循环是本体：loop 点必须被剧情伪装；每个循环只讲一个动词；喜剧停顿 0.3-0.6s 精确卡拍',
    },
    mediumClaim: 'a zero-texture flat vector character vignette on pure white',
    texture: {
      heroTexture: 'none, absolutely flat vector',
      secondary: [],
      grainLevel: 0,
      grainPromptWord: 'no grain, flat digital purity',
      edgeQuality: 'uniform medium outlines with rounded caps',
      agingLevel: 'new',
    },
    lighting: {
      model: '无光照概念，纯平面',
      shadow: '无阴影；必要时脚下一条极简灰色椭圆示意',
      gradeName: 'pure-white-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'minimal flat vector character vignette, one simple figure with a deadpan dot-eye face on a pure white empty background, big rounded body with short limbs, uniform medium dark outlines with rounded caps, primary color accents of blue red and yellow used sparingly, zero texture zero gradient zero shadow, absurd everyday situation frozen at its comedic beat, seamless-loop micro-story staging, distilled playful design, generous emptiness around the figure',
      negativePrompt: 'no texture, no grain, no gradients, no drop shadows, no background scenery, no detailed facial features, no photorealism, no 3D render, no busy composition, no decorative props beyond the single gag object, no text, no watermark',
      paletteLine: 'Palette: pure white #FFFFFF, graphite #1F2937 outlines, blue #3B82F6, red #FF5C5C, yellow #FFB800 accents',
      bannedWords: ['detailed', 'realistic', 'textured', 'dramatic', 'epic'],
    },
    rendering: {
      cssVars: { '--bg': '#FFFFFF', '--primary': '#1F2937', '--secondary': '#3B82F6', '--accent': '#FF5C5C', '--accent-2': '#FFB800' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '冷面而好笑，像一个永远走不出白纸的小人默剧',
      priceFeel: 'playful-cheap',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'one deadpan figure on pure white, absurd loop staging, comedic pause distilled',
    },
    temperature: {
      axis: 'neutral',
      register: 'white-stage-neutral',
      kelvinHint: '',
      promptWords: 'pure white emptiness with sparing primary color accents',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'absolute flat digital plane',
      imperfection: 'none, zero texture as a stance',
      promptWords: 'no grain, flat digital purity, zero texture',
    },
    referenceAnchors: [
      { term: 'minimal character loop', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出多角色群像，需声明 one figure only' },
      { term: 'seamless GIF micro-story', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加循环箭头等符号元素' },
    ],
    lightingScript: {
      keySource: 'none: absolute flat plane（无光照概念）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'no shadows, a 10% gray ellipse underfoot only when needed',
      rim: 'none',
      atmosphere: 'pure white void',
      contrastRatio: 'high figure-to-white contrast',
      promptLine: 'no lighting concept, flat pure-white stage, optional faint gray ellipse underfoot',
    },
    feelLexicon: [
      { feel: '冷面荒诞', channel: 'composition', promptPhrase: 'a deadpan dot-eye figure caught in an absurd everyday situation', avoidWords: ['detailed expression', 'dramatic'] },
      { feel: '一格幽默', channel: 'composition', promptPhrase: 'one figure plus one gag object, nothing else on stage', avoidWords: ['busy scene', 'props pile'] },
      { feel: '喜剧停顿', channel: 'combo', promptPhrase: 'pose frozen exactly at the comedic beat', avoidWords: ['mid-blur action'] },
    ],
    negativeDiscipline: [
      { avoid: 'texture and grain', insteadSay: 'absolutely flat vector purity', severity: 'hard' },
      { avoid: 'background scenery', insteadSay: 'pure white empty stage', severity: 'hard' },
      { avoid: 'detailed facial features', insteadSay: 'deadpan dot-eye face, acting through posture', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：纯白底、1 角色+≤1 道具、3-4px 等宽石墨描边、三原色点缀 ≤15%。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the gag situation, keep the figure design, outline weight and white stage the same。',
    design: `# DESIGN：呆萌循环小品（Deadpan Looping Characters）

## 一、元信息与定位
- id：st-deadpan-loop ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 25）
- 一句话 DNA：纯白底极简小人的荒诞无缝循环，一格幽默胜十句解说。
- 家族/年代/地域：角色小品动画 / 2010s-2020s / 伦敦独立动画与循环 GIF 文化
- 适用：行为心理、冷知识、功能演示、开场 sting；不适用：宏大叙事、数据密集段。

## 二、参考源流
- 源流：伦敦系角色动画工作室的品牌小品与「每日一循环」独立 GIF 创作传统，溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：minimal character loop、deadpan dot-eye figure、seamless micro-story。
- 判断基准：画面元素少到「一个角色+一个道具」，但姿态精确到能读出剧情。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #FFFFFF | pure white | 70% |
| 主色 | #1F2937 | graphite outline | 15% |
| 结构 | #3B82F6 | primary blue | 6% |
| 强调一 | #FF5C5C | primary red | 5% |
| 强调二 | #FFB800 | primary yellow | 4% |
- 温度：中性明亮；饱和策略：原色级三色点缀，用量吝啬。
- 渐变政策：禁止。本风格唯一豁免纯白底（留白即舞台）。

## 四、光线模型
- 光源模型：无光照概念，绝对平面。
- 阴影规则：无阴影；落地感必要时用一条 10% 灰椭圆。
- 特效光政策：全禁。
- 调色风格名：pure-white-flat。

## 五、质感与瑕疵参数
- 主纹理：无——零纹理是立场，武器只有造型与时机。
- 次纹理：无。
- 颗粒等级：0/3（prompt 词：no grain, flat digital purity）。
- 瑕疵参数：套准偏移 0、纸纹 0、噪点 0%。
- 边缘品质：等宽中等描边、圆头端点；做旧等级：new。

## 六、形状与线条
- 形状基元：大身子小短腿的极简角色、符号化道具（一把伞=一条弧+一根棍）。
- 圆角与轮廓：一切圆润；角色轮廓一笔能画完。
- 描边系统：3-4px 等宽描边，颜色统一石墨深灰，无抖动。
- 负空间：≥60%，纯白空场是喜剧的呼吸。

## 七、材质媒介宣称
- mediumClaim（逐字）：a zero-texture flat vector character vignette on pure white。
- 材质隐喻：一切物体符号化——水=蓝色平涂形，火=红黄两层锯齿形。
- 表面处理：绝对平面。

## 八、构图与版式
- 默认景别：角色全身小全景（默认）、道具特写（点题帧）。
- 视角：正侧面或正面的舞台平视。
- 留白：≥60%；角色置于画面中心偏下，头顶留天。
- 密度上限：1 个角色 + 1 个道具，不再多。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：思源黑体 Bold / MiSans；body：思源黑体。
- 层级：标题 48 / 正文 24px；文字极少，通常一句话。
- 图内文字政策：图像生成默认 no text；文字由 HTML 层短句叠加。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
minimal flat vector character vignette, one simple figure with a deadpan dot-eye face on a pure white empty background, big rounded body with short limbs, uniform medium dark outlines with rounded caps, primary color accents of blue red and yellow used sparingly, zero texture zero gradient zero shadow, absurd everyday situation frozen at its comedic beat, seamless-loop micro-story staging, distilled playful design, generous emptiness around the figure

NEGATIVE（内联负面，附加在主体描述之后）：
no texture, no grain, no gradients, no drop shadows, no background scenery, no detailed facial features, no photorealism, no 3D render, no busy composition, no decorative props beyond the single gag object, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: pure white #FFFFFF, graphite #1F2937 outlines, blue #3B82F6, red #FF5C5C, yellow #FFB800 accents

- 示例·远景：A tiny round figure walking an invisible dog on a leash across an empty white field, 接逐字后缀 + 色板行。
- 示例·中景：A deadpan figure holding an umbrella upside down while a single blue raindrop hovers above, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of stubby hands stacking one yellow block on a wobbling tower, 接逐字后缀 + 色板行。
- 冲突词黑名单：detailed / realistic / textured / dramatic / epic。

## 十一、动效人格
- 能量：medium；缓动人格：power3.out 干脆入位，动作与停顿交替，停顿即包袱。
- 入场：方向滑入（ent-slide-fade，角色走入）与弹性放大（ent-pop-scale 小幅）。
- 强调：脉冲缩放（emp-pulse）单次；关键词强调（txt-keyword-pop）用于点题句。
- 退场：加速滑出（ext-slide-accel，角色走出画面）。
- 转场：硬切（trn-hard-cut）为主；循环内部无转场，loop 点藏进剧情动作。
- 禁忌：叠化、镜头运动（镜头永远固定）、一个循环两个动词。

## 复刻钥匙

- **一个角色一个道具**：纯白舞台上只有大身子小短腿的小人+单个包袱道具，多一件即散架。
- **表演靠停顿不靠五官**：豆豆眼冷面零表情，姿态定格在喜剧节拍上——复杂表情即失格。
- **零纹理零投影**：绝对平面是立场，武器只有造型与时机。

## 十二、验收清单
- [ ] 背景为纯白且无任何装饰。
- [ ] 画面只有 1 个角色 + ≤1 个道具。
- [ ] 角色是大身子小短腿、豆豆眼冷面。
- [ ] 描边等宽圆头，全局同色。
- [ ] 三原色点缀合计面积 ≤15%。
- [ ] 零纹理、零渐变、零投影。
- [ ] 姿态定格在喜剧节拍上（能读出前后剧情）。
- [ ] 无图内文字。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：角色剪影与道具关系一眼可读。
`,
    builtIn: true,
  },
  {
    id: 'st-chunky-mascot',
    name: '圆胖吉祥物剧场',
    nameEn: 'Chunky Mascot Theater',
    category: '工作室语言',
    description: '搪胶玩具质感的 3D 圆胖角色在柔光棚里表演——把抽象品牌养成有性格的演员，无聊行业也能被它演得眉飞色舞。',
    suitableFor: '金融保险拟人科普、儿童科学、品牌吉祥物叙事、健康习惯',
    palette: {
      bg: '#F2F7FB',
      primary: '#27324A',
      secondary: '#5CC8FF',
      accent: ['#FF8A5C', '#FFD166'],
    },
    fonts: { display: '站酷庆科黄油体 / 优设好身体', body: '思源黑体 / Noto Sans SC' },
    mood: ['憨态', '亲和', '玩具感', '活泼'],
    forbidden: ['任何锐角（体型圆到没有一个尖）', '硬塑料高反光材质（必须是哑光软胶）', '恐怖谷写实五官', '深暗恐怖光效', '角色静止不表演（性格靠小动作外溢）'],
    motionDefaults: {
      energy: 'high',
      easePersona: '卡通 12 法则全开：back.out(1.7) 弹入带预备与跟随，表情与颠脚小动作持续外溢性格',
      entranceStyle: '弹性放大（ent-pop-scale）与自下升起（ent-rise）带 squash 落地；主角优先（cho-hero-first）编排',
      transitionStyle: '整体推移（trn-push）换舞台与遮罩擦除（trn-wipe-mask）；角色可跑过镜头作活体转场',
      notes: 'idle 呼吸（amb-breathing）幅度放宽到 ±3%；道具与角色同套圆润语言；表演小动作（挑眉/颠脚）每 2-3 秒一次',
    },
    mediumClaim: 'a soft vinyl-toy 3D character render with subtle subsurface glow in a pastel studio',
    texture: {
      heroTexture: 'matte soft-vinyl skin with subtle subsurface scattering',
      secondary: ['soft felt or fabric props', 'seamless pastel backdrop paper'],
      grainLevel: 0,
      grainPromptWord: 'clean render, no grain',
      edgeQuality: 'fully rounded forms, zero sharp corners',
      agingLevel: 'new',
    },
    lighting: {
      model: '柔和三点棚光 + 大面积柔光箱，包裹式亮调',
      shadow: '地面一枚大而软的接触影，边缘羽化',
      gradeName: 'pastel-toy-studio',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'chunky 3D mascot character render, matte soft-vinyl toy material with subtle subsurface glow, one-head-tall rounded body with zero sharp corners, expressive cartoon face with simple friendly eyes, pastel studio backdrop with a large soft contact shadow, gentle three-point lighting, cheerful tangerine sky-blue and honey-yellow palette, rounded felt props matching the toy world, polished brand-character animation still, playful pose caught mid-performance, clean render with no grain',
      negativePrompt: 'no sharp edges, no glossy hard plastic, no realistic human anatomy, no uncanny detailed eyes, no dark moody lighting, no texture grain, no photorealistic environment, no cluttered background, no metallic materials, no horror undertones, no text, no watermark',
      paletteLine: 'Palette: pale blue studio #F2F7FB, deep navy #27324A details, sky blue #5CC8FF, tangerine #FF8A5C, honey yellow #FFD166',
      bannedWords: ['realistic', 'gritty', 'edgy', 'metallic', 'uncanny'],
    },
    rendering: {
      cssVars: { '--bg': '#F2F7FB', '--primary': '#27324A', '--secondary': '#5CC8FF', '--accent': '#FF8A5C', '--accent-2': '#FFD166' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.05,
    },
    firstImpression: {
      oneLiner: '憨态而讨喜，像柔光棚里一只正在抢戏的软胶手办',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'vinyl-toy mascot mid-performance, pastel studio softness, zero sharp corners',
    },
    temperature: {
      axis: 'neutral',
      register: 'pastel-toy-bright',
      kelvinHint: '',
      promptWords: 'pale blue studio brightness with tangerine and honey warmth on the star',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'soft vinyl toy skin with subtle subsurface glow',
      imperfection: 'none, factory-fresh toy finish',
      promptWords: 'matte soft-vinyl material with subtle subsurface scattering, clean render no grain',
    },
    referenceAnchors: [
      { term: 'chunky vinyl-toy mascot render', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出玩具包装盒与展示台元素，纯表演帧需声明 empty pastel studio' },
      { term: 'brand character animation', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加品牌 logo 位与标语版式' },
    ],
    lightingScript: {
      keySource: 'soft three-point studio + large softbox（三点棚光+大柔光箱）',
      direction: 'wrapped bright key from front-top',
      quality: 'soft',
      fillAndShadow: 'one large soft feathered contact shadow, no hard or multiple shadows',
      rim: 'subtle SSS glow at thin edges',
      atmosphere: 'clean pastel studio air',
      contrastRatio: 'bright low-contrast, no dead blacks',
      promptLine: 'gentle three-point studio lighting with one large soft contact shadow, bright pastel key, subsurface glow on vinyl skin',
    },
    feelLexicon: [
      { feel: '软胶手办', channel: 'surface', promptPhrase: 'matte soft-vinyl one-head-tall body with zero sharp corners', avoidWords: ['hard plastic', 'metallic'] },
      { feel: '表演中', channel: 'composition', promptPhrase: 'playful pose caught mid-performance with personality overflow', avoidWords: ['static standing pose'] },
      { feel: '亲和安全', channel: 'combo', promptPhrase: 'simple friendly eyes on an expressive cartoon face', avoidWords: ['uncanny detailed eyes', 'horror'] },
    ],
    negativeDiscipline: [
      { avoid: 'sharp edges and glossy hard plastic', insteadSay: 'fully rounded matte soft-vinyl forms', severity: 'hard' },
      { avoid: 'dark moody lighting', insteadSay: 'bright pastel studio with wrapped soft light', severity: 'hard' },
      { avoid: 'uncanny realistic anatomy', insteadSay: 'one-head-tall toy proportions with simple friendly face', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：pale blue 棚底 #F2F7FB、一头身软胶体型、单枚大软接触影、道具同套圆润语言。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the performance pose and prop, keep the mascot design, material and studio light the same。',
    design: `# DESIGN：圆胖吉祥物剧场（Chunky Mascot Theater）

## 一、元信息与定位
- id：st-chunky-mascot ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 26）
- 一句话 DNA：搪胶玩具质感的圆胖 3D 角色，把品牌养成有性格的演员。
- 家族/年代/地域：3D 角色品牌动画 / 2015-2020s / 伦敦角色动画工作室谱系
- 适用：金融保险等抽象行业拟人化、儿童科学；不适用：严肃警示、精密工程题材。

## 二、参考源流
- 源流：以角色动画方法论著称的英系工作室为支付/礼品平台打造的吉祥物广告序列，溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：chunky vinyl-toy mascot、one-head-tall proportions、pastel studio。
- 判断基准：角色像一只能摆上桌的软胶手办，且抓拍到了表演瞬间。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F2F7FB | pale blue studio | 50% |
| 主色 | #27324A | deep navy | 15% |
| 结构 | #5CC8FF | sky blue | 12% |
| 强调一 | #FF8A5C | tangerine | 15% |
| 强调二 | #FFD166 | honey yellow | 8% |
- 温度：明亮清爽底 + 暖橙主角色；饱和策略：乙烯基玩具级中高饱和。
- 渐变政策：仅允许材质光影的自然过渡，禁图形渐变。

## 四、光线模型
- 光源模型：三点棚光 + 大柔光箱包裹，亮调无死黑。
- 阴影规则：地面一枚大而软的接触影；禁硬边影与多重影。
- 特效光政策：软胶皮肤的 SSS 微透光是唯一「发光」，禁辉光。
- 调色风格名：pastel-toy-studio。

## 五、质感与瑕疵参数
- 主纹理：哑光软胶皮肤 + 微妙 SSS（像被光养着）。
- 次纹理：毛毡/织物道具、无缝背景纸。
- 颗粒等级：0/3（prompt 词：clean render, no grain）。
- 瑕疵参数：无套准/纸纹概念；渲染干净但禁塑料硬高光。
- 边缘品质：全圆润形体，零尖角；做旧等级：new。

## 六、形状与线条
- 形状基元：一头身/两头身圆滚体型，四肢短粗，手为圆球简化。
- 圆角与轮廓：没有轮廓线——3D 形体自证；一切道具同样圆润化。
- 描边系统：无描边。
- 负空间：背景留 40-50% 干净棚区，角色是唯一焦点。

## 七、材质媒介宣称
- mediumClaim（逐字）：a soft vinyl-toy 3D character render with subtle subsurface glow in a pastel studio。
- 材质隐喻：情绪=形体挤压拉伸；重要道具=毛毡质感；金钱/数据=圆角积木化。
- 表面处理：matte 软胶，高光小而柔。

## 八、构图与版式
- 默认景别：角色全身棚拍构图、上半身表演中景、道具互动特写。
- 视角：平视或轻微仰视（让角色显得自信可爱）。
- 留白：40-50%；角色居中偏左，视线方向留白。
- 密度上限：1 主角 + ≤2 道具；双角色对话是上限。
- 字幕安全区：底部 12% 留空，接触影不压字幕。

## 九、字体与图文政策
- display：站酷庆科黄油体 / 优设好身体（粗圆亲和）；body：思源黑体。
- 层级：标题 60 / 副题 34 / 正文 24px。
- 图内文字政策：图像生成默认 no text；文字由 HTML 层叠加。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
chunky 3D mascot character render, matte soft-vinyl toy material with subtle subsurface glow, one-head-tall rounded body with zero sharp corners, expressive cartoon face with simple friendly eyes, pastel studio backdrop with a large soft contact shadow, gentle three-point lighting, cheerful tangerine sky-blue and honey-yellow palette, rounded felt props matching the toy world, polished brand-character animation still, playful pose caught mid-performance, clean render with no grain

NEGATIVE（内联负面，附加在主体描述之后）：
no sharp edges, no glossy hard plastic, no realistic human anatomy, no uncanny detailed eyes, no dark moody lighting, no texture grain, no photorealistic environment, no cluttered background, no metallic materials, no horror undertones, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: pale blue studio #F2F7FB, deep navy #27324A details, sky blue #5CC8FF, tangerine #FF8A5C, honey yellow #FFD166

- 示例·远景：A tiny chunky mascot standing proudly on a huge pastel podium, soft studio light, 接逐字后缀 + 色板行。
- 示例·中景：A round vinyl-toy character juggling three felt coins with a confident grin, mid-performance, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of the mascot raising one eyebrow while hugging a honey-yellow piggy bank, 接逐字后缀 + 色板行。
- 冲突词黑名单：realistic / gritty / edgy / metallic / uncanny。

## 十一、动效人格
- 能量：high；缓动人格：back.out(1.7) 弹入带预备与跟随，12 法则全开。
- 入场：弹性放大（ent-pop-scale）与自下升起（ent-rise）带 squash 落地；编排用主角优先（cho-hero-first）。
- 强调：脉冲缩放（emp-pulse）与冲击抖动（emp-shake，笑点重拍配额内）。
- 退场：收缩消失（ext-shrink-fade）或角色蹦出画（ext-slide-accel）。
- 转场：整体推移（trn-push）换舞台；角色跑过镜头作活体遮罩（trn-wipe-mask）。
- 保活：呼吸（amb-breathing ±3%）与小动作外溢，绝无死帧。
- 禁忌：静止站桩、硬边光影、写实比例。

## 复刻钥匙

- **一头身零尖角**：圆滚体型没有一个尖，四肢短粗手为圆球——出现锐角即失去手办感。
- **哑光软胶+SSS 微透**：像被光养着的搪胶皮肤，硬塑料高反光即出戏。
- **永远在表演**：挑眉颠脚的小动作持续外溢性格，静止站桩即失去吉祥物生命。

## 十二、验收清单
- [ ] 角色一头身圆滚体型，零尖角。
- [ ] 材质为哑光软胶，高光小而柔，有 SSS 微透。
- [ ] 地面一枚大软接触影，无多重影。
- [ ] 背景是干净粉彩棚，无杂物。
- [ ] 角色姿态处于表演中（非站桩）。
- [ ] 脸部简洁友好，无恐怖谷细节。
- [ ] 道具与角色同套圆润玩具语言。
- [ ] 无颗粒、无金属、无暗黑光效。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：角色剪影可爱且姿态可读。
`,
    builtIn: true,
  },
  {
    id: 'st-surreal-ballet',
    name: '超现实产品芭蕾',
    nameEn: 'Surreal Product Ballet',
    category: '工作室语言',
    description: '产品与几何阵列在单色无缝棚里跳解压芭蕾：物理正确的光影、强迫症级构图、ASMR 式的满足感——高级感的教科书。',
    suitableFor: '材料科学、工业设计、产品技术拆解、科技美学片头',
    palette: {
      bg: '#E8E8E8',
      primary: '#111111',
      secondary: '#C0C7D1',
      accent: ['#0057FF', '#FF4E00'],
    },
    fonts: { display: '思源黑体 Light / 苹方', body: '思源黑体 / 苹方' },
    mood: ['高级', '精密', '克制', '满足感'],
    forbidden: ['光影物理错误（反射与投影必须能当材质广告）', '一屏多个色域混杂（一镜一色）', '手绘抖动与做旧纹理', '快速杂乱的运动（每镜只给一个爽点）', '廉价塑料质感'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '机械芭蕾：power2.inOut 慢速丝滑变形，阵列运动精确同步或精确错峰，卡点即音效',
      entranceStyle: '遮罩揭示（ent-mask-reveal）与缓推入场；阵列用列表错峰（cho-stagger-list）精确波次',
      transitionStyle: '整体推移（trn-push）换色域；元素继承（trn-match-carry）让产品部件跨镜变形',
      notes: '每个镜头一个 satisfying 时刻；镜头缓推（cam-push-in）配合形变峰值；禁叙事性表演，追求 ASMR 式满足',
    },
    mediumClaim: 'a high-end photoreal CG still in a seamless single-color studio void',
    texture: {
      heroTexture: 'physically accurate brushed metal and acrylic surfaces',
      secondary: ['soft fabric macro weave', 'matte powder-coated solids'],
      grainLevel: 0,
      grainPromptWord: 'immaculate render, zero noise',
      edgeQuality: 'machined precision edges with crisp specular highlights',
      agingLevel: 'new',
    },
    lighting: {
      model: '摄影棚 HDRI 大柔光 + 锐利高光走边，物理正确反射',
      shadow: '柔和渐变棚影，方向与 HDRI 一致',
      gradeName: 'studio-monochrome-premium',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'high-end surreal product CG still, precise geometric arrays and a hero object arranged in a seamless single-color studio void, physically accurate brushed metal acrylic and soft fabric materials, immaculate HDRI soft lighting with one crisp specular edge highlight, klein blue or signal orange accent within a restrained monochrome field, machined precision composition with obsessive alignment, slow satisfying morph frozen mid-motion, premium minimal art direction, immaculate render with zero noise',
      negativePrompt: 'no hand-drawn texture, no film grain, no busy multicolor scenes, no cartoon shading, no cheap plastic look, no lens flare, no dramatic darkness, no cluttered props, no visible brand logos, no photobashed backgrounds, no text, no watermark',
      paletteLine: 'Palette: seamless gray studio #E8E8E8, ink black #111111, chrome silver #C0C7D1, klein blue #0057FF, signal orange #FF4E00',
      bannedWords: ['grunge', 'sketchy', 'cartoon', 'busy', 'cheap'],
    },
    rendering: {
      cssVars: { '--bg': '#E8E8E8', '--primary': '#111111', '--secondary': '#C0C7D1', '--accent': '#0057FF', '--accent-2': '#FF4E00' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '高级而解压，像一支在无缝棚里慢放的金属芭蕾',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'geometric arrays in seamless studio void, physically accurate reflections, satisfying slow morph',
    },
    temperature: {
      axis: 'cool',
      register: 'monochrome-premium',
      kelvinHint: '棚光约 5500K',
      promptWords: 'neutral-cool seamless gray field with one saturated color domain',
    },
    surface: {
      finish: 'mixed',
      tactileWord: 'brushed metal and acrylic under studio light',
      imperfection: 'none, immaculate cleanliness is the stance',
      promptWords: 'physically accurate brushed metal and acrylic, immaculate render zero noise',
    },
    referenceAnchors: [
      { term: 'high-end surreal product CG', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出真实产品外形（手机/耳机），抽象帧需声明 abstract hero object' },
      { term: 'seamless single-color studio void', type: 'place', strength: 'secondary', legality: 'safe', contentLeak: '可能追加无限背景纸卷边与地平线' },
    ],
    lightingScript: {
      keySource: 'HDRI softbox array（棚拍 HDRI 大柔光）',
      direction: 'wrapped key with one crisp edge highlight',
      quality: 'soft',
      fillAndShadow: 'soft gradient studio shadows aligned with reflections',
      rim: 'one crisp specular edge highlight as the shaping line',
      atmosphere: 'dust-free premium air',
      contrastRatio: 'low-key elegant, materials read clearly',
      promptLine: 'immaculate HDRI soft lighting with one crisp specular edge highlight, soft gradient shadows matching reflections',
    },
    feelLexicon: [
      { feel: '强迫症对齐', channel: 'composition', promptPhrase: 'machined precision composition with obsessive alignment', avoidWords: ['casual scatter', 'organic mess'] },
      { feel: 'ASMR 满足', channel: 'combo', promptPhrase: 'slow satisfying morph frozen mid-motion', avoidWords: ['chaotic action'] },
      { feel: '一镜一色', channel: 'color', promptPhrase: 'a single klein blue or signal orange domain within restrained monochrome', avoidWords: ['multicolor mix'] },
    ],
    negativeDiscipline: [
      { avoid: 'cheap plastic look', insteadSay: 'physically accurate brushed metal acrylic and fabric', severity: 'hard' },
      { avoid: 'busy multicolor scenes', insteadSay: 'one color domain per shot in a monochrome field', severity: 'hard' },
      { avoid: 'hand-drawn texture and grain', insteadSay: 'immaculate render with zero noise', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：seamless gray 棚 #E8E8E8、物理正确反射、一镜一色域、阵列严格对齐。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the hero object and array pattern, keep the studio void, material accuracy and single color domain the same。',
    design: `# DESIGN：超现实产品芭蕾（Surreal Product Ballet）

## 一、元信息与定位
- id：st-surreal-ballet ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 27）
- 一句话 DNA：产品与几何阵列在单色棚里跳物理正确的解压芭蕾。
- 家族/年代/地域：高端 CG 广告 / 2015-2020s / 伦敦-洛杉矶双城 CG 工作室谱系
- 适用：材料科学、工业设计、产品拆解、片头；不适用：亲和叙事、儿童向、快节奏梗流。

## 二、参考源流
- 源流：以「设计与工艺不可分」立身的英系 CG 工作室的汽车/科技广告（电动车电池可视化一类案例），溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：high-end surreal product CG、seamless single-color studio、satisfying slow morph。
- 判断基准：任意截帧的光影都经得起材质广告级放大检视。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #E8E8E8 | seamless gray studio | 55% |
| 主色 | #111111 | ink black | 15% |
| 结构 | #C0C7D1 | chrome silver | 15% |
| 强调一 | #0057FF | klein blue | 10% |
| 强调二 | #FF4E00 | signal orange | 5% |
- 温度：中性冷光泽；饱和策略：低饱和场域 + 单个高饱和色域强调。
- 渐变政策：只允许物理光影形成的过渡；禁图形渐变。
- 一镜一色域：整屏可切换为克莱因蓝或信号橙的单色场，但一镜内只许一个色域。

## 四、光线模型
- 光源模型：棚拍 HDRI 大柔光为主光，一条锐利高光走边塑形。
- 阴影规则：柔和渐变棚影，方向与反射环境一致；禁多光源乱影。
- 特效光政策：禁辉光与 lens flare；「光感」全部来自真实反射。
- 调色风格名：studio-monochrome-premium。

## 五、质感与瑕疵参数
- 主纹理：物理正确的拉丝金属与亚克力（反射清晰可读）。
- 次纹理：织物微距编织、哑光粉末涂层。
- 颗粒等级：0/3（prompt 词：immaculate render, zero noise）。
- 瑕疵参数：零瑕疵——洁净本身是本风格的瑕疵美学立场。
- 边缘品质：机加工精度边缘 + 锐利高光；做旧等级：new。

## 六、形状与线条
- 形状基元：精密几何阵列（等距排列的球/柱/环）、产品本体、单色空间装置。
- 圆角与轮廓：工业级圆角（按产品语言），无描边概念。
- 描边系统：无。
- 负空间：≥50%；无缝棚的空旷是高级感的一半。

## 七、材质媒介宣称
- mediumClaim（逐字）：a high-end photoreal CG still in a seamless single-color studio void。
- 材质隐喻：性能=金属阵列的精确联动；柔性=织物慢波；能量=克莱因蓝单色场。
- 表面处理：拉丝/哑光/亚克力三件套，禁廉价高反光塑料。

## 八、构图与版式
- 默认景别：产品英雄全景（居中对称）、阵列俯拍、材质微距特写。
- 视角：正交感强的水平机位或严格俯拍，透视克制。
- 留白：≥50%；对称或严格网格布阵，误差为零。
- 密度上限：一屏一个主体系统；阵列算一个主体。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：思源黑体 Light / 苹方（极简中性小字）；body：思源黑体。
- 层级：标题 40 / 正文 22 / 注 15px——字小而克制，靠留白衬托。
- 图内文字政策：图像生成默认 no text；参数标注由 HTML 层细线引出。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
high-end surreal product CG still, precise geometric arrays and a hero object arranged in a seamless single-color studio void, physically accurate brushed metal acrylic and soft fabric materials, immaculate HDRI soft lighting with one crisp specular edge highlight, klein blue or signal orange accent within a restrained monochrome field, machined precision composition with obsessive alignment, slow satisfying morph frozen mid-motion, premium minimal art direction, immaculate render with zero noise

NEGATIVE（内联负面，附加在主体描述之后）：
no hand-drawn texture, no film grain, no busy multicolor scenes, no cartoon shading, no cheap plastic look, no lens flare, no dramatic darkness, no cluttered props, no visible brand logos, no photobashed backgrounds, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: seamless gray studio #E8E8E8, ink black #111111, chrome silver #C0C7D1, klein blue #0057FF, signal orange #FF4E00

- 示例·远景：A monolithic brushed-metal slab hovering over an endless klein blue studio floor, hundreds of tiny spheres orbiting in formation, 接逐字后缀 + 色板行。
- 示例·中景：An exploded array of acrylic discs mid-morph around a matte black cylinder, obsessively aligned, 接逐字后缀 + 色板行。
- 示例·特写：Macro shot of woven fabric flowing over a machined aluminum edge, one crisp highlight, 接逐字后缀 + 色板行。
- 冲突词黑名单：grunge / sketchy / cartoon / busy / cheap。

## 十一、动效人格
- 能量：calm；缓动人格：power2.inOut 慢速丝滑，阵列精确同步或精确波次。
- 入场：遮罩揭示（ent-mask-reveal）与镜头缓推（cam-push-in）配合。
- 强调：脉冲缩放（emp-pulse）极小幅；数字滚动（dat-number-roll）用于参数。
- 退场：遮罩收合（ext-mask-close）。
- 转场：整体推移（trn-push）换色域；元素继承（trn-match-carry）部件跨镜变形；阵列编排用列表错峰（cho-stagger-list）。
- 禁忌：手持晃动、快速剪辑、弹跳、任何破坏「贵」的动作。

## 复刻钥匙

- **光影物理正确**：反射与投影经得起材质广告级放大检视，光影穿帮即失去「贵」。
- **一镜一色域**：单色无缝棚里只许一个克莱因蓝或信号橙域主导，多色混杂即散架。
- **强迫症级对齐**：阵列间距均匀、水平垂直误差为零，每镜只给一个 satisfying 时刻。

## 十二、验收清单
- [ ] 光影物理正确：反射环境与影子方向一致。
- [ ] 一镜一色域，无多色混杂。
- [ ] 构图对齐严格（阵列间距均匀、水平垂直精确）。
- [ ] 材质可辨：拉丝金属/亚克力/织物至少一种且真实。
- [ ] 零颗粒、零手绘痕迹。
- [ ] 留白 ≥50%，无缝棚干净。
- [ ] 强调色只有克莱因蓝或信号橙其一主导。
- [ ] 无品牌 logo 与文字。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：主体剪影与高光走边清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-organic-lifeform',
    name: '有机数据生命体',
    nameEn: 'Organic Data Lifeform',
    category: '工作室语言',
    description: '数据流与算力被渲染成深渊里会呼吸的荧光生命体：卷须生长、菌丝蔓延、体积光穿透半透明生物膜——硬科技的深海纪录片。',
    suitableFor: 'AI 与数据、神经科学、微生物、药理机制、算力基建',
    palette: {
      bg: '#05070C',
      primary: '#E6F1FF',
      secondary: '#43506C',
      accent: ['#16E0BD', '#7C3AED'],
    },
    fonts: { display: '思源黑体 ExtraLight（大字距）/ Inter Tight', body: '思源黑体 / Inter' },
    mood: ['深邃', '生长', '冥想', '荧光'],
    forbidden: ['亮色背景（暗场占比必须 ≥70%）', '硬边几何与 UI 图形（一切有机流动）', '满屏荧光（发光只走脉络与尖端）', '手绘卡通质感', '快速剪辑与弹跳动效'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '模拟驱动的生长：power2.out 缓慢涌动，运动来自流体与生长规则而非手调关键帧',
      entranceStyle: '描边生长（ent-draw-on，卷须沿路径蔓延）与模糊聚焦（ent-blur-focus，深处浮现）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与缩放穿越（trn-zoom-through，钻入细胞膜级细节）',
      notes: '镜头缓推微距（cam-push-in）常驻；光晕呼吸（amb-glow-pulse）挂在主脉络上；节奏冥想式慢燃，允许 5 秒以上长镜头',
    },
    mediumClaim: 'a bioluminescent organic 3D simulation render in a dark abyssal void',
    texture: {
      heroTexture: 'translucent subsurface membranes over glowing filament structures',
      secondary: ['volumetric haze', 'macro depth-of-field bokeh'],
      grainLevel: 1,
      grainPromptWord: 'subtle cinematic grain in the dark field',
      edgeQuality: 'soft organic edges dissolving into darkness',
      agingLevel: 'new',
    },
    lighting: {
      model: '深海式单侧体积光穿透 + 结构自发光脉络',
      shadow: '无传统投影；暗部由深渊底色吞没，层次靠发光强弱',
      gradeName: 'deep-sea-biolumen',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'bioluminescent organic 3D simulation still, teal glowing tendrils and mycelium networks growing through a dark abyssal void, translucent subsurface membranes over luminous filament veins, single-direction volumetric light shaft piercing the darkness, electric violet secondary glow, macro lens shallow depth of field with soft bokeh, simulation-driven growth frozen mid-bloom, sci-fi nature documentary mood, seventy percent of the frame in deep shadow, subtle cinematic grain in the dark field, elegant deep-sea palette',
      negativePrompt: 'no bright backgrounds, no hard geometric UI shapes, no cartoon shading, no flat vector look, no full-frame glow, no lens flare stars, no photorealistic humans, no text or interface elements, no warm daylight, no cluttered composition, no watermark',
      paletteLine: 'Palette: abyssal black #05070C, pale ice #E6F1FF highlights, slate blue #43506C midtones, bioluminescent teal #16E0BD, electric violet #7C3AED',
      bannedWords: ['bright', 'flat', 'cartoon', 'cheerful', 'daylight'],
    },
    rendering: {
      cssVars: { '--bg': '#05070C', '--primary': '#E6F1FF', '--secondary': '#43506C', '--accent': '#16E0BD', '--accent-2': '#7C3AED' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.25,
    },
    firstImpression: {
      oneLiner: '深邃而屏息，像深渊里一株正在呼吸的荧光菌丝',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'futuristic',
      edgeFeel: 'gentle',
      promptWords: 'bioluminescent growth in abyssal darkness, translucent membranes, volumetric light shaft',
    },
    temperature: {
      axis: 'cool',
      register: 'abyssal-meditative',
      kelvinHint: '荧光青约 8000K 冷相',
      promptWords: 'cold abyssal darkness pierced by teal bioluminescence and violet afterglow',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'wet translucent membrane over glowing filaments',
      imperfection: 'subtle cinematic grain in the dark field',
      promptWords: 'translucent subsurface-scattering membranes, moist organic sheen, soft dark grain',
    },
    referenceAnchors: [
      { term: 'bioluminescent deep-sea documentary', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出真实鱼类水母，抽象数据帧需声明 abstract organic structures only' },
      { term: 'procedural growth simulation CG', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加线框与软件 UI，需 no interface elements' },
    ],
    lightingScript: {
      keySource: 'single volumetric shaft + self-luminous veins（单侧体积光+自发光脉络）',
      direction: 'one shaft from above, structure glows from within',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, darkness swallows the unlit',
      rim: 'membrane edges glow with subsurface halo',
      atmosphere: 'volumetric haze in abyssal void',
      contrastRatio: 'extreme dark-field, glow defines hierarchy',
      promptLine: 'single volumetric light shaft piercing abyssal darkness, self-luminous teal veins with subsurface glow, seventy percent deep shadow',
    },
    feelLexicon: [
      { feel: '深渊冥想', channel: 'combo', promptPhrase: 'meditative abyssal void with seventy percent darkness', avoidWords: ['bright', 'cheerful daylight'] },
      { feel: '会呼吸的生长', channel: 'composition', promptPhrase: 'simulation-driven growth frozen mid-bloom', avoidWords: ['static arrangement', 'geometric grid'] },
      { feel: '荧光脉络', channel: 'light', promptPhrase: 'glow restricted to veins and growing tips', avoidWords: ['full-frame glow', 'lens flare'] },
    ],
    negativeDiscipline: [
      { avoid: 'bright backgrounds', insteadSay: 'abyssal black field with at least seventy percent shadow', severity: 'hard' },
      { avoid: 'hard geometric UI shapes', insteadSay: 'organic tendrils mycelium and fractal branching only', severity: 'hard' },
      { avoid: 'full-frame neon glow', insteadSay: 'glow confined to filament veins and tips', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：abyssal black #05070C 深场 ≥70%、青主紫次双荧光、单侧体积光、SSS 半透膜。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the organism shape, keep the abyssal darkness, glow palette and volumetric shaft the same。',
    design: `# DESIGN：有机数据生命体（Organic Data Lifeform）

## 一、元信息与定位
- id：st-organic-lifeform ｜ 版本：v1.0 ｜ 类别：工作室语言（条目 28）
- 一句话 DNA：数据与算力被渲染成深渊中会呼吸的荧光生命体。
- 家族/年代/地域：高端模拟 CG / 2020s / 多伦多程序化视效工作室谱系
- 适用：AI、神经科学、微生物、药理；不适用：明快亲和题材、高密度图表段。

## 二、参考源流
- 源流：以自然系统隐喻科技闻名的加系 CG 工作室（芯片厂商品牌片、程序化生长 reel 一类），溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：bioluminescent organic simulation、mycelium growth、volumetric light shaft。
- 判断基准：运动与形态看起来来自模拟规则（生长/流体），而不是手摆造型。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #05070C | abyssal black | 55% |
| 主色 | #E6F1FF | pale ice highlight | 10% |
| 结构 | #43506C | slate blue midtone | 15% |
| 强调一 | #16E0BD | bioluminescent teal | 15% |
| 强调二 | #7C3AED | electric violet | 5% |
- 温度：冷色深场；饱和策略：暗场低饱和 + 脉络高饱和荧光。
- 渐变政策：只允许发光衰减形成的径向过渡；禁图形线性渐变。

## 四、光线模型
- 光源模型：单侧体积光穿透（深海式）+ 结构自发光脉络双光源。
- 阴影规则：无传统投影，暗部被底色吞没；层次=发光强弱。
- 特效光政策：体积光与自发光合法；禁 lens flare 星芒。
- 调色风格名：deep-sea-biolumen。

## 五、质感与瑕疵参数
- 主纹理：半透明 SSS 生物膜包裹发光纤维脉络。
- 次纹理：体积雾霾、微距景深焦外光斑。
- 颗粒等级：1/3（prompt 词：subtle cinematic grain in the dark field）。
- 瑕疵参数：暗场颗粒 5-6%；无套准/纸纹概念。
- 边缘品质：柔软有机边缘溶入黑暗；做旧等级：new。

## 六、形状与线条
- 形状基元：卷须、菌丝、珊瑚状分形、神经网络簇——一切在生长或流动。
- 圆角与轮廓：无直线无直角；分支遵循自然分形规律。
- 描边系统：无描边；「线」是发光的纤维本身。
- 负空间：≥70% 暗场——黑暗是画面的主体材料。

## 七、材质媒介宣称
- mediumClaim（逐字）：a bioluminescent organic 3D simulation render in a dark abyssal void。
- 材质隐喻：数据流=荧光粒子沿须蔓延；算力=菌丝网络密度；防护=半透明膜。
- 表面处理：半透明湿润感，禁干燥哑光。

## 八、构图与版式
- 默认景别：微距特写（膜与纤维）、中景生长群落、大远景发光网络全貌。
- 视角：微距镜头平视或缓慢环绕，浅景深常驻。
- 留白：暗场即留白，发光主体占画面 15-30%。
- 密度上限：一个主生长系统 + 背景零星光点。
- 字幕安全区：底部 12% 留空，发光体不侵入。

## 九、字体与图文政策
- display：思源黑体 ExtraLight 大字距 / Inter Tight；body：思源黑体。
- 层级：标题 44 / 正文 22px；字细、距宽、量少，悬浮在暗场上。
- 图内文字政策：图像生成默认 no text；标注由 HTML 层细线引出。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
bioluminescent organic 3D simulation still, teal glowing tendrils and mycelium networks growing through a dark abyssal void, translucent subsurface membranes over luminous filament veins, single-direction volumetric light shaft piercing the darkness, electric violet secondary glow, macro lens shallow depth of field with soft bokeh, simulation-driven growth frozen mid-bloom, sci-fi nature documentary mood, seventy percent of the frame in deep shadow, subtle cinematic grain in the dark field, elegant deep-sea palette

NEGATIVE（内联负面，附加在主体描述之后）：
no bright backgrounds, no hard geometric UI shapes, no cartoon shading, no flat vector look, no full-frame glow, no lens flare stars, no photorealistic humans, no text or interface elements, no warm daylight, no cluttered composition, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: abyssal black #05070C, pale ice #E6F1FF highlights, slate blue #43506C midtones, bioluminescent teal #16E0BD, electric violet #7C3AED

- 示例·远景：A vast glowing mycelium network stretching into the abyss like a submerged galaxy, one volumetric shaft from above, 接逐字后缀 + 色板行。
- 示例·中景：Teal tendrils wrapping around a translucent violet core, caught mid-bloom, 接逐字后缀 + 色板行。
- 示例·特写：Macro of a subsurface membrane stretching over pulsing filament veins, soft bokeh darkness behind, 接逐字后缀 + 色板行。
- 冲突词黑名单：bright / flat / cartoon / cheerful / daylight。

## 十一、动效人格
- 能量：calm；缓动人格：power2.out 缓慢涌动，运动出自生长与流体规则。
- 入场：描边生长（ent-draw-on，卷须蔓延）与模糊聚焦（ent-blur-focus）。
- 强调：光晕呼吸（amb-glow-pulse）挂主脉络；脉冲缩放（emp-pulse）极缓版。
- 退场：收缩消失（ext-shrink-fade，光衰减式）。
- 转场：失焦叠化（trn-defocus-dissolve）与缩放穿越（trn-zoom-through 钻入膜内）；镜头缓推（cam-push-in）常驻。
- 禁忌：弹跳、硬切连打、匀速机械运动、亮场切换。

## 复刻钥匙

- **暗场 ≥70%**：黑暗是主体材料，发光体只占一角——亮场一多立即失去深渊感。
- **发光只走脉络与尖端**：辉光严格限定在纤维与生长点，满屏泛光即散架。
- **模拟感生长形态**：卷须菌丝须像出自流体与生长规则，手摆造型感即出戏。

## 十二、验收清单
- [ ] 暗场占比 ≥70%。
- [ ] 发光只出现在脉络与尖端，无满屏辉光。
- [ ] 形态全部有机（无直线、无 UI 图形）。
- [ ] 有半透明 SSS 质感证据。
- [ ] 体积光方向唯一。
- [ ] 浅景深与焦外光斑存在。
- [ ] 暗场有细腻电影颗粒。
- [ ] 青为主荧光、紫为次，无第三荧光色。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：发光主体的生长走向清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-grainy-aurora',
    name: '颗粒极光渐变',
    nameEn: 'Grainy Aurora Gradient',
    category: '趋势前沿',
    description: '失焦的极光色云铺满画面，细密噪点让柔雾有了皮肤——像透过磨砂玻璃看霓虹，情绪化、氛围感、高级的模糊。',
    suitableFor: '心理学、睡眠与意识、气候情绪叙事、天文氛围、冥想内容',
    palette: {
      bg: '#12101F',
      primary: '#F5EDE0',
      secondary: '#8E6CEF',
      accent: ['#FFB07C', '#FF5D73'],
    },
    fonts: { display: '思源宋体 Medium / Fraunces', body: '思源黑体 / Noto Sans SC' },
    mood: ['氛围', '柔雾', '情绪', '慢'],
    forbidden: ['无噪点的干净渐变（读作 2018 年过时感）', '硬边图形与锐利轮廓', '高饱和纯色大色块', '快速剪辑与弹跳', '写实照片元素'],
    motionDefaults: {
      energy: 'calm',
      easePersona: 'lo-fi 呼吸：sine.inOut 长周期流动，色云像天气一样变化，没有突然的动作',
      entranceStyle: '模糊聚焦（ent-blur-focus）是本命入场；文字逐词浮现（txt-word-by-word）缓速版',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与渐变色温漂移；禁硬切',
      notes: '色云漂移（amb-float-drift）周期放宽到 10-15s；噪点微闪保活；文字悬浮于色云亮部，节奏 lo-fi',
    },
    mediumClaim: 'an analog airbrush gradient artwork covered in fine film grain',
    texture: {
      heroTexture: 'dense fine grain veiling soft-focus color clouds',
      secondary: ['airbrush falloff', 'soft bokeh light pools'],
      grainLevel: 2,
      grainPromptWord: 'heavy fine film grain across the whole frame',
      edgeQuality: 'no hard edges anywhere, everything dissolves softly',
      agingLevel: 'lightly worn',
    },
    lighting: {
      model: '无明确光源；辉光弥散与 halo 包边构成光感',
      shadow: '无投影；暗部是色云的低明度区',
      gradeName: 'dusk-aurora-haze',
    },
    eraArtifacts: ['模拟喷枪年代的柔雾过渡', '胶片颗粒的均匀覆盖'],
    promptKit: {
      styleSuffix: 'grainy gradient atmosphere artwork, soft-focus aurora clouds of peach violet and coral drifting over a dusk backdrop, heavy fine film grain across the whole frame, analog airbrush falloff with no hard edges anywhere, glowing halo rims where color meets darkness, muted saturation with luminosity doing the layering, an elegant serif headline floating in the haze, dreamy ambient emotional mood, slow lo-fi atmosphere, abstract shapes only, no defined objects',
      negativePrompt: 'no clean smooth gradients, no sharp vector edges, no saturated solid color blocks, no photorealistic elements, no busy composition, no hard shadows, no neon glow lines, no text artifacts, no 3D render look, no lens flare, no watermark',
      paletteLine: 'Palette: dusk indigo #12101F base, cream #F5EDE0 light, hazy violet #8E6CEF, peach #FFB07C, coral #FF5D73',
      bannedWords: ['crisp', 'sharp', 'vibrant', 'clean', 'geometric'],
    },
    rendering: {
      cssVars: { '--bg': '#12101F', '--primary': '#F5EDE0', '--secondary': '#8E6CEF', '--accent': '#FFB07C', '--accent-2': '#FF5D73' },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '柔雾而情绪，像透过磨砂玻璃看一场慢速极光',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'grainy soft-focus aurora clouds, analog airbrush falloff, dreamy lo-fi haze',
    },
    temperature: {
      axis: 'mixed',
      register: 'dusk-emotional',
      kelvinHint: '暮色紫冷与桃色暖在雾中交融',
      promptWords: 'violet dusk coolness melting into peach and coral warmth',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'frosted glass veil over drifting color',
      imperfection: 'heavy fine film grain across the whole frame',
      promptWords: 'dense fine grain veiling soft-focus gradients, matte frosted finish',
    },
    referenceAnchors: [
      { term: 'analog airbrush gradient art', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出喷枪商业插画的具体物件，纯氛围帧需声明 abstract shapes only' },
      { term: '2024-2026 grainy gradient trend', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加品牌海报版式与大标题排版' },
    ],
    lightingScript: {
      keySource: 'no defined source, diffuse glow within the clouds（无定向光源，云内弥散光）',
      direction: 'luminosity gradients replace direction',
      quality: 'flat',
      fillAndShadow: 'no shadows, dark areas are low-luminosity cloud',
      rim: 'halo rims where color meets darkness',
      atmosphere: 'full-frame haze, everything breathes through fog',
      contrastRatio: 'low contrast, layering by luminosity not saturation',
      promptLine: 'sourceless diffuse glow, halo rims at light-dark boundaries, muted saturation with luminosity layering, no shadows anywhere',
    },
    feelLexicon: [
      { feel: '高级的模糊', channel: 'surface', promptPhrase: 'soft-focus falloff with heavy fine film grain', avoidWords: ['crisp', 'sharp edges'] },
      { feel: '情绪的雾', channel: 'color', promptPhrase: 'emotional color temperature drift inside haze', avoidWords: ['vibrant solid blocks'] },
      { feel: 'lo-fi 呼吸', channel: 'composition', promptPhrase: 'two or three slow-breathing color clouds, nothing more', avoidWords: ['busy composition', 'geometric'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean smooth gradients', insteadSay: 'grainy analog airbrush falloff with visible film grain', severity: 'hard' },
      { avoid: 'sharp vector edges', insteadSay: 'everything dissolves softly with no hard edges anywhere', severity: 'hard' },
      { avoid: 'saturated solid color blocks', insteadSay: 'muted saturation layered by luminosity', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：dusk indigo #12101F 底、桃紫珊瑚三色云、全画面细颗粒 8-15%、无硬边。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the cloud arrangement, keep the grain density, palette and soft-focus feel the same。',
    design: `# DESIGN：颗粒极光渐变（Grainy Aurora Gradient）

## 一、元信息与定位
- id：st-grainy-aurora ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 29）
- 一句话 DNA：失焦极光色云 + 细密噪点，高级的模糊与情绪化的雾。
- 家族/年代/地域：颗粒渐变趋势 / 2024-2026 / 全球数字插画与品牌视觉
- 适用：心理、睡眠、意识、氛围片段；不适用：数据图表、精密结构讲解。

## 二、参考源流
- 源流：2025-26 年设计趋势报告中的 grainy blur / aurora gradient 一族——渐变从光滑数字感转向粗糙模拟感的整体回潮。
- 英文 prompt 一律用可执行描述替代：grainy gradient、soft-focus aurora clouds、analog airbrush feel。
- 判断基准：模糊与颗粒必须同时存在——只糊不粗是旧渐变，只粗不糊是脏图。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #12101F | dusk indigo | 40% |
| 主色 | #F5EDE0 | cream light | 15% |
| 结构 | #8E6CEF | hazy violet | 20% |
| 强调一 | #FFB07C | peach | 15% |
| 强调二 | #FF5D73 | coral | 10% |
- 温度：暖冷交融（紫冷 + 桃暖在雾中相遇）；饱和策略：压住饱和、靠明度分层。
- 渐变政策：渐变即本体，但必须带噪点；禁光滑无粒渐变。

## 四、光线模型
- 光源模型：无明确光源——辉光弥散与 halo 包边构成整体光感。
- 阴影规则：无投影；暗部=色云低明度区。
- 特效光政策：halo 包边合法；禁点状光斑与 lens flare。
- 调色风格名：dusk-aurora-haze。

## 五、质感与瑕疵参数
- 主纹理：细密胶片颗粒盖满全画面（8-15% 覆盖）。
- 次纹理：喷枪衰减过渡、柔焦光池。
- 颗粒等级：2/3（prompt 词：heavy fine film grain across the whole frame）。
- 瑕疵参数：噪点 10-15%；无套准概念；允许颗粒微闪。
- 边缘品质：全画面无硬边，一切柔溶；做旧等级：lightly worn。

## 六、形状与线条
- 形状基元：无定形色云、柔角几何微形（点缀用）、细线条（对比用，极少）。
- 圆角与轮廓：无轮廓概念；形与形以雾相接。
- 描边系统：无描边；细线点缀 ≤1 处且透明度低。
- 负空间：暗部即负空间，亮云占画面 30-50%。

## 七、材质媒介宣称
- mediumClaim（逐字）：an analog airbrush gradient artwork covered in fine film grain。
- 材质隐喻：情绪=色温漂移；意识=雾的聚散；时间=颗粒的微闪。
- 表面处理：磨砂哑光，像贴着一层磨砂玻璃。

## 八、构图与版式
- 默认景别：全幅氛围场（默认）、局部光云特写、文字悬浮构图。
- 视角：无透视概念的平面雾场。
- 留白：暗部 ≥40%；亮云偏置一侧，文字落在亮暗交界。
- 密度上限：2-3 团色云 + 1 行文字，不再多。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：思源宋体 Medium / Fraunces（现代衬线悬浮于雾上）；body：思源黑体。
- 层级：标题 52 / 正文 24px；标题字距略宽，优雅漂浮。
- 图内文字政策：图像生成默认 no text；衬线标题由 HTML 层叠加。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
grainy gradient atmosphere artwork, soft-focus aurora clouds of peach violet and coral drifting over a dusk backdrop, heavy fine film grain across the whole frame, analog airbrush falloff with no hard edges anywhere, glowing halo rims where color meets darkness, muted saturation with luminosity doing the layering, an elegant serif headline floating in the haze, dreamy ambient emotional mood, slow lo-fi atmosphere, abstract shapes only, no defined objects

NEGATIVE（内联负面，附加在主体描述之后）：
no clean smooth gradients, no sharp vector edges, no saturated solid color blocks, no photorealistic elements, no busy composition, no hard shadows, no neon glow lines, no text artifacts, no 3D render look, no lens flare, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: dusk indigo #12101F base, cream #F5EDE0 light, hazy violet #8E6CEF, peach #FFB07C, coral #FF5D73

- 示例·远景：A vast dusk field of peach and violet aurora clouds parting around a faint bright horizon, 接逐字后缀 + 色板行。
- 示例·中景：Two overlapping color clouds breathing into each other, coral halo where they meet, 接逐字后缀 + 色板行。
- 示例·特写：Close view of grain shimmering inside a soft violet-to-peach falloff, 接逐字后缀 + 色板行。
- 冲突词黑名单：crisp / sharp / vibrant / clean / geometric。

## 十一、动效人格
- 能量：calm；缓动人格：sine.inOut 长周期流动，没有突然的动作。
- 入场：模糊聚焦（ent-blur-focus）本命；文字逐词浮现（txt-word-by-word）慢速。
- 强调：高亮扫光（emp-highlight-sweep）柔化版；光晕呼吸（amb-glow-pulse）。
- 退场：收缩消失（ext-shrink-fade）与失焦淡出。
- 转场：失焦叠化（trn-defocus-dissolve）唯一主食；色云漂移（amb-float-drift 周期 10-15s）常驻。
- 禁忌：硬切、弹跳、快速位移、锐利遮罩。

## 复刻钥匙

- **模糊+颗粒同时在场**：只糊不粗是过时渐变，只粗不糊是脏图——两者缺一即非此风格。
- **压饱和靠明度分层**：色彩全部蒙灰，层次由亮暗承担，高饱和纯色块即出戏。
- **全画面无硬边**：一切形与形以雾相接，出现锐利轮廓立即散架。

## 十二、验收清单
- [ ] 全画面覆盖细密颗粒（8-15%）。
- [ ] 模糊与颗粒同时存在。
- [ ] 无任何硬边与锐利轮廓。
- [ ] 饱和度被压住，层次靠明度。
- [ ] 暖冷色在雾中交融而非割裂。
- [ ] halo 包边出现在亮暗交界。
- [ ] 无写实元素与 3D 感。
- [ ] 文字为 HTML 层衬线体，悬浮位置合理。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：色云明暗结构依然成立。
`,
    builtIn: true,
  },
  {
    id: 'st-archival-collage',
    name: '档案拼贴超现实',
    nameEn: 'Archival Collage Surrealism',
    category: '趋势前沿',
    description: '老杂志剪下的手、眼睛与雕像被重新缝合成会动的超现实剧场——半调网点、毛边与胶水痕，达达主义遇上说明文。',
    suitableFor: '心理与记忆、社会议题、医学史、艺术史、观念论述',
    palette: {
      bg: '#E8DCC3',
      primary: '#1C1C1C',
      secondary: '#1D7874',
      accent: ['#D62828', '#E9B44C'],
    },
    fonts: { display: '老宋体剪贴 / 打字机等宽体', body: '思源宋体 / Noto Serif SC' },
    mood: ['超现实', '档案', '拼贴', '切分'],
    forbidden: ['干净数字边缘（素材必须有毛边与出处感）', '流畅 60fps 顺滑运动（必须 12fps 顿挫）', '统一光照（拼贴世界无全局光）', '写实 3D 渲染', '比例合理（重要的东西就该放大十倍）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '剪纸铰链的顿挫：12fps steppy 抖动，关节式旋转，动作跟乐器切分音走',
      entranceStyle: '方向滑入（ent-slide-fade）硬朗版（剪片拍上桌面）；遮罩揭示（ent-mask-reveal）撕纸式',
      transitionStyle: '硬切（trn-hard-cut）与遮罩擦除（trn-wipe-mask，大剪片扫过）；比例暴力缩放做重音',
      notes: '全片抽帧 12fps 感；元素以铰链点旋转（肘/肩/颈）；快门咔嗒与切分音卡点；比例失衡是修辞',
    },
    mediumClaim: 'a mixed-media cut-paper collage assembled from halftone magazine scraps on aged paper',
    texture: {
      heroTexture: 'halftone dot texture on every photographic scrap',
      secondary: ['torn paper edges', 'glue stains and tape marks', 'faded print discoloration'],
      grainLevel: 2,
      grainPromptWord: 'visible newsprint grain and halftone dots',
      edgeQuality: 'scissor-cut ragged edges with white paper rims',
      agingLevel: 'aged',
    },
    lighting: {
      model: '平面拼贴无全局光；偶用扫描仪式硬白光扫过',
      shadow: '剪片下 1-2px 硬投影表示纸片厚度，无软影',
      gradeName: 'aged-print-dada',
    },
    eraArtifacts: ['半调网点印刷照片', '纸张黄化与褪色', '胶水渍与胶带痕', '铅字与打字机字符歪斜'],
    promptKit: {
      styleSuffix: 'surreal mixed-media collage still, vintage halftone magazine cutouts of hands eyes and classical marble statues reassembled on aged kraft paper, scissor-cut ragged edges with white paper rims, glue stains and tape marks, bold solid red and ink-teal paper shapes wedged between photos, mustard accents, hand-scrawled doodle lines crossing the composition, deliberately wrong scale relationships, dada photomontage logic, visible newsprint grain and halftone dots, flat scanner light with tiny hard paper shadows',
      negativePrompt: 'no clean digital edges, no smooth gradients, no 3D render, no photorealistic lighting, no anti-aliased vector shapes, no consistent perspective, no modern stock photos, no glossy surfaces, no neat alignment, no soft drop shadows, no text, no watermark',
      paletteLine: 'Palette: aged paper #E8DCC3, halftone black #1C1C1C, ink teal #1D7874, poster red #D62828, mustard #E9B44C',
      bannedWords: ['seamless', 'polished', 'realistic render', 'smooth', 'modern clean'],
    },
    rendering: {
      cssVars: { '--bg': '#E8DCC3', '--primary': '#1C1C1C', '--secondary': '#1D7874', '--accent': '#D62828', '--accent-2': '#E9B44C' },
      grainOverlayOpacity: 0.12,
      halftone: true,
      vignette: 0.12,
    },
    firstImpression: {
      oneLiner: '诡趣而考古，像深夜档案馆里自己动起来的旧杂志',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'dada photomontage on aged paper, halftone cutouts, deliberately wrong scale',
    },
    temperature: {
      axis: 'warm',
      register: 'aged-print-archival',
      kelvinHint: '黄化纸张的旧印刷暖调',
      promptWords: 'yellowed paper warmth with desaturated grey photo scraps and hot poster red',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'scissor-cut paper scraps under fingertips',
      imperfection: 'torn edges, glue stains, tape marks, uneven yellowing',
      promptWords: 'matte aged-paper surfaces, visible newsprint grain and halftone dots, ragged cut edges',
    },
    referenceAnchors: [
      { term: 'dada photomontage', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '易带出政治讽刺符号与德文报纸字样，科普帧需声明 neutral subject matter' },
      { term: '1920s print magazine archive', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加真实人物肖像剪片，需 no identifiable faces' },
    ],
    lightingScript: {
      keySource: 'flat scanner light（扫描仪平面光）',
      direction: 'frontal flat, no direction',
      quality: 'flat',
      fillAndShadow: 'tiny 1-2px hard paper shadows under each scrap, no soft shadows',
      rim: 'white paper rims along scissor cuts',
      atmosphere: 'dry archival air, zero haze',
      contrastRatio: 'mid contrast set by ink density on aged paper',
      promptLine: 'flat scanner lighting with tiny hard paper-thickness shadows, white cut-paper rims, no global illumination',
    },
    feelLexicon: [
      { feel: '有出处感', channel: 'surface', promptPhrase: 'halftone dots aged yellowing and ragged edges on every scrap', avoidWords: ['clean digital edges', 'modern stock photos'] },
      { feel: '比例修辞', channel: 'composition', promptPhrase: 'deliberately wrong scale relationships, the important thing enlarged tenfold', avoidWords: ['consistent perspective', 'neat alignment'] },
      { feel: '缝合的诡趣', channel: 'combo', promptPhrase: 'surreal grafting of hands eyes and statues with visible seams', avoidWords: ['seamless blend', 'realistic render'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean digital edges', insteadSay: 'scissor-cut ragged edges with white paper rims', severity: 'hard' },
      { avoid: 'smooth gradients and glossy surfaces', insteadSay: 'matte aged paper with halftone-dot tonal transitions', severity: 'hard' },
      { avoid: 'soft drop shadows', insteadSay: 'tiny hard one-to-two-pixel paper shadows', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：aged paper #E8DCC3 底、照片素材半调+去饱和、色纸块高饱和、毛边与胶渍证据。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the collage subjects, keep the paper base, halftone treatment and cut-edge quality the same。',
    design: `# DESIGN：档案拼贴超现实（Archival Collage Surrealism）

## 一、元信息与定位
- id：st-archival-collage ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 30）
- 一句话 DNA：老杂志剪片缝合成的超现实剧场，达达主义遇上说明文。
- 家族/年代/地域：拼贴动画 / 达达-超现实传统的当代复兴 / 巴西-国际独立动画圈
- 适用：记忆、心理、医学史、社会议题；不适用：精密数据、明快产品科普。

## 二、参考源流
- 源流：当代拼贴动画艺术家为纪录片与音乐视频构建的动态照片蒙太奇传统；上溯 1920s 达达 photomontage。
- 英文 prompt 一律用可执行描述替代：dada photomontage、halftone magazine cutouts、cut-paper collage。
- 判断基准：每个素材都像「有出处」——半调网点、黄化、毛边缺一不可。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #E8DCC3 | aged paper | 45% |
| 主色 | #1C1C1C | halftone black | 25% |
| 结构 | #1D7874 | ink teal | 12% |
| 强调一 | #D62828 | poster red | 10% |
| 强调二 | #E9B44C | mustard | 8% |
- 温度：暖复古纸调；照片素材去饱和偏灰，色纸高饱和。
- 渐变政策：禁止；一切过渡靠网点密度。

## 四、光线模型
- 光源模型：平面拼贴无全局光；偶用扫描仪硬白光作特效。
- 阴影规则：剪片下 1-2px 硬投影（纸片厚度证据）；禁软影。
- 特效光政策：禁辉光；「亮」用纸色镂空或白纸边表达。
- 调色风格名：aged-print-dada。

## 五、质感与瑕疵参数
- 主纹理：半调网点覆盖所有照片素材。
- 次纹理：撕纸毛边、胶水渍、胶带痕、印刷褪色。
- 颗粒等级：2/3（prompt 词：visible newsprint grain and halftone dots）。
- 瑕疵参数：毛边宽 1-3mm 感；胶渍每屏 1-2 处；黄化不均匀。
- 边缘品质：剪刀毛边 + 白纸缘；做旧等级：aged。

## 六、形状与线条
- 形状基元：人体局部（手/眼）、古典雕像、几何色纸块的错位嫁接。
- 圆角与轮廓：剪刀决定轮廓——直线也有手剪的微颤。
- 描边系统：无描边；手绘涂鸦线（铅笔/蜡笔质感）穿插作批注。
- 负空间：纸底留 25-35%，拼贴不满铺。

## 七、材质媒介宣称
- mediumClaim（逐字）：a mixed-media cut-paper collage assembled from halftone magazine scraps on aged paper。
- 材质隐喻：记忆=褪色照片；观点=色纸楔入；焦虑=密集涂鸦线。
- 表面处理：哑光纸面，禁任何光泽。

## 八、构图与版式
- 默认景别：桌面全景拼贴、单一嫁接体中景、局部缝合处特写。
- 视角：正视平面（扫描仪视角）。
- 留白：25-35%；构图故意失衡，重心偏一侧。
- 密度上限：3-5 个素材组；比例失衡是修辞（重要即放大）。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：老宋体剪贴字 / 打字机等宽体（字符各自歪斜）；body：思源宋体。
- 层级：标题 56 / 正文 24px；标题像铅字一颗颗贴上去。
- 图内文字政策：图像生成默认 no text；铅字效果由 HTML 层逐字歪斜排版。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
surreal mixed-media collage still, vintage halftone magazine cutouts of hands eyes and classical marble statues reassembled on aged kraft paper, scissor-cut ragged edges with white paper rims, glue stains and tape marks, bold solid red and ink-teal paper shapes wedged between photos, mustard accents, hand-scrawled doodle lines crossing the composition, deliberately wrong scale relationships, dada photomontage logic, visible newsprint grain and halftone dots, flat scanner light with tiny hard paper shadows

NEGATIVE（内联负面，附加在主体描述之后）：
no clean digital edges, no smooth gradients, no 3D render, no photorealistic lighting, no anti-aliased vector shapes, no consistent perspective, no modern stock photos, no glossy surfaces, no neat alignment, no soft drop shadows, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: aged paper #E8DCC3, halftone black #1C1C1C, ink teal #1D7874, poster red #D62828, mustard #E9B44C

- 示例·远景：A tabletop theater of giant cut-out eyes orbiting a tiny marble statue on aged paper, red paper wedges radiating, 接逐字后缀 + 色板行。
- 示例·中景：A halftone hand ten times too large offering a tiny cut-out brain to a statue head, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of a torn photo seam held by yellowed tape, doodle arrows circling the joint, 接逐字后缀 + 色板行。
- 冲突词黑名单：seamless / polished / realistic render / smooth / modern clean。

## 十一、动效人格
- 能量：medium；缓动人格：12fps steppy 顿挫，关节铰链旋转，动作踩切分音。
- 入场：方向滑入（ent-slide-fade，剪片拍上桌）与遮罩揭示（ent-mask-reveal 撕纸式）。
- 强调：冲击抖动（emp-shake，配快门咔嗒）与比例暴力缩放（emp-pulse 夸张版）。
- 退场：加速滑出（ext-slide-accel，剪片被抽走）。
- 转场：硬切（trn-hard-cut）与遮罩擦除（trn-wipe-mask，大剪片扫过）。
- 禁忌：60fps 丝滑补间、软叠化、优雅缓动——顺滑即出戏。

## 复刻钥匙

- **素材必须有出处**：半调网点+黄化+毛边三件套缺一，剪片就成了干净数字贴图。
- **比例故意失衡**：重要的东西放大十倍是本风格的修辞学，比例合理反而错。
- **纸片厚度证据**：1-2px 硬投影与白纸缘让剪片「浮」在纸上，软影即出戏。

## 十二、验收清单
- [ ] 照片素材全部带半调网点与做旧。
- [ ] 剪边有毛边与白纸缘。
- [ ] 有胶水渍/胶带痕至少一处。
- [ ] 比例故意失衡（有明显放大修辞）。
- [ ] 色纸块为高饱和实色，照片为去饱和灰调。
- [ ] 硬投影 1-2px，无软影。
- [ ] 有手绘涂鸦线穿插。
- [ ] 无干净数字边缘混入。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：主嫁接体的图底关系清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-kinetic-type',
    name: '巨屏动态字体',
    nameEn: 'Kinetic Type Takeover',
    category: '趋势前沿',
    description: '文字就是全部画面——可变字体在电光蓝底上行走、扭曲、爆裂，字母表演出比插画更强的能量，荷兰设计学派的屏幕原生暴击。',
    suitableFor: '术语卡、章节标题、概念大字、开场倒计时、宣言金句',
    palette: {
      bg: '#1508FF',
      primary: '#FFFFFF',
      secondary: '#050505',
      accent: ['#FF3200', '#00FF87'],
    },
    fonts: { display: 'MiSans VF / 得意黑（宽窄轴动画）', body: '思源黑体 / MiSans' },
    mood: ['暴烈', '纯粹', '屏幕原生', '节拍'],
    forbidden: ['插画与图像元素（字即画面，禁配图）', '柔和低对比配色（RGB 纯色直出）', '整体缩放代替字形变形（必须可变轴/路径级）', '纹理颗粒做旧', '一屏超过一句话'],
    motionDefaults: {
      energy: 'high',
      easePersona: '节拍暴击：expo.out 甩入急停，字形形变与音效逐帧咬合，快而狠',
      entranceStyle: '逐词级联（ent-text-cascade）暴力版与方向滑入（ent-slide-fade）大位移；字母可逐个砸落',
      transitionStyle: '硬切（trn-hard-cut）与曝光闪切（trn-flash-cut，用下一屏底色）；字挤爆画面即是转场',
      notes: '字重/宽窄轴做动画主通道；波浪、行走、弹跳字为签名动作；每屏一句话，音效卡在形变峰值',
    },
    mediumClaim: 'a screen-native kinetic typography poster in pure RGB flat color',
    texture: {
      heroTexture: 'none, pure digital flat color',
      secondary: [],
      grainLevel: 0,
      grainPromptWord: 'zero texture, screen-pure flats',
      edgeQuality: 'crisp vector letterform edges, distortion happens in the skeleton not the surface',
      agingLevel: 'new',
    },
    lighting: {
      model: '无光照概念，屏幕原色直出',
      shadow: '无阴影',
      gradeName: 'rgb-poster-direct',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'kinetic typography poster frame, gigantic variable-font letterforms caught mid-distortion on an electric blue field, letters stretching walking and bending across a strict grid, pure RGB palette of white black signal orange-red and neon green, no imagery only type as the entire composition, screen-native maximal contrast, Dutch graphic design school energy, crisp vector letterform edges, flat color with zero texture, one short word or phrase dominating the full frame',
      negativePrompt: 'no illustrations, no photographs, no 3D extruded text, no gradients, no drop shadows, no grain or texture, no decorative flourishes, no small body text, no muted colors, no more than one phrase per frame, no text, no watermark',
      paletteLine: 'Palette: electric blue #1508FF field, white #FFFFFF type, black #050505, signal orange-red #FF3200, neon green #00FF87',
      bannedWords: ['elegant serif', 'vintage', 'textured', 'subtle', 'photograph'],
    },
    rendering: {
      cssVars: { '--bg': '#1508FF', '--primary': '#FFFFFF', '--secondary': '#050505', '--accent': '#FF3200', '--accent-2': '#00FF87' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '暴烈而纯粹，像电光蓝巨屏上一记字体的重拳',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'gigantic variable-font letterforms mid-distortion, pure RGB flats, maximal contrast',
    },
    temperature: {
      axis: 'cool',
      register: 'rgb-screen-native',
      kelvinHint: '无光温概念，屏幕原色直出',
      promptWords: 'electric blue field with white black and signal accents at full saturation',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'pure screen light, untouchable',
      imperfection: 'none, zero texture is the doctrine',
      promptWords: 'flat color with zero texture, crisp vector letterform edges, screen-pure flats',
    },
    referenceAnchors: [
      { term: 'Dutch graphic design school kinetic type', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '易带出具体工作室标识与展节 logo，需 no logos' },
      { term: 'variable font specimen poster', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '可能追加字体名称与字重标注小字' },
    ],
    lightingScript: {
      keySource: 'none, direct screen color（无光照，屏幕原色）',
      direction: 'not applicable',
      quality: 'flat',
      fillAndShadow: 'no shadows at all',
      rim: 'none',
      atmosphere: 'vacuum-pure digital field',
      contrastRatio: 'maximal, white and black type on pure color',
      promptLine: 'no lighting model, pure RGB flat fields with maximal type contrast, zero shadows zero texture',
    },
    feelLexicon: [
      { feel: '字即画面', channel: 'composition', promptPhrase: 'type as the entire composition, no imagery', avoidWords: ['illustration', 'photograph'] },
      { feel: '形变的暴力', channel: 'combo', promptPhrase: 'letterforms caught mid-distortion, stretching walking bending', avoidWords: ['static type', 'uniform scaling'] },
      { feel: '两极构图', channel: 'composition', promptPhrase: 'either full-bleed takeover or a single small word centered in emptiness', avoidWords: ['moderate balanced layout'] },
    ],
    negativeDiscipline: [
      { avoid: 'illustrations and photographs', insteadSay: 'letterforms as the only content on a pure color field', severity: 'hard' },
      { avoid: 'gradients texture and drop shadows', insteadSay: 'flat RGB color with crisp vector edges', severity: 'hard' },
      { avoid: 'more than one phrase per frame', insteadSay: 'one short dominating word or phrase per frame', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：electric blue #1508FF 底（或整屏切换色）、白黑字压场、零纹理零阴影、一屏一句。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the word and its distortion, keep the flat field, palette and type-only rule the same。',
    design: `# DESIGN：巨屏动态字体（Kinetic Type Takeover）

## 一、元信息与定位
- id：st-kinetic-type ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 31）
- 一句话 DNA：文字即全部画面，可变字体在纯 RGB 底上行走扭曲爆裂。
- 家族/年代/地域：动态字体设计 / 2020s / 荷兰平面设计学派与全球巨屏字体节文化
- 适用：术语卡、章节标题、概念金句、倒计时；不适用：具象场景叙事、数据图表。

## 二、参考源流
- 源流：以脚本驱动动态标识闻名的荷兰设计工作室及其发起的全球巨屏动态设计节展映传统，溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：kinetic typography、variable-font distortion、Dutch design school energy。
- 判断基准：把字删掉画面就空无一物——字之外不允许有内容。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #1508FF | electric blue | 55% |
| 主色 | #FFFFFF | white type | 25% |
| 结构 | #050505 | black | 10% |
| 强调一 | #FF3200 | signal orange-red | 6% |
| 强调二 | #00FF87 | neon green | 4% |
- 温度：RGB 纯色系无温度概念；饱和策略：极高饱和直出，禁一切调和。
- 渐变政策：禁止。底色可整屏切换（蓝屏→红屏），但屏内纯色。

## 四、光线模型
- 光源模型：无光照概念，屏幕原色直出。
- 阴影规则：无阴影。
- 特效光政策：全禁——对比度就是光。
- 调色风格名：rgb-poster-direct。

## 五、质感与瑕疵参数
- 主纹理：无，纯数字平色。
- 次纹理：无。
- 颗粒等级：0/3（prompt 词：zero texture, screen-pure flats）。
- 瑕疵参数：全部为零——洁净的暴力。
- 边缘品质：字形矢量锐边；形变发生在字骨架不在表面；做旧等级：new。

## 六、形状与线条
- 形状基元：字母与汉字本身——宽窄轴拉伸、路径变形、网格阵列。
- 圆角与轮廓：跟随字体设计；不外加圆角处理。
- 描边系统：默认实心字；描边字仅作第二层重复纹理（同字重复阵列）。
- 负空间：字与画布边缘的张力就是构图；字可顶满出血。

## 七、材质媒介宣称
- mediumClaim（逐字）：a screen-native kinetic typography poster in pure RGB flat color。
- 材质隐喻：强调=字重瞬间增大；紧张=字距压缩；释放=字形爆开成碎片阵列。
- 表面处理：无表面概念，纯屏幕色。

## 八、构图与版式
- 默认景别：满版大字（占屏 80-100%）、字阵列全景、单字母特写。
- 视角：正视平面。
- 留白：可为零（顶满）或极大（一个小字居中）——两极都合法，中庸不合法。
- 密度上限：一屏一句话（≤6 个词或 8 个汉字）。
- 字幕安全区：本风格字即字幕，底部安全区豁免但保持出血意识。

## 九、字体与图文政策
- display：MiSans VF / 得意黑，用宽窄/字重轴做动画；body：思源黑体（仅注释用）。
- 层级：主字 200-400px 级；无副标题层级——字的大小差即层级。
- 图内文字政策：本风格例外——文字是画面本体，由 HTML/渲染层排版实现，图像生成仍 no text（字形交给排版引擎，图像模型只出底色场）。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
kinetic typography poster frame, gigantic variable-font letterforms caught mid-distortion on an electric blue field, letters stretching walking and bending across a strict grid, pure RGB palette of white black signal orange-red and neon green, no imagery only type as the entire composition, screen-native maximal contrast, Dutch graphic design school energy, crisp vector letterform edges, flat color with zero texture, one short word or phrase dominating the full frame

NEGATIVE（内联负面，附加在主体描述之后）：
no illustrations, no photographs, no 3D extruded text, no gradients, no drop shadows, no grain or texture, no decorative flourishes, no small body text, no muted colors, no more than one phrase per frame, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: electric blue #1508FF field, white #FFFFFF type, black #050505, signal orange-red #FF3200, neon green #00FF87

- 示例·远景：A single giant white letterform bending like a walking figure across an empty electric blue field, 接逐字后缀 + 色板行。
- 示例·中景：A word squeezed between the top and bottom edges of the frame, letters compressing mid-collision, 接逐字后缀 + 色板行。
- 示例·特写：Extreme close-up of one letter splitting into a neon green repeat-grid of itself, 接逐字后缀 + 色板行。
- 冲突词黑名单：elegant serif / vintage / textured / subtle / photograph。

## 十一、动效人格
- 能量：high；缓动人格：expo.out 甩入急停，形变与音效逐帧咬合。
- 入场：逐词级联（ent-text-cascade）暴力版；方向滑入（ent-slide-fade）大位移砸落。
- 强调：关键词强调（txt-keyword-pop）字重瞬变版；冲击抖动（emp-shake）配额内用于最重一击。
- 退场：加速滑出（ext-slide-accel），字被下一句挤出画面。
- 转场：硬切（trn-hard-cut）与曝光闪切（trn-flash-cut，闪色取下一屏底色）。
- 禁忌：缓慢漂移、柔和叠化、字形整体等比缩放代替轴向形变。

## 复刻钥匙

- **字外无物**：删掉文字画面即空——出现任何插画、照片或装饰即判死刑。
- **字骨架级形变**：拉伸压缩弯折发生在可变轴与路径上，整体等比缩放是假动作。
- **RGB 纯色直出**：电光蓝底+白黑字+信号色点缀，零纹理零阴影零渐变。

## 十二、验收清单
- [ ] 画面除文字外无任何图形内容。
- [ ] 字形处于形变中（拉伸/压缩/弯折可读）。
- [ ] 底色为纯色场，无渐变无纹理。
- [ ] 对比度极高（白/黑字压纯色底）。
- [ ] 一屏只有一句话。
- [ ] 强调色 ≤2 处且面积小。
- [ ] 无投影无描边装饰。
- [ ] 构图两极化：顶满或极空。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：字的黑白结构依然构成画面。
`,
    builtIn: true,
  },
  {
    id: 'st-clay-stopmotion',
    name: '黏土定格质感',
    nameEn: 'Clay Stop-Motion Render',
    category: '趋势前沿',
    description: '数字造的黏土定格片场：指纹、捏痕、12fps 抖动一应俱全，暖到想伸手捏一下的科普手办世界。',
    suitableFor: '儿童科学、生物、食品科学、健康习惯、生活常识',
    palette: {
      bg: '#FBEFE3',
      primary: '#5D4037',
      secondary: '#F2A6A0',
      accent: ['#A8D8EA', '#F9E2AE'],
    },
    fonts: { display: '站酷快乐体 / 汉仪小麦体', body: '思源黑体 / Noto Sans SC' },
    mood: ['拙朴', '手办感', '温暖', '呆萌'],
    forbidden: ['光滑无痕的表面（指纹捏痕是生命）', '流畅 24fps 以上顺滑动画（必须 on twos/threes）', 'CG 全局光渲染感（灯光按实体模型台打）', '锐利边缘与精确几何', '冷色调硬光'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '定格片场的拙：12fps 抽帧 + 微抖动 jitter，动作朴实带一点点笨，可爱在不完美里',
      entranceStyle: '自下升起（ent-rise）像被手摆上台面；弹性放大（ent-pop-scale）小幅捏出来版',
      transitionStyle: '遮罩擦除（trn-wipe-mask，一只大黏土手扫过）与硬切（trn-hard-cut）换景',
      notes: '全片 on twos/threes 抽帧；表情切换用换嘴型式（replacement）跳变而非补间；道具轻微位置抖动保留手摆痕迹',
    },
    mediumClaim: 'a hand-sculpted claymation miniature scene shot on a warm model-table set',
    texture: {
      heroTexture: 'plasticine surface with visible fingerprints and sculpting dents',
      secondary: ['felt and fabric props', 'miniature set imperfections'],
      grainLevel: 1,
      grainPromptWord: 'subtle photographic grain from miniature photography',
      edgeQuality: 'soft wobbly hand-sculpted edges',
      agingLevel: 'lightly worn',
    },
    lighting: {
      model: '模型台暖柔光（实拍布光逻辑），单主光 + 反光板补光',
      shadow: '柔和暖影落在台面，微距浅景深焦外',
      gradeName: 'warm-model-table',
    },
    eraArtifacts: ['定格动画的逐格微抖', '换嘴型表情的替换痕迹', '台面道具的手摆偏移'],
    promptKit: {
      styleSuffix: 'claymation style miniature still, hand-sculpted plasticine characters with visible fingerprints and sculpting dents, pastel cream terracotta powder-blue and butter palette, felt and fabric props on a tiny model-table set, warm soft studio light like a real stop-motion stage, shallow macro depth of field with gentle bokeh, soft wobbly hand-sculpted edges, stop-motion charm shot on twos, subtle photographic grain, cozy handcrafted science scene, everything looks touchable and slightly imperfect',
      negativePrompt: 'no smooth flawless CG surfaces, no sharp vector edges, no fluid motion-blur look, no photorealistic humans, no cold blue lighting, no glossy plastic sheen, no clean digital gradients, no hard geometry, no miniature-breaking scale errors, no dark moody atmosphere, no text, no watermark',
      paletteLine: 'Palette: cream #FBEFE3 set, cocoa #5D4037 details, terracotta pink #F2A6A0, powder blue #A8D8EA, butter yellow #F9E2AE',
      bannedWords: ['sleek', 'polished CG', 'sharp', 'hyperreal', 'cinematic dark'],
    },
    rendering: {
      cssVars: { '--bg': '#FBEFE3', '--primary': '#5D4037', '--secondary': '#F2A6A0', '--accent': '#A8D8EA', '--accent-2': '#F9E2AE' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.12,
    },
    firstImpression: {
      oneLiner: '温暖而手作，像模型台上一颗还留着指温的黏土星球',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'hand-sculpted claymation charm, visible fingerprints, warm model-table light',
    },
    temperature: {
      axis: 'warm',
      register: 'cozy-handcraft',
      kelvinHint: '暖主光约 3200K 模型台钨丝感',
      promptWords: 'warm cream set bathed in soft tungsten studio light',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'thumb-dented plasticine you want to squeeze',
      imperfection: 'visible fingerprints, sculpting dents, wobbly hand-made edges',
      promptWords: 'matte clay surface with fingerprints and sculpting dents, soft wobbly edges, subtle photographic grain',
    },
    referenceAnchors: [
      { term: 'claymation stop-motion studio tradition', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出经典黏土动画角色造型（狗与发明家一类），需声明 original characters only' },
      { term: 'miniature model-table photography', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加摄影棚器材与支架穿帮元素' },
    ],
    lightingScript: {
      keySource: 'single warm key like a real stop-motion stage（模型台单主光）',
      direction: 'warm key from upper left',
      quality: 'soft',
      fillAndShadow: 'gentle fill, soft miniature shadows grounding each prop',
      rim: 'none, matte clay eats rim light',
      atmosphere: 'cozy workshop air, shallow macro depth of field',
      contrastRatio: 'mid-low warm contrast',
      promptLine: 'warm soft studio key light on a tiny model-table set, gentle grounded shadows, shallow macro depth of field with bokeh',
    },
    feelLexicon: [
      { feel: '手作温度', channel: 'surface', promptPhrase: 'visible fingerprints and sculpting dents in matte plasticine', avoidWords: ['smooth flawless CG', 'polished'] },
      { feel: '定格顿挫', channel: 'combo', promptPhrase: 'stop-motion charm shot on twos, posed not blurred', avoidWords: ['motion blur', 'fluid 60fps'] },
      { feel: '微缩片场', channel: 'composition', promptPhrase: 'tiny model-table set with felt and fabric props', avoidWords: ['vast realistic environment'] },
    ],
    negativeDiscipline: [
      { avoid: 'smooth flawless CG surfaces', insteadSay: 'hand-sculpted clay with fingerprints and dents', severity: 'hard' },
      { avoid: 'fluid motion-blur look', insteadSay: 'stop-motion poses shot on twos with steppy charm', severity: 'hard' },
      { avoid: 'cold blue dramatic lighting', insteadSay: 'warm single-key model-table light', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：cream #FBEFE3 台面、指纹捏痕证据、单暖主光、浅景深微距。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the clay subject and props, keep the sculpting marks, warm light and miniature stage feel the same。',
    design: `# DESIGN：黏土定格质感（Clay Stop-Motion Render）

## 一、元信息与定位
- id：st-clay-stopmotion ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 32）
- 一句话 DNA：数字复刻的黏土定格片场，指纹捏痕与 12fps 抖动俱全。
- 家族/年代/地域：定格质感 3D / 2024-2026 数字工具复兴 / 英式黏土动画传统
- 适用：儿童科学、生物、食品、健康；不适用：高冷科技、精密工程。

## 二、参考源流
- 源流：三维软件社区的黏土定格工作流趋势（抽帧插件、定格风格化工具），复刻英式黏土动画片厂的质感语言。
- 英文 prompt 一律用可执行描述替代：claymation、plasticine with fingerprints、stop-motion on twos。
- 判断基准：表面必须能看到指纹与捏痕——「被人手碰过」是全部说服力。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #FBEFE3 | cream set | 45% |
| 主色 | #5D4037 | cocoa | 15% |
| 结构 | #F2A6A0 | terracotta pink | 15% |
| 强调一 | #A8D8EA | powder blue | 15% |
| 强调二 | #F9E2AE | butter yellow | 10% |
- 温度：暖粉彩；饱和策略：低饱和马卡龙，禁高饱和纯色。
- 渐变政策：禁图形渐变；过渡由灯光与材质自然形成。

## 四、光线模型
- 光源模型：模型台布光——单主暖柔光 + 反光板补，像真实定格片场。
- 阴影规则：柔和暖影落台面；微距浅景深让背景柔糊。
- 特效光政策：禁辉光与体积光；「氛围」靠焦外与暖色温。
- 调色风格名：warm-model-table。

## 五、质感与瑕疵参数
- 主纹理：黏土表面的指纹与捏痕（Voronoi 微凸起感）。
- 次纹理：毛毡/织物道具、微缩布景的手作不完美。
- 颗粒等级：1/3（prompt 词：subtle photographic grain from miniature photography）。
- 瑕疵参数：指纹密度中等；道具摆放 1-2px 偏移；逐格微抖常驻。
- 边缘品质：柔软微波浪的手捏边缘；做旧等级：lightly worn。

## 六、形状与线条
- 形状基元：捏出来的不完美圆润形、粗短四肢、微歪的道具。
- 圆角与轮廓：无精确圆角——一切边缘带手捏波动。
- 描边系统：无描边（3D 实体）。
- 负空间：台面留 30-40% 空区，布景不塞满。

## 七、材质媒介宣称
- mediumClaim（逐字）：a hand-sculpted claymation miniature scene shot on a warm model-table set。
- 材质隐喻：细胞/器官=彩色黏土球；水=玻璃纸波浪；草地=毛毡；云=棉花。
- 表面处理：哑光黏土，高光小而柔。

## 八、构图与版式
- 默认景别：台面全景（微缩世界）、角色中景、捏痕材质特写。
- 视角：微距平视或轻俯视，浅景深常驻。
- 留白：30-40%；主体在焦点平面，背景柔糊。
- 密度上限：1 主角 + 2-3 道具。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：站酷快乐体 / 汉仪小麦体（手作感）；body：思源黑体。
- 层级：标题 56 / 正文 26px，行距偏松。
- 图内文字政策：图像生成默认 no text；文字由 HTML 层叠加，可做剪纸字效果。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
claymation style miniature still, hand-sculpted plasticine characters with visible fingerprints and sculpting dents, pastel cream terracotta powder-blue and butter palette, felt and fabric props on a tiny model-table set, warm soft studio light like a real stop-motion stage, shallow macro depth of field with gentle bokeh, soft wobbly hand-sculpted edges, stop-motion charm shot on twos, subtle photographic grain, cozy handcrafted science scene, everything looks touchable and slightly imperfect

NEGATIVE（内联负面，附加在主体描述之后）：
no smooth flawless CG surfaces, no sharp vector edges, no fluid motion-blur look, no photorealistic humans, no cold blue lighting, no glossy plastic sheen, no clean digital gradients, no hard geometry, no miniature-breaking scale errors, no dark moody atmosphere, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: cream #FBEFE3 set, cocoa #5D4037 details, terracotta pink #F2A6A0, powder blue #A8D8EA, butter yellow #F9E2AE

- 示例·远景：A tiny clay village on a model table, felt trees and a cotton cloud on wire, warm key light from the left, 接逐字后缀 + 色板行。
- 示例·中景：A plasticine character with fingerprint-dented cheeks holding a butter-yellow clay sun, 接逐字后缀 + 色板行。
- 示例·特写：Macro close-up of clay cell spheres splitting, sculpting dents and fingerprints visible, felt base blurred behind, 接逐字后缀 + 色板行。
- 冲突词黑名单：sleek / polished CG / sharp / hyperreal / cinematic dark。

## 十一、动效人格
- 能量：medium；缓动人格：12fps 抽帧 + 微抖动，朴实带笨拙的可爱。
- 入场：自下升起（ent-rise，像被手摆上台）；弹性放大（ent-pop-scale）小幅。
- 强调：脉冲缩放（emp-pulse，捏一下的挤压感）；底线描画（emp-underline-draw）手绘版。
- 退场：收缩消失（ext-shrink-fade，被手拿走感）。
- 转场：遮罩擦除（trn-wipe-mask，大黏土手扫过）与硬切（trn-hard-cut）。
- 禁忌：丝滑 60fps 补间、运动模糊、精确机械运动——顺滑即穿帮。

## 复刻钥匙

- **指纹与捏痕**：黏土表面必须留手的证据，光滑完美的 CG 面即穿帮。
- **模型台单暖主光**：像真实定格片场一盏钨丝灯，冷光或多光源即出戏。
- **12fps 定格顿挫**：姿态是摆出来的不是算出来的，运动模糊出现即散架。

## 十二、验收清单
- [ ] 黏土表面可见指纹或捏痕。
- [ ] 边缘柔软微波浪，无锐利直边。
- [ ] 灯光像模型台实拍（单主光暖色）。
- [ ] 浅景深与焦外光斑存在。
- [ ] 全色板低饱和粉彩。
- [ ] 有毛毡/织物等异材质道具。
- [ ] 姿态定格感（非动态模糊）。
- [ ] 无光滑 CG 表面穿帮。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：主角剪影圆润可辨。
`,
    builtIn: true,
  },
  {
    id: 'st-acid-toyworld',
    name: '酸性玩具乐园',
    nameEn: 'Acid-Pastel Toy World',
    category: '趋势前沿',
    description: '果冻质感的低多边形小世界：豆芽四肢的软糖小人在过饱和粉彩郊区慢悠悠漂浮——稚拙又迷幻，怪而治愈。',
    suitableFor: '青少年科学、心理与情绪、互联网文化、生态寓言',
    palette: {
      bg: '#B8E1FF',
      primary: '#4A3B78',
      secondary: '#C7F464',
      accent: ['#FFA0D2', '#FFB347'],
    },
    fonts: { display: '站酷庆科黄油体 / Baloo 2', body: '思源黑体 / Noto Sans SC' },
    mood: ['稚拙', '迷幻', '治愈', '松弛'],
    forbidden: ['精修高模（宁拙勿巧，保留低模棱角）', '普通马卡龙淡彩（必须过饱和的 acid pastel）', '戏剧性阴影与暗黑氛围', '写实人体比例', '快速高能剪辑'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '果冻的松弛：sine.inOut 慢漂浮与蠕动，deadpan 停顿制造冷幽默，从不着急',
      entranceStyle: '自下升起（ent-rise）慢速漂浮版；模糊聚焦（ent-blur-focus）梦境感',
      transitionStyle: '整体推移（trn-push）慢速换景；失焦叠化（trn-defocus-dissolve）午后走神式',
      notes: '角色永远在轻微蠕动（amb-breathing ±3%）；镜头慢横移（cam-pan）巡览小世界；节奏 ambient 松弛，停顿即表演',
    },
    mediumClaim: 'a squishy low-poly 3D toy world with smooth goopy plastic materials',
    texture: {
      heroTexture: 'smooth gummy plastic with small round highlights',
      secondary: ['visible low-poly facets on organic shapes'],
      grainLevel: 0,
      grainPromptWord: 'clean soft render, no grain',
      edgeQuality: 'chunky low-poly edges kept deliberately naive',
      agingLevel: 'new',
    },
    lighting: {
      model: '均匀糖果光 + 淡淡日光过曝感，无戏剧阴影',
      shadow: '极浅的柔和地面影，几乎透明',
      gradeName: 'sun-drenched-acid-pastel',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'squishy low-poly 3D toy world, gumdrop characters with bean-sprout limbs and tiny dot faces, acid-pastel palette of bubblegum pink lime tangerine and bubble blue pushed past normal saturation, smooth goopy plastic materials with small round highlights, deliberately naive low-poly facets on clouds and trees, sun-drenched dreamy suburban miniature set, even candy lighting with almost no shadows, surreal cozy indie animation aesthetic, slow floating deadpan mood, clean soft render with no grain',
      negativePrompt: 'no high-detail sculpting, no realistic anatomy, no dramatic shadows, no dark moody palette, no gritty texture, no film grain, no photorealism, no sharp metallic surfaces, no ordinary soft pastel restraint, no crowded scenes, no text, no watermark',
      paletteLine: 'Palette: bubble blue #B8E1FF sky, deep plum #4A3B78 details, acid lime #C7F464, bubblegum pink #FFA0D2, tangerine #FFB347',
      bannedWords: ['realistic', 'gritty', 'dark', 'detailed sculpt', 'muted'],
    },
    rendering: {
      cssVars: { '--bg': '#B8E1FF', '--primary': '#4A3B78', '--secondary': '#C7F464', '--accent': '#FFA0D2', '--accent-2': '#FFB347' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.05,
    },
    firstImpression: {
      oneLiner: '稚拙而迷幻，像午后梦里一块慢慢漂浮的软糖郊区',
      priceFeel: 'playful-cheap',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'squishy low-poly toy world, acid-pastel oversaturation, slow floating deadpan mood',
    },
    temperature: {
      axis: 'mixed',
      register: 'sun-drenched-dreamy',
      kelvinHint: '日光过曝的清亮感',
      promptWords: 'cool bubble-blue sky with warm tangerine and pink accents, sun-drenched brightness',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'goopy gummy plastic you could squish',
      imperfection: 'deliberately naive low-poly facets on organic shapes',
      promptWords: 'smooth goopy plastic with small round highlights, visible low-poly facets, clean soft render',
    },
    referenceAnchors: [
      { term: 'browser-based indie 3D animation scene', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出独立动画长片的具体角色设定，需声明 original gumdrop characters' },
      { term: 'acid-pastel suburban miniature', type: 'place', strength: 'secondary', legality: 'safe', contentLeak: '可能追加真实郊区街景元素（车辆/招牌）' },
    ],
    lightingScript: {
      keySource: 'even candy light with faint daylight overexposure（均匀糖果光）',
      direction: 'ambient omnidirectional brightness',
      quality: 'flat',
      fillAndShadow: 'almost transparent soft ground shadows only',
      rim: 'none',
      atmosphere: 'dreamy sun-drenched haze-free air',
      contrastRatio: 'bright low-contrast, no drama',
      promptLine: 'even candy lighting with almost no shadows, faint sun-drenched overexposure, bright dreamy field',
    },
    feelLexicon: [
      { feel: '过饱和粉彩', channel: 'color', promptPhrase: 'acid-pastel palette pushed past normal saturation', avoidWords: ['muted', 'ordinary soft pastel'] },
      { feel: '宁拙勿巧', channel: 'surface', promptPhrase: 'deliberately naive low-poly facets kept chunky', avoidWords: ['high-detail sculpting', 'realistic anatomy'] },
      { feel: 'deadpan 治愈', channel: 'combo', promptPhrase: 'slow floating deadpan mood with dot-faced gumdrop characters', avoidWords: ['dramatic action', 'dark moody'] },
    ],
    negativeDiscipline: [
      { avoid: 'high-detail realistic sculpting', insteadSay: 'chunky naive low-poly forms with bean-sprout limbs', severity: 'hard' },
      { avoid: 'ordinary restrained pastel', insteadSay: 'acid pastel pushed past normal saturation', severity: 'hard' },
      { avoid: 'dramatic shadows and dark mood', insteadSay: 'even candy lighting with near-transparent shadows', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：bubble blue #B8E1FF 天空、acid pastel 过饱和、软糖材质小圆高光、低模棱面证据。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the characters and props, keep the palette saturation, gummy material and airy layout the same。',
    design: `# DESIGN：酸性玩具乐园（Acid-Pastel Toy World）

## 一、元信息与定位
- id：st-acid-toyworld ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 33）
- 一句话 DNA：果冻低模小世界 + 过饱和粉彩，稚拙迷幻的治愈系。
- 家族/年代/地域：独立 3D 动画 / 2020s / 网络原生独立创作者美学
- 适用：青少年科学、情绪心理、互联网文化、生态寓言；不适用：权威严肃叙事、精密拆解。

## 二、参考源流
- 源流：以浏览器级 3D 工具创作长片的独立动画人一脉——软糖质感、郊区日常、slacker 式冷幽默的完整世界观。
- 英文 prompt 一律用可执行描述替代：squishy low-poly toy world、gumdrop characters、acid-pastel palette。
- 判断基准：配色「粉彩但过饱和」——普通马卡龙不够怪；造型宁拙勿巧。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #B8E1FF | bubble blue sky | 40% |
| 主色 | #4A3B78 | deep plum | 12% |
| 结构 | #C7F464 | acid lime | 20% |
| 强调一 | #FFA0D2 | bubblegum pink | 18% |
| 强调二 | #FFB347 | tangerine | 10% |
- 温度：清凉底 + 暖点缀；饱和策略：acid pastel——粉彩色相推到过饱和。
- 渐变政策：天空允许极缓两档渐变；物体一律纯色。

## 四、光线模型
- 光源模型：均匀糖果光 + 淡淡日光过曝，全场亮调。
- 阴影规则：极浅柔地影，几乎透明；禁戏剧性投影。
- 特效光政策：轻微过曝白感合法；禁辉光与体积光。
- 调色风格名：sun-drenched-acid-pastel。

## 五、质感与瑕疵参数
- 主纹理：光滑软糖塑料，高光小而圆润。
- 次纹理：云朵树木保留可见低模棱面。
- 颗粒等级：0/3（prompt 词：clean soft render, no grain）。
- 瑕疵参数：低模棱角是唯一「瑕疵」，且是故意的；无颗粒无做旧。
- 边缘品质：低模棱边保留、整体圆钝；做旧等级：new。

## 六、形状与线条
- 形状基元：圆滚 blob 身体 + 豆芽细四肢的小人；云朵/树木道具化低模。
- 圆角与轮廓：大形圆钝、细节棱角——两种并存是本风格签名。
- 描边系统：无描边。
- 负空间：天空与地面留 40% 空旷，小世界不拥挤。

## 七、材质媒介宣称
- mediumClaim（逐字）：a squishy low-poly 3D toy world with smooth goopy plastic materials。
- 材质隐喻：情绪=身体形变（开心鼓起、沮丧融化）；网络=漂浮的符号玩具；自然=低模果冻树。
- 表面处理：软糖光泽——高光小圆点，禁大面积镜面。

## 八、构图与版式
- 默认景别：小世界全景（郊区舞台）、角色中景、道具特写。
- 视角：平视或轻微俯视，透视柔和。
- 留白：约 40%；地平线低置，天空占大头。
- 密度上限：1-2 个角色 + 3-4 个道具。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：站酷庆科黄油体 / Baloo 2（气泡圆体）；body：思源黑体。
- 层级：标题 56 / 正文 24px。
- 图内文字政策：图像生成默认 no text；文字由 HTML 层叠加。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
squishy low-poly 3D toy world, gumdrop characters with bean-sprout limbs and tiny dot faces, acid-pastel palette of bubblegum pink lime tangerine and bubble blue pushed past normal saturation, smooth goopy plastic materials with small round highlights, deliberately naive low-poly facets on clouds and trees, sun-drenched dreamy suburban miniature set, even candy lighting with almost no shadows, surreal cozy indie animation aesthetic, slow floating deadpan mood, clean soft render with no grain

NEGATIVE（内联负面，附加在主体描述之后）：
no high-detail sculpting, no realistic anatomy, no dramatic shadows, no dark moody palette, no gritty texture, no film grain, no photorealism, no sharp metallic surfaces, no ordinary soft pastel restraint, no crowded scenes, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: bubble blue #B8E1FF sky, deep plum #4A3B78 details, acid lime #C7F464, bubblegum pink #FFA0D2, tangerine #FFB347

- 示例·远景：A tiny suburban block of gummy houses and low-poly trees floating on a lime lawn island under a bubble blue sky, 接逐字后缀 + 色板行。
- 示例·中景：A gumdrop character with bean limbs watering a jelly flower twice its size, deadpan dot face, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of a pink goopy blob character melting slightly over a tangerine bench, small round highlight, 接逐字后缀 + 色板行。
- 冲突词黑名单：realistic / gritty / dark / detailed sculpt / muted。

## 十一、动效人格
- 能量：calm；缓动人格：sine.inOut 慢漂浮蠕动，deadpan 停顿即冷幽默。
- 入场：自下升起（ent-rise）慢漂浮版；模糊聚焦（ent-blur-focus）梦境感。
- 强调：脉冲缩放（emp-pulse，果冻挤压感）；光晕呼吸禁用（无光效世界）。
- 退场：收缩消失（ext-shrink-fade，融化式）。
- 转场：整体推移（trn-push）慢速与失焦叠化（trn-defocus-dissolve）；镜头横移（cam-pan）巡览。
- 保活：角色蠕动呼吸（amb-breathing ±3%）常驻。
- 禁忌：快切、高能弹跳连打、暗色氛围切换。

## 复刻钥匙

- **acid pastel 过饱和**：粉彩色相推过头才有迷幻感，普通马卡龙淡彩即平庸。
- **软糖材质+低模棱面**：大形圆钝细节带棱的双重签名，精修高模即失去稚拙。
- **deadpan 慢漂浮**：豆芽四肢点状脸慢悠悠蠕动，快节奏高能量即出戏。

## 十二、验收清单
- [ ] 配色为过饱和粉彩（acid pastel），非普通马卡龙。
- [ ] 材质像软糖：高光小而圆。
- [ ] 低模棱面在云/树等道具上可见。
- [ ] 角色为 blob 身体 + 豆芽四肢 + 点状五官。
- [ ] 全场亮调，无戏剧阴影。
- [ ] 场景松弛不拥挤，天空占比大。
- [ ] 零颗粒零做旧。
- [ ] 姿态带 deadpan 冷幽默感。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：角色与道具的色块关系清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-knitted-figures',
    name: '针织土豆角色',
    nameEn: 'Knitted Chunky Characters',
    category: '趋势前沿',
    description: '棒棒糖小头 + 敦实身体的时尚 3D 角色：针织毛线纹与真实布料褶皱，高饱和撞色像时装海报——反刻板的新世代人像语言。',
    suitableFor: '公共卫生、社会科学、多样性议题、运动科学、群像叙事',
    palette: {
      bg: '#2B2E83',
      primary: '#FFF3E4',
      secondary: '#F49BAB',
      accent: ['#9CE37D', '#FF8811'],
    },
    fonts: { display: '优设标题黑 / 阿里妈妈方円体', body: '思源黑体 / Noto Sans SC' },
    mood: ['时尚', '力量感', '织物', '撞色'],
    forbidden: ['正常头身比（头必须小、身必须敦实）', '光滑皮肤高光（皮肤是哑光的）', '无纹理的服装（布料必须有织物证据）', '灰暗背景（背景是时装棚单色纸）', '纤瘦刻板身材'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '时装秀的律动：power2.inOut 全身舞蹈式动作，布料次级摆动跟随，节奏踩音乐',
      entranceStyle: '自下升起（ent-rise）自信登台版；方向滑入（ent-slide-fade）走秀步入',
      transitionStyle: '整体推移（trn-push）换背景纸色；硬切（trn-hard-cut）卡音乐重拍',
      notes: '动作循环 loop 化（舞蹈短语重复）；布料与毛线的次级摆动是生命线；姿态自信舒展，禁拘谨小动作',
    },
    mediumClaim: 'a fashion-studio 3D character render with knitted yarn textures and tailored cloth simulation',
    texture: {
      heroTexture: 'knitted yarn loops and woven fabric weave, visible at close range',
      secondary: ['matte clay-like skin', 'seamless backdrop paper'],
      grainLevel: 1,
      grainPromptWord: 'soft photographic grain like studio film',
      edgeQuality: 'plump rounded silhouettes with crisp cloth folds',
      agingLevel: 'new',
    },
    lighting: {
      model: '时尚棚拍大柔光，光比小、肤色均匀',
      shadow: '背景纸上一枚浅色柔影',
      gradeName: 'fashion-editorial-pop',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'contemporary 3D character portrait, a chunky figure with a tiny lollipop head and strong rounded body, knitted yarn textures and tailored cloth simulation with crisp folds, matte clay-like skin with no gloss, bold clashing palette of indigo rose-pink sprout-green and bright orange, seamless single-color fashion backdrop paper, soft editorial studio lighting, empowering confident pose mid-movement, gender-neutral stylized proportions, craft details preserved in the weave, soft photographic grain like studio film',
      negativePrompt: 'no realistic head proportions, no glossy skin highlights, no untextured smooth clothing, no thin fashion-model bodies, no gray dull backgrounds, no dramatic hard shadows, no photorealistic faces, no cluttered scenes, no metallic surfaces, no dark horror mood, no text, no watermark',
      paletteLine: 'Palette: indigo #2B2E83 backdrop, cream #FFF3E4, rose pink #F49BAB, sprout green #9CE37D, bright orange #FF8811',
      bannedWords: ['skinny', 'realistic portrait', 'glossy', 'gloomy', 'corporate'],
    },
    rendering: {
      cssVars: { '--bg': '#2B2E83', '--primary': '#FFF3E4', '--secondary': '#F49BAB', '--accent': '#9CE37D', '--accent-2': '#FF8811' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '自信而温软，像时装棚里一位穿针织高定的圆润巨人',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'chunky lollipop-head figure in knitted couture, clashing editorial palette, empowering pose',
    },
    temperature: {
      axis: 'mixed',
      register: 'fashion-editorial',
      kelvinHint: '棚拍柔光约 5200K',
      promptWords: 'cool indigo backdrop against warm cream skin and hot orange garments',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'chunky knit you can count the loops of',
      imperfection: 'stray yarn ends and uneven weave, kept as craft evidence',
      promptWords: 'knitted yarn loops and woven fabric weave, matte clay-like skin, soft studio film grain',
    },
    referenceAnchors: [
      { term: 'contemporary 3D character design duo campaigns', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '易带出具体品牌 campaign 角色与 logo，需声明 original characters no logos' },
      { term: 'fashion editorial studio photography', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加杂志刊头排版与条码元素' },
    ],
    lightingScript: {
      keySource: 'large fashion softbox（时装棚大柔光箱）',
      direction: 'frontal-high wrapped key',
      quality: 'soft',
      fillAndShadow: 'small light ratio, one pale soft shadow on backdrop paper',
      rim: 'none, matte skin and knit absorb rim',
      atmosphere: 'clean studio air',
      contrastRatio: 'low ratio editorial evenness',
      promptLine: 'soft editorial studio lighting with small light ratio, one pale shadow on seamless backdrop paper, even matte skin tone',
    },
    feelLexicon: [
      { feel: '反刻板体型', channel: 'composition', promptPhrase: 'tiny lollipop head on a strong rounded body, gender-neutral proportions', avoidWords: ['realistic proportions', 'thin fashion-model bodies'] },
      { feel: '织物证据', channel: 'surface', promptPhrase: 'knitted yarn loops and crisp tailored cloth folds visible up close', avoidWords: ['untextured smooth clothing', 'glossy'] },
      { feel: '时装撞色', channel: 'color', promptPhrase: 'bold clashing palette on a seamless single-color backdrop', avoidWords: ['gray dull background', 'muted corporate'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic head proportions', insteadSay: 'tiny lollipop head on a chunky rounded body', severity: 'hard' },
      { avoid: 'glossy skin highlights', insteadSay: 'matte clay-like skin with even tone', severity: 'hard' },
      { avoid: 'untextured smooth clothing', insteadSay: 'knitted yarn and woven fabric with visible weave', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：indigo #2B2E83 背景纸、小头敦身比例、针织织纹证据、哑光皮肤。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the outfit colors and pose, keep the body proportions, knit textures and studio backdrop the same。',
    design: `# DESIGN：针织土豆角色（Knitted Chunky Characters）

## 一、元信息与定位
- id：st-knitted-figures ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 34）
- 一句话 DNA：小头敦身的时尚 3D 角色，针织纹理与高饱和撞色的新世代人像。
- 家族/年代/地域：3D 角色设计 / 2018-2020s / 巴塞罗那-伦敦角色设计双人组引领的品牌角色潮
- 适用：公共卫生、社会科学、多样性、运动；不适用：精密工程、暗黑严肃叙事。

## 二、参考源流
- 源流：以「反刻板身材 + 织物工艺」出圈的角色设计工作室为国际品牌与公益组织做的群像 campaign，溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：chunky figure with tiny lollipop head、knitted yarn textures、fashion studio backdrop。
- 判断基准：头身比必须反着来（头小身大）；近看服装能数出毛线圈。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #2B2E83 | indigo backdrop | 40% |
| 主色 | #FFF3E4 | cream | 15% |
| 结构 | #F49BAB | rose pink | 18% |
| 强调一 | #9CE37D | sprout green | 15% |
| 强调二 | #FF8811 | bright orange | 12% |
- 温度：冷底暖装的撞色结构；饱和策略：时装海报级高饱和，但面积讲究。
- 渐变政策：禁图形渐变；色彩以服装色块与背景纸呈现。

## 四、光线模型
- 光源模型：时尚棚拍大柔光箱，光比小、肤色均匀亮。
- 阴影规则：背景纸上一枚浅柔影；禁硬边影。
- 特效光政策：禁辉光；质感全靠织物在柔光下的细腻起伏。
- 调色风格名：fashion-editorial-pop。

## 五、质感与瑕疵参数
- 主纹理：针织毛线圈与梭织布纹（近景可辨织法）。
- 次纹理：哑光黏土感皮肤、无缝背景纸。
- 颗粒等级：1/3（prompt 词：soft photographic grain like studio film）。
- 瑕疵参数：保留手工艺痕迹（线头、织纹不均）；无套准/做旧概念。
- 边缘品质：饱满圆润剪影 + 清晰布褶；做旧等级：new。

## 六、形状与线条
- 形状基元：小头大身的夸张比例、大块色面服装、圆润无性别化轮廓。
- 圆角与轮廓：体型全圆润；服装剪裁线是唯一「直线」。
- 描边系统：无描边。
- 负空间：背景纸留 35-45%，人物是绝对焦点。

## 七、材质媒介宣称
- mediumClaim（逐字）：a fashion-studio 3D character render with knitted yarn textures and tailored cloth simulation。
- 材质隐喻：身份=服装色块组合；活力=布料摆动；温度=毛线织纹密度。
- 表面处理：哑光皮肤 + 织物细节，禁塑料光。

## 八、构图与版式
- 默认景别：全身时装海报构图、上半身群像、织物微距特写。
- 视角：平视或轻微仰视（赋权视角）。
- 留白：35-45%；人物居中或三分线，姿态占满纵向。
- 密度上限：1-3 个角色（群像上限 3）。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：优设标题黑 / 阿里妈妈方円体（粗几何大标题）；body：思源黑体。
- 层级：标题 64 / 副题 34 / 正文 24px；标题可竖排贴边像杂志刊头。
- 图内文字政策：图像生成默认 no text；刊头文字由 HTML 层排版。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
contemporary 3D character portrait, a chunky figure with a tiny lollipop head and strong rounded body, knitted yarn textures and tailored cloth simulation with crisp folds, matte clay-like skin with no gloss, bold clashing palette of indigo rose-pink sprout-green and bright orange, seamless single-color fashion backdrop paper, soft editorial studio lighting, empowering confident pose mid-movement, gender-neutral stylized proportions, craft details preserved in the weave, soft photographic grain like studio film

NEGATIVE（内联负面，附加在主体描述之后）：
no realistic head proportions, no glossy skin highlights, no untextured smooth clothing, no thin fashion-model bodies, no gray dull backgrounds, no dramatic hard shadows, no photorealistic faces, no cluttered scenes, no metallic surfaces, no dark horror mood, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: indigo #2B2E83 backdrop, cream #FFF3E4, rose pink #F49BAB, sprout green #9CE37D, bright orange #FF8811

- 示例·远景：Three chunky figures in clashing knitwear striking dance poses on an indigo backdrop, full-body fashion layout, 接逐字后缀 + 色板行。
- 示例·中景：A tiny-headed figure in a sprout-green knitted sweater mid-spin, cloth folds swinging, 接逐字后缀 + 色板行。
- 示例·特写：Macro of knitted yarn loops on an orange sleeve gripping a rose-pink dumbbell, 接逐字后缀 + 色板行。
- 冲突词黑名单：skinny / realistic portrait / glossy / gloomy / corporate。

## 十一、动效人格
- 能量：medium；缓动人格：power2.inOut 舞蹈式全身律动，布料次级摆动跟随。
- 入场：自下升起（ent-rise）自信登台；方向滑入（ent-slide-fade）走秀步。
- 强调：脉冲缩放（emp-pulse）与关键词强调（txt-keyword-pop）。
- 退场：加速滑出（ext-slide-accel，舞步带出）。
- 转场：整体推移（trn-push）换背景纸色；硬切（trn-hard-cut）卡音乐重拍；群像用列表错峰（cho-stagger-list）。
- 保活：布料摆动与重心小移常驻，禁站桩。
- 禁忌：拘谨小动作、灰暗打光、写实比例修正。

## 复刻钥匙

- **小头敦身反比例**：棒棒糖小头配圆润大身是身份宣言，比例一正常即失去态度。
- **数得出毛线圈**：针织与梭织纹理近看可辨织法，无纹理布料即出戏。
- **时装棚撞色纸**：单色背景纸+高饱和撞色服装，灰暗背景立即降级为普通角色图。

## 十二、验收清单
- [ ] 头身比夸张：小头 + 敦实身体。
- [ ] 服装有可辨的针织/梭织纹理。
- [ ] 皮肤哑光无高光。
- [ ] 背景为单色时装棚纸。
- [ ] 撞色色板齐全且面积有主次。
- [ ] 姿态自信舒展、处于动作中。
- [ ] 柔光棚影浅而软。
- [ ] 无写实五官细节。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：人物剪影与服装色块分割清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-isometric-diorama',
    name: '等轴测微缩剧场',
    nameEn: 'Isometric Miniature Diorama',
    category: '趋势前沿',
    description: '30° 等轴测俯视的口袋世界：一块悬浮地台装下整座工厂或细胞城市，移轴景深让复杂系统一目了然——玩具化的系统思维。',
    suitableFor: '城市系统、工厂流程、生态循环、人体器官工厂化、供应链',
    palette: {
      bg: '#F4F7FB',
      primary: '#3E4C59',
      secondary: '#BFE3D0',
      accent: ['#FF7E67', '#EAD9C2'],
    },
    fonts: { display: '思源黑体 Medium / Inter', body: '思源黑体 / Noto Sans SC' },
    mood: ['精巧', '俯瞰', '玩具感', '系统'],
    forbidden: ['多个等轴角度混用（全场锁死一个 30° 网格）', '地台边界模糊拖泥带水（悬浮孤岛必须切得干净）', '写实透视混入', '深色恐怖氛围', '满铺无留白的地台'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '积木落位的轻快：power3.out 模块啪嗒落位带 2-3% 过冲，小人循环忙碌永不停',
      entranceStyle: '自下升起（ent-rise）模块逐块落位 + 列表错峰（cho-stagger-list）搭建波次',
      transitionStyle: '缩放穿越（trn-zoom-through，推进建筑剖面进入内部）与整体推移（trn-push）换地台',
      notes: '地台整体缓旋或缓推（cam-push-in）巡览；微缩小人/车辆循环动线常驻保活；剖面揭示（ent-mask-reveal）展示内部',
    },
    mediumClaim: 'a clay-render isometric miniature diorama floating on a soft background',
    texture: {
      heroTexture: 'matte clay-render surfaces with rounded block edges',
      secondary: ['soft ambient-occlusion contact shading', 'subtle felt-like ground material'],
      grainLevel: 0,
      grainPromptWord: 'clean render, no grain',
      edgeQuality: 'crisp rounded block edges snapped to the isometric grid',
      agingLevel: 'new',
    },
    lighting: {
      model: '左上单光源 + 柔和 AO 接触影，亮调均匀',
      shadow: '短距柔影统一朝右下；移轴浅景深虚化地台边缘',
      gradeName: 'toy-diorama-daylight',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'isometric miniature diorama on a floating island base, strict thirty-degree projection locked across the scene, cutaway building revealing tiny interior systems, matte clay-render surfaces with rounded block edges, pastel mint sand and soft-gray palette with coral accents, single top-left light with soft ambient occlusion, tilt-shift shallow depth of field selling the tabletop-model illusion, tiny workers and vehicles looping along paths, cozy toy-world infographic clarity, clean render with no grain, generous empty margin around the island',
      negativePrompt: 'no mixed perspective angles, no realistic photographic textures, no harsh long shadows, no dark moody lighting, no cluttered full-bleed layouts, no grain or noise, no photorealistic humans, no blurry isometric errors, no floating unaligned props, no neon colors, no text, no watermark',
      paletteLine: 'Palette: pale mist #F4F7FB background, slate #3E4C59 details, mint #BFE3D0, coral #FF7E67, sand #EAD9C2',
      bannedWords: ['perspective', 'photoreal', 'gritty', 'dramatic', 'neon'],
    },
    rendering: {
      cssVars: { '--bg': '#F4F7FB', '--primary': '#3E4C59', '--secondary': '#BFE3D0', '--accent': '#FF7E67', '--accent-2': '#EAD9C2' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.06,
    },
    firstImpression: {
      oneLiner: '精巧而俯瞰，像激光切下来悬浮在桌上的一座口袋工厂',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'strict isometric diorama on a floating island, tilt-shift toy illusion, cozy infographic clarity',
    },
    temperature: {
      axis: 'neutral',
      register: 'toy-daylight',
      kelvinHint: '明亮日光棚感',
      promptWords: 'pale mist brightness with mint sand softness and one coral accent',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clay-render blocks like unpainted model kits',
      imperfection: 'none, toy cleanliness is the stance',
      promptWords: 'matte clay-render surfaces with rounded block edges, soft ambient occlusion, clean render',
    },
    referenceAnchors: [
      { term: 'isometric infographic illustration', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出 UI 界面框与图表元素，纯场景帧需声明 no interface panels' },
      { term: 'tilt-shift miniature photography', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能带出真实街景移轴照片感，需 clay-render materials 压住' },
    ],
    lightingScript: {
      keySource: 'single top-left daylight（左上单光源）',
      direction: 'top-left, uniform across the scene',
      quality: 'soft',
      fillAndShadow: 'short soft shadows all pointing lower-right, soft AO in module seams',
      rim: 'none',
      atmosphere: 'clean bright air, tilt-shift blur at island edges',
      contrastRatio: 'bright even, hierarchy by material value',
      promptLine: 'single top-left soft light with unified short shadows, gentle ambient occlusion, tilt-shift shallow depth of field',
    },
    feelLexicon: [
      { feel: '系统一目了然', channel: 'composition', promptPhrase: 'cutaway building revealing tiny interior systems on one island', avoidWords: ['cluttered full-bleed', 'mixed angles'] },
      { feel: '玩具错觉', channel: 'combo', promptPhrase: 'tilt-shift depth of field selling the tabletop-model illusion', avoidWords: ['photoreal', 'gritty'] },
      { feel: '积木落位', channel: 'surface', promptPhrase: 'matte clay-render blocks snapped to the isometric grid', avoidWords: ['floating unaligned props'] },
    ],
    negativeDiscipline: [
      { avoid: 'mixed perspective angles', insteadSay: 'one strict thirty-degree isometric projection locked scene-wide', severity: 'hard' },
      { avoid: 'harsh long shadows and dark mood', insteadSay: 'short soft unified shadows in bright daylight', severity: 'hard' },
      { avoid: 'cluttered full-bleed layouts', insteadSay: 'a floating island with generous empty margin', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：30° 等轴角锁死、pale mist #F4F7FB 留白底、素模哑光圆角块、左上光短柔影。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the island contents, keep the projection angle, clay materials and lighting direction the same。',
    design: `# DESIGN：等轴测微缩剧场（Isometric Miniature Diorama）

## 一、元信息与定位
- id：st-isometric-diorama ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 35）
- 一句话 DNA：30° 等轴测悬浮地台上的口袋系统世界，移轴景深卖玩具错觉。
- 家族/年代/地域：等轴测信息插画 / 2020s / 全球 UI 插画与微缩趋势
- 适用：城市/工厂/生态/器官等系统讲解；不适用：情绪叙事、单一角色特写。

## 二、参考源流
- 源流：等轴测插画教程体系与 tilt-shift 微缩摄影 prompt 范式的合流——「桌上模型」的系统可视化传统。
- 英文 prompt 一律用可执行描述替代：isometric miniature diorama、thirty-degree projection、tilt-shift depth of field。
- 判断基准：全场景一个等轴角度；地台像被激光切下来悬浮着。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F4F7FB | pale mist | 35% |
| 主色 | #3E4C59 | slate detail | 15% |
| 结构 | #BFE3D0 | mint | 25% |
| 强调一 | #FF7E67 | coral | 10% |
| 强调二 | #EAD9C2 | sand | 15% |
- 温度：明亮柔和微暖；饱和策略：玩具低饱和 + 珊瑚单点强调。
- 渐变政策：禁图形渐变；层次靠 AO 与材质深浅。

## 四、光线模型
- 光源模型：左上单光源，全场统一；柔和 AO 咬合模块接缝。
- 阴影规则：短距柔影统一朝右下；地台外缘投一枚悬浮影。
- 特效光政策：禁辉光；移轴浅景深是唯一「镜头效果」。
- 调色风格名：toy-diorama-daylight。

## 五、质感与瑕疵参数
- 主纹理：哑光素模渲染（clay render）圆角积木面。
- 次纹理：柔 AO 接触影、毛毡感地面材质。
- 颗粒等级：0/3（prompt 词：clean render, no grain）。
- 瑕疵参数：零瑕疵；玩具的干净是本风格质感立场。
- 边缘品质：锐利圆角块边、严格对齐网格；做旧等级：new。

## 六、形状与线条
- 形状基元：圆角立方体积木、切面剖开的建筑（dollhouse 剖面）、微缩人车。
- 圆角与轮廓：模块圆角统一小半径；无描边。
- 描边系统：无；标注引线用细线（HTML 层）。
- 负空间：地台悬浮于大片留白背景，边缘干净利落。

## 七、材质媒介宣称
- mediumClaim（逐字）：a clay-render isometric miniature diorama floating on a soft background。
- 材质隐喻：流程=传送带与小车动线；数据=管道中的小球；能量=珊瑚色发光块（唯一亮色）。
- 表面处理：哑光素模，禁反光。

## 八、构图与版式
- 默认景别：地台全景（默认）、剖面中景（切开看内部）、单模块特写。
- 视角：严格 30° 等轴测，全场锁死不换角。
- 留白：背景 ≥30%；地台居中偏下，顶部留标注空间。
- 密度上限：一块地台一个系统主题；模块 ≤12 组。
- 字幕安全区：底部 12% 留空，地台悬浮影不压字幕。

## 九、字体与图文政策
- display：思源黑体 Medium / Inter；body：思源黑体。
- 层级：标题 48 / 标签 18 / 注 14px——标签体系小巧克制。
- 图内文字政策：图像生成默认 no text；标签与引线由 HTML 层绘制（细线始终水平/垂直）。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
isometric miniature diorama on a floating island base, strict thirty-degree projection locked across the scene, cutaway building revealing tiny interior systems, matte clay-render surfaces with rounded block edges, pastel mint sand and soft-gray palette with coral accents, single top-left light with soft ambient occlusion, tilt-shift shallow depth of field selling the tabletop-model illusion, tiny workers and vehicles looping along paths, cozy toy-world infographic clarity, clean render with no grain, generous empty margin around the island

NEGATIVE（内联负面，附加在主体描述之后）：
no mixed perspective angles, no realistic photographic textures, no harsh long shadows, no dark moody lighting, no cluttered full-bleed layouts, no grain or noise, no photorealistic humans, no blurry isometric errors, no floating unaligned props, no neon colors, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: pale mist #F4F7FB background, slate #3E4C59 details, mint #BFE3D0, coral #FF7E67, sand #EAD9C2

- 示例·远景：A floating isometric island holding a tiny recycling plant, conveyor loops and mini trucks circling, 接逐字后缀 + 色板行。
- 示例·中景：A cutaway three-story building revealing tiny rooms where workers sort coral-colored packages, 接逐字后缀 + 色板行。
- 示例·特写：Close view of one clay-render module where a tiny forklift lifts a mint cube onto a belt, 接逐字后缀 + 色板行。
- 冲突词黑名单：perspective / photoreal / gritty / dramatic / neon。

## 十一、动效人格
- 能量：medium；缓动人格：power3.out 模块啪嗒落位带 2-3% 过冲，小人循环忙碌。
- 入场：自下升起（ent-rise）逐块落位 + 列表错峰（cho-stagger-list）搭建波次。
- 强调：脉冲缩放（emp-pulse）单模块点亮；数字跳动（emp-count-up）配统计。
- 退场：收缩消失（ext-shrink-fade，模块收回）。
- 转场：缩放穿越（trn-zoom-through，推进剖面进内部）与整体推移（trn-push）换地台；镜头缓推（cam-push-in）巡览。
- 保活：小人/车辆沿动线循环（amb-float-drift 变体）。
- 禁忌：换等轴角度、地台旋转过快、暗色打光。

## 复刻钥匙

- **30° 角全场锁死**：一图只有一个等轴角度，混入第二角度或写实透视立即散架。
- **悬浮孤岛切割干净**：地台像激光切下悬浮于留白，边界拖泥带水即失去剧场感。
- **移轴玩具错觉**：边缘微虚的浅景深+微缩人车比例锚点，二者共同卖出「桌上模型」。

## 十二、验收清单
- [ ] 全场景单一 30° 等轴角度。
- [ ] 地台边界切割干净、悬浮于留白背景。
- [ ] 素模哑光质感，圆角块边统一。
- [ ] 光源统一左上、短柔影朝右下。
- [ ] 移轴浅景深可感（边缘微虚）。
- [ ] 有微缩人/车等比例锚点。
- [ ] 珊瑚色只做单点强调。
- [ ] 模块 ≤12 组，不满铺。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：地台轮廓与主模块层次清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-pixel-terminal',
    name: '像素复古终端',
    nameEn: 'Pixel Retro Terminal',
    category: '趋势前沿',
    description: '每个像素都是人放的：8-bit 网格锁定、16 色限色、抖动渐变加 CRT 扫描线——对抗 AI 匀质感的复古宣言，怀旧又极客。',
    suitableFor: '计算机史、算法演示、游戏化科普、复古未来叙事、程序员文化',
    palette: {
      bg: '#0F0F23',
      primary: '#FFF1E8',
      secondary: '#29ADFF',
      accent: ['#FF004D', '#00E436'],
    },
    fonts: { display: '方舟像素体 / Zpix 最像素', body: '方舟像素体 / 思源黑体' },
    mood: ['像素', '极客', '怀旧', '顿挫'],
    forbidden: ['抗锯齿与平滑边缘（网格必须锁死）', '平滑渐变（只能用有序抖动图案）', '高清写实元素混入', '16 色之外的调色板扩张', '丝滑补间动画（帧数必须少而顿挫）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '芯片音乐的顿挫：无缓动概念——逐帧 sprite 跳变（4-8 帧循环），瞬移式位移卡 chiptune 节拍',
      entranceStyle: '硬切现身或逐行扫描显示；方向滑入（ent-slide-fade）改为整像素步进版',
      transitionStyle: '硬切（trn-hard-cut）与马赛克方块转场（trn-wipe-mask 像素化变体）',
      notes: '一切位移对齐像素网格（禁子像素平滑）；sprite 循环 4-8 帧；CRT 扫描线常驻；文字打字机逐字符出现',
    },
    mediumClaim: 'an 8-bit pixel-art scene on a strict grid with a limited 16-color palette',
    texture: {
      heroTexture: 'hard-edged pixel grid with ordered dithering patterns',
      secondary: ['CRT scanline overlay', 'subtle screen curvature vignette'],
      grainLevel: 1,
      grainPromptWord: 'faint CRT scanline texture',
      edgeQuality: 'jagged aliased pixel edges, zero anti-aliasing',
      agingLevel: 'lightly worn',
    },
    lighting: {
      model: '无真实光照；明暗用色阶分层与抖动图案模拟',
      shadow: '实色深一档色块影，边缘锯齿',
      gradeName: 'crt-arcade-night',
    },
    eraArtifacts: ['CRT 扫描线与轻微屏幕弧面', '有序抖动（Bayer dithering）渐变', '8×8 图标字符网格', '芯片游戏机启动画面式布局'],
    promptKit: {
      styleSuffix: '8-bit pixel art scene, strict pixel grid with zero anti-aliasing, limited sixteen-color palette on a deep navy night, ordered Bayer dithering instead of smooth gradients, chunky sprite characters with jagged aliased edges, retro terminal UI frames and blocky icons, faint CRT scanline overlay with slight screen curvature, solid one-shade-darker pixel shadows, nostalgic arcade explainer aesthetic, every pixel deliberately placed, crisp hard-edged mosaic clarity',
      negativePrompt: 'no anti-aliasing, no smooth gradients, no blur, no high-resolution details, no photorealism, no vector curves, no soft shadows, no modern UI gloss, no extra colors beyond the palette, no sub-pixel rendering, no text, no watermark',
      paletteLine: 'Palette: deep navy #0F0F23, ivory #FFF1E8, cyan #29ADFF, magenta red #FF004D, neon green #00E436, sixteen colors max',
      bannedWords: ['smooth', 'anti-aliased', 'high-definition', 'blurry', 'gradient'],
    },
    rendering: {
      cssVars: { '--bg': '#0F0F23', '--primary': '#FFF1E8', '--secondary': '#29ADFF', '--accent': '#FF004D', '--accent-2': '#00E436' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '怀旧而极客，像深夜街机厅里一块自己会讲课的 CRT 屏',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: '8-bit pixel grid, sixteen-color limit, Bayer dithering, CRT scanline glow',
    },
    temperature: {
      axis: 'cool',
      register: 'arcade-night',
      kelvinHint: 'CRT 荧光冷相',
      promptWords: 'deep navy night field lit by cyan magenta and neon green signal pixels',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'hard mosaic tiles under glass',
      imperfection: 'faint CRT scanlines and slight screen curvature',
      promptWords: 'hard-edged pixel mosaic, ordered dithering texture, faint scanline overlay',
    },
    referenceAnchors: [
      { term: '8-bit handheld console palette era', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '易带出经典游戏角色 sprite（水管工/精灵一类），需声明 original sprites only' },
      { term: 'retro terminal UI', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '可能追加英文命令行文本与光标，需 no readable text' },
    ],
    lightingScript: {
      keySource: 'no real lighting, value bands per color（无真实光照，色阶分层）',
      direction: 'not applicable',
      quality: 'flat',
      fillAndShadow: 'solid one-shade-darker pixel shadows with jagged edges',
      rim: 'bright pixel outline ring as glow substitute',
      atmosphere: 'CRT scanlines and slight screen curvature vignette',
      contrastRatio: 'high signal contrast on deep navy',
      promptLine: 'flat pixel shading with solid one-shade-darker shadows, bright-pixel glow rings, faint CRT scanline overlay',
    },
    feelLexicon: [
      { feel: '每个像素都是人放的', channel: 'surface', promptPhrase: 'every pixel deliberately placed on a strict grid', avoidWords: ['anti-aliased', 'blurry'] },
      { feel: '抖动渐变', channel: 'color', promptPhrase: 'ordered Bayer dithering instead of smooth gradients', avoidWords: ['smooth gradient'] },
      { feel: '街机夜', channel: 'combo', promptPhrase: 'nostalgic arcade night with signal-color sprites', avoidWords: ['modern UI gloss', 'high-definition'] },
    ],
    negativeDiscipline: [
      { avoid: 'anti-aliasing and smooth edges', insteadSay: 'jagged aliased pixel edges locked to the grid', severity: 'hard' },
      { avoid: 'smooth gradients', insteadSay: 'ordered Bayer dithering patterns', severity: 'hard' },
      { avoid: 'colors beyond the palette', insteadSay: 'a limited sixteen-color palette only', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：deep navy #0F0F23 夜底、16 色限色、零抗锯齿、扫描线 3-4%。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the sprites and layout, keep the pixel grid, palette limit and CRT treatment the same。',
    design: `# DESIGN：像素复古终端（Pixel Retro Terminal）

## 一、元信息与定位
- id：st-pixel-terminal ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 36）
- 一句话 DNA：网格锁死的 8-bit 像素世界，16 色限色 + 抖动渐变 + CRT 扫描线。
- 家族/年代/地域：像素艺术复兴 / 2025 前后趋势 / 8-bit 游戏机与终端文化
- 适用：计算机史、算法、游戏化科普；不适用：柔和情绪叙事、写实材质题材。

## 二、参考源流
- 源流：2025 像素复兴趋势报告与经典 8-bit 掌机/幻想主机调色板传统（16 色系统限色）。
- 英文 prompt 一律用可执行描述替代：8-bit pixel art、ordered Bayer dithering、CRT scanline overlay。
- 判断基准：放大后每个像素都在网格上；渐变全是抖动图案，无一处平滑。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #0F0F23 | deep navy night | 50% |
| 主色 | #FFF1E8 | ivory | 20% |
| 结构 | #29ADFF | cyan | 12% |
| 强调一 | #FF004D | magenta red | 10% |
| 强调二 | #00E436 | neon green | 8% |
- 温度：冷夜底 + 高饱和信号色；饱和策略：主色高饱和、总数 ≤16 色。
- 渐变政策：禁平滑渐变；一切过渡用有序抖动（Bayer 矩阵图案）。

## 四、光线模型
- 光源模型：无真实光照——明暗=色阶分层（每色 2-3 档）。
- 阴影规则：深一档实色块影，边缘锯齿，不透明。
- 特效光政策：发光=亮色像素扩一圈，禁高斯辉光。
- 调色风格名：crt-arcade-night。

## 五、质感与瑕疵参数
- 主纹理：硬边像素网格 + 有序抖动图案。
- 次纹理：CRT 扫描线（3-4% 透明度）、轻微屏幕弧面暗角。
- 颗粒等级：1/3（prompt 词：faint CRT scanline texture）。
- 瑕疵参数：扫描线间隔 2-3px；弧面暗角 10-15%；无套准概念。
- 边缘品质：锯齿像素边、零抗锯齿；做旧等级：lightly worn。

## 六、形状与线条
- 形状基元：网格锁定的 sprite、8×8 图标语言、方块化一切。
- 圆角与轮廓：圆=阶梯状像素近似；无真圆无曲线。
- 描边系统：1px 像素描边（深色）圈住 sprite，或无描边色块。
- 负空间：深夜底留 40-50%，像素元素成组分布。

## 七、材质媒介宣称
- mediumClaim（逐字）：an 8-bit pixel-art scene on a strict grid with a limited 16-color palette。
- 材质隐喻：数据=流动的像素点列；能量=闪烁双帧动画；错误=红色抖动块。
- 表面处理：硬边哑光，无光泽概念。

## 八、构图与版式
- 默认景别：终端界面全景（UI 框架）、sprite 场景中景、单 sprite 特写（放大像素）。
- 视角：正视平面；伪等距可用但需网格自洽。
- 留白：40-50%；UI 框线（1-2px 像素线）划分区域。
- 密度上限：一屏一个主 sprite 事件 + UI 框架。
- 字幕安全区：底部 12% 留空（可做成终端状态栏）。

## 九、字体与图文政策
- display：方舟像素体 / Zpix 最像素（点阵字）；body：方舟像素体，长文回退思源黑体。
- 层级：标题 48 / 正文 24 / 状态栏 16px，全部对齐像素网格。
- 图内文字政策：图像生成默认 no text；点阵文字由 HTML 层渲染（打字机逐字符出现）。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
8-bit pixel art scene, strict pixel grid with zero anti-aliasing, limited sixteen-color palette on a deep navy night, ordered Bayer dithering instead of smooth gradients, chunky sprite characters with jagged aliased edges, retro terminal UI frames and blocky icons, faint CRT scanline overlay with slight screen curvature, solid one-shade-darker pixel shadows, nostalgic arcade explainer aesthetic, every pixel deliberately placed, crisp hard-edged mosaic clarity

NEGATIVE（内联负面，附加在主体描述之后）：
no anti-aliasing, no smooth gradients, no blur, no high-resolution details, no photorealism, no vector curves, no soft shadows, no modern UI gloss, no extra colors beyond the palette, no sub-pixel rendering, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: deep navy #0F0F23, ivory #FFF1E8, cyan #29ADFF, magenta red #FF004D, neon green #00E436, sixteen colors max

- 示例·远景：A pixel-art night city skyline inside a retro terminal frame, dithered sky bands, tiny sprite trains crossing, 接逐字后缀 + 色板行。
- 示例·中景：A chunky sprite scientist at a blocky computer, neon green code blocks stacking beside, 接逐字后缀 + 色板行。
- 示例·特写：Zoomed pixel close-up of a magenta heart sprite beating in two alternating frames, scanlines visible, 接逐字后缀 + 色板行。
- 冲突词黑名单：smooth / anti-aliased / high-definition / blurry / gradient。

## 十一、动效人格
- 能量：medium；缓动人格：无缓动——逐帧跳变（4-8 帧循环），瞬移步进卡 chiptune 节拍。
- 入场：硬切现身、逐行扫描显示；滑入改为整像素步进（ent-slide-fade 变体）。
- 强调：脉冲缩放（emp-pulse）改为双帧闪烁；数字跳动（emp-count-up）逐位翻牌。
- 退场：硬切消失或马赛克碎裂。
- 转场：硬切（trn-hard-cut）与像素方块擦除（trn-wipe-mask 马赛克变体）。
- 禁忌：子像素平滑移动、缓动曲线、运动模糊——顺滑即背叛。

## 复刻钥匙

- **网格锁死零抗锯齿**：放大后每个像素都在格上，出现一处平滑边即背叛整个风格。
- **16 色+抖动渐变**：色数超限或出现平滑渐变即失去 8-bit 血统，过渡只许 Bayer 图案。
- **CRT 证据层**：3-4% 扫描线与轻微屏幕弧面是年代签名，缺了就只是普通像素画。

## 十二、验收清单
- [ ] 所有边缘锯齿无抗锯齿。
- [ ] 渐变全部为有序抖动图案。
- [ ] 总色数 ≤16。
- [ ] 元素对齐像素网格（放大检查）。
- [ ] CRT 扫描线存在且克制（3-4%）。
- [ ] 影为深一档实色块。
- [ ] sprite 造型方块化、8×8 图标语言统一。
- [ ] 无高清写实元素混入。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：主 sprite 与 UI 框架层次清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-chrome-y2k',
    name: '铬光 Y2K 酸性',
    nameEn: 'Chrome Y2K Acid',
    category: '趋势前沿',
    description: '液态金属字在黑场里流淌翻转，酸绿荧光粉贴纸与 HUD 框线环绕——千禧未来主义的叛逆科幻腔，电子乐驱动的快与炸。',
    suitableFor: 'AI 与赛博议题、未来科技、青年向科普快剪、电子音乐文化',
    palette: {
      bg: '#0A0A12',
      primary: '#EDEFF7',
      secondary: '#8F9BB3',
      accent: ['#CCFF00', '#FF2E9A'],
    },
    fonts: { display: '得意黑斜体 / 优设标题黑（变形）', body: '思源黑体 / MiSans' },
    mood: ['叛逆', '铬光', '酸性', '千禧'],
    forbidden: ['静态渐变假装金属（铬面必须有流动的环境反射）', '酸性荧光色大面积铺陈（只做点缀否则廉价）', '暖色温日光场景', '手绘温暖质感', '干净极简排版（数字垃圾美学要素齐全）'],
    motionDefaults: {
      energy: 'high',
      easePersona: '电子乐的炸：expo.out 甩入 + 瞬闪 glitch 跳变，金属流动 morph 慢-快对比压节拍',
      entranceStyle: '弹性放大（ent-pop-scale）金属字砸入；曝光闪切式现身（配 glitch 抖两帧）',
      transitionStyle: '曝光闪切（trn-flash-cut，闪色用酸绿或荧光粉）与硬切（trn-hard-cut）卡电子乐重拍',
      notes: '铬字流动 morph 是慢动作爽点，与快切形成对比；HUD 弹窗节奏式出现；色差与 glitch 只在重拍瞬间使用',
    },
    mediumClaim: 'a liquid-chrome 3D typography render with holographic stickers on a black void',
    texture: {
      heroTexture: 'molten chrome surfaces with flowing environment reflections',
      secondary: ['holographic sticker foils', 'HUD frame linework', 'subtle chromatic aberration'],
      grainLevel: 1,
      grainPromptWord: 'faint scanline and digital noise',
      edgeQuality: 'liquid rounded blob edges on type, crisp HUD hairlines',
      agingLevel: 'new',
    },
    lighting: {
      model: '环境反射即光——HDRI 高光流过金属面；霓虹辉光描边点缀',
      shadow: '黑场吞没暗部，无传统投影',
      gradeName: 'y2k-rave-chrome',
    },
    eraArtifacts: ['千禧年 HUD 框线与准星贴纸', '轻微色差（chromatic aberration）', '瞬闪 glitch 抖帧', '气泡膨胀字形'],
    promptKit: {
      styleSuffix: 'Y2K liquid chrome typography render, molten metal letterforms with flowing environment reflections floating in a black void, inflated bubble-type silhouettes, acid green and hot pink neon accents used as small stickers and edge glows, holographic sticker foils star bursts and HUD crosshair frames scattered around, subtle chromatic aberration and two-frame glitch energy, faint scanline and digital noise, retro-futuristic rave poster aesthetic, glossy cyber chrome against deep darkness, high contrast maximal attitude',
      negativePrompt: 'no static flat gradients pretending to be metal, no warm daylight, no paper texture, no pastel softness, no hand-drawn warmth, no clean minimal layouts, no full-frame neon wash, no photorealistic people, no beige tones, no vintage print artifacts, no readable text, no watermark',
      paletteLine: 'Palette: void black #0A0A12, ice white #EDEFF7, chrome silver #8F9BB3, acid green #CCFF00, hot pink #FF2E9A',
      bannedWords: ['warm', 'organic', 'paper', 'pastel', 'minimal'],
    },
    rendering: {
      cssVars: { '--bg': '#0A0A12', '--primary': '#EDEFF7', '--secondary': '#8F9BB3', '--accent': '#CCFF00', '--accent-2': '#FF2E9A' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.18,
    },
    firstImpression: {
      oneLiner: '叛逆而炸裂，像午夜锐舞海报上一滴正在融化的铬',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'liquid chrome letterforms in black void, acid sticker accents, Y2K rave attitude',
    },
    temperature: {
      axis: 'cool',
      register: 'cyber-rave',
      kelvinHint: '冷银铬面+荧光冷紫粉',
      promptWords: 'cold chrome silver against void black, acid green and hot pink neon stabs',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'molten mercury you should not touch',
      imperfection: 'subtle chromatic aberration and two-frame glitch',
      promptWords: 'glossy liquid chrome with flowing reflections, holographic foil stickers, faint scanline noise',
    },
    referenceAnchors: [
      { term: 'Y2K millennium aesthetics', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '易带出翻盖手机与千禧年操作系统界面，需声明 abstract typography only' },
      { term: 'acid graphics rave poster', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能追加俱乐部传单文字与 DJ 名单排版' },
    ],
    lightingScript: {
      keySource: 'HDRI environment reflections as light（环境反射即光源）',
      direction: 'flowing highlights across chrome surfaces',
      quality: 'hard',
      fillAndShadow: 'black void swallows shadows, no cast shadows',
      rim: 'neon glow edges on stickers and key type',
      atmosphere: 'faint scanline and digital noise',
      contrastRatio: 'maximal, mirror highlights on deep black',
      promptLine: 'flowing HDRI highlights over molten chrome, neon edge glows on stickers, black void background with no cast shadows',
    },
    feelLexicon: [
      { feel: '液态金属', channel: 'surface', promptPhrase: 'molten chrome letterforms with flowing environment reflections', avoidWords: ['static flat gradient', 'matte'] },
      { feel: '酸性点缀', channel: 'color', promptPhrase: 'acid green and hot pink confined to stickers and edge glows', avoidWords: ['full-frame neon wash', 'pastel'] },
      { feel: '数字垃圾美学', channel: 'combo', promptPhrase: 'HUD crosshair frames star bursts and holographic stickers scattered with attitude', avoidWords: ['clean minimal layout'] },
    ],
    negativeDiscipline: [
      { avoid: 'static gradients pretending to be metal', insteadSay: 'molten chrome with flowing environment reflections', severity: 'hard' },
      { avoid: 'full-frame neon wash', insteadSay: 'acid colors as small stickers and edge glows under fifteen percent', severity: 'hard' },
      { avoid: 'warm daylight and paper warmth', insteadSay: 'cold black void with cyber chrome gloss', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：void black #0A0A12 黑场 ≥50%、铬面流动反射、酸绿荧光粉仅点缀、HUD/星芒贴纸语言。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the hero letterform and sticker layout, keep the chrome material, void background and accent discipline the same。',
    design: `# DESIGN：铬光 Y2K 酸性（Chrome Y2K Acid）

## 一、元信息与定位
- id：st-chrome-y2k ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 37）
- 一句话 DNA：液态铬字 + 酸性荧光贴纸 + HUD 框线的千禧未来主义。
- 家族/年代/地域：Y2K / acid graphics 复兴 / 1999-2003 原生 + 2024-2026 回潮
- 适用：AI 赛博议题、未来科技、青年快剪；不适用：温暖人文、儿童、权威严肃场合。

## 二、参考源流
- 源流：千禧年电子乐视觉与运动品牌广告的金属字传统，经 2020s 酸性设计（acid graphics）复兴重组。
- 英文 prompt 一律用可执行描述替代：Y2K liquid chrome typography、holographic stickers、HUD crosshair frames。
- 判断基准：铬面上能读出流动的环境反射——静态银灰渐变是假铬。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #0A0A12 | void black | 55% |
| 主色 | #EDEFF7 | ice white highlight | 12% |
| 结构 | #8F9BB3 | chrome silver | 18% |
| 强调一 | #CCFF00 | acid green | 8% |
| 强调二 | #FF2E9A | hot pink | 7% |
- 温度：冷金属 + 荧光撞点；饱和策略：铬面低饱和、荧光极高饱和小面积。
- 渐变政策：只允许铬面反射形成的过渡；禁平面装饰渐变。

## 四、光线模型
- 光源模型：环境反射即光——HDRI 高光带流过金属面。
- 阴影规则：黑场吞没暗部，无传统投影。
- 特效光政策：霓虹辉光只描字边与贴纸边；色差只在重拍瞬间。
- 调色风格名：y2k-rave-chrome。

## 五、质感与瑕疵参数
- 主纹理：液态铬反射（可读的流动高光带）。
- 次纹理：全息贴纸箔面、HUD 细框线、轻微色差。
- 颗粒等级：1/3（prompt 词：faint scanline and digital noise）。
- 瑕疵参数：扫描线 3-4%；色差 1-2px 仅重音帧；glitch 抖帧 ≤2 帧。
- 边缘品质：字形液态圆钝、HUD 线锐利细挺；做旧等级：new。

## 六、形状与线条
- 形状基元：融化 blob、气泡膨胀字形、星芒贴纸、准星与 HUD 框。
- 圆角与轮廓：字形圆胀如充气；HUD 线直角锐利——软硬对撞。
- 描边系统：荧光描边（1-2px + 外发光）只给贴纸与重点字。
- 负空间：黑场 ≥50%；元素成星群分布，中心主字最大。

## 七、材质媒介宣称
- mediumClaim（逐字）：a liquid-chrome 3D typography render with holographic stickers on a black void。
- 材质隐喻：技术=铬面反射；反叛=酸绿贴纸；情绪=荧光粉辉光。
- 表面处理：高光泽铬 + 箔面全息，与黑场哑光对撞。

## 八、构图与版式
- 默认景别：主字满版海报构图、字与贴纸群中景、铬面反射特写。
- 视角：正视为主，字可 15-30° 翻转透视。
- 留白：黑场 ≥50%；贴纸沿主字轨道散布，禁均匀铺。
- 密度上限：1 个主字 + ≤5 个贴纸/HUD 元素。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display：得意黑斜体 / 优设标题黑（膨胀变形处理）；body：思源黑体。
- 层级：主字 120-200px 级；辅助 HUD 标签 14-16px 等宽感。
- 图内文字政策：铬字为画面主体时由渲染层生成；图像生成仍 no readable text（用抽象字形轮廓表述），真实文字由 HTML 层承担。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
Y2K liquid chrome typography render, molten metal letterforms with flowing environment reflections floating in a black void, inflated bubble-type silhouettes, acid green and hot pink neon accents used as small stickers and edge glows, holographic sticker foils star bursts and HUD crosshair frames scattered around, subtle chromatic aberration and two-frame glitch energy, faint scanline and digital noise, retro-futuristic rave poster aesthetic, glossy cyber chrome against deep darkness, high contrast maximal attitude

NEGATIVE（内联负面，附加在主体描述之后）：
no static flat gradients pretending to be metal, no warm daylight, no paper texture, no pastel softness, no hand-drawn warmth, no clean minimal layouts, no full-frame neon wash, no photorealistic people, no beige tones, no vintage print artifacts, no readable text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: void black #0A0A12, ice white #EDEFF7, chrome silver #8F9BB3, acid green #CCFF00, hot pink #FF2E9A

- 示例·远景：A monumental molten chrome blob hovering in a black void, tiny holographic stickers orbiting like satellites, 接逐字后缀 + 色板行。
- 示例·中景：An inflated chrome letterform mid-melt, acid green crosshair HUD frames locking onto it, 接逐字后缀 + 色板行。
- 示例·特写：Macro of liquid chrome surface reflecting a hot pink light band, star-burst sticker at the edge, 接逐字后缀 + 色板行。
- 冲突词黑名单：warm / organic / paper / pastel / minimal。

## 十一、动效人格
- 能量：high；缓动人格：expo.out 甩入 + glitch 瞬跳，金属慢流与快切对拍。
- 入场：弹性放大（ent-pop-scale）金属字砸入；glitch 抖两帧现身。
- 强调：冲击抖动（emp-shake）配额内卡重拍；高亮扫光（emp-highlight-sweep）作铬面高光扫过。
- 退场：加速滑出（ext-slide-accel）带拖影。
- 转场：曝光闪切（trn-flash-cut，闪色取酸绿或荧光粉）与硬切（trn-hard-cut）卡电子乐。
- 禁忌：柔和叠化、慢节奏漂移、暖色光效。

## 复刻钥匙

- **铬面流动反射**：金属必须映着流动的环境高光，静态渐变假金属一眼假。
- **酸性色只做点缀**：酸绿荧光粉合计 ≤15%，大面积铺陈立即廉价。
- **HUD+贴纸垃圾美学**：准星框线星芒贴纸至少两类在场，干净极简即失去千禧叛逆。

## 十二、验收清单
- [ ] 铬面有流动的环境反射（非静态渐变）。
- [ ] 荧光色只做贴纸与描边点缀（合计 ≤15%）。
- [ ] 黑场占比 ≥50%。
- [ ] HUD 框线/准星/星芒贴纸至少两类在场。
- [ ] 字形气泡膨胀感成立。
- [ ] 色差与 glitch 克制（仅重音处）。
- [ ] 扫描线噪点轻量存在。
- [ ] 无暖色与纸感混入。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：主字剪影与荧光点位清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-flow-field',
    name: '算法流场绘画',
    nameEn: 'Algorithmic Flow Field',
    category: '趋势前沿',
    description: '噪声场牵引千万根曲线在暖纸上生长——秩序与混沌各占一半的生成艺术，精确又有机，像一张风的照片。',
    suitableFor: '流体与气象、磁场电场、群体行为、数学之美、抽象概念可视化',
    palette: {
      bg: '#F5EFE0',
      primary: '#1F1B16',
      secondary: '#24476B',
      accent: ['#C24D2C', '#D9A441'],
    },
    fonts: { display: '思源黑体 Light / Inter', body: '思源黑体 / Noto Sans SC' },
    mood: ['生成', '冥想', '秩序与混沌', '有机精确'],
    forbidden: ['曲线相交缠绕（曲线带必须互不重叠）', '多个方向系统混杂（全场服从同一个噪声场）', '平滑渐变填充（色带只有纯色）', '手绘抖动感（线条是算法画的，精确顺滑）', '具象图形混入'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '生长的耐心：power2.out 曲线沿场线延伸，密度渐次累积，参数缓变引发全局重组',
      entranceStyle: '描边生长（ent-draw-on）是唯一主食——粒子沿场线描画自己的轨迹',
      transitionStyle: '渐进重组（参数缓变让全场流向改变）与失焦叠化（trn-defocus-dissolve）章节间',
      notes: '动画即生长过程本身；曲线永不回头永不相交；色带按概率分布出现而非手排；节奏冥想渐进',
    },
    mediumClaim: 'a generative plotter-art drawing of flowing ribbon curves on warm paper',
    texture: {
      heroTexture: 'dense parallel ribbon curves forming a woven visual field',
      secondary: ['light uncoated paper grain'],
      grainLevel: 1,
      grainPromptWord: 'light paper grain under the ink',
      edgeQuality: 'precise smooth vector curves, machine-plotted confidence',
      agingLevel: 'new',
    },
    lighting: {
      model: '平面无光；「流动光感」由色带疏密制造',
      shadow: '无阴影',
      gradeName: 'warm-print-generative',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'generative flow-field artwork, thousands of non-overlapping smooth ribbon curves following one coherent perlin-noise current, brick red navy and ochre color bands distributed by probability on warm cream paper, varying ribbon widths creating woven density rhythms, occasional right-angle snap breaks in the flow, flat solid inks with no gradients inside each band, light paper grain under the ink, plotter-art precision with organic drift, meditative order-and-chaos balance, abstract only with no figurative objects, generous quiet margins',
      negativePrompt: 'no overlapping tangled lines, no multiple conflicting flow directions, no smooth gradient fills, no hand-drawn wobble, no figurative imagery, no 3D depth, no photorealism, no neon colors, no texture heavier than light grain, no cluttered full-bleed coverage, no text, no watermark',
      paletteLine: 'Palette: warm cream #F5EFE0 paper, ink black #1F1B16, navy #24476B, brick red #C24D2C, ochre #D9A441',
      bannedWords: ['chaotic scribble', 'sketchy', 'gradient', 'photographic', 'figurative'],
    },
    rendering: {
      cssVars: { '--bg': '#F5EFE0', '--primary': '#1F1B16', '--secondary': '#24476B', '--accent': '#C24D2C', '--accent-2': '#D9A441' },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '精确而冥想，像暖纸上一张被算法拍下的风的照片',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'non-overlapping ribbon curves on warm paper, plotter precision, meditative flow',
    },
    temperature: {
      axis: 'warm',
      register: 'warm-print-meditative',
      kelvinHint: '暖纸印刷调',
      promptWords: 'warm cream paper carrying ink black navy brick and ochre bands',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'flat ink sitting on uncoated paper',
      imperfection: 'light paper grain under the ink, zero line wobble',
      promptWords: 'flat solid inks on lightly grained paper, machine-plotted smooth curves',
    },
    referenceAnchors: [
      { term: 'generative flow-field art', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出链上生成艺术平台的编号版式，需声明 no captions' },
      { term: 'plotter art tradition', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加绘图仪笔触重叠与机械台面元素' },
    ],
    lightingScript: {
      keySource: 'none, flat print（平面印刷无光）',
      direction: 'not applicable',
      quality: 'flat',
      fillAndShadow: 'no shadows',
      rim: 'none',
      atmosphere: 'quiet paper field',
      contrastRatio: 'ink-on-paper contrast, density does the lighting',
      promptLine: 'flat unlit print rendering, luminosity rhythm created purely by ribbon density and width variation',
    },
    feelLexicon: [
      { feel: '秩序与混沌各半', channel: 'composition', promptPhrase: 'one coherent noise current with organic drift', avoidWords: ['chaotic scribble', 'conflicting directions'] },
      { feel: '算法的自信', channel: 'surface', promptPhrase: 'plotter-art precision with zero hand wobble', avoidWords: ['sketchy', 'hand-drawn wobble'] },
      { feel: '呼吸的密度', channel: 'combo', promptPhrase: 'woven density rhythms between ribbon groups and quiet margins', avoidWords: ['cluttered full-bleed'] },
    ],
    negativeDiscipline: [
      { avoid: 'overlapping tangled lines', insteadSay: 'non-overlapping parallel ribbon curves', severity: 'hard' },
      { avoid: 'multiple conflicting flow directions', insteadSay: 'one coherent field current governing every curve', severity: 'hard' },
      { avoid: 'gradient fills inside bands', insteadSay: 'flat solid ink per ribbon band', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：warm cream #F5EFE0 纸底、单一流向系统、色带互不相交、纯色油墨四色。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the field shape and vortex position, keep the palette, ribbon logic and paper grain the same。',
    design: `# DESIGN：算法流场绘画（Algorithmic Flow Field）

## 一、元信息与定位
- id：st-flow-field ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 38）
- 一句话 DNA：一个噪声场牵引千万根不相交曲线生长，秩序与混沌各半。
- 家族/年代/地域：生成艺术 / 2017-2020s 链上生成艺术黄金期 / 国际创意编码社区
- 适用：流体气象、场论、群体行为、数学之美；不适用：具象叙事、角色表演。

## 二、参考源流
- 源流：以流场算法（flow field）成名的生成艺术家谱系与绘图仪艺术（plotter art）传统，溯源仅供人工对照。
- 英文 prompt 一律用可执行描述替代：generative flow field、perlin-noise current、plotter-art precision。
- 判断基准：所有曲线服从同一个底层「风向」；任意两根曲线带互不相交。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F5EFE0 | warm cream paper | 35% |
| 主色 | #1F1B16 | ink black | 20% |
| 结构 | #24476B | navy | 20% |
| 强调一 | #C24D2C | brick red | 15% |
| 强调二 | #D9A441 | ochre | 10% |
- 温度：暖印刷调；饱和策略：中饱和油墨色，禁荧光。
- 渐变政策：色带内部纯色；「渐变感」由色带排列的概率分布形成。

## 四、光线模型
- 光源模型：平面无光——流动光感来自色带疏密与宽窄节奏。
- 阴影规则：无阴影。
- 特效光政策：全禁。
- 调色风格名：warm-print-generative。

## 五、质感与瑕疵参数
- 主纹理：细密平行曲线带织成的视觉场。
- 次纹理：轻量非涂布纸纹垫底。
- 颗粒等级：1/3（prompt 词：light paper grain under the ink）。
- 瑕疵参数：无套准偏移；纸纹 4-6%；线条零抖动（算法的精确是质感）。
- 边缘品质：精确顺滑的矢量曲线、绘图仪级自信；做旧等级：new。

## 六、形状与线条
- 形状基元：不相交的曲线带、蛇形路径、偶发直角折断（snap）作为节奏重音。
- 圆角与轮廓：曲线天然圆润；折断处干脆直角。
- 描边系统：曲线带本身即笔画，宽度 2-20px 按概率分布。
- 负空间：留白 ≥25%，色带群与空白区交替呼吸。

## 七、材质媒介宣称
- mediumClaim（逐字）：a generative plotter-art drawing of flowing ribbon curves on warm paper。
- 材质隐喻：风与流=曲线走向；能量密度=色带宽度；扰动=直角折断。
- 表面处理：哑光纸面印刷感。

## 八、构图与版式
- 默认景别：全幅流场（默认）、局部涡流中景、色带交错特写。
- 视角：正视平面。
- 留白：≥25%；流场可偏置一侧留出文字区。
- 密度上限：一个主流向 + 至多一处涡流事件。
- 字幕安全区：底部 12% 留空，色带在安全区上方收束。

## 九、字体与图文政策
- display：思源黑体 Light / Inter（小号中性注释置角落）；body：思源黑体。
- 层级：标题 40 / 注释 16px——文字是角落的谦逊注脚。
- 图内文字政策：图像生成默认 no text；注释由 HTML 层置于角落。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
generative flow-field artwork, thousands of non-overlapping smooth ribbon curves following one coherent perlin-noise current, brick red navy and ochre color bands distributed by probability on warm cream paper, varying ribbon widths creating woven density rhythms, occasional right-angle snap breaks in the flow, flat solid inks with no gradients inside each band, light paper grain under the ink, plotter-art precision with organic drift, meditative order-and-chaos balance, abstract only with no figurative objects, generous quiet margins

NEGATIVE（内联负面，附加在主体描述之后）：
no overlapping tangled lines, no multiple conflicting flow directions, no smooth gradient fills, no hand-drawn wobble, no figurative imagery, no 3D depth, no photorealism, no neon colors, no texture heavier than light grain, no cluttered full-bleed coverage, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: warm cream #F5EFE0 paper, ink black #1F1B16, navy #24476B, brick red #C24D2C, ochre #D9A441

- 示例·远景：A full-page flow field bending around an invisible circular obstacle like wind around a hill, 接逐字后缀 + 色板行。
- 示例·中景：A river of navy and brick ribbons narrowing into a dense braid then fanning out loose, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of ribbon bands snapping ninety degrees in unison then resuming their drift, 接逐字后缀 + 色板行。
- 冲突词黑名单：chaotic scribble / sketchy / gradient / photographic / figurative。

## 十一、动效人格
- 能量：calm；缓动人格：power2.out 生长延伸，参数缓变引发全局重组。
- 入场：描边生长（ent-draw-on）唯一主食——曲线沿场线画出自己。
- 强调：高亮扫光（emp-highlight-sweep）沿主流向扫过；数字跳动（emp-count-up）配数据注脚。
- 退场：曲线加速流出画面（ext-slide-accel 场级版）。
- 转场：参数缓变全局重组（风向改变即换章）与失焦叠化（trn-defocus-dissolve）。
- 保活：场内粒子持续缓慢延伸（amb-float-drift 语义）。
- 禁忌：弹跳、硬切、任何脱离场逻辑的个体运动。

## 复刻钥匙

- **一个噪声场统治全部**：所有曲线服从同一风向，混入第二方向系统立即散架。
- **曲线带互不相交**：任意两根色带零交叠零缠绕，交叉一处即失去绘图仪血统。
- **色带纯色+概率分布**：带内无渐变，宽窄与用色像掷骰子般自然分布，手排感即出戏。

## 十二、验收清单
- [ ] 所有曲线服从同一流向系统。
- [ ] 任意两根色带互不相交。
- [ ] 色带内部为纯色无渐变。
- [ ] 色带宽窄有概率分布的自然差。
- [ ] 直角折断 ≤1 处且干脆。
- [ ] 纸纹轻量存在。
- [ ] 无具象图形混入。
- [ ] 留白 ≥25%。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：流场大势与密度节奏清晰。
`,
    builtIn: true,
  },
  {
    id: 'st-scrollytelling-data',
    name: '滚动叙事数据随笔',
    nameEn: 'Scrollytelling Data Essay',
    category: '趋势前沿',
    description: '白纸编辑部的克制优雅：千百个单位圆点随叙事步进重组成不同图表——一份数据一个视觉隐喻贯穿到底，每一步只改变一个变量。',
    suitableFor: '社会数据、文化统计、经济不平等、用数据讲文化的论述',
    palette: {
      bg: '#FFFFFF',
      primary: '#202020',
      secondary: '#9AA0A6',
      accent: ['#3B6BF0', '#F2B701'],
    },
    fonts: { display: '思源宋体 Medium（正文衬线）', body: '思源黑体 / Inter（图注）' },
    mood: ['编辑部', '克制', '数据诚实', '递进'],
    forbidden: ['装饰性纹理与背景图形（编辑部极净）', '数据色语义漂移（蓝黄职责固定）', '一步改变多个变量（认知增量必须单一）', '3D 图表与透视效果', '夸张弹跳动效（数据的庄重）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '编辑的手：power2.inOut 统一缓动，图元重排从容精确，每步一个认知增量',
      entranceStyle: '方向滑入（ent-slide-fade）小位移版；图元用列表错峰（cho-stagger-list）波次重排',
      transitionStyle: '图不动页动——画布固定，数据状态随步进变形（dat-bar-grow / dat-line-draw 驱动）',
      notes: '单位圆点是贯穿全片的视觉隐喻（点即人）；7000 个点聚成漏斗式的大重组是章节高潮；缓动全局统一',
    },
    mediumClaim: 'a clean editorial data-graphics page with unit-dot visualizations',
    texture: {
      heroTexture: 'none, editorial screen-clean surface',
      secondary: ['hairline axes and annotation leader lines'],
      grainLevel: 0,
      grainPromptWord: 'no grain, print-clean white page',
      edgeQuality: 'crisp hairline strokes and perfect small circles',
      agingLevel: 'new',
    },
    lighting: {
      model: '无光效，屏幕原生白纸',
      shadow: '无阴影；悬停态可有极浅卡片影（辅助元素）',
      gradeName: 'editorial-white',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix: 'editorial data-visualization essay frame, thousands of small unit dots arranged mid-transition into a chart shape on a clean white page, serif body text column beside a sticky graphic canvas, single blue and single yellow data accents with all other marks in neutral grays, thin hairline axes annotation leader lines and small caption labels, generous margins and newspaper-graphics-desk elegance, flat screen-native rendering with no texture, one clear cognitive step shown per frame, restrained sophisticated infographic craft, print-clean white page',
      negativePrompt: 'no decorative textures, no 3D charts, no perspective distortion, no gradient fills, no drop shadows on data marks, no more than two accent colors, no cluttered dashboards, no photorealistic elements, no dark background, no playful cartoon styling, no readable text, no watermark',
      paletteLine: 'Palette: white #FFFFFF page, ink #202020 text, neutral gray #9AA0A6 marks, data blue #3B6BF0, accent yellow #F2B701',
      bannedWords: ['flashy', '3D', 'dramatic', 'decorative', 'dashboard'],
    },
    rendering: {
      cssVars: { '--bg': '#FFFFFF', '--primary': '#202020', '--secondary': '#9AA0A6', '--accent': '#3B6BF0', '--accent-2': '#F2B701' },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '克制而诚实，像清晨编辑部里一页刚校对完的数据随笔',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'editorial unit-dot visualization on print-clean white, hairline axes, restrained elegance',
    },
    temperature: {
      axis: 'neutral',
      register: 'editorial-neutral',
      kelvinHint: '屏幕原生白',
      promptWords: 'neutral white page carrying gray marks with one blue and one yellow accent',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'freshly printed newsprint page',
      imperfection: 'none, editorial cleanliness is the doctrine',
      promptWords: 'flat screen-native rendering with no texture, crisp hairline strokes, perfect small circles',
    },
    referenceAnchors: [
      { term: 'newspaper graphics desk scrollytelling', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出真实报刊刊头与栏目版式，需声明 no mastheads' },
      { term: 'unit visualization tradition', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加英文图注与坐标数字，需 no readable text' },
    ],
    lightingScript: {
      keySource: 'none, screen-native white page（无光效白纸）',
      direction: 'not applicable',
      quality: 'flat',
      fillAndShadow: 'no shadows on data marks, faint card shadow allowed on auxiliary panels only',
      rim: 'none',
      atmosphere: 'quiet morning newsroom clarity',
      contrastRatio: 'ink-on-white reading contrast',
      promptLine: 'flat unlit editorial page, hairline gray axes, pure white ground with no shadows on data marks',
    },
    feelLexicon: [
      { feel: '点即人', channel: 'composition', promptPhrase: 'thousands of unit dots each standing for one person', avoidWords: ['abstract decoration', 'random scatter'] },
      { feel: '认知单步', channel: 'combo', promptPhrase: 'one clear cognitive step shown per frame', avoidWords: ['cluttered dashboard', 'multiple simultaneous changes'] },
      { feel: '编辑部克制', channel: 'color', promptPhrase: 'neutral grays with single blue and single yellow semantic accents', avoidWords: ['flashy', 'rainbow palette'] },
    ],
    negativeDiscipline: [
      { avoid: 'decorative textures and backgrounds', insteadSay: 'print-clean white page with hairline marks only', severity: 'hard' },
      { avoid: '3D charts and perspective', insteadSay: 'flat orthographic chart forms', severity: 'hard' },
      { avoid: 'more than two accent colors', insteadSay: 'blue for the focus group and yellow for highlight only', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：white #FFFFFF 纸底、蓝黄语义固定、单位圆点隐喻贯穿、发丝级轴线。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the chart state, keep the dot metaphor, accent semantics and editorial layout the same。',
    design: `# DESIGN：滚动叙事数据随笔（Scrollytelling Data Essay）

## 一、元信息与定位
- id：st-scrollytelling-data ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 39）
- 一句话 DNA：白纸编辑部里的单位圆点随步进重组，读者的滚轮就是导演。
- 家族/年代/地域：数据新闻可视化 / 2010s-2020s / 美系数据新闻编辑部传统
- 适用：社会数据、文化统计、经济议题；不适用：情绪化叙事、无数据支撑的题材。

## 二、参考源流
- 源流：数据新闻编辑部的滚动叙事（scrollytelling）方法——固定画布 + 步进状态机 + 单位可视化（unit viz）的成熟范式。
- 英文 prompt 一律用可执行描述替代：editorial data essay、unit-dot visualization、sticky graphic canvas。
- 判断基准：每一帧只呈现一个认知增量；一份数据一个视觉隐喻贯穿到底。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #FFFFFF | white page | 60% |
| 主色 | #202020 | ink text | 20% |
| 结构 | #9AA0A6 | neutral gray marks | 10% |
| 强调一 | #3B6BF0 | data blue | 7% |
| 强调二 | #F2B701 | accent yellow | 3% |
- 温度：中性明亮；饱和策略：灰域为体，双强调语义化（蓝=焦点组，黄=对照/高亮）。
- 渐变政策：禁止；数据标记全部纯色。

## 四、光线模型
- 光源模型：无光效概念，屏幕原生白纸。
- 阴影规则：数据标记无阴影；辅助卡片允许极浅悬浮影。
- 特效光政策：全禁。
- 调色风格名：editorial-white。

## 五、质感与瑕疵参数
- 主纹理：无——编辑部极净是质感立场。
- 次纹理：发丝级轴线与注释引线（0.5-1px）。
- 颗粒等级：0/3（prompt 词：no grain, print-clean white page）。
- 瑕疵参数：全部为零。
- 边缘品质：发丝线条与完美小圆；做旧等级：new。

## 六、形状与线条
- 形状基元：单位圆点（每点=一条数据）、细轴线、注释引线、柔和过渡形变。
- 圆角与轮廓：圆点为正圆；条形图直角；无装饰圆角。
- 描边系统：轴线 0.5-1px 灰；数据标记无描边纯色。
- 负空间：≥40%；图表区与文字栏留呼吸沟。

## 七、材质媒介宣称
- mediumClaim（逐字）：a clean editorial data-graphics page with unit-dot visualizations。
- 材质隐喻：点即人（unit metaphor 贯穿）；趋势=折线的呼吸；差距=点群的物理距离。
- 表面处理：屏幕原生平面。

## 八、构图与版式
- 默认景别：图文双栏页面（sticky 画布 + 滚动文字）、图表全景、单数据点特写。
- 视角：正视屏幕平面。
- 留白：≥40%；画布固定居右或居中，文字栏窄而优雅。
- 密度上限：一屏一个图表状态 + 一段文字；注释 ≤3 条。
- 字幕安全区：底部 12% 留空。

## 九、字体与图文政策
- display 与正文：思源宋体 Medium（报刊正文衬线）；图注：思源黑体 / Inter。
- 层级：标题 44 / 正文 20 / 图注 14 / 轴标 12px——报刊混排纪律。
- 图内文字政策：图像生成默认 no text；一切标签、轴注、正文由 HTML 层排版。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
editorial data-visualization essay frame, thousands of small unit dots arranged mid-transition into a chart shape on a clean white page, serif body text column beside a sticky graphic canvas, single blue and single yellow data accents with all other marks in neutral grays, thin hairline axes annotation leader lines and small caption labels, generous margins and newspaper-graphics-desk elegance, flat screen-native rendering with no texture, one clear cognitive step shown per frame, restrained sophisticated infographic craft, print-clean white page

NEGATIVE（内联负面，附加在主体描述之后）：
no decorative textures, no 3D charts, no perspective distortion, no gradient fills, no drop shadows on data marks, no more than two accent colors, no cluttered dashboards, no photorealistic elements, no dark background, no playful cartoon styling, no readable text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: white #FFFFFF page, ink #202020 text, neutral gray #9AA0A6 marks, data blue #3B6BF0, accent yellow #F2B701

- 示例·远景：A full essay page where seven thousand gray dots funnel into a narrow blue column chart, serif text on the left, 接逐字后缀 + 色板行。
- 示例·中景：A beeswarm of unit dots splitting into two groups, one turning blue, hairline axis beneath, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of one yellow-highlighted dot with a thin leader line to a small caption, 接逐字后缀 + 色板行。
- 冲突词黑名单：flashy / 3D / dramatic / decorative / dashboard。

## 十一、动效人格
- 能量：calm；缓动人格：power2.inOut 全局统一，从容精确。
- 入场：方向滑入（ent-slide-fade）小位移；图元波次用列表错峰（cho-stagger-list）。
- 强调：数字跳动（emp-count-up）与高亮扫光（emp-highlight-sweep）标关键句。
- 数据动作：条形生长（dat-bar-grow）、折线描画（dat-line-draw）、数字滚动（dat-number-roll）是主词汇。
- 退场：收缩消失（ext-shrink-fade）图元归组。
- 转场：图不动页动——画布 sticky、状态随步进变形；章节间用整体推移（trn-push）。
- 禁忌：弹跳过冲 >4%、多变量同时改变、装饰性运动。

## 复刻钥匙

- **单位圆点贯穿全片**：一点一人一数据的隐喻从头用到尾，中途换图元语言即散架。
- **蓝黄语义锁死**：蓝=焦点组黄=高亮对照职责固定，色彩语义漂移即失去数据诚实。
- **一步一个认知增量**：每帧只改一个变量，多变量同变或装饰性运动即失编辑部纪律。

## 十二、验收清单
- [ ] 白纸底、无纹理、无阴影。
- [ ] 数据色只有蓝与黄且语义固定。
- [ ] 单位圆点隐喻贯穿（点即数据个体）。
- [ ] 每帧只呈现一个认知增量。
- [ ] 轴线与引线为发丝级细线。
- [ ] 图文双栏版式、衬线正文 + 无衬线图注。
- [ ] 留白 ≥40%。
- [ ] 无 3D、无渐变、无透视。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：图表形态与焦点组清晰可辨。
`,
    builtIn: true,
  },
  {
    id: 'st-ink-zhiguai',
    name: '水墨志怪留白',
    nameEn: 'Ink-Wash Zhiguai',
    category: '趋势前沿',
    description: '黑白素描骨相 + 湿墨氤氲留白，全片只点一笔朱红——东方志怪的幽美诗性，含蓄到发冷，以静制动。',
    suitableFor: '志怪文学、哲学寓言、传统科学史、心理与欲望议题、东方美学',
    palette: {
      bg: '#ECE7DC',
      primary: '#171512',
      secondary: '#8C877D',
      accent: ['#C0392B'],
    },
    fonts: { display: '霞鹜文楷 / 方正清刻本悦宋（竖排）', body: '思源宋体 / Noto Serif SC' },
    mood: ['幽美', '留白', '诗性', '冷寂'],
    forbidden: ['朱红之外的任何彩色（黑白灰为体、朱砂唯一）', '留白低于画面一半（构图靠不画）', '硬边几何与现代图形语言', '快速剪辑与弹跳动效', '明亮欢快的光线氛围'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '以静制动：power2.out 极缓，雾气漫移、墨迹晕开，一切动作像呼吸间的事',
      entranceStyle: '遮罩揭示（ent-mask-reveal，墨晕从落笔点漫开）与模糊聚焦（ent-blur-focus，雾中浮现）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与墨晕蔓延式遮罩擦除（trn-wipe-mask）；禁硬切',
      notes: '时长档位整体放宽 20%（慢即气韵）；长镜静观（cam-push-in 极缓版）；朱红只在叙事关键处落下一次；雾气漂移（amb-float-drift）常驻',
    },
    mediumClaim: 'a black-and-white ink-wash and pencil-sketch animation still on rice paper with film grain',
    texture: {
      heroTexture: 'pencil sketch hatching fused with wet ink bleeding edges',
      secondary: ['rice paper fiber', 'film grain and faint light leaks'],
      grainLevel: 2,
      grainPromptWord: 'visible film grain over rice paper texture',
      edgeQuality: 'wet ink edges bleeding into paper, dry-brush breakup on strokes',
      agingLevel: 'aged',
    },
    lighting: {
      model: '胶片式漫射灰光，雾中剪影；朱红处如灯芯微亮',
      shadow: '无投影概念；暗部即浓墨区域',
      gradeName: 'misty-ink-silent-film',
    },
    eraArtifacts: ['默片式字幕卡气质', '胶片颗粒与轻微光斑', '手抄本竖排题字传统'],
    promptKit: {
      styleSuffix: 'Chinese ink-wash animation still, black and white pencil-sketch textures fused with wet ink bleeding edges on rice paper, vast negative space covering more than half the frame, misty mountains and a lone gothic-eyed figure rendered in graded ink tones, one single vermilion red accent placed at the narrative key point, diffuse gray film light with fog-shrouded silhouettes, dry-brush flying-white strokes, visible film grain over rice paper texture, silent-film poetic mood, eerie elegant zhiguai folklore atmosphere, everything else strictly monochrome',
      negativePrompt: 'no colors other than the single vermilion accent, no saturated palette, no hard geometric shapes, no modern UI elements, no photorealism, no 3D render, no bright cheerful lighting, no busy full composition, no clean vector edges, no cartoon outlines, no text, no watermark',
      paletteLine: 'Palette: rice paper #ECE7DC, charcoal ink #171512, pale ink gray #8C877D, mist #C9CDC4, single vermilion #C0392B accent only',
      bannedWords: ['colorful', 'vibrant', 'cheerful', 'modern', 'clean vector'],
    },
    rendering: {
      cssVars: { '--bg': '#ECE7DC', '--primary': '#171512', '--secondary': '#8C877D', '--accent': '#C0392B' },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '幽冷而含蓄，像雾里一卷只点了一笔朱砂的旧墨稿',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'ink-wash negative space, wet bleeding strokes, one vermilion accent, silent-film mood',
    },
    temperature: {
      axis: 'cool',
      register: 'misty-poetic-cold',
      kelvinHint: '灰调漫射，无色温倾向',
      promptWords: 'cold gray mist over rice paper, monochrome ink tones, single warm vermilion point',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'damp rice paper drinking the ink',
      imperfection: 'wet ink bleed edges, dry-brush flying white, film grain and faint light leaks',
      promptWords: 'rice paper fiber with visible film grain, bleeding wet ink edges, dry-brush breakup',
    },
    referenceAnchors: [
      { term: 'Chinese ink-wash animation tradition', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '易带出经典水墨动画的小蝌蚪与牧笛意象，需声明 original zhiguai subjects' },
      { term: 'zhiguai folklore literature', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加狐仙鬼怪具体形象与庙宇符号' },
    ],
    lightingScript: {
      keySource: 'diffuse gray film light（胶片式漫射灰光）',
      direction: 'directionless, fog is the light medium',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, darkness equals dense ink',
      rim: 'none, silhouettes dissolve into mist',
      atmosphere: 'fog-shrouded silence, drifting mist veils',
      contrastRatio: 'ink-tone gradation from paper white to charcoal',
      promptLine: 'diffuse gray film light with fog-shrouded silhouettes, tonal hierarchy by ink density, faint glow only at the vermilion point',
    },
    feelLexicon: [
      { feel: '留白即雾', channel: 'composition', promptPhrase: 'vast negative space covering more than half the frame', avoidWords: ['busy full composition'] },
      { feel: '墨阶呼吸', channel: 'light', promptPhrase: 'graded ink tones from wet wash to dry brush', avoidWords: ['flat solid black', 'clean vector edges'] },
      { feel: '朱砂一点', channel: 'color', promptPhrase: 'one single vermilion accent at the narrative key point', avoidWords: ['colorful', 'saturated palette'] },
      { feel: '以静制动', channel: 'combo', promptPhrase: 'silent-film poetic stillness, eerie elegant restraint', avoidWords: ['cheerful', 'dynamic action'] },
    ],
    negativeDiscipline: [
      { avoid: 'any color beyond the vermilion accent', insteadSay: 'strict monochrome ink tones with one vermilion point', severity: 'hard' },
      { avoid: 'busy full composition', insteadSay: 'corner composition with more than half the frame empty', severity: 'hard' },
      { avoid: 'bright cheerful lighting', insteadSay: 'diffuse gray film light with fog veils', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：rice paper #ECE7DC 纸底、留白 ≥50%、黑白灰墨阶、朱红至多一处 ≤5%。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject and mist arrangement, keep the ink treatment, negative space and single vermilion rule the same。',
    design: `# DESIGN：水墨志怪留白（Ink-Wash Zhiguai）

## 一、元信息与定位
- id：st-ink-zhiguai ｜ 版本：v1.0 ｜ 类别：趋势前沿（条目 40）
- 一句话 DNA：素描骨相 + 湿墨留白，全片一笔朱红的东方志怪幽美。
- 家族/年代/地域：水墨动画新志怪 / 上海美术电影传统的当代复兴 / 中国
- 适用：志怪寓言、哲学、传统科学史、欲望心理；不适用：明快科普、数据密集段。

## 二、参考源流
- 源流：中国美术电影厂牌的水墨动画传统与 2023 后新志怪短片美学（素描 + 水墨 + 单点朱红的当代重构）。
- 英文 prompt 一律用可执行描述替代：ink-wash animation、wet ink bleeding、zhiguai folklore atmosphere。
- 判断基准：留白 ≥50%；全画面除一处朱红外严格黑白灰。

## 三、色彩系统
| 角色 | 色值 | 描述性英文色名 | 占比 |
|---|---|---|---|
| 背景 | #ECE7DC | rice paper | 45% |
| 主色 | #171512 | charcoal ink | 20% |
| 结构 | #8C877D | pale ink gray | 25% |
| 强调 | #C0392B | vermilion | ≤5% |
| 辅助 | #C9CDC4 | mist veil | 5% |
- 温度：冷灰纸调；饱和策略：极低饱和，朱砂是唯一饱和点。
- 渐变政策：禁数字渐变；过渡由墨色浓淡与雾气完成。

## 四、光线模型
- 光源模型：胶片式漫射灰光——无方向主光，雾即光的介质。
- 阴影规则：无投影概念；暗=浓墨，亮=纸色，层次即墨阶。
- 特效光政策：朱红处允许灯芯般微亮；禁辉光与光斑堆料。
- 调色风格名：misty-ink-silent-film。

## 五、质感与瑕疵参数
- 主纹理：铅笔素描排线与湿墨晕染边缘的融合。
- 次纹理：宣纸纤维、胶片颗粒与轻微光斑。
- 颗粒等级：2/3（prompt 词：visible film grain over rice paper texture）。
- 瑕疵参数：墨晕边缘 2-5px 湿渗；颗粒 8-12%；偶发光斑 ≤1 处。
- 边缘品质：湿边晕渗 + 枯笔飞白并存；做旧等级：aged。

## 六、形状与线条
- 形状基元：书法性曲线、山石皴法、雾团负形；人物剪影黑眼圈（志怪哥特嫁接）。
- 圆角与轮廓：无几何圆角概念；轮廓由笔势决定，枯湿浓淡变化。
- 描边系统：笔触即形；无均匀描边。
- 负空间：≥50%——构图靠「不画」，白即雾、即水、即天。

## 七、材质媒介宣称
- mediumClaim（逐字）：a black-and-white ink-wash and pencil-sketch animation still on rice paper with film grain。
- 材质隐喻：欲望=朱红一点；恐惧=浓墨压顶；虚无=大片留白；时间=雾的漫移。
- 表面处理：宣纸哑光，墨色处微沉。

## 八、构图与版式
- 默认景别：边角构图大远景（主体偏居一角）、雾中剪影中景、笔触细节特写。
- 视角：平远/深远的传统山水视法，镜头极少移动。
- 留白：≥50%；视线随笔势走 S 形或对角。
- 密度上限：一屏一个主体 + 一处雾团；朱红至多一处。
- 字幕安全区：底部 12% 留空；竖排题字置右上，印章式落款左下。

## 九、字体与图文政策
- display：霞鹜文楷 / 方正清刻本悦宋（竖排题字）；body：思源宋体。
- 层级：题字 48 / 正文 24 / 落款 16px；默片字幕卡可整屏黑底白字衬线。
- 图内文字政策：图像生成默认 no text；竖排题字与字幕卡由 HTML 层排版。

## 十、英文提示词套件
STYLE SUFFIX（逐字锁定，禁止同义改写）：
Chinese ink-wash animation still, black and white pencil-sketch textures fused with wet ink bleeding edges on rice paper, vast negative space covering more than half the frame, misty mountains and a lone gothic-eyed figure rendered in graded ink tones, one single vermilion red accent placed at the narrative key point, diffuse gray film light with fog-shrouded silhouettes, dry-brush flying-white strokes, visible film grain over rice paper texture, silent-film poetic mood, eerie elegant zhiguai folklore atmosphere, everything else strictly monochrome

NEGATIVE（内联负面，附加在主体描述之后）：
no colors other than the single vermilion accent, no saturated palette, no hard geometric shapes, no modern UI elements, no photorealism, no 3D render, no bright cheerful lighting, no busy full composition, no clean vector edges, no cartoon outlines, no text, no watermark

PALETTE LINE（色板行，置于 prompt 末尾）：
Palette: rice paper #ECE7DC, charcoal ink #171512, pale ink gray #8C877D, mist #C9CDC4, single vermilion #C0392B accent only

- 示例·远景：A vast empty rice-paper sky over one small ink mountain, a lone figure crossing a bridge, fog swallowing the path, 接逐字后缀 + 色板行。
- 示例·中景：A gothic-eyed scholar in graded ink robes turning toward a fox silhouette in the mist, 接逐字后缀 + 色板行。
- 示例·特写：Close-up of a wet ink stroke bleeding into paper, one vermilion seal-like dot at its tip, 接逐字后缀 + 色板行。
- 冲突词黑名单：colorful / vibrant / cheerful / modern / clean vector。

## 十一、动效人格
- 能量：calm；缓动人格：power2.out 极缓，一切动作像呼吸间的事，时长放宽 20%。
- 入场：遮罩揭示（ent-mask-reveal，墨晕漫开）与模糊聚焦（ent-blur-focus，雾中浮现）。
- 强调：底线描画（emp-underline-draw）作朱笔批注；朱红落点配光晕呼吸（amb-glow-pulse）极低幅。
- 退场：失焦淡去（ext-shrink-fade 慢版，如雾散）。
- 转场：失焦叠化（trn-defocus-dissolve）与墨晕蔓延遮罩（trn-wipe-mask）；长镜静观（cam-push-in 极缓）。
- 保活：雾气漫移（amb-float-drift 周期 15s 级）。
- 禁忌：硬切、弹跳、快速剪辑、任何欢快节奏。

## 复刻钥匙

- **留白 ≥50%**：构图靠「不画」，白即雾即水即天——画满即失去志怪气韵。
- **朱砂唯一饱和点**：全画面黑白灰，只在叙事关键处落一笔朱红，多一处即破戒。
- **湿墨+枯笔并存**：晕渗湿边与飞白干笔同帧出现才是水墨骨相，均匀数字边即出戏。

## 十二、验收清单
- [ ] 留白 ≥50%。
- [ ] 除一处朱红外全画面黑白灰。
- [ ] 朱红面积 ≤5% 且落在叙事关键处。
- [ ] 墨色有浓淡干湿变化（≥3 个墨阶）。
- [ ] 湿边晕渗与枯笔飞白并存。
- [ ] 胶片颗粒与纸纹可感。
- [ ] 无现代图形与几何硬边。
- [ ] 氛围幽冷含蓄，无明快光线。
- [ ] Lineup test：与前 3 张已验收图并排不跳戏。
- [ ] 眯眼测试：边角构图的图底关系成立。
`,
    builtIn: true,
  },
]
