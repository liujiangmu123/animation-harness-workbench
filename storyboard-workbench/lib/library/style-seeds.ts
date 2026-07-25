import { z } from 'zod'
import { StylePresetSchema, type StylePreset } from '@/lib/contracts'
import { AI_NATIVE_STYLE_SEEDS } from '@/lib/library/styles/ai-native'
import { ARCHITECTURE_SPACE_STYLE_SEEDS } from '@/lib/library/styles/architecture-space'
import { CHANNEL_STYLE_SEEDS } from '@/lib/library/styles/channels'
import { CHINESE_AESTHETICS_STYLE_SEEDS } from '@/lib/library/styles/chinese-aesthetics'
import { CINEMA_PHOTO_STYLE_SEEDS } from '@/lib/library/styles/cinema-photo'
import { CONTEMPORARY_ARTIST_STYLE_SEEDS } from '@/lib/library/styles/contemporary-artists'
import { DATA_EDITORIAL_STYLE_SEEDS } from '@/lib/library/styles/data-editorial'
import { DESIGN_MOVEMENT_STYLE_SEEDS } from '@/lib/library/styles/design-movements'
import { DIGITAL_AESTHETICS_STYLE_SEEDS } from '@/lib/library/styles/digital-aesthetics'
import { EMOTION_STYLE_SEEDS } from '@/lib/library/styles/emotion-palette'
import { FINE_ART_CLASSICS_STYLE_SEEDS } from '@/lib/library/styles/fine-art-classics'
import { GAMES_DIGITAL_STYLE_SEEDS } from '@/lib/library/styles/games-digital'
import { ILLUSTRATION_WORLD_STYLE_SEEDS } from '@/lib/library/styles/illustration-world'
import { ILLUSTRATOR_STYLE_SEEDS } from '@/lib/library/styles/illustrators'
import { JAPANESE_AESTHETICS_STYLE_SEEDS } from '@/lib/library/styles/japanese-aesthetics'
import { MUSIC_SUBCULTURE_STYLE_SEEDS } from '@/lib/library/styles/music-subculture'
import { NET_AESTHETICS_STYLE_SEEDS } from '@/lib/library/styles/net-aesthetics'
import { PHOTOGRAPHY_EXTENDED_STYLE_SEEDS } from '@/lib/library/styles/photography-extended'
import { PRINT_CRAFT_SCIENCE_STYLE_SEEDS } from '@/lib/library/styles/print-craft-science'
import { SCIFI_VISIONS_STYLE_SEEDS } from '@/lib/library/styles/scifi-visions'
import { STUDIO_TREND_STYLE_SEEDS } from '@/lib/library/styles/studio-trends'
import { SWISS_MODERNIST_STYLE_SEEDS } from '@/lib/library/styles/swiss-modernist'
import { WEB_AESTHETICS_STYLE_SEEDS } from '@/lib/library/styles/web-aesthetics'
import { WORLD_NATURE_STYLE_SEEDS } from '@/lib/library/styles/world-nature'

// 内置风格预设库。核心 10 个（本文件）+ 风格搜集 A-F 批次 + 扩充批次 G-P（lib/library/styles/*）。
// 配色/字体/禁忌数据借鉴 animation-director-system 与各风格搜集调研报告（docs/research/），
// 通过 schema.parse 补齐 V2 新字段默认值（mediumClaim/eraArtifacts/promptKit 等）。

const SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'minimal-edu-blue',
    name: '极简科教深蓝',
    nameEn: 'Chalkboard Theorem',
    category: '科教',
    description: '深夜黑板气质：近黑蓝底、粉笔白主线条，颜色是注释系统——蓝标对象、黄标结论。3Blue1Brown 式的推演感。',
    suitableFor: '数学、物理、逻辑推演、任何需要一步步建立结论的硬核科普',
    palette: {
      bg: '#101720',
      primary: '#F2F4EF',
      secondary: '#3D5A73',
      accent: ['#5CC8FF', '#FFC857'],
    },
    fonts: { display: '思源黑体 Medium / STIX Two Text', body: '思源黑体 / Noto Sans SC' },
    mood: ['严谨', '沉静', '学院', '确定性'],
    forbidden: ['立体投影与玻璃拟物（黑板世界是平面的）', '蓝黄之外的第三注色（颜色即语法，多则失效）', '纯 #000 背景', '大面积彩色渐变', '弹跳式强调（推演需要克制）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '慢而确定：power3/power4.out 描画入场，sine.inOut 呼吸，几乎不用弹性',
      entranceStyle: '描边生长（ent-draw-on）与模糊聚焦（ent-blur-focus）为主，公式逐项浮现',
      transitionStyle: '失焦叠化与整体推移；章节间用缩放穿越进入下一层抽象',
      notes: '过冲封顶 4%；辅助线与刻度用线性描画（机械语义豁免）；每步推导落定后停留读完再动',
    },
    mediumClaim: 'flat 2D chalkboard diagram with thin chalk-white line art on a near-black blue board',
    promptKit: {
      styleSuffix:
        'chalkboard-style educational diagram, near-black blue-gray board #101720, thin chalk-white line art with round caps, theorem-blue #5CC8FF object highlights, warm yellow #FFC857 conclusion accents only, precise geometric construction with dashed guides and small arrows, subtle chalk grain, flat 2D, no photorealism, no gradients, generous dark negative space',
      negativePrompt:
        'no photorealism, no 3D render, no glass or plastic materials, no drop shadows, no third accent color beyond blue and yellow, no pure black background, no large colorful gradients, no bouncy playful shapes, no text, no watermark',
      paletteLine:
        'Palette: blackboard navy #101720, chalk white #F2F4EF, slate blue #3D5A73, theorem blue #5CC8FF, conclusion yellow #FFC857',
      bannedWords: ['photorealistic', '3D render', 'glossy', 'colorful', 'ornate'],
    },
    firstImpression: {
      oneLiner: '安静而确定，像深夜黑板上一场不出错的推演',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'precise diagrammatic clarity, vast dark negative space, calm orderly layout',
    },
    temperature: {
      axis: 'cool',
      register: 'scholarly-cool',
      kelvinHint: '',
      promptWords: 'muted blue-grey board ambience with one warm chalk-yellow counterpoint',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'chalk-dusted slate board',
      imperfection: 'subtle chalk grain, faint eraser traces',
      promptWords: 'matte slate surface, subtle chalk dust texture',
    },
    referenceAnchors: [
      { term: 'chalkboard lecture diagram', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '会倾向拉入教室道具（木框、粉笔、板擦），纯抽象推演镜头需声明 board fills the entire frame' },
      { term: 'Euclidean geometric construction plate', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加拉丁文标注与图版编号排版' },
    ],
    lightingScript: {
      keySource: 'none: even flat board illumination',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, hierarchy via line brightness',
      rim: 'none',
      atmosphere: 'clean air',
      contrastRatio: 'flat field, high line-to-board contrast',
      promptLine: 'flat even board lighting, no cast shadows, depth expressed by line brightness only',
    },
    feelLexicon: [
      { feel: '严谨推导', channel: 'composition', promptPhrase: 'precise geometric construction with dashed guides and small arrows', avoidWords: ['playful', 'bouncy'] },
      { feel: '结论落定', channel: 'color', promptPhrase: 'single warm yellow #FFC857 highlight on the concluding element only', avoidWords: ['rainbow', 'multicolor'] },
      { feel: '沉静专注', channel: 'composition', promptPhrase: 'generous dark negative space around a single focal construction', avoidWords: ['busy', 'cluttered'] },
    ],
    negativeDiscipline: [
      { avoid: '3D render', insteadSay: 'flat 2D chalk line art on a matte board', severity: 'hard' },
      { avoid: 'glossy', insteadSay: 'matte chalk-dusted surfaces', severity: 'hard' },
      { avoid: 'colorful gradients', insteadSay: 'solid near-black blue board with flat chalk lines', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：near-black blue board #101720、thin chalk-white line、蓝标对象黄标结论、无投影。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject, keep board tone and line weight the same。',
    design: `# 视觉规范：极简科教深蓝

## 风格定位

深夜黑板前的推演。画面像一块擦得很干净的黑板：近黑的蓝灰底、粉笔白的主线条，一切图形都是"写"上去的。颜色不做装饰，只做注释——蓝色标对象，黄色标结论，白色是过程。观众的信任来自克制与确定。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #101720 | 黑板底，向蓝微染，禁纯黑 | 约 60% |
| 主色 | #F2F4EF | 粉笔白：主线条、正文、公式 | 约 30% |
| 结构色 | #3D5A73 | 辅助线、网格、次要图形 | 约 10% |
| 强调-对象 | #5CC8FF | 定理蓝：当前讨论的对象 | 合计 ≤15% |
| 强调-结论 | #FFC857 | 强调黄：只给结论与关键数字 | 同上 |

- 蓝与黄不同时铺陈：一屏只有一个语义焦点。
- 发光只允许辉光式微渐变（标注"这条线亮了"），禁大面积线性渐变。

## 字体

- 标题：思源黑体 Medium（英文/数字回退 STIX Two Text，数学感衬线）
- 正文：思源黑体（回退 Noto Sans SC）；读数与坐标用等宽数字
- 字号阶梯：64 / 40 / 26 / 18px（1080p 基准），公式主体不小于 26px

## 构图与版式

- 中心强焦点构图：推演主体居中偏上，说明文字沿底部对齐
- 网格：所有图形对齐到不可见的 8px 网格，允许 0.5° 内的手写微倾
- 字幕安全区：底部 12% 高度留空，两侧留 6% 边距
- 一屏焦点 ≤3 个；留白约 66%，黑板大部分是"还没写"的区域

## 图形与材质语言

- 细线几何：1.5-2px 描边、圆头端点、虚线辅助线、小箭头标注
- 平面世界：无投影，用亮度分层表达前后关系
- 黑板质感来自细颗粒噪点（不透明度约 5%），不是污渍或划痕
- 图形永远像被一笔笔画出来的：描边生长是本风格的默认登场方式

## 图像生成提示词修饰段

chalkboard-style educational diagram, near-black blue-gray board #101720, thin chalk-white line art with round caps, theorem-blue #5CC8FF object highlights, warm yellow #FFC857 conclusion accents only, precise geometric construction with dashed guides and small arrows, subtle chalk grain, flat 2D, no photorealism, no gradients, generous dark negative space

## 禁止项

- 禁止立体投影、玻璃拟物、3D 渲染质感
- 禁止蓝/黄之外出现第三种注释色
- 禁止纯黑 #000000 背景与纯白大色块
- 禁止大面积彩色渐变与辉光堆料
- 禁止把结论黄用在非结论元素上（颜色语法唯一）
`,
    builtIn: true,
  },
  {
    id: 'kurzgesagt-flat-cosmos',
    name: '扁平宇宙',
    nameEn: 'Flat Cosmos',
    category: '科普',
    description: '深空观测台气质：极深蓝黑里浮着暖橙星光，矢量扁平+细腻径向渐变，冷底暖点，庄严但不冰冷。Kurzgesagt 式的饱和层次。',
    suitableFor: '天文、宇宙尺度、生命科学、任何需要敬畏感与想象力的题材',
    palette: {
      bg: '#070B26',
      primary: '#E8ECFF',
      secondary: '#2A3550',
      accent: ['#FFB454', '#4EE1C1'],
    },
    fonts: { display: '思源黑体 Heavy / Space Grotesk', body: '思源黑体 / Noto Sans SC' },
    mood: ['敬畏', '明快', '饱和', '亲切'],
    forbidden: ['AI 紫蓝光族（#6366F1 系）', '写实照片质感星空', '满屏星星平均分布（星要成簇，留大片深空呼吸）', '描边线条风（本风格是色块世界）', '纯黑背景'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '弹而不闹：back.out(1.4) 小过冲入场，power3.out 通用，天体永远走弧线',
      entranceStyle: '弹性放大（ent-pop-scale）与自下升起为主，天体带轨道弧线入画',
      transitionStyle: '缩放穿越（尺度叙事）与遮罩擦除；跨尺度章节用无限缩放连打',
      notes: '过冲 5-8%；一切位移带弧线；焦点天体是唯一强光源，光晕呼吸常驻；星群错峰闪烁禁齐闪',
    },
    mediumClaim: 'flat vector cosmic illustration with soft radial nebula gradients',
    promptKit: {
      styleSuffix:
        'flat vector cosmic illustration, deep indigo space #070B26 with layered radial nebula gradients, warm orange #FFB454 focal glow as the single light source, teal #4EE1C1 orbital accents, clustered stars with generous dark voids, soft atmospheric rim light on planets, clean geometric shapes, subtle grain, saturated flat educational science style, no photorealism, no outlines',
      negativePrompt:
        'no photorealism, no outlines, no purple-blue AI gradient palette, no realistic starfield photos, no evenly scattered stars, no lens flare, no pure black background, no film grain, no text, no watermark',
      paletteLine:
        'Palette: deep indigo #070B26, starlight white #E8ECFF, dusk blue #2A3550, warm orange #FFB454, nebula teal #4EE1C1',
      bannedWords: ['photorealistic', 'outline', 'lens flare', 'vintage', 'grunge'],
    },
    firstImpression: {
      oneLiner: '明亮而史诗，像儿童宇宙绘本的巨幅跨页',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'futuristic',
      edgeFeel: 'gentle',
      promptWords: 'cinematic scale contrast, rounded friendly forms',
    },
    temperature: {
      axis: 'mixed',
      register: 'awe-warmth',
      kelvinHint: '',
      promptWords: 'deep indigo ambience with a single warm orange counterpoint',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clean digital vector surface',
      imperfection: 'none: perfectly clean flat color with faint anti-banding grain',
      promptWords: 'flawless matte flat color fields, soft radial value layering',
    },
    referenceAnchors: [
      { term: 'flat vector illustration', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '' },
      { term: 'mid-century space-age poster', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会倾向加火箭尾焰、星球环等原子时代母题，非天文题材注意剔除' },
    ],
    lightingScript: {
      keySource: 'focal celestial body emitting the only strong glow',
      direction: 'radial from focus',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, depth via same-hue value layers',
      rim: 'soft atmospheric rim light on planets',
      atmosphere: 'clean deep-space voids',
      contrastRatio: 'medium 4:1',
      promptLine: 'single warm focal glow as the only light source, soft atmospheric rim light on planets, no cast shadows',
    },
    feelLexicon: [
      { feel: '宇宙敬畏', channel: 'composition', promptPhrase: 'tiny observer silhouette against a giant celestial body, deep scale contrast', avoidWords: ['cluttered', 'busy frame'] },
      { feel: '生命亲切', channel: 'color', promptPhrase: 'teal #4EE1C1 organic accents with rounded friendly shapes', avoidWords: ['grim', 'harsh'] },
      { feel: '危险警示', channel: 'color', promptPhrase: 'warm orange #FFB454 alert glow against deep indigo darkness', avoidWords: ['red flames', 'gore'] },
    ],
    negativeDiscipline: [
      { avoid: 'photorealistic starfield', insteadSay: 'clustered flat vector stars with generous dark voids', severity: 'hard' },
      { avoid: 'outline', insteadSay: 'clean borderless color-block shapes separated by value contrast', severity: 'hard' },
      { avoid: 'lens flare', insteadSay: 'soft radial glow layered in the same hue', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：deep indigo #070B26 底、唯一暖橙强光源、无描边色块、星群成簇留深空。同尺度章节同批生成；跨尺度镜头以首张验收图作风格参考并声明 keep palette and glow discipline the same。',
    design: `# 视觉规范：扁平宇宙

## 风格定位

宇宙尺度的敬畏感，用最亲切的方式讲出来。极深的蓝黑里浮着暖橙星光：冷底暖点。一切都是干净的矢量色块加细腻的径向渐变，星体有柔和的大气边光。庄严，但永远不冰冷——这是会微笑的宇宙。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #070B26 | 深空底，多层同色相渐变星云 | 约 60% |
| 主色 | #E8ECFF | 星光白：主体、文字、亮面 | 约 25% |
| 结构色 | #2A3550 | 暗面、远景天体、轨道线 | 约 15% |
| 强调-暖 | #FFB454 | 暖橙：焦点天体、关键数据 | 合计 ≤15% |
| 强调-冷 | #4EE1C1 | 星云青：次级轨迹、生命元素 | 同上 |

- 光有来源：焦点天体是画面唯一强光源，其他元素被它照亮。
- 渐变只用于星云与天体，同色相不同明度 2-3 层；禁互补色直插。

## 字体

- 标题：思源黑体 Heavy（回退 Space Grotesk），字重 800、字距 -0.03em
- 正文：思源黑体（回退 Noto Sans SC），字重 300 做说明文
- 字号阶梯：72 / 44 / 28 / 18px；大数字用超大字级直接当主视觉

## 构图与版式

- 非对称构图：焦点天体偏离中心 1/3 处，大片深空留白做呼吸
- 星星成簇分布，簇间留大片纯净深空；细描边轨道环与刻度线像天文台仪器
- 字幕安全区：底部 12% 留空；标题不压星簇密集区
- 层次靠尺度对比：同屏至少三档大小差（巨行星/卫星/尘埃）

## 图形与材质语言

- 纯色块矢量造型，无描边或极细描边（rgba 白 10-14%）
- 天体边缘带柔和大气光（径向渐变 2-3 层，同色相）
- 细噪点（不透明度约 3.5%）消色带，投影染深蓝黑 #05081F 禁纯黑
- 角色化点缀：小探测器、小鸟形飞船等可爱剪影，幅度克制

## 图像生成提示词修饰段

flat vector cosmic illustration, deep indigo space #070B26 with layered radial nebula gradients, warm orange #FFB454 focal glow as the single light source, teal #4EE1C1 orbital accents, clustered stars with generous dark voids, soft atmospheric rim light on planets, clean geometric shapes, subtle grain, Kurzgesagt-inspired saturated flat style, no photorealism, no outlines

## 禁止项

- 禁止 AI 紫蓝光族（#6366F1 一带）混入色板
- 禁止写实摄影质感与镜头光斑
- 禁止满屏星星平均分布
- 禁止描边插画风混入（色块世界语言统一）
- 禁止两个强光源同屏（光源唯一）
`,
    builtIn: true,
  },
  {
    id: 'blueprint-engineering',
    name: '蓝图工程风',
    nameEn: 'Blueprint Draft',
    category: '工程',
    description: '工程制图桌上的青蓝图纸：白色细线、网格坐标、尺寸标注，一切像被绘图仪精确画出。机械、结构、原理拆解的天然语言。',
    suitableFor: '机械原理、建筑结构、工程拆解、产品构造、流程系统图',
    palette: {
      bg: '#0B2740',
      primary: '#DCE9F5',
      secondary: '#2E5675',
      accent: ['#FFC857'],
    },
    fonts: { display: '思源黑体 Medium / IBM Plex Mono', body: '思源黑体 / Noto Sans SC' },
    mood: ['精密', '理性', '制造感', '冷静'],
    forbidden: ['手绘抖动线条（工程线必须笔直精确）', '弹性过冲入场（机械世界无弹跳）', '第二强调色（黄色标注唯一）', '照片写实材质', '圆角卡片 UI 语言'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '机械精准：expo.out 快出急停，描画走匀速（机械语义豁免），无弹性',
      entranceStyle: '描边生长（线性描画豁免）与遮罩揭示；零件沿装配方向滑入定位',
      transitionStyle: '整体推移（图纸换页）与硬切；剖面进入用缩放穿越',
      notes: '过冲为 0（机械落位即停）；标注文字打字机式逐字出现合法；旋转对齐 90° 网格',
    },
    mediumClaim: 'precise engineering blueprint drafting with white technical line work on cyan-blue paper',
    promptKit: {
      styleSuffix:
        'engineering blueprint style, deep cyan-blue paper #0B2740, precise white technical line work with three line weights, drafting grid, dimension lines with arrows, center marks, cross-section hatching, single yellow #FFC857 annotation highlight, orthographic layout, monospaced labels, flat 2D drafting aesthetic, no photorealism, no hand-drawn wobble',
      negativePrompt:
        'no photorealism, no hand-drawn wobble, no metallic gradients, no skeuomorphic highlights, no second accent color beyond yellow, no rounded UI cards, no decorative lines without engineering meaning, no bouncy soft shapes, no text, no watermark',
      paletteLine:
        'Palette: blueprint blue #0B2740, paper white #DCE9F5, steel blue #2E5675, annotation yellow #FFC857',
      bannedWords: ['photorealistic', 'hand-drawn', 'sketchy', 'metallic', 'bouncy'],
    },
    firstImpression: {
      oneLiner: '精密而冷静，像绘图仪刚吐出的一张核准图纸',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'machined precision, razor-sharp vector edges, orderly grid alignment',
    },
    temperature: {
      axis: 'cool',
      register: 'drafting-room-cool',
      kelvinHint: '',
      promptWords: 'cyan-blue drafting paper ambience with one disciplined yellow annotation',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'diazo blueprint paper',
      imperfection: 'none: machined plotter precision',
      promptWords: 'matte blueprint paper surface, crisp plotter-drawn ink lines',
    },
    referenceAnchors: [
      { term: 'engineering blueprint drafting', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向自动生成尺寸数字与图框表格文字，需配合 no text 约束' },
      { term: 'patent drawing plate', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加编号引线与剖面符号，非机械主体时降噪' },
    ],
    lightingScript: {
      keySource: 'none: flat printed light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, cross-section hatching for depth',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'flat field, three line weights carry hierarchy',
      promptLine: 'flat printed lighting with no shadows, depth conveyed by line weight and hatching only',
    },
    feelLexicon: [
      { feel: '工程可信', channel: 'composition', promptPhrase: 'orthographic layout with dimension lines, center marks and drafting grid', avoidWords: ['sketchy', 'loose'] },
      { feel: '当前讲解', channel: 'color', promptPhrase: 'single yellow #FFC857 annotation highlight on the discussed part only', avoidWords: ['multicolor', 'rainbow'] },
      { feel: '结构拆解', channel: 'composition', promptPhrase: 'exploded view with parts aligned along one assembly axis', avoidWords: ['chaotic scatter'] },
    ],
    negativeDiscipline: [
      { avoid: 'hand-drawn wobble', insteadSay: 'plotter-precise straight lines with crisp terminals', severity: 'hard' },
      { avoid: 'metallic gradients', insteadSay: 'flat white line work on solid cyan-blue paper', severity: 'hard' },
      { avoid: 'rounded UI cards', insteadSay: 'engineering frame borders and grid-aligned panels', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：cyan-blue 图纸底 #0B2740、三级白线宽、黄色标注唯一、正交构图。零件系列图同批生成；迭代时声明 change only the highlighted part, keep grid, line weights and frame identical。',
    design: `# 视觉规范：蓝图工程风

## 风格定位

工程制图桌上的一张青蓝图纸。所有图形都是白色细线在深蓝底上被绘图仪画出来的：网格、坐标、中心线、尺寸标注、剖面符号。这个世界没有装饰，每条线都有工程含义。精确本身就是美学。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #0B2740 | 蓝图底，向青微染 | 约 60% |
| 主色 | #DCE9F5 | 图纸白：主轮廓线、文字 | 约 30% |
| 结构色 | #2E5675 | 网格、辅助线、暗部填充 | 约 10% |
| 强调 | #FFC857 | 标注黄：当前讲解的零件/尺寸 | ≤15% |

- 单强调色纪律：黄色只标"现在说的这一个"，其余一律白/蓝。
- 白线分三级粗细：主轮廓 2px、次结构 1.2px、网格辅助 0.6px。

## 字体

- 标题：思源黑体 Medium（回退 IBM Plex Mono，工程标注感）
- 正文与标注：思源黑体；尺寸数字一律等宽字体
- 字号阶梯：56 / 36 / 24 / 16px；标注小字全大写、字距略松

## 构图与版式

- 图纸版式：四周留 4% 图框线，角落可放图号/比例尺元素
- 正交构图为主：零件沿水平垂直轴排布，旋转对齐 90° 网格
- 字幕安全区：底部 12% 留空，图框线在安全区之上收束
- 剖面图、爆炸图、三视图是本风格的招牌构图

## 图形与材质语言

- 纯线框语言：轮廓线+中心线（点划线）+尺寸线（细线带箭头）
- 填充只用结构色的半透明平涂（10-20%），表示剖切面
- 网格常驻背景（0.6px、不透明度 8-12%）
- 一切图形像被绘图仪画出：描线起笔收笔干脆，无手绘抖动

## 图像生成提示词修饰段

engineering blueprint style, deep cyan-blue paper #0B2740, precise white technical line work with three line weights, drafting grid, dimension lines with arrows, center marks, cross-section hatching, single yellow #FFC857 annotation highlight, orthographic layout, monospaced labels, flat 2D drafting aesthetic, no photorealism, no hand-drawn wobble

## 禁止项

- 禁止手绘抖动与不规则线条
- 禁止弹跳、果冻等软性动效语言进入画面设计
- 禁止黄色之外的第二强调色
- 禁止照片材质、金属渐变、拟物高光
- 禁止无工程含义的装饰性线条
`,
    builtIn: true,
  },
  {
    id: 'whiteboard-sketch',
    name: '手绘白板',
    nameEn: 'Whiteboard Sketch',
    category: '通用',
    description: '一支马克笔在暖白板上边讲边画：粗描边简笔画、箭头连线、圈圈划划。最低理解门槛的科普语言，亲切得像老师就在旁边。',
    suitableFor: '概念入门、流程讲解、商业科普、教学演示、快节奏知识短视频',
    palette: {
      bg: '#FAF7F0',
      primary: '#2B2B2B',
      secondary: '#8C8578',
      accent: ['#E4572E', '#2E86AB'],
    },
    fonts: { display: '思源黑体 Bold / Caveat', body: '思源黑体 / Noto Sans SC' },
    mood: ['亲切', '轻快', '课堂感', '朴素'],
    forbidden: ['精确几何直线（一切线条带手绘温度）', '渐变与投影（马克笔世界是平涂的）', '照片级图像混入', '超过两种马克笔强调色', '纯白 #FFFFFF 死白背景'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '手写节奏：power3.out 描画入场，笔画有快有慢，轻微 boil 抖动常驻',
      entranceStyle: '描边生长（一切图形被"画"出来）与逐词级联；图标画完轻点一下定形',
      transitionStyle: '遮罩擦除（像手擦白板）与硬切；章节间整板推移换页',
      notes: '线条 8-12fps 沸腾抖动保活（幅度 1.5px 内）；圈注与底线是默认强调；过冲 ≤5%',
    },
    mediumClaim: 'hand-drawn marker sketch on a warm whiteboard with flat marker fills',
    promptKit: {
      styleSuffix:
        'hand-drawn whiteboard sketch style, warm off-white board #FAF7F0, bold charcoal marker line art with round caps and slight overshoot at corners, red #E4572E circled emphasis, blue #2E86AB arrows and connectors, hatched shading, flat marker fills bleeding 1px past outlines, playful educational doodle, no gradients, no photorealism',
      negativePrompt:
        'no photorealism, no precise geometric ruler lines, no gradients, no drop shadows, no 3D effects, no third marker color beyond red and blue, no pure white dead background, no photographic elements, no text, no watermark',
      paletteLine:
        'Palette: warm off-white #FAF7F0, charcoal marker #2B2B2B, gray pen #8C8578, marker red #E4572E, marker blue #2E86AB',
      bannedWords: ['photorealistic', 'gradient', '3D render', 'polished', 'sleek'],
    },
    firstImpression: {
      oneLiner: '亲切而即兴，像好老师边讲边画还没擦的那块白板',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'handmade imperfections, tactile warmth, unhurried classroom ease',
    },
    temperature: {
      axis: 'warm',
      register: 'classroom-warm',
      kelvinHint: '',
      promptWords: 'warm off-white board tone, cozy daylight classroom feel',
    },
    surface: {
      finish: 'eggshell',
      tactileWord: 'dry-erase whiteboard with faint marker ghosts',
      imperfection: 'marker strokes overshooting corners, fills bleeding 1px past outlines',
      promptWords: 'soft eggshell board sheen, hand-pulled marker stroke texture',
    },
    referenceAnchors: [
      { term: 'whiteboard marker sketch', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '会倾向画出手/马克笔/白板边框入镜，纯图解镜头需声明 board fills the entire frame' },
      { term: 'classroom explainer doodle', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '倾向添加箭头与气泡框，信息密度需用留白约束' },
    ],
    lightingScript: {
      keySource: 'even classroom ambient light',
      direction: 'front-on',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, hatching lines stand in for shading',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'low 2:1, ink-on-board contrast carries legibility',
      promptLine: 'flat even classroom lighting on the board, shading drawn as marker hatching, no cast shadows',
    },
    feelLexicon: [
      { feel: '划重点', channel: 'color', promptPhrase: 'red #E4572E hand-drawn circle and underline on the key item', avoidWords: ['neon glow', 'highlight glow'] },
      { feel: '流程指引', channel: 'composition', promptPhrase: 'blue #2E86AB arrows connecting numbered doodle steps', avoidWords: ['straight ruler lines'] },
      { feel: '轻松入门', channel: 'combo', promptPhrase: 'playful stick-figure doodles with generous empty board space', avoidWords: ['dense', 'technical'] },
    ],
    negativeDiscipline: [
      { avoid: 'gradient', insteadSay: 'flat marker fills with visible stroke direction', severity: 'hard' },
      { avoid: 'polished', insteadSay: 'hand-drawn lines with slight overshoot and wobble', severity: 'hard' },
      { avoid: 'photographic elements', insteadSay: 'everything drawn as marker doodles on the board', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：暖白板底 #FAF7F0、炭黑粗描边、红圈蓝箭职责分工、排线阴影。同课节镜头同批生成；修改声明 keep marker line weight and board tone, change only the drawing content。',
    design: `# 视觉规范：手绘白板

## 风格定位

一位好老师在白板前边讲边画。暖白的板面、深炭色马克笔的粗描边简笔画、红笔圈重点、蓝笔画箭头。所有图形都带一点手绘的不完美——正是这种温度让观众放下戒备。画面永远像"正在被画出来"，而不是"早就做好的"。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FAF7F0 | 暖白板面，禁死白 | 约 60% |
| 主色 | #2B2B2B | 炭黑马克笔：主线条、文字 | 约 30% |
| 结构色 | #8C8578 | 灰笔：辅助线、阴影排线 | 约 10% |
| 强调-红 | #E4572E | 红笔：圈注、下划、警示 | 合计 ≤15% |
| 强调-蓝 | #2E86AB | 蓝笔：箭头、流程连线 | 同上 |

- 红笔只圈"最重要的一件事"，蓝笔管方向与关系。
- 填色用马克笔平涂质感（边缘略出界 1-2px 更真实）。

## 字体

- 标题：思源黑体 Bold（英文点缀可用 Caveat 手写体）
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：60 / 38 / 26 / 18px；手写体只用于短标注，正文保持印刷体易读

## 构图与版式

- 中心主图 + 四周辐射标注的"讲解构图"；箭头引导阅读顺序
- 留白慷慨：白板永远没画满，下一笔总有地方落
- 字幕安全区：底部 12% 留空，手绘元素不侵入
- 一屏一个主概念，配图不超过 3 个简笔元素

## 图形与材质语言

- 粗描边简笔画：3-5px 线宽、圆头笔触、转角略微出头
- 排线阴影代替投影；平涂色块边缘保留笔触感
- 线条常驻低幅沸腾（手绘呼吸感），像刚画上去还没干
- 纸纹极轻（不透明度 3-4%），板面有一点点擦痕生活感

## 图像生成提示词修饰段

hand-drawn whiteboard sketch style, warm off-white board #FAF7F0, bold charcoal marker line art with round caps and slight overshoot at corners, red #E4572E circled emphasis, blue #2E86AB arrows and connectors, hatched shading, flat marker fills bleeding 1px past outlines, playful educational doodle, no gradients, no photorealism

## 禁止项

- 禁止精确几何直线与完美圆（一切带手绘温度）
- 禁止渐变、投影、立体效果
- 禁止照片或写实渲染混入画面
- 禁止红蓝之外的第三种马克笔色
- 禁止死白 #FFFFFF 背景
`,
    builtIn: true,
  },
  {
    id: 'dark-glass-tech',
    name: '暗黑玻璃科技',
    nameEn: 'Dark Glass Tech',
    category: '科技',
    description: '深夜控制台上的悬浮玻璃面板：半透明磨砂层、细亮边、冷蓝光晕。前沿科技、AI、数据产品的高级感语言。',
    suitableFor: 'AI 与算法、前沿科技、数码产品、数据安全、未来趋势',
    palette: {
      bg: '#0A0E1A',
      primary: '#E6EAF2',
      secondary: '#232D47',
      accent: ['#58A6FF', '#3DDCB4'],
    },
    fonts: { display: '思源黑体 Medium / Inter Tight', body: '思源黑体 / Inter' },
    mood: ['高级', '冷静', '未来感', '克制'],
    forbidden: ['彩虹渐变与紫蓝 AI 光族滥用', '满屏辉光（光晕只给一个焦点）', '玻璃层叠超过三层（糊成毛玻璃浆）', '纯黑 #000000 背景', '圆角半径混用（统一圆角家族）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '丝滑克制：power2.inOut 面板移动，power4.out 入场，光晕 sine 呼吸，无弹跳',
      entranceStyle: '模糊聚焦（玻璃由虚变实）与方向滑入；面板浮起时光晕渐亮',
      transitionStyle: '失焦叠化与整体推移；重音处缓推镜头进入面板细节',
      notes: '过冲 ≤4%（premium 克制）；玻璃模糊 12-20px；光晕呼吸 ±10% 周期 5s 只挂焦点面板',
    },
    mediumClaim: 'dark frosted-glass interface panels floating over a near-black navy void',
    promptKit: {
      styleSuffix:
        'dark glassmorphism tech interface, near-black navy #0A0E1A backdrop, frosted translucent panels with 1px light borders and soft inner glow, signal-blue #58A6FF focal glow on a single element, teal #3DDCB4 secondary accents, thin line icons, floating holographic depth layers, restrained premium sci-fi mood, subtle grain, no rainbow gradients, no photorealism',
      negativePrompt:
        'no photorealism, no rainbow gradients, no saturated purple-blue AI glow, no multiple glow focal points, no more than three glass layers, no pure black background, no pure black shadows, no mixed corner radii, no text, no watermark',
      paletteLine:
        'Palette: near-black navy #0A0E1A, cool white #E6EAF2, glass navy #232D47, signal blue #58A6FF, growth teal #3DDCB4',
      bannedWords: ['rainbow', 'photorealistic', 'colorful', 'grunge', 'vintage'],
    },
    firstImpression: {
      oneLiner: '贵而安静，像深夜机房里一块悬浮的操控玻璃',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'generous dark negative space, restrained palette with one disciplined glow accent',
    },
    temperature: {
      axis: 'cool',
      register: 'premium-tech-cool',
      kelvinHint: '7000K cool steel blue',
      promptWords: 'cool steel blue cast on dark surfaces, thin signal-blue accents',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'frosted etched glass',
      imperfection: 'none: machined optical precision',
      promptWords: 'frosted translucent glass panels, satin sheen with controlled specular highlights',
    },
    referenceAnchors: [
      { term: 'glassmorphism interface design', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成按钮/图表等 UI 控件与占位文字，需配合 no text 与图解意图声明' },
      { term: 'sci-fi holographic control room', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能拉入人物剪影与舷窗环境，纯面板特写时降为背景描述' },
    ],
    lightingScript: {
      keySource: 'soft inner glow emitted by the focal glass panel',
      direction: 'radial from focus',
      quality: 'soft',
      fillAndShadow: 'deep navy shadows tinted #05081F, never pure black',
      rim: '1px light borders as panel rim light',
      atmosphere: 'clean dark void with one faint diagonal light band',
      contrastRatio: 'low-key 8:1',
      promptLine: 'low-key lighting with a single soft glow on the focal panel, 1px light rims, deep navy shadows, no other light sources',
    },
    feelLexicon: [
      { feel: '高级克制', channel: 'combo', promptPhrase: 'sparse floating panels with generous dark spacing and one focal glow', avoidWords: ['busy', 'cluttered', 'rainbow'] },
      { feel: '数据活性', channel: 'light', promptPhrase: 'signal-blue #58A6FF glow on the active element only', avoidWords: ['full-frame glow'] },
      { feel: '正向增长', channel: 'color', promptPhrase: 'teal #3DDCB4 accent on rising indicators', avoidWords: ['red', 'alarm'] },
    ],
    negativeDiscipline: [
      { avoid: 'rainbow gradients', insteadSay: 'restrained navy-and-blue palette with a single glow accent', severity: 'hard' },
      { avoid: 'multiple glow focal points', insteadSay: 'one focal glow, all other panels dim and matte', severity: 'hard' },
      { avoid: 'pure black background', insteadSay: 'near-black navy #0A0E1A backdrop with subtle depth', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：near-black navy 底、玻璃 ≤3 层、圆角家族统一、光晕唯一。同界面族镜头同批生成并冻结 quality；迭代声明 keep glass opacity, corner radii and glow discipline the same。',
    design: `# 视觉规范：暗黑玻璃科技

## 风格定位

深夜控制台。近黑的蓝底上悬浮着半透明磨砂玻璃面板：细亮边、浅内发光、冷蓝强调。信息像全息投影一样浮在空间里。高级感来自克制——光少、层少、动作慢，每一处发光都有理由。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #0A0E1A | 深蓝黑底，带极缓的深色渐变 | 约 60% |
| 主色 | #E6EAF2 | 冷白：文字、图标、亮边 | 约 25% |
| 结构色 | #232D47 | 玻璃面板底色、暗部结构 | 约 15% |
| 强调-蓝 | #58A6FF | 信号蓝：焦点数据、活动状态 | 合计 ≤15% |
| 强调-青 | #3DDCB4 | 生长青：正向指标、成功态 | 同上 |

- 玻璃面板：结构色 45-65% 不透明度 + 背景模糊 12-20px + 1px 亮边（rgba 白 12-18%）。
- 光晕只给当前焦点一处，低强度大半径。

## 字体

- 标题：思源黑体 Medium（回退 Inter Tight），字距 -0.02em
- 正文：思源黑体（回退 Inter）；数据读数用等宽数字
- 字号阶梯：64 / 40 / 26 / 17px；大数字可独占一块玻璃面板

## 构图与版式

- 面板悬浮构图：主面板居中偏左，辅助面板小而远（大小即层级）
- 深度三层：背景微光装饰 / 中景主面板 / 前景浮出的焦点数值
- 字幕安全区：底部 12% 留空，面板阴影不压字幕
- 玻璃层叠不超过三层，重叠区域必须仍能读清内容

## 图形与材质语言

- 圆角家族统一：面板 16px、按钮 10px、标签 6px，不混用
- 线性图标 1.5px 描边；数据可视化用细线+发光节点
- 投影染深蓝 #05081F 大半径浅投影；禁纯黑影
- 细噪点（约 2%）消色带；背景可有一条极缓的对角光带

## 图像生成提示词修饰段

dark glassmorphism tech interface, near-black navy #0A0E1A backdrop, frosted translucent panels with 1px light borders and soft inner glow, signal-blue #58A6FF focal glow on a single element, teal #3DDCB4 secondary accents, thin line icons, floating holographic depth layers, restrained premium sci-fi mood, subtle grain, no rainbow gradients, no photorealism

## 禁止项

- 禁止彩虹渐变与高饱和紫蓝光滥用
- 禁止一屏多处辉光（焦点唯一）
- 禁止玻璃层叠超过三层
- 禁止纯黑背景与纯黑投影
- 禁止不同圆角半径混搭
`,
    builtIn: true,
  },
  {
    id: 'paper-craft-collage',
    name: '纸艺拼贴',
    nameEn: 'Paper Craft Collage',
    category: '人文',
    description: '剪纸与卡纸的层叠世界：每个元素都是一张有厚度的纸片，短投影表达高度，边缘带裁切的手工感。温暖、可触摸、有制作感。',
    suitableFor: '人文历史、生活科学、健康饮食、环保自然、儿童向内容',
    palette: {
      bg: '#F5EBDD',
      primary: '#3A3630',
      secondary: '#D9C6A5',
      accent: ['#E2725B', '#3A7CA5'],
    },
    fonts: { display: '思源宋体 Bold / Fraunces', body: '思源黑体 / Noto Sans SC' },
    mood: ['温暖', '手工感', '质朴', '层次'],
    forbidden: ['无投影的纯平色块（纸必须有厚度）', '发光与霓虹效果（纸世界没有光源特效）', '精确矢量尖角（纸边缘带裁切弧度）', '照片写实混贴', '超过五层纸片堆叠'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '纸片的物理：power3.out 落下入位带 1 次轻回弹，翻折用 power2.inOut',
      entranceStyle: '自下升起（纸片落桌）与弹性放大（轻量 4-6% 过冲）；投影随高度同步变化',
      transitionStyle: '遮罩擦除（一张大纸片扫过）与整体推移；章节像翻开新一页',
      notes: '纸片可轻微 squash 4-6%（纸是软材质）；投影距离与动画高度联动；旋转 ±3° 内自然摆放',
    },
    mediumClaim: 'layered cut-paper collage with visible cardstock thickness and short warm shadows',
    promptKit: {
      styleSuffix:
        'layered paper craft collage, linen cardstock base #F5EBDD, cut-paper shapes with visible thickness and short warm shadows, terracotta #E2725B and indigo #3A7CA5 accent papers, soft rounded die-cut edges, subtle paper fiber texture, handmade diorama depth in 3-5 layers, warm tactile mood, no gradients, no glow, no photorealism',
      negativePrompt:
        'no photorealism, no flat shapes without shadows, no glow or neon effects, no sharp vector corners, no photographic collage elements, no gradients, no more than five paper layers, no pure black shadows, no text, no watermark',
      paletteLine:
        'Palette: linen cardstock #F5EBDD, dark walnut #3A3630, kraft tan #D9C6A5, terracotta #E2725B, indigo blue #3A7CA5',
      bannedWords: ['glow', 'neon', 'photorealistic', 'gradient', 'glossy'],
    },
    firstImpression: {
      oneLiner: '温暖而可触，像手工课桌上摆好的一座剪纸立体书',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'handmade imperfections, tactile warmth, layered depth',
    },
    temperature: {
      axis: 'warm',
      register: 'craft-table-warm',
      kelvinHint: '',
      promptWords: 'linen and kraft paper warmth, honeyed neutral tones',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'uncoated cardstock',
      imperfection: 'die-cut edge irregularities, visible paper fiber',
      promptWords: 'matte uncoated paper grain, soft fibrous cut edges',
    },
    referenceAnchors: [
      { term: 'layered paper cutout craft', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向出现剪刀/胶水/手部等制作道具，成品场景需声明 finished diorama only' },
      { term: 'pop-up book diorama', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '倾向加入书页边框与折线，全幅场景时降为 secondary 描述' },
    ],
    lightingScript: {
      keySource: 'overhead copy-stand light',
      direction: 'top-down, slightly camera-left',
      quality: 'soft',
      fillAndShadow: 'short warm shadows 4-10px between paper layers, deeper for higher layers',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'low 3:1',
      promptLine: 'soft top-down craft-table lighting, short warm shadows between paper layers expressing height',
    },
    feelLexicon: [
      { feel: '手作温度', channel: 'surface', promptPhrase: 'visible paper fiber texture with slightly irregular die-cut edges', avoidWords: ['machined', 'vector-perfect'] },
      { feel: '层次纵深', channel: 'composition', promptPhrase: 'three to five stacked paper layers with graduated shadow distances', avoidWords: ['flat', 'shadowless'] },
      { feel: '重点亮相', channel: 'color', promptPhrase: 'terracotta #E2725B paper piece elevated above surrounding layers', avoidWords: ['glow', 'spotlight'] },
    ],
    negativeDiscipline: [
      { avoid: 'glow', insteadSay: 'depth and emphasis from paper elevation and warm shadows', severity: 'hard' },
      { avoid: 'gradient', insteadSay: 'solid-color paper stock for every shape', severity: 'hard' },
      { avoid: 'sharp vector corners', insteadSay: 'soft rounded die-cut edges', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：亚麻卡纸桌面 #F5EBDD、纸层 3-5 层、短暖投影、圆润裁切边。同场景系列同批生成；迭代声明 keep paper stock colors and shadow length, change only the arrangement。',
    design: `# 视觉规范：纸艺拼贴

## 风格定位

一张桌面上的手工剪纸世界。每个元素都是一张真实存在的卡纸：有厚度、有短投影、边缘带一点裁切的不完美。层与层的高度关系构成画面深度。观众能"感到"这些东西可以伸手拿起来——制作感就是说服力。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F5EBDD | 亚麻卡纸桌面 | 约 60% |
| 主色 | #3A3630 | 深炭褐：文字、主剪影 | 约 25% |
| 结构色 | #D9C6A5 | 牛皮纸色：次级纸片、底衬 | 约 15% |
| 强调-陶 | #E2725B | 赤陶红纸：焦点元素 | 合计 ≤15% |
| 强调-蓝 | #3A7CA5 | 靛蓝纸：次级焦点、水/天元素 | 同上 |

- 每种颜色就是一种纸：同色纸片深浅差用光照不用渐变。
- 投影染暖褐 #3A3428，短距离（4-10px）、低模糊，表达纸的贴近。

## 字体

- 标题：思源宋体 Bold（回退 Fraunces，人文衬线感）
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：60 / 38 / 25 / 17px；标题可做成"剪出来的字"贴在画面上

## 构图与版式

- 桌面俯视或正视舞台构图：纸片像道具一样摆上台
- 高度分层 3-5 层：背景底衬 / 中景主纸片 / 前景小道具
- 字幕安全区：底部 12% 留空，投影不压字幕
- 元素之间留呼吸缝隙，纸片边缘不贴边裁切

## 图形与材质语言

- 剪纸造型：圆润轮廓、微弧边缘、无锐利尖角
- 纸纹质感常驻（细纤维纹理，不透明度 4-5%）
- 厚度=短投影：越高的纸片投影越远越淡
- 细节用打孔、锯齿剪边、折痕线表达，不用描边线条

## 图像生成提示词修饰段

layered paper craft collage, linen cardstock base #F5EBDD, cut-paper shapes with visible thickness and short warm shadows, terracotta #E2725B and indigo #3A7CA5 accent papers, soft rounded die-cut edges, subtle paper fiber texture, handmade diorama depth in 3-5 layers, warm tactile mood, no gradients, no glow, no photorealism

## 禁止项

- 禁止无投影的纯平贴片（纸必须有厚度证据）
- 禁止发光、霓虹、辉光效果
- 禁止精确矢量尖角与机械圆
- 禁止照片写实元素混入拼贴
- 禁止纸片堆叠超过五层（深度失控）
`,
    builtIn: true,
  },
  {
    id: 'bauhaus-print',
    name: '复古印刷海报',
    nameEn: 'Bauhaus Print',
    category: '设计',
    description: 'Bauhaus 构成主义海报：几何原形（圆/三角/矩形）+ 大字排印 + 做旧纸底，套版印刷的错位感。观点鲜明、图形即论点。',
    suitableFor: '设计史、社科观点、经济学原理、榜单盘点、观点鲜明的论述型内容',
    palette: {
      bg: '#F2E8DC',
      primary: '#1E1B18',
      secondary: '#B8AC9C',
      accent: ['#E63B2E', '#F2B705'],
    },
    fonts: { display: '思源黑体 Heavy / Archivo Black', body: '思源黑体 / Noto Sans SC' },
    mood: ['构成', '强对比', '复古', '宣言感'],
    forbidden: ['渐变（套版印刷只有实色）', '投影与立体效果', '圆角卡片语言（几何是锐利的）', '超过三种几何母形同屏', '低对比灰蒙蒙配色'],
    motionDefaults: {
      energy: 'high',
      easePersona: '构成主义的果断：power4.out 快出急停，expo.in 干脆退场，无弹跳无犹豫',
      entranceStyle: '方向滑入（几何块沿轴线入位）与遮罩揭示（色块套印般叠上）',
      transitionStyle: '硬切与整体推移为主食；重音处曝光闪切用下一景主色',
      notes: '几何块移动可走直线（构成主义机械语义豁免弧线），但必须减速入位；套印错位 2-3px 是质感不是错误',
    },
    mediumClaim: 'flat constructivist poster print with solid inks on aged warm paper',
    promptKit: {
      styleSuffix:
        'Bauhaus constructivist poster style, aged warm paper #F2E8DC, bold geometric primitives in ink black #1E1B18 with print red #E63B2E and mustard yellow #F2B705, diagonal composition on strict grid, oversized sans-serif typography as graphic element, slight print misregistration, flat solid inks, subtle paper grain and halftone, no gradients, no shadows, no photorealism',
      negativePrompt:
        'no gradients, no transparency overlays, no drop shadows, no 3D effects, no rounded corners, no photorealism, no complex shapes beyond circle triangle rectangle, no muted low-contrast grays, no garbled letterforms, no watermark',
      paletteLine:
        'Palette: aged paper #F2E8DC, ink black #1E1B18, warm gray #B8AC9C, print red #E63B2E, mustard yellow #F2B705',
      bannedWords: ['gradient', 'photorealistic', '3D render', 'pastel', 'soft shadow'],
    },
    firstImpression: {
      oneLiner: '响亮而笃定，像车间里刚揭开的一张宣言海报',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'bold geometric statement, high-contrast poster energy',
    },
    temperature: {
      axis: 'warm',
      register: 'archival-warm',
      kelvinHint: '',
      promptWords: 'aged warm paper tone, ink-dense red and mustard heat',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aged uncoated poster stock',
      imperfection: 'slight ink misregistration, uneven ink coverage',
      promptWords: 'matte solid ink coverage, subtle paper grain and halftone',
    },
    referenceAnchors: [
      { term: 'Bauhaus poster', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成德文标语与展览排版文字，需配合 no garbled letterforms 约束' },
      { term: 'constructivist print', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '倾向拉入红色政治符号与人物剪影，中性题材需明确主体' },
    ],
    lightingScript: {
      keySource: 'none: flat printed light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, overlap expressed by ink overprint',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'flat field, ink-on-paper contrast maximal',
      promptLine: 'flat print lighting with no shadows, overlaps rendered as solid ink overprint',
    },
    feelLexicon: [
      { feel: '观点宣言', channel: 'composition', promptPhrase: 'oversized geometric primitive dominating a diagonal axis', avoidWords: ['timid', 'centered symmetry'] },
      { feel: '强调呐喊', channel: 'color', promptPhrase: 'print red #E63B2E hero shape backed by mustard #F2B705 underlay', avoidWords: ['pastel', 'muted'] },
      { feel: '秩序骨架', channel: 'composition', promptPhrase: 'strict 12-column grid with 15/30/45 degree tilted elements', avoidWords: ['organic curves'] },
    ],
    negativeDiscipline: [
      { avoid: 'gradient', insteadSay: 'flat solid ink fields with hard clean color boundaries', severity: 'hard' },
      { avoid: 'drop shadows', insteadSay: 'depth by overprint and shape overlap only', severity: 'hard' },
      { avoid: 'rounded corners', insteadSay: 'sharp geometric primitives: circle, triangle, rectangle', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：做旧纸底 #F2E8DC、圆三角矩形三母形、红黄黑油墨、套印错位 2-3px。同章节海报同批生成；迭代声明 keep paper tone, ink palette and misregistration, change only the composition。',
    design: `# 视觉规范：复古印刷海报

## 风格定位

上世纪二十年代的构成主义海报车间。圆、三角、矩形三种几何原形是全部词汇，大号无衬线字是声音，红与黄是呐喊。纸是做旧的暖白，油墨套印带一点错位。每一帧都像一张可以裱起来的海报——图形本身就是论点。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F2E8DC | 做旧纸白 | 约 60% |
| 主色 | #1E1B18 | 油墨黑：大字、主几何形 | 约 25% |
| 结构色 | #B8AC9C | 灰褐：次级图形、分割线 | 约 15% |
| 强调-红 | #E63B2E | 印刷红：观点、主角图形 | 合计 ≤15% |
| 强调-黄 | #F2B705 | 印刷黄：次级强调、衬垫色块 | 同上 |

- 全部实色平涂，无渐变无透明度层。
- 红黄同屏时黄做底衬红做主角，禁两者等面积抗衡。

## 字体

- 标题：思源黑体 Heavy（回退 Archivo Black），全大写、紧字距
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：88 / 48 / 28 / 18px——标题就是画面主图形，可旋转 90° 竖排

## 构图与版式

- 对角线构成：主几何形沿对角轴布阵，打破水平惯性
- 网格严格：所有元素对齐 12 列网格，倾斜元素角度取 15°/30°/45°
- 字幕安全区：底部 12% 留空，几何块不侵入
- 大胆留白与大胆满版交替：观点帧满版，过渡帧留白

## 图形与材质语言

- 三原形词汇：正圆、正三角、矩形，及其半形与阵列
- 套版印刷质感：色块边缘 2-3px 错位、油墨不均匀的极轻纹理
- 粗黑分割线（6-10px）做版面骨架
- 纸纹与轻微网点（不透明度 4-6%），四角极轻渐晕

## 图像生成提示词修饰段

Bauhaus constructivist poster style, aged warm paper #F2E8DC, bold geometric primitives in ink black #1E1B18 with print red #E63B2E and mustard yellow #F2B705, diagonal composition on strict grid, oversized sans-serif typography as graphic element, slight print misregistration, flat solid inks, subtle paper grain and halftone, no gradients, no shadows, no photorealism

## 禁止项

- 禁止任何渐变与透明度叠加（套版只有实色）
- 禁止投影、立体、光效
- 禁止圆角与柔和曲线语言
- 禁止三种几何母形之外的复杂图形
- 禁止低对比的灰调配色（海报必须响亮）
`,
    builtIn: true,
  },
  {
    id: 'neon-synthwave',
    name: '霓虹合成波',
    nameEn: 'Neon Synthwave',
    category: '科技',
    description: '八十年代想象中的未来：深紫夜空、霓虹网格地平线、发光描边。复古未来主义的能量场，适合讲技术浪潮与数字文化。',
    suitableFor: '游戏与数字文化、复古科技史、音乐与潮流、赛博议题、高能量盘点',
    palette: {
      bg: '#120826',
      primary: '#F4ECFF',
      secondary: '#3B2564',
      accent: ['#FF3E8A', '#2DE2E6'],
    },
    fonts: { display: '思源黑体 Heavy / Orbitron', body: '思源黑体 / Noto Sans SC' },
    mood: ['能量', '复古未来', '夜晚', '炫目克制'],
    forbidden: ['日光场景与浅色底（这是永恒之夜）', '满屏辉光（发光只给主角与地平线）', '照片写实材质', '粉青之外引入第三荧光色', 'Matrix 数字雨俗套'],
    motionDefaults: {
      energy: 'high',
      easePersona: '节拍驱动：expo.out 甩入、back.out(1.6) 弹入，动作压在节奏重拍上',
      entranceStyle: '弹性放大与方向滑入（带霓虹拖影）；标题从地平线升起',
      transitionStyle: '甩镜与曝光闪切（偏品红/青，禁纯白）；网格地面推移做空间跳跃',
      notes: '发光描边呼吸 ±10% 周期 4s；扫描线常驻 3-4% 透明度；重手法配额用满但不超（甩镜/闪切各 ≤2 次）',
    },
    mediumClaim: 'neon-outlined retro-futurist night scene with a glowing perspective grid',
    promptKit: {
      styleSuffix:
        'synthwave retro-futurism, deep violet night #120826, glowing perspective grid in cyan #2DE2E6 converging to horizon, neon pink #FF3E8A outlined sun and hero silhouette, chrome gradient display type, sparse star clusters, scanline and grain texture, 80s outrun poster aesthetic, dark dominant with restrained glow, no daylight, no photorealism',
      negativePrompt:
        'no daylight scenes, no light backgrounds, no photorealism, no full-frame glow, no third fluorescent color beyond pink and cyan, no Matrix digital rain, no glitch clutter, no realistic lens flare, no text, no watermark',
      paletteLine:
        'Palette: deep violet #120826, cold white #F4ECFF, dark purple #3B2564, neon pink #FF3E8A, neon cyan #2DE2E6',
      bannedWords: ['daylight', 'pastel', 'photorealistic', 'minimal', 'watercolor'],
    },
    firstImpression: {
      oneLiner: '炫目而克制，像 1984 年街机厅海报里的永恒之夜',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'high-energy night poster, dark dominant with disciplined neon accents',
    },
    temperature: {
      axis: 'mixed',
      register: 'neon-night-clash',
      kelvinHint: '',
      promptWords: 'deep violet night ambience, hot pink against cold cyan light',
    },
    surface: {
      finish: 'mixed',
      tactileWord: 'CRT phosphor screen',
      imperfection: 'scanlines and fine grain at 3-4% opacity',
      promptWords: 'glowing neon edges over matte dark silhouettes, subtle scanline texture',
    },
    referenceAnchors: [
      { term: 'synthwave album cover art', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向拉入跑车、棕榈树与落日太阳母题，非怀旧题材需明确主体替换' },
      { term: '80s outrun retro-futurism', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '倾向添加镀铬字与网格地面，留意与主体抢焦点' },
    ],
    lightingScript: {
      keySource: 'neon grid and horizon sun as practical light sources',
      direction: 'backlight from the horizon',
      quality: 'hard',
      fillAndShadow: 'silhouettes fall to near-black purple, no fill light',
      rim: 'neon pink rim glow on the hero silhouette',
      atmosphere: 'thin electric haze above the grid',
      contrastRatio: 'high 10:1',
      promptLine: 'hard backlight from the neon horizon, pink rim glow on the hero silhouette, deep purple shadows, thin electric haze',
    },
    feelLexicon: [
      { feel: '夜之能量', channel: 'light', promptPhrase: 'glowing cyan perspective grid converging to a neon horizon', avoidWords: ['daylight', 'soft morning'] },
      { feel: '主角登场', channel: 'light', promptPhrase: 'neon pink #FF3E8A outlined silhouette rising above the grid', avoidWords: ['flat frontal light'] },
      { feel: '复古科技', channel: 'surface', promptPhrase: 'scanline texture with sparse star clusters and chrome display type', avoidWords: ['clean minimal', 'matte paper'] },
    ],
    negativeDiscipline: [
      { avoid: 'daylight', insteadSay: 'eternal deep-violet night scene lit only by neon', severity: 'hard' },
      { avoid: 'full-frame glow', insteadSay: 'dark dominant frame with at most three glowing focal points', severity: 'hard' },
      { avoid: 'Matrix digital rain', insteadSay: 'clean perspective grid and geometric mountain silhouettes', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：深紫夜空 #120826、粉青双霓虹、网格地平线、发光点 ≤3。同 MV 段落同批生成；迭代声明 keep night palette and glow budget, change only the hero subject。',
    design: `# 视觉规范：霓虹合成波

## 风格定位

1984 年想象中的 2049。深紫的永恒之夜、通向地平线的发光网格、被霓虹描边的几何山脉与太阳。粉与青是唯二的光。它高能量但不混乱——霓虹的纪律是黑暗：让 70% 的画面沉在暗里，光才值钱。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #120826 | 深紫夜空，向品红微染 | 约 60% |
| 主色 | #F4ECFF | 冷白：文字、高光核心 | 约 20% |
| 结构色 | #3B2564 | 暗紫：山体、建筑剪影、暗部 | 约 20% |
| 强调-粉 | #FF3E8A | 霓虹粉：主角描边、太阳 | 合计 ≤15% |
| 强调-青 | #2DE2E6 | 霓虹青：网格、次级线条 | 同上 |

- 发光=描边+同色外发光（低强度大半径），核心永远是亮白。
- 粉管主角与情绪，青管空间与结构，不互换职责。

## 字体

- 标题：思源黑体 Heavy（回退 Orbitron，未来几何感），可加同色外发光
- 正文：思源黑体（回退 Noto Sans SC），正文不发光保证易读
- 字号阶梯：76 / 44 / 28 / 18px；标题可做镀铬渐变字（唯一豁免渐变处）

## 构图与版式

- 一点透视构图：网格地面汇聚向地平线，主体立于消失点上方
- 地平线在画面下 1/3 处；太阳/主视觉压地平线居中或偏侧
- 字幕安全区：底部 12% 留空，网格线在安全区内淡出
- 同屏发光元素 ≤3 处：主角、地平线、一处点缀

## 图形与材质语言

- 几何剪影+霓虹描边（2-3px 描边+外发光）
- 扫描线与细颗粒常驻（3-4% 透明度），CRT 弧面暗角极轻
- 山脉/建筑用三角面剪影，星星稀疏成簇
- 铬面质感只给标题字，别处禁用

## 图像生成提示词修饰段

synthwave retro-futurism, deep violet night #120826, glowing perspective grid in cyan #2DE2E6 converging to horizon, neon pink #FF3E8A outlined sun and hero silhouette, chrome gradient display type, sparse star clusters, scanline and grain texture, 80s outrun poster aesthetic, dark dominant with restrained glow, no daylight, no photorealism

## 禁止项

- 禁止日光与浅色背景
- 禁止满屏辉光（发光点 ≤3 处）
- 禁止粉/青外的第三种荧光色
- 禁止照片写实材质
- 禁止 Matrix 数字雨与故障艺术堆料
`,
    builtIn: true,
  },
  {
    id: 'ink-wash-guofeng',
    name: '水墨国风',
    nameEn: 'Ink Wash',
    category: '人文',
    description: '宣纸上的水墨呼吸：浓淡干湿的墨阶、大片留白、一点朱砂印章红。传统美学讲现代知识，静水深流。',
    suitableFor: '历史文化、中医药理、传统工艺、诗词哲学、自然地理',
    palette: {
      bg: '#F4F1E8',
      primary: '#26241F',
      secondary: '#9A948A',
      accent: ['#A63A2B'],
    },
    fonts: { display: '思源宋体 Heavy / Noto Serif SC', body: '思源宋体 / Noto Serif SC' },
    mood: ['留白', '气韵', '沉静', '文人'],
    forbidden: ['高饱和色彩（墨分五色，朱砂唯一）', '硬边几何图形（水墨世界无直角）', '快速弹跳动效语言', '满版构图（留白即呼吸）', '现代 UI 卡片元素'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '笔墨的气息：power2.out 缓入，sine.inOut 漂移，一切动作像墨在水中晕开',
      entranceStyle: '遮罩揭示（墨晕式从落笔点晕开）与描边生长（笔画按书写顺序）',
      transitionStyle: '渐变溶解（墨晕蔓延驱动）与失焦叠化；禁硬切',
      notes: '时长档位整体放宽 20%（慢即气韵）；漂移周期 8-15s；朱砂红只在重音时刻落印一次',
    },
    mediumClaim: 'traditional ink wash painting on rice paper with a single cinnabar seal accent',
    promptKit: {
      styleSuffix:
        'traditional Chinese ink wash painting style, warm rice paper #F4F1E8, expressive brush strokes in layered ink tones from charcoal #26241F to pale gray, generous negative space in corner composition, single cinnabar red #A63A2B seal accent, wet-edge ink bleeding, dry-brush flying white texture, literati painting mood, vertical calligraphy elements, no saturated colors, no hard geometric edges',
      negativePrompt:
        'no saturated colors beyond single cinnabar red, no hard geometric edges, no modern UI elements, no photorealism, no 3D render, no neon glow, no full-bleed busy composition, no pure white background, no text, no watermark',
      paletteLine:
        'Palette: rice paper #F4F1E8, charcoal ink #26241F, pale ink gray #9A948A, cinnabar red #A63A2B',
      bannedWords: ['colorful', 'vibrant', 'neon', 'photorealistic', 'geometric'],
    },
    firstImpression: {
      oneLiner: '静而深远，像文人书房里刚展开的一卷山水',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'vast negative space, contemplative stillness, restrained monochrome palette',
    },
    temperature: {
      axis: 'neutral',
      register: 'paper-and-ink-neutral',
      kelvinHint: '',
      promptWords: 'warm rice-paper white with cool layered ink greys',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'raw rice paper',
      imperfection: 'wet-edge ink bleeding, dry-brush flying white',
      promptWords: 'matte rice paper fiber, ink granulation settling into paper tooth',
    },
    referenceAnchors: [
      { term: 'traditional Chinese ink wash painting', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '构图会向山水经典景别收敛（远山/孤舟/庭树），科普主体需具体描述以免被山水置换' },
      { term: 'literati album leaf', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '倾向加入题跋与印章排版，印章位置需在 prompt 中锁定' },
    ],
    lightingScript: {
      keySource: 'none: ink density carries all depth',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, distance expressed by paler ink washes',
      rim: 'none',
      atmosphere: 'mist implied by untouched paper',
      contrastRatio: 'wide ink-tone range on flat paper light',
      promptLine: 'no directional lighting, depth expressed by graded ink washes and untouched paper mist',
    },
    feelLexicon: [
      { feel: '气韵留白', channel: 'composition', promptPhrase: 'corner composition with over half the paper left untouched', avoidWords: ['full-bleed', 'busy'] },
      { feel: '点睛之笔', channel: 'color', promptPhrase: 'single cinnabar red #A63A2B seal accent at the focal point', avoidWords: ['multiple red accents'] },
      { feel: '笔意生动', channel: 'surface', promptPhrase: 'expressive brush strokes with wet-edge bleeding and flying-white texture', avoidWords: ['crisp vector edges'] },
    ],
    negativeDiscipline: [
      { avoid: 'saturated colors', insteadSay: 'five ink tones from charcoal to pale grey, cinnabar red reserved for one seal', severity: 'hard' },
      { avoid: 'hard geometric edges', insteadSay: 'brush-stroke contours with soft wet edges', severity: 'hard' },
      { avoid: 'modern UI elements', insteadSay: 'charts redrawn as ink strokes: bars as ink bands, lines as brush tips', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：宣纸底 #F4F1E8、五墨阶、朱砂一印、留白 ≥50%。同卷章节同批生成；迭代声明 keep ink tone range and empty-space ratio, change only the subject brushwork。',
    design: `# 视觉规范：水墨国风

## 风格定位

一张生宣上的知识长卷。墨是唯一的语言——浓、淡、干、湿、焦五个墨阶承担所有层次；留白不是空，是画面的呼吸。朱砂印章红全片只落在最重要的一处，像文人画上的一方印。安静、缓慢、余韵长。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F4F1E8 | 宣纸底，暖米白 | 约 60% |
| 主色 | #26241F | 焦墨：主体笔画、标题 | 约 25% |
| 结构色 | #9A948A | 淡墨：远山、辅助元素、注释 | 约 15% |
| 强调 | #A63A2B | 朱砂红：印章、点睛、关键数字 | ≤10% |

- 墨阶即层级：近浓远淡，重点浓一分，背景淡三分。
- 朱砂一屏至多一处，面积不超过一方印章大小的量级。

## 字体

- 标题：思源宋体 Heavy（回退 Noto Serif SC），竖排可用
- 正文：思源宋体；注释小字可用仿楷体
- 字号阶梯：64 / 40 / 26 / 18px；标题字距放宽 0.05em 取碑帖气

## 构图与版式

- 边角构图（马远式）：主体偏居一角，对角留大片白
- 留白 ≥50%；视线动线随"笔势"走，S 形或对角引导
- 字幕安全区：底部 12% 留空，水墨元素在安全区上方收笔
- 竖排题字与印章作为版式点缀，位置遵典（右上题、左下印）

## 图形与材质语言

- 笔触造型：一切图形由书法笔触构成，飞白与湿边并存
- 墨晕边缘：形状边缘带水渍晕染，无硬边
- 宣纸纤维纹理常驻（3-4%），墨色处颗粒略重
- 现代图表水墨化：柱形是墨条、折线是笔锋、数据点是墨点

## 图像生成提示词修饰段

traditional Chinese ink wash painting style, warm rice paper #F4F1E8, expressive brush strokes in layered ink tones from charcoal #26241F to pale gray, generous negative space in corner composition, single cinnabar red #A63A2B seal accent, wet-edge ink bleeding, dry-brush flying white texture, literati painting mood, vertical calligraphy elements, no saturated colors, no hard geometric edges

## 禁止项

- 禁止朱砂之外的任何彩色
- 禁止硬边几何与直角图形
- 禁止满版构图（留白低于四成即违规）
- 禁止现代 UI 卡片、按钮、图标语言
- 禁止急促弹跳的动效气质进入画面设计
`,
    builtIn: true,
  },
  {
    id: 'warm-storybook',
    name: '温暖绘本',
    nameEn: 'Warm Storybook',
    category: '儿童',
    description: '睡前绘本的柔软世界：奶油底色、圆润造型、蜡笔质感的边缘。给孩子（和心软的大人）讲科学，一切都是圆的、暖的、会呼吸的。',
    suitableFor: '儿童科普、亲子内容、动物自然、情绪教育、生活常识',
    palette: {
      bg: '#FBF3E4',
      primary: '#4A3F35',
      secondary: '#E8C9A0',
      accent: ['#E98A5C', '#7FB069'],
    },
    fonts: { display: '思源圆体 Bold / Baloo 2', body: '思源黑体 / Noto Sans SC' },
    mood: ['柔软', '天真', '安全感', '暖调'],
    forbidden: ['尖角与锐利图形（一切圆润）', '高对比冷色（世界是暖的）', '恐怖谷写实角色', '黑色重描边（用深褐代替黑）', '密集信息排布（孩子一次看一件事）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '玩具的快乐：back.out(1.7) 弹性入场是默认人格，squash 4-8% 让角色有肉感',
      entranceStyle: '弹性放大与自下升起（带 1 次轻快回弹）；角色入场自带小预备动作',
      transitionStyle: '遮罩擦除（云朵/树叶形状扫过）与整体推移；禁硬切（孩子需要连续性）',
      notes: '过冲可到 8-12%（本风格的弹是人格不是滥用，但单元素只弹一次）；idle 呼吸幅度放宽到 ±3%；角色永远面向观众',
    },
    mediumClaim: 'crayon-textured children storybook illustration on cream paper',
    promptKit: {
      styleSuffix:
        'warm children storybook illustration, cream paper #FBF3E4, chubby rounded characters with dot eyes and blush cheeks, crayon-textured edges on flat warm shapes, apricot #E98A5C hero accents and apple green #7FB069 nature tones, soft brown outlines instead of black, stage-like composition with low horizon, gentle and safe bedtime mood, no sharp corners, no photorealism, no dark shadows',
      negativePrompt:
        'no sharp corners, no threatening shapes, no high-contrast cold colors, no gray or black shadows, no realistic human faces, no uncanny valley characters, no photorealism, no cluttered scenes, no pure black outlines, no text, no watermark',
      paletteLine:
        'Palette: cream paper #FBF3E4, warm brown #4A3F35, honey #E8C9A0, apricot orange #E98A5C, apple green #7FB069',
      bannedWords: ['photorealistic', 'sharp', 'scary', 'gloomy', 'realistic'],
    },
    firstImpression: {
      oneLiner: '柔软而安全，像睡前摊开在被子上的那页绘本',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'rounded friendly forms, warm pastel palette, generous spacing',
    },
    temperature: {
      axis: 'warm',
      register: 'bedtime-warm',
      kelvinHint: '',
      promptWords: 'cream paper warmth, honeyed apricot glow, soft even light',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'waxy crayon on cream paper',
      imperfection: 'crayon-textured edges, slightly uneven hand-colored fills',
      promptWords: 'matte crayon texture, soft grainy color edges on fibrous paper',
    },
    referenceAnchors: [
      { term: 'children picture book illustration', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '会倾向加入儿童角色与动物同伴，无角色镜头需声明 empty stage scene' },
      { term: 'crayon and gouache nursery art', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '倾向把小元素散落满页，需用留白与单一主体约束' },
    ],
    lightingScript: {
      keySource: 'soft diffuse storybook daylight',
      direction: 'gentle top-front',
      quality: 'soft',
      fillAndShadow: 'shadows deepened in earth tones, never grey or black',
      rim: 'none',
      atmosphere: 'clean warm air',
      contrastRatio: 'low 2:1',
      promptLine: 'soft shadowless storybook daylight, warm earth-tone shading instead of grey shadows',
    },
    feelLexicon: [
      { feel: '安全感', channel: 'combo', promptPhrase: 'chubby rounded shapes on a low-horizon stage with open sky space', avoidWords: ['sharp', 'towering', 'dark'] },
      { feel: '小小冒险', channel: 'composition', promptPhrase: 'one small hero character facing a gently oversized friendly world', avoidWords: ['threatening scale'] },
      { feel: '自然友好', channel: 'color', promptPhrase: 'apple green #7FB069 plants with apricot #E98A5C accents', avoidWords: ['cold blue cast'] },
    ],
    negativeDiscipline: [
      { avoid: 'sharp corners', insteadSay: 'every contour built from soft arcs and rounded ends', severity: 'hard' },
      { avoid: 'black outlines', insteadSay: 'warm brown #4A3F35 outlines or borderless color shapes', severity: 'hard' },
      { avoid: 'realistic human faces', insteadSay: 'dot eyes and blush cheeks on simplified friendly characters', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：奶油纸底 #FBF3E4、深褐代黑、圆弧轮廓、一屏一事。同故事线镜头同批生成；迭代声明 keep character proportions and warm palette, change only the scene props。',
    design: `# 视觉规范：温暖绘本

## 风格定位

睡前绘本摊开的那一页。奶油色的纸、圆滚滚的角色、蜡笔涂出来的边缘。所有东西都柔软、都友好、都有一点点笨拙的可爱。科学在这里不是知识点，是一场小小的冒险——画面的任务是让孩子觉得"这个世界欢迎我"。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FBF3E4 | 奶油纸底 | 约 60% |
| 主色 | #4A3F35 | 暖深褐：轮廓、文字（代替黑） | 约 20% |
| 结构色 | #E8C9A0 | 蜂蜜色：大地、次级色块 | 约 20% |
| 强调-橙 | #E98A5C | 杏橙：主角、焦点道具 | 合计 ≤15% |
| 强调-绿 | #7FB069 | 苹果绿：自然、正确、安全 | 同上 |

- 全色板向暖偏移；冷色只允许作极小点缀（一颗蓝莓的量）。
- 阴影用大地色加深，不用灰黑。

## 字体

- 标题：思源圆体 Bold（回退 Baloo 2，圆头字形）
- 正文：思源黑体（回退 Noto Sans SC），字号偏大行距偏松
- 字号阶梯：66 / 42 / 30 / 22px——为儿童阅读整体放大一档

## 构图与版式

- 舞台式构图：地平线在下 1/4，角色站在"地面"上，天空留白
- 一屏一件事：主角 + 至多两个配角道具，无背景噪声
- 字幕安全区：底部 12% 留空；文字不与角色重叠
- 视线高度与儿童平视：镜头很少俯视角色

## 图形与材质语言

- 圆润造型：一切轮廓由圆弧构成，没有一个尖角
- 蜡笔边缘：色块边缘带轻微颗粒与不均匀，像手涂
- 描边用深褐 2-3px 圆头线，或无描边纯色块
- 角色有脸：眼睛是两个点、腮红两团，表情永远善意

## 图像生成提示词修饰段

warm children storybook illustration, cream paper #FBF3E4, chubby rounded characters with dot eyes and blush cheeks, crayon-textured edges on flat warm shapes, apricot #E98A5C hero accents and apple green #7FB069 nature tones, soft brown outlines instead of black, stage-like composition with low horizon, gentle and safe bedtime mood, no sharp corners, no photorealism, no dark shadows

## 禁止项

- 禁止尖角、锐利、带威胁感的图形
- 禁止高对比冷色调与灰黑阴影
- 禁止写实人脸与恐怖谷角色
- 禁止一屏超过三个叙事元素
- 禁止纯黑描边（一律深褐）
`,
    builtIn: true,
  },
]

const SUBTITLE_SAFE_SECTION = `## 字幕安全区

- 底部 12% 高度为字幕安全区：主体、关键信息与画内文字一律不进入。
- 左右各保留 5% 边距，防止平台 UI 与进度条遮挡。`

/**
 * 设计文档硬约定兜底：部分搜集类种子的 12 章模板没有「字幕安全区」与「禁止项」字样，
 * 出库前统一补齐附录段——应用到项目的 DESIGN.md 因此始终携带这两条生产约束（审计口径同 style-audit）。
 */
function withDesignEssentials(style: StylePreset): StylePreset {
  const appendix: string[] = []
  if (!style.design.includes('字幕安全区')) appendix.push(SUBTITLE_SAFE_SECTION)
  if (!style.design.includes('禁止项')) {
    const items = style.forbidden.length > 0 ? style.forbidden : ['偏离本风格 DESIGN 文档既有约束的画面处理']
    appendix.push(`## 禁止项\n\n${items.map((item) => `- ${item}`).join('\n')}`)
  }
  if (appendix.length === 0) return style
  return { ...style, design: `${style.design.trimEnd()}\n\n${appendix.join('\n\n')}\n` }
}

export const BUILTIN_STYLES: StylePreset[] = [
  ...SEEDS,
  ...CHANNEL_STYLE_SEEDS,
  ...STUDIO_TREND_STYLE_SEEDS,
  ...DESIGN_MOVEMENT_STYLE_SEEDS,
  ...PRINT_CRAFT_SCIENCE_STYLE_SEEDS,
  ...JAPANESE_AESTHETICS_STYLE_SEEDS,
  ...ILLUSTRATOR_STYLE_SEEDS,
  ...CINEMA_PHOTO_STYLE_SEEDS,
  ...GAMES_DIGITAL_STYLE_SEEDS,
  ...WORLD_NATURE_STYLE_SEEDS,
  ...DATA_EDITORIAL_STYLE_SEEDS,
  // ---- 并行批次遗留收编（去重决议见 docs/research/2026-07-20-库体系二轮扩充与运动库单一性评估.md）----
  ...SWISS_MODERNIST_STYLE_SEEDS,
  ...EMOTION_STYLE_SEEDS,
  ...DIGITAL_AESTHETICS_STYLE_SEEDS,
  ...ILLUSTRATION_WORLD_STYLE_SEEDS,
  // ---- 扩充批次 G-P（十大主题 ×10，调研报告见 docs/research/2026-07-20-风格搜集G~P-*.md）----
  ...CONTEMPORARY_ARTIST_STYLE_SEEDS,
  ...WEB_AESTHETICS_STYLE_SEEDS,
  ...AI_NATIVE_STYLE_SEEDS,
  ...FINE_ART_CLASSICS_STYLE_SEEDS,
  ...NET_AESTHETICS_STYLE_SEEDS,
  ...SCIFI_VISIONS_STYLE_SEEDS,
  ...MUSIC_SUBCULTURE_STYLE_SEEDS,
  ...ARCHITECTURE_SPACE_STYLE_SEEDS,
  ...PHOTOGRAPHY_EXTENDED_STYLE_SEEDS,
  ...CHINESE_AESTHETICS_STYLE_SEEDS,
].map((seed) => withDesignEssentials(StylePresetSchema.parse(seed)))
