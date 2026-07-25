import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 G：当代数字艺术家圈 10 式（xa- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集G-当代艺术家.md
// promptKit.styleSuffix 逐字取自报告第 10 字段——真实人名与品牌名一律不进提示词
//（含已故的金政基：2026-07 深修依库规将其人名替换为属性词，考证保留在 design 宣言章）；
// design 为 12 章 DESIGN.md：来源考证（含艺术家名与 X/作品集链接）进宣言、复刻钥匙单独成节。
// 本文件由风格库写入代理填充；聚合入口在 lib/library/style-seeds.ts。

export const CONTEMPORARY_ARTIST_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'xa-rural-retrofuturism',
    name: '雾原巨械乡愁',
    nameEn: 'Stålenhag Rural Retrofuturism',
    category: '当代艺术家',
    description:
      '阴天的瑞典乡下，草地尽头立着一座锈迹斑斑的废弃巨械，两个少年骑着自行车驻足仰望——平凡与超常安静同框。摄影级写实绘景+北欧低饱和大地色，乡愁而不压迫，讲述被科技遗弃后的日常。',
    suitableFor: '技术伦理与 AI、废弃基础设施与工业考古、气候变迁叙事、平行历史思想实验、粒子加速器等大科学装置',
    palette: {
      bg: '#C4C8C6',
      primary: '#3E4245',
      secondary: '#8A8F7B',
      accent: ['#C96F3B', '#C9B98A'],
    },
    fonts: { display: '思源黑体 Medium（冷静北欧无衬线）', body: '思源黑体 Light' },
    mood: ['乡愁', '静谧的不安', '被遗弃的科技', '阴天'],
    forbidden: [
      '禁止晴空万里（阴天灰光是身份证）',
      '禁止把机器画新（必须锈蚀、褪漆、被遗弃）',
      '禁止巨械占满全画（日常前景必须在场）',
      '禁止霓虹赛博配色',
      '禁止奇幻中世纪元素混入',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '雾中呼吸派：power1.inOut 缓入缓出，一切运动像雾在移动，无过冲无弹跳',
      entranceStyle: '雾中显影（ent-blur-focus）柔焦浮现 + 缓慢升起（ent-rise）低速入场',
      transitionStyle: '雾化溶解换幕（trn-defocus-dissolve）+ 灰绿色域延续（trn-color-carry），大场面偶用 trn-ma-beat 留白呼吸拍',
      notes: '运镜以 cam-push-in 极缓推近巨械为主；amb-float-drift 让雾层与云影漂移；cho-parallax-layers 做前景乡村道具/中景巨械/远景天空的三层视差；禁快速甩镜与高频抖动',
    },
    mediumClaim: 'photoreal digital matte painting, weathered derelict machinery with soft overcast film grain',
    texture: {
      heroTexture: '摄影级写实绘景面上的胶片颗粒与大气雾',
      secondary: ['巨械的重度锈蚀与剥落漆面（做旧只给科技物）', '湿沥青路面的低反差倒影'],
      grainLevel: 1,
      grainPromptWord: 'soft overcast film grain',
      edgeQuality: '无描边写实边缘，巨械几何大形被雾软化、常被削去顶部',
      agingLevel: 'heavy——仅限科技物（heavy rust, peeled paint, decay on tech only）',
    },
    lighting: {
      model: '阴天漫射天光、无硬投影，巨械窗口或信号灯一点自发光暖芒（overcast diffuse skylight, single warm artificial glow）',
      shadow: '无影或极浅软影，湿沥青路面拉出低反差倒影',
      gradeName: 'nordic-overcast-melancholy',
    },
    eraArtifacts: ['80 年代乡村道具：房车、信箱、电线杆、CRT 天线'],
    promptKit: {
      styleSuffix:
        'retro-futurist rural landscape painting, overcast Scandinavian countryside with towering derelict megastructures and rusting robots looming over quiet farmhouses and power lines, muted nordic palette of field sage #8A8F7B, fog grey #C4C8C6, asphalt #3E4245, pale straw #C9B98A with one warning-orange tech light #C96F3B, photorealistic digital matte painting with soft film grain, wet road reflections, kids with bicycles as tiny scale figures, melancholic 80s sci-fi realism, low horizon and vast overcast sky, atmospheric depth haze, mundane domestic detail against impossible machines, quiet nostalgic dread',
      negativePrompt:
        'no bright sunny day, no clean utopian future, no neon cyberpunk city, no cartoon style, no outlines, no saturated candy colors, no medieval fantasy elements, no crowded metropolis, no glossy new machines, no text, no watermark',
      paletteLine:
        'Palette: fog grey #C4C8C6, field sage #8A8F7B, overcast blue-grey #AEB8BD, pale straw #C9B98A, asphalt #3E4245, warning rust orange #C96F3B',
      bannedWords: ['sunny', 'neon', 'utopian', 'cartoon', 'outlines', 'glossy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C4C8C6',
        '--primary': '#3E4245',
        '--secondary': '#8A8F7B',
        '--accent': '#C96F3B',
        '--accent-2': '#C9B98A',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：雾原巨械乡愁（xa-rural-retrofuturism）v1.0

## 一、风格宣言

- 第一眼感觉：阴天的瑞典乡下，草地尽头立着一座锈迹斑斑的废弃巨械，两个少年骑着自行车驻足仰望——平凡与超常安静同框。
- 来源考证：Simon Stålenhag（1984- ，瑞典斯德哥尔摩，在世——姓名禁入提示词），自称 kitchen sink sci-fi since 2005；官网 https://simonstalenhag.se/ （已验证），X/Instagram 持续发布新作。叙事画集《Tales from the Loop》（2014）、《Things from the Flood》（2016）、《The Electric State》（2017，克拉克奖决选）；《环形物语》2020 年改编为亚马逊剧集、《电幻国度》2025 年由罗素兄弟改编为 Netflix 电影——个人画风直接催生影视 IP 的当代第一人。参证：https://en.wikipedia.org/wiki/Simon_St%C3%A5lenhag 。
- 一句话 DNA：阴天北欧乡野上「日常 vs 超常巨械」的安静并置。
- 温度与性格：冷｜乡愁、静谧的不安、被科技遗弃后的日常。
- 适用：技术伦理与 AI、废弃基础设施与工业考古、气候变迁叙事、平行历史思想实验、大科学装置；不适用：明快欢乐题材、卡通图形语言、霓虹赛博都市。

## 二、复刻钥匙

1. 阴天低饱和北欧大地色＋唯一警示橙光点——橙一出现即成全画视线锚点。
2. 摄影级写实绘景里「日常乡村 vs 超常巨械」的安静并置——前景永远有人间烟火。
3. 低地平线大天空＋微小少年身影做比例尺与体温。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C4C8C6 | fog grey | 雾天灰底与大面积天空 |
| 主色 | #3E4245 | asphalt | 沥青深灰压秤与暗部 |
| 次色 | #8A8F7B | field sage | 田野灰绿大地 |
| 强调一 | #C96F3B | warning rust orange | 巨械信号灯与警示漆 |
| 强调二 | #C9B98A | pale straw | 枯草黄过渡带 |

- 规律：全画阴天低饱和北欧大地色，反差被雾压低；阴空灰蓝 #AEB8BD 作天空辅助；唯一饱和点是巨械的警示橙，出现即成视线锚点。

## 四、光线模型

- 模型：阴天漫射天光、无硬投影；巨械窗口或信号灯的一点自发光暖芒；湿沥青路面拉出低反差倒影。
- 英文描述词：overcast diffuse skylight, shadowless soft grading, single warm artificial glow, wet asphalt reflections。
- 调色名：nordic-overcast-melancholy。

## 五、质感与年代伪影

- 胶片颗粒 1 档（subtle film grain）、大气雾 2 档（atmospheric haze）、机械做旧 3 档——重度锈蚀与剥落漆面只给科技物；抖动/扫描线 0 档。
- 边缘品质：无描边写实边缘，巨械几何大形被雾软化、常被削去顶部。
- 年代伪影：80 年代乡村道具——房车、信箱、电线杆、CRT 天线。

## 六、画幅与构图律

- 画幅：横向电影宽幅（16:9 或更宽）。
- 铁律：低地平线＋三分之二大天空；巨械在中远景压轴、常被雾削去顶部。
- 前景必有日常道具（房车、信箱、少年与自行车）做体温对照；人物永远微小、背对或仰望。

## 七、图形与材质语言

- 无描边写实造型；巨械是简洁几何大形（球体、碟形、柱塔）披挂锈蚀细节。
- 电线杆、围栏、房车等乡村物件提供水平细线节奏；材质隐喻：锈铁、褪漆、湿沥青、枯草。

## 八、媒介宣称

- mediumClaim：photoreal digital matte painting, weathered derelict machinery with soft overcast film grain。
- 表面处理：哑光写实，禁塑料高光与崭新金属。

## 九、字体图文

- 标题：思源黑体 Medium（冷静北欧无衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层低调排布，避让巨械轮廓与地平线。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "retro-futurist rural landscape painting, overcast Scandinavian countryside with towering derelict megastructures and rusting robots looming over quiet farmhouses and power lines, muted nordic palette of field sage #8A8F7B, fog grey #C4C8C6, asphalt #3E4245, pale straw #C9B98A with one warning-orange tech light #C96F3B, photorealistic digital matte painting with soft film grain, wet road reflections, kids with bicycles as tiny scale figures, melancholic 80s sci-fi realism, low horizon and vast overcast sky, atmospheric depth haze, mundane domestic detail against impossible machines, quiet nostalgic dread"
- 负面短语："no bright sunny day, no clean utopian future, no neon cyberpunk city, no cartoon style, no outlines, no saturated candy colors, no medieval fantasy elements, no crowded metropolis, no glossy new machines, no text, no watermark"
- 色板行："Palette: fog grey #C4C8C6, field sage #8A8F7B, overcast blue-grey #AEB8BD, pale straw #C9B98A, asphalt #3E4245, warning rust orange #C96F3B"
- 冲突禁词：sunny / neon / utopian / cartoon / outlines / glossy。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：雾中呼吸派——power1.inOut 缓入缓出，一切运动像雾在移动。
- 入场：ent-blur-focus 从雾中显影、ent-rise 缓慢升起；转场：trn-defocus-dissolve 雾化溶解、trn-color-carry 灰绿色域延续、trn-ma-beat 留白呼吸拍。
- 运镜：cam-push-in 极缓推近巨械；氛围：amb-float-drift 雾层漂移、cho-parallax-layers 前中后三层视差。
- 禁忌：快速甩镜、弹性过冲、高频抖动、欢快节奏。

## 十二、禁止项与验收清单

- 禁止晴空万里；禁止把机器画新；禁止巨械占满全画；禁止霓虹赛博配色；禁止奇幻中世纪元素混入。
- [ ] 1. 天空为阴天灰光，无直射硬影与蓝天白云。
- [ ] 2. 巨械锈蚀褪漆、被遗弃感明确，无崭新金属。
- [ ] 3. 前景存在日常道具或微小人物做比例尺与体温。
- [ ] 4. 唯一饱和点是警示橙光，吸管抽查其余区域均低饱和大地色。
- [ ] 5. 并排缩略图与已验收帧同属一片「阴天雾原」。
`,
    builtIn: true,
  },
  {
    id: 'xa-everyday-dystopia',
    name: '末世巨构日课',
    nameEn: 'Beeple Everyday Dystopia',
    category: '当代艺术家',
    description:
      '灰霾荒原正中立着一座废弃巨像或巨型机器，霓虹青光从裂缝里渗出，脚下一排小人仰望——像文明的讽刺纪念碑。Octane 级硬表面写实渲染，灰青霾底+自发光电青/警橙点缀，姿态是嘲讽而非敬畏。',
    suitableFor: 'AI 与技术奇点、加密货币与数字经济、气候末世情景推演、媒介与流行文化批评、太空垃圾与巨型工程',
    palette: {
      bg: '#C9CFD2',
      primary: '#1B1E22',
      secondary: '#4E6E72',
      accent: ['#39D7E8', '#E8762C'],
    },
    fonts: { display: '思源黑体 Bold（硬表面工业感）', body: '思源黑体 Light' },
    mood: ['末世', '讽刺', '纪念碑压迫', '黑色幽默'],
    forbidden: [
      '禁止画面干净明快（灰霾与磨损是底色）',
      '禁止巨物偏居角落（必须居中压场）',
      '禁止取消人物比例尺（渺小感即主题）',
      '禁止手绘笔触感（必须是渲染质感）',
      '禁止乌托邦欢乐气氛',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '纪念碑派：power2.out 缓重落位，巨物运动自带质量感与惯性，落定后纹丝不动',
      entranceStyle: '雾中升起（ent-rise）巨构缓慢显形 + 遮罩揭示（ent-mask-reveal）自下而上揭开全貌',
      transitionStyle: '落黑换幕（trn-dip-black）章节感 + 整屏推移（trn-push），重场面用 trn-zoom-through 穿越巨构裂缝',
      notes: '运镜以 cam-pull-back 从细节拉出巨构全景的尺度揭示为王牌，辅以 cam-push-in 低机位缓推；amb-glow-pulse 让霓虹残光呼吸；cho-hero-first 巨构先入、人群剪影后进；禁轻快弹跳',
    },
    mediumClaim: 'unbiased path-traced physically based 3D render, volumetric haze and weathered hard-surface detail',
    texture: {
      heroTexture: 'PBR 写实材质——混凝土、锈金属、湿沥青与贴花污渍',
      secondary: ['体积雾层切割纵深', 'greeble 细节与几何废墟残件'],
      grainLevel: 1,
      grainPromptWord: 'subtle render grain',
      edgeQuality: '硬表面建模的直线与直角，边缘锐利、细节密集',
      agingLevel: 'heavy（风化混凝土与锈蚀金属是底色）',
    },
    lighting: {
      model: '阴霾环境天光压底+巨构自发光电青/警橙双色点缀（overcast ambient dome light, emissive neon accents, volumetric god rays through fog）',
      shadow: '体积雾切割纵深层次，湿地面镜面反射加倍光源',
      gradeName: 'dystopian-haze-emissive',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'dystopian 3D concept render, one colossal derelict monument machine dominating a hazy grey wasteland, physically based unbiased path-traced lighting, wet asphalt mirror reflections, palette of concrete grey #7A8087, teal fog #4E6E72, asphalt black #1B1E22 with emissive neon cyan #39D7E8 and hazard orange #E8762C accents, tiny silhouetted human figures gazing up for scale, volumetric fog and floating dust, hard-surface sci-fi greeble detail with decals and grime, cinematic centered monolith composition, low-angle wide shot, bleak deadpan satirical mood, photoreal render grain',
      negativePrompt:
        'no clean utopia, no flat illustration, no cartoon style, no bright cheerful palette, no painterly brushstrokes, no medieval fantasy, no empty minimalism, no daylight blue sky, no anime, no text, no watermark',
      paletteLine:
        'Palette: pale skylight #C9CFD2, concrete grey #7A8087, teal fog #4E6E72, asphalt black #1B1E22, emissive neon cyan #39D7E8, hazard orange #E8762C',
      bannedWords: ['utopia', 'cartoon', 'painterly', 'cheerful', 'anime', 'minimalism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C9CFD2',
        '--primary': '#1B1E22',
        '--secondary': '#4E6E72',
        '--accent': '#39D7E8',
        '--accent-2': '#E8762C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    design: `# DESIGN：末世巨构日课（xa-everyday-dystopia）v1.0

## 一、风格宣言

- 第一眼感觉：灰霾荒原正中立着一座废弃巨像或巨型机器，霓虹青光从裂缝里渗出，脚下一排小人仰望——像文明的讽刺纪念碑。
- 来源考证：Beeple / Mike Winkelmann（1981- ，美国南卡查尔斯顿，在世——姓名禁入提示词）。官网 https://www.beeple-crap.com/ （已验证），X/Instagram @beeple。2007 年 5 月起 everydays 每日从零完成一图、从未间断（官网计数已超 7000 天），是 3D 圈「每日一图」运动的开创者之一。2021-03-11《Everydays: The First 5000 Days》在佳士得拍出 69,346,250 美元，创纯数字艺术品拍卖纪录，把社交平台艺术家推进了艺术史。参证：https://onlineonly.christies.com/s/beeple-first-5000-days/beeple-b-1981-1/112924 。
- 一句话 DNA：灰霾荒原上一座居中巨构的讽刺纪念碑渲染。
- 温度与性格：冷｜末世、讽刺、纪念碑式的压迫与黑色幽默。
- 适用：AI 与技术奇点、加密货币与数字经济、气候末世推演、媒介与流行文化批评、巨型工程；不适用：温馨治愈、手绘童趣、明亮乐观题材。

## 二、复刻钥匙

1. 一座居中巨构＋下缘微小仰望人群的图腾构图——渺小感即主题。
2. 灰青霾底＋自发光电青/警橙点缀的 PBR 写实渲染——光等于科技残余。
3. 体积雾与湿地反射制造的电影纵深。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C9CFD2 | pale skylight | 苍白天光与霾底 |
| 主色 | #1B1E22 | asphalt black | 沥青黑暗部与剪影 |
| 次色 | #4E6E72 | teal fog | 青灰雾中景 |
| 强调一 | #39D7E8 | emissive neon cyan | 巨构裂缝渗出的电青 |
| 强调二 | #E8762C | hazard orange | 危险警橙标识 |

- 规律：整体压在灰青色域里制造阴霾底，混凝土灰 #7A8087 做巨构主体；自发光的电青与警橙只从窗口、裂缝、标识里渗出——「光=科技残余」的语义。

## 四、光线模型

- 模型：阴霾环境天光压底+巨构自发光（电青/警橙）双色点缀；体积雾切割纵深层次；湿地面镜面反射加倍光源。
- 英文描述词：overcast ambient dome light, emissive neon accents, volumetric god rays through fog, wet ground reflections。
- 调色名：dystopian-haze-emissive。

## 五、质感与年代伪影

- PBR 写实材质 3 档（concrete, rusted metal, wet asphalt decals）、体积雾 2 档（volumetric fog banks）、渲染颗粒 1 档（subtle render grain）、扫描线 0 档。
- 边缘品质：硬表面建模的直线与直角，greeble 细节密集；做旧等级：heavy——风化混凝土与锈蚀金属是底色。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9 电影宽幅+低机位仰拍。
- 铁律：巨构严格居中或立于一点透视端点；微小人群在画面下缘剪影仰望。
- 前景废墟物件做天然画框；体积雾把纵深切成前中后三段。

## 七、图形与材质语言

- 硬表面建模语言——巨构由柱体、桁架、框架堆叠再铺 greeble 细节；直线与直角统治。
- 人物是极简剪影；前景散落几何废墟残件；材质隐喻：混凝土、锈金属、湿沥青、贴花污渍。

## 八、媒介宣称

- mediumClaim：unbiased path-traced physically based 3D render, volumetric haze and weathered hard-surface detail。
- 表面处理：写实 PBR，禁手绘笔触与平涂插画感。

## 九、字体图文

- 标题：思源黑体 Bold（硬表面工业感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排布于下缘暗部，可用警示橙做关键词点亮。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写；依库规提示词不进品牌名，渲染器品牌词已替换为技术属性词）：
  "dystopian 3D concept render, one colossal derelict monument machine dominating a hazy grey wasteland, physically based unbiased path-traced lighting, wet asphalt mirror reflections, palette of concrete grey #7A8087, teal fog #4E6E72, asphalt black #1B1E22 with emissive neon cyan #39D7E8 and hazard orange #E8762C accents, tiny silhouetted human figures gazing up for scale, volumetric fog and floating dust, hard-surface sci-fi greeble detail with decals and grime, cinematic centered monolith composition, low-angle wide shot, bleak deadpan satirical mood, photoreal render grain"
- 负面短语："no clean utopia, no flat illustration, no cartoon style, no bright cheerful palette, no painterly brushstrokes, no medieval fantasy, no empty minimalism, no daylight blue sky, no anime, no text, no watermark"
- 色板行："Palette: pale skylight #C9CFD2, concrete grey #7A8087, teal fog #4E6E72, asphalt black #1B1E22, emissive neon cyan #39D7E8, hazard orange #E8762C"
- 冲突禁词：utopia / cartoon / painterly / cheerful / anime / minimalism。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：纪念碑派——power2.out 缓重落位，巨物运动自带质量感与惯性。
- 入场：ent-rise 巨构缓慢升起显形、ent-mask-reveal 自下而上揭开全貌；转场：trn-dip-black 落黑章节感、trn-push 整屏推移、trn-zoom-through 穿越巨构裂缝。
- 运镜：cam-pull-back 从细节拉出全景的尺度揭示、cam-push-in 低机位缓推；氛围：amb-glow-pulse 霓虹残光呼吸；编排：cho-hero-first 巨构先入、人群剪影后进。
- 禁忌：轻快弹跳、糖果色闪烁、手持晃动的纪实感。

## 十二、禁止项与验收清单

- 禁止画面干净明快；禁止巨物偏居角落；禁止取消人物比例尺；禁止手绘笔触感；禁止乌托邦欢乐气氛。
- [ ] 1. 巨构居中压场，低机位仰拍透视明确。
- [ ] 2. 下缘存在微小剪影人群做比例尺。
- [ ] 3. 自发光只出现在裂缝、窗口、标识处，色相为电青或警橙。
- [ ] 4. 材质有混凝土/锈金属的 PBR 写实感，无手绘笔触。
- [ ] 5. 并排缩略图与已验收帧同属一片「灰霾末世」。
`,
    builtIn: true,
  },
  {
    id: 'xa-geometric-retroscape',
    name: '暮色拼装街景',
    nameEn: 'Gilleard Geometric Retroscape',
    category: '当代艺术家',
    description:
      '暮色把一座中古现代主义车站的立面照成芥末金，长影横过几何窗格，一辆老爷车安静停在门口——像一套刚拼好的建筑模型。无描边硬边色块+色块内丝网颗粒+暮色长影，模型师式的秩序愉悦。',
    suitableFor: '建筑史与城市规划、交通工具演化、中古现代主义设计史、城市生态与公共空间、怀旧科技史',
    palette: {
      bg: '#F2E5C9',
      primary: '#1F3A4D',
      secondary: '#E8A33D',
      accent: ['#2E7E8C', '#C65B3F'],
    },
    fonts: { display: '方正兰亭圆 / 思源黑体 Medium（中古几何圆润感）', body: '思源黑体 Light' },
    mood: ['怀旧', '整洁', '秩序愉悦', '暮色'],
    forbidden: [
      '禁止描边',
      '禁止纯平涂无纹理（色块内必须有丝网/干刷颗粒）',
      '禁止透视歪斜（立面要像图纸一样端正）',
      '禁止高饱和荧光色',
      '禁止塞满画面不留天空',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '模型拼装派：power2.out 干脆落位，零件各就各位后即静止，位移横平竖直',
      entranceStyle: '零件弹现（ent-pop-scale）建筑构件逐块拼装 + 方向滑入（ent-slide-fade）沿直线轨道就位',
      transitionStyle: '几何遮罩擦除（trn-wipe-mask）窗格式换幕 + 图形匹配（trn-graphic-match）以窗格/车轮圆形接续下一幕',
      notes: '编排以 cho-stagger-cascade 让立面零件自下而上逐块拼装、emp-overlap-settle 收尾微调；运镜以 cam-pan 水平横移街景为主；长影可随时间缓慢平移做时钟感；禁斜向透视运动',
    },
    mediumClaim: 'textured flat vector illustration, subtle risograph-like grain with matte poster finish',
    texture: {
      heroTexture: '平涂色块内的丝网印刷颗粒',
      secondary: ['干刷肌理补丁', '轻微复古褪色'],
      grainLevel: 2,
      grainPromptWord: 'subtle screen-print grain',
      edgeQuality: '直尺与圆规画出的无描边硬边，曲线只留给汽车流线与树冠',
      agingLevel: 'subtle vintage fading（一层轻做旧）',
    },
    lighting: {
      model: '低角度暮色阳光（low golden-hour sun），受光/背光以色块明度分面表达，无柔和渐变',
      shadow: '长投影作为干净的平面形状斜切立面',
      gradeName: 'golden-dusk-flat',
    },
    eraArtifacts: ['中古招牌字、老爷车与复古路牌'],
    promptKit: {
      styleSuffix:
        'geometric flat illustration of a mid-century modernist building at golden dusk, architecture assembled like a kit of crisp vector facets, warm palette of mustard #E8A33D, lake teal #2E7E8C, rust coral #C65B3F, cream #F2E5C9 and deep navy #1F3A4D, subtle screen-print grain and dry-brush texture inside flat shapes, long evening shadows cast as clean flat planes, vintage cars and retro signage, stylized round tree canopies, ruler-clean edges with no outlines, nostalgic atomic-age architecture mood, wide establishing shot with layered depth planes',
      negativePrompt:
        'no photorealism, no outlines, no hand-drawn wobbly lines, no neon colors, no 3D render, no clutter, no close-up characters, no flat untextured digital fill, no gradients, no text, no watermark',
      paletteLine:
        'Palette: cream #F2E5C9, mustard gold #E8A33D, lake teal #2E7E8C, rust coral #C65B3F, deep navy #1F3A4D, olive #7A8C55',
      bannedWords: ['photorealism', 'outlines', 'neon', 'gradients', '3D render', 'clutter'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E5C9',
        '--primary': '#1F3A4D',
        '--secondary': '#E8A33D',
        '--accent': '#2E7E8C',
        '--accent-2': '#C65B3F',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：暮色拼装街景（xa-geometric-retroscape）v1.0

## 一、风格宣言

- 第一眼感觉：暮色把一座中古现代主义车站的立面照成芥末金，长影横过几何窗格，一辆老爷车安静停在门口——像一套刚拼好的建筑模型。
- 来源考证：James Gilleard（英国北林肯郡出生，现居日本松本，在世——姓名禁入提示词）。作品集 https://jamesgilleard.net/ （已验证），Instagram/X @jamesgilleard，经纪 Inkling Illustration。以 50-70 年代建筑、老爷车、火车站为母题的几何拼装式插画风靡 X 与 Behance；客户含《纽约时报》《华盛顿邮报》、BMW、Netflix、迪士尼；动画剧集《Intergalactic》《Supergiant Robot Brothers》《BNA》与《Minecraft》电影视觉开发。参证：https://jamesgilleard.net/about- 。
- 一句话 DNA：把中古建筑当模型零件几何拼装、再罩一层暮色长影。
- 温度与性格：暖｜怀旧、整洁、模型师式的秩序愉悦。
- 适用：建筑史与城市规划、交通工具演化、中古现代主义设计史、城市生态与公共空间、怀旧科技史；不适用：粗粝写实、混乱街头、暗黑惊悚题材。

## 二、复刻钥匙

1. 建筑立面像模型零件一样几何拼装——窗格、檐口、招牌是精确咬合的矢量零件。
2. 色块内的丝网颗粒与干刷肌理——拒绝死平涂。
3. 暮色长影＋芥末金/湖青/锈珊瑚的中古复古色域。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E5C9 | cream | 奶油纸白底与天空 |
| 主色 | #1F3A4D | deep navy | 深藏青暗面与文字 |
| 次色 | #E8A33D | mustard gold | 芥末金受光立面 |
| 强调一 | #2E7E8C | lake teal | 湖青对撞色块 |
| 强调二 | #C65B3F | rust coral | 锈珊瑚招牌与车身 |

- 规律：中古印刷复古色域，暖金与湖青对撞是主轴；橄榄绿 #7A8C55 作植被辅助；一屏 4-5 色平涂大块面，色块内藏细颗粒；暮色调时全域罩一层暖金。

## 四、光线模型

- 模型：低角度暮色阳光、长投影斜切立面；受光/背光以色块明度分面表达，无柔和渐变。
- 英文描述词：low golden-hour sun, long cast shadows as flat shapes, faceted two-tone shading。
- 调色名：golden-dusk-flat。

## 五、质感与年代伪影

- 丝网颗粒 2 档（screen-print grain inside flats）、干刷肌理 1 档（dry brush texture patches）、做旧褪色 1 档（subtle vintage fading）、扫描线 0 档。
- 边缘品质：直尺与圆规画出的无描边硬边；曲线只留给汽车流线与树冠圆形。
- 年代伪影：中古招牌字、老爷车与复古路牌。

## 六、画幅与构图律

- 画幅：横向宽幅 establishing shot，前景道具—建筑主体—天空的三层水平结构。
- 铁律：正面或 3/4 视角的建筑「立面肖像」，透视端正如图纸。
- 近似对称中放一两个打破对称的元素（一辆车、一个行人、一只鸟）；必留天空呼吸。

## 七、图形与材质语言

- 无描边硬边色块；建筑立面拆解为窗格、檐口、招牌的几何零件再精确拼装。
- 一切边缘像直尺与圆规画出；材质隐喻：丝网印刷海报纸面、模型漆面。

## 八、媒介宣称

- mediumClaim：textured flat vector illustration, subtle risograph-like grain with matte poster finish。
- 表面处理：哑光海报质感，禁光泽渐变与 3D 渲染感。

## 九、字体图文

- 标题：方正兰亭圆 / 思源黑体 Medium（中古几何圆润感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层做中古招牌式排版，色取深藏青。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "geometric flat illustration of a mid-century modernist building at golden dusk, architecture assembled like a kit of crisp vector facets, warm palette of mustard #E8A33D, lake teal #2E7E8C, rust coral #C65B3F, cream #F2E5C9 and deep navy #1F3A4D, subtle screen-print grain and dry-brush texture inside flat shapes, long evening shadows cast as clean flat planes, vintage cars and retro signage, stylized round tree canopies, ruler-clean edges with no outlines, nostalgic atomic-age architecture mood, wide establishing shot with layered depth planes"
- 负面短语："no photorealism, no outlines, no hand-drawn wobbly lines, no neon colors, no 3D render, no clutter, no close-up characters, no flat untextured digital fill, no gradients, no text, no watermark"
- 色板行："Palette: cream #F2E5C9, mustard gold #E8A33D, lake teal #2E7E8C, rust coral #C65B3F, deep navy #1F3A4D, olive #7A8C55"
- 冲突禁词：photorealism / outlines / neon / gradients / 3D render / clutter。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：模型拼装派——power2.out 干脆落位，零件各就各位后即静止。
- 入场：ent-pop-scale 建筑构件逐块弹现拼装、ent-slide-fade 沿直线轨道就位；转场：trn-wipe-mask 窗格式几何遮罩擦除、trn-graphic-match 以窗格/车轮圆形接续。
- 编排：cho-stagger-cascade 立面零件自下而上逐块拼装、emp-overlap-settle 收尾微调；运镜：cam-pan 水平横移街景。
- 禁忌：斜向透视运动、弹性大回弹、手绘抖动感。

## 十二、禁止项与验收清单

- 禁止描边；禁止纯平涂无纹理；禁止透视歪斜；禁止高饱和荧光色；禁止塞满画面不留天空。
- [ ] 1. 建筑立面端正如图纸，窗格檐口零件感清晰。
- [ ] 2. 放大 200% 可见色块内丝网/干刷颗粒。
- [ ] 3. 长影为干净平面形状，方向统一指向暮色光源。
- [ ] 4. 吸管抽查主色块均落在芥末金/湖青/锈珊瑚复古色域。
- [ ] 5. 并排缩略图与已验收帧同属一套「建筑模型」。
`,
    builtIn: true,
  },
  {
    id: 'xa-negative-space-pop',
    name: '负空间艳影',
    nameEn: 'Favre Negative-Space Pop',
    category: '当代艺术家',
    description:
      '一整面艳红色块里藏着一个女人的侧影——你先看到颜色，两秒后才看到她，负空间完成了魔术。不超过 6 色的纯平大色块+完美贝塞尔长曲线+Op 纹样阵列，性感、机智、法式利落。',
    suitableFor: '人体科学与美学、光学错觉与视知觉、性别与社会议题、极简信息设计、音乐与节奏可视化',
    palette: {
      bg: '#D93A2B',
      primary: '#0E0E12',
      secondary: '#F7E9DC',
      accent: ['#24408E', '#F4A9BE'],
    },
    fonts: { display: '思源黑体 Heavy（海报级几何无衬线）', body: '思源黑体 Light' },
    mood: ['性感', '机智', '法式利落', '浓艳'],
    forbidden: [
      '禁止渐变与纹理（纯平色块军规）',
      '禁止颜色超过 6 个',
      '禁止描边',
      '禁止细碎小元素（形状必须大而完整）',
      '禁止把负空间填死',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '利落法式派：power3.inOut 大弧线一步到位，零抖动零残影，节奏像海报翻页',
      entranceStyle: '色块开幕（ent-mask-reveal）大形状整块揭示 + 弹性亮相（ent-pop-scale）圆点与纹样单元逐拍落位',
      transitionStyle: '图形变体（trn-shape-morph）曲线连续变形接续 + 色场延续（trn-color-carry），同形接续用 trn-graphic-match',
      notes: '强调以 emp-highlight-sweep 让 Op 条纹阵列扫过画面、txt-keyword-pop 关键词大字弹出；位移一律沿完美贝塞尔弧线；一切运动服从大色块的图形逻辑，禁碎片化粒子',
    },
    mediumClaim: 'flat vector poster, zero texture, razor-sharp edges and perfect bezier curves',
    texture: {
      heroTexture: '绝对纯平矢量色块——工艺只剩边缘锐度与曲线张力',
      secondary: ['Op 纹样阵列（条纹/圆点/百叶窗）'],
      grainLevel: 0,
      grainPromptWord: 'zero grain, razor-sharp flat vector',
      edgeQuality: '完美贝塞尔长曲线与锋利闭合边缘',
      agingLevel: 'none',
    },
    lighting: {
      model: '无光影渐变——光由平面色块的一刀切阴影面表达（flat graphic shadow planes, hard color-block shading）',
      shadow: '硬色块阴影面：脸的一半直接用底色即是背光',
      gradeName: 'flat-poster-hard-block',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'bold minimalist vector illustration, an elegant figure reduced to sweeping curved silhouette where negative space forms the key shape, flat saturated color blocks with razor-clean edges, palette of hot red #D93A2B, royal blue #24408E, blush pink #F4A9BE, mustard #F2B33D and cream #F7E9DC with deep black #0E0E12, op-art stripe and dot pattern rhythm, one hidden witty double image, cinematic poster crop, smooth long bezier curves and perfect circles, no outlines, no gradients, hard flat shadow planes, sensual parisian pop elegance',
      negativePrompt:
        'no gradients, no outlines, no texture, no photorealism, no more than six colors, no clutter, no tiny details, no 3D render, no painterly strokes, no text, no watermark',
      paletteLine:
        'Palette: hot red #D93A2B, royal blue #24408E, blush pink #F4A9BE, mustard #F2B33D, cream #F7E9DC, ink black #0E0E12',
      bannedWords: ['gradients', 'outlines', 'texture', 'photorealism', 'clutter', '3D render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D93A2B',
        '--primary': '#0E0E12',
        '--secondary': '#F7E9DC',
        '--accent': '#24408E',
        '--accent-2': '#F4A9BE',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：负空间艳影（xa-negative-space-pop）v1.0

## 一、风格宣言

- 第一眼感觉：一整面艳红色块里藏着一个女人的侧影——你先看到颜色，两秒后才看到她，负空间完成了魔术。
- 来源考证：Malika Favre（1982- ，法裔阿尔及利亚血统，现居巴塞罗那，在世——姓名禁入提示词）。官网 https://www.malikafavre.com/ （已验证），Instagram https://www.instagram.com/malikafavre （已验证）。出身伦敦 Airside 工作室，以 Kama Sutra 字母表成名；《纽约客》封面常客，客户含 BAFTA、Sephora、企鹅出版；风格被业界概括为「Pop Art 遇上 Op Art」，less is more 是其自述的第一原则。参证：https://www.malikafavre.com/pages/the-artist 。
- 一句话 DNA：负空间参与构形的不超过 6 色纯平海报魔术。
- 温度与性格：暖｜性感、机智、法式利落。
- 适用：人体科学与美学、光学错觉与视知觉、性别与社会议题、极简信息设计、音乐与节奏可视化；不适用：写实纪实、多层信息密集图表、乡土怀旧题材。

## 二、复刻钥匙

1. 负空间参与构形——背景色即人体轮廓的另一半，图与底随时互换。
2. 不超过 6 色的纯平大色块＋完美贝塞尔长曲线，零渐变零纹理。
3. Op 纹样阵列（条纹/圆点/百叶窗）制造节奏感与视错觉。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #D93A2B | hot red | 烈焰红主色场（占画面 50%+） |
| 主色 | #0E0E12 | ink black | 墨黑剪影与压秤 |
| 次色 | #F7E9DC | cream | 奶油白负空间 |
| 强调一 | #24408E | royal blue | 宝蓝对撞块 |
| 强调二 | #F4A9BE | blush pink | 肉粉人体与点缀 |

- 规律：一屏至多 4-6 个纯平色块、零渐变零纹理；芥黄 #F2B33D 备用第六色；主色占画面 50% 以上形成「色场」，人体由负空间或第二色的完美曲线切出。

## 四、光线模型

- 模型：无光影渐变；「光」由平面色块的一刀切阴影面表达——脸的一半是底色即背光。
- 英文描述词：flat graphic shadow planes, hard color-block shading, no gradients。
- 调色名：flat-poster-hard-block。

## 五、质感与年代伪影

- 材质 0 档（绝对纯平矢量）、颗粒 0 档、渐变 0 档、抖动 0 档——「工艺」只剩色块边缘的锐利与曲线的张力。
- 边缘品质：完美贝塞尔长曲线与锋利闭合边缘；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：海报式竖幅或方幅优先，横幅时以大色场撑满。
- 铁律：海报式居中或大胆裁切（人物只露一半脸、一只手）；一个大形状统治画面。
- 纹样阵列制造韵律；大面积负空间是主角而非剩余。

## 七、图形与材质语言

- 完美贝塞尔长曲线；人体简化为 2-3 段弧线＋一个发型剪影。
- 圆点、条纹、百叶窗式阵列做 Op 纹样节奏；一切形状闭合完整、边缘锋利。

## 八、媒介宣称

- mediumClaim：flat vector poster, zero texture, razor-sharp edges and perfect bezier curves。
- 表面处理：绝对纯平，禁一切颗粒、渐变与材质模拟。

## 九、字体图文

- 标题：思源黑体 Heavy（海报级几何无衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层做海报式大字排版，字色只取色板内色。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "bold minimalist vector illustration, an elegant figure reduced to sweeping curved silhouette where negative space forms the key shape, flat saturated color blocks with razor-clean edges, palette of hot red #D93A2B, royal blue #24408E, blush pink #F4A9BE, mustard #F2B33D and cream #F7E9DC with deep black #0E0E12, op-art stripe and dot pattern rhythm, one hidden witty double image, cinematic poster crop, smooth long bezier curves and perfect circles, no outlines, no gradients, hard flat shadow planes, sensual parisian pop elegance"
- 负面短语："no gradients, no outlines, no texture, no photorealism, no more than six colors, no clutter, no tiny details, no 3D render, no painterly strokes, no text, no watermark"
- 色板行："Palette: hot red #D93A2B, royal blue #24408E, blush pink #F4A9BE, mustard #F2B33D, cream #F7E9DC, ink black #0E0E12"
- 冲突禁词：gradients / outlines / texture / photorealism / clutter / 3D render。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：利落法式派——power3.inOut 大弧线一步到位，零抖动零残影。
- 入场：ent-mask-reveal 大色块整块揭示、ent-pop-scale 圆点与纹样单元逐拍落位；转场：trn-shape-morph 曲线连续变形、trn-color-carry 色场延续、trn-graphic-match 同形接续。
- 强调：emp-highlight-sweep Op 条纹阵列扫过、txt-keyword-pop 关键词大字弹出；位移一律沿完美贝塞尔弧线。
- 禁忌：碎片化粒子、抖动噪波、缓慢柔雾渐隐。

## 十二、禁止项与验收清单

- 禁止渐变与纹理；禁止颜色超过 6 个；禁止描边；禁止细碎小元素；禁止把负空间填死。
- [ ] 1. 全画颜色计数不超过 6 个，均为纯平色块。
- [ ] 2. 存在至少一处负空间构形（图底互换可读）。
- [ ] 3. 人体或主体由 2-3 段完美长曲线概括，无描边。
- [ ] 4. 放大 400% 边缘锐利无羽化、无颗粒。
- [ ] 5. 并排缩略图与已验收帧同属一套「艳色海报」。
`,
    builtIn: true,
  },
  {
    id: 'xa-geometric-fauna-codex',
    name: '几何斑纹兽典',
    nameEn: 'Davey Geometric Fauna Codex',
    category: '当代艺术家',
    description:
      '一只猴子由几十个几何扇形与圆斑拼成，端端正正坐在米色底上——像一页会呼吸的现代博物图鉴。重复纹样单元做装饰性加法，大地色限色+颗粒质感层+图鉴留白版式，理性而亲切。',
    suitableFor: '动物学图鉴（灵长类、鲨鱼、甲虫、蛙类、猛禽）、生物多样性与保护、仿生学、演化与分类学、自然行为学',
    palette: {
      bg: '#F2E8D5',
      primary: '#33312B',
      secondary: '#D9A441',
      accent: ['#C05B2E', '#2E5E52'],
    },
    fonts: { display: '方正兰亭圆 Medium（图鉴亲和圆体）', body: '思源黑体 Light' },
    mood: ['理性', '亲切', '图鉴秩序', '温暖教育感'],
    forbidden: [
      '禁止写实毛发质感',
      '禁止动物姿态卡通夸张（图鉴式端正是身份）',
      '禁止色彩超出大地色系+一个点缀',
      '禁止无纹理的死平涂',
      '禁止散乱构图（必须有图鉴版式感）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '图鉴排版派：power2.out 端正落位，纹样单元像盖章一样逐格到位，无弹跳',
      entranceStyle: '纹样单元逐格弹现（ent-pop-scale）拼出动物本体 + 遮罩揭示（ent-mask-reveal）图鉴版面整页展开',
      transitionStyle: '几何遮罩擦除（trn-wipe-mask）翻页感 + 形状匹配（trn-match-shape）以扇形/圆斑接续下一物种',
      notes: '编排以 cho-stagger-cascade 让鳞/羽/斑纹样单元成组浮现、cho-stagger-list 图注元素等距入场；强调用 emp-accent-pulse 点亮局部纹样、dat-tame-reveal 揭示数据图注；禁动物姿态夸张变形',
    },
    mediumClaim: 'textured flat illustration, stipple grain shading on subtle paper grain',
    texture: {
      heroTexture: '色块内的点画颗粒阴影（stippled grain shading）',
      secondary: ['轻微纸纹', '重复纹样单元的装饰填充'],
      grainLevel: 2,
      grainPromptWord: 'stipple grain shading',
      edgeQuality: '无描边几何边缘，利落且转角圆润',
      agingLevel: 'none',
    },
    lighting: {
      model: '柔和均匀的图鉴布光（even field-guide lighting）',
      shadow: '阴影是深一档色块的形状而非渐变，无投影或仅极短接地影',
      gradeName: 'field-guide-even',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'geometric animal illustration in contemporary field-guide style, a creature built from repeating pattern cells of triangles, scallops and arcs, textured flat shading with subtle screen-print grain and stippled shadows, earthy palette of mustard #D9A441, burnt orange #C05B2E, forest teal #2E5E52, sage #93A68A, cream paper #F2E8D5 and charcoal #33312B, decorative fur and feather patterns simplified into rhythmic geometry, poised profile pose like a museum plate, clean composition with generous margins, small annotation-style side elements, warm educational picture-book charm, no outlines',
      negativePrompt:
        'no realistic fur texture, no photorealism, no outlines, no gradients, no neon colors, no oversized cartoon eyes, no 3D render, no busy background, no anthropomorphic clothing, no text, no watermark',
      paletteLine:
        'Palette: cream paper #F2E8D5, mustard ochre #D9A441, burnt orange #C05B2E, forest teal #2E5E52, sage #93A68A, charcoal #33312B',
      bannedWords: ['photorealism', 'outlines', 'gradients', 'neon', 'cartoon eyes', 'busy background'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E8D5',
        '--primary': '#33312B',
        '--secondary': '#D9A441',
        '--accent': '#C05B2E',
        '--accent-2': '#2E5E52',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：几何斑纹兽典（xa-geometric-fauna-codex）v1.0

## 一、风格宣言

- 第一眼感觉：一只猴子由几十个几何扇形与圆斑拼成，端端正正坐在米色底上——像一页会呼吸的现代博物图鉴。
- 来源考证：Owen Davey（英国沃辛，在世——姓名禁入提示词）。官网 https://owendavey.com/ （已验证），Instagram https://www.instagram.com/owendaveydraws （已验证，官网页脚直链）。Flying Eye Books 非虚构动物图鉴系列奠定地位：《Mad About Monkeys》（2015）、《Smart About Sharks》、《Bonkers About Beetles》（2019 年 3x3 国际插画大赛全场大奖）、《Curious About Crocodiles》（2022 年 3x3 全场大奖）；手游《Two Dots》主插画师；客户含 Google、WWF、国家地理、Lego；著作被译成 25 种以上语言。参证：https://owendavey.com/Bio 。
- 一句话 DNA：重复几何纹样单元拼出的现代博物图鉴动物。
- 温度与性格：中性偏暖｜理性、亲切、图鉴的秩序感。
- 适用：动物学图鉴、生物多样性与保护、仿生学、演化与分类学、自然行为学；不适用：写实野生摄影感、卡通闹剧、暗黑压抑题材。

## 二、复刻钥匙

1. 动物由重复几何纹样单元拼成——一片鳞=一组扇形阵列，装饰性加法而非减法。
2. 大地色限色＋色块内点画颗粒质感层。
3. 博物图鉴式端正姿态与留白版式，四周环绕小图注元素。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E8D5 | cream paper | 米纸白图鉴底（永远在场） |
| 主色 | #33312B | charcoal | 炭褐深色与细节 |
| 次色 | #D9A441 | mustard ochre | 芥末赭主体毛色 |
| 强调一 | #C05B2E | burnt orange | 焦橙斑纹点缀 |
| 强调二 | #2E5E52 | forest teal | 林间深青对撞 |

- 规律：大地色系限色（一屏 4-5 色），鼠尾草绿 #93A68A 作辅助；同色相内以两档明度做体积；点缀色至多一个；米白底永远在场充当图鉴纸面。

## 四、光线模型

- 模型：柔和均匀的图鉴布光；阴影是深一档色块的形状而非渐变。
- 英文描述词：even field-guide lighting, one-step darker shadow shapes, minimal grounding shadows。
- 调色名：field-guide-even。

## 五、质感与年代伪影

- 颗粒质感层 2 档（stippled grain shading）、纸纹 1 档（subtle paper tooth）、做旧 0 档、扫描线 0 档。
- 边缘品质：无描边几何边缘，利落且转角圆润。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：图鉴版式，方幅或竖幅优先；横幅时主体居中、两侧留图注位。
- 铁律：主体动物大而居中的端正侧姿或 3/4 姿；对称稳定；大量留白边距。
- 四周环绕小图注式补充元素（食物、幼崽、骨骼局部），像博物馆展板。

## 七、图形与材质语言

- 无描边几何形状拼合；动物身体=一个大几何底形＋重复纹样单元（三角鳞、扇形羽、圆斑、锯齿鬃）循环填充。
- 姿态端正如标本侧写；材质隐喻：丝网印刷童书纸面。

## 八、媒介宣称

- mediumClaim：textured flat illustration, stipple grain shading on subtle paper grain。
- 表面处理：哑光童书纸面，禁写实毛发与光泽渲染。

## 九、字体图文

- 标题：方正兰亭圆 Medium（图鉴亲和圆体）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；图注文字由渲染层做图鉴标签式排版，字色取炭褐。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "geometric animal illustration in contemporary field-guide style, a creature built from repeating pattern cells of triangles, scallops and arcs, textured flat shading with subtle screen-print grain and stippled shadows, earthy palette of mustard #D9A441, burnt orange #C05B2E, forest teal #2E5E52, sage #93A68A, cream paper #F2E8D5 and charcoal #33312B, decorative fur and feather patterns simplified into rhythmic geometry, poised profile pose like a museum plate, clean composition with generous margins, small annotation-style side elements, warm educational picture-book charm, no outlines"
- 负面短语："no realistic fur texture, no photorealism, no outlines, no gradients, no neon colors, no oversized cartoon eyes, no 3D render, no busy background, no anthropomorphic clothing, no text, no watermark"
- 色板行："Palette: cream paper #F2E8D5, mustard ochre #D9A441, burnt orange #C05B2E, forest teal #2E5E52, sage #93A68A, charcoal #33312B"
- 冲突禁词：photorealism / outlines / gradients / neon / cartoon eyes / busy background。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：图鉴排版派——power2.out 端正落位，纹样单元像盖章一样逐格到位。
- 入场：ent-pop-scale 纹样单元逐格弹现拼出动物、ent-mask-reveal 图鉴版面整页展开；转场：trn-wipe-mask 翻页感、trn-match-shape 以扇形/圆斑接续下一物种。
- 编排：cho-stagger-cascade 鳞/羽/斑成组浮现、cho-stagger-list 图注元素等距入场；强调：emp-accent-pulse 点亮局部纹样、dat-tame-reveal 揭示数据图注。
- 禁忌：动物夸张变形、快速甩镜、杂乱粒子。

## 十二、禁止项与验收清单

- 禁止写实毛发质感；禁止动物姿态卡通夸张；禁止色彩超出大地色系+一个点缀；禁止无纹理的死平涂；禁止散乱构图。
- [ ] 1. 动物由可辨认的重复纹样单元拼成，无写实毛发。
- [ ] 2. 米白纸底在场，四周留白边距充足。
- [ ] 3. 吸管抽查全画落在大地色系，点缀色不超过一个。
- [ ] 4. 放大 200% 可见点画颗粒阴影层。
- [ ] 5. 并排缩略图与已验收帧同属一套「博物图鉴」。
`,
    builtIn: true,
  },
  {
    id: 'xa-flowing-line-reverie',
    name: '流云金线幻旅',
    nameEn: 'Ngai Flowing-Line Reverie',
    category: '当代艺术家',
    description:
      '朱红与靛蓝的云涌纹样卷着一叶小舟穿过巨鲤的脊背，金色鳞光在纸纹上流动——一页当代的东方奇谭长卷。纤细流动墨线+浓丽数字色层+巨兽与小人的超现实尺度叙事，瑰丽而诗性。',
    suitableFor: '海洋与气象的神话学解读、生态链叙事、东方科学史与中医药、文学与科学交叉专题、梦境与心理学',
    palette: {
      bg: '#F5E7CE',
      primary: '#1E2A52',
      secondary: '#D8432F',
      accent: ['#E8A94F', '#2C6E73'],
    },
    fonts: { display: '思源宋体 SemiBold（东方叙事衬线）', body: '思源宋体 Regular' },
    mood: ['瑰丽', '流动', '叙事诗性', '东方奇谭'],
    forbidden: [
      '禁止粗轮廓线（线永远纤细流动）',
      '禁止色彩超过一个主色系+两个陪衬',
      '禁止画面全满不留呼吸口',
      '禁止把人物画大（人小景大的尺度戏剧是身份）',
      '禁止西式硬投影',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '云涌气韵派：sine.inOut 连绵不断，运动像云涌与水流，无起止顿挫',
      entranceStyle: '金线描画入场（ent-draw-on）纹样线自一角生长 + 卷轴展开（ent-mask-reveal）沿长卷方向揭示',
      transitionStyle: '长卷横移（trn-world-pan）场景连续接续 + 纹样带牵引换幕（trn-match-carry），云涌处用 trn-occlusion-wipe 遮挡擦除',
      notes: '运镜以 cam-pan 沿 S 形视线动线缓移；amb-float-drift 让云纹与波纹永续漂移；cho-drag-chain 纹样带拖尾牵引小舟与人物；一切运动沿曲线、禁直角折线运动',
    },
    mediumClaim: 'fine ink linework with layered digital color washes, delicate paper grain and gold leaf accents',
    texture: {
      heroTexture: '细纸纹上的纤细墨线与数字色层',
      secondary: ['柔和色调颗粒', '赭金饰微光'],
      grainLevel: 1,
      grainPromptWord: 'soft paper grain',
      edgeQuality: '0.3-1px 纤细流动墨线，粗细随气韵呼吸',
      agingLevel: 'none',
    },
    lighting: {
      model: '无西式光影模型——明暗由色彩密度与纹样疏密表达，赭金点缀充当发光处（density-based tonal rhythm, gold accents as light）',
      shadow: '无硬投影，纹样密度即阴影',
      gradeName: 'oriental-density-gold',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'intricate flowing-line editorial illustration, swirling cloud and wave pattern bands carrying a tiny boat and travelers through a dreamlike eastern landscape, a giant koi arching like living terrain, fine tapered ink linework over rich layered flat color, palette of vermillion #D8432F, gold ochre #E8A94F, deep teal #2C6E73, indigo night #1E2A52 on warm cream paper #F5E7CE, ukiyo-e influenced pattern rhythm with surreal scale shifts, ornate density balanced by calm negative space, soft paper grain, luminous gold accents, poetic mythological storytelling mood',
      negativePrompt:
        'no thick outlines, no flat graphic minimalism, no photorealism, no 3D render, no neon palette, no western comic shading, no empty sparse composition, no hard cast shadows, no text, no watermark',
      paletteLine:
        'Palette: warm cream paper #F5E7CE, vermillion #D8432F, gold ochre #E8A94F, deep teal #2C6E73, indigo night #1E2A52, peach skin #F2C4A0',
      bannedWords: ['thick outlines', 'photorealism', 'neon', '3D render', 'comic shading', 'hard shadows'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5E7CE',
        '--primary': '#1E2A52',
        '--secondary': '#D8432F',
        '--accent': '#E8A94F',
        '--accent-2': '#2C6E73',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：流云金线幻旅（xa-flowing-line-reverie）v1.0

## 一、风格宣言

- 第一眼感觉：朱红与靛蓝的云涌纹样卷着一叶小舟穿过巨鲤的脊背，金色鳞光在纸纹上流动——一页当代的东方奇谭长卷。
- 来源考证：Victo Ngai 倪傳婧（1988- ，广东出生、香港长大，RISD 毕业，现居洛杉矶，在世——姓名禁入提示词）。官网 https://victo-ngai.com/ （已验证），Instagram @victongai。《纽约客》《纽约时报》全页小说插画常客；2014 年入选 Forbes 30 Under 30（艺术与风格类），美国插画家协会两枚金奖；客户含 Apple、Johnnie Walker、汉莎航空、麦当劳；DreamWorks/NBC 动画美术合作。参证：https://societyillustrators.org/award-winners/victo-ngai/ 、https://en.wikipedia.org/wiki/Victo_Ngai 。
- 一句话 DNA：纤细云涌纹样线牵引的东方超现实尺度长卷。
- 温度与性格：暖｜瑰丽、流动、叙事诗性。
- 适用：海洋与气象的神话学解读、生态链叙事、东方科学史与中医药、文学与科学交叉专题、梦境与心理学；不适用：冷硬数据图表、极简图形语言、写实纪实题材。

## 二、复刻钥匙

1. 纤细流动的云涌纹样线牵引全画视线——线是导演。
2. 朱红/赭金/靛蓝的东方色域＋暖纸底，赭金做贯穿画面的光路。
3. 巨兽与小人的超现实尺度叙事，满而不塞、必留一口呼吸的负空间。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5E7CE | warm cream paper | 暖纸米底 |
| 主色 | #1E2A52 | indigo night | 靛夜蓝深部与线色 |
| 次色 | #D8432F | vermillion | 朱红主色系 |
| 强调一 | #E8A94F | gold ochre | 赭金光路与鳞光 |
| 强调二 | #2C6E73 | deep teal | 黛青水云 |

- 规律：暖纸底上朱红与黛青互为主客，赭金做贯穿画面的「光路」；蜜桃肤 #F2C4A0 给人物；一屏一个主色系统治，其余色降饱和陪衬；色彩边界常被纹样线缝合。

## 四、光线模型

- 模型：无西式光影模型；明暗由色彩密度与纹样疏密表达，赭金点缀充当「发光处」。
- 英文描述词：flat decorative shading, density-based tonal rhythm, gold accents as light。
- 调色名：oriental-density-gold。

## 五、质感与年代伪影

- 纸纹 1 档（fine paper tooth）、颗粒 1 档（soft tonal grain）、金饰微光 1 档（gold accent shimmer）、抖动/扫描线 0 档。
- 边缘品质：0.3-1px 纤细流动墨线，粗细随气韵呼吸。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：长卷式横幅或高竖幅，顺纹样流向取画幅。
- 铁律：长卷式 S 形视线动线，纹样流从一角卷向对角；主体人物小而精、藏在流线交汇处。
- 巨兽/巨浪与小人的超现实尺度对比；满而不塞、必留一口呼吸的负空间。

## 七、图形与材质语言

- 云、浪、烟、发全部程式化为回旋涌动的纹样带；形状偏长卷式伸展，巨兽躯体常兼任地形。
- 材质隐喻：矿物颜料、洒金纸、绢本设色的当代数字转译。

## 八、媒介宣称

- mediumClaim：fine ink linework with layered digital color washes, delicate paper grain and gold leaf accents。
- 表面处理：哑光纸面带赭金微光，禁塑料光泽与西式厚涂。

## 九、字体图文

- 标题：思源宋体 SemiBold（东方叙事衬线）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层做竖排或沿纹样流向排布，字色取靛夜蓝。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "intricate flowing-line editorial illustration, swirling cloud and wave pattern bands carrying a tiny boat and travelers through a dreamlike eastern landscape, a giant koi arching like living terrain, fine tapered ink linework over rich layered flat color, palette of vermillion #D8432F, gold ochre #E8A94F, deep teal #2C6E73, indigo night #1E2A52 on warm cream paper #F5E7CE, ukiyo-e influenced pattern rhythm with surreal scale shifts, ornate density balanced by calm negative space, soft paper grain, luminous gold accents, poetic mythological storytelling mood"
- 负面短语："no thick outlines, no flat graphic minimalism, no photorealism, no 3D render, no neon palette, no western comic shading, no empty sparse composition, no hard cast shadows, no text, no watermark"
- 色板行："Palette: warm cream paper #F5E7CE, vermillion #D8432F, gold ochre #E8A94F, deep teal #2C6E73, indigo night #1E2A52, peach skin #F2C4A0"
- 冲突禁词：thick outlines / photorealism / neon / 3D render / comic shading / hard shadows。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：云涌气韵派——sine.inOut 连绵不断，运动像云涌与水流。
- 入场：ent-draw-on 纹样线自一角生长描画、ent-mask-reveal 卷轴展开揭示；转场：trn-world-pan 长卷横移接续、trn-match-carry 纹样带牵引、trn-occlusion-wipe 云涌遮挡擦除。
- 运镜：cam-pan 沿 S 形视线动线缓移；氛围：amb-float-drift 云纹波纹永续漂移；编排：cho-drag-chain 纹样带拖尾牵引小舟人物。
- 禁忌：直角折线运动、硬切闪黑、机械匀速。

## 十二、禁止项与验收清单

- 禁止粗轮廓线；禁止色彩超过一个主色系+两个陪衬；禁止画面全满不留呼吸口；禁止把人物画大；禁止西式硬投影。
- [ ] 1. 墨线纤细流动、粗细随气韵变化，无粗轮廓。
- [ ] 2. 存在巨兽/巨浪与小人的尺度对比，人物小而精。
- [ ] 3. 云涌纹样带构成 S 形视线动线，可指出呼吸负空间。
- [ ] 4. 吸管抽查主色落在朱红/赭金/黛青/靛蓝东方色域，暖纸底在场。
- [ ] 5. 并排缩略图与已验收帧同属一卷「东方奇谭」。
`,
    builtIn: true,
  },
  {
    id: 'xa-painterly-flow-portrait',
    name: '流发柔彩人像',
    nameEn: 'Loish Painterly Flow Portrait',
    category: '当代艺术家',
    description:
      '一位少女的长发像水流一样卷成 S 形，珊瑚粉与湖青在柔光里融进呼吸感的皮肤——数字颜料画出的体温。柔彩厚涂+发丝流动动势+暗部偏紫不发黑，亲密、灵动而自信。',
    suitableFor: '心理与情绪科学、人体与美的感知、色彩科学、创作过程与大脑、面向青少年的科学人物志',
    palette: {
      bg: '#1F2333',
      primary: '#F4C4AE',
      secondary: '#3BABA4',
      accent: ['#E45B78', '#533A63'],
    },
    fonts: { display: '思源黑体 Medium（柔和人文无衬线）', body: '思源黑体 Light' },
    mood: ['亲密', '灵动', '少女气', '体温'],
    forbidden: [
      '禁止硬边矢量轮廓',
      '禁止赛璐璐两阶色影',
      '禁止头发画成整块死色（必须一缕缕流动）',
      '禁止过度写实的皮肤毛孔',
      '禁止背景喧宾夺主',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '呼吸柔彩派：sine.inOut 轻柔起伏，运动幅度小而连绵，像发丝在风里',
      entranceStyle: '柔焦显影（ent-blur-focus）人像从色雾中浮现 + 缓慢升起（ent-rise）随呼吸节奏入场',
      transitionStyle: '柔焦溶解（trn-defocus-dissolve）+ 色彩延续（trn-color-carry）以珊瑚/湖青色雾接续换幕',
      notes: '氛围以 amb-breathing 让发丝衣袂微浮保活、emp-moving-hold 人像微动防僵死；运镜以 cam-push-focus 缓推向眼神高光；一切运动顺发丝 S 形动势方向；禁高频抖动与硬切',
    },
    mediumClaim: 'soft digital impasto painting, blended brush strokes with smooth wet color transitions',
    texture: {
      heroTexture: '可见笔触的数字厚涂湿融过渡',
      secondary: ['柔和画布颗粒', '偶发粗笔触肌理'],
      grainLevel: 1,
      grainPromptWord: 'soft canvas grain',
      edgeQuality: '无硬轮廓，笔触软切边缘、时而故意留一条底色缝',
      agingLevel: 'none',
    },
    lighting: {
      model: '单一柔和主光+暖反光补光，发丝边缘一线冷色轮廓光（single soft key light, warm bounce fill, subtle cool rim light）',
      shadow: '柔融阴影偏紫不发黑，鼻尖与颧骨一点提亮',
      gradeName: 'soft-portrait-warm',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'painterly digital portrait of a young woman with flowing wind-swept hair, soft blended brushwork with visible painterly edges, warm peach skin #F4C4AE with coral blush #E45B78, hair streaked in lake teal #3BABA4 and dusk violet #533A63 against a deep indigo #1F2333 backdrop, cream rim highlights #FAEFE2, freckles and glossy eye catchlights, hair and fabric curling in one fluid S-shaped motion, single soft key light with warm bounce, dreamy confident mood, smooth wet color transitions with occasional rough brush texture, character-design clarity',
      negativePrompt:
        'no hard vector edges, no cel shading, no photorealism, no anime lineart, no muddy desaturated colors, no stiff symmetrical pose, no busy detailed background, no plastic 3D render skin, no text, no watermark',
      paletteLine:
        'Palette: deep indigo #1F2333, peach skin #F4C4AE, coral blush #E45B78, lake teal #3BABA4, dusk violet #533A63, cream highlight #FAEFE2',
      bannedWords: ['hard edges', 'cel shading', 'anime lineart', 'photorealism', 'muddy colors', 'plastic skin'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1F2333',
        '--primary': '#F4C4AE',
        '--secondary': '#3BABA4',
        '--accent': '#E45B78',
        '--accent-2': '#533A63',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：流发柔彩人像（xa-painterly-flow-portrait）v1.0

## 一、风格宣言

- 第一眼感觉：一位少女的长发像水流一样卷成 S 形，珊瑚粉与湖青在柔光里融进呼吸感的皮肤——数字颜料画出的体温。
- 来源考证：Loish / Lois van Baarle（1985- ，荷兰乌得勒支，在世——姓名禁入提示词）。官网 https://loish.net/ （已验证），ArtStation https://www.artstation.com/loish （已验证，本人博客宣布全量作品上传）。DeviantArt 时代起积累数百万粉丝，是「数字人像厚涂」在社交平台的第一代言人；画集三部曲《The Art of Loish》（2016，Kickstarter 两小时达标）、《The Sketchbook of Loish》（2018）、《The Style of Loish》（2020）由 3dtotal 出版；曾参与游戏《Horizon Zero Dawn》角色概念。参证：https://loish.net/about/ 。
- 一句话 DNA：S 形流动长发与柔彩厚涂的呼吸感人像。
- 温度与性格：暖｜亲密、灵动、自信的少女气。
- 适用：心理与情绪科学、人体与美的感知、色彩科学、创作过程与大脑、青少年科学人物志；不适用：冷硬机械题材、群像大场面、写实纪实肖像。

## 二、复刻钥匙

1. 发丝与衣袂的大 S 形流动动势——头发是全画的动力线。
2. 蜜桃肤＋珊瑚/湖青互补点缀、暗部偏紫不发黑的柔彩厚涂。
3. 人物面部精修 vs 背景松散的焦点层级。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1F2333 | deep indigo | 深靛底色场 |
| 主色 | #F4C4AE | peach skin | 蜜桃肤色核心 |
| 次色 | #3BABA4 | lake teal | 湖青发梢与衣饰 |
| 强调一 | #E45B78 | coral blush | 珊瑚粉腮红点缀 |
| 强调二 | #533A63 | dusk violet | 暮紫暗部 |

- 规律：暖肤色为核，珊瑚与湖青做互补对撞点缀（腮红 vs 发梢）；奶油高光 #FAEFE2 提亮；暗部偏紫不发黑；背景常是单色深底或大色雾，让人像浮出。

## 四、光线模型

- 模型：单一柔和主光+环境反光；皮肤高光柔融、鼻尖与颧骨一点提亮；发丝边缘一线冷色轮廓光。
- 英文描述词：single soft key light, warm bounce fill, subtle cool rim light on hair strands。
- 调色名：soft-portrait-warm。

## 五、质感与年代伪影

- 笔触肌理 2 档（visible painterly brushwork）、颗粒 1 档（soft canvas grain）、噪点/扫描线 0 档；数字厚涂的湿融过渡。
- 边缘品质：无硬轮廓，笔触软切边缘、时而故意留一条底色缝。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：竖幅或方幅人像优先，横幅时人物偏置留大色场。
- 铁律：半身或胸像特写；人物偏置于黄金分割点、视线方向留白。
- 头发流向制造全画动势；背景虚化或纯色色场。

## 七、图形与材质语言

- 头发成束大 S 曲线流动、发梢散开；圆润有机形体，拒绝直线。
- 雀斑与眼神高光是标志性细节；材质隐喻：湿融数字颜料、画布纹。

## 八、媒介宣称

- mediumClaim：soft digital impasto painting, blended brush strokes with smooth wet color transitions。
- 表面处理：柔哑光厚涂，禁塑料 3D 皮肤与硬边矢量。

## 九、字体图文

- 标题：思源黑体 Medium（柔和人文无衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排布在视线留白侧，字色取奶油高光。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "painterly digital portrait of a young woman with flowing wind-swept hair, soft blended brushwork with visible painterly edges, warm peach skin #F4C4AE with coral blush #E45B78, hair streaked in lake teal #3BABA4 and dusk violet #533A63 against a deep indigo #1F2333 backdrop, cream rim highlights #FAEFE2, freckles and glossy eye catchlights, hair and fabric curling in one fluid S-shaped motion, single soft key light with warm bounce, dreamy confident mood, smooth wet color transitions with occasional rough brush texture, character-design clarity"
- 负面短语："no hard vector edges, no cel shading, no photorealism, no anime lineart, no muddy desaturated colors, no stiff symmetrical pose, no busy detailed background, no plastic 3D render skin, no text, no watermark"
- 色板行："Palette: deep indigo #1F2333, peach skin #F4C4AE, coral blush #E45B78, lake teal #3BABA4, dusk violet #533A63, cream highlight #FAEFE2"
- 冲突禁词：hard edges / cel shading / anime lineart / photorealism / muddy colors / plastic skin。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：呼吸柔彩派——sine.inOut 轻柔起伏，运动幅度小而连绵。
- 入场：ent-blur-focus 人像从色雾中浮现、ent-rise 随呼吸节奏升起；转场：trn-defocus-dissolve 柔焦溶解、trn-color-carry 珊瑚/湖青色雾接续。
- 氛围：amb-breathing 发丝衣袂微浮、emp-moving-hold 人像微动防僵死；运镜：cam-push-focus 缓推向眼神高光。
- 禁忌：高频抖动、硬切、机械直线位移。

## 十二、禁止项与验收清单

- 禁止硬边矢量轮廓；禁止赛璐璐两阶色影；禁止头发画成整块死色；禁止过度写实的皮肤毛孔；禁止背景喧宾夺主。
- [ ] 1. 发丝呈一缕缕 S 形流动，可见笔触软边。
- [ ] 2. 暗部偏紫不发黑，吸管抽查阴影色相带紫。
- [ ] 3. 面部精修（雀斑/眼神高光在场），背景松散或纯色。
- [ ] 4. 无硬边矢量轮廓与赛璐璐色阶。
- [ ] 5. 并排缩略图与已验收帧同属一位「柔彩少女」的世界。
`,
    builtIn: true,
  },
  {
    id: 'xa-fisheye-ink-panorama',
    name: '鱼眼墨线万象',
    nameEn: 'Kim Jung Gi Fisheye Ink Panorama',
    category: '当代艺术家',
    description:
      '鱼眼镜头般的街景里，几百个人物、摩托与机械缠成一团墨线漩涡——每一根线都自信得不像话，纸上像刚结束一场表演。无草稿一次成形的钢笔墨线+鱼眼广角+密度编排，狂放而精准。',
    suitableFor: '复杂系统一镜全景（城市运转、工厂流水线、生态系统）、机械原理与解剖、人体运动科学、历史大场面重现、记忆与大脑',
    palette: {
      bg: '#F7F3EA',
      primary: '#1A1A1A',
      secondary: '#8C8C86',
      accent: ['#C0392B'],
    },
    fonts: { display: '思源黑体 Bold（速写手感标题）', body: '思源黑体 Regular' },
    mood: ['狂放', '精准', '肾上腺素', '现场感'],
    forbidden: [
      '禁止打草稿痕迹（自信一次成形是灵魂）',
      '禁止平视静态构图（必须广角/鱼眼动势）',
      '禁止大面积上色（墨线为主、灰阶点到即止）',
      '禁止空景（高密度群像与机械是身份）',
      '禁止怯懦的碎线抖线',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '现场速写派：power3.out 果断出手，起笔迅猛收笔利落，带运笔的加速度感',
      entranceStyle: '墨线描画（ent-draw-on）线条一次成形生长 + 拖笔入场（ent-smear-in）带运笔动势甩入',
      transitionStyle: '甩镜换幕（trn-whip-pan）跟随运笔方向 + 动作匹配（trn-match-action）人物动作中段接续下一幕',
      notes: '运镜以 cam-whip-pan 甩向焦点密度区、cam-crash-zoom 冲进人群漩涡；强调用 emp-hit-stop 定格高光瞬间；编排 cho-drag-chain 群像连锁牵引；节奏快而果断，禁柔雾慢溶',
    },
    mediumClaim: 'brush-pen ink drawing, cross-hatching and light marker greys on clean paper',
    texture: {
      heroTexture: '自信的软头笔墨线，线宽随运笔压力呼吸',
      secondary: ['焦点阴影的交叉排线', '两档马克灰速涂'],
      grainLevel: 0,
      grainPromptWord: 'clean paper, ink linework only',
      edgeQuality: '一次成形的果断墨线边缘，无草稿痕迹',
      agingLevel: 'none',
    },
    lighting: {
      model: '白纸即光——体积由墨线密度与排线表达（paper-white as light source, hatching-density shading）',
      shadow: '排线密度即阴影：焦点区最重、边缘渐疏直至留白',
      gradeName: 'ink-paper-white',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'virtuoso ink brush-pen drawing in freewheeling live-drawing reportage style, sweeping fisheye perspective over a dense crowded street scene, confident one-take linework without underdrawing, black ink #1A1A1A on warm paper white #F7F3EA with light marker greys #8C8C86 and #C4C1B8, wide-angle lens distortion bending buildings, motorbikes and crowds around the focal point, mechanical and anatomical detail drawn from memory, cross-hatching only in focal shadows, playful characters caught mid-action, epic panoramic composition flowing edge to edge, raw sketchbook energy with generous white paper breathing',
      negativePrompt:
        'no timid sketchy broken lines, no pencil underdrawing marks, no flat front-on perspective, no full color painting, no soft airbrush shading, no 3D render, no photorealism, no empty scene, no text, no watermark',
      paletteLine:
        'Palette: paper white #F7F3EA, ink black #1A1A1A, mid marker grey #8C8C86, light marker grey #C4C1B8, blue-ink dark grey #23262E, seal red #C0392B',
      bannedWords: ['timid lines', 'pencil underdrawing', 'full color', 'airbrush', 'photorealism', '3D render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F3EA',
        '--primary': '#1A1A1A',
        '--secondary': '#8C8C86',
        '--accent': '#C0392B',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：鱼眼墨线万象（xa-fisheye-ink-panorama）v1.0

## 一、风格宣言

- 第一眼感觉：鱼眼镜头般的街景里，几百个人物、摩托与机械缠成一团墨线漩涡——每一根线都自信得不像话，纸上像刚结束一场表演。
- 来源考证：金政基 Kim Jung Gi（1975-2022，韩国高阳，2022-10-03 于巴黎因心脏病逝世——已故，姓名可入提示词；维基百科与 LA Times 讣闻双重确认）。官网 https://www.kimjunggi.net/ （已验证，SuperAni 欧洲官方站）。以无草稿、凭记忆直接落笔的现场大画幅速写表演闻名全球——数米长的画卷从一角画到另一角、透视与解剖分毫不乱；《Sketch Collection》画集系列、漫画《Spy Games》《TLT》；与 SuperAni 工作室共同培养了一代亚洲插画人。参证：https://en.wikipedia.org/wiki/Kim_Jung_Gi 、https://www.latimes.com/entertainment-arts/story/2022-10-05/kim-jung-gi-death-heart-attack 。
- 一句话 DNA：无草稿自信墨线卷成的鱼眼广角人间万象。
- 温度与性格：中性｜狂放、精准、现场作画的肾上腺素。
- 适用：复杂系统一镜全景、机械原理与解剖、人体运动科学、历史大场面重现、记忆与大脑；不适用：极简留白美学、柔彩抒情、纯色块图形语言。

## 二、复刻钥匙

1. 无草稿自信墨线一次成形、线宽随运笔压力呼吸。
2. 鱼眼广角把街景与人群卷进弧线透视。
3. 密度编排——焦点最密、边缘留白渐疏。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F3EA | paper white | 纸白（即光源） |
| 主色 | #1A1A1A | ink black | 钢笔墨黑线条 |
| 次色 | #8C8C86 | mid marker grey | 马克中灰速涂 |
| 强调 | #C0392B | seal red | 一点签印朱红 |

- 规律：黑白灰阶为绝对主体，马克浅灰 #C4C1B8 与蓝墨深灰 #23262E 补两档；两档马克灰做体积速涂；彩色至多一枚小面积印章红；纸白必须大面积呼吸。

## 四、光线模型

- 模型：白纸即光；体积由墨线密度与排线表达——焦点区最重、边缘渐疏直至留白。
- 英文描述词：paper-white as light source, hatching-density shading, no rendered lighting。
- 调色名：ink-paper-white。

## 五、质感与年代伪影

- 墨线 3 档（confident brush-pen linework）、排线灰阶 2 档（cross-hatch density shading）、马克淡灰 1 档（light marker wash）、颗粒/抖动/扫描线 0 档。
- 边缘品质：一次成形的果断墨线边缘，无草稿痕迹。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：超宽全景或方幅漩涡式构图，画面从一角流向另一角。
- 铁律：鱼眼/超广角俯瞰，街道与人群沿弧线卷进画面；焦点在密度最高处。
- 视线沿透视线放射；边缘元素渐稀释成留白；巨大场面里藏幽默小剧场。

## 七、图形与材质语言

- 软头笔/钢笔一次成形，交叉排线只织在焦点阴影；机械、解剖、布褶结构精准却满是弧线动势。
- 人物永远处于动作中段；材质隐喻：速写本纸面与现场作画的墨迹。

## 八、媒介宣称

- mediumClaim：brush-pen ink drawing, cross-hatching and light marker greys on clean paper。
- 表面处理：净纸墨线，禁全彩上色与柔和喷枪阴影。

## 九、字体图文

- 标题：思源黑体 Bold（速写手感标题）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排布在留白疏区，可用签印朱红点关键字。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写；依库规提示词不进真实人名，人名已替换为属性词）：
  "virtuoso ink brush-pen drawing in freewheeling live-drawing reportage style, sweeping fisheye perspective over a dense crowded street scene, confident one-take linework without underdrawing, black ink #1A1A1A on warm paper white #F7F3EA with light marker greys #8C8C86 and #C4C1B8, wide-angle lens distortion bending buildings, motorbikes and crowds around the focal point, mechanical and anatomical detail drawn from memory, cross-hatching only in focal shadows, playful characters caught mid-action, epic panoramic composition flowing edge to edge, raw sketchbook energy with generous white paper breathing"
- 负面短语："no timid sketchy broken lines, no pencil underdrawing marks, no flat front-on perspective, no full color painting, no soft airbrush shading, no 3D render, no photorealism, no empty scene, no text, no watermark"
- 色板行："Palette: paper white #F7F3EA, ink black #1A1A1A, mid marker grey #8C8C86, light marker grey #C4C1B8, blue-ink dark grey #23262E, seal red #C0392B"
- 冲突禁词：timid lines / pencil underdrawing / full color / airbrush / photorealism / 3D render。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：现场速写派——power3.out 果断出手，起笔迅猛收笔利落。
- 入场：ent-draw-on 线条一次成形生长、ent-smear-in 带运笔动势甩入；转场：trn-whip-pan 跟随运笔方向甩镜、trn-match-action 人物动作中段接续。
- 运镜：cam-whip-pan 甩向焦点密度区、cam-crash-zoom 冲进人群漩涡；强调：emp-hit-stop 定格高光瞬间；编排：cho-drag-chain 群像连锁牵引。
- 禁忌：柔雾慢溶、匀速漂移、怯懦的小幅位移。

## 十二、禁止项与验收清单

- 禁止打草稿痕迹；禁止平视静态构图；禁止大面积上色；禁止空景；禁止怯懦的碎线抖线。
- [ ] 1. 墨线果断连贯，无铅笔底稿与碎线。
- [ ] 2. 透视为鱼眼/超广角，建筑与人群沿弧线弯曲。
- [ ] 3. 色彩仅黑白灰+至多一枚印章红，纸白大面积呼吸。
- [ ] 4. 焦点密度最高、边缘渐疏，密度梯度可指认。
- [ ] 5. 并排缩略图与已验收帧同属一场「现场作画」。
`,
    builtIn: true,
  },
  {
    id: 'xa-duotone-vista',
    name: '双色窗景流年',
    nameEn: 'Haugomat Duotone Vista',
    category: '当代艺术家',
    description:
      '橙与蓝双色的颗粒画面里，一个小小的人影站在窗前看极光——像人生某一页被轻轻定格。全画锁 2-4 色的冷暖对撞，铅噪颗粒承担一切明暗过渡，孔窗取景装置凝视流年。',
    suitableFor: '人生尺度的时间叙事（发育、衰老、代际）、天文观测史、记忆与感知、气候与季节变迁、孤独与联结的心理学',
    palette: {
      bg: '#F4E9D8',
      primary: '#1E3547',
      secondary: '#D94F2B',
      accent: ['#7FB8CC', '#E0A83C'],
    },
    fonts: { display: '思源黑体 Medium（中古图书排印感）', body: '思源宋体 Regular' },
    mood: ['静谧', '怅然', '电影凝视', '流年'],
    forbidden: [
      '禁止超过 4 色',
      '禁止取消颗粒（铅噪颗粒是这个风格的皮肤）',
      '禁止近景大脸（人物永远远小无面目）',
      '禁止描边',
      '禁止填满构图（负空间即叙事）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '静帧凝视派：power1.inOut 慢而克制，运动像翻过一页无字书，落定后长停',
      entranceStyle: '窗框开启（ent-mask-reveal）取景框式揭示 + 方向滑入（ent-slide-fade）剪影小人缓步入画',
      transitionStyle: '留白呼吸拍（trn-ma-beat）静帧间停顿 + 色对平移换幕（trn-color-carry），人生跳切用 trn-hard-cut 直切静帧',
      notes: '氛围以 amb-parallax-drift 让远景与颗粒天空微移；运镜以 cam-push-in 极缓推向窗框/取景装置；一屏一景一凝视，节奏克制到近乎静止；禁快速运动与弹跳',
    },
    mediumClaim: 'risograph-like duotone print, granular pencil-noise shading with matte paper finish',
    texture: {
      heroTexture: '全表面的重度铅噪颗粒',
      secondary: ['哑光纸纹', '可选的轻微套印错位'],
      grainLevel: 3,
      grainPromptWord: 'heavy pencil-noise grain',
      edgeQuality: '无描边平面剪影，一切过渡由颗粒密度完成',
      agingLevel: 'subtle（中古图书的纸感岁月）',
    },
    lighting: {
      model: '逆光剪影化处理，颗粒密度渐变的天空承担光的叙事（backlit flat silhouettes, grain-density sky gradients as light）',
      shadow: '室内外冷暖窗光对切，剪影即暗部',
      gradeName: 'duotone-backlit-grain',
    },
    eraArtifacts: ['中古图书印刷的纸感与可选套印错位'],
    promptKit: {
      styleSuffix:
        'limited-palette duotone illustration with heavy risograph-like grain, a quiet cinematic scene viewed through a window frame, palette locked to burnt orange #D94F2B, hazy sky blue #7FB8CC, deep night navy #1E3547 and cream paper #F4E9D8 with one mustard accent #E0A83C, flat silhouette shapes with granular pencil-noise shading instead of gradients, tiny lone figure gazing at a vast landscape, wide anamorphic stillness, warm-against-cool color blocking, no outlines, nostalgic mid-century book texture, contemplative frozen moment, elegant negative space, grainy sunset gradient sky',
      negativePrompt:
        'no more than four colors, no outlines, no photorealism, no smooth noise-free gradients, no detailed close-up faces, no saturated neon, no 3D render, no busy clutter, no text, no watermark',
      paletteLine:
        'Palette: cream paper #F4E9D8, burnt orange #D94F2B, hazy sky blue #7FB8CC, deep night navy #1E3547, mustard accent #E0A83C',
      bannedWords: ['smooth gradients', 'outlines', 'neon', 'photorealism', 'clutter', 'close-up faces'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4E9D8',
        '--primary': '#1E3547',
        '--secondary': '#D94F2B',
        '--accent': '#7FB8CC',
        '--accent-2': '#E0A83C',
      },
      grainOverlayOpacity: 0.2,
      halftone: false,
      vignette: 0.05,
    },
    design: `# DESIGN：双色窗景流年（xa-duotone-vista）v1.0

## 一、风格宣言

- 第一眼感觉：橙与蓝双色的颗粒画面里，一个小小的人影站在窗前看极光——像人生某一页被轻轻定格。
- 来源考证：Tom Haugomat（1985- ，巴黎，Gobelins 动画学院出身，在世——姓名禁入提示词）。Behance https://www.behance.net/tomhaugomat （已验证），Instagram @tomhaugomat（Behance 主页直链），经纪 Handsome Frank https://www.handsomefrank.com/illustrators/tom-haugomat 。代表作无字图像小说《À travers》（2018，Thierry Magnier 出版；英文版《Through》由 Nobrow 出版）——用 184 页「透过窗户/取景器/屏幕看世界」的双联页讲完一个人从出生到死亡的一生，被书评界称为「将载入插画史」；《泰晤士报》《纽约客》《世界报》供稿。参证：https://artazart.com/en/tom-augomat-a-travers-2/ 。
- 一句话 DNA：锁 2-4 色的铅噪颗粒静帧，透过孔窗凝视流年。
- 温度与性格：中性（冷暖对半）｜静谧、怅然、电影般的凝视。
- 适用：人生尺度的时间叙事、天文观测史、记忆与感知、气候与季节变迁、孤独与联结的心理学；不适用：高密度信息图、特写表情戏、欢闹节奏题材。

## 二、复刻钥匙

1. 全画锁 2-4 色的冷暖对撞——橙 vs 蓝是经典轴，换场景=整组色对平移。
2. 铅噪颗粒承担一切明暗过渡——颗粒是造型手段而非装饰。
3. 孔窗/取景框装置＋远小人物的凝视构图。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F4E9D8 | cream paper | 奶纸白底 |
| 主色 | #1E3547 | deep night navy | 深藏夜蓝（承担全部暗部） |
| 次色 | #D94F2B | burnt orange | 焦橙暖极 |
| 强调一 | #7FB8CC | hazy sky blue | 雾空蓝冷极 |
| 强调二 | #E0A83C | mustard | 芥末点缀 |

- 规律：一屏锁 2-4 色，必有一对冷暖对撞（橙 vs 蓝为经典轴）；深夜蓝承担全部暗部；换场景=整组色对平移；所有过渡由颗粒完成而非渐变。

## 四、光线模型

- 模型：逆光与剪影化处理；渐变天空承担光的叙事（颗粒密度渐变即明暗）；室内外的冷暖窗光对切。
- 英文描述词：backlit flat silhouettes, grain-density sky gradients as light, warm-cool window light split。
- 调色名：duotone-backlit-grain。

## 五、质感与年代伪影

- 铅噪颗粒 3 档（heavy pencil-noise grain on every surface）、纸纹 2 档（matte paper tooth）、套印错位 0-1 档（optional subtle misregistration）、扫描线 0 档。
- 边缘品质：无描边平面剪影，一切过渡由颗粒密度完成。
- 年代伪影：中古图书印刷的纸感与可选套印错位。

## 六、画幅与构图律

- 画幅：宽银幕静帧感（anamorphic stillness），或对页式双联构图。
- 铁律：孔窗/门框/屏幕做取景装置；人物远小、常居画面下缘或一侧。
- 水平线低、天空大；静帧感强烈，像电影暂停的一格；负空间即叙事。

## 七、图形与材质语言

- 无描边平面剪影；人物是无面部细节的简化色块小人；建筑、山脉、云层皆几何化。
- 「取景框」（窗、门、舷窗、望远镜圆框）是画面里最重要的形状装置；材质隐喻：孔版印刷图书纸面。

## 八、媒介宣称

- mediumClaim：risograph-like duotone print, granular pencil-noise shading with matte paper finish。
- 表面处理：哑光纸面，禁平滑无噪渐变与光泽。

## 九、字体图文

- 标题：思源黑体 Medium（中古图书排印感）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层做图书页码式的小字排布，避让取景框。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "limited-palette duotone illustration with heavy risograph-like grain, a quiet cinematic scene viewed through a window frame, palette locked to burnt orange #D94F2B, hazy sky blue #7FB8CC, deep night navy #1E3547 and cream paper #F4E9D8 with one mustard accent #E0A83C, flat silhouette shapes with granular pencil-noise shading instead of gradients, tiny lone figure gazing at a vast landscape, wide anamorphic stillness, warm-against-cool color blocking, no outlines, nostalgic mid-century book texture, contemplative frozen moment, elegant negative space, grainy sunset gradient sky"
- 负面短语："no more than four colors, no outlines, no photorealism, no smooth noise-free gradients, no detailed close-up faces, no saturated neon, no 3D render, no busy clutter, no text, no watermark"
- 色板行："Palette: cream paper #F4E9D8, burnt orange #D94F2B, hazy sky blue #7FB8CC, deep night navy #1E3547, mustard accent #E0A83C"
- 冲突禁词：gradients / outlines / neon / photorealism / clutter / close-up faces。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：静帧凝视派——power1.inOut 慢而克制，落定后长停。
- 入场：ent-mask-reveal 窗框取景式揭示、ent-slide-fade 剪影小人缓步入画；转场：trn-ma-beat 静帧间呼吸停顿、trn-color-carry 色对平移换幕、trn-hard-cut 人生跳切直切。
- 氛围：amb-parallax-drift 远景与颗粒天空微移；运镜：cam-push-in 极缓推向窗框。
- 禁忌：快速运动、弹跳过冲、密集粒子特效。

## 十二、禁止项与验收清单

- 禁止超过 4 色；禁止取消颗粒；禁止近景大脸；禁止描边；禁止填满构图。
- [ ] 1. 全画颜色计数不超过 4 色+纸白，冷暖对撞成立。
- [ ] 2. 放大 200% 全表面可见铅噪颗粒，无平滑渐变。
- [ ] 3. 存在取景框装置（窗/门/舷窗/圆框），人物远小无面目。
- [ ] 4. 负空间充足，静帧感像电影暂停的一格。
- [ ] 5. 并排缩略图与已验收帧同属一本「无字图像小说」。
`,
    builtIn: true,
  },
  {
    id: 'xa-grain-noir',
    name: '夜幕噪点剧光',
    nameEn: 'Strautniekas Grain Noir',
    category: '当代艺术家',
    description:
      '一束暖光从门缝切进深蓝的房间，噪点像尘埃一样悬浮在光里，一个人影背对着你——悬疑片开场的第 3 秒。噪点密度渐变代替平滑渐变完成一切造型，一束戏剧光切开大面积暗场。',
    suitableFor: '悬疑式科学史（发现的前夜）、睡眠与昼夜节律、能源与城市夜晚、犯罪心理与法证科学、旧技术的复兴叙事',
    palette: {
      bg: '#1C2126',
      primary: '#D9A054',
      secondary: '#3E5C5E',
      accent: ['#A6402E', '#5E7A99'],
    },
    fonts: { display: '思源宋体 SemiBold（悬疑编辑部衬线）', body: '思源黑体 Light' },
    mood: ['悬疑', '克制', '夜质感', '孤独'],
    forbidden: [
      '禁止平涂无噪点（颗粒渐变即造型手段）',
      '禁止多光源（一束主光的戏剧性）',
      '禁止高饱和撞色',
      '禁止暗部填死黑（必须有蓝紫呼吸）',
      '禁止密集道具堆砌',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '悬疑控制派：power2.inOut 缓入缓出，运动少而准，每次移动都像一次试探',
      entranceStyle: '噪点显影（ent-blur-focus）形体从暗场颗粒中浮现 + 光锥切入（ent-mask-reveal）随光束遮罩揭示',
      transitionStyle: '落黑换幕（trn-dip-black）悬疑呼吸 + 柔焦溶解（trn-defocus-dissolve），强调转折用 dat-spotlight-dim 聚光调暗四周',
      notes: '运镜以 cam-push-in 缓推向光锥中的主体；氛围以 amb-glow-pulse 让灯下赭金微光呼吸；长影方向恒定、一束主光不许增灯；节奏克制、每个动作之间留悬念停顿',
    },
    mediumClaim: 'grain-gradient editorial illustration, fine stippled noise with matte textured finish',
    texture: {
      heroTexture: '噪点渐变作为造型工具（stippled noise gradients as modeling tool）',
      secondary: ['柔和大气雾', '哑光编辑部纸面'],
      grainLevel: 3,
      grainPromptWord: 'fine noise-grain gradients',
      edgeQuality: '无硬轮廓，形体从噪点中显影、边缘柔中带准',
      agingLevel: 'none',
    },
    lighting: {
      model: '一束定向硬光切开暗场（single directional light shaft, film-noir spotlighting），光锥内外是两个世界',
      shadow: '故意拉长的长影，暗部以蓝紫微光保持透气',
      gradeName: 'noir-shaft-tinted-dark',
    },
    eraArtifacts: ['复古未来主义道具：老式台灯、拨盘电话、CRT 屏幕'],
    promptKit: {
      styleSuffix:
        'moody conceptual editorial illustration with fine noise-grain gradients, a film-noir light shaft cutting through darkness onto a lone figure, muted palette of slate teal #3E5C5E, dusty blue #5E7A99, lamp ochre #D9A054, mist grey #B8BCB8 and near-black #1C2126 with one brick-red accent #A6402E, soft tonal transitions built from stippled grain instead of smooth gradients, long stretched shadows, minimal staged scene with retro-futurist props, quiet cinematic suspense, matte textured surfaces, restrained composition with large dark negative space, luminous tinted shadows',
      negativePrompt:
        'no clean vector flatness, no hard outlines, no bright daylight, no saturated rainbow palette, no photorealism, no smooth plastic gradients, no cluttered composition, no pure dead black shadows, no text, no watermark',
      paletteLine:
        'Palette: near-black night #1C2126, slate teal #3E5C5E, dusty blue #5E7A99, lamp ochre #D9A054, mist grey #B8BCB8, brick red #A6402E',
      bannedWords: ['flat vector', 'hard outlines', 'daylight', 'rainbow', 'photorealism', 'dead black'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1C2126',
        '--primary': '#D9A054',
        '--secondary': '#3E5C5E',
        '--accent': '#A6402E',
        '--accent-2': '#5E7A99',
      },
      grainOverlayOpacity: 0.2,
      halftone: false,
      vignette: 0.25,
    },
    design: `# DESIGN：夜幕噪点剧光（xa-grain-noir）v1.0

## 一、风格宣言

- 第一眼感觉：一束暖光从门缝切进深蓝的房间，噪点像尘埃一样悬浮在光里，一个人影背对着你——悬疑片开场的第 3 秒。
- 来源考证：Karolis Strautniekas（立陶宛维尔纽斯，2012 年起自由职业，在世——姓名禁入提示词）。官网 https://strautniekas.com/ （已验证），Behance https://www.behance.net/strautniekas （已验证），全球经纪 Folio https://folioart.co.uk/illustrator/karolis-strautniekas/ 。《纽约时报》《纽约客》《连线》《滚石》编辑部插画；Criterion 电影封面、企鹅兰登书封、Amnesty International 海报；自述为「Film Noir 时代与复古未来主义的爱好者——哑色板、柔和层次、长影子，安静的电影叙事」。参证：https://strautniekas.com/about 。
- 一句话 DNA：噪点渐变造型＋一束戏剧光切开的夜场悬疑插画。
- 温度与性格：冷｜悬疑、克制、夜的质感。
- 适用：悬疑式科学史、睡眠与昼夜节律、能源与城市夜晚、犯罪心理与法证科学、旧技术复兴叙事；不适用：明快日光题材、高饱和儿童向、密集信息图表。

## 二、复刻钥匙

1. 噪点密度渐变代替平滑渐变完成一切造型——颗粒做形。
2. 一束戏剧光切开大面积暗场，光锥内外两个世界——光做戏。
3. 哑色低饱和＋光内赭金＋唯一砖红点缀。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1C2126 | near-black night | 近黑夜底（留蓝紫呼吸） |
| 主色 | #D9A054 | lamp ochre | 灯下赭金（只存在于光锥内） |
| 次色 | #3E5C5E | slate teal | 板岩青中间调 |
| 强调一 | #A6402E | brick red | 砖红唯一警示点缀 |
| 强调二 | #5E7A99 | dusty blue | 尘蓝暗部呼吸 |

- 规律：哑色低饱和统治全画，雾灰 #B8BCB8 做过渡；大面积暗部压向近黑但保留蓝紫呼吸；赭金只存在于光锥之内；砖红做唯一的小面积警示。

## 四、光线模型

- 模型：一束定向硬光（门缝光、路灯、台灯）切开暗场，光锥内外是两个世界；长影被故意拉长。
- 英文描述词：single directional light shaft, film-noir spotlighting, long stretched shadows, tinted luminous darkness。
- 调色名：noir-shaft-tinted-dark。

## 五、质感与年代伪影

- 噪点渐变 3 档（stippled noise gradients as modeling tool）、雾 1 档（soft atmospheric haze）、纸纹 1 档（matte editorial finish）、扫描线 0 档。
- 边缘品质：无硬轮廓，形体从噪点渐变中「显影」出来、边缘柔中带准。
- 年代伪影：复古未来主义道具——老式台灯、拨盘电话、CRT 屏幕。

## 六、画幅与构图律

- 画幅：竖幅海报或宽幅剧照均可，暗场占画面 60% 以上。
- 铁律：大面积暗场+小面积亮区的极端明暗比；人物孤立于光锥中或光锥边缘。
- 垂直/对角光轴引导视线；道具极简、每件道具都有概念职责；留大片深色负空间。

## 七、图形与材质语言

- 无硬轮廓；道具几何化极简；人物姿态克制、多背影与侧影。
- 材质隐喻：哑光编辑部纸面、尘埃悬浮的空气感。

## 八、媒介宣称

- mediumClaim：grain-gradient editorial illustration, fine stippled noise with matte textured finish。
- 表面处理：哑光纸面，禁塑料光滑渐变与写实摄影质感。

## 九、字体图文

- 标题：思源宋体 SemiBold（悬疑编辑部衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排布在暗场负空间，字色取雾灰或赭金。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "moody conceptual editorial illustration with fine noise-grain gradients, a film-noir light shaft cutting through darkness onto a lone figure, muted palette of slate teal #3E5C5E, dusty blue #5E7A99, lamp ochre #D9A054, mist grey #B8BCB8 and near-black #1C2126 with one brick-red accent #A6402E, soft tonal transitions built from stippled grain instead of smooth gradients, long stretched shadows, minimal staged scene with retro-futurist props, quiet cinematic suspense, matte textured surfaces, restrained composition with large dark negative space, luminous tinted shadows"
- 负面短语："no clean vector flatness, no hard outlines, no bright daylight, no saturated rainbow palette, no photorealism, no smooth plastic gradients, no cluttered composition, no pure dead black shadows, no text, no watermark"
- 色板行："Palette: near-black night #1C2126, slate teal #3E5C5E, dusty blue #5E7A99, lamp ochre #D9A054, mist grey #B8BCB8, brick red #A6402E"
- 冲突禁词：flat vector / hard outlines / daylight / rainbow / photorealism / dead black。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：悬疑控制派——power2.inOut 缓入缓出，运动少而准。
- 入场：ent-blur-focus 形体从暗场颗粒中显影、ent-mask-reveal 随光束遮罩揭示；转场：trn-dip-black 落黑悬疑呼吸、trn-defocus-dissolve 柔焦溶解。
- 强调：dat-spotlight-dim 聚光调暗四周做转折；氛围：amb-glow-pulse 灯下赭金微光呼吸；运镜：cam-push-in 缓推向光锥主体。
- 禁忌：多光源乱闪、快速甩镜、欢快弹跳。

## 十二、禁止项与验收清单

- 禁止平涂无噪点；禁止多光源；禁止高饱和撞色；禁止暗部填死黑；禁止密集道具堆砌。
- [ ] 1. 全画只有一束主光，光锥内外明暗比极端。
- [ ] 2. 放大 200% 可见噪点渐变造型，无平滑渐变。
- [ ] 3. 暗部吸管抽查带蓝紫呼吸，无死黑。
- [ ] 4. 道具极简且各有概念职责，大片深色负空间在场。
- [ ] 5. 并排缩略图与已验收帧同属一部「悬疑夜场」。
`,
    builtIn: true,
  },
]
