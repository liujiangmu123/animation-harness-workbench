import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 O：摄影拓展流派 10 式（ph- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集O-摄影拓展.md
// promptKit.styleSuffix 逐字取自报告（在世摄影师已按报告纪律以属性词规避、历史工艺名直接使用），为锁定区禁止同义改写；
// design 为 12 章 DESIGN.md：来源考证与参考链接进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格写入代理填充；接线由聚合入口统一处理，本文件不自行注册。

export const PHOTOGRAPHY_EXTENDED_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'ph-daguerreotype-mirror',
    name: '达盖尔银版',
    nameEn: 'Daguerreotype Mirror Plate',
    category: '摄影拓展',
    description:
      '一块会照出你自己的镜面金属板上悬浮着一位 180 年前的人：转个角度影像在正负之间闪烁，锐利得能数清睫毛，全画无颗粒。中性偏冷，庄重、幽灵感，博物馆孤品的仪式气场——唯一的彩色是画师点上的腮红与首饰金。',
    suitableFor: '摄影术诞生与光化学、银与汞的化学反应、19 世纪科学家肖像志、记录与记忆的媒介哲学、光的反射与视角依赖成像',
    palette: {
      bg: '#2B2B30',
      primary: '#C9C9C6',
      secondary: '#8C8C92',
      accent: ['#D9A86C', '#C77E74'],
    },
    fonts: { display: '思源宋体 SemiBold（金属雕版仪式感）', body: '思源宋体 Light' },
    mood: ['庄重', '幽灵感', '孤品仪式', '镜面冷光'],
    forbidden: [
      '禁止出现颗粒与纸纹（影像长在金属上，无颗粒是身份证）',
      '禁止动态抓拍姿势（长曝时代只有端坐的静）',
      '禁止全画面彩色（只许腮红与首饰金两处手工点染）',
      '禁止丢掉镜面反光感（拍平了就退化成普通黑白照）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '银版守灵派：power1.inOut 极缓显影，落位后长时间静持零抖动',
      entranceStyle: '雾中聚焦（ent-blur-focus）影像自镜面雾光里显影浮现 + 遮罩揭示（ent-mask-reveal）椭圆衬框开窗亮相',
      transitionStyle: '落黑换幕（trn-dip-black）如合上丝绒盒 + 失焦溶解（trn-defocus-dissolve）银雾过渡',
      notes: '运镜只许沿中轴极缓推近（cam-push-in）；主体静持用 emp-moving-hold，板缘虹晕以 amb-glow-pulse 微光呼吸；文字以 txt-mask-rise 自衬框内升起；禁手持晃动与快速横摇',
    },
    mediumClaim: 'antique daguerreotype photograph on a mirror-polished silver-plated copper plate',
    texture: {
      heroTexture: '镜面抛光银板反光 3 档（polished silver mirror sheen），影像悬浮于金属表面',
      secondary: ['板缘氧化虹彩晕圈 2 档（edge tarnish halo）', '手工点染腮红与首饰金 1 档（subtle hand-tinting）', '鎏金铜衬框与丝绒盒边'],
      grainLevel: 0,
      grainPromptWord: 'grainless mercury-amalgam image',
      edgeQuality: '超锐无颗粒细节，放大只增不减；影像随视角在正负之间翻转',
      agingLevel: '中度——板缘氧化虹晕、鎏金衬框与丝绒盒的岁月包浆',
    },
    lighting: {
      model: '影室天窗单一柔和日光的长曝静置（single soft daylight from a studio skylight, long-exposure stillness），板面带金属镜面反光',
      shadow: '影调由金属明暗承担，阴影柔和庄重，无戏剧硬影',
      gradeName: 'daguerreotype-mirror-silver',
    },
    eraArtifacts: [
      '板缘氧化虹彩晕圈',
      '鎏金铜衬框与丝绒盒边',
      '手工点染腮红与首饰金',
      '影像随视角正负翻转的镜面闪烁',
    ],
    promptKit: {
      styleSuffix:
        'antique daguerreotype photograph from the 1840s, image formed on a mirror-polished silver-plated copper sheet, hyper-sharp grainless detail, formal frontal portrait pose held perfectly still, monochrome silvery tones shifting between positive and negative with viewing angle, delicate hand-tinted rose color on the cheeks, ornate gilt brass mat and velvet case border, faint tarnish halo around the plate edges, solemn early-photography atmosphere, museum artifact quality, soft studio skylight illumination',
      negativePrompt:
        'no film grain, no paper texture, no casual candid pose, no motion blur, no wide landscape, no saturated colors beyond faint hand-tinting, no modern clothing or objects, no soft dreamy blur, no digital sharpening halos, no text, no watermark',
      paletteLine:
        'Palette: mirror black #2B2B30, silver gray #8C8C92, silver white #C9C9C6, gilt brass #D9A86C, hand-tinted blush #C77E74, tarnish blue #5E6E86',
      bannedWords: ['film grain', 'paper texture', 'candid pose', 'motion blur', 'saturated colors', 'modern clothing'],
    },
    rendering: {
      cssVars: {
        '--bg': '#2B2B30',
        '--primary': '#C9C9C6',
        '--secondary': '#8C8C92',
        '--accent': '#D9A86C',
        '--accent-2': '#C77E74',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.2,
    },
    design: `# DESIGN：达盖尔银版（ph-daguerreotype-mirror）v1.0

## 一、风格宣言

- 第一眼感觉：一块会照出你自己的镜子里悬浮着一位 180 年前的人——转个角度影像在正负之间闪烁，锐利得能数清睫毛。
- 来源考证：1839 年 1 月 7 日法兰西科学院公布、同年 8 月 19 日公开全部工艺——路易·达盖尔（Louis-Jacques-Mandé Daguerre）发明的人类第一个实用摄影术：镀银铜板抛光成镜面，碘蒸气敏化、汞蒸气显影、海波定影，每张都是不可复制的孤品；影像由汞齐微滴构成、完全无颗粒，放大镜下细节只增不减，单色板常由画师手工点染腮红与首饰金。参考：大都会博物馆达盖尔专题 https://www.metmuseum.org/essays/daguerre-1787-1851-and-the-invention-of-photography ；芝加哥艺术学院 Mirrors with Memory https://www.artic.edu/articles/944/mirrors-with-memory-the-magic-of-daguerreotypes
- 一句话 DNA：镜面金属板上悬浮的无颗粒银灰肖像＋手点腮红。
- 温度与性格：中性偏冷｜庄重、幽灵感、博物馆孤品的仪式气场。
- 适用：摄影术诞生与光化学、银与汞的化学反应、19 世纪科学家肖像志、媒介哲学；不适用：动态抓拍叙事与高饱和欢快题材。

## 二、复刻钥匙

1. 镜面金属光泽＋超锐无颗粒细节——影像长在金属上，放大只增不减。
2. 端正长曝姿态＋鎏金椭圆衬框——数十秒曝光只有端坐的静（颈后有头托架固定）。
3. 单色银阶上仅腮红与首饰金两点手工彩。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #2B2B30 | mirror black | 镜黑底 |
| 主色 | #C9C9C6 | silver white | 银白高光 |
| 次色 | #8C8C92 | silver gray | 银灰中调 |
| 强调一 | #D9A86C | gilt brass | 鎏金铜框 |
| 强调二 | #C77E74 | hand-tinted blush | 手工腮红 |

- 规律：全画是银的单色灰阶＋金属镜面光泽；唯一的彩色是画师点上去的腮红与首饰金，以及板缘氧化生出的虹彩晕圈（#5E6E86 边缘氧化蓝晕作辅助）。

## 四、光线模型

- 模型：影室天窗单一柔和日光的长曝静置，板面带金属镜面反光，影像随视角在正负之间翻转。
- 英文描述词：single soft daylight from a studio skylight, long-exposure stillness, specular metal reflections on the plate surface。
- 调色名：daguerreotype-mirror-silver。

## 五、质感与年代伪影

- 镜面金属反光 3 档（polished silver mirror sheen）；边缘氧化晕 2 档（edge tarnish halo）；手工上色 1 档（subtle hand-tinting）；颗粒 0 档——汞齐影像无颗粒。
- 边缘品质：超锐细节放大只增不减；做旧等级：中度——板缘氧化虹晕与鎏金衬框包浆。
- 年代伪影：氧化虹彩晕圈、鎏金铜衬框与丝绒盒边、手点腮红与首饰金、正负翻转的镜面闪烁。

## 六、画幅与构图律

- 画幅：竖幅为主，影像收在椭圆/八角鎏金衬框内。
- 铁律：正面或四分之三胸像居中；人物填满椭圆框；素净幕布背景；道具极少（一本书、一只怀表、一件仪器）。
- 四边被鎏金衬框裁切收拢，画外是丝绒盒的仪式空间。

## 七、图形与材质语言

- 无线条——影像即金属表面的明暗；人物姿态因数十秒长曝而端正僵直。
- 材质隐喻：抛光银镜、鎏金黄铜、丝绒衬里——一切像可以捧在手心的博物馆孤品。

## 八、媒介宣称

- mediumClaim：antique daguerreotype photograph on a mirror-polished silver-plated copper plate。
- 表面处理：镜面金属光泽，禁纸纹与胶片颗粒。

## 九、字体图文

- 标题：思源宋体 SemiBold（金属雕版仪式感）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以衬线居中排版，如展签。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "antique daguerreotype photograph from the 1840s, image formed on a mirror-polished silver-plated copper sheet, hyper-sharp grainless detail, formal frontal portrait pose held perfectly still, monochrome silvery tones shifting between positive and negative with viewing angle, delicate hand-tinted rose color on the cheeks, ornate gilt brass mat and velvet case border, faint tarnish halo around the plate edges, solemn early-photography atmosphere, museum artifact quality, soft studio skylight illumination"
- 负面短语："no film grain, no paper texture, no casual candid pose, no motion blur, no wide landscape, no saturated colors beyond faint hand-tinting, no modern clothing or objects, no soft dreamy blur, no digital sharpening halos, no text, no watermark"
- 色板行："Palette: mirror black #2B2B30, silver gray #8C8C92, silver white #C9C9C6, gilt brass #D9A86C, hand-tinted blush #C77E74, tarnish blue #5E6E86"
- 冲突禁词：film grain / paper texture / candid pose / motion blur / saturated colors / modern clothing。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：银版守灵派——power1.inOut 极缓显影，落位后长时间静持零抖动。
- 入场：ent-blur-focus 自镜面雾光显影、ent-mask-reveal 椭圆衬框开窗；转场：trn-dip-black 合上丝绒盒、trn-defocus-dissolve 银雾过渡。
- 强调：emp-moving-hold 长曝静持、amb-glow-pulse 板缘虹晕微光；运镜只许 cam-push-in 沿中轴极缓推近；文字 txt-mask-rise 自衬框内升起。
- 禁忌：手持晃动、快速横摇、弹性过冲、一切抓拍感运动。

## 十二、禁止项与验收清单

- 禁止颗粒与纸纹；禁止动态抓拍姿势；禁止全画面彩色；禁止丢掉镜面反光感。
- [ ] 1. 影像呈银灰单色，仅腮红与首饰金两处手工彩。
- [ ] 2. 细节超锐无颗粒，放大不出现胶片颗粒或纸纹。
- [ ] 3. 主体端正居中，收在鎏金椭圆衬框内。
- [ ] 4. 板缘可见氧化虹晕，金属镜面光泽在场。
- [ ] 5. 并排缩略图与已验收帧同属一块「会记忆的镜子」。
`,
    builtIn: true,
  },
  {
    id: 'ph-wet-plate-collodion',
    name: '湿版火棉胶',
    nameEn: 'Wet Plate Collodion',
    category: '摄影拓展',
    description:
      '奶油银灰的人像浮在近黑玻璃上，板边一圈药液浇淋的流痕与缺角，眼神亮得吓人、皮肤白得像月光。冷调、手工、缓慢，带炼金术士实验室的气味；蓝敏化学亲手写下调色规则——天空死白、红唇发黑。',
    suitableFor: '感光化学与银盐反应、摄影技术演化史、19 世纪科学远征与战地记录、慢工艺与材料科学、光谱敏感度科普',
    palette: {
      bg: '#16181A',
      primary: '#E4E3D5',
      secondary: '#9FA6A0',
      accent: ['#7A6248', '#3E4A52'],
    },
    fonts: { display: '思源宋体 Medium（古典衬线的庄重）', body: '思源黑体 Light' },
    mood: ['手工', '缓慢', '炼金术', '冷银灰'],
    forbidden: [
      '禁止画面四边干净完整（浇痕、缺角与指印是签名）',
      '禁止彩色（单色银阶+琥珀药渍即全部色域）',
      '禁止运动感（数秒曝光只允许端坐的静）',
      '禁止把肤色天空拍出正常影调（蓝敏化学必须让皮肤发光、天空死白）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '暗房药液派：power1.inOut 缓慢浇布式展开，落位后端坐静持',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如药液自板角浇布铺开 + 雾中聚焦（ent-blur-focus）显影浮现',
      transitionStyle: '遮罩擦拭（trn-wipe-mask）沿浇痕方向换幕 + 落黑（trn-dip-black）如进出暗房',
      notes: '一镜一事、极缓推近（cam-push-in）；主体静持 emp-moving-hold，板面以 amb-breathing 微弱呼吸；禁快速运动与弹跳过冲——数秒曝光的世界只有端坐的静',
    },
    mediumClaim: 'wet plate collodion photograph on glass, hand-poured emulsion',
    texture: {
      heroTexture: '手工浇布火棉胶乳剂 3 档（chemical pour marks and drips），玻璃板上的奶油银灰影像',
      secondary: ['乳剂瑕疵尘点彗星斑 2 档（emulsion flaws, dust spots, comets）', '漩涡状古典镜头焦外 2 档（Petzval swirl bokeh）', '持板指印黑边与缺角'],
      grainLevel: 1,
      grainPromptWord: 'near-grainless silver emulsion on glass',
      edgeQuality: '浅景深漩涡焦外；板缘流痕、缺角与指印是最强的形状语言',
      agingLevel: '重度——药液浇痕、缺角、指印与划痕都是签名',
    },
    lighting: {
      model: '北窗大面积柔光的数秒长曝静置（large soft north-window daylight, several-second exposure stillness），蓝敏乳剂让皮肤发亮、天空死白',
      shadow: '深天鹅绒阴影衰减（deep velvet shadow falloff），四角压黑收拢视线',
      gradeName: 'collodion-cream-glass',
    },
    eraArtifacts: [
      '板缘药液浇淋流痕与琥珀药渍',
      '浇不到的黑缺角与持板指印',
      '乳剂尘点、彗星斑与细划痕',
      '蓝敏偏色：死白天空、发亮浅色眼睛、发黑红唇',
    ],
    promptKit: {
      styleSuffix:
        'wet plate collodion photograph, 1850s-style glass plate image, luminous silvery-cream midtones against deep velvet blacks, shallow depth of field with swirly antique Petzval lens bokeh, chemical pour marks and drips along the plate edges, black uncoated corners, milky ethereal skin tones, blue-sensitive emulsion rendering skies blown white and pale eyes glowing, subtle scratches and emulsion flaws, tintype ambrotype mood, handcrafted darkroom artifact, contemplative stillness, historical scientific portrait aesthetic',
      negativePrompt:
        'no clean digital look, no saturated color, no smooth perfect plate edges, no snapshot candid motion, no modern objects, no high-key bright background, no visible pixels, no HDR, no cheerful sunny tones, no text, no watermark',
      paletteLine:
        'Palette: glass black #16181A, shadow silver #4A4E4E, emulsion silver #9FA6A0, creamy highlight #E4E3D5, amber stain #7A6248, blue-sensitive teal #3E4A52',
      bannedWords: ['clean digital', 'saturated color', 'perfect edges', 'snapshot motion', 'HDR', 'cheerful sunny'],
    },
    rendering: {
      cssVars: {
        '--bg': '#16181A',
        '--primary': '#E4E3D5',
        '--secondary': '#9FA6A0',
        '--accent': '#7A6248',
        '--accent-2': '#3E4A52',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0.35,
    },
    design: `# DESIGN：湿版火棉胶（ph-wet-plate-collodion）v1.0

## 一、风格宣言

- 第一眼感觉：奶油银灰的人像浮在近黑玻璃上，板边一圈药液浇淋的流痕与缺角，眼神亮得吓人、皮肤白得像月光。
- 来源考证：英国人弗雷德里克·斯科特·阿彻（Frederick Scott Archer）1851 年发表于 The Chemist，放弃专利、免费公开，随后三十年统治摄影术：火棉胶（硝化纤维素的乙醚酒精溶液）手工浇布玻璃板、硝酸银槽敏化，必须在药膜未干的几分钟内完成曝光与显影，故名湿版；直接正像变体为玻璃安布罗（ambrotype）与铁板锡版（tintype），当代大画幅艺术家大规模复兴此工艺。参考：Britannica https://www.britannica.com/technology/wet-collodion-process ；英国国家科学与媒体博物馆 https://blog.scienceandmediamuseum.org.uk/photography-a-z-frederick-scott-archer-wet-collodion-process/
- 一句话 DNA：玻璃板奶油银灰人像＋板缘药液浇痕与缺角。
- 温度与性格：冷｜手工、缓慢、炼金术士的实验室气味。
- 适用：感光化学与银盐反应、摄影技术演化史、19 世纪科学远征记录、慢工艺与材料科学、光谱敏感度；不适用：鲜艳彩色与高速动态题材。

## 二、复刻钥匙

1. 奶油银灰窄影调＋近黑玻璃底——影调压在近黑、银灰、奶油三级窄带里。
2. 板缘药液浇痕/缺角/指印的手工物证——四边干净即失格。
3. 蓝敏偏色：白皮肤、白天空、黑红唇＋漩涡焦外（Petzval swirl）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #16181A | glass black | 玻璃板近黑底 |
| 主色 | #E4E3D5 | creamy highlight | 奶油高光 |
| 次色 | #9FA6A0 | emulsion silver | 银乳剂中调 |
| 强调一 | #7A6248 | amber stain | 琥珀药渍 |
| 强调二 | #3E4A52 | blue-sensitive teal | 蓝敏偏青 |

- 规律：影调压在「近黑—银灰—奶油」窄带（#4A4E4E 阴影银灰作辅助）；火棉胶只对蓝紫光敏感——天空必然惨白、蓝眼睛发亮、红唇发黑，这是化学亲手写下的调色规则。

## 四、光线模型

- 模型：北窗大面积柔光的数秒长曝静置；蓝敏乳剂让皮肤如月光般发亮、天空死白。
- 英文描述词：large soft north-window daylight, several-second exposure stillness, luminous pale skin, skies rendered blank white, deep velvet shadow falloff。
- 调色名：collodion-cream-glass。

## 五、质感与年代伪影

- 药液浇痕 3 档（chemical pour marks and drips）；乳剂瑕疵 2 档（emulsion flaws, dust spots, comets）；漩涡焦外 2 档（Petzval swirl bokeh）；颗粒 0-1 档——银乳剂近乎无粒。
- 边缘品质：浅景深漩涡焦外；做旧等级：重度——浇痕、缺角、指印与划痕都是签名。
- 年代伪影：板缘药液流痕与琥珀药渍、浇不到的黑缺角与持板指印、乳剂尘点彗星斑、蓝敏偏色。

## 六、画幅与构图律

- 画幅：正方形或竖长玻璃板画幅。
- 铁律：单人或双人胸像居中、素布背景；静物如标本陈列；四角变黑收拢视线。
- 一切安排都为「几分钟内完成」的工艺服务——道具少、姿态稳、背景素。

## 七、图形与材质语言

- 无线条；大画幅古典镜头的浅景深与漩涡状焦外；板缘是最强的形状语言——缺角、流痕、指印黑边。
- 材质隐喻：湿玻璃、银乳剂、暗房药液——一切像刚从显影槽里提出来还在滴水。

## 八、媒介宣称

- mediumClaim：wet plate collodion photograph on glass, hand-poured emulsion。
- 表面处理：玻璃湿亮与乳剂哑光并存，禁数码干净感与 HDR。

## 九、字体图文

- 标题：思源宋体 Medium（古典衬线的庄重）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以窄幅衬线排版，如藏品标签。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "wet plate collodion photograph, 1850s-style glass plate image, luminous silvery-cream midtones against deep velvet blacks, shallow depth of field with swirly antique Petzval lens bokeh, chemical pour marks and drips along the plate edges, black uncoated corners, milky ethereal skin tones, blue-sensitive emulsion rendering skies blown white and pale eyes glowing, subtle scratches and emulsion flaws, tintype ambrotype mood, handcrafted darkroom artifact, contemplative stillness, historical scientific portrait aesthetic"
- 负面短语："no clean digital look, no saturated color, no smooth perfect plate edges, no snapshot candid motion, no modern objects, no high-key bright background, no visible pixels, no HDR, no cheerful sunny tones, no text, no watermark"
- 色板行："Palette: glass black #16181A, shadow silver #4A4E4E, emulsion silver #9FA6A0, creamy highlight #E4E3D5, amber stain #7A6248, blue-sensitive teal #3E4A52"
- 冲突禁词：clean digital / saturated color / perfect edges / snapshot motion / HDR / cheerful sunny。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：暗房药液派——power1.inOut 缓慢浇布式展开，落位后端坐静持。
- 入场：ent-mask-reveal 如药液自板角浇布铺开、ent-blur-focus 显影浮现；转场：trn-wipe-mask 沿浇痕方向擦拭、trn-dip-black 进出暗房。
- 强调：emp-moving-hold 端坐静持、amb-breathing 板面微弱呼吸；运镜只许 cam-push-in 极缓推近。
- 禁忌：快速运动、弹跳过冲、抓拍感——数秒曝光的世界只有端坐的静。

## 十二、禁止项与验收清单

- 禁止画面四边干净完整；禁止彩色；禁止运动感；禁止把肤色天空拍出正常影调。
- [ ] 1. 影调压在近黑—银灰—奶油窄带，无彩色。
- [ ] 2. 板缘可见浇痕、缺角或指印至少一种。
- [ ] 3. 皮肤发光、天空死白的蓝敏偏色在场。
- [ ] 4. 焦外呈漩涡状，四角压黑收拢。
- [ ] 5. 并排缩略图与已验收帧同属一间「炼金暗房」。
`,
    builtIn: true,
  },
  {
    id: 'ph-autochrome-lumiere',
    name: '奥托克罗姆彩色干版',
    nameEn: 'Autochrome Lumière',
    category: '摄影拓展',
    description:
      '一张会发光的印象派点彩画：凑近看颜色散成无数彩色小米粒，退远看是一个蒙着暖纱的花园下午。暖调、怀旧、柔软，美好年代的最后一个夏天——饱和度压低两成、高光带灯箱般的透光内发光。',
    suitableFor: '加色法与人眼三色视觉、色彩科学史、材料科学（淀粉与染料）、印象派与光学互证、一战前欧洲社会影像志',
    palette: {
      bg: '#E8DFC8',
      primary: '#5C4A3E',
      secondary: '#C9A9A0',
      accent: ['#A8B58F', '#D9C08A'],
    },
    fonts: { display: '方正清刻本悦宋 / 思源宋体（美好年代软衬线）', body: '思源宋体 Light' },
    mood: ['怀旧', '柔软', '美好年代', '粉彩透光'],
    forbidden: [
      '禁止高饱和高锐度（点彩+柔纱是身份证）',
      '禁止把颗粒画成印刷网点或像素（必须是不规则的有机彩点）',
      '禁止冷白光源（永远是暖调午后）',
      '禁止快门抓拍动态（长曝时代的静）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '午后花园派：sine.inOut 慢漂浮，一切动作像长曝里的枝叶轻晃',
      entranceStyle: '雾中聚焦（ent-blur-focus）自点彩雾里显影 + 轻盈上浮（ent-rise）如暖空气托起',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）粉彩雾化换幕 + 色彩接力（trn-color-carry）暖金贯穿',
      notes: '光斑与尘点以 amb-float-drift 缓慢漂移、画面以 amb-breathing 微呼吸；文字 txt-word-by-word 逐词浮现；强调只用 emp-pulse 柔和脉动；禁一切锐利快速动作——长曝时代没有抓拍',
    },
    mediumClaim: 'autochrome lumiere glass plate color transparency, dyed starch-grain mosaic',
    texture: {
      heroTexture: '染色马铃薯淀粉点彩马赛克 3 档（visible dyed potato-starch grain mosaic）',
      secondary: ['透光灯箱内发光 2 档（backlit transparency glow）', '长曝虚边 1 档（gentle motion softness）', '玻璃板缘 1 档'],
      grainLevel: 3,
      grainPromptWord: 'visible dyed starch-grain color mosaic',
      edgeQuality: '一切形状被点彩颗粒轻微打散，枝叶因长曝晃虚溶边',
      agingLevel: '中度——暗部彩色颗粒团结晶、玻璃干版的岁月温润',
    },
    lighting: {
      model: '暖调午后阳光＋长曝柔化（warm afternoon sunlight, long-exposure softness），如灯箱背透的内发光',
      shadow: '无硬影，高光带柔和光晕（gentle bloom in the highlights）',
      gradeName: 'autochrome-pastel-lightbox',
    },
    eraArtifacts: [
      '肉眼可辨的染色淀粉彩点与暗部颗粒团',
      '长曝带来的枝叶晃虚与溶化边缘',
      '玻璃正片的透光灯箱感',
      '低两成饱和的暖纱罩染',
    ],
    promptKit: {
      styleSuffix:
        'early color photograph in autochrome lumiere style, 1907 glass plate transparency, image built from millions of microscopic dyed potato-starch grains, soft pointillist color mosaic like an impressionist painting, muted pastel rose, sage green and slate blue palette with warm golden light, gentle long-exposure blur on leaves and fabric, luminous backlit transparency glow, dreamy belle-epoque garden atmosphere, visible colored grain clusters in the shadows, nostalgic dawn-of-color-photography mood',
      negativePrompt:
        'no sharp digital clarity, no high saturation, no clean smooth gradients, no modern objects or clothing, no strong contrast, no neon colors, no black-and-white, no regular halftone dots or pixels, no candid frozen action, no text, no watermark',
      paletteLine:
        'Palette: rose pink #C9A9A0, starch green #A8B58F, slate blue-gray #8898A8, warm gold #D9C08A, dark umber #5C4A3E, cream #E8DFC8',
      bannedWords: ['sharp clarity', 'high saturation', 'neon', 'halftone dots', 'pixels', 'strong contrast'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E8DFC8',
        '--primary': '#5C4A3E',
        '--secondary': '#C9A9A0',
        '--accent': '#A8B58F',
        '--accent-2': '#D9C08A',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.15,
    },
    design: `# DESIGN：奥托克罗姆彩色干版（ph-autochrome-lumiere）v1.0

## 一、风格宣言

- 第一眼感觉：一张会发光的印象派点彩画——凑近看颜色散成无数彩色小米粒，退远看是一个蒙着暖纱的花园下午。
- 来源考证：卢米埃兄弟 1903 年取得专利、1907 年量产的世界第一个实用彩色摄影工艺：玻璃板上铺一层染成橙红/绿/蓝紫三色的马铃薯淀粉微粒（每平方英寸约 400 万颗、粒径 10-15 微米），间隙填炭黑，其上涂全色银盐乳剂——淀粉粒既是拍摄滤镜又是观看滤镜，加色法成像，成品是需透光观看的玻璃正片；美国国家地理档案馆藏近 1.5 万张奥托克罗姆干版。参考：Wikipedia https://en.wikipedia.org/wiki/Autochrome_Lumi%C3%A8re ；英国国家科学与媒体博物馆 https://blog.scienceandmediamuseum.org.uk/autochromes-the-dawn-of-colour-photography/ ；National Geographic 专题 https://www.nationalgeographic.com/culture/article/150131-pictures-autochrome-color-photography-history-people-culture
- 一句话 DNA：染色淀粉彩点织成的印象派粉彩透光照片。
- 温度与性格：暖｜怀旧、柔软、美好年代（Belle Époque）的最后一个夏天。
- 适用：加色法与三色视觉（RGB 亚像素的直系祖先）、色彩科学史、材料科学、印象派与光学互证、一战前欧洲影像志；不适用：高锐度高饱和的现代题材。

## 二、复刻钥匙

1. 染色淀粉粒的不规则点彩马赛克——凑近必须散成有机彩点，禁网点禁像素。
2. 低饱和粉彩＋暖金透光的灯箱感——高光像从背后点亮。
3. 长曝静态的花园题材与溶化边缘。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #E8DFC8 | cream | 奶油亮部底 |
| 主色 | #5C4A3E | dark umber | 暗褐阴影与文字 |
| 次色 | #C9A9A0 | rose pink | 玫瑰粉主色块 |
| 强调一 | #A8B58F | starch green | 淀粉绿 |
| 强调二 | #D9C08A | warm gold | 暖金高光 |

- 规律：饱和度整体压低两成、像蒙一层暖纱；红绿蓝紫三色淀粉粒在暗部结成可见的彩色颗粒团（#8898A8 蓝紫灰作辅助）；高光因透光观看而带灯箱般的内发光。

## 四、光线模型

- 模型：暖调午后阳光＋长曝柔化，如灯箱背透的内发光，无硬影。
- 英文描述词：warm afternoon sunlight, long-exposure softness, luminous glow as if lit from behind like a lightbox, gentle bloom in the highlights, no hard shadows。
- 调色名：autochrome-pastel-lightbox。

## 五、质感与年代伪影

- 点彩颗粒 3 档（visible dyed potato-starch grain mosaic）；透光内发光 2 档（backlit transparency glow）；长曝虚边 1 档（gentle motion softness）；玻璃板缘 1 档。
- 边缘品质：一切形状被点彩颗粒轻微打散，枝叶因长曝溶边；做旧等级：中度——玻璃干版的岁月温润。
- 年代伪影：暗部彩色颗粒团、长曝晃虚、透光灯箱感、暖纱罩染。

## 六、画幅与构图律

- 画幅：玻璃干版画幅端正，横竖皆宜。
- 铁律：花园/庭院/野餐的中景叙事；人物入环境不做特写（长曝限制）；大量花卉与织物做色彩载体；地平线安稳、构图古典端正。

## 七、图形与材质语言

- 无线条；长曝让枝叶轻微晃虚、边缘溶化；人物姿态闲适静止（野餐、阳伞、花园椅）。
- 材质隐喻：染色淀粉、玻璃、午后花园的织物与花瓣。

## 八、媒介宣称

- mediumClaim：autochrome lumiere glass plate color transparency, dyed starch-grain mosaic。
- 表面处理：透光玻璃正片的柔亮，禁高锐数码感。

## 九、字体图文

- 标题：方正清刻本悦宋 / 思源宋体（美好年代软衬线）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以奶油底衬线排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "early color photograph in autochrome lumiere style, 1907 glass plate transparency, image built from millions of microscopic dyed potato-starch grains, soft pointillist color mosaic like an impressionist painting, muted pastel rose, sage green and slate blue palette with warm golden light, gentle long-exposure blur on leaves and fabric, luminous backlit transparency glow, dreamy belle-epoque garden atmosphere, visible colored grain clusters in the shadows, nostalgic dawn-of-color-photography mood"
- 负面短语："no sharp digital clarity, no high saturation, no clean smooth gradients, no modern objects or clothing, no strong contrast, no neon colors, no black-and-white, no regular halftone dots or pixels, no candid frozen action, no text, no watermark"
- 色板行："Palette: rose pink #C9A9A0, starch green #A8B58F, slate blue-gray #8898A8, warm gold #D9C08A, dark umber #5C4A3E, cream #E8DFC8"
- 冲突禁词：sharp clarity / high saturation / neon / halftone dots / pixels / strong contrast。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：午后花园派——sine.inOut 慢漂浮，一切动作像长曝里的枝叶轻晃。
- 入场：ent-blur-focus 自点彩雾里显影、ent-rise 如暖空气托起；转场：trn-defocus-dissolve 粉彩雾化、trn-color-carry 暖金贯穿。
- 氛围：amb-float-drift 光斑漂移、amb-breathing 画面微呼吸；文字 txt-word-by-word 逐词浮现；强调 emp-pulse 柔和脉动。
- 禁忌：锐利快速动作、抓拍定格——长曝时代没有快门戏。

## 十二、禁止项与验收清单

- 禁止高饱和高锐度；禁止把颗粒画成网点或像素；禁止冷白光源；禁止快门抓拍动态。
- [ ] 1. 凑近可辨不规则有机彩点，非网点非像素。
- [ ] 2. 饱和度低两成、蒙暖纱，光源永远是暖调午后。
- [ ] 3. 高光带灯箱式内发光。
- [ ] 4. 枝叶织物有长曝溶边。
- [ ] 5. 并排缩略图与已验收帧同属「美好年代的下午」。
`,
    builtIn: true,
  },
  {
    id: 'ph-polaroid-sx70',
    name: '宝丽来即显',
    nameEn: 'Polaroid SX-70 Instant',
    category: '摄影拓展',
    description:
      '一张刚从相机里吐出来的白框小方照：下边框显著更宽，颜色柔得像褪了色的记忆，边角带一点显影没走匀的化学晕。暖调、私密、怀旧的快乐一次性——奶油高光、青绿阴影、暖橙肤色的化学三件套。',
    suitableFor: '扩散转印化学与多层药膜工程、偏振光科普、记忆与怀旧心理学、消费科技史、即时满足社会学',
    palette: {
      bg: '#F4F1E8',
      primary: '#3E3A38',
      secondary: '#A8B5A8',
      accent: ['#D9B98C', '#C97F5E'],
    },
    fonts: { display: '思源黑体 Medium（消费电子的圆润亲切）', body: '思源黑体 Light' },
    mood: ['私密', '怀旧', '一次性快乐', '奶油柔彩'],
    forbidden: [
      '禁止去掉白框（白框即身份证，且下边必须更宽）',
      '禁止高反差浓彩（化学柔彩不可锐利）',
      '禁止专业布光感（必须像家人随手一拍）',
      '禁止画幅非正方形',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '吐片显影派：power2.out 一推即出，随后像显影一样缓慢浮现成像',
      entranceStyle: '上升入场（ent-rise）如相纸从机身吐出 + 雾中聚焦（ent-blur-focus）显影渐清晰',
      transitionStyle: '硬切换幕（trn-hard-cut）如换一张照片 + 白闪（trn-flash-cut）闪光灯一击',
      notes: '照片实体感优先：入场可带轻微 emp-overlap-settle 落桌余动；多张摆拍走 cho-stagger-list 错峰散落；文字 txt-typewriter-beat 如底框手写标注；禁滑轨长镜头感——这是随手快照不是电影',
    },
    mediumClaim: 'vintage Polaroid SX-70 integral instant film print with white border frame',
    texture: {
      heroTexture: '一体成像相纸白框实体感（integral instant film, white border frame with wider bottom）',
      secondary: ['边角化学显影晕 2 档（chemical development blooms）', '滚轴条痕 1 档（roller streaks）', '褪色罩染 2 档（warm faded dye cast）'],
      grainLevel: 1,
      grainPromptWord: 'fine dye grain',
      edgeQuality: '中心微锐、边缘渐糊的软焦；白框是画面结构的一部分',
      agingLevel: '轻中度——褪色罩染与边角显影晕的岁月感',
    },
    lighting: {
      model: '机顶闪光或暖调室内窗光（on-camera flash or warm domestic window light），轻微过曝的奶油高光',
      shadow: '低反差、黑位抬起，阴影偏青绿；向白框渐入轻柔暗角',
      gradeName: 'sx70-creamy-instant',
    },
    eraArtifacts: [
      '下宽白框的一体成像相纸边界',
      '边角化学显影晕斑与滚轴条痕',
      '暖黄褪色罩染与抬起的黑位',
      '阴影偏青绿而肤色偏暖橙的化学双色温',
    ],
    promptKit: {
      styleSuffix:
        'vintage Polaroid SX-70 instant photograph, square image inside the iconic white integral film frame with a wider bottom border, soft muted colors with creamy blown highlights, gentle cyan-green shadows and warm faded skin tones, subtle chemical development blooms and roller streaks near the border, slight vignette and low contrast, dreamy 1970s snapshot nostalgia, soft focus glow, casual intimate framing, one-of-a-kind instant print artifact, slightly overexposed warm daylight',
      negativePrompt:
        'no high contrast, no deep saturated colors, no sharp professional lighting, no cinematic color grading, no wide epic landscape, no perfect symmetry, no borderless full-bleed image, no rectangular 16:9 crop, no text, no watermark',
      paletteLine:
        'Palette: paper white #F4F1E8, warm amber cast #D9B98C, sage gray-green #A8B5A8, cyan-gray shadow #7A8E96, ochre skin #C97F5E, deep umber #3E3A38',
      bannedWords: ['high contrast', 'saturated colors', 'professional lighting', 'cinematic grading', 'borderless', '16:9 crop'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4F1E8',
        '--primary': '#3E3A38',
        '--secondary': '#A8B5A8',
        '--accent': '#D9B98C',
        '--accent-2': '#C97F5E',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0.25,
    },
    design: `# DESIGN：宝丽来即显（ph-polaroid-sx70）v1.0

## 一、风格宣言

- 第一眼感觉：一张刚从相机里吐出来的白框小方照，颜色柔得像褪了色的记忆，边角带一点显影没走匀的化学晕。
- 来源考证：埃德温·兰德（Edwin Land）1972 年发布的划时代「绝对一步摄影」系统：17 层化学药膜的一体成像相纸从机身自动吐出、在日光下自行显影（遮光剂先不透明后转透明），显影药包藏在白色边框内——下宽白框方照片从此成为即时摄影的世界符号；画面区为 3.125 英寸见方。参考：Wikipedia https://en.wikipedia.org/wiki/Polaroid_SX-70 ；Camera-wiki 技术条目 https://camera-wiki.org/wiki/Polaroid_SX-70
- 一句话 DNA：下宽白框方照片＋奶油柔彩＋边角化学晕。
- 温度与性格：暖｜私密、怀旧、快乐的一次性——「这一刻全世界只有这一张」。
- 适用：扩散转印化学与药膜工程、偏振光（兰德的另一项发明）、记忆与怀旧心理学、消费科技史；不适用：史诗风光与专业布光大片。

## 二、复刻钥匙

1. 下宽白框方画幅的实体照片感——白框即身份证，下边必须更宽。
2. 奶油高光＋青绿阴影＋暖橙肤色的化学三件套。
3. 边角显影晕与轻微失焦的「未完成感」。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F4F1E8 | paper white | 相纸白框底 |
| 主色 | #3E3A38 | deep umber | 深褐暗部与文字 |
| 次色 | #A8B5A8 | sage gray-green | 灰绿中调 |
| 强调一 | #D9B98C | warm amber cast | 暖黄罩染 |
| 强调二 | #C97F5E | ochre skin | 赭橙肤色 |

- 规律：低反差低饱和、高光奶油化、黑位抬起；阴影偏青绿（#7A8E96 青灰辅助）而肤色偏暖橙的「化学双色温」；白框是画面结构的一部分——下边框显著更宽。

## 四、光线模型

- 模型：机顶闪光或暖调室内窗光，轻微过曝的奶油高光，低反差抬黑位，向白框渐入轻柔暗角。
- 英文描述词：on-camera flash or warm domestic window light, slightly overexposed creamy highlights, low contrast with lifted blacks, gentle vignette。
- 调色名：sx70-creamy-instant。

## 五、质感与年代伪影

- 化学显影晕 2 档（chemical development blooms）；滚轴条痕 1 档（roller streaks）；褪色罩染 2 档（warm faded dye cast）；颗粒 1 档（fine dye grain）。
- 边缘品质：中心微锐、边缘渐糊的软焦；做旧等级：轻中度——显影晕与褪色的岁月感。
- 年代伪影：下宽白框、边角显影晕斑、滚轴条痕、化学双色温。

## 六、画幅与构图律

- 画幅：正方形画面＋下宽白框，绝不可裁成 16:9。
- 铁律：随手平视快照——主体居中微歪、地平线轻斜；室内闪光的亲密距离；单主体填满画面。
- 照片本身常被摆拍成实物：桌面斜放、叠放、木夹晾绳。

## 七、图形与材质语言

- 无线条；方形画幅＋白框的实体边界感；显影晕斑从边角侵入画面。
- 材质隐喻：光面相纸、化学药膜、木夹与晾绳——一张可以捏在手里的记忆。

## 八、媒介宣称

- mediumClaim：vintage Polaroid SX-70 integral instant film print with white border frame。
- 表面处理：相纸光面微反光，禁电影级调色与专业锐度。

## 九、字体图文

- 标题：思源黑体 Medium（消费电子的圆润亲切）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；渲染层可在下宽白框位置做手写体标注。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "vintage Polaroid SX-70 instant photograph, square image inside the iconic white integral film frame with a wider bottom border, soft muted colors with creamy blown highlights, gentle cyan-green shadows and warm faded skin tones, subtle chemical development blooms and roller streaks near the border, slight vignette and low contrast, dreamy 1970s snapshot nostalgia, soft focus glow, casual intimate framing, one-of-a-kind instant print artifact, slightly overexposed warm daylight"
- 负面短语："no high contrast, no deep saturated colors, no sharp professional lighting, no cinematic color grading, no wide epic landscape, no perfect symmetry, no borderless full-bleed image, no rectangular 16:9 crop, no text, no watermark"
- 色板行："Palette: paper white #F4F1E8, warm amber cast #D9B98C, sage gray-green #A8B5A8, cyan-gray shadow #7A8E96, ochre skin #C97F5E, deep umber #3E3A38"
- 冲突禁词：high contrast / saturated colors / professional lighting / cinematic grading / borderless / 16:9 crop。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：吐片显影派——power2.out 一推即出，随后像显影一样缓慢浮现成像。
- 入场：ent-rise 如相纸从机身吐出、ent-blur-focus 显影渐清晰；转场：trn-hard-cut 换一张照片、trn-flash-cut 闪光灯一击。
- 强调：emp-overlap-settle 落桌余动；多张摆拍 cho-stagger-list 错峰散落；文字 txt-typewriter-beat 底框手写标注。
- 禁忌：滑轨长镜头感、专业运镜——这是随手快照不是电影。

## 十二、禁止项与验收清单

- 禁止去掉白框；禁止高反差浓彩；禁止专业布光感；禁止画幅非正方形。
- [ ] 1. 白框在场且下边框显著更宽，画面为正方形。
- [ ] 2. 高光奶油化、黑位抬起，无高反差。
- [ ] 3. 阴影偏青绿、肤色偏暖橙的化学双色温在场。
- [ ] 4. 边角可见显影晕或滚轴条痕。
- [ ] 5. 并排缩略图与已验收帧同属一本「家庭相册」。
`,
    builtIn: true,
  },
  {
    id: 'ph-thermal-ironbow',
    name: '热成像伪彩',
    nameEn: 'Thermal Imaging Ironbow',
    category: '摄影拓展',
    description:
      '一个只有温度、没有表面的世界：人是黑夜里一团发光的橙黄火焰，鼻尖和指尖先冷成紫色。冷底暖心，科学、侦测，黑暗中看见热的微超能力感——颜色是温度的连续单调映射，画角配温标条与十字测温点。',
    suitableFor: '热力学与传热三方式、恒温动物与体温调节、建筑节能与热泄漏诊断、医学测温筛查、蛇与吸血蝠的红外感知、能源审计与气候',
    palette: {
      bg: '#0A0A14',
      primary: '#F2A916',
      secondary: '#8E1E5E',
      accent: ['#D94A20', '#FDF4D0'],
    },
    fonts: { display: 'JetBrains Mono / 思源黑体（仪器 HUD 等宽感）', body: '思源黑体 Light' },
    mood: ['科学', '侦测', '热能可视', '冷黑暖心'],
    forbidden: [
      '禁止颜色不按温度梯度乱放（色彩=数据，跳色即说谎）',
      '禁止出现可见光细节（纹理、印刷图案在热像中不存在）',
      '禁止硬边锐利轮廓（热是扩散的）',
      '禁止同屏混用两套色板',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '仪器扫描派：power2.inOut 匀速扫描推进，数据落点精准无过冲',
      entranceStyle: '雾中聚焦（ent-blur-focus）如热团自冷黑中升温显形 + 绘制入场（ent-draw-on）HUD 框线逐笔画出',
      transitionStyle: '硬切（trn-hard-cut）如切换监测通道 + 数据交接（trn-data-handoff）测温读数贯穿换幕',
      notes: '数字滚动用 dat-number-roll 模拟测温读数、条形增长 dat-bar-grow 做温标条；热源以 amb-glow-pulse 辐射呼吸；十字测温点 emp-accent-pulse 锁定闪烁；禁一切打破温度梯度的彩色装饰动效',
    },
    mediumClaim: 'false-color infrared thermogram, radiometric thermal camera capture',
    texture: {
      heroTexture: '热扩散柔边梯度 3 档（heat-diffusion soft gradients），形体由热梯度定义',
      secondary: ['传感器噪点 1 档（faint sensor noise）', 'HUD 测温层 2 档（temperature scale bar, crosshair, spot readout）', '扫描线 0-1 档'],
      grainLevel: 1,
      grainPromptWord: 'faint sensor noise',
      edgeQuality: '无轮廓线——边缘因热扩散天然柔化；玻璃反射热像、金属低发射率呈假冷',
      agingLevel: 'none（数字仪器画面无做旧）',
    },
    lighting: {
      model: '无可见光——亮度即温度（no visible light, brightness equals temperature），暖体在冷黑环境中自发辐射发光',
      shadow: '无投影、无高光反射，唯玻璃与金属面有热反射',
      gradeName: 'ironbow-thermal-gradient',
    },
    eraArtifacts: [
      '右缘温标条与十字测温点的 HUD 层',
      '微弱传感器噪点',
      '热扩散柔边的无纹理形体',
      '玻璃热反射与金属假冷的材质变形记',
    ],
    promptKit: {
      styleSuffix:
        'thermal imaging camera view, infrared thermography with ironbow false-color palette, temperature mapped from deep black and purple through crimson and orange to glowing yellow-white hotspots, soft heat-diffusion gradients instead of surface texture, faint sensor noise, on-screen temperature scale bar and crosshair reticle, cool dark background with radiating warm subjects, scientific heat-vision aesthetic, energy flow made visible, FLIR-style radiometric measurement overlay',
      negativePrompt:
        'no visible-light color, no surface texture detail, no outlines, no natural skin tones, no cast shadows, no random colors breaking the temperature gradient, no photorealistic daylight scene, no text except HUD readouts, no watermark',
      paletteLine:
        'Palette: cold black #0A0A14, deep violet #3A0E5E, magenta red #8E1E5E, iron orange #D94A20, hot yellow #F2A916, white heat #FDF4D0',
      bannedWords: ['visible-light color', 'surface texture', 'outlines', 'natural skin tones', 'cast shadows', 'daylight scene'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0A0A14',
        '--primary': '#F2A916',
        '--secondary': '#8E1E5E',
        '--accent': '#D94A20',
        '--accent-2': '#FDF4D0',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：热成像伪彩（ph-thermal-ironbow）v1.0

## 一、风格宣言

- 第一眼感觉：一个只有温度、没有表面的世界——人是黑夜里一团发光的橙黄火焰，鼻尖和指尖先冷成紫色。
- 来源考证：热成像（thermography）以微测辐射热计记录物体自身辐射的长波红外（约 8-14 μm），温度数据经伪彩色板映射成像；行业标准色板包括 White Hot（白热灰阶）、Ironbow（铁红：黑—紫—红—橙—黄—白，得名于铁加热的变色序列，是通用诊断首选）与 Rainbow HC（微温差场景）。FLIR 官方色板文档是该视觉语法的权威语法书。参考：FLIR Picking a Thermal Color Palette https://www.flir.com/discover/industrial/picking-a-thermal-color-palette ；FLIR 热像技术参考手册 https://support.flir.com/DSDownload/Assets/T810442-en-US_A4.pdf
- 一句话 DNA：黑紫红橙黄白温度梯度里发光的人形热团。
- 温度与性格：冷底暖心｜科学、侦测、黑暗中看见热的微超能力感。
- 适用：热力学与传热、恒温动物体温调节、建筑热泄漏诊断、医学测温、红外感知生物学、能源审计；不适用：一切依赖可见光纹理与自然肤色的题材。

## 二、复刻钥匙

1. Ironbow 黑紫红橙黄白的单调温度梯度——颜色=温度的连续映射，不许跳色。
2. 热扩散柔边＋冷黑环境的发光体模型——无轮廓线、无投影。
3. 温标条/十字测温点的科学 HUD 语法。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #0A0A14 | cold black | 冷黑环境底 |
| 主色 | #F2A916 | hot yellow | 高温黄主体 |
| 次色 | #8E1E5E | magenta red | 品紫红中温带 |
| 强调一 | #D94A20 | iron orange | 铁红橙 |
| 强调二 | #FDF4D0 | white heat | 白热极值 |

- 规律：颜色=温度的连续单调映射（ironbow 梯度，#3A0E5E 深紫作低温辅助），不允许跳色；环境越冷画面越黑紫，热源沿梯度依次发亮；画角常配温标条与十字测温点。

## 四、光线模型

- 模型：无可见光——亮度即温度；暖体在冷黑环境中自发辐射发光，无投影、无高光反射，唯玻璃与金属面有热反射。
- 英文描述词：no visible light at all, brightness equals temperature, emissive glow model, warm bodies radiate against cold black surroundings。
- 调色名：ironbow-thermal-gradient。

## 五、质感与年代伪影

- 热扩散柔边 3 档（heat-diffusion soft gradients）；传感器噪点 1 档（faint sensor noise）；HUD 测温层 2 档（temperature scale bar, crosshair, spot readout）；扫描线 0-1 档。
- 边缘品质：无轮廓线，边缘因热扩散天然柔化；做旧等级：无——数字仪器画面。
- 伪影语法：玻璃不透热却反射热像、金属低发射率呈「假冷」——材质在热像里的变形记是本风格的趣味彩蛋。

## 六、画幅与构图律

- 画幅：监测仪器画幅，横幅为主。
- 铁律：监测/侦察视角——正对热源的中距平视或俯视；画面配矩形测温框、十字点、右缘温标条。
- 大片冷黑背景衬托发光热主体，构图为「读数服务」。

## 七、图形与材质语言

- 无轮廓线——形体由热梯度定义；HUD 框线、十字与温标条是唯一的硬边图形。
- 材质隐喻：辐射热场、仪器界面、微光传感器噪点。

## 八、媒介宣称

- mediumClaim：false-color infrared thermogram, radiometric thermal camera capture。
- 表面处理：数字热图无表面纹理，禁可见光材质细节。

## 九、字体图文

- 标题：JetBrains Mono / 思源黑体（仪器 HUD 等宽感）；正文：思源黑体 Light。
- 图内文字政策：图像内仅允许 HUD 读数（no text except HUD readouts）；字幕由渲染层以等宽字排版如仪器界面。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "thermal imaging camera view, infrared thermography with ironbow false-color palette, temperature mapped from deep black and purple through crimson and orange to glowing yellow-white hotspots, soft heat-diffusion gradients instead of surface texture, faint sensor noise, on-screen temperature scale bar and crosshair reticle, cool dark background with radiating warm subjects, scientific heat-vision aesthetic, energy flow made visible, FLIR-style radiometric measurement overlay"
- 负面短语："no visible-light color, no surface texture detail, no outlines, no natural skin tones, no cast shadows, no random colors breaking the temperature gradient, no photorealistic daylight scene, no text except HUD readouts, no watermark"
- 色板行："Palette: cold black #0A0A14, deep violet #3A0E5E, magenta red #8E1E5E, iron orange #D94A20, hot yellow #F2A916, white heat #FDF4D0"
- 冲突禁词：visible-light color / surface texture / outlines / natural skin tones / cast shadows / daylight scene。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：仪器扫描派——power2.inOut 匀速扫描推进，数据落点精准无过冲。
- 入场：ent-blur-focus 热团升温显形、ent-draw-on HUD 框线逐笔画出；转场：trn-hard-cut 切换监测通道、trn-data-handoff 测温读数贯穿。
- 数据：dat-number-roll 测温读数滚动、dat-bar-grow 温标条增长；强调：amb-glow-pulse 热源辐射呼吸、emp-accent-pulse 十字锁定闪烁。
- 禁忌：打破温度梯度的彩色装饰动效、硬边图形乱入、双色板混用。

## 十二、禁止项与验收清单

- 禁止颜色不按温度梯度乱放；禁止可见光细节；禁止硬边锐利轮廓；禁止同屏混用两套色板。
- [ ] 1. 全画颜色沿 ironbow 单调梯度分布，无跳色。
- [ ] 2. 形体无轮廓线、边缘热扩散柔化。
- [ ] 3. 温标条或十字测温点 HUD 在场。
- [ ] 4. 无可见光纹理、无自然肤色、无投影。
- [ ] 5. 并排缩略图与已验收帧同属一台「热像仪」。
`,
    builtIn: true,
  },
  {
    id: 'ph-underwater-blue-fade',
    name: '水下蓝界',
    nameEn: 'Underwater Blue Fade',
    category: '摄影拓展',
    description:
      '一整个世界泡在蓝色渐变里：头顶的水面亮成一块碎银，光柱斜插下来，远处的一切都溶进青雾。冷调、失重、静谧，被海水包裹的深呼吸感——颜色是深度的物理函数，焦散光网是唯一的线条。',
    suitableFor: '光的吸收与散射（为什么海是蓝的）、海洋分层与深海生态、浮力与压强、珊瑚礁白化与气候变化、鲸类通讯与声学',
    palette: {
      bg: '#04263E',
      primary: '#9FDCE4',
      secondary: '#1478A0',
      accent: ['#3FB0C4', '#F2FAF8'],
    },
    fonts: { display: '思源黑体 Medium（纪录片般的克制）', body: '思源黑体 Light' },
    mood: ['失重', '静谧', '深呼吸', '蓝色包裹'],
    forbidden: [
      '禁止远处物体保持暖色与清晰（违反水的吸收物理，一眼假）',
      '禁止硬投影（水下光是漫射的）',
      '禁止无悬浮感的干净空气感',
      '禁止把焦散画成规则网格（必须是流动的有机光网）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '中性浮力派：sine.inOut 失重漂浮，一切运动带水的阻尼、无急停',
      entranceStyle: '轻盈上浮（ent-rise）如气泡升起 + 雾中聚焦（ent-blur-focus）自青雾中游近显形',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）如穿过水雾 + 色彩接力（trn-color-carry）蓝色贯穿换幕',
      notes: '全画持续 amb-float-drift 悬浮微粒漂移与 amb-breathing 水体呼吸；焦散光网 amb-glow-pulse 流动闪烁；视差 cho-parallax-layers 分层游动；文字 txt-mask-rise 如气泡浮出；禁快速刚性运动——水会给一切加阻尼',
    },
    mediumClaim: 'underwater photography, wide-angle close-focus dome port capture in open blue water',
    texture: {
      heroTexture: '流动焦散光纹 3 档（dancing caustic light patterns），在沙底与生物背上游走',
      secondary: ['悬浮微粒海雪 2 档（suspended particles, marine snow）', '水雾消色 3 档（blue haze distance fade）', '体积光柱 2 档（god rays from the surface）'],
      grainLevel: 1,
      grainPromptWord: 'fine suspended particle haze',
      edgeQuality: '无直线的世界——一切边缘被散射柔化，距离越远越溶进青雾',
      agingLevel: 'none（自然介质本身即质感）',
    },
    lighting: {
      model: '阳光自波动水面滤下的体积光柱（sunlight filtering down from the rippling surface, volumetric god rays），亮水面是唯一光源',
      shadow: '无硬投影——水下光全漫射；红光随深度指数衰减，暖色只许出现在近摄闪光圈内',
      gradeName: 'underwater-depth-blue',
    },
    eraArtifacts: [
      '水面焦散光网在沙底流动',
      '悬浮微粒与海雪捕光',
      '垂直上升的气泡串虚线',
      '距离青雾消色的介质衰减',
    ],
    promptKit: {
      styleSuffix:
        'underwater photography in open blue water, sunlight rays refracting down from the rippling surface, caustic light patterns dancing on the seafloor, color fading with depth as red disappears into a cyan and deep blue gradient, suspended particles catching the light, a diver or sea creature silhouetted against the bright surface, soft blue haze compressing distance, wide-angle close-focus dome port perspective, serene weightless ocean atmosphere, marine documentary realism',
      negativePrompt:
        'no red or warm tones beyond close strobe range, no crisp sharp far distance, no dry land elements, no hard cast shadows, no clear-air transparency, no oversaturated tropical postcard colors, no murky brown water, no text, no watermark',
      paletteLine:
        'Palette: abyss navy #04263E, deep water blue #0A4A6E, mid cyan-blue #1478A0, shallow teal #3FB0C4, near-surface aqua #9FDCE4, caustic white #F2FAF8',
      bannedWords: ['warm tones', 'sharp far distance', 'dry land', 'hard shadows', 'clear air', 'postcard colors'],
    },
    rendering: {
      cssVars: {
        '--bg': '#04263E',
        '--primary': '#9FDCE4',
        '--secondary': '#1478A0',
        '--accent': '#3FB0C4',
        '--accent-2': '#F2FAF8',
      },
      grainOverlayOpacity: 0.03,
      halftone: false,
      vignette: 0.2,
    },
    design: `# DESIGN：水下蓝界（ph-underwater-blue-fade）v1.0

## 一、风格宣言

- 第一眼感觉：一整个世界泡在蓝色渐变里，头顶的水面亮成一块碎银，光柱斜插下来，远处的一切都溶进青雾。
- 来源考证：水下摄影的视觉语法由水的选择性吸收物理决定：红光在 3-5 米内被吸收殆尽、橙光 10 米消失、黄光 20 米消失，10 米以深的世界只剩蓝绿单色；悬浮微粒把闪光灯反射成雪点（backscatter）、水面波纹把阳光折射成舞动的焦散光网（caustics）——这些物理量共同构成所有水下影像的「化学调色师」。参考：TheSea.org 水下摄影指南 https://thesea.org/underwater-photography/ ；Empirical Imaging 科研水下影像知识库 https://www.empiricalimaging.com/knowledge-base/underwater-photography/
- 一句话 DNA：蓝色渐变消色＋焦散光网＋斜插光柱。
- 温度与性格：冷｜失重、静谧、被海水包裹的深呼吸感。
- 适用：光的吸收与散射、海洋分层与深海生态、浮力与压强、珊瑚礁白化、鲸类声学；不适用：需要暖色远景与干燥空气感的题材。

## 二、复刻钥匙

1. 深度蓝移渐变＋距离青雾消色——颜色是深度的物理函数。
2. 水面焦散光网与斜插体积光柱——焦散是唯一的「线条」。
3. 仰拍剪影贴亮水面＋悬浮微粒。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #04263E | abyss navy | 深渊蓝黑底 |
| 主色 | #9FDCE4 | near-surface aqua | 近面水绿亮部 |
| 次色 | #1478A0 | mid cyan-blue | 中层青蓝 |
| 强调一 | #3FB0C4 | shallow teal | 浅水青 |
| 强调二 | #F2FAF8 | caustic white | 焦散亮白 |

- 规律：颜色=深度的单调蓝移渐变（#0A4A6E 深水蓝作辅助）；暖色只允许出现在近摄闪光圈内（人工补光还原）或整体缺席；距离越远越青越灰（介质消色）。

## 四、光线模型

- 模型：阳光自波动水面滤下的体积光柱，亮水面是唯一光源；红光随深度与距离指数衰减；可选近景闪光暖色口袋。
- 英文描述词：sunlight filtering down from the rippling surface, volumetric god rays, exponential red-to-blue color falloff, optional strobe-lit warm foreground pocket。
- 调色名：underwater-depth-blue。

## 五、质感与年代伪影

- 焦散光纹 3 档（dancing caustic light patterns）；悬浮微粒 2 档（suspended particles, marine snow）；水雾消色 3 档（blue haze distance fade）；体积光柱 2 档（god rays）。
- 边缘品质：无直线的世界，一切边缘被散射柔化；做旧等级：无——自然介质本身即质感。
- 介质伪影：焦散光网流动、海雪捕光、气泡串垂直虚线、距离青雾。

## 六、画幅与构图律

- 画幅：横幅为主的纪录片视野。
- 铁律：仰拍向光——主体剪影衬亮水面；广角近摄（贴近以减少水雾）；对角光柱做画面骨架。
- 上亮下暗的垂直明度梯度；留出大片蓝色负空间「呼吸」。

## 七、图形与材质语言

- 无直线；焦散光网是唯一的线条，在沙底与生物背上流动；气泡串成垂直虚线上升；生物剪影贴亮水面构成负空间图形。
- 材质隐喻：水体、光、悬浮物——介质即材质。

## 八、媒介宣称

- mediumClaim：underwater photography, wide-angle close-focus dome port capture in open blue water。
- 表面处理：漫射水光的柔亮，禁干燥空气感与硬反射。

## 九、字体图文

- 标题：思源黑体 Medium（纪录片般的克制）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以浅水青细字排版，如潜水记录仪。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "underwater photography in open blue water, sunlight rays refracting down from the rippling surface, caustic light patterns dancing on the seafloor, color fading with depth as red disappears into a cyan and deep blue gradient, suspended particles catching the light, a diver or sea creature silhouetted against the bright surface, soft blue haze compressing distance, wide-angle close-focus dome port perspective, serene weightless ocean atmosphere, marine documentary realism"
- 负面短语："no red or warm tones beyond close strobe range, no crisp sharp far distance, no dry land elements, no hard cast shadows, no clear-air transparency, no oversaturated tropical postcard colors, no murky brown water, no text, no watermark"
- 色板行："Palette: abyss navy #04263E, deep water blue #0A4A6E, mid cyan-blue #1478A0, shallow teal #3FB0C4, near-surface aqua #9FDCE4, caustic white #F2FAF8"
- 冲突禁词：warm tones / sharp far distance / dry land / hard shadows / clear air / postcard colors。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：中性浮力派——sine.inOut 失重漂浮，一切运动带水的阻尼、无急停。
- 入场：ent-rise 如气泡升起、ent-blur-focus 自青雾中游近显形；转场：trn-defocus-dissolve 穿过水雾、trn-color-carry 蓝色贯穿。
- 氛围：amb-float-drift 悬浮微粒漂移、amb-breathing 水体呼吸、amb-glow-pulse 焦散流动；分层 cho-parallax-layers 游动视差；文字 txt-mask-rise 气泡浮出。
- 禁忌：快速刚性运动、急停急转——水会给一切加阻尼。

## 十二、禁止项与验收清单

- 禁止远处物体保持暖色与清晰；禁止硬投影；禁止无悬浮感的干净空气感；禁止把焦散画成规则网格。
- [ ] 1. 颜色沿深度呈蓝移渐变，远处溶进青雾。
- [ ] 2. 焦散光网为流动有机形，非规则网格。
- [ ] 3. 悬浮微粒或海雪在场，无干净空气感。
- [ ] 4. 无硬投影；暖色只出现在近摄闪光圈内或缺席。
- [ ] 5. 并排缩略图与已验收帧同属一片「蓝色深呼吸」。
`,
    builtIn: true,
  },
  {
    id: 'ph-macro-dewdrop',
    name: '微距水滴',
    nameEn: 'Macro Dewdrop World',
    category: '摄影拓展',
    description:
      '一颗露珠里倒挂着一朵完整的花：原来草叶上藏着一整个玻璃球宇宙，背景融成奶油色的光斑海。暖调、清晨、俯身屏息的显微惊奇——清晰带薄如纸仅 1-3 毫米，露珠是倒像微透镜。',
    suitableFor: '光的折射与透镜成像、表面张力与浸润现象、昆虫复眼与仿生学、植物蒸腾与露的形成、微观生态系统',
    palette: {
      bg: '#D8EDC0',
      primary: '#3A5548',
      secondary: '#8FC24A',
      accent: ['#E8A83E', '#F6FBF2'],
    },
    fonts: { display: '思源黑体 Medium（自然志的清新圆润）', body: '思源黑体 Light' },
    mood: ['清晨', '显微惊奇', '屏息', '奶油焦外'],
    forbidden: [
      '禁止全画面清晰（毫米级浅景深是身份证）',
      '禁止珠内影像正立（折射物理要求倒立）',
      '禁止实验室感（这是野外自然光摄影）',
      '禁止背景出现可辨认实景（焦外必须溶成色雾）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '屏息俯身派：sine.out 极轻落定，动作幅度毫米级、如怕惊动露珠',
      entranceStyle: '雾中聚焦（ent-blur-focus）焦平面滑入清晰带 + 轻盈上浮（ent-rise）如晨雾托起',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）焦外色雾换幕 + 推焦转场（cam-push-focus）清晰带滑向新主体',
      notes: '焦点是唯一的运镜语言：cam-push-focus 沿清晰带推移；光斑 amb-float-drift 缓慢漂浮、露珠高光 amb-glow-pulse 闪烁；强调 emp-pulse 轻脉动；禁大幅位移与快速平移——毫米世界经不起晃动',
    },
    mediumClaim: 'extreme macro photography, 1:1 magnification natural-light close-up',
    texture: {
      heroTexture: '奶油焦外虚化 3 档（creamy bokeh melt），背景纯为焦外色雾',
      secondary: ['露珠折射 3 档（droplet lens refraction with inverted image inside）', '逆光透叶 2 档（backlit translucent leaf veins）', '闪烁光斑 2 档（sparkling bokeh highlights）'],
      grainLevel: 0,
      grainPromptWord: 'clean natural-light macro detail',
      edgeQuality: '清晰带薄如纸（1-3 毫米），其余溶入奶油色雾',
      agingLevel: 'none（清晨露水的崭新世界）',
    },
    lighting: {
      model: '低角度金色日出逆光（low golden sunrise backlight），叶片与虫翅透光发亮，水珠带镜面小太阳',
      shadow: '开阔天光柔和补阴，无硬影',
      gradeName: 'dewdrop-morning-glow',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'extreme macro photography, 1:1 close-up of a dew-covered blade of grass at sunrise, a single water droplet acting as a tiny lens refracting an inverted flower inside, razor-thin depth of field melting into creamy green bokeh, sparkling out-of-focus highlights, delicate insect compound-eye detail, backlit translucent leaf veins, fresh morning palette of vivid greens with one warm amber accent, natural-light nature close-up, quiet miniature world of wonder',
      negativePrompt:
        'no deep depth of field, no wide environmental context, no harsh midday light, no fluorescent neon colors, no laboratory background, no scale bars or clinical framing, no human elements, no dirt or clutter in the bokeh, no text, no watermark',
      paletteLine:
        'Palette: leaf green #4A7A2E, bud yellow-green #8FC24A, bokeh pale green #D8EDC0, droplet white #F6FBF2, moss shadow #3A5548, amber accent #E8A83E',
      bannedWords: ['deep depth of field', 'wide context', 'harsh midday', 'laboratory', 'scale bars', 'clinical framing'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D8EDC0',
        '--primary': '#3A5548',
        '--secondary': '#8FC24A',
        '--accent': '#E8A83E',
        '--accent-2': '#F6FBF2',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.15,
    },
    design: `# DESIGN：微距水滴（ph-macro-dewdrop）v1.0

## 一、风格宣言

- 第一眼感觉：一颗露珠里倒挂着一朵完整的花——原来草叶上藏着一整个玻璃球宇宙，背景融成奶油色的光斑海。
- 来源考证：微距摄影指 1:1 及以上放大率的可见光近摄——传感器上的像与实物等大。语法由光学物理决定：1:1 时景深仅数毫米、背景融成奶油焦外；清晨逆光下露珠成为「微型透镜」，把身后的花朵倒立成像于珠内；昆虫复眼的六角密铺、背光叶脉是经典母题；对焦堆栈（focus stacking）是扩展景深的标准工艺。参考：Digital Photography School 露珠微距教程 https://digital-photography-school.com/macro-dewdrop-photography/ ；Icon Photography School 微距完全指南 https://photographyicon.com/macro-photography/
- 一句话 DNA：露珠里倒挂一朵花＋奶油焦外光斑海。
- 温度与性格：暖｜清晨、露水、俯身屏息的显微惊奇。
- 适用：光的折射与透镜成像、表面张力、复眼仿生学、蒸腾与露的形成、微观生态；不适用：宏大环境叙事与实验室语境。

## 二、复刻钥匙

1. 1-3 毫米清晰带＋奶油焦外色雾——背景占画面六成以上且必须溶成色雾。
2. 露珠=倒像微透镜——珠内影像上下颠倒是光学铁律。
3. 清晨逆光的透叶光与闪烁光斑。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #D8EDC0 | bokeh pale green | 焦外浅绿色雾 |
| 主色 | #3A5548 | moss shadow | 暗部苔绿与文字 |
| 次色 | #8FC24A | bud yellow-green | 嫩芽黄绿 |
| 强调一 | #E8A83E | amber accent | 琥珀点缀（复眼/花蕊） |
| 强调二 | #F6FBF2 | droplet white | 露珠高光白 |

- 规律：一屏一个绿色系（#4A7A2E 叶绿主调作辅助）＋一个暖点缀色；背景纯为焦外色雾（占画面六成以上）；高光是露珠上的镜面小太阳。

## 四、光线模型

- 模型：低角度金色日出逆光，叶片与虫翅透光发亮，水珠带镜面微高光，开阔天光柔和补阴。
- 英文描述词：low golden sunrise backlight, translucent glow through leaves and insect wings, specular micro-highlights on water spheres, soft diffused fill。
- 调色名：dewdrop-morning-glow。

## 五、质感与年代伪影

- 焦外奶油虚化 3 档（creamy bokeh melt）；露珠折射 3 档（droplet lens refraction with inverted image inside）；逆光透叶 2 档（backlit translucent leaf veins）；闪烁光斑 2 档（sparkling bokeh highlights）。
- 边缘品质：清晰带薄如纸（1-3 毫米），其余溶入色雾；做旧等级：无——清晨露水的崭新世界。
- 年代伪影：无（自然光野外摄影，唯一「伪影」是光学焦外本身）。

## 六、画幅与构图律

- 画幅：横竖皆宜，主体贴三分线。
- 铁律：清晰带对齐主体「眼睛」（昆虫近眼/珠内倒像）；平行于叶片的低机位侧视。
- 负空间是彩色光雾而非实景；其余一切交给焦外。

## 七、图形与材质语言

- 叶脉与草叶边缘是仅有的「线」；球形露珠是绝对主角形；复眼六角密铺、蛛网悬珠串是几何母题。
- 材质隐喻：水的球面、叶的透光膜、晨光的金纱。

## 八、媒介宣称

- mediumClaim：extreme macro photography, 1:1 magnification natural-light close-up。
- 表面处理：水珠镜面微高光＋叶面哑光，禁实验室灯箱感。

## 九、字体图文

- 标题：思源黑体 Medium（自然志的清新圆润）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以苔绿细字排版，如自然观察手记。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "extreme macro photography, 1:1 close-up of a dew-covered blade of grass at sunrise, a single water droplet acting as a tiny lens refracting an inverted flower inside, razor-thin depth of field melting into creamy green bokeh, sparkling out-of-focus highlights, delicate insect compound-eye detail, backlit translucent leaf veins, fresh morning palette of vivid greens with one warm amber accent, natural-light nature close-up, quiet miniature world of wonder"
- 负面短语："no deep depth of field, no wide environmental context, no harsh midday light, no fluorescent neon colors, no laboratory background, no scale bars or clinical framing, no human elements, no dirt or clutter in the bokeh, no text, no watermark"
- 色板行："Palette: leaf green #4A7A2E, bud yellow-green #8FC24A, bokeh pale green #D8EDC0, droplet white #F6FBF2, moss shadow #3A5548, amber accent #E8A83E"
- 冲突禁词：deep depth of field / wide context / harsh midday / laboratory / scale bars / clinical framing。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：屏息俯身派——sine.out 极轻落定，动作幅度毫米级、如怕惊动露珠。
- 入场：ent-blur-focus 焦平面滑入清晰带、ent-rise 晨雾托起；转场：trn-defocus-dissolve 焦外色雾换幕、cam-push-focus 清晰带滑向新主体。
- 氛围：amb-float-drift 光斑漂浮、amb-glow-pulse 露珠高光闪烁；强调 emp-pulse 轻脉动。
- 禁忌：大幅位移、快速平移、深景深全清晰——毫米世界经不起晃动。

## 十二、禁止项与验收清单

- 禁止全画面清晰；禁止珠内影像正立；禁止实验室感；禁止背景出现可辨认实景。
- [ ] 1. 清晰带毫米级，背景溶成奶油色雾占六成以上。
- [ ] 2. 露珠内影像上下颠倒。
- [ ] 3. 逆光透叶或闪烁光斑至少一项在场。
- [ ] 4. 无比例尺、无实验室元素、无人类痕迹。
- [ ] 5. 并排缩略图与已验收帧同属一个「露珠宇宙」。
`,
    builtIn: true,
  },
  {
    id: 'ph-nadir-drone-abstract',
    name: '无人机正俯抽象',
    nameEn: 'Nadir Drone Abstract',
    category: '摄影拓展',
    description:
      '这是照片还是色块拼贴画？玫红、锈橙、青绿的矩形色域被细细的田埂线缝在一起，一辆小卡车暴露了真实比例。中性、上帝视角的冷静＋色彩的意外狂欢——严格 90° 垂直正俯、无地平线、无透视，大地纹理即画面全部。',
    suitableFor: '农业与粮食系统、盐与嗜盐微生物、土地利用与人类世、几何与测绘学、水资源管理、从图案读懂人类活动',
    palette: {
      bg: '#D9CDB4',
      primary: '#2E4A5E',
      secondary: '#C4536A',
      accent: ['#E08E5E', '#3E8E8A'],
    },
    fonts: { display: '思源黑体 Bold（地图注记的工程精度）', body: '思源黑体 Light' },
    mood: ['上帝视角', '冷静', '色块狂欢', '平面构成'],
    forbidden: [
      '禁止出现地平线与天空（一出现即从抽象画跌回风景照）',
      '禁止斜俯视角（必须 90° 正俯）',
      '禁止移轴模糊（与 pm-tilt-shift 划清界限）',
      '禁止色块无来由（颜色须呈现盐度/作物/水深的自然梯度逻辑）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '测绘扫描派：power2.inOut 匀速平移巡田，方向横平竖直、落位精准',
      entranceStyle: '遮罩揭示（ent-mask-reveal）色块沿田埂线逐格亮起 + 方向滑入（ent-slide-fade）如航线进入',
      transitionStyle: '整屏平移换幕（trn-world-pan）沿航线滑向下一片田 + 推移换幕（trn-push）色块推挤',
      notes: '运镜只许两种——贴图平移（cam-pan）与垂直拉升（cam-pull-back）揭示更大图案；色块群组入场走 cho-stagger-cascade 波次亮起；地图落点 dat-map-plot 标记比例尺彩蛋；禁一切透视旋转与倾斜——正俯平面不许被打破',
    },
    mediumClaim: 'fine-art aerial photograph, orthographic nadir drone capture',
    texture: {
      heroTexture: '色域内有机蒸发渐变 2 档（organic evaporation gradients within each block）',
      secondary: ['地表细颗粒 1 档（fine soil texture）', '比例尺彩蛋 1 档（tiny vehicle or shed for scale）', '沙色堤埂与道路的工程细直线'],
      grainLevel: 1,
      grainPromptWord: 'fine soil texture',
      edgeQuality: '色块边线极细笔直（工程精度），块内渐变有机',
      agingLevel: 'none（当代航拍的干净锐利）',
    },
    lighting: {
      model: '正午均匀顶光的无影平面照明（high-noon even daylight, shadowless flat illumination），或低角度长影仅作图形点缀',
      shadow: '默认无影；低日角时长影只作图形线条使用',
      gradeName: 'nadir-flat-mapcolor',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'top-down aerial photograph taken straight down from high altitude, nadir drone view of land patterns, colorful salt evaporation ponds and farmland plots forming abstract geometric color fields, thin dirt roads and levees drawing clean lines between blocks, flat map-like perspective with no horizon, painterly abstraction of a human-shaped landscape, vivid rose, rust orange, teal and sand color blocks with organic gradients inside each field, a tiny vehicle for scale, crisp even daylight, fine-art aerial abstraction',
      negativePrompt:
        'no horizon line, no oblique perspective, no sky, no tilt-shift miniature blur, no 3D depth cues, no people in close-up, no vignette, no dramatic sunset color cast, no map labels or annotations, no text, no watermark',
      paletteLine:
        'Palette: salt rose #C4536A, rust orange #E08E5E, algae teal #3E8E8A, sand levee #D9CDB4, field green #7A9E6E, deep water blue #2E4A5E',
      bannedWords: ['horizon', 'oblique perspective', 'sky', 'tilt-shift blur', '3D depth', 'map labels'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D9CDB4',
        '--primary': '#2E4A5E',
        '--secondary': '#C4536A',
        '--accent': '#E08E5E',
        '--accent-2': '#3E8E8A',
      },
      grainOverlayOpacity: 0.03,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：无人机正俯抽象（ph-nadir-drone-abstract）v1.0

## 一、风格宣言

- 第一眼感觉：这是照片还是色块拼贴画？——玫红、锈橙、青绿的矩形色域被细细的田埂线缝在一起，一辆小卡车暴露了真实比例。
- 来源考证：2010 年代消费级无人机让「垂直正俯（nadir，镜头 90° 朝下）」成为大众可用的构图，催生当代航拍抽象流派：德国摄影师的盐田色块系列（DJI 无人机摄影奖得主，自述「人类活动的图形与抽象性近乎绘画」）与直升机航拍印度小卡奇盐板的大画幅项目——农田几何、盐田渐变、道路网络在正俯视角下变成抽象绘画（相关摄影师均在世，styleSuffix 仅用属性词复刻）。参考：Colossal 报道盐田系列 https://www.thisiscolossal.com/2022/11/tom-hegen-salt-works/ ；Salt Pans 项目页 https://www.edwardburtynsky.com/projects/books/salt-pans ；1854/BJP 访谈 https://www.1854.photography/2018/03/dji-drone-photography-award-the-salt-series/
- 一句话 DNA：90° 正俯的盐田/农田几何色块拼图。
- 温度与性格：中性｜上帝视角的冷静＋色彩的意外狂欢；「人类活动即图案」。
- 适用：农业与粮食系统、嗜盐微生物、土地利用与人类世、测绘几何、水资源管理；不适用：需要地平线叙事与人物特写的题材。

## 二、复刻钥匙

1. 90° 正俯无地平线的平面地图感——无天空、无透视、密铺到四边。
2. 生物染色的色域＋工程直线的分隔网——嗜盐菌的粉、藻类的绿、盐度的梯度。
3. 一个微小比例尺物件（车/屋/船）揭示真实尺度。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #D9CDB4 | sand levee | 沙色堤埂底 |
| 主色 | #2E4A5E | deep water blue | 深水蓝与文字 |
| 次色 | #C4536A | salt rose | 盐田玫红 |
| 强调一 | #E08E5E | rust orange | 锈橙 |
| 强调二 | #3E8E8A | algae teal | 藻绿青 |

- 规律：大面积色块来自微生物与作物的「生物染色」（#7A9E6E 农田绿作辅助）；分隔线是沙色/灰白的堤埂与道路；一屏 3-4 个主色域＋一条贯穿线。

## 四、光线模型

- 模型：正午均匀顶光的无影平面照明，边到边曝光均匀；或低日角长影仅作图形点缀。
- 英文描述词：high-noon even daylight, shadowless flat illumination, uniform exposure edge to edge。
- 调色名：nadir-flat-mapcolor。

## 五、质感与年代伪影

- 色域内有机渐变 2 档（organic evaporation gradients within each block）；地表细颗粒 1 档（fine soil texture）；比例尺彩蛋 1 档（tiny vehicle or shed for scale）。
- 边缘品质：色块边线极细笔直（工程精度），块内渐变有机；做旧等级：无——当代航拍的干净锐利。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：方幅竖幅皆宜。
- 铁律：严格 90° 垂直正俯；色块边线与画框平行或呈整齐斜角；密铺到四边（无天空无地平线）。
- 一个微小人造物（车/屋/船）做比例尺彩蛋。

## 七、图形与材质语言

- 地表的人造几何——矩形池格、平行垄线、圆形喷灌盘、道路折线；线条极细但笔直；无地平线、无透视，纯平面构成。
- 材质隐喻：盐晶、藻华、耕土——大地本身就是颜料。

## 八、媒介宣称

- mediumClaim：fine-art aerial photograph, orthographic nadir drone capture。
- 表面处理：均匀哑光的地图质感，禁暗角与 3D 纵深线索。

## 九、字体图文

- 标题：思源黑体 Bold（地图注记的工程精度）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text 且禁地图标注；字幕由渲染层沿色块边线对齐排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "top-down aerial photograph taken straight down from high altitude, nadir drone view of land patterns, colorful salt evaporation ponds and farmland plots forming abstract geometric color fields, thin dirt roads and levees drawing clean lines between blocks, flat map-like perspective with no horizon, painterly abstraction of a human-shaped landscape, vivid rose, rust orange, teal and sand color blocks with organic gradients inside each field, a tiny vehicle for scale, crisp even daylight, fine-art aerial abstraction"
- 负面短语："no horizon line, no oblique perspective, no sky, no tilt-shift miniature blur, no 3D depth cues, no people in close-up, no vignette, no dramatic sunset color cast, no map labels or annotations, no text, no watermark"
- 色板行："Palette: salt rose #C4536A, rust orange #E08E5E, algae teal #3E8E8A, sand levee #D9CDB4, field green #7A9E6E, deep water blue #2E4A5E"
- 冲突禁词：horizon / oblique perspective / sky / tilt-shift blur / 3D depth / map labels。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：测绘扫描派——power2.inOut 匀速平移巡田，方向横平竖直、落位精准。
- 入场：ent-mask-reveal 色块沿田埂线逐格亮起、ent-slide-fade 航线进入；转场：trn-world-pan 沿航线滑向下一片田、trn-push 色块推挤。
- 运镜只许两种：cam-pan 贴图平移、cam-pull-back 垂直拉升揭示更大图案；群组 cho-stagger-cascade 波次亮起；dat-map-plot 标记比例尺彩蛋。
- 禁忌：透视旋转、倾斜机位、移轴模糊——正俯平面不许被打破。

## 十二、禁止项与验收清单

- 禁止地平线与天空；禁止斜俯视角；禁止移轴模糊；禁止色块无来由。
- [ ] 1. 视角严格 90° 正俯，画面无天空无地平线。
- [ ] 2. 色块密铺到四边，块内呈盐度/作物的有机渐变。
- [ ] 3. 分隔线为工程精度的细直堤埂/道路。
- [ ] 4. 有一个微小比例尺物件（车/屋/船）。
- [ ] 5. 并排缩略图与已验收帧同属一幅「大地拼贴画」。
`,
    builtIn: true,
  },
  {
    id: 'ph-longexposure-seascape',
    name: '长曝极简海景',
    nameEn: 'Minimalist Long-Exposure Seascape',
    category: '摄影拓展',
    description:
      '一片被时间熨平的海：水变成了雾、云拉成了丝，正中一座孤零零的栈桥走进白色的无。冷而不冷酷，禅、克制、时间的重量压成的安静——方画幅、一屏一主体、七成负空间的视觉俳句。',
    suitableFor: '时间与运动的可视化（曝光即积分）、潮汐与月球引力、海岸侵蚀与地貌变迁、注意力与冥想科学、日本美学的間',
    palette: {
      bg: '#F2F2F0',
      primary: '#0E0E10',
      secondary: '#A8ACB0',
      accent: ['#74787C', '#D8DADC'],
    },
    fonts: { display: '思源宋体 Light（禅意细衬线）', body: '思源黑体 ExtraLight' },
    mood: ['禅', '克制', '时间熨平', '银盐灰阶'],
    forbidden: [
      '禁止彩色',
      '禁止水面出现清晰浪花纹理（必须雾化成丝）',
      '禁止一屏多主体（一屏一物是军规）',
      '禁止画幅非正方形（方画幅的对称静气是身份证之一）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '时间积分派：sine.inOut 分钟感的极缓运动，一切动作像被长曝抹平',
      entranceStyle: '雾中聚焦（ent-blur-focus）自雾灰中显形 + 遮罩揭示（ent-mask-reveal）如相纸在显影液中浮现',
      transitionStyle: '失焦溶解（trn-defocus-dissolve）雾化换幕 + 间之呼吸（trn-ma-beat）留白停顿后再续',
      notes: '一屏一物：主体静持 emp-moving-hold、画面 amb-breathing 微呼吸；运镜只许 cam-push-in 极缓推近或不动；文字 txt-mask-rise 自水平线升起、字距极宽；禁快速运动与多元素编排——负空间即内容',
    },
    mediumClaim: 'fine-art silver gelatin print, multi-minute long-exposure black and white photograph',
    texture: {
      heroTexture: '丝雾水面 3 档（silky misted water），分钟级曝光把海抹成雾',
      secondary: ['云拉丝 2 档（streaked clouds）', '银盐细颗粒 1 档（fine silver-gelatin grain）', '暗角 1 档（subtle corner falloff）'],
      grainLevel: 1,
      grainPromptWord: 'fine silver-gelatin grain',
      edgeQuality: '水天分界被长曝溶掉，唯主体剪影锐利如刻',
      agingLevel: 'none（银盐手工放大的当代收藏级）',
    },
    lighting: {
      model: '黎明前或阴天的漫射光（pre-dawn or overcast diffuse light），极柔无影照明，长曝把一切运动平均成雾',
      shadow: '无影；浓黑只保留在静止的实体（桥、木、岩）中',
      gradeName: 'kenna-zen-silver',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'minimalist long-exposure black and white landscape photograph, square format, a lone wooden pier or solitary torii gate standing in a vast expanse of silky smooth water, multi-minute exposure turning the sea to mist and clouds to soft streaks, quiet zen simplicity, deep blacks and delicate pearl-gray tonal range, fine-art silver gelatin print quality, centered sparse composition with enormous negative space, snow-covered shoreline, meditative stillness, visual haiku mood',
      negativePrompt:
        'no color, no sharp frozen wave texture, no busy detail, no people, no dramatic sunset tones, no HDR contrast, no tilted horizon, no wide 16:9 cinematic crop, no heavy vignette, no city skyline, no text, no watermark',
      paletteLine:
        'Palette: ink black #0E0E10, deep gray #3A3C40, mist gray #74787C, silk water #A8ACB0, pale sky #D8DADC, snow white #F2F2F0',
      bannedWords: ['color', 'frozen waves', 'busy detail', 'HDR', 'tilted horizon', 'sunset tones'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2F2F0',
        '--primary': '#0E0E10',
        '--secondary': '#A8ACB0',
        '--accent': '#74787C',
        '--accent-2': '#D8DADC',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0.12,
    },
    design: `# DESIGN：长曝极简海景（ph-longexposure-seascape）v1.0

## 一、风格宣言

- 第一眼感觉：一片被时间熨平的海——水变成了雾、云拉成了丝，正中一座孤零零的栈桥走进白色的无。
- 来源考证：黑白长曝风光的当代美学范式，最高峰为在世英国摄影师（1953-，在世，styleSuffix 不入名、以属性词复刻）：哈苏 6×6 方画幅胶片、数分钟至十小时曝光把海面抹成丝雾，北海道雪原孤木、湖中鸟居、海上栈桥成为标志母题，自称作品为「视觉俳句」；银盐手工放大、影调如绸。参考：Jackson Fine Art 作品页 https://www.jacksonfineart.com/michael-kenna/ ；Photocrowd 技法分析 Shoot Like Michael Kenna https://www.photocrowd.com/blog/184-shoot-michael-kenna/
- 一句话 DNA：丝雾海面上一座孤栈桥的方画幅黑白。
- 温度与性格：冷而不冷酷｜禅、克制、时间的重量压成的安静。
- 适用：时间与运动可视化（曝光即积分）、潮汐与月球引力、海岸侵蚀、冥想科学、日本美学的間；不适用：热闹多元素与彩色叙事。

## 二、复刻钥匙

1. 方画幅＋一屏一主体＋七成负空间——有意拒绝三分法的「可预测感」，主体居中或严格对称。
2. 分钟级长曝的丝雾水面与拉丝云——水必须雾化成丝，禁清晰浪花。
3. 银盐黑白的浓黑与珍珠灰阶——黑是实体（桥、木、岩），白是虚空（雾化的水与天）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2F2F0 | snow white | 雪白亮部虚空 |
| 主色 | #0E0E10 | ink black | 浓黑剪影实体 |
| 次色 | #A8ACB0 | silk water | 丝绢水面 |
| 强调一 | #74787C | mist gray | 雾灰中调 |
| 强调二 | #D8DADC | pale sky | 天空浅灰 |

- 规律：纯黑白银盐灰阶、过渡如绸缎（#3A3C40 深灰作辅助）；画面常只有「一黑一白一灰」三个大区；黑是实体，白是虚空。

## 四、光线模型

- 模型：黎明前或阴天的漫射光，极柔无影照明；长曝把一切运动平均成雾，浓黑只保留在静止实体中。
- 英文描述词：pre-dawn or overcast diffuse light, extremely soft shadowless illumination, long exposure averaging all motion into mist。
- 调色名：kenna-zen-silver。

## 五、质感与年代伪影

- 丝雾水面 3 档（silky misted water）；云拉丝 2 档（streaked clouds）；银盐细颗粒 1 档（fine silver-gelatin grain）；暗角 1 档（subtle corner falloff）。
- 边缘品质：水天分界被长曝溶掉，唯主体剪影锐利如刻；做旧等级：无——银盐手工放大的当代收藏级。
- 年代伪影：无（时间本身就是唯一的「工艺痕迹」）。

## 六、画幅与构图律

- 画幅：正方形（6×6 哈苏血统），绝不可裁成 16:9。
- 铁律：主体居中或严格对称；地平线极高或极低；负空间占七成以上。
- 雪原与水面把大地简化成白纸；一屏至多一个主形。

## 七、图形与材质语言

- 极少的直线与点——栈桥的一排木桩、一株孤树、一道地平线；形状语言是几何减法。
- 材质隐喻：绸缎水雾、银盐相纸、雪的留白。

## 八、媒介宣称

- mediumClaim：fine-art silver gelatin print, multi-minute long-exposure black and white photograph。
- 表面处理：银盐相纸的绸缎影调，禁 HDR 与数码锐化。

## 九、字体图文

- 标题：思源宋体 Light（禅意细衬线）；正文：思源黑体 ExtraLight。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以极宽字距细字居中排版，如美术馆展签。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "minimalist long-exposure black and white landscape photograph, square format, a lone wooden pier or solitary torii gate standing in a vast expanse of silky smooth water, multi-minute exposure turning the sea to mist and clouds to soft streaks, quiet zen simplicity, deep blacks and delicate pearl-gray tonal range, fine-art silver gelatin print quality, centered sparse composition with enormous negative space, snow-covered shoreline, meditative stillness, visual haiku mood"
- 负面短语："no color, no sharp frozen wave texture, no busy detail, no people, no dramatic sunset tones, no HDR contrast, no tilted horizon, no wide 16:9 cinematic crop, no heavy vignette, no city skyline, no text, no watermark"
- 色板行："Palette: ink black #0E0E10, deep gray #3A3C40, mist gray #74787C, silk water #A8ACB0, pale sky #D8DADC, snow white #F2F2F0"
- 冲突禁词：color / frozen waves / busy detail / HDR / tilted horizon / sunset tones。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：时间积分派——sine.inOut 分钟感的极缓运动，一切动作像被长曝抹平。
- 入场：ent-blur-focus 自雾灰中显形、ent-mask-reveal 如相纸在显影液中浮现；转场：trn-defocus-dissolve 雾化换幕、trn-ma-beat 留白停顿后再续。
- 强调：emp-moving-hold 主体静持、amb-breathing 画面微呼吸；运镜只许 cam-push-in 极缓推近或不动；文字 txt-mask-rise 自水平线升起。
- 禁忌：快速运动、多元素编排、任何打破静气的动效——负空间即内容。

## 十二、禁止项与验收清单

- 禁止彩色；禁止清晰浪花纹理；禁止一屏多主体；禁止画幅非正方形。
- [ ] 1. 画幅正方形，主体居中或严格对称。
- [ ] 2. 水面雾化成丝、云拉成丝，无清晰浪花。
- [ ] 3. 负空间占七成以上，一屏一主体。
- [ ] 4. 纯黑白灰阶，浓黑仅在静止实体中。
- [ ] 5. 并排缩略图与已验收帧同属一首「视觉俳句」。
`,
    builtIn: true,
  },
  {
    id: 'ph-star-trail-rotation',
    name: '星轨长曝',
    nameEn: 'Star Trail Rotation',
    category: '摄影拓展',
    description:
      '整个夜空绕着一个针尖旋转：几百道光弧刻成一张巨大的唱片，山脊上的孤树一动不动地看着。冷底一点暖，宇宙钟表的宏大＋守夜人的孤独浪漫——蓝白弧与橙黄弧交替是黑体辐射的真实色。',
    suitableFor: '地球自转与傅科摆、天极与航海导航史、恒星温度与颜色（黑体辐射）、曝光与时间积分概念、暗夜保护与光污染',
    palette: {
      bg: '#070C1A',
      primary: '#F4F8FF',
      secondary: '#12233E',
      accent: ['#8FB4E8', '#E8B46A'],
    },
    fonts: { display: '思源黑体 Medium（天文台的冷静）', body: '思源黑体 Light' },
    mood: ['宇宙钟表', '守夜', '孤独浪漫', '同心旋转'],
    forbidden: [
      '禁止弧线不同心（所有弧必须绕同一圆心，这是天体力学的铁律）',
      '禁止星轨全白（必须蓝白与橙黄交替）',
      '禁止前景虚糊（剪影必须锐利稳定）',
      '禁止圆心放在画面正中死点（旋涡要压着地景形成张力）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '天体力学派：linear 匀速旋转如地球自转，无加速无减速、永不停歇',
      entranceStyle: '绘制入场（ent-draw-on）光弧绕极点逐段画出 + 雾中聚焦（ent-blur-focus）夜空自噪点中澄清',
      transitionStyle: '穿越推进（trn-zoom-through）向极星深处推进换幕 + 落黑（trn-dip-black）如云遮星空',
      notes: '弧线生长是主动效：ent-draw-on 逐弧描画、dat-line-draw 画同心圆轨迹；极星 emp-accent-pulse 微闪、小屋暖光 amb-glow-pulse 呼吸；整体 amb-parallax-drift 天层缓旋；禁快速剪切——宇宙钟表只有一种速度',
    },
    mediumClaim: 'star trail astrophotography, stacked multi-hour long-exposure night photograph',
    texture: {
      heroTexture: '数百道同心光弧 3 档（hundreds of concentric luminous arcs）',
      secondary: ['夜空深蓝渐变 2 档（deep indigo gradient sky with faint airglow）', '前景锐利黑剪影 2 档（pin-sharp black silhouette）', '高感噪点 1 档（faint high-ISO grain）'],
      grainLevel: 1,
      grainPromptWord: 'faint high-ISO grain',
      edgeQuality: '光弧细而连续、前景剪影锐利如刻，圆心极星几乎不动',
      agingLevel: 'none（数字堆栈合成的当代天文摄影）',
    },
    lighting: {
      model: '无太阳——数小时累积的星光（no sun, starlight accumulated over hours），地平线附近微弱气辉渐变，可选一粒钨丝暖光',
      shadow: '前景纯为锐利黑剪影，无细节无投影',
      gradeName: 'startrail-indigo-clockwork',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'star trail photography, ultra long exposure night sky with concentric circular star arcs rotating around the celestial pole, hundreds of thin luminous trails in white, blue and amber, a dark mountain ridge and lone pine tree silhouetted against the sky, deep indigo night with a faint warm glow from a tiny cabin window, crisp high-altitude air, earth-rotation time-lapse aesthetic, wide-angle composition with the pole star as the still center, silent cosmic clockwork mood',
      negativePrompt:
        'no random star streaks in inconsistent directions, no daylight, no still point stars mixed with trails, no light-polluted orange sky dome, no blurry foreground, no meteor shower chaos, no visible moon disk, no text, no watermark',
      paletteLine:
        'Palette: night indigo #070C1A, airglow blue #12233E, trail white #F4F8FF, blue star arc #8FB4E8, amber star arc #E8B46A, warm cabin glow #C4602E',
      bannedWords: ['random streaks', 'daylight', 'point stars', 'light pollution', 'blurry foreground', 'meteor chaos'],
    },
    rendering: {
      cssVars: {
        '--bg': '#070C1A',
        '--primary': '#F4F8FF',
        '--secondary': '#12233E',
        '--accent': '#8FB4E8',
        '--accent-2': '#E8B46A',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0.18,
    },
    design: `# DESIGN：星轨长曝（ph-star-trail-rotation）v1.0

## 一、风格宣言

- 第一眼感觉：整个夜空绕着一个针尖旋转，几百道光弧刻成一张巨大的唱片，山脊上的孤树一动不动地看着。
- 来源考证：对准天极的超长曝光（15 分钟至数小时，现代多为 30 秒×数百张堆栈合成）把恒星的周日视运动记录为同心圆弧——北半球圆心是北极星（地轴指向处，本身几乎不动），弧长与曝光时长成正比，是「地球在自转」最直观的照片证据；朝东西方向拍则得到倾斜直线轨迹。参考：Wikipedia Star trail https://en.wikipedia.org/wiki/Star_trail ；PhotoPills 星轨权威指南 https://www.photopills.com/articles/star-trails-photography-guide ；BBC Sky at Night 教程 https://www.skyatnightmagazine.com/astrophotography/stars/star-trails-how-to
- 一句话 DNA：绕北极星旋转的数百道同心圆光弧。
- 温度与性格：冷底一点暖｜宇宙钟表的宏大＋守夜人的孤独浪漫。
- 适用：地球自转与傅科摆、天极与航海导航史、恒星温度与颜色、曝光与时间积分、暗夜保护；不适用：日光题材与高速叙事。

## 二、复刻钥匙

1. 绕单一圆心的数百条同心弧＋近乎不动的极星——靠极点弧短而弯、靠天赤道弧长而直。
2. 蓝白/橙黄交替的恒星温度色——星轨不是纯白，这是黑体辐射的真实色。
3. 黑剪影前景＋一粒暖光的冷暖对位。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #070C1A | night indigo | 夜空蓝黑底 |
| 主色 | #F4F8FF | trail white | 星轨白 |
| 次色 | #12233E | airglow blue | 天光蓝渐变 |
| 强调一 | #8FB4E8 | blue star arc | 蓝星弧（高温恒星） |
| 强调二 | #E8B46A | amber star arc | 橙星弧（低温恒星） |

- 规律：星轨不是纯白——蓝白弧与橙黄弧交替是黑体辐射的真实色；夜空是深蓝而非纯黑；前景允许一粒钨丝暖光（#C4602E 帐篷/木屋）做冷暖对位。

## 四、光线模型

- 模型：无太阳——数小时累积的星光；地平线附近微弱气辉渐变；前景纯为锐利黑剪影；可选一粒钨丝暖光。
- 英文描述词：no sun, starlight accumulated over hours, faint airglow gradient near the horizon, optional single warm tungsten glow, pure sharp silhouette foreground。
- 调色名：startrail-indigo-clockwork。

## 五、质感与年代伪影

- 星轨弧线 3 档（hundreds of concentric luminous arcs）；夜空渐变 2 档（deep indigo gradient sky with faint airglow）；前景剪影 2 档（pin-sharp black silhouette）；高感噪点 1 档（faint high-ISO grain）。
- 边缘品质：光弧细而连续、剪影锐利如刻；做旧等级：无——数字堆栈合成的当代天文摄影。
- 年代伪影：无（高感噪点是唯一的传感器痕迹）。

## 六、画幅与构图律

- 画幅：广角竖构图强调旋涡纵深，横幅亦可。
- 铁律：天极圆心置于上三分之一或黄金点（禁画面正中死点）；地景占下三分之一做黑剪影锚。
- 圆心常与前景主体（树尖/塔尖）呼应对位——旋涡要「压」着地景形成张力。

## 七、图形与材质语言

- 同心圆弧是绝对主角——靠极点弧短而弯、靠天赤道弧长而直；前景是黑色剪影的稳定几何（山脊线、孤树、废墟塔尖）。
- 材质隐喻：光的刻痕、唱片纹、宇宙圆规画的线。

## 八、媒介宣称

- mediumClaim：star trail astrophotography, stacked multi-hour long-exposure night photograph。
- 表面处理：夜空深蓝的通透感，禁光污染橙罩与朦胧。

## 九、字体图文

- 标题：思源黑体 Medium（天文台的冷静）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以星图注记式细字排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "star trail photography, ultra long exposure night sky with concentric circular star arcs rotating around the celestial pole, hundreds of thin luminous trails in white, blue and amber, a dark mountain ridge and lone pine tree silhouetted against the sky, deep indigo night with a faint warm glow from a tiny cabin window, crisp high-altitude air, earth-rotation time-lapse aesthetic, wide-angle composition with the pole star as the still center, silent cosmic clockwork mood"
- 负面短语："no random star streaks in inconsistent directions, no daylight, no still point stars mixed with trails, no light-polluted orange sky dome, no blurry foreground, no meteor shower chaos, no visible moon disk, no text, no watermark"
- 色板行："Palette: night indigo #070C1A, airglow blue #12233E, trail white #F4F8FF, blue star arc #8FB4E8, amber star arc #E8B46A, warm cabin glow #C4602E"
- 冲突禁词：random streaks / daylight / point stars / light pollution / blurry foreground / meteor chaos。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：天体力学派——linear 匀速旋转如地球自转，无加速无减速、永不停歇。
- 入场：ent-draw-on 光弧绕极点逐段画出、ent-blur-focus 夜空自噪点中澄清；转场：trn-zoom-through 向极星深处推进、trn-dip-black 如云遮星空。
- 数据与氛围：dat-line-draw 画同心圆轨迹、emp-accent-pulse 极星微闪、amb-glow-pulse 小屋暖光呼吸、amb-parallax-drift 天层缓旋。
- 禁忌：快速剪切、变速旋转——宇宙钟表只有一种速度。

## 十二、禁止项与验收清单

- 禁止弧线不同心；禁止星轨全白；禁止前景虚糊；禁止圆心放在画面正中死点。
- [ ] 1. 所有光弧绕同一圆心，靠极点短弯、靠赤道长直。
- [ ] 2. 星轨呈蓝白与橙黄交替，非纯白。
- [ ] 3. 前景为锐利黑剪影，圆心与前景主体呼应对位。
- [ ] 4. 夜空深蓝带微弱气辉，无光污染橙罩。
- [ ] 5. 并排缩略图与已验收帧同属一台「宇宙钟表」。
`,
    builtIn: true,
  },
]
