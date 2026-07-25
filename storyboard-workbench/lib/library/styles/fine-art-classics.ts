import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 J：西方美术史经典流派 10 式（fa- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集J-美术史经典.md
// promptKit.styleSuffix 逐字取自报告（含 named reference 与 hex），为锁定区禁止同义改写；
// 全部人名均为已故大师或历史流派词，唯 06 欧普为规避在世画家 Bridget Riley 只用流派词。
// design 为 12 章 DESIGN.md：来源考证进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格写入代理填充；聚合接线由后续代理在 lib/library/style-seeds.ts 完成。

export const FINE_ART_CLASSICS_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'fa-mucha-nouveau',
    name: '慕夏新艺术',
    nameEn: 'Mucha Art Nouveau',
    category: '美术史经典',
    description:
      '马赛克光轮与花体边框裱起一位近等身的女神，头发一缕缕卷成藤蔓，整张纸像一页镀金的春天。暖调华美庄重，用石版平涂粉彩与裱金把装饰做成神性。',
    suitableFor: '植物形态学与仿生设计、四季与昼夜节律、女性科学家传记开场、化学元素与星座拟人图鉴、印刷术与广告史',
    palette: {
      bg: '#F2E8D5',
      primary: '#6E5A4E',
      secondary: '#E8C9B8',
      accent: ['#D9B475', '#8A9B6E'],
    },
    fonts: { display: '方正清刻本悦宋 / 思源宋体 SemiBold（新艺术花体感）', body: '思源宋体 Regular' },
    mood: ['华美', '庄重', '装饰即神性', '粉金'],
    forbidden: [
      '禁止高饱和撞色（慕夏的身份证是粉彩+金的克制）',
      '禁止取消装饰边框与光轮（去框即泯然众人）',
      '禁止发丝画成整块（必须成缕成纹样卷成鞭线）',
      '禁止现代透视纵深（装饰平面性优先）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '藤蔓舒展派：power2.out 缓入缓出，曲线轨迹如鞭线卷须，落位后静止如圣像',
      entranceStyle: '线描生长（ent-draw-on）装饰框与发丝纹样先画出来 + 遮罩揭示（ent-mask-reveal）拱形嵌板亮相',
      transitionStyle: '装饰框划像（trn-wipe-mask）+ 图形同构接力（trn-graphic-match）光轮圆盘变月亮变表盘',
      notes:
        '人物姿态静止如立柱，动的只是装饰系统——发丝飘带走 amb-float-drift 微漂，金饰高光走 emp-underline-draw 描金；禁横冲直撞与弹跳过冲',
    },
    mediumClaim: 'Belle Epoque color lithograph, flat decorative fills with gold leaf accents and subtle paper grain',
    texture: {
      heroTexture: '石版平涂色块与裱金装饰嵌片（flat lithograph fills, gilded ornament accents）',
      secondary: ['陈年海报纸的细腻纸纹', '马赛克嵌片与程式化花卉的装饰肌理'],
      grainLevel: 1,
      grainPromptWord: 'subtle aged poster paper grain',
      edgeQuality: '等宽偏细的石版勾线锁住一切轮廓',
      agingLevel: '轻微（1890s 海报纸陈年泛黄）',
    },
    lighting: {
      model: '无光源装饰照明——形体靠勾线与浅退晕成立，光轮是画出来的神圣光（flat decorative shading, halo disc as painted light）',
      shadow: '无投影——阴影被装饰平面性取消',
      gradeName: 'gilded-flat-icon',
    },
    eraArtifacts: ['1890s 石版套印的轻微对版偏移', '海报纸陈年泛黄与边缘磨损'],
    promptKit: {
      styleSuffix:
        'art nouveau decorative poster in the style of Alphonse Mucha, elegant figure framed by a halo disc and ornate mosaic border, flowing hair curving into whiplash arabesque lines, flat muted pastel palette anchored in #F2E8D5 ivory parchment, #D9B475 gilded ochre, #E8C9B8 powder rose and #8A9B6E olive sage, crisp dark lithograph outlines, byzantine gold ornament and stylized flowers, 1890s Belle Epoque color lithograph texture, tall vertical panel composition, serene graceful pose, decorative flatness with delicate tonal shading, no photorealism',
      negativePrompt:
        'no photorealism, no anime style, no 3D render, no neon saturated colors, no heavy black shadows, no photographic lighting, no cluttered modern objects, no thick graffiti outlines, no glossy digital gradients, no text, no watermark',
      paletteLine:
        'Palette: ivory parchment #F2E8D5, gilded ochre #D9B475, powder rose #E8C9B8, olive sage #8A9B6E, ochre rose red #B56A5A, hair brown #6E5A4E',
      bannedWords: ['photorealism', 'neon saturated colors', 'heavy black shadows', '3D render', 'glossy digital gradients', 'anime'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E8D5',
        '--primary': '#6E5A4E',
        '--secondary': '#E8C9B8',
        '--accent': '#D9B475',
        '--accent-2': '#8A9B6E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：慕夏新艺术（fa-mucha-nouveau）v1.0

## 一、风格宣言

- 第一眼感觉：马赛克光轮与花体边框裱起一位近等身的女神，头发一缕缕卷成藤蔓，整张纸像一页镀金的春天。
- 来源考证：新艺术运动（Art Nouveau）约 1890-1910 横扫欧洲；捷克画家 Alphonse Mucha（1860-1939）1894 年圣诞为莎拉·伯恩哈特赶制石版海报《吉斯蒙达》（Gismonda，1895 年元旦贴遍巴黎一夜成名，183×61.5cm 细长开本革命），1896《黄道十二宫》（Zodiac，为印刷商 Champenois 所作）确立「光轮圆盘+发丝阿拉伯纹+装饰边框」全套语法。参考链接：Mucha Foundation 藏品页（muchafoundation.org/en/gallery/themes/theme/sarah-bernhardt/object/21 与 muchafoundation.org/gallery/browse-works/object/242）。
- 一句话 DNA：装饰即神性——光轮版式里发丝成纹的粉金圣像海报。
- 温度与性格：暖｜华美、庄重、装饰即神性。
- 适用：植物形态学、四季节律、女性科学家传记、元素星座拟人图鉴、印刷广告史；不适用：粗粝纪实与暗黑题材。

## 二、复刻钥匙

1. 光轮圆盘+马赛克装饰框的「圣像版式」——头部嵌进光轮，四边被装饰框裱死。
2. 发丝鞭线阿拉伯纹+等宽石版勾线——一切轮廓被深褐单色线锁住。
3. 象牙底粉彩+裱金的低饱和色制度——与同代 Chéret/Lautrec 的高饱和刻意拉开。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E8D5 | ivory parchment | 象牙纸底 |
| 主色 | #6E5A4E | hair brown | 发褐勾线与文字 |
| 次色 | #E8C9B8 | powder rose | 粉肤玫瑰色块 |
| 强调一 | #D9B475 | gilded ochre | 裱金赭装饰 |
| 强调二 | #8A9B6E | olive sage | 橄榄鼠尾草绿 |

- 规律：低饱和粉彩+金（Gismonda 被点名 green, brown, rose and gold）；深褐单色勾线统治轮廓；色彩只做平涂与浅退晕填充；赭玫瑰红 #B56A5A 作辅助点缀。

## 四、光线模型

- 模型：无光源装饰照明——形体靠线与浅退晕成立，光轮是「画出来的神圣光」而非物理光。
- 英文描述词：flat decorative shading, halo disc as painted light, no cast shadows。
- 调色名：gilded-flat-icon。

## 五、质感与年代伪影

- 石版平涂 2 档、纸纹 1 档、金饰 2 档、颗粒 1 档（subtle aged poster paper grain）。
- 边缘品质：等宽偏细的石版勾线锁住一切；做旧等级：轻微。
- 年代伪影：1890s 石版套印的轻微对版偏移、海报纸陈年泛黄与边缘磨损。

## 六、画幅与构图律

- 画幅：竖长条幅（约 3:1）优先，横幅场景改作拱券连排分格。
- 铁律：人物居中近等身；头部嵌进光轮圆盘；四边被装饰框裱死。
- 文字区在顶部或底部拱形嵌板内；人物姿态修长如立柱。
- 留白：装饰框内的纸底即呼吸区；一屏视觉分组 ≤3。

## 七、图形与材质语言

- 线条等宽偏细，发丝与织物下摆卷成鞭线（whiplash curve）阿拉伯纹。
- 构图元素：头后光轮圆盘、拱券、马赛克嵌片、程式化花卉。
- 材质隐喻：石版纸面、金箔嵌片、织物垂坠——一切像被装帧过的圣像页。

## 八、媒介宣称

- mediumClaim：Belle Epoque color lithograph, flat decorative fills with gold leaf accents and subtle paper grain。
- 表面处理：matte 纸面，金饰做哑金不做镜面反光。

## 九、字体图文

- 标题：方正清刻本悦宋 / 思源宋体 SemiBold（新艺术花体感）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层在拱形嵌板位排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "art nouveau decorative poster in the style of Alphonse Mucha, elegant figure framed by a halo disc and ornate mosaic border, flowing hair curving into whiplash arabesque lines, flat muted pastel palette anchored in #F2E8D5 ivory parchment, #D9B475 gilded ochre, #E8C9B8 powder rose and #8A9B6E olive sage, crisp dark lithograph outlines, byzantine gold ornament and stylized flowers, 1890s Belle Epoque color lithograph texture, tall vertical panel composition, serene graceful pose, decorative flatness with delicate tonal shading, no photorealism"
- 负面短语："no photorealism, no anime style, no 3D render, no neon saturated colors, no heavy black shadows, no photographic lighting, no cluttered modern objects, no thick graffiti outlines, no glossy digital gradients, no text, no watermark"
- 色板行："Palette: ivory parchment #F2E8D5, gilded ochre #D9B475, powder rose #E8C9B8, olive sage #8A9B6E, ochre rose red #B56A5A, hair brown #6E5A4E"
- 冲突禁词：photorealism / neon saturated colors / heavy black shadows / 3D render / glossy digital gradients / anime。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：藤蔓舒展派——power2.out 缓入缓出，曲线轨迹如鞭线卷须，落位后静止如圣像。
- 入场：ent-draw-on 装饰框与发丝纹样先描线生长、ent-mask-reveal 拱形嵌板亮相；转场：trn-wipe-mask 装饰框划像、trn-graphic-match 光轮圆盘同构接力。
- 氛围：amb-float-drift 发丝飘带微漂；强调：emp-underline-draw 描金下划线。
- 禁忌：横冲直撞、弹跳过冲、破坏对称装饰框的运动。

## 十二、禁止项与验收清单

- 禁止高饱和撞色；禁止取消装饰边框与光轮；禁止发丝画成整块；禁止现代透视纵深。
- [ ] 1. 头部嵌进光轮圆盘，四边有完整装饰框。
- [ ] 2. 吸管抽查 3 处均为低饱和粉彩+金，无荧光色。
- [ ] 3. 发丝成缕成纹样，卷成鞭线阿拉伯纹。
- [ ] 4. 全部轮廓被深褐石版勾线锁住，无开放边缘。
- [ ] 5. 并排缩略图与已验收帧同属一页「镀金的春天」。
`,
    builtIn: true,
  },
  {
    id: 'fa-monet-impression',
    name: '莫奈印象派',
    nameEn: 'Monet Impressionist Broken Color',
    category: '美术史经典',
    description:
      '雾蒙蒙的港口在碎笔触里若隐若现，一轮橙日烧穿灰蓝，倒影是水面上几笔颤动的短横。中性偏暖、朦胧瞬时，用未调和颜料的并置碎笔让空气呼吸。',
    suitableFor: '光学与色彩感知、大气科学与雾霾、时间与瞬间（同景不同时序列）、视觉神经科学、河口港口生态',
    palette: {
      bg: '#5E7A8A',
      primary: '#3E5566',
      secondary: '#B8C4C4',
      accent: ['#E8703A', '#C9553E'],
    },
    fonts: { display: '思源宋体 Light（轻盈水汽感）', body: '思源黑体 Light' },
    mood: ['朦胧', '瞬时', '呼吸感', '光色分解'],
    forbidden: [
      '禁止变成照片（印象派最大翻车方向——必须处处见笔触）',
      '禁止清晰轮廓与锐利边缘（边缘全部溶进大气）',
      '禁止用黑色画阴影（阴影一律蓝紫）',
      '禁止第二个高饱和暖点与太阳抢戏',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '大气呼吸派：sine.inOut 长周期缓动，一切运动如雾漫过水面，无急停无过冲',
      entranceStyle: '雾中显影（ent-blur-focus）由模糊到聚焦 + 缓慢升起（ent-rise）如日出破雾',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）+ 色彩延续转场（trn-color-carry）大气罩色带过下一幕',
      notes:
        '镜头只许 cam-pan 慢摇与 cam-push-in 极缓推进；背景 amb-breathing 让雾气持续呼吸；停顿处 emp-moving-hold 保持微动不僵死；禁锐利硬切与快速运动',
    },
    mediumClaim: 'impressionist oil on canvas, broken color impasto dabs with exposed canvas ground',
    texture: {
      heroTexture: '未调和纯色的碎笔触并置（visible broken-color dabs, wet-on-wet comma strokes）',
      secondary: ['薄涂处透出的画布织纹', '水面横向短拖笔与天空斜向扫笔'],
      grainLevel: 2,
      grainPromptWord: 'canvas weave showing through thin paint',
      edgeQuality: '零轮廓线——形体由笔触方向暗示，边缘全部溶解进大气',
      agingLevel: '轻微（19 世纪油画的温和陈化）',
    },
    lighting: {
      model: '环境大气光即主角——明暗靠色温对比（暖光冷影）而非明度悬崖（atmospheric envelope light, warm-cool contrast shading）',
      shadow: '阴影一律蓝紫（colored shadows in blue and violet），全画无纯黑',
      gradeName: 'atmospheric-haze-warmcool',
    },
    eraArtifacts: ['薄涂区域露出的画布底色', '1870s 油画的温和陈化暖黄'],
    promptKit: {
      styleSuffix:
        'impressionist oil painting in the style of Claude Monet, broken color brushstrokes of unmixed pigment laid side by side, hazy harbor at sunrise dissolving into atmosphere, palette anchored in #5E7A8A mist blue-gray, #8FA3AD pale haze teal and one burning #E8703A orange sun with broken reflection strokes on water, soft dissolved edges with no outlines, shadows painted in blue and violet never black, visible dabs and comma-shaped strokes, en plein air fleeting light, canvas texture showing through thin passages, luminous tonal unity, 1870s French impressionism, no photorealism, no sharp edges',
      negativePrompt:
        'no photorealism, no sharp edges, no hard outlines, no smooth airbrush gradients, no flat vector shapes, no black shadows, no HDR clarity, no fine architectural detail, no anime style, no text, no watermark',
      paletteLine:
        'Palette: mist blue-gray #5E7A8A, pale haze teal #8FA3AD, sky light gray #B8C4C4, sunrise orange #E8703A, deep reflection red-orange #C9553E, boat shadow blue-black #3E5566',
      bannedWords: ['sharp edges', 'hard outlines', 'black shadows', 'HDR clarity', 'flat vector shapes', 'photorealism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#5E7A8A',
        '--primary': '#3E5566',
        '--secondary': '#B8C4C4',
        '--accent': '#E8703A',
        '--accent-2': '#C9553E',
      },
      grainOverlayOpacity: 0.1,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：莫奈印象派（fa-monet-impression）v1.0

## 一、风格宣言

- 第一眼感觉：雾蒙蒙的港口在碎笔触里若隐若现，一轮橙日烧穿灰蓝，倒影是水面上几笔颤动的短横。
- 来源考证：印象派 1874 年首展得名——莫奈（Claude Monet，1840-1926）《印象·日出》（Impression, soleil levant，1872，48×63cm，巴黎 Marmottan Monet 美术馆藏，inv. 4014）被批评家 Louis Leroy 讥讽为「只是印象」，反成流派名；核心工艺 broken color——未调和颜料以碎笔触直接并置、在画布上完成混色，户外写生（en plein air）抢在光变之前落笔；《鲁昂大教堂》系列（1892-94）与《睡莲》系列延展「同一对象不同时刻」的方法论。参考链接：en.wikipedia.org/wiki/Impression,_Sunrise、marmottan.fr/en/notice/4014/。
- 一句话 DNA：光色分解——未调和颜料在画布上完成混色的呼吸大气。
- 温度与性格：中性偏暖｜朦胧、瞬时、空气在呼吸。
- 适用：光学与色彩感知、大气科学、时间与瞬间、视觉神经科学、河口生态；不适用：需要锐利细节与高信息密度的题材。

## 二、复刻钥匙

1. 未调和纯色碎笔并置、画布上（而非调色板上）完成混色。
2. 单一大气罩色+唯一等明度暖日——太阳靠色相跳出而非明度（黑白照片里太阳几乎消失）。
3. 蓝紫阴影无黑、轮廓全溶——边缘全部溶进大气。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #5E7A8A | mist blue-gray | 雾灰蓝大气罩色 |
| 主色 | #3E5566 | boat shadow blue-black | 船影蓝黑与文字 |
| 次色 | #B8C4C4 | sky light gray | 天光灰白 |
| 强调一 | #E8703A | sunrise orange | 日出橙（唯一高饱和暖点） |
| 强调二 | #C9553E | deep reflection red-orange | 倒影深橙红 |

- 规律：全画笼罩单一大气色（灰蓝雾）；唯一高饱和暖点是太阳及其倒影；阴影一律蓝紫、全画无纯黑；亮雾青 #8FA3AD 作中间层过渡。

## 四、光线模型

- 模型：环境大气光即主角；明暗靠色温对比（暖光冷影）而非明度悬崖；逆光雾景里一切剪影化但边缘松动。
- 英文描述词：atmospheric envelope light, warm-cool contrast shading, colored shadows in blue and violet, no black。
- 调色名：atmospheric-haze-warmcool。

## 五、质感与年代伪影

- 油画碎笔触 3 档（visible broken-color dabs）、画布纹 2 档（canvas weave showing through thin paint）、颗粒 0 档。
- 边缘品质：零轮廓线——形体由笔触方向暗示；做旧等级：轻微。
- 年代伪影：薄涂区域露出画布底色、1870s 油画的温和陈化暖黄。

## 六、画幅与构图律

- 画幅：横幅 3:2 或 16:9；水平三段（天/水/岸）。
- 主体（日、船、桥）偏离中心；前景留给水面笔触表演。
- 同构图可做「系列」——晨昏四联讲时间流逝。
- 留白：雾即留白；一屏视觉分组 ≤2。

## 七、图形与材质语言

- 水面横向短拖笔、天空斜向扫笔、船桅几笔湿画细线。
- 材质隐喻：油彩的物质感——comma 状碎笔、湿画叠湿画、画布织纹透底。

## 八、媒介宣称

- mediumClaim：impressionist oil on canvas, broken color impasto dabs with exposed canvas ground。
- 表面处理：哑光油彩面，禁数字平滑与锐化。

## 九、字体图文

- 标题：思源宋体 Light（轻盈水汽感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以低对比暖白排版，避免锐利黑字破坏大气。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "impressionist oil painting in the style of Claude Monet, broken color brushstrokes of unmixed pigment laid side by side, hazy harbor at sunrise dissolving into atmosphere, palette anchored in #5E7A8A mist blue-gray, #8FA3AD pale haze teal and one burning #E8703A orange sun with broken reflection strokes on water, soft dissolved edges with no outlines, shadows painted in blue and violet never black, visible dabs and comma-shaped strokes, en plein air fleeting light, canvas texture showing through thin passages, luminous tonal unity, 1870s French impressionism, no photorealism, no sharp edges"
- 负面短语："no photorealism, no sharp edges, no hard outlines, no smooth airbrush gradients, no flat vector shapes, no black shadows, no HDR clarity, no fine architectural detail, no anime style, no text, no watermark"
- 色板行："Palette: mist blue-gray #5E7A8A, pale haze teal #8FA3AD, sky light gray #B8C4C4, sunrise orange #E8703A, deep reflection red-orange #C9553E, boat shadow blue-black #3E5566"
- 冲突禁词：sharp edges / hard outlines / black shadows / HDR clarity / flat vector shapes / photorealism。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：大气呼吸派——sine.inOut 长周期缓动，一切运动如雾漫过水面。
- 入场：ent-blur-focus 雾中显影、ent-rise 如日缓升；转场：trn-defocus-dissolve 失焦溶解、trn-color-carry 大气罩色带过下一幕。
- 镜头：cam-pan 慢摇、cam-push-in 极缓推进；氛围：amb-breathing 雾气持续呼吸；停顿：emp-moving-hold 微动不僵死。
- 禁忌：锐利硬切、快速运动、机械匀速位移。

## 十二、禁止项与验收清单

- 禁止照片化；禁止清晰轮廓与锐利边缘；禁止黑色阴影；禁止第二个高饱和暖点。
- [ ] 1. 处处见笔触，无平滑渐变区与数字锐化。
- [ ] 2. 吸管抽查阴影均为蓝紫系，无纯黑。
- [ ] 3. 全画唯一高饱和暖点是太阳及其倒影。
- [ ] 4. 轮廓全部溶解，无锐利边缘与硬勾线。
- [ ] 5. 并排缩略图与已验收帧同属同一片「呼吸的雾」。
`,
    builtIn: true,
  },
  {
    id: 'fa-seurat-pointillism',
    name: '修拉点彩',
    nameEn: 'Seurat Pointillism',
    category: '美术史经典',
    description:
      '退后三步，千万个纯色小点忽然合成一个阳光凝固的午后公园；凑近一看，草地的绿里全是橙点和蓝点在打架。科学、静穆，用互补色点的光学混色把时间冻住。',
    suitableFor: '视网膜光学混色与加色原理、统计与涌现（个体点到整体像）、色彩科学史、社会学横截面、图像压缩与采样',
    palette: {
      bg: '#F2E5C8',
      primary: '#3E5A7A',
      secondary: '#A8B85C',
      accent: ['#E8A05C', '#7A9BB5'],
    },
    fonts: { display: '思源黑体 Medium（几何静穆感）', body: '思源黑体 Light' },
    mood: ['科学', '静穆', '庄严', '涌现'],
    forbidden: [
      '禁止把点画成等距等大的印刷网点（点彩的点有色相任务、疏密呼吸）',
      '禁止局部改用平涂或渐变（一处破功全画穿帮）',
      '禁止点内混色（必须纯色点并置、视网膜上完成混色）',
      '禁止动态奔跑姿态（流派性格是静穆定格）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '节拍器静穆派：linear 与 power1.inOut 的克制位移，元素像檐壁浮雕一样平移定格',
      entranceStyle: '点群错峰聚合（cho-stagger-cascade）小点先散后合成形 + 雾化聚焦（ent-blur-focus）点云对焦成像',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）点群散开重组 + 图形同构接力（trn-graphic-match）',
      notes:
        '人物移动全部侧向平移如乐谱节拍，群组走 cho-stagger-list 等距错峰；强调用 emp-accent-pulse 让互补色点轻振；禁奔跑动势与弹性过冲',
    },
    mediumClaim: 'neo-impressionist oil on canvas, uniform pointillist stippling of pure unmixed pigment',
    texture: {
      heroTexture: '均匀细密的纯色小点（uniform small dots of pure pigment, systematic even touch）',
      secondary: ['受光区黄绿点+橙点、阴影区蓝绿点+紫点的双配方点群', '画框边的一圈蓝橙红小点边饰'],
      grainLevel: 3,
      grainPromptWord: 'pointillist dot stippling as grain',
      edgeQuality: '零线条——轮廓由点的密度边界形成',
      agingLevel: '无（画面高明度如正午）',
    },
    lighting: {
      model: '阳光/阴影两分天下，各由不同点群配方表达；明暗过渡=两种点群的密度交叉（sunlit vs shadow dot recipes, optical mixture luminosity）',
      shadow: '阴影是蓝紫点群，无黑无渐变',
      gradeName: 'optical-sunlit-dots',
    },
    eraArtifacts: ['1880s 画布细纹', '原作式的点彩画框边饰（蓝橙红小点一圈）'],
    promptKit: {
      styleSuffix:
        'pointillist neo-impressionist painting in the style of Georges Seurat, entire scene built from thousands of small distinct dots of pure complementary color mixing optically at distance, sunlit riverside park with stiff frieze-like figures in profile, palette anchored in #A8B85C sunlit grass green, #5E7A4A cool shadow green, #7A9BB5 seine blue and #E8A05C orange accents vibrating against blue, no outlines, no blended gradients, divisionist dot technique with even systematic touch, luminous shimmering surface, calm geometric composition with long horizontal shadows, 1880s chromo-luminarism, dotted painted border, no halftone screen, no photorealism',
      negativePrompt:
        'no halftone screen, no uniform mechanical printing dots, no smooth gradients, no blur, no outlines, no photorealism, no pixel art grid, no impasto brushstrokes, no dark muddy colors, no text, no watermark',
      paletteLine:
        'Palette: sunlit grass green #A8B85C, cool shadow green #5E7A4A, seine blue #7A9BB5, shadow blue-violet #3E5A7A, complementary orange #E8A05C, pale cream white #F2E5C8',
      bannedWords: ['halftone screen', 'mechanical printing dots', 'smooth gradients', 'outlines', 'impasto brushstrokes', 'pixel art grid'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E5C8',
        '--primary': '#3E5A7A',
        '--secondary': '#A8B85C',
        '--accent': '#E8A05C',
        '--accent-2': '#7A9BB5',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：修拉点彩（fa-seurat-pointillism）v1.0

## 一、风格宣言

- 第一眼感觉：退后三步，千万个小色点忽然合成一个阳光凝固的午后公园；凑近一看，草地的绿里全是橙点和蓝点在打架。
- 来源考证：新印象派（Neo-Impressionism）/分色主义（Divisionism）1884-1891；修拉（Georges Seurat，1859-1891）《大碗岛的星期天下午》（A Sunday on La Grande Jatte—1884，1884-86，207.5×308cm，芝加哥艺术学院藏）约 22 万个纯色小点；理论直接来自 Chevreul《色彩同时对比定律》（1839）与 Ogden Rood《现代色彩学》（1879）——并置的互补色点在视网膜上做加色混合，比调色板上的减色混合更亮；修拉自称 chromo-luminarism，Paul Signac 将其推广。参考链接：artic.edu/artworks/27992、en.wikipedia.org/wiki/A_Sunday_Afternoon_on_the_Island_of_La_Grande_Jatte。
- 一句话 DNA：光学混色——互补色点群在视网膜上织出的静穆午后。
- 温度与性格：中性偏暖｜科学、静穆、时间被冻住的庄严。
- 适用：光学混色与加色原理、统计与涌现、色彩科学史、社会学横截面、图像采样；不适用：高速动态与情绪化题材。

## 二、复刻钥匙

1. 纯色小点+互补色对（橙蓝为主）的光学混色——点的色相配方是本体。
2. 檐壁浮雕式静止侧面人物——间距如乐谱节拍。
3. 阳光/阴影两套点群配方与长投影——受光=黄绿点+橙点，阴影=蓝绿点+紫点。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E5C8 | pale cream white | 亮衣米白与高光区 |
| 主色 | #3E5A7A | shadow blue-violet | 影中蓝紫与文字 |
| 次色 | #A8B85C | sunlit grass green | 阳光草绿主场 |
| 强调一 | #E8A05C | complementary orange | 互补橙点 |
| 强调二 | #7A9BB5 | seine blue | 塞纳河蓝 |

- 规律：每块「颜色」实为一组点的统计——受光草地=黄绿点+橙点，阴影草地=蓝绿点+紫点（树荫冷绿 #5E7A4A）；互补色点（橙↔蓝）成对出现制造振动；原作四周还点了一圈蓝橙红小点画框。

## 四、光线模型

- 模型：阳光/阴影两分天下，各由不同点群配方表达；无渐变——明暗过渡=两种点群的密度交叉；整体高明度，无黑。
- 英文描述词：sunlit vs shadow dot recipes, optical mixture luminosity, no blended gradients。
- 调色名：optical-sunlit-dots。

## 五、质感与年代伪影

- 点彩 3 档（uniform small dots of pure pigment）、画布纹 1 档、颗粒 0 档（点即颗粒）。
- 边缘品质：零线条——轮廓由点的密度边界形成；做旧等级：无。
- 年代伪影：1880s 画布细纹、点彩画框边饰。

## 六、画幅与构图律

- 画幅：横幅大场面（原作约 2:3 竖横比的横构图）；水平静态。
- 长投影统一斜向；人物侧面剪影、间距如乐谱节拍。
- 远中近三层景深靠点色温推移；构图几何经过严密草稿（原作 70+ 张习作）。
- 留白：无物理留白——亮点群即呼吸区。

## 七、图形与材质语言

- 零线条；人物剪影程式化如古埃及檐壁浮雕（修拉自言要让现代人「像檐壁上那样走动」）。
- 材质隐喻：均匀的点触即全部工艺——systematic even touch，点的疏密有呼吸但绝不机械等距。

## 八、媒介宣称

- mediumClaim：neo-impressionist oil on canvas, uniform pointillist stippling of pure unmixed pigment。
- 表面处理：哑光油彩点面，禁平涂、禁印刷网点化。

## 九、字体图文

- 标题：思源黑体 Medium（几何静穆感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，可用点状描边呼应点彩但禁网点滤镜。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "pointillist neo-impressionist painting in the style of Georges Seurat, entire scene built from thousands of small distinct dots of pure complementary color mixing optically at distance, sunlit riverside park with stiff frieze-like figures in profile, palette anchored in #A8B85C sunlit grass green, #5E7A4A cool shadow green, #7A9BB5 seine blue and #E8A05C orange accents vibrating against blue, no outlines, no blended gradients, divisionist dot technique with even systematic touch, luminous shimmering surface, calm geometric composition with long horizontal shadows, 1880s chromo-luminarism, dotted painted border, no halftone screen, no photorealism"
- 负面短语："no halftone screen, no uniform mechanical printing dots, no smooth gradients, no blur, no outlines, no photorealism, no pixel art grid, no impasto brushstrokes, no dark muddy colors, no text, no watermark"
- 色板行："Palette: sunlit grass green #A8B85C, cool shadow green #5E7A4A, seine blue #7A9BB5, shadow blue-violet #3E5A7A, complementary orange #E8A05C, pale cream white #F2E5C8"
- 冲突禁词：halftone screen / mechanical printing dots / smooth gradients / outlines / impasto brushstrokes / pixel art grid。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：节拍器静穆派——linear 与 power1.inOut 的克制位移，元素像檐壁浮雕一样平移定格。
- 入场：cho-stagger-cascade 点群错峰聚合成形、ent-blur-focus 点云对焦成像；转场：trn-defocus-dissolve 点群散开重组、trn-graphic-match 同构接力。
- 群组：cho-stagger-list 等距错峰如乐谱节拍；强调：emp-accent-pulse 互补色点轻振。
- 禁忌：奔跑动势、弹性过冲、快速旋转。

## 十二、禁止项与验收清单

- 禁止等距等大印刷网点；禁止局部平涂或渐变；禁止点内混色；禁止动态奔跑姿态。
- [ ] 1. 放大看每个点是纯色，无点内混色与渐变。
- [ ] 2. 受光区与阴影区分别可辨出橙点与蓝紫点配方。
- [ ] 3. 人物为静止侧面剪影，间距均匀如节拍。
- [ ] 4. 无任何轮廓线，形体全靠点密度边界。
- [ ] 5. 并排缩略图与已验收帧同属一个「凝固的午后」。
`,
    builtIn: true,
  },
  {
    id: 'fa-analytic-cubism',
    name: '分析立体主义',
    nameEn: 'Analytical Cubism',
    category: '美术史经典',
    description:
      '一个人被拆成几十块半透明的灰褐碎面，又按另一种逻辑拼回来——凑近全是几何，退远忽然认出发绺和表链。冷调智性克制，像解剖台上的严肃分析。',
    suitableFor: '参考系与多视角（相对论与观察者问题）、投影几何与拓扑、认知科学（大脑拼合物体）、CT 断层扫描原理、现代主义艺术史',
    palette: {
      bg: '#C4BBA8',
      primary: '#3A362E',
      secondary: '#8A7A62',
      accent: ['#A89B85', '#D9D2C0'],
    },
    fonts: { display: '思源黑体 Bold（结构分析感）', body: '思源黑体 Regular' },
    mood: ['智性', '克制', '解剖', '多视点'],
    forbidden: [
      '禁止彩色化（褐灰单色是分析期军规，一上彩就滑进综合立体主义）',
      '禁止把碎面画成硬边彩色玻璃或低多边形 3D',
      '禁止丢掉识别锚点（无锚点=纯抽象，有锚点才是分析）',
      '禁止深空间透视（一切挤在离画布几厘米内）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '解析拼装派：power2.inOut 干脆到位，碎面各自落位后咬合，允许轻微错峰安定',
      entranceStyle: '碎面遮罩逐块拼合（ent-mask-reveal）+ 群组错峰级联（cho-stagger-cascade）中心先密后疏',
      transitionStyle: '同形匹配（trn-match-shape / trn-graphic-match）碎面接力重组下一对象 + 硬切（trn-hard-cut）',
      notes:
        '浅空间纪律——禁纵深推拉，只许 cam-pan 平移；碎面群落位走 emp-overlap-settle 错峰安定；识别锚点（表链/f 孔）最后落位并 emp-accent-pulse 点亮；禁 3D 旋转',
    },
    mediumClaim: 'early modernist oil on canvas, faceted planes filled with short parallel brush hatching',
    texture: {
      heroTexture: '短排笔平行笔触填充的半透明碎面（short parallel hatched strokes, semi-transparent overlapping shards）',
      secondary: ['碎面边缘一侧实一侧虚的消解处理', '嵌进网格的识别锚点（表链、f 孔、字母）'],
      grainLevel: 1,
      grainPromptWord: 'muted canvas tooth',
      edgeQuality: '碎面边缘半实半虚——一侧锐利一侧溶进邻面',
      agingLevel: '轻微（早期现代主义画布的哑光陈化）',
    },
    lighting: {
      model: '非物理光——每个碎面自带明暗小渐变，光向在相邻面片间故意矛盾（contradictory per-facet shading, no single light source）',
      shadow: '无统一投影——明度接力棒在相邻碎面间跳格',
      gradeName: 'faceted-contradiction-gray',
    },
    eraArtifacts: ['1910 年前后油画的哑光陈化层'],
    promptKit: {
      styleSuffix:
        'analytical cubism oil painting in the style of Picasso and Braque circa 1910, subject fractured into overlapping semi-transparent geometric facets seen from multiple viewpoints at once, muted near-monochrome palette anchored in #8A7A62 ochre brown, #A89B85 warm gray, #C4BBA8 pale plane and #3A362E deep charcoal, shallow shifting space with densest fragmentation at center dissolving toward the edges, small recognizable clues like a watch chain or violin f-hole embedded in the grid, short parallel hatched brushstrokes filling each facet, contradictory facet lighting, intellectual austere mood, early modernist canvas, no bright colors, no single-point perspective, no smooth realistic shading',
      negativePrompt:
        'no bright saturated colors, no low-poly 3D render, no stained glass style, no smooth realistic shading, no single viewpoint perspective, no clean vector shapes, no anime, no photorealism, no decorative patterns, no text, no watermark',
      paletteLine:
        'Palette: ochre brown #8A7A62, warm gray-brown #A89B85, pale plane gray #C4BBA8, highlight beige #D9D2C0, charcoal gray-brown #5E5850, deep charcoal #3A362E',
      bannedWords: ['bright saturated colors', 'low-poly 3D render', 'stained glass', 'single viewpoint perspective', 'smooth realistic shading', 'decorative patterns'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C4BBA8',
        '--primary': '#3A362E',
        '--secondary': '#8A7A62',
        '--accent': '#A89B85',
        '--accent-2': '#D9D2C0',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：分析立体主义（fa-analytic-cubism）v1.0

## 一、风格宣言

- 第一眼感觉：一个人被拆成几十块半透明的灰褐碎面，又按另一种逻辑拼回来——凑近全是几何，退远忽然认出发绺和表链。
- 来源考证：立体主义 1907-08 由毕加索（Pablo Picasso，1881-1973）与布拉克（Georges Braque，1882-1963）共同发明，1908-1912 为「分析阶段」（Tate 术语页定义：逐视点解剖对象、碎成多视点叠置的面片、刻意压缩色板以免分散对结构的注意、画面中心密度最高）。代表作：毕加索《卡恩韦勒肖像》（Portrait of Daniel-Henry Kahnweiler，1910 秋，芝加哥艺术学院藏——画商坐了约 30 次，留下发绺、领结、表链等识别锚点）；布拉克《小提琴与调色板》（Violin and Palette，1909，纽约古根海姆美术馆藏）。参考链接：artic.edu/artworks/111060、tate.org.uk/art/art-terms/a/analytical-cubism。
- 一句话 DNA：多视点解剖——褐灰碎面按另一种逻辑重拼对象。
- 温度与性格：冷｜智性、克制、解剖台上的严肃。
- 适用：参考系与多视角、投影几何、认知科学、断层扫描原理、艺术史转折点；不适用：需要暖情绪与装饰感的题材。

## 二、复刻钥匙

1. 褐灰窄色域+半透明碎面叠置——色彩被故意饿死，让位给面片结构。
2. 中心密四角疏的金字塔构图——中心碎面最密、向四角稀释成近空白。
3. 埋 2-3 个可辨认的对象锚点（表链/f 孔/杯口）——像证物一样嵌进网格。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C4BBA8 | pale plane gray | 亮灰面底 |
| 主色 | #3A362E | deep charcoal | 深炭线稿与文字 |
| 次色 | #8A7A62 | ochre brown | 赭褐主碎面 |
| 强调一 | #A89B85 | warm gray-brown | 暖灰褐过渡面 |
| 强调二 | #D9D2C0 | highlight beige | 高光米灰 |

- 规律：近单色的褐灰窄域（AIC 原文 flickering passages of brown, gray, black, and white）；明度接力棒在相邻碎面间跳格；炭灰褐 #5E5850 作暗部中继。

## 四、光线模型

- 模型：非物理光——每个碎面自带一套明暗小渐变，光向在相邻面片间故意矛盾；整体像多个视点的光同时在场。
- 英文描述词：contradictory per-facet shading, shallow shifting light, no single light source。
- 调色名：faceted-contradiction-gray。

## 五、质感与年代伪影

- 油画短排笔 2 档（short parallel hatched strokes 填充每个面片）、画布纹 1 档、颗粒 0 档。
- 边缘品质：碎面边缘一侧实一侧虚（消解进邻面）；做旧等级：轻微。
- 年代伪影：1910 年前后油画的哑光陈化层。

## 六、画幅与构图律

- 画幅：竖幅半身肖像或桌面静物优先。
- 铁律：金字塔/椭圆形的中心聚焦——中心碎面最密、向四角稀释成近空白。
- 浅空间（一切挤在离画布几厘米内）；短直线与浅弧线的脚手架浮在碎面之上。
- 留白：四角的近空白稀释区即留白。

## 七、图形与材质语言

- 短直线与浅弧线的脚手架；面片半透明、边缘一侧实一侧虚。
- 识别锚点（f 孔、表链、领结、字母）像证物一样嵌进网格。
- 材质隐喻：解剖图版的严肃——每个面片被短排笔笔触填充，无装饰无光泽。

## 八、媒介宣称

- mediumClaim：early modernist oil on canvas, faceted planes filled with short parallel brush hatching。
- 表面处理：哑光油彩，禁光泽渲染与 3D 质感。

## 九、字体图文

- 标题：思源黑体 Bold（结构分析感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；模板字母（如 MA JOLIE 式印刷残片）只作为识别锚点由渲染层贴入。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "analytical cubism oil painting in the style of Picasso and Braque circa 1910, subject fractured into overlapping semi-transparent geometric facets seen from multiple viewpoints at once, muted near-monochrome palette anchored in #8A7A62 ochre brown, #A89B85 warm gray, #C4BBA8 pale plane and #3A362E deep charcoal, shallow shifting space with densest fragmentation at center dissolving toward the edges, small recognizable clues like a watch chain or violin f-hole embedded in the grid, short parallel hatched brushstrokes filling each facet, contradictory facet lighting, intellectual austere mood, early modernist canvas, no bright colors, no single-point perspective, no smooth realistic shading"
- 负面短语："no bright saturated colors, no low-poly 3D render, no stained glass style, no smooth realistic shading, no single viewpoint perspective, no clean vector shapes, no anime, no photorealism, no decorative patterns, no text, no watermark"
- 色板行："Palette: ochre brown #8A7A62, warm gray-brown #A89B85, pale plane gray #C4BBA8, highlight beige #D9D2C0, charcoal gray-brown #5E5850, deep charcoal #3A362E"
- 冲突禁词：bright saturated colors / low-poly 3D render / stained glass / single viewpoint perspective / smooth realistic shading / decorative patterns。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：解析拼装派——power2.inOut 干脆到位，碎面各自落位后咬合。
- 入场：ent-mask-reveal 碎面逐块拼合、cho-stagger-cascade 中心先密后疏级联；转场：trn-match-shape / trn-graphic-match 碎面同形接力、trn-hard-cut 章节直切。
- 落位：emp-overlap-settle 错峰安定；锚点强调：emp-accent-pulse 点亮表链与 f 孔。
- 禁忌：纵深推拉、3D 旋转、弹跳、彩色闪光。

## 十二、禁止项与验收清单

- 禁止彩色化；禁止彩色玻璃与低多边形化；禁止丢掉识别锚点；禁止深空间透视。
- [ ] 1. 吸管抽查 5 处全部落在褐灰窄域，无高饱和色。
- [ ] 2. 中心碎面密度明显高于四角，四角接近空白。
- [ ] 3. 画面至少埋有 2 个可辨认的对象锚点。
- [ ] 4. 相邻碎面光向矛盾，无统一光源感。
- [ ] 5. 并排缩略图与已验收帧同属一张「解剖台」。
`,
    builtIn: true,
  },
  {
    id: 'fa-magritte-surreal',
    name: '马格利特超现实',
    nameEn: 'Magritte Surrealism',
    category: '美术史经典',
    description:
      '晴朗得毫无戒心的天空下，一切都画得规规矩矩——除了那个不该在那里的东西：苹果挡住脸，白云飘进房间，男人从天上像雨一样落。冷静、荒谬，彬彬有礼的不安。',
    suitableFor: '语言与符号学（图像与实物之分）、认知偏差与错觉、哲学思想实验、概率与统计悖论、AI 图像生成与表征本体',
    palette: {
      bg: '#7AA3C4',
      primary: '#1E2226',
      secondary: '#E8EDF0',
      accent: ['#7A9B4E', '#B54A32'],
    },
    fonts: { display: '思源宋体 Medium（学院正经感）', body: '思源黑体 Light' },
    mood: ['冷静', '荒谬', '彬彬有礼的不安', '哲学'],
    forbidden: [
      '禁止一屏多个悖论（马格利特一画只说一句谬误）',
      '禁止液态融化与畸变（那是达利）',
      '禁止阴森恐怖化（不安必须彬彬有礼）',
      '禁止炫技光影（光线必须无聊到透明）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '彬彬有礼的荒谬派：power1.inOut 匀速优雅，物体悬浮移动毫不惊讶，落位精确如摆拍',
      entranceStyle: '静默升起（ent-rise）物体悬浮入场 + 遮罩揭示（ent-mask-reveal）幕布式亮相',
      transitionStyle: '冷静硬切（trn-hard-cut）+ 同形替换（trn-match-shape）苹果换成月亮的悖论接力',
      notes:
        '一屏只动一个悖论物；云与苹果走 amb-float-drift 极慢漂浮；镜头正面固定，最多 cam-push-in 极缓推进；禁夸张变形与情绪化晃动',
    },
    mediumClaim: 'smooth academic oil on canvas, matte painted realism with invisible brushwork',
    texture: {
      heroTexture: '无痕平滑的学院油画面（smooth invisible brushwork, clean object edges）',
      secondary: ['物件轮廓干净完整——苹果就是苹果、鸽子就是鸽子', '积云白与天空蓝的固定背景板'],
      grainLevel: 0,
      grainPromptWord: 'smooth matte canvas, almost no grain',
      edgeQuality: '物件边缘干净完整，无可见笔触无轮廓线',
      agingLevel: '无（画面平滑如新，年代感只来自观念）',
    },
    lighting: {
      model: '均匀温和的标准日光——影子存在但轻描淡写，光从不制造戏剧（soft even daylight, deliberately unremarkable lighting）',
      shadow: '轻描淡写的浅影，绝不承担叙事',
      gradeName: 'deadpan-daylight',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'belgian surrealist oil painting in the style of Rene Magritte, impossible everyday objects arranged with deadpan academic smoothness, a man in a dark bowler hat and overcoat, calm daylit sky anchored in #7AA3C4 blue with crisp #E8EDF0 white clouds, #7A9B4E green apple, #1E2226 bowler black and muted #8A8578 stone gray, ordinary scale and lighting made quietly wrong, one single visual paradox at the center, clean invisible brushwork with soft even illumination, frontal stage-like composition, philosophical mystery mood, matte painted realism, no melting forms, no fantasy glow, no collage edges',
      negativePrompt:
        'no melting distortion, no Dali style clutter, no fantasy digital glow, no visible brushstrokes, no collage cutout edges, no horror gore, no neon colors, no chaotic multiple paradoxes, no photographic lens effects, no text, no watermark',
      paletteLine:
        'Palette: magritte sky blue #7AA3C4, cumulus white #E8EDF0, bowler black #1E2226, green apple #7A9B4E, stone warm gray #8A8578, brick red #B54A32',
      bannedWords: ['melting distortion', 'Dali clutter', 'fantasy glow', 'visible brushstrokes', 'collage edges', 'neon colors'],
    },
    rendering: {
      cssVars: {
        '--bg': '#7AA3C4',
        '--primary': '#1E2226',
        '--secondary': '#E8EDF0',
        '--accent': '#7A9B4E',
        '--accent-2': '#B54A32',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：马格利特超现实（fa-magritte-surreal）v1.0

## 一、风格宣言

- 第一眼感觉：晴朗得毫无戒心的天空下，一切都画得规规矩矩——除了那个不该在那里的东西：苹果挡住脸，白云飘进房间，男人从天上像雨一样落。
- 来源考证：超现实主义 1924 年布勒东《超现实主义宣言》立派；比利时画家 René Magritte（1898-1967）走出与达利完全不同的路——用学院级平滑笔法画「错置的日常」。代表作：《形象的叛逆》（The Treachery of Images / Ceci n'est pas une pipe，1929，洛杉矶郡立美术馆 LACMA 藏）；《人子》（The Son of Man，1964，私人收藏——礼帽男面前悬浮青苹果）；《戈尔孔达》（Golconda，1953，休斯顿 Menil Collection——礼帽男如雨点均布天空）。参考链接：collections.lacma.org/object/31931、en.wikipedia.org/wiki/The_Son_of_Man。
- 一句话 DNA：冷静即恐怖——学院级平滑油画里唯一的居中悖论。
- 温度与性格：中性偏冷｜冷静、荒谬、彬彬有礼的不安。
- 适用：语言与符号学、认知偏差、哲学思想实验、统计悖论、AI 表征问题；不适用：需要热烈情绪与快节奏的题材。

## 二、复刻钥匙

1. 学院级平滑笔法+标准日光的「正常感」底座——画面越正常，错置越惊人。
2. 唯一居中的错置悖论（遮挡/悬浮/尺度/里外）——一图一个谬误，绝不堆砌。
3. 礼帽男、青苹果、积云、鸽子的可复用符号库。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #7AA3C4 | magritte sky blue | 马格利特天蓝背景板 |
| 主色 | #1E2226 | bowler black | 礼帽墨黑剪影与文字 |
| 次色 | #E8EDF0 | cumulus white | 积云白 |
| 强调一 | #7A9B4E | green apple | 青苹果绿 |
| 强调二 | #B54A32 | brick red | 砖红点缀 |

- 规律：日光下的中饱和「正常色」——颜色越不惊人，错置越惊人；黑色只给礼帽大衣等剪影级道具；石墙暖灰 #8A8578 作建筑中景；天空蓝+云白几乎是固定背景板。

## 四、光线模型

- 模型：均匀温和的阴天/标准日光——影子存在但轻描淡写；光从不制造戏剧（戏剧只属于观念）；《光之帝国》式昼夜矛盾光可做高阶变体。
- 英文描述词：soft even daylight, understated shadows, deliberately unremarkable lighting。
- 调色名：deadpan-daylight。

## 五、质感与年代伪影

- 平滑油画 1 档（smooth invisible brushwork）、画布纹 0-1 档、颗粒 0 档。
- 边缘品质：物件轮廓干净完整；做旧等级：无——画面平滑如新，年代感只来自观念。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：竖幅或方幅的舞台式摆拍。
- 铁律：正面居中构图；地平线平直、天空占半；单一悖论居于视觉中心。
- 重复元素（礼帽男）按网格阵列；荒谬全部发生在组合关系上：尺度错置、悬浮、里外互换、昼夜同框。
- 留白：天空即留白；一屏视觉分组 ≤2。

## 七、图形与材质语言

- 无可见笔触无轮廓线——形体靠平滑退晕塑造。
- 物件轮廓干净完整（苹果就是苹果、鸽子就是鸽子），符号库：礼帽男、青苹果、积云、鸽子、门窗、幕布。
- 材质隐喻：哑光画布上的「假真实」——一切质感服务于可信，可信服务于荒谬。

## 八、媒介宣称

- mediumClaim：smooth academic oil on canvas, matte painted realism with invisible brushwork。
- 表面处理：matte 平滑，禁 3D 光泽、禁摄影镜头效果。

## 九、字体图文

- 标题：思源宋体 Medium（学院正经感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；「这不是……」式点题文案由渲染层以手写体贴入（致敬 Ceci n'est pas une pipe）。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "belgian surrealist oil painting in the style of Rene Magritte, impossible everyday objects arranged with deadpan academic smoothness, a man in a dark bowler hat and overcoat, calm daylit sky anchored in #7AA3C4 blue with crisp #E8EDF0 white clouds, #7A9B4E green apple, #1E2226 bowler black and muted #8A8578 stone gray, ordinary scale and lighting made quietly wrong, one single visual paradox at the center, clean invisible brushwork with soft even illumination, frontal stage-like composition, philosophical mystery mood, matte painted realism, no melting forms, no fantasy glow, no collage edges"
- 负面短语："no melting distortion, no Dali style clutter, no fantasy digital glow, no visible brushstrokes, no collage cutout edges, no horror gore, no neon colors, no chaotic multiple paradoxes, no photographic lens effects, no text, no watermark"
- 色板行："Palette: magritte sky blue #7AA3C4, cumulus white #E8EDF0, bowler black #1E2226, green apple #7A9B4E, stone warm gray #8A8578, brick red #B54A32"
- 冲突禁词：melting distortion / Dali clutter / fantasy glow / visible brushstrokes / collage edges / neon colors。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：彬彬有礼的荒谬派——power1.inOut 匀速优雅，物体悬浮移动毫不惊讶。
- 入场：ent-rise 物体静默悬浮升起、ent-mask-reveal 幕布式亮相；转场：trn-hard-cut 冷静直切、trn-match-shape 苹果换成月亮的同形悖论接力。
- 氛围：amb-float-drift 云与苹果极慢漂浮；镜头：正面固定，最多 cam-push-in 极缓推进。
- 禁忌：夸张变形、情绪化晃动、一屏多个悖论同时动。

## 十二、禁止项与验收清单

- 禁止一屏多个悖论；禁止液态融化；禁止阴森恐怖化；禁止炫技光影。
- [ ] 1. 全画只有一个错置悖论，且居于视觉中心。
- [ ] 2. 无可见笔触，物件边缘干净完整。
- [ ] 3. 光线均匀无聊，影子轻描淡写。
- [ ] 4. 吸管抽查天空蓝与云白落在固定背景板色域。
- [ ] 5. 并排缩略图与已验收帧同属一场「彬彬有礼的不安」。
`,
    builtIn: true,
  },
  {
    id: 'fa-op-art',
    name: '欧普艺术',
    nameEn: 'Op Art Optical Illusion',
    category: '美术史经典',
    description:
      '一张纯黑白的几何图案，盯两秒开始晃、开始冒出并不存在的灰色和彩边——画没动，是你的视觉系统在动。精密、催眠，实验室级的挑衅。',
    suitableFor: '视觉系统与神经科学（侧抑制/运动检测/残像）、波与干涉（莫尔纹即拍频）、周期函数与频率调制、注意力与眩晕机制、图形学抗锯齿原理',
    palette: {
      bg: '#F7F7F2',
      primary: '#0D0D0D',
      secondary: '#8C8C8C',
      accent: ['#3E7A8A', '#D9683E'],
    },
    fonts: { display: '思源黑体 Heavy（几何硬边感）', body: '思源黑体 Regular' },
    mood: ['精密', '催眠', '实验室', '视错觉'],
    forbidden: [
      '禁止渐变与软边（错觉靠硬边频率，一柔就死）',
      '禁止加入具象物（满幅无主体、无地平线、无物象）',
      '禁止黑白之外随手加彩（要加必须等明度成对）',
      '禁止把波纹画歪画抖（数学精度是可信度本体）',
      '禁止 styleSuffix 使用在世画家人名（规避 Bridget Riley）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '函数精度派：linear 与 steps 的机械律动，一切运动按周期函数驱动，零手感零随机',
      entranceStyle: '线条扫描生成（ent-draw-on）平行线按频率排布 + 遮罩揭示（ent-mask-reveal）硬边推开',
      transitionStyle: '波形形变（trn-shape-morph）周期图形连续变频 + 闪切（trn-flash-cut）黑白反转',
      notes:
        '错觉本体已在画面内——动效只做频率微调，扰动区走 amb-breathing 低幅波动；数据强调走 dat-line-draw 精密描线；禁手绘抖动、禁缓动过冲、禁色彩渐变',
    },
    mediumClaim: 'flat screenprint-grade optical graphic, razor-clean hard edges with mathematically modulated line spacing',
    texture: {
      heroTexture: '零颗粒零纹理零笔触的丝网印刷级平面——唯一工艺是精度本身（razor-clean hard edges, flat screenprint finish）',
      secondary: ['线宽与间距按函数渐变的频率调制图形'],
      grainLevel: 0,
      grainPromptWord: 'zero grain, razor clean flat print',
      edgeQuality: '数学级刀切硬边，零手绘抖动',
      agingLevel: '无（精度即现代）',
    },
    lighting: {
      model: '无光照概念——明暗即黑白图形密度，观看时产生的闪烁震颤残像是光效的全部来源（no lighting, figure-ground flicker, moire interference as perceived motion）',
      shadow: '无阴影——黑白即图底',
      gradeName: 'no-light-flicker',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        '1960s op art optical illusion graphic, hard-edged black and white geometric pattern of undulating parallel lines and warping grids creating physical sensations of vibration movement and phantom gray afterimages, strict palette anchored in #0D0D0D ink black and #F7F7F2 paper white, precise mechanical curves with mathematically modulated spacing and frequency, moire interference and figure-ground flicker, flat screenprint finish with razor clean edges, full-bleed abstract composition with no horizon and no objects, retinal art perceptual experiment mood, museum-grade mid-century optical abstraction, no color, no gradients, no texture grain, no photorealism',
      negativePrompt:
        'no color unless equiluminant stripes, no gradients, no soft blurry edges, no texture grain, no perspective scene, no objects or figures, no psychedelic melting typography, no hand-drawn wobble, no 3D render, no text, no watermark',
      paletteLine:
        'Palette: ink black #0D0D0D, paper white #F7F7F2, perceptual gray #8C8C8C, equiluminant cool teal #3E7A8A, equiluminant warm orange #D9683E',
      bannedWords: ['gradients', 'soft blurry edges', 'texture grain', 'objects or figures', 'hand-drawn wobble', 'psychedelic melting'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F7F2',
        '--primary': '#0D0D0D',
        '--secondary': '#8C8C8C',
        '--accent': '#3E7A8A',
        '--accent-2': '#D9683E',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：欧普艺术（fa-op-art）v1.0

## 一、风格宣言

- 第一眼感觉：一张纯黑白的几何图案，盯两秒开始晃、开始冒出并不存在的灰色和彩边——画没动，是你的视觉系统在动。
- 来源考证：Op Art（Optical Art）1960 年代成派，1965 年 MoMA 特展《The Responsive Eye》（策展 William C. Seitz，约 123 件作品）为加冕礼——观众当场报告眩晕与「画在动」。先声是 Victor Vasarely（1906-1997）《Zebra》（1938）；黑白巅峰期代表作如 MoMA 藏 1964 年《Current》（波状平行线引发视震颤与残像；作者 Bridget Riley 1931 年生仍在世，故本条 styleSuffix 只用流派词不进人名）。参考链接：moma.org/collection/terms/op-art、moma.org/interactives/moma_through_time/1960/the-responsive-eye/。
- 一句话 DNA：生理级视错觉——黑白硬边周期结构对视网膜的直接攻击。
- 温度与性格：冷｜精密、催眠、实验室级的挑衅。
- 适用：视觉神经科学、波与干涉、周期函数与频率调制、注意力机制、抗锯齿原理；不适用：叙事性场景与人物题材。

## 二、复刻钥匙

1. 黑白两色+刀切硬边的周期图形——一切「第三色」必须是视错觉产物。
2. 线宽/间距的函数级渐变制造波面与鼓包——频率调制是造型语言。
3. 满幅无物象、留一处扰动奇点做焦点——扰动区即「焦点」。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F7F2 | paper white | 纸白（二元之一） |
| 主色 | #0D0D0D | ink black | 墨黑（二元之一） |
| 次色 | #8C8C8C | perceptual gray | 知觉灰（眼睛看出的幻色，不实际涂） |
| 强调一 | #3E7A8A | equiluminant cool teal | 等明度冷青（彩色变体期） |
| 强调二 | #D9683E | equiluminant warm orange | 等明度暖橙（彩色变体期） |

- 规律：黑白期两色军规、边缘刀切；一切「第三色」必须是视错觉产物；彩色变体必须等明度（明度一齐、色相打架）。

## 四、光线模型

- 模型：无光照概念；明暗即黑白图形密度；观看时产生的闪烁、震颤、残像是「光效」的全部来源。
- 英文描述词：no lighting, figure-ground flicker, moire interference as perceived motion。
- 调色名：no-light-flicker。

## 五、质感与年代伪影

- 全部 0 档——零颗粒零纹理零笔触的丝网印刷级平面；唯一「工艺」是精度本身。
- 边缘品质：数学级刀切硬边，零手绘抖动；做旧等级：无。
- 年代伪影：无（精度即现代）。

## 六、画幅与构图律

- 画幅：方形画幅优先。
- 铁律：满幅均匀场+一处波形扰动（扰动区即焦点）；对称或周期结构被一个奇点打破。
- 图形满幅无主体、无地平线、无物象；观看距离本身是构图参数。
- 留白：无传统留白——均匀周期场即底。

## 七、图形与材质语言

- 数学级精密的平行线、同心圆、棋盘、波纹——线宽与间距按函数渐变（频率调制）。
- 材质隐喻：丝网印刷的绝对平面——没有材质，只有图形与频率。

## 八、媒介宣称

- mediumClaim：flat screenprint-grade optical graphic, razor-clean hard edges with mathematically modulated line spacing。
- 表面处理：绝对平面，禁颗粒、禁纹理、禁光泽。

## 九、字体图文

- 标题：思源黑体 Heavy（几何硬边感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以高对比黑白排版，避免落入波纹扰动区。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写；规避在世画家人名）：
  "1960s op art optical illusion graphic, hard-edged black and white geometric pattern of undulating parallel lines and warping grids creating physical sensations of vibration movement and phantom gray afterimages, strict palette anchored in #0D0D0D ink black and #F7F7F2 paper white, precise mechanical curves with mathematically modulated spacing and frequency, moire interference and figure-ground flicker, flat screenprint finish with razor clean edges, full-bleed abstract composition with no horizon and no objects, retinal art perceptual experiment mood, museum-grade mid-century optical abstraction, no color, no gradients, no texture grain, no photorealism"
- 负面短语："no color unless equiluminant stripes, no gradients, no soft blurry edges, no texture grain, no perspective scene, no objects or figures, no psychedelic melting typography, no hand-drawn wobble, no 3D render, no text, no watermark"
- 色板行："Palette: ink black #0D0D0D, paper white #F7F7F2, perceptual gray #8C8C8C, equiluminant cool teal #3E7A8A, equiluminant warm orange #D9683E"
- 冲突禁词：gradients / soft blurry edges / texture grain / objects or figures / hand-drawn wobble / psychedelic melting。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：函数精度派——linear 与 steps 的机械律动，一切运动按周期函数驱动。
- 入场：ent-draw-on 平行线按频率扫描生成、ent-mask-reveal 硬边推开；转场：trn-shape-morph 周期图形连续变频、trn-flash-cut 黑白反转闪切。
- 氛围：amb-breathing 扰动区低幅波动；数据：dat-line-draw 精密描线。
- 禁忌：手绘抖动、缓动过冲、色彩渐变、随机噪声。

## 十二、禁止项与验收清单

- 禁止渐变与软边；禁止具象物；禁止随手加彩；禁止波纹歪抖；禁止在世画家人名。
- [ ] 1. 全画只有 #0D0D0D 与 #F7F7F2 两色（或等明度成对彩纹）。
- [ ] 2. 所有边缘刀切锐利，放大无模糊无抗锯齿灰边残留感。
- [ ] 3. 线宽与间距呈函数级渐变，无随机乱纹。
- [ ] 4. 满幅无具象物、无地平线，有且仅有一处扰动奇点。
- [ ] 5. 并排缩略图与已验收帧同属一场「视网膜实验」。
`,
    builtIn: true,
  },
  {
    id: 'fa-brucke-woodcut',
    name: '表现主义木刻',
    nameEn: 'Die Brücke Expressionist Woodcut',
    category: '美术史经典',
    description:
      '黑色像被斧头劈出来的——人脸削成面具、身体折成锐角，每一刀都还留着木头的抵抗。生猛、焦虑，青年的愤怒与真诚。',
    suitableFor: '情绪与心理健康（焦虑抑郁的视觉母语）、城市化与异化、一战前欧洲史、印刷与版画技术史、观点强烈的社科评论',
    palette: {
      bg: '#F2E3C4',
      primary: '#1A1612',
      secondary: '#C42E1E',
      accent: ['#2E6E5E', '#E8A020'],
    },
    fonts: { display: '方正粗谭黑 / 思源黑体 Heavy（刀刻粗粝感）', body: '思源黑体 Regular' },
    mood: ['生猛', '焦虑', '愤怒', '真诚'],
    forbidden: [
      '禁止把刀痕修干净（毛刺与崩茬是灵魂）',
      '禁止解剖正确的优美人体（扭曲即诚实）',
      '禁止自然主义配色（颜色服从情绪不服从物体）',
      '禁止精细排线（那是铜版/钢版血统）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '刀劈斧凿派：power4.out 暴力入场急刹，允许震颤与顿帧，节奏如版画拓印的砸落',
      entranceStyle: '冲击帧入场（ent-impact-frame）黑形砸进画面 + 硬弹入（ent-pop-scale）刀口式亮相',
      transitionStyle: '硬切（trn-hard-cut）+ 闪切（trn-flash-cut）如换版拓印',
      notes:
        '关键词用 txt-keyword-pop 砸出；强调走 emp-hit-stop 顿帧与 emp-shake 震颤配木刻黑框；禁优雅缓动、禁柔和溶解、禁小清新弹性',
    },
    mediumClaim: 'hand-carved expressionist woodcut relief print, uneven hand-inked coverage on aged paper',
    texture: {
      heroTexture: '粗刀直挖的黑色大形与锯齿刀口（raw gouged woodcut marks, visible wood grain）',
      secondary: ['手工拓印的油墨不匀', '套版错位的彩色色块', '陈年纸黄的纸纹'],
      grainLevel: 3,
      grainPromptWord: 'coarse wood grain and uneven hand-printed ink',
      edgeQuality: '锯齿刀口与崩茬毛刺全部保留',
      agingLevel: '明显（1905 年代手工拓印的陈年纸黄与毛边）',
    },
    lighting: {
      model: '无光照模型——黑白即光暗的表现主义宣言（no naturalistic lighting, black-white as pure expression, carved highlights）',
      shadow: '阴影是整片压黑，高光是留白的刀口',
      gradeName: 'carved-black-white',
    },
    eraArtifacts: ['手工拓印的油墨不匀与套版错位', '陈年纸黄与纸边毛边'],
    promptKit: {
      styleSuffix:
        'german expressionist woodcut print in the style of Die Brucke artists Kirchner and Heckel, bold gouged black shapes with raw jagged knife marks and visible wood grain, emotionally distorted angular figures with mask-like faces, flat unmixed color blocks anchored in #F2E3C4 aged paper, #1A1612 carved ink black, #C42E1E vermilion and #2E6E5E copper green, uneven hand-printed ink coverage, primitive direct carving energy, cramped confrontational composition with tilted space, 1905 Dresden avant-garde rebellion mood, high contrast handmade relief print texture, no fine detail, no smooth curves, no photorealism',
      negativePrompt:
        'no fine crosshatching, no smooth elegant curves, no clean vector lines, no soft gradients, no delicate detail, no pastel gentle colors, no photorealism, no anime, no decorative ornament borders, no text, no watermark',
      paletteLine:
        'Palette: aged paper yellow #F2E3C4, carved ink black #1A1612, vermilion #C42E1E, copper green #2E6E5E, chrome yellow #E8A020, prussian blue #2E4A6E',
      bannedWords: ['fine crosshatching', 'smooth elegant curves', 'clean vector lines', 'soft gradients', 'pastel gentle colors', 'delicate detail'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E3C4',
        '--primary': '#1A1612',
        '--secondary': '#C42E1E',
        '--accent': '#2E6E5E',
        '--accent-2': '#E8A020',
      },
      grainOverlayOpacity: 0.14,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：表现主义木刻（fa-brucke-woodcut）v1.0

## 一、风格宣言

- 第一眼感觉：黑色像被斧头劈出来的——人脸削成面具、身体折成锐角，每一刀都还留着木头的抵抗。
- 来源考证：桥社（Die Brücke）1905 年 6 月 7 日成立于德累斯顿（Kirchner、Heckel、Schmidt-Rottluff、Bleyl 四名建筑系学生），1913 年解散——此刻被公认为德国表现主义诞生。木刻是其签名媒介：粗刀直挖、保留木纹与刀口毛刺、故意不匀的手工油墨。代表作：Kirchner 手刻《桥社纲领》（Programm der Künstlergruppe Brücke，1906，MoMA 藏）；Heckel《躺卧的 Fränzi》（Fränzi Reclining，1910 彩色木刻，MoMA 藏——面具化脸孔与锯开分色印刷）。参考链接：moma.org/s/ge/curated_ge/styles/brucke.html、en.wikipedia.org/wiki/Die_Brücke。
- 一句话 DNA：黑是挖出来的——刀痕暴露、形体扭曲、油墨不匀的德国刀法。
- 温度与性格：冷｜生猛、焦虑、青年的愤怒与真诚。
- 适用：情绪与心理健康、城市化与异化、一战前欧洲史、版画技术史、强观点社科评论；不适用：柔和治愈与精密图表题材。

## 二、复刻钥匙

1. 粗刀直挖的黑色大形+锯齿刀口——黑版统治画面 40-60%。
2. 面具脸+锐角化形体的情绪变形——情绪优先于解剖。
3. 纸黄底上一版一色的非自然任意色——绿脸红天合法。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E3C4 | aged paper yellow | 陈年纸黄底 |
| 主色 | #1A1612 | carved ink black | 刀刻墨黑主版 |
| 次色 | #C42E1E | vermilion | 朱红色版 |
| 强调一 | #2E6E5E | copper green | 铜绿色版 |
| 强调二 | #E8A020 | chrome yellow | 铬黄色版 |

- 规律：黑版统治画面 40-60%；彩色为非自然主义任意色、一版一色不调和；纸黄底透过一切油墨呼吸；普鲁士蓝 #2E4A6E 作冷色补充版。

## 四、光线模型

- 模型：无光照模型——黑白即光暗的表现主义宣言；「高光」是留白的刀口，「阴影」是整片压黑。
- 英文描述词：no naturalistic lighting, black-white as pure expression, carved highlights。
- 调色名：carved-black-white。

## 五、质感与年代伪影

- 木纹 3 档（visible wood grain in print）、油墨不匀 2 档（uneven hand-inked coverage）、纸纹 2 档、套版错位 1 档。
- 边缘品质：三角刀口、锯齿边、崩茬毛刺全部保留；做旧等级：明显。
- 年代伪影：手工拓印的油墨不匀与套版错位、陈年纸黄与纸边毛边。

## 六、画幅与构图律

- 画幅：竖幅为主，人物顶格塞满画框（压迫感）。
- 空间倾斜、地平线歪；群像挤叠如城市人潮。
- 边框常由刀痕自然形成毛边；负形（白）与正形（黑）咬合极紧。
- 留白：留白即刀口——白是挖出来的形，不是空出来的底。

## 七、图形与材质语言

- 无「线条」只有刀痕——三角刀口、锯齿边、崩茬毛刺。
- 形体锐角化、拉长或压扁；脸孔面具化（受非洲与大洋洲雕刻启发）。
- 材质隐喻：木头的抵抗——每一刀都留下木纹与崩茬，油墨压上去深浅不匀。

## 八、媒介宣称

- mediumClaim：hand-carved expressionist woodcut relief print, uneven hand-inked coverage on aged paper。
- 表面处理：手工拓印面，禁数字平滑、禁矢量干净边。

## 九、字体图文

- 标题：方正粗谭黑 / 思源黑体 Heavy（刀刻粗粝感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；标题字由渲染层以粗黑块状字排版，可加轻微毛边呼应刀口。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "german expressionist woodcut print in the style of Die Brucke artists Kirchner and Heckel, bold gouged black shapes with raw jagged knife marks and visible wood grain, emotionally distorted angular figures with mask-like faces, flat unmixed color blocks anchored in #F2E3C4 aged paper, #1A1612 carved ink black, #C42E1E vermilion and #2E6E5E copper green, uneven hand-printed ink coverage, primitive direct carving energy, cramped confrontational composition with tilted space, 1905 Dresden avant-garde rebellion mood, high contrast handmade relief print texture, no fine detail, no smooth curves, no photorealism"
- 负面短语："no fine crosshatching, no smooth elegant curves, no clean vector lines, no soft gradients, no delicate detail, no pastel gentle colors, no photorealism, no anime, no decorative ornament borders, no text, no watermark"
- 色板行："Palette: aged paper yellow #F2E3C4, carved ink black #1A1612, vermilion #C42E1E, copper green #2E6E5E, chrome yellow #E8A020, prussian blue #2E4A6E"
- 冲突禁词：fine crosshatching / smooth elegant curves / clean vector lines / soft gradients / pastel gentle colors / delicate detail。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：刀劈斧凿派——power4.out 暴力入场急刹，节奏如版画拓印的砸落。
- 入场：ent-impact-frame 黑形砸进画面、ent-pop-scale 刀口式硬弹入；转场：trn-hard-cut 硬切、trn-flash-cut 闪切如换版拓印。
- 强调：emp-hit-stop 顿帧、emp-shake 震颤配木刻黑框；文字：txt-keyword-pop 关键词砸出。
- 禁忌：优雅缓动、柔和溶解、小清新弹性、匀速漂移。

## 十二、禁止项与验收清单

- 禁止刀痕修干净；禁止优美人体；禁止自然主义配色；禁止精细排线。
- [ ] 1. 黑版面积占画面 40-60%，黑是大形不是描线。
- [ ] 2. 刀口有锯齿与崩茬毛刺，无平滑曲线。
- [ ] 3. 人物形体扭曲锐角化，脸孔面具化。
- [ ] 4. 彩色为一版一色平涂，允许套版错位与油墨不匀。
- [ ] 5. 并排缩略图与已验收帧同属一块「愤怒的木板」。
`,
    builtIn: true,
  },
  {
    id: 'fa-caravaggio-tenebrism',
    name: '卡拉瓦乔明暗法',
    nameEn: 'Caravaggist Tenebrism',
    category: '美术史经典',
    description:
      '一间黑得看不见墙的屋子，一道光从高处斜切进来，正好停在那只抬起的手上——故事发生在光与暗的国境线上。戏剧、神圣，屏住呼吸的一秒。',
    suitableFor: '悬念揭示章节的默认皮肤（答案=光落点）、光学与阴影原理、解剖学与医学史、历史转折点叙事、犯罪科学与法医',
    palette: {
      bg: '#0F0B08',
      primary: '#F2E0C4',
      secondary: '#E8C49B',
      accent: ['#8A2E22', '#B5762E'],
    },
    fonts: { display: '思源宋体 Bold（巴洛克庄重感）', body: '思源宋体 Regular' },
    mood: ['戏剧', '神圣', '屏息', '明暗对决'],
    forbidden: [
      '禁止补光（第二光源即穿帮）',
      '禁止黑场里藏可读细节（黑必须真黑）',
      '禁止把光做成体积光雾柱（是切割不是氛围）',
      '禁止美化人物（写实的皱纹与脏污是可信度来源）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '追光切割派：power3.inOut 克制推进，光束移动果断，人物定格在决定性瞬间',
      entranceStyle: '遮罩揭示（ent-mask-reveal）光束扫亮暗场 + 雾化聚焦（ent-blur-focus）从黑暗浮出',
      transitionStyle: '入黑转场（trn-dip-black）黑场即幕布 + 硬切（trn-hard-cut）',
      notes:
        '强调即打光——dat-spotlight-dim 聚光压暗其余；cam-push-in 缓推向光落点；决定性手势走 emp-moving-hold 微持续；禁全屏亮化与漂浮光斑',
    },
    mediumClaim: 'baroque oil on canvas, rich multi-layer glazing with aged varnish depth',
    texture: {
      heroTexture: '多层罩染的油画深度（rich oil glazing, soft lost edges into darkness）',
      secondary: ['受光边缘锐、背光边缘溶进黑场的双边缘处理', '陈化清漆的琥珀深度'],
      grainLevel: 1,
      grainPromptWord: 'fine old-master canvas grain',
      edgeQuality: '受光边缘锐利、背光边缘直接溶进黑场',
      agingLevel: '轻微（aged varnish depth 陈化清漆）',
    },
    lighting: {
      model: '单一硬质定向光——高位侧窗角度+陡峭衰减，无补光无环境光，光落点即叙事焦点（single hard raking light from high side, steep falloff to black, no fill light）',
      shadow: '黑场占画面 50-70%，背光即被黑场吞噬',
      gradeName: 'tenebrist-single-beam',
    },
    eraArtifacts: ['陈年油画罩染的琥珀化清漆层'],
    promptKit: {
      styleSuffix:
        'baroque tenebrist oil painting in the style of Caravaggio, near-black background swallowing the room anchored in #0F0B08, one hard diagonal beam of light from a high side window carving lifelike figures out of darkness, warm candlelit flesh tones #E8C49B against deep crimson #8A2E22 drapery and ochre gold #B5762E, dramatic frozen gesture at a decisive moment, unidealized realistic faces and hands, rich oil glazing with soft lost edges, chiaroscuro contrast pushed to theatrical extreme, intimate close-up staging like a spotlit stage, sacred suspense and revelation mood, 1600 Roman baroque, no flat lighting, no photographic look',
      negativePrompt:
        'no flat even lighting, no multiple light sources, no fill light, no black and white photography, no venetian blind shadows, no HDR glow, no fantasy magic light, no smooth digital painting, no bright daylight, no text, no watermark',
      paletteLine:
        'Palette: devouring black #0F0B08, dark brown transition #4A3A28, lit flesh #E8C49B, brightest highlight #F2E0C4, deep crimson #8A2E22, ochre gold #B5762E',
      bannedWords: ['flat even lighting', 'fill light', 'venetian blind shadows', 'HDR glow', 'bright daylight', 'black and white photography'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0F0B08',
        '--primary': '#F2E0C4',
        '--secondary': '#E8C49B',
        '--accent': '#8A2E22',
        '--accent-2': '#B5762E',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.5,
    },
    design: `# DESIGN：卡拉瓦乔明暗法（fa-caravaggio-tenebrism）v1.0

## 一、风格宣言

- 第一眼感觉：一间黑得看不见墙的屋子，一道光从高处斜切进来，正好停在那只抬起的手上——故事发生在光与暗的国境线上。
- 来源考证：巴洛克初期 1600 年前后；卡拉瓦乔（Michelangelo Merisi da Caravaggio，1571-1610）把 chiaroscuro（明暗对照）推到 tenebrism（黑暗主义）：黑场吞掉环境、单束高位侧光切亮决定性瞬间。代表作：《圣马太蒙召》（The Calling of Saint Matthew，1599-1600，322×340cm，罗马圣王路易堂 Contarelli 礼拜堂原址在挂——光束斜切进税吏的暗室指向马太）；《朱迪斯斩首荷罗孚尼》（约 1599，罗马巴贝里尼宫国立古代艺术馆藏）。整个欧洲随之出现「卡拉瓦乔主义者」（Caravaggisti）浪潮。参考链接：en.wikipedia.org/wiki/The_Calling_of_St_Matthew_(Caravaggio)、artincontext.org/the-calling-of-st-matthew-by-caravaggio/。
- 一句话 DNA：光暗国境线——黑场吞掉一切，单束侧光切亮决定性瞬间。
- 温度与性格：暖｜戏剧、神圣、屏住呼吸的一秒。
- 适用：悬念揭示、光学与阴影、解剖学与医学史、历史转折点、法医叙事；不适用：轻快日常与高明度信息图。

## 二、复刻钥匙

1. 黑场 50-70%+单束高位侧光——无补光无环境光，黑就是舞台幕布。
2. 暖肤/深红/赭金的窄暖色受光区——受光区窄而集中、全是暖色。
3. 决定性手势停在光暗边界——光落点=叙事焦点，手势是构图的箭头。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0F0B08 | devouring black | 吞噬性黑场 |
| 主色 | #F2E0C4 | brightest highlight | 最亮高光与文字 |
| 次色 | #E8C49B | lit flesh | 受光肤色 |
| 强调一 | #8A2E22 | deep crimson | 深红衣饰 |
| 强调二 | #B5762E | ochre gold | 赭金 |

- 规律：黑场占画面 50-70%；受光区窄而集中、全是暖色（肤、红、金）；暗棕过渡 #4A3A28 作明暗接壤带；无环境色无天空；明暗比可达 8:1。

## 四、光线模型

- 模型：单一硬质定向光（高位侧窗/舞台追光角度）+ 陡峭衰减；无补光无环境光；光落点=叙事焦点，光路本身可见如实体。
- 英文描述词：single hard raking light from high side, steep falloff to black, no fill light, light beam as narrative pointer。
- 调色名：tenebrist-single-beam。

## 五、质感与年代伪影

- 油画多层罩染 2 档（rich oil glazing）、画布纹 1 档、颗粒 0 档；做旧陈化 1 档（aged varnish depth 可选）。
- 边缘品质：受光边缘锐、背光边缘直接溶进黑场；做旧等级：轻微。
- 年代伪影：陈年油画罩染的琥珀化清漆层。

## 六、画幅与构图律

- 画幅：横幅群像或竖幅单人，近景半身挤在前台（观众就在桌边）。
- 对角线光路统领视线；决定性手势/器物停在光暗边界上。
- 背景零信息——黑场里不藏可读细节。
- 留白：黑场即留白，也即悬念。

## 七、图形与材质语言

- 无轮廓线；形体从黑暗里被光「切」出来。
- 人物写实不美化（脏脚、皱纹、市井面孔入圣画）；手势是构图的箭头。
- 材质隐喻：罩染油彩的深邃——布料的垂坠、皮肤的温度、金属的哑光反射都在窄光带里完成。

## 八、媒介宣称

- mediumClaim：baroque oil on canvas, rich multi-layer glazing with aged varnish depth。
- 表面处理：深色罩染面，禁数字平滑与 HDR 辉光。

## 九、字体图文

- 标题：思源宋体 Bold（巴洛克庄重感）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以暖白（#F2E0C4）置于黑场区，模拟受光文字。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "baroque tenebrist oil painting in the style of Caravaggio, near-black background swallowing the room anchored in #0F0B08, one hard diagonal beam of light from a high side window carving lifelike figures out of darkness, warm candlelit flesh tones #E8C49B against deep crimson #8A2E22 drapery and ochre gold #B5762E, dramatic frozen gesture at a decisive moment, unidealized realistic faces and hands, rich oil glazing with soft lost edges, chiaroscuro contrast pushed to theatrical extreme, intimate close-up staging like a spotlit stage, sacred suspense and revelation mood, 1600 Roman baroque, no flat lighting, no photographic look"
- 负面短语："no flat even lighting, no multiple light sources, no fill light, no black and white photography, no venetian blind shadows, no HDR glow, no fantasy magic light, no smooth digital painting, no bright daylight, no text, no watermark"
- 色板行："Palette: devouring black #0F0B08, dark brown transition #4A3A28, lit flesh #E8C49B, brightest highlight #F2E0C4, deep crimson #8A2E22, ochre gold #B5762E"
- 冲突禁词：flat even lighting / fill light / venetian blind shadows / HDR glow / bright daylight / black and white photography。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：追光切割派——power3.inOut 克制推进，光束移动果断，人物定格在决定性瞬间。
- 入场：ent-mask-reveal 光束扫亮暗场、ent-blur-focus 从黑暗浮出；转场：trn-dip-black 入黑转场（黑场即幕布）、trn-hard-cut 硬切。
- 强调：dat-spotlight-dim 聚光压暗其余、emp-moving-hold 决定性手势微持续；镜头：cam-push-in 缓推向光落点。
- 禁忌：全屏亮化、第二光源、漂浮氛围光斑、体积光雾柱。

## 十二、禁止项与验收清单

- 禁止补光；禁止黑场藏细节；禁止体积光雾柱；禁止美化人物。
- [ ] 1. 黑场占画面 50-70%，吸管抽查黑场接近 #0F0B08。
- [ ] 2. 全画只有一个光源方向，无补光痕迹。
- [ ] 3. 受光区全是暖色（肤/红/金），无冷色受光。
- [ ] 4. 决定性手势或器物停在光暗边界上。
- [ ] 5. 并排缩略图与已验收帧同属一间「黑屋子里的追光」。
`,
    builtIn: true,
  },
  {
    id: 'fa-vanitas-still-life',
    name: '荷兰虚空静物',
    nameEn: 'Dutch Vanitas Still Life',
    category: '美术史经典',
    description:
      '黑暗里一张桌子浮出来：银器泛着冷光，柠檬皮螺旋垂出桌沿，头骨安静地看着这一切——奢华与死亡同桌吃饭。静谧丰饶，甜里带铁锈味的告诫。',
    suitableFor: '时间与熵（象征系统现成）、材质与光学反射率、微生物与腐败、大航海贸易与物种交换、经济泡沫与郁金香狂热',
    palette: {
      bg: '#2E2418',
      primary: '#D9D2C4',
      secondary: '#C4A868',
      accent: ['#E8D048', '#A83A2E'],
    },
    fonts: { display: '思源宋体 SemiBold（古典铜版感）', body: '思源宋体 Regular' },
    mood: ['静谧', '丰饶', '告诫', '象征'],
    forbidden: [
      '禁止摄影棚白底与浅景深虚化（这是油画不是美食摄影）',
      '禁止现代器物入画',
      '禁止满桌均匀打光（暗背景是舞台制度）',
      '禁止删掉象征物只留漂亮水果（没有 memento mori 就只是装饰画）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '烛光静物派：sine.inOut 极缓呼吸，物件几乎不动，动的是光与注意力',
      entranceStyle: '暗场浮现（ent-blur-focus）+ 遮罩揭示（ent-mask-reveal）窗光扫过桌面',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）+ 入黑转场（trn-dip-black）',
      notes:
        '镜头 cam-push-in 极缓推向象征物；高光 emp-highlight-sweep 沿银器缓扫一次；烛光 amb-breathing 微息；怀表数字走 dat-number-roll 滚动；禁快节奏与欢快弹跳',
    },
    mediumClaim: 'dutch golden age oil on panel, jewel-precision material rendering with deep glazing',
    texture: {
      heroTexture: '宝石级材质写实——玻璃透射、锡器哑光、果皮蜡质、地毯绒面各给各的高光配方（hyper-tactile material realism）',
      secondary: ['油画罩染的深色层次', '可选的细密龟裂纹 craquelure'],
      grainLevel: 1,
      grainPromptWord: 'subtle craquelure and canvas grain',
      edgeQuality: '一切物件边缘精确可辨（与印象派相反）',
      agingLevel: '明显（深色清漆陈化与可选龟裂纹）',
    },
    lighting: {
      model: '单侧高窗光（左上为主）+暗背景陡衰减；高光是叙事者——玻璃上一粒窗形反光、锡壶一道冷线（single window side light, storytelling specular highlights）',
      shadow: '暗背景陡衰减，背景零陈设',
      gradeName: 'window-vanitas-dark',
    },
    eraArtifacts: ['细密龟裂纹 craquelure（可选启用）', '深色清漆陈化层'],
    promptKit: {
      styleSuffix:
        'dutch golden age vanitas still life oil painting in the style of Pieter Claesz and Willem Kalf, tabletop arrangement against a deep dark background anchored in #2E2418, near-monochrome browns and grays #8A7248 and #C4A868 with one bright #E8D048 peeled lemon spiraling off the table edge, symbolic objects of skull pocket watch snuffed candle tipped glass and old books, raking window light modeling glass pewter and fruit with jewel precision, tangible material textures, quiet memento mori mood, precarious edge-of-table composition, 1630s Haarlem realism, dark varnished depth, no bright daylight, no modern objects, no flat illustration',
      negativePrompt:
        'no bright daylight, no white seamless background, no modern objects, no food photography styling, no pastel colors, no flat vector illustration, no cartoon, no shallow depth of field bokeh, no oversaturation, no text, no watermark',
      paletteLine:
        'Palette: dark brown ground #2E2418, olive brown #8A7248, warm gray gold #C4A868, lemon yellow burst #E8D048, lobster red #A83A2E, pewter highlight gray #D9D2C4',
      bannedWords: ['bright daylight', 'white seamless background', 'modern objects', 'food photography styling', 'bokeh', 'pastel colors'],
    },
    rendering: {
      cssVars: {
        '--bg': '#2E2418',
        '--primary': '#D9D2C4',
        '--secondary': '#C4A868',
        '--accent': '#E8D048',
        '--accent-2': '#A83A2E',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.4,
    },
    design: `# DESIGN：荷兰虚空静物（fa-vanitas-still-life）v1.0

## 一、风格宣言

- 第一眼感觉：黑暗里一张桌子浮出来：银器泛着冷光，柠檬皮螺旋垂出桌沿，头骨安静地看着这一切——奢华与死亡同桌吃饭。
- 来源考证：荷兰黄金时代 17 世纪（1620s-1660s 为静物巅峰）；vanitas（拉丁「虚空」）借桌面器物讲 memento mori（记住你终有一死）。代表画家与作品：哈勒姆的 Pieter Claesz（约 1597-1661）《虚空静物》（Vanitas Still Life，1630，海牙 Mauritshuis 藏——头骨、怀表、熄烛、倒空的玻璃杯，近单色灰褐调）；阿姆斯特丹的 Willem Kalf（1619-1693）《有饮角的静物》（约 1653，伦敦国家美术馆 NG6444——龙虾、削皮柠檬、波斯毯的华丽静物 pronkstilleven）。参考链接：mauritshuis.nl/en/our-collection/artworks/943-vanitas-still-life、nationalgallery.org.uk/paintings/willem-kalf-still-life-with-drinking-horn。
- 一句话 DNA：象征物同桌——暗底窗光下写实到能摸的「时间与虚空」。
- 温度与性格：暖｜静谧、丰饶、甜里带铁锈味的告诫。
- 适用：时间与熵、材质与光学、微生物与腐败、大航海贸易、经济泡沫；不适用：轻快卡通与高明度扁平题材。

## 二、复刻钥匙

1. 暗底+单侧窗光+一个柠檬黄爆点——两路（Claesz 近单色/Kalf 宝石色）共享此制度。
2. 象征物词典（头骨/怀表/熄烛/倒杯）至少含其二——头骨=死亡、怀表=时间、熄烛=生命将尽、倾倒器皿=无常。
3. 一条垂出桌沿的螺旋柠檬皮或倾倒器皿——precarious edge 打破稳定的「无常」修辞。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #2E2418 | dark brown ground | 暗褐深底 |
| 主色 | #D9D2C4 | pewter highlight gray | 锡器高光灰与文字 |
| 次色 | #C4A868 | warm gray gold | 暖灰金器物 |
| 强调一 | #E8D048 | lemon yellow burst | 柠檬黄爆点 |
| 强调二 | #A83A2E | lobster red | 龙虾红/毯红 |

- 规律：Claesz 一路近单色（灰绿褐的 monochrome banketje）；Kalf 一路暗底上宝石色堆叠；橄榄褐 #8A7248 作中间调；两路共享暗背景+单侧窗光+一个黄色爆点（柠檬）。

## 四、光线模型

- 模型：单侧高窗光（左上为主）+暗背景陡衰减；高光是叙事者——玻璃上一粒窗形反光、锡壶一道冷线、柠檬果肉的湿闪。
- 英文描述词：single window side light, dark ground falloff, storytelling specular highlights。
- 调色名：window-vanitas-dark。

## 五、质感与年代伪影

- 材质写实 3 档（jewel-precision material rendering：玻璃透射、锡器哑光、果皮蜡质、地毯绒面各给各的高光配方）、油画罩染 2 档、陈化龟裂纹 1 档（craquelure 可选）。
- 边缘品质：一切物件边缘精确可辨；做旧等级：明显。
- 年代伪影：细密龟裂纹 craquelure（可选启用）、深色清漆陈化层。

## 六、画幅与构图律

- 画幅：横幅桌面场景为主；视线略俯。
- 桌沿与画框平行、器物挤在前景伸手可及处。
- 至少一物悬出桌沿（precarious edge）；器物三角金字塔+一条打破秩序的垂落曲线。
- 留白：暗背景零陈设即留白。

## 七、图形与材质语言

- 无线条纯体积；构图形状=桌面水平线+器物金字塔+垂落曲线（柠檬皮/翻倒的杯）。
- 材质隐喻：象征物词典——头骨、怀表、熄烛、倒杯、削皮柠檬、旧书，每件材质写实到能摸。

## 八、媒介宣称

- mediumClaim：dutch golden age oil on panel, jewel-precision material rendering with deep glazing。
- 表面处理：深色罩染面，禁摄影棚布光与浅景深虚化。

## 九、字体图文

- 标题：思源宋体 SemiBold（古典铜版感）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；章节标题可由渲染层以铜版雕字风格排在暗场区。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "dutch golden age vanitas still life oil painting in the style of Pieter Claesz and Willem Kalf, tabletop arrangement against a deep dark background anchored in #2E2418, near-monochrome browns and grays #8A7248 and #C4A868 with one bright #E8D048 peeled lemon spiraling off the table edge, symbolic objects of skull pocket watch snuffed candle tipped glass and old books, raking window light modeling glass pewter and fruit with jewel precision, tangible material textures, quiet memento mori mood, precarious edge-of-table composition, 1630s Haarlem realism, dark varnished depth, no bright daylight, no modern objects, no flat illustration"
- 负面短语："no bright daylight, no white seamless background, no modern objects, no food photography styling, no pastel colors, no flat vector illustration, no cartoon, no shallow depth of field bokeh, no oversaturation, no text, no watermark"
- 色板行："Palette: dark brown ground #2E2418, olive brown #8A7248, warm gray gold #C4A868, lemon yellow burst #E8D048, lobster red #A83A2E, pewter highlight gray #D9D2C4"
- 冲突禁词：bright daylight / white seamless background / modern objects / food photography styling / bokeh / pastel colors。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：烛光静物派——sine.inOut 极缓呼吸，物件几乎不动，动的是光与注意力。
- 入场：ent-blur-focus 暗场浮现、ent-mask-reveal 窗光扫过桌面；转场：trn-defocus-dissolve 失焦溶解、trn-dip-black 入黑转场。
- 镜头：cam-push-in 极缓推向象征物；强调：emp-highlight-sweep 沿银器缓扫一次；氛围：amb-breathing 烛光微息；数据：dat-number-roll 怀表滚字。
- 禁忌：快节奏剪辑、欢快弹跳、旋转展示台式运动。

## 十二、禁止项与验收清单

- 禁止摄影棚白底与虚化；禁止现代器物；禁止满桌均匀打光；禁止删掉象征物。
- [ ] 1. 暗背景陡衰减，背景零陈设。
- [ ] 2. 象征物词典至少含其二（头骨/怀表/熄烛/倒杯）。
- [ ] 3. 有一物悬出桌沿（柠檬皮或倾倒器皿）。
- [ ] 4. 玻璃/锡器/果皮各有专属高光配方，材质可辨。
- [ ] 5. 并排缩略图与已验收帧同属一张「虚空的桌子」。
`,
    builtIn: true,
  },
  {
    id: 'fa-friedrich-sublime',
    name: '弗里德里希浪漫崇高',
    nameEn: 'Friedrich Romantic Sublime',
    category: '美术史经典',
    description:
      '一个背对你的人站在岩顶，面前的雾海一直铺到世界尽头——你不由自主站进他的位置，替他也替自己感到既渺小又辽阔。肃穆孤独，敬畏中的平静。',
    suitableFor: '面对未知的科学精神（系列片开场定番）、深时与地质年代、气象与云雾物理、宇宙尺度与人类位置、人类世与自然关系、登山探险史',
    palette: {
      bg: '#C9D2D9',
      primary: '#2E3438',
      secondary: '#8A9BAD',
      accent: ['#E8C9A8', '#3E4A3A'],
    },
    fonts: { display: '思源宋体 Light（肃穆碑铭感）', body: '思源黑体 Light' },
    mood: ['肃穆', '孤独', '敬畏', '辽阔'],
    forbidden: [
      '禁止人物转脸（Rückenfigur 是入画通道，露脸即关闭）',
      '禁止人物占比过大（渺小感是主题本体）',
      '禁止晴空万里（雾与云是无限的物质形式）',
      '禁止奇幻化（崇高来自真实自然的尺度，不来自魔法）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '崇高凝视派：power1.inOut 超长时值缓动，运动尺度大而慢，如云移雾涌',
      entranceStyle: '雾中显影（ent-blur-focus）远山逐层浮现 + 视差分层入场（cho-parallax-layers）岩雾山天四层',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）雾漫换景 + 世界横移（trn-world-pan）',
      notes:
        '镜头默认 cam-pull-back 缓慢拉远显辽阔；雾海走 amb-parallax-drift 分层漂移；人物背影永不转身、永不放大，停顿走 emp-moving-hold；禁快速剪切与戏剧性冲击',
    },
    mediumClaim: 'german romantic oil on canvas, smooth glazing with layered atmospheric fog veils',
    texture: {
      heroTexture: '平滑罩染的油画面与层叠大气雾纱（smooth romantic oil glazing, layered fog veils）',
      secondary: ['雾的柔边水平带与山脊硬边剪影交替', '薄雾里透出的画布细纹'],
      grainLevel: 1,
      grainPromptWord: 'smooth glazed canvas, faint grain',
      edgeQuality: '软硬边交替——雾是柔边水平带、山脊是硬边剪影',
      agingLevel: '轻微（罩染层的琥珀陈化）',
    },
    lighting: {
      model: '漫射天光为主（阴晨/暮色），太阳不露面；亮度中心在远方雾海或天际——观者被光引向无限远（diffuse dawn sky light, luminous distance）',
      shadow: '前景永远背光压暗，人物是画面最暗的剪影之一',
      gradeName: 'sublime-fog-dawn',
    },
    eraArtifacts: ['罩染层的轻微琥珀陈化'],
    promptKit: {
      styleSuffix:
        'german romantic sublime landscape oil painting in the style of Caspar David Friedrich, a lone dark figure seen from behind on a rocky summit gazing into an endless sea of fog, layered mountain ridges dissolving into mist anchored in #C9D2D9 fog white, #8A9BAD distant blue-gray, #2E3438 near-black foreground rock and #3E4A3A dark green coat, vast luminous sky occupying most of the frame, smooth glazed brushwork with soft atmospheric gradients, centered symmetrical composition with the figure tiny against immense nature, contemplative awe and solitude, 1818 Dresden romanticism, no fantasy elements, no saturated sunset, no photorealism',
      negativePrompt:
        'no fantasy castles or dragons, no photorealistic landscape photography, no HDR clarity, no saturated postcard sunset, no front-facing figure, no crowds, no lens flare, no dramatic storm action, no anime style, no text, no watermark',
      paletteLine:
        'Palette: fog white-cyan #C9D2D9, distant blue-gray #8A9BAD, middle gray-blue #5E6E7A, foreground rock black #2E3438, coat dark green #3E4A3A, dawn warm gold #E8C9A8',
      bannedWords: ['fantasy castles', 'HDR clarity', 'saturated postcard sunset', 'front-facing figure', 'lens flare', 'crowds'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C9D2D9',
        '--primary': '#2E3438',
        '--secondary': '#8A9BAD',
        '--accent': '#E8C9A8',
        '--accent-2': '#3E4A3A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    design: `# DESIGN：弗里德里希浪漫崇高（fa-friedrich-sublime）v1.0

## 一、风格宣言

- 第一眼感觉：一个背对你的人站在岩顶，面前的雾海一直铺到世界尽头——你不由自主站进他的位置，替他也替自己感到既渺小又辽阔。
- 来源考证：德国浪漫主义 1800-1840；Caspar David Friedrich（1774-1840，德累斯顿）以 Rückenfigur（背影人物）语法成为「崇高」（the sublime，Burke/康德美学概念——面对超出把握之物时敬畏与渺小的混合体验）的第一画家。代表作：《雾海旅人》（Wanderer above the Sea of Fog，约 1818，94.8×74.8cm，汉堡美术馆 Hamburger Kunsthalle 藏——绿呢大衣背影立于岩顶，雾海由易北砂岩山各处写生拼组）；《海边修士》（The Monk by the Sea，1808-10，柏林旧国家画廊藏——地/海/天三条水平带，人小如标点）。参考链接：en.wikipedia.org/wiki/Wanderer_Above_the_Sea_of_Fog、en.wikipedia.org/wiki/The_Monk_by_the_Sea。
- 一句话 DNA：背影入画——雾海罩染里 5-15% 的人面对无限。
- 温度与性格：冷｜肃穆、孤独、敬畏中的平静。
- 适用：面对未知的科学精神、深时与地质年代、云雾物理、宇宙尺度、人类世叙事、探险史；不适用：欢快群像与高密度信息题材。

## 二、复刻钥匙

1. 背影人物 5-15% 居中轴、立于前景暗剪影之上——观众被那个背影邀请进画。
2. 明度纵深接力（近黑→远白）+软硬边交替的雾层——雾是柔边水平带、山脊是硬边剪影。
3. 冷灰蓝窄域+天际一线暖光——暖色只许出现在天光渐变的低角度处。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C9D2D9 | fog white-cyan | 雾海白青 |
| 主色 | #2E3438 | foreground rock black | 前景岩黑与文字 |
| 次色 | #8A9BAD | distant blue-gray | 远山蓝灰 |
| 强调一 | #E8C9A8 | dawn warm gold | 晨光暖金（点到为止） |
| 强调二 | #3E4A3A | coat dark green | 大衣墨绿 |

- 规律：明度从前景近黑到远景近白做纵深接力；中景灰蓝 #5E6E7A 作中继；色相窄域冷灰蓝；人物永远是画面最暗的剪影之一。

## 四、光线模型

- 模型：漫射天光为主（阴晨/暮色），太阳基本不露面；亮度中心在远方雾海或天际（观者被光引向无限远）；前景永远背光压暗。
- 英文描述词：diffuse dawn sky light, luminous distance, backlit dark foreground, no direct sun。
- 调色名：sublime-fog-dawn。

## 五、质感与年代伪影

- 油画罩染平滑 1 档（smooth glazed surface）、大气雾层 3 档（layered atmospheric veils）、颗粒 0 档、画布纹 1 档。
- 边缘品质：软硬边交替造纵深；做旧等级：轻微。
- 年代伪影：罩染层的轻微琥珀陈化。

## 六、画幅与构图律

- 画幅：竖幅（雾海旅人比例）或横幅三条水平带（海边修士比例）。
- 铁律：背影人物居中或近中轴、占画面 5-15%；水平层带（岩-雾-山-天）与中轴人物成十字结构。
- 地平线极高或极低（打破舒适比例即崇高）；留白级的巨大天空。
- 留白：天空与雾海即留白——留白面积就是「无限」的面积。

## 七、图形与材质语言

- 无线条；地质形体精确（每块岩石来自实地写生再在画室重组）。
- 人物背影轮廓完整挺拔如碑；雾是柔边水平带、山脊是硬边剪影。
- 材质隐喻：罩染的大气——一层层雾纱叠出纵深，像呼吸在玻璃上的水汽。

## 八、媒介宣称

- mediumClaim：german romantic oil on canvas, smooth glazing with layered atmospheric fog veils。
- 表面处理：平滑罩染面，禁 HDR 锐化与风光摄影质感。

## 九、字体图文

- 标题：思源宋体 Light（肃穆碑铭感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以细字置于天空留白区，字色取岩黑 #2E3438。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "german romantic sublime landscape oil painting in the style of Caspar David Friedrich, a lone dark figure seen from behind on a rocky summit gazing into an endless sea of fog, layered mountain ridges dissolving into mist anchored in #C9D2D9 fog white, #8A9BAD distant blue-gray, #2E3438 near-black foreground rock and #3E4A3A dark green coat, vast luminous sky occupying most of the frame, smooth glazed brushwork with soft atmospheric gradients, centered symmetrical composition with the figure tiny against immense nature, contemplative awe and solitude, 1818 Dresden romanticism, no fantasy elements, no saturated sunset, no photorealism"
- 负面短语："no fantasy castles or dragons, no photorealistic landscape photography, no HDR clarity, no saturated postcard sunset, no front-facing figure, no crowds, no lens flare, no dramatic storm action, no anime style, no text, no watermark"
- 色板行："Palette: fog white-cyan #C9D2D9, distant blue-gray #8A9BAD, middle gray-blue #5E6E7A, foreground rock black #2E3438, coat dark green #3E4A3A, dawn warm gold #E8C9A8"
- 冲突禁词：fantasy castles / HDR clarity / saturated postcard sunset / front-facing figure / lens flare / crowds。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：崇高凝视派——power1.inOut 超长时值缓动，运动尺度大而慢，如云移雾涌。
- 入场：ent-blur-focus 远山雾中逐层显影、cho-parallax-layers 岩雾山天四层视差入场；转场：trn-defocus-dissolve 雾漫换景、trn-world-pan 世界横移。
- 镜头：cam-pull-back 缓慢拉远显辽阔；氛围：amb-parallax-drift 雾海分层漂移；停顿：emp-moving-hold 背影凝视微持续。
- 禁忌：快速剪切、戏剧性冲击、人物特写推近、雾的快速翻滚。

## 十二、禁止项与验收清单

- 禁止人物转脸；禁止人物占比过大；禁止晴空万里；禁止奇幻化。
- [ ] 1. 人物为背影剪影，占画面 5-15%，居中轴附近。
- [ ] 2. 明度从前景近黑到远景近白呈纵深接力。
- [ ] 3. 雾为柔边水平带，山脊为硬边剪影，软硬交替。
- [ ] 4. 暖色只出现在天际低角度处，面积点到为止。
- [ ] 5. 并排缩略图与已验收帧同属一片「无边的雾海」。
`,
    builtIn: true,
  },
]
