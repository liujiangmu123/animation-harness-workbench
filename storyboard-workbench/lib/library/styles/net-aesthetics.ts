import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 K：网络美学部落 10 式（net- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集K-网络美学部落.md
// promptKit.styleSuffix 逐字取自报告（以部落英文标签开头、内嵌 hex 色板），为锁定区禁止同义改写；
// design 为 12 章 DESIGN.md：来源考证与词条链接进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格库写入代理填充；聚合入口在 lib/library/style-seeds.ts。

export const NET_AESTHETICS_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'net-dark-academia',
    name: '暗黑学院',
    nameEn: 'Dark Academia',
    category: '网络美学',
    description:
      '烛光下的橡木图书馆：摊开的手写手稿、粗花呢与黄铜仪器，窗外是阴雨的哥特尖顶。全域烤褐色系如被红茶浸过，单一烛光 chiaroscuro 吃掉四角，油画颗粒与陈年纸的旧物包浆构成沉思的智性浪漫。',
    suitableFor: '文史哲通识、古典学与语言学、科学史（手稿与博物时代）、图书馆学与文献学、学习动机心理学',
    palette: {
      bg: '#3E2C1E',
      primary: '#E8DCC0',
      secondary: '#A67B4F',
      accent: ['#C99A4B', '#6B2E2B'],
    },
    fonts: { display: '思源宋体 SemiBold（Garamond 学术衬线气质）', body: '思源宋体 Regular' },
    mood: ['沉思', '怀旧', '智性浪漫', '忧郁自律'],
    forbidden: [
      '禁止现代物件入画（手机、荧光笔即穿帮）',
      '禁止明亮均匀照明（必须单光源低调）',
      '禁止饱和纯色（一切颜色都要「泡过茶」）',
      '禁止空旷极简（书卷堆叠的密度即氛围）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '烛光书房派：power2.out 缓入缓出，如翻动书页般从容，落位后保留微弱余温',
      entranceStyle: '虚焦聚现（ent-blur-focus）如烛光下对焦显影 + 轻缓上浮（ent-rise）如掀开一页手稿',
      transitionStyle: '虚焦叠化（trn-defocus-dissolve）+ 沉入黑场（trn-dip-black）章节收束，禁快速硬切',
      notes:
        '运镜以 cam-push-in 缓推书桌为主；强调用 emp-underline-draw 手写划线与 emp-moving-hold 静帧微动；氛围层 amb-breathing 烛光呼吸、amb-glow-pulse 焰光脉动；一切运动都要像图书馆里压低了声音',
    },
    mediumClaim: 'cinematic still, oil-painting texture over photographic realism with soft film grain',
    texture: {
      heroTexture: '陈年手稿纸（foxing 黄斑、卷边）与上油橡木纹',
      secondary: ['粗花呢织纹（tweed weave）', '暗黄铜仪器包浆', '蜡封与墨渍'],
      grainLevel: 2,
      grainPromptWord: 'soft oil-painting film grain',
      edgeQuality: '道具轮廓被烛光软化，无描边写实',
      agingLevel: '重度——纸张陈化 3 档、皮革木纹 2 档，旧物包浆即身份',
    },
    lighting: {
      model: '单一暖光源（蜡烛或低瓦钨丝台灯）的 chiaroscuro（single warm candlelight key, low-key）；白天变体为高窗阴雨天光',
      shadow: '深褐阴影吃掉四角，暗部细节向乌木沉没',
      gradeName: 'tea-stained-chiaroscuro',
    },
    eraArtifacts: ['手稿纸张 foxing 黄斑与卷边', '暗黄铜氧化包浆', '蜡封与墨渍晕染'],
    promptKit: {
      styleSuffix:
        'dark academia aesthetic, a candlelit oxford library with towering oak bookshelves, open handwritten manuscripts, brass instruments and tweed, moody chiaroscuro light from a single candle, palette of deep umber #3E2C1E, tweed camel #A67B4F, aged parchment #E8DCC0, forest green #2F4034 and oxblood #6B2E2B, oil-painting texture with soft film grain, gothic arched windows with rainy dusk light, scholarly melancholic romance, cluttered desk still life of ink pens, wax seals and old books, rich brown shadows, timeless autumnal mood',
      negativePrompt:
        'no bright cheerful colors, no modern technology, no neon glow, no fluorescent lighting, no minimalist white background, no plastic objects, no cartoon style, no fantasy creatures, no clean digital flatness, no text, no watermark',
      paletteLine:
        'Palette: deep umber #3E2C1E, tweed camel #A67B4F, aged parchment #E8DCC0, forest green #2F4034, oxblood #6B2E2B, candlelight amber #C99A4B',
      bannedWords: ['neon', 'fluorescent lighting', 'modern technology', 'bright cheerful colors', 'plastic', 'minimalist white'],
    },
    rendering: {
      cssVars: {
        '--bg': '#3E2C1E',
        '--primary': '#E8DCC0',
        '--secondary': '#A67B4F',
        '--accent': '#C99A4B',
        '--accent-2': '#6B2E2B',
      },
      grainOverlayOpacity: 0.14,
      halftone: false,
      vignette: 0.32,
    },
    design: `# DESIGN：暗黑学院（net-dark-academia）v1.0

## 一、风格宣言

- 第一眼感觉：烛光下的橡木图书馆，摊开的手写手稿旁放着一杯冷掉的红茶，窗外是阴雨的哥特尖顶。
- 来源考证：2015 年前后成型于 Tumblr 的 studyblr 社区，浪漫化牛津剑桥式古典学院生活（希腊文手稿、深夜图书馆、粗花呢与烛光），精神源头是唐娜·塔特《校园秘史》与《死亡诗社》；2020-06-30 纽约时报《Academia Lives — on TikTok》使其出圈。词条：[Aesthetics Wiki – Dark Academia](https://aesthetics.fandom.com/wiki/Dark_Academia)。热度：TikTok #darkacademia 超 70 万条视频、累计约 28 亿次观看，Instagram 超 540 万帖；Pinterest 2025-26 学院系搜索持续上涨（wool trousers outfits +235%），GQ 称其为跨十年常青美学。
- 一句话 DNA：被红茶浸过的牛津图书馆——烤褐色域、烛光单光源、旧物包浆。
- 温度与性格：暖（烛光褐调）｜沉思、怀旧、智性浪漫，带一点忧郁的自律。
- 适用：文史哲通识、古典学与语言学、科学史、图书馆学；不适用：明快活泼、现代科技与荧光色题材。

## 二、复刻钥匙

1. 烤褐色域＋烛光单光源 chiaroscuro，深褐阴影吃掉四角。
2. 学院道具词库：橡木书架／手写手稿／粗花呢／黄铜仪器／蜡封印章。
3. 陈年纸与油画颗粒的「旧物包浆」——一切颜色都要「泡过茶」。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #3E2C1E | deep umber | 深咖橡木底 |
| 主色 | #E8DCC0 | aged parchment | 陈年纸白：唯一亮部与文字 |
| 次色 | #A67B4F | tweed camel | 粗花呢驼色块 |
| 强调一 | #C99A4B | candlelight amber | 烛光琥珀高光 |
| 强调二 | #6B2E2B | oxblood | 牛血红皮革点缀 |

- 规律：全域烤褐色系、明度压低饱和中低；墨绿呢绒 #2F4034 作辅助深色；金属只出现暗黄铜；无纯白、无荧光色——像整幅画被红茶浸过。

## 四、光线模型

- 模型：单一暖光源（蜡烛或低瓦钨丝台灯）的 chiaroscuro，深褐阴影吃掉四角；白天变体为高窗漏进的阴雨天光。
- 英文描述词：single warm candlelight key, deep umber falloff, rainy window light through tall gothic panes, low-key chiaroscuro。
- 调色名：tea-stained-chiaroscuro。

## 五、质感与年代伪影

- 纸张陈化 3 档（foxing 黄斑、卷边）；皮革木纹 2 档；织物纹理 2 档（tweed weave）；油画/胶片颗粒 2 档。
- 英文：aged manuscript paper, oiled oak grain, worn tweed weave, soft oil-painting film grain。
- 边缘品质：道具轮廓被烛光软化；年代伪影：foxing 黄斑、黄铜氧化、蜡封墨渍。

## 六、画幅与构图律

- 画幅：3:2 静物摄影画幅，章节卡可切 4:3。
- 书桌俯拍平铺（flat lay）静物；一点透视纵深书廊；伏案人物剪影背对观众；对称书架立面。
- 前景常用书页/烛台虚化框边；书卷堆叠的密度即氛围，禁空旷极简。

## 七、图形与材质语言

- 无描边的写实/油画质感；哥特尖拱与书架垂直线群构成骨架。
- 手写斜体字迹与蜡封印章作为图形元素反复出现；材质隐喻：橡木、皮革、粗花呢、陈年纸、暗黄铜。

## 八、媒介宣称

- mediumClaim：cinematic still, oil-painting texture over photographic realism with soft film grain。
- 表面处理：哑光旧物包浆，禁塑料高光与干净数字平涂。

## 九、字体图文

- 标题：思源宋体 SemiBold（Garamond 学术衬线气质）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以陈年纸白色排版，可辅以手写体批注感。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "dark academia aesthetic, a candlelit oxford library with towering oak bookshelves, open handwritten manuscripts, brass instruments and tweed, moody chiaroscuro light from a single candle, palette of deep umber #3E2C1E, tweed camel #A67B4F, aged parchment #E8DCC0, forest green #2F4034 and oxblood #6B2E2B, oil-painting texture with soft film grain, gothic arched windows with rainy dusk light, scholarly melancholic romance, cluttered desk still life of ink pens, wax seals and old books, rich brown shadows, timeless autumnal mood"
- 负面短语："no bright cheerful colors, no modern technology, no neon glow, no fluorescent lighting, no minimalist white background, no plastic objects, no cartoon style, no fantasy creatures, no clean digital flatness, no text, no watermark"
- 色板行："Palette: deep umber #3E2C1E, tweed camel #A67B4F, aged parchment #E8DCC0, forest green #2F4034, oxblood #6B2E2B, candlelight amber #C99A4B"
- 冲突禁词：neon / fluorescent lighting / modern technology / bright cheerful colors / plastic / minimalist white。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：烛光书房派——power2.out 缓入缓出，如翻动书页般从容。
- 入场：ent-blur-focus 烛光下对焦显影、ent-rise 如掀开一页手稿；强调：emp-underline-draw 手写划线、emp-moving-hold 静帧微动。
- 转场：trn-defocus-dissolve 虚焦叠化、trn-dip-black 沉入黑场；运镜：cam-push-in 缓推书桌。
- 氛围：amb-breathing 烛光呼吸、amb-glow-pulse 焰光脉动；禁忌：快速剪切、弹性过冲、匀速机械平移。

## 十二、禁止项与验收清单

- 禁止现代物件入画；禁止明亮均匀照明；禁止饱和纯色；禁止空旷极简。
- [ ] 1. 吸管抽查 3 处均落在烤褐色域，无纯白无荧光。
- [ ] 2. 光源唯一且为暖调，四角沉入深褐。
- [ ] 3. 道具全部属于学院词库，无手机等现代物件穿帮。
- [ ] 4. 纸张与织物可见陈化与颗粒，无干净数字平涂。
- [ ] 5. 并排缩略图与已验收帧同属一间「烛光图书馆」。
`,
    builtIn: true,
  },
  {
    id: 'net-victorian-goth',
    name: '维多利亚哥特',
    nameEn: 'Victorian Goth Manor',
    category: '网络美学',
    description:
      '烛台火光在深酒红天鹅绒上摇晃，黑纱蕾丝垂落的窗边站着一只乌鸦，镜框鎏金已经氧化。黑与近黑占半幅以上，珠宝色只在织物上，烛光暖主光与月光冷补光的双色温构成「优雅地悼念」的哀婉庄园。',
    suitableFor: '维多利亚流行病与公共卫生史、死亡文化与哀悼心理学、哥特文学与建筑史、鸦科动物行为学、早期摄影史',
    palette: {
      bg: '#141114',
      primary: '#E5DCC8',
      secondary: '#5C1F26',
      accent: ['#A88542', '#46305C'],
    },
    fonts: { display: '思源宋体 Heavy（Didot 哀悼衬线气质）', body: '思源宋体 Light' },
    mood: ['庄重', '哀婉', '华丽阴郁', '优雅悼念'],
    forbidden: [
      '禁止血腥恐怖道具（是哀悼美学不是惊悚片）',
      '禁止明亮天光大平光',
      '禁止塑料感万圣节廉价符号（南瓜/蜘蛛网贴纸）',
      '禁止黑色占比低于四成（黑即底色）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '哀悼仪仗派：power1.inOut 极缓匀整，如黑纱在无风室内垂落，绝不弹跳',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如掀开黑纱 + 虚焦聚现（ent-blur-focus）烛光中浮现',
      transitionStyle: '沉入黑场（trn-dip-black）如熄灭一支蜡烛 + 虚焦叠化（trn-defocus-dissolve）',
      notes:
        '运镜 cam-push-in 极缓推向肖像与烛台；氛围层 amb-glow-pulse 烛焰摇曳、amb-float-drift 烛烟漂移；强调 emp-accent-pulse 金框微光、emp-moving-hold 凝视静帧；禁止快速剪切与欢快节奏',
    },
    mediumClaim: 'cinematic still, candlelit interior photography with velvet, lace and faint smoke haze',
    texture: {
      heroTexture: '深酒红天鹅绒与锦缎光泽（velvet & brocade sheen）',
      secondary: ['黑蕾丝纱（black lace veil）', '缠枝锦缎墙纸（damask wallpaper）', '鎏金氧化框线（tarnished gilt）'],
      grainLevel: 2,
      grainPromptWord: 'faint candle smoke haze, fine film grain',
      edgeQuality: '轮廓向黑暗溶解，纵向瘦长剪影',
      agingLevel: '中重度——鎏金氧化 2 档、烛烟薄雾 2 档',
    },
    lighting: {
      model: '烛台暖主光＋高窗月光冷补光的双色温（candelabra warm key, cool moonlight fill），雾夜变体加窗外冷雾轮廓光',
      shadow: '明暗比可达 6:1，边缘迅速跌入纯黑',
      gradeName: 'mourning-candle-duotone',
    },
    eraArtifacts: ['鎏金氧化（tarnished gilt）', '烛烟薄雾沉积', '哀悼肖像的岁月褪色'],
    promptKit: {
      styleSuffix:
        'victorian gothic aesthetic, a candlelit manor parlor draped in black lace and burgundy velvet, ornate candelabra, a raven perched on a tarnished gilt frame, mourning portraits and dried roses, palette of ink black #141114, deep burgundy #5C1F26, royal purple #46305C, antique gold #A88542 and ivory lace #E5DCC8, heavy chiaroscuro with cool moonlight through tall arched windows, brocade and damask textures, wrought iron details, solemn romantic gloom, symmetrical gothic composition, faint candle smoke haze, elegant morbid opulence',
      negativePrompt:
        'no bright daylight, no pastel cuteness, no modern furniture, no neon glow, no gore, no cheap halloween props, no cartoon style, no clean minimalism, no saturated primary colors, no text, no watermark',
      paletteLine:
        'Palette: ink black #141114, deep burgundy #5C1F26, royal purple #46305C, antique gold #A88542, ivory lace #E5DCC8, raven blue-black #232A36',
      bannedWords: ['bright daylight', 'pastel', 'neon', 'halloween props', 'gore', 'minimalism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#141114',
        '--primary': '#E5DCC8',
        '--secondary': '#5C1F26',
        '--accent': '#A88542',
        '--accent-2': '#46305C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.38,
    },
    design: `# DESIGN：维多利亚哥特（net-victorian-goth）v1.0

## 一、风格宣言

- 第一眼感觉：烛台的火光在深酒红天鹅绒上摇晃，黑纱蕾丝垂落的窗边站着一只乌鸦，镜框鎏金已经氧化。
- 来源考证：哥特亚文化 1978-1982 年生于英国后朋克乐队现场，Victorian Goth 是其中「历史严谨」支线——直接复刻 19 世纪中后期维多利亚哀悼文化（丧服黑纱、胸针肖像、烛台庄园）。词条：[Aesthetics Wiki – Victorian Goth](https://aesthetics.fandom.com/wiki/Victorian_Goth)、母词条 [Goth](https://aesthetics.fandom.com/wiki/Goth)。热度：哥特四十余年不衰；Netflix《Wednesday》（2022）现象级热播带动 whimsigothic 等子部落回潮；2024-2025 家居媒体持续产出维多利亚哥特室内专题，Pinterest gothic interior 为稳定搜索类目。
- 一句话 DNA：优雅地悼念——黑占半幅、珠宝色织物、烛月双色温。
- 温度与性格：冷（烛光是唯一暖点）｜庄重、哀婉、华丽阴郁。
- 适用：流行病与公共卫生史、哀悼心理学、哥特文学与建筑史、鸦科行为学、早期摄影史；不适用：明快甜美与现代都市题材。

## 二、复刻钥匙

1. 黑占半幅＋珠宝色织物＋鎏金框线的色彩制度。
2. 烛台暖主光＋月光冷补光的双色温 chiaroscuro，明暗比可达 6:1。
3. 哀悼符号词库：黑纱蕾丝／乌鸦／干玫瑰／怀表／胸针肖像。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #141114 | ink black | 墨黑底，占画面一半以上 |
| 主色 | #E5DCC8 | ivory lace | 蕾丝象牙：唯一亮色，用量如首饰 |
| 次色 | #5C1F26 | deep burgundy | 深酒红天鹅绒 |
| 强调一 | #A88542 | antique gold | 古董鎏金框线 |
| 强调二 | #46305C | royal purple | 御紫锦缎 |

- 规律：黑与近黑（乌鸦蓝黑 #232A36）占半幅以上；珠宝色只出现在织物上；金色只做框线与烛光反射；蕾丝象牙用量如首饰。

## 四、光线模型

- 模型：烛台暖光主光＋高窗月光冷补光的双色温，明暗比可达 6:1，边缘迅速跌入纯黑；雾夜变体加窗外冷雾轮廓光。
- 英文描述词：candelabra warm key light, cool moonlight fill through tall windows, heavy falloff into black, fog rim light。
- 调色名：mourning-candle-duotone。

## 五、质感与年代伪影

- 天鹅绒锦缎 3 档（velvet & brocade sheen）；蕾丝纱 3 档（black lace veil）；烛烟薄雾 2 档；鎏金氧化 2 档（tarnished gilt）。
- 英文：burgundy velvet, black lace, damask wallpaper, tarnished gold frames, faint candle smoke haze。
- 边缘品质：轮廓向黑暗溶解；年代伪影：鎏金氧化、烛烟沉积、肖像褪色。

## 六、画幅与构图律

- 画幅：高窄竖幅或 4:5，强调尖拱与垂坠织物。
- 对称庄园立面与长廊；烛台/干花作前景框；肖像式正面凝视构图。
- 乌鸦、怀表、旧镜作为视线锚点；人与物的剪影强调纵向瘦长。

## 七、图形与材质语言

- 哥特尖拱、枝形烛台的分叉曲线、蕾丝网眼与锦缎缠枝图案。
- 材质隐喻：天鹅绒、锦缎、黑纱、锻铁、氧化鎏金——一切华丽都在暗处发光。

## 八、媒介宣称

- mediumClaim：cinematic still, candlelit interior photography with velvet, lace and faint smoke haze。
- 表面处理：织物哑光＋鎏金点状反射，禁塑料高光与廉价道具感。

## 九、字体图文

- 标题：思源宋体 Heavy（Didot 哀悼衬线气质）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以蕾丝象牙色排版，标题用高对比衬线。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "victorian gothic aesthetic, a candlelit manor parlor draped in black lace and burgundy velvet, ornate candelabra, a raven perched on a tarnished gilt frame, mourning portraits and dried roses, palette of ink black #141114, deep burgundy #5C1F26, royal purple #46305C, antique gold #A88542 and ivory lace #E5DCC8, heavy chiaroscuro with cool moonlight through tall arched windows, brocade and damask textures, wrought iron details, solemn romantic gloom, symmetrical gothic composition, faint candle smoke haze, elegant morbid opulence"
- 负面短语："no bright daylight, no pastel cuteness, no modern furniture, no neon glow, no gore, no cheap halloween props, no cartoon style, no clean minimalism, no saturated primary colors, no text, no watermark"
- 色板行："Palette: ink black #141114, deep burgundy #5C1F26, royal purple #46305C, antique gold #A88542, ivory lace #E5DCC8, raven blue-black #232A36"
- 冲突禁词：bright daylight / pastel / neon / halloween props / gore / minimalism。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：哀悼仪仗派——power1.inOut 极缓匀整，如黑纱在无风室内垂落。
- 入场：ent-mask-reveal 如掀开黑纱、ent-blur-focus 烛光中浮现；强调：emp-accent-pulse 金框微光、emp-moving-hold 凝视静帧。
- 转场：trn-dip-black 如熄灭一支蜡烛、trn-defocus-dissolve 虚焦叠化；运镜：cam-push-in 极缓推向肖像。
- 氛围：amb-glow-pulse 烛焰摇曳、amb-float-drift 烛烟漂移；禁忌：快速剪切、弹性节奏、欢快摇摆。

## 十二、禁止项与验收清单

- 禁止血腥恐怖道具；禁止明亮天光大平光；禁止塑料感万圣节廉价符号；禁止黑色占比低于四成。
- [ ] 1. 黑与近黑占比过半，亮色仅蕾丝象牙如首饰点缀。
- [ ] 2. 双色温成立：烛光暖主光＋月光冷补光。
- [ ] 3. 珠宝色只落在织物上，金色只做框线与反射。
- [ ] 4. 哀悼符号至少出现两种（乌鸦/黑纱/干玫瑰/怀表）。
- [ ] 5. 并排缩略图与已验收帧同属一座「哀悼庄园」。
`,
    builtIn: true,
  },
  {
    id: 'net-rococo-revival',
    name: '洛可可复兴',
    nameEn: 'Royalcore Rococo Revival',
    category: '网络美学',
    description:
      '粉彩壁板与鎏金涡卷的凡尔赛沙龙：马卡龙甜点塔立在瓷器与丝绸之间，天花板上有丘比特壁画。粉彩三件套加奶油白底加鎏金细线，rocaille C/S 涡卷统治一切边缘，均匀天光下的甜美享乐剧场。',
    suitableFor: '法国大革命前夜的社会史、糖与全球贸易史、瓷器工艺与材料学、装饰艺术史、财富不平等与消费心理学',
    palette: {
      bg: '#F7F1E3',
      primary: '#C9A250',
      secondary: '#F2CFC9',
      accent: ['#AECFE3', '#C4D9C0'],
    },
    fonts: { display: '方正清刻本悦宋 / 思源宋体 Medium（法式沙龙衬线）', body: '思源宋体 Light' },
    mood: ['甜美', '轻盈', '享乐', '剧场感'],
    forbidden: [
      '禁止重阴影与低调布光（洛可可拒绝忧郁）',
      '禁止直线锐角家具',
      '禁止大面积金色（金只做细线，否则变巴洛克）',
      '禁止大地色与做旧灰调',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '沙龙圆舞派：back.out(1.2) 轻俏过冲，如缎带打卷收尾，圆润无锐利急停',
      entranceStyle: '弹性缩放（ent-pop-scale）如甜点上桌 + 遮罩揭示（ent-mask-reveal）镜框开幕',
      transitionStyle: '装饰遮罩擦除（trn-wipe-mask）沿涡卷曲线换幕 + 整屏横移（trn-push）',
      notes:
        '道具群用 cho-stagger-cascade 如糖塔层层亮相；强调 emp-squash-pop 果冻感轻弹与 emp-highlight-sweep 鎏金扫光；运镜 cam-pan 优雅横摇；禁止沉重缓慢与直线机械运动',
    },
    mediumClaim: 'painterly cinematic still, pastel salon photography with porcelain glaze and gilded stucco detail',
    texture: {
      heroTexture: '鎏金 rocaille 浮雕（gilded rocaille stucco）',
      secondary: ['瓷釉（porcelain glaze）', '糖霜光泽（sugar icing sheen）', '丝绸塔夫绸（silk taffeta）'],
      grainLevel: 0,
      grainPromptWord: '',
      edgeQuality: '圆润无锐角，C/S 涡卷统治一切边缘',
      agingLevel: 'none——宫廷永远崭新明亮',
    },
    lighting: {
      model: '高大法式落地窗柔化天光均匀铺满沙龙（soft diffused daylight），粉彩墙面互相反弹补光，鎏金处点状闪光',
      shadow: '无重阴影，暗部也是灰粉',
      gradeName: 'pastel-salon-airy',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'rococo revival royalcore aesthetic, a pastel Versailles salon with gilded rocaille scrollwork, ornate mirrors and a tower of pastries and macarons, palette of powder pink #F2CFC9, sky blue #AECFE3, almond green #C4D9C0, cream #F7F1E3 and gilt gold #C9A250, soft diffused daylight from tall french windows, porcelain figurines, silk taffeta and sugar icing sheen, cherub ceiling fresco, playful aristocratic whimsy, asymmetrical shell curves over symmetrical paneling, delicate ornamental abundance, painterly softness',
      negativePrompt:
        'no dark moody shadows, no minimalism, no modern furniture, no muted earth tones, no grunge texture, no neon colors, no brutalist geometry, no gothic gloom, no clutter of modern objects, no text, no watermark',
      paletteLine:
        'Palette: powder pink #F2CFC9, sky blue #AECFE3, almond green #C4D9C0, cream #F7F1E3, gilt gold #C9A250, porcelain lavender #D9C9E3',
      bannedWords: ['dark moody shadows', 'minimalism', 'earth tones', 'grunge', 'neon', 'gothic gloom'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F1E3',
        '--primary': '#C9A250',
        '--secondary': '#F2CFC9',
        '--accent': '#AECFE3',
        '--accent-2': '#C4D9C0',
      },
      grainOverlayOpacity: 0.03,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：洛可可复兴（net-rococo-revival）v1.0

## 一、风格宣言

- 第一眼感觉：粉彩壁板与鎏金涡卷的沙龙里，一座马卡龙甜点塔立在瓷器与丝绸之间，天花板上有丘比特壁画。
- 来源考证：Royalcore 是 Aesthetics Wiki 收录的欧洲宫廷视觉部落总称（词条：[Royalcore](https://aesthetics.fandom.com/wiki/Royalcore)），其 18 世纪法式分支直接引用洛可可——1730 年代巴黎沙龙艺术，粉彩＋rocaille 贝壳涡卷＋鎏金（词条：[Rococo](https://aesthetics.fandom.com/wiki/Rococo)）。视觉圣经是索菲亚·科波拉《绝代艳后》与《布里奇顿》。热度：Pinterest Predicts 2025 官方趋势报告收录 Rococo Revival——rococo outfit 搜索 +5465%、rococo party +140%、rococo wedding +95%；Gen Z 以其对抗极简倦怠，与 coquette 部落合流，2025-2026 持续升温。
- 一句话 DNA：凡尔赛的下午茶——粉彩三件套、鎏金细线、涡卷统治边缘。
- 温度与性格：暖｜甜美、轻盈、享乐的剧场感。
- 适用：大革命前夜社会史、糖与贸易史、瓷器工艺、装饰艺术史、消费心理学；不适用：忧郁暗调与粗粝纪实题材。

## 二、复刻钥匙

1. 粉彩三色（粉/蓝/绿）＋奶油白底＋鎏金细线的色彩公式。
2. rocaille C/S 涡卷统治一切边缘轮廓，圆润无锐角。
3. 沙龙均匀天光＋瓷器甜点静物词库（甜点塔/瓷偶/塔夫绸）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F1E3 | cream | 奶油白壁板底 |
| 主色 | #C9A250 | gilt gold | 鎏金细线与文字压秤 |
| 次色 | #F2CFC9 | powder pink | 粉粉红主色块 |
| 强调一 | #AECFE3 | sky blue | 天空蓝缎带 |
| 强调二 | #C4D9C0 | almond green | 杏仁绿壁板 |

- 规律：粉彩三件套（粉/蓝/绿）互相调换主次；瓷薰衣草 #D9C9E3 作辅助；无深色阴影，暗部也是灰粉；金色永远是线脚与浮雕高光，不做大面积。

## 四、光线模型

- 模型：高大法式落地窗的柔化天光均匀铺满沙龙，粉彩墙面互相反弹补光，鎏金处点状闪光；无重阴影。
- 英文描述词：soft diffused daylight from tall french windows, pastel bounce fill, even cheerful salon light, golden sparkle on gilt edges。
- 调色名：pastel-salon-airy。

## 五、质感与年代伪影

- 鎏金浮雕 3 档（gilded rocaille stucco）；瓷釉 2 档（porcelain glaze）；糖霜光泽 2 档（sugar icing sheen）；丝绸塔夫绸 2 档。
- 英文：gilded scrollwork, porcelain glaze, silk taffeta, sugar icing, pastel painted paneling。
- 边缘品质：圆润无锐角；年代伪影：无——宫廷永远崭新明亮。

## 六、画幅与构图律

- 画幅：4:3 或 1:1 沙龙镜框画幅。
- 华丽镜框/门框内取景；甜点塔与瓷器的金字塔静物；壁板对称＋涡卷细节不对称的双层秩序。
- 浅景深柔焦；俯拍宴会桌面；一屏一个甜点主角。

## 七、图形与材质语言

- C 形 S 形 rocaille 涡卷统治一切边缘；不对称贝壳卷草嵌在对称壁板框架内。
- 瓷器曲线、缎带弧线、甜点的层叠圆台；材质隐喻：瓷釉、糖霜、塔夫绸、鎏金石膏——甜点与建筑共享同一种光泽。

## 八、媒介宣称

- mediumClaim：painterly cinematic still, pastel salon photography with porcelain glaze and gilded stucco detail。
- 表面处理：瓷釉与糖霜的柔光泽，禁哑光做旧与粗糙颗粒。

## 九、字体图文

- 标题：方正清刻本悦宋 / 思源宋体 Medium（法式沙龙衬线）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以鎏金色细衬线排版，可配涡卷分隔饰线。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "rococo revival royalcore aesthetic, a pastel Versailles salon with gilded rocaille scrollwork, ornate mirrors and a tower of pastries and macarons, palette of powder pink #F2CFC9, sky blue #AECFE3, almond green #C4D9C0, cream #F7F1E3 and gilt gold #C9A250, soft diffused daylight from tall french windows, porcelain figurines, silk taffeta and sugar icing sheen, cherub ceiling fresco, playful aristocratic whimsy, asymmetrical shell curves over symmetrical paneling, delicate ornamental abundance, painterly softness"
- 负面短语："no dark moody shadows, no minimalism, no modern furniture, no muted earth tones, no grunge texture, no neon colors, no brutalist geometry, no gothic gloom, no clutter of modern objects, no text, no watermark"
- 色板行："Palette: powder pink #F2CFC9, sky blue #AECFE3, almond green #C4D9C0, cream #F7F1E3, gilt gold #C9A250, porcelain lavender #D9C9E3"
- 冲突禁词：dark moody shadows / minimalism / earth tones / grunge / neon / gothic gloom。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：沙龙圆舞派——back.out(1.2) 轻俏过冲，如缎带打卷收尾。
- 入场：ent-pop-scale 如甜点上桌、ent-mask-reveal 镜框开幕；强调：emp-squash-pop 果冻轻弹、emp-highlight-sweep 鎏金扫光。
- 转场：trn-wipe-mask 沿涡卷曲线擦除、trn-push 整屏横移；编排：cho-stagger-cascade 如糖塔层层亮相；运镜：cam-pan 优雅横摇。
- 禁忌：沉重缓慢、直线机械运动、暗场压抑转场。

## 十二、禁止项与验收清单

- 禁止重阴影与低调布光；禁止直线锐角家具；禁止大面积金色；禁止大地色与做旧灰调。
- [ ] 1. 吸管抽查亮暗部均为粉彩或灰粉，无深黑阴影。
- [ ] 2. 金色仅出现在线脚与浮雕高光，无大面积铺金。
- [ ] 3. 一切边缘圆润，可见 C/S 涡卷母题。
- [ ] 4. 光照均匀明快，鎏金处有点状闪光。
- [ ] 5. 并排缩略图与已验收帧同属一间「粉彩沙龙」。
`,
    builtIn: true,
  },
  {
    id: 'net-cottagecore',
    name: '田园牧歌',
    nameEn: 'Cottagecore',
    category: '网络美学',
    description:
      '野花草甸上的红白格纹野餐布，柳篮里是酸面包与蜂蜜陶罐，远处石砌农舍爬满蔷薇。金色时刻柔焦逆光加雾状 bloom，奶油底暖三角色域被阳光晒褪一成，治愈慢活的手作田园。',
    suitableFor: '传粉生态与蜜蜂、发酵与烘焙化学、物候与季节、农业史与可持续生活、植物学入门、食物供应链',
    palette: {
      bg: '#F5EEDD',
      primary: '#7C9A5C',
      secondary: '#E9C46A',
      accent: ['#B5493A', '#C98D3F'],
    },
    fonts: { display: '方正楷体 / 思源宋体 Medium（手写信笺温度）', body: '思源黑体 Light' },
    mood: ['治愈', '慢活', '手作', '踏实'],
    forbidden: [
      '禁止现代科技与塑料制品入画',
      '禁止冷调阴天（永远的仲夏午后）',
      '禁止极简留白（丰盛的手作密度即安全感）',
      '禁止过饱和糖果色（会滑向卡通）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '午后微风派：sine.inOut 柔和起收，如晾晒的亚麻布轻轻摆动，无急促动作',
      entranceStyle: '轻缓上浮（ent-rise）如面包出炉 + 方向滑入（ent-slide-fade）如铺开野餐布',
      transitionStyle: '虚焦叠化（trn-defocus-dissolve）+ 色彩延续换景（trn-color-carry）以蜂蜜金串场',
      notes:
        '道具群 cho-stagger-list 如逐一摆上野餐布；氛围层 amb-float-drift 花粉光斑漂浮、amb-breathing 微风呼吸；强调 emp-moving-hold 静物微动、emp-pulse 蜂蜜罐轻颤；禁止机械精确运动与快速剪切',
    },
    mediumClaim: 'lifestyle photography, golden-hour 35mm film photo with soft grain and haze bloom',
    texture: {
      heroTexture: '亚麻与格纹布织纹（linen & gingham weave）',
      secondary: ['陶釉（glazed ceramic）', '蜂蜜光泽（honey glow）', '柳编（wicker weave）'],
      grainLevel: 1,
      grainPromptWord: 'soft photographic grain',
      edgeQuality: '圆润手作轮廓，柔焦软边，无锐利直线',
      agingLevel: '轻度——颜色如被阳光晒褪一成，物件有手作使用感',
    },
    lighting: {
      model: '金色时刻低角度阳光＋雾状 bloom 光晕（golden-hour sunlight, soft haze bloom），树叶间洒下斑驳光点',
      shadow: '影子被逆光柔化成暖边，无硬影',
      gradeName: 'honey-hour-bloom',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cottagecore aesthetic, a wildflower meadow picnic on a red gingham blanket with honey jars, fresh sourdough bread and a wicker basket, a stone cottage with climbing roses in the distance, palette of cream #F5EEDD, meadow green #7C9A5C, butter yellow #E9C46A, honey amber #C98D3F and gingham red #B5493A, golden-hour sunlight with soft haze bloom, linen textures and glazed ceramics, bees and butterflies, gentle pastoral nostalgia, cozy handmade simplicity, soft photographic grain, warm idyllic countryside mood',
      negativePrompt:
        'no city skyline, no modern technology, no neon colors, no dark horror mood, no plastic objects, no harsh studio light, no minimalist emptiness, no winter gloom, no cars or asphalt, no text, no watermark',
      paletteLine:
        'Palette: cream linen #F5EEDD, meadow green #7C9A5C, butter yellow #E9C46A, honey amber #C98D3F, gingham red #B5493A, clay brown #8A6A4F',
      bannedWords: ['city skyline', 'neon', 'plastic', 'harsh studio light', 'winter gloom', 'modern technology'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5EEDD',
        '--primary': '#7C9A5C',
        '--secondary': '#E9C46A',
        '--accent': '#B5493A',
        '--accent-2': '#C98D3F',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.08,
    },
    design: `# DESIGN：田园牧歌（net-cottagecore）v1.0

## 一、风格宣言

- 第一眼感觉：野花草甸上铺着红白格纹野餐布，柳篮里是酸面包与蜂蜜陶罐，远处石砌农舍爬满蔷薇，一切都被午后金光晒得暖洋洋。
- 来源考证：2018-04-25 Tumblr 用户 gardengnomeprince 发布最早的 cottagecore moodboard，浪漫化欧洲乡村自给生活；2020 疫情隔离期爆发——Tumblr 标签三个月 +153%、点赞 +500%，Taylor Swift《folklore》将其主流化（NPR、BBC 专题）。词条：[Aesthetics Wiki – Cottagecore](https://aesthetics.fandom.com/wiki/Cottagecore)、[Wikipedia – Cottagecore](https://en.wikipedia.org/wiki/Cottagecore)。热度：2025-2026 仍是 Pinterest 稳定大类并持续细分（dark cottagecore、grandmacore、farmcore），Wikipedia 定性为持续性生活方式运动；小红书「田园风/林间野餐」部落与其直接同构。
- 一句话 DNA：逃回外婆的花园——金色时刻柔焦、格纹蜂蜜词库、颜色晒褪一成。
- 温度与性格：暖｜治愈、慢活、手作的踏实感。
- 适用：传粉生态、发酵烘焙化学、物候季节、农业史、植物学、食物供应链；不适用：都市科技与冷峻严肃题材。

## 二、复刻钥匙

1. 金色时刻柔焦逆光＋雾状 bloom 光晕。
2. 道具词库：格纹布／蜂蜜罐／酸面包／柳篮／野花束／陶罐。
3. 奶油底暖三角色域（奶油＋草甸绿＋蜂蜜黄），颜色统一「晒褪一成」。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5EEDD | cream linen | 奶油亚麻底 |
| 主色 | #7C9A5C | meadow green | 草甸绿主色 |
| 次色 | #E9C46A | butter yellow | 黄油黄色块 |
| 强调一 | #B5493A | gingham red | 格纹红与浆果点缀 |
| 强调二 | #C98D3F | honey amber | 蜂蜜琥珀 |

- 规律：奶油底＋草甸绿＋蜂蜜黄构成暖三角；陶土褐 #8A6A4F 作辅助深色；红色只做格纹与浆果点缀；高明度中低饱和，绝无荧光。

## 四、光线模型

- 模型：金色时刻低角度阳光＋雾状 bloom 光晕，树叶间洒下斑驳光点，主体常带暖逆光边。
- 英文描述词：golden-hour sunlight, soft haze bloom, dappled light through leaves, warm backlight rim。
- 调色名：honey-hour-bloom。

## 五、质感与年代伪影

- 亚麻布纹 2 档（linen & gingham weave）；陶釉 2 档（glazed ceramic）；蜂蜜光泽 1 档；柔焦颗粒 1 档（soft photographic grain）。
- 英文：linen texture, gingham cloth, glazed pottery, honey glow, wicker weave, soft grain。
- 边缘品质：圆润手作轮廓、柔焦软边；年代伪影：无做旧滤镜，仅阳光晒褪感。

## 六、画幅与构图律

- 画幅：3:2 生活方式摄影画幅。
- 野餐布俯拍平铺；门框/窗框取景望向花园；篮子与食物特写静物；低机位没入草甸。
- 人物（若有）总在劳作或采摘、不看镜头；丰盛的手作密度即安全感。

## 七、图形与材质语言

- 圆润手作形状（陶罐、面包、柳编）；格纹与碎花图案做面；藤蔓与蔷薇弧线攀爬。
- 无锐利直线与机械几何；材质隐喻：亚麻、陶土、蜂蜜、柳条、木柄工具。

## 八、媒介宣称

- mediumClaim：lifestyle photography, golden-hour 35mm film photo with soft grain and haze bloom。
- 表面处理：亚麻哑光＋陶釉柔光，禁塑料高光与数码锐化。

## 九、字体图文

- 标题：方正楷体 / 思源宋体 Medium（手写信笺温度）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以陶土褐排版，可配手绘花枝饰角。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cottagecore aesthetic, a wildflower meadow picnic on a red gingham blanket with honey jars, fresh sourdough bread and a wicker basket, a stone cottage with climbing roses in the distance, palette of cream #F5EEDD, meadow green #7C9A5C, butter yellow #E9C46A, honey amber #C98D3F and gingham red #B5493A, golden-hour sunlight with soft haze bloom, linen textures and glazed ceramics, bees and butterflies, gentle pastoral nostalgia, cozy handmade simplicity, soft photographic grain, warm idyllic countryside mood"
- 负面短语："no city skyline, no modern technology, no neon colors, no dark horror mood, no plastic objects, no harsh studio light, no minimalist emptiness, no winter gloom, no cars or asphalt, no text, no watermark"
- 色板行："Palette: cream linen #F5EEDD, meadow green #7C9A5C, butter yellow #E9C46A, honey amber #C98D3F, gingham red #B5493A, clay brown #8A6A4F"
- 冲突禁词：city skyline / neon / plastic / harsh studio light / winter gloom / modern technology。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：午后微风派——sine.inOut 柔和起收，如晾晒的亚麻布轻摆。
- 入场：ent-rise 如面包出炉、ent-slide-fade 如铺开野餐布；强调：emp-moving-hold 静物微动、emp-pulse 蜂蜜罐轻颤。
- 转场：trn-defocus-dissolve 柔焦叠化、trn-color-carry 以蜂蜜金串场；编排：cho-stagger-list 逐一摆上野餐布。
- 氛围：amb-float-drift 花粉光斑漂浮、amb-breathing 微风呼吸；禁忌：机械精确运动、快速剪切、冷色闪切。

## 十二、禁止项与验收清单

- 禁止现代科技与塑料制品；禁止冷调阴天；禁止极简留白；禁止过饱和糖果色。
- [ ] 1. 光线为金色时刻低角度暖光，主体带暖逆光边。
- [ ] 2. 道具全部属于田园词库，无塑料与电子产品穿帮。
- [ ] 3. 吸管抽查 3 处颜色均高明度中低饱和，如被晒褪一成。
- [ ] 4. 画面有手作密度，无极简空旷。
- [ ] 5. 并排缩略图与已验收帧同属一片「外婆的花园」。
`,
    builtIn: true,
  },
  {
    id: 'net-fairycore-glade',
    name: '仙女环蘑菇林',
    nameEn: 'Fairycore Mushroom Glade',
    category: '网络美学',
    description:
      '金色光尘漂浮的林间空地，红伞白点蘑菇围成仙女环，苔藓石上停着一对虹彩薄翅。蘑菇视角微距低机位加极浅景深，闪粉光尘与翅膀虹彩的双层发光，蹲下来才能看见的魔法小世界。',
    suitableFor: '真菌学与菌丝网络（仙女环的真实成因）、生物发光原理、苔藓与微生态、昆虫传粉与拟态、民俗学中的自然想象',
    palette: {
      bg: '#F7F0DD',
      primary: '#7FA05C',
      secondary: '#EFC3CE',
      accent: ['#DCB55C', '#C4574A'],
    },
    fonts: { display: '方正准圆 / 思源黑体 Light（纤巧圆润童话感）', body: '思源黑体 ExtraLight' },
    mood: ['梦幻', '纤巧', '魔法治愈', '微观'],
    forbidden: [
      '禁止夜景冷蓝主调（那是 Ori 的领地，本条是暖金日光）',
      '禁止硬边锐利轮廓（柔焦即体温）',
      '禁止画面无发光元素（微光是身份证）',
      '禁止大场景广角（必须微距小世界）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '光尘悬浮派：sine.inOut 缓飘，元素如光尘般无重量，落位后仍轻微浮动',
      entranceStyle: '虚焦聚现（ent-blur-focus）从柔焦中显影 + 轻缓上浮（ent-rise）如光点升起',
      transitionStyle: '虚焦叠化（trn-defocus-dissolve）+ 穿越放大（trn-zoom-through）钻进蘑菇环微观世界',
      notes:
        '氛围层 amb-glow-pulse 微光呼吸与 amb-float-drift 光尘漂浮常开；强调 emp-accent-pulse 发光点脉动、emp-pulse 翅膀轻颤；运镜 cam-push-focus 微距移焦；禁止硬边快切与大幅度机位运动',
    },
    mediumClaim: 'macro photography with dreamy soft focus, glitter bokeh and bioluminescent glow',
    texture: {
      heroTexture: '悬浮微光颗粒与闪粉光斑（floating light motes, glitter bokeh）',
      secondary: ['露珠（dew drops）', '苔藓绒（moss velvet）', '翅膀虹彩膜（iridescent membrane）'],
      grainLevel: 1,
      grainPromptWord: 'glitter bokeh, soft bloom',
      edgeQuality: '一切硬边被浅景深与柔焦溶化',
      agingLevel: 'none——微观世界永远新鲜带露',
    },
    lighting: {
      model: '树冠间洒落的金色时刻斑驳光＋主体微弱生物发光（dappled golden-hour glow, soft bioluminescent accents），翅膀逆光透亮',
      shadow: '柔焦浅影，光尘在光柱中悬浮',
      gradeName: 'fairy-dust-glow',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'fairycore aesthetic, an enchanted forest glade with a fairy ring of red-capped mushrooms, glowing light motes and iridescent fairy wings, moss covered stones and dew drops, palette of moss green #7FA05C, petal pink #EFC3CE, cream #F7F0DD, warm gold #DCB55C and lavender #C3B3DC, dappled golden light with soft bioluminescent glow, glitter bokeh, macro low-angle view from mushroom height, delicate whimsical magic, dreamy soft focus, tiny sparkling details, gentle ethereal woodland fantasy',
      negativePrompt:
        'no dark horror forest, no gothic gloom, no saturated neon, no hard vector edges, no modern objects, no city elements, no harsh shadows, no muddy colors, no scary creatures, no text, no watermark',
      paletteLine:
        'Palette: moss green #7FA05C, petal pink #EFC3CE, cream #F7F0DD, warm gold #DCB55C, lavender #C3B3DC, mushroom red #C4574A',
      bannedWords: ['dark horror forest', 'neon', 'hard vector edges', 'harsh shadows', 'muddy colors', 'gothic gloom'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F0DD',
        '--primary': '#7FA05C',
        '--secondary': '#EFC3CE',
        '--accent': '#DCB55C',
        '--accent-2': '#C4574A',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0.12,
    },
    design: `# DESIGN：仙女环蘑菇林（net-fairycore-glade）v1.0

## 一、风格宣言

- 第一眼感觉：金色光尘漂浮的林间空地，一圈红伞白点蘑菇围成仙女环，苔藓石上停着一对虹彩薄翅，一切都在柔焦里微微发光。
- 来源考证：Fairycore（又名 Faecore）2010 年代末成型、2020 年代初在 TikTok/Instagram/Pinterest 爆发的部落，浪漫化仙子与自然精灵神话：蘑菇环、虹彩翅膀、露珠苔藓、「皮克斯尘」闪粉。词条：[Aesthetics Wiki – Fairycore](https://aesthetics.fandom.com/wiki/Fairycore)。热度：2024 Met Gala「The Garden of Time」主题被 Teen Vogue 定名为 fairycore 时刻（Ariana Grande、Karol G、Felix 造型）；21Oak 等家居媒体确认其为 Pinterest/TikTok 持续热门的居家装饰类目；与 #WitchTok、fairy grunge 等子部落互相导流，2024-2026 热度稳定。
- 一句话 DNA：蹲下来才能看见的小世界——微距低机位、双层发光、粉彩土色域。
- 温度与性格：暖｜梦幻、纤巧、魔法治愈。
- 适用：真菌学与菌丝网络、生物发光原理、苔藓微生态、昆虫传粉与拟态、民俗学自然想象；不适用：宏大叙事与冷峻科技题材。

## 二、复刻钥匙

1. 蘑菇视角微距低机位＋极浅景深。
2. 闪粉光尘＋翅膀虹彩的双层发光系统。
3. 苔绿×花瓣粉调奶白的粉彩土色域，蘑菇红是唯一高饱和点缀。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F0DD | cream | 奶白柔焦底 |
| 主色 | #7FA05C | moss green | 苔绿主色 |
| 次色 | #EFC3CE | petal pink | 花瓣粉色块 |
| 强调一 | #DCB55C | warm gold | 暖金光尘（只作光斑光尘） |
| 强调二 | #C4574A | mushroom red | 蘑菇红：唯一高饱和点缀 |

- 规律：苔绿×花瓣粉的互补对都调入奶白降饱和；金色只以光斑光尘形式存在、不做物体色；薰衣草 #C3B3DC 只做阴影偏色。

## 四、光线模型

- 模型：树冠间洒落的金色时刻斑驳光＋主体自带的微弱生物发光，翅膀逆光透亮，光尘在光柱中悬浮。
- 英文描述词：dappled golden-hour glow, soft bioluminescent accents, backlit translucent wings, floating dust motes in light shafts。
- 调色名：fairy-dust-glow。

## 五、质感与年代伪影

- 微光颗粒 3 档（floating light motes, glitter bokeh）；露珠 2 档（dew drops）；苔藓绒 2 档（moss velvet）；翅膀虹彩 2 档（iridescent membrane）。
- 英文：iridescent fairy wings, dew drops, moss velvet, glitter bokeh, soft bloom。
- 边缘品质：一切硬边被浅景深与柔焦溶化；年代伪影：无——微观世界永远新鲜带露。

## 六、画幅与构图律

- 画幅：4:5 或 1:1 微距画幅。
- 蘑菇视角的微距低机位；圆形仙女环做画面中心；前景光斑与草叶虚化包边。
- 极浅景深；主体小而居中、被环境温柔包裹。

## 七、图形与材质语言

- 微距圆形家族（蘑菇伞盖/露珠/光斑 bokeh）；翅膀翅脉的极细线；藤蔓螺旋卷须。
- 材质隐喻：苔藓绒、露珠、虹彩膜、闪粉——一切质感都会反光或透光。

## 八、媒介宣称

- mediumClaim：macro photography with dreamy soft focus, glitter bokeh and bioluminescent glow。
- 表面处理：柔焦发光面，禁硬边锐利与哑光粗糙。

## 九、字体图文

- 标题：方正准圆 / 思源黑体 Light（纤巧圆润童话感）；正文：思源黑体 ExtraLight。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以苔绿排版并可带微光辉散。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "fairycore aesthetic, an enchanted forest glade with a fairy ring of red-capped mushrooms, glowing light motes and iridescent fairy wings, moss covered stones and dew drops, palette of moss green #7FA05C, petal pink #EFC3CE, cream #F7F0DD, warm gold #DCB55C and lavender #C3B3DC, dappled golden light with soft bioluminescent glow, glitter bokeh, macro low-angle view from mushroom height, delicate whimsical magic, dreamy soft focus, tiny sparkling details, gentle ethereal woodland fantasy"
- 负面短语："no dark horror forest, no gothic gloom, no saturated neon, no hard vector edges, no modern objects, no city elements, no harsh shadows, no muddy colors, no scary creatures, no text, no watermark"
- 色板行："Palette: moss green #7FA05C, petal pink #EFC3CE, cream #F7F0DD, warm gold #DCB55C, lavender #C3B3DC, mushroom red #C4574A"
- 冲突禁词：dark horror forest / neon / hard vector edges / harsh shadows / muddy colors / gothic gloom。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：光尘悬浮派——sine.inOut 缓飘，元素如光尘般无重量，落位后仍轻微浮动。
- 入场：ent-blur-focus 从柔焦中显影、ent-rise 如光点升起；强调：emp-accent-pulse 发光点脉动、emp-pulse 翅膀轻颤。
- 转场：trn-defocus-dissolve 柔焦叠化、trn-zoom-through 钻进蘑菇环微观世界；运镜：cam-push-focus 微距移焦。
- 氛围：amb-glow-pulse 微光呼吸、amb-float-drift 光尘漂浮常开；禁忌：硬边快切、大幅机位运动、冷蓝夜景调。

## 十二、禁止项与验收清单

- 禁止夜景冷蓝主调；禁止硬边锐利轮廓；禁止画面无发光元素；禁止大场景广角。
- [ ] 1. 机位为微距低机位，景深极浅。
- [ ] 2. 画面至少有两层发光：光尘光斑＋翅膀/菌褶微光。
- [ ] 3. 吸管抽查主色均为调入奶白的粉彩土色，蘑菇红仅点缀。
- [ ] 4. 光线为暖金斑驳日光，无冷蓝夜景。
- [ ] 5. 并排缩略图与已验收帧同属一个「仙女环小世界」。
`,
    builtIn: true,
  },
  {
    id: 'net-liminal-space',
    name: '阈限空间',
    nameEn: 'Liminal Space',
    category: '网络美学',
    description:
      '荧光灯均匀照亮的无人黄墙走廊，旧地毯延伸向尽头——熟悉得不对劲。荧光无影平光带绿黄偏色，一点透视对称加绝对水平垂直，业余快照颗粒里凝固的过渡空间，空寂而低烈度的不安。',
    suitableFor: '记忆与似曾相识（déjà vu 神经机制）、空间认知与恐怖谷心理学、人类学「阈限性」概念、城市规划与公共空间、疫情社会学',
    palette: {
      bg: '#C8B560',
      primary: '#4A4E58',
      secondary: '#EAF0E8',
      accent: ['#A89044', '#6FA8A4'],
    },
    fonts: { display: '思源黑体 Regular（物业标识牌的匿名感，Arial 气质）', body: '思源黑体 Light' },
    mood: ['空寂', '怀旧', '低烈度不安', '熟悉得不对劲'],
    forbidden: [
      '禁止人物与实体怪物入画（威胁必须缺席才成立）',
      '禁止电影级布光与调色（业余平光即真实感）',
      '禁止饱和强调色',
      '禁止倾斜构图与荷兰角（水平垂直的死板正是不安来源）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '监控凝视派：linear 匀速或完全静止，无缓动人格——运动本身要显得无人操作',
      entranceStyle: '极简淡入（ent-slide-fade 位移趋零）如监控画面切换，无表演性入场',
      transitionStyle: '硬切（trn-hard-cut）如翻看快照相册 + 沉入黑场（trn-dip-black），禁一切叠化修饰',
      notes:
        '运镜仅 cam-push-in 极慢匀速推向走廊尽头（如无人推车）；氛围层 amb-glow-pulse 模拟荧光灯轻微频闪；强调 emp-moving-hold 长时间静帧；禁止戏剧化运镜、斜向运动与节奏感剪辑',
    },
    mediumClaim: 'amateur snapshot photography, flat fluorescent-lit photo with slight grain, photorealistic',
    texture: {
      heroTexture: '荧光灯泛光下的黄化墙纸与旧地毯（fluorescent glare, dated carpet）',
      secondary: ['瓷砖釉面反光（glossy ceramic tiles）', '吊顶格栅', '业余快照轻微模糊'],
      grainLevel: 2,
      grainPromptWord: 'amateur flash-photo grain',
      edgeQuality: '建筑直线与网格锐利死板，绝对水平垂直',
      agingLevel: '中度——90s-00s 建材自然老化（黄变、磨损），非做旧滤镜',
    },
    lighting: {
      model: '吸顶荧光灯的均匀平光（flat even fluorescent lighting, shadowless），整体绿黄偏色；变体为业余闪光灯直打',
      shadow: '无影或仅极弱漫射影——无影平光即语法',
      gradeName: 'fluorescent-flat-cast',
    },
    eraArtifacts: ['90s-00s 建材（黄化墙纸/旧地毯/吊顶格栅）', '业余快照颗粒与轻微模糊', '4:3 或 3:2 业余相机画幅感'],
    promptKit: {
      styleSuffix:
        'liminal space aesthetic, an empty windowless corridor with yellowed wallpaper and worn mono-yellow carpet, flat even fluorescent lighting with a faint green cast, no people, palette of dated yellow #C8B560, carpet ochre #A89044, fluorescent white #EAF0E8, pool aqua #6FA8A4 and concrete grey #8B94A3, one-point perspective symmetry, amateur snapshot quality with slight grain, humming ceiling tiles, eerie nostalgic emptiness, a transitional space frozen in time, uncanny familiar dread, late 1990s architecture, photorealistic',
      negativePrompt:
        'no people, no monsters, no gore, no dramatic cinematic lighting, no neon signs, no furniture clutter, no outdoor nature scenery, no shallow depth of field, no color grading stylization, no text, no watermark',
      paletteLine:
        'Palette: dated yellow #C8B560, carpet ochre #A89044, fluorescent white #EAF0E8, pool aqua #6FA8A4, concrete grey #8B94A3, doorway shadow #4A4E58',
      bannedWords: ['people', 'monsters', 'cinematic lighting', 'neon signs', 'shallow depth of field', 'color grading'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C8B560',
        '--primary': '#4A4E58',
        '--secondary': '#EAF0E8',
        '--accent': '#A89044',
        '--accent-2': '#6FA8A4',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.06,
    },
    design: `# DESIGN：阈限空间（net-liminal-space）v1.0

## 一、风格宣言

- 第一眼感觉：荧光灯均匀照亮的无人走廊，黄化的墙纸与旧地毯延伸向尽头——你确定来过这里，但说不出是什么时候。
- 来源考证：2019-05-12 4chan /x/ 版「发一些感觉不对劲的图」帖诞生 Backrooms 创作（黄墙纸空房间＋「noclip 出现实」），阈限空间摄影随之成为部落；2020 疫情令现实公共空间集体空置、热度引爆。词条：[Aesthetics Wiki – Liminal Space](https://aesthetics.fandom.com/wiki/Liminal_Space)、[Wikipedia – Liminal space (aesthetic)](https://en.wikipedia.org/wiki/Liminal_space_%28aesthetic%29)。热度：r/LiminalSpace 超 50 万成员、@SpaceLiminalBot 超 120 万粉、TikTok #liminalspaces 超 20 亿次观看；Kane Pixels《The Backrooms》短片系列数千万播放；东宝《8 号出口》改编电影 2025 上映、A24《Backrooms》长片 2026 上映。
- 一句话 DNA：熟悉得不对劲——荧光无影平光、一点透视空走廊、业余快照颗粒。
- 温度与性格：中性偏冷（荧光灯绿黄偏色）｜空寂、怀旧、低烈度的不安。
- 适用：记忆与似曾相识、空间认知与恐怖谷心理学、人类学阈限性概念（van Gennep/Turner 通过仪式）、城市规划、疫情社会学；不适用：热闹人群与戏剧化叙事题材。

## 二、复刻钥匙

1. 荧光灯无影平光＋绿黄偏色。
2. 一点透视对称＋绝对水平垂直＋空无一人。
3. 90s-00s 建材词库（黄墙纸/旧地毯/吊顶格/瓷砖泳池）与业余快照颗粒。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C8B560 | dated yellow | 黄化墙纸底 |
| 主色 | #4A4E58 | doorway shadow | 门洞阴影深色与文字 |
| 次色 | #EAF0E8 | fluorescent white | 荧光惨白（带绿黄偏色） |
| 强调一 | #A89044 | carpet ochre | 旧地毯赭 |
| 强调二 | #6FA8A4 | pool aqua | 泳池水青（仅泳池变体） |

- 规律：黄化米色统治墙面地毯；荧光白永远带绿黄偏色；混凝土灰蓝 #8B94A3 作辅助；无任何饱和强调色——「画面没有主角」正是语法本体。

## 四、光线模型

- 模型：吸顶荧光灯的均匀平光、无影或仅有极弱漫射影，整体带绿黄色偏；变体为业余闪光灯直打的过曝前景＋暗背景。
- 英文描述词：flat even fluorescent lighting, shadowless diffuse illumination, faint green-yellow cast, occasional harsh camera flash。
- 调色名：fluorescent-flat-cast。

## 五、质感与年代伪影

- 荧光灯泛光 3 档（fluorescent glare）；低清快照颗粒 2 档（amateur snapshot grain, slight blur）；瓷砖釉面反光 2 档；旧地毯纹 1 档。
- 英文：humming fluorescent glare, dated carpet and wallpaper, glossy ceramic tiles, amateur flash-photo grain。
- 边缘品质：建筑直线锐利死板；年代伪影：90s-00s 建材自然老化、业余相机画幅感。

## 六、画幅与构图律

- 画幅：4:3 或 3:2 的业余相机画幅感。
- 一点透视走廊居中对称；广角平视、地平线居中的「监控/房产快照」式取景。
- 空无一人；门洞与转角暗示「画外还有空间」；歪斜即穿帮。

## 七、图形与材质语言

- 建筑直线与网格（吊顶格栅/瓷砖缝/踢脚线/门框）；一点透视汇聚线。
- 绝对的水平与垂直；无有机曲线无装饰；材质隐喻：黄化墙纸、旧地毯、瓷砖釉面、荧光灯罩。

## 八、媒介宣称

- mediumClaim：amateur snapshot photography, flat fluorescent-lit photo with slight grain, photorealistic。
- 表面处理：平淡真实的建材表面，禁电影级调色与风格化滤镜。

## 九、字体图文

- 标题：思源黑体 Regular（物业标识牌的匿名感，Arial 气质）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以门洞阴影色排版，风格克制如公共标识系统。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "liminal space aesthetic, an empty windowless corridor with yellowed wallpaper and worn mono-yellow carpet, flat even fluorescent lighting with a faint green cast, no people, palette of dated yellow #C8B560, carpet ochre #A89044, fluorescent white #EAF0E8, pool aqua #6FA8A4 and concrete grey #8B94A3, one-point perspective symmetry, amateur snapshot quality with slight grain, humming ceiling tiles, eerie nostalgic emptiness, a transitional space frozen in time, uncanny familiar dread, late 1990s architecture, photorealistic"
- 负面短语："no people, no monsters, no gore, no dramatic cinematic lighting, no neon signs, no furniture clutter, no outdoor nature scenery, no shallow depth of field, no color grading stylization, no text, no watermark"
- 色板行："Palette: dated yellow #C8B560, carpet ochre #A89044, fluorescent white #EAF0E8, pool aqua #6FA8A4, concrete grey #8B94A3, doorway shadow #4A4E58"
- 冲突禁词：people / monsters / cinematic lighting / neon signs / shallow depth of field / color grading。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：监控凝视派——linear 匀速或完全静止，运动要显得无人操作。
- 入场：ent-slide-fade（位移趋零的极简淡入）如监控画面切换；强调：emp-moving-hold 长时间静帧。
- 转场：trn-hard-cut 如翻看快照相册、trn-dip-black 黑场；运镜：仅 cam-push-in 极慢匀速推向走廊尽头。
- 氛围：amb-glow-pulse 模拟荧光灯轻微频闪；禁忌：戏剧化运镜、斜向运动、节奏感剪辑、叠化修饰。

## 十二、禁止项与验收清单

- 禁止人物与实体怪物；禁止电影级布光与调色；禁止饱和强调色；禁止倾斜构图与荷兰角。
- [ ] 1. 画面空无一人，无怪物无剧情道具。
- [ ] 2. 光照均匀无影，白色带绿黄偏色。
- [ ] 3. 构图一点透视居中，水平垂直严格。
- [ ] 4. 建材属于 90s-00s 词库，带业余快照颗粒。
- [ ] 5. 并排缩略图与已验收帧同属一段「凝固的过渡空间」。
`,
    builtIn: true,
  },
  {
    id: 'net-weirdcore-dreamcore',
    name: '怪核梦核',
    nameEn: 'Weirdcore Dreamcore',
    category: '网络美学',
    description:
      '一张过曝的低清照片：空旷草坪上立着不通向任何地方的门，天上漂着几只眼睛，角落一行红字。JPEG 压缩噪点加业余剪贴毛边，符号比例失调地拼贴，childhood-gone-wrong 的超现实错位梦逻辑。',
    suitableFor: '梦与睡眠科学、知觉错觉与格式塔心理、解离与现实感丧失（derealization）、JPEG 压缩与数字图像原理、互联网迷因传播学',
    palette: {
      bg: '#E8E3D0',
      primary: '#D93A3A',
      secondary: '#4A66C7',
      accent: ['#7FBF6A', '#8C7BC4'],
    },
    fonts: { display: '宋体 SimSun（系统默认字体的粗暴直压感）', body: '宋体 SimSun / Arial' },
    mood: ['迷失', '超现实', '错位', '低保真'],
    forbidden: [
      '禁止画面精致化（高清锐利即死亡，低保真是本体）',
      '禁止实体恐怖生物与血腥（威胁只能是符号暗示）',
      '禁止 RGB 错位条纹（那是 glitch art 的领地）',
      '禁止文字排版设计感（必须系统默认字体的粗暴直压）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '劣质剪贴派：steps() 阶梯跳变与零缓动直贴，运动故意粗糙如 2000s 幻灯片',
      entranceStyle: '生硬弹现（ent-pop-scale 零缓动直贴）如贴纸拍上画面 + 遮罩揭示（ent-mask-reveal）粗暴开窗',
      transitionStyle: '跳切（trn-jump-cut）+ 硬切（trn-hard-cut）+ 闪白切（trn-flash-cut）如闪光灯炸一下',
      notes:
        '文字用 txt-typewriter-beat 红字逐字敲出与 txt-keyword-pop 关键词突跳；强调 emp-shake 低频抖动与 emp-hit-stop 卡帧；符号漂浮用 amb-float-drift 但轨迹要略微不自然；禁止流畅优雅的补间与电影运镜',
    },
    mediumClaim: 'low-resolution amateur photo collage with jpeg compression artifacts and harsh flash',
    texture: {
      heroTexture: 'JPEG 压缩噪点与色调分离（compression artifacts, posterization）',
      secondary: ['业余剪贴硬边毛边（cut-and-paste hard edges）', '闪光灯过曝高光', '2000s 初剪贴画与艺术字'],
      grainLevel: 3,
      grainPromptWord: 'jpeg compression artifacts',
      edgeQuality: '粗糙抠图白边毛边，元素透视互不匹配',
      agingLevel: '重度——低清劣化即本体，高清锐利即死亡',
    },
    lighting: {
      model: '业余闪光灯直打或阴天平光（harsh direct flash, flat overcast），拼贴元素各带各的光、光源逻辑互相矛盾',
      shadow: '高光溢出，影子随拼贴元素错乱不一致',
      gradeName: 'flash-collage-broken',
    },
    eraArtifacts: ['JPEG 压缩噪点与色调分离', '2000s 初业余数码编辑痕迹（剪贴画/艺术字）', '闪光灯过曝'],
    promptKit: {
      styleSuffix:
        'weirdcore dreamcore aesthetic, a surreal low-resolution photo collage of an empty playground under a flat blue sky, floating disembodied eyes and a lone red door leading nowhere, cryptic red text overlay in a plain default font, harsh camera flash and jpeg compression artifacts, palette of harsh red #D93A3A, faded blue #4A66C7, lawn green #7FBF6A, overexposed white #E8E3D0 and dusk purple #8C7BC4, early-2000s amateur digital editing, cut-and-paste collage edges, nostalgic yet unsettling dream logic, tilted horizon, uncanny childhood memory atmosphere',
      negativePrompt:
        'no high-resolution clarity, no professional photography, no cinematic color grading, no realistic monsters, no gore, no clean vector graphics, no polished composition, no RGB glitch stripes, no vaporwave statues, no watermark, no signature',
      paletteLine:
        'Palette: harsh red #D93A3A, faded blue #4A66C7, lawn green #7FBF6A, overexposed white #E8E3D0, dusk purple #8C7BC4, void black #232323',
      bannedWords: ['high-resolution clarity', 'professional photography', 'RGB glitch stripes', 'vaporwave statues', 'clean vector', 'polished composition'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E8E3D0',
        '--primary': '#D93A3A',
        '--secondary': '#4A66C7',
        '--accent': '#7FBF6A',
        '--accent-2': '#8C7BC4',
      },
      grainOverlayOpacity: 0.2,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：怪核梦核（net-weirdcore-dreamcore）v1.0

## 一、风格宣言

- 第一眼感觉：一张过曝的低清照片：空旷草坪上立着一扇不通向任何地方的门，天上漂着几只眼睛，角落一行红字问「你还记得吗？」
- 来源考证：2010 年代末酝酿、2020 年代初在 TikTok/Tumblr 爆发的超现实拼贴部落：以低清业余照片为底，叠加漂浮眼睛、孤立的门、刺目红字等符号，模拟梦境错乱与「既熟悉又错位」（anemoia）。词条：[Aesthetics Wiki – Weirdcore](https://aesthetics.fandom.com/wiki/Weirdcore)、姊妹词条 [Dreamcore](https://aesthetics.fandom.com/wiki/Dreamcore)。热度：Weirdcore 已获 Wikipedia 独立词条（流行平台 Tumblr/Reddit/TikTok/Pinterest/Discord/YouTube），词条化程度是部落固化的硬指标；梦核/怪核视觉持续输出至 2024-2026 独立游戏与 hyperpop 封面。
- 一句话 DNA：低清底图＋超现实符号层＋可调「不安度」——梦核安抚、怪核扰动。
- 温度与性格：中性偏冷、局部刺目｜迷失、超现实、childhood-gone-wrong 的错位感。
- 适用：梦与睡眠科学、知觉错觉与格式塔心理、解离与现实感丧失、JPEG 压缩原理、迷因传播学；不适用：需要精致画质与权威感的题材。

## 二、复刻钥匙

1. 低清 JPEG 压缩＋闪光灯过曝的「业余底图」。
2. 超现实符号层（漂浮眼睛/孤立门/红字）比例失调地拼贴。
3. 「不安度」参数：调低即梦核（柔雾粉紫、安抚文字），调高即怪核（刺目红字、错乱透视）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #E8E3D0 | overexposed white | 过曝底图白 |
| 主色 | #D93A3A | harsh red | 刺目红字：唯一高饱和 |
| 次色 | #4A66C7 | faded blue | 褪色天蓝 |
| 强调一 | #7FBF6A | lawn green | 草坪绿 |
| 强调二 | #8C7BC4 | dusk purple | 暮紫（梦核端主导） |

- 规律：底图是褪色的日常色（蓝天/草地/室内米色）；唯一高饱和留给符号层（红字/红门）；虚空黑 #232323 作深色；各元素色彩故意互不协调——「拼贴感」就是要露馅。

## 四、光线模型

- 模型：业余闪光灯直打或阴天平光，高光溢出、光源逻辑互相矛盾（拼贴元素各带各的光）；梦核端换成雾状柔光。
- 英文描述词：harsh direct flash or flat overcast light, blown-out highlights, inconsistent light sources across collaged elements, hazy soft glow for dreamcore variant。
- 调色名：flash-collage-broken。

## 五、质感与年代伪影

- JPEG 压缩噪点 3 档（compression artifacts, posterization）；业余剪贴 3 档（cut-and-paste hard edges）；闪光灯过曝 2 档；早期网络图形 1 档（2000s clip art, word art）。
- 英文：jpeg compression artifacts, amateur photo collage, harsh camera flash, early-2000s digital editing。
- 边缘品质：粗糙抠图白边毛边；年代伪影：2000s 初业余数码编辑痕迹。

## 六、画幅与构图律

- 画幅：4:3 低清照片画幅。
- 故意业余的死板居中或无理由歪斜；符号漂浮无锚点；地平线倾斜或缺失。
- 文字作为构图元素占据显要位置；大量「错误的空」。

## 七、图形与材质语言

- 符号图形词库：眼睛／门／楼梯／电视／云；粗糙抠图边缘（白边毛边）。
- 系统默认字体（Arial/Times New Roman/宋体）的文字直接压在画面上；元素比例失调、透视互不匹配。

## 八、媒介宣称

- mediumClaim：low-resolution amateur photo collage with jpeg compression artifacts and harsh flash。
- 表面处理：低保真劣化面，禁高清锐利与专业摄影质感。

## 九、字体图文

- 标题：宋体 SimSun（系统默认字体的粗暴直压感）；正文：宋体 SimSun / Arial。
- 图内文字政策：本风格例外允许符号性短文字（刺目红字）由渲染层用系统默认字体直压；图像生成仍默认 no text 以免乱码。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "weirdcore dreamcore aesthetic, a surreal low-resolution photo collage of an empty playground under a flat blue sky, floating disembodied eyes and a lone red door leading nowhere, cryptic red text overlay in a plain default font, harsh camera flash and jpeg compression artifacts, palette of harsh red #D93A3A, faded blue #4A66C7, lawn green #7FBF6A, overexposed white #E8E3D0 and dusk purple #8C7BC4, early-2000s amateur digital editing, cut-and-paste collage edges, nostalgic yet unsettling dream logic, tilted horizon, uncanny childhood memory atmosphere"
- 负面短语："no high-resolution clarity, no professional photography, no cinematic color grading, no realistic monsters, no gore, no clean vector graphics, no polished composition, no RGB glitch stripes, no vaporwave statues, no watermark, no signature"
- 色板行："Palette: harsh red #D93A3A, faded blue #4A66C7, lawn green #7FBF6A, overexposed white #E8E3D0, dusk purple #8C7BC4, void black #232323"
- 冲突禁词：high-resolution clarity / professional photography / RGB glitch stripes / vaporwave statues / clean vector / polished composition。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：劣质剪贴派——steps() 阶梯跳变与零缓动直贴，运动故意粗糙如 2000s 幻灯片。
- 入场：ent-pop-scale 零缓动直贴如贴纸拍上画面、ent-mask-reveal 粗暴开窗；强调：emp-shake 低频抖动、emp-hit-stop 卡帧。
- 转场：trn-jump-cut 跳切、trn-hard-cut 硬切、trn-flash-cut 闪白如闪光灯炸一下。
- 文字：txt-typewriter-beat 红字逐字敲出、txt-keyword-pop 关键词突跳；氛围：amb-float-drift 符号漂浮（轨迹略微不自然）；禁忌：流畅优雅补间、电影运镜。

## 十二、禁止项与验收清单

- 禁止画面精致化；禁止实体恐怖生物与血腥；禁止 RGB 错位条纹；禁止文字排版设计感。
- [ ] 1. 底图低清带 JPEG 压缩噪点与过曝。
- [ ] 2. 至少一个超现实符号（眼睛/门/楼梯）比例失调地漂浮。
- [ ] 3. 红色只出现在符号层，底图为褪色日常色。
- [ ] 4. 文字为系统默认字体直压，无排版修饰。
- [ ] 5. 并排缩略图与已验收帧同属同一档「不安度」。
`,
    builtIn: true,
  },
  {
    id: 'net-analog-horror',
    name: '模拟恐怖',
    nameEn: 'Analog Horror',
    category: '网络美学',
    description:
      '深夜电视信号被切断，蓝屏跳出白色衬线字的紧急广播字卡，扫描线抖动里闪过一帧夜视绿林地。VHS tracking 失真加 CRT 扫描线加 EAS 广播图形语法，「权威媒体变质了」的信号衰败恐惧。',
    suitableFor: '广播电视与磁带媒介史、应急警报系统原理、信号与噪声（信息论）、媒介素养与信息真伪、都市传说传播学、恐惧心理学',
    palette: {
      bg: '#101010',
      primary: '#E8E4D8',
      secondary: '#2A3FA8',
      accent: ['#56C878', '#C23B2B'],
    },
    fonts: { display: '思源宋体 Bold（EAS 广播字卡衬线，绝对居中）', body: '等宽体（时间码/台标用 monospace）' },
    mood: ['恐惧', '伪官方', '信号衰败', '不祥'],
    forbidden: [
      '禁止怪物完整现身（恐惧靠暗示与信号劣化）',
      '禁止 16:9 干净数字画质',
      '禁止把 VHS 失真做成黑白老胶片划痕（媒介断代：80-90s 彩色磁带不是 30s 胶片）',
      '禁止血腥直给',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '信号衰减派：硬切与卡帧为主，运动出现时伴随 tracking 抖动，绝无平滑补间',
      entranceStyle: '虚焦聚现（ent-blur-focus）如信号调谐成像 + 字卡硬切进场配 emp-hit-stop 卡帧',
      transitionStyle: '硬切（trn-hard-cut）模拟信号中断 + 闪白切（trn-flash-cut）+ 静噪黑场（trn-dip-black）',
      notes:
        '文字用 txt-typewriter-beat 等宽逐字敲出（播报腔）；强调 emp-shake 模拟 tracking 错误抖动、emp-hit-stop 卡帧；氛围层 amb-glow-pulse 模拟 CRT 亮度闪烁；禁止优雅缓动与彩色欢快节奏',
    },
    mediumClaim: 'degraded VHS tape recording of a late-night TV broadcast, CRT screen capture',
    texture: {
      heroTexture: 'VHS 磁带失真三件套（tracking error, tape warp, ghosting）',
      secondary: ['CRT 水平扫描线', '夜视绿噪（night-vision grain）', 'EAS 字卡与彩条测试卡图形'],
      grainLevel: 3,
      grainPromptWord: 'analog static noise, night-vision grain',
      edgeQuality: '画面撕裂处锯齿波浪，色度渗漏（chroma bleed）软化一切边缘',
      agingLevel: '重度——80-90s 模拟信号衰减，非胶片划痕',
    },
    lighting: {
      model: '黑暗房间 CRT 屏幕自发光＋夜视单色绿红外照明（CRT screen glow, monochrome infrared night-vision）＋摄像机机头灯硬直光',
      shadow: '磷黑吞没画面，静噪带来亮度闪烁',
      gradeName: 'broadcast-phosphor-decay',
    },
    eraArtifacts: ['VHS tracking 失真与磁带翘曲', 'CRT 扫描线与色度渗漏', '时间码/台标/PLEASE STAND BY 字卡', '4:3 画幅上下留黑'],
    promptKit: {
      styleSuffix:
        'analog horror aesthetic, a corrupted late-night TV broadcast on VHS, emergency alert title card with stark white serif text centered on deep signal blue #2A3FA8, CRT scanlines and tracking distortion, night-vision green #56C878 footage of a dark treeline, static grey #C0C0B8 noise, warning red #C23B2B accents on phosphor black #101010, timestamp and channel logo overlay, 4:3 aspect ratio, tape warp and chromatic bleeding, ominous official broadcast tone, retro broadcast test pattern graphics, dread of the unseen, degraded analog signal texture',
      negativePrompt:
        'no clean digital footage, no bright daylight, no cheerful colors, no modern flat UI, no cinematic color grading, no fully visible monsters, no gore, no 1940s film scratches, no widescreen cinematic bars, no watermark',
      paletteLine:
        'Palette: phosphor black #101010, signal blue #2A3FA8, night-vision green #56C878, static grey #C0C0B8, warning red #C23B2B, phosphor white #E8E4D8',
      bannedWords: ['clean digital footage', 'bright daylight', 'widescreen', 'film scratches', 'visible monsters', 'cheerful colors'],
    },
    rendering: {
      cssVars: {
        '--bg': '#101010',
        '--primary': '#E8E4D8',
        '--secondary': '#2A3FA8',
        '--accent': '#56C878',
        '--accent-2': '#C23B2B',
      },
      grainOverlayOpacity: 0.28,
      halftone: false,
      vignette: 0.3,
    },
    design: `# DESIGN：模拟恐怖（net-analog-horror）v1.0

## 一、风格宣言

- 第一眼感觉：深夜电视信号突然被切断，蓝屏上跳出白色衬线字的紧急广播字卡，扫描线抖动里闪过一帧夜视绿的林地画面。
- 来源考证：YouTube 原生恐怖子类：模仿 20 世纪末模拟媒体（VHS 录像带/CRT 电视广播/应急警报系统 EAS）的 found footage。2015 年 Kris Straub《Local 58》确立语法并以口号「ANALOG HORROR AT 476 MHz」命名流派；《The Mandela Catalogue》（2021）再度破圈。词条：[Aesthetics Wiki – Analog Horror](https://aesthetics.fandom.com/wiki/Analog_Horror)、[Wikipedia – Analog horror](https://en.wikipedia.org/wiki/Analog_horror)。热度：2024 院线片《Late Night with the Devil》延续其广播语法；2024-08 印尼民主抗议将一段 EAS 模拟恐怖视频挪用为全国性抗议符号、2025 年再度复用——亚文化语法进入政治传播；《Local 58》2024 年仍在更新新集。
- 一句话 DNA：权威媒体变质了——EAS 字卡语法、VHS 三件套、磷黑蓝绿三分天下。
- 温度与性格：冷｜恐惧、伪官方感、信号衰败。
- 适用：广播电视与磁带媒介史、应急警报系统原理、信号与噪声（信息论）、媒介素养、都市传说传播学、恐惧心理学；不适用：明快治愈与儿童题材。

## 二、复刻钥匙

1. EAS 蓝底衬线字卡＋台标时间码的广播图形语法。
2. VHS tracking 失真＋扫描线＋夜视绿三件套。
3. 「官方媒体变质」的叙事口吻（测试卡、公告版式、播报腔文字）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #101010 | phosphor black | 磷黑底 |
| 主色 | #E8E4D8 | phosphor white | 磷光白：字卡文字 |
| 次色 | #2A3FA8 | signal blue | EAS 信号蓝字卡底 |
| 强调一 | #56C878 | night-vision green | 夜视绿画面 |
| 强调二 | #C23B2B | warning red | 警示红（只给警示词） |

- 规律：磷黑底＋信号蓝字卡＋夜视绿画面三分天下；静噪灰 #C0C0B8 作噪声层；一切颜色都蒙着灰度噪声与色度渗漏（chroma bleed），无干净纯色。

## 四、光线模型

- 模型：黑暗房间里的 CRT 屏幕自发光；夜视单色绿的红外照明；摄像机机头灯的硬直光；静噪的亮度闪烁。
- 英文描述词：CRT screen glow in a dark room, monochrome infrared night-vision, harsh camcorder light, static luminance flicker。
- 调色名：broadcast-phosphor-decay。

## 五、质感与年代伪影

- VHS 磁带失真 3 档（tracking error, tape warp, ghosting）；CRT 扫描线 3 档；夜视绿噪 2 档；EAS 字卡图形 3 档（broadcast title cards, test pattern）。
- 英文：VHS tracking distortion, CRT scanlines, chromatic bleeding, night-vision grain, emergency broadcast graphics。
- 边缘品质：画面撕裂处锯齿波浪、色度渗漏；年代伪影：时间码/台标/PLEASE STAND BY 字卡、4:3 上下留黑。

## 六、画幅与构图律

- 画幅：4:3，上下留黑。
- 字卡绝对居中＋上下留黑；角标台标与时间码常驻；广播图形语法（彩条测试卡/紧急告示版式）。
- 实拍段落故意构图失当（自动摄像机的死板机位）。

## 七、图形与材质语言

- 居中排版的衬线/等宽字卡；台标、时间码、「PLEASE STAND BY」等广播图形元素。
- 水平扫描线纹理统治画面；材质隐喻：磷光屏、磁带、静噪雪花。

## 八、媒介宣称

- mediumClaim：degraded VHS tape recording of a late-night TV broadcast, CRT screen capture。
- 表面处理：模拟信号衰减面，禁干净数字画质与胶片划痕（媒介断代）。

## 九、字体图文

- 标题：思源宋体 Bold（EAS 广播字卡衬线，绝对居中）；正文：等宽体（时间码/台标）。
- 图内文字政策：本风格例外允许广播字卡文字（居中衬线＋等宽时间码）由渲染层实现；图像生成默认 no text 以免乱码。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "analog horror aesthetic, a corrupted late-night TV broadcast on VHS, emergency alert title card with stark white serif text centered on deep signal blue #2A3FA8, CRT scanlines and tracking distortion, night-vision green #56C878 footage of a dark treeline, static grey #C0C0B8 noise, warning red #C23B2B accents on phosphor black #101010, timestamp and channel logo overlay, 4:3 aspect ratio, tape warp and chromatic bleeding, ominous official broadcast tone, retro broadcast test pattern graphics, dread of the unseen, degraded analog signal texture"
- 负面短语："no clean digital footage, no bright daylight, no cheerful colors, no modern flat UI, no cinematic color grading, no fully visible monsters, no gore, no 1940s film scratches, no widescreen cinematic bars, no watermark"
- 色板行："Palette: phosphor black #101010, signal blue #2A3FA8, night-vision green #56C878, static grey #C0C0B8, warning red #C23B2B, phosphor white #E8E4D8"
- 冲突禁词：clean digital footage / bright daylight / widescreen / film scratches / visible monsters / cheerful colors。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：信号衰减派——硬切与卡帧为主，运动伴随 tracking 抖动，绝无平滑补间。
- 入场：ent-blur-focus 如信号调谐成像、字卡硬切进场配 emp-hit-stop 卡帧；强调：emp-shake 模拟 tracking 错误抖动。
- 转场：trn-hard-cut 信号切断、trn-flash-cut 闪切、trn-dip-black 静噪黑场。
- 文字：txt-typewriter-beat 等宽逐字敲出（播报腔）；氛围：amb-glow-pulse 模拟 CRT 亮度闪烁；禁忌：优雅缓动、彩色欢快节奏、宽银幕运镜。

## 十二、禁止项与验收清单

- 禁止怪物完整现身；禁止 16:9 干净数字画质；禁止把 VHS 失真做成黑白老胶片划痕；禁止血腥直给。
- [ ] 1. 画幅 4:3，可见扫描线与磁带失真。
- [ ] 2. 字卡蓝底白衬线居中，带台标或时间码。
- [ ] 3. 夜视段落为单色绿加噪点。
- [ ] 4. 恐惧靠暗示与信号劣化，无实体怪物与血腥。
- [ ] 5. 并排缩略图与已验收帧同属同一段「变质广播」。
`,
    builtIn: true,
  },
  {
    id: 'net-steampunk',
    name: '蒸汽朋克',
    nameEn: 'Steampunk',
    category: '网络美学',
    description:
      '维多利亚发明家的工坊：黄铜齿轮咬合转动，紫铜管道喷出白汽，拱窗外飞艇掠过烟囱林立的城市。金属三阶加木革暖褐加蒸汽象牙，煤气灯暖光与蒸汽体积光柱，工业革命的机械乐观童话。',
    suitableFor: '工业革命史、蒸汽机与热力学、齿轮传动与机械原理、维多利亚科学史（达尔文/法拉第时代）、发明与专利史、飞艇与航空前史',
    palette: {
      bg: '#5C3A24',
      primary: '#E4D9C2',
      secondary: '#B5862D',
      accent: ['#A05A2C', '#4E7A6E'],
    },
    fonts: { display: '思源宋体 Bold（维多利亚黄铜铭牌衬线）', body: '思源黑体 Regular' },
    mood: ['机械乐观', '绅士冒险', '发明浪漫', '暖金属'],
    forbidden: [
      '禁止塑料与现代电子元件（材质军规：黄铜/铜/铁/木/革/玻璃）',
      '禁止霓虹与冷白光源',
      '禁止齿轮纯装饰化悬空乱贴（机械要看起来「能转」）',
      '禁止战争阴郁灰调（那是柴油朋克的领地）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '齿轮传动派：power2.inOut 加惯性收尾，运动如齿轮咬合启动——先蓄力后匀转',
      entranceStyle: '方向滑入（ent-slide-fade）如活塞推入 + 线绘显形（ent-draw-on）蚀刻仪表盘逐线画出',
      transitionStyle: '动作匹配剪辑（trn-match-action）以齿轮旋转承接 + 前景遮挡擦除（trn-occlusion-wipe）管道扫过换幕',
      notes:
        '机构群用 cho-drag-chain 齿轮联动依次带动；仪表读数用 dat-number-roll 滚动；强调 emp-pulse 压力表颤动；运镜 cam-push-in 推向机械核心、cam-pan 沿管道巡览；禁止漂浮失重运动——一切都要有机械因果',
    },
    mediumClaim: 'cinematic still, richly detailed victorian retro-industrial production design photograph',
    texture: {
      heroTexture: '抛光黄铜镜面高光（polished brass specular）',
      secondary: ['铆钉锻铁（riveted wrought iron）', '上油皮革束带与蚀刻铜表盘', '蒸汽体积雾（drifting steam）'],
      grainLevel: 1,
      grainPromptWord: 'fine film grain',
      edgeQuality: '机械轮廓精密清晰，装饰涡卷缠绕结构',
      agingLevel: '中度——铜绿氧化与使用磨光并存，机器要像被用过且保养过',
    },
    lighting: {
      model: '煤气灯与锅炉炉口的暖光（warm gaslight and furnace glow），黄铜面锐利暖高光，蒸汽把光柱变成可见体积',
      shadow: '暖褐阴影，机械缝隙沉入锻铁近黑；夜景变体加月光冷边',
      gradeName: 'gaslight-brass-glow',
    },
    eraArtifacts: ['铜绿氧化（verdigris）', '蚀刻表盘与铆钉使用磨光', '蒸汽凝雾与油润机件'],
    promptKit: {
      styleSuffix:
        'steampunk aesthetic, a victorian inventor\'s workshop filled with brass gears, copper pipes, pressure gauges and a hissing steam engine, an airship silhouette outside the arched window, palette of polished brass #B5862D, copper #A05A2C, mahogany #5C3A24, leather brown #7A5230, steam ivory #E4D9C2 and verdigris teal #4E7A6E, warm gaslight and furnace glow with steam-diffused light shafts, riveted iron and etched dials, ornate victorian engineering, dense mechanical composition with concentric gear trains, adventurous industrial optimism, rich metallic specular highlights',
      negativePrompt:
        'no plastic, no modern electronics, no neon cyberpunk glow, no clean minimalism, no diesel-era military machinery, no grimdark gore, no low-poly render, no fluorescent lighting, no text, no watermark',
      paletteLine:
        'Palette: polished brass #B5862D, copper #A05A2C, mahogany #5C3A24, leather brown #7A5230, steam ivory #E4D9C2, verdigris teal #4E7A6E',
      bannedWords: ['plastic', 'modern electronics', 'neon cyberpunk glow', 'fluorescent lighting', 'low-poly', 'clean minimalism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#5C3A24',
        '--primary': '#E4D9C2',
        '--secondary': '#B5862D',
        '--accent': '#A05A2C',
        '--accent-2': '#4E7A6E',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.18,
    },
    design: `# DESIGN：蒸汽朋克（net-steampunk）v1.0

## 一、风格宣言

- 第一眼感觉：维多利亚发明家的工坊：黄铜齿轮咬合转动，紫铜管道喷出白汽，压力表指针颤抖，拱窗外一艘飞艇正掠过烟囱林立的城市。
- 来源考证：K.W. Jeter 1987 年在《Locus》杂志信件中仿「cyberpunk」造词，指维多利亚蒸汽科技幻想文学（上溯凡尔纳/威尔斯）；2000 年代起固化为完整亚文化——黄铜护目镜、齿轮饰件、飞艇；1994 年巴黎 Arts et Métiers 地铁站与 2011 年《雨果》为其空间美学立碑。词条：[Aesthetics Wiki – Steampunk](https://aesthetics.fandom.com/wiki/Steampunk)、[Wikipedia – Steampunk](https://en.wikipedia.org/wiki/Steampunk_(genre))。热度：近四十年常青亚文化，全球蒸汽朋克大会与 maker 社区持续活跃（The Steampunk Explorer 通讯长期运营）；visible gears + brass 在各大 AI 风格目录中均为标准词条，模型锚点极强；《Frostpunk》系与《Arcane》部分机械设定持续引用。
- 一句话 DNA：工业革命的童话版——金属三阶、煤气灯暖光、机械要能转。
- 温度与性格：暖｜机械乐观、绅士冒险、发明家的浪漫。
- 适用：工业革命史、蒸汽机与热力学、齿轮传动、维多利亚科学史、发明与专利史、飞艇与航空前史；不适用：数字屏幕系与霓虹赛博题材（注意「蒸汽波」≠「蒸汽朋克」，血缘毫无关系）。

## 二、复刻钥匙

1. 黄铜/紫铜/锻铁三阶金属＋煤气灯暖光。
2. 齿轮同心圆＋管道引导线＋仪表盘的机械密度构图。
3. 蒸汽体积光柱＋维多利亚涡卷装饰细节——机械与装饰不分家。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #5C3A24 | mahogany | 红木工坊底 |
| 主色 | #E4D9C2 | steam ivory | 蒸汽象牙：亮部与文字 |
| 次色 | #B5862D | polished brass | 抛光黄铜 |
| 强调一 | #A05A2C | copper | 紫铜管道 |
| 强调二 | #4E7A6E | verdigris teal | 铜绿氧化点缀 |

- 规律：金属三阶（黄铜/紫铜/锻铁近黑）＋木革暖褐（皮革褐 #7A5230）＋蒸汽象牙白；点缀氧化铜绿；光源色永远是煤气灯暖黄，无冷白无霓虹。

## 四、光线模型

- 模型：煤气灯与锅炉炉口的暖光，黄铜面上锐利的暖高光，蒸汽把光柱变成可见体积；夜景变体加月光冷边。
- 英文描述词：warm gaslight and furnace glow, sharp brass specular highlights, steam-diffused volumetric light shafts。
- 调色名：gaslight-brass-glow。

## 五、质感与年代伪影

- 抛光黄铜 3 档（polished brass specular）；铆钉锻铁 2 档；皮革与黄铜仪表 2 档；蒸汽体积雾 2 档。
- 英文：polished brass, riveted wrought iron, oiled leather straps, etched copper dials, drifting steam。
- 边缘品质：机械轮廓精密清晰；年代伪影：铜绿氧化、蚀刻表盘、使用磨光。

## 六、画幅与构图律

- 画幅：3:2 或 16:9 工坊全景。
- 机械密度极高的满幅构图；齿轮组同心圆做视觉中心；管道做引导线。
- 仪表盘特写插叙；拱窗取景框住飞艇远景；剖面感的「机器内部」视角。

## 七、图形与材质语言

- 齿轮同心圆与辐条；管道的平行弯曲线束；铆钉点阵；仪表圆盘与游丝指针。
- 维多利亚涡卷装饰缠绕在机械结构上——机械与装饰不分家；材质隐喻：黄铜、紫铜、锻铁、红木、皮革、玻璃。

## 八、媒介宣称

- mediumClaim：cinematic still, richly detailed victorian retro-industrial production design photograph。
- 表面处理：金属镜面高光＋木革哑光，禁塑料感与低模渲染。

## 九、字体图文

- 标题：思源宋体 Bold（维多利亚黄铜铭牌衬线）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以蒸汽象牙色排版，标题可配铭牌式边框。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "steampunk aesthetic, a victorian inventor's workshop filled with brass gears, copper pipes, pressure gauges and a hissing steam engine, an airship silhouette outside the arched window, palette of polished brass #B5862D, copper #A05A2C, mahogany #5C3A24, leather brown #7A5230, steam ivory #E4D9C2 and verdigris teal #4E7A6E, warm gaslight and furnace glow with steam-diffused light shafts, riveted iron and etched dials, ornate victorian engineering, dense mechanical composition with concentric gear trains, adventurous industrial optimism, rich metallic specular highlights"
- 负面短语："no plastic, no modern electronics, no neon cyberpunk glow, no clean minimalism, no diesel-era military machinery, no grimdark gore, no low-poly render, no fluorescent lighting, no text, no watermark"
- 色板行："Palette: polished brass #B5862D, copper #A05A2C, mahogany #5C3A24, leather brown #7A5230, steam ivory #E4D9C2, verdigris teal #4E7A6E"
- 冲突禁词：plastic / modern electronics / neon cyberpunk glow / fluorescent lighting / low-poly / clean minimalism。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：齿轮传动派——power2.inOut 加惯性收尾，运动如齿轮咬合启动。
- 入场：ent-slide-fade 如活塞推入、ent-draw-on 蚀刻仪表盘逐线画出；强调：emp-pulse 压力表颤动。
- 转场：trn-match-action 以齿轮旋转承接、trn-occlusion-wipe 管道扫过换幕；编排：cho-drag-chain 齿轮联动依次带动。
- 数据：dat-number-roll 仪表读数滚动；运镜：cam-push-in 推向机械核心、cam-pan 沿管道巡览；禁忌：漂浮失重运动——一切都要有机械因果。

## 十二、禁止项与验收清单

- 禁止塑料与现代电子元件；禁止霓虹与冷白光源；禁止齿轮纯装饰化悬空乱贴；禁止战争阴郁灰调。
- [ ] 1. 金属三阶齐备：黄铜高光、紫铜中调、锻铁近黑。
- [ ] 2. 光源为煤气灯暖黄，蒸汽处有体积光柱。
- [ ] 3. 齿轮与管道结构上看起来「能转」，非贴纸装饰。
- [ ] 4. 无塑料、屏幕与现代电子穿帮。
- [ ] 5. 并排缩略图与已验收帧同属一间「发明家工坊」。
`,
    builtIn: true,
  },
  {
    id: 'net-dieselpunk',
    name: '柴油朋克',
    nameEn: 'Dieselpunk',
    category: '网络美学',
    description:
      '巨大机库里钨丝泛光灯照着铆钉密布的装甲战机，探照灯光柱切开柴油烟，墙上战间期海报卷边。钢灰橄榄褐军械色域蒙一层油烟，黑色电影式高反差，低机位仰拍巨物的机器时代黑色史诗。',
    suitableFor: '内燃机与柴油机原理、两次大战之间的技术竞赛、航空史（活塞机黄金年代）、装甲与材料工程、宣传学与视觉说服、大萧条经济史',
    palette: {
      bg: '#26262A',
      primary: '#E3D3AC',
      secondary: '#4E545C',
      accent: ['#D9973F', '#8C4A2E'],
    },
    fonts: { display: '思源黑体 Heavy（战间期海报粗黑，Art Deco 阶梯感）', body: '思源黑体 Regular' },
    mood: ['粗粝', '英雄主义', '战云密布', '机器史诗'],
    forbidden: [
      '禁止黄铜维多利亚装饰（材质断代：钢/铝/橡胶/帆布，不是黄铜涡卷）',
      '禁止画面干净无油污（脏是体温）',
      '禁止霓虹与荧光色',
      '禁止把宣传海报语法当主体（海报只是墙面道具，本条是置景美学）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '引擎轰鸣派：power3.in 蓄力猛出加顿挫收尾，运动如活塞冲程——重、快、有后坐力',
      entranceStyle: '预备-爆发入场（ent-anticip-in）如引擎点火 + 方向滑入（ent-slide-fade）沿对角线俯冲',
      transitionStyle: '甩镜转场（trn-whip-pan）+ 变速冲刺（trn-speed-ramp）+ 硬切（trn-hard-cut）战报节奏',
      notes:
        '强调 emp-hit-stop 撞击卡帧与 emp-shake 引擎震颤；运镜 cam-crash-zoom 急推机首、cam-whip-pan 甩向探照灯；机群亮相 cho-hero-first 主机优先；禁止轻盈柔美的缓动与粉彩节奏',
    },
    mediumClaim: 'cinematic still, tungsten-lit industrial photography with film-noir contrast and smoke',
    texture: {
      heroTexture: '铆钉钢板与焊缝（riveted steel plates, weld seams）',
      secondary: ['油渍锈蚀（oil stains, surface rust）', '煤烟雾（coal smoke haze）', '半调网点海报纸（墙面道具）'],
      grainLevel: 2,
      grainPromptWord: 'gritty film grain',
      edgeQuality: '重型机械硬朗轮廓叠 Streamline Moderne 流线包壳',
      agingLevel: '重度——油污与锈蚀是体温，禁止干净无瑕',
    },
    lighting: {
      model: '机库钨丝泛光灯硬暖光＋探照灯光柱穿烟体积光（tungsten floodlights, searchlight beams through smoke）',
      shadow: '黑色电影式高反差阴影，金属高光偏琥珀',
      gradeName: 'tungsten-noir-hangar',
    },
    eraArtifacts: ['油渍与表面锈蚀', '卷边的战间期宣传海报（墙面道具）', '煤烟沉积'],
    promptKit: {
      styleSuffix:
        'dieselpunk aesthetic, a cavernous 1930s hangar with a riveted steel aircraft under tungsten floodlights, oil-stained concrete floor, searchlight beams cutting through coal smoke, interwar propaganda posters on the wall, palette of gunmetal #4E545C, olive drab #5C5A3C, rust #8C4A2E, tungsten amber #D9973F, oily black #26262A and poster cream #E3D3AC, low-angle heroic composition with diagonal momentum, art deco streamline curves on heavy machinery, film-noir industrial shadows, gritty machine-age grandeur, tactile riveted surfaces, brooding interwar atmosphere',
      negativePrompt:
        'no victorian brass filigree, no neon cyberpunk glow, no fantasy magic elements, no bright cheerful colors, no plastic modern devices, no clean sterile surfaces, no cartoon style, no glossy chrome y2k, no text, no watermark',
      paletteLine:
        'Palette: gunmetal #4E545C, olive drab #5C5A3C, rust #8C4A2E, tungsten amber #D9973F, oily black #26262A, poster cream #E3D3AC',
      bannedWords: ['victorian brass filigree', 'neon glow', 'fantasy magic', 'glossy chrome', 'plastic', 'clean sterile surfaces'],
    },
    rendering: {
      cssVars: {
        '--bg': '#26262A',
        '--primary': '#E3D3AC',
        '--secondary': '#4E545C',
        '--accent': '#D9973F',
        '--accent-2': '#8C4A2E',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.28,
    },
    design: `# DESIGN：柴油朋克（net-dieselpunk）v1.0

## 一、风格宣言

- 第一眼感觉：巨大的机库里，钨丝泛光灯照着一架铆钉密布的装甲战机，探照灯光柱切开柴油烟，墙上的战间期海报已经卷边。
- 来源考证：游戏设计师 Lewis Pollak 2001 年为桌游《Children of the Sun》造词，指以两次大战之间（1918-1945）柴油机时代为底本的复古未来美学：铆钉钢板、装甲飞行器、战间期宣传海报、黑色电影布光。词条：[Aesthetics Wiki – Dieselpunk](https://aesthetics.fandom.com/wiki/Dieselpunk)、[Wikipedia – Dieselpunk](https://en.wikipedia.org/wiki/Dieselpunk)。热度：《Sky Captain》《The Rocketeer》《Iron Sky》《美国队长 1》构成稳定影像库；ArtStyles 等 AI 图像风格目录 2024-2025 将 dieselpunk 收录为标准风格标签（与 steampunk 并列的强模型锚点）；decopunk 子部落持续分化，游戏美术圈引用不断。
- 一句话 DNA：机器时代的黑色史诗——钨丝泛光、铆钉钢板、低机位仰拍巨物。
- 温度与性格：中性偏暖（钨丝琥珀）｜粗粝、英雄主义、战云密布。
- 适用：内燃机与柴油机原理、战间期技术竞赛、航空史、装甲与材料工程、宣传学、大萧条经济史；不适用：甜美治愈与轻盈粉彩题材。与蒸汽朋克的分界：黄铜蒸汽的维多利亚优雅 vs 钢铁柴油的战间期粗粝，断代与情绪均不同。

## 二、复刻钥匙

1. 钨丝泛光＋探照灯穿烟的机库布光。
2. 铆钉钢板＋油渍锈蚀的战间期材质包。
3. 低机位仰拍巨物＋对角线英雄动势。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #26262A | oily black | 油污近黑底 |
| 主色 | #E3D3AC | poster cream | 海报奶米：亮部与文字 |
| 次色 | #4E545C | gunmetal | 钢灰装甲 |
| 强调一 | #D9973F | tungsten amber | 钨丝琥珀：唯一暖光源色 |
| 强调二 | #8C4A2E | rust | 锈红 |

- 规律：钢灰橄榄褐（#5C5A3C）军械色域打底；钨丝琥珀是唯一暖光源色；正红只出现在海报与徽章上；整幅像蒙了一层油烟——饱和度整体压三成。

## 四、光线模型

- 模型：机库钨丝泛光灯的硬暖光＋探照灯光柱穿烟的体积光，黑色电影式高反差阴影，金属高光偏琥珀。
- 英文描述词：tungsten hangar floodlights, searchlight beams through smoke, hard industrial key light, film-noir contrast shadows。
- 调色名：tungsten-noir-hangar。

## 五、质感与年代伪影

- 铆钉钢板 3 档（riveted steel plates, weld seams）；油渍锈蚀 2 档（oil stains, surface rust）；煤烟雾 2 档（coal smoke haze）；海报印刷颗粒 1 档（halftone poster grain）。
- 英文：riveted steel, oil-stained concrete, coal smoke, tungsten-lit metal, halftone propaganda posters。
- 边缘品质：重型机械硬朗轮廓叠 Streamline Moderne 流线包壳；年代伪影：油渍锈蚀、卷边海报、煤烟沉积。

## 六、画幅与构图律

- 画幅：16:9 或 2.39:1 机库大纵深。
- 低机位仰拍巨物（机头/装甲车首）；对角线构图给机械「起势」。
- 人物作比例尺立于机翼下；海报变体用居中英雄剪影＋放射光。

## 七、图形与材质语言

- Streamline Moderne 流线曲线包裹重型机械；铆钉线阵列沿板缝排布；Art Deco 阶梯形细节。
- 海报式粗轮廓英雄剪影；材质隐喻：钢、铝、橡胶、帆布、油污混凝土。

## 八、媒介宣称

- mediumClaim：cinematic still, tungsten-lit industrial photography with film-noir contrast and smoke。
- 表面处理：油污金属与磨损涂装，禁干净无瑕与镀铬亮面。

## 九、字体图文

- 标题：思源黑体 Heavy（战间期海报粗黑，Art Deco 阶梯感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以海报奶米色排版，标题可用军械铭牌风格。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "dieselpunk aesthetic, a cavernous 1930s hangar with a riveted steel aircraft under tungsten floodlights, oil-stained concrete floor, searchlight beams cutting through coal smoke, interwar propaganda posters on the wall, palette of gunmetal #4E545C, olive drab #5C5A3C, rust #8C4A2E, tungsten amber #D9973F, oily black #26262A and poster cream #E3D3AC, low-angle heroic composition with diagonal momentum, art deco streamline curves on heavy machinery, film-noir industrial shadows, gritty machine-age grandeur, tactile riveted surfaces, brooding interwar atmosphere"
- 负面短语："no victorian brass filigree, no neon cyberpunk glow, no fantasy magic elements, no bright cheerful colors, no plastic modern devices, no clean sterile surfaces, no cartoon style, no glossy chrome y2k, no text, no watermark"
- 色板行："Palette: gunmetal #4E545C, olive drab #5C5A3C, rust #8C4A2E, tungsten amber #D9973F, oily black #26262A, poster cream #E3D3AC"
- 冲突禁词：victorian brass filigree / neon glow / fantasy magic / glossy chrome / plastic / clean sterile surfaces。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：引擎轰鸣派——power3.in 蓄力猛出加顿挫收尾，运动如活塞冲程，重、快、有后坐力。
- 入场：ent-anticip-in 如引擎点火预备-爆发、ent-slide-fade 沿对角线俯冲；强调：emp-hit-stop 撞击卡帧、emp-shake 引擎震颤。
- 转场：trn-whip-pan 甩镜、trn-speed-ramp 变速冲刺、trn-hard-cut 战报节奏。
- 运镜：cam-crash-zoom 急推机首、cam-whip-pan 甩向探照灯；编排：cho-hero-first 主机优先亮相；禁忌：轻盈柔美缓动、粉彩节奏、漂浮失重。

## 十二、禁止项与验收清单

- 禁止黄铜维多利亚装饰；禁止画面干净无油污；禁止霓虹与荧光色；禁止把宣传海报语法当主体。
- [ ] 1. 布光为钨丝硬暖光＋探照灯体积光，高反差阴影。
- [ ] 2. 机械表面可见铆钉、焊缝、油渍与锈蚀。
- [ ] 3. 构图低机位仰拍或对角线动势。
- [ ] 4. 材质断代正确：钢/铝/橡胶/帆布，无黄铜涡卷。
- [ ] 5. 并排缩略图与已验收帧同属一座「战间期机库」。
`,
    builtIn: true,
  },
]
