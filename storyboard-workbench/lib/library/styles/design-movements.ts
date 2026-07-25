import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 B · 设计流派与插画传统（22 个，id 前缀 ds-）。
 * 内容来源：docs/research/2026-07-20-风格搜集B-设计史媒介40式.md 条目 01-22。
 * 写法遵循 docs/research/2026-07-20-风格复刻方法论.md 的 DESIGN.md V2 十二章模板：
 * promptKit.styleSuffix 为逐字锁定区（60-90 词），palette 五色映射到 bg/primary/secondary/accent，
 * rendering.grainOverlayOpacity ≈ texture.grainLevel × 0.06，motionDefaults 与 design 第十一章
 * 引用 lib/library/motion-seeds.ts 中真实存在的运动预设 id。
 */
export const DESIGN_MOVEMENT_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'ds-bauhaus',
    name: '包豪斯构成',
    nameEn: 'Bauhaus Constructive',
    category: '设计流派',
    description: '1920 年代德国现代主义印刷：圆、三角、方块三件套把知识「装配」成结构，三原色小面积撞大留白。讲抽象概念不需要具象画面。',
    suitableFor: '数学、几何、物理定律、系统论、工程原理',
    palette: {
      bg: '#F2EBDD',
      primary: '#1D1D1B',
      secondary: '#2B4B9B',
      accent: ['#E63329', '#F2B705'],
    },
    fonts: { display: '思源黑体 Bold / Futura', body: '思源黑体 / Noto Sans SC' },
    mood: ['构成', '理性', '装配感', '宣言'],
    forbidden: [
      '三原色+黑白灰之外出现第四种彩色（出现即不像）',
      '渐变与投影（平涂零渐变的世界）',
      '无法还原为圆/三角/矩形的复杂图形',
      '呆板对称构图（必须不对称但重心稳）',
      '写实照片与写实材质',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '节拍器式均匀减速：power2.out 家族，零弹性，过冲 ≤2%，装好即定格',
      entranceStyle: 'ent-slide-fade 沿网格滑轨入位 + ent-draw-on 圆规式弧线描画（机械语义豁免）',
      transitionStyle: 'trn-push 版面推移为主食；章节用 trn-match-carry 让圆形跨景变身',
      notes: '元素逐件装配用 cho-stagger-list 错峰 80-120ms；旋转角度只取 45° 的倍数；禁粒子与果冻形变',
    },
    mediumClaim: '1920s German modernist letterpress poster on warm off-white paper',
    texture: {
      heroTexture: 'uncoated paper grain（纸面颗粒 8%）',
      secondary: ['油墨边缘 0.5px 微渗'],
      grainLevel: 1,
      grainPromptWord: 'subtle uncoated paper grain',
      edgeQuality: 'razor-sharp geometric edges',
      agingLevel: 'lightly aged',
    },
    lighting: {
      model: '完全平面无投影（flat print light），这个宇宙没有光源',
      shadow: '零 cast shadow；前后关系用形状明度差与遮挡表达',
      gradeName: 'primary-ink flat',
    },
    eraArtifacts: ['纸面颗粒 8%', '油墨边缘 0.5px 微渗', '1mm 套印偏差（仅大色块边缘）'],
    promptKit: {
      styleSuffix:
        'Bauhaus poster style, 1920s German modernist letterpress print, geometric composition of circles triangles and rectangular bars assembled like a diagram, primary poster red printers blue and mustard yellow with ink black on warm off-white paper, flat solid shapes with zero gradients, constructivist asymmetric grid balanced on invisible axes, 45-degree diagonal accents, subtle uncoated paper grain, slight 1mm ink misregistration on large blocks, razor-sharp edges, generous negative space, diagram-like clarity',
      negativePrompt:
        'no gradients, no drop shadows, no photorealism, no 3D render, no fourth accent color, no pastel tones, no rounded organic blobs, no decorative flourishes, no lens blur, no text, no watermark',
      paletteLine:
        'limited palette of warm off-white (#F2EBDD), ink black (#1D1D1B), poster red (#E63329), printers blue (#2B4B9B), mustard yellow (#F2B705)',
      bannedWords: ['gradient', 'photorealistic', '3D render', 'pastel'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2EBDD',
        '--primary': '#1D1D1B',
        '--secondary': '#2B4B9B',
        '--accent': '#E63329',
        '--accent-2': '#F2B705',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '理性而有装配感，像一页把知识拧成结构的德国印刷宣言',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'diagram-like clarity, constructivist asymmetric balance, razor-sharp geometric edges',
    },
    temperature: {
      axis: 'neutral',
      register: 'paper-warm-neutral',
      kelvinHint: '',
      promptWords: 'warm off-white paper ground with saturated primary inks',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'uncoated letterpress paper',
      imperfection: 'subtle paper grain 8%, 0.5px ink bleed, 1mm misregistration on large blocks only',
      promptWords: 'flat solid letterpress inks with subtle uncoated paper grain',
    },
    referenceAnchors: [
      { term: 'Bauhaus poster', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成德文标题与几何字标排版，需配合 no text 由渲染层排印' },
      { term: '1920s German modernist letterpress', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能引入居中对称的老海报版式，需声明不对称构图' },
    ],
    lightingScript: {
      keySource: 'none: flat print light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, depth via shape value steps and overlap',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'paper-vs-ink maximal, flat field',
      promptLine: 'flat print lighting with no shadows, depth carried by shape value steps and overlap only',
    },
    feelLexicon: [
      { feel: '装配感', channel: 'composition', promptPhrase: 'geometric parts assembled like a diagram on invisible axes', avoidWords: ['organic scatter'] },
      { feel: '理性宣言', channel: 'composition', promptPhrase: 'constructivist asymmetric grid balanced with generous negative space', avoidWords: ['centered symmetry'] },
      { feel: '三原色重音', channel: 'color', promptPhrase: 'small saturated primary red blue and yellow blocks against warm off-white', avoidWords: ['pastel tones', 'fourth accent color'] },
    ],
    negativeDiscipline: [
      { avoid: 'fourth accent color', insteadSay: 'strictly primary red blue and yellow with ink black on warm off-white', severity: 'hard' },
      { avoid: 'gradients and drop shadows', insteadSay: 'flat solid ink shapes with razor-sharp edges', severity: 'hard' },
      { avoid: 'organic complex shapes', insteadSay: 'every form reducible to circle triangle and rectangle', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米纸底 #F2EBDD、三原色+黑、圆三角矩形三件套、不对称但重心稳。同章节图同批生成并冻结 model/size/quality；迭代修改声明 keep the Bauhaus primary palette, geometric assembly and paper grain unchanged, change only the subject construction。',
    design: `# DESIGN·ds-bauhaus 包豪斯构成 v1.0

## 一、元信息与定位

- id: ds-bauhaus ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1919-1933 ｜ 地域：德国魏玛/德绍
- 一句话 DNA：用圆、三角、方块把知识「装配」成结构的德国现代主义印刷。
- 适用：数学、几何、物理定律、系统论、工程原理——一切能被抽象为图解的题材。
- 不适用：需要写实质感、情绪化叙事或儿童软萌气质的题材。

## 二、参考源流

- 1919 魏玛包豪斯学校印刷工坊；Herbert Bayer、Joost Schmidt、Moholy-Nagy 的海报与版式实验。
- 同代锚点：构成主义印刷、1920s German modernist print、Futura 几何无衬线字体标本页。
- 人工对照基准：1923 包豪斯展览海报、Bayer 的 universal 字母表、Schmidt 的机械舞台海报。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F2EBDD | warm off-white paper | 约 55% |
| 主色 | #1D1D1B | ink black | 约 20% |
| 结构 | #2B4B9B | printers blue | 约 10% |
| 强调-红 | #E63329 | poster red | 约 10% |
| 强调-黄 | #F2B705 | mustard yellow | 约 5% |

- 温度：中性偏暖（米纸主导）。饱和策略：三原色满饱和，小面积撞大留白。
- 铁律：三原色+黑白灰之外零新色——出现第四种彩色就不像。渐变政策：全面禁止。

## 四、光线模型

- 光照模型：完全平面无投影（flat print light），这个宇宙没有光源。
- 阴影规则：零 cast shadow；前后关系用形状明度差与遮挡表达。
- 特效光政策：禁 lens flare、体积光、辉光。调色风格名：primary-ink flat。

## 五、质感与瑕疵参数

- 主纹理：uncoated paper grain，纸面颗粒 8%（grainLevel 1，prompt 词 subtle uncoated paper grain）。
- 伪影清单：油墨边缘 0.5px 微渗；1mm 套印偏差只允许出现在大色块边缘，做年代感。
- 边缘品质：razor-sharp geometric edges；做旧等级：lightly aged（纸微黄，无污渍）。
- 清洁度：clean——瑕疵是印刷工艺证据，不是脏。

## 六、形状与线条

- 形状基元：正圆、等边三角、矩形三件套及其半形与阵列；直线与 45° 斜线。
- 判定标准：任何复杂图形必须能还原为三种基本形的组合，找不到还原路径就重画。
- 描边：无独立描边，形即色块；版面骨架用 6-10px 粗实线。
- 负空间：留白是构图元素；不对称布局靠不可见轴线求平衡，重心必须稳。

## 七、材质媒介宣称

- mediumClaim（逐字）：1920s German modernist letterpress poster on warm off-white paper
- 材质隐喻：能量=红色楔形；路径与流程=蓝色轨道线；结论=黄色圆点或圆。
- 表面处理：matte 哑光，禁任何光泽与高光。

## 八、构图与版式

- 默认构图：不对称网格构成，主几何组合占画面 40-55%，留白 ≥35%。
- 元素倾角只取 0°/45°/90°；标题可 45° 斜排制造运动感。
- 一屏视觉组 ≤4；字幕安全区：底部 12% 留空，几何块不侵入。
- 背景政策：纯米纸底+至多一条结构线，禁场景化背景。

## 九、字体与图文政策

- display：思源黑体 Bold（拉丁回退 Futura 类几何无衬线），可全小写、字距 -2%。
- body：思源黑体 Regular；编号与坐标用等宽数字。
- 图内文字政策：图像生成默认 no text；一切文字由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Bauhaus poster style, 1920s German modernist letterpress print, geometric composition of circles triangles and rectangular bars assembled like a diagram, primary poster red printers blue and mustard yellow with ink black on warm off-white paper, flat solid shapes with zero gradients, constructivist asymmetric grid balanced on invisible axes, 45-degree diagonal accents, subtle uncoated paper grain, slight 1mm ink misregistration on large blocks, razor-sharp edges, generous negative space, diagram-like clarity
- 负面内联：no gradients, no drop shadows, no photorealism, no 3D render, no fourth accent color, no pastel tones, no rounded organic blobs, no decorative flourishes, no lens blur, no text, no watermark
- 色板行：limited palette of warm off-white (#F2EBDD), ink black (#1D1D1B), poster red (#E63329), printers blue (#2B4B9B), mustard yellow (#F2B705)
- 示例·远景：A full solar system explained as an assembly of circles and orbit bars, wide poster layout, 加 styleSuffix。
- 示例·中景：A lever principle diagram built from one red triangle fulcrum and a long black bar, 加 styleSuffix。
- 示例·特写：Close-up of three interlocking gears reduced to pure circles with 45-degree tick marks, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：节拍器式均匀减速（power2.out 家族），零弹性，过冲 ≤2%。
- 入场：ent-slide-fade（几何体沿网格滑轨入位）+ ent-draw-on（轴线与圆规弧线描画，机械语义豁免）。
- 编排：cho-stagger-list 逐件「装配」错峰 80-120ms，装好即定格；主角用 cho-hero-first。
- 强调：emp-pulse（幅度 ≤4%）与 emp-underline-draw；退场：ext-slide-accel 沿网格滑出。
- 转场：trn-push 为主食，章节用 trn-match-carry 让圆形跨景变身；禁弹跳、粒子、果冻形变。

## 复刻钥匙

1. 圆/三角/矩形三件套把主体「装配」成图解结构——任何复杂形都能还原为三基本形。
2. 三原色+黑小面积撞暖米纸大留白，零渐变零投影的平涂印刷宇宙。
3. 不对称网格构成+45° 倍数倾角，纸面颗粒与 1mm 套印偏差做印刷证据。

## 十二、验收清单

1. 彩色只有红黄蓝三种（加黑白灰），出现第四种彩色即废。
2. 一切图形可还原为圆/三角/矩形组合，找不到还原路径即废。
3. 构图不对称但缩略图重心稳，不头重脚轻。
4. 零渐变、零投影、零光效。
5. 倾角只有 0/45/90°，无随机角度。
6. 纸面颗粒可见但 ≤8%，无污渍性做旧。
7. 套印偏差 ≤1mm 且只在大色块边缘。
8. 留白 ≥35%，一屏视觉组 ≤4。
9. 图内无 AI 生成文字，文字由渲染层叠加。
10. lineup test：与前 3 张已验收图并排看缩略图不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-swiss-intl',
    name: '瑞士国际主义',
    nameEn: 'Swiss International Style',
    category: '设计流派',
    description: '1950 年代苏黎世/巴塞尔学派：数学网格上的客观之美，Helvetica 大标题、黑白纪实摄影、唯一的信号红。学术报告级的权威感。',
    suitableFor: '统计数据、医学循证、政策科普、硬核论证',
    palette: {
      bg: '#FFFFFF',
      primary: '#111111',
      secondary: '#B5B5B5',
      accent: ['#E7000E'],
    },
    fonts: { display: '冬青黑体 / Helvetica Neue', body: '思源黑体 Regular / Helvetica' },
    mood: ['客观', '权威', '网格', '冷静'],
    forbidden: [
      '信号红之外的第二强调色',
      '不对齐网格的任何元素（一切对齐必须可验证）',
      '装饰性元素与投影',
      '居中或两端对齐正文（必须左对齐齐头散尾）',
      '彩色摄影素材（只用高反差黑白）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '克制的 ease-out：power2.out 且 ≤0.3s，零弹性，一切吸附网格',
      entranceStyle: 'ent-slide-fade 吸附网格滑入（位移 ≤40px）+ ent-text-cascade 标题逐词浮现',
      transitionStyle: 'trn-hard-cut 学术期刊式换页 + trn-push 文字块整列推移',
      notes: '数据是主戏：dat-bar-grow 与 emp-count-up 过冲为 0；禁旋转入场与粒子；红色元素动作最克制',
    },
    mediumClaim: '1960s Swiss offset print poster on smooth coated paper',
    texture: {
      heroTexture: '光洁胶版纸（近零噪点）',
      secondary: ['黑白照片内的银盐颗粒 10%'],
      grainLevel: 0,
      grainPromptWord: 'clean smooth print, no visible grain',
      edgeQuality: 'crisp precise edges',
      agingLevel: 'new',
    },
    lighting: {
      model: '无光影平面（flat editorial print）；摄影素材用高反差黑白',
      shadow: '零投影零立体',
      gradeName: 'high-contrast documentary mono',
    },
    eraArtifacts: ['光洁胶版纸零做旧', '黑白照片银盐颗粒 10%（仅摄影素材内）'],
    promptKit: {
      styleSuffix:
        'Swiss International Typographic Style poster, strict modular grid layout with visible alignment discipline, Helvetica-style bold headline as graphic element, high contrast black and white documentary photography with silver gelatin grain, single signal red accent block, generous white space on clean coated paper, flush-left ragged-right text columns, thin 1px hairline dividers, 1960s Zurich concert poster rationality, objective minimal design, flat surfaces with no shadows no ornament, mathematical order and quiet authority',
      negativePrompt:
        'no second accent color, no gradients, no drop shadows, no decorative ornament, no color photography, no rounded bubbly shapes, no photorealistic rendering, no 3d, no grunge texture, no centered text, no watermark, no readable text',
      paletteLine:
        'limited palette of pure white (#FFFFFF), near black (#111111), neutral gray (#B5B5B5), signal red (#E7000E)',
      bannedWords: ['colorful', 'decorative', 'gradient', 'photorealistic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FFFFFF',
        '--primary': '#111111',
        '--secondary': '#B5B5B5',
        '--accent': '#E7000E',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '客观而权威，像一页学术期刊里只有一处红色的统计海报',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'precise diagrammatic clarity, orderly grid alignment, quiet authority',
    },
    temperature: {
      axis: 'cool',
      register: 'editorial-cool-neutral',
      kelvinHint: '',
      promptWords: 'clinical white field with near-black type and one signal red block',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth coated offset paper',
      imperfection: 'none: clinical clean print, grain only inside b/w photos',
      promptWords: 'clean smooth coated print surface, crisp precise edges',
    },
    referenceAnchors: [
      { term: 'Swiss International Typographic Style poster', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成 Helvetica 式拉丁标题排版文字，需配合 no text 由渲染层排印' },
      { term: 'high contrast black and white documentary photography', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能把主体整体拉向摄影写实，图形镜头需声明纯图形主体' },
    ],
    lightingScript: {
      keySource: 'none: flat editorial print',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'zero cast shadows, hierarchy via type scale and grid modules',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'stark black-on-white, photos high contrast',
      promptLine: 'flat editorial print lighting with no shadows, hierarchy carried by grid modules and type scale',
    },
    feelLexicon: [
      { feel: '权威可信', channel: 'composition', promptPhrase: 'strict modular grid alignment with flush-left ragged-right columns', avoidWords: ['centered text', 'decorative'] },
      { feel: '唯一重音', channel: 'color', promptPhrase: 'single signal red accent block on white, everything else grayscale', avoidWords: ['second accent color', 'rainbow'] },
      { feel: '证据感', channel: 'surface', promptPhrase: 'high contrast black and white documentary photograph with silver gelatin grain', avoidWords: ['color photography'] },
    ],
    negativeDiscipline: [
      { avoid: 'second accent color', insteadSay: 'signal red reserved for one block, all else black white and gray', severity: 'hard' },
      { avoid: 'decorative ornament', insteadSay: 'only grid modules hairline dividers and typographic hierarchy', severity: 'hard' },
      { avoid: 'color photography', insteadSay: 'high contrast black and white documentary photography', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：纯白底、12 列网格对齐、信号红唯一 ≤5%、黑白摄影素材。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the grid discipline, single red accent and monochrome photography unchanged, change only the subject。',
    design: `# DESIGN·ds-swiss-intl 瑞士国际主义 v1.0

## 一、元信息与定位

- id: ds-swiss-intl ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1950s-1970s ｜ 地域：苏黎世/巴塞尔
- 一句话 DNA：把信息组织进数学网格的「客观之美」，学术报告级的权威感。
- 适用：统计数据、医学循证、政策科普、任何需要「权威中立」口吻的硬核话题。
- 不适用：情绪化叙事、儿童内容、需要手工温度的题材。

## 二、参考源流

- 1950s 苏黎世/巴塞尔学派；Josef Mueller-Brockmann《Grid Systems》、Armin Hofmann 的构成训练。
- 同代锚点：Neue Haas/Helvetica 字体、1960s 苏黎世音乐会系列海报。
- 人工对照基准：Mueller-Brockmann 的 Beethoven 海报、Musica Viva 系列、瑞士事故预防海报。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #FFFFFF | pure white | 约 60% |
| 主色 | #111111 | near black | 约 25% |
| 结构 | #B5B5B5 | neutral gray | 约 10% |
| 强调 | #E7000E | signal red | ≤5% |

- 点缀蓝 #00479D 仅限图表次要数据系列使用，正文视觉禁用；一切强调只交给信号红。
- 温度：冷中性。饱和策略：极低色数，红色是画面里唯一的声音。渐变政策：禁止。

## 四、光线模型

- 光照模型：无光影平面（flat editorial print），版面世界不存在光源。
- 摄影素材规则：高反差黑白纪实摄影，银盐颗粒 10%，禁彩色照片。
- 阴影规则：零投影零立体。调色风格名：high-contrast documentary mono。

## 五、质感与瑕疵参数

- 主纹理：光洁胶版纸，几乎零噪点（grainLevel 0，prompt 词 clean smooth print, no visible grain）。
- 次纹理：仅黑白照片内部允许 10% 银盐颗粒。
- 伪影清单：无——本风格的年代感来自版式纪律而非做旧。
- 边缘品质：crisp precise edges；做旧等级：new；清洁度：clinical clean。

## 六、形状与线条

- 形状基元：矩形色块与网格模块；圆形只作数据点使用。
- 网格显性化：可以故意露出网格线与模块框（1px 细分隔线是合法装饰）。
- 描边：极细 1px hairline，无手绘抖动。
- 负空间：大面积留白是权威感的来源，版面宁疏勿挤。

## 七、材质媒介宣称

- mediumClaim（逐字）：1960s Swiss offset print poster on smooth coated paper
- 材质隐喻：数据=黑色几何块与细线图表；观点=信号红块；证据=黑白纪实照片。
- 表面处理：光洁哑光，禁做旧禁纹理。

## 八、构图与版式

- 先画网格再放内容：12 列模块网格，一切对齐可验证（吸附误差为 0）。
- 正文左对齐齐头散尾（flush-left ragged-right），禁两端对齐与居中。
- 字号层级 1:2:4 严格跳档，无中间字号；字幕安全区底部 12%。
- 背景政策：纯白，或单张黑白照片满版+文字层，禁装饰背景。

## 九、字体与图文政策

- display：冬青黑体 / 思源黑体 Regular（拉丁回退 Helvetica/Neue Haas），标题即图形。
- body：思源黑体 Regular，行距 1.5 倍。
- 图内文字政策：默认 no text；排印是本风格的灵魂，文字必须由渲染层真实排版。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Swiss International Typographic Style poster, strict modular grid layout with visible alignment discipline, Helvetica-style bold headline as graphic element, high contrast black and white documentary photography with silver gelatin grain, single signal red accent block, generous white space on clean coated paper, flush-left ragged-right text columns, thin 1px hairline dividers, 1960s Zurich concert poster rationality, objective minimal design, flat surfaces with no shadows no ornament, mathematical order and quiet authority
- 负面内联：no second accent color, no gradients, no drop shadows, no decorative ornament, no color photography, no rounded bubbly shapes, no photorealistic rendering, no 3d, no grunge texture, no centered text, no watermark, no readable text
- 色板行：limited palette of pure white (#FFFFFF), near black (#111111), neutral gray (#B5B5B5), signal red (#E7000E)
- 示例·远景：A national vaccination statistics poster, one huge black number on a white modular grid, 加 styleSuffix。
- 示例·中景：A black and white photograph of a laboratory bench cropped into a strict grid module beside a red data bar, 加 styleSuffix。
- 示例·特写：Extreme close-up of a bar chart corner with hairline dividers and one signal red block, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：克制 ease-out（power2.out，0.3s 内完成），零弹性，一切吸附网格。
- 入场：ent-slide-fade（位移 ≤40px 的网格吸附滑入）+ ent-text-cascade（标题逐词，间隔 100ms）。
- 数据主戏：dat-bar-grow 与 emp-count-up，过冲一律为 0；列表用 cho-stagger-list。
- 退场：ext-slide-accel；转场：trn-hard-cut（翻学术期刊）与 trn-push 整列推移。
- 禁忌：弹跳、旋转入场、粒子、任何超过 4% 的过冲、镜头炫技。

## 复刻钥匙

1. 12 列数学网格+左对齐齐头散尾，一切对齐可验证——版式纪律即权威。
2. 黑白灰体系里唯一的信号红块 ≤5%，是画面里仅有的声音。
3. 摄影素材一律高反差黑白银盐颗粒，图形层零投影零装饰。

## 十二、验收清单

1. 网格可验证：任意元素边缘均落在 12 列网格线上。
2. 强调色只有信号红一处，面积 ≤5%。
3. 照片素材全部黑白高反差，无彩色照片。
4. 正文左对齐齐头散尾，无居中排版。
5. 字号层级严格 1:2:4，无中间字号。
6. 零投影、零渐变、零装饰元素。
7. 留白 ≥40%，版面宁疏勿挤。
8. 图内无 AI 文字，排印全部由渲染层完成。
9. 缩略图眯眼测试：黑白灰结构清晰，红点一眼可见。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-memphis',
    name: '孟菲斯',
    nameEn: 'Memphis Design',
    category: '设计流派',
    description: '1981 米兰 Memphis Group：糖果色几何积木故意堆得摇摇欲坠，黑白细菌纹镇场。把枯燥概念变成派对的解压剂。',
    suitableFor: '概率统计、化学反应、微生物、青少年科普',
    palette: {
      bg: '#F7F3EB',
      primary: '#111111',
      secondary: '#FFD23F',
      accent: ['#FF6AA9', '#00C2A8'],
    },
    fonts: { display: '汉仪润圆 / Cooper Black', body: '思源黑体 / Noto Sans SC' },
    mood: ['顽皮', '冲突', '糖果', '反叛'],
    forbidden: [
      '缺少黑白纹样镇场（细菌纹/网格/斑马纹必须在场）',
      '假投影角度不统一（一律 45°、纯色 100% 不透明）',
      '稳定对称的构图（堆叠要看起来快倒了）',
      '渐变与写实光影',
      '低饱和莫兰迪色混入',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '玩具的 squash & stretch：back.out 弹入是人格本体，过冲 8-12%',
      entranceStyle: 'ent-pop-scale 积木散落再堆叠 + cho-stagger-list 错峰砸落',
      transitionStyle: 'trn-wipe-mask 五彩纸屑式色块扫过 + trn-flash-cut 高能重拍',
      notes: '波浪线用 amb-float-drift 蠕动循环保活；emp-pulse 可放大到 10%；禁优雅慢节奏与黑白单色段落',
    },
    mediumClaim: '1980s Memphis Milano plastic laminate print with terrazzo pattern',
    texture: {
      heroTexture: '塑料层压板平涂',
      secondary: ['terrazzo 水磨石碎点铺底 15%', '黑白细菌纹波浪线图案'],
      grainLevel: 1,
      grainPromptWord: 'subtle laminate speckle',
      edgeQuality: 'hard clean edges，圆角与尖角故意混用',
      agingLevel: 'new',
    },
    lighting: {
      model: '平涂 + 45° 假投影（影子是图形不是光学）',
      shadow: '纯色色块向右下偏移 6px、不透明度 100%、全画统一 45°',
      gradeName: 'plastic laminate pop',
    },
    eraArtifacts: ['塑料层压板微光感', 'terrazzo 碎点铺底 15% 面积', '45° 假投影偏移 6px'],
    promptKit: {
      styleSuffix:
        'Memphis design style, 1980s Milan postmodern graphics, candy pink electric teal and lemon yellow geometric shapes stacked in playful unstable balance, black and white squiggle bacterio pattern and zebra stripes anchoring the colors, terrazzo confetti speckle texture, flat plastic laminate surfaces, hard offset shadows at 45 degrees in solid color, zigzag lines springs and wavy edges, rounded and sharp corners deliberately mixed, cream white background, bold toy-like party energy, no gradients no realism',
      negativePrompt:
        'no gradients, no realistic lighting, no photorealism, no 3d render, no muted pastel palette, no symmetrical stable layout, no soft blurred shadows, no lens flare, no vintage paper aging, no watermark, no text',
      paletteLine:
        'limited palette of cream white (#F7F3EB), pattern black (#111111), candy pink (#FF6AA9), electric teal (#00C2A8), lemon yellow (#FFD23F)',
      bannedWords: ['muted', 'elegant', 'minimal', 'realistic lighting'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F3EB',
        '--primary': '#111111',
        '--secondary': '#FFD23F',
        '--accent': '#FF6AA9',
        '--accent-2': '#00C2A8',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '顽皮而喧闹，像一盒糖果色积木故意堆到快倒的派对现场',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'dense layered composition, playful bouncy shapes, vibrant clashing colors',
    },
    temperature: {
      axis: 'warm',
      register: 'candy-warm',
      kelvinHint: '',
      promptWords: 'candy pink lemon yellow and electric teal clashing on cream white',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'plastic laminate board',
      imperfection: 'none: showroom-new plastic, terrazzo speckle is pattern not dirt',
      promptWords: 'flat plastic laminate surfaces with terrazzo confetti speckle',
    },
    referenceAnchors: [
      { term: 'Memphis design', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成家具与器物造型（书架/台灯），科普主体需明确声明' },
      { term: '1980s Milan postmodern graphics', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能带入 MTV 式电视包装元素与拉丁字母装饰' },
    ],
    lightingScript: {
      keySource: 'none: flat pop print',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'graphic 45-degree offset shadows in solid color, 100% opacity, not optical',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'high-saturation color clash on cream',
      promptLine: 'flat pop lighting with hard 45-degree offset shadows drawn as solid color shapes',
    },
    feelLexicon: [
      { feel: '派对能量', channel: 'composition', promptPhrase: 'geometric toy blocks stacked in playful unstable balance', avoidWords: ['symmetrical stable layout', 'elegant'] },
      { feel: '镇场纹样', channel: 'surface', promptPhrase: 'black and white squiggle bacterio pattern and zebra stripes anchoring the colors', avoidWords: ['plain background'] },
      { feel: '糖果对撞', channel: 'color', promptPhrase: 'candy pink electric teal and lemon yellow clashing loudly', avoidWords: ['muted pastel palette', 'morandi tones'] },
    ],
    negativeDiscipline: [
      { avoid: 'muted pastel palette', insteadSay: 'high-saturation candy colors clashing with black and white patterns', severity: 'hard' },
      { avoid: 'soft blurred shadows', insteadSay: 'hard offset shadows at 45 degrees in solid opaque color', severity: 'hard' },
      { avoid: 'symmetrical stable layout', insteadSay: 'diagonal scattered stacking that looks about to topple yet balanced', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶白底、糖果三色+黑白纹样镇场、45° 纯色假投影、terrazzo 碎点。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the memphis palette, black-and-white pattern anchor and hard offset shadows unchanged, change only the subject。',
    design: `# DESIGN·ds-memphis 孟菲斯 v1.0

## 一、元信息与定位

- id: ds-memphis ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1981-1988 ｜ 地域：米兰
- 一句话 DNA：故意打破「好品味」的糖果色玩具积木，把枯燥概念变成派对。
- 适用：概率统计、化学反应、微生物、青少年科普、任何怕无聊的题目。
- 不适用：权威严肃叙事、哀伤题材、需要精密工程感的内容。

## 二、参考源流

- 1981 米兰 Memphis Group；Ettore Sottsass 的 Bacterio 图案、Nathalie Du Pasquier 的织物图形。
- 同代锚点：1980s 后现代家具与层压板图案、早期 MTV 频道包装。
- 人工对照基准：Sottsass 的 Carlton 书架、Bacterio 层压板样片、Du Pasquier 图案集。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F7F3EB | cream white | 约 45% |
| 主色 | #111111 | pattern black | 约 15% |
| 结构 | #FFD23F | lemon yellow | 约 15% |
| 强调-粉 | #FF6AA9 | candy pink | 约 15% |
| 强调-绿松 | #00C2A8 | electric teal | 约 10% |

- 高饱和多色故意冲突，但必须有黑白图案（细菌纹/网格/斑马纹）压场，否则画面失控。
- 温度：暖。渐变政策：禁止，一切色块实色平涂。

## 四、光线模型

- 光照模型：平涂 + 45° 假投影——影子是图形语言，不是光学现象。
- 阴影规则：纯色色块向右下偏移 6px、不透明度 100%、全画统一 45°。
- 调色风格名：plastic laminate pop。禁真实光影、柔和投影、环境光。

## 五、质感与瑕疵参数

- 主纹理：塑料层压板平滑面（grainLevel 1，prompt 词 subtle laminate speckle）。
- 次纹理：terrazzo 水磨石碎点铺底约 15% 面积；黑白细菌纹波浪线图案。
- 伪影清单：无做旧——孟菲斯是崭新的塑料，禁纸纹与黄斑。
- 边缘品质：hard clean edges，圆角与尖角故意混用；清洁度：showroom new。

## 六、形状与线条

- 形状基元：波浪线、锯齿、弹簧曲线、圆点、几何积木（圆/三角/矩形的玩具化变体）。
- 堆叠原则：不稳定平衡——图形要「看起来快倒了」，但构图重心仍然站得住。
- 描边：允许彩色粗描边（4-6px），描边色与填充色故意撞色。
- 负空间：背景留白区铺 terrazzo 碎点，密而不乱。

## 七、材质媒介宣称

- mediumClaim（逐字）：1980s Memphis Milano plastic laminate print with terrazzo pattern
- 材质隐喻：数据=积木堆叠；过程=波浪线蠕动；警示=锯齿形；随机性=散落的碎点。
- 表面处理：塑料层压板感，光泽用色块表达而非高光渐变。

## 八、构图与版式

- 构图：对角散落 + 不稳定堆叠，主体图形组占画面 50-60%。
- 黑白图案必须占 10-20% 面积镇住彩色。
- 一屏视觉组 ≤5；字幕安全区底部 12%。
- 背景政策：奶白底 + terrazzo 碎点；禁写实场景与照片。

## 九、字体与图文政策

- display：汉仪润圆 / 方正稚艺（拉丁回退 Cooper 类几何圆体），可彩色描边、错位排列。
- body：思源黑体，正文保持无描边以保证易读。
- 图内文字政策：默认 no text；文字由渲染层叠加，可做错位彩描边效果。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Memphis design style, 1980s Milan postmodern graphics, candy pink electric teal and lemon yellow geometric shapes stacked in playful unstable balance, black and white squiggle bacterio pattern and zebra stripes anchoring the colors, terrazzo confetti speckle texture, flat plastic laminate surfaces, hard offset shadows at 45 degrees in solid color, zigzag lines springs and wavy edges, rounded and sharp corners deliberately mixed, cream white background, bold toy-like party energy, no gradients no realism
- 负面内联：no gradients, no realistic lighting, no photorealism, no 3d render, no muted pastel palette, no symmetrical stable layout, no soft blurred shadows, no lens flare, no vintage paper aging, no watermark, no text
- 色板行：limited palette of cream white (#F7F3EB), pattern black (#111111), candy pink (#FF6AA9), electric teal (#00C2A8), lemon yellow (#FFD23F)
- 示例·远景：A microbiology party scene of geometric bacteria toys scattered across a terrazzo ground, 加 styleSuffix。
- 示例·中景：A probability lesson with dice built from stacked memphis blocks about to topple, 加 styleSuffix。
- 示例·特写：Close-up of one black and white squiggle wave crossing a candy pink triangle, 加 styleSuffix。

## 十一、动效人格

- 能量 high；缓动人格：玩具的 squash & stretch，back.out 弹入是人格本体（过冲 8-12%，单元素只弹一次）。
- 入场：ent-pop-scale（积木散落再堆叠）+ cho-stagger-list 错峰砸落（80ms 间隔）。
- 保活：波浪线与弹簧用 amb-float-drift 蠕动循环；碎点用 amb-breathing 错相呼吸。
- 强调：emp-pulse 幅度放大到 10%；重拍可用 emp-shake（全片 ≤2 次）。
- 转场：trn-wipe-mask（五彩纸屑式色块扫过）与 trn-flash-cut；退场 ext-shrink-fade。

## 复刻钥匙

1. 糖果色几何积木故意堆成「快倒了」的不稳定平衡，重心却站得住。
2. 黑白细菌纹/斑马纹占 10-20% 镇住彩色——缺了黑白纹样画面立刻失控。
3. 全画统一 45° 纯色假投影+terrazzo 碎点铺底，影子是图形不是光学。

## 十二、验收清单

1. 黑白纹样（细菌纹/网格/斑马纹）在场且占 10-20% 面积，缺席即废。
2. 形状堆叠有「快倒了」的不稳定感，但缩略图重心不歪。
3. 假投影全画统一 45°、纯色、100% 不透明。
4. 零渐变、零真实光影、零柔和投影。
5. 同屏可见圆角与尖角混用。
6. terrazzo 碎点铺底存在且 ≤15% 面积。
7. 色彩高饱和冲突但背景奶白保持透气。
8. 无纸纹黄斑等做旧痕迹（孟菲斯是新的）。
9. 图内无 AI 文字。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-deco-futurism',
    name: '装饰艺术复古未来',
    nameEn: 'Deco Retro-Futurism',
    category: '设计流派',
    description: '1930s Art Deco × NASA JPL 太空旅行海报：镀金时代的优雅许诺未来，放射线、阶梯轮廓、流线剪影，把硬科学包装成旅行邀请函。',
    suitableFor: '天文与行星科学、深海探索、未来技术畅想、科技史',
    palette: {
      bg: '#0D1B2A',
      primary: '#F2E8CF',
      secondary: '#1B7F79',
      accent: ['#D4AF37', '#E86A33'],
    },
    fonts: { display: '方正大标宋+金色细描边 / Peignot', body: '思源宋体 / Noto Serif SC' },
    mood: ['优雅', '庄重', '乐观', '邀请感'],
    forbidden: [
      '金色做成金属渐变反光（必须哑光油墨金）',
      '缺少目的地海报式构图（大标题+景观+前景剪影三件套）',
      '写实照片质感',
      '放射线与阶梯轮廓双双缺席（至少一处身份证）',
      '杂乱非对称构图（对称庄重是基调）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '开幕式般的庄重慢：power2.inOut 大时长展开，无弹跳',
      entranceStyle: 'ent-mask-reveal 扇形展开/对称拉开幕布 + ent-rise 剪影沿流线缓升',
      transitionStyle: 'trn-wipe-mask 放射线扇形擦除 + trn-defocus-dissolve；重大揭幕用 trn-zoom-through 穿过地平线光点',
      notes: 'cam-push-in 缓推地平线辉光；cho-parallax-layers 前中后景分层；禁高频弹跳、手持抖动、快切连打',
    },
    mediumClaim: '1930s art deco travel poster, flat screen print with matte gold ink',
    texture: {
      heroTexture: '丝网海报平涂+纸纹 10%',
      secondary: ['哑光金油墨颗粒感'],
      grainLevel: 1,
      grainPromptWord: 'flat screen-print texture with soft paper grain',
      edgeQuality: 'sharp streamlined silhouette edges',
      agingLevel: 'lightly worn',
    },
    lighting: {
      model: '舞台式逆光：主体是剪影，光从地平线后方来；放射状光芒线是光的图形化',
      shadow: '剪影即暗部，无写实投影；地平线允许单点辉光',
      gradeName: 'deco stage backlight',
    },
    eraArtifacts: ['丝网平涂纸纹 10%', '哑光金油墨（禁金属渐变）', '地平线单点辉光'],
    promptKit: {
      styleSuffix:
        '1930s art deco travel poster, retro-futuristic space tourism advertisement, WPA national park poster lineage, elegant elongated silhouettes against a glowing horizon, radiating sunburst lines and stepped ziggurat borders, matte gold and cream inks on deep midnight navy, peacock green and coral orange color fields, streamlined rocket and observer figures, symmetrical stage-like composition, flat screen-print texture with soft paper grain, arched display lettering zone, optimistic grandeur, no photorealism no metallic gradients',
      negativePrompt:
        'no metallic gradient gold, no photorealism, no 3d render, no lens flare, no cluttered asymmetry, no soft painterly brushwork, no neon colors, no drop shadows, no modern flat ui icons, no watermark, no text',
      paletteLine:
        'limited palette of deep midnight navy (#0D1B2A), cream (#F2E8CF), matte gold (#D4AF37), peacock green (#1B7F79), coral orange (#E86A33)',
      bannedWords: ['metallic gradient', 'neon', 'photorealistic', 'clutter'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0D1B2A',
        '--primary': '#F2E8CF',
        '--secondary': '#1B7F79',
        '--accent': '#D4AF37',
        '--accent-2': '#E86A33',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.05,
    },
    firstImpression: {
      oneLiner: '庄重而乐观，像一张邀请你去木星度假的镀金时代旅行海报',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'stately symmetrical grandeur, elegant elongated silhouettes, optimistic glowing horizon',
    },
    temperature: {
      axis: 'mixed',
      register: 'gilded-night',
      kelvinHint: '',
      promptWords: 'warm matte gold and cream inks glowing against deep midnight navy',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'screen-printed poster stock',
      imperfection: 'soft paper grain 10%, lightly worn edges, no misregistration (precision print)',
      promptWords: 'flat screen-print texture with soft paper grain and matte gold ink',
    },
    referenceAnchors: [
      { term: 'NASA JPL Visions of the Future posters', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成行星旅行主题与英文标语区，非天文主体需改写目的地' },
      { term: 'WPA national park poster', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能引入山谷瀑布等地景构图与粗体大标题版式' },
    ],
    lightingScript: {
      keySource: 'glowing horizon point behind subject',
      direction: 'backlight from below horizon',
      quality: 'hard',
      fillAndShadow: 'subject rendered as silhouette, no realistic cast shadows',
      rim: 'thin gold rim along silhouette edges only',
      atmosphere: 'clean',
      contrastRatio: 'silhouette-vs-glow maximal, graphic',
      promptLine: 'stage-like backlight from a glowing horizon, subjects as elegant silhouettes with graphic sunburst rays',
    },
    feelLexicon: [
      { feel: '邀请感', channel: 'composition', promptPhrase: 'symmetrical destination poster layout with arched title zone and foreground observers', avoidWords: ['cluttered asymmetry'] },
      { feel: '镀金乐观', channel: 'color', promptPhrase: 'matte gold and cream inks on deep midnight navy with peacock green fields', avoidWords: ['metallic gradient', 'neon'] },
      { feel: '流线优雅', channel: 'composition', promptPhrase: 'elongated streamlined silhouettes and stepped ziggurat borders', avoidWords: ['realistic proportions'] },
    ],
    negativeDiscipline: [
      { avoid: 'metallic gradient gold', insteadSay: 'matte gold printing ink, flat and grainy', severity: 'hard' },
      { avoid: 'photorealism', insteadSay: 'flat screen-print poster shapes with silhouette figures', severity: 'hard' },
      { avoid: 'cluttered asymmetry', insteadSay: 'symmetrical stage-like composition with a stable central axis', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：夜蓝底 #0D1B2A ≥40%、哑光金+奶油暖声部、放射线或阶梯轮廓至少一处、前景剪影。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the deco palette, sunburst geometry and silhouette backlight unchanged, change only the destination scene。',
    design: `# DESIGN·ds-deco-futurism 装饰艺术复古未来 v1.0

## 一、元信息与定位

- id: ds-deco-futurism ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1930s 语法 × 2016 JPL 复兴 ｜ 地域：美国
- 一句话 DNA：用镀金时代的优雅许诺未来——把硬科学包装成一张旅行邀请函。
- 适用：天文与行星科学、深海探索、未来技术畅想、科技史。
- 不适用：快节奏辟谣、幽默吐槽、需要手工粗糙感的题材。

## 二、参考源流

- 1930s Art Deco 海报与 WPA 国家公园海报传统（Works Progress Administration）。
- NASA JPL「Visions of the Future」系列（2016，The Studio 设计组）：系外行星旅行海报。
- 人工对照基准：Grand Canyon WPA 海报、JPL Europa 与 Kepler-16b 海报、克莱斯勒大厦装饰母题。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #0D1B2A | deep midnight navy | 约 45% |
| 主色 | #F2E8CF | cream | 约 20% |
| 结构 | #1B7F79 | peacock green | 约 15% |
| 强调-金 | #D4AF37 | matte gold | 约 12% |
| 强调-橙 | #E86A33 | coral orange | 约 8% |

- 暖金冷底：金与奶油是暖声部，夜蓝与孔雀绿是冷底；中饱和大色域分区。
- 渐变政策：仅允许地平线单点辉光的径向过渡；金色禁做金属渐变（哑光油墨金）。

## 四、光线模型

- 光照模型：舞台式逆光——主体是剪影，光从地平线后方来。
- 放射状光芒线（sunburst）是本风格对「光」的图形化表达，不做真实泛光。
- 阴影规则：剪影即暗部，无写实投影。调色风格名：deco stage backlight。

## 五、质感与瑕疵参数

- 主纹理：丝网海报平涂 + 纸纹 10%（grainLevel 1，prompt 词 flat screen-print texture with soft paper grain）。
- 次纹理：金色油墨的哑光颗粒感。
- 伪影清单：无套印错位——这是精印海报；轻微纸张岁月感即可。
- 边缘品质：sharp streamlined silhouette edges；做旧等级：lightly worn。

## 六、形状与线条

- 形状基元：放射线、扇形、阶梯状轮廓（ziggurat）、流线型拉长剪影。
- 人物与飞船一律拉长比例（优雅变形，头身比 1:9 以上）。
- 描边：金色细线可用于边框与装饰线；主形无描边。
- 负空间：天空留给放射线与标题，地平线以下承载密度。

## 七、材质媒介宣称

- mediumClaim（逐字）：1930s art deco travel poster, flat screen print with matte gold ink
- 材质隐喻：能量=放射线；宏伟=阶梯轮廓；探索=流线飞船剪影；欢迎=弧排标语区。
- 表面处理：matte，金色必须是油墨而不是金属反光。

## 八、构图与版式

- 目的地海报构图三件套：大标题（弧排或拉长字）+ 中景奇观景观 + 前景剪影人物。
- 对称构图为主，中轴线自带庄重感；地平线位于画面下 1/3。
- 阶梯状边框（stepped border）收束四边；字幕安全区底部 12%。
- 一屏视觉层 ≤3：前景剪影 / 中景奇观 / 背景放射天空。

## 九、字体与图文政策

- display：方正大标宋或长美黑 + 金色细描边（拉丁回退 Peignot/Broadway 类高对比装饰体），字幅拉长，标题可弧形排列。
- body：思源宋体。
- 图内文字政策：默认 no text；标语由渲染层弧排叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  1930s art deco travel poster, retro-futuristic space tourism advertisement, WPA national park poster lineage, elegant elongated silhouettes against a glowing horizon, radiating sunburst lines and stepped ziggurat borders, matte gold and cream inks on deep midnight navy, peacock green and coral orange color fields, streamlined rocket and observer figures, symmetrical stage-like composition, flat screen-print texture with soft paper grain, arched display lettering zone, optimistic grandeur, no photorealism no metallic gradients
- 负面内联：no metallic gradient gold, no photorealism, no 3d render, no lens flare, no cluttered asymmetry, no soft painterly brushwork, no neon colors, no drop shadows, no modern flat ui icons, no watermark, no text
- 色板行：limited palette of deep midnight navy (#0D1B2A), cream (#F2E8CF), matte gold (#D4AF37), peacock green (#1B7F79), coral orange (#E86A33)
- 示例·远景：A grand travel poster of Europa welcoming visitors to its ice-covered ocean, tiny elegant observers on a ridge, 加 styleSuffix。
- 示例·中景：A streamlined rocket gliding past stepped cloud terraces toward a glowing horizon, 加 styleSuffix。
- 示例·特写：Close-up of a radiating sunburst medallion framed by ziggurat border corners, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：开幕式般的庄重慢（power2.inOut 大时长），无弹跳无犹豫。
- 入场：ent-mask-reveal（扇形展开、对称拉开幕布）+ ent-rise（剪影沿流线缓升入位）。
- 相机：cam-push-in 缓推地平线辉光；cho-parallax-layers 三层分离出纵深。
- 强调：emp-pulse 幅度 ≤5%；amb-glow-pulse 只挂地平线光点一处。
- 转场：trn-wipe-mask（放射线扇形擦除）与 trn-defocus-dissolve；重大揭幕用 trn-zoom-through 穿过光点。

## 复刻钥匙

1. 目的地海报三件套（弧排标题区+中景奇观+前景拉长剪影）构成邀请函语法。
2. 哑光油墨金+奶油撞深夜蓝，光只来自地平线后的单点辉光与放射线。
3. 阶梯轮廓/放射线至少一处身份证，人物飞船一律 1:9 流线拉长。

## 十二、验收清单

1. 目的地海报三件套齐全：标题区、奇观景观、前景剪影。
2. 放射线或阶梯轮廓至少出现一处（身份证）。
3. 金色是哑光油墨感，无金属高光渐变。
4. 主体为剪影或近剪影，光从背后来。
5. 夜蓝底占比 ≥40%，画面整体是夜。
6. 纸纹约 10% 可感但不脏。
7. 人物/飞船比例拉长优雅，无写实比例。
8. 构图对称庄重，缩略图中轴稳定。
9. 图内无 AI 文字，标语由渲染层弧排。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-soviet-space',
    name: '苏联太空海报',
    nameEn: 'Soviet Space Constructivism',
    category: '设计流派',
    description: '1958-1963 苏联太空竞赛宣传画：对角线上升的英雄主义，红金蓝三色石版印刷。讲航天史与大科学工程时自带史诗 BGM。',
    suitableFor: '航天史、核能、大科学装置、工业技术史、登月竞赛',
    palette: {
      bg: '#F4E8D0',
      primary: '#D52B1E',
      secondary: '#1A2B56',
      accent: ['#F0A500'],
    },
    fonts: { display: '方正超粗黑（斜切）/ 粗壮无衬线斜体', body: '思源黑体 / Noto Sans SC' },
    mood: ['英雄主义', '上升', '钢铁乐观', '史诗'],
    forbidden: [
      '主体不沿对角线向上（一切都必须在上升）',
      '红色占比不足 40%（红是主导声部）',
      '俯视或平视人物（一律仰视英雄机位）',
      '写实光影与照片质感',
      '红金蓝黑米之外引入新色',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '冲锋号式加速：expo.out 从左下向右上冲出，字幕砸落定格，无回弹',
      entranceStyle: 'ent-slide-fade 沿 15-30° 对角线冲入 + ent-rise 火箭抛物线升起',
      transitionStyle: 'trn-wipe-mask 红旗式波动扫过 + trn-flash-cut（红金色闪）',
      notes: '放射线用 amb-glow-pulse 缓旋呼吸；emp-shake 配字幕砸落（全片 ≤2 次）；一切动线的垂直分量必须向上',
    },
    mediumClaim: '1960s USSR lithograph propaganda poster on aged paper',
    texture: {
      heroTexture: '石版印刷网纹 15%',
      secondary: ['纸张黄化做旧', '色块边缘 1mm 套印偏移'],
      grainLevel: 2,
      grainPromptWord: 'visible lithograph grain',
      edgeQuality: 'sharp wedge edges with slight print misregistration',
      agingLevel: 'aged',
    },
    lighting: {
      model: '放射状圣光式背光：光从火箭/人物头部后方发散，是图形不是光学',
      shadow: '无写实阴影；体积用色块分面表达',
      gradeName: 'heroic red lithograph',
    },
    eraArtifacts: ['石版网纹 15%', '纸张黄化', '1mm 套印偏移', '放射线圣光'],
    promptKit: {
      styleSuffix:
        'Soviet space race propaganda poster, 1960s USSR lithograph print, constructivist diagonal composition rising from lower left to upper right, heroic cosmonaut seen from a low worshipping angle, rocket ascending on a parabolic trail with radiating light rays behind, dominant soviet red with gold yellow and deep cobalt blue on aged cream paper, sharp wedge and arrow shapes, visible lithograph grain and slight registration offset, monumental optimism, flat poster shading with no realistic light, upward momentum in every element',
      negativePrompt:
        'no photorealism, no realistic lighting, no downward composition, no pastel colors, no soft gradients, no 3d render, no lens flare, no modern ui elements, no horizontal static layout, no watermark, no text',
      paletteLine:
        'limited palette of soviet red (#D52B1E), aged cream (#F4E8D0), deep cobalt blue (#1A2B56), gold yellow (#F0A500), ink black (#1B1B1B)',
      bannedWords: ['pastel', 'photorealistic', 'gentle', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4E8D0',
        '--primary': '#D52B1E',
        '--secondary': '#1A2B56',
        '--accent': '#F0A500',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '英雄而昂扬，像一张石版印的冲锋号——所有东西都在向右上升起',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'monumental upward momentum, heroic low-angle grandeur, dominant saturated red',
    },
    temperature: {
      axis: 'warm',
      register: 'propaganda-red-warm',
      kelvinHint: '',
      promptWords: 'dominant soviet red and gold on aged warm cream paper',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aged lithograph paper',
      imperfection: 'visible lithograph grain 15%, paper yellowing, 1mm registration offset on block edges',
      promptWords: 'visible lithograph grain on aged cream paper with slight registration offset',
    },
    referenceAnchors: [
      { term: '1960s USSR space race propaganda poster', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成西里尔标语与红星徽记，需 no text 并按题材保留/剔除徽记' },
      { term: 'Rodchenko constructivist poster', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '会强化对角线与照片蒙太奇倾向，可能引入黑白摄影碎片' },
    ],
    lightingScript: {
      keySource: 'graphic radiating halo behind subject',
      direction: 'backlight from behind rocket or head',
      quality: 'hard',
      fillAndShadow: 'no realistic shadows, volume as flat color facets',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'red-vs-cream dominant, high graphic contrast',
      promptLine: 'graphic radiating light rays behind the hero subject, flat poster shading with no realistic light',
    },
    feelLexicon: [
      { feel: '上升势能', channel: 'composition', promptPhrase: 'diagonal composition rising from lower left to upper right with parabolic trails', avoidWords: ['horizontal static layout', 'downward'] },
      { feel: '英雄仰视', channel: 'composition', promptPhrase: 'heroic figure seen from a low worshipping angle against the sky', avoidWords: ['top-down view', 'eye level'] },
      { feel: '钢铁乐观', channel: 'color', promptPhrase: 'dominant soviet red with gold yellow and deep cobalt blue blocks', avoidWords: ['pastel', 'muted tones'] },
    ],
    negativeDiscipline: [
      { avoid: 'horizontal static composition', insteadSay: 'everything rising along a 15-30 degree diagonal toward upper right', severity: 'hard' },
      { avoid: 'realistic lighting and photo texture', insteadSay: 'flat lithograph poster shading with graphic radiating rays', severity: 'hard' },
      { avoid: 'pastel or muted palette', insteadSay: 'dominant saturated soviet red over 40% with gold and cobalt', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：苏维埃红 ≥40%、黄化米纸底、15-30° 对角线向上、放射圣光+石版网纹三件套。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the red dominance, upward diagonal and lithograph grain unchanged, change only the heroic subject。',
    design: `# DESIGN·ds-soviet-space 苏联太空海报 v1.0

## 一、元信息与定位

- id: ds-soviet-space ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1958-1963 ｜ 地域：苏联
- 一句话 DNA：对角线上升的英雄主义与钢铁乐观，石版印刷的太空史诗。
- 适用：航天史、核能、大科学装置、工业技术史、登月竞赛。
- 不适用：轻松幽默、亲子内容、需要中立口吻的循证叙事。

## 二、参考源流

- 1920s 构成主义（Rodchenko 的对角线与照片蒙太奇）遗风。
- 1958-1963 苏联太空竞赛黄金期宣传画：加加林、东方号、月球计划海报。
- 人工对照基准：「苏维埃人民的胜利」系列海报、东方号发射纪念画、Rodchenko 书籍海报。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 主导 | #D52B1E | soviet red | ≥40% |
| 背景 | #F4E8D0 | aged cream | 约 25% |
| 结构 | #1A2B56 | deep cobalt blue | 约 20% |
| 强调 | #F0A500 | gold yellow | 约 10% |
| 辅助 | #1B1B1B | ink black | 约 5% |

- 暖红主导：红不是强调色，红是主角，占比必须 ≥40%。
- 高饱和红 + 大面积单色场；渐变政策：禁止（放射线用实色线条表达光）。

## 四、光线模型

- 光照模型：放射状圣光式背光——光从火箭或人物头部后方发散，是图形语言不是光学。
- 阴影规则：无写实阴影，体积用色块分面表达。
- 调色风格名：heroic red lithograph。禁 lens flare 与体积光。

## 五、质感与瑕疵参数

- 主纹理：石版印刷网纹 15%（grainLevel 2，prompt 词 visible lithograph grain）。
- 次纹理：纸张黄化做旧；色块边缘 1mm 套印偏移。
- 伪影清单：石版网纹 + 黄化 + 套印偏移三件套齐全才有年代体温。
- 边缘品质：sharp wedge edges；做旧等级：aged。

## 六、形状与线条

- 形状基元：锐利楔形、箭头、抛物线轨迹、放射线束。
- 构图主轴：15-30° 对角线，一切主体沿对角线向右上冲。
- 人物视角：一律仰视英雄机位（低机位望向天空）。
- 描边：无描边，形即色块；放射线是等宽实色线。

## 七、材质媒介宣称

- mediumClaim（逐字）：1960s USSR lithograph propaganda poster on aged paper
- 材质隐喻：动力=楔形与箭头；荣耀=放射圣光；历史=石版网纹与黄化纸。
- 表面处理：matte 石版哑光。

## 八、构图与版式

- 对角线构成：主体（火箭/宇航员）沿左下→右上轴布阵，画面重心在下、势能向上。
- 仰视透视：地平线压到画面底部 15% 以下。
- 标语区在顶部或沿对角线排布；字幕安全区底部 12%。
- 一屏主体唯一 + 放射线背景 + 至多两个辅助元素。

## 九、字体与图文政策

- display：方正超粗黑斜切处理（拉丁回退粗壮无衬线斜体），红底反白，沿对角线排布。
- body：思源黑体。
- 图内文字政策：默认 no text（西里尔字母乱码风险高），标语由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Soviet space race propaganda poster, 1960s USSR lithograph print, constructivist diagonal composition rising from lower left to upper right, heroic cosmonaut seen from a low worshipping angle, rocket ascending on a parabolic trail with radiating light rays behind, dominant soviet red with gold yellow and deep cobalt blue on aged cream paper, sharp wedge and arrow shapes, visible lithograph grain and slight registration offset, monumental optimism, flat poster shading with no realistic light, upward momentum in every element
- 负面内联：no photorealism, no realistic lighting, no downward composition, no pastel colors, no soft gradients, no 3d render, no lens flare, no modern ui elements, no horizontal static layout, no watermark, no text
- 色板行：limited palette of soviet red (#D52B1E), aged cream (#F4E8D0), deep cobalt blue (#1A2B56), gold yellow (#F0A500), ink black (#1B1B1B)
- 示例·远景：A monumental poster of a rocket piercing through radiating golden rays above tiny industrial silhouettes, 加 styleSuffix。
- 示例·中景：A heroic cosmonaut bust gazing upward along the diagonal, helmet reflecting a red star, 加 styleSuffix。
- 示例·特写：Close-up of a gloved hand releasing a satellite along a parabolic gold trail, 加 styleSuffix。

## 十一、动效人格

- 能量 high；缓动人格：冲锋号式加速（expo.out 冲出急停），字幕砸落定格，无回弹。
- 入场：ent-slide-fade 沿对角线冲入（垂直分量必须向上）+ ent-rise（火箭抛物线升起）。
- 强调：emp-shake 配字幕砸落（全片 ≤2 次）；amb-glow-pulse 让放射线缓旋呼吸。
- 相机：cam-crash-zoom 用在发射瞬间（配额 2 次）；cam-push-in 缓推英雄面部。
- 转场：trn-wipe-mask（红旗式波动扫过，遮挡件取红色）与 trn-flash-cut（红金色闪，禁纯白）。

## 复刻钥匙

1. 一切沿 15-30° 对角线向右上冲，仰视英雄机位——画面里没有水平线。
2. 苏维埃红 ≥40% 当主角，金黄钴蓝配角，放射圣光是图形不是光学。
3. 石版网纹 15%+纸张黄化+1mm 套印偏移三件套给出年代体温。

## 十二、验收清单

1. 主体沿 15-30° 对角线向右上，无水平静态构图。
2. 红色占比 ≥40%，一眼即红。
3. 人物为仰视英雄机位，无俯视平视。
4. 放射状圣光从主体后方发散。
5. 石版网纹 15% + 纸张黄化 + 1mm 套印偏移三者齐全。
6. 楔形/箭头形状语言在场。
7. 零写实光影、零渐变、零照片质感。
8. 五色之外无新色。
9. 图内无 AI 文字。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-psychedelic',
    name: '六十年代迷幻',
    nameEn: '1960s Psychedelic Poster',
    category: '设计流派',
    description: '1966-68 旧金山 Fillmore 海报：等明度互补色对撞到眼睛发麻，液态熔化的文字填满负空间。本身就是一堂视觉神经科学课。',
    suitableFor: '神经科学、知觉与错觉、意识研究、声学与音乐',
    palette: {
      bg: '#2E004F',
      primary: '#FF5E00',
      secondary: '#FF2E9A',
      accent: ['#00E5C7', '#FFD400'],
    },
    fonts: { display: '自绘液态变形黑体（笔画首尾膨大）', body: '思源黑体 / Noto Sans SC' },
    mood: ['迷幻', '振动', '熔化', '知觉实验'],
    forbidden: [
      '黑色描边（振动全靠色彩相邻，黑线会杀死振动）',
      '相邻色不等明度（等明度高饱和互补才会振动）',
      '文字工整易读（可读性必须让位于图案性）',
      '留白（负空间必须被图案与文字填满）',
      '写实光影与摄影元素',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '慢速融化：sine.inOut 长周期，一切在液态蠕动，无急停',
      entranceStyle: 'ent-blur-focus 从色彩振动中显形 + ent-mask-reveal 同心环放射展开',
      transitionStyle: 'trn-defocus-dissolve 液态叠化为主；高潮用 trn-flash-cut（洋红色闪）',
      notes: 'amb-float-drift 让轮廓持续液化蠕动（周期 6-8s）；呼吸式缩放 amb-breathing 放宽到 ±4%；禁硬切与直线运动',
    },
    mediumClaim: '1967 San Francisco psychedelic screen print concert poster',
    texture: {
      heroTexture: '丝网平涂（无颗粒）',
      secondary: ['0.5mm 套印错位造成的彩边'],
      grainLevel: 0,
      grainPromptWord: 'clean flat screen print ink',
      edgeQuality: 'flowing liquefied contours, no straight lines',
      agingLevel: 'new',
    },
    lighting: {
      model: '无光影；发光是错觉——靠等明度互补色相邻制造视觉振动',
      shadow: '无阴影层；深浅全部由色相对撞承担',
      gradeName: 'vibrating complementary',
    },
    eraArtifacts: ['0.5mm 套印错位彩边', '丝网实色平涂', 'Art Nouveau 式长发波浪线'],
    promptKit: {
      styleSuffix:
        '1960s San Francisco psychedelic concert poster, Fillmore poster style, melting liquid lettering shapes filling every inch of negative space like lava, vibrating complementary colors at equal brightness, saturated hot orange against electric turquoise with magenta and lemon yellow on deep violet, art nouveau flowing hair curves and concentric radiating rings, flat screen print inks with slight 0.5mm registration fringe, optical buzz where colors meet, no black outlines, hypnotic ornamental density, every contour liquefied and flowing',
      negativePrompt:
        'no black outlines, no empty negative space, no photorealism, no straight geometric lines, no muted colors, no realistic lighting, no drop shadows, no 3d render, no legible clean typography, no watermark',
      paletteLine:
        'limited palette of deep violet (#2E004F), blazing orange (#FF5E00), electric turquoise (#00E5C7), hot magenta (#FF2E9A), lemon yellow (#FFD400)',
      bannedWords: ['minimal', 'clean', 'muted', 'outline'],
    },
    rendering: {
      cssVars: {
        '--bg': '#2E004F',
        '--primary': '#FF5E00',
        '--secondary': '#FF2E9A',
        '--accent': '#00E5C7',
        '--accent-2': '#FFD400',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '迷幻而振动，像一张把眼睛看到发麻的熔化舞厅海报',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'hypnotic ornamental density, optical buzz where colors meet, liquefied flowing contours',
    },
    temperature: {
      axis: 'mixed',
      register: 'complementary-clash',
      kelvinHint: '',
      promptWords: 'blazing orange clashing against electric turquoise on deep violet at equal brightness',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'freshly screen-printed poster',
      imperfection: '0.5mm registration fringe only, zero grain (grainLevel 0), brand-new print',
      promptWords: 'clean flat screen print inks with slight 0.5mm registration fringe',
    },
    referenceAnchors: [
      { term: 'Fillmore psychedelic concert poster', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成乐队名液态字母与人脸长发母题，需 no text 并声明主体' },
      { term: 'Wes Wilson melting lettering', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '会把一切轮廓拉向熔化字形，图解镜头需保留主体可辨识度' },
    ],
    lightingScript: {
      keySource: 'none: optical vibration instead of light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadow layer, depth carried entirely by hue collision',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'equal-brightness complementary vibration, zero value contrast',
      promptLine: 'no lighting at all, glow is an illusion from equal-brightness complementary colors meeting edge to edge',
    },
    feelLexicon: [
      { feel: '视网膜振动', channel: 'color', promptPhrase: 'vibrating complementary colors at equal brightness buzzing at every boundary', avoidWords: ['muted colors', 'value contrast'] },
      { feel: '液态熔化', channel: 'composition', promptPhrase: 'every contour liquefied and flowing like melting lava lettering', avoidWords: ['straight geometric lines'] },
      { feel: '满版催眠', channel: 'composition', promptPhrase: 'ornamental density filling every inch of negative space', avoidWords: ['minimal', 'empty background'] },
    ],
    negativeDiscipline: [
      { avoid: 'black outlines', insteadSay: 'color fields meeting edge to edge so boundaries vibrate on their own', severity: 'hard' },
      { avoid: 'empty negative space', insteadSay: 'pattern and melting letterforms devouring every gap', severity: 'hard' },
      { avoid: 'unequal brightness neighbors', insteadSay: 'adjacent colors locked to equal brightness high saturation complements', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深紫底、五色等明度互补对撞、零黑描边、满版液化轮廓。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the vibrating complementary palette, liquefied contours and full-bleed density unchanged, change only the central motif。',
    design: `# DESIGN·ds-psychedelic 六十年代迷幻 v1.0

## 一、元信息与定位

- id: ds-psychedelic ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1966-1968 ｜ 地域：旧金山
- 一句话 DNA：互补色对撞到「眼睛发麻」的知觉实验，文字熔化成图案。
- 适用：神经科学、知觉与错觉、意识研究、化学史（致幻剂研究）、声学与音乐。
- 不适用：需要清晰图表的数据叙事、严肃权威口吻、儿童内容。

## 二、参考源流

- 1966-1968 旧金山 Fillmore/Avalon 舞厅海报；Wes Wilson 的熔化字体。
- Victor Moscoso 的振动色理论（师承 Josef Albers 的色彩互动学）。
- 人工对照基准：Wilson 的 Fillmore 系列、Moscoso 的 Neon Rose 系列、Grateful Dead 海报。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #2E004F | deep violet | 约 30% |
| 主色 | #FF5E00 | blazing orange | 约 25% |
| 次色 | #FF2E9A | hot magenta | 约 20% |
| 强调-绿松 | #00E5C7 | electric turquoise | 约 15% |
| 强调-黄 | #FFD400 | lemon yellow | 约 10% |

- 振动的秘诀：相邻色必须「等明度、高饱和、互补」——明度一拉开振动就死。
- 无冷暖体系，纯对撞；渐变政策：禁平滑渐变，色与色硬相邻。

## 四、光线模型

- 光照模型：无光影。发光是错觉——等明度互补色相邻时人眼自动产生「振动发光」。
- 阴影规则：无阴影层，深浅全部由色相对撞承担。
- 调色风格名：vibrating complementary。禁一切真实光效。

## 五、质感与瑕疵参数

- 主纹理：丝网实色平涂，无颗粒（grainLevel 0，prompt 词 clean flat screen print ink）。
- 伪影清单：0.5mm 套印错位形成的细彩边（唯一合法瑕疵）。
- 边缘品质：flowing liquefied contours——画面里不存在直线。
- 做旧等级：new（海报是崭新贴出来的）。

## 六、形状与线条

- 形状基元：液化流动的轮廓、Art Nouveau 式长发波浪线、同心环放射。
- 文字即插画：字母膨胀熔化互相咬合，填满一切负空间。
- 描边：禁黑色描边；色块边界就是形状边界。
- 负空间政策：不存在负空间——空隙必须被图案吃掉。

## 七、材质媒介宣称

- mediumClaim（逐字）：1967 San Francisco psychedelic screen print concert poster
- 材质隐喻：声音=同心环；意识=熔化流动；能量=互补色振动边界。
- 表面处理：丝网平涂 matte。

## 八、构图与版式

- 满版构图：图案与文字填满画面，密度即风格。
- 视觉动线沿波浪曲线蛇形游走，无网格。
- 同心环放射可做画面骨架；字幕安全区底部 12%（字幕条需加深色衬底保证可读）。
- 缩略图判定：远看是一团振动的色彩漩涡，近看才辨认出形。

## 九、字体与图文政策

- display：自绘曲线变形黑体——笔画首尾膨大、行间互相咬合（拉丁参考 Wes Wilson 熔化字）。
- body：思源黑体（仅用于渲染层字幕，画内无正文）。
- 图内文字政策：画内文字是图案不是信息；真正要读的信息由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  1960s San Francisco psychedelic concert poster, Fillmore poster style, melting liquid lettering shapes filling every inch of negative space like lava, vibrating complementary colors at equal brightness, saturated hot orange against electric turquoise with magenta and lemon yellow on deep violet, art nouveau flowing hair curves and concentric radiating rings, flat screen print inks with slight 0.5mm registration fringe, optical buzz where colors meet, no black outlines, hypnotic ornamental density, every contour liquefied and flowing
- 负面内联：no black outlines, no empty negative space, no photorealism, no straight geometric lines, no muted colors, no realistic lighting, no drop shadows, no 3d render, no legible clean typography, no watermark
- 色板行：limited palette of deep violet (#2E004F), blazing orange (#FF5E00), electric turquoise (#00E5C7), hot magenta (#FF2E9A), lemon yellow (#FFD400)
- 示例·远景：A whole visual cortex imagined as a swirling poster of concentric rings and melting neuron branches, 加 styleSuffix。
- 示例·中景：An ear transforming into liquid sound waves that fill the frame with vibrating curves, 加 styleSuffix。
- 示例·特写：Close-up of two complementary color fields meeting in a buzzing liquid boundary, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：慢速融化（sine.inOut 长周期），一切在液态蠕动，无急停无直线。
- 入场：ent-blur-focus（从色彩振动中显形）+ ent-mask-reveal（同心环放射展开）。
- 保活：amb-float-drift 让轮廓持续液化蠕动（周期 6-8s）；amb-breathing 呼吸放宽到 ±4%。
- 强调：emp-highlight-sweep 沿曲线扫过；色相循环只在高潮段用一次。
- 转场：trn-defocus-dissolve 液态叠化为主食；高潮用 trn-flash-cut（洋红闪，禁纯白）；禁 trn-hard-cut。

## 复刻钥匙

1. 相邻色等明度高饱和互补——边界自己「嗡嗡振动」，明度一拉开就死。
2. 一切轮廓液态熔化无直线，文字膨胀咬合成图案吃掉全部负空间。
3. 零黑描边零光影零颗粒，唯一瑕疵是 0.5mm 套印彩边。

## 十二、验收清单

1. 相邻色等明度高饱和互补，边界产生振动感（缩略图仍在「嗡嗡响」）。
2. 无黑色描边，一处即废。
3. 负空间被文字图案填满，无大片空白。
4. 一切轮廓液化流动，找不到直线。
5. 套印彩边 ≤0.5mm 且均匀。
6. 无渐变、无光影、无照片。
7. 同心环或波浪线骨架在场。
8. 画内文字是图案（难读即对），信息文字在渲染层。
9. 五色之外无新色。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-midcentury-corp',
    name: '中古企业现代主义',
    nameEn: 'Mid-century Corporate Modernism',
    category: '设计流派',
    description: '1975 NASA 手册 × IBM × Braun 的 VI 系统美学：每个元素都像经过质检出厂，编号、规格线、单强调色。适合「工程如何被管理」的可信叙事。',
    suitableFor: '航天工程、工业设计、计算机史、标准化与质量控制、系统工程',
    palette: {
      bg: '#EDEDE8',
      primary: '#1A1A1A',
      secondary: '#8E8E88',
      accent: ['#FC3D21', '#1F70C1'],
    },
    fonts: { display: '思源黑体 Light / Helvetica', body: '思源黑体 Light / Univers' },
    mood: ['系统', '冷静', '质检出厂', '手册感'],
    forbidden: [
      '缺少编号与规格线（元素必须像手册插页）',
      '双强调色同屏平权（单强调色纪律，红蓝不同屏抗衡）',
      '线条粗细不等或尖角（等宽圆角如 worm logo）',
      '装饰性元素与拟物质感',
      '高饱和满版色块（灰阶体系是基调）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '机械滑轨式精准：power2.inOut 平移，幻灯片咔哒定格，零弹性',
      entranceStyle: 'ent-draw-on logo 线条逐笔书写（等宽圆角线）+ ent-slide-fade 滑轨平移入位',
      transitionStyle: 'trn-hard-cut 幻灯片咔哒切换 + trn-push 手册翻页',
      notes: '编号与标注用 ent-text-cascade 打字机式合法；dat-number-roll 做倒计时翻牌；禁过冲、禁手绘抖动、禁粒子',
    },
    mediumClaim: '1975 NASA graphics standards manual page, offset print on coated paper',
    texture: {
      heroTexture: '涂布纸微光',
      secondary: ['70s 柯达反转片褪色照片插图（青偏 5%）', '细颗粒 8%（仅照片内）'],
      grainLevel: 1,
      grainPromptWord: 'faint coated-paper grain with faded Kodachrome photo inserts',
      edgeQuality: 'uniform rounded single-stroke lines',
      agingLevel: 'lightly worn',
    },
    lighting: {
      model: '产品摄影式柔光箱光：单一方向，均匀漫射（仅照片插图内）；图形层无光影',
      shadow: '照片内浅灰投影；图形层零投影',
      gradeName: 'faded Kodachrome corporate',
    },
    eraArtifacts: ['柯达反转片褪色（青偏 5%）', '手册页边规格线与编号', '涂布纸微光'],
    promptKit: {
      styleSuffix:
        '1975 NASA graphics standards manual aesthetic, minimal mid-century corporate modernism, single-stroke rounded logotype lines of uniform width, precise measurement marks and figure numbers like Fig 3.1, light warm gray coated paper background, disciplined grayscale system with one red accent, small faded Kodachrome photo inserts with slight cyan shift, Helvetica-style annotations with generous white space, technical manual page layout with registration rules, everything looking quality-inspected and factory-issued, flat print no decoration',
      negativePrompt:
        'no decorative ornament, no gradients, no drop shadows on graphics, no saturated full-bleed colors, no hand-drawn wobble, no photorealistic render, no 3d, no grunge, no skeuomorphism, no watermark, no text',
      paletteLine:
        'limited palette of warm light gray (#EDEDE8), near black (#1A1A1A), instrument gray (#8E8E88), NASA red (#FC3D21), IBM blue (#1F70C1)',
      bannedWords: ['decorative', 'vibrant', 'grunge', 'skeuomorphic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDEDE8',
        '--primary': '#1A1A1A',
        '--secondary': '#8E8E88',
        '--accent': '#FC3D21',
        '--accent-2': '#1F70C1',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '冷静而系统，像一页每个元素都通过质检出厂的 NASA 手册插页',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'factory-issued precision, disciplined manual page layout, generous engineered white space',
    },
    temperature: {
      axis: 'neutral',
      register: 'instrument-gray-neutral',
      kelvinHint: '',
      promptWords: 'warm light gray coated paper with grayscale system and one red accent',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'coated manual paper',
      imperfection: 'faint coated-paper sheen; photo inserts only: 8% grain and 5% cyan-shifted Kodachrome fade',
      promptWords: 'faint coated-paper grain with faded Kodachrome photo inserts',
    },
    referenceAnchors: [
      { term: '1975 NASA Graphics Standards Manual', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成 worm 字标与英文规格标注，需 no text 由渲染层补编号' },
      { term: 'Paul Rand IBM identity system', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '可能引入条纹字标母题与蓝色平权，需单强调色纪律压制' },
    ],
    lightingScript: {
      keySource: 'softbox product light (photo inserts only)',
      direction: 'single direction, even diffuse',
      quality: 'soft',
      fillAndShadow: 'light gray shadow inside photos, zero shadow on graphic layer',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'low, instrument-calm grayscale',
      promptLine: 'flat graphic layer with no lighting, photo inserts lit by one soft product softbox with faded Kodachrome cast',
    },
    feelLexicon: [
      { feel: '质检出厂', channel: 'composition', promptPhrase: 'manual page layout with figure numbers, measurement marks and registration rules', avoidWords: ['decorative ornament', 'grunge'] },
      { feel: '等宽圆角纪律', channel: 'composition', promptPhrase: 'single-stroke rounded logotype lines of uniform width', avoidWords: ['variable stroke width', 'sharp corners'] },
      { feel: '克制重音', channel: 'color', promptPhrase: 'disciplined grayscale system with one NASA red accent under 7%', avoidWords: ['saturated full-bleed color', 'two accent colors'] },
    ],
    negativeDiscipline: [
      { avoid: 'decorative ornament and skeuomorphism', insteadSay: 'only numbered figures, measurement marks and uniform single-stroke lines', severity: 'hard' },
      { avoid: 'red and blue accents in the same frame', insteadSay: 'one accent color per frame, red or blue never both', severity: 'hard' },
      { avoid: 'hand-drawn wobble', insteadSay: 'machine-precise uniform rounded strokes as if quality-inspected', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：暖浅灰纸底、灰阶体系+单强调色、等宽圆角单线、Fig 编号规格线。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the manual layout, uniform stroke discipline and single accent rule unchanged, change only the diagrammed subject。',
    design: `# DESIGN·ds-midcentury-corp 中古企业现代主义 v1.0

## 一、元信息与定位

- id: ds-midcentury-corp ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1960s-1980s ｜ 地域：美国/德国
- 一句话 DNA：VI 手册式的系统冷静——每个元素都像经过质检出厂。
- 适用：航天工程、工业设计、计算机史、标准化与质量控制、系统工程。
- 不适用：情绪化故事、儿童内容、需要手工温度或复古怀旧滤镜的题材。

## 二、参考源流

- 1975 NASA Graphics Standards Manual（Danne & Blackburn 的 worm 字标）。
- Paul Rand 的 IBM 视觉系统；Dieter Rams 的 Braun 产品语言（少而更好）。
- 人工对照基准：NASA 手册内页、IBM 条纹标应用规范页、Braun SK4 产品手册。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #EDEDE8 | warm light gray | 约 55% |
| 主色 | #1A1A1A | near black | 约 25% |
| 结构 | #8E8E88 | instrument gray | 约 10% |
| 强调-红 | #FC3D21 | NASA red | ≤7% |
| 强调-蓝 | #1F70C1 | IBM blue | ≤3% |

- 单强调色纪律：一屏只用红或蓝之一做强调，禁两者平权抗衡。
- 冷静中性 + 灰阶体系；渐变政策：禁止。

## 四、光线模型

- 图形层：无光影平面。
- 照片插图层：产品摄影式柔光箱光，单一方向，浅灰投影，70s 反转片褪色（青偏 5%）。
- 调色风格名：faded Kodachrome corporate。

## 五、质感与瑕疵参数

- 主纹理：涂布纸微光（grainLevel 1，prompt 词 faint coated-paper grain with faded Kodachrome photo inserts）。
- 次纹理：照片内部细颗粒 8%；照片边缘规格裁切线。
- 伪影清单：反转片青偏 5% 是唯一「年代滤镜」，图形层保持崭新。
- 边缘品质：uniform rounded single-stroke lines（等宽圆角，像 worm logo 一笔画出）。

## 六、形状与线条

- 形状基元：单线条 logo 化图形——等宽圆角线一笔可画；条纹编号系统。
- 极细规格线（0.5-1px）与标注框是版面骨架。
- 描边：等宽是铁律，粗细变化即违规；端点一律圆头。
- 负空间：大留白小字号，手册页的呼吸感。

## 七、材质媒介宣称

- mediumClaim（逐字）：1975 NASA graphics standards manual page, offset print on coated paper
- 材质隐喻：系统=编号与网格；精密=规格线与刻度；历史证据=褪色反转片插图。
- 表面处理：涂布纸微光，禁高光泽。

## 八、构图与版式

- 手册插页版式：页边距宽、角落页码区、图注带 Fig 编号。
- 图形居版心，规格线从图形延伸到标注；照片插图小而规整。
- 一屏视觉组 ≤4；字幕安全区底部 12%。
- 背景政策：浅暖灰纸面，无场景。

## 九、字体与图文政策

- display：思源黑体 Light（拉丁回退 Helvetica/Univers），小字号大留白。
- body：思源黑体 Light；编号数字用等宽字体（如 Fig 3.1 式）。
- 图内文字政策：默认 no text；编号与标注由渲染层用等宽体叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  1975 NASA graphics standards manual aesthetic, minimal mid-century corporate modernism, single-stroke rounded logotype lines of uniform width, precise measurement marks and figure numbers like Fig 3.1, light warm gray coated paper background, disciplined grayscale system with one red accent, small faded Kodachrome photo inserts with slight cyan shift, Helvetica-style annotations with generous white space, technical manual page layout with registration rules, everything looking quality-inspected and factory-issued, flat print no decoration
- 负面内联：no decorative ornament, no gradients, no drop shadows on graphics, no saturated full-bleed colors, no hand-drawn wobble, no photorealistic render, no 3d, no grunge, no skeuomorphism, no watermark, no text
- 色板行：limited palette of warm light gray (#EDEDE8), near black (#1A1A1A), instrument gray (#8E8E88), NASA red (#FC3D21), IBM blue (#1F70C1)
- 示例·远景：A standards manual double page laying out a rocket program identity with numbered figures, 加 styleSuffix。
- 示例·中景：A single-stroke rounded diagram of a turbine with measurement marks and one red accent line, 加 styleSuffix。
- 示例·特写：Close-up of a logotype curve with registration crosses and a faded Kodachrome photo chip, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：机械滑轨式精准（power2.inOut），幻灯片咔哒定格，零弹性零过冲。
- 入场：ent-draw-on（logo 等宽线逐笔书写，机械语义豁免）+ ent-slide-fade（滑轨平移）。
- 数据：dat-number-roll 倒计时翻牌；dat-bar-grow 过冲为 0；编号标注用 ent-text-cascade。
- 强调：emp-underline-draw（规格线式）与 emp-pulse ≤4%。
- 转场：trn-hard-cut（幻灯片咔哒）与 trn-push（手册翻页）；禁弹跳、粒子、手绘抖动。

## 复刻钥匙

1. 一切元素长得像手册插页：Fig 编号+规格线+标注框，出厂前经过质检。
2. 等宽圆角单线（worm logo 式一笔画）是形状铁律，粗细变化即违规。
3. 灰阶体系+单强调色纪律（红 ≤7% 或蓝 ≤3%，绝不同屏），照片插图带柯达青偏褪色。

## 十二、验收清单

1. 元素像手册插页：带编号、规格线或标注框。
2. 单强调色纪律：一屏红或蓝只取其一。
3. 线条等宽圆角，可想象被一笔画出。
4. 照片插图有反转片褪色（青偏约 5%），图形层无做旧。
5. 灰阶体系主导，强调色 ≤7%。
6. 零装饰、零渐变、零图形层投影。
7. 版面留白 ≥40%，小字号大呼吸。
8. 图内无 AI 文字，编号由渲染层等宽体叠加。
9. 缩略图看起来像「出厂文件」而非海报。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-kamekura-jp',
    name: '日本战后现代主义',
    nameEn: 'Japanese Postwar Modernism',
    category: '设计流派',
    description: '龟仓雄策 1964 东京奥运语法：巨大的日之丸红圆、金色小字、50% 以上的「間」留白。极少元素承载极大能量，东方的静与现代主义的准共存。',
    suitableFor: '体育科学、材料与工艺、日本科技史、极简数学之美',
    palette: {
      bg: '#FBFAF5',
      primary: '#C00A26',
      secondary: '#101010',
      accent: ['#B8912F'],
    },
    fonts: { display: '思源黑体大字+思源宋体小注 / Helvetica', body: '思源宋体 / Noto Serif SC' },
    mood: ['静', '一击必杀', '庄重', '間'],
    forbidden: [
      '红金黑之外再加任何颜色',
      '留白不足 50%（必须「多到不安」才对）',
      '多个视觉母题分权（一个几何母题撑起全画）',
      '装饰性图案与纹理堆叠',
      '倾斜构图（水平垂直严格对齐）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '日式「間」的节奏：长时间静止后一次利落的动，power4.out 干脆收束',
      entranceStyle: 'ent-mask-reveal 圆形缓慢舒展 + ent-rise 庄重升起（過冲 0）',
      transitionStyle: 'trn-hard-cut 硬切黑场（太鼓点式定格）+ trn-match-carry 圆形跨景变身',
      notes: '静止期用 amb-breathing ±1% 极微呼吸防死帧；动作稀少而精准，每镜至多一次主动作；禁连续动作与弹跳',
    },
    mediumClaim: '1964 Tokyo Olympics gravure print poster with deep saturated red ink',
    texture: {
      heroTexture: '凹版印刷厚油墨的湿润感（红色实地饱满无网点）',
      secondary: ['纸白干净无杂质', '黑底高速体育摄影（可选插图层）'],
      grainLevel: 0,
      grainPromptWord: 'rich flawless gravure ink, clean paper',
      edgeQuality: 'perfect geometric edges',
      agingLevel: 'new',
    },
    lighting: {
      model: '无光影平面；若用摄影插图则是高速快门黑底体育摄影（起跑瞬间式）',
      shadow: '零投影',
      gradeName: 'hinomaru red on white',
    },
    eraArtifacts: ['凹版厚油墨湿润感', '红色实地无网点', '黑底高速摄影插图（可选）'],
    promptKit: {
      styleSuffix:
        '1964 Tokyo Olympics poster style, Japanese postwar modernism, one giant rising sun red circle dominating a clean warm white field, small gold accents and black type zone, extreme minimalism with more than half the canvas as ma negative space, deep saturated gravure ink with flawless flat red, strict horizontal and vertical alignment, family-crest-like simplified geometry, dignified stillness and quiet power, optional high-speed sports photography on pure black, no decoration no texture no third color beyond red gold black',
      negativePrompt:
        'no extra colors beyond red gold black, no gradients, no drop shadows, no decorative patterns, no tilted composition, no busy layout, no photorealistic rendering of graphics, no grunge aging, no outlines, no watermark, no text',
      paletteLine:
        'limited palette of warm white (#FBFAF5), vermilion sun red (#C00A26), gold (#B8912F), ink black (#101010)',
      bannedWords: ['busy', 'colorful', 'decorated', 'tilted'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FBFAF5',
        '--primary': '#C00A26',
        '--secondary': '#101010',
        '--accent': '#B8912F',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '静而一击必杀，像一枚巨大红圆悬在留白到不安的白纸上',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'dignified stillness and quiet power, extreme minimalism, one dominant geometric motif',
    },
    temperature: {
      axis: 'warm',
      register: 'warm-white-vermilion',
      kelvinHint: '',
      promptWords: 'clean warm white field carrying one deep vermilion red circle with gold accents',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'thick gravure ink on clean paper',
      imperfection: 'none: flawless flat red, immaculate paper (perfection is the identity)',
      promptWords: 'rich flawless gravure ink with a slight wet sheen, clean paper',
    },
    referenceAnchors: [
      { term: '1964 Tokyo Olympics poster', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成金五环与 TOKYO 1964 字样，需 no text 并按题材剔除奥运符号' },
      { term: 'Yusaku Kamekura', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '会强化居中庄重构图与家纹式简化，可能收窄主体多样性' },
    ],
    lightingScript: {
      keySource: 'none: flat graphic universe',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'zero cast shadows; optional photo inserts are flash-frozen on pure black',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'red-on-white maximal, serene',
      promptLine: 'no lighting on the graphic layer, optional high-speed sports photography frozen by flash on pure black',
    },
    feelLexicon: [
      { feel: '間の不安', channel: 'composition', promptPhrase: 'more than half the canvas as empty ma negative space', avoidWords: ['busy layout', 'filled background'] },
      { feel: '一击必杀', channel: 'composition', promptPhrase: 'one giant flawless red circle dominating the field', avoidWords: ['multiple competing motifs'] },
      { feel: '荣耀细节', channel: 'color', promptPhrase: 'small gold crest accents under five percent against ink black type zone', avoidWords: ['extra colors', 'gradients'] },
    ],
    negativeDiscipline: [
      { avoid: 'any color beyond red gold black', insteadSay: 'strictly vermilion red, gold and ink black on warm white', severity: 'hard' },
      { avoid: 'tilted or busy composition', insteadSay: 'strict horizontal and vertical alignment with one dominant motif', severity: 'hard' },
      { avoid: 'texture and aging effects', insteadSay: 'flawless flat gravure red and immaculate clean paper', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：暖白底 ≥50% 留白、唯一红母题一屏一处、金 ≤5%、水平垂直严格对齐。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the hinomaru red motif, ma negative space and flawless gravure ink unchanged, change only what the circle becomes。',
    design: `# DESIGN·ds-kamekura-jp 日本战后现代主义 v1.0

## 一、元信息与定位

- id: ds-kamekura-jp ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1960s ｜ 地域：日本
- 一句话 DNA：日之丸的现代造形——极少元素承载极大能量，静与准共存。
- 适用：体育科学、材料与工艺、日本科技史、极简数学之美、人体极限。
- 不适用：信息密集的图解叙事、热闹亲子内容、多色彩活泼题材。

## 二、参考源流

- 龟仓雄策（日本平面设计之父）：1964 东京奥运会徽与系列海报。
- 日之丸红圆 + 金五环 + 黑字的三段构成；首例摄影海报（起跑瞬间）。
- 人工对照基准：1964 东京奥运会徽、奥运摄影海报「起跑」、日本设计中心早期作品。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #FBFAF5 | warm white | 约 60% |
| 主色 | #C00A26 | vermilion sun red | 约 25% |
| 结构 | #101010 | ink black | 约 10% |
| 强调 | #B8912F | gold | ≤5% |

- 红色一击必杀：红只出现在唯一的主导母题上，一屏一处。
- 灰 #5A5A5A 仅作注文次级灰使用。红金黑之外禁加色；渐变政策：禁止。

## 四、光线模型

- 光照模型：无光影平面。图形宇宙没有光源。
- 摄影插图（可选）：高速快门黑底体育摄影，主体被闪光定格，背景纯黑。
- 阴影规则：零投影。调色风格名：hinomaru red on white。

## 五、质感与瑕疵参数

- 主纹理：凹版印刷（gravure）厚油墨湿润感——红色实地饱满无网点（grainLevel 0，prompt 词 rich flawless gravure ink, clean paper）。
- 伪影清单：无做旧无瑕疵——本风格的说服力来自「完美实地」。
- 边缘品质：perfect geometric edges；清洁度：immaculate。

## 六、形状与线条

- 形状基元：巨大的正圆（日之丸）是绝对主角；家纹式简化图形做辅助。
- 一个主导性几何母题撑起全画，第二母题不得分权。
- 对齐：水平垂直严格对齐，禁倾斜。
- 负空间：「間」占画面 50% 以上——留白必须多到不安才对。

## 七、材质媒介宣称

- mediumClaim（逐字）：1964 Tokyo Olympics gravure print poster with deep saturated red ink
- 材质隐喻：能量=红圆的体量；荣耀=金色细节；纪律=黑字区块。
- 表面处理：厚油墨微湿润光泽（凹版特征），纸面洁净。

## 八、构图与版式

- 构图：主母题（通常是圆）居中或黄金分割位，四周大片留白。
- 版式三段论：母题 / 金色小字行 / 黑色标题区，层级分明。
- 竖排可用；字距宽松。字幕安全区底部 12%。
- 背景政策：纯暖白，无任何环境。

## 九、字体与图文政策

- display：思源黑体大字 + 思源宋体（明朝体）小注（拉丁回退 Helvetica 金色小字居中）。
- body：思源宋体，字距 +5%。
- 图内文字政策：默认 no text；金色小字与黑标题由渲染层排版。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  1964 Tokyo Olympics poster style, Japanese postwar modernism, one giant rising sun red circle dominating a clean warm white field, small gold accents and black type zone, extreme minimalism with more than half the canvas as ma negative space, deep saturated gravure ink with flawless flat red, strict horizontal and vertical alignment, family-crest-like simplified geometry, dignified stillness and quiet power, optional high-speed sports photography on pure black, no decoration no texture no third color beyond red gold black
- 负面内联：no extra colors beyond red gold black, no gradients, no drop shadows, no decorative patterns, no tilted composition, no busy layout, no photorealistic rendering of graphics, no grunge aging, no outlines, no watermark, no text
- 色板行：limited palette of warm white (#FBFAF5), vermilion sun red (#C00A26), gold (#B8912F), ink black (#101010)
- 示例·远景：A vast white field with one giant red circle rising above a thin gold horizon line, 加 styleSuffix。
- 示例·中景：A materials science poster where a red circle becomes a cross-section of forged steel, 加 styleSuffix。
- 示例·特写：Close-up of the red circle edge meeting white space with a small gold crest mark, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：日式「間」的节奏——长时间静止后一次利落的动（power4.out 干脆收束）。
- 入场：ent-mask-reveal（圆形缓慢舒展）+ ent-rise（庄重升起，过冲 0）。
- 保活：amb-breathing ±1% 极微呼吸防死帧；每镜至多一次主动作，动作稀少而精准。
- 强调：emp-pulse 一次（如太鼓落点）；金色细节可用 amb-glow-pulse 极低幅。
- 转场：trn-hard-cut 硬切黑场（太鼓点式定格）+ trn-match-carry（红圆跨景变身：太阳→秒表→细胞）。

## 复刻钥匙

1. 一个巨大红圆（或单一几何母题）一击必杀撑起全画，第二母题不得分权。
2. 「間」留白 ≥50%，多到不安才对；水平垂直严格对齐零倾斜。
3. 凹版厚油墨完美实地：红无网点、纸无瑕疵、零投影零纹理，红金黑之外无色。

## 十二、验收清单

1. 一个主导几何母题（通常是红圆）撑起全画。
2. 留白 ≥50%，多到不安才合格。
3. 红金黑（加暖白）之外零新色。
4. 红色实地饱满无网点无渐变。
5. 水平垂直严格对齐，无倾斜元素。
6. 零投影、零纹理、零装饰图案。
7. 摄影插图若有，必须是黑底高速定格。
8. 图内无 AI 文字。
9. 缩略图有「一击必杀」的单点冲击力。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-y2k-chrome',
    name: 'Y2K 千禧液态铬',
    nameEn: 'Y2K Chrome Cybercore',
    category: '设计流派',
    description: '1997-2004 千禧未来主义：水银般流动的液态铬、半透明果冻塑料、lens flare。讲 AI、互联网史时自带世纪之交的兴奋与眩晕。',
    suitableFor: '互联网史、AI、虚拟现实、材料科学、软件工程史',
    palette: {
      bg: '#E9EDF2',
      primary: '#B7C0CC',
      secondary: '#2E7CF6',
      accent: ['#FF3DAE', '#B7FF2E'],
    },
    fonts: { display: '方正粗圆+金属渐变外发光 / Eurostile', body: '思源黑体 / Noto Sans SC' },
    mood: ['液态', '眩晕', '旧未来', '兴奋'],
    forbidden: [
      '拉丝金属质感（金属必须是液态的、反射变形的）',
      '缺少半透明果冻元素（塑料感是身份证之一）',
      '画面全无年代暴露物（lens flare 或压缩噪点至少一处）',
      '哑光扁平化处理（一切表面都要流动反光）',
      '暗黑赛博朋克化（Y2K 是银白明亮的）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '液态金属的滑与弹：power2.inOut 表面流动，back.out 果冻回弹',
      entranceStyle: 'ent-pop-scale 果冻弹入 + ent-blur-focus 从高光炫光中显形',
      transitionStyle: 'trn-flash-cut 高光扫过闪切 + trn-zoom-through 穿过水滴 blob',
      notes: 'amb-glow-pulse 挂在高光带上循环扫过表面；blob 用 amb-float-drift 缓慢变形漂浮；3D 字翻转与光斑闪烁是合法点缀',
    },
    mediumClaim: 'glossy CD-ROM era digital render with liquid chrome and jelly plastic',
    texture: {
      heroTexture: '液态金属高光反射（环境映射感）',
      secondary: ['半透明果冻塑料', '轻微 JPEG 压缩伪影 5%'],
      grainLevel: 1,
      grainPromptWord: 'subtle JPEG compression artifacts',
      edgeQuality: 'smooth liquid blob edges with mirror highlights',
      agingLevel: 'new（但带数字时代伪影）',
    },
    lighting: {
      model: '多点镜面高光 + 蓝天白云假环境反射；辉光 bloom 20%',
      shadow: '浅淡冷灰投影；高光永远比阴影抢戏',
      gradeName: 'millennium silver gloss',
    },
    eraArtifacts: ['lens flare 镜头光斑', 'JPEG 压缩伪影 5%', '蓝天白云假反射贴图', '气泡按钮高光带'],
    promptKit: {
      styleSuffix:
        'Y2K aesthetic, millennium retro-futurism, liquid chrome blob shapes with warped mirror reflections of a fake blue sky, translucent jelly plastic elements in hot pink and acid green, cyber blue accents on silver white ground, inflated 3D bubble forms, one lens flare glint, subtle JPEG compression artifacts, glossy CD-ROM era computer graphics, multiple specular highlights sliding across surfaces, bloom glow at 20 percent, playful digital optimism of 1999, no matte flat design no dark cyberpunk',
      negativePrompt:
        'no brushed metal, no matte flat surfaces, no dark cyberpunk mood, no grunge texture, no paper grain, no hand-drawn lines, no photorealistic humans, no muted vintage tones, no black background, no watermark, no text',
      paletteLine:
        'limited palette of silver white (#E9EDF2), chrome silver (#B7C0CC), cyber blue (#2E7CF6), hot pink (#FF3DAE), acid green (#B7FF2E)',
      bannedWords: ['matte', 'brushed metal', 'grunge', 'dystopian'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E9EDF2',
        '--primary': '#B7C0CC',
        '--secondary': '#2E7CF6',
        '--accent': '#FF3DAE',
        '--accent-2': '#B7FF2E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '兴奋而眩晕，像 1999 年 CD-ROM 里流出来的一滴水银',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'playful digital optimism, liquid mirror highlights sliding across surfaces, inflated bubble forms',
    },
    temperature: {
      axis: 'cool',
      register: 'millennium-silver-cool',
      kelvinHint: '',
      promptWords: 'cool silver white ground with cyber blue and electric pink-green sparks',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'liquid chrome and jelly plastic',
      imperfection: 'subtle JPEG compression artifacts 5%, one lens flare, fake sky reflection map',
      promptWords: 'glossy liquid chrome with warped mirror reflections and translucent jelly plastic',
    },
    referenceAnchors: [
      { term: 'Y2K aesthetic', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成 CD 光盘、翻盖手机与铬字 logo，需按题材声明主体' },
      { term: 'iMac G3 translucent plastic', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '可能把果冻元素拉向苹果产品造型与邦迪蓝配色' },
    ],
    lightingScript: {
      keySource: 'multiple specular points with fake blue-sky environment reflection',
      direction: 'highlights sliding across surfaces, no single direction',
      quality: 'hard',
      fillAndShadow: 'pale cool gray shadows, highlights always outshine shadows',
      rim: 'mirror glints along blob edges',
      atmosphere: 'clean',
      contrastRatio: 'bright silver field, bloom glow 20%',
      promptLine: 'multiple specular highlights and a fake blue sky reflected in liquid chrome, bloom glow at 20 percent, one lens flare',
    },
    feelLexicon: [
      { feel: '水银流动', channel: 'surface', promptPhrase: 'liquid chrome blobs with warped mirror reflections deforming across the form', avoidWords: ['brushed metal', 'matte'] },
      { feel: '果冻通透', channel: 'surface', promptPhrase: 'translucent jelly plastic with inner glow and soft internal scattering', avoidWords: ['opaque flat plastic'] },
      { feel: '千禧眩晕', channel: 'composition', promptPhrase: 'inflated 3D bubbles floating over a warped perspective grid', avoidWords: ['dark cyberpunk', 'flat layout'] },
    ],
    negativeDiscipline: [
      { avoid: 'brushed metal texture', insteadSay: 'liquid chrome with warped environment reflections', severity: 'hard' },
      { avoid: 'dark cyberpunk mood', insteadSay: 'bright silver-white optimism of 1999 with candy accents', severity: 'hard' },
      { avoid: 'matte flat surfaces', insteadSay: 'every surface glossy, flowing and reflective', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：银白明亮底、液态铬+果冻塑料双材质、假蓝天反射、年代暴露物一处（lens flare/JPEG 噪点）。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the liquid chrome material, jelly plastic and bright silver field unchanged, change only the object being rendered。',
    design: `# DESIGN·ds-y2k-chrome Y2K 千禧液态铬 v1.0

## 一、元信息与定位

- id: ds-y2k-chrome ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1997-2004（2020s 复兴为 Cybercore）｜ 地域：全球数字文化
- 一句话 DNA：水银般流动的「旧未来」——世纪之交对数字文明的兴奋想象。
- 适用：互联网史、AI、虚拟现实、材料科学（液态金属）、千年虫与软件工程。
- 不适用：自然人文题材、需要纸质温度的内容、暗黑严肃叙事。

## 二、参考源流

- 1997-2004 千禧未来主义：iMac G3 半透明外壳、Matrix 视觉、CD-ROM 光盘文化。
- 2016 年由 CARI（消费美学研究所）命名为 Y2K，2020s 复兴为 Cybercore；含 liquid chrome/acid graphics 变体。
- 人工对照基准：iMac G3 广告、90s 末唱片封面铬字、早期 3D 渲染演示光盘。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #E9EDF2 | silver white | 约 40% |
| 主色 | #B7C0CC | chrome silver | 约 25% |
| 结构 | #2E7CF6 | cyber blue | 约 15% |
| 强调-粉 | #FF3DAE | hot pink | 约 12% |
| 强调-绿 | #B7FF2E | acid green | 约 8% |

- 冷调金属灰阶为体，电光色点射为刺；acid green 是 acid 变体强调，用量最克制。
- 渐变政策：允许且必须——铬面反射本质就是渐变，但必须是「环境映射式」扭曲渐变而非线性色带。

## 四、光线模型

- 光照模型：多点镜面高光 + 蓝天白云假环境反射（铬面里能看到假天空）。
- 辉光：bloom 20%；lens flare 允许且鼓励一处。
- 阴影规则：浅淡冷灰投影；高光永远比阴影抢戏。调色风格名：millennium silver gloss。

## 五、质感与瑕疵参数

- 主纹理：液态金属高光反射（环境映射感），反射必须随形体变形。
- 次纹理：半透明果冻塑料（透光、内散射）；JPEG 压缩伪影 5%（grainLevel 1，prompt 词 subtle JPEG compression artifacts）。
- 伪影清单：lens flare、压缩噪点、假反射贴图——年代暴露物至少保留一处。
- 边缘品质：smooth liquid blob edges；清洁度：showroom digital。

## 六、形状与线条

- 形状基元：水滴状 blob、气泡按钮、翘曲透视网格、3D 挤出圆胖字。
- 拉丝金属边框仅作细节点缀，主体金属必须「液态」。
- 描边：无描边；形体边界由高光与反射定义。
- 负空间：银白底保持明亮通透，禁暗角压迫。

## 七、材质媒介宣称

- mediumClaim（逐字）：glossy CD-ROM era digital render with liquid chrome and jelly plastic
- 材质隐喻：数据=流动水银；界面=果冻气泡按钮；网络=翘曲网格；未来=铬字反光。
- 表面处理：高光泽；每个表面都在流动反光。

## 八、构图与版式

- 构图：中央 blob 主体 + 环绕气泡卫星元素；翘曲网格做空间背景。
- 高光带沿形体排布，视觉动线跟着反光走。
- 一屏发光点 ≤3（lens flare 计入）；字幕安全区底部 12%。
- 背景政策：银白渐变底 + 可选假蓝天反射，禁纯黑。

## 九、字体与图文政策

- display：方正粗圆做金属渐变+外发光（拉丁回退 Eurostile/Handel Gothic 铬渐变填充）。
- body：思源黑体；正文不加发光保证易读。
- 图内文字政策：默认 no text；铬字标题由渲染层做金属渐变效果。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Y2K aesthetic, millennium retro-futurism, liquid chrome blob shapes with warped mirror reflections of a fake blue sky, translucent jelly plastic elements in hot pink and acid green, cyber blue accents on silver white ground, inflated 3D bubble forms, one lens flare glint, subtle JPEG compression artifacts, glossy CD-ROM era computer graphics, multiple specular highlights sliding across surfaces, bloom glow at 20 percent, playful digital optimism of 1999, no matte flat design no dark cyberpunk
- 负面内联：no brushed metal, no matte flat surfaces, no dark cyberpunk mood, no grunge texture, no paper grain, no hand-drawn lines, no photorealistic humans, no muted vintage tones, no black background, no watermark, no text
- 色板行：limited palette of silver white (#E9EDF2), chrome silver (#B7C0CC), cyber blue (#2E7CF6), hot pink (#FF3DAE), acid green (#B7FF2E)
- 示例·远景：A 1999 imagination of the internet as a floating city of chrome blobs and jelly bubbles over a warped grid, 加 styleSuffix。
- 示例·中景：A liquid metal droplet morphing into a computer mouse with a lens flare on its rim, 加 styleSuffix。
- 示例·特写：Extreme close-up of a translucent jelly button with a sliding specular highlight band, 加 styleSuffix。

## 十一、动效人格

- 能量 high；缓动人格：液态金属的滑与弹——power2.inOut 表面流动，back.out 果冻回弹（过冲 8%）。
- 入场：ent-pop-scale（果冻弹入带 squash）+ ent-blur-focus（从高光炫光中显形）。
- 保活：amb-glow-pulse 挂在高光带上循环扫过表面；blob 用 amb-float-drift 缓慢变形漂浮。
- 强调：emp-pulse 配高光同步闪烁；3D 字翻转是合法点缀。
- 转场：trn-flash-cut（高光扫过闪切，闪层用 cyber blue 调亮）+ trn-zoom-through（穿过水滴 blob 进入下一景）。

## 复刻钥匙

1. 金属必须「液态」：铬面反射随形体扭曲、映着假蓝天白云，拉丝纹即废。
2. 半透明果冻塑料元素与银白明亮底同框——Y2K 是亮的，暗黑即赛博朋克跑偏。
3. 年代暴露物至少一处：lens flare/JPEG 压缩噪点/假反射贴图，高光永远盖过阴影。

## 十二、验收清单

1. 金属是「液态」的：反射随形体扭曲变形，无拉丝纹。
2. 至少一个半透明果冻塑料元素在场。
3. 年代暴露物至少一处：lens flare 或 JPEG 压缩噪点。
4. 高光多点且在「流动」，表面不哑光。
5. 背景银白明亮，无纯黑无暗黑情绪。
6. blob/气泡形态主导，无锐利工程直线。
7. acid green 用量最少，仅作点射。
8. 铬面里能读出假天空反射。
9. 图内无 AI 文字。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-frutiger-aero',
    name: 'Frutiger Aero 水色乌托邦',
    nameEn: 'Frutiger Aero',
    category: '设计流派',
    description: '2004-2013 Web 2.0/Aero 时代 UI 美学：光泽玻璃、水珠气泡、蓝天绿草金鱼。科技与自然和解的乐观主义，清洁能源题材的完美滤镜。',
    suitableFor: '生态与水循环、清洁能源、生物多样性、健康科技',
    palette: {
      bg: '#F4FAFD',
      primary: '#0B67B2',
      secondary: '#3D9BE9',
      accent: ['#7BC943', '#F59B23'],
    },
    fonts: { display: '思源黑体+白字柔投影微外发光 / Frutiger', body: '思源黑体 / Segoe UI' },
    mood: ['乐观', '透亮', '清洁', '轻盈'],
    forbidden: [
      '科技表面与自然物不同框（玻璃+草/水/鱼必须同框）',
      '玻璃缺高光带（高光带是玻璃感的命）',
      '浊色与暗调（整体必须高明度）',
      '做旧纹理与颗粒感',
      '尖锐直角与硬边框（一切圆角流线）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '轻盈上升的水性：power2.out 上浮，sine.inOut 涟漪扩散，柔而不弹',
      entranceStyle: 'ent-rise 气泡上浮式入场 + ent-blur-focus 毛玻璃由虚变实',
      transitionStyle: 'trn-wipe-mask 水波纹涟漪扩散换景 + trn-defocus-dissolve 玻璃失焦叠化',
      notes: '气泡与 bokeh 用 amb-float-drift 持续上浮；光带用 amb-glow-pulse 缓慢扫过玻璃面；一切动线向上或向外扩散，禁下坠感',
    },
    mediumClaim: '2007 glossy skeuomorphic UI artwork with aqua glass and nature photography',
    texture: {
      heroTexture: '光泽玻璃按钮（高光带+内阴影）',
      secondary: ['水珠与气泡', 'bokeh 光斑', '绿草微距摄影', '磨砂半透明面板（毛玻璃模糊 20px）'],
      grainLevel: 0,
      grainPromptWord: 'crystal clean glossy surfaces, no grain',
      edgeQuality: 'smooth rounded glassy edges',
      agingLevel: 'new',
    },
    lighting: {
      model: '顶部天光 + 表面镜面高光带；极光式背景渐变；整体过曝 5% 的干净感',
      shadow: '柔和浅淡，被高明度环境稀释',
      gradeName: 'aqua utopia high-key',
    },
    eraArtifacts: ['玻璃按钮高光带', 'bokeh 光斑', '2007 拟物 UI 图标语汇', '毛玻璃模糊面板'],
    promptKit: {
      styleSuffix:
        'Frutiger Aero aesthetic, 2007 skeuomorphic UI era artwork, glossy aqua glass panels with bright specular highlight bands and soft inner shadows, water droplets and rising bubbles, lush green grass macro against clear blue sky, a tropical goldfish accent, frosted translucent glass with 20px blur, bokeh light sparkles, aurora-like clean gradients, overexposed pristine brightness, rounded flowing dividers, utopian harmony of technology and nature, high-key optimism, no grunge no muddy tones no sharp corners',
      negativePrompt:
        'no muddy desaturated colors, no dark moody lighting, no grunge texture, no paper grain, no sharp rectangular edges, no flat matte design, no dystopian mood, no heavy shadows, no vintage aging, no watermark, no text',
      paletteLine:
        'limited palette of sky white (#F4FAFD), aqua blue (#3D9BE9), grass green (#7BC943), deep sea blue (#0B67B2), goldfish orange (#F59B23)',
      bannedWords: ['grunge', 'muddy', 'dark', 'flat matte'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4FAFD',
        '--primary': '#0B67B2',
        '--secondary': '#3D9BE9',
        '--accent': '#7BC943',
        '--accent-2': '#F59B23',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '透亮而乐观，像 2007 年从玻璃屏保里吹出的一串气泡',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'high-key optimism, pristine overexposed brightness, weightless rising bubbles',
    },
    temperature: {
      axis: 'cool',
      register: 'aqua-high-key',
      kelvinHint: '',
      promptWords: 'luminous aqua blues and grass green under sky white, one goldfish orange accent',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'wet aqua glass',
      imperfection: 'none: pristine factory-new, zero grain; era feel carried by skeuomorphic UI language',
      promptWords: 'crystal clean glossy glass with bright specular highlight bands and water droplets',
    },
    referenceAnchors: [
      { term: 'Frutiger Aero', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成 Windows Vista 式壁纸构图与拟物图标，需声明具体主体' },
      { term: 'Windows Aero glass UI', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能引入任务栏/窗口边框等 UI 部件，非界面题材需剔除' },
    ],
    lightingScript: {
      keySource: 'top skylight',
      direction: 'from above, highlight band on upper third of glass',
      quality: 'soft',
      fillAndShadow: 'soft pale shadows diluted by high-key brightness, 5% overexposure',
      rim: 'glassy edge glints',
      atmosphere: 'clean',
      contrastRatio: 'low, luminous high-key',
      promptLine: 'bright top skylight with specular highlight bands on glass, overexposed pristine high-key brightness',
    },
    feelLexicon: [
      { feel: '科技自然和解', channel: 'composition', promptPhrase: 'glossy glass panel sharing the frame with macro grass, water or a goldfish', avoidWords: ['dystopian', 'indoor dark scene'] },
      { feel: '玻璃之命', channel: 'surface', promptPhrase: 'bright specular highlight band across the upper third with soft inner shadow', avoidWords: ['flat matte design'] },
      { feel: '上升轻盈', channel: 'composition', promptPhrase: 'bubbles and bokeh sparkles drifting upward along a diagonal', avoidWords: ['heavy shadows', 'sinking'] },
    ],
    negativeDiscipline: [
      { avoid: 'muddy desaturated colors', insteadSay: 'high-brightness aqua blue and grass green, luminous and clean', severity: 'hard' },
      { avoid: 'sharp rectangular edges', insteadSay: 'rounded flowing dividers and smooth glassy corners', severity: 'hard' },
      { avoid: 'grunge or vintage aging', insteadSay: 'pristine factory-new surfaces with zero grain', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：天光白高明度底、玻璃+自然物同框、高光带+内阴影玻璃语法、金鱼橙 ≤7%。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the aqua glass material, nature pairing and high-key brightness unchanged, change only the scene subject。',
    design: `# DESIGN·ds-frutiger-aero Frutiger Aero 水色乌托邦 v1.0

## 一、元信息与定位

- id: ds-frutiger-aero ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：2004-2013 ｜ 地域：全球消费科技
- 一句话 DNA：科技与自然和解的乐观主义——蓝天绿草金鱼气泡的水色乌托邦。
- 适用：生态与水循环、清洁能源、生物多样性、消费电子史、健康科技。
- 不适用：历史厚重题材、暗黑警示叙事、需要纸质与手工感的内容。

## 二、参考源流

- 2004-2013 Web 2.0 / Windows Aero / Wii 时代 UI 美学；2017 由 CARI 的 Sofi Xian 命名。
- 含玻璃拟态（glassmorphism 前身）质感：光泽按钮、毛玻璃面板、skeuomorphic 图标。
- 人工对照基准：Windows Vista 壁纸与 Aero 界面、2007 前后的饮料广告、任天堂 Wii 频道 UI。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F4FAFD | sky white | 约 35% |
| 主色 | #0B67B2 | deep sea blue | 约 15% |
| 结构 | #3D9BE9 | aqua blue | 约 25% |
| 强调-绿 | #7BC943 | grass green | 约 18% |
| 强调-橙 | #F59B23 | goldfish orange | ≤7% |

- 冷调透亮：高明度中高饱和，蓝绿主导；金鱼橙是唯一暖点缀。
- 渐变政策：允许——极光式干净渐变与玻璃高光渐变是本风格语法；禁浊色渐变。

## 四、光线模型

- 光照模型：顶部天光 + 表面镜面高光带；整体过曝 5% 的干净感。
- 玻璃规则：高光带（顶部 1/3 白色渐变）+ 内阴影，二者共同构成玻璃感。
- 阴影规则：柔和浅淡。调色风格名：aqua utopia high-key。

## 五、质感与瑕疵参数

- 主纹理：光泽玻璃按钮面（grainLevel 0，prompt 词 crystal clean glossy surfaces, no grain）。
- 次纹理：水珠与气泡、bokeh 光斑、绿草微距、毛玻璃模糊 20px 面板。
- 伪影清单：无做旧——这是刚出厂的乌托邦；「年代感」由拟物 UI 语汇本身承担。
- 边缘品质：smooth rounded glassy edges；清洁度：pristine。

## 六、形状与线条

- 形状基元：圆角矩形、正圆气泡、流动的弧形分隔线。
- skeuomorphic 拟物图标语汇：放大镜、水滴、叶片、地球。
- 描边：无硬描边；边界由高光与半透明层定义。
- 负空间：天光白区域保持通透，元素漂浮其中。

## 七、材质媒介宣称

- mediumClaim（逐字）：2007 glossy skeuomorphic UI artwork with aqua glass and nature photography
- 材质隐喻：科技=玻璃面板；生命=草与鱼；能量=光带与气泡；数据=水滴。
- 表面处理：高光泽 + 毛玻璃两档，禁哑光。

## 八、构图与版式

- 身份证构图：科技表面与自然物同框——玻璃面板旁必有草/水/鱼之一。
- 气泡与 bokeh 沿上升对角线分布；地平线（若有）压低，天空占大。
- 一屏玻璃层 ≤2 层；字幕安全区底部 12%。
- 背景政策：天光渐变或绿草微距虚化，禁室内暗景。

## 九、字体与图文政策

- display：思源黑体（拉丁回退 Frutiger/Segoe UI），白字+柔投影+微外发光。
- body：思源黑体（时代原教旨可用微软雅黑）。
- 图内文字政策：默认 no text；白字发光标题由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Frutiger Aero aesthetic, 2007 skeuomorphic UI era artwork, glossy aqua glass panels with bright specular highlight bands and soft inner shadows, water droplets and rising bubbles, lush green grass macro against clear blue sky, a tropical goldfish accent, frosted translucent glass with 20px blur, bokeh light sparkles, aurora-like clean gradients, overexposed pristine brightness, rounded flowing dividers, utopian harmony of technology and nature, high-key optimism, no grunge no muddy tones no sharp corners
- 负面内联：no muddy desaturated colors, no dark moody lighting, no grunge texture, no paper grain, no sharp rectangular edges, no flat matte design, no dystopian mood, no heavy shadows, no vintage aging, no watermark, no text
- 色板行：limited palette of sky white (#F4FAFD), aqua blue (#3D9BE9), grass green (#7BC943), deep sea blue (#0B67B2), goldfish orange (#F59B23)
- 示例·远景：A clean energy utopia of glass wind turbines rising from macro grass under a bubble-filled sky, 加 styleSuffix。
- 示例·中景：A glossy glass water-cycle panel floating above a pond with one goldfish beneath, 加 styleSuffix。
- 示例·特写：Extreme close-up of a water droplet on a glass button edge with bokeh sparkles behind, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：轻盈上升的水性——power2.out 上浮、sine.inOut 涟漪扩散，柔而不弹。
- 入场：ent-rise（气泡上浮式）+ ent-blur-focus（毛玻璃由虚变实）。
- 保活：气泡与 bokeh 用 amb-float-drift 持续上浮（周期 6-8s）；光带用 amb-glow-pulse 缓慢扫过玻璃。
- 强调：emp-pulse 配光带同步；emp-highlight-sweep 做玻璃反光扫过。
- 转场：trn-wipe-mask（水波涟漪扩散换景）+ trn-defocus-dissolve（玻璃失焦）；一切动线向上或向外，禁下坠。

## 复刻钥匙

1. 科技表面与自然物必须同框：玻璃面板旁一定有草/水/金鱼之一。
2. 玻璃感=顶部 1/3 高光带+内阴影，缺高光带玻璃就死。
3. 高明度过曝 5% 的水色乌托邦：零颗粒零做旧零直角，一切圆角流线向上漂。

## 十二、验收清单

1. 科技表面与自然物同框：玻璃+草/水/鱼至少一组。
2. 玻璃有完整高光带+内阴影，玻璃感成立。
3. 整体高明度，直方图重心偏亮，无浊色。
4. 气泡或水珠元素在场。
5. 圆角流线贯穿，无尖锐直角。
6. 渐变干净透亮（极光式），无脏渐变。
7. 零做旧、零颗粒、零暗黑情绪。
8. 橙色点缀 ≤7%，蓝绿主导。
9. 图内无 AI 文字。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-synthwave-outrun',
    name: '合成波霓虹',
    nameEn: 'Synthwave Outrun',
    category: '设计流派',
    description: '1986《Out Run》与 80s 科幻片的霓虹地平线：单点透视网格、条纹落日、CRT 扫描线。讲宇宙、时间、计算机图形史时自带浪漫引力。',
    suitableFor: '天文、相对论与时间、计算机图形学史、声学、赛博安全',
    palette: {
      bg: '#1A0B33',
      primary: '#FF2975',
      secondary: '#7A2EFF',
      accent: ['#00F0FF', '#FF9E1F'],
    },
    fonts: { display: '汉仪综艺体斜体+霓虹双层描边 / Eurostile', body: '思源黑体 / Noto Sans SC' },
    mood: ['霓虹', '巡航', '浪漫', '永夜'],
    forbidden: [
      '透视网格与条纹太阳双双缺席（二选一必有其一）',
      '亮色不发光（所有霓虹色必须带 bloom）',
      '无扫描线/VHS 伪影（年代锁定不能省）',
      '日光与浅色背景（这是永恒之夜）',
      '写实照片材质',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '匀速巡航+节拍重音：网格匀速前冲（机械豁免），重拍用 expo.out 甩入',
      entranceStyle: 'ent-slide-fade 从地平线升起 + ent-draw-on 线框山脉描画',
      transitionStyle: 'trn-flash-cut 霓虹闪切（洋红/电青）+ cam-whip-pan 甩镜跳跃',
      notes: '网格向镜头无限前冲用匀速循环（巡航语义豁免）；霓虹灯用 amb-glow-pulse flicker；扫描线常驻滚动；重手法配额甩镜/闪切各 ≤2 次',
    },
    mediumClaim: '1980s outrun synthwave poster, neon airbrush on black with CRT afterglow',
    texture: {
      heroTexture: 'CRT 扫描线（3px 间隔）',
      secondary: ['VHS 色偏（RGB 错位 2px）', '辉光 bloom 30%', '颗粒 10%'],
      grainLevel: 2,
      grainPromptWord: 'visible analog grain with scanlines',
      edgeQuality: 'sharp neon-outlined silhouettes',
      agingLevel: 'worn VHS tape',
    },
    lighting: {
      model: '一切线条自发光；地平线逆光；条纹落日是横向切片渐变（黄→洋红）',
      shadow: '剪影即暗部；地面网格间是纯暗',
      gradeName: 'neon night drive',
    },
    eraArtifacts: ['CRT 扫描线 3px 间隔', 'VHS 色偏 RGB 错位 2px', 'bloom 辉光 30%', '80s 铬字斜体'],
    promptKit: {
      styleSuffix:
        'synthwave outrun aesthetic, 1980s retro-futurist night, neon perspective grid rolling toward the horizon, striped retro sun banded from yellow to magenta, wireframe mountains and palm silhouettes, glowing cyan and hot pink lines on deep purple night sky, electric violet haze, chrome script title zone, CRT scanlines at 3px spacing and VHS chromatic aberration of 2px, bloom glow on every bright edge, visible analog grain, cruising one-point perspective, eternal sunset romance, no daylight no photorealism',
      negativePrompt:
        'no daylight, no white background, no photorealism, no paper texture, no matte flat design without glow, no third fluorescent color, no realistic clouds, no modern minimal ui, no soft pastel palette, no watermark, no text',
      paletteLine:
        'limited palette of deep purple night (#1A0B33), neon magenta (#FF2975), electric cyan (#00F0FF), sunset orange (#FF9E1F), electric violet (#7A2EFF)',
      bannedWords: ['daylight', 'pastel', 'photorealistic', 'minimal'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1A0B33',
        '--primary': '#FF2975',
        '--secondary': '#7A2EFF',
        '--accent': '#00F0FF',
        '--accent-2': '#FF9E1F',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '浪漫而永夜，像在霓虹网格公路上朝一颗条纹落日匀速巡航',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'eternal sunset romance, cruising one-point perspective, bloom glow on every bright edge',
    },
    temperature: {
      axis: 'mixed',
      register: 'neon-night-clash',
      kelvinHint: '',
      promptWords: 'cold purple night pierced by hot magenta and cyan neon with one warm striped sun',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'CRT phosphor glass',
      imperfection: 'CRT scanlines at 3px, VHS chromatic aberration 2px, analog grain 10%',
      promptWords: 'visible analog grain with scanlines and VHS chromatic fringe, neon airbrush on black',
    },
    referenceAnchors: [
      { term: 'Out Run arcade aesthetic', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成跑车与公路巡航场景，非驾驶题材需声明主体' },
      { term: '1980s airbrushed sci-fi movie poster', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能引入人物海报排版与铬字标题区，需 no text' },
    ],
    lightingScript: {
      keySource: 'self-luminous neon lines',
      direction: 'backlight from horizon sun',
      quality: 'hard',
      fillAndShadow: 'silhouettes as darkness, pure dark between grid lines',
      rim: 'neon double outline, inner white outer color',
      atmosphere: 'haze',
      contrastRatio: '70% darkness so light stays precious',
      promptLine: 'every line self-luminous with bloom, horizon backlight through electric violet haze, silhouettes carry the dark',
    },
    feelLexicon: [
      { feel: '巡航引力', channel: 'composition', promptPhrase: 'neon perspective grid rolling toward a striped horizon sun', avoidWords: ['daylight', 'static flat ground'] },
      { feel: '霓虹自发光', channel: 'color', promptPhrase: 'glowing cyan and hot pink lines with bloom on deep purple night', avoidWords: ['matte lines without glow', 'pastel'] },
      { feel: '录像带记忆', channel: 'surface', promptPhrase: 'CRT scanlines with VHS chromatic aberration fringe', avoidWords: ['clean digital render'] },
    ],
    negativeDiscipline: [
      { avoid: 'daylight and white backgrounds', insteadSay: 'eternal deep purple night with a striped sunset at the horizon', severity: 'hard' },
      { avoid: 'bright colors without glow', insteadSay: 'every neon line blooming with light, glow radius generous', severity: 'hard' },
      { avoid: 'deleting all era artifacts', insteadSay: 'keep scanlines or VHS chromatic aberration, at least one', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：紫夜底 ~50%、透视网格或条纹太阳至少其一、霓虹双层描边、扫描线/VHS 伪影至少一项。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the neon grid, striped sun and VHS artifacts unchanged, change only the subject on the horizon。',
    design: `# DESIGN·ds-synthwave-outrun 合成波霓虹 v1.0

## 一、元信息与定位

- id: ds-synthwave-outrun ｜ 版本 1.0 ｜ 家族：设计流派 ｜ 年代：1980s 语法 × 2000s 末确立 ｜ 地域：法国电子乐场景/全球
- 一句话 DNA：永不日落的霓虹地平线，匀速巡航的浪漫引力。
- 适用：天文、相对论与时间、计算机图形学史、合成器与声学、赛博安全。
- 不适用：日间自然题材、纸质人文叙事、需要中立学术口吻的内容。

## 二、参考源流

- 1986 世嘉《Out Run》街机与 80s 科幻电影海报；2000s 末法国电子乐场景确立视觉。
- 蒸汽波 vaporwave 是其粉青变体（罗马柱/Win95 元素），本预设不混入。
- 人工对照基准：Out Run 街机封绘、Kavinsky 专辑封面、80s 航空喷绘海报。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #1A0B33 | deep purple night | 约 50% |
| 主色 | #FF2975 | neon magenta | 约 18% |
| 结构 | #7A2EFF | electric violet | 约 12% |
| 强调-青 | #00F0FF | electric cyan | 约 12% |
| 强调-橙 | #FF9E1F | sunset orange | 约 8% |

- 冷底暖日：紫夜是底，条纹落日的橙黄是唯一暖源。
- 黑底上霓虹全饱和；渐变政策：仅允许条纹落日的横向切片渐变与辉光径向渐变。

## 四、光线模型

- 光照模型：一切线条自发光——霓虹是光源本身；地平线逆光。
- 条纹落日：横向切片渐变黄→洋红，切片间隙露出夜空。
- 阴影规则：剪影即暗部。调色风格名：neon night drive。禁日光。

## 五、质感与瑕疵参数

- 主纹理：CRT 扫描线 3px 间隔（grainLevel 2，prompt 词 visible analog grain with scanlines）。
- 次纹理：VHS 色偏（RGB 错位 2px）、辉光 bloom 30%、颗粒 10%。
- 伪影清单：扫描线 + VHS 色偏至少保留一项锁定年代，全删即穿帮。
- 边缘品质：sharp neon-outlined silhouettes；做旧等级：worn VHS tape。

## 六、形状与线条

- 形状基元：单点透视无限网格地面、线框山脉、棕榈剪影、三角面几何。
- 网格线等宽发光（2-3px 描边+外发光）；山脉用线框或剪影两种处理。
- 描边：霓虹双层描边（内白外彩）是标题与主体的默认语法。
- 负空间：紫夜大面积沉暗——70% 画面在暗里，光才值钱。

## 七、材质媒介宣称

- mediumClaim（逐字）：1980s outrun synthwave poster, neon airbrush on black with CRT afterglow
- 材质隐喻：时间=无限网格；能量=霓虹描边；记忆=VHS 伪影；速度=地平线前冲。
- 表面处理：黑丝绒底 + 自发光线条；铬面质感只给标题字。

## 八、构图与版式

- 一点透视构图：网格地面汇聚向地平线，主体立于消失点上方。
- 地平线在画面下 1/3 处；条纹太阳压地平线居中或偏侧。
- 同屏发光元素 ≤3 处：主角、地平线、一处点缀；字幕安全区底部 12%（网格线在安全区内淡出）。
- 背景政策：紫夜+稀疏星点成簇，禁满天均匀星。

## 九、字体与图文政策

- display：汉仪综艺体斜体+霓虹双层描边（内白外洋红；拉丁回退 Eurostile/铬渐变 script）。
- body：思源黑体，正文不发光。
- 图内文字政策：默认 no text；铬字与霓虹标题由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  synthwave outrun aesthetic, 1980s retro-futurist night, neon perspective grid rolling toward the horizon, striped retro sun banded from yellow to magenta, wireframe mountains and palm silhouettes, glowing cyan and hot pink lines on deep purple night sky, electric violet haze, chrome script title zone, CRT scanlines at 3px spacing and VHS chromatic aberration of 2px, bloom glow on every bright edge, visible analog grain, cruising one-point perspective, eternal sunset romance, no daylight no photorealism
- 负面内联：no daylight, no white background, no photorealism, no paper texture, no matte flat design without glow, no third fluorescent color, no realistic clouds, no modern minimal ui, no soft pastel palette, no watermark, no text
- 色板行：limited palette of deep purple night (#1A0B33), neon magenta (#FF2975), electric cyan (#00F0FF), sunset orange (#FF9E1F), electric violet (#7A2EFF)
- 示例·远景：A relativity lesson staged as an endless neon grid bending around a striped sun at the horizon, 加 styleSuffix。
- 示例·中景：A wireframe planet rising between palm silhouettes with cyan orbital rings, 加 styleSuffix。
- 示例·特写：Close-up of a glowing grid intersection with VHS chromatic fringe and scanlines, 加 styleSuffix。

## 十一、动效人格

- 能量 high；缓动人格：匀速巡航+节拍重音——网格匀速前冲（巡航语义豁免匀速禁令），重拍用 expo.out 甩入。
- 入场：ent-slide-fade（标题从地平线升起）+ ent-draw-on（线框山脉描画）。
- 保活：霓虹灯用 amb-glow-pulse flicker（呼吸 ±10%）；扫描线常驻滚动；星点错峰闪烁。
- 强调：emp-pulse 配辉光联动；txt-keyword-pop 换霓虹色。
- 转场：trn-flash-cut（洋红/电青闪，禁纯白）+ cam-whip-pan 甩镜跳跃；重手法各 ≤2 次。

## 复刻钥匙

1. 单点透视霓虹网格冲向地平线 or 黄→洋红条纹落日，二者至少其一。
2. 一切亮线自发光带 bloom，70% 画面沉在紫夜里——暗多光才值钱。
3. CRT 扫描线 3px/VHS RGB 错位 2px 至少留一项锁年代，全删即穿帮。

## 十二、验收清单

1. 透视网格与条纹太阳至少其一在场。
2. 所有亮色带 bloom 发光，无哑光霓虹。
3. 扫描线或 VHS 色偏至少一项可见。
4. 画面 70% 沉在暗里，发光点 ≤3 处。
5. 紫夜底色，无日光无浅底。
6. 粉/青之外无第三荧光色。
7. 地平线在下 1/3，一点透视成立。
8. 星点成簇分布，非均匀撒点。
9. 图内无 AI 文字。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-harper-nature',
    name: 'Harper 极简自然',
    nameEn: 'Harper Minimal Realism',
    category: '插画传统',
    description: 'Charley Harper 式的中古自然插画：把生物压缩成几何却更「像」——不数羽毛只数翅膀。硬边丝网平涂，生物科普的天选风格。',
    suitableFor: '鸟类与野生动物、生态链、昆虫、生物多样性',
    palette: {
      bg: '#F6EFDC',
      primary: '#2B2B26',
      secondary: '#2E7F7A',
      accent: ['#E4572E', '#E3A72F'],
    },
    fonts: { display: '思源黑体标题+思源宋体小注 / 小号衬线', body: '思源宋体 / Noto Serif SC' },
    mood: ['机智', '精确', '提纯', '博物馆'],
    forbidden: [
      '渐变与柔和羽化（硬边平涂零羽化）',
      '写实羽毛与毛发细节（几何化是本体）',
      '丢失物种识别特征（喙角度/尾形/斑纹拓扑必须保留）',
      '每图超过 6 色',
      '杂乱构图（要像生态标本盒一样有序）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '剪纸的分段定格：power3.out 整体平移，头先转身体后跟，克制而俏皮',
      entranceStyle: 'ent-slide-fade 剪纸式整体平移入场 + ent-pop-scale（小动物轻弹现身）',
      transitionStyle: 'trn-push 标本盒推移换格 + trn-match-carry（圆形鸟身跨景变太阳）',
      notes: '眨眼与啄食用两帧切换（程式化动画）；cho-stagger-list 让鸟群错峰列队；禁柔体形变与写实运动模糊',
    },
    mediumClaim: 'mid-century hard-edge serigraph screen print on cream paper',
    texture: {
      heroTexture: '丝网印刷平涂（硬边零羽化）',
      secondary: ['纸纹 8%', '同色内细密平行线做羽毛/鳞片纹理'],
      grainLevel: 1,
      grainPromptWord: 'subtle cream paper grain',
      edgeQuality: 'hard crisp serigraph edges',
      agingLevel: 'lightly worn',
    },
    lighting: {
      model: '无光影；体积用色块分割暗示（腹白背深）',
      shadow: '无投影；地面接触用一条细色块线示意',
      gradeName: 'flat serigraph nature',
    },
    eraArtifacts: ['丝网平涂纸纹 8%', '细平行线纹理（羽毛/鳞片）', '中古自然读物版式感'],
    promptKit: {
      styleSuffix:
        'Charley Harper minimal realism style, mid-century nature illustration, wildlife reduced to flat geometric shapes, a bird built from precise circles and triangles keeping its true beak angle and tail silhouette, limited palette of teal orange mustard and charcoal on cream, hard-edge serigraph screen print with zero gradients, thin parallel line textures suggesting feathers, stick-thin legs and branches, orderly specimen-box composition, subtle cream paper grain, witty and scientifically observant, no realistic fur or feather detail',
      negativePrompt:
        'no gradients, no soft airbrush shading, no photorealism, no realistic feather texture, no 3d render, no drop shadows, no cluttered composition, no more than six colors, no outline sketchiness, no watermark, no text',
      paletteLine:
        'limited palette of cream (#F6EFDC), charcoal (#2B2B26), robin orange (#E4572E), pine teal (#2E7F7A), mustard (#E3A72F)',
      bannedWords: ['realistic', 'fluffy', 'gradient', 'painterly'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F6EFDC',
        '--primary': '#2B2B26',
        '--secondary': '#2E7F7A',
        '--accent': '#E4572E',
        '--accent-2': '#E3A72F',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '机智而精确，像标本盒里一排被提纯成几何的鸟——不数羽毛只数翅膀',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'witty scientific observation, orderly specimen-box composition, hard crisp serigraph edges',
    },
    temperature: {
      axis: 'warm',
      register: 'cream-naturalist-warm',
      kelvinHint: '',
      promptWords: 'warm cream paper carrying pine teal, robin orange and mustard',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'serigraph on cream stock',
      imperfection: 'subtle cream paper grain 8%, perfectly registered print (no offset)',
      promptWords: 'hard-edge serigraph screen print with subtle cream paper grain',
    },
    referenceAnchors: [
      { term: 'Charley Harper', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: '会倾向生成红雀/瓢虫等他的经典物种与幽默排布，题材外物种需锁形态特征' },
      { term: 'mid-century serigraph nature print', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能引入国家公园海报式风景框架与大字标题区' },
    ],
    lightingScript: {
      keySource: 'none: flat serigraph',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'volume implied by color-block split (pale belly dark back), no cast shadows',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'medium, cheerful poster contrast',
      promptLine: 'flat serigraph lighting, volume suggested only by a single color split between belly and back',
    },
    feelLexicon: [
      { feel: '形态提纯', channel: 'composition', promptPhrase: 'wildlife reduced to precise circles and triangles keeping true beak angle and tail silhouette', avoidWords: ['realistic feather detail', 'fluffy'] },
      { feel: '标本盒秩序', channel: 'composition', promptPhrase: 'orderly specimen-box arrangement with each species in its own slot', avoidWords: ['cluttered composition'] },
      { feel: '图案化羽毛', channel: 'surface', promptPhrase: 'thin evenly-spaced parallel line textures suggesting feathers', avoidWords: ['sketchy hatching', 'airbrush'] },
    ],
    negativeDiscipline: [
      { avoid: 'gradients and soft shading', insteadSay: 'hard-edge flat serigraph color blocks with zero feathering', severity: 'hard' },
      { avoid: 'realistic feather and fur texture', insteadSay: 'geometric shapes with thin parallel line patterns', severity: 'hard' },
      { avoid: 'more than six colors', insteadSay: 'four to six flat colors including the cream ground', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶油纸底、4-6 色上限、圆+三角几何生物+识别开关、平行细线纹理。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the Harper geometry, limited palette and specimen-box order unchanged, change only the species。',
    design: `# DESIGN·ds-harper-nature Harper 极简自然 v1.0

## 一、元信息与定位

- id: ds-harper-nature ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1950s-1970s ｜ 地域：美国中西部
- 一句话 DNA：把生物压缩成几何却更「像」——形态学本质的提纯术。
- 适用：鸟类与野生动物、生态链、昆虫、生物多样性、儿童生物启蒙。
- 不适用：需要解剖精度的医学图解、恐怖警示题材、写实纪录片质感。

## 二、参考源流

- Charley Harper（1922-2007）：《Giant Golden Book of Biology》(1961)、Ford Times 系列丝网版画。
- 他的自述是本风格的宪法：「我不数羽毛，我数翅膀」（minimal realism 的定义）。
- 人工对照基准：Harper 的红雀系列、Golden Book 生物学插页、国家公园海报系列。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F6EFDC | cream | 约 45% |
| 主色 | #2B2B26 | charcoal | 约 20% |
| 结构 | #2E7F7A | pine teal | 约 15% |
| 强调-橙 | #E4572E | robin orange | 约 12% |
| 强调-黄 | #E3A72F | mustard | 约 8% |

- 暖调中高饱和；每图限 4-6 色（含背景），超过即废。
- 渐变政策：禁止——丝网平涂只有实色。

## 四、光线模型

- 光照模型：无光影。体积用色块分割暗示——腹白背深，一条分割线解决明暗。
- 阴影规则：无投影；地面接触用一条细色块线示意。
- 调色风格名：flat serigraph nature。

## 五、质感与瑕疵参数

- 主纹理：丝网印刷平涂，硬边零羽化（grainLevel 1，prompt 词 subtle cream paper grain）。
- 次纹理：同色内用细密平行线做羽毛/鳞片纹理（线距均匀，是图案不是素描排线）。
- 伪影清单：纸纹 8%；无套印错位（Harper 的版印得很准）。
- 边缘品质：hard crisp serigraph edges；做旧等级：lightly worn。

## 六、形状与线条

- 形状基元：鸟=圆+三角；一切生物几何化，但保留 1-2 个「识别开关」（喙角度、尾形、斑纹拓扑）。
- 细直线做腿、枝、天线——线是几何的延伸不是手绘。
- 描边：无描边，色块相接即轮廓。
- 负空间：慷慨留白，物种像标本一样被展示。

## 七、材质媒介宣称

- mediumClaim（逐字）：mid-century hard-edge serigraph screen print on cream paper
- 材质隐喻：羽毛=平行细线；眼睛=正圆点；群体=重复图形阵列；生态关系=几何相切。
- 表面处理：matte 丝网平涂。

## 八、构图与版式

- 构图像生态标本盒：排列有序，每个物种占据自己的格位。
- 对称与重复阵列是合法构图语言（一群鸟=同形重复+一只反色）。
- 一屏物种 ≤3 种；字幕安全区底部 12%。
- 背景政策：奶油纸底+至多两个几何环境暗示（一根枝、一个太阳圆）。

## 九、字体与图文政策

- display：思源黑体标题；注文用思源宋体小字（学名斜体），博物馆标签式。
- body：思源宋体。
- 图内文字政策：默认 no text；学名标签由渲染层用衬线小字叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Charley Harper minimal realism style, mid-century nature illustration, wildlife reduced to flat geometric shapes, a bird built from precise circles and triangles keeping its true beak angle and tail silhouette, limited palette of teal orange mustard and charcoal on cream, hard-edge serigraph screen print with zero gradients, thin parallel line textures suggesting feathers, stick-thin legs and branches, orderly specimen-box composition, subtle cream paper grain, witty and scientifically observant, no realistic fur or feather detail
- 负面内联：no gradients, no soft airbrush shading, no photorealism, no realistic feather texture, no 3d render, no drop shadows, no cluttered composition, no more than six colors, no outline sketchiness, no watermark, no text
- 色板行：limited palette of cream (#F6EFDC), charcoal (#2B2B26), robin orange (#E4572E), pine teal (#2E7F7A), mustard (#E3A72F)
- 示例·远景：A food chain arranged like a specimen box, geometric hawk snake and mouse in tidy rows, 加 styleSuffix。
- 示例·中景：A cardinal built from one orange circle and two triangles perched on a single straight line branch, 加 styleSuffix。
- 示例·特写：Close-up of a geometric ladybug with dot pattern and thin parallel wing lines, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：剪纸的分段定格——power3.out 整体平移，头部先转身体后跟，克制而俏皮。
- 入场：ent-slide-fade（剪纸式整体平移）+ ent-pop-scale（小动物轻弹现身，过冲 ≤6%）。
- 程式化表演：眨眼与啄食用两帧切换；鸟群用 cho-stagger-list 错峰列队。
- 强调：emp-pulse（识别特征处轻搏动）；amb-breathing ±2% 保活。
- 转场：trn-push（标本盒推移换格）+ trn-match-carry（圆形鸟身跨景变太阳/细胞）。

## 复刻钥匙

1. 生物全部几何化（鸟=圆+三角）但保留 1-2 个识别开关：喙角度/尾形/斑纹拓扑。
2. 硬边丝网平涂零渐变零投影，体积只靠「腹白背深」一条分割线。
3. 每图 4-6 色封顶+标本盒式有序构图，羽毛鳞片用等距平行细线做图案。

## 十二、验收清单

1. 每个物种保留 1-2 个识别开关（喙形/尾形/斑纹），其余全部几何化。
2. 硬边平涂，零渐变零羽化。
3. 每图色数 ≤6（含背景）。
4. 羽毛/鳞片用均匀平行细线表达，无写实纹理。
5. 构图有标本盒秩序感，无杂乱堆叠。
6. 无投影无光影，腹白背深式体积暗示。
7. 纸纹 ≤8%，干净不脏。
8. 腿与枝是细直线，几何感统一。
9. 图内无 AI 文字，学名由渲染层叠加。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-atomic-textbook',
    name: '原子时代教科书图解',
    nameEn: 'Atomic-age Textbook Diagram',
    category: '插画传统',
    description: '1950s 美国科学读物插图：星爆符号、行星轨道原子模型、拟人化分子，专色胶印在旧纸上的天真乐观。怀旧滤镜下的知识安利。',
    suitableFor: '原子物理、化学入门、能源、太空竞赛史、流程科普',
    palette: {
      bg: '#EFE3C4',
      primary: '#313131',
      secondary: '#2F7E77',
      accent: ['#D9482B', '#E0A526'],
    },
    fonts: { display: '综艺体/黑体标题+仿宋正文', body: '思源宋体（仿宋感）/ Noto Serif SC' },
    mood: ['天真', '乐观', '怀旧', '课本感'],
    forbidden: [
      '超过 3 个专色+黑（专色印刷纪律）',
      '缺少图解装置（箭头/编号/剖面框必须至少一种）',
      '套印偏移与旧纸底色缺席（年代感双件套不能省）',
      '精确完美的椭圆与直线（手绘不完美是体温）',
      '写实光影与照片元素',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '课堂讲解的逐步点亮：power3.out 逐项显现，箭头手绘式生长',
      entranceStyle: 'ent-draw-on 箭头与轨道手绘生长 + ent-pop-scale 拟人分子跳出',
      transitionStyle: 'trn-push 翻页式推移（带纸声感）+ trn-wipe-mask 色块扫过',
      notes: '图表逐步点亮用 cho-stagger-list（讲到哪亮到哪）；拟人角色跳跃用 2 帧循环；emp-underline-draw 是课本划重点的本命强调',
    },
    mediumClaim: '1950s spot-color offset print on aged cream textbook paper',
    texture: {
      heroTexture: '专色胶印油墨（在旧纸上吸墨发闷）',
      secondary: ['套色偏移 1mm', '边角做旧黄斑 5%'],
      grainLevel: 2,
      grainPromptWord: 'soft offset print grain on aged paper',
      edgeQuality: 'hand-drawn imperfect ellipses and wobbly lines',
      agingLevel: 'aged',
    },
    lighting: {
      model: '无真实光照；星爆 starburst 与放射环是装饰性发光符号',
      shadow: '无投影；层次靠专色深浅',
      gradeName: 'aged spot-color optimism',
    },
    eraArtifacts: ['套色偏移 1mm', '旧纸黄斑 5%', '星爆符号', '油墨吸墨发闷感'],
    promptKit: {
      styleSuffix:
        '1950s atomic age science textbook illustration, spot-color offset print on aged cream paper, planetary atom model with hand-drawn orbit rings, starburst symbols and radiating dashes, cheerful anthropomorphic molecules with gloved hands, dotted arrows and numbered diagram callouts, limited inks of tomato red teal and mustard plus soft black, slight 1mm registration offset, ink sinking dully into old paper, wobbly imperfect ellipses full of charm, retro educational optimism, no photos no realistic lighting',
      negativePrompt:
        'no photorealism, no realistic lighting, no gradients, no more than three spot colors plus black, no perfect vector precision, no modern flat ui, no 3d render, no dark moody tones, no clean white paper, no watermark, no text',
      paletteLine:
        'limited palette of aged cream (#EFE3C4), soft black (#313131), tomato red (#D9482B), teal (#2F7E77), mustard (#E0A526)',
      bannedWords: ['modern', 'sleek', 'photorealistic', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE3C4',
        '--primary': '#313131',
        '--secondary': '#2F7E77',
        '--accent': '#D9482B',
        '--accent-2': '#E0A526',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '天真而乐观，像图书馆借来的 1950 年代科学课本正在给你讲原子',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'retro educational optimism, wobbly hand-drawn charm, cheerful diagram callouts',
    },
    temperature: {
      axis: 'warm',
      register: 'aged-paper-warm',
      kelvinHint: '',
      promptWords: 'aged cream paper with dull tomato red, teal and mustard inks',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aged textbook paper',
      imperfection: '1mm registration offset (one direction), 5% corner foxing, ink sinking dully into old paper',
      promptWords: 'soft offset print grain on aged paper with slight registration offset',
    },
    referenceAnchors: [
      { term: 'Our Friend the Atom illustrations', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成原子/精灵拟人角色与 50s 迪士尼式脸，需按题材控制角色化程度' },
      { term: '1950s spot-color offset printing', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能引入老课本英文图注与页码框，需 no text' },
    ],
    lightingScript: {
      keySource: 'none: symbolic light only',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, hierarchy via spot-color depth and overprint',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'muted ink-on-aged-paper, gentle',
      promptLine: 'no realistic lighting, glow expressed only as starburst symbols and radiating dashes',
    },
    feelLexicon: [
      { feel: '课本讲解感', channel: 'composition', promptPhrase: 'numbered callout circles with dotted arrows marching through the diagram', avoidWords: ['no diagram devices', 'plain picture'] },
      { feel: '天真拟人', channel: 'composition', promptPhrase: 'cheerful anthropomorphic molecules with gloved hands and smiling nuclei', avoidWords: ['grim', 'realistic anatomy'] },
      { feel: '旧纸体温', channel: 'surface', promptPhrase: 'wobbly imperfect hand-drawn ellipses with ink sinking into aged cream paper', avoidWords: ['perfect vector precision', 'clean white paper'] },
    ],
    negativeDiscipline: [
      { avoid: 'more than three spot colors plus black', insteadSay: 'strictly tomato red, teal, mustard and soft black on aged cream', severity: 'hard' },
      { avoid: 'perfect vector ellipses', insteadSay: 'hand-drawn wobbly orbit rings full of charm', severity: 'hard' },
      { avoid: 'missing diagram devices', insteadSay: 'at least one of arrows, numbered callouts or cutaway frames', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：旧米纸底+黄斑、3 专色+黑、手绘抖动轮廓、图解装置至少一种。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the spot-color inks, aged paper and hand-drawn wobble unchanged, change only the lesson subject。',
    design: `# DESIGN·ds-atomic-textbook 原子时代教科书图解 v1.0

## 一、元信息与定位

- id: ds-atomic-textbook ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1947-1960 ｜ 地域：美国
- 一句话 DNA：星爆符号与拟人原子的天真乐观——「科学将带来美好明天」。
- 适用：原子物理、化学入门、能源、太空竞赛史、「XX 的一生」式流程科普。
- 不适用：需要严肃权威口吻的循证叙事、暗黑警示、当代前沿科技。

## 二、参考源流

- Maurice Sendak 为《Atomics for the Millions》(1947) 绘制的物理插图。
- 迪士尼《Our Friend the Atom》(1957)、Golden Books 科学读物系列。
- 人工对照基准：Our Friend the Atom 书页、50s 世界博览会原子能展板、Golden Book 百科插页。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #EFE3C4 | aged cream | 约 45% |
| 主色 | #313131 | soft black | 约 20% |
| 结构 | #2F7E77 | teal | 约 15% |
| 强调-红 | #D9482B | tomato red | 约 12% |
| 强调-黄 | #E0A526 | mustard | 约 8% |

- 专色印刷纪律：限 2-3 个专色+黑，多一色就失去年代身份。
- 饱和中等（油墨吸进旧纸后发闷）；渐变政策：禁止。

## 四、光线模型

- 光照模型：无真实光照。星爆 starburst 与放射环是「发光」的装饰性符号表达。
- 阴影规则：无投影，层次靠专色深浅与叠印。
- 调色风格名：aged spot-color optimism。

## 五、质感与瑕疵参数

- 主纹理：专色胶印油墨在旧纸上的吸墨发闷感（grainLevel 2，prompt 词 soft offset print grain on aged paper）。
- 伪影清单：套色偏移 1mm（全画统一方向）；边角做旧黄斑 5%。
- 边缘品质：hand-drawn imperfect ellipses——轨道环是手绘的不完美椭圆。
- 做旧等级：aged（旧课本从图书馆借出来的程度）。

## 六、形状与线条

- 形状基元：行星轨道式原子模型、星爆符号、虚线箭头、编号圆圈。
- 拟人化分子：戴手套的电子、有笑脸的原子核——天真但不幼稚。
- 描边：软黑轮廓线（粗细 1-2px 手绘抖动）。
- 负空间：课本版式的图文呼吸，图注区留白。

## 七、材质媒介宣称

- mediumClaim（逐字）：1950s spot-color offset print on aged cream textbook paper
- 材质隐喻：能量=星爆符号；过程=虚线箭头；结构=轨道环；角色=戴手套的拟人分子。
- 表面处理：哑光旧纸，油墨发闷。

## 八、构图与版式

- 图解装置必须至少一种：箭头 / 编号 / 剖面框 / 引出线——这是「教科书」的身份证。
- 老课本版式：图占 2/3、图注带引出线、编号圆圈串联流程。
- 一屏流程步骤 ≤4 步；字幕安全区底部 12%。
- 背景政策：旧纸底色，无环境场景（教科书插图漂在纸上）。

## 九、字体与图文政策

- display：综艺体/黑体标题（时代感）；图注用仿宋。
- body：思源宋体（仿宋感），正文像老课本铅印。
- 图内文字政策：默认 no text；编号与图注由渲染层用仿宋叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  1950s atomic age science textbook illustration, spot-color offset print on aged cream paper, planetary atom model with hand-drawn orbit rings, starburst symbols and radiating dashes, cheerful anthropomorphic molecules with gloved hands, dotted arrows and numbered diagram callouts, limited inks of tomato red teal and mustard plus soft black, slight 1mm registration offset, ink sinking dully into old paper, wobbly imperfect ellipses full of charm, retro educational optimism, no photos no realistic lighting
- 负面内联：no photorealism, no realistic lighting, no gradients, no more than three spot colors plus black, no perfect vector precision, no modern flat ui, no 3d render, no dark moody tones, no clean white paper, no watermark, no text
- 色板行：limited palette of aged cream (#EFE3C4), soft black (#313131), tomato red (#D9482B), teal (#2F7E77), mustard (#E0A526)
- 示例·远景：A full textbook spread explaining a power plant with numbered steps and dotted arrows marching across, 加 styleSuffix。
- 示例·中景：A friendly anthropomorphic atom waving beside its wobbly orbit rings and a starburst, 加 styleSuffix。
- 示例·特写：Close-up of a numbered callout circle pointing at an electron with a gloved hand, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：课堂讲解的逐步点亮——power3.out 逐项显现，讲到哪亮到哪。
- 入场：ent-draw-on（箭头与轨道手绘生长）+ ent-pop-scale（拟人分子跳出，过冲 6-8%）。
- 编排：cho-stagger-list 让流程步骤按编号错峰点亮；拟人角色跳跃用 2 帧循环。
- 强调：emp-underline-draw（课本划重点本命）+ emp-pulse。
- 转场：trn-push（翻页式推移带纸声感）+ trn-wipe-mask（专色块扫过）。

## 复刻钥匙

1. 图解装置身份证：虚线箭头/编号圆圈/剖面框至少一种在场，缺了就只是画不是课本。
2. 2-3 专色+软黑印在旧米纸上，油墨吸墨发闷+1mm 套色偏移+边角黄斑。
3. 手绘不完美椭圆轨道+星爆符号+戴手套的拟人分子——天真是语法不是装饰。

## 十二、验收清单

1. 专色 ≤3 个+黑，色数超标即废。
2. 图解装置至少一种在场：箭头/编号/剖面框/引出线。
3. 套印偏移约 1mm 且全画同方向。
4. 旧纸底色+边角黄斑，无干净白纸。
5. 轨道环是手绘不完美椭圆，无机械精确感。
6. 星爆或放射环符号在场。
7. 拟人化元素天真但不低幼（手套与笑脸克制使用）。
8. 无渐变、无真实光影、无照片。
9. 图内无 AI 文字，图注由渲染层仿宋叠加。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-haeckel-plate',
    name: 'Haeckel 博物版画',
    nameEn: 'Haeckel Naturalist Lithograph',
    category: '插画传统',
    description: 'Ernst Haeckel《自然的艺术形态》式石版图鉴：对称性偏执的深海哥特华丽，暗底亮标本如置灯箱。震撼级的「造物图鉴」。',
    suitableFor: '海洋生物、微生物形态学、演化、对称与分形数学',
    palette: {
      bg: '#14110D',
      primary: '#E6D9B8',
      secondary: '#6B4A2B',
      accent: ['#7E3B2C', '#77805C'],
    },
    fonts: { display: '思源宋体+小型大写图版号 / Didone', body: '思源宋体+仿宋学名 / Noto Serif SC' },
    mood: ['华丽', '偏执', '神圣', '深海哥特'],
    forbidden: [
      '对称精度崩坏（中轴误差必须小于 1%）',
      '亮底浅色背景（暗底衬亮标本的灯箱关系是本体）',
      '单标本大图无排版（图版式网格排列+编号是身份证）',
      '现代扁平色块语言',
      '高饱和荧光色',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '生物如花般缓慢展开：power2.inOut 大时长对称运动，庄严无弹',
      entranceStyle: 'ent-draw-on 雕版线条由疏到密累积显影 + ent-mask-reveal 标本对称展开',
      transitionStyle: 'trn-defocus-dissolve 标本间缓慢叠化 + trn-push 图版翻页',
      notes: '标本原地慢旋与呼吸式微缩放用 amb-breathing（±2%，周期 5s）；多标本网格用 cho-stagger-list 逐格显影；禁快切与弹跳',
    },
    mediumClaim: '1900 natural history lithograph plate with fine engraved crosshatching',
    texture: {
      heroTexture: '石版画细密排线（线宽 0.2mm 级）',
      secondary: ['点刻渐变', '纸张纤维与版框压痕', '标本编号手写体'],
      grainLevel: 2,
      grainPromptWord: 'fine lithograph stipple grain',
      edgeQuality: 'engraved precise contour lines',
      agingLevel: 'aged archival',
    },
    lighting: {
      model: '标本自体均匀受光如置于灯箱；背景深沉无环境光',
      shadow: '无投影；体积由排线密度与点刻渐变表达',
      gradeName: 'dark sepia lightbox',
    },
    eraArtifacts: ['石版排线 0.2mm 级', '点刻渐变', '版框压痕', '手写标本编号', '深褐做旧底'],
    promptKit: {
      styleSuffix:
        'Ernst Haeckel Kunstformen der Natur style, 1900 scientific lithograph plate, radiolaria and jellyfish specimens in obsessive radial symmetry, fine engraved crosshatching and stipple shading at 0.2mm line weight, specimens glowing evenly as if on a lightbox against deep sepia-black ground, numbered plate layout in an ordered grid, art nouveau tendrils curling from tentacles, warm parchment cream and ochre browns with oxide red accents, plate frame impression and archival paper fibers, ornate scientific precision, no flat modern shapes no bright colors',
      negativePrompt:
        'no bright saturated colors, no flat vector shapes, no photorealism, no white background, no asymmetry in radial specimens, no modern ui elements, no 3d render, no soft airbrush, no neon, no watermark, no text',
      paletteLine:
        'limited palette of sepia black (#14110D), parchment cream (#E6D9B8), ochre brown (#6B4A2B), oxide red (#7E3B2C), gray olive (#77805C)',
      bannedWords: ['flat', 'vibrant', 'minimal', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#14110D',
        '--primary': '#E6D9B8',
        '--secondary': '#6B4A2B',
        '--accent': '#7E3B2C',
        '--accent-2': '#77805C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '华丽而神圣，像深海标本在暗色灯箱上对称绽放的造物图鉴',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'ornate scientific precision, obsessive radial symmetry, specimens glowing on a dark lightbox',
    },
    temperature: {
      axis: 'warm',
      register: 'sepia-archival-warm',
      kelvinHint: '',
      promptWords: 'warm parchment cream and ochre browns against deep sepia black',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'archival lithograph paper',
      imperfection: 'fine stipple grain, plate frame impression, paper fibers, aged sepia toning',
      promptWords: 'fine lithograph stipple grain with engraved crosshatching at 0.2mm line weight',
    },
    referenceAnchors: [
      { term: 'Ernst Haeckel Kunstformen der Natur', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成放射虫/水母等海洋无脊椎标本与图版编号，非海洋题材需声明主体' },
      { term: '1900 scientific lithograph plate', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能引入拉丁学名手写标注，需 no text 由渲染层排版' },
    ],
    lightingScript: {
      keySource: 'even lightbox glow from within specimens',
      direction: 'uniform, no direction',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, volume via crosshatch density and stipple gradient',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'bright specimen vs deep sepia dark, reverent',
      promptLine: 'specimens evenly lit as if on a lightbox, deep sepia-black ground with no environmental light',
    },
    feelLexicon: [
      { feel: '对称偏执', channel: 'composition', promptPhrase: 'obsessive radial symmetry with fractal levels of detail', avoidWords: ['asymmetry', 'casual arrangement'] },
      { feel: '灯箱神圣', channel: 'color', promptPhrase: 'parchment-bright specimens glowing against deep sepia black', avoidWords: ['white background', 'bright colors'] },
      { feel: '雕版敬畏', channel: 'surface', promptPhrase: 'fine engraved crosshatching and stipple shading carrying all volume', avoidWords: ['flat vector shapes', 'airbrush'] },
    ],
    negativeDiscipline: [
      { avoid: 'broken radial symmetry', insteadSay: 'central axis error under one percent, symmetry as devotion', severity: 'hard' },
      { avoid: 'light or white backgrounds', insteadSay: 'deep sepia-black archival ground behind glowing specimens', severity: 'hard' },
      { avoid: 'flat modern color blocks', insteadSay: 'engraved line density and stipple gradients only', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深褐黑底、羊皮纸亮标本、0.2mm 排线+点刻、图版网格+编号。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the sepia lightbox, radial symmetry and engraved hatching unchanged, change only the specimens。',
    design: `# DESIGN·ds-haeckel-plate Haeckel 博物版画 v1.0

## 一、元信息与定位

- id: ds-haeckel-plate ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1899-1904 ｜ 地域：德国
- 一句话 DNA：对称性偏执的深海哥特华丽——生物形态学本身成为装饰艺术。
- 适用：海洋生物、微生物形态学、演化、对称与分形数学、博物学史。
- 不适用：轻快幽默题材、现代科技产品、需要快节奏的内容。

## 二、参考源流

- Ernst Haeckel《Kunstformen der Natur（自然的艺术形态）》(1899-1904)。
- Adolf Giltsch 的石版转印工艺；放射虫、水母、海葵图版。
- 人工对照基准：Tafel 8 放射虫图版、Discomedusae 水母图版、Ascidiae 海鞘图版。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #14110D | sepia black | 约 50% |
| 主色 | #E6D9B8 | parchment cream | 约 25% |
| 结构 | #6B4A2B | ochre brown | 约 12% |
| 强调-红 | #7E3B2C | oxide red | 约 8% |
| 强调-橄榄 | #77805C | gray olive | 约 5% |

- 暖深低饱和：暗底衬亮标本，标本像放在灯箱上发光。
- 渐变政策：仅允许点刻/排线密度形成的「雕版渐变」，禁平滑数字渐变。

## 四、光线模型

- 光照模型：标本自体均匀受光如置于灯箱；背景深沉无环境光。
- 阴影规则：无投影；体积由排线密度与点刻渐变表达。
- 调色风格名：dark sepia lightbox。

## 五、质感与瑕疵参数

- 主纹理：石版画细密排线，线宽 0.2mm 级（grainLevel 2，prompt 词 fine lithograph stipple grain）。
- 次纹理：点刻渐变、纸张纤维、版框压痕。
- 伪影清单：手写体标本编号、深褐做旧、版框压痕——档案馆气息。
- 边缘品质：engraved precise contour lines；做旧等级：aged archival。

## 六、形状与线条

- 形状基元：极端径向对称结构、分形层级细节、触手卷曲的新艺术曲线。
- 对称是灵魂：径向标本的中轴误差 <1%，对称崩了整张废。
- 描边：雕版轮廓线+内部排线，密度即明暗。
- 负空间：标本间留出图版排列的呼吸缝，暗底本身是负空间。

## 七、材质媒介宣称

- mediumClaim（逐字）：1900 natural history lithograph plate with fine engraved crosshatching
- 材质隐喻：生命结构=径向对称；细节的敬畏=分形层级；档案=编号与版框。
- 表面处理：档案纸哑光，墨色沉稳。

## 八、构图与版式

- 图版语法：多标本网格排列+编号（Tafel 图版式），单主标本居中、卫星标本环绕。
- 标本相对大小遵循「视觉平衡」而非真实比例（Haeckel 的排版自由）。
- 一屏标本 3-7 个；字幕安全区底部 12%。
- 背景政策：深褐黑档案底，无环境场景。

## 九、字体与图文政策

- display：思源宋体+小型大写图版号（拉丁回退 Didone 衬线，如 Tafel 8 式）。
- body：思源宋体；学名用仿宋斜体感标注。
- 图内文字政策：默认 no text；图版号与学名由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Ernst Haeckel Kunstformen der Natur style, 1900 scientific lithograph plate, radiolaria and jellyfish specimens in obsessive radial symmetry, fine engraved crosshatching and stipple shading at 0.2mm line weight, specimens glowing evenly as if on a lightbox against deep sepia-black ground, numbered plate layout in an ordered grid, art nouveau tendrils curling from tentacles, warm parchment cream and ochre browns with oxide red accents, plate frame impression and archival paper fibers, ornate scientific precision, no flat modern shapes no bright colors
- 负面内联：no bright saturated colors, no flat vector shapes, no photorealism, no white background, no asymmetry in radial specimens, no modern ui elements, no 3d render, no soft airbrush, no neon, no watermark, no text
- 色板行：limited palette of sepia black (#14110D), parchment cream (#E6D9B8), ochre brown (#6B4A2B), oxide red (#7E3B2C), gray olive (#77805C)
- 示例·远景：A full lithograph plate of nine radiolaria specimens arranged in a numbered grid, 加 styleSuffix。
- 示例·中景：A single jellyfish with art nouveau tendrils glowing against the dark ground, 加 styleSuffix。
- 示例·特写：Extreme close-up of radial symmetry spokes with stipple shading and a plate number corner, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：生物如花般缓慢对称展开——power2.inOut 大时长，庄严无弹。
- 入场：ent-draw-on（雕版线条由疏到密累积显影，时长可到仪式级）+ ent-mask-reveal（标本对称展开）。
- 保活：标本原地慢旋与 amb-breathing 呼吸式微缩放（±2%，周期 5s）。
- 编排：多标本网格用 cho-stagger-list 逐格显影；cam-push-in 缓推主标本。
- 转场：trn-defocus-dissolve（标本间缓慢叠化）+ trn-push（图版翻页）；禁快切与弹跳。

## 复刻钥匙

1. 径向对称偏执：中轴误差 <1%+分形层级细节，对称崩了整张废。
2. 深褐黑档案底衬羊皮纸色亮标本——灯箱关系是本体，亮底即穿帮。
3. 体积全靠 0.2mm 雕版排线与点刻密度，图版式网格排列+手写编号。

## 十二、验收清单

1. 径向标本对称精度：中轴误差目视 <1%。
2. 暗底亮标本的灯箱关系成立（背景深于标本 3 档以上）。
3. 多标本网格排版+编号在场（单标本特写镜头除外）。
4. 排线与点刻密度渐变可见，无平滑数字渐变。
5. 触手/卷须带新艺术曲线韵味。
6. 色板限暖深褐系+奶油，无荧光无高饱和。
7. 版框压痕或纸张纤维质感可感。
8. 分形层级细节经得起放大看。
9. 图内无 AI 文字，图版号由渲染层叠加。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-botanical-plate',
    name: '古典植物图谱',
    nameEn: 'Botanical Illustration Plate',
    category: '插画传统',
    description: 'Curtis 植物学杂志式图版：铜版线稿+多层透明水彩，整株植物+周围解剖细节的图版语法。一株植物就是一页百科的解剖式温柔。',
    suitableFor: '植物学、中草药与药物发现、农业、遗传学',
    palette: {
      bg: '#F7F1E1',
      primary: '#4A4238',
      secondary: '#5B7B48',
      accent: ['#C25B6A', '#C9963F'],
    },
    fonts: { display: '思源宋体+学名斜体铜版体', body: '思源宋体+仿宋标注 / Noto Serif SC' },
    mood: ['温柔', '严谨', '典雅', '解剖式'],
    forbidden: [
      '缺少「整株+局部解剖」图版语法（主株旁必须有解剖细节）',
      '画背景环境（白底不画背景是铁律）',
      '水彩厚涂不透明（必须透明多层罩染）',
      '无线稿打底的纯色块画法',
      '现代扁平图标语言',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '按生长顺序的温柔显影：power2.out 茎→叶→花逐段生长，水彩晕染式',
      entranceStyle: 'ent-draw-on 铜版线稿先行描画 + ent-blur-focus 水彩罩染显影',
      transitionStyle: 'trn-defocus-dissolve 水彩晕染叠化 + trn-zoom-through 放大镜钻进解剖细节',
      notes: '解剖细节逐个「抽出放大」用 trn-match-carry；标签墨迹书写用 emp-underline-draw；cho-stagger-list 让细节图按 a/b/c 编号错峰',
    },
    mediumClaim: '19th century botanical plate, watercolor over copperplate engraving on laid paper',
    texture: {
      heroTexture: '水彩多层罩染（透明度 40% 叠 3 层）',
      secondary: ['铜版线稿 0.3mm 打底', '纸张水彩颗粒沉淀', '边缘留白线'],
      grainLevel: 1,
      grainPromptWord: 'delicate watercolor pigment granulation on laid paper',
      edgeQuality: 'fine copperplate line with soft wash edges',
      agingLevel: 'aged archival',
    },
    lighting: {
      model: '左上柔光；体积靠水彩深浅罩染',
      shadow: '投影极淡或无；花叶背面用一层冷灰绿罩染',
      gradeName: 'kew watercolor daylight',
    },
    eraArtifacts: ['铜版线稿打底', '水彩颗粒沉淀', '奶油帘纹纸', '图版编号 a/b/c 与引出线'],
    promptKit: {
      styleSuffix:
        'antique botanical illustration plate, Curtis Botanical Magazine style, 19th century Kew garden plate, fine copperplate engraved line work under transparent watercolor washes built in three delicate layers, one full plant specimen with dissected details of seed stamen and petal arranged around it, thin leader lines to lettered callouts, soft top-left daylight with barely-there shadows, cream laid paper with watercolor granulation, leaf green rose pink and ochre pigments, white background with no environment, scientific elegance and patient hand-tinted precision, no opaque paint no flat vectors',
      negativePrompt:
        'no background scenery, no opaque gouache, no flat vector shapes, no photorealism, no heavy shadows, no saturated neon colors, no modern ui, no 3d render, no dark background, no watermark, no text',
      paletteLine:
        'limited palette of cream laid paper (#F7F1E1), ink brown (#4A4238), leaf green (#5B7B48), rose pink (#C25B6A), stamen ochre (#C9963F)',
      bannedWords: ['opaque', 'flat', 'neon', 'background scene'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F1E1',
        '--primary': '#4A4238',
        '--secondary': '#5B7B48',
        '--accent': '#C25B6A',
        '--accent-2': '#C9963F',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.05,
    },
    firstImpression: {
      oneLiner: '温柔而严谨，像 Kew 档案里一株被耐心手工上色的解剖式植物百科',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'patient hand-tinted precision, scientific elegance, delicate transparent washes',
    },
    temperature: {
      axis: 'warm',
      register: 'cream-daylight-warm',
      kelvinHint: '',
      promptWords: 'warm cream laid paper with leaf green, rose pink and ochre pigments',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'laid watercolor paper',
      imperfection: 'watercolor pigment granulation, laid paper chain lines, aged archival toning',
      promptWords: 'delicate watercolor granulation on laid paper over fine copperplate line',
    },
    referenceAnchors: [
      { term: "Curtis's Botanical Magazine plate", type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成拉丁学名题名区与 a/b/c 编号，需 no text 由渲染层排版' },
      { term: 'watercolor over copperplate engraving', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能把非植物主体也拉向标本白底构图（对本风格通常是加分）' },
    ],
    lightingScript: {
      keySource: 'soft daylight',
      direction: 'from top-left, uniform across all plates',
      quality: 'soft',
      fillAndShadow: 'barely-there shadows, volume from layered washes not black',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'gentle, ink line vs pale wash',
      promptLine: 'soft top-left daylight with barely-there shadows, volume built by three transparent watercolor layers',
    },
    feelLexicon: [
      { feel: '解剖式温柔', channel: 'composition', promptPhrase: 'one full specimen with dissected seed stamen and petal details arranged around it', avoidWords: ['single plain portrait', 'background scenery'] },
      { feel: '透明层叠', channel: 'surface', promptPhrase: 'transparent watercolor washes built in three delicate layers over engraved line', avoidWords: ['opaque gouache', 'flat fill'] },
      { feel: '档案典雅', channel: 'composition', promptPhrase: 'thin leader lines to lettered callouts on white ground', avoidWords: ['modern ui labels'] },
    ],
    negativeDiscipline: [
      { avoid: 'background scenery', insteadSay: 'pure cream-white ground with the specimen floating alone', severity: 'hard' },
      { avoid: 'opaque thick paint', insteadSay: 'transparent layered washes letting the copperplate line show through', severity: 'hard' },
      { avoid: 'missing dissection details', insteadSay: 'full plant plus at least two anatomical details on leader lines', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶油帘纹纸白底、铜版线稿 0.3mm 打底、三层 40% 透明罩染、整株+解剖细节语法。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the copperplate line, transparent washes and plate grammar unchanged, change only the species。',
    design: `# DESIGN·ds-botanical-plate 古典植物图谱 v1.0

## 一、元信息与定位

- id: ds-botanical-plate ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1787-1900s ｜ 地域：英国 Kew/欧洲
- 一句话 DNA：一株植物=一页百科的「解剖式温柔」，主体+局部放大的图版语法天然是知识结构。
- 适用：植物学、中草药与药物发现、农业、遗传学（孟德尔豌豆）、解剖医学（同源传统）。
- 不适用：快节奏盘点、科技产品、需要强冲击力的辟谣内容。

## 二、参考源流

- 《Curtis's Botanical Magazine》（1787 创刊，Kew 皇家植物园）；Redouté 的玫瑰图谱。
- 工艺链：铜版雕刻线稿 + 手工水彩上色；与医学解剖图谱同源。
- 人工对照基准：Curtis 杂志兰花图版、Redouté《玫瑰圣经》、Kew 档案馆手工上色版。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F7F1E1 | cream laid paper | 约 55% |
| 主色 | #4A4238 | ink brown | 约 12% |
| 结构 | #5B7B48 | leaf green | 约 18% |
| 强调-玫红 | #C25B6A | rose pink | 约 10% |
| 强调-赭 | #C9963F | stamen ochre | 约 5% |

- 暖调低-中饱和；水彩透明层叠出深度（同色 3 层，每层 40% 透明度）。
- 渐变政策：只允许水彩罩染的自然过渡，禁数字线性渐变。

## 四、光线模型

- 光照模型：左上柔光（全部图版统一光向）。
- 体积规则：靠水彩深浅罩染，暗部是多叠一层，不是加黑。
- 阴影规则：投影极淡或无。调色风格名：kew watercolor daylight。

## 五、质感与瑕疵参数

- 主纹理：水彩多层罩染，颜料在纸纹里的颗粒沉淀（grainLevel 1，prompt 词 delicate watercolor pigment granulation on laid paper）。
- 次纹理：铜版线稿 0.3mm 打底；边缘留白线（水彩不压线）。
- 伪影清单：帘纹纸肌理、图版编号 a/b/c、引出线——图鉴档案感。
- 边缘品质：fine copperplate line with soft wash edges；做旧等级：aged archival。

## 六、形状与线条

- 形状基元：植物的自然有机形；解剖细节的圆形/椭圆放大框。
- 铜版线稿承担结构，水彩承担色彩体积，两层分工不可混。
- 描边：0.3mm 铜版细线，转折处有雕版的顿挫。
- 负空间：白底大留白，标本悬浮纸上。

## 七、材质媒介宣称

- mediumClaim（逐字）：19th century botanical plate, watercolor over copperplate engraving on laid paper
- 材质隐喻：知识结构=整株+解剖环绕；精确=引出线与编号；温柔=透明水彩。
- 表面处理：帘纹纸哑光。

## 八、构图与版式

- 图版语法（身份证）：主株全形居中 + 周围「爆炸」排列的解剖细节（花蕊纵剖、种子、叶脉）。
- 细节图带 a/b/c 编号与细线引出。
- 白底不画背景——环境信息让位于形态信息。
- 图版下方居中题名区；字幕安全区底部 12%。

## 九、字体与图文政策

- display：思源宋体（拉丁学名用斜体铜版体感）。
- body：思源宋体；标注用仿宋。
- 图内文字政策：默认 no text；学名与编号由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  antique botanical illustration plate, Curtis Botanical Magazine style, 19th century Kew garden plate, fine copperplate engraved line work under transparent watercolor washes built in three delicate layers, one full plant specimen with dissected details of seed stamen and petal arranged around it, thin leader lines to lettered callouts, soft top-left daylight with barely-there shadows, cream laid paper with watercolor granulation, leaf green rose pink and ochre pigments, white background with no environment, scientific elegance and patient hand-tinted precision, no opaque paint no flat vectors
- 负面内联：no background scenery, no opaque gouache, no flat vector shapes, no photorealism, no heavy shadows, no saturated neon colors, no modern ui, no 3d render, no dark background, no watermark, no text
- 色板行：limited palette of cream laid paper (#F7F1E1), ink brown (#4A4238), leaf green (#5B7B48), rose pink (#C25B6A), stamen ochre (#C9963F)
- 示例·远景：A complete pea plant plate with pod cross-sections and seed details arranged around the stem, 加 styleSuffix。
- 示例·中景：A foxglove stem with two dissected florets pulled out on leader lines to lettered callouts, 加 styleSuffix。
- 示例·特写：Extreme close-up of a stamen dissection with visible copperplate line under rose pink wash, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：按生长顺序的温柔显影——power2.out，茎→叶→花逐段生长。
- 入场：ent-draw-on（铜版线稿先行描画）+ ent-blur-focus（水彩罩染层显影）。
- 编排：解剖细节按 a/b/c 编号用 cho-stagger-list 错峰抽出；细节放大用 trn-match-carry（细节图=主株局部）。
- 强调：emp-underline-draw（标签墨迹书写感）；amb-breathing ±1.5% 微呼吸。
- 转场：trn-defocus-dissolve（水彩晕染叠化）+ trn-zoom-through（放大镜钻进解剖细节）。

## 复刻钥匙

1. 图版语法身份证：整株主体+周围爆炸排列的解剖细节（带 a/b/c 编号引出线）。
2. 铜版线稿管结构、透明水彩三层罩染管体积，两层分工不可混、不可厚涂。
3. 白底不画背景铁律——形态信息淹没环境信息，标本悬浮在帘纹纸上。

## 十二、验收清单

1. 图版语法齐全：整株主体 + 至少 2 个解剖细节环绕。
2. 白底无背景环境。
3. 水彩透明多层可读（边缘可见罩染层次），无厚涂。
4. 铜版线稿在水彩下可见。
5. 光向统一左上，投影极淡。
6. 引出线与编号位齐全（由渲染层叠加后验收）。
7. 颜料颗粒沉淀质感可感，纸是帘纹纸。
8. 色板限奶油/墨褐/叶绿/玫红/赭五系。
9. 图内无 AI 文字。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-davinci-codex',
    name: '达芬奇手稿',
    nameEn: 'Da Vinci Codex Manuscript',
    category: '插画传统',
    description: '文艺复兴手稿页：铁胆墨的探索性重复轮廓线、机械分解图、镜像文字绕图。天才思考的「现场直播」，最适合表现发现的过程。',
    suitableFor: '力学与飞行原理、解剖学、流体、发明史、工程思维',
    palette: {
      bg: '#D8C296',
      primary: '#5A4632',
      secondary: '#3A322A',
      accent: ['#A65E44'],
    },
    fonts: { display: '硬笔行书字体+小字批注', body: '思源宋体 / Noto Serif SC' },
    mood: ['探索', '天才现场', '密度', '未完成'],
    forbidden: [
      '一笔定稿的干净线条（线必须「找形」般重复 2-3 遍）',
      '一页一图的海报式构图（必须多主题混排+文字绕图）',
      '排线方向混乱（统一左上→右下模拟左手习惯）',
      '现代字体与图标混入',
      '鲜艳彩色（陈年纸+铁胆墨+红粉笔的单色系）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '思考的速度：power2.out 墨线快慢不均地生长，齿轮匀速联动（机械豁免）',
      entranceStyle: 'ent-draw-on 墨线 build-on 生长（探索性重复描画）+ ent-slide-fade 纸页元素轻移',
      transitionStyle: 'trn-push 翻页（纸页微颤感）+ trn-zoom-through 钻进图解细部',
      notes: '机械图解齿轮联动转起来是招牌（匀速旋转豁免）；镜像文字快速书写配沙沙声；amb-float-drift 让纸页轻微呼吸；禁数字感光效',
    },
    mediumClaim: 'Renaissance codex page, iron-gall ink on aged handmade paper',
    texture: {
      heroTexture: '手工纸纤维与水渍斑',
      secondary: ['墨线深浅随笔速变化', '红粉笔侧锋颗粒', '页边虫蛀与折痕 1-2 处'],
      grainLevel: 2,
      grainPromptWord: 'visible handmade paper fiber and ink speed variation',
      edgeQuality: 'exploratory repeated contour lines, searching strokes',
      agingLevel: 'heavily aged',
    },
    lighting: {
      model: '无光效；素描排线自带体积（左上→右下平行排线，模拟左手习惯）',
      shadow: '排线密度即阴影',
      gradeName: 'sepia manuscript',
    },
    eraArtifacts: ['水渍斑', '虫蛀 1-2 处', '折痕', '铁胆墨氧化深浅', '红粉笔痕'],
    promptKit: {
      styleSuffix:
        'Leonardo da Vinci manuscript page, Renaissance codex, sepia iron-gall ink sketches on aged handmade paper, exploratory repeated contour lines drawn two or three times searching for form, mechanical exploded diagrams with gears pulleys and linkages, spiraling water flow studies, mirror handwriting annotations wrapping tightly around the drawings, red chalk sanguine accents, parallel hatching slanted from upper left to lower right, multiple study subjects sharing one dense page, water stains worm holes and fold creases, the working notebook of a curious genius, no clean vector lines no modern elements',
      negativePrompt:
        'no clean single-stroke lines, no modern typography, no bright colors, no flat vector shapes, no photorealism, no 3d render, no empty minimal layout, no digital glow, no white paper, no watermark',
      paletteLine:
        'limited palette of aged paper (#D8C296), iron-gall ink brown (#5A4632), red chalk sanguine (#A65E44), deep umber (#3A322A), paper highlight (#F2E7C8)',
      bannedWords: ['clean', 'modern', 'vector', 'colorful'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D8C296',
        '--primary': '#5A4632',
        '--secondary': '#3A322A',
        '--accent': '#A65E44',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '密而未完成，像凑近看一页天才正在思考中的工作笔记',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'working notebook of a curious genius, searching exploratory strokes, dense study-page intimacy',
    },
    temperature: {
      axis: 'warm',
      register: 'sepia-manuscript-warm',
      kelvinHint: '',
      promptWords: 'sepia iron-gall ink and red chalk on warm aged handmade paper',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aged handmade paper',
      imperfection: 'water stains, 1-2 worm holes, fold creases, uneven iron-gall oxidation, ink darkness varying with stroke speed',
      promptWords: 'visible handmade paper fiber with water stains and ink speed variation',
    },
    referenceAnchors: [
      { term: 'Leonardo da Vinci Codex Atlanticus', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成飞行器/齿轮/维特鲁威人母题与镜像伪文字，需按题材声明研究对象' },
      { term: 'iron-gall ink and red chalk drawing', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能把主体拉向素描单色调（本风格正需如此）' },
    ],
    lightingScript: {
      keySource: 'none: hatching carries volume',
      direction: 'parallel hatching slanted upper-left to lower-right',
      quality: 'flat',
      fillAndShadow: 'shadow equals hatching density, no cast shadows',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'ink-on-paper moderate, oxidized softness',
      promptLine: 'no light effects, volume built purely by left-handed parallel hatching from upper left to lower right',
    },
    feelLexicon: [
      { feel: '找形现场', channel: 'composition', promptPhrase: 'exploratory contour lines repeated two or three times searching for form', avoidWords: ['clean single-stroke lines', 'vector precision'] },
      { feel: '笔记密度', channel: 'composition', promptPhrase: 'multiple study subjects sharing one dense page with mirror annotations wrapping the drawings', avoidWords: ['one subject per page', 'minimal layout'] },
      { feel: '纸的年岁', channel: 'surface', promptPhrase: 'aged handmade paper with water stains, worm holes and fold creases', avoidWords: ['white paper', 'pristine'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean single-stroke outlines', insteadSay: 'contours drawn two or three times, visibly searching for the form', severity: 'hard' },
      { avoid: 'one-subject poster layout', insteadSay: 'two to four studies sharing the page with text wrapping around drawings', severity: 'hard' },
      { avoid: 'bright colors and digital glow', insteadSay: 'sepia ink and red chalk only on aged paper', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：陈年手工纸底、铁胆墨+红粉笔单色系、左上→右下排线、一页多研究混排。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the codex page density, repeated searching contours and sepia palette unchanged, change only the machine or anatomy being studied。',
    design: `# DESIGN·ds-davinci-codex 达芬奇手稿 v1.0

## 一、元信息与定位

- id: ds-davinci-codex ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1478-1519 ｜ 地域：意大利
- 一句话 DNA：天才思考的「现场直播」——草图、批注、划改共存的工作笔记。
- 适用：力学与飞行原理、解剖学、流体、发明史、工程思维与「如何思考」。
- 不适用：需要干净结论式呈现的数据叙事、儿童低幼内容、现代产品介绍。

## 二、参考源流

- 《Codex Atlanticus》（米兰昂布罗修图书馆藏，1478-1519，1119 页）。
- 温莎城堡解剖手稿；镜像书写习惯；机械、水流、飞行器研究页。
- 人工对照基准：飞行器手稿页、维特鲁威人、水流漩涡研究页。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #D8C296 | aged paper | 约 55% |
| 主色 | #5A4632 | iron-gall ink brown | 约 25% |
| 结构 | #3A322A | deep umber | 约 10% |
| 强调 | #A65E44 | red chalk sanguine | ≤8% |
| 高光 | #F2E7C8 | paper highlight | 约 2% |

- 单色系低饱和：墨与纸的二重奏，红粉笔是唯一「彩色」。
- 渐变政策：只有墨色深浅随笔速的自然变化，禁数字渐变。

## 四、光线模型

- 光照模型：无光效。素描排线自带体积——左上→右下平行排线（模拟左撇子习惯）。
- 阴影规则：排线密度即阴影深浅。
- 调色风格名：sepia manuscript。

## 五、质感与瑕疵参数

- 主纹理：手工纸纤维与水渍斑（grainLevel 2，prompt 词 visible handmade paper fiber and ink speed variation）。
- 次纹理：墨线深浅随笔速变化（快笔浅慢笔深）；红粉笔侧锋颗粒。
- 伪影清单：页边虫蛀与折痕 1-2 处、水渍斑、铁胆墨氧化不匀。
- 边缘品质：exploratory repeated contour lines——线是「找形」的过程。

## 六、形状与线条

- 形状基元：探索性重复轮廓线（一根轮廓画 2-3 遍）、机械联动分解图、水流螺旋涡线。
- 排线方向统一：左上→右下，全画一致。
- 描边：铁胆墨线，起笔收笔有速度感；红粉笔做侧锋辅助。
- 负空间：不存在传统留白——页面被图与字填出「笔记密度」，但每个主题自成一团。

## 七、材质媒介宣称

- mediumClaim（逐字）：Renaissance codex page, iron-gall ink on aged handmade paper
- 材质隐喻：思考=重复轮廓线；原理=分解图与联动；时间=水渍与虫蛀；批注=镜像小字。
- 表面处理：手工纸哑光，墨色氧化沉着。

## 八、构图与版式

- 一页多图：2-4 个研究主题混排共存，文字「围着图长」。
- 图解密度是身份证：机械细部、局部放大、箭头指示挤在一页。
- 主图占位 40-60%，批注文字块填缝。
- 字幕安全区底部 12%（做旧痕迹避开安全区）。

## 九、字体与图文政策

- display：硬笔行书字体（模拟手稿批注）；镜像文字仅作画面装饰元素。
- body：思源宋体小字批注，行距紧密。
- 图内文字政策：AI 生成的「伪镜像文字」允许作为纹理存在（不可读是本体）；真实信息文字由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Leonardo da Vinci manuscript page, Renaissance codex, sepia iron-gall ink sketches on aged handmade paper, exploratory repeated contour lines drawn two or three times searching for form, mechanical exploded diagrams with gears pulleys and linkages, spiraling water flow studies, mirror handwriting annotations wrapping tightly around the drawings, red chalk sanguine accents, parallel hatching slanted from upper left to lower right, multiple study subjects sharing one dense page, water stains worm holes and fold creases, the working notebook of a curious genius, no clean vector lines no modern elements
- 负面内联：no clean single-stroke lines, no modern typography, no bright colors, no flat vector shapes, no photorealism, no 3d render, no empty minimal layout, no digital glow, no white paper, no watermark
- 色板行：limited palette of aged paper (#D8C296), iron-gall ink brown (#5A4632), red chalk sanguine (#A65E44), deep umber (#3A322A), paper highlight (#F2E7C8)
- 示例·远景：A dense codex page studying bird flight with four wing mechanisms and wrapping annotations, 加 styleSuffix。
- 示例·中景：A gear-and-pulley lifting machine drawn in exploded view with red chalk touches, 加 styleSuffix。
- 示例·特写：Close-up of spiraling water flow lines around a bridge pier with repeated searching contours, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：思考的速度——power2.out 墨线快慢不均地生长，像正在被画。
- 入场：ent-draw-on（墨线 build-on 生长，重复轮廓逐遍叠加）+ ent-slide-fade（纸片元素轻移入位）。
- 招牌：机械图解齿轮联动转起来（匀速旋转豁免）；镜像文字快速书写配沙沙声。
- 保活：amb-float-drift 让纸页极轻微颤动（±2px）；emp-underline-draw 做批注划线。
- 转场：trn-push（翻页带纸页微颤）+ trn-zoom-through（钻进图解细部）；禁数字光效转场。

## 复刻钥匙

1. 轮廓线「找形」般重复描 2-3 遍——一笔定稿的干净线即穿帮。
2. 一页多主题混排+镜像小字绕图生长，笔记密度是身份证。
3. 排线统一左上→右下（左手习惯），墨深随笔速变化，纸带水渍虫蛀折痕。

## 十二、验收清单

1. 轮廓线可见重复描画 2-3 遍的「找形」痕迹。
2. 一页多主题混排，文字绕图生长。
3. 排线方向统一左上→右下。
4. 铁胆墨深浅随笔速变化，非等宽数码线。
5. 红粉笔痕存在且 ≤8% 面积。
6. 做旧三件套至少两件：水渍/虫蛀/折痕。
7. 机械图有可读的联动逻辑（齿轮啮合对得上）。
8. 无现代元素、无彩色、无数字光效。
9. 伪镜像文字不可读（可读的信息由渲染层叠加）。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-cutaway-view',
    name: '剖面爆炸图解',
    nameEn: 'Cutaway & Exploded View',
    category: '插画传统',
    description: 'Stephen Biesty 式钢笔淡彩剖面图：把建筑与机器切开给你看，爆炸图零件沿装配轴散开，藏一个微缩人物彩蛋。硬核科普的黄金标准。',
    suitableFor: '机械原理、建筑与土木、交通工具、人体器官、工厂流程',
    palette: {
      bg: '#F6F2E8',
      primary: '#33302B',
      secondary: '#D9A441',
      accent: ['#C8442E', '#3F6FA6'],
    },
    fonts: { display: '思源黑体标注+仿宋图注 / DIN', body: '思源宋体 / Noto Serif SC' },
    mood: ['诚实', '耐心', '密度', '值得暂停'],
    forbidden: [
      '剖切逻辑不可装配（零件必须对得上轴线）',
      '细节密度不足（要密到「值得暂停看」）',
      '缺少比例尺人物彩蛋',
      '厚涂或重色块压过线稿（水彩淡彩必须让线主导）',
      '标注压图（标注永不压图）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '装配的秩序：power3.out 零件沿轴散开合拢，外壳滑开揭示，无弹跳',
      entranceStyle: 'ent-mask-reveal 剖切线扫过即「切开」+ ent-draw-on 钢笔线稿生长',
      transitionStyle: 'trn-zoom-through 镜头钻进内部漫游 + trn-push 图纸推移',
      notes: '爆炸图沿装配轴散开再合拢是招牌动作（cho-stagger-list 按装配顺序错峰）；cam-pan 横移巡览长剖面；微缩人物彩蛋可轻微 idle 摆动',
    },
    mediumClaim: 'pen and ink cutaway illustration with watercolor washes, DK encyclopedia plate',
    texture: {
      heroTexture: '钢笔线稿（0.2/0.4mm 双线宽）',
      secondary: ['水彩淡彩平涂', '剖切面 45° 细排线填充', '纸纹 5%'],
      grainLevel: 1,
      grainPromptWord: 'light paper grain under ink and wash',
      edgeQuality: 'patient precise pen lines',
      agingLevel: 'new',
    },
    lighting: {
      model: '均匀天光；靠淡彩深浅分层，剖面处轻微加深',
      shadow: '极淡水彩阴影；无戏剧光',
      gradeName: 'encyclopedia daylight wash',
    },
    eraArtifacts: ['钢笔双线宽体系', '45° 剖面排线', '虚线装配轴', '微缩人物彩蛋'],
    promptKit: {
      styleSuffix:
        'intricate cutaway cross-section illustration, Stephen Biesty style DK encyclopedia plate, pen and ink line work in two weights with transparent watercolor washes, a building or machine sliced open revealing every floor and mechanism inside, exploded view parts floating along dashed assembly axes, 45-degree hatching on cut surfaces, tiny labeled human figures hidden for scale and delight, patient hand-drawn technical detail dense enough to pause on, even daylight with pale wash shading, cream paper with light grain, honest engineering clarity, no dramatic lighting no heavy color blocks',
      negativePrompt:
        'no photorealism, no dramatic lighting, no heavy opaque color, no 3d render, no empty minimal composition, no impossible assembly logic, no gradients, no dark shadows, no cartoon exaggeration, no watermark, no text',
      paletteLine:
        'limited palette of paper cream (#F6F2E8), pen brown-black (#33302B), section red (#C8442E), annotation blue (#3F6FA6), wood ochre (#D9A441)',
      bannedWords: ['dramatic', 'moody', 'photorealistic', 'minimal'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F6F2E8',
        '--primary': '#33302B',
        '--secondary': '#D9A441',
        '--accent': '#C8442E',
        '--accent-2': '#3F6FA6',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '诚实而耐心，像一页值得暂停十分钟的百科全书大剖面',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'honest engineering clarity, patient hand-drawn density, dense enough to pause on',
    },
    temperature: {
      axis: 'neutral',
      register: 'encyclopedia-daylight-neutral',
      kelvinHint: '',
      promptWords: 'even daylight over cream paper with pale watercolor washes',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'ink-and-wash paper',
      imperfection: 'light paper grain 5% only, brand-new encyclopedia plate, no aging',
      promptWords: 'light paper grain under pen ink and transparent watercolor wash',
    },
    referenceAnchors: [
      { term: 'Stephen Biesty Incredible Cross-Sections', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '在世插画家名锚，生产 prompt 以 styleSuffix 逐字版本为准；会倾向生成城堡/战舰式宏大剖面与英文标注，需 no text 并声明剖切对象' },
      { term: 'DK encyclopedia cutaway plate', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能引入图注框与页面版式元素' },
    ],
    lightingScript: {
      keySource: 'even skylight',
      direction: 'uniform, shadowless daylight',
      quality: 'soft',
      fillAndShadow: 'palest watercolor shadows, cut surfaces one shade deeper',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'low, everything legible',
      promptLine: 'even encyclopedia daylight with pale wash shading, no dramatic light, clarity above all',
    },
    feelLexicon: [
      { feel: '切开给你看', channel: 'composition', promptPhrase: 'building or machine sliced open revealing every floor and mechanism inside', avoidWords: ['sealed exterior view'] },
      { feel: '装配秩序', channel: 'composition', promptPhrase: 'exploded parts floating equally spaced along dashed assembly axes', avoidWords: ['impossible assembly', 'random scatter'] },
      { feel: '线稿主导', channel: 'surface', promptPhrase: 'two-weight pen line work with transparent washes staying under the ink', avoidWords: ['heavy opaque color', 'painterly'] },
    ],
    negativeDiscipline: [
      { avoid: 'impossible assembly logic', insteadSay: 'every part aligned to its dashed assembly axis, mechanically buildable', severity: 'hard' },
      { avoid: 'dramatic lighting', insteadSay: 'even shadowless daylight where everything reads clearly', severity: 'hard' },
      { avoid: 'heavy color over line', insteadSay: 'pale transparent washes with pen line always dominant', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶油纸底、0.2/0.4mm 双线宽钢笔线、45° 剖面排线、微缩人物彩蛋。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the pen-and-wash technique, assembly axes and hidden scale figures unchanged, change only the machine being cut open。',
    design: `# DESIGN·ds-cutaway-view 剖面爆炸图解 v1.0

## 一、元信息与定位

- id: ds-cutaway-view ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1988-至今（语法可溯技术插画百年传统）｜ 地域：英美科普出版
- 一句话 DNA：「切开给你看」的诚实感——机器与建筑的五脏六腑一览无余。
- 适用：机械原理、建筑与土木、交通工具、人体器官、工厂流程。
- 不适用：抽象概念（无实体可剖）、情绪化叙事、极简风格需求。

## 二、参考源流

- Stephen Biesty《Incredible Cross-Sections》(1992)：城堡/战舰/火箭大剖面。
- David Macaulay《The Way Things Work》：机械原理的幽默图解传统。
- 人工对照基准：Biesty 的战列舰剖面、Macaulay 的杠杆章节页、DK 百科剖视插页。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F6F2E8 | paper cream | 约 40% |
| 主色 | #33302B | pen brown-black | 约 25% |
| 结构 | #D9A441 | wood ochre | 约 15% |
| 强调-红 | #C8442E | section red | 约 10% |
| 强调-蓝 | #3F6FA6 | annotation blue | 约 10% |

- 水彩淡彩低饱和 + 线稿主导：颜色是辅助信息层（红=剖切处，蓝=标注系统）。
- 渐变政策：只允许水彩淡彩的自然深浅，禁数字渐变。

## 四、光线模型

- 光照模型：均匀天光——没有戏剧性光源，一切为看清服务。
- layering 规则：靠淡彩深浅分层，剖面处轻微加深一档。
- 阴影规则：极淡水彩阴影。调色风格名：encyclopedia daylight wash。

## 五、质感与瑕疵参数

- 主纹理：钢笔线稿，0.2/0.4mm 双线宽体系（grainLevel 1，prompt 词 light paper grain under ink and wash）。
- 次纹理：水彩淡彩平涂；剖切面用 45° 细排线填充。
- 伪影清单：纸纹 5%；无做旧（这是崭新的百科全书插页）。
- 边缘品质：patient precise pen lines——耐心是可见的。

## 六、形状与线条

- 形状基元：斜切剖视/分层揭开的体块；爆炸图零件沿装配轴等距散开。
- 虚线装配线连接零件与原位；剖切逻辑必须真实可装配。
- 描边：双线宽体系——外轮廓 0.4mm、内部细节 0.2mm。
- 负空间：密度即风格——细节多到值得暂停，但标注区留白。

## 七、材质媒介宣称

- mediumClaim（逐字）：pen and ink cutaway illustration with watercolor washes, DK encyclopedia plate
- 材质隐喻：诚实=剖切面；秩序=装配轴虚线；比例与趣味=微缩人物彩蛋；材质区分=淡彩色相（木=赭、金属=灰蓝）。
- 表面处理：哑光纸面。

## 八、构图与版式

- 主构图：斜 3/4 视角的大剖面体（建筑切竖剖、机器切横剖）。
- 爆炸图零件沿装配轴等距散开+虚线连接。
- 微缩人物彩蛋：至少藏一个小人做比例尺与趣味点。
- 标注永不压图：引出线把标注引到图外空白区；字幕安全区底部 12%。

## 九、字体与图文政策

- display：思源黑体标注（拉丁回退 DIN 类工程标注体）+ 引出线编号。
- body：思源宋体；图注用仿宋。
- 图内文字政策：默认 no text；标注与编号由渲染层叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  intricate cutaway cross-section illustration, Stephen Biesty style DK encyclopedia plate, pen and ink line work in two weights with transparent watercolor washes, a building or machine sliced open revealing every floor and mechanism inside, exploded view parts floating along dashed assembly axes, 45-degree hatching on cut surfaces, tiny labeled human figures hidden for scale and delight, patient hand-drawn technical detail dense enough to pause on, even daylight with pale wash shading, cream paper with light grain, honest engineering clarity, no dramatic lighting no heavy color blocks
- 负面内联：no photorealism, no dramatic lighting, no heavy opaque color, no 3d render, no empty minimal composition, no impossible assembly logic, no gradients, no dark shadows, no cartoon exaggeration, no watermark, no text
- 色板行：limited palette of paper cream (#F6F2E8), pen brown-black (#33302B), section red (#C8442E), annotation blue (#3F6FA6), wood ochre (#D9A441)
- 示例·远景：A lighthouse sliced vertically showing every room machinery and staircase with tiny keepers at work, 加 styleSuffix。
- 示例·中景：A bicycle hub exploded along its axle with parts spaced on dashed lines, 加 styleSuffix。
- 示例·特写：Close-up of a cut surface with 45-degree hatching where a gear meshes into its housing, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：装配的秩序——power3.out 零件沿轴散开合拢，无弹跳。
- 入场：ent-mask-reveal（剖切线扫过即「切开」，遮罩沿剖切方向）+ ent-draw-on（钢笔线稿生长）。
- 招牌：爆炸图沿装配轴散开再合拢，cho-stagger-list 按装配顺序错峰（80ms）。
- 相机：trn-zoom-through 钻进内部漫游；cam-pan 横移巡览长剖面（视差分层）。
- 强调：emp-pulse 点亮当前讲解零件；微缩人物彩蛋 amb-breathing 轻微摆动。

## 复刻钥匙

1. 剖切逻辑真实可装配：爆炸零件沿虚线装配轴等距散开，对不上轴即废。
2. 钢笔双线宽（外 0.4/内 0.2mm）主导+水彩淡彩永远让线，剖面 45° 排线。
3. 细节密到「值得暂停」+至少一个微缩人物彩蛋做比例尺。

## 十二、验收清单

1. 剖切逻辑真实可装配：零件对得上装配轴。
2. 细节密度「值得暂停看」：内部机构 ≥5 组可辨。
3. 微缩人物彩蛋在场（比例尺+趣味）。
4. 双线宽钢笔体系可读（外粗内细）。
5. 剖切面有 45° 排线填充。
6. 水彩淡彩不压线稿，线主导。
7. 均匀天光，无戏剧性光影。
8. 爆炸零件沿轴等距+虚线连接。
9. 图内无 AI 文字，标注由渲染层引出线叠加。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-isometric-tech',
    name: '等距技术插画',
    nameEn: 'Isometric Technical Illustration',
    category: '插画传统',
    description: '30° 轴测投影的「上帝工程视角」：无灭点无视角偏见，三面明度公式化，模块方块搭建系统沙盘。流程与系统可视化之王。',
    suitableFor: '数据中心与网络、供应链、城市系统、生产流程、算法可视化',
    palette: {
      bg: '#EEF2F7',
      primary: '#2A2F3A',
      secondary: '#3D5AFE',
      accent: ['#19B5A5', '#FF8A3D'],
    },
    fonts: { display: '思源黑体小标签+引出线 / IBM Plex', body: '思源黑体 / Noto Sans SC' },
    mood: ['全知', '秩序', '沙盘', '模块化'],
    forbidden: [
      '透视灭点混入（一根斜线错角度全盘崩）',
      '三面明度乱序（顶 100%/左 85%/右 70% 公式固定）',
      '投影带透视（投影是 30° 平行四边形色块）',
      '标签随轴倾斜（标签永远水平）',
      '手绘抖动线条',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '沙盘的精准滑移：power3.out 沿 30° 轴滑入，extrude 拔地而起，零弹跳',
      entranceStyle: 'ent-rise 方块 extrude 拔地而起 + ent-slide-fade 沿 30° 轴滑移入位',
      transitionStyle: 'trn-push 相机平移跨越「城市」+ trn-zoom-through 钻进某个模块内部',
      notes: '传送带与管线流动用匀速循环（机械语义豁免）；cho-stagger-list 按系统拓扑顺序错峰搭建；cam-pan 巡览必须带视差',
    },
    mediumClaim: 'clean vector isometric infographic diorama, 30-degree axonometric',
    texture: {
      heroTexture: '矢量平涂零噪点',
      secondary: ['可选 4% 细颗粒防塑料感', '1px 深色描线（可选）'],
      grainLevel: 0,
      grainPromptWord: 'clean flat vector surfaces',
      edgeQuality: 'crisp vector edges at exact 30-degree angles',
      agingLevel: 'new',
    },
    lighting: {
      model: '伪光照公式：顶面 100% 明度、左面 85%、右面 70%——光是公式不是物理',
      shadow: '30° 平行四边形淡色块投影，平行不透视',
      gradeName: 'axonometric three-tone',
    },
    eraArtifacts: ['三面明度公式', '30° 平行投影', '标签芯片与引出线'],
    promptKit: {
      styleSuffix:
        'isometric technical illustration, clean vector 30-degree axonometric projection with no vanishing point, modular building blocks pipelines and conveyor systems assembled like a living diorama, strict three-tone face shading with top faces lightest left faces medium right faces darkest, cool blue palette with teal pipes and one orange accent module, parallelogram-shaped flat shadows cast at 30 degrees, tiny horizontal label chips with thin leader lines, rounded pipe corners, crisp vector edges on a cool white ground, infographic sandbox clarity, no perspective distortion no hand-drawn wobble',
      negativePrompt:
        'no perspective vanishing points, no hand-drawn lines, no photorealism, no realistic lighting, no gradients except three-tone faces, no grunge texture, no tilted labels, no 3d render softness, no drop shadow blur, no watermark, no text',
      paletteLine:
        'limited palette of cool white (#EEF2F7), deep navy line (#2A2F3A), primary blue (#3D5AFE), teal green (#19B5A5), accent orange (#FF8A3D)',
      bannedWords: ['perspective', 'wobble', 'photorealistic', 'painterly'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EEF2F7',
        '--primary': '#2A2F3A',
        '--secondary': '#3D5AFE',
        '--accent': '#19B5A5',
        '--accent-2': '#FF8A3D',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '全知而有序，像从左上方俯瞰一座精确到毫米的系统沙盘',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'infographic sandbox clarity, godlike axonometric overview, modular engineered order',
    },
    temperature: {
      axis: 'cool',
      register: 'cool-white-diagram',
      kelvinHint: '',
      promptWords: 'cool white ground with primary blue and teal, one orange focus module',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'flat vector surface',
      imperfection: 'none by default (absolute precision is the credibility); optional 4% fine grain against plastic feel',
      promptWords: 'clean flat vector surfaces with crisp edges at exact 30-degree angles',
    },
    referenceAnchors: [
      { term: '30-degree axonometric projection', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成信息图沙盘构图与标签芯片，标签需水平且由渲染层排版' },
      { term: 'SaaS isometric infographic diorama', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能引入服务器/云图标等 IT 语汇，非 IT 题材需声明模块内容' },
    ],
    lightingScript: {
      keySource: 'formula light (not physical)',
      direction: 'implied from upper left',
      quality: 'flat',
      fillAndShadow: 'top faces 100%, left 85%, right 70%; shadows are 30-degree parallelograms',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'three-tone face steps, uniform across the scene',
      promptLine: 'strict three-tone face shading, top lightest left medium right darkest, flat parallelogram shadows at 30 degrees',
    },
    feelLexicon: [
      { feel: '上帝工程视角', channel: 'composition', promptPhrase: 'no vanishing point, everything measurable from a top-left overview', avoidWords: ['perspective distortion', 'dramatic angle'] },
      { feel: '模块沙盘', channel: 'composition', promptPhrase: 'modular blocks pipelines and conveyors assembled on a 30-degree grid', avoidWords: ['organic freeform shapes'] },
      { feel: '焦点重音', channel: 'color', promptPhrase: 'one orange accent module among cool blue and teal systems', avoidWords: ['multiple competing accents'] },
    ],
    negativeDiscipline: [
      { avoid: 'perspective vanishing points', insteadSay: 'pure 30-degree axonometric parallels, verticals and ±30 lines only', severity: 'hard' },
      { avoid: 'random face shading', insteadSay: 'fixed three-tone formula: top 100, left 85, right 70 percent', severity: 'hard' },
      { avoid: 'tilted labels', insteadSay: 'horizontal label chips with thin leader lines, never rotated', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：冷白底、垂直+±30° 两种角度、三面明度公式、橙色只给焦点模块。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the axonometric grid, three-tone shading and label discipline unchanged, change only the system being modeled。',
    design: `# DESIGN·ds-isometric-tech 等距技术插画 v1.0

## 一、元信息与定位

- id: ds-isometric-tech ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1822 系统化-至今 ｜ 地域：工程制图/信息图全球语言
- 一句话 DNA：无灭点=无视角偏见，一切等比可量——「上帝的工程视角」。
- 适用：数据中心与网络、供应链、城市系统、生产流程、算法流程可视化。
- 不适用：情绪叙事、有机生命特写、需要镜头透视冲击的场面。

## 二、参考源流

- 1822 年 William Farish 系统化等距投影；轴测法可溯中国界画传统（《清明上河图》的平行透视）。
- 现代工程制图与 SaaS 信息图的标配语言。
- 人工对照基准：经典等距信息图沙盘、数据中心拓扑图、供应链流程沙盘插画。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #EEF2F7 | cool white | 约 40% |
| 主色 | #2A2F3A | deep navy line | 约 15% |
| 结构 | #3D5AFE | primary blue | 约 20% |
| 强调-青 | #19B5A5 | teal green | 约 15% |
| 强调-橙 | #FF8A3D | accent orange | ≤10% |

- 冷调中饱和；同色三面法：一个体块的三个面由同色相的三档明度构成。
- 橙色只给「当前讲解的模块」；渐变政策：禁止（三面明度差不算渐变）。

## 四、光线模型

- 光照模型：伪光照公式化——顶面 100% 明度、左面 85%、右面 70%。光是公式不是物理。
- 投影规则：30° 平行四边形淡色块，平行不透视，方向全图统一。
- 调色风格名：axonometric three-tone。

## 五、质感与瑕疵参数

- 主纹理：矢量平涂零噪点（grainLevel 0，prompt 词 clean flat vector surfaces）。
- 可选项：4% 细颗粒防塑料感；1px 深色描线。
- 伪影清单：无——本风格的可信度来自绝对精确。
- 边缘品质：crisp vector edges at exact 30-degree angles。

## 六、形状与线条

- 角度铁律：全部线条只有垂直与 ±30° 两种角度——一根斜线错角度全盘崩。
- 形状基元：模块化方块、管线（转角圆化）、传送带、芯片状标签。
- 描边：可选 1px 深藏青描线，全图统一有或无。
- 负空间：沙盘四周留白，系统悬浮在冷白底上。

## 七、材质媒介宣称

- mediumClaim（逐字）：clean vector isometric infographic diorama, 30-degree axonometric
- 材质隐喻：系统=模块方块；数据流=管线与传送带；焦点=橙色模块；层级=堆叠高度。
- 表面处理：matte 矢量平涂。

## 八、构图与版式

- 构图：30° 网格上的系统沙盘，视线从左上俯瞰。
- 模块沿网格对齐，间距等距；管线转角圆化。
- 一屏模块组 ≤6；字幕安全区底部 12%。
- 背景政策：冷白底，可有极淡的等距网格线（8% 透明度）。

## 九、字体与图文政策

- display：思源黑体小标签（拉丁回退 IBM Plex/DIN 类），标签做成水平芯片+引出线。
- body：思源黑体。
- 标签铁律：标签永远水平放置，不随 30° 轴倾斜。
- 图内文字政策：默认 no text；标签芯片由渲染层水平叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  isometric technical illustration, clean vector 30-degree axonometric projection with no vanishing point, modular building blocks pipelines and conveyor systems assembled like a living diorama, strict three-tone face shading with top faces lightest left faces medium right faces darkest, cool blue palette with teal pipes and one orange accent module, parallelogram-shaped flat shadows cast at 30 degrees, tiny horizontal label chips with thin leader lines, rounded pipe corners, crisp vector edges on a cool white ground, infographic sandbox clarity, no perspective distortion no hand-drawn wobble
- 负面内联：no perspective vanishing points, no hand-drawn lines, no photorealism, no realistic lighting, no gradients except three-tone faces, no grunge texture, no tilted labels, no 3d render softness, no drop shadow blur, no watermark, no text
- 色板行：limited palette of cool white (#EEF2F7), deep navy line (#2A2F3A), primary blue (#3D5AFE), teal green (#19B5A5), accent orange (#FF8A3D)
- 示例·远景：A whole data center city in isometric view with server blocks cooling pipes and one orange focus rack, 加 styleSuffix。
- 示例·中景：A supply chain segment where boxes ride a conveyor between two modular warehouses, 加 styleSuffix。
- 示例·特写：Close-up of one isometric cube showing its three-tone faces and a rounded pipe joint, 加 styleSuffix。

## 十一、动效人格

- 能量 medium；缓动人格：沙盘的精准滑移——power3.out 沿 30° 轴滑入，零弹跳。
- 入场：ent-rise（方块 extrude 拔地而起，变换原点在底面）+ ent-slide-fade（沿 30° 轴滑移）。
- 循环：传送带与管线流动用匀速循环（机械语义豁免匀速禁令）。
- 编排：cho-stagger-list 按系统拓扑顺序错峰搭建（上游先亮）；emp-pulse 点亮当前模块。
- 相机：cam-pan 巡览「城市」必须带 cho-parallax-layers 视差；转场 trn-push 与 trn-zoom-through（钻进模块内部）。

## 复刻钥匙

1. 角度铁律：全画只有垂直与 ±30° 两种线，一根斜线错角度全盘崩。
2. 三面明度公式（顶 100/左 85/右 70）+30° 平行四边形投影——光是公式不是物理。
3. 模块方块+圆角管线搭系统沙盘，橙色只点亮「当前讲解」模块，标签永远水平。

## 十二、验收清单

1. 全部斜线严格 ±30°，无透视灭点。
2. 三面明度公式正确：顶最亮、左居中、右最暗。
3. 投影是 30° 平行四边形色块，平行不透视。
4. 标签全部水平，不随轴倾斜。
5. 管线转角圆化，模块对齐网格。
6. 橙色只出现在当前焦点模块。
7. 矢量边缘锐利，无手绘抖动。
8. 曲线均以阶梯/斜面近似（等距世界无自由曲线）。
9. 图内无 AI 文字，标签由渲染层叠加。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-ukiyoe',
    name: '浮世绘木版',
    nameEn: 'Ukiyo-e Woodblock',
    category: '插画传统',
    description: '江户木版画语法：墨线主版勾勒万物，普鲁士蓝 bokashi 手工渐变，浪花程式化成鹰爪。一道浪就是流体力学教科书。',
    suitableFor: '海洋与波浪物理、气象、地震地质、江户科技史',
    palette: {
      bg: '#EFE3C1',
      primary: '#2B2B28',
      secondary: '#274472',
      accent: ['#C79A48', '#C97F6E'],
    },
    fonts: { display: '毛笔楷/隶书竖排题签', body: '思源宋体 / Noto Serif SC' },
    mood: ['程式', '装饰', '静谧张力', '江户'],
    forbidden: [
      '浪/云画成写实（必须程式化成图案）',
      '缺少墨线主版（一切形都由主版勾勒）',
      '全画无 bokashi 渐变（一处手工渐变是身份证）',
      '西式光影与投影',
      '色数超过套版逻辑（4-5 版之外无新色）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '逐版套色的仪式：power2.inOut 分层显影（墨线→蓝→赭），横向卷轴平移',
      entranceStyle: 'ent-draw-on 墨线主版先行 + ent-mask-reveal 套色版逐层「印」上',
      transitionStyle: 'trn-push 横向卷轴平移 + trn-wipe-mask（浪形遮罩扫过）',
      notes: '浪花逐帧程式化翻卷用 8 帧循环；印章「啪」落款用 ent-pop-scale（一次，过冲 4%）；cho-parallax-layers 远山近浪分层平移',
    },
    mediumClaim: 'Edo period ukiyo-e woodblock print on washi paper with bokashi gradation',
    texture: {
      heroTexture: '木版套色平涂+版木纹理透出 5%',
      secondary: ['bokashi 手工渐变（天空顶部一条深蓝晕染）', '套版偏移 0.5mm', '和纸纤维'],
      grainLevel: 1,
      grainPromptWord: 'washi paper fiber and faint woodgrain',
      edgeQuality: 'keyblock ink outlines with slight registration offset',
      agingLevel: 'aged',
    },
    lighting: {
      model: '无光影，平面分层；远山淡近物深的空气透视',
      shadow: '无投影；深浅=远近',
      gradeName: 'prussian blue woodblock',
    },
    eraArtifacts: ['bokashi 手工渐变', '套版偏移 0.5mm', '版木纹理透出 5%', '和纸纤维', '朱文印章'],
    promptKit: {
      styleSuffix:
        'ukiyo-e woodblock print style, Hokusai great wave lineage, Edo period Japanese print on washi paper, keyblock ink outlines defining every form, flat layered color separation in prussian blue ochre and muted rose, bokashi hand-wiped gradation band across the sky top, stylized claw-like foam curves and patterned clouds, distant forms paler for atmospheric depth, faint woodgrain showing through flat inks, slight 0.5mm registration offset, vertical title cartouche zone with red seal, horizontal scroll composition, decorative flatness with observational precision, no western shading no photorealism',
      negativePrompt:
        'no realistic water rendering, no western light and shadow, no gradients except bokashi band, no photorealism, no 3d render, no outlines missing, no saturated neon colors, no modern elements, no heavy grunge, no watermark, no text',
      paletteLine:
        'limited palette of washi cream (#EFE3C1), sumi ink (#2B2B28), prussian blue (#274472), ochre gold (#C79A48), muted rose (#C97F6E)',
      bannedWords: ['realistic', 'western shading', 'neon', 'photorealistic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE3C1',
        '--primary': '#2B2B28',
        '--secondary': '#274472',
        '--accent': '#C79A48',
        '--accent-2': '#C97F6E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.05,
    },
    firstImpression: {
      oneLiner: '静谧而有张力，像一道被程式化成鹰爪的浪悬停在和纸上',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'decorative flatness with observational precision, stylized pattern curves, serene woodblock stillness',
    },
    temperature: {
      axis: 'cool',
      register: 'prussian-blue-on-warm-washi',
      kelvinHint: '',
      promptWords: 'cool prussian blue playing against warm washi cream paper',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'washi paper with ink sunk in',
      imperfection: '0.5mm registration offset, faint woodgrain 5% through flat inks, hand-uneven bokashi band',
      promptWords: 'washi paper fiber and faint woodgrain showing through flat inks',
    },
    referenceAnchors: [
      { term: 'Hokusai Great Wave off Kanagawa', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成巨浪+富士山+小船构图与题签框，非海浪题材需声明主体' },
      { term: 'Edo woodblock printing (nishiki-e)', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能引入朱文印章与假名伪文字，需 no text 由渲染层排题签' },
    ],
    lightingScript: {
      keySource: 'none: flat layered planes',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, depth as paleness (distant forms lighter)',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'ink line vs flat color plates, moderate',
      promptLine: 'no western light and shadow, atmospheric depth carried by paler distant forms and flat color plates',
    },
    feelLexicon: [
      { feel: '程式化提纯', channel: 'composition', promptPhrase: 'stylized claw-like foam curves and patterned swirl clouds', avoidWords: ['realistic water rendering'] },
      { feel: '墨线骨架', channel: 'composition', promptPhrase: 'keyblock ink outlines defining every form with carved-blade character', avoidWords: ['lineless color fields'] },
      { feel: '手工渐变', channel: 'surface', promptPhrase: 'one bokashi hand-wiped gradation band across the sky top', avoidWords: ['digital smooth gradients everywhere'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic waves and clouds', insteadSay: 'foam stylized into claw patterns, clouds into swirl motifs', severity: 'hard' },
      { avoid: 'western shading and cast shadows', insteadSay: 'flat layered color plates with paler distance', severity: 'hard' },
      { avoid: 'colors beyond the plate count', insteadSay: 'keyblock ink plus three or four color plates only', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：和纸米底、墨线主版勾勒一切、普鲁士蓝主导、bokashi 渐变一处+套版偏移 0.5mm。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the keyblock outlines, prussian blue plates and bokashi band unchanged, change only the scene subject。',
    design: `# DESIGN·ds-ukiyoe 浮世绘木版 v1.0

## 一、元信息与定位

- id: ds-ukiyoe ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：江户后期（1830s 巅峰）｜ 地域：日本
- 一句话 DNA：一道浪就是流体力学教科书——平面装饰性与自然观察力的极致平衡。
- 适用：海洋与波浪物理、气象、地震与地质、江户科技史、季风气候。
- 不适用：现代科技产品、需要写实光影的题材、快节奏高能内容。

## 二、参考源流

- 江户木版画工艺链：绘师→雕师→摺师的套版体系。
- 葛饰北斋《神奈川冲浪里》(1831-33)：普鲁士蓝（北斋蓝）套色 + bokashi 手工渐变拓印。
- 人工对照基准：《神奈川冲浪里》、《凯风快晴》、歌川广重《大桥骤雨》。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #EFE3C1 | washi cream | 约 35% |
| 主色 | #2B2B28 | sumi ink | 约 15% |
| 结构 | #274472 | prussian blue | 约 30% |
| 强调-赭 | #C79A48 | ochre gold | 约 12% |
| 强调-红 | #C97F6E | muted rose | 约 8% |

- 冷蓝主导暖纸：普鲁士蓝做戏，和纸米是舞台。
- 套版逻辑：墨线主版+3-4 块套色版，色数即版数，禁新色。
- 渐变政策：仅允许 bokashi 手工渐变（一处，通常在天空顶部或水深处）。

## 四、光线模型

- 光照模型：无光影，平面分层。
- 空气透视：远山淡近物深——深浅就是远近。
- 阴影规则：无投影。调色风格名：prussian blue woodblock。

## 五、质感与瑕疵参数

- 主纹理：木版套色平涂+版木纹理透出 5%（grainLevel 1，prompt 词 washi paper fiber and faint woodgrain）。
- 次纹理：和纸纤维；bokashi 渐变的手工不均匀。
- 伪影清单：套版偏移 0.5mm、版木纹理、朱文印章。
- 边缘品质：keyblock ink outlines——墨线主版勾勒一切形。

## 六、形状与线条

- 形状基元：程式化曲线——浪花的「鹰爪」式泡沫、云的涡卷图案、山的等高线式轮廓。
- 铁律：浪/云必须程式化成图案而非写实——图案化是观察后的提纯。
- 描边：墨线主版等级分明（主形粗、细节细），线是版刻出来的（有刀味）。
- 负空间：横长构图的天空与水面留白。

## 七、材质媒介宣称

- mediumClaim（逐字）：Edo period ukiyo-e woodblock print on washi paper with bokashi gradation
- 材质隐喻：力=鹰爪浪；气象=涡卷云；季节=套色版的色调选择；签名=题签与印章。
- 表面处理：和纸哑光，油墨吸入纤维。

## 八、构图与版式

- 横长构图（大判横绘比例），近大远小的三层景深（近浪/中景/远山）。
- 视觉张力：程式化大曲线（浪）与静止小主体（山/船）对置。
- 竖排题签矩形区在画角+朱文印章。
- 字幕安全区底部 12%；题签区避开安全区。

## 九、字体与图文政策

- display：毛笔楷/隶书字体竖排于题签框内。
- body：思源宋体。
- 图内文字政策：默认 no text（假名汉字乱码风险），题签文字由渲染层竖排叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  ukiyo-e woodblock print style, Hokusai great wave lineage, Edo period Japanese print on washi paper, keyblock ink outlines defining every form, flat layered color separation in prussian blue ochre and muted rose, bokashi hand-wiped gradation band across the sky top, stylized claw-like foam curves and patterned clouds, distant forms paler for atmospheric depth, faint woodgrain showing through flat inks, slight 0.5mm registration offset, vertical title cartouche zone with red seal, horizontal scroll composition, decorative flatness with observational precision, no western shading no photorealism
- 负面内联：no realistic water rendering, no western light and shadow, no gradients except bokashi band, no photorealism, no 3d render, no outlines missing, no saturated neon colors, no modern elements, no heavy grunge, no watermark, no text
- 色板行：limited palette of washi cream (#EFE3C1), sumi ink (#2B2B28), prussian blue (#274472), ochre gold (#C79A48), muted rose (#C97F6E)
- 示例·远景：A great wave curling over a tiny weather station, distant volcano pale on the horizon, 加 styleSuffix。
- 示例·中景：A seismograph pavilion by the shore under patterned storm clouds with a bokashi sky band, 加 styleSuffix。
- 示例·特写：Close-up of claw-like foam fingers breaking against a stone pier, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：逐版套色的仪式——power2.inOut 分层显影（墨线→蓝→赭）。
- 入场：ent-draw-on（墨线主版先行）+ ent-mask-reveal（套色版逐层「印」上，每版一次擦过）。
- 程式循环：浪花逐帧翻卷用 8 帧循环（程式化动画，非物理模拟）。
- 落款：印章「啪」落款用 ent-pop-scale 一次（过冲 4%）；题签用 ent-text-cascade 竖排浮现。
- 转场：trn-push（横向卷轴平移）+ trn-wipe-mask（浪形遮罩扫过）；cho-parallax-layers 远山近浪分层。

## 复刻钥匙

1. 墨线主版勾勒万物（刀味分级：主形粗细节细），无线色块即穿帮。
2. 浪必须程式化成「鹰爪」泡沫、云成涡卷图案——图案化是观察后的提纯。
3. 普鲁士蓝+3-4 套色版做戏，bokashi 手工渐变一处+0.5mm 套版偏移是身份证。

## 十二、验收清单

1. 墨线主版勾勒一切形，无「无线」色块。
2. 浪/云程式化成图案（鹰爪泡沫、涡卷云），无写实渲染。
3. bokashi 手工渐变恰好一处。
4. 套色 4-5 版逻辑内，无新色。
5. 套版偏移约 0.5mm 可感。
6. 远山淡近物深的空气透视成立。
7. 和纸纤维与版木纹理透出。
8. 题签区+印章位预留（渲染层叠加）。
9. 无西式光影投影。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-inkwash-anim',
    name: '水墨动画',
    nameEn: 'Chinese Ink-wash Animation',
    category: '插画传统',
    description: '1960 上海美影厂《小蝌蚪找妈妈》语法：无轮廓线、墨分五色、留白即天地水。齐白石式的柔体墨团，讲生命与水时意境无敌。',
    suitableFor: '水与流体、两栖生物生命周期、生态诗意叙事、茶药草文化',
    palette: {
      bg: '#F5EFE3',
      primary: '#22201C',
      secondary: '#8C8677',
      accent: ['#B03A2E'],
    },
    fonts: { display: '书法行草题跋竖排', body: '思源宋体细字 / Noto Serif SC' },
    mood: ['气韵', '空灵', '柔体', '动静相生'],
    forbidden: [
      '轮廓线（禁轮廓线！形靠墨面浓淡塑造）',
      '留白不足 50%（敢空才像）',
      '洇散边缘均匀规则（生宣的洇散必须不均匀）',
      '朱砂印之外的任何彩色',
      '硬边几何与现代 UI 元素',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '墨滴入水的晕开：power2.out 极缓，sine.inOut 漂移，慢到近乎静止',
      entranceStyle: 'ent-blur-focus 墨晕显影 + ent-mask-reveal 从落笔点晕开',
      transitionStyle: 'trn-defocus-dissolve 墨色叠化 + trn-wipe-mask（墨晕蔓延驱动），禁硬切',
      notes: '鱼虾游动用柔体形变（squash 幅度 3-5%）；留白处 amb-float-drift 周期 10-15s 近乎静止；时长档位整体放宽 20%（慢即气韵）；朱砂印全片落一次',
    },
    mediumClaim: '1960 Shanghai shuimo animation cel, graded ink blobs on rice paper without outlines',
    texture: {
      heroTexture: '墨在生宣上的洇散边缘（羽化 3-8px 不均匀）',
      secondary: ['飞白枯笔纹', '水痕环', '纸帘纹 3%'],
      grainLevel: 1,
      grainPromptWord: 'rice paper fiber with uneven ink bleed',
      edgeQuality: 'soft uneven ink-bleed edges, no outlines',
      agingLevel: 'timeless',
    },
    lighting: {
      model: '无光影体系；浓淡=远近=虚实',
      shadow: '无投影；大面积留白即天地水',
      gradeName: 'five-tone ink wash',
    },
    eraArtifacts: ['生宣洇散不均匀', '飞白枯笔', '水痕环', '朱文印章一方'],
    promptKit: {
      styleSuffix:
        'Chinese shuimo ink wash animation style, 1960 Shanghai animation studio lineage, Qi Baishi inspired, tadpoles shrimp and fish painted as soft graded ink blobs with absolutely no outlines, ink bleeding unevenly into raw rice paper with feathered 3 to 8 pixel edges, five tones of black from charcoal to palest wash, dry-brush flying white streaks, vast empty negative space reading as water and sky, one small red seal stamp accent, water stain rings, lyrical minimalism where stillness dominates, soft organic forms breathing, no hard edges no bright colors',
      negativePrompt:
        'no outlines, no hard geometric edges, no saturated colors except one red seal, no photorealism, no 3d render, no gradients other than ink wash, no modern ui elements, no busy composition, no western shading, no watermark, no text',
      paletteLine:
        'limited palette of rice paper (#F5EFE3), focal ink black (#22201C), pale ink gray (#8C8677), faint wash (#D6D0C0), cinnabar seal red (#B03A2E)',
      bannedWords: ['outline', 'vibrant', 'sharp', 'busy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5EFE3',
        '--primary': '#22201C',
        '--secondary': '#8C8677',
        '--accent': '#B03A2E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.05,
    },
    firstImpression: {
      oneLiner: '空灵而有气韵，像一滴墨在生宣上缓缓晕开成一群蝌蚪',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'lyrical minimalism where stillness dominates, soft breathing organic forms, vast contemplative emptiness',
    },
    temperature: {
      axis: 'neutral',
      register: 'ink-on-rice-paper',
      kelvinHint: '',
      promptWords: 'warm rice paper carrying five neutral tones of black ink',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'raw rice paper (sheng xuan)',
      imperfection: 'uneven ink bleed feathered 3-8px, dry-brush flying white, water stain rings, 3% chain lines',
      promptWords: 'rice paper fiber with uneven ink bleed and dry-brush streaks',
    },
    referenceAnchors: [
      { term: 'Little Tadpoles Look for Mama (1960 shuimo animation)', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成蝌蚪/虾蟹等齐白石母题，非水生题材需声明主体' },
      { term: 'Qi Baishi ink shrimp', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '会强化册页式边角构图与题跋印章位，主体易被拉向虾蟹形态' },
    ],
    lightingScript: {
      keySource: 'none: ink tone is space',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, depth equals ink darkness (dark near, pale far)',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'five ink tones on paper white, gentle',
      promptLine: 'no lighting system at all, nearness and solidity carried purely by five graded ink tones',
    },
    feelLexicon: [
      { feel: '计白当黑', channel: 'composition', promptPhrase: 'vast empty negative space reading as water and sky', avoidWords: ['busy composition', 'filled background'] },
      { feel: '柔体呼吸', channel: 'composition', promptPhrase: 'creatures as soft graded ink blobs with springy calligraphic curves', avoidWords: ['hard geometric edges', 'outlines'] },
      { feel: '生宣体温', channel: 'surface', promptPhrase: 'ink blooming unevenly into raw paper with feathered edges and water rings', avoidWords: ['uniform digital feathering'] },
    ],
    negativeDiscipline: [
      { avoid: 'outlines of any kind', insteadSay: 'forms shaped only by graded ink tone and brush pressure', severity: 'hard' },
      { avoid: 'less than half the frame empty', insteadSay: 'negative space over 50 percent, emptiness as the protagonist', severity: 'hard' },
      { avoid: 'any color beyond one cinnabar seal', insteadSay: 'five tones of black with a single small red seal stamp', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：生宣米白底、墨分五色零轮廓、留白 ≥50%、朱砂印至多一方。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the outline-free ink blobs, five-tone wash and vast emptiness unchanged, change only the creatures or scene。',
    design: `# DESIGN·ds-inkwash-anim 水墨动画 v1.0

## 一、元信息与定位

- id: ds-inkwash-anim ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1960s ｜ 地域：中国上海
- 一句话 DNA：墨分五色、计白当黑——「少即是多」的东方呼吸感。
- 适用：水与流体、两栖生物生命周期、生态诗意叙事、中国科技史、茶/药草文化。
- 不适用：数据密集图表、高能快节奏、现代科技产品。

## 二、参考源流

- 1960 上海美术电影制片厂《小蝌蚪找妈妈》：世界首部水墨动画，取材齐白石《蛙声十里出山泉》。
- 工艺：无轮廓线、分层摄影多次曝光摄成；苏州园林式留白哲学。
- 人工对照基准：《小蝌蚪找妈妈》帧、《牧笛》水牛段落、齐白石虾蟹册页。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #F5EFE3 | rice paper | 约 55% |
| 主色 | #22201C | focal ink black | 约 15% |
| 结构 | #8C8677 | pale ink gray | 约 20% |
| 极淡晕 | #D6D0C0 | faint wash | 约 8% |
| 强调 | #B03A2E | cinnabar seal red | ≤2% |

- 单色系+一点朱：墨的五个浓淡阶承担一切层次，朱砂只在印章处出现一次。
- 渐变政策：只有墨晕的自然过渡；禁数字线性渐变。

## 四、光线模型

- 光照模型：无光影体系。浓淡=远近=虚实，墨阶就是空间。
- 留白规则：大面积留白即天地水——观众自动补全环境。
- 阴影规则：无投影。调色风格名：five-tone ink wash。

## 五、质感与瑕疵参数

- 主纹理：墨在生宣上的洇散边缘——羽化 3-8px 且必须不均匀（grainLevel 1，prompt 词 rice paper fiber with uneven ink bleed）。
- 次纹理：飞白枯笔纹（笔速快处露纸）、水痕环（墨水干涸边界）。
- 伪影清单：纸帘纹 3%、朱文印章一方。
- 边缘品质：soft uneven ink-bleed edges——均匀羽化是数码感，不均匀才是生宣。

## 六、形状与线条

- 铁律：禁轮廓线！以笔触面塑形，一笔成形的书法性运笔。
- 形状基元：柔体墨团（蝌蚪/鱼虾）、弹性曲线（虾须蛙腿）、山形淡墨面。
- 描边：不存在描边这个概念。
- 负空间：留白 ≥50%——空是画面的主角。

## 七、材质媒介宣称

- mediumClaim（逐字）：1960 Shanghai shuimo animation cel, graded ink blobs on rice paper without outlines
- 材质隐喻：生命=柔体墨团；水=留白；风与气=飞白；时间=墨的干湿变化。
- 表面处理：生宣哑光，墨色吸入纤维。

## 八、构图与版式

- 边角构图：主体偏居一角，对角留大片白。
- 视线动线随「笔势」走：S 形或对角引导。
- 一屏主体 1-3 个墨团生物；字幕安全区底部 12%。
- 题跋竖排+印章遵典（右上题、左下印）。

## 九、字体与图文政策

- display：书法行草题跋竖排（装饰性）。
- body：思源宋体细字，字少而空。
- 图内文字政策：默认 no text；题跋由渲染层竖排叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Chinese shuimo ink wash animation style, 1960 Shanghai animation studio lineage, Qi Baishi inspired, tadpoles shrimp and fish painted as soft graded ink blobs with absolutely no outlines, ink bleeding unevenly into raw rice paper with feathered 3 to 8 pixel edges, five tones of black from charcoal to palest wash, dry-brush flying white streaks, vast empty negative space reading as water and sky, one small red seal stamp accent, water stain rings, lyrical minimalism where stillness dominates, soft organic forms breathing, no hard edges no bright colors
- 负面内联：no outlines, no hard geometric edges, no saturated colors except one red seal, no photorealism, no 3d render, no gradients other than ink wash, no modern ui elements, no busy composition, no western shading, no watermark, no text
- 色板行：limited palette of rice paper (#F5EFE3), focal ink black (#22201C), pale ink gray (#8C8677), faint wash (#D6D0C0), cinnabar seal red (#B03A2E)
- 示例·远景：A vast blank water field with a single line of tadpoles swimming toward a distant pale lotus, 加 styleSuffix。
- 示例·中景：Two shrimp built from graded ink blobs with springy whisker curves, 加 styleSuffix。
- 示例·特写：Close-up of one ink drop blooming into rice paper with uneven feathered edges and a water ring, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：墨滴入水的晕开——power2.out 极缓，sine.inOut 漂移，慢到近乎静止。
- 入场：ent-blur-focus（墨晕显影）+ ent-mask-reveal（从落笔点晕开，遮罩形取墨晕圆）。
- 柔体表演：鱼虾游动用柔体形变（squash 3-5%）；笔锋起落的书写感用 ent-draw-on（笔画按书写顺序）。
- 保活：留白处 amb-float-drift 周期 10-15s；amb-breathing ±1.5%；时长档位整体放宽 20%（慢即气韵）。
- 转场：trn-defocus-dissolve（墨色叠化）+ trn-wipe-mask（墨晕蔓延驱动）；禁 trn-hard-cut；朱砂印全片落一次（ent-pop-scale 过冲 4%）。

## 复刻钥匙

1. 零轮廓线铁律：形全靠墨面浓淡（墨分五色）塑造，一处描边即废。
2. 留白 ≥50% 计白当黑——空是主角，观众自动把白读成天地水。
3. 生宣洇散必须不均匀（羽化 3-8px）+飞白枯笔+水痕环，朱砂印全画至多一方。

## 十二、验收清单

1. 零轮廓线：一处描边即废。
2. 留白 ≥50%，敢空才像。
3. 洇散边缘 3-8px 且不均匀（均匀羽化=数码感=废）。
4. 墨分五色：至少可辨 4 个浓淡阶。
5. 飞白或水痕环至少一处（生宣证据）。
6. 朱砂只出现一次（印章），无其他彩色。
7. 主体是柔体墨团，无硬边几何。
8. 构图偏居一角，视线随笔势走。
9. 图内无 AI 文字，题跋由渲染层竖排。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-qinglv-landscape',
    name: '青绿山水',
    nameEn: 'Qinglu Mineral Landscape',
    category: '插画传统',
    description: '《千里江山图》式矿物重彩：石青在山头、石绿在山腰、赭石打底，金线勾脊，绢帛陈黄。宝石研磨成的江山，富丽而庄重。',
    suitableFor: '地质与矿物学、山河地理、水系工程、颜料化学',
    palette: {
      bg: '#D9C49A',
      primary: '#1F4E79',
      secondary: '#3E8E7E',
      accent: ['#C4A254'],
    },
    fonts: { display: '瘦金体标题+小楷注文竖排', body: '思源宋体 / Noto Serif SC' },
    mood: ['富丽', '庄重', '千里', '矿物'],
    forbidden: [
      '色序错乱（石青山头/石绿山腰/赭石打底的次序不能乱）',
      '西式光影与体积渲染',
      '绢底做成纯白或冷灰（必须陈黄绢帛）',
      '矿物颗粒感缺失（平滑数字色块即废）',
      '大人物近景（人居必须微小如豆，对比出千里尺度）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '长卷的横移仪式：power2.inOut 一镜到底推移，矿彩渐次染入',
      entranceStyle: 'ent-draw-on 墨线先行+金线沿山脊生长 + ent-blur-focus 矿彩分层「染」入',
      transitionStyle: 'trn-push 横向长卷推移（一镜到底）+ trn-defocus-dissolve 云雾平流穿谷',
      notes: 'cam-pan 横卷巡览必配 cho-parallax-layers（近山快远山慢）；金线生长用 ent-draw-on 仪式级时长；云雾用 amb-float-drift 平流；禁竖向快切',
    },
    mediumClaim: 'Song dynasty blue-green landscape, azurite and malachite mineral pigments on aged silk',
    texture: {
      heroTexture: '矿物颜料颗粒堆积感（青绿处颗粒 12%）',
      secondary: ['绢丝经纬纹 5%', '金线勾边 0.5mm', '山头石青向石绿的分层过渡'],
      grainLevel: 2,
      grainPromptWord: 'visible mineral pigment granulation on silk weave',
      edgeQuality: 'gongbi fine ironwire outlines with gold accents',
      agingLevel: 'aged imperial',
    },
    lighting: {
      model: '无西式光影；山体「上青下绿再赭」的程式化色阶自带体积',
      shadow: '无投影；云雾留白分隔空间层次',
      gradeName: 'azurite malachite jewel tone',
    },
    eraArtifacts: ['绢帛陈黄', '矿物颗粒堆积', '金线勾边 0.5mm', '卷首卷尾题跋印章群'],
    promptKit: {
      styleSuffix:
        'Chinese qinglu blue-green landscape painting, A Thousand Li of Rivers and Mountains style, Song dynasty imperial handscroll, azurite blue peaks over malachite green slopes over ochre earth base in strict mineral color order, jewel-toned pigments layered thickly with visible granulation on aged yellowed silk, gongbi ironwire outline underdrawing with fine hemp-fiber texture strokes, gold lines tracing mountain ridges, panoramic thousand-li composition with tiny houses boats and bridges for scale, drifting white mist bands separating depth layers, majestic and ornate stillness, no western shading no photorealism',
      negativePrompt:
        'no western light and shadow, no photorealism, no 3d render, no white paper background, no smooth digital gradients, no large foreground figures, no neon colors, no modern elements, no heavy black outlines, no watermark, no text',
      paletteLine:
        'limited palette of aged silk (#D9C49A), azurite blue (#1F4E79), malachite green (#3E8E7E), muted gold (#C4A254), ink bone (#3B352C)',
      bannedWords: ['photorealistic', 'western', 'neon', 'smooth gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D9C49A',
        '--primary': '#1F4E79',
        '--secondary': '#3E8E7E',
        '--accent': '#C4A254',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '富丽而庄重，像宝石研磨成的千里江山在陈黄绢上铺开',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'majestic ornate stillness, jewel-toned mineral pigments, panoramic thousand-li grandeur',
    },
    temperature: {
      axis: 'mixed',
      register: 'cool-jewels-on-warm-silk',
      kelvinHint: '',
      promptWords: 'cool azurite and malachite layered over warm aged yellowed silk',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'thick mineral pigment on silk',
      imperfection: 'pigment granulation 12% in blue-green zones, silk weave 5%, faint pigment flaking, aged yellowing',
      promptWords: 'visible mineral pigment granulation on aged silk weave',
    },
    referenceAnchors: [
      { term: 'A Thousand Li of Rivers and Mountains (Wang Ximeng)', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成横卷群山+微小舟桥构图与题跋印章，需 no text 由渲染层排题跋' },
      { term: 'azurite and malachite mineral pigments', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '把一切主体拉向青绿二色体系，非山水主体也会被矿物色化' },
    ],
    lightingScript: {
      keySource: 'none: color order carries volume',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, depth separated by white mist bands',
      rim: 'gold lines tracing mountain ridges',
      atmosphere: 'haze',
      contrastRatio: 'jewel pigments vs aged silk, ornate',
      promptLine: 'no western lighting, mountain volume expressed by the fixed azurite-malachite-ochre color order with gold ridge lines',
    },
    feelLexicon: [
      { feel: '矿物华贵', channel: 'surface', promptPhrase: 'azurite and malachite layered thickly with visible granulation', avoidWords: ['smooth digital gradient', 'flat fill'] },
      { feel: '千里尺度', channel: 'composition', promptPhrase: 'panoramic handscroll with houses boats and bridges tiny as beans', avoidWords: ['large foreground figures'] },
      { feel: '金线提脊', channel: 'composition', promptPhrase: 'fine gold lines tracing ironwire-outlined mountain ridges', avoidWords: ['heavy black outlines'] },
    ],
    negativeDiscipline: [
      { avoid: 'wrong mineral color order', insteadSay: 'azurite peaks over malachite slopes over ochre base, strictly', severity: 'hard' },
      { avoid: 'western shading and volume render', insteadSay: 'flat layered mineral washes with mist bands for depth', severity: 'hard' },
      { avoid: 'white or cold paper ground', insteadSay: 'aged yellowed silk with visible weave', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：陈黄绢底、石青山头/石绿山腰/赭石打底色序、金线提脊、人居如豆。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the mineral color order, silk ground and gold ridges unchanged, change only the terrain and waterways。',
    design: `# DESIGN·ds-qinglv-landscape 青绿山水 v1.0

## 一、元信息与定位

- id: ds-qinglv-landscape ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：北宋（1113 前后）｜ 地域：中国
- 一句话 DNA：宝石研磨成的江山——矿物色的厚重华贵与千年不褪。
- 适用：地质与矿物学、山河地理、水系工程、颜料化学、文物保护科技。
- 不适用：微观生物特写、现代产品、快节奏辟谣。

## 二、参考源流

- 北宋王希孟《千里江山图》（故宫博物院藏）：石青（蓝铜矿）+石绿（孔雀石）矿物重彩。
- 工笔勾染工艺：铁线勾勒→赭石打底→石绿分染→石青罩染→金线提脊。
- 人工对照基准：《千里江山图》卷段、《江山秋色图》、舞剧《只此青绿》舞美色调。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #D9C49A | aged silk | 约 35% |
| 主色 | #1F4E79 | azurite blue | 约 25% |
| 结构 | #3E8E7E | malachite green | 约 25% |
| 强调 | #C4A254 | muted gold | ≤8% |
| 墨骨 | #3B352C | ink bone | 约 7% |

- 冷青绿暖绢底：高饱和矿物色分层罩染在陈黄绢上。
- 色序铁律：石青在山头、石绿在山腰、赭石打底——次序乱了就不是青绿山水。
- 渐变政策：只允许矿物分染的层次过渡，禁平滑数字渐变。

## 四、光线模型

- 光照模型：无西式光影。山体「上青下绿再赭」的程式化色阶自带体积。
- 空间规则：云雾留白带分隔前后层次。
- 阴影规则：无投影。调色风格名：azurite malachite jewel tone。

## 五、质感与瑕疵参数

- 主纹理：矿物颜料颗粒堆积感——青绿处颗粒 12%（grainLevel 2，prompt 词 visible mineral pigment granulation on silk weave）。
- 次纹理：绢丝经纬纹 5%；金线勾边 0.5mm。
- 伪影清单：绢帛陈黄、颜料层微剥落感（极轻）、卷首卷尾题跋印章群。
- 边缘品质：gongbi fine ironwire outlines；做旧等级：aged imperial。

## 六、形状与线条

- 形状基元：连绵山体（披麻皴细笔）、蜿蜒水系、微小如豆的屋舍舟桥。
- 工笔铁线勾勒山廓，线细而挺。
- 描边：铁线轮廓+金线提脊（0.5mm）。
- 负空间：云雾与水面留白是空间分隔器。

## 七、材质媒介宣称

- mediumClaim（逐字）：Song dynasty blue-green landscape, azurite and malachite mineral pigments on aged silk
- 材质隐喻：矿物=颗粒堆积的青绿；国土=横卷连绵；文明=微小人居；贵重=金线。
- 表面处理：绢面微光，颜料厚堆哑光。

## 八、构图与版式

- 横卷式千里连绵构图：山势起伏如乐章，一镜到底的长卷逻辑。
- 尺度对比：屋舍舟桥精微如豆——人小衬出江山之大。
- 三远法：高远（仰山头）/深远（穿谷）/平远（望水面）可混用。
- 字幕安全区底部 12%；题跋印章区在卷首卷尾。

## 九、字体与图文政策

- display：瘦金体标题；注文小楷竖排。
- body：思源宋体。
- 图内文字政策：默认 no text；题跋由渲染层竖排叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Chinese qinglu blue-green landscape painting, A Thousand Li of Rivers and Mountains style, Song dynasty imperial handscroll, azurite blue peaks over malachite green slopes over ochre earth base in strict mineral color order, jewel-toned pigments layered thickly with visible granulation on aged yellowed silk, gongbi ironwire outline underdrawing with fine hemp-fiber texture strokes, gold lines tracing mountain ridges, panoramic thousand-li composition with tiny houses boats and bridges for scale, drifting white mist bands separating depth layers, majestic and ornate stillness, no western shading no photorealism
- 负面内联：no western light and shadow, no photorealism, no 3d render, no white paper background, no smooth digital gradients, no large foreground figures, no neon colors, no modern elements, no heavy black outlines, no watermark, no text
- 色板行：limited palette of aged silk (#D9C49A), azurite blue (#1F4E79), malachite green (#3E8E7E), muted gold (#C4A254), ink bone (#3B352C)
- 示例·远景：A panoramic handscroll of layered blue-green mountains with a winding river system and tiny bridges, 加 styleSuffix。
- 示例·中景：One azurite peak rising from malachite slopes with a gold ridge line and a mist band below, 加 styleSuffix。
- 示例·特写：Close-up of mineral pigment granulation where azurite meets malachite above an ochre base, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：长卷的横移仪式——power2.inOut 一镜到底推移，矿彩渐次染入。
- 入场：ent-draw-on（墨线先行、金线沿山脊生长，仪式级时长）+ ent-blur-focus（矿彩分层「染」入）。
- 相机：cam-pan 横卷巡览必配 cho-parallax-layers（近山快远山慢，位移比 ≥1.35）。
- 保活：云雾用 amb-float-drift 平流穿谷（周期 12-15s）；水面 amb-breathing 微光。
- 转场：trn-push（横向长卷推移）+ trn-defocus-dissolve（云雾漫过）；禁竖向快切与弹跳。

## 复刻钥匙

1. 色序铁律：石青在山头、石绿在山腰、赭石打底——次序乱了就不是青绿山水。
2. 矿物颗粒堆积感（青绿处 12%）+陈黄绢帛经纬纹，平滑数字色块即废。
3. 铁线勾山廓+金线提脊 0.5mm，人居舟桥微小如豆衬出千里，云雾留白分层。

## 十二、验收清单

1. 色序正确：石青山头、石绿山腰、赭石打底。
2. 绢底陈黄，无纯白冷灰底。
3. 矿物颗粒感可见（青绿处约 12%），无平滑数字色块。
4. 金线沿山脊提边，宽度约 0.5mm 级。
5. 人居屋舍舟桥微小如豆，尺度对比成立。
6. 铁线勾勒轮廓在矿彩下可读。
7. 云雾留白带分隔层次。
8. 无西式光影与体积渲染。
9. 图内无 AI 文字，题跋由渲染层竖排。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ds-lianhuanhua',
    name: '连环画',
    nameEn: 'Lianhuanhua Story Booklet',
    category: '插画传统',
    description: '中国「小人书」黄金期语法：白描铁线勾形、以疏密代明暗、上图下文版式、新闻纸黄斑。一格一画的口袋剧场，叙事科普利器。',
    suitableFor: '科学家传记、医学史、考古发现、历史事件中的科学',
    palette: {
      bg: '#EFE6CE',
      primary: '#2E2A24',
      secondary: '#9A9284',
      accent: ['#C25548', '#5E6E5A'],
    },
    fonts: { display: '书名号仿宋大字标题', body: '手写仿宋说明文字 / 思源宋体' },
    mood: ['叙事', '朴素', '集体记忆', '白描功夫'],
    forbidden: [
      '缺「上图下文」版式（画格+底部说明文字是身份证）',
      '明暗块面渲染（全靠线的疏密表现深浅）',
      '等宽数码线（线要有书法提按）',
      '内页出现大面积彩色（内页近单色，彩色只属封面）',
      '现代漫画式对话气泡与网点',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '翻页节奏的叙事：power2.inOut 分格推镜，格内轻微视差，从容不迫',
      entranceStyle: 'ent-mask-reveal 画格揭示（横长格展开）+ ent-draw-on 铁线白描生长',
      transitionStyle: 'trn-push 翻页推移 + trn-hard-cut 分格切换（格即分镜）',
      notes: '说明文字用 txt-word-by-word 打字机式浮现（合法豁免）；格内 cho-parallax-layers 轻微视差平移；禁弹跳与高能特效；节奏像给孩子念书',
    },
    mediumClaim: '1960s Chinese lianhuanhua letterpress booklet on yellowed newsprint',
    texture: {
      heroTexture: '铅印线版的墨色不匀（线条粗细 0.3-0.6mm 抖动）',
      secondary: ['纸张毛边与黄斑', '封面彩色胶印网点 20%（仅封面）'],
      grainLevel: 2,
      grainPromptWord: 'uneven letterpress ink on yellowed newsprint',
      edgeQuality: 'calligraphic ironwire lines with press-varied weight',
      agingLevel: 'aged',
    },
    lighting: {
      model: '无明暗块面；全靠线的疏密表现深浅',
      shadow: '排线疏密即阴影',
      gradeName: 'newsprint baimiao mono',
    },
    eraArtifacts: ['新闻纸黄斑', '纸张毛边', '铅印墨色不匀', '页码角标', '封面褪色红'],
    promptKit: {
      styleSuffix:
        'Chinese lianhuanhua picture-story booklet style, 1960s Shanghai palm-size comic, fine baimiao line drawing in even iron-wire strokes with calligraphic pressure variation, dense parallel hatching standing in for all tone with no gray washes, horizontal story panel composition staged like theater scenery with near figures detailed and far ones sparse, two caption text lines zone below the panel, yellowed newsprint paper with foxing spots and rough edges, uneven letterpress ink where lines swell from 0.3 to 0.6 mm, nostalgic narrative realism with stylized gentle faces, near-monochrome interior page, no screen tones no speech bubbles',
      negativePrompt:
        'no tonal shading blocks, no gray gradients, no color inside panels, no speech bubbles, no halftone screen tones, no photorealism, no 3d render, no modern manga style, no uniform digital line weight, no watermark, no readable text',
      paletteLine:
        'limited palette of yellowed newsprint (#EFE6CE), iron-wire ink (#2E2A24), faded cover red (#C25548), warm gray (#9A9284), gray green accent (#5E6E5A)',
      bannedWords: ['manga', 'screentone', 'colorful', 'digital line'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE6CE',
        '--primary': '#2E2A24',
        '--secondary': '#9A9284',
        '--accent': '#C25548',
        '--accent-2': '#5E6E5A',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '朴素而亲切，像从旧书摊翻开一本泛黄的小人书口袋剧场',
      priceFeel: 'playful-cheap',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'nostalgic narrative warmth, patient ironwire line craft, theater-staged storytelling',
    },
    temperature: {
      axis: 'warm',
      register: 'newsprint-yellow-warm',
      kelvinHint: '',
      promptWords: 'yellowed newsprint warmth with near-monochrome ink lines',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'rough yellowed newsprint',
      imperfection: 'foxing spots, rough deckle edges, uneven letterpress ink, line weight swelling 0.3-0.6mm',
      promptWords: 'uneven letterpress ink on yellowed newsprint with foxing',
    },
    referenceAnchors: [
      { term: 'lianhuanhua picture-story booklet', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成上图下文版式与页码角标，说明文字需由渲染层仿宋叠加' },
      { term: 'He Youzhi baimiao line drawing', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '会强化 50-60 年代生活场景与温和程式脸，现代题材需声明年代' },
    ],
    lightingScript: {
      keySource: 'none: line density is tone',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'shadow rendered as dense parallel hatching, zero gray washes',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'ink-on-newsprint mono, gentle',
      promptLine: 'no tonal blocks at all, darkness carried only by the density of hatched ironwire lines',
    },
    feelLexicon: [
      { feel: '口袋剧场', channel: 'composition', promptPhrase: 'horizontal story panel staged like theater scenery with a caption zone below', avoidWords: ['speech bubbles', 'manga panels'] },
      { feel: '白描骨气', channel: 'composition', promptPhrase: 'iron-wire strokes with calligraphic pressure swelling at turns', avoidWords: ['uniform digital line weight'] },
      { feel: '集体记忆', channel: 'surface', promptPhrase: 'yellowed newsprint with foxing spots and rough edges', avoidWords: ['clean white paper'] },
    ],
    negativeDiscipline: [
      { avoid: 'tonal shading and gray washes', insteadSay: 'all depth from hatching density, pure line work', severity: 'hard' },
      { avoid: 'color inside interior panels', insteadSay: 'near-monochrome ink on newsprint, color reserved for covers', severity: 'hard' },
      { avoid: 'speech bubbles and screen tones', insteadSay: 'silent panel with caption text zone below the frame', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：泛黄新闻纸底、铁线白描 0.3-0.6mm 提按、疏密代明暗、上图下文版式。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the baimiao line craft, newsprint aging and panel-plus-caption layout unchanged, change only the story moment。',
    design: `# DESIGN·ds-lianhuanhua 连环画 v1.0

## 一、元信息与定位

- id: ds-lianhuanhua ｜ 版本 1.0 ｜ 家族：插画传统 ｜ 年代：1950s-1960s 黄金期 ｜ 地域：中国
- 一句话 DNA：一格一画+底部说明文字的「口袋剧场」，白描功夫与集体记忆的温度。
- 适用：科学家传记、医学史、考古发现、农业技术演进、历史事件中的科学。
- 不适用：抽象概念可视化、高能快节奏、未来科技感。

## 二、参考源流

- 中国「小人书」：1925 上海世界书局定名，50-60 年代黄金期。
- 贺友直《山乡巨变》的白描叙事；《孙悟空三打白骨精》线描本。
- 人工对照基准：《山乡巨变》内页、《三打白骨精》线描格、上海人民美术出版社老版内页。

## 三、色彩系统

| 角色 | hex | 英文色名 | 占比 |
|---|---|---|---|
| 背景 | #EFE6CE | yellowed newsprint | 约 55% |
| 主色 | #2E2A24 | iron-wire ink | 约 30% |
| 结构 | #9A9284 | warm gray | 约 8% |
| 强调-红 | #C25548 | faded cover red | ≤5%（封面/标题镜头专属） |
| 点缀 | #5E6E5A | gray green | ≤2% |

- 内页近单色：新闻纸黄+铁线墨的二重奏；彩色只属于封面（限三色）。
- 渐变政策：禁止；深浅全靠线的疏密。

## 四、光线模型

- 光照模型：无明暗块面——全靠线的疏密表现深浅，这是白描的骨气。
- 阴影规则：排线疏密即阴影；无灰色晕染。
- 调色风格名：newsprint baimiao mono。

## 五、质感与瑕疵参数

- 主纹理：铅印线版的墨色不匀——线条粗细 0.3-0.6mm 自然抖动（grainLevel 2，prompt 词 uneven letterpress ink on yellowed newsprint）。
- 次纹理：纸张毛边与黄斑（foxing）；封面彩色胶印网点 20%（仅封面镜头）。
- 伪影清单：黄斑、毛边、页码角标、铅印不匀。
- 边缘品质：calligraphic ironwire lines——线有书法提按，非等宽数码线。

## 六、形状与线条

- 形状基元：白描铁线+游丝描混用；人物比例写实但眉眼程式化（温和的类型脸）。
- 场景透视借鉴舞台布景：近密远疏，背景像布景片。
- 描边：线就是一切——0.3-0.6mm 提按变化。
- 负空间：画格内留白有度，格外的纸边是天然留白。

## 七、材质媒介宣称

- mediumClaim（逐字）：1960s Chinese lianhuanhua letterpress booklet on yellowed newsprint
- 材质隐喻：叙事=横长画格；声音=底部说明文字；时间=黄斑与毛边；情感=人物程式化眉眼。
- 表面处理：新闻纸哑光粗糙。

## 八、构图与版式

- 身份证版式：横长画格 + 下方 2-3 行说明文字区 + 角落页码。
- 画格即分镜：一格一个叙事瞬间，构图如舞台正面调度。
- 一格人物 ≤4 人；字幕安全区底部 12%（说明文字区与其自然重合）。
- 背景政策：舞台布景式简化背景，近密远疏。

## 九、字体与图文政策

- display：书名号仿宋大字标题（封面式）。
- body：手写仿宋感说明文字（渲染层）；页码小字在角。
- 图内文字政策：默认 no text；说明文字由渲染层仿宋叠加在下方文字区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁同义词改写）：
  Chinese lianhuanhua picture-story booklet style, 1960s Shanghai palm-size comic, fine baimiao line drawing in even iron-wire strokes with calligraphic pressure variation, dense parallel hatching standing in for all tone with no gray washes, horizontal story panel composition staged like theater scenery with near figures detailed and far ones sparse, two caption text lines zone below the panel, yellowed newsprint paper with foxing spots and rough edges, uneven letterpress ink where lines swell from 0.3 to 0.6 mm, nostalgic narrative realism with stylized gentle faces, near-monochrome interior page, no screen tones no speech bubbles
- 负面内联：no tonal shading blocks, no gray gradients, no color inside panels, no speech bubbles, no halftone screen tones, no photorealism, no 3d render, no modern manga style, no uniform digital line weight, no watermark, no readable text
- 色板行：limited palette of yellowed newsprint (#EFE6CE), iron-wire ink (#2E2A24), faded cover red (#C25548), warm gray (#9A9284), gray green accent (#5E6E5A)
- 示例·远景：A village vaccination day staged like theater scenery, doctors and villagers in fine ironwire lines, caption zone below, 加 styleSuffix。
- 示例·中景：A scientist at a wooden desk examining a microscope, dense hatching in the shadows, 加 styleSuffix。
- 示例·特写：Close-up of two hands passing a seed packet, line weight swelling at the knuckles, 加 styleSuffix。

## 十一、动效人格

- 能量 calm；缓动人格：翻页节奏的叙事——power2.inOut 分格推镜，从容不迫像给孩子念书。
- 入场：ent-mask-reveal（横长画格展开）+ ent-draw-on（铁线白描按运笔顺序生长）。
- 说明文字：txt-word-by-word 打字机式浮现（连环画语义豁免）。
- 格内表演：cho-parallax-layers 轻微视差平移（±2%）；emp-underline-draw 划重点。
- 转场：trn-push（翻页推移）+ trn-hard-cut（分格切换，格即分镜）；禁弹跳与高能特效。

## 复刻钥匙

1. 「上图下文」身份证：横长画格+下方 2-3 行说明文字区+角落页码。
2. 白描铁线有书法提按（0.3-0.6mm），深浅全靠线的疏密——明暗块面即废。
3. 内页近单色新闻纸黄+黄斑毛边，舞台布景式近密远疏，无气泡无网点。

## 十二、验收清单

1. 「上图下文」版式在场：画格+底部说明文字区。
2. 纯线造型：以疏密代明暗，无灰色晕染块面。
3. 线有书法提按（0.3-0.6mm 变化），非等宽数码线。
4. 内页近单色，彩色只出现在封面镜头。
5. 新闻纸黄+黄斑+毛边的年代证据在场。
6. 人物眉眼程式化温和，无现代漫画脸。
7. 场景透视舞台化：近密远疏。
8. 无对话气泡、无网点、无现代漫画语法。
9. 图内无 AI 文字，说明文字由渲染层仿宋叠加。
10. lineup test：与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
]
