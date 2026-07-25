import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 C：插画大师与绘本传统 28 式（il- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集C-插画绘本大师.md
// 本文件由风格写入代理填充；聚合入口在 lib/library/style-seeds.ts。
// promptKit.styleSuffix 逐字取自报告（60-90 词锁定区）；design 遵循 DESIGN.md V2 十二章模板，
// 复刻钥匙单独成章；motionDefaults 引用 lib/library/motion-seeds.ts 的真实预设 id。

export const ILLUSTRATOR_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'il-rackham-fairy',
    name: '拉克姆枯枝精怪',
    nameEn: 'Rackham Gnarled Fairy Ink',
    category: '插画大师',
    description:
      '一棵扭曲的老树长着人脸，枯枝间藏着小精灵，整页像被茶水浸过的旧梦。蛇形墨线为骨、褐灰罩染为衣，线永远压过颜色；中性偏冷，阴郁而精怪，维多利亚旧书页的温度。',
    suitableFor: '植物学与真菌、民俗学、生态共生、睡眠与梦、科学史中的迷信与启蒙',
    palette: {
      bg: '#EAE0C9',
      primary: '#33291D',
      secondary: '#7A7455',
      accent: ['#8FA0A8', '#C08A6E'],
    },
    fonts: { display: '思源宋体 SemiBold（旧书页衬线气质）', body: '思源宋体 / Noto Serif SC' },
    mood: ['阴郁', '精怪', '维多利亚', '旧梦'],
    forbidden: [
      '禁止高饱和纯色（一切颜色必须像被岁月洗过）',
      '禁止几何直线与规整图形（造型必须从有机生长逻辑出发）',
      '禁止均匀粗细的死线（线条要随形体粗细呼吸）',
      '禁止无墨线的纯色块涂抹（线永远是主角，色是罩染）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '水彩渗染派：power2.out 柔慢落位，零弹性零过冲，一切运动像颜料在湿纸上晕开',
      entranceStyle: '模糊聚焦（ent-blur-focus）罩染显影 + 描边生长（ent-draw-on）墨线勾形，枝条用遮罩揭示（ent-mask-reveal）缓慢展开',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）如翻过一页旧书，禁硬切与闪白',
      notes: '精灵与落叶挂漂浮微动（amb-float-drift）；一屏至多一个焦点浅色区；4-6 秒一个视觉事件的慢节奏',
    },
    mediumClaim: 'sinuous pen and ink with muted transparent watercolor washes on aged gift-book paper',
    texture: {
      heroTexture: '纸纤维 + 水彩沉淀颗粒（granulation）浮在墨线之上',
      secondary: ['旧图版书罩染泛黄', '页缘虚化留白如未画完'],
      grainLevel: 2,
      grainPromptWord: 'fine paper grain, watercolor granulation over pen line',
      edgeQuality: '墨线随形呼吸的有机边缘，色层边缘柔和渗开',
      agingLevel: 'aged plate-book tint（旧图版书泛黄罩染）',
    },
    lighting: {
      model: '阴天弥散光，无强光源无投影，明暗全靠墨线密度与罩染深浅',
      shadow: '无投影；暗部 = 墨线加密 + 罩染加深',
      gradeName: 'aged-plate-overcast',
    },
    eraArtifacts: ['旧图版书罩染泛黄（aged plate-book tint）', '水彩沉淀颗粒与纸纤维', '页缘虚化如未印完的图版'],
    promptKit: {
      styleSuffix:
        'early 1900s golden-age gift-book plate in the style of Arthur Rackham, sinuous sepia pen line over muted transparent watercolor washes, gnarled anthropomorphic trees with twisting roots, delicate fairies and goblins hidden among branches, restrained palette of parchment #EAE0C9, sepia ink #4A3B28, moss olive #7A7455, ash blue-gray #8FA0A8 and faded rose #C08A6E, overcast diffuse light with no hard shadows, tangled organic silhouettes framing airy negative space, fine paper grain and watercolor granulation, melancholy enchanted mood',
      negativePrompt:
        'no saturated colors, no flat vector shapes, no hard geometric edges, no black outlines of uniform width, no photorealism, no 3D render, no neon glow, no cheerful candy palette, no clean white background, no anime style, no text, no watermark',
      paletteLine:
        'Palette: parchment #EAE0C9, gnarled umber #33291D, sepia ink #4A3B28, moss olive #7A7455, ash blue-gray #8FA0A8, faded rose #C08A6E',
      bannedWords: ['saturated', 'neon', 'vector', 'geometric', 'photorealistic', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EAE0C9',
        '--primary': '#33291D',
        '--secondary': '#7A7455',
        '--accent': '#8FA0A8',
        '--accent-2': '#C08A6E',
        '--ink': '#4A3B28',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.12,
    },
    firstImpression: {
      oneLiner: '阴郁而精怪，像被茶水浸过的维多利亚旧梦',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'aged storybook melancholy, tangled organic silhouettes framing airy negative space',
    },
    temperature: {
      axis: 'cool',
      register: 'antiquarian-cool',
      kelvinHint: '',
      promptWords: 'tea-stained parchment warmth chilled by ash-blue and moss washes',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'aged gift-book plate paper',
      imperfection: 'watercolor granulation, fuzzy unfinished page edges',
      promptWords: 'fine paper grain, watercolor granulation over pen line, aged plate tint',
    },
    referenceAnchors: [
      { term: 'Arthur Rackham gift-book plate', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '拉克姆锚会给树木长出人脸并往枝叶间藏小精灵；纯植物学或无角色镜头需声明 no hidden faces, botanical accuracy' },
      { term: 'early 1900s golden-age gift-book illustration', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入旧图版书的装饰扉页与花体字排版倾向' },
    ],
    lightingScript: {
      keySource: 'none: overcast diffuse fairy-tale light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, darkness built from ink density and deeper washes',
      rim: 'none',
      atmosphere: 'damp fairy-tale mist implied by wash gradation',
      contrastRatio: 'low 2:1, line-on-paper contrast carries form',
      promptLine: 'overcast diffuse light with no hard shadows, tonal ink density instead of cast shadows',
    },
    feelLexicon: [
      { feel: '精怪暗涌', channel: 'composition', promptPhrase: 'delicate fairies and goblins hidden among gnarled branches', avoidWords: ['cute chibi', 'cheerful candy palette'] },
      { feel: '旧梦褪色', channel: 'color', promptPhrase: 'muted tea-stained washes of moss olive and ash blue-gray', avoidWords: ['saturated', 'neon'] },
      { feel: '有机生长', channel: 'composition', promptPhrase: 'sinuous branching lines growing from organic root logic', avoidWords: ['geometric', 'straight ruler lines'] },
    ],
    negativeDiscipline: [
      { avoid: 'saturated pure colors', insteadSay: 'age-washed muted transparent watercolor layers', severity: 'hard' },
      { avoid: 'uniform-width outlines', insteadSay: 'sinuous pen line breathing thick and thin with the form', severity: 'hard' },
      { avoid: 'flat vector color blocks', insteadSay: 'transparent washes that never overpower the sepia line', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：parchment #EAE0C9 底、sepia 蛇形变宽墨线、褐灰低饱和罩染、阴天无影光。同章节同批生成并冻结模型参数；跨章节以章首验收图为风格参考。修改时声明 change only the subject, keep the sepia line and tea-stained washes unchanged；线永远压过颜色是验收第一眼。',
    design: `# DESIGN：拉克姆枯枝精怪（il-rackham-fairy）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一棵扭曲的老树长着人脸，枯枝间藏着小精灵，整页像被茶水浸过的旧梦。
- 来源考证：亚瑟·拉克姆（Arthur Rackham，1867-1939），英国插画黄金时代第一人；《李伯大梦》（1905）、《肯辛顿花园的彼得潘》（1906）、《爱丽丝漫游奇境》（1907）礼品书插图确立「蛇形墨线 + 灰调水彩罩染」的精怪美学。
- 一句话 DNA：线是主角、色是罩染——蛇形钢笔线勾出拟人化枯木，褐灰透明水彩把整页染成维多利亚旧书。
- 温度与性格：中性偏冷；阴郁、精怪、维多利亚。
- 适用：植物学与真菌、民俗学、生态共生、睡眠与梦、科学史中的迷信与启蒙；不适用：需要高饱和明快或干净矢量感的题材。

## 二、复刻钥匙（三把）

- 钥匙一：蛇形变宽钢笔线勾出拟人化枯木，线条随形体粗细呼吸，无一根直线。
- 钥匙二：褐灰低饱和透明罩染，色不压线——任何颜色都不超过墨线的存在感。
- 钥匙三：阴天无影光 + 纸纹颗粒的旧书页质感，明暗全靠墨线密度与罩染深浅。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EAE0C9 | parchment | 羊皮纸米底 |
| 主体 | #33291D | gnarled umber | 枯枝主体深褐 |
| 墨线 | #4A3B28 | sepia ink | 蛇形钢笔线 |
| 次色 | #7A7455 | moss olive | 苔藓橄榄 |
| 强调一 | #8FA0A8 | ash blue-gray | 灰烬蓝冷点缀 |
| 强调二 | #C08A6E | faded rose | 褪玫瑰暖点缀 |

- 规律：全画沉在褐灰低饱和里，颜色是「染」上去的透明罩层而非涂色；高饱和纯色一律禁止。

## 四、光线模型

- 阴天弥散光，无强光源无投影；明暗全靠墨线密度与罩染深浅。英文锚点：overcast diffuse fairy-tale light, tonal ink density instead of cast shadows。

## 五、质感与瑕疵参数

- 主纹理：纸纤维 + 水彩沉淀颗粒；颗粒等级 2（fine paper grain, watercolor granulation over pen line）。
- 边缘品质：墨线随形呼吸，色层边缘柔和渗开；做旧等级：旧图版书罩染泛黄，页缘允许虚化如未画完。

## 六、形状与线条

- 蛇形有机钢笔线是骨架，树根树枝拟人化扭曲；轮廓线粗细随形体呼吸；无直线无几何形，一切造型从植物生长逻辑长出来。

## 七、材质媒介宣称

- mediumClaim：sinuous pen and ink with muted transparent watercolor washes on aged gift-book paper。树皮 = 密集短线；雾气 = 罩染留白；精灵翅膀 = 最浅一层灰彩。

## 八、构图版式

- 缠绕的有机剪影围出画面骨架，中心留大片空气感浅色；主体常偏置，枝条把视线导回焦点；页缘留白 ≥30%。

## 九、字体图文

- 标题：思源宋体 SemiBold（旧书页衬线）；正文：思源宋体 / Noto Serif SC。图内默认 no text，文字由渲染层叠加，避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "early 1900s golden-age gift-book plate in the style of Arthur Rackham, sinuous sepia pen line over muted transparent watercolor washes, gnarled anthropomorphic trees with twisting roots, delicate fairies and goblins hidden among branches, restrained palette of parchment #EAE0C9, sepia ink #4A3B28, moss olive #7A7455, ash blue-gray #8FA0A8 and faded rose #C08A6E, overcast diffuse light with no hard shadows, tangled organic silhouettes framing airy negative space, fine paper grain and watercolor granulation, melancholy enchanted mood"
- 负面短语："no saturated colors, no flat vector shapes, no hard geometric edges, no black outlines of uniform width, no photorealism, no 3D render, no neon glow, no cheerful candy palette, no clean white background, no anime style, no text, no watermark"
- 色板行："Palette: parchment #EAE0C9, gnarled umber #33291D, sepia ink #4A3B28, moss olive #7A7455, ash blue-gray #8FA0A8, faded rose #C08A6E"
- 冲突禁词：saturated / neon / vector / geometric / photorealistic / 3d render。

## 十一、动效人格

- 能量档位：calm；缓动人格：水彩渗染派——power2.out 柔慢落位，零弹性零过冲。
- 入场：ent-blur-focus（罩染显影）、ent-draw-on（墨线勾形）、ent-mask-reveal（枝条展开）；环境：amb-float-drift（精灵落叶漂浮）。
- 转场：trn-defocus-dissolve（如翻旧书页）；动效禁忌：弹跳过冲、硬切闪白、机械匀速。

## 十二、验收清单

- [ ] 1. 底色为羊皮纸米 #EAE0C9 一族，无纯白无纯黑。
- [ ] 2. 吸管抽查 3 处，颜色全部低饱和且沉在褐灰调里。
- [ ] 3. 墨线粗细随形体呼吸，无均匀死线与几何直线。
- [ ] 4. 色彩为透明罩染质感，墨线始终清晰在上。
- [ ] 5. 无投影无强光源，纸纹与水彩沉淀颗粒可见。
- [ ] 6. 眯眼测试：有机剪影骨架清晰，中心留有空气感浅色。
`,
    builtIn: true,
  },
  {
    id: 'il-nielsen-midnight',
    name: '尼尔森午夜装饰',
    nameEn: 'Nielsen Midnight Ornament',
    category: '插画大师',
    description:
      '深蓝的夜像丝绒幕布，瓷白人影披纹样长袍立在雪中，金线在黑暗里发亮。平面装饰压倒一切体积，雪与星都排成纹样；冷调高贵、静止如剧场定格，北欧童话的午夜仪式感。',
    suitableFor: '极地科学、天文神话对照、冬季生态、物候与节气、科学寓言',
    palette: {
      bg: '#1C2B4A',
      primary: '#EDE6D8',
      secondary: '#5C7396',
      accent: ['#C9A227', '#C34F3C'],
    },
    fonts: { display: '思源宋体 Light（装饰衬线气质，字距拉开）', body: '思源黑体 Light / MiSans' },
    mood: ['高贵', '静止', '剧场感', '午夜'],
    forbidden: [
      '禁止体积感厚涂与烛光单侧光（这是平面装饰海报语法）',
      '禁止暖黄大面积铺底（夜蓝是身份证）',
      '禁止人物比例卡通化（拉长的优雅剪影不可矮胖）',
      '禁止金色成片使用（金只走线）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '剧场定格派：power2.inOut 缓慢庄重，人物如舞台造型定格，零弹性',
      entranceStyle: '自下升起（ent-rise）人形庄重登场 + 遮罩揭示（ent-mask-reveal）纹样带展开，金线用描边生长（ent-draw-on）缓慢画出',
      transitionStyle: '遮罩擦除（trn-wipe-mask）如幕布横拉 + 失焦叠化（trn-defocus-dissolve），禁快切',
      notes: '雪花星辰按列表错峰（cho-stagger-list）图案化飘落；焦点金饰挂光晕呼吸（amb-glow-pulse）低强度；一屏一处珊瑚朱',
    },
    mediumClaim: 'flat gouache and ink decorative plate with delicate stipple texture on paper',
    texture: {
      heroTexture: '细点彩 stipple + 水粉墨线平涂的图版面',
      secondary: ['纸面微尘（faint paper tooth）'],
      grainLevel: 1,
      grainPromptWord: 'delicate stipple texture, faint paper tooth',
      edgeQuality: '极细装饰轮廓线，纹样边缘精确如镶嵌',
      agingLevel: '轻度礼品书图版岁月感',
    },
    lighting: {
      model: '无体积光的平面装饰夜色，月光表达为剪影反衬与瓷白色块',
      shadow: '无投影；明暗即夜蓝大底与瓷白人形的明度对撞',
      gradeName: 'midnight-ornament-flat',
    },
    eraArtifacts: ['1910s 礼品书图版印刷的点彩微尘'],
    promptKit: {
      styleSuffix:
        '1914 golden-age fairy-tale plate in the style of Kay Nielsen, East of the Sun and West of the Moon, flat decorative Art Nouveau composition, elongated elegant figures in patterned robes, midnight indigo #1C2B4A ground with porcelain #EDE6D8 figures, muted gold #C9A227 ornament lines, one coral red #C34F3C accent and dusk blue #5C7396, stylized swirling snow and stars repeated as pattern, no realistic modeling, theatrical vertical silhouette staging against vast night, delicate stippled texture, exquisite frozen stillness',
      negativePrompt:
        'no realistic volume shading, no photorealism, no warm candlelight painterly texture, no thick impasto brushwork, no saturated rainbow palette, no 3D render, no cute chibi proportions, no busy cluttered composition, no daylight scenes, no text, no watermark',
      paletteLine:
        'Palette: midnight indigo #1C2B4A, porcelain #EDE6D8, dusk blue #5C7396, muted gold #C9A227, coral red #C34F3C',
      bannedWords: ['impasto', 'photorealistic', 'chibi', 'daylight', 'rainbow', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1C2B4A',
        '--primary': '#EDE6D8',
        '--secondary': '#5C7396',
        '--accent': '#C9A227',
        '--accent-2': '#C34F3C',
        '--ink': '#10131F',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '高贵而静止，像丝绒夜幕前定格的一场午夜剧',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'theatrical spotlight stillness, vast dark negative space, exquisite ornamental restraint',
    },
    temperature: {
      axis: 'cool',
      register: 'regal-cool',
      kelvinHint: '',
      promptWords: 'midnight indigo ambience with one muted gold thread of warmth',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'flat gouache plate with stippled dust',
      imperfection: 'delicate stipple specks, faint paper tooth',
      promptWords: 'flat matte gouache finish, delicate stippled texture',
    },
    referenceAnchors: [
      { term: 'Kay Nielsen fairy-tale plate', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '尼尔森锚会把人物拉长成披纹样长袍的北欧宫廷剪影并自动降雪；非人物或非冬季镜头需声明主体与季节' },
      { term: 'Art Nouveau decorative poster', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '会追加藤蔓曲线边框与花窗式外框倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat decorative night, moon implied not modeled',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no realistic modeling, moonlight expressed as porcelain-white shapes against indigo',
      rim: 'silhouette contrast substitutes for rim light',
      atmosphere: 'crystalline still night air',
      contrastRatio: 'high value clash between porcelain figures and midnight ground',
      promptLine: 'flat decorative night, moonlit rim implied by silhouette contrast, no realistic modeling',
    },
    feelLexicon: [
      { feel: '午夜仪式', channel: 'composition', promptPhrase: 'theatrical vertical silhouette staging against vast night', avoidWords: ['busy', 'cluttered'] },
      { feel: '贵金属点睛', channel: 'color', promptPhrase: 'muted gold #C9A227 ornament lines with one coral red accent', avoidWords: ['gold blocks', 'rainbow'] },
      { feel: '冰雪图案化', channel: 'composition', promptPhrase: 'stylized swirling snow and stars repeated as ornamental pattern', avoidWords: ['realistic snowstorm'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic volume shading', insteadSay: 'flat decorative Art Nouveau composition with silhouette contrast', severity: 'hard' },
      { avoid: 'large gold fills', insteadSay: 'muted gold confined to thin ornament lines', severity: 'hard' },
      { avoid: 'warm candlelight painterly texture', insteadSay: 'cool flat midnight indigo ground with porcelain figures', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：midnight indigo #1C2B4A 大底 ≥60%、瓷白拉长人形、金只走细线、朱红一屏一处、无体积光。同章节同批生成；跨章节以章首验收图为风格参考并声明 keep the flat decorative night and gold line discipline unchanged。',
    design: `# DESIGN：尼尔森午夜装饰（il-nielsen-midnight）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：深蓝的夜像一块丝绒幕布，瓷白的人影披着纹样长袍立在雪中，金线在黑暗里发亮。
- 来源考证：凯·尼尔森（Kay Nielsen，1886-1957），丹麦裔插画黄金时代装饰主义巅峰；《日之东月之西》（1914）北欧童话插图集把新艺术曲线、日本版画平面性与早期装饰艺术冶为一炉，晚年为迪士尼《幻想曲》「荒山之夜」作概念设计。
- 一句话 DNA：夜蓝大底占六成、瓷白人形如月光、金色只走细线、朱红一屏一处——平面装饰性压倒一切体积。
- 温度与性格：冷；高贵、静止、剧场感。
- 适用：极地科学、天文神话对照、冬季生态、物候与节气、科学寓言；不适用：需要暖调日常感或体积厚涂的题材。与 ch-dark-fable-illustration 划界：那是烛光单侧光 + 干笔厚涂绘本，本条是平面装饰海报语法。

## 二、复刻钥匙（三把）

- 钥匙一：午夜靛大底 + 瓷白拉长人形的明度对撞。
- 钥匙二：雪与星图案化为重复纹样——自然元素全部装饰化。
- 钥匙三：金细线 + 一点珊瑚朱的贵金属点睛，金永远不成片。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1C2B4A | midnight indigo | 夜蓝丝绒大底（约 60%） |
| 主色 | #EDE6D8 | porcelain | 瓷白人物与月光 |
| 次色 | #5C7396 | dusk blue | 暮蓝中间层 |
| 强调一 | #C9A227 | muted gold | 哑金纹样细线 |
| 强调二 | #C34F3C | coral red | 珊瑚朱一屏一处 |
| 墨线 | #10131F | near-black blue | 近黑蓝勾勒 |

- 规律：夜蓝大底占六成以上；金色只走细线纹样；朱红点睛不超过一处。

## 四、光线模型

- 无体积光的平面装饰夜色，月光表达为剪影反衬与瓷白色块。英文锚点：flat decorative night, moonlit rim implied by silhouette contrast, no realistic modeling。

## 五、质感与瑕疵参数

- 主纹理：细点彩与纸面微尘；颗粒等级 1（delicate stipple texture, faint paper tooth）。
- 边缘品质：极细装饰轮廓线，纹样边缘精确如镶嵌；做旧等级：轻度礼品书图版岁月感。

## 六、形状与线条

- 人物拉长成优雅的垂直剪影；雪花、星辰、浪花全部图案化为重复纹样；纹样带（衣袍、边框、雪浪）引导视线。

## 七、材质媒介宣称

- mediumClaim：flat gouache and ink decorative plate with delicate stipple texture on paper。月光 = 瓷白色块；黑暗 = 留白即夜。

## 八、构图版式

- 剧场式垂直构图，人物如舞台造型定格；大面积夜空压顶；留白即黑暗，装饰纹样带做视线轨道。

## 九、字体图文

- 标题：思源宋体 Light（装饰衬线，字距拉开）；正文：思源黑体 Light / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "1914 golden-age fairy-tale plate in the style of Kay Nielsen, East of the Sun and West of the Moon, flat decorative Art Nouveau composition, elongated elegant figures in patterned robes, midnight indigo #1C2B4A ground with porcelain #EDE6D8 figures, muted gold #C9A227 ornament lines, one coral red #C34F3C accent and dusk blue #5C7396, stylized swirling snow and stars repeated as pattern, no realistic modeling, theatrical vertical silhouette staging against vast night, delicate stippled texture, exquisite frozen stillness"
- 负面短语："no realistic volume shading, no photorealism, no warm candlelight painterly texture, no thick impasto brushwork, no saturated rainbow palette, no 3D render, no cute chibi proportions, no busy cluttered composition, no daylight scenes, no text, no watermark"
- 色板行："Palette: midnight indigo #1C2B4A, porcelain #EDE6D8, dusk blue #5C7396, muted gold #C9A227, coral red #C34F3C"
- 冲突禁词：impasto / photorealistic / chibi / daylight / rainbow / 3d render。

## 十一、动效人格

- 能量档位：calm；缓动人格：剧场定格派——power2.inOut 缓慢庄重，零弹性。
- 入场：ent-rise（人形庄重登场）、ent-mask-reveal（纹样带展开）、ent-draw-on（金线画出）；环境：amb-glow-pulse（金饰低强度呼吸）。
- 转场：trn-wipe-mask（幕布横拉）、trn-defocus-dissolve；群组：cho-stagger-list（雪星错峰）；禁忌：弹跳、快切、体积光扫。

## 十二、验收清单

- [ ] 1. 夜蓝 #1C2B4A 大底占六成以上，无暖黄大面积铺底。
- [ ] 2. 人物为拉长优雅剪影，无卡通矮胖比例。
- [ ] 3. 金色只出现在细线纹样，无成片金面。
- [ ] 4. 珊瑚朱点睛至多一处。
- [ ] 5. 雪与星呈图案化重复纹样，无写实体积。
- [ ] 6. 眯眼测试：瓷白人形从夜底浮出，剧场式垂直构图成立。
`,
    builtIn: true,
  },
  {
    id: 'il-bilibin-folklore',
    name: '比利宾花边神话',
    nameEn: 'Bilibin Ornamental Folklore',
    category: '插画大师',
    description:
      '一页被绣花边框裱起来的童话：黑轮廓锁住端正的红绿金蓝平涂，森林与勇士按民族志精度刻画。庄重、民俗、图腾感——像民间木版画一样正气的中性温度。',
    suitableFor: '民俗学与人类学、森林生态、斯拉夫科学史、粮食与农耕文明、故事结构学',
    palette: {
      bg: '#EFE3C4',
      primary: '#3E5F8A',
      secondary: '#4E6B4F',
      accent: ['#B03A2E', '#D9A441'],
    },
    fonts: { display: '思源宋体 Heavy（民俗木版标题感）', body: '楷体 / 思源宋体' },
    mood: ['庄重', '民俗', '图腾', '端正'],
    forbidden: [
      '禁止省略纹样花边框（框即身份）',
      '禁止色块溢出黑轮廓（锁色是纪律）',
      '禁止渐变与投影（民俗平面世界）',
      '禁止把民族纹样画成随意涂鸦（纹样要有刺绣的秩序）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '端正锁色派：power3.out 稳落位，花边与纹样匀速描画，无过冲',
      entranceStyle: '描边生长（ent-draw-on）花边框先画出裱住画面 + 方向滑入（ent-slide-fade）人物如舞台正面登场',
      transitionStyle: '遮罩擦除（trn-wipe-mask）沿花边框内侧换景，禁满屏硬切',
      notes: '纹样带按列表错峰（cho-stagger-list）逐段亮起；一页一个叙事瞬间；一切元素不出框',
    },
    mediumClaim: 'flat watercolor fills locked by black ink contour with ornamental border on woodblock-like paper',
    texture: {
      heroTexture: '水彩平涂微沉淀 + 版画纸感',
      secondary: ['纹样花边框的刺绣秩序'],
      grainLevel: 2,
      grainPromptWord: 'flat watercolor fills locked by ink contour, subtle woodblock paper grain',
      edgeQuality: '均匀沉稳的黑轮廓线（略带笔意），色块锁在线内',
      agingLevel: '陈纸米轻度做旧',
    },
    lighting: {
      model: '平面民俗日光，无投影无体积，深浅由固有色决定',
      shadow: '无投影（flat heraldic daylight, local color only）',
      gradeName: 'heraldic-flat-daylight',
    },
    eraArtifacts: ['木版画式纸纹', '水彩平涂微沉淀'],
    promptKit: {
      styleSuffix:
        'Russian fairy-tale picture book plate in the style of Ivan Bilibin, 1900s Vasilisa and Tsar Saltan illustrations, firm black ink contour enclosing flat folk watercolor fills, ornamental patterned border framing the scene like embroidered cloth, palette of aged cream #EFE3C4, ink black #2B241C, folk red #B03A2E, fir green #4E6B4F, ochre gold #D9A441 and river blue #3E5F8A, flat heraldic daylight without shadows, woodland scenery with ethnographic costume detail, subtle woodblock paper grain, solemn storybook majesty',
      negativePrompt:
        'no gradient shading, no cast shadows, no photorealism, no loose sketchy lines, no neon colors, no manga style, no 3D render, no borderless full-bleed composition, no watercolor bleeding outside contours, no text, no watermark',
      paletteLine:
        'Palette: aged cream #EFE3C4, river blue #3E5F8A, fir green #4E6B4F, folk red #B03A2E, ochre gold #D9A441, ink black #2B241C',
      bannedWords: ['gradient', 'sketchy', 'neon', 'manga', 'borderless', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE3C4',
        '--primary': '#3E5F8A',
        '--secondary': '#4E6B4F',
        '--accent': '#B03A2E',
        '--accent-2': '#D9A441',
        '--ink': '#2B241C',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '庄重而端正，像一页被绣花边框裱起来的民间木版童话',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'ornamental framed order, embroidered pattern discipline, solemn storybook majesty',
    },
    temperature: {
      axis: 'neutral',
      register: 'heraldic-neutral',
      kelvinHint: '',
      promptWords: 'aged cream paper ground with even folk-print color warmth',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'woodblock-print paper',
      imperfection: 'subtle watercolor sedimentation inside locked fills',
      promptWords: 'flat watercolor fills locked by ink contour, subtle woodblock paper grain',
    },
    referenceAnchors: [
      { term: 'Ivan Bilibin fairy-tale plate', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '比利宾锚会自动生成斯拉夫花边框、洋葱顶建筑与民族服饰勇士；非俄罗斯题材需声明主体文化背景' },
      { term: 'Russian folk woodblock lubok print', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加民间木版画的文字题记横带倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat heraldic daylight',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, tonal depth from local color only',
      rim: 'none',
      atmosphere: 'clean folkloric daylight',
      contrastRatio: 'flat field, contour-to-fill contrast carries hierarchy',
      promptLine: 'flat heraldic daylight without shadows, local color only',
    },
    feelLexicon: [
      { feel: '民族志庄重', channel: 'composition', promptPhrase: 'ethnographic costume and architecture detail staged frontally like a pageant', avoidWords: ['sketchy', 'casual doodle'] },
      { feel: '刺绣秩序', channel: 'composition', promptPhrase: 'ornamental patterned border framing the scene like embroidered cloth', avoidWords: ['borderless', 'full-bleed'] },
      { feel: '木版端正', channel: 'color', promptPhrase: 'firm black contour enclosing flat folk red, fir green, ochre gold and river blue', avoidWords: ['gradient', 'neon'] },
    ],
    negativeDiscipline: [
      { avoid: 'watercolor bleeding outside contours', insteadSay: 'flat fills locked precisely inside firm black ink contour', severity: 'hard' },
      { avoid: 'borderless full-bleed composition', insteadSay: 'ornamental patterned border enclosing the scene', severity: 'hard' },
      { avoid: 'gradient shading', insteadSay: 'flat heraldic local color with no shadows', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：纹样花边框必在、黑轮廓锁色、红绿金蓝端正四色、无投影无渐变。同章节同批生成并冻结参数；花边框纹样在首图定型后逐字描述复用；修改声明 change only the scene inside the border, keep the frame and contour discipline unchanged。',
    design: `# DESIGN：比利宾花边神话（il-bilibin-folklore）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一页被绣花边框裱起来的童话——黑线勾出的森林与勇士，颜色像民间木版画一样端正。
- 来源考证：伊凡·比利宾（Ivan Bilibin，1876-1942），俄国「艺术世界」派插画家；《美丽的瓦西丽萨》（1899-1902）、《萨尔坦王的故事》（1905）以「黑轮廓锁平涂色 + 民族纹样花边框」确立俄罗斯童话绘本的国家级视觉语法。
- 一句话 DNA：四边纹样花边框内做画，黑轮廓锁住红绿金蓝四色平涂，服饰建筑按民族志精度刻画。
- 温度与性格：中性；庄重、民俗、图腾感。
- 适用：民俗学与人类学、森林生态、斯拉夫科学史、农耕文明、故事结构学；不适用：现代都市题材与需要光影体积的场景。与浮世绘系（ds-ukiyoe 等）划界：Bilibin 受浮世绘影响但为俄式语法——民族花边画框 + 斯拉夫纹样。

## 二、复刻钥匙（三把）

- 钥匙一：民族纹样花边框裱住画面——框是身份证，一切元素不出框。
- 钥匙二：黑轮廓锁平涂的端正四色（红绿金蓝），如刺绣线般饱和但不荧光。
- 钥匙三：民族志精度的服饰与建筑细节，一页一个叙事瞬间。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EFE3C4 | aged cream | 陈纸米底 |
| 主色 | #3E5F8A | river blue | 河蓝冷面 |
| 次色 | #4E6B4F | fir green | 冷杉绿 |
| 强调一 | #B03A2E | folk red | 民俗红主强调 |
| 强调二 | #D9A441 | ochre gold | 赭金次强调 |
| 墨线 | #2B241C | ink black | 黑轮廓锁色 |

- 规律：黑轮廓锁住每块平涂色；四色如刺绣线端正饱和但不荧光；花边框用同色系纹样收束全页。

## 四、光线模型

- 平面民俗日光，无投影无体积，深浅由固有色决定。英文锚点：flat heraldic daylight, no cast shadows, local color only。

## 五、质感与瑕疵参数

- 主纹理：水彩平涂微沉淀 + 版画纸感；颗粒等级 2（subtle woodblock paper grain）。
- 边缘品质：均匀沉稳黑轮廓（略带笔意），色块绝不溢出线外；做旧等级：陈纸米轻度做旧。

## 六、形状与线条

- 均匀黑轮廓线比清线略带笔意；人物服饰与建筑按民族志精度刻画；纹样带（花边、云纹、木刻植物）是构图元素而非装饰赘物。

## 七、材质媒介宣称

- mediumClaim：flat watercolor fills locked by black ink contour with ornamental border on woodblock-like paper。花边 = 刺绣布；森林 = 木刻植物纹。

## 八、构图版式

- 四边纹样花边框内做画；场景如舞台正面展开；地平线高置，人物中景完整站立；一页只讲一个叙事瞬间。

## 九、字体图文

- 标题：思源宋体 Heavy（民俗木版标题感）；正文：楷体 / 思源宋体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Russian fairy-tale picture book plate in the style of Ivan Bilibin, 1900s Vasilisa and Tsar Saltan illustrations, firm black ink contour enclosing flat folk watercolor fills, ornamental patterned border framing the scene like embroidered cloth, palette of aged cream #EFE3C4, ink black #2B241C, folk red #B03A2E, fir green #4E6B4F, ochre gold #D9A441 and river blue #3E5F8A, flat heraldic daylight without shadows, woodland scenery with ethnographic costume detail, subtle woodblock paper grain, solemn storybook majesty"
- 负面短语："no gradient shading, no cast shadows, no photorealism, no loose sketchy lines, no neon colors, no manga style, no 3D render, no borderless full-bleed composition, no watercolor bleeding outside contours, no text, no watermark"
- 色板行："Palette: aged cream #EFE3C4, river blue #3E5F8A, fir green #4E6B4F, folk red #B03A2E, ochre gold #D9A441, ink black #2B241C"
- 冲突禁词：gradient / sketchy / neon / manga / borderless / 3d render。

## 十一、动效人格

- 能量档位：medium；缓动人格：端正锁色派——power3.out 稳落位，纹样匀速描画，无过冲。
- 入场：ent-draw-on（花边框先画出）、ent-slide-fade（人物正面登场）；群组：cho-stagger-list（纹样带逐段亮起）。
- 转场：trn-wipe-mask（沿框内侧换景）；禁忌：满屏硬切、元素出框、投影与渐变动画。

## 十二、验收清单

- [ ] 1. 画面被纹样花边框完整裱住，无满出血构图。
- [ ] 2. 所有色块锁在黑轮廓内，无溢色无渐变。
- [ ] 3. 红绿金蓝四色端正饱和且不荧光。
- [ ] 4. 服饰与建筑细节经得起民族志推敲。
- [ ] 5. 无投影无体积光，深浅全由固有色决定。
- [ ] 6. 眯眼测试：框-场景-人物三层秩序分明。
`,
    builtIn: true,
  },
  {
    id: 'il-leyendecker-cover',
    name: '莱恩德克油彩封面',
    nameEn: 'Leyendecker Painted Cover',
    category: '插画大师',
    description:
      '西装革履的人物像大理石雕像立在奶油色纸面上，每一笔油彩亮得像缎面。凿刻笔触沿形体平行排列，面状高光切在转折上；暖调潇洒，广告黄金年代的雕塑气派。',
    suitableFor: '工业史与广告史、人体工学、材料与织物科学、经济学人物志、体育科学',
    palette: {
      bg: '#F1E6D0',
      primary: '#1F3A5F',
      secondary: '#C99B6F',
      accent: ['#B5342A', '#F7F2E4'],
    },
    fonts: { display: '思源宋体 Bold（杂志报头衬线）', body: '思源黑体 / Noto Sans SC' },
    mood: ['潇洒', '雕塑感', '广告年代', '英雄化'],
    forbidden: [
      '禁止笔触被抹平（外露的凿刻笔触是签名）',
      '禁止满版背景（人物必须孤立在留白里）',
      '禁止高光柔化成渐变（高光是「切面」）',
      '禁止猩红超过一处（红是徽章不是色调）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '雕塑亮相派：power3.out 利落到位后打击停顿（emp-hit-stop）定格，过冲 ≤5%',
      entranceStyle: '自下升起（ent-rise）人物雕塑式登场 + 遮罩揭示（ent-mask-reveal）沿笔触方向擦入',
      transitionStyle: '推移转场（trn-push）如翻过一期封面 + 硬切（trn-hard-cut）配亮相节拍',
      notes: '刻面高光用高亮扫光（emp-highlight-sweep）擦亮一次；一屏一位主角孤立于留白；道具极少而精',
    },
    mediumClaim: 'confident oil paint with chiseled parallel brushwork on canvas-textured cover board',
    texture: {
      heroTexture: '画布纹 + 沿形体平行排列的凿刻干拖笔触',
      secondary: ['面状刻面高光'],
      grainLevel: 1,
      grainPromptWord: 'visible canvas texture, confident chiseled brushwork',
      edgeQuality: '轮廓利落如剪影，内部笔触潇洒外露',
      agingLevel: '1920s 杂志封面平版印刷微颗粒',
    },
    lighting: {
      model: '单一棚拍主光，高光成面状「切」在形体转折上，暗部干净不脏',
      shadow: '暖色干净阴影，无脏黑（clean warm shadows）',
      gradeName: 'studio-key-cream',
    },
    eraArtifacts: ['1920s 杂志封面平版印刷微颗粒'],
    promptKit: {
      styleSuffix:
        'oil-painted golden-age magazine cover in the style of J.C. Leyendecker, 1920s Saturday Evening Post advertising elegance, confident chiseled brushwork with parallel-hatched paint strokes that follow the form, figures posed like carved marble in tailored clothing, cream paper ground #F1E6D0 with deep navy #1F3A5F, warm tan #C99B6F, scarlet accent #B5342A and ivory highlight #F7F2E4, single studio key light producing crisp faceted highlights, hero subject isolated against generous blank ground, subtle canvas texture, heroic commercial poise',
      negativePrompt:
        'no flat vector shapes, no outlines, no anime style, no soft airbrush blending, no muddy shadows, no photorealistic photography, no cluttered background, no pastel washed-out palette, no 3D render, no grunge texture, no text, no watermark',
      paletteLine:
        'Palette: cream paper #F1E6D0, deep navy #1F3A5F, warm tan #C99B6F, scarlet #B5342A, ivory highlight #F7F2E4',
      bannedWords: ['flat vector', 'outline', 'airbrush', 'anime', 'pastel', 'grunge'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F1E6D0',
        '--primary': '#1F3A5F',
        '--secondary': '#C99B6F',
        '--accent': '#B5342A',
        '--accent-2': '#F7F2E4',
        '--ink': '#2A2118',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '潇洒而雕塑，像缎面油彩浇铸的一尊广告年代大理石像',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'heroic commercial poise, generous blank ground isolating a sculpted hero',
    },
    temperature: {
      axis: 'warm',
      register: 'gilded-warm',
      kelvinHint: '',
      promptWords: 'cream paper warmth with deep navy and ivory studio polish',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'oil paint on canvas board',
      imperfection: 'visible dry-drag chiseled strokes, 1920s lithograph micro grain',
      promptWords: 'visible canvas texture, confident chiseled brushwork with faceted satin highlights',
    },
    referenceAnchors: [
      { term: 'J.C. Leyendecker magazine cover oil painting', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '莱恩德克锚会自动给主体穿上西装衬衫并英雄化修长比例；非人物或非服装主体需声明对象本体与比例写实' },
      { term: '1920s Saturday Evening Post cover art', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入杂志报头排版与封面价格角标倾向' },
    ],
    lightingScript: {
      keySource: 'single studio key light',
      direction: 'high side, slightly above the subject',
      quality: 'hard',
      fillAndShadow: 'clean warm shadows, no muddy darks',
      rim: 'ivory faceted highlights cut on form turns instead of rim glow',
      atmosphere: 'clean studio air',
      contrastRatio: 'medium-high 4:1 with crisp highlight planes',
      promptLine: 'single studio key light producing crisp faceted highlights, clean warm shadows',
    },
    feelLexicon: [
      { feel: '雕塑亮相', channel: 'composition', promptPhrase: 'hero subject posed like carved marble, isolated against generous blank ground', avoidWords: ['cluttered background', 'busy'] },
      { feel: '缎面潇洒', channel: 'surface', promptPhrase: 'parallel-hatched paint strokes following the form with satin sheen', avoidWords: ['airbrush', 'smooth blending'] },
      { feel: '徽章点红', channel: 'color', promptPhrase: 'one scarlet #B5342A accent like a badge on tailored clothing', avoidWords: ['red wash', 'rainbow'] },
    ],
    negativeDiscipline: [
      { avoid: 'soft airbrush blending', insteadSay: 'confident chiseled brushwork with visible parallel strokes', severity: 'hard' },
      { avoid: 'cluttered background', insteadSay: 'hero subject isolated against generous cream blank ground', severity: 'hard' },
      { avoid: 'muddy shadows', insteadSay: 'clean warm shadows keeping color luminous', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：cream #F1E6D0 留白底、沿形体平行凿刻笔触、面状刻面高光、猩红只一处。同章节同批生成并冻结参数；跨图以首张验收图作风格参考并声明 keep the chiseled brushwork and faceted highlights, change only the subject。',
    design: `# DESIGN：莱恩德克油彩封面（il-leyendecker-cover）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一位西装革履的人物像大理石雕像一样立在奶油色纸面上，每一笔油彩都亮得像缎面。
- 来源考证：J.C. 莱恩德克（J.C. Leyendecker，1874-1951），美国商业插画黄金时代之王；1899-1943 年为《周六晚邮报》绘制 322 张封面，Arrow 衬衫广告「箭领男」（1905-1930s）定义美式广告油画。Norman Rockwell 自认其继承者。
- 一句话 DNA：凿刻般的平行笔触沿形体排列、面状刻面高光、人物孤立于奶油留白——雕塑化的广告油画。
- 温度与性格：暖；潇洒、雕塑感、广告黄金年代。
- 适用：工业史与广告史、人体工学、材料与织物科学、经济学人物志、体育科学；不适用：需要扁平矢量或松弛手绘感的题材。

## 二、复刻钥匙（三把）

- 钥匙一：沿形体方向的平行凿刻笔触——笔触外露如排线，绝不抹平。
- 钥匙二：奶油留白底 + 藏青象牙大对比的孤立人物（杂志封面基因）。
- 钥匙三：面状刻面高光「切」在形体转折上，绝不柔化成渐变。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F1E6D0 | cream paper | 奶油纸大留白 |
| 主色 | #1F3A5F | deep navy | 藏青服装 |
| 次色 | #C99B6F | warm tan | 暖棕肤色 |
| 强调一 | #B5342A | scarlet | 猩红一处（领带/徽章） |
| 强调二 | #F7F2E4 | ivory highlight | 象牙刻面高光 |
| 深线 | #2A2118 | ebony brown | 深乌木褐暗部 |

- 规律：大面积奶油底托出人物；藏青与象牙大对比；猩红只出现一处；高光呈刻面状排列而非柔和过渡。

## 四、光线模型

- 单一棚拍主光，高光成面状切在形体转折上，暗部干净不脏。英文锚点：single studio key light, crisp faceted plane highlights, clean warm shadows。

## 五、质感与瑕疵参数

- 主纹理：画布纹 + 凿刻干拖笔触；颗粒等级 1（visible canvas texture, confident chiseled brushwork）。
- 边缘品质：轮廓利落如剪影，内部笔触潇洒外露；做旧等级：1920s 平版印刷微颗粒。

## 六、形状与线条

- 无勾线，形由凿刻式油画笔触直接塑造；笔触沿形体方向平行排列如排线；人物比例修长英雄化。

## 七、材质媒介宣称

- mediumClaim：confident oil paint with chiseled parallel brushwork on canvas-textured cover board。缎面 = 长直刻笔；呢料 = 短促干拖；金属 = 刻面高光条。

## 八、构图版式

- 人物主体孤立于大片留白纸底；姿态取动作最优雅的一瞬；视线略仰拍增强雕塑感；配景道具极少而精。

## 九、字体图文

- 标题：思源宋体 Bold（杂志报头衬线）；正文：思源黑体 / Noto Sans SC。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "oil-painted golden-age magazine cover in the style of J.C. Leyendecker, 1920s Saturday Evening Post advertising elegance, confident chiseled brushwork with parallel-hatched paint strokes that follow the form, figures posed like carved marble in tailored clothing, cream paper ground #F1E6D0 with deep navy #1F3A5F, warm tan #C99B6F, scarlet accent #B5342A and ivory highlight #F7F2E4, single studio key light producing crisp faceted highlights, hero subject isolated against generous blank ground, subtle canvas texture, heroic commercial poise"
- 负面短语："no flat vector shapes, no outlines, no anime style, no soft airbrush blending, no muddy shadows, no photorealistic photography, no cluttered background, no pastel washed-out palette, no 3D render, no grunge texture, no text, no watermark"
- 色板行："Palette: cream paper #F1E6D0, deep navy #1F3A5F, warm tan #C99B6F, scarlet #B5342A, ivory highlight #F7F2E4"
- 冲突禁词：flat vector / outline / airbrush / anime / pastel / grunge。

## 十一、动效人格

- 能量档位：medium；缓动人格：雕塑亮相派——power3.out 利落到位后定格，过冲 ≤5%。
- 入场：ent-rise（雕塑式登场）、ent-mask-reveal（沿笔触方向擦入）；强调：emp-hit-stop（亮相定格）、emp-highlight-sweep（刻面高光擦亮一次）。
- 转场：trn-push（翻过一期封面）、trn-hard-cut（亮相节拍）；禁忌：果冻弹跳、柔焦叠化滥用、满屏粒子。

## 十二、验收清单

- [ ] 1. 人物孤立于奶油色大留白，无满版背景。
- [ ] 2. 笔触沿形体平行排列且清晰外露，无抹平的柔和过渡。
- [ ] 3. 高光呈面状刻面，无柔化渐变高光。
- [ ] 4. 猩红至多出现一处（领带/徽章级面积）。
- [ ] 5. 暗部干净偏暖，无脏黑。
- [ ] 6. 眯眼测试：人物剪影利落如雕塑，藏青与象牙对比成立。
`,
    builtIn: true,
  },
  {
    id: 'il-mary-blair-color',
    name: '布莱尔色块乐园',
    nameEn: 'Mary Blair Color Play',
    category: '插画大师',
    description:
      '一个孩子气的剪纸剧场：粉撞青、橙撞蓝的高饱和色块无线并置，颜色大胆得不讲道理却漂亮得让人想住进去。暖调天真、有音乐感——色彩即情绪的世纪中叶宣言。',
    suitableFor: '色彩科学、情绪心理学、世界文化巡礼、城市规划童话版、音乐与节奏',
    palette: {
      bg: '#145C63',
      primary: '#F2668B',
      secondary: '#E9C46A',
      accent: ['#F28C28', '#9AD4D6'],
    },
    fonts: { display: '站酷快乐体 / 思源黑体 Heavy（童趣几何）', body: '思源黑体 / MiSans' },
    mood: ['天真', '大胆', '音乐感', '欢愉'],
    forbidden: [
      '禁止描边线条（形由色块相接界定）',
      '禁止色彩写实（天可以是粉的，树可以是蓝的——色服从情绪）',
      '禁止均匀密度（必须有音乐性的疏密节拍）',
      '禁止脏灰过渡色（色块之间干脆利落）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '音乐节拍派：power2.out 轻快落位带 ≤10% 小过冲，一切运动踩节拍点',
      entranceStyle: '弹性放大（ent-pop-scale）色块逐拍弹出 + 方向滑入（ent-slide-fade）纸片舞台推入，群组按列表错峰（cho-stagger-list）如乐句',
      transitionStyle: '图形变形（trn-shape-morph）色块连续变形换景 + 色彩继承（trn-color-carry）统治色接力，禁写实叠化',
      notes: '一屏一个统治色的情绪编排；重复元素（一排窗、一串旗）必须错峰摆动；黑色节拍点用重音脉冲（emp-accent-pulse）',
    },
    mediumClaim: 'bold matte gouache color blocks with crisp cut-paper edges on board',
    texture: {
      heroTexture: '天鹅绒般的水粉哑光面 + 剪纸般干脆的色块边缘',
      secondary: ['纸板微纹（subtle board grain）'],
      grainLevel: 1,
      grainPromptWord: 'velvety matte gouache texture, subtle board grain',
      edgeQuality: '剪纸式干脆直边，无描边无羽化',
      agingLevel: '无（世纪中叶概念板的崭新感）',
    },
    lighting: {
      model: '无物理光源，「光」由色块明度编排暗示；夜景=深底亮窗，晴天=高明度并置',
      shadow: '无投影（flat poster light, emotional color logic）',
      gradeName: 'emotional-color-logic',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'mid-century modern concept art in the style of Mary Blair, 1950s Disney color styling and It\u0027s a Small World whimsy, childlike geometric figures and stage-flat scenery built from bold gouache color blocks, emotional color logic over realism, deep teal ground #145C63 with coral pink #F2668B, tangerine #F28C28, mustard #E9C46A, pale aqua #9AD4D6 and charcoal #26221E accents, flat poster light with no cast shadows, playful asymmetric staging with big-shape rhythm, velvety matte gouache texture, joyful naive sophistication',
      negativePrompt:
        'no outlines, no realistic proportions, no gradient shading, no cast shadows, no photorealism, no muted gray palette, no 3D render, no cluttered detail, no anime style, no dark horror mood, no text, no watermark',
      paletteLine:
        'Palette: deep teal #145C63, coral pink #F2668B, tangerine #F28C28, mustard #E9C46A, pale aqua #9AD4D6, charcoal #26221E',
      bannedWords: ['outline', 'realistic', 'gradient', 'muted', 'gray', 'horror'],
    },
    rendering: {
      cssVars: {
        '--bg': '#145C63',
        '--primary': '#F2668B',
        '--secondary': '#E9C46A',
        '--accent': '#F28C28',
        '--accent-2': '#9AD4D6',
        '--ink': '#26221E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '天真而大胆，像一座会唱歌的剪纸色块乐园',
      priceFeel: '',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'joyful naive sophistication, playful asymmetric staging with big-shape rhythm',
    },
    temperature: {
      axis: 'warm',
      register: 'candy-warm',
      kelvinHint: '',
      promptWords: 'deep teal stage warmed by coral pink, tangerine and mustard blocks',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'velvety gouache board',
      imperfection: 'none: crisp cut-paper edges over subtle board grain',
      promptWords: 'velvety matte gouache texture, crisp cut-paper edges',
    },
    referenceAnchors: [
      { term: 'Mary Blair concept art', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '布莱尔锚会拖入小小世界式排队小人、串旗与游乐园母题，非乐园题材需声明场景主体' },
      { term: 'mid-century modern gouache styling', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会追加细高塔与纸片房子等世纪中叶置景倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat poster light, color logic replaces lighting',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, night told by dark ground with bright windows',
      rim: 'none',
      atmosphere: 'clean stage air',
      contrastRatio: 'value contrast between adjacent color blocks carries form',
      promptLine: 'flat poster light with no cast shadows, emotional color logic instead of physical lighting',
    },
    feelLexicon: [
      { feel: '色即情绪', channel: 'color', promptPhrase: 'emotional color logic, one dominating hue per scene with supporting harmony blocks', avoidWords: ['realistic color', 'muted gray'] },
      { feel: '音乐节奏', channel: 'composition', promptPhrase: 'big-shape rhythm of repeated windows and flags, dense and empty passages alternating', avoidWords: ['uniform density'] },
      { feel: '童趣剪纸', channel: 'composition', promptPhrase: 'childlike geometric figures and stage-flat scenery with crisp cut edges', avoidWords: ['outlines', 'realistic proportions'] },
    ],
    negativeDiscipline: [
      { avoid: 'outlines', insteadSay: 'shapes defined by bold color-block adjacency and value steps', severity: 'hard' },
      { avoid: 'realistic color logic', insteadSay: 'emotional color choices, pink skies and blue trees welcome', severity: 'hard' },
      { avoid: 'muddy transition colors', insteadSay: 'clean crisp boundaries between saturated gouache blocks', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：一屏一个统治色、无描边色块、几何童趣剪纸造型、炭黑只做节拍点。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the color-block language and one-dominant-hue discipline, change only the subject。',
    design: `# DESIGN：布莱尔色块乐园（il-mary-blair-color）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一个孩子气的剪纸剧场，颜色大胆得不讲道理却漂亮得让人想住进去。
- 来源考证：玛丽·布莱尔（Mary Blair，1911-1978），迪士尼《灰姑娘》（1950）《爱丽丝梦游仙境》（1951）《小飞侠》（1953）色彩总设计，1964 年世博会「小小世界」立面与内景总设计师；世纪中叶「色彩即情绪」的最高代言人。
- 一句话 DNA：高饱和色块无线并置（粉撞青、橙撞蓝），靠明度差分形；一屏一个统治色，其余色块是和声。
- 温度与性格：暖；天真、大胆、音乐感。
- 适用：色彩科学、情绪心理学、世界文化巡礼、城市规划童话版、音乐与节奏；不适用：需要写实光影或阴郁气质的题材。与 ds-harper-nature 划界：Harper 是几何化野生动物丝网，本条是情绪化色块置景。

## 二、复刻钥匙（三把）

- 钥匙一：高饱和色块无线并置——粉青橙的胆量，靠明度差而非轮廓分形。
- 钥匙二：几何童趣剪纸造型（三角裙、圆头、纸片房子），比例夸张服务情绪。
- 钥匙三：一屏一统治色的情绪编排，黑色极少量做节拍点。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #145C63 | deep teal | 深湖青大底 |
| 主色 | #F2668B | coral pink | 珊瑚粉主角 |
| 次色 | #E9C46A | mustard | 芥末黄和声 |
| 强调一 | #F28C28 | tangerine | 橘子橙暖点 |
| 强调二 | #9AD4D6 | pale aqua | 浅水青冷点 |
| 节拍 | #26221E | charcoal | 炭黑极少量 |

- 规律：高饱和色块直接并置；一屏一个统治色；无脏灰过渡色。

## 四、光线模型

- 无物理光源，「光」由色块明度编排暗示：夜景 = 深底亮窗，晴天 = 高明度并置。英文锚点：flat poster light, emotional color logic instead of physical lighting, no cast shadows。

## 五、质感与瑕疵参数

- 主纹理：天鹅绒水粉哑光 + 剪纸干脆边缘；颗粒等级 1（velvety matte gouache texture, subtle board grain）。
- 边缘品质：剪纸式干脆直边，无描边无羽化；做旧等级：无。

## 六、形状与线条

- 无轮廓线，几何化童趣造型；形状边缘干脆如剪纸；比例夸张服务情绪（细高塔、宽矮门）。

## 七、材质媒介宣称

- mediumClaim：bold matte gouache color blocks with crisp cut-paper edges on board。窗 = 亮色小矩形；树 = 任何情绪需要的颜色。

## 八、构图版式

- 舞台平面置景，非对称但节奏均衡；大形套小形的音乐性重复（一排窗、一串旗）；地平线极高或极低；密与空交替如乐句。

## 九、字体图文

- 标题：站酷快乐体 / 思源黑体 Heavy（童趣几何）；正文：思源黑体 / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "mid-century modern concept art in the style of Mary Blair, 1950s Disney color styling and It's a Small World whimsy, childlike geometric figures and stage-flat scenery built from bold gouache color blocks, emotional color logic over realism, deep teal ground #145C63 with coral pink #F2668B, tangerine #F28C28, mustard #E9C46A, pale aqua #9AD4D6 and charcoal #26221E accents, flat poster light with no cast shadows, playful asymmetric staging with big-shape rhythm, velvety matte gouache texture, joyful naive sophistication"
- 负面短语："no outlines, no realistic proportions, no gradient shading, no cast shadows, no photorealism, no muted gray palette, no 3D render, no cluttered detail, no anime style, no dark horror mood, no text, no watermark"
- 色板行："Palette: deep teal #145C63, coral pink #F2668B, tangerine #F28C28, mustard #E9C46A, pale aqua #9AD4D6, charcoal #26221E"
- 冲突禁词：outline / realistic / gradient / muted / gray / horror。

## 十一、动效人格

- 能量档位：medium；缓动人格：音乐节拍派——power2.out 轻快落位带小过冲（≤10%），一切运动踩节拍点。
- 入场：ent-pop-scale（色块逐拍弹出）、ent-slide-fade（纸片舞台推入）；群组：cho-stagger-list（乐句式错峰）；强调：emp-accent-pulse（黑色节拍点）。
- 转场：trn-shape-morph（色块连续变形）、trn-color-carry（统治色接力）；禁忌：写实叠化、匀速漂移、同帧齐动。

## 十二、验收清单

- [ ] 1. 一屏有明确统治色，其余色块为和声。
- [ ] 2. 无描边：形状全部由色块相接界定。
- [ ] 3. 粉/青/橙高饱和并置成立且不脏。
- [ ] 4. 造型几何童趣，比例夸张有情绪理由。
- [ ] 5. 无投影无渐变，密与空有音乐节拍。
- [ ] 6. 眯眼测试：大形节奏清晰，重复元素成乐句。
`,
    builtIn: true,
  },
  {
    id: 'il-eyvind-earle-tapestry',
    name: '厄尔挂毯森林',
    nameEn: 'Eyvind Earle Tapestry Forest',
    category: '插画大师',
    description:
      '一片被精确修剪过的哥特森林：每棵树都是垂直的教堂，每片草叶都排着队发光。硬边平涂、珠宝绿系、暗部一律偏紫，低角度金光扫出长影——冷调仪式感的静穆世界。',
    suitableFor: '森林生态学、时间与年轮、光合作用、建筑与自然结构、中世纪科学史',
    palette: {
      bg: '#E8D9A8',
      primary: '#1E3D2B',
      secondary: '#4C7A4A',
      accent: ['#4A3E63', '#2E6E6A'],
    },
    fonts: { display: '思源宋体 SemiBold（哥特细密画气质）', body: '思源黑体 Light / MiSans' },
    mood: ['仪式感', '精密', '静穆', '垂直'],
    forbidden: [
      '禁止柔边与虚化（硬边是宗教）',
      '禁止暗部用黑（一律偏紫偏蓝）',
      '禁止植物随机生长（细节必须图案化排队）',
      '禁止打破垂直性（横向元素只做节拍不做主导）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '仪式挂毯派：power2.inOut 缓慢横移与垂直显现，零弹性零抖动',
      entranceStyle: '遮罩揭示（ent-mask-reveal）树干自下而上垂直显现 + 视差分层（cho-parallax-layers)近黑-中绿-远蓝紫-天金四层推远',
      transitionStyle: '世界横移（trn-world-pan）如展开挂毯 + 遮挡擦除（trn-occlusion-wipe）前景巨树扫过换景',
      notes: '长影随光缓慢延伸用描边生长（ent-draw-on）思想；镜头缓推（cam-push-in）体会细节排队；禁手持晃动',
    },
    mediumClaim: 'immaculate hard-edge flat painting with serigraph-clean color fields',
    texture: {
      heroTexture: '丝网版画般洁净的硬边平涂色域',
      secondary: ['层层堆叠的图案化枝叶（crisp stacked foliage patterns）'],
      grainLevel: 0,
      grainPromptWord: 'serigraph-clean color fields, no grain',
      edgeQuality: '硬边无羽化，剪影边缘如刀切',
      agingLevel: '无（丝网版画的洁净）',
    },
    lighting: {
      model: '低角度金色侧光横扫，投影为硬边长影形状——影子本身是图形元素',
      shadow: '硬边长影做水平节拍，暗部偏紫不偏黑',
      gradeName: 'raking-gold-jewel',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        '1959 Sleeping Beauty background painting in the style of Eyvind Earle, medieval tapestry meets mid-century hard-edge modernism, vertical gothic trees with squared crowns, every leaf and grass blade rendered as crisp stacked pattern, jewel palette of pale gold sky #E8D9A8, deep forest green #1E3D2B, leaf green #4C7A4A, violet shadow #4A3E63 and teal #2E6E6A over near-black green #14201A, raking golden light casting long hard-edged shadow shapes, strong verticality with layered theatrical depth, immaculate flat rendering, ceremonial stillness',
      negativePrompt:
        'no soft blurry edges, no loose painterly brushwork, no photorealism, no atmospheric haze blur, no warm orange cast, no 3D render, no chaotic organic randomness, no pastel washed palette, no black shadows, no text, no watermark',
      paletteLine:
        'Palette: pale gold sky #E8D9A8, deep forest green #1E3D2B, leaf green #4C7A4A, violet shadow #4A3E63, teal #2E6E6A, near-black green #14201A',
      bannedWords: ['blurry', 'painterly', 'haze', 'chaotic', 'pastel', 'black shadow'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E8D9A8',
        '--primary': '#1E3D2B',
        '--secondary': '#4C7A4A',
        '--accent': '#4A3E63',
        '--accent-2': '#2E6E6A',
        '--ink': '#14201A',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '精密而静穆，像一片被修剪成教堂的哥特挂毯森林',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'ceremonial stillness, immaculate hard-edge order, layered theatrical depth',
    },
    temperature: {
      axis: 'cool',
      register: 'jeweled-cool',
      kelvinHint: '',
      promptWords: 'jewel greens and violet shadows under a pale gold sky',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'serigraph-clean paint film',
      imperfection: 'none: immaculate flat rendering',
      promptWords: 'immaculate hard-edge flat rendering, serigraph-clean color fields',
    },
    referenceAnchors: [
      { term: 'Eyvind Earle background painting', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '厄尔锚会把一切植物排成图案化行列并竖起垂直树干柱廊，非森林题材需声明场景结构' },
      { term: 'medieval millefleur tapestry', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会追加满铺小花地毯式背景与织物边饰倾向' },
    ],
    lightingScript: {
      keySource: 'low golden sun raking across the scene',
      direction: 'low side, near horizontal',
      quality: 'hard',
      fillAndShadow: 'long hard-edged shadow shapes used as graphic elements, darks lean violet never black',
      rim: 'thin gold edge light on treetops',
      atmosphere: 'crystalline still air, no haze blur',
      contrastRatio: 'high 6:1 between sunlit gold and violet shade',
      promptLine: 'raking golden light casting long hard-edged shadow shapes, violet shadows instead of black',
    },
    feelLexicon: [
      { feel: '仪式静穆', channel: 'composition', promptPhrase: 'vertical gothic trees with squared crowns standing like cathedral columns', avoidWords: ['chaotic organic randomness'] },
      { feel: '挂毯织线', channel: 'surface', promptPhrase: 'every leaf and grass blade rendered as crisp stacked pattern', avoidWords: ['loose painterly brushwork'] },
      { feel: '剪影纵深', channel: 'composition', promptPhrase: 'layered silhouette depth from near-black green to distant blue-violet against pale gold sky', avoidWords: ['atmospheric haze blur'] },
    ],
    negativeDiscipline: [
      { avoid: 'soft blurry edges', insteadSay: 'immaculate hard-edge shapes with crisp boundaries', severity: 'hard' },
      { avoid: 'black shadows', insteadSay: 'violet and blue-leaning shadow tones', severity: 'hard' },
      { avoid: 'random organic scatter', insteadSay: 'foliage details stacked in orderly repeated patterns', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：垂直树干柱廊、方冠、硬边无羽化、暗部偏紫、淡金天光低角侧扫。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the hard-edge verticality and violet shadow rule, change only the subject。',
    design: `# DESIGN：厄尔挂毯森林（il-eyvind-earle-tapestry）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一片被精确修剪过的哥特森林——每棵树都是垂直的教堂，每片草叶都排着队发光。
- 来源考证：艾文·厄尔（Eyvind Earle，1916-2000），迪士尼《睡美人》（1959）背景美术与整体风格设计者，将中世纪挂毯、哥特细密画与硬边现代主义结合；离开迪士尼后以丝网版画延续该语法数十年。
- 一句话 DNA：垂直哥特树干如柱廊、植物细节图案化排队、暗部一律偏紫、低角度金光扫出硬边长影。
- 温度与性格：冷；仪式感、精密、静穆。
- 适用：森林生态学、时间与年轮、光合作用、建筑与自然结构、中世纪科学史；不适用：松弛手绘或雾气朦胧的题材。与 ds-harper-nature 划界：Harper 是几何化野生动物，本条是哥特垂直挂毯式背景画。

## 二、复刻钥匙（三把）

- 钥匙一：垂直哥特树干 + 方冠的柱廊式森林，强烈垂直性统摄构图。
- 钥匙二：珠宝绿系 + 紫影 + 淡金天的分层剪影纵深（近黑-中绿-远蓝紫-天金）。
- 钥匙三：图案化重复的植物细节与硬边长影——影子本身是图形元素。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #E8D9A8 | pale gold sky | 淡金天光 |
| 主色 | #1E3D2B | deep forest green | 深林绿主体 |
| 次色 | #4C7A4A | leaf green | 叶绿中景 |
| 强调一 | #4A3E63 | violet shadow | 紫罗兰影 |
| 强调二 | #2E6E6A | teal | 蓝松石 |
| 深部 | #14201A | near-black green | 近黑绿前景 |

- 规律：珠宝色系在淡金天光下分层；暗部一律偏紫不偏黑；同一形体内做窄幅明度阶梯（挂毯织线感）。

## 四、光线模型

- 低角度金色侧光横扫，投影为硬边长影形状。英文锚点：raking golden light, long hard-edged shadow shapes as graphic elements。

## 五、质感与瑕疵参数

- 主纹理：丝网版画般洁净的硬边平涂；颗粒等级 0（serigraph-clean color fields, no grain）。
- 边缘品质：硬边无羽化，剪影如刀切；做旧等级：无。

## 六、形状与线条

- 树冠方正、树干垂直如柱廊；植物细节图案化重复（一排排草叶、一层层枝）；前景常有巨大剪影树干做画框。

## 七、材质媒介宣称

- mediumClaim：immaculate hard-edge flat painting with serigraph-clean color fields。织线感 = 同形体内窄幅明度阶梯；远景 = 蓝紫剪影层。

## 八、构图版式

- 垂直分割主导（树干如柱）；纵深靠层层剪影推远；地面投影线做水平节拍；人物小而精致如挂毯织入。

## 九、字体图文

- 标题：思源宋体 SemiBold（哥特细密画气质）；正文：思源黑体 Light / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "1959 Sleeping Beauty background painting in the style of Eyvind Earle, medieval tapestry meets mid-century hard-edge modernism, vertical gothic trees with squared crowns, every leaf and grass blade rendered as crisp stacked pattern, jewel palette of pale gold sky #E8D9A8, deep forest green #1E3D2B, leaf green #4C7A4A, violet shadow #4A3E63 and teal #2E6E6A over near-black green #14201A, raking golden light casting long hard-edged shadow shapes, strong verticality with layered theatrical depth, immaculate flat rendering, ceremonial stillness"
- 负面短语："no soft blurry edges, no loose painterly brushwork, no photorealism, no atmospheric haze blur, no warm orange cast, no 3D render, no chaotic organic randomness, no pastel washed palette, no black shadows, no text, no watermark"
- 色板行："Palette: pale gold sky #E8D9A8, deep forest green #1E3D2B, leaf green #4C7A4A, violet shadow #4A3E63, teal #2E6E6A, near-black green #14201A"
- 冲突禁词：blurry / painterly / haze / chaotic / pastel / black shadow。

## 十一、动效人格

- 能量档位：calm；缓动人格：仪式挂毯派——power2.inOut 缓慢横移与垂直显现，零弹性零抖动。
- 入场：ent-mask-reveal（树干自下而上显现）；群组：cho-parallax-layers（四层剪影推远）；镜头：cam-push-in（缓推看细节排队）。
- 转场：trn-world-pan（展开挂毯）、trn-occlusion-wipe（前景巨树扫过）；禁忌：手持晃动、柔焦虚化、弹跳。

## 十二、验收清单

- [ ] 1. 垂直性统摄：树干如柱、树冠方正。
- [ ] 2. 暗部全部偏紫偏蓝，无纯黑阴影。
- [ ] 3. 植物细节图案化排队，无随机涂抹。
- [ ] 4. 投影为硬边长影形状且参与构图。
- [ ] 5. 全部硬边无羽化无雾气。
- [ ] 6. 眯眼测试：近黑-中绿-远蓝紫-天金四层纵深清晰。
`,
    builtIn: true,
  },
  {
    id: 'il-steinberg-line',
    name: '斯坦伯格一根线',
    nameEn: 'Steinberg Single-Line Wit',
    category: '插画大师',
    description:
      '一根钢笔线在白纸上散步，走着走着变成了地图、人群和一个哲学问题。九成留白、一成官僚趣味的印章红与水彩蓝；中性机智，线知道自己是线的知识分子幽默。',
    suitableFor: '认知偏差、地理与心理距离、逻辑学悖论、语言学、统计的主观性',
    palette: {
      bg: '#F8F5EE',
      primary: '#1C1A17',
      secondary: '#D8C49A',
      accent: ['#C0392B', '#7FA8C9'],
    },
    fonts: { display: '思源宋体（打字机/证书衬线气质）', body: '思源黑体 / Noto Sans SC（批注用手写体）' },
    mood: ['机智', '自指', '知识分子', '留白'],
    forbidden: [
      '禁止把线加粗成马克笔（细钢笔线的神经质是本体）',
      '禁止大面积填色（色只许盖章式点缀）',
      '禁止无观念的装饰画（每张画必须藏一个「想法」）',
      '禁止透视写实（透视服从心理距离）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '一笔到底派：power1.inOut 匀中带顿的手绘描画节奏，线走到哪画面活到哪',
      entranceStyle: '描边生长（ent-draw-on）唯一主角——一根线连续画出一切，印章用弹性放大（ent-pop-scale）盖下',
      transitionStyle: '图形匹配（trn-graphic-match）线变成下一物 + 元素继承（trn-match-carry），线永不断',
      notes: '整场动画理想态是一根线不断笔；箭头标签用下划线描画（emp-underline-draw）；禁多物同动，一次只让线做一件事',
    },
    mediumClaim: 'clean nib pen line on paper with rubber-stamp and watercolor-dab accents',
    texture: {
      heroTexture: '纸面微纹 + 墨线干湿变化',
      secondary: ['橡皮章红印油', '一笔淡水彩'],
      grainLevel: 1,
      grainPromptWord: 'faint paper tooth, clean nib pen line',
      edgeQuality: '细钢笔线粗细几乎均匀但转折充满性格',
      agingLevel: '无（当期杂志页的干净）',
    },
    lighting: {
      model: '无光照模型，纸的白就是全部的光',
      shadow: '无阴影概念',
      gradeName: 'paper-white-is-light',
    },
    eraArtifacts: ['假官方元素：印章、签名花体、证书边框'],
    promptKit: {
      styleSuffix:
        'conceptual pen drawing in the style of Saul Steinberg, New Yorker cover wit, a single confident nib line that becomes maps, crowds and ideas, self-aware line art where the drawing comments on itself, warm white paper #F8F5EE with india ink #1C1A17, rubber-stamp red #C0392B, pale watercolor blue #7FA8C9 and kraft tan #D8C49A touches, no lighting just the white of the page, vast negative space with tiny precise figures, official-looking fake stamps and flourished signatures, dry intellectual humor, hand-drawn philosophical diagram feel',
      negativePrompt:
        'no filled color blocks, no shading, no photorealism, no thick marker lines, no cartoon exaggeration, no 3D render, no gradients, no busy backgrounds, no anime style, no comic panels, no text, no watermark',
      paletteLine:
        'Palette: warm white #F8F5EE, india ink #1C1A17, rubber-stamp red #C0392B, pale watercolor blue #7FA8C9, kraft tan #D8C49A',
      bannedWords: ['filled', 'shading', 'marker', 'gradient', 'busy', 'comic panel'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F8F5EE',
        '--primary': '#1C1A17',
        '--secondary': '#D8C49A',
        '--accent': '#C0392B',
        '--accent-2': '#7FA8C9',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '机智而自指，像一根在白纸上散步成哲学问题的钢笔线',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'vast negative space with tiny precise figures, dry intellectual wit',
    },
    temperature: {
      axis: 'neutral',
      register: 'paper-neutral',
      kelvinHint: '',
      promptWords: 'warm white paper ground with india ink austerity',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth writing paper',
      imperfection: 'dry-wet variation along the single nib line',
      promptWords: 'clean nib pen line on paper, faint paper tooth',
    },
    referenceAnchors: [
      { term: 'Saul Steinberg conceptual pen drawing', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '斯坦伯格锚会自动往画面塞假印章、花体签名与自指玩笑（线画出画家自己），严肃图解需声明 no fake stamps' },
      { term: 'mid-century New Yorker cover drawing', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入杂志刊头排版与都市天际线倾向' },
    ],
    lightingScript: {
      keySource: 'none: the white of the page is the light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shading at all, hierarchy from line density and placement',
      rim: 'none',
      atmosphere: 'bare paper air',
      contrastRatio: 'ink-on-paper maximum, everything else empty',
      promptLine: 'no lighting model, the white of the page is the light',
    },
    feelLexicon: [
      { feel: '观念游戏', channel: 'composition', promptPhrase: 'a single confident nib line that becomes maps, crowds and ideas', avoidWords: ['decorative filler'] },
      { feel: '官僚趣味', channel: 'color', promptPhrase: 'rubber-stamp red and pale watercolor blue dabs like official seals', avoidWords: ['filled color blocks'] },
      { feel: '心理透视', channel: 'composition', promptPhrase: 'subjective perspective where important things loom larger regardless of distance', avoidWords: ['realistic perspective'] },
    ],
    negativeDiscipline: [
      { avoid: 'thick marker lines', insteadSay: 'one thin nervous nib pen line of nearly even weight', severity: 'hard' },
      { avoid: 'large filled color blocks', insteadSay: 'color only as stamp-like dabs under one tenth of the page', severity: 'hard' },
      { avoid: 'shading and gradients', insteadSay: 'pure line art on bare white paper', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：一根细钢笔线、九成留白、色只做印章式点缀、每图必藏一个观念。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the single-line economy and stamp-color discipline, change only the idea。',
    design: `# DESIGN：斯坦伯格一根线（il-steinberg-line）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一根钢笔线在白纸上散步，走着走着变成了地图、人群和一个哲学问题。
- 来源考证：索尔·斯坦伯格（Saul Steinberg，1914-1999），罗马尼亚裔《纽约客》传奇，1941 年起供稿近 90 张封面与上千内页；《第九大道看世界》（1976）是杂志史被模仿最多的封面。自称「把绘画写出来的作家」，让一根线自我指涉。
- 一句话 DNA：一根连续细钢笔线的自指游戏——九成留白 + 一成官僚趣味色，透视服从心理距离。
- 温度与性格：中性；机智、自指、知识分子。
- 适用：认知偏差、地理与心理距离、逻辑学悖论、语言学、统计的主观性；不适用：需要浓烈色彩或情绪煽动的题材。与 whiteboard-sketch 划界：那是马克笔白板课堂，本条是观念钢笔线——线知道自己是线。

## 二、复刻钥匙（三把）

- 钥匙一：一根连续细钢笔线的自指游戏（画家画出自己、线变成词）。
- 钥匙二：九成留白 + 一成官僚趣味色——印章红、水彩蓝、牛皮纸褐合计不过一成。
- 钥匙三：主观透视的观念地图（第九大道式的心理距离压缩）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F8F5EE | warm white | 暖白纸 |
| 主色 | #1C1A17 | india ink | 印度墨线 |
| 次色 | #D8C49A | kraft tan | 牛皮纸褐贴纸 |
| 强调一 | #C0392B | rubber-stamp red | 印章红 |
| 强调二 | #7FA8C9 | pale watercolor blue | 一笔淡水彩蓝 |
| 辅助 | #9C948A | lead gray | 铅灰 |

- 规律：纸白 + 墨线是全部主食；色彩只以「盖章/贴纸/一笔水彩」的官僚趣味出现，面积合计不过一成。

## 四、光线模型

- 无光照模型，纸的白就是全部的光。英文锚点：no lighting model, the white of the page is the light。

## 五、质感与瑕疵参数

- 主纹理：纸面微纹 + 墨线干湿变化；颗粒等级 1（faint paper tooth）。
- 边缘品质：细钢笔线粗细几乎均匀但转折充满性格；做旧等级：无。

## 六、形状与线条

- 一根连续的细钢笔线；图形常玩自指；假官方元素（印章、签名花体、证书边框）是词汇库；说明性箭头与标签是构图元素。

## 七、材质媒介宣称

- mediumClaim：clean nib pen line on paper with rubber-stamp and watercolor-dab accents。政府 = 印章；情绪 = 花体签名；数据 = 手绘图表。

## 八、构图版式

- 巨大留白 + 微小精确的人物；地平线一条线拉通；透视随观念改变；一图必须藏一个想法。

## 九、字体图文

- 标题：思源宋体（打字机/证书衬线气质）；批注：手写体；正文：思源黑体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "conceptual pen drawing in the style of Saul Steinberg, New Yorker cover wit, a single confident nib line that becomes maps, crowds and ideas, self-aware line art where the drawing comments on itself, warm white paper #F8F5EE with india ink #1C1A17, rubber-stamp red #C0392B, pale watercolor blue #7FA8C9 and kraft tan #D8C49A touches, no lighting just the white of the page, vast negative space with tiny precise figures, official-looking fake stamps and flourished signatures, dry intellectual humor, hand-drawn philosophical diagram feel"
- 负面短语："no filled color blocks, no shading, no photorealism, no thick marker lines, no cartoon exaggeration, no 3D render, no gradients, no busy backgrounds, no anime style, no comic panels, no text, no watermark"
- 色板行："Palette: warm white #F8F5EE, india ink #1C1A17, rubber-stamp red #C0392B, pale watercolor blue #7FA8C9, kraft tan #D8C49A"
- 冲突禁词：filled / shading / marker / gradient / busy / comic panel。

## 十一、动效人格

- 能量档位：medium；缓动人格：一笔到底派——power1.inOut 匀中带顿的手绘描画节奏。
- 入场：ent-draw-on（唯一主角：线连续画出一切）、ent-pop-scale（印章盖下）；强调：emp-underline-draw（箭头标签描画）。
- 转场：trn-graphic-match（线变成下一物）、trn-match-carry（元素继承）——理想态是一根线全场不断笔。
- 禁忌：多物同动、填色动画、镜头炫技——一次只让线做一件事。

## 十二、验收清单

- [ ] 1. 留白 ≥70%，人物微小而精确。
- [ ] 2. 线为细钢笔线，粗细近均匀、转折有性格。
- [ ] 3. 色彩总面积 ≤10%，且只以印章/贴纸/一笔水彩形态出现。
- [ ] 4. 画面藏有一个可被说出的「想法」。
- [ ] 5. 透视服从心理距离而非写实。
- [ ] 6. 眯眼测试：一根线的轨迹依然可读。
`,
    builtIn: true,
  },
  {
    id: 'il-scarry-busytown',
    name: '斯凯瑞忙忙城',
    nameEn: 'Scarry Busytown Atlas',
    category: '绘本传统',
    description:
      '一整页热闹的动物小镇：每辆车每根香蕉都贴着名字标签，几十个小叙事同时进行，看十分钟也看不完。暖褐轮廓锁住干净固有色，暖调勤劳、密集而亲切。',
    suitableFor: '城市系统与基础设施、职业与分工、供应链、机械原理入门、交通工程',
    palette: {
      bg: '#FBF6E8',
      primary: '#F2C230',
      secondary: '#4E86C6',
      accent: ['#D94F30', '#6FA85C'],
    },
    fonts: { display: '圆体 / 思源黑体 Bold（标签卡片感）', body: '思源黑体 / 圆体（标签用小号卡片字）' },
    mood: ['勤劳', '密集', '亲切', '百科'],
    forbidden: [
      '禁止统一透视（散点地图是身份证）',
      '禁止画面留白过多（密集的善意才是斯凯瑞）',
      '禁止机器结构瞎画（卡通化但机械逻辑必须成立）',
      '禁止黑色轮廓（一律暖褐）',
      '避免直接复刻 Lowly Worm 等具体角色 IP（借语法不借角色）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '忙碌市民派：power2.out 轻快小步，人人都在赶路但没有人慌张',
      entranceStyle: '方向滑入（ent-slide-fade）车辆沿道路开入 + 列表错峰（cho-stagger-list）小叙事逐个苏醒，标签用弹性放大（ent-pop-scale）贴上',
      transitionStyle: '世界横移（trn-world-pan）沿道路推进换区 + 缩放穿越（trn-zoom-through）从全镇扎进一个岗位',
      notes: '多个小循环动画同屏各自运转（amb-float-drift 思想）但错峰；镜头横摇（cam-pan）沿河流道路做动线；标签跟随物件',
    },
    mediumClaim: 'clean watercolor fills inside warm brown outline with crisp label captions',
    texture: {
      heroTexture: '水彩平涂微纹理，物件干净固有色',
      secondary: ['标签卡片（crisp label captions）'],
      grainLevel: 1,
      grainPromptWord: 'light paper texture, clean watercolor fills',
      edgeQuality: '2-3px 暖褐轮廓线圆润干净',
      agingLevel: '1960s 金色书系印刷的温和色调',
    },
    lighting: {
      model: '平面绘本日光，无投影，深浅靠固有色',
      shadow: '无投影（flat storybook daylight, local colors only）',
      gradeName: 'storybook-daylight',
    },
    eraArtifacts: ['1960s 金色书系印刷色'],
    promptKit: {
      styleSuffix:
        'busy children\u0027s encyclopedia spread in the style of Richard Scarry, 1960s Busytown Golden Book, cheerful animal citizens operating machines and vehicles drawn in warm brown outline, every object labeled with small caption tags, dozens of simultaneous mini-stories across one page, flat bright colors on cream paper #FBF6E8 with brown line #3B2F23, apple red #D94F30, school-bus yellow #F2C230, sky blue #4E86C6 and leaf green #6FA85C, flat storybook daylight, scattered map-like composition without single perspective, clean watercolor fills, industrious cozy delight',
      negativePrompt:
        'no single-point perspective, no cast shadows, no gradient shading, no photorealism, no dark moody palette, no empty minimalist layout, no 3D render, no scary predators, no gray dead colors, no anime style, no text, no watermark',
      paletteLine:
        'Palette: cream paper #FBF6E8, school-bus yellow #F2C230, sky blue #4E86C6, apple red #D94F30, leaf green #6FA85C, warm brown line #3B2F23',
      bannedWords: ['perspective', 'shadow', 'moody', 'minimalist', 'scary', 'gray'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FBF6E8',
        '--primary': '#F2C230',
        '--secondary': '#4E86C6',
        '--accent': '#D94F30',
        '--accent-2': '#6FA85C',
        '--ink': '#3B2F23',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '勤劳而密集，像一页看十分钟也看不完的动物小镇地图',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'dense layered composition, industrious cozy delight, dozens of simultaneous mini-stories',
    },
    temperature: {
      axis: 'warm',
      register: 'storybook-warm',
      kelvinHint: '',
      promptWords: 'cream paper daylight with clean apple red, bus yellow and sky blue',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clean watercolor on book paper',
      imperfection: 'light paper texture inside flat fills',
      promptWords: 'clean watercolor fills inside warm brown outline, light paper texture',
    },
    referenceAnchors: [
      { term: 'Richard Scarry encyclopedia spread', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '斯凯瑞锚会自动把角色全部变成拟人动物并给万物贴标签，写实人类题材需声明角色设定；避免复刻 Lowly Worm 等具体 IP 角色' },
      { term: '1960s Golden Book children illustration', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入金色书脊边框与课本式版式倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat storybook daylight',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, local colors only',
      rim: 'none',
      atmosphere: 'bright clean page air',
      contrastRatio: 'flat field, brown outline carries all separation',
      promptLine: 'flat storybook daylight, no cast shadows, local colors only',
    },
    feelLexicon: [
      { feel: '万物标注', channel: 'composition', promptPhrase: 'every object labeled with small caption tags beside it', avoidWords: ['empty minimalist layout'] },
      { feel: '各司其职', channel: 'composition', promptPhrase: 'cheerful animal citizens operating believable machines and vehicles', avoidWords: ['scary predators', 'idle scenery'] },
      { feel: '散点地图', channel: 'composition', promptPhrase: 'scattered map-like layout without single perspective, roads guiding the eye', avoidWords: ['single-point perspective'] },
    ],
    negativeDiscipline: [
      { avoid: 'single-point perspective', insteadSay: 'scattered map-like composition where every corner tells a story', severity: 'hard' },
      { avoid: 'black outlines', insteadSay: 'warm brown #3B2F23 outlines around every object', severity: 'hard' },
      { avoid: 'empty minimalist layout', insteadSay: 'densely populated page packed with labeled mini-stories', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：奶油白底、暖褐轮廓、干净固有色、散点地图构图、标签系统。同章节同批生成并冻结参数；主角动物在首图定型后逐字描述复用；修改声明 change only the scene, keep the brown outline and labeling system unchanged。',
    design: `# DESIGN：斯凯瑞忙忙城（il-scarry-busytown）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一整页热闹的动物小镇，每辆车每根香蕉都贴着名字标签，看十分钟也看不完。
- 来源考证：理查德·斯凯瑞（Richard Scarry，1919-1994），金色书系（Golden Books）巨匠；《人们整天都在做什么？》（1968）《忙忙碌碌镇》系列构建「动物市民 + 万物标注」的百科绘本宇宙，全球销量超一亿册。
- 一句话 DNA：动物市民各司其职的散点小叙事 + 万物标注的标签系统 + 暖褐轮廓锁干净固有色的白底世界。
- 温度与性格：暖；勤劳、密集、亲切。
- 适用：城市系统与基础设施、职业与分工、供应链、机械原理入门、交通工程；不适用：抒情留白或黑暗题材。与 ds-cutaway-view 划界：那是工程剖面语法，本条是卡通百科地图，剖切只是偶发趣味。

## 二、复刻钥匙（三把）

- 钥匙一：动物市民各司其职的散点小叙事——几十个故事同页进行。
- 钥匙二：万物标注的标签系统，每个物件旁留标签位。
- 钥匙三：暖褐轮廓 + 干净固有色的白底世界，无环境色污染。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #FBF6E8 | cream paper | 奶油纸白底 |
| 主色 | #F2C230 | school-bus yellow | 校车黄 |
| 次色 | #4E86C6 | sky blue | 晴空蓝 |
| 强调一 | #D94F30 | apple red | 苹果红 |
| 强调二 | #6FA85C | leaf green | 叶绿 |
| 轮廓 | #3B2F23 | warm brown | 暖褐线 |

- 规律：白底上物件散布，每件物品一个干净固有色 + 褐色轮廓；红黄蓝绿轮转不抢戏。

## 四、光线模型

- 平面绘本日光，无投影，深浅靠固有色。英文锚点：flat storybook daylight, no cast shadows, local colors only。

## 五、质感与瑕疵参数

- 主纹理：水彩平涂微纹理；颗粒等级 1（light paper texture）。
- 边缘品质：2-3px 暖褐轮廓圆润干净；做旧等级：1960s 印刷温和色调。

## 六、形状与线条

- 动物拟人圆胖、车辆机器略卡通化但结构可信（轮子会转、管道相连）；万物皆可切开展示内部。

## 七、材质媒介宣称

- mediumClaim：clean watercolor fills inside warm brown outline with crisp label captions。职业 = 制服与工具；系统 = 相连的管道与道路。

## 八、构图版式

- 散点地图式构图无统一透视，几十个小叙事同时进行；道路/河流做视线动线；页缘永远还有下一个笑话。

## 九、字体图文

- 标题：圆体 / 思源黑体 Bold（标签卡片感）；标签：小号卡片字。图内默认 no text，标签由渲染层叠加，避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "busy children's encyclopedia spread in the style of Richard Scarry, 1960s Busytown Golden Book, cheerful animal citizens operating machines and vehicles drawn in warm brown outline, every object labeled with small caption tags, dozens of simultaneous mini-stories across one page, flat bright colors on cream paper #FBF6E8 with brown line #3B2F23, apple red #D94F30, school-bus yellow #F2C230, sky blue #4E86C6 and leaf green #6FA85C, flat storybook daylight, scattered map-like composition without single perspective, clean watercolor fills, industrious cozy delight"
- 负面短语："no single-point perspective, no cast shadows, no gradient shading, no photorealism, no dark moody palette, no empty minimalist layout, no 3D render, no scary predators, no gray dead colors, no anime style, no text, no watermark"
- 色板行："Palette: cream paper #FBF6E8, school-bus yellow #F2C230, sky blue #4E86C6, apple red #D94F30, leaf green #6FA85C, warm brown line #3B2F23"
- 冲突禁词：perspective / shadow / moody / minimalist / scary / gray。

## 十一、动效人格

- 能量档位：medium；缓动人格：忙碌市民派——power2.out 轻快小步，人人赶路无人慌张。
- 入场：ent-slide-fade（车辆沿路开入）、ent-pop-scale（标签贴上）；群组：cho-stagger-list（小叙事逐个苏醒）。
- 转场：trn-world-pan（沿道路推进换区）、trn-zoom-through（从全镇扎进一个岗位）；镜头：cam-pan（沿河流道路横摇）。
- 禁忌：统一透视推拉、全屏齐动、黑色描边元素。

## 十二、验收清单

- [ ] 1. 散点地图构图，无单点透视。
- [ ] 2. 轮廓全部为暖褐色，无黑线。
- [ ] 3. 每个重要物件旁有标签位。
- [ ] 4. 机器结构经得起「这零件连哪」的追问。
- [ ] 5. 画面密度高但每个小叙事可独立阅读。
- [ ] 6. 眯眼测试：红黄蓝绿轮转均衡，无灰死色。
`,
    builtIn: true,
  },
  {
    id: 'il-seuss-wobble',
    name: '苏斯歪歪世界',
    nameEn: 'Seussian Wobble World',
    category: '绘本传统',
    description:
      '所有楼都在跳舞，所有楼梯都通向不可能，一只古怪生物正一本正经地看着你。抖动墨线 + 限色错版印刷，纸白大量呼吸；暖调荒诞、弹性十足的正经胡闹。',
    suitableFor: '环保寓言、概率与悖论、语言与韵律、发明创造史、儿童逻辑启蒙',
    palette: {
      bg: '#F6EFDC',
      primary: '#2E8C83',
      secondary: '#E0A93E',
      accent: ['#D8472B', '#E38FAE'],
    },
    fonts: { display: '站酷快乐体（歪斜童趣）', body: '思源黑体 / 圆体' },
    mood: ['荒诞', '弹性', '天真', '韵律'],
    forbidden: [
      '禁止出现真正的直线与水平地面（歪是世界观）',
      '禁止色彩超过三种主色（限色印刷是身份）',
      '禁止把荒诞画成恐怖（荒诞必须天真）',
      '禁止满版上色（纸白要大量呼吸）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '橡皮世界派：elastic.out 弹性变形，建筑会呼吸楼梯会摇摆，过冲 15-20% 也不怕',
      entranceStyle: '弹性放大（ent-pop-scale）生物蹦出 + 涂抹入场（ent-smear-in）曲线建筑甩入，塔楼用自下升起（ent-rise）摇晃长高',
      transitionStyle: '图形变形（trn-shape-morph）楼梯扭成下一景 + 甩镜（trn-whip-pan）沿 S 形曲线轨道甩过',
      notes: '一切静物挂微幅呼吸（amb-breathing）——房子也是活的；抖动感靠 2-3 帧一换的 boil 线；节奏踩韵文重音',
    },
    mediumClaim: 'wobbly hand-drawn ink line with limited flat printing inks slightly off-register',
    texture: {
      heroTexture: '纸纹 + 干笔排线阴影',
      secondary: ['限色油墨不精确填线的错版呼吸感'],
      grainLevel: 1,
      grainPromptWord: 'scribbled hatch shading, limited flat printing inks slightly off-register',
      edgeQuality: '抖动手绘墨线，没有一条真正的直线',
      agingLevel: '1950s 限色印刷书页',
    },
    lighting: {
      model: '平面限色，偶用排线表示暗部，无光源逻辑',
      shadow: '排线阴影，无投影体系',
      gradeName: 'limited-ink-flat',
    },
    eraArtifacts: ['限色印刷错版（色不精确填满线内）', '干笔排线阴影'],
    promptKit: {
      styleSuffix:
        'mid-century picture book page in the style of Dr. Seuss, wobbly hand-drawn ink line with looping curves, impossible tilted architecture and tufted fantastical plants, limited flat printing inks that never quite fill the line, cream paper #F6EFDC, ink black #22201C, red-orange #D8472B, turquoise #2E8C83, mustard #E0A93E and pink #E38FAE, flat color with scribbled hatch shading, sparse vignette composition floating on white, everything slightly melted and gravity-defying, playful absurd logic',
      negativePrompt:
        'no straight ruler lines, no realistic architecture, no full-bleed painted backgrounds, no gradient shading, no photorealism, no 3D render, no gritty texture, no muted gray palette, no anime style, no symmetrical stability, no text, no watermark',
      paletteLine:
        'Palette: cream paper #F6EFDC, turquoise #2E8C83, mustard #E0A93E, red-orange #D8472B, pink #E38FAE, ink black #22201C',
      bannedWords: ['straight', 'realistic', 'symmetrical', 'gritty', 'muted', 'full-bleed'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F6EFDC',
        '--primary': '#2E8C83',
        '--secondary': '#E0A93E',
        '--accent': '#D8472B',
        '--accent-2': '#E38FAE',
        '--ink': '#22201C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '荒诞而天真，像所有楼都在跳舞的一页正经胡闹',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'playful absurd logic, sparse vignette floating on white, gravity-defying whimsy',
    },
    temperature: {
      axis: 'warm',
      register: 'mischief-warm',
      kelvinHint: '',
      promptWords: 'cream paper ground with red-orange and turquoise limited inks',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'limited-ink print paper',
      imperfection: 'inks slightly off-register, never quite filling the line',
      promptWords: 'wobbly hand-drawn ink line, limited flat printing inks slightly off-register',
    },
    referenceAnchors: [
      { term: 'Dr. Seuss picture book page', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '苏斯锚会自动长出羽簇状奇幻植物与高塔叠罗汉建筑，写实结构题材需声明对象保真；避免复刻戴帽子的猫等具体 IP 角色' },
      { term: 'mid-century limited-ink children book printing', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '会追加限色印刷的错版呼吸与纸白外露' },
    ],
    lightingScript: {
      keySource: 'none: flat limited-ink color',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'loose scribbled hatch shading only, no light source logic',
      rim: 'none',
      atmosphere: 'bare paper air',
      contrastRatio: 'ink-on-cream flat, hatch density hints shadow',
      promptLine: 'flat limited-ink color with scribbled hatch shading, no light source logic',
    },
    feelLexicon: [
      { feel: '反重力自洽', channel: 'composition', promptPhrase: 'impossible tilted architecture that leans and balances with confident absurd logic', avoidWords: ['straight ruler lines', 'realistic architecture'] },
      { feel: '限色错版', channel: 'color', promptPhrase: 'ink black with red-orange and turquoise, colors never quite filling the line', avoidWords: ['full-bleed painted background'] },
      { feel: '正经胡闹', channel: 'combo', promptPhrase: 'a deadpan fantastical creature presiding over wobbly curving structures', avoidWords: ['horror', 'grim mood'] },
    ],
    negativeDiscipline: [
      { avoid: 'straight ruler lines', insteadSay: 'wobbly hand-drawn curves everywhere, even floors tilt', severity: 'hard' },
      { avoid: 'more than three main ink colors', insteadSay: 'limited palette of black line plus red-orange and turquoise', severity: 'hard' },
      { avoid: 'full-page paint coverage', insteadSay: 'sparse vignette floating on generous cream paper white', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：抖线曲线造型、限色三主色、错版不填满、悬浮小品构图。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the wobbly line and limited-ink discipline, change only the contraption。',
    design: `# DESIGN：苏斯歪歪世界（il-seuss-wobble）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：所有楼都在跳舞，所有楼梯都通向不可能，一只古怪生物正一本正经地看着你。
- 来源考证：苏斯博士（Dr. Seuss / Theodor Geisel，1904-1991），《戴帽子的猫》（1957）《绿鸡蛋和火腿》（1960）《绒毛树》（1971）确立「歪斜曲线建筑 + 限色印刷」的荒诞语法，是美国识字教育史上影响最大的绘本作者。
- 一句话 DNA：抖线曲线建筑的反重力自洽 + 黑线红橙绿松石的限色错版 + 悬浮在纸白上的小品构图。
- 温度与性格：暖；荒诞、弹性、正经的胡闹。
- 适用：环保寓言（绒毛树基因）、概率与悖论、语言与韵律、发明创造史、儿童逻辑启蒙；不适用：需要稳重秩序或写实结构的题材。

## 二、复刻钥匙（三把）

- 钥匙一：抖线曲线建筑的反重力自洽——倾斜悬挑违反重力但结构自圆其说。
- 钥匙二：黑线 + 红橙 + 绿松石的限色错版，色不精确填满线内。
- 钥匙三：悬浮在纸白上的小品构图，垂直方向夸张拉伸。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F6EFDC | cream paper | 奶油纸底大量外露 |
| 主色 | #2E8C83 | turquoise | 绿松石冷面 |
| 次色 | #E0A93E | mustard | 芥末黄 |
| 强调一 | #D8472B | red-orange | 红橙主强调 |
| 强调二 | #E38FAE | pink | 雾粉次强调 |
| 墨线 | #22201C | ink black | 抖动墨线 |

- 规律：一版一两色的限色印刷感；黑线 + 红橙 + 绿松石是经典组合；一页至多三种主色。

## 四、光线模型

- 平面限色，偶用排线表示暗部，无光源逻辑。英文锚点：flat limited-ink color, loose hatch shading, no light source logic。

## 五、质感与瑕疵参数

- 主纹理：纸纹 + 干笔排线阴影；颗粒等级 1（scribbled hatch shading）。
- 边缘品质：抖动手绘墨线，没有一条真正的直线；做旧等级：1950s 限色印刷书页，错版呼吸感。

## 六、形状与线条

- 建筑倾斜悬挑违反重力但自洽；生物毛发用成簇羽状笔触；曲线永远比直线多；视线沿 S 形曲线轨道走。

## 七、材质媒介宣称

- mediumClaim：wobbly hand-drawn ink line with limited flat printing inks slightly off-register。楼梯 = 通向不可能的曲线；植物 = 成簇绒毛。

## 八、构图版式

- 小品式悬浮构图（主体漂在纸白上）；垂直方向夸张拉伸（高塔、长梯、叠罗汉）；一页一个荒诞命题。

## 九、字体图文

- 标题：站酷快乐体（歪斜童趣）；正文：思源黑体 / 圆体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "mid-century picture book page in the style of Dr. Seuss, wobbly hand-drawn ink line with looping curves, impossible tilted architecture and tufted fantastical plants, limited flat printing inks that never quite fill the line, cream paper #F6EFDC, ink black #22201C, red-orange #D8472B, turquoise #2E8C83, mustard #E0A93E and pink #E38FAE, flat color with scribbled hatch shading, sparse vignette composition floating on white, everything slightly melted and gravity-defying, playful absurd logic"
- 负面短语："no straight ruler lines, no realistic architecture, no full-bleed painted backgrounds, no gradient shading, no photorealism, no 3D render, no gritty texture, no muted gray palette, no anime style, no symmetrical stability, no text, no watermark"
- 色板行："Palette: cream paper #F6EFDC, turquoise #2E8C83, mustard #E0A93E, red-orange #D8472B, pink #E38FAE, ink black #22201C"
- 冲突禁词：straight / realistic / symmetrical / gritty / muted / full-bleed。

## 十一、动效人格

- 能量档位：high；缓动人格：橡皮世界派——elastic.out 弹性变形，过冲 15-20%。
- 入场：ent-pop-scale（生物蹦出）、ent-smear-in（曲线建筑甩入）、ent-rise（塔楼摇晃长高）；环境：amb-breathing（房子也是活的）。
- 转场：trn-shape-morph（楼梯扭成下一景）、trn-whip-pan（沿 S 形轨道甩过）；禁忌：直线位移、静止画面超过 2 秒、恐怖化变形。

## 十二、验收清单

- [ ] 1. 画面中找不到一条真正的直线与水平地面。
- [ ] 2. 主色不超过三种（黑线外）。
- [ ] 3. 色块与墨线有错版呼吸感，非精确填色。
- [ ] 4. 纸白外露面积 ≥40%。
- [ ] 5. 建筑违反重力但结构自洽、天真不恐怖。
- [ ] 6. 眯眼测试：主体悬浮小品清晰，S 形视线轨道成立。
`,
    builtIn: true,
  },
  {
    id: 'il-sasek-travel',
    name: '萨塞克旅行绘本',
    nameEn: 'Sasek Travel Reportage',
    category: '绘本传统',
    description:
      '一页优雅的城市明信片：灰调建筑群里，游客的红帽子和出租车的黄色在眨眼。蜡笔颗粒叠在海报平面上，地标歪得幽默却认得出来；中性都会气质的观察家幽默。',
    suitableFor: '城市地理、建筑史、交通系统、人口与文化比较、旅行中的科学',
    palette: {
      bg: '#EFE9D8',
      primary: '#6E7F8D',
      secondary: '#B9A98C',
      accent: ['#C73E33', '#E8B33C'],
    },
    fonts: { display: '思源宋体 Medium（欧式海报衬线）', body: '思源黑体 / MiSans' },
    mood: ['都会', '幽默', '观察家', '优雅'],
    forbidden: [
      '禁止城市底色鲜艳化（灰调优雅是身份，鲜色只给点睛两三处）',
      '禁止地标画得认不出来（歪但必须准）',
      '禁止删掉人群小剪影（人是比例尺与幽默感）',
      '禁止美式卡通化（这是欧洲海报血统）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '明信片翻页派：power3.out 优雅落位，人群小剪影碎步错峰，无夸张弹性',
      entranceStyle: '方向滑入（ent-slide-fade）建筑如布景推入 + 列表错峰（cho-stagger-list）人群与车流逐批入画',
      transitionStyle: '推移转场（trn-push)如翻过一张明信片 + 世界横移（trn-world-pan）沿街景平移换地标',
      notes: '游客红与出租黄用重音脉冲（emp-accent-pulse）眨眼式点睛；镜头横摇（cam-pan）做城市漫步；铅笔起稿线可在入场时一闪而过（ent-draw-on）',
    },
    mediumClaim: 'textured crayon and gouache detail over flat poster shapes with visible pencil construction lines',
    texture: {
      heroTexture: '蜡笔颗粒 + 水粉平涂的海报面',
      secondary: ['可见铅笔起稿线', '世纪中叶印刷颗粒'],
      grainLevel: 2,
      grainPromptWord: 'textured crayon grain, mid-century print grain, visible pencil construction lines',
      edgeQuality: '海报式平面剪影边缘，细节层带蜡笔毛边',
      agingLevel: '1950s-60s 旅行画册印刷感',
    },
    lighting: {
      model: '欧洲阴天平光，无投影；氛围靠灰调层次而非光影',
      shadow: '无投影（overcast European daylight, tonal gray layering）',
      gradeName: 'overcast-postcard-gray',
    },
    eraArtifacts: ['世纪中叶印刷颗粒', '可见铅笔起稿线'],
    promptKit: {
      styleSuffix:
        'mid-century travel picture book plate in the style of Miroslav Sasek, 1959 This Is Paris reportage charm, flat poster shapes with textured crayon and gouache detail, witty observed city scenes with landmark architecture drawn slightly askew yet accurate, gray-toned urban ground of paper cream #EFE9D8, charcoal #33302B and zinc blue-gray #6E7F8D lifted by tourist red #C73E33 and taxi yellow #E8B33C, overcast European daylight, postcard-flat staging with patterned crowds and signage, visible pencil construction lines, urbane humorous elegance',
      negativePrompt:
        'no photorealism, no saturated full-color palette, no 3D render, no fantasy elements, no heavy black outlines, no gradient sky, no anime style, no empty abstract minimalism, no night neon scenes, no text, no watermark',
      paletteLine:
        'Palette: paper cream #EFE9D8, zinc blue-gray #6E7F8D, limestone tan #B9A98C, tourist red #C73E33, taxi yellow #E8B33C, charcoal #33302B',
      bannedWords: ['saturated', 'fantasy', 'neon', 'heavy outline', 'gradient sky', 'cartoon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE9D8',
        '--primary': '#6E7F8D',
        '--secondary': '#B9A98C',
        '--accent': '#C73E33',
        '--accent-2': '#E8B33C',
        '--ink': '#33302B',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '都会而幽默，像一张灰调优雅里眨着红黄眼睛的城市明信片',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'urbane observed elegance, postcard-flat staging, witty crowd patterns',
    },
    temperature: {
      axis: 'neutral',
      register: 'overcast-urbane',
      kelvinHint: '',
      promptWords: 'gray-toned European daylight lifted by tourist red and taxi yellow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'crayon over gouache poster board',
      imperfection: 'visible pencil construction lines, mid-century print grain',
      promptWords: 'textured crayon and gouache detail over flat poster shapes, visible pencil construction lines',
    },
    referenceAnchors: [
      { term: 'Miroslav Sasek travel picture book plate', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '萨塞克锚会自动拖入巴黎式地标（铁塔、双层巴士）与游客小人群，非城市题材需声明场景' },
      { term: 'mid-century European travel poster', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会追加航空公司标语带与手绘美术字倾向' },
    ],
    lightingScript: {
      keySource: 'none: overcast European daylight',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, atmosphere from tonal gray layering',
      rim: 'none',
      atmosphere: 'soft overcast city air',
      contrastRatio: 'low 2:1 gray family with two bright accents',
      promptLine: 'overcast European daylight, flat poster light, tonal gray layering',
    },
    feelLexicon: [
      { feel: '观察家幽默', channel: 'composition', promptPhrase: 'landmark architecture drawn slightly askew yet accurate, patterned crowds as scale and wit', avoidWords: ['fantasy elements', 'cartoon exaggeration'] },
      { feel: '灰调优雅', channel: 'color', promptPhrase: 'elegant gray-family city tones of zinc blue and limestone', avoidWords: ['saturated full-color'] },
      { feel: '游客点睛', channel: 'color', promptPhrase: 'tourist red #C73E33 and taxi yellow #E8B33C winking from the gray city', avoidWords: ['rainbow palette'] },
    ],
    negativeDiscipline: [
      { avoid: 'saturated full-color city', insteadSay: 'gray-toned urban ground with only two or three bright tourist accents', severity: 'hard' },
      { avoid: 'unrecognizable landmarks', insteadSay: 'landmark drawn askew but instantly identifiable', severity: 'hard' },
      { avoid: 'heavy black outlines', insteadSay: 'poster-flat shapes with textured crayon detail on top', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：灰调城市家族色、两三处红黄点睛、蜡笔颗粒叠海报平面、图案化人群。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the gray elegance and accent quota, change only the landmark。',
    design: `# DESIGN：萨塞克旅行绘本（il-sasek-travel）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一页优雅的城市明信片——灰调的建筑群里，游客的红帽子和出租车的黄色在眨眼。
- 来源考证：米罗斯拉夫·萨塞克（Miroslav Šašek，1916-1980），捷克裔旅行绘本开山者；"This is..." 系列 18 卷（《这是巴黎》1959 至《这是澳大利亚》1970）以世纪中叶现代主义海报语言画遍世界名城，是地理绘本的世纪标杆。
- 一句话 DNA：灰调城市色 + 两三处游客红/出租黄点睛，蜡笔颗粒叠在海报平面上，地标歪得幽默却考究可辨。
- 温度与性格：中性；都会、幽默、观察家。
- 适用：城市地理、建筑史、交通系统、人口与文化比较、旅行中的科学；不适用：奇幻题材与夜景霓虹。

## 二、复刻钥匙（三把）

- 钥匙一：灰调城市色（灰蓝/灰褐/灰绿家族）+ 两三处游客红/出租黄。
- 钥匙二：蜡笔颗粒叠在海报平面上，可见铅笔起稿线。
- 钥匙三：认得出的地标 + 图案化人群小剪影（人是比例尺与笑点）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EFE9D8 | paper cream | 纸奶油底 |
| 主色 | #6E7F8D | zinc blue-gray | 锌灰蓝城市 |
| 次色 | #B9A98C | limestone tan | 石灰褐建筑 |
| 强调一 | #C73E33 | tourist red | 游客红点睛 |
| 强调二 | #E8B33C | taxi yellow | 出租黄点睛 |
| 深色 | #33302B | charcoal | 炭黑细节 |

- 规律：城市底色永远是优雅的灰调家族；鲜色只给两三处「游客视角」点睛；建筑色忠于材料（石灰岩、锌皮屋顶、红砖）。

## 四、光线模型

- 欧洲阴天平光，无投影；氛围靠灰调层次而非光影。英文锚点：overcast European daylight, flat poster light, tonal gray layering。

## 五、质感与瑕疵参数

- 主纹理：蜡笔颗粒 + 水粉平涂；颗粒等级 2（textured crayon grain, mid-century print grain）。
- 边缘品质：海报平面剪影边缘，细节层带蜡笔毛边；做旧等级：1950s-60s 旅行画册印刷感，可见铅笔起稿线。

## 六、形状与线条

- 海报式平面剪影 + 蜡笔/铅笔质感细节层；建筑略歪带幽默但比例考究（看得出是哪座教堂）；人群图案化为重复小剪影。

## 七、材质媒介宣称

- mediumClaim：textured crayon and gouache detail over flat poster shapes with visible pencil construction lines。屋顶 = 锌灰面；招牌 = 小色块节奏。

## 八、构图版式

- 明信片式正面或 3/4 视角；地标建筑做主角、行人做比例尺与笑点；天空大面积留白或单色；页面像杂志版式一样考究。

## 九、字体图文

- 标题：思源宋体 Medium（欧式海报衬线）；正文：思源黑体 / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "mid-century travel picture book plate in the style of Miroslav Sasek, 1959 This Is Paris reportage charm, flat poster shapes with textured crayon and gouache detail, witty observed city scenes with landmark architecture drawn slightly askew yet accurate, gray-toned urban ground of paper cream #EFE9D8, charcoal #33302B and zinc blue-gray #6E7F8D lifted by tourist red #C73E33 and taxi yellow #E8B33C, overcast European daylight, postcard-flat staging with patterned crowds and signage, visible pencil construction lines, urbane humorous elegance"
- 负面短语："no photorealism, no saturated full-color palette, no 3D render, no fantasy elements, no heavy black outlines, no gradient sky, no anime style, no empty abstract minimalism, no night neon scenes, no text, no watermark"
- 色板行："Palette: paper cream #EFE9D8, zinc blue-gray #6E7F8D, limestone tan #B9A98C, tourist red #C73E33, taxi yellow #E8B33C, charcoal #33302B"
- 冲突禁词：saturated / fantasy / neon / heavy outline / gradient sky / cartoon。

## 十一、动效人格

- 能量档位：medium；缓动人格：明信片翻页派——power3.out 优雅落位，人群碎步错峰。
- 入场：ent-slide-fade（建筑布景推入）、ent-draw-on（铅笔起稿线一闪而过）；群组：cho-stagger-list（人群车流逐批入画）。
- 转场：trn-push（翻明信片）、trn-world-pan（沿街景平移换地标）；强调：emp-accent-pulse（红黄点睛眨眼）；镜头：cam-pan（城市漫步）。
- 禁忌：美式弹跳、夜景霓虹闪烁、满屏快切。

## 十二、验收清单

- [ ] 1. 城市底色为灰调家族，鲜色点睛 ≤3 处。
- [ ] 2. 地标歪但可辨认出具体建筑。
- [ ] 3. 人群小剪影在场且图案化。
- [ ] 4. 蜡笔颗粒与铅笔起稿线可见。
- [ ] 5. 阴天平光无投影，无渐变天空。
- [ ] 6. 眯眼测试：明信片式版面考究，红黄点睛跳出。
`,
    builtIn: true,
  },
  {
    id: 'il-potter-vignette',
    name: '波特田园水彩',
    nameEn: 'Potter Naturalist Vignette',
    category: '绘本传统',
    description:
      '白纸中央一小团椭圆的温柔：一只穿蓝外套的兔子，毛发根根来自写生。透明水彩退晕进白纸，动物穿外套但解剖学从不撒谎；暖调温柔的英式田园博物气。',
    suitableFor: '动植物行为学、真菌与园艺、乡村生态、食物来源、自然观察方法',
    palette: {
      bg: '#F7F3E7',
      primary: '#A97C50',
      secondary: '#8A9A6B',
      accent: ['#AFC6D2', '#D9A08C'],
    },
    fonts: { display: '楷体（英式田园手写感）/ 思源宋体', body: '思源宋体 / 楷体' },
    mood: ['温柔', '博物', '田园', '亲密'],
    forbidden: [
      '禁止满版背景（退晕小品是形制）',
      '禁止解剖失真的卡通化（动物穿衣服但骨骼是真的）',
      '禁止饱和色超过一件人工物',
      '禁止粗轮廓线（形由水彩边界自己界定）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '水彩渗染派：power2.out 柔慢显影，动物动作来自写生的小步与停顿，零夸张',
      entranceStyle: '模糊聚焦（ent-blur-focus）水彩由淡到深显影 + 遮罩揭示（ent-mask-reveal）椭圆小品自中心晕开',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）如翻过一页小开本，节奏轻缓',
      notes: '小动物耳鼻的微动用微幅呼吸（amb-breathing）；一页一个瞬间，禁多主体并行；镜头平视小动物高度缓推（cam-push-in）',
    },
    mediumClaim: 'transparent watercolor over faint graphite on fine cold-press paper',
    texture: {
      heroTexture: '水彩纸纹 + 干笔毛发细节',
      secondary: ['极轻铅笔底线'],
      grainLevel: 1,
      grainPromptWord: 'fine cold-press paper grain, dry-brush fur detail',
      edgeQuality: '无轮廓线，水彩边界自然界定，四周向纸白退晕',
      agingLevel: '1900s 小开本图版的温和纸色',
    },
    lighting: {
      model: '柔和的英国花园阴天光，极浅的暖影',
      shadow: '极浅软影（soft pale shadows）',
      gradeName: 'overcast-garden-tender',
    },
    eraArtifacts: ['1900s 小开本图版温和纸色'],
    promptKit: {
      styleSuffix:
        'classic English picture book vignette in the style of Beatrix Potter, 1902 Peter Rabbit naturalist watercolor, softly rounded animal characters in little garments drawn with scientific respect for anatomy, delicate graphite line under transparent washes, palette of paper white #F7F3E7, soft brown ink #6B5138, fur umber #A97C50, sage green #8A9A6B, pale sky #AFC6D2 and blush terracotta #D9A08C, gentle overcast garden light, oval vignette fading into the white page, fine dry-brush fur detail, tender pastoral intimacy',
      negativePrompt:
        'no bold outlines, no saturated colors, no full-bleed backgrounds, no cartoon exaggeration, no photorealism, no 3D render, no anime style, no dark gothic mood, no hard geometric shapes, no heavy texture, no text, no watermark',
      paletteLine:
        'Palette: paper white #F7F3E7, fur umber #A97C50, sage green #8A9A6B, pale sky #AFC6D2, blush terracotta #D9A08C, soft brown ink #6B5138',
      bannedWords: ['bold outline', 'saturated', 'full-bleed', 'cartoon', 'gothic', 'geometric'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F3E7',
        '--primary': '#A97C50',
        '--secondary': '#8A9A6B',
        '--accent': '#AFC6D2',
        '--accent-2': '#D9A08C',
        '--ink': '#6B5138',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '温柔而博物，像白纸中央一小团解剖学不撒谎的椭圆田园',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'tender pastoral intimacy, oval vignette fading into white, naturalist respect',
    },
    temperature: {
      axis: 'warm',
      register: 'garden-warm',
      kelvinHint: '',
      promptWords: 'gentle English garden warmth in low-saturation natural tones',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'cold-press watercolor paper',
      imperfection: 'faint graphite underdrawing, dry-brush fur strokes',
      promptWords: 'transparent watercolor over faint graphite, fine cold-press paper grain',
    },
    referenceAnchors: [
      { term: 'Beatrix Potter naturalist watercolor', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '波特锚会自动给小动物穿上小外套并布置英式菜园，非动物主体需声明对象；避免复刻彼得兔本体 IP' },
      { term: 'Edwardian picture book vignette', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会追加旧书页边距与手写体图注倾向' },
    ],
    lightingScript: {
      keySource: 'soft overcast garden daylight',
      direction: 'gentle top-front',
      quality: 'soft',
      fillAndShadow: 'soft pale warm shadows, barely there',
      rim: 'none',
      atmosphere: 'fresh garden air',
      contrastRatio: 'low 2:1, subject darkest and edges fading to paper',
      promptLine: 'gentle overcast garden light, soft pale shadows, tender natural tones',
    },
    feelLexicon: [
      { feel: '博物温柔', channel: 'combo', promptPhrase: 'softly rounded animal drawn with scientific respect for anatomy', avoidWords: ['cartoon exaggeration', 'chibi'] },
      { feel: '退晕小品', channel: 'composition', promptPhrase: 'oval vignette dissolving into generous white page', avoidWords: ['full-bleed background'] },
      { feel: '一件亮色', channel: 'color', promptPhrase: 'one small saturated garment against low-saturation nature', avoidWords: ['saturated palette everywhere'] },
    ],
    negativeDiscipline: [
      { avoid: 'bold outlines', insteadSay: 'forms defined by watercolor boundaries over faint graphite', severity: 'hard' },
      { avoid: 'full-bleed backgrounds', insteadSay: 'oval vignette fading into untouched white paper', severity: 'hard' },
      { avoid: 'cartoon anatomy', insteadSay: 'anatomically truthful animals in gentle poses from life sketches', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：椭圆退晕形制、解剖准确动物、低饱和自然色、至多一件人工物亮色。同章节同批生成并冻结参数；主角动物首图定型后逐字复用描述；修改声明 keep the vignette form and naturalist anatomy, change only the scene props。',
    design: `# DESIGN：波特田园水彩（il-potter-vignette）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：白纸中央一小团椭圆的温柔——一只穿蓝外套的兔子，毛发根根来自写生。
- 来源考证：碧雅翠丝·波特（Beatrix Potter，1866-1943），《彼得兔的故事》（1902）开创现代绘本形制；她同时是认真的博物学家，1890 年代的真菌水彩图谱至今被真菌学界引用——动物穿外套但解剖学从不撒谎。
- 一句话 DNA：椭圆退晕小品浮在白纸上，解剖准确的写生动物 + 可辨认物种的植物，低饱和自然色。
- 温度与性格：暖；温柔、博物、英式田园。
- 适用：动植物行为学、真菌与园艺、乡村生态、食物来源、自然观察方法；不适用：都市题材与需要强烈图形感的场景。与 ch-modernist-field-guide 划界：那是几何化图鉴排版，本条是软水彩小品退晕进白纸。

## 二、复刻钥匙（三把）

- 钥匙一：椭圆退晕小品浮在白纸上（vignette 是身份证）。
- 钥匙二：解剖准确的写生动物 + 可辨认物种的植物。
- 钥匙三：低饱和自然色 + 一件小小的人工物亮色（外套、篮子）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F3E7 | paper white | 纸白 |
| 主色 | #A97C50 | fur umber | 皮毛棕 |
| 次色 | #8A9A6B | sage green | 鼠尾草绿 |
| 强调一 | #AFC6D2 | pale sky | 淡空蓝 |
| 强调二 | #D9A08C | blush terracotta | 绯红陶 |
| 底线 | #6B5138 | soft brown ink | 软褐墨 |

- 规律：一切低饱和自然色；主体色最深、背景向纸白退晕；人工物允许一件小小的高饱和。

## 四、光线模型

- 柔和的英国花园阴天光，极浅暖影。英文锚点：gentle overcast garden light, soft pale shadows, tender natural tones。

## 五、质感与瑕疵参数

- 主纹理：水彩纸纹 + 干笔毛发；颗粒等级 1（fine cold-press paper grain, dry-brush fur detail）。
- 边缘品质：无轮廓线，水彩边界自然界定；做旧等级：1900s 小开本图版温和纸色。

## 六、形状与线条

- 极轻铅笔底线 + 透明水彩；动物形体解剖准确、姿态来自写生；植物按物种画得可辨认；无粗轮廓。

## 七、材质媒介宣称

- mediumClaim：transparent watercolor over faint graphite on fine cold-press paper。毛发 = 干笔根根梳出；花园 = 可辨物种的淡彩。

## 八、构图版式

- 椭圆小品退晕进白纸；主体一只、道具两三件；平视小动物的视线高度；一页只讲一个瞬间。

## 九、字体图文

- 标题：楷体（英式田园手写感）/ 思源宋体；正文：思源宋体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "classic English picture book vignette in the style of Beatrix Potter, 1902 Peter Rabbit naturalist watercolor, softly rounded animal characters in little garments drawn with scientific respect for anatomy, delicate graphite line under transparent washes, palette of paper white #F7F3E7, soft brown ink #6B5138, fur umber #A97C50, sage green #8A9A6B, pale sky #AFC6D2 and blush terracotta #D9A08C, gentle overcast garden light, oval vignette fading into the white page, fine dry-brush fur detail, tender pastoral intimacy"
- 负面短语："no bold outlines, no saturated colors, no full-bleed backgrounds, no cartoon exaggeration, no photorealism, no 3D render, no anime style, no dark gothic mood, no hard geometric shapes, no heavy texture, no text, no watermark"
- 色板行："Palette: paper white #F7F3E7, fur umber #A97C50, sage green #8A9A6B, pale sky #AFC6D2, blush terracotta #D9A08C, soft brown ink #6B5138"
- 冲突禁词：bold outline / saturated / full-bleed / cartoon / gothic / geometric。

## 十一、动效人格

- 能量档位：calm；缓动人格：水彩渗染派——power2.out 柔慢显影，动作来自写生的小步与停顿。
- 入场：ent-blur-focus（水彩由淡到深显影）、ent-mask-reveal（椭圆小品自中心晕开）；环境：amb-breathing（耳鼻微动）。
- 转场：trn-defocus-dissolve（翻过一页小开本）；镜头：cam-push-in（平视小动物高度缓推）。
- 禁忌：弹跳卡通动作、满屏换景、快节奏剪辑。

## 十二、验收清单

- [ ] 1. 画面为椭圆退晕小品，背景融进纸白。
- [ ] 2. 动物解剖准确，姿态可信如写生。
- [ ] 3. 高饱和只出现在至多一件人工物上。
- [ ] 4. 无粗轮廓线，形由水彩边界界定。
- [ ] 5. 植物可辨认物种。
- [ ] 6. 眯眼测试：主体一团深色浮于白纸，温柔不刺眼。
`,
    builtIn: true,
  },
  {
    id: 'il-sendak-crosshatch',
    name: '桑达克月夜排线',
    nameEn: 'Sendak Moonlit Crosshatch',
    category: '绘本传统',
    description:
      '月光下的森林长进了卧室，毛茸茸的野兽睁着疲惫的人眼，整页像一场压低声音的狂欢。钢笔交叉排线织在低饱和水粉上，排线密度就是明暗；中性偏暖的野性忧郁。',
    suitableFor: '睡眠与梦境、情绪管理、恐惧心理学、夜行动物、想象力与大脑',
    palette: {
      bg: '#EDE4CB',
      primary: '#7C7B4B',
      secondary: '#7488A0',
      accent: ['#C9A75C', '#F2EAD3'],
    },
    fonts: { display: '思源宋体 SemiBold（旧绘本衬线）', body: '思源宋体 / 楷体' },
    mood: ['野性', '忧郁', '仪式感', '月夜'],
    forbidden: [
      '禁止无排线的干净色块（排线是呼吸）',
      '禁止高饱和明亮配色（必须隔一层暮霭）',
      '禁止把野兽画得凶恶（野性必须温柔）',
      '禁止正午光照（这是月夜与暮色的世界）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '压低声音的狂欢派：power2.inOut 沉稳摆动，野兽笨拙地起舞，无轻浮弹跳',
      entranceStyle: '描边生长（ent-draw-on）排线织出体积 + 遮罩揭示（ent-mask-reveal）森林从边框长进房间',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）梦境渐变 + 遮挡擦除（trn-occlusion-wipe）前景树影扫过，画幅可随情绪扩张收缩',
      notes: '月亮挂光晕呼吸（amb-glow-pulse）低强度；野兽群舞按列表错峰（cho-stagger-list）压低节奏；镜框式构图内做戏',
    },
    mediumClaim: 'dense pen crosshatching woven over muted gouache on aged book-plate paper',
    texture: {
      heroTexture: '钢笔交叉排线织出的体积肌理',
      secondary: ['低饱和水粉底', '旧图版书纸色'],
      grainLevel: 2,
      grainPromptWord: 'visible hatch texture, aged book-plate paper tone',
      edgeQuality: '排线方向顺着形体转，轮廓由排线密度收边',
      agingLevel: '1960s 图版书的暮色纸调',
    },
    lighting: {
      model: '月光/暮光低照度，体积全靠排线密度，无硬投影',
      shadow: '排线织出的软暗部，无硬投影',
      gradeName: 'moonlit-dusk-hatch',
    },
    eraArtifacts: ['1960s 图版书暮色纸调', '排线印刷的细密织纹'],
    promptKit: {
      styleSuffix:
        '1963 picture book spread in the style of Maurice Sendak, Where the Wild Things Are era, dense pen crosshatching weaving volume over muted gouache, chunky gentle monsters with tired human eyes, moonlit dusk palette of cream #EDE4CB, umber ink #3A3126, olive #7C7B4B, dusty blue #7488A0, moon pale #F2EAD3 and antique gold #C9A75C, low moonlight with hatched shadows, theatrical proscenium staging where wild forest grows into a bedroom, visible hatch texture everywhere, wild rumpus held inside quiet melancholy',
      negativePrompt:
        'no clean vector lines, no flat un-hatched fills, no saturated bright palette, no photorealism, no 3D render, no cute chibi style, no hard black shadows, no neon colors, no empty minimalism, no anime style, no text, no watermark',
      paletteLine:
        'Palette: dusk cream #EDE4CB, olive #7C7B4B, dusty blue #7488A0, antique gold #C9A75C, moon pale #F2EAD3, umber ink #3A3126',
      bannedWords: ['vector', 'flat fill', 'saturated', 'chibi', 'neon', 'noon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDE4CB',
        '--primary': '#7C7B4B',
        '--secondary': '#7488A0',
        '--accent': '#C9A75C',
        '--accent-2': '#F2EAD3',
        '--ink': '#3A3126',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '野性而忧郁，像月光下压低声音开进卧室的一场狂欢',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'wild rumpus held inside quiet melancholy, theatrical proscenium staging',
    },
    temperature: {
      axis: 'mixed',
      register: 'dusk-warm',
      kelvinHint: '',
      promptWords: 'muted twilight cream and olive warmed under moon-pale highlights',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'hatch-woven gouache plate',
      imperfection: 'visible hatch texture everywhere, aged book-plate tone',
      promptWords: 'dense pen crosshatching woven over muted gouache, aged plate paper tone',
    },
    referenceAnchors: [
      { term: 'Maurice Sendak crosshatch picture book art', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '桑达克锚会自动长出圆厚毛怪与卧室长成森林的舞台置景，非奇幻题材需声明场景与角色' },
      { term: '1960s hatched picture book plate', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会追加舞台镜框式边框与低地平线倾向' },
    ],
    lightingScript: {
      keySource: 'low moon and dusk sky',
      direction: 'low side, theatrical',
      quality: 'soft',
      fillAndShadow: 'volume built by hatch density, no hard cast shadows',
      rim: 'moon-pale sliver on rounded monster backs',
      atmosphere: 'hushed dusk haze',
      contrastRatio: 'medium 3:1 inside a muted band',
      promptLine: 'low moonlit dusk, volume built by hatch density, no hard cast shadows',
    },
    feelLexicon: [
      { feel: '温柔野性', channel: 'composition', promptPhrase: 'chunky gentle monsters with tired human eyes, claws blunted', avoidWords: ['ferocious', 'horror'] },
      { feel: '暮霭一层', channel: 'color', promptPhrase: 'muted dusk palette seen through a veil of twilight haze', avoidWords: ['saturated bright palette'] },
      { feel: '排线呼吸', channel: 'surface', promptPhrase: 'pen crosshatching following the form, hatch density as shadow', avoidWords: ['clean vector fills'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean un-hatched color fills', insteadSay: 'every surface woven with directional pen crosshatching', severity: 'hard' },
      { avoid: 'bright saturated palette', insteadSay: 'muted dusk tones veiled in twilight haze', severity: 'hard' },
      { avoid: 'ferocious scary monsters', insteadSay: 'chunky gentle beasts with tired kind eyes', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：顺形排线织体积、暮色低饱和带、月白只给一小面、舞台镜框式置景。同章节同批生成并冻结参数；野兽造型首图定型后逐字复用；修改声明 keep the crosshatch weave and dusk palette, change only the staging。',
    design: `# DESIGN：桑达克月夜排线（il-sendak-crosshatch）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：月光下的森林长进了卧室，毛茸茸的野兽睁着疲惫的人眼，整页像一场压低声音的狂欢。
- 来源考证：莫里斯·桑达克（Maurice Sendak，1928-2012），《野兽国》（1963，1964 凯迪克金奖）以钢笔交叉排线织在低饱和水粉上的语法改写绘本史；1970 年获国际安徒生奖插画家奖。
- 一句话 DNA：顺形体的钢笔交叉排线织体积，暮色低饱和带 + 月白一小面，舞台镜框式置景。
- 温度与性格：中性偏暖；野性、忧郁、仪式感。
- 适用：睡眠与梦境、情绪管理、恐惧心理学、夜行动物、想象力与大脑；不适用：明快正午题材与干净矢量需求。

## 二、复刻钥匙（三把）

- 钥匙一：顺形体的钢笔交叉排线织体积——排线密度就是明暗系统。
- 钥匙二：暮色低饱和带 + 月白只给月亮与被照亮的一小面。
- 钥匙三：舞台镜框式置景与圆厚笨拙的野兽造型（爪牙钝化不吓人，眼神是灵魂）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EDE4CB | dusk cream | 暮色奶油 |
| 主色 | #7C7B4B | olive | 橄榄主体 |
| 次色 | #7488A0 | dusty blue | 尘蓝 |
| 强调一 | #C9A75C | antique gold | 古金 |
| 强调二 | #F2EAD3 | moon pale | 月白高光 |
| 墨线 | #3A3126 | umber ink | 焦茶墨排线 |

- 规律：全画沉在「暮色」低饱和带；月白只给月亮与被照亮的一小面；颜色永远隔着一层暮霭。

## 四、光线模型

- 月光/暮光低照度，体积全靠排线密度，无硬投影。英文锚点：low moonlit dusk, volume built by hatch density, no hard cast shadows。

## 五、质感与瑕疵参数

- 主纹理：排线肌理 + 水粉纸纹；颗粒等级 2（visible hatch texture, aged book-plate paper tone）。
- 边缘品质：排线方向顺形体转，轮廓由排线密度收边；做旧等级：1960s 图版书暮色纸调。

## 六、形状与线条

- 钢笔交叉排线织出体积；野兽造型圆厚笨拙、爪牙钝化；人物眼神是画的灵魂；植物肥厚如舞台布景。

## 七、材质媒介宣称

- mediumClaim：dense pen crosshatching woven over muted gouache on aged book-plate paper。毛发 = 顺毛排线；夜空 = 密排线织黑。

## 八、构图版式

- 舞台镜框式构图（野兽国是一座剧场）；画幅随情绪扩张收缩（可借鉴为画内边框）；地平线低、月亮常在；留白在天空。

## 九、字体图文

- 标题：思源宋体 SemiBold（旧绘本衬线）；正文：思源宋体 / 楷体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "1963 picture book spread in the style of Maurice Sendak, Where the Wild Things Are era, dense pen crosshatching weaving volume over muted gouache, chunky gentle monsters with tired human eyes, moonlit dusk palette of cream #EDE4CB, umber ink #3A3126, olive #7C7B4B, dusty blue #7488A0, moon pale #F2EAD3 and antique gold #C9A75C, low moonlight with hatched shadows, theatrical proscenium staging where wild forest grows into a bedroom, visible hatch texture everywhere, wild rumpus held inside quiet melancholy"
- 负面短语："no clean vector lines, no flat un-hatched fills, no saturated bright palette, no photorealism, no 3D render, no cute chibi style, no hard black shadows, no neon colors, no empty minimalism, no anime style, no text, no watermark"
- 色板行："Palette: dusk cream #EDE4CB, olive #7C7B4B, dusty blue #7488A0, antique gold #C9A75C, moon pale #F2EAD3, umber ink #3A3126"
- 冲突禁词：vector / flat fill / saturated / chibi / neon / noon。

## 十一、动效人格

- 能量档位：medium；缓动人格：压低声音的狂欢派——power2.inOut 沉稳摆动，野兽笨拙起舞。
- 入场：ent-draw-on（排线织出体积）、ent-mask-reveal（森林长进房间）；环境：amb-glow-pulse（月亮低强度呼吸）。
- 转场：trn-defocus-dissolve（梦境渐变）、trn-occlusion-wipe（前景树影扫过）；群组：cho-stagger-list（野兽群舞错峰）。
- 禁忌：轻浮弹跳、高速快切、正午强光变化。

## 十二、验收清单

- [ ] 1. 排线肌理遍布画面，无干净平涂色块。
- [ ] 2. 全画低饱和暮色带，月白只在一小面。
- [ ] 3. 野兽圆厚笨拙、眼神温柔疲惫，不吓人。
- [ ] 4. 舞台镜框式构图成立，地平线低。
- [ ] 5. 无硬投影，暗部由排线密度织出。
- [ ] 6. 眯眼测试：月光焦点与野兽剪影分明。
`,
    builtIn: true,
  },
  {
    id: 'il-carle-collage',
    name: '卡尔薄纸拼贴',
    nameEn: 'Carle Tissue-Paper Collage',
    category: '绘本传统',
    description:
      '白纸上一只由彩色手涂纸片拼成的大虫子，每片纸里都看得见刷子跑过的痕迹。肌理在色块内部、剪边永远利落，幼儿园级的饱和撞在大片白底上——暖得直接的手作快乐。',
    suitableFor: '昆虫生命周期、食物与营养、星期与时间概念、颜色科学、生物多样性入门',
    palette: {
      bg: '#FCFAF2',
      primary: '#57A05B',
      secondary: '#3F7FBF',
      accent: ['#D9402A', '#F2C438'],
    },
    fonts: { display: '圆体 / 站酷快乐体（幼儿园手作感）', body: '圆体 / 思源黑体' },
    mood: ['手作', '饱和', '幼儿园', '欢快'],
    forbidden: [
      '禁止纸片带投影与厚度（这是平贴不是立体剪纸）',
      '禁止肌理跑到色块边缘外（内部肌理+利落剪边）',
      '禁止用轮廓线救造型（剪影必须自立）',
      '禁止低饱和文艺腔（幼儿园级的饱和是身份）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '剪纸拼贴派：power3.out 纸片逐片拍上白纸即停，分层平移无形变，节奏像手工课',
      entranceStyle: '方向滑入（ent-slide-fade）纸片逐片贴上 + 列表错峰（cho-stagger-list）一形多纸依序拼合，主角用弹性放大（ent-pop-scale）轻弹登场',
      transitionStyle: '遮罩擦除（trn-wipe-mask）大纸片扫过换景 + 元素继承（trn-match-carry）纸片重组成下一物',
      notes: '序列叙事（一排水果、一串日子）按节奏逐个点亮；纸片只平移旋转不变形；白底永远大量呼吸',
    },
    mediumClaim: 'hand-painted tissue-paper collage with visible brush streaks inside crisp die-cut shapes',
    texture: {
      heroTexture: '手涂薄纸的刷痕、滚筒纹、泼点——全部锁在色块内部',
      secondary: ['一形多纸的同色系拼叠（绿里有五种绿）'],
      grainLevel: 2,
      grainPromptWord: 'visible brush streaks and roller texture inside shapes, crisp die-cut edges',
      edgeQuality: '利落剪切边，无毛边无投影',
      agingLevel: '无（明亮的新纸）',
    },
    lighting: {
      model: '白纸平光，无影；鲜艳靠纸片本身的饱和',
      shadow: '无投影（flat white-page light, no shadows）',
      gradeName: 'white-page-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'hand-painted tissue-paper collage in the style of Eric Carle, The Very Hungry Caterpillar craft, animals assembled from cut painted papers with visible brush streaks and rolled texture, saturated color fragments layered with crisp die-cut edges, bright white page #FCFAF2 with leaf green #57A05B, cherry red #D9402A, sun yellow #F2C438, sea blue #3F7FBF and charcoal #2E2A26 details, flat white-page light with no shadows, big simple silhouettes floating in generous white space, painterly paper grain inside every shape, joyful kindergarten wonder',
      negativePrompt:
        'no outlines, no cast shadows, no gradient shading, no photorealism, no 3D render, no muted gray palette, no paper thickness shadows, no cluttered background, no anime style, no fine realistic detail, no text, no watermark',
      paletteLine:
        'Palette: bright white #FCFAF2, leaf green #57A05B, sea blue #3F7FBF, cherry red #D9402A, sun yellow #F2C438, charcoal #2E2A26',
      bannedWords: ['outline', 'shadow', 'gradient', 'muted', 'realistic', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FCFAF2',
        '--primary': '#57A05B',
        '--secondary': '#3F7FBF',
        '--accent': '#D9402A',
        '--accent-2': '#F2C438',
        '--ink': '#2E2A26',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '饱和而手作，像幼儿园白墙上一只由彩纸拼成的大虫子',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'joyful kindergarten wonder, big simple silhouettes floating in white space',
    },
    temperature: {
      axis: 'warm',
      register: 'kindergarten-warm',
      kelvinHint: '',
      promptWords: 'bright white page with cherry red, sun yellow and leaf green paper fragments',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'hand-painted tissue paper',
      imperfection: 'brush streaks and roller texture living inside every shape',
      promptWords: 'hand-painted tissue-paper collage, visible brush streaks inside crisp die-cut edges',
    },
    referenceAnchors: [
      { term: 'Eric Carle tissue-paper collage', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '卡尔锚会自动生成毛毛虫式串珠身体与洞洞书母题，非昆虫题材需声明主体剪影；避免复刻好饿的毛毛虫本体 IP' },
      { term: 'painted-paper collage picture book', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '会追加序列叙事排布（一排水果一串日子）倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat white-page light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, saturation lives in the painted papers themselves',
      rim: 'none',
      atmosphere: 'clean bright page air',
      contrastRatio: 'saturated shapes on white maximum contrast',
      promptLine: 'flat white-page light, no shadows, saturation living in the painted papers',
    },
    feelLexicon: [
      { feel: '手作温度', channel: 'surface', promptPhrase: 'visible brush streaks and rolled paint texture inside each paper shape', avoidWords: ['flat digital fill'] },
      { feel: '一形多纸', channel: 'color', promptPhrase: 'one body assembled from many close-hue painted papers, five greens in one leaf', avoidWords: ['single flat color'] },
      { feel: '白底剪影', channel: 'composition', promptPhrase: 'big simple die-cut silhouette floating in generous white space', avoidWords: ['cluttered background'] },
    ],
    negativeDiscipline: [
      { avoid: 'paper thickness shadows', insteadSay: 'flat pasted papers with crisp die-cut edges, zero relief', severity: 'hard' },
      { avoid: 'outlines', insteadSay: 'silhouettes strong enough to stand without any contour line', severity: 'hard' },
      { avoid: 'muted artsy palette', insteadSay: 'kindergarten-level saturated painted papers on bright white', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：白底大剪影、肌理在纸片内部、剪边利落无投影、一形多纸同色系拼叠。同章节同批生成并冻结参数；主角剪影首图定型后逐字复用；修改声明 keep the tissue-paper craft and white ground, change only the creature。',
    design: `# DESIGN：卡尔薄纸拼贴（il-carle-collage）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：白纸上一只由彩色手涂纸片拼成的大虫子，每片纸里都看得见刷子跑过的痕迹。
- 来源考证：艾瑞克·卡尔（Eric Carle，1929-2021），《棕熊、棕熊，你看到了什么？》（1967，比尔·马丁文）与《好饿的毛毛虫》（1969，全球销量五千万册）确立「手涂薄棉纸剪贴」工艺：先在薄纸上画满肌理，再剪形拼贴。
- 一句话 DNA：手涂肌理薄纸的剪贴色块（刷痕在内、剪边利落）+ 白底大剪影 + 一形多纸的同色系拼叠。
- 温度与性格：暖；幼儿园、饱和、手作。
- 适用：昆虫生命周期、食物与营养、星期与时间概念、颜色科学、生物多样性入门；不适用：需要暗调深沉或精细写实的题材。与 paper-craft-collage / pm-papercut 划界：那是卡纸厚度 + 投影的立体剪纸世界，本条是手涂薄棉纸平贴——无厚度无投影。

## 二、复刻钥匙（三把）

- 钥匙一：手涂肌理薄纸的剪贴色块——刷痕滚筒纹锁在色块内部，剪边利落。
- 钥匙二：白底大剪影，孩子一眼认出是什么。
- 钥匙三：一形多纸的同色系拼叠（绿里有五种绿）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #FCFAF2 | bright white | 亮白纸底 |
| 主色 | #57A05B | leaf green | 叶绿 |
| 次色 | #3F7FBF | sea blue | 海蓝 |
| 强调一 | #D9402A | cherry red | 樱桃红 |
| 强调二 | #F2C438 | sun yellow | 太阳黄 |
| 细部 | #2E2A26 | charcoal | 炭墨（蜡笔触须脚） |

- 规律：白底最大化衬托饱和色纸片；同一形体由多片相近色纸拼成；肌理在色块内部、边缘永远是利落剪切线。

## 四、光线模型

- 白纸平光，无影；鲜艳靠纸片本身的饱和。英文锚点：flat white-page light, no shadows, saturation lives in the painted papers。

## 五、质感与瑕疵参数

- 主纹理：手涂薄纸的刷痕、滚筒纹、泼点；颗粒等级 2（visible brush streaks and roller texture inside shapes）。
- 边缘品质：利落剪切边，无毛边无投影；做旧等级：无。

## 六、形状与线条

- 无轮廓线；大而简的剪影造型；细节靠纸片层叠而非描绘；偶用蜡笔线做触须、脚等细部。

## 七、材质媒介宣称

- mediumClaim：hand-painted tissue-paper collage with visible brush streaks inside crisp die-cut shapes。太阳 = 一圈黄纸条；身体 = 多片绿纸接龙。

## 八、构图版式

- 大剪影主体悬浮于大量白底；序列叙事（一排水果、一串日子）排成节奏；洞洞书式的互动感可用重复窗口暗示。

## 九、字体图文

- 标题：圆体 / 站酷快乐体（幼儿园手作感）；正文：圆体 / 思源黑体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "hand-painted tissue-paper collage in the style of Eric Carle, The Very Hungry Caterpillar craft, animals assembled from cut painted papers with visible brush streaks and rolled texture, saturated color fragments layered with crisp die-cut edges, bright white page #FCFAF2 with leaf green #57A05B, cherry red #D9402A, sun yellow #F2C438, sea blue #3F7FBF and charcoal #2E2A26 details, flat white-page light with no shadows, big simple silhouettes floating in generous white space, painterly paper grain inside every shape, joyful kindergarten wonder"
- 负面短语："no outlines, no cast shadows, no gradient shading, no photorealism, no 3D render, no muted gray palette, no paper thickness shadows, no cluttered background, no anime style, no fine realistic detail, no text, no watermark"
- 色板行："Palette: bright white #FCFAF2, leaf green #57A05B, sea blue #3F7FBF, cherry red #D9402A, sun yellow #F2C438, charcoal #2E2A26"
- 冲突禁词：outline / shadow / gradient / muted / realistic / 3d render。

## 十一、动效人格

- 能量档位：medium；缓动人格：剪纸拼贴派——power3.out 纸片逐片拍上白纸即停，分层平移无形变。
- 入场：ent-slide-fade（纸片逐片贴上）、ent-pop-scale（主角轻弹登场）；群组：cho-stagger-list（一形多纸依序拼合）。
- 转场：trn-wipe-mask（大纸片扫过换景）、trn-match-carry（纸片重组成下一物）。
- 禁忌：纸片投影、3D 翻转、形变揉皱——纸片只平移旋转。

## 十二、验收清单

- [ ] 1. 刷痕滚筒纹全部在色块内部，边缘是利落剪切线。
- [ ] 2. 无轮廓线，剪影自立可辨。
- [ ] 3. 同一形体由多片相近色纸拼成。
- [ ] 4. 白底外露 ≥40%，无投影无厚度。
- [ ] 5. 饱和度为幼儿园级，无灰调文艺腔。
- [ ] 6. 眯眼测试：大剪影主体一眼可认。
`,
    builtIn: true,
  },
  {
    id: 'il-jansson-ink',
    name: '姆明谷墨线',
    nameEn: 'Jansson Nordic Ink',
    category: '绘本传统',
    description:
      '细墨线织出的北方海岸，圆滚滚的小生物站在巨大的悬崖与星空下，可爱里有一层安静的忧郁。敏感钢笔线 + 排线灰阶，冷调孤独而温柔的荒凉。',
    suitableFor: '海洋与岛屿生态、极夜与季节、孤独心理学、气象学、哲学入门',
    palette: {
      bg: '#F1EFE6',
      primary: '#4A7291',
      secondary: '#5F7D66',
      accent: ['#A94441', '#24344A'],
    },
    fonts: { display: '思源宋体 Light（北欧文学衬线）', body: '思源宋体 / 楷体' },
    mood: ['孤独', '哲思', '温柔荒凉', '北方'],
    forbidden: [
      '禁止高饱和上色（清淡北欧灰调或纯墨线）',
      '禁止把角色画大过自然（小生物大自然的比例是世界观）',
      '禁止阳光沙滩式的明快（暮光与海雾是常态）',
      '避免直接照搬姆明角色 IP（借线条语法与地理气质）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '北方长暮派：power2.inOut 缓慢如潮汐，小生物碎步、大自然静止，零弹跳',
      entranceStyle: '描边生长（ent-draw-on）墨线织出海岸 + 模糊聚焦（ent-blur-focus）雾中显形',
      transitionStyle: '世界横移（trn-world-pan）沿海岸线平移如舞台侧幕 + 失焦叠化（trn-defocus-dissolve）',
      notes: '海面横排线做微幅漂浮（amb-float-drift）；星空点刻按列表错峰（cho-stagger-list）缓慢亮起；浆果红一屏至多一点',
    },
    mediumClaim: 'sensitive fine ink line with hatched tonal fields on quiet paper',
    texture: {
      heroTexture: '细钢笔线 + 排线织纹灰阶（海面横排线、夜空点刻）',
      secondary: ['纸面静谧微纹（quiet paper tooth）'],
      grainLevel: 1,
      grainPromptWord: 'hatched tonal fields, stippled night skies, quiet paper tooth',
      edgeQuality: '敏感细墨线，灰阶由排线密度织出',
      agingLevel: '1950s 北欧印本的安静纸色',
    },
    lighting: {
      model: '北欧长暮光，灰阶排线表达；月与星是唯一亮点',
      shadow: '排线灰阶即明暗，无硬投影',
      gradeName: 'nordic-twilight-hatch',
    },
    eraArtifacts: ['1950s 北欧印本纸色'],
    promptKit: {
      styleSuffix:
        'Nordic storybook ink illustration in the style of Tove Jansson, 1950s Moomin Valley era, sensitive fine black ink line with delicate hatching, round gentle creatures dwarfed by vast melancholic nature, northern palette of pale paper #F1EFE6, ink black #23211E, valley green #5F7D66, sea blue #4A7291, night navy #24344A and one berry red #A94441 accent, long nordic twilight built from hatched grays, small figures against sea cliffs and starry skies, quiet linework texture, cozy philosophical solitude',
      negativePrompt:
        'no thick cartoon outlines, no saturated colors, no flat anime cel shading, no photorealism, no 3D render, no busy clutter, no tropical warmth, no neon glow, no chibi cuteness, no gradient skies, no text, no watermark',
      paletteLine:
        'Palette: pale paper #F1EFE6, sea blue #4A7291, valley green #5F7D66, night navy #24344A, berry red #A94441, ink black #23211E',
      bannedWords: ['thick outline', 'saturated', 'anime', 'tropical', 'neon', 'chibi'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F1EFE6',
        '--primary': '#4A7291',
        '--secondary': '#5F7D66',
        '--accent': '#A94441',
        '--accent-2': '#24344A',
        '--ink': '#23211E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '孤独而温柔，像细墨线织出的北方海岸上一粒小圆生物',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'cozy philosophical solitude, small figures against vast hatched nature',
    },
    temperature: {
      axis: 'cool',
      register: 'nordic-cool',
      kelvinHint: '',
      promptWords: 'pale paper twilight with sea blue and night navy washes',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'quiet ink-toothed paper',
      imperfection: 'hatch weave and stipple fields, dry-wet line variation',
      promptWords: 'sensitive fine ink line with hatched tonal fields, quiet paper tooth',
    },
    referenceAnchors: [
      { term: 'Tove Jansson ink illustration', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '扬松锚会自动生成圆滚滚小生物、孤岛灯塔与巨浪悬崖，非北欧自然题材需声明场景；避免复刻姆明角色本体 IP' },
      { term: 'Nordic storybook pen hatching', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加海平线极低、天空占大半的构图倾向' },
    ],
    lightingScript: {
      keySource: 'long nordic twilight sky',
      direction: 'diffuse from above',
      quality: 'soft',
      fillAndShadow: 'grays built from hatch density, no cast shadows',
      rim: 'moon and stars as the only bright points',
      atmosphere: 'sea mist and long dusk',
      contrastRatio: 'low-medium, ink density gradient',
      promptLine: 'long nordic twilight rendered in hatched grays, moon and stars as the only highlights',
    },
    feelLexicon: [
      { feel: '人小天大', channel: 'composition', promptPhrase: 'round gentle creatures dwarfed by vast sea cliffs and starry skies', avoidWords: ['hero close-up', 'crowded'] },
      { feel: '温柔荒凉', channel: 'color', promptPhrase: 'pale nordic grays with night navy and one berry red accent', avoidWords: ['tropical warmth', 'saturated'] },
      { feel: '排线海面', channel: 'surface', promptPhrase: 'horizontal hatched sea and stippled night sky textures', avoidWords: ['flat cel shading'] },
    ],
    negativeDiscipline: [
      { avoid: 'thick cartoon outlines', insteadSay: 'sensitive fine ink line with delicate hatching', severity: 'hard' },
      { avoid: 'saturated cheerful colors', insteadSay: 'pale nordic grays with at most one berry red accent', severity: 'hard' },
      { avoid: 'characters larger than nature', insteadSay: 'small round figures against vast melancholic landscape', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：细墨线+排线灰阶、小生物大自然比例、夜 navy 底、浆果红一屏一点。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the hatched twilight and scale humility, change only the scene。',
    design: `# DESIGN：姆明谷墨线（il-jansson-ink）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：细墨线织出的北方海岸，圆滚滚的小生物站在巨大的悬崖与星空下，可爱里有一层安静的忧郁。
- 来源考证：托芙·扬松（Tove Jansson，1914-2001），芬兰国宝，姆明系列（1945-1970）以敏感的黑墨线 + 细排线画出北欧的海、岛与孤独；1966 年获国际安徒生奖。本条取其原作插图的墨线语法（非后世动画的彩色化）。
- 一句话 DNA：敏感细墨线 + 排线灰阶，小圆生物对辽阔北方自然的悬殊比例，夜 navy + 浆果红一点的北欧色纪律。
- 温度与性格：冷；孤独、哲思、温柔的荒凉。
- 适用：海洋与岛屿生态、极夜与季节、孤独心理学、气象学、哲学入门；不适用：热带明快与高饱和卡通题材。

## 二、复刻钥匙（三把）

- 钥匙一：敏感细墨线 + 排线灰阶（海面横排线、夜空点刻）。
- 钥匙二：小圆生物对辽阔北方自然的比例——大小对比悬殊是世界观。
- 钥匙三：夜 navy + 浆果红一点的北欧色纪律，色彩若出现则是清淡灰调两三色。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F1EFE6 | pale paper | 淡纸灰底 |
| 主色 | #4A7291 | sea blue | 海蓝 |
| 次色 | #5F7D66 | valley green | 谷地绿 |
| 强调一 | #A94441 | berry red | 浆果红一点 |
| 强调二 | #24344A | night navy | 夜 navy 深部 |
| 墨线 | #23211E | ink black | 敏感细墨线 |

- 规律：黑白墨线是主食；夜与海占大面积，浆果红一屏一点。

## 四、光线模型

- 北欧长暮光，灰阶排线表达；月与星是唯一亮点。英文锚点：long nordic twilight rendered in hatched grays, moon and stars as the only highlights。

## 五、质感与瑕疵参数

- 主纹理：细钢笔线 + 排线织纹；颗粒等级 1（quiet paper tooth）。
- 边缘品质：敏感细墨线，灰阶由排线密度织出；做旧等级：1950s 北欧印本纸色。

## 六、形状与线条

- 角色圆润极简（两笔鼻子一笔眼），自然景观却刻画入微；孤岛/灯塔/山谷的地理感强。

## 七、材质媒介宣称

- mediumClaim：sensitive fine ink line with hatched tonal fields on quiet paper。海 = 横排线；夜空 = 点刻；雾 = 留白。

## 八、构图版式

- 小小角色置于辽阔自然（海平线低、天空大）；留白与排线灰交替呼吸；横构图如舞台侧幕。

## 九、字体图文

- 标题：思源宋体 Light（北欧文学衬线）；正文：思源宋体 / 楷体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Nordic storybook ink illustration in the style of Tove Jansson, 1950s Moomin Valley era, sensitive fine black ink line with delicate hatching, round gentle creatures dwarfed by vast melancholic nature, northern palette of pale paper #F1EFE6, ink black #23211E, valley green #5F7D66, sea blue #4A7291, night navy #24344A and one berry red #A94441 accent, long nordic twilight built from hatched grays, small figures against sea cliffs and starry skies, quiet linework texture, cozy philosophical solitude"
- 负面短语："no thick cartoon outlines, no saturated colors, no flat anime cel shading, no photorealism, no 3D render, no busy clutter, no tropical warmth, no neon glow, no chibi cuteness, no gradient skies, no text, no watermark"
- 色板行："Palette: pale paper #F1EFE6, sea blue #4A7291, valley green #5F7D66, night navy #24344A, berry red #A94441, ink black #23211E"
- 冲突禁词：thick outline / saturated / anime / tropical / neon / chibi。

## 十一、动效人格

- 能量档位：calm；缓动人格：北方长暮派——power2.inOut 缓慢如潮汐，小生物碎步、大自然静止。
- 入场：ent-draw-on（墨线织出海岸）、ent-blur-focus（雾中显形）；环境：amb-float-drift（海面横排线漂浮）；群组：cho-stagger-list（星空点刻缓慢亮起）。
- 转场：trn-world-pan（沿海岸线平移）、trn-defocus-dissolve；禁忌：弹跳卖萌、热带明快节奏、齐闪星空。

## 十二、验收清单

- [ ] 1. 角色远小于自然景观，比例悬殊成立。
- [ ] 2. 灰阶全部由排线/点刻织出，无平涂灰面。
- [ ] 3. 上色若有则为清淡北欧灰调两三色。
- [ ] 4. 浆果红至多一点。
- [ ] 5. 暮光气质：无烈日无热带感。
- [ ] 6. 眯眼测试：海平线低、天空大，小生物剪影孤立可读。
`,
    builtIn: true,
  },
  {
    id: 'il-bruna-minimal',
    name: '布鲁纳六色线',
    nameEn: 'Bruna Six-Color Minimal',
    category: '绘本传统',
    description:
      '白纸上几根微微发抖的粗黑线围出一只正面看你的小动物，颜色少得像交通标志，却暖得像拥抱。固定六色不增不减、只有正面与纯侧面——极简纪律里的婴儿级友好。',
    suitableFor: '婴幼儿认知、形状与数数、安全教育、基础生物认知、设计思维入门',
    palette: {
      bg: '#FEFEFC',
      primary: '#FFC917',
      secondary: '#0F83C6',
      accent: ['#E03C31', '#58A648'],
    },
    fonts: { display: '圆体 Bold（婴儿级圆润）', body: '圆体 / 思源黑体' },
    mood: ['极简', '诚实', '温暖', '婴儿友好'],
    forbidden: [
      '禁止六色之外的任何颜色（含灰色滥用）',
      '禁止 3/4 侧脸与透视（只有正面与纯侧面）',
      '禁止细线与光滑矢量线（线必须粗且带手抖）',
      '禁止一页超过一个叙事主体',
      '避免直接绘制米菲形象本体（借语法不借 IP）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '慢描线派：power2.inOut 匀稳如毛笔慢描，一次只动一个元素，绝无弹跳',
      entranceStyle: '描边生长（ent-draw-on）粗黑线慢慢围出造型再填色 + 弹性放大（ent-pop-scale）极小幅度登场',
      transitionStyle: '推移转场（trn-push）如翻过一页硬纸板书，一切转场直给不炫技',
      notes: '重复元素（三朵花、两朵云）按列表错峰（cho-stagger-list）但节奏极慢；画面静止时间可以很长；无镜头运动',
    },
    mediumClaim: 'silk-screen flat color planes locked by slightly trembling hand-drawn heavy outline',
    texture: {
      heroTexture: '丝网印刷般的纯净平涂，零肌理',
      secondary: [],
      grainLevel: 0,
      grainPromptWord: 'silk-screen flat finish, zero texture',
      edgeQuality: '4-6px 粗黑轮廓，手绘微抖是灵魂',
      agingLevel: '无（永远崭新的纸板书）',
    },
    lighting: {
      model: '无光照概念，纯平面图形世界',
      shadow: '无阴影',
      gradeName: 'pure-flat-graphic',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'minimal Dutch picture book graphic in the style of Dick Bruna, Miffy-era simplicity, thick slightly wobbly hand-drawn black outline, front-facing symmetrical characters with two dot eyes, only flat primary color planes with zero detail, pure white ground #FEFEFC with poster red #E03C31, sunflower yellow #FFC917, clear blue #0F83C6, apple green #58A648 and warm brown #6A4A31, no lighting no shadows no perspective, one centered subject with monumental white space, silk-screen flat finish, radical warmth through reduction',
      negativePrompt:
        'no gradients, no shadows, no perspective, no three-quarter views, no texture, no extra colors beyond the fixed palette, no thin lines, no photorealism, no 3D render, no clutter, no anime style, no watermark',
      paletteLine:
        'Palette: pure white #FEFEFC, sunflower yellow #FFC917, clear blue #0F83C6, poster red #E03C31, apple green #58A648, warm brown #6A4A31, ink black #161412',
      bannedWords: ['gradient', 'shadow', 'perspective', 'texture', 'thin line', 'detailed'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FEFEFC',
        '--primary': '#FFC917',
        '--secondary': '#0F83C6',
        '--accent': '#E03C31',
        '--accent-2': '#58A648',
        '--ink': '#161412',
        '--brown': '#6A4A31',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '极简而诚实，像交通标志一样少却暖得像拥抱的粗线小画',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'radical warmth through reduction, monumental white space around one subject',
    },
    temperature: {
      axis: 'warm',
      register: 'nursery-warm',
      kelvinHint: '',
      promptWords: 'pure white ground with poster red and sunflower yellow primaries',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'silk-screen flat print',
      imperfection: 'the slight tremble of a slowly hand-drawn heavy outline',
      promptWords: 'silk-screen flat finish, slightly trembling hand-drawn heavy outline',
    },
    referenceAnchors: [
      { term: 'Dick Bruna minimal picture book graphic', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '布鲁纳锚会自动把主体画成两点眼一叉嘴的正面小动物，非角色题材需声明对象；避免复刻米菲形象本体 IP' },
      { term: 'Dutch graphic design school flat print', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '会追加海报式居中排版与均分构图倾向' },
    ],
    lightingScript: {
      keySource: 'none: pure flat graphic plane',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no lighting concept at all, no shadows no perspective',
      rim: 'none',
      atmosphere: 'bare white page',
      contrastRatio: 'heavy black line on white maximum',
      promptLine: 'no lighting, pure flat graphic plane with heavy black outline',
    },
    feelLexicon: [
      { feel: '婴儿级友好', channel: 'composition', promptPhrase: 'front-facing symmetrical subject with two dot eyes, centered in monumental white', avoidWords: ['three-quarter view', 'perspective'] },
      { feel: '六色纪律', channel: 'color', promptPhrase: 'fixed primaries of poster red, sunflower yellow, clear blue, apple green and warm brown, at most three per page', avoidWords: ['gradient', 'extra colors'] },
      { feel: '可数节奏', channel: 'composition', promptPhrase: 'countable repetition, three flowers or two clouds in a row', avoidWords: ['random scatter', 'clutter'] },
    ],
    negativeDiscipline: [
      { avoid: 'thin smooth vector lines', insteadSay: 'thick slightly wobbly hand-drawn black outline', severity: 'hard' },
      { avoid: 'colors beyond the fixed six', insteadSay: 'only the fixed primary palette, three at most per page', severity: 'hard' },
      { avoid: 'perspective and three-quarter views', insteadSay: 'strict front or pure side views on a flat plane', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：手抖粗黑线、固定六色一页至多三色、正面对称、纪念碑式留白。同章节同批生成并冻结参数；主角造型首图定型后逐字复用；修改声明 keep the heavy wobbly outline and fixed palette, change only the subject。',
    design: `# DESIGN：布鲁纳六色线（il-bruna-minimal）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：白纸上几根微微发抖的粗黑线围出一只正面看你的小动物，颜色少得像交通标志，却暖得像拥抱。
- 来源考证：迪克·布鲁纳（Dick Bruna，1927-2017），荷兰设计师-绘本家；米菲（Nijntje，1955-）124 册贯彻「手抖粗黑线 + 固定六色（红黄蓝绿褐灰）+ 正面构图」的极简纪律，是设计史与绘本史的双料经典。
- 一句话 DNA：手抖粗黑线锁色，固定六色一页至多三色，正面对称 + 纪念碑式留白。
- 温度与性格：暖；极简、诚实、婴儿级友好。
- 适用：婴幼儿认知、形状与数数、安全教育、基础生物认知、设计思维入门；不适用：复杂场景叙事与光影表达。与 ch-minimal-business-vector 划界：那是矢量商业图解，本条是手抖粗黑轮廓 + 固定六色 + 正面构图。

## 二、复刻钥匙（三把）

- 钥匙一：手抖粗黑线锁色——布鲁纳用毛笔慢慢描，微抖是灵魂。
- 钥匙二：固定六色（红黄蓝绿褐 + 黑线）不增不减，一页至多三色。
- 钥匙三：正面对称 + 纪念碑式留白，眼睛两点、嘴一叉。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #FEFEFC | pure white | 纯净白底 |
| 主色 | #FFC917 | sunflower yellow | 向日葵黄 |
| 次色 | #0F83C6 | clear blue | 晴蓝 |
| 强调一 | #E03C31 | poster red | 海报红 |
| 强调二 | #58A648 | apple green | 苹果绿 |
| 辅助 | #6A4A31 | warm brown | 暖褐 |
| 墨线 | #161412 | ink black | 粗黑轮廓 |

- 规律：六色定板不增不减；一页至多三色；色块永远被粗黑线锁住；无任何过渡色。

## 四、光线模型

- 无光照概念，纯平面。英文锚点：no lighting, pure flat graphic plane。

## 五、质感与瑕疵参数

- 主纹理：丝网印刷般纯净平涂；颗粒等级 0（silk-screen flat finish, zero texture）。
- 边缘品质：4-6px 粗黑轮廓，手绘微抖；做旧等级：无。

## 六、形状与线条

- 造型减到不能再减（眼睛两点、嘴一叉）；一切图形正面或纯侧面，无 3/4 视角；线粗且带手抖。

## 七、材质媒介宣称

- mediumClaim：silk-screen flat color planes locked by slightly trembling hand-drawn heavy outline。一切材质都翻译成「粗线围住的平色」。

## 八、构图版式

- 单一主体居中正面，四周大量留白；地平线要么没有要么一条线；重复排列（三朵花、两朵云）制造婴儿可数的节奏。

## 九、字体图文

- 标题：圆体 Bold（婴儿级圆润）；正文：圆体 / 思源黑体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "minimal Dutch picture book graphic in the style of Dick Bruna, Miffy-era simplicity, thick slightly wobbly hand-drawn black outline, front-facing symmetrical characters with two dot eyes, only flat primary color planes with zero detail, pure white ground #FEFEFC with poster red #E03C31, sunflower yellow #FFC917, clear blue #0F83C6, apple green #58A648 and warm brown #6A4A31, no lighting no shadows no perspective, one centered subject with monumental white space, silk-screen flat finish, radical warmth through reduction"
- 负面短语："no gradients, no shadows, no perspective, no three-quarter views, no texture, no extra colors beyond the fixed palette, no thin lines, no photorealism, no 3D render, no clutter, no anime style, no watermark"
- 色板行："Palette: pure white #FEFEFC, sunflower yellow #FFC917, clear blue #0F83C6, poster red #E03C31, apple green #58A648, warm brown #6A4A31, ink black #161412"
- 冲突禁词：gradient / shadow / perspective / texture / thin line / detailed。

## 十一、动效人格

- 能量档位：calm；缓动人格：慢描线派——power2.inOut 匀稳如毛笔慢描，一次只动一个元素。
- 入场：ent-draw-on（粗黑线慢慢围出造型再填色）、ent-pop-scale（极小幅度登场）；群组：cho-stagger-list（可数的慢节奏）。
- 转场：trn-push（翻硬纸板书页）；禁忌：弹跳、镜头运动、多元素同动、任何透视变化。

## 十二、验收清单

- [ ] 1. 颜色全部落在固定六色内，一页至多三色。
- [ ] 2. 轮廓为 4-6px 粗黑线且带手绘微抖。
- [ ] 3. 角色只有正面或纯侧面，无 3/4 视角。
- [ ] 4. 单一主体居中，留白呈纪念碑式。
- [ ] 5. 零渐变零阴影零透视零肌理。
- [ ] 6. 眯眼测试：图形如交通标志般一秒可读。
`,
    builtIn: true,
  },
  {
    id: 'il-herge-ligne-claire',
    name: '埃尔热清线',
    nameEn: 'Hergé Ligne Claire',
    category: '绘本传统',
    description:
      '每一根线都一样粗、每一块颜色都一样平，世界干净得像刚被整理过，冒险随时出发。等宽黑轮廓锁平涂、主角与背景同等线条待遇、道具考证精确——中性明晰的纪实乐观。',
    suitableFor: '地理探险史、载具与机械、考古学、登月与航天史、侦探式推理科普',
    palette: {
      bg: '#7FB3D6',
      primary: '#D9B078',
      secondary: '#CBA45F',
      accent: ['#C03B2D', '#6F9E52'],
    },
    fonts: { display: '思源黑体 Bold（漫画标题感）', body: '思源黑体 / MiSans' },
    mood: ['明晰', '乐观', '纪实', '冒险'],
    forbidden: [
      '禁止线条粗细变化（等宽是教义）',
      '禁止投影与渐变（平涂世界）',
      '禁止道具瞎画（载具建筑必须像做过文献考证）',
      '禁止背景偷懒虚化（背景与主角同等待遇）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '清晰叙事派：power3.out 干脆落位，动作可读性第一，无残影无速度线',
      entranceStyle: '方向滑入（ent-slide-fade）人物道具舞台化登场 + 遮罩揭示（ent-mask-reveal）场景整块亮相',
      transitionStyle: '推移转场（trn-push）如翻过一格漫画 + 硬切（trn-hard-cut）节拍干脆，禁叠化拖泥带水',
      notes: '镜头横摇（cam-pan）巡览考证细节；载具运动走清晰弧线；一格一个信息点，民主可读性优先',
    },
    mediumClaim: 'uniform-width ink contour with perfectly flat unmodulated color fills, crisp offset-print finish',
    texture: {
      heroTexture: '干净胶版印刷平面，零肌理',
      secondary: [],
      grainLevel: 0,
      grainPromptWord: 'crisp offset-print finish, perfectly flat color',
      edgeQuality: '严格等宽黑轮廓（约 2px 感），无排线无质感线',
      agingLevel: '无（洁净印刷）',
    },
    lighting: {
      model: '均匀日光、零投影；阴影若有则是画成色块的固有暗色',
      shadow: '零投影（shadow only as flat local color）',
      gradeName: 'even-daylight-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'Franco-Belgian ligne claire comic panel in the style of Hergé, Tintin clear-line school, uniform-width black contour enclosing perfectly flat unmodulated colors, no hatching no cast shadows, democratic detail where hero and background receive equal line care, palette of pale sky #7FB3D6, sand khaki #D9B078, trench tan #CBA45F, signal red #C03B2D, grass green #6F9E52 and ink black #1E1B16, even daylight everywhere, legible theatrical staging with precisely researched vehicles and props, crisp print finish, optimistic adventurous clarity',
      negativePrompt:
        'no hatching, no cast shadows, no gradient shading, no variable line weight, no painterly texture, no photorealism, no 3D render, no manga screentones, no gritty grunge, no speed lines, no text, no watermark',
      paletteLine:
        'Palette: pale sky #7FB3D6, sand khaki #D9B078, trench tan #CBA45F, signal red #C03B2D, grass green #6F9E52, ink black #1E1B16',
      bannedWords: ['hatching', 'shadow', 'gradient', 'painterly', 'screentone', 'speed lines'],
    },
    rendering: {
      cssVars: {
        '--bg': '#7FB3D6',
        '--primary': '#D9B078',
        '--secondary': '#CBA45F',
        '--accent': '#C03B2D',
        '--accent-2': '#6F9E52',
        '--ink': '#1E1B16',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '明晰而乐观，像每根线都一样粗、随时出发冒险的整洁世界',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'optimistic adventurous clarity, democratic legible detail, crisp print order',
    },
    temperature: {
      axis: 'neutral',
      register: 'daylight-neutral',
      kelvinHint: '',
      promptWords: 'even pale-sky daylight over clean unmodulated color fields',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'crisp offset-print page',
      imperfection: 'none: perfectly flat unmodulated fills',
      promptWords: 'crisp offset-print finish, uniform-width ink contour, perfectly flat color',
    },
    referenceAnchors: [
      { term: 'ligne claire Franco-Belgian comic school', type: 'movement', strength: 'primary', legality: 'safe', contentLeak: '清线派锚会拖入 1930-50s 欧陆街景、老式载具与冒险漫画分格倾向，现代题材需声明年代' },
      { term: 'Hergé Tintin-era clear line drawing', type: 'deceasedArtist', strength: 'secondary', legality: 'safe', contentLeak: '埃尔热锚会往画面加考证精确的老爷车飞机型号与人物略卡通化的双层现实；避免复刻丁丁角色本体 IP' },
    ],
    lightingScript: {
      keySource: 'none: even daylight everywhere',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'zero cast shadows, shadow only as flat local color block if ever',
      rim: 'none',
      atmosphere: 'clean legible air',
      contrastRatio: 'flat field, contour carries all separation',
      promptLine: 'even daylight everywhere, zero cast shadows, shadow only as flat local color',
    },
    feelLexicon: [
      { feel: '纪实明晰', channel: 'composition', promptPhrase: 'legible theatrical staging with precisely researched vehicles and props', avoidWords: ['sketchy', 'gritty'] },
      { feel: '线条民主', channel: 'composition', promptPhrase: 'hero and background receiving equal uniform line care', avoidWords: ['blurred background'] },
      { feel: '乐观出发', channel: 'color', promptPhrase: 'bright flat fills of pale sky, sand khaki and signal red', avoidWords: ['muted gloom', 'neon'] },
    ],
    negativeDiscipline: [
      { avoid: 'variable line weight', insteadSay: 'strictly uniform-width black contour throughout', severity: 'hard' },
      { avoid: 'gradient shading and cast shadows', insteadSay: 'perfectly flat unmodulated local colors', severity: 'hard' },
      { avoid: 'lazy blurred backgrounds', insteadSay: 'backgrounds drawn with the same line care as the hero', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：等宽黑轮廓、绝对平涂、零投影、道具载具考证精确。同章节同批生成并冻结参数；载具与建筑首图定型后逐字复用；修改声明 keep the uniform contour and flat fills, change only the scene。',
    design: `# DESIGN：埃尔热清线（il-herge-ligne-claire）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：每一根线都一样粗、每一块颜色都一样平，世界干净得像刚被整理过，冒险随时出发。
- 来源考证：埃尔热（Hergé，1907-1983），《丁丁历险记》（1929-1983）创立的比利时布鲁塞尔画派语法，1977 年由 Joost Swarte 命名为「ligne claire 清线派」：等宽轮廓线、平涂无渐变、主角与背景同等的线条待遇、道具考证精确。
- 一句话 DNA：等宽黑轮廓 + 绝对平涂，主角与背景同等的线条民主，考证精确的道具载具。
- 温度与性格：中性；明晰、乐观、纪实精神。
- 适用：地理探险史、载具与机械、考古学、登月与航天史（《月球探险》基因）、侦探式推理科普；不适用：情绪暧昧或质感厚重的题材。差异声明：平行报告 E 的 Sable 条目是本语法的游戏化后裔（沙漠限定 + 颗粒），本条为宗师原典——全气候、印刷洁净、纪实考证。

## 二、复刻钥匙（三把）

- 钥匙一：等宽黑轮廓 + 绝对平涂——线条粗细变化与投影渐变都是违规。
- 钥匙二：主角与背景同等的线条民主，背景绝不偷懒虚化。
- 钥匙三：考证精确的道具载具——车辆建筑可辨型号，人物略卡通、场景近写实的「双层现实」。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #7FB3D6 | pale sky | 淡天蓝无云天空 |
| 主色 | #D9B078 | sand khaki | 沙卡其 |
| 次色 | #CBA45F | trench tan | 风衣驼 |
| 强调一 | #C03B2D | signal red | 信号红 |
| 强调二 | #6F9E52 | grass green | 草绿 |
| 墨线 | #1E1B16 | ink black | 等宽黑轮廓 |

- 规律：全部固有色平涂、零渐变零投影；色彩明快但不荧光；一景一个主导环境色。

## 四、光线模型

- 均匀日光、零投影；阴影若有则画成色块的固有暗色。英文锚点：even daylight everywhere, zero cast shadows, shadow only as flat local color。

## 五、质感与瑕疵参数

- 主纹理：干净胶版印刷，零肌理；颗粒等级 0（crisp offset-print finish）。
- 边缘品质：严格等宽黑轮廓（约 2px 感），无排线无质感线；做旧等级：无。

## 六、形状与线条

- 一切细节靠轮廓自身表达；车辆建筑按文献考证精确可辨型号；人物略卡通、场景近写实。

## 七、材质媒介宣称

- mediumClaim：uniform-width ink contour with perfectly flat unmodulated color fills, crisp offset-print finish。金属 = 平色 + 轮廓转折；玻璃 = 一道白色块。

## 八、构图版式

- 清晰的舞台化中景为主；纵深靠重叠与大小而非虚化；道具与载具是叙事主角之一；每格信息一目了然（清线派的「民主可读性」）。

## 九、字体图文

- 标题：思源黑体 Bold（漫画标题感）；正文：思源黑体 / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Franco-Belgian ligne claire comic panel in the style of Hergé, Tintin clear-line school, uniform-width black contour enclosing perfectly flat unmodulated colors, no hatching no cast shadows, democratic detail where hero and background receive equal line care, palette of pale sky #7FB3D6, sand khaki #D9B078, trench tan #CBA45F, signal red #C03B2D, grass green #6F9E52 and ink black #1E1B16, even daylight everywhere, legible theatrical staging with precisely researched vehicles and props, crisp print finish, optimistic adventurous clarity"
- 负面短语："no hatching, no cast shadows, no gradient shading, no variable line weight, no painterly texture, no photorealism, no 3D render, no manga screentones, no gritty grunge, no speed lines, no text, no watermark"
- 色板行："Palette: pale sky #7FB3D6, sand khaki #D9B078, trench tan #CBA45F, signal red #C03B2D, grass green #6F9E52, ink black #1E1B16"
- 冲突禁词：hatching / shadow / gradient / painterly / screentone / speed lines。

## 十一、动效人格

- 能量档位：medium；缓动人格：清晰叙事派——power3.out 干脆落位，动作可读性第一。
- 入场：ent-slide-fade（舞台化登场）、ent-mask-reveal（场景整块亮相）；镜头：cam-pan（巡览考证细节）。
- 转场：trn-push（翻过一格漫画）、trn-hard-cut（节拍干脆）；禁忌：叠化拖泥带水、速度线残影、镜头虚焦。

## 十二、验收清单

- [ ] 1. 所有轮廓线等宽，无粗细变化。
- [ ] 2. 色彩绝对平涂，零渐变零投影。
- [ ] 3. 背景与主角线条密度同等，无偷懒虚化。
- [ ] 4. 载具与建筑可辨型号、经得起考证。
- [ ] 5. 天空为无云单色，一景一个主导环境色。
- [ ] 6. 眯眼测试：信息一目了然，民主可读性成立。
`,
    builtIn: true,
  },
  {
    id: 'il-lebedev-constructivist',
    name: '列别捷夫构成绘本',
    nameEn: 'Lebedev Constructivist Picture Book',
    category: '绘本传统',
    description:
      '粗糙的米纸上，几块红黑几何色板拼出一个杂技演员——像海报一样有力，像玩具一样天真。镂版色面直接构形、套色微错位、对角动势；中性先锋的玩具式构成主义。',
    suitableFor: '物理平衡与力学、职业与劳动、马戏中的科学、设计史、体育运动科学',
    palette: {
      bg: '#EDE5D2',
      primary: '#5E7488',
      secondary: '#D9A62E',
      accent: ['#C33327', '#8F887C'],
    },
    fonts: { display: '思源黑体 Heavy（构成主义美术字）', body: '思源黑体 / MiSans' },
    mood: ['先锋', '有力', '玩具感', '动势'],
    forbidden: [
      '禁止轮廓线救形（几何色面必须自己站住）',
      '禁止色数超过四（石版限色纪律）',
      '禁止套色完美对位（微错位与干边是工艺证据）',
      '禁止透视纵深（漂浮的平面舞台）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '海报动势派：power4.out 快落位急停，对角线方向感强烈，落位后打击停顿',
      entranceStyle: '方向滑入（ent-slide-fade）色面沿对角线飞入拼合 + 弹性放大（ent-pop-scale）尺度跳跃登场',
      transitionStyle: '遮罩擦除（trn-wipe-mask）大色块斜扫换景 + 硬切（trn-hard-cut）配鼓点',
      notes: '拼合完成瞬间用打击停顿（emp-hit-stop）定格如海报；群组按列表错峰（cho-stagger-list）快节奏；美术字块与图形同场编排',
    },
    mediumClaim: 'lithographic stenciled color planes with dry-brush edges and imperfect registration on rough paper',
    texture: {
      heroTexture: '石版蜡笔纹 + 镂版色面干边',
      secondary: ['套色微错位', '糙纸底大面积裸露'],
      grainLevel: 2,
      grainPromptWord: 'visible litho crayon grain, imperfect registration, rough paper',
      edgeQuality: '镂版干刷边缘，色面边界带呼吸',
      agingLevel: '1920s 苏联儿童书石版印刷',
    },
    lighting: {
      model: '平面印刷光，无光影，力量来自色块对比',
      shadow: '无阴影（flat print light）',
      gradeName: 'litho-poster-flat',
    },
    eraArtifacts: ['石版蜡笔纹', '套色微错位', '糙纸裸底'],
    promptKit: {
      styleSuffix:
        '1925 Soviet children\u0027s book lithograph in the style of Vladimir Lebedev, Marshak\u0027s Circus era, constructivist figures assembled from stenciled geometric color planes with dry-brush edges, objects reduced to essential silhouettes floating on rough off-white paper #EDE5D2, revolutionary red #C33327, ink black #262220, mustard ochre #D9A62E and steel blue-gray #5E7488, flat print light, dynamic diagonal layout with bold scale jumps and hand-lettered zones, visible litho crayon grain and imperfect registration, avant-garde nursery energy',
      negativePrompt:
        'no outlines, no gradient shading, no photorealism, no soft pastel palette, no clean digital vector edges, no 3D render, no perspective depth, no cluttered detail, no anime style, no gloomy darkness, no text, no watermark',
      paletteLine:
        'Palette: rough off-white #EDE5D2, steel blue-gray #5E7488, mustard ochre #D9A62E, revolutionary red #C33327, lead gray #8F887C, ink black #262220',
      bannedWords: ['outline', 'gradient', 'pastel', 'vector', 'perspective', 'gloomy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDE5D2',
        '--primary': '#5E7488',
        '--secondary': '#D9A62E',
        '--accent': '#C33327',
        '--accent-2': '#8F887C',
        '--ink': '#262220',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '先锋而天真，像糙纸上几块红黑几何拼出的马戏海报',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'avant-garde nursery energy, dynamic diagonal layout with bold scale jumps',
    },
    temperature: {
      axis: 'neutral',
      register: 'print-shop-neutral',
      kelvinHint: '',
      promptWords: 'rough off-white paper ground carrying revolutionary red and ink black',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'rough litho paper',
      imperfection: 'litho crayon grain, dry stencil edges, imperfect registration',
      promptWords: 'lithographic crayon grain, stenciled color planes with dry edges, imperfect registration',
    },
    referenceAnchors: [
      { term: 'Vladimir Lebedev children book lithograph', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '列别捷夫锚会拖入马戏演员、大象小丑与手写西里尔美术字，非马戏题材需声明主体与文字政策' },
      { term: 'Soviet constructivist print', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '会追加对角红色楔形与宣传海报版式倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat print light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shading, power from color-plane contrast alone',
      rim: 'none',
      atmosphere: 'bare paper air',
      contrastRatio: 'bold plane-on-paper contrast',
      promptLine: 'flat print light, power from color-plane contrast, no shading',
    },
    feelLexicon: [
      { feel: '玩具构成', channel: 'composition', promptPhrase: 'figures assembled from stenciled geometric color planes, silhouettes with acrobatic balance', avoidWords: ['outlines', 'realistic anatomy'] },
      { feel: '石版限色', channel: 'color', promptPhrase: 'revolutionary red and ink black with mustard and steel blue on rough paper', avoidWords: ['full rainbow', 'gradient'] },
      { feel: '对角动势', channel: 'composition', promptPhrase: 'dynamic diagonal layout with bold scale jumps between elephant and clown', avoidWords: ['static symmetry'] },
    ],
    negativeDiscipline: [
      { avoid: 'outlines rescuing shapes', insteadSay: 'geometric color planes standing on their own silhouettes', severity: 'hard' },
      { avoid: 'more than four ink colors', insteadSay: 'lithographic limited palette of red, black plus two support tones', severity: 'hard' },
      { avoid: 'perfect digital registration', insteadSay: 'slightly offset stencil layers with dry brush edges', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：镂版几何色面构形、红黑主导限色、糙纸底裸露、对角动势。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the stencil planes and litho grain, change only the act。',
    design: `# DESIGN：列别捷夫构成绘本（il-lebedev-constructivist）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：粗糙的米纸上，几块红黑几何色板拼出一个杂技演员——像海报一样有力，像玩具一样天真。
- 来源考证：弗拉基米尔·列别捷夫（Vladimir Lebedev，1891-1967），苏联儿童书插画学派奠基人；1920s 与诗人马尔夏克合作《马戏》（1925）《冰淇淋》等，把构成主义几何与石版印刷带进儿童书，领导列宁格勒儿童出版社美术部培养整个学派。
- 一句话 DNA：镂版几何色面直接构形（无轮廓），红黑 + 糙纸的石版限色，对角动势 + 尺度跳跃的马戏节奏。
- 温度与性格：中性；先锋、有力、玩具感。
- 适用：物理平衡与力学、职业与劳动、马戏中的科学、设计史、体育运动科学；不适用：柔和抒情与写实纵深題材。与 ds-soviet-space 划界：那是 1960s 太空海报的喷薄英雄主义，本条是 1920s 儿童书的玩具式构成主义。

## 二、复刻钥匙（三把）

- 钥匙一：镂版几何色面直接构形——圆头、梯形身、三角裙，无轮廓线救形。
- 钥匙二：红黑 + 糙纸的石版限色（至多四色），套色微错位与干边是工艺证据。
- 钥匙三：对角动势 + 尺度跳跃的马戏节奏（大象与小丑），元素漂浮无地面线。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EDE5D2 | rough off-white | 糙纸米底裸露 |
| 主色 | #5E7488 | steel blue-gray | 钢灰蓝冷面 |
| 次色 | #D9A62E | mustard ochre | 芥末赭 |
| 强调一 | #C33327 | revolutionary red | 革命红 |
| 强调二 | #8F887C | lead gray | 铅灰辅助 |
| 墨版 | #262220 | ink black | 油墨黑 |

- 规律：石版限色（红黑为主 + 一两个辅助色）；色块边缘带干刷/镂版呼吸；大面积纸底裸露是构图的一部分。

## 四、光线模型

- 平面印刷光，无光影，力量来自色块对比。英文锚点：flat print light, power from color-plane contrast, no shading。

## 五、质感与瑕疵参数

- 主纹理：石版蜡笔纹 + 镂版干边；颗粒等级 2（visible litho crayon grain, imperfect registration）。
- 边缘品质：镂版干刷边缘带呼吸；做旧等级：1920s 石版印刷，套色微错位。

## 六、形状与线条

- 几乎无轮廓线，人物由几何色面直接构成；剪影概括到极致但动态精准（杂技演员的平衡感）；手写美术字可入画。

## 七、材质媒介宣称

- mediumClaim：lithographic stenciled color planes with dry-brush edges and imperfect registration on rough paper。人 = 几何积木；力 = 对角线。

## 八、构图版式

- 对角线动势构图；大小跳跃的尺度对比；元素漂浮在纸白上无地面线；美术字与图形同版面编排。

## 九、字体图文

- 标题：思源黑体 Heavy（构成主义美术字）；正文：思源黑体 / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "1925 Soviet children's book lithograph in the style of Vladimir Lebedev, Marshak's Circus era, constructivist figures assembled from stenciled geometric color planes with dry-brush edges, objects reduced to essential silhouettes floating on rough off-white paper #EDE5D2, revolutionary red #C33327, ink black #262220, mustard ochre #D9A62E and steel blue-gray #5E7488, flat print light, dynamic diagonal layout with bold scale jumps and hand-lettered zones, visible litho crayon grain and imperfect registration, avant-garde nursery energy"
- 负面短语："no outlines, no gradient shading, no photorealism, no soft pastel palette, no clean digital vector edges, no 3D render, no perspective depth, no cluttered detail, no anime style, no gloomy darkness, no text, no watermark"
- 色板行："Palette: rough off-white #EDE5D2, steel blue-gray #5E7488, mustard ochre #D9A62E, revolutionary red #C33327, lead gray #8F887C, ink black #262220"
- 冲突禁词：outline / gradient / pastel / vector / perspective / gloomy。

## 十一、动效人格

- 能量档位：high；缓动人格：海报动势派——power4.out 快落位急停，对角线方向感强烈。
- 入场：ent-slide-fade（色面沿对角线飞入拼合）、ent-pop-scale（尺度跳跃登场）；强调：emp-hit-stop（拼合定格如海报）。
- 转场：trn-wipe-mask（大色块斜扫）、trn-hard-cut（配鼓点）；群组：cho-stagger-list（快节奏错峰）。
- 禁忌：透视推拉、柔和叠化、轮廓描画动画。

## 十二、验收清单

- [ ] 1. 人物物件由几何色面直接构成，无轮廓线。
- [ ] 2. 色数 ≤4（红黑为主 + 一两辅助）。
- [ ] 3. 套色有 1-2px 微错位，色面边缘带干刷呼吸。
- [ ] 4. 糙纸底大面积裸露参与构图。
- [ ] 5. 对角动势与尺度跳跃成立，无透视纵深。
- [ ] 6. 眯眼测试：剪影概括有力，动态平衡感精准。
`,
    builtIn: true,
  },
  {
    id: 'il-zhang-guangyu-deco',
    name: '光宇装饰神话',
    nameEn: 'Zhang Guangyu Decorative Mythology',
    category: '插画大师',
    description:
      '一页浓墨重彩的神话戏台：铁线般的黑轮廓框住年画红与石青绿，人物像剪出来的皮影又像戏曲亮相。庙会级的红绿金对撞被铁线镇住——暖调华丽的图腾化中国装饰。',
    suitableFor: '中国神话与天文对照、节庆民俗科学、戏曲与声学、传统工艺、文化符号学',
    palette: {
      bg: '#F2E7CE',
      primary: '#2E7D6B',
      secondary: '#D9A73B',
      accent: ['#D14B28', '#3A5F9E'],
    },
    fonts: { display: '思源宋体 Heavy / 楷体（金石题字气）', body: '楷体 / 思源宋体' },
    mood: ['华丽', '庙会感', '图腾化', '戏台'],
    forbidden: [
      '禁止写实明暗（平面装饰是本体）',
      '禁止线条软弱（铁线要有金石气）',
      '禁止低饱和文艺色（庙会级的红绿金对撞）',
      '禁止纹样堆满不留素底（密与素要交替）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '戏曲亮相派：power3.out 落位即亮相定格，动作取戏曲身段的顿挫，节奏踩锣鼓点',
      entranceStyle: '弹性放大（ent-pop-scale）人物亮相登场 + 描边生长（ent-draw-on）铁线勾勒纹样，云纹用方向滑入（ent-slide-fade）卷入',
      transitionStyle: '遮罩擦除（trn-wipe-mask）云纹火纹卷过换景 + 图形匹配（trn-graphic-match）回纹云变形接景',
      notes: '亮相瞬间用打击停顿（emp-hit-stop）如锣鼓收点；对称仪仗按列表错峰（cho-stagger-list）展开；金色纹样可挂低强度光晕呼吸（amb-glow-pulse）',
    },
    mediumClaim: 'silkscreen-flat mineral color fields locked by iron-firm black contour with ornamental pattern fills',
    texture: {
      heroTexture: '丝网/胶版平涂 + 纸面微纹',
      secondary: ['回纹云、火纹、水纹的图案化纹样填充'],
      grainLevel: 1,
      grainPromptWord: 'silkscreen matte finish, faint paper grain',
      edgeQuality: '铁线描式均匀有力黑轮廓，金石气',
      agingLevel: '1940-60s 民族印刷品的温润纸色',
    },
    lighting: {
      model: '平面戏台光，无光影；华丽感来自纹样密度与金色',
      shadow: '无阴影（flat theatrical light）',
      gradeName: 'festive-theatrical-flat',
    },
    eraArtifacts: ['1940-60s 民族印刷品纸色'],
    promptKit: {
      styleSuffix:
        'Chinese modernist decorative illustration in the style of Zhang Guangyu, 1945 Manhua Journey to the West and 1961 Havoc in Heaven design lineage, mythological figures flattened into ornamental geometry, iron-firm black contour with folk New-Year-print color fields, palette of aged cream #F2E7CE, ink black #26211B, vermilion #D14B28, malachite green #2E7D6B, imperial gold ochre #D9A73B and stone blue #3A5F9E, flat theatrical light, symmetrical emblem-like staging with cloud scrolls and patterned costumes, silkscreen matte finish, majestic festive drama',
      negativePrompt:
        'no realistic shading, no photorealism, no 3D render, no soft watercolor bleeding, no thin sketchy lines, no pastel low-saturation palette, no manga style, no western cartoon proportions, no gradient fills, no empty minimalism, no text, no watermark',
      paletteLine:
        'Palette: aged cream #F2E7CE, malachite green #2E7D6B, imperial gold ochre #D9A73B, vermilion #D14B28, stone blue #3A5F9E, ink black #26211B',
      bannedWords: ['realistic shading', 'watercolor', 'sketchy', 'pastel', 'manga', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2E7CE',
        '--primary': '#2E7D6B',
        '--secondary': '#D9A73B',
        '--accent': '#D14B28',
        '--accent-2': '#3A5F9E',
        '--ink': '#26211B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '华丽而图腾，像铁线框住年画红绿的一座神话戏台',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'majestic festive drama, ornamental pattern density, emblem-like staging',
    },
    temperature: {
      axis: 'warm',
      register: 'festival-warm',
      kelvinHint: '',
      promptWords: 'vermilion and imperial gold festivity grounded by malachite and stone blue',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'silkscreen-flat mineral pigment',
      imperfection: 'faint paper grain under ornamental fills',
      promptWords: 'silkscreen-flat mineral color fields locked by iron-firm contour, faint paper grain',
    },
    referenceAnchors: [
      { term: 'Zhang Guangyu decorative mythology illustration', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '张光宇锚会拖入西游记式神话角色、脸谱几何与回纹云母题，非神话题材需声明主体；避免直接复刻大闹天宫孙悟空造型' },
      { term: 'Chinese New-Year woodblock print', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加门神对称构图与吉祥纹样边框倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat theatrical stage light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shading, richness from pattern density and gold ochre',
      rim: 'none',
      atmosphere: 'festive stage air',
      contrastRatio: 'saturated fills locked by black contour',
      promptLine: 'flat theatrical light, richness from pattern density and gold ochre, no shading',
    },
    feelLexicon: [
      { feel: '戏曲亮相', channel: 'composition', promptPhrase: 'symmetrical emblem-like staging with figures frozen in opera poses', avoidWords: ['candid snapshot', 'realistic shading'] },
      { feel: '庙会对撞', channel: 'color', promptPhrase: 'high-saturation vermilion, malachite green and stone blue held by iron-black contour', avoidWords: ['pastel', 'low saturation'] },
      { feel: '图案骨架', channel: 'composition', promptPhrase: 'cloud scrolls, flame and wave patterns structuring the frame', avoidWords: ['random doodle ornament'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic light and shade', insteadSay: 'flat decorative mineral color fields with ornamental depth', severity: 'hard' },
      { avoid: 'weak thin sketchy lines', insteadSay: 'iron-firm even black contour with epigraphic strength', severity: 'hard' },
      { avoid: 'patterns flooding every inch', insteadSay: 'dense ornament alternating with plain color rest areas', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：铁线黑轮廓锁色、年画红绿金青、图案化造型（回纹云脸谱几何）、徽章式正面构图。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the iron contour and festival palette, change only the mythological scene。',
    design: `# DESIGN：光宇装饰神话（il-zhang-guangyu-deco）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一页浓墨重彩的神话戏台——铁线般的黑轮廓框住年画红与石青绿，人物像剪出来的皮影又像戏曲亮相。
- 来源考证：张光宇（1900-1965），中国现代装饰艺术宗师；《西游漫记》（1945）以民间年画、京剧脸谱与国际装饰派熔铸出「民族形式现代化」的图式；动画《大闹天宫》（1961/1964）造型总设计，孙悟空桃心脸即出其手。
- 一句话 DNA：铁线黑轮廓锁住年画红绿金青，图案化造型（回纹云、脸谱几何），戏曲亮相式的徽章构图。
- 温度与性格：暖；华丽、庙会感、图腾化。
- 适用：中国神话与天文对照、节庆民俗科学、戏曲与声学、传统工艺、文化符号学；不适用：写实光影与低饱和文艺题材。与 ds-lianhuanhua 划界：连环画是新闻纸白描叙事，本条是重彩装饰图腾。

## 二、复刻钥匙（三把）

- 钥匙一：铁线黑轮廓锁住年画红绿金青——高饱和对撞被铁线镇住。
- 钥匙二：图案化造型——云是回纹云、脸是脸谱几何，对称与旋转纹样入画。
- 钥匙三：戏曲亮相式的徽章构图，人物居中、仪仗对称展开。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2E7CE | aged cream | 陈米纸底 |
| 主色 | #2E7D6B | malachite green | 石绿冷面 |
| 次色 | #D9A73B | imperial gold ochre | 帝王金赭纹样 |
| 强调一 | #D14B28 | vermilion | 朱砂橙红 |
| 强调二 | #3A5F9E | stone blue | 石青 |
| 墨线 | #26211B | ink black | 铁线黑 |

- 规律：民间年画色（红绿金青）高饱和对撞但被黑铁线镇住；金赭做纹样与底衬；一切颜色平涂加图案。

## 四、光线模型

- 平面戏台光，无光影；华丽感来自纹样密度与金色。英文锚点：flat theatrical light, richness from pattern density and gold ochre, no shading。

## 五、质感与瑕疵参数

- 主纹理：丝网/胶版平涂 + 纸面微纹；颗粒等级 1（silkscreen matte finish）。
- 边缘品质：铁线描式均匀有力黑轮廓；做旧等级：1940-60s 民族印刷品温润纸色。

## 六、形状与线条

- 铁线描式的均匀有力黑轮廓；造型高度图案化；人物动态取戏曲亮相的定格张力；对称与旋转纹样入画。

## 七、材质媒介宣称

- mediumClaim：silkscreen-flat mineral color fields locked by iron-firm black contour with ornamental pattern fills。云 = 回纹；火 = 火纹卷；锦袍 = 纹样填充。

## 八、构图版式

- 徽章式/戏台式正面构图；云纹、火纹、水纹做画面骨架与转场；密纹样与素底交替；人物亮相居中，仪仗对称展开。

## 九、字体图文

- 标题：思源宋体 Heavy / 楷体（金石题字气）；正文：楷体 / 思源宋体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese modernist decorative illustration in the style of Zhang Guangyu, 1945 Manhua Journey to the West and 1961 Havoc in Heaven design lineage, mythological figures flattened into ornamental geometry, iron-firm black contour with folk New-Year-print color fields, palette of aged cream #F2E7CE, ink black #26211B, vermilion #D14B28, malachite green #2E7D6B, imperial gold ochre #D9A73B and stone blue #3A5F9E, flat theatrical light, symmetrical emblem-like staging with cloud scrolls and patterned costumes, silkscreen matte finish, majestic festive drama"
- 负面短语："no realistic shading, no photorealism, no 3D render, no soft watercolor bleeding, no thin sketchy lines, no pastel low-saturation palette, no manga style, no western cartoon proportions, no gradient fills, no empty minimalism, no text, no watermark"
- 色板行："Palette: aged cream #F2E7CE, malachite green #2E7D6B, imperial gold ochre #D9A73B, vermilion #D14B28, stone blue #3A5F9E, ink black #26211B"
- 冲突禁词：realistic shading / watercolor / sketchy / pastel / manga / gradient。

## 十一、动效人格

- 能量档位：medium；缓动人格：戏曲亮相派——power3.out 落位即亮相定格，节奏踩锣鼓点。
- 入场：ent-pop-scale（人物亮相）、ent-draw-on（铁线勾纹样）、ent-slide-fade（云纹卷入）；强调：emp-hit-stop（锣鼓收点定格）。
- 转场：trn-wipe-mask（云纹火纹卷过）、trn-graphic-match（回纹云变形接景）；环境：amb-glow-pulse（金纹低强度呼吸）。
- 禁忌：写实光影变化、软弱缓入缓出、纹样无秩序乱飞。

## 十二、验收清单

- [ ] 1. 黑轮廓有铁线金石气，均匀有力。
- [ ] 2. 红绿金青高饱和对撞且被铁线镇住。
- [ ] 3. 云火水纹全部图案化，无写实自然形。
- [ ] 4. 密纹样与素底交替，未堆满。
- [ ] 5. 构图呈徽章/戏台式，仪仗对称。
- [ ] 6. 眯眼测试：人物亮相剪影如皮影般清晰。
`,
    builtIn: true,
  },
  {
    id: 'il-feng-zikai-brush',
    name: '子恺淡彩漫笔',
    nameEn: 'Feng Zikai Lyric Brush',
    category: '插画大师',
    description:
      '几笔毛笔线画出檐下喝茶的人，旁边一行小字点题，纸上的日子慢了下来。人物常无面目却神态俱足，淡彩点到即止；暖调人间味，克制而诗意的漫笔小品。',
    suitableFor: '日常生活科学、茶与饮食文化、儿童行为观察、季节物候、生活哲学',
    palette: {
      bg: '#F5EFDE',
      primary: '#5A7290',
      secondary: '#8A9B6E',
      accent: ['#C25139', '#D9C6A0'],
    },
    fonts: { display: '楷体（题字气质）', body: '楷体 / 思源宋体' },
    mood: ['人间味', '克制', '诗意', '慢'],
    forbidden: [
      '禁止满涂上色（淡彩只许一两笔）',
      '禁止把脸画细（无面目而有神是绝技）',
      '禁止山水化经营（这是人物小品不是山水）',
      '禁止去掉题字位（字与画共生）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '毛笔提按派：power1.inOut 书写性节奏——快而准的运笔、落笔即停，不描不改',
      entranceStyle: '描边生长（ent-draw-on）毛笔线快而准地写出人物 + 模糊聚焦（ent-blur-focus）淡彩一笔晕上',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）如翻册页 + 静场留白（用 trn-ma-beat 的空拍思想控制节奏）',
      notes: '题字竖行最后用文字级联（ent-text-cascade）逐字写出；画面静止即内容，动得越少越好；一页一个日常瞬间',
    },
    mediumClaim: 'calligraphic brush line with dry-wet ink variation and one or two pale color touches on rice paper',
    texture: {
      heroTexture: '元书纸纤维 + 墨色干湿变化',
      secondary: ['一两笔淡彩的水痕'],
      grainLevel: 2,
      grainPromptWord: 'rice paper fiber, dry-wet ink variation',
      edgeQuality: '毛笔提按的书写性边缘，快而准不描不改',
      agingLevel: '民国册页的温润纸色',
    },
    lighting: {
      model: '纸面平光，无光影经营；时间感靠题字与物象（灯、月、柳）暗示',
      shadow: '无阴影',
      gradeName: 'rice-paper-flat',
    },
    eraArtifacts: ['民国册页纸色', '一方小印的朱红'],
    promptKit: {
      styleSuffix:
        'Chinese lyric brush cartoon in the style of Feng Zikai, 1930s Zikai Manhua album leaf, a few calligraphic brush lines catching one everyday moment, figures often faceless yet full of feeling, light ink with one or two pale color touches, rice paper #F5EFDE, brush ink #33302A, tea green #8A9B6E, indigo wash #5A7290 and a single drop of vermilion #C25139, flat paper light, generous emptiness around a small intimate scene, a vertical line of handwritten caption completing the page, humane gentle wit',
      negativePrompt:
        'no detailed realistic rendering, no full-page color fills, no photorealism, no 3D render, no manga style, no bold outlines, no saturated palette, no dramatic lighting, no perspective depth, no clutter, no text, no watermark',
      paletteLine:
        'Palette: rice paper #F5EFDE, indigo wash #5A7290, tea green #8A9B6E, vermilion drop #C25139, ochre #D9C6A0, brush ink #33302A',
      bannedWords: ['detailed', 'full color', 'manga', 'bold outline', 'saturated', 'dramatic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5EFDE',
        '--primary': '#5A7290',
        '--secondary': '#8A9B6E',
        '--accent': '#C25139',
        '--accent-2': '#D9C6A0',
        '--ink': '#33302A',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '克制而人间，像檐下几笔毛笔线让日子慢下来的小品',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'humane gentle wit, generous emptiness around a small intimate scene',
    },
    temperature: {
      axis: 'warm',
      register: 'teahouse-warm',
      kelvinHint: '',
      promptWords: 'warm rice-paper tone with one or two pale color touches',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'fibrous rice paper',
      imperfection: 'dry-wet ink variation along calligraphic strokes',
      promptWords: 'calligraphic brush line with dry-wet ink variation, rice paper fiber',
    },
    referenceAnchors: [
      { term: 'Feng Zikai lyric brush cartoon', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '丰子恺锚会自动给画面添竖排题字、小印与檐下人物小品；无字需求需声明 no calligraphy caption 并交渲染层排字' },
      { term: 'Chinese album-leaf brush sketch', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加一角取景与方形小品画幅倾向' },
    ],
    lightingScript: {
      keySource: 'none: flat paper light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no lighting design, time of day implied by objects like lamps and moon',
      rim: 'none',
      atmosphere: 'slow domestic air',
      contrastRatio: 'ink-on-paper, one or two pale washes',
      promptLine: 'flat paper light, time of day implied by objects not lighting',
    },
    feelLexicon: [
      { feel: '无面目有神', channel: 'composition', promptPhrase: 'figures often faceless yet full of feeling, caught mid-gesture', avoidWords: ['detailed facial rendering'] },
      { feel: '点到即止', channel: 'color', promptPhrase: 'one indigo wash on a garment and a single drop of vermilion', avoidWords: ['full-page color fills'] },
      { feel: '一角人间', channel: 'composition', promptPhrase: 'a corner of eaves and a small everyday moment surrounded by emptiness', avoidWords: ['panoramic landscape', 'clutter'] },
    ],
    negativeDiscipline: [
      { avoid: 'full color coverage', insteadSay: 'ink line first with only one or two pale color touches', severity: 'hard' },
      { avoid: 'detailed rendered faces', insteadSay: 'faceless figures whose posture carries all the feeling', severity: 'hard' },
      { avoid: 'landscape-style composition', insteadSay: 'square album-leaf vignette of a small human moment', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：毛笔提按速写线、无面目人物、淡彩一两笔、方形小品加竖排题字位。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the brush economy and pale-touch discipline, change only the daily scene。',
    design: `# DESIGN：子恺淡彩漫笔（il-feng-zikai-brush）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：几笔毛笔线画出檐下喝茶的人，旁边一行小字点题，纸上的日子慢了下来。
- 来源考证：丰子恺（1898-1975），中国现代漫画开创者；《子恺漫画》（1925）与《护生画集》（1929-1979 六集）以毛笔速写 + 淡彩画日常瞬间，师承竹久梦二而自成「诗意人间」一派，题字与画共同成章。
- 一句话 DNA：毛笔提按的速写线 + 无面目人物，一两笔淡彩点到即止，方形小品 + 竖排题字的版式。
- 温度与性格：暖；人间味、克制、诗意。
- 适用：日常生活科学、茶与饮食文化、儿童行为观察、季节物候、生活哲学；不适用：宏大叙事与高饱和视觉冲击。与库内水墨四条划界：丰子恺是毛笔「漫画」——人物小品 + 题字 + 一两笔淡彩，无山水、无禅意留白经营。

## 二、复刻钥匙（三把）

- 钥匙一：毛笔提按的速写线 + 无面目人物——快而准，不描不改，无面目而神态俱足。
- 钥匙二：一两笔淡彩点到即止（衣衫一抹花青、灯笼一点朱磦），绝不满涂。
- 钥匙三：方形小品 + 竖排题字的版式，一方小印收束。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5EFDE | rice paper | 元书纸米底 |
| 主色 | #5A7290 | indigo wash | 花青一抹 |
| 次色 | #8A9B6E | tea green | 茶绿 |
| 强调一 | #C25139 | vermilion drop | 朱磦一点 |
| 强调二 | #D9C6A0 | ochre | 赭石辅助 |
| 墨 | #33302A | brush ink | 松烟墨线 |

- 规律：墨线为主体，色是「点到即止」的一两笔淡彩；绝不满涂；纸色大面积呼吸。

## 四、光线模型

- 纸面平光，无光影经营；时间感靠题字与物象（灯、月、柳）暗示。英文锚点：flat paper light, time of day implied by objects not lighting。

## 五、质感与瑕疵参数

- 主纹理：元书纸纤维 + 墨色干湿；颗粒等级 2（rice paper fiber, dry-wet ink variation）。
- 边缘品质：毛笔提按的书写性边缘；做旧等级：民国册页温润纸色。

## 六、形状与线条

- 毛笔提按的书写性线条（快而准，不描不改）；人物常无面目却神态俱足；景物取「檐角一枝」的局部剪裁。

## 七、材质媒介宣称

- mediumClaim：calligraphic brush line with dry-wet ink variation and one or two pale color touches on rice paper。人 = 数笔写成；茶烟 = 一线淡墨。

## 八、构图版式

- 方形小品画幅；一角取景大片留白；人物二三、道具一二；竖排题字 + 一方小印收束；视线平和如邻人旁观。

## 九、字体图文

- 标题与题字：楷体（题字气质，竖排）；正文：楷体 / 思源宋体。图内默认 no text，题字由渲染层竖排叠加，避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese lyric brush cartoon in the style of Feng Zikai, 1930s Zikai Manhua album leaf, a few calligraphic brush lines catching one everyday moment, figures often faceless yet full of feeling, light ink with one or two pale color touches, rice paper #F5EFDE, brush ink #33302A, tea green #8A9B6E, indigo wash #5A7290 and a single drop of vermilion #C25139, flat paper light, generous emptiness around a small intimate scene, a vertical line of handwritten caption completing the page, humane gentle wit"
- 负面短语："no detailed realistic rendering, no full-page color fills, no photorealism, no 3D render, no manga style, no bold outlines, no saturated palette, no dramatic lighting, no perspective depth, no clutter, no text, no watermark"
- 色板行："Palette: rice paper #F5EFDE, indigo wash #5A7290, tea green #8A9B6E, vermilion drop #C25139, ochre #D9C6A0, brush ink #33302A"
- 冲突禁词：detailed / full color / manga / bold outline / saturated / dramatic。

## 十一、动效人格

- 能量档位：calm；缓动人格：毛笔提按派——power1.inOut 书写性节奏，落笔即停不描不改。
- 入场：ent-draw-on（毛笔线写出人物）、ent-blur-focus（淡彩晕上）、ent-text-cascade（题字逐字写出）。
- 转场：trn-defocus-dissolve（翻册页）、trn-ma-beat（空拍静场）；禁忌：满屏运动、快切、色彩铺满动画。

## 十二、验收清单

- [ ] 1. 墨线为主体，淡彩不超过两笔。
- [ ] 2. 人物无面目细节但神态可读。
- [ ] 3. 留白 ≥50%，一角取景。
- [ ] 4. 竖排题字位在场（或预留）。
- [ ] 5. 无山水经营、无透视纵深。
- [ ] 6. 眯眼测试：小品重心偏于一角，画面呼吸从容。
`,
    builtIn: true,
  },
  {
    id: 'il-cai-gao-gouache',
    name: '蔡皋民间厚彩',
    nameEn: 'Cai Gao Folk Gouache',
    category: '绘本传统',
    description:
      '厚厚的颜料里长出一个民间故事：红与黑压得住邪，桃花粉与田野绿又暖得住人。不透明水粉厚涂、颜色像从土里长出来，朴拙圆脸的民间造型——泥土气的生命力。',
    suitableFor: '农耕与植物、民间故事中的生态观、乡土建筑、童年心理、传统色彩学',
    palette: {
      bg: '#EAD9B4',
      primary: '#6E8B4E',
      secondary: '#D19E3F',
      accent: ['#B5322A', '#E39BA0'],
    },
    fonts: { display: '楷体 Bold（民间题字气）', body: '楷体 / 思源宋体' },
    mood: ['泥土气', '生命力', '朴拙', '温热'],
    forbidden: [
      '禁止透明水彩化（厚涂不透明是工艺身份）',
      '禁止颜色脱离土色系（再艳的红也要沉得住）',
      '禁止人物精致化（朴拙圆脸是民间基因）',
      '禁止画面稀疏（民间叙事的密度感必须在）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '厚彩生长派：power2.inOut 沉稳有土气，元素像从颜料里长出来，无轻飘',
      entranceStyle: '遮罩揭示（ent-mask-reveal）厚彩块面层层铺上 + 自下升起（ent-rise）花木人群从田野长出',
      transitionStyle: '遮挡擦除（trn-occlusion-wipe）前景花树扫过换景 + 色彩继承（trn-color-carry）红黑与粉绿双谱切换',
      notes: '花木密植按列表错峰（cho-stagger-list）生长；边角小生灵挂漂浮微动（amb-float-drift）埋伏笔；主角以色彩强度突出而非位置',
    },
    mediumClaim: 'thick opaque gouache with visible naive brushwork and layered impasto texture',
    texture: {
      heroTexture: '厚水粉笔触、颜料堆叠的手涂拙感',
      secondary: ['纸板肌理', '绣片般密植的花木图案'],
      grainLevel: 3,
      grainPromptWord: 'visible naive brushwork, layered impasto texture, earthy folk-art surface',
      edgeQuality: '厚色面与深色勾勒共同塑形，无钢笔轮廓',
      agingLevel: '民间美术的温热手作面',
    },
    lighting: {
      model: '从颜料内部透出的暖环境光，无单一光源；夜戏用红黑对撞代替明暗',
      shadow: '无投影体系；戏剧感来自红黑对比',
      gradeName: 'earth-glow-folk',
    },
    eraArtifacts: ['手涂颜料的堆叠痕迹'],
    promptKit: {
      styleSuffix:
        'Chinese folk picture book gouache in the style of Cai Gao, 2026 Hans Christian Andersen Award illustrator, thick opaque paint with visible naive brushwork, folk-art figures with earthy faces amid blossoming fields, dramatic red-and-black folklore pages or peach-blossom pastorals, palette of earth cream #EAD9B4, folk red #B5322A, deep brown-black #2E2119, peach pink #E39BA0, field green #6E8B4E and ochre gold #D19E3F, warm ambient light glowing from within the paint, dense patterned fullness balanced by childlike simplicity, textured impasto surface, rooted vital joy',
      negativePrompt:
        'no clean vector shapes, no outlines, no photorealism, no 3D render, no pastel washed-out palette, no digital gradient, no manga style, no thin transparent watercolor, no minimalist emptiness, no cold clinical tones, no text, no watermark',
      paletteLine:
        'Palette: earth cream #EAD9B4, field green #6E8B4E, ochre gold #D19E3F, folk red #B5322A, peach pink #E39BA0, deep brown-black #2E2119',
      bannedWords: ['vector', 'outline', 'pastel', 'transparent watercolor', 'minimalist', 'clinical'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EAD9B4',
        '--primary': '#6E8B4E',
        '--secondary': '#D19E3F',
        '--accent': '#B5322A',
        '--accent-2': '#E39BA0',
        '--ink': '#2E2119',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '拙朴而有生命力，像厚颜料里长出来的一个民间故事',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'rooted vital joy, dense patterned fullness balanced by childlike simplicity',
    },
    temperature: {
      axis: 'warm',
      register: 'earthen-warm',
      kelvinHint: '',
      promptWords: 'earth-toned warmth glowing from folk red, peach pink and field green',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'thick gouache impasto on board',
      imperfection: 'visible naive brushwork and layered paint ridges',
      promptWords: 'thick opaque gouache with visible naive brushwork, layered impasto texture',
    },
    referenceAnchors: [
      { term: 'Cai Gao folk gouache picture book', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: '蔡皋为在世作者（2026 安徒生奖得主），人名锚谨慎使用，必要时以工艺词独立成立；该锚会拖入湖湘民间花树密植与朴拙圆脸人物母题' },
      { term: 'Chinese folk-art opaque gouache painting', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '会追加泥塑感人物与满构图田园叙事倾向' },
    ],
    lightingScript: {
      keySource: 'warm ambient glow from within the paint',
      direction: 'nondirectional',
      quality: 'soft',
      fillAndShadow: 'no single light source, night drama told by red-black contrast',
      rim: 'none',
      atmosphere: 'earthy festival air',
      contrastRatio: 'color-strength contrast instead of light ratio',
      promptLine: 'warm ambient light glowing from within the paint, drama through red-black contrast instead of lighting',
    },
    feelLexicon: [
      { feel: '土里长出', channel: 'color', promptPhrase: 'every color tempered with earth, folk red and ochre gold sunk into soil tones', avoidWords: ['clean digital color', 'pastel wash'] },
      { feel: '红黑压邪', channel: 'color', promptPhrase: 'dramatic folk red against deep brown-black folklore darkness', avoidWords: ['cold clinical tones'] },
      { feel: '满而有路', channel: 'composition', promptPhrase: 'densely planted fields and blossoms with a breathing path for the eye', avoidWords: ['minimalist emptiness'] },
    ],
    negativeDiscipline: [
      { avoid: 'thin transparent watercolor', insteadSay: 'thick opaque gouache with visible impasto brushwork', severity: 'hard' },
      { avoid: 'refined delicate figures', insteadSay: 'naive clay-like round faces with folk sincerity', severity: 'hard' },
      { avoid: 'sparse empty layout', insteadSay: 'full folk-narrative density with a clear visual path', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：厚涂不透明水粉、土色系底、红黑戏剧或粉绿田园双谱、朴拙圆脸造型。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the impasto folk craft and earthy palette, change only the story moment。',
    design: `# DESIGN：蔡皋民间厚彩（il-cai-gao-gouache）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：厚厚的颜料里长出一个民间故事——红与黑压得住邪，桃花粉与田野绿又暖得住人。
- 来源考证：蔡皋（1946-），2026 年国际安徒生奖插画家奖得主（中国首位）；《荒原狐精》（今名《宝儿》）1993 年获 BIB 布拉迪斯拉发金苹果奖（中国第一人），与松居直合作《桃花源的故事》插图入选日本小学教材；以不透明水粉厚涂融民间美术与现代表现。
- 一句话 DNA：厚涂水粉的可见笔触与土色系，红黑戏剧/粉绿田园的双面色谱，朴拙民间造型 + 满而有路的构图。
- 温度与性格：暖；泥土气、生命力、拙中见真。
- 适用：农耕与植物、民间故事中的生态观、乡土建筑、童年心理、传统色彩学；不适用：冷淡极简与精致都市题材。与 warm-storybook 划界：那是奶油色圆角的睡前泛型，本条是有名有姓的民间厚彩戏剧。

## 二、复刻钥匙（三把）

- 钥匙一：厚涂水粉的可见笔触与土色系——一切色都掺一点土色，颜色像从土里长出来。
- 钥匙二：红黑戏剧 / 粉绿田园的双面色谱。
- 钥匙三：朴拙民间造型（泥塑般圆脸短身）+ 满而有路的构图。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EAD9B4 | earth cream | 土陶奶底 |
| 主色 | #6E8B4E | field green | 田野绿 |
| 次色 | #D19E3F | ochre gold | 赭金 |
| 强调一 | #B5322A | folk red | 民间红 |
| 强调二 | #E39BA0 | peach pink | 桃花粉 |
| 深色 | #2E2119 | deep brown-black | 深褐黑 |

- 规律：厚涂不透明水粉；红黑撞出戏剧、粉绿托出田园；笔触保留手涂的拙。

## 四、光线模型

- 从颜料内部透出的暖环境光，无单一光源；夜戏用红黑对撞代替明暗。英文锚点：warm ambient glow from within the paint, drama through red-black contrast instead of lighting。

## 五、质感与瑕疵参数

- 主纹理：厚水粉笔触、颜料堆叠；颗粒等级 3（visible naive brushwork, layered impasto texture）。
- 边缘品质：厚色面与深色勾勒共同塑形；做旧等级：民间美术温热手作面。

## 六、形状与线条

- 无钢笔轮廓；人物朴拙（民间泥塑般的圆脸短身）；花木密植如绣片；画面常画满但有呼吸的路径。

## 七、材质媒介宣称

- mediumClaim：thick opaque gouache with visible naive brushwork and layered impasto texture。田野 = 密植花木绣片；夜 = 红黑对撞。

## 八、构图版式

- 满构图的民间叙事密度；主角以色彩强度而非位置突出；俯视田园全景与近景人物交替；边角常有小生灵埋伏笔。

## 九、字体图文

- 标题：楷体 Bold（民间题字气）；正文：楷体 / 思源宋体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese folk picture book gouache in the style of Cai Gao, 2026 Hans Christian Andersen Award illustrator, thick opaque paint with visible naive brushwork, folk-art figures with earthy faces amid blossoming fields, dramatic red-and-black folklore pages or peach-blossom pastorals, palette of earth cream #EAD9B4, folk red #B5322A, deep brown-black #2E2119, peach pink #E39BA0, field green #6E8B4E and ochre gold #D19E3F, warm ambient light glowing from within the paint, dense patterned fullness balanced by childlike simplicity, textured impasto surface, rooted vital joy"
- 负面短语："no clean vector shapes, no outlines, no photorealism, no 3D render, no pastel washed-out palette, no digital gradient, no manga style, no thin transparent watercolor, no minimalist emptiness, no cold clinical tones, no text, no watermark"
- 色板行："Palette: earth cream #EAD9B4, field green #6E8B4E, ochre gold #D19E3F, folk red #B5322A, peach pink #E39BA0, deep brown-black #2E2119"
- 冲突禁词：vector / outline / pastel / transparent watercolor / minimalist / clinical。

## 十一、动效人格

- 能量档位：medium；缓动人格：厚彩生长派——power2.inOut 沉稳有土气，元素像从颜料里长出来。
- 入场：ent-mask-reveal（厚彩块面层层铺上）、ent-rise（花木人群从田野长出）；群组：cho-stagger-list（花木密植生长）；环境：amb-float-drift（边角小生灵）。
- 转场：trn-occlusion-wipe（前景花树扫过）、trn-color-carry（红黑与粉绿双谱切换）；禁忌：轻飘漂浮、干净矢量变形、冷色调闪切。

## 十二、验收清单

- [ ] 1. 厚涂不透明质感成立，笔触可见。
- [ ] 2. 一切颜色沉在土色系里，无荧光色。
- [ ] 3. 人物朴拙圆脸短身，不精致化。
- [ ] 4. 画面满而有路，密度感在。
- [ ] 5. 红黑戏剧或粉绿田园的色谱取向明确。
- [ ] 6. 眯眼测试：主角靠色彩强度跳出。
`,
    builtIn: true,
  },
  {
    id: 'il-anno-journey',
    name: '安野旅之淡彩',
    nameEn: 'Anno Wandering Watercolor',
    category: '绘本传统',
    description:
      '从山坡上俯瞰一座欧洲小镇，淡淡的水彩里藏着几百个小人各忙各的，还有名画与童话彩蛋等你找。细钢笔线负责一切形、色彩民主如大地——安静缜密的漫游者视角。',
    suitableFor: '地理与聚落、数学与错觉、历史横断面、农业与土地利用、寻找式互动科普',
    palette: {
      bg: '#F8F4E8',
      primary: '#9BAF7C',
      secondary: '#C3D5DC',
      accent: ['#BC8262', '#E3CE9E'],
    },
    fonts: { display: '思源宋体 Light（旅行手记衬线）', body: '思源宋体 / 楷体' },
    mood: ['安静', '缜密', '漫游', '平等'],
    forbidden: [
      '禁止出现主角级大人物（人人都是 5mm 的平等市民）',
      '禁止饱和色跳出（一切色沉在纸白里）',
      '禁止单点透视戏剧化（温和俯瞰散点是身份）',
      '禁止画面留白过半（密度即漫游乐趣）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '漫游俯瞰派：power1.inOut 匀缓横移如散步，数百小人各自小步循环，无主角特写',
      entranceStyle: '模糊聚焦（ent-blur-focus）淡彩罩染显影 + 列表错峰（cho-stagger-list）小人逐批开始活动',
      transitionStyle: '世界横移（trn-world-pan）沿道路河流蜿蜒推进——整场理想态是一次不停的缓慢漫游',
      notes: '镜头横摇（cam-pan）沿动线慢读；无中心焦点，禁推近特写单人；彩蛋以静置细节存在，不做强调动画',
    },
    mediumClaim: 'fine steady pen line with pale transparent watercolor washes and meticulous miniature detail',
    texture: {
      heroTexture: '水彩纸纹 + 淡彩沉淀',
      secondary: ['细钢笔线的微缩精密'],
      grainLevel: 1,
      grainPromptWord: 'soft paper grain, pale transparent washes',
      edgeQuality: '细而稳的钢笔线负责一切形，水彩薄罩不压线',
      agingLevel: '1970s 旅行绘本的温和印刷',
    },
    lighting: {
      model: '均匀的柔和天光，无投影或极浅影',
      shadow: '无影或最浅软影（shadowless or faintest soft shadows）',
      gradeName: 'even-gentle-daylight',
    },
    eraArtifacts: ['1970s 旅行绘本印刷感'],
    promptKit: {
      styleSuffix:
        'wordless travel picture book spread in the style of Mitsumasa Anno, 1977 Anno\u0027s Journey, high bird\u0027s-eye view over a European village, fine steady pen line with pale transparent watercolor, hundreds of tiny inhabitants each mid-story, hidden visual jokes woven into rooftops and fields, soft palette of paper white #F8F4E8, pen gray-brown #5D5546, field green #9BAF7C, roof clay #BC8262, pale sky #C3D5DC and wheat #E3CE9E, even gentle daylight, meandering roads guiding a slow reading path, quiet mathematical serenity',
      negativePrompt:
        'no bold saturated colors, no thick outlines, no dramatic lighting, no photorealism, no 3D render, no single hero focus, no anime style, no empty minimalism, no dark mood, no gradient sky, no text, no watermark',
      paletteLine:
        'Palette: paper white #F8F4E8, field green #9BAF7C, pale sky #C3D5DC, roof clay #BC8262, wheat #E3CE9E, pen gray-brown #5D5546',
      bannedWords: ['saturated', 'thick outline', 'dramatic', 'hero', 'dark', 'gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F8F4E8',
        '--primary': '#9BAF7C',
        '--secondary': '#C3D5DC',
        '--accent': '#BC8262',
        '--accent-2': '#E3CE9E',
        '--ink': '#5D5546',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '安静而缜密，像山坡上俯瞰的一座藏着几百个故事的小镇',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'quiet mathematical serenity, meandering roads guiding a slow reading path',
    },
    temperature: {
      axis: 'mixed',
      register: 'wanderer-mild',
      kelvinHint: '',
      promptWords: 'pale paper daylight over field green and clay rooftops',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'soft watercolor paper',
      imperfection: 'pale wash sedimentation under steady pen line',
      promptWords: 'fine steady pen line with pale transparent watercolor washes, soft paper grain',
    },
    referenceAnchors: [
      { term: 'Mitsumasa Anno wordless journey spread', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '安野锚会自动铺满数百个 5mm 小人并往屋顶田野藏名画童话彩蛋，聚焦单主体镜头需声明焦点纪律' },
      { term: 'European village bird-s-eye watercolor', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加蜿蜒道路与教堂尖顶的欧陆聚落母题' },
    ],
    lightingScript: {
      keySource: 'even gentle daylight from above',
      direction: 'top-down diffuse',
      quality: 'soft',
      fillAndShadow: 'shadowless or faintest soft shadows',
      rim: 'none',
      atmosphere: 'clear countryside air',
      contrastRatio: 'low 2:1, everything legible',
      promptLine: 'even gentle daylight from above, shadowless or faintest soft shadows',
    },
    feelLexicon: [
      { feel: '漫游俯瞰', channel: 'composition', promptPhrase: 'high bird-s-eye view with meandering roads and rivers guiding the eye', avoidWords: ['single-point drama', 'hero focus'] },
      { feel: '平等市民', channel: 'composition', promptPhrase: 'hundreds of tiny inhabitants each mid-story, no protagonist', avoidWords: ['large foreground figure'] },
      { feel: '纸白统一', channel: 'color', promptPhrase: 'pale transparent washes all settled into paper white', avoidWords: ['saturated pop colors'] },
    ],
    negativeDiscipline: [
      { avoid: 'hero-scale foreground figures', insteadSay: 'everyone equally tiny at map scale', severity: 'hard' },
      { avoid: 'saturated colors jumping out', insteadSay: 'pale low-saturation washes unified in paper white', severity: 'hard' },
      { avoid: 'dramatic single-point perspective', insteadSay: 'gentle high-viewpoint scattered perspective like a soft axonometric', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：高视点散点俯瞰、细钢笔线+极淡透明水彩、无主角密度、道路河流动线。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the bird-s-eye calm and pale washes, change only the terrain。',
    design: `# DESIGN：安野旅之淡彩（il-anno-journey）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：从山坡上俯瞰一座欧洲小镇，淡淡的水彩里藏着几百个小人各忙各的，还有名画与童话彩蛋等你找。
- 来源考证：安野光雅（1926-2020），日本绘本大师、1984 年国际安徒生奖得主；《旅之绘本》系列（1977-2022，共 10 卷）以无字俯瞰漫游画遍欧洲与世界；《奇妙国》（1968）玩视错觉，数学科普绘本亦成体系。
- 一句话 DNA：高视点散点俯瞰的小镇地形，细钢笔线 + 极淡透明水彩，数百微型居民与藏在画里的彩蛋。
- 温度与性格：中性偏暖；安静、缜密、漫游者。
- 适用：地理与聚落、数学与错觉、历史横断面、农业与土地利用、寻找式互动科普；不适用：单主角叙事与戏剧化光影。与 watercolor-pastoral 划界：那是不透明海报颜料的大笔背景美术，本条是细钢笔 + 透明淡彩的微缩地形志。

## 二、复刻钥匙（三把）

- 钥匙一：高视点散点俯瞰的小镇地形（近于轴测的温和俯瞰）。
- 钥匙二：细钢笔线 + 极淡透明水彩——钢笔负责一切形，水彩薄罩不压线。
- 钥匙三：数百微型居民（5mm 小人各有动作）与藏在画里的彩蛋。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F8F4E8 | paper white | 纸白 |
| 主色 | #9BAF7C | field green | 田野绿 |
| 次色 | #C3D5DC | pale sky | 淡空蓝 |
| 强调一 | #BC8262 | roof clay | 陶土屋顶 |
| 强调二 | #E3CE9E | wheat | 麦色 |
| 墨线 | #5D5546 | pen gray-brown | 灰褐钢笔 |

- 规律：极淡的透明水彩多色并存但整体低饱和统一在纸白里；无主角色，色彩民主如大地本身。

## 四、光线模型

- 均匀的柔和天光，无投影或极浅影。英文锚点：even gentle daylight from above, shadowless or faintest soft shadows。

## 五、质感与瑕疵参数

- 主纹理：水彩纸纹 + 淡彩沉淀；颗粒等级 1（soft paper grain）。
- 边缘品质：细而稳的钢笔线；做旧等级：1970s 旅行绘本温和印刷。

## 六、形状与线条

- 细钢笔线画出建筑、田垄与人群的精确形；数百个 5mm 小人各有动作；透视采用高视点散点。

## 七、材质媒介宣称

- mediumClaim：fine steady pen line with pale transparent watercolor washes and meticulous miniature detail。田垄 = 平行细线；人群 = 微型点景。

## 八、构图版式

- 高视点俯瞰全景；道路与河流做蜿蜒动线引导慢读；无中心焦点（到处都是焦点）；画面边缘故事继续延伸的开放感。

## 九、字体图文

- 标题：思源宋体 Light（旅行手记衬线）；正文：思源宋体 / 楷体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "wordless travel picture book spread in the style of Mitsumasa Anno, 1977 Anno's Journey, high bird's-eye view over a European village, fine steady pen line with pale transparent watercolor, hundreds of tiny inhabitants each mid-story, hidden visual jokes woven into rooftops and fields, soft palette of paper white #F8F4E8, pen gray-brown #5D5546, field green #9BAF7C, roof clay #BC8262, pale sky #C3D5DC and wheat #E3CE9E, even gentle daylight, meandering roads guiding a slow reading path, quiet mathematical serenity"
- 负面短语："no bold saturated colors, no thick outlines, no dramatic lighting, no photorealism, no 3D render, no single hero focus, no anime style, no empty minimalism, no dark mood, no gradient sky, no text, no watermark"
- 色板行："Palette: paper white #F8F4E8, field green #9BAF7C, pale sky #C3D5DC, roof clay #BC8262, wheat #E3CE9E, pen gray-brown #5D5546"
- 冲突禁词：saturated / thick outline / dramatic / hero / dark / gradient。

## 十一、动效人格

- 能量档位：calm；缓动人格：漫游俯瞰派——power1.inOut 匀缓横移如散步。
- 入场：ent-blur-focus（淡彩显影）；群组：cho-stagger-list（小人逐批活动）；镜头：cam-pan（沿动线慢读）。
- 转场：trn-world-pan（沿道路河流蜿蜒推进）——理想态是一次不停的缓慢漫游；禁忌：推近单人特写、戏剧灯光变化、快切。

## 十二、验收清单

- [ ] 1. 高视点散点俯瞰成立，无单点透视戏剧化。
- [ ] 2. 一切色沉在纸白里，无饱和色跳出。
- [ ] 3. 微型居民数量感充足且各有动作。
- [ ] 4. 道路河流形成蜿蜒动线。
- [ ] 5. 密度充足：留白不过半。
- [ ] 6. 眯眼测试：无中心焦点、色彩民主如大地。
`,
    builtIn: true,
  },
  {
    id: 'il-chihiro-watercolor',
    name: '千寻湿彩童影',
    nameEn: 'Chihiro Wet Watercolor',
    category: '绘本传统',
    description:
      '白纸上一朵晕开的水色里浮出一个孩子的脸，轮廓化在水里，眼神却清清楚楚。湿画法色晕互渗、颜料开花，光住在未着色的纸白里——柔软易逝的母性温度。',
    suitableFor: '儿童发展心理、雨与水循环、花卉植物、感官科学、和平教育',
    palette: {
      bg: '#FAF7F0',
      primary: '#8FAECC',
      secondary: '#B49BC8',
      accent: ['#E8A5A0', '#A4C08C'],
    },
    fonts: { display: '楷体（童画手写感）', body: '楷体 / 圆体' },
    mood: ['柔软', '易逝', '母性', '透明'],
    forbidden: [
      '禁止硬边与轮廓线（形必须溶在水里）',
      '禁止黑色入画（最深只到灰褐）',
      '禁止画满背景（留白是空气与光）',
      '禁止儿童比例失真（可爱不靠大头，靠观察）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '湿画渗染派：power2.out 极柔显影，色晕像在湿纸上开花，一切运动可以随时溶掉',
      entranceStyle: '模糊聚焦（ent-blur-focus）水色晕开显影是唯一主角，花与雨滴用漂浮微动（amb-float-drift）点缀',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）色晕互渗换景，禁硬切禁位移转场',
      notes: '人物浮在白纸中央偏上；一图一个孩子一种心情；动画节奏极慢，让水痕有时间呼吸',
    },
    mediumClaim: 'wet-on-wet watercolor blooms dissolving into white paper with delicate dry-brush touches',
    texture: {
      heroTexture: '湿纸晕染、水花沉淀、颜料开花',
      secondary: ['最少的干笔轻线（只给眉眼发丝）'],
      grainLevel: 2,
      grainPromptWord: 'wet-on-wet blooms, granulating washes dissolving into white paper',
      edgeQuality: '形靠水色边界自然形成，无硬边',
      agingLevel: '无（原作纸面的清透）',
    },
    lighting: {
      model: '光即纸白：未着色处就是光，色晕的浓淡就是影',
      shadow: '无投影；影 = 色晕加浓',
      gradeName: 'paper-white-luminous',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'Japanese wet watercolor picture book art in the style of Chihiro Iwasaki, 1960s children\u0027s portraiture, wet-on-wet blooms where flowers and figures dissolve into white paper, a child\u0027s face suggested with the fewest possible strokes, tender palette of paper white #FAF7F0, blush rose #E8A5A0, hydrangea blue #8FAECC, soft violet #B49BC8, young leaf green #A4C08C and gray-brown line #6E6258, light living in the untouched white of the page, floating vignette composition with vast breathing space, delicate granulated washes, fragile luminous innocence',
      negativePrompt:
        'no outlines, no flat color fills, no saturated palette, no black color, no photorealism, no 3D render, no anime cel shading, no hard edges, no full-bleed backgrounds, no dark shadows, no text, no watermark',
      paletteLine:
        'Palette: paper white #FAF7F0, hydrangea blue #8FAECC, soft violet #B49BC8, blush rose #E8A5A0, young leaf green #A4C08C, gray-brown #6E6258',
      bannedWords: ['outline', 'flat fill', 'saturated', 'black', 'hard edge', 'cel shading'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FAF7F0',
        '--primary': '#8FAECC',
        '--secondary': '#B49BC8',
        '--accent': '#E8A5A0',
        '--accent-2': '#A4C08C',
        '--ink': '#6E6258',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '柔软而易逝，像水色晕开处浮出的一张孩子的脸',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'fragile luminous innocence, floating vignette with vast breathing space',
    },
    temperature: {
      axis: 'warm',
      register: 'maternal-warm',
      kelvinHint: '',
      promptWords: 'blush rose and hydrangea blue blooming softly into warm paper white',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'wet watercolor paper',
      imperfection: 'pigment blooms, granulating washes, water-flower edges',
      promptWords: 'wet-on-wet watercolor blooms, granulating washes dissolving into white paper',
    },
    referenceAnchors: [
      { term: 'Chihiro Iwasaki wet watercolor child portrait', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '知弘锚会自动把主体画成儿童与花卉互为背景的人像小品，非人物题材需声明主体；儿童比例极准，勿加大头卡通化' },
      { term: 'Japanese wet-on-wet watercolor picture book', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '会追加雨滴花瓣等抒情点缀元素' },
    ],
    lightingScript: {
      keySource: 'the untouched white of the page as light',
      direction: 'nondirectional',
      quality: 'soft',
      fillAndShadow: 'tone from wash density, no true shadows',
      rim: 'none',
      atmosphere: 'moist tender air',
      contrastRatio: 'very low, deepest tone only gray-brown',
      promptLine: 'light living in the untouched white of the page, tone from wash density',
    },
    feelLexicon: [
      { feel: '形溶于水', channel: 'surface', promptPhrase: 'contours dissolving in wet blooms while the eyes stay clear', avoidWords: ['hard edges', 'outlines'] },
      { feel: '孩子是花', channel: 'color', promptPhrase: 'skin and petals sharing the same blush rose and soft violet washes', avoidWords: ['saturated candy colors'] },
      { feel: '空气留白', channel: 'composition', promptPhrase: 'figure floating in vast paper-white breathing space', avoidWords: ['full backgrounds', 'clutter'] },
    ],
    negativeDiscipline: [
      { avoid: 'hard edges and outlines', insteadSay: 'forms born from wet wash boundaries, only eyes and hair get dry-brush touches', severity: 'hard' },
      { avoid: 'black pigment', insteadSay: 'deepest tone stops at soft gray-brown', severity: 'hard' },
      { avoid: 'filled backgrounds', insteadSay: 'vast untouched paper white as air and light', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：湿画法色晕互渗、干笔只给眉眼、无黑色、大片纸白。湿媒介方差大，每镜 3 候选强制；同章节同批生成并冻结参数；修改声明 keep the wet blooms and white air, change only the child-s gesture。',
    design: `# DESIGN：千寻湿彩童影（il-chihiro-watercolor）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：白纸上一朵晕开的水色里浮出一个孩子的脸，轮廓化在水里，眼神却清清楚楚。
- 来源考证：岩崎知弘（いわさきちひろ，1918-1974），日本童画巨匠；《下雨天看家》（1968）等确立湿画法儿童水彩，逝后其画配《窗边的小豆豆》（1981）成为国民记忆，东京/安昙野设有知弘美术馆。
- 一句话 DNA：湿画法色晕互渗 + 颜料开花，最少干笔只给眉眼，人物浮在大片纸白里的空气感。
- 温度与性格：暖；柔软、易逝感、母性。
- 适用：儿童发展心理、雨与水循环、花卉植物、感官科学、和平教育；不适用：硬朗图形与暗调题材。与 mono-no-aware / watercolor-pastoral 划界：那两条是动画淡彩胶片与不透明背景美术，本条是湿画法人像小品的纸上原作。

## 二、复刻钥匙（三把）

- 钥匙一：湿画法色晕互渗 + 颜料开花（granulation blooms）。
- 钥匙二：最少干笔只给眉眼发丝——形溶于水，神藏于眼。
- 钥匙三：人物浮在大片纸白里的空气感，白纸负空间占一半以上。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #FAF7F0 | paper white | 纸白即光 |
| 主色 | #8FAECC | hydrangea blue | 绣球蓝 |
| 次色 | #B49BC8 | soft violet | 软紫 |
| 强调一 | #E8A5A0 | blush rose | 腮红玫瑰 |
| 强调二 | #A4C08C | young leaf green | 嫩叶绿 |
| 轻线 | #6E6258 | gray-brown | 灰褐（极少量） |

- 规律：湿画法花朵般的色晕彼此渗染；肤色与花色同源（孩子是花）；无黑色。

## 四、光线模型

- 光即纸白：未着色处就是光，色晕的浓淡就是影。英文锚点：light lives in the untouched white of the page, tone from wash density。

## 五、质感与瑕疵参数

- 主纹理：湿纸晕染、水花沉淀、颜料开花；颗粒等级 2（wet-on-wet blooms, granulating washes）。
- 边缘品质：形靠水色边界自然形成，无硬边；做旧等级：无。

## 六、形状与线条

- 仅眉眼发丝用最少的干笔轻线；儿童比例精准（能画出十个月与一岁的区别）；花卉与孩子互为背景。

## 七、材质媒介宣称

- mediumClaim：wet-on-wet watercolor blooms dissolving into white paper with delicate dry-brush touches。雨 = 竖向水痕；花 = 色晕重叠。

## 八、构图版式

- 漂浮小品（人物悬在白纸中央偏上）；大面积留白做空气；一图一个孩子一种心情；花与雨滴稀疏点缀。

## 九、字体图文

- 标题：楷体（童画手写感）；正文：楷体 / 圆体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "Japanese wet watercolor picture book art in the style of Chihiro Iwasaki, 1960s children's portraiture, wet-on-wet blooms where flowers and figures dissolve into white paper, a child's face suggested with the fewest possible strokes, tender palette of paper white #FAF7F0, blush rose #E8A5A0, hydrangea blue #8FAECC, soft violet #B49BC8, young leaf green #A4C08C and gray-brown line #6E6258, light living in the untouched white of the page, floating vignette composition with vast breathing space, delicate granulated washes, fragile luminous innocence"
- 负面短语："no outlines, no flat color fills, no saturated palette, no black color, no photorealism, no 3D render, no anime cel shading, no hard edges, no full-bleed backgrounds, no dark shadows, no text, no watermark"
- 色板行："Palette: paper white #FAF7F0, hydrangea blue #8FAECC, soft violet #B49BC8, blush rose #E8A5A0, young leaf green #A4C08C, gray-brown #6E6258"
- 冲突禁词：outline / flat fill / saturated / black / hard edge / cel shading。

## 十一、动效人格

- 能量档位：calm；缓动人格：湿画渗染派——power2.out 极柔显影，色晕像在湿纸上开花。
- 入场：ent-blur-focus（水色晕开显影是唯一主角）；环境：amb-float-drift（花与雨滴）。
- 转场：trn-defocus-dissolve（色晕互渗换景）；禁忌：硬切、位移转场、任何硬边图形动画。

## 十二、验收清单

- [ ] 1. 无轮廓线无硬边，形溶在水色里。
- [ ] 2. 画面无黑色，最深到灰褐。
- [ ] 3. 白纸负空间 ≥50%。
- [ ] 4. 儿童比例观察准确，不靠大头卖萌。
- [ ] 5. 干笔仅用于眉眼发丝。
- [ ] 6. 眯眼测试：色晕如花开，眼神焦点清晰。
`,
    builtIn: true,
  },
  {
    id: 'il-klein-jetage',
    name: '克莱因喷气海报',
    nameEn: 'Klein Jet-Age Mosaic',
    category: '插画大师',
    description:
      '整座不夜城炸成漫天彩色纸屑，一个巨大的剪影稳稳压住这场烟花。深夜底上高饱和色块自体发光、密度向焦点聚集——喷气时代的乐观与爵士节奏。',
    suitableFor: '航空史、城市能源与灯光、旅游经济学、光学与色彩感知、大都市系统',
    palette: {
      bg: '#101C33',
      primary: '#F2EDE2',
      secondary: '#3FB8CF',
      accent: ['#E33E30', '#F5C63C'],
    },
    fonts: { display: '思源黑体 Heavy（手绘美术字海报感）', body: '思源黑体 / MiSans' },
    mood: ['乐观', '烟花感', '爵士', '不夜城'],
    forbidden: [
      '禁止把城市画实（城市必须溶解为色屑）',
      '禁止没有统摄性大剪影（烟花需要锚）',
      '禁止色屑均匀铺满（密度要向焦点聚集）',
      '禁止日光场景（这是不夜城语法）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '爵士切分派：power3.out 色屑快闪落位，节奏踩切分音，大剪影纹丝不动',
      entranceStyle: '列表错峰（cho-stagger-list）色屑群如烟花逐簇亮起 + 弹性放大（ent-pop-scale）色块弹跳登场，大剪影用遮罩揭示（ent-mask-reveal）沉稳压场',
      transitionStyle: '闪切（trn-flash-cut）配爵士重音 + 缩放穿越（trn-zoom-through）扎进色屑焦点',
      notes: '色屑挂光晕呼吸（amb-glow-pulse）错峰闪烁禁齐闪；密度动画始终向焦点聚集；剪影层永远静止做锚',
    },
    mediumClaim: 'flat screenprint poster with confetti mosaic of glowing color chips',
    texture: {
      heroTexture: '丝网印刷平涂 + 发光色屑马赛克',
      secondary: ['世纪中叶海报纸微纹'],
      grainLevel: 1,
      grainPromptWord: 'flat screenprint finish, mid-century poster paper grain',
      edgeQuality: '色块矩形边缘干脆，大剪影平涂无轮廓',
      agingLevel: '1950s 石印海报的温和纸感',
    },
    lighting: {
      model: '夜城之光由色块自体发出（无光源绘制），暗底衬亮片',
      shadow: '无投影；暗夜底即对比',
      gradeName: 'night-mosaic-glow',
    },
    eraArtifacts: ['1950s 石印海报纸感', '手绘美术字标题带位'],
    promptKit: {
      styleSuffix:
        '1950s jet-age airline travel poster in the style of David Klein, TWA Times Square era, a city dissolved into a confetti mosaic of glowing color rectangles, one monumental dark silhouette anchoring the fireworks, midnight ground #101C33 with neon red #E33E30, taxi yellow #F5C63C, cyan #3FB8CF, magenta #D6568C and paper white #F2EDE2 sparks, night glow radiating from the color chips themselves, bold vertical poster composition with a hand-lettered display type zone, flat screenprint finish, exuberant mid-century optimism',
      negativePrompt:
        'no photorealism, no gradient sky, no outlines, no 3D render, no realistic architecture detail, no muted pastel palette, no film grain heaviness, no daylight scenes, no cluttered typography, no lens flare, no text, no watermark',
      paletteLine:
        'Palette: midnight blue #101C33, paper white #F2EDE2, cyan #3FB8CF, neon red #E33E30, taxi yellow #F5C63C, magenta #D6568C',
      bannedWords: ['photorealistic', 'gradient sky', 'outline', 'daylight', 'pastel', 'lens flare'],
    },
    rendering: {
      cssVars: {
        '--bg': '#101C33',
        '--primary': '#F2EDE2',
        '--secondary': '#3FB8CF',
        '--accent': '#E33E30',
        '--accent-2': '#F5C63C',
        '--magenta': '#D6568C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '乐观而烟花，像整座不夜城炸成漫天彩色纸屑',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'exuberant mid-century optimism, confetti mosaic energy anchored by one monumental silhouette',
    },
    temperature: {
      axis: 'mixed',
      register: 'jazz-night-glow',
      kelvinHint: '',
      promptWords: 'midnight blue depth lit by warm neon red and taxi yellow chips',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'screenprint poster stock',
      imperfection: 'mid-century poster paper grain under flat inks',
      promptWords: 'flat screenprint finish, mid-century poster paper grain',
    },
    referenceAnchors: [
      { term: 'David Klein jet-age travel poster', type: 'deceasedArtist', strength: 'primary', legality: 'safe', contentLeak: '克莱因锚会拖入时代广场式霓虹街谷与航空公司标题带，非城市题材需声明主体剪影' },
      { term: '1950s screenprint airline poster', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会追加手绘美术字标语区与竖版海报版式倾向' },
    ],
    lightingScript: {
      keySource: 'the color chips themselves emit the night-city glow',
      direction: 'radial from the confetti field',
      quality: 'flat',
      fillAndShadow: 'dark ground works as contrast, no drawn light source',
      rim: 'none',
      atmosphere: 'festive night air',
      contrastRatio: 'high chip-on-night contrast',
      promptLine: 'night-city glow radiating from the color chips themselves, dark ground as contrast',
    },
    feelLexicon: [
      { feel: '城市化解', channel: 'composition', promptPhrase: 'a city dissolved into a confetti mosaic of glowing color rectangles', avoidWords: ['realistic architecture detail'] },
      { feel: '剪影锚点', channel: 'composition', promptPhrase: 'one monumental dark silhouette anchoring the fireworks', avoidWords: ['scattered focus'] },
      { feel: '爵士节奏', channel: 'composition', promptPhrase: 'chip density flowing toward the focal point like syncopated rhythm', avoidWords: ['even distribution'] },
    ],
    negativeDiscipline: [
      { avoid: 'realistic city rendering', insteadSay: 'city dissolved into glowing color-chip mosaic', severity: 'hard' },
      { avoid: 'missing anchor silhouette', insteadSay: 'one flat monumental silhouette pinning the composition', severity: 'hard' },
      { avoid: 'evenly scattered chips', insteadSay: 'chip density gathering toward the focus and thinning outward', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：午夜蓝底、发光色屑马赛克、一个统摄大剪影、色块密度向焦点聚集。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the confetti mosaic and anchor silhouette, change only the destination。',
    design: `# DESIGN：克莱因喷气海报（il-klein-jetage）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：整座不夜城炸成了漫天彩色纸屑，一个巨大的剪影（教堂/雕像/飞机）稳稳压住这场烟花。
- 来源考证：大卫·克莱因（David Klein，1918-2005），1955-1965 年为环球航空（TWA）绘制系列目的地海报，纽约时代广场一幅被 MoMA 永久收藏：城市溶解成发光的色纸屑马赛克，是喷气时代乐观主义的视觉图腾。
- 一句话 DNA：发光色屑马赛克的城市化解 + 午夜蓝底与一个平涂大剪影锚点 + 色块密度的透视流向。
- 温度与性格：中性偏冷（夜底暖光）；乐观、烟花感、爵士节奏。
- 适用：航空史、城市能源与灯光、旅游经济学、光学与色彩感知、大都市系统；不适用：日光场景与写实建筑。与 ds-deco-futurism 划界：那是 1930s 放射线 + 拱形字的装饰派旅行海报，本条是 1950s 抽象表现主义化的色屑马赛克。

## 二、复刻钥匙（三把）

- 钥匙一：发光色屑马赛克的城市化解——城市必须溶解为矩形色块群。
- 钥匙二：午夜蓝底 + 一个平涂大剪影锚点，静与密对撞。
- 钥匙三：色块密度的透视流向（向灭点汇聚暗示街道，向焦点聚集向外衰减）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #101C33 | midnight blue | 午夜蓝夜底 |
| 主色 | #F2EDE2 | paper white | 纸白高光屑 |
| 次色 | #3FB8CF | cyan | 青色屑 |
| 强调一 | #E33E30 | neon red | 霓虹红屑 |
| 强调二 | #F5C63C | taxi yellow | 出租黄屑 |
| 辅助 | #D6568C | magenta | 品红屑 |

- 规律：深夜底上散布高饱和小色块（矩形为主），色块本身就是光源；色块密度从焦点向外衰减。

## 四、光线模型

- 夜城之光由色块自体发出（无光源绘制），暗底衬亮片。英文锚点：night-city glow radiating from the color chips themselves, dark ground as contrast。

## 五、质感与瑕疵参数

- 主纹理：丝网印刷平涂 + 色屑马赛克；颗粒等级 1（flat screenprint finish, mid-century poster paper grain）。
- 边缘品质：色块矩形边缘干脆；做旧等级：1950s 石印海报温和纸感。

## 六、形状与线条

- 无轮廓；主体是一个平涂大剪影 + 周围抖动的小矩形色块群；色块排列有透视流向；手绘美术字标题带。

## 七、材质媒介宣称

- mediumClaim：flat screenprint poster with confetti mosaic of glowing color chips。霓虹灯 = 色屑；车流 = 色块流向。

## 八、构图版式

- 竖版海报构图；大剪影居中或压边、色屑群做背景烟花；顶部或底部留美术字带；密（色屑）与静（剪影/夜空）对撞。

## 九、字体图文

- 标题：思源黑体 Heavy（手绘美术字海报感）；正文：思源黑体 / MiSans。图内默认 no text，标题带由渲染层叠加，避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "1950s jet-age airline travel poster in the style of David Klein, TWA Times Square era, a city dissolved into a confetti mosaic of glowing color rectangles, one monumental dark silhouette anchoring the fireworks, midnight ground #101C33 with neon red #E33E30, taxi yellow #F5C63C, cyan #3FB8CF, magenta #D6568C and paper white #F2EDE2 sparks, night glow radiating from the color chips themselves, bold vertical poster composition with a hand-lettered display type zone, flat screenprint finish, exuberant mid-century optimism"
- 负面短语："no photorealism, no gradient sky, no outlines, no 3D render, no realistic architecture detail, no muted pastel palette, no film grain heaviness, no daylight scenes, no cluttered typography, no lens flare, no text, no watermark"
- 色板行："Palette: midnight blue #101C33, paper white #F2EDE2, cyan #3FB8CF, neon red #E33E30, taxi yellow #F5C63C, magenta #D6568C"
- 冲突禁词：photorealistic / gradient sky / outline / daylight / pastel / lens flare。

## 十一、动效人格

- 能量档位：high；缓动人格：爵士切分派——power3.out 色屑快闪落位，大剪影纹丝不动。
- 入场：cho-stagger-list（色屑逐簇亮起）、ent-pop-scale（色块弹跳）、ent-mask-reveal（大剪影压场）；环境：amb-glow-pulse（错峰闪烁禁齐闪）。
- 转场：trn-flash-cut（爵士重音）、trn-zoom-through（扎进色屑焦点）；禁忌：齐闪、均匀铺满动画、日光场景变化。

## 十二、验收清单

- [ ] 1. 城市溶解为矩形色屑，无写实建筑细节。
- [ ] 2. 有一个统摄性平涂大剪影做锚。
- [ ] 3. 色屑密度向焦点聚集、向外衰减。
- [ ] 4. 夜底 #101C33 一族，无日光无渐变天空。
- [ ] 5. 色块自体发光感成立，无光束特效。
- [ ] 6. 眯眼测试：剪影锚点清晰，色屑呈烟花态。
`,
    builtIn: true,
  },
  {
    id: 'il-matchbox-label',
    name: '火柴盒民艺贴画',
    nameEn: 'Matchbox Label Folk Print',
    category: '插画大师',
    description:
      '一枚邮票大小的小画：粗边框里一只公鸡或一枚火箭，两三个颜色印得微微错位，土气又精神。廉价薄纸上的专色徽章构图——微型仪式感的集体记忆拙趣。',
    suitableFor: '消防与安全科普、太空竞赛史、动物图鉴速览、计量单位与收藏学、印刷工艺史',
    palette: {
      bg: '#E8DBBB',
      primary: '#2E5E8C',
      secondary: '#D9A32E',
      accent: ['#C13B2A', '#2B2620'],
    },
    fonts: { display: '思源黑体 Heavy（铅字商标感）', body: '思源黑体 / MiSans' },
    mood: ['拙趣', '集体记忆', '微型', '仪式感'],
    forbidden: [
      '禁止超过三个印刷色（专色纪律）',
      '禁止细节复杂到邮票尺寸不可读（剪影测试不过即违规）',
      '禁止去掉装饰边框（框是形制身份）',
      '禁止印刷太干净（错位与压痕是工艺证据）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '铅印盖章派：power4.out 一下压实即停，逐格 steppy 节奏，无平滑漂移',
      entranceStyle: '弹性放大（ent-pop-scale）徽章如盖章拍上 + 遮罩揭示（ent-mask-reveal）边框先立后填图',
      transitionStyle: '硬切（trn-hard-cut）如翻收藏册 + 推移转场（trn-push）成组贴画横排推过',
      notes: '成组排列像收藏册墙时按列表错峰（cho-stagger-list）贴上；错版感可用 1-2px 抖动一次到位；单枚构图四层：边框-底色-主图形-装饰带',
    },
    mediumClaim: 'letterpress spot-color print on cheap thin tinted paper with misregistration',
    texture: {
      heroTexture: '廉价薄纸 + 油墨压痕（ink squash）',
      secondary: ['1-2px 套印错位', '磨损与折痕'],
      grainLevel: 3,
      grainPromptWord: 'letterpress ink squash, 1-2px misregistration, worn edges',
      edgeQuality: '粗壮简化的图形黑版边缘，装饰边框锯齿/点链',
      agingLevel: '1950-60s 火柴盒贴画的磨损做旧',
    },
    lighting: {
      model: '纯平面印刷，无光影',
      shadow: '无阴影',
      gradeName: 'spot-color-flat',
    },
    eraArtifacts: ['套印错位 1-2px', '油墨压痕', '纸张磨损与折痕', '褪色纸黄底'],
    promptKit: {
      styleSuffix:
        'vintage matchbox label miniature print, 1950s-60s Soviet and Czechoslovak safety-match graphics, one bold simplified emblem inside a decorative border, two or three spot colors letterpressed on cheap tinted paper, chunky stylized animal or rocket or factory motif, faded paper #E8DBBB with brick red #C13B2A, prussian blue #2E5E8C, mustard #D9A32E and soft black #2B2620, flat print with strong silhouette readable at postage-stamp size, rough grain with slight misregistration and ink squash, naive collectible charm',
      negativePrompt:
        'no gradients, no photorealism, no fine detail, no more than three ink colors, no clean digital edges, no 3D render, no drop shadows, no modern flat design polish, no anime style, no complex scenes, no text, no watermark',
      paletteLine:
        'Palette: faded paper #E8DBBB, prussian blue #2E5E8C, mustard #D9A32E, brick red #C13B2A, soft black #2B2620',
      bannedWords: ['gradient', 'fine detail', 'clean', 'polish', 'complex', 'realistic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E8DBBB',
        '--primary': '#2E5E8C',
        '--secondary': '#D9A32E',
        '--accent': '#C13B2A',
        '--accent-2': '#2B2620',
      },
      grainOverlayOpacity: 0.18,
      halftone: true,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '拙趣而微型，像一枚印得微微错位的邮票大小徽章',
      priceFeel: 'playful-cheap',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'naive collectible charm, handmade imperfections, postage-stamp emblem clarity',
    },
    temperature: {
      axis: 'warm',
      register: 'flea-market-warm',
      kelvinHint: '',
      promptWords: 'faded tinted paper warmth under brick red and prussian blue inks',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'cheap thin tinted paper',
      imperfection: 'letterpress ink squash, 1-2px misregistration, worn edges and fold marks',
      promptWords: 'cheap thin tinted paper, letterpress ink squash, slight misregistration, worn edges',
    },
    referenceAnchors: [
      { term: 'vintage matchbox label print', type: 'medium', strength: 'primary', legality: 'safe', contentLeak: '火柴盒锚会自动加厂名价格角标与出口文字块倾向，需交渲染层排字或声明装饰块占位' },
      { term: '1950s-60s Soviet and Czech safety-match graphics', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会拖入火箭公鸡工厂麦穗等时代母题库' },
    ],
    lightingScript: {
      keySource: 'none: flat spot-color print',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no lighting at all, pure ink layers on paper',
      rim: 'none',
      atmosphere: 'bare print-shop air',
      contrastRatio: 'bold black plate on tinted ground',
      promptLine: 'flat spot-color print, no lighting',
    },
    feelLexicon: [
      { feel: '徽章正气', channel: 'composition', promptPhrase: 'one bold simplified emblem inside a decorative border, readable at postage-stamp size', avoidWords: ['complex scenes', 'fine detail'] },
      { feel: '工艺证据', channel: 'surface', promptPhrase: 'ink squash and slight misregistration as proof of letterpress', avoidWords: ['clean digital edges'] },
      { feel: '专色纪律', channel: 'color', promptPhrase: 'two or three spot colors plus black plate on tinted paper', avoidWords: ['full-color gradient'] },
    ],
    negativeDiscipline: [
      { avoid: 'more than three ink colors', insteadSay: 'strict two-to-three spot colors with a black key plate', severity: 'hard' },
      { avoid: 'fine detail unreadable when small', insteadSay: 'chunky emblem silhouette passing the postage-stamp test', severity: 'hard' },
      { avoid: 'pristine clean printing', insteadSay: 'honest misregistration, squash and worn edges', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：装饰边框、一枚主图形徽章、两三专色+黑版、错位压痕工艺证据。同章节同批生成并冻结参数；边框纹样首图定型后逐字复用；修改声明 keep the border and spot-color craft, change only the emblem motif。',
    design: `# DESIGN：火柴盒民艺贴画（il-matchbox-label）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一枚邮票大小的小画——粗边框里一只公鸡或一枚火箭，两三个颜色印得微微错位，土气又精神。
- 来源考证：1950-60 年代火柴盒贴画黄金期：苏联各火柴厂的太空/安全/动物宣传贴画、捷克斯洛伐克 Solo Lipník 出口贴画、日本明治-昭和外销商标，共同构成「两三套专色 + 粗边框 + 一枚徽章图形」的微型印刷民艺，是全球收藏门类（phillumeny）。
- 一句话 DNA：邮票尺寸可读的粗壮徽章图形，一底两三专色 + 黑版 + 错位，锯齿/点链装饰边框。
- 温度与性格：暖；拙趣、集体记忆、微型仪式感。
- 适用：消防与安全科普、太空竞赛史、动物图鉴速览、计量单位与收藏学、印刷工艺史；不适用：复杂场景叙事与精细刻画。与 pm-letterpress-news / pm-risograph 划界：那是报纸版面与孔版海报，本条是微型商标徽章的构图语法。

## 二、复刻钥匙（三把）

- 钥匙一：邮票尺寸可读的粗壮徽章图形——剪影测试必须通过。
- 钥匙二：一底两三专色 + 黑版 + 1-2px 错位（纸底色即第四色）。
- 钥匙三：锯齿/点链/双线装饰边框，四层构图：边框-底色-主图形-装饰带。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #E8DBBB | faded paper | 褪色纸黄底 |
| 主色 | #2E5E8C | prussian blue | 普鲁士蓝专色 |
| 次色 | #D9A32E | mustard | 芥末专色 |
| 强调一 | #C13B2A | brick red | 砖红专色 |
| 强调二 | #2B2620 | soft black | 软墨黑版 |

- 规律：一底两三套专色（红蓝为典型），专色平涂 + 黑版压线；套印错位 1-2px 是工艺证据。

## 四、光线模型

- 纯平面印刷，无光影。英文锚点：flat spot-color print, no lighting。

## 五、质感与瑕疵参数

- 主纹理：廉价薄纸 + 油墨压痕；颗粒等级 3（letterpress ink squash, misregistration, worn edges）。
- 边缘品质：粗壮黑版边缘 + 装饰边框；做旧等级：1950-60s 贴画磨损（折痕、磨边）。

## 六、形状与线条

- 粗壮简化的图形黑版（动物、火箭、工厂、麦穗）；图形徽章化对称或正侧面；字形空间预留（价格/厂名位可留空或做装饰块）。

## 七、材质媒介宣称

- mediumClaim：letterpress spot-color print on cheap thin tinted paper with misregistration。火焰 = 三角齿形；星 = 五角实心。

## 八、构图版式

- 微型徽章构图：边框-底色-一个主图形-一条装饰带，四层搞定；成组排列时像一面收藏册墙。

## 九、字体图文

- 标题：思源黑体 Heavy（铅字商标感）；正文：思源黑体 / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "vintage matchbox label miniature print, 1950s-60s Soviet and Czechoslovak safety-match graphics, one bold simplified emblem inside a decorative border, two or three spot colors letterpressed on cheap tinted paper, chunky stylized animal or rocket or factory motif, faded paper #E8DBBB with brick red #C13B2A, prussian blue #2E5E8C, mustard #D9A32E and soft black #2B2620, flat print with strong silhouette readable at postage-stamp size, rough grain with slight misregistration and ink squash, naive collectible charm"
- 负面短语："no gradients, no photorealism, no fine detail, no more than three ink colors, no clean digital edges, no 3D render, no drop shadows, no modern flat design polish, no anime style, no complex scenes, no text, no watermark"
- 色板行："Palette: faded paper #E8DBBB, prussian blue #2E5E8C, mustard #D9A32E, brick red #C13B2A, soft black #2B2620"
- 冲突禁词：gradient / fine detail / clean / polish / complex / realistic。

## 十一、动效人格

- 能量档位：medium；缓动人格：铅印盖章派——power4.out 一下压实即停，逐格 steppy 节奏。
- 入场：ent-pop-scale（徽章盖章拍上）、ent-mask-reveal（边框先立后填图）；群组：cho-stagger-list（收藏册墙逐枚贴上）。
- 转场：trn-hard-cut（翻收藏册）、trn-push（成组贴画横排推过）；禁忌：平滑漂移、辉光、透视旋转。

## 十二、验收清单

- [ ] 1. 印刷色 ≤3（黑版外），纸底色即第四色。
- [ ] 2. 装饰边框在场（锯齿/点链/双线）。
- [ ] 3. 主图形缩到邮票尺寸仍可读（剪影测试）。
- [ ] 4. 套印错位与油墨压痕可见。
- [ ] 5. 构图四层：边框-底色-主图形-装饰带。
- [ ] 6. 眯眼测试：一枚徽章一眼成立。
`,
    builtIn: true,
  },
  {
    id: 'il-ladybird-plate',
    name: '瓢虫社课本水粉',
    nameEn: 'Ladybird Gouache Plate',
    category: '绘本传统',
    description:
      '一页永远晴朗的插图：穿毛衣的人认真地操作机器，颜色干净得像刚洗过的周日下午。无轮廓水粉写实、柔和真实的光影、一图必有一个红色提神物——安心勤恳的战后乐观。',
    suitableFor: '机器如何工作、职业百科、家政与生活科学、交通工具、英式博物入门',
    palette: {
      bg: '#F6F1E2',
      primary: '#5E8C46',
      secondary: '#7FAECB',
      accent: ['#C33D2E', '#C99B62'],
    },
    fonts: { display: '思源宋体 Medium（英式课本衬线）', body: '思源宋体 / 思源黑体' },
    mood: ['安心', '勤恳', '乐观', '晴朗'],
    forbidden: [
      '禁止卡通化与夸张表情（人物必须一本正经地日常）',
      '禁止阴天与夜景（永远晴朗是心理契约）',
      '禁止机器画错（结构必须经得起孩子提问）',
      '禁止照片写实（是画出来的可信，不是拍出来的）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '课本插页派：power2.inOut 从容稳当，动作像示范操作——每一步都看得清',
      entranceStyle: '遮罩揭示（ent-mask-reveal）场景整页亮相 + 模糊聚焦（ent-blur-focus）细节区显影',
      transitionStyle: '推移转场（trn-push）如翻课本页 + 缓推（cam-push-in）看操作细节',
      notes: '机器运转部件做匀速循环演示；红色提神物用重音脉冲（emp-accent-pulse）一次点睛；一页一课，禁多场景并行',
    },
    mediumClaim: 'smooth matte gouache realism with soft edges on book-plate paper',
    texture: {
      heroTexture: '水粉哑光平滑面 + 轻纸纹',
      secondary: ['世纪中叶印刷色'],
      grainLevel: 1,
      grainPromptWord: 'light book-plate paper grain, mid-century print color',
      edgeQuality: '无轮廓线的水粉软边，形体准确',
      agingLevel: '1960s 课本插页的温和印刷',
    },
    lighting: {
      model: '晴朗午后阳光，柔和真实的浅投影，无戏剧光',
      shadow: '柔和真实的浅投影（soft true shadows）',
      gradeName: 'sunny-afternoon-plate',
    },
    eraArtifacts: ['1960s 课本插页印刷色'],
    promptKit: {
      styleSuffix:
        '1960s British Ladybird book plate, mid-century educational gouache realism in the style of John Berry and Harry Wingfield, clean believable scenes of people at work and machines explained, warmly lit postwar optimism, full-color opaque paint with soft edges, page white #F6F1E2 with grass green #5E8C46, sky blue #7FAECB, postbox red #C33D2E, warm tan #C99B62 and ink brown #2F2A22, sunny afternoon light with soft true shadows, one clear didactic scene composed at child eye level, smooth matte gouache finish, reassuring instructive nostalgia',
      negativePrompt:
        'no outlines, no cartoon exaggeration, no photorealistic photography, no 3D render, no dramatic lighting, no dark mood, no gritty texture, no abstract shapes, no anime style, no cluttered composition, no neon colors, no text, no watermark',
      paletteLine:
        'Palette: page white #F6F1E2, grass green #5E8C46, sky blue #7FAECB, postbox red #C33D2E, warm tan #C99B62, ink brown #2F2A22',
      bannedWords: ['cartoon', 'photograph', 'dramatic', 'dark', 'gritty', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F6F1E2',
        '--primary': '#5E8C46',
        '--secondary': '#7FAECB',
        '--accent': '#C33D2E',
        '--accent-2': '#C99B62',
        '--ink': '#2F2A22',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '安心而勤恳，像刚洗过的周日下午一页永远晴朗的课本插图',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'reassuring instructive nostalgia, one clear didactic scene at child eye level',
    },
    temperature: {
      axis: 'warm',
      register: 'sunday-warm',
      kelvinHint: '',
      promptWords: 'sunny postwar afternoon warmth in clean believable colors',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth gouache book plate',
      imperfection: 'light book-plate paper grain, mid-century print color',
      promptWords: 'smooth matte gouache realism with soft edges, light book-plate paper grain',
    },
    referenceAnchors: [
      { term: '1960s British Ladybird book plate', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '瓢虫社锚会自动画穿毛衣的人认真操作机器并加右图左文课本版式倾向，非人物场景需声明主体' },
      { term: 'mid-century educational gouache realism', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加草地绿与邮筒红的英式常识底片色' },
    ],
    lightingScript: {
      keySource: 'sunny afternoon sky',
      direction: 'high side daylight',
      quality: 'soft',
      fillAndShadow: 'soft true shadows, gentle even exposure',
      rim: 'none',
      atmosphere: 'clear washed-air optimism',
      contrastRatio: 'moderate 3:1, everything legible',
      promptLine: 'sunny afternoon light with soft true shadows, gentle even exposure',
    },
    feelLexicon: [
      { feel: '正确地做事', channel: 'composition', promptPhrase: 'people earnestly and correctly operating believable machines', avoidWords: ['cartoon exaggeration', 'chaos'] },
      { feel: '周日饱和度', channel: 'color', promptPhrase: 'clean restrained full-color with one postbox red pick-me-up', avoidWords: ['neon', 'oversaturated'] },
      { feel: '结构可信', channel: 'composition', promptPhrase: 'machinery drawn so a child could ask how it works and be answered', avoidWords: ['vague blobs', 'abstract shapes'] },
    ],
    negativeDiscipline: [
      { avoid: 'cartoon exaggeration', insteadSay: 'earnest believable figures doing everyday work properly', severity: 'hard' },
      { avoid: 'overcast or night scenes', insteadSay: 'perpetually sunny afternoon optimism', severity: 'hard' },
      { avoid: 'photographic realism', insteadSay: 'painted gouache credibility with soft edges', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：水粉无轮廓写实、周日饱和度、晴朗午后光、一处红色提神物、机器结构可信。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the gouache realism and sunny optimism, change only the trade being shown。',
    design: `# DESIGN：瓢虫社课本水粉（il-ladybird-plate）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一页永远晴朗的插图——穿毛衣的人认真地操作机器，颜色干净得像刚洗过的周日下午。
- 来源考证：英国 Ladybird Books（Wills & Hepworth，拉夫堡），1950-70 年代以 John Berry、Harry Wingfield、Martin Aitchison、C.F. Tunnicliffe 等画师的全彩水粉插页定义英式教育插画：《How it works: The Motor Car》（1965）等「每页一图一课」的百科体系，成为一代英国人的常识底片。
- 一句话 DNA：水粉无轮廓写实 + 周日饱和度，「人正确地做事」的场景剧照构图，晴朗午后光 + 一个红色提神物。
- 温度与性格：暖；安心、勤恳、二战后乐观。
- 适用：机器如何工作、职业百科、家政与生活科学、交通工具、英式博物入门；不适用：抽象概念与阴郁题材。与 ds-atomic-textbook 划界：那是图解图表语法，本条是场景剧照式的写实水粉插页。

## 二、复刻钥匙（三把）

- 钥匙一：水粉无轮廓写实 + 周日饱和度（全彩但克制）。
- 钥匙二：「人正确地做事」的场景剧照构图——姿态永远在正确操作。
- 钥匙三：晴朗午后光 + 一个红色提神物（邮筒/毛衣/拖拉机）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F6F1E2 | page white | 页面白 |
| 主色 | #5E8C46 | grass green | 草地绿 |
| 次色 | #7FAECB | sky blue | 晴空蓝 |
| 强调一 | #C33D2E | postbox red | 邮筒红提神物 |
| 强调二 | #C99B62 | warm tan | 暖驼肤木色 |
| 深色 | #2F2A22 | ink brown | 深褐墨 |

- 规律：固有色写实、光影柔和真实；一图必有一个红色物件提神。

## 四、光线模型

- 晴朗午后阳光，柔和真实的浅投影，无戏剧光。英文锚点：sunny afternoon light with soft true shadows, gentle even exposure。

## 五、质感与瑕疵参数

- 主纹理：水粉哑光平滑 + 轻纸纹；颗粒等级 1（light book-plate paper grain）。
- 边缘品质：无轮廓线水粉软边；做旧等级：1960s 课本插页温和印刷。

## 六、形状与线条

- 无轮廓线的水粉写实；形体准确、细节适度概括（看得懂原理但不淹没）；机器结构可信。

## 七、材质媒介宣称

- mediumClaim：smooth matte gouache realism with soft edges on book-plate paper。金属 = 柔和高光面；毛衣 = 织纹概括。

## 八、构图版式

- 一页一个完整场景（右图左文的课本版式基因）；儿童视线高度或操作者肩后视角；主体居中偏左、动作朝向阅读方向。

## 九、字体图文

- 标题：思源宋体 Medium（英式课本衬线）；正文：思源宋体 / 思源黑体。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "1960s British Ladybird book plate, mid-century educational gouache realism in the style of John Berry and Harry Wingfield, clean believable scenes of people at work and machines explained, warmly lit postwar optimism, full-color opaque paint with soft edges, page white #F6F1E2 with grass green #5E8C46, sky blue #7FAECB, postbox red #C33D2E, warm tan #C99B62 and ink brown #2F2A22, sunny afternoon light with soft true shadows, one clear didactic scene composed at child eye level, smooth matte gouache finish, reassuring instructive nostalgia"
- 负面短语："no outlines, no cartoon exaggeration, no photorealistic photography, no 3D render, no dramatic lighting, no dark mood, no gritty texture, no abstract shapes, no anime style, no cluttered composition, no neon colors, no text, no watermark"
- 色板行："Palette: page white #F6F1E2, grass green #5E8C46, sky blue #7FAECB, postbox red #C33D2E, warm tan #C99B62, ink brown #2F2A22"
- 冲突禁词：cartoon / photograph / dramatic / dark / gritty / neon。

## 十一、动效人格

- 能量档位：calm；缓动人格：课本插页派——power2.inOut 从容稳当，动作像示范操作。
- 入场：ent-mask-reveal（场景整页亮相）、ent-blur-focus（细节区显影）；强调：emp-accent-pulse（红色提神物一次点睛）。
- 转场：trn-push（翻课本页）；镜头：cam-push-in（看操作细节）；禁忌：夸张卡通弹跳、戏剧光变化、夜景切换。

## 十二、验收清单

- [ ] 1. 无轮廓线，水粉写实软边成立。
- [ ] 2. 永远晴朗：午后光 + 柔和浅投影。
- [ ] 3. 一图有一个红色提神物。
- [ ] 4. 机器结构经得起孩子提问。
- [ ] 5. 人物一本正经地做事，无夸张表情。
- [ ] 6. 眯眼测试：一页一课，主体动作朝向阅读方向。
`,
    builtIn: true,
  },
  {
    id: 'il-sydney-smith-light',
    name: '史密斯城市微光',
    nameEn: 'Sydney Smith City Light',
    category: '绘本传统',
    description:
      '雪落进城市的傍晚，公交车窗上一团团暖光晕开，安静得能听见呼吸。墨块压住结构、水彩在湿区开花，冷灰蓝城市与暖金窗光对撞——静谧体贴的电影感。',
    suitableFor: '城市气象与季节、感官与神经多样性、公共交通、光学与反射、情绪科学',
    palette: {
      bg: '#F2EFE6',
      primary: '#7A8BA0',
      secondary: '#A9B8C6',
      accent: ['#E8B54C', '#9E4A38'],
    },
    fonts: { display: '思源宋体 Light（安静文学衬线）', body: '思源宋体 / 思源黑体 Light' },
    mood: ['静谧', '体贴', '电影感', '冬光'],
    forbidden: [
      '禁止均匀细节（细节必须向焦点集中、边缘放掉）',
      '禁止把光画成特效光束（光是环境的呼吸不是激光）',
      '禁止大红大绿的糖果色（冷灰底+暖金点是色谱）',
      '禁止人物特写卖萌（背影与剪影承担情绪）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '呼吸微光派：power2.inOut 极缓，雪落与光晕的节奏像呼吸，零机械感',
      entranceStyle: '模糊聚焦（ent-blur-focus）湿彩开花显影 + 遮罩揭示（ent-mask-reveal）墨块结构先立',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）柔焦换景 + 缓推（cam-push-in）与拉远（cam-pull-back）做电影分镜呼吸',
      notes: '窗光挂光晕呼吸（amb-glow-pulse）低强度；雪花漂浮（amb-float-drift）错峰；连续小格推进后留一个大跨页静场',
    },
    mediumClaim: 'loose confident ink shapes with luminous watercolor blooms and visible brush texture',
    texture: {
      heroTexture: '水彩开花、墨色干湿、纸纹',
      secondary: ['湿区沉淀颗粒（granulating washes）'],
      grainLevel: 2,
      grainPromptWord: 'wet granulating washes, visible brush texture',
      edgeQuality: '松而准的墨刷形状，焦点外边缘放掉成柔焦',
      agingLevel: '无（当代原画的清透）',
    },
    lighting: {
      model: '逆光与漫反射微光是主角：窗光、雪光、湿路反光，边缘晕成柔焦',
      shadow: '无硬投影；暗部为墨块大面',
      gradeName: 'backlit-winter-bokeh',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'contemporary picture book painting in the style of Sydney Smith, 2024 Hans Christian Andersen Award illustrator, loose confident ink shapes with luminous watercolor and gouache, a city seen through falling snow, light as the true subject, glowing windows and wet reflections against cold air, palette of paper gray-white #F2EFE6, ink black #1F1D1B, snow-shadow blue #A9B8C6, slate #7A8BA0, warm window gold #E8B54C and brick red #9E4A38, backlit winter light with bokeh-soft edges, cinematic panel pacing with quiet close-ups, visible brush blooms, tender urban stillness',
      negativePrompt:
        'no clean vector shapes, no outlines, no flat cel shading, no saturated candy palette, no photorealism, no 3D render, no anime style, no hard geometric edges, no cheerful noon daylight, no cluttered detail everywhere, no text, no watermark',
      paletteLine:
        'Palette: paper gray-white #F2EFE6, slate #7A8BA0, snow-shadow blue #A9B8C6, window gold #E8B54C, brick red #9E4A38, ink black #1F1D1B',
      bannedWords: ['vector', 'outline', 'cel shading', 'candy', 'noon', 'geometric'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2EFE6',
        '--primary': '#7A8BA0',
        '--secondary': '#A9B8C6',
        '--accent': '#E8B54C',
        '--accent-2': '#9E4A38',
        '--ink': '#1F1D1B',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '静谧而体贴，像雪落进城市傍晚时车窗上晕开的暖光',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'tender urban stillness, luminous quiet close-ups, cinematic breathing room',
    },
    temperature: {
      axis: 'mixed',
      register: 'cold-air-warm-light',
      kelvinHint: '',
      promptWords: 'cold slate-blue winter air pierced by warm window gold',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'wet watercolor over ink wash',
      imperfection: 'watercolor blooms in wet areas, visible brush texture',
      promptWords: 'loose confident ink shapes with luminous watercolor blooms, wet granulating washes',
    },
    referenceAnchors: [
      { term: 'Sydney Smith picture book painting', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: '史密斯为在世作者（2024 安徒生奖得主），人名锚谨慎使用；该锚会拖入雪中公交车窗、孩子背影与城市傍晚母题' },
      { term: 'ink and luminous watercolor urban winter illustration', type: 'medium', strength: 'secondary', legality: 'safe', contentLeak: '会追加湿路反光与窗格光斑的城市冬夜元素' },
    ],
    lightingScript: {
      keySource: 'glowing windows, streetlamps and snow-light',
      direction: 'backlit and reflected',
      quality: 'soft',
      fillAndShadow: 'ink masses hold structure while light blooms at edges',
      rim: 'bokeh-soft luminous edges around lights',
      atmosphere: 'falling snow and misted glass',
      contrastRatio: 'medium 4:1 between ink dark and window gold',
      promptLine: 'backlit winter light, glowing windows and wet reflections, bokeh-soft luminous edges',
    },
    feelLexicon: [
      { feel: '光是主角', channel: 'light', promptPhrase: 'light as the true subject, windows glowing through falling snow', avoidWords: ['laser beams', 'effect glow'] },
      { feel: '焦点密度', channel: 'composition', promptPhrase: 'detail gathering at the focus and letting go toward the edges', avoidWords: ['uniform detail everywhere'] },
      { feel: '电影分镜', channel: 'composition', promptPhrase: 'cinematic panel pacing with quiet close-ups and sudden wide breaths', avoidWords: ['static single view'] },
    ],
    negativeDiscipline: [
      { avoid: 'candy-bright saturated palette', insteadSay: 'cold gray-blue city tones with warm window gold accents', severity: 'hard' },
      { avoid: 'uniform detail coverage', insteadSay: 'detail concentrated at the focal point, edges released loose', severity: 'hard' },
      { avoid: 'cute face close-ups', insteadSay: 'small figures and backs carrying the emotion', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：墨块结构+水彩开花、冷灰蓝底+暖金窗光、细节向焦点集中、人物小而常背影。湿媒介方差大，每镜 3 候选；同章节同批生成并冻结参数；修改声明 keep the ink-and-bloom craft and cold-warm clash, change only the street moment。',
    design: `# DESIGN：史密斯城市微光（il-sydney-smith-light）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：雪落进城市的傍晚，公交车窗上一团团暖光晕开，安静得能听见呼吸。
- 来源考证：悉尼·史密斯（Sydney Smith，加拿大新斯科舍），2024 年国际安徒生奖插画家奖得主（首位加拿大人）；《人行道的花》（2015）《海边小镇》（2017，凯特·格林纳威奖）《城市里的小家伙》（2019）《我说话像河流》（2020）以墨 + 水彩把「光」画成绘本的主角。
- 一句话 DNA：墨块结构 + 水彩开花的双层工艺，冷灰蓝城市与暖金窗光的对撞，电影分镜式的页面节奏。
- 温度与性格：中性偏冷（冷天暖光）；静谧、体贴、电影感。
- 适用：城市气象与季节、感官与神经多样性、公共交通、光学与反射、情绪科学；不适用：糖果色明快与信息密集图解。与 kyoto-daily-light 划界：那是动画赛璐璐窗光，本条是墨 + 湿水彩的绘本原画——光斑由笔触与留白构成。

## 二、复刻钥匙（三把）

- 钥匙一：墨块结构 + 水彩开花的双层工艺（建筑一笔成面，湿区自然开花做雪与雾）。
- 钥匙二：冷灰蓝城市与暖金窗光的点阵对撞。
- 钥匙三：电影分镜式的页面节奏——连续小格推进 + 突然的大跨页呼吸。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2EFE6 | paper gray-white | 纸灰白 |
| 主色 | #7A8BA0 | slate | 板岩蓝灰 |
| 次色 | #A9B8C6 | snow-shadow blue | 雪影蓝 |
| 强调一 | #E8B54C | window gold | 窗光金 |
| 强调二 | #9E4A38 | brick red | 砖红 |
| 墨 | #1F1D1B | ink black | 墨黑结构 |

- 规律：冷灰蓝底调 + 暖金窗光的点阵对撞；墨色大块面压住结构；水彩在湿区自然开花。

## 四、光线模型

- 逆光与漫反射微光是主角：窗光、雪光、湿路反光，边缘晕成柔焦。英文锚点：backlit winter light, glowing windows and wet reflections, bokeh-soft luminous edges。

## 五、质感与瑕疵参数

- 主纹理：水彩开花、墨色干湿、纸纹；颗粒等级 2（wet granulating washes, visible brush texture）。
- 边缘品质：松而准的墨刷形状，焦点外放掉成柔焦；做旧等级：无。

## 六、形状与线条

- 建筑一笔成面的墨刷形状；人物小、常背影或剪影；细节密度向焦点集中、四周放掉。

## 七、材质媒介宣称

- mediumClaim：loose confident ink shapes with luminous watercolor blooms and visible brush texture。雪 = 留白与开花；反光 = 湿路上的暖金拖影。

## 八、构图版式

- 电影分镜式页面（连续小格推进 + 突然的大跨页呼吸）；近景特写与远景城市交替；主观视角（孩子看到的城市高度）；留白做声音的安静。

## 九、字体图文

- 标题：思源宋体 Light（安静文学衬线）；正文：思源宋体 / 思源黑体 Light。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "contemporary picture book painting in the style of Sydney Smith, 2024 Hans Christian Andersen Award illustrator, loose confident ink shapes with luminous watercolor and gouache, a city seen through falling snow, light as the true subject, glowing windows and wet reflections against cold air, palette of paper gray-white #F2EFE6, ink black #1F1D1B, snow-shadow blue #A9B8C6, slate #7A8BA0, warm window gold #E8B54C and brick red #9E4A38, backlit winter light with bokeh-soft edges, cinematic panel pacing with quiet close-ups, visible brush blooms, tender urban stillness"
- 负面短语："no clean vector shapes, no outlines, no flat cel shading, no saturated candy palette, no photorealism, no 3D render, no anime style, no hard geometric edges, no cheerful noon daylight, no cluttered detail everywhere, no text, no watermark"
- 色板行："Palette: paper gray-white #F2EFE6, slate #7A8BA0, snow-shadow blue #A9B8C6, window gold #E8B54C, brick red #9E4A38, ink black #1F1D1B"
- 冲突禁词：vector / outline / cel shading / candy / noon / geometric。

## 十一、动效人格

- 能量档位：calm；缓动人格：呼吸微光派——power2.inOut 极缓，雪落与光晕的节奏像呼吸。
- 入场：ent-blur-focus（湿彩开花显影）、ent-mask-reveal（墨块结构先立）；环境：amb-glow-pulse（窗光低强度）、amb-float-drift（雪花错峰）。
- 转场：trn-defocus-dissolve（柔焦换景）；镜头：cam-push-in / cam-pull-back（电影分镜呼吸）；禁忌：激光式光束、快切、糖果色闪烁。

## 十二、验收清单

- [ ] 1. 细节向焦点集中，画面边缘放掉。
- [ ] 2. 冷灰蓝底 + 暖金窗光对撞成立。
- [ ] 3. 光由笔触与留白构成，无特效光束。
- [ ] 4. 人物以背影/剪影为主，不卖萌特写。
- [ ] 5. 水彩开花与墨块干湿可见。
- [ ] 6. 眯眼测试：窗光点阵是画面唯一亮点群。
`,
    builtIn: true,
  },
  {
    id: 'il-niemann-concept',
    name: '尼曼概念极简',
    nameEn: 'Niemann Conceptual Minimal',
    category: '插画大师',
    description:
      '一眼看是极简的图形，两秒后「啊」地一声——原来它同时是另一个东西。删无可删的形状经济学、黑加两色、负空间参与构形；中性机智的啊哈时刻制造机。',
    suitableFor: '抽象概念具象化（熵/算法/通胀）、认知科学、类比思维、数据一图流、科技评论',
    palette: {
      bg: '#F7F5F0',
      primary: '#2E6FB0',
      secondary: '#B9B4A9',
      accent: ['#D93A2B', '#E0A93E'],
    },
    fonts: { display: '思源黑体 Medium（编辑部现代无衬线）', body: '思源黑体 / MiSans' },
    mood: ['机智', '克制', '啊哈时刻', '经济'],
    forbidden: [
      '禁止无观念的装饰画（每图必须藏一个双关或转义）',
      '禁止元素超过「删无可删」的下限之上（多一笔就删）',
      '禁止色彩超过黑+两色',
      '禁止把留白填满（负空间是解题空间）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '观念揭示派：power3.inOut 干净利落，动画本身就是「第二次阅读」的节奏设计',
      entranceStyle: '弹性放大（ent-pop-scale）图形 A 先立 + 图形匹配变形揭示它同时是 B（trn-graphic-match 思想前置到入场）',
      transitionStyle: '图形匹配（trn-graphic-match）双关变形是招牌 + 图形变形（trn-shape-morph），一次转场讲一个观念',
      notes: '揭示瞬间用打击停顿（emp-hit-stop）留半拍给观众「啊」；禁装饰性运动——不服务观念的动画一律删',
    },
    mediumClaim: 'clean matte editorial graphic with flat confident shapes and subtle hand wobble',
    texture: {
      heroTexture: '干净印刷面 + 极轻手感微抖',
      secondary: [],
      grainLevel: 0,
      grainPromptWord: 'clean matte finish, poster-crisp print',
      edgeQuality: '形状少而精确（多一笔就废），几何形与手绘微抖并存',
      agingLevel: '无（当期杂志封面）',
    },
    lighting: {
      model: '无光照，图形自明',
      shadow: '无阴影',
      gradeName: 'pure-graphic-clarity',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'conceptual minimal editorial illustration in the style of Christoph Niemann, New Yorker cover intelligence, one visual idea built from the fewest possible shapes, an everyday object recast as something else through witty double reading, flat confident forms on warm white #F7F5F0 with ink black #1B1917, signal red #D93A2B, cobalt #2E6FB0, mustard #E0A93E and warm gray #B9B4A9, no lighting just graphic clarity, huge negative space making the single idea unmissable, clean matte finish with subtle hand wobble, smart playful economy',
      negativePrompt:
        'no decorative detail, no texture heaviness, no gradients, no photorealism, no 3D render, no more than three colors plus black, no busy backgrounds, no anime style, no random abstract shapes without meaning, no cluttered composition, no watermark',
      paletteLine:
        'Palette: warm white #F7F5F0, cobalt #2E6FB0, warm gray #B9B4A9, signal red #D93A2B, mustard #E0A93E, ink black #1B1917',
      bannedWords: ['decorative', 'texture', 'gradient', 'busy', 'random', 'cluttered'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F5F0',
        '--primary': '#2E6FB0',
        '--secondary': '#B9B4A9',
        '--accent': '#D93A2B',
        '--accent-2': '#E0A93E',
        '--ink': '#1B1917',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '机智而克制，像两秒后才「啊」出声的一图双关',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'smart playful economy, huge negative space making one idea unmissable',
    },
    temperature: {
      axis: 'neutral',
      register: 'editorial-neutral',
      kelvinHint: '',
      promptWords: 'warm white paper calm with signal red and cobalt punctuation',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clean poster-print paper',
      imperfection: 'subtle hand wobble inside otherwise precise shapes',
      promptWords: 'clean matte finish with subtle hand wobble, poster-crisp print',
    },
    referenceAnchors: [
      { term: 'Christoph Niemann conceptual editorial illustration', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: '尼曼为在世作者，人名锚谨慎使用，必要时以 conceptual minimal editorial illustration 工艺词独立成立；该锚会拖入实物+画线混搭的专栏语法' },
      { term: 'minimal visual double-meaning poster', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加谜题式居中构图与系列化排列倾向' },
    ],
    lightingScript: {
      keySource: 'none: pure graphic clarity',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no lighting, forms self-evident',
      rim: 'none',
      atmosphere: 'bare idea space',
      contrastRatio: 'ink-on-white with two color punches',
      promptLine: 'no lighting, pure graphic clarity',
    },
    feelLexicon: [
      { feel: '视觉双关', channel: 'combo', promptPhrase: 'an everyday object recast as something else through witty double reading', avoidWords: ['random abstract shapes', 'decorative filler'] },
      { feel: '删无可删', channel: 'composition', promptPhrase: 'one visual idea built from the fewest possible shapes', avoidWords: ['ornament', 'texture heaviness'] },
      { feel: '负空间解题', channel: 'composition', promptPhrase: 'negative space participating in the form for the second reading', avoidWords: ['filled backgrounds'] },
    ],
    negativeDiscipline: [
      { avoid: 'decoration without an idea', insteadSay: 'every image hides one witty visual pun', severity: 'hard' },
      { avoid: 'more than three colors plus black', insteadSay: 'black plus at most two disciplined accent colors', severity: 'hard' },
      { avoid: 'filling the negative space', insteadSay: 'huge white space kept as the puzzle-solving room', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：一图一个双关观念、黑+两色、删无可删的形状经济、巨大留白。同章节同批生成并冻结参数；跨章节以章首验收图作风格参考，声明 keep the shape economy and color discipline, change only the concept。',
    design: `# DESIGN：尼曼概念极简（il-niemann-concept）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：一眼看是极简的图形，两秒后「啊」地一声——原来它同时是另一个东西。
- 来源考证：克里斯托夫·尼曼（Christoph Niemann，1970-，柏林），《纽约客》封面常客与《纽约时报》"Abstract Sunday" 专栏作者；《Sunday Sketching》（2016）集其「实物 + 一笔画」的视觉双关方法论，当代观念插画的标杆人物。
- 一句话 DNA：一图一个视觉双关（A 看着看着变成 B），删无可删的形状经济学，留白参与构形的第二次阅读。
- 温度与性格：中性；机智、克制、啊哈时刻。
- 适用：抽象概念具象化（熵/算法/通胀）、认知科学、类比思维、数据一图流、科技评论；不适用：装饰性场景与情绪浓烈叙事。与 ch-minimal-business-vector 划界：那是商业图解版式语法，本条的核心资产是「视觉双关的 idea」本身。

## 二、复刻钥匙（三把）

- 钥匙一：一图一个视觉双关——日常物被重新读解为另一物，红既是消防车又是番茄。
- 钥匙二：删无可删的形状经济学，多一笔就废。
- 钥匙三：留白参与构形的第二次阅读（视线先看到 A 再发现 B）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F5F0 | warm white | 暖白大留白 |
| 主色 | #2E6FB0 | cobalt | 钴蓝 |
| 次色 | #B9B4A9 | warm gray | 暖灰 |
| 强调一 | #D93A2B | signal red | 信号红 |
| 强调二 | #E0A93E | mustard | 芥末 |
| 墨 | #1B1917 | ink black | 墨黑 |

- 规律：一图至多黑 + 两色；颜色只服务于双关的读解；负空间参与构形。

## 四、光线模型

- 无光照，图形自明。英文锚点：no lighting, pure graphic clarity。

## 五、质感与瑕疵参数

- 主纹理：干净印刷面 + 极轻手感；颗粒等级 0（clean matte finish, poster-crisp print）。
- 边缘品质：形状少而精确，几何形与手绘微抖并存；做旧等级：无。

## 六、形状与线条

- 形状少到不能再少但每个都精确；实物照片可与画线混搭（专栏语法，动画中转译为拟物图形）。

## 七、材质媒介宣称

- mediumClaim：clean matte editorial graphic with flat confident shapes and subtle hand wobble。概念 = 图形双关；数据 = 一图流。

## 八、构图版式

- 巨大留白 + 单一观念主体居中或按黄金位放置；构图为「第二次阅读」服务；系列化排列时像一组视觉谜题。

## 九、字体图文

- 标题：思源黑体 Medium（编辑部现代无衬线）；正文：思源黑体 / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "conceptual minimal editorial illustration in the style of Christoph Niemann, New Yorker cover intelligence, one visual idea built from the fewest possible shapes, an everyday object recast as something else through witty double reading, flat confident forms on warm white #F7F5F0 with ink black #1B1917, signal red #D93A2B, cobalt #2E6FB0, mustard #E0A93E and warm gray #B9B4A9, no lighting just graphic clarity, huge negative space making the single idea unmissable, clean matte finish with subtle hand wobble, smart playful economy"
- 负面短语："no decorative detail, no texture heaviness, no gradients, no photorealism, no 3D render, no more than three colors plus black, no busy backgrounds, no anime style, no random abstract shapes without meaning, no cluttered composition, no watermark"
- 色板行："Palette: warm white #F7F5F0, cobalt #2E6FB0, warm gray #B9B4A9, signal red #D93A2B, mustard #E0A93E, ink black #1B1917"
- 冲突禁词：decorative / texture / gradient / busy / random / cluttered。

## 十一、动效人格

- 能量档位：medium；缓动人格：观念揭示派——power3.inOut 干净利落，动画本身就是「第二次阅读」的节奏设计。
- 入场：ent-pop-scale（图形 A 先立）；强调：emp-hit-stop（揭示瞬间留半拍给观众「啊」）。
- 转场：trn-graphic-match（双关变形是招牌）、trn-shape-morph；禁忌：装饰性运动、粒子特效、不服务观念的一切动画。

## 十二、验收清单

- [ ] 1. 画面藏一个可说出的双关观念（A 同时是 B）。
- [ ] 2. 形状数量删无可删，多一笔就删。
- [ ] 3. 色彩 ≤ 黑 + 两色。
- [ ] 4. 留白 ≥60% 且参与构形。
- [ ] 5. 无装饰细节无肌理堆砌。
- [ ] 6. 眯眼测试：单一观念主体不可错过。
`,
    builtIn: true,
  },
  {
    id: 'il-klassen-deadpan',
    name: '克拉森冷面留白',
    nameEn: 'Klassen Deadpan Earth',
    category: '绘本传统',
    description:
      '大地色的平面动物们一动不动，只有小白点眼睛互相斜瞟——什么都没说，什么都说了。低饱和大地灰调 + 一件弱强调色道具，静止即表演的冷面幽默。',
    suitableFor: '博弈论与动机、动物行为学、概率与因果、伦理思想实验、幽默的认知科学',
    palette: {
      bg: '#EFE7D3',
      primary: '#2E2B26',
      secondary: '#6B6B45',
      accent: ['#A65438', '#5E7484'],
    },
    fonts: { display: '思源黑体 Medium（干净冷面无衬线）', body: '思源黑体 / MiSans' },
    mood: ['冷面幽默', '克制', '悬念', '静场'],
    forbidden: [
      '禁止表情夸张与动作线（静止与眼神是全部表演）',
      '禁止高饱和色（大地灰调+一个弱强调）',
      '禁止填满背景（空场是喜剧节拍器）',
      '禁止道具超过两件（少即悬念）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '冷面计时派：power2.out 极小幅位移后长停顿——喜剧全在「不动」与「等」里',
      entranceStyle: '方向滑入（ent-slide-fade）角色慢慢挪进空场，眼白小白点最后才动',
      transitionStyle: '硬切（trn-hard-cut）配静场空拍 + 空白节拍（trn-ma-beat）——切走之后留一秒什么都不发生',
      notes: '唯一的「动作」是眼白位置变化（视线方向）；角色间距即戏剧张力，位移以厘米计；禁任何动作线与弹跳',
    },
    mediumClaim: 'flat earthy shapes with soft dry-media texture and stippled sponge grain inside silhouettes',
    texture: {
      heroTexture: '干介质肌理：海绵印、喷点、纸纹——全部在色块内部',
      secondary: ['哑光静音表面（muted matte surface）'],
      grainLevel: 2,
      grainPromptWord: 'soft dry-media texture inside flat shapes, stippled sponge grain',
      edgeQuality: '无轮廓的平面剪影，边缘干脆',
      agingLevel: '无（当代绘本原画）',
    },
    lighting: {
      model: '均匀暮色平光，无投影或一条极浅接触影',
      shadow: '无投影或一条极浅接触影（one faint contact shadow）',
      gradeName: 'dim-even-dusk',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'contemporary deadpan picture book art in the style of Jon Klassen, hat trilogy dry humor, flat earthy shapes with soft dry-media texture, animals with tiny white dot eyes delivering sideways glances, vast quiet negative space and a bare horizon, muted palette of cream #EFE7D3, charcoal #2E2B26, moss olive #6B6B45, rust red #A65438, stone gray #8C877B and dusty blue #5E7484, dim even dusk light with no cast shadows, minimal props on an empty stage, stippled grain inside silhouettes, comic timing through stillness',
      negativePrompt:
        'no bright saturated colors, no outlines, no exaggerated cartoon expressions, no motion lines, no busy backgrounds, no gradient shading, no photorealism, no 3D render, no anime style, no glossy finish, no text, no watermark',
      paletteLine:
        'Palette: cream #EFE7D3, charcoal #2E2B26, moss olive #6B6B45, rust red #A65438, dusty blue #5E7484, stone gray #8C877B',
      bannedWords: ['bright', 'outline', 'exaggerated', 'motion lines', 'busy', 'glossy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EFE7D3',
        '--primary': '#2E2B26',
        '--secondary': '#6B6B45',
        '--accent': '#A65438',
        '--accent-2': '#5E7484',
        '--stone': '#8C877B',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.08,
    },
    firstImpression: {
      oneLiner: '冷面而悬念，像大地色动物们一动不动只用眼神说完一切',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'comic timing through stillness, vast quiet negative space, deadpan restraint',
    },
    temperature: {
      axis: 'cool',
      register: 'dusk-earth-cool',
      kelvinHint: '',
      promptWords: 'muted earthy dusk tones with one faint rust accent',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'dry-media textured paper',
      imperfection: 'stippled sponge grain living inside flat silhouettes',
      promptWords: 'soft dry-media texture inside flat shapes, stippled sponge grain, muted matte surface',
    },
    referenceAnchors: [
      { term: 'Jon Klassen deadpan picture book art', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: '克拉森为在世作者，人名锚谨慎使用，必要时以 deadpan flat earthy picture book 工艺词独立成立；该锚会拖入帽子道具与动物斜瞟母题' },
      { term: 'flat earth-tone minimal storybook', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '会追加一条极简地平线与空场舞台倾向' },
    ],
    lightingScript: {
      keySource: 'dim even dusk sky',
      direction: 'nondirectional',
      quality: 'flat',
      fillAndShadow: 'no cast shadows or one faint contact shadow only',
      rim: 'none',
      atmosphere: 'still dusk hush',
      contrastRatio: 'low, silhouettes darkest against muted ground',
      promptLine: 'dim even dusk light, no cast shadows or one faint contact shadow',
    },
    feelLexicon: [
      { feel: '静止即表演', channel: 'composition', promptPhrase: 'motionless flat animals, tiny white dot eyes delivering sideways glances', avoidWords: ['motion lines', 'exaggerated expressions'] },
      { feel: '间距张力', channel: 'composition', promptPhrase: 'dramatic tension carried by the distance between characters on a bare stage', avoidWords: ['busy backgrounds'] },
      { feel: '弱强调道具', channel: 'color', promptPhrase: 'one muted rust-red prop as the only color event', avoidWords: ['bright saturated props'] },
    ],
    negativeDiscipline: [
      { avoid: 'exaggerated cartoon expressions', insteadSay: 'stillness and eye direction as the entire performance', severity: 'hard' },
      { avoid: 'bright saturated colors', insteadSay: 'muted earth grays with one weak accent prop', severity: 'hard' },
      { avoid: 'filled busy backgrounds', insteadSay: 'vast empty stage with a bare horizon line', severity: 'hard' },
    ],
    consistencyRecipe: '每图重申不变项：平面剪影动物、小白点眼睛、大地灰调、道具至多两件、空场留白。同章节同批生成并冻结参数；角色剪影首图定型后逐字复用；修改声明 keep the deadpan stillness and earth palette, change only the glance direction。',
    design: `# DESIGN：克拉森冷面留白（il-klassen-deadpan）v1.0

## 一、风格宣言与来源考证

- 第一眼感觉：大地色的平面动物们一动不动，只有小白点眼睛互相斜瞟——什么都没说，什么都说了。
- 来源考证：乔恩·克拉森（Jon Klassen，1981-，加拿大裔），「帽子三部曲」《我要把我的帽子找回来》（2011）《这不是我的帽子》（2012）史上首次同揽凯迪克金奖（2013）与凯特·格林纳威奖（2014）；《The Skull》（2023）延续其冷面美学，是当代最具辨识度的绘本语法之一。
- 一句话 DNA：平面剪影动物 + 小白点眼睛的斜瞟，大地灰调 + 一件弱强调色道具，大负空间与角色间距的冷面节奏。
- 温度与性格：中性偏冷；冷面幽默、克制、悬念。
- 适用：博弈论与动机、动物行为学、概率与因果、伦理思想实验、幽默的认知科学；不适用：热闹密集与夸张表演题材。

## 二、复刻钥匙（三把）

- 钥匙一：平面剪影动物 + 小白点眼睛的斜瞟——眼白位置是唯一的「动作」。
- 钥匙二：大地灰调 + 一件弱强调色道具（那顶红帽子）。
- 钥匙三：大负空间与角色间距的冷面节奏，空场是喜剧节拍器。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EFE7D3 | cream | 米糊纸底 |
| 主色 | #2E2B26 | charcoal | 炭黑剪影 |
| 次色 | #6B6B45 | moss olive | 苔橄榄 |
| 强调一 | #A65438 | rust red | 铁锈红（那顶帽子） |
| 强调二 | #5E7484 | dusty blue | 尘雾蓝 |
| 辅助 | #8C877B | stone gray | 石灰 |

- 规律：全员低饱和大地灰调；一屏一个微弱强调色；黑色剪影动物压住画面重心。

## 四、光线模型

- 均匀暮色平光，无投影或一条极浅接触影。英文锚点：dim even dusk light, no cast shadows or one faint contact shadow。

## 五、质感与瑕疵参数

- 主纹理：干介质肌理（海绵印、喷点、纸纹）在色块内部；颗粒等级 2（stippled sponge grain, muted matte surface）。
- 边缘品质：无轮廓平面剪影，边缘干脆；做旧等级：无。

## 六、形状与线条

- 动物几乎不变形不动作（静止即表演）；眼睛是唯二会动的小白点；道具极少（一顶帽子、一株水草）。

## 七、材质媒介宣称

- mediumClaim：flat earthy shapes with soft dry-media texture and stippled sponge grain inside silhouettes。悬念 = 视线方向；张力 = 角色间距。

## 八、构图版式

- 横向舞台构图、地平线极简（一条线或没有）；大量负空间制造静场；视线方向（眼白位置）是唯一的「动作」。

## 九、字体图文

- 标题：思源黑体 Medium（干净冷面无衬线）；正文：思源黑体 / MiSans。图内默认 no text，文字避开底部 12% 字幕安全区。

## 十、英文提示词套件

- styleSuffix（逐字锁定，禁止同义改写）：
  "contemporary deadpan picture book art in the style of Jon Klassen, hat trilogy dry humor, flat earthy shapes with soft dry-media texture, animals with tiny white dot eyes delivering sideways glances, vast quiet negative space and a bare horizon, muted palette of cream #EFE7D3, charcoal #2E2B26, moss olive #6B6B45, rust red #A65438, stone gray #8C877B and dusty blue #5E7484, dim even dusk light with no cast shadows, minimal props on an empty stage, stippled grain inside silhouettes, comic timing through stillness"
- 负面短语："no bright saturated colors, no outlines, no exaggerated cartoon expressions, no motion lines, no busy backgrounds, no gradient shading, no photorealism, no 3D render, no anime style, no glossy finish, no text, no watermark"
- 色板行："Palette: cream #EFE7D3, charcoal #2E2B26, moss olive #6B6B45, rust red #A65438, dusty blue #5E7484, stone gray #8C877B"
- 冲突禁词：bright / outline / exaggerated / motion lines / busy / glossy。

## 十一、动效人格

- 能量档位：calm；缓动人格：冷面计时派——power2.out 极小幅位移后长停顿，喜剧全在「不动」与「等」里。
- 入场：ent-slide-fade（角色慢慢挪进空场，眼白最后才动）。
- 转场：trn-hard-cut（配静场空拍）、trn-ma-beat（切走后留一秒什么都不发生）；禁忌：动作线、弹跳、表情变形、镜头炫技。

## 十二、验收清单

- [ ] 1. 全员低饱和大地灰调，无亮色。
- [ ] 2. 弱强调色道具至多一件。
- [ ] 3. 眼睛为小白点且视线方向明确。
- [ ] 4. 道具 ≤2 件，背景近乎空场。
- [ ] 5. 肌理全部在剪影内部，边缘干脆。
- [ ] 6. 眯眼测试：角色间距形成可读的张力。
`,
    builtIn: true,
  },
]
