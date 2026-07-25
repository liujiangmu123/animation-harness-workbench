import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 F：世界文化传统与博物志 28 式（wc- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集F-世界文化博物志.md
// promptKit.styleSuffix 为逐字锁定区（取报告原文），negativePrompt 取报告负面词；
// motionDefaults 引用 lib/library/motion-seeds.ts 的真实预设 id；
// 民族/原住民类条目将使用尊重边界写为 forbidden 第一条，并保留在 design 宣言中。
// 聚合入口在 lib/library/style-seeds.ts。

export const WORLD_NATURE_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'wc-audubon-birds',
    name: '奥杜邦鸟谱',
    nameEn: 'Audubon Bird Plate',
    category: '博物志',
    description:
      '一只等身大小的鸟以鲜活扭身姿态定格在米白书页上，细腐蚀线勾出每根羽毛，低饱和手工水彩温润典雅。写生与戏剧并存的博物黄金时代气质，中性偏暖，像随时会振翅飞走。',
    suitableFor: '鸟类学、生物多样性、迁徙生态、演化博物、自然观察史',
    palette: {
      bg: '#F3ECD8',
      primary: '#4A3A2A',
      secondary: '#AEC6D6',
      accent: ['#C67A3E', '#A6362B'],
    },
    fonts: { display: '思源宋体 SemiBold（博物图版衬线）', body: '思源宋体 / 霞鹜文楷（学名配衬线斜体气质）' },
    mood: ['写生', '戏剧', '博物典雅', '温润'],
    forbidden: [
      '禁止把鸟几何化/卡通化，必须解剖写实',
      '禁止满饱和荧光羽色，手工上色须低饱和',
      '禁止硬投影与摄影景深',
      '禁止背景喧宾夺主，环境永远淡于主体',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '博物馆式从容：power2.out 缓入缓出，零弹性零过冲，节奏如翻阅图版',
      entranceStyle: '描边生长（ent-draw-on）让铜版线稿先行，水彩以模糊聚焦（ent-blur-focus）随后晕开',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）翻页式换图 + 缓推（cam-push-in）凑近看羽毛细节',
      notes: '学名标注用下划线描画（emp-underline-draw）点亮；鸟保持定格姿态禁位移动画；纸面用 amb-breathing 极低幅呼吸',
    },
    mediumClaim: 'hand-colored aquatint engraving on cotton paper, watercolor washes over fine etched lines',
    texture: {
      heroTexture: '飞尘腐蚀铜版颗粒 + 手工水彩罩染沉淀',
      secondary: ['棉纸纤维', '铜版压痕', '淡彩沉淀边'],
      grainLevel: 1,
      grainPromptWord: 'subtle cotton paper grain with aquatint stipple',
      edgeQuality: '细腐蚀线硬轮廓 + 水彩柔边',
      agingLevel: 'lightly aged plate paper（书页微黄）',
    },
    lighting: {
      model: '自然柔和天光，无强投影，体积靠水彩明暗罩染（soft natural daylight, volume from watercolor shading）',
      shadow: '无硬投影；主体下方仅极淡罩染衬托',
      gradeName: 'aquatint-daylight',
    },
    eraArtifacts: ['铜版压痕（plate mark）', '棉纸纤维与书页微黄', '手工水彩沉淀边', '铜版体学名标注'],
    promptKit: {
      styleSuffix:
        'John James Audubon Birds of America plate, hand-colored aquatint engraving on cream cotton paper, a single life-size bird in a dramatic dynamic S-curve pose within its natural habitat, fine etched contour lines describing every feather, delicate watercolor washes in low-saturation plumage tones over pale sky-blue background, ochre and muted green accents with a small crimson highlight, soft natural daylight with no cast shadow, engraved botanical branch and species name in copperplate script below, naturalist elegance and scientific observation, no photorealism, no flat vector',
      negativePrompt:
        'photorealism, 3D render, flat vector, cartoon, neon colors, heavy black outline, harsh drop shadow, blurry, geometric simplification, digital gradient, white clinical background, no text beyond the copperplate species name, no watermark',
      paletteLine:
        'Palette: cream cotton paper #F3ECD8, copper-brown line #4A3A2A, pale sky blue #AEC6D6, plumage ochre #C67A3E, crest crimson #A6362B',
      bannedWords: ['photorealistic', 'cartoon', 'neon', 'flat vector', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F3ECD8',
        '--primary': '#4A3A2A',
        '--secondary': '#AEC6D6',
        '--accent': '#C67A3E',
        '--accent-2': '#A6362B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '典雅而鲜活，像博物馆图版里随时会振翅的一页',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'naturalist elegance, dramatic life-size poise, scholarly plate composure',
    },
    temperature: {
      axis: 'neutral',
      register: 'plate-daylight-neutral',
      kelvinHint: 'soft north daylight',
      promptWords: 'warm cream paper under cool pale sky-blue washes',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'cotton plate paper with watercolor sediment',
      imperfection: 'aquatint stipple, plate mark, lightly aged page',
      promptWords: 'subtle cotton paper grain, aquatint stipple, watercolor wash edges',
    },
    referenceAnchors: [
      { term: 'Audubon Birds of America plates', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Audubon 锚会带出等身鸟类与栖枝构图——正是本体；非鸟类主体时保留 aquatint 语法并明确声明主体物种' },
      { term: 'hand-colored aquatint engraving', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'soft natural daylight',
      direction: 'even frontal, unstated',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, volume from watercolor shading only',
      rim: 'none',
      atmosphere: 'clean studio page air',
      contrastRatio: 'gentle 3:1 subject-over-page',
      promptLine: 'soft even daylight with no cast shadow, form modeled by watercolor washes over etched lines',
    },
    feelLexicon: [
      { feel: '鲜活定格', channel: 'composition', promptPhrase: 'a single life-size bird in a dramatic S-curve pose filling the plate', avoidWords: ['static profile', 'tiny distant subject'] },
      { feel: '线骨彩肤', channel: 'surface', promptPhrase: 'fine etched contour lines under delicate low-saturation washes', avoidWords: ['heavy black outline', 'flat fills'] },
      { feel: '博物克制', channel: 'color', promptPhrase: 'muted plumage tones with one small crimson highlight', avoidWords: ['neon feathers', 'full saturation'] },
    ],
    negativeDiscipline: [
      { avoid: 'cartoon or geometric simplification', insteadSay: 'anatomically faithful naturalist drawing', severity: 'hard' },
      { avoid: 'saturated neon plumage', insteadSay: 'low-saturation hand-colored washes', severity: 'hard' },
      { avoid: 'harsh drop shadows and photo depth of field', insteadSay: 'flat plate space with soft watercolor grounding', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米白棉纸 #F3ECD8、细腐蚀线+低饱和水彩、等身戏剧姿态、下方留白学名区。同系列同批生成并冻结 model/size/quality；物种更换时保持构图语法与用纸做旧程度一致；修改时声明 keep aquatint linework and page tone, change only the species and branch。',
    design: `# DESIGN：奥杜邦鸟谱（wc-audubon-birds）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一只鸟以真实大小、鲜活的扭身姿态定格在米白书页上，像随时会振翅飞走。
- 来源考证：约翰·詹姆斯·奥杜邦《美洲鸟类》（The Birds of America, 1827-1838），铜版飞尘腐蚀（aquatint）配手工水彩上色，每种鸟以真实等身大小、戏剧性动态姿态置于栖息环境中。
- 温度性格：中性偏暖；写生、戏剧、博物典雅。它相信科学观察与艺术张力可以同页共存。
- 适用：鸟类学、生物多样性、迁徙生态、演化博物、自然观察史；不适用：几何极简图解、摄影写实与卡通题。

## 二、复刻钥匙

1. 等身大小的戏剧动态姿态：S 形动势与展翅张力，主体占满画幅。
2. 细腐蚀线稿 + 低饱和手工水彩罩染：线为骨、彩为肤。
3. 米白棉纸底 + 铜版体学名标注于下方留白。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F3ECD8 | 书页米白棉质版画纸 |
| 主色 | #4A3A2A | 铜版棕线腐蚀轮廓 |
| 次色 | #AEC6D6 | 背景天空/水面淡彩罩染 |
| 强调一 | #C67A3E | 羽色赭橙（暖羽/喙脚） |
| 强调二 | #A6362B | 血冠红（羽冠/眼纹点睛） |
| 辅助 | #3E5E43 | 羽色墨绿（冷羽/植被） |

- 规律：底为暖米白；主体羽色随物种但整体低饱和、有手工上色感；暖赭与冷绿一对补色平衡；环境色永远淡于主体。

## 四、光线模型

- 自然柔和天光，无强投影，体积靠水彩明暗罩染；无摄影景深。调色名：aquatint-daylight。

## 五、质感与年代伪影

- 主纹理：飞尘腐蚀铜版颗粒 + 水彩沉淀；颗粒 1 档（subtle cotton paper grain with aquatint stipple）。
- 年代伪影：铜版压痕、棉纸纤维与书页微黄、手工水彩沉淀边、铜版体学名标注。

## 六、图形与线条语言

- 细铜版腐蚀轮廓线勾勒羽毛纹理，形体写实、解剖准确；姿态强调 S 形动势与展翅张力；羽片以细密平行短线叠出蓬松感。

## 七、材质媒介宣称

- mediumClaim：hand-colored aquatint engraving on cotton paper, watercolor washes over fine etched lines

## 八、构图版式

- 单主体占满画幅、真实等身大小，动态姿态充满张力；背景环境（枝、水、草）淡彩略写；拉丁学名与俗名以铜版体标注于下方留白；边缘保留纸底呼吸。

## 九、字体图文

- 标题：思源宋体 SemiBold（博物图版衬线）；正文：思源宋体 / 霞鹜文楷；学名用衬线斜体气质。图像生成默认 no text，标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "John James Audubon Birds of America plate, hand-colored aquatint engraving on cream cotton paper, a single life-size bird in a dramatic dynamic S-curve pose within its natural habitat, fine etched contour lines describing every feather, delicate watercolor washes in low-saturation plumage tones over pale sky-blue background, ochre and muted green accents with a small crimson highlight, soft natural daylight with no cast shadow, engraved botanical branch and species name in copperplate script below, naturalist elegance and scientific observation, no photorealism, no flat vector"
- 负面词：photorealism, 3D render, flat vector, cartoon, neon colors, heavy black outline, harsh drop shadow, blurry, geometric simplification, digital gradient, white clinical background, no text beyond the copperplate species name, no watermark
- 色板行：Palette: cream cotton paper #F3ECD8, copper-brown line #4A3A2A, pale sky blue #AEC6D6, plumage ochre #C67A3E, crest crimson #A6362B
- 冲突禁词：photorealistic / cartoon / neon / flat vector / 3d render

## 十一、动效倾向

- 能量 calm；博物馆式从容，power2.out 零过冲。入场以描边生长（ent-draw-on）让线稿先行、水彩随模糊聚焦（ent-blur-focus）晕开；标签用 emp-underline-draw 点亮；转场用失焦叠化（trn-defocus-dissolve）翻页式换图与缓推（cam-push-in）看羽毛细节。禁弹跳、硬切与快速位移。

## 十二、禁止项与验收清单

- 禁止把鸟几何化/卡通化；禁止满饱和荧光羽色；禁止硬投影与摄影景深；禁止背景喧宾夺主。
- 验收：吸管抽查主色落在色板内；腐蚀线稿可见；姿态具张力；环境淡于主体；学名标注位于下方留白；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-merian-insects',
    name: '梅里安昆虫志',
    nameEn: 'Merian Metamorphosis',
    category: '博物志',
    description:
      '一株寄主植物上同时爬着毛虫、结着蛹、停着展翅蛾——卵到成虫的生命循环凝固在同一页象牙旧羊皮纸上。铜版细线加手工上色，温暖的博物叙事感，像一幕凝固的生命剧。',
    suitableFor: '昆虫学、变态与生命周期、生态关系、博物学史、生物多样性',
    palette: {
      bg: '#E7D6AE',
      primary: '#3B2E20',
      secondary: '#5E7A3C',
      accent: ['#C4923A', '#9B3A2E'],
    },
    fonts: { display: '思源宋体 SemiBold（旧图版衬线）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['博物', '叙事', '生命循环', '温暖'],
    forbidden: [
      '禁止只画单一虫态，必须呈现生命周期多阶段',
      '禁止无寄主植物的悬空标本',
      '禁止纯白临床底，须用象牙旧纸暖底',
      '禁止满饱和与硬投影',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '生命周期叙事：power2.inOut 顺藤蔓推进，节奏如毛虫缓慢爬行',
      entranceStyle: '描边生长（ent-draw-on)沿枝条长出藤蔓与虫体 + 遮罩揭示（ent-mask-reveal）逐虫态亮相',
      transitionStyle: '世界横移（trn-world-pan）沿寄主植物移动 + 失焦叠化（trn-defocus-dissolve）阶段切换',
      notes: '虫态按卵-幼-蛹-成的顺序 cho-stagger-list 错峰出场；重点翅斑用 emp-accent-pulse 一次；禁快速剪切',
    },
    mediumClaim: 'copperplate line engraving with hand-applied watercolor on aged vellum',
    texture: {
      heroTexture: '铜版线刻 + 旧羊皮纸纤维',
      secondary: ['手工水彩罩染', '旧纸斑渍'],
      grainLevel: 1,
      grainPromptWord: 'aged paper fiber texture',
      edgeQuality: '细密铜版线硬边 + 水彩柔染',
      agingLevel: 'aged vellum（旧羊皮微斑）',
    },
    lighting: {
      model: '均匀博物馆式柔光，虫体靠罩染立体（even soft studio light, specimens modeled by wash）',
      shadow: '无环境投影',
      gradeName: 'vellum-even-light',
    },
    eraArtifacts: ['旧羊皮纸斑渍', '铜版线刻压痕', '手工上色的轻微越界', '图版编号与拉丁学名'],
    promptKit: {
      styleSuffix:
        'Maria Sibylla Merian Metamorphosis Insectorum style, copperplate line engraving with hand-applied watercolor on aged ivory vellum, one host plant at center with the full life cycle of an insect arranged around it, caterpillar pupa and spread-winged moth on curling stems and serrated leaves, fine engraved contours, leaf green and caterpillar ochre with a crimson wing accent and muted blue flowers, even soft light with no cast shadow, baroque naturalist storytelling of metamorphosis, aged paper fiber texture, no photorealism, no flat modern vector',
      negativePrompt:
        'photorealism, 3D render, flat vector, neon saturation, white clinical background, heavy black fill, drop shadow, geometric stylization, cartoon eyes, digital gradient, single specimen only, no text, no watermark',
      paletteLine:
        'Palette: aged ivory vellum #E7D6AE, ink brown #3B2E20, leaf green #5E7A3C, caterpillar ochre #C4923A, wing crimson #9B3A2E',
      bannedWords: ['photorealistic', 'flat vector', 'neon', 'cartoon', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E7D6AE',
        '--primary': '#3B2E20',
        '--secondary': '#5E7A3C',
        '--accent': '#C4923A',
        '--accent-2': '#9B3A2E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '温暖而叙事，像一幕在旧羊皮纸上凝固的生命剧',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'baroque naturalist storytelling, intimate life-cycle drama, aged scholarly warmth',
    },
    temperature: {
      axis: 'warm',
      register: 'vellum-archive-warm',
      kelvinHint: '',
      promptWords: 'aged ivory vellum warmth with leaf-green and ochre life tones',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aged vellum with engraved ink',
      imperfection: 'paper stains, plate impressions, hand-color slightly over the lines',
      promptWords: 'aged paper fiber texture, copperplate line impressions, watercolor wash',
    },
    referenceAnchors: [
      { term: 'Maria Sibylla Merian Metamorphosis plates', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Merian 锚会带出毛虫/蛹/蛾同页与寄主植物构图——正是本体；非昆虫主体时保留铜版+手工上色语法并声明主体' },
      { term: 'copperplate engraving with hand coloring', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'even soft studio light',
      direction: 'unstated, uniform',
      quality: 'soft',
      fillAndShadow: 'no environmental shadows, specimens modeled by wash density',
      rim: 'none',
      atmosphere: 'quiet archive air',
      contrastRatio: 'gentle 3:1 ink-on-vellum',
      promptLine: 'even museum-soft light, no cast shadows, volume built by watercolor wash over engraved lines',
    },
    feelLexicon: [
      { feel: '生命循环', channel: 'composition', promptPhrase: 'caterpillar, pupa and spread-winged moth arranged around one host plant', avoidWords: ['single specimen', 'floating without plant'] },
      { feel: '博物温情', channel: 'color', promptPhrase: 'leaf green and ochre warmth with one crimson wing accent', avoidWords: ['neon saturation', 'clinical white'] },
      { feel: '铜版细语', channel: 'surface', promptPhrase: 'fine engraved contours softened by hand-applied color', avoidWords: ['heavy black fill', 'digital gradient'] },
    ],
    negativeDiscipline: [
      { avoid: 'single insect stage only', insteadSay: 'multiple life stages sharing the same plate', severity: 'hard' },
      { avoid: 'specimen floating without host plant', insteadSay: 'insects anchored on curling stems and leaves', severity: 'hard' },
      { avoid: 'white clinical background', insteadSay: 'aged ivory vellum warmth', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：旧羊皮米黄 #E7D6AE、铜版细线+手工水彩、一株寄主植物+多虫态同页、下方学名区。同系列同批生成并冻结 model/size/quality；更换物种时保持植物-虫态环绕语法；修改时声明 keep engraved-wash grammar and vellum aging, change only the species pair。',
    design: `# DESIGN：梅里安昆虫志（wc-merian-insects）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一株植物上同时爬着毛虫、结着蛹、停着展翅蛾，像一幕凝固的生命循环剧。
- 来源考证：玛丽亚·西比拉·梅里安《苏里南昆虫变态图谱》（Metamorphosis Insectorum Surinamensium, 1705），首次把昆虫的卵—幼虫—蛹—成虫全变态过程与其寄主植物画在同一图版上，铜版线稿配手工上色。
- 温度性格：中性偏暖；博物、叙事、生命循环感。它相信生态关系本身就是最动人的叙事。
- 适用：昆虫学、变态与生命周期、生态关系、博物学史、生物多样性；不适用：单一标本陈列、临床白底图解。

## 二、复刻钥匙

1. 寄主植物 + 全变态多虫态同图：卵、幼虫、蛹、成虫沿枝条分布。
2. 有机缠绕构图：藤蔓与虫体交织成一株完整生态。
3. 铜版细线 + 旧纸暖底手工上色。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E7D6AE | 象牙羊皮旧纸底 |
| 主色 | #3B2E20 | 墨线深棕铜版轮廓 |
| 次色 | #5E7A3C | 叶脉绿（寄主植物） |
| 强调一 | #C4923A | 幼虫赭黄（虫体/蛹） |
| 强调二 | #9B3A2E | 蛾翅绯红（成虫翅斑） |
| 辅助 | #2F5E7A | 花青蓝（花朵/次级冷调） |

- 规律：暖旧纸底衬全图，绿—赭—绯构成生命史暖色主调，冷蓝仅用于花与点缀；同一物种不同虫态色相统一、明度分层。

## 四、光线模型

- 均匀博物馆式柔光，虫体靠罩染立体，无环境投影。调色名：vellum-even-light。

## 五、质感与年代伪影

- 主纹理：铜版线刻 + 旧羊皮纸纤维；颗粒 1 档（aged paper fiber texture）。
- 年代伪影：旧羊皮纸斑渍、铜版线刻压痕、手工上色的轻微越界、图版编号与拉丁学名。

## 六、图形与线条语言

- 细密铜版线勾勒虫体分节、叶缘锯齿与翅脉；构图有机缠绕，藤蔓与虫体交织成一株完整生态；无框自由排布。

## 七、材质媒介宣称

- mediumClaim：copperplate line engraving with hand-applied watercolor on aged vellum

## 八、构图版式

- 一株寄主植物为中轴，四周环绕同物种各虫态（卵/幼/蛹/成），沿枝条有机分布；叙事顺序等于生命周期；边缘留旧纸呼吸。

## 九、字体图文

- 标题：思源宋体 SemiBold（旧图版衬线）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，学名与阶段标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Maria Sibylla Merian Metamorphosis Insectorum style, copperplate line engraving with hand-applied watercolor on aged ivory vellum, one host plant at center with the full life cycle of an insect arranged around it, caterpillar pupa and spread-winged moth on curling stems and serrated leaves, fine engraved contours, leaf green and caterpillar ochre with a crimson wing accent and muted blue flowers, even soft light with no cast shadow, baroque naturalist storytelling of metamorphosis, aged paper fiber texture, no photorealism, no flat modern vector"
- 负面词：photorealism, 3D render, flat vector, neon saturation, white clinical background, heavy black fill, drop shadow, geometric stylization, cartoon eyes, digital gradient, single specimen only, no text, no watermark
- 色板行：Palette: aged ivory vellum #E7D6AE, ink brown #3B2E20, leaf green #5E7A3C, caterpillar ochre #C4923A, wing crimson #9B3A2E
- 冲突禁词：photorealistic / flat vector / neon / cartoon / 3d render

## 十一、动效倾向

- 能量 calm；power2.inOut 顺藤蔓推进。入场以描边生长（ent-draw-on）沿枝长出植物、遮罩揭示（ent-mask-reveal）逐虫态亮相；虫态按生命顺序 cho-stagger-list 错峰；转场用世界横移（trn-world-pan）沿植物移动与失焦叠化（trn-defocus-dissolve）；重点翅斑 emp-accent-pulse 一次。禁快速剪切与弹性。

## 十二、禁止项与验收清单

- 禁止只画单一虫态；禁止无寄主植物的悬空标本；禁止纯白临床底；禁止满饱和与硬投影。
- 验收：同图可辨至少三个虫态；寄主植物为中轴；旧纸暖底可见斑渍；主色吸管落在色板内；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-grays-anatomy',
    name: '格雷解剖铜版',
    nameEn: "Gray's Anatomy Engraving",
    category: '博物志',
    description:
      '黑白钢版线刻的解剖世界：肌肉骨骼被剖开摊平在象牙书页上，每条结构由细引出线牵向印刷体标签，动脉红与静脉蓝是唯二功能色。临床冷静、教科书式权威，精确到毫米。',
    suitableFor: '人体解剖生理、医学史、结构机能、生物力学、科学插画史',
    palette: {
      bg: '#EDE6D2',
      primary: '#1A1712',
      secondary: '#8A8172',
      accent: ['#B23A2E', '#35618E'],
    },
    fonts: { display: '思源宋体 Bold（教科书权威衬线）', body: '思源黑体 / Noto Sans SC（引线标签注记）' },
    mood: ['临床', '精确', '权威', '冷静'],
    forbidden: [
      '禁止彩色化，除动脉红/静脉蓝外保持黑白线刻',
      '禁止软笔刷/照片质感，必须硬线排线塑体',
      '禁止省略引出线与标签系统（那是身份）',
      '禁止深色背景，须象牙纸底',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '临床精确：power1.inOut 匀稳推进，零弹性零装饰，如教科书翻页',
      entranceStyle: '描边生长（ent-draw-on）排线逐层画出结构，由主轮廓到排线阴影',
      transitionStyle: '遮罩擦除（trn-wipe-mask）剖面层层揭开 + 硬切（trn-hard-cut）图版切换',
      notes: '引出线与标签用 emp-underline-draw 逐条点亮；动脉红出现处 emp-accent-pulse 一次提示；禁一切弹跳与旋转',
    },
    mediumClaim: 'steel-engraving anatomical line work with hatching, printed on ivory textbook paper',
    texture: {
      heroTexture: '钢版排线（三级线宽塑体）',
      secondary: ['纸纹', '油墨印压感'],
      grainLevel: 1,
      grainPromptWord: 'fine paper tooth under crisp ink lines',
      edgeQuality: '硬而精确的刻线边缘',
      agingLevel: 'clean textbook print（仅纸色微黄）',
    },
    lighting: {
      model: '无光源写实，纯靠排线密度表达体积明暗（volume purely from engraved hatching density）',
      shadow: '无投影概念；暗部等于排线加密',
      gradeName: 'engraving-neutral',
    },
    eraArtifacts: ['教科书纸微黄', '油墨印压感', '维多利亚印刷体图注', '引出线标签系统'],
    promptKit: {
      styleSuffix:
        "Gray's Anatomy 1858 steel-engraving style, black-and-white anatomical line work on ivory textbook paper, one dissected structure rendered with three line weights and dense cross-hatching for volume, fine leader lines connecting to lettered printed labels arranged around it, clinical precision and Victorian medical authority, a single arterial-red highlight and vein-blue accent as the only colors, no light source with volume from hatching density alone, cutaway and layered exposure, no photorealism, no soft airbrush, no 3D render",
      negativePrompt:
        'photorealism, 3D render, soft airbrush, colorful, neon, painterly wash, cartoon, thick uniform outline, drop shadow, gradient, dark background, glossy, no text beyond the lettered anatomical labels, no watermark',
      paletteLine:
        'Palette: ivory paper #EDE6D2, ink black #1A1712, hatching gray #8A8172, arterial red #B23A2E, vein blue #35618E',
      bannedWords: ['colorful', 'airbrush', 'photorealistic', '3d render', 'glossy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDE6D2',
        '--primary': '#1A1712',
        '--secondary': '#8A8172',
        '--accent': '#B23A2E',
        '--accent-2': '#35618E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '冷静而权威，像一页精确到毫米的解剖教科书',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'clinical Victorian authority, millimeter precision, textbook gravity',
    },
    temperature: {
      axis: 'cool',
      register: 'clinical-print-cool',
      kelvinHint: '',
      promptWords: 'neutral ivory page carrying cold black steel-engraved lines',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'ink-pressed textbook paper',
      imperfection: 'fine paper tooth, slight ink impression relief',
      promptWords: 'crisp ink lines on ivory paper tooth, printed impression feel',
    },
    referenceAnchors: [
      { term: "Gray's Anatomy 1858 engravings", type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出人体肌肉骨骼剖面与字母标签系统——正是本体；非人体主体（机械/植物）时保留排线+引出线语法并声明对象' },
      { term: 'steel engraving cross-hatching', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: volume from hatching density',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'darkness equals denser cross-hatching, no cast shadows',
      rim: 'none',
      atmosphere: 'clean print-room air',
      contrastRatio: 'ink black on ivory, stepped by line density',
      promptLine: 'no light source, anatomical volume expressed purely by three line weights and hatching density',
    },
    feelLexicon: [
      { feel: '临床冷静', channel: 'combo', promptPhrase: 'dissected structure laid flat with dispassionate exactness', avoidWords: ['dramatic mood', 'gore'] },
      { feel: '标签秩序', channel: 'composition', promptPhrase: 'fine leader lines fanning out to lettered printed labels', avoidWords: ['unlabeled illustration', 'decorative caption'] },
      { feel: '功能双色', channel: 'color', promptPhrase: 'one arterial red and one vein blue inside strict black-and-white', avoidWords: ['colorful', 'painterly wash'] },
    ],
    negativeDiscipline: [
      { avoid: 'full-color painting', insteadSay: 'black-and-white line work with arterial red and vein blue only', severity: 'hard' },
      { avoid: 'soft airbrush or photo texture', insteadSay: 'hard steel-engraved hatching for all volume', severity: 'hard' },
      { avoid: 'omitting the label system', insteadSay: 'leader lines and printed labels as identity features', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：象牙纸 #EDE6D2、三级线宽排线、引出线+印刷体标签、动脉红/静脉蓝唯二功能色。同系列同批生成并冻结 model/size/quality；剖面层级顺序全片一致；修改时声明 keep hatching and label grammar, change only the anatomical structure。',
    design: `# DESIGN：格雷解剖铜版（wc-grays-anatomy）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一具肌肉骨骼被剖开摊平在书页上，每条结构都被细线牵出一个印刷体标签。
- 来源考证：《格雷氏解剖学》（Gray's Anatomy, 1858，Henry Gray 著、H.V. Carter 绘图）标志性木口木刻/钢版解剖插图：黑白线刻结构，引出线连接密集字母/文字标签，临床精确。
- 温度性格：中性偏冷；临床、精确、教科书权威。它相信标签系统与排线密度即是全部修辞。
- 适用：人体解剖生理、医学史、结构机能、生物力学、科学插画史；不适用：需要温度叙事与彩色装饰的题。

## 二、复刻钥匙

1. 黑白钢版排线塑体：三级线宽 + 密集交叉排线。
2. 引出线 + 印刷体标签系统：细 leader line 环绕主结构。
3. 象牙纸底 + 红蓝唯二功能色（红=动脉/焦点，蓝=静脉/神经）。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #EDE6D2 | 书页象牙底 |
| 主色 | #1A1712 | 墨线黑（主轮廓与排线） |
| 次色 | #8A8172 | 排线灰（中间调/次要结构） |
| 强调一 | #B23A2E | 动脉红（唯一暖强调） |
| 强调二 | #35618E | 静脉蓝（次级强调） |

- 规律：整体黑白线刻世界，红蓝为唯二功能色且面积极小；象牙纸底保证阅读感。

## 四、光线模型

- 无光源写实，纯靠排线密度表达体积明暗；无投影概念。调色名：engraving-neutral。

## 五、质感与年代伪影

- 主纹理：钢版排线（三级线宽）；颗粒 1 档（fine paper tooth under crisp ink lines）。
- 年代伪影：教科书纸微黄、油墨印压感、维多利亚印刷体图注、引出线标签系统。

## 六、图形与线条语言

- 三级线宽（主轮廓/结构/排线阴影）；解剖写实、断面剖开；密集平行与交叉排线塑造体积；细引出线连接标签是身份标志。

## 七、材质媒介宣称

- mediumClaim：steel-engraving anatomical line work with hatching, printed on ivory textbook paper

## 八、构图版式

- 单结构居中最大化，四周引出线 + 字母/文字标签环绕；剖面、断层、层层揭开；下方或侧边留图注区。

## 九、字体图文

- 标题：思源宋体 Bold（教科书权威衬线）；标签注记：思源黑体 / Noto Sans SC。图像生成默认 no text，引线标签由渲染层叠加以保证可读。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Gray's Anatomy 1858 steel-engraving style, black-and-white anatomical line work on ivory textbook paper, one dissected structure rendered with three line weights and dense cross-hatching for volume, fine leader lines connecting to lettered printed labels arranged around it, clinical precision and Victorian medical authority, a single arterial-red highlight and vein-blue accent as the only colors, no light source with volume from hatching density alone, cutaway and layered exposure, no photorealism, no soft airbrush, no 3D render"
- 负面词：photorealism, 3D render, soft airbrush, colorful, neon, painterly wash, cartoon, thick uniform outline, drop shadow, gradient, dark background, glossy, no text beyond the lettered anatomical labels, no watermark
- 色板行：Palette: ivory paper #EDE6D2, ink black #1A1712, hatching gray #8A8172, arterial red #B23A2E, vein blue #35618E
- 冲突禁词：colorful / airbrush / photorealistic / 3d render / glossy

## 十一、动效倾向

- 能量 calm；power1.inOut 匀稳，零弹性。入场以描边生长（ent-draw-on）从主轮廓到排线逐层画出；引出线与标签 emp-underline-draw 逐条点亮；转场用遮罩擦除（trn-wipe-mask）层层揭开剖面、硬切（trn-hard-cut）换图版；动脉红出现处 emp-accent-pulse 一次。禁弹跳、旋转与任何装饰动效。

## 十二、禁止项与验收清单

- 禁止彩色化（红蓝除外）；禁止软笔刷/照片质感；禁止省略引出线与标签系统；禁止深色背景。
- 验收：红蓝面积合计 <8%；排线三级线宽可辨；标签与引出线成系统；象牙纸底；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-mineralogy-plate',
    name: '古典矿物图谱',
    nameEn: 'Antique Mineralogy Plate',
    category: '博物志',
    description:
      '几块几何晶体像宝石标本悬浮在米灰页面上，铜版细线勾棱、透明水彩罩染出半透明光泽，棱面高光留白如呼吸。冷静通透的矿物博物气质，紫晶、蓝铜矿与黄铁金各守一色。',
    suitableFor: '矿物学与地质、晶体结构、宝石与材料、颜料化学、博物馆藏',
    palette: {
      bg: '#E6DDC7',
      primary: '#33291E',
      secondary: '#2E5A88',
      accent: ['#7A5A9B', '#C9A23B'],
    },
    fonts: { display: '思源宋体 Medium（标本标签衬线）', body: '思源宋体 / 思源黑体' },
    mood: ['通透', '几何', '博物', '冷静'],
    forbidden: [
      '禁止把晶体画成发光/塑料质感，须水彩透明罩染',
      '禁止风景化（这是标本图不是山水）',
      '禁止不透明厚涂盖住线稿',
      '禁止满饱和背景，须中性米底大留白',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '标本陈列式：power2.out 稳稳落位，晶体如置于丝绒衬布上',
      entranceStyle: '自下升起（ent-rise）标本陈列式登场 + 描边生长（ent-draw-on）晶棱勾线',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）标本轮换 + 缓推（cam-push-in）看解理细节',
      notes: '晶面高光用 emp-highlight-sweep 低速扫过一次表现反光；晶簇编组 cho-stagger-list 错峰；禁旋转炫技',
    },
    mediumClaim: 'copperplate outline with transparent watercolor glazes, mineral pigment granulation',
    texture: {
      heroTexture: '透明水彩罩染 + 颜料颗粒沉淀',
      secondary: ['铜版细线', '米灰纸纹'],
      grainLevel: 1,
      grainPromptWord: 'mineral pigment granulation',
      edgeQuality: '直棱硬边晶形 + 透明罩染柔面',
      agingLevel: 'lightly aged plate（图版微黄）',
    },
    lighting: {
      model: '柔和斜上光表现晶面反光，高光留白，无硬投影（soft top light with faceted highlights, translucent glaze）',
      shadow: '仅标本底部极浅接触影',
      gradeName: 'specimen-soft-top',
    },
    eraArtifacts: ['矿物颜料颗粒沉淀', '图版编号与产地标注', '米灰纸微黄', '铜版线稿透出'],
    promptKit: {
      styleSuffix:
        'antique mineralogy plate in the style of Sowerby British Mineralogy, copperplate outline with transparent watercolor glazes on neutral cream paper, faceted crystal specimens rendered as translucent geometric polyhedra with faint white highlights on the facets, amethyst violet azurite blue and pyrite gold with quartz gray, mineral pigment granulation, soft top light showing crystal reflection with minimal shadow, specimen display composition with a small cleavage detail and hand-lettered mineral name below, patient scientific watercolor precision, no photorealism, no neon, no 3D render',
      negativePrompt:
        'photorealism, 3D render, neon glow, opaque gouache, flat vector, cartoon, dark heavy shadow, glossy plastic, landscape scenery, digital gradient, saturated background, no text beyond the hand-lettered mineral name, no watermark',
      paletteLine:
        'Palette: neutral cream #E6DDC7, ink outline #33291E, azurite blue #2E5A88, amethyst violet #7A5A9B, pyrite gold #C9A23B',
      bannedWords: ['photorealistic', 'neon glow', '3d render', 'glossy plastic', 'landscape'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E6DDC7',
        '--primary': '#33291E',
        '--secondary': '#2E5A88',
        '--accent': '#7A5A9B',
        '--accent-2': '#C9A23B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '通透而冷静，像丝绒衬布上一排会呼吸的晶体标本',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'translucent specimen calm, patient watercolor precision, museum-case stillness',
    },
    temperature: {
      axis: 'cool',
      register: 'specimen-cool-neutral',
      kelvinHint: '',
      promptWords: 'cool azurite and amethyst tones resting on warm neutral cream paper',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'translucent watercolor glaze over ink',
      imperfection: 'mineral pigment granulation, plate paper aging',
      promptWords: 'transparent glazes, pigment granulation, reserved white facet highlights',
    },
    referenceAnchors: [
      { term: 'Sowerby British Mineralogy plates', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Sowerby 锚会带出晶簇标本+编号标注排版——正是本体；注意防止漂向现代宝石摄影光泽' },
      { term: 'transparent watercolor glazing', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'soft top light',
      direction: 'upper left, gentle',
      quality: 'soft',
      fillAndShadow: 'only a faint contact shadow under specimens',
      rim: 'white paper reserved on facet highlights',
      atmosphere: 'clean cabinet air',
      contrastRatio: 'gentle 3:1 specimen-over-page',
      promptLine: 'soft top light with reserved white facet highlights, faint contact shadow only, translucent glaze depth',
    },
    feelLexicon: [
      { feel: '晶体几何', channel: 'composition', promptPhrase: 'faceted polyhedral crystals with straight ruled edges', avoidWords: ['organic blob', 'landscape scenery'] },
      { feel: '透明呼吸', channel: 'surface', promptPhrase: 'translucent watercolor glazes letting the ink outline show through', avoidWords: ['opaque gouache', 'glossy plastic'] },
      { feel: '一矿一色', channel: 'color', promptPhrase: 'amethyst violet, azurite blue and pyrite gold each holding its own zone', avoidWords: ['rainbow mixing', 'saturated background'] },
    ],
    negativeDiscipline: [
      { avoid: 'glowing or plastic gem rendering', insteadSay: 'matte translucent watercolor glazes', severity: 'hard' },
      { avoid: 'landscape scenery treatment', insteadSay: 'specimen display composition on neutral ground', severity: 'hard' },
      { avoid: 'opaque paint covering the linework', insteadSay: 'transparent washes over visible copperplate outline', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米灰底 #E6DDC7 大留白、铜版细线+透明罩染、棱面高光留白、下方产地标注区。同系列同批生成并冻结 model/size/quality；晶形几何词汇（立方/六方/单斜）逐图声明；修改时声明 keep glaze translucency and specimen layout, change only the mineral species。',
    design: `# DESIGN：古典矿物图谱（wc-mineralogy-plate）v1.0

## 一、风格宣言与来源

- 第一眼感觉：几块几何晶体像宝石标本般悬浮在页面上，棱面透着水彩画出的通透光泽。
- 来源考证：詹姆斯·索尔比《英国矿物学》（James Sowerby, British Mineralogy, 1802-1817）等 19 世纪矿物学图版：铜版线稿打底、透明水彩表现晶体的半透明与光泽，中性底衬托晶簇。
- 温度性格：中性偏冷；通透、几何、矿物博物。它相信耐心的透明罩染胜过一切特效。
- 适用：矿物学与地质、晶体结构、宝石与材料、颜料化学、博物馆藏；不适用：山水风景与炫光宝石广告。

## 二、复刻钥匙

1. 几何多面体晶形 + 棱面高光留白。
2. 铜版线稿 + 透明水彩罩染（颜料颗粒沉淀）。
3. 标本陈列构图 + 矿物名与产地标注。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E6DDC7 | 页面米灰中性衬底 |
| 主色 | #33291E | 晶棱墨线（铜版轮廓） |
| 次色 | #2E5A88 | 蓝铜矿 azurite 蓝晶 |
| 强调一 | #7A5A9B | 紫水晶/萤石 |
| 强调二 | #C9A23B | 黄铁金（金属矿光泽） |
| 辅助 | #C9CBC2 | 石英灰白（透明晶体高光） |

- 规律：中性米灰底；晶体用透明多层罩染表现半透明；每种矿物一主色相；棱面高光留白/浅灰；金属矿加金黄提亮。

## 四、光线模型

- 柔和斜上光表现晶面反光，高光留白，无硬投影；仅底部极浅接触影。调色名：specimen-soft-top。

## 五、质感与年代伪影

- 主纹理：透明水彩罩染 + 颜料颗粒沉淀；颗粒 1 档（mineral pigment granulation）。
- 年代伪影：矿物颜料颗粒沉淀、图版编号与产地标注、米灰纸微黄、铜版线稿透出。

## 六、图形与线条语言

- 精确几何多面体（晶系）轮廓，直棱硬边；铜版细线勾棱、水彩罩染填面；晶簇成组排布，可配剖面/解理细节小图。

## 七、材质媒介宣称

- mediumClaim：copperplate outline with transparent watercolor glazes, mineral pigment granulation

## 八、构图版式

- 单晶或晶簇居中，标本式陈列；可配解理细节小图；页脚矿物名与产地标注；米底大留白（≥30%）。

## 九、字体图文

- 标题：思源宋体 Medium（标本标签衬线）；正文：思源宋体 / 思源黑体。图像生成默认 no text，矿物名标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "antique mineralogy plate in the style of Sowerby British Mineralogy, copperplate outline with transparent watercolor glazes on neutral cream paper, faceted crystal specimens rendered as translucent geometric polyhedra with faint white highlights on the facets, amethyst violet azurite blue and pyrite gold with quartz gray, mineral pigment granulation, soft top light showing crystal reflection with minimal shadow, specimen display composition with a small cleavage detail and hand-lettered mineral name below, patient scientific watercolor precision, no photorealism, no neon, no 3D render"
- 负面词：photorealism, 3D render, neon glow, opaque gouache, flat vector, cartoon, dark heavy shadow, glossy plastic, landscape scenery, digital gradient, saturated background, no text beyond the hand-lettered mineral name, no watermark
- 色板行：Palette: neutral cream #E6DDC7, ink outline #33291E, azurite blue #2E5A88, amethyst violet #7A5A9B, pyrite gold #C9A23B
- 冲突禁词：photorealistic / neon glow / 3d render / glossy plastic / landscape

## 十一、动效倾向

- 能量 calm；power2.out 稳落位。入场以自下升起（ent-rise）标本陈列、描边生长（ent-draw-on）勾晶棱；晶面反光用高亮扫过（emp-highlight-sweep）低速一次；晶簇 cho-stagger-list 错峰；转场用失焦叠化（trn-defocus-dissolve）轮换标本、缓推（cam-push-in）看解理。禁 3D 旋转炫技与弹跳。

## 十二、禁止项与验收清单

- 禁止发光/塑料质感；禁止风景化；禁止不透明厚涂盖线稿；禁止满饱和背景。
- 验收：晶形为可辨认多面体；罩染透出线稿；高光为留白而非白色厚涂；米底留白充足；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-gould-hummingbird',
    name: '古尔德蜂鸟谱',
    nameEn: 'Gould Hummingbird Gold-ground',
    category: '博物志',
    description:
      '金箔底上的蜂鸟喉羽像宝石般从翠绿变向洋红，石版细线勾出小巧灵动的悬停姿态，象牙高光点亮腹羽。维多利亚博物插画最炫目的金地传统，华丽、虹彩、珍宝感十足。',
    suitableFor: '鸟类虹彩与结构色、光学与色彩物理、热带生态、博物插画史、传粉生态',
    palette: {
      bg: '#C9A24B',
      primary: '#1E7A5A',
      secondary: '#5A4326',
      accent: ['#B0306A', '#1F6E72'],
    },
    fonts: { display: '方正清刻本悦宋（维多利亚图版气质）', body: '思源宋体 / 霞鹜文楷' },
    mood: ['华丽', '虹彩', '珍宝', '暖金'],
    forbidden: [
      '禁止哑光平涂喉羽，必须表现金属虹彩渐变',
      '禁止白底，金地是本风格身份',
      '禁止把蜂鸟画大失真，须小巧灵动',
      '禁止霓虹塑料光，须金箔+石版颗粒质感',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '珍宝匣气质：power2.inOut 柔滑连续，虹彩变化无跳变',
      entranceStyle: '模糊聚焦（ent-blur-focus）蜂鸟从金光中聚焦亮相 + 轻微弹性放大（ent-pop-scale）',
      transitionStyle: '颜色继承（trn-color-carry）以金底连续承接 + 失焦叠化（trn-defocus-dissolve）',
      notes: '金地与喉羽必须挂高亮扫过（emp-highlight-sweep）表现角度变色（招牌）；悬停用 amb-float-drift 微幅；禁硬切',
    },
    mediumClaim: 'hand-colored lithograph with gold-leaf metallic ground, iridescent glaze',
    texture: {
      heroTexture: '金箔/金粉底金属微闪',
      secondary: ['石版细羽线', '虹彩罩染'],
      grainLevel: 1,
      grainPromptWord: 'gold-leaf metallic grain with lithographic tooth',
      edgeQuality: '细石版线轮廓 + 虹彩渐变羽区',
      agingLevel: 'Victorian plate patina（金地微氧化）',
    },
    lighting: {
      model: '金地反光为主，虹彩随角度变色，柔光无硬影（gold-ground reflection, angle-dependent iridescent sheen）',
      shadow: '无硬影',
      gradeName: 'gold-iridescent',
    },
    eraArtifacts: ['金地微氧化', '石版颗粒', '铜版体学名', '维多利亚图版装帧感'],
    promptKit: {
      styleSuffix:
        'John Gould hummingbird monograph plate, hand-colored lithograph on a metallic gold-leaf ground, one to three small hummingbirds perched on a flowering branch, iridescent gorget feathers shifting from emerald green to jewel magenta with metallic sheen, fine lithographic feather lines, teal and crimson iridescence against warm gold background, ivory highlights on the belly, soft light with angle-dependent shimmer and no hard shadow, Victorian ornithological opulence, species name in copperplate script, no photorealism, no flat vector, no neon plastic',
      negativePrompt:
        'photorealism, 3D render, flat vector, matte flat color, neon plastic, harsh shadow, white background, cartoon, digital gradient banding, oversized birds, blurry, no text beyond the copperplate species name, no watermark',
      paletteLine:
        'Palette: gold-leaf ground #C9A24B, iridescent emerald #1E7A5A, dark copper #5A4326, jewel magenta #B0306A, peacock teal #1F6E72',
      bannedWords: ['flat vector', 'matte', 'neon plastic', 'photorealistic', 'white background'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C9A24B',
        '--primary': '#1E7A5A',
        '--secondary': '#5A4326',
        '--accent': '#B0306A',
        '--accent-2': '#1F6E72',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '华丽而珍宝，像打开一只镶金的维多利亚标本匣',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'jewel-box opulence, iridescent wonder, Victorian ornithological splendor',
    },
    temperature: {
      axis: 'warm',
      register: 'gold-ground-warm',
      kelvinHint: '',
      promptWords: 'warm gold-leaf radiance setting off cool emerald and magenta iridescence',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'gold leaf under lithographic ink',
      imperfection: 'gold-ground micro-oxidation, lithographic tooth',
      promptWords: 'gold-leaf metallic grain, iridescent glaze, fine lithographic feather lines',
    },
    referenceAnchors: [
      { term: 'John Gould hummingbird monograph', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Gould 锚会带出蜂鸟+花枝+金地组合——正是本体；非蜂鸟主体时保留金地石版语法并声明主体' },
      { term: 'gold-leaf illuminated plate', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能拉向宗教手抄本装饰边框，需保持博物图版排版' },
    ],
    lightingScript: {
      keySource: 'gold ground reflection',
      direction: 'ambient with angle-dependent shimmer',
      quality: 'soft',
      fillAndShadow: 'no hard shadows, iridescence shifts with viewing angle',
      rim: 'ivory highlights on belly feathers',
      atmosphere: 'warm gilded air',
      contrastRatio: 'jewel tones on radiant gold',
      promptLine: 'soft light with angle-dependent iridescent shimmer, gold-ground reflection, no hard shadow',
    },
    feelLexicon: [
      { feel: '虹彩奇迹', channel: 'color', promptPhrase: 'gorget feathers shifting from emerald green to jewel magenta', avoidWords: ['matte flat color', 'single hue feathers'] },
      { feel: '金地供奉', channel: 'surface', promptPhrase: 'metallic gold-leaf ground glowing behind the specimens', avoidWords: ['white background', 'plain paper'] },
      { feel: '小巧灵动', channel: 'composition', promptPhrase: 'tiny hovering hummingbirds poised on a flowering branch', avoidWords: ['oversized birds', 'static profile'] },
    ],
    negativeDiscipline: [
      { avoid: 'matte flat throat feathers', insteadSay: 'metallic iridescent gradient with angle shift', severity: 'hard' },
      { avoid: 'white background', insteadSay: 'full gold-leaf metallic ground', severity: 'hard' },
      { avoid: 'neon plastic sheen', insteadSay: 'gold-leaf patina with lithographic grain', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：金箔底 #C9A24B、石版细羽线、虹彩喉羽翠绿↔洋红、象牙腹部高光、下方学名。同系列同批生成并冻结 model/size/quality；金地氧化程度全片一致；修改时声明 keep gold ground and iridescence recipe, change only the species and flower。',
    design: `# DESIGN：古尔德蜂鸟谱（wc-gould-hummingbird）v1.0

## 一、风格宣言与来源

- 第一眼感觉：几只蜂鸟停在金光闪闪的底子上，喉羽像宝石一样从洋红到翠绿地变色。
- 来源考证：约翰·古尔德《蜂鸟科专著》（John Gould, A Monograph of the Trochilidae, 1849-1861），以金箔/金色底层模拟蜂鸟喉羽虹彩金属光泽的手工上色石版画，是维多利亚博物插画中最炫目的「金地」传统。
- 温度性格：暖；华丽、虹彩、珍宝感。它相信结构色的物理奇迹值得用金箔来供奉。
- 适用：鸟类虹彩与结构色、光学与色彩物理、热带生态、博物插画史、传粉生态；不适用：冷静临床图解与极简矢量。

## 二、复刻钥匙

1. 金箔金属底：金地满铺是身份。
2. 喉羽绿—洋红虹彩金属渐变：同一羽区随角度变色是灵魂。
3. 石版细羽线 + 花枝栖姿：小巧灵动、1-3 只成组。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #C9A24B | 金箔金属金地 |
| 主色 | #1E7A5A | 虹彩翠绿（喉羽/背羽） |
| 次色 | #5A4326 | 深底暗铜（金地阴影/枝干） |
| 强调一 | #B0306A | 宝石洋红（gorget 变色红紫） |
| 强调二 | #1F6E72 | 孔雀蓝绿（次级虹彩） |
| 辅助 | #EDE2C4 | 象牙高光（腹羽） |

- 规律：金地为绝对主调；虹彩羽色高饱和且带金属渐变（绿到洋红渐变是灵魂）；冷绿蓝与暖洋红在金底上碰撞。

## 四、光线模型

- 金地反光为主，虹彩随角度变色，柔光无硬影。调色名：gold-iridescent。

## 五、质感与年代伪影

- 主纹理：金箔/金粉底金属微闪；颗粒 1 档（gold-leaf metallic grain with lithographic tooth）。
- 年代伪影：金地微氧化、石版颗粒、铜版体学名、维多利亚图版装帧感。

## 六、图形与线条语言

- 细石版线勾羽片，形体写实小巧；喉羽用小三角/鳞片状金属反光块；姿态灵动悬停或栖枝。

## 七、材质媒介宣称

- mediumClaim：hand-colored lithograph with gold-leaf metallic ground, iridescent glaze

## 八、构图版式

- 1-3 只蜂鸟栖于开花枝条，金地满铺背景；喉羽朝向光以显虹彩；下方细枝与花；学名以铜版体标注。

## 九、字体图文

- 标题：方正清刻本悦宋（维多利亚图版气质）；正文：思源宋体 / 霞鹜文楷。图像生成默认 no text，学名标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "John Gould hummingbird monograph plate, hand-colored lithograph on a metallic gold-leaf ground, one to three small hummingbirds perched on a flowering branch, iridescent gorget feathers shifting from emerald green to jewel magenta with metallic sheen, fine lithographic feather lines, teal and crimson iridescence against warm gold background, ivory highlights on the belly, soft light with angle-dependent shimmer and no hard shadow, Victorian ornithological opulence, species name in copperplate script, no photorealism, no flat vector, no neon plastic"
- 负面词：photorealism, 3D render, flat vector, matte flat color, neon plastic, harsh shadow, white background, cartoon, digital gradient banding, oversized birds, blurry, no text beyond the copperplate species name, no watermark
- 色板行：Palette: gold-leaf ground #C9A24B, iridescent emerald #1E7A5A, dark copper #5A4326, jewel magenta #B0306A, peacock teal #1F6E72
- 冲突禁词：flat vector / matte / neon plastic / photorealistic / white background

## 十一、动效倾向

- 能量 medium；power2.inOut 柔滑。入场以模糊聚焦（ent-blur-focus）从金光中亮相、轻微 ent-pop-scale；金地与喉羽挂高亮扫过（emp-highlight-sweep）表现角度变色（招牌动效）；悬停用 amb-float-drift 微幅；转场用颜色继承（trn-color-carry）让金底连续承接、失焦叠化（trn-defocus-dissolve）换页。禁硬切与哑光静止。

## 十二、禁止项与验收清单

- 禁止哑光平涂喉羽；禁止白底；禁止蜂鸟比例失真；禁止霓虹塑料光。
- 验收：金地占比 >40%；喉羽有绿-洋红渐变；蜂鸟小巧（单只 <1/4 画幅）；石版颗粒可感；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-cellarius-celestial',
    name: '巴洛克天球图',
    nameEn: 'Cellarius Celestial Atlas',
    category: '博物志',
    description:
      '深蓝夜幕上金色天球一圈圈嵌套旋转，黄道放射、象牙星点连缀成座，四角坐着拟人星座与天文学家，涡卷图框华丽收边。荷兰黄金时代的宇宙秩序感，冷底暖饰、博学庄严。',
    suitableFor: '天文学史、星座与黄道、宇宙模型演变（地心/日心）、历法、科学与文化',
    palette: {
      bg: '#16305B',
      primary: '#C9A24B',
      secondary: '#E9D8A6',
      accent: ['#9B3B2E', '#4E7C6A'],
    },
    fonts: { display: '方正清刻本悦宋（巴洛克题铭衬线）', body: '思源宋体 / 霞鹜文楷' },
    mood: ['华丽', '宇宙秩序', '博学', '庄严'],
    forbidden: [
      '禁止现代扁平/HUD 科技感（这是巴洛克手工星图）',
      '禁止摄影星空，须铜版手绘星点',
      '禁止去掉涡卷图框与拟人星座（华丽是本体）',
      '禁止浅色底，须深蓝夜幕',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '天球仪式感：power2.inOut 匀缓旋转，同心环各自恒速、绝不弹跳',
      entranceStyle: '描边生长（ent-draw-on）金线天球环逐圈画出 + 模糊聚焦（ent-blur-focus）拟人星座浮现',
      transitionStyle: '缩放穿越（trn-zoom-through）沿同心天球层层深入 + 失焦叠化（trn-defocus-dissolve）',
      notes: '星点用光晕呼吸（amb-glow-pulse）极低频微亮；星座连线 cho-stagger-list 逐座点亮；禁 HUD 扫描线动效',
    },
    mediumClaim: 'copperplate celestial engraving, hand-tinted, aged parchment texture',
    texture: {
      heroTexture: '铜版雕刻线 + 羊皮纸纹',
      secondary: ['手工上色微越界', '金线反光'],
      grainLevel: 1,
      grainPromptWord: 'aged parchment grain',
      edgeQuality: '精密同心圆刻线 + 涡卷装饰曲线',
      agingLevel: 'aged parchment（羊皮纸陈旧）',
    },
    lighting: {
      model: '无写实光，金环反光+深蓝底自带庄严，星点如灯箱微亮（gold-line reflection on deep blue, glowing star points）',
      shadow: '无投影',
      gradeName: 'baroque-celestial',
    },
    eraArtifacts: ['羊皮纸陈旧纹理', '铜版刻线压痕', '拉丁题铭与涡卷 cartouche', '手工上色微越界'],
    promptKit: {
      styleSuffix:
        'Andreas Cellarius Harmonia Macrocosmica celestial chart, Dutch golden age copperplate engraving hand-tinted on aged parchment, concentric celestial spheres and radiating zodiac lines in gold over a deep blue night ground, personified constellation figures and seated astronomers in the corners, ornate scrollwork cartouche and Latin titling, ivory star points scattered into constellations, crimson and verdigris accents on the figures, baroque cosmic order and scholarly opulence, no realistic light, no photorealism, no modern vector, no neon',
      negativePrompt:
        'photorealism, 3D render, modern vector, neon glow, flat minimal, satellite photo, telescope photograph, clean white background, lens flare, digital gradient, sci-fi hud, no text beyond the Latin cartouche titling, no watermark',
      paletteLine:
        'Palette: deep night blue #16305B, chart gold #C9A24B, parchment cream #E9D8A6, cinnabar red #9B3B2E, verdigris green #4E7C6A',
      bannedWords: ['hud', 'sci-fi', 'photorealistic', 'neon', 'satellite', 'lens flare'],
    },
    rendering: {
      cssVars: {
        '--bg': '#16305B',
        '--primary': '#C9A24B',
        '--secondary': '#E9D8A6',
        '--accent': '#9B3B2E',
        '--accent-2': '#4E7C6A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '庄严而华丽，像一座镶金边的巴洛克宇宙钟',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'baroque cosmic order, scholarly opulence, gilded celestial ceremony',
    },
    temperature: {
      axis: 'cool',
      register: 'night-gilded-cool',
      kelvinHint: '',
      promptWords: 'deep night blue ground warmed by chart gold and parchment cream',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'engraved parchment with gold ink',
      imperfection: 'parchment aging, hand-tint slightly over the lines',
      promptWords: 'aged parchment grain, copperplate line impressions, gold-line sheen',
    },
    referenceAnchors: [
      { term: 'Cellarius Harmonia Macrocosmica', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Cellarius 锚会带出同心天球、拟人星座与四角天文学家——正是本体；地图外主体需声明并保留金线+深蓝语法' },
      { term: 'Dutch golden age engraving', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加航海船只与港口边饰，纯天文主题需声明 celestial chart only' },
    ],
    lightingScript: {
      keySource: 'none: gold-line reflection and glowing star points',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, hierarchy via gold-on-blue contrast',
      rim: 'faint glow halo on ivory star points',
      atmosphere: 'solemn night-chart stillness',
      contrastRatio: 'gold on deep blue, ornament-dense',
      promptLine: 'no realistic light, gold linework gleaming on deep blue, star points glowing like tiny lanterns',
    },
    feelLexicon: [
      { feel: '宇宙秩序', channel: 'composition', promptPhrase: 'nested concentric celestial spheres with radiating zodiac lines', avoidWords: ['free scatter', 'modern hud'] },
      { feel: '巴洛克博学', channel: 'composition', promptPhrase: 'personified constellations and seated astronomers in ornate corners', avoidWords: ['minimal empty corners'] },
      { feel: '金蓝庄严', channel: 'color', promptPhrase: 'chart gold and parchment cream over solemn deep blue', avoidWords: ['neon glow', 'pastel'] },
    ],
    negativeDiscipline: [
      { avoid: 'modern flat or sci-fi HUD look', insteadSay: 'baroque hand-engraved celestial chart', severity: 'hard' },
      { avoid: 'photographic starfield', insteadSay: 'hand-placed ivory star points on engraved parchment', severity: 'hard' },
      { avoid: 'removing cartouche and figures', insteadSay: 'ornate scrollwork frame with personified constellations', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深蓝夜幕 #16305B、金线同心天球、涡卷图框+拟人星座、羊皮纸做旧。同系列同批生成并冻结 model/size/quality；宇宙模型（地心/日心）逐图声明；修改时声明 keep gold-on-blue engraving grammar and cartouche frame, change only the cosmological diagram。',
    design: `# DESIGN：巴洛克天球图（wc-cellarius-celestial）v1.0

## 一、风格宣言与来源

- 第一眼感觉：深蓝夜幕上一圈圈金色天球嵌套旋转，边角坐着拟人化的天文学家与星座神话。
- 来源考证：安德烈亚斯·塞拉里乌斯《和谐大宇宙》（Andreas Cellarius, Harmonia Macrocosmica, 1660），荷兰黄金时代铜版手工上色星图：同心天球、黄道十二宫、拟人星座与托勒密/哥白尼体系图解，涡卷装饰华丽。
- 温度性格：冷底暖饰；华丽、宇宙秩序、巴洛克博学。它相信宇宙模型本身就是一件值得镶金边的艺术品。
- 适用：天文学史、星座黄道、宇宙模型演变、历法、科学与文化；不适用：现代航天 HUD、望远镜摄影题。

## 二、复刻钥匙

1. 深蓝底 + 金线同心天球与黄道放射线。
2. 拟人星座 + 涡卷 cartouche 装饰图框。
3. 铜版手工上色羊皮纸质感。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #16305B | 深天蓝夜空/天球底 |
| 主色 | #C9A24B | 星图金（天球环、刻度、星座线） |
| 次色 | #E9D8A6 | 羊皮米（图框/卷云装饰） |
| 强调一 | #9B3B2E | 朱砂红（拟人服饰/焦点） |
| 强调二 | #4E7C6A | 铜绿（大地/次级装饰） |
| 辅助 | #EDE4CC | 象牙星白（星点/高光） |

- 规律：深蓝为宇宙底，金线勾天球与黄道为骨架，羊皮米做装饰框与卷云，朱砂红与铜绿点缀拟人人物；星点象牙白疏密成座。

## 四、光线模型

- 无写实光；金环反光与深蓝底自带庄严，星点如灯箱微亮。调色名：baroque-celestial。

## 五、质感与年代伪影

- 主纹理：铜版雕刻线 + 羊皮纸纹；颗粒 1 档（aged parchment grain）。
- 年代伪影：羊皮纸陈旧纹理、铜版刻线压痕、拉丁题铭与涡卷 cartouche、手工上色微越界。

## 六、图形与线条语言

- 精密同心圆与椭圆轨道、放射黄道线；星座连线 + 拟人形象；涡卷 cartouche 装饰框；对称几何为主、装饰曲线为辅。

## 七、材质媒介宣称

- mediumClaim：copperplate celestial engraving, hand-tinted, aged parchment texture

## 八、构图版式

- 圆形天球居中满构图，同心嵌套；四角拟人天文学家/星座神话；涡卷图框与题铭；深蓝铺满、金线织网。

## 九、字体图文

- 标题：方正清刻本悦宋（巴洛克题铭衬线）；正文：思源宋体 / 霞鹜文楷。图像生成默认 no text，题铭由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Andreas Cellarius Harmonia Macrocosmica celestial chart, Dutch golden age copperplate engraving hand-tinted on aged parchment, concentric celestial spheres and radiating zodiac lines in gold over a deep blue night ground, personified constellation figures and seated astronomers in the corners, ornate scrollwork cartouche and Latin titling, ivory star points scattered into constellations, crimson and verdigris accents on the figures, baroque cosmic order and scholarly opulence, no realistic light, no photorealism, no modern vector, no neon"
- 负面词：photorealism, 3D render, modern vector, neon glow, flat minimal, satellite photo, telescope photograph, clean white background, lens flare, digital gradient, sci-fi hud, no text beyond the Latin cartouche titling, no watermark
- 色板行：Palette: deep night blue #16305B, chart gold #C9A24B, parchment cream #E9D8A6, cinnabar red #9B3B2E, verdigris green #4E7C6A
- 冲突禁词：hud / sci-fi / photorealistic / neon / satellite / lens flare

## 十一、动效倾向

- 能量 calm；power2.inOut 匀缓，同心环各自恒速旋转。入场以描边生长（ent-draw-on）逐圈画出金环、模糊聚焦（ent-blur-focus）浮现拟人星座；星点 amb-glow-pulse 极低频微亮、星座 cho-stagger-list 逐座点亮；转场用缩放穿越（trn-zoom-through）沿天球层层深入。禁弹跳、HUD 扫描线与镜头光斑。

## 十二、禁止项与验收清单

- 禁止现代扁平/HUD 科技感；禁止摄影星空；禁止去掉涡卷图框与拟人星座；禁止浅色底。
- 验收：深蓝底 + 金线骨架成立；同心结构清晰；四角装饰存在；星点手绘感；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-to-mappamundi',
    name: '中世纪世界图',
    nameEn: 'Medieval T-O Mappa Mundi',
    category: '博物志',
    description:
      '一张圆形羊皮地图：东在上、耶路撒冷居正中，T 形水域把世界分成三洲，城市画成小塔楼、海洋画成波纹带，朱砂与泥金点出神圣。象征而非精确的中世纪宇宙观，古拙温暖。',
    suitableFor: '地图学史、中世纪世界观、宗教与科学、地理认知演变、抄本文化',
    palette: {
      bg: '#E6D2A2',
      primary: '#5A4326',
      secondary: '#5E7C5C',
      accent: ['#B2402C', '#C9A23B'],
    },
    fonts: { display: '思源宋体 Heavy（抄本题铭气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['神圣', '象征', '古拙', '抄本'],
    forbidden: [
      '使用尊重边界：呈现宗教宇宙观时作历史图像呈现，不改写为当代教义主张',
      '禁止地理精确/透视（这是象征宇宙观图解）',
      '禁止渐变与写实光影，须平涂',
      '禁止现代图标，城市须符号化塔楼',
      '禁止方位以北为上，须东方朝上、圣地居中',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '抄本翻阅感：power2.out 稳落位，符号逐个盖章式出现，无惯性漂移',
      entranceStyle: '遮罩揭示（ent-mask-reveal）圆形世界如展开羊皮卷 + 弹性放大（ent-pop-scale）塔楼符号盖章式落位',
      transitionStyle: '世界横移（trn-world-pan）在圆图内巡游 + 遮罩擦除（trn-wipe-mask）换区域',
      notes: '圣地泥金用 emp-accent-pulse 点亮一次；符号群 cho-stagger-list 错峰盖章；禁卫星缩放与现代地图动效',
    },
    mediumClaim: 'illuminated manuscript on vellum, egg tempera and gold leaf, aged stains',
    texture: {
      heroTexture: '羊皮纸旧皮斑渍 + 蛋彩平涂',
      secondary: ['泥金反光', '铁胆墨线'],
      grainLevel: 2,
      grainPromptWord: 'aged vellum stains and fiber',
      edgeQuality: '粗墨轮廓硬边 + 平涂色块',
      agingLevel: 'heavily aged vellum（旧皮斑渍明显）',
    },
    lighting: {
      model: '无光影平涂，金箔反光为唯一「光」（flat shadeless illumination, gold-leaf reflection as the only light）',
      shadow: '无投影',
      gradeName: 'illuminated-flat',
    },
    eraArtifacts: ['旧羊皮斑渍与皱痕', '泥金局部剥落', '环绕拉丁文字', '抄本朱笔标线'],
    promptKit: {
      styleSuffix:
        'medieval T-O mappa mundi in illuminated manuscript style, egg tempera and gold leaf on aged vellum, a circular world divided by a T-shaped body of water into three continents with Jerusalem at the center and east at the top, cities drawn as symbolic towers and seas as wavy bands, thick ink outlines with flat unshaded color, cinnabar red and gold leaf for sacred emphasis, verdigris and lapis water, encircling script and saintly figures in the corners, symbolic not geographic, aged parchment stains, no photorealism, no perspective, no modern cartography',
      negativePrompt:
        'photorealism, 3D render, accurate geography, satellite view, linear perspective, gradient shading, modern vector icons, clean white paper, neon, cast shadow, contour lines, no text beyond the encircling manuscript script, no watermark',
      paletteLine:
        'Palette: aged vellum #E6D2A2, ink brown #5A4326, verdigris sea #5E7C5C, cinnabar red #B2402C, manuscript gold #C9A23B',
      bannedWords: ['satellite', 'accurate geography', 'perspective', 'modern icons', 'photorealistic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E6D2A2',
        '--primary': '#5A4326',
        '--secondary': '#5E7C5C',
        '--accent': '#B2402C',
        '--accent-2': '#C9A23B',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '神圣而古拙，像一页把世界观画进圆里的中世纪抄本',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'sacred symbolic geography, manuscript solemnity, naive medieval charm',
    },
    temperature: {
      axis: 'warm',
      register: 'vellum-illuminated-warm',
      kelvinHint: '',
      promptWords: 'aged vellum warmth with cinnabar and manuscript-gold sacred accents',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'stained aged vellum with tempera',
      imperfection: 'vellum stains, creases, flaking gold leaf',
      promptWords: 'aged vellum stains and fiber, flat egg tempera, gold-leaf glints',
    },
    referenceAnchors: [
      { term: 'Hereford Mappa Mundi', type: 'era', strength: 'primary', legality: 'caution', contentLeak: '宗教历史图像锚：会带出圣像人物与拉丁环文；按尊重边界仅作历史图像呈现，不作当代教义主张' },
      { term: 'illuminated manuscript tempera', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加花体首字母与页缘藤蔓装饰，地图主体需保持圆图结构' },
    ],
    lightingScript: {
      keySource: 'none: flat shadeless illumination',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, gold-leaf reflection as the only light event',
      rim: 'none',
      atmosphere: 'quiet scriptorium air',
      contrastRatio: 'flat tempera blocks on vellum',
      promptLine: 'flat unshaded manuscript color, gold leaf catching light as the only highlight',
    },
    feelLexicon: [
      { feel: '象征宇宙', channel: 'composition', promptPhrase: 'a circular world split by a T-shaped sea with east at the top', avoidWords: ['accurate geography', 'north-up map'] },
      { feel: '符号城邦', channel: 'composition', promptPhrase: 'cities as tiny symbolic towers and seas as wavy bands', avoidWords: ['modern icons', 'satellite view'] },
      { feel: '圣地泥金', channel: 'color', promptPhrase: 'cinnabar red and gold leaf reserved for sacred emphasis', avoidWords: ['neon', 'gradient shading'] },
    ],
    negativeDiscipline: [
      { avoid: 'treating it as modern doctrine', insteadSay: 'historical worldview image presented as cartographic history', severity: 'hard' },
      { avoid: 'geographic accuracy and perspective', insteadSay: 'symbolic T-O structure with Jerusalem centered', severity: 'hard' },
      { avoid: 'gradient and realistic shading', insteadSay: 'flat egg tempera blocks with thick ink outlines', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：旧羊皮 #E6D2A2、东上圆图 T 形三分、塔楼符号词汇、金只给圣地、重度做旧。同系列同批生成并冻结 model/size/quality；斑渍程度全片一致；修改时声明 keep T-O structure and manuscript flatness, change only the depicted region details。',
    design: `# DESIGN：中世纪世界图（wc-to-mappamundi）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一张圆形羊皮地图，东在上、耶路撒冷在正中，城市和怪兽用金红朱笔画成符号而非写实。
- 来源考证：中世纪 T-O 世界图（如 Hereford、Ebstorf Mappa Mundi，13 世纪），羊皮纸泥金抄本地图：圆形世界被 T 形水域分为亚欧非三洲，耶路撒冷居中、以东为上，非地理精确而是基督教宇宙观图解。
- 使用尊重说明：呈现宗教宇宙观时作历史图像呈现，不改写为当代教义主张；作为地图学史与认知史材料使用。
- 温度性格：暖；神圣、象征、抄本古拙。它相信地图首先是世界观，其次才是地理。
- 适用：地图学史、中世纪世界观、宗教与科学、地理认知演变、抄本文化；不适用：需要精确地理与现代制图规范的题。

## 二、复刻钥匙

1. 圆形东上、耶路撒冷居中的 T 形三分结构。
2. 羊皮泥金蛋彩平涂（金只给圣地）。
3. 塔楼/波纹符号化 + 环绕文字。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E6D2A2 | 羊皮米黄 |
| 主色 | #5A4326 | 铁胆墨棕（抄本墨线/文字） |
| 次色 | #5E7C5C | 铜绿海（水域/大地） |
| 强调一 | #B2402C | 朱砂红（城墙、边框、重点） |
| 强调二 | #C9A23B | 泥金（圣地/装饰金） |
| 辅助 | #2E4E86 | 青金蓝（河海/圣像袍） |

- 规律：暖羊皮底；朱砂红 + 泥金是权威与神圣色；铜绿/青金标水域；平涂无渐变，色块间以墨线分隔；金只给圣地。

## 四、光线模型

- 无光影平涂，金箔反光为唯一「光」。调色名：illuminated-flat。

## 五、质感与年代伪影

- 主纹理：羊皮纸旧皮斑渍 + 蛋彩平涂；颗粒 2 档（aged vellum stains and fiber）。
- 年代伪影：旧羊皮斑渍与皱痕、泥金局部剥落、环绕拉丁文字、抄本朱笔标线。

## 六、图形与线条语言

- 粗墨轮廓 + 平涂色块；城市/山脉/生物高度符号化（塔=城、波纹=海）；圆形外框 + T 形内分；文字与图共生。

## 七、材质媒介宣称

- mediumClaim：illuminated manuscript on vellum, egg tempera and gold leaf, aged stains

## 八、构图版式

- 正圆世界满构图、东方朝上、耶路撒冷居中；外圈文字/圣像环绕；对称三分；四角风神/福音符号；密集符号满铺。

## 九、字体图文

- 标题：思源宋体 Heavy（抄本题铭气质）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，环绕注记由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "medieval T-O mappa mundi in illuminated manuscript style, egg tempera and gold leaf on aged vellum, a circular world divided by a T-shaped body of water into three continents with Jerusalem at the center and east at the top, cities drawn as symbolic towers and seas as wavy bands, thick ink outlines with flat unshaded color, cinnabar red and gold leaf for sacred emphasis, verdigris and lapis water, encircling script and saintly figures in the corners, symbolic not geographic, aged parchment stains, no photorealism, no perspective, no modern cartography"
- 负面词：photorealism, 3D render, accurate geography, satellite view, linear perspective, gradient shading, modern vector icons, clean white paper, neon, cast shadow, contour lines, no text beyond the encircling manuscript script, no watermark
- 色板行：Palette: aged vellum #E6D2A2, ink brown #5A4326, verdigris sea #5E7C5C, cinnabar red #B2402C, manuscript gold #C9A23B
- 冲突禁词：satellite / accurate geography / perspective / modern icons / photorealistic

## 十一、动效倾向

- 能量 calm；power2.out 盖章式落位。入场以遮罩揭示（ent-mask-reveal）展开羊皮卷、塔楼符号 ent-pop-scale 逐个落位；圣地泥金 emp-accent-pulse 点亮一次；符号群 cho-stagger-list 错峰；转场用世界横移（trn-world-pan）在圆图内巡游、遮罩擦除（trn-wipe-mask）换区域。禁卫星缩放、现代地图飞行动效。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——宗教宇宙观作历史图像呈现，不作当代教义主张。
- 禁止地理精确/透视；禁止渐变与写实光影；禁止现代图标；禁止以北为上。
- 验收：圆形 T-O 结构可辨；东方朝上；金只出现在圣地与装饰；羊皮斑渍可见；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-hypsometric-contour',
    name: '分层设色地形图',
    nameEn: 'Hypsometric Contour Map',
    category: '博物志',
    description:
      '山脉被一层层等高色带包裹：谷地的绿渐升为丘陵黄、高山赭，水域一律沉静的蓝，细棕等高线同心缠绕其上，西北晕渲托出体积。克制理性的制图美学，精确、层叠、可信。',
    suitableFor: '地形与地貌、海拔与气候带、地理制图、流域水系、地质构造',
    palette: {
      bg: '#EFE7D2',
      primary: '#4A3B2A',
      secondary: '#7FA96B',
      accent: ['#9C6B3F', '#3E7CA6'],
    },
    fonts: { display: '思源黑体 Medium（制图注记气质）', body: '思源黑体 / MiSans（高程数字用等宽感）' },
    mood: ['精确', '层叠', '理性', '制图'],
    forbidden: [
      '禁止卫星照片/3D 地形（这是平面分层设色图）',
      '禁止随意配色，色带须严格对应高程梯度',
      '禁止省略等高线纹理与图例',
      '禁止透视鸟瞰，须正射平面',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '制图仪式感：power1.inOut 匀速稳进，如绘图笔沿等高线行走',
      entranceStyle: '描边生长（ent-draw-on）等高线逐圈画出 + 遮罩揭示（ent-mask-reveal）色带按高程逐层铺色',
      transitionStyle: '世界横移（trn-world-pan）沿地形巡览 + 缓推（cam-push-in）聚焦流域',
      notes: '色阶图例用 cho-stagger-list 逐档点亮；高程数字 emp-count-up 计数；禁 3D 起伏与透视旋转',
    },
    mediumClaim: 'printed hypsometric map, flat tint bands with fine contour lines and hill-shading',
    texture: {
      heroTexture: '平涂色带 + 细等高线网',
      secondary: ['纸纹', '西北向晕渲'],
      grainLevel: 1,
      grainPromptWord: 'fine map paper grain',
      edgeQuality: '色带硬边等高面 + 细棕线',
      agingLevel: 'clean atlas print（图集印刷微黄）',
    },
    lighting: {
      model: '斜向晕渲模拟西北光照山体，非真实光（northwest hill-shading relief, no realistic light source）',
      shadow: '仅晕渲阴影，无物体投影',
      gradeName: 'atlas-hypsometric',
    },
    eraArtifacts: ['图集纸微黄', '经纬网格与图廓', '比例尺与色阶图例条', '等高线高程注记'],
    promptKit: {
      styleSuffix:
        'hypsometric tinted topographic map, printed cartography on cream paper, terrain rendered in elevation color bands from lowland green through hill yellow to mountain ochre with blue water bodies, dense fine brown contour lines following the relief in concentric curves, northwest hill-shading for volume, a map frame with graticule grid scale bar and a hypsometric legend strip, elevation figures labeled along contours, precise flat printed tints, no photorealism, no satellite imagery, no 3D terrain render, no drop shadow',
      negativePrompt:
        'photorealism, satellite imagery, 3D terrain render, drop shadow, glossy, neon, painterly texture, perspective view, hand-drawn wobble, dark background, lens flare, no text beyond the map labels and elevation figures, no watermark',
      paletteLine:
        'Palette: cream map paper #EFE7D2, contour brown #4A3B2A, lowland green #7FA96B, mountain ochre #9C6B3F, water blue #3E7CA6',
      bannedWords: ['satellite', '3d terrain', 'perspective', 'photorealistic', 'glossy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE7D2',
        '--primary': '#4A3B2A',
        '--secondary': '#7FA96B',
        '--accent': '#9C6B3F',
        '--accent-2': '#3E7CA6',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '理性而可信，像图集里一页配色即数据的地形图',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'cartographic precision, layered elevation logic, atlas-grade trustworthiness',
    },
    temperature: {
      axis: 'neutral',
      register: 'atlas-print-neutral',
      kelvinHint: '',
      promptWords: 'cream map paper carrying earth-graded greens, ochres and calm water blue',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth atlas print paper',
      imperfection: 'fine map paper grain, slight print aging',
      promptWords: 'precise flat printed tints, fine contour line network',
    },
    referenceAnchors: [
      { term: 'hypsometric tint atlas cartography', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会带出图廓/经纬网/图例条排版——正是本体；纯地形特写时声明 no map frame' },
      { term: 'Swiss school hill-shading', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能拉向写实浮雕感，需锁定 flat printed tints 防止 3D 化' },
    ],
    lightingScript: {
      keySource: 'conventional northwest hill-shading',
      direction: 'from upper-left by cartographic convention',
      quality: 'soft',
      fillAndShadow: 'relief shading only, no object shadows',
      rim: 'none',
      atmosphere: 'clean print air',
      contrastRatio: 'stepped tint bands, gentle shading overlay',
      promptLine: 'northwest hill-shading for relief volume, flat tint bands otherwise, no realistic light source',
    },
    feelLexicon: [
      { feel: '高程叙事', channel: 'color', promptPhrase: 'elevation bands climbing from lowland green to mountain ochre', avoidWords: ['arbitrary colors', 'rainbow'] },
      { feel: '等高秩序', channel: 'surface', promptPhrase: 'dense fine brown contours curling in concentric rhythm', avoidWords: ['hand-drawn wobble', 'missing contours'] },
      { feel: '图例契约', channel: 'composition', promptPhrase: 'graticule frame with scale bar and hypsometric legend strip', avoidWords: ['frameless art print'] },
    ],
    negativeDiscipline: [
      { avoid: 'satellite imagery or 3D terrain', insteadSay: 'flat orthographic printed map tints', severity: 'hard' },
      { avoid: 'arbitrary decorative palette', insteadSay: 'colors strictly mapped to elevation gradient', severity: 'hard' },
      { avoid: 'perspective birds-eye view', insteadSay: 'strict orthographic plan view', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米纸 #EFE7D2、绿→黄→赭高程带+蓝水、细棕等高线、西北晕渲、图例条。同系列冻结色带分档数与图廓样式；同批生成并冻结 model/size/quality；修改时声明 keep hypsometric ramp and contour density, change only the terrain region。',
    design: `# DESIGN：分层设色地形图（wc-hypsometric-contour）v1.0

## 一、风格宣言与来源

- 第一眼感觉：山脉像被一层层等高色带包裹，从谷地的绿渐渐升到峰顶的褐，等高线细密缠绕。
- 来源考证：分层设色（hypsometric tint）地形制图传统：以等高线 + 按高程分层填色（低地绿、中高黄褐、高山棕、水域蓝），配晕渲（hill-shading），是 19-20 世纪地图集的经典地形表达法。
- 温度性格：中性；精确、层叠、制图理性。它相信配色即数据、图例即契约。
- 适用：地形与地貌、海拔与气候带、地理制图、流域水系、地质构造；不适用：卫星影像叙事与 3D 飞行漫游题。

## 二、复刻钥匙

1. 高程分层色带（绿→黄→赭）+ 蓝水域，色带严格对应高程梯度。
2. 密集细等高线 + 西北晕渲。
3. 图廓/经纬网格/比例尺/色阶图例四件套。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #EFE7D2 | 图纸奶白 |
| 主色 | #4A3B2A | 等高线棕（细线/注记） |
| 次色 | #7FA96B | 低地绿（平原/低海拔） |
| 强调一 | #9C6B3F | 高山赭（山地/高海拔） |
| 强调二 | #3E7CA6 | 水域蓝（河湖海） |
| 辅助 | #E3C56B | 中高黄（丘陵/中海拔） |

- 规律：色带严格对应高程梯度（绿→黄→赭由低到高），水域统一蓝；等高线细棕线叠于色带上；晕渲加深西北向阴影。

## 四、光线模型

- 斜向晕渲模拟西北光照山体，非真实光源；无物体投影。调色名：atlas-hypsometric。

## 五、质感与年代伪影

- 主纹理：平涂色带 + 细等高线网；颗粒 1 档（fine map paper grain）。
- 年代伪影：图集纸微黄、经纬网格与图廓、比例尺与色阶图例条、等高线高程注记。

## 六、图形与线条语言

- 密集等高线（细棕）为核心纹理，随地形起伏成同心缠绕；色带边界即等高面；点状聚落/线状水系符号规整。

## 七、材质媒介宣称

- mediumClaim：printed hypsometric map, flat tint bands with fine contour lines and hill-shading

## 八、构图版式

- 满铺地形，图廓 + 经纬网格 + 比例尺 + 图例色阶条；等高线注记高程数字；无中心焦点、以区域为主体。

## 九、字体图文

- 标题：思源黑体 Medium（制图注记气质）；正文：思源黑体 / MiSans，高程数字用等宽感。图像生成默认 no text，注记由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "hypsometric tinted topographic map, printed cartography on cream paper, terrain rendered in elevation color bands from lowland green through hill yellow to mountain ochre with blue water bodies, dense fine brown contour lines following the relief in concentric curves, northwest hill-shading for volume, a map frame with graticule grid scale bar and a hypsometric legend strip, elevation figures labeled along contours, precise flat printed tints, no photorealism, no satellite imagery, no 3D terrain render, no drop shadow"
- 负面词：photorealism, satellite imagery, 3D terrain render, drop shadow, glossy, neon, painterly texture, perspective view, hand-drawn wobble, dark background, lens flare, no text beyond the map labels and elevation figures, no watermark
- 色板行：Palette: cream map paper #EFE7D2, contour brown #4A3B2A, lowland green #7FA96B, mountain ochre #9C6B3F, water blue #3E7CA6
- 冲突禁词：satellite / 3d terrain / perspective / photorealistic / glossy

## 十一、动效倾向

- 能量 calm；power1.inOut 匀速，如绘图笔行走。入场以描边生长（ent-draw-on）逐圈画等高线、遮罩揭示（ent-mask-reveal）按高程逐层铺色带（低到高的铺色顺序即叙事）；图例 cho-stagger-list 逐档点亮、高程数字 emp-count-up；转场用世界横移（trn-world-pan）巡览与缓推（cam-push-in）聚焦流域。禁 3D 起伏、透视旋转与卫星缩放。

## 十二、禁止项与验收清单

- 禁止卫星照片/3D 地形；禁止色带脱离高程梯度；禁止省略等高线与图例；禁止透视鸟瞰。
- 验收：色带顺序绿→黄→赭无跳档；等高线连续闭合；图廓与图例齐全；正射平面视角；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-voyager-record',
    name: '旅行者金唱片',
    nameEn: 'Voyager Golden Record Diagram',
    category: '博物志',
    description:
      '一块金铜色金属板刻着极简象牙白线图形：放射状脉冲星地图、氢原子符号、简化人形，像写给外星文明的说明书。金属拉丝微光加大量深空留白，暖金外壳裹着冷静理性，星际庄严。',
    suitableFor: '星际探测与航天、SETI 与地外文明、基础物理符号、科学传播设计、宇宙定位',
    palette: {
      bg: '#1C1206',
      primary: '#C89B3C',
      secondary: '#7A5A24',
      accent: ['#EDE2C4', '#B23A2E'],
    },
    fonts: { display: '思源黑体 Light（科学符号极简）', body: 'MiSans / 思源黑体' },
    mood: ['极简', '符号', '星际', '庄严'],
    forbidden: [
      '禁止装饰化，图形须极简符号线刻',
      '禁止多彩，须金属金+线单色系',
      '禁止手绘抖动，须精确等宽刻线',
      '禁止满构图，须大量深空留白',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '探测器级冷静：power1.inOut 恒速精确，如机械刻针走线，零弹性',
      entranceStyle: '描边生长（ent-draw-on）刻线匀速画出是唯一入场语言，辅以模糊聚焦（ent-blur-focus）金盘浮现',
      transitionStyle: '缓推（cam-push-in）凑近刻线细节 + 硬切（trn-hard-cut）符号间干脆切换',
      notes: '金属反光用高亮扫过（emp-highlight-sweep）极慢扫一次；脉冲星放射线 cho-stagger-list 逐条生长；禁一切弹跳与装饰粒子',
    },
    mediumClaim: 'etched line diagram on gilded metal, thin engraved lines, brushed metal sheen',
    texture: {
      heroTexture: '金属拉丝微纹 + 凹刻线',
      secondary: ['金属斜反光渐变'],
      grainLevel: 1,
      grainPromptWord: 'brushed metal micro grain',
      edgeQuality: '精确等宽刻线，无填充无装饰',
      agingLevel: 'none（星际信物永远崭新）',
    },
    lighting: {
      model: '金属斜反光渐变，刻线因凹陷显暗，无环境影（raking reflection on gilded metal, engraved lines catching light）',
      shadow: '无投影',
      gradeName: 'gilded-raking',
    },
    eraArtifacts: ['金属拉丝纹', '刻线凹陷暗影', '1970 年代航天线刻图形语言'],
    promptKit: {
      styleSuffix:
        'NASA Voyager Golden Record cover diagram style, thin engraved ivory line work on a gilded golden metal plate against a deep brown-black space ground, minimalist scientific pictograms such as a pulsar map radiating from a center point, hydrogen hyperfine transition symbol, concentric circles and geometric angle notations, simplified human and atomic figures, brushed metal sheen with raking reflection, symbolic and universal, generous dark negative space, a single small red accent optional, no photorealism, no decorative texture, no neon, no 3D render',
      negativePrompt:
        'photorealism, 3D render, neon glow, decorative ornament, colorful, painterly, hand-drawn wobble, cartoon, gradient banding, cluttered, drop shadow, no text, no watermark',
      paletteLine:
        'Palette: deep space black-brown #1C1206, gilded metal #C89B3C, dark copper #7A5A24, engraved ivory #EDE2C4, signal red #B23A2E',
      bannedWords: ['decorative', 'colorful', 'ornament', 'photorealistic', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1C1206',
        '--primary': '#C89B3C',
        '--secondary': '#7A5A24',
        '--accent': '#EDE2C4',
        '--accent-2': '#B23A2E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '庄严而克制，像一封刻给外星文明的金属信',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'interstellar solemnity, universal symbolic clarity, engraved eternity',
    },
    temperature: {
      axis: 'warm',
      register: 'gilded-void-warm',
      kelvinHint: '',
      promptWords: 'warm gilded metal glow suspended in deep space darkness',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'brushed gilded metal plate',
      imperfection: 'brushed micro grain, engraved line recesses',
      promptWords: 'brushed metal sheen, thin engraved lines catching raking light',
    },
    referenceAnchors: [
      { term: 'Voyager Golden Record cover', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出脉冲星图/氢原子/人形符号词汇——正是本体；换主题时保留刻线语法并替换符号内容' },
      { term: '1970s NASA diagram language', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加任务徽章与字母编号，需声明 no readable text' },
    ],
    lightingScript: {
      keySource: 'raking light across the metal',
      direction: 'low-angle sweep',
      quality: 'hard',
      fillAndShadow: 'engraved recesses read dark, brushed surface gradients as the only shading',
      rim: 'metal edge catching a thin highlight',
      atmosphere: 'void-silent deep space',
      contrastRatio: 'ivory line on gold, plate on near-black',
      promptLine: 'raking reflection on gilded metal, engraved lines darkened by recess, deep space negative ground',
    },
    feelLexicon: [
      { feel: '星际问候', channel: 'composition', promptPhrase: 'a pulsar map radiating from one center point among minimalist pictograms', avoidWords: ['decorative ornament', 'clutter'] },
      { feel: '刻线永恒', channel: 'surface', promptPhrase: 'precise uniform engraved lines with no fill and no wobble', avoidWords: ['hand-drawn shake', 'painterly'] },
      { feel: '深空留白', channel: 'composition', promptPhrase: 'generous dark negative space around the golden plate', avoidWords: ['full-frame busy', 'starfield backdrop'] },
    ],
    negativeDiscipline: [
      { avoid: 'decorative ornamentation', insteadSay: 'minimalist scientific pictogram engraving', severity: 'hard' },
      { avoid: 'multicolor treatment', insteadSay: 'gilded metal and ivory line monochrome with optional single red', severity: 'hard' },
      { avoid: 'hand-drawn wobble', insteadSay: 'machine-precise uniform-width etched lines', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深空黑棕 #1C1206、镀金板+象牙刻线、脉冲星/氢原子符号词汇、大量留白。同系列冻结板面形状与刻线宽度；同批生成并冻结 model/size/quality；修改时声明 keep engraved-metal grammar and negative space, change only the pictogram content。',
    design: `# DESIGN：旅行者金唱片（wc-voyager-record）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一块金铜色金属板上刻着极简白线图形——放射状脉冲星地图、原子符号、人形轮廓，像给外星人的说明书。
- 来源考证：NASA 旅行者号「金唱片」封套与先驱者号镀金铝板（1972-1977，Carl Sagan、Frank Drake、Jon Lomberg 等设计）的科学线刻图形语言：脉冲星银河定位图、氢原子跃迁、唱片播放示意、人形符号，全部为刻在镀金金属上的极简线条。
- 温度性格：暖金冷理；极简、科学符号、星际庄严。它相信一条精确的刻线可以跨越十万年与十万光年。
- 适用：星际探测与航天、SETI 与地外文明、基础物理符号、科学传播设计、宇宙定位；不适用：装饰华丽题与多彩卡通题。

## 二、复刻钥匙

1. 镀金金属底 + 象牙细刻线（等宽、精确、无填充）。
2. 脉冲星放射图等科学符号母题。
3. 深空黑衬 + 极简几何大留白。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #1C1206 | 深空深褐黑衬底 |
| 主色 | #C89B3C | 镀金金属主底 |
| 次色 | #7A5A24 | 暗铜阴影（金属暗部/凹刻） |
| 强调一 | #EDE2C4 | 线刻象牙（刻线/图形线） |
| 强调二 | #B23A2E | 信号红（单点强调，可选） |

- 规律：金属金为绝对主色，图形以细象牙白线刻表现，深褐黑作衬；几乎单色系（金+线），红仅极小焦点；金属反光渐变是唯一「色彩变化」。

## 四、光线模型

- 金属斜反光渐变，刻线因凹陷显暗，无环境影。调色名：gilded-raking。

## 五、质感与年代伪影

- 主纹理：金属拉丝微纹 + 凹刻线；颗粒 1 档（brushed metal micro grain）。
- 年代伪影：金属拉丝纹、刻线凹陷暗影、1970 年代航天线刻图形语言；无做旧（星际信物永远崭新）。

## 六、图形与线条语言

- 极细等宽刻线，纯几何——放射线、同心圆、直线夹角、简化人形/原子；无填充、无装饰；符号化到极致。

## 七、材质媒介宣称

- mediumClaim：etched line diagram on gilded metal, thin engraved lines, brushed metal sheen

## 八、构图版式

- 黑底居中金圆盘/金板，图形对称几何排布；脉冲星放射图是招牌母题；符号 + 极简说明；大量深空留白（≥40%）。

## 九、字体图文

- 标题：思源黑体 Light（科学符号极简）；正文：MiSans / 思源黑体。图像生成默认 no text，注释由渲染层以细线风格叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "NASA Voyager Golden Record cover diagram style, thin engraved ivory line work on a gilded golden metal plate against a deep brown-black space ground, minimalist scientific pictograms such as a pulsar map radiating from a center point, hydrogen hyperfine transition symbol, concentric circles and geometric angle notations, simplified human and atomic figures, brushed metal sheen with raking reflection, symbolic and universal, generous dark negative space, a single small red accent optional, no photorealism, no decorative texture, no neon, no 3D render"
- 负面词：photorealism, 3D render, neon glow, decorative ornament, colorful, painterly, hand-drawn wobble, cartoon, gradient banding, cluttered, drop shadow, no text, no watermark
- 色板行：Palette: deep space black-brown #1C1206, gilded metal #C89B3C, dark copper #7A5A24, engraved ivory #EDE2C4, signal red #B23A2E
- 冲突禁词：decorative / colorful / ornament / photorealistic / neon

## 十一、动效倾向

- 能量 calm；power1.inOut 恒速如机械刻针。入场以描边生长（ent-draw-on）匀速画线为唯一语言、金盘用模糊聚焦（ent-blur-focus）浮现；脉冲星放射线 cho-stagger-list 逐条生长；金属反光 emp-highlight-sweep 极慢扫一次；转场用缓推（cam-push-in）与硬切（trn-hard-cut）。禁弹跳、粒子与任何装饰动效。

## 十二、禁止项与验收清单

- 禁止装饰化；禁止多彩；禁止手绘抖动；禁止满构图。
- 验收：刻线等宽精确；符号可被「无文字理解」；深空留白 ≥40%；红点至多一处；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-trouvelot-astro',
    name: '特鲁夫洛天文图',
    nameEn: 'Trouvelot Astronomical Pastel',
    category: '博物志',
    description:
      '漆黑夜空里，星云与日珥用粉彩柔柔晕开：冷蓝星雾为主调，橙焰与玫瑰粉点睛，颗粒感十足，像用手指抹出的宇宙。望远镜摄影之前最温柔的天文观测手绘，静谧而浩瀚。',
    suitableFor: '天文观测史、星云与恒星、太阳活动、月面与行星、科学与艺术交汇',
    palette: {
      bg: '#05060A',
      primary: '#4A6FA5',
      secondary: '#ECE4CF',
      accent: ['#E0813A', '#C56B84'],
    },
    fonts: { display: '思源宋体 Light（观测台图版标签）', body: '思源宋体 / 思源黑体' },
    mood: ['柔雾', '静谧', '观测', '浩瀚'],
    forbidden: [
      '禁止摄影/照片星空（须手绘粉彩晕染）',
      '禁止硬边矢量，天体须柔雾渐隐',
      '禁止去掉粉彩颗粒质感',
      '禁止浅色底，须极深黑空',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '星空呼吸感：power2.inOut 极缓，一切变化如雾气弥散，零硬边',
      entranceStyle: '模糊聚焦（ent-blur-focus)天体从黑暗中晕出是唯一正统入场',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）天象间柔过渡 + 缓拉（cam-pull-back）揭示尺度',
      notes: '天体挂光晕呼吸（amb-glow-pulse）极低频；星点 cho-stagger-list 疏密点亮禁齐闪；日珥可用 amb-float-drift 微幅摇曳；禁硬切',
    },
    mediumClaim: 'pastel on black paper, soft chalky grain, diffuse edges',
    texture: {
      heroTexture: '黑纸上的粉彩颗粒晕染',
      secondary: ['指抹柔边', '疏密星点'],
      grainLevel: 2,
      grainPromptWord: 'heavy visible pastel grain',
      edgeQuality: '朦胧渐隐无硬边',
      agingLevel: 'observatory plate（19 世纪观测图版感）',
    },
    lighting: {
      model: '天体自发光柔晕，黑底吸光（self-luminous celestial glow, soft chalk halo, light-absorbing black ground）',
      shadow: '无投影概念',
      gradeName: 'pastel-nocturne',
    },
    eraArtifacts: ['粉彩颗粒与指抹痕', '黑纸底色', '观测日期数据标签', '19 世纪天文台图版编号'],
    promptKit: {
      styleSuffix:
        'Etienne Trouvelot astronomical pastel drawing, soft chalk pastel on deep black paper, a single celestial subject such as a nebula solar prominence or lunar surface rendered with diffuse chalky edges and no hard lines, cool nebula blue with warm orange prominence and rose-pink emission glow, scattered star points of varying size, heavy visible pastel grain, self-luminous celestial halo against a light-absorbing black ground, 19th century observatory hand-drawing, generous dark negative space, no photorealism, no telescope photograph, no sharp vector, no neon',
      negativePrompt:
        'photorealism, telescope photograph, sharp vector edges, hard outline, neon glow, flat digital gradient, cartoon, lens flare, clean smooth surface, bright background, HUD, no text, no watermark',
      paletteLine:
        'Palette: night black #05060A, nebula blue #4A6FA5, star ivory #ECE4CF, prominence orange #E0813A, emission rose #C56B84',
      bannedWords: ['photograph', 'sharp vector', 'neon', 'lens flare', 'hud'],
    },
    rendering: {
      cssVars: {
        '--bg': '#05060A',
        '--primary': '#4A6FA5',
        '--secondary': '#ECE4CF',
        '--accent': '#E0813A',
        '--accent-2': '#C56B84',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '静谧而浩瀚，像用手指在黑纸上抹出的宇宙',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'hushed cosmic wonder, tender observatory patience, chalky nocturne softness',
    },
    temperature: {
      axis: 'cool',
      register: 'nocturne-ember-cool',
      kelvinHint: '',
      promptWords: 'cool nebula blue depths kindled by warm prominence orange and rose',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'chalky pastel on toothy black paper',
      imperfection: 'heavy pastel grain, finger-smudged edges',
      promptWords: 'heavy visible pastel grain, diffuse chalky edges, black paper tooth',
    },
    referenceAnchors: [
      { term: 'Trouvelot astronomical drawings', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Trouvelot 锚会带出日珥/猎户星云/月面等经典观测对象——正是本体；换天体时保留粉彩语法并声明对象' },
      { term: 'pastel on black paper', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'self-luminous celestial subject',
      direction: 'glow radiating outward from the body',
      quality: 'soft',
      fillAndShadow: 'light-absorbing black ground, halo fading by chalk density',
      rim: 'soft chalk halo around the subject',
      atmosphere: 'silent observatory night',
      contrastRatio: 'glow-on-void, gentle within the halo',
      promptLine: 'self-luminous chalk glow fading into light-absorbing black, soft halo, no external light',
    },
    feelLexicon: [
      { feel: '观测温度', channel: 'combo', promptPhrase: 'a hand-recorded celestial subject drawn with visible patience', avoidWords: ['telescope photograph', 'clinical exactness'] },
      { feel: '柔雾天体', channel: 'surface', promptPhrase: 'diffuse chalky edges dissolving with no hard lines', avoidWords: ['sharp vector edges', 'hard outline'] },
      { feel: '冷蓝暖焰', channel: 'color', promptPhrase: 'nebula blue field warmed by one orange prominence flare', avoidWords: ['neon glow', 'rainbow nebula'] },
    ],
    negativeDiscipline: [
      { avoid: 'photographic starfield', insteadSay: 'hand-drawn pastel observation on black paper', severity: 'hard' },
      { avoid: 'hard vector edges', insteadSay: 'diffuse chalk edges fading into darkness', severity: 'hard' },
      { avoid: 'suppressing the grain', insteadSay: 'heavy visible pastel grain as the soul', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：夜黑 #05060A 吸光底、粉彩颗粒、无硬边柔晕、冷蓝主调+暖橙点睛、疏密星点。同系列同批生成并冻结 model/size/quality；颗粒密度全片一致；修改时声明 keep pastel-on-black grammar and halo softness, change only the celestial subject。',
    design: `# DESIGN：特鲁夫洛天文图（wc-trouvelot-astro）v1.0

## 一、风格宣言与来源

- 第一眼感觉：漆黑夜空里，星云与日珥用柔软的粉彩晕染出来，颗粒感十足，像用手指抹出的宇宙。
- 来源考证：艾蒂安·利奥波德·特鲁夫洛（Etienne Leopold Trouvelot）为哈佛天文台绘制的天文粉彩图（The Trouvelot Astronomical Drawings, 1881-1882）：黑底之上以粉彩手绘日珥、猎户座星云、月面、行星，是望远镜摄影时代前最精美的手绘天象观测图。
- 温度性格：冷底暖焰；柔雾、观测、手绘星象。它相信肉眼与手的耐心记录自有摄影无法替代的温度。
- 适用：天文观测史、星云与恒星、太阳活动、月面与行星、科学与艺术交汇；不适用：需要摄影证据感的现代深空影像题。

## 二、复刻钥匙

1. 黑纸粉彩柔晕天体：无硬边、朦胧渐隐。
2. 明显粉彩颗粒质感（颗粒即灵魂）。
3. 冷蓝主调 + 暖橙玫瑰点睛 + 疏密星点。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #05060A | 夜空黑（吸光底） |
| 主色 | #4A6FA5 | 星云蓝（冷调星云/月面暗部） |
| 次色 | #ECE4CF | 星点米白（恒星/高光） |
| 强调一 | #E0813A | 日珥橙（太阳/暖焰） |
| 强调二 | #C56B84 | 星云玫瑰（发射星云粉红） |
| 辅助 | #2E5A5A | 深空青（次级冷雾） |

- 规律：极深黑底；天体以粉彩柔晕表现（无硬边），冷蓝为主、暖橙玫瑰点睛；星点疏密成场；颗粒质感是灵魂。

## 四、光线模型

- 天体自发光柔晕（烛光/星焰感），黑底吸光。调色名：pastel-nocturne。

## 五、质感与年代伪影

- 主纹理：黑纸粉彩颗粒晕染；颗粒 2 档（heavy visible pastel grain）。
- 年代伪影：粉彩颗粒与指抹痕、黑纸底色、观测日期数据标签、19 世纪天文台图版编号。

## 六、图形与线条语言

- 几乎无线条，全靠粉彩晕染的柔软形；天体边缘朦胧渐隐；星点为大小不一的圆点；有机弥散形态。

## 七、材质媒介宣称

- mediumClaim：pastel on black paper, soft chalky grain, diffuse edges

## 八、构图版式

- 单一天体/天象居中或偏置于大片黑空；星点撒布做深度；下方可留观测数据标签；黑空留白极大（≥50%）。

## 九、字体图文

- 标题：思源宋体 Light（观测台图版标签）；正文：思源宋体 / 思源黑体。图像生成默认 no text，观测标签由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Etienne Trouvelot astronomical pastel drawing, soft chalk pastel on deep black paper, a single celestial subject such as a nebula solar prominence or lunar surface rendered with diffuse chalky edges and no hard lines, cool nebula blue with warm orange prominence and rose-pink emission glow, scattered star points of varying size, heavy visible pastel grain, self-luminous celestial halo against a light-absorbing black ground, 19th century observatory hand-drawing, generous dark negative space, no photorealism, no telescope photograph, no sharp vector, no neon"
- 负面词：photorealism, telescope photograph, sharp vector edges, hard outline, neon glow, flat digital gradient, cartoon, lens flare, clean smooth surface, bright background, HUD, no text, no watermark
- 色板行：Palette: night black #05060A, nebula blue #4A6FA5, star ivory #ECE4CF, prominence orange #E0813A, emission rose #C56B84
- 冲突禁词：photograph / sharp vector / neon / lens flare / hud

## 十一、动效倾向

- 能量 calm；power2.inOut 极缓如雾气弥散。入场唯一正统是模糊聚焦（ent-blur-focus）从黑暗中晕出；天体挂 amb-glow-pulse 极低频呼吸、日珥 amb-float-drift 微幅摇曳；星点 cho-stagger-list 疏密点亮禁齐闪；转场用失焦叠化（trn-defocus-dissolve）与缓拉（cam-pull-back）揭示尺度。禁硬切、硬边擦除与镜头光斑。

## 十二、禁止项与验收清单

- 禁止摄影星空；禁止硬边矢量；禁止去掉粉彩颗粒；禁止浅色底。
- 验收：天体边缘全部柔雾渐隐；粉彩颗粒明显可见；黑空留白 ≥50%；冷暖比例约 7:3；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-edo-birdseye',
    name: '江户鸟瞰绘图',
    nameEn: "Edo Bird's-eye Map",
    category: '博物志',
    description:
      '从极高空俯瞰整座江户城：金泥云带横斜切开街市与河川，细墨线勾出万家屋宇，青绿赭淡彩无影平涂，地标夸张、空间压缩。一眼看尽全城的和风制图传统，装饰而开阔。',
    suitableFor: '城市与地理、江户历史、测绘史、河川水系、东西方制图对比',
    palette: {
      bg: '#EDE0C0',
      primary: '#3E3226',
      secondary: '#C9A94E',
      accent: ['#3E7A8C', '#9C5A3C'],
    },
    fonts: { display: '思源宋体 SemiBold（和风题字气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['俯瞰', '装饰', '和风', '开阔'],
    forbidden: [
      '禁止西式透视/投影，须俯瞰斜投散点空间',
      '禁止去掉金泥云带（空间分隔的身份）',
      '禁止写实光影，须无影平涂淡彩',
      '禁止画成人物花鸟版画（区别于浮世绘）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '绘卷展开感：power2.inOut 横向匀滑，如缓缓拉开屏风',
      entranceStyle: '遮罩揭示（ent-mask-reveal）金云先入、城市随云隙露出 + 方向滑入（ent-slide-fade）',
      transitionStyle: '世界横移（trn-world-pan）沿城市巡游是招牌 + 遮挡擦除（trn-occlusion-wipe）用金云带换景',
      notes: '金云用 amb-float-drift 极缓漂移；地标群 cho-stagger-list 沿河道错峰点亮；禁透视俯冲镜头',
    },
    mediumClaim: 'Japanese aerial map on washi paper, ink outline with light color and gold-cloud bands',
    texture: {
      heroTexture: '和纸纤维纹 + 金泥云带',
      secondary: ['淡彩晕染', '细墨线'],
      grainLevel: 1,
      grainPromptWord: 'washi paper texture',
      edgeQuality: '细墨线硬轮廓 + 淡彩柔染',
      agingLevel: 'aged washi（和纸微黄）',
    },
    lighting: {
      model: '无影平涂，金云反光为装饰性光（flat shadeless coloring, decorative gold-cloud sheen）',
      shadow: '无投影',
      gradeName: 'washi-gold-cloud',
    },
    eraArtifacts: ['和纸微黄纤维', '金泥微闪', '绘卷式题签', '木版淡彩感'],
    promptKit: {
      styleSuffix:
        "Edo period Japanese bird's-eye map in the style of Kuwagata Keisai, extremely high aerial viewpoint over a city with rivers and mountains, ink outline with light mineral color on warm washi paper, signature gold-cloud suyari-gasumi bands cutting diagonally across to separate districts, teal waterways green woodlands and ochre rooftops, exaggerated landmarks and compressed non-perspective space, dense orderly settlements, flat shadeless coloring with decorative gold sheen, washi paper texture, no western perspective, no photorealism, no 3D render, no satellite view",
      negativePrompt:
        'western perspective, photorealism, 3D render, satellite imagery, cast shadow, neon, gradient shading, modern vector icons, clean white background, lens flare, ukiyo-e figure portrait, no text, no watermark',
      paletteLine:
        'Palette: warm washi #EDE0C0, ink brown #3E3226, gold cloud #C9A94E, waterway teal #3E7A8C, rooftop ochre #9C5A3C',
      bannedWords: ['western perspective', 'satellite', 'photorealistic', '3d render', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDE0C0',
        '--primary': '#3E3226',
        '--secondary': '#C9A94E',
        '--accent': '#3E7A8C',
        '--accent-2': '#9C5A3C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '开阔而装饰，像展开一幅一眼看尽全城的金云绘卷',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'panoramic scroll grandeur, ornamental cartographic delight, orderly bustling detail',
    },
    temperature: {
      axis: 'warm',
      register: 'washi-gold-warm',
      kelvinHint: '',
      promptWords: 'warm washi ground with gold-cloud sheen and teal-ochre city tones',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'washi fiber with gold pigment',
      imperfection: 'washi aging, gold micro-shimmer, light color bleed',
      promptWords: 'washi paper texture, gold-cloud bands, ink outline with light washes',
    },
    referenceAnchors: [
      { term: 'Kuwagata Keisai Edo panorama', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: '蕙斎锚会带出江户城、富士山与屏风构图；非日本城市主体时保留鸟瞰+金云语法并声明城市' },
      { term: 'suyari-gasumi gold cloud convention', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '金云可能吞掉过多信息区，需声明云带只做分隔不遮地标' },
    ],
    lightingScript: {
      keySource: 'none: flat shadeless coloring',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, gold-cloud sheen as decorative light',
      rim: 'none',
      atmosphere: 'clear panoramic air',
      contrastRatio: 'ink line on washi, gentle tints',
      promptLine: 'flat shadeless mineral color, decorative gold-cloud sheen, no cast shadows',
    },
    feelLexicon: [
      { feel: '一目全城', channel: 'composition', promptPhrase: 'an extremely high aerial view compressing the whole city into one scroll', avoidWords: ['street-level view', 'western perspective'] },
      { feel: '金云分隔', channel: 'composition', promptPhrase: 'diagonal gold suyari-gasumi bands separating districts', avoidWords: ['empty sky', 'realistic clouds'] },
      { feel: '万家秩序', channel: 'surface', promptPhrase: 'dense orderly rooftops drawn in fine ink with light color', avoidWords: ['chaotic sprawl', 'photorealistic buildings'] },
    ],
    negativeDiscipline: [
      { avoid: 'western linear perspective', insteadSay: 'compressed non-perspective aerial scroll space', severity: 'hard' },
      { avoid: 'removing the gold clouds', insteadSay: 'gold-cloud bands as the district separators', severity: 'hard' },
      { avoid: 'ukiyo-e figure portraiture', insteadSay: 'cartographic city panorama without close-up figures', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：和纸暖底 #EDE0C0、极高俯瞰散点空间、金泥云带斜切、细墨线+青绿赭淡彩。同系列冻结视角高度与云带方向；同批生成并冻结 model/size/quality；修改时声明 keep bird-eye scroll grammar and gold-cloud separation, change only the city quarter。',
    design: `# DESIGN：江户鸟瞰绘图（wc-edo-birdseye）v1.0

## 一、风格宣言与来源

- 第一眼感觉：从空中俯瞰整座江户城，金色云带横斜切开街市与河川，一眼看尽万家。
- 来源考证：日本江户测绘与鸟瞰绘图传统，代表作鍬形蕙斎《江户一目图屏风》及浮世绘鸟瞰名所图：极高视点俯瞰城市山川，金泥云带（すやり霞）遮挡分隔景别，和纸淡彩，地标夸张而空间压缩。
- 温度性格：暖；俯瞰、装饰、和风制图。它相信一座城市可以被画成一幅既准确又装饰的全景绘卷。
- 适用：城市与地理、江户历史、测绘史、河川水系、东西方制图对比；不适用：现代卫星地图叙事与人物特写题。

## 二、复刻钥匙

1. 极高俯瞰 + 金泥云带分隔景别（云不承载信息只做过渡）。
2. 和纸墨线淡彩无影平涂。
3. 地标夸张的散点密集城图（非透视压缩空间）。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #EDE0C0 | 和纸米底 |
| 主色 | #3E3226 | 墨线褐（地物轮廓） |
| 次色 | #C9A94E | 金泥云（金色霞带/云隔） |
| 强调一 | #3E7A8C | 水系青（河海淡彩） |
| 强调二 | #9C5A3C | 檐瓦赭（建筑/焦点暖） |
| 辅助 | #5E7A4E | 草木绿（山林/田） |

- 规律：暖和纸底；金泥云带为标志性分隔色；青绿赭做淡彩地物；平涂 + 淡染、无西式明暗；金云不承载信息只做空间过渡。

## 四、光线模型

- 无影平涂，金云反光为装饰性光。调色名：washi-gold-cloud。

## 五、质感与年代伪影

- 主纹理：和纸纤维纹 + 金泥云带；颗粒 1 档（washi paper texture）。
- 年代伪影：和纸微黄纤维、金泥微闪、绘卷式题签、木版淡彩感。

## 六、图形与线条语言

- 细墨线勾街巷、屋宇、山形；俯瞰斜投空间（非透视）；金云横斜带状；地标夸张放大、密集聚落规整排列。

## 七、材质媒介宣称

- mediumClaim：Japanese aerial map on washi paper, ink outline with light color and gold-cloud bands

## 八、构图版式

- 极高俯瞰视点满构图，金云带横斜切分多景别；河川/道路引导视线；地标夸张；散点式密集布局。

## 九、字体图文

- 标题：思源宋体 SemiBold（和风题字气质）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，地名题签由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Edo period Japanese bird's-eye map in the style of Kuwagata Keisai, extremely high aerial viewpoint over a city with rivers and mountains, ink outline with light mineral color on warm washi paper, signature gold-cloud suyari-gasumi bands cutting diagonally across to separate districts, teal waterways green woodlands and ochre rooftops, exaggerated landmarks and compressed non-perspective space, dense orderly settlements, flat shadeless coloring with decorative gold sheen, washi paper texture, no western perspective, no photorealism, no 3D render, no satellite view"
- 负面词：western perspective, photorealism, 3D render, satellite imagery, cast shadow, neon, gradient shading, modern vector icons, clean white background, lens flare, ukiyo-e figure portrait, no text, no watermark
- 色板行：Palette: warm washi #EDE0C0, ink brown #3E3226, gold cloud #C9A94E, waterway teal #3E7A8C, rooftop ochre #9C5A3C
- 冲突禁词：western perspective / satellite / photorealistic / 3d render / neon

## 十一、动效倾向

- 能量 medium；power2.inOut 横向匀滑如拉屏风。入场以遮罩揭示（ent-mask-reveal）金云先入、城市随云隙露出；金云 amb-float-drift 极缓漂移；地标群 cho-stagger-list 沿河道错峰点亮；转场招牌是世界横移（trn-world-pan）沿城市巡游与遮挡擦除（trn-occlusion-wipe）用金云带换景。禁透视俯冲、3D 缩放与卫星飞行。

## 十二、禁止项与验收清单

- 禁止西式透视/投影；禁止去掉金泥云带；禁止写实光影；禁止画成人物花鸟版画。
- 验收：视点极高、空间斜投压缩；金云带至少两条且不承载信息；淡彩无影；聚落密集规整；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-yamatoe-goldcloud',
    name: '大和绘金云',
    nameEn: 'Yamato-e Gold Cloud',
    category: '世界文化',
    description:
      '金色云霞飘过之间，露出没有屋顶的贵族宅邸内景：吹拔屋台俯视揭顶，铁线描勾出纤小人物，丹朱、群青、若草在绢底上温润平铺。平安宫廷的叙事绘卷气质，纤丽雅致。',
    suitableFor: '日本古典文学与历史、宫廷生活、建筑空间、叙事绘画、东方美术史',
    palette: {
      bg: '#C9A94E',
      primary: '#B4462F',
      secondary: '#E7D8B4',
      accent: ['#34508C', '#4E7A4E'],
    },
    fonts: { display: '思源宋体 Medium（绘卷词书气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['纤丽', '叙事', '宫廷', '雅致'],
    forbidden: [
      '禁止西式明暗与透视，须无影平涂俯视斜投',
      '禁止去掉金云霞带（叙事分隔身份）',
      '禁止动漫赛璐璐化人物',
      '禁止与浮世绘木版风混淆（这是绢本重彩绘卷）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '绘卷雅乐感：power2.inOut 舒缓横移，金云飘动如慢板',
      entranceStyle: '遮罩揭示（ent-mask-reveal）金云滑开露出场景 + 方向滑入（ent-slide-fade）人物纤巧登场',
      transitionStyle: '遮挡擦除（trn-occlusion-wipe）金云横过换幕是招牌 + 世界横移（trn-world-pan）绘卷推进',
      notes: '金云 amb-float-drift 极缓漂移常驻；人物群 cho-stagger-list 错峰；禁快节奏剪辑与镜头旋转',
    },
    mediumClaim: 'yamato-e on silk with gold leaf and mineral pigments, fine iron-wire lines',
    texture: {
      heroTexture: '绢本织纹 + 金箔云霞',
      secondary: ['矿物颜料平涂', '胡粉提亮'],
      grainLevel: 1,
      grainPromptWord: 'silk weave and gold-leaf texture',
      edgeQuality: '细铁线描硬轮廓 + 平涂色面',
      agingLevel: 'aged silk scroll（绢面微暗与裂纹）',
    },
    lighting: {
      model: '无影平涂，金地反光（flat shadeless mineral color, gold-leaf reflection）',
      shadow: '无投影',
      gradeName: 'heian-gold',
    },
    eraArtifacts: ['绢本裂纹与微暗', '金箔接缝', '绘卷装裱边', '词书书法栏位'],
    promptKit: {
      styleSuffix:
        'Japanese yamato-e narrative painting with gold clouds, silk ground with gold leaf and mineral pigments, sweeping golden suyari-gasumi cloud bands crossing the scene to conceal and transition between vignettes, aerial fukinuki-yatai view revealing roofless interiors, fine iron-wire outlines, vermilion robes ultramarine and young-grass green with gofun white highlights, small stylized courtly figures, flat shadeless decorative color, oblique non-perspective space, refined Heian elegance, silk weave and gold-leaf texture, no western shading, no photorealism, no 3D render',
      negativePrompt:
        'western shading, photorealism, 3D render, cast shadow, cel-shading anime, ukiyo-e woodblock print, neon, gradient, heavy black outline, clean white background, modern vector, no text, no watermark',
      paletteLine:
        'Palette: gold-leaf cloud #C9A94E, vermilion #B4462F, silk cream #E7D8B4, ultramarine #34508C, young-grass green #4E7A4E',
      bannedWords: ['anime', 'cel-shading', 'ukiyo-e', 'photorealistic', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C9A94E',
        '--primary': '#B4462F',
        '--secondary': '#E7D8B4',
        '--accent': '#34508C',
        '--accent-2': '#4E7A4E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '纤丽而雅致，像金云间偷看一卷平安宫廷的故事',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'refined Heian elegance, narrative scroll intimacy, gilded courtly poise',
    },
    temperature: {
      axis: 'warm',
      register: 'gold-silk-warm',
      kelvinHint: '',
      promptWords: 'gold-leaf radiance over warm silk with vermilion and ultramarine jewels',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'silk weave under mineral pigment',
      imperfection: 'silk cracks, gold-leaf seams, aged scroll darkening',
      promptWords: 'silk weave texture, gold-leaf cloud bands, flat mineral color',
    },
    referenceAnchors: [
      { term: 'Tale of Genji scrolls', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出平安贵族人物与宅邸内景——正是本体；非宫廷主体时保留金云+吹拔屋台语法并声明场景' },
      { term: 'yamato-e mineral pigment painting', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: flat shadeless mineral color',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, gold-leaf reflection as ornamental light',
      rim: 'none',
      atmosphere: 'still courtly air',
      contrastRatio: 'jewel pigments on gold and silk',
      promptLine: 'flat decorative mineral color with gold-leaf sheen, no shading, no cast shadows',
    },
    feelLexicon: [
      { feel: '金云叙事', channel: 'composition', promptPhrase: 'gold cloud bands concealing and revealing story vignettes', avoidWords: ['fully exposed scene', 'realistic sky'] },
      { feel: '揭顶偷看', channel: 'composition', promptPhrase: 'aerial fukinuki-yatai view into roofless interiors', avoidWords: ['western perspective interior'] },
      { feel: '重彩纤丽', channel: 'color', promptPhrase: 'vermilion, ultramarine and young-grass green laid flat on silk', avoidWords: ['gradient shading', 'neon'] },
    ],
    negativeDiscipline: [
      { avoid: 'western light and shade', insteadSay: 'flat shadeless oblique picture space', severity: 'hard' },
      { avoid: 'anime cel-shading figures', insteadSay: 'small stylized courtly figures in iron-wire outline', severity: 'hard' },
      { avoid: 'confusing with ukiyo-e woodblock', insteadSay: 'silk-ground mineral pigment scroll painting', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：金云底 #C9A94E、吹拔屋台俯视、铁线描+矿物平涂、绢本做旧。同卷系列冻结云带位置节奏与人物比例；同批生成并冻结 model/size/quality；修改时声明 keep gold-cloud narrative grammar and silk flatness, change only the story scene。',
    design: `# DESIGN：大和绘金云（wc-yamatoe-goldcloud）v1.0

## 一、风格宣言与来源

- 第一眼感觉：金色云霞飘过之间，露出没有屋顶的贵族宅邸内景，人物纤小、色彩温润如工笔。
- 来源考证：日本大和绘传统（平安—室町，源氏物语绘卷、洛中洛外图屏风）：金箔云霞（すやり霞）横贯画面遮挡与过渡，「吹拔屋台」俯视揭开屋顶看室内，矿物重彩纤丽，叙事性绘卷。
- 温度性格：暖；纤丽、叙事、宫廷雅致。它相信遮住一半的金云比全部露出更会讲故事。
- 适用：日本古典文学与历史、宫廷生活、建筑空间、叙事绘画、东方美术史；不适用：动漫赛璐璐与浮世绘木版题。

## 二、复刻钥匙

1. 金箔云霞横带分隔叙事（遮挡即过渡）。
2. 吹拔屋台俯视揭顶看室内。
3. 铁线描 + 矿物重彩纤丽平面。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #C9A94E | 金箔云霞（金地） |
| 主色 | #B4462F | 丹朱红（衣饰/建筑朱） |
| 次色 | #E7D8B4 | 绢帛米（底/留白） |
| 强调一 | #34508C | 群青蓝（袍服/水） |
| 强调二 | #4E7A4E | 若草绿（庭木/草地） |
| 辅助 | #EEE6D2 | 胡粉白（人物肤/高光） |

- 规律：金云与绢米为底，矿物重彩（丹朱/群青/若草）平涂纤丽，胡粉提亮；金云占大面积做过渡与遮挡；无西式明暗。

## 四、光线模型

- 无影平涂，金地反光。调色名：heian-gold。

## 五、质感与年代伪影

- 主纹理：绢本织纹 + 金箔云霞；颗粒 1 档（silk weave and gold-leaf texture）。
- 年代伪影：绢本裂纹与微暗、金箔接缝、绘卷装裱边、词书书法栏位。

## 六、图形与线条语言

- 细铁线描勾人物衣纹与建筑；金云横带流线；俯视斜投空间；人物程式化「引目钩鼻」；装饰性平面。

## 七、材质媒介宣称

- mediumClaim：yamato-e on silk with gold leaf and mineral pigments, fine iron-wire lines

## 八、构图版式

- 金云斜带分割多叙事场景；俯视揭顶（吹拔屋台）看内景；对角动线；纤小人物点缀于建筑庭院；满而不塞。

## 九、字体图文

- 标题：思源宋体 Medium（绘卷词书气质）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，词书由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Japanese yamato-e narrative painting with gold clouds, silk ground with gold leaf and mineral pigments, sweeping golden suyari-gasumi cloud bands crossing the scene to conceal and transition between vignettes, aerial fukinuki-yatai view revealing roofless interiors, fine iron-wire outlines, vermilion robes ultramarine and young-grass green with gofun white highlights, small stylized courtly figures, flat shadeless decorative color, oblique non-perspective space, refined Heian elegance, silk weave and gold-leaf texture, no western shading, no photorealism, no 3D render"
- 负面词：western shading, photorealism, 3D render, cast shadow, cel-shading anime, ukiyo-e woodblock print, neon, gradient, heavy black outline, clean white background, modern vector, no text, no watermark
- 色板行：Palette: gold-leaf cloud #C9A94E, vermilion #B4462F, silk cream #E7D8B4, ultramarine #34508C, young-grass green #4E7A4E
- 冲突禁词：anime / cel-shading / ukiyo-e / photorealistic / neon

## 十一、动效倾向

- 能量 calm；power2.inOut 舒缓如雅乐慢板。入场以遮罩揭示（ent-mask-reveal）金云滑开露出场景、人物 ent-slide-fade 纤巧登场；金云 amb-float-drift 极缓漂移常驻；转场招牌是遮挡擦除（trn-occlusion-wipe）金云横过换幕与世界横移（trn-world-pan）绘卷推进。禁快剪、旋转与赛璐璐弹性。

## 十二、禁止项与验收清单

- 禁止西式明暗与透视；禁止去掉金云霞带；禁止动漫赛璐璐化人物；禁止与浮世绘木版混淆。
- 验收：金云横带存在且遮挡叙事；俯视揭顶空间成立；铁线描细匀；矿彩平涂无渐变；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-rinpa-screen',
    name: '琳派金银屏风',
    nameEn: 'Rinpa Gold-Silver Screen',
    category: '世界文化',
    description:
      '整面金地上，几丛群青燕子花以图案般的节奏铺展，溜込湿染让花叶晕出深浅斑驳，大胆裁切、大片金地留白。装饰构成大于写实的日本屏风美学，华贵而现代感惊人。',
    suitableFor: '植物与季节、装饰艺术史、图案与对称、日本工艺、色彩与材料',
    palette: {
      bg: '#C9A227',
      primary: '#34508C',
      secondary: '#C7CBD1',
      accent: ['#3E7C5A', '#1C1712'],
    },
    fonts: { display: '思源宋体 SemiBold（屏风落款气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['装饰', '大胆', '韵律', '华贵'],
    forbidden: [
      '禁止写实场景背景，须金/银地负空间',
      '禁止去掉溜込晕染（技法身份）',
      '禁止透视与投影，须装饰平面',
      '禁止过多细节堆砌，须图案化节律与大留白',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '屏风开合感：power2.out 果断落位，母题按节律重复出现',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如逐扇展开屏风 + 弹性放大（ent-pop-scale）花丛按律点出',
      transitionStyle: '图形匹配（trn-graphic-match）母题节律接续 + 颜色继承（trn-color-carry）金地连续',
      notes: '花丛群组 cho-stagger-list 按屏风扇位错峰；溜込晕斑用 ent-blur-focus 湿染浮现；金地 emp-highlight-sweep 缓扫一次；禁写实镜头运动',
    },
    mediumClaim: 'Rinpa gold-leaf screen with tarashikomi pooled-ink mottling, mineral pigments',
    texture: {
      heroTexture: '金箔方格接缝 + 溜込湿染晕斑',
      secondary: ['矿物颜料平铺', '银地氧化微灰'],
      grainLevel: 1,
      grainPromptWord: 'gold-leaf and mineral pigment texture',
      edgeQuality: '简练轮廓 + 湿染破边',
      agingLevel: 'aged screen（金箔接缝与微氧化）',
    },
    lighting: {
      model: '金地反光，无投影，晕染即体积（gold-ground reflection, no shadow, volume from tarashikomi pooling）',
      shadow: '无投影',
      gradeName: 'rinpa-gold',
    },
    eraArtifacts: ['金箔方格接缝', '银地微氧化', '屏风分扇折痕', '溜込水渍边'],
    promptKit: {
      styleSuffix:
        'Japanese Rinpa school gold-leaf folding screen, in the style of Ogata Korin irises, a bold decorative composition of stylized natural motifs arranged in rhythmic repetition across a solid gold-leaf ground, tarashikomi pooled-pigment mottling within ultramarine flowers and jade green leaves, minimal ink outlines with gofun white accents, large gold negative space, flat decorative pattern over realism, no cast shadow with volume from pooled washes, luxurious screen aesthetic, gold-leaf and mineral pigment texture, no western shading, no photorealism, no 3D render',
      negativePrompt:
        'western shading, photorealism, 3D render, cast shadow, gradient, neon, cel anime, ukiyo-e print lines, cluttered background scenery, clean white ground, modern vector, no text, no watermark',
      paletteLine:
        'Palette: gold-leaf ground #C9A227, ultramarine iris #34508C, silver gray #C7CBD1, jade green #3E7C5A, ink black #1C1712',
      bannedWords: ['ukiyo-e', 'anime', 'photorealistic', 'cluttered', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C9A227',
        '--primary': '#34508C',
        '--secondary': '#C7CBD1',
        '--accent': '#3E7C5A',
        '--accent-2': '#1C1712',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '华贵而大胆，像整面金地上开出有节奏的花',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'luxurious decorative rhythm, bold pattern confidence, gilded modern flatness',
    },
    temperature: {
      axis: 'warm',
      register: 'gold-screen-warm',
      kelvinHint: '',
      promptWords: 'radiant gold-leaf field cooled by ultramarine and jade motifs',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'gold leaf with pooled mineral pigment',
      imperfection: 'gold-leaf seams, tarashikomi water-stain mottling, slight oxidation',
      promptWords: 'gold-leaf grid seams, tarashikomi pooled mottling, mineral pigment',
    },
    referenceAnchors: [
      { term: 'Ogata Korin irises screen', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: '光琳锚会带出燕子花与八桥母题；换植物主题时保留金地+节律重复语法并声明母题' },
      { term: 'tarashikomi pooling technique', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'gold ground reflection',
      direction: 'ambient sheen',
      quality: 'soft',
      fillAndShadow: 'no shadows, volume from pooled wash depth',
      rim: 'none',
      atmosphere: 'quiet screen-room glow',
      contrastRatio: 'jewel motifs on radiant gold',
      promptLine: 'gold-ground ambient sheen, no cast shadow, depth from tarashikomi pooling only',
    },
    feelLexicon: [
      { feel: '节律铺陈', channel: 'composition', promptPhrase: 'stylized motifs repeating in rhythmic clusters across the screen', avoidWords: ['scattered randomness', 'realistic scene'] },
      { feel: '溜込呼吸', channel: 'surface', promptPhrase: 'pooled-pigment mottling blooming inside each petal and leaf', avoidWords: ['flat even fill', 'gradient shading'] },
      { feel: '金地留白', channel: 'composition', promptPhrase: 'large uninterrupted gold negative space framing the motifs', avoidWords: ['cluttered background', 'scenery detail'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic scenery background', insteadSay: 'solid gold-leaf negative space', severity: 'hard' },
      { avoid: 'omitting tarashikomi mottling', insteadSay: 'pooled wet-pigment variegation inside color fields', severity: 'hard' },
      { avoid: 'perspective and cast shadows', insteadSay: 'flat decorative screen plane', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：金地 #C9A227 满铺、母题节律重复、溜込晕斑、大胆裁切+大留白。同系列冻结母题种类与重复间距；同批生成并冻结 model/size/quality；修改时声明 keep gold-ground rhythm and tarashikomi grammar, change only the seasonal motif。',
    design: `# DESIGN：琳派金银屏风（wc-rinpa-screen）v1.0

## 一、风格宣言与来源

- 第一眼感觉：整面金地上，几丛群青燕子花以图案般的节奏铺展，花叶晕染出深浅斑驳。
- 来源考证：日本琳派（俵屋宗达、尾形光琳，17-18 世纪，《燕子花图》《风神雷神》）：金地/银地屏风的大胆装饰构成，「溜込」（tarashikomi 湿画滴染）技法造成的自然晕斑，图案化的自然母题（燕子花、水波、松）。
- 温度性格：暖金冷花；装饰、大胆、图案韵律。它相信重复与留白的节奏感即是最高级的华丽。
- 适用：植物与季节、装饰艺术史、图案与对称、日本工艺、色彩与材料；不适用：写实场景叙事与细节堆砌题。

## 二、复刻钥匙

1. 满金/银地 + 图案化自然母题的节律铺陈。
2. tarashikomi 溜込晕斑（色块内湿染深浅）。
3. 大胆裁切构成 + 金地负空间。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #C9A227 | 金地（金箔背景） |
| 主色 | #34508C | 群青花（燕子花蓝） |
| 次色 | #C7CBD1 | 银灰地（银地/次背景） |
| 强调一 | #3E7C5A | 若翠绿（叶/松，溜込晕染） |
| 强调二 | #1C1712 | 墨黑（勾勒/轮廓） |
| 辅助 | #EEE6D2 | 胡粉白（高光/花蕊） |

- 规律：金/银地为绝对主背景；母题用群青 + 翠绿高纯度平铺；溜込技法在色块内造深浅晕斑；黑仅勾重点；无写实光。

## 四、光线模型

- 金地反光，无投影，晕染即体积。调色名：rinpa-gold。

## 五、质感与年代伪影

- 主纹理：金箔方格接缝 + 溜込湿染晕斑；颗粒 1 档（gold-leaf and mineral pigment texture）。
- 年代伪影：金箔方格接缝、银地微氧化、屏风分扇折痕、溜込水渍边。

## 六、图形与线条语言

- 图案化重复母题（花丛/水波节律），轮廓简练；溜込晕染打破平涂；大面积留金地负空间；装饰构成大于写实。

## 七、材质媒介宣称

- mediumClaim：Rinpa gold-leaf screen with tarashikomi pooled-ink mottling, mineral pigments

## 八、构图版式

- 满金地上母题以图案节律横向铺陈；大胆裁切与重复；负空间即金地；屏风分扇构成。

## 九、字体图文

- 标题：思源宋体 SemiBold（屏风落款气质）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，落款由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Japanese Rinpa school gold-leaf folding screen, in the style of Ogata Korin irises, a bold decorative composition of stylized natural motifs arranged in rhythmic repetition across a solid gold-leaf ground, tarashikomi pooled-pigment mottling within ultramarine flowers and jade green leaves, minimal ink outlines with gofun white accents, large gold negative space, flat decorative pattern over realism, no cast shadow with volume from pooled washes, luxurious screen aesthetic, gold-leaf and mineral pigment texture, no western shading, no photorealism, no 3D render"
- 负面词：western shading, photorealism, 3D render, cast shadow, gradient, neon, cel anime, ukiyo-e print lines, cluttered background scenery, clean white ground, modern vector, no text, no watermark
- 色板行：Palette: gold-leaf ground #C9A227, ultramarine iris #34508C, silver gray #C7CBD1, jade green #3E7C5A, ink black #1C1712
- 冲突禁词：ukiyo-e / anime / photorealistic / cluttered / neon

## 十一、动效倾向

- 能量 medium；power2.out 果断落位、母题按节律出现。入场以遮罩揭示（ent-mask-reveal）逐扇展开屏风、花丛 ent-pop-scale 按律点出；溜込晕斑用模糊聚焦（ent-blur-focus）湿染浮现；群组 cho-stagger-list 按扇位错峰；转场用图形匹配（trn-graphic-match）母题接续与颜色继承（trn-color-carry）金地连续；金地 emp-highlight-sweep 缓扫一次。禁写实镜头与投影。

## 十二、禁止项与验收清单

- 禁止写实场景背景；禁止去掉溜込晕染；禁止透视与投影；禁止细节堆砌。
- 验收：金地负空间 ≥40%；母题重复有节律；色块内可见湿染晕斑；轮廓简练；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-dunhuang-mural',
    name: '敦煌壁画矿彩',
    nameEn: 'Dunhuang Mineral Mural',
    category: '世界文化',
    description:
      '土红墙面上飞天衣带如飘，石青石绿与朱砂在斑驳氧化中依旧鲜活，铁线描与兰叶描勾出丰圆形体，卷草藻井满壁装饰。庄严又沧桑的丝路矿彩世界，千年壁画的温度扑面而来。',
    suitableFor: '丝路与文化交流、佛教艺术史、颜料矿物化学、文物保护与修复、壁画技法',
    palette: {
      bg: '#9E4B33',
      primary: '#2C5A82',
      secondary: '#3E7C63',
      accent: ['#C0392B', '#C79A4B'],
    },
    fonts: { display: '思源宋体 Heavy（碑刻题记气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['斑驳', '飘逸', '庄严', '沧桑'],
    forbidden: [
      '使用尊重边界：作为佛教与世界文化遗产致敬呈现，避免戏谑挪用宗教形象',
      '禁止西式光影，须无影矿彩平涂叠染',
      '禁止鲜亮数字平滑色，须矿物颗粒+氧化斑驳',
      '禁止山水化（区别于青绿山水，主体是人物飞天经变）',
      '禁止大留白，须满壁装饰',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '飞天飘带感：power2.inOut 弧线流动，衣带永远走曲线，庄重无弹跳',
      entranceStyle: '模糊聚焦（ent-blur-focus）如壁画从洞窟幽暗中显影 + 描边生长（ent-draw-on）铁线描勾形',
      transitionStyle: '遮罩擦除（trn-wipe-mask）沿藻井边饰扫过换景 + 失焦叠化（trn-defocus-dissolve）',
      notes: '飘带用 amb-float-drift 弧线微飘常驻；人物群 cho-stagger-list 沿经变层次错峰；朱砂点睛 emp-accent-pulse 一次；禁高速剪辑',
    },
    mediumClaim: 'Dunhuang cave mural, mineral pigments on earthen plaster, weathered oxidized patina',
    texture: {
      heroTexture: '泥壁地仗斑驳 + 矿物颜料颗粒',
      secondary: ['铅粉氧化褐黑', '壁面剥落露底'],
      grainLevel: 2,
      grainPromptWord: 'weathered plaster and mineral granulation',
      edgeQuality: '铁线描匀力硬边 + 剥落破边',
      agingLevel: 'heavily weathered mural（氧化变色与剥落）',
    },
    lighting: {
      model: '无影平涂，靠矿彩明度与描线塑形；洞窟幽光感（flat shadeless mineral color, cave dimness, line-driven form）',
      shadow: '无投影',
      gradeName: 'cave-mineral',
    },
    eraArtifacts: ['铅白氧化成褐黑的变色', '壁面剥落与裂缝', '矿彩颗粒沉积', '藻井卷草边饰残损'],
    promptKit: {
      styleSuffix:
        'Dunhuang Mogao cave mural style, mineral pigments on earthen plaster ground, flying apsaras with flowing ribbons painted in azurite blue and malachite green over an iron-red and ochre base, cinnabar red accents, iron-wire and orchid-leaf brush outlines, rounded full figures, decorative canopy and scrolling-vine borders filling the wall, visible mineral granulation and weathered oxidized patina where lead white has darkened, flat shadeless sacred composition, cave dimness, no western shading, no photorealism, no 3D render, no neon',
      negativePrompt:
        'western shading, photorealism, 3D render, cast shadow, neon, clean bright color, smooth digital gradient, flat vector, white background, cel anime, glossy, no text, no watermark',
      paletteLine:
        'Palette: iron-red plaster #9E4B33, azurite blue #2C5A82, malachite green #3E7C63, cinnabar red #C0392B, earth ochre #C79A4B',
      bannedWords: ['neon', 'glossy', 'photorealistic', 'anime', 'clean bright'],
    },
    rendering: {
      cssVars: {
        '--bg': '#9E4B33',
        '--primary': '#2C5A82',
        '--secondary': '#3E7C63',
        '--accent': '#C0392B',
        '--accent-2': '#C79A4B',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '庄严而沧桑，像走进被千年矿彩焐热的洞窟',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'sacred weathered grandeur, silk-road pigment depth, timeworn mural dignity',
    },
    temperature: {
      axis: 'warm',
      register: 'earthen-mineral-warm',
      kelvinHint: '',
      promptWords: 'iron-red plaster warmth colliding with azurite and malachite cool minerals',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'weathered earthen plaster',
      imperfection: 'oxidized lead-white darkening, flaking plaster, mineral granulation',
      promptWords: 'weathered plaster texture, mineral pigment granulation, oxidized patina',
    },
    referenceAnchors: [
      { term: 'Dunhuang Mogao cave murals', type: 'place', strength: 'primary', legality: 'caution', contentLeak: '佛教与世界文化遗产锚：会带出飞天/经变/供养人形象，按尊重边界作文化艺术致敬呈现，避免戏谑挪用宗教形象' },
      { term: 'mineral pigment on plaster technique', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'dim cave ambience',
      direction: 'unstated, even',
      quality: 'flat',
      fillAndShadow: 'no shadows, form driven by line and pigment value',
      rim: 'none',
      atmosphere: 'cave dimness with dust-warmed air',
      contrastRatio: 'muted mineral contrast on earthen ground',
      promptLine: 'flat shadeless mineral color in cave dimness, form carried by iron-wire outlines',
    },
    feelLexicon: [
      { feel: '飞天飘逸', channel: 'composition', promptPhrase: 'flying apsaras with ribbons streaming in long arcs', avoidWords: ['stiff static figures', 'realistic anatomy'] },
      { feel: '氧化沧桑', channel: 'surface', promptPhrase: 'darkened oxidized patches and flaking plaster edges', avoidWords: ['clean bright color', 'smooth digital surface'] },
      { feel: '满壁庄严', channel: 'composition', promptPhrase: 'canopy and scrolling-vine borders filling the whole wall', avoidWords: ['large empty background', 'minimalist'] },
    ],
    negativeDiscipline: [
      { avoid: 'mocking or casual use of religious imagery', insteadSay: 'respectful cultural-heritage homage presentation', severity: 'hard' },
      { avoid: 'western light and shadow', insteadSay: 'flat mineral color with line-driven form', severity: 'hard' },
      { avoid: 'clean digital smoothness', insteadSay: 'weathered granulated pigment on aged plaster', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：土红地仗 #9E4B33、石青石绿+朱砂矿彩、铁线描、氧化斑驳做旧、满壁装饰。同窟系列冻结做旧程度与边饰纹样；同批生成并冻结 model/size/quality；修改时声明 keep mineral palette and weathering level, change only the mural scene。',
    design: `# DESIGN：敦煌壁画矿彩（wc-dunhuang-mural）v1.0

## 一、风格宣言与来源

- 第一眼感觉：土红的墙面上，飞天衣带如飘，石青石绿与朱砂在斑驳氧化中依旧鲜活。
- 来源考证：敦煌莫高窟壁画（4-14 世纪）：土红/土黄地仗上以石青、石绿、朱砂、赭石矿物颜料绘飞天、经变、供养人；铁线描与兰叶描并用；部分铅粉氧化变黑形成独特的沧桑色变。
- 使用尊重说明：属佛教与世界文化遗产，宜用于文化/艺术/历史科普致敬，避免戏谑或宗教不敬的挪用。
- 温度性格：暖；斑驳、飘逸、庄严沧桑。它相信时间的氧化本身就是最后一位画师。
- 适用：丝路与文化交流、佛教艺术史、颜料矿物化学、文物保护与修复、壁画技法；不适用：山水题（区别于青绿山水）与轻佻娱乐题。

## 二、复刻钥匙

1. 土红/赭黄暖地 + 石青石绿冷矿彩的对撞。
2. 铅白氧化褐黑的沧桑色变（标志性年代伪影）。
3. 铁线/兰叶描飞天 + 满壁装饰（藻井、卷草）。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #9E4B33 | 土红地（地仗底色） |
| 主色 | #2C5A82 | 石青 azurite（天/袍） |
| 次色 | #3E7C63 | 石绿 malachite（衣饰/山水） |
| 强调一 | #C0392B | 朱砂红（重点/璎珞） |
| 强调二 | #C79A4B | 赭黄（土黄/肤色打底） |
| 辅助 | #3A2A22 | 氧化褐黑（铅粉变色/轮廓） |

- 规律：土红/赭黄暖地为底，石青石绿冷矿彩为主体，朱砂点睛；铅白氧化成褐黑是标志性「变色」；矿物颗粒感明显、平涂叠染。

## 四、光线模型

- 无影平涂，靠矿彩明度与描线塑形；洞窟幽光感。调色名：cave-mineral。

## 五、质感与年代伪影

- 主纹理：泥壁地仗斑驳 + 矿物颜料颗粒；颗粒 2 档（weathered plaster and mineral granulation）。
- 年代伪影：铅白氧化成褐黑的变色、壁面剥落与裂缝、矿彩颗粒沉积、藻井卷草边饰残损。

## 六、图形与线条语言

- 铁线描（匀力）+ 兰叶描（提按）勾人物；飞天流线飘带；形体丰圆；装饰纹样（藻井、卷草）满铺。

## 七、材质媒介宣称

- mediumClaim：Dunhuang cave mural, mineral pigments on earthen plaster, weathered oxidized patina

## 八、构图版式

- 满壁经变构图、层叠人物；飞天沿藻井/边饰流动；对称中轴主尊；装饰边框与卷草满铺；无大留白。

## 九、字体图文

- 标题：思源宋体 Heavy（碑刻题记气质）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，榜题由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Dunhuang Mogao cave mural style, mineral pigments on earthen plaster ground, flying apsaras with flowing ribbons painted in azurite blue and malachite green over an iron-red and ochre base, cinnabar red accents, iron-wire and orchid-leaf brush outlines, rounded full figures, decorative canopy and scrolling-vine borders filling the wall, visible mineral granulation and weathered oxidized patina where lead white has darkened, flat shadeless sacred composition, cave dimness, no western shading, no photorealism, no 3D render, no neon"
- 负面词：western shading, photorealism, 3D render, cast shadow, neon, clean bright color, smooth digital gradient, flat vector, white background, cel anime, glossy, no text, no watermark
- 色板行：Palette: iron-red plaster #9E4B33, azurite blue #2C5A82, malachite green #3E7C63, cinnabar red #C0392B, earth ochre #C79A4B
- 冲突禁词：neon / glossy / photorealistic / anime / clean bright

## 十一、动效倾向

- 能量 calm；power2.inOut 弧线流动，衣带永远走曲线。入场以模糊聚焦（ent-blur-focus）如壁画从幽暗中显影、描边生长（ent-draw-on）铁线勾形；飘带 amb-float-drift 弧线微飘常驻；人物群 cho-stagger-list 沿经变层次错峰；朱砂点睛 emp-accent-pulse 一次；转场用遮罩擦除（trn-wipe-mask）沿边饰扫过与失焦叠化。禁高速剪辑与弹跳。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——作为文化遗产致敬呈现，避免戏谑挪用宗教形象。
- 禁止西式光影；禁止鲜亮数字平滑色；禁止山水化；禁止大留白。
- 验收：土红地仗底可见；石青石绿与朱砂并存；氧化褐黑变色至少一处；满壁装饰无大留白；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-minhwa-chaekgeori',
    name: '朝鲜书架民画',
    nameEn: 'Korean Minhwa Chaekgeori',
    category: '世界文化',
    description:
      '一整面书架被画成「越远越大」的奇妙逆透视，格子里塞满书卷、瓷瓶与花果，红绿蓝黄高纯度平涂并置，墨线勾格。鲜亮又稚拙的朝鲜庶民装饰绘画，素朴明快、趣味盎然。',
    suitableFor: '东亚文化史、透视与视知觉、书籍与文房、装饰艺术、民俗美术',
    palette: {
      bg: '#EBE0C6',
      primary: '#2A241C',
      secondary: '#2F5488',
      accent: ['#C0392B', '#E0B23A'],
    },
    fonts: { display: '霞鹜文楷（民画稚拙气质）', body: '思源宋体 / 霞鹜文楷' },
    mood: ['素朴', '明快', '稚趣', '装饰'],
    forbidden: [
      '使用尊重边界：注明为朝鲜庶民装饰绘画传统，尊重其文化语境',
      '禁止西式正确透视，须逆远近法扩张',
      '禁止写实光影，须无影平涂',
      '禁止低饱和灰调，须民画明快原色',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '格架陈列感：power3.out 干脆落位，器物如逐件摆上书架',
      entranceStyle: '弹性放大（ent-pop-scale）器物逐件摆上格架 + 方向滑入（ent-slide-fade）书格推入',
      transitionStyle: '推移（trn-push）逐格平移巡览 + 遮罩擦除（trn-wipe-mask）按格架分区换景',
      notes: '格中器物 cho-stagger-list 逐格错峰亮相是招牌；重点器物 emp-pulse 轻点一次；禁透视景深与镜头旋转',
    },
    mediumClaim: 'Korean minhwa folk painting, flat opaque color, ink outlines on paper',
    texture: {
      heroTexture: '纸本平涂 + 墨线勾格',
      secondary: ['纸纹', '手绘色块微不匀'],
      grainLevel: 1,
      grainPromptWord: 'paper texture with flat opaque folk color',
      edgeQuality: '墨线硬轮廓 + 平涂色块',
      agingLevel: 'lightly aged folk paper（纸面微黄）',
    },
    lighting: {
      model: '无影平涂，装饰性均光（flat shadeless decorative color, no light source）',
      shadow: '无投影',
      gradeName: 'minhwa-flat',
    },
    eraArtifacts: ['纸面微黄', '手绘色块不匀', '民画程式化器物造型', '逆透视书格结构'],
    promptKit: {
      styleSuffix:
        'Korean minhwa chaekgeori folk painting, flat opaque color with ink outlines on cream paper ground, a wall of bookshelves filled with stacked books scholar objects porcelain vases and fruit, distinctive reverse perspective where distant compartments grow larger and splay outward, bright folk palette of jade green ultramarine cinnabar red and gamboge yellow in high-contrast juxtaposition, stylized symmetrical objects, flat shadeless decorative coloring, dense orderly grid composition, naive charm, paper texture, no western perspective, no photorealism, no 3D render, no gradient',
      negativePrompt:
        'western linear perspective, photorealism, 3D render, cast shadow, gradient shading, muted desaturated palette, neon, cluttered chaos, blurry, clean vector minimalism, no text, no watermark',
      paletteLine:
        'Palette: cream paper #EBE0C6, ink outline #2A241C, ultramarine #2F5488, cinnabar red #C0392B, gamboge yellow #E0B23A',
      bannedWords: ['linear perspective', 'photorealistic', 'muted', 'neon', 'minimalism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EBE0C6',
        '--primary': '#2A241C',
        '--secondary': '#2F5488',
        '--accent': '#C0392B',
        '--accent-2': '#E0B23A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '明快而稚趣，像一面越远越大的欢喜书架',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'naive folk charm, cheerful orderly abundance, honest decorative delight',
    },
    temperature: {
      axis: 'warm',
      register: 'folk-paper-warm',
      kelvinHint: '',
      promptWords: 'cream paper warmth carrying bright jade, cinnabar and gamboge folk colors',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'hand-painted paper with uneven fills',
      imperfection: 'slightly uneven hand-applied color, aged paper tone',
      promptWords: 'paper texture, flat opaque folk color, hand-painted unevenness',
    },
    referenceAnchors: [
      { term: 'chaekgeori folk screens', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '朝鲜庶民装饰绘画传统锚：按尊重边界注明民间装饰属性；会带出书架+文房清玩母题——正是本体' },
      { term: 'reverse perspective composition', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能被模型「纠正」回西式透视，需强调 distant compartments grow larger' },
    ],
    lightingScript: {
      keySource: 'none: flat decorative light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, hierarchy via color juxtaposition',
      rim: 'none',
      atmosphere: 'bright folk-room cheer',
      contrastRatio: 'high-saturation blocks on cream',
      promptLine: 'flat shadeless folk coloring, no light source, high-contrast color juxtaposition',
    },
    feelLexicon: [
      { feel: '逆透视奇趣', channel: 'composition', promptPhrase: 'bookshelf compartments splaying outward and growing with distance', avoidWords: ['correct linear perspective', 'vanishing point'] },
      { feel: '格中清玩', channel: 'composition', promptPhrase: 'each compartment stacked with books, vases and fruit in stylized symmetry', avoidWords: ['empty shelves', 'chaotic pile'] },
      { feel: '民画原色', channel: 'color', promptPhrase: 'jade, ultramarine, cinnabar and gamboge laid flat side by side', avoidWords: ['muted gray tones', 'gradient'] },
    ],
    negativeDiscipline: [
      { avoid: 'western correct perspective', insteadSay: 'reverse perspective expanding toward the distance', severity: 'hard' },
      { avoid: 'realistic light and shadow', insteadSay: 'flat shadeless decorative color', severity: 'hard' },
      { avoid: 'desaturated sophisticated palette', insteadSay: 'bright honest folk primaries', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米纸底 #EBE0C6、逆透视书格结构、墨线勾格+高纯度平涂、程式化器物。同系列冻结格架层数与器物词汇表；同批生成并冻结 model/size/quality；修改时声明 keep reverse-perspective shelf grammar and folk palette, change only the objects in the compartments。',
    design: `# DESIGN：朝鲜书架民画（wc-minhwa-chaekgeori）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一整面书架被画成「越远越大」的奇妙透视，格子里塞满书卷、瓷瓶与花果，鲜亮又稚拙。
- 来源考证：朝鲜王朝民画 책거리（chaekgeori，「书与物」）：以逆远近法（近小远大反转）描绘层层书架与文房清玩、瓷器花果，色彩明快素朴，是庶民装饰绘画。
- 使用尊重说明：为朝鲜半岛庶民艺术传统，宜作文化科普致敬，注明其民间装饰属性。
- 温度性格：中性偏暖；素朴、明快、装饰稚趣。它相信「画得不对」的透视里装着更诚实的欢喜。
- 适用：东亚文化史、透视与视知觉、书籍与文房、装饰艺术、民俗美术；不适用：需要精确空间感与写实光影的题。

## 二、复刻钥匙

1. 逆透视书架网格（远处格子更大更外扩）。
2. 高纯度红绿蓝黄平涂并置。
3. 程式化对称静物密集陈列。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #EBE0C6 | 米绢底 |
| 主色 | #2A241C | 墨轮廓（书架/器物线） |
| 次色 | #2F5488 | 群青蓝（瓷/书） |
| 强调一 | #C0392B | 丹朱红（书套/花果） |
| 强调二 | #E0B23A | 藤黄（黄铜/花/果） |
| 辅助 | #3E7A5A | 丹青绿（书套/器皿） |

- 规律：米绢暖底；红绿蓝黄高纯度平涂并置，墨线勾格；色块规整分布于书格网格；明快对比但不刺眼。

## 四、光线模型

- 无影平涂，装饰性均光。调色名：minhwa-flat。

## 五、质感与年代伪影

- 主纹理：纸本平涂 + 墨线勾格；颗粒 1 档（paper texture with flat opaque folk color）。
- 年代伪影：纸面微黄、手绘色块不匀、民画程式化器物造型、逆透视书格结构。

## 六、图形与线条语言

- 墨线勾方正书架网格与器物；逆透视（远处格子更大更外扩）；器物程式化对称；密集陈列填满格架。

## 七、材质媒介宣称

- mediumClaim：Korean minhwa folk painting, flat opaque color, ink outlines on paper

## 八、构图版式

- 书架网格满构图，逆远近法扩张；每格一组静物对称陈列；正面平铺；密集但秩序井然。

## 九、字体图文

- 标题：霞鹜文楷（民画稚拙气质）；正文：思源宋体 / 霞鹜文楷。图像生成默认 no text，题签由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Korean minhwa chaekgeori folk painting, flat opaque color with ink outlines on cream paper ground, a wall of bookshelves filled with stacked books scholar objects porcelain vases and fruit, distinctive reverse perspective where distant compartments grow larger and splay outward, bright folk palette of jade green ultramarine cinnabar red and gamboge yellow in high-contrast juxtaposition, stylized symmetrical objects, flat shadeless decorative coloring, dense orderly grid composition, naive charm, paper texture, no western perspective, no photorealism, no 3D render, no gradient"
- 负面词：western linear perspective, photorealism, 3D render, cast shadow, gradient shading, muted desaturated palette, neon, cluttered chaos, blurry, clean vector minimalism, no text, no watermark
- 色板行：Palette: cream paper #EBE0C6, ink outline #2A241C, ultramarine #2F5488, cinnabar red #C0392B, gamboge yellow #E0B23A
- 冲突禁词：linear perspective / photorealistic / muted / neon / minimalism

## 十一、动效倾向

- 能量 medium；power3.out 干脆落位如摆上书架。入场以弹性放大（ent-pop-scale）器物逐件上架、书格 ent-slide-fade 推入；格中器物 cho-stagger-list 逐格错峰亮相（招牌）；重点器物 emp-pulse 轻点一次；转场用推移（trn-push）逐格巡览与遮罩擦除（trn-wipe-mask）按格分区。禁透视景深、旋转与写实运镜。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——注明为朝鲜庶民装饰绘画传统，尊重其文化语境。
- 禁止西式正确透视；禁止写实光影；禁止低饱和灰调。
- 验收：逆透视外扩可辨；四原色平涂并置；格架网格满构图；器物程式化对称；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-persian-miniature',
    name: '波斯细密画',
    nameEn: 'Persian Miniature',
    category: '世界文化',
    description:
      '没有阴影的鲜艳世界：高地平线把空间压成装饰面，青金蓝、细密金与松石绿铺满花砖与地毯图案，极细墨线勾出一切，人物小而程式。繁密华丽的波斯抄本气质，精工典雅。',
    suitableFor: '伊斯兰艺术史、几何与图案数学、天文与手稿科学、诗歌与叙事、丝路文明',
    palette: {
      bg: '#EDE2C4',
      primary: '#1E4B8F',
      secondary: '#3AA6A0',
      accent: ['#D4A537', '#B23A48'],
    },
    fonts: { display: '思源宋体 Medium（书法栏衬线气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['繁密', '华丽', '程式', '典雅'],
    forbidden: [
      '使用尊重边界：尊重伊斯兰艺术宗教语境，避免不当挪用圣像',
      '禁止阴影与写实透视，须无影平涂+高视点',
      '禁止松散笔触，须极细精工线与繁密图案',
      '禁止大留白极简，须图案满铺华丽',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '细密画精工感：power2.inOut 细腻匀滑，图案如手工逐格填绘',
      entranceStyle: '遮罩揭示（ent-mask-reveal）图案自边框向内铺满 + 描边生长（ent-draw-on）细墨线先行',
      transitionStyle: '推移（trn-push）翻页式换场 + 图形匹配（trn-graphic-match）以图案母题接续',
      notes: '花砖/地毯图案 cho-stagger-list 逐格铺开是招牌；金饰 emp-highlight-sweep 缓扫；禁景深虚化与快速缩放',
    },
    mediumClaim: 'Persian miniature, opaque watercolor and gold on paper, ultra-fine line, no shadow',
    texture: {
      heroTexture: '不透明水彩细腻平涂 + 金饰',
      secondary: ['纸面光洁', '装饰边框'],
      grainLevel: 0,
      grainPromptWord: 'smooth polished paper, ultra-fine detail',
      edgeQuality: '极细墨线勾一切轮廓与图案',
      agingLevel: 'manuscript page（抄本页缘微旧）',
    },
    lighting: {
      model: '无影平涂，金饰反光为唯一亮点（flat shadeless brilliance, gold-accent reflection）',
      shadow: '无投影',
      gradeName: 'miniature-flat-brilliance',
    },
    eraArtifacts: ['抄本页缘微旧', '装饰边框与书法栏', '金饰点睛', '高视点多视点并置'],
    promptKit: {
      styleSuffix:
        'Persian miniature painting in the Shahnameh Tabriz style, opaque watercolor and gold on ivory paper, ultra-fine ink outlines with no shadow, high horizon compressing space into flat decorative planes, multiple simultaneous viewpoints, intricate tile patterns carpets and dense flowering fields, lapis ultramarine gold turquoise and crimson in flat high-saturation color, small stylized figures, ornate border and calligraphic panel, brilliant flat shadeless illumination with gold-accent shimmer, no western perspective, no photorealism, no 3D render, no gradient',
      negativePrompt:
        'western perspective, photorealism, 3D render, cast shadow, gradient shading, muted palette, neon, sketchy loose lines, empty minimalism, blurry, modern vector, no text beyond the calligraphic panel, no watermark',
      paletteLine:
        'Palette: ivory paper #EDE2C4, lapis ultramarine #1E4B8F, turquoise #3AA6A0, miniature gold #D4A537, crimson #B23A48',
      bannedWords: ['sketchy', 'minimalism', 'photorealistic', 'muted', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDE2C4',
        '--primary': '#1E4B8F',
        '--secondary': '#3AA6A0',
        '--accent': '#D4A537',
        '--accent-2': '#B23A48',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '繁密而典雅，像一页铺满青金与金饰的波斯抄本',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'ornate manuscript opulence, jewel-dense patterning, courtly precision',
    },
    temperature: {
      axis: 'neutral',
      register: 'manuscript-jewel-neutral',
      kelvinHint: '',
      promptWords: 'ivory paper poised between lapis-turquoise cool and gold-crimson warmth',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'polished paper with opaque pigment and gold',
      imperfection: 'manuscript page edge aging only, otherwise immaculate',
      promptWords: 'smooth polished paper, ultra-fine detail, gold-accent shimmer',
    },
    referenceAnchors: [
      { term: 'Shahnameh Tabriz school miniatures', type: 'era', strength: 'primary', legality: 'caution', contentLeak: '伊斯兰艺术宗教语境锚：按尊重边界避免不当挪用圣像；会带出宫廷人物与花园战场母题，需声明主体场景' },
      { term: 'opaque watercolor and gold illumination', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: flat shadeless brilliance',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, gold accents as the only sparkle',
      rim: 'none',
      atmosphere: 'jewel-box stillness',
      contrastRatio: 'high-saturation flats on ivory',
      promptLine: 'flat shadeless illumination, gold-accent shimmer as the only light event',
    },
    feelLexicon: [
      { feel: '高位压平', channel: 'composition', promptPhrase: 'high horizon compressing the scene into stacked decorative planes', avoidWords: ['western perspective', 'depth of field'] },
      { feel: '图案富裕', channel: 'surface', promptPhrase: 'intricate tile, carpet and flowering-field patterns filling every zone', avoidWords: ['empty minimalism', 'plain background'] },
      { feel: '青金炫彩', channel: 'color', promptPhrase: 'lapis ultramarine, turquoise, gold and crimson in flat saturation', avoidWords: ['muted palette', 'gradient shading'] },
    ],
    negativeDiscipline: [
      { avoid: 'improper use of sacred imagery', insteadSay: 'respectful historical-art presentation of the tradition', severity: 'hard' },
      { avoid: 'shadows and western perspective', insteadSay: 'flat shadeless multi-viewpoint composition', severity: 'hard' },
      { avoid: 'loose sketchy strokes', insteadSay: 'ultra-fine precise outlines and dense pattern work', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：象牙纸 #EDE2C4、高地平线多视点、极细墨线+高纯平涂、装饰边框+书法栏、金饰点睛。同系列冻结边框纹样与人物比例；同批生成并冻结 model/size/quality；修改时声明 keep miniature flatness and pattern density, change only the narrative scene。',
    design: `# DESIGN：波斯细密画（wc-persian-miniature）v1.0

## 一、风格宣言与来源

- 第一眼感觉：没有阴影的鲜艳世界里，人物、花砖、地毯以极繁密的图案铺满，高处的地平线把空间压成装饰。
- 来源考证：波斯细密画（Persian miniature，14-16 世纪，《列王纪》Shahnameh、大不里士与设拉子画派）：无阴影高纯度平涂、高视点多视点空间、繁复的地毯与花砖图案、金饰，人物程式化。
- 使用尊重说明：伊斯兰文化艺术传统，尊重其历史与宗教语境，避免不当挪用圣像。
- 温度性格：中性偏暖；繁密、华丽、程式典雅。它相信图案的密度即是叙事的富裕。
- 适用：伊斯兰艺术史、几何与图案数学、天文与手稿科学、诗歌与叙事、丝路文明；不适用：极简留白与写实光影题。

## 二、复刻钥匙

1. 无影高纯度平涂 + 高视点多视点并置。
2. 繁密花砖/地毯图案密度（图案承担色彩密度）。
3. 青金蓝 + 金 + 松石绿 + 极细墨线。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #EDE2C4 | 象牙纸 |
| 主色 | #1E4B8F | 青金蓝 lapis（天/袍） |
| 次色 | #3AA6A0 | 松石绿 turquoise（花砖/装饰） |
| 强调一 | #D4A537 | 细密金（金饰/背景金） |
| 强调二 | #B23A48 | 绯红（衣饰/焦点） |
| 辅助 | #3A2E22 | 墨线褐（细勾轮廓） |

- 规律：象牙底；青金蓝 + 金 + 松石绿为华丽主调，绯红点睛；高纯度平涂无渐变；图案（花砖/地毯）承担大量色彩密度。

## 四、光线模型

- 无影平涂，金饰反光为唯一亮点。调色名：miniature-flat-brilliance。

## 五、质感与年代伪影

- 主纹理：不透明水彩细腻平涂 + 金饰；颗粒 0 档（smooth polished paper, ultra-fine detail）。
- 年代伪影：抄本页缘微旧、装饰边框与书法栏、金饰点睛、高视点多视点并置的空间程式。

## 六、图形与线条语言

- 极细墨线勾一切轮廓与图案；高视点、多视点并置；建筑/地毯以正面展开图案化；人物小而程式；花卉繁密填空。

## 七、材质媒介宣称

- mediumClaim：Persian miniature, opaque watercolor and gold on paper, ultra-fine line, no shadow

## 八、构图版式

- 高地平线压缩空间为装饰面；多视点并置（俯视地毯 + 正面墙）；繁密花卉与几何图案满铺；常有装饰边框与书法栏。

## 九、字体图文

- 标题：思源宋体 Medium（书法栏衬线气质）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，书法栏文字由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Persian miniature painting in the Shahnameh Tabriz style, opaque watercolor and gold on ivory paper, ultra-fine ink outlines with no shadow, high horizon compressing space into flat decorative planes, multiple simultaneous viewpoints, intricate tile patterns carpets and dense flowering fields, lapis ultramarine gold turquoise and crimson in flat high-saturation color, small stylized figures, ornate border and calligraphic panel, brilliant flat shadeless illumination with gold-accent shimmer, no western perspective, no photorealism, no 3D render, no gradient"
- 负面词：western perspective, photorealism, 3D render, cast shadow, gradient shading, muted palette, neon, sketchy loose lines, empty minimalism, blurry, modern vector, no text beyond the calligraphic panel, no watermark
- 色板行：Palette: ivory paper #EDE2C4, lapis ultramarine #1E4B8F, turquoise #3AA6A0, miniature gold #D4A537, crimson #B23A48
- 冲突禁词：sketchy / minimalism / photorealistic / muted / neon

## 十一、动效倾向

- 能量 calm；power2.inOut 细腻匀滑如手工填绘。入场以遮罩揭示（ent-mask-reveal）图案自边框向内铺满、细墨线 ent-draw-on 先行；花砖/地毯 cho-stagger-list 逐格铺开（招牌）；金饰 emp-highlight-sweep 缓扫；转场用推移（trn-push）翻页式换场与图形匹配（trn-graphic-match）以母题接续。禁景深虚化、快速缩放与阴影动效。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——尊重伊斯兰艺术宗教语境，避免不当挪用圣像。
- 禁止阴影与写实透视；禁止松散笔触；禁止大留白极简。
- 验收：高地平线成立；至少两种图案系统（花砖/地毯/花田）；线条极细且连续；金饰点睛存在；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-madhubani',
    name: '印度密提拉画',
    nameEn: 'Madhubani Mithila Painting',
    category: '世界文化',
    description:
      '粗黑双线勾出的孔雀与莲花之间，每一寸空隙都被细密排线和网格填满：藤红、靛蓝、姜黄、叶绿高饱和平填，满构图无留白。热烈而质朴的南亚民俗生命力扑面而来。',
    suitableFor: '南亚民俗与文化、生物母题（鱼鸟莲）、图案与对称、女性传统技艺、天然颜料',
    palette: {
      bg: '#E9DCC0',
      primary: '#1C1712',
      secondary: '#2C4E7A',
      accent: ['#C0392B', '#E0A828'],
    },
    fonts: { display: '站酷快乐体（民艺手绘气质）', body: '思源黑体 / 霞鹜文楷' },
    mood: ['满密', '质朴', '热烈', '生命力'],
    forbidden: [
      '使用尊重边界：注明为密提拉社群（尤以女性）活态传承艺术，致敬性使用、勿商业冒用具体宗教圣像',
      '禁止单线轮廓，须标志性双线勾边',
      '禁止留白，须密集填纹满构图',
      '禁止写实光影与透视',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '手绘填纹感：power2.out 稳定推进，纹样如竹笔逐区填画',
      entranceStyle: '描边生长（ent-draw-on）双线轮廓先画、排线网格随后填充 + 遮罩揭示（ent-mask-reveal）',
      transitionStyle: '遮罩擦除（trn-wipe-mask）沿图案边框推进 + 图形匹配（trn-graphic-match）母题对称接续',
      notes: '填纹分区 cho-stagger-list 逐区完成是招牌；母题对称出现可用 emp-pulse 呼应；禁景深与光影动效',
    },
    mediumClaim: 'Madhubani painting, double-line outline with dense hatching fill, natural pigments',
    texture: {
      heroTexture: '双线轮廓内的密集排线/网格/点阵',
      secondary: ['纸/土墙底纹', '天然颜料平填'],
      grainLevel: 1,
      grainPromptWord: 'natural paper and mud-wall texture',
      edgeQuality: '双线硬边 + 满密填纹',
      agingLevel: 'folk wall painting（墙面手作感）',
    },
    lighting: {
      model: '无影平涂，装饰均光（flat shadeless folk color, no light source）',
      shadow: '无投影',
      gradeName: 'mithila-flat',
    },
    eraArtifacts: ['土墙/纸底手作纹', '天然颜料色泽', '重复图案边框', '竹笔线描痕'],
    promptKit: {
      styleSuffix:
        'Madhubani Mithila folk painting, double-line black outlines filled with dense cross-hatching grids and dotted patterns, stylized symmetrical motifs of peacocks fish lotus trees and deities, natural pigment palette of madder red indigo blue turmeric yellow and leaf green over a natural paper or mud-wall ground, every gap filled with line texture leaving no empty space, flat shadeless folk color, patterned border framing the scene, frontal decorative composition, no gradient, no shadow, no photorealism, no 3D render, no western perspective',
      negativePrompt:
        'photorealism, 3D render, cast shadow, gradient shading, empty negative space, muted palette, neon, western perspective, single thin outline, blurry, minimalism, no text, no watermark',
      paletteLine:
        'Palette: natural paper #E9DCC0, double-line black #1C1712, indigo blue #2C4E7A, madder red #C0392B, turmeric yellow #E0A828',
      bannedWords: ['minimalism', 'empty space', 'photorealistic', 'neon', 'single outline'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E9DCC0',
        '--primary': '#1C1712',
        '--secondary': '#2C4E7A',
        '--accent': '#C0392B',
        '--accent-2': '#E0A828',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '热烈而质朴，像被生命纹样填满每一寸的墙',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'exuberant folk vitality, hand-filled abundance, celebratory density',
    },
    temperature: {
      axis: 'warm',
      register: 'earth-pigment-warm',
      kelvinHint: '',
      promptWords: 'natural paper warmth alive with madder red, turmeric and indigo',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'mud-wall and rough paper with bamboo-pen ink',
      imperfection: 'hand-drawn line wobble, natural pigment unevenness',
      promptWords: 'natural paper and mud-wall texture, hand-hatched fills',
    },
    referenceAnchors: [
      { term: 'Mithila women painting tradition', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '活态社群传承艺术锚：按尊重边界致敬性使用并注明来源，勿商业冒用具体宗教圣像；会带出孔雀/鱼/莲花母题——正是本体' },
      { term: 'natural pigment double-line drawing', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: flat folk color',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, all texture from hatching density',
      rim: 'none',
      atmosphere: 'festive village warmth',
      contrastRatio: 'saturated fills inside black double lines',
      promptLine: 'flat shadeless natural pigment color, no light source, texture carried by hatch density',
    },
    feelLexicon: [
      { feel: '双线骨架', channel: 'surface', promptPhrase: 'bold double-line black outlines around every motif', avoidWords: ['single thin outline', 'sketchy line'] },
      { feel: '满密庆典', channel: 'composition', promptPhrase: 'every gap filled with cross-hatching, grids and dots', avoidWords: ['empty negative space', 'minimalism'] },
      { feel: '天然原色', channel: 'color', promptPhrase: 'madder red, indigo, turmeric and leaf green in flat folk saturation', avoidWords: ['muted palette', 'neon plastic'] },
    ],
    negativeDiscipline: [
      { avoid: 'misusing sacred deity imagery', insteadSay: 'respectful homage citing the Mithila community tradition', severity: 'hard' },
      { avoid: 'single-line outlines', insteadSay: 'signature double-line contours', severity: 'hard' },
      { avoid: 'empty breathing space', insteadSay: 'full-coverage pattern fills as celebration', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：纸底 #E9DCC0、双线勾边、满密填纹无留白、天然颜料四色、图案边框。同系列冻结母题词汇与边框纹样；同批生成并冻结 model/size/quality；修改时声明 keep double-line and full-fill grammar, change only the motif arrangement。',
    design: `# DESIGN：印度密提拉画（wc-madhubani）v1.0

## 一、风格宣言与来源

- 第一眼感觉：粗黑双线勾出的孔雀与莲花之间，每一寸空隙都被细密的线纹和网格填满，热烈而满溢。
- 来源考证：印度比哈尔邦密提拉地区的 Madhubani/Mithila 画（传统由乡村妇女在墙面与地面创作，后转入纸本）：双线勾轮廓内填密集排线/网格，鱼、孔雀、莲花、神祇等母题，天然颜料，满密无留白。
- 使用尊重说明：为特定社群（尤以女性）世代传承的活态民俗艺术，宜致敬性使用并注明来源，避免商业性冒用具体宗教圣像。
- 温度性格：暖；满密、质朴、生命热烈。它相信被填满的每一寸都在说：生活值得庆祝。
- 适用：南亚民俗与文化、生物母题（鱼鸟莲）、图案与对称、女性传统技艺、天然颜料；不适用：极简留白与写实景深题。

## 二、复刻钥匙

1. 双线轮廓（两条平行线夹出边）+ 密集排线网格填满。
2. 孔雀/鱼/莲程式化对称母题。
3. 天然高饱和平填 + 满构图无留白。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E9DCC0 | 本白纸/土墙 |
| 主色 | #1C1712 | 双线黑（轮廓与填纹） |
| 次色 | #2C4E7A | 靛蓝（孔雀/水） |
| 强调一 | #C0392B | 藤红（花/身体） |
| 强调二 | #E0A828 | 姜黄（黄底/太阳） |
| 辅助 | #3E7A4E | 叶绿（叶/藤） |

- 规律：本白底；黑双线勾形后以红/蓝/黄/绿高饱和平填，再以黑细线做排线/网格填满负空间；无渐变、无阴影，密度即装饰。

## 四、光线模型

- 无影平涂，装饰均光。调色名：mithila-flat。

## 五、质感与年代伪影

- 主纹理：双线轮廓内的密集排线/网格/点阵；颗粒 1 档（natural paper and mud-wall texture）。
- 年代伪影：土墙/纸底手作纹、天然颜料色泽、重复图案边框、竹笔线描痕。

## 六、图形与线条语言

- 标志性「双线轮廓」；内部密集排线、交叉网格、点阵填充；母题程式化对称（鱼、孔雀、莲、树、神）；满构图无留白。

## 七、材质媒介宣称

- mediumClaim：Madhubani painting, double-line outline with dense hatching fill, natural pigments

## 八、构图版式

- 满幅无留白，母题居中对称，四周花草鱼鸟填满；边框以重复图案封边；平面正面展开。

## 九、字体图文

- 标题：站酷快乐体（民艺手绘气质）；正文：思源黑体 / 霞鹜文楷。图像生成默认 no text，标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Madhubani Mithila folk painting, double-line black outlines filled with dense cross-hatching grids and dotted patterns, stylized symmetrical motifs of peacocks fish lotus trees and deities, natural pigment palette of madder red indigo blue turmeric yellow and leaf green over a natural paper or mud-wall ground, every gap filled with line texture leaving no empty space, flat shadeless folk color, patterned border framing the scene, frontal decorative composition, no gradient, no shadow, no photorealism, no 3D render, no western perspective"
- 负面词：photorealism, 3D render, cast shadow, gradient shading, empty negative space, muted palette, neon, western perspective, single thin outline, blurry, minimalism, no text, no watermark
- 色板行：Palette: natural paper #E9DCC0, double-line black #1C1712, indigo blue #2C4E7A, madder red #C0392B, turmeric yellow #E0A828
- 冲突禁词：minimalism / empty space / photorealistic / neon / single outline

## 十一、动效倾向

- 能量 medium；power2.out 如竹笔逐区填画。入场以描边生长（ent-draw-on）双线轮廓先画、排线网格随后填充；填纹分区 cho-stagger-list 逐区完成（招牌）；对称母题 emp-pulse 呼应；转场用遮罩擦除（trn-wipe-mask）沿图案边框推进与图形匹配（trn-graphic-match）对称接续。禁景深、光影与快速缩放。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——注明为密提拉社群（尤以女性）活态传承艺术，致敬性使用、勿商业冒用具体宗教圣像。
- 禁止单线轮廓；禁止留白；禁止写实光影与透视。
- 验收：双线轮廓可辨；负空间全部有填纹；母题对称；边框图案封边；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-papel-picado',
    name: '墨西哥剪纸旗',
    nameEn: 'Papel Picado',
    category: '世界文化',
    description:
      '一串串鲜艳薄纸旗挂在空中，凿刻出的骷髅与花卉镂空图案随风轻晃，逆光把每张纸都照得透亮。品红、橙、松绿、紫、柠黄节庆撞色，欢快里带着温柔的纪念意味。',
    suitableFor: '拉美文化与节庆、纸艺工艺、光的透射、民俗与纪念、色彩心理',
    palette: {
      bg: '#F3ECDD',
      primary: '#E23E8A',
      secondary: '#1FB3B0',
      accent: ['#F28C28', '#F5D02F'],
    },
    fonts: { display: '站酷快乐体（节庆手作气质）', body: '思源黑体 / MiSans' },
    mood: ['节庆', '通透', '欢快', '纪念'],
    forbidden: [
      '使用尊重边界：尊重亡灵节纪念意义，避免猎奇化死亡符号',
      '禁止把镂空画成实心图案（负空间即图案是本体）',
      '禁止阴森恐怖化骷髅，须欢快节庆基调',
      '禁止不透光的厚纸，须逆光半透',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '微风节庆感：sine.inOut 摆动循环，旗面轻晃有呼吸，落位带小弹性',
      entranceStyle: '方向滑入（ent-slide-fade）旗串横向拉入 + 弹性放大（ent-pop-scale）单旗展开',
      transitionStyle: '遮挡擦除（trn-occlusion-wipe）用一整串旗扫过换景 + 硬切（trn-hard-cut）节拍切换',
      notes: '旗串 amb-float-drift 常驻轻摆（招牌）；多串 cho-stagger-list 错峰摆动禁齐晃；逆光亮度用 amb-glow-pulse 微呼吸',
    },
    mediumClaim: 'papel picado, chiseled tissue-paper cutout banners, backlit translucency',
    texture: {
      heroTexture: '薄棉纸纤维 + 逆光半透',
      secondary: ['凿刻毛边', '旗串投下的轻影'],
      grainLevel: 1,
      grainPromptWord: 'translucent tissue-paper fiber',
      edgeQuality: '凿刻硬边镂空 + 底缘流苏',
      agingLevel: 'none（节庆新纸）',
    },
    lighting: {
      model: '逆光透纸（半透），镂空处最亮（backlight through translucent tissue, glowing cutouts）',
      shadow: '仅旗与旗的轻叠影',
      gradeName: 'fiesta-backlight',
    },
    eraArtifacts: ['凿刻毛边', '薄纸褶皱', '旗串线绳', '底缘流苏'],
    promptKit: {
      styleSuffix:
        'Mexican papel picado banner style, rows of chiseled tissue-paper flags strung across the frame for a Day of the Dead festival, each flag a single bright color with symmetrical cutout patterns of skulls flowers and birds where the negative space forms the design, high-saturation fiesta palette of magenta orange teal violet and yellow, backlight glowing through the translucent paper, fringed bottom edges, gentle diagonal sway, layered strings for depth, no photorealism, no 3D render, no gradient shading, no dark morbid tone',
      negativePrompt:
        'photorealism, 3D render, gradient shading, cast shadow, muted palette, morbid horror tone, neon glow, cluttered, opaque heavy paper, single flat flag, no text, no watermark',
      paletteLine:
        'Palette: sky cream #F3ECDD, fiesta magenta #E23E8A, teal #1FB3B0, orange #F28C28, lemon yellow #F5D02F',
      bannedWords: ['morbid', 'horror', 'photorealistic', 'opaque', 'muted'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F3ECDD',
        '--primary': '#E23E8A',
        '--secondary': '#1FB3B0',
        '--accent': '#F28C28',
        '--accent-2': '#F5D02F',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '欢快而温柔，像逆光里一串透亮的节庆纸旗',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'festive luminous cheer, tender commemorative joy, fluttering paper lightness',
    },
    temperature: {
      axis: 'warm',
      register: 'fiesta-backlight-warm',
      kelvinHint: 'bright afternoon backlight',
      promptWords: 'sun-backlit magenta, orange and teal glowing like stained tissue',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'translucent chiseled tissue paper',
      imperfection: 'chisel burrs, paper creases, string ties',
      promptWords: 'translucent tissue-paper fiber, chiseled cutout edges, fringed hems',
    },
    referenceAnchors: [
      { term: 'papel picado Day of the Dead banners', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '亡灵节文化锚：按尊重边界呈现纪念与庆祝意味，骷髅是怀念不是恐怖；会带出旗串+骷髅花鸟镂空——正是本体' },
      { term: 'backlit paper cut craft', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能漂向中式红色剪纸，需锁定 fiesta 多色旗串形式' },
    ],
    lightingScript: {
      keySource: 'strong backlight through the paper',
      direction: 'from behind the banner strings',
      quality: 'soft',
      fillAndShadow: 'cutout holes glow brightest, gentle overlap shadows between flags',
      rim: 'bright halo along fringed edges',
      atmosphere: 'clear festival afternoon air',
      contrastRatio: 'glowing paper on soft cream sky',
      promptLine: 'backlight glowing through translucent tissue, cutouts as the brightest points, soft flag-overlap shadows',
    },
    feelLexicon: [
      { feel: '负形叙事', channel: 'composition', promptPhrase: 'symmetrical cutout patterns where negative space forms the design', avoidWords: ['solid printed pattern', 'filled shapes'] },
      { feel: '节庆撞色', channel: 'color', promptPhrase: 'one saturated fiesta color per flag strung in alternating rhythm', avoidWords: ['muted palette', 'single color string'] },
      { feel: '微风摆动', channel: 'composition', promptPhrase: 'gentle diagonal sway along layered banner strings', avoidWords: ['rigid static rows', 'storm chaos'] },
    ],
    negativeDiscipline: [
      { avoid: 'morbid horror skulls', insteadSay: 'cheerful commemorative calavera cutouts', severity: 'hard' },
      { avoid: 'solid filled patterns', insteadSay: 'negative-space cutouts as the design itself', severity: 'hard' },
      { avoid: 'opaque heavy paper', insteadSay: 'backlit translucent tissue glow', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：奶油天空 #F3ECDD、一旗一色多串错层、镂空负形图案、逆光透亮、底缘流苏。同系列冻结旗形尺寸与串距；同批生成并冻结 model/size/quality；修改时声明 keep banner-string grammar and backlit translucency, change only the cutout motifs。',
    design: `# DESIGN：墨西哥剪纸旗（wc-papel-picado）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一串串鲜艳的薄纸旗挂在空中，凿刻出的骷髅与花卉镂空图案随风轻晃、透着背后的光。
- 来源考证：墨西哥 papel picado（凿刻薄棉纸/宣纸旗串），用于亡灵节（Dia de Muertos）与节庆：成串悬挂的彩色薄纸被凿刻出骷髅、花卉、飞鸟等镂空图案，逆光时透亮飘动。
- 使用尊重说明：与亡灵节等文化/宗教节庆相关，宜尊重其纪念意义，避免猎奇化死亡符号——骷髅在此是怀念与庆祝，不是恐怖。
- 温度性格：暖；节庆、通透、欢快纪念。它相信光穿过纸的那一刻，纪念变成了庆典。
- 适用：拉美文化与节庆、纸艺工艺、光的透射、民俗与纪念、色彩心理；不适用：恐怖惊悚与沉重阴郁题。

## 二、复刻钥匙

1. 成串单色薄纸旗 + 对称镂空图案（负空间即图案）。
2. 逆光透纸发亮（镂空处最亮）。
3. 高饱和节庆撞色 + 底缘流苏轻晃。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F3ECDD | 天空浅底/天幕 |
| 主色 | #E23E8A | 品红旗 |
| 次色 | #1FB3B0 | 松绿旗 |
| 强调一 | #F28C28 | 橙黄旗 |
| 强调二 | #F5D02F | 柠黄旗 |
| 辅助 | #7B3FA0 | 紫罗兰旗 |

- 规律：多张纯色薄纸旗并置成串，每旗一色、旗旗不同；镂空处透出背景；高饱和节庆撞色；逆光透亮。

## 四、光线模型

- 逆光透纸（半透），镂空处最亮；仅旗与旗的轻叠影。调色名：fiesta-backlight。

## 五、质感与年代伪影

- 主纹理：薄棉纸纤维 + 逆光半透；颗粒 1 档（translucent tissue-paper fiber）。
- 工艺伪影：凿刻毛边、薄纸褶皱、旗串线绳、底缘流苏。

## 六、图形与线条语言

- 凿刻镂空的对称图案（骷髅、花、鸟、字），负空间即图案；矩形旗带底缘流苏；连续旗串成横向节律。

## 七、材质媒介宣称

- mediumClaim：papel picado, chiseled tissue-paper cutout banners, backlit translucency

## 八、构图版式

- 横向旗串悬挂满幅，旗随风轻斜；镂空图案对称居中；多串叠挂造深度；天幕作背景。

## 九、字体图文

- 标题：站酷快乐体（节庆手作气质）；正文：思源黑体 / MiSans。图像生成默认 no text，文字可做成旗上镂空字风格由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Mexican papel picado banner style, rows of chiseled tissue-paper flags strung across the frame for a Day of the Dead festival, each flag a single bright color with symmetrical cutout patterns of skulls flowers and birds where the negative space forms the design, high-saturation fiesta palette of magenta orange teal violet and yellow, backlight glowing through the translucent paper, fringed bottom edges, gentle diagonal sway, layered strings for depth, no photorealism, no 3D render, no gradient shading, no dark morbid tone"
- 负面词：photorealism, 3D render, gradient shading, cast shadow, muted palette, morbid horror tone, neon glow, cluttered, opaque heavy paper, single flat flag, no text, no watermark
- 色板行：Palette: sky cream #F3ECDD, fiesta magenta #E23E8A, teal #1FB3B0, orange #F28C28, lemon yellow #F5D02F
- 冲突禁词：morbid / horror / photorealistic / opaque / muted

## 十一、动效倾向

- 能量 high；sine.inOut 摆动循环、落位带小弹性。旗串 amb-float-drift 常驻轻摆（招牌）、多串 cho-stagger-list 错峰摆动禁齐晃；入场以方向滑入（ent-slide-fade）旗串横向拉入、单旗 ent-pop-scale 展开；逆光亮度 amb-glow-pulse 微呼吸；转场用遮挡擦除（trn-occlusion-wipe）整串旗扫过换景与节拍硬切（trn-hard-cut）。禁阴郁慢镜与写实物理垂坠。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——尊重亡灵节纪念意义，避免猎奇化死亡符号。
- 禁止镂空画成实心；禁止阴森恐怖化；禁止不透光厚纸。
- 验收：镂空图案由负空间构成；逆光透亮成立；每旗一色旗旗不同；流苏与轻摆存在；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-ndebele',
    name: '恩德贝勒彩绘',
    nameEn: 'Ndebele Geometric Mural',
    category: '世界文化',
    description:
      '白墙上用统一粗黑线框出一格格高饱和几何色块：阶梯、三角、菱形对称排列，正红正蓝正黄正绿像积木一样干净响亮。南非恩德贝勒房屋彩绘的秩序感与身份表达，明快笃定。',
    suitableFor: '非洲文化与建筑、几何与对称数学、色彩与图案、身份与符号、民艺设计',
    palette: {
      bg: '#F0EDE6',
      primary: '#14110D',
      secondary: '#005BBB',
      accent: ['#C8102E', '#F2C200'],
    },
    fonts: { display: '思源黑体 Bold（几何硬边气质）', body: 'MiSans / 思源黑体' },
    mood: ['响亮', '秩序', '几何', '笃定'],
    forbidden: [
      '使用尊重边界：注明为恩德贝勒族群文化标识，致敬性使用、勿空洞挪用',
      '禁止黑线粗细不一/歪斜，须统一粗黑边+硬边',
      '禁止渐变与阴影，须平涂纯色',
      '禁止低饱和，须响亮原色',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '砌墙式笃定：power3.out 干脆落位即停，色块如逐块砌上墙，零漂移',
      entranceStyle: '遮罩揭示（ent-mask-reveal）黑线框先画、色块随后填入 + 方向滑入（ent-slide-fade）带状推进',
      transitionStyle: '推移（trn-push）沿水平带状构图平移 + 遮罩擦除（trn-wipe-mask）按几何格切换',
      notes: '色块群 cho-stagger-list 按对称顺序错峰填色是招牌；重点格 emp-pulse 一次；禁旋转、透视与弹性过冲',
    },
    mediumClaim: 'Ndebele wall painting, bold black outlines with flat saturated color blocks',
    texture: {
      heroTexture: '墙面平涂微纹',
      secondary: ['手绘直线的极轻微呼吸感'],
      grainLevel: 1,
      grainPromptWord: 'subtle wall surface texture',
      edgeQuality: '统一粗黑轮廓硬边',
      agingLevel: 'fresh mural（明快新墙）',
    },
    lighting: {
      model: '无影平涂，均光（flat shadeless color, no light source）',
      shadow: '无投影',
      gradeName: 'ndebele-flat',
    },
    eraArtifacts: ['墙面微纹', '手绘直线轻微不完美', '带状水平构图'],
    promptKit: {
      styleSuffix:
        'Ndebele geometric mural style, bold uniform black outlines dividing flat high-saturation color blocks on a white wall ground, symmetrical stepped triangles diamonds and framed shapes arranged in repeating horizontal bands, primary red blue yellow and green each as flat single-color fills, crisp hard edges and strict symmetry, flat shadeless painting with no perspective, contemporary motifs geometricized, clean architectural folk decoration, no gradient, no shadow, no photorealism, no 3D render',
      negativePrompt:
        'gradient, shadow, photorealism, 3D render, muted palette, thin inconsistent outline, asymmetry chaos, painterly texture, perspective depth, neon glow, no text, no watermark',
      paletteLine:
        'Palette: wall white #F0EDE6, outline black #14110D, primary blue #005BBB, primary red #C8102E, primary yellow #F2C200',
      bannedWords: ['gradient', 'shadow', 'muted', 'asymmetry', 'photorealistic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F0EDE6',
        '--primary': '#14110D',
        '--secondary': '#005BBB',
        '--accent': '#C8102E',
        '--accent-2': '#F2C200',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '响亮而笃定，像白墙上用原色砌出的几何宣言',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'confident geometric pride, crisp architectural order, bold identity statement',
    },
    temperature: {
      axis: 'warm',
      register: 'sunlit-wall-warm',
      kelvinHint: '',
      promptWords: 'sun-bright white wall carrying resonant primary red, blue and yellow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'hand-painted plaster wall',
      imperfection: 'faint hand-drawn line breathing, wall micro-texture',
      promptWords: 'subtle wall surface texture, flat hand-painted color blocks',
    },
    referenceAnchors: [
      { term: 'Ndebele house painting tradition', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '恩德贝勒族群文化标识锚：按尊重边界致敬性使用并注明来源，勿抹除身份意义的空洞挪用；会带出阶梯/菱形几何词汇——正是本体' },
      { term: 'geometric mural composition', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: flat even wall light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, structure carried by black outline grid',
      rim: 'none',
      atmosphere: 'clear open-air brightness',
      contrastRatio: 'saturated blocks inside black frames on white',
      promptLine: 'flat shadeless mural color, no light source, black outline grid as the only structure',
    },
    feelLexicon: [
      { feel: '几何秩序', channel: 'composition', promptPhrase: 'stepped triangles and diamonds in strict symmetrical bands', avoidWords: ['asymmetric chaos', 'organic curves'] },
      { feel: '黑框骨架', channel: 'surface', promptPhrase: 'uniform bold black outlines framing every color block', avoidWords: ['thin inconsistent lines', 'borderless'] },
      { feel: '原色响亮', channel: 'color', promptPhrase: 'primary red, blue, yellow and green as flat single fills', avoidWords: ['muted tones', 'gradient'] },
    ],
    negativeDiscipline: [
      { avoid: 'hollow cultural appropriation', insteadSay: 'respectful homage crediting Ndebele identity art', severity: 'hard' },
      { avoid: 'uneven or tilted outlines', insteadSay: 'uniform bold black lines with hard edges', severity: 'hard' },
      { avoid: 'gradients and shadows', insteadSay: 'flat pure color blocks', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：白墙底 #F0EDE6、统一粗黑框、水平带状对称构图、原色平涂。同系列冻结几何母题组与带状层数；同批生成并冻结 model/size/quality；修改时声明 keep black-frame symmetry and primary palette, change only the geometric arrangement。',
    design: `# DESIGN：恩德贝勒彩绘（wc-ndebele）v1.0

## 一、风格宣言与来源

- 第一眼感觉：白墙上用黑线框出一格格高饱和的几何色块，红蓝黄绿像积木一样对称排列，干净又响亮。
- 来源考证：南非恩德贝勒人（Ndebele）的房屋墙面彩绘传统（20 世纪成熟，代表艺术家 Esther Mahlangu）：黑色粗线勾边的高饱和几何色块，阶梯、三角、方框对称排布，源于家宅装饰与文化身份表达。
- 使用尊重说明：为活态族群文化标识，宜致敬性使用并注明来源，避免抹除其身份意义的空洞挪用。
- 温度性格：中性偏暖；响亮、秩序、几何身份。它相信一条画得笔直的黑线就是尊严本身。
- 适用：非洲文化与建筑、几何与对称数学、色彩与图案、身份与符号、民艺设计；不适用：渐变柔和风与有机曲线题。

## 二、复刻钥匙

1. 统一粗黑轮廓分隔纯色块（线宽统一是秩序关键）。
2. 阶梯/三角对称几何带状重复。
3. 白底 + 高饱和原色平涂无透视。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F0EDE6 | 墙面白 |
| 主色 | #14110D | 描边黑（粗黑轮廓） |
| 次色 | #005BBB | 正蓝 |
| 强调一 | #C8102E | 正红 |
| 强调二 | #F2C200 | 正黄 |
| 辅助 | #009A44 | 正绿 |

- 规律：白底 + 黑粗线勾格，格内填高饱和纯色（红蓝黄绿粉）；每块单色平涂；对称几何排布；黑线宽度统一是秩序关键。

## 四、光线模型

- 无影平涂，均光。调色名：ndebele-flat。

## 五、质感与年代伪影

- 主纹理：墙面平涂微纹；颗粒 1 档（subtle wall surface texture）。
- 工艺伪影：手绘直线的轻微不完美、带状水平构图（保留手作，但不许歪斜）。

## 六、图形与线条语言

- 统一粗黑轮廓线；直线几何——阶梯、三角、菱形、方框、飞机/灯泡等现代母题的几何化；严格对称与重复；平面无深度。

## 七、材质媒介宣称

- mediumClaim：Ndebele wall painting, bold black outlines with flat saturated color blocks

## 八、构图版式

- 白底网格化对称满铺；几何母题水平带状重复；黑线分隔每一色块；正面平铺无透视。

## 九、字体图文

- 标题：思源黑体 Bold（几何硬边气质）；正文：MiSans / 思源黑体。图像生成默认 no text，文字由渲染层以几何块面风格叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Ndebele geometric mural style, bold uniform black outlines dividing flat high-saturation color blocks on a white wall ground, symmetrical stepped triangles diamonds and framed shapes arranged in repeating horizontal bands, primary red blue yellow and green each as flat single-color fills, crisp hard edges and strict symmetry, flat shadeless painting with no perspective, contemporary motifs geometricized, clean architectural folk decoration, no gradient, no shadow, no photorealism, no 3D render"
- 负面词：gradient, shadow, photorealism, 3D render, muted palette, thin inconsistent outline, asymmetry chaos, painterly texture, perspective depth, neon glow, no text, no watermark
- 色板行：Palette: wall white #F0EDE6, outline black #14110D, primary blue #005BBB, primary red #C8102E, primary yellow #F2C200
- 冲突禁词：gradient / shadow / muted / asymmetry / photorealistic

## 十一、动效倾向

- 能量 medium；power3.out 干脆落位即停，如逐块砌墙。入场以遮罩揭示（ent-mask-reveal）黑线框先画、色块随后填入；色块群 cho-stagger-list 按对称顺序错峰填色（招牌）；重点格 emp-pulse 一次；转场用推移（trn-push）沿水平带平移与遮罩擦除（trn-wipe-mask）按几何格切换。禁旋转、透视、弹性过冲与漂移。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——注明为恩德贝勒族群文化标识，致敬性使用、勿空洞挪用。
- 禁止黑线粗细不一/歪斜；禁止渐变与阴影；禁止低饱和。
- 验收：黑线宽度全图统一；色块为纯色平涂；对称成立；水平带状节奏清晰；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-kente',
    name: '肯特织锦',
    nameEn: 'Kente Cloth',
    category: '世界文化',
    description:
      '无数彩色窄条拼成的整幅织物：金黄、朱红、深绿、织黑的几何格纹经纬交错，密而有序，每种颜色与纹样都承载象征。加纳王室庆典织物的庄重华彩，织理温暖而威仪。',
    suitableFor: '西非文化与历史、纺织工艺、图案与编码符号、色彩象征、几何重复',
    palette: {
      bg: '#E8B923',
      primary: '#141210',
      secondary: '#C1272D',
      accent: ['#1E7A3D', '#1F4E8C'],
    },
    fonts: { display: '思源黑体 Bold（织纹几何气质）', body: '思源黑体 / MiSans' },
    mood: ['庄重', '织理', '象征', '华彩'],
    forbidden: [
      '使用尊重边界：注明其礼仪象征含义，尊重来源、避免不当场合挪用',
      '禁止画成平滑矢量，须表现经纬织物纹理',
      '禁止渐变阴影，须平织色块',
      '禁止随意配色，须遵金红绿黑象征主调',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '织机节律感：power1.inOut 匀速带节拍，如梭子往复、逐行织出',
      entranceStyle: '遮罩揭示（ent-mask-reveal）沿经纬方向逐条织入 + 方向滑入（ent-slide-fade）窄条拼幅',
      transitionStyle: '推移（trn-push）沿织物条带平移 + 图形匹配（trn-graphic-match）以格纹模块接续',
      notes: '窄条 cho-stagger-list 逐条错峰织入是招牌；纤维微光 emp-highlight-sweep 极缓扫一次；禁飘动布料物理模拟',
    },
    mediumClaim: 'Kente handwoven cloth, interlaced warp-weft geometric strips, textile weave texture',
    texture: {
      heroTexture: '手织经纬纹理（丝棉平织）',
      secondary: ['窄条拼缝线', '纤维微反光'],
      grainLevel: 2,
      grainPromptWord: 'visible textile weave texture',
      edgeQuality: '织物条带直边 + 经纬格硬边',
      agingLevel: 'ceremonial cloth（庆典织物平整）',
    },
    lighting: {
      model: '无影平织，纤维微反光（flat woven surface, subtle fiber sheen, no shadow）',
      shadow: '无投影',
      gradeName: 'kente-weave',
    },
    eraArtifacts: ['窄条拼缝', '经纬交错纹', '模块化重复图案', '嵌入式几何符号'],
    promptKit: {
      styleSuffix:
        'Ghanaian Kente cloth style, handwoven interlaced warp-and-weft geometric pattern assembled from narrow vertical strips, classic Asante palette of gold red green and black with indigo and cream, alternating blocks and stepped motifs in strict symbolic repetition, visible textile weave texture with subtle fiber sheen, flat woven surface with no shadow, modular pattern filling the whole frame, ceremonial richness, no gradient, no photorealism, no 3D render, no painterly brushwork',
      negativePrompt:
        'gradient, photorealism, 3D render, cast shadow, painterly brushwork, muted palette, smooth flat vector, irregular chaos, neon glow, single motif isolated, no text, no watermark',
      paletteLine:
        'Palette: royal gold #E8B923, woven black #141210, vermilion red #C1272D, deep green #1E7A3D, indigo blue #1F4E8C',
      bannedWords: ['gradient', 'painterly', 'photorealistic', 'smooth vector', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E8B923',
        '--primary': '#141210',
        '--secondary': '#C1272D',
        '--accent': '#1E7A3D',
        '--accent-2': '#1F4E8C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '庄重而华彩，像一整幅每根线都在说话的王室织锦',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'balanced',
      promptWords: 'ceremonial woven dignity, rhythmic symbolic order, tactile regal richness',
    },
    temperature: {
      axis: 'warm',
      register: 'royal-gold-warm',
      kelvinHint: '',
      promptWords: 'royal gold dominance deepened by vermilion, forest green and woven black',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'handwoven silk-cotton weave',
      imperfection: 'strip seams, weave irregularities, subtle fiber sheen',
      promptWords: 'visible textile weave texture, narrow-strip seams, fiber sheen',
    },
    referenceAnchors: [
      { term: 'Asante Kente weaving tradition', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '礼仪身份象征的活态传统锚：按尊重边界注明象征含义、避免不当场合挪用；会带出窄条拼幅+金红绿黑主调——正是本体' },
      { term: 'strip-loom textile construction', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'soft even light on cloth',
      direction: 'frontal, unstated',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, only subtle fiber sheen shifts',
      rim: 'none',
      atmosphere: 'ceremonial indoor calm',
      contrastRatio: 'saturated weave blocks on gold',
      promptLine: 'flat woven surface with subtle fiber sheen, no shadows, texture from the weave itself',
    },
    feelLexicon: [
      { feel: '经纬秩序', channel: 'surface', promptPhrase: 'interlaced warp-and-weft blocks in strict modular repetition', avoidWords: ['smooth vector', 'irregular chaos'] },
      { feel: '窄条拼幅', channel: 'composition', promptPhrase: 'narrow vertical strips seamed into one full cloth', avoidWords: ['single unbroken field', 'isolated motif'] },
      { feel: '象征色语', channel: 'color', promptPhrase: 'gold, red, green and black each carrying ceremonial meaning', avoidWords: ['random palette', 'pastel'] },
    ],
    negativeDiscipline: [
      { avoid: 'careless ceremonial misuse', insteadSay: 'respectful presentation noting Kente symbolic meaning', severity: 'hard' },
      { avoid: 'smooth flat vector rendering', insteadSay: 'visible handwoven warp-weft texture', severity: 'hard' },
      { avoid: 'arbitrary color choices', insteadSay: 'symbolic gold-red-green-black canon', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：王金底 #E8B923、窄条拼缝结构、经纬织纹可见、象征色金红绿黑主调。同系列冻结条宽与模块图案表；同批生成并冻结 model/size/quality；修改时声明 keep weave texture and strip grammar, change only the block pattern sequence。',
    design: `# DESIGN：肯特织锦（wc-kente）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一整幅由无数彩色窄条拼成的织物，金黄、红、绿、黑的几何格纹经纬交错，密而有序。
- 来源考证：加纳阿散蒂（Asante）与埃维（Ewe）的 Kente 手织丝棉布：窄条织机织出、拼缝成幅，几何色块与经纬花纹密排，颜色与图案各具象征意义，为王室与庆典织物。
- 使用尊重说明：具礼仪与身份象征的活态传统，宜尊重其符号含义，避免随意用于不当场合。
- 温度性格：暖；庄重、织理、象征华彩。它相信每一根线的颜色都在说话：金是王权，绿是生长，黑是精神。
- 适用：西非文化与历史、纺织工艺、图案与编码符号、色彩象征、几何重复；不适用：平滑矢量极简与随意配色题。

## 二、复刻钥匙

1. 窄条拼接的经纬几何网格（纵向节律）。
2. 金红绿黑象征主调交替重复。
3. 手织物纹理 + 平织无影。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E8B923 | 金黄（王权/富足） |
| 主色 | #141210 | 织黑（成熟/精神） |
| 次色 | #C1272D | 朱红（生命/政治） |
| 强调一 | #1E7A3D | 深绿（生长/丰饶） |
| 强调二 | #1F4E8C | 靛蓝（和谐/爱） |
| 辅助 | #EDE4CC | 本白（纯净/织地） |

- 规律：以金黄 + 红 + 绿 + 黑为经典主调，条块交替、经纬网格；每种色/纹有象征；平织质感、色块规整重复、无渐变。

## 四、光线模型

- 无影平织，纤维微反光。调色名：kente-weave。

## 五、质感与年代伪影

- 主纹理：手织经纬纹理；颗粒 2 档（visible textile weave texture）。
- 工艺伪影：窄条拼缝、经纬交错纹、模块化重复图案、嵌入式几何符号（如 Adinkra 气质的几何纹）。

## 六、图形与线条语言

- 经纬直线网格；窄条拼接的纵向节律；块状与阶梯几何纹；严格重复对称。

## 七、材质媒介宣称

- mediumClaim：Kente handwoven cloth, interlaced warp-weft geometric strips, textile weave texture

## 八、构图版式

- 窄条纵向拼幅满铺；几何色块横向交替；图案模块化重复；无中心焦点、以整幅织理为主体。

## 九、字体图文

- 标题：思源黑体 Bold（织纹几何气质）；正文：思源黑体 / MiSans。图像生成默认 no text，文字由渲染层以织块风格叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Ghanaian Kente cloth style, handwoven interlaced warp-and-weft geometric pattern assembled from narrow vertical strips, classic Asante palette of gold red green and black with indigo and cream, alternating blocks and stepped motifs in strict symbolic repetition, visible textile weave texture with subtle fiber sheen, flat woven surface with no shadow, modular pattern filling the whole frame, ceremonial richness, no gradient, no photorealism, no 3D render, no painterly brushwork"
- 负面词：gradient, photorealism, 3D render, cast shadow, painterly brushwork, muted palette, smooth flat vector, irregular chaos, neon glow, single motif isolated, no text, no watermark
- 色板行：Palette: royal gold #E8B923, woven black #141210, vermilion red #C1272D, deep green #1E7A3D, indigo blue #1F4E8C
- 冲突禁词：gradient / painterly / photorealistic / smooth vector / neon

## 十一、动效倾向

- 能量 medium；power1.inOut 匀速带织机节拍。入场以遮罩揭示（ent-mask-reveal）沿经纬方向逐条织入、窄条 ent-slide-fade 拼幅；窄条 cho-stagger-list 逐条错峰织入（招牌）；纤维微光 emp-highlight-sweep 极缓扫一次；转场用推移（trn-push）沿条带平移与图形匹配（trn-graphic-match）以格纹模块接续。禁布料飘动物理与透视景深。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——注明其礼仪象征含义，尊重来源、避免不当场合挪用。
- 禁止平滑矢量；禁止渐变阴影；禁止随意配色。
- 验收：经纬织纹可见；窄条拼幅结构成立；金红绿黑主调；模块重复满铺；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-rosemaling',
    name: '北欧玫瑰绘',
    nameEn: 'Norwegian Rosemaling',
    category: '世界文化',
    description:
      '深青绿木板上，赭红与靛蓝的程式化花卉沿 C 形 S 形卷草流转生长，骨白笔尖线描灵动如藤，笔触半透明有提按。挪威乡土巴洛克的流动民艺，温暖沉稳又带着舞蹈感。',
    suitableFor: '北欧文化与民俗、植物纹样、手工艺史、曲线与韵律、家居装饰艺术',
    palette: {
      bg: '#2E5A54',
      primary: '#EDE3CC',
      secondary: '#C79A46',
      accent: ['#A63A2B', '#2F5488'],
    },
    fonts: { display: '霞鹜文楷（手绘卷草气质）', body: '思源宋体 / 霞鹜文楷' },
    mood: ['流动', '民艺', '乡土巴洛克', '温暖'],
    forbidden: [
      '禁止硬几何直线，须 C/S 卷草有机曲线',
      '禁止亮白平底，须深色木底',
      '禁止数字平滑，须笔触提按+木纹',
      '禁止去掉笔尖白线描饰（灵魂细节）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '笔尖舞蹈感：power2.inOut 曲线流转，一切位移沿 C/S 弧线，收笔轻挑',
      entranceStyle: '描边生长（ent-draw-on）卷草沿曲线生长是招牌 + 弹性放大（ent-pop-scale）花朵绽放',
      transitionStyle: '图形匹配（trn-graphic-match）卷草曲线接续换场 + 失焦叠化（trn-defocus-dissolve）',
      notes: '骨白线描最后 ent-draw-on 收尾点睛；花卉群 cho-stagger-list 沿藤错峰绽放；禁直线运动与硬切',
    },
    mediumClaim: 'Norwegian rosemaling, C and S scroll brushwork on dark wood, painterly strokes',
    texture: {
      heroTexture: '木纹底 + 半透明笔触提按',
      secondary: ['骨白笔尖线描', '油彩罩染'],
      grainLevel: 1,
      grainPromptWord: 'wood grain with visible brushstrokes',
      edgeQuality: '笔触有机边 + 笔尖细线收尾',
      agingLevel: 'folk woodenware（木器使用感微磨）',
    },
    lighting: {
      model: '无强光影，木底反光+笔触明暗（no strong light, wood-ground with brushstroke value）',
      shadow: '无投影',
      gradeName: 'rosemaling-wood',
    },
    eraArtifacts: ['木纹透底', '笔触提按痕', '木器边缘磨损', '手绘边框描饰'],
    promptKit: {
      styleSuffix:
        'Norwegian rosemaling folk decorative painting, flowing C-scroll and S-scroll brushwork on a dark teal-green wood ground, stylized symmetrical roses and tulips in ochre-red and indigo blue with gold-ochre scrolls and green leaves, fine bone-white linework flourishes from a liner brush, painterly semi-transparent strokes with visible pressure, organic curves and almost no straight lines, baroque rustic elegance, wood grain texture, no strong shadow, no photorealism, no 3D render, no flat vector, no neon',
      negativePrompt:
        'photorealism, 3D render, flat vector, hard geometric shapes, neon, bright white background, drop shadow, gradient, digital smoothness, symmetrical grid, no text, no watermark',
      paletteLine:
        'Palette: dark teal wood #2E5A54, bone white #EDE3CC, gold ochre #C79A46, ochre red #A63A2B, indigo blue #2F5488',
      bannedWords: ['flat vector', 'geometric', 'neon', 'photorealistic', 'digital smooth'],
    },
    rendering: {
      cssVars: {
        '--bg': '#2E5A54',
        '--primary': '#EDE3CC',
        '--secondary': '#C79A46',
        '--accent': '#A63A2B',
        '--accent-2': '#2F5488',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '温暖而流动，像深色木板上一支跳舞的卷草',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'flowing rustic grace, dancing scroll rhythm, hearthside folk warmth',
    },
    temperature: {
      axis: 'warm',
      register: 'hearth-wood-warm',
      kelvinHint: '',
      promptWords: 'deep teal wood glowing with ochre-red, gold and indigo strokes',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'painted wood with brush pressure',
      imperfection: 'wood grain showing through, stroke pressure marks, edge wear',
      promptWords: 'wood grain texture, semi-transparent painterly strokes, liner-brush flourishes',
    },
    referenceAnchors: [
      { term: 'Telemark rosemaling tradition', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会带出木器/家具载体形态与对称花束构图——正是本体；平面插画用途时声明 painted panel surface' },
      { term: 'baroque scroll ornament', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能拉向宫廷镀金浮雕，需锁定 folk painted flatness 防止立体化' },
    ],
    lightingScript: {
      keySource: 'none: soft ambient on wood',
      direction: '',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, value carried by stroke pigment density',
      rim: 'none',
      atmosphere: 'cozy cabin interior air',
      contrastRatio: 'bright strokes on deep wood ground',
      promptLine: 'no strong light, brushstroke value on dark wood ground, gentle ambient warmth',
    },
    feelLexicon: [
      { feel: '卷草流转', channel: 'composition', promptPhrase: 'C-scroll and S-scroll vines swinging through the composition', avoidWords: ['straight lines', 'hard geometry'] },
      { feel: '笔触呼吸', channel: 'surface', promptPhrase: 'semi-transparent strokes with visible pressure swelling and tapering', avoidWords: ['digital smoothness', 'uniform fill'] },
      { feel: '骨白点睛', channel: 'surface', promptPhrase: 'fine bone-white liner flourishes finishing every scroll', avoidWords: ['missing linework', 'heavy outline'] },
    ],
    negativeDiscipline: [
      { avoid: 'hard geometric straight lines', insteadSay: 'organic C and S curves throughout', severity: 'hard' },
      { avoid: 'bright white background', insteadSay: 'deep teal-green wood ground', severity: 'hard' },
      { avoid: 'omitting the white liner flourishes', insteadSay: 'bone-white linework as the finishing soul', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深青绿木底 #2E5A54、C/S 卷草骨架、半透明提按笔触、骨白线描收尾。同系列冻结花卉程式与卷草密度；同批生成并冻结 model/size/quality；修改时声明 keep scroll grammar and wood ground, change only the floral arrangement。',
    design: `# DESIGN：北欧玫瑰绘（wc-rosemaling）v1.0

## 一、风格宣言与来源

- 第一眼感觉：深色木板上，红蓝的花卉沿着 C 形卷草流转生长，笔尖描出的细白线灵动如藤。
- 来源考证：挪威 Rosemaling（「玫瑰绘」，18 世纪起）：在木器、家具、墙板上以 C 形/S 形卷草、程式化花卉与流动笔尖描饰装点，深色木底衬托，带巴洛克/洛可可民艺气质。
- 温度性格：暖；流动、民艺、乡土巴洛克。它相信一支笔的提按里藏着舞蹈。
- 适用：北欧文化与民俗、植物纹样、手工艺史、曲线与韵律、家居装饰艺术；不适用：硬几何构成与亮白极简题。

## 二、复刻钥匙

1. 深木底 + C/S 卷草骨架（几乎无直线）。
2. 程式化花卉 + 骨白笔尖线描收尾。
3. 半透明笔触罩染 + 木纹质感。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #2E5A54 | 木底青绿（或深赭木底变体） |
| 主色 | #EDE3CC | 骨白描（笔尖高光线） |
| 次色 | #C79A46 | 赭金（卷草/描边） |
| 强调一 | #A63A2B | 赭红花 |
| 强调二 | #2F5488 | 靛蓝花 |
| 辅助 | #4E7A4E | 叶绿 |

- 规律：深色木底为背景；花卉用赭红/靛蓝，卷草用赭金 + 叶绿；骨白细线做笔尖高光；笔触有提按、半透明罩染。

## 四、光线模型

- 无强光影，木底反光 + 笔触明暗。调色名：rosemaling-wood。

## 五、质感与年代伪影

- 主纹理：木纹底 + 半透明笔触提按；颗粒 1 档（wood grain with visible brushstrokes）。
- 工艺伪影：木纹透底、笔触提按痕、木器边缘磨损、手绘边框描饰。

## 六、图形与线条语言

- C 形与 S 形卷草为骨架；程式化花卉（玫瑰/郁金香）对称展开；笔尖流动线描收尾；有机曲线为主、几乎无直线。

## 七、材质媒介宣称

- mediumClaim：Norwegian rosemaling, C and S scroll brushwork on dark wood, painterly strokes

## 八、构图版式

- 对称或对角卷草构成，从中心/边角生长铺展；深木底大面积留背景；花卉沿曲线节律分布；边框描饰收边。

## 九、字体图文

- 标题：霞鹜文楷（手绘卷草气质）；正文：思源宋体 / 霞鹜文楷。图像生成默认 no text，题字由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Norwegian rosemaling folk decorative painting, flowing C-scroll and S-scroll brushwork on a dark teal-green wood ground, stylized symmetrical roses and tulips in ochre-red and indigo blue with gold-ochre scrolls and green leaves, fine bone-white linework flourishes from a liner brush, painterly semi-transparent strokes with visible pressure, organic curves and almost no straight lines, baroque rustic elegance, wood grain texture, no strong shadow, no photorealism, no 3D render, no flat vector, no neon"
- 负面词：photorealism, 3D render, flat vector, hard geometric shapes, neon, bright white background, drop shadow, gradient, digital smoothness, symmetrical grid, no text, no watermark
- 色板行：Palette: dark teal wood #2E5A54, bone white #EDE3CC, gold ochre #C79A46, ochre red #A63A2B, indigo blue #2F5488
- 冲突禁词：flat vector / geometric / neon / photorealistic / digital smooth

## 十一、动效倾向

- 能量 medium；power2.inOut 曲线流转，一切位移沿 C/S 弧线、收笔轻挑。入场招牌是描边生长（ent-draw-on）卷草沿曲线生长、花朵 ent-pop-scale 绽放；骨白线描最后 ent-draw-on 收尾点睛；花卉群 cho-stagger-list 沿藤错峰；转场用图形匹配（trn-graphic-match）卷草曲线接续与失焦叠化。禁直线运动、硬切与机械匀速。

## 十二、禁止项与验收清单

- 禁止硬几何直线；禁止亮白平底；禁止数字平滑；禁止去掉笔尖白线描饰。
- 验收：C/S 卷草骨架可辨；骨白线描存在；笔触提按可见；深木底 + 木纹透底；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-khokhloma',
    name: '俄罗斯金漆绘',
    nameEn: 'Russian Khokhloma',
    category: '世界文化',
    description:
      '金色的木器上，黑与朱红的浆果卷藤密密缠绕，草莓花楸点着米白高光，桐油烤制的漆面泛着温润金属光。俄式民艺的富丽缠枝世界，暖得像壁炉边的冬夜。',
    suitableFor: '俄罗斯民俗文化、漆器与涂装工艺、植物纹样、光泽与材料、装饰艺术史',
    palette: {
      bg: '#E0A93B',
      primary: '#12100E',
      secondary: '#8A5A22',
      accent: ['#C0392B', '#6E7A3A'],
    },
    fonts: { display: '思源宋体 SemiBold（民艺器物气质）', body: '霞鹜文楷 / 思源宋体' },
    mood: ['富丽', '缠枝', '温润', '民艺'],
    forbidden: [
      '禁止冷色/白底，须金底（或黑底金纹）暖调',
      '禁止硬几何，须缠枝有机曲线满铺',
      '禁止哑光平涂，须漆面暖金反光',
      '禁止稀疏留白，须密集缠枝',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '缠藤生长感：power2.inOut 连绵不断，藤蔓永远沿曲线延伸无停顿',
      entranceStyle: '描边生长（ent-draw-on）藤蔓连续卷曲长出 + 弹性放大（ent-pop-scale）浆果逐颗点出',
      transitionStyle: '图形匹配（trn-graphic-match）藤蔓接续换场 + 颜色继承（trn-color-carry）金底连续',
      notes: '漆面光泽 emp-highlight-sweep 缓扫是招牌；浆果群 cho-stagger-list 沿藤错峰；高光点 amb-glow-pulse 极微；禁冷色闪光',
    },
    mediumClaim: 'Russian Khokhloma lacquerware painting, gold ground with black and vermilion, lacquer sheen',
    texture: {
      heroTexture: '金漆面暖反光 + 木胎微纹',
      secondary: ['笔尖藤须细描', '烤制漆色深浅'],
      grainLevel: 1,
      grainPromptWord: 'warm lacquer sheen over wood',
      edgeQuality: '流畅笔绘曲线边',
      agingLevel: 'kilned lacquer（烤制漆色温润）',
    },
    lighting: {
      model: '金漆面反光（暖金渐变），高光点果实（warm gold lacquer reflection, highlight dots on berries）',
      shadow: '无投影',
      gradeName: 'khokhloma-lacquer',
    },
    eraArtifacts: ['桐油烤制漆色', '木胎微纹', '器物曲面构图', '手绘藤须笔痕'],
    promptKit: {
      styleSuffix:
        'Russian Khokhloma lacquerware painting, a warm gold ground covered with continuous curling vines painted in deep black and vermilion red, stylized strawberries rowan berries flowers and feathery leaves with small cream highlight dots, flowing organic tendrils filling the surface densely, warm gold lacquer sheen with subtle reflection, hand-painted liner-brush detail, folk decorative richness on wooden vessels, no strong shadow, no photorealism, no 3D render, no flat vector, no neon',
      negativePrompt:
        'photorealism, 3D render, flat vector, neon, cold palette, bright white background, hard geometric shapes, drop shadow, digital smoothness, sparse minimalism, no text, no watermark',
      paletteLine:
        'Palette: lacquer gold #E0A93B, deep black #12100E, dark gold brown #8A5A22, vermilion #C0392B, leafy olive #6E7A3A',
      bannedWords: ['cold palette', 'white background', 'geometric', 'photorealistic', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E0A93B',
        '--primary': '#12100E',
        '--secondary': '#8A5A22',
        '--accent': '#C0392B',
        '--accent-2': '#6E7A3A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '富丽而温润，像壁炉边一只缠满浆果的金漆木碗',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'hearth-gold opulence, curling vine abundance, lacquered folk warmth',
    },
    temperature: {
      axis: 'warm',
      register: 'lacquer-hearth-warm',
      kelvinHint: '',
      promptWords: 'kilned gold lacquer radiance wrapped in black and vermilion vines',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'kilned lacquer over wood',
      imperfection: 'wood-body micro grain, brush tendril marks, kiln color variance',
      promptWords: 'warm lacquer sheen, hand-painted tendril detail, wood grain hints',
    },
    referenceAnchors: [
      { term: 'Khokhloma lacquer painting', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会带出木碗/木勺器物曲面构图与草莓花楸母题——正是本体；平面用途时声明 flat panel composition' },
      { term: 'oil-kilned gold lacquer craft', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'warm ambient reflecting off lacquer',
      direction: 'soft frontal',
      quality: 'soft',
      fillAndShadow: 'no cast shadows, warm gold gradient across the lacquer surface',
      rim: 'cream highlight dots on berries',
      atmosphere: 'fireside winter-night coziness',
      contrastRatio: 'black-red vines on radiant gold',
      promptLine: 'warm gold lacquer reflection, cream highlight dots on berries, no cast shadows',
    },
    feelLexicon: [
      { feel: '缠枝不息', channel: 'composition', promptPhrase: 'continuous curling vines flowing without interruption across the surface', avoidWords: ['sparse minimalism', 'geometric grid'] },
      { feel: '浆果点睛', channel: 'color', promptPhrase: 'vermilion strawberries and rowan berries dotted with cream highlights', avoidWords: ['cold palette', 'monochrome'] },
      { feel: '漆光温度', channel: 'light', promptPhrase: 'kilned lacquer sheen glowing like firelight on gold', avoidWords: ['matte dryness', 'plastic gloss'] },
    ],
    negativeDiscipline: [
      { avoid: 'cold colors or white ground', insteadSay: 'warm gold ground with black-red vine canon', severity: 'hard' },
      { avoid: 'hard geometric shapes', insteadSay: 'organic curling tendrils filling densely', severity: 'hard' },
      { avoid: 'flat matte finish', insteadSay: 'warm reflective kilned lacquer sheen', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：金漆底 #E0A93B、黑+朱红缠藤、米白高光点、漆面暖反光、满铺构图。同系列冻结藤蔓密度与浆果种类；同批生成并冻结 model/size/quality；修改时声明 keep gold-lacquer glow and vine canon, change only the berry-flower arrangement。',
    design: `# DESIGN：俄罗斯金漆绘（wc-khokhloma）v1.0

## 一、风格宣言与来源

- 第一眼感觉：金色的木碗上，黑红的浆果与卷藤密密缠绕，漆面泛着温暖的金属光。
- 来源考证：俄罗斯 Khokhloma（霍赫洛马，17 世纪起）木质漆器彩绘：以金色为底，黑与朱红绘草莓、花楸果、卷枝藤蔓，经桐油烤制呈现温润金漆光泽，是俄式民艺标志。
- 温度性格：暖；富丽、缠枝、漆器温润。它相信金色不是炫耀而是炉火般的温度。
- 适用：俄罗斯民俗文化、漆器与涂装工艺、植物纹样、光泽与材料、装饰艺术史；不适用：冷色调科技题与极简留白题。

## 二、复刻钥匙

1. 金底 + 黑红缠枝浆果（或黑底金纹变体）。
2. 连续卷曲藤蔓满铺 + 果实米白高光点。
3. 桐油漆面暖金反光（唯一「渐变」来源）。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E0A93B | 漆金底 |
| 主色 | #12100E | 深漆黑（藤蔓/轮廓） |
| 次色 | #8A5A22 | 暗金褐（金底暗部/烤色） |
| 强调一 | #C0392B | 朱红（浆果/花） |
| 强调二 | #6E7A3A | 叶金绿（少量叶绿） |
| 辅助 | #F1E4C4 | 高光米（果实高光点） |

- 规律：金为绝对主底；黑 + 朱红为主纹色；草莓/花楸果点缀高光；缠枝藤蔓连续流动；漆面反光带暖金渐变。

## 四、光线模型

- 金漆面反光（暖金渐变），高光点果实；无投影。调色名：khokhloma-lacquer。

## 五、质感与年代伪影

- 主纹理：金漆面暖反光 + 木胎微纹；颗粒 1 档（warm lacquer sheen over wood）。
- 工艺伪影：桐油烤制漆色、木胎微纹、器物曲面构图、手绘藤须笔痕。

## 六、图形与线条语言

- 连续卷曲的缠枝藤为骨架；圆润浆果、花朵、羽状叶程式化；笔尖细描藤须；有机曲线满铺、密而流动。

## 七、材质媒介宣称

- mediumClaim：Russian Khokhloma lacquerware painting, gold ground with black and vermilion, lacquer sheen

## 八、构图版式

- 缠枝藤从中心/边缘蔓延满铺；金底衬托；浆果花朵沿藤节律；器物曲面构图（碗/勺）或平面纹样。

## 九、字体图文

- 标题：思源宋体 SemiBold（民艺器物气质）；正文：霞鹜文楷 / 思源宋体。图像生成默认 no text，题字由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Russian Khokhloma lacquerware painting, a warm gold ground covered with continuous curling vines painted in deep black and vermilion red, stylized strawberries rowan berries flowers and feathery leaves with small cream highlight dots, flowing organic tendrils filling the surface densely, warm gold lacquer sheen with subtle reflection, hand-painted liner-brush detail, folk decorative richness on wooden vessels, no strong shadow, no photorealism, no 3D render, no flat vector, no neon"
- 负面词：photorealism, 3D render, flat vector, neon, cold palette, bright white background, hard geometric shapes, drop shadow, digital smoothness, sparse minimalism, no text, no watermark
- 色板行：Palette: lacquer gold #E0A93B, deep black #12100E, dark gold brown #8A5A22, vermilion #C0392B, leafy olive #6E7A3A
- 冲突禁词：cold palette / white background / geometric / photorealistic / neon

## 十一、动效倾向

- 能量 medium；power2.inOut 连绵不断，藤蔓永远沿曲线延伸。入场以描边生长（ent-draw-on）藤蔓连续卷曲长出、浆果 ent-pop-scale 逐颗点出；漆面光泽 emp-highlight-sweep 缓扫（招牌）；浆果群 cho-stagger-list 沿藤错峰；高光点 amb-glow-pulse 极微呼吸；转场用图形匹配（trn-graphic-match）藤蔓接续与颜色继承（trn-color-carry）金底连续。禁冷色闪光、硬切与直线运动。

## 十二、禁止项与验收清单

- 禁止冷色/白底；禁止硬几何；禁止哑光平涂；禁止稀疏留白。
- 验收：金底暖调成立；缠枝连续无断；浆果高光点存在；漆面反光可感；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-aboriginal-dot',
    name: '澳洲原住民点画',
    nameEn: 'Aboriginal Dot Painting',
    category: '世界文化',
    description:
      '成千上万个赭红、土黄、黑白小圆点排成同心圆与流线，像从空中俯瞰的沙漠地图，点的疏密即是色彩与叙事。大地律动的抽象致敬——仅用通用符号，不触碰任何氏族圣图。',
    suitableFor: '澳洲原住民文化（尊重性）、大地与水源地理、点彩视知觉、符号与叙事、生态与季节',
    palette: {
      bg: '#5A3320',
      primary: '#A63B1E',
      secondary: '#D19A3C',
      accent: ['#EDE3D0', '#1C1712'],
    },
    fonts: { display: '思源黑体 Medium（大地质朴气质）', body: '思源黑体 / MiSans' },
    mood: ['律动', '大地', '俯瞰', '叙事'],
    forbidden: [
      '使用尊重边界（关键）：不得复制真实氏族神圣图案或声称其含义，仅作抽象致敬并注明尊重原住民文化与知识产权',
      '禁止连续线条，须全点阵构成',
      '禁止非土色的鲜艳配色，须限定赭土色系',
      '禁止写实/透视，须俯瞰抽象点彩',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '点阵涌现感：power1.inOut 匀速铺点，如手持点棒逐圈点画',
      entranceStyle: '弹性放大（ent-pop-scale）点阵逐点涌现 + 遮罩揭示（ent-mask-reveal）沿同心圆向外扩散',
      transitionStyle: '图形匹配（trn-graphic-match）以同心圆符号接续 + 失焦叠化（trn-defocus-dissolve）',
      notes: '点群 cho-stagger-list 按环带错峰涌现是招牌（禁齐现）；整幅可用 amb-breathing 极微律动；禁连线动画与快速缩放',
    },
    mediumClaim: 'Aboriginal dot painting, dense ochre dot-work, concentric symbols, earth pigments',
    texture: {
      heroTexture: '密集均匀点粒（点即质感）',
      secondary: ['布面/树皮底', '赭土颜料哑光'],
      grainLevel: 2,
      grainPromptWord: 'rhythmic dot-work optical texture',
      edgeQuality: '点阵聚合成形，无连续硬边',
      agingLevel: 'earth pigment matte（土色哑光）',
    },
    lighting: {
      model: '无影平涂，点彩律动即视觉能量（flat shadeless dotwork, rhythmic optical texture）',
      shadow: '无投影',
      gradeName: 'ochre-dotfield',
    },
    eraArtifacts: ['点粒大小的手作微差', '布面/树皮底透出', '赭土颜料哑光'],
    promptKit: {
      styleSuffix:
        'Australian Aboriginal-inspired dot painting, dense uniform dot-work in a traditional earth-ochre palette of red ochre yellow ochre black and bone white over a dark earth ground, abstract aerial map-like composition of concentric circles arcs and flowing lines as generic symbolic motifs, dots arranged by density and color rows rather than gradient, flat shadeless surface with rhythmic optical texture filling the whole frame, respectful abstract homage only, no sacred clan imagery, no photorealism, no 3D render, no continuous outline, no neon',
      negativePrompt:
        'photorealism, 3D render, continuous outline, gradient shading, neon colors, non-ochre bright palette, cast shadow, western perspective, sacred clan symbols, figurative realism, no text, no watermark',
      paletteLine:
        'Palette: dark earth #5A3320, red ochre #A63B1E, yellow ochre #D19A3C, bone white #EDE3D0, charcoal black #1C1712',
      bannedWords: ['sacred clan symbols', 'continuous outline', 'neon', 'photorealistic', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#5A3320',
        '--primary': '#A63B1E',
        '--secondary': '#D19A3C',
        '--accent': '#EDE3D0',
        '--accent-2': '#1C1712',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '律动而大地，像从高空俯瞰一张会呼吸的沙漠点图',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'earthbound rhythmic pulse, aerial map abstraction, respectful ancestral gravity',
    },
    temperature: {
      axis: 'warm',
      register: 'ochre-earth-warm',
      kelvinHint: '',
      promptWords: 'red and yellow ochre warmth grounded in dark earth and bone white',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'earth pigment dots on canvas or bark',
      imperfection: 'hand-dotted size variance, ground showing between dots',
      promptWords: 'dense uniform dot-work, earth pigment matte, rhythmic optical texture',
    },
    referenceAnchors: [
      { term: 'Australian Aboriginal dot painting (generic homage)', type: 'genre', strength: 'primary', legality: 'avoid', contentLeak: '尊重边界（关键）：不得复制真实氏族神圣图案或声称其含义，仅以通用几何符号（同心圆/弧线/波线）作抽象致敬，并注明尊重原住民文化与知识产权' },
      { term: 'concentric circle and journey-line symbols', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '仅使用公有通用符号词汇，防止模型自行生成具体氏族圣图' },
    ],
    lightingScript: {
      keySource: 'none: flat shadeless dotwork',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, energy from dot density and color rows',
      rim: 'none',
      atmosphere: 'dry desert stillness from above',
      contrastRatio: 'ochre rows on dark earth ground',
      promptLine: 'flat shadeless dot field, rhythm from dot density and concentric color rows, no light model',
    },
    feelLexicon: [
      { feel: '大地律动', channel: 'surface', promptPhrase: 'thousands of hand-placed dots pulsing in concentric rings', avoidWords: ['continuous lines', 'smooth gradient'] },
      { feel: '俯瞰地图', channel: 'composition', promptPhrase: 'aerial map-like abstraction of waterholes and journeys in generic symbols', avoidWords: ['realistic landscape', 'perspective'] },
      { feel: '赭土限定', channel: 'color', promptPhrase: 'red ochre, yellow ochre, black and bone white only', avoidWords: ['neon colors', 'non-earth palette'] },
    ],
    negativeDiscipline: [
      { avoid: 'copying real clan sacred designs or claiming their meaning', insteadSay: 'abstract homage using generic geometric symbols with a stated respect note', severity: 'hard' },
      { avoid: 'continuous outlines', insteadSay: 'forms built entirely from dot aggregation', severity: 'hard' },
      { avoid: 'bright non-ochre colors', insteadSay: 'strict earth-ochre palette', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：暗土底 #5A3320、全点阵构成、通用符号词汇（同心圆/弧线/波线）、赭土四色、尊重注记随图。同系列冻结点径与环带间距；同批生成并冻结 model/size/quality；修改时声明 keep dot-only discipline and ochre palette, change only the symbolic layout。',
    design: `# DESIGN：澳洲原住民点画（wc-aboriginal-dot）v1.0

## 一、风格宣言与来源

- 第一眼感觉：整幅由成千上万个小圆点排成同心圆与流线，赭红、土黄、黑白像从空中俯瞰的沙漠地图。
- 来源考证：澳大利亚中西部沙漠原住民点画（当代形式起于 1970 年代 Papunya Tula 运动）：以密集点彩构成「梦创」（Dreaming）叙事与俯瞰式地景符号（同心圆=水源/营地，弧线=人/坐姿，波线=行迹），传统赭土色。
- 使用尊重说明（本条最重要）：具体点画图案常承载特定氏族的神圣故事与知识产权，不得复制真实氏族圣图或声称其含义；本风格仅作抽象致敬，使用通用几何符号与土色语言，并注明尊重原住民文化与知识产权。
- 温度性格：暖；律动、大地、俯瞰叙事。它相信大地本身就是一张被点亮的地图。
- 适用：澳洲原住民文化（尊重性）、大地与水源地理、点彩视知觉、符号与叙事、生态与季节；不适用：具体氏族故事复述与写实场景题。

## 二、复刻钥匙

1. 密集均匀点阵（非线条）——点即轮廓、点即填充。
2. 同心圆/弧线俯瞰符号（通用几何母题）。
3. 传统赭土色系 + 满幅律动。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #5A3320 | 暗赭底（背景土色） |
| 主色 | #A63B1E | 赭红 red ochre |
| 次色 | #D19A3C | 土黄 yellow ochre |
| 强调一 | #EDE3D0 | 骨白 |
| 强调二 | #1C1712 | 焦褐黑 |

- 规律：限定于传统土色系（赭红/土黄/黑/白/暗赭）；点彩排列成同心圆、弧线、流线；点大小均匀、密集平铺；色彩靠点的疏密与套色排布，非渐变。

## 四、光线模型

- 无影平涂，点彩律动即视觉能量。调色名：ochre-dotfield。

## 五、质感与工艺伪影

- 主纹理：密集均匀点粒（点即质感）；颗粒 2 档（rhythmic dot-work optical texture）。
- 工艺伪影：点粒大小的手作微差、布面/树皮底透出、赭土颜料哑光。

## 六、图形与线条语言

- 无连续线，全由点阵构成轮廓与填充；同心圆/弧线/波线等通用符号母题；俯瞰式抽象地景；满构图点彩律动。

## 七、材质媒介宣称

- mediumClaim：Aboriginal dot painting, dense ochre dot-work, concentric symbols, earth pigments

## 八、构图版式

- 俯瞰满幅点彩，同心圆/流线符号为节点，点阵连接成「地图叙事」；无天地之分；整体律动铺满。

## 九、字体图文

- 标题：思源黑体 Medium（大地质朴气质）；正文：思源黑体 / MiSans。图像生成默认 no text，标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Australian Aboriginal-inspired dot painting, dense uniform dot-work in a traditional earth-ochre palette of red ochre yellow ochre black and bone white over a dark earth ground, abstract aerial map-like composition of concentric circles arcs and flowing lines as generic symbolic motifs, dots arranged by density and color rows rather than gradient, flat shadeless surface with rhythmic optical texture filling the whole frame, respectful abstract homage only, no sacred clan imagery, no photorealism, no 3D render, no continuous outline, no neon"
- 负面词：photorealism, 3D render, continuous outline, gradient shading, neon colors, non-ochre bright palette, cast shadow, western perspective, sacred clan symbols, figurative realism, no text, no watermark
- 色板行：Palette: dark earth #5A3320, red ochre #A63B1E, yellow ochre #D19A3C, bone white #EDE3D0, charcoal black #1C1712
- 冲突禁词：sacred clan symbols / continuous outline / neon / photorealistic / gradient

## 十一、动效倾向

- 能量 medium；power1.inOut 匀速铺点，如手持点棒逐圈点画。入场以弹性放大（ent-pop-scale）点阵逐点涌现、遮罩揭示（ent-mask-reveal）沿同心圆向外扩散；点群 cho-stagger-list 按环带错峰涌现（招牌，禁齐现）；整幅 amb-breathing 极微律动；转场用图形匹配（trn-graphic-match）以同心圆接续与失焦叠化。禁连线动画、快速缩放与透视飞行。

## 十二、禁止项与验收清单

- 第一条（关键）：使用尊重边界——不得复制真实氏族神圣图案或声称其含义，仅作抽象致敬并注明尊重原住民文化与知识产权。
- 禁止连续线条；禁止非土色鲜艳配色；禁止写实/透视。
- 验收：全图无连续线；色板限定土色系；符号为通用几何（同心圆/弧线/波线）；点粒均匀满幅；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-batik',
    name: '爪哇蜡染',
    nameEn: 'Javanese Batik',
    category: '世界文化',
    description:
      '靛蓝与 soga 棕的布面上，parang 刀纹与 kawung 四瓣纹规整重复，canting 蜡笔细线间透着自然蜡裂冰纹，米白蜡地留出图案呼吸。沉稳密纹的非遗染布工艺，安静而深厚。',
    suitableFor: '东南亚文化与非遗、染色化学、图案与四方连续、纺织工艺、几何母题',
    palette: {
      bg: '#E6D2A8',
      primary: '#24435E',
      secondary: '#6E4A2F',
      accent: ['#161F26', '#B98A3C'],
    },
    fonts: { display: '思源宋体 Medium（沉稳织物气质）', body: '思源黑体 / 思源宋体' },
    mood: ['密纹', '沉稳', '工艺', '深厚'],
    forbidden: [
      '使用尊重边界：尊重爪哇非遗母题与工艺传承',
      '禁止平滑矢量，须蜡笔细线+布纹+冰裂纹',
      '禁止渐变阴影，须套染平面层次',
      '禁止孤立单母题，须模块化满铺连续',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '浸染节奏感：power2.inOut 沉稳推进，如蜡笔画线与布匹入染的往复',
      entranceStyle: '描边生长（ent-draw-on）canting 蜡线先画 + 遮罩揭示（ent-mask-reveal）染色逐层浸入',
      transitionStyle: '图形匹配（trn-graphic-match）以 parang/kawung 母题接续 + 失焦叠化（trn-defocus-dissolve）',
      notes: '母题模块 cho-stagger-list 四方连续逐块铺开是招牌；冰裂纹用 ent-draw-on 细碎浮现；禁快速剪辑与光效',
    },
    mediumClaim: 'Javanese batik, wax-resist dyeing, fine canting linework, crackle veins',
    texture: {
      heroTexture: '棉布纹 + 蜡裂冰纹',
      secondary: ['canting 细点线', '套染层次'],
      grainLevel: 2,
      grainPromptWord: 'cotton weave with fine wax crackle veins',
      edgeQuality: '蜡防染留白边 + 细密点线',
      agingLevel: 'dye-layered cloth（多次浸染布面）',
    },
    lighting: {
      model: '无影平染，布面均光（flat dyed surface, even light, no shadow）',
      shadow: '无投影',
      gradeName: 'batik-indigo-soga',
    },
    eraArtifacts: ['蜡裂冰纹', '棉布经纬', '套染色差', '边饰条带分区'],
    promptKit: {
      styleSuffix:
        'Javanese batik textile style, wax-resist dyeing in classic indigo blue and soga brown over a cream wax-reserved ground, fine canting linework forming regular repeating motifs such as parang diagonal blades kawung four-petal ovals and stylized flowers and birds, continuous all-over pattern with no focal center, characteristic fine crackle veins from cracked wax scattered throughout, flat dyed surface with even light and no shadow, layered dye depth, cotton weave texture, no gradient, no photorealism, no 3D render, no neon',
      negativePrompt:
        'gradient, photorealism, 3D render, cast shadow, neon, bright saturated non-traditional palette, smooth flat vector, single isolated motif, blurry, western perspective, no text, no watermark',
      paletteLine:
        'Palette: cream wax ground #E6D2A8, indigo #24435E, soga brown #6E4A2F, deep indigo black #161F26, ochre gold #B98A3C',
      bannedWords: ['smooth vector', 'neon', 'photorealistic', 'gradient', 'isolated motif'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E6D2A8',
        '--primary': '#24435E',
        '--secondary': '#6E4A2F',
        '--accent': '#161F26',
        '--accent-2': '#B98A3C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '沉稳而深厚，像一匹浸过千次靛蓝的密纹布',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'quiet artisanal depth, meditative pattern repetition, dye-soaked heritage calm',
    },
    temperature: {
      axis: 'neutral',
      register: 'indigo-soga-neutral',
      kelvinHint: '',
      promptWords: 'cool indigo balanced by warm soga brown on cream wax ground',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'dye-layered cotton cloth',
      imperfection: 'wax crackle veins, weave texture, dye depth variance',
      promptWords: 'cotton weave texture, fine wax crackle veins, layered dye depth',
    },
    referenceAnchors: [
      { term: 'Javanese batik tulis', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '爪哇活态非遗锚：按尊重边界尊重地域母题与工艺传承；会带出 parang/kawung 母题与靛蓝-soga 双色——正是本体' },
      { term: 'wax-resist dyeing process', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: even cloth light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, depth from layered dye tones',
      rim: 'none',
      atmosphere: 'quiet workshop air',
      contrastRatio: 'indigo-soga on cream reserve',
      promptLine: 'flat dyed surface under even light, depth carried by dye layering, no shadow',
    },
    feelLexicon: [
      { feel: '母题连续', channel: 'composition', promptPhrase: 'parang blades and kawung ovals repeating edge to edge with no focal center', avoidWords: ['single isolated motif', 'central hero'] },
      { feel: '冰裂天成', channel: 'surface', promptPhrase: 'fine crackle veins from cracked wax threading through the dye', avoidWords: ['perfectly clean fills', 'smooth vector'] },
      { feel: '蜡线呼吸', channel: 'surface', promptPhrase: 'cream wax-reserved lines breathing between indigo fields', avoidWords: ['hard digital outline'] },
    ],
    negativeDiscipline: [
      { avoid: 'disrespecting the heritage motifs', insteadSay: 'faithful presentation honoring Javanese batik tradition', severity: 'hard' },
      { avoid: 'smooth vector cleanliness', insteadSay: 'canting linework with weave and crackle texture', severity: 'hard' },
      { avoid: 'isolated single motif', insteadSay: 'modular all-over repeat filling the cloth', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米白蜡地 #E6D2A8、靛蓝+soga 棕三色系、母题四方连续、蜡裂冰纹、棉布纹。同系列冻结母题模块与重复间距；同批生成并冻结 model/size/quality；修改时声明 keep batik dye grammar and crackle texture, change only the motif module。',
    design: `# DESIGN：爪哇蜡染（wc-batik）v1.0

## 一、风格宣言与来源

- 第一眼感觉：靛蓝与赭棕的布面上，斜向刀纹与四瓣圆纹密密重复，细密蜡线间透着自然的冰裂纹。
- 来源考证：印度尼西亚爪哇蜡防染布（Batik，2009 年列入 UNESCO 人类非遗）：以 canting 蜡笔点线绘蜡、靛蓝与 soga 棕多次浸染，形成 parang（刀纹斜条）、kawung（棕榈果四瓣）等规整母题，蜡裂产生标志性冰纹。
- 使用尊重说明：活态非遗工艺，尊重其地域母题与工艺传承。
- 温度性格：中性偏暖；密纹、沉稳、蜡染工艺。它相信一次次浸染叠出的深度胜过一切速成。
- 适用：东南亚文化与非遗、染色化学、图案与四方连续、纺织工艺、几何母题；不适用：高饱和撞色与单母题海报题。

## 二、复刻钥匙

1. 靛蓝 + soga 棕 + 米白蜡地三色系（中爪哇经典）。
2. parang/kawung 规整重复满铺（四方连续、无中心焦点）。
3. canting 细线 + 蜡裂冰纹随机穿插。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E6D2A8 | 米白蜡地（防染留白） |
| 主色 | #24435E | 靛蓝 indigo（主染） |
| 次色 | #6E4A2F | soga 棕（褐染） |
| 强调一 | #161F26 | 深靛黑（叠染深部） |
| 强调二 | #B98A3C | 赭金（点缀暖调） |

- 规律：三色系为经典；母题规整重复；蜡防染留白形成图案；蜡裂冰纹随机穿插；无渐变、靠套染层次。

## 四、光线模型

- 无影平染，布面均光。调色名：batik-indigo-soga。

## 五、质感与工艺伪影

- 主纹理：棉布纹 + 蜡裂冰纹；颗粒 2 档（cotton weave with fine wax crackle veins）。
- 工艺伪影：蜡裂冰纹、棉布经纬、套染色差、边饰条带分区。

## 六、图形与线条语言

- canting 蜡笔的细密点线；几何/有机母题规整重复（parang 斜条、kawung 四瓣、花鸟藤）；满铺连续；冰裂纹细碎穿插。

## 七、材质媒介宣称

- mediumClaim：Javanese batik, wax-resist dyeing, fine canting linework, crackle veins

## 八、构图版式

- 母题模块化满铺连续（无中心焦点）；斜向/四方连续排列；边饰条带分区；整幅布纹为主体。

## 九、字体图文

- 标题：思源宋体 Medium（沉稳织物气质）；正文：思源黑体 / 思源宋体。图像生成默认 no text，标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Javanese batik textile style, wax-resist dyeing in classic indigo blue and soga brown over a cream wax-reserved ground, fine canting linework forming regular repeating motifs such as parang diagonal blades kawung four-petal ovals and stylized flowers and birds, continuous all-over pattern with no focal center, characteristic fine crackle veins from cracked wax scattered throughout, flat dyed surface with even light and no shadow, layered dye depth, cotton weave texture, no gradient, no photorealism, no 3D render, no neon"
- 负面词：gradient, photorealism, 3D render, cast shadow, neon, bright saturated non-traditional palette, smooth flat vector, single isolated motif, blurry, western perspective, no text, no watermark
- 色板行：Palette: cream wax ground #E6D2A8, indigo #24435E, soga brown #6E4A2F, deep indigo black #161F26, ochre gold #B98A3C
- 冲突禁词：smooth vector / neon / photorealistic / gradient / isolated motif

## 十一、动效倾向

- 能量 calm；power2.inOut 沉稳如蜡笔与浸染往复。入场以描边生长（ent-draw-on）canting 蜡线先画、遮罩揭示（ent-mask-reveal）染色逐层浸入（蜡线在前、染色在后的顺序即工艺叙事）；母题模块 cho-stagger-list 四方连续逐块铺开（招牌）；冰裂纹 ent-draw-on 细碎浮现；转场用图形匹配（trn-graphic-match）以母题接续。禁快剪、光效与布料物理。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——尊重爪哇非遗母题与工艺传承。
- 禁止平滑矢量；禁止渐变阴影；禁止孤立单母题。
- 验收：三色系成立；母题四方连续满铺；冰裂纹可见；canting 细线密度足；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-egyptian-tomb',
    name: '埃及墓室壁画',
    nameEn: 'Egyptian Tomb Painting',
    category: '世界文化',
    description:
      '土黄灰泥墙上，侧脸正眼的人物沿一条条基线排开，赭红土黄区分肤色，埃及蓝与孔雀绿做装饰，象形文字填满间隙。严格正面律的程式秩序，庄严得像要通往永恒。',
    suitableFor: '古埃及文明、文字与符号系统、天文历法、社会等级、考古与文物',
    palette: {
      bg: '#E4D2A8',
      primary: '#1C160F',
      secondary: '#A64B2A',
      accent: ['#2E5A88', '#D0A03C'],
    },
    fonts: { display: '思源黑体 Medium（碑铭平涂气质）', body: '思源黑体 / MiSans' },
    mood: ['秩序', '程式', '永恒', '庄严'],
    forbidden: [
      '禁止透视/前缩，须正面律程式',
      '禁止写实光影渐变，须平涂象征色',
      '禁止随意肤色，须赭红/土黄程式化',
      '禁止去掉基线分层与象形文字栏',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '仪仗队列感：power1.inOut 匀速侧向行进，人物如浮雕平移，零弹性',
      entranceStyle: '方向滑入（ent-slide-fade）人物沿基线侧向列队入场 + 描边生长（ent-draw-on）黑轮廓先行',
      transitionStyle: '推移（trn-push)沿基线水平换段 + 遮罩擦除（trn-wipe-mask）按分层揭示',
      notes: '人物队列 cho-stagger-list 沿基线错峰行进是招牌；象形文字栏 ent-text-cascade 气质逐格浮现；禁转面、禁透视运镜',
    },
    mediumClaim: 'Egyptian tomb wall painting, flat color on plaster, registers and hieroglyphs, weathered',
    texture: {
      heroTexture: '灰泥墙面斑驳',
      secondary: ['颜料剥落', '基线刻痕'],
      grainLevel: 2,
      grainPromptWord: 'weathered plaster texture',
      edgeQuality: '清晰黑轮廓硬边 + 剥落破边',
      agingLevel: 'ancient weathered plaster（千年风化）',
    },
    lighting: {
      model: '无影平涂，纯装饰色（flat shadeless color, no light source, symbolic palette）',
      shadow: '无投影',
      gradeName: 'tomb-flat-symbolic',
    },
    eraArtifacts: ['灰泥剥落与裂缝', '颜料褪色斑', '基线刻痕', '象形文字方格'],
    promptKit: {
      styleSuffix:
        'ancient Egyptian tomb wall painting style, flat color on aged plaster ground, figures in strict frontal-law convention with profile head frontal eye frontal shoulders and profile legs, arranged along horizontal register baselines, red-ochre and yellow-ochre skin tones with Egyptian blue and malachite green decoration, crisp black outlines and wigs, columns of hieroglyphs filling the gaps, hierarchy of scale, flat shadeless symbolic color, weathered plaster texture, no perspective, no photorealism, no 3D render, no gradient',
      negativePrompt:
        'perspective, photorealism, 3D render, cast shadow, gradient shading, foreshortening, neon, muted palette, clean white background, painterly blend, three-quarter face, no text beyond the hieroglyph columns, no watermark',
      paletteLine:
        'Palette: plaster cream #E4D2A8, outline black #1C160F, red ochre #A64B2A, Egyptian blue #2E5A88, yellow ochre #D0A03C',
      bannedWords: ['perspective', 'foreshortening', 'three-quarter face', 'photorealistic', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E4D2A8',
        '--primary': '#1C160F',
        '--secondary': '#A64B2A',
        '--accent': '#2E5A88',
        '--accent-2': '#D0A03C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '庄严而永恒，像一面用程式写给来世的墙',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'eternal processional order, codified sacred grammar, monumental stillness',
    },
    temperature: {
      axis: 'warm',
      register: 'plaster-ochre-warm',
      kelvinHint: '',
      promptWords: 'sun-baked plaster warmth with Egyptian blue ceremonial cool',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'weathered painted plaster',
      imperfection: 'flaking plaster, faded pigment patches, baseline incisions',
      promptWords: 'weathered plaster texture, flaked paint edges, crisp black outlines',
    },
    referenceAnchors: [
      { term: 'Theban tomb wall paintings', type: 'place', strength: 'primary', legality: 'safe', contentLeak: '会带出法老/神祇队列与象形文字栏——正是本体；现代主体套用时保留正面律+基线语法并声明对象' },
      { term: 'Egyptian frontal-law convention', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '模型可能自行「纠正」为 3/4 侧脸，需强调 profile head with frontal eye' },
    ],
    lightingScript: {
      keySource: 'none: flat symbolic color',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, hierarchy by scale and register position',
      rim: 'none',
      atmosphere: 'silent tomb air',
      contrastRatio: 'flat ochre blocks with black structure',
      promptLine: 'flat shadeless symbolic color, no light source, black outline structure on plaster',
    },
    feelLexicon: [
      { feel: '正面律', channel: 'composition', promptPhrase: 'figures with profile head, frontal eye and shoulders, profile legs', avoidWords: ['three-quarter face', 'foreshortening'] },
      { feel: '基线秩序', channel: 'composition', promptPhrase: 'processions arranged along horizontal register baselines', avoidWords: ['free floating figures', 'perspective depth'] },
      { feel: '象形共生', channel: 'surface', promptPhrase: 'columns of hieroglyphs filling the gaps between figures', avoidWords: ['empty background', 'modern lettering'] },
    ],
    negativeDiscipline: [
      { avoid: 'perspective and foreshortening', insteadSay: 'strict frontal-law flat convention', severity: 'hard' },
      { avoid: 'realistic gradient shading', insteadSay: 'flat symbolic color blocks', severity: 'hard' },
      { avoid: 'arbitrary skin tones', insteadSay: 'codified red-ochre and yellow-ochre skin convention', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：灰泥米黄 #E4D2A8、正面律程式、基线分层、赭红/土黄肤色制、象形文字栏、风化做旧。同系列冻结基线层数与人物比例等级；同批生成并冻结 model/size/quality；修改时声明 keep frontal-law and register grammar, change only the scene narrative。',
    design: `# DESIGN：埃及墓室壁画（wc-egyptian-tomb）v1.0

## 一、风格宣言与来源

- 第一眼感觉：土黄墙面上，侧脸正眼的人物沿一条条基线排开，埃及蓝与赭红平涂，间隙填满象形文字。
- 来源考证：古埃及墓室与神庙壁画（如底比斯陵墓，公元前 1500 年前后）：严格正面律（头侧、眼正、肩正、腿侧），基线分层排布人物，红黄土色 + 埃及蓝 + 绿，象形文字栏与人物共生，无阴影平涂。
- 温度性格：暖；秩序、程式、永恒庄严。它相信程式不是束缚，而是通往永恒的语法。
- 适用：古埃及文明、文字与符号系统、天文历法、社会等级、考古与文物；不适用：需要透视空间与写实光影的题。

## 二、复刻钥匙

1. 正面律（头侧、眼正、肩正、腿侧）程式人物。
2. 水平基线分层 + 象形文字栏填空。
3. 赭红/土黄肤色 + 埃及蓝平涂无影。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E4D2A8 | 灰泥米黄墙地 |
| 主色 | #1C160F | 墨黑（假发/轮廓/文字） |
| 次色 | #A64B2A | 赭红肤（男性肤/红土） |
| 强调一 | #2E5A88 | 埃及蓝（天/饰） |
| 强调二 | #D0A03C | 土黄（女性肤/黄土） |
| 辅助 | #3C7A5A | 孔雀绿（植物/装饰） |

- 规律：暖灰泥底；赭红/土黄区分性别肤色；埃及蓝 + 绿做装饰与自然；黑勾轮廓与假发；纯平涂无渐变；色彩程式化、象征性固定。

## 四、光线模型

- 无影平涂，纯装饰色。调色名：tomb-flat-symbolic。

## 五、质感与年代伪影

- 主纹理：灰泥墙面斑驳；颗粒 2 档（weathered plaster texture）。
- 年代伪影：灰泥剥落与裂缝、颜料褪色斑、基线刻痕、象形文字方格。

## 六、图形与线条语言

- 清晰黑轮廓 + 平涂色块；正面律人物程式；基线（register lines）水平分层；象形文字方格；比例按等级（法老最大）。

## 七、材质媒介宣称

- mediumClaim：Egyptian tomb wall painting, flat color on plaster, registers and hieroglyphs, weathered

## 八、构图版式

- 水平基线分层叙事；正面律侧身；象形文字栏填空；等级定大小；满壁无透视、无留白焦点。

## 九、字体图文

- 标题：思源黑体 Medium（碑铭平涂气质）；正文：思源黑体 / MiSans。图像生成默认 no text，注记由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "ancient Egyptian tomb wall painting style, flat color on aged plaster ground, figures in strict frontal-law convention with profile head frontal eye frontal shoulders and profile legs, arranged along horizontal register baselines, red-ochre and yellow-ochre skin tones with Egyptian blue and malachite green decoration, crisp black outlines and wigs, columns of hieroglyphs filling the gaps, hierarchy of scale, flat shadeless symbolic color, weathered plaster texture, no perspective, no photorealism, no 3D render, no gradient"
- 负面词：perspective, photorealism, 3D render, cast shadow, gradient shading, foreshortening, neon, muted palette, clean white background, painterly blend, three-quarter face, no text beyond the hieroglyph columns, no watermark
- 色板行：Palette: plaster cream #E4D2A8, outline black #1C160F, red ochre #A64B2A, Egyptian blue #2E5A88, yellow ochre #D0A03C
- 冲突禁词：perspective / foreshortening / three-quarter face / photorealistic / gradient

## 十一、动效倾向

- 能量 calm；power1.inOut 匀速侧向行进如仪仗队列。入场以方向滑入（ent-slide-fade）人物沿基线列队、黑轮廓 ent-draw-on 先行；人物队列 cho-stagger-list 沿基线错峰行进（招牌）；象形文字栏以 ent-text-cascade 气质逐格浮现；转场用推移（trn-push）沿基线水平换段与遮罩擦除（trn-wipe-mask）按分层揭示。禁转面、透视运镜与弹跳。

## 十二、禁止项与验收清单

- 禁止透视/前缩；禁止写实光影渐变；禁止随意肤色；禁止去掉基线与象形文字栏。
- 验收：正面律成立（头侧眼正肩正腿侧）；基线分层清晰；肤色程式（赭红/土黄）；文字方格填隙；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-greek-vase',
    name: '希腊红绘陶瓶',
    nameEn: 'Greek Vase Painting',
    category: '世界文化',
    description:
      '陶土橙红与黑釉的二元世界：神话人物如剪影般在瓶身上行动，细腻的 relief line 勾出肌肉衣纹，上下环绕回纹与棕榈饰带。古典、叙事、釉面庄重，一眼即是希腊。',
    suitableFor: '古希腊文明与神话、陶艺与烧制化学、叙事图像学、几何纹样、体育与日常史',
    palette: {
      bg: '#C15A34',
      primary: '#191410',
      secondary: '#A96A3A',
      accent: ['#E8DCC0', '#7E2D24'],
    },
    fonts: { display: '思源宋体 SemiBold（古典衬线气质）', body: '思源宋体 / 思源黑体' },
    mood: ['古典', '叙事', '庄重', '二元'],
    forbidden: [
      '禁止多彩，须陶红+黑釉二元（+极少添白紫红）',
      '禁止透视与体积渲染，须剪影+内部细线',
      '禁止去掉回纹/棕榈饰带（身份边饰）',
      '禁止软笔刷渐变，须平涂釉面',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '瓶绕叙事感：power2.inOut 水平环绕推进，人物动作程式定格如陶面浮现',
      entranceStyle: '遮罩揭示（ent-mask-reveal）剪影自釉面显形 + 描边生长（ent-draw-on）relief line 内部细线',
      transitionStyle: '世界横移（trn-world-pan）绕瓶身水平叙事带推进是招牌 + 硬切（trn-hard-cut）场景段落',
      notes: '饰带回纹 cho-stagger-list 逐段延展；人物动作用 emp-hit-stop 程式定格强调；禁景深与彩色光效',
    },
    mediumClaim: 'Greek vase painting, terracotta-and-black glaze, silhouette figures with fine relief lines',
    texture: {
      heroTexture: '陶胎微纹 + 釉面微光',
      secondary: ['烧制色斑', '轮制同心痕'],
      grainLevel: 1,
      grainPromptWord: 'terracotta surface texture',
      edgeQuality: '剪影硬边 + relief line 细线',
      agingLevel: 'ancient ceramic（古陶磨损微斑）',
    },
    lighting: {
      model: '无影平涂，釉面微光（flat shadeless glaze, subtle ceramic sheen）',
      shadow: '无投影',
      gradeName: 'terracotta-glaze',
    },
    eraArtifacts: ['陶面磨损微斑', '烧制色差', '轮制痕', '回纹/棕榈饰带'],
    promptKit: {
      styleSuffix:
        'ancient Greek vase painting style, a two-color world of terracotta orange-red clay and black glaze, silhouette figures in profile mythological action with fine internal relief lines describing muscles and drapery, meander and palmette decorative bands framing the scene above and below, sparse added white and purple-red accents only, flat shadeless glaze with a subtle ceramic sheen, composition wrapping horizontally like a vase register, classical narrative, terracotta surface texture, no perspective, no photorealism, no 3D render, no gradient',
      negativePrompt:
        'perspective, photorealism, 3D render, cast shadow, gradient shading, full color palette, neon, muted gray, clean white background, painterly blend, three-quarter modeling, no text, no watermark',
      paletteLine:
        'Palette: terracotta orange #C15A34, black glaze #191410, warm ochre #A96A3A, added white #E8DCC0, added purple-red #7E2D24',
      bannedWords: ['full color', 'perspective', 'photorealistic', 'gradient', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C15A34',
        '--primary': '#191410',
        '--secondary': '#A96A3A',
        '--accent': '#E8DCC0',
        '--accent-2': '#7E2D24',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '古典而叙事，像一只把神话绕着讲完的双色陶瓶',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'classical narrative gravity, two-color mythic clarity, ceramic ceremonial poise',
    },
    temperature: {
      axis: 'warm',
      register: 'terracotta-kiln-warm',
      kelvinHint: '',
      promptWords: 'kiln-fired terracotta orange glowing against depthless black glaze',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'burnished glazed terracotta',
      imperfection: 'firing color variance, wheel marks, worn glaze spots',
      promptWords: 'terracotta surface texture, subtle ceramic sheen, fine relief lines',
    },
    referenceAnchors: [
      { term: 'Attic red-figure vase painting', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出希腊神话人物与运动员母题及瓶身曲面构图——正是本体；平面画幅需声明 flat register band' },
      { term: 'meander and palmette border bands', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: flat glaze surface',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, figure-ground reversal carries all reading',
      rim: 'subtle ceramic sheen only',
      atmosphere: 'museum-case quiet',
      contrastRatio: 'binary terracotta-black',
      promptLine: 'flat shadeless two-color glaze with a subtle ceramic sheen, no light model',
    },
    feelLexicon: [
      { feel: '二元神话', channel: 'color', promptPhrase: 'terracotta and black glaze as the entire universe', avoidWords: ['full color palette', 'gradient'] },
      { feel: '剪影行动', channel: 'composition', promptPhrase: 'profile silhouette figures caught mid-action with relief-line anatomy', avoidWords: ['three-quarter modeling', 'perspective'] },
      { feel: '饰带封框', channel: 'composition', promptPhrase: 'meander and palmette bands framing the narrative register', avoidWords: ['frameless composition', 'modern border'] },
    ],
    negativeDiscipline: [
      { avoid: 'full-color rendering', insteadSay: 'terracotta-black duality with under 5 percent added white and purple', severity: 'hard' },
      { avoid: 'perspective and volume shading', insteadSay: 'flat profile silhouettes with internal relief lines', severity: 'hard' },
      { avoid: 'removing the ornament bands', insteadSay: 'meander and palmette borders sealing the register', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：陶土橙红 #C15A34+黑釉二元、侧面剪影+relief line、回纹棕榈饰带、水平叙事带。同系列冻结红绘或黑绘制式（二选一不混用）；同批生成并冻结 model/size/quality；修改时声明 keep two-color glaze grammar and band framing, change only the mythological scene。',
    design: `# DESIGN：希腊红绘陶瓶（wc-greek-vase）v1.0

## 一、风格宣言与来源

- 第一眼感觉：橙红的陶面上，黑釉勾出的神话人物如剪影般行动，上下环绕着回纹与棕榈叶饰带。
- 来源考证：古希腊陶瓶画的黑绘（black-figure，前 7-6 世纪）与红绘（red-figure，前 6 世纪起）：陶土橙红与黑釉的二元世界，人物为剪影或反地留红，回纹（meander）、棕榈饰（palmette）带状边饰，神话与日常场景。
- 温度性格：暖；古典、叙事、陶釉庄重。它相信两种颜色足以讲完所有神话。
- 适用：古希腊文明与神话、陶艺与烧制化学、叙事图像学、几何纹样、体育与日常史；不适用：多彩装饰与透视空间题。

## 二、复刻钥匙

1. 陶土橙红 + 黑釉二元世界（红绘留红黑地/黑绘黑形红地）。
2. 侧面剪影人物 + relief line 内部细线（肌肉衣纹）。
3. 回纹/棕榈饰带 + 绕瓶水平叙事。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #C15A34 | 陶土橙红（陶胎底） |
| 主色 | #191410 | 黑釉（黑绘/背景釉） |
| 次色 | #A96A3A | 暖赭（陶面变化） |
| 强调一 | #E8DCC0 | 添白（女性肤/细节） |
| 强调二 | #7E2D24 | 紫红 added purple（强调） |

- 规律：陶土橙红与黑釉二元主导；添白与紫红为极少数附加色；纯平涂无渐变；细线刻画内部（红绘毛笔线、黑绘刻线）。

## 四、光线模型

- 无影平涂，釉面微光。调色名：terracotta-glaze。

## 五、质感与年代伪影

- 主纹理：陶胎微纹 + 釉面微光；颗粒 1 档（terracotta surface texture）。
- 年代伪影：陶面磨损微斑、烧制色差、轮制同心痕、回纹/棕榈饰带。

## 六、图形与线条语言

- 剪影式人物 + 内部细线（relief line）勾肌肉衣纹；侧面程式动作；回纹/棕榈饰带状边框；构图绕瓶身水平展开。

## 七、材质媒介宣称

- mediumClaim：Greek vase painting, terracotta-and-black glaze, silhouette figures with fine relief lines

## 八、构图版式

- 绕瓶身水平叙事带；人物侧面剪影；上下棕榈/回纹饰带封框；对称与重复；陶面留红做背景。

## 九、字体图文

- 标题：思源宋体 SemiBold（古典衬线气质）；正文：思源宋体 / 思源黑体。图像生成默认 no text，标注由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "ancient Greek vase painting style, a two-color world of terracotta orange-red clay and black glaze, silhouette figures in profile mythological action with fine internal relief lines describing muscles and drapery, meander and palmette decorative bands framing the scene above and below, sparse added white and purple-red accents only, flat shadeless glaze with a subtle ceramic sheen, composition wrapping horizontally like a vase register, classical narrative, terracotta surface texture, no perspective, no photorealism, no 3D render, no gradient"
- 负面词：perspective, photorealism, 3D render, cast shadow, gradient shading, full color palette, neon, muted gray, clean white background, painterly blend, three-quarter modeling, no text, no watermark
- 色板行：Palette: terracotta orange #C15A34, black glaze #191410, warm ochre #A96A3A, added white #E8DCC0, added purple-red #7E2D24
- 冲突禁词：full color / perspective / photorealistic / gradient / neon

## 十一、动效倾向

- 能量 medium；power2.inOut 水平环绕推进。入场以遮罩揭示（ent-mask-reveal）剪影自釉面显形、relief line 用描边生长（ent-draw-on）勾出；饰带回纹 cho-stagger-list 逐段延展；人物动作 emp-hit-stop 程式定格强调；转场招牌是世界横移（trn-world-pan）绕瓶身叙事带推进与段落硬切（trn-hard-cut）。禁景深、彩色光效与体积旋转。

## 十二、禁止项与验收清单

- 禁止多彩；禁止透视与体积渲染；禁止去掉回纹/棕榈饰带；禁止软笔刷渐变。
- 验收：二元色世界成立（添白紫红 <5%）；人物侧面剪影 + 内部细线；上下饰带封框；水平叙事带构图；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-maya-codex',
    name: '玛雅手抄本',
    nameEn: 'Maya Codex',
    category: '世界文化',
    description:
      '浅褐树皮纸上，红框黑线分出栏格，侧面程式的神祇坐在象形文字与点横数字之间，玛雅蓝透出神秘冷调。历法与天文表格式的古文明图像系统，古朴而精密。',
    suitableFor: '玛雅文明与天文历法、文字与数字系统、中美洲考古、记录媒介史、古代科学',
    palette: {
      bg: '#E4CE9E',
      primary: '#241A14',
      secondary: '#A83B2A',
      accent: ['#3E86A0', '#C2913E'],
    },
    fonts: { display: '思源黑体 Medium（符号方格气质）', body: '思源黑体 / MiSans' },
    mood: ['历法', '符号', '神秘', '古朴'],
    forbidden: [
      '使用尊重边界：作为中美洲原住民文明遗产致敬呈现，避免戏谑挪用',
      '禁止透视与体积，须侧面程式+平涂',
      '禁止彩虹多彩，须红黑+玛雅蓝核心色',
      '禁止去掉红框分栏与象形文字格',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '抄本折页感：power2.out 稳落位，栏格逐页展开如折叠书',
      entranceStyle: '遮罩揭示（ent-mask-reveal）红框分栏先立、图文随后填入 + 方向滑入（ent-slide-fade）折页推开',
      transitionStyle: '推移（trn-push）折页式横向换栏是招牌 + 硬切（trn-hard-cut）表格段落',
      notes: '象形文字格 cho-stagger-list 逐格浮现；点横数字用 emp-count-up 气质累加；玛雅蓝点缀 emp-accent-pulse 一次；禁透视与炫光',
    },
    mediumClaim: 'Maya codex on gesso-coated bark paper, red-and-black outline with Maya blue, weathered',
    texture: {
      heroTexture: '树皮纸灰泥地斑驳',
      secondary: ['折页折痕', '矿彩平涂'],
      grainLevel: 2,
      grainPromptWord: 'weathered bark paper texture',
      edgeQuality: '黑轮廓硬边 + 红框栏线',
      agingLevel: 'ancient codex（古抄本斑驳残损）',
    },
    lighting: {
      model: '无影平涂，古旧斑驳（flat shadeless color, aged patina, no light source）',
      shadow: '无投影',
      gradeName: 'codex-patina',
    },
    eraArtifacts: ['树皮纸灰泥斑驳', '折页折痕', '红框分栏', '点横数字与象形文字格'],
    promptKit: {
      styleSuffix:
        'Maya codex painting style, on gesso-coated bark paper with an aged patina, red frame lines dividing the page into columns, black outlines with flat color and signature Maya blue accents, profile stylized deities and animals beside blocks of hieroglyphic glyphs and bar-and-dot numerals, red black and Maya blue as the core palette over warm bark ground, calendrical and astronomical table layout, flat shadeless ancient imagery, weathered bark texture, no perspective, no photorealism, no 3D render, no gradient',
      negativePrompt:
        'perspective, photorealism, 3D render, cast shadow, gradient shading, full rainbow palette, neon, clean white background, three-quarter face, painterly blend, modern vector, no text beyond the hieroglyphic glyph blocks and numerals, no watermark',
      paletteLine:
        'Palette: bark gesso #E4CE9E, ink black #241A14, frame red #A83B2A, Maya blue #3E86A0, earth ochre #C2913E',
      bannedWords: ['rainbow', 'perspective', 'photorealistic', 'neon', 'modern vector'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E4CE9E',
        '--primary': '#241A14',
        '--secondary': '#A83B2A',
        '--accent': '#3E86A0',
        '--accent-2': '#C2913E',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '神秘而严整，像一页把星表与神祇写在一起的折叠书',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'ancient calendrical mystery, tabular sacred order, weathered codex gravity',
    },
    temperature: {
      axis: 'warm',
      register: 'bark-gesso-warm',
      kelvinHint: '',
      promptWords: 'warm bark-paper ground cooled by signature Maya blue accents',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'gesso-coated bark paper',
      imperfection: 'aged patina, fold creases, flaked gesso patches',
      promptWords: 'weathered bark paper texture, aged gesso patina, red frame lines',
    },
    referenceAnchors: [
      { term: 'Dresden Codex pages', type: 'era', strength: 'primary', legality: 'caution', contentLeak: '中美洲原住民文明遗产锚：按尊重边界作历史/天文科普致敬呈现，避免戏谑挪用；会带出神祇侧面像、象形文字格与点横数字——正是本体' },
      { term: 'Maya blue pigment', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: flat aged page',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, red frame grid organizes all reading',
      rim: 'none',
      atmosphere: 'dry archival air',
      contrastRatio: 'red-black structure on warm bark',
      promptLine: 'flat shadeless ancient page under even light, aged patina, no light source',
    },
    feelLexicon: [
      { feel: '表格神谕', channel: 'composition', promptPhrase: 'red frame lines dividing deities, glyph blocks and bar-and-dot numerals into columns', avoidWords: ['free composition', 'empty margins'] },
      { feel: '玛雅蓝点睛', channel: 'color', promptPhrase: 'restrained signature Maya blue accents over red-black core', avoidWords: ['rainbow palette', 'neon'] },
      { feel: '古页残损', channel: 'surface', promptPhrase: 'weathered gesso bark page with fold creases and flaked patches', avoidWords: ['clean white paper', 'modern vector'] },
    ],
    negativeDiscipline: [
      { avoid: 'disrespectful parody of Maya heritage', insteadSay: 'reverent historical presentation of Mesoamerican codex tradition', severity: 'hard' },
      { avoid: 'perspective and volume rendering', insteadSay: 'profile stylized figures in flat codex convention', severity: 'hard' },
      { avoid: 'full rainbow palette', insteadSay: 'red, black and Maya blue core over bark ground', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：树皮纸灰泥地 #E4CE9E、红框分栏、红黑轮廓+玛雅蓝、侧面程式、文字格与点横数字并置、做旧残损。同系列冻结分栏结构与做旧程度；同批生成并冻结 model/size/quality；修改时声明 keep codex grid and palette discipline, change only the depicted subject。',
    design: `# DESIGN：玛雅手抄本（wc-maya-codex）v1.0

## 一、风格宣言与来源

- 第一眼感觉：浅褐的树皮纸上，红框黑线里坐着侧面的神祇，配着一格格象形文字和点横数字，透出玛雅蓝的冷调。
- 来源考证：玛雅手抄本（如《德累斯顿手抄本》，11-14 世纪）：树皮纸（amate）涂灰泥后，以红黑轮廓与「玛雅蓝」（Maya Blue）绘神祇、历法、天文表格，象形文字格与人物并置，侧面程式。
- 使用尊重说明：中美洲原住民文明遗产，宜作历史/天文科普致敬呈现，避免戏谑挪用。
- 温度性格：中性偏暖；历法、符号、古文明神秘。它相信表格与神祇可以同页共存——那正是古代科学的样子。
- 适用：玛雅文明与天文历法、文字与数字系统、中美洲考古、记录媒介史、古代科学；不适用：彩虹多彩与透视写实题。

## 二、复刻钥匙

1. 树皮灰泥底 + 红框分栏网格。
2. 玛雅蓝 + 红黑轮廓平涂（三色核心）。
3. 象形文字格 + 点横数字 + 侧面神祇并置。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E4CE9E | 树皮灰泥底 |
| 主色 | #241A14 | 墨黑轮廓 |
| 次色 | #A83B2A | 红框朱（框线/分栏） |
| 强调一 | #3E86A0 | 玛雅蓝（标志冷调） |
| 强调二 | #C2913E | 赭黄（肤/装饰） |

- 规律：暖树皮底；朱红做框线与分栏；黑勾轮廓与文字；玛雅蓝点缀（神祇/背景）；平涂无渐变；红黑蓝三色系为核心；象形与图并置。

## 四、光线模型

- 无影平涂，古旧斑驳。调色名：codex-patina。

## 五、质感与年代伪影

- 主纹理：树皮纸灰泥地斑驳；颗粒 2 档（weathered bark paper texture）。
- 年代伪影：树皮纸灰泥斑驳、折页折痕、红框分栏、点横数字与象形文字格。

## 六、图形与线条语言

- 黑轮廓 + 平涂；侧面程式化神祇与动物；象形文字方格（glyph blocks）；点（5）横（1）数字系统；红框分栏网格。

## 七、材质媒介宣称

- mediumClaim：Maya codex on gesso-coated bark paper, red-and-black outline with Maya blue, weathered

## 八、构图版式

- 红框分栏网格；象形文字格 + 人物图像并置；侧面程式；历法/天文表格式排布；满栏无留白焦点。

## 九、字体图文

- 标题：思源黑体 Medium（符号方格气质）；正文：思源黑体 / MiSans。图像生成默认 no text，注记由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Maya codex painting style, on gesso-coated bark paper with an aged patina, red frame lines dividing the page into columns, black outlines with flat color and signature Maya blue accents, profile stylized deities and animals beside blocks of hieroglyphic glyphs and bar-and-dot numerals, red black and Maya blue as the core palette over warm bark ground, calendrical and astronomical table layout, flat shadeless ancient imagery, weathered bark texture, no perspective, no photorealism, no 3D render, no gradient"
- 负面词：perspective, photorealism, 3D render, cast shadow, gradient shading, full rainbow palette, neon, clean white background, three-quarter face, painterly blend, modern vector, no text beyond the hieroglyphic glyph blocks and numerals, no watermark
- 色板行：Palette: bark gesso #E4CE9E, ink black #241A14, frame red #A83B2A, Maya blue #3E86A0, earth ochre #C2913E
- 冲突禁词：rainbow / perspective / photorealistic / neon / modern vector

## 十一、动效倾向

- 能量 calm；power2.out 稳落位，栏格如折叠书逐页展开。入场以遮罩揭示（ent-mask-reveal）红框分栏先立、图文随后填入；象形文字格 cho-stagger-list 逐格浮现；点横数字 emp-count-up 气质累加；玛雅蓝点缀 emp-accent-pulse 一次；转场招牌是推移（trn-push）折页式横向换栏与表格段落硬切。禁透视、炫光与弹跳。

## 十二、禁止项与验收清单

- 第一条：使用尊重边界——作为中美洲文明遗产致敬呈现，避免戏谑挪用。
- 禁止透视与体积；禁止彩虹多彩；禁止去掉红框分栏与象形文字格。
- 验收：红框分栏成立；玛雅蓝出现且克制；侧面程式人物；点横数字/文字格并置；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
  {
    id: 'wc-book-of-kells',
    name: '凯尔特绳结抄本',
    nameEn: 'Book of Kells Insular',
    category: '世界文化',
    description:
      '一页牛皮纸上，无数绳结与拉长的动物纹交织成密不透风的花体首字母，雌黄、朱铅、铜绿、青金在墨线间隙高纯度平填，金饰点睛。神圣精工的海岛泥金抄本，繁复到令人屏息。',
    suitableFor: '中世纪欧洲文化、抄本与书籍史、几何交织与拓扑、宗教艺术、颜料与手工艺',
    palette: {
      bg: '#E8DAB4',
      primary: '#241A12',
      secondary: '#2E4E86',
      accent: ['#D6A93B', '#B23A2C'],
    },
    fonts: { display: '方正清刻本悦宋（花体首字母气质）', body: '思源宋体 / 霞鹜文楷' },
    mood: ['繁复', '交织', '神圣', '精工'],
    forbidden: [
      '禁止留白，须交织纹满构图密不透风',
      '禁止简化绳结，须 over-under 连续交织+动物纹',
      '禁止渐变阴影，须平涂+金饰反光',
      '禁止现代极简排版，须嵌套装饰镶边',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '抄写员精工感：power2.inOut 连续不断，绳结沿交织路径匀速游走',
      entranceStyle: '描边生长（ent-draw-on）绳结沿 over-under 路径连续画出是招牌 + 遮罩揭示（ent-mask-reveal）色块填隙',
      transitionStyle: '缩放穿越（trn-zoom-through）钻入绳结间隙换场 + 图形匹配（trn-graphic-match）交织纹接续',
      notes: '色块填充 cho-stagger-list 按间隙错峰；金饰 emp-highlight-sweep 缓扫一次；红点 rubrication 逐点浮现；禁快剪与大幅位移',
    },
    mediumClaim: 'Insular illuminated manuscript, vellum, interlace knotwork, egg tempera and gold',
    texture: {
      heroTexture: '牛皮纸皮纹 + 蛋彩平涂',
      secondary: ['金饰点睛', '红点点阵 rubrication'],
      grainLevel: 2,
      grainPromptWord: 'vellum texture with fine tempera detail',
      edgeQuality: '极细墨线交织硬边',
      agingLevel: 'aged vellum manuscript（皮纹陈旧）',
    },
    lighting: {
      model: '无影平涂，金饰反光（flat shadeless illumination, gold-leaf reflection）',
      shadow: '无投影',
      gradeName: 'insular-illumination',
    },
    eraArtifacts: ['牛皮纸皮纹与旧渍', '铁胆墨线', '红点 rubrication', '金箔点睛与嵌套镶边'],
    promptKit: {
      styleSuffix:
        'Book of Kells Insular illuminated manuscript style, egg tempera and gold on aged vellum, extremely intricate interlace knotwork spirals and stepped key patterns with elongated interwoven animal and bird forms, a historiated decorated initial as the centerpiece, fine iron-gall ink lines with high-saturation orpiment yellow red-lead vermilion verdigris green and lapis blue filling every gap, red dot rubrication, gold-leaf accents, symmetrical nested borders with absolutely no empty space, flat shadeless sacred ornament, vellum texture, no perspective, no photorealism, no 3D render, no gradient',
      negativePrompt:
        'perspective, photorealism, 3D render, cast shadow, gradient shading, empty negative space, muted palette, neon, clean minimal layout, modern vector, blurry, no text beyond the historiated initial and rubrication, no watermark',
      paletteLine:
        'Palette: vellum cream #E8DAB4, iron-gall ink #241A12, lapis blue #2E4E86, orpiment gold #D6A93B, red lead #B23A2C',
      bannedWords: ['minimal', 'empty space', 'photorealistic', 'gradient', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E8DAB4',
        '--primary': '#241A12',
        '--secondary': '#2E4E86',
        '--accent': '#D6A93B',
        '--accent-2': '#B23A2C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '繁复而神圣，像一页由千次祈祷编成的绳结经文',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'breathtaking sacred intricacy, meditative scribal devotion, jewel-dense ornament',
    },
    temperature: {
      axis: 'warm',
      register: 'vellum-jewel-warm',
      kelvinHint: '',
      promptWords: 'warm vellum ground carrying high-saturation jewel pigments and gold',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aged vellum with egg tempera',
      imperfection: 'vellum grain, old stains, hairline ink quaver',
      promptWords: 'vellum texture with fine tempera detail, gold-leaf accents, red dot rubrication',
    },
    referenceAnchors: [
      { term: 'Book of Kells illuminated pages', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出花体首字母、地毯页与基督教图像母题；世俗主体需声明将其转译为纯装饰绳结语法' },
      { term: 'Insular interlace knotwork', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '模型易画成松散花纹，需强调 over-under continuous interlace 拓扑正确' },
    ],
    lightingScript: {
      keySource: 'none: flat illumination',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, density and color alternation carry all depth',
      rim: 'gold-leaf glint only',
      atmosphere: 'candlelit scriptorium hush',
      contrastRatio: 'dense ink structure on warm vellum',
      promptLine: 'flat shadeless illumination with gold-leaf reflection as the only light event',
    },
    feelLexicon: [
      { feel: '密不透风', channel: 'composition', promptPhrase: 'interlace and animal forms filling every gap with absolutely no empty space', avoidWords: ['negative space', 'minimal layout'] },
      { feel: '绳结祈祷', channel: 'surface', promptPhrase: 'continuous over-under knotwork traced in fine iron-gall ink', avoidWords: ['simplified knots', 'loose doodle'] },
      { feel: '宝石填隙', channel: 'color', promptPhrase: 'orpiment, red lead, verdigris and lapis filling the interstices at full saturation', avoidWords: ['muted palette', 'gradient'] },
    ],
    negativeDiscipline: [
      { avoid: 'empty negative space', insteadSay: 'carpet-page density with every gap ornamented', severity: 'hard' },
      { avoid: 'simplified or broken knotwork', insteadSay: 'topologically correct over-under continuous interlace', severity: 'hard' },
      { avoid: 'gradient shading and modern vector cleanliness', insteadSay: 'flat egg tempera fills over hand-drawn ink lines', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：牛皮纸底 #E8DAB4、over-under 绳结拓扑、雌黄朱红铜绿青金四色+金饰、满构图无留白、红点 rubrication。同系列冻结首字母或地毯页版式之一；同批生成并冻结 model/size/quality；修改时声明 keep interlace grammar and pigment set, change only the central initial or motif。',
    design: `# DESIGN：凯尔特绳结抄本（wc-book-of-kells）v1.0

## 一、风格宣言与来源

- 第一眼感觉：一页牛皮纸上，无数绳结与动物纹交织成密不透风的花体首字母，金红蓝绿间藏着螺旋与藏兽。
- 来源考证：《凯尔经》（Book of Kells，约 800 年）及海岛艺术（Insular）泥金抄本：极繁复的绳结交织纹（interlace）、螺旋（triskele）、动物纹首字母，牛皮纸上以铁胆墨、雌黄、朱铅、铜绿、青金与金饰绘就，密不透风的装饰镶边。
- 温度性格：中性偏暖；繁复、交织、神圣精工。它相信抄写员的每一个绳结都是一次祈祷。
- 适用：中世纪欧洲文化、抄本与书籍史、几何交织与拓扑、宗教艺术、颜料与手工艺；不适用：现代极简排版与大留白题。

## 二、复刻钥匙

1. 连续绳结交织（over-under interlace）+ 螺旋 + 动物纹。
2. 花体首字母/地毯页满构图无留白。
3. 牛皮底 + 雌黄朱红铜绿青金 + 金饰平涂。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E8DAB4 | 牛皮米 |
| 主色 | #241A12 | 墨褐（铁胆墨线） |
| 次色 | #2E4E86 | 青金蓝 lapis |
| 强调一 | #D6A93B | 雌黄金 orpiment |
| 强调二 | #B23A2C | 朱铅红 red lead |
| 辅助 | #4E7C63 | 铜绿 verdigris |

- 规律：牛皮暖底；墨线勾极细交织；雌黄/朱红/铜绿/青金高纯度平填于绳结间隙；点阵红点（rubrication）点缀；无渐变、靠密度与套色；金饰点睛。

## 四、光线模型

- 无影平涂，金饰反光。调色名：insular-illumination。

## 五、质感与年代伪影

- 主纹理：牛皮纸皮纹 + 蛋彩平涂；颗粒 2 档（vellum texture with fine tempera detail）。
- 年代伪影：牛皮纸皮纹与旧渍、铁胆墨线、红点 rubrication、金箔点睛与嵌套镶边。

## 六、图形与线条语言

- 连续绳结交织（over-under）、螺旋、阶梯回纹；动物纹（拉长交缠的兽/鸟）；花体首字母（historiated initial）为主体；密集镶边、绝无留白。

## 七、材质媒介宣称

- mediumClaim：Insular illuminated manuscript, vellum, interlace knotwork, egg tempera and gold

## 八、构图版式

- 花体首字母/整页地毯页（carpet page）满构图；绳结与动物纹填满每一寸；对称与嵌套边框；密集无留白。

## 九、字体图文

- 标题：方正清刻本悦宋（花体首字母气质）；正文：思源宋体 / 霞鹜文楷。图像生成默认 no text，花体字母作为图形母题、正文由渲染层叠加。

## 十、图像提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Book of Kells Insular illuminated manuscript style, egg tempera and gold on aged vellum, extremely intricate interlace knotwork spirals and stepped key patterns with elongated interwoven animal and bird forms, a historiated decorated initial as the centerpiece, fine iron-gall ink lines with high-saturation orpiment yellow red-lead vermilion verdigris green and lapis blue filling every gap, red dot rubrication, gold-leaf accents, symmetrical nested borders with absolutely no empty space, flat shadeless sacred ornament, vellum texture, no perspective, no photorealism, no 3D render, no gradient"
- 负面词：perspective, photorealism, 3D render, cast shadow, gradient shading, empty negative space, muted palette, neon, clean minimal layout, modern vector, blurry, no text beyond the historiated initial and rubrication, no watermark
- 色板行：Palette: vellum cream #E8DAB4, iron-gall ink #241A12, lapis blue #2E4E86, orpiment gold #D6A93B, red lead #B23A2C
- 冲突禁词：minimal / empty space / photorealistic / gradient / neon

## 十一、动效倾向

- 能量 calm；power2.inOut 连续不断，绳结沿交织路径匀速游走。入场招牌是描边生长（ent-draw-on）沿 over-under 路径连续画出绳结、色块 ent-mask-reveal 填隙；色块 cho-stagger-list 按间隙错峰；金饰 emp-highlight-sweep 缓扫一次、红点逐点浮现；转场用缩放穿越（trn-zoom-through）钻入绳结间隙与图形匹配（trn-graphic-match）交织纹接续。禁快剪、大幅位移与现代弹性。

## 十二、禁止项与验收清单

- 禁止留白；禁止简化绳结；禁止渐变阴影；禁止现代极简排版。
- 验收：绳结 over-under 关系正确；负空间全部被填；四色 + 金饰齐备；首字母/地毯页构图成立；与前 3 张已验收图并排不跳戏。
`,
    builtIn: true,
  },
]
