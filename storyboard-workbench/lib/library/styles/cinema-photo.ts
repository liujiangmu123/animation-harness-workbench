import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 D：电影与摄影视觉语言 28 式（cn- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集D-电影摄影视觉.md
// promptKit.styleSuffix 逐字取自报告（含 named reference 与 hex），为锁定区禁止同义改写；
// design 为 12 章 DESIGN.md：来源考证进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格写入代理填充；聚合入口在 lib/library/style-seeds.ts。

export const CINEMA_PHOTO_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'cn-wes-planimetric',
    name: '韦斯·安德森对称糖盒',
    nameEn: 'Wes Anderson Planimetric Pastel',
    category: '电影视觉',
    description:
      '一间被强迫症整理过的糖果玩具屋：镜头严格垂直于粉彩布景，人物钉在中轴看着你，道具如陈列柜般整齐。暖调、天真而有剧场感，用正面平拍与低饱和粉彩把世界摆成娃娃屋。',
    suitableFor: '分类学盘点、制度与流程拆解、历史轶事、心理学趣谈、俏皮式产品说明',
    palette: {
      bg: '#F5EFE1',
      primary: '#6E4B3A',
      secondary: '#F7C8C4',
      accent: ['#F2D98D', '#B3543F'],
    },
    fonts: { display: '方正兰亭圆 / 思源黑体 Medium（Futura 几何童话感）', body: '思源黑体 Light' },
    mood: ['强迫症', '天真', '剧场感', '暖粉彩'],
    forbidden: [
      '禁止主体偏离中轴（对称即人格）',
      '禁止高饱和荧光色与暗黑调（粉彩必须低饱和高明度）',
      '禁止手持晃动或倾斜机位',
      '禁止杂乱堆放——每件道具都要像陈列柜里摆好的',
      '禁止纯黑（深棕是唯一压秤色）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '玩具轨道派：power2.inOut 匀整推轨，落位即停零过冲，位移全部横平竖直',
      entranceStyle: '方向滑入（ent-slide-fade）沿直线轨道平移入场 + 遮罩揭示（ent-mask-reveal）开门式亮相',
      transitionStyle: '整屏横移换幕（trn-push / trn-world-pan）+ 硬切（trn-hard-cut）章节卡，禁斜向运动',
      notes: '运镜只许三种——90° 快速摇头、沿中轴直线推轨（cam-push-in）、整屏平移；对称构图不许被运动破坏；道具群摆放走 cho-stagger-list 等距错峰',
    },
    mediumClaim: 'cinematic still, 35mm fine-grain film with matte pastel production design',
    texture: {
      heroTexture: '哑光漆面与织物质感的手工道具面，无做旧',
      secondary: ['前中后三层平行布景的娃娃屋纵深', '俯拍桌面 knolling 阵列'],
      grainLevel: 1,
      grainPromptWord: 'fine 35mm film grain',
      edgeQuality: '横平竖直的锐利建筑线条，大景深全清晰（deep focus）',
      agingLevel: 'none（道具永远像新的）',
    },
    lighting: {
      model: '均匀柔和的棚拍式顶光/平光，无戏剧阴影（uniform soft toplight, flat even illumination）',
      shadow: '影子浅而软，几乎不承担叙事',
      gradeName: 'pastel-dollhouse-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, symmetrical planimetric composition in the style of Wes Anderson, camera facing a flat pastel facade head-on, dollhouse staging with the subject dead center, candy palette of powder pink #F7C8C4, sage mint #BFD8C2, butter yellow #F2D98D, cream #F5EFE1 and cocoa brown #6E4B3A, uniform soft daylight with no harsh shadows, tidy props arranged like a display case, fine 35mm Kodak film grain, deadpan storybook whimsy, crisp horizontal and vertical lines',
      negativePrompt:
        'no asymmetry, no dutch angle, no harsh dramatic shadows, no neon glow, no gritty grunge texture, no motion blur, no cluttered composition, no dark moody grading, no photobash collage, no fisheye distortion, no text, no watermark',
      paletteLine:
        'Palette: cream #F5EFE1, powder pink #F7C8C4, sage mint #BFD8C2, butter yellow #F2D98D, brick red #B3543F, cocoa brown #6E4B3A',
      bannedWords: ['asymmetry', 'dutch angle', 'harsh shadows', 'neon', 'grunge', 'motion blur'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5EFE1',
        '--primary': '#6E4B3A',
        '--secondary': '#F7C8C4',
        '--accent': '#F2D98D',
        '--accent-2': '#B3543F',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '天真而强迫症，像被整理过头的一间糖果玩具屋',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'deadpan storybook whimsy, display-case tidiness, precise alignment',
    },
    temperature: {
      axis: 'warm',
      register: 'confectionery-warm',
      kelvinHint: '5600K even studio daylight',
      promptWords: 'powder pink and butter yellow pastel warmth under even daylight',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'matte-painted dollhouse prop',
      imperfection: 'fine 35mm film grain only, props immaculate with zero aging and no vignette',
      promptWords: 'fine 35mm Kodak film grain, matte pastel production design, immaculate props',
    },
    referenceAnchors: [
      { term: 'symmetrical planimetric film composition', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会强制正面平拍与人物直视镜头，需要侧面叙事时须明确写出朝向' },
      { term: 'Wes Anderson pastel production design', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '安德森锚会拖入行李箱、制服、旅馆立面等收藏癖道具母题；在世导演名仅作 style-of 引用' },
    ],
    lightingScript: {
      keySource: 'soft studio toplight banks',
      direction: 'top-down and frontal, perfectly even',
      quality: 'soft',
      fillAndShadow: 'flat even illumination, shallow soft shadows that carry no drama',
      rim: 'none',
      atmosphere: 'clean bright stage air',
      contrastRatio: 'low 2:1 high-key',
      promptLine: 'uniform soft daylight with no harsh shadows, flat even dollhouse illumination',
    },
    feelLexicon: [
      { feel: '陈列柜秩序', channel: 'composition', promptPhrase: 'tidy props arranged like a display case, knolling-style order', avoidWords: ['clutter', 'random pile'] },
      { feel: '正面亮相', channel: 'composition', promptPhrase: 'subject dead center facing a flat pastel facade head-on', avoidWords: ['dutch angle', 'off-center candid'] },
      { feel: '糖盒温度', channel: 'color', promptPhrase: 'low-saturation high-brightness candy pastels with one cocoa anchor', avoidWords: ['neon', 'dark moody grading'] },
    ],
    negativeDiscipline: [
      { avoid: 'asymmetry', insteadSay: 'strict central symmetry with the subject pinned to the axis', severity: 'hard' },
      { avoid: 'harsh dramatic shadows', insteadSay: 'flat even soft light with shallow gentle shadows', severity: 'hard' },
      { avoid: 'pure black', insteadSay: 'cocoa brown #6E4B3A as the only anchoring dark', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：中轴对称、正面平拍、粉彩同明度家族、可可棕唯一深色、道具陈列式摆放。同章节同批生成并冻结模型参数；跨章节以章首验收图为风格参考，声明 keep the planimetric symmetry and pastel family, change only the subject。',
    design: `# DESIGN：韦斯·安德森对称糖盒（cn-wes-planimetric）v1.0

## 一、风格宣言

- 第一眼感觉：一间被强迫症整理过的糖果玩具屋，每个人都站在画面正中央看着你。
- 来源考证：韦斯·安德森与摄影指导 Robert Yeoman 自《瓶装火箭》起建立的「正面平拍」（planimetric）体系，在《布达佩斯大饭店》（2014，获奥斯卡最佳美术与服装设计）达到巅峰：镜头严格垂直于背景墙、人物钉在中轴、全片粉彩美术。
- 一句话 DNA：对称即人格——粉彩娃娃屋里的正面平拍舞台剧。
- 温度与性格：暖｜强迫症、天真、剧场感。
- 适用：分类盘点、流程拆解、历史轶事、俏皮说明；不适用：粗粝纪实与暗黑情绪题材。

## 二、复刻钥匙

1. 镜头与背景墙严格垂直＋主体居中——正面平拍是身份证。
2. 同明度粉彩色板＋一味可可深棕收底，禁纯黑。
3. 道具阵列式整齐摆放（博物馆陈列感），俯拍桌面 knolling。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5EFE1 | cream | 奶油底墙面 |
| 主色 | #6E4B3A | cocoa brown | 唯一压秤深色与文字 |
| 次色 | #F7C8C4 | powder pink | 扑粉粉主色块 |
| 强调一 | #F2D98D | butter yellow | 黄油黄点缀 |
| 强调二 | #B3543F | brick red | 砖红点缀 |
| 辅助色 | #BFD8C2 | sage mint | 鼠尾草薄荷辅助绿 |

- 规律：低饱和高明度粉彩相邻平铺，明度彼此接近；鼠尾草薄荷 #BFD8C2 作辅助绿；一场景一主色家族；深棕是唯一压秤色，禁纯黑。

## 四、光线模型

- 模型：均匀柔和的棚拍式顶光/平光，无戏剧阴影，影子浅而软。
- 英文描述词：uniform soft toplight, flat even illumination, no harsh shadows。
- 调色名：pastel-dollhouse-flat。

## 五、质感与年代伪影

- 胶片颗粒 1 档（fine 35mm film grain）；哑光漆面与织物质感（immaculate props）。
- 边缘品质：横平竖直的锐利建筑线；做旧等级：无——道具永远像新的。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：2.39:1 或 1.85:1 宽幅舞台，章节段落可切 4:3 复古画幅。
- 铁律：中轴对称；一点透视或纯正面；人物看镜头；画框内再套画框（门、窗、橱窗）。
- 空间像剖开的娃娃屋，分前中后三层平行布景；大景深全清晰；俯拍桌面整齐排物。
- 留白：墙面即留白；一屏视觉分组 ≤3。

## 七、图形与材质语言

- 线条横平竖直，人物正面或严格侧面，位移沿直线轨道。
- 材质隐喻：哑光漆面、织物、纸盒——一切像手工搭建的剧场道具。

## 八、媒介宣称

- mediumClaim：cinematic still, 35mm fine-grain film with matte pastel production design。
- 表面处理：matte，禁塑料高光与写实反射。

## 九、字体图文

- 标题：方正兰亭圆 / 思源黑体 Medium（几何童话感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层居中对称排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, symmetrical planimetric composition in the style of Wes Anderson, camera facing a flat pastel facade head-on, dollhouse staging with the subject dead center, candy palette of powder pink #F7C8C4, sage mint #BFD8C2, butter yellow #F2D98D, cream #F5EFE1 and cocoa brown #6E4B3A, uniform soft daylight with no harsh shadows, tidy props arranged like a display case, fine 35mm Kodak film grain, deadpan storybook whimsy, crisp horizontal and vertical lines"
- 负面短语："no asymmetry, no dutch angle, no harsh dramatic shadows, no neon glow, no gritty grunge texture, no motion blur, no cluttered composition, no dark moody grading, no photobash collage, no fisheye distortion, no text, no watermark"
- 色板行："Palette: cream #F5EFE1, powder pink #F7C8C4, sage mint #BFD8C2, butter yellow #F2D98D, brick red #B3543F, cocoa brown #6E4B3A"
- 冲突禁词：asymmetry / dutch angle / harsh shadows / neon / grunge / motion blur。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：玩具轨道派——power2.inOut 匀整推轨，落位即停零过冲。
- 运镜纪律：只许三种——90° 快速摇头、沿中轴直线推轨（cam-push-in）、整屏平移（trn-world-pan）；对称构图不许被运动破坏。
- 入场：ent-slide-fade 直线轨道平移、ent-mask-reveal 开门式亮相；转场：trn-push 整屏横移、trn-hard-cut 章节卡。
- 禁忌：手持晃动、斜向运动、弹性过冲、匀速漂移。

## 十二、禁止项与验收清单

- 禁止主体偏离中轴；禁止高饱和荧光色与暗黑调；禁止手持与倾斜机位；禁止杂乱堆放。
- [ ] 1. 主体与消失点钉在中轴，左右镜像误差极小。
- [ ] 2. 吸管抽查 3 处均落在粉彩家族，无纯黑。
- [ ] 3. 道具陈列柜式整齐，无随机堆叠。
- [ ] 4. 阴影浅而软，无戏剧硬影。
- [ ] 5. 并排缩略图与已验收帧同属一间「糖果屋」。
`,
    builtIn: true,
  },
  {
    id: 'cn-villeneuve-monolith',
    name: '维伦纽瓦雾中巨物',
    nameEn: 'Villeneuve Monumental Haze',
    category: '电影视觉',
    description:
      '雾里浮出说不出用途的巨大剪影，你突然意识到画面角落那粒尘埃是人。单一色相的大气渐变锁住整屏，焦橙全片只发生一次。冷、崇高、沉默，用超六成负空间与极端比例差制造敬畏与压迫。',
    suitableFor: '宇宙尺度、深时地质、巨型工程、AI 与未知智能、气候临界点',
    palette: {
      bg: '#26292C',
      primary: '#D9CFC0',
      secondary: '#6E7378',
      accent: ['#C4652F', '#B99B6B'],
    },
    fonts: { display: '思源黑体 Thin（巨物级大字距极简标题）', body: '思源黑体 Light / MiSans' },
    mood: ['崇高', '沉默', '压迫感', '冷'],
    forbidden: [
      '禁止同屏出现两个色相家族（单色域是身份证）',
      '禁止把人拍大——人必须小到需要寻找',
      '禁止复杂装饰性结构（巨物必须是极简几何）',
      '禁止清澈通透的空气（雾与尘埃常驻）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '冰川漂移派：power1.inOut 超长时缓动，感知不到起止，一镜只做一件事',
      entranceStyle: '模糊聚焦（ent-blur-focus）自雾中显形 + 庄重升起（ent-rise）巨物浮现',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与极慢缓推（cam-push-in），一镜到底的时间感',
      notes: '每镜只做一次极慢推进或拉远（cam-pull-back）；雾层用视差呼吸（cho-parallax-layers）；焦橙事件配 emp-accent-pulse 全片至多一次',
    },
    mediumClaim: 'cinematic still, large-format digital cinematography with atmospheric haze',
    texture: {
      heroTexture: '混凝土/沙面/金属哑光肌理，大气尘埃悬浮',
      secondary: ['穿雾的轮廓软化', '沙尘颗粒层'],
      grainLevel: 1,
      grainPromptWord: 'fine digital grain, atmospheric dust and haze',
      edgeQuality: '轮廓被雾软化但形体坚硬，深景深大全景',
      agingLevel: 'none（时间感来自尺度而非做旧）',
    },
    lighting: {
      model: '穿雾的柔性定向光，单一光源方向，剪影优先，偶有顶部天光缝隙（soft directional light through mist, silhouette against glowing haze）',
      shadow: '剪影即阴影——形体沉入雾中的暗面，无硬边投影',
      gradeName: 'monolith-haze',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, IMAX-scale minimalist science fiction in the style of Denis Villeneuve and Roger Deakins, colossal monolithic silhouette dwarfing a tiny human figure, thick atmospheric haze and dust, monochromatic palette of fog beige #D9CFC0, sand ochre #B99B6B, slate gray #6E7378, charcoal #26292C with one burnt-orange #C4652F glow event, vast negative space, soft directional light through mist, clean brutalist geometry, fine digital grain, slow sublime dread and awe',
      negativePrompt:
        'no clutter, no busy detail, no saturated rainbow colors, no cheerful bright lighting, no shallow depth of field portrait, no lens flare spam, no gothic ornament, no cartoon shapes, no high-key daylight, no text, no watermark',
      paletteLine:
        'Palette: fog beige #D9CFC0, sand ochre #B99B6B, slate gray #6E7378, cold teal shadow #3E4A52, charcoal #26292C, burnt orange #C4652F',
      bannedWords: ['clutter', 'saturated rainbow', 'cheerful', 'lens flare', 'gothic ornament', 'cartoon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#26292C',
        '--primary': '#D9CFC0',
        '--secondary': '#6E7378',
        '--accent': '#C4652F',
        '--accent-2': '#B99B6B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '崇高而沉默，像雾中浮出的一座说不出用途的巨物',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'futuristic',
      edgeFeel: 'gentle',
      promptWords: 'cinematic scale contrast, vast negative space, slow sublime dread and awe',
    },
    temperature: {
      axis: 'cool',
      register: 'sublime-cool',
      kelvinHint: '6500K overcast haze',
      promptWords: 'monochrome fog-beige and slate ambience with one burnt-orange event',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'brutalist concrete and sand',
      imperfection: 'fine digital grain, suspended atmospheric dust',
      promptWords: 'matte brutalist surfaces, fine digital grain, atmospheric dust and haze',
    },
    referenceAnchors: [
      { term: 'IMAX-scale minimalist science fiction cinematography', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会自动加巨构剪影与米粒人形比例差，非巨物题材需声明主体尺度' },
      { term: 'Denis Villeneuve and Roger Deakins monolith haze', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '维伦纽瓦为在世导演，仅作 style-of 引用；锚会拖入沙丘式沙海与降临式悬浮舰母题' },
    ],
    lightingScript: {
      keySource: 'soft directional light filtering through mist',
      direction: 'single source, low or top sky-slit',
      quality: 'soft',
      fillAndShadow: 'silhouette-first exposure, forms sinking into haze instead of hard shadows',
      rim: 'glowing haze behind the monolith substitutes for rim light',
      atmosphere: 'thick atmospheric haze and dust, always',
      contrastRatio: 'medium 4:1 silhouette against glowing fog',
      promptLine: 'soft directional light through mist, silhouette against glowing haze, single-source ambience',
    },
    feelLexicon: [
      { feel: '人小天大', channel: 'composition', promptPhrase: 'colossal monolithic silhouette dwarfing a tiny human figure', avoidWords: ['close-up portrait', 'crowd'] },
      { feel: '单色雾域', channel: 'color', promptPhrase: 'monochromatic sand-and-slate atmospheric gradient locking the frame', avoidWords: ['rainbow', 'two hue families'] },
      { feel: '焦橙事件', channel: 'color', promptPhrase: 'one burnt-orange #C4652F glow event like a signal flare', avoidWords: ['multiple warm accents'] },
    ],
    negativeDiscipline: [
      { avoid: 'two hue families in one frame', insteadSay: 'one monochromatic atmospheric family per scene', severity: 'hard' },
      { avoid: 'large human figures', insteadSay: 'human as a one-percent-height scale marker to be searched for', severity: 'hard' },
      { avoid: 'clear transparent air', insteadSay: 'thick haze and suspended dust as permanent atmosphere', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：单色相大气渐变、巨物剪影+微小人形、负空间 ≥60%、雾尘常驻、焦橙事件全片至多一次。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the monochrome haze and scale contrast, change only the monolith。',
    design: `# DESIGN：维伦纽瓦雾中巨物（cn-villeneuve-monolith）v1.0

## 一、风格宣言

- 第一眼感觉：雾里浮出一座说不出用途的巨大剪影，你突然意识到画面角落那粒尘埃是人。
- 来源考证：丹尼斯·维伦纽瓦与三任摄影指导共建的「极简巨物」语法——《降临》（2016，Bradford Young）的悬浮贝壳舰、《银翼杀手 2049》（2017，Roger Deakins 获奥斯卡最佳摄影）的雾中废都、《沙丘》（2021，Greig Fraser 获奥斯卡最佳摄影）的沙海巨构。
- 一句话 DNA：单色雾域中的极简巨构剪影，人是 1% 高度的比例尺。
- 温度与性格：冷｜崇高、沉默、压迫感。
- 适用：宇宙尺度、深时地质、巨型工程、AI 与未知智能；不适用：亲切轻快的日常小题。

## 二、复刻钥匙

1. 单色相大气渐变＋一次焦橙事件（像一场沙尘暴或一枚信号弹）。
2. 巨物剪影与微小人形的极端比例差——人必须小到需要寻找。
3. ≥60% 负空间与穿雾柔光，地平线极低或极高制造失衡。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #26292C | charcoal | 炭黑暗部与底 |
| 主色 | #D9CFC0 | fog beige | 雾米白大气与亮部 |
| 次色 | #6E7378 | slate gray | 板岩灰巨构中间调 |
| 强调一 | #C4652F | burnt orange | 焦橙事件色（全片一次） |
| 强调二 | #B99B6B | sand ochre | 沙赭色域变体 |

- 规律：整屏锁死单一色相家族做大气渐变（沙系或灰系），冷青影 #3E4A52 作暗面；焦橙全片只发生一次。

## 四、光线模型

- 模型：穿雾的柔性定向光，单一光源方向，剪影优先；偶有顶部天光缝隙。
- 英文描述词：soft directional light through mist, silhouette against glowing haze, single-source ambience。
- 调色名：monolith-haze。

## 五、质感与年代伪影

- 胶片颗粒 1 档（fine digital grain）；混凝土/沙面/金属哑光肌理，大气尘埃悬浮。
- 边缘品质：轮廓被雾软化但形体坚硬；做旧等级：无——时间感来自尺度。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：2.39:1 宽幅或 IMAX 1.43:1 竖向压迫段落。
- 铁律：巨大负空间（留白 ≥60%）；主体剪影贴边或压地平线；严格水平线；对称仅用于神圣时刻。
- 极简几何巨构（单体、粗野主义直线与缓弧）；深景深大全景；人物是 1% 高度的比例尺。

## 七、图形与材质语言

- 形状基元：单体几何、粗野主义直线与缓弧，禁装饰性结构。
- 材质隐喻：混凝土=沉默、沙=时间、金属哑光=未知智能。

## 八、媒介宣称

- mediumClaim：cinematic still, large-format digital cinematography with atmospheric haze。
- 表面处理：matte 哑光，禁高光泽与镜面反射。

## 九、字体图文

- 标题：思源黑体 Thin，超大字距极简排印；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；标题由渲染层以极小字号配巨大留白排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, IMAX-scale minimalist science fiction in the style of Denis Villeneuve and Roger Deakins, colossal monolithic silhouette dwarfing a tiny human figure, thick atmospheric haze and dust, monochromatic palette of fog beige #D9CFC0, sand ochre #B99B6B, slate gray #6E7378, charcoal #26292C with one burnt-orange #C4652F glow event, vast negative space, soft directional light through mist, clean brutalist geometry, fine digital grain, slow sublime dread and awe"
- 负面短语："no clutter, no busy detail, no saturated rainbow colors, no cheerful bright lighting, no shallow depth of field portrait, no lens flare spam, no gothic ornament, no cartoon shapes, no high-key daylight, no text, no watermark"
- 色板行："Palette: fog beige #D9CFC0, sand ochre #B99B6B, slate gray #6E7378, cold teal shadow #3E4A52, charcoal #26292C, burnt orange #C4652F"
- 冲突禁词：clutter / saturated rainbow / cheerful / lens flare / gothic ornament / cartoon。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：冰川漂移派——power1.inOut 超长时缓动，感知不到起止。
- 运镜纪律：每镜只做一次极慢推进（cam-push-in）或拉远（cam-pull-back）；一镜到底的时间感。
- 入场：ent-blur-focus 自雾中显形、ent-rise 巨物庄重浮现；转场：trn-defocus-dissolve 失焦叠化。
- 雾层用 cho-parallax-layers 视差呼吸；焦橙事件配 emp-accent-pulse，全片至多一次。
- 禁忌：快速剪辑、弹性动画、多焦点同动。

## 十二、禁止项与验收清单

- 禁止同屏两个色相家族；禁止把人拍大；禁止复杂装饰结构；禁止清澈通透的空气。
- [ ] 1. 整屏色相直方图收敛于单一家族。
- [ ] 2. 人形高度 ≤ 画面 5%，需要寻找才能发现。
- [ ] 3. 负空间 ≥60%，地平线严格水平。
- [ ] 4. 雾与尘埃可见，巨物轮廓被大气软化。
- [ ] 5. 焦橙至多一处，且是叙事事件。
`,
    builtIn: true,
  },
  {
    id: 'cn-wkw-neon',
    name: '王家卫霓虹夜雨',
    nameEn: 'Wong Kar-wai Neon Reverie',
    category: '电影视觉',
    description:
      '深夜便利店的暖光里有人擦肩而过，世界糊成一条流动的霓虹。钨丝暖橙浸染空气，霓虹绿与品红点睛，抽帧慢门拖影与过期胶片粗颗粒让都市夜显得暧昧、孤独而迷离。',
    suitableFor: '记忆与遗忘、时间感知、城市社会学、成瘾机制、情绪心理学',
    palette: {
      bg: '#12211E',
      primary: '#D98E32',
      secondary: '#4A6B4F',
      accent: ['#C43E63', '#8C1F28'],
    },
    fonts: { display: '思源宋体 Heavy（霓虹灯牌衬线，可配手写楷体点缀）', body: '思源黑体' },
    mood: ['暧昧', '孤独', '迷离', '暖夜'],
    forbidden: [
      '禁止白昼场景与均匀照明（这是永恒的午夜）',
      '禁止画面全清晰——必须有失焦层或拖影层',
      '禁止冷蓝调色（冷色只允许墨青做底）',
      '禁止空旷构图（拥挤与遮挡才是城市的体温）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '抽帧拖影派：steps 步进节奏混 power2.out，运动带扫帚状残影',
      entranceStyle: '模糊聚焦（ent-blur-focus）+ 涂抹入场（ent-smear-in）拖影质感亮相',
      transitionStyle: '速度坡道（trn-speed-ramp）快慢呼吸 + 情绪跳切（trn-jump-cut）',
      notes: '手持呼吸感常驻（amb-breathing 幅度加大）；前景遮挡层与主体做双层视差（cho-parallax-layers）；霓虹灯牌挂 amb-glow-pulse 缓慢明灭',
    },
    mediumClaim: 'cinematic still, expired 35mm film with step-printed motion smear',
    texture: {
      heroTexture: '过期胶片粗颗粒 + 高感光噪点',
      secondary: ['湿滑反光路面', '常驻烟雾与湿热空气'],
      grainLevel: 3,
      grainPromptWord: 'heavy expired 35mm film grain',
      edgeQuality: '浅景深失焦层与抽帧拖影层溶解边缘',
      agingLevel: 'expired film（过期胶片色偏）',
    },
    lighting: {
      model: '钨丝灯与霓虹管的实景光源（motivated practicals），光源常入画（tungsten practical glow, neon sign accents）',
      shadow: '无补光的大暗部，阴影染绿黑而非纯黑（deep underexposed shadows）',
      gradeName: 'neon-reverie',
    },
    eraArtifacts: ['过期胶片色偏与粗颗粒', '抽帧慢门拖影', '湿面霓虹倒影'],
    promptKit: {
      styleSuffix:
        'cinematic still, Hong Kong neon night in the style of Wong Kar-wai and Christopher Doyle, expired-film saturated tungsten glow, rain-slicked alley reflections, smeared motion trails from step printing, palette of amber lamplight #D98E32, deep red #8C1F28, tungsten green #4A6B4F, teal night #1E3B3A and magenta neon #C43E63, shallow depth of field through doorframes and glass, cigarette smoke haze, heavy 35mm grain, lonely romantic longing, cropped intimate framing',
      negativePrompt:
        'no daylight, no clean sharp clarity, no cool blue grading, no wide empty landscape, no symmetrical composition, no pastel palette, no clinical lighting, no pure black shadows, no cartoon outline, no text, no watermark',
      paletteLine:
        'Palette: tungsten amber #D98E32, deep red #8C1F28, tungsten green #4A6B4F, teal night #1E3B3A, magenta neon #C43E63, green-black #12211E',
      bannedWords: ['daylight', 'clean clarity', 'cool blue', 'pastel', 'symmetrical', 'pure black'],
    },
    rendering: {
      cssVars: {
        '--bg': '#12211E',
        '--primary': '#D98E32',
        '--secondary': '#4A6B4F',
        '--accent': '#C43E63',
        '--accent-2': '#8C1F28',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '暧昧而迷离，像深夜便利店暖光里糊成一条的流动霓虹',
      priceFeel: '',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'lonely romantic longing, cropped intimate framing, dreamlike motion smear',
    },
    temperature: {
      axis: 'warm',
      register: 'humid-neon-warm',
      kelvinHint: '2800K tungsten soak',
      promptWords: 'tungsten amber air with magenta and green neon accents in teal night',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'rain-slicked asphalt and steamy glass',
      imperfection: 'heavy expired-film grain, motion smear, condensation on windows',
      promptWords: 'heavy expired 35mm film grain, rain-slicked reflections, smoky humid air',
    },
    referenceAnchors: [
      { term: 'expired 35mm film with step-printed motion smear', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '拖影工艺锚会给一切运动物体拉出扫帚状残影，静物特写需声明 still subject' },
      { term: 'Wong Kar-wai and Christopher Doyle Hong Kong night', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '王家卫为在世导演，仅作 style-of 引用；锚会拖入旗袍、便利店、湿巷等港岛母题' },
    ],
    lightingScript: {
      keySource: 'tungsten practicals and neon signs in frame',
      direction: 'from lamps and signage inside the scene',
      quality: 'mixed',
      fillAndShadow: 'no fill, deep underexposed shadows dyed green-black never pure black',
      rim: 'neon edge glow on wet surfaces and hair',
      atmosphere: 'cigarette smoke haze and humid night air',
      contrastRatio: 'high 8:1 with glowing pools of light',
      promptLine: 'tungsten practical glow, neon sign accents, deep underexposed green-black shadows',
    },
    feelLexicon: [
      { feel: '擦肩暧昧', channel: 'composition', promptPhrase: 'shallow depth of field through doorframes and glass, subject glimpsed at the frame edge', avoidWords: ['symmetrical', 'wide empty landscape'] },
      { feel: '时间拖影', channel: 'combo', promptPhrase: 'smeared motion trails from step printing', avoidWords: ['clean sharp clarity', 'frozen action'] },
      { feel: '都市体温', channel: 'light', promptPhrase: 'crowded lamplit alley with layered foreground obstructions', avoidWords: ['clinical lighting', 'daylight'] },
    ],
    negativeDiscipline: [
      { avoid: 'daylight scenes', insteadSay: 'perpetual midnight lit only by practicals and neon', severity: 'hard' },
      { avoid: 'full-frame sharpness', insteadSay: 'at least one defocused or smeared layer in every frame', severity: 'hard' },
      { avoid: 'pure black shadows', insteadSay: 'shadows dyed green-black with faint tungsten bounce', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：钨丝暖橙空气、霓虹绿/品红点光、绿黑阴影、失焦或拖影层、前景遮挡构图。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the tungsten soak and motion smear, change only the street corner。',
    design: `# DESIGN：王家卫霓虹夜雨（cn-wkw-neon）v1.0

## 一、风格宣言

- 第一眼感觉：深夜便利店的暖光里，有人擦肩而过，世界糊成一条流动的霓虹。
- 来源考证：王家卫与摄影指导杜可风（Christopher Doyle）在《重庆森林》（1994）《堕落天使》（1995）确立、与李屏宾在《花样年华》（2000）深化的香港夜色语法：钨丝灯暖橙浸染、霓虹绿与品红点睛、step-printing 抽帧慢门拖影。
- 一句话 DNA：钨丝暖橙是空气本身，霓虹只做点睛，运动拖成一条模糊的乡愁。
- 温度与性格：暖｜暧昧、孤独、迷离。
- 适用：记忆、时间感知、城市情绪、成瘾机制；不适用：清晰明快的说明性图解。

## 二、复刻钥匙

1. 钨丝暖橙浸染＋霓虹绿/品红点光——暖是空气，彩是灯。
2. 抽帧慢门拖影与浅景深遮挡构图（门框、栏杆、玻璃再取景）。
3. 过期胶片粗颗粒与湿面反光——高饱和但明度压低。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #12211E | green-black | 绿黑影底 |
| 主色 | #D98E32 | tungsten amber | 钨丝琥珀空气 |
| 次色 | #4A6B4F | tungsten green | 钨绿中间调 |
| 强调一 | #C43E63 | magenta neon | 品红霓虹点光 |
| 强调二 | #8C1F28 | deep red | 深红织物与灯罩 |
| 辅助色 | #1E3B3A | teal night | 墨青夜冷底 |

- 规律：暖橙是空气本身，霓虹绿/品红只做小面积光源点；墨青夜 #1E3B3A 做冷底；阴影染绿黑而非纯黑；饱和度高但明度压低。

## 四、光线模型

- 模型：钨丝灯与霓虹管的实景光源（motivated practicals），无补光的大暗部，光源常入画。
- 英文描述词：tungsten practical glow, neon sign accents, deep underexposed shadows。
- 调色名：neon-reverie。

## 五、质感与年代伪影

- 胶片颗粒 3 档（heavy expired 35mm film grain）；湿滑反光路面、烟雾常驻。
- 伪影：过期胶片色偏、抽帧慢门拖影、湿面霓虹倒影。
- 边缘品质：失焦层与拖影层溶解边缘；做旧等级：过期胶片。

## 六、画幅与构图律

- 画幅：1.66:1 或 2.39:1，特写贴脸。
- 铁律：门框/窗格再取景（frame within frame）；主体常偏置于画面边缘；1/3 画面被前景遮挡物占据。
- 浅景深；运动物体拉出扫帚状拖影；竖向线条密集（巷道、雨丝、灯管）。

## 七、图形与材质语言

- 线条：竖向密集切割；轮廓被拖影与失焦溶解。
- 材质隐喻：湿路面=镜子、烟=时间、玻璃=距离。

## 八、媒介宣称

- mediumClaim：cinematic still, expired 35mm film with step-printed motion smear。
- 表面处理：湿面高反光与颗粒噪点共存。

## 九、字体图文

- 标题：思源宋体 Heavy（霓虹灯牌衬线气质）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层字幕可用暖橙描边模拟灯牌。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Hong Kong neon night in the style of Wong Kar-wai and Christopher Doyle, expired-film saturated tungsten glow, rain-slicked alley reflections, smeared motion trails from step printing, palette of amber lamplight #D98E32, deep red #8C1F28, tungsten green #4A6B4F, teal night #1E3B3A and magenta neon #C43E63, shallow depth of field through doorframes and glass, cigarette smoke haze, heavy 35mm grain, lonely romantic longing, cropped intimate framing"
- 负面短语："no daylight, no clean sharp clarity, no cool blue grading, no wide empty landscape, no symmetrical composition, no pastel palette, no clinical lighting, no pure black shadows, no cartoon outline, no text, no watermark"
- 色板行："Palette: tungsten amber #D98E32, deep red #8C1F28, tungsten green #4A6B4F, teal night #1E3B3A, magenta neon #C43E63, green-black #12211E"
- 冲突禁词：daylight / clean clarity / cool blue / pastel / symmetrical / pure black。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：抽帧拖影派——steps 步进节奏混 power2.out，运动带残影。
- 运镜纪律：手持呼吸常驻（amb-breathing 幅度加大）；前景遮挡层与主体双层视差（cho-parallax-layers）。
- 入场：ent-blur-focus 失焦显形、ent-smear-in 拖影闯入；转场：trn-speed-ramp 快慢呼吸、trn-jump-cut 情绪跳切。
- 霓虹灯牌挂 amb-glow-pulse 缓慢明灭。
- 禁忌：全画面清晰、稳定三脚架感、冷蓝调转场。

## 十二、禁止项与验收清单

- 禁止白昼与均匀照明；禁止画面全清晰；禁止冷蓝调色；禁止空旷构图。
- [ ] 1. 至少一层失焦或拖影存在。
- [ ] 2. 暖橙浸染全画，霓虹绿/品红仅小面积点光。
- [ ] 3. 阴影染绿黑，无纯黑死影。
- [ ] 4. 前景遮挡（门框/玻璃/人影）占画约 1/3。
- [ ] 5. 颗粒明显可见，湿面有霓虹倒影。
`,
    builtIn: true,
  },
  {
    id: 'cn-kubrick-onepoint',
    name: '库布里克一点透视',
    nameEn: 'Kubrickian One-Point Corridor',
    category: '电影视觉',
    description:
      '走廊尽头有什么在等你：一切直线冲向唯一居中的消失点，广角深景深锐利到非人。无菌白与油灰米铺满建筑，动脉红一屏至多一处。冷、精密、疏离——过度清晰本身就是不祥。',
    suitableFor: '人工智能伦理、系统与失控、太空探索、建筑与空间心理、实验伦理史',
    palette: {
      bg: '#EDEAE3',
      primary: '#101214',
      secondary: '#C9BFA8',
      accent: ['#A31621', '#2E4057'],
    },
    fonts: { display: '思源黑体 Medium（Futura 式几何冷感，大字距）', body: '思源黑体 Light' },
    mood: ['精密', '疏离', '不祥', '冷静'],
    forbidden: [
      '禁止消失点偏离画面中心',
      '禁止浅景深虚化（每一层纵深都要清晰）',
      '禁止红色之外的第二强调色',
      '禁止温馨氛围——冷静本身就是悬念',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '帝王推轨派：power1.inOut 恒速直线，零弹性零过冲，运动像被程序执行',
      entranceStyle: '遮罩揭示（ent-mask-reveal）对称开场 + 静帧凝视（emp-tome-e 思想）',
      transitionStyle: '硬切（trn-hard-cut）乐章式换段 + 沿中轴缓慢推近（cam-push-in）',
      notes: '运镜只许沿纵深轴推拉（cam-push-in / cam-pull-back）；消失点永远锁屏幕中心；长时间静帧凝视制造不祥；禁手持禁摇晃',
    },
    mediumClaim: 'cinematic still, 65mm film with wide-angle deep focus',
    texture: {
      heroTexture: '光洁建筑表面与图案化地毯/瓷砖韵律',
      secondary: ['65mm 细颗粒'],
      grainLevel: 1,
      grainPromptWord: 'subtle 65mm film grain',
      edgeQuality: '广角深景深，边缘线全部锐利',
      agingLevel: 'none（无菌标本感）',
    },
    lighting: {
      model: '均匀荧光/建筑光，无影或浅影的「标本照明」（uniform fluorescent illumination, eerie evenness）',
      shadow: '几乎无影——恐怖来自过度清晰',
      gradeName: 'clinical-even',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, Kubrickian one-point perspective, perfectly centered corridor converging to a single vanishing point, rigorous symmetry in the style of Stanley Kubrick, wide-angle lens with deep focus, clinical palette of sterile white #EDEAE3, putty beige #C9BFA8, arterial red #A31621, cold navy #2E4057 and void black #101214, uniform fluorescent illumination with eerie stillness, immaculate geometric interior, subtle 65mm film grain, detached omniscient gaze, unsettling institutional calm',
      negativePrompt:
        'no dutch angle, no handheld shake, no asymmetry, no shallow depth of field, no warm cozy mood, no clutter, no organic irregular shapes, no soft romantic glow, no grunge decay, no text, no watermark',
      paletteLine:
        'Palette: sterile white #EDEAE3, putty beige #C9BFA8, arterial red #A31621, cold navy #2E4057, void black #101214',
      bannedWords: ['dutch angle', 'handheld', 'asymmetry', 'shallow depth of field', 'cozy', 'clutter'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDEAE3',
        '--primary': '#101214',
        '--secondary': '#C9BFA8',
        '--accent': '#A31621',
        '--accent-2': '#2E4057',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '精密而不祥，像一条对称得不敢眨眼的无尽走廊',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'unsettling institutional calm, machined precision, detached omniscient gaze',
    },
    temperature: {
      axis: 'cool',
      register: 'clinical-cool',
      kelvinHint: '4500K fluorescent evenness',
      promptWords: 'sterile white and putty beige chill with one arterial red pulse',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'polished institutional lacquer',
      imperfection: 'none beyond subtle 65mm grain, surfaces immaculate',
      promptWords: 'pristine architectural surfaces, patterned carpet symmetry, subtle 65mm film grain',
    },
    referenceAnchors: [
      { term: 'Kubrickian one-point perspective corridor', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '库布里克（已故）签名机位锚会拖入酒店长廊、飞船走廊与图案地毯母题，非走廊空间需声明场景类型' },
      { term: '65mm wide-angle deep-focus cinematography', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '会强制全画面清晰与广角轻微透视拉伸' },
    ],
    lightingScript: {
      keySource: 'uniform fluorescent and architectural fixtures',
      direction: 'even from ceiling grid',
      quality: 'flat',
      fillAndShadow: 'shadowless specimen illumination, dread from over-clarity',
      rim: 'none',
      atmosphere: 'sterile still air',
      contrastRatio: 'low 2:1 across the frame',
      promptLine: 'uniform fluorescent illumination, shadowless clinical light, eerie evenness',
    },
    feelLexicon: [
      { feel: '系统逼视', channel: 'composition', promptPhrase: 'perfectly centered corridor converging to a single vanishing point', avoidWords: ['dutch angle', 'asymmetry'] },
      { feel: '标本照明', channel: 'light', promptPhrase: 'shadowless clinical evenness where everything is too visible', avoidWords: ['romantic glow', 'cozy'] },
      { feel: '动脉警报', channel: 'color', promptPhrase: 'one arterial red #A31621 element beating inside sterile architecture', avoidWords: ['second accent color'] },
    ],
    negativeDiscipline: [
      { avoid: 'off-center vanishing point', insteadSay: 'vanishing point pinned to the exact geometric center', severity: 'hard' },
      { avoid: 'shallow depth of field', insteadSay: 'wide-angle deep focus keeping every depth layer sharp', severity: 'hard' },
      { avoid: 'warm cozy mood', insteadSay: 'detached institutional stillness as suspense', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：居中消失点、广角深景深、无菌低彩建筑色、动脉红一屏一处、无影均匀照明。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the one-point symmetry and clinical light, change only the space。',
    design: `# DESIGN：库布里克一点透视（cn-kubrick-onepoint）v1.0

## 一、风格宣言

- 第一眼感觉：走廊尽头有什么在等你，画面对称得让人不敢眨眼。
- 来源考证：斯坦利·库布里克的签名机位——《2001 太空漫游》（1968）的飞船走廊、《闪灵》（1980）的酒店长廊、《发条橙》的柯罗瓦奶吧：广角镜头正对纵深轴，一切直线汇向唯一消失点；《巴里·林登》（1975）更以 NASA Zeiss f/0.7 镜头实现烛光实拍。
- 一句话 DNA：单个居中消失点的几何秩序，高到非人——过度清晰即恐惧。
- 温度与性格：冷｜精密、疏离、不祥。
- 适用：AI 伦理、系统与失控、空间心理；不适用：温馨亲切、手作温度的题材。

## 二、复刻钥匙

1. 单个居中消失点＋广角深景深——地板线、天花线、墙线像轨道冲向尽头。
2. 无菌低彩建筑色＋一处动脉红（一屏至多一处红）。
3. 无影均匀照明带来的「标本式过度清晰」，镜头高度常压低至腰部以下。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EDEAE3 | sterile white | 无菌白建筑底 |
| 主色 | #101214 | void black | 虚空黑文字与深部 |
| 次色 | #C9BFA8 | putty beige | 油灰米墙面/地毯 |
| 强调一 | #A31621 | arterial red | 动脉红（唯一心跳与警报） |
| 强调二 | #2E4057 | cold navy | 冷藏蓝辅助 |

- 规律：大面积低彩度建筑色（白/米/灰），红是唯一强调、一屏至多一处；色块边界硬朗。

## 四、光线模型

- 模型：均匀荧光/建筑光，无影或浅影的「标本照明」，恐怖来自过度清晰。
- 英文描述词：uniform fluorescent illumination, shadowless clinical light, eerie evenness。
- 调色名：clinical-even。

## 五、质感与年代伪影

- 胶片颗粒 1 档（subtle 65mm film grain）；建筑表面光洁，图案化地毯/瓷砖作韵律。
- 边缘品质：广角深景深，边缘线全部锐利；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：2.20:1（70mm 史诗感）或 1.85:1。
- 铁律：严格中轴对称＋单个消失点；纵深走廊/隧道空间；人物正面直视镜头（Kubrick stare 姿态）。
- 镜头高度常压低至腰部以下；几何秩序高到非人。

## 七、图形与材质语言

- 形状基元：直线、网格、图案化重复单元（地毯、瓷砖、门洞）。
- 材质隐喻：光洁塑料与漆面=制度；图案地毯=催眠韵律。

## 八、媒介宣称

- mediumClaim：cinematic still, 65mm film with wide-angle deep focus。
- 表面处理：光洁、锐利、无做旧。

## 九、字体图文

- 标题：思源黑体 Medium，大字距几何排印（Futura 气质）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层标题居中、对称、克制。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Kubrickian one-point perspective, perfectly centered corridor converging to a single vanishing point, rigorous symmetry in the style of Stanley Kubrick, wide-angle lens with deep focus, clinical palette of sterile white #EDEAE3, putty beige #C9BFA8, arterial red #A31621, cold navy #2E4057 and void black #101214, uniform fluorescent illumination with eerie stillness, immaculate geometric interior, subtle 65mm film grain, detached omniscient gaze, unsettling institutional calm"
- 负面短语："no dutch angle, no handheld shake, no asymmetry, no shallow depth of field, no warm cozy mood, no clutter, no organic irregular shapes, no soft romantic glow, no grunge decay, no text, no watermark"
- 色板行："Palette: sterile white #EDEAE3, putty beige #C9BFA8, arterial red #A31621, cold navy #2E4057, void black #101214"
- 冲突禁词：dutch angle / handheld / asymmetry / shallow depth of field / cozy / clutter。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：帝王推轨派——power1.inOut 恒速直线，零弹性零过冲。
- 运镜纪律：只许沿纵深轴推拉（cam-push-in / cam-pull-back），消失点永远锁屏幕中心。
- 入场：ent-mask-reveal 对称开场；静帧凝视（emp-tome-e 思想）制造不祥；转场：trn-hard-cut 乐章式换段。
- 禁忌：手持、摇晃、斜角、弹性、任何偏离中轴的运动。

## 十二、禁止项与验收清单

- 禁止消失点偏心；禁止浅景深虚化；禁止第二强调色；禁止温馨氛围。
- [ ] 1. 消失点位于画面几何中心（偏差 <2%）。
- [ ] 2. 每层纵深均清晰，无虚化。
- [ ] 3. 红色至多一处，其余为低彩建筑色。
- [ ] 4. 照明均匀无影，无戏剧光比。
- [ ] 5. 直线全部严格水平/垂直/汇聚于中心。
`,
    builtIn: true,
  },
  {
    id: 'cn-fincher-noir',
    name: '芬奇数字暗调',
    nameEn: 'Fincher Digital Noir',
    category: '电影视觉',
    description:
      '台灯下的证物照片——每个像素都被检查过，黑暗里藏着没说完的话。阴影压向绿黑、高光染钠灯黄，整体亮度压到七八成，机位如手术刀般锁死。冷、精密、克制而阴郁。',
    suitableFor: '犯罪心理与法证科学、算法与数据隐私、金融黑箱、流行病溯源、调查新闻方法论',
    palette: {
      bg: '#0E1210',
      primary: '#C9CBB8',
      secondary: '#46586B',
      accent: ['#B8862F', '#26302B'],
    },
    fonts: { display: '思源黑体 Medium（档案标签式冷静无衬线）', body: '思源黑体 Light / MiSans' },
    mood: ['精密', '克制', '阴郁', '程序感'],
    forbidden: [
      '禁止阳光普照的高调画面',
      '禁止纯黑死影（阴影必须带绿）',
      '禁止晃动机位（稳定即控制感）',
      '禁止高饱和暖色大面积出现（钠黄只做光源色）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '手术刀锁定派：power2.inOut 精确短位移，落位零过冲，稳到像三脚架长在地上',
      entranceStyle: '模糊聚焦（ent-blur-focus）证物显影式亮相 + 遮罩揭示（ent-mask-reveal）档案翻开',
      transitionStyle: '硬切（trn-hard-cut）冷静换镜 + 数据交接（trn-data-handoff）线索传递',
      notes: '机位绝对水平锁定，禁手持呼吸；镜头只做必要的缓推（cam-push-in）逼近证物；强调用 emp-hit-stop 一帧顿挫；每帧信息密度高但秩序井然',
    },
    mediumClaim: 'cinematic still, precision digital cinematography with sodium-green low-key grade',
    texture: {
      heroTexture: '法证级锐利表面细节，空气干净无雾',
      secondary: ['屏幕辉光与台灯光晕', '深色室内的秩序陈设'],
      grainLevel: 1,
      grainPromptWord: 'faint digital grain, forensic sharpness',
      edgeQuality: '中焦平视的克制锐利，背景压暗但结构可辨',
      agingLevel: 'none（数字时代的无瑕疵阴郁）',
    },
    lighting: {
      model: '低调实景光源（台灯、屏幕、窗缝），光比大但过渡柔，顶光造眼窝影（low-key motivated practicals, sodium-vapor warmth）',
      shadow: '阴影永不纯黑而是绿黑，白永不过曝，整体亮度压到 70-80%',
      gradeName: 'sodium-green-noir',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, David Fincher digital thriller look, sodium-green shadow grade, precision-locked composition at eye level, palette of green-black #0E1210, shadow moss #26302B, steel blue #46586B, sodium amber #B8862F and pale bone #C9CBB8, low-key practical lighting with motivated desk lamps, crushed blacks that never reach pure black, clinical sharpness with shallow focus falloff, faint digital grain, cold procedural dread, immaculate frame discipline',
      negativePrompt:
        'no warm cheerful tones, no pure black crush, no blown highlights, no handheld shake, no lens flare, no saturated primary colors, no soft dreamy blur, no vintage sepia, no cartoon stylization, no text, no watermark',
      paletteLine:
        'Palette: green-black #0E1210, shadow moss #26302B, steel blue #46586B, sodium amber #B8862F, pale bone #C9CBB8, gray sage #6B7A6E',
      bannedWords: ['cheerful', 'blown highlights', 'handheld', 'lens flare', 'sepia', 'dreamy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0E1210',
        '--primary': '#C9CBB8',
        '--secondary': '#46586B',
        '--accent': '#B8862F',
        '--accent-2': '#26302B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '克制而阴郁，像台灯下被逐像素检查过的证物照片',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'cold procedural dread, immaculate frame discipline, forensic scrutiny',
    },
    temperature: {
      axis: 'cool',
      register: 'procedural-cool',
      kelvinHint: '2700K sodium practicals in cold rooms',
      promptWords: 'green-black gloom warmed only by sodium amber lamp pools',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'clean desk lacquer and screen glass',
      imperfection: 'faint digital grain only, air perfectly clean',
      promptWords: 'forensic sharpness, faint digital grain, ordered dark interiors',
    },
    referenceAnchors: [
      { term: 'sodium-green low-key digital grade', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '钠绿调锚会把肤色推向青黄「病态健康」，健康人像需声明肤色基准' },
      { term: 'David Fincher digital thriller cinematography', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '芬奇为在世导演，仅作 style-of 引用；锚会拖入办公室审讯、档案桌面等罪案母题' },
    ],
    lightingScript: {
      keySource: 'motivated desk lamps, screens and window slits',
      direction: 'top-heavy, sculpting eye-socket shadows',
      quality: 'soft',
      fillAndShadow: 'large ratio with soft falloff, shadows green-black never pure black, whites never blown',
      rim: 'faint screen glow separation',
      atmosphere: 'clean dry air, no haze',
      contrastRatio: 'high 8:1 with soft transitions, overall exposure pulled to 70-80%',
      promptLine: 'low-key motivated practicals, soft falloff, sodium-vapor warmth, screen glow',
    },
    feelLexicon: [
      { feel: '手术刀机位', channel: 'composition', promptPhrase: 'precision-locked eye-level composition, tripod-still frame', avoidWords: ['handheld shake', 'dutch angle'] },
      { feel: '证据链秩序', channel: 'composition', promptPhrase: 'high information density arranged with dossier-like order', avoidWords: ['chaotic clutter'] },
      { feel: '病态健康', channel: 'color', promptPhrase: 'skin tones leaning cyan-yellow under sodium practicals', avoidWords: ['rosy warm skin', 'cheerful tones'] },
    ],
    negativeDiscipline: [
      { avoid: 'pure black crush', insteadSay: 'shadows settling into green-black with readable structure', severity: 'hard' },
      { avoid: 'blown highlights', insteadSay: 'whites capped below clipping, exposure pulled down twenty percent', severity: 'hard' },
      { avoid: 'handheld shake', insteadSay: 'surgically locked stable camera as the control mood', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：绿黑阴影+钠灯琥珀双色骨架、整体压暗 20%、白不炸、机位水平锁定。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the sodium-green grade and locked framing, change only the evidence on the desk。',
    design: `# DESIGN：芬奇数字暗调（cn-fincher-noir）v1.0

## 一、风格宣言

- 第一眼感觉：台灯下的证物照片——每个像素都被检查过，黑暗里藏着没说完的话。
- 来源考证：大卫·芬奇与摄影指导 Jeff Cronenweth 在《搏击俱乐部》（1999）《社交网络》（2010）《消失的爱人》（2014）打磨的数字暗调：《十二宫》（2007）起全面数字拍摄，阴影压向绿黑、高光染钠灯黄，机位如手术刀般锁死。
- 一句话 DNA：绿黑阴影＋钠灯琥珀的双色骨架，稳定即控制感。
- 温度与性格：冷｜精密、克制、阴郁。
- 适用：罪案推理、算法暗面、调查方法论；不适用：阳光明快、亲切治愈的题材。

## 二、复刻钥匙

1. 绿黑阴影＋钠灯琥珀的双色骨架——阴影永不纯黑而是绿黑。
2. 整体压暗 20% 且高光永不炸白，肤色偏青黄的「病态健康」。
3. 手术刀般水平锁定的机位纪律——数字稳定的零晃动。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0E1210 | green-black | 绿黑影底 |
| 主色 | #C9CBB8 | pale bone | 骨白亮面与文字 |
| 次色 | #46586B | steel blue | 钢青中间调 |
| 强调一 | #B8862F | sodium amber | 钠灯琥珀光源色 |
| 强调二 | #26302B | shadow moss | 影苔绿暗部层次 |

- 规律：灰鼠尾草 #6B7A6E 作过渡；白永不过曝，整体亮度压到 70-80%；钠黄只做光源色不做大面积色块。

## 四、光线模型

- 模型：低调实景光源（台灯、屏幕、窗缝），光比大但过渡柔，顶光造眼窝影。
- 英文描述词：low-key motivated practicals, soft falloff, sodium-vapor warmth, screen glow。
- 调色名：sodium-green-noir。

## 五、质感与年代伪影

- 胶片颗粒 1 档（faint digital grain）；表面细节锐利如法证照片，空气干净无雾。
- 边缘品质：中焦平视的克制锐利；做旧等级：无。
- 年代伪影：无——数字时代的无瑕疵阴郁。

## 六、画幅与构图律

- 画幅：2.39:1 宽幅。
- 铁律：锁定机位的稳定水平构图；人物于画面 1/3 处凝视画外；过肩与桌面俯拍的「档案视角」。
- 景深中浅，背景压暗但结构可辨；每帧信息密度高但秩序井然。

## 七、图形与材质语言

- 形状基元：办公室与档案空间的干净几何、桌面证物阵列。
- 材质隐喻：屏幕辉光=数据、台灯=审讯、档案纸=证据链。

## 八、媒介宣称

- mediumClaim：cinematic still, precision digital cinematography with sodium-green low-key grade。
- 表面处理：锐利、干净、压暗——法证质感。

## 九、字体图文

- 标题：思源黑体 Medium（档案标签式冷静）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层字幕用骨白小字，克制排印。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, David Fincher digital thriller look, sodium-green shadow grade, precision-locked composition at eye level, palette of green-black #0E1210, shadow moss #26302B, steel blue #46586B, sodium amber #B8862F and pale bone #C9CBB8, low-key practical lighting with motivated desk lamps, crushed blacks that never reach pure black, clinical sharpness with shallow focus falloff, faint digital grain, cold procedural dread, immaculate frame discipline"
- 负面短语："no warm cheerful tones, no pure black crush, no blown highlights, no handheld shake, no lens flare, no saturated primary colors, no soft dreamy blur, no vintage sepia, no cartoon stylization, no text, no watermark"
- 色板行："Palette: green-black #0E1210, shadow moss #26302B, steel blue #46586B, sodium amber #B8862F, pale bone #C9CBB8, gray sage #6B7A6E"
- 冲突禁词：cheerful / blown highlights / handheld / lens flare / sepia / dreamy。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：手术刀锁定派——power2.inOut 精确短位移，落位零过冲。
- 运镜纪律：机位绝对水平锁定，禁手持呼吸；只做必要的缓推（cam-push-in）逼近证物。
- 入场：ent-blur-focus 证物显影、ent-mask-reveal 档案翻开；强调：emp-hit-stop 一帧顿挫；转场：trn-hard-cut、trn-data-handoff 线索传递。
- 禁忌：晃动、光斑闪烁、弹性过冲、暖色渐变转场。

## 十二、禁止项与验收清单

- 禁止阳光高调；禁止纯黑死影；禁止晃动机位；禁止高饱和暖色大面积出现。
- [ ] 1. 阴影吸管值带绿（G 通道 > R、B）。
- [ ] 2. 直方图整体压暗，高光无溢出。
- [ ] 3. 水平线绝对水平，构图锁定。
- [ ] 4. 钠黄仅出现于光源处。
- [ ] 5. 画面信息密度高但秩序井然，无杂乱。
`,
    builtIn: true,
  },
  {
    id: 'cn-tarkovsky-zone',
    name: '塔可夫斯基潜行带',
    nameEn: 'Tarkovsky Sepia Zone',
    category: '电影视觉',
    description:
      '一片被世界遗忘的废墟，水滴声比说话声更响，时间在这里生了锈。褐绿窄色域近乎单色，饱和度砍到三成以下，万物潮湿生苔。中性偏冷的冥想气质，每帧都像一次漫长的呼吸。',
    suitableFor: '时间与熵、切尔诺贝利与核禁区生态、记忆神经科学、废墟生态学、哲学思辨',
    palette: {
      bg: '#33302A',
      primary: '#C9C4B4',
      secondary: '#5C6250',
      accent: ['#8A6F4D', '#7E5A3C'],
    },
    fonts: { display: '思源宋体（旧书页衬线，显影液气质）', body: '思源宋体 / Noto Serif SC' },
    mood: ['冥想', '潮湿', '宿命感', '缓慢'],
    forbidden: [
      '禁止干燥洁净的表面（万物必须潮湿或半腐）',
      '禁止饱和彩色闯入褐绿色域',
      '禁止阳光直射与硬影',
      '禁止快节奏视觉事件——每帧都该像一次呼吸那么长',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '雕刻时光派：linear 与 power1.inOut 的极长镜头，运动慢到像水面涨落',
      entranceStyle: '模糊聚焦（ent-blur-focus)自雾中缓慢显形，空镜长凝视先于主体',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）+ 间（trn-ma-beat）留白呼吸拍',
      notes: '长镜头美学：单镜时长拉满，运动极缓；水面反光挂 amb-float-drift 微漂；雾层 cho-parallax-layers 慢速视差；禁一切快切与弹性',
    },
    mediumClaim: 'cinematic still, vintage Soviet-era film stock with gate weave',
    texture: {
      heroTexture: '潮湿、生苔、剥落的表面——泥炭、锈迹、湿墙皮',
      secondary: ['常驻漂雾', '水面与湿地微反光'],
      grainLevel: 3,
      grainPromptWord: 'heavy vintage film grain, gate weave',
      edgeQuality: '长焦压缩的沉思式构图，景深中等，轮廓被雾与湿气软化',
      agingLevel: 'decayed（万物半腐，时间生锈）',
    },
    lighting: {
      model: '阴天漫射光，无直射太阳；雾是常驻的柔光箱（soft overcast diffusion, fog-filtered ambience）',
      shadow: '亮部发灰暗部发绿，像显影液里泡过的记忆',
      gradeName: 'sepia-zone',
    },
    eraArtifacts: ['苏联 Svema 胶片粗粝颗粒', '片门微晃（gate weave）', '显影液泡过般的偏色'],
    promptKit: {
      styleSuffix:
        'cinematic still, Tarkovsky Stalker atmosphere, sepia-toned decaying landscape, wet mossy textures and dripping water, drifting fog over abandoned ruins, muted palette of peat brown #33302A, faded sepia #8A6F4D, wet moss #5C6250, fog gray #9AA08D and pale bone sky #C9C4B4, soft overcast light with no direct sun, long-lens contemplative framing, everything damp and overgrown, heavy vintage film grain and gate weave, slow metaphysical melancholy, poetic stillness',
      negativePrompt:
        'no bright saturated colors, no sunny cheerful daylight, no clean modern surfaces, no fast action pose, no neon, no sharp digital clarity, no cartoon stylization, no urban glamour, no dramatic hard shadows, no text, no watermark',
      paletteLine:
        'Palette: peat brown #33302A, faded sepia #8A6F4D, wet moss #5C6250, fog gray-green #9AA08D, pale bone sky #C9C4B4, rust brown #7E5A3C',
      bannedWords: ['saturated', 'sunny', 'clean modern', 'neon', 'sharp digital', 'action'],
    },
    rendering: {
      cssVars: {
        '--bg': '#33302A',
        '--primary': '#C9C4B4',
        '--secondary': '#5C6250',
        '--accent': '#8A6F4D',
        '--accent-2': '#7E5A3C',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '冥想而潮湿，像时间在废墟里生了锈的一次漫长呼吸',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'slow metaphysical melancholy, poetic stillness, contemplative long-lens gaze',
    },
    temperature: {
      axis: 'mixed',
      register: 'damp-sepia-neutral',
      kelvinHint: 'overcast diffuse, developer-bath tint',
      promptWords: 'peat brown and wet moss near-monochrome soaked in fog gray',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'wet mossy decay',
      imperfection: 'heavy vintage grain, gate weave, peeling damp surfaces',
      promptWords: 'wet mossy textures, peeling walls, heavy vintage film grain with gate weave',
    },
    referenceAnchors: [
      { term: 'vintage Soviet-era film stock', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: 'Svema 胶片锚自带粗粝颗粒与显影液偏色，干净数字质感需求与本风格冲突' },
      { term: 'Tarkovsky Stalker zone atmosphere', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '塔可夫斯基（已故）锚会拖入水洼、废墟、漂雾与长凝视空镜母题，非废墟题材需声明场景' },
    ],
    lightingScript: {
      keySource: 'overcast sky through permanent fog',
      direction: 'diffuse omnidirectional',
      quality: 'soft',
      fillAndShadow: 'no direct sun ever, highlights graying and shadows greening like developer bath',
      rim: 'none',
      atmosphere: 'drifting fog and damp air, always',
      contrastRatio: 'low 2:1 tonal breathing',
      promptLine: 'soft overcast diffusion, fog-filtered ambience, no direct sun',
    },
    feelLexicon: [
      { feel: '时间生锈', channel: 'surface', promptPhrase: 'everything damp, overgrown and half-decayed, rust and moss reclaiming objects', avoidWords: ['clean modern surfaces'] },
      { feel: '窄域冥想', channel: 'color', promptPhrase: 'sepia-and-moss near-monochrome with saturation cut below thirty percent', avoidWords: ['saturated colors', 'neon'] },
      { feel: '空镜凝视', channel: 'composition', promptPhrase: 'long-lens contemplative framing lingering on empty landscape', avoidWords: ['fast action pose'] },
    ],
    negativeDiscipline: [
      { avoid: 'dry clean surfaces', insteadSay: 'wet, mossy, peeling textures on everything', severity: 'hard' },
      { avoid: 'saturated color intrusions', insteadSay: 'muted sepia-moss family locked under thirty percent saturation', severity: 'hard' },
      { avoid: 'direct sunlight and hard shadows', insteadSay: 'overcast fog-diffused light with soft tonal shifts', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：褐绿窄色域、万物潮湿半腐、常驻漂雾、阴天漫射无直射、粗粝颗粒与片门微晃。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the sepia zone dampness and fog, change only the ruin。',
    design: `# DESIGN：塔可夫斯基潜行带（cn-tarkovsky-zone）v1.0

## 一、风格宣言

- 第一眼感觉：一片被世界遗忘的废墟，水滴声比说话声更响，时间在这里生了锈。
- 来源考证：安德烈·塔可夫斯基《潜行者》（1979，摄影 Alexander Knyazhinsky）的「区」：棕褐单色与阴郁彩色区分两个世界；《镜子》《乡愁》延续的雨滴、苔藓、废墟与长镜头——电影史公认的「雕刻时光」诗学。
- 一句话 DNA：褐绿窄色域里的潮湿废墟，长镜头把时间雕成实体。
- 温度与性格：中性偏冷｜冥想、潮湿、宿命感。
- 适用：时间与熵、核禁区生态、记忆哲学；不适用：明快高效的信息图解。

## 二、复刻钥匙

1. 褐绿窄色域＋饱和度砍到 30% 以下——近乎单色的显影液世界。
2. 水、雾、苔藓、剥落墙皮四件套，万物潮湿或半腐。
3. 阴天漫射光与粗颗粒片门晃动，每帧像一次呼吸那么长。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #33302A | peat brown | 泥炭褐暗底 |
| 主色 | #C9C4B4 | pale bone sky | 骨白天空与亮部 |
| 次色 | #5C6250 | wet moss | 湿苔绿中间调 |
| 强调一 | #8A6F4D | faded sepia | 褪色棕褐 |
| 强调二 | #7E5A3C | rust brown | 锈褐 |
| 辅助色 | #9AA08D | fog gray | 雾灰绿过渡 |

- 规律：雾灰绿 #9AA08D 作过渡；整屏褐-绿窄色域近乎单色；饱和度 ≤30%；亮部发灰暗部发绿。

## 四、光线模型

- 模型：阴天漫射光，无直射太阳；水面与湿地微弱反光；雾是常驻柔光箱。
- 英文描述词：soft overcast diffusion, no direct sun, fog-filtered ambience, damp reflections。
- 调色名：sepia-zone。

## 五、质感与年代伪影

- 胶片颗粒 3 档（heavy vintage film grain）——苏联 Svema 胶片的粗粝。
- 伪影：片门微晃（gate weave）、显影液泡过般的偏色。
- 一切表面潮湿、生苔、剥落；做旧等级：万物半腐。

## 六、画幅与构图律

- 画幅：1.37:1 学院画幅气质（或 1.66:1）。
- 铁律：稳定水平线全景；人物背影小而居中或偏置；水体（水洼、河、雨）几乎必须入画；空镜长凝视。
- 长焦压缩的沉思式构图；自然形态压倒几何——蔓草、水面、剥落墙皮。

## 七、图形与材质语言

- 形状基元：有机蔓延的自然形——苔斑、水痕、锈迹。
- 材质隐喻：水=时间、苔=遗忘、锈=熵。

## 八、媒介宣称

- mediumClaim：cinematic still, vintage Soviet-era film stock with gate weave。
- 表面处理：湿润、粗粝、半腐。

## 九、字体图文

- 标题：思源宋体（旧书页衬线）；正文：思源宋体。
- 图内文字政策：图像生成默认 no text；渲染层字幕如旧书排印，小而安静。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Tarkovsky Stalker atmosphere, sepia-toned decaying landscape, wet mossy textures and dripping water, drifting fog over abandoned ruins, muted palette of peat brown #33302A, faded sepia #8A6F4D, wet moss #5C6250, fog gray #9AA08D and pale bone sky #C9C4B4, soft overcast light with no direct sun, long-lens contemplative framing, everything damp and overgrown, heavy vintage film grain and gate weave, slow metaphysical melancholy, poetic stillness"
- 负面短语："no bright saturated colors, no sunny cheerful daylight, no clean modern surfaces, no fast action pose, no neon, no sharp digital clarity, no cartoon stylization, no urban glamour, no dramatic hard shadows, no text, no watermark"
- 色板行："Palette: peat brown #33302A, faded sepia #8A6F4D, wet moss #5C6250, fog gray-green #9AA08D, pale bone sky #C9C4B4, rust brown #7E5A3C"
- 冲突禁词：saturated / sunny / clean modern / neon / sharp digital / action。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：雕刻时光派——linear 与 power1.inOut 的极长镜头，运动慢到像水面涨落。
- 运镜纪律：长镜头美学，单镜时长拉满；空镜长凝视先于主体。
- 入场：ent-blur-focus 自雾中缓慢显形；转场：trn-defocus-dissolve 失焦叠化、trn-ma-beat 留白呼吸拍。
- 水面反光挂 amb-float-drift 微漂；雾层 cho-parallax-layers 慢速视差。
- 禁忌：快切、弹性、齐动、任何高能视觉事件。

## 十二、禁止项与验收清单

- 禁止干燥洁净表面；禁止饱和彩色；禁止阳光直射硬影；禁止快节奏事件。
- [ ] 1. 色域收敛于褐绿家族，饱和度 ≤30%。
- [ ] 2. 至少两样潮湿证据（水体/苔藓/湿墙/漂雾）。
- [ ] 3. 无直射阳光，光比平缓。
- [ ] 4. 颗粒明显，帧缘有片门微晃感。
- [ ] 5. 构图沉静，水平线稳定。
`,
    builtIn: true,
  },
  {
    id: 'cn-teal-orange',
    name: '蓝橙大片调色',
    nameEn: 'Teal & Orange Blockbuster',
    category: '摄影流派',
    description:
      '预告片式的高能瞬间——人是暖的，世界是冷的，主角从背景里跳出来。琥珀肤色撞青色阴影的互补轴，强逆光金边轮廓与变形宽银幕椭圆焦外。冷暖对撞、商业而戏剧化。',
    suitableFor: '能源与动力、军事科技、灾难机制、竞技体育科学、高能物理',
    palette: {
      bg: '#0E3A42',
      primary: '#F2B263',
      secondary: '#1B5E6B',
      accent: ['#E8853D', '#7FB6BD'],
    },
    fonts: { display: '思源黑体 Heavy（预告片式重磅大字）', body: '思源黑体 / MiSans' },
    mood: ['高能', '商业', '戏剧化', '对抗'],
    forbidden: [
      '禁止橙青之外的第三色相成规模出现',
      '禁止平光大白天（必须有光比与轮廓光）',
      '禁止低对比灰雾调',
      '禁止主体与背景色温一致（分离是本风格的存在理由）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '预告片卡点派：power4.out 爆发落位 + 速度坡道，快慢对比拉满',
      entranceStyle: '冲击帧（ent-impact-frame）高能亮相 + 涂抹入场（ent-smear-in）动势拖尾',
      transitionStyle: '闪白切（trn-flash-cut)卡点爆闪 + 速度坡道（trn-speed-ramp）慢动作-加速呼吸',
      notes: '黄金时刻+爆点时刻的预告片节奏：cam-crash-zoom 急推、emp-hit-stop 顿帧蓄力；烟尘火星粒子层常驻制造空气厚度；每个爆点后留半拍慢动作',
    },
    mediumClaim: 'cinematic still, anamorphic widescreen with teal and orange digital intermediate grade',
    texture: {
      heroTexture: '高光泽商业质感——汗水、金属反光、烟尘粒子层',
      secondary: ['变形宽银幕椭圆焦外光斑', '横向蓝色拉丝眩光'],
      grainLevel: 1,
      grainPromptWord: 'fine cinematic grain, glossy commercial polish',
      edgeQuality: '浅景深主体锐利、背景奶油化',
      agingLevel: 'none（永远是首映日的新）',
    },
    lighting: {
      model: '强逆光轮廓光勾出主体金边，暖主光冷补光（hot amber key, cool teal fill, strong backlit rim separation）',
      shadow: '阴影与天空环境锁青，黑位深',
      gradeName: 'teal-orange-di',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, modern blockbuster teal and orange color grade, complementary split between warm amber skin tones and cool cyan shadows, palette of deep teal #0E3A42, petrol #1B5E6B, amber highlight #F2B263, tangerine skin glow #E8853D and charcoal #1C2326, anamorphic lens with oval bokeh and subtle horizontal flare, backlit rim light separating hero from background, high dynamic contrast, glossy commercial polish, fine cinematic grain, epic trailer energy',
      negativePrompt:
        'no pastel palette, no flat even lighting, no green or purple cast, no low contrast haze, no vintage sepia, no documentary rawness, no cartoon outline, no desaturated grays, no clinical white background, no text, no watermark',
      paletteLine:
        'Palette: deep teal #0E3A42, petrol #1B5E6B, pale cyan mist #7FB6BD, tangerine skin #E8853D, amber highlight #F2B263, charcoal #1C2326',
      bannedWords: ['pastel', 'flat lighting', 'sepia', 'desaturated', 'low contrast', 'documentary'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0E3A42',
        '--primary': '#F2B263',
        '--secondary': '#1B5E6B',
        '--accent': '#E8853D',
        '--accent-2': '#7FB6BD',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '高能而商业，像人是暖的世界是冷的一帧预告片爆点',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'epic trailer energy, high dynamic contrast, hero separation from background',
    },
    temperature: {
      axis: 'mixed',
      register: 'clash-warm-vs-cool',
      kelvinHint: '3200K key against 10000K teal fill',
      promptWords: 'amber skin warmth locked against cyan shadow world',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'sweat-sheen and polished metal',
      imperfection: 'fine cinematic grain only, everything premiere-day new',
      promptWords: 'glossy commercial polish, sweat and metal reflections, fine cinematic grain',
    },
    referenceAnchors: [
      { term: 'teal and orange digital intermediate grade', type: 'process', strength: 'primary', legality: 'safe', contentLeak: 'DI 调色锚会把一切肤色推暖、阴影推青，需要自然色还原的镜头与本风格冲突' },
      { term: 'anamorphic widescreen blockbuster lens', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '变形镜头锚会自动加椭圆焦外与横向蓝拉丝眩光' },
    ],
    lightingScript: {
      keySource: 'hot amber key plus strong backlight',
      direction: 'key from front-side, rim from behind',
      quality: 'hard',
      fillAndShadow: 'cool teal fill, deep blacks locked cyan',
      rim: 'golden edge light separating hero from cold background',
      atmosphere: 'smoke, dust and spark particles for air thickness',
      contrastRatio: 'high 8:1 trailer punch',
      promptLine: 'hot amber key, cool teal fill, strong backlit rim separation',
    },
    feelLexicon: [
      { feel: '主角跳出', channel: 'combo', promptPhrase: 'backlit rim light popping the warm hero off the cool world', avoidWords: ['flat even lighting'] },
      { feel: '互补对撞', channel: 'color', promptPhrase: 'complementary split of tangerine skin against petrol shadows', avoidWords: ['green cast', 'purple cast', 'pastel'] },
      { feel: '首映级抛光', channel: 'surface', promptPhrase: 'glossy high-budget finish with oval anamorphic bokeh', avoidWords: ['documentary rawness', 'vintage sepia'] },
    ],
    negativeDiscipline: [
      { avoid: 'a third hue family at scale', insteadSay: 'strict two-axis palette of amber and teal only', severity: 'hard' },
      { avoid: 'flat midday lighting', insteadSay: 'high-ratio key with golden rim separation', severity: 'hard' },
      { avoid: 'subject matching background temperature', insteadSay: 'warm subject deliberately split from cool environment', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：橙青双轴无第三色、强逆光金边、青锁阴影、光泽商业质感、椭圆焦外。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the teal-orange split and rim separation, change only the action beat。',
    design: `# DESIGN：蓝橙大片调色（cn-teal-orange）v1.0

## 一、风格宣言

- 第一眼感觉：预告片式的高能瞬间——人是暖的，世界是冷的，主角从背景里跳出来。
- 来源考证：2000 年代数字中间片（DI）普及后好莱坞商业片的默认调色策略：把肤色推向琥珀橙、阴影与环境推向青色，利用互补色最大化主体分离；《变形金刚》系列与《疯狂的麦克斯：狂暴之路》（2015）是两种极端的教科书。
- 一句话 DNA：肤色锁琥珀、阴影锁青的互补轴，主体永远被逆光金边从世界里剪出来。
- 温度与性格：冷暖对撞｜高能、商业、戏剧化。
- 适用：能源动力、灾难机制、竞技体育、高能物理；不适用：安静诗意与档案纪实。

## 二、复刻钥匙

1. 肤色锁琥珀、阴影锁青的互补轴——两轴之外的色相被吸干。
2. 强逆光金边轮廓（rim light），主体从背景里跳出来。
3. 变形宽银幕椭圆焦外与横向蓝色拉丝眩光。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0E3A42 | deep teal | 深青影环境 |
| 主色 | #F2B263 | amber highlight | 琥珀高光与主字 |
| 次色 | #1B5E6B | petrol | 石油青中间调 |
| 强调一 | #E8853D | tangerine skin | 橘琥珀肤色/火光 |
| 强调二 | #7FB6BD | pale cyan mist | 浅青雾 |
| 辅助色 | #1C2326 | charcoal | 炭黑收黑位 |

- 规律：炭黑 #1C2326 收黑位；肤色与火光锁橙、阴影与天空锁青；对比度高、黑位深。

## 四、光线模型

- 模型：强逆光轮廓光勾出主体金边，暖主光冷补光。
- 英文描述词：hot amber key, cool teal fill, strong backlit rim separation, horizontal anamorphic flare。
- 调色名：teal-orange-di。

## 五、质感与年代伪影

- 胶片颗粒 1 档（fine cinematic grain）；表面高光泽——汗水与金属反光。
- 烟尘/火星粒子层制造空气厚度；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：2.39:1 变形宽银幕。
- 铁律：主体 1/3 处或中心低角度仰拍英雄轮廓；背景大纵深；椭圆焦外光斑。
- 黄金时刻+爆点时刻的预告片节奏；横向水平线蓝色拉丝眩光点缀。

## 七、图形与材质语言

- 形状基元：英雄剪影、爆炸弧线、烟尘粒子。
- 材质隐喻：汗水与金属高光=能量、青色雾=世界的冷漠。

## 八、媒介宣称

- mediumClaim：cinematic still, anamorphic widescreen with teal and orange digital intermediate grade。
- 表面处理：glossy 商业级抛光。

## 九、字体图文

- 标题：思源黑体 Heavy 重磅大字（预告片卡点字）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层大字可配金属渐变与青色底。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, modern blockbuster teal and orange color grade, complementary split between warm amber skin tones and cool cyan shadows, palette of deep teal #0E3A42, petrol #1B5E6B, amber highlight #F2B263, tangerine skin glow #E8853D and charcoal #1C2326, anamorphic lens with oval bokeh and subtle horizontal flare, backlit rim light separating hero from background, high dynamic contrast, glossy commercial polish, fine cinematic grain, epic trailer energy"
- 负面短语："no pastel palette, no flat even lighting, no green or purple cast, no low contrast haze, no vintage sepia, no documentary rawness, no cartoon outline, no desaturated grays, no clinical white background, no text, no watermark"
- 色板行："Palette: deep teal #0E3A42, petrol #1B5E6B, pale cyan mist #7FB6BD, tangerine skin #E8853D, amber highlight #F2B263, charcoal #1C2326"
- 冲突禁词：pastel / flat lighting / sepia / desaturated / low contrast / documentary。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：预告片卡点派——power4.out 爆发落位＋速度坡道，快慢对比拉满。
- 运镜纪律：cam-crash-zoom 急推爆点、emp-hit-stop 顿帧蓄力；每个爆点后留半拍慢动作。
- 入场：ent-impact-frame 高能亮相、ent-smear-in 动势拖尾；转场：trn-flash-cut 卡点爆闪、trn-speed-ramp 慢动作-加速呼吸。
- 烟尘火星粒子层常驻（amb-float-drift 加速版）。
- 禁忌：匀速漂移、低对比过渡、无光比平光段落。

## 十二、禁止项与验收清单

- 禁止第三色相成规模；禁止平光大白天；禁止低对比灰雾；禁止主体与背景同色温。
- [ ] 1. 吸管抽查：肤色/火光落橙轴，阴影/环境落青轴。
- [ ] 2. 主体有逆光金边轮廓。
- [ ] 3. 焦外光斑呈椭圆（变形镜头证据）。
- [ ] 4. 对比度高、黑位深，无灰雾。
- [ ] 5. 眯眼测试：主体从背景中一眼跳出。
`,
    builtIn: true,
  },
  {
    id: 'cn-bleach-bypass',
    name: '漂白旁路银残',
    nameEn: 'Bleach Bypass Silver',
    category: '摄影流派',
    description:
      '褪成灰烬的世界，光硬得硌人——像一张被雨水泡过又晒干的旧战地照片。银盐残留给彩色蒙上银灰，饱和砍半、反差拉满，高光粉笔化炸白。冷、严酷、粗粝而庄重。',
    suitableFor: '战争史、灾难与生存、工业革命代价、极端环境科学、医学史黑暗篇章',
    palette: {
      bg: '#4C5257',
      primary: '#D8D6CE',
      secondary: '#9DA1A0',
      accent: ['#6E3B33', '#5A5C48'],
    },
    fonts: { display: '思源黑体 Bold（钢印铭牌式硬朗无衬线）', body: '思源黑体' },
    mood: ['严酷', '粗粝', '庄重', '银灰'],
    forbidden: [
      '禁止任何高饱和色块（饱和度上限约 50%）',
      '禁止柔美光效与暖金滤镜',
      '禁止细腻干净的数字质感（颗粒是本工艺的骨血）',
      '禁止轻松愉快的情绪表达',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '战地手持派：45° 快门式生硬定格，power3.out 急停，晃动即真实',
      entranceStyle: '冲击帧（ent-impact-frame）生硬闯入 + 方向滑入（ent-slide-fade）急促带晃',
      transitionStyle: '硬切（trn-hard-cut）纪实换镜 + 甩镜（trn-whip-pan）战场扫视',
      notes: '手持晃动常驻（amb-breathing 幅度加大、频率提高）；强调用 emp-shake 冲击震动；节奏急促但每镜信息完整；禁一切优雅缓动',
    },
    mediumClaim: 'cinematic still, bleach bypass silver-retention film process',
    texture: {
      heroTexture: '泥土、帆布、钢铁的粗糙表面，银灰蒙罩',
      secondary: ['粉笔化炸白高光', '金属光泽蒙层'],
      grainLevel: 3,
      grainPromptWord: 'dense gritty silver-retention grain',
      edgeQuality: '轮廓边缘因高反差而发脆，景深中等偏深',
      agingLevel: 'war-worn（雨水泡过又晒干的旧照片）',
    },
    lighting: {
      model: '阴天硬光或惨白天光，无美化补光，光比大过渡硬（harsh overcast war-documentary light）',
      shadow: '暗部厚重，高光粉笔化炸白，天空常过曝成白',
      gradeName: 'silver-retention',
    },
    eraArtifacts: ['银盐残留的致密粗颗粒', '粉笔化炸白高光', '全画面银灰蒙罩'],
    promptKit: {
      styleSuffix:
        'cinematic still, bleach bypass film process look like Saving Private Ryan, silver retention with slashed saturation and brutal contrast, ashen palette of gunmetal #4C5257, ash gray #9DA1A0, bone #D8D6CE, olive drab #5A5C48 and dried-blood rust #6E3B33, blown-out chalky highlights, dense gritty grain, harsh overcast war-documentary light, desaturated skin nearly monochrome, handheld urgency, 45-degree shutter harshness, grim heroic austerity, metallic silver sheen over every surface',
      negativePrompt:
        'no vibrant saturation, no warm golden glow, no soft beauty lighting, no pastel colors, no clean digital smoothness, no romantic haze, no neon, no cheerful mood, no shallow dreamy bokeh, no text, no watermark',
      paletteLine:
        'Palette: gunmetal #4C5257, ash gray #9DA1A0, bone white #D8D6CE, olive drab #5A5C48, dried-blood rust #6E3B33, black #1A1C1D',
      bannedWords: ['vibrant', 'golden glow', 'beauty lighting', 'pastel', 'romantic', 'cheerful'],
    },
    rendering: {
      cssVars: {
        '--bg': '#4C5257',
        '--primary': '#D8D6CE',
        '--secondary': '#9DA1A0',
        '--accent': '#6E3B33',
        '--accent-2': '#5A5C48',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '严酷而庄重，像被雨泡过又晒干的一张银灰战地照片',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'grim monumental austerity, ash-toned harshness, documentary gravity',
    },
    temperature: {
      axis: 'cool',
      register: 'ashen-cool',
      kelvinHint: 'cold gray daylight',
      promptWords: 'silver-gray veil over all color, cold ash-and-steel tonality',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'gritty silver-caked print',
      imperfection: 'coarse grain, chalky blown highlights, crushed shadow detail',
      promptWords: 'retained-silver grit, coarse film grain, chalky highlights',
    },
    referenceAnchors: [
      { term: 'bleach bypass film process', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '漂白旁路工艺锚会把饱和砍半、反差拉满并粉笔化高光，鲜艳温暖诉求与本工艺互斥' },
      { term: 'war-film desaturated combat photography', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会拖入战地纪实的烟尘、废墟与队列母题，和平题材需声明场景' },
    ],
    lightingScript: {
      keySource: 'harsh overcast sky or bare industrial fixtures',
      direction: 'top-hard, unflattering',
      quality: 'hard',
      fillAndShadow: 'minimal fill, shadows crushed toward ink with silver residue',
      rim: 'none, separation by tonal steps',
      atmosphere: 'dust, smoke and damp ash air',
      contrastRatio: 'very high 10:1, chalk whites against crushed blacks',
      promptLine: 'harsh unflattering light, crushed blacks and chalky blown whites, silver-gray cast over color',
    },
    feelLexicon: [
      { feel: '银灰蒙罩', channel: 'color', promptPhrase: 'residual silver desaturating every hue to half strength', avoidWords: ['saturated', 'warm golden filter'] },
      { feel: '硌人的光', channel: 'light', promptPhrase: 'hard merciless light that flatters nothing', avoidWords: ['soft beauty light'] },
      { feel: '颗粒骨血', channel: 'surface', promptPhrase: 'coarse grain as the structural texture of the image', avoidWords: ['clean digital smoothness'] },
    ],
    negativeDiscipline: [
      { avoid: 'saturated color blocks', insteadSay: 'saturation capped near fifty percent under a silver veil', severity: 'hard' },
      { avoid: 'soft flattering glow', insteadSay: 'harsh contrast with chalky highlights and crushed shadows', severity: 'hard' },
      { avoid: 'clean digital finish', insteadSay: 'coarse grain and silver grit as the medium itself', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：银灰蒙罩、饱和 ≤50%、高反差粉笔高光、粗颗粒常驻、暗红做唯一血色残响。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the bleach-bypass silver veil and harsh ratio, change only the scene。',
    design: `# DESIGN：漂白旁路银残（cn-bleach-bypass）v1.0

## 一、风格宣言

- 第一眼感觉：褪成灰烬的世界，光硬得硌人——像一张被雨水泡过又晒干的旧战地照片。
- 来源考证：冲洗时跳过漂白工序、让银盐残留在彩色片上的化学工艺（Technicolor ENR、Deluxe CCE 等变体）：等于在彩色影像上叠一层黑白负片。《七宗罪》（1995）用于印片、《拯救大兵瑞恩》（1998，Janusz Kamiński 获奥斯卡最佳摄影）使之成为战争片视觉代名词。
- 一句话 DNA：银盐残留的灰烬蒙罩——饱和砍半、反差拉满、高光炸成粉笔白。
- 温度与性格：冷｜严酷、粗粝、庄重。
- 适用：战争史、灾难生存、极端环境；不适用：轻松愉快、糖果色的题材。

## 二、复刻钥匙

1. 饱和减半＋对比拉满的银灰蒙罩（饱和度上限约 50%）。
2. 粉笔化炸白高光，天空常过曝成白。
3. 致密粗颗粒与硬质天光，手持晃动的纪实框架感。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #4C5257 | gunmetal | 枪灰底 |
| 主色 | #D8D6CE | bone white | 骨白亮部 |
| 次色 | #9DA1A0 | ash gray | 灰烬中间调 |
| 强调一 | #6E3B33 | dried-blood rust | 干涸血锈 |
| 强调二 | #5A5C48 | olive drab | 军橄榄 |

- 规律：黑 #1A1C1D 收暗部；所有颜色像蒙了一层银灰；高光粉笔化、暗部厚重。

## 四、光线模型

- 模型：阴天硬光或惨白天光，无美化补光；光比大、过渡硬。
- 英文描述词：harsh overcast war-documentary light, hard undiffused key, brutal contrast。
- 调色名：silver-retention。

## 五、质感与年代伪影

- 胶片颗粒 3 档（dense gritty silver-retention grain）——银残留的致密粗颗粒。
- 伪影：粉笔化炸白高光、全画面银灰金属蒙层。
- 表面：泥土、帆布、钢铁的粗糙质感；做旧等级：雨水泡过又晒干。

## 六、画幅与构图律

- 画幅：1.85:1 或 2.39:1，手持框架。
- 铁律：纪实抓拍式的不完美构图；人物贴近镜头的压迫感；群像散布的战场纵深。
- 地平线可倾斜；45° 快门的生硬定格作运动参考；天空常过曝成白。

## 七、图形与材质语言

- 形状基元：破碎轮廓、散布群像、粗糙块面。
- 材质隐喻：钢铁=代价、泥土=真实、银灰蒙罩=记忆的褪色。

## 八、媒介宣称

- mediumClaim：cinematic still, bleach bypass silver-retention film process。
- 表面处理：金属银光泽蒙于一切表面。

## 九、字体图文

- 标题：思源黑体 Bold（钢印铭牌式）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层字幕用骨白硬朗小字。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, bleach bypass film process look like Saving Private Ryan, silver retention with slashed saturation and brutal contrast, ashen palette of gunmetal #4C5257, ash gray #9DA1A0, bone #D8D6CE, olive drab #5A5C48 and dried-blood rust #6E3B33, blown-out chalky highlights, dense gritty grain, harsh overcast war-documentary light, desaturated skin nearly monochrome, handheld urgency, 45-degree shutter harshness, grim heroic austerity, metallic silver sheen over every surface"
- 负面短语："no vibrant saturation, no warm golden glow, no soft beauty lighting, no pastel colors, no clean digital smoothness, no romantic haze, no neon, no cheerful mood, no shallow dreamy bokeh, no text, no watermark"
- 色板行："Palette: gunmetal #4C5257, ash gray #9DA1A0, bone white #D8D6CE, olive drab #5A5C48, dried-blood rust #6E3B33, black #1A1C1D"
- 冲突禁词：vibrant / golden glow / beauty lighting / pastel / romantic / cheerful。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：战地手持派——45° 快门式生硬定格，power3.out 急停。
- 运镜纪律：手持晃动常驻（amb-breathing 幅度加大）；晃动即真实，禁优雅缓动。
- 入场：ent-impact-frame 生硬闯入、ent-slide-fade 急促带晃；强调：emp-shake 冲击震动；转场：trn-hard-cut、trn-whip-pan 战场扫视。
- 节奏急促但每镜信息完整。
- 禁忌：柔美叠化、弹性过冲、暖金光效、平滑稳定运镜。

## 十二、禁止项与验收清单

- 禁止高饱和色块；禁止柔美光效与暖金滤镜；禁止细腻干净数字质感；禁止轻松情绪。
- [ ] 1. 全画面饱和度 ≤50%，银灰蒙罩明显。
- [ ] 2. 高光粉笔化炸白（天空/亮面细节被吃掉）。
- [ ] 3. 颗粒致密粗糙、肉眼可见。
- [ ] 4. 光硬、过渡硬、无美化补光。
- [ ] 5. 构图带纪实的不完美与压迫感。
`,
    builtIn: true,
  },
  {
    id: 'cn-technicolor',
    name: '特艺极彩三色',
    nameEn: 'Three-Strip Technicolor',
    category: '摄影流派',
    description:
      '比现实艳三分的造梦世界——红宝石鞋红得发烫，一切像刚上完漆。染料转印的三原色大块并置，影棚糖霜布光处处明亮，暗部是天鹅绒质地的暖黑。暖、华丽、乐观的舞台感。',
    suitableFor: '电影技术史、色彩科学、黄金时代文化史、化学染料工业、梦境与认知',
    palette: {
      bg: '#221A16',
      primary: '#E8B49A',
      secondary: '#1F7A4D',
      accent: ['#C0182B', '#E8B33A'],
    },
    fonts: { display: '思源宋体 Heavy（好莱坞黄金时代片头衬线）', body: '思源宋体 / Noto Serif SC' },
    mood: ['华丽', '乐观', '舞台感', '极彩'],
    forbidden: [
      '禁止低饱和与「高级灰」（本风格的高级就是艳）',
      '禁止大面积阴影与阴郁气氛',
      '禁止自然主义打光（必须是影棚糖霜光）',
      '禁止做旧褪色处理——Technicolor 从不褪色',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '歌舞片调度派：power2.inOut 圆滑弧线运动，如舞者走位般优雅铺满',
      entranceStyle: '弹性放大（ent-pop-scale）幕布拉开式亮相 + 庄重升起（ent-rise）',
      transitionStyle: '遮罩擦除（trn-wipe-mask）经典圆形收场 + 图形匹配（trn-graphic-match）色块接色块',
      notes: '运镜如歌舞片摇臂——大弧线缓移（cam-pan）铺满舞台；人物姿态定格如剧照（emp-tome-e 思想）；色块分区入场走 cho-stagger-list；禁阴郁慢节奏',
    },
    mediumClaim: 'cinematic still, three-strip Technicolor dye-transfer print',
    texture: {
      heroTexture: '绸缎、漆面、绒布的高级质感',
      secondary: ['边缘极细染料套印光晕', '绘制布景（painted backdrop）舞台纵深'],
      grainLevel: 1,
      grainPromptWord: 'gentle nitrate grain, dye-transfer saturation',
      edgeQuality: '摄影棚大景深，轮廓干净，边缘带极细色晕',
      agingLevel: 'none（Technicolor 从不褪色）',
    },
    lighting: {
      model: '影棚三点式布光+柔纱主光的糖霜光效，光比小处处明亮（glowing studio three-point lighting, high-key brilliance）',
      shadow: '暗部是天鹅绒质地的暖黑，无灰色过渡地带',
      gradeName: 'glorious-technicolor',
    },
    eraArtifacts: ['染料套印边缘光晕（registration halo）', '硝酸片基细颗粒', '绘景舞台纵深'],
    promptKit: {
      styleSuffix:
        'cinematic still, glorious three-strip Technicolor from the golden age of Hollywood, dye-transfer saturation beyond reality, palette of ruby red #C0182B, emerald green #1F7A4D, golden yellow #E8B33A, royal blue #2B4C9B and warm flesh pink #E8B49A, glowing studio three-point lighting with soft glamour key, painted-backdrop stage depth, velvety blacks, rich saturated costumes and sets, subtle registration halo on edges, gentle nitrate grain, 1939 musical fantasy opulence',
      negativePrompt:
        'no desaturated tones, no gritty realism, no handheld documentary look, no cold digital grading, no heavy shadows, no grunge texture, no neon cyberpunk, no washed-out pastel, no muddy browns, no text, no watermark',
      paletteLine:
        'Palette: ruby red #C0182B, emerald green #1F7A4D, golden yellow #E8B33A, royal blue #2B4C9B, flesh pink #E8B49A, velvet black #221A16',
      bannedWords: ['desaturated', 'gritty', 'handheld', 'cold grading', 'grunge', 'washed-out'],
    },
    rendering: {
      cssVars: {
        '--bg': '#221A16',
        '--primary': '#E8B49A',
        '--secondary': '#1F7A4D',
        '--accent': '#C0182B',
        '--accent-2': '#E8B33A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '华丽而乐观，像比现实艳三分、一切刚上完漆的造梦舞台',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: '1939 musical fantasy opulence, stage-lit brilliance, jewel-box saturation',
    },
    temperature: {
      axis: 'warm',
      register: 'glamour-warm',
      kelvinHint: '3200K tungsten studio glow',
      promptWords: 'golden studio warmth saturating ruby, emerald and royal blue',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'satin, lacquer and velvet',
      imperfection: 'subtle dye registration halo on edges, gentle nitrate grain',
      promptWords: 'dye-transfer saturation, satin and lacquer sheen, subtle registration halo',
    },
    referenceAnchors: [
      { term: 'three-strip Technicolor dye-transfer print', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '特艺工艺锚会把一切色彩推向染料级饱和并抬亮全场，阴郁低调诉求与本工艺互斥' },
      { term: 'golden-age Hollywood musical staging', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入绘景舞台纵深与剧照式人物姿态母题' },
    ],
    lightingScript: {
      keySource: 'studio three-point rig with diffused glamour key',
      direction: 'frontal key, high fill everywhere',
      quality: 'soft',
      fillAndShadow: 'small ratio, bright everywhere, blacks velvet-warm not gray',
      rim: 'gentle hair light for stage sparkle',
      atmosphere: 'clean bright stage air',
      contrastRatio: 'low 2:1 high-key brilliance',
      promptLine: 'glowing studio three-point lighting, high-key brilliance, velvety warm blacks',
    },
    feelLexicon: [
      { feel: '染料极彩', channel: 'color', promptPhrase: 'dye-level saturation with ruby red always the loudest note', avoidWords: ['desaturated', 'sophisticated gray'] },
      { feel: '糖霜布光', channel: 'light', promptPhrase: 'frosting-bright glamour light with no gloomy corners', avoidWords: ['heavy shadows', 'moody'] },
      { feel: '绘景舞台', channel: 'composition', promptPhrase: 'painted-backdrop stage depth like a musical set', avoidWords: ['documentary location realism'] },
    ],
    negativeDiscipline: [
      { avoid: 'desaturated sophisticated grays', insteadSay: 'dye-transfer saturation beyond reality as the luxury', severity: 'hard' },
      { avoid: 'large gloomy shadow areas', insteadSay: 'high-key stage brightness with velvet warm blacks only', severity: 'hard' },
      { avoid: 'aged faded film look', insteadSay: 'forever-fresh Technicolor that never fades', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：三原色大块并置、红色最响、影棚糖霜光、天鹅绒暖黑、永不做旧。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the glorious dye saturation and stage light, change only the number being staged。',
    design: `# DESIGN：特艺极彩三色（cn-technicolor）v1.0

## 一、风格宣言

- 第一眼感觉：比现实艳三分的造梦世界——红宝石鞋红得发烫，一切像刚上完漆。
- 来源考证：Technicolor Process 4（1932-1955）：棱镜分光同时曝光三条黑白底片，再以染料转印法（dye-transfer/imbibition）叠印成片；《绿野仙踪》（1939）《雨中曲》（1952）的「glorious Technicolor」，色彩总监 Natalie Kalmus 的调色纪律塑造了黄金时代好莱坞的样子。
- 一句话 DNA：三原色染料级饱和大色块并置，红色永远最响，一切明亮如舞台。
- 温度与性格：暖｜华丽、乐观、舞台感。
- 适用：电影技术史、色彩科学、黄金时代文化；不适用：粗粝纪实与暗黑悬疑。

## 二、复刻钥匙

1. 三原色染料级饱和大色块并置（一件红裙对一片绿野），红永远最响。
2. 影棚高调糖霜布光——光比小、处处明亮，暗部是天鹅绒暖黑。
3. 舞台式正面构图与绘景纵深，姿态定格如剧照。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #221A16 | velvet black | 天鹅绒暖黑 |
| 主色 | #E8B49A | flesh pink | 脂粉肤色 |
| 次色 | #1F7A4D | emerald green | 祖母绿大色块 |
| 强调一 | #C0182B | ruby red | 红宝石（永远最响） |
| 强调二 | #E8B33A | golden yellow | 鎏金黄 |
| 辅助色 | #2B4C9B | royal blue | 宝蓝第四主色 |

- 规律：宝蓝 #2B4C9B 作第四主色；饱和纯色大块并置；无灰色过渡地带。

## 四、光线模型

- 模型：影棚三点式布光＋柔纱主光的糖霜光效（Technicolor 需要大光量），光比小、处处明亮。
- 英文描述词：glowing studio three-point lighting, soft glamour key, high-key brilliance。
- 调色名：glorious-technicolor。

## 五、质感与年代伪影

- 胶片颗粒 1 档（gentle nitrate grain）；绸缎、漆面、绒布的高级质感。
- 伪影：服装道具边缘极细染料套印光晕（registration halo）、绘景舞台纵深。
- 做旧等级：无——Technicolor 从不褪色。

## 六、画幅与构图律

- 画幅：1.37:1 学院画幅（黄金时代制式）。
- 铁律：舞台正面性构图；色块分区（一件红裙对一片绿野）；人物妆造完整、姿态定格如剧照。
- 摄影棚大景深，布景绘制感的层叠舞台纵深；地平线干净；构图如歌舞片调度般铺满。

## 七、图形与材质语言

- 形状基元：大色块分区、舞台层片、聚光圆。
- 材质隐喻：绸缎=梦、漆面=崭新、绒布黑=幕后。

## 八、媒介宣称

- mediumClaim：cinematic still, three-strip Technicolor dye-transfer print。
- 表面处理：高级光泽但非塑料——染料的湿润艳。

## 九、字体图文

- 标题：思源宋体 Heavy（黄金时代片头衬线，可配描金）；正文：思源宋体。
- 图内文字政策：图像生成默认 no text；渲染层标题可做幕布式居中排印。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, glorious three-strip Technicolor from the golden age of Hollywood, dye-transfer saturation beyond reality, palette of ruby red #C0182B, emerald green #1F7A4D, golden yellow #E8B33A, royal blue #2B4C9B and warm flesh pink #E8B49A, glowing studio three-point lighting with soft glamour key, painted-backdrop stage depth, velvety blacks, rich saturated costumes and sets, subtle registration halo on edges, gentle nitrate grain, 1939 musical fantasy opulence"
- 负面短语："no desaturated tones, no gritty realism, no handheld documentary look, no cold digital grading, no heavy shadows, no grunge texture, no neon cyberpunk, no washed-out pastel, no muddy browns, no text, no watermark"
- 色板行："Palette: ruby red #C0182B, emerald green #1F7A4D, golden yellow #E8B33A, royal blue #2B4C9B, flesh pink #E8B49A, velvet black #221A16"
- 冲突禁词：desaturated / gritty / handheld / cold grading / grunge / washed-out。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：歌舞片调度派——power2.inOut 圆滑弧线运动，如舞者走位。
- 运镜纪律：大弧线摇臂缓移（cam-pan）铺满舞台；人物姿态定格如剧照。
- 入场：ent-pop-scale 幕布拉开式、ent-rise 庄重升起；转场：trn-wipe-mask 经典圆形收场、trn-graphic-match 色块接色块。
- 色块分区入场走 cho-stagger-list 错峰。
- 禁忌：阴郁慢节奏、手持晃动、灰调过渡。

## 十二、禁止项与验收清单

- 禁止低饱和高级灰；禁止大面积阴影；禁止自然主义打光；禁止做旧褪色。
- [ ] 1. 三原色大色块并置，红最响。
- [ ] 2. 高调明亮，暗部为暖黑天鹅绒。
- [ ] 3. 边缘可见极细套印色晕。
- [ ] 4. 布景带绘制感舞台纵深。
- [ ] 5. 无褪色、无灰雾、无阴郁。
`,
    builtIn: true,
  },
  {
    id: 'cn-film-noir',
    name: '黑色电影百叶光',
    nameEn: 'Film Noir Chiaroscuro',
    category: '摄影流派',
    description:
      '百叶窗把一个人切成明暗条纹，烟升起来，光里全是秘密。纯黑白灰阶、明暗比可达八比一，黑占画面六成以上，单一硬光切出条纹与剪影。冷峻悬疑，危险而优雅。',
    suitableFor: '犯罪与法医科学、博弈论、认知偏差与骗局、金融欺诈史、悬念式揭秘',
    palette: {
      bg: '#0D0D0F',
      primary: '#F1F0EA',
      secondary: '#6E7073',
      accent: ['#C7C9CB', '#3A3C40'],
    },
    fonts: { display: '思源宋体 Heavy（40 年代片头衬线大字）', body: '思源黑体 Light' },
    mood: ['悬疑', '宿命', '危险的优雅', '黑白'],
    forbidden: [
      '禁止任何彩色混入（纯黑白世界）',
      '禁止平光与高调照明',
      '禁止画面黑位低于 50%（黑暗是主角）',
      '禁止柔焦美颜——阴影必须锋利',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '影子先行派：power3.inOut 潜行推移，光影比人物先动，节奏张弛如审讯',
      entranceStyle: '遮罩揭示（ent-mask-reveal）自黑暗中亮出 + 影子先入画的错峰登场（cho-hero-first 倒置）',
      transitionStyle: '遮罩擦除（trn-wipe-mask）百叶窗式横切 + 硬切（trn-hard-cut）',
      notes: '运镜潜行——缓慢横移（cam-pan）与低位仰角推近（cam-push-in）；烟雾层 amb-float-drift 常驻；荷兰角可用于不安段落；光束成形依赖烟雾',
    },
    mediumClaim: 'cinematic still, black-and-white 35mm silver-gelatin film',
    texture: {
      heroTexture: '银盐颗粒致密的黑白影像面',
      secondary: ['烟雾中的可见光束', '雨夜湿路面镜面反射'],
      grainLevel: 2,
      grainPromptWord: 'dense silver-gelatin grain',
      edgeQuality: '深景深广角，阴影边缘锋利如刀切',
      agingLevel: 'classic print（经典银盐印相）',
    },
    lighting: {
      model: '单一硬质主光（低位或侧位），无补光；光即刀，切出条纹与剪影（hard single key light, low-key chiaroscuro）',
      shadow: '百叶窗条纹影是签名；明暗比可达 8:1；人物半张脸沉入黑暗',
      gradeName: 'noir-chiaroscuro',
    },
    eraArtifacts: ['银盐颗粒', '烟雾光束', '湿路面反光'],
    promptKit: {
      styleSuffix:
        'cinematic still, classic 1940s film noir in black and white, hard chiaroscuro low-key lighting, venetian blind shadow stripes raking across the scene, single harsh key light cutting through cigarette smoke, grayscale palette from ink black #0D0D0F through smoke gray #6E7073 to silver highlight #F1F0EA, deep expressionist diagonals and dutch angle, wet asphalt reflections, silhouetted figure in trench coat, dense silver-gelatin grain, paranoid urban mystery, dramatic 8:1 contrast ratio',
      negativePrompt:
        'no color, no soft even lighting, no cheerful daylight, no pastel tones, no flat frontal illumination, no low contrast haze, no modern digital cleanliness, no cartoon outline, no romantic warm glow, no text, no watermark',
      paletteLine:
        'Palette: ink black #0D0D0F, shadow gray #3A3C40, smoke gray #6E7073, silver gray #C7C9CB, silver-gelatin white #F1F0EA',
      bannedWords: ['color', 'soft lighting', 'cheerful', 'pastel', 'flat illumination', 'romantic glow'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0D0D0F',
        '--primary': '#F1F0EA',
        '--secondary': '#6E7073',
        '--accent': '#C7C9CB',
        '--accent-2': '#3A3C40',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.25,
    },
    firstImpression: {
      oneLiner: '悬疑而宿命，像百叶窗把人切成条纹、光里全是秘密',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'paranoid urban mystery, dangerous elegance, darkness as the protagonist',
    },
    temperature: {
      axis: 'cool',
      register: 'grayscale-cold',
      kelvinHint: 'colorless silver scale',
      promptWords: 'pure black-and-white tonality, ink black dominating silver highlights',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'dense silver-gelatin print',
      imperfection: 'dense grain, smoke-softened beams, wet reflections',
      promptWords: 'dense silver-gelatin grain, smoke-filled light beams, wet asphalt sheen',
    },
    referenceAnchors: [
      { term: 'black-and-white 35mm silver-gelatin film', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: '银盐黑白锚会剔除一切色彩信息，品牌色需求需交渲染层处理' },
      { term: '1940s film noir chiaroscuro lighting', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入风衣剪影、香烟烟雾与雨夜街角母题，非都市题材需声明场景' },
    ],
    lightingScript: {
      keySource: 'single harsh key, low or side position',
      direction: 'raking from one side, often through blinds',
      quality: 'hard',
      fillAndShadow: 'zero fill, half the face sinking into black, stripes as signature',
      rim: 'occasional backlit silhouette edge in smoke',
      atmosphere: 'cigarette smoke making beams visible',
      contrastRatio: 'dramatic 8:1, black over sixty percent of frame',
      promptLine: 'hard single key light, low-key chiaroscuro, venetian blind stripes, 8:1 ratio',
    },
    feelLexicon: [
      { feel: '刀切光', channel: 'light', promptPhrase: 'light like a blade cutting stripes and silhouettes out of darkness', avoidWords: ['soft even lighting'] },
      { feel: '黑暗主角', channel: 'composition', promptPhrase: 'ink black claiming most of the frame, subjects emerging partially', avoidWords: ['high-key brightness'] },
      { feel: '表现主义斜线', channel: 'composition', promptPhrase: 'deep expressionist diagonals and dutch angles of unease', avoidWords: ['calm frontal symmetry'] },
    ],
    negativeDiscipline: [
      { avoid: 'any color', insteadSay: 'pure grayscale from ink black to silver white', severity: 'hard' },
      { avoid: 'flat frontal illumination', insteadSay: 'single raking key sculpting hard shadow shapes', severity: 'hard' },
      { avoid: 'soft-focus glamour', insteadSay: 'razor-sharp shadow edges and deep focus', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：纯黑白、单一硬光、条纹影签名、黑位 ≥50%、烟雾光束。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the chiaroscuro blade light and blind stripes, change only the scene of the case。',
    design: `# DESIGN：黑色电影百叶光（cn-film-noir）v1.0

## 一、风格宣言

- 第一眼感觉：百叶窗把一个人切成明暗条纹，烟升起来，光里全是秘密。
- 来源考证：1941-1958 好莱坞黑色电影（《马耳他之鹰》到《历劫佳人》）的低调布光传统，源头是德国表现主义与流亡摄影师；John Alton《Painting with Light》（1949）将「用黑暗作画」写成法典：百叶窗切光、烟雾中的单一硬光、湿街反光。
- 一句话 DNA：单一硬光在黑暗里作画——条纹影、剪影与 8:1 明暗比。
- 温度与性格：冷｜悬疑、宿命、危险的优雅。
- 适用：犯罪法证、博弈骗局、悬念揭秘；不适用：明快治愈与彩色叙事。

## 二、复刻钥匙

1. 单一硬光＋8:1 明暗比——无补光，光即刀。
2. 百叶窗条纹影与烟雾光束（烟让光束成形）。
3. 荷兰角对角线与剪影前景，影子比人先入画。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0D0D0F | ink black | 墨黑（占画 ≥60%） |
| 主色 | #F1F0EA | silver-gelatin white | 银盐白高光 |
| 次色 | #6E7073 | smoke gray | 烟灰中间调 |
| 强调一 | #C7C9CB | silver gray | 银灰亮部过渡 |
| 强调二 | #3A3C40 | shadow gray | 阴影灰 |

- 规律：纯黑白灰阶；中间调被压缩，画面由「光条」与「黑块」构成；黑占画面 60% 以上。

## 四、光线模型

- 模型：单一硬质主光（低位或侧位），无补光；光即刀，切出条纹与剪影。
- 英文描述词：hard single key light, low-key chiaroscuro, venetian blind shadow stripes, rim-lit silhouette。
- 调色名：noir-chiaroscuro。

## 五、质感与年代伪影

- 胶片颗粒 2 档（dense silver-gelatin grain）；烟雾常驻让光束成形；湿面反光。
- 伪影：烟雾光束、雨夜街道镜面反射。
- 做旧等级：经典银盐印相。

## 六、画幅与构图律

- 画幅：1.37:1 学院画幅。
- 铁律：荷兰角与楼梯纵深；人物半张脸沉入黑暗；门缝/窗框的窥视构图；影子比人先入画。
- 百叶窗/楼梯栏杆投下条纹影是签名图形；深景深广角；前景剪影压边。

## 七、图形与材质语言

- 形状基元：光条与黑块、对角线、栏杆线阵。
- 材质隐喻：烟=秘密、湿路=镜像倍增、条纹影=牢笼。

## 八、媒介宣称

- mediumClaim：cinematic still, black-and-white 35mm silver-gelatin film。
- 表面处理：银盐质感，阴影锋利。

## 九、字体图文

- 标题：思源宋体 Heavy（40 年代片头大字）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层字幕可打光条式排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, classic 1940s film noir in black and white, hard chiaroscuro low-key lighting, venetian blind shadow stripes raking across the scene, single harsh key light cutting through cigarette smoke, grayscale palette from ink black #0D0D0F through smoke gray #6E7073 to silver highlight #F1F0EA, deep expressionist diagonals and dutch angle, wet asphalt reflections, silhouetted figure in trench coat, dense silver-gelatin grain, paranoid urban mystery, dramatic 8:1 contrast ratio"
- 负面短语："no color, no soft even lighting, no cheerful daylight, no pastel tones, no flat frontal illumination, no low contrast haze, no modern digital cleanliness, no cartoon outline, no romantic warm glow, no text, no watermark"
- 色板行："Palette: ink black #0D0D0F, shadow gray #3A3C40, smoke gray #6E7073, silver gray #C7C9CB, silver-gelatin white #F1F0EA"
- 冲突禁词：color / soft lighting / cheerful / pastel / flat illumination / romantic glow。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：影子先行派——power3.inOut 潜行推移，光影比人物先动。
- 运镜纪律：缓慢横移（cam-pan）与低位仰角推近（cam-push-in）的潜行感；节奏张弛如审讯。
- 入场：ent-mask-reveal 自黑暗亮出，影子先入画；转场：trn-wipe-mask 百叶窗式横切、trn-hard-cut。
- 烟雾层 amb-float-drift 常驻；荷兰角用于不安段落。
- 禁忌：平光换景、彩色转场、柔焦叠化。

## 十二、禁止项与验收清单

- 禁止彩色混入；禁止平光高调；禁止黑位低于 50%；禁止柔焦美颜。
- [ ] 1. 纯黑白，无任何色相残留。
- [ ] 2. 黑块占画 ≥50%，明暗比接近 8:1。
- [ ] 3. 条纹影或窥视框至少一处。
- [ ] 4. 烟雾或湿面反光让光成形。
- [ ] 5. 阴影边缘锋利，无柔焦。
`,
    builtIn: true,
  },
  {
    id: 'cn-kodachrome',
    name: '柯达克罗姆纪实',
    nameEn: 'Kodachrome Reportage',
    category: '摄影流派',
    description:
      '一双眼睛从浓得化不开的红与褐里直视你——世界很旧，颜色很烈，没有一处含糊。K-14 反转片的漆红浓黑与极细颗粒，硬质日光下毫发毕现。暖、浓烈、庄重，满是在场感。',
    suitableFor: '人文地理、田野人类学、农业与手工艺、全球健康、迁徙与气候',
    palette: {
      bg: '#24201B',
      primary: '#C88D5F',
      secondary: '#2E5E3E',
      accent: ['#A6231C', '#C98A2D'],
    },
    fonts: { display: '思源宋体 Bold（国家地理式庄重衬线）', body: '思源宋体 / Noto Serif SC' },
    mood: ['浓烈', '庄重', '在场感', '直视'],
    forbidden: [
      '禁止褪色滤镜（Kodachrome 的骄傲就是不褪色）',
      '禁止冷调白平衡',
      '禁止棚拍无环境背景（环境即叙事）',
      '禁止红色缺席——总要有一处漆红压场',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '定焦凝视派：power2.out 稳重短移，一镜一景，静帧凝视为主',
      entranceStyle: '模糊聚焦（ent-blur-focus）对焦式显影 + 遮罩揭示（ent-mask-reveal）翻页式亮相',
      transitionStyle: '硬切（trn-hard-cut）如翻画册 + 缓推（cam-push-in）逼近眼神',
      notes: '摄影媒介的静帧气质：以静帧凝视与极缓推近（cam-push-in）为主；跨图过渡如翻阅画册的硬切节奏；禁漂移与弹性；环境音承担时间感',
    },
    mediumClaim: 'photograph, Kodachrome 64 color reversal film',
    texture: {
      heroTexture: '织物、尘土、皮肤纹理毫发毕现的极锐细节',
      secondary: ['深实有细节的浓影黑位'],
      grainLevel: 1,
      grainPromptWord: 'ultra-fine K-14 grain',
      edgeQuality: '定焦镜头的诚实透视（35/50mm），主体极锐',
      agingLevel: 'none（染料异常稳定，不褪色）',
    },
    lighting: {
      model: '热带硬质日光或窗口单侧光，微反差高，顺逆光均可但必须有方向（hard tropical sunlight, directional window light）',
      shadow: '黑位深实有细节，整体偏暖一格，反差硬朗但不炸',
      gradeName: 'kodachrome-k14',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, Kodachrome 64 reportage photograph in the style of Steve McCurry and 1980s National Geographic, deeply saturated reds and earthy tones, palette of lacquer red #A6231C, ochre #C98A2D, jungle green #2E5E3E, warm skin #C88D5F and dense shadow #24201B, hard tropical sunlight with crisp micro-contrast, rich inky blacks, environmental portrait with direct gaze, razor-sharp prime lens, ultra-fine K-14 grain, humid documentary warmth, timeless editorial gravity',
      negativePrompt:
        'no washed-out pastel, no cold blue grading, no soft dreamy blur, no studio seamless background, no HDR halo, no faded vintage filter, no neon, no cartoon stylization, no clinical white light, no text, no watermark',
      paletteLine:
        'Palette: lacquer red #A6231C, ochre gold #C98A2D, jungle green #2E5E3E, warm skin #C88D5F, dust blue #3E7A99, dense shadow #24201B',
      bannedWords: ['washed-out', 'cold blue', 'dreamy blur', 'studio seamless', 'HDR', 'faded vintage'],
    },
    rendering: {
      cssVars: {
        '--bg': '#24201B',
        '--primary': '#C88D5F',
        '--secondary': '#2E5E3E',
        '--accent': '#A6231C',
        '--accent-2': '#C98A2D',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '浓烈而庄重，像一双眼睛从漆红与褐土里直视你',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'humid documentary warmth, timeless editorial gravity, direct-gaze presence',
    },
    temperature: {
      axis: 'warm',
      register: 'earthen-reportage-warm',
      kelvinHint: 'hard tropical daylight, one stop warm',
      promptWords: 'sun-baked ochre and lacquer red warmth over dense inky shadow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'dust, fabric and skin texture',
      imperfection: 'ultra-fine K-14 grain only, razor-sharp detail',
      promptWords: 'razor-sharp textile and skin detail, ultra-fine K-14 grain, rich inky blacks',
    },
    referenceAnchors: [
      { term: 'Kodachrome 64 color reversal film', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: 'K-14 锚会把红色推到漆红并整体偏暖一格，冷调需求与本胶片互斥' },
      { term: '1980s National Geographic reportage', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入环境肖像直视镜头与南亚中东田野场景母题，需按题材声明地域' },
    ],
    lightingScript: {
      keySource: 'hard tropical sun or single window',
      direction: 'strongly directional, any side but never flat',
      quality: 'hard',
      fillAndShadow: 'deep shadows kept dense yet detailed, micro-contrast crisp',
      rim: 'sun rim on dust and hair when backlit',
      atmosphere: 'humid dusty air',
      contrastRatio: 'high 6:1 but highlights never clipped',
      promptLine: 'hard tropical sunlight, directional window light, crisp micro-contrast, dense detailed blacks',
    },
    feelLexicon: [
      { feel: '直视在场', channel: 'composition', promptPhrase: 'environmental portrait with unflinching direct gaze', avoidWords: ['studio seamless background'] },
      { feel: '漆红压场', channel: 'color', promptPhrase: 'one lacquer red #A6231C element anchoring the frame', avoidWords: ['washed-out pastel'] },
      { feel: '烈而不炸', channel: 'color', promptPhrase: 'deeply saturated earth tones held below clipping', avoidWords: ['HDR halo', 'neon'] },
    ],
    negativeDiscipline: [
      { avoid: 'faded vintage filter', insteadSay: 'Kodachrome dyes that never fade, full-strength saturation', severity: 'hard' },
      { avoid: 'cold blue white balance', insteadSay: 'overall one stop warm with earthen tones', severity: 'hard' },
      { avoid: 'sterile studio background', insteadSay: 'environment as narrative behind the subject', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：漆红一处压场、暖一格白平衡、浓黑有细节、环境肖像直视、定焦极锐。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the K-14 saturation and direct-gaze staging, change only the field location。',
    design: `# DESIGN：柯达克罗姆纪实（cn-kodachrome）v1.0

## 一、风格宣言

- 第一眼感觉：一双眼睛从浓得化不开的红与褐里直视你——世界很旧，颜色很烈，没有一处含糊。
- 来源考证：柯达 1935 年推出的外耦合反转片 Kodachrome（K-14 冲洗），以异常稳定的染料与浓郁红色统治了《国家地理》半个世纪；Steve McCurry《阿富汗少女》（1984 年摄，1985 年 6 月封面）是其教科书；2010 年停产，最后一卷交由 McCurry 拍摄。
- 一句话 DNA：漆红浓黑的 K-14 反转片语言——环境肖像直视镜头，颜色烈而不炸。
- 温度与性格：暖｜浓烈、庄重、在场感。
- 适用：人文地理、田野科学、迁徙气候；不适用：清冷未来感与柔美梦境。

## 二、复刻钥匙

1. 漆红＋赭金的浓暖主导与深实黑位——总要有一处漆红压场。
2. 硬质日光下的极锐细节（织物、尘土、皮肤毫发毕现）。
3. 直视镜头的环境肖像框取——人物与其生活空间同框。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #24201B | dense shadow | 浓影黑 |
| 主色 | #C88D5F | warm skin | 暖肤色 |
| 次色 | #2E5E3E | jungle green | 丛林绿收敛色 |
| 强调一 | #A6231C | lacquer red | 漆红压场 |
| 强调二 | #C98A2D | ochre gold | 赭金 |

- 规律：尘蓝 #3E7A99 沉稳收敛；红与暖褐异常饱和突出；黑位深实有细节；整体偏暖一格。

## 四、光线模型

- 模型：热带硬质日光或窗口单侧光，微反差高；顺逆光均可但必须有方向。
- 英文描述词：hard tropical sunlight, crisp micro-contrast, directional window light。
- 调色名：kodachrome-k14。

## 五、质感与年代伪影

- 胶片颗粒 1 档（ultra-fine K-14 grain）；织物、尘土、皮肤纹理毫发毕现。
- 做旧等级：无——染料异常稳定，Kodachrome 的骄傲就是不褪色。
- 年代伪影：无（浓郁即年代）。

## 六、画幅与构图律

- 画幅：3:2（135 胶片原生比例）。
- 铁律：正面环境肖像、主体直视镜头；黄金分割或中心构图皆可但必须稳；背景色块与主体形成呼应色。
- 定焦镜头的诚实透视（35/50mm）；景深中等、主体极锐；结构来自现场的门框、织物、墙面色块。

## 七、图形与材质语言

- 形状基元：现场结构——门框、织物纹样、墙面色块。
- 材质隐喻：尘土=田野、织物=身份、漆红=生命力。

## 八、媒介宣称

- mediumClaim：photograph, Kodachrome 64 color reversal film。
- 表面处理：反转片的浓润光泽，不做旧。

## 九、字体图文

- 标题：思源宋体 Bold（国家地理式庄重衬线）；正文：思源宋体。
- 图内文字政策：图像生成默认 no text；渲染层可用杂志图注式小字排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Kodachrome 64 reportage photograph in the style of Steve McCurry and 1980s National Geographic, deeply saturated reds and earthy tones, palette of lacquer red #A6231C, ochre #C98A2D, jungle green #2E5E3E, warm skin #C88D5F and dense shadow #24201B, hard tropical sunlight with crisp micro-contrast, rich inky blacks, environmental portrait with direct gaze, razor-sharp prime lens, ultra-fine K-14 grain, humid documentary warmth, timeless editorial gravity"
- 负面短语："no washed-out pastel, no cold blue grading, no soft dreamy blur, no studio seamless background, no HDR halo, no faded vintage filter, no neon, no cartoon stylization, no clinical white light, no text, no watermark"
- 色板行："Palette: lacquer red #A6231C, ochre gold #C98A2D, jungle green #2E5E3E, warm skin #C88D5F, dust blue #3E7A99, dense shadow #24201B"
- 冲突禁词：washed-out / cold blue / dreamy blur / studio seamless / HDR / faded vintage。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：定焦凝视派——power2.out 稳重短移，一镜一景。
- 运镜纪律：摄影媒介的静帧气质——静帧凝视与极缓推近（cam-push-in）为主。
- 入场：ent-blur-focus 对焦式显影、ent-mask-reveal 翻页亮相；转场：trn-hard-cut 如翻画册。
- 环境音承担时间感；跨图节奏如翻阅画册。
- 禁忌：漂移、弹性、快切炫技。

## 十二、禁止项与验收清单

- 禁止褪色滤镜；禁止冷调白平衡；禁止棚拍无环境背景；禁止红色缺席。
- [ ] 1. 一处漆红压场存在。
- [ ] 2. 黑位深实但保有细节。
- [ ] 3. 白平衡偏暖，无冷蓝倾向。
- [ ] 4. 主体极锐、环境同框叙事。
- [ ] 5. 无褪色感，颜色浓烈稳定。
`,
    builtIn: true,
  },
  {
    id: 'cn-aerochrome-infra',
    name: '红外绯红假色',
    nameEn: 'Aerochrome Infrared',
    category: '摄影流派',
    description:
      '山丘和树林全变成了绯红与泡泡糖粉，像一场安静得不对劲的梦。军用假色红外胶片把叶绿素记成红色，天空与水面守住冷青。冷暖倒错的超现实，凄艳中带着警觉。',
    suitableFor: '遥感与光谱科学、植物生理、生态监测、军事侦察史、看不见的光',
    palette: {
      bg: '#BFD9DC',
      primary: '#7A1F3D',
      secondary: '#C41E4F',
      accent: ['#E88CB0', '#3E7F8A'],
    },
    fonts: { display: '思源黑体 Medium（侦察地图式冷静标注体）', body: '思源黑体 / MiSans' },
    mood: ['超现实', '警觉', '凄艳', '倒错'],
    forbidden: [
      '禁止绿色植被残留（叶绿素必须完全转红粉）',
      '禁止天空变粉（天空水面必须守住冷青，否则假色逻辑崩塌）',
      '禁止与热成像混淆（这是胶片假色，不是温度图）',
      '禁止糖果梦幻化——它的美必须带一丝不安',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '航测巡航派：linear 匀速平移如侦察机航线，冷静无顿挫',
      entranceStyle: '世界横移入画（trn-world-pan 思想）+ 模糊聚焦（ent-blur-focus）大气显形',
      transitionStyle: '整屏缓慢横移（cam-pan）航测扫描 + 失焦叠化（trn-defocus-dissolve）',
      notes: '高空侦察视角的匀速横移与缓慢拉远（cam-pull-back）；地形层用 cho-parallax-layers 微视差；无快切无弹性——安静得不对劲正是气质',
    },
    mediumClaim: 'photograph, Kodak Aerochrome color-infrared reversal film',
    texture: {
      heroTexture: '中画幅反转片颗粒与轻微大气雾感',
      secondary: ['山脊线与植被斑块的有机曲线'],
      grainLevel: 2,
      grainPromptWord: 'medium-format film grain, soft aerial haze',
      edgeQuality: '深景深风景框取，地平线水平稳定',
      agingLevel: 'archival slide（侦察档案反转片）',
    },
    lighting: {
      model: '晴日自然光（红外量充足），顺光为主、反差适中（full sunlight for infrared response, neutral daylight exposure）',
      shadow: '温和大气透视，阴影中性不染色',
      gradeName: 'false-color-infrared',
    },
    eraArtifacts: ['假色红外的换色法则（植被转红粉）', '中画幅反转片颗粒', '轻微航拍雾感'],
    promptKit: {
      styleSuffix:
        'cinematic still, Kodak Aerochrome color-infrared film landscape in the style of Richard Mosse, chlorophyll rendered as surreal crimson and bubblegum pink, palette of infrared crimson #C41E4F, rose pink #E88CB0, wine magenta #7A1F3D, pale cyan sky #BFD9DC and teal river #3E7F8A, rolling hills of pink vegetation, cool neutral skies and water for contrast, soft aerial haze, medium-format film grain, hallucinatory military-reconnaissance beauty, disquieting documentary sublime',
      negativePrompt:
        'no natural green foliage, no orange autumn tones, no pink sky, no neon cyberpunk glow, no fantasy castle kitsch, no oversaturated rainbow, no heavy vignette, no cartoon stylization, no thermal-camera look, no text, no watermark',
      paletteLine:
        'Palette: infrared crimson #C41E4F, bubblegum pink #E88CB0, wine magenta #7A1F3D, pale cyan sky #BFD9DC, teal water #3E7F8A, soil charcoal #3A2E28',
      bannedWords: ['green foliage', 'autumn tones', 'pink sky', 'neon cyberpunk', 'thermal camera', 'rainbow'],
    },
    rendering: {
      cssVars: {
        '--bg': '#BFD9DC',
        '--primary': '#7A1F3D',
        '--secondary': '#C41E4F',
        '--accent': '#E88CB0',
        '--accent-2': '#3E7F8A',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '凄艳而警觉，像树林全变绯红、安静得不对劲的一场梦',
      priceFeel: '',
      noiseFeel: 'balanced',
      timeFeel: 'retrofuture',
      edgeFeel: 'gentle',
      promptWords: 'surreal false-color serenity with an undertone of alarm, reconnaissance calm',
    },
    temperature: {
      axis: 'mixed',
      register: 'inverted-warm-cool',
      kelvinHint: 'infrared false-color mapping',
      promptWords: 'crimson-pink foliage locked against cold teal sky and water',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aerial reversal film sheet',
      imperfection: 'fine reversal grain, slight infrared halation on bright foliage',
      promptWords: 'fine reversal film grain, soft infrared halation on vegetation',
    },
    referenceAnchors: [
      { term: 'Kodak Aerochrome color-infrared reversal film', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: 'Aerochrome 锚会把一切叶绿素记成红粉，绿色物体如需保留原色须声明材质非植物' },
      { term: 'military aerial reconnaissance survey photography', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会拖入高空俯瞰地形与航测网格视角母题' },
    ],
    lightingScript: {
      keySource: 'full sunlight for strong infrared reflectance',
      direction: 'high sun, aerial or landscape distance',
      quality: 'hard',
      fillAndShadow: 'clear shadows in cool teal, foliage glowing crimson',
      rim: 'infrared glow on sunlit canopy edges',
      atmosphere: 'clear high-visibility air',
      contrastRatio: 'medium 4:1 between crimson land and teal sky',
      promptLine: 'bright full sun for infrared reflectance, crimson foliage against cold teal sky',
    },
    feelLexicon: [
      { feel: '假色倒错', channel: 'color', promptPhrase: 'chlorophyll registered as crimson and bubblegum pink, sky and water holding cold teal', avoidWords: ['green vegetation', 'pink sky'] },
      { feel: '光谱证据', channel: 'combo', promptPhrase: 'false-color science of invisible infrared made visible', avoidWords: ['thermal imaging look'] },
      { feel: '安静警觉', channel: 'composition', promptPhrase: 'serene survey landscape carrying reconnaissance unease', avoidWords: ['candy dreamland cuteness'] },
    ],
    negativeDiscipline: [
      { avoid: 'green foliage remnants', insteadSay: 'all vegetation fully converted to crimson and pink', severity: 'hard' },
      { avoid: 'pink or magenta skies', insteadSay: 'sky and water locked in cold cyan-teal', severity: 'hard' },
      { avoid: 'thermal camera confusion', insteadSay: 'film-based false color of infrared reflectance, not heat', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：植被全转红粉、天空水面守冷青、航测式冷静构图、细反转片颗粒。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the aerochrome false-color mapping, change only the terrain。',
    design: `# DESIGN：红外绯红假色（cn-aerochrome-infra）v1.0

## 一、风格宣言

- 第一眼感觉：山丘和树林全变成了绯红与泡泡糖粉，像一场安静得不对劲的梦。
- 来源考证：柯达 Aerochrome 假色红外反转片（Ektachrome Infrared 系，编号 1443），二战伪装侦察起家——健康植被反射红外被记成红色；Richard Mosse 用它拍摄刚果内战的《Infra》（2011）与《The Enclave》（2013 威尼斯双年展爱尔兰馆），让军用胶片成为当代艺术语言。
- 一句话 DNA：叶绿素→红粉、天空水面→冷青的换色法则——红与青的生死对峙即本体。
- 温度与性格：冷暖倒错｜超现实、警觉、凄艳。
- 适用：遥感光谱、植物生理、生态监测、看不见的光；不适用：写实自然色叙事与糖果童话。

## 二、复刻钥匙

1. 植被→绯红/粉、天空水面→冷青的换色法则（红青对峙即本体）。
2. 中画幅胶片颗粒与轻微大气雾。
3. 大景别地形构图中一条中性色引导线（河流或道路切开粉红海洋）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #BFD9DC | pale cyan sky | 苍青天空 |
| 主色 | #7A1F3D | wine magenta | 酒渍品红深部 |
| 次色 | #C41E4F | infrared crimson | 红外绯红植被 |
| 强调一 | #E88CB0 | bubblegum pink | 泡泡糖粉亮部 |
| 强调二 | #3E7F8A | teal water | 水面靛青 |

- 规律：土壤炭褐 #3A2E28 保持中性；一切叶绿素→红粉族谱；天空与水守冷青；人造物以中性色切开粉红海洋。

## 四、光线模型

- 模型：晴日自然光（红外量充足），顺光为主、反差适中。
- 英文描述词：full sunlight for infrared response, neutral daylight exposure, gentle atmospheric perspective。
- 调色名：false-color-infrared。

## 五、质感与年代伪影

- 胶片颗粒 2 档（medium-format film grain）；轻微大气雾感。
- 伪影：假色红外换色本身即最大伪影；侦察档案反转片气质。
- 做旧等级：archival slide。

## 六、画幅与构图律

- 画幅：6×7 或 6×6 中画幅比例，风景横构。
- 铁律：大景别风景/航拍；地平线水平稳定；红粉植被占 50-70% 面积；一条冷色河流或道路作视线引导。
- 山脊线与植被斑块构成有机曲线；空中或高地俯瞰视角常见。

## 七、图形与材质语言

- 形状基元：地形等高线般的有机曲线、植被斑块。
- 材质隐喻：粉红=看不见的健康信号、冷青=物理世界的沉默。

## 八、媒介宣称

- mediumClaim：photograph, Kodak Aerochrome color-infrared reversal film。
- 表面处理：反转片透亮，轻雾。

## 九、字体图文

- 标题：思源黑体 Medium（侦察地图式标注体）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层可用坐标标注式小字。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Kodak Aerochrome color-infrared film landscape in the style of Richard Mosse, chlorophyll rendered as surreal crimson and bubblegum pink, palette of infrared crimson #C41E4F, rose pink #E88CB0, wine magenta #7A1F3D, pale cyan sky #BFD9DC and teal river #3E7F8A, rolling hills of pink vegetation, cool neutral skies and water for contrast, soft aerial haze, medium-format film grain, hallucinatory military-reconnaissance beauty, disquieting documentary sublime"
- 负面短语："no natural green foliage, no orange autumn tones, no pink sky, no neon cyberpunk glow, no fantasy castle kitsch, no oversaturated rainbow, no heavy vignette, no cartoon stylization, no thermal-camera look, no text, no watermark"
- 色板行："Palette: infrared crimson #C41E4F, bubblegum pink #E88CB0, wine magenta #7A1F3D, pale cyan sky #BFD9DC, teal water #3E7F8A, soil charcoal #3A2E28"
- 冲突禁词：green foliage / autumn tones / pink sky / neon cyberpunk / thermal camera / rainbow。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：航测巡航派——linear 匀速平移如侦察机航线。
- 运镜纪律：高空侦察视角的匀速横移（cam-pan）与缓慢拉远（cam-pull-back）。
- 入场：世界横移入画（trn-world-pan 思想）、ent-blur-focus 大气显形；转场：trn-defocus-dissolve。
- 地形层 cho-parallax-layers 微视差；安静得不对劲正是气质。
- 禁忌：快切、弹性、俯冲炫技。

## 十二、禁止项与验收清单

- 禁止绿色植被残留；禁止天空变粉；禁止与热成像混淆；禁止糖果梦幻化。
- [ ] 1. 植被全部落红粉族谱，无残绿。
- [ ] 2. 天空与水面守住冷青。
- [ ] 3. 一条中性色引导线（河/路）存在。
- [ ] 4. 中画幅颗粒与轻雾可见。
- [ ] 5. 美中带不安，非糖果甜腻。
`,
    builtIn: true,
  },
  {
    id: 'cn-crewdson-twilight',
    name: '克鲁森黄昏剧场',
    nameEn: 'Crewdson Twilight Tableau',
    category: '摄影流派',
    description:
      '暮色把小镇冻住了，某家窗口亮着不该亮的光，好像刚发生过什么。蓝调时刻的青蓝统治环境，钨黄只从窗缝泄出，雾把光柱变成实体，人物静止如蜡像。冷底暖窗的悬疑与忧郁。',
    suitableFor: '心理学与潜意识、睡眠科学、郊区社会学、悬念式开场、都市传说解析',
    palette: {
      bg: '#33455C',
      primary: '#D9D3C4',
      secondary: '#9FB4C7',
      accent: ['#E8A54B', '#B8695A'],
    },
    fonts: { display: '思源宋体（悬疑小说封面式衬线）', body: '思源黑体 Light' },
    mood: ['悬疑', '忧郁', '舞台化', '静止'],
    forbidden: [
      '禁止白天大太阳（只存在于蓝调时刻）',
      '禁止人物有明确动作（必须像被按了暂停键）',
      '禁止无雾干燥空气（雾是光的显影剂）',
      '禁止把暖光铺满全画（钨黄只能从缝隙里泄出）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '暂停键派：power1.inOut 极缓摇臂，画面近乎静帧，运动慢到像暮色降临',
      entranceStyle: '模糊聚焦（ent-blur-focus）雾中显形 + 遮罩揭示（ent-mask-reveal）窗口亮灯',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）+ 极缓摇臂横移（cam-pan）扫过街区',
      notes: '「事件后 3 秒」的静止感：单镜内几乎无主体运动，只有雾漂（amb-float-drift）与窗口光呼吸（amb-glow-pulse）；摇臂式极缓横移或推近；禁一切急促运动',
    },
    mediumClaim: 'photograph, large-format 8x10 staged cinematic tableau',
    texture: {
      heroTexture: '大画幅全清晰的布景模型感',
      secondary: ['路面湿反光与草坪露水', '弥漫体积雾'],
      grainLevel: 1,
      grainPromptWord: 'large-format clarity, volumetric evening mist',
      edgeQuality: '8×10 大画幅深景深，全画面焦点清晰',
      agingLevel: 'none（影视级制作的崭新布景）',
    },
    lighting: {
      model: '影视级混合布光——冷暮色天光作底、多组人工钨光源点缀（窗、门廊、街灯、车灯），光柱穿雾（cinematic twilight crane lighting）',
      shadow: '蓝调时刻的青蓝统治阴影，钨黄泄光处形成冷暖对峙',
      gradeName: 'twilight-tableau',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, staged suburban tableau in the style of Gregory Crewdson, twilight blue hour engulfing a quiet neighborhood, warm tungsten glow spilling from a single window into dusk, palette of twilight blue #33455C, night teal #1E2A38, tungsten amber #E8A54B, misty street cyan #9FB4C7 and brick rust #B8695A, volumetric fog catching light beams, motionless figure frozen mid-thought, large-format 8x10 clarity with deep focus, wet asphalt reflections, melancholic cinematic mystery, production-designed stillness',
      negativePrompt:
        'no bright midday sun, no candid snapshot look, no motion blur, no cheerful colors, no shallow depth of field, no grunge horror gore, no neon signage, no cartoon stylization, no empty black sky, no text, no watermark',
      paletteLine:
        'Palette: twilight blue #33455C, night teal #1E2A38, tungsten amber #E8A54B, misty cyan #9FB4C7, brick rust #B8695A, pale streetlight #D9D3C4',
      bannedWords: ['midday sun', 'candid snapshot', 'motion blur', 'cheerful', 'neon signage', 'gore'],
    },
    rendering: {
      cssVars: {
        '--bg': '#33455C',
        '--primary': '#D9D3C4',
        '--secondary': '#9FB4C7',
        '--accent': '#E8A54B',
        '--accent-2': '#B8695A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '悬疑而忧郁，像暮色冻住小镇、某扇窗亮着不该亮的光',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'production-designed stillness, melancholic cinematic mystery, three-seconds-after-the-event hush',
    },
    temperature: {
      axis: 'mixed',
      register: 'cold-dusk-warm-window',
      kelvinHint: '7000K twilight base with 2800K tungsten leaks',
      promptWords: 'blue-hour dusk engulfing the scene, tungsten amber spilling from one window',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'dew-wet lawns and damp asphalt',
      imperfection: 'volumetric mist, wet reflections, otherwise pristine large-format clarity',
      promptWords: 'large-format 8x10 clarity, volumetric evening mist, wet asphalt reflections',
    },
    referenceAnchors: [
      { term: 'large-format 8x10 staged cinematic tableau', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '大画幅摆拍锚会带来全画面深焦与布景模型感，快照式随性构图与本工艺互斥' },
      { term: 'Gregory Crewdson twilight suburbia', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '克鲁森为在世摄影师，仅作 style-of 引用；锚会拖入美式小镇、草坪与静止人物母题' },
    ],
    lightingScript: {
      keySource: 'cold twilight skylight plus multiple tungsten practicals',
      direction: 'ambient dusk from sky, warm leaks from windows and porches',
      quality: 'mixed',
      fillAndShadow: 'cyan-blue shadows ruled by blue hour, warm pools only where tungsten spills',
      rim: 'light beams shaped by fog',
      atmosphere: 'volumetric mist as the developer of light',
      contrastRatio: 'medium 4:1 cold-vs-warm standoff',
      promptLine: 'twilight blue hour base, tungsten glow spilling from windows, volumetric fog catching beams',
    },
    feelLexicon: [
      { feel: '事件后三秒', channel: 'composition', promptPhrase: 'motionless figure frozen mid-thought in an ordinary yard', avoidWords: ['action pose', 'motion blur'] },
      { feel: '冷暖对峙', channel: 'light', promptPhrase: 'warm window light besieged by cold dusk', avoidWords: ['warm light flooding the frame'] },
      { feel: '舞台郊区', channel: 'composition', promptPhrase: 'suburban street staged with film-crew precision', avoidWords: ['candid snapshot look'] },
    ],
    negativeDiscipline: [
      { avoid: 'daylight or black night', insteadSay: 'the blue hour and only the blue hour', severity: 'hard' },
      { avoid: 'dry clear air', insteadSay: 'volumetric mist rendering every beam visible', severity: 'hard' },
      { avoid: 'tungsten flooding the frame', insteadSay: 'warm light leaking only from windows, doorways and headlights', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：蓝调时刻统治、钨黄只从缝隙泄出、体积雾常驻、大画幅全清晰、人物静止。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the twilight standoff and staged stillness, change only the house。',
    design: `# DESIGN：克鲁森黄昏剧场（cn-crewdson-twilight）v1.0

## 一、风格宣言

- 第一眼感觉：暮色把小镇冻住了，某家窗口亮着不该亮的光，好像刚发生过什么。
- 来源考证：Gregory Crewdson《Twilight》（1998-2002）《Beneath the Roses》（2003-2008）系列：以电影摄制组规模在美国小镇实景布光，大画幅相机拍摄「黄昏一刻」的舞台化郊区——单帧照片拥有整部电影的制作量。
- 一句话 DNA：暮蓝环境＋窗口钨黄的冷暖对峙，每帧都像「事件之后 3 秒」。
- 温度与性格：冷底暖窗｜悬疑、忧郁、舞台化。
- 适用：心理与潜意识、睡眠科学、悬念开场；不适用：明快活泼与高速动感题材。

## 二、复刻钥匙

1. 暮蓝环境＋窗口钨黄的冷暖对峙（钨黄只从窗/门缝/车灯泄出）。
2. 穿雾光柱与湿面反光——雾是光的显影剂。
3. 大画幅全清晰＋静止人物的「事件后 3 秒」感。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #33455C | twilight blue | 暮蓝环境 |
| 主色 | #D9D3C4 | pale streetlight | 惨白路灯 |
| 次色 | #9FB4C7 | misty cyan | 雾青街道 |
| 强调一 | #E8A54B | tungsten amber | 窗口钨暖 |
| 强调二 | #B8695A | brick rust | 砖锈红 |
| 辅助色 | #1E2A38 | night teal | 夜青深影 |

- 规律：夜青深影 #1E2A38 收暗部；蓝调时刻的青蓝统治环境；饱和低、氛围浓。

## 四、光线模型

- 模型：影视级混合布光——冷暮色天光作底、多组人工钨光源点缀（窗、门廊、街灯、车灯），光柱穿雾。
- 英文描述词：cinematic twilight crane lighting, tungsten window glow against dusk blue, volumetric beams through mist。
- 调色名：twilight-tableau。

## 五、质感与年代伪影

- 胶片颗粒 1 档（8×10 大画幅细腻）；路面湿反光、草坪露水、雾气弥漫。
- 边缘品质：全画面焦点清晰如布景模型；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：2.39:1 电影感或 4:5 大画幅比例皆可。
- 铁律：舞台正面全景或街道纵深；人物孤立于画面中部偏下、朝向暧昧；房屋立面平行于画框。
- 郊区街道的水平延展；人物静止如蜡像，动作被「暂停」。

## 七、图形与材质语言

- 形状基元：房屋立面、街道纵深线、光柱锥体。
- 材质隐喻：雾=未说出口的事、湿路=记忆反光、窗口光=秘密。

## 八、媒介宣称

- mediumClaim：photograph, large-format 8x10 staged cinematic tableau。
- 表面处理：影视布景级的精致清晰。

## 九、字体图文

- 标题：思源宋体（悬疑小说封面式衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层字幕安静置底，避开光柱。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, staged suburban tableau in the style of Gregory Crewdson, twilight blue hour engulfing a quiet neighborhood, warm tungsten glow spilling from a single window into dusk, palette of twilight blue #33455C, night teal #1E2A38, tungsten amber #E8A54B, misty street cyan #9FB4C7 and brick rust #B8695A, volumetric fog catching light beams, motionless figure frozen mid-thought, large-format 8x10 clarity with deep focus, wet asphalt reflections, melancholic cinematic mystery, production-designed stillness"
- 负面短语："no bright midday sun, no candid snapshot look, no motion blur, no cheerful colors, no shallow depth of field, no grunge horror gore, no neon signage, no cartoon stylization, no empty black sky, no text, no watermark"
- 色板行："Palette: twilight blue #33455C, night teal #1E2A38, tungsten amber #E8A54B, misty cyan #9FB4C7, brick rust #B8695A, pale streetlight #D9D3C4"
- 冲突禁词：midday sun / candid snapshot / motion blur / cheerful / neon signage / gore。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：暂停键派——power1.inOut 极缓摇臂，画面近乎静帧。
- 运镜纪律：单镜内几乎无主体运动，只有雾漂（amb-float-drift）与窗口光呼吸（amb-glow-pulse）。
- 入场：ent-blur-focus 雾中显形、ent-mask-reveal 窗口亮灯；转场：trn-defocus-dissolve、极缓摇臂横移（cam-pan）。
- 「事件后 3 秒」的静止感是最高指令。
- 禁忌：急促运动、跳切、任何欢快节奏。

## 十二、禁止项与验收清单

- 禁止白天大太阳；禁止人物明确动作；禁止无雾干燥空气；禁止暖光铺满全画。
- [ ] 1. 环境为蓝调时刻青蓝，无白昼光。
- [ ] 2. 钨黄仅从窗/门缝/车灯泄出。
- [ ] 3. 雾与光柱可见，路面有湿反光。
- [ ] 4. 人物静止如蜡像，朝向暧昧。
- [ ] 5. 全画面深景深清晰如布景模型。
`,
    builtIn: true,
  },
  {
    id: 'cn-gursky-grid',
    name: '古尔斯基全球网格',
    nameEn: 'Gursky Global Grid',
    category: '摄影流派',
    description:
      '从上帝的位置看人类系统——货架、人群、河流全变成了均匀振动的像素阵列。高位远观消灭单一透视，重复单元密铺成纹理，边到边均匀锐利。中性、宏观、冷静的系统之眼。',
    suitableFor: '全球化与供应链、规模经济、城市化、大数据与统计、消费社会学',
    palette: {
      bg: '#D9D9D6',
      primary: '#3E4A3D',
      secondary: '#8A9298',
      accent: ['#C8322E', '#E8B83A'],
    },
    fonts: { display: '思源黑体 Regular（美术馆标签式中性无衬线）', body: '思源黑体 Light / MiSans' },
    mood: ['宏观', '冷静', '系统化', '民主密度'],
    forbidden: [
      '禁止单一视觉焦点（密度必须均匀到民主）',
      '禁止戏剧性光影与暗角',
      '禁止近景特写（永远保持系统尺度的距离）',
      '禁止画框倾斜——水平垂直是宗教',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '扫描仪派：linear 匀速横扫，无重音无顿挫，像数据在滚动',
      entranceStyle: '列表错峰（cho-stagger-list）单元逐格填充成阵 + 遮罩揭示（ent-mask-reveal）',
      transitionStyle: '整屏匀速横移（cam-pan）扫过阵列 + 无限缩放（trn-infinite-zoom）尺度跳跃',
      notes: '运镜像扫描仪：匀速横移或极缓拉远（cam-pull-back）揭示更大阵列；单元群动画必须等距等速（cho-stagger-list 间隔恒定）；禁单体英雄式强调',
    },
    mediumClaim: 'photograph, monumental large-format digital composite print',
    texture: {
      heroTexture: '大画幅数字级光洁，细节从边到边均匀锐利',
      secondary: ['重复单元密铺的织物状纹理'],
      grainLevel: 0,
      grainPromptWord: 'immaculate large-format sharpness edge to edge, zero grain',
      edgeQuality: '无灭点的平摊透视（远摄+拼接），景深无限',
      agingLevel: 'none（美术馆级崭新巨幅）',
    },
    lighting: {
      model: '均匀漫射的无影光（阴天或室内均匀照明），无戏剧光比（even shadowless diffuse illumination）',
      shadow: '无影——曝光从边到边均匀一致',
      gradeName: 'museum-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, monumental global-systems photograph in the style of Andreas Gursky, elevated distant vantage flattening a vast repeating structure, thousands of identical units tiling the frame like a woven grid, neutral palette of gallery gray #D9D9D6 and concrete #8A9298 punctuated by statistical dots of shelf red #C8322E, yellow #E8B83A and worker blue #2E5E8C, even shadowless diffuse light, immaculate edge-to-edge large-format sharpness, no single focal point, democratic all-over composition, cool sociological detachment, sublime scale of late capitalism',
      negativePrompt:
        'no shallow depth of field, no dramatic lighting, no single hero subject, no dutch angle, no film grain, no vignette, no bokeh, no emotional close-up, no motion blur, no romantic haze, no text, no watermark',
      paletteLine:
        'Palette: gallery gray #D9D9D6, concrete gray #8A9298, shelf red #C8322E, shelf yellow #E8B83A, worker blue #2E5E8C, lawn dark green #3E4A3D',
      bannedWords: ['shallow depth', 'dramatic lighting', 'hero subject', 'vignette', 'bokeh', 'close-up'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D9D9D6',
        '--primary': '#3E4A3D',
        '--secondary': '#8A9298',
        '--accent': '#C8322E',
        '--accent-2': '#E8B83A',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '宏观而冷静，像从上帝位置看人类系统振动成像素阵列',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'cool sociological detachment, democratic all-over composition, sublime systemic scale',
    },
    temperature: {
      axis: 'neutral',
      register: 'gallery-neutral',
      kelvinHint: 'even overcast neutrality',
      promptWords: 'neutral gallery grays punctuated by statistical color dots',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'museum-grade lightjet print',
      imperfection: 'none: zero grain, immaculate edge-to-edge',
      promptWords: 'immaculate large-format sharpness edge to edge, zero grain, woven-grid unit texture',
    },
    referenceAnchors: [
      { term: 'monumental large-format digital composite print', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '数字拼接锚会消灭单一灭点并强制无限景深，个体特写诉求与本工艺互斥' },
      { term: 'Andreas Gursky global-systems photography', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '古尔斯基为在世摄影师，仅作 style-of 引用；锚会拖入超市货架、交易所人海等全球化母题' },
    ],
    lightingScript: {
      keySource: 'even overcast or uniform interior illumination',
      direction: 'nondirectional',
      quality: 'flat',
      fillAndShadow: 'shadowless, exposure identical from edge to edge',
      rim: 'none',
      atmosphere: 'clear neutral air',
      contrastRatio: 'flat 1.5:1 museum evenness',
      promptLine: 'even shadowless diffuse illumination, uniform exposure edge to edge',
    },
    feelLexicon: [
      { feel: '反构图', channel: 'composition', promptPhrase: 'no single focal point, thousands of identical units tiling the frame', avoidWords: ['hero subject', 'emotional close-up'] },
      { feel: '统计色点', channel: 'color', promptPhrase: 'high-saturation dots distributed statistically across neutral ground', avoidWords: ['large color blocks'] },
      { feel: '上帝视点', channel: 'composition', promptPhrase: 'elevated distant vantage flattening a vast repeating structure', avoidWords: ['eye-level intimacy', 'dutch angle'] },
    ],
    negativeDiscipline: [
      { avoid: 'single hero subject', insteadSay: 'democratic all-over density with equal weight everywhere', severity: 'hard' },
      { avoid: 'dramatic lighting and vignette', insteadSay: 'flat museum illumination without any darkened corners', severity: 'hard' },
      { avoid: 'shallow depth of field and bokeh', insteadSay: 'infinite depth with every unit equally sharp', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：高位远观、重复单元密铺、无影均匀曝光、中性底+统计色点、零颗粒零暗角。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the all-over grid and museum flatness, change only the system being surveyed。',
    design: `# DESIGN：古尔斯基全球网格（cn-gursky-grid）v1.0

## 一、风格宣言

- 第一眼感觉：从上帝的位置看人类系统——货架、人群、河流全变成了均匀振动的像素阵列。
- 来源考证：Andreas Gursky（杜塞尔多夫学派，师从贝歇夫妇）的巨幅全球化景观：《99 Cent》（1999）的超市货架色阵、《Rhein II》（1999，曾创摄影拍卖纪录 430 万美元）的极简水平条带、《Chicago Board of Trade》的交易所人海——高视点＋数字拼接消灭单一透视。
- 一句话 DNA：高位远观＋重复单元密铺全画——反构图的构图，色彩以统计分布存在。
- 温度与性格：中性｜宏观、冷静、系统化。
- 适用：全球化供应链、规模经济、大数据统计；不适用：情绪特写与英雄叙事。

## 二、复刻钥匙

1. 高位远观＋重复单元密铺全画（货架、窗格、人头密铺成纹理）。
2. 边到边均匀锐利与无影漫射光——画面边缘与中心密度均等。
3. 中性底＋高饱和小色点的统计式配色。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #D9D9D6 | gallery gray | 展墙灰白底 |
| 主色 | #3E4A3D | lawn dark green | 草坪暗绿深色 |
| 次色 | #8A9298 | concrete gray | 混凝土灰结构 |
| 强调一 | #C8322E | shelf red | 货架红统计点 |
| 强调二 | #E8B83A | shelf yellow | 货架黄统计点 |
| 辅助色 | #2E5E8C | worker blue | 工装蓝第三统计点 |

- 规律：工装蓝 #2E5E8C 作第三统计色；中性灰底上高饱和小色点均匀撒布——色彩以「统计分布」而非「焦点」存在。

## 四、光线模型

- 模型：均匀漫射的无影光（阴天或室内均匀照明），无戏剧光比。
- 英文描述词：even shadowless diffuse illumination, uniform exposure across the entire frame。
- 调色名：museum-flat。

## 五、质感与年代伪影

- 颗粒 0 档（zero grain, museum-print flatness）；大画幅数字级光洁。
- 细节从边到边均匀锐利；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：2:1 至 3:1 的横向巨幅比例。
- 铁律：绝对水平/垂直的画框纪律；无灭点的平摊透视；画面边缘与中心密度均等——反构图的构图。
- 高位远观（elevated distant vantage）；水平条带式分层或满铺网格；无单一主体——群体即主体。

## 七、图形与材质语言

- 形状基元：重复单元（货架、窗格、人头）、水平条带。
- 材质隐喻：阵列=系统、色点=个体、均匀密度=民主。

## 八、媒介宣称

- mediumClaim：photograph, monumental large-format digital composite print。
- 表面处理：美术馆巨幅装裱级平整。

## 九、字体图文

- 标题：思源黑体 Regular（美术馆标签式中性）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层文字小而中性，如展签。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, monumental global-systems photograph in the style of Andreas Gursky, elevated distant vantage flattening a vast repeating structure, thousands of identical units tiling the frame like a woven grid, neutral palette of gallery gray #D9D9D6 and concrete #8A9298 punctuated by statistical dots of shelf red #C8322E, yellow #E8B83A and worker blue #2E5E8C, even shadowless diffuse light, immaculate edge-to-edge large-format sharpness, no single focal point, democratic all-over composition, cool sociological detachment, sublime scale of late capitalism"
- 负面短语："no shallow depth of field, no dramatic lighting, no single hero subject, no dutch angle, no film grain, no vignette, no bokeh, no emotional close-up, no motion blur, no romantic haze, no text, no watermark"
- 色板行："Palette: gallery gray #D9D9D6, concrete gray #8A9298, shelf red #C8322E, shelf yellow #E8B83A, worker blue #2E5E8C, lawn dark green #3E4A3D"
- 冲突禁词：shallow depth / dramatic lighting / hero subject / vignette / bokeh / close-up。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：扫描仪派——linear 匀速横扫，无重音无顿挫。
- 运镜纪律：匀速横移（cam-pan）或极缓拉远（cam-pull-back）揭示更大阵列，像数据在滚动。
- 入场：cho-stagger-list 单元逐格等距填充成阵、ent-mask-reveal；转场：trn-infinite-zoom 尺度跳跃。
- 单元群动画必须等距等速，禁单体英雄式强调。
- 禁忌：镜头晃动、单体放大强调、戏剧节奏变化。

## 十二、禁止项与验收清单

- 禁止单一视觉焦点；禁止戏剧光影与暗角；禁止近景特写；禁止画框倾斜。
- [ ] 1. 重复单元密铺全画，边缘与中心密度均等。
- [ ] 2. 水平垂直严格，无倾斜。
- [ ] 3. 无影漫射光，无暗角。
- [ ] 4. 高饱和色仅以小色点统计分布。
- [ ] 5. 眯眼测试：画面是一张均匀织物。
`,
    builtIn: true,
  },
  {
    id: 'cn-fanho-light',
    name: '何藩港岛光几何',
    nameEn: 'Fan Ho Light Geometry',
    category: '摄影流派',
    description:
      '一束神迹般的光劈开旧城的烟，楼梯变成琴键，行人走进了光的陷阱。暖调黑白银盐灰阶，黑白两极占七成，对角光影大三角与一粒孤独剪影。诗意、孤独、几何洁癖。',
    suitableFor: '光学与阴影、城市史、人口与移民、时间地理学、孤独心理学',
    palette: {
      bg: '#111013',
      primary: '#F0E9DA',
      secondary: '#7D7669',
      accent: ['#B5AC9C', '#3B3733'],
    },
    fonts: { display: '思源宋体（老港报章标题衬线）', body: '思源宋体 / Noto Serif SC' },
    mood: ['诗意', '孤独', '几何洁癖', '银盐'],
    forbidden: [
      '禁止彩色',
      '禁止无烟雾的干净空气（光束需要介质显形）',
      '禁止多人群像（孤独的单人剪影是灵魂）',
      '禁止平行于画框的稳妥构图——必须有一条统治性对角线',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '光轨等待派：power1.inOut 极缓，运动是人走进光带的那几步',
      entranceStyle: '遮罩揭示（ent-mask-reveal）光束斜切入画 + 剪影自暗部走入光带',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）+ 遮罩擦除（trn-wipe-mask）对角线扫过',
      notes: '静帧凝视为主，唯一运动是剪影人物沿对角线走过光带；烟雾 amb-float-drift 慢漂让光束呼吸；镜头几乎不动，等待光与人相遇',
    },
    mediumClaim: 'photograph, medium-format silver-gelatin print with warm tone',
    texture: {
      heroTexture: '中画幅银盐颗粒与烟尘介质',
      secondary: ['暗房加印的浓黑角', '街头蒸汽与漂烟'],
      grainLevel: 2,
      grainPromptWord: 'medium-format silver-gelatin grain',
      edgeQuality: '6×6 方画幅气质，亮部像被光「漂」出来',
      agingLevel: 'darkroom print（暗房手工印相）',
    },
    lighting: {
      model: '清晨/黄昏的低角度硬质定向光，光束因烟尘可见；单光源、大光比（hard low-angle sunbeam through haze, dramatic god-ray shafts）',
      shadow: '黑白两极占 70%，中间调被烟雾柔化',
      gradeName: 'warm-silver-gelatin',
    },
    eraArtifacts: ['暗房加印浓黑角（darkroom-burned corners）', '银盐暖调', '街头烟尘'],
    promptKit: {
      styleSuffix:
        'cinematic still, 1950s Hong Kong street photograph in the style of Fan Ho, hard low sunbeam slicing through drifting smoke, monumental diagonal shadow dividing the square frame, warm-toned silver gelatin grayscale from ink black #111013 to warm paper white #F0E9DA, lone tiny silhouette walking through the triangle of light, geometric stairs and railings as abstract pattern, medium-format film grain, darkroom-burned corners, poetic solitude and quiet drama, generous negative space',
      negativePrompt:
        'no color, no flat even lighting, no crowded busy frame, no modern architecture, no digital cleanliness, no wide dynamic midtones, no horizontal boring composition, no motion blur, no high-key brightness, no text, no watermark',
      paletteLine:
        'Palette: ink black #111013, deep gray-brown #3B3733, smoke gray #7D7669, warm silver #B5AC9C, warm paper white #F0E9DA',
      bannedWords: ['color', 'flat lighting', 'crowded', 'modern architecture', 'high-key', 'digital clean'],
    },
    rendering: {
      cssVars: {
        '--bg': '#111013',
        '--primary': '#F0E9DA',
        '--secondary': '#7D7669',
        '--accent': '#B5AC9C',
        '--accent-2': '#3B3733',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.3,
    },
    firstImpression: {
      oneLiner: '诗意而孤独，像一束神迹的光劈开旧城的烟',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'poetic solitude and quiet drama, geometric austerity, generous negative space',
    },
    temperature: {
      axis: 'neutral',
      register: 'warm-silver-neutral',
      kelvinHint: 'warm-toned monochrome',
      promptWords: 'warm silver-gelatin grayscale from ink black to warm paper white',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'darkroom fiber print',
      imperfection: 'medium-format grain, darkroom-burned corners, street haze',
      promptWords: 'medium-format silver-gelatin grain, darkroom-burned corners, drifting smoke',
    },
    referenceAnchors: [
      { term: 'medium-format warm-tone silver-gelatin print', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '暗房银盐锚会带出方画幅、浓黑角与暖调灰阶，彩色需求与本工艺互斥' },
      { term: 'Fan Ho 1950s Hong Kong street geometry', type: 'deceasedArtist', strength: 'secondary', legality: 'safe', contentLeak: '何藩锚会拖入楼梯栏杆几何、市井烟尘与孤独剪影母题，现代都市题材需声明年代' },
    ],
    lightingScript: {
      keySource: 'hard low-angle morning or dusk sun',
      direction: 'diagonal raking beam',
      quality: 'hard',
      fillAndShadow: 'no fill, black and white poles claiming seventy percent of the frame',
      rim: 'silhouette edge inside the light triangle',
      atmosphere: 'street smoke and steam making god-rays visible',
      contrastRatio: 'extreme 10:1 light-versus-shadow standoff',
      promptLine: 'hard low sunbeam through haze, dramatic god-ray shafts, monumental diagonal shadow',
    },
    feelLexicon: [
      { feel: '光影分疆', channel: 'composition', promptPhrase: 'one monumental diagonal dividing light and shadow across the square frame', avoidWords: ['horizontal boring composition'] },
      { feel: '一粒剪影', channel: 'composition', promptPhrase: 'lone tiny silhouette walking through the triangle of light', avoidWords: ['crowded busy frame'] },
      { feel: '琴键楼梯', channel: 'composition', promptPhrase: 'stairs and railings abstracted into rhythmic geometric pattern', avoidWords: ['modern architecture'] },
    ],
    negativeDiscipline: [
      { avoid: 'color', insteadSay: 'warm-toned silver grayscale only', severity: 'hard' },
      { avoid: 'flat even light', insteadSay: 'one hard diagonal beam against deep shadow', severity: 'hard' },
      { avoid: 'crowded frames', insteadSay: 'a single silhouette as scale and punctuation', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：方画幅、对角光影三角、暖银盐灰阶、烟尘光束、孤影一粒。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the diagonal light geometry and warm silver tone, change only the street corner。',
    design: `# DESIGN：何藩港岛光几何（cn-fanho-light）v1.0

## 一、风格宣言

- 第一眼感觉：一束神迹般的光劈开旧城的烟，楼梯变成琴键，行人走进了光的陷阱。
- 来源考证：何藩（1931-2016）1950-60 年代用一台 Rolleiflex 3.5A（K4A）双反拍下的香港：《Approaching Shadow》（1954，对角阴影为暗房加印）、《Trolley Odyssey》等——硬光切开市井烟尘，人是几何舞台上的一粒剪影；斩获约 280 项国际沙龙奖。
- 一句话 DNA：对角光影大三角＋一粒孤独剪影——光与影各执一角的方画幅几何。
- 温度与性格：中性偏暖（银盐调）｜诗意、孤独、几何洁癖。
- 适用：光学与阴影、城市史、孤独心理学；不适用：热闹群像与彩色叙事。

## 二、复刻钥匙

1. 对角光影大三角＋方画幅（光与影各执一角，统治性对角线）。
2. 烟尘中的可见光束与暖银盐灰阶（黑白两极占 70%）。
3. 一粒孤独剪影做比例尺与点睛之点。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #111013 | ink black | 浓墨黑影域 |
| 主色 | #F0E9DA | warm paper white | 银盐暖白亮域 |
| 次色 | #7D7669 | smoke gray | 烟尘灰中间调 |
| 强调一 | #B5AC9C | warm silver | 暖银灰过渡 |
| 强调二 | #3B3733 | deep gray-brown | 深灰褐 |

- 规律：暖调黑白银盐灰阶；黑白两极占 70%，中间调被烟雾柔化；亮部像被光「漂」出来。

## 四、光线模型

- 模型：清晨/黄昏的低角度硬质定向光，光束因烟尘可见；单光源、大光比。
- 英文描述词：hard low-angle sunbeam through haze, single directional light, dramatic god-ray shafts。
- 调色名：warm-silver-gelatin。

## 五、质感与年代伪影

- 胶片颗粒 2 档（medium-format silver-gelatin grain）；烟雾与蒸汽常驻。
- 伪影：暗房加印的浓黑角（darkroom-burned corners）、银盐暖调。
- 做旧等级：暗房手工印相。

## 六、画幅与构图律

- 画幅：6×6 正方形（双反制式）。
- 铁律：对角线分割＋大面积负空间（留白 ≥50%）；孤独人物置于光带与影带交界。
- 楼梯、栏杆、棚架的重复线阵；俯拍楼梯/街道的图案化视角；单人剪影是几何的比例尺。

## 七、图形与材质语言

- 形状基元：大三角、线阵（楼梯、栏杆）、剪影点。
- 材质隐喻：烟=城市呼吸、光束=神迹、剪影=孤独。

## 八、媒介宣称

- mediumClaim：photograph, medium-format silver-gelatin print with warm tone。
- 表面处理：银盐相纸暖调，暗房手作。

## 九、字体图文

- 标题：思源宋体（老港报章标题）；正文：思源宋体。
- 图内文字政策：图像生成默认 no text；渲染层字幕置于影域，小而安静。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, 1950s Hong Kong street photograph in the style of Fan Ho, hard low sunbeam slicing through drifting smoke, monumental diagonal shadow dividing the square frame, warm-toned silver gelatin grayscale from ink black #111013 to warm paper white #F0E9DA, lone tiny silhouette walking through the triangle of light, geometric stairs and railings as abstract pattern, medium-format film grain, darkroom-burned corners, poetic solitude and quiet drama, generous negative space"
- 负面短语："no color, no flat even lighting, no crowded busy frame, no modern architecture, no digital cleanliness, no wide dynamic midtones, no horizontal boring composition, no motion blur, no high-key brightness, no text, no watermark"
- 色板行："Palette: ink black #111013, deep gray-brown #3B3733, smoke gray #7D7669, warm silver #B5AC9C, warm paper white #F0E9DA"
- 冲突禁词：color / flat lighting / crowded / modern architecture / high-key / digital clean。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：光轨等待派——power1.inOut 极缓，运动是人走进光带的那几步。
- 运镜纪律：镜头几乎不动，静帧凝视为主，等待光与人相遇。
- 入场：ent-mask-reveal 光束斜切入画，剪影自暗部走入光带；转场：trn-defocus-dissolve、trn-wipe-mask 对角线扫过。
- 烟雾 amb-float-drift 慢漂让光束呼吸。
- 禁忌：快速运镜、多主体齐动、彩色元素。

## 十二、禁止项与验收清单

- 禁止彩色；禁止无烟雾干净空气；禁止多人群像；禁止无对角线的稳妥构图。
- [ ] 1. 一条统治性对角线分割画面。
- [ ] 2. 光束在烟尘中可见成形。
- [ ] 3. 单人剪影作比例尺，无群像。
- [ ] 4. 黑白两极占 70%，暖银盐调。
- [ ] 5. 负空间 ≥50%，角部有暗房浓黑。
`,
    builtIn: true,
  },
  {
    id: 'cn-leiter-rain',
    name: '索尔·雷特雨窗',
    nameEn: 'Saul Leiter Rain Window',
    category: '摄影流派',
    description:
      '咖啡馆玻璃上的雨雾把街道融成了水彩，只有一把红伞是清醒的。过期胶片的灰褐底上一小块纯红作唯一清醒色，失焦前景占画四成以上，主体只露一角。含蓄、诗意、私密。',
    suitableFor: '感知与注意力、雨雪气象学、玻璃与光学、城市孤独症候、审美心理学',
    palette: {
      bg: '#B8B2A4',
      primary: '#4A4E58',
      secondary: '#8C8574',
      accent: ['#B5382E', '#5C6B66'],
    },
    fonts: { display: '思源宋体 Light（诗集扉页式细衬线）', body: '思源宋体 / Noto Serif SC' },
    mood: ['含蓄', '诗意', '私密', '抽象'],
    forbidden: [
      '禁止主体居中且完整露出（只许露一角）',
      '禁止全画面清晰（失焦前景层是身份证）',
      '禁止晴天（雨、雪、雾三选一）',
      '禁止红色点缀之外再添第二个高饱和色',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '雨滴滑落派：power1.out 缓慢滑移，节奏像玻璃上雨珠汇流',
      entranceStyle: '模糊聚焦（ent-blur-focus）雾中渐显 + 主体自画框边缘一角探入',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）玻璃层切换 + 遮挡擦除（trn-occlusion-wipe）行人肩膀扫过换景',
      notes: '镜头隔着玻璃层拍摄的静观感：前景失焦层 amb-float-drift 微漂，雨痕缓慢下滑；主体运动只在画框边缘一角发生；禁全画面清晰的运动镜头',
    },
    mediumClaim: 'photograph, expired 1950s color film shot through rain-streaked glass',
    texture: {
      heroTexture: '玻璃上的雨珠、雾气与霓虹倒影',
      secondary: ['过期胶片轻微色偏', '柔和双重反射'],
      grainLevel: 2,
      grainPromptWord: 'expired color-film grain with subtle cast',
      edgeQuality: '色彩边界被雨水融化，前景大面积失焦',
      agingLevel: 'expired film（过期柯达彩色片）',
    },
    lighting: {
      model: '阴雨天漫射光+橱窗暖光斑，一切光被玻璃和水汽二次柔化（overcast diffusion through wet glass, warm shop-window glow）',
      shadow: '低反差灰褐影调，无锐利阴影',
      gradeName: 'expired-rain-muted',
    },
    eraArtifacts: ['过期胶片色偏', '玻璃雨珠与雾气', '霓虹双重倒影'],
    promptKit: {
      styleSuffix:
        'cinematic still, 1950s New York color street photograph in the style of Saul Leiter, shot through a rain-streaked fogged window, layers of blurred glass and condensation dissolving the street into painterly color fields, muted expired-film palette of fog gray #B8B2A4, coat brown #8C8574, slate teal #5C6B66 and cream snow #D9CBB2 with one lucid red umbrella #B5382E, subject glimpsed at the frame edge behind soft obstructions, telephoto compression, gentle film grain and subtle color cast, quiet intimate poetry, abstract expressionist restraint',
      negativePrompt:
        'no sharp full-frame clarity, no centered subject, no vivid saturation overall, no sunny weather, no wide empty street, no HDR detail, no neon cyberpunk, no dramatic contrast, no cartoon outline, no text, no watermark',
      paletteLine:
        'Palette: fog glass gray #B8B2A4, coat brown #8C8574, slate teal #5C6B66, umbrella red #B5382E, cream snow #D9CBB2, blue-gray night #4A4E58',
      bannedWords: ['sharp clarity', 'centered subject', 'vivid saturation', 'sunny', 'HDR', 'dramatic contrast'],
    },
    rendering: {
      cssVars: {
        '--bg': '#B8B2A4',
        '--primary': '#4A4E58',
        '--secondary': '#8C8574',
        '--accent': '#B5382E',
        '--accent-2': '#5C6B66',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '含蓄而私密，像雨雾把街道融成水彩、只有一把红伞清醒',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'quiet intimate poetry, abstract expressionist restraint, glimpsed not shown',
    },
    temperature: {
      axis: 'warm',
      register: 'rainy-day-muted-warm',
      kelvinHint: 'overcast with warm shop-window pools',
      promptWords: 'gray-brown expired-film warmth with cream snow highlights',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'rain-streaked fogged glass',
      imperfection: 'raindrops, condensation, expired-film color cast, double reflections',
      promptWords: 'rain-streaked glass foreground, expired color-film grain with subtle cast',
    },
    referenceAnchors: [
      { term: 'expired 1950s color film through wet glass', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '过期胶片+隔窗拍摄锚会让前景 40% 失焦并压低饱和，清晰说明图解与本工艺互斥' },
      { term: 'Saul Leiter New York color street poetry', type: 'deceasedArtist', strength: 'secondary', legality: 'safe', contentLeak: '雷特锚会拖入红伞、咖啡馆窗与行人一角母题，非街头题材需声明场景' },
    ],
    lightingScript: {
      keySource: 'overcast sky refiltered by wet glass',
      direction: 'diffuse, with warm shop-window pools',
      quality: 'soft',
      fillAndShadow: 'low-contrast gray-brown tonality, no sharp shadows',
      rim: 'none, edges dissolved by condensation',
      atmosphere: 'rain, fog and window steam as permanent veils',
      contrastRatio: 'low 2:1 painterly flatness',
      promptLine: 'overcast diffusion through wet glass, warm shop-window glow, no sharp shadows',
    },
    feelLexicon: [
      { feel: '隔窗窥诗', channel: 'composition', promptPhrase: 'shot through rain-streaked fogged glass, defocused foreground claiming forty percent', avoidWords: ['sharp full-frame clarity'] },
      { feel: '一点清醒红', channel: 'color', promptPhrase: 'one lucid red umbrella inside muted gray-browns', avoidWords: ['vivid saturation overall'] },
      { feel: '主体一角', channel: 'composition', promptPhrase: 'subject glimpsed at the frame edge behind soft obstructions', avoidWords: ['centered subject'] },
    ],
    negativeDiscipline: [
      { avoid: 'full-frame sharpness', insteadSay: 'painterly blur layers with only a sliver in focus', severity: 'hard' },
      { avoid: 'centered storytelling composition', insteadSay: 'extreme off-center framing, subject cropped to a corner', severity: 'hard' },
      { avoid: 'overall vivid saturation', insteadSay: 'expired-film muted base with one pure red note', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：失焦雨窗前景 ≥40%、灰褐过期底、一点纯红、主体贴边一角、长焦压缩。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the wet-glass veils and single red note, change only the street glimpse。',
    design: `# DESIGN：索尔·雷特雨窗（cn-leiter-rain）v1.0

## 一、风格宣言

- 第一眼感觉：咖啡馆玻璃上的雨雾把街道融成了水彩，只有一把红伞是清醒的。
- 来源考证：Saul Leiter（1923-2013）1950 年代纽约彩色街拍先驱（远早于彩色摄影被艺术界接纳），常用过期柯达彩色片：《Postmen》《Red Umbrella》等隔着起雾玻璃、雨滴与蒸汽拍摄，画家出身（师承抽象表现主义氛围）让照片近乎色块绘画。
- 一句话 DNA：隔雨玻璃的失焦色块绘画——灰褐底上一点纯红，主体只露一角。
- 温度与性格：暖｜含蓄、诗意、私密。
- 适用：感知注意力、雨雪气象、审美心理；不适用：清晰说明性图解与高能叙事。

## 二、复刻钥匙

1. 隔雨玻璃的失焦前景占画 40% 以上（玻璃、雨滴、窗框、行人肩膀）。
2. 过期胶片灰褐底＋一点纯红（唯一清醒色）。
3. 主体贴边的极端偏置构图——只露一角，抽象优先于叙事。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #B8B2A4 | fog glass gray | 雾玻璃灰底 |
| 主色 | #4A4E58 | blue-gray night | 蓝灰夜深色 |
| 次色 | #8C8574 | coat brown | 旧呢大衣褐 |
| 强调一 | #B5382E | umbrella red | 红伞红（唯一清醒色） |
| 强调二 | #5C6B66 | slate teal | 青灰街影 |
| 辅助色 | #D9CBB2 | cream snow | 奶油雪亮部 |

- 规律：奶油雪 #D9CBB2 作亮部；过期胶片的低饱和灰褐底；色彩边界被雨水融化。

## 四、光线模型

- 模型：阴雨天漫射光＋橱窗暖光斑；一切光被玻璃和水汽二次柔化。
- 英文描述词：overcast diffusion through wet glass, warm shop-window glow, muted reflections。
- 调色名：expired-rain-muted。

## 五、质感与年代伪影

- 胶片颗粒 2 档（expired color-film grain with subtle cast）。
- 伪影：过期胶片色偏、玻璃雨珠与雾气、霓虹双重倒影。
- 做旧等级：过期柯达彩色片。

## 六、画幅与构图律

- 画幅：3:2 或纵向长条分栏式取景。
- 铁律：极端偏置——主体贴边缘甚至只占 10%；画面大部分是「障碍物」；抽象优先于叙事。
- 50-90mm 中长焦压缩；前景失焦障碍物占 40-70%；垂直线条（窗框、雨痕）切割画面成抽象分栏。

## 七、图形与材质语言

- 形状基元：纵向分栏、色块层、雨痕线。
- 材质隐喻：玻璃=距离、雨雾=遗忘、红伞=一次清醒。

## 八、媒介宣称

- mediumClaim：photograph, expired 1950s color film shot through rain-streaked glass。
- 表面处理：水汽柔化的多层反射面。

## 九、字体图文

- 标题：思源宋体 Light（诗集扉页细衬线）；正文：思源宋体。
- 图内文字政策：图像生成默认 no text；渲染层文字如诗行短句，贴边排布。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, 1950s New York color street photograph in the style of Saul Leiter, shot through a rain-streaked fogged window, layers of blurred glass and condensation dissolving the street into painterly color fields, muted expired-film palette of fog gray #B8B2A4, coat brown #8C8574, slate teal #5C6B66 and cream snow #D9CBB2 with one lucid red umbrella #B5382E, subject glimpsed at the frame edge behind soft obstructions, telephoto compression, gentle film grain and subtle color cast, quiet intimate poetry, abstract expressionist restraint"
- 负面短语："no sharp full-frame clarity, no centered subject, no vivid saturation overall, no sunny weather, no wide empty street, no HDR detail, no neon cyberpunk, no dramatic contrast, no cartoon outline, no text, no watermark"
- 色板行："Palette: fog glass gray #B8B2A4, coat brown #8C8574, slate teal #5C6B66, umbrella red #B5382E, cream snow #D9CBB2, blue-gray night #4A4E58"
- 冲突禁词：sharp clarity / centered subject / vivid saturation / sunny / HDR / dramatic contrast。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：雨滴滑落派——power1.out 缓慢滑移，节奏像玻璃上雨珠汇流。
- 运镜纪律：隔着玻璃层拍摄的静观感，镜头基本不动。
- 入场：ent-blur-focus 雾中渐显，主体自画框边缘一角探入；转场：trn-defocus-dissolve 玻璃层切换、trn-occlusion-wipe 行人肩膀扫过换景。
- 前景失焦层 amb-float-drift 微漂，雨痕缓慢下滑。
- 禁忌：全画面清晰的运动镜头、居中构图运动、快节奏。

## 十二、禁止项与验收清单

- 禁止主体居中完整露出；禁止全画面清晰；禁止晴天；禁止第二个高饱和色。
- [ ] 1. 失焦前景占画 ≥40%。
- [ ] 2. 主体贴边，只露一角。
- [ ] 3. 唯一高饱和色为一点纯红。
- [ ] 4. 天气为雨/雪/雾之一。
- [ ] 5. 色彩边界被水汽融化，近乎色块绘画。
`,
    builtIn: true,
  },
  {
    id: 'cn-moriyama-grain',
    name: '森山大道粗粒',
    nameEn: 'Moriyama Are-Bure-Boke',
    category: '摄影流派',
    description:
      '一条野狗在过曝的街上回头瞪你，颗粒粗得能听见城市的噪音。粗粒、晃动、失焦三件套，黑白两极互相吞噬中间调，倾斜框取与直闪炸白。冷硬、粗暴、焦躁而生猛。',
    suitableFor: '都市心理与应激、亚文化考古、感知混乱与噪声、摄影史、夜间经济',
    palette: {
      bg: '#050505',
      primary: '#F5F2EC',
      secondary: '#6E6A66',
      accent: ['#C4BFB8', '#2E2B29'],
    },
    fonts: { display: '思源黑体 Heavy（复印机海报式粗黑）', body: '思源黑体' },
    mood: ['粗暴', '焦躁', '生猛', '攻击性'],
    forbidden: [
      '禁止干净细腻的画质（颗粒必须粗到成为主角）',
      '禁止端正水平的构图',
      '禁止完整清晰的主体（晃动/失焦至少占其一）',
      '禁止情绪温和——必须有攻击性',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '街头突袭派：steps 硬步进与 power4.in 急闯，连拍式偶然节奏',
      entranceStyle: '冲击帧（ent-impact-frame）直闪式闯入 + 涂抹入场（ent-smear-in）晃动拖影',
      transitionStyle: '跳切（trn-jump-cut）连拍偶然性 + 闪白切（trn-flash-cut）直闪爆点',
      notes: '手持晃动极大化（amb-breathing 高频大幅）；画框歪斜、地平线失守是常态；emp-shake 震动强调；节奏如连拍快门，禁稳定禁优雅',
    },
    mediumClaim: 'photograph, pushed high-ISO black-and-white 35mm film',
    texture: {
      heroTexture: '推冲级暴力颗粒填满每个表面',
      secondary: ['印刷网点感与复印机反差', '湿路面与招牌的碎片化反光'],
      grainLevel: 3,
      grainPromptWord: 'violent pushed Tri-X grain, rough zine-print contrast',
      edgeQuality: '运动模糊与失焦让轮廓溶解，广角贴身透视倾斜',
      agingLevel: 'zine print（粗糙同人志印刷）',
    },
    lighting: {
      model: '街头现场光直接吞吃——路灯、闪光灯直闪、白昼过曝均可，无布光概念（raw available light, harsh direct on-camera flash）',
      shadow: '高光炸掉细节、暗部结成墨块，黑白两极互相吞噬',
      gradeName: 'are-bure-boke',
    },
    eraArtifacts: ['推冲粗颗粒', '直闪硬光', '复印机式高反差网点'],
    promptKit: {
      styleSuffix:
        'cinematic still, gritty Japanese street photograph in the style of Daido Moriyama, are-bure-boke aesthetic of grain blur and out-of-focus, violent high-contrast black and white with blown whites #F5F2EC and crushed blacks #050505, coarse pushed film grain filling every surface, tilted off-kilter framing, motion-blurred stray dog or lone figure glancing back, harsh direct flash or overexposed glare, wet asphalt and neon signage reduced to abstract shards, raw provocative energy, rough zine print texture',
      negativePrompt:
        'no color, no fine clean grain, no balanced midtones, no level horizon, no posed studio portrait, no soft beauty light, no symmetrical composition, no pristine sharpness, no pastel mood, no text, no watermark',
      paletteLine:
        'Palette: scorched black #050505, asphalt gray #2E2B29, mid noise gray #6E6A66, dirty white #C4BFB8, blown white #F5F2EC',
      bannedWords: ['color', 'clean grain', 'balanced midtones', 'level horizon', 'posed', 'pristine'],
    },
    rendering: {
      cssVars: {
        '--bg': '#050505',
        '--primary': '#F5F2EC',
        '--secondary': '#6E6A66',
        '--accent': '#C4BFB8',
        '--accent-2': '#2E2B29',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '粗暴而生猛，像野狗在过曝街头回头瞪你、颗粒吼出噪音',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'raw provocative energy, are-bure-boke aggression, city noise made visible',
    },
    temperature: {
      axis: 'cool',
      register: 'scorched-mono-cold',
      kelvinHint: 'colorless, flash-burned',
      promptWords: 'violent black-and-white poles devouring the midtones',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'rough zine newsprint',
      imperfection: 'violent pushed grain, motion blur, blown highlights, crushed blacks',
      promptWords: 'violent pushed Tri-X grain, rough zine-print contrast, blur and defocus',
    },
    referenceAnchors: [
      { term: 'pushed Tri-X high-contrast street film', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: '推冲 Tri-X 锚会让颗粒吞掉细节并炸掉高光，精致清晰诉求与本工艺互斥' },
      { term: 'Daido Moriyama are-bure-boke street snapshot', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '森山大道为在世摄影师，仅作 style-of 引用；锚会拖入野狗、新宿街角与歪斜抓拍母题' },
    ],
    lightingScript: {
      keySource: 'raw available light or direct on-camera flash',
      direction: 'wherever the street throws it',
      quality: 'hard',
      fillAndShadow: 'no lighting concept, whites blow out and blacks clot into ink',
      rim: 'flash halo on close subjects',
      atmosphere: 'urban glare and grime',
      contrastRatio: 'extreme poles, midtones starved',
      promptLine: 'raw available light, harsh direct flash, blown whites and crushed blacks',
    },
    feelLexicon: [
      { feel: '颗粒即颜色', channel: 'surface', promptPhrase: 'coarse grain filling every surface as the loudest pigment', avoidWords: ['fine clean grain'] },
      { feel: '歪斜抓拍', channel: 'composition', promptPhrase: 'tilted off-kilter framing, horizon abandoned mid-stride', avoidWords: ['level horizon', 'posed'] },
      { feel: '回头一瞪', channel: 'combo', promptPhrase: 'motion-blurred stray figure glancing back at the lens', avoidWords: ['soft beauty light'] },
    ],
    negativeDiscipline: [
      { avoid: 'balanced midtones', insteadSay: 'black and white poles devouring the middle', severity: 'hard' },
      { avoid: 'pristine sharpness', insteadSay: 'grain, blur and defocus as the three sacred tools', severity: 'hard' },
      { avoid: 'level polite framing', insteadSay: 'tilted aggressive snapshots torn from the street', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：暴力粗颗粒、黑白两极吞中间调、歪斜框取、晃动或失焦至少其一。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the are-bure-boke violence and grain, change only the street prey。',
    design: `# DESIGN：森山大道粗粒（cn-moriyama-grain）v1.0

## 一、风格宣言

- 第一眼感觉：一条野狗在过曝的街上回头瞪你，颗粒粗得能听见城市的噪音。
- 来源考证：森山大道自 1968 年《Provoke》杂志时期确立的「アレ・ブレ・ボケ」（粗粒、晃动、失焦）美学：紧凑相机抓拍的新宿街头，《野犬》（1971）成为图腾；与中平卓马等人以「挑衅」姿态砸碎了体面摄影的语法。荒木经惟的高反差私摄影属同一谱系，本条以森山为锚。
- 一句话 DNA：粗粒晃动失焦三件套——颗粒本身是最大的「颜色」，攻击性是气质底色。
- 温度与性格：冷硬｜粗暴、焦躁、生猛。
- 适用：都市应激、亚文化考古、噪声感知；不适用：优雅精致与治愈系。

## 二、复刻钥匙

1. 推冲级暴力颗粒＋黑白两极吞噬中间调（高光炸掉、暗部结墨）。
2. 倾斜晃动失焦三件套——画框歪斜、地平线失守。
3. 直闪或炸白的现场光，连拍式偶然性框取。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #050505 | scorched black | 焦黑墨块 |
| 主色 | #F5F2EC | blown white | 炸白高光 |
| 次色 | #6E6A66 | mid noise gray | 中灰噪 |
| 强调一 | #C4BFB8 | dirty white | 脏白 |
| 强调二 | #2E2B29 | asphalt gray | 沥青灰 |

- 规律：黑白两极互相吞噬、中间调稀薄；颗粒本身是最大的「颜色」。

## 四、光线模型

- 模型：街头现场光直接吞吃——路灯、闪光灯直闪、白昼过曝均可；无布光概念。
- 英文描述词：raw available light, harsh direct on-camera flash, overexposed daylight glare。
- 调色名：are-bure-boke。

## 五、质感与年代伪影

- 胶片颗粒 3 档（violent pushed Tri-X grain）——高感黑白推冲的暴力颗粒。
- 伪影：印刷网点感、复印机般的反差、直闪硬光。
- 做旧等级：粗糙同人志印刷（zine print）。

## 六、画幅与构图律

- 画幅：3:2，但画框歪斜是常态。
- 铁律：倾斜、裁切生硬、主体压边或怼脸；负空间被噪点填满；连拍式的偶然性框取。
- 广角贴身抓拍的倾斜透视；电线杆、招牌、湿路面的碎片化切割；地平线失守。

## 七、图形与材质语言

- 形状基元：碎片化切割、溶解轮廓、噪点场。
- 材质隐喻：颗粒=城市噪音、炸白=应激、墨块=夜。

## 八、媒介宣称

- mediumClaim：photograph, pushed high-ISO black-and-white 35mm film。
- 表面处理：粗糙印刷质感，反差如复印机。

## 九、字体图文

- 标题：思源黑体 Heavy（复印机海报粗黑）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层文字可高反差粗黑压边。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, gritty Japanese street photograph in the style of Daido Moriyama, are-bure-boke aesthetic of grain blur and out-of-focus, violent high-contrast black and white with blown whites #F5F2EC and crushed blacks #050505, coarse pushed film grain filling every surface, tilted off-kilter framing, motion-blurred stray dog or lone figure glancing back, harsh direct flash or overexposed glare, wet asphalt and neon signage reduced to abstract shards, raw provocative energy, rough zine print texture"
- 负面短语："no color, no fine clean grain, no balanced midtones, no level horizon, no posed studio portrait, no soft beauty light, no symmetrical composition, no pristine sharpness, no pastel mood, no text, no watermark"
- 色板行："Palette: scorched black #050505, asphalt gray #2E2B29, mid noise gray #6E6A66, dirty white #C4BFB8, blown white #F5F2EC"
- 冲突禁词：color / clean grain / balanced midtones / level horizon / posed / pristine。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：街头突袭派——steps 硬步进与 power4.in 急闯，连拍式偶然节奏。
- 运镜纪律：手持晃动极大化（amb-breathing 高频大幅）；画框歪斜、地平线失守是常态。
- 入场：ent-impact-frame 直闪式闯入、ent-smear-in 晃动拖影；强调：emp-shake；转场：trn-jump-cut 连拍偶然性、trn-flash-cut 直闪爆点。
- 节奏如连拍快门。
- 禁忌：稳定、优雅、对称、平滑叠化。

## 十二、禁止项与验收清单

- 禁止干净细腻画质；禁止端正水平构图；禁止完整清晰主体；禁止情绪温和。
- [ ] 1. 颗粒粗到成为画面主角。
- [ ] 2. 画框倾斜，地平线失守。
- [ ] 3. 晃动或失焦至少占其一。
- [ ] 4. 高光炸白、暗部结墨，中间调稀薄。
- [ ] 5. 整体气质带攻击性，不温和。
`,
    builtIn: true,
  },
  {
    id: 'cn-kawauchi-airy',
    name: '川内伦子空气感',
    nameEn: 'Kawauchi Airy Light',
    category: '摄影流派',
    description:
      '世界像被牛奶泡过、被晨光漂白，一只手心里的光比太阳还亮。全画面高明度低饱和，白色分七种温度，阴影透明发青，没有真正的黑。暖、轻盈、易碎而慈悲。',
    suitableFor: '生命周期、微观日常科学、光与视觉、母婴与发育、正念与感官',
    palette: {
      bg: '#F4F1EA',
      primary: '#8C93A1',
      secondary: '#E9DFD6',
      accent: ['#E8C9C4', '#CDD8DC'],
    },
    fonts: { display: '思源宋体 Light（俳句诗集式极细衬线）', body: '思源宋体 Light / Noto Serif SC' },
    mood: ['轻盈', '易碎', '慈悲', '高调'],
    forbidden: [
      '禁止出现真正的黑与重阴影（影子必须透明）',
      '禁止饱和度超过 40% 的色块',
      '禁止宏大场面（只拍手边 1 米内的世界）',
      '禁止锐利硬边——一切轮廓被光晕吃掉一点',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '呼吸微光派：power1.inOut 极轻缓动，运动幅度小如睫毛颤动',
      entranceStyle: '模糊聚焦（ent-blur-focus）光晕中渐显 + 柔和上浮（ent-rise 轻量版）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）过曝白场转场 + 间（trn-ma-beat）留白呼吸',
      notes: '转场可经过一瞬过曝白场（白即留白）；微物挂 amb-breathing 极轻呼吸；光斑 amb-glow-pulse 缓慢明灭；一切运动轻到几乎察觉不到',
    },
    mediumClaim: 'photograph, overexposed 120 color-negative film in square format',
    texture: {
      heroTexture: '120 彩负细颗粒与轻微光晕 halation',
      secondary: ['逆光镜头眩光柔斑'],
      grainLevel: 1,
      grainPromptWord: 'fine 120 color-negative grain, soft halation bloom',
      edgeQuality: '边缘光晕柔化轮廓，线条纤细近乎消失',
      agingLevel: 'none（永远是清晨刚醒的新）',
    },
    lighting: {
      model: '顺逆皆过曝半档至一档的自然光，逆光为王——光源常直接入画成白洞（overexposed backlit natural light, milky high-key luminance）',
      shadow: '阴影透明发青，没有真正的黑',
      gradeName: 'milky-high-key',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, Japanese airy film photograph in the style of Rinko Kawauchi, overexposed high-key natural light washing the frame in milky white #F4F1EA, tender pastel palette of pale pink #E8C9C4, water cyan #CDD8DC and sprout green #B9C7AE with translucent bluish shadows, 6x6 square format close-up of a small everyday miracle, backlit with soft halation bloom and gentle sun flare, fine 120 film grain, fragile fleeting stillness, quiet reverence for ordinary life, no true black anywhere',
      negativePrompt:
        'no dark moody shadows, no high contrast, no saturated bold colors, no black clothing dominance, no urban grit, no sharp clinical lighting, no wide epic landscape, no HDR, no vignette, no text, no watermark',
      paletteLine:
        'Palette: milk white #F4F1EA, rice-powder skin #E9DFD6, water cyan #CDD8DC, cherry-salt pink #E8C9C4, sprout green #B9C7AE, shadow blue-gray #8C93A1',
      bannedWords: ['dark moody', 'high contrast', 'saturated bold', 'urban grit', 'HDR', 'vignette'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4F1EA',
        '--primary': '#8C93A1',
        '--secondary': '#E9DFD6',
        '--accent': '#E8C9C4',
        '--accent-2': '#CDD8DC',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '轻盈而易碎，像被牛奶泡过、被晨光漂白的一米日常',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'fragile fleeting stillness, quiet reverence for ordinary life, milky luminance',
    },
    temperature: {
      axis: 'warm',
      register: 'morning-milk-warm',
      kelvinHint: 'overexposed soft daylight',
      promptWords: 'milk-white high key with cherry-salt pink and water cyan whispers',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'breath-soft 120 film',
      imperfection: 'halation bloom around light sources, fine 120 grain',
      promptWords: 'soft halation bloom, gentle sun flare, fine 120 film grain',
    },
    referenceAnchors: [
      { term: '6x6 overexposed high-key color film', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '过曝方画幅锚会把明度推 ≥75% 并消灭真黑，高反差戏剧诉求与本工艺互斥' },
      { term: 'Rinko Kawauchi airy everyday photography', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '川内伦子为在世摄影师，仅作 style-of 引用；锚会拖入手心、水滴、花火等微物母题' },
    ],
    lightingScript: {
      keySource: 'backlit natural light, sun often entering frame',
      direction: 'backlit as the rule',
      quality: 'soft',
      fillAndShadow: 'overexposed half to one stop, shadows translucent bluish, no true black',
      rim: 'halation bloom instead of rim line',
      atmosphere: 'morning air washed white',
      contrastRatio: 'very low, whites layered in seven temperatures',
      promptLine: 'overexposed backlit natural light, milky high-key luminance, sun flare entering frame',
    },
    feelLexicon: [
      { feel: '日常神性', channel: 'composition', promptPhrase: 'a small everyday miracle seen within one meter of the hand', avoidWords: ['wide epic landscape'] },
      { feel: '七种白', channel: 'color', promptPhrase: 'whites layered in seven gentle temperatures from milk to rice powder', avoidWords: ['saturated bold colors'] },
      { feel: '透明青影', channel: 'light', promptPhrase: 'translucent bluish shadows with no true black anywhere', avoidWords: ['dark moody shadows'] },
    ],
    negativeDiscipline: [
      { avoid: 'true black anywhere', insteadSay: 'deepest tone stops at translucent blue-gray', severity: 'hard' },
      { avoid: 'high contrast drama', insteadSay: 'milky overexposed high key with whispering tones', severity: 'hard' },
      { avoid: 'epic wide scenery', insteadSay: 'square close-up of the world within one meter', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：过曝奶白高调、明度 ≥75%、透明青影无真黑、方画幅微物特写、逆光光晕。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the milky high key and airy shadows, change only the small miracle。',
    design: `# DESIGN：川内伦子空气感（cn-kawauchi-airy）v1.0

## 一、风格宣言

- 第一眼感觉：世界像被牛奶泡过、被晨光漂白，一只手心里的光比太阳还亮。
- 来源考证：川内伦子（Rinko Kawauchi）以 6×6 双反（Rolleiflex）拍摄的《うたたね》《花火》（2001，木村伊兵卫奖）与《Illuminance》（2011）：日常微物的过曝高调、奶白光线与生命瞬间——被国际评论称为「日常的神性」；日系「空气感」写真调的最高锚点。
- 一句话 DNA：过曝半档的奶白高调与七种白——日常微物的神性微光。
- 温度与性格：暖｜轻盈、易碎、慈悲。
- 适用：生命周期、微观日常、正念感官；不适用：宏大叙事与高反差戏剧。

## 二、复刻钥匙

1. 过曝半档的奶白高调与七种白（明度 ≥75%，白色分七种温度）。
2. 逆光光晕 halation 与入画光源（光源常直接入画成白洞）。
3. 方画幅微物特写＋透明青影——只拍手边 1 米内的世界。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F4F1EA | milk white | 奶白基调 |
| 主色 | #8C93A1 | shadow blue-gray | 影青灰（最深色） |
| 次色 | #E9DFD6 | rice-powder skin | 米粉肤 |
| 强调一 | #E8C9C4 | cherry-salt pink | 樱盐粉 |
| 强调二 | #CDD8DC | water cyan | 苍青水色 |
| 辅助色 | #B9C7AE | sprout green | 嫩芽绿生命色 |

- 规律：嫩芽绿 #B9C7AE 作生命色；全画面高明度低饱和（明度 ≥75%）；阴影透明发青；没有真正的黑。

## 四、光线模型

- 模型：顺逆皆过曝半档至一档的自然光，逆光为王——光源常直接入画成白洞。
- 英文描述词：overexposed backlit natural light, milky high-key luminance, sun flare entering frame。
- 调色名：milky-high-key。

## 五、质感与年代伪影

- 胶片颗粒 1 档（fine 120 color-negative grain）；轻微光晕 halation。
- 伪影：逆光下的镜头眩光柔斑（delicate lens flare petals）。
- 做旧等级：无——永远是清晨刚醒的新。

## 六、画幅与构图律

- 画幅：6×6 正方形。
- 铁律：中心或微偏置的单一微物；大面积留白（过曝的白即留白）；俯视手心/桌面/水面的私密视角。
- 微距或近景的浅景深，边缘光晕柔化轮廓；成对意象（生与死、大与小）可跨帧呼应。

## 七、图形与材质语言

- 形状基元：微物（水珠、飞虫、掌心、碗沿）、光斑圆。
- 材质隐喻：白=呼吸、光晕=神性、青影=易碎。

## 八、媒介宣称

- mediumClaim：photograph, overexposed 120 color-negative film in square format。
- 表面处理：奶白柔雾，轮廓被光吃掉一点。

## 九、字体图文

- 标题：思源宋体 Light（俳句诗集极细衬线）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；渲染层文字极小极轻，如呼吸间的低语。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Japanese airy film photograph in the style of Rinko Kawauchi, overexposed high-key natural light washing the frame in milky white #F4F1EA, tender pastel palette of pale pink #E8C9C4, water cyan #CDD8DC and sprout green #B9C7AE with translucent bluish shadows, 6x6 square format close-up of a small everyday miracle, backlit with soft halation bloom and gentle sun flare, fine 120 film grain, fragile fleeting stillness, quiet reverence for ordinary life, no true black anywhere"
- 负面短语："no dark moody shadows, no high contrast, no saturated bold colors, no black clothing dominance, no urban grit, no sharp clinical lighting, no wide epic landscape, no HDR, no vignette, no text, no watermark"
- 色板行："Palette: milk white #F4F1EA, rice-powder skin #E9DFD6, water cyan #CDD8DC, cherry-salt pink #E8C9C4, sprout green #B9C7AE, shadow blue-gray #8C93A1"
- 冲突禁词：dark moody / high contrast / saturated bold / urban grit / HDR / vignette。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：呼吸微光派——power1.inOut 极轻缓动，运动幅度小如睫毛颤动。
- 运镜纪律：一切运动轻到几乎察觉不到；转场可经过一瞬过曝白场（白即留白）。
- 入场：ent-blur-focus 光晕中渐显、ent-rise 轻量上浮；转场：trn-defocus-dissolve 白场转场、trn-ma-beat 留白呼吸。
- 微物挂 amb-breathing 极轻呼吸；光斑 amb-glow-pulse 缓慢明灭。
- 禁忌：快切、重音、大幅位移、暗场转场。

## 十二、禁止项与验收清单

- 禁止真正的黑与重阴影；禁止饱和度超 40% 色块；禁止宏大场面；禁止锐利硬边。
- [ ] 1. 全画面明度 ≥75%，无真黑。
- [ ] 2. 阴影透明发青。
- [ ] 3. 主体为 1 米内日常微物。
- [ ] 4. 逆光光晕/入画光源存在。
- [ ] 5. 轮廓被光晕轻微溶解，无硬边。
`,
    builtIn: true,
  },
  {
    id: 'cn-bbc-wildlife',
    name: 'BBC 自然史长焦',
    nameEn: 'BBC Natural History',
    category: '摄影流派',
    description:
      '金色草原上一头雪豹回眸，毛发边缘燃着一圈太阳——庄严得像地球在自我介绍。超长焦压缩把背景融成色雾，魔法时刻逆光为主体镶金边，大地色系与晨雾体积光。暖、庄严、充满生命力。',
    suitableFor: '动物行为学、生态系统、演化、气候与栖息地、地球科学',
    palette: {
      bg: '#26261F',
      primary: '#C99A4B',
      secondary: '#3E6B5E',
      accent: ['#E8DFC8', '#9FBFD0'],
    },
    fonts: { display: '思源宋体 Medium（自然纪录片片头衬线）', body: '思源黑体 Light' },
    mood: ['庄严', '生命力', '共情', '金色'],
    forbidden: [
      '禁止人造物入画（围栏、道路、电线）',
      '禁止正午顶光平光（只在魔法时刻与晨雾中拍摄）',
      '禁止背景清晰（长焦浅景深是语法核心）',
      '禁止把动物萌化卡通化——庄严高于可爱',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '长焦追随派：power2.inOut 平滑跟摇，如陀螺仪稳定的野外长焦',
      entranceStyle: '模糊聚焦（ent-blur-focus）焦点从色雾里咬住主体 + 缓慢升起（ent-rise）晨雾揭示',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）奶油背景过渡 + 俯瞰大地纹理作章节喘息（cam-pull-back）',
      notes: '长焦跟摇追随动物行为的决定性一刻；无人机垂直俯瞰（cam-pull-back 高空版）做章节呼吸；晨雾 amb-float-drift 体积光漂移；禁快速剪辑',
    },
    mediumClaim: 'cinematic still, 4K wildlife cinematography with super-telephoto lens',
    texture: {
      heroTexture: '毛发/羽毛/水珠的微距级细节',
      secondary: ['晨雾体积光', '奶油化色雾背景'],
      grainLevel: 1,
      grainPromptWord: 'pristine 4K wildlife clarity, optional faint cinematic grain',
      edgeQuality: '主体动物锐利到睫毛，背景融成色雾',
      agingLevel: 'none（当代自然纪录片制式）',
    },
    lighting: {
      model: '黄金时刻低角度逆光/侧逆光，毛发金边轮廓；晨雾中的体积光（golden-hour backlight, glowing fur rim light）',
      shadow: '大地色系阴影自然沉稳，天空水面负责冷色平衡',
      gradeName: 'golden-hour-natural',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, BBC Planet Earth wildlife cinematography, 600mm super-telephoto compression with creamy defocused savanna background, golden-hour backlight igniting a rim of light around fur, natural palette of grassland gold #C99A4B, earth brown #7A5A38, deep jungle green #3E6B5E and dawn mist cyan #9FBFD0, animal subject razor-sharp at feather-level detail, volumetric morning mist, low horizon with generous negative space along the gaze, pristine documentary clarity, reverent life-affirming grandeur',
      negativePrompt:
        'no cartoon animals, no oversaturated HDR, no zoo fences or human elements, no harsh midday light, no wide-angle distortion on wildlife, no motion blur smear, no gloomy horror grading, no fantasy glow, no cluttered composition, no text, no watermark',
      paletteLine:
        'Palette: grassland gold #C99A4B, earth brown #7A5A38, deep jungle green #3E6B5E, dawn mist cyan #9FBFD0, backlit cream gold #E8DFC8, forest shadow #26261F',
      bannedWords: ['cartoon', 'oversaturated HDR', 'zoo fences', 'midday light', 'fantasy glow', 'gloomy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#26261F',
        '--primary': '#C99A4B',
        '--secondary': '#3E6B5E',
        '--accent': '#E8DFC8',
        '--accent-2': '#9FBFD0',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '庄严而共情，像金色草原上雪豹回眸、毛发燃着一圈太阳',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'reverent life-affirming grandeur, pristine documentary clarity, breath-held patience',
    },
    temperature: {
      axis: 'warm',
      register: 'golden-hour-warm',
      kelvinHint: '3500K low sun',
      promptWords: 'grassland gold warmth balanced by dawn mist cyan',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'feather-and-fur micro detail',
      imperfection: 'none: pristine 4K clarity with volumetric mist',
      promptWords: 'feather-level sharpness on the subject, creamy defocused background, volumetric morning mist',
    },
    referenceAnchors: [
      { term: '600mm super-telephoto wildlife cinematography', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '超长焦锚会把背景融成色雾并压缩空间，广角环境叙事需换镜头声明' },
      { term: 'BBC Planet Earth natural history unit grade', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会拖入黄金时刻逆光与大地色系的纪录片调色习惯' },
    ],
    lightingScript: {
      keySource: 'golden-hour low sun',
      direction: 'backlit or three-quarter back',
      quality: 'soft',
      fillAndShadow: 'earth-tone natural shadows, sky and water carrying the cool balance',
      rim: 'glowing fur rim light as the soul of the frame',
      atmosphere: 'volumetric dawn mist',
      contrastRatio: 'medium 4:1 with luminous edges',
      promptLine: 'golden-hour backlight, glowing fur rim light, volumetric dawn mist',
    },
    feelLexicon: [
      { feel: '地球自述', channel: 'combo', promptPhrase: 'wild subject in majestic calm, framed like the planet introducing itself', avoidWords: ['cartoon animals', 'zoo fences'] },
      { feel: '长焦亲密', channel: 'composition', promptPhrase: 'telephoto compression granting intimacy without intrusion', avoidWords: ['wide-angle distortion on wildlife'] },
      { feel: '凝视留白', channel: 'composition', promptPhrase: 'low horizon with generous negative space along the animal gaze', avoidWords: ['cluttered composition'] },
    ],
    negativeDiscipline: [
      { avoid: 'harsh midday sun', insteadSay: 'golden-hour or dawn-mist light only', severity: 'hard' },
      { avoid: 'human elements in frame', insteadSay: 'pure habitat with no fences, roads or people', severity: 'hard' },
      { avoid: 'oversaturated HDR pop', insteadSay: 'natural earth-tone saturation with documentary restraint', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：超长焦压缩、奶油虚化背景、金边毛发轮廓、大地色系、主体睫毛级锐利。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the telephoto golden-hour grammar, change only the species and habitat。',
    design: `# DESIGN：BBC 自然史长焦（cn-bbc-wildlife）v1.0

## 一、风格宣言

- 第一眼感觉：金色草原上一头雪豹回眸，毛发边缘燃着一圈太阳——庄严得像地球在自我介绍。
- 来源考证：BBC 自然史部（NHU，布里斯托）在《Planet Earth II》（2016）《Blue Planet II》（2017）确立的当代野生动物摄影语法：超长焦浅景深＋魔法时刻逆光＋无人机上帝视角，4K HDR 调色让蓝地球成为全球共同视觉记忆；大卫·爱登堡的旁白是其听觉签名。
- 一句话 DNA：超长焦压缩＋金色逆光毛发轮廓——动物庄严如地球的自我介绍。
- 温度与性格：暖｜庄严、生命力、共情。
- 适用：动物行为、生态演化、气候栖息地；不适用：都市人文与人造物叙事。

## 二、复刻钥匙

1. 超长焦压缩＋奶油虚化背景（600mm+，背景融成色雾）。
2. 金色逆光毛发轮廓（rim light）——魔法时刻的灵魂。
3. 大地色系与晨雾体积光，主体锐利到睫毛。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #26261F | forest shadow | 密林影暗部 |
| 主色 | #C99A4B | grassland gold | 草原金骨架 |
| 次色 | #3E6B5E | deep jungle green | 丛林深绿 |
| 强调一 | #E8DFC8 | backlit cream gold | 逆光奶金轮廓 |
| 强调二 | #9FBFD0 | dawn mist cyan | 晨雾青平衡 |
| 辅助色 | #7A5A38 | earth brown | 大地褐骨架色 |

- 规律：大地褐 #7A5A38 作骨架色；魔法时刻的金色轮廓光是灵魂；饱和自然不艳俗。

## 四、光线模型

- 模型：黄金时刻低角度逆光/侧逆光，毛发金边轮廓；晨雾中的体积光。
- 英文描述词：golden-hour backlight, glowing fur rim light, volumetric dawn mist。
- 调色名：golden-hour-natural。

## 五、质感与年代伪影

- 颗粒 0-1 档（pristine 4K clarity，可加极轻胶片感）；毛发/羽毛/水珠的微距级细节。
- 做旧等级：无——当代自然纪录片制式。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9 或 2.39:1 纪录片宽幅。
- 铁律：主体于黄金分割点、视线方向留白；超浅景深奶油背景；地平线极低或被虚化。
- 行为瞬间（捕猎、哺育、迁徙）的决定性一刻；无人机垂直俯瞰时大地成抽象纹理，作章节喘息。

## 七、图形与材质语言

- 形状基元：动物轮廓金边、地平线、雾层。
- 材质隐喻：金边=生命之光、色雾=栖息地、晨雾=时间的开始。

## 八、媒介宣称

- mediumClaim：cinematic still, 4K wildlife cinematography with super-telephoto lens。
- 表面处理：自然通透，禁 HDR 光晕。

## 九、字体图文

- 标题：思源宋体 Medium（自然纪录片片头衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层字幕如纪录片下三分之一条，克制优雅。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, BBC Planet Earth wildlife cinematography, 600mm super-telephoto compression with creamy defocused savanna background, golden-hour backlight igniting a rim of light around fur, natural palette of grassland gold #C99A4B, earth brown #7A5A38, deep jungle green #3E6B5E and dawn mist cyan #9FBFD0, animal subject razor-sharp at feather-level detail, volumetric morning mist, low horizon with generous negative space along the gaze, pristine documentary clarity, reverent life-affirming grandeur"
- 负面短语："no cartoon animals, no oversaturated HDR, no zoo fences or human elements, no harsh midday light, no wide-angle distortion on wildlife, no motion blur smear, no gloomy horror grading, no fantasy glow, no cluttered composition, no text, no watermark"
- 色板行："Palette: grassland gold #C99A4B, earth brown #7A5A38, deep jungle green #3E6B5E, dawn mist cyan #9FBFD0, backlit cream gold #E8DFC8, forest shadow #26261F"
- 冲突禁词：cartoon / oversaturated HDR / zoo fences / midday light / fantasy glow / gloomy。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：长焦追随派——power2.inOut 平滑跟摇，如陀螺仪稳定的野外长焦。
- 运镜纪律：长焦跟摇追随动物行为的决定性一刻；无人机垂直俯瞰做章节呼吸。
- 入场：ent-blur-focus 焦点从色雾里咬住主体、ent-rise 晨雾揭示；转场：trn-defocus-dissolve 奶油背景过渡、cam-pull-back 高空章节喘息。
- 晨雾 amb-float-drift 体积光漂移。
- 禁忌：快速剪辑、广角怼脸、卡通弹性。

## 十二、禁止项与验收清单

- 禁止人造物入画；禁止正午顶光；禁止背景清晰；禁止动物萌化卡通化。
- [ ] 1. 主体锐利到毛发级，背景奶油化。
- [ ] 2. 金色逆光轮廓存在。
- [ ] 3. 无围栏、道路、电线等人造物。
- [ ] 4. 光为魔法时刻或晨雾，非正午平光。
- [ ] 5. 动物庄严，非卡通可爱化。
`,
    builtIn: true,
  },
  {
    id: 'cn-apollo-hasselblad',
    name: '阿波罗哈苏档案',
    nameEn: 'Apollo Hasselblad Archive',
    category: '摄影流派',
    description:
      '灰色荒漠上一件白色宇航服亮得像圣像，天空黑得没有一颗星，画面角落浮着小小的十字线。无大气的刀切黑影与纯黑天空，金色面罩是仅有的彩色事件。冷、孤绝、纪念碑式的档案感。',
    suitableFor: '航天史、月球地质、真空物理、影像考证与阴谋论辟谣、工程可靠性',
    palette: {
      bg: '#050505',
      primary: '#E8E6DF',
      secondary: '#8C8A85',
      accent: ['#C9A227', '#3E5C8C'],
    },
    fonts: { display: '思源黑体 Medium（NASA 工程标注式等宽气质）', body: '思源黑体 / MiSans' },
    mood: ['档案感', '孤绝', '纪念碑性', '真空'],
    forbidden: [
      '禁止天空出现星星或渐变（曝光物理决定纯黑）',
      '禁止柔和阴影（无大气=刀切黑影）',
      '禁止省略 Reseau 十字标线（档案身份证）',
      '禁止现代数字洁净感——必须像 NASA 档案馆扫描件',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '档案检视派：power2.inOut 克制短移，如在灯箱上审视底片',
      entranceStyle: '遮罩揭示（ent-mask-reveal）档案翻阅式亮相 + 静帧凝视',
      transitionStyle: '硬切（trn-hard-cut）如换底片 + 缓推（cam-push-in）逼近十字标线细节',
      notes: '静帧凝视为主——单帧照片本身即叙事；缓推逼近脚印/仪器细节（cam-push-in）；跨帧硬切如翻档案册；禁一切炫技运动',
    },
    mediumClaim: 'photograph, 70mm Hasselblad Ektachrome reversal film from NASA archive scan',
    texture: {
      heroTexture: '月壤粉状细腻反光与清晰脚印',
      secondary: ['档案扫描伪影', '5×5 Reseau 十字标线'],
      grainLevel: 2,
      grainPromptWord: 'Ektachrome reversal grain, archival scan artifacts',
      edgeQuality: '无大气散射的极锐边缘，地平线异常近',
      agingLevel: 'archival scan（NASA 档案馆扫描件）',
    },
    lighting: {
      model: '唯一光源是无遮拦的太阳——极硬直射光，阴影漆黑无补光（single unfiltered sunlight, razor-sharp pitch-black shadows）',
      shadow: '刀切漆黑阴影，仅月面反照微弱回填',
      gradeName: 'lunar-archive',
    },
    eraArtifacts: ['5×5 Reseau 十字标线（fiducials）', 'Ektachrome 反转片偏色', '档案扫描痕迹', '纯黑无星天空'],
    promptKit: {
      styleSuffix:
        'cinematic still, Apollo lunar surface photograph on 70mm Hasselblad with Kodak Ektachrome SO-368, square 6x6 frame with faint black reseau crosshair fiducials, gray powdery regolith under razor-sharp shadows, pitch-black starless sky, palette of space black #050505, moondust gray #8C8A85, suit white #E8E6DF, gold visor #C9A227 and a distant earth blue #3E5C8C, single harsh unfiltered sunlight with no atmospheric haze, archival NASA scan grain, monumental solitude of exploration, 1969 documentary authenticity',
      negativePrompt:
        'no stars in the sky, no atmospheric haze, no blue sky, no soft shadows, no lens flare, no CGI smoothness, no fantasy nebula, no color gradients in sky, no vegetation, no text, no watermark',
      paletteLine:
        'Palette: space black #050505, moondust gray #8C8A85, pale regolith #B5B3AC, suit white #E8E6DF, gold visor #C9A227, earth blue #3E5C8C',
      bannedWords: ['stars', 'atmospheric haze', 'blue sky', 'soft shadows', 'CGI', 'nebula'],
    },
    rendering: {
      cssVars: {
        '--bg': '#050505',
        '--primary': '#E8E6DF',
        '--secondary': '#8C8A85',
        '--accent': '#C9A227',
        '--accent-2': '#3E5C8C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '孤绝而纪念碑，像灰色荒漠上白宇航服亮成圣像、天黑得没有星',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'monumental solitude of exploration, archival authenticity, airless clarity',
    },
    temperature: {
      axis: 'cool',
      register: 'vacuum-cold',
      kelvinHint: 'unfiltered raw sunlight',
      promptWords: 'near-monochrome moondust grays under space black',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'powdery regolith and archival film',
      imperfection: 'Ektachrome reversal grain, archival scan marks, reseau crosshairs',
      promptWords: 'powdery regolith texture, archival NASA scan grain, faint reseau crosshair fiducials',
    },
    referenceAnchors: [
      { term: '70mm Hasselblad Ektachrome lunar photography', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: '阿波罗制式锚会强制纯黑无星天空与 5×5 十字标线，星空梦幻诉求与本制式互斥' },
      { term: 'NASA Apollo mission archive scan', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入宇航服、登月舱与脚印月壤母题，非航天题材需声明主体' },
    ],
    lightingScript: {
      keySource: 'the unfiltered sun, nothing else',
      direction: 'single hard direct beam',
      quality: 'hard',
      fillAndShadow: 'pitch-black razor shadows, only faint regolith bounce as fill',
      rim: 'none, vacuum permits no glow',
      atmosphere: 'zero atmosphere, zero haze',
      contrastRatio: 'extreme airless 10:1',
      promptLine: 'single unfiltered sunlight, razor-sharp pitch-black shadows, no atmospheric diffusion',
    },
    feelLexicon: [
      { feel: '无星纯黑', channel: 'light', promptPhrase: 'pitch-black starless sky from exposure physics', avoidWords: ['stars', 'nebula', 'blue sky'] },
      { feel: '档案十字', channel: 'surface', promptPhrase: 'faint black reseau crosshairs etched across the square frame', avoidWords: ['clean frameless render'] },
      { feel: '彩色事件', channel: 'color', promptPhrase: 'gold visor and one earth-blue dot as the only color events in gray regolith', avoidWords: ['color gradients in sky'] },
    ],
    negativeDiscipline: [
      { avoid: 'stars in the lunar sky', insteadSay: 'pitch-black starless sky, true to exposure physics', severity: 'hard' },
      { avoid: 'soft atmospheric shadows', insteadSay: 'razor-cut black shadows with no air to diffuse them', severity: 'hard' },
      { avoid: 'CGI smoothness', insteadSay: 'archival Ektachrome grain and scan artifacts', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：纯黑无星天空、刀切黑影、方画幅+Reseau 十字、灰阶月壤、金面罩/地球蓝唯一彩色。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the lunar archive physics and fiducials, change only the mission moment。',
    design: `# DESIGN：阿波罗哈苏档案（cn-apollo-hasselblad）v1.0

## 一、风格宣言

- 第一眼感觉：灰色荒漠上一件白色宇航服亮得像圣像，天空黑得没有一颗星，画面角落浮着小小的十字线。
- 来源考证：阿波罗计划月面摄影制式（1969-1972）：改装哈苏 500EL 70mm 数据相机＋Zeiss Biogon 60mm 镜头＋玻璃 Reseau 标定板（5×5 十字网格蚀刻入每帧），胶片为 Kodak Ektachrome MS SO-368 彩色反转片（ASA 64）；月面无大气导致纯黑天空与刀切阴影。这是化学胶片拍下的、有脚印的太空。
- 一句话 DNA：纯黑无星天空＋刀切黑影＋Reseau 十字——月面化学胶片的档案纪念碑。
- 温度与性格：冷｜档案感、孤绝、纪念碑性。
- 适用：航天史、月球地质、影像考证辟谣；不适用：梦幻星云与科幻渲染。

## 二、复刻钥匙

1. 纯黑无星天空＋刀切黑影（曝光物理与无大气所致）。
2. 5×5 十字标线与方画幅——档案身份证。
3. 灰阶月壤上唯一的金色面罩/地球蓝彩色事件。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #050505 | space black | 太空纯黑天空 |
| 主色 | #E8E6DF | suit white | 宇航服白圣像 |
| 次色 | #8C8A85 | moondust gray | 月壤灰 |
| 强调一 | #C9A227 | gold visor | 镀金面罩（彩色事件） |
| 强调二 | #3E5C8C | earth blue | 地球蓝点 |

- 规律：月尘浅灰 #B5B3AC 作亮部；整体近乎单色灰阶；金色面罩与国旗色是仅有的彩色事件。

## 四、光线模型

- 模型：唯一光源是无遮拦的太阳——极硬直射光，阴影漆黑无补光（仅月面反照微弱回填）。
- 英文描述词：single unfiltered sunlight, razor-sharp pitch-black shadows, no atmospheric diffusion。
- 调色名：lunar-archive。

## 五、质感与年代伪影

- 胶片颗粒 2 档（Ektachrome reversal grain）；月壤细腻反光、脚印清晰。
- 伪影：5×5 Reseau 十字标线（fiducials）、Ektachrome 偏色、档案扫描痕迹、纯黑无星天空。
- 做旧等级：NASA 档案馆扫描件。

## 六、画幅与构图律

- 画幅：6×6 正方形（哈苏制式）。
- 铁律：方画幅中心或水平三分；主体（宇航员/登月舱/仪器）如纪念碑独立于荒原；地平线水平；大面积黑色天空占上半。
- 60mm 镜头的诚实中焦透视；地平线异常近且弯曲感微弱、景物边缘极锐（无大气散射）；画面均匀分布 5×5 黑色十字标线。

## 七、图形与材质语言

- 形状基元：纪念碑式孤立主体、水平地平线、十字标线阵。
- 材质隐喻：月壤粉尘=亘古、脚印=在场证据、金面罩=太阳的镜子。

## 八、媒介宣称

- mediumClaim：photograph, 70mm Hasselblad Ektachrome reversal film from NASA archive scan。
- 表面处理：档案扫描件质感，禁现代数字洁净。

## 九、字体图文

- 标题：思源黑体 Medium（NASA 工程标注式等宽气质）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层可用档案编号式小字标注。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Apollo lunar surface photograph on 70mm Hasselblad with Kodak Ektachrome SO-368, square 6x6 frame with faint black reseau crosshair fiducials, gray powdery regolith under razor-sharp shadows, pitch-black starless sky, palette of space black #050505, moondust gray #8C8A85, suit white #E8E6DF, gold visor #C9A227 and a distant earth blue #3E5C8C, single harsh unfiltered sunlight with no atmospheric haze, archival NASA scan grain, monumental solitude of exploration, 1969 documentary authenticity"
- 负面短语："no stars in the sky, no atmospheric haze, no blue sky, no soft shadows, no lens flare, no CGI smoothness, no fantasy nebula, no color gradients in sky, no vegetation, no text, no watermark"
- 色板行："Palette: space black #050505, moondust gray #8C8A85, pale regolith #B5B3AC, suit white #E8E6DF, gold visor #C9A227, earth blue #3E5C8C"
- 冲突禁词：stars / atmospheric haze / blue sky / soft shadows / CGI / nebula。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：档案检视派——power2.inOut 克制短移，如在灯箱上审视底片。
- 运镜纪律：静帧凝视为主——单帧照片本身即叙事；缓推逼近脚印/仪器细节（cam-push-in）。
- 入场：ent-mask-reveal 档案翻阅式亮相；转场：trn-hard-cut 如换底片。
- 禁一切炫技运动——档案的庄重来自克制。
- 禁忌：漂移、弹性、光效动画、快切。

## 十二、禁止项与验收清单

- 禁止天空有星或渐变；禁止柔和阴影；禁止省略 Reseau 十字；禁止现代数字洁净感。
- [ ] 1. 天空纯黑，无星无渐变。
- [ ] 2. 阴影刀切漆黑，无大气柔化。
- [ ] 3. 5×5 十字标线均匀分布。
- [ ] 4. 方画幅，主体纪念碑式孤立。
- [ ] 5. 彩色仅金面罩/地球蓝等事件色。
`,
    builtIn: true,
  },
  {
    id: 'cn-newsreel',
    name: '老新闻胶片播报',
    nameEn: 'Vintage Newsreel',
    category: '摄影流派',
    description:
      '银幕闪了两下，划痕雨里一架螺旋桨飞机起飞——你确定这事真的发生过。偏暖黑白灰阶、多代拷贝粗颗粒、划痕尘点闪烁与片门抖动，4:3 学院画幅的会动的号外。历史感、急促、有公信力。',
    suitableFor: '科学史大事件、技术编年史、战时科技、公共卫生史、档案辟谣',
    palette: {
      bg: '#141210',
      primary: '#EFE8D8',
      secondary: '#8A8377',
      accent: ['#C9C2B2', '#4A453E'],
    },
    fonts: { display: '思源宋体 Heavy（片头字卡式大标题衬线）', body: '思源黑体' },
    mood: ['历史感', '急促', '公信力', '档案'],
    forbidden: [
      '禁止彩色与现代洁净画质',
      '禁止稳定顺滑（必须有闪烁与抖动的证据）',
      '禁止唯美布光（新闻片只求拍到）',
      '禁止划痕过度成「划痕壁纸」——磨损要像真的放映过两百场，而不是滤镜',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '放映机派：steps 逐格步进节奏，亮度微跳，节奏急促如号外',
      entranceStyle: '硬切直给（trn-hard-cut 思想）+ 字卡式亮相（ent-mask-reveal 快速版）',
      transitionStyle: '硬切（trn-hard-cut）接片闪帧 + 闪白切（trn-flash-cut）模拟接片跳光',
      notes: '每帧亮度微微跳动（flicker）与片门抖动 1-2px 常驻；三脚架平摇（cam-pan 快速版）或固定机位；剪辑急促、信息直给；可插「片头字卡」式构图',
    },
    mediumClaim: 'cinematic still, 1940s 35mm black-and-white newsreel print',
    texture: {
      heroTexture: '多代拷贝粗颗粒与放映磨损',
      secondary: ['竖向划痕与尘点毛发', '四角暗角'],
      grainLevel: 3,
      grainPromptWord: 'duplicated-print heavy grain',
      edgeQuality: '多代翻印让边缘略糊，景深大',
      agingLevel: 'projection-worn（真的放映过两百场）',
    },
    lighting: {
      model: '现场可用光直拍——白昼过曝、室内闪光粉生硬，无美学布光（raw newsreel available light, harsh press-flash interiors）',
      shadow: '反差中高但高光柔肩，偏暖硝酸片基灰阶',
      gradeName: 'nitrate-newsreel',
    },
    eraArtifacts: ['竖向划痕与尘点毛发', '帧闪烁（flicker）', '片门抖动（gate weave）', '四角暗角', '接片闪帧'],
    promptKit: {
      styleSuffix:
        'cinematic still, 1940s cinema newsreel frame on 35mm black-and-white stock, warm-toned grayscale from nitrate black #141210 to screen white #EFE8D8, heavy duplicated-print grain with vertical scratches, dust specks and frame flicker, slight gate weave and corner vignette, 4:3 academy ratio, raw available-light press coverage of a historic event, deep focus documentary framing, urgent authoritative March-of-Time atmosphere, authentic archival wear',
      negativePrompt:
        'no color, no modern digital sharpness, no shallow depth of field, no smooth stabilized look, no HDR, no clean pristine frame, no cinematic color grading, no anachronistic objects, no glamour lighting, no text, no watermark',
      paletteLine:
        'Palette: nitrate black #141210, deep gray-brown #4A453E, news gray #8A8377, screen gray-white #C9C2B2, old screen white #EFE8D8',
      bannedWords: ['color', 'digital sharpness', 'stabilized', 'HDR', 'pristine', 'glamour'],
    },
    rendering: {
      cssVars: {
        '--bg': '#141210',
        '--primary': '#EFE8D8',
        '--secondary': '#8A8377',
        '--accent': '#C9C2B2',
        '--accent-2': '#4A453E',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.3,
    },
    firstImpression: {
      oneLiner: '急促而可信，像银幕闪两下、划痕雨里起飞的螺旋桨飞机',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'urgent authoritative March-of-Time atmosphere, authentic archival wear, moving-headline urgency',
    },
    temperature: {
      axis: 'neutral',
      register: 'nitrate-warm-neutral',
      kelvinHint: 'warm-toned monochrome',
      promptWords: 'warm nitrate grayscale from soot black to old screen white',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'worn duplicated print',
      imperfection: 'vertical scratches, dust specks, flicker, gate weave, corner vignette',
      promptWords: 'heavy duplicated-print grain, vertical scratches and dust, frame flicker and gate weave',
    },
    referenceAnchors: [
      { term: '1940s 35mm black-and-white newsreel stock', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: '新闻片制式锚会强制 4:3 画幅与磨损四件套，洁净现代感诉求与本制式互斥' },
      { term: 'Movietone press coverage style', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入历史事件现场、人群与机械母题，需按题材声明年代道具' },
    ],
    lightingScript: {
      keySource: 'raw available light or press flash',
      direction: 'wherever the event happens',
      quality: 'hard',
      fillAndShadow: 'blown daylight, harsh interiors, no aesthetic lighting design',
      rim: 'none',
      atmosphere: 'projection-room dust and flicker',
      contrastRatio: 'medium-high with soft highlight shoulder',
      promptLine: 'raw newsreel available light, blown daylight, harsh press-flash interiors',
    },
    feelLexicon: [
      { feel: '磨损即公信', channel: 'surface', promptPhrase: 'scratches, dust and flicker earned from two hundred screenings', avoidWords: ['pristine clean frame'] },
      { feel: '拍到即胜利', channel: 'composition', promptPhrase: 'direct urgent framing that values the event over elegance', avoidWords: ['glamour lighting', 'staged pose'] },
      { feel: '会动的号外', channel: 'combo', promptPhrase: '4:3 academy frame with deep-focus press coverage energy', avoidWords: ['shallow depth of field'] },
    ],
    negativeDiscipline: [
      { avoid: 'modern digital sharpness', insteadSay: 'duplicated-print softness with heavy grain', severity: 'hard' },
      { avoid: 'stabilized smooth footage look', insteadSay: 'gate weave and flicker of a real projector', severity: 'hard' },
      { avoid: 'anachronistic objects', insteadSay: 'period-correct props and typography throughout', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：偏暖黑白、磨损四件套（划痕/尘点/闪烁/抖动）、4:3 画幅、直给构图。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the newsreel wear and academy ratio, change only the historic event。',
    design: `# DESIGN：老新闻胶片播报（cn-newsreel）v1.0

## 一、风格宣言

- 第一眼感觉：银幕闪了两下，划痕雨里一架螺旋桨飞机起飞——你确定这事真的发生过。
- 来源考证：1930-50 年代影院新闻片制式（Movietone、Pathé、《March of Time》）：35mm 黑白负片高速冲印、多代拷贝磨损——划痕、尘点、闪烁、片门抖动；4:3 学院画幅。这是「会动的号外」。
- 一句话 DNA：偏暖黑白＋多代拷贝磨损四件套——磨损即公信力。
- 温度与性格：中性｜历史感、急促、公信力。
- 适用：科学史大事件、技术编年史、档案辟谣；不适用：未来感与唯美抒情。

## 二、复刻钥匙

1. 偏暖黑白（硝酸片基泛黄）＋多代拷贝粗颗粒。
2. 划痕/尘点/闪烁/片门抖动四件套——磨损像真的放映过两百场。
3. 4:3 画幅与「拍到就是胜利」的直给构图。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #141210 | nitrate black | 硝酸片黑 |
| 主色 | #EFE8D8 | old screen white | 老银幕白 |
| 次色 | #8A8377 | news gray | 新闻灰中间调 |
| 强调一 | #C9C2B2 | screen gray-white | 银幕灰白 |
| 强调二 | #4A453E | deep gray-brown | 深灰褐 |

- 规律：偏暖的黑白灰阶；反差中高但高光柔肩；每帧亮度微微跳动（flicker）。

## 四、光线模型

- 模型：现场可用光直拍——白昼过曝、室内闪光粉生硬；无美学布光。
- 英文描述词：raw newsreel available light, blown daylight, harsh press-flash interiors。
- 调色名：nitrate-newsreel。

## 五、质感与年代伪影

- 颗粒 3 档（duplicated-print heavy grain）——多代拷贝粗颗粒。
- 伪影：竖向划痕、尘点毛发、帧闪烁、片门抖动 1-2px、四角暗角、接片闪帧。
- 做旧等级：真的放映过两百场，而非滤镜。

## 六、画幅与构图律

- 画幅：4:3 学院画幅（字幕安全区按 4:3 重算）。
- 铁律：事件中心直给；人群、机器、领袖挥手的中景全景；急促的信息性框取。
- 三脚架平摇或固定机位；景深大、构图求「拍到」而非「拍好」；可配「片头字卡」式构图（大标题占屏）。

## 七、图形与材质语言

- 形状基元：事件现场的直给框取、字卡版式。
- 材质隐喻：划痕=放映史、闪烁=时间距离、暗角=胶片证词。

## 八、媒介宣称

- mediumClaim：cinematic still, 1940s 35mm black-and-white newsreel print。
- 表面处理：多代翻印的边缘略糊。

## 九、字体图文

- 标题：思源宋体 Heavy（片头字卡大标题）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text（水印除外的字卡由渲染层做）；渲染层字卡可做黑底白字全屏卡。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, 1940s cinema newsreel frame on 35mm black-and-white stock, warm-toned grayscale from nitrate black #141210 to screen white #EFE8D8, heavy duplicated-print grain with vertical scratches, dust specks and frame flicker, slight gate weave and corner vignette, 4:3 academy ratio, raw available-light press coverage of a historic event, deep focus documentary framing, urgent authoritative March-of-Time atmosphere, authentic archival wear"
- 负面短语："no color, no modern digital sharpness, no shallow depth of field, no smooth stabilized look, no HDR, no clean pristine frame, no cinematic color grading, no anachronistic objects, no glamour lighting, no text, no watermark"
- 色板行："Palette: nitrate black #141210, deep gray-brown #4A453E, news gray #8A8377, screen gray-white #C9C2B2, old screen white #EFE8D8"
- 冲突禁词：color / digital sharpness / stabilized / HDR / pristine / glamour。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：放映机派——steps 逐格步进节奏，亮度微跳，节奏急促如号外。
- 运镜纪律：三脚架平摇（cam-pan 快速版）或固定机位；帧闪烁与片门抖动 1-2px 常驻。
- 入场：硬切直给、字卡式快速亮相（ent-mask-reveal 快速版）；转场：trn-hard-cut 接片闪帧、trn-flash-cut 模拟接片跳光。
- 剪辑急促、信息直给。
- 禁忌：平滑稳定、慢速唯美、现代转场特效。

## 十二、禁止项与验收清单

- 禁止彩色与现代洁净画质；禁止稳定顺滑；禁止唯美布光；禁止划痕过度成壁纸。
- [ ] 1. 偏暖黑白灰阶，无彩色。
- [ ] 2. 划痕/尘点/闪烁/抖动至少三样在场且不过度。
- [ ] 3. 4:3 画幅带四角暗角。
- [ ] 4. 构图直给，「拍到」优先。
- [ ] 5. 磨损自然，像真放映过而非滤镜。
`,
    builtIn: true,
  },
  {
    id: 'cn-super8-memory',
    name: '超八家庭胶片',
    nameEn: 'Super 8 Home Movie',
    category: '摄影流派',
    description:
      '谁家八十年代的夏天漏了光——橙红的傍晚、晃动的笑脸，像一段快要想不起来的梦。整体暖褪色，高光泛黄，品红橙光漏从画框边缘侵入，粗颗粒与手持歪斜。怀旧、私密、易逝。',
    suitableFor: '记忆与神经科学、童年发展、时间感知、家庭社会学、媒介考古',
    palette: {
      bg: '#3A2F28',
      primary: '#E8D9A8',
      secondary: '#6B8C7A',
      accent: ['#D97F3E', '#8C5A78'],
    },
    fonts: { display: '站酷快乐体 / 思源柔黑（家庭相册手写感）', body: '思源黑体 Light' },
    mood: ['怀旧', '私密', '易逝', '暖褪色'],
    forbidden: [
      '禁止画质清晰锐利（低解析柔边是本体）',
      '禁止冷调调色（记忆是暖的）',
      '禁止专业构图与稳定运镜（业余感即真诚）',
      '禁止光漏缺席——至少一条品红/橙条带',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '家庭手持派：不规则微晃与呼吸感变焦，业余的真诚节奏',
      entranceStyle: '涂抹入场（ent-smear-in）晃入画面 + 模糊聚焦（ent-blur-focus）呼吸对焦',
      transitionStyle: '闪白切（trn-flash-cut）模拟烧帧换段 + 跳切（trn-jump-cut）家庭剪辑感',
      notes: '手持晃动（amb-breathing 不规则化）与呼吸感变焦常驻；主体常怼近镜头挥手；空镜（草地、海浪、窗帘）承担情绪；18fps 的轻微卡顿感可用 steps 模拟',
    },
    mediumClaim: 'cinematic still, Kodachrome 40 Super 8 home movie frame',
    texture: {
      heroTexture: '8mm 大颗粒与尘点毛发',
      secondary: ['品红/橙光漏条带', '烧帧橙斑与齿孔抖动'],
      grainLevel: 3,
      grainPromptWord: 'coarse Super 8 grain',
      edgeQuality: '小画幅软镜头的低解析柔边，边缘失焦',
      agingLevel: 'faded home archive（两代人抽屉里的褪色）',
    },
    lighting: {
      model: '家用现场光——午后阳光过曝、室内钨丝灯偏橙，无布光（overexposed afternoon sun, warm tungsten interiors）',
      shadow: '暖影褐色，高光泛黄',
      gradeName: 'kodachrome-fade',
    },
    eraArtifacts: ['品红-橙光漏（light leak）', '尘点毛发', '烧帧橙斑', '齿孔抖动', '暗角柔边'],
    promptKit: {
      styleSuffix:
        'cinematic still, vintage Super 8 home movie frame on Kodachrome 40, warm faded palette of sunset orange #D97F3E, brick red #C25B45, yellowed cream #E8D9A8 and washed teal #6B8C7A, magenta-orange light leaks bleeding from the frame edge, coarse 8mm grain with dust and hair specks, soft low-resolution lens with vignetted corners, slightly tilted handheld framing, overexposed afternoon sunlight, 4:3 ratio, intimate nostalgic family-memory warmth, fragile analog imperfection',
      negativePrompt:
        'no digital sharpness, no cool blue grading, no stabilized professional framing, no clean modern colors, no HDR clarity, no cinematic anamorphic look, no neon, no gloomy horror tone, no perfect exposure, no text, no watermark',
      paletteLine:
        'Palette: sunset orange #D97F3E, faded brick red #C25B45, yellowed cream #E8D9A8, washed teal #6B8C7A, light-leak magenta #8C5A78, warm shadow brown #3A2F28',
      bannedWords: ['digital sharpness', 'cool blue', 'stabilized', 'HDR', 'anamorphic', 'perfect exposure'],
    },
    rendering: {
      cssVars: {
        '--bg': '#3A2F28',
        '--primary': '#E8D9A8',
        '--secondary': '#6B8C7A',
        '--accent': '#D97F3E',
        '--accent-2': '#8C5A78',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.3,
    },
    firstImpression: {
      oneLiner: '怀旧而易逝，像谁家八十年代漏了光的一段夏天',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'intimate family-memory warmth, fragile analog imperfection, half-remembered dream haze',
    },
    temperature: {
      axis: 'warm',
      register: 'faded-summer-warm',
      kelvinHint: 'overexposed afternoon sun',
      promptWords: 'sunset orange and yellowed cream fade with washed teal retreat',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'drawer-aged 8mm reel',
      imperfection: 'coarse grain, magenta-orange light leaks, dust and hair, sprocket judder',
      promptWords: 'coarse 8mm grain, magenta-orange light leaks, dust specks, vignetted soft corners',
    },
    referenceAnchors: [
      { term: 'Super 8 Kodachrome 40 home movie', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: '超八锚会带出业余手持歪斜与低解析柔镜，专业稳定构图诉求与本制式互斥' },
      { term: '1980s family archive footage', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入生日、海滩、挥手怼镜头的家庭母题' },
    ],
    lightingScript: {
      keySource: 'amateur available light',
      direction: 'afternoon sun or bare tungsten bulbs',
      quality: 'hard',
      fillAndShadow: 'overexposed highlights, warm brown shadows, exposure never perfect',
      rim: 'accidental sun flare',
      atmosphere: 'summer afternoon dust motes',
      contrastRatio: 'uncontrolled, drifting with the reel',
      promptLine: 'overexposed afternoon sun, warm tungsten interiors, amateur available light',
    },
    feelLexicon: [
      { feel: '记忆褪色', channel: 'color', promptPhrase: 'reds and yellows stepping forward while blues fade to gray', avoidWords: ['clean modern colors', 'cool blue grading'] },
      { feel: '漏光条带', channel: 'surface', promptPhrase: 'magenta-orange light leaks bleeding from the frame edge', avoidWords: ['perfect exposure'] },
      { feel: '业余真诚', channel: 'composition', promptPhrase: 'slightly tilted handheld framing, subject waving too close to the lens', avoidWords: ['stabilized professional framing'] },
    ],
    negativeDiscipline: [
      { avoid: 'digital sharpness', insteadSay: 'soft low-resolution 8mm lens rendering', severity: 'hard' },
      { avoid: 'professional stabilized composition', insteadSay: 'amateur tilt and handheld sway of family footage', severity: 'hard' },
      { avoid: 'cool blue color grading', insteadSay: 'warm faded Kodachrome cast throughout', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：暖褪色 Kodachrome 偏色、粗颗粒+光漏+尘点、手持歪斜、4:3 画幅暗角。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the super-8 fade and light leaks, change only the family moment。',
    design: `# DESIGN：超八家庭胶片（cn-super8-memory）v1.0

## 一、风格宣言

- 第一眼感觉：谁家八十年代的夏天漏了光——橙红的傍晚、晃动的笑脸，像一段快要想不起来的梦。
- 来源考证：柯达 1965 年推出的 Super 8 家用胶片系统（50 英尺暗盒、18fps）：Kodachrome 40 暖艳显色＋小画幅粗颗粒，承载了两代人的生日、海滩与圣诞；光漏、烧帧与手持晃动成为全球通用的「记忆质感」，被《super 8》（2011）等电影反复致敬。
- 一句话 DNA：暖褪色 Kodachrome 色偏＋光漏粗颗粒——业余的真诚即记忆本身。
- 温度与性格：暖｜怀旧、私密、易逝。
- 适用：记忆神经科学、童年发展、媒介考古；不适用：冷酷未来感与专业质感叙事。

## 二、复刻钥匙

1. 暖褪色 Kodachrome 色偏＋泛黄高光（红黄前移、蓝绿后退发灰）。
2. 粗颗粒＋光漏＋尘点毛发（至少一条品红/橙光漏条带）。
3. 手持歪斜的业余家庭框取——主体怼近挥手，地平线微歪。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #3A2F28 | warm shadow brown | 暖影褐 |
| 主色 | #E8D9A8 | yellowed cream | 泛黄奶油高光 |
| 次色 | #6B8C7A | washed teal | 褪色青绿 |
| 强调一 | #D97F3E | sunset orange | 落日橙 |
| 强调二 | #8C5A78 | light-leak magenta | 光漏品红 |
| 辅助色 | #C25B45 | brick red | 褪色砖红中间暖色 |

- 规律：褪色砖红 #C25B45 作中间暖色；整体暖褪色；光漏呈品红/橙色条带从画框边缘侵入。

## 四、光线模型

- 模型：家用现场光——午后阳光过曝、室内钨丝灯偏橙；无布光。
- 英文描述词：overexposed afternoon sun, warm tungsten interiors, amateur available light。
- 调色名：kodachrome-fade。

## 五、质感与年代伪影

- 颗粒 3 档（coarse Super 8 grain）——8mm 大颗粒＋尘点毛发。
- 伪影：品红-橙光漏、烧帧橙斑、齿孔抖动、暗角柔边。
- 做旧等级：两代人抽屉里的褪色。

## 六、画幅与构图律

- 画幅：4:3（字幕安全区按 4:3 重算）。
- 铁律：业余的真诚——主体居中、地平线微歪；怼脸特写与挥手；空镜（草地、海浪、窗帘）承担情绪。
- 小画幅软镜头低解析柔边；边缘失焦与呼吸感变焦。

## 七、图形与材质语言

- 形状基元：家庭场景的偶然框取、光漏条带。
- 材质隐喻：光漏=记忆漏光、颗粒=时间噪声、歪斜=真诚。

## 八、媒介宣称

- mediumClaim：cinematic still, Kodachrome 40 Super 8 home movie frame。
- 表面处理：低解析柔边，暖褪色。

## 九、字体图文

- 标题：站酷快乐体 / 思源柔黑（家庭相册手写感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层可做日期戳式小字（如 AUG 1984）。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, vintage Super 8 home movie frame on Kodachrome 40, warm faded palette of sunset orange #D97F3E, brick red #C25B45, yellowed cream #E8D9A8 and washed teal #6B8C7A, magenta-orange light leaks bleeding from the frame edge, coarse 8mm grain with dust and hair specks, soft low-resolution lens with vignetted corners, slightly tilted handheld framing, overexposed afternoon sunlight, 4:3 ratio, intimate nostalgic family-memory warmth, fragile analog imperfection"
- 负面短语："no digital sharpness, no cool blue grading, no stabilized professional framing, no clean modern colors, no HDR clarity, no cinematic anamorphic look, no neon, no gloomy horror tone, no perfect exposure, no text, no watermark"
- 色板行："Palette: sunset orange #D97F3E, faded brick red #C25B45, yellowed cream #E8D9A8, washed teal #6B8C7A, light-leak magenta #8C5A78, warm shadow brown #3A2F28"
- 冲突禁词：digital sharpness / cool blue / stabilized / HDR / anamorphic / perfect exposure。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：家庭手持派——不规则微晃与呼吸感变焦，业余的真诚节奏。
- 运镜纪律：手持晃动（amb-breathing 不规则化）常驻；18fps 轻微卡顿感可用 steps 模拟。
- 入场：ent-smear-in 晃入画面、ent-blur-focus 呼吸对焦；转场：trn-flash-cut 模拟烧帧换段、trn-jump-cut 家庭剪辑感。
- 主体常怼近镜头挥手；空镜承担情绪。
- 禁忌：专业稳定运镜、精确构图、冷调转场。

## 十二、禁止项与验收清单

- 禁止清晰锐利；禁止冷调调色；禁止专业构图稳定运镜；禁止光漏缺席。
- [ ] 1. 至少一条品红/橙光漏条带。
- [ ] 2. 暖褪色明显，高光泛黄。
- [ ] 3. 粗颗粒与尘点毛发可见。
- [ ] 4. 构图业余真诚，地平线微歪。
- [ ] 5. 低解析柔边与暗角在场。
`,
    builtIn: true,
  },
  {
    id: 'cn-edgerton-strobe',
    name: '频闪凝固瞬间',
    nameEn: 'Edgerton Strobe Instant',
    category: '摄影流派',
    description:
      '一滴牛奶在黑暗里炸成一顶完美的皇冠——原来一毫秒长这样。纯黑背景占七成，单次微秒频闪把液体冠冕与飞溅弧线钉死在胶片上，零运动模糊。中性、精确、充满实验室的惊奇。',
    suitableFor: '高速物理、流体力学、材料断裂、运动生物力学、摄影技术史',
    palette: {
      bg: '#08080A',
      primary: '#F2F0EB',
      secondary: '#D9D5CC',
      accent: ['#C42E2E', '#E8B83A'],
    },
    fonts: { display: '思源黑体 Medium（实验室仪表标注体）', body: '思源黑体 / MiSans' },
    mood: ['精确', '惊奇', '实验室感', '凝固'],
    forbidden: [
      '禁止运动模糊（哪怕一像素——冻结是宗教）',
      '禁止环境光与杂物背景（黑场即实验室）',
      '禁止与长曝光光轨混用（时间语法相反）',
      '禁止一屏多个事件——一次闪光只讲一个瞬间',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '顿帧冻结派：expo.in 极速逼近后 hit-stop 完全静止，动与停的极端对比',
      entranceStyle: '冲击帧（ent-impact-frame）闪光瞬间定格 + 黑场亮起',
      transitionStyle: '闪白切（trn-flash-cut）频闪节奏 + 硬切（trn-hard-cut）黑场归零',
      notes: '核心节奏是「黑场—一闪—凝固」：emp-hit-stop 是本命预设；可用连续频闪的等距多重曝光变体（一次跳跃分解为 12 个相位，cho-stagger-list 等距）；禁一切拖尾与缓动漂移',
    },
    mediumClaim: 'photograph, microsecond electronic strobe flash exposure',
    texture: {
      heroTexture: '液滴高光如玻璃珠、飞散碎屑颗粒清晰',
      secondary: ['科学记录级细腻表面'],
      grainLevel: 1,
      grainPromptWord: 'laboratory-clean detail',
      edgeQuality: '边缘冻结到微秒级锐利',
      agingLevel: 'none（实验室永远是现在时）',
    },
    lighting: {
      model: '单次微秒电子频闪——硬质定向、高光锐利，背景瞬间坠入全黑（single microsecond strobe flash, hard specular highlights）',
      shadow: '背景纯黑，零环境光污染',
      gradeName: 'strobe-lab-black',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, high-speed strobe photograph in the style of Harold Edgerton at MIT, a microsecond event frozen against pure laboratory black #08080A, milk-drop coronet or bullet-through-apple moment, glassy specular droplets lit by a single hard strobe flash, clean palette of strobe white #F2F0EB, milk ivory #D9D5CC, apple yellow #E8B83A and target red #C42E2E, razor-frozen splash physics with zero motion blur, minimalist centered composition with vast negative space, scientific wonder made visible, laboratory-grade clarity',
      negativePrompt:
        'no motion blur, no ambient room light, no cluttered background, no soft dreamy focus, no long-exposure light trails, no film grain heaviness, no moody cinematic grading, no cartoon splash, no lens flare, no text, no watermark',
      paletteLine:
        'Palette: laboratory black #08080A, strobe white #F2F0EB, milk ivory #D9D5CC, apple yellow #E8B83A, target red #C42E2E, cold steel blue #7A9EB5',
      bannedWords: ['motion blur', 'ambient light', 'cluttered', 'dreamy focus', 'light trails', 'moody'],
    },
    rendering: {
      cssVars: {
        '--bg': '#08080A',
        '--primary': '#F2F0EB',
        '--secondary': '#D9D5CC',
        '--accent': '#C42E2E',
        '--accent-2': '#E8B83A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '精确而惊奇，像一滴牛奶在黑暗里炸成完美皇冠',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'scientific wonder made visible, laboratory-grade clarity, a microsecond pinned still',
    },
    temperature: {
      axis: 'neutral',
      register: 'lab-neutral',
      kelvinHint: '5500K electronic strobe',
      promptWords: 'clean strobe white subject floating on laboratory black',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'glassy frozen liquid',
      imperfection: 'none: laboratory-clean detail',
      promptWords: 'glassy specular droplets, razor-frozen splash physics, laboratory-clean detail',
    },
    referenceAnchors: [
      { term: 'microsecond strobe flash photography', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '频闪锚会把背景坠入全黑并冻结一切运动，环境叙事与动感模糊诉求与本工艺互斥' },
      { term: 'Harold Edgerton MIT high-speed archive', type: 'deceasedArtist', strength: 'secondary', legality: 'safe', contentLeak: '埃杰顿锚会拖入牛奶皇冠、子弹穿苹果等标志性实验母题' },
    ],
    lightingScript: {
      keySource: 'single microsecond electronic strobe',
      direction: 'hard directional from one side',
      quality: 'hard',
      fillAndShadow: 'zero ambient light, background dropped to pure black',
      rim: 'specular glints on liquid edges',
      atmosphere: 'clean lab air, nothing suspended',
      contrastRatio: 'absolute subject-on-black',
      promptLine: 'single microsecond strobe flash, hard specular highlights, background dropped to pure black',
    },
    feelLexicon: [
      { feel: '切开时间', channel: 'combo', promptPhrase: 'a microsecond event frozen with zero motion blur', avoidWords: ['motion blur', 'long-exposure light trails'] },
      { feel: '一闪一事', channel: 'composition', promptPhrase: 'one event, one subject, centered in vast negative space', avoidWords: ['cluttered background'] },
      { feel: '玻璃珠高光', channel: 'surface', promptPhrase: 'droplets lit like glass beads by a single hard flash', avoidWords: ['soft dreamy focus'] },
    ],
    negativeDiscipline: [
      { avoid: 'motion blur', insteadSay: 'razor-frozen physics at microsecond exposure', severity: 'hard' },
      { avoid: 'ambient room light', insteadSay: 'pure black field lit only by the strobe', severity: 'hard' },
      { avoid: 'cluttered scene', insteadSay: 'minimalist centered subject with laboratory austerity', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：纯黑场 ≥70%、单次硬频闪、微秒冻结物理形态、一事件一主体中心构图。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the strobe-on-black physics, change only the experiment。',
    design: `# DESIGN：频闪凝固瞬间（cn-edgerton-strobe）v1.0

## 一、风格宣言

- 第一眼感觉：一滴牛奶在黑暗里炸成一顶完美的皇冠——原来一毫秒长这样。
- 来源考证：MIT 工程师 Harold "Doc" Edgerton 1930 年代发明电子频闪管（stroboscope）开创的微秒摄影：《Milk Drop Coronet》（牛奶皇冠，1957 彩色版）、子弹穿苹果《.30 Bullet Piercing an Apple》（1964）——纯黑背景上一次闪光把不可见的瞬间钉死在胶片上。它是「切开时间」，与长曝光光轨的「拉长时间」恰为反义。
- 一句话 DNA：黑场一闪——微秒冻结的物理瞬间，一次闪光只讲一个事件。
- 温度与性格：中性｜精确、惊奇、实验室感。
- 适用：高速物理、流体力学、材料断裂；不适用：情绪抒情与环境叙事。

## 二、复刻钥匙

1. 纯黑场＋单次硬频闪（背景占 70%，零环境光污染）。
2. 微秒冻结的液体/碎裂物理形态——冠冕最高点、子弹半穿的一刻。
3. 一事件一主体的极简中心构图，负空间巨大。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #08080A | laboratory black | 实验室纯黑场 |
| 主色 | #F2F0EB | strobe white | 频闪白高光 |
| 次色 | #D9D5CC | milk ivory | 牛奶乳白 |
| 强调一 | #C42E2E | target red | 靶纸红 |
| 强调二 | #E8B83A | apple yellow | 苹果黄 |

- 规律：冷钢蓝 #7A9EB5 作器械色；被摄体以原色般干净的色彩悬浮；一次闪光=零环境光。

## 四、光线模型

- 模型：单次微秒电子频闪——硬质定向、高光锐利、背景瞬间坠入全黑。
- 英文描述词：single microsecond strobe flash, hard specular highlights, background dropped to pure black。
- 调色名：strobe-lab-black。

## 五、质感与年代伪影

- 颗粒 1 档（laboratory-clean detail）；液滴高光如玻璃珠、飞散碎屑颗粒清晰。
- 做旧等级：无——实验室永远是现在时。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：4:5 或 1:1 的实验记录框。
- 铁律：黑场中心构图；事件发生的一刻（冠冕最高点、子弹半穿）；负空间巨大。
- 液体冠冕、飞溅弧线、冲击波纹的物理曲线是绝对主角；可用连续频闪的等距多重曝光变体。

## 七、图形与材质语言

- 形状基元：冠冕曲线、飞溅弧线、波纹环。
- 材质隐喻：玻璃珠高光=时间切片、黑场=未知、弧线=物理定律显形。

## 八、媒介宣称

- mediumClaim：photograph, microsecond electronic strobe flash exposure。
- 表面处理：镜面高光与冻结锐利。

## 九、字体图文

- 标题：思源黑体 Medium（实验室仪表标注体）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层可用毫秒计数式数据标注。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, high-speed strobe photograph in the style of Harold Edgerton at MIT, a microsecond event frozen against pure laboratory black #08080A, milk-drop coronet or bullet-through-apple moment, glassy specular droplets lit by a single hard strobe flash, clean palette of strobe white #F2F0EB, milk ivory #D9D5CC, apple yellow #E8B83A and target red #C42E2E, razor-frozen splash physics with zero motion blur, minimalist centered composition with vast negative space, scientific wonder made visible, laboratory-grade clarity"
- 负面短语："no motion blur, no ambient room light, no cluttered background, no soft dreamy focus, no long-exposure light trails, no film grain heaviness, no moody cinematic grading, no cartoon splash, no lens flare, no text, no watermark"
- 色板行："Palette: laboratory black #08080A, strobe white #F2F0EB, milk ivory #D9D5CC, apple yellow #E8B83A, target red #C42E2E, cold steel blue #7A9EB5"
- 冲突禁词：motion blur / ambient light / cluttered / dreamy focus / light trails / moody。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：顿帧冻结派——expo.in 极速逼近后 hit-stop 完全静止。
- 运镜纪律：核心节奏是「黑场—一闪—凝固」；emp-hit-stop 是本命预设。
- 入场：ent-impact-frame 闪光瞬间定格、黑场亮起；转场：trn-flash-cut 频闪节奏、trn-hard-cut 黑场归零。
- 连续频闪多重曝光变体：一次跳跃分解为 12 个相位（cho-stagger-list 等距）。
- 禁忌：拖尾、缓动漂移、环境光渐变、一屏多事件。

## 十二、禁止项与验收清单

- 禁止运动模糊；禁止环境光与杂物背景；禁止与长曝光光轨混用；禁止一屏多事件。
- [ ] 1. 零运动模糊，边缘微秒级锐利。
- [ ] 2. 背景纯黑占 ≥70%。
- [ ] 3. 一屏只有一个事件一个主体。
- [ ] 4. 液滴/碎屑高光如玻璃珠。
- [ ] 5. 构图极简居中，负空间巨大。
`,
    builtIn: true,
  },
  {
    id: 'cn-schlieren-flow',
    name: '纹影流场成像',
    nameEn: 'Schlieren Flow Imaging',
    category: '摄影流派',
    description:
      '一支蜡烛头顶升起了看得见的热浪，空气原来一直在流动，只是从没人给它拍过照。圆形光学视场里，剪影热源吐出丝绸状连续密度流，蓝-琥珀-红虹彩梯度显形。冷、神秘、精密的显形术。',
    suitableFor: '流体力学、声学与激波、传染病飞沫传播、热对流、光学原理',
    palette: {
      bg: '#0D0F14',
      primary: '#F2EFE8',
      secondary: '#8C9299',
      accent: ['#3E7FBF', '#E8A03A'],
    },
    fonts: { display: '思源黑体 Regular（光学实验室仪器刻度体）', body: '思源黑体 / MiSans' },
    mood: ['神秘', '精密', '显形术', '流动'],
    forbidden: [
      '禁止用烟雾替代密度梯度（纹影拍的是空气本身）',
      '禁止方形满幅构图（圆形视场是身份证）',
      '禁止流场断裂或卡通化漩涡（流体必须连续）',
      '禁止与热成像伪彩混淆（虹彩来自光学折射非温度映射）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '层流派：sine.inOut 连续如绸的流动，湍流段落细碎但永不断裂',
      entranceStyle: '描边生长（ent-draw-on）流线自热源缓缓升起 + 模糊聚焦（ent-blur-focus）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）+ 形状变形（trn-shape-morph）流场连续演化',
      notes: '流场动画必须连续无断裂：涡环上升、激波锥展开都走 sine 系缓动；圆形视场作固定画框，运动发生在场内；amb-float-drift 作背景流微漂',
    },
    mediumClaim: 'photograph, knife-edge schlieren optical imaging',
    texture: {
      heroTexture: '流场边缘如烟似绸、连续无断裂的密度梯度',
      secondary: ['圆形测试段暗角'],
      grainLevel: 0,
      grainPromptWord: 'optical-bench clarity',
      edgeQuality: '光学实验级清晰，剪影主体边缘锐利',
      agingLevel: 'none（光学实验室的现在时）',
    },
    lighting: {
      model: '准直点光源+刀口切割的实验室光路——不是照明而是「测量」；明暗对比表示密度梯度方向（collimated knife-edge illumination）',
      shadow: '主体剪影纯黑，流场以明暗涡纹或虹彩梯度显形',
      gradeName: 'schlieren-rainbow',
    },
    eraArtifacts: ['圆形视场暗角（纹影镜圆窗）'],
    promptKit: {
      styleSuffix:
        'cinematic still, schlieren photography visualizing invisible airflow, circular optical test window on deep black #0D0F14, silhouetted candle or nozzle emitting silky density gradients, turbulence and vortex rings rendered in rainbow refraction bands of blue #3E7FBF, amber #E8A03A and red #C4453E over neutral gray #8C9299, collimated knife-edge illumination, laboratory optical-bench clarity, shockwave and thermal plume geometry, continuous smoke-like flow structures, scientific revelation of the unseen air',
      negativePrompt:
        'no visible smoke or fog machine, no ambient scene background, no soft artistic blur, no cartoon swirls, no neon glow effects, no heavy film grain, no human drama, no cluttered lab equipment, no thermal-camera palette, no text, no watermark',
      paletteLine:
        'Palette: optical darkroom black #0D0F14, density gray #8C9299, knife-edge white #F2EFE8, refraction blue #3E7FBF, refraction amber #E8A03A, refraction red #C4453E',
      bannedWords: ['smoke machine', 'fog', 'cartoon swirls', 'neon glow', 'thermal camera', 'heavy grain'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0D0F14',
        '--primary': '#F2EFE8',
        '--secondary': '#8C9299',
        '--accent': '#3E7FBF',
        '--accent-2': '#E8A03A',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.3,
    },
    firstImpression: {
      oneLiner: '神秘而精密，像给从没被拍过照的空气做了一次显形',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'invisible air made visible, optical measurement elegance, silken density flows',
    },
    temperature: {
      axis: 'cool',
      register: 'optical-bench-cool',
      kelvinHint: 'collimated point source',
      promptWords: 'darkroom gray-black field with blue-amber-red refraction iridescence',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'silk-smooth density gradients',
      imperfection: 'circular test-section vignette only',
      promptWords: 'optical-bench clarity, silk-like continuous flow field, circular viewport vignette',
    },
    referenceAnchors: [
      { term: 'schlieren knife-edge flow photography', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '纹影锚会强制圆形视场与剪影主体，环境叙事与人物情绪诉求与本工艺互斥' },
      { term: 'NASA supersonic shockwave imaging', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会拖入马赫锥、翼型与实验喷嘴等航空母题' },
    ],
    lightingScript: {
      keySource: 'collimated point source cut by a knife edge',
      direction: 'straight through the test section',
      quality: 'hard',
      fillAndShadow: 'light as measurement, shading encodes density gradient direction',
      rim: 'none, subject reads as silhouette',
      atmosphere: 'the air itself is the subject',
      contrastRatio: 'gradient-mapped, continuous',
      promptLine: 'collimated knife-edge illumination, density-gradient shading, laboratory optical setup',
    },
    feelLexicon: [
      { feel: '空气显形', channel: 'combo', promptPhrase: 'thermal plumes and shockwaves revealed as flowing silk above a silhouetted source', avoidWords: ['visible smoke', 'fog machine'] },
      { feel: '圆窗签名', channel: 'composition', promptPhrase: 'circular optical viewport centered on the frame', avoidWords: ['full-bleed scene background'] },
      { feel: '虹彩梯度', channel: 'color', promptPhrase: 'blue-amber-red refraction bands from optical filtering', avoidWords: ['thermal-camera palette', 'neon glow'] },
    ],
    negativeDiscipline: [
      { avoid: 'smoke or fog standing in for air flow', insteadSay: 'true density-gradient shading of invisible air', severity: 'hard' },
      { avoid: 'thermal camera look', insteadSay: 'optical refraction iridescence, not temperature mapping', severity: 'hard' },
      { avoid: 'cluttered lab equipment', insteadSay: 'clean silhouette source inside the circular field', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：圆形视场居中、剪影热源、丝绸状连续流场、蓝-琥珀-红折射梯度。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the schlieren viewport and gradient physics, change only the flow source。',
    design: `# DESIGN：纹影流场成像（cn-schlieren-flow）v1.0

## 一、风格宣言

- 第一眼感觉：一支蜡烛头顶升起了看得见的热浪，空气原来一直在流动，只是从没人给它拍过照。
- 来源考证：August Toepler 1864 年发明的纹影法（Schlieren photography）：刀口切割经过密度梯度偏折的光线，使空气密度变化显形——超音速激波、烛焰热流、喷嚏气溶胶；NASA 至今用其拍摄超音速飞行激波（AirBOS 计划），彩色滤镜版呈现虹彩色带。
- 一句话 DNA：圆形光学视场里的空气显形术——密度梯度化作丝绸与虹彩。
- 温度与性格：冷｜神秘、精密、显形术。
- 适用：流体声学、飞沫传播、热对流、光学原理；不适用：人物情绪与环境叙事。

## 二、复刻钥匙

1. 圆形光学视场＋黑/灰底（纹影镜的圆窗是签名框形）。
2. 剪影热源与丝绸状连续密度流（层流丝滑与湍流絮乱并存）。
3. 蓝-琥珀-红虹彩折射梯度（来自光学折射非温度映射）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0D0F14 | optical darkroom black | 光学暗室黑 |
| 主色 | #F2EFE8 | knife-edge white | 刀口亮白 |
| 次色 | #8C9299 | density gray | 密度灰底 |
| 强调一 | #3E7FBF | refraction blue | 折射蓝 |
| 强调二 | #E8A03A | refraction amber | 折射琥珀 |
| 辅助色 | #C4453E | refraction red | 折射赤红第三虹彩 |

- 规律：折射赤红 #C4453E 作第三虹彩；中灰底或黑底上，流场以明暗涡纹或蓝-琥珀-红虹彩梯度显形；主体本身常是剪影。

## 四、光线模型

- 模型：准直点光源＋刀口切割的实验室光路——不是照明而是「测量」；明暗对比表示密度梯度方向。
- 英文描述词：collimated knife-edge illumination, density-gradient shading, laboratory optical setup。
- 调色名：schlieren-rainbow。

## 五、质感与年代伪影

- 颗粒 0-1 档（optical-bench clarity）；流场边缘如烟似绸、连续无断裂。
- 伪影：圆形测试段暗角（circular test-section vignette）。
- 做旧等级：无。

## 六、画幅与构图律

- 画幅：圆形视场居中（字幕安全区按圆窗裁切后重算）。
- 铁律：圆形视场居中；剪影主体（烛、喷嘴、翼型、人脸）位于下方或一侧，流场占据其余空间。
- 对称涡环或马赫锥的教科书式展示；流线、涡环、激波锥的流体几何。

## 七、图形与材质语言

- 形状基元：流线、涡环、激波锥、圆窗。
- 材质隐喻：丝绸流纹=看不见的空气、虹彩=密度的语言。

## 八、媒介宣称

- mediumClaim：photograph, knife-edge schlieren optical imaging。
- 表面处理：光学台级洁净。

## 九、字体图文

- 标题：思源黑体 Regular（光学仪器刻度体）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层可做实验参数式标注（马赫数、温度）。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, schlieren photography visualizing invisible airflow, circular optical test window on deep black #0D0F14, silhouetted candle or nozzle emitting silky density gradients, turbulence and vortex rings rendered in rainbow refraction bands of blue #3E7FBF, amber #E8A03A and red #C4453E over neutral gray #8C9299, collimated knife-edge illumination, laboratory optical-bench clarity, shockwave and thermal plume geometry, continuous smoke-like flow structures, scientific revelation of the unseen air"
- 负面短语："no visible smoke or fog machine, no ambient scene background, no soft artistic blur, no cartoon swirls, no neon glow effects, no heavy film grain, no human drama, no cluttered lab equipment, no thermal-camera palette, no text, no watermark"
- 色板行："Palette: optical darkroom black #0D0F14, density gray #8C9299, knife-edge white #F2EFE8, refraction blue #3E7FBF, refraction amber #E8A03A, refraction red #C4453E"
- 冲突禁词：smoke machine / fog / cartoon swirls / neon glow / thermal camera / heavy grain。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：层流派——sine.inOut 连续如绸的流动，湍流段落细碎但永不断裂。
- 运镜纪律：圆形视场作固定画框，运动发生在场内；镜头本身基本不动。
- 入场：ent-draw-on 流线自热源缓缓升起、ent-blur-focus；转场：trn-defocus-dissolve、trn-shape-morph 流场连续演化。
- amb-float-drift 作背景流微漂；涡环上升、激波锥展开都走 sine 系缓动。
- 禁忌：流场断裂、卡通漩涡、镜头晃动。

## 十二、禁止项与验收清单

- 禁止烟雾替代密度梯度；禁止方形满幅构图；禁止流场断裂卡通化；禁止与热成像混淆。
- [ ] 1. 圆形视场是画框，非方形满幅。
- [ ] 2. 流场连续如绸，无断裂。
- [ ] 3. 虹彩为蓝-琥珀-红折射梯度。
- [ ] 4. 热源主体呈剪影。
- [ ] 5. 无烟雾机质感，拍的是空气本身。
`,
    builtIn: true,
  },
  {
    id: 'cn-muybridge-motion',
    name: '迈布里奇连拍格',
    nameEn: 'Muybridge Motion Grid',
    category: '摄影流派',
    description:
      '一匹马在黑板格子前被时间切成了十二片，每一片都在奔跑。刻度网格背景前的等时分格矩阵，暖褐蛋白印相单色与粗糙乳剂，每格构图恒定仅姿态变化。实证、编目、原始机械感。',
    suitableFor: '运动生物力学、电影史、时间与采样、动物步态、科学方法论',
    palette: {
      bg: '#26221E',
      primary: '#E8DFC9',
      secondary: '#8A8072',
      accent: ['#B5AA96', '#4A4238'],
    },
    fonts: { display: '思源宋体（维多利亚图版编号衬线）', body: '思源宋体 / Noto Serif SC' },
    mood: ['实证', '编目', '原始机械感', '序列'],
    forbidden: [
      '禁止单帧独立构图（必须是等距序列矩阵）',
      '禁止各格曝光/机位不一致（可比性是科学性）',
      '禁止运动模糊（每格都是清晰的相位切片）',
      '禁止省略网格背景与图版编号',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '逐格采样派：steps 步进是本体——运动被切成等时相位逐格播放',
      entranceStyle: '列表错峰（cho-stagger-list）分格从左到右逐格显现，如快门阵列依次击发',
      transitionStyle: '硬切（trn-hard-cut）图版翻页 + 分格矩阵内的逐格点亮',
      notes: '一切运动表达都用 steps 逐格采样——把连续动作切成 12 相位循环播放即本风格的动画本体；格间距与节拍绝对均匀；禁平滑补间',
    },
    mediumClaim: 'photograph, 1880s albumen print locomotion study plate',
    texture: {
      heroTexture: '蛋白印相纸纹与粗糙早期乳剂',
      secondary: ['图版编号与手写标注', '板边毛边'],
      grainLevel: 2,
      grainPromptWord: 'rough 1880s emulsion, albumen-print texture',
      edgeQuality: '侧面剪影感强，每格影调一致',
      agingLevel: 'victorian plate（1887 年图版档案）',
    },
    lighting: {
      model: '强直射日光（早期感光材料所需），影调硬朗、背景均匀（harsh direct sunlight, even exposure across all frames）',
      shadow: '硬朗直射影，各格曝光严格一致',
      gradeName: 'albumen-sepia',
    },
    eraArtifacts: ['蛋白印相暖褐单色', '图版编号与手写标注', '板边毛边', '刻度网格背景'],
    promptKit: {
      styleSuffix:
        'cinematic still, Eadweard Muybridge locomotion study plate from Animal Locomotion 1887, sequential motion phases arranged in a strict photographic grid, side-view figure or horse captured against a dark calibrated grid backdrop, warm albumen-print monochrome from deep brown #26221E to paper cream #E8DFC9, harsh direct 1880s sunlight, rough early emulsion grain and plate-edge imperfections, numbered scientific captions, equal time intervals frame to frame, empirical Victorian motion science, proto-cinema archival gravity',
      negativePrompt:
        'no color, no single-frame composition, no modern photographic sharpness, no motion blur, no dramatic lighting, no random frame sizes, no digital cleanliness, no cartoon anatomy, no perspective distortion, no watermark',
      paletteLine:
        'Palette: grid dark brown #26221E, albumen brown #8A8072, old paper beige #B5AA96, highlight cream #E8DFC9, deep sepia #4A4238',
      bannedWords: ['color', 'single-frame', 'motion blur', 'dramatic lighting', 'random sizes', 'cartoon anatomy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#26221E',
        '--primary': '#E8DFC9',
        '--secondary': '#8A8072',
        '--accent': '#B5AA96',
        '--accent-2': '#4A4238',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '实证而编目，像一匹马在格子前被时间切成十二片',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'proto-cinema catalog rigor, equal-interval time sampling, archival plate gravity',
    },
    temperature: {
      axis: 'neutral',
      register: 'albumen-warm-neutral',
      kelvinHint: 'harsh direct sunlight',
      promptWords: 'warm sepia monochrome of albumen print on aged paper',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'rough 1880s emulsion plate',
      imperfection: 'plate numbering, ragged edges, coarse wet-plate texture',
      promptWords: 'rough 1880s emulsion, albumen print grain, plate edges and handwritten labels',
    },
    referenceAnchors: [
      { term: 'Muybridge motion-study plate grid', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '连拍格锚会强制等距矩阵与网格背景，单帧情绪叙事与本制式互斥' },
      { term: '1880s albumen sepia print', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入侧面剪影式人马奔跑的运动图谱母题' },
    ],
    lightingScript: {
      keySource: 'harsh direct sun for early emulsion speed',
      direction: 'consistent side sun across all frames',
      quality: 'hard',
      fillAndShadow: 'even exposure locked identical in every cell',
      rim: 'none',
      atmosphere: 'open-air testing yard',
      contrastRatio: 'firm and identical cell to cell',
      promptLine: 'harsh direct sunlight, even exposure across all frames, no artificial diffusion',
    },
    feelLexicon: [
      { feel: '时间切片', channel: 'composition', promptPhrase: 'equal-interval grid matrix read left to right in time order', avoidWords: ['single-frame drama', 'random sizes'] },
      { feel: '刻度背景', channel: 'composition', promptPhrase: 'calibrated measurement grid behind every subject', avoidWords: ['scenic background'] },
      { feel: '姿态编目', channel: 'combo', promptPhrase: 'constant framing where only the pose changes between cells', avoidWords: ['motion blur', 'camera movement'] },
    ],
    negativeDiscipline: [
      { avoid: 'varying cell sizes', insteadSay: 'strictly equal grid cells at equal time intervals', severity: 'hard' },
      { avoid: 'motion blur', insteadSay: 'each phase frozen sharp for comparability', severity: 'hard' },
      { avoid: 'expressive single-frame composition', insteadSay: 'catalog seriality where the sequence is the picture', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：等距分格矩阵、刻度网格背景、蛋白暖褐单色、各格影调严格一致、图版编号。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the plate grid and albumen tone, change only the locomotion subject。',
    design: `# DESIGN：迈布里奇连拍格（cn-muybridge-motion）v1.0

## 一、风格宣言

- 第一眼感觉：一匹马在黑板格子前被时间切成了十二片，每一片都在奔跑。
- 来源考证：Eadweard Muybridge 1878 年以 12-24 台相机阵列证明奔马四蹄腾空（《Sallie Gardner at a Gallop》），后在宾夕法尼亚大学完成《Animal Locomotion》（1887，781 块图版）：黑色网格背景前的人与动物运动分解序列——电影的史前纪念碑，也是运动科学的第一本图谱。
- 一句话 DNA：刻度网格前的等时分格矩阵——序列的可比性优先于单帧美感。
- 温度与性格：中性｜实证、编目、原始机械感。
- 适用：运动生物力学、电影史、时间采样；不适用：情绪化单帧叙事。

## 二、复刻钥匙

1. 刻度网格背景＋等时分格矩阵（3×4 / 2×6，从左到右按时间阅读）。
2. 暖褐蛋白印相单色与粗糙乳剂（板边毛边、图版编号）。
3. 同机位恒定构图下的纯姿态变化——各格曝光影调严格一致。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #26221E | grid dark brown | 网格暗底 |
| 主色 | #E8DFC9 | highlight cream | 高光米白 |
| 次色 | #8A8072 | albumen brown | 蛋白印相褐 |
| 强调一 | #B5AA96 | old paper beige | 旧相纸米 |
| 强调二 | #4A4238 | deep sepia | 深褐 |

- 规律：蛋白印相/铂金印相的暖褐单色；背景是均匀刻度网格；每格影调一致。

## 四、光线模型

- 模型：强直射日光（早期感光材料所需），影调硬朗、背景均匀。
- 英文描述词：harsh direct sunlight, even exposure across all frames, no artificial diffusion。
- 调色名：albumen-sepia。

## 五、质感与年代伪影

- 颗粒 2 档（rough 1880s emulsion）——湿版/干版粗糙＋印相纸纹。
- 伪影：图版编号与手写标注、板边毛边、刻度网格背景。
- 做旧等级：1887 年图版档案。

## 六、画幅与构图律

- 画幅：横幅图版，内部分格 3×4 或 2×6 矩阵。
- 铁律：等距分格矩阵是构图本身；单格内主体居中、完整侧面；网格线水平垂直严格。
- 序列从左到右按时间阅读；每格构图恒定仅姿态变化；人物动物侧面剪影感强。

## 七、图形与材质语言

- 形状基元：网格坐标系、等距分格框、侧面剪影。
- 材质隐喻：网格=测量、分格=时间采样、褐色=档案。

## 八、媒介宣称

- mediumClaim：photograph, 1880s albumen print locomotion study plate。
- 表面处理：印相纸纹与板边毛边。

## 九、字体图文

- 标题：思源宋体（维多利亚图版编号衬线）；正文：思源宋体。
- 图内文字政策：图像生成中图版编号是伪影一部分；渲染层标注用手写体图版编号式排印。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Eadweard Muybridge locomotion study plate from Animal Locomotion 1887, sequential motion phases arranged in a strict photographic grid, side-view figure or horse captured against a dark calibrated grid backdrop, warm albumen-print monochrome from deep brown #26221E to paper cream #E8DFC9, harsh direct 1880s sunlight, rough early emulsion grain and plate-edge imperfections, numbered scientific captions, equal time intervals frame to frame, empirical Victorian motion science, proto-cinema archival gravity"
- 负面短语："no color, no single-frame composition, no modern photographic sharpness, no motion blur, no dramatic lighting, no random frame sizes, no digital cleanliness, no cartoon anatomy, no perspective distortion, no watermark"
- 色板行："Palette: grid dark brown #26221E, albumen brown #8A8072, old paper beige #B5AA96, highlight cream #E8DFC9, deep sepia #4A4238"
- 冲突禁词：color / single-frame / motion blur / dramatic lighting / random sizes / cartoon anatomy。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：逐格采样派——steps 步进是本体，运动被切成等时相位逐格播放。
- 运镜纪律：把连续动作切成 12 相位循环播放即本风格的动画本体；格间距与节拍绝对均匀。
- 入场：cho-stagger-list 分格从左到右逐格显现，如快门阵列依次击发；转场：trn-hard-cut 图版翻页。
- 禁平滑补间——一切运动表达都用 steps 逐格采样。
- 禁忌：平滑缓动、格间节拍不均、单格特写脱离矩阵。

## 十二、禁止项与验收清单

- 禁止单帧独立构图；禁止各格曝光机位不一致；禁止运动模糊；禁止省略网格与图版编号。
- [ ] 1. 等距分格矩阵，从左到右时间序。
- [ ] 2. 刻度网格背景与图版编号在场。
- [ ] 3. 各格曝光影调一致，仅姿态变化。
- [ ] 4. 每格清晰无运动模糊。
- [ ] 5. 暖褐蛋白印相单色与粗糙乳剂。
`,
    builtIn: true,
  },
  {
    id: 'cn-spiderverse-halftone',
    name: '蛛网半调错版',
    nameEn: 'Spider-Verse Halftone Offset',
    category: '电影视觉',
    description:
      '漫画书自己动了起来——焦外不是模糊而是红青重影，整座城市印在了网点上。CMYK 半调网点承担明暗，红青色差错版代替运动模糊，手绘排线叠印 3D 体块。冷底热点，躁动、街头、多维。',
    suitableFor: '多元宇宙与量子概念、城市青年文化、印刷与显示技术、高能物理爆点、平行叙事结构',
    palette: {
      bg: '#1A1E3C',
      primary: '#F4EFE6',
      secondary: '#2EC4D6',
      accent: ['#E13A5E', '#F2C230'],
    },
    fonts: { display: '站酷高端黑 / 思源黑体 Heavy（漫画拟声词式爆炸字）', body: '思源黑体' },
    mood: ['躁动', '街头', '多维', '爆裂'],
    forbidden: [
      '禁止高斯模糊与真实运动模糊（一切模糊必须转译为色差错版）',
      '禁止隐藏网点（半调必须肉眼可见）',
      '禁止低饱和文艺调色',
      '禁止四平八稳的构图——每帧都要像漫画高潮页',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '混合帧率派：2s/1s 混拍节奏——蓄力走 steps 顿挫，爆发走 expo.out 撕裂',
      entranceStyle: '冲击帧（ent-impact-frame）Kirby 点爆炸亮相 + 涂抹入场（ent-smear-in）色差拖影',
      transitionStyle: '闪白切（trn-flash-cut）漫画翻页爆点 + 图形匹配（trn-graphic-match）分镜框重组',
      notes: '焦外与快速运动一律用红青错版偏移表达（禁高斯模糊）；速度线、拟声词框、分镜框可入画；高潮帧可碎裂为多格拼贴；emp-shake 与 emp-hit-stop 高频使用',
    },
    mediumClaim: 'cinematic still, comic-print CGI animation frame with exposed CMYK halftone',
    texture: {
      heroTexture: 'CMYK 网点大而外露+错版偏移+纸纹',
      secondary: ['Ben-Day 点与 Kirby 点', '手绘排线叠印 3D'],
      grainLevel: 3,
      grainPromptWord: 'exposed CMYK halftone dots, comic-print paper texture',
      edgeQuality: '3D 体块叠手绘轮廓线与排线，焦外区色差撕裂 2-8px',
      agingLevel: 'print misregistration（印刷失误成为语言）',
    },
    lighting: {
      model: '都市夜景多光源——霓虹、路灯、爆炸光以网点密度渐变表达明暗（neon-lit night city, halftone-density shading）',
      shadow: '阴影由网点密度而非黑色表达',
      gradeName: 'spiderverse-cmyk',
    },
    eraArtifacts: ['CMYK 套印错位（红青分离 2-8px）', '外露半调网点', '漫画纸纹与分镜框'],
    promptKit: {
      styleSuffix:
        'cinematic still, Into the Spider-Verse comic-print animation style, 3D forms overlaid with hand-drawn ink hatching, exposed CMYK halftone dots shading every surface, out-of-focus areas split into red #E13A5E and cyan #2EC4D6 chromatic misregistration instead of blur, midnight city blue #1A1E3C with taxi yellow #F2C230 and electric purple #8C4FBF accents, Kirby crackle energy dots, dynamic comic-panel composition with speed lines, living printed-page texture, kinetic graffiti energy, oscar-winning graphic boldness',
      negativePrompt:
        'no photorealistic smooth render, no gaussian blur, no motion blur, no clean gradient shading, no muted pastel palette, no uniform lighting, no vintage sepia, no realistic skin texture, no static symmetrical calm, no text, no watermark',
      paletteLine:
        'Palette: midnight city blue #1A1E3C, misregistration magenta #E13A5E, misregistration cyan #2EC4D6, taxi yellow #F2C230, electric purple #8C4FBF, paper white #F4EFE6',
      bannedWords: ['photorealistic', 'gaussian blur', 'motion blur', 'muted pastel', 'uniform lighting', 'sepia'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1A1E3C',
        '--primary': '#F4EFE6',
        '--secondary': '#2EC4D6',
        '--accent': '#E13A5E',
        '--accent-2': '#F2C230',
      },
      grainOverlayOpacity: 0.18,
      halftone: true,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '躁动而多维，像漫画书自己动起来、整座城印在网点上',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'living comic-book print energy, street-level kinetic swagger, dimensional glitch thrill',
    },
    temperature: {
      axis: 'mixed',
      register: 'cold-city-hot-accent',
      kelvinHint: 'neon night mix',
      promptWords: 'midnight blue city charged with magenta-cyan misregistration and taxi yellow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'comic pulp paper',
      imperfection: 'exposed CMYK dots, offset misregistration, paper texture',
      promptWords: 'exposed CMYK halftone dots, red-cyan misregistration fringes, comic paper grain',
    },
    referenceAnchors: [
      { term: 'CMYK halftone misregistration comic render', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '错版半调锚会用红青分离取代模糊，任何高斯柔焦诉求与本语法互斥' },
      { term: 'Into the Spider-Verse animation grammar', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '锚牵涉索尼在版权 IP，会拖入蜘蛛侠都市与超级英雄符号；限工艺引用，避免角色本体' },
    ],
    lightingScript: {
      keySource: 'neon signage, street lamps and blast flashes',
      direction: 'multi-source urban night',
      quality: 'mixed',
      fillAndShadow: 'shading carried by halftone dot density instead of black fills',
      rim: 'chromatic misregistration fringe as edge energy',
      atmosphere: 'electric night-city buzz',
      contrastRatio: 'high pop-art punch',
      promptLine: 'neon-lit night city, halftone-density shading, glowing signage bloom as dot gradients',
    },
    feelLexicon: [
      { feel: '错版即模糊', channel: 'combo', promptPhrase: 'red-cyan channel splits standing in for motion blur and defocus', avoidWords: ['gaussian blur', 'motion blur'] },
      { feel: '网点明暗', channel: 'surface', promptPhrase: 'shadows built from visible halftone dot density', avoidWords: ['smooth gradient shading'] },
      { feel: '破格动势', channel: 'composition', promptPhrase: 'comic-panel dives and diagonals bursting through the frame', avoidWords: ['static level composition'] },
    ],
    negativeDiscipline: [
      { avoid: 'gaussian or photographic blur', insteadSay: 'chromatic misregistration split of two to eight pixels', severity: 'hard' },
      { avoid: 'smooth painterly shading', insteadSay: 'exposed CMYK dots carrying all light and shade', severity: 'hard' },
      { avoid: 'muted pastel calm', insteadSay: 'high-saturation graffiti clash on midnight blue', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：红青错版成对出现、网点承担明暗、手绘线叠印、分镜式动态构图。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the halftone misregistration grammar, change only the action beat。',
    design: `# DESIGN：蛛网半调错版（cn-spiderverse-halftone）v1.0

## 一、风格宣言

- 第一眼感觉：漫画书自己动了起来——焦外不是模糊而是红青重影，整座城市印在了网点上。
- 来源考证：《蜘蛛侠：平行宇宙》（2018，Sony Pictures Imageworks，奥斯卡最佳动画长片）发明的「活的漫画印刷」渲染：CMYK 半调网点做阴影、红青色差错版（misregistration）代替运动模糊与景深、Kirby 点爆炸、2s/1s 混合帧率＋手绘线叠印 3D——把印刷失误变成运动与聚焦语言的电影帧。
- 一句话 DNA：红青错版代替模糊、网点承担明暗——印刷失误成为电影语法。
- 温度与性格：冷底热点｜躁动、街头、多维。
- 适用：多元宇宙量子概念、城市青年文化、高能爆点；不适用：写实沉稳与低饱和文艺。

## 二、复刻钥匙

1. 红青错版代替焦外与运动模糊（红青分离 2-8px，禁高斯模糊）。
2. 外露 CMYK 网点承担明暗（阴影由网点密度而非黑色表达）。
3. 手绘线＋排线叠印在 3D 体块上，速度线与分镜框入画。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1A1E3C | midnight city blue | 午夜城市蓝底 |
| 主色 | #F4EFE6 | paper white | 纸白高光 |
| 次色 | #2EC4D6 | misregistration cyan | 青色错版 |
| 强调一 | #E13A5E | misregistration magenta | 品红错版 |
| 强调二 | #F2C230 | taxi yellow | 出租车黄 |
| 辅助色 | #8C4FBF | electric purple | 电紫第五色 |

- 规律：电紫 #8C4FBF 作第五色；品红/青永远成对出现（错版双生）；高饱和撞色如涂鸦。

## 四、光线模型

- 模型：都市夜景多光源——霓虹、路灯、爆炸光以网点密度渐变表达明暗。
- 英文描述词：neon-lit night city, halftone-density shading, glowing signage bloom rendered as dot gradients。
- 调色名：spiderverse-cmyk。

## 五、质感与年代伪影

- 半调 3 档（exposed CMYK halftone dots）——网点大而外露＋错版偏移＋纸纹。
- 伪影：CMYK 套印错位、Ben-Day 点与 Kirby 点、漫画纸纹与分镜框。
- 做旧等级：印刷失误成为语言。

## 六、画幅与构图律

- 画幅：2.39:1 或漫画分格复合画幅。
- 铁律：漫画分镜式动态构图（斜线、俯冲、突破画框）；焦点区网点细密清晰、焦外区色差撕裂。
- 透视夸张、俯冲机位；高潮帧可碎裂为多格拼贴；速度线、拟声词框可入画。

## 七、图形与材质语言

- 形状基元：分镜框、速度线、Kirby 点爆炸、排线。
- 材质隐喻：网点=城市脉搏、错版=维度撕裂、纸纹=漫画出身。

## 八、媒介宣称

- mediumClaim：cinematic still, comic-print CGI animation frame with exposed CMYK halftone。
- 表面处理：活的印刷页——网点、纸纹、油墨。

## 九、字体图文

- 标题：站酷高端黑 / 思源黑体 Heavy（拟声词爆炸字）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层拟声词字卡可倾斜爆入。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Into the Spider-Verse comic-print animation style, 3D forms overlaid with hand-drawn ink hatching, exposed CMYK halftone dots shading every surface, out-of-focus areas split into red #E13A5E and cyan #2EC4D6 chromatic misregistration instead of blur, midnight city blue #1A1E3C with taxi yellow #F2C230 and electric purple #8C4FBF accents, Kirby crackle energy dots, dynamic comic-panel composition with speed lines, living printed-page texture, kinetic graffiti energy, oscar-winning graphic boldness"
- 负面短语："no photorealistic smooth render, no gaussian blur, no motion blur, no clean gradient shading, no muted pastel palette, no uniform lighting, no vintage sepia, no realistic skin texture, no static symmetrical calm, no text, no watermark"
- 色板行："Palette: midnight city blue #1A1E3C, misregistration magenta #E13A5E, misregistration cyan #2EC4D6, taxi yellow #F2C230, electric purple #8C4FBF, paper white #F4EFE6"
- 冲突禁词：photorealistic / gaussian blur / motion blur / muted pastel / uniform lighting / sepia。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：混合帧率派——2s/1s 混拍节奏，蓄力走 steps 顿挫、爆发走 expo.out 撕裂。
- 运镜纪律：焦外与快速运动一律用红青错版偏移表达；俯冲机位与突破画框。
- 入场：ent-impact-frame Kirby 点爆炸亮相、ent-smear-in 色差拖影；转场：trn-flash-cut 漫画翻页爆点、trn-graphic-match 分镜框重组。
- emp-shake 与 emp-hit-stop 高频使用；高潮帧碎裂为多格拼贴。
- 禁忌：高斯模糊、平滑匀速、静态对称、低能量段落过长。

## 十二、禁止项与验收清单

- 禁止高斯模糊与真实运动模糊；禁止隐藏网点；禁止低饱和文艺调色；禁止四平八稳构图。
- [ ] 1. 焦外区为红青错版偏移，非高斯模糊。
- [ ] 2. 半调网点肉眼可见，承担明暗。
- [ ] 3. 手绘排线叠印在 3D 体块上。
- [ ] 4. 构图如漫画高潮页，有俯冲/斜线。
- [ ] 5. 品红与青成对出现（错版双生）。
`,
    builtIn: true,
  },
  {
    id: 'cn-arcane-painterly',
    name: '双城油画笔触',
    nameEn: 'Arcane Painterly Grit',
    category: '电影视觉',
    description:
      '一幅会呼吸的油画——角色脸上有笔触，眼里有光斑，整座城市像被画刀刮出来的。3D 形体叠手绘油画纹理，伦勃朗式暖冷分面布光，上城鎏金对下城酸绿的阶级配色。戏剧性、绘画感、撕裂。',
    suitableFor: '科技伦理与双刃剑、阶级与城市分化、化学与成瘾、能源革命、发明家传记',
    palette: {
      bg: '#1E1A20',
      primary: '#C9903A',
      secondary: '#2E3A4A',
      accent: ['#9FD63E', '#D6456B'],
    },
    fonts: { display: '思源宋体 Heavy（新艺术装饰衬线气质）', body: '思源黑体' },
    mood: ['戏剧性', '绘画感', '撕裂', '双城对峙'],
    forbidden: [
      '禁止光滑塑料感 3D 皮肤（笔触必须可见）',
      '禁止平涂赛璐璐阴影（明暗是油画过渡）',
      '禁止暖金与酸绿混作一团（双城色彩必须保持政治对立）',
      '禁止无眼神光的角色特写',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '歌剧戏剧派：power3.inOut 蓄势起落，情绪节拍如舞台调度，爆发段可切 2D 特效帧',
      entranceStyle: '模糊聚焦（ent-blur-focus）油彩虚景中显形 + 冲击帧（ent-impact-frame）高潮定格',
      transitionStyle: '色彩延续（trn-color-carry）双城色域交接 + 失焦叠化（trn-defocus-dissolve）油彩虚化',
      notes: '胸像特写与歌剧式全景交替；烟火魔法用 2D 手绘特效帧节奏（steps 混 power）；对峙双人构图的正反打；眼神光永远在场；前景虚化油彩色块压角',
    },
    mediumClaim: 'cinematic still, painterly 3D animation with oil-paint texture maps',
    texture: {
      heroTexture: '油画肌理贴图（脸颊、衣料上的画刀痕）+ 画布纹理',
      secondary: ['2D 手绘烟火特效帧', '厚涂高光点'],
      grainLevel: 1,
      grainPromptWord: 'canvas grain, painterly brushstroke texture maps',
      edgeQuality: '景深浅，背景如粗笔油画速写渐虚',
      agingLevel: 'none（笔触即年代）',
    },
    lighting: {
      model: '古典肖像布光——单侧暖主光+冷补光，眼神光必须存在；雾气中的体积光（Rembrandt-style portrait key, warm-cool split lighting）',
      shadow: '暗部厚涂有色温，明暗是油画过渡',
      gradeName: 'piltover-zaun-split',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic still, Arcane Fortiche painterly animation style, 3D character with visible oil-paint brushstroke textures on skin and cloth, hand-painted 2D smoke and glow effects, Rembrandt portrait lighting with warm key and cool fill, piltover gold #C9903A and copper #7A4A2E clashing with zaun acid green #9FD63E and magenta #D6456B over steel-blue night #2E3A4A, impasto highlights like palette-knife dabs, painterly defocused background, canvas grain, emmy-winning dramatic intensity, living oil painting',
      negativePrompt:
        'no photorealistic skin, no clean cel shading, no flat anime style, no smooth plastic 3D render, no pastel softness, no uniform ambient light, no cartoon outline, no low-contrast haze, no cheerful candy palette, no text, no watermark',
      paletteLine:
        'Palette: piltover gold #C9903A, copper rust #7A4A2E, steel-blue night #2E3A4A, zaun acid green #9FD63E, hex magenta #D6456B, oil-paint deep shadow #1E1A20',
      bannedWords: ['photorealistic skin', 'cel shading', 'flat anime', 'plastic 3D', 'pastel', 'candy palette'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1E1A20',
        '--primary': '#C9903A',
        '--secondary': '#2E3A4A',
        '--accent': '#9FD63E',
        '--accent-2': '#D6456B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '戏剧而撕裂，像一幅会呼吸的油画在两座城市间对峙',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'retrofuture',
      edgeFeel: 'gentle',
      promptWords: 'operatic painterly drama, class-divided color politics, brushstroke humanity',
    },
    temperature: {
      axis: 'mixed',
      register: 'gilded-vs-acid',
      kelvinHint: 'warm key against cool fill',
      promptWords: 'piltover gold warmth locked in standoff with zaun acid green',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'palette-knife impasto',
      imperfection: 'visible oil dabs, canvas grain, hand-painted effect frames',
      promptWords: 'visible palette-knife impasto dabs, oil-paint texture over 3D forms, canvas grain',
    },
    referenceAnchors: [
      { term: 'painterly 3D with hand-painted oil textures', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '油画叠 3D 锚会给一切表面留笔触并虚化背景成速写，平涂或写实需求与本语法互斥' },
      { term: 'Arcane Fortiche series look', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '锚牵涉拳头游戏在版权 IP，会拖入双城建筑与角色符号；限工艺引用，避免角色本体' },
    ],
    lightingScript: {
      keySource: 'single warm portrait key',
      direction: 'Rembrandt side angle',
      quality: 'soft',
      fillAndShadow: 'cool fill opposing warm key, shadows painted with color temperature',
      rim: 'painted catchlights mandatory in the eyes',
      atmosphere: 'volumetric haze in city depths',
      contrastRatio: 'medium-high 6:1 portrait drama',
      promptLine: 'Rembrandt-style portrait key, warm-cool split lighting, volumetric haze, painted catchlights',
    },
    feelLexicon: [
      { feel: '笔触人性', channel: 'surface', promptPhrase: 'faces carrying visible brushwork and impasto highlights', avoidWords: ['smooth plastic 3D render'] },
      { feel: '双城对峙', channel: 'color', promptPhrase: 'gilded gold quarter against acid-green undercity, never blended', avoidWords: ['unified single palette'] },
      { feel: '歌剧构图', channel: 'composition', promptPhrase: 'operatic staging alternating intimate busts and vast cityscapes', avoidWords: ['flat documentary framing'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean smooth CG surfaces', insteadSay: 'oil-paint texture and knife dabs on every form', severity: 'hard' },
      { avoid: 'missing eye catchlights', insteadSay: 'painted catchlights as the soul of every close-up', severity: 'hard' },
      { avoid: 'blending the two city palettes', insteadSay: 'gold and acid green held in strict political opposition', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：可见油画笔触、伦勃朗暖冷分面、眼神光必在、鎏金/酸绿两域不混。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the impasto portrait light and dual-city palette, change only the scene。',
    design: `# DESIGN：双城油画笔触（cn-arcane-painterly）v1.0

## 一、风格宣言

- 第一眼感觉：一幅会呼吸的油画——角色脸上有笔触，眼里有光斑，整座城市像被画刀刮出来的。
- 来源考证：《双城之战》（Arcane，2021-2024，法国 Fortiche Production 为 Riot Games 制作，两季均获艾美奖最佳动画节目）：3D 角色叠手绘油画纹理贴图、2D 手绘特效（烟、火、魔法）、古典肖像式打光——皮尔特沃夫的新艺术金铜与祖安的酸绿烟雾构成双城色彩政治。
- 一句话 DNA：3D 形体上的可见油画笔触＋鎏金对酸绿的双城配色对峙。
- 温度与性格：暖金对酸绿｜戏剧性、绘画感、撕裂。
- 适用：科技伦理、阶级分化、化学成瘾、发明家传记；不适用：平涂可爱与写实纪实。

## 二、复刻钥匙

1. 3D 形体上的可见油画笔触与厚涂高光（palette-knife impasto dabs）。
2. 伦勃朗式暖冷分面布光，眼神光必须存在。
3. 鎏金对酸绿的双城配色对峙——两色域保持政治对立不混融。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1E1A20 | oil-paint deep shadow | 油画深影 |
| 主色 | #C9903A | piltover gold | 皮城鎏金 |
| 次色 | #2E3A4A | steel-blue night | 钢蓝夜 |
| 强调一 | #9FD63E | zaun acid green | 祖安酸绿 |
| 强调二 | #D6456B | hex magenta | 魔纹品红 |
| 辅助色 | #7A4A2E | copper | 铜锈褐暖金辅色 |

- 规律：铜锈褐 #7A4A2E 作暖金辅色；上城暖金/铜与下城酸绿/品红的阶级配色对峙；暗部厚涂有色温。

## 四、光线模型

- 模型：古典肖像布光——单侧暖主光＋冷补光，眼神光必须存在；雾气中的体积光。
- 英文描述词：Rembrandt-style portrait key, warm-cool split lighting, volumetric haze, painted catchlights。
- 调色名：piltover-zaun-split。

## 五、质感与年代伪影

- 笔触 3 档（油画肌理贴图＋2D 特效帧＋画布纹理），颗粒 1 档（canvas grain）。
- 高光如油彩堆叠的厚点；烟雾火光是 2D 手绘帧。
- 做旧等级：无——笔触即年代。

## 六、画幅与构图律

- 画幅：2.39:1 剧集宽幅。
- 铁律：胸像特写与歌剧式全景交替；前景虚化油彩色块压角；对峙双人构图（阶级/理念的两极）。
- 黄金分割为主；构图戏剧舞台化、伦勃朗式三角光；景深浅、背景如粗笔油画速写渐虚。

## 七、图形与材质语言

- 形状基元：画刀痕块面、新艺术曲线（上城）、管线机械（下城）。
- 材质隐喻：鎏金=进步的骄傲、酸绿=底层的化学、笔触=人性的手感。

## 八、媒介宣称

- mediumClaim：cinematic still, painterly 3D animation with oil-paint texture maps。
- 表面处理：可见笔触，禁塑料光滑。

## 九、字体图文

- 标题：思源宋体 Heavy（新艺术装饰衬线气质）；正文：思源黑体。
- 图内文字政策：图像生成默认 no text；渲染层标题可配金属鎏金质感。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Arcane Fortiche painterly animation style, 3D character with visible oil-paint brushstroke textures on skin and cloth, hand-painted 2D smoke and glow effects, Rembrandt portrait lighting with warm key and cool fill, piltover gold #C9903A and copper #7A4A2E clashing with zaun acid green #9FD63E and magenta #D6456B over steel-blue night #2E3A4A, impasto highlights like palette-knife dabs, painterly defocused background, canvas grain, emmy-winning dramatic intensity, living oil painting"
- 负面短语："no photorealistic skin, no clean cel shading, no flat anime style, no smooth plastic 3D render, no pastel softness, no uniform ambient light, no cartoon outline, no low-contrast haze, no cheerful candy palette, no text, no watermark"
- 色板行："Palette: piltover gold #C9903A, copper rust #7A4A2E, steel-blue night #2E3A4A, zaun acid green #9FD63E, hex magenta #D6456B, oil-paint deep shadow #1E1A20"
- 冲突禁词：photorealistic skin / cel shading / flat anime / plastic 3D / pastel / candy palette。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：歌剧戏剧派——power3.inOut 蓄势起落，情绪节拍如舞台调度。
- 运镜纪律：胸像特写与歌剧式全景交替；对峙双人构图的正反打。
- 入场：ent-blur-focus 油彩虚景中显形、ent-impact-frame 高潮定格；转场：trn-color-carry 双城色域交接、trn-defocus-dissolve 油彩虚化。
- 烟火魔法用 2D 手绘特效帧节奏（steps 混 power）；眼神光永远在场。
- 禁忌：平涂阴影动画、塑料质感运动、双城色混融的过渡。

## 十二、禁止项与验收清单

- 禁止光滑塑料 3D 皮肤；禁止平涂赛璐璐阴影；禁止暖金与酸绿混作一团；禁止无眼神光特写。
- [ ] 1. 皮肤衣料可见油画笔触。
- [ ] 2. 明暗为油画过渡，非平涂色阶。
- [ ] 3. 鎏金与酸绿分域对峙，不混融。
- [ ] 4. 角色特写有眼神光。
- [ ] 5. 高光如画刀厚涂点，背景油彩渐虚。
`,
    builtIn: true,
  },
  {
    id: 'cn-cartoon-saloon',
    name: '凯尔特装饰平面',
    nameEn: 'Cartoon Saloon Celtic Flat',
    category: '电影视觉',
    description:
      '一页中世纪手抄本活了——森林卷成螺旋，女孩的脸是正的、脚是侧的，整个世界是一张会讲故事的花毯。羊皮纸暖底上民俗色平铺，凯尔特螺旋与水彩纸纹铅笔线并存。暖、民俗、装饰而灵性。',
    suitableFor: '民俗与神话学、森林生态、海洋传说与生物、文字与书籍史、文化人类学',
    palette: {
      bg: '#F2E8CE',
      primary: '#2E5E4E',
      secondary: '#3E6B8C',
      accent: ['#C9702E', '#E8C94A'],
    },
    fonts: { display: '思源宋体 Heavy（手抄本泥金标题衬线）', body: '思源宋体 / Noto Serif SC' },
    mood: ['民俗', '装饰性', '灵性', '手作'],
    forbidden: [
      '禁止真实透视与 3D 纵深（世界必须是平的）',
      '禁止写实解剖比例（角色是几何化的符号）',
      '禁止投影与光效（光用色域讲话）',
      '禁止装饰母题缺席——螺旋或结绳纹至少一处',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '花毯卷动派：power2.inOut 螺旋卷入卷出，运动沿装饰曲线而非直线',
      entranceStyle: '描边生长（ent-draw-on）铅笔线先行勾形再上色 + 螺旋卷入（trn-shape-morph 思想）',
      transitionStyle: '图形匹配（trn-graphic-match）螺旋接圆月 + 世界横移（trn-world-pan）层叠平面剧场换幕',
      notes: '同心圆与螺旋构图的视线卷入：元素沿螺旋路径入场；层叠剧场纵深走 cho-parallax-layers（平面层平移不透视）；夜昼切换用色域整体过渡（trn-color-carry）',
    },
    mediumClaim: 'watercolor and pencil illustrated animation frame on textured paper',
    texture: {
      heroTexture: '水彩纸纹+铅笔底稿线残留+水彩晕染',
      secondary: ['泥金装饰边框', '手抄本花边'],
      grainLevel: 2,
      grainPromptWord: 'watercolor paper texture, visible pencil construction lines',
      edgeQuality: '程式化几何轮廓，装饰曲线流畅',
      agingLevel: 'illuminated manuscript（中世纪手抄本泥金）',
    },
    lighting: {
      model: '平面装饰光——无投影或程式化剪影影；光以色域切换表达（白昼米金/黄昏赭红/夜靛蓝）（flat decorative lighting, mood conveyed by palette shifts）',
      shadow: '无投影；程式化剪影影可作装饰',
      gradeName: 'celtic-parchment',
    },
    eraArtifacts: ['水彩纸纹', '铅笔稿线残留', '泥金装饰边框与花边'],
    promptKit: {
      styleSuffix:
        'cinematic still, Irish folklore animation in the style of Cartoon Saloon and The Secret of Kells, medieval illuminated-manuscript flatness with celtic spirals and triskele knots, layered theatrical planes without perspective depth, palette of parchment cream #F2E8CE, forest green #2E5E4E, fox ochre #C9702E, sea-mist blue #3E6B8C and gilded yellow #E8C94A, watercolor paper texture with visible pencil construction lines, stylized geometric trees and flowing wolf shapes, concentric circular composition pulling the eye inward, decorative border ornaments, warm mythic storybook wonder',
      negativePrompt:
        'no 3D perspective depth, no realistic anatomy, no photorealism, no cast shadows, no lens effects, no gritty texture, no neon colors, no manga style, no cluttered detail, no text, no watermark',
      paletteLine:
        'Palette: parchment cream #F2E8CE, celtic forest green #2E5E4E, fox ochre #C9702E, sea-mist blue #3E6B8C, manuscript red #8C2E2E, gilded yellow #E8C94A',
      bannedWords: ['3D perspective', 'realistic anatomy', 'photorealism', 'cast shadows', 'neon', 'manga'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E8CE',
        '--primary': '#2E5E4E',
        '--secondary': '#3E6B8C',
        '--accent': '#C9702E',
        '--accent-2': '#E8C94A',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '民俗而灵性，像一页中世纪手抄本活成会讲故事的花毯',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'illuminated-manuscript wonder, spiral folkloric ornament, storybook tapestry flatness',
    },
    temperature: {
      axis: 'warm',
      register: 'parchment-warm',
      kelvinHint: '',
      promptWords: 'parchment cream ground with forest green, fox ochre and gilded yellow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'watercolor paper with pencil ghosts',
      imperfection: 'pencil underdrawing remnants, watercolor blooms, gilt border wear',
      promptWords: 'watercolor paper texture, pencil sketch lines showing through, gilded ornament accents',
    },
    referenceAnchors: [
      { term: 'medieval illuminated manuscript flatness', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '手抄本锚会取消透视并把自然物程式化为几何纹样，写实透视需求与本语法互斥' },
      { term: 'Cartoon Saloon Irish folklore trilogy look', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '锚牵涉 Cartoon Saloon 在版权 IP，会拖入凯尔经螺旋与狼行者森林母题；限工艺引用，避免角色本体' },
    ],
    lightingScript: {
      keySource: 'none: flat decorative light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows or stylized silhouette shadows only',
      rim: 'none',
      atmosphere: 'mood carried by palette shifts, day cream-gold to night indigo',
      contrastRatio: 'flat ornamental field',
      promptLine: 'flat decorative lighting, stylized silhouette shadows, mood conveyed by palette shifts',
    },
    feelLexicon: [
      { feel: '螺旋卷心', channel: 'composition', promptPhrase: 'concentric spirals and triskele knots curling the eye toward the center', avoidWords: ['realistic perspective depth'] },
      { feel: '剧场层叠', channel: 'composition', promptPhrase: 'parallel theatrical layers of foreground, midground and background', avoidWords: ['vanishing-point corridors'] },
      { feel: '手作证据', channel: 'surface', promptPhrase: 'watercolor grain and pencil underdrawing left visible', avoidWords: ['clean vector finish'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic vanishing-point perspective', insteadSay: 'medieval flatness with stacked parallel planes', severity: 'hard' },
      { avoid: 'volumetric light and shadow', insteadSay: 'flat decorative color fields shifting with mood', severity: 'hard' },
      { avoid: 'erasing the hand', insteadSay: 'pencil lines and watercolor blooms as craft evidence', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：羊皮纸底、平面层叠舞台、凯尔特螺旋母题、水彩纸纹+铅笔线、泥金点缀。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the manuscript flatness and spiral ornament, change only the tale。',
    design: `# DESIGN：凯尔特装饰平面（cn-cartoon-saloon）v1.0

## 一、风格宣言

- 第一眼感觉：一页中世纪手抄本活了——森林卷成螺旋，女孩的脸是正的、脚是侧的，整个世界是一张会讲故事的花毯。
- 来源考证：爱尔兰 Cartoon Saloon 工作室（基尔肯尼）「爱尔兰民俗三部曲」——《凯尔经的秘密》（2009）《海洋之歌》（2014）《狼行者》（2020），三获奥斯卡提名：中世纪凯尔经泥金装饰的螺旋与三叶结、正侧面混用的平面透视、水彩纸纹与铅笔稿线并存。
- 一句话 DNA：中世纪手抄本的平面性＋凯尔特螺旋装饰——世界是一张会讲故事的花毯。
- 温度与性格：暖｜民俗、装饰性、灵性。
- 适用：民俗神话、森林生态、海洋传说、书籍史；不适用：写实透视与现代都市题。

## 二、复刻钥匙

1. 中世纪平面性＋层叠剧场纵深（前中后景平行排列，无透视）。
2. 凯尔特螺旋/三叶结装饰母题与同心圆构图（视线卷向中心）。
3. 水彩纸纹＋铅笔稿线的手作证据。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E8CE | parchment cream | 羊皮纸米底 |
| 主色 | #2E5E4E | celtic forest green | 凯尔特森林绿 |
| 次色 | #3E6B8C | sea-mist blue | 海雾蓝 |
| 强调一 | #C9702E | fox ochre | 狐狸赭橙 |
| 强调二 | #E8C94A | gilded yellow | 泥金黄 |

- 规律：手抄本赤 #8C2E2E 作仪式色；羊皮纸暖底上中饱和民俗色；同屏一个主色域＋泥金点缀；夜景转靛蓝但保持平面性。

## 四、光线模型

- 模型：平面装饰光——无投影或程式化剪影影；光以色域切换表达（白昼米金/黄昏赭红/夜靛蓝）。
- 英文描述词：flat decorative lighting, stylized silhouette shadows, mood conveyed by palette shifts。
- 调色名：celtic-parchment。

## 五、质感与年代伪影

- 纸纹 2 档（watercolor paper texture）——水彩纸纹＋铅笔底稿线残留＋水彩晕染。
- 伪影：泥金装饰边框、手抄本花边可入画。
- 做旧等级：中世纪手抄本泥金。

## 六、画幅与构图律

- 画幅：1.85:1，画面可嵌手抄本花边框。
- 铁律：同心圆与螺旋构图（视线卷向中心）；对称装饰框；分层剧场式纵深（前中后景平行排列）。
- 无透视纵深的层叠平面舞台（medieval flatness）；角色正侧面混用。

## 七、图形与材质语言

- 形状基元：凯尔特螺旋、三叶结、同心圆；树冠是圆、狼群是流线、雨是斜排线。
- 角色语言：圆脸大眼、身体几何化——一切自然物程式化为几何。
- 材质隐喻：泥金=神圣、水彩晕染=自然呼吸、铅笔线=手作温度。

## 八、媒介宣称

- mediumClaim：watercolor and pencil illustrated animation frame on textured paper。
- 表面处理：水彩纸面哑光，禁光效。

## 九、字体图文

- 标题：思源宋体 Heavy（手抄本泥金标题）；正文：思源宋体。
- 图内文字政策：图像生成默认 no text；渲染层标题可配泥金首字母式装饰。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic still, Irish folklore animation in the style of Cartoon Saloon and The Secret of Kells, medieval illuminated-manuscript flatness with celtic spirals and triskele knots, layered theatrical planes without perspective depth, palette of parchment cream #F2E8CE, forest green #2E5E4E, fox ochre #C9702E, sea-mist blue #3E6B8C and gilded yellow #E8C94A, watercolor paper texture with visible pencil construction lines, stylized geometric trees and flowing wolf shapes, concentric circular composition pulling the eye inward, decorative border ornaments, warm mythic storybook wonder"
- 负面短语："no 3D perspective depth, no realistic anatomy, no photorealism, no cast shadows, no lens effects, no gritty texture, no neon colors, no manga style, no cluttered detail, no text, no watermark"
- 色板行："Palette: parchment cream #F2E8CE, celtic forest green #2E5E4E, fox ochre #C9702E, sea-mist blue #3E6B8C, manuscript red #8C2E2E, gilded yellow #E8C94A"
- 冲突禁词：3D perspective / realistic anatomy / photorealism / cast shadows / neon / manga。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：花毯卷动派——power2.inOut 螺旋卷入卷出，运动沿装饰曲线而非直线。
- 运镜纪律：元素沿螺旋路径入场；层叠剧场纵深走 cho-parallax-layers（平面层平移不透视）。
- 入场：ent-draw-on 铅笔线先行勾形再上色、螺旋卷入（trn-shape-morph 思想）；转场：trn-graphic-match 螺旋接圆月、trn-world-pan 平面剧场换幕。
- 夜昼切换用色域整体过渡（trn-color-carry）。
- 禁忌：透视推轨、写实物理、投影光效动画。

## 十二、禁止项与验收清单

- 禁止真实透视与 3D 纵深；禁止写实解剖；禁止投影与光效；禁止装饰母题缺席。
- [ ] 1. 世界是平的——层叠平面无透视。
- [ ] 2. 螺旋或结绳纹至少一处。
- [ ] 3. 水彩纸纹与铅笔稿线可见。
- [ ] 4. 角色几何化，正侧面混用。
- [ ] 5. 光以色域切换表达，无投影。
`,
    builtIn: true,
  },
  {
    id: 'cn-nouvelle-vague',
    name: '新浪潮胶片原色',
    nameEn: 'Nouvelle Vague Film Primaries',
    category: '电影视觉',
    description:
      '六十年代巴黎街头的手持摄影机：红白蓝三原色被当颜料用，墙纸与戏服故意撞色，褪色暖白的日光胶片上跳切、字卡、看向镜头。轻盈的知识分子气——严肃的问题，散步着讲。',
    suitableFor: '思想史与哲学、社会学街头观察、语言与符号学、随笔式观点科普',
    palette: {
      bg: '#F6EFE4',
      primary: '#2B2B33',
      secondary: '#E96A8D',
      accent: ['#D22B2B', '#2A63B0'],
    },
    fonts: { display: '思源宋体 Bold（平装书封面衬线）', body: '思源宋体 / Noto Serif SC' },
    mood: ['轻盈', '俏皮', '知性', '胶片'],
    forbidden: [
      '禁止现代重调色（青橙分离/漂白旁通/HDR 感）',
      '禁止暗黑颗粒惊悚氛围',
      '禁止数字锐利高清感（必须有胶片的柔）',
      '禁止霓虹辉光与电气色',
      '禁止史诗大场面（守住街头与房间的尺度）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '跳切的俏皮：power2.out 轻快落位，节奏自由散拍，允许突然定格',
      entranceStyle: '随性滑入（ent-slide-fade）与字卡弹出（txt-keyword-pop），像随手贴上的便签',
      transitionStyle: '跳切（trn-jump-cut）是本体，辅以硬切（trn-hard-cut）；章节用整屏红/蓝色卡',
      notes: '跳切纪律：同机位跳进 10-20% 时间轴制造省略感；定格（emp-hit-stop）配画外音式字幕；字卡用衬线大字居中',
    },
    mediumClaim: 'faded vintage color film print with handheld street-level framing',
    texture: {
      heroTexture: '褪色彩色胶片颗粒与片门微抖',
      secondary: ['平涂色块的海报感', '铅笔式随手圈注'],
      grainLevel: 2,
      grainPromptWord: 'soft vintage film grain, gentle gate weave',
      edgeQuality: '胶片柔边，无数字锐化',
      agingLevel: '胶片褪色约 15%，暖白纱蒙罩',
    },
    lighting: {
      model: '自然日光——窗光、海边光、阴天亮光，禁人工戏剧光（natural available daylight, no artificial dramatic lighting）',
      shadow: '日光软影，无戏剧硬影',
      gradeName: 'faded-tricolore',
    },
    eraArtifacts: ['胶片颗粒', '片门微抖 gate weave', '整屏色卡字幕卡'],
    promptKit: {
      styleSuffix:
        'french new wave film look, faded warm cream daylight #F6EFE4, playful tricolore accents of poster red #D22B2B and cobalt blue #2A63B0 with wallpaper pink #E96A8D, flat painterly color blocks, handheld street-level framing with candid jump-cut energy, soft vintage film stock fading, gentle gate weave and grain, cafe interiors and seaside light, breezy intellectual charm, mid-century paperback typography spirit',
      negativePrompt:
        'no modern heavy color grading, no teal and orange blockbuster look, no dark gritty shadows, no digital sharpness, no neon glow, no epic wide vistas, no glossy commercial finish, no text, no watermark',
      paletteLine:
        'Palette: faded film cream #F6EFE4, soft ink #2B2B33, wallpaper pink #E96A8D, poster red #D22B2B, cobalt blue #2A63B0',
      bannedWords: ['blockbuster grading', 'gritty', 'neon', 'epic', 'glossy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F6EFE4',
        '--primary': '#2B2B33',
        '--secondary': '#E96A8D',
        '--accent': '#D22B2B',
        '--accent-2': '#2A63B0',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '轻盈而知性，像红白蓝当颜料、散步着讲严肃问题的巴黎街头',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'breezy intellectual charm, candid jump-cut energy, paperback-cover lightness',
    },
    temperature: {
      axis: 'warm',
      register: 'faded-daylight-warm',
      kelvinHint: 'overcast Paris daylight',
      promptWords: 'faded warm cream daylight veiling playful tricolore accents',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'faded film print paper',
      imperfection: 'soft vintage grain, gentle gate weave, fifteen-percent fade',
      promptWords: 'soft vintage film stock fading, gentle gate weave and grain',
    },
    referenceAnchors: [
      { term: 'faded 1960s color film print', type: 'filmStock', strength: 'primary', legality: 'safe', contentLeak: '褪色胶片锚会给全画蒙暖白纱并压低饱和，高饱和直出与数字锐度诉求与本工艺互斥' },
      { term: 'French New Wave street cinema', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '新浪潮锚会拖入巴黎咖啡馆、字卡与看向镜头的人物母题，非都市题材需声明场景' },
    ],
    lightingScript: {
      keySource: 'natural available daylight',
      direction: 'window light, seaside light, overcast brightness',
      quality: 'soft',
      fillAndShadow: 'soft daylight shadows, no artificial dramatic lighting ever',
      rim: 'none',
      atmosphere: 'breezy street air',
      contrastRatio: 'low-medium natural 3:1',
      promptLine: 'natural available daylight, window light, overcast softness, no artificial dramatic lighting',
    },
    feelLexicon: [
      { feel: '原色当颜料', channel: 'color', promptPhrase: 'poster red and cobalt blue as flat painterly blocks pasted on the scene', avoidWords: ['teal and orange', 'modern grading'] },
      { feel: '街头手持', channel: 'composition', promptPhrase: 'handheld street-level framing with candid imperfection', avoidWords: ['epic wide vistas', 'tripod formality'] },
      { feel: '知识分子轻盈', channel: 'combo', promptPhrase: 'cafe conversations and seaside strolls carrying serious ideas lightly', avoidWords: ['gritty', 'dark thriller mood'] },
    ],
    negativeDiscipline: [
      { avoid: 'modern heavy color grading', insteadSay: 'faded warm-white veil over soft vintage film color', severity: 'hard' },
      { avoid: 'digital sharpness', insteadSay: 'film softness with gentle grain and gate weave', severity: 'hard' },
      { avoid: 'epic scale', insteadSay: 'street and room scale, always human-sized', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：暖白纱褪色 15%、红白蓝平涂色块、街头手持尺度、自然日光无戏剧光。同章节同批生成并冻结参数；跨章节以章首验收图为风格参考，声明 keep the faded tricolore language and street scale, change only the conversation。',
    design: `# DESIGN：新浪潮胶片原色（cn-nouvelle-vague）v1.0

## 一、风格宣言

- 第一眼感觉：六十年代巴黎街头的一台手持摄影机，红裙红得像海报，蓝门蓝得像国旗，时间被跳切剪出呼吸的洞。
- 来源考证：法国新浪潮（Nouvelle Vague，1958-1968）——戈达尔《狂人皮埃罗》（1965）把红白蓝三原色当颜料；雅克·德米《瑟堡的雨伞》（1964）让墙纸与戏服撞出糖果色；手持摄影、自然光、跳切与字卡是运动的技术签名。
- 一句话 DNA：原色当颜料＋褪色日光胶片——严肃的问题，散步着讲。
- 温度与性格：暖｜轻盈、俏皮、知性。
- 适用：思想随笔、社会观察、符号学；不适用：史诗大场面与暗黑惊悚。

## 二、复刻钥匙

1. 红白蓝原色以平涂色块出现，像贴在画面上而非长在场景里。
2. 褪色纪律：所有颜色蒙一层暖白纱（胶片老化约 15%），禁高饱和直出。
3. 街头手持取景＋整屏色卡衬线字卡＋跳切省略感。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F6EFE4 | faded film cream | 褪色暖白：日光、纸、墙 |
| 主色 | #2B2B33 | soft ink | 软墨：文字、线条（非纯黑） |
| 次色 | #E96A8D | wallpaper pink | 墙纸粉：大色块、室内布景 |
| 强调一 | #D22B2B | poster red | 海报红：主角物、关键词 |
| 强调二 | #2A63B0 | cobalt blue | 钴蓝：对位色、章节卡 |

- 规律：红 ≤12%、蓝 ≤8% 面积配额；撞色房间——背景色块与主体服装色刻意相撞，撞色即视觉事件。

## 四、光线模型

- 模型：自然日光——窗光、海边光、阴天亮光，禁人工戏剧光。
- 英文描述词：natural available daylight, window light, overcast softness, no artificial dramatic lighting。
- 调色名：faded-tricolore。

## 五、质感与年代伪影

- 胶片颗粒 2 档（soft vintage film grain）＋片门微抖（gentle gate weave）。
- 边缘品质：胶片柔边，禁数字锐化；做旧等级：褪色 15% 暖白纱。
- 年代伪影：整屏色卡字幕卡、铅笔式随手圈注。

## 六、画幅与构图律

- 画幅：1.66:1 欧洲宽幅气质（工作台内按项目比例适配）。
- 铁律：街头手持构图，允许微晃与不完美取景；人物可看向镜头（打破第四墙）。
- 字卡文化：整屏色卡（红底或蓝底）＋居中衬线大字是章节语法。
- 尺度纪律：永远是街头与房间的尺度，禁航拍史诗大全景。

## 七、图形与材质语言

- 平涂色块＋胶片颗粒；图形语言像杂志拼贴：箭头手绘、下划线随性、圈注像铅笔。
- 图表随笔化：折线像钢笔速写，数据标注像页边笔记。
- 材质隐喻：平装书纸面、咖啡馆玻璃、海报油墨。

## 八、媒介宣称

- mediumClaim：faded vintage color film print with handheld street-level framing。
- 表面处理：胶片哑光，禁光泽商业质感。

## 九、字体图文

- 标题：思源宋体 Bold（平装书封面式大字，可全屏字卡）；正文：思源宋体，行距 1.85 倍。
- 图内文字政策：图像生成默认 no text；字卡由渲染层排版（红/蓝底居中衬线）。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "french new wave film look, faded warm cream daylight #F6EFE4, playful tricolore accents of poster red #D22B2B and cobalt blue #2A63B0 with wallpaper pink #E96A8D, flat painterly color blocks, handheld street-level framing with candid jump-cut energy, soft vintage film stock fading, gentle gate weave and grain, cafe interiors and seaside light, breezy intellectual charm, mid-century paperback typography spirit"
- 负面短语："no modern heavy color grading, no teal and orange blockbuster look, no dark gritty shadows, no digital sharpness, no neon glow, no epic wide vistas, no glossy commercial finish, no text, no watermark"
- 色板行："Palette: faded film cream #F6EFE4, soft ink #2B2B33, wallpaper pink #E96A8D, poster red #D22B2B, cobalt blue #2A63B0"
- 冲突禁词：blockbuster grading / gritty / neon / epic / glossy。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：跳切的俏皮——power2.out 轻快落位，节奏自由散拍，允许突然定格。
- 跳切纪律：同机位跳进 10-20% 时间轴制造省略感（trn-jump-cut 是本体）。
- 入场：ent-slide-fade 随性滑入、txt-keyword-pop 字卡弹出；转场：trn-jump-cut、trn-hard-cut；章节整屏红/蓝色卡。
- 定格（emp-hit-stop）配画外音式字幕。
- 禁忌：匀速漂移、重手法堆叠、史诗推轨。

## 十二、禁止项与验收清单

- 禁止现代重调色；禁止暗黑惊悚；禁止数字锐利；禁止霓虹辉光；禁止史诗大场面。
- [ ] 1. 红白蓝以平涂色块出现，面积配额未超。
- [ ] 2. 全画蒙暖白纱，吸管抽查无高饱和直出色。
- [ ] 3. 取景是街头/房间尺度，允许手持微晃。
- [ ] 4. 胶片颗粒与片门微抖可见，无数字锐化。
- [ ] 5. 并排缩略图与已验收帧同属一卷「褪色的巴黎」。
`,
    builtIn: true,
  },
]
