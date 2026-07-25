import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 C · 日式美学（10 个）。
 * 调研锚点：日本传统色体系（DIC 传统色/和色数据库的生成り・墨・藍・朱・若草・桜等 hex）、
 * 藍摺絵与普鲁士蓝套版工艺、昭和セル画的赛璐璐质感、海报颜料（不透明水彩）背景美术工法、
 * 逆光空色渐变的光影拆解、日常窗光与浅景深摄影、City Pop 喷绘封面美学、
 * 枯山水砂纹与間的构图纪律、爆发系效果作画（冲击帧/速度线/描绘光斑）、物哀的桜色淡彩。
 * 结构遵循核心种子（style-seeds.ts）的七章 DESIGN 黄金样本；
 * promptKit.styleSuffix 为逐字锁定区（40-80 词），英文 prompt 只用流派/媒介/工艺词，
 * 不出现工作室名与在世作者名。
 */
export const JAPANESE_AESTHETICS_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'ma-minimal-white',
    name: '間白极简',
    nameEn: 'Ma Minimal White',
    category: '日式美学',
    description: '原研哉/无印良品式的"空"哲学：生成り白底上只放一个焦点，墨色细字、一点朱红。留白不是剩余而是容器——观众把想象放进去。',
    suitableFor: '设计哲学、认知与思维方法、极简生活科学、任何需要沉思感与高级感的观点型科普',
    palette: {
      bg: '#FBF7F0',
      primary: '#1C1C1C',
      secondary: '#AFAFB0',
      accent: ['#DF4840'],
    },
    fonts: { display: '思源黑体 Light / Noto Sans JP Light', body: '思源黑体 / Noto Sans SC' },
    mood: ['空', '沉思', '克制', '高级'],
    forbidden: ['留白低于六成（空即结构，填满即违规）', '第二种彩色（朱红唯一且极小）', '渐变、投影与立体效果', '装饰性图形与花边', '一屏出现两个信息焦点'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '呼吸般的克制：power2.out 极缓浮现，sine.inOut 微漂，过冲为 0，静止是主旋律',
      entranceStyle: '模糊聚焦（ent-blur-focus）单元素浮现与基线升起（txt-mask-rise）；一次只出现一个元素',
      transitionStyle: '失焦叠化（trn-defocus-dissolve)与留白呼吸切：旧元素先退净，白场停 1-2 拍再进新元素',
      notes: '間的纪律：任何切换前静止 2-3 拍（约 1.5-2s)，停顿本身就是内容；一屏一信息；朱红点只在结论时刻出现一次',
    },
    mediumClaim: 'minimal Japanese print design on unbleached ivory paper with vast empty space',
    promptKit: {
      styleSuffix:
        'japanese minimal poster design, vast unprinted ivory paper background #FBF7F0, a single small focal element placed off-center on a strict grid, thin sumi ink line work and small typography in charcoal #1C1C1C, one tiny vermilion #DF4840 accent dot like a seal, silver-gray #AFAFB0 hairline rules, over sixty percent empty negative space, serene contemplative stillness, flat matte print finish, no gradients, no shadows, no photorealism',
      negativePrompt:
        'no clutter, no decorative ornaments, no gradients, no drop shadows, no bright saturated colors beyond the single vermilion dot, no photorealism, no busy backgrounds, no text, no watermark',
      paletteLine:
        'Palette: unbleached ivory #FBF7F0, sumi charcoal #1C1C1C, silver gray #AFAFB0, vermilion #DF4840',
      bannedWords: ['cluttered', 'ornate', 'colorful', 'photorealistic', 'gradient'],
    },
    firstImpression: {
      oneLiner: '空而高级，像美术馆白墙上只落了一枚朱印的展签',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'vast unprinted ivory emptiness, one off-center focal element, seal-like vermilion dot',
    },
    temperature: {
      axis: 'warm',
      register: 'unbleached-serene',
      kelvinHint: '生成り暖白，非死白',
      promptWords: 'unbleached ivory warmth carrying charcoal ink coolness',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'fine uncoated paper under fingertips',
      imperfection: 'paper grain under three percent, nothing else',
      promptWords: 'flat matte print finish on unbleached paper, hairline rules, zero gloss',
    },
    referenceAnchors: [
      { term: 'Japanese minimal poster design', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出日文假名排版与品牌 logo 位，需声明 no text' },
      { term: 'MUJI-school emptiness philosophy（原研哉一派）', type: 'movement', strength: 'secondary', legality: 'avoid', contentLeak: '在世设计师与品牌名，生产 prompt 禁用；此锚会带出无印良品地平线广告与商品摄影' },
    ],
    lightingScript: {
      keySource: 'none, flat print light（无光效纸面）',
      direction: 'not applicable',
      quality: 'flat',
      fillAndShadow: 'no shadows, hierarchy by ink density and placement',
      rim: 'none',
      atmosphere: 'still gallery air',
      contrastRatio: 'sumi ink on ivory, quiet reading contrast',
      promptLine: 'flat matte print rendering with no shadows, tonal hierarchy from sumi ink density on unbleached ivory',
    },
    feelLexicon: [
      { feel: '間（留白即容器）', channel: 'composition', promptPhrase: 'over sixty percent empty negative space holding one focal point', avoidWords: ['cluttered', 'busy background'] },
      { feel: '一点朱', channel: 'color', promptPhrase: 'one tiny vermilion accent dot like a seal', avoidWords: ['colorful', 'multiple accents'] },
      { feel: '沉思的静', channel: 'combo', promptPhrase: 'serene contemplative stillness in flat matte print', avoidWords: ['dynamic', 'dramatic'] },
    ],
    negativeDiscipline: [
      { avoid: 'filling the emptiness', insteadSay: 'over sixty percent unprinted ivory space', severity: 'hard' },
      { avoid: 'a second accent color', insteadSay: 'one single vermilion dot at most two percent of the frame', severity: 'hard' },
      { avoid: 'gradients shadows and 3D effects', insteadSay: 'flat matte print with hairline rules only', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：生成り白 #FBF7F0 底、留白 ≥60%、墨色细字、朱点至多一处。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the focal object, keep the emptiness ratio, ink weight and single vermilion rule the same。',
    design: `# 视觉规范：間白极简

## 风格定位

一张几乎什么都没有的纸。生成り（未漂白）的暖白底上，只有一个小小的焦点、几行墨色细字、一枚针尖大的朱红。空白不是"还没放东西"，而是刻意搭建的容器——观众的注意力与想象在里面回响。西式极简做减法是为了清晰，間白做减法是为了邀请。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FBF7F0 | 生成り白：未漂白纸底，禁死白 | 约 75% |
| 主色 | #1C1C1C | 墨色：细字、主线条 | 约 15% |
| 结构色 | #AFAFB0 | 銀鼠：发丝线、注释、极浅分隔 | 约 8% |
| 强调 | #DF4840 | 朱色：一点朱，如落印 | ≤2% |

- 朱红一屏至多一处，面积不超过一枚印章的量级，只标"最重要的一件事"。
- 全画面无渐变、无投影：层次只靠墨的深浅与位置的疏密。

## 字体

- 标题：思源黑体 Light（回退 Noto Sans JP Light），细字重、字距放宽 0.08em
- 正文：思源黑体（回退 Noto Sans SC），小字号、行距 1.9 倍
- 字号阶梯：48 / 30 / 20 / 15px——整体比常规小一档，字小而白多即气质

## 构图与版式

- 一屏一信息：单一焦点元素置于三分线交点或黄金分割位，绝不居中填满
- 留白 ≥60%：空白是结构材料，元素之间的距离比元素本身更被设计
- 字幕安全区：底部 12% 高度留空，两侧各留 6% 边距，任何元素不得进入
- 视线动线极短：焦点→注释→朱点，三步看完，然后是安静

## 图形与材质语言

- 发丝线（0.5-1px）与小图形：几何但不锋利，方直中带一点纸的柔
- 纸纹极轻（不透明度 3% 以内），像高级道林纸的肌理
- 图标语言为"物的剪影"：一只碗、一枚种子，单色墨绘，无描边堆叠
- 朱点可以是圆点、短竖线或小方印，永远是画面里唯一的彩色

## 图像生成提示词修饰段

japanese minimal poster design, vast unprinted ivory paper background #FBF7F0, a single small focal element placed off-center on a strict grid, thin sumi ink line work and small typography in charcoal #1C1C1C, one tiny vermilion #DF4840 accent dot like a seal, silver-gray #AFAFB0 hairline rules, over sixty percent empty negative space, serene contemplative stillness, flat matte print finish, no gradients, no shadows, no photorealism

## 复刻钥匙

- **留白 ≥60%**：空白是刻意搭建的容器而非剩余，填满即违规。
- **一点朱如落印**：全画唯一彩色是印章量级的朱红，出现第二处彩色即破戒。
- **生成り暖白**：底色必须是未漂白纸的微暖白，死白 #FFFFFF 即失去纸的体温。

## 禁止项

- 禁止留白低于六成、一屏多焦点
- 禁止朱红之外的任何彩色
- 禁止渐变、投影、立体与发光效果
- 禁止装饰性花边、图案填充与无意义图形
- 禁止死白 #FFFFFF 背景（必须是生成り暖白）
`,
    builtIn: true,
  },
  {
    id: 'aizuri-woodblock',
    name: '藍摺浮世绘',
    nameEn: 'Aizuri Blue Woodblock',
    category: '日式美学',
    description: '江户末期"藍摺絵"：普鲁士蓝一色统治整张版画，深藍主版勾线、縹色套版铺水、浅葱做浪尖，唯一的第二色是一枚朱印。北斋/广重时代的单色蓝宇宙。',
    suitableFor: '海洋与流体力学、气象与台风、水文地理、江户科学史、任何以"水"为主角的题材',
    palette: {
      bg: '#F1E8D7',
      primary: '#0F2540',
      secondary: '#006284',
      accent: ['#00A3AF', '#DF4840'],
    },
    fonts: { display: '思源宋体 Heavy / Noto Serif JP', body: '思源宋体 / Noto Serif SC' },
    mood: ['程式', '静谧张力', '单色纪律', '江户'],
    forbidden: ['蓝与一枚朱印之外的任何色相（藍摺=单色蓝纪律）', '西式光影与投影', '写实水面渲染（浪必须程式化）', '无主版墨线的形（一切形由深藍勾勒）', '平滑数字渐变（渐变只许 bokashi 晕染带）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '摺师换版的节奏：power2.inOut 逐层显影，横向卷轴平移，动作矜持无弹性',
      entranceStyle: '深藍主版先行描画（ent-draw-on），套色版逐层"印"上（ent-mask-reveal）',
      transitionStyle: '整体推移（trn-push）横向卷轴与浪形遮罩擦除（trn-wipe-mask）；禁快切',
      notes: '套版节奏：每层落版间隔 0.3-0.5s；bokashi 渐变带用遮罩缓移模拟手工拓晕；朱印全片落款一次（ent-pop-scale 过冲 ≤4%）',
    },
    mediumClaim: 'blue-monochrome Edo woodblock print on washi paper with bokashi gradation',
    promptKit: {
      styleSuffix:
        'aizuri-e blue woodblock print style, monochromatic prussian blue palette on cream washi paper #F1E8D7, deep indigo-blue keyblock outlines #0F2540 defining stylized waves and clouds, layered flat blue tones #006284 with bokashi hand-wiped gradations, one small vermilion #DF4840 seal accent only, patterned foam curls and ripple motifs, visible washi fiber texture, slight woodblock registration offset, flat decorative Edo print aesthetic, no western shading, no photorealism',
      negativePrompt:
        'no full-color palette beyond blue and one vermilion accent, no western light and shadow, no photorealism, no 3D render, no smooth digital gradients except bokashi bands, no modern objects, no neon colors, no text, no watermark',
      paletteLine:
        'Palette: washi cream #F1E8D7, deep indigo blue #0F2540, hanada blue #006284, pale asagi cyan #00A3AF, vermilion seal #DF4840',
      bannedWords: ['full color', 'western shading', 'photorealistic', 'neon', 'realistic water'],
    },
    firstImpression: {
      oneLiner: '静谧而程式，像江户的海把整张纸连天都染成了蓝',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'blue-monochrome woodblock world, keyblock outlines, bokashi gradation band',
    },
    temperature: {
      axis: 'cool',
      register: 'edo-print-serene',
      kelvinHint: '普鲁士蓝冷相坐在米纸暖底上',
      promptWords: 'prussian blue coolness resting on warm washi cream',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'washi fiber holding layered ink',
      imperfection: 'slight woodblock registration offset, visible paper fiber',
      promptWords: 'visible washi texture, flat layered inks, slight registration offset',
    },
    referenceAnchors: [
      { term: 'aizuri-e blue woodblock printing', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '易带出江户人物与和服形象，科普帧需按题材声明主体' },
      { term: 'Hokusai-Hiroshige wave tradition（北斋/广重）', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '已故浮世绘师名；此锚会带出神奈川冲浪的具体浪形与富士山剪影' },
    ],
    lightingScript: {
      keySource: 'none, flat print（版画无光照）',
      direction: 'not applicable',
      quality: 'flat',
      fillAndShadow: 'no shadows, depth by four blue value steps',
      rim: 'none',
      atmosphere: 'one bokashi hand-wiped gradation band at sky or waterline',
      contrastRatio: 'deep indigo lines on cream washi',
      promptLine: 'flat decorative print with no western shading, aerial depth from four-step blue values, one bokashi gradation band',
    },
    feelLexicon: [
      { feel: '单色纪律', channel: 'color', promptPhrase: 'monochromatic prussian blue palette with one vermilion seal', avoidWords: ['full color', 'rainbow'] },
      { feel: '程式化的浪', channel: 'composition', promptPhrase: 'patterned foam curls and stylized wave motifs', avoidWords: ['realistic water', 'photorealistic splash'] },
      { feel: '摺师的手温', channel: 'surface', promptPhrase: 'washi fiber and slight registration offset', avoidWords: ['clean digital edges'] },
    ],
    negativeDiscipline: [
      { avoid: 'colors beyond blue and the seal', insteadSay: 'four blue values plus one vermilion seal only', severity: 'hard' },
      { avoid: 'western light and shadow', insteadSay: 'flat layered print tones with keyblock outlines', severity: 'hard' },
      { avoid: 'smooth digital gradients', insteadSay: 'one hand-wiped bokashi band as the only gradation', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：washi cream #F1E8D7 纸底、深藍主版勾线、蓝四阶近深远浅、朱印至多一枚。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the wave and subject arrangement, keep the blue discipline, keyblock lines and washi texture the same。',
    design: `# 视觉规范：藍摺浮世绘

## 风格定位

十九世纪二十年代，普鲁士蓝颜料进入江户，版画世界忽然只剩一种颜色也够用了。藍摺絵：整张画由深浅不同的蓝套印而成——深藍主版勾出万物轮廓，縹色铺满水与天，浅葱挑亮浪尖，天顶一条 bokashi 手工晕染带。唯一被允许的第二色，是角落一枚朱印。单色不是贫乏，是纪律带来的深度。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F1E8D7 | 和纸米白：纸即天光 | 约 35% |
| 主色 | #0F2540 | 深藍：主版墨线、近景深水 | 约 25% |
| 结构色 | #006284 | 縹色：中景水面、山影套版 | 约 30% |
| 强调-浅 | #00A3AF | 浅葱：浪尖、水花、高光版 | ≤8% |
| 强调-朱 | #DF4840 | 朱印：落款、点睛 | ≤2% |

- 蓝分四阶（深藍/縹/浅葱/纸白），近深远浅即空气透视。
- 渐变只允许 bokashi 晕染带（天顶或水际一条），禁全画面平滑渐变。

## 字体

- 标题：思源宋体 Heavy（回退 Noto Serif JP），可竖排做题签
- 正文：思源宋体（回退 Noto Serif SC）
- 字号阶梯：60 / 38 / 26 / 18px；题签竖排置右上，朱印置左下

## 构图与版式

- 横卷式构图：视线随浪势/山势横向流动，前景大形压角
- 程式化图案语言：浪花卷成鹰爪弧、云成带状、雨成斜线阵
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，套版图形在其上收束
- 远近三层：近景主版细节最密，中景铺色，远景只剩淡縹剪影

## 图形与材质语言

- 主版线：2-3px 深藍轮廓线定义一切形，无线不成形
- 套版平涂：色块内部无笔触，块与块之间允许 1-2px 套版错位
- 和纸纤维纹理常驻（不透明度 4-5%），版木纹理在大色块中隐约透出
- bokashi 晕染：一条 8-15% 画面高度的手工渐变带，是本风格的身份证

## 图像生成提示词修饰段

aizuri-e blue woodblock print style, monochromatic prussian blue palette on cream washi paper #F1E8D7, deep indigo-blue keyblock outlines #0F2540 defining stylized waves and clouds, layered flat blue tones #006284 with bokashi hand-wiped gradations, one small vermilion #DF4840 seal accent only, patterned foam curls and ripple motifs, visible washi fiber texture, slight woodblock registration offset, flat decorative Edo print aesthetic, no western shading, no photorealism

## 复刻钥匙

- **蓝一色统治**：深藍/縹/浅葱/纸白四阶即全部世界，混入第二色相（朱印除外）即散架。
- **深藍主版勾线**：一切形由 2-3px 主版轮廓定义，无线之形即失去版画血统。
- **bokashi 晕染带**：天顶或水际一条手工拓晕是身份证，全画面平滑渐变即出戏。

## 禁止项

- 禁止蓝色系与一枚朱印之外的任何色相
- 禁止西式光影、投影与体积感
- 禁止写实水面与照片质感（浪必须程式化成图案）
- 禁止无主版勾线的形出现
- 禁止 bokashi 之外的平滑数字渐变
`,
    builtIn: true,
  },
  {
    id: 'showa-retro-cel',
    name: '昭和赛璐璐',
    nameEn: 'Showa Retro Cel',
    category: '日式美学',
    description: '七八十年代 TV 动画的赛璐璐质感：手涂平涂色块、深褐粗描边、硬边色影分界、整幅均匀的 16mm 胶片颗粒、偏暖的白点。怀旧但精神抖擞。',
    suitableFor: '科技史、复古电器与机械原理、太空竞赛年代、亚文化考古、怀旧向盘点',
    palette: {
      bg: '#F5E7C8',
      primary: '#3B2F2A',
      secondary: '#4E8A8B',
      accent: ['#D9503F', '#E8A33D'],
    },
    fonts: { display: '思源黑体 Heavy / DotGothic16 点缀', body: '思源黑体 / Noto Sans SC' },
    mood: ['怀旧', '元气', '胶片', '手作'],
    forbidden: ['现代数字动画的平滑渐变阴影（色影必须硬边分界）', '冷白点与高清锐利感（白点必须偏暖）', '颗粒只出现在背景（胶片颗粒必须均匀盖满全画）', '矢量完美线条（描线带手绘轻微不匀）', '荧光色与赛博配色'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '有限动画的果断：power3.out 快入急停，保持 2 拍/3 拍的顿挫感，禁丝滑长补间',
      entranceStyle: '方向滑入（ent-slide-fade）与硬切定格；角色入场后保持静止卡，只动局部',
      transitionStyle: '硬切（trn-hard-cut）为主食，重音用曝光闪切（trn-flash-cut，偏暖白）；横摇背景循环',
      notes: '赛璐璐纪律：动作走 8-12fps 观感的 2 拍/3 拍；强调用 emp-shake 短促两下；颗粒与轻微色渗常驻不参与动画',
    },
    mediumClaim: 'hand-painted retro cel animation frame photographed on warm 16mm film',
    promptKit: {
      styleSuffix:
        'retro Showa era cel animation style, hand-painted anime cel look with bold dark-brown outlines #3B2F2A, flat saturated paint zones with hard cel-shadow edges, warm faded palette of soft vermilion #D9503F, mustard amber #E8A33D and dusty teal #4E8A8B on a warm cream ground #F5E7C8, painterly gouache background, uniform 16mm film grain across the whole frame, slight color bleed at high-contrast edges, warm white point, nostalgic 1970s TV animation aesthetic, no digital gradients, no photorealism',
      negativePrompt:
        'no modern digital anime style, no smooth gradient shading, no clean vector lines, no photorealism, no cool white point, no grain-free areas, no pastel wash, no text, no watermark',
      paletteLine:
        'Palette: warm cream #F5E7C8, dark brown ink #3B2F2A, dusty teal #4E8A8B, soft vermilion #D9503F, mustard amber #E8A33D',
      bannedWords: ['modern anime', 'smooth gradient', 'photorealistic', 'vector', 'crisp digital'],
    },
    firstImpression: {
      oneLiner: '怀旧而元气，像老显像管里透出来的一格下午的动画',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'hand-painted cel look, hard shadow edges, warm 16mm grain, Showa TV afternoon',
    },
    temperature: {
      axis: 'warm',
      register: 'faded-tube-warm',
      kelvinHint: '暖白点，像旧显像管偏黄',
      promptWords: 'warm cream ground with faded vermilion amber and dusty teal, warm white point',
    },
    surface: {
      finish: 'eggshell',
      tactileWord: 'hand-painted cel with brush-even paint zones',
      imperfection: 'uniform 16mm film grain, slight color bleed at high-contrast edges, hand-wobble in outlines',
      promptWords: 'flat hand-painted paint zones, uniform film grain across the whole frame, slight color bleed',
    },
    referenceAnchors: [
      { term: '1970s Showa TV cel animation', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '易带出昭和机器人与美少女角色定型，需按题材声明主体' },
      { term: '16mm film telecine look', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加胶片齿孔与片框元素，需 no film frame borders' },
    ],
    lightingScript: {
      keySource: 'painted light, two-zone cel shading（画出来的光，两分色影）',
      direction: 'implied upper-left, consistent across cels',
      quality: 'hard',
      fillAndShadow: 'shadow is a second paint zone one step darker with hard edges',
      rim: 'block-shaped highlight patches on hair and metal',
      atmosphere: 'warm faded film air with uniform grain',
      contrastRatio: 'saturated but faded, warm mid contrast',
      promptLine: 'hard-edged two-zone cel shading with block highlights, warm white point, uniform 16mm film grain over everything',
    },
    feelLexicon: [
      { feel: '手涂平涂', channel: 'surface', promptPhrase: 'flat hand-painted paint zones with bold dark-brown outlines', avoidWords: ['smooth gradient shading', 'vector'] },
      { feel: '硬边色影', channel: 'light', promptPhrase: 'hard cel-shadow edges splitting light and dark', avoidWords: ['soft feathered shadow'] },
      { feel: '胶片体温', channel: 'combo', promptPhrase: 'uniform film grain and warm faded palette like a 1970s broadcast', avoidWords: ['crisp digital', 'cool white point'] },
    ],
    negativeDiscipline: [
      { avoid: 'smooth gradient shading', insteadSay: 'hard-edged flat cel shadow zones', severity: 'hard' },
      { avoid: 'cool white point and clean digital look', insteadSay: 'warm white point with uniform 16mm grain', severity: 'hard' },
      { avoid: 'perfect vector lines', insteadSay: 'bold dark-brown outlines with slight hand wobble', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：warm cream #F5E7C8 底、深褐 3-4px 描线、两分硬边色影、颗粒盖满全画。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject and pose, keep the cel shading, outline weight and film grain the same。',
    design: `# 视觉规范：昭和赛璐璐

## 风格定位

一格从七十年代 TV 动画里抽出来的赛璐璐片。颜料是手涂的：色块平得很坦率，亮部与暗部之间是一条干脆的硬边分界线；描线是深褐色的粗线，转角处带一点手绘的不匀。整幅画蒙着一层均匀的 16mm 胶片颗粒，白点偏暖——像老式显像管里透出来的下午。怀旧不是滤镜，是工艺链的证据。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F5E7C8 | 暖奶油：胶片暖白点的底 | 约 40% |
| 主色 | #3B2F2A | 深褐描线：轮廓、文字（代替纯黑） | 约 15% |
| 结构色 | #4E8A8B | 烟青：天空、机械、次级色块 | 约 25% |
| 强调-朱 | #D9503F | 软化朱红：主角、警示、热血 | 合计 ≤20% |
| 强调-金 | #E8A33D | 芥末琥珀：高光块、标题衬底 | 同上 |

- 全色板整体向暖褪一档：饱和但不鲜亮，像印刷褪色两成后的样子。
- 阴影是"第二块颜料"：同色相加深一档硬边平涂，禁羽化。

## 字体

- 标题：思源黑体 Heavy，可加同色描边与错位衬底色块（老片头字卡感）
- 正文：思源黑体（回退 Noto Sans SC）；数字点缀可用像素体 DotGothic16
- 字号阶梯：72 / 44 / 28 / 18px；标题字卡允许占满上 1/3 画面

## 构图与版式

- 电视安全框意识：主体集中在中央 80% 区域，四角留胶片呼吸
- 定格美学：构图像被摄影机拍下的一格赛璐璐，主体姿态张力十足
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距
- 背景与前景分离明确：背景是画出来的水粉，前景是贴上去的赛璐璐

## 图形与材质语言

- 描线系统：3-4px 深褐主线，粗细随形体轻微起伏，转角略出头
- 色影两分或三分：亮面/暗面（/高光块），一律硬边
- 胶片颗粒盖满全画（不透明度 5-6%），高对比边缘允许 1px 色渗
- 头发与金属用"块状高光"：一块浅色形状，不是渐变光泽

## 图像生成提示词修饰段

retro Showa era cel animation style, hand-painted anime cel look with bold dark-brown outlines #3B2F2A, flat saturated paint zones with hard cel-shadow edges, warm faded palette of soft vermilion #D9503F, mustard amber #E8A33D and dusty teal #4E8A8B on a warm cream ground #F5E7C8, painterly gouache background, uniform 16mm film grain across the whole frame, slight color bleed at high-contrast edges, warm white point, nostalgic 1970s TV animation aesthetic, no digital gradients, no photorealism

## 复刻钥匙

- **硬边色影两分**：亮暗之间一条干脆的分界线，羽化渐变即变成现代数字动画。
- **深褐粗描线**：3-4px 手绘感轮廓代替纯黑，矢量完美线即失去赛璐璐手温。
- **颗粒盖满+暖白点**：16mm 颗粒均匀覆盖全画、白点偏暖，冷白高清感即穿帮。

## 禁止项

- 禁止平滑渐变阴影与羽化边（色影必须硬边）
- 禁止冷白点与高清数字锐利感
- 禁止颗粒不均（胶片颗粒必须盖满整幅）
- 禁止矢量完美直线与机械圆（描线带手感）
- 禁止荧光色、霓虹辉光与赛博元素
`,
    builtIn: true,
  },
  {
    id: 'watercolor-pastoral',
    name: '水彩田园',
    nameEn: 'Pastoral Watercolor',
    category: '日式美学',
    description: '吉卜力式背景美术的工法气质：不透明水彩（海报颜料）画在打湿的纸上，大笔铺天空与远山，细笔只点几片叶。柔和绿蓝、自然光、看得见笔触的乡野。',
    suitableFor: '自然生态、农业与食物、季节与气候、植物学、乡野地理与人文自然',
    palette: {
      bg: '#F6F1E3',
      primary: '#3E4A3D',
      secondary: '#A8C97F',
      accent: ['#5E92B8', '#E3B85C'],
    },
    fonts: { display: '思源宋体 Bold / Noto Serif JP', body: '思源黑体 / Noto Sans SC' },
    mood: ['田园', '温润', '呼吸感', '自然光'],
    forbidden: ['写实照片与照片级渲染（必须是画出来的）', '描边线条（形由色块与明度差界定）', '荧光色与高饱和数字色', '硬边几何图形（自然界无直线）', '城市与科技元素入画'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '微风的节奏：sine.inOut 漂移、power2.out 缓入，一切像被风轻轻推着',
      entranceStyle: '水彩晕开式浮现（ent-blur-focus）与自下升起（ent-rise）；远景先淡入近景后到',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与田野横移（trn-world-pan）；章节用天色时段变化换场',
      notes: '云影与草浪挂 amb-float-drift 常驻缓漂（周期 10-15s 错峰）；一天时段靠色温渐变叙事；过冲 ≤3%',
    },
    mediumClaim: 'opaque poster-paint watercolor background art on wet paper',
    promptKit: {
      styleSuffix:
        'pastoral watercolor background art style, opaque poster-paint gouache on wet paper, soft atmospheric washes for sky and misty distant hills, fresh young-grass green #A8C97F meadows with a few crisp detailed leaves over broad strokes, gentle sky blue #5E92B8 and warm straw gold #E3B85C sunlight, deep moss green #3E4A3D accents, visible paper grain and brush texture, tranquil countryside natural light, hand-painted animation background feel, no photorealism, no digital gradients, no outlines',
      negativePrompt:
        'no photorealistic photography, no outlines, no neon or fluorescent colors, no hard geometric shapes, no digital gradient fills, no urban or tech elements, no dark horror mood, no text, no watermark',
      paletteLine:
        'Palette: paper cream #F6F1E3, moss green #3E4A3D, young-grass green #A8C97F, sky blue #5E92B8, straw gold #E3B85C',
      bannedWords: ['photorealistic', 'neon', 'geometric', 'outline', 'digital gradient'],
    },
    firstImpression: {
      oneLiner: '温润而透气，像背景美术师刚放下笔的一页湿纸乡野',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'opaque poster-paint washes on wet paper, misty distant hills, hand-painted countryside',
    },
    temperature: {
      axis: 'warm',
      register: 'natural-daylight-soft',
      kelvinHint: '自然天光微暖',
      promptWords: 'warm paper cream ground with young-grass green, sky blue and straw gold sunlight',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'damp paper drinking gouache strokes',
      imperfection: 'visible paper grain, brush texture, wet-edge blooms',
      promptWords: 'visible paper grain and brush texture, soft wet-paper color transitions, matte gouache finish',
    },
    referenceAnchors: [
      { term: 'hand-painted animation background art', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出吉卜力式屋舍与少女角色，需按题材声明主体' },
      { term: 'poster-paint gouache on wet paper', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加画桌调色盘与笔具元素' },
    ],
    lightingScript: {
      keySource: 'natural daylight painted into the washes（画进色层的自然天光）',
      direction: 'soft directional from sky, consistent per scene',
      quality: 'soft',
      fillAndShadow: 'shadows are cool color washes, never hard-edged',
      rim: 'none, edges soften by wet paper bleed',
      atmosphere: 'misty aerial perspective, distant hills dissolve into haze',
      contrastRatio: 'gentle mid contrast, deepest moss never turns black',
      promptLine: 'tranquil natural daylight in soft washes, cool wash shadows, misty atmospheric perspective on distant hills',
    },
    feelLexicon: [
      { feel: '湿纸晕染', channel: 'surface', promptPhrase: 'soft atmospheric washes blooming on wet paper', avoidWords: ['digital gradient', 'hard edges'] },
      { feel: '一笔的呼吸', channel: 'composition', promptPhrase: 'broad single-stroke washes with a few crisp detailed leaves at the focus', avoidWords: ['uniform detail everywhere'] },
      { feel: '若草的新', channel: 'color', promptPhrase: 'fresh young-grass green meadows under gentle sky blue', avoidWords: ['neon', 'saturated digital green'] },
    ],
    negativeDiscipline: [
      { avoid: 'photorealistic rendering', insteadSay: 'hand-painted gouache washes with visible brushwork', severity: 'hard' },
      { avoid: 'outlines around forms', insteadSay: 'shapes defined by color blocks and value difference', severity: 'hard' },
      { avoid: 'uniform detail across the frame', insteadSay: 'crisp detail only at the focal point, broad washes elsewhere', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：paper cream #F6F1E3 纸底、无描边色块造形、空气透视三层、细节只在焦点。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the meadow subject and season props, keep the wash technique, palette softness and focal discipline the same。',
    design: `# 视觉规范：水彩田园

## 风格定位

背景美术师的一张画桌：纸先打湿，大平笔蘸不透明水彩把天空、云絮、远山一口气铺出来——湿纸上的颜色自己晕成柔和的过渡；等纸半干，细尖笔才去点几片清楚的叶子。远处永远朦胧，近处只精确一点点。若草色的草甸、天蓝的晴空、麦金的阳光，一切都带着纸纹与笔触的呼吸。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F6F1E3 | 纸白微暖：天光与留白 | 约 30% |
| 主色 | #3E4A3D | 深苔绿：近景树影、文字 | 约 15% |
| 结构色 | #A8C97F | 若草色：草甸、新叶 | 约 30% |
| 强调-蓝 | #5E92B8 | 晴空蓝：天空、溪水 | 合计 ≤25% |
| 强调-金 | #E3B85C | 麦金：阳光、成熟作物、点睛 | 同上 |

- 颜色永远混着一点邻色：纯色不出现，绿里有黄、蓝里有灰。
- 明度对比柔和：最深的苔绿也不压成黑，最亮的纸白也带暖。

## 字体

- 标题：思源宋体 Bold（回退 Noto Serif JP），人文衬线气质
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：60 / 38 / 26 / 18px；文字下可垫一笔淡色水彩带保证易读

## 构图与版式

- 低地平线构图：天空占 1/2 以上，田野与人物置于下半段
- 空气透视三层：近景笔触清楚、中景色块概括、远景晕成雾
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，水彩笔触不侵入
- 视觉焦点用"最清楚的那一笔"标记：全画只有焦点附近有细节

## 图形与材质语言

- 无描边世界：形由色块相接与明度差界定，边缘带湿纸晕染的柔
- 大笔铺底 + 细笔点睛：大面积一笔过，细节只给 3-5 处
- 纸纹常驻（不透明度 4-5%），笔触方向顺着风与光
- 现代图表水彩化：柱形是色块笔触、折线是细笔一划、标注点是颜料滴

## 图像生成提示词修饰段

pastoral watercolor background art style, opaque poster-paint gouache on wet paper, soft atmospheric washes for sky and misty distant hills, fresh young-grass green #A8C97F meadows with a few crisp detailed leaves over broad strokes, gentle sky blue #5E92B8 and warm straw gold #E3B85C sunlight, deep moss green #3E4A3D accents, visible paper grain and brush texture, tranquil countryside natural light, hand-painted animation background feel, no photorealism, no digital gradients, no outlines

## 复刻钥匙

- **湿纸铺底无描边**：形由色块与明度差界定，出现轮廓线即失去水彩血统。
- **细节只给焦点**：全画只有"最清楚的那一笔"附近有细节，均匀精细即散架。
- **颜色永远混邻色**：绿里有黄蓝里有灰，出现纯数字色即出戏。

## 禁止项

- 禁止写实照片与照片级渲染质感
- 禁止描边线条与硬边几何图形
- 禁止荧光色与高饱和纯数字色
- 禁止城市、科技、UI 元素入画
- 禁止全画面均匀细节（焦点之外必须概括）
`,
    builtIn: true,
  },
  {
    id: 'shinkai-light',
    name: '光之空色',
    nameEn: 'Twilight Sky Light',
    category: '日式美学',
    description: '新海诚式光影语法的通用化：巨大的渐变天空从深藍经堇紫烧到金橙与茜粉，主体沉为高对比剪影，体积光穿云，镜头光斑全片只闪一次。光即情绪。',
    suitableFor: '天文与大气光学、时间与尺度、气象光象、情感化叙事的天体物理与地球科学',
    palette: {
      bg: '#1E2A52',
      primary: '#F5EFE2',
      secondary: '#6E7BB8',
      accent: ['#F2A65A', '#E97BA8'],
    },
    fonts: { display: '思源黑体 Medium / Noto Sans JP', body: '思源黑体 / Noto Sans SC' },
    mood: ['逆光', '辽阔', '抒情', '瞬间感'],
    forbidden: ['正午平光与无方向光（光必须有唯一来源与方向）', '死黑阴影（暗部永远透着环境色）', '镜头光斑滥用（全片限一次）', '多光源同屏', '低对比灰蒙蒙调色'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '光的庄重：power2.inOut 缓推缓移，光晕 sine 呼吸，剪影动作干脆利落',
      entranceStyle: '遮罩揭示（ent-mask-reveal，光从地平线漫上来）与庄重升起（ent-rise）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与缓推入光源（cam-push-in）；章节靠天色时段渐变换场',
      notes: '光源唯一且方向全片一致；镜头光斑只随一次镜头移动出现；剪影层与天空层用 cho-parallax-layers 分离视差',
    },
    mediumClaim: 'cinematic anime twilight sky composite with volumetric backlight',
    promptKit: {
      styleSuffix:
        'cinematic twilight sky illustration, vast gradient sky from deep indigo #1E2A52 through violet to golden amber #F2A65A and magenta #E97BA8 at the horizon, dramatic backlit scene with dark silhouetted foreground subjects, volumetric crepuscular light rays through clouds, one restrained anamorphic lens flare, luminous rim light edges, dense saturated color grading with soft open shadows never pure black, low horizon composition emphasizing an enormous sky, emotional atmospheric anime background aesthetic, no photorealistic photography, no flat noon lighting',
      negativePrompt:
        'no flat noon lighting, no multiple light sources, no crushed pure-black shadows, no photorealistic photography, no neon cyberpunk palette, no cluttered composition, no heavy film grain, no text, no watermark',
      paletteLine:
        'Palette: twilight indigo #1E2A52, warm light cream #F5EFE2, dusk violet #6E7BB8, golden amber #F2A65A, magenta rose #E97BA8',
      bannedWords: ['noon', 'flat lighting', 'photorealistic', 'neon', 'grunge'],
    },
    firstImpression: {
      oneLiner: '辽阔而抒情，像世界在日落前最后五分钟屏住了呼吸',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'vast gradient twilight sky, backlit silhouettes, volumetric crepuscular rays',
    },
    temperature: {
      axis: 'mixed',
      register: 'twilight-emotional',
      kelvinHint: '天顶冷藍约 10000K 烧至地平线金橙约 3000K',
      promptWords: 'indigo zenith burning down through violet to golden amber and magenta at the horizon',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'luminous painted air',
      imperfection: 'two to three percent fine noise to prevent banding',
      promptWords: 'smooth multi-stop sky gradation, luminous cloud edges, subtle anti-banding noise',
    },
    referenceAnchors: [
      { term: 'cinematic anime twilight sky art', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出动画少年少女与电车站台意象，需按题材声明剪影主体' },
      { term: 'Shinkai-school light grammar（新海诚一派）', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '在世导演名，生产 prompt 禁用；此锚会带出彗星、门扉与都市天桥等具体叙事符号' },
    ],
    lightingScript: {
      keySource: 'single sun pressed against the horizon（压着地平线的唯一太阳）',
      direction: 'strong backlight from the horizon, one direction all film',
      quality: 'hard',
      fillAndShadow: 'silhouette shadows stay open with indigo-violet ambient, never pure black',
      rim: 'one-to-two-pixel warm rim light seaming every silhouette edge',
      atmosphere: 'volumetric crepuscular rays through cloud gaps',
      contrastRatio: 'high silhouette contrast against luminous sky',
      promptLine: 'dramatic horizon backlight with volumetric god rays, warm rim-lit silhouettes, open indigo shadows never crushed to black, one restrained lens flare',
    },
    feelLexicon: [
      { feel: '光即情绪', channel: 'light', promptPhrase: 'the sky gradient carries the emotion, subjects sink into silhouette', avoidWords: ['flat noon lighting'] },
      { feel: '魔法时刻', channel: 'color', promptPhrase: 'deep indigo through violet to golden amber and magenta', avoidWords: ['low-contrast gray', 'neon cyberpunk'] },
      { feel: '一次的闪耀', channel: 'combo', promptPhrase: 'one restrained anamorphic lens flare at the single climax', avoidWords: ['constant lens flares'] },
    ],
    negativeDiscipline: [
      { avoid: 'flat directionless noon light', insteadSay: 'one horizon backlight ruling the whole frame', severity: 'hard' },
      { avoid: 'crushed pure-black shadows', insteadSay: 'open shadows tinted indigo violet', severity: 'hard' },
      { avoid: 'repeated lens flares', insteadSay: 'a single restrained flare reserved for the climax', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：twilight indigo #1E2A52 天顶、渐变顺序深藍→堇紫→金橙→茜粉、低地平线、剪影开暗部。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the silhouetted subject, keep the sky gradient order, light direction and rim treatment the same。',
    design: `# 视觉规范：光之空色

## 风格定位

一天里最短暂的那几分钟：太阳压着地平线，天空从头顶的深藍一路烧下去——堇紫、金橙、茜粉，云被从背后点亮，世界上所有的东西都沉成剪影。体积光从云隙里放下来，像有人在天上开了一扇窗。这个风格把"光"当成唯一的主角：知识点是被光照亮的，情绪也是。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #1E2A52 | 薄暮深藍：天顶与暗部基调 | 约 40% |
| 主色 | #F5EFE2 | 暖光白：光核、文字、亮缘 | 约 15% |
| 结构色 | #6E7BB8 | 暮堇紫：中间调云层、远景 | 约 25% |
| 强调-金 | #F2A65A | 金橙：地平线光带、关键数据 | 合计 ≤20% |
| 强调-茜 | #E97BA8 | 茜粉：云缘染色、次级强调 | 同上 |

- 渐变即世界观：天空是纵向多段渐变（深藍→堇紫→金橙→茜粉），秩序不可乱。
- 暗部开着：剪影与阴影染深藍紫，禁纯黑 #000000。

## 字体

- 标题：思源黑体 Medium（回退 Noto Sans JP），可带极轻暖色外发光
- 正文：思源黑体（回退 Noto Sans SC），正文不发光
- 字号阶梯：64 / 40 / 26 / 18px；标题常压在天空留白处

## 构图与版式

- 低地平线：地平线压在画面下 1/4-1/3，天空占据统治面积
- 剪影前景：主体与前景元素做高对比剪影，轮廓必须一眼可辨
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，光带在其上收束
- 体积光轴线引导视线：光柱方向就是阅读方向

## 图形与材质语言

- 亮缘光（rim light）：剪影边缘一条 1-2px 暖光描边，是黑与光的接缝
- 云分三层：远层平涂、中层渐变、近层带体积感受光
- 镜头光斑纪律化：横向拉丝光斑全片只出现一次，出现即重音
- 极轻噪点（2-3%）消色带，渐变必须平滑无断层

## 图像生成提示词修饰段

cinematic twilight sky illustration, vast gradient sky from deep indigo #1E2A52 through violet to golden amber #F2A65A and magenta #E97BA8 at the horizon, dramatic backlit scene with dark silhouetted foreground subjects, volumetric crepuscular light rays through clouds, one restrained anamorphic lens flare, luminous rim light edges, dense saturated color grading with soft open shadows never pure black, low horizon composition emphasizing an enormous sky, emotional atmospheric anime background aesthetic, no photorealistic photography, no flat noon lighting

## 复刻钥匙

- **纵向多段天空渐变**：深藍→堇紫→金橙→茜粉的烧天顺序不可乱，正午平光即死。
- **剪影+亮缘光**：主体沉为高对比剪影，边缘一条 1-2px 暖光接缝——暗部永远透着藍紫。
- **光斑纪律**：镜头光斑全片只闪一次，滥用即从抒情跌为廉价。

## 禁止项

- 禁止正午平光与无方向环境光
- 禁止纯黑死影（暗部必须透环境色）
- 禁止镜头光斑一屏多次或常驻
- 禁止两个强光源同屏
- 禁止低对比灰调（本风格靠高对比剪影立骨）
`,
    builtIn: true,
  },
  {
    id: 'kyoto-daily-light',
    name: '日常窗光',
    nameEn: 'Everyday Window Light',
    category: '日式美学',
    description: '京都动画式的日常光影：柔化的窗光带着 bloom 漫进暖白房间，浅景深让背景温柔失焦，尘埃在光柱里漂。生活道具的特写、低饱和的暖，把"没什么大事"拍得珍贵。',
    suitableFor: '生活中的科学、人体与健康、心理学、食物科学、器物与习惯的原理拆解',
    palette: {
      bg: '#F4EDE2',
      primary: '#4A4238',
      secondary: '#C9BCA6',
      accent: ['#D9A05B', '#8FA891'],
    },
    fonts: { display: '思源黑体 Medium / 思源圆体', body: '思源黑体 / Noto Sans SC' },
    mood: ['日常', '温柔', '生活感', '安心'],
    forbidden: ['硬直射阴影与高对比戏剧光', '高饱和色与霓虹', '宏大广角空镜（本风格活在特写与中景）', '冷调临床白光', '快速运动模糊'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '生活的呼吸：power2.out 轻缓入场，切换像视线自然移动，无弹跳',
      entranceStyle: '浅景深对焦浮现（ent-blur-focus）与轻移淡入（ent-slide-fade，位移 ≤16px）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）为主，跳切（trn-jump-cut）压缩时间做生活蒙太奇',
      notes: '光柱尘埃挂 amb-float-drift 低幅常驻；道具特写停留读满 2 拍再切；bloom 强度呼吸 ±5% 周期 6s',
    },
    mediumClaim: 'soft window-lit slice-of-life anime interior with shallow depth of field',
    promptKit: {
      styleSuffix:
        'gentle everyday interior scene, soft diffused window light with visible bloom spilling across a warm off-white room #F4EDE2, honey-amber sunlight #D9A05B on wooden desks and small everyday objects, muted matcha green #8FA891 accents, shallow depth of field with softly blurred background, floating dust motes in light shafts, low-saturation warm palette, quiet lived-in slice-of-life anime mood, delicate tonal transitions, close-up framing of hands and props, no harsh shadows, no photorealism, no neon colors',
      negativePrompt:
        'no harsh direct shadows, no neon colors, no high saturation, no wide epic landscapes, no photorealism, no cold clinical lighting, no fast motion blur, no text, no watermark',
      paletteLine:
        'Palette: warm off-white #F4EDE2, roast brown #4A4238, milk-tea beige #C9BCA6, honey amber #D9A05B, matcha green #8FA891',
      bannedWords: ['harsh', 'neon', 'saturated', 'photorealistic', 'epic'],
    },
    firstImpression: {
      oneLiner: '温柔而安心，像下午三点被窗光照亮的一杯还温着的茶',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'soft window light with bloom, shallow depth of field, lived-in warm interior',
    },
    temperature: {
      axis: 'warm',
      register: 'afternoon-domestic',
      kelvinHint: '午后斜阳约 4000K 蜜色',
      promptWords: 'honey-amber sunlight washing a warm off-white room',
    },
    surface: {
      finish: 'eggshell',
      tactileWord: 'sun-warmed wooden desk and soft fabric',
      imperfection: 'bloom halos at highlights, dust motes in light shafts',
      promptWords: 'soft bloom on glass and metal, wood and cloth textures only at the focal plane',
    },
    referenceAnchors: [
      { term: 'slice-of-life anime interior', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '易带出校服少女与教室课桌椅，需按题材声明道具主体' },
      { term: 'Kyoto-school everyday light（京都动画一派）', type: 'genre', strength: 'secondary', legality: 'avoid', contentLeak: '在世工作室名，生产 prompt 禁用；此锚会带出具体角色发型与校园场景' },
    ],
    lightingScript: {
      keySource: 'diffused window light from one side（单侧窗光）',
      direction: 'same side all film, like one afternoon in one room',
      quality: 'soft',
      fillAndShadow: 'window-frame shadow parallelograms as hidden grid, no harsh shadows',
      rim: 'gentle bloom halo instead of rim light',
      atmosphere: 'floating dust motes in light shafts',
      contrastRatio: 'low warm contrast, focus by depth of field not by light',
      promptLine: 'soft diffused window light with visible bloom, one consistent light direction, floating dust motes, shallow depth of field with creamy background blur',
    },
    feelLexicon: [
      { feel: '被生活照亮', channel: 'combo', promptPhrase: 'quiet lived-in mood where small objects are made precious by light', avoidWords: ['epic', 'dramatic'] },
      { feel: '奶油虚化', channel: 'composition', promptPhrase: 'shallow depth of field with softly blurred background, one sharp focus', avoidWords: ['deep focus everywhere'] },
      { feel: '低饱和的暖', channel: 'color', promptPhrase: 'low-saturation warm palette washed by afternoon sun', avoidWords: ['neon', 'high saturation'] },
    ],
    negativeDiscipline: [
      { avoid: 'harsh direct shadows', insteadSay: 'soft diffused window light with gentle window-frame patches', severity: 'hard' },
      { avoid: 'cold clinical lighting', insteadSay: 'honey-amber warmth with a warm white point', severity: 'hard' },
      { avoid: 'wide epic empty shots', insteadSay: 'close-up and mid framing of hands and everyday props', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：warm off-white #F4EDE2 室内底、单侧窗光方向、浅景深一处清楚、bloom 低强度。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the prop in focus, keep the light direction, bloom level and depth-of-field treatment the same。',
    design: `# 视觉规范：日常窗光

## 风格定位

下午三点的教室，或者厨房：阳光穿过玻璃，被窗框切成几块暖斜面，落在木桌、杯沿和摊开的笔记本上。光带一点 bloom 的柔晕，背景在浅景深里温柔地糊掉，尘埃在光柱里慢慢漂。没有大事发生——正因为没有大事，每一件小东西都被看见了。用这种"被生活照亮"的语气讲科学，观众会觉得知识就住在自己家里。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F4EDE2 | 暖白：墙面、桌面、天光底 | 约 45% |
| 主色 | #4A4238 | 烘焙褐：文字、深色道具（代替黑） | 约 15% |
| 结构色 | #C9BCA6 | 奶茶米：木器、织物、次级块 | 约 25% |
| 强调-蜜 | #D9A05B | 窗光蜜橙：光斑、焦点道具 | 合计 ≤15% |
| 强调-抹茶 | #8FA891 | 抹茶绿：植物、清爽点缀 | 同上 |

- 全色板低饱和向暖：最鲜的颜色也像被下午的光洗过一遍。
- 光斑形状即构图元素：窗框投影的斜四边形是画面的隐形网格。

## 字体

- 标题：思源黑体 Medium（回退思源圆体，柔和圆角气质）
- 正文：思源黑体（回退 Noto Sans SC），行距放宽 1.8 倍
- 字号阶梯：56 / 36 / 24 / 17px；文字常置于失焦背景区保证易读

## 构图与版式

- 特写与中景为主：手、杯子、书页、器物——镜头贴近生活的手边
- 浅景深分层：焦点锐利、背景奶油化虚焦，一屏只有一处清楚
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距
- 窗光方向统一：全片光从同一侧来，像同一间屋子里的同一个下午

## 图形与材质语言

- bloom 柔晕：高光边缘轻微光溢（半径小、强度低），玻璃与金属尤甚
- 尘埃微粒：光柱里 5-8 颗缓漂的亮点，幅度极小
- 材质靠明度过渡表达：木纹、布纹只在焦点区隐约可见
- 图表生活化：数据画在便签、玻璃、笔记本纸上，融进场景道具

## 图像生成提示词修饰段

gentle everyday interior scene, soft diffused window light with visible bloom spilling across a warm off-white room #F4EDE2, honey-amber sunlight #D9A05B on wooden desks and small everyday objects, muted matcha green #8FA891 accents, shallow depth of field with softly blurred background, floating dust motes in light shafts, low-saturation warm palette, quiet lived-in slice-of-life anime mood, delicate tonal transitions, close-up framing of hands and props, no harsh shadows, no photorealism, no neon colors

## 复刻钥匙

- **单侧窗光带 bloom**：光从同一侧来且高光带柔晕，硬直射影或冷临床光即出戏。
- **浅景深一处清楚**：焦点锐利背景奶油化，一屏两处清楚即失去凝视感。
- **光柱尘埃**：光路里几颗缓漂微尘是"空气被看见"的证据，缺了就只是普通室内图。

## 禁止项

- 禁止硬直射阴影与戏剧性高对比光
- 禁止高饱和色、霓虹与荧光
- 禁止宏大广角空镜与史诗构图
- 禁止冷调临床白光
- 禁止快速运动与运动模糊（本风格的时间是慢的）
`,
    builtIn: true,
  },
  {
    id: 'city-pop-heisei',
    name: '都市流行夜',
    nameEn: 'City Pop Night',
    category: '日式美学',
    description: '泡沫时代都市流行乐封面的喷绘美学：夜蓝天幕下的城市天际线剪影、霓虹粉与薰衣草紫的光、屋顶泳池与棕榈、如喷枪般丝滑的平涂渐变、磁带时代的印刷颗粒。',
    suitableFor: '都市文化史、音乐与媒介技术、消费社会学、复古数码与经济泡沫题材',
    palette: {
      bg: '#141B3C',
      primary: '#F4E9F0',
      secondary: '#35406E',
      accent: ['#F25CA2', '#8B7BE8'],
    },
    fonts: { display: '思源黑体 Heavy / 复古拉丁斜体点缀', body: '思源黑体 / Noto Sans SC' },
    mood: ['夜色', '都会', '怀旧未来', '从容'],
    forbidden: ['日光场景（这是永恒的都市之夜）', '透视网格地面（与合成波划清界限）', '粉紫之外引入青绿荧光', '照片写实与 3D 渲染', '故障艺术与做旧撕裂'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '都市夜的从容：power3.out 入场带一点甩尾余韵，霓虹渐亮用 sine，节奏压在反拍',
      entranceStyle: '横向滑入（ent-slide-fade）与天际线升起（ent-rise）；霓虹元素渐亮登场',
      transitionStyle: '整体推移（trn-push）与色彩构图继承（trn-color-carry）；重拍处品红曝光闪切（trn-flash-cut）',
      notes: '霓虹描边渐亮 0.6-1s 像灯管点燃；棕榈影与水面反光挂 amb-float-drift 缓漂；甩镜每片 ≤1 次',
    },
    mediumClaim: 'airbrushed flat city pop album cover illustration',
    promptKit: {
      styleSuffix:
        '1980s Japanese city pop album cover style, airbrush-smooth flat illustration, deep night blue sky #141B3C over a city skyline silhouette, neon pink #F25CA2 and soft lavender violet #8B7BE8 glow accents, palm tree and rooftop pool silhouettes, clean hard-edged shapes with silky airbrush gradients, retro cassette-era print grain, moonlit windows as tiny light dots, nostalgic urban resort night mood, wide horizontal composition, flat graphic finish, no photorealism, no 3D render, no grunge distress',
      negativePrompt:
        'no photorealism, no 3D render, no grunge distress, no daylight scenes, no cyan-green matrix palette, no perspective grid floor, no glitch clutter, no text, no watermark',
      paletteLine:
        'Palette: night blue #141B3C, neon-tinted white #F4E9F0, dusk navy #35406E, neon pink #F25CA2, lavender violet #8B7BE8',
      bannedWords: ['photorealistic', 'grunge', 'daylight', '3D render', 'glitch'],
    },
    firstImpression: {
      oneLiner: '从容而微醺，像泡沫年代唱片封套上永不天亮的屋顶夜',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'airbrushed city night, skyline silhouette, neon pink and lavender glow, cassette-era print',
    },
    temperature: {
      axis: 'cool',
      register: 'urban-resort-night',
      kelvinHint: '夜蓝底上浮着霓虹粉紫暖光点',
      promptWords: 'deep night blue field warmed by neon pink and lavender light accents',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'silk-smooth airbrush on album card stock',
      imperfection: 'retro cassette-era print grain, faint corner vignette',
      promptWords: 'silky airbrush gradients within hard-edged shapes, fine print grain overlay',
    },
    referenceAnchors: [
      { term: '1980s Japanese city pop album cover', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '易带出歌手肖像与英文手写标题字，需声明 no figures no text' },
      { term: 'airbrush illustration process', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加喷枪商业插画的跑车与玻璃杯静物' },
    ],
    lightingScript: {
      keySource: 'city glow itself, no sky light（城市自体发光）',
      direction: 'light rises from windows pools and signs below',
      quality: 'mixed',
      fillAndShadow: 'silhouette layers hold the dark, no cast shadows',
      rim: 'neon edge glows on signs and pool rims',
      atmosphere: 'humid night air with large soft halos',
      contrastRatio: 'dark field with jewel-like light points',
      promptLine: 'city-glow lighting from window dots and neon signs, large soft halos, silhouette layers against a night-blue sky',
    },
    feelLexicon: [
      { feel: '怀旧未来', channel: 'combo', promptPhrase: 'nostalgic urban resort night with retro-futuristic ease', avoidWords: ['grunge', 'glitch'] },
      { feel: '喷枪丝滑', channel: 'surface', promptPhrase: 'silky airbrush gradients confined to sky and water', avoidWords: ['rough texture', 'painterly strokes'] },
      { feel: '光是形不是面', channel: 'light', promptPhrase: 'neon pink and lavender as edge glows and reflections, never large fills', avoidWords: ['full-frame neon wash'] },
    ],
    negativeDiscipline: [
      { avoid: 'daylight scenes', insteadSay: 'an eternal city night with glowing windows', severity: 'hard' },
      { avoid: 'perspective grid floor and synthwave clichés', insteadSay: 'flat silhouette layers with airbrush sky', severity: 'hard' },
      { avoid: 'cyan-green matrix palette', insteadSay: 'neon pink and lavender violet only', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：night blue #141B3C 天幕、三层剪影结构、粉紫只做光形、印刷微颗粒。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the skyline props and reflections, keep the night palette, silhouette layering and airbrush finish the same。',
    design: `# 视觉规范：都市流行夜

## 风格定位

泡沫年代的都市之夜被喷枪画在唱片封套上：夜蓝的天没有一颗星，因为城市自己在发光——天际线剪影里亮着成排的小窗，屋顶泳池映着霓虹粉的光，一棵棕榈树站成剪影。色块边缘干脆，渐变如喷枪般丝滑，纸面浮着磁带时代的印刷微颗粒。它怀旧，但姿态从容：像一首放了四十年还在循环的夜曲。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #141B3C | 夜蓝天幕：向地平线微微变亮 | 约 45% |
| 主色 | #F4E9F0 | 霓虹白：文字、窗点、高光核 | 约 15% |
| 结构色 | #35406E | 暮色藏蓝：建筑剪影、水面暗部 | 约 25% |
| 强调-粉 | #F25CA2 | 霓虹粉：招牌光、泳池反光、主强调 | 合计 ≤15% |
| 强调-紫 | #8B7BE8 | 薰衣草紫：天际光晕、次级光 | 同上 |

- 粉与紫是光不是面：以发光边、反光带、光晕的形式出现，不做大平涂。
- 渐变只出现在天空与水面（喷枪式极缓过渡），图形主体保持平涂。

## 字体

- 标题：思源黑体 Heavy，可配复古拉丁斜体小字点缀（磁带标签气质）
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：72 / 44 / 28 / 18px；标题可带 1px 霓虹粉描边

## 构图与版式

- 宽幅水平构图：地平线/天际线横贯，画面像一张摊开的封套
- 剪影层次：远景天幕→中景天际线→近景棕榈或泳池道具，三层剪影
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，水面反光在其上收束
- 窗点阵列：建筑剪影里的亮窗成组分布，禁均匀撒点

## 图形与材质语言

- 硬边色块 + 喷枪渐变的二元语言：形是利的，光是柔的
- 霓虹元素=亮色描边 + 低强度外发光，光晕半径大而淡
- 印刷微颗粒常驻（不透明度 3-4%），四角极轻暗角
- 水面反光用横向拉长的抖动亮带，像老印刷的网纹

## 图像生成提示词修饰段

1980s Japanese city pop album cover style, airbrush-smooth flat illustration, deep night blue sky #141B3C over a city skyline silhouette, neon pink #F25CA2 and soft lavender violet #8B7BE8 glow accents, palm tree and rooftop pool silhouettes, clean hard-edged shapes with silky airbrush gradients, retro cassette-era print grain, moonlit windows as tiny light dots, nostalgic urban resort night mood, wide horizontal composition, flat graphic finish, no photorealism, no 3D render, no grunge distress

## 复刻钥匙

- **硬边形+喷枪光**：形是利的光是柔的，二元语言缺一即塌——渐变只住在天空与水面。
- **粉紫是光不是面**：霓虹粉与薰衣草紫以发光边和反光带出现，做大平涂立即廉价。
- **永恒之夜三层剪影**：天幕→天际线→棕榈泳池，日光一进画就不再是 City Pop。

## 禁止项

- 禁止日光与白昼场景
- 禁止透视网格地面与合成波套路
- 禁止粉紫之外的青绿荧光色
- 禁止照片写实、3D 渲染与镜头光斑
- 禁止故障艺术、撕裂做旧与杂讯堆料
`,
    builtIn: true,
  },
  {
    id: 'sumie-zen',
    name: '墨绘禅境',
    nameEn: 'Sumi-e Zen',
    category: '日式美学',
    description: '日式水墨的禅庭一路：一两笔枯笔墨形浮在大片白砂般的留白里，砂纹线像被耙出来的水，构图不对称如置石，点缀是一小方金箔——不是朱砂。比中式水墨更空、更慢。',
    suitableFor: '哲学与思维方法、数学之美、冥想与脑科学、极简主义与秩序原理',
    palette: {
      bg: '#F7F4EC',
      primary: '#22211E',
      secondary: '#B9B3A6',
      accent: ['#C9A227'],
    },
    fonts: { display: '思源宋体 Heavy / Noto Serif JP', body: '思源宋体 / Noto Serif SC' },
    mood: ['禅', '空寂', '秩序', '余韵'],
    forbidden: ['朱砂红与任何暖彩（金箔是唯一点缀）', '对称构图（置石必须不均齐）', '满版构图（留白低于六成即违规）', '硬边几何与现代 UI 元素', '快速动效与弹跳'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '禅的迟疑：power2.out 极缓，大量静止，动一下就要有意义',
      entranceStyle: '一笔画出（ent-draw-on）与墨晕浮现（ent-mask-reveal）；一次只落一笔',
      transitionStyle: '极慢失焦叠化（trn-defocus-dissolve），禁硬切；章节间白场停顿如换一口气',
      notes: '間的纪律：切换前静止 2-3 拍；砂纹线用 dat-line-draw 匀速耙出（仪式语义豁免弧线）；金箔只在结论落定时亮起一次',
    },
    mediumClaim: 'sumi-e zen ink painting with dry rock garden patterns and a gold leaf accent',
    promptKit: {
      styleSuffix:
        'Japanese sumi-e zen ink painting, one or two dry-brush ink forms floating in vast pale paper emptiness #F7F4EC, charcoal black ink #22211E with pale gray #B9B3A6 half-tones, raked-gravel wave line patterns like a dry rock garden, asymmetric off-center composition with a single anchor stone motif, one small gold-leaf square accent #C9A227, extreme minimalism and meditative stillness, visible washi texture, flying-white brush edges, no cinnabar red, no bright colors, no photorealism, no clutter',
      negativePrompt:
        'no cinnabar red, no bright saturated colors, no dense composition, no hard geometric edges, no modern UI elements, no photorealism, no heavy texture clutter, no text, no watermark',
      paletteLine:
        'Palette: white-sand paper #F7F4EC, charcoal ink #22211E, pale ink gray #B9B3A6, gold leaf #C9A227',
      bannedWords: ['cinnabar', 'colorful', 'cluttered', 'photorealistic', 'geometric'],
    },
    firstImpression: {
      oneLiner: '空寂而有序，像清晨刚耙好的白砂庭里一块不肯言语的石',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'dry-brush ink forms in vast paper emptiness, raked gravel lines, one gold leaf square',
    },
    temperature: {
      axis: 'neutral',
      register: 'zen-austere',
      kelvinHint: '微暖纸白，无光温倾向',
      promptWords: 'pale warm paper field with charcoal ink and one muted gold point',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'raked dry sand and inked washi',
      imperfection: 'flying-white brush breakup, faint gold-leaf mottling, light washi texture',
      promptWords: 'visible washi texture, dry-brush flying white edges, subtle gold leaf speckle',
    },
    referenceAnchors: [
      { term: 'sumi-e zen ink painting', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '易带出松枝圆相与僧人形象，需按题材声明主体' },
      { term: 'karesansui dry rock garden（枯山水）', type: 'place', strength: 'secondary', legality: 'safe', contentLeak: '可能追加寺院缘侧与围墙背景，纯图形帧需声明 abstract garden patterns only' },
    ],
    lightingScript: {
      keySource: 'none, flat paper light（纸面无光）',
      direction: 'not applicable',
      quality: 'flat',
      fillAndShadow: 'no shadows, weight carried by ink density',
      rim: 'none',
      atmosphere: 'still morning-garden silence',
      contrastRatio: 'charcoal ink on pale sand paper, two ink values only',
      promptLine: 'flat unlit paper field, hierarchy from two ink values and raked-line density, one small gold accent',
    },
    feelLexicon: [
      { feel: '間（停顿即内容）', channel: 'composition', promptPhrase: 'vast emptiness with a single off-center anchor form', avoidWords: ['dense composition', 'symmetry'] },
      { feel: '侘寂（枯而润）', channel: 'surface', promptPhrase: 'dry-brush strokes with flying-white edges on washi', avoidWords: ['polished', 'crisp vector'] },
      { feel: '不均齐', channel: 'combo', promptPhrase: 'asymmetric stone-placement balance by density not mirror', avoidWords: ['centered symmetric layout'] },
    ],
    negativeDiscipline: [
      { avoid: 'cinnabar red or any warm color', insteadSay: 'one small gold-leaf square as the only accent', severity: 'hard' },
      { avoid: 'symmetric centered composition', insteadSay: 'asymmetric off-center anchor with raked lines', severity: 'hard' },
      { avoid: 'filling the frame', insteadSay: 'over sixty percent white-sand emptiness', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：白砂纸底 #F7F4EC、焦墨/薄墨两阶、砂纹线间距均匀、金箔至多一方。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the stone form and gravel pattern, keep the emptiness ratio, ink values and single gold rule the same。',
    design: `# 视觉规范：墨绘禅境

## 风格定位

一座被耙好的禅庭：白砂占了绝大部分，砂纹一圈圈绕过孤石——石头是一两笔枯润相间的墨，砂纹是细而匀的灰线。构图永远不对称：石偏在一角，砂纹的圆心也偏着，平衡靠疏密而非对称达成。全画唯一的"色"是一小方金箔，安静地贴在结论该在的位置。它与中式水墨的区别在于更空、更慢、更程式：留白不止是呼吸，是主体。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F7F4EC | 白砂纸底：微暖的空 | 约 70% |
| 主色 | #22211E | 焦墨：置石笔形、标题 | 约 12% |
| 结构色 | #B9B3A6 | 薄墨灰：砂纹线、注释、远形 | 约 15% |
| 强调 | #C9A227 | 金箔：一小方金，点睛与结论 | ≤3% |

- 墨分浓淡两阶即可（焦墨/薄墨），不追求五色墨阶——禅境比文人画更省。
- 金箔以小方块或细金线出现，带极轻的箔面斑驳，一屏至多一处。

## 字体

- 标题：思源宋体 Heavy（回退 Noto Serif JP），字距放宽 0.1em，可竖排
- 正文：思源宋体（回退 Noto Serif SC），小字号浅墨色
- 字号阶梯：52 / 32 / 22 / 16px；文字如题跋，靠边角放置

## 构图与版式

- 置石构图：主体如庭石偏置一隅，遵不均齐（不对称平衡）之律
- 砂纹即网格：同心弧线或平行波线充当画面的隐形结构与视线引导
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，砂纹在其上收束
- 视点固定：如坐在方丈檐下观庭，全片不做大幅度视角变化

## 图形与材质语言

- 枯笔墨形：一笔里有浓有枯，飞白边缘是形与空的过渡
- 砂纹线：0.8-1.2px 薄墨灰细线，间距均匀如耙齿，转弯处圆
- 和纸肌理常驻（不透明度 3-4%），墨形边缘带轻微渗润
- 数据图形禅化：数值是石的大小，趋势是砂纹的走向，结论落金箔

## 图像生成提示词修饰段

Japanese sumi-e zen ink painting, one or two dry-brush ink forms floating in vast pale paper emptiness #F7F4EC, charcoal black ink #22211E with pale gray #B9B3A6 half-tones, raked-gravel wave line patterns like a dry rock garden, asymmetric off-center composition with a single anchor stone motif, one small gold-leaf square accent #C9A227, extreme minimalism and meditative stillness, visible washi texture, flying-white brush edges, no cinnabar red, no bright colors, no photorealism, no clutter

## 复刻钥匙

- **置石不均齐**：主体如庭石偏置一隅、靠疏密平衡，对称居中即违背禅庭之律。
- **砂纹线即网格**：均匀耙齿般的薄墨细线是隐形结构，缺了就只是普通水墨。
- **金箔非朱砂**：唯一点缀是一小方金，朱红一出现就跌回中式文人画。

## 禁止项

- 禁止朱砂红与任何暖彩（金箔唯一）
- 禁止对称构图与居中满版
- 禁止留白低于六成
- 禁止硬边几何、现代 UI 与图标语言
- 禁止快速弹跳动效气质进入画面设计
`,
    builtIn: true,
  },
  {
    id: 'kanada-sakuga-burst',
    name: '金田爆发作画',
    nameEn: 'Sakuga Burst',
    category: '日式美学',
    description: '爆发系效果作画的语法：夸张广角鱼眼透视、放射速度线、画出来的星形光斑、绳索状盘卷的液态火焰、黑白反转冲击帧。给高潮镜头用的高能弹药。',
    suitableFor: '高潮爆点镜头、能量与爆炸物理、化学反应、体育与碰撞力学、燃向盘点',
    palette: {
      bg: '#16121F',
      primary: '#FCF4E4',
      secondary: '#3C2E52',
      accent: ['#FF8A2A', '#FFD94A'],
    },
    fonts: { display: '思源黑体 Heavy 斜切', body: '思源黑体 / Noto Sans SC' },
    mood: ['爆发', '高能', '顿挫', '手绘狂气'],
    forbidden: ['对称静态构图（画面必须有矢量与倾斜）', '柔和慢渐变与粉彩情绪', '运动模糊替代速度线（速度必须被画出来）', '照片写实与 3D 渲染', '全片高能不歇（爆点之间必须有静帧蓄力）'],
    motionDefaults: {
      energy: 'high',
      easePersona: '爆发的节拍：expo.out 甩入、expo.in 急收，不规则拍数（1 拍/2 拍混用）制造顿挫',
      entranceStyle: '撞入式弹性放大（ent-pop-scale）与撞击变焦（cam-crash-zoom）；入场即爆点',
      transitionStyle: '黑白冲击帧闪切（trn-flash-cut）与甩镜（trn-whip-pan）；转场本身就是一次爆发',
      notes: '冲击帧 2-4 帧黑白反转；速度线方向锁主体运动矢量；爆点后静帧 2 拍让观众看清姿态（顿挫即呼吸）；emp-shake 限重音',
    },
    mediumClaim: 'hand-drawn sakuga effects animation burst frame',
    promptKit: {
      styleSuffix:
        'explosive hand-drawn sakuga burst style, exaggerated wide-angle fisheye perspective, radiating speed lines and drawn star-shaped light flares with sharp spokes, coiling rope-like liquid fire in blazing orange #FF8A2A and flash gold #FFD94A, high-contrast black and white impact frame energy, warm white burst core #FCF4E4 over deep night violet #16121F, extreme dynamic poses frozen at peak action, rough kinetic line work, 1980s TV anime effects animation aesthetic, no photorealism, no soft gradients, no static symmetry',
      negativePrompt:
        'no photorealism, no soft pastel mood, no smooth slow gradients, no static symmetrical composition, no 3D render, no motion blur replacing drawn speed lines, no clean minimalism, no text, no watermark',
      paletteLine:
        'Palette: night violet #16121F, burst cream #FCF4E4, dark plum #3C2E52, blazing orange #FF8A2A, flash gold #FFD94A',
      bannedWords: ['photorealistic', 'pastel', 'minimal', 'symmetrical', 'motion blur'],
    },
    firstImpression: {
      oneLiner: '高能而顿挫，像被广角镜拽进爆炸最高点的那一帧',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'fisheye burst perspective, radiating speed lines, drawn star flares, coiling liquid fire',
    },
    temperature: {
      axis: 'warm',
      register: 'blazing-on-dark',
      kelvinHint: '烈焰橙金压在冷夜紫黑上',
      promptWords: 'blazing orange and flash gold erupting from deep night violet darkness',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'rough pencil-and-cel kinetic linework',
      imperfection: 'hand-drawn line wobble, rough kinetic strokes kept deliberately raw',
      promptWords: 'rough hand-drawn kinetic line work, flat cel fills, no smoothing',
    },
    referenceAnchors: [
      { term: '1980s TV anime effects animation', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '易带出机器人与必杀技角色姿态，需按题材声明主体' },
      { term: 'Kanada-school sakuga lineage（金田系）', type: 'movement', strength: 'secondary', legality: 'caution', contentLeak: '以已故原画师金田伊功命名的流派；此锚会带出具体机战名场面构图' },
    ],
    lightingScript: {
      keySource: 'the explosion itself（爆点即光源）',
      direction: 'radiating outward from the energy center',
      quality: 'hard',
      fillAndShadow: 'over sixty percent of the frame stays dark to price the burst',
      rim: 'silhouettes edge-lit by the blast',
      atmosphere: 'smoke masses in dark plum, drawn not rendered',
      contrastRatio: 'extreme, warm-white core against night violet',
      promptLine: 'explosion-centered radial lighting with drawn star flares, warm burst core over deep darkness, black-and-white impact frame at the peak',
    },
    feelLexicon: [
      { feel: '画出来的光', channel: 'light', promptPhrase: 'star-shaped flares with sharp drawn spokes, no soft glow', avoidWords: ['lens flare', 'soft bloom'] },
      { feel: '液态火焰', channel: 'composition', promptPhrase: 'rope-like coiling fire with round heads and sharp tails', avoidWords: ['realistic fire simulation'] },
      { feel: '顿挫蓄力', channel: 'combo', promptPhrase: 'extreme pose frozen at peak action between still frames', avoidWords: ['motion blur', 'constant action'] },
    ],
    negativeDiscipline: [
      { avoid: 'motion blur replacing drawn speed', insteadSay: 'radiating hand-drawn speed lines', severity: 'hard' },
      { avoid: 'static symmetrical composition', insteadSay: 'tilted wide-angle fisheye with a clear motion vector', severity: 'hard' },
      { avoid: 'colored impact frames', insteadSay: 'black-and-white or negative-inverted impact frames only', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：night violet #16121F 暗场 ≥60%、速度线锁运动矢量、星形光斑带尖芒、火焰绳卷内金外橙。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the burst subject and vector, keep the darkness ratio, drawn-light language and rough linework the same。',
    design: `# 视觉规范：金田爆发作画

## 风格定位

高潮那一秒的画面语法：透视被广角鱼眼拉到夸张，主体以极限姿态定在动作的最高点；速度线从画面深处放射出来，光不是打上去的而是画出来的——星形光斑张着尖锐的芒；火焰盘成绳索一样的液态螺旋。最重的一击用黑白反转的冲击帧扛：冲击大到无法被描绘，只能闪白。这是给科普视频的高潮镜头准备的弹药库——爆点前后必须安静，爆点才值钱。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #16121F | 暗夜紫黑：爆发的舞台幕布 | 约 45% |
| 主色 | #FCF4E4 | 爆芯暖白：光核、冲击帧、文字 | 约 20% |
| 结构色 | #3C2E52 | 暗梅紫：剪影、烟、暗部结构 | 约 20% |
| 强调-焰 | #FF8A2A | 烈焰橙：火焰绳卷、能量流 | 合计 ≤15% |
| 强调-金 | #FFD94A | 闪光金：光芒尖、电光、数字 | 同上 |

- 亮暗比悬殊是本体：让 60% 以上画面沉在暗里，爆发的亮才成立。
- 冲击帧配色只有黑白（或负片反转），彩色冲击帧违规。

## 字体

- 标题：思源黑体 Heavy 斜切 6-10°，可带速度线拖尾
- 正文：思源黑体（回退 Noto Sans SC），正文永远水平保证易读
- 字号阶梯：84 / 48 / 28 / 18px；爆点大字可占半屏

## 构图与版式

- 广角倾斜构图：地平线倾斜 5-15°，透视灭点拉近制造扑面感
- 放射结构：速度线、光芒、火焰卷全部从能量中心放射
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，速度线在其上淡出
- 姿态优先：主体轮廓必须在剪影下依然张力十足（眯眼测试）

## 图形与材质语言

- 速度线：2-4px 手绘抖线成束，密度随能量分级
- 画出来的光：星形光斑带 4-8 根不等长尖芒，边缘干脆无柔光
- 液态火焰：绳索状盘卷的火舌，头圆尾尖，内芯金外缘橙
- 线条保留手绘粗糙感（rough kinetic lines），禁矢量光滑

## 图像生成提示词修饰段

explosive hand-drawn sakuga burst style, exaggerated wide-angle fisheye perspective, radiating speed lines and drawn star-shaped light flares with sharp spokes, coiling rope-like liquid fire in blazing orange #FF8A2A and flash gold #FFD94A, high-contrast black and white impact frame energy, warm white burst core #FCF4E4 over deep night violet #16121F, extreme dynamic poses frozen at peak action, rough kinetic line work, 1980s TV anime effects animation aesthetic, no photorealism, no soft gradients, no static symmetry

## 复刻钥匙

- **速度被画出来**：放射速度线与星形尖芒光斑全是手绘笔画，用运动模糊替代即背叛。
- **绳卷液态火焰**：火舌盘成头圆尾尖的螺旋、内金外橙，写实火焰模拟即出戏。
- **暗场蓄力 ≥60%**：画面大半沉在暗夜紫里，爆点的亮才值钱——全画高亮即散架。

## 禁止项

- 禁止对称静态构图与水平安稳画面
- 禁止柔和慢渐变与粉彩气质
- 禁止用运动模糊替代画出来的速度线
- 禁止照片写实与 3D 渲染质感
- 禁止全片持续高能（爆点之间必须静帧蓄力）
`,
    builtIn: true,
  },
  {
    id: 'mono-no-aware',
    name: '物哀淡彩',
    nameEn: 'Mono no Aware Pastel',
    category: '日式美学',
    description: '樱色纸底上的淡彩世界：近白的桜色、藤紫与薄红梅，胶片褪色般的低饱和，花瓣在空镜里缓缓飘落。把"会消失"本身画成美——情感型科普的温柔容器。',
    suitableFor: '生命周期、时间与记忆、樱花物候与季节科学、情感与心理、纪念型内容',
    palette: {
      bg: '#FEF4F4',
      primary: '#59474C',
      secondary: '#D8C2C8',
      accent: ['#B2A3C7', '#D89BA4'],
    },
    fonts: { display: '思源宋体 Light / Noto Serif JP Light', body: '思源宋体 / Noto Serif SC' },
    mood: ['物哀', '易逝', '温柔', '余韵'],
    forbidden: ['高饱和鲜色（一切颜色都要褪一层）', '硬黑描边与高对比', '欢快跳脱的动效气质', '密集信息排布', '纯白死底（底必须是桜色微粉）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '落花的时间：power1.out 极轻入场，淡出永远比淡入慢一倍，余韵大于动作',
      entranceStyle: '薄雾中浮现（ent-blur-focus）与轻缓升起（ent-rise，位移 ≤20px）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与白场呼吸切；章节如翻过一页旧相册',
      notes: '花瓣挂 amb-float-drift 下落缓漂（周期 8-12s 错峰禁齐落）；离场用变淡而非移出；全片节奏渐慢收尾',
    },
    mediumClaim: 'faded pastel illustration with drifting cherry petals on sakura-pink paper',
    promptKit: {
      styleSuffix:
        'wistful Japanese pastel illustration, pale cherry-blossom pink paper #FEF4F4, faded film-like soft colors of wisteria lavender #B2A3C7 and muted rose #D89BA4, drifting sakura petals scattered through empty air, hazy dusk light with gentle vignette fade, delicate thin line work in dusty plum #59474C, quiet melancholic beauty of impermanence, generous soft negative space, grainy faded-photograph texture, tender emotional mood, no saturated colors, no hard outlines, no photorealism',
      negativePrompt:
        'no saturated vivid colors, no hard black outlines, no busy composition, no photorealism, no neon glow, no pure white background, no harsh contrast, no cheerful pop mood, no text, no watermark',
      paletteLine:
        'Palette: sakura pink #FEF4F4, dusty plum #59474C, pale rose gray #D8C2C8, wisteria lavender #B2A3C7, muted rose #D89BA4',
      bannedWords: ['saturated', 'vivid', 'neon', 'photorealistic', 'cheerful'],
    },
    firstImpression: {
      oneLiner: '温柔而易逝，像旧相册里一页正在褪色的落樱下午',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'faded pastel on sakura-pink paper, drifting petals, melancholic tenderness',
    },
    temperature: {
      axis: 'warm',
      register: 'faded-tender',
      kelvinHint: '薄暮微暖，像隔了年月的胶片',
      promptWords: 'pale cherry warmth veiled by hazy dusk lavender',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'old photograph paper gone soft at the edges',
      imperfection: 'faded-photograph grain, gentle corner vignette, mist veiling distant forms',
      promptWords: 'grainy faded-photo texture, soft vignette fade, mist-veiled edges',
    },
    referenceAnchors: [
      { term: 'mono no aware aesthetic tradition（物哀）', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '易带出和服人物与庭院意象，需按题材声明主体' },
      { term: 'sakura season photography', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能带出写实花枝与蓝天，需 stylized petals only 压住' },
    ],
    lightingScript: {
      keySource: 'hazy dusk light, sourceless（薄暮漫光无源）',
      direction: 'directionless, mist carries the light',
      quality: 'flat',
      fillAndShadow: 'no shadows, distance dissolves into the ground color',
      rim: 'none, edges soften into haze',
      atmosphere: 'petal-filled empty air with gentle vignette',
      contrastRatio: 'low, hierarchy by mist density not value clash',
      promptLine: 'hazy sourceless dusk light, no shadows, distant forms dissolving into sakura-pink ground, gentle vignette fade',
    },
    feelLexicon: [
      { feel: '物哀（会消失的美）', channel: 'combo', promptPhrase: 'quiet melancholic beauty of impermanence', avoidWords: ['cheerful pop', 'vivid'] },
      { feel: '褪色胶片', channel: 'color', promptPhrase: 'faded film-like softness with every hue washed down', avoidWords: ['saturated', 'neon'] },
      { feel: '落花的时间', channel: 'composition', promptPhrase: 'drifting sakura petals as the clock of the frame', avoidWords: ['busy dense layout'] },
    ],
    negativeDiscipline: [
      { avoid: 'saturated vivid colors', insteadSay: 'every color faded one veil down, mid saturation at most', severity: 'hard' },
      { avoid: 'hard black outlines and harsh contrast', insteadSay: 'thin dusty-plum lines with mist-graded depth', severity: 'hard' },
      { avoid: 'pure white background', insteadSay: 'pale sakura-pink paper ground', severity: 'soft' },
    ],
    consistencyRecipe: '每图重申不变项：桜色 #FEF4F4 纸底、全色板褪一层、花瓣程式三档大小、四角轻渐晕。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 change only the subject and petal density, keep the faded palette, thin linework and hazy mood the same。',
    design: `# 视觉规范：物哀淡彩

## 风格定位

樱花开到最盛的那一周，也是它开始落的那一周。桜色——近乎白的淡粉——铺满纸底，藤紫和薄红梅像褪了色的旧胶片，花瓣一片一片穿过空镜缓缓下落。这个风格把"短暂"本身当作主角：讲生命周期、讲时间、讲记忆，画面先替观众轻轻叹一口气。所有颜色都蒙着一层薄雾，所有动作都比你预期的更慢一点。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FEF4F4 | 桜色：近白淡粉纸底 | 约 55% |
| 主色 | #59474C | 薄暮梅褐：细线、文字（代替黑） | 约 12% |
| 结构色 | #D8C2C8 | 退红灰粉：远景、次级形、雾 | 约 20% |
| 强调-藤 | #B2A3C7 | 藤紫：薄暮天色、忧郁点缀 | 合计 ≤13% |
| 强调-红 | #D89BA4 | 薄红梅：花瓣、脸颊般的暖 | 同上 |

- 全色板像被水洗过：任何颜色的饱和度都不超过中档。
- 对比靠"雾的浓淡"而非明度撞击：远处的东西溶进底色。

## 字体

- 标题：思源宋体 Light（回退 Noto Serif JP Light），细字重、字距放宽
- 正文：思源宋体（回退 Noto Serif SC），小而疏朗
- 字号阶梯：54 / 34 / 23 / 16px；文字颜色用薄暮梅褐，禁纯黑

## 构图与版式

- 空镜构图：主体小而偏置，大片底色即"空气"，花瓣是画面的时间刻度
- 视线动线下行：花瓣的下落方向温柔地把视线带向信息
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，花瓣在其上淡出
- 一屏一句话的信息密度：物哀不容拥挤

## 图形与材质语言

- 细线造型：0.8-1.5px 薄暮梅褐线，端点轻收，无硬折角
- 花瓣程式：五瓣樱的单瓣形，大小 3 档、透明度 2 档，禁写实花朵
- 褪色胶片颗粒（不透明度 4-5%）与四角极轻渐晕（像旧照片）
- 图表淡彩化：数据点是花瓣、时间轴是枝、结论淡淡地亮起再缓缓停住

## 图像生成提示词修饰段

wistful Japanese pastel illustration, pale cherry-blossom pink paper #FEF4F4, faded film-like soft colors of wisteria lavender #B2A3C7 and muted rose #D89BA4, drifting sakura petals scattered through empty air, hazy dusk light with gentle vignette fade, delicate thin line work in dusty plum #59474C, quiet melancholic beauty of impermanence, generous soft negative space, grainy faded-photograph texture, tender emotional mood, no saturated colors, no hard outlines, no photorealism

## 复刻钥匙

- **全色板褪一层**：任何颜色饱和不过中档、像被水洗过，鲜色一出即失去物哀。
- **花瓣是时间刻度**：程式化单瓣樱穿过空镜缓缓下落，写实花朵或齐落即出戏。
- **雾的浓淡代替对比**：远处溶进桜色底、四角轻渐晕，明度撞击即破坏余韵。

## 禁止项

- 禁止高饱和鲜色与荧光
- 禁止硬黑描边与高对比撞色
- 禁止欢快弹跳的动效气质进入画面设计
- 禁止密集信息与满版构图
- 禁止纯白 #FFFFFF 死底（必须是桜色微粉）
`,
    builtIn: true,
  },
]
