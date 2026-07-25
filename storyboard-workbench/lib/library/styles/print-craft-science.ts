import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 B · 印刷媒介/材质工艺/科学影像（18 个，id 前缀 pm-）。
 * 内容来源：docs/research/2026-07-20-风格搜集B-设计史媒介40式.md 条目 23-40。
 * 采用 DESIGN.md V2 十二章模板：质感/光线/媒介宣称/提示词套件逐字锁定 + 渲染端后处理兜底。
 */
export const PRINT_CRAFT_SCIENCE_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'pm-risograph',
    name: 'Risograph 孔版印刷',
    nameEn: 'Risograph Duotone',
    category: '印刷媒介',
    description: '荧光油墨加套不准的「完美的不完美」：再生纸底、粉蓝双色叠印生紫、颗粒沸腾、套准差一两毫米。廉价孔版机印出昂贵的生命力。',
    suitableFor: '气候环保、公共卫生、社会科学、校园科普、想要独立杂志感的话题',
    palette: {
      bg: '#F4EFE6',
      primary: '#000000',
      secondary: '#0078BF',
      accent: ['#FF48B0', '#FFE800'],
    },
    fonts: { display: '思源黑体 Heavy / Rubik', body: '思源黑体 / Noto Sans SC' },
    mood: ['粗粝', '真诚', '独立杂志', '荧光'],
    forbidden: [
      '平滑渐变（riso 过渡一律用颗粒抖动，不用渐变）',
      '任意粉色替代真实荧光粉 #FF48B0',
      '干净无套偏的完美对齐（套准偏移 1-2mm 是灵魂）',
      '照片写实质感与塑料光泽',
      '超过 3 个专色（叠印逻辑会失控）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '套版的机械对齐：power2.out 色块落位，expo.out 快出，几乎无弹性',
      entranceStyle: '遮罩揭示（ent-mask-reveal，色版逐层套上）与弹性放大（ent-pop-scale，过冲 ≤4%）',
      transitionStyle: '遮罩擦除（trn-wipe-mask，色块扫过预告下一景主色）与硬切（trn-hard-cut）',
      notes: '颗粒 boil 每帧 1-2px 抖动常驻（amb-breathing 幅度 ≤2%）；色版先粉后蓝错峰 80ms「啪」套上；套准偏移 1-2mm 保留',
    },
    mediumClaim: 'a risograph duotone print on off-white recycled paper, fluorescent pink and blue soy inks overprinting into purple',
    texture: {
      heroTexture: 'riso dither grain',
      secondary: ['overprint color mixing', 'roller pressure mottling'],
      grainLevel: 3,
      grainPromptWord: 'heavy grainy dither texture like a risograph print',
      edgeQuality: 'bold flat shapes with 1-2mm registration wobble',
      agingLevel: 'lightly worn recycled paper',
    },
    lighting: {
      model: '印刷式平光，无写实光源；叠印深色区即暗部',
      shadow: '第二油墨叠印出的深色块，无柔和投影与环境光遮蔽',
      gradeName: 'riso two-ink duotone',
    },
    eraArtifacts: ['套准偏移 1-2mm', '滚筒压痕斑驳 10%', '油墨半透明叠色'],
    promptKit: {
      styleSuffix:
        'risograph duotone print on off-white recycled paper, fluorescent pink and medium blue soy inks overprinting into purple, heavy grainy dither shading instead of smooth gradients, one to two millimeter registration misalignment on bold flat shapes, semi-transparent ink with roller pressure mottling, simplified zine illustration, generous flat negative space, charming handmade print imperfections, limited palette of fluorescent pink, medium blue and paper white',
      negativePrompt:
        'no smooth gradients, no photorealism, no 3D render, no glossy surfaces, no lens flare, no clean perfect registration, no muddy dark colors, no fine detailed rendering, no drop shadows, no text, no watermark',
      paletteLine:
        'limited palette of off-white paper (#F4EFE6), key black (#000000), medium blue (#0078BF), fluorescent pink (#FF48B0) and yellow (#FFE800)',
      bannedWords: ['smooth', 'gradient', 'photorealistic', 'glossy', 'hd'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4EFE6',
        '--primary': '#000000',
        '--accent': '#FF48B0',
        '--ink-blue': '#0078BF',
        '--ink-yellow': '#FFE800',
      },
      grainOverlayOpacity: 0.18,
      halftone: true,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '粗粝而真诚，像社团活动室里那台孔版机刚吐出来的还带油墨味的 zine',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'charming handmade print imperfections, boiling dither grain, zine-fresh sincerity',
    },
    temperature: {
      axis: 'warm',
      register: 'fluoro-on-recycled-warm',
      kelvinHint: '',
      promptWords: 'warm off-white recycled paper electrified by fluorescent pink and medium blue',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'toothy recycled paper',
      imperfection: '1-2mm registration offset, roller pressure mottling 10%, semi-transparent ink unevenness',
      promptWords: 'heavy grainy dither with registration misalignment and roller mottling',
    },
    referenceAnchors: [
      { term: 'risograph duotone print', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成独立 zine 版式与手绘简笔图形，精密数据图表需改由渲染层承担' },
      { term: 'independent zine screen print', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能引入英文标题字与页边装订孔，需 no text' },
    ],
    lightingScript: {
      keySource: 'none: flat print light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'shadows are second-ink overprint blocks, highlights are bare paper knockouts',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'ink-vs-paper bold, duotone',
      promptLine: 'flat risograph print lighting, dark areas as overprinted ink and highlights as bare paper knockouts',
    },
    feelLexicon: [
      { feel: '完美的不完美', channel: 'surface', promptPhrase: 'one to two millimeter registration wobble on bold flat shapes', avoidWords: ['clean perfect registration'] },
      { feel: '叠印生紫', channel: 'color', promptPhrase: 'fluorescent pink and medium blue overprinting into purple where they meet', avoidWords: ['flat separated colors'] },
      { feel: '颗粒沸腾', channel: 'surface', promptPhrase: 'heavy grainy dither shading boiling across every tone', avoidWords: ['smooth gradient', 'airbrush'] },
    ],
    negativeDiscipline: [
      { avoid: 'smooth gradients', insteadSay: 'grainy dither transitions like risograph halftone', severity: 'hard' },
      { avoid: 'clean perfect registration', insteadSay: 'one to two millimeter charming registration offset', severity: 'hard' },
      { avoid: 'generic pink hues', insteadSay: 'exact fluorescent pink #FF48B0 soy ink', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：再生纸底 #F4EFE6、荧光粉 #FF48B0+中蓝 #0078BF、叠印生紫、dither 颗粒+套偏 1-2mm。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the riso inks, dither grain and registration offset unchanged, change only the illustrated subject。',
    design: `# 视觉规范：Risograph 孔版印刷

## 一、元信息与定位

- 风格 id：pm-risograph ｜ 家族：印刷媒介 ｜ 年代：1980s 至今 ｜ 地域：日本理想科学 RISO / 全球独立出版
- 一句话 DNA：荧光油墨加套不准的「完美的不完美」，廉价孔版机印出昂贵的生命力。
- 定位叙事：这是一台 RISO 数码孔版机印出来的科普 zine。它不假装精致——套准永远差一两毫米，油墨永远半透明，颗粒永远沸腾。正是这些「缺陷」让画面有体温。
- 适用：气候环保、公共卫生、社会科学、校园科普、任何想要独立杂志感的话题。
- 不适用：需要精密小字数据表的镜头（颗粒与套偏会吃掉可读性）。

## 二、参考源流

- 1980s 日本理想科学 RISO 数码孔版机；2010s 起全球独立出版与丝网印刷复兴。
- 溯源参考：stencil.wiki 的 Risograph 条目。
- 最像的存量语汇：双色叠印海报、riso zine、丝网印刷图案。
- 合法锚点：以工艺名「risograph / screen print」为锚，不点名在世设计师。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F4EFE6 | off-white recycled paper | 再生纸底 | 约 55% |
| 主墨 | #000000 | key black | 主线条、文字 | 约 20% |
| 结构 | #0078BF | medium blue | 蓝版、叠印结构 | 约 12% |
| 强调-粉 | #FF48B0 | fluorescent pink | 焦点、荧光刺 | 合计 ≤13% |
| 强调-黄 | #FFE800 | process yellow | 次级衬垫 | 同上 |

- 荧光粉必须用实测值 #FF48B0，不可用任意粉色替代。
- 粉加蓝叠印生紫是身份证：叠印区必须显示混色，不能各自平涂。

## 四、光线模型

- 模型：印刷式平光，无写实光源。
- 阴影：靠第二油墨叠印出的深色块表达，无柔和投影、无环境光遮蔽。
- 高光：纸色镂空（留白即最亮）。
- 调色名：riso two-ink duotone。

## 五、质感与瑕疵参数

- 主纹理（唯一）：riso dither 颗粒，等级 3（heavy），覆盖全画。
- 次纹理：叠印混色、滚筒压痕斑驳 10%。
- 套准偏移：1-2mm，仅大色块边缘可见。
- 油墨：半透明，实地处有斑驳不匀。
- 边缘：粗轮廓允许出血歪斜，不追求锐利。
- 做旧：轻度（再生纸的微黄与纤维）。

## 六、形状与线条

- 形状：粗轮廓加大色块，图形化简笔，几何为主。
- 线条：主线条黑版，可与色版错位 2mm 制造抖动。
- 剪影：主体在纸底上必须可辨。
- 负空间：慷慨留白，让颗粒与纸底呼吸。

## 七、材质媒介宣称

- 媒介宣称：a risograph duotone print on off-white recycled paper, fluorescent pink and blue soy inks overprinting into purple。
- 材质隐喻：发光体＝纸色镂空加网点晕圈；液体＝波浪色块；数据＝手绘感圆点。
- 表面：哑光，禁塑料光泽。

## 八、构图版式

- 版式：杂志跨页感，粗标题压顶或压底。
- 留白：≥40%。
- 主体占画面 40-60%，可故意偏置制造版面张力。
- 背景：纸底加最多 2 个色块，禁写实环境。

## 九、字体图文

- 标题：思源黑体 Heavy（回退 Rubik），可做同字两版偏移 2mm 的双色错位。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字默认交给 HTML 层叠加，避免颗粒吃掉小字。

## 十、英文提示词套件

styleSuffix（逐字锁定，追加到每条 prompt 末尾）：
risograph duotone print on off-white recycled paper, fluorescent pink and medium blue soy inks overprinting into purple, heavy grainy dither shading instead of smooth gradients, one to two millimeter registration misalignment on bold flat shapes, semi-transparent ink with roller pressure mottling, simplified zine illustration, generous flat negative space, charming handmade print imperfections, limited palette of fluorescent pink, medium blue and paper white

负面（内联）：no smooth gradients, no photorealism, no 3D render, no glossy surfaces, no lens flare, no clean perfect registration, no muddy dark colors, no fine detailed rendering, no drop shadows, no text, no watermark

示例·远景：A wide view of a recycling plant with tiny workers for scale, big flat sky, bold simplified shapes, 后接 styleSuffix
示例·中景：A scientist holding a glowing test tube, waist-up, pink and blue overprint on the sleeve, 后接 styleSuffix
示例·特写：Extreme close-up of a seedling breaking through soil, halftone dither glow around the leaf, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 power2.out 色块落位，无弹性堆料。
- 入场：遮罩揭示 ent-mask-reveal（色版逐层套上），点缀用弹性放大 ent-pop-scale（过冲 ≤4%）。
- 强调：脉冲缩放 emp-pulse；关键词用 txt-keyword-pop 切荧光粉。
- 退场：加速滑出 ext-slide-accel。
- 转场：遮罩擦除 trn-wipe-mask（色块扫过预告下一景主色）与硬切 trn-hard-cut。
- 保活：颗粒 boil 每帧 1-2px 抖动常驻（amb-breathing 幅度 ≤2%）。
- 印刷人格：色版先粉后蓝错峰 80ms「啪」套上，套准偏移 1-2mm 全程保留。

## 复刻钥匙

1. 荧光粉 #FF48B0+中蓝 #0078BF 半透明叠印生紫——叠印区必须混色，各自平涂即穿帮。
2. dither 颗粒沸腾+套准偏移 1-2mm 同时在场，缺一不可。
3. 一切过渡用网点抖动零渐变，再生纸微黄底+滚筒压痕斑驳做印刷体温。

## 十二、验收清单

1. 荧光粉是否为实测 #FF48B0，而非随手粉色。
2. 粉蓝叠印区是否显示混色紫，而非各自平涂。
3. 颗粒 dither 与套准偏移是否同时存在（缺一不可）。
4. 是否无渐变（过渡一律网点抖动）。
5. 油墨是否半透明、实地处有斑驳。
6. 边缘是否允许出血歪斜而非锐利矢量。
7. 纸底是否为再生纸微黄 #F4EFE6，非死白。
8. 专色是否 ≤3（黑加两专色）。
9. 留白是否 ≥40%。
10. 缩略图列队测试：与前 3 张已验收图并排不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-halftone-pop',
    name: '波普网点',
    nameEn: 'Halftone Pop',
    category: '印刷媒介',
    description: '「WHAAM!」式的爆炸戏剧感：等距等大 Ben-Day 圆点造中间调、粗黑轮廓、四色高饱和、爆炸框加拟声词。把知识点变成漫画高潮页。',
    suitableFor: '物理碰撞与能量、辟谣打假、突发科学新闻、化学反应、青少年科普',
    palette: {
      bg: '#FBF7EE',
      primary: '#14100C',
      secondary: '#2A52BE',
      accent: ['#E5262A', '#FBD500'],
    },
    fonts: { display: '思源黑体 Heavy / Anton', body: '思源黑体 / Noto Sans SC' },
    mood: ['戏剧', '爆发', '漫画', '高饱和'],
    forbidden: [
      '变径调频网点（必须等距等大 Ben-Day 圆点，非照片调频网点）',
      '纤细描边（轮廓要粗到夸张 3-5px）',
      '平滑渐变（中间调只能靠网点密度）',
      '照片写实质感',
      '低饱和灰调（波普必须响亮）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '漫画的爆发：back.out(1.6) 爆框弹出，expo.in 拖拽速度线，重手法克制',
      entranceStyle: '弹性放大（ent-pop-scale，爆炸框 pop 弹出）与遮罩揭示（ent-mask-reveal，网点由疏到密显影）',
      transitionStyle: '硬切（trn-hard-cut，分格漫画式）与曝光闪切（trn-flash-cut，取下一景主色）',
      notes: '拟声词砸屏对齐重拍；冲击抖动 emp-shake 全片 ≤2 次；速度线拖拽横移；网点显影错峰',
    },
    mediumClaim: 'a 1960s pop-art comic book print with regular Ben-Day dots, bold black outlines and CMYK spot inks on cream newsprint',
    texture: {
      heroTexture: 'regular Ben-Day dots, equal size 1-2mm',
      secondary: ['bold black ink outlines', 'slight CMYK misregistration'],
      grainLevel: 2,
      grainPromptWord: 'regular comic halftone dot texture',
      edgeQuality: 'thick bold black outlines on everything',
      agingLevel: 'lightly worn newsprint',
    },
    lighting: {
      model: '无写实光；高光＝网点稀疏区，阴影＝蓝点叠加区',
      shadow: '网点密度加深表达，无柔影',
      gradeName: 'CMYK comic spot color',
    },
    eraArtifacts: ['CMYK 套印微偏 0.5mm', '新闻纸微黄', '点阵显影感'],
    promptKit: {
      styleSuffix:
        'pop art comic book halftone style, regular equal-sized Ben-Day dots forming midtones, thick bold black ink outlines on every shape, primary red, yellow and blue spot inks on cream newsprint, dramatic close-up composition with a starburst explosion panel and onomatopoeia lettering, slight CMYK registration offset, flat printed light with no smooth gradients, high-saturation 1960s Lichtenstein comic print, speech bubble drama',
      negativePrompt:
        'no smooth gradients, no photorealism, no 3D render, no thin outlines, no variable frequency halftone, no pastel muted colors, no soft shadows, no realistic lighting, no blurry edges, no watermark',
      paletteLine:
        'cream newsprint (#FBF7EE), ink black (#14100C), comic red (#E5262A), comic yellow (#FBD500) and comic blue (#2A52BE)',
      bannedWords: ['pastel', 'gradient', 'photorealistic', 'muted', 'soft'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FBF7EE',
        '--primary': '#14100C',
        '--accent': '#E5262A',
        '--ink-yellow': '#FBD500',
        '--ink-blue': '#2A52BE',
      },
      grainOverlayOpacity: 0.12,
      halftone: true,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '响亮而戏剧，像被放大到墙面尺寸的漫画高潮页正在朝你「WHAAM!」',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'dramatic comic-panel impact, loud high-saturation primaries, regular Ben-Day dot texture',
    },
    temperature: {
      axis: 'warm',
      register: 'newsprint-pop-warm',
      kelvinHint: '',
      promptWords: 'hot comic red and yellow shouting over cream newsprint with blue dot shadows',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'cheap newsprint',
      imperfection: 'CMYK registration offset 0.5mm, slight newsprint yellowing, visible dot lattice',
      promptWords: 'regular comic halftone dots with slight CMYK misregistration on newsprint',
    },
    referenceAnchors: [
      { term: 'Ben-Day dots comic print', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成对话气泡与英文拟声词字母，需按题材保留或交渲染层' },
      { term: 'Roy Lichtenstein pop art', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: '会拉入金发漫画女郎与战斗机等其经典母题，需声明科普主体' },
    ],
    lightingScript: {
      keySource: 'none: flat spot-color print',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'highlights are sparse-dot paper zones, shadows are dense blue dot fields',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'high, poster-loud',
      promptLine: 'flat printed light, midtones and shadows built purely from Ben-Day dot density, no smooth shading',
    },
    feelLexicon: [
      { feel: '爆炸戏剧', channel: 'composition', promptPhrase: 'starburst explosion panel with onomatopoeia lettering and speed lines', avoidWords: ['calm layout', 'soft mood'] },
      { feel: '网点中间调', channel: 'surface', promptPhrase: 'regular equal-sized Ben-Day dots forming every midtone', avoidWords: ['variable frequency halftone', 'smooth gradient'] },
      { feel: '粗线宪法', channel: 'composition', promptPhrase: 'thick bold black ink outlines on every shape', avoidWords: ['thin outlines', 'blurry edges'] },
    ],
    negativeDiscipline: [
      { avoid: 'variable frequency photo halftone', insteadSay: 'regular equal-sized Ben-Day dots at 1-2mm', severity: 'hard' },
      { avoid: 'thin delicate outlines', insteadSay: 'exaggerated bold black outlines 3-5px on everything', severity: 'hard' },
      { avoid: 'pastel muted palette', insteadSay: 'loud high-saturation comic red yellow and blue', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶白新闻纸底、等距等大 Ben-Day 网点、3-5px 粗黑轮廓、红主角/蓝阴影/黄爆点分工。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the Ben-Day dots, bold outlines and primary spot inks unchanged, change only the dramatic subject。',
    design: `# 视觉规范：波普网点

## 一、元信息与定位

- 风格 id：pm-halftone-pop ｜ 家族：印刷媒介 ｜ 年代：1879 Ben-Day 至 mid-century 漫画 ｜ 地域：欧美廉价漫画印刷
- 一句话 DNA：把知识点变成漫画高潮页的信息肾上腺素。
- 定位叙事：这是一页放大到墙面尺寸的廉价彩色漫画。等距等大的 Ben-Day 圆点撑起所有中间调，粗黑轮廓框住一切，红黄蓝三原色喊得震天响。每一帧都是「WHAAM!」的那一格。
- 适用：物理碰撞与能量、辟谣打假（MYTH→BUSTED）、突发科学新闻、化学反应。
- 不适用：需要柔和层次与写实质感的抒情镜头。

## 二、参考源流

- 1879 Benjamin Day 发明网点工艺；mid-century 漫画印刷；Roy Lichtenstein 放大成波普艺术；近年《平行宇宙》复兴。
- 溯源参考：维基 Ben-Day process 条目。
- 合法锚点：可引已故者 Lichtenstein 与「Ben-Day dots / comic print」工艺名。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #FBF7EE | cream newsprint | 纸白底 | 约 50% |
| 主线 | #14100C | ink black | 粗黑轮廓、文字 | 约 22% |
| 结构-蓝 | #2A52BE | comic blue | 阴影网点、次要面 | 约 13% |
| 强调-红 | #E5262A | comic red | 主角、警示 | 合计 ≤15% |
| 强调-黄 | #FBD500 | comic yellow | 爆炸框、衬垫 | 同上 |

- 四色高饱和，中间调只用网点密度做，不用透明度。
- 红做主角、蓝做阴影、黄做爆点，职责不互换。

## 四、光线模型

- 模型：无写实光照的印刷平光。
- 高光：网点稀疏区（露出纸白）。
- 阴影：蓝点叠加区，密度越高越暗，无柔影。
- 调色名：CMYK comic spot color。

## 五、质感与瑕疵参数

- 主纹理（唯一）：规则等大 Ben-Day 圆点，点径 1-2mm，等级 2。
- 次纹理：粗黑轮廓、CMYK 套印微偏 0.5mm。
- 边缘：一切图形粗黑描边 3-5px。
- 做旧：新闻纸微黄，轻度。
- 禁忌：变径调频网点会破坏波普识别度。

## 六、形状与线条

- 形状：粗描边一切；速度线、十二角星爆炸框、对话气泡。
- 线条：轮廓粗到夸张，转角利落。
- 拟声词：大字倾斜 15° 加白描边，是画面主角之一。
- 剪影：戏剧性大特写，主体压满画格。

## 七、材质媒介宣称

- 媒介宣称：a 1960s pop-art comic book print with regular Ben-Day dots, bold black outlines and CMYK spot inks on cream newsprint。
- 材质隐喻：能量＝爆炸框加放射速度线；冲击＝拟声词大字；数据＝对话气泡里的粗体数字。
- 表面：哑光印刷。

## 八、构图版式

- 版式：单格漫画大特写，或分格并置。
- 留白：靠爆炸框与气泡组织，主体占 60-80%。
- 视角：戏剧性仰视或大特写，制造冲击。
- 背景：纸底加网点，禁写实环境。

## 九、字体图文

- 标题：思源黑体 Heavy（回退 Anton），拟声词可倾斜加白描边。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：气泡与爆炸框内的关键词可保留，长句交 HTML 层。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
pop art comic book halftone style, regular equal-sized Ben-Day dots forming midtones, thick bold black ink outlines on every shape, primary red, yellow and blue spot inks on cream newsprint, dramatic close-up composition with a starburst explosion panel and onomatopoeia lettering, slight CMYK registration offset, flat printed light with no smooth gradients, high-saturation 1960s Lichtenstein comic print, speech bubble drama

负面（内联）：no smooth gradients, no photorealism, no 3D render, no thin outlines, no variable frequency halftone, no pastel muted colors, no soft shadows, no realistic lighting, no blurry edges, no watermark

示例·远景：A wide shot of two particles about to collide, big empty panel with speed lines converging, 后接 styleSuffix
示例·中景：A shocked scientist pointing at a beaker, waist-up, speech bubble above, 后接 styleSuffix
示例·特写：Extreme close-up of an explosion labeled with a starburst onomatopoeia panel, 后接 styleSuffix

## 十一、动效人格

- 能量：高。签名缓动 back.out(1.6) 爆框弹出。
- 入场：弹性放大 ent-pop-scale（爆炸框 pop）、遮罩揭示 ent-mask-reveal（网点由疏到密显影）。
- 强调：冲击抖动 emp-shake（全片 ≤2 次）、关键词强调 txt-keyword-pop。
- 退场：加速滑出 ext-slide-accel（速度线拖拽）。
- 转场：硬切 trn-hard-cut（分格式）、曝光闪切 trn-flash-cut（取下一景主色，禁纯白）。
- 印刷人格：拟声字砸屏对齐旁白重拍，网点显影错峰入场。

## 复刻钥匙

1. 等距等大 Ben-Day 圆点（1-2mm）撑起全部中间调——变径调频网点即穿帮。
2. 一切图形粗黑描边 3-5px，红黄蓝高饱和三原色+爆炸框/气泡承载关键词。
3. 零渐变零柔影：高光=网点稀疏露纸白，阴影=蓝点加密，套印微偏 0.5mm。

## 十二、验收清单

1. 点阵是否规则等大 Ben-Day，而非照片调频网点。
2. 轮廓是否粗到夸张（3-5px）。
3. 中间调是否只由网点密度构成（无渐变）。
4. 是否有一个爆炸框或气泡承载关键词。
5. 四色是否高饱和响亮，无灰蒙调。
6. CMYK 套印是否有 0.5mm 微偏。
7. 纸底是否 cream 微黄。
8. 冲击抖动是否全片 ≤2 次。
9. 大特写构图是否有戏剧冲击力。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-cyanotype',
    name: '蓝晒',
    nameEn: 'Cyanotype',
    category: '印刷媒介',
    description: '阳光亲手「晒」出的普鲁士蓝标本幽灵：单一蓝阶、白色负像剪影、手刷药液的毛刷边痕、曝光云斑。摄影术与博物学的初恋。',
    suitableFor: '植物与藻类、摄影化学、光与影原理、女性科学史、档案与记忆',
    palette: {
      bg: '#0E2F5C',
      primary: '#EFF3F5',
      secondary: '#2E5C8F',
      accent: ['#7FA8CE', '#081F3D'],
    },
    fonts: { display: '思源宋体 Medium / Cormorant', body: '思源黑体 / Noto Sans SC' },
    mood: ['安静', '神圣', '单色', '手工'],
    forbidden: [
      '普鲁士蓝之外的任何色相（单色蓝阶）',
      '干净印刷边缘（必须有手刷药液的毛刷痕）',
      '正像实心主体（主体必须是白色负像剪影）',
      '均匀无斑的完美曝光（云状斑驳是手工证据）',
      '硬边矢量轮廓',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '显影的缓慢：power2.out 曝光渐深，sine.inOut 漂浮，一切慢而柔',
      entranceStyle: '模糊聚焦（ent-blur-focus，曝光显影由白渐深蓝）与遮罩揭示（ent-mask-reveal，阳光扫过）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve，水洗波纹式）为主，禁硬切',
      notes: '曝光显影动画（物体轮廓留白、背景晒蓝）；标本如漂浮轻摆 amb-float-drift；时长整体放宽 20%',
    },
    mediumClaim: 'a hand-coated cyanotype photogram, white botanical silhouettes on deep prussian blue sun-exposed paper',
    texture: {
      heroTexture: 'uneven hand-coated cyanotype wash',
      secondary: ['exposure cloud mottling', 'brush stroke edges'],
      grainLevel: 2,
      grainPromptWord: 'sun-exposed paper texture with uneven cloudy tone',
      edgeQuality: 'soft diffraction halo around white silhouettes',
      agingLevel: 'aged paper',
    },
    lighting: {
      model: '负像逻辑——遮光处留白，背景被阳光晒蓝；白色剪影自带内透明层次',
      shadow: '无投影，深浅由曝光时间决定',
      gradeName: 'monochrome prussian blue',
    },
    eraArtifacts: ['刷涂毛刷边痕', '曝光云状斑驳 15%', '水洗波纹', '纸纤维透出'],
    promptKit: {
      styleSuffix:
        'hand-coated cyanotype photogram in the Anna Atkins tradition, luminous white silhouettes of algae and ferns on deep prussian blue paper, single monochrome blue tonal scale, uneven hand-brushed emulsion with visible brush strokes at the edges, cloudy sun-exposure mottling, soft diffraction halo around specimen outlines, handwritten white specimen labels, fibrous sun-exposed paper texture, quiet nineteenth-century scientific blueprint elegance, negative-image botanical study',
      negativePrompt:
        'no other hues, no red, no green, no photorealism, no 3D render, no hard vector edges, no clean printed borders, no solid positive subject, no glossy surface, no digital gradient, no watermark',
      paletteLine:
        'deep prussian blue (#0E2F5C), mid blue (#2E5C8F), pale blue (#7FA8CE), paper white (#EFF3F5) and abyss blue (#081F3D)',
      bannedWords: ['colorful', 'photorealistic', 'vector', 'glossy', 'sharp'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0E2F5C',
        '--primary': '#EFF3F5',
        '--accent': '#7FA8CE',
        '--blue-mid': '#2E5C8F',
        '--blue-deep': '#081F3D',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.25,
    },
    firstImpression: {
      oneLiner: '安静而神圣，像阳光亲手在深蓝纸上晒出的标本幽灵',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'quiet nineteenth-century blueprint elegance, luminous negative-image silhouettes, contemplative monochrome depth',
    },
    temperature: {
      axis: 'cool',
      register: 'prussian-blue-mono',
      kelvinHint: '',
      promptWords: 'single deep prussian blue tonal scale with luminous paper-white silhouettes',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'sun-exposed fibrous paper',
      imperfection: 'hand-brushed emulsion edges, cloudy exposure mottling 15%, water-wash ripples, paper fibers',
      promptWords: 'uneven hand-coated wash with brush stroke edges and cloudy sun mottling',
    },
    referenceAnchors: [
      { term: 'cyanotype photogram', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成蕨叶/藻类标本页构图与手写反白标签，非植物题材需声明主体' },
      { term: 'Anna Atkins algae blueprint book', type: 'deceasedArtist', strength: 'secondary', legality: 'safe', contentLeak: '会强化一页一标本的图鉴排版与藻类分枝形态' },
    ],
    lightingScript: {
      keySource: 'sunlight exposure itself (negative logic)',
      direction: 'from directly above the pressed specimen',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, tone equals exposure time, blocked areas stay white',
      rim: 'soft 2px diffraction halo around silhouettes',
      atmosphere: 'clean',
      contrastRatio: 'white-on-deep-blue, reverent',
      promptLine: 'negative-image sun exposure, blocked shapes staying luminous white with soft diffraction halos on deep prussian blue',
    },
    feelLexicon: [
      { feel: '负像幽灵', channel: 'light', promptPhrase: 'luminous white specimen silhouettes left unexposed on sun-blued paper', avoidWords: ['solid positive subject'] },
      { feel: '手刷体温', channel: 'surface', promptPhrase: 'visible brush strokes at the coated edges with cloudy exposure mottling', avoidWords: ['clean printed borders'] },
      { feel: '单色神圣', channel: 'color', promptPhrase: 'one monochrome prussian blue scale from abyss to pale', avoidWords: ['any second hue', 'colorful'] },
    ],
    negativeDiscipline: [
      { avoid: 'any hue beyond prussian blue', insteadSay: 'single monochrome blue tonal scale only', severity: 'hard' },
      { avoid: 'solid painted positive subjects', insteadSay: 'white negative silhouettes left by blocked sunlight', severity: 'hard' },
      { avoid: 'hard vector edges', insteadSay: 'soft diffraction halos and hand-brushed emulsion borders', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深普鲁士蓝底、白色负像剪影、毛刷边痕+曝光云斑、2px 衍射柔晕。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the cyanotype negative logic, single blue scale and hand-coated edges unchanged, change only the specimen。',
    design: `# 视觉规范：蓝晒 Cyanotype

## 一、元信息与定位

- 风格 id：pm-cyanotype ｜ 家族：印刷媒介 / 早期摄影 ｜ 年代：1842-1843 起 ｜ 地域：英国科学博物学
- 一句话 DNA：阳光亲手晒出的普鲁士蓝标本幽灵，安静而神圣。
- 定位叙事：这是一页被阳光直接曝晒出的蓝晒图鉴。物体压在涂了感光药液的纸上遮住阳光，背景被晒成深普鲁士蓝，物体留下白色的负像剪影。药液是手刷的，边缘有毛刷痕，曝光有云状不匀——这是手工与阳光的合作。
- 适用：植物与藻类、摄影化学、光与影原理、女性科学史、档案与记忆。
- 不适用：需要多彩或精密线稿数据图的镜头。

## 二、参考源流

- 1842 Herschel 发明氰版；1843 Anna Atkins 用它做出史上第一本摄影插图书（英国藻类图鉴）。
- 溯源参考：纽约公共图书馆 Anna Atkins 蓝晒展。
- 合法锚点：已故者 Anna Atkins 与「cyanotype photogram」工艺名可用。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #0E2F5C | deep prussian blue | 被晒蓝的底 | 约 55% |
| 主体 | #EFF3F5 | paper white | 白色负像标本 | 约 22% |
| 结构 | #2E5C8F | mid blue | 中密度过渡蓝 | 约 12% |
| 强调-浅 | #7FA8CE | pale blue | 衍射柔晕、浅曝区 | 合计 ≤11% |
| 强调-深 | #081F3D | abyss blue | 边缘深渊、暗角 | 同上 |

- 全片单一蓝阶，禁任何其他色相。
- 白色即主体：主体是「没被晒到」的纸白负像，不是画上去的实心色。

## 四、光线模型

- 模型：负像逻辑——遮光处留白，受光处变蓝。
- 白剪影自带内透明层次（薄处透蓝、厚处纯白）。
- 阴影：无投影；深浅＝曝光时间。
- 调色名：monochrome prussian blue。

## 五、质感与瑕疵参数

- 主纹理：手刷药液不匀的涂布痕，等级 2。
- 次纹理：曝光云状斑驳 15%、纸纤维透出。
- 边缘：标本轮廓带 2px 光衍射柔晕，非硬边。
- 手工证据：画框四周留毛刷刷痕、水洗波纹。
- 做旧：纸张老化偏暖。

## 六、形状与线条

- 形状：真实标本的自然轮廓（藻类分枝、蕨叶羽状）。
- 线条：无描边线；形由白蓝对比界定。
- 排布：图鉴式一页一标本，居中或网格。
- 负空间：深蓝海占据大片，标本漂浮其上。

## 七、材质媒介宣称

- 媒介宣称：a hand-coated cyanotype photogram, white botanical silhouettes on deep prussian blue sun-exposed paper。
- 材质隐喻：透明体＝浅蓝柔晕；生命＝白色负像；标注＝手写反白斜体。
- 表面：哑光纸，无光泽。

## 八、构图版式

- 版式：博物图鉴式，一页一主标本，四周留刷痕边。
- 留白：深蓝背景即「留白」，占 ≥55%。
- 主体位置：居中略偏上，下方留手写标签位。
- 背景：纯蓝晒底，禁写实环境。

## 九、字体图文

- 标题：思源宋体 Medium（回退 Cormorant），手写斜体学名反白。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：白色手写标签可入画，正文交 HTML 层。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
hand-coated cyanotype photogram in the Anna Atkins tradition, luminous white silhouettes of algae and ferns on deep prussian blue paper, single monochrome blue tonal scale, uneven hand-brushed emulsion with visible brush strokes at the edges, cloudy sun-exposure mottling, soft diffraction halo around specimen outlines, handwritten white specimen labels, fibrous sun-exposed paper texture, quiet nineteenth-century scientific blueprint elegance, negative-image botanical study

负面（内联）：no other hues, no red, no green, no photorealism, no 3D render, no hard vector edges, no clean printed borders, no solid positive subject, no glossy surface, no digital gradient, no watermark

示例·远景：A full page of fern fronds arranged like a specimen sheet, deep blue field, 后接 styleSuffix
示例·中景：A single seaweed frond as a glowing white silhouette, handwritten label below, 后接 styleSuffix
示例·特写：Extreme close-up of a leaf edge dissolving into pale blue diffraction halo, 后接 styleSuffix

## 十一、动效人格

- 能量：沉静。时长整体放宽 20%。
- 入场：模糊聚焦 ent-blur-focus（曝光显影由白渐深蓝）、遮罩揭示 ent-mask-reveal（阳光角度扫过）。
- 强调：脉冲缩放 emp-pulse（极轻）、光晕呼吸 amb-glow-pulse。
- 退场：收缩消失 ext-shrink-fade。
- 转场：失焦叠化 trn-defocus-dissolve（水洗波纹式），禁硬切。
- 保活：标本如漂浮般轻摆 amb-float-drift。

## 复刻钥匙

1. 负像逻辑身份证：主体是「没被晒到」的白色剪影，实心正像即穿帮。
2. 全画单一普鲁士蓝阶（深渊蓝→纸白），出现第二色相立刻废。
3. 手工证据三件套：毛刷药液边痕+曝光云状斑驳 15%+轮廓 2px 衍射柔晕。

## 十二、验收清单

1. 是否单一普鲁士蓝阶，无其他色相。
2. 主体是否为白色负像剪影，而非实心正像。
3. 是否有手刷毛刷边痕与曝光云斑。
4. 标本轮廓是否带柔晕，无硬边。
5. 背景蓝是否有显影不匀（非纯色平铺）。
6. 是否有手写反白标签的图鉴感。
7. 深蓝背景占比是否 ≥55%。
8. 运动是否慢而柔（无快速弹跳）。
9. 纸张是否有老化纤维感。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-blueprint',
    name: '工程蓝图',
    nameEn: 'Blueprint Drafting',
    category: '印刷媒介',
    description: '「建造之前的想象」：白线在深蓝上生长，三级线宽、三视图与剖面、尺寸链、图签栏与折痕。一切尚是计划，工程过程感染力极强。',
    suitableFor: '建筑与桥梁、机械设计、航天器结构、专利史、设计过程叙事',
    palette: {
      bg: '#123C8C',
      primary: '#E8EFFA',
      secondary: '#7E9CD1',
      accent: ['#F2C230', '#0A2354'],
    },
    fonts: { display: '思源黑体 Medium / IBM Plex Mono', body: '思源黑体 / Noto Sans SC' },
    mood: ['精密', '计划感', '冷静', '工程'],
    forbidden: [
      '单一线宽（必须三级：轮廓粗 / 尺寸细 / 中心点划）',
      '纯平蓝底（必须有化学显影云斑不匀）',
      '手绘抖动线（工程线笔直精确）',
      '黄批注之外的第二强调色',
      '照片写实材质与拟物高光',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '绘图仪的精准：expo.out 快出急停，描线走匀速（机械语义豁免），过冲为 0',
      entranceStyle: '描边生长（ent-draw-on，白线沿路径描线，机械豁免匀速）与遮罩揭示（ent-mask-reveal）',
      transitionStyle: '整体推移（trn-push，图纸换页）与遮罩擦除（trn-wipe-mask，图纸展开）',
      notes: '白线描线生长；尺寸标注延伸弹出；图章「咚」落定稿；机械落位即停无弹性',
    },
    mediumClaim: 'a vintage cyanotype engineering blueprint, white technical linework on deep blue chemically developed paper with a title block',
    texture: {
      heroTexture: 'uneven chemical development clouds on blue',
      secondary: ['fold crease white lines', 'edge green tint from ammonia'],
      grainLevel: 1,
      grainPromptWord: 'subtle blueprint paper mottling',
      edgeQuality: 'precise white drafting lines in three weights',
      agingLevel: 'lightly worn document',
    },
    lighting: {
      model: '无光影；白线即全部信息',
      shadow: '无',
      gradeName: 'cyanotype blueprint blue',
    },
    eraArtifacts: ['折痕十字白线两道', '图签栏与角章', '边缘泛绿 3%', '显影云斑 10%'],
    promptKit: {
      styleSuffix:
        'vintage engineering blueprint style, crisp white technical linework on deep cyanotype blue paper, three distinct line weights for outline dimension and center lines, orthographic three-view and section drawings with dimension chains and arrows, forty-five degree section hatching, a title block in the corner, fold crease lines, uneven chemical development clouds, one yellow pencil annotation accent, precise drafting document, no photorealism',
      negativePrompt:
        'no photorealism, no 3D render, no hand-drawn wobble, no solid flat blue, no color photography, no soft shadows, no glossy surface, no second accent color, no perspective distortion, no watermark',
      paletteLine:
        'blueprint blue (#123C8C), white line (#E8EFFA), secondary line (#7E9CD1), deep corner (#0A2354) and pencil yellow (#F2C230)',
      bannedWords: ['photorealistic', 'colorful', 'wobble', 'glossy', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#123C8C',
        '--primary': '#E8EFFA',
        '--accent': '#F2C230',
        '--line-2': '#7E9CD1',
        '--deep': '#0A2354',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '精密而冷静，像一份建造之前的白线蓝底工程宣言',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'precise drafting-document authority, engineered white linework, before-construction anticipation',
    },
    temperature: {
      axis: 'cool',
      register: 'blueprint-blue-cool',
      kelvinHint: '',
      promptWords: 'deep cyanotype blue field carrying crisp white technical lines',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'chemically developed blueprint paper',
      imperfection: 'development clouds 10%, fold crease white lines, 3% ammonia green edge tint',
      promptWords: 'subtle blueprint paper mottling with fold creases and uneven development',
    },
    referenceAnchors: [
      { term: 'cyanotype engineering blueprint', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成图签栏/尺寸数字等英文制图标注，可入画但需控制乱码' },
      { term: 'orthographic drafting document', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会把主体拉向三视图正投影展开，透视场景需另行声明' },
    ],
    lightingScript: {
      keySource: 'none: line is all information',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows at all, hierarchy via three line weights and dash patterns',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'white-on-blue document contrast',
      promptLine: 'no lighting, pure white drafting lines in three weights carrying every bit of information on blue',
    },
    feelLexicon: [
      { feel: '计划感', channel: 'composition', promptPhrase: 'orthographic three-view layout with dimension chains, arrows and a corner title block', avoidWords: ['perspective distortion', 'casual sketch'] },
      { feel: '三级线宽', channel: 'composition', promptPhrase: 'thick outlines, thin dimension lines and dot-dash center lines clearly distinct', avoidWords: ['single uniform line weight'] },
      { feel: '化学体温', channel: 'surface', promptPhrase: 'uneven chemical development clouds with fold creases on blue paper', avoidWords: ['solid flat blue'] },
    ],
    negativeDiscipline: [
      { avoid: 'single uniform line weight', insteadSay: 'three line weights: 1.2mm outline, 0.6mm dimension, 0.3mm center dot-dash', severity: 'hard' },
      { avoid: 'solid flat blue background', insteadSay: 'chemically developed blue with cloudy mottling and fold creases', severity: 'hard' },
      { avoid: 'second accent color', insteadSay: 'only one yellow pencil annotation, everything else white on blue', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：蓝图蓝底+显影云斑、三级白线宽、45° 剖面排线、图签栏+折痕。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the blueprint blue, three-weight white linework and document artifacts unchanged, change only the engineered subject。',
    design: `# 视觉规范：工程蓝图 Blueprint

## 一、元信息与定位

- 风格 id：pm-blueprint ｜ 家族：印刷媒介 / 工程复制图 ｜ 年代：1842 氰版工艺起 ｜ 地域：工业工程制图
- 一句话 DNA：建造之前的想象——白线在深蓝上生长。
- 定位叙事：这是一张老式蓝图（白线蓝底的氰版复制图）。所有信息都是白色细线在深蓝纸上画出来的：三视图、剖面、尺寸链、中心线、图签栏。蓝底有化学显影的云状不匀，纸上有折痕，角落有图章——它是一份真实的工程文件。
- 适用：建筑与桥梁、机械设计、航天器结构、专利史、任何「这东西是怎么被设计出来的」。
- 不适用：需要彩色写实或柔和氛围的镜头。

## 二、参考源流

- 1842 氰版工艺应用于工程复制，白线蓝底（后被 diazo 白图取代）。
- 溯源参考：维基 Blueprint 条目。
- 合法锚点：「blueprint / cyanotype / orthographic drafting」工艺与制图术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #123C8C | blueprint blue | 蓝图底 | 约 60% |
| 主线 | #E8EFFA | white line | 主轮廓线、文字 | 约 22% |
| 次线 | #7E9CD1 | secondary line | 尺寸线、网格 | 约 10% |
| 强调-黄 | #F2C230 | pencil yellow | 铅笔批注 | ≤5% |
| 深角 | #0A2354 | deep corner | 折角暗部、显影深处 | ≤3% |

- 单强调色纪律：黄色只做手写批注，其余一律白蓝。
- 白线三级粗细：轮廓 1.2mm、尺寸 0.6mm、中心点划 0.3mm。

## 四、光线模型

- 模型：无光影，白线即全部信息。
- 阴影：无。
- 高光：无（信息靠线宽与虚实分层）。
- 调色名：cyanotype blueprint blue。

## 五、质感与瑕疵参数

- 主纹理：蓝底化学显影云状不匀 10%，等级 1。
- 次纹理：折痕十字白线、边缘氨水泛绿 3%。
- 线条：三级线宽等级分明。
- 文件感：右下图签栏、比例标注、角章。
- 做旧：轻度折痕与纸张磨损。

## 六、形状与线条

- 形状：正投影三视图、剖面符号、中心线点划线。
- 线条：绘图仪般笔直精确，无手绘抖动。
- 填充：剖面用 45° 细排线，非实心。
- 负空间：图纸留 4% 图框，元素正交排布。

## 七、材质媒介宣称

- 媒介宣称：a vintage cyanotype engineering blueprint, white technical linework on deep blue chemically developed paper with a title block。
- 材质隐喻：金属＝白线轮廓加剖面排线；运动＝虚线路径加箭头；数据＝尺寸链数字。
- 表面：哑光蓝图纸。

## 八、构图版式

- 版式：工程图纸，四周图框，右下图签栏。
- 留白：蓝底占 60%，图形正交排布。
- 视角：正投影为主，剖面/爆炸图为招牌。
- 背景：纯蓝图底加极淡网格。

## 九、字体图文

- 标题：思源黑体 Medium（回退 IBM Plex Mono，工程标注感）。
- 正文与标注：思源黑体；尺寸数字等宽。
- 图内文字：图签栏与尺寸标注可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
vintage engineering blueprint style, crisp white technical linework on deep cyanotype blue paper, three distinct line weights for outline dimension and center lines, orthographic three-view and section drawings with dimension chains and arrows, forty-five degree section hatching, a title block in the corner, fold crease lines, uneven chemical development clouds, one yellow pencil annotation accent, precise drafting document, no photorealism

负面（内联）：no photorealism, no 3D render, no hand-drawn wobble, no solid flat blue, no color photography, no soft shadows, no glossy surface, no second accent color, no perspective distortion, no watermark

示例·远景：A full blueprint sheet of a suspension bridge with three orthographic views and a title block, 后接 styleSuffix
示例·中景：An exploded assembly of a gear mechanism with dashed assembly lines and dimension chains, 后接 styleSuffix
示例·特写：Extreme close-up of a bolt cross-section with 45-degree hatching and a yellow pencil note, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 expo.out 快出急停，过冲为 0。
- 入场：描边生长 ent-draw-on（白线沿路径描线，机械豁免匀速）、遮罩揭示 ent-mask-reveal。
- 强调：底线描画 emp-underline-draw、数字跳动 emp-count-up（尺寸标注延伸弹出）。
- 退场：加速滑出 ext-slide-accel。
- 转场：整体推移 trn-push（图纸换页）、遮罩擦除 trn-wipe-mask（图纸展开）。
- 工程人格：图章「咚」落定稿，机械落位即停无弹性。

## 复刻钥匙

1. 三级线宽等级分明（轮廓 1.2/尺寸 0.6/中心点划 0.3mm）——单一线宽即穿帮。
2. 蓝底必须有化学显影云斑 10%+折痕十字白线+图签栏，纯平蓝即数码假货。
3. 白线笔直精确零手绘抖动，黄铅笔批注是唯一的第二色。

## 十二、验收清单

1. 白线是否三级线宽等级分明。
2. 蓝底是否有化学显影云斑（非纯色平铺）。
3. 是否有图签栏与折痕的文件感。
4. 线条是否笔直精确无手绘抖动。
5. 批注是否只用黄色（单强调色纪律）。
6. 是否为正投影/剖面/爆炸图之一。
7. 剖面是否用 45° 排线填充。
8. 边缘是否有轻微氨水泛绿。
9. 入场描线是否匀速（机械豁免）而落位无弹。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-letterpress-news',
    name: '铅活字老报纸',
    nameEn: 'Letterpress Newsprint',
    category: '印刷媒介',
    description: '「EXTRA! 号外!」——用 1900 年的新闻嗓门播报科学发现：木活字头条压凹陈黄新闻纸、油墨飞白、多栏栏线、指示手符号。历史现场感拉满。',
    suitableFor: '科学史大事件、新闻素养、印刷与传播史、重大发现的历史时刻',
    palette: {
      bg: '#E9E0CB',
      primary: '#241F1A',
      secondary: '#6E675B',
      accent: ['#A93226', '#B4AB97'],
    },
    fonts: { display: '思源宋体 Heavy / Clarendon', body: '思源宋体 / Noto Serif SC' },
    mood: ['历史现场', '号外', '权威', '做旧'],
    forbidden: [
      '扁平等大的字号（头条与正文比须 ≥10:1）',
      '干净均匀的油墨（必须有飞白与铅字压痕）',
      '单栏无栏线的现代版式',
      '照片写实（照片须网点化 30lpi）',
      '鲜艳高饱和色（近单色加一红）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '铅字砸落的果断：power4.out 压印落定，expo.in 干脆退场',
      entranceStyle: '弹性放大（ent-pop-scale，头条砰然放大，过冲 ≤5%）与逐词浮现（txt-word-by-word，打字机式）',
      transitionStyle: '硬切（trn-hard-cut）与整体推移（trn-push，报纸换版）',
      notes: '活字逐个错峰 80ms 压上；油墨滚筒扫过显影（trn-wipe-mask）；铅字压痕与飞白保留',
    },
    mediumClaim: 'a 1900s letterpress newspaper front page, worn wood type headline deeply impressed into yellowed newsprint',
    texture: {
      heroTexture: 'letterpress impression with ink squeeze',
      secondary: ['dry roller ink mottling', '30lpi halftone photo'],
      grainLevel: 2,
      grainPromptWord: 'uneven letterpress ink texture on newsprint',
      edgeQuality: 'worn wood type with chipped edges',
      agingLevel: 'aged, acidified yellow spots',
    },
    lighting: {
      model: '无写实光；照片素材做高反差网点化',
      shadow: '文字周围 1px 亮边模拟压凹 deboss',
      gradeName: 'newsprint monochrome plus red',
    },
    eraArtifacts: ['铅字压痕 deboss', '油墨飞白 15%', '纸张酸化黄斑', '撕边', '报纸网点照片 30lpi'],
    promptKit: {
      styleSuffix:
        'vintage letterpress newspaper front page, bold wood type headline with worn chipped edges deeply impressed into yellowed newsprint, uneven black ink with dry roller mottling and ink squeeze, multi-column layout divided by thin ornamental rules, a coarse thirty-line halftone photograph, a pointing hand symbol, one faded wood-type red accent, acidified paper with foxing and torn edges, dramatic 1900s extra edition headline, no photorealism',
      negativePrompt:
        'no photorealism, no 3D render, no clean even ink, no bright saturated colors, no modern single column, no smooth gradients, no glossy surface, no full-color photography, no crisp digital edges, no watermark',
      paletteLine:
        'yellowed newsprint (#E9E0CB), lead ink black (#241F1A), wood-type red (#A93226), faded gray (#6E675B) and screen gray (#B4AB97)',
      bannedWords: ['vibrant', 'photorealistic', 'glossy', 'gradient', 'clean'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E9E0CB',
        '--primary': '#241F1A',
        '--accent': '#A93226',
        '--gray': '#6E675B',
        '--screen-gray': '#B4AB97',
      },
      grainOverlayOpacity: 0.12,
      halftone: true,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '权威而喧腾，像 1900 年街角报童挥着的那张号外头版',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'dramatic extra-edition urgency, deeply impressed wood type authority, historical front-page presence',
    },
    temperature: {
      axis: 'warm',
      register: 'acid-newsprint-warm',
      kelvinHint: '',
      promptWords: 'yellowed acidified newsprint with lead-black ink and one faded wood-type red',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'fibrous soft newsprint',
      imperfection: 'letterpress deboss with ink squeeze, dry-roller mottling 15%, foxing spots, torn edges, chipped wood type',
      promptWords: 'uneven letterpress ink with deep type impression on aged newsprint',
    },
    referenceAnchors: [
      { term: 'letterpress wood type printing', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成英文头条大字与报头字样（本风格允许入画但需控制乱码）' },
      { term: '1900s extra edition front page', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能引入老广告栏与人像网点照，需按题材声明版面内容' },
    ],
    lightingScript: {
      keySource: 'none: flat press light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows; 1px bright edge around type simulating deboss',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'ink-on-newsprint high, mono plus red',
      promptLine: 'no realistic light, letterpress deboss suggested by a 1px bright edge and photos crushed to coarse halftone',
    },
    feelLexicon: [
      { feel: '号外嗓门', channel: 'composition', promptPhrase: 'giant wood type headline at ten-to-one scale over multi-column rules', avoidWords: ['uniform type sizes', 'modern single column'] },
      { feel: '铅字压痕', channel: 'surface', promptPhrase: 'type deeply impressed with ink squeeze and dry roller mottling', avoidWords: ['clean even ink'] },
      { feel: '网点照片', channel: 'surface', promptPhrase: 'coarse thirty-line halftone photograph in a boxed frame', avoidWords: ['full-color photography', 'sharp photo'] },
    ],
    negativeDiscipline: [
      { avoid: 'flat uniform type sizes', insteadSay: 'headline to body ratio of at least ten to one', severity: 'hard' },
      { avoid: 'clean even ink coverage', insteadSay: 'dry-roller mottling, ink squeeze and worn chipped type', severity: 'hard' },
      { avoid: 'bright saturated colors', insteadSay: 'near-monochrome ink black with one faded wood-type red', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：陈黄新闻纸底、木活字头条 ≥10:1、多栏花线版式、压痕+飞白+30lpi 网点照。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the letterpress texture, column layout and headline hierarchy unchanged, change only the news being announced。',
    design: `# 视觉规范：铅活字老报纸

## 一、元信息与定位

- 风格 id：pm-letterpress-news ｜ 家族：印刷媒介 ｜ 年代：19 世纪至 1900s ｜ 地域：欧美木活字与铅印报纸
- 一句话 DNA：用 1900 年的新闻嗓门播报科学发现。
- 定位叙事：这是一张号外报纸的头版。木活字大标题被重重压进发黄的新闻纸里，油墨不匀带飞白，版面分成多栏用花线隔开，照片被压成粗网点，还有一只指示手符号。它把科学发现变成历史现场。
- 适用：科学史大事件（相对论发表 / 登月 / 疫苗问世）、新闻素养、印刷与传播史。
- 不适用：需要鲜艳彩色与柔和渐变的现代题材。

## 二、参考源流

- 19 世纪木活字海报与铅印报纸（Hamilton 木活字工厂），号外头条版式。
- 溯源参考：woodtype.org。
- 合法锚点：「letterpress / wood type / halftone photo」工艺术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #E9E0CB | yellowed newsprint | 新闻纸陈黄 | 约 60% |
| 主墨 | #241F1A | lead ink black | 标题、正文 | 约 24% |
| 结构 | #6E675B | faded gray | 次要文字、分割 | 约 8% |
| 强调-红 | #A93226 | wood-type red | 木字红头条 | 合计 ≤8% |
| 网目灰 | #B4AB97 | screen gray | 照片网点中调 | 同上 |

- 近单色加一红，禁鲜艳高饱和。
- 头条与正文字号比 ≥10:1，层级夸张是身份证。

## 四、光线模型

- 模型：无写实光。
- 压凹：文字周围 1px 亮边模拟铅字压进纸面的 deboss。
- 照片：做高反差 30lpi 网点化。
- 调色名：newsprint monochrome plus red。

## 五、质感与瑕疵参数

- 主纹理：铅字压痕与油墨挤出，等级 2。
- 次纹理：干滚筒油墨飞白 15%、30lpi 报纸网点照片。
- 木活字：大字磨损缺角。
- 做旧：纸张酸化黄斑、撕边。
- 禁忌：干净均匀油墨会失去年代感。

## 六、形状与线条

- 形状：多栏竖排、花线 border 装饰框、指示手符号。
- 线条：栏线细、装饰花线繁。
- 字即图形：头条木活字占版面 1/3。
- 负空间：版面密排，靠栏线组织。

## 七、材质媒介宣称

- 媒介宣称：a 1900s letterpress newspaper front page, worn wood type headline deeply impressed into yellowed newsprint。
- 材质隐喻：照片＝粗网点灰调；强调＝木字红头条；数据＝表格竖排数字。
- 表面：哑光新闻纸。

## 八、构图版式

- 版式：报纸头版，双层标题加副题，多栏正文。
- 留白：靠栏线与字号层级组织，密而不乱。
- 视角：平面版式，无镜头视角。
- 背景：新闻纸底，禁写实场景。

## 九、字体图文

- 标题：思源宋体 Heavy（回退 Clarendon，木活字 slab 感）。
- 正文：思源宋体（回退 Noto Serif SC，报宋）。
- 图内文字：头条与栏目名可入画，是风格核心。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
vintage letterpress newspaper front page, bold wood type headline with worn chipped edges deeply impressed into yellowed newsprint, uneven black ink with dry roller mottling and ink squeeze, multi-column layout divided by thin ornamental rules, a coarse thirty-line halftone photograph, a pointing hand symbol, one faded wood-type red accent, acidified paper with foxing and torn edges, dramatic 1900s extra edition headline, no photorealism

负面（内联）：no photorealism, no 3D render, no clean even ink, no bright saturated colors, no modern single column, no smooth gradients, no glossy surface, no full-color photography, no crisp digital edges, no watermark

示例·远景：A full newspaper front page announcing a scientific discovery, giant wood type headline over multiple columns, 后接 styleSuffix
示例·中景：A boxed halftone portrait of a scientist with a caption and a pointing hand symbol, 后接 styleSuffix
示例·特写：Extreme close-up of a worn wood-type letter pressed deep into fibrous newsprint, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 power4.out 压印落定。
- 入场：弹性放大 ent-pop-scale（头条砰然放大）、逐词浮现 txt-word-by-word（打字机式）。
- 强调：底线描画 emp-underline-draw、脉冲缩放 emp-pulse。
- 退场：加速滑出 ext-slide-accel。
- 转场：硬切 trn-hard-cut、整体推移 trn-push（报纸换版）、遮罩擦除 trn-wipe-mask（油墨滚筒扫过）。
- 印刷人格：活字逐个错峰 80ms「压」上纸面，压痕与飞白保留。

## 复刻钥匙

1. 木活字头条与正文字号比 ≥10:1，大字磨损缺角压凹进纸——层级夸张是身份证。
2. 油墨必须不匀：飞白 15%+铅字压痕 deboss+挤墨边，干净均匀即数码假货。
3. 多栏花线版式+30lpi 网点照片+指示手符号，近单色只加一枚木字红。

## 十二、验收清单

1. 头条与正文字号比是否 ≥10:1。
2. 是否有铅字压痕 deboss 与油墨飞白双质感。
3. 版式是否多栏带栏线。
4. 照片是否网点化（30lpi 粗点）。
5. 纸张是否陈黄有酸化黄斑。
6. 是否近单色加一木字红。
7. 是否有指示手或花线装饰。
8. 头条是否木活字有磨损缺角。
9. 入场是否有活字逐个压上的节奏。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-xerox-zine',
    name: '复印 Zine 朋克拼贴',
    nameEn: 'Xerox Zine Collage',
    category: '印刷媒介',
    description: '撕开权威的「露出接缝」美学：复印机高反差碳粉、勒索信式逐字拼贴、撕纸毛边加胶带、荧光贴纸刺。最适合辟谣与媒介素养——别信光滑的东西。',
    suitableFor: '辟谣与批判性思维、媒介素养、亚文化科学史、DIY 科学、公民科学',
    palette: {
      bg: '#F2F0EA',
      primary: '#191919',
      secondary: '#FDE300',
      accent: ['#E03A2F', '#FF2E88'],
    },
    fonts: { display: '思源黑体 Heavy / Special Elite', body: '思源黑体 / Noto Sans SC' },
    mood: ['朋克', 'DIY', '高反差', '露接缝'],
    forbidden: [
      '光滑无缝的干净排版（接缝必须可见：撕边 / 胶带 / 错位）',
      '丰富灰阶（复印高反差压成 2-3 档近二值）',
      '统一字体的整齐标题（勒索信须字字异体）',
      '照片写实与柔和渐变',
      '对称居中的稳定构图',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '朋克的莽撞：power4.out 甩上几乎无缓冲，2 帧硬抖',
      entranceStyle: '弹性放大（ent-pop-scale，剪片「啪」贴上）与遮罩揭示（ent-mask-reveal，撕纸边扫开）',
      transitionStyle: '曝光闪切（trn-flash-cut，复印闪光白屏）与硬切（trn-hard-cut）',
      notes: '剪贴片段 2 帧 jitter 抖动常驻；cutout 嘴型硬切开合（Gilliam 式）；一切元素错位 3-8°',
    },
    mediumClaim: 'a punk xerox zine collage, high-contrast photocopied fragments with ransom-note lettering, torn edges and visible tape',
    texture: {
      heroTexture: 'high-contrast photocopy toner grain',
      secondary: ['toner roller streaks', 'torn paper edges and tape'],
      grainLevel: 3,
      grainPromptWord: 'gritty photocopy toner texture with streaks',
      edgeQuality: 'mix of scissor-cut hard edges and torn rough edges',
      agingLevel: 'second-generation copy blur',
    },
    lighting: {
      model: '无；高反差压平一切',
      shadow: '无（二值化）',
      gradeName: 'xerox high-contrast bitone',
    },
    eraArtifacts: ['复印滚筒竖痕', '二代复印模糊重影', '订书钉', '胶带反光'],
    promptKit: {
      styleSuffix:
        'punk xerox zine collage, high-contrast black and white photocopy with toner streaks and roller marks, ransom-note lettering cut from newspapers with every character a different font and size, torn paper edges and visible strips of tape, stapled halftone photo fragments tilted at odd angles, one fluorescent sticker accent, grayscale crushed to near two-tone, raw DIY protest energy, second-generation copy blur, no photorealism',
      negativePrompt:
        'no photorealism, no 3D render, no smooth gradients, no clean layout, no rich grayscale, no soft shadows, no glossy surface, no symmetrical composition, no uniform typography, no pastel colors, no watermark',
      paletteLine:
        'copy-paper white (#F2F0EA), toner black (#191919), clash red (#E03A2F), fluorescent yellow (#FDE300) and fluorescent pink (#FF2E88)',
      bannedWords: ['clean', 'photorealistic', 'gradient', 'pastel', 'smooth'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2F0EA',
        '--primary': '#191919',
        '--accent': '#E03A2F',
        '--fluor-yellow': '#FDE300',
        '--fluor-pink': '#FF2E88',
      },
      grainOverlayOpacity: 0.18,
      halftone: true,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '莽撞而清醒，像一本故意露出所有接缝的复印机朋克小刊',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'raw DIY protest energy, deliberately visible seams, gritty photocopied urgency',
    },
    temperature: {
      axis: 'neutral',
      register: 'toner-bitone-with-fluoro-sting',
      kelvinHint: '',
      promptWords: 'stark black toner on copy-paper white stabbed by fluorescent yellow and pink',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'cheap copy paper with tape strips',
      imperfection: 'toner roller streaks, second-generation copy blur, torn edges, staples, 3-8 degree tilts',
      promptWords: 'gritty photocopy toner grain with roller streaks and visible tape',
    },
    referenceAnchors: [
      { term: 'xerox punk zine collage', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成勒索信英文剪字与手写批注（本风格核心，可入画但需控制语义）' },
      { term: 'Dada photomontage', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能引入报纸碎片人像与政治讽刺母题，需按题材声明拼贴内容' },
    ],
    lightingScript: {
      keySource: 'none: copier flash crushes everything',
      direction: '',
      quality: 'hard',
      fillAndShadow: 'no shadows, grayscale crushed to 2-3 near-binary steps',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'maximum, near two-tone',
      promptLine: 'no lighting model, high-contrast photocopy crushing all grays to near two-tone with toner streaks',
    },
    feelLexicon: [
      { feel: '露出接缝', channel: 'composition', promptPhrase: 'torn edges, visible tape strips and staples holding tilted fragments', avoidWords: ['seamless clean layout'] },
      { feel: '勒索信排字', channel: 'composition', promptPhrase: 'ransom-note lettering with every character a different cut-out font', avoidWords: ['uniform typography'] },
      { feel: '荧光刺', channel: 'color', promptPhrase: 'one fluorescent sticker accent stabbing the black and white field', avoidWords: ['pastel', 'full-color page'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean seamless layout', insteadSay: 'visible tape, torn edges and fragments tilted 3-8 degrees', severity: 'hard' },
      { avoid: 'rich grayscale', insteadSay: 'photocopy contrast crushed to two or three tones', severity: 'hard' },
      { avoid: 'uniform headline typography', insteadSay: 'ransom-note letters each cut from a different source', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：复印纸白底、碳粉近二值、勒索信字字异体、撕边+胶带+订书钉接缝证据。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the xerox contrast, collage seams and fluorescent stings unchanged, change only the message being debunked。',
    design: `# 视觉规范：复印 Zine 朋克拼贴

## 一、元信息与定位

- 风格 id：pm-xerox-zine ｜ 家族：印刷媒介 / 复印文化 ｜ 年代：1970s 至今 ｜ 地域：朋克 fanzine / DIY 出版
- 一句话 DNA：撕开权威的「露出接缝」美学——别信光滑的东西。
- 定位叙事：这是一本用复印机印出来的朋克小刊。碳粉高反差把灰阶压成近二值，标题是从报纸上剪下来的勒索信式字母（每个字不同字体），照片被撕开用胶带贴上，页面歪斜、订着订书钉。它故意露出所有接缝，因为怀疑本身就是态度。
- 适用：辟谣与批判性思维、媒介素养、亚文化科学史、DIY 科学、公民科学。
- 不适用：需要精致权威感或柔和氛围的镜头。

## 二、参考源流

- Dada 照片蒙太奇→1970s 勒索信拼贴与复印机 fanzine 文化，剪贴动画同宗。
- 溯源参考：theconversation 关于朋克剪贴艺术的文章。
- 合法锚点：「xerox / photocopy / ransom note collage」工艺术语，不点名在世艺术家。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F2F0EA | copy-paper white | 复印纸白 | 约 55% |
| 主墨 | #191919 | toner black | 碳粉黑主体 | 约 30% |
| 结构-荧黄 | #FDE300 | fluorescent yellow | 荧光贴纸衬垫 | 约 6% |
| 强调-红 | #E03A2F | clash red | 冲突红刺 | 合计 ≤9% |
| 强调-荧粉 | #FF2E88 | fluorescent pink | 荧光高亮 | 同上 |

- 黑白为体、荧光为刺：主体近二值，荧光色只做少量强刺。
- 灰阶压缩到 2-3 档，禁丰富中间灰。

## 四、光线模型

- 模型：无光；复印高反差压平一切。
- 阴影：无（二值化）。
- 调色名：xerox high-contrast bitone。

## 五、质感与瑕疵参数

- 主纹理：复印机碳粉高反差颗粒，等级 3。
- 次纹理：复印滚筒竖痕、二代复印模糊重影。
- 边缘：剪刀直切硬边与手撕毛边混用。
- 接缝证据：胶带、订书钉、错位 3-8°。
- 做旧：二代复印的糊。

## 六、形状与线条

- 形状：剪贴碎片拼合，照片粗网点化。
- 线条：马克笔手写批注可乱入。
- 排字：勒索信式字字异体、大小不一。
- 负空间：故意不平衡，乱中有序。

## 七、材质媒介宣称

- 媒介宣称：a punk xerox zine collage, high-contrast photocopied fragments with ransom-note lettering, torn edges and visible tape。
- 材质隐喻：真相＝被撕开的照片；强调＝荧光贴纸；连接＝胶带与箭头手绘。
- 表面：哑光复印纸。

## 八、构图版式

- 版式：拼贴版面，元素倾斜堆叠。
- 留白：不追求，靠碎片密度制造张力。
- 视角：平面拼贴，无镜头。
- 背景：复印纸底加碳粉噪。

## 九、字体图文

- 标题：思源黑体 Heavy（回退 Special Elite，打字机感），可混报纸剪字。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：勒索信标题与手写批注是风格核心，可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
punk xerox zine collage, high-contrast black and white photocopy with toner streaks and roller marks, ransom-note lettering cut from newspapers with every character a different font and size, torn paper edges and visible strips of tape, stapled halftone photo fragments tilted at odd angles, one fluorescent sticker accent, grayscale crushed to near two-tone, raw DIY protest energy, second-generation copy blur, no photorealism

负面（内联）：no photorealism, no 3D render, no smooth gradients, no clean layout, no rich grayscale, no soft shadows, no glossy surface, no symmetrical composition, no uniform typography, no pastel colors, no watermark

示例·远景：A chaotic zine spread debunking a myth, torn photo fragments and ransom-note headline taped across the page, 后接 styleSuffix
示例·中景：A high-contrast photocopied portrait with a fluorescent sticker and handwritten marker note, 后接 styleSuffix
示例·特写：Extreme close-up of ransom-note letters with toner streaks and a strip of tape, 后接 styleSuffix

## 十一、动效人格

- 能量：高。签名缓动 power4.out 甩上无缓冲。
- 入场：弹性放大 ent-pop-scale（剪片「啪」贴上）、遮罩揭示 ent-mask-reveal（撕纸边扫开）。
- 强调：冲击抖动 emp-shake、关键词强调 txt-keyword-pop。
- 退场：加速滑出 ext-slide-accel。
- 转场：曝光闪切 trn-flash-cut（复印闪光白屏）、硬切 trn-hard-cut。
- 朋克人格：剪贴片段 2 帧 jitter 抖动常驻，cutout 嘴型硬切开合（Gilliam 式）。

## 复刻钥匙

1. 接缝必须可见：撕纸毛边+胶带+订书钉+元素错位 3-8°——光滑无缝即背叛。
2. 复印高反差把灰阶压成 2-3 档近二值，滚筒竖痕与二代复印糊是碳粉证据。
3. 勒索信标题字字异体大小不一，黑白为体荧光贴纸为刺。

## 十二、验收清单

1. 接缝是否可见（撕边 / 胶带 / 错位）。
2. 灰阶是否压缩到近二值。
3. 标题是否勒索信式字字异体。
4. 是否有复印滚筒竖痕或重影。
5. 荧光色是否只做少量强刺。
6. 构图是否刻意不对称歪斜。
7. 照片是否粗网点化。
8. 是否有订书钉/胶带的实物感。
9. 动效是否有 2 帧 jitter 抖动。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-antique-map',
    name: '古地图',
    nameEn: 'Antique Cartography',
    category: '印刷媒介',
    description: '「此处有龙」——把未知画成怪兽的诚实与浪漫：铜版雕刻波线满铺海面、涡卷图框 cartouche、罗盘玫瑰、手工上色出界、羊皮纸烤焦边。讲探索史自带寻宝感。',
    suitableFor: '地理大发现、洋流与季风、物种迁徙路线、流行病传播路径、贸易与文明',
    palette: {
      bg: '#EAD9B0',
      primary: '#4F3E2A',
      secondary: '#5D7F6D',
      accent: ['#B4552F', '#C09A4D'],
    },
    fonts: { display: '思源宋体 / Cormorant', body: '思源宋体 / Noto Serif SC' },
    mood: ['寻宝', '浪漫', '博物', '手工上色'],
    forbidden: [
      '空白无纹的海面（海面必须满铺平行雕刻波线）',
      '缺少涡卷图框 cartouche 或罗盘玫瑰',
      '精确不出界的上色（手工上色须涂出界 1mm）',
      '照片写实与现代矢量图标',
      '高饱和鲜艳色（手工淡彩低饱和）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '古卷的从容：power2.out 缓入，sine.inOut 漂移巡图',
      entranceStyle: '描边生长（ent-draw-on，航线虚线生长）与遮罩揭示（ent-mask-reveal，卷轴展开）',
      transitionStyle: '整体推移（trn-push，卷轴展开）与缩放穿越（trn-zoom-through，放大镜漂移入细部）',
      notes: '航线虚线生长；罗盘缓旋；海怪尾巴 2 帧循环；镜头如手持放大镜漂移（cam-pan + cho-parallax-layers）',
    },
    mediumClaim: 'a seventeenth-century copperplate nautical map, hand-tinted washes on parchment with sea monsters and a compass rose',
    texture: {
      heroTexture: 'copperplate engraving with parallel wave hatching',
      secondary: ['hand-tint bleeding past lines', 'parchment stains and wormholes'],
      grainLevel: 2,
      grainPromptWord: 'aged parchment texture with stains',
      edgeQuality: 'fine engraved lines with hand-colored overspill',
      agingLevel: 'aged, burned edges',
    },
    lighting: {
      model: '无；山脉用毛毛虫式侧影画法自带立体',
      shadow: '无写实投影',
      gradeName: 'hand-tinted antique atlas',
    },
    eraArtifacts: ['羊皮纸斑渍与虫洞', '边缘烤焦 vignette', '套色手工出界 1mm'],
    promptKit: {
      styleSuffix:
        'seventeenth-century antique nautical map, copperplate engraving with dense parallel wave hatching across the sea, hand-tinted low-saturation washes bleeding one millimeter past the engraved lines, an ornate scrollwork cartouche and a thirty-two point compass rose, sea monsters and sailing ships, rhumb lines radiating across the chart, aged parchment with stains wormholes and burned edges, Mercator atlas romance, no photorealism',
      negativePrompt:
        'no photorealism, no 3D render, no modern vector icons, no bright saturated colors, no clean white background, no smooth gradients, no glossy surface, no satellite imagery, no crisp digital edges, no watermark',
      paletteLine:
        'parchment (#EAD9B0), copperplate brown (#4F3E2A), route red (#B4552F), verdigris sea (#5D7F6D) and gold leaf (#C09A4D)',
      bannedWords: ['vibrant', 'photorealistic', 'vector', 'glossy', 'saturated'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EAD9B0',
        '--primary': '#4F3E2A',
        '--accent': '#B4552F',
        '--sea': '#5D7F6D',
        '--gold': '#C09A4D',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.35,
    },
    firstImpression: {
      oneLiner: '浪漫而博物，像一张边缘烤焦、海里游着怪兽的十七世纪寻宝航海图',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'Mercator atlas romance, treasure-hunt curiosity, ornate engraved density',
    },
    temperature: {
      axis: 'warm',
      register: 'parchment-sepia-warm',
      kelvinHint: '',
      promptWords: 'warm aged parchment with copperplate brown lines and verdigris sea washes',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'stained parchment',
      imperfection: 'hand-tint bleeding 1mm past lines, stains, wormholes, burned edge vignette',
      promptWords: 'aged parchment with stains, wormholes and hand-colored overspill',
    },
    referenceAnchors: [
      { term: 'copperplate engraved nautical chart', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成拉丁地名弯排与图例框（可入画但需控制乱码），海域自动铺波线' },
      { term: 'Mercator-Ortelius atlas tradition', type: 'deceasedArtist', strength: 'secondary', legality: 'safe', contentLeak: '会强化世界地图轮廓与海怪帆船母题，非地理题材需声明制图对象' },
    ],
    lightingScript: {
      keySource: 'none: engraved hatching carries form',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, mountains drawn as caterpillar-style side profiles',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'brown-ink-on-parchment, gentle',
      promptLine: 'no realistic light, terrain volume from caterpillar hillside profiles and engraved hatching only',
    },
    feelLexicon: [
      { feel: '波线海面', channel: 'surface', promptPhrase: 'dense parallel wave hatching filling every ocean area', avoidWords: ['empty blank sea'] },
      { feel: '寻宝装置', channel: 'composition', promptPhrase: 'ornate scrollwork cartouche with a thirty-two point compass rose and rhumb lines', avoidWords: ['modern vector icons'] },
      { feel: '手工上色', channel: 'color', promptPhrase: 'low-saturation washes bleeding one millimeter past the engraved lines', avoidWords: ['saturated colors', 'precise fills'] },
    ],
    negativeDiscipline: [
      { avoid: 'empty untextured sea', insteadSay: 'oceans fully covered in parallel engraved wave hatching', severity: 'hard' },
      { avoid: 'missing cartouche and compass rose', insteadSay: 'one scrollwork cartouche plus one compass rose always present', severity: 'hard' },
      { avoid: 'clean precise coloring', insteadSay: 'hand-tinted washes spilling 1mm past the lines', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：羊皮纸底+烤焦边、铜版褐线+波线满铺海面、cartouche+罗盘玫瑰、上色出界 1mm。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the parchment aging, wave hatching and cartographic devices unchanged, change only the mapped territory or route。',
    design: `# 视觉规范：古地图 Antique Cartography

## 一、元信息与定位

- 风格 id：pm-antique-map ｜ 家族：印刷媒介 / 铜版地图 ｜ 年代：16-17 世纪 ｜ 地域：欧洲地图集传统
- 一句话 DNA：把未知画成怪兽的诚实与浪漫。
- 定位叙事：这是一张 17 世纪的铜版航海图。海面满铺平行雕刻波线，陆地用毛毛虫式侧影画山，边角有涡卷装饰的 cartouche 和罗盘玫瑰，海里游着海怪和帆船。手工上色淡淡地涂出了线外，羊皮纸有斑渍虫洞、边缘被烤焦。它讲的是探索时代的寻宝浪漫。
- 适用：地理大发现、洋流与季风、物种迁徙、流行病传播路径、贸易与文明。
- 不适用：需要精确现代数据或卫星影像的镜头。

## 二、参考源流

- 16-17 世纪 Mercator/Ortelius 地图集传统（海怪、罗盘玫瑰、涡卷图框）。
- 溯源参考：David Rumsey 地图收藏。
- 合法锚点：已故者 Mercator 与「copperplate engraving / cartouche / compass rose」工艺术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #EAD9B0 | parchment | 羊皮纸底 | 约 58% |
| 主墨 | #4F3E2A | copperplate brown | 铜版褐墨线 | 约 22% |
| 结构-海 | #5D7F6D | verdigris sea | 铜绿海域淡彩 | 约 10% |
| 强调-红 | #B4552F | route red | 航线、地名重点 | 合计 ≤10% |
| 强调-金 | #C09A4D | gold leaf | 图框金饰 | 同上 |

- 手工上色低饱和淡彩，禁高饱和鲜艳。
- 上色须涂出界 1mm（手工证据）。

## 四、光线模型

- 模型：无写实光。
- 立体：山脉用毛毛虫式侧影画法自带体积。
- 阴影：无。
- 调色名：hand-tinted antique atlas。

## 五、质感与瑕疵参数

- 主纹理：铜版雕刻平行波线满铺海面（0.2mm 级），等级 2。
- 次纹理：手工上色出界、羊皮纸斑渍虫洞。
- 边缘：烤焦色 vignette 收边。
- 装饰：cartouche 涡卷 + 32 方位罗盘玫瑰是标配。
- 做旧：羊皮纸老化明显。

## 六、形状与线条

- 形状：涡卷图框、罗盘玫瑰、海怪与帆船点缀、经纬网格。
- 线条：铜版雕刻细线，海面满铺波线。
- 地名：沿河流山脉弯曲排布。
- 负空间：海域用波线填满，陆地留铜版线。

## 七、材质媒介宣称

- 媒介宣称：a seventeenth-century copperplate nautical map, hand-tinted washes on parchment with sea monsters and a compass rose。
- 材质隐喻：海洋＝满铺波线；未知＝海怪；路线＝红色虚线；权威＝金饰 cartouche。
- 表面：哑光羊皮纸。

## 八、构图版式

- 版式：地图集页面，四角装饰，一个 cartouche 加一个罗盘玫瑰。
- 留白：海面波线占大片，非纯空白。
- 视角：正俯视地图，无透视。
- 背景：羊皮纸底加雕刻波线。

## 九、字体图文

- 标题：思源宋体（回退 Cormorant，铜版斜体感）。
- 正文：思源宋体（回退 Noto Serif SC）。
- 图内文字：地名沿地形弯排、图例框可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
seventeenth-century antique nautical map, copperplate engraving with dense parallel wave hatching across the sea, hand-tinted low-saturation washes bleeding one millimeter past the engraved lines, an ornate scrollwork cartouche and a thirty-two point compass rose, sea monsters and sailing ships, rhumb lines radiating across the chart, aged parchment with stains wormholes and burned edges, Mercator atlas romance, no photorealism

负面（内联）：no photorealism, no 3D render, no modern vector icons, no bright saturated colors, no clean white background, no smooth gradients, no glossy surface, no satellite imagery, no crisp digital edges, no watermark

示例·远景：A full antique world chart with a sea monster, compass rose and ornate cartouche, oceans filled with wave hatching, 后接 styleSuffix
示例·中景：A coastline section with rhumb lines, tiny sailing ships and a red trade route, 后接 styleSuffix
示例·特写：Extreme close-up of a compass rose with hand-tinted overspill and parchment stains, 后接 styleSuffix

## 十一、动效人格

- 能量：沉静。签名缓动 power2.out 缓入。
- 入场：描边生长 ent-draw-on（航线虚线生长）、遮罩揭示 ent-mask-reveal（卷轴展开）。
- 强调：脉冲缩放 emp-pulse、光晕呼吸 amb-glow-pulse（罗盘微亮）。
- 退场：收缩消失 ext-shrink-fade。
- 转场：整体推移 trn-push（卷轴展开）、缩放穿越 trn-zoom-through（放大镜漂入细部）。
- 巡图人格：镜头如手持放大镜漂移（cam-pan + cho-parallax-layers），海怪尾巴 2 帧循环。

## 复刻钥匙

1. 海面必须满铺平行雕刻波线——空白海域即穿帮，山用毛毛虫式侧影。
2. cartouche 涡卷图框+32 方位罗盘玫瑰标配，海怪帆船做「未知」的注脚。
3. 手工淡彩涂出界 1mm+羊皮纸斑渍虫洞+烤焦边 vignette，低饱和是纪律。

## 十二、验收清单

1. 海面是否满铺平行雕刻波线。
2. 是否有一个 cartouche 加一个罗盘玫瑰。
3. 手工上色是否涂出界 1mm。
4. 羊皮纸是否有斑渍虫洞与烤焦边。
5. 色彩是否低饱和淡彩。
6. 山脉是否用侧影画法。
7. 地名是否沿地形弯曲排布。
8. 是否有海怪或帆船点缀。
9. 镜头巡图是否有放大镜漂移感。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-papercut',
    name: '分层剪纸',
    nameEn: 'Layered Papercut',
    category: '材质工艺',
    description: '一把剪刀的镂空宇宙加层层纸板的舞台纵深：连刀镂空、每层单色、层间柔影随深度加深、灯箱背光让最深层发光。传统民艺与现代光影装置的合体。',
    suitableFor: '节气与民俗中的科学、生肖生物学、光影原理、传统工艺化学',
    palette: {
      bg: '#F7F0E0',
      primary: '#D0342C',
      secondary: '#1F3A4D',
      accent: ['#D9A441', '#C9BFAD'],
    },
    fonts: { display: '思源黑体 Bold / 方正剪纸体', body: '思源黑体 / Noto Sans SC' },
    mood: ['非遗', '镂空', '层叠纵深', '民艺'],
    forbidden: [
      '断开不连的镂空（剪纸必须连刀成一体）',
      '无层间投影的纯平贴片（层必须有深度证据）',
      '单层内多色（每层限单色）',
      '发光霓虹效果（除灯箱背光外）',
      '照片写实混贴与精确矢量尖角',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '纸片的物理：power3.out 落位带一次轻回弹，power2.inOut 翻折',
      entranceStyle: '遮罩揭示（ent-mask-reveal，层层揭开）与自下升起（ent-rise，纸片落台）',
      transitionStyle: '缩放穿越（trn-zoom-through，层层揭开进入下一景）与整体推移（trn-push）',
      notes: '分层视差平移前层快后层慢（cho-parallax-layers）；关节处硬转轴 pivot 旋转（皮影式）；镂空处光斑游走',
    },
    mediumClaim: 'a layered Chinese papercut shadow box, multiple cut-paper layers with soft drop shadows between depths, backlit',
    texture: {
      heroTexture: 'continuous cut-paper edges with white cut marks',
      secondary: ['inter-layer soft shadows', 'paper fiber'],
      grainLevel: 1,
      grainPromptWord: 'subtle paper fiber texture',
      edgeQuality: 'clean die-cut with 0.5px white cut line',
      agingLevel: 'new',
    },
    lighting: {
      model: '层间光——顶层最亮，每深一层降 8% 明度；可加灯箱式背光让最深层发光',
      shadow: '每层向下 4-8px 柔影，模糊 6px',
      gradeName: 'backlit shadow box',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'layered Chinese jianzhi papercut art, several stacked paper layers with soft drop shadows between each depth, intricate continuous cutout patterns with sawtooth and crescent motifs that stay physically connected, vermilion red and cream paper with gold and deep teal layers, backlit shadow-box depth, folk symmetry and circular medallion composition, visible paper thickness and fiber, handcraft precision, matte paper surface, no photorealism',
      negativePrompt:
        'no photorealism, no glow, no neon, no flat shadowless shapes, no disconnected floating cutouts, no gradients, no glossy surface, no multiple colors per layer, no realistic photo collage, no watermark',
      paletteLine:
        'cream paper (#F7F0E0), vermilion red (#D0342C), deep teal (#1F3A4D), gold (#D9A441) and shadow gray (#C9BFAD)',
      bannedWords: ['glow', 'neon', 'photorealistic', 'glossy', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F0E0',
        '--primary': '#D0342C',
        '--accent': '#D9A441',
        '--deep': '#1F3A4D',
        '--shadow-gray': '#C9BFAD',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '喜庆而立体，像一座点了灯的多层剪纸灯箱在纸上搭出舞台',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'handcraft shadow-box depth, festive folk symmetry, intricate connected cutouts',
    },
    temperature: {
      axis: 'warm',
      register: 'vermilion-festive-warm',
      kelvinHint: '',
      promptWords: 'warm vermilion and gold paper layers over cream, deep teal at the darkest depth',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'stacked cut paper with visible thickness',
      imperfection: '0.5px white cut marks, paper fiber 5%, no aging (fresh craft paper)',
      promptWords: 'clean die-cut paper edges with visible thickness and fiber',
    },
    referenceAnchors: [
      { term: 'Chinese jianzhi papercut', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成团花对称与生肖窗花母题，需按题材声明镂空内容' },
      { term: 'layered paper shadow box', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '可能引入灯箱边框与手工艺台面，需声明纯画面构图' },
    ],
    lightingScript: {
      keySource: 'inter-layer light plus optional backlit lightbox',
      direction: 'top layer brightest, each depth minus 8 percent',
      quality: 'soft',
      fillAndShadow: 'each layer casts a 4-8px downward soft shadow blurred 6px, deeper means darker',
      rim: 'glow only from the backlit deepest layer',
      atmosphere: 'clean',
      contrastRatio: 'layered value steps, cozy',
      promptLine: 'stacked layers each 8 percent darker with soft downward drop shadows, deepest layer optionally glowing from a backlight',
    },
    feelLexicon: [
      { feel: '连刀镂空', channel: 'composition', promptPhrase: 'continuous cutout patterns with sawtooth and crescent motifs physically connected', avoidWords: ['disconnected floating pieces'] },
      { feel: '舞台纵深', channel: 'light', promptPhrase: 'three to six stacked depths with soft shadows growing deeper', avoidWords: ['flat shadowless collage'] },
      { feel: '每层一色', channel: 'color', promptPhrase: 'each paper layer in one single color, depth doing the shading', avoidWords: ['gradient within a layer', 'multicolor layer'] },
    ],
    negativeDiscipline: [
      { avoid: 'disconnected cutout islands', insteadSay: 'continuous-cut patterns staying physically connected like real papercut', severity: 'hard' },
      { avoid: 'flat layers without shadows', insteadSay: 'soft downward inter-layer shadows deepening with each level', severity: 'hard' },
      { avoid: 'neon glow effects', insteadSay: 'light only as lightbox backlight from the deepest layer', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米白底+朱红主层+墨青深层、连刀镂空、每层单色、层影向下 4-8px。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the layered papercut construction, single-color layers and shadow depths unchanged, change only the cutout scene。',
    design: `# 视觉规范：分层剪纸 Layered Papercut

## 一、元信息与定位

- 风格 id：pm-papercut ｜ 家族：材质工艺 / 中国民艺 ｜ 年代：传统至当代纸雕灯箱 ｜ 地域：中国剪纸（UNESCO 非遗）
- 一句话 DNA：一把剪刀的镂空宇宙加层层纸板的舞台纵深。
- 定位叙事：这是一个多层剪纸灯箱。每一层都是一张单色的纸，用连刀技法镂空出连成一体的图案，层与层之间有柔和的落影，越深的层越暗。最深处可以点亮灯箱让它发光。传统民艺在这里遇见现代光影装置。
- 适用：节气与民俗中的科学、生肖生物学、光影原理、传统工艺化学（造纸/染色）。
- 不适用：需要写实照片或精密数据图的镜头。

## 二、参考源流

- 中国剪纸阴刻阳刻技法；当代分层纸雕灯箱。
- 溯源参考：UNESCO 人类非遗中国剪纸条目。
- 合法锚点：「jianzhi papercut / shadow box」工艺术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F7F0E0 | cream paper | 米白底层 | 约 45% |
| 主纸 | #D0342C | vermilion red | 朱红主层 | 约 28% |
| 深层 | #1F3A4D | deep teal | 墨青最深层 | 约 14% |
| 强调-金 | #D9A441 | gold | 点睛金层 | 合计 ≤13% |
| 层影 | #C9BFAD | shadow gray | 层间投影 | 同上 |

- 每层限单色：同色纸片深浅差用层间光照，不用渐变。
- 3-6 层递进，越深越暗（每层降 8% 明度）。

## 四、光线模型

- 模型：层间光——顶层受光最亮，每深一层降 8% 明度。
- 背光：可加灯箱式背光让最深层发光（唯一合法发光）。
- 阴影：每层向下 4-8px 柔影，模糊 6px，一致向下且随深度加深。
- 调色名：backlit shadow box。

## 五、质感与瑕疵参数

- 主纹理：纸张切割白痕 0.5px、连续镂空图案，等级 1。
- 次纹理：层间柔影、纸纤维 5%。
- 边缘：干净剪切，锯齿纹/月牙纹装饰孔。
- 镂空规则：必须连刀（图案物理上连成一体）。
- 做旧：无（民艺新纸）。

## 六、形状与线条

- 形状：连续镂空、对称折剪、圆形团花构图。
- 线条：无描边线；形由镂空与层叠界定。
- 装饰孔：锯齿纹、月牙纹。
- 负空间：镂空处透下层色，构成纵深。

## 七、材质媒介宣称

- 媒介宣称：a layered Chinese papercut shadow box, multiple cut-paper layers with soft drop shadows between depths, backlit。
- 材质隐喻：深度＝层叠柔影；光＝灯箱背光透出；细节＝锯齿月牙镂空。
- 表面：哑光纸，禁光泽。

## 八、构图版式

- 版式：舞台纵深，3-6 层前后叠放。
- 留白：镂空处透光即呼吸。
- 视角：正视舞台或轻俯视。
- 背景：最深层纸色或灯箱光。

## 九、字体图文

- 标题：思源黑体 Bold（回退方正剪纸体），可镂空化处理。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：红纸白字或白纸红字，标题可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
layered Chinese jianzhi papercut art, several stacked paper layers with soft drop shadows between each depth, intricate continuous cutout patterns with sawtooth and crescent motifs that stay physically connected, vermilion red and cream paper with gold and deep teal layers, backlit shadow-box depth, folk symmetry and circular medallion composition, visible paper thickness and fiber, handcraft precision, matte paper surface, no photorealism

负面（内联）：no photorealism, no glow, no neon, no flat shadowless shapes, no disconnected floating cutouts, no gradients, no glossy surface, no multiple colors per layer, no realistic photo collage, no watermark

示例·远景：A circular papercut medallion of a seasonal scene in several depths, backlit shadow box, 后接 styleSuffix
示例·中景：A vermilion papercut of a zodiac animal with sawtooth fur patterns over a teal layer, 后接 styleSuffix
示例·特写：Extreme close-up of continuous cutout patterns showing paper thickness and soft inter-layer shadows, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 power3.out 落位带一次轻回弹。
- 入场：遮罩揭示 ent-mask-reveal（层层揭开）、自下升起 ent-rise（纸片落台）。
- 强调：脉冲缩放 emp-pulse、光晕呼吸 amb-glow-pulse（灯箱背光呼吸）。
- 退场：收缩消失 ext-shrink-fade。
- 转场：缩放穿越 trn-zoom-through（层层揭开进入下一景）、整体推移 trn-push。
- 纵深人格：分层视差平移前层快后层慢（cho-parallax-layers），关节硬转轴 pivot（皮影式）。

## 复刻钥匙

1. 镂空必须连刀成一体（锯齿纹/月牙纹装饰孔），断开漂浮的碎片即穿帮。
2. 3-6 层舞台纵深：每层限单色、每深一层暗 8%、层影一致向下 4-8px。
3. 唯一合法发光是灯箱背光透最深层，纸厚与纤维可见证明是真纸。

## 十二、验收清单

1. 镂空是否连刀（图案物理连成一体）。
2. 层间投影是否一致向下且随深度加深。
3. 每层是否限单色。
4. 是否有 3-6 层递进纵深。
5. 是否有锯齿/月牙装饰孔。
6. 发光是否仅限灯箱背光。
7. 纸张是否有切割白痕与纤维感。
8. 边缘是否圆润无精确矢量尖角。
9. 视差平移是否前快后慢。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-felt-stopmotion',
    name: '毛毡定格',
    nameEn: 'Felt Stop-motion',
    category: '材质工艺',
    description: '绒毛边缘会「呼吸」的温软世界：起毛的羊毛纤维轮廓、针毡凹凸表面、缝线纽扣、麻布背景、12fps 定格抖动。把细胞器官做成毛绒玩具，治愈系科普之王。',
    suitableFor: '细胞与免疫、动物行为、儿童健康、睡眠科学、情绪心理',
    palette: {
      bg: '#F3EAD8',
      primary: '#C4593B',
      secondary: '#7D8F5A',
      accent: ['#E0A63C', '#4C6A92'],
    },
    fonts: { display: '思源圆体 Bold / Baloo 2', body: '思源黑体 / Noto Sans SC' },
    mood: ['温软', '治愈', '毛绒', '手工'],
    forbidden: [
      '干净锐利的轮廓边缘（毛毡轮廓必须起毛杂散，干净边缘立刻穿帮）',
      '高帧率丝滑运动（须 12fps 定格加边缘 boil）',
      '纯净高饱和色（须染色羊毛的粉灰调，加 5% 灰）',
      '光滑塑料或 CG 质感',
      '尖角与硬边几何',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '毛绒的柔软：back.out(1.4) 软弹入场，squash 果冻形变，12fps 抖动',
      entranceStyle: '弹性放大（ent-pop-scale，柔软挤压回弹）与自下升起（ent-rise）',
      transitionStyle: '遮罩擦除（trn-wipe-mask，针脚缝合式扫过）与元素继承（trn-match-carry）',
      notes: '12fps 定格加轮廓 boil（毛边每帧微变）；柔软挤压回弹；针脚缝合式生长线条；移动时整体果冻形变',
    },
    mediumClaim: 'needle-felted wool stop-motion, fuzzy fiber edges with stray hairs, soft plush characters, 12fps',
    texture: {
      heroTexture: 'needle-felted wool fiber surface',
      secondary: ['stray fuzzy edge hairs 2-3px', 'hand-stitched details', 'burlap backdrop'],
      grainLevel: 2,
      grainPromptWord: 'soft felted wool fiber texture',
      edgeQuality: 'fuzzy stray-hair edges, never clean',
      agingLevel: 'new handmade',
    },
    lighting: {
      model: '柔光箱漫射光；毛绒次表面透光，边缘微透亮',
      shadow: '柔软偏暖投影',
      gradeName: 'soft diffused studio',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'needle-felted wool stop-motion style, soft plush rounded characters with visible fuzzy fiber edges and stray wool hairs, needle-poked bumpy felt surface, hand-stitched seams and little bead eyes, burlap fabric backdrop, warm diffused softbox lighting with gentle subsurface glow at the edges, muted dusty dyed-wool colors, twelve frames per second handmade jitter, cozy tactile stop-motion charm, no clean edges, no photorealism',
      negativePrompt:
        'no clean sharp edges, no smooth plastic surface, no CG render, no photorealism, no high frame rate smoothness, no pure saturated colors, no hard geometric corners, no glossy highlights, no vector shapes, no watermark',
      paletteLine:
        'wool white (#F3EAD8), brick red (#C4593B), moss green (#7D8F5A), mustard (#E0A63C) and denim blue (#4C6A92)',
      bannedWords: ['sharp', 'plastic', 'photorealistic', 'glossy', 'vector'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F3EAD8',
        '--primary': '#C4593B',
        '--accent': '#E0A63C',
        '--moss': '#7D8F5A',
        '--denim': '#4C6A92',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.12,
    },
    firstImpression: {
      oneLiner: '温软而治愈，像一群戳出来的羊毛团在麻布舞台上抖着 12 帧呼吸',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'cozy tactile stop-motion charm, breathing fuzzy edges, huggable handmade softness',
    },
    temperature: {
      axis: 'warm',
      register: 'dyed-wool-dusty-warm',
      kelvinHint: '3500K softbox hint',
      promptWords: 'warm diffused light over muted dusty dyed-wool colors',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'needle-poked bumpy felt',
      imperfection: 'stray wool hairs 2-3px beyond every contour, visible stitches, burlap weave 10%',
      promptWords: 'soft felted wool fiber with stray fuzzy edge hairs and hand-stitched seams',
    },
    referenceAnchors: [
      { term: 'needle-felted wool stop-motion', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成毛绒偶+微缩布景构图与纽扣珠眼，需按题材声明角色' },
      { term: 'handmade craft miniature diorama', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能引入缝纫工具与手工桌面元素，需声明舞台内容' },
    ],
    lightingScript: {
      keySource: 'softbox diffuse studio light',
      direction: 'one gentle direction from upper front',
      quality: 'soft',
      fillAndShadow: 'soft warm-tinted shadows, generous fill',
      rim: 'gentle subsurface glow through fiber edges',
      atmosphere: 'clean',
      contrastRatio: 'low, cuddly high-key',
      promptLine: 'warm diffused softbox light with subsurface glow through fuzzy wool edges and soft warm shadows',
    },
    feelLexicon: [
      { feel: '起毛呼吸', channel: 'surface', promptPhrase: 'fuzzy fiber contours with stray wool hairs catching the light', avoidWords: ['clean sharp edges', 'vector outline'] },
      { feel: '手工缝补', channel: 'surface', promptPhrase: 'hand-stitched seams, bead eyes and needle-poked bumps', avoidWords: ['smooth plastic surface'] },
      { feel: '圆胖治愈', channel: 'composition', promptPhrase: 'plump rounded characters with stubby limbs on a burlap stage', avoidWords: ['hard geometric corners', 'realistic anatomy'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean sharp contours', insteadSay: 'edges always fuzzy with 2-3px stray wool hairs', severity: 'hard' },
      { avoid: 'smooth plastic or CG look', insteadSay: 'needle-felted bumpy wool with visible fiber', severity: 'hard' },
      { avoid: 'pure saturated colors', insteadSay: 'muted dusty dyed-wool tones with 5 percent gray', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：羊毛白/麻布底、粉灰调染色羊毛五色、起毛轮廓+缝线珠眼、柔光箱光。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the felted wool material, fuzzy edges and softbox lighting unchanged, change only the plush characters and props。',
    design: `# 视觉规范：毛毡定格 Felt Stop-motion

## 一、元信息与定位

- 风格 id：pm-felt-stopmotion ｜ 家族：材质工艺 / 定格动画 ｜ 年代：当代 ｜ 地域：针毡偶动画
- 一句话 DNA：绒毛边缘会呼吸的温软世界。
- 定位叙事：这是一部羊毛针毡做的定格动画。每个角色都是戳出来的毛绒团，轮廓起毛、有杂散的绒毛丝，表面有针毡的凹凸，缝着线、钉着纽扣珠眼，背景是麻布。它以 12fps 抖动着，边缘每帧都在微微变化。把细胞、器官、微生物做成毛绒玩具，是治愈系科普之王。
- 适用：细胞与免疫（毛毡白细胞）、动物行为、儿童健康、睡眠科学、情绪心理。
- 不适用：需要精密硬边或写实质感的镜头。

## 二、参考源流

- 羊毛针毡偶动画传统；近年针毡定格短片令毛毡质感全球爆红。
- 溯源参考：维基毛毡定格动画相关条目。
- 合法锚点：「needle-felted wool stop-motion」工艺术语，不点名在世创作者。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F3EAD8 | wool white | 羊毛本白/麻布 | 约 50% |
| 主色 | #C4593B | brick red | 主角砖红 | 约 20% |
| 结构 | #7D8F5A | moss green | 苔绿次级 | 约 14% |
| 强调-黄 | #E0A63C | mustard | 芥末黄点缀 | 合计 ≤16% |
| 强调-蓝 | #4C6A92 | denim blue | 牛仔蓝点缀 | 同上 |

- 颜色是染色羊毛的粉灰调（加 5% 灰），禁纯净高饱和。
- 同色深浅靠羊毛染色差，不靠渐变。

## 四、光线模型

- 模型：柔光箱漫射光，单一柔和方向。
- 次表面：毛绒边缘微透亮（subsurface glow）。
- 阴影：柔软偏暖。
- 调色名：soft diffused studio。

## 五、质感与瑕疵参数

- 主纹理：针毡羊毛纤维表面，等级 2。
- 次纹理：轮廓外 2-3px 绒毛杂散、缝线纽扣、麻布 10%。
- 边缘：必须起毛，干净边缘立刻穿帮。
- 帧率：12fps 定格加轮廓 boil。
- 做旧：无（手工新作）。

## 六、形状与线条

- 形状：一切圆胖化，粗短四肢，无锐角。
- 线条：针脚缝线代替描边。
- 眼睛：黑豆珠。
- 负空间：麻布背景留呼吸。

## 七、材质媒介宣称

- 媒介宣称：needle-felted wool stop-motion, fuzzy fiber edges with stray hairs, soft plush characters, 12fps。
- 材质隐喻：柔软器官＝毛绒团；连接＝缝线；细节＝纽扣与针脚。
- 表面：哑光羊毛，禁塑料光泽。

## 八、构图版式

- 版式：微缩舞台，角色居中平视。
- 留白：麻布背景大片留白。
- 视角：平视儿童高度。
- 背景：麻布纹理，禁写实场景。

## 九、字体图文

- 标题：思源圆体 Bold（回退 Baloo 2，圆头），可做布贴绣片。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：虚线缝纫描边标题可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
needle-felted wool stop-motion style, soft plush rounded characters with visible fuzzy fiber edges and stray wool hairs, needle-poked bumpy felt surface, hand-stitched seams and little bead eyes, burlap fabric backdrop, warm diffused softbox lighting with gentle subsurface glow at the edges, muted dusty dyed-wool colors, twelve frames per second handmade jitter, cozy tactile stop-motion charm, no clean edges, no photorealism

负面（内联）：no clean sharp edges, no smooth plastic surface, no CG render, no photorealism, no high frame rate smoothness, no pure saturated colors, no hard geometric corners, no glossy highlights, no vector shapes, no watermark

示例·远景：A felt diorama of a cozy cell village with plush organelles on a burlap backdrop, 后接 styleSuffix
示例·中景：A plush felted white blood cell character with bead eyes and stitched seams, 后接 styleSuffix
示例·特写：Extreme close-up of fuzzy wool fiber edges with stray hairs catching soft light, 后接 styleSuffix

## 十一、动效人格

- 能量：中。12fps 定格。签名缓动 back.out(1.4) 软弹。
- 入场：弹性放大 ent-pop-scale（柔软挤压回弹）、自下升起 ent-rise。
- 强调：脉冲缩放 emp-pulse（果冻形变）。
- 退场：收缩消失 ext-shrink-fade。
- 转场：遮罩擦除 trn-wipe-mask（针脚缝合式扫过）、元素继承 trn-match-carry。
- 定格人格：12fps 加轮廓 boil（毛边每帧微变），移动时整体果冻形变。

## 复刻钥匙

1. 轮廓必须起毛：每条边外 2-3px 杂散绒毛丝——干净锐利边缘立刻穿帮。
2. 针毡凹凸表面+缝线纽扣珠眼+麻布背景，颜色一律染色羊毛粉灰调（加 5% 灰）。
3. 12fps 定格抖动+轮廓 boil 每帧微变，柔光箱光让绒毛边缘微透亮。

## 十二、验收清单

1. 轮廓是否起毛杂散（干净边缘即穿帮）。
2. 是否 12fps 定格加边缘 boil。
3. 颜色是否染色羊毛的粉灰调。
4. 表面是否有针毡凹凸。
5. 是否有缝线/纽扣/珠眼细节。
6. 背景是否麻布纹理。
7. 光是否柔光箱漫射带次表面透光。
8. 形体是否圆胖无尖角。
9. 移动是否整体果冻形变。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-claymation',
    name: '黏土定格',
    nameEn: 'Claymation',
    category: '材质工艺',
    description: '指纹与捏痕＝生命体温：哑光塑泥表面保留指纹与工具刮痕、超大眉毛做表情、真实微缩布景、浅景深、12fps 抖动。最有人味的动画材质。',
    suitableFor: '地质与火山、消化系统、演化变形记、材料科学、拟人化讲解',
    palette: {
      bg: '#EFE6D4',
      primary: '#E2793B',
      secondary: '#5B8DB8',
      accent: ['#D14B3D', '#7FB069'],
    },
    fonts: { display: '思源圆体 Heavy / Baloo 2', body: '思源黑体 / Noto Sans SC' },
    mood: ['指纹体温', '人味', '拟人', '哑光塑泥'],
    forbidden: [
      '光滑无瑕的表面（必须保留指纹与工具刮痕，过度光滑即 CG 感）',
      '平涂背景（背景须为真实微缩布景，木/布/铁丝混搭）',
      '高帧率丝滑运动（须 12fps 定格抖动）',
      '矢量硬边与塑料镜面高光',
      '写实人脸',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '塑泥的手感：back.out(1.5) 软弹，power2.inOut morph 变形，12fps 抖动',
      entranceStyle: '弹性放大（ent-pop-scale，捏出来的诞生感）与自下升起（ent-rise）',
      transitionStyle: '元素继承（trn-match-carry，捏成任何东西 morph）与遮罩擦除（trn-wipe-mask）',
      notes: '12fps 定格加指纹帧间闪变；自由 morph；眉毛先行的表情表演；表情靠眉毛加嘴替换件硬切',
    },
    mediumClaim: 'plasticine clay stop-motion with visible fingerprints and tool marks, matte modeling clay characters on a miniature set',
    texture: {
      heroTexture: 'matte plasticine surface with fingerprints',
      secondary: ['tool scrape marks', 'seam lines', 'miniature set props'],
      grainLevel: 1,
      grainPromptWord: 'matte clay surface with subtle normal bumps',
      edgeQuality: 'soft hand-shaped rounded edges',
      agingLevel: 'new',
    },
    lighting: {
      model: '微缩摄影棚三点布光，浅景深 f/2.8 感',
      shadow: '真实而柔的接触阴影',
      gradeName: 'miniature studio shallow-DOF',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'plasticine clay stop-motion style, chunky rounded modeling-clay characters with visible fingerprints tool marks and seam lines, matte clay surface with subtle bumps, oversized expressive clay brows and replacement mouth shapes, a handmade miniature set with real fabric wood and wire props, shallow depth of field studio lighting with soft contact shadows, twelve frames per second handmade charm, warm playful clay colors, no smooth CG surface, no photorealism',
      negativePrompt:
        'no smooth CG surface, no photorealism, no vector shapes, no glossy plastic, no flat painted background, no high frame rate smoothness, no realistic human face, no hard geometric edges, no polished perfection, no watermark',
      paletteLine:
        'cream (#EFE6D4), terracotta orange (#E2793B), apple green (#7FB069), tomato red (#D14B3D) and blue (#5B8DB8)',
      bannedWords: ['smooth', 'photorealistic', 'glossy', 'vector', 'polished'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE6D4',
        '--primary': '#E2793B',
        '--accent': '#D14B3D',
        '--green': '#7FB069',
        '--blue': '#5B8DB8',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '有人味而顽皮，像一块留着指纹体温的塑泥刚在微缩片场活过来',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'handmade fingerprint warmth, chunky playful charm, miniature-set intimacy',
    },
    temperature: {
      axis: 'warm',
      register: 'clay-studio-warm',
      kelvinHint: '4000K studio hint',
      promptWords: 'warm playful clay colors under soft miniature studio light',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'thumb-pressed plasticine',
      imperfection: 'visible fingerprints (8% normal bumps), tool scrape marks, seam lines, frame-to-frame print shimmer',
      promptWords: 'matte clay surface with fingerprints, tool marks and seam lines',
    },
    referenceAnchors: [
      { term: 'plasticine clay stop-motion', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成超大眉毛拟人偶与微缩片场构图，需按题材声明角色与布景' },
      { term: 'handmade miniature film set', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '可能引入木片布料铁丝等真实道具材质（本风格正需要）' },
    ],
    lightingScript: {
      keySource: 'three-point miniature studio lighting',
      direction: 'key from upper side, gentle fill',
      quality: 'soft',
      fillAndShadow: 'real soft contact shadows under every clay foot',
      rim: 'subtle matte sheen, never mirror',
      atmosphere: 'clean',
      contrastRatio: 'medium, shallow depth of field f/2.8 feel',
      promptLine: 'miniature studio three-point lighting with soft contact shadows and shallow depth of field',
    },
    feelLexicon: [
      { feel: '指纹体温', channel: 'surface', promptPhrase: 'visible fingerprints and tool marks pressed into matte clay', avoidWords: ['smooth polished surface', 'CG perfection'] },
      { feel: '眉毛戏精', channel: 'composition', promptPhrase: 'oversized expressive clay brows with replacement mouth shapes', avoidWords: ['realistic human face'] },
      { feel: '真实片场', channel: 'light', promptPhrase: 'handmade miniature set of fabric wood and wire under shallow depth of field', avoidWords: ['flat painted background'] },
    ],
    negativeDiscipline: [
      { avoid: 'smooth flawless CG surface', insteadSay: 'matte plasticine keeping fingerprints and scrape marks', severity: 'hard' },
      { avoid: 'flat painted backdrop', insteadSay: 'real miniature set built from fabric wood and wire', severity: 'hard' },
      { avoid: 'glossy plastic highlights', insteadSay: 'matte clay sheen with soft scattered light', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶油布景底、陶土橙主体五色、指纹+刮痕+接缝、浅景深微缩棚光。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the plasticine material, fingerprint texture and miniature set unchanged, change only the characters and scene props。',
    design: `# 视觉规范：黏土定格 Claymation

## 一、元信息与定位

- 风格 id：pm-claymation ｜ 家族：材质工艺 / 定格动画 ｜ 年代：当代 ｜ 地域：塑泥偶定格
- 一句话 DNA：指纹与捏痕＝生命体温，最有人味的动画材质。
- 定位叙事：这是一部塑泥定格动画。角色是用无干性塑泥捏出来的，表面哑光、保留着指纹和工具刮痕、有接缝线。表情全靠夸张的眉毛和替换的嘴型。背景是真实的微缩布景（木片、布、铁丝）。浅景深让它像微缩摄影棚里拍的，12fps 抖动着，指纹每帧都在微微变化。
- 适用：地质与火山、消化系统、演化变形记、材料科学、任何拟人化讲解。
- 不适用：需要写实人脸或光滑精密质感的镜头。

## 二、参考源流

- 塑泥偶定格传统，无干性塑泥、故意保留指纹的哲学。
- 溯源参考：塑泥定格工作室的公开工艺介绍。
- 合法锚点：改写为「plasticine stop-motion with visible fingerprints」，禁用在世工作室名。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #EFE6D4 | cream | 奶油微缩布景底 | 约 48% |
| 主色 | #E2793B | terracotta orange | 陶土橙主体 | 约 22% |
| 结构 | #5B8DB8 | blue | 蓝色道具/背景 | 约 12% |
| 强调-红 | #D14B3D | tomato red | 番茄红焦点 | 合计 ≤18% |
| 强调-绿 | #7FB069 | apple green | 苹果绿点缀 | 同上 |

- 塑泥的高饱和但哑光，禁塑料镜面高光。
- 色由捏进去的整块塑泥决定，无渐变。

## 四、光线模型

- 模型：微缩摄影棚三点布光，浅景深 f/2.8 感。
- 阴影：真实而柔的接触阴影。
- 高光：哑光塑泥的散射微光，非镜面。
- 调色名：miniature studio shallow-DOF。

## 五、质感与瑕疵参数

- 主纹理：哑光塑泥表面加指纹（法线扰动 8%），等级 1。
- 次纹理：工具刮痕、接缝线、微缩布景真实材料。
- 表面：必须保留指纹与不平，过度光滑即 CG。
- 帧率：12fps 定格加指纹帧间闪变。
- 做旧：无。

## 六、形状与线条

- 形状：粗壮圆润捏塑形体，香肠手指。
- 线条：无描边；形由塑泥体积界定。
- 表情：超大眉毛眼皮加嘴型替换件硬切。
- 负空间：微缩布景留浅景深虚化。

## 七、材质媒介宣称

- 媒介宣称：plasticine clay stop-motion with visible fingerprints and tool marks, matte modeling clay characters on a miniature set。
- 材质隐喻：熔岩/泥浆＝塑泥本色；变形＝自由 morph；表情＝眉毛加嘴替换。
- 表面：哑光塑泥。

## 八、构图版式

- 版式：微缩布景舞台，角色居中。
- 留白：浅景深背景虚化即留白。
- 视角：平视或轻俯视微缩场景。
- 背景：真实微缩布景，禁平涂。

## 九、字体图文

- 标题：思源圆体 Heavy（回退 Baloo 2），可做泥条盘字凹凸立体。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：手捏立体字可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
plasticine clay stop-motion style, chunky rounded modeling-clay characters with visible fingerprints tool marks and seam lines, matte clay surface with subtle bumps, oversized expressive clay brows and replacement mouth shapes, a handmade miniature set with real fabric wood and wire props, shallow depth of field studio lighting with soft contact shadows, twelve frames per second handmade charm, warm playful clay colors, no smooth CG surface, no photorealism

负面（内联）：no smooth CG surface, no photorealism, no vector shapes, no glossy plastic, no flat painted background, no high frame rate smoothness, no realistic human face, no hard geometric edges, no polished perfection, no watermark

示例·远景：A miniature clay volcano scene with chunky figures on a handmade set, shallow depth of field, 后接 styleSuffix
示例·中景：A plasticine scientist character with oversized brows and visible fingerprints, waist-up, 后接 styleSuffix
示例·特写：Extreme close-up of a clay surface showing fingerprints tool marks and a seam line, 后接 styleSuffix

## 十一、动效人格

- 能量：中。12fps 定格。签名缓动 back.out(1.5) 软弹。
- 入场：弹性放大 ent-pop-scale（捏出来的诞生感）、自下升起 ent-rise。
- 强调：脉冲缩放 emp-pulse。
- 退场：收缩消失 ext-shrink-fade。
- 转场：元素继承 trn-match-carry（捏成任何东西 morph）、遮罩擦除 trn-wipe-mask。
- 定格人格：12fps 加指纹帧间闪变，眉毛先行的表情表演。

## 复刻钥匙

1. 哑光塑泥必须留指纹+工具刮痕+接缝线——过度光滑立刻变 CG。
2. 表情引擎=超大眉毛先行+嘴型替换件硬切，写实人脸即穿帮。
3. 背景是木/布/铁丝真实微缩布景+浅景深 f/2.8，12fps 指纹帧间闪变。

## 十二、验收清单

1. 表面是否保留指纹与工具刮痕（过度光滑即失败）。
2. 是否 12fps 定格抖动。
3. 表情是否靠眉毛加嘴替换。
4. 背景是否真实微缩布景（非平涂）。
5. 是否浅景深 f/2.8 感。
6. 塑泥是否哑光（无镜面高光）。
7. 形体是否粗壮圆润。
8. 颜色是否高饱和但哑光。
9. 变形转场是否自由 morph。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-brick-built',
    name: '积木搭建',
    nameEn: 'Brick-built World',
    category: '材质工艺',
    description: '万物皆可拆装的模块宇宙：塑料积木的螺柱与接缝、曲线用阶梯近似、注塑锐利小高光、以砖格为量子步进的运动。「复杂系统＝简单单元组合」的完美隐喻。',
    suitableFor: '分子与晶体结构、建筑工程、组合数学、模块化设计、供应链',
    palette: {
      bg: '#F4F4F4',
      primary: '#C4281B',
      secondary: '#0D69AB',
      accent: ['#F7D117', '#237841'],
    },
    fonts: { display: '思源圆体 Heavy / Rubik', body: '思源黑体 / Noto Sans SC' },
    mood: ['模块', '可拼装', '塑料原色', '明快'],
    forbidden: [
      '平滑连续曲线（一切曲线须用砖块阶梯近似）',
      '无螺柱 stud 与接缝的光板（螺柱纹理不能省）',
      '亚砖格的连续平滑运动（须以砖格量子步进）',
      '哑光无高光（塑料须有锐利小高光）',
      '照片写实有机材质',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '积木的顿挫：power4.out 吸附落位，硬关节小碎步，以砖格量子步进',
      entranceStyle: '自下升起（ent-rise，逐颗砖装配 build-up）与弹性放大（ent-pop-scale）',
      transitionStyle: '缩放穿越（trn-zoom-through）与硬切（trn-hard-cut，爆炸拆解再重组）',
      notes: '逐颗砖装配 build-up（cho-stagger-list）；以 1 颗砖为最小步进吸附运动；人仔硬关节小碎步',
    },
    mediumClaim: 'a brick-built toy world assembled from plastic construction blocks with visible studs and seams, glossy ABS',
    texture: {
      heroTexture: 'glossy ABS plastic with visible studs',
      secondary: ['brick seams', 'minor wear scratches 3%', 'tabletop reflection'],
      grainLevel: 0,
      grainPromptWord: 'clean glossy plastic surface',
      edgeQuality: 'crisp molded plastic edges, curves as stairsteps',
      agingLevel: 'lightly used',
    },
    lighting: {
      model: '棚拍硬光加补光，塑料镜面小高光',
      shadow: '真实接触阴影',
      gradeName: 'studio tabletop hard light',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'brick-built toy world, everything constructed from modular plastic building blocks with visible top studs and seams, glossy ABS plastic with small sharp specular highlights, all curves approximated as brick stairsteps, minifigure-scale characters with cylinder hands, studio tabletop lighting with real contact shadows on a light surface, saturated primary brick colors of red blue yellow and green, stop-motion assembly feel, no organic smooth surfaces, no photorealism',
      negativePrompt:
        'no organic smooth curves, no photorealism, no matte clay surface, no missing studs, no realistic materials, no subpixel motion, no soft focus, no watercolor texture, no hand-drawn look, no watermark',
      paletteLine:
        'white surface (#F4F4F4), brick red (#C4281B), brick blue (#0D69AB), brick yellow (#F7D117) and brick green (#237841)',
      bannedWords: ['organic', 'photorealistic', 'matte', 'watercolor', 'handdrawn'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4F4F4',
        '--primary': '#C4281B',
        '--accent': '#F7D117',
        '--blue': '#0D69AB',
        '--green': '#237841',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '明快而工整，像一座刚拼好的塑料积木城在白桌面上闪着注塑小高光',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'modular toy optimism, snap-together order, glossy primary-color playfulness',
    },
    temperature: {
      axis: 'neutral',
      register: 'studio-daylight-clean',
      kelvinHint: '5500K studio hint',
      promptWords: 'clean neutral studio light over saturated primary brick colors',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'injection-molded ABS plastic',
      imperfection: 'minor wear scratches 3%, brick seams, tabletop reflection',
      promptWords: 'glossy ABS plastic with visible top studs, seams and small sharp specular highlights',
    },
    referenceAnchors: [
      { term: 'brickfilm stop-motion', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成人仔角色与桌面沙盘布景，需按题材声明搭建对象' },
      { term: 'modular plastic construction blocks', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '会把一切曲线阶梯化并强制螺柱纹理（本风格正需要），品牌 logo 需避免' },
    ],
    lightingScript: {
      keySource: 'studio tabletop hard key light',
      direction: 'upper front-side',
      quality: 'hard',
      fillAndShadow: 'fill card softening, real contact shadows anchoring every brick',
      rim: 'small sharp specular highlights on every stud',
      atmosphere: 'clean',
      contrastRatio: 'medium-high, toy commercial crisp',
      promptLine: 'studio tabletop hard light with sharp plastic speculars and real contact shadows on a white surface',
    },
    feelLexicon: [
      { feel: '万物皆砖', channel: 'composition', promptPhrase: 'every form built from modular bricks, curves approximated as stairsteps', avoidWords: ['organic smooth curves'] },
      { feel: '螺柱身份证', channel: 'surface', promptPhrase: 'visible top studs and seams between every brick', avoidWords: ['smooth studless surface'] },
      { feel: '塑料高光', channel: 'light', promptPhrase: 'glossy ABS with small sharp specular highlights', avoidWords: ['matte clay finish', 'soft focus'] },
    ],
    negativeDiscipline: [
      { avoid: 'organic smooth continuous curves', insteadSay: 'all curves approximated as brick stairsteps', severity: 'hard' },
      { avoid: 'studless smooth surfaces', insteadSay: 'visible top studs and brick seams everywhere', severity: 'hard' },
      { avoid: 'matte clay-like finish', insteadSay: 'glossy injection-molded ABS with sharp speculars', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：白桌面+ABS 红蓝黄绿原色、螺柱与接缝可见、曲线阶梯化、硬光接触阴影。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the brick-built construction, studs and studio lighting unchanged, change only what is being built。',
    design: `# 视觉规范：积木搭建 Brick-built World

## 一、元信息与定位

- 风格 id：pm-brick-built ｜ 家族：材质工艺 / 定格 brickfilm ｜ 年代：1970s 至今 ｜ 地域：塑料积木定格
- 一句话 DNA：万物皆可拆装的模块宇宙。
- 定位叙事：这是一个用塑料积木搭出来的世界。每样东西都由标准积木拼成，顶面有螺柱、块间有接缝，曲线全用阶梯砖近似。人仔是大头短腿 C 形手。棚拍硬光在塑料上打出锐利的小高光，桌面有真实接触阴影。它是「复杂系统＝简单单元组合」这一科学思想的完美隐喻。
- 适用：分子与晶体结构（原子＝砖）、建筑工程、组合数学、模块化设计、供应链。
- 不适用：需要有机曲线或写实自然材质的镜头。

## 二、参考源流

- Brickfilm 定格传统；「一切皆砖」的积木电影推向主流。
- 溯源参考：维基 Brickfilm 条目。
- 合法锚点：「brick-built / plastic construction blocks / minifigure」通用工艺术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #F4F4F4 | white surface | 白桌面 | 约 40% |
| 主色 | #C4281B | brick red | 砖红主体 | 约 22% |
| 结构 | #0D69AB | brick blue | 砖蓝结构 | 约 16% |
| 强调-黄 | #F7D117 | brick yellow | 砖黄焦点 | 合计 ≤22% |
| 强调-绿 | #237841 | brick green | 砖绿点缀 | 同上 |

- ABS 塑料原色高饱和，色由砖块本色决定。
- 螺柱与接缝是身份证，不能省。

## 四、光线模型

- 模型：棚拍硬光加补光。
- 高光：塑料镜面锐利小高光。
- 阴影：真实接触阴影。
- 调色名：studio tabletop hard light。

## 五、质感与瑕疵参数

- 主纹理：注塑塑料微光泽加可见螺柱，等级 0（干净）。
- 次纹理：块间接缝、轻微磨损划痕 3%、桌面反射。
- 曲线：一律阶梯化（斜面砖近似）。
- 步进：运动以砖格为最小单位。
- 做旧：轻度使用痕。

## 六、形状与线条

- 形状：模块方块搭建，曲线阶梯化，管线转角圆化。
- 线条：接缝即线；无独立描边。
- 人仔：大头短腿 C 形手。
- 负空间：桌面留白，模块网格对齐。

## 七、材质媒介宣称

- 媒介宣称：a brick-built toy world assembled from plastic construction blocks with visible studs and seams, glossy ABS。
- 材质隐喻：原子/晶格＝单颗砖；组合＝拼装；系统＝砖块网格城市。
- 表面：光泽 ABS 塑料。

## 八、构图版式

- 版式：桌面沙盘或等距搭建场景。
- 留白：白桌面留呼吸。
- 视角：平视或轻俯视沙盘。
- 背景：白桌面加简单砖块布景。

## 九、字体图文

- 标题：思源圆体 Heavy（回退 Rubik），可用 1×1 砖拼字。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：砖上丝印粗圆字可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
brick-built toy world, everything constructed from modular plastic building blocks with visible top studs and seams, glossy ABS plastic with small sharp specular highlights, all curves approximated as brick stairsteps, minifigure-scale characters with cylinder hands, studio tabletop lighting with real contact shadows on a light surface, saturated primary brick colors of red blue yellow and green, stop-motion assembly feel, no organic smooth surfaces, no photorealism

负面（内联）：no organic smooth curves, no photorealism, no matte clay surface, no missing studs, no realistic materials, no subpixel motion, no soft focus, no watercolor texture, no hand-drawn look, no watermark

示例·远景：A brick-built city on a white tabletop with modular buildings and minifigures, contact shadows, 后接 styleSuffix
示例·中景：A brick-built molecule model where atoms are studded bricks, 后接 styleSuffix
示例·特写：Extreme close-up of glossy ABS bricks showing top studs seams and a small specular highlight, 后接 styleSuffix

## 十一、动效人格

- 能量：高。签名缓动 power4.out 吸附落位。
- 入场：自下升起 ent-rise（逐颗砖装配 build-up）、弹性放大 ent-pop-scale。
- 编排：列表错峰 cho-stagger-list（逐颗砖装配）。
- 退场：加速滑出 ext-slide-accel（爆炸拆解）。
- 转场：缩放穿越 trn-zoom-through、硬切 trn-hard-cut（拆解再重组）。
- 积木人格：以 1 颗砖为最小步进吸附运动，人仔硬关节小碎步。

## 复刻钥匙

1. 万物皆砖：一切曲线用阶梯砖近似，螺柱 stud+接缝是身份证不能省。
2. 光泽 ABS 塑料原色高饱和+锐利小高光+真实接触阴影，哑光即穿帮。
3. 运动以砖格量子步进（无亚砖平滑），人仔大头短腿 C 形手。

## 十二、验收清单

1. 一切形体是否可拼（曲线用阶梯近似）。
2. 螺柱 stud 与接缝是否可见。
3. 运动是否以砖格量子步进（无亚砖平滑）。
4. 塑料是否有锐利小高光。
5. 颜色是否 ABS 原色高饱和。
6. 人仔是否大头短腿 C 形手。
7. 是否有真实接触阴影。
8. 桌面是否留白对齐网格。
9. 装配入场是否逐颗砖 build-up。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-tilt-shift-diorama',
    name: '微缩透视模型',
    nameEn: 'Tilt-shift Diorama',
    category: '材质工艺',
    description: '上帝俯瞰玩具城的奇妙缩小术：40° 俯角、上下渐进模糊、饱和+20% 对比+15% 的玩具漆感、静态泡沫树与玩具车、人偶尺寸锚点。把城市生态变成掌上沙盘。',
    suitableFor: '城市规划与交通、地质分层、流域与生态系统、气候模拟、铁路与物流',
    palette: {
      bg: '#DCE8EE',
      primary: '#8FB458',
      secondary: '#7C8A99',
      accent: ['#C9573B', '#F2D06B'],
    },
    fonts: { display: '思源黑体 Medium / Inter', body: '思源黑体 / Noto Sans SC' },
    mood: ['俯瞰', '缩小术', '玩具漆', '奇妙'],
    forbidden: [
      '平视或缺少上下渐进模糊的画面（俯角 30-45° 加上下模糊缺一不可）',
      '真实自然的饱和度（微缩须饱和+20% 对比+15% 玩具漆感）',
      '缺少人偶/车辆尺寸锚点',
      '写实大景深全清晰',
      '脏旧做旧质感（模型须过于干净）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '沙盘的拨弄：power2.inOut 平移巡视，高速延时车流',
      entranceStyle: '自下升起（ent-rise，模型件摆上台）与弹性放大（ent-pop-scale）',
      transitionStyle: '缩放穿越（trn-zoom-through，剖面盒抽拉）与整体推移（trn-push）',
      notes: '高速延时车流如玩具滑动 8-12×；上下模糊带保持；镜头如手指拨弄沙盘平移（cam-pan + cho-parallax-layers）',
    },
    mediumClaim: 'a tilt-shift miniature diorama photograph, aerial 40-degree view of a tiny handcrafted model world with extreme shallow focus',
    texture: {
      heroTexture: 'extreme shallow depth-of-field blur top and bottom',
      secondary: ['clean model materials', 'static foam trees'],
      grainLevel: 1,
      grainPromptWord: 'clean crisp model-surface texture',
      edgeQuality: 'crisp in-focus band, blurred edges',
      agingLevel: 'brand-new model',
    },
    lighting: {
      model: '单一太阳射灯的锐利影子，或展柜均匀顶光',
      shadow: '锐利硬边小投影',
      gradeName: 'boosted-saturation miniature',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'tilt-shift miniature diorama effect, aerial forty-degree view of a tiny handcrafted model world, extremely shallow depth of field with the top and bottom thirds blurred, boosted saturation and heightened contrast for a toy-paint look, clean model-railway scenery with static foam trees and toy vehicles, stiff little human figures for scale, sunny hard-edged shadows, museum diorama charm, everything slightly too clean, no photorealistic full-focus scene',
      negativePrompt:
        'no full-focus deep depth of field, no eye-level view, no natural muted saturation, no dirty weathered surfaces, no realistic scale, no motion blur, no soft flat lighting, no gritty texture, no life-size feel, no watermark',
      paletteLine:
        'sky light (#DCE8EE), model grass green (#8FB458), roof terracotta (#C9573B), road gray (#7C8A99) and toy yellow (#F2D06B)',
      bannedWords: ['realistic', 'deepfocus', 'muted', 'weathered', 'lifesize'],
    },
    rendering: {
      cssVars: {
        '--bg': '#DCE8EE',
        '--primary': '#8FB458',
        '--accent': '#C9573B',
        '--road': '#7C8A99',
        '--toy-yellow': '#F2D06B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '奇妙而鲜亮，像上帝俯身看一座玩具漆刷得过分干净的掌上小城',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'contemporary',
      edgeFeel: 'balanced',
      promptWords: 'god-view miniature wonder, toy-paint brightness, museum diorama charm',
    },
    temperature: {
      axis: 'neutral',
      register: 'sunny-boosted-clean',
      kelvinHint: '5200K sunny hint',
      promptWords: 'sunny neutral daylight with saturation and contrast pushed up like toy paint',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'toy-paint model surface',
      imperfection: 'everything slightly too clean: foam trees, grass powder, cardstock buildings',
      promptWords: 'crisp clean model materials with a slight toy-paint sheen',
    },
    referenceAnchors: [
      { term: 'tilt-shift miniature faking photography', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会强制 30-45° 俯角与上下模糊带，平视题材需重新构图为俯瞰沙盘' },
      { term: 'model railway diorama scenery', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '会倾向生成铁轨/道路与泡沫树母题，需按题材声明沙盘内容' },
    ],
    lightingScript: {
      keySource: 'single sun-like spotlight',
      direction: 'high side sun angle',
      quality: 'hard',
      fillAndShadow: 'sharp hard-edged tiny shadows, bright even fill',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'contrast +15%, saturation +20%',
      promptLine: 'sunny hard-edged miniature shadows with boosted saturation and contrast, top and bottom thirds blurred',
    },
    feelLexicon: [
      { feel: '缩小术', channel: 'light', promptPhrase: 'extremely shallow focus band with top and bottom thirds progressively blurred', avoidWords: ['full-focus deep depth of field'] },
      { feel: '玩具漆', channel: 'color', promptPhrase: 'boosted saturation and heightened contrast like fresh toy paint', avoidWords: ['natural muted saturation', 'weathered surfaces'] },
      { feel: '尺寸锚点', channel: 'composition', promptPhrase: 'stiff little human figures and toy vehicles for scale', avoidWords: ['life-size feel'] },
    ],
    negativeDiscipline: [
      { avoid: 'eye-level full-focus view', insteadSay: 'aerial forty-degree view with a narrow sharp band', severity: 'hard' },
      { avoid: 'natural muted colors', insteadSay: 'toy-paint saturation plus twenty percent', severity: 'hard' },
      { avoid: 'dirty weathered model surfaces', insteadSay: 'everything slightly too clean like a museum diorama', severity: 'soft' },
    ],
    consistencyRecipe:
      '每图重申不变项：40° 俯角、上下 1/3 渐进模糊、饱和+20% 对比+15%、人偶/玩具车尺寸锚点。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the tilt-shift blur bands, toy-paint grading and aerial angle unchanged, change only the modeled scene。',
    design: `# 视觉规范：微缩透视模型 Tilt-shift Diorama

## 一、元信息与定位

- 风格 id：pm-tilt-shift-diorama ｜ 家族：材质工艺 / 移轴摄影 ｜ 年代：当代 ｜ 地域：微缩模型/diorama
- 一句话 DNA：上帝俯瞰玩具城的奇妙缩小术。
- 定位叙事：这是一张移轴摄影的微缩世界照片。从 40° 俯角看下去，上下三分之一渐进模糊，欺骗大脑判定「这是一个模型」。饱和度和对比被推高，一切都是玩具漆的鲜亮，泡沫树静止、玩具车停着、小人偶姿态僵硬。它把城市、生态、地质变成掌上沙盘。
- 适用：城市规划与交通、地质分层、流域与生态系统、气候模拟、铁路与物流。
- 不适用：需要全清晰大景深或写实尺度的镜头。

## 二、参考源流

- 移轴摄影 diorama effect（浅景深欺骗大脑）；小小世界系列；木质模型/博物馆立体布景。
- 溯源参考：维基 Miniature faking 条目。
- 合法锚点：「tilt-shift / miniature diorama」摄影术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #DCE8EE | sky light | 天光背景 | 约 30% |
| 主色 | #8FB458 | model grass green | 模型草绿 | 约 26% |
| 结构 | #7C8A99 | road gray | 路面灰 | 约 20% |
| 强调-红 | #C9573B | roof terracotta | 屋顶陶红 | 合计 ≤24% |
| 强调-黄 | #F2D06B | toy yellow | 玩具黄点缀 | 同上 |

- 饱和+20%、对比+15% 是微缩感公式。
- 颜色要玩具漆般鲜亮，禁自然褪色。

## 四、光线模型

- 模型：单一「太阳」射灯的锐利影子，或展柜均匀顶光。
- 阴影：锐利硬边小投影。
- 景深：极浅，上下三分之一渐进模糊 15px。
- 调色名：boosted-saturation miniature。

## 五、质感与瑕疵参数

- 主纹理：极浅景深上下模糊带，等级 1。
- 次纹理：模型材料的过于干净（草粉、泡沫树、卡纸楼）。
- 尺寸锚点：僵硬小人偶/玩具车触发缩小错觉。
- 俯角：30-45°（40° 最佳）。
- 做旧：无（模型须过于干净）。

## 六、形状与线条

- 形状：玩具化简化的建筑与树木、剖开的地层断面盒。
- 线条：无描边；靠模型体块。
- 人偶：僵硬姿态做比例尺。
- 负空间：天光背景与模糊带。

## 七、材质媒介宣称

- 媒介宣称：a tilt-shift miniature diorama photograph, aerial 40-degree view of a tiny handcrafted model world with extreme shallow focus。
- 材质隐喻：城市＝模型楼；植被＝泡沫树；地层＝剖面断面盒；车流＝延时玩具车。
- 表面：玩具漆微光。

## 八、构图版式

- 版式：40° 俯角沙盘，上下模糊夹中间清晰带。
- 留白：天光背景留白。
- 视角：航拍俯角（30-45°）。
- 背景：天光渐变或展柜顶光。

## 九、字体图文

- 标题：思源黑体 Medium（回退 Inter），像展柜铭牌。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：博物馆展签式小字标注可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
tilt-shift miniature diorama effect, aerial forty-degree view of a tiny handcrafted model world, extremely shallow depth of field with the top and bottom thirds blurred, boosted saturation and heightened contrast for a toy-paint look, clean model-railway scenery with static foam trees and toy vehicles, stiff little human figures for scale, sunny hard-edged shadows, museum diorama charm, everything slightly too clean, no photorealistic full-focus scene

负面（内联）：no full-focus deep depth of field, no eye-level view, no natural muted saturation, no dirty weathered surfaces, no realistic scale, no motion blur, no soft flat lighting, no gritty texture, no life-size feel, no watermark

示例·远景：An aerial 40-degree view of a tiny model city with roads and toy cars, top and bottom blurred, 后接 styleSuffix
示例·中景：A miniature model river valley with foam trees and stiff figures for scale, 后接 styleSuffix
示例·特写：Extreme close-up of a tiny model house with a toy figure, sharp focus band and blurred surroundings, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 power2.inOut 平移巡视。
- 入场：自下升起 ent-rise（模型件摆上台）、弹性放大 ent-pop-scale。
- 镜头：横移 cam-pan（如手指拨弄沙盘）、三层视差 cho-parallax-layers。
- 退场：收缩消失 ext-shrink-fade。
- 转场：缩放穿越 trn-zoom-through（剖面盒抽拉）、整体推移 trn-push。
- 微缩人格：高速延时车流如玩具滑动 8-12×，上下模糊带全程保持。

## 复刻钥匙

1. 30-45° 俯角+上下 1/3 渐进模糊带缺一不可——这是欺骗大脑的缩小术本体。
2. 饱和+20% 对比+15% 玩具漆感，模型材料过于干净（泡沫树/草粉/卡纸楼）。
3. 僵硬小人偶与玩具车做尺寸锚点，太阳射灯打出锐利硬边小投影。

## 十二、验收清单

1. 是否 30-45° 俯角加上下渐进模糊（缺一不可）。
2. 饱和/对比是否过量（玩具漆感）。
3. 是否有人偶/车辆尺寸锚点。
4. 模型材料是否过于干净。
5. 影子是否锐利硬边小投影。
6. 是否非全清晰大景深。
7. 建筑树木是否玩具化简化。
8. 延时车流是否有玩具滑动感。
9. 镜头平移是否如拨弄沙盘。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-holographic',
    name: '虹彩全息',
    nameEn: 'Holographic Iridescence',
    category: '材质工艺',
    description: '随视角流动的光谱幽灵：窄带彩虹衍射沿曲面流动、哑光深黑底衬托、激光箔锐边、高光位移即核心动效。「光即内容」，讲光学量子时材质自己会讲课。',
    suitableFor: '光学与衍射、防伪技术、量子科技、稀有材料、未来概念发布',
    palette: {
      bg: '#0E0E14',
      primary: '#A7F0FF',
      secondary: '#C9B8FF',
      accent: ['#FFB6F9', '#FFF3B0'],
    },
    fonts: { display: '思源黑体 Heavy / Space Grotesk', body: '思源黑体 / Noto Sans SC' },
    mood: ['光谱', '未来', '高级', '材质表演'],
    forbidden: [
      '全屏均匀彩虹（须窄带且沿形体流动，非全屏彩虹）',
      '浅色或亮底（必须哑光深黑底衬托）',
      '静止无光位移的死板高光（高光位移＝核心动效）',
      '照片写实材质',
      '多种无关色相堆叠（限光谱窄带）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '光的流动：sine.inOut 光谱扫过，power2.out 翻转，克制而丝滑',
      entranceStyle: '模糊聚焦（ent-blur-focus，箔面由虚变实）与弹性放大（ent-pop-scale，贴纸弹入）',
      transitionStyle: '曝光闪切（trn-flash-cut，贴纸翻转闪光）与失焦叠化（trn-defocus-dissolve）',
      notes: '光谱 sheen 随倾斜扫过（hue 沿位置偏移循环，amb-glow-pulse）；贴纸翻转闪光；粒子星闪 sparkle；一切动效＝光在动',
    },
    mediumClaim: 'a holographic foil finish, iridescent rainbow diffraction sheen shifting across a metallic surface on matte black',
    texture: {
      heroTexture: 'iridescent diffraction gradient along form',
      secondary: ['metallic foil specular grain', 'foil edge overspill'],
      grainLevel: 1,
      grainPromptWord: 'fine metallic foil sparkle',
      edgeQuality: 'laser-cut crisp foil edges',
      agingLevel: 'new',
    },
    lighting: {
      model: '单点强光扫过产生光谱位移；背景吸光，箔面过曝白斑小而锐',
      shadow: '深黑吸光，无常规投影',
      gradeName: 'spectral holographic foil',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'holographic foil design, iridescent rainbow diffraction gradient shifting in a narrow band along the curved surface, laser-cut foil sticker on matte black background, spectral cyan pink lavender and pale gold sheen, tiny sharp specular sparkles, prismatic light play concentrated on a simple logo-like shape, deep light-absorbing background, premium futuristic print finish, high contrast between glow and darkness, no full-screen rainbow, no photorealism',
      negativePrompt:
        'no full-screen rainbow, no light background, no photorealism, no matte flat colors, no static dull highlights, no unrelated hues, no heavy grain, no drop shadows, no realistic photo, no watermark',
      paletteLine:
        'near-black (#0E0E14), spectral cyan (#A7F0FF), spectral pink (#FFB6F9), lavender (#C9B8FF) and pale gold (#FFF3B0)',
      bannedWords: ['flat', 'photorealistic', 'dull', 'grainy', 'lightbackground'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0E0E14',
        '--primary': '#A7F0FF',
        '--accent': '#FFB6F9',
        '--lavender': '#C9B8FF',
        '--gold': '#FFF3B0',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.3,
    },
    firstImpression: {
      oneLiner: '高级而幽灵，像一枚激光切边的全息箔徽章在纯黑丝绒上被灯扫过',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'spectral ghost luxury, anti-counterfeit precision, light-as-content futurism',
    },
    temperature: {
      axis: 'mixed',
      register: 'spectral-on-void',
      kelvinHint: '',
      promptWords: 'cold spectral cyan-pink-lavender sheen against a warmthless matte black void',
    },
    surface: {
      finish: 'mixed',
      tactileWord: 'metallic diffraction foil',
      imperfection: 'foil specular grain 5%, hot-stamp edge overspill, tiny overexposed white sparkles',
      promptWords: 'laser-cut holographic foil with fine metallic sparkle on matte black',
    },
    referenceAnchors: [
      { term: 'holographic hot-stamp foil', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成贴纸/徽章式居中构图与证券防伪母题，需按题材声明图形' },
      { term: 'diffraction grating iridescence', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '会沿曲面强制窄带彩虹渐变，肤色与自然材质会被光谱污染' },
    ],
    lightingScript: {
      keySource: 'single strong sweeping spotlight',
      direction: 'raking across the foil surface',
      quality: 'hard',
      fillAndShadow: 'light-absorbing black background, no conventional cast shadows',
      rim: 'tiny sharp overexposed white speculars on foil',
      atmosphere: 'clean',
      contrastRatio: 'extreme, glow versus void',
      promptLine: 'one hard light raking the foil into a narrow spectral band, everything else swallowed by matte black',
    },
    feelLexicon: [
      { feel: '光谱流动', channel: 'color', promptPhrase: 'narrow iridescent rainbow band flowing along the curved form', avoidWords: ['full-screen rainbow', 'unrelated hues'] },
      { feel: '深黑衬托', channel: 'light', promptPhrase: 'deep light-absorbing matte black making the foil precious', avoidWords: ['light background'] },
      { feel: '激光锐边', channel: 'composition', promptPhrase: 'laser-cut crisp foil sticker silhouette, simple logo-like shape', avoidWords: ['complex cluttered artwork'] },
    ],
    negativeDiscipline: [
      { avoid: 'full-screen rainbow wash', insteadSay: 'narrow spectral band flowing along the form only', severity: 'hard' },
      { avoid: 'light or white background', insteadSay: 'matte near-black light-absorbing backdrop', severity: 'hard' },
      { avoid: 'static dull highlights', insteadSay: 'sheen visibly shifting as if the light is sweeping', severity: 'soft' },
    ],
    consistencyRecipe:
      '每图重申不变项：哑光深黑底、窄带光谱青粉紫金、激光切边箔形、小而锐过曝白斑。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the holographic foil material, black void and narrow spectral band unchanged, change only the emblem shape。',
    design: `# 视觉规范：虹彩全息 Holographic Iridescence

## 一、元信息与定位

- 风格 id：pm-holographic ｜ 家族：材质工艺 / 印刷特效 ｜ 年代：2020s 印刷潮流 ｜ 地域：全息烫金箔/防伪
- 一句话 DNA：随视角流动的光谱幽灵——光即内容。
- 定位叙事：这是一张全息烫金箔的设计。衍射光栅把光分成彩虹，沿着曲面流动，随视角变化。它贴在哑光深黑底上，锐利的激光切边，箔面有小而尖的过曝白斑。彩虹是窄带的、沿形体走的，不是全屏铺满。讲光学、衍射、量子时，材质本身就是内容。
- 适用：光学与衍射、防伪技术、量子科技、稀有材料、未来概念发布。
- 不适用：需要温暖手工或写实自然的镜头。

## 二、参考源流

- 全息烫金箔（衍射光栅微结构分光）、证券防伪与 CD 文化。
- 溯源参考：全息箔印刷工艺介绍。
- 合法锚点：「holographic foil / iridescent diffraction」材质术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #0E0E14 | near-black | 哑光深黑吸光底 | 约 55% |
| 主色 | #A7F0FF | spectral cyan | 光谱青 | 约 15% |
| 结构 | #C9B8FF | lavender | 薰衣草过渡 | 约 12% |
| 强调-粉 | #FFB6F9 | spectral pink | 光谱粉 | 合计 ≤18% |
| 强调-金 | #FFF3B0 | pale gold | 淡金高光 | 同上 |

- 光谱渐变全饱和但成窄带，禁全屏彩虹。
- 必须配哑光深底衬托，光才值钱。

## 四、光线模型

- 模型：单点强光扫过产生光谱位移动画。
- 背景：吸光深黑。
- 高光：箔面过曝白斑小而锐。
- 调色名：spectral holographic foil。

## 五、质感与瑕疵参数

- 主纹理：衍射彩虹沿曲面流动（渐变角度随视线变化），等级 1。
- 次纹理：金属箔基底镜面颗粒 5%、烫印边缘溢边。
- 边缘：激光切割锐边。
- 核心：彩虹窄带且沿形体流动。
- 做旧：无。

## 六、形状与线条

- 形状：贴纸/徽章式圆角图形，简洁 logo 化让材质表演。
- 线条：激光锐边。
- 图形：越简洁越好，把舞台让给光谱。
- 负空间：深黑大片衬托光。

## 七、材质媒介宣称

- 媒介宣称：a holographic foil finish, iridescent rainbow diffraction sheen shifting across a metallic surface on matte black。
- 材质隐喻：光/量子＝流动光谱；稀有＝箔面反光；未来＝激光切边徽章。
- 表面：金属箔，深底哑光。

## 八、构图版式

- 版式：深黑底中央一个简洁箔形，四周吸光。
- 留白：深黑大片留白。
- 视角：正视贴纸/徽章。
- 背景：哑光纯黑。

## 九、字体图文

- 标题：思源黑体 Heavy（回退 Space Grotesk），拉宽加光谱渐变填充。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：logo 化标题可入画，正文交 HTML 层。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
holographic foil design, iridescent rainbow diffraction gradient shifting in a narrow band along the curved surface, laser-cut foil sticker on matte black background, spectral cyan pink lavender and pale gold sheen, tiny sharp specular sparkles, prismatic light play concentrated on a simple logo-like shape, deep light-absorbing background, premium futuristic print finish, high contrast between glow and darkness, no full-screen rainbow, no photorealism

负面（内联）：no full-screen rainbow, no light background, no photorealism, no matte flat colors, no static dull highlights, no unrelated hues, no heavy grain, no drop shadows, no realistic photo, no watermark

示例·远景：A single holographic foil emblem floating on a vast matte black field with faint sparkles, 后接 styleSuffix
示例·中景：A holographic foil sticker of a crystal shifting spectral colors along its facets, 后接 styleSuffix
示例·特写：Extreme close-up of a narrow iridescent diffraction band flowing across a laser-cut foil edge, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 sine.inOut 光谱扫过。
- 入场：模糊聚焦 ent-blur-focus（箔面由虚变实）、弹性放大 ent-pop-scale（贴纸弹入）。
- 强调：光晕呼吸 amb-glow-pulse（光谱 sheen 扫过）、脉冲缩放 emp-pulse。
- 退场：收缩消失 ext-shrink-fade。
- 转场：曝光闪切 trn-flash-cut（贴纸翻转闪光）、失焦叠化 trn-defocus-dissolve。
- 全息人格：光谱 sheen 随倾斜扫过（hue 沿位置偏移循环），一切动效＝光在动。

## 复刻钥匙

1. 彩虹必须窄带且沿形体流动——全屏均匀彩虹立刻穿帮。
2. 哑光深黑吸光底是舞台：光才值钱，图形越简洁 logo 化越好。
3. 激光切割锐边+箔面小而锐的过曝白斑，高光位移就是核心动效。

## 十二、验收清单

1. 彩虹是否窄带且沿形体流动（非全屏彩虹）。
2. 是否配哑光深黑底衬托。
3. 高光位移是否为核心动效。
4. 是否有激光切割锐边。
5. 箔面过曝白斑是否小而锐。
6. 色相是否限光谱窄带（无无关色堆叠）。
7. 图形是否简洁 logo 化让材质表演。
8. 背景是否吸光深黑。
9. 入场是否由虚变实/翻转闪光。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-pixel-art',
    name: '像素艺术',
    nameEn: 'Pixel Art',
    category: '材质工艺',
    description: '每个像素都是一次深思熟虑的决定：锁死 PICO-8 硬件 16 色板、最近邻硬边零插值、Bayer 抖动做渐变、整像素步进、禁抗锯齿。限制产生风格，讲计算机原理时媒介即课程。',
    suitableFor: '计算机原理与算法、游戏史、信息论、复古科技、数字艺术',
    palette: {
      bg: '#1D2B53',
      primary: '#FFF1E8',
      secondary: '#29ADFF',
      accent: ['#FF004D', '#00E436'],
    },
    fonts: { display: '缝合像素 Zpix / 思源黑体', body: 'Zpix / Noto Sans SC' },
    mood: ['复古游戏', '限制美学', '硬核像素', '明快'],
    forbidden: [
      '抗锯齿与柔化边缘（像素须硬边零插值）',
      '亚像素或平滑移动（须整像素步进）',
      '平滑渐变（渐变必须用 Bayer 抖动）',
      '超出 16 色硬件色板',
      '照片写实与矢量高清',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '硬件的顿挫：steps 整像素步进，8fps 精灵循环，无缓动羽化',
      entranceStyle: '弹性放大（ent-pop-scale，整像素缩放）与遮罩揭示（ent-mask-reveal，逐行扫入）',
      transitionStyle: '硬切（trn-hard-cut）与曝光闪切（trn-flash-cut，取色板内亮色）',
      notes: '整像素步进（禁亚像素）；8fps 精灵循环；palette cycling 色板循环水流；屏幕震动＝整屏偏移 2px',
    },
    mediumClaim: 'pixel art rendered on a 16-color PICO-8 palette, crisp nearest-neighbor pixels with Bayer ordered dithering, no anti-aliasing',
    texture: {
      heroTexture: 'crisp nearest-neighbor pixel grid',
      secondary: ['Bayer 4x4 ordered dithering', 'optional CRT scanlines 20%'],
      grainLevel: 0,
      grainPromptWord: 'clean hard pixels, no grain',
      edgeQuality: '1px selective outline, no anti-aliasing',
      agingLevel: 'new',
    },
    lighting: {
      model: '色板内明暗阶替代光照（每色仅 2-3 阶），高光＝单像素点',
      shadow: '抖动色块表达',
      gradeName: 'PICO-8 limited palette',
    },
    eraArtifacts: ['可选 CRT 弯曲加扫描线 20%'],
    promptKit: {
      styleSuffix:
        'pixel art on a strict sixteen-color PICO-8 palette, crisp nearest-neighbor pixels on a low-resolution grid, Bayer four by four ordered dithering for all gradients, one pixel selective outline around sprites, tiny characters with limited two to three shade ramps per color, deep blue background with red green and sky blue accents, retro eight-bit game aesthetic, standard forty-five and twenty-six degree pixel diagonals, no anti-aliasing, no smooth gradients',
      negativePrompt:
        'no anti-aliasing, no smooth gradients, no subpixel blur, no photorealism, no vector art, no soft edges, no high resolution detail, no more than sixteen colors, no realistic lighting, no watermark',
      paletteLine:
        'PICO-8 dark blue (#1D2B53), ivory (#FFF1E8), red (#FF004D), sky blue (#29ADFF) and green (#00E436)',
      bannedWords: ['antialiasing', 'smooth', 'photorealistic', 'vector', 'blurry'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1D2B53',
        '--primary': '#FFF1E8',
        '--accent': '#FF004D',
        '--sky': '#29ADFF',
        '--green': '#00E436',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '明快而硬核，像一台幻想游戏机把世界量化成 16 色的深蓝夜晚',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'retro game nostalgia, constraint-born clarity, deliberate pixel discipline',
    },
    temperature: {
      axis: 'cool',
      register: 'PICO8-night-blue',
      kelvinHint: '',
      promptWords: 'deep blue night base with hot red and sky blue accents from a locked palette',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'hard pixel grid',
      imperfection: 'Bayer 4x4 dithering as the only texture, optional CRT scanlines 20%',
      promptWords: 'crisp nearest-neighbor pixels with ordered dithering, zero grain',
    },
    referenceAnchors: [
      { term: 'PICO-8 fantasy console palette', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '会强制 16 色实值与低分辨率网格，精细渐变与写实光照会被量化' },
      { term: '8-bit era sprite art', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会倾向生成游戏 UI/血条/精灵母题，非游戏题材需声明画面对象' },
    ],
    lightingScript: {
      keySource: 'no light model: shade ramps within palette',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'shadows drawn as dithered color blocks',
      rim: 'single-pixel highlight dots',
      atmosphere: 'clean',
      contrastRatio: 'palette-step contrast, 2-3 ramps per color',
      promptLine: 'no realistic lighting, form built from two to three palette shade steps with dithered shadows and single-pixel highlights',
    },
    feelLexicon: [
      { feel: '硬边纪律', channel: 'surface', promptPhrase: 'crisp nearest-neighbor pixels with one-pixel selective outlines', avoidWords: ['anti-aliasing', 'soft edges'] },
      { feel: '抖动渐变', channel: 'color', promptPhrase: 'Bayer ordered dithering standing in for every gradient', avoidWords: ['smooth gradients'] },
      { feel: '量化步进', channel: 'composition', promptPhrase: 'tiny sprites on a low-resolution grid with standard 45-degree diagonals', avoidWords: ['subpixel blur', 'high resolution detail'] },
    ],
    negativeDiscipline: [
      { avoid: 'anti-aliased soft edges', insteadSay: 'hard nearest-neighbor pixel edges with zero interpolation', severity: 'hard' },
      { avoid: 'smooth photographic gradients', insteadSay: 'Bayer four by four ordered dithering for all transitions', severity: 'hard' },
      { avoid: 'colors beyond the hardware palette', insteadSay: 'sixteen PICO-8 palette colors only', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：PICO-8 16 色实值、最近邻硬边、Bayer 抖动渐变、1px selout 描边。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the pixel grid, locked palette and dithering unchanged, change only the sprites and scene。',
    design: `# 视觉规范：像素艺术 Pixel Art

## 一、元信息与定位

- 风格 id：pm-pixel-art ｜ 家族：材质工艺 / 游戏机美学 ｜ 年代：8/16-bit 至今 ｜ 地域：复古游戏/幻想机
- 一句话 DNA：每个像素都是一次深思熟虑的决定——限制产生风格。
- 定位叙事：这是 PICO-8 幻想机上的像素艺术。色板锁死在 16 色，像素用最近邻放大零插值，硬边、无抗锯齿。渐变一律用 Bayer 有序抖动，运动整像素步进。它把硬件限制变成美学，讲计算机原理时媒介本身就是课程。
- 适用：计算机原理与算法、游戏史、信息论（量化/采样）、复古科技、数字艺术。
- 不适用：需要高清写实或柔和渐变的镜头。

## 二、参考源流

- 8/16-bit 游戏机硬件限制美学，PICO-8 16 色板，Lospec 色板库。
- 溯源参考：Lospec PICO-8 palette 页面。
- 合法锚点：「pixel art / PICO-8 palette / ordered dithering」技术术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #1D2B53 | PICO-8 dark blue | 深蓝底 | 约 45% |
| 主色 | #FFF1E8 | ivory | 象牙白亮面/文字 | 约 20% |
| 结构 | #29ADFF | sky blue | 天蓝次级 | 约 15% |
| 强调-红 | #FF004D | red | 焦点红 | 合计 ≤20% |
| 强调-绿 | #00E436 | green | 正确/自然绿 | 同上 |

- 硬件调色板纪律：≤16 色，全部取自 PICO-8 实值。
- 每色仅 2-3 明暗阶，高光＝单像素点。

## 四、光线模型

- 模型：色板内明暗阶替代光照。
- 阴影：抖动色块。
- 高光：单像素亮点。
- 调色名：PICO-8 limited palette。

## 五、质感与瑕疵参数

- 主纹理：最近邻硬边像素网格，等级 0。
- 次纹理：Bayer 4×4 有序抖动、可选 CRT 弯曲加扫描线 20%。
- 边缘：1px selective outline，禁抗锯齿。
- 渐变：一律用抖动，禁平滑。
- 做旧：无（可选 CRT 年代感）。

## 六、形状与线条

- 形状：8×8/16×16 网格精灵，45°/26.5° 标准斜线。
- 线条：1px 内收 selout 描边。
- 精灵：小而清晰。
- 负空间：深蓝底大片留白。

## 七、材质媒介宣称

- 媒介宣称：pixel art rendered on a 16-color PICO-8 palette, crisp nearest-neighbor pixels with Bayer ordered dithering, no anti-aliasing。
- 材质隐喻：采样/量化＝像素本身；水流＝palette cycling；数据＝抖动填充。
- 表面：硬边像素，无质感噪。

## 八、构图版式

- 版式：低分辨率网格，精灵居中或平铺。
- 留白：深蓝底留白。
- 视角：正视或 2:1 斜视像素。
- 背景：纯色或抖动色块。

## 九、字体图文

- 标题：缝合像素 Zpix（真实像素字体），拉丁 8px 点阵。
- 正文：Zpix（回退 Noto Sans SC）。
- 图内文字：像素字体可入画，禁抗锯齿。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
pixel art on a strict sixteen-color PICO-8 palette, crisp nearest-neighbor pixels on a low-resolution grid, Bayer four by four ordered dithering for all gradients, one pixel selective outline around sprites, tiny characters with limited two to three shade ramps per color, deep blue background with red green and sky blue accents, retro eight-bit game aesthetic, standard forty-five and twenty-six degree pixel diagonals, no anti-aliasing, no smooth gradients

负面（内联）：no anti-aliasing, no smooth gradients, no subpixel blur, no photorealism, no vector art, no soft edges, no high resolution detail, no more than sixteen colors, no realistic lighting, no watermark

示例·远景：A pixel-art landscape of a retro computer lab on a low-res grid with dithered sky, 后接 styleSuffix
示例·中景：A tiny pixel sprite character next to a glowing floppy disk, 1px outline, 后接 styleSuffix
示例·特写：Extreme close-up of Bayer ordered dithering forming a gradient with no anti-aliasing, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 steps 整像素步进。
- 入场：弹性放大 ent-pop-scale（整像素缩放）、遮罩揭示 ent-mask-reveal（逐行扫入）。
- 强调：冲击抖动 emp-shake（整屏偏移 2px）、关键词强调 txt-keyword-pop。
- 退场：加速滑出 ext-slide-accel（整像素）。
- 转场：硬切 trn-hard-cut、曝光闪切 trn-flash-cut（色板内亮色）。
- 像素人格：8fps 精灵循环，palette cycling 色板循环做水流。

## 复刻钥匙

1. 色板锁死 PICO-8 16 色实值——多一色都算越狱，每色仅 2-3 明暗阶。
2. 最近邻硬边零插值+1px selout 描边，抗锯齿与柔边即穿帮。
3. 一切渐变用 Bayer 4×4 有序抖动，一切运动整像素步进（禁亚像素）。

## 十二、验收清单

1. 是否锁死 PICO-8 等真实硬件色板（≤16 色）。
2. 是否禁抗锯齿、硬边零插值。
3. 渐变是否用 Bayer 抖动（无平滑）。
4. 运动是否整像素步进（无亚像素）。
5. 精灵是否有 1px selout 描边。
6. 斜线是否 45°/26.5° 标准角。
7. 每色是否仅 2-3 明暗阶。
8. 是否用真实像素字体。
9. 动效是否 8fps 精灵循环。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-xray',
    name: 'X 光透视成像',
    nameEn: 'X-ray Radiograph',
    category: '科学影像',
    description: '「看穿」本身就是承诺：半透明密度叠层能同时看到壳与芯、单色青阶密度映射亮度、纯黑灯箱底、片角日期码。诚实到近乎神圣的科学凝视。',
    suitableFor: '人体解剖与医学、安检与无损检测、材料内部结构、古生物化石、仿生机械',
    palette: {
      bg: '#05070A',
      primary: '#D8F4FF',
      secondary: '#28506B',
      accent: ['#6FB7D9', '#F2FBFF'],
    },
    fonts: { display: '思源黑体 Light / IBM Plex Mono', body: '思源黑体 / Noto Sans SC' },
    mood: ['看穿', '诚实', '冷青', '神圣凝视'],
    forbidden: [
      '不透明实心主体（须半透明叠层，同时看到壳与芯）',
      '青色之外的色相（单色青阶，密度＝亮度）',
      '非纯黑或带环境光的背景（黑底须纯黑如灯箱）',
      '写实表面材质与硬投影',
      '暖色调',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '仪器的冷静：power2.out 扫描显影，sine.inOut 亮度脉动，无弹性',
      entranceStyle: '模糊聚焦（ent-blur-focus，扫描线显影）与遮罩揭示（ent-mask-reveal，逐层淡入）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与缩放穿越（trn-zoom-through，旋转体积 CT 感）',
      notes: '扫描线推移显影；透视层逐层淡入（皮→肌→骨）；心跳式亮度脉动 amb-glow-pulse',
    },
    mediumClaim: 'an x-ray radiograph, translucent cyan-white densities on pure black, internal structures visible through outer shells',
    texture: {
      heroTexture: 'translucent density layering, 40-70% see-through',
      secondary: ['soft edge glow 2px', 'film grain'],
      grainLevel: 2,
      grainPromptWord: 'subtle radiographic film grain',
      edgeQuality: 'soft luminous edges',
      agingLevel: 'clean film',
    },
    lighting: {
      model: '负像逻辑自发光——越致密越亮；背景纯黑如灯箱关闭处',
      shadow: '无投影',
      gradeName: 'monochrome cyan radiograph',
    },
    eraArtifacts: ['片角日期码与 L/R 标记', '胶片颗粒 8%'],
    promptKit: {
      styleSuffix:
        'x-ray radiograph aesthetic, translucent luminous cyan-white densities glowing on pure black, layered internal structures visible through outer shells, denser material appearing brighter in negative-image logic, soft two-pixel edge glow, fine radiographic film grain, monospace medical imaging annotations with L and R markers, single cyan tonal scale mapping density to brightness, scientific see-through beauty, no color, no photorealism',
      negativePrompt:
        'no opaque solid subject, no warm colors, no other hues, no realistic surface texture, no hard shadows, no ambient light, no photorealism, no 3D render, no colored background, no glossy highlights, no watermark',
      paletteLine:
        'film-box black (#05070A), bone cyan-white (#D8F4FF), mid density cyan (#6FB7D9), soft-tissue dark cyan (#28506B) and high-density bright core (#F2FBFF)',
      bannedWords: ['opaque', 'warm', 'photorealistic', 'colorful', 'glossy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#05070A',
        '--primary': '#D8F4FF',
        '--accent': '#6FB7D9',
        '--deep': '#28506B',
        '--bright-core': '#F2FBFF',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.4,
    },
    firstImpression: {
      oneLiner: '诚实而神圣，像灯箱上一张能同时看见外壳与骨骼的冷青底片',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'clinical see-through honesty, sacred diagnostic gaze, luminous negative-image calm',
    },
    temperature: {
      axis: 'cool',
      register: 'radiograph-cyan-cold',
      kelvinHint: '',
      promptWords: 'cold single-hue cyan scale glowing out of pure lightbox black',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'translucent film density',
      imperfection: 'radiographic film grain 8%, soft 2px edge glow, corner date code and L/R markers',
      promptWords: 'clean radiographic film with fine grain and soft luminous edges',
    },
    referenceAnchors: [
      { term: 'medical x-ray radiograph', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成骨骼/胸片母题与 PACS 阅片角标，非医学题材需声明透视对象' },
      { term: 'industrial NDT radiography', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '会强化机械内部电路齿轮的嵌套剪影，密度分层逻辑会覆盖表面色彩' },
    ],
    lightingScript: {
      keySource: 'self-luminous densities in negative-image logic',
      direction: 'orthographic, no light direction',
      quality: 'soft',
      fillAndShadow: 'no cast shadows at all, darkness equals low density',
      rim: 'soft 2px luminous edge glow',
      atmosphere: 'clean',
      contrastRatio: 'denser is brighter, pure black backdrop',
      promptLine: 'no external light, structures glow by density on a pure black lightbox with soft edge glow',
    },
    feelLexicon: [
      { feel: '看穿承诺', channel: 'surface', promptPhrase: 'translucent layered densities showing shell and core simultaneously', avoidWords: ['opaque solid subject'] },
      { feel: '密度即亮度', channel: 'light', promptPhrase: 'denser material glowing brighter in a single cyan tonal scale', avoidWords: ['warm colors', 'multicolor'] },
      { feel: '阅片仪式', channel: 'composition', promptPhrase: 'centered subject with monospace date code and L/R markers on pure black', avoidWords: ['busy colored background'] },
    ],
    negativeDiscipline: [
      { avoid: 'opaque solid subjects', insteadSay: 'translucent 40-70% see-through density layers', severity: 'hard' },
      { avoid: 'hues other than cyan', insteadSay: 'single cyan scale mapping density to brightness', severity: 'hard' },
      { avoid: 'ambient light and hard shadows', insteadSay: 'pure black lightbox backdrop with zero cast shadows', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：纯黑灯箱底、单色青阶密度映射、半透明叠层、胶片颗粒+角标。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the radiograph translucency, cyan scale and black background unchanged, change only the subject being imaged。',
    design: `# 视觉规范：X 光透视成像 X-ray Radiograph

## 一、元信息与定位

- 风格 id：pm-xray ｜ 家族：科学影像 / 放射成像 ｜ 年代：医学工业放射 ｜ 地域：医疗/无损检测
- 一句话 DNA：看穿本身就是承诺，诚实到近乎神圣的科学凝视。
- 定位叙事：这是一张 X 光片。所有结构都是半透明的青白色密度叠层，能同时看到外壳和内芯（衣服里的骨骼、机壳里的电路）。越致密越亮，背景是纯黑的灯箱。片角有日期码和 L/R 标记，像 PACS 阅片界面。
- 适用：人体解剖与医学、安检与无损检测、材料内部结构、古生物化石、仿生机械。
- 不适用：需要彩色写实表面或温暖氛围的镜头。

## 二、参考源流

- 医学/工业放射影像；X 光艺术（铅室分段拍摄再拼合）；CT/MRI 同源。
- 溯源参考：X 光摄影艺术家公开作品集。
- 合法锚点：「x-ray radiograph / medical imaging」技术术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #05070A | film-box black | 纯黑片盒底 | 约 58% |
| 主体 | #D8F4FF | bone cyan-white | 骨白青主结构 | 约 20% |
| 结构 | #28506B | soft-tissue dark cyan | 软组织暗青 | 约 12% |
| 强调-中 | #6FB7D9 | mid density cyan | 中密度青 | 合计 ≤10% |
| 强调-亮 | #F2FBFF | high-density bright core | 高密度亮心 | 同上 |

- 单色青阶，密度映射亮度，禁其他色相。
- 黑底必须纯黑如灯箱关闭处。

## 四、光线模型

- 模型：负像逻辑自发光——越致密越亮。
- 背景：纯黑吸光。
- 阴影：无投影。
- 调色名：monochrome cyan radiograph。

## 五、质感与瑕疵参数

- 主纹理：半透明密度叠加（内部透出 40-70%），等级 2。
- 次纹理：边缘辉光 2px、胶片颗粒 8%。
- 叠层：能同时看到壳与芯是本体。
- 标注：片角日期码、L/R 标记。
- 做旧：干净胶片。

## 六、形状与线条

- 形状：真实解剖/机械轮廓的半透明剪影，层层嵌套。
- 线条：无描边；靠密度明暗界定。
- 标注：等宽字读数角标。
- 负空间：纯黑背景占大片。

## 七、材质媒介宣称

- 媒介宣称：an x-ray radiograph, translucent cyan-white densities on pure black, internal structures visible through outer shells。
- 材质隐喻：骨/金属＝高亮密度；软组织＝暗青半透；内部＝透出的嵌套层。
- 表面：无表面材质，只有密度。

## 八、构图版式

- 版式：居中主体，纯黑背景，角标读数。
- 留白：纯黑占 ≥55%。
- 视角：正投影阅片视角。
- 背景：纯黑灯箱。

## 九、字体图文

- 标题：思源黑体 Light（回退 IBM Plex Mono，医疗等宽）。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：等宽读数角标可入画，像 PACS 界面。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
x-ray radiograph aesthetic, translucent luminous cyan-white densities glowing on pure black, layered internal structures visible through outer shells, denser material appearing brighter in negative-image logic, soft two-pixel edge glow, fine radiographic film grain, monospace medical imaging annotations with L and R markers, single cyan tonal scale mapping density to brightness, scientific see-through beauty, no color, no photorealism

负面（内联）：no opaque solid subject, no warm colors, no other hues, no realistic surface texture, no hard shadows, no ambient light, no photorealism, no 3D render, no colored background, no glossy highlights, no watermark

示例·远景：A full radiograph of a machine showing internal gears through its casing on pure black, 后接 styleSuffix
示例·中景：An x-ray of a hand with translucent bones and soft-tissue glow, L marker in the corner, 后接 styleSuffix
示例·特写：Extreme close-up of a translucent skeletal joint with soft edge glow and film grain, 后接 styleSuffix

## 十一、动效人格

- 能量：沉静。签名缓动 power2.out 扫描显影。
- 入场：模糊聚焦 ent-blur-focus（扫描线显影）、遮罩揭示 ent-mask-reveal（逐层淡入）。
- 强调：光晕呼吸 amb-glow-pulse（心跳式亮度脉动）、脉冲缩放 emp-pulse。
- 退场：收缩消失 ext-shrink-fade。
- 转场：失焦叠化 trn-defocus-dissolve、缩放穿越 trn-zoom-through（旋转体积 CT 感）。
- 影像人格：透视层逐层淡入（皮→肌→骨），扫描线推移显影。

## 复刻钥匙

1. 半透明密度叠层是本体：必须同时看到壳与芯（衣服里的骨、机壳里的电路）。
2. 单色青阶+密度映射亮度（越致密越亮），出现第二色相即穿帮。
3. 纯黑灯箱底+2px 边缘辉光+片角日期码 L/R 标记，无投影无环境光。

## 十二、验收清单

1. 是否半透明叠层（能同时看到壳与芯）。
2. 是否单色青阶、密度映射亮度。
3. 黑底是否纯黑如灯箱。
4. 边缘是否有轻微辉光。
5. 是否有胶片颗粒与片角读数。
6. 是否无暖色（全冷青）。
7. 是否无写实表面材质与硬投影。
8. 标注是否等宽医疗字体。
9. 显影是否扫描线/逐层淡入。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-microscopy-fluoro',
    name: '暗场显微荧光',
    nameEn: 'Fluorescence Microscopy',
    category: '科学影像',
    description: '黑丝绒上的霓虹生命体：纯黑视野加加性发光、每结构限一个通道纯色、高斯辉光 halo、极浅景深奶油虚化、比例尺白条。微观世界最惊艳的入口。',
    suitableFor: '细胞生物学、神经科学、微生物、病毒、水中浮游生态',
    palette: {
      bg: '#06080C',
      primary: '#3DFF8C',
      secondary: '#3AA7FF',
      accent: ['#FF4DD8', '#FFE066'],
    },
    fonts: { display: '思源黑体 Light / Inter', body: '思源黑体 / Noto Sans SC' },
    mood: ['微观', '霓虹生命', '加性发光', '惊艳'],
    forbidden: [
      '减色/浊色混合（须加性发光，叠色变亮）',
      '单结构多通道混色（每结构限一个通道纯色）',
      '缺少辉光 halo 或全清晰大景深（须高斯辉光加浅景深奶油虚化）',
      '亮色或白色背景（视野须纯黑吸光）',
      '硬边矢量与写实材质',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '微观的漂游：sine.inOut 布朗漂移，power2.out 焦点游移，柔而缓',
      entranceStyle: '模糊聚焦（ent-blur-focus，焦点游移对上）与弹性放大（ent-pop-scale）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve，换焦平面）与缩放穿越（trn-zoom-through）',
      notes: '布朗运动随机微漂 amb-float-drift；纤毛节律摆动；荧光呼吸式明灭 amb-glow-pulse（bleaching 感）；焦点游移的寻找运镜',
    },
    mediumClaim: 'a fluorescence microscopy image, neon fluorophore-labeled cells glowing on a pure black darkfield with additive color',
    texture: {
      heroTexture: 'gaussian fluorescent bloom halo',
      secondary: ['ultra shallow focal plane creamy bokeh', 'slight chromatic aberration'],
      grainLevel: 1,
      grainPromptWord: 'subtle sensor grain in dark field',
      edgeQuality: 'soft glowing organic membranes',
      agingLevel: 'clean',
    },
    lighting: {
      model: '自发光体系——标本即光源，加性叠加（绿加红＝黄），背景吸光',
      shadow: '无投影',
      gradeName: 'additive fluorescence darkfield',
    },
    eraArtifacts: ['视野圆形暗角', '比例尺 50μm 白条'],
    promptKit: {
      styleSuffix:
        'fluorescence microscopy aesthetic, neon green and magenta fluorophore-labeled cells glowing on a pure black darkfield, gaussian halo bloom around each structure, ultra shallow focal plane with creamy out-of-focus blur, additive color mixing where overlaps brighten, one pure channel color per structure, circular field vignette, thin white scale bar and objective magnification label, bioluminescent microcosm, no opaque flat shapes, no photorealism',
      negativePrompt:
        'no white background, no subtractive muddy colors, no opaque flat shapes, no deep focus sharpness, no photorealism, no hard vector edges, no daylight, no realistic materials, no drop shadows, no warm ambient light, no watermark',
      paletteLine:
        'field black (#06080C), GFP green (#3DFF8C), DAPI blue (#3AA7FF), mCherry magenta (#FF4DD8) and autofluorescence yellow (#FFE066)',
      bannedWords: ['opaque', 'daylight', 'photorealistic', 'muddy', 'flat'],
    },
    rendering: {
      cssVars: {
        '--bg': '#06080C',
        '--primary': '#3DFF8C',
        '--accent': '#FF4DD8',
        '--dapi': '#3AA7FF',
        '--auto-yellow': '#FFE066',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.45,
    },
    firstImpression: {
      oneLiner: '惊艳而幽邃，像黑丝绒上一群自己发光的霓虹生命体在漂浮呼吸',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'contemporary',
      edgeFeel: 'gentle',
      promptWords: 'bioluminescent microcosm awe, darkfield reverence, living neon delicacy',
    },
    temperature: {
      axis: 'cool',
      register: 'fluorophore-neon-cold',
      kelvinHint: '',
      promptWords: 'cold black field lit only by GFP green, DAPI blue and mCherry magenta glow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'glowing gel membrane',
      imperfection: 'gaussian halo bloom 10px, creamy defocus, 1px chromatic aberration, circular vignette',
      promptWords: 'soft fluorescent bloom with creamy shallow-focus blur and subtle sensor grain',
    },
    referenceAnchors: [
      { term: 'fluorescence microscopy with GFP labeling', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成细胞/神经元母题与比例尺角标，非生物题材需声明标记对象' },
      { term: 'darkfield micrography competition style', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会强化圆形视野暗角与艺术化构图，画面被推向微观尺度', },
    ],
    lightingScript: {
      keySource: 'specimen itself as the only light source',
      direction: 'emissive from within, no external direction',
      quality: 'soft',
      fillAndShadow: 'no shadows, pure black absorbs everything outside the glow',
      rim: 'gaussian halo bloom around every structure',
      atmosphere: 'clean',
      contrastRatio: 'extreme, neon on void',
      promptLine: 'self-luminous fluorophore glow with gaussian halos on an absorbing black darkfield, additive where colors overlap',
    },
    feelLexicon: [
      { feel: '加性发光', channel: 'color', promptPhrase: 'additive color mixing where overlapping channels brighten toward yellow', avoidWords: ['subtractive muddy colors'] },
      { feel: '通道纪律', channel: 'color', promptPhrase: 'one pure fluorophore channel color per structure', avoidWords: ['multicolor blended structure'] },
      { feel: '奶油焦外', channel: 'light', promptPhrase: 'ultra shallow focal plane melting into creamy bokeh', avoidWords: ['deep focus sharpness'] },
    ],
    negativeDiscipline: [
      { avoid: 'white or bright background', insteadSay: 'pure black darkfield swallowing all non-glow', severity: 'hard' },
      { avoid: 'muddy subtractive color mixing', insteadSay: 'additive glow where overlaps brighten', severity: 'hard' },
      { avoid: 'deep-focus hard vector shapes', insteadSay: 'soft glowing membranes with halo bloom and creamy defocus', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：纯黑视野+圆形暗角、GFP 绿/DAPI 蓝/mCherry 洋红通道纯色、halo 辉光+浅景深、比例尺白条。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the darkfield glow, channel colors and shallow focus unchanged, change only the labeled structures。',
    design: `# 视觉规范：暗场显微荧光 Fluorescence Microscopy

## 一、元信息与定位

- 风格 id：pm-microscopy-fluoro ｜ 家族：科学影像 / 显微摄影 ｜ 年代：当代 ｜ 地域：荧光标记显微
- 一句话 DNA：黑丝绒上的霓虹生命体。
- 定位叙事：这是一张荧光显微照片。纯黑的视野里，被荧光蛋白标记的细胞结构自己发光：绿的、蓝的、洋红的。发光是加性的（绿加红变亮成黄），每个结构限一个通道纯色。焦平面极浅，焦外化成奶油般的虚化，每个亮点带高斯辉光 halo。角落有 50μm 白色比例尺。它是看不见的世界最惊艳的入口。
- 适用：细胞生物学、神经科学（神经元荧光）、微生物、病毒、水中浮游生态。
- 不适用：需要白底或写实材质的镜头。

## 二、参考源流

- 显微摄影大赛传统；暗场加荧光标记（DAPI 蓝/GFP 绿/mCherry 红的通道伪彩）。
- 溯源参考：显微摄影大赛官网。
- 合法锚点：「fluorescence microscopy / darkfield / GFP」技术术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #06080C | field black | 纯黑视野 | 约 58% |
| 主色 | #3DFF8C | GFP green | GFP 绿标记 | 约 16% |
| 结构 | #3AA7FF | DAPI blue | DAPI 蓝核 | 约 12% |
| 强调-洋红 | #FF4DD8 | mCherry magenta | mCherry 洋红 | 合计 ≤14% |
| 强调-黄 | #FFE066 | autofluorescence yellow | 自发荧光黄 | 同上 |

- 通道纯色全饱和、加性混色（绿加红＝黄）。
- 每结构限一个通道纯色，禁减色浊化。

## 四、光线模型

- 模型：自发光体系——标本即光源。
- 混色：加性叠加，重叠处变亮。
- 背景：吸光纯黑。
- 调色名：additive fluorescence darkfield。

## 五、质感与瑕疵参数

- 主纹理：荧光高斯辉光 halo（核心过曝加 10px halo），等级 1。
- 次纹理：极浅景深奶油虚化、轻微色差 1px。
- 暗角：视野圆形暗角。
- 标注：50μm 白色比例尺、物镜倍率。
- 做旧：干净。

## 六、形状与线条

- 形状：细胞膜圆润有机轮廓、纤毛鞭毛丝状高光、组织分形网络。
- 线条：无描边；靠发光界定。
- 焦点：焦平面外奶油虚化。
- 负空间：纯黑视野大片。

## 七、材质媒介宣称

- 媒介宣称：a fluorescence microscopy image, neon fluorophore-labeled cells glowing on a pure black darkfield with additive color。
- 材质隐喻：细胞器＝纯色通道发光团；结构＝丝状高光；重叠＝加性变亮。
- 表面：无表面，只有发光。

## 八、构图版式

- 版式：纯黑视野居中主体，圆形暗角。
- 留白：纯黑占 ≥55%。
- 视角：显微俯视焦平面。
- 背景：纯黑吸光。

## 九、字体图文

- 标题：思源黑体 Light（回退 Inter，学术无衬线）。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：通道名/倍率/比例尺白字角标可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
fluorescence microscopy aesthetic, neon green and magenta fluorophore-labeled cells glowing on a pure black darkfield, gaussian halo bloom around each structure, ultra shallow focal plane with creamy out-of-focus blur, additive color mixing where overlaps brighten, one pure channel color per structure, circular field vignette, thin white scale bar and objective magnification label, bioluminescent microcosm, no opaque flat shapes, no photorealism

负面（内联）：no white background, no subtractive muddy colors, no opaque flat shapes, no deep focus sharpness, no photorealism, no hard vector edges, no daylight, no realistic materials, no drop shadows, no warm ambient light, no watermark

示例·远景：A field of glowing labeled cells scattered across pure black with a scale bar, 后接 styleSuffix
示例·中景：A single neuron with green GFP body and magenta dendrites glowing with halo bloom, 后接 styleSuffix
示例·特写：Extreme close-up of a cell membrane with additive color overlap and creamy shallow focus, 后接 styleSuffix

## 十一、动效人格

- 能量：沉静。签名缓动 sine.inOut 漂移。
- 入场：模糊聚焦 ent-blur-focus（焦点游移对上）、弹性放大 ent-pop-scale。
- 强调：光晕呼吸 amb-glow-pulse（荧光呼吸式明灭）、脉冲缩放 emp-pulse。
- 保活：漂浮 amb-float-drift（布朗运动随机微漂）。
- 退场：收缩消失 ext-shrink-fade。
- 转场：失焦叠化 trn-defocus-dissolve（换焦平面）、缩放穿越 trn-zoom-through。

## 复刻钥匙

1. 标本即光源：纯黑视野+加性发光（绿加红变亮成黄），减色浊化即穿帮。
2. 每结构限一个通道纯色（GFP 绿/DAPI 蓝/mCherry 洋红），通道纪律不可破。
3. 高斯辉光 halo+极浅景深奶油虚化+圆形暗角+50μm 比例尺白条。

## 十二、验收清单

1. 是否黑底加加性发光（叠色变亮）。
2. 每结构是否限一个通道纯色。
3. 是否有辉光 halo 与浅景深虚化。
4. 背景是否纯黑吸光。
5. 是否有圆形暗角与比例尺白条。
6. 混色是否加性（非浊化减色）。
7. 轮廓是否圆润有机。
8. 是否有轻微色差。
9. 保活是否布朗漂移/荧光明灭。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-light-painting',
    name: '长曝光光绘',
    nameEn: 'Light Painting',
    category: '科学影像',
    description: '把「轨迹」变成实体：一笔连贯的手绘光轨、光核过曝加彩色边缘的双层结构、频闪等距断点、环境 5% 隐约可见。运动、时间、矢量场被光凝固。',
    suitableFor: '运动学与轨迹、波与振动、电磁场线、天体轨道、时间与摄影原理',
    palette: {
      bg: '#050505',
      primary: '#FFFDF5',
      secondary: '#58E8FF',
      accent: ['#FFB347', '#FF5EDB'],
    },
    fonts: { display: '思源黑体 Light / Caveat', body: '思源黑体 / Noto Sans SC' },
    mood: ['轨迹', '时间凝固', '暗室', '矢量场'],
    forbidden: [
      '断裂无手势的机械线（轨迹须一笔连贯有速度感）',
      '无过曝光核的均匀细线（须光核过曝加彩色边缘双层）',
      '纯黑无环境的平面霓虹（环境须 5% 隐约可见）',
      '写实白天场景',
      '硬边矢量图形',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '光的书写：power3.out 光轨生长带拖尾，余辉渐隐，有手势速度',
      entranceStyle: '描边生长（ent-draw-on，光轨实时描绘生长加拖尾）与模糊聚焦（ent-blur-focus）',
      transitionStyle: '曝光闪切（trn-flash-cut，频闪掩护）与失焦叠化（trn-defocus-dissolve）',
      notes: '光轨实时描绘生长加拖尾余辉渐隐（ent-draw-on）；频闪 strobe 分解动作；长曝光堆积出完整图形后定格',
    },
    mediumClaim: 'a long-exposure light painting, glowing hand-drawn light trails in a pitch-dark room with an overexposed core',
    texture: {
      heroTexture: 'silky motion-blur light trail',
      secondary: ['overexposed white core with colored falloff', 'faint 5% ambient scene'],
      grainLevel: 1,
      grainPromptWord: 'faint long-exposure sensor grain',
      edgeQuality: 'soft glowing trail edges',
      agingLevel: 'clean',
    },
    lighting: {
      model: '光即笔画；一次快门＝一次表演，环境仅剩剪影',
      shadow: '无',
      gradeName: 'long-exposure light trail',
    },
    eraArtifacts: ['频闪造成的等距断点', '手持抖动波纹'],
    promptKit: {
      styleSuffix:
        'long-exposure light painting, glowing hand-drawn light trails in a pitch-dark room, continuous one-stroke curves and spirals with a sense of gesture speed, overexposed white core with colored falloff at the edges, warm tungsten orange cyan and magenta light, additive brightening where trails cross, a faint five percent silhouette of the surrounding scene, strobe-chopped motion segments, Gjon Mili light drawing spirit, no daylight, no photorealism',
      negativePrompt:
        'no daylight, no bright scene, no photorealism, no hard vector edges, no flat neon graphics, no broken mechanical lines, no solid fills, no realistic environment lighting, no drop shadows, no pure black flat background, no watermark',
      paletteLine:
        'darkroom black (#050505), light core white (#FFFDF5), tungsten orange (#FFB347), LED cyan (#58E8FF) and magenta light (#FF5EDB)',
      bannedWords: ['daylight', 'photorealistic', 'flat', 'vector', 'solid'],
    },
    rendering: {
      cssVars: {
        '--bg': '#050505',
        '--primary': '#FFFDF5',
        '--accent': '#FFB347',
        '--cyan': '#58E8FF',
        '--magenta': '#FF5EDB',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.5,
    },
    firstImpression: {
      oneLiner: '凝固而炽热，像暗室里一支电灯笔把整段舞蹈写成一条发光的丝绸',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'frozen-time gesture magic, darkroom performance, silky luminous calligraphy',
    },
    temperature: {
      axis: 'mixed',
      register: 'cold-dark-warm-light',
      kelvinHint: '3200K tungsten trails in a cold void',
      promptWords: 'cold near-black room cut by warm tungsten orange, LED cyan and magenta trails',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'silky motion-blur light',
      imperfection: 'strobe-chopped equal segments, handheld wobble ripples, faint sensor grain',
      promptWords: 'silky light trails with overexposed cores, colored falloff and faint long-exposure grain',
    },
    referenceAnchors: [
      { term: 'Gjon Mili light drawing', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '会倾向生成暗室人物剪影+手持灯笔表演的构图，需按题材声明轨迹内容' },
      { term: 'long-exposure light painting photography', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '会把一切运动翻译成连贯光轨并压暗环境至剪影' },
    ],
    lightingScript: {
      keySource: 'the light pen itself, accumulated over one shutter',
      direction: 'along the drawn gesture',
      quality: 'hard',
      fillAndShadow: 'no shadows, ambient scene held at 5% silhouette',
      rim: 'overexposed white core with colored falloff edges',
      atmosphere: 'clean',
      contrastRatio: 'extreme, blazing trails on near-black',
      promptLine: 'pitch-dark room where hand-drawn light trails burn white at the core with colored falloff, scene barely visible at five percent',
    },
    feelLexicon: [
      { feel: '一笔连贯', channel: 'composition', promptPhrase: 'continuous one-stroke curves and spirals with gesture speed', avoidWords: ['broken mechanical lines'] },
      { feel: '双层光轨', channel: 'light', promptPhrase: 'overexposed white core wrapped in colored falloff', avoidWords: ['uniform thin neon line', 'flat neon graphics'] },
      { feel: '频闪读速', channel: 'light', promptPhrase: 'strobe-chopped equal segments making speed readable', avoidWords: ['static solid stroke'] },
    ],
    negativeDiscipline: [
      { avoid: 'broken gestureless mechanical lines', insteadSay: 'one continuous hand-drawn stroke with visible speed', severity: 'hard' },
      { avoid: 'uniform lines without an overexposed core', insteadSay: 'double-layer trail: blown white core plus colored edge falloff', severity: 'hard' },
      { avoid: 'flat neon on pure black', insteadSay: 'a faint five percent silhouette of the real room behind the trails', severity: 'soft' },
    ],
    consistencyRecipe:
      '每图重申不变项：暗室近全黑+5% 环境剪影、光核过曝+彩色边缘双层、一笔连贯手势、频闪等距断点。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the darkroom, trail structure and gesture quality unchanged, change only the drawn trajectory。',
    design: `# 视觉规范：长曝光光绘 Light Painting

## 一、元信息与定位

- 风格 id：pm-light-painting ｜ 家族：科学影像 / 长曝光摄影 ｜ 年代：1949 起 ｜ 地域：光绘摄影
- 一句话 DNA：把轨迹变成实体，运动、时间、矢量场被光凝固。
- 定位叙事：这是一张长曝光光绘照片。在漆黑的房间里，用电灯笔一笔画出连贯的光轨，快门开着把整段表演堆积成一幅图。光轨中心过曝成白，边缘色散渐隐；频闪把连续动作切成等距断点，让速度可读。环境只剩 5% 隐约可见的剪影。它是物理概念可视化的天生媒介。
- 适用：运动学与轨迹、波与振动、电磁场线、天体轨道、时间与摄影原理。
- 不适用：需要白天写实场景的镜头。

## 二、参考源流

- 1949 光之素描（暗室开快门加电灯笔）；现代光绘摄影。
- 溯源参考：LIFE 杂志光绘专题。
- 合法锚点：已故者 Gjon Mili 与「light painting / long exposure」技术术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #050505 | darkroom black | 暗室近全黑 | 约 62% |
| 主色 | #FFFDF5 | light core white | 光轨过曝核 | 约 14% |
| 结构 | #58E8FF | LED cyan | LED 青光轨 | 约 10% |
| 强调-橙 | #FFB347 | tungsten orange | 钨丝暖橙光 | 合计 ≤14% |
| 强调-洋红 | #FF5EDB | magenta light | 洋红光 | 同上 |

- 光色纯净、背景近全黑，冷黑暖光对比。
- 轨迹交叉处加性变亮。

## 四、光线模型

- 模型：光即笔画，一次快门一次表演。
- 环境：仅剩 5% 剪影。
- 阴影：无。
- 调色名：long-exposure light trail。

## 五、质感与瑕疵参数

- 主纹理：光轨运动模糊的丝绸质感，等级 1。
- 次纹理：光核过曝白加边缘色散、环境微弱剪影 5%。
- 双层结构：光核过曝加彩色边缘。
- 频闪：造成等距断点（速度可读）。
- 做旧：干净（可有手持抖动波纹）。

## 六、形状与线条

- 形状：连续不断的手写曲线（一笔画逻辑）、螺旋与李萨如曲线。
- 线条：光轨即线，有手势速度。
- 断点：频闪等距分段。
- 负空间：暗室黑占大片。

## 七、材质媒介宣称

- 媒介宣称：a long-exposure light painting, glowing hand-drawn light trails in a pitch-dark room with an overexposed core。
- 材质隐喻：轨迹/场线＝连续光轨；速度＝频闪断点；时间＝堆积成形。
- 表面：无表面，只有光。

## 八、构图版式

- 版式：暗室中央光轨表演，环境隐约。
- 留白：暗室黑即留白。
- 视角：正对光轨的定机位。
- 背景：近全黑加 5% 环境剪影。

## 九、字体图文

- 标题：思源黑体 Light（回退 Caveat，光绘手写感）。
- 正文：思源黑体（回退 Noto Sans SC），白字沉底不抢光。
- 图内文字：光绘手写标题可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
long-exposure light painting, glowing hand-drawn light trails in a pitch-dark room, continuous one-stroke curves and spirals with a sense of gesture speed, overexposed white core with colored falloff at the edges, warm tungsten orange cyan and magenta light, additive brightening where trails cross, a faint five percent silhouette of the surrounding scene, strobe-chopped motion segments, Gjon Mili light drawing spirit, no daylight, no photorealism

负面（内联）：no daylight, no bright scene, no photorealism, no hard vector edges, no flat neon graphics, no broken mechanical lines, no solid fills, no realistic environment lighting, no drop shadows, no pure black flat background, no watermark

示例·远景：A dark room with a glowing spiral light trail drawn in one continuous stroke, faint silhouette behind, 后接 styleSuffix
示例·中景：A hand drawing an orbit trail with an overexposed core and colored falloff, 后接 styleSuffix
示例·特写：Extreme close-up of strobe-chopped light segments showing readable speed, 后接 styleSuffix

## 十一、动效人格

- 能量：中。签名缓动 power3.out 光轨生长。
- 入场：描边生长 ent-draw-on（光轨实时描绘生长加拖尾）、模糊聚焦 ent-blur-focus。
- 强调：脉冲缩放 emp-pulse、光晕呼吸 amb-glow-pulse。
- 退场：加速滑出 ext-slide-accel（拖尾余辉渐隐）。
- 转场：曝光闪切 trn-flash-cut（频闪掩护）、失焦叠化 trn-defocus-dissolve。
- 光绘人格：频闪 strobe 分解动作，长曝光堆积出完整图形后定格。

## 复刻钥匙

1. 轨迹必须一笔连贯有手势速度感——断裂机械线即穿帮。
2. 双层光轨结构：光核过曝成白+边缘彩色渐隐，交叉处加性变亮。
3. 环境保留 5% 隐约剪影（非纯黑平面霓虹），频闪等距断点让速度可读。

## 十二、验收清单

1. 轨迹是否一笔连贯有手势速度感。
2. 是否光核过曝加彩色边缘的双层结构。
3. 环境是否 5% 隐约可见（非纯黑平面霓虹）。
4. 是否冷黑暖光对比。
5. 交叉处是否加性变亮。
6. 频闪断点是否等距（速度可读）。
7. 是否无写实白天场景。
8. 是否无硬边矢量。
9. 光轨入场是否描绘生长加拖尾。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
  {
    id: 'pm-deep-space',
    name: '深空望远镜影像',
    nameEn: 'Deep-space Telescope',
    category: '科学影像',
    description: '宇宙尺度的崇高：红外波长映射 RGB（短波蓝长波红）、JWST 式六芒衍射星芒、体积棉絮星云、幂律分布星点、电离前沿发光边。人类最贵相机拍下的创世现场。',
    suitableFor: '恒星形成与死亡、系外行星、宇宙学、红外与光谱原理、望远镜工程',
    palette: {
      bg: '#12131F',
      primary: '#F6EFE2',
      secondary: '#2E6E8E',
      accent: ['#E8A33D', '#B4532A'],
    },
    fonts: { display: '思源黑体 Light / Public Sans', body: '思源黑体 / Noto Sans SC' },
    mood: ['崇高', '宇宙尺度', '创世现场', '红外伪彩'],
    forbidden: [
      '无衍射星芒的亮星（亮星须带 JWST 式六芒衍射刺）',
      '违反波长逻辑的星云配色（须短波蓝长波红）',
      '稀疏或等大的星点（须多到过分且大小服从幂律）',
      '人工描边线条与卡通造型',
      '写实地景或日光',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '宇宙的缓慢：power4.inOut 极缓推近，sine.inOut 视差漂移，庄严',
      entranceStyle: '模糊聚焦（ent-blur-focus，星云成形）与遮罩揭示（ent-mask-reveal）',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与元素继承（trn-match-carry，波段切换变色）',
      notes: '极缓慢推近 cam-push-in（Ken Burns 于星云）；多层视差星场 cho-parallax-layers；衍射芒闪烁；波段切换变色演示',
    },
    mediumClaim: 'a James Webb Space Telescope style deep-field image, amber and rust nebula cliffs with six-spike diffraction stars on deep space',
    texture: {
      heroTexture: 'volumetric dust layers, fractal noise multi-octave',
      secondary: ['six-spike diffraction spikes on bright stars', 'power-law star field'],
      grainLevel: 1,
      grainPromptWord: 'subtle sensor banding and star-field grain',
      edgeQuality: 'soft glowing ionization edges, no hard lines',
      agingLevel: 'clean',
    },
    lighting: {
      model: '内部发光的电离前沿（云层边缘亮线）；背景星点自发光，整体 HDR 压缩感',
      shadow: '无',
      gradeName: 'JWST representative-color infrared',
    },
    eraArtifacts: ['轻微色带 banding'],
    promptKit: {
      styleSuffix:
        'James Webb Space Telescope imagery style, towering amber and rust nebula cliffs against deep blue-black space, representative color mapped from infrared filters with short wavelengths blue and long wavelengths red, six-spike diffraction stars on the brightest points, thousands of pinpoint stars with power-law size distribution, volumetric multi-octave dust layers with glowing ionization edges, sublime cosmic scale, subtle banding, NASA release aesthetic, no hard outlines, no photorealistic landscape',
      negativePrompt:
        'no hard outlines, no cartoon shapes, no daylight, no realistic landscape, no visible ground, no four-spike stars, no uniform star sizes, no flat colors, no vector graphics, no lens flare, no watermark',
      paletteLine:
        'deep space (#12131F), dust amber (#E8A33D), ionized rust (#B4532A), gas steel cyan (#2E6E8E) and starlight white (#F6EFE2)',
      bannedWords: ['cartoon', 'daylight', 'photorealistic', 'vector', 'lensflare'],
    },
    rendering: {
      cssVars: {
        '--bg': '#12131F',
        '--primary': '#F6EFE2',
        '--accent': '#E8A33D',
        '--rust': '#B4532A',
        '--gas': '#2E6E8E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.35,
    },
    firstImpression: {
      oneLiner: '崇高而缄默，像人类最贵的相机替我们看了一眼琥珀色的创世现场',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'cosmic sublime awe, NASA release gravitas, creation-site grandeur',
    },
    temperature: {
      axis: 'mixed',
      register: 'cold-void-warm-dust',
      kelvinHint: '',
      promptWords: 'deep blue-black space cradling warm amber and rust nebula cliffs',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'volumetric cotton dust',
      imperfection: 'subtle sensor banding, power-law star grain, HDR-compressed glow',
      promptWords: 'multi-octave volumetric dust layers with subtle banding and pinpoint star grain',
    },
    referenceAnchors: [
      { term: 'James Webb Space Telescope representative color', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会强制六芒衍射星芒与琥珀/锈红星云母题，非天文题材会被推向宇宙尺度' },
      { term: 'NASA deep-field release aesthetic', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会倾向生成滤镜波段角标与官方发布版式感' },
    ],
    lightingScript: {
      keySource: 'self-luminous ionization fronts and stars',
      direction: 'emissive from within the clouds',
      quality: 'soft',
      fillAndShadow: 'no shadows, darkness is unlit dust',
      rim: 'glowing ionization edges rimming every cloud cliff',
      atmosphere: 'hazy',
      contrastRatio: 'HDR-compressed, blazing cores against deep void',
      promptLine: 'nebula cliffs glowing from ionization edges, bright stars carrying six-spike diffraction, all against unlit deep space',
    },
    feelLexicon: [
      { feel: '波长伪彩', channel: 'color', promptPhrase: 'representative color with short wavelengths blue and long wavelengths red', avoidWords: ['arbitrary fantasy colors'] },
      { feel: '六芒星芒', channel: 'light', promptPhrase: 'six-spike diffraction stars on the brightest points', avoidWords: ['four-spike stars', 'lens flare'] },
      { feel: '幂律星场', channel: 'composition', promptPhrase: 'thousands of pinpoint stars with power-law size distribution', avoidWords: ['sparse uniform stars'] },
    ],
    negativeDiscipline: [
      { avoid: 'bright stars without diffraction spikes', insteadSay: 'JWST-style six-spike diffraction on every bright star', severity: 'hard' },
      { avoid: 'nebula colors ignoring wavelength logic', insteadSay: 'short wavelengths mapped blue, long wavelengths red', severity: 'hard' },
      { avoid: 'sparse equal-sized star field', insteadSay: 'overwhelming star count following a power-law size distribution', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深空底+琥珀/锈红/钢青波长伪彩、六芒衍射星芒、幂律星场、电离前沿亮边。同章节图同批生成并冻结 model/size/quality；迭代声明 keep the JWST color mapping, diffraction spikes and star field unchanged, change only the nebula structures。',
    design: `# 视觉规范：深空望远镜影像 Deep-space Telescope

## 一、元信息与定位

- 风格 id：pm-deep-space ｜ 家族：科学影像 / 天文成像 ｜ 年代：当代 ｜ 地域：JWST/Hubble 代表色流程
- 一句话 DNA：宇宙尺度的崇高——人类最贵相机拍下的创世现场。
- 定位叙事：这是一张深空望远镜影像。红外窄带滤镜的灰度图按波长映射成 RGB（短波蓝、长波红），于是尘埃山脉呈琥珀与锈红，气体呈钢青。最亮的星带着 JWST 式的六芒衍射星芒，成千上万颗星点按幂律分布大小。星云是体积棉絮般的多层，边缘有电离前沿的发光亮线。它是宇宙的崇高。
- 适用：恒星形成与死亡、系外行星、宇宙学、红外与光谱原理、望远镜工程。
- 不适用：需要写实地景或日光的镜头。

## 二、参考源流

- JWST/Hubble 的代表色流程——红外窄带按波长序映射 RGB。
- 溯源参考：NASA 关于 Webb 全彩图如何合成的说明。
- 合法锚点：「James Webb Space Telescope / representative color」技术术语。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 | 占比 |
|---|---|---|---|---|
| 背景 | #12131F | deep space | 深空底 | 约 55% |
| 主色 | #F6EFE2 | starlight white | 星光白亮心 | 约 12% |
| 结构 | #2E6E8E | gas steel cyan | 气体钢青 | 约 15% |
| 强调-琥珀 | #E8A33D | dust amber | 尘埃琥珀 | 合计 ≤18% |
| 强调-锈红 | #B4532A | ionized rust | 电离锈红 | 同上 |

- 星云配色遵循波长逻辑：短波蓝、长波红。
- 星点高对比、大小服从幂律，冷底暖云。

## 四、光线模型

- 模型：内部发光的电离前沿（云层边缘亮线）。
- 星点：自发光，整体 HDR 压缩感。
- 阴影：无。
- 调色名：JWST representative-color infrared。

## 五、质感与瑕疵参数

- 主纹理：星云体积棉絮层次（分形噪声多八度），等级 1。
- 次纹理：JWST 六芒加两小刺的衍射星芒、幂律星场。
- 星点：数千 1-2px 星点，亮度幂律分布。
- 科学感：轻微色带 banding。
- 做旧：干净。

## 六、形状与线条

- 形状：无人工线条；云柱、气泡壳、引力透镜弧的自然形态。
- 线条：无描边；信息层用细白框加坐标标注。
- 星芒：亮星必须带六芒衍射刺。
- 负空间：深空底占大片。

## 七、材质媒介宣称

- 媒介宣称：a James Webb Space Telescope style deep-field image, amber and rust nebula cliffs with six-spike diffraction stars on deep space。
- 材质隐喻：尘埃＝体积棉絮云；恒星＝六芒星芒；电离＝云缘亮线；红外＝波长伪彩。
- 表面：无表面，只有体积光。

## 八、构图版式

- 版式：星云山脉主体，深空背景，星点满布。
- 留白：深空底留白，星点点缀。
- 视角：望远镜正对深空。
- 背景：深蓝黑加幂律星场。

## 九、字体图文

- 标题：思源黑体 Light（回退 Public Sans，NASA 风宽字距）。
- 正文：思源黑体（回退 Noto Sans SC）。
- 图内文字：角标注明滤镜波段（如 F335M 式）可入画。

## 十、英文提示词套件

styleSuffix（逐字锁定）：
James Webb Space Telescope imagery style, towering amber and rust nebula cliffs against deep blue-black space, representative color mapped from infrared filters with short wavelengths blue and long wavelengths red, six-spike diffraction stars on the brightest points, thousands of pinpoint stars with power-law size distribution, volumetric multi-octave dust layers with glowing ionization edges, sublime cosmic scale, subtle banding, NASA release aesthetic, no hard outlines, no photorealistic landscape

负面（内联）：no hard outlines, no cartoon shapes, no daylight, no realistic landscape, no visible ground, no four-spike stars, no uniform star sizes, no flat colors, no vector graphics, no lens flare, no watermark

示例·远景：A vast nebula with towering dust cliffs and six-spike stars scattered across deep space, 后接 styleSuffix
示例·中景：A star-forming pillar with glowing ionization edges and a bright six-spike star, 后接 styleSuffix
示例·特写：Extreme close-up of volumetric dust layers with subtle banding and pinpoint stars, 后接 styleSuffix

## 十一、动效人格

- 能量：沉静。签名缓动 power4.inOut 极缓推近。
- 入场：模糊聚焦 ent-blur-focus（星云成形）、遮罩揭示 ent-mask-reveal。
- 镜头：缓推 cam-push-in（Ken Burns 于星云）、三层视差 cho-parallax-layers（多层星场）。
- 强调：光晕呼吸 amb-glow-pulse（衍射芒闪烁）。
- 退场：拉远揭示 cam-pull-back。
- 转场：失焦叠化 trn-defocus-dissolve、元素继承 trn-match-carry（波段切换变色）。

## 复刻钥匙

1. 亮星必须带 JWST 式六芒衍射刺（四芒即穿帮），星点多到过分且幂律分布。
2. 波长逻辑配色：短波蓝长波红——尘埃琥珀锈红、气体钢青，不许乱来。
3. 星云体积棉絮多层+电离前沿发光亮边+轻微 banding 的科学感。

## 十二、验收清单

1. 亮星是否带 JWST 式六芒衍射刺。
2. 星云配色是否遵循短波蓝长波红。
3. 星点是否多到过分且大小服从幂律。
4. 云层边缘是否有电离前沿亮线。
5. 是否无人工描边与卡通造型。
6. 是否无写实地景或日光。
7. 是否有轻微色带 banding 的科学感。
8. 星云是否体积棉絮多层。
9. 推近是否极缓（庄严的慢）。
10. 缩略图列队测试不跳戏。`,
    builtIn: true,
  },
]
