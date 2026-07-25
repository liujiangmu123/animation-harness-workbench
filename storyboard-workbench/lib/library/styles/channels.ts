import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 A · 科普频道基因（19 个，id 前缀 ch-）。
 * 内容来源：docs/research/2026-07-20-风格搜集A-当代动效圈40式.md 条目 01-19。
 * 结构遵循 docs/research/2026-07-20-风格复刻方法论.md 的 DESIGN.md V2 十二章模板：
 * promptKit.styleSuffix 为逐字锁定区（60-90 词），英文 prompt 一律用流派/媒介/工艺词，
 * 不出现在世艺术家、频道名与工作室名；motionDefaults 引用 lib/library/motion-seeds.ts 的真实预设 id。
 */
export const CHANNEL_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'ch-neon-deepspace-flat',
    name: '霓虹深空扁平',
    nameEn: 'Neon Deep-Space Flat',
    category: '频道基因',
    description: '把宇宙级议题装进糖果色几何积木：深蓝夜空上高饱和霓虹橙青、统一大圆角、无描边矢量色块。史诗感与可爱感并存，适合讲"大问题"。',
    suitableFor: '天文物理、免疫生物、气候变化、哲学思辨、宇宙尺度叙事',
    palette: {
      bg: '#16213E',
      primary: '#F7F7FF',
      secondary: '#2EC4B6',
      accent: ['#FF9F1C', '#E71D36'],
    },
    fonts: { display: '思源黑体 Medium / MiSans（Futura 几何气质）', body: '思源黑体 / MiSans' },
    mood: ['史诗', '明快', '亲切', '高饱和'],
    forbidden: [
      '绝不出现纯黑背景（必须深蓝/深青渐变底）',
      '绝不出现描边线条（色块世界无描边）',
      '绝不出现噪点、纸纹与做旧痕迹（绝对干净矢量面）',
      '绝不硬切换场（转场靠图形连续变形）',
      '绝不混用圆角半径（全场统一大圆角）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '丝滑变形派：power3.out 通用，morph 走 power2.inOut，天体永远带弧线，过冲 ≤8%',
      entranceStyle: '弹性放大（ent-pop-scale）诞生式弹入与自下升起（ent-rise）为主，角色入场带小预备',
      transitionStyle: '缩放穿越（trn-zoom-through）跨尺度连打 + 元素继承（trn-match-carry）图形连续变形，禁硬切',
      notes: '每 3-5 秒一个视觉事件；星群闪烁按列表错峰（cho-stagger-list）禁齐闪；焦点天体挂光晕呼吸（amb-glow-pulse）',
    },
    mediumClaim: 'flat vector illustration with soft radial gradients and rounded geometry',
    texture: {
      heroTexture: '干净矢量色块 + 同色相柔和径向渐变（星云、天体大气光）',
      secondary: ['5-8 层视差景深（深度靠层不靠肌理）'],
      grainLevel: 0,
      grainPromptWord: 'perfectly clean flat color, no grain',
      edgeQuality: 'razor-sharp 矢量边缘，统一大圆角',
      agingLevel: 'none（全新数字面貌）',
    },
    lighting: {
      model: '平光为主 + 局部辉光：恒星/细胞核/爆炸等焦点用柔和 glow 提亮，焦点即唯一光源',
      shadow: '无投影；前后关系靠明度分层与视差，同色相加深做暗面',
      gradeName: 'neon-on-navy（冷底暖点霓虹策略）',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'flat vector science illustration, deep navy space background #16213E with soft radial gradients, saturated neon accents of warm orange #FF9F1C, signal red #E71D36 and bright teal #2EC4B6, clean geometric shapes with uniform large rounded corners, no outlines, layered parallax depth of five or more planes, soft local glow on focal stars and nuclei only, cute round bird-like characters with dot eyes, generous dark negative space, cinematic scale contrast, polished educational infographic style',
      negativePrompt:
        'no photorealism, no outlines, no pure black background, no film grain, no paper texture, no cross-hue gradients, no lens flare, no drop shadows, no text, no watermark',
      paletteLine:
        'Palette: deep navy #16213E, star white #F7F7FF, bright teal #2EC4B6, neon orange #FF9F1C, signal red #E71D36',
      bannedWords: ['photorealistic', 'outline', 'grunge', 'vintage', 'hand-drawn'],
    },
    rendering: {
      cssVars: {
        '--bg': '#16213E',
        '--primary': '#F7F7FF',
        '--secondary': '#2EC4B6',
        '--accent': '#FF9F1C',
        '--accent-2': '#E71D36',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '明亮而盛大，像一间把宇宙摆上货架的糖果店',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'saturated neon accents on deep navy, uniform large rounded corners, cinematic scale contrast',
    },
    temperature: {
      axis: 'cool',
      register: 'playful-epic',
      kelvinHint: '',
      promptWords: 'cool deep-navy field warmed by neon orange focal points',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clean vinyl sticker sheet',
      imperfection: 'none, flawless vector surface',
      promptWords: 'perfectly clean flat color, matte digital surface',
    },
    referenceAnchors: [
      { term: 'flat vector infographic illustration', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '偏向出现图表框架与图例元素，纯叙事画面需声明 no chart frames' },
      { term: 'Kurzgesagt', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚会带出豆豆眼小鸟角色与地球/火箭母题——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'focal self-glow: 恒星/细胞核等焦点自发光',
      direction: 'radial from the single focal object',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, depth via value layering and parallax planes',
      rim: 'soft same-hue atmospheric rim on planets',
      atmosphere: 'clean deep-space air, no haze',
      contrastRatio: 'high figure-to-ground, flat within shapes',
      promptLine: 'soft local glow on the single focal object only, flat shapes with no cast shadows, darker same-hue shades for depth',
    },
    feelLexicon: [
      { feel: '史诗尺度', channel: 'composition', promptPhrase: 'cinematic scale contrast between a tiny subject and a giant celestial body', avoidWords: ['cluttered', 'busy'] },
      { feel: '可爱亲切', channel: 'composition', promptPhrase: 'cute round bird-like characters with dot eyes', avoidWords: ['realistic anatomy', 'creepy'] },
      { feel: '霓虹活力', channel: 'color', promptPhrase: 'saturated neon orange and teal accents on deep navy', avoidWords: ['muted', 'pastel'] },
    ],
    negativeDiscipline: [
      { avoid: 'pure black background', insteadSay: 'deep navy space background #16213E with soft radial gradients', severity: 'hard' },
      { avoid: 'outlines', insteadSay: 'clean borderless color shapes with razor-sharp vector edges', severity: 'hard' },
      { avoid: 'film grain, paper texture', insteadSay: 'perfectly clean flat color surfaces', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：deep navy #16213E 底、统一大圆角、无描边、辉光焦点唯一。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject, keep the navy background, rounded geometry and neon palette unchanged。',
    design: `# DESIGN：霓虹深空扁平（ch-neon-deepspace-flat）v1.0

## 一、元信息与定位

- id：ch-neon-deepspace-flat ／ 类别：频道基因 ／ 家族：扁平矢量科普 ／ 年代：2013 至今 ／ 地域：欧美头部科普动画
- 一句话 DNA：把宇宙级议题装进糖果色几何积木，暗底霓虹让知识自带「史诗感 + 可爱感」双重人格。
- 定位叙事：极深的蓝夜空上浮着高饱和的橙与青，一切都是干净的圆角矢量色块。巨大的尺度对比负责敬畏，豆豆眼小鸟负责亲切。它相信最沉重的问题也可以讲得明亮。
- 适用：天文物理、免疫生物、气候、哲学思辨等「大问题」；不适用：需要写实证据感的新闻纪实、需要手作粗糙温度的人文题。

## 二、参考源流

- 源流：Kurzgesagt – In a Nutshell 频道（https://www.youtube.com/@kurzgesagt ；风格解析 https://animly.net/kurzgesagt-in-a-nutshell ）
- 对照基准：其宇宙/细胞题材代表作的深蓝底 + 霓虹橙青帧。
- 英文 prompt 合法锚点：flat vector infographic illustration、rounded geometry、layered parallax space scene——只写媒介与工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #16213E | deep navy | 深蓝夜空，向青微渐变 | 约 55% |
| 主色 | #F7F7FF | star white | 主文字、亮面、高光核心 | 约 20% |
| 次色 | #2EC4B6 | bright teal | 次级图形、轨道、生命元素 | 约 10% |
| 强调一 | #FF9F1C | neon orange | 焦点天体、关键数据 | ≤10% |
| 强调二 | #E71D36 | signal red | 危险、爆发、对立面 | ≤5% |

- 霓虹策略：前景高饱和、背景低明度；冷底暖点。橙红同屏时，红只做小面积警示。
- 渐变政策：只允许同色相径向渐变（星云、天体大气光），禁止跨色相线性渐变与彩虹渐变。

## 四、光线模型

- 光照模型：平光为主 + 局部辉光——恒星、细胞核、爆炸等焦点用柔和 glow 提亮，焦点即唯一光源。
- 阴影规则：无投影。前后关系靠明度分层与 5-8 层视差，同色相加深做暗面。
- 特效光政策：辉光只给一个焦点，低强度大半径；调色风格名：neon-on-navy。

## 五、质感与瑕疵参数

- 主纹理：干净矢量色块 + 同色相柔和径向渐变，绝对干净的面。
- 次纹理：无。深度感全部交给视差层，不靠肌理。
- 颗粒等级：0（prompt 词：perfectly clean flat color, no grain）。
- 边缘品质：razor-sharp 矢量边缘，统一大圆角；做旧等级：无。
- 媒介伪影：无——本风格拒绝任何噪点、纸纹、做旧痕迹。

## 六、形状与线条

- 形状基元：纯几何拼装——圆、胶囊、45° 斜角，统一大圆角。
- 角色语言：鸟类小人用简单椭圆 + 豆豆眼，表情靠眼睛与身体姿态。
- 描边系统：无描边。图形边界由色块对比自然形成。
- 负空间政策：星群成簇，簇间留大片深空呼吸；焦点周围保持干净。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：flat vector illustration with soft radial gradients and rounded geometry
- 材质隐喻：发光体=径向渐变光晕；气体=半透明叠色圆；金属=纯色块 + 高光形状。
- 表面处理：matte 数字平面，禁塑料光泽与写实反射。

## 八、构图版式

- 默认景别语法：宏观全景（尺度对比）、中景（角色与对象）、特写（结构剖面）。
- 视角：正视或轻微仰视（宏大感）；主体偏离中心 1/3 处。
- 留白比例：≥35%（深空即留白）；一屏视觉分组 ≤4。
- 背景政策：深蓝渐变 + 星簇 + 至多 2 个远景天体，禁写实星空照片。

## 九、字体图文

- 标题：思源黑体 Medium（几何无衬线气质，回退 MiSans）；正文：思源黑体 / MiSans。
- 字号阶梯：72 / 44 / 28 / 18px（1080p 基准）；大数字可直接当主视觉。
- 图内文字政策：图像生成默认 "no text, no letters"；文字由渲染层（HTML/Remotion）叠加。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "flat vector science illustration, deep navy space background #16213E with soft radial gradients, saturated neon accents of warm orange #FF9F1C, signal red #E71D36 and bright teal #2EC4B6, clean geometric shapes with uniform large rounded corners, no outlines, layered parallax depth of five or more planes, soft local glow on focal stars and nuclei only, cute round bird-like characters with dot eyes, generous dark negative space, cinematic scale contrast, polished educational infographic style"
- 负面短语（内联）："no photorealism, no outlines, no pure black background, no film grain, no paper texture, no cross-hue gradients, no lens flare, no drop shadows, no text, no watermark"
- 色板行："Palette: deep navy #16213E, star white #F7F7FF, bright teal #2EC4B6, neon orange #FF9F1C, signal red #E71D36"
- 冲突禁词：photorealistic / outline / grunge / vintage / hand-drawn。
- 示例·远景："A tiny space station drifting beside a giant ringed planet, vast scale contrast, star clusters with deep voids, …[SUFFIX]"
- 示例·中景："A round bird-like scientist character pointing at a floating holographic cell diagram, …[SUFFIX]"
- 示例·特写："Extreme close-up of a glowing mitochondrion splitting, radial gradient energy halo, …[SUFFIX]"

## 十一、动效人格

- 能量档位：medium；缓动人格：丝滑变形派，power3.out 通用、morph 用 power2.inOut，天体永远走弧线，过冲 ≤8%。
- 入场：ent-pop-scale（诞生式弹入）、ent-rise（庄重升起）；强调：emp-pulse 与 amb-glow-pulse 联动。
- 退场：ext-shrink-fade（向诞生点回缩）；转场：trn-zoom-through（跨尺度穿越）、trn-match-carry（图形连续变形）。
- 镜头：cam-push-in / cam-pull-back 做尺度呼吸；群组：cho-stagger-list 错峰，星群闪烁禁齐闪。
- 动效禁忌：硬切换场、匀速位移、直线长距移动、同帧齐动。

## 复刻钥匙

- **深蓝底霓虹点**：约 55% 深蓝夜空托起高饱和橙青强调，冷底暖点缺一即失去史诗感。
- **统一大圆角无描边**：一切图形是同一半径家族的矢量色块，出现描边或混用圆角立即出戏。
- **唯一辉光焦点**：恒星/细胞核等叙事主角是画面唯一光源，辉光多于一处即散架。

## 十二、验收清单

- [ ] 1. 背景为深蓝渐变（近 #16213E），绝非纯黑。
- [ ] 2. 吸管抽查 3 处主色块，均落在五色色板内（外来色 <10%）。
- [ ] 3. 所有图形无描边，圆角半径视觉统一。
- [ ] 4. 无噪点、无纸纹、无做旧痕迹（干净矢量面）。
- [ ] 5. 辉光焦点唯一，且是叙事主角。
- [ ] 6. 渐变全部为同色相径向渐变，无跨色相线性渐变。
- [ ] 7. 星星成簇分布，留有大片深空负空间。
- [ ] 8. 同屏尺度对比至少三档（巨/中/微）。
- [ ] 9. 眯眼测试：主体剪影可辨，构图重心明确。
- [ ] 10. 与前 3 张已验收图并排缩略图观看不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'ch-editorial-paper-collage',
    name: '编辑部纸感拼贴',
    nameEn: 'Editorial Paper Collage',
    category: '频道基因',
    description: '新闻编辑部的桌面证据板：牛皮纸底、撕边剪贴、去饱和档案照片与荧光笔划线。让观点显得"有证据、被研究过"。',
    suitableFor: '社会议题、经济、历史、地缘政治、新闻纵深',
    palette: {
      bg: '#EDE6D6',
      primary: '#141414',
      secondary: '#7A736A',
      accent: ['#FFE500', '#E4572E'],
    },
    fonts: { display: '思源宋体 Heavy（新闻报头衬线）', body: '思源黑体 / Noto Sans SC（批注用站酷快乐体）' },
    mood: ['档案感', '证据感', '紧凑', '编辑部'],
    forbidden: [
      '绝不出现干净矢量极简面（纸感是本体）',
      '绝不出现霓虹发光与 3D 渲染',
      '绝不混用多套纸纹底色（全片统一一种）',
      '绝不一屏多个论点（一屏一块展板）',
      '绝不用平滑渐变（过渡靠纸层与网点）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '定格拼贴手感：power4.out 快落位即停，逐格 steppy 节奏，无平滑漂移',
      entranceStyle: '方向滑入（ent-slide-fade）纸片逐格拍上桌 + 遮罩揭示（ent-mask-reveal）照片亮相',
      transitionStyle: '硬切（trn-hard-cut）快速闪照配快门声 + 遮罩擦除（trn-wipe-mask）大纸片扫过换景',
      notes: '荧光黄划线必须用高亮扫光（emp-highlight-sweep）擦入；纸片群摆放走列表错峰（cho-stagger-list）；剪辑密、节奏快',
    },
    mediumClaim: 'editorial paper collage with archival photographs and halftone print texture on kraft paper',
    texture: {
      heroTexture: '牛皮纸/卡纸纹理与手撕毛边',
      secondary: ['半调印刷网点', '胶带条与纸片 1-2px 硬投影', '档案照片去饱和做旧'],
      grainLevel: 2,
      grainPromptWord: 'visible warm paper grain, aged newsprint feel',
      edgeQuality: '手撕不规则毛口与剪刀直边混用',
      agingLevel: 'lightly aged archival（轻度档案做旧）',
    },
    lighting: {
      model: '平光俯拍「桌面感」，像影印台上方的均匀顶光',
      shadow: '纸片带 1-2px 硬投影表达层叠高度；投影染暖褐不用纯黑',
      gradeName: 'archival-warm-neutral',
    },
    eraArtifacts: ['档案照片去饱和泛黄', '半调印刷网点', '胶带痕与撕纸毛边', '纸张层叠的扫描感阴影'],
    promptKit: {
      styleSuffix:
        'editorial paper collage, kraft cardboard backdrop #EDE6D6, torn construction paper cutouts and desaturated archival photographs, fluorescent yellow #FFE500 highlighter strokes over bold serif headlines, red #E4572E hand-drawn arrows and circled annotations, visible tape strips and hard 2px paper shadows, halftone print texture with warm paper grain, flat-lay desktop composition shot from above, documentary journalism scrapbook aesthetic, one evidence board per frame, aged newsprint feel',
      negativePrompt:
        'no clean vector minimalism, no glossy surfaces, no neon glow, no 3d render, no smooth gradients, no photorealistic lighting, no sterile white background, no lens flare, no watermark, no modern UI elements, no text',
      paletteLine:
        'Palette: kraft paper #EDE6D6, ink black #141414, warm gray #7A736A, fluorescent yellow #FFE500, marker red #E4572E',
      bannedWords: ['glossy', 'neon', '3d render', 'minimalist', 'futuristic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDE6D6',
        '--primary': '#141414',
        '--secondary': '#7A736A',
        '--accent': '#FFE500',
        '--accent-2': '#E4572E',
      },
      grainOverlayOpacity: 0.12,
      halftone: true,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '紧凑而可信，像编辑部深夜拼好的一块证据板',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'kraft paper evidence board, torn cutouts and archival photographs, tactile documentary collage',
    },
    temperature: {
      axis: 'warm',
      register: 'archival-warm',
      kelvinHint: '',
      promptWords: 'warm kraft-paper neutrals with desaturated archival photos',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'kraft cardboard and torn construction paper',
      imperfection: 'torn edges, tape strips, halftone dots, aged newsprint feel',
      promptWords: 'matte paper surfaces with visible warm grain and halftone texture',
    },
    referenceAnchors: [
      { term: 'editorial paper collage', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易拉入报纸标题字与铅字排版，无字幕帧需声明 no readable text' },
      { term: 'Vox explainer', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出黄色字幕卡与新闻主播画面——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'even copy-stand toplight（影印台顶光）',
      direction: 'top-down flat',
      quality: 'flat',
      fillAndShadow: 'papers cast 1-2px hard warm-brown shadows only',
      rim: 'none',
      atmosphere: 'dry archival desk air',
      contrastRatio: 'flat overall, hierarchy via paper layering',
      promptLine: 'flat even top-down desk lighting, hard 2px warm paper shadows, no dramatic light',
    },
    feelLexicon: [
      { feel: '证据感', channel: 'surface', promptPhrase: 'desaturated archival photographs with tape strips and torn paper edges', avoidWords: ['pristine', 'glossy'] },
      { feel: '重点划线', channel: 'color', promptPhrase: 'fluorescent yellow highlighter strokes over serif headlines', avoidWords: ['neon glow'] },
      { feel: '编辑部紧凑', channel: 'composition', promptPhrase: 'one dense evidence board per frame on a kraft desk', avoidWords: ['minimalist', 'empty'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean vector minimalism', insteadSay: 'tactile torn-paper collage with visible kraft texture', severity: 'hard' },
      { avoid: 'smooth gradients', insteadSay: 'flat paper layers and halftone dot transitions', severity: 'hard' },
      { avoid: 'neon glow and 3d render', insteadSay: 'matte flat-lay paper craft under even desk light', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：kraft 底 #EDE6D6 同一种纸纹、照片一律去饱和做旧、荧光黄只划线红只圈注、纸片 1-2px 硬投影。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject, keep the same kraft paper and annotation style。',
    design: `# DESIGN：编辑部纸感拼贴（ch-editorial-paper-collage）v1.0

## 一、元信息与定位

- id：ch-editorial-paper-collage ／ 类别：频道基因 ／ 家族：纸感拼贴新闻图解 ／ 年代：2014 至今（工艺可溯 20 世纪剪贴簿）／ 地域：欧美解释性新闻
- 一句话 DNA：把新闻编辑部的桌面搬上屏幕——档案照片、剪纸、荧光笔，观点显得「有证据、被研究过」。
- 定位叙事：牛皮纸底上铺开档案照片与手撕纸片，荧光黄划过衬线标题，红笔箭头把线索连起来。每一帧都像一块调查展板。它相信：证据的质感本身就是说服力。
- 适用：社会、经济、历史、地缘政治等新闻纵深题；不适用：抽象数学推导、需要纯净未来感的科技题。

## 二、参考源流

- 源流：Vox 频道（https://www.youtube.com/@Vox ；格式解析 https://videoai.me/blog/what-is-vox-style-video-explained-2026 ）
- 对照基准：其解释性专题中「桌面证据板」段落的构图与标注方式。
- 英文 prompt 合法锚点：editorial paper collage、archival photograph、halftone print——用媒介工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #EDE6D6 | aged kraft paper | 牛皮纸/卡纸底 | 约 55% |
| 主色 | #141414 | ink black | 标题、正文、线索线 | 约 25% |
| 次色 | #7A736A | warm gray | 次级纸片、照片边框 | 约 10% |
| 强调一 | #FFE500 | fluorescent yellow | 荧光笔划线（唯一高光语义） | ≤8% |
| 强调二 | #E4572E | marker red | 红笔圈注、箭头、警示 | ≤7% |

- 温度与饱和：中性偏暖；档案照片一律去饱和做旧，标注层高饱和——新旧对比即层次。
- 渐变政策：禁止平滑渐变；一切过渡靠纸层叠加与半调网点。

## 四、光线模型

- 光照模型：平光俯拍「桌面感」，像影印台上方的均匀顶光。
- 阴影规则：纸片带 1-2px 硬投影表达层叠；投影染暖褐不用纯黑。
- 特效光政策：无辉光无光斑；调色风格名：archival-warm-neutral。

## 五、质感与瑕疵参数

- 主纹理：牛皮纸/卡纸纹理与手撕毛边。
- 次纹理：半调印刷网点、胶带条、纸片硬投影。
- 颗粒等级：2（prompt 词：visible warm paper grain, aged newsprint feel）。
- 边缘品质：手撕不规则毛口 + 剪刀直边混用；做旧等级：轻度档案做旧。
- 媒介伪影：照片去饱和泛黄、半调网点、胶带痕、纸边阴影——全片统一一种纸纹与一套底色。

## 六、形状与线条

- 形状基元：矩形纸片、照片卡、胶带条；轮廓由撕边决定，不追求精确几何。
- 线条系统：手绘箭头与圈注（2-4px，故意不完美）；荧光笔为半透明宽笔触。
- 负空间政策：桌面永远没铺满；一屏一块展板，四周留纸底呼吸。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：editorial paper collage with archival photographs and halftone print texture on kraft paper
- 材质隐喻：数据=剪下来的图表纸片；引用=打字机字条；地点=做旧地图片段。
- 表面处理：matte 纸面，禁塑料光泽。

## 八、构图版式

- 默认景别语法：俯拍桌面全景（铺证据）、单展板中景（讲一个点）、细节特写（一张照片/一条划线）。
- 视角：平面俯视 flat-lay；主体展板居中偏上。
- 留白比例：≥25% 纸底可见；一屏视觉分组 ≤5。
- 背景政策：牛皮纸底 + 至多 2 个次级纸片道具；禁止现代 UI 元素混入。

## 九、字体图文

- 标题：思源宋体 Heavy（新闻报头衬线气质）；批注：站酷快乐体等手写体；正文：思源黑体。
- 字号阶梯：64 / 40 / 26 / 18px；标题可做铅字剪贴式字块。
- 图内文字政策：图像生成默认 "no text"；标题与批注由渲染层叠加，划重点用高亮扫光动画。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "editorial paper collage, kraft cardboard backdrop #EDE6D6, torn construction paper cutouts and desaturated archival photographs, fluorescent yellow #FFE500 highlighter strokes over bold serif headlines, red #E4572E hand-drawn arrows and circled annotations, visible tape strips and hard 2px paper shadows, halftone print texture with warm paper grain, flat-lay desktop composition shot from above, documentary journalism scrapbook aesthetic, one evidence board per frame, aged newsprint feel"
- 负面短语（内联）："no clean vector minimalism, no glossy surfaces, no neon glow, no 3d render, no smooth gradients, no photorealistic lighting, no sterile white background, no lens flare, no watermark, no modern UI elements, no text"
- 色板行："Palette: kraft paper #EDE6D6, ink black #141414, warm gray #7A736A, fluorescent yellow #FFE500, marker red #E4572E"
- 冲突禁词：glossy / neon / 3d render / minimalist / futuristic。
- 示例·远景："An investigation desk seen from above, a large regional map surrounded by pinned archival photos and torn notes, red string connecting clues, …[SUFFIX]"
- 示例·中景："A single evidence board about grain export routes, one desaturated port photograph with a torn caption strip, …[SUFFIX]"
- 示例·特写："Extreme close-up of a yellowed newspaper clipping with a fluorescent highlighter stroke across one line, …[SUFFIX]"

## 十一、动效人格

- 能量档位：high；缓动人格：定格拼贴手感——power4.out 快落位即停，逐格 steppy 节奏，无平滑漂移。
- 入场：ent-slide-fade（纸片逐格拍上桌）、ent-mask-reveal（照片揭示）；强调：emp-highlight-sweep（荧光笔擦入，招牌）、emp-underline-draw。
- 退场：ext-slide-accel（纸片被扫走）；转场：trn-hard-cut（快速闪照配快门声）、trn-wipe-mask（大纸片扫过换景）。
- 镜头：cam-push-in 推向单张证据；群组：cho-stagger-list 错峰摆放。
- 动效禁忌：平滑叠化、弹性过冲、发光呼吸——纸世界没有这些。

## 复刻钥匙

- **牛皮纸底证据板**：全片同一种 #EDE6D6 纸纹，一屏一块展板——桌面感消失就不是编辑部。
- **去饱和档案照片**：照片必须做旧泛黄，一张高清鲜艳照片即可毁掉档案感。
- **荧光黄划线+红笔圈注**：黄管高亮红管线索，两支笔职责不换且面积克制。

## 十二、验收清单

- [ ] 1. 底色为牛皮纸 #EDE6D6 一族，且全片同一种纸纹。
- [ ] 2. 档案照片全部去饱和/做旧，无高清鲜艳照片混入。
- [ ] 3. 荧光黄只用于划线高亮，红色只用于圈注与箭头。
- [ ] 4. 纸片有 1-2px 硬投影，层叠关系清晰。
- [ ] 5. 撕边、胶带、半调网点至少出现两样（证据质感）。
- [ ] 6. 无平滑渐变、无辉光、无 3D 立体效果。
- [ ] 7. 一屏只讲一个论点（一块展板）。
- [ ] 8. 手绘箭头/圈注笔触不完美但自信。
- [ ] 9. 眯眼测试：展板主体与标题层级分明。
- [ ] 10. 与前 3 张已验收图并排看不跳戏（同一张桌子感）。
`,
    builtIn: true,
  },
  {
    id: 'ch-midnight-math-board',
    name: '夜航数学板',
    nameEn: 'Midnight Math Board',
    category: '频道基因',
    description: '近黑板面上发光的曲线与向量场：LaTeX 衬线公式是主角，颜色只承载语义（蓝对象、黄结论、绿正值、红负值）。零装饰的智性美。',
    suitableFor: '数学、算法、物理推导、机器学习原理',
    palette: {
      bg: '#1C1C1C',
      primary: '#ECECEC',
      secondary: '#58C4DD',
      accent: ['#FFD400', '#83C167'],
    },
    fonts: { display: 'LaTeX 衬线（Computer Modern 气质）/ 思源宋体', body: '思源宋体 / Noto Serif SC，公式保持原样' },
    mood: ['智性', '沉静', '精确', '学院'],
    forbidden: [
      '绝不用纯黑 #000000 背景（必须 #1C1C1C）',
      '绝不让颜色做装饰（颜色必须承载语义）',
      '绝不用淡入淡出替代公式项滑移对齐',
      '绝不出现纹理、纸纹与手绘抖动',
      '绝不同屏出现多个辉光焦点',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '从容确定：power3/power4.out 描画，公式项位移 power2.inOut，零弹性',
      entranceStyle: '描边生长（ent-draw-on）曲线被画出是招牌 + 模糊聚焦（ent-blur-focus）抽象概念成形',
      transitionStyle: '缓推（cam-push-in）与拉远揭示（cam-pull-back）平滑缩放为主，少量失焦叠化（trn-defocus-dissolve）',
      notes: '公式变化用旧项滑到新位置（trn-match-carry 思想）而非淡入淡出；一次只动一个概念；焦点曲线挂 amb-glow-pulse',
    },
    mediumClaim: 'precise vector mathematical visualization with soft glow on near-black board',
    texture: {
      heroTexture: '纯矢量线框（1.5-3px 细描边），无任何纹理',
      secondary: ['半透明填充面（10-25% 不透明度）', '发光点与柔和辉光拖尾'],
      grainLevel: 0,
      grainPromptWord: 'clean digital line work, no grain',
      edgeQuality: '细而精确的抗锯齿曲线',
      agingLevel: 'none（数学世界没有年代感）',
    },
    lighting: {
      model: '黑底自发光：曲线与点是唯一光源，重点曲线加柔和辉光拖尾',
      shadow: '无投影概念；层次靠透明度与亮度分级',
      gradeName: 'midnight-semantic-glow',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'mathematical visualization on near-black chalk-dark background #1C1C1C, glowing cyan-blue #58C4DD curves and vector fields, thin precise 2px line work with soft luminous trails, LaTeX-style serif equations in pale gray #ECECEC, yellow #FFD400 highlight accents reserved for conclusions, green #83C167 for positive values, coordinate grids and semi-transparent surfaces, colors carry semantic meaning not decoration, elegant minimal scientific animation, dark academia of pure mathematics, generous black negative space',
      negativePrompt:
        'no decorative colors, no photorealism, no paper texture, no hand-drawn wobble, no rainbow gradients, no lens flare, no 3d render, no clutter, no watermark, no drop shadows, no text',
      paletteLine:
        'Palette: near-black #1C1C1C, pale gray #ECECEC, semantic blue #58C4DD, conclusion yellow #FFD400, positive green #83C167',
      bannedWords: ['colorful', 'decorative', 'vibrant', 'hand-drawn', 'photorealistic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1C1C1C',
        '--primary': '#ECECEC',
        '--secondary': '#58C4DD',
        '--accent': '#FFD400',
        '--accent-2': '#83C167',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '沉静而智性，像深夜自习室里一块自己发光的数学板',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'glowing precise curves on near-black board, semantic color coding, generous dark negative space',
    },
    temperature: {
      axis: 'cool',
      register: 'scholarly-cool',
      kelvinHint: '',
      promptWords: 'cool near-black board with cyan-blue focus and one warm yellow conclusion',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'self-lit digital blackboard',
      imperfection: 'none, clean anti-aliased line work',
      promptWords: 'clean digital line work on a matte near-black surface, no grain',
    },
    referenceAnchors: [
      { term: 'mathematical visualization', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '倾向自动生成坐标轴与网格，纯图形镜头需声明 no coordinate grid' },
      { term: '3Blue1Brown / Manim', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出 pi 生物吉祥物与特定蓝棕配色——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'self-luminous curves and points（曲线自发光）',
      direction: 'emitted from the lines themselves',
      quality: 'soft',
      fillAndShadow: 'no shadow concept, hierarchy via opacity and brightness tiers',
      rim: 'soft luminous trail on the focal curve only',
      atmosphere: 'clean dark void',
      contrastRatio: 'high line-to-board contrast, single glow focus',
      promptLine: 'self-glowing thin curves on near-black board, soft luminous trail on the focal line only, no cast shadows',
    },
    feelLexicon: [
      { feel: '智性推演', channel: 'composition', promptPhrase: 'precise coordinate geometry with one active transformation', avoidWords: ['decorative', 'playful'] },
      { feel: '语义用色', channel: 'color', promptPhrase: 'cyan-blue for the current object, yellow reserved for conclusions', avoidWords: ['rainbow', 'colorful'] },
      { feel: '沉静专注', channel: 'composition', promptPhrase: 'generous black negative space around a single glowing construction', avoidWords: ['busy', 'cluttered'] },
    ],
    negativeDiscipline: [
      { avoid: 'decorative colors', insteadSay: 'semantic color coding: blue objects, yellow conclusions, green positives', severity: 'hard' },
      { avoid: 'pure black background', insteadSay: 'near-black chalk-dark board #1C1C1C', severity: 'hard' },
      { avoid: 'paper texture, hand-drawn wobble', insteadSay: 'clean precise anti-aliased vector curves', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：#1C1C1C 近黑板底、2px 级细线、蓝对象黄结论绿正红负、辉光焦点唯一。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject, keep board tone, line weight and semantic colors the same。',
    design: `# DESIGN：夜航数学板（ch-midnight-math-board）v1.0

## 一、元信息与定位

- id：ch-midnight-math-board ／ 类别：频道基因 ／ 家族：数学可视化 ／ 年代：2015 至今 ／ 地域：英语数学科普圈
- 一句话 DNA：近黑背景上发光的曲线与向量场，「数学本身在表演」的零装饰智性美。
- 定位叙事：深夜黑板被点亮，坐标系、曲线、公式是唯一的演员。颜色不做装饰只做语义：蓝标对象、黄标结论、绿标正值、红标负值。它相信：结构清晰本身就是美。
- 适用：数学、算法、物理推导、机器学习原理；不适用：情绪叙事、人文故事、需要材质温度的题。

## 二、参考源流

- 源流：3Blue1Brown（https://www.3blue1brown.com ；开源引擎 https://github.com/3b1b/manim ）
- 对照基准：其线性代数/微积分系列的坐标场景与公式变形段落。
- 英文 prompt 合法锚点：mathematical visualization、vector field diagram、LaTeX-style serif equations——用学科与工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #1C1C1C | near-black charcoal | 板面底（禁纯黑） | 约 65% |
| 主色 | #ECECEC | chalk pale gray | 公式、主文字、坐标轴 | 约 20% |
| 次色 | #58C4DD | semantic blue | 当前讨论对象、主曲线 | 约 8% |
| 强调一 | #FFD400 | conclusion yellow | 结论、关键数字 | ≤5% |
| 强调二 | #83C167 | positive green | 正值/成立（负值配 #FC6255 红） | ≤2% |

- 语义用色纪律：蓝=对象、黄=结论、绿=正、红=负；一屏语义焦点唯一。
- 渐变政策：禁装饰渐变；只允许辉光式亮度渐变，标记「这条线亮了」。

## 四、光线模型

- 光照模型：黑底自发光——曲线与点是唯一光源，重点曲线加柔和辉光拖尾。
- 阴影规则：无投影概念；层次靠透明度（半透明填充面）与亮度分级。
- 特效光政策：辉光只给当前语义焦点；调色风格名：midnight-semantic-glow。

## 五、质感与瑕疵参数

- 主纹理：纯矢量线框，1.5-3px 细描边，无任何纹理。
- 次纹理：半透明填充面（10-25% 不透明度）、发光点。
- 颗粒等级：0（prompt 词：clean digital line work, no grain）。
- 边缘品质：细而精确的抗锯齿曲线；做旧等级：无。
- 媒介伪影：无——数学世界没有年代感。

## 六、形状与线条

- 形状基元：坐标系、网格、贝塞尔曲线、箭头向量——一切服从数学结构，无装饰图形。
- 描边系统：主曲线 2.5-3px、辅助虚线 1.5px、网格 0.8px 低透明度，三级分明。
- 负空间政策：大片黑是思考空间；一屏一个推导步骤。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：precise vector mathematical visualization with soft glow on near-black board
- 材质隐喻：函数=发光曲线；变换=网格形变；概率=粒子点云。
- 表面处理：数字自发光面，禁纸纹与手绘感。

## 八、构图版式

- 默认景别语法：全景（坐标世界）、中景（单个图形对象）、特写（公式项对齐变形）。
- 视角：正视平面；镜头平滑缩放模拟「思维推近」。
- 留白比例：≥50% 黑底可见；同屏活动对象 ≤2。
- 背景政策：纯 #1C1C1C 或极淡网格，禁任何装饰元素。

## 九、字体图文

- 标题与公式：LaTeX 衬线（Computer Modern 气质）；中文旁注：思源宋体。
- 字号阶梯：56 / 36 / 26 / 20px；公式主体不小于 26px。
- 图内文字政策：公式是主角，由渲染层 LaTeX 排版叠加；图像生成默认 "no text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "mathematical visualization on near-black chalk-dark background #1C1C1C, glowing cyan-blue #58C4DD curves and vector fields, thin precise 2px line work with soft luminous trails, LaTeX-style serif equations in pale gray #ECECEC, yellow #FFD400 highlight accents reserved for conclusions, green #83C167 for positive values, coordinate grids and semi-transparent surfaces, colors carry semantic meaning not decoration, elegant minimal scientific animation, dark academia of pure mathematics, generous black negative space"
- 负面短语（内联）："no decorative colors, no photorealism, no paper texture, no hand-drawn wobble, no rainbow gradients, no lens flare, no 3d render, no clutter, no watermark, no drop shadows, no text"
- 色板行："Palette: near-black #1C1C1C, pale gray #ECECEC, semantic blue #58C4DD, conclusion yellow #FFD400, positive green #83C167"
- 冲突禁词：colorful / decorative / vibrant / hand-drawn / photorealistic。
- 示例·远景："A vast coordinate plane with a glowing blue vector field flowing like wind, one yellow trajectory highlighted, …[SUFFIX]"
- 示例·中景："A unit circle with a rotating radius vector and its projected sine wave extending to the right, …[SUFFIX]"
- 示例·特写："Close-up of a matrix equation, one column vector glowing blue as it transforms, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：从容确定——power3/power4.out 描画，公式项位移 power2.inOut，零弹性。
- 入场：ent-draw-on（曲线被画出，招牌）、ent-blur-focus（抽象概念成形）；强调：emp-pulse（低幅）、amb-glow-pulse（焦点曲线常驻）。
- 退场：ext-shrink-fade；转场：cam-push-in / cam-pull-back 平滑缩放，少量 trn-defocus-dissolve。
- 公式纪律：旧项滑到新位置（trn-match-carry 思想）而非淡入淡出；一次只动一个概念。
- 动效禁忌：弹跳过冲、装饰性粒子、快速硬切、多对象同动。

## 复刻钥匙

- **近黑板自发光线**：#1C1C1C 板底上曲线是唯一光源，纯黑背景或外挂灯光即出戏。
- **颜色即语义**：蓝标对象、黄标结论、绿正红负——说不出某颜色标什么就是违规。
- **唯一焦点辉光**：一屏只有一个语义焦点带辉光，多焦点同亮即失去推演感。

## 十二、验收清单

- [ ] 1. 背景为 #1C1C1C 近黑，绝非纯黑 #000000。
- [ ] 2. 每种颜色都有语义（能说出蓝/黄/绿各标什么）。
- [ ] 3. 一屏语义焦点唯一，辉光只在焦点上。
- [ ] 4. 线宽分级清晰（主/辅/网格三级）。
- [ ] 5. 公式为衬线数学字形，无手写涂鸦感。
- [ ] 6. 无纹理、无噪点、无装饰图形。
- [ ] 7. 半透明填充面不超过两处。
- [ ] 8. 黑色负空间 ≥50%，画面呼吸从容。
- [ ] 9. 眯眼测试：发光主曲线仍是视觉重心。
- [ ] 10. 与前 3 张已验收图并排看，像同一块黑板。
`,
    builtIn: true,
  },
  {
    id: 'ch-terminal-meme-rush',
    name: '极客终端梗流',
    nameEn: 'Terminal Meme Rush',
    category: '频道基因',
    description: '代码编辑器暗色主题 + 每秒一个梗的高密度信息瀑布：语法高亮代码卡片、火焰橙强调、低清梗图反差。把技术讲成脱口秀。',
    suitableFor: '编程、AI 工具、科技新闻、开发者文化、快节奏测评',
    palette: {
      bg: '#1A1B26',
      primary: '#E5E7EB',
      secondary: '#6B7280',
      accent: ['#FFA000', '#22D3EE'],
    },
    fonts: { display: '等宽代码字体（JetBrains Mono 气质）/ 更纱黑体 Mono SC', body: '思源黑体 / 更纱黑体 Mono SC' },
    mood: ['极速', '幽默', '极客', '信息密'],
    forbidden: [
      '绝不出现无语法高亮的纯白代码（代码必须彩色高亮）',
      '绝不放慢节奏拖长动画（快是本体，动画超过 300ms 即违规）',
      '绝不精修梗图（低清反差是喜剧装置）',
      '绝不用衬线字体做界面文字',
      '绝不满屏辉光（屏幕自发光只给关键词）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '卡点狂人：expo.out 甩入急停，硬切为主食，一切动作压在语速节拍上',
      entranceStyle: '方向滑入（ent-slide-fade）快速甩入 + 逐词级联（ent-text-cascade）打字机式代码行高亮',
      transitionStyle: '硬切（trn-hard-cut）为绝对主食 + 撞击变焦（cam-crash-zoom）配音效砸重点',
      notes: '信息密度 1:1 卡语速；关键词强调（txt-keyword-pop）高频使用；梗图入场用 ent-pop-scale 快弹；每 100 秒讲完一个主题的节奏感',
    },
    mediumClaim: 'dark IDE interface aesthetic with syntax-highlighted monospace typography',
    texture: {
      heroTexture: '干净 UI 面：圆角代码卡片 + 细描边图标',
      secondary: ['低清梗图/表情包穿插（故意的画质反差）', '简笔火柴人涂鸦'],
      grainLevel: 0,
      grainPromptWord: 'crisp flat UI surface, no grain',
      edgeQuality: '锐利 UI 圆角卡片边缘，1px 细描边',
      agingLevel: 'none（界面永远是最新版本）',
    },
    lighting: {
      model: '屏幕自发光感：暗底上元素微亮，关键词加轻辉光',
      shadow: '卡片可带极浅深色投影表达浮起，无戏剧光影',
      gradeName: 'ide-dark-theme-glow',
    },
    eraArtifacts: ['低清梗图与表情包的画质反差（故意保留压缩伪影）'],
    promptKit: {
      styleSuffix:
        'dark code editor aesthetic, charcoal indigo background #1A1B26, syntax-highlighted monospace code blocks in rounded cards with thin 1px borders, flame orange #FFA000 accent keywords with subtle screen glow, cyan #22D3EE syntax highlights, flat thin-line developer icons, occasional low-res meme cutaway for comedic contrast, stick-figure doodles, fast-paced tech explainer layout, high information density, developer culture humor, crisp flat UI surfaces',
      negativePrompt:
        'no serif fonts, no plain white code text, no photorealism, no paper texture, no gradients across hues, no lens flare, no 3d render, no slow cinematic mood, no watermark, no clutter without hierarchy, no readable text',
      paletteLine:
        'Palette: charcoal indigo #1A1B26, soft white #E5E7EB, comment gray #6B7280, flame orange #FFA000, syntax cyan #22D3EE',
      bannedWords: ['cinematic', 'photorealistic', 'elegant serif', 'vintage', 'painterly'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1A1B26',
        '--primary': '#E5E7EB',
        '--secondary': '#6B7280',
        '--accent': '#FFA000',
        '--accent-2': '#22D3EE',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '快而聪明，像一块以两倍速滚动的高亮代码屏',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'dark IDE cards with syntax highlights, high information density, meme cutaway energy',
    },
    temperature: {
      axis: 'cool',
      register: 'screen-glow-cool',
      kelvinHint: '',
      promptWords: 'cool charcoal-indigo editor base with flame-orange keyword heat',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'crisp flat UI panel',
      imperfection: 'low-res meme stickers keep raw compression artifacts',
      promptWords: 'crisp flat UI surfaces, no grain, deliberate low-res meme contrast',
    },
    referenceAnchors: [
      { term: 'dark IDE interface aesthetic', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出真实编辑器 UI（行号、标签页、侧栏），纯卡片构图需声明 no editor chrome' },
      { term: 'Fireship', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出火焰 logo 与 100 秒倒计时版式——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'screen self-emission（屏幕自发光）',
      direction: 'uniform from the interface plane',
      quality: 'flat',
      fillAndShadow: 'cards float with faint dark shadows, no dramatic light',
      rim: 'subtle glow on the active keyword only',
      atmosphere: 'dry digital space',
      contrastRatio: 'dark base with bright syntax accents',
      promptLine: 'flat screen-glow lighting, subtle glow on one keyword only, faint card shadows, no dramatic light',
    },
    feelLexicon: [
      { feel: '极速信息流', channel: 'composition', promptPhrase: 'high-density grid of rounded code cards on an 8px grid', avoidWords: ['spacious', 'slow cinematic'] },
      { feel: '极客幽默', channel: 'combo', promptPhrase: 'occasional low-res meme cutaway for comedic contrast', avoidWords: ['polished illustration'] },
      { feel: '语法高亮', channel: 'color', promptPhrase: 'multicolor syntax-highlighted monospace code with orange and cyan leads', avoidWords: ['plain white text'] },
    ],
    negativeDiscipline: [
      { avoid: 'serif fonts and elegant mood', insteadSay: 'monospace developer typography on crisp UI cards', severity: 'hard' },
      { avoid: 'slow cinematic lighting', insteadSay: 'flat dark IDE screen glow', severity: 'hard' },
      { avoid: 'polished meme images', insteadSay: 'raw low-res meme stickers with compression artifacts', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：#1A1B26 编辑器暗底、圆角卡片 1px 细描边、橙青双强调、代码必带语法高亮。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the card content, keep the IDE theme, corner radius and accent colors the same。',
    design: `# DESIGN：极客终端梗流（ch-terminal-meme-rush）v1.0

## 一、元信息与定位

- id：ch-terminal-meme-rush ／ 类别：频道基因 ／ 家族：开发者文化快讲 ／ 年代：2019 至今 ／ 地域：英语科技圈
- 一句话 DNA：代码编辑器暗色主题 + 每秒一个梗的信息瀑布，把技术讲成脱口秀。
- 定位叙事：观众像在看一块高速滚动的 IDE 屏幕：语法高亮的代码卡片、火焰橙的关键词、突然插入的低清梗图。严肃图表与沙雕表情交替出现，制造「快到不敢眨眼」的喜剧张力。它相信：速度与幽默是技术内容的最强钩子。
- 适用：编程、AI、科技新闻、工具测评；不适用：需要沉浸情绪的叙事题、严肃学术推导。

## 二、参考源流

- 源流：Fireship 频道（https://www.youtube.com/@Fireship ；分析 https://read.engineerscodex.com/p/how-fireship-became-youtubes-favorite ）
- 对照基准：其 100 秒系列的代码卡片排版与梗图切换节奏。
- 英文 prompt 合法锚点：dark IDE aesthetic、syntax-highlighted monospace、developer meme culture——用界面工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #1A1B26 | charcoal indigo | 编辑器暗底 | 约 60% |
| 主色 | #E5E7EB | soft white | 主文字、代码主体 | 约 20% |
| 次色 | #6B7280 | comment gray | 注释、次级信息 | 约 10% |
| 强调一 | #FFA000 | flame orange | 关键词、火焰图标、重点卡片 | ≤7% |
| 强调二 | #22D3EE | syntax cyan | 语法高亮、链接、次级强调 | ≤8% |

- 语法高亮策略：代码永远多色高亮（青/橙/绿紫可点缀），但界面级强调只有橙与青两位主角。
- 渐变政策：禁跨色相渐变；卡片底色可有极微的同色相明度差。

## 四、光线模型

- 光照模型：屏幕自发光感——暗底上元素微亮，关键词加轻辉光。
- 阴影规则：卡片浮起用极浅深色投影；无戏剧光影。
- 特效光政策：辉光只给当前关键词一处；调色风格名：ide-dark-theme-glow。

## 五、质感与瑕疵参数

- 主纹理：干净 UI 面——圆角代码卡片 + 细描边图标，零颗粒。
- 次纹理：低清梗图/表情包穿插，保留压缩伪影（这是喜剧装置不是缺陷）。
- 颗粒等级：0（prompt 词：crisp flat UI surface, no grain）。
- 边缘品质：锐利 UI 圆角，1px 细描边；做旧等级：无。
- 媒介伪影：仅梗图携带低清画质反差；界面本体永远崭新。

## 六、形状与线条

- 形状基元：等宽字符网格、圆角矩形卡片、扁平线性图标、简笔火柴人。
- 描边系统：卡片 1px 细描边（rgba 白 10-15%）；图标 1.5-2px 线性描边。
- 负空间政策：信息密但有网格纪律——卡片对齐 8px 网格，密而不乱。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：dark IDE interface aesthetic with syntax-highlighted monospace typography
- 材质隐喻：概念=代码块；对比=分栏 diff；错误=红色波浪线；胜利=火焰橙徽章。
- 表面处理：matte 屏幕面，禁玻璃拟物与塑料光泽。

## 八、构图版式

- 默认景别语法：全屏代码卡（讲原理）、卡片阵列（对比选型）、梗图全屏切入（打拍子）。
- 视角：正视屏幕平面；主卡片居中偏上。
- 留白比例：≥20%（信息密度是风格本体，但保持网格呼吸）。
- 背景政策：纯暗底或极淡网格；禁写实桌面照片。

## 九、字体图文

- 标题与代码：等宽字体（JetBrains Mono 气质，中文回退更纱黑体 Mono SC）；正文：思源黑体。
- 字号阶梯：60 / 36 / 24 / 16px；代码字号不小于 18px。
- 图内文字政策：代码文本由渲染层排版（保证语法高亮正确）；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "dark code editor aesthetic, charcoal indigo background #1A1B26, syntax-highlighted monospace code blocks in rounded cards with thin 1px borders, flame orange #FFA000 accent keywords with subtle screen glow, cyan #22D3EE syntax highlights, flat thin-line developer icons, occasional low-res meme cutaway for comedic contrast, stick-figure doodles, fast-paced tech explainer layout, high information density, developer culture humor, crisp flat UI surfaces"
- 负面短语（内联）："no serif fonts, no plain white code text, no photorealism, no paper texture, no gradients across hues, no lens flare, no 3d render, no slow cinematic mood, no watermark, no clutter without hierarchy, no readable text"
- 色板行："Palette: charcoal indigo #1A1B26, soft white #E5E7EB, comment gray #6B7280, flame orange #FFA000, syntax cyan #22D3EE"
- 冲突禁词：cinematic / photorealistic / elegant serif / vintage / painterly。
- 示例·远景："A wall of glowing code cards arranged on a dark grid, one card highlighted in flame orange, tiny stick figure celebrating on top, …[SUFFIX]"
- 示例·中景："A rounded code editor card showing a highlighted function, a cyan arrow pointing at one keyword, …[SUFFIX]"
- 示例·特写："Extreme close-up of a single line of syntax-highlighted code with a glowing orange keyword, …[SUFFIX]"

## 十一、动效人格

- 能量档位：high；缓动人格：卡点狂人——expo.out 甩入急停，一切动作压在语速节拍上，单动作 ≤300ms。
- 入场：ent-slide-fade（快甩入）、ent-text-cascade（打字机式代码行）、ent-pop-scale（梗图快弹）。
- 强调：txt-keyword-pop（高频主武器）、emp-count-up（性能数字）；退场：ext-slide-accel。
- 转场：trn-hard-cut（绝对主食）、cam-crash-zoom（配音效砸重点，全片 ≤2 次）。
- 动效禁忌：慢速叠化、优雅漂移、超过 300ms 的入场——慢即出戏。

## 复刻钥匙

- **暗色 IDE 卡片**：#1A1B26 编辑器底 + 圆角代码卡 1px 细描边，语法高亮永远多色。
- **橙青双主角**：界面级强调只有火焰橙与语法青两色，第三主角色即失去终端感。
- **低清梗图反差**：梗图保持原始压缩画质穿插打拍，精修梗图反而不像。

## 十二、验收清单

- [ ] 1. 背景为 #1A1B26 编辑器暗底，非纯黑。
- [ ] 2. 代码全部带语法高亮，无纯白代码。
- [ ] 3. 界面强调色只有橙 #FFA000 与青 #22D3EE 两位主角。
- [ ] 4. 卡片圆角与 1px 细描边全局统一。
- [ ] 5. 梗图保持低清原味，未被精修。
- [ ] 6. 信息密度高但对齐 8px 网格，密而不乱。
- [ ] 7. 辉光只在关键词一处。
- [ ] 8. 无衬线字体、无纸纹、无 3D 渲染混入。
- [ ] 9. 眯眼测试：主卡片与关键词层级依然分明。
- [ ] 10. 与前 3 张已验收图并排看像同一个 IDE 主题。
`,
    builtIn: true,
  },
  {
    id: 'ch-cinematic-map-journalism',
    name: '卫星地图叙事',
    nameEn: 'Cinematic Map Journalism',
    category: '频道基因',
    description: '卫星影像俯冲镜头 + 手绘红线标注：胶片颗粒、12fps 抽帧、打字机字幕。把地缘故事拍成"飞越现场"的侦探纪录片。',
    suitableFor: '地缘政治、历史事件、边境冲突、供应链调查、深度纪实',
    palette: {
      bg: '#0F1418',
      primary: '#F2E9DC',
      secondary: '#5C6B73',
      accent: ['#E63946', '#FFD23F'],
    },
    fonts: { display: '打字机体/手写体混排（仓耳今楷气质）', body: '思源黑体 + 等宽数字' },
    mood: ['侦探感', '纪实', '临场', '粗粝'],
    forbidden: [
      '绝不做平面地图平移（相机必须 3D 俯冲+缓出）',
      '绝不让标注瞬间出现（标注必须"手画上去"的过程）',
      '绝不用干净无颗粒的画面（噪点与抽帧是本体）',
      '绝不用精确几何直线画国界（笔触故意不完美）',
      '绝不出现明亮欢快的配色（暗调纪实基调）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '俯冲急停：power4.inOut 长距离相机运动，末端 expo 减速急停，标注层走手绘节奏',
      entranceStyle: '描边生长（ent-draw-on）国界线与航迹被画出 + 逐词级联（ent-text-cascade）打字机字幕逐字敲出',
      transitionStyle: '缩放穿越（trn-zoom-through）俯冲进入下一地点 + 硬切（trn-hard-cut）快节奏证据连拍',
      notes: '相机语言是灵魂：cam-push-in 俯冲逼近 + cam-pull-back 拉远揭示地缘全貌；全片 12fps 抽帧感 + 轻微镜头晃动；红线标注用 emp-underline-draw 族手绘感',
    },
    mediumClaim: 'cinematic satellite imagery with hand-drawn map annotations and documentary film grain',
    texture: {
      heroTexture: '真实卫星影像质感 + 胶片噪点颗粒',
      secondary: ['12fps 抽帧（posterize time）的纪录片手感', '手绘标注层的马克笔纹理', '轻微暗角聚焦'],
      grainLevel: 2,
      grainPromptWord: 'visible documentary film grain',
      edgeQuality: '影像层写实边缘 + 标注层手绘抖动笔触',
      agingLevel: 'archival documentary（档案纪实感）',
    },
    lighting: {
      model: '卫星影像自然光；标注层平光浮在影像之上',
      shadow: '依赖影像自身地形阴影；偶用暗角把视线压向焦点',
      gradeName: 'investigative-desaturated-grade',
    },
    eraArtifacts: ['胶片颗粒与轻微色偏', '12fps 抽帧顿挫', '手持镜头微晃', '暗角聚焦'],
    promptKit: {
      styleSuffix:
        'cinematic satellite map flyover, dark desaturated terrain imagery #0F1418, hand-drawn red #E63946 border lines and dashed travel routes with marker texture, yellow #FFD23F highlight annotations and map pins, typewriter-style labels in cream #F2E9DC, visible documentary film grain, investigative journalism mood, 3D camera swooping low over geography then pulling up to reveal scale, subtle vignette focus, 12fps stepped animation feel, muted blue-gray secondary tones, archival documentary color grading',
      negativePrompt:
        'no bright cheerful colors, no clean vector flatness, no perfect straight border lines, no cartoon style, no neon glow, no smooth 60fps motion feel, no photorealistic 3d render of buildings, no text overload, no watermark, no lens flare',
      paletteLine:
        'Palette: satellite dark #0F1418, cream label #F2E9DC, blue-gray #5C6B73, marker red #E63946, highlight yellow #FFD23F',
      bannedWords: ['cheerful', 'clean vector', 'neon', 'cartoon', 'pristine'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0F1418',
        '--primary': '#F2E9DC',
        '--secondary': '#5C6B73',
        '--accent': '#E63946',
        '--accent-2': '#FFD23F',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.25,
    },
    firstImpression: {
      oneLiner: '临场而紧张，像俯冲进战地档案的一架侦察机',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'satellite flyover with hand-drawn annotations, documentary film grain, investigative mood',
    },
    temperature: {
      axis: 'cool',
      register: 'investigative-desaturated',
      kelvinHint: '',
      promptWords: 'cold desaturated terrain base with warm marker-red annotations',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'grainy archival film over real terrain',
      imperfection: 'film grain, 12fps stepped motion, slight handheld shake, vignette',
      promptWords: 'visible documentary film grain, subtle vignette, matte archival finish',
    },
    referenceAnchors: [
      { term: 'satellite map flyover', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易自动添加地名标签与比例尺，无字幕帧需声明 no readable text' },
      { term: 'Johnny Harris', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '在世创作者名锚带出主播出镜画面与特定字幕版式——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'natural sunlight baked into satellite imagery（影像自带自然光）',
      direction: 'oblique terrain sun, annotations flat-lit above',
      quality: 'mixed',
      fillAndShadow: 'terrain self-shadow only, vignette pulls focus',
      rim: 'none',
      atmosphere: 'thin atmospheric haze at horizon',
      contrastRatio: 'low-key desaturated with high-saturation marker layer',
      promptLine: 'natural satellite terrain light, flat-lit hand-drawn annotation layer, subtle vignette, documentary grade',
    },
    feelLexicon: [
      { feel: '侦探现场感', channel: 'combo', promptPhrase: 'investigative documentary mood with film grain and vignette focus', avoidWords: ['cheerful', 'clean'] },
      { feel: '手绘标注', channel: 'surface', promptPhrase: 'hand-drawn red border lines with marker texture and imperfect strokes', avoidWords: ['perfect straight lines'] },
      { feel: '俯冲临场', channel: 'composition', promptPhrase: '3D camera swooping low over geography then pulling up to reveal scale', avoidWords: ['flat top-down map'] },
    ],
    negativeDiscipline: [
      { avoid: 'bright cheerful colors', insteadSay: 'dark desaturated archival terrain palette', severity: 'hard' },
      { avoid: 'perfect straight border lines', insteadSay: 'hand-drawn marker lines with visible start and stop', severity: 'hard' },
      { avoid: 'clean smooth 60fps look', insteadSay: '12fps stepped animation feel with film grain', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：去饱和暗调影像底 #0F1418、红线黄注的记号笔层、胶片颗粒与暗角。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the location, keep the grade, grain and annotation style the same。',
    design: `# DESIGN：卫星地图叙事（ch-cinematic-map-journalism）v1.0

## 一、元信息与定位

- id：ch-cinematic-map-journalism ／ 类别：频道基因 ／ 家族：地图新闻纪实 ／ 年代：2019 至今 ／ 地域：英语解释性新闻
- 一句话 DNA：卫星影像俯冲镜头 + 手绘标注，把地缘故事拍成「飞越现场」的侦探纪录片。
- 定位叙事：镜头从万米高空俯冲向一条边境线，急停，一支红笔在影像上画出国界，打字机字幕逐字敲出地名。颗粒、抽帧、微晃让一切像战地档案。它相信：把观众带到「现场上空」是最强的叙事装置。
- 适用：地缘政治、历史事件、边境、供应链调查；不适用：抽象概念科普、轻松生活题。

## 二、参考源流

- 源流：Johnny Harris 频道（https://www.youtube.com/@johnnyharris ；工作流解析 https://aescripts.com/learn/how-johnny-harris-makes-maps/ ）
- 对照基准：其边境调查系列的俯冲镜头与手绘标注段落。
- 英文 prompt 合法锚点：satellite map flyover、investigative documentary grade、hand-drawn map annotation——用工艺与镜头词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #0F1418 | satellite dark | 卫星影像暗底 | 约 55% |
| 主色 | #F2E9DC | cream label | 字幕、标签、图钉 | 约 15% |
| 次色 | #5C6B73 | blue-gray | 次级信息、海洋、阴影区 | 约 20% |
| 强调一 | #E63946 | marker red | 国界线、航迹、焦点圈注 | ≤7% |
| 强调二 | #FFD23F | highlight yellow | 高亮区域、次级标注 | ≤3% |

- 温度与饱和：中性偏冷的去饱和影像底 + 高饱和记号笔标注层，两层对比即层次。
- 渐变政策：禁装饰渐变；只允许影像自身的自然过渡与暗角。

## 四、光线模型

- 光照模型：卫星影像自然光；标注层平光浮在影像之上。
- 阴影规则：依赖影像自身地形阴影；偶用暗角（vignette 约 0.25）把视线压向焦点。
- 特效光政策：无辉光；调色风格名：investigative-desaturated-grade。

## 五、质感与瑕疵参数

- 主纹理：真实卫星影像质感 + 胶片噪点颗粒。
- 次纹理：12fps 抽帧顿挫、手绘标注的马克笔纹理、手持微晃。
- 颗粒等级：2（prompt 词：visible documentary film grain）。
- 边缘品质：影像写实边缘 + 标注层手绘抖动；做旧等级：档案纪实感。
- 媒介伪影：胶片色偏、抽帧、微晃、暗角——四件套构成「现场感」。

## 六、形状与线条

- 形状基元：地理形态（海岸线、山脉、城市网格）+ 标注符号（图钉、圈注、箭头、虚线航迹）。
- 线条系统：国界线 3-4px 马克笔质感、虚线航迹 2px、圈注一笔画成，笔触故意不完美。
- 负空间政策：影像即背景；标注稀疏克制，一屏一个地理论点。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：cinematic satellite imagery with hand-drawn map annotations and documentary film grain
- 材质隐喻：路线=虚线生长；势力范围=半透明色块晕染；事件点=图钉落下。
- 表面处理：影像哑光颗粒面，禁光泽与 UI 感。

## 八、构图版式

- 默认景别语法：万米俯瞰（建立地理语境）、低空斜瞰（逼近现场）、标注特写（一条线/一个钉）。
- 视角：3D 相机俯冲—急停—标注浮现是招牌句式。
- 留白比例：影像满幅但视觉焦点唯一；字幕安全区底部 12% 留空。
- 背景政策：真实地形影像；禁卡通化地图与明亮配色。

## 九、字体图文

- 标题：打字机体/手写体混排（中文近似仓耳今楷）；正文：思源黑体；数字用等宽字体。
- 字号阶梯：56 / 34 / 24 / 16px；地名标签全大写、字距略松。
- 图内文字政策：文字由渲染层逐字敲出（打字机节奏）；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic satellite map flyover, dark desaturated terrain imagery #0F1418, hand-drawn red #E63946 border lines and dashed travel routes with marker texture, yellow #FFD23F highlight annotations and map pins, typewriter-style labels in cream #F2E9DC, visible documentary film grain, investigative journalism mood, 3D camera swooping low over geography then pulling up to reveal scale, subtle vignette focus, 12fps stepped animation feel, muted blue-gray secondary tones, archival documentary color grading"
- 负面短语（内联）："no bright cheerful colors, no clean vector flatness, no perfect straight border lines, no cartoon style, no neon glow, no smooth 60fps motion feel, no photorealistic 3d render of buildings, no text overload, no watermark, no lens flare"
- 色板行："Palette: satellite dark #0F1418, cream label #F2E9DC, blue-gray #5C6B73, marker red #E63946, highlight yellow #FFD23F"
- 冲突禁词：cheerful / clean vector / neon / cartoon / pristine。
- 示例·远景："A high-altitude satellite view of a mountain border region at dusk, one hand-drawn red line snaking along the ridge, …[SUFFIX]"
- 示例·中景："A low sweeping aerial view over a port city, dashed yellow shipping routes converging on the harbor, a red circle around one terminal, …[SUFFIX]"
- 示例·特写："Close-up of a map pin dropping onto a river crossing, marker ink bleeding slightly into the terrain image, …[SUFFIX]"

## 十一、动效人格

- 能量档位：medium；缓动人格：俯冲急停——power4.inOut 长距相机，末端减速急停，标注层走手绘节奏。
- 入场：ent-draw-on（国界线/航迹被画出，招牌）、ent-text-cascade（打字机字幕）；强调：emp-underline-draw、emp-shake（重磅事件，全片 ≤2 次）。
- 退场：ext-mask-close；转场：trn-zoom-through（俯冲进入下一地点）、trn-hard-cut（证据连拍）。
- 镜头：cam-push-in 俯冲逼近、cam-pull-back 拉远揭示全貌、cam-pan 沿边境巡览——相机语言是本风格灵魂。
- 动效禁忌：平面平移地图、标注瞬现、丝滑 60fps 顺滑感（必须保留抽帧顿挫）。

## 复刻钥匙

- **俯冲急停镜头**：3D 相机俯冲逼近再拉远揭示，平面平移地图立即失去「飞越现场」感。
- **手绘标注层**：红线黄注必须「画上去」且笔触不完美，几何直线国界即出戏。
- **档案纪实四件套**：胶片颗粒、12fps 抽帧、微晃、暗角缺一不可，干净画面即失真。

## 十二、验收清单

- [ ] 1. 影像底为去饱和暗调（近 #0F1418），无明亮欢快色。
- [ ] 2. 红线/圈注笔触带手绘不完美感，非几何直线。
- [ ] 3. 画面有可见胶片颗粒与轻微暗角。
- [ ] 4. 标注是「画上去」的过程感（有起笔收笔）。
- [ ] 5. 相机构图有俯冲透视，非平面正射地图。
- [ ] 6. 红黄标注合计面积 ≤10%，克制稀疏。
- [ ] 7. 字幕为打字机气质，数字等宽。
- [ ] 8. 无卡通图形、无霓虹、无 UI 卡片混入。
- [ ] 9. 眯眼测试：焦点地理区域依然突出。
- [ ] 10. 与前 3 张已验收图并排看像同一部纪录片。
`,
    builtIn: true,
  },
  {
    id: 'ch-border-data-epic',
    name: '疆域数据史诗',
    nameEn: 'Border Data Epic',
    category: '频道基因',
    description: '"地图即内容"：深蓝海洋上沙色陆地，区域依次点亮、红色高亮唯一焦点、超粗大数字占屏三分之一。把统计数字放大成地理奇观。',
    suitableFor: '地理、人口统计、军事格局、资源分布、国家对比',
    palette: {
      bg: '#12263A',
      primary: '#FFFFFF',
      secondary: '#C8B896',
      accent: ['#D7263D', '#F4B942'],
    },
    fonts: { display: '超粗无衬线大数字（优设标题黑气质）', body: '思源黑体 / Noto Sans SC' },
    mood: ['宏观', '震撼', '权威', '数据感'],
    forbidden: [
      '绝不让论点脱离地图（每个论点都要落在地图上）',
      '绝不用小号数字（核心数字必须占屏约 1/3 并带缩放动画）',
      '绝不同屏多个红色高亮区（红色焦点唯一）',
      '绝不中途更换地图配色与投影方式',
      '绝不用卡通装饰稀释权威感',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '平稳推进：power3.out 区域点亮，power4.inOut 镜头缩放，庄重不弹跳',
      entranceStyle: '遮罩揭示（ent-mask-reveal）区域依次点亮 + 描边生长（ent-draw-on）边界线描绘',
      transitionStyle: '缩放穿越（trn-zoom-through)"X 个法国大"连续缩放对比 + 整体推移（trn-push）换区域',
      notes: '大数字用数字跳动（emp-count-up）滚到目标值落定即重音；区域群点亮走列表错峰（cho-stagger-list）；对比圈用 emp-pulse 单次搏动',
    },
    mediumClaim: 'clean vector cartographic infographic with subtle terrain shading',
    texture: {
      heroTexture: '干净矢量地图面 + 轻微地形起伏阴影',
      secondary: ['高亮区域微辉光', '放射对比圈与粗箭头'],
      grainLevel: 0,
      grainPromptWord: 'clean cartographic surface, no grain',
      edgeQuality: '1-2px 白色行政边界描边，精确清晰',
      agingLevel: 'none（当代数据地图）',
    },
    lighting: {
      model: '平光地图 + 高亮区域微辉光（点亮=正在讨论）',
      shadow: '陆地轻微地形起伏阴影，无戏剧投影',
      gradeName: 'atlas-navy-neutral',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'clean vector world map infographic, deep navy ocean #12263A, sand-colored #C8B896 landmasses with subtle terrain shading, thin 1px white administrative border lines, one single region glowing red #D7263D as the only focal point, golden yellow #F4B942 secondary accents, oversized bold statistics typography dominating a third of the frame, radiating comparison circles and thick arrows, geopolitical documentary map animation aesthetic, flat lighting with soft regional glow, authoritative data-driven composition',
      negativePrompt:
        'no cartoon decorations, no multiple red highlights, no photorealistic satellite imagery, no neon colors, no paper texture, no hand-drawn wobble, no 3d globe render, no cluttered labels, no watermark, no rainbow choropleth, no readable text',
      paletteLine:
        'Palette: deep navy ocean #12263A, pure white #FFFFFF, sand land #C8B896, focus red #D7263D, golden yellow #F4B942',
      bannedWords: ['cartoon', 'photorealistic', 'neon', 'hand-drawn', 'colorful choropleth'],
    },
    rendering: {
      cssVars: {
        '--bg': '#12263A',
        '--primary': '#FFFFFF',
        '--secondary': '#C8B896',
        '--accent': '#D7263D',
        '--accent-2': '#F4B942',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '宏观而笃定，像一册摊开的国家地理年鉴在点名',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'navy ocean with sand landmasses, one glowing red region, oversized statistics typography',
    },
    temperature: {
      axis: 'cool',
      register: 'authoritative-atlas',
      kelvinHint: '',
      promptWords: 'cool navy-and-sand cartographic field with one hot red focal region',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clean printed atlas page',
      imperfection: 'none, precise cartographic surface',
      promptWords: 'clean matte cartographic surface, subtle terrain shading, no grain',
    },
    referenceAnchors: [
      { term: 'vector cartographic infographic', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易自动加国名标签与图例框，无字幕帧需声明 no readable text' },
      { term: 'RealLifeLore', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出缩略图式惊叹表情与箭头封面语言——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'flat map illumination（平光地图）',
      direction: 'even overhead',
      quality: 'flat',
      fillAndShadow: 'subtle terrain relief shading only, no cast shadows',
      rim: 'soft glow rim on the single highlighted region',
      atmosphere: 'clean atlas air',
      contrastRatio: 'low-contrast base with one high-saturation focus',
      promptLine: 'flat even map lighting with soft glow on the single red focal region, subtle terrain shading, no dramatic light',
    },
    feelLexicon: [
      { feel: '数据震撼', channel: 'composition', promptPhrase: 'oversized bold statistics typography dominating a third of the frame', avoidWords: ['small timid numbers'] },
      { feel: '焦点点亮', channel: 'color', promptPhrase: 'one single region glowing red as the only focal point', avoidWords: ['multiple highlights', 'rainbow choropleth'] },
      { feel: '权威制图', channel: 'surface', promptPhrase: 'thin white administrative borders on a clean vector atlas', avoidWords: ['cartoon', 'hand-drawn'] },
    ],
    negativeDiscipline: [
      { avoid: 'multiple red highlights', insteadSay: 'one single glowing red focal region per frame', severity: 'hard' },
      { avoid: 'photorealistic satellite imagery', insteadSay: 'clean vector landmasses with subtle terrain shading', severity: 'hard' },
      { avoid: 'cartoon decorations', insteadSay: 'authoritative data-driven cartographic composition', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：deep navy 海 #12263A、sand 陆 #C8B896、白色细边界、红色焦点唯一。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the highlighted region and statistic, keep the ocean, land colors and projection the same。',
    design: `# DESIGN：疆域数据史诗（ch-border-data-epic）v1.0

## 一、元信息与定位

- id：ch-border-data-epic ／ 类别：频道基因 ／ 家族：地图数据纪实 ／ 年代：2017 至今 ／ 地域：英语地理科普
- 一句话 DNA：「地图即内容」——区域点亮、边界描绘、体量对比，把统计数字放大成地理奇观。
- 定位叙事：深蓝海洋托着沙色大陆，一个区域被点成红色，一个巨大的数字从零滚起占据半个画面，镜头拉远告诉你「这相当于 X 个法国」。它相信：把数字钉在地图上，抽象统计就变成可感知的疆域。
- 适用：地理、人口、军事、资源、「为什么 X 是这样」；不适用：微观机理、情绪叙事、人物故事。

## 二、参考源流

- 源流：RealLifeLore 频道（https://www.youtube.com/@RealLifeLore ；拆解 https://becomeviral.com/blog/reallifelore-case-study ）
- 对照基准：其国家对比专题的地图点亮与巨型数字段落。
- 英文 prompt 合法锚点：vector cartographic infographic、geopolitical map animation、oversized statistics typography——用制图工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #12263A | deep navy ocean | 海洋底色 | 约 45% |
| 主色 | #FFFFFF | pure white | 大数字、边界线、标题 | 约 15% |
| 次色 | #C8B896 | sand land | 陆地色 | 约 30% |
| 强调一 | #D7263D | focus red | 焦点区域（唯一） | ≤7% |
| 强调二 | #F4B942 | golden yellow | 次级强调、对比圈 | ≤3% |

- 冷底纪律：大面积低饱和海陆 + 单点高饱和红——红色焦点唯一是本风格铁律。
- 渐变政策：禁装饰渐变；只允许高亮区域的微辉光与地形起伏的明度差。

## 四、光线模型

- 光照模型：平光地图 + 高亮区域微辉光（点亮语义 = 正在讨论）。
- 阴影规则：陆地轻微地形起伏阴影；无戏剧投影。
- 特效光政策：辉光只给焦点区域一处；调色风格名：atlas-navy-neutral。

## 五、质感与瑕疵参数

- 主纹理：干净矢量地图面 + 轻微地形起伏阴影。
- 次纹理：放射对比圈、粗箭头（几何精确）。
- 颗粒等级：0（prompt 词：clean cartographic surface, no grain）。
- 边缘品质：1-2px 白色行政边界，精确清晰；做旧等级：无。
- 媒介伪影：无——权威感来自干净与一致。

## 六、形状与线条

- 形状基元：行政区域多边形、放射对比圆、粗箭头、条形对比块。
- 线条系统：边界白线 1-2px；对比圈 3-4px；箭头粗壮有方向感。
- 负空间政策：海洋即留白；一屏一个地理论点 + 一个数字。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：clean vector cartographic infographic with subtle terrain shading
- 材质隐喻：体量=面积色块；流动=粗箭头；对比=放射同心圆；总量=巨型数字。
- 表面处理：matte 制图面，禁 3D 地球仪光泽。

## 八、构图版式

- 默认景别语法：大洲全景（建立语境）、国家中景（点亮焦点）、区域特写（边界细节）。
- 视角：正射制图视角；镜头连续缩放做体量对比（招牌句式「X 个法国大」）。
- 留白比例：海洋与暗区 ≥40%；大数字占屏约 1/3。
- 背景政策：地图即背景；禁写实卫星照片与 3D 地球仪。

## 九、字体图文

- 标题与大数字：超粗无衬线（优设标题黑气质），数字用等宽变体防跳动。
- 正文与注释：思源黑体，小注释置于数字下方。
- 字号阶梯：120（巨型数字）/ 56 / 32 / 18px。
- 图内文字政策：数字与标签由渲染层排版；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "clean vector world map infographic, deep navy ocean #12263A, sand-colored #C8B896 landmasses with subtle terrain shading, thin 1px white administrative border lines, one single region glowing red #D7263D as the only focal point, golden yellow #F4B942 secondary accents, oversized bold statistics typography dominating a third of the frame, radiating comparison circles and thick arrows, geopolitical documentary map animation aesthetic, flat lighting with soft regional glow, authoritative data-driven composition"
- 负面短语（内联）："no cartoon decorations, no multiple red highlights, no photorealistic satellite imagery, no neon colors, no paper texture, no hand-drawn wobble, no 3d globe render, no cluttered labels, no watermark, no rainbow choropleth, no readable text"
- 色板行："Palette: deep navy ocean #12263A, pure white #FFFFFF, sand land #C8B896, focus red #D7263D, golden yellow #F4B942"
- 冲突禁词：cartoon / photorealistic / neon / hand-drawn / colorful choropleth。
- 示例·远景："A continental map view with all countries in sand tones, one nation glowing red, radiating comparison circles expanding from its center, …[SUFFIX]"
- 示例·中景："A zoomed regional map showing white border lines being emphasized, thick yellow arrows sweeping across a strait, …[SUFFIX]"
- 示例·特写："Close-up of a coastline border with a red highlighted zone meeting the deep navy ocean, …[SUFFIX]"

## 十一、动效人格

- 能量档位：medium；缓动人格：平稳推进——power3.out 区域点亮，power4.inOut 镜头缩放，庄重不弹跳。
- 入场：ent-mask-reveal（区域依次点亮）、ent-draw-on（边界线描绘）；强调：emp-count-up（大数字滚动，招牌）、emp-pulse（对比圈单次搏动）。
- 退场：ext-mask-close；转场：trn-zoom-through（连续缩放对比）、trn-push（换区域）。
- 镜头：cam-pull-back 拉远揭示体量、cam-push-in 推向焦点区；群组：cho-stagger-list 区域错峰点亮。
- 动效禁忌：弹性过冲、装饰粒子、多计数器同滚（重音互杀）。

## 复刻钥匙

- **深蓝海沙色陆**：#12263A 海洋托 #C8B896 大陆全片不换色，换投影或换配色即散架。
- **红色焦点唯一**：一屏只点亮一个红色区域，多处红高亮立即失去叙事焦点。
- **巨型数字占屏三分之一**：核心数字必须大到夸张并带滚动落定，小号数字即失去史诗感。

## 十二、验收清单

- [ ] 1. 海洋为深蓝 #12263A，陆地为沙色 #C8B896，全片不换。
- [ ] 2. 红色高亮区域一屏唯一。
- [ ] 3. 核心数字占屏约 1/3，超粗无衬线。
- [ ] 4. 边界线为 1-2px 白色，精确无抖动。
- [ ] 5. 每个论点都落在地图上（无脱离地图的纯文字帧）。
- [ ] 6. 对比用放射圈或箭头，几何精确。
- [ ] 7. 无卡通装饰、无 3D 地球仪、无彩虹分级填色。
- [ ] 8. 高亮辉光只在焦点区域。
- [ ] 9. 眯眼测试：红色焦点与大数字依然主导画面。
- [ ] 10. 与前 3 张已验收图并排看像同一本地图集。
`,
    builtIn: true,
  },
  {
    id: 'ch-minimal-business-vector',
    name: '极简商业图解',
    nameEn: 'Minimal Business Vector',
    category: '频道基因',
    description: '产品发布会式的留白美学：浅灰白底、单线图标、全片唯一强调色。把经济逻辑讲出"产品级"的克制精致，少即是多。',
    suitableFor: '经济分析、商业案例、政策解读、公司兴衰、产业逻辑',
    palette: {
      bg: '#FAFAFA',
      primary: '#1D1D1F',
      secondary: '#8E8E93',
      accent: ['#E63946'],
    },
    fonts: { display: '中性无衬线（苹方/HarmonyOS Sans 气质），字重对比做层级', body: '苹方 / HarmonyOS Sans / 思源黑体' },
    mood: ['克制', '精致', '理性', '产品感'],
    forbidden: [
      '绝不出现第二个强调色（一支视频只允许一个）',
      '绝不让留白低于画面一半',
      '绝不使用弹跳与过冲动画（幅度小而准）',
      '绝不堆叠装饰图形与纹理',
      '绝不用大色块填充背景（浅底永远干净）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '幻灯片呼吸感：power2.out 淡入位移 20px，小幅精准，绝不弹跳',
      entranceStyle: '方向滑入（ent-slide-fade）小位移 20px 版 + 逐词级联（ent-text-cascade）标题词组浮现',
      transitionStyle: '整体推移（trn-push）换页 + 失焦叠化（trn-defocus-dissolve）章节呼吸',
      notes: '图标逐个列队用列表错峰（cho-stagger-list）；数据用条形生长（dat-bar-grow）与数字跳动（emp-count-up）克制呈现；旁白主导节奏，动画让位于语义',
    },
    mediumClaim: 'minimal flat vector infographic with generous white space',
    texture: {
      heroTexture: '纯净矢量平面，大面积负空间即质感',
      secondary: ['微妙长投影（或完全无投影）', '细分割线'],
      grainLevel: 0,
      grainPromptWord: 'immaculate clean flat surface, no grain',
      edgeQuality: '精确矢量边缘，直角与小圆角克制混用',
      agingLevel: 'none（永远是刚发布的状态）',
    },
    lighting: {
      model: '均匀平光，无光效概念',
      shadow: '无投影或极浅长投影（一屏至多一处）',
      gradeName: 'keynote-neutral-light',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'minimal flat vector business infographic, near-white background #FAFAFA, generous white space covering more than half the frame, thin single-line icons in graphite #1D1D1F, neutral gray #8E8E93 secondary elements, one single red #E63946 accent color used sparingly, clean sans-serif typographic hierarchy through font weight, subtle or no drop shadows, restrained corporate keynote aesthetic, precise alignment on invisible grid, elegant economic explainer style',
      negativePrompt:
        'no second accent color, no gradients, no textures, no 3d render, no photorealism, no decorative illustrations, no bounce energy, no dark background, no clutter, no watermark, no text',
      paletteLine:
        'Palette: near-white #FAFAFA, graphite #1D1D1F, neutral gray #8E8E93, single accent red #E63946',
      bannedWords: ['vibrant', 'colorful', 'playful bounce', 'grunge', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FAFAFA',
        '--primary': '#1D1D1F',
        '--secondary': '#8E8E93',
        '--accent': '#E63946',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '克制而精致，像一场只留一个红色重点的产品发布会',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'near-white canvas with generous white space, single red accent, keynote restraint',
    },
    temperature: {
      axis: 'neutral',
      register: 'corporate-clean',
      kelvinHint: '',
      promptWords: 'neutral near-white field with graphite ink and one warm-red accent point',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'immaculate presentation paper',
      imperfection: 'none, zero-grain flat surface',
      promptWords: 'immaculate clean flat surface, no grain, no texture',
    },
    referenceAnchors: [
      { term: 'minimal flat vector infographic', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出图表坐标与图例元素，纯图标构图需声明 single icon composition' },
      { term: 'PolyMatter', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出特定国旗拟物图标与题图版式——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'even ambient flat light（均匀平光）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'no shadows, or one faint long shadow per frame at most',
      rim: 'none',
      atmosphere: 'clean studio air',
      contrastRatio: 'low overall, hierarchy via weight and gray levels',
      promptLine: 'even flat keynote lighting, no shadows or one subtle long shadow, no glow',
    },
    feelLexicon: [
      { feel: '产品级克制', channel: 'composition', promptPhrase: 'generous white space covering more than half the frame with precise grid alignment', avoidWords: ['busy', 'decorated'] },
      { feel: '唯一重点', channel: 'color', promptPhrase: 'one single red accent element on a neutral field', avoidWords: ['second accent color', 'vibrant palette'] },
      { feel: '理性秩序', channel: 'composition', promptPhrase: 'thin single-line icons aligned to an invisible grid', avoidWords: ['hand-drawn wobble'] },
    ],
    negativeDiscipline: [
      { avoid: 'second accent color', insteadSay: 'one single red accent used sparingly on a graphite-and-gray field', severity: 'hard' },
      { avoid: 'gradients and textures', insteadSay: 'pure flat vector fills on near-white', severity: 'hard' },
      { avoid: 'bounce energy', insteadSay: 'small precise 20px slide-fade movements', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：near-white #FAFAFA 底、2px 单线图标、唯一强调色 ≤5%、留白 ≥50%。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the icon subject, keep the white canvas, line weight and single accent unchanged。',
    design: `# DESIGN：极简商业图解（ch-minimal-business-vector）v1.0

## 一、元信息与定位

- id：ch-minimal-business-vector ／ 类别：频道基因 ／ 家族：极简信息图解 ／ 年代：2016 至今 ／ 地域：英语商业科普
- 一句话 DNA：产品发布会式留白 + 少即是多的扁平图标，把经济逻辑讲出「产品级」的克制精致。
- 定位叙事：近白的画布上只有一个图标、一行字、一个红色数字。像一场顶级发布会的 keynote：每个元素都被精确摆放，每次动画都小而准。它相信：克制与秩序本身就是可信度。
- 适用：经济、商业案例、政策分析、公司兴衰；不适用：情绪浓烈的故事题、需要质感温度的人文题。

## 二、参考源流

- 源流：PolyMatter 频道（https://www.youtube.com/@PolyMatter ；技法梳理 https://grokipedia.com/page/PolyMatter ）
- 对照基准：其经济专题中图标列队与单色强调的版式。
- 英文 prompt 合法锚点：minimal flat vector infographic、corporate keynote aesthetic、single accent color——用版式工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #FAFAFA | near-white | 画布底 | 约 65% |
| 主色 | #1D1D1F | graphite | 主文字、主图标 | 约 20% |
| 次色 | #8E8E93 | neutral gray | 次级信息、分割线 | 约 10% |
| 强调 | #E63946 | accent red | 全片唯一强调（关键数字/焦点图标） | ≤5% |

- 单强调色纪律：一支视频只允许一个强调色，出现即语义（当前论点）。题材可换强调色（如换 #2A9D8F 青），但换片不换幕。
- 渐变政策：禁止一切渐变；层次全靠字重、灰阶与留白。

## 四、光线模型

- 光照模型：均匀平光，无光效概念。
- 阴影规则：无投影，或极浅长投影一屏至多一处（表达浮起层级）。
- 特效光政策：禁辉光；调色风格名：keynote-neutral-light。

## 五、质感与瑕疵参数

- 主纹理：纯净矢量平面——大面积负空间即质感。
- 次纹理：细分割线（0.5-1px 灰）。
- 颗粒等级：0（prompt 词：immaculate clean flat surface, no grain）。
- 边缘品质：精确矢量边缘，直角与小圆角克制混用；做旧等级：无。
- 媒介伪影：无——任何瑕疵都会破坏产品级精致。

## 六、形状与线条

- 形状基元：单线图标、简化剪影、细分割线；几何词汇克制到吝啬。
- 描边系统：图标线宽统一 2px；分割线 0.5-1px。
- 负空间政策：留白 ≥50% 是硬指标；一屏视觉分组 ≤3。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：minimal flat vector infographic with generous white space
- 材质隐喻：公司=简化剪影图标；增长=一条细折线；市场=网格点阵。
- 表面处理：matte 纸感平面，禁光泽与立体。

## 八、构图版式

- 默认景别语法：单图标居中（一个概念）、图标列队（并列要素）、图文左右分栏（论点+证据）。
- 视角：正视平面；主体居中或黄金分割位。
- 留白比例：≥50%；元素对齐不可见网格，误差为零。
- 背景政策：纯 #FAFAFA；禁任何背景装饰。

## 九、字体图文

- 标题与正文：中性无衬线（苹方/HarmonyOS Sans 气质），层级靠字重对比（Semibold vs Light）。
- 字号阶梯：64 / 40 / 26 / 17px；关键数字可放大至 96px。
- 图内文字政策：文字由渲染层排版；图像生成默认 "no text, no letters"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "minimal flat vector business infographic, near-white background #FAFAFA, generous white space covering more than half the frame, thin single-line icons in graphite #1D1D1F, neutral gray #8E8E93 secondary elements, one single red #E63946 accent color used sparingly, clean sans-serif typographic hierarchy through font weight, subtle or no drop shadows, restrained corporate keynote aesthetic, precise alignment on invisible grid, elegant economic explainer style"
- 负面短语（内联）："no second accent color, no gradients, no textures, no 3d render, no photorealism, no decorative illustrations, no bounce energy, no dark background, no clutter, no watermark, no text"
- 色板行："Palette: near-white #FAFAFA, graphite #1D1D1F, neutral gray #8E8E93, single accent red #E63946"
- 冲突禁词：vibrant / colorful / playful bounce / grunge / 3d render。
- 示例·远景："A row of five thin-line factory icons evenly spaced on a vast near-white canvas, one icon highlighted in red, …[SUFFIX]"
- 示例·中景："A simplified smartphone outline beside a thin ascending line chart, one red data point marked, …[SUFFIX]"
- 示例·特写："Close-up of a single red percentage figure in bold type above a hairline divider, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：幻灯片呼吸感——power2.out 淡入位移 20px，小幅精准，绝不弹跳。
- 入场：ent-slide-fade（20px 小位移版）、ent-text-cascade（标题词组）；强调：emp-count-up（关键数字）、txt-keyword-pop（低幅 ≤4%）。
- 退场：ext-shrink-fade；转场：trn-push（换页）、trn-defocus-dissolve（章节呼吸）。
- 群组：cho-stagger-list 图标列队错峰；数据：dat-bar-grow / dat-line-draw 克制生长。
- 动效禁忌：过冲弹跳、大幅位移、装饰性运动——动画让位于语义。

## 复刻钥匙

- **留白过半**：≥50% 的近白画布是本体，填满画面即失去发布会气质。
- **全片唯一强调色**：一支视频只有一个强调色且面积 ≤5%，第二强调色出现即散架。
- **2px 单线图标**：图标线宽统一、对齐不可见网格零误差，层级全靠字重与灰阶。

## 十二、验收清单

- [ ] 1. 全片只有一个强调色，且面积 ≤5%。
- [ ] 2. 留白 ≥50%（目测画面一半以上是空的）。
- [ ] 3. 图标线宽统一 2px，风格同族。
- [ ] 4. 无渐变、无纹理、无辉光。
- [ ] 5. 元素严格对齐网格，无视觉误差。
- [ ] 6. 层级靠字重与灰阶，非靠颜色堆叠。
- [ ] 7. 投影至多一处且极浅。
- [ ] 8. 背景为纯 #FAFAFA 无装饰。
- [ ] 9. 眯眼测试：红色强调点是唯一跳出的元素。
- [ ] 10. 与前 3 张已验收图并排看像同一场发布会。
`,
    builtIn: true,
  },
  {
    id: 'ch-aviation-blueprint-atlas',
    name: '航线蓝图罗盘',
    nameEn: 'Aviation Blueprint Atlas',
    category: '频道基因',
    description: '航空时刻表美学：深蓝底经纬网格上，发光大圆弧航线连接枢纽节点，沙金标签如仪表读数。系统思维的冷静专业感。',
    suitableFor: '物流网络、航空经济、基础设施、供应链、系统经济学',
    palette: {
      bg: '#0B2545',
      primary: '#EEF4ED',
      secondary: '#8DA9C4',
      accent: ['#F2CC8F', '#E07A5F'],
    },
    fonts: { display: '中性 grotesque 无衬线（思源黑体 Light），表格化排布', body: '思源黑体 Light + 等宽数字' },
    mood: ['系统感', '专业', '冷静', '巡航'],
    forbidden: [
      '绝不让航线瞬间出现（航线必须沿路径"生长"）',
      '绝不打破蓝色系全局统一（暖色只做警示）',
      '绝不用粗线条（1px 级细线贯穿全片）',
      '绝不让图表脱离地图坐标语言（共用同一网格）',
      '绝不出现卡通元素与手绘抖动',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '巡航平稳：power3.out 航线生长，sine.inOut 节点脉冲，匀速感中带减速收笔',
      entranceStyle: '描边生长（ent-draw-on）航线弧线沿路径生长是招牌 + 方向滑入（ent-slide-fade）标签就位',
      transitionStyle: '整体推移（trn-push）换区域 + 缓推（cam-push-in）进入枢纽细节',
      notes: '节点用脉冲缩放（emp-pulse）依次点亮；图表条形依次升起（dat-bar-grow）与地图共用坐标网格；节奏平稳如巡航，无急促动作',
    },
    mediumClaim: 'precision aviation chart aesthetic with glowing arc routes on deep blue',
    texture: {
      heroTexture: '矢量地图 + 细经纬网格线（仪表盘式克制）',
      secondary: ['航线细辉光扫描', '节点圆点与折线图表'],
      grainLevel: 0,
      grainPromptWord: 'clean chart surface, no grain',
      edgeQuality: '1px 级细线贯穿，精确制图边缘',
      agingLevel: 'none（当代航图）',
    },
    lighting: {
      model: '平光；航线用细辉光扫描表达"正在运行"',
      shadow: '无投影；层次靠线的亮度分级',
      gradeName: 'flight-deck-blue',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'logistics network map visualization, deep blue background #0B2545 with fine latitude and longitude grid lines, glowing great-circle arc flight routes connecting hub nodes, pale mist #EEF4ED thin 1px line work, blue-gray #8DA9C4 secondary geography, sand-gold #F2CC8F accent labels like instrument readings, terracotta #E07A5F reserved for warnings only, thin line charts sharing the same coordinate grid, aviation timetable aesthetic, precise technical infographic, calm documentary system-thinking mood',
      negativePrompt:
        'no thick lines, no cartoon elements, no hand-drawn wobble, no neon saturation, no photorealism, no paper texture, no 3d render, no rainbow colors, no clutter, no watermark, no readable text',
      paletteLine:
        'Palette: deep blue #0B2545, pale mist #EEF4ED, blue-gray #8DA9C4, sand gold #F2CC8F, terracotta warning #E07A5F',
      bannedWords: ['cartoon', 'neon', 'hand-drawn', 'photorealistic', 'thick bold'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0B2545',
        '--primary': '#EEF4ED',
        '--secondary': '#8DA9C4',
        '--accent': '#F2CC8F',
        '--accent-2': '#E07A5F',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '冷静而专业，像驾驶舱仪表上一张正在运行的航线网',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'deep blue chart with glowing arc routes, thin 1px line discipline, instrument-panel calm',
    },
    temperature: {
      axis: 'cool',
      register: 'flight-deck-cool',
      kelvinHint: '',
      promptWords: 'deep blue chart field with sand-gold instrument labels',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'precision chart plotting film',
      imperfection: 'none, clean instrument surface',
      promptWords: 'clean matte chart surface, fine grid lines, no grain',
    },
    referenceAnchors: [
      { term: 'aviation timetable aesthetic', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出机场代码与时刻表文字，无字幕帧需声明 no readable text' },
      { term: 'Wendover Productions', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出真实航司涂装与地标机场——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'flat chart illumination with route glow（平光+航线辉光）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'no shadows, hierarchy via line brightness tiers',
      rim: 'thin glow scan along active routes only',
      atmosphere: 'clean dark chartroom',
      contrastRatio: 'dark base with bright thin lines',
      promptLine: 'flat chart lighting, thin glowing scan on active arc routes only, no cast shadows',
    },
    feelLexicon: [
      { feel: '系统运转', channel: 'composition', promptPhrase: 'great-circle arc routes converging on hub nodes over a gridded map', avoidWords: ['chaotic', 'scattered'] },
      { feel: '仪表读数', channel: 'color', promptPhrase: 'sand-gold labels like instrument readings on deep blue', avoidWords: ['neon', 'rainbow'] },
      { feel: '巡航平稳', channel: 'combo', promptPhrase: 'calm documentary system-thinking mood with thin 1px line work', avoidWords: ['dramatic', 'aggressive'] },
    ],
    negativeDiscipline: [
      { avoid: 'thick bold lines', insteadSay: 'thin 1px precision line work with brightness tiers', severity: 'hard' },
      { avoid: 'warm decorative colors', insteadSay: 'blue-family unity with terracotta reserved for warnings only', severity: 'hard' },
      { avoid: 'hand-drawn wobble', insteadSay: 'precise technical chart edges', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：deep blue #0B2545 底、经纬细网格、1px 级细线三级分明、暖色仅警示。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the network subject, keep the blue field, grid and line hierarchy the same。',
    design: `# DESIGN：航线蓝图罗盘（ch-aviation-blueprint-atlas）v1.0

## 一、元信息与定位

- id：ch-aviation-blueprint-atlas ／ 类别：频道基因 ／ 家族：系统网络图解 ／ 年代：2016 至今 ／ 地域：英语纪实科普
- 一句话 DNA：航空时刻表美学——弧线航线、枢纽节点、成本曲线在蓝色调地图上织成一张「系统运转网」。
- 定位叙事：深蓝的经纬网格像一块驾驶舱仪表，发光的大圆弧从枢纽伸向枢纽，沙金色标签如读数浮现。它不煽情，只呈现系统如何运转。它相信：把复杂系统画成一张网，观众自己会看到答案。
- 适用：物流、航空、基建、供应链、系统经济学；不适用：情绪叙事、微观生物、儿童向内容。

## 二、参考源流

- 源流：Wendover Productions（https://www.youtube.com/@Wendoverproductions ；格式分析 https://www.ad-hoc-news.de/boerse/news/ueberblick/wendover-productions-and-the-format-depth-behind-its-youtube-documentaries/69748363 ）
- 对照基准：其航空/物流专题的航线网络图与图表段落。
- 英文 prompt 合法锚点：logistics network map、aviation timetable aesthetic、great-circle arc routes——用制图工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #0B2545 | deep blue | 海洋与底图 | 约 55% |
| 主色 | #EEF4ED | pale mist | 航线、主文字、网格亮线 | 约 20% |
| 次色 | #8DA9C4 | blue-gray | 陆地、次级地理、辅助线 | 约 18% |
| 强调一 | #F2CC8F | sand gold | 标签、读数、焦点节点 | ≤5% |
| 强调二 | #E07A5F | terracotta | 警示、瓶颈、异常（仅此用途） | ≤2% |

- 蓝色系全局统一是纪律：暖色只做警示，绝不用于装饰。
- 渐变政策：禁装饰渐变；航线辉光是唯一的亮度渐变豁免。

## 四、光线模型

- 光照模型：平光；航线用细辉光扫描表达「正在运行」。
- 阴影规则：无投影；层次靠线的亮度分级（主航线亮、支线暗）。
- 特效光政策：辉光只给活动航线与焦点节点；调色风格名：flight-deck-blue。

## 五、质感与瑕疵参数

- 主纹理：矢量地图 + 细经纬网格（0.5px、不透明度 10-15%），仪表盘式克制。
- 次纹理：节点圆点、折线图表。
- 颗粒等级：0（prompt 词：clean chart surface, no grain）。
- 边缘品质：1px 级细线贯穿，精确制图边缘；做旧等级：无。
- 媒介伪影：无——专业感来自克制与精确。

## 六、形状与线条

- 形状基元：大圆航线弧、节点圆点、折线图、经纬网格。
- 线条系统：主航线 1.5px 带辉光、支线 1px、网格 0.5px——三级亮度与粗细同步分级。
- 负空间政策：深蓝底即呼吸；一屏一个网络论点。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：precision aviation chart aesthetic with glowing arc routes on deep blue
- 材质隐喻：流量=弧线粗细；枢纽=节点大小；成本=折线高度；瓶颈=terracotta 警示点。
- 表面处理：matte 制图面，禁光泽与 3D。

## 八、构图版式

- 默认景别语法：洲际网络全景（系统全貌）、枢纽中景（节点特写）、图表分屏（数据证据）。
- 视角：正射制图视角；图表与地图共用同一坐标网格语言。
- 留白比例：≥40%；同屏活动航线 ≤5 条。
- 背景政策：深蓝底 + 经纬网格；禁写实卫星影像。

## 九、字体图文

- 标题与标签：中性 grotesque 无衬线（思源黑体 Light），表格化数据排布；数字一律等宽。
- 字号阶梯：56 / 32 / 22 / 15px；标签全大写、字距略松（仪表读数感）。
- 图内文字政策：标签由渲染层排版；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "logistics network map visualization, deep blue background #0B2545 with fine latitude and longitude grid lines, glowing great-circle arc flight routes connecting hub nodes, pale mist #EEF4ED thin 1px line work, blue-gray #8DA9C4 secondary geography, sand-gold #F2CC8F accent labels like instrument readings, terracotta #E07A5F reserved for warnings only, thin line charts sharing the same coordinate grid, aviation timetable aesthetic, precise technical infographic, calm documentary system-thinking mood"
- 负面短语（内联）："no thick lines, no cartoon elements, no hand-drawn wobble, no neon saturation, no photorealism, no paper texture, no 3d render, no rainbow colors, no clutter, no watermark, no readable text"
- 色板行："Palette: deep blue #0B2545, pale mist #EEF4ED, blue-gray #8DA9C4, sand gold #F2CC8F, terracotta warning #E07A5F"
- 冲突禁词：cartoon / neon / hand-drawn / photorealistic / thick bold。
- 示例·远景："A transcontinental network of glowing arc routes converging on three hub nodes over a deep blue gridded map, …[SUFFIX]"
- 示例·中景："A single hub airport node with six thin routes radiating outward, one route highlighted with a sand-gold label, …[SUFFIX]"
- 示例·特写："Close-up of a route arc crossing latitude lines, a small terracotta warning marker at a congested waypoint, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：巡航平稳——power3.out 航线生长，sine.inOut 节点脉冲，减速收笔。
- 入场：ent-draw-on（航线沿路径生长，招牌）、ent-slide-fade（标签就位）；强调：emp-pulse（节点依次点亮）、emp-count-up（读数滚动）。
- 退场：ext-mask-close；转场：trn-push（换区域）、cam-push-in（进入枢纽细节）。
- 数据：dat-bar-grow / dat-line-draw 与地图共用坐标网格；群组：cho-stagger-list 航线错峰生长。
- 动效禁忌：弹跳过冲、急促甩镜、航线瞬现——一切平稳如巡航。

## 复刻钥匙

- **大圆弧航线生长**：发光弧线沿路径生长连接枢纽节点，航线瞬现或直线连接即出戏。
- **蓝色系全局统一**：深蓝底+蓝灰地理+细网格，暖色只做警示，装饰性暖色块即散架。
- **1px 细线纪律**：主航线/支线/网格三级线宽与亮度同步分级，粗线条即失去仪表感。

## 十二、验收清单

- [ ] 1. 底色为深蓝 #0B2545，蓝色系全局统一。
- [ ] 2. 航线为大圆弧线，有生长过程感。
- [ ] 3. 线宽分级：主航线/支线/网格三级清晰。
- [ ] 4. 暖色只出现在警示与标签，无装饰性暖色块。
- [ ] 5. 经纬网格可见但低调（≤15% 不透明度）。
- [ ] 6. 图表与地图共用同一坐标语言。
- [ ] 7. 无卡通、无手绘抖动、无粗线条。
- [ ] 8. 辉光只在活动航线与焦点节点。
- [ ] 9. 眯眼测试：网络拓扑结构依然清晰可读。
- [ ] 10. 与前 3 张已验收图并排看像同一套航图系统。
`,
    builtIn: true,
  },
  {
    id: 'ch-modernist-field-guide',
    name: '现代主义自然图鉴',
    nameEn: 'Modernist Field Guide',
    category: '频道基因',
    description: '上世纪中叶博物图鉴的几何化动物：一只鸟就是三个三角形，米纸底上鼠尾草绿与珊瑚橙的丝网印刷色，套印错位卖复古。',
    suitableFor: '生态保护、动植物、地质演化、气候科普、博物志',
    palette: {
      bg: '#F6EFDF',
      primary: '#2F3E46',
      secondary: '#84A98C',
      accent: ['#E76F51', '#E9C46A'],
    },
    fonts: { display: '人文主义无衬线/窄条大写（方正兰亭圆气质）', body: '思源黑体（标题可配思源宋体）' },
    mood: ['馆藏感', '复古', '几何', '自然'],
    forbidden: [
      '绝不让动物写实化（必须几何到不能再减）',
      '绝不用平滑渐变（丝网印刷只有实色与网点）',
      '绝不用纯白底（必须米纸暖底）',
      '绝不加写实投影（平光或色块式假投影）',
      '绝不硬切换场（转场用整页平移的翻绘本感）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '绘本翻页感：power3.inOut 整页平移，元素错峰滑入，温和不弹跳',
      entranceStyle: '方向滑入（ent-slide-fade）元素错峰滑入 + 遮罩揭示（ent-mask-reveal）图鉴页展开',
      transitionStyle: '整体推移（trn-push）横向/纵向翻绘本式整页平移是招牌，辅以遮罩擦除（trn-wipe-mask）',
      notes: '动物入场可用 ent-rise 温和升起；重复图案（羽毛排半圆）用列表错峰（cho-stagger-list）逐一显现；背景装饰挂漂浮（amb-float-drift）低幅保活',
    },
    mediumClaim: 'mid-century screen-print wildlife illustration on cream paper',
    texture: {
      heroTexture: '丝网印刷感：纯色平涂 + 轻微套印错位',
      secondary: ['纸纹颗粒（低强度均匀覆盖）', '重复图案细节（羽毛=一排半圆）'],
      grainLevel: 1,
      grainPromptWord: 'subtle paper grain with slight ink misregistration',
      edgeQuality: '锐利几何拼接边缘，微小套印偏移 1-2px',
      agingLevel: 'lightly worn vintage print（轻度复古印刷感）',
    },
    lighting: {
      model: '印刷式平光，无写实光源',
      shadow: '无投影，或用第二油墨色的色块式假投影',
      gradeName: 'vintage-field-guide-inks',
    },
    eraArtifacts: ['丝网套印错位 1-2px', '纸纹颗粒', '中古印刷油墨的轻微不均'],
    promptKit: {
      styleSuffix:
        'mid-century modern wildlife illustration, geometric stylized animals built from triangles circles and arcs, cream paper background #F6EFDF, screen-print palette of ink teal #2F3E46, sage green #84A98C, coral #E76F51 and mustard #E9C46A, flat solid ink shapes with subtle 1px misregistration, repeated pattern details like rows of half-circle feathers, subtle paper grain, no realistic shadows, vintage natural history field guide poster aesthetic, flat printed light, sharp geometric silhouettes with generous margins',
      negativePrompt:
        'no realistic animals, no smooth gradients, no photorealism, no 3d render, no cast shadows, no pure white background, no outlines around every shape, no neon colors, no watermark, no clutter, no text',
      paletteLine:
        'Palette: cream paper #F6EFDF, ink teal #2F3E46, sage green #84A98C, coral #E76F51, mustard #E9C46A',
      bannedWords: ['photorealistic', 'realistic fur', '3d render', 'glossy', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F6EFDF',
        '--primary': '#2F3E46',
        '--secondary': '#84A98C',
        '--accent': '#E76F51',
        '--accent-2': '#E9C46A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '复古而秩序，像五十年代博物馆商店里一张丝印动物海报',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'geometric wildlife on cream paper, screen-print inks, vintage field guide poster',
    },
    temperature: {
      axis: 'warm',
      register: 'vintage-print-warm',
      kelvinHint: '',
      promptWords: 'warm cream paper with mid-century ink palette of sage coral and mustard',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'screen-printed uncoated paper',
      imperfection: 'subtle paper grain, 1-2px ink misregistration',
      promptWords: 'matte ink on cream paper, subtle grain with slight misregistration',
    },
    referenceAnchors: [
      { term: 'mid-century modern wildlife illustration', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '易带出国家公园海报版式与标题字，无字帧需声明 no text' },
      { term: 'Charley Harper', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '已故大师锚会带出其标志性红雀与瓢虫母题，题材不符时改用 geometric minimal realism 流派表述' },
    ],
    lightingScript: {
      keySource: 'flat printed light（印刷平光）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, fake offset second-ink shadow blocks allowed',
      rim: 'none',
      atmosphere: 'clean print-shop air',
      contrastRatio: 'mid-saturation ink contrast on cream',
      promptLine: 'flat printed lighting with no realistic shadows, offset second-ink shadow blocks only',
    },
    feelLexicon: [
      { feel: '几何减法', channel: 'composition', promptPhrase: 'animals reduced to triangles circles and arcs with sharp silhouettes', avoidWords: ['realistic fur', 'anatomical detail'] },
      { feel: '馆藏复古', channel: 'surface', promptPhrase: 'vintage screen-print inks with slight misregistration on cream paper', avoidWords: ['pristine digital', 'glossy'] },
      { feel: '图案节奏', channel: 'composition', promptPhrase: 'repeated pattern details like rows of half-circle feathers', avoidWords: ['random noise'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic animals', insteadSay: 'geometric stylized animals built from five shapes or fewer', severity: 'hard' },
      { avoid: 'smooth gradients', insteadSay: 'flat solid ink layers with overprint depth', severity: 'hard' },
      { avoid: 'pure white background', insteadSay: 'warm cream paper #F6EFDF base', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：cream 纸底 #F6EFDF、五色油墨、几何拼接动物、1-2px 套印错位。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the species, keep the ink palette, geometry language and paper tone the same。',
    design: `# DESIGN：现代主义自然图鉴（ch-modernist-field-guide）v1.0

## 一、元信息与定位

- id：ch-modernist-field-guide ／ 类别：频道基因 ／ 家族：中古印刷自然图鉴 ／ 年代：1950-60s 源流，2020s 复兴 ／ 地域：北美现代主义插画传统
- 一句话 DNA：一只鸟就是三个三角形——中古博物图鉴的几何化动物，复古印刷色自带「馆藏海报」味。
- 定位叙事：米色的纸上，动物被减到只剩几何本质：三角的喙、圆弧的胸、一排半圆的羽毛。鼠尾草绿与珊瑚橙像五十年代教科书的油墨。它相信：减到不能再减时，自然的结构美才显露出来。
- 适用：生态、动植物、地质演化、气候；不适用：需要解剖精度的医学图示、高科技题材。

## 二、参考源流

- 源流：TED-Ed 与 Studio SAKA 合作的《The Unnatural World》（https://www.studiosaka.co/project/ted-ed ），美学谱系上溯 Charley Harper（已故）的极简几何博物插画传统。
- 对照基准：中古自然教科书封面与国家公园海报的几何动物。
- 英文 prompt 合法锚点：mid-century modern wildlife illustration、screen-print field guide poster——用流派与工艺词（已故大师流派表述合法），不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F6EFDF | cream paper | 米纸底 | 约 50% |
| 主色 | #2F3E46 | ink teal | 主剪影、文字、深部结构 | 约 20% |
| 次色 | #84A98C | sage green | 植被、次级动物、环境 | 约 15% |
| 强调一 | #E76F51 | coral | 焦点动物、关键部位 | ≤10% |
| 强调二 | #E9C46A | mustard | 底衬色块、次级强调 | ≤5% |

- 印刷中饱和纪律：全部油墨感实色，饱和度压在印刷油墨的物理范围内。
- 渐变政策：禁止平滑渐变；层次靠套色叠印与图案密度。

## 四、光线模型

- 光照模型：印刷式平光，无写实光源。
- 阴影规则：无投影，或用第二油墨色的色块式假投影（偏移 4-8px 实色块）。
- 特效光政策：禁辉光；调色风格名：vintage-field-guide-inks。

## 五、质感与瑕疵参数

- 主纹理：丝网印刷感——纯色平涂 + 轻微套印错位。
- 次纹理：纸纹颗粒（低强度均匀覆盖）。
- 颗粒等级：1（prompt 词：subtle paper grain with slight ink misregistration）。
- 边缘品质：锐利几何拼接边缘，套印偏移 1-2px（是质感不是错误）。
- 做旧等级：轻度复古印刷感；媒介伪影：套印错位、油墨微不均。

## 六、形状与线条

- 形状基元：锐利几何拼接——三角、圆弧、半圆；动物必须「几何到不能再减」。
- 细节语言：重复图案代替刻画（羽毛=一排半圆、鳞片=错排扇形）。
- 描边系统：无描边；形状边界由色块对比形成。
- 负空间政策：图鉴页式大边距；主体剪影在纯底色上必须可辨。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：mid-century screen-print wildlife illustration on cream paper
- 材质隐喻：羽毛=半圆阵列；水=波浪条带；岩层=错位色带；阳光=实色圆。
- 表面处理：matte 油墨面，禁光泽。

## 八、构图版式

- 默认景别语法：图鉴单主体页（一只动物+学名位）、生境全景（几何化环境）、局部图版（结构放大）。
- 视角：正侧视或正视（图鉴标本感）；主体居中偏上。
- 留白比例：≥35%；一屏物种 ≤2。
- 背景政策：米纸底 + 至多 3 个几何环境元素；禁写实环境。

## 九、字体图文

- 标题：人文主义无衬线或窄条大写字母（方正兰亭圆气质，标题可配思源宋体）。
- 正文：思源黑体；学名位可用斜体衬线点缀。
- 字号阶梯：60 / 38 / 25 / 17px；标题字距略松（馆藏标签感）。
- 图内文字政策：文字由渲染层排版；图像生成默认 "no text, no letters"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "mid-century modern wildlife illustration, geometric stylized animals built from triangles circles and arcs, cream paper background #F6EFDF, screen-print palette of ink teal #2F3E46, sage green #84A98C, coral #E76F51 and mustard #E9C46A, flat solid ink shapes with subtle 1px misregistration, repeated pattern details like rows of half-circle feathers, subtle paper grain, no realistic shadows, vintage natural history field guide poster aesthetic, flat printed light, sharp geometric silhouettes with generous margins"
- 负面短语（内联）："no realistic animals, no smooth gradients, no photorealism, no 3d render, no cast shadows, no pure white background, no outlines around every shape, no neon colors, no watermark, no clutter, no text"
- 色板行："Palette: cream paper #F6EFDF, ink teal #2F3E46, sage green #84A98C, coral #E76F51, mustard #E9C46A"
- 冲突禁词：photorealistic / realistic fur / 3d render / glossy / neon。
- 示例·远景："A geometric forest scene with three triangle pine trees and a coral fox silhouette crossing a sage meadow, …[SUFFIX]"
- 示例·中景："A single stylized owl built from two circles and a triangle beak, feather rows as repeated half-circles, …[SUFFIX]"
- 示例·特写："Close-up plate of a geometric butterfly wing, mustard and coral ink shapes with slight misregistration, …[SUFFIX]"

## 十一、动效人格

- 能量档位：medium；缓动人格：绘本翻页感——power3.inOut 整页平移，元素错峰滑入，温和不弹跳。
- 入场：ent-slide-fade（元素错峰滑入）、ent-mask-reveal（图鉴页展开）、ent-rise（动物温和升起）。
- 强调：emp-pulse（低幅）、emp-underline-draw（学名标注）；退场：ext-slide-accel。
- 转场：trn-push（横/纵翻绘本式整页平移，招牌）、trn-wipe-mask；群组：cho-stagger-list（羽毛图案逐一显现）。
- 动效禁忌：硬切、弹性过冲、辉光呼吸——绘本世界温和连续。

## 复刻钥匙

- **几何到不能再减**：一只动物 ≤5 个几何形，出现写实细节即失去现代主义骨架。
- **丝印套色+错位**：实色平涂配 1-2px 套印偏移与纸纹，平滑渐变即出戏。
- **重复图案代替刻画**：羽毛=半圆阵列、鳞片=错排扇形——细节必须是图案化的。

## 十二、验收清单

- [ ] 1. 动物由 ≤5 个几何形构成，无写实细节。
- [ ] 2. 底色为米纸 #F6EFDF，非纯白。
- [ ] 3. 全部实色平涂，无平滑渐变。
- [ ] 4. 可见轻微套印错位与纸纹（放大可辨）。
- [ ] 5. 细节用重复图案表达（羽毛/鳞片阵列）。
- [ ] 6. 无写实投影，假投影为第二油墨色块。
- [ ] 7. 五色之外无外来色。
- [ ] 8. 主体剪影在缩略图下可辨识物种。
- [ ] 9. 版式有图鉴页边距感，留白 ≥35%。
- [ ] 10. 与前 3 张已验收图并排看像同一本图鉴。
`,
    builtIn: true,
  },
  {
    id: 'ch-dark-fable-illustration',
    name: '暗色寓言插画',
    nameEn: 'Dark Fable Illustration',
    category: '频道基因',
    description: '深紫天鹅绒底上的手绘神话世界：单侧烛光暖光、干刷笔触与颗粒渐层、卷草纹装饰框。知识被讲成床边暗黑童话。',
    suitableFor: '神话传说、历史故事、文学解读、宗教文化史、民俗志怪',
    palette: {
      bg: '#1E1B2E',
      primary: '#EAE0CF',
      secondary: '#6D597A',
      accent: ['#B56576', '#EAAC8B'],
    },
    fonts: { display: '装饰衬线/仿手抄本（方正清刻本悦宋气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['神秘', '沉浸', '古典', '暗夜'],
    forbidden: [
      '绝不用多方向光源（光只从一个方向来且是暖色）',
      '绝不用纯净矢量面（必须保留笔触与颗粒）',
      '绝不快节奏剪辑（慢而沉浸是本体）',
      '绝不用现代 UI 图形语言',
      '绝不让装饰纹样脱离该文化的图腾语汇',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '烛光呼吸：power2.out 缓入，sine.inOut 漂移，一切像从暗处浮出',
      entranceStyle: '模糊聚焦（ent-blur-focus）角色从暗处浮出 + 遮罩揭示（ent-mask-reveal）卷轴式展开',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）梦境式过渡 + 缓推（cam-push-in）沉浸推进，禁硬切',
      notes: '烟雾火焰做逐帧感次级动画，用漂浮（amb-float-drift）低幅常驻；轮廓光挂光晕呼吸（amb-glow-pulse）；节奏慢而沉浸，时长档位放宽',
    },
    mediumClaim: 'hand-painted storybook illustration with dry-brush texture and grain',
    texture: {
      heroTexture: '数字手绘笔触 + 干刷纹理',
      secondary: ['颗粒渐层（暗部尤重）', '金箔点缀感', '描边粗细随笔压变化'],
      grainLevel: 2,
      grainPromptWord: 'visible painterly grain and dry-brush texture',
      edgeQuality: '笔压变化的有机边缘，无机械直线',
      agingLevel: 'aged manuscript（古籍手抄本感）',
    },
    lighting: {
      model: '戏剧单侧暖光源（烛光式），大面积留暗，轮廓光勾边',
      shadow: '暗部大胆沉入背景，阴影偏紫不偏黑',
      gradeName: 'candlelit-fable-glow',
    },
    eraArtifacts: ['手抄本装饰框与卷草纹', '金箔点缀的磨损感', '古典图腾纹样'],
    promptKit: {
      styleSuffix:
        'dark storybook illustration, deep violet velvet background #1E1B2E, hand-painted mythological figures emerging from shadow, single warm candlelight source from one side with amber #EAAC8B rim light, muted rose #B56576 accents, parchment #EAE0CF details, ornamental folk patterns and scroll borders, dry-brush strokes with visible painterly grain, variable-pressure line work, mysterious bedtime fable atmosphere, frame-by-frame hand-drawn animation feel, large areas of shadow, gold-leaf touches',
      negativePrompt:
        'no clean vector shapes, no flat corporate style, no neon colors, no multiple light sources, no photorealism, no 3d render, no modern UI elements, no bright cheerful daylight, no hard geometric edges, no watermark, no text',
      paletteLine:
        'Palette: deep violet #1E1B2E, parchment #EAE0CF, dusty mauve #6D597A, muted rose #B56576, amber glow #EAAC8B',
      bannedWords: ['flat vector', 'neon', 'photorealistic', 'modern minimal', 'clean corporate'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1E1B2E',
        '--primary': '#EAE0CF',
        '--secondary': '#6D597A',
        '--accent': '#B56576',
        '--accent-2': '#EAAC8B',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.3,
    },
    firstImpression: {
      oneLiner: '神秘而沉浸，像烛光下被低声念出的一页暗黑手抄本',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'candlelit figures emerging from violet shadow, dry-brush grain, ornamental fable framing',
    },
    temperature: {
      axis: 'mixed',
      register: 'cold-night-warm-flame',
      kelvinHint: '烛光约 1800-2200K',
      promptWords: 'cool deep-violet darkness pierced by one warm amber candle glow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'dry-brush paint on aged manuscript',
      imperfection: 'painterly grain, gold-leaf wear, variable-pressure strokes',
      promptWords: 'visible dry-brush texture and painterly grain, aged manuscript finish',
    },
    referenceAnchors: [
      { term: 'dark storybook illustration', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出精灵/龙等西式奇幻角色，非西方神话题材需点名文化语汇' },
      { term: 'illuminated manuscript tradition', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加金箔首字母与页缘花体装饰' },
    ],
    lightingScript: {
      keySource: 'single warm candlelight（单侧烛光）',
      direction: 'from one side, low angle',
      quality: 'soft',
      fillAndShadow: 'shadows sink into violet darkness, no fill light',
      rim: 'warm amber rim on the lit side of figures',
      atmosphere: 'faint smoke and dust in the glow',
      contrastRatio: 'high chiaroscuro, dark side dissolves',
      promptLine: 'single warm candlelight from one side, amber rim light, deep violet shadows swallowing the dark side',
    },
    feelLexicon: [
      { feel: '神秘暗夜', channel: 'light', promptPhrase: 'figures emerging from large areas of violet shadow', avoidWords: ['bright daylight', 'cheerful'] },
      { feel: '手抄本古意', channel: 'surface', promptPhrase: 'ornamental folk patterns and scroll borders with gold-leaf touches', avoidWords: ['modern UI', 'clean vector'] },
      { feel: '烛光呼吸', channel: 'light', promptPhrase: 'warm candle glow breathing against cool darkness', avoidWords: ['neon', 'multiple light sources'] },
    ],
    negativeDiscipline: [
      { avoid: 'multiple light sources', insteadSay: 'one single warm candlelight source from one side', severity: 'hard' },
      { avoid: 'clean vector shapes', insteadSay: 'hand-painted dry-brush strokes with variable pressure', severity: 'hard' },
      { avoid: 'bright cheerful daylight', insteadSay: 'mysterious bedtime fable darkness with amber glow', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：deep violet #1E1B2E 暗底、单侧暖光、干刷颗粒、装饰纹样贴合题材文化。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the mythological subject, keep the candlelight direction, palette and brush texture the same。',
    design: `# DESIGN：暗色寓言插画（ch-dark-fable-illustration）v1.0

## 一、元信息与定位

- id：ch-dark-fable-illustration ／ 类别：频道基因 ／ 家族：手绘神话插画 ／ 年代：手抄本传统 + 当代数字手绘 ／ 地域：跨文化神话叙事
- 一句话 DNA：深色天鹅绒底上的手绘神话，烛光从暗处点亮角色——知识被讲成床边暗黑童话。
- 定位叙事：深紫的夜里，一束暖光从侧面照亮神话角色的半边脸，干刷笔触与颗粒让画面像一页古老手抄本。卷草纹在画框边缘生长。它相信：神秘感是最古老的注意力装置。
- 适用：神话、历史传说、文学、宗教文化史；不适用：数据密集题、现代科技题、需要明快节奏的内容。

## 二、参考源流

- 源流：TED-Ed 神话/志怪类动画传统（2025 热榜专题 https://ed.ted.com/blog/2025/12/15/the-10-most-popular-ted-ed-animations-of-2025 ）
- 对照基准：其龙类传说、地府神话专题的暗调手绘段落。
- 英文 prompt 合法锚点：dark storybook illustration、illuminated manuscript tradition、folk pattern ornament——用媒介与手抄本工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #1E1B2E | deep violet | 天鹅绒暗底 | 约 50% |
| 主色 | #EAE0CF | parchment | 羊皮纸色：亮面、文字 | 约 15% |
| 次色 | #6D597A | dusty mauve | 藕紫：中间调、远景 | 约 20% |
| 强调一 | #B56576 | muted rose | 玫瑰：服饰、花纹、情绪点 | ≤10% |
| 强调二 | #EAAC8B | amber glow | 琥珀光：光源色、轮廓光 | ≤5% |

- 冷底暖光结构：背景冷紫、光源暖琥珀——温度对比即戏剧性。
- 渐变政策：允许颗粒渐层（有噪点的过渡）；禁光滑数字渐变。

## 四、光线模型

- 光照模型：戏剧单侧暖光源（烛光式），大面积留暗，轮廓光勾边。
- 阴影规则：暗部大胆沉入背景；阴影偏紫不偏黑。
- 特效光政策：轮廓光与光源辉光合法（这是烛光世界）；调色风格名：candlelit-fable-glow。

## 五、质感与瑕疵参数

- 主纹理：数字手绘笔触 + 干刷纹理。
- 次纹理：颗粒渐层（暗部尤重）、金箔点缀感。
- 颗粒等级：2（prompt 词：visible painterly grain and dry-brush texture）。
- 边缘品质：笔压变化的有机边缘，无机械直线；做旧等级：古籍手抄本感。
- 媒介伪影：手抄本装饰框、卷草纹、金箔磨损。

## 六、形状与线条

- 形状基元：有机流动线条、卷草纹、图腾装饰框。
- 描边系统：描边粗细随笔压变化（2-6px 浮动）；轮廓在亮部清晰、暗部溶解。
- 负空间政策：暗即留白——大面积留暗是构图主语。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：hand-painted storybook illustration with dry-brush texture and grain
- 材质隐喻：火焰=逐帧手绘舌形；烟雾=干刷拖尾；神性=金箔点缀；水=暗色缎面波纹。
- 表面处理：matte 绘画面，禁塑料光泽。

## 八、构图版式

- 默认景别语法：全身剪影（角色与环境）、半身像（情绪特写）、装饰图版（图腾与纹样）。
- 视角：平视或轻微仰视（神话人物的庄严）；主体偏离中心、面向光源。
- 留白比例：暗部 ≥50%；一屏角色 ≤2。
- 背景政策：暗色渐层 + 至多 2 个环境暗示元素；装饰纹样必须贴合该文化图腾语汇。

## 九、字体图文

- 标题：装饰衬线/仿手抄本（方正清刻本悦宋气质）；正文：霞鹜文楷 / 思源宋体。
- 字号阶梯：60 / 38 / 26 / 18px；标题字距放宽取碑帖气。
- 图内文字政策：文字由渲染层排版；图像生成默认 "no text, no letters"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "dark storybook illustration, deep violet velvet background #1E1B2E, hand-painted mythological figures emerging from shadow, single warm candlelight source from one side with amber #EAAC8B rim light, muted rose #B56576 accents, parchment #EAE0CF details, ornamental folk patterns and scroll borders, dry-brush strokes with visible painterly grain, variable-pressure line work, mysterious bedtime fable atmosphere, frame-by-frame hand-drawn animation feel, large areas of shadow, gold-leaf touches"
- 负面短语（内联）："no clean vector shapes, no flat corporate style, no neon colors, no multiple light sources, no photorealism, no 3d render, no modern UI elements, no bright cheerful daylight, no hard geometric edges, no watermark, no text"
- 色板行："Palette: deep violet #1E1B2E, parchment #EAE0CF, dusty mauve #6D597A, muted rose #B56576, amber glow #EAAC8B"
- 冲突禁词：flat vector / neon / photorealistic / modern minimal / clean corporate。
- 示例·远景："A lone traveler with a lantern crossing a shadowed mountain pass, amber light catching the ridge line, folk-pattern border framing the scene, …[SUFFIX]"
- 示例·中景："A serpent deity coiled around an ancient tree, half its scales lit by warm candlelight from the left, …[SUFFIX]"
- 示例·特写："Close-up of weathered hands holding a glowing amulet, dry-brush smoke curling upward into darkness, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：烛光呼吸——power2.out 缓入，sine.inOut 漂移，一切像从暗处浮出。
- 入场：ent-blur-focus（角色从暗处浮出，招牌）、ent-mask-reveal（卷轴式展开）；强调：amb-glow-pulse（轮廓光呼吸）、emp-pulse（低幅）。
- 退场：ext-shrink-fade（沉回暗处）；转场：trn-defocus-dissolve（梦境过渡）、cam-push-in（沉浸推进），禁硬切。
- 氛围：amb-float-drift（烟雾火焰低幅漂移）、cho-parallax-layers（烛光景深）。
- 动效禁忌：快切、弹跳、机械精确运动——一切要有手绘的呼吸。

## 复刻钥匙

- **单侧烛光戏剧**：唯一暖光源从一侧照亮角色，暗部 ≥50% 沉入紫黑——多光源即出戏。
- **干刷笔触+颗粒渐层**：笔压变化的有机边缘与暗部颗粒是手抄本的体温，纯净矢量面即散架。
- **图腾装饰框**：卷草纹与民俗纹样必须贴合该文化语汇，装饰错文化即失真。

## 十二、验收清单

- [ ] 1. 光源唯一且为暖色，从单侧来。
- [ ] 2. 暗部面积 ≥50%，阴影偏紫非纯黑。
- [ ] 3. 可见干刷笔触与颗粒（放大与缩略图都在）。
- [ ] 4. 描边粗细有笔压变化，无机械匀线。
- [ ] 5. 装饰纹样贴合题材文化的图腾语汇。
- [ ] 6. 轮廓光勾边出现在主角亮侧。
- [ ] 7. 无纯净矢量面、无现代 UI 图形。
- [ ] 8. 五色之外无外来色（金箔感由琥珀色承担）。
- [ ] 9. 眯眼测试：明暗结构依然是烛光戏剧。
- [ ] 10. 与前 3 张已验收图并排看像同一本手抄本。
`,
    builtIn: true,
  },
  {
    id: 'ch-marker-whiteboard-sketch',
    name: '马克笔白板速记',
    nameEn: 'Marker Whiteboard Sketch',
    category: '频道基因',
    description: '一支马克笔 + 火柴人：真实纸纹、洇墨边缘、歪歪扭扭的箭头。画的过程就是讲的过程，"我边画你边懂"的零距离感。',
    suitableFor: '物理原理、数学悖论、日常现象、快节奏入门讲解',
    palette: {
      bg: '#FCFBF7',
      primary: '#222222',
      secondary: '#868E96',
      accent: ['#E23E3E', '#2E6FDB'],
    },
    fonts: { display: '全手写字（站酷快乐体/汉仪小麦体气质）', body: '手写体为主，长文可回退思源黑体' },
    mood: ['亲切', '即兴', '课堂感', '朴素'],
    forbidden: [
      '绝不让线条淡入出现（必须"被画出来"）',
      '绝不修掉笔误感与墨色不均（不完美是本体）',
      '绝不超过黑 + 两色马克笔（红蓝为限，绿仅偶用）',
      '绝不用精确几何图形（一切歪歪扭扭）',
      '绝不加投影、渐变与立体效果',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '手写节奏：power3.out 描画，笔画有快有慢，跟随语速「快画慢讲」',
      entranceStyle: '描边生长（ent-draw-on）一切图形被画出是绝对主食，延时快画感',
      transitionStyle: '遮罩擦除（trn-wipe-mask）像手擦白板 + 硬切（trn-hard-cut）换页，擦掉重画也是内容',
      notes: '重点用底线描画（emp-underline-draw）与圈注；火柴人小表演用 emp-pulse 轻搏动；线条可带低幅 boil 抖动（8-12fps 手绘保活感）',
    },
    mediumClaim: 'real marker pen sketch on white paper with visible ink texture',
    texture: {
      heroTexture: '真实纸纹与马克笔洇墨边缘',
      secondary: ['笔道墨色不均匀', '偶见铅笔灰打稿痕迹'],
      grainLevel: 1,
      grainPromptWord: 'subtle paper grain with marker ink bleed',
      edgeQuality: '粗描边（4-6px）且抖，起笔收笔有墨点',
      agingLevel: 'none（刚画完还没干）',
    },
    lighting: {
      model: '均匀桌面顶光，无光影戏剧',
      shadow: '无投影；偶见手影一闪（真实感彩蛋）',
      gradeName: 'daylight-desk-neutral',
    },
    eraArtifacts: ['延时快画的手部残影感', '马克笔洇墨与笔道叠色'],
    promptKit: {
      styleSuffix:
        'hand-drawn marker sketch on white paper #FCFBF7, bold wobbly black #222222 line work 4 to 6px thick with visible ink bleed, stick figures and hand-drawn arrows, red #E23E3E and blue #2E6FDB marker accents only, pencil gray #868E96 guide traces, uneven ink density with start and stop dots, subtle paper grain, casual handwritten labels, time-lapse whiteboard explainer energy, playful physics diagrams, flat even desk lighting, no shadows',
      negativePrompt:
        'no perfect geometry, no vector precision, no gradients, no drop shadows, no photorealism, no 3d render, no digital UI elements, no more than three marker colors, no clean minimalism, no watermark',
      paletteLine:
        'Palette: paper white #FCFBF7, marker black #222222, pencil gray #868E96, marker red #E23E3E, marker blue #2E6FDB',
      bannedWords: ['precise vector', 'gradient', 'photorealistic', '3d render', 'polished'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FCFBF7',
        '--primary': '#222222',
        '--secondary': '#868E96',
        '--accent': '#E23E3E',
        '--accent-2': '#2E6FDB',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '亲切而即兴，像老师抓起马克笔当场给你画明白',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'wobbly marker lines on paper, stick figures mid-explanation, time-lapse sketch energy',
    },
    temperature: {
      axis: 'neutral',
      register: 'daylight-desk-casual',
      kelvinHint: '',
      promptWords: 'warm-white paper under neutral desk light with red and blue marker pops',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'fresh marker ink on paper',
      imperfection: 'ink bleed, start-stop dots, uneven ink density, pencil traces',
      promptWords: 'subtle paper grain with visible marker ink bleed',
    },
    referenceAnchors: [
      { term: 'time-lapse whiteboard explainer', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出手部残影与马克笔实拍，纯图形帧需声明 no hands in frame' },
      { term: 'MinutePhysics', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出其特定火柴人造型与片头卡——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'even desk toplight（均匀桌面顶光）',
      direction: 'top-down',
      quality: 'flat',
      fillAndShadow: 'no shadows, occasional fleeting hand shadow as authenticity easter egg',
      rim: 'none',
      atmosphere: 'plain daylight desk',
      contrastRatio: 'flat, hierarchy via line weight and marker color',
      promptLine: 'flat even desk lighting, no shadows, paper-white ambience',
    },
    feelLexicon: [
      { feel: '边画边讲', channel: 'composition', promptPhrase: 'hand-drawn diagram unfolding step by step with wobbly arrows', avoidWords: ['polished', 'finished infographic'] },
      { feel: '零距离亲切', channel: 'surface', promptPhrase: 'imperfect marker strokes with ink bleed and start-stop dots', avoidWords: ['vector precision'] },
      { feel: '重点圈注', channel: 'color', promptPhrase: 'red marker circles for emphasis and blue arrows for direction', avoidWords: ['rainbow palette'] },
    ],
    negativeDiscipline: [
      { avoid: 'perfect geometry and vector precision', insteadSay: 'wobbly hand-drawn lines with visible start and stop dots', severity: 'hard' },
      { avoid: 'gradients and drop shadows', insteadSay: 'flat marker ink on plain paper', severity: 'hard' },
      { avoid: 'more than three marker colors', insteadSay: 'black plus red and blue markers only', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：暖白纸底 #FCFBF7、黑主线 4-6px 抖动、红圈注蓝箭头、无投影无渐变。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the diagram subject, keep the marker line weight, ink colors and paper tone the same。',
    design: `# DESIGN：马克笔白板速记（ch-marker-whiteboard-sketch）v1.0

## 一、元信息与定位

- id：ch-marker-whiteboard-sketch ／ 类别：频道基因 ／ 家族：手绘讲解 ／ 年代：2011 至今 ／ 地域：英语物理科普
- 一句话 DNA：一支马克笔 + 火柴人，画的过程就是讲的过程——「我边画你边懂」的零距离感。
- 定位叙事：白纸上，一支黑色马克笔以延时快画的速度勾出火柴人、箭头和歪歪扭扭的图表，红笔圈住重点，蓝笔画出方向。笔误、洇墨、墨色不均都被保留。它相信：不完美让观众放下戒备，画的动作本身就是最好的教学节奏。
- 适用：物理、数学悖论、日常现象原理；不适用：需要权威精密感的工程题、品牌级视觉。

## 二、参考源流

- 源流：MinutePhysics（https://www.youtube.com/@minutephysics ；作者以真马克笔纸上延时创作 https://perimeterinstitute.ca/news/wizard-of-the-whiteboard-five-great-clips-from-minutephysics ）
- 对照基准：其相对论/量子系列的火柴人推演段落。
- 英文 prompt 合法锚点：hand-drawn marker sketch、time-lapse whiteboard explainer、stick figure diagram——用工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #FCFBF7 | paper white | 纸底（暖白非死白） | 约 65% |
| 主色 | #222222 | marker black | 主线条、正文字 | 约 25% |
| 次色 | #868E96 | pencil gray | 铅笔打稿、辅助线 | 约 5% |
| 强调一 | #E23E3E | marker red | 圈注、警示、重点 | ≤3% |
| 强调二 | #2E6FDB | marker blue | 箭头、方向、流程（绿 #2FA05A 仅偶用） | ≤2% |

- 马克笔纪律：颜色不超过黑 + 两色马克笔；红管重点、蓝管方向，职责不互换。
- 渐变政策：禁止渐变；深浅靠笔道叠加密度。

## 四、光线模型

- 光照模型：均匀桌面顶光，无光影戏剧。
- 阴影规则：无投影；偶见手影一闪是真实感彩蛋，不是常驻语言。
- 特效光政策：禁辉光；调色风格名：daylight-desk-neutral。

## 五、质感与瑕疵参数

- 主纹理：真实纸纹与马克笔洇墨边缘。
- 次纹理：笔道墨色不均、铅笔灰打稿痕迹。
- 颗粒等级：1（prompt 词：subtle paper grain with marker ink bleed）。
- 边缘品质：粗描边 4-6px 且抖，起笔收笔有墨点；做旧等级：无（刚画完还没干）。
- 媒介伪影：延时快画的手部残影感、叠色处墨色加深。

## 六、形状与线条

- 形状基元：火柴人、气泡、箭头、歪歪扭扭的图表——一切一笔可成。
- 线条系统：主线 4-6px 抖动粗线；辅助线铅笔灰细线；没有一条精确直线。
- 负空间政策：纸永远没画满；下一笔总有地方落。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：real marker pen sketch on white paper with visible ink texture
- 材质隐喻：力=粗箭头；时间=波浪线时间轴；能量=放射短线；人物=火柴人加表情两点一线。
- 表面处理：matte 纸面，禁光泽。

## 八、构图版式

- 默认景别语法：整页推演（一个问题画到底）、局部特写（一个火柴人的遭遇）、对比分栏（左右两种情形）。
- 视角：正视纸面（偶带轻微透视像凑近看）。
- 留白比例：≥35%；一屏一个概念推演。
- 背景政策：纯纸底；禁任何数字 UI 元素。

## 九、字体图文

- 标题与标注：全手写字（站酷快乐体/汉仪小麦体气质）；长正文回退思源黑体。
- 字号阶梯：56 / 36 / 26 / 18px；手写标注贴着图形走。
- 图内文字政策：短标注可由图像生成手写感文字（允许例外），正文由渲染层排版。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "hand-drawn marker sketch on white paper #FCFBF7, bold wobbly black #222222 line work 4 to 6px thick with visible ink bleed, stick figures and hand-drawn arrows, red #E23E3E and blue #2E6FDB marker accents only, pencil gray #868E96 guide traces, uneven ink density with start and stop dots, subtle paper grain, casual handwritten labels, time-lapse whiteboard explainer energy, playful physics diagrams, flat even desk lighting, no shadows"
- 负面短语（内联）："no perfect geometry, no vector precision, no gradients, no drop shadows, no photorealism, no 3d render, no digital UI elements, no more than three marker colors, no clean minimalism, no watermark"
- 色板行："Palette: paper white #FCFBF7, marker black #222222, pencil gray #868E96, marker red #E23E3E, marker blue #2E6FDB"
- 冲突禁词：precise vector / gradient / photorealistic / 3d render / polished。
- 示例·远景："A full-page marker diagram of two stick figures on train cars throwing a ball, wobbly speed arrows and a wavy timeline below, …[SUFFIX]"
- 示例·中景："A stick figure standing on a tilted ramp, red circle around its feet, blue arrows showing force directions, …[SUFFIX]"
- 示例·特写："Close-up of a hand-drawn light bulb with radiating dashes, ink bleeding slightly into the paper grain, …[SUFFIX]"

## 十一、动效人格

- 能量档位：medium；缓动人格：手写节奏——power3.out 描画，笔画有快有慢，跟随语速「快画慢讲」。
- 入场：ent-draw-on（一切被画出来，绝对主食，可加速做延时快画感）。
- 强调：emp-underline-draw（底线与圈注）、emp-pulse（火柴人轻搏动）；退场：trn-wipe-mask 逻辑的手擦。
- 转场：trn-wipe-mask（手擦白板）、trn-hard-cut（换页）；擦掉重画本身就是内容。
- 动效禁忌：淡入出现、机械匀速、弹性过冲——笔的世界只有画与擦。

## 复刻钥匙

- **一切被画出来**：每个图形都有笔画方向与起笔收笔墨点，淡入出现即出戏。
- **黑+红蓝三笔纪律**：主线黑 4-6px 抖动粗线，红管重点蓝管方向，第四色即散架。
- **不完美是本体**：洇墨、笔误感、墨色不均必须保留，精修矢量化即失去零距离感。

## 十二、验收清单

- [ ] 1. 每个图形都有「被画出来」的笔画方向感。
- [ ] 2. 线条粗 4-6px 且带抖动，无精确直线与正圆。
- [ ] 3. 可见洇墨、墨点与墨色不均。
- [ ] 4. 颜色不超过黑+红+蓝（绿仅偶用第三笔）。
- [ ] 5. 纸底为暖白 #FCFBF7 带纸纹，非死白。
- [ ] 6. 无渐变、无投影、无立体效果。
- [ ] 7. 手写标注贴合图形，字迹风格统一。
- [ ] 8. 火柴人有姿态表演（非静态剪贴）。
- [ ] 9. 眯眼测试：推演主线依然可循。
- [ ] 10. 与前 3 张已验收图并排看像同一个人画的。
`,
    builtIn: true,
  },
  {
    id: 'ch-documentary-graphics-hybrid',
    name: '纪实图形包混搭',
    nameEn: 'Documentary Graphics Hybrid',
    category: '频道基因',
    description: '实拍纪录片与"由真实方程驱动"的矢量图形层无缝互切：暗炭图形底、蓝橙双强调、手绘历史人物插画。图形不是装饰，是证据的延伸。',
    suitableFor: '物理实验、工程学、科学史、反直觉现象、深度纪实科普',
    palette: {
      bg: '#101820',
      primary: '#FFFFFF',
      secondary: '#94A3B8',
      accent: ['#00A7E1', '#FF7F11'],
    },
    fonts: { display: '中性无衬线（思源黑体）+ 手写公式混排', body: '思源黑体，公式保持原样' },
    mood: ['可信', '实证', '沉稳', '思辨'],
    forbidden: [
      '绝不让图形运动违反物理（必须像被真实方程驱动）',
      '绝不让实拍与图形色调脱节（同一色调里）',
      '绝不用素材库照片再现历史人物（用手绘插画）',
      '绝不用装饰性粒子与炫技转场',
      '绝不满屏图表（一屏一个物理概念）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '物理正确：波动与场线按真实方程节奏运动，图形层 power3.out 落位，允许长镜头思考',
      entranceStyle: '描边生长（ent-draw-on）场线与波形画出 + 模糊聚焦（ent-blur-focus）从实拍过渡到图形',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）实拍与动画互切 + 元素继承（trn-match-carry）实物变图解',
      notes: '波形/粒子用表达式驱动的循环（amb-float-drift 思想但物理正确）；数据用折线描画（dat-line-draw）；节奏稳、允许长镜头，重结论用 emp-count-up',
    },
    mediumClaim: 'science documentary hybrid of live-action footage and clean vector physics diagrams',
    texture: {
      heroTexture: '实拍胶片感颗粒 + 干净矢量图形层的双质感并存',
      secondary: ['手绘历史人物插画（中等描边骨骼动画感）', '圆角标注框'],
      grainLevel: 1,
      grainPromptWord: 'subtle film grain on footage, clean vector overlay',
      edgeQuality: '图形层精确矢量边缘；插画层中等手绘描边',
      agingLevel: 'none（图形层当代，实拍自然）',
    },
    lighting: {
      model: '实拍自然光；图形层平光加细辉光标记活动对象',
      shadow: '实拍自然阴影；图形层无投影',
      gradeName: 'documentary-blue-orange',
    },
    eraArtifacts: ['实拍段的胶片颗粒', '历史再现段的手绘插画质感'],
    promptKit: {
      styleSuffix:
        'science documentary hybrid frame, dark charcoal graphic background #101820, clean vector physics diagrams of waves field lines and circuits in white 2px line work, cyan blue #00A7E1 and warm orange #FF7F11 dual accent scheme, slate gray #94A3B8 secondary annotations, rounded callout frames, hand-drawn historical figure illustration with medium outlines, physically accurate motion suggested by expression-driven curves, subtle film grain, precise educational annotations, calm evidence-driven documentary mood',
      negativePrompt:
        'no decorative particles, no neon cyberpunk glow, no cartoon exaggeration, no stock photo collage, no rainbow gradients, no 3d render, no clutter, no lens flare, no watermark, no physically impossible motion, no readable text',
      paletteLine:
        'Palette: charcoal #101820, pure white #FFFFFF, slate gray #94A3B8, physics blue #00A7E1, accent orange #FF7F11',
      bannedWords: ['cyberpunk', 'neon glow', 'cartoon', 'stock photo', 'fantasy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#101820',
        '--primary': '#FFFFFF',
        '--secondary': '#94A3B8',
        '--accent': '#00A7E1',
        '--accent-2': '#FF7F11',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '实证而沉稳，像一部把公式画在实验现场之上的纪录片',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'physics diagrams over documentary footage mood, blue-orange variables, evidence-driven calm',
    },
    temperature: {
      axis: 'cool',
      register: 'documentary-neutral',
      kelvinHint: '',
      promptWords: 'cool charcoal graphics field balanced by warm orange counterpoint variables',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'film-grain footage beside clean vector overlay',
      imperfection: 'subtle film grain on footage segments only',
      promptWords: 'subtle film grain on footage, clean matte vector overlay',
    },
    referenceAnchors: [
      { term: 'science documentary hybrid', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出真实实验室器材与人物出镜，纯图解帧需声明 diagram only' },
      { term: 'Veritasium', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出主持人出镜与蓝底标题卡——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'natural footage light + flat graphics layer（实拍自然光+图形平光）',
      direction: 'natural in footage, non-directional in graphics',
      quality: 'mixed',
      fillAndShadow: 'natural shadows in footage, no shadows in graphics layer',
      rim: 'thin glow on the actively moving physics object only',
      atmosphere: 'clean lab air',
      contrastRatio: 'dark graphics base with bright white line work',
      promptLine: 'flat graphics lighting with thin glow on the active object, natural documentary light in footage segments',
    },
    feelLexicon: [
      { feel: '物理正确', channel: 'composition', promptPhrase: 'physically accurate wave and field line diagrams driven by real equations', avoidWords: ['fantasy', 'decorative particles'] },
      { feel: '双变量对话', channel: 'color', promptPhrase: 'cyan blue and warm orange marking two competing variables', avoidWords: ['rainbow', 'random color'] },
      { feel: '实证可信', channel: 'combo', promptPhrase: 'calm evidence-driven documentary mood with precise annotations', avoidWords: ['sensational', 'hype'] },
    ],
    negativeDiscipline: [
      { avoid: 'physically impossible motion', insteadSay: 'motion suggested by expression-driven physically accurate curves', severity: 'hard' },
      { avoid: 'decorative particles and neon glow', insteadSay: 'clean white 2px physics line work on charcoal', severity: 'hard' },
      { avoid: 'stock photo collage', insteadSay: 'hand-drawn historical figure illustration in rounded callout frames', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：charcoal #101820 图形底、白 2px 场线、蓝橙各管一个变量、历史人物手绘插画。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the physics subject, keep the line hierarchy and blue-orange semantics the same。',
    design: `# DESIGN：纪实图形包混搭（ch-documentary-graphics-hybrid）v1.0

## 一、元信息与定位

- id：ch-documentary-graphics-hybrid ／ 类别：频道基因 ／ 家族：实拍+图形混合纪实 ／ 年代：2011 至今 ／ 地域：英语深度科普
- 一句话 DNA：实拍实验与「由真实公式驱动」的图形层无缝互切——图形不是装饰，是证据的延伸。
- 定位叙事：镜头里是真实的实验装置，切到暗炭底的图形层：白色场线按真实方程波动，蓝橙双色标出变量。历史人物以手绘插画再现。它相信：物理正确的图形比任何修辞都有说服力。
- 适用：物理、工程、科学史、反直觉实验；不适用：轻松娱乐题、无实证支撑的观点内容。

## 二、参考源流

- 源流：Veritasium（https://www.youtube.com/@veritasium ；动画师 Ivy Tello 自述以方程驱动动画 https://ivytello.art/projects/veritasium ）
- 对照基准：其波动/电磁专题中实拍与图解互切的段落。
- 英文 prompt 合法锚点：science documentary hybrid、vector physics diagram、expression-driven motion——用工艺与学科词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #101820 | charcoal | 图形段暗底 | 约 50% |
| 主色 | #FFFFFF | pure white | 场线、波形、主文字 | 约 25% |
| 次色 | #94A3B8 | slate gray | 注释、次级线条 | 约 15% |
| 强调一 | #00A7E1 | physics blue | 变量 A、活动对象 | ≤7% |
| 强调二 | #FF7F11 | accent orange | 变量 B、结论与对比 | ≤3% |

- 双强调纪律：蓝橙各管一个变量/阵营，是对比语法不是装饰。
- 渐变政策：禁装饰渐变；实拍段保持自然调色，图形段纯色。

## 四、光线模型

- 光照模型：实拍自然光；图形层平光 + 细辉光标记活动对象。
- 阴影规则：实拍自然阴影；图形层无投影。
- 特效光政策：辉光只给正在运动的物理对象；调色风格名：documentary-blue-orange。

## 五、质感与瑕疵参数

- 主纹理：实拍胶片感颗粒 + 干净矢量图形层，双质感并存但同一色调。
- 次纹理：手绘历史人物插画、圆角标注框。
- 颗粒等级：1（prompt 词：subtle film grain on footage, clean vector overlay）。
- 边缘品质：图形层精确矢量；插画层中等手绘描边；做旧等级：无。
- 媒介伪影：实拍段胶片颗粒；历史段插画质感——两者都是「证据来源」的视觉标记。

## 六、形状与线条

- 形状基元：物理示意图词汇——波形、场线、电路、矢量箭头；圆角标注框。
- 线条系统：主场线 2px 白、辅助 1px 灰、标注引线 1px 带小箭头。
- 负空间政策：一屏一个物理概念；图形周围留大片暗底呼吸。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：science documentary hybrid of live-action footage and clean vector physics diagrams
- 材质隐喻：波=正弦曲线族；场=箭头阵列；能量=亮度；历史=手绘插画帧。
- 表面处理：图形段 matte 暗底；禁玻璃拟物。

## 八、构图版式

- 默认景别语法：实拍中景（实验现场）、图解全屏（原理推演）、分屏对照（现象 vs 原理）。
- 视角：图形段正视平面；实拍段自然机位。
- 留白比例：图形段 ≥45%；同屏变量 ≤2 组。
- 背景政策：图形段纯 #101820；禁背景装饰图案。

## 九、字体图文

- 标题与标注：中性无衬线（思源黑体）；公式手写体或 LaTeX 原样混排。
- 字号阶梯：56 / 34 / 24 / 16px；变量名与曲线同色（蓝变量配蓝曲线）。
- 图内文字政策：标注由渲染层排版；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "science documentary hybrid frame, dark charcoal graphic background #101820, clean vector physics diagrams of waves field lines and circuits in white 2px line work, cyan blue #00A7E1 and warm orange #FF7F11 dual accent scheme, slate gray #94A3B8 secondary annotations, rounded callout frames, hand-drawn historical figure illustration with medium outlines, physically accurate motion suggested by expression-driven curves, subtle film grain, precise educational annotations, calm evidence-driven documentary mood"
- 负面短语（内联）："no decorative particles, no neon cyberpunk glow, no cartoon exaggeration, no stock photo collage, no rainbow gradients, no 3d render, no clutter, no lens flare, no watermark, no physically impossible motion, no readable text"
- 色板行："Palette: charcoal #101820, pure white #FFFFFF, slate gray #94A3B8, physics blue #00A7E1, accent orange #FF7F11"
- 冲突禁词：cyberpunk / neon glow / cartoon / stock photo / fantasy。
- 示例·远景："A full-frame physics diagram of two wave sources interfering, white ripple circles overlapping with blue and orange crest markers, …[SUFFIX]"
- 示例·中景："A pendulum diagram beside a hand-drawn portrait of a 19th century scientist in a rounded callout frame, …[SUFFIX]"
- 示例·特写："Close-up of a circuit node with orange current arrows flowing through white wire lines, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：物理正确——波动与场线按真实方程节奏运动，图形层 power3.out 落位，允许长镜头思考。
- 入场：ent-draw-on（场线与波形画出）、ent-blur-focus（实拍过渡到图形）。
- 强调：emp-count-up（实验数据揭晓）、emp-pulse（当前变量搏动）；退场：ext-shrink-fade。
- 转场：trn-defocus-dissolve（实拍与动画互切）、trn-match-carry（实物变图解，招牌）。
- 数据：dat-line-draw（趋势）、dat-bar-grow（对比）；动效禁忌：装饰粒子、炫技转场、违反物理的运动。

## 复刻钥匙

- **物理正确的图形**：波形与场线必须像被真实方程驱动，违反物理的运动即失去可信度。
- **蓝橙双变量语法**：蓝橙各管一个变量/阵营，是对比语法不是装饰——混用即散架。
- **实拍与图形同色调**：暗炭图形底与实拍段共享一套调色，色调脱节即出戏。

## 十二、验收清单

- [ ] 1. 图形段底色为 #101820，实拍与图形同一色调。
- [ ] 2. 蓝橙各管一个变量，语义不混。
- [ ] 3. 波形/场线形态物理正确（可被内行认可）。
- [ ] 4. 历史人物为手绘插画，非照片素材。
- [ ] 5. 图形层白线分级清晰（主 2px/辅 1px）。
- [ ] 6. 实拍段有轻微胶片颗粒，图形段干净。
- [ ] 7. 无装饰粒子、无霓虹、无 3D 渲染。
- [ ] 8. 一屏一个物理概念，标注克制。
- [ ] 9. 眯眼测试：活动的物理对象是视觉重心。
- [ ] 10. 与前 3 张已验收图并排看像同一部纪录片的图形包。
`,
    builtIn: true,
  },
  {
    id: 'ch-gumdrop-simulation',
    name: '软糖生物模拟',
    nameEn: 'Gumdrop Simulation',
    category: '频道基因',
    description: '一群软糖小人真的在"跑仿真"：柔光 3D 马卡龙世界、哑光软胶材质、图表从地里长出来。蠢萌与严谨并存的演化博弈剧场。',
    suitableFor: '演化生物学、博弈论、概率统计、经济模拟、群体行为',
    palette: {
      bg: '#EAF4F4',
      primary: '#33475B',
      secondary: '#7FC98F',
      accent: ['#4C9BE8', '#F5A623'],
    },
    fonts: { display: '圆体无衬线（汉仪润圆/阿里巴巴普惠体 Round 气质）', body: '思源黑体 / 阿里巴巴普惠体' },
    mood: ['蠢萌', '严谨', '柔和', '仿真感'],
    forbidden: [
      '绝不出现硬阴影与锐利高光反射（全局柔光箱照明）',
      '绝不让图表脱离 3D 场景（必须从地里长出来）',
      '绝不让小人"表演"（行为必须遵循真实规则涌现）',
      '绝不用高对比高饱和色（马卡龙低饱和是本体）',
      '绝不加贴图细节（纯色材质世界）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '软胶物理：back.out(1.4) 蹦跳位移带 squash and stretch，群体行为错峰涌现',
      entranceStyle: '弹性放大（ent-pop-scale）小人诞生式弹入 + 自下升起（ent-rise）图表从地面长出',
      transitionStyle: '整体推移（trn-push）换仿真场地 + 拉远揭示（cam-pull-back）看群体全貌',
      notes: '小人蹦跳是基本移动单元（squash 4-8%）；群体用列表错峰（cho-stagger-list）涌现；柱状图用条形生长（dat-bar-grow）与场景同空间；允许"看仿真跑"的长镜头',
    },
    mediumClaim: 'soft matte 3D simulation render with clay-like untextured materials',
    texture: {
      heroTexture: '哑光软胶 3D 材质，无贴图纯色',
      secondary: ['淡淡环境光遮蔽（AO）', '柔和地面接触影'],
      grainLevel: 0,
      grainPromptWord: 'smooth matte render, no grain',
      edgeQuality: '圆润无棱角的软胶边缘',
      agingLevel: 'none（玩具刚拆封）',
    },
    lighting: {
      model: '柔光箱式全局照明，光从四面温柔包裹',
      shadow: '无硬影；只有淡淡环境光遮蔽与柔接触影',
      gradeName: 'macaron-softbox',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'soft 3D simulation scene, cute teardrop blob creatures with simple dot eyes on a pastel green #7FC98F field, matte clay-like untextured materials, pale aqua sky #EAF4F4, blue #4C9BE8 and orange #F5A623 creature accents, gentle softbox studio lighting with faint ambient occlusion and no hard shadows, rounded everything, floating bar charts growing out of the ground within the scene, macaron low-saturation palette, playful yet rigorous simulation aesthetic, toylike science experiment world',
      negativePrompt:
        'no hard shadows, no sharp specular highlights, no surface textures, no realistic skin, no high contrast colors, no photorealism, no outlines, no dramatic lighting, no clutter, no watermark, no text',
      paletteLine:
        'Palette: pale aqua #EAF4F4, deep slate #33475B, meadow green #7FC98F, blob blue #4C9BE8, accent orange #F5A623',
      bannedWords: ['photorealistic', 'dramatic lighting', 'textured', 'gritty', 'high contrast'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EAF4F4',
        '--primary': '#33475B',
        '--secondary': '#7FC98F',
        '--accent': '#4C9BE8',
        '--accent-2': '#F5A623',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '蠢萌而严谨，像一盒被上帝随手撒开正在跑仿真的软糖',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'soft blob creatures on macaron field, chart growing from ground, toylike simulation world',
    },
    temperature: {
      axis: 'neutral',
      register: 'macaron-soft',
      kelvinHint: '',
      promptWords: 'pale aqua sky over meadow green field, gentle low-saturation warmth',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'matte soft-gel toy skin',
      imperfection: 'none, untextured pure-color materials',
      promptWords: 'smooth matte clay-like render, no grain, no surface texture',
    },
    referenceAnchors: [
      { term: 'soft 3D simulation render', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出 UI 面板与进度条等仿真界面元素，纯场景帧需声明 no interface elements' },
      { term: 'Primer', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出其标志性圆礼帽 blob 造型——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'softbox global illumination（柔光箱全局照明）',
      direction: 'wrapped from all sides',
      quality: 'soft',
      fillAndShadow: 'no hard shadows, faint ambient occlusion and soft contact shadows only',
      rim: 'none',
      atmosphere: 'clean bright playroom air',
      contrastRatio: 'low contrast, bright and even',
      promptLine: 'gentle softbox lighting from all sides, faint ambient occlusion, soft contact shadows, no hard shadows',
    },
    feelLexicon: [
      { feel: '规则涌现', channel: 'composition', promptPhrase: 'blob creature groups behaving by simple rules across a shared field', avoidWords: ['staged drama', 'posed'] },
      { feel: '玩具亲和', channel: 'surface', promptPhrase: 'rounded teardrop creatures with simple dot eyes and matte gel skin', avoidWords: ['realistic skin', 'uncanny'] },
      { feel: '数据同场', channel: 'composition', promptPhrase: 'bar charts growing out of the ground within the scene', avoidWords: ['floating UI overlay'] },
    ],
    negativeDiscipline: [
      { avoid: 'hard shadows and sharp highlights', insteadSay: 'soft wrapped lighting with faint contact shadows', severity: 'hard' },
      { avoid: 'surface textures', insteadSay: 'pure-color matte clay-like materials', severity: 'hard' },
      { avoid: 'high contrast colors', insteadSay: 'macaron low-saturation palette', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：pale aqua 天 #EAF4F4、meadow green 地 #7FC98F、蓝橙两群语义色、图表从地里长出。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the simulation event, keep the field, sky and creature materials the same。',
    design: `# DESIGN：软糖生物模拟（ch-gumdrop-simulation）v1.0

## 一、元信息与定位

- id：ch-gumdrop-simulation ／ 类别：频道基因 ／ 家族：仿真演示 3D ／ 年代：2018 至今 ／ 地域：英语数理科普
- 一句话 DNA：一群软糖小人真的在「跑仿真」——柔和 3D 场景里，演化博弈自己演给你看，蠢萌与严谨并存。
- 定位叙事：天青色的天空下，水滴形的软胶小人在马卡龙绿的草地上蹦跳觅食，柱状图从地里长出来实时记录它们的存活率。没有表演，只有规则与涌现。它相信：让观众亲眼看到仿真跑完，比任何结论都可信。
- 适用：演化生物学、博弈论、概率统计、经济模拟；不适用：历史人文、需要真实材质的工程题。

## 二、参考源流

- 源流：Primer 频道（https://www.youtube.com/c/primerlearning ；开源工具 https://github.com/Helpsypoo/primerpython ）
- 对照基准：其自然选择/囚徒困境系列的仿真场景。
- 英文 prompt 合法锚点：soft 3D simulation render、matte clay materials、blob creatures——用材质与形态词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #EAF4F4 | pale aqua | 天空底 | 约 40% |
| 主色 | #33475B | deep slate | 文字、图表轴线 | 约 10% |
| 次色 | #7FC98F | meadow green | 草地、环境 | 约 30% |
| 强调一 | #4C9BE8 | blob blue | 小人主群体 | ≤12% |
| 强调二 | #F5A623 | accent orange | 对照组小人、焦点数据 | ≤8% |

- 马卡龙纪律：明亮低对比、低饱和；蓝橙两群小人是实验组与对照组的语义色。
- 渐变政策：禁贴图与图案；材质纯色，过渡靠光照。

## 四、光线模型

- 光照模型：柔光箱式全局照明，光从四面温柔包裹。
- 阴影规则：无硬影；只有淡淡环境光遮蔽与柔接触影。
- 特效光政策：禁辉光与体积光；调色风格名：macaron-softbox。

## 五、质感与瑕疵参数

- 主纹理：哑光软胶 3D 材质，无贴图纯色。
- 次纹理：淡淡 AO、柔和地面接触影。
- 颗粒等级：0（prompt 词：smooth matte render, no grain）。
- 边缘品质：圆润无棱角软胶边缘；做旧等级：无。
- 媒介伪影：无——干净是仿真可信度的一部分。

## 六、形状与线条

- 形状基元：水滴形小人、圆角柱状图、圆润树木浆果——一切圆润。
- 描边系统：无描边；形体靠光照与色彩区分。
- 负空间政策：草地与天空大面积留白；同屏小人群 ≤2 组语义色。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：soft matte 3D simulation render with clay-like untextured materials
- 材质隐喻：种群=色彩分组的小人；资源=浆果小球；数据=从地里长出的圆角柱。
- 表面处理：matte 软胶，高光极弱且大而柔。

## 八、构图版式

- 默认景别语法：仿真场全景（群体行为）、小人中景（个体决策）、图表并置（数据涌现）。
- 视角：轻俯视 15-25 度（上帝视角看仿真）；地平线在画面上 1/3。
- 留白比例：≥35%；图表与场景同空间（从地面长出）。
- 背景政策：纯色天空 + 草地；禁背景装饰细节。

## 九、字体图文

- 标题：圆体无衬线（汉仪润圆/阿里巴巴普惠体 Round 气质）；正文：思源黑体。
- 字号阶梯：60 / 38 / 26 / 18px；数据标签跟随图表浮动。
- 图内文字政策：文字由渲染层排版；图像生成默认 "no text, no letters"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "soft 3D simulation scene, cute teardrop blob creatures with simple dot eyes on a pastel green #7FC98F field, matte clay-like untextured materials, pale aqua sky #EAF4F4, blue #4C9BE8 and orange #F5A623 creature accents, gentle softbox studio lighting with faint ambient occlusion and no hard shadows, rounded everything, floating bar charts growing out of the ground within the scene, macaron low-saturation palette, playful yet rigorous simulation aesthetic, toylike science experiment world"
- 负面短语（内联）："no hard shadows, no sharp specular highlights, no surface textures, no realistic skin, no high contrast colors, no photorealism, no outlines, no dramatic lighting, no clutter, no watermark, no text"
- 色板行："Palette: pale aqua #EAF4F4, deep slate #33475B, meadow green #7FC98F, blob blue #4C9BE8, accent orange #F5A623"
- 冲突禁词：photorealistic / dramatic lighting / textured / gritty / high contrast。
- 示例·远景："A wide simulation field where twenty blue and orange blob creatures forage among berry bushes, a bar chart growing from the ground at the side, …[SUFFIX]"
- 示例·中景："Two blob creatures facing each other beside a shared berry, one blue one orange, decision moment, …[SUFFIX]"
- 示例·特写："Close-up of a single blob creature mid-hop with gentle squash deformation, soft contact shadow below, …[SUFFIX]"

## 十一、动效人格

- 能量档位：medium；缓动人格：软胶物理——back.out(1.4) 蹦跳位移带 squash and stretch，群体行为错峰涌现。
- 入场：ent-pop-scale（小人诞生弹入）、ent-rise（图表从地面长出，招牌）。
- 强调：emp-pulse（焦点小人搏动）、emp-count-up（存活数滚动）；退场：ext-shrink-fade（淘汰个体缩小消失）。
- 转场：trn-push（换仿真场地）、cam-pull-back（拉远看群体全貌）；群组：cho-stagger-list（群体涌现错峰）。
- 数据：dat-bar-grow（柱状图与场景同空间生长）；动效禁忌：硬影闪烁、表演式动作、脱离规则的戏剧化。

## 复刻钥匙

- **柔光箱软胶世界**：全局无硬影无锐利高光，水滴形小人圆润无棱角——硬光即出戏。
- **蓝橙两群语义色**：实验组与对照组各占一色，小人颜色即实验设计。
- **图表从地里长出**：数据与场景同空间同光照，悬浮 UI 图表即失去仿真感。

## 十二、验收清单

- [ ] 1. 全局无硬阴影、无锐利高光。
- [ ] 2. 小人为水滴形软胶质感，圆润无棱角。
- [ ] 3. 蓝橙两群语义分明（实验组/对照组）。
- [ ] 4. 图表从地面长出，与场景同空间同光照。
- [ ] 5. 材质纯色无贴图，色板五色内。
- [ ] 6. 天地色比例稳定（天约 40%、地约 30%）。
- [ ] 7. 低饱和马卡龙调，无高对比冲撞。
- [ ] 8. 小人行为像规则涌现，非摆拍。
- [ ] 9. 眯眼测试：群体分布与图表趋势依然可读。
- [ ] 10. 与前 3 张已验收图并排看像同一场仿真。
`,
    builtIn: true,
  },
  {
    id: 'ch-precision-teardown-3d',
    name: '精密产品解剖',
    nameEn: 'Precision Teardown 3D',
    category: '频道基因',
    description: '把真实硬件建到螺丝级精度再沿轴线悬浮拆开：PBR 写实材质、三点棚光、电流青自发光。"上帝视角的拆机直播"。',
    suitableFor: '半导体、硬件拆解、工程机械、航天结构、精密制造',
    palette: {
      bg: '#10151D',
      primary: '#E8EDF2',
      secondary: '#56637A',
      accent: ['#C97B3D', '#35C4DC'],
    },
    fonts: { display: '工程标签系统（思源黑体 + 等宽编号）', body: '思源黑体 / Noto Sans SC' },
    mood: ['精密', '洁净', '沉稳', '硬核'],
    forbidden: [
      '绝不让零件斜飞乱散（拆解必须沿真实装配轴线匀速滑开）',
      '绝不虚构材质（必须还原真实工艺：丝印、焊点、绿油）',
      '绝不让标注引线倾斜（引线始终水平/垂直）',
      '绝不用戏剧化彩色灯光污染材质本色',
      '绝不加弹性与卡通动效（机械世界无弹跳）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '机械匀速：爆炸图分层沿轴线滑开（机械语义豁免匀速），镜头 power4.inOut 推拉，零弹性',
      entranceStyle: '遮罩揭示（ent-mask-reveal）产品整体亮相 + 方向滑入（ent-slide-fade）零件沿装配轴滑入定位',
      transitionStyle: '缩放穿越（trn-zoom-through）无限推近变焦（宏观到晶体管）+ 缓推（cam-push-in）沉稳逼近',
      notes: '爆炸图拆解是招牌：零件沿轴线匀速滑开、错峰启动（cho-stagger-list）；电流用描边生长（ent-draw-on）沿铜箔路径流动；标注文字打字机式合法',
    },
    mediumClaim: 'photorealistic PBR 3D render of electronic hardware in a dark studio',
    texture: {
      heroTexture: 'PBR 写实材质：阳极氧化铝、PCB 绿油、铜箔',
      secondary: ['洁净无尘的表面丝印与焊点细节', '电子流自发光青色路径'],
      grainLevel: 0,
      grainPromptWord: 'clean studio render, no grain',
      edgeQuality: '真实工业形态边缘，加工精度感',
      agingLevel: 'none（出厂新品状态）',
    },
    lighting: {
      model: '三点摄影棚光 + HDRI 环境反射，材质本色为主',
      shadow: '柔和棚影，深灰不纯黑',
      gradeName: 'studio-teardown-neutral',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'photorealistic 3D exploded view of electronic hardware, components floating apart along a single assembly axis with even spacing, dark studio background #10151D, PBR materials of anodized aluminum, green PCB solder mask and copper #C97B3D traces, glowing cyan #35C4DC electron flow paths, three-point studio lighting with HDRI reflections, thin horizontal callout lines with small labels, dust-free clinical precision, engineering documentary mood, extreme macro capability from device scale down to transistor scale',
      negativePrompt:
        'no scattered random parts, no cartoon style, no dramatic colored lighting, no dirt or wear, no fantasy glow, no fisheye distortion, no cluttered labels, no watermark, no lens flare, no plastic toy look, no readable text',
      paletteLine:
        'Palette: dark studio #10151D, silver white #E8EDF2, steel gray #56637A, copper #C97B3D, electron cyan #35C4DC',
      bannedWords: ['cartoon', 'toy', 'grunge', 'fantasy', 'dramatic neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#10151D',
        '--primary': '#E8EDF2',
        '--secondary': '#56637A',
        '--accent': '#C97B3D',
        '--accent-2': '#35C4DC',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '精密而昂贵，像无尘室里被无声悬浮拆开的一部旗舰手机',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'exploded hardware along one axis, PBR aluminum and copper, clinical studio precision',
    },
    temperature: {
      axis: 'cool',
      register: 'studio-engineering-cool',
      kelvinHint: '棚光约 5000-5600K',
      promptWords: 'neutral-cool dark studio with warm copper traces and cyan electron accents',
    },
    surface: {
      finish: 'mixed',
      tactileWord: 'anodized aluminum and PCB solder mask',
      imperfection: 'none, dust-free factory-new surfaces',
      promptWords: 'physically accurate PBR materials, dust-free clinical finish, no grain',
    },
    referenceAnchors: [
      { term: 'photorealistic exploded view', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '易带出标注文字与编号，无字幕帧需声明 no readable text' },
      { term: 'Branch Education', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出其特定配色标注系统与品牌手机外观——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'three-point studio light + HDRI reflections（三点棚光+HDRI）',
      direction: 'key from upper front-left, rim from back',
      quality: 'soft',
      fillAndShadow: 'soft studio shadows in deep gray, never pure black',
      rim: 'subtle HDRI edge reflections on aluminum',
      atmosphere: 'dust-free clinical air',
      contrastRatio: 'mid-contrast studio, materials keep native color',
      promptLine: 'three-point studio lighting with HDRI reflections, soft gray shadows, cyan self-glow limited to electron paths',
    },
    feelLexicon: [
      { feel: '螺丝级精度', channel: 'composition', promptPhrase: 'components floating apart along a single assembly axis with even spacing', avoidWords: ['scattered', 'random'] },
      { feel: '工艺真实', channel: 'surface', promptPhrase: 'anodized aluminum, green solder mask and copper traces with silkscreen details', avoidWords: ['toy plastic', 'fantasy material'] },
      { feel: '电流可视', channel: 'light', promptPhrase: 'glowing cyan electron flow paths along real circuitry', avoidWords: ['fantasy glow', 'neon everywhere'] },
    ],
    negativeDiscipline: [
      { avoid: 'scattered random parts', insteadSay: 'layers sliding apart evenly along one assembly axis', severity: 'hard' },
      { avoid: 'dramatic colored lighting', insteadSay: 'neutral three-point studio light preserving material color', severity: 'hard' },
      { avoid: 'cartoon or toy look', insteadSay: 'photorealistic PBR engineering render', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：dark studio #10151D、单轴等距爆炸、铝/铜/绿油材质本色、青色电流唯一自发光。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the hardware subject, keep the studio lighting, axis discipline and material palette the same。',
    design: `# DESIGN：精密产品解剖（ch-precision-teardown-3d）v1.0

## 一、元信息与定位

- id：ch-precision-teardown-3d ／ 类别：频道基因 ／ 家族：写实工程 3D ／ 年代：2019 至今 ／ 地域：英语硬件科普
- 一句话 DNA：把真实硬件建到螺丝级精度，再一层层悬浮拆开、显微级推近——「上帝视角的拆机直播」。
- 定位叙事：深灰蓝的摄影棚里，一部手机悬浮着沿装配轴线无声拆开：铝壳、屏蔽罩、主板、芯片，每层等距悬停。镜头推近到铜箔之间，青色电流沿真实电路流动。它相信：精度本身就是奇观。
- 适用：半导体、硬件、工程机械、航天器结构；不适用：抽象概念、人文叙事、轻松幽默题。

## 二、参考源流

- 源流：Branch Education（https://www.youtube.com/@BranchEducation ；官网 https://branch.education/how-does-computer-hardware-work ；以实物拆解翻模、Blender 制作）
- 对照基准：其手机/CPU 拆解系列的爆炸图与显微推近段落。
- 英文 prompt 合法锚点：photorealistic exploded view、PBR hardware render、engineering documentary lighting——用工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #10151D | dark studio | 摄影棚暗底 | 约 45% |
| 主色 | #E8EDF2 | silver white | 铝壳、高光、文字 | 约 25% |
| 次色 | #56637A | steel gray | 中间调结构、标注引线 | 约 15% |
| 强调一 | #C97B3D | copper | 铜箔、导体、暖材质 | ≤10% |
| 强调二 | #35C4DC | electron cyan | 电流自发光路径 | ≤5% |

- 材质本色纪律：颜色来自真实材料（铝/铜/绿油），不做风格化染色。
- 渐变政策：只允许物理正确的反射渐变；禁装饰渐变。

## 四、光线模型

- 光照模型：三点摄影棚光 + HDRI 环境反射，材质本色为主。
- 阴影规则：柔和棚影，深灰不纯黑。
- 特效光政策：自发光只给电子流路径；调色风格名：studio-teardown-neutral。

## 五、质感与瑕疵参数

- 主纹理：PBR 写实材质——阳极氧化铝、PCB 绿油、铜箔。
- 次纹理：表面丝印、焊点细节（还原真实工艺）。
- 颗粒等级：0（prompt 词：clean studio render, no grain）。
- 边缘品质：真实工业形态边缘，加工精度感；做旧等级：无（出厂新品）。
- 媒介伪影：无——洁净无尘是本风格的可信度语言。

## 六、形状与线条

- 形状基元：真实工业形态（不简化不卡通化）；标注用细引线 + 无衬线标签。
- 线条系统：引线 1px 始终水平/垂直折线；编号用等宽字体。
- 负空间政策：暗棚底即留白；同屏拆解层 ≤6 层。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：photorealistic PBR 3D render of electronic hardware in a dark studio
- 材质隐喻：数据流=青色自发光路径；层级=沿轴线的悬浮间距；重要性=镜头距离。
- 表面处理：真实材质各归其位——铝哑光、玻璃反射、绿油半光。

## 八、构图版式

- 默认景别语法：整机悬浮（建立对象）、爆炸图全景（层级结构）、显微特写（晶体管级细节）。
- 视角：3/4 俯视工程视角为主；爆炸轴垂直或水平于画面。
- 留白比例：≥40%；标注一屏 ≤5 条。
- 背景政策：纯暗棚底 + 极轻渐晕；禁环境道具。

## 九、字体图文

- 标题与标签：思源黑体（工程标签系统），编号一律等宽字体。
- 字号阶梯：56 / 32 / 22 / 15px；标签全大写、字距略松。
- 图内文字政策：标注由渲染层排版；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "photorealistic 3D exploded view of electronic hardware, components floating apart along a single assembly axis with even spacing, dark studio background #10151D, PBR materials of anodized aluminum, green PCB solder mask and copper #C97B3D traces, glowing cyan #35C4DC electron flow paths, three-point studio lighting with HDRI reflections, thin horizontal callout lines with small labels, dust-free clinical precision, engineering documentary mood, extreme macro capability from device scale down to transistor scale"
- 负面短语（内联）："no scattered random parts, no cartoon style, no dramatic colored lighting, no dirt or wear, no fantasy glow, no fisheye distortion, no cluttered labels, no watermark, no lens flare, no plastic toy look, no readable text"
- 色板行："Palette: dark studio #10151D, silver white #E8EDF2, steel gray #56637A, copper #C97B3D, electron cyan #35C4DC"
- 冲突禁词：cartoon / toy / grunge / fantasy / dramatic neon。
- 示例·远景："A smartphone hovering in a dark studio, its layers exploded vertically with even gaps, aluminum shell to logic board, …[SUFFIX]"
- 示例·中景："A logic board with its shielding lifted away, copper traces catching studio light, one chip highlighted by a horizontal callout line, …[SUFFIX]"
- 示例·特写："Extreme macro of transistor gates on a die, cyan electron flow pulsing through copper interconnects, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：机械匀速——爆炸图分层沿轴线滑开（机械语义豁免匀速），镜头 power4.inOut 推拉，零弹性。
- 入场：ent-mask-reveal（产品整体亮相）、ent-slide-fade（零件沿装配轴滑入定位）。
- 强调：ent-draw-on（电流沿铜箔路径流动）、emp-pulse（当前零件低幅点亮）；退场：ext-mask-close。
- 转场：trn-zoom-through（宏观到晶体管的无限推近，招牌）、cam-push-in（沉稳逼近）；群组：cho-stagger-list（拆解层错峰启动）。
- 动效禁忌：弹跳、抖动、零件乱飞、戏剧化镜头晃动。

## 复刻钥匙

- **单轴等距爆炸**：零件沿真实装配轴线匀速滑开、层间距均匀，斜飞乱散即失去工程感。
- **真实工艺材质**：阳极铝、PCB 绿油、铜箔丝印必须可辨认，虚构材质即失去可信度。
- **青色电流自发光**：电子流是唯一自发光元素沿真实电路流动，彩色戏剧灯即出戏。

## 十二、验收清单

- [ ] 1. 拆解沿单一装配轴线，层间距均匀。
- [ ] 2. 材质可辨认真实工艺（铝/铜/绿油/丝印）。
- [ ] 3. 标注引线全部水平/垂直，编号等宽。
- [ ] 4. 电流自发光只有青色一族。
- [ ] 5. 棚光柔和，无戏剧彩色灯。
- [ ] 6. 表面洁净无尘无磨损。
- [ ] 7. 无卡通化、无玩具塑料感。
- [ ] 8. 暗底渐晕极轻（≤0.15）。
- [ ] 9. 眯眼测试：拆解层级结构依然清晰。
- [ ] 10. 与前 3 张已验收图并排看像同一间摄影棚拆机。
`,
    builtIn: true,
  },
  {
    id: 'ch-animated-cutaway-atlas',
    name: '机械透视图鉴',
    nameEn: 'Animated Cutaway Atlas',
    category: '频道基因',
    description: '会动的百科全书剖面图：浅灰底哑光渲染、橙色运动件、蓝色流体箭头、编号标签系统。机构永动循环，可读性压倒氛围。',
    suitableFor: '发动机原理、乐器构造、动物解剖、建筑结构、机械如何工作',
    palette: {
      bg: '#ECEFF1',
      primary: '#263238',
      secondary: '#90A4AE',
      accent: ['#FF6D00', '#0288D1'],
    },
    fonts: { display: '图鉴式标签排布（思源黑体 + 方正兰亭细黑）', body: '思源黑体 / Noto Sans SC' },
    mood: ['百科感', '清晰', '催眠匀速', '功能主义'],
    forbidden: [
      '绝不用颜色做装饰（橙=运动件、蓝=流体、灰=静止件，颜色即功能）',
      '绝不加戏剧光影（光照平到没有戏剧性，可读性压倒氛围）',
      '绝不让机构运动有起止顿挫（永动式无缝 loop）',
      '绝不省略剖切面标记（剖面用斜线填充或纯色）',
      '绝不用手绘抖动线条（图鉴级精确）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '催眠匀速：机构循环运转走匀速（机械语义豁免），标签与镜头 power2.inOut 温和',
      entranceStyle: '遮罩揭示（ent-mask-reveal）剖面切开露出内部 + 描边生长（ent-draw-on）引线与编号浮现',
      transitionStyle: '缓推（cam-push-in）逼近机构细节 + 横移（cam-pan）沿机构巡览，硬切降到最少',
      notes: '活塞齿轮做无缝循环 loop（呼吸保活 amb-breathing 思想的机械版）；流向箭头沿路径描画（ent-draw-on）；镜头环绕缓慢，节奏催眠般匀速',
    },
    mediumClaim: 'matte 3D encyclopedia cutaway render with functional color coding',
    texture: {
      heroTexture: '低反射哑光 3D 渲染（图鉴感非写实感）',
      secondary: ['剖切面斜线填充或纯色标记', '流向箭头与编号标签'],
      grainLevel: 0,
      grainPromptWord: 'clean matte diagram surface, no grain',
      edgeQuality: '精确机械形态边缘，图鉴级清晰',
      agingLevel: 'none（百科插图永远崭新）',
    },
    lighting: {
      model: '均匀软光、几乎无投影，保证信息可读',
      shadow: '极浅接触影或无影',
      gradeName: 'encyclopedia-even-light',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'animated technical cutaway diagram, machine cross-section on light gray background #ECEFF1, matte low-reflection 3D render in encyclopedia illustration style, functional color coding with orange #FF6D00 moving parts, blue #0288D1 fluid and airflow arrows and neutral gray #90A4AE static housing, cross-section faces marked with diagonal hatching, numbered labels connected by thin leader lines, even shadowless lighting for maximum readability, perpetual looping mechanism aesthetic, infographic clarity over atmosphere, precise mechanical forms',
      negativePrompt:
        'no dramatic lighting, no decorative colors, no photorealistic reflections, no hand-drawn wobble, no grunge texture, no dark moody background, no motion blur, no clutter, no watermark, no cartoon style, no readable text',
      paletteLine:
        'Palette: light gray #ECEFF1, ink slate #263238, machine gray #90A4AE, moving-part orange #FF6D00, fluid blue #0288D1',
      bannedWords: ['dramatic', 'moody', 'photorealistic reflections', 'grunge', 'cartoon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#ECEFF1',
        '--primary': '#263238',
        '--secondary': '#90A4AE',
        '--accent': '#FF6D00',
        '--accent-2': '#0288D1',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '清晰而催眠，像一页永动运转的百科全书剖面图',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'encyclopedia cutaway with functional color coding, numbered leader lines, even shadowless clarity',
    },
    temperature: {
      axis: 'neutral',
      register: 'encyclopedia-neutral',
      kelvinHint: '',
      promptWords: 'neutral light-gray page with orange moving parts and blue flow arrows',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'matte diagram print',
      imperfection: 'none, encyclopedia plates stay pristine',
      promptWords: 'clean matte low-reflection render, diagram-grade clarity, no grain',
    },
    referenceAnchors: [
      { term: 'technical cutaway diagram', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出编号文字与图例表格，无字幕帧需声明 no readable text' },
      { term: 'Stephen Biesty cross-section tradition', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '剖面书传统锚可能带出手绘水彩质感与人群小人，需重申 matte 3D render' },
    ],
    lightingScript: {
      keySource: 'even soft diagram light（均匀软光）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'nearly shadowless, faint contact shadows at most',
      rim: 'none',
      atmosphere: 'clean encyclopedia page',
      contrastRatio: 'low, readability first',
      promptLine: 'even shadowless diagram lighting for maximum readability, faint contact shadows only',
    },
    feelLexicon: [
      { feel: '颜色即功能', channel: 'color', promptPhrase: 'orange moving parts, blue fluid arrows, gray static housing', avoidWords: ['decorative colors'] },
      { feel: '图鉴级清晰', channel: 'composition', promptPhrase: 'numbered labels connected by thin straight leader lines around the margin', avoidWords: ['cluttered', 'chaotic'] },
      { feel: '永动循环', channel: 'combo', promptPhrase: 'perpetual looping mechanism aesthetic with mid-cycle pistons', avoidWords: ['frozen dead pose'] },
    ],
    negativeDiscipline: [
      { avoid: 'dramatic lighting and moody darkness', insteadSay: 'even shadowless lighting on a light gray page', severity: 'hard' },
      { avoid: 'decorative colors', insteadSay: 'functional color coding: orange motion, blue flow, gray structure', severity: 'hard' },
      { avoid: 'hand-drawn wobble', insteadSay: 'precise mechanical forms with diagram-grade edges', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：light gray #ECEFF1 页底、橙动件蓝流体灰壳体、剖切面斜线标记、引线水平垂直。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the machine subject, keep the color coding, cutaway angle and label system the same。',
    design: `# DESIGN：机械透视图鉴（ch-animated-cutaway-atlas）v1.0

## 一、元信息与定位

- id：ch-animated-cutaway-atlas ／ 类别：频道基因 ／ 家族：技术剖面图鉴 ／ 年代：纸质剖面书传统 + 当代 3D ／ 地域：英语技术插画传统
- 一句话 DNA：会动的百科全书剖面图——半透明外壳下每个零件按真实节拍循环运转，颜色即功能。
- 定位叙事：浅灰的图鉴页上，一台发动机被剖开：橙色的活塞在运转、蓝色箭头标出气流、灰色壳体静静托着一切，编号引线整齐排布。机构永动循环，看十分钟也不腻。它相信：可读性压倒氛围，颜色必须承载功能。
- 适用：发动机、乐器、动物解剖、建筑结构等「如何工作」题；不适用：情绪叙事、品牌氛围片。

## 二、参考源流

- 源流：Animagraffs / Jacob O'Neal（https://animagraffs.com ；访谈 https://technicalillustrators.org/2019/08/animagraffs-by-jacob-oneal/ ），谱系上溯 Stephen Biesty 的剖面书传统。
- 对照基准：其发动机/枪械机构的循环运转剖面图。
- 英文 prompt 合法锚点：technical cutaway diagram、encyclopedia illustration、functional color coding——用图鉴工艺词（已故传统合法表述），不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #ECEFF1 | light gray | 图鉴页底 | 约 45% |
| 主色 | #263238 | ink slate | 文字、轮廓深部 | 约 10% |
| 次色 | #90A4AE | machine gray | 静止件、壳体 | 约 30% |
| 强调一 | #FF6D00 | moving-part orange | 运动件（唯一语义） | ≤10% |
| 强调二 | #0288D1 | fluid blue | 流体/气流箭头（唯一语义） | ≤5% |

- 功能用色铁律：橙=运动件、蓝=流体、灰=静止件——观众三秒学会图例。
- 渐变政策：禁装饰渐变；哑光材质的柔和明暗过渡合法。

## 四、光线模型

- 光照模型：均匀软光、几乎无投影，保证信息可读。
- 阴影规则：极浅接触影或无影。
- 特效光政策：禁辉光与体积光；调色风格名：encyclopedia-even-light。

## 五、质感与瑕疵参数

- 主纹理：低反射哑光 3D 渲染（图鉴感非写实感）。
- 次纹理：剖切面斜线填充、流向箭头、编号标签。
- 颗粒等级：0（prompt 词：clean matte diagram surface, no grain）。
- 边缘品质：精确机械形态边缘，图鉴级清晰；做旧等级：无。
- 媒介伪影：无——百科插图永远崭新。

## 六、形状与线条

- 形状基元：精确机械形态 + 剖切开口；箭头指示流向。
- 线条系统：引线 1px 细线接编号圆标；剖切面斜线填充 45 度。
- 负空间政策：图鉴页边距慷慨；同屏编号 ≤8 个。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：matte 3D encyclopedia cutaway render with functional color coding
- 材质隐喻：运动=橙色件循环；流动=蓝箭头沿路径；结构=灰壳半透明化。
- 表面处理：低反射哑光；剖面标记清晰。

## 八、构图版式

- 默认景别语法：整机剖面全景（机构全貌）、机构中景（一个循环单元）、节点特写（配合面细节）。
- 视角：3/4 视角或正侧剖视；剖切角度全片一致。
- 留白比例：≥35%；编号标签沿画面边缘整齐排布。
- 背景政策：纯浅灰底；禁环境场景。

## 九、字体图文

- 标题与标签：思源黑体 + 方正兰亭细黑标签；编号用等宽数字圆标。
- 字号阶梯：56 / 32 / 22 / 15px；标签小字全大写。
- 图内文字政策：编号与标签由渲染层排版；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "animated technical cutaway diagram, machine cross-section on light gray background #ECEFF1, matte low-reflection 3D render in encyclopedia illustration style, functional color coding with orange #FF6D00 moving parts, blue #0288D1 fluid and airflow arrows and neutral gray #90A4AE static housing, cross-section faces marked with diagonal hatching, numbered labels connected by thin leader lines, even shadowless lighting for maximum readability, perpetual looping mechanism aesthetic, infographic clarity over atmosphere, precise mechanical forms"
- 负面短语（内联）："no dramatic lighting, no decorative colors, no photorealistic reflections, no hand-drawn wobble, no grunge texture, no dark moody background, no motion blur, no clutter, no watermark, no cartoon style, no readable text"
- 色板行："Palette: light gray #ECEFF1, ink slate #263238, machine gray #90A4AE, moving-part orange #FF6D00, fluid blue #0288D1"
- 冲突禁词：dramatic / moody / photorealistic reflections / grunge / cartoon。
- 示例·远景："A full cutaway of a four-stroke engine on a light gray page, orange pistons mid-cycle, blue intake arrows, numbered labels around the margin, …[SUFFIX]"
- 示例·中景："A cross-sectioned gearbox showing three orange gears meshing inside a translucent gray housing, …[SUFFIX]"
- 示例·特写："Close-up of a valve seat in cross-section, diagonal hatching on the cut face, one blue airflow arrow curving through, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：催眠匀速——机构循环运转走匀速（机械语义豁免），标签与镜头 power2.inOut 温和。
- 入场：ent-mask-reveal（剖面切开露出内部，招牌）、ent-draw-on（引线与编号浮现）。
- 强调：emp-pulse（当前零件低幅点亮）；退场：ext-mask-close。
- 转场：cam-push-in（逼近机构细节）、cam-pan（沿机构巡览）；机构循环是 amb-breathing 思想的机械版——永不停转。
- 动效禁忌：起止顿挫的机构运动、戏剧运镜、运动模糊。

## 复刻钥匙

- **功能用色铁律**：橙=运动件、蓝=流体、灰=静止件——观众三秒学会图例，颜色装饰化即散架。
- **无影平光可读性**：均匀软光几乎无投影，可读性压倒氛围，戏剧光影即出戏。
- **剖切面+编号引线**：剖面斜线填充、细引线接编号圆标整齐排布，省略剖切标记即失去图鉴身份。

## 十二、验收清单

- [ ] 1. 橙=运动件、蓝=流体、灰=静止件，无一处颜色违规。
- [ ] 2. 光照均匀无戏剧阴影，信息全部可读。
- [ ] 3. 剖切面有斜线填充或纯色标记。
- [ ] 4. 引线细直、编号整齐排布在边缘。
- [ ] 5. 机构形态精确，无手绘抖动。
- [ ] 6. 背景为纯浅灰 #ECEFF1 图鉴页。
- [ ] 7. 哑光渲染无写实反射。
- [ ] 8. 机构运动可无缝循环（画面设计支持 loop）。
- [ ] 9. 眯眼测试：运动件（橙）依然是视觉焦点。
- [ ] 10. 与前 3 张已验收图并排看像同一本百科全书。
`,
    builtIn: true,
  },
  {
    id: 'ch-deadpan-engineering-manual',
    name: '冷面工程说明书',
    nameEn: 'Deadpan Engineering Manual',
    category: '频道基因',
    description: '"当代生活说明书"：冷灰底上的等轴测线框图、工程蓝细线、拟物票据锚定语境。高信息密度的理科直男美学，动效服务逻辑。',
    suitableFor: '工业流程、城市系统、公共卫生、供应链、事物运作原理',
    palette: {
      bg: '#F1F3F5',
      primary: '#212529',
      secondary: '#868E96',
      accent: ['#1C7ED6', '#E03131'],
    },
    fonts: { display: '黑体小字号高密度排版（思源黑体/方正兰亭黑）', body: '思源黑体，数字用等宽' },
    mood: ['克制', '密度', '国标制图', '冷静'],
    forbidden: [
      '绝不用空洞装饰填充画面（每屏必须有真数据）',
      '绝不打破等轴测视角与直角网格系统',
      '绝不用抽象图标替代拟物实物（票据/屏幕锚定语境）',
      '绝不加情绪化配色（冷灰蓝之外只有警示红）',
      '绝不用花哨转场（动效服务逻辑）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '快而不花哨：power3.out 快速对位落定，流程链条按逻辑顺序点亮，无装饰动作',
      entranceStyle: '方向滑入（ent-slide-fade）结构分解位移 + 描边生长（ent-draw-on）线框图绘制',
      transitionStyle: '整体推移（trn-push）章节换页 + 硬切（trn-hard-cut）快节奏证据连拍',
      notes: '流程链条用列表错峰（cho-stagger-list）逐节点点亮；图表精准对位（dat-bar-grow 克制版）；拟物票据用 ent-mask-reveal 揭示；信息密度就是风格本体',
    },
    mediumClaim: 'isometric technical wireframe illustration with skeuomorphic document props',
    texture: {
      heroTexture: '线框 wireframe + 浅灰填充（素模灰渲染感）',
      secondary: ['拟物元素写实质感（车票、文件、老电视）', '直角网格系统'],
      grainLevel: 0,
      grainPromptWord: 'clean technical drawing surface, no grain',
      edgeQuality: '1-2px 细描边，国标制图级规整',
      agingLevel: 'none（说明书永远是新印的）',
    },
    lighting: {
      model: '平光；三维演示段用素模灰渲染（clay render）',
      shadow: '无投影或等轴测标准假投影（45 度浅灰色块）',
      gradeName: 'manual-cool-gray',
    },
    eraArtifacts: ['拟物道具的年代质感（老电视、纸质票据——语境锚定用，非全局做旧）'],
    promptKit: {
      styleSuffix:
        'isometric technical wireframe illustration, cool gray background #F1F3F5, thin engineering blue #1C7ED6 line drawings of machinery and city infrastructure at 1 to 2px weight, light gray fills like clay renders, realistic skeuomorphic props such as tickets documents and old screens anchoring context, right-angle grid system, high-density infographic layout with real data tables, red #E03131 reserved for warnings only, deadpan editorial science manual style, restrained cool palette, precise national-standard drafting aesthetics',
      negativePrompt:
        'no decorative illustrations, no emotional colors, no hand-drawn wobble, no dramatic lighting, no gradients, no cartoon characters, no rounded cute style, no clutter without data, no watermark, no 3d photorealism, no readable text',
      paletteLine:
        'Palette: cool gray #F1F3F5, ink black #212529, mid gray #868E96, engineering blue #1C7ED6, warning red #E03131',
      bannedWords: ['cute', 'playful', 'dramatic', 'photorealistic', 'decorative'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F1F3F5',
        '--primary': '#212529',
        '--secondary': '#868E96',
        '--accent': '#1C7ED6',
        '--accent-2': '#E03131',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '克制而硬核，像一份印满真数据的国标生活说明书',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'isometric wireframe systems, skeuomorphic ticket props, high-density deadpan infographics',
    },
    temperature: {
      axis: 'cool',
      register: 'manual-cool-gray',
      kelvinHint: '',
      promptWords: 'cool gray drafting field with engineering blue lines',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'freshly printed technical manual page',
      imperfection: 'none on drafting layer, skeuomorphic props carry era wear',
      promptWords: 'clean technical drawing surface, no grain, realistic props as context anchors',
    },
    referenceAnchors: [
      { term: 'isometric technical wireframe', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出标注文字与表格数字，无字幕帧需声明 no readable text' },
      { term: '回形针 PaperClip', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '频道名锚带出其片头动画与特定图标库——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'flat drafting light（制图平光）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'no shadows, or 45-degree isometric fake shadow blocks',
      rim: 'none',
      atmosphere: 'dry document air',
      contrastRatio: 'low, information first',
      promptLine: 'flat drafting-table lighting, isometric fake shadows only, clay-render gray for 3D volumes',
    },
    feelLexicon: [
      { feel: '国标制图', channel: 'composition', promptPhrase: 'isometric wireframes locked to a right-angle grid at 30 degrees', avoidWords: ['freehand', 'organic curves'] },
      { feel: '数据密度', channel: 'composition', promptPhrase: 'high-density infographic layout with real data tables', avoidWords: ['empty decoration'] },
      { feel: '拟物锚点', channel: 'surface', promptPhrase: 'realistic skeuomorphic props like tickets and documents anchoring context', avoidWords: ['abstract icon substitutes'] },
    ],
    negativeDiscipline: [
      { avoid: 'emotional colors', insteadSay: 'restrained cool gray-blue palette with red only for warnings', severity: 'hard' },
      { avoid: 'decorative illustrations without data', insteadSay: 'every frame carries a real table, number or process chain', severity: 'hard' },
      { avoid: 'cute rounded style', insteadSay: 'deadpan national-standard drafting aesthetics', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：cool gray #F1F3F5 底、等轴测 30 度锁定、工程蓝细线、拟物票据道具。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the system subject, keep the isometric angle, line weights and gray-blue palette the same。',
    design: `# DESIGN：冷面工程说明书（ch-deadpan-engineering-manual）v1.0

## 一、元信息与定位

- id：ch-deadpan-engineering-manual ／ 类别：频道基因 ／ 家族：等轴测信息图解 ／ 年代：2017-2021 中文科普黄金期 ／ 地域：中文硬核科普
- 一句话 DNA：「当代生活说明书」——灰白底上的等轴测线框图与拟物票据，高信息密度的理科直男美学。
- 定位叙事：冷灰的页面像一份国标制图说明书：等轴测的工厂线框、工程蓝的管线、一张写实质感的火车票把抽象流程锚定在生活里。没有情绪，只有密度。它相信：每屏一个真数据，胜过十句抒情。
- 适用：工业流程、城市系统、公共卫生、供应链；不适用：情感故事、儿童内容、氛围美学片。

## 二、参考源流

- 源流：回形针 PaperClip（幕后自述存档 https://ipaperclip.github.io/paperclipfans/Sp.006/ ；36氪分析 https://36kr.com/p/1725061775361 ）
- 对照基准：其城市供水/快递系统专题的等轴测拆解段落。
- 英文 prompt 合法锚点：isometric technical wireframe、skeuomorphic document props、national-standard drafting——用制图工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F1F3F5 | cool gray | 页面底 | 约 55% |
| 主色 | #212529 | ink black | 正文、主结构线 | 约 20% |
| 次色 | #868E96 | mid gray | 辅助线、次级填充 | 约 15% |
| 强调一 | #1C7ED6 | engineering blue | 当前讲解对象、管线 | ≤8% |
| 强调二 | #E03131 | warning red | 警示（仅此用途） | ≤2% |

- 冷灰纪律：低饱和克制；蓝管对象、红管警示，无情绪化第三色。
- 渐变政策：禁渐变；素模灰渲染的柔和明暗合法。

## 四、光线模型

- 光照模型：平光；三维演示段用素模灰渲染（clay render）。
- 阴影规则：无投影，或等轴测标准假投影（45 度浅灰色块）。
- 特效光政策：禁辉光；调色风格名：manual-cool-gray。

## 五、质感与瑕疵参数

- 主纹理：线框 wireframe + 浅灰填充。
- 次纹理：拟物元素写实质感（车票、文件、老电视）——语境锚定用，非全局做旧。
- 颗粒等级：0（prompt 词：clean technical drawing surface, no grain）。
- 边缘品质：1-2px 细描边，国标制图级规整；做旧等级：无。
- 媒介伪影：仅拟物道具携带年代质感；制图本体永远崭新。

## 六、形状与线条

- 形状基元：等轴测体块、直角网格、管线流程链、表格。
- 线条系统：主结构 2px、辅助 1px、网格 0.5px；转角一律直角。
- 负空间政策：信息密但有网格纪律；每屏必须有真数据（表格/数字/流程）。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：isometric technical wireframe illustration with skeuomorphic document props
- 材质隐喻：流程=管线链条；制度=表格；语境=拟物票据；风险=红色标记。
- 表面处理：matte 制图面；拟物道具允许写实细节。

## 八、构图版式

- 默认景别语法：等轴测系统全景（流程全貌）、单元中景（一个环节）、拟物特写（一张票据）。
- 视角：等轴测 30 度锁定全片；元素沿直角网格排布。
- 留白比例：≥25%（密度是本体但保持网格呼吸）。
- 背景政策：纯冷灰底；禁装饰性背景图形。

## 九、字体图文

- 标题与正文：思源黑体/方正兰亭黑，小字号高密度排版；数字一律等宽。
- 字号阶梯：52 / 30 / 20 / 14px（比常规小一档，密度即风格）。
- 图内文字政策：数据表格由渲染层排版；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "isometric technical wireframe illustration, cool gray background #F1F3F5, thin engineering blue #1C7ED6 line drawings of machinery and city infrastructure at 1 to 2px weight, light gray fills like clay renders, realistic skeuomorphic props such as tickets documents and old screens anchoring context, right-angle grid system, high-density infographic layout with real data tables, red #E03131 reserved for warnings only, deadpan editorial science manual style, restrained cool palette, precise national-standard drafting aesthetics"
- 负面短语（内联）："no decorative illustrations, no emotional colors, no hand-drawn wobble, no dramatic lighting, no gradients, no cartoon characters, no rounded cute style, no clutter without data, no watermark, no 3d photorealism, no readable text"
- 色板行："Palette: cool gray #F1F3F5, ink black #212529, mid gray #868E96, engineering blue #1C7ED6, warning red #E03131"
- 冲突禁词：cute / playful / dramatic / photorealistic / decorative。
- 示例·远景："An isometric wireframe city block showing the water supply network in engineering blue, pump stations as clay-gray volumes, …[SUFFIX]"
- 示例·中景："An isometric sorting machine cut open with parcels flowing along a blue conveyor line, one jam point marked in red, …[SUFFIX]"
- 示例·特写："Close-up of a realistic train ticket lying on the gray grid, one field circled in engineering blue, …[SUFFIX]"

## 十一、动效人格

- 能量档位：medium；缓动人格：快而不花哨——power3.out 快速对位落定，流程按逻辑顺序点亮，无装饰动作。
- 入场：ent-slide-fade（结构分解位移）、ent-draw-on（线框绘制）、ent-mask-reveal（拟物票据揭示）。
- 强调：emp-count-up（数据读数）、emp-pulse（当前节点低幅）；退场：ext-slide-accel。
- 转场：trn-push（章节换页）、trn-hard-cut（证据连拍）；群组：cho-stagger-list（流程链条逐节点点亮，招牌）。
- 动效禁忌：弹跳、花哨转场、装饰粒子——动效服务逻辑。

## 复刻钥匙

- **等轴测 30 度锁定**：全片一个等轴测角度、元素沿直角网格排布，视角漂移即散架。
- **每屏一个真数据**：表格/数字/流程节点必须在场，空洞装饰帧即失去理科身份。
- **拟物票据锚语境**：写实质感的车票文件老电视把抽象流程钉进生活，抽象图标替代即出戏。

## 十二、验收清单

- [ ] 1. 等轴测角度全片锁定，元素沿直角网格。
- [ ] 2. 每屏有真数据（表格/数字/流程节点）。
- [ ] 3. 线宽三级分明（2px/1px/0.5px）。
- [ ] 4. 蓝色只标当前对象，红色只做警示。
- [ ] 5. 拟物道具写实可信（票据/屏幕有细节）。
- [ ] 6. 无渐变、无辉光、无情绪化配色。
- [ ] 7. 制图边缘规整无手绘抖动。
- [ ] 8. 信息密度高但网格对齐无堆叠混乱。
- [ ] 9. 眯眼测试：流程主线依然可循。
- [ ] 10. 与前 3 张已验收图并排看像同一份说明书。
`,
    builtIn: true,
  },
  {
    id: 'ch-live-comic-logic',
    name: '漫画推演现场',
    nameEn: 'Live Comic Logic',
    category: '频道基因',
    description: '白底粗墨线 Q 版大头小人 + 段子式类比："画完即讲完"的严丝合缝。黄红色块砸重点，知识被拆成一格格笑点。',
    suitableFor: '历史故事、医学常识、财经入门、文化常识、轻松科普',
    palette: {
      bg: '#FFFFFF',
      primary: '#1A1A1A',
      secondary: '#ADB5BD',
      accent: ['#FFD43B', '#FA5252'],
    },
    fonts: { display: '手写体标题 + 漫画拟声词大字（站酷快乐体/汉仪铸字肥仔气质）', body: '思源黑体，标注用手写体' },
    mood: ['幽默', '密集', '人格化', '快节奏'],
    forbidden: [
      '绝不让概念保持抽象（一切概念必须人格化成小人对话）',
      '绝不用细线条（4-6px 粗描边是本体）',
      '绝不加渐变与光影（平光无影的漫画世界）',
      '绝不让画的顺序脱离讲的顺序（最后一笔落在结论上）',
      '绝不用写实人物比例（Q 版大头是标志）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '包袱卡点：back.out(1.7) 分格弹出，加速快画（延时感），表情切换硬切在笑点上',
      entranceStyle: '弹性放大（ent-pop-scale）分格逐格弹出 + 描边生长（ent-draw-on）加速快画',
      transitionStyle: '硬切（trn-hard-cut）表情包切换 + 整体推移（trn-push）漫画分格推进',
      notes: '小人表情切换与音效卡点同帧（txt-keyword-pop 高频）；对话气泡用 ent-pop-scale 弹出；汗滴/怒线/星星眼三件套是强调词汇；节奏密集包袱卡点',
    },
    mediumClaim: 'bold marker webcomic doodle with flat color blocks on white',
    texture: {
      heroTexture: '马克笔/数位板粗线，色块平涂略出格',
      secondary: ['对话气泡与拟声词大字', '表情夸张三件套（汗滴/怒线/星星眼）'],
      grainLevel: 0,
      grainPromptWord: 'clean flat comic surface, no grain',
      edgeQuality: '4-6px 粗描边，转角圆润有弹性',
      agingLevel: 'none（刚画完的数位板稿）',
    },
    lighting: {
      model: '平光无影，漫画分格世界没有光源概念',
      shadow: '无投影；强调用色块底衬不用阴影',
      gradeName: 'webcomic-flat-white',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'Chinese webcomic doodle style, bold black #1A1A1A marker outlines 4 to 6px thick, chibi big-head characters with exaggerated comic expressions, flat yellow #FFD43B and red #FA5252 accent color blocks slightly overflowing the line work, speech bubbles and oversized comic sound-effect lettering shapes, sweat drops anger marks and starry eyes as emotion icons, clean white background panels, gray #ADB5BD secondary props, fast sketchy hand-drawn energy, humorous educational comic strip, flat shadowless lighting',
      negativePrompt:
        'no realistic human proportions, no thin delicate lines, no gradients, no shadows, no photorealism, no 3d render, no muted moody palette, no complex backgrounds, no watermark, no serious corporate style, no readable text',
      paletteLine:
        'Palette: white #FFFFFF, marker black #1A1A1A, neutral gray #ADB5BD, punch yellow #FFD43B, punch red #FA5252',
      bannedWords: ['realistic', 'delicate', 'gradient', 'moody', 'corporate'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FFFFFF',
        '--primary': '#1A1A1A',
        '--secondary': '#ADB5BD',
        '--accent': '#FFD43B',
        '--accent-2': '#FA5252',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '热闹而亲切，像朋友用漫画把历史课讲成脱口秀',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'chibi big-head characters with bold outlines, punchy color blocks, comic strip humor',
    },
    temperature: {
      axis: 'warm',
      register: 'comic-daylight',
      kelvinHint: '',
      promptWords: 'clean white panels warmed by punch-yellow and red accents',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'fresh digital marker on white',
      imperfection: 'color blocks slightly overflow the line work by 1-2px',
      promptWords: 'clean flat comic surface with slightly overflowing fills, no grain',
    },
    referenceAnchors: [
      { term: 'webcomic doodle style', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出对话气泡内文字，无字幕帧需声明 empty speech bubbles' },
      { term: '混知/混子哥', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '在世创作者锚带出其特定人物脸谱与配色——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'none: flat comic panel world（漫画分格无光源）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'no shadows, color-block backing for emphasis',
      rim: 'none',
      atmosphere: 'plain white stage',
      contrastRatio: 'high line-to-paper contrast',
      promptLine: 'flat shadowless comic lighting, emphasis via yellow and red color blocks, no light effects',
    },
    feelLexicon: [
      { feel: '人格化知识', channel: 'composition', promptPhrase: 'concepts personified as chibi characters arguing across a panel', avoidWords: ['abstract diagram only'] },
      { feel: '包袱卡点', channel: 'combo', promptPhrase: 'exaggerated comic expressions with sweat drops and starry eyes', avoidWords: ['deadpan realistic face'] },
      { feel: '重点砸块', channel: 'color', promptPhrase: 'punch yellow and red blocks slamming behind the key line', avoidWords: ['subtle pastel wash'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic human proportions', insteadSay: 'chibi big-head characters at 1:1.5 head-body ratio', severity: 'hard' },
      { avoid: 'thin delicate lines', insteadSay: 'bold 4-6px rounded marker outlines', severity: 'hard' },
      { avoid: 'gradients and shadows', insteadSay: 'flat color blocks with gray hatching for depth', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：白底分格、黑粗描边 4-6px、Q 版大头比例、黄红只做块状强调。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the characters and gag, keep the line weight, head ratio and color blocks the same。',
    design: `# DESIGN：漫画推演现场（ch-live-comic-logic）v1.0

## 一、元信息与定位

- id：ch-live-comic-logic ／ 类别：频道基因 ／ 家族：条漫式讲解 ／ 年代：2017 至今 ／ 地域：中文知识漫画
- 一句话 DNA：白板简笔漫画小人 + 段子式类比，「画完即讲完」的严丝合缝——知识被拆成一格格笑点。
- 定位叙事：纯白的分格里，大头小人你一言我一语地把一个制度、一味药、一段历史演成小品。黄色块砸下笑点，红色块砸下重点，汗滴与星星眼是标点符号。它相信：能被人格化的知识才能被记住。
- 适用：历史、医学常识、财经入门、文化常识；不适用：需要庄重感的题材、精密工程图解。

## 二、参考源流

- 源流：混知/混子哥「边画边讲」（澎湃对话 https://m.thepaper.cn/newsDetail_forward_31957012 ；腾讯报道 https://news.qq.com/rain/a/20260113A03J9400 ）
- 对照基准：其历史/医学系列条漫的分格与表情语言。
- 英文 prompt 合法锚点：webcomic doodle、chibi big-head characters、comic strip panels——用形态工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #FFFFFF | white | 分格底 | 约 55% |
| 主色 | #1A1A1A | marker black | 粗墨线、文字 | 约 25% |
| 次色 | #ADB5BD | neutral gray | 次级道具、阴影排线替代 | 约 10% |
| 强调一 | #FFD43B | punch yellow | 笑点底衬、高亮块 | ≤7% |
| 强调二 | #FA5252 | punch red | 重点、情绪爆发 | ≤3% |

- 色块纪律：强调色以「块状」使用（底衬/爆发框），不做线条色。
- 渐变政策：禁渐变；色块平涂略出格 1-2px 是手感不是错误。

## 四、光线模型

- 光照模型：平光无影，漫画分格世界没有光源概念。
- 阴影规则：无投影；层次靠灰色排线与色块底衬。
- 特效光政策：禁辉光；调色风格名：webcomic-flat-white。

## 五、质感与瑕疵参数

- 主纹理：马克笔/数位板粗线 + 色块平涂略出格。
- 次纹理：对话气泡、拟声词大字、表情三件套图标。
- 颗粒等级：0（prompt 词：clean flat comic surface, no grain）。
- 边缘品质：4-6px 粗描边，转角圆润有弹性；做旧等级：无。
- 媒介伪影：无——数位板稿的干净利落。

## 六、形状与线条

- 形状基元：Q 版大头小人（头身比约 1:1.5）、对话气泡、爆发框、简化道具。
- 线条系统：主线 4-6px 粗描边；表情符号（汗滴/怒线/星星眼）是固定词汇。
- 负空间政策：白底即舞台；一格一个包袱，道具 ≤2 个。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：bold marker webcomic doodle with flat color blocks on white
- 材质隐喻：制度=拟人小人；冲突=对话交锋；重点=红黄爆发框；情绪=表情三件套。
- 表面处理：matte 平涂；禁光泽立体。

## 八、构图版式

- 默认景别语法：双人对话格（概念交锋）、单人吐槽格（结论）、群像格（关系图谱）。
- 视角：正视平面分格；小人面向观众或互相面对。
- 留白比例：≥30%；画的顺序 = 讲的顺序，最后一笔落在结论上。
- 背景政策：纯白或单色块底衬；禁复杂背景。

## 九、字体图文

- 标题：手写体大字（站酷快乐体/汉仪铸字肥仔气质）；拟声词可占格面 1/3。
- 正文：思源黑体；对话气泡内用手写体。
- 字号阶梯：64 / 40 / 28 / 20px；拟声词可到 96px。
- 图内文字政策：对话与拟声词由渲染层排版；图像生成默认 "no readable text"（气泡形状保留）。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese webcomic doodle style, bold black #1A1A1A marker outlines 4 to 6px thick, chibi big-head characters with exaggerated comic expressions, flat yellow #FFD43B and red #FA5252 accent color blocks slightly overflowing the line work, speech bubbles and oversized comic sound-effect lettering shapes, sweat drops anger marks and starry eyes as emotion icons, clean white background panels, gray #ADB5BD secondary props, fast sketchy hand-drawn energy, humorous educational comic strip, flat shadowless lighting"
- 负面短语（内联）："no realistic human proportions, no thin delicate lines, no gradients, no shadows, no photorealism, no 3d render, no muted moody palette, no complex backgrounds, no watermark, no serious corporate style, no readable text"
- 色板行："Palette: white #FFFFFF, marker black #1A1A1A, neutral gray #ADB5BD, punch yellow #FFD43B, punch red #FA5252"
- 冲突禁词：realistic / delicate / gradient / moody / corporate。
- 示例·远景："A comic panel of five chibi characters representing five dynasties standing in a row, each with a different exaggerated expression, …[SUFFIX]"
- 示例·中景："Two big-head characters arguing across a table, one with anger marks, a yellow block slamming behind the winner, …[SUFFIX]"
- 示例·特写："Close-up of one chibi face switching to starry eyes, a red burst frame radiating behind, …[SUFFIX]"

## 十一、动效人格

- 能量档位：high；缓动人格：包袱卡点——back.out(1.7) 分格弹出，加速快画，表情切换硬切在笑点上。
- 入场：ent-pop-scale（分格与气泡弹出，主食）、ent-draw-on（加速快画）。
- 强调：txt-keyword-pop（台词重点，高频）、emp-shake（爆点，全片 ≤2 次）；退场：ext-slide-accel。
- 转场：trn-hard-cut（表情切换）、trn-push（分格推进）；群像用 cho-stagger-list 错峰亮相。
- 动效禁忌：慢速优雅动作、渐变叠化、无表情的机械位移——每个动作都要有喜剧节拍。

## 复刻钥匙

- **Q 版大头小人**：头身比约 1:1.5、表情夸张三件套（汗滴/怒线/星星眼），写实比例即出戏。
- **4-6px 粗墨线+出格平涂**：粗描边圆润有弹性，色块故意涂出线 1-2px——精修即失去手感。
- **黄红块状强调**：笑点黄底、重点红块，强调色只做色块不做线条色。

## 十二、验收清单

- [ ] 1. 小人为 Q 版大头（头身比约 1:1.5），表情夸张。
- [ ] 2. 描边 4-6px 粗且圆润，无细线。
- [ ] 3. 色块平涂略出格（1-2px 手感）。
- [ ] 4. 黄红只做块状强调，不做线条色。
- [ ] 5. 无渐变、无投影、无光效。
- [ ] 6. 表情三件套（汗滴/怒线/星星眼）语法正确。
- [ ] 7. 一格一个包袱，道具 ≤2。
- [ ] 8. 背景纯白或单色块，无复杂场景。
- [ ] 9. 眯眼测试：小人表情与色块重点依然抓眼。
- [ ] 10. 与前 3 张已验收图并排看像同一部条漫。
`,
    builtIn: true,
  },
  {
    id: 'ch-meme-flood-commentary',
    name: '表情包信息流',
    nameEn: 'Meme Flood Commentary',
    category: '频道基因',
    description: 'PPT 式静图瀑布 + 高频表情包轰炸：白底卡片、超大描边字幕、红圈红箭头暴力标注。故意低保真的弹幕狂欢式财经解说。',
    suitableFor: '财经黑幕、商业套路、互联网现象、社会话题、吐槽解说',
    palette: {
      bg: '#F8F9FA',
      primary: '#212529',
      secondary: '#4DABF7',
      accent: ['#FFD43B', '#FF6B6B'],
    },
    fonts: { display: '超大号黑体描边字幕（庞门正道标题体/站酷高端黑气质）', body: '思源黑体 Bold' },
    mood: ['爆速', '吐槽', '低保真', '狂欢'],
    forbidden: [
      '绝不精修画面（低保真是特征，过度精修反而不像）',
      '绝不让梗图脱离吐槽点（每 5-10 秒一个且必须踩点）',
      '绝不用小字幕（字幕是主视觉，大到夸张）',
      '绝不加空镜与氛围段落（信息平铺无喘息）',
      '绝不用优雅动效（硬切与砸字是全部语言）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '暴力卡点：expo.out 字幕逐句砸出，图片硬切，音效同帧（duang/咳嗽）',
      entranceStyle: '弹性放大（ent-pop-scale）字幕砸出 + 方向滑入（ent-slide-fade）截图卡片快速堆叠',
      transitionStyle: '硬切（trn-hard-cut）绝对主食，几乎无其他转场 + 撞击变焦（cam-crash-zoom）吐槽爆点',
      notes: '字幕逐句砸出配音效卡点（txt-keyword-pop 满配额）；红圈红箭头用 ent-draw-on 快速画出；节奏爆速几乎无空镜；冲击抖动（emp-shake）用在最重吐槽',
    },
    mediumClaim: 'low-fi meme slideshow collage with oversized outlined subtitles',
    texture: {
      heroTexture: '故意低保真：截图原始画质、白底黑字加急感',
      secondary: ['表情包原始压缩画质', '红圈红箭头暴力标注', '矩形截图卡片硬边框'],
      grainLevel: 1,
      grainPromptWord: 'raw screenshot quality with compression artifacts',
      edgeQuality: '截图硬边框 + 描边大字，无精修',
      agingLevel: 'none（网络实时截图感）',
    },
    lighting: {
      model: '无光效概念，信息平铺',
      shadow: '卡片可带简单硬投影（PPT 级），无氛围光影',
      gradeName: 'raw-slideshow-neutral',
    },
    eraArtifacts: ['表情包与截图的压缩伪影', '白底黑字的加急公告感'],
    promptKit: {
      styleSuffix:
        'Chinese internet meme collage explainer, rapid-fire static slideshow layout on plain white #F8F9FA cards, oversized bold subtitle text shapes with heavy black outline on yellow #FFD43B banner, red #FF6B6B circles and thick arrows violently annotating screenshots, low-fi meme stickers with raw compression quality, blue #4DABF7 highlight boxes, rectangular screenshot cards with hard borders and simple drop shadows, chaotic humorous editorial energy, deliberately unpolished internet-native aesthetic, punchy commentary composition',
      negativePrompt:
        'no elegant design, no cinematic lighting, no gradients, no polished 3d render, no minimalist white space worship, no subtle color grading, no decorative illustration, no photorealistic scenes, no watermark, no small timid text, no readable text',
      paletteLine:
        'Palette: card white #F8F9FA, ink black #212529, link blue #4DABF7, banner yellow #FFD43B, roast red #FF6B6B',
      bannedWords: ['elegant', 'cinematic', 'minimalist', 'subtle', 'polished'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F8F9FA',
        '--primary': '#212529',
        '--secondary': '#4DABF7',
        '--accent': '#FFD43B',
        '--accent-2': '#FF6B6B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '爆速而解气，像朋友甩来一套截图配大字的吐槽 PPT',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'oversized outlined subtitles on white cards, violent red annotations, low-fi meme energy',
    },
    temperature: {
      axis: 'neutral',
      register: 'internet-raw',
      kelvinHint: '',
      promptWords: 'plain white cards with high-saturation yellow banners and red markers',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'raw screenshot printout',
      imperfection: 'compression artifacts, original low-res meme quality',
      promptWords: 'raw screenshot quality with visible compression artifacts, deliberately unpolished',
    },
    referenceAnchors: [
      { term: 'meme collage explainer', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出可读中文字幕与真实 App 界面，需声明 no readable text 与 generic UI' },
      { term: '半佛仙人', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '在世创作者锚带出其头像形象与特定梗图库——仅存档溯源，禁止写入 prompt' },
    ],
    lightingScript: {
      keySource: 'none: information flat-lay（信息平铺无光效）',
      direction: 'non-directional',
      quality: 'flat',
      fillAndShadow: 'simple hard PPT-level card shadows only',
      rim: 'none',
      atmosphere: 'plain slideshow space',
      contrastRatio: 'high text-to-card contrast',
      promptLine: 'flat slideshow lighting, simple hard card drop shadows, no atmosphere effects',
    },
    feelLexicon: [
      { feel: '暴力标注', channel: 'composition', promptPhrase: 'thick red circles and arrows violently annotating screenshot cards', avoidWords: ['subtle elegant callouts'] },
      { feel: '大字砸脸', channel: 'composition', promptPhrase: 'oversized bold outlined subtitle banner dominating the lower third', avoidWords: ['small timid text'] },
      { feel: '低保真信任', channel: 'surface', promptPhrase: 'low-fi meme stickers with raw compression quality', avoidWords: ['polished retouched'] },
    ],
    negativeDiscipline: [
      { avoid: 'elegant polished design', insteadSay: 'deliberately unpolished internet-native slideshow', severity: 'hard' },
      { avoid: 'cinematic lighting and gradients', insteadSay: 'flat white cards with hard borders', severity: 'hard' },
      { avoid: 'small timid text', insteadSay: 'oversized heavy-outline subtitle shapes', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：白底卡片 #F8F9FA、黄底黑字横幅、红圈红箭头 6-10px、截图原画质。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the evidence content, keep the banner style, annotation weight and card layout the same。',
    design: `# DESIGN：表情包信息流（ch-meme-flood-commentary）v1.0

## 一、元信息与定位

- id：ch-meme-flood-commentary ／ 类别：频道基因 ／ 家族：图文快剪解说 ／ 年代：2019 至今 ／ 地域：中文视频解说圈
- 一句话 DNA：PPT 式静图瀑布 + 高频表情包插科打诨，密集吐槽让硬核财经变成弹幕狂欢。
- 定位叙事：白底卡片一张接一张砸出，黄底黑字的巨型字幕占据半屏，红圈红箭头暴力圈出截图里的猫腻，每隔几秒一个原画质表情包踩在吐槽点上。它相信：低保真是信任状——像朋友随手做的 PPT，而不是公关部的精修稿。
- 适用：财经黑幕、商业套路、互联网现象、社会话题；不适用：审美驱动的品牌内容、儿童科普。

## 二、参考源流

- 源流：硬核的半佛仙人（B站 https://space.bilibili.com/37663924 ；纯图片流+梗图轰炸的财经解说格式）
- 对照基准：其商业套路拆解视频的字幕卡与梗图节奏。
- 英文 prompt 合法锚点：meme collage explainer、low-fi slideshow、outlined subtitle typography——用格式工艺词，不写频道名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F8F9FA | card white | 白底卡片 | 约 50% |
| 主色 | #212529 | ink black | 字幕主体、描边 | 约 25% |
| 次色 | #4DABF7 | link blue | 重点框、链接感高亮 | ≤8% |
| 强调一 | #FFD43B | banner yellow | 大字幕底、黄底黑字 | ≤12% |
| 强调二 | #FF6B6B | roast red | 红圈红箭头、吐槽爆点 | ≤5% |

- 网络原生饱和：标注层高饱和直给；截图与梗图保持原始色彩不调色。
- 渐变政策：禁渐变；一切色块硬边直出。

## 四、光线模型

- 光照模型：无光效概念，信息平铺。
- 阴影规则：卡片可带简单硬投影（PPT 级）；无氛围光影。
- 特效光政策：禁辉光；调色风格名：raw-slideshow-neutral。

## 五、质感与瑕疵参数

- 主纹理：故意低保真——截图原始画质、白底黑字加急感。
- 次纹理：表情包压缩伪影、红圈红箭头、截图硬边框。
- 颗粒等级：1（prompt 词：raw screenshot quality with compression artifacts）。
- 边缘品质：截图硬边框 + 描边大字，无精修；做旧等级：无（实时截图感）。
- 媒介伪影：压缩伪影是特征不是缺陷——过度精修反而不像。

## 六、形状与线条

- 形状基元：矩形截图卡片、黄底横幅、红圈、粗箭头。
- 线条系统：红圈红箭头 6-10px 暴力粗线；字幕描边 4-8px。
- 负空间政策：几乎无留白哲学——字幕与卡片占满，但一屏一个吐槽点。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：low-fi meme slideshow collage with oversized outlined subtitles
- 材质隐喻：证据=截图卡片；吐槽=黄底大字；猫腻=红圈标注；情绪=表情包。
- 表面处理：raw 直出，禁精修质感。

## 八、构图版式

- 默认景别语法：全屏字幕卡（观点砸出）、截图+标注（证据展示）、梗图全屏（情绪打拍）。
- 视角：正视平面卡片流。
- 留白比例：≤20%（信息平铺是本体）；但字幕安全区仍守底部 12%。
- 背景政策：白底卡片；禁氛围背景与装饰。

## 九、字体图文

- 字幕：超大号黑体描边（庞门正道标题体/站酷高端黑气质），黄底黑字或白字黑边。
- 正文：思源黑体 Bold；字号阶梯：96（主字幕）/ 56 / 32 / 20px——主字幕大到夸张。
- 图内文字政策：字幕由渲染层排版（描边样式统一）；图像生成默认 "no readable text"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese internet meme collage explainer, rapid-fire static slideshow layout on plain white #F8F9FA cards, oversized bold subtitle text shapes with heavy black outline on yellow #FFD43B banner, red #FF6B6B circles and thick arrows violently annotating screenshots, low-fi meme stickers with raw compression quality, blue #4DABF7 highlight boxes, rectangular screenshot cards with hard borders and simple drop shadows, chaotic humorous editorial energy, deliberately unpolished internet-native aesthetic, punchy commentary composition"
- 负面短语（内联）："no elegant design, no cinematic lighting, no gradients, no polished 3d render, no minimalist white space worship, no subtle color grading, no decorative illustration, no photorealistic scenes, no watermark, no small timid text, no readable text"
- 色板行："Palette: card white #F8F9FA, ink black #212529, link blue #4DABF7, banner yellow #FFD43B, roast red #FF6B6B"
- 冲突禁词：elegant / cinematic / minimalist / subtle / polished。
- 示例·远景："A slideshow frame stacking three screenshot cards of a shopping app, red circles on the price fields, a yellow subtitle banner across the bottom third, …[SUFFIX]"
- 示例·中景："One screenshot card of a contract clause with a thick red arrow stabbing at the fine print, a low-fi meme sticker reacting in the corner, …[SUFFIX]"
- 示例·特写："Extreme close-up of a red circle around one suspicious number on a receipt, compression artifacts visible, …[SUFFIX]"

## 十一、动效人格

- 能量档位：high；缓动人格：暴力卡点——expo.out 字幕逐句砸出，图片硬切，音效同帧。
- 入场：ent-pop-scale（字幕砸出，主食）、ent-slide-fade（截图卡片快速堆叠）、ent-draw-on（红圈快速画出）。
- 强调：txt-keyword-pop（满配额使用）、emp-shake（最重吐槽，全片 ≤2 次）、cam-crash-zoom（爆点，≤2 次）。
- 退场：ext-slide-accel；转场：trn-hard-cut（绝对主食，几乎唯一转场）。
- 动效禁忌：叠化、慢速漂移、优雅缓动——慢即出戏，空镜即死亡。

## 复刻钥匙

- **巨型描边字幕**：主字幕占屏 ≥1/4、黄底黑字或白字黑边——字幕是主视觉，小字即死。
- **红圈红箭头暴力标注**：6-10px 粗线直给截图猫腻，优雅引线即失去吐槽气口。
- **故意低保真**：截图与梗图保留压缩伪影原画质，精修反而丢掉「朋友随手做的」信任状。

## 十二、验收清单

- [ ] 1. 主字幕占屏 ≥1/4，黑体粗描边。
- [ ] 2. 截图与梗图保持原始画质（有压缩伪影）。
- [ ] 3. 红圈红箭头粗暴直给（6-10px）。
- [ ] 4. 黄底黑字横幅样式全片统一。
- [ ] 5. 无渐变、无辉光、无氛围光影。
- [ ] 6. 一屏一个吐槽点，信息平铺不空转。
- [ ] 7. 卡片硬边框 + 简单硬投影（PPT 级）。
- [ ] 8. 无精修装饰感（低保真在线）。
- [ ] 9. 眯眼测试：大字幕依然是第一视觉。
- [ ] 10. 与前 3 张已验收图并排看像同一个 UP 主的稿。
`,
    builtIn: true,
  },
  {
    id: 'ch-micro-macro-epic-title',
    name: '宇宙史诗片头',
    nameEn: 'Micro-to-Macro Epic Title',
    category: '频道基因',
    description: '从瞳孔飞进星云的一镜到底：写实 CG 混实拍、体积光与尘埃粒子、碑铭式细衬线大字距。跨越数量级的敬畏感开场。',
    suitableFor: '宇宙学开场、演化史诗、万物起源、纪录片片头、章节序曲',
    palette: {
      bg: '#050810',
      primary: '#F5E9D0',
      secondary: '#6C4AB6',
      accent: ['#FFB347', '#7FDBFF'],
    },
    fonts: { display: '细长大写衬线/罗马体（思源宋体 ExtraLight 大字距）', body: '思源宋体 Light' },
    mood: ['敬畏', '庄严', '沉浸', '影院级'],
    forbidden: [
      '绝不用硬切转场（转场必须"物形接物形"无缝匹配）',
      '绝不做小尺度跳跃（尺度跃迁至少跨 5 个数量级）',
      '绝不让动作脱离音乐呼吸（一切服从配乐）',
      '绝不混入 UI 感图形与信息图表',
      '绝不用高饱和霓虹色（影院级低照度高动态）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '配乐驱动的庄严：power2.inOut 长镜头连续穿越，缓慢加速缓慢减速，无急促动作',
      entranceStyle: '模糊聚焦（ent-blur-focus）从虚空浮现 + 遮罩揭示（ent-mask-reveal）光芒中显形',
      transitionStyle: '元素继承（trn-match-carry）瞳孔=星云的物形匹配是灵魂 + 缩放穿越（trn-zoom-through）尺度跃迁',
      notes: '连续穿越镜头（cam-push-in 长距版）跨越数量级；尘埃粒子用漂浮（amb-float-drift）常驻；标题字距拉开用逐词级联（ent-text-cascade）缓现；节奏缓慢庄严',
    },
    mediumClaim: 'photoreal cinematic CG blended with live-action macro photography',
    texture: {
      heroTexture: '写实 CG 与实拍摄影元素混合（人眼、蒲公英、星云）',
      secondary: ['体积雾与尘埃粒子', '胶片级细颗粒'],
      grainLevel: 1,
      grainPromptWord: 'fine cinematic film grain',
      edgeQuality: '摄影级景深边缘，前景锐利远景弥散',
      agingLevel: 'none（影院级当代制作）',
    },
    lighting: {
      model: '体积光/逆光剪影/星体自发光，强烈明暗对比',
      shadow: '深邃暗部沉入太空黑，亮部由光源侧雕出轮廓',
      gradeName: 'cinematic-cosmos-grade',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic cosmic title sequence still, seamless match-cut composition from a human eye into a nebula landscape, deep space black #050810, volumetric light rays through drifting dust particles, amber #FFB347 and violet #6C4AB6 nebula glow with ice-blue #7FDBFF starlight, photoreal CG blended with live-action macro elements like dandelion seeds and iris textures, backlit silhouettes, epic scale leap across orders of magnitude, fine cinematic film grain, awe and wonder documentary mood, roman-serif title typography space, low-key high dynamic range',
      negativePrompt:
        'no UI graphics, no infographic elements, no cartoon style, no flat vector shapes, no neon saturation, no hard cuts implied, no text overlays, no watermark, no lens dirt cliche, no oversharpened detail',
      paletteLine:
        'Palette: space black #050810, golden parchment #F5E9D0, nebula violet #6C4AB6, amber #FFB347, ice blue #7FDBFF',
      bannedWords: ['flat vector', 'infographic', 'cartoon', 'neon', 'UI'],
    },
    rendering: {
      cssVars: {
        '--bg': '#050810',
        '--primary': '#F5E9D0',
        '--secondary': '#6C4AB6',
        '--accent': '#FFB347',
        '--accent-2': '#7FDBFF',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.35,
    },
    firstImpression: {
      oneLiner: '庄严而辽阔，像从瞳孔一路飞进星云的一次屏息',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'volumetric light through dust, eye-to-nebula match imagery, awe-driven cinematic scale',
    },
    temperature: {
      axis: 'mixed',
      register: 'cold-void-warm-core',
      kelvinHint: '恒星暖芯约 2500-3500K，星野冷调',
      promptWords: 'cold violet-blue space wrapping a warm amber stellar core',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'photographic film over cosmic dust',
      imperfection: 'fine cinematic film grain, atmospheric haze',
      promptWords: 'fine cinematic film grain, photographic dynamic range, no oversharpening',
    },
    referenceAnchors: [
      { term: 'cinematic cosmic title sequence', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出标题文字排版，无字幕帧需声明 no text overlays' },
      { term: 'Cosmos: A Spacetime Odyssey opening', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '节目名锚带出「宇宙历」日历盘与飞船舷窗母题，需要时改用 volumetric macro-to-cosmos 描述' },
    ],
    lightingScript: {
      keySource: 'stellar self-emission and volumetric shafts（星体自发光+体积光柱）',
      direction: 'backlit from the luminous core',
      quality: 'soft',
      fillAndShadow: 'deep space shadow swallows the dark side, no fill',
      rim: 'strong backlit silhouettes rimmed in amber',
      atmosphere: 'volumetric dust motes drifting through light shafts',
      contrastRatio: 'low-key high dynamic range',
      promptLine: 'volumetric light rays through drifting dust, backlit silhouettes, deep space darkness with a single warm luminous core',
    },
    feelLexicon: [
      { feel: '敬畏尺度', channel: 'composition', promptPhrase: 'epic scale leap across orders of magnitude from iris to nebula', avoidWords: ['UI graphics', 'infographic'] },
      { feel: '连续无缝', channel: 'composition', promptPhrase: 'seamless match-cut composition between micro and cosmic forms', avoidWords: ['hard cuts', 'collage'] },
      { feel: '影院质感', channel: 'surface', promptPhrase: 'photoreal CG with fine cinematic film grain and shallow depth of field', avoidWords: ['flat vector', 'cartoon'] },
    ],
    negativeDiscipline: [
      { avoid: 'UI graphics and infographic elements', insteadSay: 'pure photoreal cosmic imagery with natural motifs', severity: 'hard' },
      { avoid: 'neon saturation', insteadSay: 'low-key high dynamic range with amber and violet nebula glow', severity: 'hard' },
      { avoid: 'oversharpened HDR look', insteadSay: 'photographic dynamic range with fine film grain', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：space black #050810 底、冷底暖芯结构、体积光与尘埃、圆形母题贯穿。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject scale, keep the grade, volumetric light language and circular motif the same。',
    design: `# DESIGN：宇宙史诗片头（ch-micro-macro-epic-title）v1.0

## 一、元信息与定位

- id：ch-micro-macro-epic-title ／ 类别：频道基因 ／ 家族：影院级片头 CG ／ 年代：2014 至今 ／ 地域：科学纪录片片头传统
- 一句话 DNA：从瞳孔飞进星云的一镜到底——无缝 VFX 转场把「自我认知到未知宇宙」缝成 90 秒的敬畏感。
- 定位叙事：一只人眼的瞳孔在放大，暗部溶入太空黑，虹膜的纹理化作星云的旋臂；蒲公英种子飘起，变成飞向星野的光点。尺度不断跃迁，音乐是唯一的导演。它相信：敬畏感来自连续性——宇宙与你之间没有剪辑点。
- 适用：宇宙学、演化史、「万物起源」级开场片头、章节序曲；不适用：正文讲解、数据呈现、快节奏内容。

## 二、参考源流

- 源流：《Cosmos: A Spacetime Odyssey》片头，Big Block Design Group 制作（Art of the Title 专访 https://www.artofthetitle.com/title/cosmos-a-spacetime-odyssey/ ）
- 对照基准：其瞳孔-星云-蒲公英的连续穿越段落。
- 英文 prompt 合法锚点：cinematic cosmic title sequence、volumetric light、photoreal CG macro——用影视工艺词，不写节目名与在世作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #050810 | space black | 太空底（近黑非纯黑） | 约 55% |
| 主色 | #F5E9D0 | golden parchment | 标题字、暖光核心 | 约 10% |
| 次色 | #6C4AB6 | nebula violet | 星云体、暗部冷调 | 约 20% |
| 强调一 | #FFB347 | amber | 恒星光、暖芯 | ≤10% |
| 强调二 | #7FDBFF | ice blue | 冰晶、星光、冷对比 | ≤5% |

- 冷底暖芯结构：外冷（紫/冰蓝）内暖（琥珀/金白），光的温度即叙事温度。
- 渐变政策：允许摄影级自然渐变（星云、光晕）；禁图形化渐变色带。

## 四、光线模型

- 光照模型：体积光/逆光剪影/星体自发光，强烈明暗对比。
- 阴影规则：深邃暗部沉入太空黑；亮部由光源侧雕出轮廓。
- 特效光政策：体积光柱与光晕合法（本风格的母语）；调色风格名：cinematic-cosmos-grade。

## 五、质感与瑕疵参数

- 主纹理：写实 CG 与实拍摄影元素混合（人眼虹膜、蒲公英、星云）。
- 次纹理：体积雾、尘埃粒子、胶片级细颗粒。
- 颗粒等级：1（prompt 词：fine cinematic film grain）。
- 边缘品质：摄影级景深——前景锐利、远景弥散；做旧等级：无。
- 媒介伪影：无（影院级当代制作；胶片颗粒是质感非年代痕迹）。

## 六、形状与线条

- 形状基元：自然母题——球体、螺旋、DNA 链、瞳孔、种子；无 UI 感图形。
- 线条系统：无描边概念；轮廓由逆光与景深形成。
- 负空间政策：太空黑即负空间；同屏光源焦点唯一。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：photoreal cinematic CG blended with live-action macro photography
- 材质隐喻：认知=瞳孔；生命=种子与 DNA；时间=星野漂移；起源=光从暗中诞生。
- 表面处理：摄影级动态范围；禁过锐化与 HDR 塑料感。

## 八、构图版式

- 默认景别语法：极微距（瞳孔/细胞）、穿越中景（种子飞行）、宇宙广角（星云全景）——三档尺度循环跃迁。
- 视角：镜头始终在「飞行」中；地平线可倾斜（失重感）。
- 留白比例：暗部 ≥50%；标题独占画面时四周留大片黑。
- 背景政策：写实星野与体积雾；禁图表与信息元素。

## 九、字体图文

- 标题：细长大写衬线/罗马体（思源宋体 ExtraLight），字距拉开如碑铭（0.2em 级）。
- 正文：思源宋体 Light（仅用于章节副题）。
- 字号阶梯：88（主标题）/ 44 / 24px；标题静置 ≥3s。
- 图内文字政策：标题由渲染层排版；图像生成默认 "no text overlays"。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic cosmic title sequence still, seamless match-cut composition from a human eye into a nebula landscape, deep space black #050810, volumetric light rays through drifting dust particles, amber #FFB347 and violet #6C4AB6 nebula glow with ice-blue #7FDBFF starlight, photoreal CG blended with live-action macro elements like dandelion seeds and iris textures, backlit silhouettes, epic scale leap across orders of magnitude, fine cinematic film grain, awe and wonder documentary mood, roman-serif title typography space, low-key high dynamic range"
- 负面短语（内联）："no UI graphics, no infographic elements, no cartoon style, no flat vector shapes, no neon saturation, no hard cuts implied, no text overlays, no watermark, no lens dirt cliche, no oversharpened detail"
- 色板行："Palette: space black #050810, golden parchment #F5E9D0, nebula violet #6C4AB6, amber #FFB347, ice blue #7FDBFF"
- 冲突禁词：flat vector / infographic / cartoon / neon / UI。
- 示例·远景："A vast violet nebula shaped faintly like an iris, one amber star burning at its core, dust motes drifting in a volumetric light shaft, …[SUFFIX]"
- 示例·中景："Dandelion seeds lifting off a dark stem, each seed catching amber backlight as it drifts toward a starfield, …[SUFFIX]"
- 示例·特写："Extreme macro of a human eye, the iris texture dissolving into swirling nebula filaments at its edge, …[SUFFIX]"

## 十一、动效人格

- 能量档位：calm；缓动人格：配乐驱动的庄严——power2.inOut 长镜头连续穿越，缓慢加速缓慢减速，无急促动作。
- 入场：ent-blur-focus（从虚空浮现）、ent-mask-reveal（光芒中显形）、ent-text-cascade（标题字缓现）。
- 强调：amb-glow-pulse（星体呼吸）、cam-dolly-zoom（认知反转，全片 ≤1 次）。
- 转场：trn-match-carry（瞳孔=星云的物形匹配，灵魂手法）、trn-zoom-through（尺度跃迁至少跨 5 个数量级）。
- 镜头：cam-push-in 长距连续穿越；氛围：amb-float-drift（尘埃常驻）；动效禁忌：硬切、急促节奏、UI 式弹出。

## 复刻钥匙

- **物形接物形匹配**：瞳孔=星云、种子=光点的圆形母题贯穿，观众与宇宙之间没有剪辑点。
- **冷底暖芯体积光**：紫蓝外场包裹琥珀内核，光柱穿过尘埃有体积感——平光即失去敬畏。
- **跨数量级尺度跃迁**：微距与宇宙广角在系列中并存且至少跨 5 个数量级，小尺度跳跃即平庸。

## 十二、验收清单

- [ ] 1. 背景为 #050810 太空黑，非纯黑，暗部有层次。
- [ ] 2. 光具有体积感（光柱/尘埃受光）。
- [ ] 3. 冷底暖芯结构成立（紫蓝外场 + 琥珀内核）。
- [ ] 4. 构图暗示物形接物形的匹配潜力（圆形母题贯穿）。
- [ ] 5. 有跨数量级的尺度暗示（微距与广角并存于系列）。
- [ ] 6. 胶片颗粒细腻（放大可见、缩略图不脏）。
- [ ] 7. 无 UI 图形、无信息图表、无卡通元素。
- [ ] 8. 标题字距拉开如碑铭，静置充分。
- [ ] 9. 眯眼测试：唯一光源焦点主导画面。
- [ ] 10. 与前 3 张已验收图并排看像同一支片头。
`,
    builtIn: true,
  },
]
