import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 M：唱片封面与音乐亚文化平面 10 式（mus- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集M-唱片亚文化.md
// promptKit.styleSuffix 逐字取自报告（named reference 只点已故者：Reid Miles、Jamie Reid、
// Neville Garrick、Rogério Duarte、Chi Modu；在世设计师与厂牌/乐队名已按纪律排除），为锁定区禁止同义改写；
// design 为 12 章 DESIGN.md：来源考证与参考链接进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格写入代理填充；聚合入口在 lib/library/style-seeds.ts。

export const MUSIC_SUBCULTURE_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'mus-bluenote-overprint',
    name: '蓝色音符双色爵士',
    nameEn: 'Blue Note Duotone Jazz Cover',
    category: '唱片亚文化',
    description:
      '一张黑白乐手照被大胆剪去一半、罩上钴蓝，粗黑字块像鼓点一样敲下来——酷、精确、在摇摆。职业胶印的双色系统：一到两个专色+暖白纸底+非对称网格，限制被做成了风格本身。',
    suitableFor: '爵士乐与音乐史、城市文化科普、印刷技术史、「限制催生创新」的方法论、人物志与观点盘点',
    palette: {
      bg: '#F4EFE6',
      primary: '#1B1B1B',
      secondary: '#1E5AA8',
      accent: ['#D93A2B', '#E8A33C'],
    },
    fonts: { display: '思源黑体 Heavy（Bodoni/News Gothic 式粗字块，可超大可旋转）', body: '思源黑体 Regular' },
    mood: ['克制', '自信', '切分节奏', '都市深夜'],
    forbidden: [
      '禁止四色全彩照片（双色罩染是身份证）',
      '禁止超过两个专色',
      '禁止对称居中排版（切分节奏感消失）',
      '禁止华丽花体字与装饰边框',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '鼓点切分派：power2.out 干脆落位，字块入场如军鼓点击，节拍间留呼吸',
      entranceStyle: '字块节奏级联（ent-text-cascade）逐块敲入 + 遮罩揭示（ent-mask-reveal）照片剪裁式亮相',
      transitionStyle: '硬切换幕（trn-hard-cut）如鼓点切分 + 图形匹配（trn-graphic-match）用色块承接',
      notes: '字块群走 cho-stagger-list 错峰堆叠；强调用 emp-accent-pulse 专色一闪；相机克制，仅 cam-push-in 缓推照片剪裁边；一切运动横平竖直带切分感',
    },
    mediumClaim: 'vintage duotone offset print, halftone screened photography on matte paper stock',
    texture: {
      heroTexture: '黑白照片半调网点罩染单一专色的胶印版面',
      secondary: ['暖白封面纸纹', '轻微套印错位的油墨边'],
      grainLevel: 2,
      grainPromptWord: 'halftone photo grain',
      edgeQuality: '照片剪裁直切边与字块硬边界，图形边缘锐利',
      agingLevel: 'light（1950s 胶印纸面微旧，不做破损）',
    },
    lighting: {
      model: '版面无光照模型——画面光感全部来自黑白照片自带的爵士俱乐部侧光（photo carries all light, flat graphic layout）',
      shadow: '版面零投影；照片内部保留原生高反差侧光阴影',
      gradeName: 'bluenote-duotone-flat',
    },
    eraArtifacts: ['半调网点', '轻微套印错位', '1950s 专色胶印油墨'],
    promptKit: {
      styleSuffix:
        '1950s modernist jazz album cover design in the style of Reid Miles, dramatic cropped black-and-white musician photograph tinted in a single cobalt blue ink, bold condensed sans-serif typography stacked in tight rhythmic blocks, one or two spot colors overprinted on warm off-white cover stock, generous asymmetric white space, thin rules and small catalog numbers as graphic beats, Swiss-influenced grid broken with playful type experiments, halftone photo grain and slight ink misregistration, cool confident bebop energy, flat graphic composition, vintage duotone offset print texture',
      negativePrompt:
        'no full-color photography, no gradients, no glossy modern finish, no centered symmetrical layout, no ornate script fonts, no illustration, no neon colors, no heavy grunge damage, no cluttered background, no watermark',
      paletteLine:
        'Palette: warm off-white #F4EFE6, ink black #1B1B1B, cobalt blue #1E5AA8, signal red #D93A2B, teal #3BA8A0, mustard orange #E8A33C',
      bannedWords: ['full-color photography', 'gradients', 'centered symmetry', 'script fonts', 'neon', 'glossy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4EFE6',
        '--primary': '#1B1B1B',
        '--secondary': '#1E5AA8',
        '--accent': '#D93A2B',
        '--accent-2': '#E8A33C',
      },
      grainOverlayOpacity: 0.12,
      halftone: true,
      vignette: 0,
    },
    design: `# DESIGN：蓝色音符双色爵士（mus-bluenote-overprint）v1.0

## 一、风格宣言

- 第一眼感觉：一张黑白乐手照被剪去一半、罩上钴蓝，旁边粗黑字块像鼓点一样敲下来——酷、精确、在摇摆。
- 来源考证：Reid Miles（1927-1993）1956-1967 年任 Blue Note Records 艺术总监，十一年设计约 350-500 张 LP 封面：以 Francis Wolff（1971 卒）的录音现场黑白摄影为素材，大胆剪裁、单色罩染，配粗壮无衬线字块与瑞士/包豪斯式非对称网格；每张封面预算 50 美元、只印一到两个专色——限制被他做成了风格本身。代表作《The Sidewinder》（1964）、《Blue Train》（1957）、《Una Mas》（1963）。参考链接：https://en.wikipedia.org/wiki/Reid_Miles 、https://en.wikipedia.org/wiki/Album_covers_of_Blue_Note_Records 。
- 一句话 DNA：双色罩染的爵士切分——照片被剪裁成图形，字块敲成鼓点。
- 温度与性格：中性偏冷｜克制、自信、都市 bebop 的深夜潇洒。
- 适用：爵士乐与音乐史、城市文化、印刷技术史、「限制催生创新」方法论、人物志盘点；不适用：柔和治愈与田园题材。

## 二、复刻钥匙

1. 黑白乐手照大胆剪裁+单专色罩染——双色即身份证。
2. 粗字块当节奏乐器、非对称堆叠，字即图。
3. 一到两个专色+暖白纸底+目录编号细线做角落配重。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F4EFE6 | warm off-white | 暖白封面纸底 |
| 主色 | #1B1B1B | ink black | 油墨黑字块与照片 |
| 次色 | #1E5AA8 | cobalt blue | 钴蓝罩染 |
| 强调一 | #D93A2B | signal red | 信号红专色 |
| 强调二 | #E8A33C | mustard orange | 芥末橙专色 |

- 规律：一版只允许一到两个专色+黑；黑白照片可整体罩染成任一专色（钴蓝/蓝绿 #3BA8A0/芥末橙）；暖白纸底常空出 1/3 以上。

## 四、光线模型

- 模型：版面本身无光照模型——画面光感全部来自黑白照片自带的爵士俱乐部侧光。
- 英文描述词：photo carries all light, flat graphic layout, no scene lighting。
- 调色名：bluenote-duotone-flat。

## 五、质感与年代伪影

- 半调网点 2 档（halftone photo grain）；套印错位 1 档（slight ink misregistration）；纸纹 1 档（warm cover stock）。
- 边缘品质：照片剪裁直切边与字块硬边界；做旧等级：轻——1950s 胶印微旧不做破损。
- 年代伪影：半调网点、轻微套印错位、专色油墨。

## 六、画幅与构图律

- 画幅：12 英寸方形封面思维，动画可切 1:1 或在 16:9 内置方形安全区。
- 铁律：非对称网格——照片占上半或侧半、字块紧密堆叠在余下角落；大面积单侧留白。
- 目录号、厂标、细黑分隔线做角落配重；偶尔全版字无照片；禁对称居中。

## 七、图形与材质语言

- 无插画线条——形状由照片剪裁边与字块边界构成；细黑分隔线与目录编号是节拍器。
- 字体粗壮、常超大、旋转、重复，字即图；材质隐喻：胶印油墨、哑光封面纸。

## 八、媒介宣称

- mediumClaim：vintage duotone offset print, halftone screened photography on matte paper stock。
- 表面处理：matte，禁光泽现代印刷感。

## 九、字体图文

- 标题：思源黑体 Heavy（Bodoni 到 News Gothic 的粗字块感，可超大可旋转可重复）；正文：思源黑体 Regular。
- 图内文字政策：排印是主角之一，图像生成允许出现字块图形（negativePrompt 故意未写 no text）；中文字幕由渲染层按非对称网格堆叠。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1950s modernist jazz album cover design in the style of Reid Miles, dramatic cropped black-and-white musician photograph tinted in a single cobalt blue ink, bold condensed sans-serif typography stacked in tight rhythmic blocks, one or two spot colors overprinted on warm off-white cover stock, generous asymmetric white space, thin rules and small catalog numbers as graphic beats, Swiss-influenced grid broken with playful type experiments, halftone photo grain and slight ink misregistration, cool confident bebop energy, flat graphic composition, vintage duotone offset print texture"
- 负面短语："no full-color photography, no gradients, no glossy modern finish, no centered symmetrical layout, no ornate script fonts, no illustration, no neon colors, no heavy grunge damage, no cluttered background, no watermark"
- 色板行："Palette: warm off-white #F4EFE6, ink black #1B1B1B, cobalt blue #1E5AA8, signal red #D93A2B, teal #3BA8A0, mustard orange #E8A33C"
- 冲突禁词：full-color photography / gradients / centered symmetry / script fonts / neon / glossy。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：鼓点切分派——power2.out 干脆落位，字块入场如军鼓点击。
- 入场：ent-text-cascade 字块逐块敲入、ent-mask-reveal 照片剪裁式亮相；转场：trn-hard-cut 鼓点硬切、trn-graphic-match 色块承接。
- 强调：emp-accent-pulse 专色一闪；群组：cho-stagger-list 错峰堆叠；相机克制仅 cam-push-in 缓推。
- 禁忌：对称居中运动、弹性过冲、华丽转场、斜向漂移。

## 十二、禁止项与验收清单

- 禁止四色全彩照片；禁止超过两个专色；禁止对称居中排版；禁止华丽花体字与装饰边框。
- [ ] 1. 照片为黑白或单专色罩染，无全彩。
- [ ] 2. 吸管抽查专色数 ≤2（黑与纸白除外）。
- [ ] 3. 版面非对称，单侧留白 ≥1/3。
- [ ] 4. 字块粗壮堆叠、有切分节奏感。
- [ ] 5. 半调网点与套印错位可见但不脏。
`,
    builtIn: true,
  },
  {
    id: 'mus-pulsar-minimal',
    name: '脉冲星后朋克极简',
    nameEn: 'Post-Punk Pulsar Minimalism',
    category: '唱片亚文化',
    description:
      '巨大的黑色虚空正中漂着一小叠白色山脊线——像一件被供奉的科学圣物，一个字都不肯多说。图表被去功能化成图腾：无轴无标注，90% 画面是虚空，色码条是唯一饱和事件。',
    suitableFor: '天文学与脉冲星、数据可视化史、信号与噪声、信息论、「一张图表如何变成文化图腾」的科学传播学',
    palette: {
      bg: '#0B0B0D',
      primary: '#EDEDE8',
      secondary: '#8A939B',
      accent: ['#C8102E', '#F6BE00'],
    },
    fonts: { display: '思源黑体 Light（小号大写、字距拉宽）', body: '思源黑体 Light' },
    mood: ['智性', '禁欲', '圣像感', '工业忧郁'],
    forbidden: [
      '禁止给图表加坐标轴/标注/图例（去功能化是要义）',
      '禁止大字标题（信息必须降级）',
      '禁止多于一处饱和色',
      '禁止把虚空底填满',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '禁欲仪式派：power1.inOut 极缓极稳，一次只动一件事，静止本身是主角',
      entranceStyle: '描画显影（ent-draw-on）白线逐条画出 + 模糊聚焦（ent-blur-focus）圣像浮现',
      transitionStyle: '落黑转场（trn-dip-black）沉入虚空 + 间拍呼吸（trn-ma-beat）留足静场',
      notes: '线条群用 dat-line-draw 依序描画山脊线；氛围仅 amb-breathing 极微呼吸；强调用 emp-moving-hold 长凝滞；禁一切弹跳与快切',
    },
    mediumClaim: 'flat precise print on matte textured card stock, hairline scientific linework',
    texture: {
      heroTexture: '纹理卡纸上的发丝细白线印刷，精确是本体',
      secondary: ['哑光卡纸微纹', '极轻纸面颗粒'],
      grainLevel: 1,
      grainPromptWord: 'subtle paper grain',
      edgeQuality: '发丝细规则线与锯齿波形线，边缘精确锐利',
      agingLevel: 'none（精确与洁净即身份）',
    },
    lighting: {
      model: '无光照模型——平面图形浮在虚空上，至多纸面微弱哑光（flat diagram on void, subtle paper sheen）',
      shadow: '零投影',
      gradeName: 'pulsar-void-mono',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'post-punk minimalist record sleeve aesthetic, a single scientific diagram enshrined as a sacred icon, white pulsar ridgeline chart of stacked jagged waveforms centered on a vast matte black void, no title text, austere typographic restraint with letterspaced small caps tucked in a corner, muted graphite and silver-grey accents, one small row of coded color blocks as the only saturated event, textured card stock print finish, cold cerebral elegance, museum-like negative space, precise hairline linework, understated northern industrial melancholy, flat graphic reproduction with subtle paper grain',
      negativePrompt:
        'no decorative flourishes, no large title typography, no busy background, no photographic realism, no gradients, no grunge distress, no neon glow, no illustration, no clutter, no watermark',
      paletteLine:
        'Palette: matte black #0B0B0D, pulsar white #EDEDE8, silver grey #8A939B, prussian blue #22406E, code red #C8102E, code yellow #F6BE00',
      bannedWords: ['decorative flourishes', 'large title', 'gradients', 'neon glow', 'clutter', 'photorealism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0B0B0D',
        '--primary': '#EDEDE8',
        '--secondary': '#8A939B',
        '--accent': '#C8102E',
        '--accent-2': '#F6BE00',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：脉冲星后朋克极简（mus-pulsar-minimal）v1.0

## 一、风格宣言

- 第一眼感觉：巨大的黑色虚空正中漂着一小叠白色山脊线——像一件被供奉的科学圣物，一个字都不肯多说。
- 来源考证：Factory Records（曼彻斯特，1978-1992）的封面语法。锚点一：Joy Division《Unknown Pleasures》（1979）——乐手在《剑桥天文学百科》第 111 页找到脉冲星 CP 1919 的叠置脉冲图（Harold Craft 1970 年博士论文数据），封面将黑底白线反相、置于大黑框正中，无乐队名无标题；锚点二：New Order《Power, Corruption & Lies》（1983）——静物油画配自创「色码字母表」色块条。参考链接：https://www.scientificamerican.com/article/the-pulsar-chart-that-became-a-pop-icon-turns-50-joy-division-rsquo-s-unknown-pleasures/ 、https://en.wikipedia.org/wiki/Unknown_Pleasures 。
- 一句话 DNA：把一张科学图表去功能化，供奉成黑色虚空里的圣像。
- 温度与性格：冷｜智性、禁欲、北方工业城市的克制忧郁。
- 适用：天文学、数据可视化史、信号与噪声、信息论、科学传播学；不适用：热闹欢庆与高信息密度题材。

## 二、复刻钥匙

1. 一件科学图形居中作圣像、四边等宽虚空包围。
2. 信息极简到无标题、小字退到角落或消失。
3. 色码条是唯一饱和事件，面积不超过 5%。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0B0B0D | matte black | 墨黑虚空场 |
| 主色 | #EDEDE8 | pulsar white | 反相白线图形 |
| 次色 | #8A939B | silver grey | 银灰辅助场 |
| 强调一 | #C8102E | code red | 色码条红 |
| 强调二 | #F6BE00 | code yellow | 色码条黄 |

- 规律：90% 画面是单一虚空底色（黑/银灰/深普鲁士蓝 #22406E 任选其一）；图形只用反相白线；色码条（红黄等小色块序列）是全画唯一饱和事件、面积不超过 5%。

## 四、光线模型

- 模型：无光照模型——平面图形浮在虚空上，至多纸面微弱哑光。
- 英文描述词：flat diagram on void, subtle paper sheen, no cast shadows。
- 调色名：pulsar-void-mono。

## 五、质感与年代伪影

- 纹理卡纸 1 档（textured card stock）；颗粒 0-1 档；其余 0 档——精确是本体。
- 边缘品质：发丝细规则线与锯齿波形线，边缘精确锐利；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：方形画幅思维；动画在 16:9 内置方形安全区。
- 铁律：居中圣像式——一件科学图形置于画面正中，四边等宽虚空包围。
- 信息全部降级（无标题，或一行小字沿边缘）；偶用色码条沿一条边排布；虚空不许被填满。

## 七、图形与材质语言

- 科学图表线条——等距叠置的锯齿波形线、发丝细规则线；零装饰零插画。
- 文字若出现则是字距拉宽的小号大写无衬线，退到角落或背面；材质隐喻：哑光纹理卡纸。

## 八、媒介宣称

- mediumClaim：flat precise print on matte textured card stock, hairline scientific linework。
- 表面处理：matte，禁一切光泽、辉光与渐变。

## 九、字体图文

- 标题：思源黑体 Light 小号大写、字距拉宽；正文：思源黑体 Light。
- 图内文字政策：图像生成默认无标题文字（no title text 已入 styleSuffix）；字幕由渲染层以小号大写沿边缘排布，永不抢图形的戏。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "post-punk minimalist record sleeve aesthetic, a single scientific diagram enshrined as a sacred icon, white pulsar ridgeline chart of stacked jagged waveforms centered on a vast matte black void, no title text, austere typographic restraint with letterspaced small caps tucked in a corner, muted graphite and silver-grey accents, one small row of coded color blocks as the only saturated event, textured card stock print finish, cold cerebral elegance, museum-like negative space, precise hairline linework, understated northern industrial melancholy, flat graphic reproduction with subtle paper grain"
- 负面短语："no decorative flourishes, no large title typography, no busy background, no photographic realism, no gradients, no grunge distress, no neon glow, no illustration, no clutter, no watermark"
- 色板行："Palette: matte black #0B0B0D, pulsar white #EDEDE8, silver grey #8A939B, prussian blue #22406E, code red #C8102E, code yellow #F6BE00"
- 冲突禁词：decorative flourishes / large title / gradients / neon glow / clutter / photorealism。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：禁欲仪式派——power1.inOut 极缓极稳，一次只动一件事。
- 入场：ent-draw-on 白线逐条描画、ent-blur-focus 圣像浮现；转场：trn-dip-black 沉入虚空、trn-ma-beat 间拍静场。
- 数据图形走 dat-line-draw 依序描画；氛围仅 amb-breathing 极微呼吸；强调 emp-moving-hold 长凝滞。
- 禁忌：弹跳、快切、粒子特效、一切热闹运动。

## 十二、禁止项与验收清单

- 禁止给图表加坐标轴/标注/图例；禁止大字标题；禁止多于一处饱和色；禁止把虚空底填满。
- [ ] 1. 图形居中，四边虚空等宽，虚空占画面 ≥80%。
- [ ] 2. 全画只有反相白线+至多一处色码条饱和色。
- [ ] 3. 无标题大字，文字为小号大写退场处理。
- [ ] 4. 线条发丝精确，无颗粒脏点与做旧。
- [ ] 5. 并排缩略图立刻读出「科学圣像」气质。
`,
    builtIn: true,
  },
  {
    id: 'mus-ecm-landscape',
    name: 'ECM 静默风景',
    nameEn: 'ECM Silent Landscape Sleeve',
    category: '唱片亚文化',
    description:
      '一片灰蓝的海雾占满整张封面，地平线快要看不见，一行小字安静地漂在天空里——还没听，就已经安静下来了。低饱和冷灰风景摄影+大面积空场的欧洲式「内在风景」。',
    suitableFor: '声学与寂静、听觉心理学、北欧气候与海洋地理、雾的物理、专注与冥想的神经科学、极简主义美学史',
    palette: {
      bg: '#DDE3E3',
      primary: '#1E2A33',
      secondary: '#9FB4BD',
      accent: ['#41586B', '#6E7B6C'],
    },
    fonts: { display: '思源黑体 ExtraLight（一行小字、字距拉宽）', body: '思源宋体 Light' },
    mood: ['沉思', '肃穆', '静默', '北欧忧郁'],
    forbidden: [
      '禁止饱和色与暖调日落（冷灰是教义）',
      '禁止人物入画',
      '禁止大字标题与装饰元素',
      '禁止高反差锐利数码感（必须柔、雾、颗粒）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '雾中呼吸派：sine.inOut 缓慢绵长，位移极小，一切像雾在移动',
      entranceStyle: '模糊聚焦（ent-blur-focus）雾中显影 + 缓升入场（ent-rise）如雾抬升',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）雾化换景 + 间拍呼吸（trn-ma-beat）静场停顿',
      notes: '氛围层走 amb-float-drift 极缓漂移与 amb-breathing 呼吸；相机仅 cam-pull-back 极缓拉远；小字入场用 txt-mask-rise 无声浮现；禁一切快节奏',
    },
    mediumClaim: 'fine-grain landscape photography with atmospheric haze, matte paper finish',
    texture: {
      heroTexture: '细腻胶片颗粒的冷雾风景相纸',
      secondary: ['雾气散射的柔和色域', '哑光纸面'],
      grainLevel: 2,
      grainPromptWord: 'fine film grain',
      edgeQuality: '雾中软边，地平线若隐若现，无锐利轮廓',
      agingLevel: 'none（洁净哑光，非做旧）',
    },
    lighting: {
      model: '阴天散射光——雾散射、低反差、无直射阳光无戏剧光（diffuse northern daylight, fog scattering）',
      shadow: '低反差软影，几乎不可见',
      gradeName: 'ecm-nordic-grey',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'quiet European art-label album cover aesthetic, muted cold landscape photograph of fog, sea horizon or snow field, desaturated slate blue and grey-green tonality, vast empty sky occupying most of the frame, one thin line of small understated sans-serif type floating in the void, generous margins and contemplative negative space, soft diffuse overcast light, fine film grain, restrained Nordic melancholy, chamber-music stillness, photographic minimalism where silence itself is the subject, matte print finish, no people, no decoration',
      negativePrompt:
        'no saturated colors, no people, no large typography, no dramatic sunset, no HDR sharpness, no busy composition, no warm cozy mood, no decorative borders, no illustration, no watermark',
      paletteLine:
        'Palette: fog white #DDE3E3, sea grey #9FB4BD, slate blue #41586B, ink navy #1E2A33, sand grey #C7C2B4, fir grey-green #6E7B6C',
      bannedWords: ['saturated colors', 'people', 'large typography', 'dramatic sunset', 'HDR', 'warm cozy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#DDE3E3',
        '--primary': '#1E2A33',
        '--secondary': '#9FB4BD',
        '--accent': '#41586B',
        '--accent-2': '#6E7B6C',
      },
      grainOverlayOpacity: 0.1,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：ECM 静默风景（mus-ecm-landscape）v1.0

## 一、风格宣言

- 第一眼感觉：一片灰蓝的海雾占满整张封面，地平线快要看不见，一行小字安静地漂在天空里——还没听，就已经安静下来了。
- 来源考证：ECM Records（慕尼黑，1969 年创立），厂牌格言「the most beautiful sound next to silence」（次于寂静的最美之声，出自 1971 年 Coda 杂志乐评）。设计团队数十年确立：无人冷雾风景摄影、极小号无衬线字、大面积空场——欧洲现代主义的「内在风景」。封面美学有专著《Sleeves of Desire》（Lars Müller, 1996）与《Windfall Light》（2005）。参考链接：https://eyemagazine.com/feature/article/think-of-your-ears-as-eyes 、https://ecmrecords.com/product/sleeves-of-desire/ 。
- 一句话 DNA：寂静本身当主角——冷雾风景占满画面，一行小字漂在空场。
- 温度与性格：冷｜沉思、肃穆、室内乐般的静。
- 适用：声学与寂静、听觉心理学、北欧气候与海洋地理、雾的物理、冥想神经科学、极简美学史；不适用：热闹欢快与高密度信息题材。

## 二、复刻钥匙

1. 低饱和冷灰蓝风景摄影占画 70% 以上，主体微小甚至缺席。
2. 一行细小字距宽的小字漂在大片空场。
3. 阴天散射光+雾+细腻胶片颗粒，饱和度压到 20% 以下。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #DDE3E3 | fog white | 雾灰白天空场 |
| 主色 | #1E2A33 | ink navy | 墨蓝黑压重与文字 |
| 次色 | #9FB4BD | sea grey | 北海青灰色域 |
| 强调一 | #41586B | slate blue | 石板蓝深水 |
| 强调二 | #6E7B6C | fir grey-green | 冷杉灰绿 |

- 规律：全域低饱和冷灰系，饱和度压到 20% 以下；一屏只有一个色温；沙灰 #C7C2B4 作暖灰缓冲；黑白与近单色摄影是常态；无任何强调色。

## 四、光线模型

- 模型：阴天散射光——雾散射、低反差、无直射阳光无戏剧光。
- 英文描述词：diffuse northern daylight, fog scattering, low-contrast tonality。
- 调色名：ecm-nordic-grey。

## 五、质感与年代伪影

- 胶片颗粒 2 档（fine film grain）；雾 2 档（atmospheric fog）；哑光纸面 1 档。
- 边缘品质：雾中软边，地平线若隐若现；做旧等级：无——洁净哑光而非做旧。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：方形封面思维；动画在 16:9 内保留大面积天空呼吸区。
- 铁律：地平线极低或极高（天空或雾占 2/3 以上）；主体（孤树/海面/山影/一条路）微小甚至缺席。
- 一行字距宽的小字沿上缘或下缘漂浮；大量呼吸空间；一屏一个焦点甚至零焦点。

## 七、图形与材质语言

- 无图形线条——唯一的「线」是地平线与一行细小无衬线文字。
- 风景元素（海面、雾、雪原、孤树、山影）皆为大面积柔和色域；偶有纯排印封面（细字漂在素色场上）；材质隐喻：哑光相纸与雾。

## 八、媒介宣称

- mediumClaim：fine-grain landscape photography with atmospheric haze, matte paper finish。
- 表面处理：matte，禁 HDR 锐利与数码感。

## 九、字体图文

- 标题：思源黑体 ExtraLight 一行小字、字距拉宽；正文：思源宋体 Light。
- 图内文字政策：图像生成默认不出大字（no large typography 已入负面）；字幕由渲染层以小号细字沿上/下缘漂浮，低对比。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "quiet European art-label album cover aesthetic, muted cold landscape photograph of fog, sea horizon or snow field, desaturated slate blue and grey-green tonality, vast empty sky occupying most of the frame, one thin line of small understated sans-serif type floating in the void, generous margins and contemplative negative space, soft diffuse overcast light, fine film grain, restrained Nordic melancholy, chamber-music stillness, photographic minimalism where silence itself is the subject, matte print finish, no people, no decoration"
- 负面短语："no saturated colors, no people, no large typography, no dramatic sunset, no HDR sharpness, no busy composition, no warm cozy mood, no decorative borders, no illustration, no watermark"
- 色板行："Palette: fog white #DDE3E3, sea grey #9FB4BD, slate blue #41586B, ink navy #1E2A33, sand grey #C7C2B4, fir grey-green #6E7B6C"
- 冲突禁词：saturated colors / people / large typography / dramatic sunset / HDR / warm cozy。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：雾中呼吸派——sine.inOut 缓慢绵长，位移极小。
- 入场：ent-blur-focus 雾中显影、ent-rise 如雾抬升；转场：trn-defocus-dissolve 雾化换景、trn-ma-beat 静场停顿。
- 氛围：amb-float-drift 极缓漂移、amb-breathing 呼吸；相机仅 cam-pull-back 极缓拉远；小字 txt-mask-rise 无声浮现。
- 禁忌：快切、弹跳、粒子、任何高能量运动。

## 十二、禁止项与验收清单

- 禁止饱和色与暖调日落；禁止人物入画；禁止大字标题与装饰元素；禁止高反差锐利数码感。
- [ ] 1. 吸管抽查 3 处饱和度均低于 20%。
- [ ] 2. 天空/雾占画面 2/3 以上，主体微小或缺席。
- [ ] 3. 文字仅一行小字，字距拉宽，低对比漂浮。
- [ ] 4. 无人物、无装饰边框、无日落暖调。
- [ ] 5. 柔、雾、颗粒三件套在缩略图可辨。
`,
    builtIn: true,
  },
  {
    id: 'mus-punk-ransom',
    name: '朋克赎金字条',
    nameEn: 'Punk Ransom Note Collage',
    category: '唱片亚文化',
    description:
      '一句用报纸字母拼出来的标语砸在脸上——像收到一封绑匪的信，愤怒、廉价、无法无天。逐字异源剪贴+肖像毁容+两三个廉价油墨纯色场，胶水痕与毛边全部保留。',
    suitableFor: '媒介素养与辟谣、言论与审查史、亚文化社会学、挪用与版权、DIY 出版与自媒体前史',
    palette: {
      bg: '#F7E23A',
      primary: '#111111',
      secondary: '#D22730',
      accent: ['#E75BA0', '#1766A6'],
    },
    fonts: { display: '异源剪贴字（逐字不同字体字号，报纸衬线与粗黑体混杂）', body: '思源黑体 Regular' },
    mood: ['挑衅', '反权威', '愤怒', 'DIY 破坏'],
    forbidden: [
      '禁止字母同字体同字号（异源剪贴是本体）',
      '禁止柔和渐变与「高级感」配色',
      '禁止把拼贴痕迹修干净（胶水痕、毛边、歪斜必须保留）',
      '禁止密集装饰（暴力来自少而狠）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '剪刀暴力派：back.out 猛砸落位带过冲，逐字乱序砸入，节奏故意不齐',
      entranceStyle: '拍贴入场（ent-pop-scale）字条逐张砸上 + 涂抹入场（ent-smear-in）撕纸扫入',
      transitionStyle: '硬切（trn-hard-cut）+ 闪白切（trn-flash-cut）如影印机闪光',
      notes: '标语字走 txt-keyword-pop 逐字乱序砸入歪斜落位；强调用 emp-shake 愤怒抖动与 emp-hit-stop 定帧；禁流畅优雅的缓动',
    },
    mediumClaim: 'cut-and-paste collage, torn newsprint letters with cheap offset spot inks',
    texture: {
      heroTexture: '撕纸毛边与剪刀直切边的报纸字母拼贴',
      secondary: ['胶水拼贴痕与纸片投影', '高反差影印照片翻印'],
      grainLevel: 3,
      grainPromptWord: 'harsh photocopy grain',
      edgeQuality: '撕纸毛边+剪刀直切边，逐字歪斜 3-8°',
      agingLevel: 'heavy（廉价油墨、报纸泛黄、拼贴痕全保留）',
    },
    lighting: {
      model: '纯色场零光照；拼贴元素带轻微纸片投影（flat poster ink, slight paper-scrap shadows）',
      shadow: '纸片边缘微投影；照片素材是高反差影印翻印',
      gradeName: 'ransom-flat-ink',
    },
    eraArtifacts: ['报纸剪贴字母与胶水痕', '高反差影印翻印', '别针与撕裂旗帜道具'],
    promptKit: {
      styleSuffix:
        'punk ransom note collage in the style of Jamie Reid, individual letters torn and clipped from different newspapers glued into a jagged headline, mismatched fonts and sizes on crooked cut-out paper scraps, defaced official portrait with eyes and mouth blocked by pasted word strips, aggressive flat fields of cheap poster ink in acid yellow, flag red and electric pink, safety pins and torn flag edges, deliberately crude paste-up with visible glue shadows, anarchic DIY protest energy, high-contrast offset print, confrontational anti-design layout',
      negativePrompt:
        'no clean aligned typography, no elegant grid, no soft gradients, no photorealistic rendering, no muted tasteful palette, no digital smoothness, no symmetrical balance, no decorative flourishes, no watermark',
      paletteLine:
        'Palette: acid yellow #F7E23A, carbon black #111111, flag red #D22730, neon pink #E75BA0, portrait cyan-blue #1766A6, torn paper white #F2EDE4',
      bannedWords: ['clean typography', 'elegant grid', 'soft gradients', 'muted palette', 'digital smoothness', 'symmetry'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7E23A',
        '--primary': '#111111',
        '--secondary': '#D22730',
        '--accent': '#E75BA0',
        '--accent-2': '#1766A6',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：朋克赎金字条（mus-punk-ransom）v1.0

## 一、风格宣言

- 第一眼感觉：一句用报纸字母拼出来的标语砸在脸上——像收到一封绑匪的信，愤怒、廉价、无法无天。
- 来源考证：Jamie Reid（1947-2023）为 Sex Pistols 设计的视觉系统，赎金字条手法源自他 1970 年创办的激进政治杂志 Suburban Press。代表作《God Save the Queen》（1977）——女王官方肖像被剪贴字条封住眼与嘴，被《观察家报》称为「朋克时代最具标志性的图像」，2011 年 Q 杂志评为史上最伟大唱片封面，原作藏于英国国家肖像馆；同年《Never Mind the Bollocks》酸黄底+霓虹粉字曾引发淫秽物审判。参考链接：https://en.wikipedia.org/wiki/Jamie_Reid 、https://www.theguardian.com/music/2023/aug/09/jamie-reid-artist-of-sex-pistols-record-covers-dies-aged-76 。
- 一句话 DNA：逐字异源剪贴的赎金标语+被字条毁容的官方肖像。
- 温度与性格：暖（高温愤怒）｜挑衅、反权威、DIY 的破坏性快感。
- 适用：媒介素养与辟谣、言论与审查史、亚文化社会学、挪用与版权、DIY 出版前史；不适用：温和治愈与权威叙事题材。

## 二、复刻钥匙

1. 逐字异源剪贴的标语字——每个字母来自不同报纸、字体字号全不同、微歪斜 3-8°。
2. 官方肖像被字条/别针毁容的挪用语法。
3. 两三个廉价油墨纯色场+撕纸毛边与胶水痕全保留。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7E23A | acid yellow | 酸黄纯色场 |
| 主色 | #111111 | carbon black | 报纸碳黑字母 |
| 次色 | #D22730 | flag red | 旗红对撞场 |
| 强调一 | #E75BA0 | neon pink | 霓虹粉标语 |
| 强调二 | #1766A6 | portrait cyan-blue | 肖像青蓝翻印 |

- 规律：两到三个高饱和「廉价油墨」纯色大面积对撞；剪贴字母保持黑白报纸原色；撕纸白 #F2EDE4 做字条底；胶水痕与纸边阴影保留。

## 四、光线模型

- 模型：纯色场零光照；拼贴元素带轻微纸片投影；照片素材是高反差翻印。
- 英文描述词：flat poster ink, harsh photocopy contrast in pasted photos, slight paper-scrap shadows。
- 调色名：ransom-flat-ink。

## 五、质感与年代伪影

- 撕纸毛边 3 档（torn paper edges）；影印/胶印高反差 2 档（cheap flat ink）；胶水拼贴痕 2 档（visible paste-up seams）。
- 边缘品质：撕纸毛边+剪刀直切边，逐字歪斜；做旧等级：重——廉价油墨与报纸泛黄全保留。
- 年代伪影：报纸剪贴字母、胶水痕与纸边阴影、高反差影印翻印、别针与撕裂旗帜。

## 六、画幅与构图律

- 画幅：方形封面或 A4 传单思维皆可。
- 铁律：标语字水平排成一两行、逐字跳动歪斜 3-8°；被毁容的肖像居中。
- 元素极少但每件都暴力；纯色底不留装饰；信息像被「贴」上去而非排上去。

## 七、图形与材质语言

- 无绘制线条——形状全部来自撕纸毛边、剪刀直切边与字条矩形。
- 每个字母来自不同报纸（字体字号全不同）；别针、撕裂的旗帜是道具词汇；材质隐喻：报纸、胶水、廉价油墨。

## 八、媒介宣称

- mediumClaim：cut-and-paste collage, torn newsprint letters with cheap offset spot inks。
- 表面处理：matte 廉价印刷，禁数码平滑与光泽。

## 九、字体图文

- 标题：异源剪贴字——逐字不同字体字号（报纸衬线、粗黑体、大小写混杂）；正文：思源黑体 Regular。
- 图内文字政策：排印即主角，图像生成允许出现剪贴字母标语（negativePrompt 故意未写 no text）；中文标语由渲染层做逐字异源、歪斜、字条底效果。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "punk ransom note collage in the style of Jamie Reid, individual letters torn and clipped from different newspapers glued into a jagged headline, mismatched fonts and sizes on crooked cut-out paper scraps, defaced official portrait with eyes and mouth blocked by pasted word strips, aggressive flat fields of cheap poster ink in acid yellow, flag red and electric pink, safety pins and torn flag edges, deliberately crude paste-up with visible glue shadows, anarchic DIY protest energy, high-contrast offset print, confrontational anti-design layout"
- 负面短语："no clean aligned typography, no elegant grid, no soft gradients, no photorealistic rendering, no muted tasteful palette, no digital smoothness, no symmetrical balance, no decorative flourishes, no watermark"
- 色板行："Palette: acid yellow #F7E23A, carbon black #111111, flag red #D22730, neon pink #E75BA0, portrait cyan-blue #1766A6, torn paper white #F2EDE4"
- 冲突禁词：clean typography / elegant grid / soft gradients / muted palette / digital smoothness / symmetry。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：剪刀暴力派——back.out 猛砸落位带过冲，节奏故意不齐。
- 入场：ent-pop-scale 字条逐张砸上、ent-smear-in 撕纸扫入；转场：trn-hard-cut 硬切、trn-flash-cut 影印闪白。
- 标语字走 txt-keyword-pop 逐字乱序砸入；强调 emp-shake 愤怒抖动、emp-hit-stop 定帧。
- 禁忌：流畅优雅缓动、对称齐整运动、柔和溶解转场。

## 十二、禁止项与验收清单

- 禁止字母同字体同字号；禁止柔和渐变与「高级感」配色；禁止把拼贴痕迹修干净；禁止密集装饰。
- [ ] 1. 标语逐字字体字号互异且歪斜 3-8°。
- [ ] 2. 胶水痕/毛边/纸片投影在特写下可见。
- [ ] 3. 纯色场为 2-3 个高饱和廉价油墨色。
- [ ] 4. 版面元素少而狠，无密集装饰。
- [ ] 5. 整体第一眼读出「绑匪的信」的暴力感。
`,
    builtIn: true,
  },
  {
    id: 'mus-metal-blackletter',
    name: '重金属哥特字标',
    nameEn: 'Heavy Metal Blackletter Emblem',
    category: '唱片亚文化',
    description:
      '黑场正中一枚骨白色的字标，左右完美对称、每一笔都长着刺——像一枚中世纪军团的纹章，还没读出字就先感到威胁。blackletter 骨架+尖刺笔画+铆钉皮革，单色威严。',
    suitableFor: '对称性数学与群论、字体学与中世纪手抄本传统、失真的声学原理、宗教图像学与亚文化符号学、材料学',
    palette: {
      bg: '#0D0D0D',
      primary: '#F2F2F2',
      secondary: '#8C8C8C',
      accent: ['#B01E23', '#C9A227'],
    },
    fonts: { display: '哥特 Blackletter/Fraktur 骨架（中文以刚硬旧宋仿纹章感）', body: '思源宋体 Regular' },
    mood: ['威严', '仪式感', '排他', '庄重'],
    forbidden: [
      '禁止打破左右对称（对称即威严）',
      '禁止多于一处彩色点缀（单色性是通用军规）',
      '禁止圆润友好字形',
      '禁止把装饰堆到不可读',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '纹章铸造派：power3.out 重锤落位，落定后长凝滞，威严来自静止',
      entranceStyle: '描画显影（ent-draw-on）尖刺笔画逐笔生长 + 预备入场（ent-anticip-in）蓄力后砸落',
      transitionStyle: '落黑转场（trn-dip-black）仪式换幕 + 形状匹配（trn-match-shape）对称图形承接',
      notes: '字标强调走 emp-tome-e 定格凝视与 emp-accent-pulse 血红一闪；相机仅 cam-push-in 慢推徽章；左右对称不许被运动破坏',
    },
    mediumClaim: 'monochrome emblem print on leather-textured field with chrome bevel lettering',
    texture: {
      heroTexture: '皮革纹理黑场上的骨白字标与铆钉金属边',
      secondary: ['雕版排线', '金属倒角高光'],
      grainLevel: 2,
      grainPromptWord: 'fine engraving hatching',
      edgeQuality: '尖刺、荆棘与蝠翼衬线的锐利笔画末端',
      agingLevel: 'light（皮革磨面质感，非破损做旧）',
    },
    lighting: {
      model: '低调徽章光——近黑场上微弱金属高光沿倒角流动，无环境光叙事（dramatic low-key field, faint metallic sheen on bevels）',
      shadow: '深黑场吞没一切投影，仅存单点冷镜面高光',
      gradeName: 'metal-lowkey-mono',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'heavy metal band logo emblem, ornate blackletter and spiked gothic lettering arranged in strict bilateral symmetry, monochrome bone-white letterforms on a near-black leather-textured field, letter strokes sprouting thorns, barbs and bat-wing serifs, first and last letters enlarged and mirrored like wings, studded leather and riveted metal border details, one restrained chrome bevel or blood-red accent, subtle engraving hatching, occult medieval gravitas, dense ornamental interlace kept readable, dramatic low-key lighting with faint metallic sheen, centered heraldic composition',
      negativePrompt:
        'no bright cheerful colors, no rounded friendly fonts, no asymmetry, no pastel palette, no clean geometric sans-serif, no soft daylight, no cartoon style, no minimalist white space, no watermark',
      paletteLine:
        'Palette: leather black #0D0D0D, bone white #F2F2F2, chrome grey #8C8C8C, blood red #B01E23, brass gold #C9A227, steel blue #3E4A5A',
      bannedWords: ['bright cheerful', 'rounded friendly fonts', 'asymmetry', 'pastel', 'soft daylight', 'cartoon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0D0D0D',
        '--primary': '#F2F2F2',
        '--secondary': '#8C8C8C',
        '--accent': '#B01E23',
        '--accent-2': '#C9A227',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.25,
    },
    design: `# DESIGN：重金属哥特字标（mus-metal-blackletter）v1.0

## 一、风格宣言

- 第一眼感觉：黑场正中一枚骨白色的字标，左右完美对称、每一笔都长着刺——像一枚中世纪军团的纹章，还没读出字就先感到威胁。
- 来源考证：重金属乐队字标传统：Black Sabbath《Sabbath Bloody Sabbath》（1973）开创性使用 blackletter 哥特字体，Motörhead 的 Fraktur 式字标（1975-）延续；学术研究（Metal Music Studies 期刊）归纳金属字标三大通用特征——对称性、单色性、装饰性；黑金属确立尖刺对称语法：首尾字母放大如蝠翼、笔画长满荆棘。参考链接：https://lettertype.org/blog/heavy-metal-fonts 、https://www.vice.com/en/article/heavy-metal-typographical-survey-fonts/ 。
- 一句话 DNA：黑场上左右对称、长满尖刺的骨白纹章字标。
- 温度与性格：冷｜威严、仪式感、地下教团的排他与庄重。
- 适用：对称性数学与群论、字体学与中世纪手抄本、失真的声学原理、宗教图像学、材料学；不适用：轻快明亮与童趣题材。

## 二、复刻钥匙

1. 严格左右对称、首尾字母放大展开如蝠翼。
2. 黑底骨白近单色+至多一处金属/血红点缀。
3. blackletter 骨架+笔画长刺+铆钉皮革质感。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0D0D0D | leather black | 皮革黑场 |
| 主色 | #F2F2F2 | bone white | 骨白字标 |
| 次色 | #8C8C8C | chrome grey | 铆钉铬灰 |
| 强调一 | #B01E23 | blood red | 血红点缀 |
| 强调二 | #C9A227 | brass gold | 黄铜金倒角 |

- 规律：黑底白标的近单色军规；金属渐变（铬/黄铜）或血红只允许一处点缀；钢青 #3E4A5A 做冷高光；整体明度压得极低。

## 四、光线模型

- 模型：低调徽章光——近黑场上微弱金属高光沿倒角流动，无环境光叙事。
- 英文描述词：dramatic low-key field, faint metallic sheen on bevels, single cold specular accent。
- 调色名：metal-lowkey-mono。

## 五、质感与年代伪影

- 皮革纹理场 2 档（leather grain field）；铆钉金属边 2 档（riveted studded border）；雕版排线 1 档（subtle engraving hatching）；金属倒角 1 档。
- 边缘品质：尖刺、荆棘与蝠翼衬线的锐利笔画末端；做旧等级：轻——皮革磨面而非破损。
- 年代伪影：无（徽章语法是超时代的）。

## 六、画幅与构图律

- 画幅：方形徽章思维；动画在 16:9 内居中置徽、两侧留黑场。
- 铁律：纹章式正中构图；字标上拱下弧或水平横锁；四周留出黑场呼吸。
- 可加铆钉皮革边框成「徽章」；配图（山羊头/骷髅/雷电）严格轴对称置于字标上下。

## 七、图形与材质语言

- blackletter/Fraktur 骨架的字母，笔画末端延伸成尖刺、荆棘与蝠翼衬线；严格左右镜像对称。
- 可叠加倒十字、山羊角、闪电等符号；装饰密而不乱、保持可读；材质隐喻：皮革、铆钉、铬金属。

## 八、媒介宣称

- mediumClaim：monochrome emblem print on leather-textured field with chrome bevel lettering。
- 表面处理：近黑哑光场+金属倒角微光，禁塑料光泽。

## 九、字体图文

- 标题：哥特 Blackletter/Fraktur 骨架（中文以刚硬旧宋仿纹章骨架，笔画末端可加尖刺）；正文：思源宋体 Regular。
- 图内文字政策：字标即主角，图像生成允许出现哥特字母图形（negativePrompt 故意未写 no text）；中文标题由渲染层做对称纹章排布。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "heavy metal band logo emblem, ornate blackletter and spiked gothic lettering arranged in strict bilateral symmetry, monochrome bone-white letterforms on a near-black leather-textured field, letter strokes sprouting thorns, barbs and bat-wing serifs, first and last letters enlarged and mirrored like wings, studded leather and riveted metal border details, one restrained chrome bevel or blood-red accent, subtle engraving hatching, occult medieval gravitas, dense ornamental interlace kept readable, dramatic low-key lighting with faint metallic sheen, centered heraldic composition"
- 负面短语："no bright cheerful colors, no rounded friendly fonts, no asymmetry, no pastel palette, no clean geometric sans-serif, no soft daylight, no cartoon style, no minimalist white space, no watermark"
- 色板行："Palette: leather black #0D0D0D, bone white #F2F2F2, chrome grey #8C8C8C, blood red #B01E23, brass gold #C9A227, steel blue #3E4A5A"
- 冲突禁词：bright cheerful / rounded friendly fonts / asymmetry / pastel / soft daylight / cartoon。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：纹章铸造派——power3.out 重锤落位，落定后长凝滞。
- 入场：ent-draw-on 尖刺笔画逐笔生长、ent-anticip-in 蓄力砸落；转场：trn-dip-black 仪式落黑、trn-match-shape 对称图形承接。
- 强调：emp-tome-e 定格凝视、emp-accent-pulse 血红一闪；相机仅 cam-push-in 慢推徽章。
- 禁忌：破坏对称的运动、弹跳卖萌、高频抖动、彩色闪烁。

## 十二、禁止项与验收清单

- 禁止打破左右对称；禁止多于一处彩色点缀；禁止圆润友好字形；禁止把装饰堆到不可读。
- [ ] 1. 字标左右镜像误差极小，首尾字母如蝠翼展开。
- [ ] 2. 全画彩色点缀 ≤1 处（血红或黄铜金）。
- [ ] 3. 字形骨架为 blackletter，笔画带尖刺荆棘。
- [ ] 4. 黑场深沉、明度压低，仅倒角微光。
- [ ] 5. 装饰浓密但字标仍可辨读。
`,
    builtIn: true,
  },
  {
    id: 'mus-rave-flyer',
    name: '酸屋锐舞传单',
    nameEn: 'Acid House Rave Flyer',
    category: '唱片亚文化',
    description:
      '一张荧光黄笑脸从铬渐变的漩涡里滚出来，四周炸满星爆和喷溅字——纸都在出汗，今晚仓库见。三个以上荧光专色对撞+影印颗粒+早期 CG 铬球，廉价狂欢的乌托邦冲动。',
    suitableFor: '神经科学与多巴胺、电子乐与合成器技术史、群体行为与集体亢奋、药物科普与减害教育、90 年代亚文化',
    palette: {
      bg: '#101010',
      primary: '#FDE12D',
      secondary: '#FF2E88',
      accent: ['#4CE64C', '#7A2EE0'],
    },
    fonts: { display: '手绘喷溅字与星爆框粗圆体', body: '思源黑体 Medium' },
    mood: ['狂喜', '亢奋', '荧光高热', '地下乌托邦'],
    forbidden: [
      '禁止低饱和「高级」配色（荧光即信仰）',
      '禁止大留白与网格秩序',
      '禁止 60s 液态熔字混入（那是 Fillmore 血统）',
      '禁止把影印颗粒修干净',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '仓库狂欢派：back.out(2) 弹跳过冲，笑脸滚入星爆炸开，节拍越快越对',
      entranceStyle: '弹入（ent-pop-scale）笑脸滚出 + 冲击帧（ent-impact-frame）星爆炸屏',
      transitionStyle: '闪白切（trn-flash-cut）频闪换幕 + 变速冲刺（trn-speed-ramp）鼓点加速',
      notes: '强调走 emp-squash-pop 笑脸挤压弹跳与 emp-pulse 荧光呼吸；相机 cam-crash-zoom 砸向笑脸；氛围 amb-glow-pulse 荧光脉冲；一切按 128 BPM 节拍走',
    },
    mediumClaim: 'fluorescent dayglo spot inks over cheap photocopied paper, airbrushed chrome',
    texture: {
      heroTexture: '荧光专色叠影印颗粒的廉价传单纸面',
      secondary: ['喷绘铬渐变球体', '揉搓转印字'],
      grainLevel: 2,
      grainPromptWord: 'xerox grain',
      edgeQuality: '一切边缘故意不精确，手绘喷溅与套印错位',
      agingLevel: 'medium（廉价印刷错位与影印脏点保留）',
    },
    lighting: {
      model: '加色荧光发光——荧光色自体发光感+喷绘铬高光，无真实光源逻辑（self-luminous neon fields, airbrush specular chrome）',
      shadow: '平面印刷零投影，铬球体自带喷绘高光',
      gradeName: 'rave-dayglo-hot',
    },
    eraArtifacts: ['影印颗粒', '早期 CG 铬渐变球体', '星爆价签与电话号码条', '套印错位'],
    promptKit: {
      styleSuffix:
        'late-1980s acid house rave flyer design, fluorescent smiley face as the central totem, dayglo yellow, hot magenta and acid green spot inks over cheap photocopied paper, early computer-graphics chrome gradient spheres and tumbling 3D discs, airbrushed psychedelic swirls, hand-drawn splatter lettering with starburst price tags and phone-number strips crowding the edges, ecstatic bootleg energy, high-contrast xerox grain over neon color fields, chaotic centered burst composition radiating from the smiley, underground warehouse party optimism, cheap-print misregistration',
      negativePrompt:
        'no muted tasteful palette, no minimalist white space, no elegant serif typography, no photorealism, no dark gothic mood, no liquid chrome y2k typography, no 1960s liquid psychedelic lettering, no clean vector precision, no watermark',
      paletteLine:
        'Palette: smiley dayglo yellow #FDE12D, hot magenta #FF2E88, acid green #4CE64C, ultraviolet purple #7A2EE0, electric blue #00B7EB, night black #101010',
      bannedWords: ['muted palette', 'minimalist white space', 'elegant serif', 'liquid chrome y2k', 'gothic darkness', 'clean vector'],
    },
    rendering: {
      cssVars: {
        '--bg': '#101010',
        '--primary': '#FDE12D',
        '--secondary': '#FF2E88',
        '--accent': '#4CE64C',
        '--accent-2': '#7A2EE0',
      },
      grainOverlayOpacity: 0.15,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：酸屋锐舞传单（mus-rave-flyer）v1.0

## 一、风格宣言

- 第一眼感觉：一张荧光黄笑脸从铬渐变的漩涡里滚出来，四周炸满星爆和喷溅字——纸都在出汗，今晚仓库见。
- 来源考证：1988-1992 英国「第二个爱之夏」的地下派对传单：1987/88 年伦敦 Shoom 俱乐部传单首次将笑脸符号引入 acid house 语境——受早期 CG 图形启发画成 3D 圆盘瀑布，被大众读作药丸；同代传单走喷绘迷幻路线；大量传单以影印/丝网廉价印制，荧光专色+星爆字+电话号码条是标配。参考链接：https://www.nytimes.com/2018/09/10/arts/music/1988-acid-house-summer-of-love-oakenfold.html 、https://peoplesgdarchive.org/item/3579/shoom-flyer-1 。
- 一句话 DNA：荧光底上一张笑脸图腾+喷绘铬渐变+星爆字的廉价狂欢。
- 温度与性格：暖（荧光高热）｜狂喜、亢奋、地下派对的乌托邦冲动。
- 适用：神经科学与多巴胺、电子乐技术史、群体行为、药物科普与减害教育、90 年代亚文化；不适用：肃穆权威与极简理性题材。

## 二、复刻钥匙

1. 笑脸图腾+三个以上荧光专色对撞。
2. 早期 CG 铬渐变球体/星爆/喷溅字的形状词汇。
3. 影印颗粒+挤边信息条的廉价狂欢版式。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #101010 | night black | 夜黑底 |
| 主色 | #FDE12D | smiley dayglo yellow | 笑脸荧光黄图腾 |
| 次色 | #FF2E88 | hot magenta | 荧光品红 |
| 强调一 | #4CE64C | acid green | 酸性荧光绿 |
| 强调二 | #7A2EE0 | ultraviolet purple | 紫外紫 |

- 规律：黑底或白底上三个以上荧光专色直接对撞；笑脸黄是图腾色必须在场；电蓝 #00B7EB 做补充撞色；铬渐变球体提供唯一的「体积感」。

## 四、光线模型

- 模型：加色荧光发光——荧光色自体发光感+喷绘铬高光，无真实光源逻辑。
- 英文描述词：self-luminous neon fields, airbrush specular chrome, flat print base。
- 调色名：rave-dayglo-hot。

## 五、质感与年代伪影

- 荧光专色 3 档（dayglo spot inks）；影印颗粒 2 档（xerox grain）；喷绘渐变 2 档（airbrush chrome gradients）。
- 边缘品质：一切边缘故意不精确，手绘喷溅与套印错位；做旧等级：中——廉价印刷错位与影印脏点保留。
- 年代伪影：影印颗粒、早期 CG 铬渐变球体、星爆价签与电话号码条、套印错位。

## 六、画幅与构图律

- 画幅：A5/A6 传单思维；动画满屏铺排不留白。
- 铁律：中心放射爆炸构图——笑脸居中或瀑布式下落；星爆价签与手写体环绕。
- 信息条（日期/地点/票价/电话）沿四边挤排；满版无留白；歪斜与重叠是常态。

## 七、图形与材质语言

- 手绘喷溅字与星爆框；早期 CG 式铬渐变球体与 3D 圆盘；放射线、漩涡、酸性涂鸦箭头。
- 一切边缘故意不精确；材质隐喻：荧光油墨、影印纸、喷枪。

## 八、媒介宣称

- mediumClaim：fluorescent dayglo spot inks over cheap photocopied paper, airbrushed chrome。
- 表面处理：廉价纸面+荧光自发光感，禁高级哑光质感。

## 九、字体图文

- 标题：手绘喷溅字与星爆框粗圆体，可歪斜重叠；正文：思源黑体 Medium。
- 图内文字政策：排印即主角，图像生成允许出现喷溅字与星爆价签（negativePrompt 故意未写 no text）；中文信息条由渲染层沿四边挤排。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "late-1980s acid house rave flyer design, fluorescent smiley face as the central totem, dayglo yellow, hot magenta and acid green spot inks over cheap photocopied paper, early computer-graphics chrome gradient spheres and tumbling 3D discs, airbrushed psychedelic swirls, hand-drawn splatter lettering with starburst price tags and phone-number strips crowding the edges, ecstatic bootleg energy, high-contrast xerox grain over neon color fields, chaotic centered burst composition radiating from the smiley, underground warehouse party optimism, cheap-print misregistration"
- 负面短语："no muted tasteful palette, no minimalist white space, no elegant serif typography, no photorealism, no dark gothic mood, no liquid chrome y2k typography, no 1960s liquid psychedelic lettering, no clean vector precision, no watermark"
- 色板行："Palette: smiley dayglo yellow #FDE12D, hot magenta #FF2E88, acid green #4CE64C, ultraviolet purple #7A2EE0, electric blue #00B7EB, night black #101010"
- 冲突禁词：muted palette / minimalist white space / elegant serif / liquid chrome y2k / gothic darkness / clean vector。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：仓库狂欢派——back.out(2) 弹跳过冲，节拍越快越对。
- 入场：ent-pop-scale 笑脸滚出、ent-impact-frame 星爆炸屏；转场：trn-flash-cut 频闪换幕、trn-speed-ramp 鼓点加速。
- 强调：emp-squash-pop 笑脸挤压弹跳、emp-pulse 荧光呼吸；相机 cam-crash-zoom 砸向笑脸；氛围 amb-glow-pulse 荧光脉冲。
- 禁忌：慢板优雅、极简静场、精确网格运动。

## 十二、禁止项与验收清单

- 禁止低饱和「高级」配色；禁止大留白与网格秩序；禁止 60s 液态熔字混入；禁止把影印颗粒修干净。
- [ ] 1. 荧光专色 ≥3 个直接对撞，笑脸黄在场。
- [ ] 2. 中心放射爆炸构图，满版无留白。
- [ ] 3. 影印颗粒与套印错位可见。
- [ ] 4. 铬渐变为喷绘手作感，非 Y2K 液态铬。
- [ ] 5. 整体读出「今晚仓库见」的廉价狂欢感。
`,
    builtIn: true,
  },
  {
    id: 'mus-dub-soundsystem',
    name: '雷鬼声音系统海报',
    nameEn: 'Reggae Sound System Poster',
    category: '唱片亚文化',
    description:
      '红金绿三色带横过画面，一头狮子在放射的太阳前昂首，底下蹲着一整面音箱墙——低音还没响，画面已经在震。木刻刀痕+丝网厚墨+晒褪纸面的信仰图腾系统。',
    suitableFor: '声学与低频物理、扬声器工程史、Dub 与 remix 文化的发明、牙买加史与离散社群传播学、信仰符号学',
    palette: {
      bg: '#F2E3C2',
      primary: '#1A120B',
      secondary: '#C8102E',
      accent: ['#F6BE00', '#00843D'],
    },
    fonts: { display: '手绘拱形立体显示体（drop shadow）', body: '思源黑体 Medium' },
    mood: ['正义感', '欢庆', '信仰庄重', '街头松弛'],
    forbidden: [
      '禁止红金绿缺席或被换色（三色是信仰不是配色）',
      '禁止纤细线条与冷灰调',
      '禁止干净数码平涂（必须有木刻/丝网的粗糙墨边）',
      '禁止把狮子画成写实动物摄影（它是图腾）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '低音回弹派：power2.out 厚重落地带轻微回弹，跟着 dub 低音点头',
      entranceStyle: '升起入场（ent-rise）太阳放射线升起 + 描画显影（ent-draw-on）木刻轮廓刻出',
      transitionStyle: '推屏换幕（trn-push）三色带横扫 + 遮罩擦除（trn-wipe-mask）放射线扇形展开',
      notes: '三色带走 cho-parallax-layers 分层推入；强调 emp-pulse 低音脉冲与 emp-underline-draw 拱形字划线；音箱墙用 cho-stagger-list 逐格垒起',
    },
    mediumClaim: 'carved woodcut texture with heavy screen-printed shapes on sun-bleached poster stock',
    texture: {
      heroTexture: '木刻刀痕与丝网厚墨的粗糙印刷面',
      secondary: ['晒褪泛黄海报纸', '粗半调与叠印颗粒'],
      grainLevel: 2,
      grainPromptWord: 'coarse halftone and overprint grain',
      edgeQuality: '木刻刀痕粗轮廓与粗糙墨边，厚重不精确',
      agingLevel: 'medium（晒褪泛黄，街头风吹日晒感）',
    },
    lighting: {
      model: '图形化热带黄昏——太阳放射线画出来、逆光剪影平涂，无写实光照（graphic sun rays, flat silhouettes）',
      shadow: '剪影即阴影，平涂无投影',
      gradeName: 'dub-tropical-dusk',
    },
    eraArtifacts: ['丝网厚墨边', '晒褪泛黄纸面', '手绘立体字 drop shadow'],
    promptKit: {
      styleSuffix:
        '1970s roots reggae sound system poster in the style of Neville Garrick, bold red, gold and green tricolor bands, majestic lion totem before a radiant graphic rising sun, carved woodcut texture with thick screen-printed shapes and rough ink edges, hand-lettered arched display type with drop shadows, silhouetted speaker stacks and palm leaves along the bottom, warm tropical dusk palette anchored by deep smoke black, sun-faded poster stock, righteous uplifting community energy, flat symmetrical emblem composition, coarse halftone and overprint grain',
      negativePrompt:
        'no pastel palette, no cold blue tones, no minimalism, no clean digital vector, no photorealistic rendering, no corporate layout, no thin delicate lines, no gothic darkness, no watermark',
      paletteLine:
        'Palette: faith red #C8102E, glory gold #F6BE00, earth green #00843D, smoke black #1A120B, sunlit cream #F2E3C2, lion ochre #A0522D',
      bannedWords: ['pastel', 'cold blue', 'minimalism', 'clean vector', 'thin delicate lines', 'corporate'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E3C2',
        '--primary': '#1A120B',
        '--secondary': '#C8102E',
        '--accent': '#F6BE00',
        '--accent-2': '#00843D',
      },
      grainOverlayOpacity: 0.14,
      halftone: true,
      vignette: 0.1,
    },
    design: `# DESIGN：雷鬼声音系统海报（mus-dub-soundsystem）v1.0

## 一、风格宣言

- 第一眼感觉：红金绿三色带横过画面，一头狮子在放射的太阳前昂首，底下蹲着一整面音箱墙——低音还没响，画面已经在震。
- 来源考证：1970s 牙买加根源雷鬼与声音系统文化的平面语言，锚点人物 Neville Garrick（1950-2023）——1974 年起任 Tuff Gong 艺术总监：《Rastaman Vibration》（1976，2023 年 Billboard 史上最佳封面第 22 位）、《Exodus》《Survival》《Uprising》等百余张封面确立红金绿三色（源自埃塞俄比亚国旗的 Rastafari 信仰色）、犹大之狮图腾与木刻/丝网质感的视觉正典；街头声场舞会海报延续同一语法。参考链接：https://en.wikipedia.org/wiki/Neville_Garrick 、https://www.jamaicaobserver.com/2023/11/15/neville-garrick-award-winning-art-director-for-bob-marley-has-died/ 。
- 一句话 DNA：红金绿三色带+狮子图腾+扬声器墙剪影的信仰海报。
- 温度与性格：暖｜正义感、欢庆、信仰的庄重与街头的松弛并存。
- 适用：声学与低频物理、扬声器工程史、Dub 与 remix 文化、牙买加史与离散社群传播学、信仰符号学；不适用：冷淡极简与企业风题材。

## 二、复刻钥匙

1. 红金绿三色带状结构+烟黑剪影。
2. 狮子/放射太阳图腾的木刻-丝网质感。
3. 扬声器墙剪影+手绘拱形立体字。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E3C2 | sunlit cream | 阳光米黄晒褪纸底 |
| 主色 | #1A120B | smoke black | 烟黑剪影与描边 |
| 次色 | #C8102E | faith red | 信仰红色带 |
| 强调一 | #F6BE00 | glory gold | 荣耀金色带 |
| 强调二 | #00843D | earth green | 大地绿色带 |

- 规律：红金绿三色必须同时在场且成带状/环状结构；烟黑做剪影与描边压重；狮鬃赭褐 #A0522D 做图腾过渡色；纸底晒褪泛黄。

## 四、光线模型

- 模型：图形化热带黄昏——光是画出来的：太阳放射线画出来、逆光剪影平涂，无写实光照。
- 英文描述词：graphic sun rays, flat silhouettes, warm dusk palette as lighting。
- 调色名：dub-tropical-dusk。

## 五、质感与年代伪影

- 木刻刀痕 2 档（woodcut carving texture）；丝网厚墨 2 档（thick screenprint ink）；晒褪纸 2 档（sun-faded paper）。
- 边缘品质：木刻刀痕粗轮廓与粗糙墨边，厚重不精确；做旧等级：中——晒褪泛黄的街头风吹日晒感。
- 年代伪影：丝网厚墨边、晒褪泛黄纸面、手绘立体字 drop shadow。

## 六、画幅与构图律

- 画幅：街头海报竖幅思维；动画在 16:9 内可做三段式横带。
- 铁律：三段式横带或对称纹章构图；放射太阳从画面上部中心展开。
- 狮子/人物居中偏上；底部扬声器墙或人群剪影压住重心；手绘字拱在顶部。

## 七、图形与材质语言

- 木刻刀痕感的粗轮廓与短排线；狮子、放射太阳、麦穗、鼓与音箱墙是图腾词汇。
- 手绘立体字（drop shadow 显示体）拱形排列；形状厚重、边缘粗糙；材质隐喻：木刻版、丝网、晒褪海报纸。

## 八、媒介宣称

- mediumClaim：carved woodcut texture with heavy screen-printed shapes on sun-bleached poster stock。
- 表面处理：厚墨粗糙面，禁干净数码平涂。

## 九、字体图文

- 标题：手绘拱形立体显示体（drop shadow），沿弧线排布；正文：思源黑体 Medium。
- 图内文字政策：排印即主角，图像生成允许出现拱形手绘字（negativePrompt 故意未写 no text）；中文标题由渲染层做拱形+立体投影排布。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1970s roots reggae sound system poster in the style of Neville Garrick, bold red, gold and green tricolor bands, majestic lion totem before a radiant graphic rising sun, carved woodcut texture with thick screen-printed shapes and rough ink edges, hand-lettered arched display type with drop shadows, silhouetted speaker stacks and palm leaves along the bottom, warm tropical dusk palette anchored by deep smoke black, sun-faded poster stock, righteous uplifting community energy, flat symmetrical emblem composition, coarse halftone and overprint grain"
- 负面短语："no pastel palette, no cold blue tones, no minimalism, no clean digital vector, no photorealistic rendering, no corporate layout, no thin delicate lines, no gothic darkness, no watermark"
- 色板行："Palette: faith red #C8102E, glory gold #F6BE00, earth green #00843D, smoke black #1A120B, sunlit cream #F2E3C2, lion ochre #A0522D"
- 冲突禁词：pastel / cold blue / minimalism / clean vector / thin delicate lines / corporate。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：低音回弹派——power2.out 厚重落地带轻微回弹，跟着 dub 低音点头。
- 入场：ent-rise 太阳放射线升起、ent-draw-on 木刻轮廓刻出；转场：trn-push 三色带横扫、trn-wipe-mask 放射线扇形展开。
- 三色带 cho-parallax-layers 分层推入；强调 emp-pulse 低音脉冲、emp-underline-draw 拱形字划线；音箱墙 cho-stagger-list 逐格垒起。
- 禁忌：纤细高频抖动、冷灰调转场、企业级干净滑动。

## 十二、禁止项与验收清单

- 禁止红金绿缺席或被换色；禁止纤细线条与冷灰调；禁止干净数码平涂；禁止把狮子画成写实动物摄影。
- [ ] 1. 红金绿三色同时在场且成带状/环状结构。
- [ ] 2. 木刻刀痕与丝网厚墨边可见。
- [ ] 3. 底部有扬声器墙或人群剪影压重心。
- [ ] 4. 狮子/太阳为图腾化图形，非写实摄影。
- [ ] 5. 纸底晒褪泛黄，整体读出街头信仰感。
`,
    builtIn: true,
  },
  {
    id: 'mus-tropicalia-collage',
    name: '热带主义果色拼贴',
    nameEn: 'Tropicália Pop Collage',
    category: '唱片亚文化',
    description:
      '一张人脸被一圈圈芒果黄、木瓜橙、棕榈绿的彩虹环套住，字母像藤蔓一样开花——一场热带嘉年华，但眼神里藏着反骨。同心环靶心构图+果色高饱和并置+手绘葡语花体。',
    suitableFor: '热带生态与生物多样性、文化杂交与全球化、拉美现代史、食物与农业科学、审查与文化抵抗',
    palette: {
      bg: '#F7EBD5',
      primary: '#E8542F',
      secondary: '#F2B705',
      accent: ['#2E9E4F', '#E75BA0'],
    },
    fonts: { display: '手绘装饰衬线（葡语花体感，涡卷与花苞笔画）', body: '思源宋体 Regular' },
    mood: ['欢庆', '俏皮', '甜里带刺', '热带反骨'],
    forbidden: [
      '禁止低饱和与冷灰主调（果色即语言）',
      '禁止散点式撒色（颜色必须被环/带组织）',
      '禁止删掉人像芯（曼陀罗需要一颗「心脏」）',
      '禁止把手绘花体换成几何无衬线',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '嘉年华旋涡派：back.out(1.4) 弹性绽放，环带从中心逐圈开花，转着圈庆祝',
      entranceStyle: '弹入绽放（ent-pop-scale）彩虹环逐圈弹出 + 遮罩揭示（ent-mask-reveal）圆形光圈开场',
      transitionStyle: '穿越缩放（trn-zoom-through）钻进靶心换景 + 图形匹配（trn-graphic-match）同心圆承接',
      notes: '同心环走 cho-stagger-cascade 逐圈绽放；花体字 txt-word-by-word 藤蔓式生长；强调 emp-accent-pulse 果色轮转；相机 cam-push-in 推向人像芯',
    },
    mediumClaim: 'halftone pop print with cut-and-paste photo collage on warm aged paper',
    texture: {
      heroTexture: '半调网点果色平涂与照片剪贴芯的混排版面',
      secondary: ['套印错位油墨边', '老纸米底'],
      grainLevel: 2,
      grainPromptWord: 'halftone dots',
      edgeQuality: '硬边波普色块+剪贴照片直切边，环带边缘干脆',
      agingLevel: 'light（老纸微黄与廉价胶印错位）',
    },
    lighting: {
      model: '平面嘉年华白昼——无光照模型，颜色本身就是光（flat saturated color fields as light, no cast shadows）',
      shadow: '零投影；照片芯保留原始灰调与彩色环对撞',
      gradeName: 'tropicalia-fruit-pop',
    },
    eraArtifacts: ['半调网点', '套印错位', '1968 老纸胶印'],
    promptKit: {
      styleSuffix:
        '1968 tropicalist album cover design in the style of Rogério Duarte, pop-psychedelic portrait framed by concentric rainbow arcs and radiating mandala rings, saturated tropical fruit palette of mango yellow, papaya orange, palm green and Atlantic pink, hand-drawn ornamental serif lettering with lush Portuguese-flavored flourishes, cut-and-paste photo collage mixed with flat hard-edge comic-print shapes, halftone dots and cheap offset misregistration, exuberant carnival energy with subversive wit, dense centered bullseye composition bursting outward, warm aged paper base',
      negativePrompt:
        'no muted desaturated palette, no minimalist white space, no cold clinical grid, no gothic darkness, no clean digital gradients, no photorealism, no corporate design, no liquid 1960s San Francisco lettering, no watermark',
      paletteLine:
        'Palette: mango yellow #F2B705, papaya orange #E8542F, palm green #2E9E4F, Atlantic pink #E75BA0, Brazil blue #2270B8, rice paper cream #F7EBD5',
      bannedWords: ['muted desaturated', 'minimalist', 'cold grid', 'gothic', 'clean gradients', 'corporate'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7EBD5',
        '--primary': '#E8542F',
        '--secondary': '#F2B705',
        '--accent': '#2E9E4F',
        '--accent-2': '#E75BA0',
      },
      grainOverlayOpacity: 0.12,
      halftone: true,
      vignette: 0,
    },
    design: `# DESIGN：热带主义果色拼贴（mus-tropicalia-collage）v1.0

## 一、风格宣言

- 第一眼感觉：一张人脸被一圈圈芒果黄、木瓜橙、棕榈绿的彩虹环套住，字母像藤蔓一样开花——一场热带嘉年华，但眼神里藏着反骨。
- 来源考证：巴西热带主义运动（Tropicália，1967-69）的平面语言，核心人物 Rogério Duarte（1939-2016）——运动的精神导师之一，设计《Caetano Veloso》（1968）与《Gilberto Gil》（1968）同名专辑封面及电影《黑上帝白魔鬼》海报：人像被同心彩虹环/曼陀罗包裹、热带果色高饱和并置、手绘装饰字母，把波普、迷幻与巴西民间印刷杂交成「食人主义」美学（军政府时期的文化抵抗）。参考链接：https://pt.wikipedia.org/wiki/Rog%C3%A9rio_Duarte 、https://www.fundacionjumex.org/en/exposiciones/100-rogerio-duarte-marginalia-1 。
- 一句话 DNA：同心彩虹环包住人像的果色靶心+手绘葡语花体。
- 温度与性格：暖｜欢庆、俏皮、甜里带刺的抵抗精神。
- 适用：热带生态与生物多样性、文化杂交与全球化、拉美现代史、食物与农业科学、审查与文化抵抗；不适用：冷峻理性与极简题材。

## 二、复刻钥匙

1. 同心彩虹环/曼陀罗包住人像的靶心构图。
2. 芒果黄-木瓜橙-棕榈绿-大西洋粉的果色并置。
3. 手绘葡语花体字+半调网点与错版。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7EBD5 | rice paper cream | 米纸底 |
| 主色 | #E8542F | papaya orange | 木瓜橙红环带 |
| 次色 | #F2B705 | mango yellow | 芒果黄环带 |
| 强调一 | #2E9E4F | palm green | 棕榈绿环带 |
| 强调二 | #E75BA0 | Atlantic pink | 大西洋粉环带 |

- 规律：四色以上热带果色高饱和并置、无主次；巴西蓝 #2270B8 做冷色插班；色彩以同心环/放射条带组织而非散点；米纸底与半调网点压住火气。

## 四、光线模型

- 模型：平面嘉年华白昼——无光照模型，颜色本身就是光。
- 英文描述词：flat saturated color fields as light, no cast shadows, photo inset keeps its own tonality。
- 调色名：tropicalia-fruit-pop。

## 五、质感与年代伪影

- 半调网点 2 档（halftone dots）；套印错位 1 档（offset misregistration）；老纸 1 档（aged paper base）；剪贴边 1 档。
- 边缘品质：硬边波普色块+剪贴照片直切边；做旧等级：轻——老纸微黄与廉价胶印错位。
- 年代伪影：半调网点、套印错位、1968 老纸胶印。

## 六、画幅与构图律

- 画幅：方形封面思维；动画在 16:9 内居中置靶心、两侧铺环带延伸。
- 铁律：同心圆环从中央人像向外辐射的靶心构图；花体字环绕圆环或压底横排。
- 满构图但有轴对称秩序；边框常被图形故意顶破。

## 七、图形与材质语言

- 同心圆弧、放射环、曼陀罗框；人像照片做拼贴芯。
- 手绘装饰衬线字母（葡语花体感，笔画带涡卷与花苞）；硬边波普色块与照片拼贴混排；材质隐喻：廉价胶印、老纸、剪贴。

## 八、媒介宣称

- mediumClaim：halftone pop print with cut-and-paste photo collage on warm aged paper。
- 表面处理：哑光老纸+半调网点，禁干净数码渐变。

## 九、字体图文

- 标题：手绘装饰衬线（葡语花体感，涡卷与花苞笔画，沿环弧排布）；正文：思源宋体 Regular。
- 图内文字政策：排印即主角，图像生成允许出现花体字母（negativePrompt 故意未写 no text）；中文标题由渲染层做环绕弧排+花体装饰。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1968 tropicalist album cover design in the style of Rogério Duarte, pop-psychedelic portrait framed by concentric rainbow arcs and radiating mandala rings, saturated tropical fruit palette of mango yellow, papaya orange, palm green and Atlantic pink, hand-drawn ornamental serif lettering with lush Portuguese-flavored flourishes, cut-and-paste photo collage mixed with flat hard-edge comic-print shapes, halftone dots and cheap offset misregistration, exuberant carnival energy with subversive wit, dense centered bullseye composition bursting outward, warm aged paper base"
- 负面短语："no muted desaturated palette, no minimalist white space, no cold clinical grid, no gothic darkness, no clean digital gradients, no photorealism, no corporate design, no liquid 1960s San Francisco lettering, no watermark"
- 色板行："Palette: mango yellow #F2B705, papaya orange #E8542F, palm green #2E9E4F, Atlantic pink #E75BA0, Brazil blue #2270B8, rice paper cream #F7EBD5"
- 冲突禁词：muted desaturated / minimalist / cold grid / gothic / clean gradients / corporate。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：嘉年华旋涡派——back.out(1.4) 弹性绽放，环带逐圈开花。
- 入场：ent-pop-scale 彩虹环逐圈弹出、ent-mask-reveal 圆形光圈开场；转场：trn-zoom-through 钻进靶心、trn-graphic-match 同心圆承接。
- 同心环 cho-stagger-cascade 逐圈绽放；花体字 txt-word-by-word 藤蔓生长；强调 emp-accent-pulse 果色轮转；相机 cam-push-in 推向人像芯。
- 禁忌：冷灰调转场、散点乱飞、僵硬直线运动。

## 十二、禁止项与验收清单

- 禁止低饱和与冷灰主调；禁止散点式撒色；禁止删掉人像芯；禁止把手绘花体换成几何无衬线。
- [ ] 1. 色彩被同心环/放射带组织，非散点撒色。
- [ ] 2. 画面中央有人像芯（曼陀罗的心脏）。
- [ ] 3. 果色 ≥4 色高饱和并置，无主次。
- [ ] 4. 花体字带涡卷与花苞笔画，非几何无衬线。
- [ ] 5. 半调网点与套印错位在特写可辨。
`,
    builtIn: true,
  },
  {
    id: 'mus-boombap-photo',
    name: '嘻哈黄金年代街拍',
    nameEn: '90s Boom Bap Album Cover',
    category: '唱片亚文化',
    description:
      '鱼眼镜头把整个街区弯成穹顶，一个人顶天立地站在正中盯着你——胶片颗粒里全是 90 年代纽约的冷空气。人物封面语法：仰拍纪念碑构图+暗部厚重+金色字标加冕。',
    suitableFor: '城市社会学与公共住房史、采样与版权法、鱼眼镜头光学、90 年代音乐技术、街头经济学与青年文化',
    palette: {
      bg: '#161616',
      primary: '#E8DCC0',
      secondary: '#33506E',
      accent: ['#C89B3C', '#8A2E2B'],
    },
    fonts: { display: '粗壮涂鸦衬线/哥特体（金色斜面字标）', body: '思源黑体 Bold' },
    mood: ['坚硬', '自尊', '纪念碑', '街头庄重'],
    forbidden: [
      '禁止棚拍干净背景（街区是第二主角）',
      '禁止磨皮与时尚打光（未修饰即尊严）',
      '禁止高明度欢快调（重心永远压在暗部）',
      '禁止把金色用到字标与首饰之外',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '重拍点头派：power3.out 重落干停，boom-bap 鼓点式一击一停',
      entranceStyle: '冲击帧（ent-impact-frame）鼓点定格亮相 + 预备入场（ent-anticip-in）低角度压进',
      transitionStyle: '甩镜切（trn-whip-pan）街区横甩 + 跳切（trn-jump-cut）胶片跳帧',
      notes: '强调走 emp-hit-stop 鼓点定帧与 emp-highlight-sweep 金字扫光；相机 cam-dolly-zoom 鱼眼压迫式变焦与 cam-push-in 仰角推近；节奏踩 90 BPM 重拍落点',
    },
    mediumClaim: 'grainy 35mm film photography with warm archival photo cast, hard flash at night',
    texture: {
      heroTexture: '35mm 胶片颗粒叠泛黄相纸的街拍质感',
      secondary: ['机顶闪光衰减', '双重曝光档案照叠影'],
      grainLevel: 2,
      grainPromptWord: 'grainy 35mm film stock',
      edgeQuality: '鱼眼桶形畸变弧线，暗部厚重欠曝吞掉边缘',
      agingLevel: 'medium（相纸泛黄琥珀罩染，档案感）',
    },
    lighting: {
      model: '夜间机顶闪光或午后硬阳光——闪光直打主体、背景坠入欠曝（direct flash falloff, deep underexposed shadows）',
      shadow: '深欠曝暗部厚重，带轻微青蓝夜色罩染',
      gradeName: 'boombap-amber-night',
    },
    eraArtifacts: ['35mm 胶片颗粒', '相纸泛黄罩染', '机顶闪光衰减', '双重曝光叠影'],
    promptKit: {
      styleSuffix:
        '1990s East Coast hip-hop album cover photography in the style of Chi Modu, gritty street portrait shot on 35mm film with a fisheye or low wide angle, brick housing blocks and chain-link fences bending around the frame, moody underexposed shadows with a warm aged-photo amber cast, heavy gold chain and chunky gold graffiti-serif title lettering, subject staring down the lens with quiet defiance, documentary flash-lit night texture, slight cyan-blue night tint, monumental low-angle framing that makes the block feel epic, raw unretouched authenticity',
      negativePrompt:
        'no bright cheerful colors, no clean studio backdrop, no smooth retouched skin, no minimalist layout, no vector illustration, no pastel palette, no rural scenery, no glossy fashion lighting, no watermark',
      paletteLine:
        'Palette: night black #161616, chain gold #C89B3C, aged photo cream #E8DCC0, brick red #8A2E2B, night blue tint #33506E, concrete grey #D9D9D9',
      bannedWords: ['bright cheerful', 'clean studio', 'retouched skin', 'pastel', 'glossy fashion lighting', 'vector illustration'],
    },
    rendering: {
      cssVars: {
        '--bg': '#161616',
        '--primary': '#E8DCC0',
        '--secondary': '#33506E',
        '--accent': '#C89B3C',
        '--accent-2': '#8A2E2B',
      },
      grainOverlayOpacity: 0.16,
      halftone: false,
      vignette: 0.3,
    },
    design: `# DESIGN：嘻哈黄金年代街拍（mus-boombap-photo）v1.0

## 一、风格宣言

- 第一眼感觉：鱼眼镜头把整个街区弯成穹顶，一个人顶天立地站在正中盯着你——胶片颗粒里全是 90 年代纽约的冷空气。
- 来源考证：1990s 东岸嘻哈封面摄影正典，锚点人物 Chi Modu（1966-2021）——《The Source》首席摄影师，拍摄 Mobb Deep《The Infamous》（1995）、Method Man《Tical》（1994）、Black Moon《Enta Da Stage》（1993）等封面，确立「街区即史诗」的纪实人像语法；同代地标：Nas《Illmatic》（1994）童年照双重曝光叠在皇后桥公屋夜景上。参考链接：https://en.wikipedia.org/wiki/Chi_Modu 、https://www.behindthecovers.com/covers/illmatic 。
- 一句话 DNA：鱼眼仰拍的顶天立地人像+金色字标加冕的街区史诗。
- 温度与性格：中性偏暖｜坚硬、自尊、纪念碑式的街头庄重。
- 适用：城市社会学与公共住房史、采样与版权法、鱼眼镜头光学、90 年代音乐技术、街头经济学；不适用：田园清新与棚拍时尚题材。

## 二、复刻钥匙

1. 鱼眼/低角度仰拍的顶天立地人像。
2. 暗部厚重+琥珀泛黄或夜蓝罩染二选一。
3. 金色粗字标+35mm 颗粒与闪光质感。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #161616 | night black | 夜街黑场 |
| 主色 | #E8DCC0 | aged photo cream | 泛黄相纸高光 |
| 次色 | #33506E | night blue tint | 夜蓝罩染 |
| 强调一 | #C89B3C | chain gold | 金链金字标 |
| 强调二 | #8A2E2B | brick red | 砖楼红 |

- 规律：摄影为体、暗部厚重欠曝；整体罩染二选一（琥珀泛黄=记忆档案，夜蓝=街头纪实）；混凝土灰 #D9D9D9 做背景中间调；金色只给字标与首饰。

## 四、光线模型

- 模型：夜间机顶闪光或午后硬阳光——机顶闪光直打主体、背景坠入欠曝，或午后硬阳光切出深影。
- 英文描述词：direct flash falloff, deep underexposed shadows, slight cyan-blue night tint。
- 调色名：boombap-amber-night。

## 五、质感与年代伪影

- 35mm 胶片颗粒 2 档（grainy 35mm stock）；相纸泛黄 2 档（aged photo cast）；闪光衰减 1 档（on-camera flash falloff）；双重曝光 1 档（可选）。
- 边缘品质：鱼眼桶形畸变弧线，暗部厚重欠曝吞掉边缘；做旧等级：中——相纸泛黄的档案感。
- 年代伪影：35mm 胶片颗粒、相纸泛黄罩染、机顶闪光衰减、双重曝光叠影。

## 六、画幅与构图律

- 画幅：方形封面思维；动画在 16:9 内保持低角度仰拍的穹顶感。
- 铁律：人物顶天立地占画 60% 以上、直视镜头；低角度仰拍让街区如穹顶合拢。
- 鱼眼畸变把水平线弯成弧；金色粗字标压顶部或底部横带；偶用童年照/档案照双曝叠加。

## 七、图形与材质语言

- 无绘制线条——鱼眼桶形畸变的弧线是最强形状语言。
- 砖楼、铁丝网、消防梯的网格纹理做背景；字标用粗壮涂鸦衬线体或哥特体、常带金色斜面；材质隐喻：胶片、相纸、街区砖墙。

## 八、媒介宣称

- mediumClaim：grainy 35mm film photography with warm archival photo cast, hard flash at night。
- 表面处理：胶片颗粒+泛黄罩染，禁数码锐利与磨皮。

## 九、字体图文

- 标题：粗壮涂鸦衬线/哥特体，金色斜面压顶部或底部横带；正文：思源黑体 Bold。
- 图内文字政策：字标即封面语法一部分，图像生成允许出现金色粗字标（negativePrompt 故意未写 no text）；中文字标由渲染层做金色斜面横带。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1990s East Coast hip-hop album cover photography in the style of Chi Modu, gritty street portrait shot on 35mm film with a fisheye or low wide angle, brick housing blocks and chain-link fences bending around the frame, moody underexposed shadows with a warm aged-photo amber cast, heavy gold chain and chunky gold graffiti-serif title lettering, subject staring down the lens with quiet defiance, documentary flash-lit night texture, slight cyan-blue night tint, monumental low-angle framing that makes the block feel epic, raw unretouched authenticity"
- 负面短语："no bright cheerful colors, no clean studio backdrop, no smooth retouched skin, no minimalist layout, no vector illustration, no pastel palette, no rural scenery, no glossy fashion lighting, no watermark"
- 色板行："Palette: night black #161616, chain gold #C89B3C, aged photo cream #E8DCC0, brick red #8A2E2B, night blue tint #33506E, concrete grey #D9D9D9"
- 冲突禁词：bright cheerful / clean studio / retouched skin / pastel / glossy fashion lighting / vector illustration。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：重拍点头派——power3.out 重落干停，一击一停。
- 入场：ent-impact-frame 鼓点定格亮相、ent-anticip-in 低角度压进；转场：trn-whip-pan 街区横甩、trn-jump-cut 胶片跳帧。
- 强调：emp-hit-stop 鼓点定帧、emp-highlight-sweep 金字扫光；相机 cam-dolly-zoom 鱼眼压迫变焦、cam-push-in 仰角推近。
- 禁忌：轻快弹跳、柔美缓动、高明度闪烁。

## 十二、禁止项与验收清单

- 禁止棚拍干净背景；禁止磨皮与时尚打光；禁止高明度欢快调；禁止把金色用到字标与首饰之外。
- [ ] 1. 人物顶天立地占画 60% 以上且直视镜头。
- [ ] 2. 背景是街区（砖楼/铁丝网/消防梯），非棚拍。
- [ ] 3. 暗部厚重欠曝，罩染为琥珀泛黄或夜蓝二选一。
- [ ] 4. 金色只出现在字标与首饰。
- [ ] 5. 35mm 颗粒与闪光衰减质感可辨。
`,
    builtIn: true,
  },
  {
    id: 'mus-shoegaze-blur',
    name: '自赏梦泡失焦',
    nameEn: 'Shoegaze Dream-Blur Cover',
    category: '唱片亚文化',
    description:
      '一整面品红色的雾，眯起眼才认出里面是一把正在扫弦的吉他——像隔着睫毛看舞台，声音大到画面都糊了。单一色相罩染+失焦重曝+过曝光斑，音墙翻译成发光的雾。',
    suitableFor: '光学与景深原理、听觉心理学（掩蔽效应与音墙）、记忆与怀旧的神经科学、效果器与信号链、情绪与知觉科学',
    palette: {
      bg: '#E23A8E',
      primary: '#1A1626',
      secondary: '#F5A3C7',
      accent: ['#7B6FD0', '#F2EFE9'],
    },
    fonts: { display: '全小写极小号无衬线（低对比、缩在角落）', body: '思源黑体 Light' },
    mood: ['恍惚', '私密', '甜蜜忧郁', '轰鸣'],
    forbidden: [
      '禁止任何清晰锐利的边缘（一处锐边即穿帮）',
      '禁止第二色相入画（单色罩染是教义）',
      '禁止大字标题（字必须小到快消失）',
      '禁止把模糊做成后期高斯感（必须像相机失焦/慢门/漏光）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '音墙漂浮派：sine.inOut 无起止感的绵延，一切在雾里缓慢游动',
      entranceStyle: '模糊聚焦（ent-blur-focus）光斑中显影 + 缓升（ent-rise）如光晕浮起',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）光斑吞没换景 + 色彩延续（trn-color-carry）品红罩染贯穿',
      notes: '氛围走 amb-glow-pulse 光斑呼吸与 amb-float-drift 慢漂；相机 cam-push-focus 焦点缓移；小字 txt-mask-rise 低对比浮现；禁锐利定格',
    },
    mediumClaim: 'analogue film photography with extreme defocus bloom, double exposure and light leaks',
    texture: {
      heroTexture: '失焦光晕溶解一切边缘的胶片相面',
      secondary: ['漏光与双重曝光叠影', '模拟胶片颗粒'],
      grainLevel: 2,
      grainPromptWord: 'hazy analogue film grain',
      edgeQuality: '零硬边——一切边缘被失焦与运动模糊溶解',
      agingLevel: 'light（漏光与胶片痕即年代感）',
    },
    lighting: {
      model: '过曝晕染高光——高光过曝晕成光斑、光源入画成柔焦光球，全画无清晰照明逻辑（blown-out blooming highlights, in-frame light sources as soft orbs）',
      shadow: '暗部发闷雾化，低反差无清晰阴影',
      gradeName: 'shoegaze-magenta-bloom',
    },
    eraArtifacts: ['漏光', '双重曝光', '模拟胶片颗粒'],
    promptKit: {
      styleSuffix:
        'shoegaze dream pop album cover aesthetic, extreme close-up photograph dissolved in motion blur and double exposure, entire frame drenched in one saturated magenta-pink color cast, overexposed highlights blooming into soft glare, subject barely legible as a glowing abstract form, tiny lowercase caption type tucked in a corner at low contrast, hazy analogue film grain and light leaks, sensory overload rendered as tender fog, no sharp edges anywhere, immersive wall-of-sound atmosphere translated into pure defocused light, quiet melancholic euphoria',
      negativePrompt:
        'no sharp focus, no hard black outlines, no multiple color hues, no dominant typography, no vector graphics, no photorealistic clarity, no dark horror mood, no busy composition, no watermark',
      paletteLine:
        'Palette: loveless magenta #E23A8E, overexposed pink #F5A3C7, wisteria violet #7B6FD0, deep sea blue #274A73, blown-out white #F2EFE9, dark plum #1A1626',
      bannedWords: ['sharp focus', 'hard outlines', 'multiple hues', 'dominant typography', 'vector', 'clarity'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E23A8E',
        '--primary': '#1A1626',
        '--secondary': '#F5A3C7',
        '--accent': '#7B6FD0',
        '--accent-2': '#F2EFE9',
      },
      grainOverlayOpacity: 0.14,
      halftone: false,
      vignette: 0.2,
    },
    design: `# DESIGN：自赏梦泡失焦（mus-shoegaze-blur）v1.0

## 一、风格宣言

- 第一眼感觉：一整面品红色的雾，眯起眼才认出里面是一把正在扫弦的吉他——像隔着睫毛看舞台，声音大到画面都糊了。
- 来源考证：Shoegaze/梦泡（dream pop）封面美学，锚点 My Bloody Valentine《Loveless》（1991，Creation Records）：两把电吉他的影像数字叠加、罩上品红滤镜拍成失焦扫弦瞬间，乐队名以小写字体缩在角落几乎隐形——「音墙」被翻译成一团发光的粉红色雾；同代 Slowdive、Ride 封面共享失焦/重曝/单色罩染语法。参考链接：https://en.wikipedia.org/wiki/Loveless_(album) 、https://fontsinuse.com/uses/17217/my-bloody-valentine-loveless-album-art 。
- 一句话 DNA：单一色相罩染全画，失焦与重曝把主体溶成发光的抽象形。
- 温度与性格：中性偏暖（暖色相冷情绪）｜恍惚、私密、甜蜜的忧郁轰鸣。
- 适用：光学与景深原理、听觉心理学（掩蔽效应与音墙）、记忆与怀旧的神经科学、效果器与信号链、情绪与知觉科学；不适用：清晰图解与高信息密度题材。

## 二、复刻钥匙

1. 单一品红/紫/蓝色相罩染全画。
2. 失焦+重曝+过曝光斑把主体溶成发光抽象形。
3. 极小低对比角落文字。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #E23A8E | loveless magenta | 品红罩染全场 |
| 主色 | #1A1626 | dark plum | 暗紫黑发闷暗部 |
| 次色 | #F5A3C7 | overexposed pink | 过曝粉光斑 |
| 强调一 | #7B6FD0 | wisteria violet | 紫藤蓝备选罩染 |
| 强调二 | #F2EFE9 | blown-out white | 过曝白高光 |

- 规律：单一色相罩染统治全画（品红/紫藤/深海蓝 #274A73 任选其一）；明暗两极都被雾化——高光晕开、暗部发闷；无第二色相。

## 四、光线模型

- 模型：过曝晕染高光——高光过曝晕染成光斑、光源本身入画成柔焦光球，全画无清晰照明逻辑。
- 英文描述词：blown-out blooming highlights, in-frame light sources as soft orbs, hazy low-contrast shadows。
- 调色名：shoegaze-magenta-bloom。

## 五、质感与年代伪影

- 失焦光晕 3 档（heavy defocus bloom）；胶片颗粒 2 档（analogue grain）；漏光 2 档（light leaks）；双重曝光 2 档。
- 边缘品质：零硬边——一切边缘被失焦与运动模糊溶解；做旧等级：轻——漏光与胶片痕即年代感。
- 年代伪影：漏光、双重曝光、模拟胶片颗粒。

## 六、画幅与构图律

- 画幅：方形封面思维；动画在 16:9 内让雾团出血占满全画。
- 铁律：单一失焦主体出血占满全画、无边框无留白。
- 构图靠明暗雾团的重心而非轮廓；小字缩在角落同色系里。

## 七、图形与材质语言

- 零线条零硬边——一切边缘被失焦与运动模糊溶解。
- 主体（吉他/面孔/花）只剩发光的抽象形；文字极小、全小写、缩在角落且与底色低对比；材质隐喻：胶片、镜头、漏光。

## 八、媒介宣称

- mediumClaim：analogue film photography with extreme defocus bloom, double exposure and light leaks。
- 表面处理：胶片雾面光晕，禁数码高斯模糊感与锐利清晰。

## 九、字体图文

- 标题：全小写极小号无衬线，低对比缩在角落，几乎消失；正文：思源黑体 Light。
- 图内文字政策：图像生成只允许角落微型小写字（tiny lowercase caption 已入 styleSuffix）；中文字幕由渲染层以同色系低对比小字处理，禁大字标题。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "shoegaze dream pop album cover aesthetic, extreme close-up photograph dissolved in motion blur and double exposure, entire frame drenched in one saturated magenta-pink color cast, overexposed highlights blooming into soft glare, subject barely legible as a glowing abstract form, tiny lowercase caption type tucked in a corner at low contrast, hazy analogue film grain and light leaks, sensory overload rendered as tender fog, no sharp edges anywhere, immersive wall-of-sound atmosphere translated into pure defocused light, quiet melancholic euphoria"
- 负面短语："no sharp focus, no hard black outlines, no multiple color hues, no dominant typography, no vector graphics, no photorealistic clarity, no dark horror mood, no busy composition, no watermark"
- 色板行："Palette: loveless magenta #E23A8E, overexposed pink #F5A3C7, wisteria violet #7B6FD0, deep sea blue #274A73, blown-out white #F2EFE9, dark plum #1A1626"
- 冲突禁词：sharp focus / hard outlines / multiple hues / dominant typography / vector / clarity。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：音墙漂浮派——sine.inOut 无起止感的绵延，一切在雾里缓慢游动。
- 入场：ent-blur-focus 光斑中显影、ent-rise 如光晕浮起；转场：trn-defocus-dissolve 光斑吞没换景、trn-color-carry 品红罩染贯穿。
- 氛围：amb-glow-pulse 光斑呼吸、amb-float-drift 慢漂；相机 cam-push-focus 焦点缓移；小字 txt-mask-rise 低对比浮现。
- 禁忌：锐利定格、快切、清晰轮廓运动、高频抖动。

## 十二、禁止项与验收清单

- 禁止任何清晰锐利的边缘；禁止第二色相入画；禁止大字标题；禁止把模糊做成后期高斯感。
- [ ] 1. 全画单一色相罩染，无第二色相。
- [ ] 2. 无任何锐利边缘，主体为发光抽象形但隐约可辨。
- [ ] 3. 高光过曝晕开、暗部发闷雾化。
- [ ] 4. 文字极小、全小写、低对比缩在角落。
- [ ] 5. 模糊呈相机失焦/慢门/漏光质感，非数码高斯。
`,
    builtIn: true,
  },
]
