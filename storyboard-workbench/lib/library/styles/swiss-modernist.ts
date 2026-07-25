import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格包 · 瑞士国际主义与现代排版（5 个，id 前缀 swiss-）。
 * 聚焦「网格与排版体系」角度：数学网格、三原色构成、图标系统、
 * 粗野大字报、杂志版式——与 design-movements 的 ds-swiss-intl
 * （白底学术报告+黑白纪实摄影）互补，不重复其主题。
 *
 * 调研事实来源（2026-07-20 WebSearch）：
 * - Müller-Brockmann：8-32 格数学网格、Akzidenz-Grotesk/Helvetica、黑白+单一强调红、
 *   Tonhalle 音乐会海报的同心弧与重叠圆（printmag.com / niggli.ch / thegraphicdesignschool.com）
 * - Unigrid 1977：模块化版面+黑色刊头横带（nps.gov）
 * - De Stijl：红黄蓝三原色+黑白灰，只有水平垂直线与直角，非对称动态平衡，
 *   白是活性空间；淡黄需配黑块才能抗衡红与深蓝的视觉重量（theartstory.org / smarthistory）
 * - Otl Aicher 慕尼黑 1972：巴伐利亚天光蓝主导+浅绿/深绿/银/橙/蓝紫，严禁红金棕黑大色块
 *   （反 1936 柏林），图标人形建立在网格与 45° 斜线上（otlaicher.de / smithsonianmag.com）
 * - 粗野主义排版：超大字即画面（80-120px+）、黑白极端对比+单一荧光强调、
 *   暴露网格与粗边框、拒绝圆角渐变投影（designyourway.net / cidcreative.com）
 */
export const SWISS_MODERNIST_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'swiss-grid-poster',
    name: '瑞士网格海报',
    nameEn: 'Swiss Grid Poster',
    category: '设计',
    description:
      '苏黎世音乐厅海报气质：数学网格上生长的同心弧与重叠圆，近黑底、纸白几何、唯一信号红。几何间距即节奏，排版即画面，客观得像一份证明。',
    suitableFor: '数学与音乐、波与频率、周期与节律、比例与级数——一切能被抽象成几何节奏的硬核概念',
    palette: {
      bg: '#111111',
      primary: '#F4F1E8',
      secondary: '#6E6A63',
      accent: ['#E23B2E'],
    },
    fonts: { display: '思源黑体 Bold / Helvetica Neue', body: '思源黑体 / Noto Sans SC' },
    mood: ['数学', '节奏', '客观', '权威'],
    forbidden: [
      '不对齐网格的任何元素（一切对齐必须可验证）',
      '信号红之外的第二强调色',
      '渐变、投影与光效（平面印刷宇宙）',
      '不承载信息节奏的装饰性图形',
      '居中对称的呆板构图（必须不对称求平衡）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '尺规作图的确定：power2.out 匀减速入位，零弹性，过冲 ≤2%，落位即定格',
      entranceStyle: '沿网格轴线滑入与圆弧匀速描画（尺规语义豁免）；几何按数列间隔错峰出现',
      transitionStyle: '版面整体推移与硬切；章节间用圆形跨景对位变身',
      notes: '元素只沿网格轴线水平垂直移动，禁弧线飘移与自由角度；同心弧生长像圆规作图一笔到位；一屏动效焦点唯一',
    },
    mediumClaim: 'Swiss modernist concert poster print with geometric arcs on near-black paper',
    promptKit: {
      styleSuffix:
        'Swiss International Typographic Style concert poster, mathematical grid composition of concentric arcs and overlapping circles, unbleached paper white #F4F1E8 geometry on near-black ink ground #111111, one signal red #E23B2E accent circle, flat solid shapes with razor-sharp edges, geometry spaced in strict mathematical rhythm like musical intervals, generous asymmetric negative space, flat print lighting, subtle uncoated paper grain, no gradients, no photorealism',
      negativePrompt:
        'no gradients, no drop shadows, no glow effects, no second accent color beyond signal red, no decorative ornaments, no photorealism, no 3D render, no elements off the grid axes, no garbled letterforms, no watermark',
      paletteLine:
        'Palette: ink black #111111, unbleached paper white #F4F1E8, neutral gray #6E6A63, signal red #E23B2E',
      bannedWords: ['gradient', 'photorealistic', 'ornate', 'glow', 'hand-drawn'],
    },
    firstImpression: {
      oneLiner: '客观而有节奏，像音乐厅门口一张用数学作出来的海报',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'mathematical order, musical geometric rhythm, disciplined asymmetry',
    },
    temperature: {
      axis: 'neutral',
      register: 'gallery-neutral',
      kelvinHint: '',
      promptWords: 'near-black ink ground with warm unbleached paper geometry, one hot red pulse',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'uncoated poster stock',
      imperfection: 'faint uncoated paper grain, nothing else',
      promptWords: 'matte solid ink coverage, crisp silkscreen-like edges',
    },
    referenceAnchors: [
      { term: 'Swiss International Typographic Style poster', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成德文/拉丁标题排版文字，需配合 no garbled letterforms 约束并由渲染层叠字' },
      { term: 'mid-century Zurich concert poster', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加乐器剪影与日期票务栏，非音乐题材需声明纯几何主体' },
    ],
    lightingScript: {
      keySource: 'none: flat printed light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, hierarchy via geometric scale and spacing',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'flat field, paper-on-ink contrast maximal',
      promptLine: 'flat print lighting with no shadows, hierarchy carried by geometric scale and spacing only',
    },
    feelLexicon: [
      { feel: '数学节奏', channel: 'composition', promptPhrase: 'concentric arcs spaced in geometric progression like musical intervals', avoidWords: ['random scatter', 'organic'] },
      { feel: '权威客观', channel: 'composition', promptPhrase: 'strict modular grid alignment with a flush-left type block', avoidWords: ['playful', 'hand-drawn'] },
      { feel: '唯一重音', channel: 'color', promptPhrase: 'single signal red #E23B2E circle placed at the climax of the rhythm', avoidWords: ['rainbow', 'multicolor'] },
    ],
    negativeDiscipline: [
      { avoid: 'gradient', insteadSay: 'flat solid ink fields with hard clean boundaries', severity: 'hard' },
      { avoid: 'decorative ornament', insteadSay: 'every shape carries the structural rhythm of the grid', severity: 'hard' },
      { avoid: 'second accent color', insteadSay: 'signal red reserved for the single climax element', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：near-black 底 #111111、纸白几何、信号红唯一、网格对齐可验证。同章节海报同批生成并冻结 model/size/quality；迭代声明 keep grid discipline, palette and geometric rhythm the same, change only the subject construction。',
    design: `# 视觉规范：瑞士网格海报

## 风格定位

苏黎世音乐厅门口的一张海报。近黑的油墨底上，纸白的同心弧与重叠圆按数学级数排开——几何间距就是节奏，像把一段音乐画了出来。信号红全片只落在节奏的高潮处一次。没有装饰，没有情绪化笔触，客观本身就是说服力。本风格聚焦 Müller-Brockmann 式「数学网格+纯图形」的海报构成，不使用摄影素材。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #111111 | 近黑油墨底，禁纯黑 #000000 | 约 55% |
| 主色 | #F4F1E8 | 纸白：几何图形、标题文字 | 约 30% |
| 结构色 | #6E6A63 | 中灰：次级几何、辅助刻度 | 约 10% |
| 强调 | #E23B2E | 信号红：节奏高潮的唯一一击 | ≤10% |

- 单强调色纪律：红只出现一处，落在整组节奏的重音上。
- 全部实色平涂，层次靠明度三档（白/灰/黑）与尺寸级数表达。

## 字体

- 标题：思源黑体 Bold（拉丁回退 Helvetica Neue），字距 -0.02em，齐左
- 正文：思源黑体（回退 Noto Sans SC），左对齐齐头散尾，禁两端对齐
- 字号阶梯：76 / 44 / 26 / 17px；标题可作为几何块参与构图

## 构图与版式

- 数学网格：版面划分为 8-32 格模块网格，一切元素对齐格线，对齐必须可验证
- 不对称构图：几何组群偏置一侧，文字块沿对角呼应，重心稳
- 几何间距走级数（等差或等比），肉眼能读出「节拍」
- 字幕安全区：底部 12% 高度留空，两侧各留 5% 边距，几何与文字不侵入

## 图形与材质语言

- 词汇表：同心弧、正圆、圆环、直线刻度——全部由圆规直尺可作出
- 边缘锋利如丝网印刷，无描边（形即色块）
- 纸面颗粒极轻（不透明度约 4%），是印刷证据不是做旧
- 图表几何化：数据即弧长、即圆径、即间距，不用现代 UI 图表控件

## 图像生成提示词修饰段

Swiss International Typographic Style concert poster, mathematical grid composition of concentric arcs and overlapping circles, unbleached paper white #F4F1E8 geometry on near-black ink ground #111111, one signal red #E23B2E accent circle, flat solid shapes with razor-sharp edges, geometry spaced in strict mathematical rhythm like musical intervals, generous asymmetric negative space, flat print lighting, subtle uncoated paper grain, no gradients, no photorealism

## 禁止项

- 禁止任何元素脱离网格轴线
- 禁止信号红之外的第二种彩色
- 禁止渐变、投影、辉光与立体效果
- 禁止无信息含义的装饰图形
- 禁止居中对称的静态构图（必须不对称求平衡）
`,
    builtIn: true,
  },
  {
    id: 'swiss-destijl-primary',
    name: '风格派三原色',
    nameEn: 'De Stijl Primary',
    category: '设计',
    description:
      '蒙德里安的新造型主义：黑色正交格线划分暖白画布，红黄蓝色块不对称配重，白是活性空间不是空白。只有水平与垂直的动态平衡。',
    suitableFor: '结构与比例、成分配比、系统组成拆分、预算与权重分配、对比论证的抽象图解',
    palette: {
      bg: '#F6F3EA',
      primary: '#181713',
      secondary: '#2A4A9B',
      accent: ['#D8261C', '#F0C310'],
    },
    fonts: { display: '思源黑体 Heavy / Futura', body: '思源黑体 / Noto Sans SC' },
    mood: ['纯粹', '平衡', '构成', '笃定'],
    forbidden: [
      '曲线与斜线（这个宇宙只有水平和垂直）',
      '红黄蓝+黑白灰之外的第四种彩色',
      '渐变、投影与立体效果',
      '居中对称构图（必须不对称的动态平衡）',
      '色块脱离黑色格线独立漂浮',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '格线的笃定：power3.out 匀减速滑入，零弹性，过冲为 0，落格即定',
      entranceStyle: '黑色格线先行匀速描画（结构语义豁免），色块随后沿水平/垂直轴滑入填格',
      transitionStyle: '版面推移与色块填格转场；禁旋转、禁缩放穿越、禁叠化',
      notes: '一切移动严格沿水平/垂直轴，禁弧线、禁斜向、禁旋转；元素沿网格轴线移动，禁弧线飘移；一次只动一个色块',
    },
    mediumClaim: 'flat neoplastic composition with black orthogonal grid lines and primary color planes on off-white canvas',
    promptKit: {
      styleSuffix:
        'De Stijl neoplasticism style, flat composition of black orthogonal grid lines dividing a warm off-white canvas #F6F3EA, rectangular planes filled with primary red #D8261C ultramarine blue #2A4A9B and yellow #F0C310, asymmetric balance with unequal divisions, white as active space, thick straight black bars #181713 with razor-sharp right angles, flat solid paint, no curves, no diagonals, no gradients, no texture noise',
      negativePrompt:
        'no curves, no diagonal lines, no gradients, no drop shadows, no fourth accent color beyond red yellow blue, no photorealism, no 3D depth, no centered symmetry, no decorative patterns, no text, no watermark',
      paletteLine:
        'Palette: off-white canvas #F6F3EA, grid black #181713, ultramarine blue #2A4A9B, primary red #D8261C, primary yellow #F0C310',
      bannedWords: ['curve', 'diagonal', 'gradient', 'photorealistic', 'ornate'],
    },
    firstImpression: {
      oneLiner: '纯粹而笃定，像美术馆白墙上一格格分好的世界',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'pure orthogonal order, dynamic equilibrium, primary color discipline',
    },
    temperature: {
      axis: 'neutral',
      register: 'museum-wall-neutral',
      kelvinHint: '',
      promptWords: 'warm gallery-white canvas with saturated primary planes',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'flat oil paint on primed canvas',
      imperfection: 'none: clean hard-edge paint fields',
      promptWords: 'flat matte paint coverage, hard clean plane boundaries',
    },
    referenceAnchors: [
      { term: 'De Stijl neoplasticism', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会向蒙德里安经典构图收敛（大红块居上、小蓝块居角），需先声明主题布局再加风格' },
      { term: 'Dutch modernist abstract composition', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加画框与展签元素，全幅图解时声明 full-bleed composition' },
    ],
    lightingScript: {
      keySource: 'none: flat gallery light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, weight expressed by color area and grid density',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'flat field, black grid carries maximal contrast',
      promptLine: 'flat even lighting with no shadows, visual weight carried by plane size and color only',
    },
    feelLexicon: [
      { feel: '配比权重', channel: 'color', promptPhrase: 'one large red plane balanced by smaller yellow and blue planes across the grid', avoidWords: ['equal halves', 'symmetry'] },
      { feel: '结构骨架', channel: 'composition', promptPhrase: 'thick black orthogonal bars dividing the canvas into unequal rectangles', avoidWords: ['floating shapes', 'borderless'] },
      { feel: '活性留白', channel: 'composition', promptPhrase: 'white planes kept dominant and active, color under one third of the frame', avoidWords: ['full-bleed color', 'busy'] },
    ],
    negativeDiscipline: [
      { avoid: 'curves and diagonals', insteadSay: 'strictly horizontal and vertical black bars with right angles', severity: 'hard' },
      { avoid: 'fourth accent color', insteadSay: 'red yellow blue planes with black white and gray only', severity: 'hard' },
      { avoid: 'centered symmetry', insteadSay: 'asymmetric unequal divisions resolved into dynamic equilibrium', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：暖白画布 #F6F3EA、黑色正交格线、红黄蓝三原色块、白面积 ≥50%。同章节同批生成并冻结参数；迭代声明 keep grid weight and primary palette, change only the plane arrangement。',
    design: `# 视觉规范：风格派三原色

## 风格定位

1920 年代乌得勒支的画室。黑色的正交格线把暖白画布划成大小不等的矩形，红、黄、蓝三块原色在其中配重——不对称，却稳。白不是背景而是活性空间，色块的每一次移动都改变全局平衡。用这套语法讲「组成与配比」类知识：面积即权重，格线即结构，观众一眼读出系统的份量分布。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F6F3EA | 暖白画布：活性空间 | ≥50% |
| 主色 | #181713 | 格线黑：正交骨架、文字 | 约 15% |
| 结构色 | #2A4A9B | 群青蓝：三原色之一，冷面配重 | 合计 ≤35% |
| 强调-红 | #D8261C | 原色红：视觉权重最大的色块 | 同上 |
| 强调-黄 | #F0C310 | 原色黄：轻量色，常配黑块抗衡红蓝 | 同上 |

- 视觉重量纪律：红最重、蓝次之、黄最轻——淡黄需与黑块相邻才能抗衡红与深蓝（蒙德里安配重法）。
- 三原色互不相邻优先，由白与黑隔开。

## 字体

- 标题：思源黑体 Heavy（拉丁回退 Futura 几何无衬线），可嵌入色块内反白
- 正文：思源黑体（回退 Noto Sans SC），齐左
- 字号阶梯：72 / 42 / 26 / 17px；数字可独占一格色块成为主视觉

## 构图与版式

- 格线先行：先画黑色正交骨架（线宽 8-14px 分两级），再往格子里填色
- 不对称平衡：最大色块偏置一角，对角以小色块与黑线密度呼应
- 分割比例避开 1/2 等分，取 1:1.618 或 1:2 系的不等分
- 字幕安全区：底部 12% 高度留空，两侧各留 5% 边距，格线在安全区上缘收束

## 图形与材质语言

- 词汇表：水平线、垂直线、矩形色块——没有第四种形状
- 一切图解翻译成「格子与配重」：占比是面积、关系是相邻、层级是格线粗细
- 平涂哑光油彩质感，边缘硬朗干净，无纸纹无做旧
- 格线必须贯穿或明确终结于另一条线，禁悬空断头

## 图像生成提示词修饰段

De Stijl neoplasticism style, flat composition of black orthogonal grid lines dividing a warm off-white canvas #F6F3EA, rectangular planes filled with primary red #D8261C ultramarine blue #2A4A9B and yellow #F0C310, asymmetric balance with unequal divisions, white as active space, thick straight black bars #181713 with razor-sharp right angles, flat solid paint, no curves, no diagonals, no gradients, no texture noise

## 禁止项

- 禁止曲线、斜线与任何非直角图形
- 禁止红黄蓝+黑白灰之外的第四种彩色
- 禁止渐变、投影、立体与光效
- 禁止居中对称构图
- 禁止色块脱离黑色格线独立漂浮
`,
    builtIn: true,
  },
  {
    id: 'swiss-aicher-pictogram',
    name: '奥运图标系统',
    nameEn: 'Aicher Pictogram System',
    category: '设计',
    description:
      '1972 慕尼黑奥运视觉语言：网格与 45° 斜线构成的几何人形图标，巴伐利亚天光蓝主导，浅绿与橙辅助。无红无黑块的和平明快配色。',
    suitableFor: '动作与行为指南、体育健康、公共规则、步骤演示、人机工程与安全须知',
    palette: {
      bg: '#EFF4F6',
      primary: '#3E92C6',
      secondary: '#9FB4C0',
      accent: ['#8FBE4C', '#F0862B'],
    },
    fonts: { display: '思源黑体 Medium / Univers', body: '思源黑体 / Noto Sans SC' },
    mood: ['明快', '和平', '系统', '友好'],
    forbidden: [
      '大面积红、金、黑（慕尼黑配色的历史纪律）',
      '人形脱离网格与 45° 角度的自由曲线',
      '五官与表情细节（图标无脸）',
      '渐变、投影与立体效果',
      '写实人体比例（肢体是几何杆件）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '体操的干脆：power2.out 短促入位，人形分段摆位像定格分解动作，零弹性',
      entranceStyle: '图标沿网格轴滑入；四肢按 45° 档位分段摆位，错峰 80ms 逐件到位',
      transitionStyle: '版面整体推移与图形对位（人形跨景切换动作姿态）',
      notes: '肢体角度只取 0°/45°/90° 档位，动作变化走分解定格而非连续曲线；元素沿网格轴线移动，禁弧线飘移',
    },
    mediumClaim: 'flat geometric pictogram system print in Munich 1972 Olympic color language',
    promptKit: {
      styleSuffix:
        'Munich 1972 Olympic design language, flat geometric pictogram figures built from straight limbs and round heads on a strict grid with only vertical horizontal and 45-degree angles, Bavarian sky blue #3E92C6 dominant on silver-white ground #EFF4F6, light green #8FBE4C and warm orange #F0862B supporting accents, cheerful democratic modernism, faceless simplified human forms, flat solid color, no red, no black areas, no gradients, no photorealism',
      negativePrompt:
        'no red or gold color areas, no large black blocks, no facial features on figures, no free organic curves off the 45-degree grid, no gradients, no drop shadows, no photorealism, no realistic human anatomy, no text, no watermark',
      paletteLine:
        'Palette: silver white #EFF4F6, Bavarian light blue #3E92C6, silver gray #9FB4C0, light green #8FBE4C, Olympic orange #F0862B',
      bannedWords: ['red', 'photorealistic', 'gradient', 'realistic anatomy', 'ornate'],
    },
    firstImpression: {
      oneLiner: '明快而友好，像慕尼黑夏天贴满场馆的天蓝导视',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'cheerful systematic clarity, light democratic palette, geometric figure vocabulary',
    },
    temperature: {
      axis: 'cool',
      register: 'alpine-morning-cool',
      kelvinHint: '',
      promptWords: 'Bavarian sky blue with silver-white air, light green meadow accents',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'silkscreened signage panel',
      imperfection: 'none: clean flat signage print',
      promptWords: 'flat matte signage color, crisp screen-printed edges',
    },
    referenceAnchors: [
      { term: '1972 Munich Olympics pictogram system', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成体育项目图标阵列与赛事元素，非体育题材需声明主体动作与场景' },
      { term: 'ISOTYPE statistical pictogram chart', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能把数量关系画成人形重复阵列，可用于统计场景，其余时候声明单一主体' },
    ],
    lightingScript: {
      keySource: 'none: flat signage light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, figure-ground contrast carries legibility',
      rim: 'none',
      atmosphere: 'clean bright air',
      contrastRatio: 'flat field, blue-on-white medium contrast',
      promptLine: 'flat even signage lighting, no shadows, legibility carried by figure-ground color contrast',
    },
    feelLexicon: [
      { feel: '动作分解', channel: 'composition', promptPhrase: 'geometric figure poses stepped in 45-degree limb increments like a movement sequence', avoidWords: ['fluid organic motion'] },
      { feel: '公共友好', channel: 'color', promptPhrase: 'Bavarian light blue #3E92C6 figures on silver-white ground with airy spacing', avoidWords: ['aggressive red', 'dark'] },
      { feel: '步骤指引', channel: 'composition', promptPhrase: 'numbered pictogram panels arranged in a strict grid row', avoidWords: ['scattered', 'freeform'] },
    ],
    negativeDiscipline: [
      { avoid: 'red color areas', insteadSay: 'light blue green and orange from the Munich landscape palette', severity: 'hard' },
      { avoid: 'facial features', insteadSay: 'faceless round-head figures readable by posture alone', severity: 'hard' },
      { avoid: 'organic curves', insteadSay: 'limbs locked to vertical horizontal and 45-degree angles', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：银白底 #EFF4F6、天光蓝人形、肢体 0/45/90° 档位、无红无黑块。同系列图标同批生成；迭代声明 keep figure grammar and Munich palette, change only the pose and props。',
    design: `# 视觉规范：奥运图标系统

## 风格定位

1972 年慕尼黑的夏天。Otl Aicher 把巴伐利亚湖山的颜色装进系统：天光蓝是主角，浅绿、橙与银是配角——刻意没有红、金与黑色大块（与 1936 柏林划清界限的和平配色）。人形图标建立在严格网格上，四肢只取水平、垂直与 45° 三个档位，没有脸，姿态本身就是语言。适合把「动作、规则、步骤」画成一眼能懂的公共导视。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #EFF4F6 | 银白底：干净的高山空气 | 约 55% |
| 主色 | #3E92C6 | 巴伐利亚天光蓝：人形、主图形、标题 | 约 25% |
| 结构色 | #9FB4C0 | 银灰：网格线、次级图形、注释 | 约 10% |
| 强调-绿 | #8FBE4C | 浅草绿：自然、正确、通过 | 合计 ≤10% |
| 强调-橙 | #F0862B | 奥运橙：警示、焦点、当前步骤 | 同上 |

- 配色历史纪律：红/金/棕/黑大色块禁用；黑只作细线与小字。
- 蓝是身份色永远最大；绿橙是功能注释，一屏一职。

## 字体

- 标题：思源黑体 Medium（拉丁回退 Univers，慕尼黑奥运官方字体气质）
- 正文：思源黑体（回退 Noto Sans SC），齐左
- 字号阶梯：64 / 38 / 24 / 16px；编号用圆形底盘反白数字

## 构图与版式

- 图标板式：人形置于方形底板内，底板按网格成行成列排布
- 分解动作构图：同一人形的连续姿态横排，像体育教材的定格分解
- 一屏人形 ≤4 个；底板间距统一为底板边长的 1/4
- 字幕安全区：底部 12% 高度留空，两侧各留 5% 边距，底板不侵入

## 图形与材质语言

- 人形语法：圆头+等宽杆件四肢+梯形躯干，关节转角处圆角过渡
- 角度档位：0°/45°/90°，没有第四种角度
- 道具（球、器械、工具）同样几何化：圆、矩形、45° 斜杆
- 纯平印刷质感：零渐变零投影，丝网印刷般的实色边缘

## 图像生成提示词修饰段

Munich 1972 Olympic design language, flat geometric pictogram figures built from straight limbs and round heads on a strict grid with only vertical horizontal and 45-degree angles, Bavarian sky blue #3E92C6 dominant on silver-white ground #EFF4F6, light green #8FBE4C and warm orange #F0862B supporting accents, cheerful democratic modernism, faceless simplified human forms, flat solid color, no red, no black areas, no gradients, no photorealism

## 禁止项

- 禁止红、金、棕与黑色大面积色块
- 禁止人形出现五官与表情细节
- 禁止脱离 0/45/90° 档位的自由曲线肢体
- 禁止渐变、投影与立体效果
- 禁止写实人体比例与照片元素
`,
    builtIn: true,
  },
  {
    id: 'swiss-brutalist-type',
    name: '粗野大字报',
    nameEn: 'Brutalist Type Poster',
    category: '设计',
    description:
      '字号即画面的粗野主义：超大黑体字块撑破版心，黑白极端对比配一记酸性荧光绿，网格与裁切线故意暴露。粗鲁，但每一处粗鲁都是故意的。',
    suitableFor: '观点输出、争议话题、反直觉结论、警示型科普、青年向高声量内容',
    palette: {
      bg: '#F0EEE6',
      primary: '#0D0D0D',
      secondary: '#6F6C64',
      accent: ['#C8FF00'],
    },
    fonts: { display: '思源黑体 Heavy / Arial Black', body: '思源黑体 / IBM Plex Mono' },
    mood: ['粗粝', '直接', '声量', '反叛'],
    forbidden: [
      '圆角与柔和曲线（结构必须生硬）',
      '渐变、柔和投影与玻璃质感',
      '精致装饰细节（反装饰是立场）',
      '主字块小于版面一半的胆怯构图',
      '酸性绿之外的第二种荧光色',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '拍板的暴力：expo.out 砸入急停，硬切为主，零弹性零回弹',
      entranceStyle: '字块整块砸入或逐行猛推入位，落位保留 1° 歪斜的粗糙感',
      transitionStyle: '硬切与曝光闪切（黑白反转一帧）；禁一切柔和叠化',
      notes: '闪切每片段 ≤2 次（重手法配额）；元素沿网格轴线猛推，禁弧线飘移；砸落即定格无回弹',
    },
    mediumClaim: 'raw brutalist typographic poster with monumental black letterform masses on unbleached paper',
    promptKit: {
      styleSuffix:
        'brutalist typographic poster, monumental abstract sans-serif letterform masses filling most of the frame as image, crushing ink black #0D0D0D on raw unbleached paper #F0EEE6, one acid chartreuse #C8FF00 warning accent block, exposed grid lines and crop marks, extreme scale contrast between huge and tiny elements, tight tracking, raw photocopy grain, flat high-contrast print, deliberately crude and confrontational, no gradients, no rounded corners, no decoration',
      negativePrompt:
        'no gradients, no rounded corners, no soft drop shadows, no glassmorphism, no delicate ornaments, no pastel palette, no photorealism, no second fluorescent color beyond acid chartreuse, no readable coherent paragraphs, no watermark',
      paletteLine:
        'Palette: unbleached paper #F0EEE6, crushing black #0D0D0D, concrete gray #6F6C64, acid chartreuse #C8FF00',
      bannedWords: ['elegant', 'gradient', 'rounded', 'photorealistic', 'delicate'],
    },
    firstImpression: {
      oneLiner: '粗粝而响亮，像贴在混凝土墙上还带着胶味的大字报',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: '',
      edgeFeel: 'sharp',
      promptWords: 'confrontational scale, raw exposed structure, deliberate crudeness',
    },
    temperature: {
      axis: 'neutral',
      register: 'concrete-cold-press',
      kelvinHint: '',
      promptWords: 'raw paper neutrality shocked by one acid chartreuse block',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'rough photocopy paper',
      imperfection: 'photocopy grain, slight ink bleed at letter edges',
      promptWords: 'raw matte photocopy texture, heavy solid ink coverage',
    },
    referenceAnchors: [
      { term: 'brutalist graphic design poster', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成大段真实文字，需配合 no readable coherent paragraphs 约束并由渲染层叠字' },
      { term: 'brutalist concrete architecture', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能拉入混凝土建筑照片，纯排版画面需声明 typography only' },
    ],
    lightingScript: {
      keySource: 'none: flat harsh print light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no soft shadows, only hard solid offset blocks if any',
      rim: 'none',
      atmosphere: 'dry',
      contrastRatio: 'maximal ink-on-paper contrast',
      promptLine: 'flat harsh print lighting, maximal black-on-paper contrast, no soft shading anywhere',
    },
    feelLexicon: [
      { feel: '观点砸脸', channel: 'composition', promptPhrase: 'one monumental letterform mass occupying over half the frame', avoidWords: ['timid', 'small centered text'] },
      { feel: '警示尖叫', channel: 'color', promptPhrase: 'acid chartreuse #C8FF00 block slammed against crushing black', avoidWords: ['pastel', 'harmonious'] },
      { feel: '结构裸露', channel: 'composition', promptPhrase: 'exposed grid lines crop marks and raw margins left visible', avoidWords: ['polished', 'seamless'] },
    ],
    negativeDiscipline: [
      { avoid: 'rounded corners', insteadSay: 'hard rectangular blocks with brutal right angles', severity: 'hard' },
      { avoid: 'gradient', insteadSay: 'flat crushing ink fields at maximum contrast', severity: 'hard' },
      { avoid: 'delicate ornament', insteadSay: 'structure itself exposed as the only decoration', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：糙纸底 #F0EEE6、碾压式黑字块、酸性绿唯一、暴露网格。同话题系列同批生成；迭代声明 keep scale violence, palette and exposed structure, change only the headline mass。',
    design: `# 视觉规范：粗野大字报

## 风格定位

字就是画面。超大的黑体字块像混凝土预制件一样砸满版心，黑与糙纸白的对比开到最大，唯一的彩色是一块酸性荧光绿——像安全警示贴纸。网格线、裁切标记、边距故意裸露：结构不遮丑，粗糙是立场。它看起来「丑」，但每一处丑都经过计算，为的是让观点拥有不容忽视的声量。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F0EEE6 | 糙纸白：未漂白的复印纸 | 约 40% |
| 主色 | #0D0D0D | 碾压黑：巨型字块、粗边框 | 约 45% |
| 结构色 | #6F6C64 | 混凝土灰：次级信息、暴露的网格线 | 约 10% |
| 强调 | #C8FF00 | 酸性绿：警示块、划重点 | ≤8% |

- 黑白占比可倒置（黑底纸白字），对比纪律不变。
- 酸性绿一屏至多一处，是「尖叫」不是装饰。

## 字体

- 标题：思源黑体 Heavy（拉丁回退 Arial Black），全大写、字距 -0.03em、行距 0.9
- 正文与标注：思源黑体；数据与编号用 IBM Plex Mono 等宽
- 字号阶梯：120+ / 48 / 24 / 12px——极端级差是本风格的层级语言

## 构图与版式

- 字块即构图：主字块占版面 ≥50%，允许出血裁切与撑破边界
- 极端对比并置：巨字旁边放极小的等宽注释，中间没有过渡字号
- 网格暴露：2-4px 粗边框、可见栏线、角落裁切标记
- 字幕安全区：底部 12% 高度留空，两侧各留 5% 边距，字块出血不进入该区

## 图形与材质语言

- 图形词汇：矩形块、粗直线、箭头、警示斜纹——全部直角硬边
- 复印机颗粒常驻（不透明度 6-8%），字缘允许极轻油墨渗边
- 禁一切圆角、柔影、渐变；强调用色块衬底或黑块反白
- 图片若出现必须高对比粗网点化，像复印过三代

## 图像生成提示词修饰段

brutalist typographic poster, monumental abstract sans-serif letterform masses filling most of the frame as image, crushing ink black #0D0D0D on raw unbleached paper #F0EEE6, one acid chartreuse #C8FF00 warning accent block, exposed grid lines and crop marks, extreme scale contrast between huge and tiny elements, tight tracking, raw photocopy grain, flat high-contrast print, deliberately crude and confrontational, no gradients, no rounded corners, no decoration

## 禁止项

- 禁止圆角、柔和曲线与优雅衬线
- 禁止渐变、柔影、玻璃与光效
- 禁止精致装饰与和谐配色
- 禁止主字块小于半版的胆怯排版
- 禁止酸性绿之外的第二种荧光色
`,
    builtIn: true,
  },
  {
    id: 'swiss-editorial-mag',
    name: '现代杂志版式',
    nameEn: 'Modern Editorial Spread',
    category: '设计',
    description:
      '高级刊物的跨页气质：巨大衬线标题压住版心，细正文栏悬挂在基线网格上，发丝分割线、大留白、一枚锈红点缀。安静的高级感。',
    suitableFor: '深度综述、人物与历史叙事、生活方式科学、行业观察、慢节奏长内容',
    palette: {
      bg: '#FBFAF6',
      primary: '#201E1B',
      secondary: '#B9B3A8',
      accent: ['#A93E26'],
    },
    fonts: { display: '思源宋体 Heavy / Playfair Display', body: '思源黑体 Light / Inter' },
    mood: ['优雅', '安静', '编辑部', '高级'],
    forbidden: [
      '满版无留白的密排（留白 ≥40%）',
      '高饱和多色与荧光色',
      '特效字、描边字与阴影字',
      '不对齐基线网格的文本元素',
      '装饰图形喧宾夺主（图形永远服务文本）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '翻刊的从容：power2.inOut 平缓移动，文本块淡入上移，零弹性',
      entranceStyle: '标题先落定，正文栏随后淡入并上移 8px，图片以直边遮罩缓揭',
      transitionStyle: '整页水平推移像翻页；叠化极缓（0.8s 起）',
      notes: '动作幅度小而慢（premium 克制）；元素沿栏网格轴线移动，禁弧线飘移；一屏动效 ≤2 处',
    },
    mediumClaim: 'refined modern magazine spread layout printed on warm uncoated stock',
    promptKit: {
      styleSuffix:
        'modern editorial magazine spread, oversized elegant serif headline as the dominant mass, slim body text columns hanging on a strict baseline grid, warm uncoated paper #FBFAF6 with soft black ink #201E1B, thin hairline rules and generous white margins, one rust red #A93E26 accent detail, restrained luxury print aesthetic, large quiet negative space, flat even lighting, subtle paper texture, no clutter, no gradients, no glossy effects',
      negativePrompt:
        'no cluttered layout, no saturated rainbow colors, no outlined or bevelled display type, no drop shadows, no gradients, no glossy surfaces, no photorealistic 3D, no elements off the baseline grid, no garbled text, no watermark',
      paletteLine:
        'Palette: warm uncoated white #FBFAF6, soft ink black #201E1B, stone gray #B9B3A8, rust red #A93E26',
      bannedWords: ['cluttered', 'neon', 'glossy', 'gradient', 'photorealistic'],
    },
    firstImpression: {
      oneLiner: '安静而昂贵，像周末早晨摊开的一本设计刊物',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'refined editorial calm, generous margins, typographic hierarchy',
    },
    temperature: {
      axis: 'warm',
      register: 'reading-room-warm',
      kelvinHint: '',
      promptWords: 'warm uncoated paper tone with soft ink and one rust ember',
    },
    surface: {
      finish: 'eggshell',
      tactileWord: 'uncoated art paper',
      imperfection: 'faint paper tooth, nothing else',
      promptWords: 'soft eggshell paper sheen, fine uncoated stock texture',
    },
    referenceAnchors: [
      { term: 'contemporary editorial magazine spread', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成成段假正文与页码，需配合 no garbled text 约束并由渲染层排字' },
      { term: 'Unigrid modular publication system', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加黑色刊头横带与折页栏结构，可保留为章节标识语言' },
    ],
    lightingScript: {
      keySource: 'soft even reading light',
      direction: 'front-on',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, hierarchy via type scale and hairline rules',
      rim: 'none',
      atmosphere: 'clean quiet air',
      contrastRatio: 'medium ink-on-paper 6:1',
      promptLine: 'soft flat reading-room light, no shadows, hierarchy carried by type scale and hairline rules',
    },
    feelLexicon: [
      { feel: '高级安静', channel: 'composition', promptPhrase: 'one oversized serif headline balanced by vast warm margins', avoidWords: ['busy', 'dense'] },
      { feel: '编辑秩序', channel: 'composition', promptPhrase: 'slim text columns and hairline rules hanging on a baseline grid', avoidWords: ['scattered', 'freeform'] },
      { feel: '点睛细节', channel: 'color', promptPhrase: 'one rust red #A93E26 drop cap or index number as the only color', avoidWords: ['rainbow', 'neon'] },
    ],
    negativeDiscipline: [
      { avoid: 'cluttered layout', insteadSay: 'generous white margins with few disciplined elements', severity: 'hard' },
      { avoid: 'glossy effects', insteadSay: 'matte uncoated paper feel with soft ink', severity: 'hard' },
      { avoid: 'display type effects', insteadSay: 'plain elegant serif letterforms carried by scale alone', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：暖白纸底 #FBFAF6、大衬线标题、基线网格、锈红唯一。同专题系列同批生成；迭代声明 keep margins, baseline grid and palette, change only the headline and imagery slot。',
    design: `# 视觉规范：现代杂志版式

## 风格定位

一本高级刊物摊开的跨页。巨大的衬线标题占住版心上方，细瘦的正文栏悬挂在看不见的基线网格上，发丝线安静地分隔章节，锈红色只出现在一个首字母或一枚编号上。留白不是没设计，留白就是设计。用杂志的编辑秩序讲长内容：读者慢下来，信息才进得去。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FBFAF6 | 暖白胶版纸底 | 约 60% |
| 主色 | #201E1B | 软墨黑：标题、正文 | 约 25% |
| 结构色 | #B9B3A8 | 石灰色：发丝线、图注、页眉 | 约 10% |
| 强调 | #A93E26 | 锈红：首字母、编号、下划线 | ≤5% |

- 锈红一屏一处：给首字下沉、章节编号或关键数字，不给大色块。
- 图片色调统一向暖灰偏移，饱和度压低融入纸面。

## 字体

- 标题：思源宋体 Heavy（拉丁回退 Playfair Display 高对比衬线），字距 -0.01em
- 正文：思源黑体 Light（回退 Inter），行距 1.7 起，栏宽 22-28 字
- 字号阶梯：88 / 40 / 22 / 15px；图注 13px 用结构色

## 构图与版式

- 跨页骨架：6 或 12 栏网格，标题跨 4-6 栏，正文 2-3 栏悬挂
- 基线网格 8px：一切文本落在基线上，图片高度取基线整数倍
- 留白 ≥40%；页眉页脚用发丝线与小号刊名元素点缀
- 字幕安全区：底部 12% 高度留空，两侧各留 5% 边距，版式元素不侵入

## 图形与材质语言

- 图形只有三件：发丝分割线（0.5-1px）、细边框图片框、锈红小色块
- 数据图表编辑化：细线图+衬线数字标注，像刊物信息图
- 纸面质感极轻（不透明度 3%），无做旧无污渍
- 摄影图片直边裁切，禁圆角禁描边禁投影

## 图像生成提示词修饰段

modern editorial magazine spread, oversized elegant serif headline as the dominant mass, slim body text columns hanging on a strict baseline grid, warm uncoated paper #FBFAF6 with soft black ink #201E1B, thin hairline rules and generous white margins, one rust red #A93E26 accent detail, restrained luxury print aesthetic, large quiet negative space, flat even lighting, subtle paper texture, no clutter, no gradients, no glossy effects

## 禁止项

- 禁止满版密排（留白低于四成即违规）
- 禁止高饱和多色与荧光色
- 禁止特效字、描边字、阴影字
- 禁止文本脱离基线网格
- 禁止装饰图形抢过文本层级
`,
    builtIn: true,
  },
]
