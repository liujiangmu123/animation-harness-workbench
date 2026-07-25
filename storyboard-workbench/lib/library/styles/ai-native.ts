import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 I：AI 生成图像原生美学 10 式（ai- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集I-AI原生美学.md
// promptKit.styleSuffix 逐字取自报告第 10 字段（内嵌 hex 色板锚定），为锁定区禁止同义改写；
// 负面提示按各风格最高频 AI 翻车模式反写；design 第十章保留「灵魂触发词」——删之即降级为通用 AI 感。
// design 为 12 章 DESIGN.md：来源考证与参考链接进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 各条目上方注释为「与库内近邻差异」（报告第 15 字段），供后续风格审计使用。
// 本文件由风格写入代理填充。

export const AI_NATIVE_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  // 与库内近邻差异：ch-precision-teardown-3d 是零件沿轴线悬浮的 3D 爆炸拆解（棚光渲染、空中悬停）；
  // ds-cutaway-view 是钢笔淡彩剖面图解；st-surreal-ballet 允许斜角堆叠的超现实棚拍编排；
  // ed-isotype-rows 是「数量=重复」的统计符号。本条是物件躺平台面、90° 俯拍、等距零重叠的摄影语法。
  {
    id: 'ai-knolling',
    name: '网格平铺陈列',
    nameEn: 'Knolling Flat Lay',
    category: 'AI原生美学',
    description:
      '一套物件被强迫症般拆开摊平，在台面上排成 90° 严整网格，俯拍之下像一页可以触摸的实物目录。中性、秩序、图鉴式的整理欲满足感（ASMR 级）——中性台面零图案，全部色彩由物件携带。',
    suitableFor:
      '拆解盘点（手机/相机/发动机）、细胞器与器官清单、急救包与实验器材图鉴、营养成分与食材构成、历史人物随身物件——凡「清单、分类、组成」型知识都是主场',
    palette: {
      bg: '#F5F2ED',
      primary: '#3A3A3A',
      secondary: '#D94F30',
      accent: ['#2A6FBB', '#F0B41E'],
    },
    fonts: { display: '思源黑体 Medium（DIN 式目录工业感）', body: '思源黑体 Light' },
    mood: ['秩序', '克制', '图鉴感', 'ASMR 整理欲'],
    forbidden: [
      '禁止物件重叠或出血出框（一处重叠、秩序全毁——knolling 最高频翻车点）',
      '禁止相机倾斜与透视（必须正俯视零灭点）',
      '禁止戏剧性长影（影子只能贴在物件脚下）',
      '禁止背景纹理抢戏（中性台面必须无图案）',
      '禁止手与人物入画',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '目录整理派：power2.inOut 精准落位零过冲，位移横平竖直严格对齐隐形网格',
      entranceStyle: '物件按网格逐格入位（cho-stagger-list 等距错峰 + ent-slide-fade 短程滑入），分区亮相用 ent-mask-reveal',
      transitionStyle: '整屏正交平移（trn-push）与硬切（trn-hard-cut）；重新排列时用 trn-match-carry 让同一物件跨镜携带',
      notes:
        '相机只许垂直俯拍下的平移与轻推（cam-push-in 放大到局部行列）；强调用 emp-highlight-sweep 扫过一行物件或 emp-accent-pulse 点亮单件；一切运动沿网格轴向，禁斜向与旋转',
    },
    mediumClaim: 'top-down knolling product photography, crisp studio flat lay with matte surfaces',
    texture: {
      heroTexture: '摄影写实产品材质面（photo-real product materials, matte surfaces）',
      secondary: ['柔和贴脚接触影（soft contact shadows）', '中性无图案哑光台面'],
      grainLevel: 0,
      grainPromptWord: 'clean noise-free studio clarity',
      edgeQuality: '横平竖直的物件轮廓对齐隐形网格，全画面锐利大景深',
      agingLevel: 'none（物件干净如新，目录级品相）',
    },
    lighting: {
      model:
        'soft overhead studio light, even diffuse illumination, gentle contact shadows only, no dramatic falloff, consistent white balance across the entire frame',
      shadow: '影子只贴在物件脚下，浅而柔，无戏剧性长影',
      gradeName: 'knolling-catalog-neutral',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'knolling flat lay photography, [subject collection] disassembled and arranged in a strict grid at perfect 90-degree angles, top-down orthographic view, every object parallel and evenly spaced with consistent gaps, nothing overlapping, warm off-white matte surface #F5F2ED, soft even studio lighting with gentle contact shadows, clean product-photography clarity, accent objects in tool red #D94F30, cobalt #2A6FBB and mustard #F0B41E against neutral charcoal #3A3A3A pieces, obsessive order and satisfying organization, high resolution, sharp focus across the entire frame',
      negativePrompt:
        'no overlapping objects, no tilted or perspective camera, no random scattering, no diagonal arrangement, no hands or people, no busy patterned background, no dramatic long shadows, no motion blur, no stacked piles, no text, no watermark',
      paletteLine:
        'Palette: warm off-white #F5F2ED, shadow gray #E0DBD2, tool red #D94F30, cobalt #2A6FBB, mustard #F0B41E, charcoal #3A3A3A',
      bannedWords: ['overlapping', 'tilted camera', 'diagonal arrangement', 'scattered pile', 'dramatic shadows', 'motion blur'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5F2ED',
        '--primary': '#3A3A3A',
        '--secondary': '#D94F30',
        '--accent': '#2A6FBB',
        '--accent-2': '#F0B41E',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：网格平铺陈列（ai-knolling）v1.0

## 一、风格宣言

- 第一眼感觉：一套物件被强迫症般拆开摊平，在台面上排成 90° 严整网格，俯拍之下像一页可以触摸的实物目录。
- 来源考证：1987 年 Frank Gehry 家具工坊门卫 Andrew Kromelow 把工具以直角摆齐待用，借 Knoll 家具的利落线条取名 knolling；艺术家 Tom Sachs 在工作室手册《10 Bullets》立下「Always Be Knolling」军规使其成为设计圈仪式；AI 时代 knolling 成为 Midjourney 社区公认的「一词封神」魔法触发词，Midlibrary 正式收录为风格词条。参考：https://midlibrary.io/styles/knolling 与 https://tokenizedhq.com/midjourney-knolling/ 。
- 一句话 DNA：90° 垂直俯拍下等间距零重叠的物件网格目录。
- 温度与性格：中性｜秩序、克制、图鉴式整理欲满足感（ASMR 级）。
- 适用：清单、分类、组成型知识（拆解盘点/器材图鉴/成分构成/物件考古）；不适用：情绪浓烈的叙事与高速动态场面。

## 二、复刻钥匙

1. 「knolling」一词＋90° 垂直俯拍是身份证，正俯视零灭点。
2. 等间距网格＋零重叠的摆放军规，长条物只许水平或垂直放置。
3. 中性台面零图案，全部色彩由物件携带、按组重复形成节奏。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5F2ED | warm off-white | 暖白哑光台面 |
| 主色 | #3A3A3A | charcoal | 炭黑物件与文字压秤 |
| 次色 | #D94F30 | tool red | 工具红强调物件 |
| 强调一 | #2A6FBB | cobalt | 钴蓝物件 |
| 强调二 | #F0B41E | mustard | 芥末黄物件 |

- 规律：中性背景占 60% 以上且无图案；颜色全部由物件携带；接触影灰 #E0DBD2 只做贴脚阴影；同屏 2-3 个强调色按物件分组重复出现，形成色彩节奏。

## 四、光线模型

- 模型：柔和顶部棚光、均匀漫射照明，只允许贴脚接触影，无戏剧衰减，全画面白平衡一致。
- 英文描述词：soft overhead studio light, even diffuse illumination, gentle contact shadows only, consistent white balance。
- 调色名：knolling-catalog-neutral。

## 五、质感与年代伪影

- 摄影写实产品材质 3 档（photo-real product materials）、柔和接触影 1 档（soft contact shadows）、颗粒 0 档、做旧 0 档。
- 边缘品质：横平竖直的物件轮廓对齐隐形网格，全画面锐利大景深。
- 年代伪影：无——物件目录级品相，干净如新。

## 六、画幅与构图律

- 画幅：16:9 与 4:5 皆宜，网格逻辑不变。
- 铁律：严格 90° 垂直俯拍；物件按大小/功能分区，最大件居中或压角做锚点。
- 四边留等宽空白；间距一致到毫米感；长条物只许水平或垂直，圆形物按行列对位。
- 叙事：可按「从整体到零件」的拆解顺序排布，讲述组成关系。

## 七、图形与材质语言

- 没有描边——「线」是物件之间等宽的空隙；网格是画面骨架但永远不画出来。
- 一切轮廓横平竖直对齐隐形网格；材质是真实产品的哑光面（金属、塑料、织物、纸）。
- 材质隐喻：工具墙、实验台、装备清单——一切像被专业人士整理过。

## 八、媒介宣称

- mediumClaim：top-down knolling product photography, crisp studio flat lay with matte surfaces。
- 表面处理：matte 产品摄影面，禁强反光与镜面高光。

## 九、字体图文

- 标题：思源黑体 Medium（DIN 式目录工业感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；编号与标签由渲染层以目录索引样式排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "knolling flat lay photography, [subject collection] disassembled and arranged in a strict grid at perfect 90-degree angles, top-down orthographic view, every object parallel and evenly spaced with consistent gaps, nothing overlapping, warm off-white matte surface #F5F2ED, soft even studio lighting with gentle contact shadows, clean product-photography clarity, accent objects in tool red #D94F30, cobalt #2A6FBB and mustard #F0B41E against neutral charcoal #3A3A3A pieces, obsessive order and satisfying organization, high resolution, sharp focus across the entire frame"
- 负面短语："no overlapping objects, no tilted or perspective camera, no random scattering, no diagonal arrangement, no hands or people, no busy patterned background, no dramatic long shadows, no motion blur, no stacked piles, no text, no watermark"
- 色板行："Palette: warm off-white #F5F2ED, shadow gray #E0DBD2, tool red #D94F30, cobalt #2A6FBB, mustard #F0B41E, charcoal #3A3A3A"
- 灵魂触发词（删之即降级为普通摆拍）：knolling of [X] / top-down view / arranged at 90-degree angles / evenly spaced / neatly organized / flat lay。
- 冲突禁词：overlapping / tilted camera / diagonal arrangement / scattered pile / dramatic shadows / motion blur。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：目录整理派——power2.inOut 精准落位零过冲。
- 入场：cho-stagger-list 等距错峰逐格入位 + ent-slide-fade 短程滑入；分区亮相 ent-mask-reveal。
- 转场：trn-push 整屏正交平移、trn-hard-cut 硬切；重排用 trn-match-carry 同物跨镜携带。
- 强调：emp-highlight-sweep 扫过一行物件、emp-accent-pulse 点亮单件；相机 cam-push-in 垂直轻推到局部。
- 禁忌：斜向运动、旋转、弹跳过冲、手持晃动。

## 十二、禁止项与验收清单

- 禁止物件重叠出框；禁止相机倾斜透视；禁止戏剧长影；禁止背景纹理抢戏；禁止手与人物入画。
- [ ] 1. 俯拍严格垂直，物件轮廓横平竖直零灭点。
- [ ] 2. 任意两件相邻物件间距目测一致，无一处重叠。
- [ ] 3. 台面为无图案中性色，吸管抽查背景落在 #F5F2ED 家族。
- [ ] 4. 阴影全部贴脚且柔和，无长投影。
- [ ] 5. 并排缩略图与已验收帧同属一本「实物目录」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：pm-cyanotype 是单一普鲁士蓝的白色负像剪影（光影印相、无内容嵌套）；
  // 库内 cn- 摄影流派条目均为整幅调色/拍法语法，无「剪影内嵌世界」的构图先例；
  // ch-micro-macro-epic-title 的瞳孔飞进星云是镜头运动语言，本条是单帧平面构成。
  {
    id: 'ai-double-exposure',
    name: '双重曝光剪影',
    nameEn: 'Double Exposure Silhouette',
    category: 'AI原生美学',
    description:
      '一个人的侧影里长出了一整片松林与雾山——外面是空无一物的白，里面是完整的世界。中性偏冷、诗性内省，「人即容器」的哲学感：背景零信息，全部色彩层次都发生在剪影内部，近双色调加唯一暖光点。',
    suitableFor:
      '心理与记忆（脑内风景）、人与自然关系、成瘾与情绪科学、城市化（人影内嵌天际线）、生物与栖息地——凡「X 的内在是 Y」式论点皆可一图立论',
    palette: {
      bg: '#F4F4F2',
      primary: '#2B3A4A',
      secondary: '#7A8C9E',
      accent: ['#4E6E5D', '#C9A96A'],
    },
    fonts: { display: '思源宋体 Light（诗性衬线）', body: '思源黑体 Light' },
    mood: ['诗性', '内省', '哲学感', '静谧'],
    forbidden: [
      '禁止剪影内浮现五官与皮肤（一露脸就变成「半透明人像」而非双曝——最高频翻车点）',
      '禁止背景出现任何景物（背景必须空）',
      '禁止两图生硬拼贴无过渡',
      '禁止多剪影同屏削弱图腾感',
      '禁止全画多色相混战',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '雾气派：sine.inOut 缓慢呼吸，无突变，一切渐显渐隐',
      entranceStyle: '剪影 ent-mask-reveal 轮廓揭示，内部风景 ent-blur-focus 雾中聚焦显影',
      transitionStyle: 'trn-defocus-dissolve 失焦叠化与 trn-graphic-match 剪影形状匹配换景',
      notes:
        '内部风景 amb-float-drift 云雾缓移、amb-breathing 微呼吸；相机 cam-push-in 极缓推近剪影；强调 emp-moving-hold 微动保持；禁弹跳快切与高速运动——诗性靠慢',
    },
    mediumClaim: 'fine art double exposure photograph, seamless in-camera blend with subtle film grain',
    texture: {
      heroTexture: '内嵌景物超精细层次（hyper-detailed inner landscape）',
      secondary: ['剪影边缘柔和空灵融合（soft ethereal blend）', '雾化分层的远山与林梢'],
      grainLevel: 1,
      grainPromptWord: 'subtle film grain',
      edgeQuality: '剪影外缘是全画唯一硬线，内部景物无边界雾化融合',
      agingLevel: 'none（轻微胶片颗粒属于质感而非做旧）',
    },
    lighting: {
      model:
        'high-key seamless backdrop, the inner landscape carries its own light source (dawn mist or dusk glow), soft luminous transition at the silhouette edge, high silhouette-to-background contrast',
      shadow: '无外部投影，明暗全部发生在剪影内部',
      gradeName: 'poetic-duotone-highkey',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'double exposure photograph, a crisp dark silhouette of [subject] in profile filled entirely with [landscape scene], the scenery living only inside the silhouette, clean high-key background #F4F4F2, ink-blue silhouette base #2B3A4A with misty layers #7A8C9E and pine green #4E6E5D, one warm golden light accent #C9A96A, soft ethereal transitions where treetops and ridgelines melt into the silhouette edge, fine art editorial photography, poetic introspective mood, high contrast between silhouette and empty background, centered composition, hyper-detailed inner landscape, subtle film grain',
      negativePrompt:
        'no detailed facial features or skin texture inside the silhouette, no scenery outside the silhouette, no busy background, no hard collage cut edges, no muddy low-contrast blend, no double heads, no photorealistic portrait, no text, no watermark',
      paletteLine:
        'Palette: high-key white #F4F4F2, ink blue #2B3A4A, misty gray-blue #7A8C9E, pine green #4E6E5D, dusk gold #C9A96A, deep silhouette #1A1A1A',
      bannedWords: ['facial features', 'busy background', 'hard collage edges', 'muddy blend', 'double heads', 'photorealistic portrait'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4F4F2',
        '--primary': '#2B3A4A',
        '--secondary': '#7A8C9E',
        '--accent': '#4E6E5D',
        '--accent-2': '#C9A96A',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：双重曝光剪影（ai-double-exposure）v1.0

## 一、风格宣言

- 第一眼感觉：一个人的侧影里长出了一整片松林与雾山——外面是空无一物的白，里面是完整的世界。
- 来源考证：源自 1860 年代 William H. Mumler「灵魂摄影」的底片二次曝光意外，胶片时代演变为刻意创作手法；2010s 因 Behance 平面设计圈复兴（Andreas Lie 的动物剪影嵌风景传播极广）；Midjourney v5 起 double exposure 成为稳定高分触发词，Midlibrary 官方 Benchmark 打出 8.0 分并发布配套 SREF 码。参考：https://midlibrary.io/styles/double-exposure 与 https://promptnode.eu/prompt/96-surreal-double-exposure-silhouette-landscape-fusion 。
- 一句话 DNA：剪影是容器，风景只活在剪影内部。
- 温度与性格：中性偏冷｜诗性、内省、「人即容器」的哲学感。
- 适用：「X 的内在是 Y」式论点（心理记忆/人与自然/城市化/栖息地）；不适用：多主体群像与高能快节奏叙事。

## 二、复刻钥匙

1. 干净可辨的剪影轮廓＋零信息背景——外空内满。
2. 风景只活在剪影内部、边缘雾化融合，树梢山脊可微微长出边缘呼吸。
3. 近双色调（墨蓝-雾灰蓝-松绿）＋唯一暖金光点。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F4F4F2 | high-key white | 高调纯净底 |
| 主色 | #2B3A4A | ink blue | 剪影墨蓝基调 |
| 次色 | #7A8C9E | misty gray-blue | 雾灰蓝层次 |
| 强调一 | #4E6E5D | pine green | 松林绿 |
| 强调二 | #C9A96A | dusk gold | 暮金唯一暖点 |

- 规律：背景近白（或近黑反转版）保持零信息；全部色彩层次发生在剪影内部；剪影至深处 #1A1A1A；整体近双色调，暖色只做一处天光点缀。

## 四、光线模型

- 模型：高调无缝背景；内部风景自带光源（黎明雾或黄昏光）；剪影边缘柔光过渡；剪影与背景高对比。
- 英文描述词：high-key seamless backdrop, the inner landscape carries its own light source, soft luminous transition at the silhouette edge。
- 调色名：poetic-duotone-highkey。

## 五、质感与年代伪影

- 内嵌景物细节 3 档（hyper-detailed inner landscape）、边缘融合 3 档（soft ethereal blend）、胶片颗粒 1 档（subtle grain）。
- 边缘品质：剪影外缘是全画唯一硬线，内部景物无边界雾化融合。
- 年代伪影：无——轻微胶片颗粒属于质感而非年代做旧。

## 六、画幅与构图律

- 画幅：竖幅 4:5 与 16:9 皆宜，负空间充足。
- 剪影居中或按三分线放置，头顶与四周留大量负空间。
- 内部景物的地平线一般落在剪影胸口/腰线，与人体结构呼应（山=肩、林=发）。
- 单一主体，拒绝多剪影同屏。

## 七、图形与材质语言

- 剪影轮廓必须干净利落可辨识（侧脸、全身、动物轮廓）。
- 树梢、山脊、飞鸟可在剪影边缘「长出去」一点点制造呼吸感。
- 材质隐喻：底片叠影、晨雾、层积远山——摄影的化学诗意。

## 八、媒介宣称

- mediumClaim：fine art double exposure photograph, seamless in-camera blend with subtle film grain。
- 表面处理：photographic 细腻过渡，禁生硬拼贴边缘。

## 九、字体图文

- 标题：思源宋体 Light（诗性衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排在负空间，字色取剪影墨蓝 #2B3A4A。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "double exposure photograph, a crisp dark silhouette of [subject] in profile filled entirely with [landscape scene], the scenery living only inside the silhouette, clean high-key background #F4F4F2, ink-blue silhouette base #2B3A4A with misty layers #7A8C9E and pine green #4E6E5D, one warm golden light accent #C9A96A, soft ethereal transitions where treetops and ridgelines melt into the silhouette edge, fine art editorial photography, poetic introspective mood, high contrast between silhouette and empty background, centered composition, hyper-detailed inner landscape, subtle film grain"
- 负面短语："no detailed facial features or skin texture inside the silhouette, no scenery outside the silhouette, no busy background, no hard collage cut edges, no muddy low-contrast blend, no double heads, no photorealistic portrait, no text, no watermark"
- 色板行："Palette: high-key white #F4F4F2, ink blue #2B3A4A, misty gray-blue #7A8C9E, pine green #4E6E5D, dusk gold #C9A96A, deep silhouette #1A1A1A"
- 灵魂触发词（删之即降级为普通合成图）：double exposure / silhouette of [X] blended with [Y] / filling the inside of the silhouette / clean white background / fine art photography。
- 冲突禁词：facial features / busy background / hard collage edges / muddy blend / double heads / photorealistic portrait。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：雾气派——sine.inOut 缓慢呼吸，一切渐显渐隐无突变。
- 入场：ent-mask-reveal 剪影轮廓揭示、ent-blur-focus 内部风景雾中聚焦。
- 转场：trn-defocus-dissolve 失焦叠化、trn-graphic-match 剪影形状匹配换景。
- 氛围与强调：amb-float-drift 内部云雾缓移、amb-breathing 剪影微呼吸；相机 cam-push-in 极缓推近；强调 emp-moving-hold 微动保持。
- 禁忌：弹跳、快切、高速运动——诗性靠慢。

## 十二、禁止项与验收清单

- 禁止剪影内浮现五官皮肤；禁止背景出现景物；禁止生硬拼贴；禁止多剪影同屏；禁止多色相混战。
- [ ] 1. 剪影轮廓一眼可辨，背景零信息。
- [ ] 2. 风景全部位于剪影内部，边缘雾化过渡自然。
- [ ] 3. 剪影内无五官与皮肤纹理。
- [ ] 4. 全画近双色调，暖金光点不超过一处。
- [ ] 5. 并排缩略图与已验收帧同属一组「容器诗」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：pm-claymation/st-clay-stopmotion 的身份证恰是指纹、捏痕、12fps 停格抖动与真实微缩布景——
  // 本条全部反着来：数字原生、表面绝对光滑、无停格感、SaaS 插画血统；ch-gumdrop-simulation 是半透软糖果冻拟真；
  // st-chunky-mascot 是有注塑光泽的搪胶玩具棚拍，本条通体哑光。
  {
    id: 'ai-soft-clay',
    name: '软黏土 3D 渲染',
    nameEn: 'Soft Clay 3D Render',
    category: 'AI原生美学',
    description:
      '一切物体像被捏成了光滑的橡皮泥玩具——圆润、哑光、没有一个尖角，可爱得想咬一口，却干净得没有一枚指纹。暖、友善、治愈、零威胁感（SaaS 级亲和力）：是「数字生的黏土」而非「拍出来的黏土」。',
    suitableFor:
      '医学健康（器官软萌化）、心理健康与情绪、儿童科学启蒙、互联网产品与算法原理、金融常识——题材越硬核，软黏土的降压效果越显著',
    palette: {
      bg: '#FAF7F2',
      primary: '#FF8A7A',
      secondary: '#B8E6C1',
      accent: ['#FFB7C5', '#FFF3A0'],
    },
    fonts: { display: '方正兰亭圆 / 思源黑体 Medium（圆体亲和）', body: '思源黑体 Light' },
    mood: ['友善', '治愈', '零威胁', '软萌'],
    forbidden: [
      '禁止指纹与捏痕（那是定格黏土的身份证，本条必须绝对光滑）',
      '禁止金属/镀铬高光（最高频翻车：模型自作主张加 glossy metal）',
      '禁止尖角与硬棱（一切棱边倒成大圆角）',
      '禁止暗黑戏剧光',
      '禁止荧光色（黏土没有霓虹色号）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '软糖弹性派：back.out(1.4) 轻微过冲回弹，Q 弹但不夸张',
      entranceStyle: 'ent-pop-scale 弹性放大登场 + ent-rise 轻盈升起',
      transitionStyle: 'trn-push 糖果色整屏推移与 trn-shape-morph 圆角形状变形衔接',
      notes:
        '强调 emp-squash-pop 挤压弹跳、emp-pulse 呼吸脉冲；群组道具 cho-stagger-cascade 依次落位；待机 amb-breathing 微呼吸让黏土像活的；禁生冷硬切与高速甩动',
    },
    mediumClaim: 'cute digital 3D clay render, smooth matte plasticine with blender octane quality',
    texture: {
      heroTexture: '哑光黏土面（matte plasticine surface），绝对光滑无指纹',
      secondary: ['贴脚浅接触影（shallow soft contact shadow）', '柔和次表面感（soft subsurface feel）'],
      grainLevel: 0,
      grainPromptWord: 'fingerprint-free smooth clay',
      edgeQuality: '零描边，一切棱边倒成大圆角（chamfered edges），细节归并成大块',
      agingLevel: 'none（数字原生黏土，零做旧零捏痕）',
    },
    lighting: {
      model:
        'single gentle key light from upper-left plus large soft fill, shallow moss-tinted contact shadow, no hard shadows, no specular hotspots, even friendly illumination',
      shadow: '贴脚浅影微带苔绿调，无硬影',
      gradeName: 'pastel-clay-soft',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cute 3D clay render illustration, [subject] sculpted in smooth matte plasticine with rounded chamfered edges and no sharp corners, soft digital claymorphism, mint #B8E6C1, pastel pink #FFB7C5, butter yellow #FFF3A0 and coral #FF8A7A on a warm cream backdrop #FAF7F2, single gentle key light from upper left with a shallow soft contact shadow, perfectly clean fingerprint-free surfaces, chunky simplified friendly forms, blender octane render quality, playful SaaS illustration mood, centered composition with generous negative space, high resolution',
      negativePrompt:
        'no fingerprints, no tool marks, no stop-motion jitter, no glossy chrome or metal, no harsh reflections, no sharp corners, no photorealistic skin, no dark dramatic lighting, no true black background, no gritty texture, no text, no watermark',
      paletteLine:
        'Palette: cream #FAF7F2, mint #B8E6C1, pastel pink #FFB7C5, butter yellow #FFF3A0, coral #FF8A7A, baby blue #A8D8EA',
      bannedWords: ['fingerprints', 'stop-motion jitter', 'glossy chrome', 'sharp corners', 'gritty texture', 'neon colors'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FAF7F2',
        '--primary': '#FF8A7A',
        '--secondary': '#B8E6C1',
        '--accent': '#FFB7C5',
        '--accent-2': '#FFF3A0',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：软黏土 3D 渲染（ai-soft-clay）v1.0

## 一、风格宣言

- 第一眼感觉：一切物体像被捏成了光滑的橡皮泥玩具——圆润、哑光、没有一个尖角，可爱得想咬一口，却干净得没有一枚指纹。
- 来源考证：情感血统来自 Aardman 定格黏土，2020 年前后被 Blender/C4D 数字艺术家「去定格化」——Pablo Stanley 的 Blush 插画库带火、2021 年 Spline 浏览器 3D 工具把它变成 SaaS 落地页标配；UI 圈 2021 年由 Michal Malewicz 命名 claymorphism；prompt 社区里 3D clay render / clay illustration 是可爱系出图率最稳的触发词族。参考：https://digitalheroesco.com/styles/clay-3d-illustration/ 与 https://designmd.app/library/claymation-3d 。
- 一句话 DNA：数字生的黏土——绝对光滑无指纹的哑光粉彩圆角世界。
- 温度与性格：暖｜友善、治愈、零威胁感（SaaS 级亲和力）。
- 适用：把可怕的东西讲得不可怕（医学/心理/金融/算法/儿童启蒙）；不适用：严肃权威感与暗黑悬疑题材。

## 二、复刻钥匙

1. 哑光无指纹的光滑黏土面＋全员大圆角（chamfered edges）。
2. 马卡龙粉彩全家桶＋奶油底＋无纯黑（最深色是主色加深三成）。
3. 单侧柔光＋贴脚浅影的友善布光，零硬影零高光爆点。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #FAF7F2 | cream | 奶油纸底 |
| 主色 | #FF8A7A | coral | 珊瑚主体色 |
| 次色 | #B8E6C1 | mint | 薄荷辅助 |
| 强调一 | #FFB7C5 | pastel pink | 樱粉点缀 |
| 强调二 | #FFF3A0 | butter yellow | 黄油点缀 |

- 规律：马卡龙粉彩全家桶彼此等明度；底色永远暖白奶油系；婴儿蓝 #A8D8EA 作备用辅助；无纯黑——最深色是主色加深 30%；一屏 3-4 色即止。

## 四、光线模型

- 模型：左上单柔主光＋大面积软补光，贴脚浅影微带苔绿调，无硬影无高光爆点，均匀友善照明。
- 英文描述词：single gentle key light from upper-left plus large soft fill, shallow moss-tinted contact shadow, even friendly illumination。
- 调色名：pastel-clay-soft。

## 五、质感与年代伪影

- 哑光黏土 3 档（matte plasticine surface）、接触阴影 1 档、指纹捏痕 0 档（关键身份证：绝对光滑）、颗粒 0 档。
- 边缘品质：零描边，一切棱边倒成大圆角，细节归并成大块。
- 年代伪影：无——数字原生黏土，零做旧零捏痕。

## 六、画幅与构图律

- 画幅：16:9 与 1:1 皆宜，主体居中或三分。
- 单主体舞台式构图；元素悬浮或轻触地面；3/4 视角最常用。
- 大量呼吸空间；成组物件按大小节奏摆放如玩具陈列柜。
- 造型语言「胖墩化」：比例压扁加粗、角色四肢短圆、无锐利五官微细节。

## 七、图形与材质语言

- 零描边；形体轮廓由柔和明暗转折自己说话。
- 材质隐喻：橡皮泥、软陶、马卡龙——一切像刚捏好的玩具，但没有手碰过的痕迹。

## 八、媒介宣称

- mediumClaim：cute digital 3D clay render, smooth matte plasticine with blender octane quality。
- 表面处理：matte 哑光，禁金属镀铬高光与写实皮肤。

## 九、字体图文

- 标题：方正兰亭圆 / 思源黑体 Medium（圆体亲和）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层用圆角气泡卡片承载。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cute 3D clay render illustration, [subject] sculpted in smooth matte plasticine with rounded chamfered edges and no sharp corners, soft digital claymorphism, mint #B8E6C1, pastel pink #FFB7C5, butter yellow #FFF3A0 and coral #FF8A7A on a warm cream backdrop #FAF7F2, single gentle key light from upper left with a shallow soft contact shadow, perfectly clean fingerprint-free surfaces, chunky simplified friendly forms, blender octane render quality, playful SaaS illustration mood, centered composition with generous negative space, high resolution"
- 负面短语："no fingerprints, no tool marks, no stop-motion jitter, no glossy chrome or metal, no harsh reflections, no sharp corners, no photorealistic skin, no dark dramatic lighting, no true black background, no gritty texture, no text, no watermark"
- 色板行："Palette: cream #FAF7F2, mint #B8E6C1, pastel pink #FFB7C5, butter yellow #FFF3A0, coral #FF8A7A, baby blue #A8D8EA"
- 灵魂触发词（删之即降级为普通 3D 渲染）：3D clay render / clay illustration / matte plasticine finish / rounded chamfered edges / soft studio lighting / pastel palette / claymorphism。
- 冲突禁词：fingerprints / stop-motion jitter / glossy chrome / sharp corners / gritty texture / neon colors。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：软糖弹性派——back.out(1.4) 轻微过冲回弹，Q 弹不夸张。
- 入场：ent-pop-scale 弹性放大登场、ent-rise 轻盈升起。
- 转场：trn-push 糖果色整屏推移、trn-shape-morph 圆角形状变形衔接。
- 强调：emp-squash-pop 挤压弹跳、emp-pulse 呼吸脉冲；群组 cho-stagger-cascade 依次落位；待机 amb-breathing 微呼吸。
- 禁忌：生冷硬切、高速甩动、机械匀速。

## 十二、禁止项与验收清单

- 禁止指纹捏痕；禁止金属镀铬高光；禁止尖角硬棱；禁止暗黑戏剧光；禁止荧光色。
- [ ] 1. 表面绝对光滑，无一处指纹与工具痕。
- [ ] 2. 全员大圆角，找不到一个锐利尖角。
- [ ] 3. 吸管抽查 3 处均落在马卡龙粉彩家族，无纯黑。
- [ ] 4. 高光柔和无镜面爆点，影子贴脚且浅。
- [ ] 5. 并排缩略图与已验收帧同属一套「橡皮泥玩具」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：ch-gumdrop-simulation 是哑光实心软胶小人跑仿真，本条是空心充气薄膜——高光泽、绷紧、有内压；
  // st-chunky-mascot 是搪胶实心玩具棚拍；ds-y2k-chrome/st-chrome-y2k 是液态金属镜面流动，
  // 本条是彩色乙烯膜反射柔光箱；st-candy-vignette 是 2D 糖果几何小剧场，无 3D 膜材质。
  {
    id: 'ai-balloon-3d',
    name: '充气气球 3D',
    nameEn: 'Inflatable Balloon 3D',
    category: 'AI原生美学',
    description:
      '字母和物体全被打足了气——绷紧发亮的薄膜、鼓胀的圆弧、白色高光像窗户一样映在曲面上，看着就想按一下听「啵」的一声。暖、欢庆、俏皮、派对能量：空心充气薄膜，缝线与气嘴是真实性锚点。',
    suitableFor:
      '空气与气压、肺与呼吸系统、通货膨胀与泡沫经济（inflation 双关）、细胞膜与表面张力、节日与庆典科学——凡与「膨胀/收缩/压力」相关的概念都自带演示性',
    palette: {
      bg: '#F2EFEA',
      primary: '#FF7EB9',
      secondary: '#7AD7F0',
      accent: ['#FFD34E', '#B28DFF'],
    },
    fonts: { display: '方正兰亭圆 Bold（气泡圆体）', body: '思源黑体 Regular' },
    mood: ['欢庆', '俏皮', '派对能量', '轻盈'],
    forbidden: [
      '禁止哑光（膜必须发亮，一哑光就变成软黏土）',
      '禁止瘪皱与漏气感（最高频翻车：褶皱一多就「泄了气」）',
      '禁止尖角（直线变弧、尖角变圆鼓包）',
      '禁止液态金属化（那是 Y2K 铬）',
      '禁止深色压抑背景吃掉高光',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '充气派：elastic.out(1, 0.5) 充气回弹，落位后膜面轻颤',
      entranceStyle: 'ent-anticip-in 预备挤压再弹出 + ent-pop-scale 从瘪到鼓的充气式放大',
      transitionStyle: 'trn-zoom-through 穿过气球间隙 + trn-push 轻快推屏',
      notes:
        '强调 emp-squash-pop 按压回弹、emp-hit-stop 顶点定格；漂浮 amb-float-drift 气球轻浮；字母群 cho-stagger-cascade 依次充气；数字 dat-number-roll 滚动；禁泄气式缩瘪与生硬匀速直线',
    },
    mediumClaim: 'glossy inflatable vinyl 3D render, studio product quality with taut membrane tension',
    texture: {
      heroTexture: '绷紧高光泽乙烯薄膜（glossy taut vinyl membrane）',
      secondary: ['可见缝线与小气嘴（visible seams and valve）', '内压绷紧的膜面曲率与接触形变'],
      grainLevel: 0,
      grainPromptWord: 'clean glossy render',
      edgeQuality: '无描边充气圆弧——直线变弧、尖角变圆鼓包',
      agingLevel: 'none（充满气零瘪皱零划痕）',
    },
    lighting: {
      model:
        'bright studio three-point lighting, large softbox reflections stretching as white specular windows across every curve, soft drop shadow beneath floating objects, clean high-key setup',
      shadow: '悬浮物下柔和落影，环境高调干净',
      gradeName: 'candy-gloss-highkey',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'inflatable balloon 3D render, [subject or word] shaped as glossy puffy inflated vinyl, taut rounded membrane with visible seams and a tiny air valve, bright bubblegum pink #FF7EB9, sky blue #7AD7F0, lemon #FFD34E and lavender #B28DFF, big white softbox specular highlights stretching across every curve, studio three-point lighting on a seamless pale backdrop #F2EFEA, letters and objects gently floating or barely touching the ground, internal air pressure feel, candy-glossy party mood, crisp high-resolution product render, soft drop shadow',
      negativePrompt:
        'no matte dull surfaces, no deflated wrinkles or punctures, no fabric or clay texture, no sharp corners, no dark moody lighting, no cluttered background, no realistic human skin, no chrome liquid metal, no melted drooping shapes, no garbled letters, no watermark',
      paletteLine:
        'Palette: bubblegum pink #FF7EB9, sky blue #7AD7F0, lemon #FFD34E, lavender #B28DFF, specular white #FFFFFF, seamless pale backdrop #F2EFEA',
      bannedWords: ['matte', 'deflated wrinkles', 'punctures', 'chrome liquid metal', 'sharp corners', 'melted drooping'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2EFEA',
        '--primary': '#FF7EB9',
        '--secondary': '#7AD7F0',
        '--accent': '#FFD34E',
        '--accent-2': '#B28DFF',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：充气气球 3D（ai-balloon-3d）v1.0

## 一、风格宣言

- 第一眼感觉：字母和物体全被打足了气——绷紧发亮的薄膜、鼓胀的圆弧、白色高光像窗户一样映在曲面上，看着就想按一下听「啵」的一声。
- 来源考证：血统一半来自 1970s 涂鸦 bubble letters、一半来自 Jeff Koons 的 Balloon Dog 雕塑；2010s C4D/Blender 圈的 inflatable 质感实验把它变成品牌视觉宠儿；2023 年起随 DALL·E 3 与 Midjourney v6 文字渲染能力爆发，inflatable/puffy 3D typography 成为社媒海报与图标的现象级 prompt 族。参考：https://fontvibe.ai/blog/bubble-letter-generator-guide 与 https://promptlibrary.org/midjourney/3d-metallic-balloons-hi/ 。
- 一句话 DNA：绷紧发亮的充气薄膜——空心、内压、糖果色派对。
- 温度与性格：暖｜欢庆、俏皮、派对能量。
- 适用：气与压强、呼吸系统、通胀泡沫经济、膜与张力、庆典科学；不适用：庄重肃穆与悲情题材。

## 二、复刻钥匙

1. 绷紧高光泽薄膜＋白色软箱窗形高光（specular windows）。
2. 缝线（seams）与小气嘴（valve）的真实性锚点。
3. 糖果色＋浅色无缝棚＋悬浮轻盈感（气球的轻）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2EFEA | seamless pale | 无缝棚底 |
| 主色 | #FF7EB9 | bubblegum pink | 泡泡糖粉主体 |
| 次色 | #7AD7F0 | sky blue | 天青撞色 |
| 强调一 | #FFD34E | lemon | 柠黄点缀 |
| 强调二 | #B28DFF | lavender | 薰衣草紫点缀 |

- 规律：高饱和糖果色为主体、可单色可撞色；高光永远是纯白 #FFFFFF 的「软箱窗形」；背景浅色无缝纸，让薄膜反光有来处。

## 四、光线模型

- 模型：明亮棚拍三点光，大软箱反射在每个曲面拉出白色窗形高光，悬浮物下柔和落影，高调干净。
- 英文描述词：bright studio three-point lighting, large softbox reflections as white specular windows, soft drop shadow, clean high-key setup。
- 调色名：candy-gloss-highkey。

## 五、质感与年代伪影

- 高光泽薄膜 3 档（glossy taut vinyl membrane）、缝线气嘴 1-2 档（visible seams and valve）、褶皱 0 档（充满气、零瘪皱）、颗粒 0 档。
- 边缘品质：无描边充气圆弧——直线变弧、尖角变圆鼓包。
- 年代伪影：无——膜面崭新无划痕。

## 六、画幅与构图律

- 画幅：1:1 与 16:9 皆宜，居中标志物构图。
- 字母/物体悬浮或刚触地（气球的轻）；群组时互相轻挤出接触形变。
- 背景永远干净留白，主体占画 50-70%。
- 体积感来自膜的绷紧曲率而非雕塑棱线。

## 七、图形与材质语言

- 无描边；一切形状被「充气化」。
- 表面细节词汇：缝线、气嘴、接触形变——真实充气物的三个证据。
- 材质隐喻：派对气球、充气城堡、泳池浮具。

## 八、媒介宣称

- mediumClaim：glossy inflatable vinyl 3D render, studio product quality with taut membrane tension。
- 表面处理：gloss 高光泽薄膜，禁哑光与金属镜面。

## 九、字体图文

- 标题：方正兰亭圆 Bold（气泡圆体）；正文：思源黑体 Regular。
- 图内文字政策：短词可由图像生成为充气字母（拼写需校验），长句由渲染层排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "inflatable balloon 3D render, [subject or word] shaped as glossy puffy inflated vinyl, taut rounded membrane with visible seams and a tiny air valve, bright bubblegum pink #FF7EB9, sky blue #7AD7F0, lemon #FFD34E and lavender #B28DFF, big white softbox specular highlights stretching across every curve, studio three-point lighting on a seamless pale backdrop #F2EFEA, letters and objects gently floating or barely touching the ground, internal air pressure feel, candy-glossy party mood, crisp high-resolution product render, soft drop shadow"
- 负面短语："no matte dull surfaces, no deflated wrinkles or punctures, no fabric or clay texture, no sharp corners, no dark moody lighting, no cluttered background, no realistic human skin, no chrome liquid metal, no melted drooping shapes, no garbled letters, no watermark"
- 色板行："Palette: bubblegum pink #FF7EB9, sky blue #7AD7F0, lemon #FFD34E, lavender #B28DFF, specular white #FFFFFF, seamless pale backdrop #F2EFEA"
- 灵魂触发词（删之即降级为普通 3D 图标）：inflatable 3D / puffy / inflated rounded letterforms / glossy vinyl finish / bright specular highlights / balloon typography。
- 冲突禁词：matte / deflated wrinkles / punctures / chrome liquid metal / sharp corners / melted drooping。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：充气派——elastic.out(1, 0.5) 充气回弹，落位后膜面轻颤。
- 入场：ent-anticip-in 预备挤压再弹出、ent-pop-scale 从瘪到鼓充气式放大。
- 转场：trn-zoom-through 穿过气球间隙、trn-push 轻快推屏。
- 强调：emp-squash-pop 按压回弹、emp-hit-stop 顶点定格；漂浮 amb-float-drift；字母群 cho-stagger-cascade 依次充气；数字 dat-number-roll。
- 禁忌：泄气式缩瘪、生硬匀速直线、突然消失（气球只能飘走或弹走）。

## 十二、禁止项与验收清单

- 禁止哑光；禁止瘪皱漏气感；禁止尖角；禁止液态金属化；禁止深色压抑背景。
- [ ] 1. 膜面高光泽，每个曲面都有白色窗形高光。
- [ ] 2. 可见缝线或气嘴至少一处，充气感可信。
- [ ] 3. 零褶皱零瘪陷，内压绷紧。
- [ ] 4. 背景浅色干净，主体悬浮或轻触地。
- [ ] 5. 并排缩略图与已验收帧同属一场「充气派对」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：st-isometric-diorama 是悬浮地台上的系统微缩（讲系统运转），本条是被切开的室内居所（讲一个人的生活）；
  // ds-isometric-tech 是模块方块工程沙盘；pm-tilt-shift-diorama 是 40° 俯角移轴摄影（有灭点+渐进模糊），本条正交零灭点；
  // gd-monument-isometric 是不可能几何图腾；gd-voxel-diorama 是体素堆叠。本条身份证是「cutaway 剖开的墙+暖灯生活痕迹」。
  {
    id: 'ai-cozy-isometric-room',
    name: '温馨等距小房间',
    nameEn: 'Cozy Isometric Room Cutaway',
    category: 'AI原生美学',
    description:
      '一间被切开两面墙的小房间悬浮在空中——暖灯亮着、桌上摊着没写完的东西、植物趴在窗边，谁的生活被完整地装进了一只盒子。暖、治愈、私密，「被生活痕迹填满」的安全感：45° 正交等距，暖灯与暮色窗光双色温对峙。',
    suitableFor:
      '居家能源与节能、室内空气与微生物、睡眠与作息科学、智能家居原理、心理空间与幸福感、收纳与熵——把抽象议题落到「你的房间」里，代入感即说服力',
    palette: {
      bg: '#F2E8D8',
      primary: '#C98A5B',
      secondary: '#E8A03C',
      accent: ['#7FA88C', '#5B7A9E'],
    },
    fonts: { display: '思源黑体 Medium（柔和人文感）', body: '思源黑体 Light' },
    mood: ['治愈', '私密', '生活痕迹', '安全感'],
    forbidden: [
      '禁止透视灭点混入（等距正交是骨架，一歪就变普通室内效果图——最高频翻车点）',
      '禁止四墙封闭（必须切开两面墙）',
      '禁止无人味的样板间（杂物即叙事）',
      '禁止冷白顶光（暖灯是灵魂）',
      '禁止一屏塞多个房间',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '暮色慢生活派：power1.inOut 温吞过渡，一切都不着急',
      entranceStyle: '房间盒子 ent-rise 缓缓升起悬浮，家具杂物 cho-stagger-cascade 依次生长落位',
      transitionStyle: 'trn-world-pan 等距世界横移到下一间 + trn-dip-black 夜幕过渡',
      notes:
        '台灯 amb-glow-pulse 暖光呼吸、窗外 amb-parallax-drift 暮色缓移；相机沿等距轴 cam-pan 平移或 cam-push-in 轻推到桌面细节；强调 emp-highlight-sweep 扫过生活痕迹；禁透视旋转与快速运镜',
    },
    mediumClaim: 'soft matte isometric 3D render with warm global illumination, blender quality cutaway diorama',
    texture: {
      heroTexture: '软哑光 3D 渲染材质（soft matte 3D materials）',
      secondary: ['柔和环境光遮蔽（gentle ambient occlusion）', '有故事的生活杂物层（storytelling clutter）'],
      grainLevel: 1,
      grainPromptWord: 'very subtle render softness',
      edgeQuality: '无描边软渲染，家具圆角化但功能可辨，两面墙剖面厚度可见',
      agingLevel: 'none（生活痕迹不等于做旧）',
    },
    lighting: {
      model:
        'dual color-temperature setup, warm interior lamps against cool dusk window light, soft global illumination, no harsh direct sun, intimate evening mood',
      shadow: '柔和环境光遮蔽阴影（gentle AO），无硬投影',
      gradeName: 'lofi-dusk-warmth',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'isometric cutaway of a cozy miniature room, 45-degree orthographic view with two walls removed, a warm lived-in [room type] floating on a plain backdrop, soft matte 3D render, cream walls #F2E8D8, wooden furniture #C98A5B, glowing lamp #E8A03C, potted plants #7FA88C, dusk window light #5B7A9E and a soft pink rug #F4C2C2, warm interior lamps against cool evening window glow, lovingly cluttered desk and shelves telling a story, blender render quality with soft global illumination, gentle contact shadows, wholesome lofi atmosphere, high detail',
      negativePrompt:
        'no perspective vanishing point, no fisheye distortion, no fully enclosed walls blocking the view, no photorealism, no dark horror mood, no oversized human figures, no floating furniture, no chaotic clutter without story, no outdoor landscape dominance, no text, no watermark',
      paletteLine:
        'Palette: cream wall #F2E8D8, wood brown #C98A5B, lamp amber #E8A03C, plant green #7FA88C, dusk window blue #5B7A9E, soft pink rug #F4C2C2',
      bannedWords: ['vanishing point', 'fisheye', 'enclosed walls', 'photorealism', 'horror mood', 'chaotic clutter'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E8D8',
        '--primary': '#C98A5B',
        '--secondary': '#E8A03C',
        '--accent': '#7FA88C',
        '--accent-2': '#5B7A9E',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：温馨等距小房间（ai-cozy-isometric-room）v1.0

## 一、风格宣言

- 第一眼感觉：一间被切开两面墙的小房间悬浮在空中——暖灯亮着、桌上摊着没写完的东西、植物趴在窗边，谁的生活被完整地装进了一只盒子。
- 来源考证：空间语法来自《模拟人生》《动物森友会》的房间视角与 lofi girl 的「温暖小房间」文化；2021 年 Blender 教程圈（DGreenhorn 的 15 分钟等距卧室教程 270 万播放）把它变成人人可做的入门仪式；AI 绘图时代 cozy isometric room / 3D cutaway 成为社区最流行的「盒中小世界」prompt 家族（isometric + cutaway + warm lighting + clay render 四件套）。参考：https://getgridstack.ru/en/blog/ai-isometric-room-design 与 https://tasarim.ai/en/learn/3d-isometric-miniature-diorama 。
- 一句话 DNA：切开两面墙的暖灯盒子，装着一个人的生活痕迹。
- 温度与性格：暖｜治愈、私密、「被生活痕迹填满」的安全感。
- 适用：发生在家里的科学（能源/空气/睡眠/智能家居/收纳）；不适用：宏大系统叙事与整栋建筑奇观。

## 二、复刻钥匙

1. 45° 正交等距＋切开两面墙的盒子构图，零灭点。
2. 暖灯与暮色窗光的双色温对峙（画眼是那盏灯）。
3. 有故事的生活杂物密度——书堆、马克杯、耳机即叙事。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E8D8 | cream wall | 奶油墙与底色 |
| 主色 | #C98A5B | wood brown | 原木家具 |
| 次色 | #E8A03C | lamp amber | 台灯暖橙画眼 |
| 强调一 | #7FA88C | plant green | 盆栽绿 |
| 强调二 | #5B7A9E | dusk blue | 暮色窗蓝 |

- 规律：暖物件＋冷窗光的双色温对峙；粉毯 #F4C2C2 做柔软点缀；饱和度中档、无荧光色；材质色统一「晒过太阳」般偏黄。

## 四、光线模型

- 模型：双色温——室内暖灯对暮色冷窗光；柔和全局光照；无硬直射阳光；亲密夜晚情绪。
- 英文描述词：dual color-temperature, warm interior lamps against cool dusk window light, soft global illumination。
- 调色名：lofi-dusk-warmth。

## 五、质感与年代伪影

- 软哑光渲染 2 档（soft matte 3D materials）、环境光遮蔽 2 档（gentle AO）、生活杂物密度 2 档（storytelling clutter）、颗粒 0-1 档。
- 边缘品质：无描边软渲染，家具圆角化但功能可辨，墙体剖面厚度可见。
- 年代伪影：无——生活痕迹不等于做旧。

## 六、画幅与构图律

- 画幅：1:1 与 4:5 最佳（盒子居中），16:9 时盒子偏置留文案位。
- 铁律：45° 等距俯视、正交无灭点；房间以「缺两面墙的盒子」悬浮于纯色底。
- 门窗与大家具贴墙、生活痕迹向房间中心蔓延。
- 一屏一间房，拒绝整栋楼。

## 七、图形与材质语言

- 一切物件沿等距轴排布；两面墙整齐切开露出剖面厚度。
- 杂物（书堆、马克杯、耳机）是必需的叙事道具而非噪音。
- 材质隐喻：原木、织物、陶土杯——一切摸起来是温的。

## 八、媒介宣称

- mediumClaim：soft matte isometric 3D render with warm global illumination, blender quality cutaway diorama。
- 表面处理：matte 软渲染，禁照片写实与硬反射。

## 九、字体图文

- 标题：思源黑体 Medium（柔和人文感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；标签由渲染层以便签/手账贴纸样式贴在盒外负空间。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "isometric cutaway of a cozy miniature room, 45-degree orthographic view with two walls removed, a warm lived-in [room type] floating on a plain backdrop, soft matte 3D render, cream walls #F2E8D8, wooden furniture #C98A5B, glowing lamp #E8A03C, potted plants #7FA88C, dusk window light #5B7A9E and a soft pink rug #F4C2C2, warm interior lamps against cool evening window glow, lovingly cluttered desk and shelves telling a story, blender render quality with soft global illumination, gentle contact shadows, wholesome lofi atmosphere, high detail"
- 负面短语："no perspective vanishing point, no fisheye distortion, no fully enclosed walls blocking the view, no photorealism, no dark horror mood, no oversized human figures, no floating furniture, no chaotic clutter without story, no outdoor landscape dominance, no text, no watermark"
- 色板行："Palette: cream wall #F2E8D8, wood brown #C98A5B, lamp amber #E8A03C, plant green #7FA88C, dusk window blue #5B7A9E, soft pink rug #F4C2C2"
- 灵魂触发词（删之即降级为普通室内效果图）：isometric view / orthographic / cozy room / cutaway / miniature / clay render style / warm lighting / potted plants, messy desk。
- 冲突禁词：vanishing point / fisheye / enclosed walls / photorealism / horror mood / chaotic clutter。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：暮色慢生活派——power1.inOut 温吞过渡，一切都不着急。
- 入场：ent-rise 房间盒子缓缓升起，家具杂物 cho-stagger-cascade 依次生长落位。
- 转场：trn-world-pan 等距世界横移到下一间、trn-dip-black 夜幕过渡。
- 氛围与强调：台灯 amb-glow-pulse 暖光呼吸、窗外 amb-parallax-drift 暮色缓移；相机 cam-pan 沿等距轴平移、cam-push-in 轻推桌面细节；强调 emp-highlight-sweep 扫过生活痕迹。
- 禁忌：透视旋转、快速运镜、家具乱飞。

## 十二、禁止项与验收清单

- 禁止透视灭点混入；禁止四墙封闭；禁止无人味样板间；禁止冷白顶光；禁止一屏多房间。
- [ ] 1. 等距正交零灭点，平行线永远平行。
- [ ] 2. 两面墙被切开，剖面厚度可见。
- [ ] 3. 暖灯亮着且是画面最亮暖点，窗外是冷暮色。
- [ ] 4. 至少 3 处生活痕迹（书堆/杯子/耳机等）讲着故事。
- [ ] 5. 并排缩略图与已验收帧同属一栋「温柔宿舍」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：st-chunky-mascot 是糖果色搪胶软玩具（注塑光泽、饱和撞色），本条是硬质陶瓷（窄白域+青影+釉光）；
  // pm-claymation 是哑光塑泥+指纹；ma-minimal-white 是平面排版的留白哲学，本条是材质拟真渲染；
  // il-nielsen-midnight 的「瓷白人影」只是 2D 装饰插画的肤色词，非材质宣称。
  {
    id: 'ai-porcelain-figurine',
    name: '白瓷手办',
    nameEn: 'White Porcelain Figurine',
    category: 'AI原生美学',
    description:
      '一尊素白的瓷质小雕像立在展台上，釉面泛着安静的青光，高光小而亮如一粒露珠——干净、易碎、贵重。中性偏冷、清雅静穆，博物馆展柜前的呼吸声：白-影青-淡钴蓝的极窄色域，阴影永远偏青不偏黑。',
    suitableFor:
      '陶瓷材料科学（釉料化学/烧成温度）、文物考古与博物馆学、中国瓷器外销史、脆弱性与保护工程、雕塑解剖学——讲「珍贵、易碎、纯净」气质的主题一击即中',
    palette: {
      bg: '#F7F5F0',
      primary: '#8FA9B8',
      secondary: '#DCE4E8',
      accent: ['#C9A96A', '#B9CCD4'],
    },
    fonts: { display: '思源宋体 Medium（博物馆标签衬线）', body: '思源宋体 Light' },
    mood: ['清雅', '静穆', '珍贵', '易碎'],
    forbidden: [
      '禁止搪胶塑料感（最高频翻车：釉光被渲染成玩具注塑光——瓷的高光更小更锐、阴影偏青）',
      '禁止皮肤毛孔与布纹（一切表面都是瓷）',
      '禁止大面积彩色（素白是身份证，彩绘另属青花语境）',
      '禁止破损裂纹（除非刻意开片纹）',
      '禁止黑影（阴影永远偏青）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '展柜静穆派：power2.out 缓入即止，如展台转盘般匀速优雅',
      entranceStyle: 'ent-blur-focus 展柜玻璃后聚焦显影 + ent-rise 底座缓缓升起',
      transitionStyle: 'trn-defocus-dissolve 柔焦叠化与 trn-ma-beat 留白呼吸拍',
      notes:
        '强调 emp-moving-hold 微动保持釉光游走、emp-tome-e 静帧凝视；相机 cam-push-focus 推焦到釉面高光与薄边透光处；禁一切弹跳抖动与快切——瓷器经不起磕碰',
    },
    mediumClaim: 'glazed white porcelain figurine, macro product photography with museum lighting',
    texture: {
      heroTexture: '烧成釉面光泽（glossy fired glaze）',
      secondary: ['薄边次表面透光（subtle translucency at thin edges）', '镜面小点高光（mirror-dot speculars）'],
      grainLevel: 0,
      grainPromptWord: 'flawless glazed surface',
      edgeQuality: '无线稿，形体轮廓由釉面明暗转折塑形，薄边透光（衣缘/花瓣尖/耳廓）',
      agingLevel: 'none（可选 fine crackle 开片纹 0-1 档）',
    },
    lighting: {
      model:
        'diffused museum lighting from above, large soft source producing small bright glaze speculars, faint cool-tinted shadows, quiet gray backdrop separating the white subject',
      shadow: '浅淡冷调阴影，永远偏青不偏黑',
      gradeName: 'museum-celadon-quiet',
    },
    eraArtifacts: ['可选 fine crackle 开片纹（仿古釉面，默认关闭）'],
    promptKit: {
      styleSuffix:
        'fine white porcelain figurine of [subject], smooth glazed ceramic sculpture, milky blanc-de-chine white #F7F5F0 with faint celadon undertones #DCE4E8 and pale cobalt shadow tint #8FA9B8, delicate glaze specular highlights, subtle translucency at thin edges, an optional fine gold rim accent #C9A96A, displayed on a minimal pedestal against a soft gray studio backdrop, diffused museum lighting from above, elegant simplified sculptural forms with softened edges, quiet precious atmosphere, macro product photography, shallow depth of field, hyper-detailed ceramic surface',
      negativePrompt:
        'no vinyl toy plastic look, no skin pores or fabric weave, no bright saturated colors, no matte clay surface, no cracks or chips, no busy background, no harsh directional shadows, no heavy gold ornament, no photorealistic human skin, no text, no watermark',
      paletteLine:
        'Palette: porcelain white #F7F5F0, warm glaze white #EDEAE2, celadon #DCE4E8, blue-gray shadow #B9CCD4, pale cobalt #8FA9B8, gold rim #C9A96A',
      bannedWords: ['vinyl toy', 'skin pores', 'saturated colors', 'matte clay', 'cracks', 'heavy gold'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F5F0',
        '--primary': '#8FA9B8',
        '--secondary': '#DCE4E8',
        '--accent': '#C9A96A',
        '--accent-2': '#B9CCD4',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.08,
    },
    design: `# DESIGN：白瓷手办（ai-porcelain-figurine）v1.0

## 一、风格宣言

- 第一眼感觉：一尊素白的瓷质小雕像立在展台上，釉面泛着安静的青光，高光小而亮如一粒露珠——干净、易碎、贵重。
- 来源考证：材质血统是德化白瓷（欧洲称 blanc de Chine）与 18 世纪 Meissen 瓷偶传统；AI 社区把「素白瓷＋釉面高光」提炼成稳定风格词条——ArtStyles 收录 Porcelain Glaze 词条并总结出 milky white + faint blue undertones + soft speculars 配方，pixu 等 prompt 库收录 300+ 条 ceramic figurine 实测提示词。参考：https://artstyles.com/s/porcelain-glaze/OJ4L9YGuOcNWpsYLT42T 与 https://pixu.ai/pixu/rf_stock_prompts/-/ceramic%20figurine 。
- 一句话 DNA：白-影青-淡钴蓝窄色域里的釉光小雕像。
- 温度与性格：中性偏冷｜清雅、静穆、博物馆展柜前的呼吸声。
- 适用：材料与文明（陶瓷科学/文物考古/外销史/脆弱性保护/雕塑解剖）；不适用：喧闹高饱和与卡通闹剧。

## 二、复刻钥匙

1. 白-影青-淡钴蓝的极窄色域＋阴影永远偏青不偏黑。
2. 釉面镜面小高光（露珠级）＋薄边透光（衣缘/花瓣尖/耳廓）。
3. 博物馆柔光＋素台展陈构图，留白 40% 以上。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F5F0 | porcelain white | 素瓷白底 |
| 主色 | #8FA9B8 | pale cobalt | 淡钴蓝深影与文字 |
| 次色 | #DCE4E8 | celadon | 影青过渡 |
| 强调一 | #C9A96A | gold rim | 描金细边（可选） |
| 强调二 | #B9CCD4 | blue-gray | 青灰影 |

- 规律：白-青白-淡蓝的极窄色域；釉暖白 #EDEAE2 做过渡；阴影永远偏青不偏黑；高光是釉面镜面小白点；金只做发丝级细边，面积超过 5% 即俗。

## 四、光线模型

- 模型：上方漫射博物馆光，大软光源产生小而亮的釉面镜面高光，浅淡冷调阴影，素灰背景衬白主体。
- 英文描述词：diffused museum lighting from above, small bright glaze speculars, faint cool-tinted shadows。
- 调色名：museum-celadon-quiet。

## 五、质感与年代伪影

- 釉面光泽 3 档（glossy fired glaze）、次表面透光 1 档（subtle translucency at thin edges）、开片纹 0-1 档（optional fine crackle）、颗粒 0 档。
- 边缘品质：无线稿，形体轮廓由釉面明暗转折塑形，薄边透光。
- 年代伪影：可选 fine crackle 开片纹（仿古釉面），默认无。

## 六、画幅与构图律

- 画幅：4:5 与 1:1 最佳（展柜式），16:9 留大负空间。
- 单件居中、正面或 3/4 面；台座/展柜暗示珍贵。
- 背景素灰拉开白主体；微距特写釉光与透边；留白 40% 以上。

## 七、图形与材质语言

- 造型简化圆润（瓷偶传统的柔和形体归并，细节并入大面）。
- 底座是圆形或方形素台；一切表面都是瓷——无布纹无皮肤毛孔。
- 材质隐喻：德化白瓷、羊脂玉、蛋壳。

## 八、媒介宣称

- mediumClaim：glazed white porcelain figurine, macro product photography with museum lighting。
- 表面处理：gloss 釉光但高光小而锐，禁注塑塑料光。

## 九、字体图文

- 标题：思源宋体 Medium（博物馆标签衬线）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；说明文字由渲染层以展签样式排在负空间。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "fine white porcelain figurine of [subject], smooth glazed ceramic sculpture, milky blanc-de-chine white #F7F5F0 with faint celadon undertones #DCE4E8 and pale cobalt shadow tint #8FA9B8, delicate glaze specular highlights, subtle translucency at thin edges, an optional fine gold rim accent #C9A96A, displayed on a minimal pedestal against a soft gray studio backdrop, diffused museum lighting from above, elegant simplified sculptural forms with softened edges, quiet precious atmosphere, macro product photography, shallow depth of field, hyper-detailed ceramic surface"
- 负面短语："no vinyl toy plastic look, no skin pores or fabric weave, no bright saturated colors, no matte clay surface, no cracks or chips, no busy background, no harsh directional shadows, no heavy gold ornament, no photorealistic human skin, no text, no watermark"
- 色板行："Palette: porcelain white #F7F5F0, warm glaze white #EDEAE2, celadon #DCE4E8, blue-gray shadow #B9CCD4, pale cobalt #8FA9B8, gold rim #C9A96A"
- 灵魂触发词（删之即降级为普通白模渲染）：white porcelain figurine / glazed ceramic / milky white / soft specular highlights / blanc de chine / museum lighting / fine crackle glaze（可选做旧）。
- 冲突禁词：vinyl toy / skin pores / saturated colors / matte clay / cracks / heavy gold。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：展柜静穆派——power2.out 缓入即止，如展台转盘般匀速优雅。
- 入场：ent-blur-focus 展柜玻璃后聚焦显影、ent-rise 底座缓缓升起。
- 转场：trn-defocus-dissolve 柔焦叠化、trn-ma-beat 留白呼吸拍。
- 强调：emp-moving-hold 微动保持釉光游走、emp-tome-e 静帧凝视；相机 cam-push-focus 推焦到釉面高光与薄边透光。
- 禁忌：弹跳、抖动、快切——瓷器经不起磕碰。

## 十二、禁止项与验收清单

- 禁止搪胶塑料感；禁止皮肤毛孔布纹；禁止大面积彩色；禁止破损裂纹（除非刻意开片）；禁止黑影。
- [ ] 1. 主体色域落在白-影青-淡钴蓝，无饱和彩色。
- [ ] 2. 高光小而亮如露珠，非大片塑料反光。
- [ ] 3. 阴影偏青不偏黑。
- [ ] 4. 至少一处薄边透光（衣缘/花瓣尖/耳廓）。
- [ ] 5. 并排缩略图与已验收帧同属一座「白瓷展柜」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：neon-synthwave/ds-synthwave-outrun 是数字网格落日能量场（无实体管、光是渐变特效）；
  // cin-neon-noir 是街头电影的整幅调色制度；pm-light-painting 是长曝光光轨（光是运动轨迹非实体物件）；
  // gd-vaporwave-plaza 的霓虹只是场景点缀。本条身份证是「玻璃管工艺物件」——白芯彩晕、弯管逻辑、砖墙安装细节。
  {
    id: 'ai-neon-sign',
    name: '霓虹玻璃管招牌',
    nameEn: 'Neon Glass Tube Sign',
    category: 'AI原生美学',
    description:
      '深夜砖墙上，一笔连贯的玻璃管弯出发光的图形——管芯亮白、光晕染彩，连砖缝都被照成了粉色。中性（冷夜底＋暖光芯）、街头怀旧，「营业中」的孤独浪漫：实体玻璃管工艺物件，暗环境占七成以上。',
    suitableFor:
      '气体放电与元素光谱（氖红氩蓝本身就是化学课）、电与电压、城市商业史与招牌设计史、夜经济与光污染——讲「光如何被制造」时它既是风格又是教具',
    palette: {
      bg: '#0D0B10',
      primary: '#F4E8FF',
      secondary: '#FF3E8E',
      accent: ['#00C8E8', '#FFB84D'],
    },
    fonts: { display: '手写霓虹草书感 / 思源黑体 Bold', body: '思源黑体 Regular' },
    mood: ['街头', '怀旧', '夜', '孤独浪漫'],
    forbidden: [
      '禁止「无管发光」（最高频翻车：模型只给发光字不给玻璃管——必须看见管壁与管内气体）',
      '禁止白天场景（霓虹只活在黑夜）',
      '禁止满屏泛光（光晕要有衰减、环境要保持暗）',
      '禁止管色超过三种',
      '禁止把砖墙换成干净白墙（脏与旧是可信度）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '通电派：亮起是瞬时通电（steps 感），光晕衰减是 power4.out 慢尾',
      entranceStyle: 'ent-draw-on 沿弯管路径逐段点亮 + ent-impact-frame 通电瞬间闪帧',
      transitionStyle: 'trn-flash-cut 灯光闪切与 trn-dip-black 沉入夜色',
      notes:
        '待机 amb-glow-pulse 管光电流呼吸（可偶发闪烁）；强调 emp-accent-pulse 单管爆亮、emp-hit-stop 通电顿帧；文字 txt-keyword-pop 关键词爆亮或 txt-tome-kanji 逐字通电；相机 cam-push-in 缓推招牌；禁白天、禁满屏泛光、禁无管发光',
    },
    mediumClaim: 'photorealistic neon glass tube sign, night exposure photography with atmospheric bloom',
    texture: {
      heroTexture: '实体玻璃管与管内气体辉光（visible glass tubing, gas glow core）',
      secondary: ['光晕 bloom（soft atmospheric glow）', '暗砖墙纹理（textured brick）', '电线与变压器盒（cables and transformer box）'],
      grainLevel: 1,
      grainPromptWord: 'subtle night exposure grain',
      edgeQuality: '等宽圆头玻璃管线条，一笔连贯可弯不可断，转角圆弧',
      agingLevel: '1-2 档（砖墙的脏与旧、支架锈迹是招牌可信度）',
    },
    lighting: {
      model:
        'tubes are the only light source, white-hot core with colored halo, light spilling onto brick with distance falloff, subtle haze making the glow volumetric, night exposure with deep shadows',
      shadow: '夜间曝光深影，环境近黑，光有距离衰减',
      gradeName: 'neon-night-bloom',
    },
    eraArtifacts: ['砖墙污渍与支架锈迹（街头岁月感）', '黑色走线与小变压器盒（手工弯管时代的安装工艺）'],
    promptKit: {
      styleSuffix:
        'photorealistic neon sign of [subject or word], hand-bent glowing glass tubes with visible gas glow inside, bright white tube cores #F4E8FF haloed in magenta #FF3E8E and electric cyan #00C8E8 with one warm amber accent #FFB84D, mounted on a dark textured brick wall #3A2B28 in near-black night #0D0B10, colored light spilling onto the bricks, soft atmospheric haze bloom, visible black cables, tube supports and a small transformer box, cinematic nighttime storefront atmosphere, high contrast, shallow depth of field, 8k photographic quality',
      negativePrompt:
        'no daylight, no flat glowing text without glass tubes, no LED strip panels, no floating glow detached from tubing, no synthwave grid sunset, no oversaturated whole-image glow, no clean white wall, no more than three tube colors, no garbled letters, no watermark',
      paletteLine:
        'Palette: night black #0D0B10, dark brick #3A2B28, neon magenta #FF3E8E, electric cyan #00C8E8, warm amber #FFB84D, tube-core white #F4E8FF',
      bannedWords: ['daylight', 'LED panel', 'flat glowing text', 'synthwave grid', 'oversaturated glow', 'clean white wall'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0D0B10',
        '--primary': '#F4E8FF',
        '--secondary': '#FF3E8E',
        '--accent': '#00C8E8',
        '--accent-2': '#FFB84D',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0.3,
    },
    design: `# DESIGN：霓虹玻璃管招牌（ai-neon-sign）v1.0

## 一、风格宣言

- 第一眼感觉：深夜砖墙上，一笔连贯的玻璃管弯出发光的图形——管芯亮白、光晕染彩，连砖缝都被照成了粉色。
- 来源考证：1910 年 Georges Claude 在巴黎大皇宫车展点亮第一盏霓虹灯，1920-60s 成为美国街头招牌黄金时代的手艺（弯管师 tube bender 至今是稀缺工种）；AI 社区把「实体玻璃管＋暗砖墙」做成招牌级 mockup 风格，教程共识是 visible glass tubes with gas glow 是与「发光字特效」划清界限的生死词。参考：https://zsky.ai/blog/ai-neon-art-prompts 与 https://prompthero.com/prompt/4ff20bcccec-flux-flux-11-pro-ultra-a-close-up-photo-of-a-glowing-neon-sign-that-reads-bar-mounted-on-a-dark-brick-wall-realistic-lighting 。
- 一句话 DNA：白芯彩晕的实体玻璃管，弯在深夜砖墙上。
- 温度与性格：中性（冷夜底＋暖光芯）｜街头、怀旧、「营业中」的孤独浪漫。
- 适用：气体放电与光谱、电与电压、招牌设计史、夜经济光污染；不适用：白天场景与清新明亮题材。

## 二、复刻钥匙

1. 白芯＋彩晕的双层管光结构（tube core + halo）。
2. 一笔连贯的弯管图形逻辑——等宽圆头、可弯不可断。
3. 暗砖墙＋电线＋变压器盒的安装可信度细节。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0D0B10 | night black | 夜黑底 |
| 主色 | #F4E8FF | tube-core white | 管芯白与文字 |
| 次色 | #FF3E8E | neon magenta | 品红主管色 |
| 强调一 | #00C8E8 | electric cyan | 电青管 |
| 强调二 | #FFB84D | warm amber | 暖琥珀管 |

- 规律：暗环境占 70% 以上且近黑；暗砖红棕 #3A2B28 做墙面；每根管是「白芯＋彩晕」双层结构；同屏 2-3 管色为上限；环境被管色染色（砖偏粉/偏青）。

## 四、光线模型

- 模型：管子是唯一光源；白热管芯＋彩色光晕；光洒上砖墙有距离衰减；微雾使光晕体积化；夜间曝光深影。
- 英文描述词：tubes are the only light source, white-hot core with colored halo, distance falloff, subtle haze bloom。
- 调色名：neon-night-bloom。

## 五、质感与年代伪影

- 玻璃管实体 3 档（visible glass tubing）、光晕 bloom 2-3 档、砖墙纹理 2 档、电线变压器 1-2 档。
- 边缘品质：等宽圆头玻璃管线条，一笔连贯可弯不可断，转角圆弧。
- 年代伪影：1-2 档——砖墙的脏与旧、支架锈迹是招牌的可信度。

## 六、画幅与构图律

- 画幅：16:9 街景与 4:5 招牌特写皆宜。
- 正面平视墙面、招牌居中；管线走向即视线动线。
- 露出安装细节（支架/电线/变压器盒）增可信度；雨夜可加湿地反光倍增光效。
- 图形必须简化到「一根管弯得出来」的程度（单线剪影/草书字）。

## 七、图形与材质语言

- 玻璃管就是线条——等宽、圆头、一笔连贯；转角是圆弧不是尖角。
- 管后有支架点与黑色走线；材质隐喻：玻璃、氖气、老砖、铁架。

## 八、媒介宣称

- mediumClaim：photorealistic neon glass tube sign, night exposure photography with atmospheric bloom。
- 表面处理：发光玻璃＋哑光旧砖的对撞，禁 LED 板与纯特效发光。

## 九、字体图文

- 标题：手写霓虹草书感 / 思源黑体 Bold；正文：思源黑体 Regular。
- 图内文字政策：短词可生成为霓虹字（拼写需校验），长句由渲染层以霓虹描边样式排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "photorealistic neon sign of [subject or word], hand-bent glowing glass tubes with visible gas glow inside, bright white tube cores #F4E8FF haloed in magenta #FF3E8E and electric cyan #00C8E8 with one warm amber accent #FFB84D, mounted on a dark textured brick wall #3A2B28 in near-black night #0D0B10, colored light spilling onto the bricks, soft atmospheric haze bloom, visible black cables, tube supports and a small transformer box, cinematic nighttime storefront atmosphere, high contrast, shallow depth of field, 8k photographic quality"
- 负面短语："no daylight, no flat glowing text without glass tubes, no LED strip panels, no floating glow detached from tubing, no synthwave grid sunset, no oversaturated whole-image glow, no clean white wall, no more than three tube colors, no garbled letters, no watermark"
- 色板行："Palette: night black #0D0B10, dark brick #3A2B28, neon magenta #FF3E8E, electric cyan #00C8E8, warm amber #FFB84D, tube-core white #F4E8FF"
- 灵魂触发词（删之即降级为发光字特效）：neon sign / glowing glass tubes / visible gas glow within the tubes / mounted on a dark brick wall / glow casting colored light on the wall / soft bloom。
- 冲突禁词：daylight / LED panel / flat glowing text / synthwave grid / oversaturated glow / clean white wall。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：通电派——亮起是瞬时通电（steps 感），光晕衰减是 power4.out 慢尾。
- 入场：ent-draw-on 沿弯管路径逐段点亮、ent-impact-frame 通电瞬间闪帧。
- 转场：trn-flash-cut 灯光闪切、trn-dip-black 沉入夜色。
- 强调：emp-accent-pulse 单管爆亮、emp-hit-stop 通电顿帧；待机 amb-glow-pulse 电流呼吸（可偶发闪烁）；文字 txt-keyword-pop 关键词爆亮；相机 cam-push-in 缓推招牌。
- 禁忌：白天化、满屏泛光、无管发光。

## 十二、禁止项与验收清单

- 禁止无管发光；禁止白天场景；禁止满屏泛光；禁止管色超过三种；禁止干净白墙。
- [ ] 1. 能看见玻璃管壁与管内气体辉光，非贴图发光字。
- [ ] 2. 每根管「白芯＋彩晕」双层结构清晰。
- [ ] 3. 环境近黑，砖墙被管色染色且光有衰减。
- [ ] 4. 同屏管色不超过 3 种，安装细节（支架/电线/变压器）至少一处。
- [ ] 5. 并排缩略图与已验收帧同属一条「深夜招牌街」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：库内无玻璃工艺条目——最近的 pm-papercut 是纸的灯箱背光（柔和透光+层间投影），
  // 本条是玻璃的宝石透色+铅线硬分割；pm-holographic 是随视角流动的衍射彩虹，本条透色固定；
  // ds-psychedelic 的液态文字是印刷色不透光。身份证是「铅线全封闭+逆光宝石色」。
  {
    id: 'ai-stained-glass',
    name: '彩绘玻璃花窗',
    nameEn: 'Stained Glass Lead Came',
    category: 'AI原生美学',
    description:
      '黑色铅线织成的网里，每一格都是燃烧的宝石——阳光从背后穿过来，红是热的、蓝是深的，整面墙在发光。中性偏暖（透光的暖）、庄严璀璨，一窗一故事：铅条全封闭分割宝石色透光玻璃，明度来自背后光而非颜料。',
    suitableFor:
      '光的透射与色彩原理（透色即课程）、玻璃化学与中世纪工艺、宗教艺术史、几何分割与镶嵌数学、值得「封圣」的科学人物与里程碑（把科学史讲成圣像叙事）',
    palette: {
      bg: '#1C1C1E',
      primary: '#B3242A',
      secondary: '#1F4E8C',
      accent: ['#E8B93C', '#3E8A5A'],
    },
    fonts: { display: '思源宋体 Bold（哥特庄重衬线）', body: '思源宋体 Regular' },
    mood: ['庄严', '璀璨', '叙事性', '神圣'],
    forbidden: [
      '禁止色块间水彩式渐变糊接（最高频翻车：没有铅线约束时颜色互相洇开、玻璃感全失）',
      '禁止铅线断头与浮空玻璃块（物理上必须可建造）',
      '禁止低饱和粉彩（宝石色是身份证）',
      '禁止画面无光感（不逆光=一块脏玻璃）',
      '禁止照片写实背景与 3D 景深',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '圣像仪式派：power2.inOut 庄重匀速，逐格点亮如日光扫过',
      entranceStyle: '铅线 ent-draw-on 先行织网，玻璃块 ent-mask-reveal 逐格透光点亮',
      transitionStyle: 'trn-wipe-mask 沿铅线路径扫像与 trn-graphic-match 图形匹配换窗',
      notes:
        '玻璃格 cho-stagger-cascade 依次亮起如日出扫窗；强调 emp-highlight-sweep 光束扫过、amb-glow-pulse 透光呼吸；数据 dat-pie-sweep 圆花窗式扇形展开；禁色块间渐变糊接、禁 3D 透视旋转',
    },
    mediumClaim: 'backlit stained glass window with continuous lead came, gothic cathedral craftsmanship',
    texture: {
      heroTexture: '透光宝石玻璃（luminous transmitted jewel glass）',
      secondary: ['玻璃内条纹与气泡（streaks, bubbles, cathedral texture）', '连续闭合铅条网络（continuous lead came）'],
      grainLevel: 0,
      grainPromptWord: 'clean transmitted glow',
      edgeQuality: '等宽 4-8px 连续闭合铅线，块与块永远硬分界',
      agingLevel: 'none（玻璃透亮、工艺完好）',
    },
    lighting: {
      model:
        'backlit by bright sunlight, every piece glowing from within by transmission not reflection, lead lines in full contre-jour black, slight radiant halo around the brightest panes',
      shadow: '铅线全逆光成黑，最亮格周围微光晕',
      gradeName: 'cathedral-backlit-jewel',
    },
    eraArtifacts: ['玻璃内的条纹与气泡（中世纪 cathedral glass 工艺痕迹）'],
    promptKit: {
      styleSuffix:
        'stained glass window of [subject], jewel-toned glass pieces separated by thick continuous black lead came lines #1C1C1E, ruby red #B3242A, cobalt blue #1F4E8C, emerald #3E8A5A, amber gold #E8B93C and amethyst #7A3E8C, backlit by bright sunlight streaming through, luminous transmitted color with subtle streaks and bubbles inside each glass piece, gothic cathedral craftsmanship, ornamental border framing the scene, flat graphic segmentation with radiant glow, every shape fully enclosed by lead lines, sacred glowing atmosphere, symmetrical composition, high detail',
      negativePrompt:
        'no smooth gradient blending between colors, no missing or broken lead lines, no floating glass pieces without borders, no muted pastel wash, no flat unlit appearance, no photorealistic scene behind the window, no 3D depth, no watercolor softness, no text, no watermark',
      paletteLine:
        'Palette: lead black #1C1C1E, ruby red #B3242A, cobalt blue #1F4E8C, emerald #3E8A5A, amber gold #E8B93C, amethyst #7A3E8C',
      bannedWords: ['gradient blending', 'broken lead lines', 'floating glass', 'pastel wash', 'watercolor softness', '3D depth'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1C1C1E',
        '--primary': '#B3242A',
        '--secondary': '#1F4E8C',
        '--accent': '#E8B93C',
        '--accent-2': '#3E8A5A',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.2,
    },
    design: `# DESIGN：彩绘玻璃花窗（ai-stained-glass）v1.0

## 一、风格宣言

- 第一眼感觉：黑色铅线织成的网里，每一格都是燃烧的宝石——阳光从背后穿过来，红是热的、蓝是深的，整面墙在发光。
- 来源考证：12 世纪哥特教堂（圣但尼、沙特尔、圣礼拜堂）确立铅条彩窗语法——宝石色玻璃块由 H 形截面铅条（lead came）咬合、逆光而生；19 世纪末 Tiffany 乳浊玻璃拓宽材质谱；AI 社区把它用作「万物转译器」（任何主体→教堂花窗），教程共识是 thick black lead lines 与 backlit 为两大生死词，且要求铅线连续闭合以免生成「物理上造不出来」的浮空玻璃。参考：https://ihksolutions.com/try-this-stained-glass-ai-image-prompt-for-your-photo/ 与 https://gemini3prompt.com/fr/articles/ai-stained-glass-art-prompts/ 。
- 一句话 DNA：铅线全封闭的宝石色玻璃，逆光即燃烧。
- 温度与性格：中性偏暖（透光的暖）｜庄严、璀璨、一窗一故事的叙事性。
- 适用：光的透射与色彩原理、玻璃化学、宗教艺术史、几何镶嵌数学、科学人物封圣叙事；不适用：轻松日常与写实纪实。

## 二、复刻钥匙

1. 等宽连续闭合的黑铅线网络——物理上必须可建造。
2. 高饱和宝石色＋逆光透射发光（明度来自背后光而非颜料）。
3. 拱形/圆形窗框＋对称纹样边框。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景（铅） | #1C1C1E | lead black | 铅条黑网络 |
| 主色 | #B3242A | ruby red | 红宝石玻璃 |
| 次色 | #1F4E8C | cobalt blue | 钴蓝玻璃 |
| 强调一 | #E8B93C | amber gold | 琥珀金玻璃 |
| 强调二 | #3E8A5A | emerald | 祖母绿玻璃 |

- 规律：一切色块被铅线全封闭包裹；紫晶 #7A3E8C 做第五宝石色；宝石色高饱和且透光；渐变只发生在单块玻璃内部的条纹与气泡，块与块之间永远硬分界。

## 四、光线模型

- 模型：明亮日光逆光；每块玻璃由透射而非反射发光；铅线全逆光成黑；最亮格周围微光晕。
- 英文描述词：backlit by bright sunlight, glowing by transmission not reflection, radiant halo around brightest panes。
- 调色名：cathedral-backlit-jewel。

## 五、质感与年代伪影

- 透光玻璃 3 档（luminous transmitted color）、玻璃内纹理 2 档（streaks, bubbles）、铅线 3 档（continuous lead came）、颗粒 0 档。
- 边缘品质：等宽 4-8px 连续闭合铅线，不许悬空断头，块与块硬分界。
- 年代伪影：玻璃内的条纹与气泡（中世纪 cathedral glass 工艺痕迹）。

## 六、画幅与构图律

- 画幅：竖幅 4:5 拱窗 / 1:1 圆花窗（rose window）。
- 正面正交视角；中心主体＋同心或对称的边框纹样。
- 叙事场景分格如连环圣像；下缘可入窗台剪影提示「这是一扇窗」。
- 形体被「碎片化」成可切割的玻璃块（凸曲线为主，避免内凹尖角）。

## 七、图形与材质语言

- 铅线＝结构线：等宽、连续闭合、不许悬空断头。
- 人物程式化如中世纪圣像；外缘常有几何纹样边框。
- 材质隐喻：宝石、教堂玻璃、铅条、石窗框。

## 八、媒介宣称

- mediumClaim：backlit stained glass window with continuous lead came, gothic cathedral craftsmanship。
- 表面处理：透光玻璃质感＋铅线哑黑，禁 3D 景深与水彩柔化。

## 九、字体图文

- 标题：思源宋体 Bold（哥特庄重衬线）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；文字由渲染层以窗下铭牌或饰带样式排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "stained glass window of [subject], jewel-toned glass pieces separated by thick continuous black lead came lines #1C1C1E, ruby red #B3242A, cobalt blue #1F4E8C, emerald #3E8A5A, amber gold #E8B93C and amethyst #7A3E8C, backlit by bright sunlight streaming through, luminous transmitted color with subtle streaks and bubbles inside each glass piece, gothic cathedral craftsmanship, ornamental border framing the scene, flat graphic segmentation with radiant glow, every shape fully enclosed by lead lines, sacred glowing atmosphere, symmetrical composition, high detail"
- 负面短语："no smooth gradient blending between colors, no missing or broken lead lines, no floating glass pieces without borders, no muted pastel wash, no flat unlit appearance, no photorealistic scene behind the window, no 3D depth, no watercolor softness, no text, no watermark"
- 色板行："Palette: lead black #1C1C1E, ruby red #B3242A, cobalt blue #1F4E8C, emerald #3E8A5A, amber gold #E8B93C, amethyst #7A3E8C"
- 灵魂触发词（删之即降级为普通扁平插画）：stained glass window / thick black lead lines / lead came / jewel-toned glass pieces / backlit by sunlight / cathedral glass texture / gothic rose window（圆窗变体）。
- 冲突禁词：gradient blending / broken lead lines / floating glass / pastel wash / watercolor softness / 3D depth。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：圣像仪式派——power2.inOut 庄重匀速，逐格点亮如日光扫过。
- 入场：ent-draw-on 铅线先行织网、ent-mask-reveal 玻璃块逐格透光点亮。
- 转场：trn-wipe-mask 沿铅线路径扫像、trn-graphic-match 图形匹配换窗。
- 强调：cho-stagger-cascade 玻璃格依次亮起如日出扫窗、emp-highlight-sweep 光束扫过、amb-glow-pulse 透光呼吸；数据 dat-pie-sweep 圆花窗式扇形展开。
- 禁忌：色块渐变糊接、3D 透视旋转、手持晃动。

## 十二、禁止项与验收清单

- 禁止色块间水彩渐变糊接；禁止铅线断头与浮空玻璃；禁止低饱和粉彩；禁止画面无光感；禁止照片写实背景。
- [ ] 1. 每个色块都被铅线完整包裹，无断头无浮空。
- [ ] 2. 宝石色高饱和且有透光感，最亮格带微光晕。
- [ ] 3. 块与块之间硬分界，渐变只在单块玻璃内部。
- [ ] 4. 窗框（拱形/圆形）与边框纹样存在。
- [ ] 5. 并排缩略图与已验收帧同属一座「大教堂」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：st-knitted-figures 是针织毛线的 3D 角色（线圈织成立体形体、时尚棚拍）；
  // pm-felt-stopmotion 是羊毛毡绒毛表面+12fps 定格抖动；wc-kente 是织锦经纬布纹图案（布本身即图案）。
  // 本条是「绣在绷紧布面上的线迹浮雕画」——缎面光泽、针脚方向性、圆绷圈画框，2.5D 浮雕而非 3D 形体。
  {
    id: 'ai-embroidery-hoop',
    name: '刺绣绷圈艺术',
    nameEn: 'Embroidery Hoop Art',
    category: 'AI原生美学',
    description:
      '木绷圈绷紧的亚麻布上，一针一线凸起的缎光绣线拼出图案——侧光扫过，每一针的方向都看得见，像一幅可以用指腹阅读的画。暖、手作、耐心，外婆桌边的午后：每个色面都由可见针脚构成，缺了针脚立即退化成印花布。',
    suitableFor:
      '植物学图谱（绣一朵花讲解剖）、神经与血管网络（线即连接）、纺织与材料史、缝合与外科医学、文化人类学与非遗——讲「耐心与手工」价值观的内容气质天然匹配',
    palette: {
      bg: '#EFE6D8',
      primary: '#3E5C8C',
      secondary: '#C94F6D',
      accent: ['#5B8C5A', '#E8B93C'],
    },
    fonts: { display: '手写体 / 思源宋体 Medium（手作温度）', body: '思源黑体 Light' },
    mood: ['手作', '耐心', '温暖', '外婆的午后'],
    forbidden: [
      '禁止「印花布化」（最高频翻车：图案变成印在布上的平面图——必须每个色面都由可见针脚构成）',
      '禁止针脚无方向（缎面绣的线阵方向必须随形体）',
      '禁止毛线线圈与羊毛毡绒毛混入（血统不同）',
      '禁止布面褶皱（绷圈的意义就是绷平）',
      '禁止塑料光泽与喷绘质感',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '手作耐心派：power1.out 一针一针的匀速累积，无机械感',
      entranceStyle: 'ent-draw-on 沿针脚方向逐线绣出 + ent-mask-reveal 绷圈内擦亮',
      transitionStyle: 'trn-wipe-mask 布面擦拭换景与 trn-match-carry 绷圈跨镜携带',
      notes:
        '线迹生长是灵魂：图表线条 dat-line-draw 逐针延展、数字 dat-number-roll；强调 emp-underline-draw 绣线下划、emp-accent-pulse 法式结粒点亮；工作台小物 cho-stagger-list 依次入场；禁瞬间整图浮现——必须看见「绣」的过程感',
    },
    mediumClaim: 'hand embroidery on stretched linen, macro textile photography with raised thread relief',
    texture: {
      heroTexture: '凸起线迹浮雕（raised thread relief）',
      secondary: ['缎面绣线定向光泽（directional thread sheen）', '亚麻布纹（linen weave texture）', '圆木绷圈画框（wooden hoop frame）'],
      grainLevel: 0,
      grainPromptWord: 'visible linen weave detail',
      edgeQuality: '针脚锯齿微呼吸边缘（非矢量滑边），缎面绣线阵方向随形体',
      agingLevel: 'none（布面绷平、线迹崭新）',
    },
    lighting: {
      model:
        'warm raking side light revealing stitch relief and thread sheen, soft window daylight, gentle fabric shadow inside the hoop rim, no harsh speculars',
      shadow: '绷圈内缘柔和布影，无硬高光',
      gradeName: 'linen-afternoon-raking',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'hand embroidery hoop art of [subject], stitched with glossy satin-stitch fills, long-and-short stitch shading and french knots, visibly raised thread relief on natural linen #EFE6D8 stretched in a round wooden hoop, rich thread colors of rose #C94F6D, leaf green #5B8C5A, indigo #3E5C8C and turmeric #E8B93C, every area built from individual directional stitches with real thread sheen, warm raking side light revealing stitch texture, macro textile photography, cozy handcrafted mood, the wooden hoop fully visible as a circular frame, high detail',
      negativePrompt:
        'no flat printed fabric look, no painted or airbrushed texture, no smooth digital gradients, no missing stitch direction, no photorealistic subject breaking the thread illusion, no plastic sheen, no knitted yarn loops, no fuzzy felt, no wrinkled fabric, no text, no watermark',
      paletteLine:
        'Palette: natural linen #EFE6D8, flax shadow #D9C7A8, rose thread #C94F6D, leaf green #5B8C5A, indigo #3E5C8C, turmeric #E8B93C',
      bannedWords: ['printed fabric', 'airbrushed', 'digital gradients', 'plastic sheen', 'yarn loops', 'fuzzy felt'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE6D8',
        '--primary': '#3E5C8C',
        '--secondary': '#C94F6D',
        '--accent': '#5B8C5A',
        '--accent-2': '#E8B93C',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：刺绣绷圈艺术（ai-embroidery-hoop）v1.0

## 一、风格宣言

- 第一眼感觉：木绷圈绷紧的亚麻布上，一针一线凸起的缎光绣线拼出图案——侧光扫过，每一针的方向都看得见，像一幅可以用指腹阅读的画。
- 来源考证：手工刺绣古已有之，但「绷圈即画框」的当代 hoop art 是 2010s Etsy/Instagram 手作复兴运动的产物（现代刺绣师把木绷圈当作独立展示画框直接挂墙）；AI 社区将其提炼为质感风格族，教程共识是 satin stitch / french knots / raised thread 三件套决定「绣感」，缺了立即退化成印花布——负面提示防 flat printed look 已成标准操作。参考：https://voor.ai/ai-embroidery-generator/ 与 https://www.media.io/ai-prompts/gemini-ai-embroidery-prompt.html 。
- 一句话 DNA：绷紧亚麻上以针脚方向塑形的线迹浮雕。
- 温度与性格：暖｜手作、耐心、外婆桌边的午后。
- 适用：以线成形的隐喻（植物图谱/神经血管网络/纺织史/外科缝合/非遗）；不适用：高速科技感与冷硬机械题材。

## 二、复刻钥匙

1. satin stitch / french knots / raised thread 三件套的线迹浮雕。
2. 针脚方向随形体的「以线塑形」逻辑——缎面绣线阵有方向性。
3. 圆木绷圈画框＋亚麻留白 30-50%。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EFE6D8 | natural linen | 本白亚麻底 |
| 主色 | #3E5C8C | indigo | 靛蓝绣线与文字 |
| 次色 | #C94F6D | rose thread | 绣线玫红 |
| 强调一 | #5B8C5A | leaf green | 叶绿绣线 |
| 强调二 | #E8B93C | turmeric | 姜黄绣线 |

- 规律：亚麻底大面积留白（布即背景）；麻纱影 #D9C7A8 做布面阴影；绣线色高饱和带缎面光泽；颜色以「股」为单位并置不调和；同屏 4-5 色绣线为宜。

## 四、光线模型

- 模型：暖侧逆扫光（raking light）揭示线迹浮雕与缎光；柔和窗光日光；绷圈内缘柔和布影；无硬高光。
- 英文描述词：warm raking side light revealing stitch relief and thread sheen, soft window daylight。
- 调色名：linen-afternoon-raking。

## 五、质感与年代伪影

- 线迹浮雕 3 档（raised thread relief）、缎光 2 档（directional thread sheen）、布纹 2 档（linen weave）、木绷圈 1 档（wooden hoop frame）。
- 边缘品质：针脚锯齿微呼吸边缘（非矢量滑边）。
- 年代伪影：无——布面绷平、线迹崭新。

## 六、画幅与构图律

- 画幅：1:1 最佳（圆绷圈即画框），4:5 竖幅可露工作台。
- 圆形绷圈居中、主体居中；亚麻留白 30-50%。
- 可露出绷圈螺丝与布边毛须；平拍或微斜俯拍。
- 周边可散落绣线与小剪刀做工作台叙事（可选）。

## 七、图形与材质语言

- 面＝缎面绣的平行线阵（方向随形体转折）；点＝法式结粒绣凸起颗粒；线＝轮廓绣搓绳感。
- 图形整体简化成「可绣」的图案化形状。
- 材质隐喻：绣线、亚麻、原木圈、顶针。

## 八、媒介宣称

- mediumClaim：hand embroidery on stretched linen, macro textile photography with raised thread relief。
- 表面处理：缎光线迹＋哑光麻布对撞，禁印花平面感。

## 九、字体图文

- 标题：手写体 / 思源宋体 Medium（手作温度）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；标题可由渲染层仿「绣出来的字」描边样式。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "hand embroidery hoop art of [subject], stitched with glossy satin-stitch fills, long-and-short stitch shading and french knots, visibly raised thread relief on natural linen #EFE6D8 stretched in a round wooden hoop, rich thread colors of rose #C94F6D, leaf green #5B8C5A, indigo #3E5C8C and turmeric #E8B93C, every area built from individual directional stitches with real thread sheen, warm raking side light revealing stitch texture, macro textile photography, cozy handcrafted mood, the wooden hoop fully visible as a circular frame, high detail"
- 负面短语："no flat printed fabric look, no painted or airbrushed texture, no smooth digital gradients, no missing stitch direction, no photorealistic subject breaking the thread illusion, no plastic sheen, no knitted yarn loops, no fuzzy felt, no wrinkled fabric, no text, no watermark"
- 色板行："Palette: natural linen #EFE6D8, flax shadow #D9C7A8, rose thread #C94F6D, leaf green #5B8C5A, indigo #3E5C8C, turmeric #E8B93C"
- 灵魂触发词（删之即降级为印花布）：embroidery hoop / satin stitch / french knots / raised thread texture / natural linen / visible stitches / thread sheen / long-and-short stitch shading（渐变技法词）。
- 冲突禁词：printed fabric / airbrushed / digital gradients / plastic sheen / yarn loops / fuzzy felt。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：手作耐心派——power1.out 一针一针匀速累积，无机械感。
- 入场：ent-draw-on 沿针脚方向逐线绣出、ent-mask-reveal 绷圈内擦亮。
- 转场：trn-wipe-mask 布面擦拭换景、trn-match-carry 绷圈跨镜携带。
- 强调：emp-underline-draw 绣线下划、emp-accent-pulse 结粒点亮；图表 dat-line-draw 逐针延展、数字 dat-number-roll；工作台小物 cho-stagger-list 依次入场。
- 禁忌：瞬间整图浮现（必须看见「绣」的过程感）、机械匀速位移、高速甩动。

## 十二、禁止项与验收清单

- 禁止印花布化；禁止针脚无方向；禁止毛线线圈与羊毛毡混入；禁止布面褶皱；禁止塑料光泽。
- [ ] 1. 每个色面由可见针脚构成，非平面印花。
- [ ] 2. 缎面绣线阵方向随形体转折。
- [ ] 3. 侧光下线迹有凸起浮雕感与缎光。
- [ ] 4. 圆木绷圈完整可见，亚麻留白 30% 以上。
- [ ] 5. 并排缩略图与已验收帧同属一只「针线篮」。
`,
    builtIn: true,
  },
  // 与库内近邻差异：pm-papercut 是平放的纸层层叠（深度=层数、灯箱背光、连刀镂空）；
  // paper-craft-collage 是剪贴纸片拼贴（平面+短投影）；wc-papel-picado 是凿刻镂空薄纸旗（逆光透亮）。
  // 本条纸条「立着用」——浮雕高度来自纸条宽度、线条是纸的侧立面、卷曲形态学是身份证，与一切「平放纸」条目血缘不同。
  {
    id: 'ai-paper-quilling',
    name: '衍纸卷纸浮雕',
    nameEn: 'Paper Quilling Relief',
    category: 'AI原生美学',
    description:
      '彩色纸条全部侧立着站在板上，卷成密圈、松圈与泪滴形，顺着图案的轮廓流动——像用纸的「侧面」画出来的浮雕。暖、精巧、耐心，指尖上的庆典感：浮雕高度来自纸条宽度，线条是纸的侧立面，真实投影即立体证据。',
    suitableFor:
      '螺线与斐波那契数学、指纹与生物纹理、微生物与细胞形态、血管与神经网络、流体与气旋、地形等高线——凡本身由曲线构成的知识对象，衍纸是它们的实体化身',
    palette: {
      bg: '#F7F4EE',
      primary: '#E0402C',
      secondary: '#2A6FBB',
      accent: ['#F0B41E', '#3EA659'],
    },
    fonts: { display: '方正兰亭圆 Medium（卷曲圆润感）', body: '思源黑体 Light' },
    mood: ['精巧', '耐心', '庆典感', '指尖工艺'],
    forbidden: [
      '禁止纸条「躺平」（最高频翻车：生成平面卷纹图案而非立起来的纸条——必须有立面投影）',
      '禁止与剪纸层叠混血（不能出现平放的纸层）',
      '禁止折纸折痕（衍纸只卷不折）',
      '禁止卷形糊化（每个卷的螺旋纹路要清晰）',
      '禁止撕边毛边（纸条切口必须利落）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '卷纸发条派：power2.out 卷曲展开的自然减速，如纸条自己回弹定型',
      entranceStyle: '纸条 ent-draw-on 沿轮廓卷曲生长 + ent-rise 从板面立起投影渐显',
      transitionStyle: 'trn-shape-morph 卷形变形衔接与 trn-wipe-mask 沿卷纹路径扫像',
      notes:
        '卷卷相连 cho-stagger-cascade 顺轮廓依次盘出；强调 emp-pulse 密卷轻胀、emp-highlight-sweep 侧光扫过立面；图表线条 dat-line-draw 用纸条侧立面生长；待机 amb-breathing 微呼吸；禁纸条躺平式平面淡入',
    },
    mediumClaim: 'paper quilling relief artwork, macro paper-art photography with real cast shadows',
    texture: {
      heroTexture: '侧立纸条立面（paper strips standing on edge）',
      secondary: ['纸条立面真实投影（cast shadows from strip walls）', '细腻纸纹（subtle paper tooth）'],
      grainLevel: 0,
      grainPromptWord: 'crisp clean paper edges',
      edgeQuality: '纸条侧立面等宽连续线条，切口利落无毛边',
      agingLevel: 'none（纸条崭新利落）',
    },
    lighting: {
      model:
        'soft angled key light casting real shadows from the standing paper walls, gentle gradient inside each coil, even fill preventing harsh contrast, macro depth of field',
      shadow: '纸条立面的真实投影浅灰（#C9C2B4），非描边',
      gradeName: 'quilling-relief-soft',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'paper quilling artwork of [subject], made entirely of colored paper strips standing on edge, tight coils, loose spirals, teardrops and scrolls glued on a clean ivory board #F7F4EE, vivid strip colors of red #E0402C, marigold #F0B41E, leaf green #3EA659 and cobalt #2A6FBB, crisp paper edges catching soft angled light, real cast shadows from the standing strips giving gentle relief, swirling linework flowing along the subject\'s contours, handcrafted precision, macro paper-art photography, high detail, clean minimal background',
      negativePrompt:
        'no flat printed paper, no flat stacked paper layers, no painted texture, no blurry soft coils, no torn edges, no origami folds, no watercolor, no photorealistic subject, no messy glue blobs, no text, no watermark',
      paletteLine:
        'Palette: ivory board #F7F4EE, quilling red #E0402C, marigold #F0B41E, leaf green #3EA659, cobalt #2A6FBB, cast-shadow gray #C9C2B4',
      bannedWords: ['flat paper', 'origami folds', 'torn edges', 'watercolor', 'glue blobs', 'blurry coils'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F4EE',
        '--primary': '#E0402C',
        '--secondary': '#2A6FBB',
        '--accent': '#F0B41E',
        '--accent-2': '#3EA659',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：衍纸卷纸浮雕（ai-paper-quilling）v1.0

## 一、风格宣言

- 第一眼感觉：彩色纸条全部侧立着站在板上，卷成密圈、松圈与泪滴形，顺着图案的轮廓流动——像用纸的「侧面」画出来的浮雕。
- 来源考证：文艺复兴时期修道院修士修女用镀金纸边卷制圣物装饰（quilling 得名于把纸条绕在羽毛管 quill 上），18 世纪成为英国淑女手艺；当代由 Yulia Brodskaya 把衍纸推成商业插画显学（Google、星巴克等品牌委托）；Midlibrary 收录 Paper quilling 为正式风格词条并标注其 Midjourney 表现（鲜亮卷纹+立体感）。参考：https://midlibrary.io/styles/paper-quilling 与 https://helloai.substack.com/p/the-mesmerizing-world-of-paper-quilling 。
- 一句话 DNA：侧立纸条的卷曲形态学——线条是纸的立面，浮雕是纸的宽度。
- 温度与性格：暖｜精巧、耐心、指尖上的庆典感。
- 适用：曲线与流动题材（螺线数学/指纹/微生物/血管网络/气旋/等高线）；不适用：硬直角机械制图与照片写实。

## 二、复刻钥匙

1. 纸条侧立＋真实投影的浮雕立面感（生死词：paper strips on edge）。
2. 密卷/松卷/泪滴/S 卷/眼形的卷曲形态学词汇。
3. 沿主体轮廓流动的卷纹排布，像木纹绕节。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F4EE | ivory board | 底板米白 |
| 主色 | #E0402C | quilling red | 卷纸红 |
| 次色 | #2A6FBB | cobalt | 钴蓝纸条 |
| 强调一 | #F0B41E | marigold | 万寿菊黄纸条 |
| 强调二 | #3EA659 | leaf green | 叶绿纸条 |

- 规律：每根纸条单色、色彩以条为单位；高饱和纯色并置如纸店色卡；底板素色（米白或深色皆可）；投影浅灰 #C9C2B4 是真实投影而非描边。

## 四、光线模型

- 模型：斜角柔主光让立着的纸墙投出真实影子；每个卷内有柔和渐变；均匀补光防止硬对比；微距景深。
- 英文描述词：soft angled key light casting real shadows from standing paper walls, gentle gradient inside each coil。
- 调色名：quilling-relief-soft。

## 五、质感与年代伪影

- 纸条立面 3 档（paper strips standing on edge）、真实投影 2 档（cast shadows from strip walls）、纸纹 1 档（subtle paper tooth）、颗粒 0 档。
- 边缘品质：纸条侧立面等宽连续线条，切口利落无毛边。
- 年代伪影：无——纸条崭新利落。

## 六、画幅与构图律

- 画幅：1:1 与 4:5 最佳，正俯拍或 15° 微倾。
- 主体图案高密度密卷、背景低密度松卷做疏密对比。
- 留出干净底板边距；特写时露出纸条的厚度截面。

## 七、图形与材质语言

- 一切「线」都是纸条的侧立面——等宽、连续、可卷可弯。
- 形状词汇：tight coil 密卷 / loose coil 松卷 / teardrop 泪滴 / scroll S 卷 / marquise 眼形。
- 图案沿主体轮廓做流线排布；材质隐喻：卡纸、白胶、镊子——手作台上的精密工程。

## 八、媒介宣称

- mediumClaim：paper quilling relief artwork, macro paper-art photography with real cast shadows。
- 表面处理：纸的哑光＋切口微亮，禁平面印刷与折痕。

## 九、字体图文

- 标题：方正兰亭圆 Medium（卷曲圆润感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；标题可由渲染层仿「纸条卷出的字」轮廓样式。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "paper quilling artwork of [subject], made entirely of colored paper strips standing on edge, tight coils, loose spirals, teardrops and scrolls glued on a clean ivory board #F7F4EE, vivid strip colors of red #E0402C, marigold #F0B41E, leaf green #3EA659 and cobalt #2A6FBB, crisp paper edges catching soft angled light, real cast shadows from the standing strips giving gentle relief, swirling linework flowing along the subject's contours, handcrafted precision, macro paper-art photography, high detail, clean minimal background"
- 负面短语："no flat printed paper, no flat stacked paper layers, no painted texture, no blurry soft coils, no torn edges, no origami folds, no watercolor, no photorealistic subject, no messy glue blobs, no text, no watermark"
- 色板行："Palette: ivory board #F7F4EE, quilling red #E0402C, marigold #F0B41E, leaf green #3EA659, cobalt #2A6FBB, cast-shadow gray #C9C2B4"
- 灵魂触发词（删之即降级为平面卷纹图案）：paper quilling / rolled paper strips / coiled paper / paper strips on edge（立面感生死词）/ intricate swirls / 3D paper art。
- 冲突禁词：flat paper / origami folds / torn edges / watercolor / glue blobs / blurry coils。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：卷纸发条派——power2.out 卷曲展开的自然减速，如纸条自己回弹定型。
- 入场：ent-draw-on 纸条沿轮廓卷曲生长、ent-rise 从板面立起投影渐显。
- 转场：trn-shape-morph 卷形变形衔接、trn-wipe-mask 沿卷纹路径扫像。
- 强调：cho-stagger-cascade 卷卷相连顺轮廓依次盘出、emp-pulse 密卷轻胀、emp-highlight-sweep 侧光扫过立面；图表 dat-line-draw 用纸条侧立面画线；待机 amb-breathing 微呼吸。
- 禁忌：纸条躺平式平面淡入、折纸式硬折、高速旋转糊化卷纹。

## 十二、禁止项与验收清单

- 禁止纸条躺平；禁止与剪纸层叠混血；禁止折纸折痕；禁止卷形糊化；禁止撕边毛边。
- [ ] 1. 纸条全部侧立，立面投影可见。
- [ ] 2. 密卷/松卷/泪滴等卷形螺旋纹路清晰。
- [ ] 3. 每根纸条单色，色彩以条为单位并置。
- [ ] 4. 无折痕无撕边，切口利落。
- [ ] 5. 并排缩略图与已验收帧同属一块「衍纸板」。
`,
    builtIn: true,
  },
]
