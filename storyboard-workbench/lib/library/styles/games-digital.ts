import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 E：游戏美术与数字艺术 28 式（gd- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集E-游戏数字艺术.md
// 结构参照 lib/library/styles/channels.ts 的 V2 全字段写法：
// promptKit.styleSuffix 为逐字锁定区（报告 60-90 词英文原文）；负面提示与禁忌清单按报告口径映射；
// design 为 12 章 DESIGN.md（含「复刻钥匙」独立章节）；聚合入口在 lib/library/style-seeds.ts。

export const GAMES_DIGITAL_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'gd-monument-isometric',
    name: '纪念碑悖论几何',
    nameEn: 'Monument Valley Paradox Isometric',
    category: '游戏美术',
    description:
      '漂浮在渐变天空里的一座粉彩不可能建筑，像一件可以走进去的错觉艺术装置。30° 等轴测里悖论楼梯天衣无缝，天空杏粉与珊瑚塔身只靠明度分面。静谧、梦幻、几何禅，中性偏暖的移动端美术十年标杆。',
    suitableFor: '几何与拓扑、逻辑悖论、建筑结构、视错觉心理学、算法关卡思维',
    palette: {
      bg: '#F9D9C8',
      primary: '#E8837E',
      secondary: '#7D6B9E',
      accent: ['#66B8B0', '#3A3A5C'],
    },
    fonts: { display: '思源黑体 Light / MiSans（几何极简气质）', body: '思源黑体 / MiSans' },
    mood: ['静谧', '梦幻', '几何禅', '中性偏暖'],
    forbidden: [
      '禁止透视灭点混入（一根斜线错角度，悖论即穿帮）',
      '禁止描边',
      '禁止一屏多座建筑（图腾感消失）',
      '禁止写实材质与投影',
      '禁止高饱和荧光色',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '几何禅乐派：power2.inOut 匀滑对位，旋转与位移走精确弧线，无过冲无弹跳',
      entranceStyle: '自下升起（ent-rise）塔身逐段搭建 + 遮罩揭示（ent-mask-reveal）天空渐变先行',
      transitionStyle: '图形匹配（trn-graphic-match）几何对位换景 + 形状变形（trn-shape-morph）悖论结构旋转重组，禁硬切',
      notes: '建筑旋转是招牌事件：整段结构绕轴 90° 精确对位；微小人形用主角先行（cho-hero-first）引导视线；天空渐变 amb-breathing 极缓呼吸',
    },
    mediumClaim: 'flat matte low-poly isometric rendering with gradient-sky ambient light and subtle film grain',
    texture: {
      heroTexture: '哑光平面低多边形三面色块（matte flat facets）',
      secondary: ['轻微胶片颗粒'],
      grainLevel: 1,
      grainPromptWord: 'subtle film grain',
      edgeQuality: '无描边锐利几何棱线，30° 等轴测正交边',
      agingLevel: 'none（永远崭新的错觉装置）',
    },
    lighting: {
      model: '无光源平涂 + 三面明度公式（近似顶亮侧暗），渐变天空充当环境光',
      shadow: '无投影；建筑三面靠明度差分界结构',
      gradeName: 'pastel-gradient-sky',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'isometric impossible architecture inspired by Monument Valley, one pastel monument tower floating in a soft gradient sky, coral pink, dusty teal and muted violet facets, flat matte surfaces shaded by three-tone facet lighting, no outlines, Escher-style paradox staircases and arches, a tiny lone figure for scale, serene dreamlike puzzle mood, generous negative space, clean low-poly geometry, subtle film grain, orthographic 30-degree axonometric view, minimalist sacred architecture',
      negativePrompt:
        'no perspective vanishing point, no outlines, no photorealism, no texture detail, no realistic lighting, no clutter, no multiple buildings, no neon glow, no dark horror mood, no busy background, no text, no watermark',
      paletteLine:
        'Palette: apricot sky #F9D9C8, coral tower #E8837E, dusk violet #7D6B9E, lake teal #66B8B0, deep indigo #3A3A5C',
      bannedWords: ['perspective vanishing point', 'outline', 'photorealistic', 'neon glow', 'clutter', 'horror'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F9D9C8',
        '--primary': '#E8837E',
        '--secondary': '#7D6B9E',
        '--accent': '#66B8B0',
        '--accent-2': '#3A3A5C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '静谧而梦幻，像一件可以走进去的错觉艺术装置',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'serene dreamlike stillness, generous negative space, minimalist sacred geometry',
    },
    temperature: {
      axis: 'warm',
      register: 'pastel-dream-warm',
      kelvinHint: '',
      promptWords: 'soft apricot gradient-sky ambience with dusk violet counterpoints',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth matte low-poly facets',
      imperfection: 'subtle film grain only, otherwise pristine',
      promptWords: 'flat matte facet surfaces, subtle film grain',
    },
    referenceAnchors: [
      { term: 'Monument Valley game art', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Monument Valley 锚渗漏极强：会自动带出不可能楼梯、粉彩塔楼与微小人形；非建筑主体需先声明主体再引风格，并盯防一屏多塔' },
      { term: 'M.C. Escher impossible geometry', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: 'Escher 锚会拉入黑白版画质感与无限循环楼梯母题，需以粉彩色板声明压制其单色倾向' },
    ],
    lightingScript: {
      keySource: 'none: gradient sky as ambient light',
      direction: 'top-lit facet formula',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, structure read via three-tone facet values',
      rim: 'none',
      atmosphere: 'clean dreamlike air',
      contrastRatio: 'low 2:1 pastel field',
      promptLine: 'flat facet shading with gradient-sky ambient light, no cast shadows, three-tone value separation',
    },
    feelLexicon: [
      { feel: '悖论惊奇', channel: 'composition', promptPhrase: 'Escher-style impossible connection reading seamlessly in 30-degree axonometric view', avoidWords: ['perspective', 'vanishing point'] },
      { feel: '几何禅静', channel: 'composition', promptPhrase: 'one monument tower centered in vast gradient-sky negative space', avoidWords: ['clutter', 'busy background'] },
      { feel: '梦幻粉彩', channel: 'color', promptPhrase: 'adjacent pastel hues separated only by facet value steps', avoidWords: ['neon', 'high saturation'] },
    ],
    negativeDiscipline: [
      { avoid: 'perspective vanishing point', insteadSay: 'strict 30-degree orthographic axonometric projection', severity: 'hard' },
      { avoid: 'outlines', insteadSay: 'borderless flat facets separated by value steps', severity: 'hard' },
      { avoid: 'realistic lighting and cast shadows', insteadSay: 'flat three-tone facet shading under a gradient sky', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：30° 等轴测无灭点、一屏一塔加微小人形、杏粉渐变天空 #F9D9C8、无描边无投影。同章节同批生成并冻结 model/size/quality。跨章节以章首验收图为风格参考；修改时声明 keep axonometric angle, pastel palette and one-tower discipline, change only the architecture。',
    design: `# DESIGN：纪念碑悖论几何（gd-monument-isometric）v1.0

## 一、风格宣言与定位

- 第一眼感觉：漂浮在渐变天空里的一座粉彩不可能建筑，像一件可以走进去的错觉艺术装置。
- 来源考证：ustwo games 2014 年《Monument Valley》，艺术总监 Ken Wong 融合 M.C. Escher 不可能图形、印度-伊斯兰宫殿几何与低多边形极简，成为移动端美术十年标杆。
- 一句话 DNA：错觉几何 + 粉彩渐变天空 + 一屏一塔的图腾构图。
- 温度性格：中性偏暖；静谧、梦幻、几何禅。
- 适用：几何与拓扑、逻辑悖论、建筑结构、视错觉心理学、算法关卡思维；不适用：需要透视纵深、写实材质或热闹群像的题材。
- 与库内近邻差异：ds-isometric-tech 是工程沙盘、st-isometric-diorama 是黏土微缩地台；本条的身份证是「不可能几何 + 粉彩天空 + 图腾构图」。

## 二、复刻钥匙（身份证三把）

- ① 30° 等轴测 + 不可能几何连接：两段在透视里不可能相接的结构，在轴测里天衣无缝（Penrose 三角式）。
- ② 渐变天空当唯一光源：建筑三面靠明度差分界，无描边、无投影。
- ③ 一屏一塔 + 微小人形做比例尺，大量天空负空间。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F9D9C8 | 天空杏粉，大面积同色相渐变 |
| 主色 | #E8837E | 珊瑚塔身 |
| 次色 | #7D6B9E | 薄暮紫侧面 |
| 强调一 | #66B8B0 | 湖水青 |
| 强调二 | #3A3A5C | 深靛剪影 |

- 色彩规律：一屏只取 2-3 组邻近色；#FBF3E6 奶白只做高光；建筑三面靠明度差分界，禁跨色相乱配。

## 四、光线模型

- 光照模型：无光源平涂 + 三面明度公式（近似顶亮侧暗），渐变天空充当环境光。
- 阴影规则：无投影；结构关系全部交给三面明度差。
- 调色风格名：pastel-gradient-sky。

## 五、质感与瑕疵参数

- 主纹理：哑光平面低多边形三面色块（matte flat facets）。
- 次纹理：轻微胶片颗粒。
- 颗粒等级：1（prompt 词：subtle film grain）；边缘品质：无描边锐利几何棱线；做旧等级：无。

## 六、形状与线条

- 零描边纯色块；几何模块词汇=楼梯、拱门、旋钮、塔台。
- 关键特征是 Penrose 三角式「不可能连接」；一切边缘服从 30° 等轴测网格。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：flat matte low-poly isometric rendering with gradient-sky ambient light and subtle film grain
- 表面处理：matte 平面，禁塑料光泽、禁写实反射。

## 八、构图版式

- 等距正交；单体纪念碑居中的图腾式构图；垂直纵向构图优先。
- 大量天空负空间；微小人形做比例尺；一屏一塔。

## 九、字体图文

- 标题：思源黑体 Light / MiSans（几何极简气质）；正文：思源黑体 / MiSans。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "isometric impossible architecture inspired by Monument Valley, one pastel monument tower floating in a soft gradient sky, coral pink, dusty teal and muted violet facets, flat matte surfaces shaded by three-tone facet lighting, no outlines, Escher-style paradox staircases and arches, a tiny lone figure for scale, serene dreamlike puzzle mood, generous negative space, clean low-poly geometry, subtle film grain, orthographic 30-degree axonometric view, minimalist sacred architecture"
- 负面短语："no perspective vanishing point, no outlines, no photorealism, no texture detail, no realistic lighting, no clutter, no multiple buildings, no neon glow, no dark horror mood, no busy background, no text, no watermark"
- 色板行："Palette: apricot sky #F9D9C8, coral tower #E8837E, dusk violet #7D6B9E, lake teal #66B8B0, deep indigo #3A3A5C"
- 冲突禁词：perspective vanishing point / outline / photorealistic / neon glow / clutter / horror。

## 十一、动效倾向

- 能量档位：calm；缓动人格：几何禅乐派——power2.inOut 匀滑对位，旋转与位移走精确弧线，无过冲。
- 入场：ent-rise（塔身逐段搭建）、ent-mask-reveal（天空先行）；转场：trn-graphic-match 几何对位 + trn-shape-morph 悖论重组。
- 动效禁忌：硬切、弹跳过冲、随机抖动——错觉世界必须精确。

## 十二、禁止项与验收清单

- 禁止：透视灭点混入／描边／一屏多座建筑／写实材质与投影／高饱和荧光色。
- [ ] 1. 全画为 30° 等轴测，无透视灭点。
- [ ] 2. 建筑三面明度分界清晰，无描边无投影。
- [ ] 3. 一屏只有一座纪念碑 + 一个微小人形。
- [ ] 4. 天空为大面积同色相渐变，负空间充足。
- [ ] 5. 吸管抽查主色块落在五色色板内。
`,
    builtIn: true,
  },
  {
    id: 'gd-journey-dune-minimal',
    name: '流沙圣途极简',
    nameEn: 'Journey Dune Minimalism',
    category: '游戏美术',
    description:
      '金色沙海铺满整个画面，远处雪山之下一粒红斗篷剪影在逆光里跋涉。85% 单色系沙金渐变配唯一饱和红点，逆光长影与远景雾化托起崇高、孤独的朝圣感，暖调极简主义的沙漠圣途。',
    suitableFor: '沙漠与地貌演化、文明兴衰考古、能量与熵、迁徙行为、孤独与协作心理',
    palette: {
      bg: '#D9973F',
      primary: '#F6D8A0',
      secondary: '#8A4A32',
      accent: ['#A5352C', '#3E5C8C'],
    },
    fonts: { display: '思源宋体 Light（圣途留白衬线）', body: '思源黑体' },
    mood: ['崇高', '孤独', '朝圣感', '暖'],
    forbidden: [
      '禁止第二个饱和色与红斗篷抢戏',
      '禁止水平死板的地平线（沙丘必须有曲线动势）',
      '禁止主角占比过大（渺小感是主题）',
      '禁止绿植与现代物件入画',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '大漠滑行派：power1.inOut 长距缓滑，sine 起伏如沙脊，红斗篷飘带永远后拖',
      entranceStyle: '模糊聚焦（ent-blur-focus）雾中显影 + 主角先行（cho-hero-first）红点引导视线',
      transitionStyle: '世界横移（trn-world-pan）沙丘连续横移 + 散焦叠化（trn-defocus-dissolve）章节色温切换',
      notes: '沙粒闪点 amb-float-drift 常驻；镜头 cam-pan 缓移追随剪影；章节切换用色彩继承（trn-color-carry）整组色相平移（金→暮蓝→雪白）',
    },
    mediumClaim: 'painterly minimalist desert landscape with shimmering sand specular and atmospheric haze',
    texture: {
      heroTexture: '沙面各向异性闪点（glittering anisotropic sand sparkle）',
      secondary: ['大气雾化散射', '飘带布料流动感'],
      grainLevel: 1,
      grainPromptWord: 'soft atmospheric haze, subtle grain',
      edgeQuality: '无描边软边色域，沙脊线锐利有曲线动势',
      agingLevel: 'none（风蚀圆钝的遗迹但画面干净）',
    },
    lighting: {
      model: '强逆光 + 黄金时刻轮廓光，远景大气散射雾化，太阳常在画内或刚出画',
      shadow: '超长投影拖过沙脊，方向统一',
      gradeName: 'golden-backlight-haze',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'minimalist desert landscape in the style of Journey by thatgamecompany, vast golden sand dunes with elegant S-curve ridges, a tiny red-cloaked figure with a flowing scarf walking toward a distant shining mountain, strong backlight and long shadows, glittering sand sparkle, hazy atmospheric perspective, weathered stone ruins half buried in sand, warm amber palette with one saturated red accent, serene sacred pilgrimage mood, no outlines, painterly minimalism, generous negative space',
      negativePrompt:
        'no photorealism, no outlines, no busy detail, no vegetation, no modern objects, no crowds, no cold blue daylight, no harsh saturation beyond the red cloak, no cartoon face, no text, no watermark',
      paletteLine:
        'Palette: sand gold #D9973F, ridge highlight #F6D8A0, ruin ochre #8A4A32, cloak red #A5352C, dusk blue #3E5C8C',
      bannedWords: ['photorealistic', 'outline', 'vegetation', 'modern objects', 'crowds', 'cartoon face'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D9973F',
        '--primary': '#F6D8A0',
        '--secondary': '#8A4A32',
        '--accent': '#A5352C',
        '--accent-2': '#3E5C8C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '崇高而孤独，像一场铺满金沙的无声朝圣',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'cinematic scale contrast, tiny figure against vast space, serene sacred stillness',
    },
    temperature: {
      axis: 'warm',
      register: 'golden-hour-sublime',
      kelvinHint: 'low golden-hour sun',
      promptWords: 'scorching amber sand glow softened by hazy atmospheric distance',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'wind-rippled shimmering sand',
      imperfection: 'glittering anisotropic sand sparkle, wind-worn stone edges',
      promptWords: 'shimmering sand specular, soft painterly haze',
    },
    referenceAnchors: [
      { term: 'Journey by thatgamecompany', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Journey 锚渗漏强：会自动带出红斗篷旅人、飘带与远山圣峰构图；非旅人主体时改述为 minimalist golden desert 并明确主体' },
      { term: 'golden hour desert photography', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能引入写实颗粒与镜头光斑，需保持 painterly minimalism 声明压制' },
    ],
    lightingScript: {
      keySource: 'low sun inside or just outside the frame',
      direction: 'strong backlight toward camera',
      quality: 'hard',
      fillAndShadow: 'ultra-long unified shadows dragging across dune ridges, warm bounce fill from sand',
      rim: 'golden rim light outlining the silhouette',
      atmosphere: 'hazy atmospheric scattering toward the horizon',
      contrastRatio: 'medium-high 6:1 against the sun',
      promptLine: 'strong golden-hour backlight, ultra-long shadows across dune ridges, golden rim on the tiny silhouette, hazy distance',
    },
    feelLexicon: [
      { feel: '朝圣崇高', channel: 'composition', promptPhrase: 'a tiny lone figure under three percent of frame height against colossal dunes', avoidWords: ['close-up hero', 'crowds'] },
      { feel: '大漠流动', channel: 'composition', promptPhrase: 'sweeping S-curve dune ridges cutting the frame diagonally', avoidWords: ['flat horizon', 'static grid'] },
      { feel: '唯一执念', channel: 'color', promptPhrase: 'one saturated cloak-red accent inside an 85 percent monochrome amber field', avoidWords: ['second accent color', 'rainbow'] },
    ],
    negativeDiscipline: [
      { avoid: 'second saturated accent', insteadSay: 'single cloak-red focal point in a monochrome amber field', severity: 'hard' },
      { avoid: 'flat horizontal horizon', insteadSay: 'dynamic S-curve dune ridges with diagonal momentum', severity: 'hard' },
      { avoid: 'vegetation and modern objects', insteadSay: 'bare wind-sculpted sand with half-buried ancient stone ruins', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：85% 沙金单色域、唯一红点主角 ≤3% 画幅、强逆光长影、远景雾化。同章节同批生成并冻结 model/size/quality；章节换色温时用 keep composition grammar, shift the whole palette from gold to dusk blue 整组平移；修改时声明 keep backlight and red-dot discipline, change only the terrain。',
    design: `# DESIGN：流沙圣途极简（gd-journey-dune-minimal）v1.0

## 一、风格宣言与定位

- 第一眼感觉：金色沙海铺满整个画面，远处雪山之下一粒红斗篷剪影在逆光里跋涉。
- 来源考证：thatgamecompany 2012 年《Journey》，艺术总监 Matt Nava 以极简主义处理沙漠——整片画面交给沙丘曲线与逆光，主角红斗篷是唯一强对比，获 D.I.C.E. 与 BAFTA 多项年度大奖。
- 一句话 DNA：85% 单色系沙金 + 唯一红点 + 逆光长影的朝圣极简。
- 温度性格：暖；崇高、孤独、朝圣感。
- 适用：沙漠与地貌演化、文明兴衰考古、能量与熵、迁徙行为、孤独与协作心理；不适用：热闹群像、绿植生态、现代都市题材。

## 二、复刻钥匙（身份证三把）

- ① 85% 单色系沙金渐变 + 唯一饱和红点（红斗篷是全画唯一强对比）。
- ② 强逆光 + 超长投影 + 远景大气雾化，太阳常在画内。
- ③ 微小主角（占画面不到 3%）与巨大地貌的尺度对比。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #D9973F | 沙金主域 |
| 主色 | #F6D8A0 | 沙脊高光 |
| 次色 | #8A4A32 | 遗迹赭红 |
| 强调一 | #A5352C | 斗篷红（唯一饱和对比） |
| 强调二 | #3E5C8C | 暮蓝（夜章色温） |

- 色彩规律：全画同色系沙金渐变占 85% 以上；#F2E3C8 雾化天光做远景；章节情绪靠整体色温切换（金→暮蓝→雪白）。

## 四、光线模型

- 光照模型：强逆光 + 黄金时刻轮廓光；远景大气散射雾化。
- 阴影规则：超长投影拖过沙脊，方向统一；沙丘暗面走同色系加深。
- 调色风格名：golden-backlight-haze。

## 五、质感与瑕疵参数

- 主纹理：沙面各向异性闪点（glittering sand sparkle）。
- 次纹理：大气雾化散射、飘带布料流动感。
- 颗粒等级：1（prompt 词：soft atmospheric haze, subtle grain）；边缘品质：无描边软边色域；做旧等级：无。

## 六、形状与线条

- 无描边；巨大平滑的沙丘 S 曲线切割画面。
- 建筑是风蚀圆钝的碑塔剪影；角色是极简三角形斗篷 + 飘带。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：painterly minimalist desert landscape with shimmering sand specular and atmospheric haze
- 表面处理：绘画感软面，沙粒闪点是唯一「高光材质」。

## 八、构图版式

- 沙丘对角曲线或超低地平线；主角占画面不到 3%。
- 纵深靠沙脊层层推远；竖构图可用「滑沙」俯冲视角。

## 九、字体图文

- 标题：思源宋体 Light（圣途留白衬线）；正文：思源黑体。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "minimalist desert landscape in the style of Journey by thatgamecompany, vast golden sand dunes with elegant S-curve ridges, a tiny red-cloaked figure with a flowing scarf walking toward a distant shining mountain, strong backlight and long shadows, glittering sand sparkle, hazy atmospheric perspective, weathered stone ruins half buried in sand, warm amber palette with one saturated red accent, serene sacred pilgrimage mood, no outlines, painterly minimalism, generous negative space"
- 负面短语："no photorealism, no outlines, no busy detail, no vegetation, no modern objects, no crowds, no cold blue daylight, no harsh saturation beyond the red cloak, no cartoon face, no text, no watermark"
- 色板行："Palette: sand gold #D9973F, ridge highlight #F6D8A0, ruin ochre #8A4A32, cloak red #A5352C, dusk blue #3E5C8C"
- 冲突禁词：photorealistic / outline / vegetation / modern objects / crowds / cartoon face。

## 十一、动效倾向

- 能量档位：calm；缓动人格：大漠滑行派——power1.inOut 长距缓滑，sine 起伏如沙脊。
- 入场：ent-blur-focus（雾中显影）、cho-hero-first（红点引导）；转场：trn-world-pan 沙丘横移 + trn-defocus-dissolve 章节色温切换。
- 动效禁忌：急停急起、弹跳、镜头抖动——朝圣的步伐是绵长的。

## 十二、禁止项与验收清单

- 禁止：第二个饱和色抢戏／水平死板地平线／主角占比过大／绿植与现代物件。
- [ ] 1. 红斗篷是全画唯一饱和强对比。
- [ ] 2. 沙丘曲线有动势，地平线非水平直线。
- [ ] 3. 主角渺小（<3% 画面），尺度对比成立。
- [ ] 4. 逆光长影方向统一，远景雾化。
- [ ] 5. 无绿植、无现代物件入画。
`,
    builtIn: true,
  },
  {
    id: 'gd-ink-gothic-cavern',
    name: '墨渊虫境童话',
    nameEn: 'Hollow Knight Ink Gothic',
    category: '游戏美术',
    description:
      '冷青雾气的地下王国里，苍白面具的小虫骑士提着骨钉，四周垂着发光孢子。手绘墨线粗细带呼吸，前中后三层雾景剪影递进，感染橙是唯一暖色警报。幽邃、哀婉，一部童话的暗面。',
    suitableFor: '昆虫与真菌生态、洞穴地质、瘟疫与免疫、生态系统崩溃、深海地下世界观',
    palette: {
      bg: '#1B2432',
      primary: '#E8E8E2',
      secondary: '#3E5566',
      accent: ['#9BD8DE', '#E8873C'],
    },
    fonts: { display: '思源宋体 SemiBold（哥特童话衬线）', body: '思源黑体' },
    mood: ['幽邃', '哀婉', '童话暗面', '冷'],
    forbidden: [
      '禁止暖色超过一处（感染橙唯一且小面积）',
      '禁止干净矢量线（墨线必须有手绘呼吸）',
      '禁止明亮天光（永远的地下）',
      '禁止恐怖血腥（是哀婉童话不是惊悚）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '墨线呼吸派：power2.out 轻落，垂坠元素 sine 微摆，动作间留哀婉停顿',
      entranceStyle: '遮罩揭示（ent-mask-reveal）雾中显形 + 自下升起（ent-rise）灯笼冷光先亮',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）雾层过渡 + 世界横移（trn-world-pan）卷轴舞台推进',
      notes: '孢子浮尘 amb-float-drift 常驻；灯笼冷光 amb-glow-pulse 微呼吸；前中后三层剪影用视差层（cho-parallax-layers）递进',
    },
    mediumClaim: 'hand-inked dark fairytale illustration with layered atmospheric mist and soft paper grain',
    texture: {
      heroTexture: '手绘墨线 2-3px 粗细呼吸 + 多层大气雾（layered mist）',
      secondary: ['柔和纸纹'],
      grainLevel: 1,
      grainPromptWord: 'soft paper grain, layered mist',
      edgeQuality: '手绘墨线轮廓，粗细不均匀有呼吸感',
      agingLevel: 'none',
    },
    lighting: {
      model: '局部灯笼冷光 + 大气透视：前景近黑剪影、中景主体、远景雾化三层递进',
      shadow: '前景剪影近黑；层与层靠雾气亮度差分离',
      gradeName: 'cold-teal-aerial',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'hand-drawn dark fairytale in the style of Hollow Knight, a small pale-masked bug knight in a vast underground kingdom, cold teal and slate blue caverns, expressive ink outlines with varying line weight, layered misty depth with black foreground silhouettes, hanging vines and glowing blue spores, one restrained orange infection accent, melancholic gothic storybook mood, 2D side-scrolling stage composition, muted desaturated palette, soft paper grain, no photorealism',
      negativePrompt:
        'no bright cheerful colors, no warm daylight, no photorealism, no 3D render, no cute round chibi style, no clean vector lines, no neon cyberpunk glow, no human characters, no gore, no text, no watermark',
      paletteLine:
        'Palette: cavern blue-black #1B2432, pale mask #E8E8E2, misty teal #3E5566, spore glow #9BD8DE, infection orange #E8873C',
      bannedWords: ['cheerful colors', 'photorealistic', '3d render', 'chibi', 'neon', 'gore'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1B2432',
        '--primary': '#E8E8E2',
        '--secondary': '#3E5566',
        '--accent': '#9BD8DE',
        '--accent-2': '#E8873C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '幽邃而哀婉，像一部在冷青洞窟里翻开的童话暗面',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'melancholic gothic storybook mood, layered misty depth, muted desaturated palette',
    },
    temperature: {
      axis: 'cool',
      register: 'cavern-poetic-cool',
      kelvinHint: '',
      promptWords: 'cold teal cavern ambience with one restrained orange infection accent',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'soft inked paper',
      imperfection: 'breathing hand-inked line weight, soft paper grain',
      promptWords: 'hand-inked matte paper surface, layered atmospheric mist',
    },
    referenceAnchors: [
      { term: 'Hollow Knight game art', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Hollow Knight 锚渗漏强：会自动带出苍白面具虫骑士、骨钉与垂藤洞窟；非昆虫主体时先声明主体，再以 cold teal cavern fairytale 承接风格' },
      { term: 'Victorian gothic storybook illustration', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加装饰边框与烛光暖调，需以冷青色域与无边框声明压制' },
    ],
    lightingScript: {
      keySource: 'dim lanterns and bioluminescent spores',
      direction: 'local pools of cold light',
      quality: 'soft',
      fillAndShadow: 'near-black foreground silhouettes, layers separated by mist brightness',
      rim: 'faint cold rim from spore glow',
      atmosphere: 'layered atmospheric mist',
      contrastRatio: 'medium 4:1 across three depth layers',
      promptLine: 'dim lantern glow with bioluminescent accents, black foreground silhouettes, aerial perspective in cold teal mist',
    },
    feelLexicon: [
      { feel: '幽邃深空', channel: 'composition', promptPhrase: 'three-layer silhouette depth from near-black foreground to misty distance', avoidWords: ['flat single layer', 'bright daylight'] },
      { feel: '哀婉童话', channel: 'combo', promptPhrase: 'a small pale-masked figure dwarfed by hanging vines and drifting spores', avoidWords: ['cute chibi', 'cheerful'] },
      { feel: '疾病警报', channel: 'color', promptPhrase: 'one small restrained orange infection accent inside the cold teal field', avoidWords: ['warm daylight', 'multiple warm colors'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean vector lines', insteadSay: 'expressive hand-inked outlines with breathing line weight', severity: 'hard' },
      { avoid: 'warm daylight', insteadSay: 'perpetual underground gloom lit by cold lanterns and spores', severity: 'hard' },
      { avoid: 'gore and horror shock', insteadSay: 'melancholic gothic storybook restraint', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：洞窟蓝黑 #1B2432 底、手绘墨线呼吸、三层雾景剪影、感染橙唯一小面积。同章节同批生成并冻结 model/size/quality；跨章节以章首验收图为风格参考；修改时声明 keep teal fog layering and single orange accent, change only the creature or cavern。',
    design: `# DESIGN：墨渊虫境童话（gd-ink-gothic-cavern）v1.0

## 一、风格宣言与定位

- 第一眼感觉：冷青雾气的地下王国里，一只苍白面具的小虫骑士提着骨钉，四周垂着发光孢子。
- 来源考证：Team Cherry 2017 年《Hollow Knight》，美术 Ari Gibson 以传统手绘墨线塑造昆虫王国圣巢——冷青洞窟、苍白面具、多层雾景，确立「手绘暗黑童话」标准。
- 一句话 DNA：冷青灰域 + 苍白面具 + 唯一感染橙的墨线昆虫哥特。
- 温度性格：冷；幽邃、哀婉、童话暗面。
- 适用：昆虫与真菌生态、洞穴地质、瘟疫与免疫、生态系统崩溃、深海地下世界观；不适用：明亮日光、欢快childlike 题材。
- 与库内近邻差异：ch-dark-fable-illustration 是暖烛光天鹅绒 + 装饰边框的床边神话；本条是冷青洞窟 + 墨线昆虫哥特，无边框无烛光。

## 二、复刻钥匙（身份证三把）

- ① 冷青灰域 + 苍白面具 + 唯一感染橙：暖色出现即代表「疾病/危险」。
- ② 手绘墨线（2-3px 粗细呼吸）+ 前中后三层雾景剪影递进。
- ③ 圆中带尖的昆虫造型语汇：圆脑壳 + 尖角 + 垂坠曲线背景。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #1B2432 | 洞窟蓝黑 |
| 主色 | #E8E8E2 | 面具苍白（只给角色面具与骨骼） |
| 次色 | #3E5566 | 雾青中景 |
| 强调一 | #9BD8DE | 荧光孢子蓝 |
| 强调二 | #E8873C | 感染橙（唯一暖色警报） |

- 色彩规律：全域冷青灰蓝，#56506E 灰紫做过渡；感染橙唯一且小面积，出现即叙事事件。

## 四、光线模型

- 光照模型：局部灯笼冷光 + 大气透视，前景近黑剪影、中景主体、远景雾化三层递进。
- 阴影规则：前景剪影近黑；层与层靠雾气亮度差分离。
- 调色风格名：cold-teal-aerial。

## 五、质感与瑕疵参数

- 主纹理：手绘墨线 + 多层大气雾（雾 3 档）。
- 次纹理：柔和纸纹。
- 颗粒等级：1（prompt 词：soft paper grain, layered mist）；边缘品质：手绘墨线粗细呼吸；做旧等级：无。

## 六、形状与线条

- 手绘墨线轮廓 2-3px、粗细带呼吸不均匀。
- 角色是圆中带尖的昆虫剪影（圆脑壳 + 尖角）；背景多为垂坠曲线（藤蔓、蛛丝、钟乳石）。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：hand-inked dark fairytale illustration with layered atmospheric mist and soft paper grain
- 表面处理：哑光纸面 + 雾，禁 3D 渲染质感。

## 八、构图版式

- 横向卷轴舞台式；顶部垂藤/钟乳做天然画框。
- 前中后三层剪影景深；角色偏小衬托空间幽深。

## 九、字体图文

- 标题：思源宋体 SemiBold（哥特童话衬线）；正文：思源黑体。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "hand-drawn dark fairytale in the style of Hollow Knight, a small pale-masked bug knight in a vast underground kingdom, cold teal and slate blue caverns, expressive ink outlines with varying line weight, layered misty depth with black foreground silhouettes, hanging vines and glowing blue spores, one restrained orange infection accent, melancholic gothic storybook mood, 2D side-scrolling stage composition, muted desaturated palette, soft paper grain, no photorealism"
- 负面短语："no bright cheerful colors, no warm daylight, no photorealism, no 3D render, no cute round chibi style, no clean vector lines, no neon cyberpunk glow, no human characters, no gore, no text, no watermark"
- 色板行："Palette: cavern blue-black #1B2432, pale mask #E8E8E2, misty teal #3E5566, spore glow #9BD8DE, infection orange #E8873C"
- 冲突禁词：cheerful colors / photorealistic / 3d render / chibi / neon / gore。

## 十一、动效倾向

- 能量档位：calm；缓动人格：墨线呼吸派——power2.out 轻落，垂坠元素 sine 微摆，动作间留哀婉停顿。
- 入场：ent-mask-reveal（雾中显形）、ent-rise；转场：trn-defocus-dissolve 雾层过渡 + trn-world-pan 卷轴推进。
- 动效禁忌：欢快弹跳、快速闪切、满屏亮光。

## 十二、禁止项与验收清单

- 禁止：暖色超过一处／干净矢量线／明亮天光／恐怖血腥。
- [ ] 1. 全画冷青灰域，感染橙至多一处且小面积。
- [ ] 2. 墨线有手绘呼吸感，非矢量等宽。
- [ ] 3. 前中后三层雾景剪影递进成立。
- [ ] 4. 苍白只给面具与骨骼元素。
- [ ] 5. 氛围哀婉而非血腥惊悚。
`,
    builtIn: true,
  },
  {
    id: 'gd-rubber-hose-toon',
    name: '橡皮管老卡通',
    nameEn: 'Cuphead Rubber Hose Toon',
    category: '游戏美术',
    description:
      '泛黄胶片颗粒里，面条手脚、豆豆眼、白手套的老卡通在水彩布景前又蹦又跳。角色赛璐璐平涂对水彩背景，满幅划痕与泛黄罩染。癫狂、复古、爵士节奏感，1930 年代橡皮管动画的手绘复刻。',
    suitableFor: '动画史与电影技术、经济大萧条史、机械原理拟人化、爵士音乐、博弈与竞争',
    palette: {
      bg: '#F1E3C0',
      primary: '#221F1A',
      secondary: '#7A99A8',
      accent: ['#C8332B', '#D9A032'],
    },
    fonts: { display: '思源黑体 Heavy（1930s 招牌粗字气质，可配站酷快乐体）', body: '思源黑体' },
    mood: ['癫狂', '复古', '爵士节奏', '暖'],
    forbidden: [
      '禁止干净无颗粒的现代数字感（做旧是本体）',
      '禁止关节分明的肢体（必须橡皮管）',
      '禁止高饱和荧光色',
      '禁止把水彩背景画成平涂色块',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '橡皮管弹性派：elastic.out 夸张回弹，squash-and-stretch 满档，12fps 逐帧手感',
      entranceStyle: '弹性放大（ent-pop-scale）蹦入 + 拖影冲入（ent-smear-in）面条肢体甩进画面',
      transitionStyle: '硬切（trn-hard-cut）配爵士重音 + 闪帧切（trn-flash-cut）星形虹彩过场',
      notes: '角色永远面向观众表演；帧间轻微抖动模拟老胶片；重音处 emp-shake 全画面震；水彩背景卷轴循环',
    },
    mediumClaim: 'hand-inked 1930s rubber hose cel animation over watercolor backgrounds with heavy film grain',
    texture: {
      heroTexture: '满幅 1930s 胶片颗粒与放映划痕（heavy film grain）',
      secondary: ['赛璐璐灰尘污点', '水彩纸纹', '四角轻渐晕'],
      grainLevel: 3,
      grainPromptWord: 'heavy film grain, cel dust and scratches',
      edgeQuality: '手绘墨线粗细不匀（笔尖压力感）',
      agingLevel: 'heavy vintage（泛黄褐罩染 + 划痕做旧）',
    },
    lighting: {
      model: '角色赛璐璐平涂无光影，背景水彩自带明暗渐变，整体像被放映机灯泡照过',
      shadow: '无角色投影；四角轻渐晕（projector vignette）',
      gradeName: 'projector-sepia-vignette',
    },
    eraArtifacts: ['1930s 胶片颗粒与放映划痕', '赛璐璐灰尘与污点', '泛黄褐罩染（sepia vignette）', '帧间轻微抖动'],
    promptKit: {
      styleSuffix:
        '1930s rubber hose cartoon in the style of Cuphead, hand-inked characters with noodle limbs, pie-cut eyes and white gloves, flat cel colors over muted watercolor backgrounds, aged cream paper tone with heavy film grain, dust and scratches, slight sepia vignette, bouncy vaudeville poses, vintage Fleischer animation aesthetic, tomato red and mustard yellow accents, playful jazz-age energy, traditional 2D animation frame, no digital smoothness',
      negativePrompt:
        'no clean digital lines, no modern anime style, no 3D render, no photorealism, no neon colors, no gradients on characters, no straight rigid limbs, no crisp noise-free image, no CGI lighting, no text, no watermark',
      paletteLine:
        'Palette: aged cream #F1E3C0, ink black #221F1A, watercolor blue-gray #7A99A8, tomato red #C8332B, mustard yellow #D9A032',
      bannedWords: ['clean digital lines', 'modern anime', '3d render', 'neon', 'photorealistic', 'CGI'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F1E3C0',
        '--primary': '#221F1A',
        '--secondary': '#7A99A8',
        '--accent': '#C8332B',
        '--accent-2': '#D9A032',
      },
      grainOverlayOpacity: 0.18,
      halftone: false,
      vignette: 0.25,
    },
    firstImpression: {
      oneLiner: '癫狂而复古，像午夜放映机里跳出的爵士年代卡通',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'playful bouncy shapes, vintage vaudeville energy, handmade imperfections',
    },
    temperature: {
      axis: 'warm',
      register: 'sepia-nostalgic-warm',
      kelvinHint: '',
      promptWords: 'aged cream paper tone with warm sepia projector cast',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'worn film cel over watercolor paper',
      imperfection: 'heavy film grain, cel dust, scratches, corner vignette',
      promptWords: 'heavy 1930s film grain, cel dust and scratches, watercolor paper texture',
    },
    referenceAnchors: [
      { term: '1930s Fleischer rubber hose animation', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会自动带出面条肢体、豆豆眼与白手套角色军规，非角色主体（图表/机械）也会被拟人化，需明确 no characters 或接受拟人' },
      { term: 'Cuphead game art', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: 'Cuphead 锚渗漏强：易带出茶杯头角色与 boss 战构图，通用场景时降权使用或删除' },
    ],
    lightingScript: {
      keySource: 'implied projector bulb, painted into the frame',
      direction: 'frontal stage light',
      quality: 'flat',
      fillAndShadow: 'flat cel characters with no cast shadows, watercolor backgrounds carry their own painted shading',
      rim: 'none',
      atmosphere: 'dusty projection room haze via grain',
      contrastRatio: 'medium 3:1 with sepia vignette',
      promptLine: 'flat cel shading on characters, painted watercolor backdrop light, slight sepia projector vignette',
    },
    feelLexicon: [
      { feel: '爵士癫狂', channel: 'composition', promptPhrase: 'bouncy vaudeville poses mid-performance facing the audience', avoidWords: ['static pose', 'stiff'] },
      { feel: '老胶片做旧', channel: 'surface', promptPhrase: 'heavy film grain with dust, scratches and a slight sepia vignette', avoidWords: ['crisp clean image', 'noise-free'] },
      { feel: '双层世界', channel: 'surface', promptPhrase: 'flat cel-painted characters over muted watercolor wash backgrounds', avoidWords: ['unified digital rendering'] },
    ],
    negativeDiscipline: [
      { avoid: 'clean digital smoothness', insteadSay: 'hand-inked lines with heavy film grain and cel dust', severity: 'hard' },
      { avoid: 'straight rigid limbs', insteadSay: 'jointless rubber-hose noodle limbs in bouncy curves', severity: 'hard' },
      { avoid: 'neon colors', insteadSay: 'muted print-era primaries under a yellowed sepia wash', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：做旧奶油底 #F1E3C0、面条肢体+豆豆眼+白手套军规、角色平涂 vs 背景水彩双层、满幅胶片颗粒。同章节同批生成并冻结 model/size/quality；角色造型首图定型后逐字复述服装道具；修改时声明 keep 1930s rubber hose character grammar and film aging, change only the action。',
    design: `# DESIGN：橡皮管老卡通（gd-rubber-hose-toon）v1.0

## 一、风格宣言与定位

- 第一眼感觉：泛黄胶片颗粒里，面条手脚、白手套、豆豆眼的老卡通角色在水彩布景前又蹦又跳。
- 来源考证：StudioMDHR 2017 年《Cuphead》逐帧手绘复刻 1930 年代 Fleischer/早期迪士尼「橡皮管动画」：赛璐璐墨线 + 水彩背景 + 老胶片做旧，全部真人手绘上墨。
- 一句话 DNA：面条肢体 + 豆豆眼 + 白手套的 1930s 造型军规，配满幅胶片做旧。
- 温度性格：暖；癫狂、复古、爵士节奏感。
- 适用：动画史与电影技术、经济大萧条史、机械原理拟人化、爵士音乐、博弈与竞争；不适用：需要洁净现代感或写实证据感的题材。
- 与库内近邻差异：showa-retro-cel 是日系 70-80s TV 胶片赛璐璐；本条是美系 1930s 橡皮管血统——面条肢体、水彩背景、更重的做旧等级。

## 二、复刻钥匙（身份证三把）

- ① 1930s 造型军规：面条肢体（无关节橡皮管曲线）+ 豆豆派眼（pie-cut eyes）+ 三指白手套。
- ② 双层材质：角色赛璐璐平涂 vs 背景水彩灰调，两个世界叠在一帧里。
- ③ 满幅胶片颗粒、划痕污点与泛黄罩染——做旧是本体不是滤镜。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F1E3C0 | 做旧奶油底 |
| 主色 | #221F1A | 上墨黑 |
| 次色 | #7A99A8 | 水彩蓝灰背景 |
| 强调一 | #C8332B | 番茄红 |
| 强调二 | #D9A032 | 芥末黄 |

- 色彩规律：低饱和印刷感三原色 + 整体 #B8845A 黄褐罩染；角色色少而平，背景水彩灰调退后。

## 四、光线模型

- 光照模型：角色赛璐璐平涂无光影；背景水彩自带明暗渐变；整体像被放映机灯泡照过。
- 阴影规则：无角色投影；四角轻渐晕。
- 调色风格名：projector-sepia-vignette。

## 五、质感与瑕疵参数

- 主纹理：满幅 1930s 胶片颗粒与放映划痕。
- 次纹理：赛璐璐灰尘污点、水彩纸纹、四角渐晕。
- 颗粒等级：3（prompt 词：heavy film grain, cel dust and scratches）；边缘品质：手绘墨线粗细不匀；做旧等级：重度复古。

## 六、形状与线条

- 一切肢体是无关节的橡皮管曲线，形状圆润弹性、拒绝直线。
- 手绘墨线带笔尖压力感；角色姿态永远是歌舞杂耍（vaudeville）式表演。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：hand-inked 1930s rubber hose cel animation over watercolor backgrounds with heavy film grain
- 表面处理：赛璐璐平涂 + 水彩纸面，禁数字平滑。

## 八、构图版式

- 舞台正面视角；角色永远面向观众表演。
- 背景是可循环的水彩布景卷轴；构图饱满热闹但主角居中。

## 九、字体图文

- 标题：思源黑体 Heavy（1930s 招牌粗字气质）；正文：思源黑体。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1930s rubber hose cartoon in the style of Cuphead, hand-inked characters with noodle limbs, pie-cut eyes and white gloves, flat cel colors over muted watercolor backgrounds, aged cream paper tone with heavy film grain, dust and scratches, slight sepia vignette, bouncy vaudeville poses, vintage Fleischer animation aesthetic, tomato red and mustard yellow accents, playful jazz-age energy, traditional 2D animation frame, no digital smoothness"
- 负面短语："no clean digital lines, no modern anime style, no 3D render, no photorealism, no neon colors, no gradients on characters, no straight rigid limbs, no crisp noise-free image, no CGI lighting, no text, no watermark"
- 色板行："Palette: aged cream #F1E3C0, ink black #221F1A, watercolor blue-gray #7A99A8, tomato red #C8332B, mustard yellow #D9A032"
- 冲突禁词：clean digital lines / modern anime / 3d render / neon / photorealistic / CGI。

## 十一、动效倾向

- 能量档位：high；缓动人格：橡皮管弹性派——elastic.out 夸张回弹，squash-and-stretch 满档，12fps 逐帧手感。
- 入场：ent-pop-scale（蹦入）、ent-smear-in（面条肢体甩入）；转场：trn-hard-cut 配爵士重音 + trn-flash-cut 星形过场。
- 动效禁忌：平滑数字补间、匀速位移、静止无表演。

## 十二、禁止项与验收清单

- 禁止：干净无颗粒的现代数字感／关节分明的肢体／高饱和荧光色／水彩背景平涂化。
- [ ] 1. 满幅胶片颗粒与划痕可见，四角轻渐晕。
- [ ] 2. 肢体全部为橡皮管曲线，无关节。
- [ ] 3. 角色平涂 vs 背景水彩双层材质分明。
- [ ] 4. 整体泛黄罩染，无荧光色。
- [ ] 5. 角色面向观众、姿态弹性夸张。
`,
    builtIn: true,
  },
  {
    id: 'gd-windwaker-toon-shade',
    name: '海风卡通渲染',
    nameEn: 'Wind Waker Toon Shade',
    category: '游戏美术',
    description:
      '高饱和的碧海蓝天里，一座卡通小岛轮廓分明，光影像贴纸一样「啪」地贴在物体上。两阶硬边色阶、纯色椭圆投影、漩涡符号化的云与风，明朗、冒险、海风假日的暖调 3D 卡通渲染范式。',
    suitableFor: '海洋与气象、航海与风力原理、地理岛屿生态、儿童向物理启蒙、游戏技术史',
    palette: {
      bg: '#9FDCEB',
      primary: '#2FA7C7',
      secondary: '#7CBF4D',
      accent: ['#D94F30', '#F4E4A6'],
    },
    fonts: { display: '思源黑体 Bold（圆润明快游戏体）', body: '思源黑体 / MiSans' },
    mood: ['明朗', '冒险', '海风假日', '暖'],
    forbidden: [
      '禁止柔和渐变明暗（色阶必须两阶硬边）',
      '禁止写实材质贴图',
      '禁止低饱和阴天调（这是永远的假日）',
      '禁止特效写实化（烟火必须符号图形）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '海风弹跳派：back.out 轻快过冲，动作预备明显，符号特效两拍即收',
      entranceStyle: '弹性放大（ent-pop-scale）角色蹦入 + 方向滑入（ent-slide-fade）风线牵引',
      transitionStyle: '漩涡图形匹配（trn-graphic-match）云涡转场 + 横移换景（trn-world-pan）海面推进',
      notes: '风向线与旗帜常驻画面动势；爆炸/浪花全部符号化漩涡图形两拍收；焦点角色 emp-pulse 轻弹强调',
    },
    mediumClaim: 'cel-shaded 3D cartoon rendering with hard two-band toon ramp and graphic stylized effects',
    texture: {
      heroTexture: '纯平涂两阶色面（无贴图细节）',
      secondary: ['符号化漩涡特效图形（graphic swirl effects）'],
      grainLevel: 0,
      grainPromptWord: 'perfectly clean toon shading, no grain',
      edgeQuality: '硬边两阶色阶分界，细描边或无描边',
      agingLevel: 'none（永远的假日新色）',
    },
    lighting: {
      model: '两阶 toon ramp 硬边分界；暗阶是亮阶加深 15-20% 且色相微偏紫',
      shadow: '无写实软阴影，投影是纯色椭圆色块（blob shadows）；高光是贴纸状白形',
      gradeName: 'tropical-two-band',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cel-shaded 3D cartoon world in the style of Zelda Wind Waker, hard-edged two-tone toon shading, saturated tropical palette of turquoise sea, cyan sky and green grass, rounded expressive characters with bold simple faces, graphic swirl clouds and wind lines, flat color blob shadows, sticker-like highlights, cheerful seaside adventure mood, clean stylized geometry, bright even daylight, no realistic textures, crisp game-art rendering',
      negativePrompt:
        'no realistic textures, no soft gradient shading, no photorealism, no gritty mood, no desaturated colors, no complex material detail, no realistic human anatomy, no motion blur, no dark horror tone, no text, no watermark',
      paletteLine:
        'Palette: sky cyan #9FDCEB, ocean teal #2FA7C7, grass green #7CBF4D, sail red #D94F30, sand cream #F4E4A6',
      bannedWords: ['realistic textures', 'soft gradient', 'photorealistic', 'gritty', 'desaturated', 'motion blur'],
    },
    rendering: {
      cssVars: {
        '--bg': '#9FDCEB',
        '--primary': '#2FA7C7',
        '--secondary': '#7CBF4D',
        '--accent': '#D94F30',
        '--accent-2': '#F4E4A6',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '明朗而欢快，像一张贴纸拼出的海岛假日明信片',
      priceFeel: 'neutral',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'rounded friendly forms, cheerful saturated clarity, sticker-crisp shapes',
    },
    temperature: {
      axis: 'warm',
      register: 'tropical-holiday-warm',
      kelvinHint: 'bright even noon daylight',
      promptWords: 'sun-drenched turquoise and cyan holiday palette',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clean toon-shaded plastic-smooth surface',
      imperfection: 'none: perfectly clean flat color bands',
      promptWords: 'flawless flat two-band cel color, crisp game-art rendering',
    },
    referenceAnchors: [
      { term: 'Zelda Wind Waker toon shading', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Wind Waker 锚渗漏强：会带出绿衣少年、帆船与海岛构图；非航海主体先声明主体，或改述为 cel-shaded tropical cartoon world' },
      { term: 'cel-shaded 3D cartoon rendering', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'high tropical sun, single direction',
      direction: 'top-down slightly camera-side',
      quality: 'hard',
      fillAndShadow: 'two-band hard toon ramp, flat color blob shadows under objects',
      rim: 'none: sticker-like white highlights instead',
      atmosphere: 'crystal-clear holiday air',
      contrastRatio: 'two-step ramp, dark band 15-20 percent deeper with violet shift',
      promptLine: 'hard-edged two-tone cel shading under bright even daylight, flat blob shadows, sticker-like highlights',
    },
    feelLexicon: [
      { feel: '海风假日', channel: 'color', promptPhrase: 'saturated tropical palette of turquoise sea, cyan sky and green grass', avoidWords: ['desaturated', 'overcast'] },
      { feel: '风的形状', channel: 'composition', promptPhrase: 'graphic swirl clouds and curling wind lines as visible symbols', avoidWords: ['realistic clouds', 'motion blur'] },
      { feel: '贴纸光影', channel: 'light', promptPhrase: 'hard two-band toon ramp with flat blob shadows and sticker highlights', avoidWords: ['soft gradient shading'] },
    ],
    negativeDiscipline: [
      { avoid: 'soft gradient shading', insteadSay: 'hard-edged two-band toon ramp only', severity: 'hard' },
      { avoid: 'realistic textures', insteadSay: 'pure flat color surfaces with stylized geometry', severity: 'hard' },
      { avoid: 'desaturated gritty mood', insteadSay: 'permanent saturated seaside holiday brightness', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：两阶硬边 toon ramp、blob 椭圆投影、天空青 #9FDCEB 度假色域、漩涡符号特效。同章节同批生成并冻结 model/size/quality；跨镜头声明 keep two-band cel discipline and tropical palette, change only the island scene；特效永远符号化，出现写实烟火即退回重生成。',
    design: `# DESIGN：海风卡通渲染（gd-windwaker-toon-shade）v1.0

## 一、风格宣言与定位

- 第一眼感觉：高饱和的碧海蓝天里，一座卡通小岛轮廓分明，光影像贴纸一样「啪」地贴在物体上。
- 来源考证：任天堂 2002 年《塞尔达传说：风之杖》确立 3D 卡通渲染（cel shading）的行业范式——两阶硬边色阶、高饱和平涂大色块、符号化表情与风效，二十年后依旧是 toon shading 的第一引用。
- 一句话 DNA：两阶硬边 toon ramp + 高饱和度假色域 + 符号化漩涡特效。
- 温度性格：暖；明朗、冒险、海风假日。
- 适用：海洋与气象、航海与风力原理、地理岛屿生态、儿童向物理启蒙、游戏技术史；不适用：阴郁写实、证据感新闻题材。
- 与库内近邻差异：showa-retro-cel 是 2D 胶片赛璐璐平面；本条是 3D 卡通渲染语法（两阶色阶 + blob 投影 + 符号特效），媒介宣称完全不同。

## 二、复刻钥匙（身份证三把）

- ① 两阶硬边 toon ramp：每个物体只有亮/暗两阶，暗阶加深 15-20% 且色相微偏紫。
- ② 高饱和海洋度假色域：碧海、青天、草绿、奶黄沙滩。
- ③ 云/风/爆炸的漩涡符号化图形——特效永远是图形不是模拟。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #9FDCEB | 天空青 |
| 主色 | #2FA7C7 | 海洋蓝绿 |
| 次色 | #7CBF4D | 草地绿 |
| 强调一 | #D94F30 | 红帆点缀 |
| 强调二 | #F4E4A6 | 沙滩奶黄 |

- 色彩规律：高明度高饱和的度假色域；#F8F4E8 云朵白做云与高光；两阶色的暗阶统一偏紫。

## 四、光线模型

- 光照模型：两阶 toon ramp 硬边分界，明亮均匀白昼光。
- 阴影规则：投影是纯色椭圆色块（blob shadows）；高光是贴纸状白形。
- 调色风格名：tropical-two-band。

## 五、质感与瑕疵参数

- 主纹理：纯平涂两阶色面，材质 0 档。
- 次纹理：符号化漩涡特效图形。
- 颗粒等级：0（prompt 词：perfectly clean toon shading, no grain）；边缘品质：硬边色阶分界；做旧等级：无。

## 六、形状与线条

- 3D 模型带细描边或无描边；造型圆润夸张（大头身、粗眉大眼）。
- 云、风、爆炸全部符号化为漩涡与螺线图形。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：cel-shaded 3D cartoon rendering with hard two-band toon ramp and graphic stylized effects
- 表面处理：干净平涂，禁写实贴图与反射。

## 八、构图版式

- 2.5D 开阔取景；低地平线大天空。
- 主体角色近景 + 海平面远景；风向线与旗帜暗示画面动势。

## 九、字体图文

- 标题：思源黑体 Bold（圆润明快游戏体）；正文：思源黑体 / MiSans。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cel-shaded 3D cartoon world in the style of Zelda Wind Waker, hard-edged two-tone toon shading, saturated tropical palette of turquoise sea, cyan sky and green grass, rounded expressive characters with bold simple faces, graphic swirl clouds and wind lines, flat color blob shadows, sticker-like highlights, cheerful seaside adventure mood, clean stylized geometry, bright even daylight, no realistic textures, crisp game-art rendering"
- 负面短语："no realistic textures, no soft gradient shading, no photorealism, no gritty mood, no desaturated colors, no complex material detail, no realistic human anatomy, no motion blur, no dark horror tone, no text, no watermark"
- 色板行："Palette: sky cyan #9FDCEB, ocean teal #2FA7C7, grass green #7CBF4D, sail red #D94F30, sand cream #F4E4A6"
- 冲突禁词：realistic textures / soft gradient / photorealistic / gritty / desaturated / motion blur。

## 十一、动效倾向

- 能量档位：high；缓动人格：海风弹跳派——back.out 轻快过冲，动作预备明显。
- 入场：ent-pop-scale（角色蹦入）、ent-slide-fade（风线牵引）；转场：trn-graphic-match 云涡对位 + trn-world-pan 海面推进。
- 动效禁忌：写实物理模拟、慢速阴郁镜头、动态模糊。

## 十二、禁止项与验收清单

- 禁止：柔和渐变明暗／写实材质贴图／低饱和阴天调／特效写实化。
- [ ] 1. 每个物体只有两阶硬边色，暗阶偏紫。
- [ ] 2. 投影为纯色椭圆，高光为贴纸白形。
- [ ] 3. 色域高饱和高明度，无阴天灰。
- [ ] 4. 云/风/爆炸为漩涡符号图形。
- [ ] 5. 眯眼测试：轮廓分明如贴纸拼贴。
`,
    builtIn: true,
  },
  {
    id: 'gd-firewatch-layered-dusk',
    name: '暮火层叠剪影',
    nameEn: 'Firewatch Layered Dusk',
    category: '游戏美术',
    description:
      '橙红暮色里，山峦像五张剪纸一层比一层深地叠向观众，山脊上立着一座瞭望塔剪影。单色相从亮到暗切 4-6 层，层间雾气分离，辽阔、怀旧、黄昏孤独的暖调国家公园海报语法。',
    suitableFor: '森林与野火生态、地质与山脉形成、国家公园与保护区、大气光学、时间与季节变化',
    palette: {
      bg: '#F7CE8F',
      primary: '#C6472E',
      secondary: '#F2A24B',
      accent: ['#38201E', '#3F5E63'],
    },
    fonts: { display: '思源宋体 Bold（国家公园海报衬线）', body: '思源黑体' },
    mood: ['辽阔', '怀旧', '黄昏孤独', '暖'],
    forbidden: [
      '禁止跨色相乱配（一屏一个色相家族）',
      '禁止层数少于四层（纵深即本体）',
      '禁止取消前景近黑层（画面会飘）',
      '禁止写实纹理细节',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '暮色纵深派：power2.inOut 慢推慢移，层与层速度差恒定，无突变',
      entranceStyle: '视差分层入场（cho-parallax-layers）山层由远及近浮现 + 遮罩揭示（ent-mask-reveal）天空渐变先亮',
      transitionStyle: '色彩继承（trn-color-carry）整组色相平移换场景 + 世界横移（trn-world-pan）山脊线连续',
      notes: '镜头 cam-push-in 缓推时各层速度差制造纵深；雾层 amb-breathing 极缓呼吸；换场=色相家族整体平移（橙→青→紫）',
    },
    mediumClaim: 'flat layered silhouette poster shapes with atmospheric haze separation and subtle print grain',
    texture: {
      heroTexture: '无描边色块剪影层（flat poster shapes）',
      secondary: ['层间雾气分离（haze separation）', '轻微海报印刷颗粒'],
      grainLevel: 1,
      grainPromptWord: 'subtle print grain',
      edgeQuality: '剪影边缘干净锐利，山脊线起伏经过设计',
      agingLevel: 'none（复古气质但画面干净）',
    },
    lighting: {
      model: '逆光天空即光源；层与层之间靠雾气亮度差分离',
      shadow: '无体积细节；剪影边缘偶尔的轮廓亮线',
      gradeName: 'backlit-single-hue-stack',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'layered silhouette landscape in the style of Firewatch and WPA national park posters, five stacked mountain ridges fading from near-black foreground to warm amber sky, single-hue depth gradation in sunset orange and crimson, a lone watchtower silhouette on a ridge, flat poster shapes with no outlines, atmospheric haze separating each layer, subtle print grain, nostalgic wilderness solitude, clean graphic composition, low horizon with vast gradient sky, no photorealism',
      negativePrompt:
        'no photorealism, no texture detail, no outlines, no multiple hue clashes, no flat single-layer background, no characters in close-up, no buildings except towers, no neon colors, no clutter, no text, no watermark',
      paletteLine:
        'Palette: amber sky #F7CE8F, sunset orange #F2A24B, crimson ridge #C6472E, near-black foreground #38201E, cool teal variant #3F5E63',
      bannedWords: ['photorealistic', 'outline', 'hue clash', 'neon', 'clutter', 'texture detail'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7CE8F',
        '--primary': '#C6472E',
        '--secondary': '#F2A24B',
        '--accent': '#38201E',
        '--accent-2': '#3F5E63',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '辽阔而怀旧，像一张烫着暮色的国家公园老海报',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'nostalgic',
      edgeFeel: 'balanced',
      promptWords: 'nostalgic wilderness solitude, clean graphic composition, vast gradient sky',
    },
    temperature: {
      axis: 'warm',
      register: 'dusk-nostalgic-warm',
      kelvinHint: 'sunset amber glow',
      promptWords: 'sunset orange and crimson single-hue warmth fading into amber sky',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'flat poster print stock',
      imperfection: 'subtle print grain only',
      promptWords: 'flat matte poster shapes, subtle print grain',
    },
    referenceAnchors: [
      { term: 'WPA national park poster', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会倾向追加公园名标语排版与边框，纯风景画面需声明 no poster text and no border' },
      { term: 'Firewatch game art', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: 'Firewatch 锚会带出瞭望塔、黄昏松林与远足者剪影；非荒野主体时删除此锚只留 WPA 语法' },
    ],
    lightingScript: {
      keySource: 'backlit gradient dusk sky',
      direction: 'backlight from behind the ridges',
      quality: 'flat',
      fillAndShadow: 'no volume detail, layers separated by haze brightness steps',
      rim: 'occasional thin bright silhouette edge',
      atmosphere: 'atmospheric haze between each ridge layer',
      contrastRatio: 'stepped 4-6 value layers from near-black to sky',
      promptLine: 'backlit gradient sky as the only light, ridge layers separated by haze brightness, thin silhouette rim',
    },
    feelLexicon: [
      { feel: '纵深辽阔', channel: 'composition', promptPhrase: 'five stacked ridge silhouettes receding from near-black foreground to amber sky', avoidWords: ['single flat layer', 'clutter'] },
      { feel: '黄昏孤独', channel: 'combo', promptPhrase: 'a lone watchtower silhouette on a distant ridge under a vast gradient sky', avoidWords: ['crowds', 'close-up figures'] },
      { feel: '单色相家族', channel: 'color', promptPhrase: 'single-hue depth gradation within the sunset orange family', avoidWords: ['hue clash', 'rainbow'] },
    ],
    negativeDiscipline: [
      { avoid: 'multiple hue clashes', insteadSay: 'one hue family per frame graded only by value', severity: 'hard' },
      { avoid: 'texture detail', insteadSay: 'clean flat poster silhouette shapes', severity: 'hard' },
      { avoid: 'missing foreground layer', insteadSay: 'near-black foreground ridge anchoring the depth stack', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：4-6 层单色相剪影纵深、近黑前景层、逆光渐变天空、无描边。同章节同批生成并冻结 model/size/quality；换场景用色相家族整体平移（橙→青→紫）并声明 keep layer count and haze separation, shift the whole hue family only。',
    design: `# DESIGN：暮火层叠剪影（gd-firewatch-layered-dusk）v1.0

## 一、风格宣言与定位

- 第一眼感觉：橙红暮色里，山峦像五张剪纸一层比一层深地叠向观众，山脊上立着一座瞭望塔剪影。
- 来源考证：Campo Santo 2016 年《Firewatch》，Olly Moss 主导视觉——把 WPA 国家公园海报的层叠剪影语法搬进 3D：单色相山峦逐层变暗、雾气分隔、瞭望塔剪影成为标志构图。
- 一句话 DNA：单色相 4-6 层明度纵深 + 逆光渐变天空 + 剪影瞭望塔。
- 温度性格：暖；辽阔、怀旧、黄昏孤独。
- 适用：森林与野火生态、地质与山脉形成、国家公园与保护区、大气光学（暮色）、时间与季节变化；不适用：人物特写、密集信息图。
- 与库内近邻差异：ds-deco-futurism 共享 WPA 海报血统但走「旅行海报排印 + 放射线」；本条是纯风景层叠纵深语法，无标语无边框。

## 二、复刻钥匙（身份证三把）

- ① 单色相纵深：同一色相从亮到暗切 4-6 层，越近越暗越饱和。
- ② 逆光渐变天空 + 剪影瞭望塔（垂直元素打破水平层叠）。
- ③ 层间雾气分离——每层之间有亮度台阶，纵深靠雾不靠透视。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F7CE8F | 天光杏黄 |
| 主色 | #C6472E | 猩红山脊 |
| 次色 | #F2A24B | 落日橙中层 |
| 强调一 | #38201E | 近黑前景 |
| 强调二 | #3F5E63 | 冷青变体（夜景用） |

- 色彩规律：#7C2E2A 暗酒红做次深层；换场景=整组色相平移（橙→青→紫），一屏永远一个色相家族。

## 四、光线模型

- 光照模型：逆光天空即光源；层与层之间靠雾气亮度差分离。
- 阴影规则：无体积细节，只有剪影边缘偶尔的轮廓亮线。
- 调色风格名：backlit-single-hue-stack。

## 五、质感与瑕疵参数

- 主纹理：无描边色块剪影层。
- 次纹理：层间雾气、轻微海报印刷颗粒。
- 颗粒等级：1（prompt 词：subtle print grain）；边缘品质：剪影边缘干净锐利；做旧等级：无。

## 六、形状与线条

- 无描边色块剪影；山脊线是唯一「线条」，起伏节奏经过设计。
- 树木、鹿、塔全部是边缘干净的剪影图形。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：flat layered silhouette poster shapes with atmospheric haze separation and subtle print grain
- 表面处理：海报平面，禁写实纹理。

## 八、构图版式

- 水平层叠、地平线偏低；瞭望塔/孤树等垂直元素打破水平。
- 前景近黑框边（树枝、山石）包裹视线。

## 九、字体图文

- 标题：思源宋体 Bold（国家公园海报衬线）；正文：思源黑体。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "layered silhouette landscape in the style of Firewatch and WPA national park posters, five stacked mountain ridges fading from near-black foreground to warm amber sky, single-hue depth gradation in sunset orange and crimson, a lone watchtower silhouette on a ridge, flat poster shapes with no outlines, atmospheric haze separating each layer, subtle print grain, nostalgic wilderness solitude, clean graphic composition, low horizon with vast gradient sky, no photorealism"
- 负面短语："no photorealism, no texture detail, no outlines, no multiple hue clashes, no flat single-layer background, no characters in close-up, no buildings except towers, no neon colors, no clutter, no text, no watermark"
- 色板行："Palette: amber sky #F7CE8F, sunset orange #F2A24B, crimson ridge #C6472E, near-black foreground #38201E, cool teal variant #3F5E63"
- 冲突禁词：photorealistic / outline / hue clash / neon / clutter / texture detail。

## 十一、动效倾向

- 能量档位：calm；缓动人格：暮色纵深派——power2.inOut 慢推慢移，层与层速度差恒定。
- 入场：cho-parallax-layers（山层由远及近浮现）；转场：trn-color-carry 色相平移换场 + trn-world-pan 山脊连续横移。
- 动效禁忌：快速剪辑、弹跳、层速突变。

## 十二、禁止项与验收清单

- 禁止：跨色相乱配／层数少于四层／取消前景近黑层／写实纹理细节。
- [ ] 1. 山峦至少四层，明度台阶清晰。
- [ ] 2. 一屏只有一个色相家族。
- [ ] 3. 前景近黑层存在且压住画面。
- [ ] 4. 有垂直剪影元素（塔/孤树）打破水平。
- [ ] 5. 层间雾气分离可见。
`,
    builtIn: true,
  },
  {
    id: 'gd-gris-watercolor-bloom',
    name: '水彩渐层诗境',
    nameEn: 'Gris Watercolor Bloom',
    category: '游戏美术',
    description:
      '白纸世界里一位灰蓝长发少女，脚下的建筑像水彩刚晕开、还没干。透明水彩湿染边、大面积留白、一章一色的叙事色彩制度，诗性、脆弱、静谧疗愈的中性温度插画诗。',
    suitableFor: '心理与情绪科学、艺术治疗、水循环与流体、色彩科学、失去与记忆的神经科学',
    palette: {
      bg: '#F5F1EA',
      primary: '#8FA3B8',
      secondary: '#4A4A52',
      accent: ['#E3A9A4', '#7FB8A4'],
    },
    fonts: { display: '霞鹜文楷 / 思源宋体 Light（诗性细衬线）', body: '思源黑体 Light' },
    mood: ['诗性', '脆弱', '静谧疗愈', '中性'],
    forbidden: [
      '禁止一屏多主导色（章节色唯一）',
      '禁止填满画面（白即呼吸）',
      '禁止硬边矢量图形',
      '禁止把角色线画粗（细线的脆弱感是人设）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '水彩晕染派：power1.inOut 极缓展开，透明度先行位移后至，碎裂元素悬浮定格',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如颜料晕开 + 模糊聚焦（ent-blur-focus）湿边显影',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）水色相融 + 色彩继承（trn-color-carry）章节色回归事件',
      notes: '颜色的出现本身就是叙事事件：新章节色用 trn-color-carry 从灰域晕入；碎裂悬浮元素 amb-float-drift 极缓漂移；全程无硬切',
    },
    mediumClaim: 'translucent watercolor washes with blooming wet edges and cold-press paper texture on white paper',
    texture: {
      heroTexture: '透明水彩湿染开花边（wet watercolor bloom edges）',
      secondary: ['冷压水彩纸纹（cold-press paper grain）', '细石墨线人物勾勒'],
      grainLevel: 2,
      grainPromptWord: 'cold-press paper texture, translucent washes',
      edgeQuality: '水彩湿边自然晕开，环境无线全靠色块',
      agingLevel: 'none',
    },
    lighting: {
      model: '无光源模型；明暗即水彩浓淡，白纸即光',
      shadow: '无投影；深浅靠颜料密度',
      gradeName: 'paper-white-tonal',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'poetic watercolor illustration in the style of GRIS by Conrad Roset, translucent washes with blooming wet edges on white paper, a small graceful figure with flowing hair drawn in fine graphite line, vast crumbling classical architecture in dusty blue, blush pink and ochre, one dominant hue per scene with generous white negative space, cold-press paper grain, melancholic healing mood, floating debris frozen mid-air, delicate minimalist composition, no outlines on environment, no photorealism',
      negativePrompt:
        'no saturated neon colors, no hard vector edges, no black outlines, no photorealism, no 3D render, no busy detail, no dark horror, no full-bleed color coverage, no cartoon proportions, no text, no watermark',
      paletteLine:
        'Palette: paper white #F5F1EA, dusty blue #8FA3B8, blush pink #E3A9A4, sage green #7FB8A4, graphite #4A4A52',
      bannedWords: ['neon', 'hard vector edges', 'black outlines', 'photorealistic', '3d render', 'full-bleed'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5F1EA',
        '--primary': '#8FA3B8',
        '--secondary': '#4A4A52',
        '--accent': '#E3A9A4',
        '--accent-2': '#7FB8A4',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '脆弱而疗愈，像一页还没干透的水彩诗集',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'dreamlike soft focus, vast white negative space, delicate minimalist composition',
    },
    temperature: {
      axis: 'neutral',
      register: 'paper-poetic-neutral',
      kelvinHint: '',
      promptWords: 'quiet paper-white field tinted by one dusty chapter hue',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'cold-press watercolor paper',
      imperfection: 'blooming wet edges, pigment granulation',
      promptWords: 'translucent watercolor washes, blooming wet edges, cold-press paper grain',
    },
    referenceAnchors: [
      { term: 'GRIS game art by Conrad Roset', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'GRIS 锚渗漏强：会带出灰蓝长发少女与崩塌古典建筑；非人物主体时改述为 poetic translucent watercolor world 并声明主体' },
      { term: 'wet-on-wet watercolor technique', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '' },
    ],
    lightingScript: {
      keySource: 'none: white paper itself is the light',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no cast shadows, value carried by pigment density',
      rim: 'none',
      atmosphere: 'clean humid paper air',
      contrastRatio: 'low 2:1 tonal washes',
      promptLine: 'no light source, tonal watercolor density as light, white paper reserve as highlights',
    },
    feelLexicon: [
      { feel: '情绪回归', channel: 'color', promptPhrase: 'one dominant chapter hue blooming into a gray world', avoidWords: ['multicolor', 'full-bleed color'] },
      { feel: '脆弱细线', channel: 'composition', promptPhrase: 'a small graceful figure in fine graphite line against vast washes', avoidWords: ['thick outlines', 'bold cartoon'] },
      { feel: '悬停时间', channel: 'composition', promptPhrase: 'floating debris frozen mid-air above crumbling architecture', avoidWords: ['motion blur', 'action chaos'] },
    ],
    negativeDiscipline: [
      { avoid: 'hard vector edges', insteadSay: 'soft blooming wet watercolor edges', severity: 'hard' },
      { avoid: 'full-bleed color coverage', insteadSay: 'generous white paper reserve around one hue', severity: 'hard' },
      { avoid: 'saturated neon colors', insteadSay: 'dusty low-saturation chapter hues', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：纸白 #F5F1EA 留白 ≥40%、一屏一个主导章节色、湿染开花边、细石墨线人物。湿媒介方差大，每镜 3 候选强制；同章节同批生成并冻结 model/size/quality；修改时声明 keep paper reserve and chapter hue, change only the subject。',
    design: `# DESIGN：水彩渐层诗境（gd-gris-watercolor-bloom）v1.0

## 一、风格宣言与定位

- 第一眼感觉：白纸世界里一位灰蓝长发少女，脚下的建筑像水彩刚晕开、还没干。
- 来源考证：Nomada Studio 2018 年《GRIS》，巴塞罗那插画家 Conrad Roset 主笔——透明水彩湿染 + 极细石墨线 + 大面积留白，颜色随章节逐一「回归」作为悲伤五阶段的叙事装置。
- 一句话 DNA：透明水彩湿染边 + 白纸留白 + 一章一色的叙事色彩制度。
- 温度性格：中性；诗性、脆弱、静谧疗愈。
- 适用：心理与情绪科学、艺术治疗、水循环与流体、色彩科学、失去与记忆（神经科学）；不适用：高密度信息图、强对比警示题材。
- 与库内近邻差异：watercolor-pastoral 是不透明海报颜料的吉卜力田园背景；本条是透明水彩 + 留白 + 情绪叙事色，血统与用途皆异。

## 二、复刻钥匙（身份证三把）

- ① 透明水彩湿染开花边（bloom）+ 白纸留白 40% 以上。
- ② 一章一色的叙事色彩制度：一屏主导色只有一个，颜色的出现即叙事事件。
- ③ 细石墨线人物（0.5-1px）vs 无线环境的双语法。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F5F1EA | 纸白（占 40% 以上） |
| 主色 | #8FA3B8 | 灰蓝章节色 |
| 次色 | #4A4A52 | 石墨线与深调 |
| 强调一 | #E3A9A4 | 尘粉章节色 |
| 强调二 | #7FB8A4 | 青绿章节色 |

- 色彩规律：#D9B36C 赭黄做备选章节色；一屏主导色唯一，其余为它的邻近淡染。

## 四、光线模型

- 光照模型：无光源模型；明暗即水彩浓淡；白纸即光。
- 阴影规则：无投影；深浅靠颜料密度。
- 调色风格名：paper-white-tonal。

## 五、质感与瑕疵参数

- 主纹理：透明水彩湿染开花边（湿染 3 档）。
- 次纹理：冷压水彩纸纹（2 档）、细石墨线。
- 颗粒等级：2（prompt 词：cold-press paper texture, translucent washes）；边缘品质：湿边自然晕开；做旧等级：无。

## 六、形状与线条

- 角色用 0.5-1px 极细石墨线勾勒；环境无线全靠色块。
- 建筑几何带古典拱券与碎裂截面；水彩边缘保留湿染开花痕。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：translucent watercolor washes with blooming wet edges and cold-press paper texture on white paper
- 表面处理：水彩纸面，禁硬边矢量与数字光泽。

## 八、构图版式

- 大留白 + 主体偏置；横向巨大建筑与微小人物对比。
- 碎裂/坍塌元素悬浮定格在半空。

## 九、字体图文

- 标题：霞鹜文楷 / 思源宋体 Light（诗性细衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "poetic watercolor illustration in the style of GRIS by Conrad Roset, translucent washes with blooming wet edges on white paper, a small graceful figure with flowing hair drawn in fine graphite line, vast crumbling classical architecture in dusty blue, blush pink and ochre, one dominant hue per scene with generous white negative space, cold-press paper grain, melancholic healing mood, floating debris frozen mid-air, delicate minimalist composition, no outlines on environment, no photorealism"
- 负面短语："no saturated neon colors, no hard vector edges, no black outlines, no photorealism, no 3D render, no busy detail, no dark horror, no full-bleed color coverage, no cartoon proportions, no text, no watermark"
- 色板行："Palette: paper white #F5F1EA, dusty blue #8FA3B8, blush pink #E3A9A4, sage green #7FB8A4, graphite #4A4A52"
- 冲突禁词：neon / hard vector edges / black outlines / photorealistic / 3d render / full-bleed。

## 十一、动效倾向

- 能量档位：calm；缓动人格：水彩晕染派——power1.inOut 极缓展开，透明度先行位移后至。
- 入场：ent-mask-reveal（如颜料晕开）、ent-blur-focus（湿边显影）；转场：trn-defocus-dissolve 水色相融 + trn-color-carry 章节色回归。
- 动效禁忌：硬切、弹跳、快速剪辑——脆弱世界经不起震动。

## 十二、禁止项与验收清单

- 禁止：一屏多主导色／填满画面／硬边矢量图形／角色线画粗。
- [ ] 1. 白底占 40% 以上，留白呼吸感成立。
- [ ] 2. 一屏主导色唯一，其余为邻近淡染。
- [ ] 3. 水彩湿染开花边可见。
- [ ] 4. 人物为极细石墨线，环境无线。
- [ ] 5. 无黑描边、无霓虹色、无硬边矢量。
`,
    builtIn: true,
  },
  {
    id: 'gd-obra-dinn-1bit-dither',
    name: '一比特抖动版画',
    nameEn: 'Obra Dinn 1-bit Dither',
    category: '游戏美术',
    description:
      '像一张会动的铜版画——纯黑白网点织出一艘幽灵船的立体空间。严格两色军规，一切明暗由 Bayer 有序抖动的网点密度表达，边缘锯齿保留。冷调、克制，侦探取证般的幽灵档案感。',
    suitableFor: '航海史与大航海、法医与推理逻辑、计算机图形史、信息论、档案学',
    palette: {
      bg: '#E5DFCB',
      primary: '#2B2B26',
      secondary: '#33FF00',
      accent: ['#FFB000'],
    },
    fonts: { display: '思源宋体 SemiBold（铜版画档案衬线）', body: '思源黑体（等宽气质可配 Sarasa Mono SC）' },
    mood: ['侦探', '克制', '幽灵档案感', '冷'],
    forbidden: [
      '禁止出现第三色或中间灰（两色军规）',
      '禁止抗锯齿柔边',
      '禁止用真渐变代替网点密度',
      '禁止彩色元素「点缀」（一点彩色即全盘穿帮）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '定格取证派：steps() 阶梯缓动为主，运动即换帧，无亚像素平滑滑动',
      entranceStyle: '硬帧显影（ent-impact-frame）定格亮相 + 遮罩揭示（ent-mask-reveal）网点密度扫描式展开',
      transitionStyle: '硬切（trn-hard-cut）怀表定格换场 + 闪帧切（trn-flash-cut）黑白反转一帧',
      notes: '一切运动走 steps(4-8) 阶梯感；场景揭示像抖动密度从黑到亮扫描；放大镜/怀表圆形遮罩做局部特写',
    },
    mediumClaim: '1-bit ordered dithering duotone rendering with jagged un-antialiased pixel edges',
    texture: {
      heroTexture: 'Bayer 有序抖动网点全覆盖（网点即颗粒）',
      secondary: ['可选 CRT 弧面扫描线'],
      grainLevel: 0,
      grainPromptWord: 'ordered dithering as all shading, no film grain',
      edgeQuality: '锯齿像素边缘，无抗锯齿',
      agingLevel: 'vintage Macintosh 1984 渲染感',
    },
    lighting: {
      model: '单光源强对比——受光面网点稀、背光面网点密直至全黑；雾与景深用网点密度渐变',
      shadow: '密度即阴影；无软阴影',
      gradeName: 'duotone-density-ramp',
    },
    eraArtifacts: ['1984 Macintosh 1-bit 图形渲染感', '锯齿无抗锯齿像素边', '可选复古显示器磷光绿/琥珀双色模式'],
    promptKit: {
      styleSuffix:
        '1-bit dithered graphics in the style of Return of the Obra Dinn, strict two-color palette of pale cream and near-black ink, Bayer ordered dithering expressing all shading as dot density, wireframe-like 3D scene of an old sailing ship interior, frozen dramatic figures like forensic evidence, jagged un-antialiased pixel edges, vintage Macintosh rendering aesthetic, single strong light source, engraving-like texture, mysterious maritime archive mood, no gray tones, no color',
      negativePrompt:
        'no color beyond the duotone palette, no gray midtones, no anti-aliasing, no smooth gradients, no photorealism, no soft shadows, no modern high-resolution detail, no blur, no third color, no text, no watermark',
      paletteLine:
        'Palette: pale cream #E5DFCB, near-black ink #2B2B26, optional phosphor green #33FF00, optional amber #FFB000',
      bannedWords: ['colorful', 'gray midtones', 'anti-aliasing', 'smooth gradients', 'blur', 'soft shadows'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E5DFCB',
        '--primary': '#2B2B26',
        '--secondary': '#33FF00',
        '--accent': '#FFB000',
      },
      grainOverlayOpacity: 0,
      halftone: true,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '克制而诡秘，像一页会动的航海取证铜版画',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'forensic frozen drama, engraving-like dot texture, disciplined duotone austerity',
    },
    temperature: {
      axis: 'cool',
      register: 'archival-forensic-cool',
      kelvinHint: '',
      promptWords: 'pale cream and near-black ink duotone with a cold archival air',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'inked dot-matrix engraving plate',
      imperfection: 'jagged un-antialiased pixel edges as the honest artifact',
      promptWords: 'ordered dither dot texture, crisp jagged pixel edges',
    },
    referenceAnchors: [
      { term: 'Return of the Obra Dinn', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Obra Dinn 锚渗漏强：会带出帆船船舱、怀表与定格死亡场景；非航海主体先声明主体，再以 1-bit Bayer dithering 承接' },
      { term: '1984 Macintosh 1-bit graphics', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加旧 Mac 窗口 UI 元素，纯场景画面需声明 full-frame scene' },
    ],
    lightingScript: {
      keySource: 'single strong light source',
      direction: 'one declared side, consistent per scene',
      quality: 'hard',
      fillAndShadow: 'no fill: shadow equals rising dot density toward solid black',
      rim: 'sparse-dot bright edge on lit silhouettes',
      atmosphere: 'fog rendered as dot-density fade',
      contrastRatio: 'binary extremes, density ramp in between',
      promptLine: 'single-source dithered lighting, lit surfaces sparse-dotted, shadows dense to solid black, fog as density fade',
    },
    feelLexicon: [
      { feel: '取证定格', channel: 'composition', promptPhrase: 'frozen dramatic figures like forensic evidence in a stopped moment', avoidWords: ['motion blur', 'action smear'] },
      { feel: '两色军规', channel: 'color', promptPhrase: 'strict two-color palette with all shading as Bayer dot density', avoidWords: ['gray midtones', 'third color'] },
      { feel: '幽灵档案', channel: 'combo', promptPhrase: 'mysterious maritime archive mood with engraving-like texture', avoidWords: ['cheerful', 'colorful'] },
    ],
    negativeDiscipline: [
      { avoid: 'third color or gray midtones', insteadSay: 'two inks only, tone carried by dot density', severity: 'hard' },
      { avoid: 'anti-aliasing', insteadSay: 'crisp jagged un-antialiased pixel edges', severity: 'hard' },
      { avoid: 'smooth gradients', insteadSay: 'ordered dithering density ramps', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：severe two-color #E5DFCB/#2B2B26、Bayer 抖动密度、单光源方向、锯齿边。全片开工先锁定色对（奶白/近黑或磷光变体）后不得更换；同章节同批生成并冻结 model/size/quality；修改时声明 keep duotone and dither density grammar, change only the scene。',
    design: `# DESIGN：一比特抖动版画（gd-obra-dinn-1bit-dither）v1.0

## 一、风格宣言与定位

- 第一眼感觉：像一张会动的铜版画——纯黑白网点织出一艘幽灵船的立体空间。
- 来源考证：Lucas Pope 2018 年《Return of the Obra Dinn》向 1984 Macintosh 1-bit 图形致敬：全画仅两色，一切灰度由抖动网点密度表达，3D 场景实时抖动渲染，获 BAFTA 最佳艺术成就。
- 一句话 DNA：严格两色 + Bayer 抖动密度 = 全部明暗。
- 温度性格：冷；侦探、克制、幽灵档案感。
- 适用：航海史与大航海、法医与推理逻辑、计算机图形史、信息论（1 bit 的表达极限）、档案学；不适用：需要彩色编码信息或柔和情绪的题材。
- 与库内近邻差异：pm-pixel-art 是 PICO-8 16 色 2D 精灵；本条是 2 色抖动 + 3D 线框渲染感，色数与空间语法皆不同。

## 二、复刻钥匙（身份证三把）

- ① 严格两色 + Bayer 有序抖动密度=全部明暗，无中间灰。
- ② 3D 空间感与 1-bit 平面网点的反差：立体走廊由平面网点织出。
- ③ 定格取证式的戏剧姿态——人物冻结如证物照片。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #E5DFCB | 老屏米白（主色对之亮） |
| 主色 | #2B2B26 | 近黑墨（主色对之暗） |
| 次色 | #33FF00 | 磷光绿（复古显示器变体屏色） |
| 强调 | #FFB000 | 琥珀（变体屏色二选一） |

- 色彩规律：全画严格两色，选定色对后全片锁死；变体屏色仅在「复古显示器模式」整体替换，不与米白/近黑混用。

## 四、光线模型

- 光照模型：单光源强对比——受光面网点稀、背光面网点密直至全黑。
- 阴影规则：密度即阴影；雾与景深也用网点密度渐变表达。
- 调色风格名：duotone-density-ramp。

## 五、质感与瑕疵参数

- 主纹理：Bayer 有序抖动网点全覆盖（抖动 3 档，网点即颗粒）。
- 次纹理：可选 CRT 弧面扫描线（0-1 档）。
- 颗粒等级：0（prompt 词：ordered dithering as all shading, no film grain）；边缘品质：锯齿无抗锯齿；做旧等级：1984 Macintosh 渲染感。

## 六、形状与线条

- 3D 正交感线框轮廓 + 抖动填充；边缘锯齿保留。
- 人物姿态定格如证物照片；船舱一点透视走廊。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：1-bit ordered dithering duotone rendering with jagged un-antialiased pixel edges
- 表面处理：网点平面，铜版画质感由密度而非纹理贴图达成。

## 八、构图版式

- 定格取证式构图（时间冻结的死亡瞬间）。
- 船舱一点透视走廊；圆形放大镜/怀表框做局部特写。

## 九、字体图文

- 标题：思源宋体 SemiBold（铜版画档案衬线）；正文：思源黑体。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1-bit dithered graphics in the style of Return of the Obra Dinn, strict two-color palette of pale cream and near-black ink, Bayer ordered dithering expressing all shading as dot density, wireframe-like 3D scene of an old sailing ship interior, frozen dramatic figures like forensic evidence, jagged un-antialiased pixel edges, vintage Macintosh rendering aesthetic, single strong light source, engraving-like texture, mysterious maritime archive mood, no gray tones, no color"
- 负面短语："no color beyond the duotone palette, no gray midtones, no anti-aliasing, no smooth gradients, no photorealism, no soft shadows, no modern high-resolution detail, no blur, no third color, no text, no watermark"
- 色板行："Palette: pale cream #E5DFCB, near-black ink #2B2B26, optional phosphor green #33FF00, optional amber #FFB000"
- 冲突禁词：colorful / gray midtones / anti-aliasing / smooth gradients / blur / soft shadows。

## 十一、动效倾向

- 能量档位：medium；缓动人格：定格取证派——steps() 阶梯缓动为主，运动即换帧。
- 入场：ent-impact-frame（定格亮相）、ent-mask-reveal（密度扫描展开）；转场：trn-hard-cut 怀表定格 + trn-flash-cut 黑白反转一帧。
- 动效禁忌：平滑补间、亚像素滑动、透明度渐隐（用密度变化替代）。

## 十二、禁止项与验收清单

- 禁止：第三色或中间灰／抗锯齿柔边／真渐变代替网点／彩色点缀。
- [ ] 1. 全画严格两色，吸管抽查无中间灰。
- [ ] 2. 一切明暗由网点密度表达。
- [ ] 3. 边缘锯齿保留，无抗锯齿。
- [ ] 4. 单光源方向明确，背光面网点渐密至全黑。
- [ ] 5. 人物姿态定格如取证照片。
`,
    builtIn: true,
  },
  {
    id: 'gd-mini-metro-transit',
    name: '线网地铁图解',
    nameEn: 'Mini Metro Transit Diagram',
    category: '游戏美术',
    description:
      '干净米白底上，几条彩色粗线以 45° 折角穿过圆形、三角形站点，像一张会呼吸的地铁图。等宽彩线、空心几何站点符号、零纹理零投影的纯矢量平面。秩序、克制，中性温度的系统优雅。',
    suitableFor: '网络与图论、城市交通系统、供应链与物流、神经网络拓扑、流程与调度算法',
    palette: {
      bg: '#F4F1EC',
      primary: '#2E2E2E',
      secondary: '#2A6FBB',
      accent: ['#E0402C', '#F0B41E'],
    },
    fonts: { display: '思源黑体 Medium（公共导视无衬线）', body: '思源黑体 / MiSans' },
    mood: ['秩序', '克制', '系统优雅', '中性'],
    forbidden: [
      '禁止自由角度弯折（45°/90° 军规）',
      '禁止线路色超过 5 条同屏',
      '禁止装饰性插画元素混入',
      '禁止投影与立体感',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '调度系统派：power2.out 精准落位，线路生长匀速带圆头，节点弹入克制',
      entranceStyle: '线条生长（ent-draw-on）线路沿 45° 折角延伸 + 弹性放大（ent-pop-scale）站点符号轻弹出现',
      transitionStyle: '图形匹配（trn-graphic-match）站点符号对位换景 + 数据交接（trn-data-handoff）线网重排',
      notes: '线路生长是招牌事件：dat-line-draw 沿折线推进；乘客小点用 cho-stagger-list 错峰流动；全程正交平面无透视',
    },
    mediumClaim: 'clean flat vector transit diagram with zero texture and crisp geometry',
    texture: {
      heroTexture: '纯矢量平面（零颗粒零纹理零投影）',
      secondary: [],
      grainLevel: 0,
      grainPromptWord: 'perfectly clean flat vector, no texture',
      edgeQuality: '等宽粗线圆头端点，转角仅 45°/90°',
      agingLevel: 'none',
    },
    lighting: {
      model: '无光照概念；层级靠颜色与线宽表达（flat diagrammatic rendering）',
      shadow: '无投影',
      gradeName: 'diagram-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'minimalist transit map diagram in the style of Mini Metro and Harry Beck London Underground map, thick evenly-weighted colored lines bending only at 45 and 90 degrees, hollow geometric station symbols of circles triangles and squares, high-saturation line colors of red, blue, yellow and green on a calm off-white background, a pale river band crossing the grid, generous white space, crisp flat vector rendering with round line caps, elegant systematic clarity, no texture, no shadows, no photorealism',
      negativePrompt:
        'no free-angle curves, no texture, no gradients, no shadows, no 3D, no photorealism, no decorative illustration, no more than five line colors, no black background, no hand-drawn wobble, no text, no watermark',
      paletteLine:
        'Palette: off-white #F4F1EC, station charcoal #2E2E2E, line red #E0402C, line blue #2A6FBB, line yellow #F0B41E, line green #3EA659',
      bannedWords: ['free-angle curves', 'texture', 'gradient', 'shadow', '3d', 'hand-drawn wobble'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4F1EC',
        '--primary': '#2E2E2E',
        '--secondary': '#2A6FBB',
        '--accent': '#E0402C',
        '--accent-2': '#F0B41E',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '秩序而优雅，像一张会自己生长的地铁线网图',
      priceFeel: 'neutral',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'elegant systematic clarity, precise diagrammatic order, generous white space',
    },
    temperature: {
      axis: 'neutral',
      register: 'public-diagram-neutral',
      kelvinHint: '',
      promptWords: 'calm off-white ground carrying saturated functional line colors',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'clean printed map sheet',
      imperfection: 'none: machined vector precision',
      promptWords: 'perfectly clean flat vector surface, round line caps',
    },
    referenceAnchors: [
      { term: 'Harry Beck London Underground map', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会倾向拉入真实伦敦线路名与站名标牌，需把节点替换为科普主题对象并声明 no real station names' },
      { term: 'Mini Metro game diagram', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: 'Mini Metro 锚会带出乘客小点与计分 UI，静态图解时声明 no game HUD' },
    ],
    lightingScript: {
      keySource: 'none: flat diagrammatic rendering',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, hierarchy via line color and width',
      rim: 'none',
      atmosphere: 'clean',
      contrastRatio: 'flat field, saturated lines on pale ground',
      promptLine: 'flat diagram lighting with no shadows, hierarchy carried by line color and station symbol size only',
    },
    feelLexicon: [
      { feel: '系统全貌', channel: 'composition', promptPhrase: 'colored routes bending only at 45 and 90 degrees across a calm plane', avoidWords: ['organic sprawl', 'free curves'] },
      { feel: '节点身份', channel: 'composition', promptPhrase: 'hollow geometric station symbols of circles triangles and squares', avoidWords: ['decorative icons', 'illustration'] },
      { feel: '流量呼吸', channel: 'combo', promptPhrase: 'small passenger dots pacing along the lines with even rhythm', avoidWords: ['crowded chaos'] },
    ],
    negativeDiscipline: [
      { avoid: 'free-angle curves', insteadSay: 'straight segments bending only at 45 and 90 degrees', severity: 'hard' },
      { avoid: 'decorative illustration', insteadSay: 'lines, hollow station symbols and a pale river band as the only vocabulary', severity: 'hard' },
      { avoid: 'shadows and 3D', insteadSay: 'pure flat vector plane with zero texture', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米白底 #F4F1EC、等宽圆头彩线、45°/90° 折角、空心几何站点、同屏 ≤5 线色。同线网系列同批生成并冻结 model/size/quality；修改时声明 keep line weights, angles and station vocabulary identical, change only the network topology。',
    design: `# DESIGN：线网地铁图解（gd-mini-metro-transit）v1.0

## 一、风格宣言与定位

- 第一眼感觉：干净米白底上，几条彩色粗线以 45° 折角穿过圆形、三角形站点，像一张会呼吸的地铁图。
- 来源考证：Dinosaur Polo Club 2015 年《Mini Metro》把 Harry Beck 1933 伦敦地铁图的拓扑语法做成活的系统：等宽彩线、45°/90° 折角、几何站点符号，获 IGF 最佳视觉艺术提名并入选 MoMA 讨论语境。
- 一句话 DNA：等宽彩线 + 45° 折角拓扑 + 空心几何站点符号，图即数据结构。
- 温度性格：中性；秩序、克制、系统优雅。
- 适用：网络与图论、城市交通系统、供应链与物流、神经网络拓扑、流程与调度算法；不适用：人物叙事、情绪化题材。
- 与库内近邻差异：ch-minimal-business-vector 是人物场景商业插画、ds-swiss-intl 是网格排印海报；本条是纯「线网拓扑图」语法。

## 二、复刻钥匙（身份证三把）

- ① 等宽彩线（8-12px 圆头）+ 45°/90° 折角拓扑军规。
- ② 空心几何站点符号系统：圆/三角/方/十字，乘客=符号内小几何点。
- ③ 等明度多彩线 vs 安静米白底：线路色高饱和且互不压制。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F4F1EC | 米白底（无渐变） |
| 主色 | #2E2E2E | 站点炭黑符号与文字 |
| 次色 | #2A6FBB | 线路蓝 |
| 强调一 | #E0402C | 线路红 |
| 强调二 | #F0B41E | 线路黄 |

- 色彩规律：#3EA659 线路绿为第四线色；线路色高饱和且等明度；水域用底色加深 5% 的浅色带；黑白只做站点符号与文字。

## 四、光线模型

- 光照模型：无光照概念；层级靠颜色与线宽表达。
- 阴影规则：无投影、无立体感。
- 调色风格名：diagram-flat。

## 五、质感与瑕疵参数

- 主纹理：纯矢量平面——零颗粒零纹理零投影。
- 颗粒等级：0（prompt 词：perfectly clean flat vector, no texture）；边缘品质：等宽圆头线；做旧等级：无。

## 六、形状与线条

- 等宽粗线 8-12px、圆头端点；转角只允许 45° 与 90°。
- 站点=空心几何符号（圆/三角/方/十字）；乘客=符号内的小几何点。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：clean flat vector transit diagram with zero texture and crisp geometry
- 表面处理：纯平面，禁一切材质隐喻。

## 八、构图版式

- 正交平面图；大量留白；线网从中心向四周生长。
- 河流色带做唯一有机形打破网格。

## 九、字体图文

- 标题：思源黑体 Medium（公共导视无衬线）；正文：思源黑体 / MiSans。
- 图内文字政策：图像生成默认 "no text"，站名标注由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "minimalist transit map diagram in the style of Mini Metro and Harry Beck London Underground map, thick evenly-weighted colored lines bending only at 45 and 90 degrees, hollow geometric station symbols of circles triangles and squares, high-saturation line colors of red, blue, yellow and green on a calm off-white background, a pale river band crossing the grid, generous white space, crisp flat vector rendering with round line caps, elegant systematic clarity, no texture, no shadows, no photorealism"
- 负面短语："no free-angle curves, no texture, no gradients, no shadows, no 3D, no photorealism, no decorative illustration, no more than five line colors, no black background, no hand-drawn wobble, no text, no watermark"
- 色板行："Palette: off-white #F4F1EC, station charcoal #2E2E2E, line red #E0402C, line blue #2A6FBB, line yellow #F0B41E, line green #3EA659"
- 冲突禁词：free-angle curves / texture / gradient / shadow / 3d / hand-drawn wobble。

## 十一、动效倾向

- 能量档位：medium；缓动人格：调度系统派——power2.out 精准落位，线路生长匀速带圆头。
- 入场：ent-draw-on（线路沿折角延伸）、ent-pop-scale（站点轻弹）；转场：trn-graphic-match 符号对位 + trn-data-handoff 线网重排。
- 动效禁忌：自由曲线路径、弹跳过冲、装饰性粒子。

## 十二、禁止项与验收清单

- 禁止：自由角度弯折／线路色超过 5 条同屏／装饰性插画混入／投影与立体感。
- [ ] 1. 一切转角为 45° 或 90°。
- [ ] 2. 线宽等宽、圆头端点。
- [ ] 3. 站点为空心几何符号。
- [ ] 4. 同屏线路色 ≤5 且等明度。
- [ ] 5. 零纹理零投影，米白底安静。
`,
    builtIn: true,
  },
  {
    id: 'gd-disco-elysium-painterly',
    name: '油画意识流',
    nameEn: 'Disco Elysium Painterly',
    category: '游戏美术',
    description:
      '一幅没画完的油画——海岸废墟与醉汉的脸都由大块湿颜料涂抹而成，笔触还在。灰调脏色域里锈橙与病黄互相渗透，轮廓被笔触吃掉，颓靡、文学性，一首宿醉的冷调诗。',
    suitableFor: '心理学与意识、社会学与城市衰退、历史创伤与记忆、成瘾机制、政治经济思潮史',
    palette: {
      bg: '#31383F',
      primary: '#D9C7A0',
      secondary: '#8C9AA5',
      accent: ['#B5651D', '#C24B3A'],
    },
    fonts: { display: '思源宋体 Heavy（文学书封衬线）', body: '思源宋体 / 思源黑体' },
    mood: ['颓靡', '文学性', '宿醉的诗', '冷'],
    forbidden: [
      '禁止纯净饱和色（一切颜色必须掺灰）',
      '禁止清晰完整的轮廓线（边缘要被笔触吃掉）',
      '禁止把笔触做成滤镜贴图感（方向必须跟随形体）',
      '禁止阳光明媚',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '宿醉漂移派：power1.inOut 迟缓起步，轻微低频晃动如醉步，落位带迟疑',
      entranceStyle: '模糊聚焦（ent-blur-focus）如记忆显影 + 遮罩揭示（ent-mask-reveal）笔触方向擦入',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）意识流转场 + 慢速横移（trn-world-pan）废墟卷轴',
      notes: '镜头永远轻微漂移不锁死（amb-float-drift 低频）；转场如思绪涣散再聚焦；避免利落节拍，允许 1-2 秒的凝视停顿',
    },
    mediumClaim: 'expressionist oil painting with visible impasto brushwork, dragged wet-on-wet strokes and canvas texture',
    texture: {
      heroTexture: '可见油画厚涂笔触（visible impasto brushwork）',
      secondary: ['画布织纹（canvas weave）', '轻微颗粒'],
      grainLevel: 1,
      grainPromptWord: 'canvas texture showing through, painterly grain',
      edgeQuality: '轮廓时实时虚，边缘被笔触吃掉',
      agingLevel: 'none（未完成感而非做旧）',
    },
    lighting: {
      model: '阴天漫射 + 局部病态暖光（钠灯、霓虹残光）；明暗过渡靠笔触方向而非渐变',
      shadow: '笔触方向承担明暗；无锐利投影',
      gradeName: 'overcast-sodium-accent',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'expressionist oil painting in the style of Disco Elysium by Aleksander Rostov, visible impasto brushstrokes and dragged wet-on-wet paint, muted dirty palette of lead gray, rust orange and sickly ochre, crumbling coastal city ruins in soft isometric view, distorted melancholic figures with unfinished edges, canvas texture showing through, overcast diffuse light with one sodium-lamp warm accent, literary post-war atmosphere, painterly concept-art quality, no outlines, no photorealism, no clean vector shapes',
      negativePrompt:
        'no clean lines, no flat vector, no saturated cheerful colors, no anime style, no photorealism, no smooth airbrush gradients, no sharp edges everywhere, no fantasy glow, no cartoon proportions, no text, no watermark',
      paletteLine:
        'Palette: asphalt gray #31383F, sickly ochre #D9C7A0, lead gray sea fog #8C9AA5, rust orange #B5651D, brick red #C24B3A',
      bannedWords: ['clean lines', 'flat vector', 'cheerful', 'anime', 'airbrush', 'fantasy glow'],
    },
    rendering: {
      cssVars: {
        '--bg': '#31383F',
        '--primary': '#D9C7A0',
        '--secondary': '#8C9AA5',
        '--accent': '#B5651D',
        '--accent-2': '#C24B3A',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '颓靡而文学，像一幅宿醉未醒时没画完的油画',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'gentle',
      promptWords: 'somber weighty gravity, unfinished painterly edges, literary post-war atmosphere',
    },
    temperature: {
      axis: 'cool',
      register: 'overcast-melancholic-cool',
      kelvinHint: '',
      promptWords: 'lead-gray overcast ambience pierced by one sickly sodium-lamp warmth',
    },
    surface: {
      finish: 'mixed',
      tactileWord: 'wet impasto oil on coarse canvas',
      imperfection: 'dragged wet-on-wet smears, canvas weave showing through',
      promptWords: 'visible impasto brushwork, canvas texture showing through',
    },
    referenceAnchors: [
      { term: 'Disco Elysium painterly art', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Disco Elysium 锚渗漏强：会带出锈色海岸废墟、醉态肖像与等距俯视；非人物废墟主体先声明主体，再以 expressionist oil impasto 承接' },
      { term: 'Ilya Repin expressionist portraiture', type: 'deceasedArtist', strength: 'secondary', legality: 'caution', contentLeak: 'Repin 锚会把人物与衣饰拉进构图并强化十九世纪俄式面孔，画非人主体时删除此锚' },
    ],
    lightingScript: {
      keySource: 'overcast sky with one sodium street lamp',
      direction: 'diffuse from above, warm accent from lamp side',
      quality: 'soft',
      fillAndShadow: 'value shifts carried by brushstroke direction, no sharp cast shadows',
      rim: 'none',
      atmosphere: 'damp coastal fog',
      contrastRatio: 'low 3:1 muted field',
      promptLine: 'overcast diffuse light with one sodium-lamp warm accent, shading driven by brushstroke direction, damp fog',
    },
    feelLexicon: [
      { feel: '宿醉迷惘', channel: 'combo', promptPhrase: 'distorted melancholic figures with unfinished dissolving edges', avoidWords: ['clean lines', 'sharp focus everywhere'] },
      { feel: '城市衰退', channel: 'color', promptPhrase: 'muted dirty palette of lead gray, rust orange and sickly ochre', avoidWords: ['saturated cheerful colors'] },
      { feel: '意识流笔触', channel: 'surface', promptPhrase: 'dragged wet-on-wet strokes following the form', avoidWords: ['airbrush', 'filter-like texture overlay'] },
    ],
    negativeDiscipline: [
      { avoid: 'pure saturated colors', insteadSay: 'every hue grayed down into the dirty muted field', severity: 'hard' },
      { avoid: 'clean complete outlines', insteadSay: 'edges eaten by brushstrokes, forms dissolving in and out', severity: 'hard' },
      { avoid: 'smooth airbrush gradients', insteadSay: 'value transitions built from directional impasto strokes', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：沥青灰底 #31383F 脏色域、可见厚涂笔触、轮廓虚实呼吸、唯一钠灯暖点。同章节同批生成并冻结 model/size/quality；肖像与场景分批但共用同一 palette 行；修改时声明 keep dirty palette and impasto grammar, change only the subject。',
    design: `# DESIGN：油画意识流（gd-disco-elysium-painterly）v1.0

## 一、风格宣言与定位

- 第一眼感觉：一幅没画完的油画——海岸废墟与醉汉的脸都由大块湿颜料涂抹而成，笔触还在。
- 来源考证：ZA/UM 2019 年《Disco Elysium》，主美 Aleksander Rostov 以东欧表现主义油画（受 Ilya Repin、Jenny Saville 影响）绘制全部场景与肖像：可见笔刷、未干颜料的拖拽感、锈色废墟，横扫 TGA 四项大奖。
- 一句话 DNA：可见油画笔触 + 灰调脏色域 + 表现主义变形。
- 温度性格：冷；颓靡、文学性、宿醉的诗。
- 适用：心理学与意识、社会学与城市衰退、历史创伤与记忆、成瘾机制、政治经济思潮史；不适用：明快儿童向、洁净科技感题材。

## 二、复刻钥匙（身份证三把）

- ① 可见油画笔触 + 未干颜料的拖拽感（wet-on-wet），笔触方向跟随形体。
- ② 灰调脏色域 + 锈橙病黄：一切颜色像被灰调过，暖锈与冷灰互相渗透。
- ③ 表现主义变形与松动透视：五官夸张、地平线歪斜、轮廓时实时虚。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #31383F | 沥青深灰 |
| 主色 | #D9C7A0 | 病黄纸色 |
| 次色 | #8C9AA5 | 铅灰海雾 |
| 强调一 | #B5651D | 锈橙 |
| 强调二 | #C24B3A | 砖红点缀 |

- 色彩规律：#5C6E58 军绿做中间调；低饱和「脏色」域；高光是厚涂的亮色料而非白色。

## 四、光线模型

- 光照模型：阴天漫射 + 局部病态暖光（钠灯、霓虹残光）。
- 阴影规则：明暗过渡靠笔触方向而非渐变。
- 调色风格名：overcast-sodium-accent。

## 五、质感与瑕疵参数

- 主纹理：油画厚涂笔触（3 档）。
- 次纹理：画布织纹（2 档）、轻微颗粒。
- 颗粒等级：1（prompt 词：canvas texture showing through, painterly grain）；边缘品质：轮廓被笔触吃掉；做旧等级：未完成感。

## 六、形状与线条

- 无描边；形体边缘时实时虚。
- 透视松动带手绘歪斜；肖像五官夸张变形（表现主义）。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：expressionist oil painting with visible impasto brushwork, dragged wet-on-wet strokes and canvas texture
- 表面处理：油彩厚涂，画布透底。

## 八、构图版式

- 等距俯视场景（2.5D）或半身肖像特写。
- 地平线歪斜；大面积天空/海雾留给笔触表演。

## 九、字体图文

- 标题：思源宋体 Heavy（文学书封衬线）；正文：思源宋体 / 思源黑体。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "expressionist oil painting in the style of Disco Elysium by Aleksander Rostov, visible impasto brushstrokes and dragged wet-on-wet paint, muted dirty palette of lead gray, rust orange and sickly ochre, crumbling coastal city ruins in soft isometric view, distorted melancholic figures with unfinished edges, canvas texture showing through, overcast diffuse light with one sodium-lamp warm accent, literary post-war atmosphere, painterly concept-art quality, no outlines, no photorealism, no clean vector shapes"
- 负面短语："no clean lines, no flat vector, no saturated cheerful colors, no anime style, no photorealism, no smooth airbrush gradients, no sharp edges everywhere, no fantasy glow, no cartoon proportions, no text, no watermark"
- 色板行："Palette: asphalt gray #31383F, sickly ochre #D9C7A0, lead gray sea fog #8C9AA5, rust orange #B5651D, brick red #C24B3A"
- 冲突禁词：clean lines / flat vector / cheerful / anime / airbrush / fantasy glow。

## 十一、动效倾向

- 能量档位：calm；缓动人格：宿醉漂移派——power1.inOut 迟缓起步，轻微低频晃动如醉步。
- 入场：ent-blur-focus（记忆显影）、ent-mask-reveal（笔触擦入）；转场：trn-defocus-dissolve 意识流 + trn-world-pan 废墟卷轴。
- 动效禁忌：利落节拍、弹性过冲、快速闪切——世界是迟缓而恍惚的。

## 十二、禁止项与验收清单

- 禁止：纯净饱和色／清晰完整轮廓线／笔触滤镜化／阳光明媚。
- [ ] 1. 一切颜色掺灰，无纯净饱和色。
- [ ] 2. 笔触可见且方向跟随形体。
- [ ] 3. 轮廓时实时虚，边缘被笔触吃掉。
- [ ] 4. 阴天漫射光 + 至多一处钠灯暖光。
- [ ] 5. 画布纹理透底可见。
`,
    builtIn: true,
  },
  {
    id: 'gd-playdead-monochrome-fog',
    name: '雾界单色剪影',
    nameEn: 'Playdead Monochrome Fog',
    category: '游戏美术',
    description:
      '灰雾深处透下一道体积光，一个小小的人影剪影正走向光柱，四周黑得看不清边界。95% 灰阶切 5-6 档明度纵深，唯一暗红是生命的标记。压抑、悬疑，电影级孤寂的冷调惊悚极简。',
    suitableFor: '恐惧与应激心理、极权与群体行为、光学与散射、工业化阴面、深海与洞穴探索',
    palette: {
      bg: '#0D0D0F',
      primary: '#C9CFD4',
      secondary: '#3A3D42',
      accent: ['#7E2F28'],
    },
    fonts: { display: '思源黑体 Light（电影字幕极简无衬线）', body: '思源黑体 Light' },
    mood: ['压抑', '悬疑', '电影级孤寂', '冷'],
    forbidden: [
      '禁止第二处彩色',
      '禁止把黑压成死黑（雾要呼吸）',
      '禁止人物面孔细节（剪影即角色）',
      '禁止均匀照明（必须单源体积光）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '雾中潜行派：power1.inOut 匀缓如屏息，人物步行节奏恒定，镜头跟随带阻尼',
      entranceStyle: '模糊聚焦（ent-blur-focus）雾中显影 + 遮罩揭示（ent-mask-reveal）光柱先亮人影后现',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）雾吞换景 + 遮挡擦除（trn-occlusion-wipe）前景负形滑过',
      notes: '光柱是构图锚点与动效锚点（amb-glow-pulse 极微呼吸）；镜头 cam-pan 横移跟随小剪影；任何强调都克制到近乎无',
    },
    mediumClaim: 'cinematic monochrome rendering with dense volumetric fog, film grain and shallow depth of field',
    texture: {
      heroTexture: '多层体积雾（volumetric fog layers）',
      secondary: ['电影胶片颗粒（cinematic grain）', '浅景深模糊'],
      grainLevel: 2,
      grainPromptWord: 'cinematic film grain, fog-scattered softness',
      edgeQuality: '软边剪影，无线条',
      agingLevel: 'none',
    },
    lighting: {
      model: '单源体积光（天窗/探照灯）+ 雾中散射；剪影靠背光成立',
      shadow: '黑不是纯黑而是深灰的呼吸；前景大块负形遮挡',
      gradeName: 'grayscale-volumetric-gloom',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic monochrome scene in the style of Playdead INSIDE and LIMBO, a tiny human silhouette walking through dense volumetric fog toward a single shaft of cold light, five-step grayscale depth layers from near-black foreground to pale mist, soft-edged industrial shapes of pipes and fences in negative space, cinematic film grain and shallow depth of field, oppressive quiet suspense, widescreen side-view composition, one barely-saturated dark red accent only, atmospheric minimalism, no outlines, no color, no photorealistic detail',
      negativePrompt:
        'no bright colors, no outlines, no cartoon style, no detailed faces, no clean sharp edges, no daylight cheerfulness, no saturated accents beyond one dark red, no clutter, no flat lighting, no text, no watermark',
      paletteLine:
        'Palette: abyss black #0D0D0F, fog gray #3A3D42, bright mist #7E848C, cold shaft white #C9CFD4, rare dark red #7E2F28',
      bannedWords: ['bright colors', 'outline', 'cartoon', 'detailed faces', 'flat lighting', 'cheerful'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0D0D0F',
        '--primary': '#C9CFD4',
        '--secondary': '#3A3D42',
        '--accent': '#7E2F28',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '压抑而孤寂，像雾里一部只剩剪影的默片',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'oppressive quiet suspense, vast fog negative space, cinematic restraint',
    },
    temperature: {
      axis: 'cool',
      register: 'fog-suspense-cool',
      kelvinHint: 'cold overcast shaft light',
      promptWords: 'cold gray fog gloom pierced by one pale light shaft',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'damp fog-softened surfaces',
      imperfection: 'cinematic film grain, fog-scattered softness',
      promptWords: 'soft-edged silhouettes in dense volumetric fog, cinematic grain',
    },
    referenceAnchors: [
      { term: 'Playdead INSIDE and LIMBO', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Playdead 锚渗漏强：会带出奔跑小人、追捕紧张与工业管线负形；非人物主体时改述为 monochrome volumetric fog scene 并声明主体' },
      { term: 'film noir cinematography', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加侦探帽、百叶窗光影等都市 noir 道具，工业/自然场景需声明环境' },
    ],
    lightingScript: {
      keySource: 'single volumetric shaft from skylight or searchlight',
      direction: 'top-down or steep backlight',
      quality: 'hard',
      fillAndShadow: 'fog scatter as the only fill, blacks kept breathing dark gray',
      rim: 'silhouettes defined purely by backlight',
      atmosphere: 'dense layered volumetric fog',
      contrastRatio: 'high 8:1 around the shaft, soft elsewhere',
      promptLine: 'single volumetric light shaft in dense fog, backlit soft-edged silhouettes, breathing dark grays never pure black',
    },
    feelLexicon: [
      { feel: '压抑悬疑', channel: 'light', promptPhrase: 'oppressive gloom with one shaft of cold light as the only hope', avoidWords: ['even lighting', 'cheerful daylight'] },
      { feel: '渺小生命', channel: 'composition', promptPhrase: 'a tiny featureless silhouette in the lower third against vast fog', avoidWords: ['detailed faces', 'close-up'] },
      { feel: '生命标记', channel: 'color', promptPhrase: 'one barely-saturated dark red accent inside the grayscale world', avoidWords: ['second color', 'bright accents'] },
    ],
    negativeDiscipline: [
      { avoid: 'second color accent', insteadSay: 'grayscale field with a single barely-saturated dark red mark', severity: 'hard' },
      { avoid: 'pure dead black', insteadSay: 'breathing dark grays with fog detail in the shadows', severity: 'hard' },
      { avoid: 'even flat illumination', insteadSay: 'one volumetric source with fog-scattered falloff', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：5-6 档灰阶纵深、单源体积光柱、微小无面孔剪影、唯一暗红点缀。同章节同批生成并冻结 model/size/quality；光柱位置系列内保持同侧；修改时声明 keep grayscale depth and single-shaft discipline, change only the environment。',
    design: `# DESIGN：雾界单色剪影（gd-playdead-monochrome-fog）v1.0

## 一、风格宣言与定位

- 第一眼感觉：灰雾深处透下一道体积光，一个小小的人影剪影正走向光柱，四周黑得看不清边界。
- 来源考证：Playdead 工作室《LIMBO》（2010）与《INSIDE》（2016）确立的丹麦极简惊悚美学：近乎单色的灰阶、浓雾景深、体积光与微小人影，INSIDE 获 D.I.C.E. 年度艺术成就。
- 一句话 DNA：灰阶雾景纵深 + 单源体积光 + 唯一暗红生命点缀。
- 温度性格：冷；压抑、悬疑、电影级孤寂。
- 适用：恐惧与应激心理、极权与群体行为、光学与散射、工业化阴面、深海与洞穴探索；不适用：明快科普、多彩数据图。
- 与库内近邻差异：库内黑白系（pm-xerox-zine 影印、水墨系）皆为纸面媒介；本条是摄影级灰阶 + 体积光的电影渲染血统。

## 二、复刻钥匙（身份证三把）

- ① 灰阶 5-6 档明度切纵深：从近黑前景到亮雾远景。
- ② 单源体积光 + 微小剪影：光柱是构图锚点，人物占画面极小。
- ③ 唯一暗红点缀（#7E2F28）——「生命体」的标记，全画仅此一处彩色。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #0D0D0F | 深渊黑（非死黑） |
| 主色 | #C9CFD4 | 光柱冷白 |
| 次色 | #3A3D42 | 雾灰中景 |
| 强调 | #7E2F28 | 极稀有暗红（生命标记） |

- 色彩规律：全画 95% 灰阶，#7E848C 亮雾做远景档；彩色仅允许一处极低饱和点缀。

## 四、光线模型

- 光照模型：单源体积光（天窗/探照灯）+ 雾中散射；剪影靠背光成立。
- 阴影规则：黑不是纯黑而是深灰的呼吸；前景大块负形遮挡。
- 调色风格名：grayscale-volumetric-gloom。

## 五、质感与瑕疵参数

- 主纹理：多层体积雾（3 档）。
- 次纹理：电影胶片颗粒（2 档）、浅景深模糊（2 档）。
- 颗粒等级：2（prompt 词：cinematic film grain, fog-scattered softness）；边缘品质：软边剪影；做旧等级：无。

## 六、形状与线条

- 无线条；一切是软边剪影与雾。
- 人物比例写实但无面孔细节；工业结构（管道、栅栏、机械）以负形出现。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：cinematic monochrome rendering with dense volumetric fog, film grain and shallow depth of field
- 表面处理：电影摄影质感，禁纸面媒介感。

## 八、构图版式

- 横向卷轴电影宽幅；人物极小且常在画面下三分之一。
- 前景大块负形遮挡；光柱是构图锚点。

## 九、字体图文

- 标题：思源黑体 Light（电影字幕极简）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic monochrome scene in the style of Playdead INSIDE and LIMBO, a tiny human silhouette walking through dense volumetric fog toward a single shaft of cold light, five-step grayscale depth layers from near-black foreground to pale mist, soft-edged industrial shapes of pipes and fences in negative space, cinematic film grain and shallow depth of field, oppressive quiet suspense, widescreen side-view composition, one barely-saturated dark red accent only, atmospheric minimalism, no outlines, no color, no photorealistic detail"
- 负面短语："no bright colors, no outlines, no cartoon style, no detailed faces, no clean sharp edges, no daylight cheerfulness, no saturated accents beyond one dark red, no clutter, no flat lighting, no text, no watermark"
- 色板行："Palette: abyss black #0D0D0F, fog gray #3A3D42, bright mist #7E848C, cold shaft white #C9CFD4, rare dark red #7E2F28"
- 冲突禁词：bright colors / outline / cartoon / detailed faces / flat lighting / cheerful。

## 十一、动效倾向

- 能量档位：calm；缓动人格：雾中潜行派——power1.inOut 匀缓如屏息，镜头跟随带阻尼。
- 入场：ent-blur-focus（雾中显影）、ent-mask-reveal（光柱先亮）；转场：trn-defocus-dissolve 雾吞换景 + trn-occlusion-wipe 前景负形滑过。
- 动效禁忌：弹跳、鲜艳强调、均匀打光的展示性运动。

## 十二、禁止项与验收清单

- 禁止：第二处彩色／死黑／人物面孔细节／均匀照明。
- [ ] 1. 灰阶 5-6 档明度纵深清晰。
- [ ] 2. 单源体积光唯一且为构图锚点。
- [ ] 3. 彩色至多一处极低饱和暗红。
- [ ] 4. 暗部有呼吸感，非死黑。
- [ ] 5. 人物为无面孔剪影且占比极小。
`,
    builtIn: true,
  },
  {
    id: 'gd-hades-mythic-painterly',
    name: '神话厚涂描边',
    nameEn: 'Hades Mythic Comic Painterly',
    category: '游戏美术',
    description:
      '暗红冥界底色上，一位金发神祇被品红与青色两道轮廓光同时勾亮，像会发光的美漫油画。粗墨线勾外轮廓、线内厚涂、双色 rim light 是配方核心。炽烈、神话感，一场暖调摇滚歌剧。',
    suitableFor: '神话与宗教文化史、人物传记、化学反应拟人、天体物理恒星角色化、竞技与博弈',
    palette: {
      bg: '#1E1220',
      primary: '#F2B33D',
      secondary: '#C93A3E',
      accent: ['#FF5E8A', '#39C6C0'],
    },
    fonts: { display: '思源宋体 Heavy（神话史诗衬线）', body: '思源黑体' },
    mood: ['炽烈', '神话感', '摇滚歌剧', '暖'],
    forbidden: [
      '禁止取消双色轮廓光（配方核心）',
      '禁止亮色背景（角色必须从暗中发光）',
      '禁止细弱线条（墨线要有骨力）',
      '禁止低饱和灰调',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '英雄亮相派：power4.out 破点急停，姿态定格带余烬飘散，强调必有冲击帧',
      entranceStyle: '拖影冲入（ent-smear-in）对角线杀入 + 冲击帧（ent-impact-frame）立绘定格亮相',
      transitionStyle: '硬切（trn-hard-cut）配鼓点 + 闪帧切（trn-flash-cut）品红/青反色一帧',
      notes: '角色亮相=定格 + 双色 rim 逐边点亮；余烬粒子 amb-float-drift 上升常驻；强调用 emp-hit-stop 冲击停顿',
    },
    mediumClaim: 'bold ink outlined character art with painterly cel rendering and dual-color rim lighting',
    texture: {
      heroTexture: '墨线内厚涂笔触（painterly rendering inside ink outlines）',
      secondary: ['风格化烟雾与余烬粒子（stylized smoke and ember）', '轻微颗粒'],
      grainLevel: 1,
      grainPromptWord: 'rich brush shading, subtle grain',
      edgeQuality: '漫画式粗墨线 3-5px 外轮廓，内部结构线渐细',
      agingLevel: 'none',
    },
    lighting: {
      model: '双色轮廓光（一侧品红一侧青）是身份证；主体内部靠厚涂明暗；背景压暗衬发光感',
      shadow: '暗底吃掉投影；角色靠 rim light 从黑暗中剥离',
      gradeName: 'dual-rim-underworld',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'mythic character art in the style of Hades by Supergiant Games and Jen Zee, bold black comic ink outlines with painterly rendering inside, dramatic dual rim lighting in magenta and teal against a dark purple underworld backdrop, saturated crimson and divine gold palette, heroic three-quarter portrait composition, Greek ornament accents and floating embers, rock-opera energy, high-contrast glowing character against shadow, rich brush shading, stylized smoke, no photorealism, no soft pastel mood',
      negativePrompt:
        'no photorealism, no soft watercolor, no pastel colors, no thin weak linework, no flat single-tone shading, no bright daylight background, no chibi proportions, no muddy desaturated palette, no 3D render, no text, no watermark',
      paletteLine:
        'Palette: underworld purple #1E1220, divine gold #F2B33D, bloodstone red #C93A3E, magenta rim #FF5E8A, teal rim #39C6C0',
      bannedWords: ['photorealistic', 'watercolor', 'pastel', 'thin linework', 'muddy', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1E1220',
        '--primary': '#F2B33D',
        '--secondary': '#C93A3E',
        '--accent': '#FF5E8A',
        '--accent-2': '#39C6C0',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '炽烈而神话，像从冥界暗幕里发光走出的摇滚歌剧海报',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'rock-opera energy, high-contrast glowing figure against shadow, heroic drama',
    },
    temperature: {
      axis: 'warm',
      register: 'underworld-blaze-warm',
      kelvinHint: '',
      promptWords: 'dark purple underworld ground igniting saturated crimson and divine gold',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'inked painterly canvas with ember glow',
      imperfection: 'visible brush shading inside crisp ink borders',
      promptWords: 'bold ink outlines with rich painterly brush shading inside',
    },
    referenceAnchors: [
      { term: 'Hades by Supergiant Games', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Hades 锚渗漏强：会带出希腊神祇立绘、回纹饰与冥界宫殿；非神话人物时保留双 rim 配方但改述主体并删游戏名' },
      { term: 'American comic ink and paint tradition', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加分格与拟声词排版，单幅立绘需声明 single full-frame portrait' },
    ],
    lightingScript: {
      keySource: 'twin colored rim lights, magenta and teal',
      direction: 'both back-sides of the figure',
      quality: 'hard',
      fillAndShadow: 'interior modeled by painterly strokes, backdrop crushed dark',
      rim: 'signature dual-color rim, one warm magenta one cold teal',
      atmosphere: 'floating embers and stylized smoke',
      contrastRatio: 'high 8:1 figure against dark ground',
      promptLine: 'dramatic dual rim lighting in magenta and teal, glowing figure against a dark purple backdrop, floating embers',
    },
    feelLexicon: [
      { feel: '神祇亮相', channel: 'composition', promptPhrase: 'heroic three-quarter portrait bursting with diagonal momentum', avoidWords: ['chibi', 'static passport pose'] },
      { feel: '双色锋芒', channel: 'light', promptPhrase: 'magenta and teal rim lights carving the silhouette out of darkness', avoidWords: ['single rim', 'flat lighting'] },
      { feel: '史诗炽烈', channel: 'color', promptPhrase: 'saturated crimson and divine gold blazing on underworld purple', avoidWords: ['muddy desaturated', 'pastel'] },
    ],
    negativeDiscipline: [
      { avoid: 'thin weak linework', insteadSay: 'bold 3-5px comic ink outlines with structural confidence', severity: 'hard' },
      { avoid: 'bright daylight background', insteadSay: 'crushed dark underworld backdrop making the figure glow', severity: 'hard' },
      { avoid: 'muddy desaturated palette', insteadSay: 'full-saturation crimson, gold, magenta and teal with disciplined areas', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：冥界暗紫底 #1E1220、粗墨线+线内厚涂、品红/青双 rim 各占一侧、余烬粒子。同角色系列首图定型后逐字复述其主色与纹饰；同批生成并冻结 model/size/quality；修改时声明 keep dual-rim recipe and ink-painterly grammar, change only the pose。',
    design: `# DESIGN：神话厚涂描边（gd-hades-mythic-painterly）v1.0

## 一、风格宣言与定位

- 第一眼感觉：暗红冥界底色上，一位金发神祇被品红与青色两道轮廓光同时勾亮，像会发光的美漫油画。
- 来源考证：Supergiant Games 2020 年《Hades》，主美 Jen Zee 融合漫画墨线与厚涂上色：粗黑描边 + 高饱和双色轮廓光 + 暗底，神祇立绘成为 2020s 角色美术最被引用的范式之一，获 BAFTA 最佳艺术成就。
- 一句话 DNA：粗墨线 + 线内厚涂 + 品红/青双色 rim light 的发光角色配方。
- 温度性格：暖；炽烈、神话感、摇滚歌剧。
- 适用：神话与宗教文化史、人物传记、化学反应拟人、天体物理（恒星角色化）、竞技与博弈；不适用：柔和疗愈、极简数据题材。
- 与库内近邻差异：ch-live-comic-logic 是漫画分格叙事版式；本条是单幅角色立绘的「墨线 + 厚涂 + 双 rim」渲染配方。

## 二、复刻钥匙（身份证三把）

- ① 粗墨线（3-5px）勾外轮廓 + 线内厚涂明暗。
- ② 品红/青双色 rim light：一侧品红一侧青，同时勾亮角色。
- ③ 暗底高饱和的「发光角色」对比：背景压暗，角色像自己发光。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #1E1220 | 冥界暗紫底 |
| 主色 | #F2B33D | 神金 |
| 次色 | #C93A3E | 血石红 |
| 强调一 | #FF5E8A | 品红轮廓光 |
| 强调二 | #39C6C0 | 青轮廓光 |

- 色彩规律：#F5E6CE 肤色高光；每个角色固定「主色 + 双色轮廓光」配方（暖主色配一暖一冷 rim）；饱和度全域拉满但面积分配克制。

## 四、光线模型

- 光照模型：双色轮廓光是身份证；主体内部靠厚涂明暗；背景压暗衬发光感。
- 阴影规则：暗底吃掉投影；角色靠 rim light 从黑暗中剥离。
- 调色风格名：dual-rim-underworld。

## 五、质感与瑕疵参数

- 主纹理：墨线内厚涂笔触（2 档）。
- 次纹理：风格化烟雾与余烬粒子（2 档）、轻微颗粒。
- 颗粒等级：1（prompt 词：rich brush shading, subtle grain）；边缘品质：粗墨线外轮廓；做旧等级：无。

## 六、形状与线条

- 漫画式粗墨线 3-5px 勾外轮廓、内部结构线渐细。
- 造型英雄比例、姿态戏剧化；希腊回纹、卷草做边框点缀。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：bold ink outlined character art with painterly cel rendering and dual-color rim lighting
- 表面处理：厚涂颜料感，禁 3D 渲染与水彩。

## 八、构图版式

- 立绘式 3/4 半身构图；角色占画面 60% 以上。
- 对角线姿态；背景是模糊的神殿纹样与火光。

## 九、字体图文

- 标题：思源宋体 Heavy（神话史诗衬线）；正文：思源黑体。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "mythic character art in the style of Hades by Supergiant Games and Jen Zee, bold black comic ink outlines with painterly rendering inside, dramatic dual rim lighting in magenta and teal against a dark purple underworld backdrop, saturated crimson and divine gold palette, heroic three-quarter portrait composition, Greek ornament accents and floating embers, rock-opera energy, high-contrast glowing character against shadow, rich brush shading, stylized smoke, no photorealism, no soft pastel mood"
- 负面短语："no photorealism, no soft watercolor, no pastel colors, no thin weak linework, no flat single-tone shading, no bright daylight background, no chibi proportions, no muddy desaturated palette, no 3D render, no text, no watermark"
- 色板行："Palette: underworld purple #1E1220, divine gold #F2B33D, bloodstone red #C93A3E, magenta rim #FF5E8A, teal rim #39C6C0"
- 冲突禁词：photorealistic / watercolor / pastel / thin linework / muddy / 3d render。

## 十一、动效倾向

- 能量档位：high；缓动人格：英雄亮相派——power4.out 破点急停，姿态定格带余烬飘散。
- 入场：ent-smear-in（对角线杀入）、ent-impact-frame（立绘定格）；转场：trn-hard-cut 配鼓点 + trn-flash-cut 反色一帧。
- 动效禁忌：软绵绵的缓动、无重量的漂移、均匀节奏。

## 十二、禁止项与验收清单

- 禁止：取消双色轮廓光／亮色背景／细弱线条／低饱和灰调。
- [ ] 1. 双色 rim light（品红 + 青）同时存在。
- [ ] 2. 墨线粗壮有骨力，外粗内细。
- [ ] 3. 背景暗、角色亮，发光对比成立。
- [ ] 4. 饱和度拉满但强调色面积克制。
- [ ] 5. 姿态戏剧化，构图带对角线。
`,
    builtIn: true,
  },
  {
    id: 'gd-sable-ligne-claire',
    name: '轻线沙丘漫游',
    nameEn: 'Sable Ligne Claire Desert',
    category: '游戏美术',
    description:
      '等宽细墨线勾出的沙丘与巨大飞船残骸，平涂的杏橙与薄暮紫，像走进一页法国科幻漫画。清线派等宽墨线包裹一切，点阵排线做过渡，辽远、冥想，漫游者自由的暖调欧漫星球。',
    suitableFor: '行星地质与荒漠化、考古与文明遗迹、交通工具原理、太空探索史、人类学漫游叙事',
    palette: {
      bg: '#F5EFE2',
      primary: '#2E2A28',
      secondary: '#E8A66B',
      accent: ['#8A7BA8', '#B96A4B'],
    },
    fonts: { display: '思源黑体 Regular（欧漫画册标题体）', body: '思源黑体 / 霞鹜文楷' },
    mood: ['辽远', '冥想', '漫游自由', '暖'],
    forbidden: [
      '禁止渐变与柔光（平涂军规）',
      '禁止线宽粗细变化（等宽是清线派身份证）',
      '禁止写实材质',
      '禁止密集细节堆料（留白与巨物感优先）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '滑翔漫游派：power1.inOut 长滑行，滑翔艇走平滑弧线，镜头缓移如翻画册页',
      entranceStyle: '线条生长（ent-draw-on）等宽墨线勾形后填色 + 方向滑入（ent-slide-fade）旅人滑翔入画',
      transitionStyle: '世界横移（trn-world-pan）地平线连续推进 + 图形匹配（trn-graphic-match）巨物剪影对位',
      notes: '招牌事件=先线稿后填色的绘制感入场；巨物用 cam-pull-back 拉远揭示尺度；平涂世界无光效粒子',
    },
    mediumClaim: 'ligne claire comic illustration with uniform clean linework, flat color fills and stipple hatching',
    texture: {
      heroTexture: '点阵与短排线过渡（stipple shading）',
      secondary: ['轻微纸纹'],
      grainLevel: 1,
      grainPromptWord: 'flat untextured fills, subtle paper tone',
      edgeQuality: '0.75-1.5px 等宽墨线包裹一切轮廓，曲率平滑无手抖',
      agingLevel: 'none',
    },
    lighting: {
      model: '无渲染光；影子是硬边平涂色块（法式漫画影）',
      shadow: '阴影=换一块更深的平涂色而非压暗；天空大面积留白或单色',
      gradeName: 'flat-comic-dusk',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'ligne claire desert landscape in the style of Sable and Moebius, uniform thin ink outlines around every shape, flat untextured color fills of sand orange, rock red and dusk violet, stipple and hatch shading only, vast horizon with a tiny wanderer on a hover bike, colossal ancient spaceship wreck half-buried in dunes, pale paper-white sky, French sci-fi comic album aesthetic, hard-edged flat shadows, serene meditative wanderlust, clean precise curvature, no gradients, no painterly rendering',
      negativePrompt:
        'no gradients, no painterly brushwork, no photorealism, no soft shadows, no line weight variation, no gritty texture, no neon colors, no clutter, no anime shading, no text, no watermark',
      paletteLine:
        'Palette: paper white sky #F5EFE2, ink brown #2E2A28, sand orange #E8A66B, dusk violet #8A7BA8, rock red #B96A4B',
      bannedWords: ['gradient', 'painterly', 'photorealistic', 'soft shadows', 'line weight variation', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5EFE2',
        '--primary': '#2E2A28',
        '--secondary': '#E8A66B',
        '--accent': '#8A7BA8',
        '--accent-2': '#B96A4B',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '辽远而冥想，像摊开一页法国科幻漫画的巨幅跨页',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'retrofuture',
      edgeFeel: 'balanced',
      promptWords: 'serene meditative wanderlust, vast horizon openness, clean precise curvature',
    },
    temperature: {
      axis: 'warm',
      register: 'dusk-wanderer-warm',
      kelvinHint: '',
      promptWords: 'sand orange warmth balanced by dusk violet, pale paper-white sky',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth comic album paper',
      imperfection: 'stipple and hatch dots as the only texture',
      promptWords: 'flat untextured color fills, stipple hatching, uniform ink lines',
    },
    referenceAnchors: [
      { term: 'Moebius ligne claire', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Moebius 锚渗漏强：会带出白色晶体地貌、飞行斗篷旅人与超现实巨物；主体需先声明，且色板锁定沙橙/薄暮紫防止漂向其霓虹时期' },
      { term: 'Sable game art', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: 'Sable 锚会带出滑翔艇与面具部族元素，非荒漠题材删除此锚只留 ligne claire 语法' },
    ],
    lightingScript: {
      keySource: 'none: flat comic rendering',
      direction: 'implied high desert sun',
      quality: 'flat',
      fillAndShadow: 'shadows as hard-edged flat color blocks in a deeper tone',
      rim: 'none',
      atmosphere: 'clear dry desert air',
      contrastRatio: 'flat fields, line-on-fill contrast',
      promptLine: 'flat comic-book lighting, hard-edged flat shadow blocks, no gradient shading',
    },
    feelLexicon: [
      { feel: '巨物崇拜', channel: 'composition', promptPhrase: 'a colossal half-buried wreck dwarfing a tiny wanderer on the horizon', avoidWords: ['cluttered detail', 'close-up'] },
      { feel: '清线秩序', channel: 'surface', promptPhrase: 'uniform thin ink outlines wrapping every shape with smooth curvature', avoidWords: ['line weight variation', 'sketchy'] },
      { feel: '漫游自由', channel: 'combo', promptPhrase: 'open dune horizon with generous paper-white sky', avoidWords: ['dense composition', 'oppressive'] },
    ],
    negativeDiscipline: [
      { avoid: 'gradients and soft light', insteadSay: 'pure flat fills with stipple hatching for transitions', severity: 'hard' },
      { avoid: 'line weight variation', insteadSay: 'uniform-width pen line around every contour', severity: 'hard' },
      { avoid: 'dense detail clutter', insteadSay: 'generous negative space honoring the colossal-and-tiny scale contrast', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：纸白天空 #F5EFE2、等宽墨线包裹一切、纯平涂+点阵排线、日暮双色相（沙橙/薄暮紫）。同章节同批生成并冻结 model/size/quality；时段切换用双色相整组对调；修改时声明 keep ligne claire line discipline and flat fills, change only the terrain and props。',
    design: `# DESIGN：轻线沙丘漫游（gd-sable-ligne-claire）v1.0

## 一、风格宣言与定位

- 第一眼感觉：等宽细墨线勾出的沙丘与巨大飞船残骸，平涂的杏橙与薄暮紫，像走进一页法国科幻漫画。
- 来源考证：Shedworks 2021 年《Sable》把欧漫大师 Moebius（Jean Giraud）的 ligne claire（清线派）搬入 3D：等宽墨线、无明暗平涂、点阵排线做过渡，荒漠星球与飞船残骸的画面被媒体称为「可操作的 Moebius 画册」。
- 一句话 DNA：等宽墨线包裹一切 + 纯平涂 + 点阵排线过渡。
- 温度性格：暖；辽远、冥想、漫游者的自由。
- 适用：行星地质与荒漠化、考古与文明遗迹、交通工具原理、太空探索史、人类学漫游叙事；不适用：需要光影渲染或密集特效的题材。
- 与库内近邻差异：ds-lianhuanhua 是中式毛笔线描册页；本条是欧漫等宽钢笔线 + 平涂 + 点阵，线的物理与色彩制度完全不同。

## 二、复刻钥匙（身份证三把）

- ① 等宽墨线（0.75-1.5px）包裹一切轮廓与结构线，曲率平滑无手抖。
- ② 纯平涂零渐变 + 点阵/短排线（stipple/hatch）做过渡与质感。
- ③ 广袤地平线上的微小旅人与巨物崇拜（残骸、巨骨、石拱）。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F5EFE2 | 纸白天空 |
| 主色 | #2E2A28 | 墨线深褐 |
| 次色 | #E8A66B | 沙橙 |
| 强调一 | #8A7BA8 | 薄暮紫 |
| 强调二 | #B96A4B | 岩红 |

- 色彩规律：#F2D5A0 亮沙做高光块；日暮双色相体系（暖沙橙 vs 冷薄紫）随时段切换；阴影是「换一块更深的平涂色」而非压暗。

## 四、光线模型

- 光照模型：无渲染光；影子是硬边平涂色块（法式漫画影）。
- 阴影规则：硬边、平涂、无渐变；天空大面积留白或单色。
- 调色风格名：flat-comic-dusk。

## 五、质感与瑕疵参数

- 主纹理：点阵与短排线过渡（2 档）。
- 次纹理：轻微纸纹（1 档）。
- 颗粒等级：1（prompt 词：flat untextured fills, subtle paper tone）；边缘品质：等宽墨线；做旧等级：无。

## 六、形状与线条

- 等宽墨线包裹一切；巨石与飞船是圆润的有机几何。
- 过渡与质感只用点阵/短排线，禁一切笔触与渐变。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：ligne claire comic illustration with uniform clean linework, flat color fills and stipple hatching
- 表面处理：漫画印刷平面。

## 八、构图版式

- 超广袤地平线 + 微小旅人与滑翔艇。
- 巨物崇拜（残骸、巨骨、石拱）；漫画分格式的干净取景。

## 九、字体图文

- 标题：思源黑体 Regular（欧漫画册标题体）；正文：思源黑体 / 霞鹜文楷。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "ligne claire desert landscape in the style of Sable and Moebius, uniform thin ink outlines around every shape, flat untextured color fills of sand orange, rock red and dusk violet, stipple and hatch shading only, vast horizon with a tiny wanderer on a hover bike, colossal ancient spaceship wreck half-buried in dunes, pale paper-white sky, French sci-fi comic album aesthetic, hard-edged flat shadows, serene meditative wanderlust, clean precise curvature, no gradients, no painterly rendering"
- 负面短语："no gradients, no painterly brushwork, no photorealism, no soft shadows, no line weight variation, no gritty texture, no neon colors, no clutter, no anime shading, no text, no watermark"
- 色板行："Palette: paper white sky #F5EFE2, ink brown #2E2A28, sand orange #E8A66B, dusk violet #8A7BA8, rock red #B96A4B"
- 冲突禁词：gradient / painterly / photorealistic / soft shadows / line weight variation / neon。

## 十一、动效倾向

- 能量档位：calm；缓动人格：滑翔漫游派——power1.inOut 长滑行，镜头缓移如翻画册页。
- 入场：ent-draw-on（先线稿后填色）、ent-slide-fade（旅人滑翔入画）；转场：trn-world-pan 地平线推进 + trn-graphic-match 巨物剪影对位。
- 动效禁忌：光效粒子、辉光、快速剪辑——平涂世界的运动是安静的。

## 十二、禁止项与验收清单

- 禁止：渐变与柔光／线宽粗细变化／写实材质／密集细节堆料。
- [ ] 1. 一切轮廓有等宽墨线包裹。
- [ ] 2. 色块纯平涂零渐变。
- [ ] 3. 过渡只用点阵/短排线。
- [ ] 4. 有巨物与微小旅人的尺度对比。
- [ ] 5. 天空留白或单色，画面不堆料。
`,
    builtIn: true,
  },
  {
    id: 'gd-persona-rebel-ui',
    name: '红黑锋刃界面',
    nameEn: 'Persona 5 Rebel UI Pop',
    category: '游戏美术',
    description:
      '红黑白三色像被剪刀剪碎再甩到画面上——一切都是斜的、锯齿的、正在爆炸的。锯齿剪纸拼贴、5-15° 斜切构图、剪影破框而出，叛逆、张扬，剧场怪盗的暖调平面暴动。',
    suitableFor: '心理学人格面具、社会议题与反叛文化、注意力与视觉设计、都市传说、榜单快节奏盘点',
    palette: {
      bg: '#0A0A0A',
      primary: '#E60012',
      secondary: '#FFFFFF',
      accent: ['#F5C21B', '#B3000E'],
    },
    fonts: { display: '站酷高端黑 / 思源黑体 Heavy（泼墨手写可配站酷快乐体）', body: '思源黑体 Bold' },
    mood: ['叛逆', '张扬', '剧场怪盗', '暖'],
    forbidden: [
      '禁止第四主色（红黑白军规，黄仅徽章级）',
      '禁止水平垂直的安分排版（必须斜切）',
      '禁止圆角与柔和过渡',
      '禁止低对比灰调',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '锋刃爆裂派：power4.out 甩入急停带 2-3° 回弹倾斜，节奏如爵士鼓点',
      entranceStyle: '拖影冲入（ent-smear-in）碎纸片对角甩入 + 冲击帧（ent-impact-frame）剪影破框定格',
      transitionStyle: '硬切（trn-hard-cut）星形遮罩爆开 + 遮罩擦除（trn-wipe-mask）锯齿斜切扫屏',
      notes: '一切元素落位后保持 5-15° 倾斜；强调用 emp-hit-stop + 靶心同心圆锁定；白描边隔离层级；节奏快、拍点硬',
    },
    mediumClaim: 'sharp cut-paper collage graphics with glossy flat inks and jagged torn edges',
    texture: {
      heroTexture: '锯齿撕裂剪纸边缘（jagged torn edges）',
      secondary: ['网点点缀（halftone accents）'],
      grainLevel: 0,
      grainPromptWord: 'glossy flat inks, crisp cut edges',
      edgeQuality: '锯齿撕裂边缘，一切框体斜切 5-15°',
      agingLevel: 'none',
    },
    lighting: {
      model: '无光照；层级靠红黑白互相衬托与白描边隔离（flat poster rendering）',
      shadow: '无投影；白描边即层级分隔',
      gradeName: 'rebel-triad-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'rebellious pop UI graphics in the style of Persona 5, strict red black and white palette with glossy flat inks, jagged cut-paper collage shapes tilted at sharp angles, dynamic silhouette figure bursting through the frame, hand-scrawled brush typography energy, target circles and star badges as focal marks, white keylines separating layers, explosive diagonal composition, phantom-thief theatrical attitude, high-contrast graphic design, halftone accents, no gradients, no photorealism, no muted colors',
      negativePrompt:
        'no gradients, no pastel colors, no horizontal static layout, no soft rounded corners, no photorealism, no 3D render, no more than three main colors, no clean minimalism, no delicate thin lines, no text, no watermark',
      paletteLine:
        'Palette: jet black #0A0A0A, flame red #E60012, pure white #FFFFFF, deep red layer #B3000E, star yellow #F5C21B',
      bannedWords: ['gradient', 'pastel', 'static layout', 'rounded corners', 'minimalism', 'thin lines'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0A0A0A',
        '--primary': '#E60012',
        '--secondary': '#FFFFFF',
        '--accent': '#F5C21B',
        '--accent-2': '#B3000E',
      },
      grainOverlayOpacity: 0,
      halftone: true,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '叛逆而张扬，像被剪刀剪碎再甩上墙的怪盗宣言',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'explosive diagonal energy, confrontational graphic scale, theatrical mischief',
    },
    temperature: {
      axis: 'warm',
      register: 'flame-rebel-warm',
      kelvinHint: '',
      promptWords: 'flame red blazing against jet black with pure white keylines',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'glossy cut-paper ink sheets',
      imperfection: 'jagged torn collage edges, halftone accents',
      promptWords: 'glossy flat inks, jagged cut-paper edges',
    },
    referenceAnchors: [
      { term: 'Persona 5 UI design', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Persona 5 锚渗漏强：会带出怪盗面具、黑西装剪影与手写日文大字；非人物主体保留三色斜切语法并声明主体' },
      { term: 'punk collage poster', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加撕报纸文字拼贴，需配合 no readable text 并由渲染层叠字' },
    ],
    lightingScript: {
      keySource: 'none: flat poster rendering',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, layers separated by white keylines',
      rim: 'none',
      atmosphere: 'clean hard-edged graphic space',
      contrastRatio: 'maximal red-black-white triad contrast',
      promptLine: 'flat high-contrast poster rendering, white keylines separating layers, no shadows',
    },
    feelLexicon: [
      { feel: '爆炸登场', channel: 'composition', promptPhrase: 'dynamic silhouette bursting through jagged tilted frames', avoidWords: ['static layout', 'horizontal calm'] },
      { feel: '目标锁定', channel: 'composition', promptPhrase: 'concentric target circles and star badges locking the focal point', avoidWords: ['soft glow highlight'] },
      { feel: '三色军规', channel: 'color', promptPhrase: 'strict red black and white triad with one tiny star-yellow badge', avoidWords: ['fourth color', 'pastel'] },
    ],
    negativeDiscipline: [
      { avoid: 'fourth main color', insteadSay: 'red black white triad, yellow only as a badge-scale accent', severity: 'hard' },
      { avoid: 'horizontal static layout', insteadSay: 'everything tilted 5 to 15 degrees in diagonal explosion', severity: 'hard' },
      { avoid: 'soft rounded corners', insteadSay: 'jagged torn cut-paper edges with sharp angles', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：漆黑底 #0A0A0A、烈焰红主导、白描边隔层、5-15° 斜切、锯齿剪纸边。同章节同批生成并冻结 model/size/quality；靶心/星形符号首图定型后逐字复述；修改时声明 keep red-black-white triad and diagonal collage grammar, change only the subject silhouette。',
    design: `# DESIGN：红黑锋刃界面（gd-persona-rebel-ui）v1.0

## 一、风格宣言与定位

- 第一眼感觉：红黑白三色像被剪刀剪碎再甩到画面上——一切都是斜的、锯齿的、正在爆炸的。
- 来源考证：Atlus 2016 年《女神异闻录 5》，美术副岛成记与 UI 设计须藤正喜打造的「怪盗美学」：烈焰红黑白三色、锯齿剪纸拼贴、斜切构图与手写体大字，被公认为游戏 UI 设计的历史最高峰之一。
- 一句话 DNA：红黑白三色 + 锯齿剪纸 + 5-15° 斜切爆炸构图。
- 温度性格：暖；叛逆、张扬、剧场怪盗。
- 适用：心理学（人格面具）、社会议题与反叛文化、注意力与视觉设计、都市传说、榜单快节奏盘点；不适用：安静疗愈、严肃档案题材。
- 与库内近邻差异：pm-xerox-zine 是黑白影印朋克拼贴；本条是高光泽红黑白矢量剪纸 + 斜切 UI 语法，锋利而非粗粝。

## 二、复刻钥匙（身份证三把）

- ① 红黑白三色军规 + 锯齿剪纸边缘（黄只做五角星徽章级点缀）。
- ② 5-15° 斜切的爆炸构图：元素永不水平垂直。
- ③ 剪影破框而出 + 靶心/星形符号锁定焦点，白描边隔离层级。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #0A0A0A | 漆黑 |
| 主色 | #E60012 | 烈焰红（主导） |
| 次色 | #FFFFFF | 纯白（描边与文字底） |
| 强调一 | #F5C21B | 星形黄（极小面积徽章） |
| 强调二 | #B3000E | 深红衬层 |

- 色彩规律：红占主导；一切色块高对比无过渡；黄色只做五角星等徽章级点缀。

## 四、光线模型

- 光照模型：无光照；层级靠红黑白互相衬托与白描边隔离。
- 阴影规则：无投影；白 keyline 即层级分隔。
- 调色风格名：rebel-triad-flat。

## 五、质感与瑕疵参数

- 主纹理：锯齿撕裂剪纸边缘（2 档）。
- 次纹理：网点点缀（1 档）。
- 颗粒等级：0（prompt 词：glossy flat inks, crisp cut edges）；边缘品质：锯齿撕裂 + 斜切；做旧等级：无。

## 六、形状与线条

- 锯齿撕裂边缘（剪纸感）；一切框体斜切 5-15°。
- 剪影人物大动作姿态；手写泼墨体大字与星形/靶心符号。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：sharp cut-paper collage graphics with glossy flat inks and jagged torn edges
- 表面处理：高光泽平面油墨，锋利不粗粝。

## 八、构图版式

- 对角线爆炸构图；元素永不水平垂直。
- 剪影角色破框而出；焦点用同心圆靶心或星形锁定。

## 九、字体图文

- 标题：站酷高端黑 / 思源黑体 Heavy（泼墨手写可配站酷快乐体）；正文：思源黑体 Bold。
- 图内文字政策：图像生成默认 "no text"，大字由渲染层以斜切板式叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "rebellious pop UI graphics in the style of Persona 5, strict red black and white palette with glossy flat inks, jagged cut-paper collage shapes tilted at sharp angles, dynamic silhouette figure bursting through the frame, hand-scrawled brush typography energy, target circles and star badges as focal marks, white keylines separating layers, explosive diagonal composition, phantom-thief theatrical attitude, high-contrast graphic design, halftone accents, no gradients, no photorealism, no muted colors"
- 负面短语："no gradients, no pastel colors, no horizontal static layout, no soft rounded corners, no photorealism, no 3D render, no more than three main colors, no clean minimalism, no delicate thin lines, no text, no watermark"
- 色板行："Palette: jet black #0A0A0A, flame red #E60012, pure white #FFFFFF, deep red layer #B3000E, star yellow #F5C21B"
- 冲突禁词：gradient / pastel / static layout / rounded corners / minimalism / thin lines。

## 十一、动效倾向

- 能量档位：high；缓动人格：锋刃爆裂派——power4.out 甩入急停带 2-3° 回弹倾斜，节奏如爵士鼓点。
- 入场：ent-smear-in（碎纸片对角甩入）、ent-impact-frame（剪影破框定格）；转场：trn-hard-cut 星形遮罩爆开 + trn-wipe-mask 锯齿斜切扫屏。
- 动效禁忌：缓慢叠化、水平垂直移动、柔和呼吸——安分即死亡。

## 十二、禁止项与验收清单

- 禁止：第四主色／水平垂直安分排版／圆角与柔和过渡／低对比灰调。
- [ ] 1. 主色严格红黑白，黄仅徽章级极小面积。
- [ ] 2. 一切框体斜切 5-15°，无水平垂直排版。
- [ ] 3. 剪纸边缘锯齿撕裂感明确。
- [ ] 4. 白描边隔离层级清晰。
- [ ] 5. 有剪影破框或靶心/星形焦点符号。
`,
    builtIn: true,
  },
  {
    id: 'gd-ori-luminous-forest',
    name: '辉光秘林精灵',
    nameEn: 'Ori Luminous Forest',
    category: '游戏美术',
    description:
      '深蓝的巨树森林像剧场深景，一只青白发光的小精灵照亮身边的蕨叶与浮尘。5-7 层视差景深、体积光柱穿过树冠、暗部藏蓝不死黑。灵性、壮丽，冷调里点暖橙灵火的催泪童话。',
    suitableFor: '森林生态与共生、生物发光、光合作用与能量流、水循环、灭绝与重生叙事',
    palette: {
      bg: '#0E1B33',
      primary: '#8FE3E0',
      secondary: '#173E52',
      accent: ['#E8A03C', '#6E4B8C'],
    },
    fonts: { display: '思源宋体 Medium（奇幻童话衬线）', body: '思源黑体 Light' },
    mood: ['灵性', '壮丽', '催泪童话', '冷'],
    forbidden: [
      '禁止满屏辉光（光源之外必须沉暗）',
      '禁止日光大亮场景',
      '禁止硬描边（厚涂软边世界）',
      '禁止死黑（暗部藏蓝可读）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '灵光飘游派：power2.inOut 弧线飘移，精灵移动带拖尾光，植物 sine 微摆',
      entranceStyle: '模糊聚焦（ent-blur-focus）光尘中显影 + 自下升起（ent-rise）灵光苏醒式点亮',
      transitionStyle: '缩放穿越（trn-zoom-through）穿过树冠光柱 + 散焦叠化（trn-defocus-dissolve）雾层过渡',
      notes: '精灵是移动光源：位移时周边植物随之点亮；浮尘孢子 amb-float-drift 常驻；视差 5-7 层（cho-parallax-layers）',
    },
    mediumClaim: 'hand-painted layered forest illustration with volumetric god rays and glowing particles',
    texture: {
      heroTexture: '手绘厚涂繁茂植物（painterly foliage）',
      secondary: ['树冠体积光柱（god rays）', '浮尘孢子粒子'],
      grainLevel: 1,
      grainPromptWord: 'painterly texture, soft atmospheric depth',
      edgeQuality: '无描边厚涂软边，植物曲线繁茂',
      agingLevel: 'none',
    },
    lighting: {
      model: '自发光角色是移动光源 + 林隙天光体积柱；bloom 辉光克制在光源周边',
      shadow: '暗部藏蓝不死黑；前景近黑植物剪影框边',
      gradeName: 'emissive-deep-forest',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'luminous hand-painted forest in the style of Ori and the Blind Forest, deep blue and teal woodland with five layers of parallax depth, a small glowing white spirit creature as the only light source, volumetric god rays through giant tree canopy, floating spores and soft bloom around emissive elements, painterly foliage with no outlines, near-black foreground plant silhouettes framing the scene, one warm orange wisp accent, majestic tearful fairytale mood, rich atmospheric depth, no photorealism, no flat vector shapes',
      negativePrompt:
        'no daylight scenes, no flat vector style, no hard outlines, no photorealism, no neon cyberpunk colors, no dead pure black, no full-frame glow, no cartoon chibi faces, no urban elements, no text, no watermark',
      paletteLine:
        'Palette: deep forest blue #0E1B33, spirit glow cyan #8FE3E0, mossy teal #173E52, warm wisp orange #E8A03C, distant violet #6E4B8C',
      bannedWords: ['daylight', 'flat vector', 'hard outlines', 'neon cyberpunk', 'pure black', 'chibi'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0E1B33',
        '--primary': '#8FE3E0',
        '--secondary': '#173E52',
        '--accent': '#E8A03C',
        '--accent-2': '#6E4B8C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '灵性而壮丽，像深夜森林剧场里一盏会呼吸的灵灯',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'timeless',
      edgeFeel: 'gentle',
      promptWords: 'majestic tearful wonder, revealing light from within, rich atmospheric depth',
    },
    temperature: {
      axis: 'cool',
      register: 'moonlit-spirit-cool',
      kelvinHint: '',
      promptWords: 'deep blue woodland gloom warmed by one orange wisp',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'hand-painted layered foliage',
      imperfection: 'soft painterly brush texture, drifting spores',
      promptWords: 'painterly soft-edged foliage, floating glowing particles',
    },
    referenceAnchors: [
      { term: 'Ori and the Blind Forest', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Ori 锚渗漏强：会带出青白小精灵、灵树与巨树剪影构图；非精灵主体先声明主体，再以 luminous hand-painted forest 承接' },
      { term: 'bioluminescent forest photography', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能拉向写实蘑菇荧光摄影，需以 painterly no photorealism 声明压制' },
    ],
    lightingScript: {
      keySource: 'emissive spirit character plus canopy god rays',
      direction: 'radial from the spirit, shafts from above',
      quality: 'soft',
      fillAndShadow: 'shadows kept navy-blue readable, never dead black',
      rim: 'soft cyan bloom around emissive elements',
      atmosphere: 'floating spores and volumetric haze',
      contrastRatio: 'high 6:1 between glow core and forest gloom',
      promptLine: 'emissive character glow with canopy god rays, soft bloom on light sources only, navy readable shadows',
    },
    feelLexicon: [
      { feel: '灵光苏醒', channel: 'light', promptPhrase: 'a small glowing creature illuminating the ferns around it', avoidWords: ['full-frame glow', 'even brightness'] },
      { feel: '森林剧场', channel: 'composition', promptPhrase: 'five parallax depth layers framed by near-black foreground plants', avoidWords: ['flat single layer'] },
      { feel: '催泪童话', channel: 'combo', promptPhrase: 'majestic tearful fairytale mood with one warm orange wisp', avoidWords: ['horror', 'neon cyberpunk'] },
    ],
    negativeDiscipline: [
      { avoid: 'full-frame glow', insteadSay: 'bloom confined to emissive sources, darkness elsewhere', severity: 'hard' },
      { avoid: 'dead pure black', insteadSay: 'navy-blue shadow depths that stay readable', severity: 'hard' },
      { avoid: 'hard outlines', insteadSay: 'soft painterly edges blending into atmosphere', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：深林蓝 #0E1B33、唯一青白自发光主角、5-7 层视差、前景近黑剪影框、暖橙灵火次光源。同章节同批生成并冻结 model/size/quality；修改时声明 keep emissive-character lighting and parallax layering, change only the flora and scene。',
    design: `# DESIGN：辉光秘林精灵（gd-ori-luminous-forest）v1.0

## 一、风格宣言与定位

- 第一眼感觉：深蓝的巨树森林像剧场深景，一只青白发光的小精灵照亮身边的蕨叶与浮尘。
- 来源考证：Moon Studios《Ori and the Blind Forest》（2015）/《Will of the Wisps》（2020），以多层手绘视差背景 + 自发光角色确立「辉光森林」范式：深蓝暗林中精灵与灵树发出青白光，获 TGA 最佳艺术指导提名与多项艺术大奖。
- 一句话 DNA：深蓝暗林 + 自发光青白主角 + 多层视差体积光。
- 温度性格：冷（暖光点缀）；灵性、壮丽、催泪童话。
- 适用：森林生态与共生、生物发光、光合作用与能量流、水循环、灭绝与重生叙事；不适用：白昼日常、都市题材。
- 与库内近邻差异：pm-microscopy-fluoro 是黑场显微标本摄影、shinkai-light 是动画天空光；本条是手绘奇幻森林的多层视差 + 角色自发光。

## 二、复刻钥匙（身份证三把）

- ① 深蓝暗林 + 自发光青白主角：角色是画面唯一主光源。
- ② 5-7 层视差景深 + 前景近黑植物剪影框边。
- ③ 树冠体积光柱（god rays）与浮尘孢子粒子。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #0E1B33 | 深林蓝 |
| 主色 | #8FE3E0 | 精灵辉光青 |
| 次色 | #173E52 | 苔幽青中景 |
| 强调一 | #E8A03C | 暖橙灵火（次级光源） |
| 强调二 | #6E4B8C | 远景紫 |

- 色彩规律：#F5F9F0 灵光白做光核；远中近景色相从紫→青→近黑递进；暖橙只做次级光源（灵火、落叶）。

## 四、光线模型

- 光照模型：自发光角色是移动光源 + 林隙天光体积柱。
- 阴影规则：bloom 辉光克制在光源周边；暗部藏蓝不死黑。
- 调色风格名：emissive-deep-forest。

## 五、质感与瑕疵参数

- 主纹理：手绘厚涂繁茂植物（2 档）。
- 次纹理：体积光柱（3 档）、浮尘孢子粒子（2 档）。
- 颗粒等级：1（prompt 词：painterly texture, soft atmospheric depth）；边缘品质：无描边厚涂软边；做旧等级：无。

## 六、形状与线条

- 无描边手绘厚涂；植物形态曲线繁茂但边缘柔和。
- 巨树与根系做画框；角色圆润简洁与环境繁密形成对比。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：hand-painted layered forest illustration with volumetric god rays and glowing particles
- 表面处理：厚涂绘画面，辉光只围绕发光体。

## 八、构图版式

- 横向舞台 + 5-7 层视差景深；前景近黑植物剪影框边。
- 光源即视线锚点；纵向巨树制造崇高感。

## 九、字体图文

- 标题：思源宋体 Medium（奇幻童话衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "luminous hand-painted forest in the style of Ori and the Blind Forest, deep blue and teal woodland with five layers of parallax depth, a small glowing white spirit creature as the only light source, volumetric god rays through giant tree canopy, floating spores and soft bloom around emissive elements, painterly foliage with no outlines, near-black foreground plant silhouettes framing the scene, one warm orange wisp accent, majestic tearful fairytale mood, rich atmospheric depth, no photorealism, no flat vector shapes"
- 负面短语："no daylight scenes, no flat vector style, no hard outlines, no photorealism, no neon cyberpunk colors, no dead pure black, no full-frame glow, no cartoon chibi faces, no urban elements, no text, no watermark"
- 色板行："Palette: deep forest blue #0E1B33, spirit glow cyan #8FE3E0, mossy teal #173E52, warm wisp orange #E8A03C, distant violet #6E4B8C"
- 冲突禁词：daylight / flat vector / hard outlines / neon cyberpunk / pure black / chibi。

## 十一、动效倾向

- 能量档位：medium；缓动人格：灵光飘游派——power2.inOut 弧线飘移，精灵移动带拖尾光。
- 入场：ent-blur-focus（光尘显影）、ent-rise（灵光苏醒）；转场：trn-zoom-through 穿过树冠光柱 + trn-defocus-dissolve 雾层过渡。
- 动效禁忌：硬切、机械直线运动、满屏爆闪。

## 十二、禁止项与验收清单

- 禁止：满屏辉光／日光大亮场景／硬描边／死黑。
- [ ] 1. 精灵/发光体是唯一主光源，光源外沉暗。
- [ ] 2. 视差 5-7 层，前景近黑剪影框边。
- [ ] 3. 暗部藏蓝可读，非死黑。
- [ ] 4. 暖橙至多一处做次级光源。
- [ ] 5. 厚涂软边，无硬描边无矢量感。
`,
    builtIn: true,
  },
  {
    id: 'gd-snes-golden-pixel',
    name: '黄金像素史诗',
    nameEn: '16-bit JRPG Golden Pixel',
    category: '游戏美术',
    description:
      '俯视 3/4 视角的像素小镇亮着暖窗，远景像素云海用手工抖动铺出渐层晚霞。单屏 32-64 色富色板、暗阶偏紫的手工 ramp、窗光烘焙进瓦片。史诗、乡愁，暖调冒险序章的 SNES 黄金时代。',
    suitableFor: '游戏与计算机史、历史城镇与文明、地图学、经济系统、叙事结构学',
    palette: {
      bg: '#2A1E3F',
      primary: '#F5C96B',
      secondary: '#E8734A',
      accent: ['#4E8A5A', '#7EA0C8'],
    },
    fonts: { display: '思源黑体 Bold（像素游戏标题气质，可配 Fusion Pixel）', body: '思源黑体 / Sarasa Mono SC' },
    mood: ['史诗', '乡愁', '冒险序章', '暖'],
    forbidden: [
      '禁止抗锯齿与子像素平滑',
      '禁止全画面滥用抖动（只给天空水面）',
      '禁止色带阶数超过 4（绘画性靠取舍）',
      '禁止透视写实化（3/4 顶视伪透视军规）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '瓦片巡礼派：steps(4-8) 阶梯缓动，像素级整格位移，循环小动画 4-8 帧',
      entranceStyle: '方向滑入（ent-slide-fade）瓦片场景整块推入 + 遮罩揭示（ent-mask-reveal）地图卷开',
      transitionStyle: '硬切（trn-hard-cut）场景切换 + 世界横移（trn-world-pan）地图卷轴滚动',
      notes: '旗帜、炊烟等 4-8 帧循环点缀常驻；调色板切换做黄昏罩染（palette-shift）；一切位移走整像素格',
    },
    mediumClaim: 'hand-crafted 16-bit pixel art with selective outlines, tile-based scene and hand-placed dithering',
    texture: {
      heroTexture: '手工像素簇（hand-crafted pixel clusters）',
      secondary: ['天空水面手工抖动', '16×16 瓦片网格秩序'],
      grainLevel: 0,
      grainPromptWord: 'crisp nearest-neighbor pixels, no noise',
      edgeQuality: '1px 深色选择性描边（selout：轮廓色随区域变化）',
      agingLevel: 'SNES 1991-1995 黄金时代画面感',
    },
    lighting: {
      model: '烘焙式手绘光——窗光、火把光直接画进瓦片；黄昏罩染靠整体调色板切换',
      shadow: '手绘阴影瓦片；暗阶色相偏紫',
      gradeName: 'palette-shift-dusk',
    },
    eraArtifacts: ['SNES 256 色时代 32-64 色单屏色板', '手工簇状抖动云海', '16×16 瓦片网格', '可选 CRT 弧面'],
    promptKit: {
      styleSuffix:
        '16-bit JRPG pixel art in the style of Chrono Trigger and Final Fantasy VI on SNES, top-down three-quarter view of a village at dusk, rich 48-color palette with 4-step color ramps shifting purple in shadows, hand-placed dithering only in the sunset sky and water, 1px selective dark outlines, warm golden window lights baked into tiles, distant pixel cloud sea, nostalgic epic adventure mood, crisp nearest-neighbor pixels, tile-based composition with handcrafted variation, no anti-aliasing, no photorealism',
      negativePrompt:
        'no anti-aliasing, no smooth gradients, no vector shapes, no 3D render, no photorealism, no blur, no modern high-resolution detail, no oversaturated neon, no automatic noise dithering everywhere, no text, no watermark',
      paletteLine:
        'Palette: dusk purple #2A1E3F, window gold #F5C96B, sunset orange #E8734A, meadow green #4E8A5A, distant blue #7EA0C8',
      bannedWords: ['anti-aliasing', 'smooth gradients', 'vector', '3d render', 'blur', 'high-resolution'],
    },
    rendering: {
      cssVars: {
        '--bg': '#2A1E3F',
        '--primary': '#F5C96B',
        '--secondary': '#E8734A',
        '--accent': '#4E8A5A',
        '--accent-2': '#7EA0C8',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '乡愁而史诗，像存档里那座黄昏永不落幕的像素小镇',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'nostalgic',
      edgeFeel: 'sharp',
      promptWords: 'nostalgic epic adventure mood, handcrafted pixel warmth, tile-based order',
    },
    temperature: {
      axis: 'warm',
      register: 'dusk-hearth-warm',
      kelvinHint: '',
      promptWords: 'golden window light baked into dusk-purple tiles',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'crisp pixel grid mosaic',
      imperfection: 'hand-placed dither clusters in sky and water only',
      promptWords: 'crisp nearest-neighbor pixels, hand-crafted pixel clusters',
    },
    referenceAnchors: [
      { term: 'Chrono Trigger SNES pixel art', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Chrono Trigger 锚渗漏强：会带出 JRPG 村庄、旅店招牌与角色小队；非城镇主体先声明主体，再以 16-bit painterly pixel art 承接' },
      { term: '16-bit era tile-based graphics', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加 HUD 血条与对话框，静态插画需声明 no game UI' },
    ],
    lightingScript: {
      keySource: 'baked hand-painted light inside tiles',
      direction: 'implied low dusk sun plus window glow',
      quality: 'flat',
      fillAndShadow: 'hand-drawn shadow tiles, dark ramp steps shifting purple',
      rim: 'none',
      atmosphere: 'dithered sunset cloud sea in the distance',
      contrastRatio: '4-step ramp per color band',
      promptLine: 'hand-painted baked lighting, warm window glow in tiles, purple-shifted shadow steps, dithered sunset sky',
    },
    feelLexicon: [
      { feel: '冒险序章', channel: 'composition', promptPhrase: 'top-down three-quarter village view opening onto a distant horizon', avoidWords: ['realistic perspective', 'first person'] },
      { feel: '暖窗乡愁', channel: 'light', promptPhrase: 'golden window lights glowing inside dusk tiles', avoidWords: ['cold daylight', 'neon'] },
      { feel: '手工像素', channel: 'surface', promptPhrase: 'hand-placed pixel clusters with selective 1px outlines', avoidWords: ['anti-aliasing', 'automatic noise'] },
    ],
    negativeDiscipline: [
      { avoid: 'anti-aliasing', insteadSay: 'crisp nearest-neighbor pixel edges', severity: 'hard' },
      { avoid: 'dithering everywhere', insteadSay: 'hand-placed dithering reserved for sky and water', severity: 'hard' },
      { avoid: 'smooth gradients', insteadSay: '4-step color ramps with purple-shifted darks', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：暮夜紫 #2A1E3F 主域、32-64 色富色板、4 阶 ramp 暗阶偏紫、1px selout 描边、3/4 顶视瓦片。同章节同批生成并冻结 model/size/quality；黄昏/白天切换用整体调色板平移；修改时声明 keep tile grammar and ramp discipline, change only the town layout。',
    design: `# DESIGN：黄金像素史诗（gd-snes-golden-pixel）v1.0

## 一、风格宣言与定位

- 第一眼感觉：俯视 3/4 视角的像素小镇亮着暖窗，远景像素云海用手工抖动铺出渐层晚霞。
- 来源考证：SNES 黄金时代（1991-1995）Squaresoft 系像素美术——《Chrono Trigger》《Final Fantasy VI》：256 色时代的绘画性像素，顶视 3/4 视角村庄、手工簇状抖动云海与晚霞，至今是「pixel art masterpiece」的默认所指。
- 一句话 DNA：32-64 色富色板 + 3/4 顶视瓦片世界 + 手工抖动云海。
- 温度性格：暖；史诗、乡愁、冒险序章感。
- 适用：游戏与计算机史、历史城镇与文明、地图学、经济系统（RPG 经济）、叙事结构学；不适用：需要写实透视或高清细节的题材。
- 与库内近邻差异：pm-pixel-art 锁 PICO-8 硬件 16 色 8-bit 语法；本条是 SNES 256 色时代的高色数绘画性像素，色板制度与场景尺度完全不同。

## 二、复刻钥匙（身份证三把）

- ① 32-64 色富色板 + 每色带 3-4 阶手工 ramp、暗阶色相偏紫。
- ② 3/4 顶视瓦片世界 + 窗光/火把光烘焙进瓦片。
- ③ 天空云海与水面的手工簇状抖动（其余区域禁抖动）。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #2A1E3F | 暮夜紫 |
| 主色 | #F5C96B | 窗光金 |
| 次色 | #E8734A | 晚霞橙 |
| 强调一 | #4E8A5A | 草原绿 |
| 强调二 | #7EA0C8 | 远山蓝 |

- 色彩规律：#F2E8D0 高光米白；单屏 32-64 色（区别于 8-bit 限色）；每个色带 3-4 阶手工 ramp、暗阶色相偏紫。

## 四、光线模型

- 光照模型：烘焙式手绘光——窗光、火把光直接画进瓦片。
- 阴影规则：手绘阴影瓦片，暗阶偏紫；黄昏罩染靠整体调色板切换。
- 调色风格名：palette-shift-dusk。

## 五、质感与瑕疵参数

- 主纹理：手工像素簇。
- 次纹理：天空水面手工抖动（2 档）、16×16 瓦片网格。
- 颗粒等级：0（prompt 词：crisp nearest-neighbor pixels, no noise）；边缘品质：1px selout 描边；做旧等级：SNES 黄金时代画面感。

## 六、形状与线条

- 1px 像素轮廓深色描边（selout 技法：轮廓色随区域变化）。
- 瓦片网格 16×16 底层秩序；建筑透视为 3/4 顶视伪透视。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：hand-crafted 16-bit pixel art with selective outlines, tile-based scene and hand-placed dithering
- 表面处理：整像素硬边，最近邻缩放。

## 八、构图版式

- 3/4 顶视角城镇/地图全景；瓦片重复中藏手工变化。
- 旗帜、炊烟等 4-8 帧循环点缀。

## 九、字体图文

- 标题：思源黑体 Bold（像素游戏标题气质，可配 Fusion Pixel）；正文：思源黑体 / Sarasa Mono SC。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "16-bit JRPG pixel art in the style of Chrono Trigger and Final Fantasy VI on SNES, top-down three-quarter view of a village at dusk, rich 48-color palette with 4-step color ramps shifting purple in shadows, hand-placed dithering only in the sunset sky and water, 1px selective dark outlines, warm golden window lights baked into tiles, distant pixel cloud sea, nostalgic epic adventure mood, crisp nearest-neighbor pixels, tile-based composition with handcrafted variation, no anti-aliasing, no photorealism"
- 负面短语："no anti-aliasing, no smooth gradients, no vector shapes, no 3D render, no photorealism, no blur, no modern high-resolution detail, no oversaturated neon, no automatic noise dithering everywhere, no text, no watermark"
- 色板行："Palette: dusk purple #2A1E3F, window gold #F5C96B, sunset orange #E8734A, meadow green #4E8A5A, distant blue #7EA0C8"
- 冲突禁词：anti-aliasing / smooth gradients / vector / 3d render / blur / high-resolution。

## 十一、动效倾向

- 能量档位：medium；缓动人格：瓦片巡礼派——steps(4-8) 阶梯缓动，像素级整格位移。
- 入场：ent-slide-fade（瓦片场景推入）、ent-mask-reveal（地图卷开）；转场：trn-hard-cut 场景切换 + trn-world-pan 地图卷轴。
- 动效禁忌：亚像素平滑移动、模糊过渡、缩放插值糊化。

## 十二、禁止项与验收清单

- 禁止：抗锯齿与子像素平滑／全画面滥用抖动／色带阶数超过 4／透视写实化。
- [ ] 1. 单屏色数 32-64，色带 3-4 阶且暗阶偏紫。
- [ ] 2. 抖动只出现在天空与水面。
- [ ] 3. 1px selout 描边，轮廓色随区域变化。
- [ ] 4. 3/4 顶视伪透视，瓦片秩序可辨。
- [ ] 5. 像素硬边无抗锯齿，缩放用最近邻。
`,
    builtIn: true,
  },
  {
    id: 'gd-pc98-dither-anime',
    name: '紫夜网点像素',
    nameEn: 'PC-98 Dither Anime',
    category: '游戏美术',
    description:
      '靛紫色的像素夜景里，动漫少女的头发用细密网点织出渐变，霓虹窗光像刺绣。16 色硬件限制下一切渐变皆棋盘网点，粉与青是唯二霓虹亮色。忧郁、赛博怀旧，平成前夜的冷调考古美学。',
    suitableFor: '日本计算机史、显示技术原理、亚文化考古、城市夜经济、信息压缩',
    palette: {
      bg: '#1A1033',
      primary: '#F2E9D8',
      secondary: '#3D2E66',
      accent: ['#E86AA0', '#5ED2C8'],
    },
    fonts: { display: '思源黑体 Regular（90s 日系游戏字幕气质，可配 Fusion Pixel）', body: '思源黑体 / Sarasa Mono SC' },
    mood: ['忧郁', '赛博怀旧', '平成前夜', '冷'],
    forbidden: [
      '禁止平滑渐变（网点抖动军规）',
      '禁止超出 16 色',
      '禁止现代高清动漫渲染混入',
      '禁止白昼明亮场景（紫夜是身份证）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '视觉小说派：steps(2-4) 硬阶换帧，立绘平移缓慢，霓虹闪烁按帧跳变',
      entranceStyle: '遮罩揭示（ent-mask-reveal）扫描线式逐行显影 + 方向滑入（ent-slide-fade）立绘平移入画',
      transitionStyle: '硬切（trn-hard-cut）画面翻页 + 闪帧切（trn-flash-cut）霓虹色反转一帧',
      notes: '文字框/UI 元素可入画成为风格部件；霓虹窗光按帧闪烁不做平滑呼吸；一切运动整像素格',
    },
    mediumClaim: '16-color PC-98 pixel graphics with dense checkerboard dithering and CRT scanline feel',
    texture: {
      heroTexture: '棋盘/网格抖动渐变（checkerboard and mesh dithering everywhere）',
      secondary: ['可选 CRT 横向扫描线'],
      grainLevel: 0,
      grainPromptWord: 'crisp hard pixels, dithered gradients only',
      edgeQuality: '1px 像素轮廓线，无抗锯齿',
      agingLevel: 'PC-98（1982-1997）硬件时代画面感',
    },
    lighting: {
      model: '夜景自发光窗与霓虹；一切光晕由抖动密度渐变表达，无真实光照',
      shadow: '暗部整块换深紫色阶；光晕=网点密度衰减',
      gradeName: 'indigo-night-dither',
    },
    eraArtifacts: ['PC-98 640×400 16 色硬件限制', '棋盘网点渐变', 'CRT 横向扫描线', '90s 视觉小说 UI 框'],
    promptKit: {
      styleSuffix:
        'PC-98 pixel art aesthetic, 640x400 retro Japanese computer graphics, strict 16-color palette dominated by indigo and violet night tones, all gradients rendered as fine checkerboard dithering, 90s anime girl portrait with detailed dithered hair, neon pink and teal city window lights, 1px pixel outlines, melancholic cyberpunk nostalgia, visual novel composition, crisp hard pixels with no anti-aliasing, subtle CRT scanline feel, no smooth gradients, no modern high-resolution rendering',
      negativePrompt:
        'no smooth gradients, no anti-aliasing, no modern anime rendering, no 3D, no photorealism, no bright daylight, no more than sixteen colors, no blur, no clean vector art, no text, no watermark',
      paletteLine:
        'Palette: indigo night #1A1033, dark violet #3D2E66, misty violet #7A5EA8, neon pink #E86AA0, teal glow #5ED2C8, pale skin #F2E9D8',
      bannedWords: ['smooth gradients', 'anti-aliasing', 'modern anime', '3d', 'daylight', 'blur'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1A1033',
        '--primary': '#F2E9D8',
        '--secondary': '#3D2E66',
        '--accent': '#E86AA0',
        '--accent-2': '#5ED2C8',
      },
      grainOverlayOpacity: 0,
      halftone: true,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '忧郁而怀旧，像平成前夜一台旧电脑里的紫色梦',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'melancholic cyberpunk nostalgia, embroidered dither texture, quiet night interiority',
    },
    temperature: {
      axis: 'cool',
      register: 'indigo-night-cool',
      kelvinHint: '',
      promptWords: 'indigo violet night dominance pierced by neon pink and teal window lights',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'phosphor pixel grid on curved glass',
      imperfection: 'checkerboard dither weave, subtle CRT scanlines',
      promptWords: 'fine checkerboard dithering, crisp hard pixels, CRT scanline feel',
    },
    referenceAnchors: [
      { term: 'PC-98 visual novel graphics', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出 90s 动漫少女立绘与对话框 UI；非人物主体先声明主体，UI 框可保留为风格部件或声明 no dialogue box' },
      { term: '90s Japanese city pop night aesthetics', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '可能追加街道霓虹招牌日文字，需配合 no readable text 由渲染层叠字' },
    ],
    lightingScript: {
      keySource: 'self-lit windows and neon signs',
      direction: 'emissive points across the night city',
      quality: 'flat',
      fillAndShadow: 'dark areas step down in violet blocks, glow falloff as dither density',
      rim: 'dithered halo around neon lights',
      atmosphere: 'still indigo night air',
      contrastRatio: 'high neon-on-indigo, stepped not smooth',
      promptLine: 'neon window emissives in an indigo night, glow rendered as dither density falloff, no real lighting',
    },
    feelLexicon: [
      { feel: '紫夜忧郁', channel: 'color', promptPhrase: 'indigo and violet night tones flooding the frame', avoidWords: ['daylight', 'warm sunshine'] },
      { feel: '刺绣渐变', channel: 'surface', promptPhrase: 'gradients woven from fine checkerboard dithering', avoidWords: ['smooth gradients', 'airbrush'] },
      { feel: '霓虹孤独', channel: 'light', promptPhrase: 'neon pink and teal window lights in a dark quiet city', avoidWords: ['bright cheerful', 'even lighting'] },
    ],
    negativeDiscipline: [
      { avoid: 'smooth gradients', insteadSay: 'all transitions as fine checkerboard dithering', severity: 'hard' },
      { avoid: 'more than sixteen colors', insteadSay: 'strict 16-color hardware palette dominated by violets', severity: 'hard' },
      { avoid: 'modern high-resolution anime rendering', insteadSay: '640x400 crisp hard pixels with 1px outlines', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：靛夜紫 #1A1033 主域、16 色硬限、棋盘网点渐变、1px 轮廓、霓虹粉/青唯二亮色。同章节同批生成并冻结 model/size/quality；立绘发型服装首图定型后逐字复述；修改时声明 keep 16-color dither grammar and indigo night, change only the scene。',
    design: `# DESIGN：紫夜网点像素（gd-pc98-dither-anime）v1.0

## 一、风格宣言与定位

- 第一眼感觉：靛紫色的像素夜景里，动漫少女的头发用细密网点织出渐变，霓虹窗光像刺绣。
- 来源考证：NEC PC-9801 平台（1982-1997）日本美少女游戏与视觉小说美术：640×400 分辨率下 16 色（4096 色池）硬件限制，催生标志性的网点抖动渐变 + 动漫人物 + 靛紫夜色，2020s 在 tumblr/X 掀起考古复兴。
- 一句话 DNA：靛紫 16 色板 + 棋盘网点渐变 + 90s 动漫立绘。
- 温度性格：冷；忧郁、赛博怀旧、平成前夜。
- 适用：日本计算机史、显示技术原理（色深与抖动）、亚文化考古、城市夜经济、信息压缩；不适用：白昼明亮、现代高清渲染题材。
- 与库内近邻差异：st-pixel-terminal 是终端 UI + 梗图节奏、pm-pixel-art 是 PICO-8 明快 8-bit；本条是 PC-98 网点抖动 + 动漫立绘 + 紫夜情绪，来源硬件与情绪皆异。

## 二、复刻钥匙（身份证三把）

- ① 靛紫 16 色板 + 一切渐变皆棋盘/网格抖动图案。
- ② 90s 动漫人物像素画法：大眼、尖下巴、90s 发型，网点织发丝渐变。
- ③ 霓虹粉/青的夜景自发光——唯二亮色像刺绣缀在紫夜上。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #1A1033 | 靛夜紫 |
| 主色 | #F2E9D8 | 苍白肤色 |
| 次色 | #3D2E66 | 暗紫中景 |
| 强调一 | #E86AA0 | 霓虹粉 |
| 强调二 | #5ED2C8 | 青绿光 |

- 色彩规律：#7A5EA8 雾紫做过渡；16 色硬限制、紫色系占半壁；粉与青是唯二霓虹亮色。

## 四、光线模型

- 光照模型：夜景自发光窗与霓虹；一切光晕由抖动密度渐变表达。
- 阴影规则：暗部整块换深紫色阶；无真实光照。
- 调色风格名：indigo-night-dither。

## 五、质感与瑕疵参数

- 主纹理：棋盘/网格抖动渐变（3 档，处处皆网点）。
- 次纹理：可选 CRT 横向扫描线（1 档）。
- 颗粒等级：0（prompt 词：crisp hard pixels, dithered gradients only）；边缘品质：1px 像素轮廓；做旧等级：PC-98 硬件时代感。

## 六、形状与线条

- 1px 像素轮廓线；动漫人物造型（大眼、尖下巴、90s 发型）。
- 建筑窗格与栅格线构成几何夜景。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：16-color PC-98 pixel graphics with dense checkerboard dithering and CRT scanline feel
- 表面处理：硬像素平面，网点即渐变。

## 八、构图版式

- 视觉小说式半身立绘 + 背景；或城市夜景平视街道。
- 文字框/UI 元素可入画成为风格部件。

## 九、字体图文

- 标题：思源黑体 Regular（90s 日系游戏字幕气质，可配 Fusion Pixel）；正文：思源黑体 / Sarasa Mono SC。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "PC-98 pixel art aesthetic, 640x400 retro Japanese computer graphics, strict 16-color palette dominated by indigo and violet night tones, all gradients rendered as fine checkerboard dithering, 90s anime girl portrait with detailed dithered hair, neon pink and teal city window lights, 1px pixel outlines, melancholic cyberpunk nostalgia, visual novel composition, crisp hard pixels with no anti-aliasing, subtle CRT scanline feel, no smooth gradients, no modern high-resolution rendering"
- 负面短语："no smooth gradients, no anti-aliasing, no modern anime rendering, no 3D, no photorealism, no bright daylight, no more than sixteen colors, no blur, no clean vector art, no text, no watermark"
- 色板行："Palette: indigo night #1A1033, dark violet #3D2E66, misty violet #7A5EA8, neon pink #E86AA0, teal glow #5ED2C8, pale skin #F2E9D8"
- 冲突禁词：smooth gradients / anti-aliasing / modern anime / 3d / daylight / blur。

## 十一、动效倾向

- 能量档位：calm；缓动人格：视觉小说派——steps(2-4) 硬阶换帧，立绘平移缓慢。
- 入场：ent-mask-reveal（扫描线逐行显影）、ent-slide-fade（立绘平移）；转场：trn-hard-cut 翻页 + trn-flash-cut 霓虹反转一帧。
- 动效禁忌：平滑透明度渐变、亚像素移动、现代缓动曲线的顺滑感。

## 十二、禁止项与验收清单

- 禁止：平滑渐变／超出 16 色／现代高清动漫渲染／白昼明亮场景。
- [ ] 1. 一切渐变为棋盘/网格抖动图案。
- [ ] 2. 全画 ≤16 色，紫色系占半壁。
- [ ] 3. 霓虹亮色只有粉与青两种。
- [ ] 4. 人物为 90s 动漫像素画法。
- [ ] 5. 永远的夜景，无白昼场景。
`,
    builtIn: true,
  },
  {
    id: 'gd-haunted-ps1-lofi',
    name: '战栗低保真',
    nameEn: 'Haunted PS1 Lo-fi 3D',
    category: '游戏美术',
    description:
      '低多边形走廊在浓雾里若隐若现，墙面贴图微微扭曲游移，一切像信号不良的噩梦录像。仿射贴图扭曲、顶点抖动、距离雾与 VHS 噪声——硬件缺陷升华为冷调的不安美学。',
    suitableFor: '恐惧心理学与恐怖谷、记忆失真、渲染管线史、都市传说与集体记忆、信号与噪声',
    palette: {
      bg: '#101418',
      primary: '#C8CCD0',
      secondary: '#39434D',
      accent: ['#8C6D4F', '#B03A2E'],
    },
    fonts: { display: '思源黑体 Regular（低清系统字气质，可配 Fusion Pixel）', body: '思源黑体 / Sarasa Mono SC' },
    mood: ['不安', '诡异', '模拟噪声怀旧', '冷'],
    forbidden: [
      '禁止现代光照与高模平滑（缺陷即美学）',
      '禁止取消雾（雾是空间与恐惧的边界）',
      '禁止高饱和明快色',
      '禁止血腥直给（不安感靠氛围不靠猎奇）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '监控巡游派：linear 匀速推进如第一人称踱步，顶点抖动高频微颤常驻',
      entranceStyle: '模糊聚焦（ent-blur-focus）雾中浮现 + 硬帧显影（ent-impact-frame）监控画面切入',
      transitionStyle: '硬切（trn-hard-cut）监控机位切换 + 闪帧切（trn-flash-cut）信号丢失黑帧',
      notes: 'VHS 噪声与扫描线常驻罩层；贴图游移与顶点抖动是氛围本体不做修正；雾在 10-20 米处吞掉世界；4:3 画幅更正宗',
    },
    mediumClaim: 'low-poly PS1-era 3D rendering with affine texture warping, vertex jitter and heavy distance fog',
    texture: {
      heroTexture: '64×64 低清仿射扭曲贴图（low-res warped textures）',
      secondary: ['顶点抖动游移（vertex jitter）', 'VHS 隔行噪声与 CRT 感'],
      grainLevel: 2,
      grainPromptWord: 'VHS interlace noise, low-fi texture warp',
      edgeQuality: '低模硬边多边形棱角，无平滑',
      agingLevel: '1990s PlayStation 时代渲染 + VHS 录像做旧',
    },
    lighting: {
      model: '顶点着色的粗糙明暗 + 距离雾；光源是贴图画上去的昏黄灯，无实时阴影',
      shadow: '无实时阴影；暗部溶进雾色',
      gradeName: 'vertex-lit-gloom',
    },
    eraArtifacts: ['仿射贴图扭曲游移', '顶点抖动（无亚像素精度）', '浓距离雾裁剪', 'VHS 隔行噪声与 4:3 画幅'],
    promptKit: {
      styleSuffix:
        'haunted PS1 low-fidelity 3D aesthetic, low-poly hard-edged geometry with visible vertex jitter, warped affine low-resolution textures, heavy distance fog swallowing a dim corridor, vertex-lit gloom with one baked yellowish lamp, muted sickly green and gray palette with a single red warning accent, retro 4:3 survival-horror framing, subtle VHS interlace noise and CRT feel, unsettling liminal dread, 1990s PlayStation era rendering, no smooth shading, no modern lighting, no high-poly detail',
      negativePrompt:
        'no high-poly models, no smooth modern lighting, no ray tracing, no clean sharp textures, no bright cheerful colors, no anti-aliasing, no photorealism, no cartoon style, no gore, no text, no watermark',
      paletteLine:
        'Palette: night fog black #101418, fog gray-teal #39434D, sickly green #6B7A6E, dim lamp ochre #8C6D4F, warning red #B03A2E, pallid white #C8CCD0',
      bannedWords: ['high-poly', 'ray tracing', 'clean textures', 'cheerful', 'anti-aliasing', 'gore'],
    },
    rendering: {
      cssVars: {
        '--bg': '#101418',
        '--primary': '#C8CCD0',
        '--secondary': '#39434D',
        '--accent': '#8C6D4F',
        '--accent-2': '#B03A2E',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '不安而诡异，像深夜信号不良的一段噩梦监控录像',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'unsettling liminal dread, degraded signal unease, claustrophobic fog boundary',
    },
    temperature: {
      axis: 'cool',
      register: 'fog-dread-cool',
      kelvinHint: 'one dim yellowish baked lamp',
      promptWords: 'cold gray-teal gloom around a sickly ochre lamp glow',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'warped low-res texture skin',
      imperfection: 'affine texture warping, vertex jitter, VHS interlace noise',
      promptWords: 'low-res warped textures, vertex jitter, VHS noise overlay',
    },
    referenceAnchors: [
      { term: 'PS1 survival horror rendering', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出走廊、监控与保安室母题及 4:3 画幅；明确主体可避免默认走向废弃医院' },
      { term: 'analog horror VHS tapes', type: 'genre', strength: 'secondary', legality: 'safe', contentLeak: '可能追加时间码与警告字幕卡，需声明 no readable text 由渲染层叠字' },
    ],
    lightingScript: {
      keySource: 'baked yellowish lamp painted into textures',
      direction: 'local pools, no global light',
      quality: 'hard',
      fillAndShadow: 'vertex-lit coarse shading, no real-time shadows, darks dissolve into fog',
      rim: 'none',
      atmosphere: 'heavy distance fog swallowing the world at 10-20 meters',
      contrastRatio: 'murky low contrast with one red warning accent',
      promptLine: 'vertex-lit gloom with one baked lamp, heavy distance fog, no real-time shadows, VHS noise',
    },
    feelLexicon: [
      { feel: '阈限恐惧', channel: 'composition', promptPhrase: 'a dim empty corridor half-swallowed by distance fog', avoidWords: ['open daylight', 'crowds'] },
      { feel: '信号衰败', channel: 'surface', promptPhrase: 'warped affine textures drifting with vertex jitter under VHS interlace noise', avoidWords: ['clean sharp textures'] },
      { feel: '克制警报', channel: 'color', promptPhrase: 'one single red warning accent inside the sickly green-gray murk', avoidWords: ['gore', 'bright colors'] },
    ],
    negativeDiscipline: [
      { avoid: 'modern smooth lighting', insteadSay: 'coarse vertex-lit shading with baked lamps only', severity: 'hard' },
      { avoid: 'removing the fog', insteadSay: 'heavy distance fog as the boundary of fear', severity: 'hard' },
      { avoid: 'explicit gore', insteadSay: 'atmospheric dread through emptiness and signal decay', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：夜雾黑 #101418、低模硬边+仿射扭曲、10-20 米距离雾、VHS 噪声罩层、唯一警报红。同章节同批生成并冻结 model/size/quality；4:3 画幅全片统一；修改时声明 keep PS1 defect grammar and fog distance, change only the location。',
    design: `# DESIGN：战栗低保真（gd-haunted-ps1-lofi）v1.0

## 一、风格宣言与定位

- 第一眼感觉：低多边形走廊在浓雾里若隐若现，墙面贴图微微扭曲游移，一切像信号不良的噩梦录像。
- 来源考证：初代 PlayStation（1994-2000）硬件缺陷——顶点抖动（无亚像素精度）、仿射贴图扭曲、低分辨率贴图与近距离雾裁剪——被 2019 年起的 Haunted PS1 Demo Disc 独立游戏运动升华为惊悚美学，2026 仍统治独立恐怖圈（《Paratopic》《Sorry We're Closed》等）。
- 一句话 DNA：低模硬边 + 贴图扭曲 + 顶点抖动 + 浓距离雾的缺陷美学。
- 温度性格：冷；不安、诡异、模拟噪声的怀旧恐惧。
- 适用：恐惧心理学与恐怖谷、记忆失真、渲染管线史、都市传说与集体记忆、信号与噪声；不适用：明快儿童向、洁净产品感题材。
- 与库内近邻差异：库内像素条目皆为 2D；本条是 3D 多边形渲染缺陷美学（贴图扭曲/顶点抖动/距离雾），维度与情绪均无重叠。

## 二、复刻钥匙（身份证三把）

- ① 低模硬边 + 仿射贴图扭曲 + 顶点抖动游移。
- ② 浓距离雾（10-20 米吞掉世界）+ 昏黄单灯。
- ③ VHS/CRT 噪声罩染与 4:3 画幅。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #101418 | 夜雾黑 |
| 主色 | #C8CCD0 | 惨白 |
| 次色 | #39434D | 雾青灰 |
| 强调一 | #8C6D4F | 昏黄灯 |
| 强调二 | #B03A2E | 警示红（危险信号专用） |

- 色彩规律：#6B7A6E 病绿做中间调；低饱和阴沉色域 + 一处昏黄光源；雾色即背景色，远处物体溶进雾里。

## 四、光线模型

- 光照模型：顶点着色的粗糙明暗 + 距离雾；光源是贴图画上去的昏黄灯。
- 阴影规则：无实时阴影；暗部溶进雾色。
- 调色风格名：vertex-lit-gloom。

## 五、质感与瑕疵参数

- 主纹理：64×64 低清仿射扭曲贴图（3 档）。
- 次纹理：顶点抖动（2 档）、VHS 隔行噪声（2 档）。
- 颗粒等级：2（prompt 词：VHS interlace noise, low-fi texture warp）；边缘品质：低模硬边棱角；做旧等级：90s PS 时代 + VHS 录像感。

## 六、形状与线条

- 无描边低模硬边多边形（面数刻意少、轮廓有棱角）。
- 贴图低清且仿射扭曲；模型顶点轻微抖动游移。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：low-poly PS1-era 3D rendering with affine texture warping, vertex jitter and heavy distance fog
- 表面处理：低清贴图面，缺陷即质感。

## 八、构图版式

- 第一人称走廊一点透视；或固定机位监控视角。
- 雾在 10-20 米处吞掉世界；画面 4:3 更正宗。

## 九、字体图文

- 标题：思源黑体 Regular（低清系统字气质）；正文：思源黑体 / Sarasa Mono SC。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "haunted PS1 low-fidelity 3D aesthetic, low-poly hard-edged geometry with visible vertex jitter, warped affine low-resolution textures, heavy distance fog swallowing a dim corridor, vertex-lit gloom with one baked yellowish lamp, muted sickly green and gray palette with a single red warning accent, retro 4:3 survival-horror framing, subtle VHS interlace noise and CRT feel, unsettling liminal dread, 1990s PlayStation era rendering, no smooth shading, no modern lighting, no high-poly detail"
- 负面短语："no high-poly models, no smooth modern lighting, no ray tracing, no clean sharp textures, no bright cheerful colors, no anti-aliasing, no photorealism, no cartoon style, no gore, no text, no watermark"
- 色板行："Palette: night fog black #101418, fog gray-teal #39434D, sickly green #6B7A6E, dim lamp ochre #8C6D4F, warning red #B03A2E, pallid white #C8CCD0"
- 冲突禁词：high-poly / ray tracing / clean textures / cheerful / anti-aliasing / gore。

## 十一、动效倾向

- 能量档位：calm；缓动人格：监控巡游派——linear 匀速推进如第一人称踱步，顶点抖动高频微颤常驻。
- 入场：ent-blur-focus（雾中浮现）、ent-impact-frame（监控切入）；转场：trn-hard-cut 机位切换 + trn-flash-cut 信号丢失黑帧。
- 动效禁忌：顺滑现代缓动、稳定无抖动的画面、明快节奏。

## 十二、禁止项与验收清单

- 禁止：现代光照与高模平滑／取消雾／高饱和明快色／血腥直给。
- [ ] 1. 贴图有仿射扭曲游移感。
- [ ] 2. 浓距离雾存在且吞掉远景。
- [ ] 3. 低模硬边棱角可见，无平滑法线。
- [ ] 4. 红色只做危险信号，全域低饱和。
- [ ] 5. VHS/CRT 噪声罩染在场。
`,
    builtIn: true,
  },
  {
    id: 'gd-voxel-diorama',
    name: '体素方块盆景',
    nameEn: 'Voxel Diorama',
    category: '游戏美术',
    description:
      '一块悬浮的方块小岛——树、房、瀑布全由小立方体像积木般堆出，边缘阶梯状。等大立方体网格军规、一材质一纯色、柔和全局光配缝隙 AO。治愈、玩具感，让人想收藏的暖调微缩世界。',
    suitableFor: '地质分层与剖面、城市与建筑结构、生态系统盆景化、数据的体积表达、程序生成原理',
    palette: {
      bg: '#F2EFE8',
      primary: '#7FBF6B',
      secondary: '#B98A5A',
      accent: ['#E8674F', '#5FA8D9'],
    },
    fonts: { display: '思源黑体 Medium（圆润玩具感）', body: '思源黑体 / MiSans' },
    mood: ['治愈', '玩具感', '收藏欲', '暖'],
    forbidden: [
      '禁止方块脱离网格旋转或出现半格',
      '禁止曲面平滑化（曲线必须阶梯逼近）',
      '禁止贴图细节（一材质一纯色）',
      '禁止阴暗恐怖调',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '积木搭建派：back.out 轻弹落块，逐块堆叠节奏，整格位移无滑动',
      entranceStyle: '弹性放大（ent-pop-scale）方块逐个弹出 + 自下升起（ent-rise）岛屿整体浮起',
      transitionStyle: '缩放穿越（trn-zoom-through）盆景间跳转 + 图形匹配（trn-graphic-match）方块结构对位',
      notes: '搭建感是招牌：cho-stagger-list 方块错峰落位；悬浮岛 amb-float-drift 极缓漂浮；水块瀑布 4-8 帧循环',
    },
    mediumClaim: 'voxel art diorama rendering with uniform cube grid, matte blocks and soft ambient occlusion',
    texture: {
      heroTexture: '等大哑光纯色方块（matte voxel blocks，无贴图）',
      secondary: ['方块缝隙柔和 AO'],
      grainLevel: 0,
      grainPromptWord: 'clean matte cubes, no texture maps',
      edgeQuality: '立方体阶梯边缘，网格严格对齐',
      agingLevel: 'none（崭新玩具）',
    },
    lighting: {
      model: '柔和全局光 + 方块间 AO 阴影；单一暖阳方向投影，渲染感干净如产品图',
      shadow: '暖阳单向清晰投影 + 缝隙 AO',
      gradeName: 'soft-gi-toy',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'voxel art diorama in the style of MagicaVoxel and Crossy Road, a floating island scene built entirely from uniform small cubes, stepped blocky edges on trees, houses and waterfalls, matte toy-like colors with one solid color per material, soft global illumination with gentle ambient occlusion between blocks, warm sunlight casting clean shadows, vertical cutaway edge revealing soil layers, 45-degree isometric view, cozy collectible miniature mood, crisp cube grid alignment, clean studio background, no textures, no photorealism',
      negativePrompt:
        'no smooth curved surfaces, no texture maps, no photorealism, no half-size or rotated cubes off the grid, no dark horror mood, no motion blur, no realistic materials, no clutter, no low-resolution pixelation, no text, no watermark',
      paletteLine:
        'Palette: warm studio #F2EFE8, grass green #7FBF6B, soil brown #B98A5A, roof red #E8674F, water blue #5FA8D9, lamp yellow #F5D76B',
      bannedWords: ['smooth curves', 'texture maps', 'photorealistic', 'rotated cubes', 'horror', 'motion blur'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2EFE8',
        '--primary': '#7FBF6B',
        '--secondary': '#B98A5A',
        '--accent': '#E8674F',
        '--accent-2': '#5FA8D9',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '治愈而可爱，像一块想捧回家的积木悬浮小岛',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'contemporary',
      edgeFeel: 'balanced',
      promptWords: 'cozy collectible charm, toy-like miniature scale, orderly cube playfulness',
    },
    temperature: {
      axis: 'warm',
      register: 'toy-studio-warm',
      kelvinHint: 'warm afternoon sun',
      promptWords: 'warm sunlit toy colors on a clean bright studio ground',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'smooth matte plastic blocks',
      imperfection: 'none: pristine new-toy finish',
      promptWords: 'clean matte cubes, one solid color per material',
    },
    referenceAnchors: [
      { term: 'MagicaVoxel renders', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会带出悬浮岛与土层剖面母题，非岛屿主体需声明底座形式' },
      { term: 'Crossy Road voxel style', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: 'Crossy Road 锚会带出马路、小鸡与车流元素，非游戏主体删除此锚' },
    ],
    lightingScript: {
      keySource: 'single warm sun',
      direction: 'high side 45 degrees',
      quality: 'soft',
      fillAndShadow: 'soft global illumination fill, gentle AO in cube seams, one clean shadow direction',
      rim: 'none',
      atmosphere: 'clean studio air',
      contrastRatio: 'gentle 3:1 product-shot clarity',
      promptLine: 'soft global illumination with warm single-direction sun, gentle ambient occlusion between cubes, clean studio light',
    },
    feelLexicon: [
      { feel: '收藏欲', channel: 'composition', promptPhrase: 'a floating diorama island centered like a product shot', avoidWords: ['sprawling scene', 'clutter'] },
      { feel: '积木秩序', channel: 'surface', promptPhrase: 'uniform cubes locked to the grid with stepped blocky edges', avoidWords: ['smooth curves', 'rotated cubes'] },
      { feel: '剖面惊喜', channel: 'composition', promptPhrase: 'vertical cutaway edge revealing neat soil and rock layers', avoidWords: ['solid opaque base'] },
    ],
    negativeDiscipline: [
      { avoid: 'smooth curved surfaces', insteadSay: 'curves approximated by stepped cube stacks', severity: 'hard' },
      { avoid: 'texture maps', insteadSay: 'one flat matte color per material', severity: 'hard' },
      { avoid: 'off-grid rotated cubes', insteadSay: 'every cube aligned to the uniform grid', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：暖棚底 #F2EFE8、等大立方网格、一材质一纯色、45° 等轴视角、缝隙 AO+单向暖阳。同系列同批生成并冻结 model/size/quality；岛屿轮廓首图定型后描述沿用；修改时声明 keep cube grid and toy palette, change only the diorama content。',
    design: `# DESIGN：体素方块盆景（gd-voxel-diorama）v1.0

## 一、风格宣言与定位

- 第一眼感觉：一块悬浮的方块小岛——树、房、瀑布全由小立方体像积木般堆出，边缘阶梯状。
- 来源考证：voxel（体积像素）美术以 ephtracy 的免费工具 MagicaVoxel（2013-）为圣典，Hipster Whale《Crossy Road》（2014）使其大众化：一切物体由等大立方体堆叠，配柔和全局光渲染成悬浮小盆景。
- 一句话 DNA：等大立方体网格 + 一材质一纯色 + 悬浮盆景剖面构图。
- 温度性格：暖；治愈、玩具感、收藏欲。
- 适用：地质分层与剖面、城市与建筑结构、生态系统盆景化、数据的体积表达、程序生成原理；不适用：阴暗惊悚、需要曲面精度的题材。
- 与库内近邻差异：pm-brick-built 是乐高砖（圆钉、拼装咬合逻辑）；本条是纯立方栅格无钉无拼装件，几何语法不同。

## 二、复刻钥匙（身份证三把）

- ① 等大立方体网格军规：无半格、无脱网格旋转，曲线由方块阶梯逼近。
- ② 一材质一纯色 + 同材质 2-3 阶明度块做体积。
- ③ 悬浮盆景 + 地台垂直切开露出土层剖面。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F2EFE8 | 浅暖棚拍背景 |
| 主色 | #7FBF6B | 草块绿 |
| 次色 | #B98A5A | 土块棕 |
| 强调一 | #E8674F | 屋顶红 |
| 强调二 | #5FA8D9 | 水块蓝 |

- 色彩规律：#F5D76B 灯光黄做点缀；明快中饱和的玩具色；每种材质一个纯色（草/土/水/木）。

## 四、光线模型

- 光照模型：柔和全局光 + 方块间 AO 阴影；渲染感干净如产品图。
- 阴影规则：单一暖阳方向投影 + 缝隙 AO。
- 调色风格名：soft-gi-toy。

## 五、质感与瑕疵参数

- 主纹理：等大哑光纯色方块（材质 0 档）。
- 次纹理：缝隙柔和 AO（2 档）。
- 颗粒等级：0（prompt 词：clean matte cubes, no texture maps）；边缘品质：立方体阶梯边缘；做旧等级：无。

## 六、形状与线条

- 无线条；一切轮廓是立方体阶梯边缘。
- 斜面与圆形都由方块阶梯逼近；网格严格对齐无半格。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：voxel art diorama rendering with uniform cube grid, matte blocks and soft ambient occlusion
- 表面处理：哑光玩具面，禁写实材质。

## 八、构图版式

- 45° 俯视或等轴测悬浮孤岛；一屏一个主题盆景。
- 地台边缘垂直切开露出土层剖面。

## 九、字体图文

- 标题：思源黑体 Medium（圆润玩具感）；正文：思源黑体 / MiSans。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "voxel art diorama in the style of MagicaVoxel and Crossy Road, a floating island scene built entirely from uniform small cubes, stepped blocky edges on trees, houses and waterfalls, matte toy-like colors with one solid color per material, soft global illumination with gentle ambient occlusion between blocks, warm sunlight casting clean shadows, vertical cutaway edge revealing soil layers, 45-degree isometric view, cozy collectible miniature mood, crisp cube grid alignment, clean studio background, no textures, no photorealism"
- 负面短语："no smooth curved surfaces, no texture maps, no photorealism, no half-size or rotated cubes off the grid, no dark horror mood, no motion blur, no realistic materials, no clutter, no low-resolution pixelation, no text, no watermark"
- 色板行："Palette: warm studio #F2EFE8, grass green #7FBF6B, soil brown #B98A5A, roof red #E8674F, water blue #5FA8D9, lamp yellow #F5D76B"
- 冲突禁词：smooth curves / texture maps / photorealistic / rotated cubes / horror / motion blur。

## 十一、动效倾向

- 能量档位：medium；缓动人格：积木搭建派——back.out 轻弹落块，逐块堆叠节奏。
- 入场：ent-pop-scale（方块逐个弹出）、ent-rise（岛屿浮起）；转场：trn-zoom-through 盆景跳转 + trn-graphic-match 结构对位。
- 动效禁忌：曲线形变、脱网格旋转、模糊运动。

## 十二、禁止项与验收清单

- 禁止：方块脱离网格或半格／曲面平滑化／贴图细节／阴暗恐怖调。
- [ ] 1. 一切物体由等大立方体构成，网格对齐。
- [ ] 2. 每种材质一个纯色，同材质 2-3 阶明度。
- [ ] 3. 曲面全部为阶梯逼近。
- [ ] 4. 缝隙 AO 与暖阳投影在场。
- [ ] 5. 悬浮盆景构图 + 剖面土层可见。
`,
    builtIn: true,
  },
  {
    id: 'gd-ascii-ansi-matrix',
    name: '字符矩阵艺术',
    nameEn: 'ASCII & ANSI Character Art',
    category: '数字艺术',
    description:
      '黑底终端上，成千的字母、斜杠与方块字符排成一幅会发光的图——退后一步是画，凑近全是字。等宽字符网格、密度亮度阶梯、磷光绿辉光。极客、克制，机器诗意的冷调元老数字艺术。',
    suitableFor: '计算机与网络史、字符编码与信息论、算法可视化、黑客文化、极简数据图',
    palette: {
      bg: '#0C0C0C',
      primary: '#33FF33',
      secondary: '#B8B8B8',
      accent: ['#FFB000', '#3B78FF'],
    },
    fonts: { display: 'Sarasa Mono SC / 思源等宽（终端等宽字体）', body: 'Sarasa Mono SC / 思源黑体' },
    mood: ['极客', '克制', '机器诗意', '冷'],
    forbidden: [
      '禁止字符脱离等宽网格',
      '禁止用位图图形「补细节」（一切必须是字符）',
      '禁止彩虹渐变（单色或 ANSI 16 色军规）',
      '禁止字符随机噪声无结构',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '终端打印派：steps() 逐字符跳变，光标闪烁节拍，无平滑插值',
      entranceStyle: '文字级联（ent-text-cascade）逐行打印 + 遮罩揭示（ent-mask-reveal）字符密度扫描成像',
      transitionStyle: '硬切（trn-hard-cut）清屏重绘 + 数据交接（trn-data-handoff）字符流重组成新图',
      notes: '招牌事件=字符雨/字符密度渐变成像；光标呼吸 amb-glow-pulse 按帧闪；一切运动是字符网格上的离散跳变',
    },
    mediumClaim: 'monospaced glyph grid artwork with phosphor glow and CRT scanline overlay',
    texture: {
      heroTexture: '等宽字符网格（图像由字形本身构成）',
      secondary: ['CRT 扫描线（2 档）', '磷光辉光包裹亮字符'],
      grainLevel: 0,
      grainPromptWord: 'crisp fixed-width glyphs, no bitmap noise',
      edgeQuality: '字符字形边缘，网格感永远可见',
      agingLevel: '1990s BBS 场景与终端时代感',
    },
    lighting: {
      model: '字符亮度阶梯即光——密字符暗、疏字符亮或反之；可选磷光辉光包裹亮字符',
      shadow: '无阴影概念；暗=字符稀疏或点字符',
      gradeName: 'phosphor-terminal',
    },
    eraArtifacts: ['CP437 方块与斜线字符词汇', 'CRT 扫描线与屏幕弧度', '磷光绿/琥珀单色屏', '1990s BBS ANSI 场景'],
    promptKit: {
      styleSuffix:
        'ASCII and ANSI art on a black terminal screen, a large detailed picture built entirely from monospaced glyphs, brightness expressed by character density from dots to solid block characters, phosphor green monochrome palette with soft glow, CP437 shading blocks and slash line work, visible letter grid texture, subtle CRT scanlines and screen curvature, 1990s BBS art scene aesthetic, geeky machine poetry mood, crisp fixed-width alignment, no smooth curves, no bitmap graphics, no photorealism',
      negativePrompt:
        'no bitmap graphics, no smooth vector curves, no photorealism, no proportional fonts, no random glyph noise without structure, no rainbow gradients, no blur, no 3D render, no handwriting, no watermark',
      paletteLine:
        'Palette: terminal black #0C0C0C, phosphor green #33FF33, bright gray #B8B8B8, amber #FFB000, ANSI blue #3B78FF',
      bannedWords: ['bitmap graphics', 'smooth curves', 'proportional fonts', 'rainbow', 'blur', 'handwriting'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0C0C0C',
        '--primary': '#33FF33',
        '--secondary': '#B8B8B8',
        '--accent': '#FFB000',
        '--accent-2': '#3B78FF',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '极客而克制，像一台老终端在黑屏上用字母作画',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'sharp',
      promptWords: 'geeky machine poetry, disciplined glyph order, near-far double reading',
    },
    temperature: {
      axis: 'cool',
      register: 'phosphor-terminal-cool',
      kelvinHint: '',
      promptWords: 'black terminal void lit by phosphor green glyph glow',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'curved CRT glass over glyph grid',
      imperfection: 'subtle scanlines and screen curvature',
      promptWords: 'crisp fixed-width glyphs, subtle CRT scanline overlay',
    },
    referenceAnchors: [
      { term: '1990s BBS ANSI art scene', type: 'era', strength: 'primary', legality: 'safe', contentLeak: '会带出 BBS 登录画面排版与签名区块，纯图像主体需声明 single full-frame picture' },
      { term: 'green phosphor terminal display', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能追加命令行提示符与光标，需要时保留为风格部件' },
    ],
    lightingScript: {
      keySource: 'self-luminous phosphor glyphs',
      direction: 'emission from every character',
      quality: 'hard',
      fillAndShadow: 'darkness equals sparse dots, brightness equals solid blocks',
      rim: 'soft phosphor bloom around bright glyphs',
      atmosphere: 'black void behind the glass',
      contrastRatio: 'high glyph-on-black, stepped by density',
      promptLine: 'self-glowing phosphor glyphs on black, brightness as character density steps, soft glow on bright blocks',
    },
    feelLexicon: [
      { feel: '双重阅读', channel: 'composition', promptPhrase: 'a picture that resolves into individual letters up close', avoidWords: ['bitmap detail', 'photographic'] },
      { feel: '机器诗意', channel: 'surface', promptPhrase: 'CP437 shading blocks and slash line work in strict grid', avoidWords: ['handwriting', 'organic strokes'] },
      { feel: '终端冷静', channel: 'color', promptPhrase: 'phosphor green monochrome with optional amber accent', avoidWords: ['rainbow gradients', 'pastel'] },
    ],
    negativeDiscipline: [
      { avoid: 'bitmap graphics patches', insteadSay: 'every detail built from monospaced glyphs', severity: 'hard' },
      { avoid: 'proportional fonts', insteadSay: 'strict fixed-width character grid', severity: 'hard' },
      { avoid: 'unstructured glyph noise', insteadSay: 'density-ordered characters forming a readable image', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：终端黑 #0C0C0C、磷光绿单色（或 ANSI 16 色）、等宽网格、密度亮度阶梯、CRT 扫描线。同系列同批生成并冻结 model/size/quality；字符词汇表（点/斜杠/方块）全片一致；修改时声明 keep glyph grid and density ramp, change only the depicted subject。',
    design: `# DESIGN：字符矩阵艺术（gd-ascii-ansi-matrix）v1.0

## 一、风格宣言与定位

- 第一眼感觉：黑底终端上，成千的字母、斜杠与方块字符排成一幅会发光的图——退后一步是画，凑近全是字。
- 来源考证：源于 1970s 打印机 ASCII art 与 1980-90s BBS 场景的 ANSI art（CP437 字符集 + 16 色，ACiD/iCE 团体），游戏谱系经《Rogue》《Dwarf Fortress》延续至《Stone Story RPG》，是「字形即像素」的元老数字艺术。
- 一句话 DNA：等宽字符网格 + 密度亮度阶梯 + 磷光单色辉光。
- 温度性格：冷；极客、克制、机器诗意。
- 适用：计算机与网络史、字符编码与信息论、算法可视化（迷宫/元胞自动机）、黑客文化、极简数据图；不适用：需要有机曲线或摄影质感的题材。
- 与库内近邻差异：ch-terminal-meme-rush 是代码编辑器卡片 + 梗图节奏、st-pixel-terminal 是像素图形 + CRT；本条的图像由字符字形本身构成，媒介宣称独此一家。

## 二、复刻钥匙（身份证三把）

- ① 等宽字符网格 + 密度亮度阶梯（.:-=+*#%@ 从暗到亮）。
- ② CP437 方块（░▒▓█）与斜线字符词汇构图。
- ③ 磷光单色（绿或琥珀）+ CRT 扫描线辉光。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #0C0C0C | 终端黑 |
| 主色 | #33FF33 | 磷光绿（最正统单色） |
| 次色 | #B8B8B8 | 亮灰 |
| 强调一 | #FFB000 | 琥珀（备选单色屏） |
| 强调二 | #3B78FF | ANSI 蓝 |

- 色彩规律：黑底 + 荧光前景的终端体系；#F2F2F2 高亮白做峰值；单色最正统，ANSI 16 色为彩色上限。

## 四、光线模型

- 光照模型：字符亮度阶梯即光——密字符暗、疏字符亮或反之。
- 阴影规则：无阴影概念；暗=字符稀疏。
- 调色风格名：phosphor-terminal。

## 五、质感与瑕疵参数

- 主纹理：等宽字符网格。
- 次纹理：CRT 扫描线（2 档）、磷光辉光（1 档）。
- 颗粒等级：0（prompt 词：crisp fixed-width glyphs, no bitmap noise）；边缘品质：字形边缘、网格永远可见；做旧等级：1990s BBS 终端感。

## 六、形状与线条

- 一切图形由等宽字符网格构成；轮廓用斜线字符逼近。
- 实体用 CP437 方块字符填充；图与「真文字」共存互衬。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：monospaced glyph grid artwork with phosphor glow and CRT scanline overlay
- 表面处理：屏幕磷光面，禁位图与手写。

## 八、构图版式

- 全屏字符网格（80×25 或更密）。
- 大图形居中 + 侧栏状态文字。

## 九、字体图文

- 标题与正文：Sarasa Mono SC / 思源等宽（等宽是本体）。
- 图内文字政策：本风格例外——字符即图像；渲染层叠加的说明文字也用等宽字体。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "ASCII and ANSI art on a black terminal screen, a large detailed picture built entirely from monospaced glyphs, brightness expressed by character density from dots to solid block characters, phosphor green monochrome palette with soft glow, CP437 shading blocks and slash line work, visible letter grid texture, subtle CRT scanlines and screen curvature, 1990s BBS art scene aesthetic, geeky machine poetry mood, crisp fixed-width alignment, no smooth curves, no bitmap graphics, no photorealism"
- 负面短语："no bitmap graphics, no smooth vector curves, no photorealism, no proportional fonts, no random glyph noise without structure, no rainbow gradients, no blur, no 3D render, no handwriting, no watermark"
- 色板行："Palette: terminal black #0C0C0C, phosphor green #33FF33, bright gray #B8B8B8, amber #FFB000, ANSI blue #3B78FF"
- 冲突禁词：bitmap graphics / smooth curves / proportional fonts / rainbow / blur / handwriting。

## 十一、动效倾向

- 能量档位：medium；缓动人格：终端打印派——steps() 逐字符跳变，光标闪烁节拍。
- 入场：ent-text-cascade（逐行打印）、ent-mask-reveal（密度扫描成像）；转场：trn-hard-cut 清屏重绘 + trn-data-handoff 字符流重组。
- 动效禁忌：平滑插值、曲线运动、非网格位移。

## 十二、禁止项与验收清单

- 禁止：字符脱离等宽网格／位图补细节／彩虹渐变／无结构随机噪声。
- [ ] 1. 图像完全由等宽字符构成。
- [ ] 2. 亮度由字符密度阶梯表达。
- [ ] 3. 单色磷光或 ANSI 16 色以内。
- [ ] 4. 网格感可见，无比例字体混入。
- [ ] 5. 字符分布有结构，非随机噪声。
`,
    builtIn: true,
  },
  {
    id: 'gd-vaporwave-plaza',
    name: '蒸汽波石膏厅',
    nameEn: 'Vaporwave Plaza',
    category: '数字艺术',
    description:
      '粉青色的虚拟大厅里漂着一尊罗马石膏像、一扇旧电脑窗口和一排棕榈——像商场关门后的梦。棋盘格地面伸向消失点，VHS 褪色罩着一切。慵懒、反讽，中性偏冷的空虚乡愁白日梦。',
    suitableFor: '互联网文化史、消费主义与购物中心考古、记忆与怀旧心理、音乐采样与版权、虚拟空间哲学',
    palette: {
      bg: '#F7A8D8',
      primary: '#FFF7F0',
      secondary: '#7FDBFF',
      accent: ['#B39DDB', '#1B1464'],
    },
    fonts: { display: '思源宋体 Light（古典衬线混片假名装饰感）', body: '思源黑体 Light' },
    mood: ['慵懒', '反讽', '空虚乡愁', '中性偏冷'],
    forbidden: [
      '禁止画成黑夜霓虹城市（那是合成波，蒸汽波是粉青白日梦）',
      '禁止元素透视统一得太「合理」（超现实并置是本体）',
      '禁止省略石膏像/旧 UI/棋盘格三件套中的至少一件',
      '禁止高对比硬光',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '慢录像带派：power1.inOut 拖拍迟滞，元素悬浮微漂，偶发一帧跳帧如磁带卡顿',
      entranceStyle: '方向滑入（ent-slide-fade）旧窗口弹窗式滑入 + 模糊聚焦（ent-blur-focus）VHS 信号显影',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）信号软化过渡 + 硬切（trn-hard-cut）配磁带倒带感',
      notes: '石膏像 amb-float-drift 慵懒悬浮旋转；日落渐变 amb-breathing 极缓；窗口 UI 可作为分镜容器拖动',
    },
    mediumClaim: 'vaporwave digital collage with VHS color bleed, marble statue texture and lo-fi scan softness',
    texture: {
      heroTexture: 'VHS 色渗与信号柔化（VHS chroma bleed）',
      secondary: ['石膏大理石纹', '扫描线（1 档）'],
      grainLevel: 2,
      grainPromptWord: 'VHS color bleed, lo-fi scan softness',
      edgeQuality: '拼贴式并置边缘，元素间无透视统一',
      agingLevel: '2010s 网络考古 + 90s 录像带褪色',
    },
    lighting: {
      model: '无逻辑光源的均匀梦境光 + 日落渐变天空；石膏像受柔和棚光；霓虹字自发光',
      shadow: '无统一投影逻辑；元素漂浮悬置',
      gradeName: 'pastel-dream-fade',
    },
    eraArtifacts: ['VHS 色渗与扫描线', 'Windows 95 旧窗口 UI', '日文片假名装饰字', '棋盘格一点透视地面'],
    promptKit: {
      styleSuffix:
        'vaporwave aesthetic digital collage, a white Roman plaster bust floating in a surreal pastel plaza, pink and teal dreamlike palette with sunset gradient sky, one-point perspective checkerboard floor, palm tree silhouettes, retro computer window and Japanese katakana signage, subtle VHS color bleed and scanline softness, marble texture on statue, lazy ironic mall-at-midnight nostalgia, floating disconnected objects, lo-fi internet art mood, no photorealistic unity, no dark horror',
      negativePrompt:
        'no realistic unified lighting, no gritty texture, no daylight realism, no muted earth tones, no clean corporate minimalism, no horror mood, no high-contrast neon night city, no 3D game HUD, no crowds, no text beyond the katakana signage, no watermark',
      paletteLine:
        'Palette: vapor pink #F7A8D8, pool cyan #7FDBFF, lavender #B39DDB, plaster white #FFF7F0, midnight blue #1B1464',
      bannedWords: ['realistic lighting', 'gritty', 'earth tones', 'corporate minimalism', 'neon night city', 'horror'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7A8D8',
        '--primary': '#FFF7F0',
        '--secondary': '#7FDBFF',
        '--accent': '#B39DDB',
        '--accent-2': '#1B1464',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.1,
    },
    firstImpression: {
      oneLiner: '慵懒而反讽，像商场关门后做的一场粉青白日梦',
      priceFeel: 'playful-cheap',
      noiseFeel: 'balanced',
      timeFeel: 'retrofuture',
      edgeFeel: 'gentle',
      promptWords: 'lazy ironic nostalgia, surreal floating juxtaposition, mall-at-midnight emptiness',
    },
    temperature: {
      axis: 'cool',
      register: 'pastel-daydream-cool',
      kelvinHint: '',
      promptWords: 'vapor pink and pool cyan pastel wash with sunset gradient sky',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'marble plaster over VHS haze',
      imperfection: 'VHS chroma bleed, scanline softness, lo-fi blur',
      promptWords: 'VHS color bleed, marble statue texture, lo-fi scan softness',
    },
    referenceAnchors: [
      { term: 'vaporwave album cover aesthetics', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会自动带出罗马石膏像/棋盘格/棕榈三件套与日文片假名字，是身份证也是渗漏，可保留但需管理入画文字' },
      { term: 'Windows 95 desktop UI', type: 'era', strength: 'secondary', legality: 'caution', contentLeak: 'Win95 锚会带出可读窗口文字与商标图标，需声明 no readable text 并由渲染层叠字' },
    ],
    lightingScript: {
      keySource: 'logic-free dream light, sunset gradient sky',
      direction: 'even from nowhere',
      quality: 'flat',
      fillAndShadow: 'no unified shadow logic, elements float unanchored',
      rim: 'soft studio sheen on the plaster bust',
      atmosphere: 'hazy VHS-filtered air',
      contrastRatio: 'low pastel 2:1',
      promptLine: 'uniform dreamlike light with no shadow logic, sunset gradient glow, soft sheen on marble, VHS haze',
    },
    feelLexicon: [
      { feel: '空虚乡愁', channel: 'combo', promptPhrase: 'a deserted virtual plaza suspended in pastel sunset', avoidWords: ['crowds', 'lively scene'] },
      { feel: '超现实并置', channel: 'composition', promptPhrase: 'floating disconnected objects with no shared perspective', avoidWords: ['unified realistic perspective'] },
      { feel: '录像带褪色', channel: 'surface', promptPhrase: 'VHS chroma bleed and scanline softness over everything', avoidWords: ['crisp sharp image', 'high definition'] },
    ],
    negativeDiscipline: [
      { avoid: 'neon night city', insteadSay: 'pastel pink-teal daydream plaza in eternal sunset', severity: 'hard' },
      { avoid: 'unified rational perspective', insteadSay: 'surreal collage of floating unrelated objects', severity: 'hard' },
      { avoid: 'high-contrast hard light', insteadSay: 'soft logic-free ambient dream light', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：蒸汽粉 #F7A8D8 底、石膏像/旧 UI/棋盘格三件套至少一件、VHS 色渗罩层、日落渐变天。同章节同批生成并冻结 model/size/quality；三件套物件首图定型后沿用；修改时声明 keep pastel VHS dream grammar, change only the floating props。',
    design: `# DESIGN：蒸汽波石膏厅（gd-vaporwave-plaza）v1.0

## 一、风格宣言与定位

- 第一眼感觉：粉青色的虚拟大厅里漂着一尊罗马石膏像、一扇旧电脑窗口和一排棕榈——像商场关门后的梦。
- 来源考证：2010-2012 年网络音乐运动（Macintosh Plus《Floral Shoppe》2011 封面为圣像）衍生的视觉体系：罗马石膏像、棋盘格地面、Windows 95 窗口、棕榈与日式霓虹字的超现实拼贴，是互联网原生美学的开山运动之一。
- 一句话 DNA：粉青双主色 + 石膏像/棋盘格/旧窗口三件套 + VHS 褪色拼贴。
- 温度性格：中性偏冷；慵懒、反讽、空虚的乡愁。
- 适用：互联网文化史、消费主义与购物中心考古、记忆与怀旧心理、音乐采样与版权、虚拟空间哲学；不适用：严肃档案、明快励志题材。
- 与库内近邻差异：neon-synthwave/ds-synthwave-outrun 是黑夜霓虹网格的能量美学；本条正式独立建档：白日粉青、慵懒反讽、古典符号拼贴，气质与符号系统截然相反。

## 二、复刻钥匙（身份证三把）

- ① 粉青双主色 + 日落渐变（粉→紫→蓝）背景。
- ② 石膏像 + 棋盘格 + 旧电脑窗口的符号三件套（至少留一件）。
- ③ VHS 褪色与漂浮拼贴感：元素间无透视统一，比例失真。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F7A8D8 | 蒸汽粉 |
| 主色 | #FFF7F0 | 石膏白（画面锚点） |
| 次色 | #7FDBFF | 泳池青 |
| 强调一 | #B39DDB | 薰衣草紫 |
| 强调二 | #1B1464 | 深夜蓝 |

- 色彩规律：#00B5AD 棋盘绿松做地面；粉/青双主色低对比梦境域；一切饱和度带「褪色 VHS」感。

## 四、光线模型

- 光照模型：无逻辑光源的均匀梦境光 + 日落渐变天空；石膏像受柔和棚光。
- 阴影规则：无统一投影逻辑；元素漂浮悬置。
- 调色风格名：pastel-dream-fade。

## 五、质感与瑕疵参数

- 主纹理：VHS 色渗与信号柔化（2 档）。
- 次纹理：石膏大理石纹（2 档）、扫描线（1 档）。
- 颗粒等级：2（prompt 词：VHS color bleed, lo-fi scan softness）；边缘品质：拼贴并置边缘；做旧等级：90s 录像带褪色。

## 六、形状与线条

- 拼贴式并置（元素之间无透视统一）；棋盘格地面一点透视。
- 石膏像、棕榈、海豚、旧 UI 窗口是核心词汇；日文片假名装饰字。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：vaporwave digital collage with VHS color bleed, marble statue texture and lo-fi scan softness
- 表面处理：录像带信号面 + 大理石雕塑质感并置。

## 八、构图版式

- 舞台式正面构图；棋盘地面向消失点延伸。
- 元素漂浮悬置、比例失真；画面中轴常放石膏像或旧窗口。

## 九、字体图文

- 标题：思源宋体 Light（古典衬线混片假名装饰感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 "no text"，装饰性片假名由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "vaporwave aesthetic digital collage, a white Roman plaster bust floating in a surreal pastel plaza, pink and teal dreamlike palette with sunset gradient sky, one-point perspective checkerboard floor, palm tree silhouettes, retro computer window and Japanese katakana signage, subtle VHS color bleed and scanline softness, marble texture on statue, lazy ironic mall-at-midnight nostalgia, floating disconnected objects, lo-fi internet art mood, no photorealistic unity, no dark horror"
- 负面短语："no realistic unified lighting, no gritty texture, no daylight realism, no muted earth tones, no clean corporate minimalism, no horror mood, no high-contrast neon night city, no 3D game HUD, no crowds, no text beyond the katakana signage, no watermark"
- 色板行："Palette: vapor pink #F7A8D8, pool cyan #7FDBFF, lavender #B39DDB, plaster white #FFF7F0, midnight blue #1B1464"
- 冲突禁词：realistic lighting / gritty / earth tones / corporate minimalism / neon night city / horror。

## 十一、动效倾向

- 能量档位：calm；缓动人格：慢录像带派——power1.inOut 拖拍迟滞，偶发一帧跳帧如磁带卡顿。
- 入场：ent-slide-fade（旧窗口弹窗滑入）、ent-blur-focus（VHS 显影）；转场：trn-defocus-dissolve 信号软化 + trn-hard-cut 磁带倒带。
- 动效禁忌：精准利落的现代 UI 动效、高速剪辑、能量感冲刺。

## 十二、禁止项与验收清单

- 禁止：黑夜霓虹城市化／透视统一得太合理／省略三件套／高对比硬光。
- [ ] 1. 粉青双主色 + 日落渐变在场。
- [ ] 2. 石膏像/棋盘格/旧窗口至少一件。
- [ ] 3. 元素漂浮并置，透视刻意不统一。
- [ ] 4. VHS 色渗/扫描线柔化可见。
- [ ] 5. 氛围慵懒白日梦，非黑夜能量。
`,
    builtIn: true,
  },
  {
    id: 'gd-glitch-datamosh',
    name: '故障信号艺术',
    nameEn: 'Glitch Art & Datamosh',
    category: '数字艺术',
    description:
      '图像正在崩坏——RGB 三色错位撕裂，像素被拉成瀑布状条纹，块状马赛克在画面上冻结。破坏有结构、焦点区保留可读，红青错位对是最经典签名。破坏、锋利，数字朋克的冷调美学。',
    suitableFor: '信息论与压缩算法、网络安全与数据损坏、AI 幻觉与失真、媒介考古、混沌与噪声',
    palette: {
      bg: '#0A0A0F',
      primary: '#E8E8F0',
      secondary: '#2E4DFF',
      accent: ['#FF2E4D', '#00F0C8'],
    },
    fonts: { display: '思源黑体 Heavy（信号故障感可配等宽 Sarasa Mono SC）', body: '思源黑体 / Sarasa Mono SC' },
    mood: ['破坏', '锋利', '数字朋克', '冷'],
    forbidden: [
      '禁止全画面均匀噪声（破坏必须有结构与留白）',
      '禁止破坏掉关键信息区（科普可读性优先）',
      '禁止与胶片做旧混用（数字错误≠模拟老化）',
      '禁止用故障装饰温情题材',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '信号崩坏派：steps() 帧级跳变与瞬移，故障爆发 2-4 帧即恢复，节拍锋利',
      entranceStyle: '冲击帧（ent-impact-frame）信号闪现 + 拖影冲入（ent-smear-in）像素排序拉丝入画',
      transitionStyle: '闪帧切（trn-flash-cut）RGB 错位爆帧 + 硬切（trn-hard-cut）信号丢失黑帧',
      notes: '故障是节拍语言：重音处 RGB 分离 + 宏块爆裂 2-4 帧；平时画面保持完好制造反差；焦点区永远可读',
    },
    mediumClaim: 'glitch art with RGB channel split, pixel-sorting streaks, JPEG macroblock artifacts and datamosh smear',
    texture: {
      heroTexture: '重度 datamosh 宏块 + 像素排序流瀑（3 档）',
      secondary: ['扫描撕裂条带（2 档）', 'JPEG 压缩伪影（2 档）'],
      grainLevel: 2,
      grainPromptWord: 'compression artifacts, scan tearing bands',
      edgeQuality: '水平撕裂条带与 8×8 宏块硬边',
      agingLevel: 'none（数字错误非模拟老化）',
    },
    lighting: {
      model: '无光照概念；「亮」即信号过曝白、「暗」即信号丢失黑；发光感来自高饱和通道色',
      shadow: '无阴影；层次靠信号完好区与崩坏区对比',
      gradeName: 'signal-corruption',
    },
    eraArtifacts: ['JPEG 8×8 压缩宏块', '扫描撕裂条带', 'datamosh 压缩帧损坏拖影'],
    promptKit: {
      styleSuffix:
        'glitch art composition, a recognizable base image corrupted by digital errors, bold RGB channel split with red and cyan fringes, vertical pixel-sorting streaks melting parts of the frame, JPEG macroblock mosaic patches, horizontal scan tearing bands, datamosh smear frozen mid-motion, high-contrast signal black and noise white, electric accent colors only inside corrupted zones, digital punk energy, deliberate structured destruction leaving focal area readable, no random full-frame noise, no photorealism',
      negativePrompt:
        'no full-frame uniform noise, no soft dreamy blur, no pastel gentle mood, no clean undamaged image, no vintage film grain, no watercolor, no hand-drawn texture, no gore, no horror faces, no text, no watermark',
      paletteLine:
        'Palette: signal black #0A0A0F, noise white #E8E8F0, split red #FF2E4D, split cyan #00F0C8, split blue #2E4DFF, data green #C8FF00',
      bannedWords: ['uniform noise', 'dreamy blur', 'pastel', 'film grain', 'watercolor', 'hand-drawn'],
    },
    rendering: {
      cssVars: {
        '--bg': '#0A0A0F',
        '--primary': '#E8E8F0',
        '--secondary': '#2E4DFF',
        '--accent': '#FF2E4D',
        '--accent-2': '#00F0C8',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '锋利而破坏，像一段正在崩坏却拒绝死机的信号',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'contemporary',
      edgeFeel: 'sharp',
      promptWords: 'digital punk aggression, structured destruction, electric signal tension',
    },
    temperature: {
      axis: 'cool',
      register: 'signal-electric-cool',
      kelvinHint: '',
      promptWords: 'signal black and noise white split by electric red and cyan fringes',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'corrupted screen surface',
      imperfection: 'JPEG macroblocks, scan tearing bands, pixel-sort streaks',
      promptWords: 'compression artifacts, RGB channel split fringes, datamosh smear',
    },
    referenceAnchors: [
      { term: 'datamosh video corruption', type: 'process', strength: 'primary', legality: 'safe', contentLeak: '会把画面拉向运动拖影冻结感，静态主体需锚定 a recognizable base image 防止全图融化' },
      { term: 'Rosa Menkman glitch studies', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: '在世艺术家理论锚：仅作运动脉络参照，prompt 内改用工艺词 pixel sorting and macroblock artifacts' },
    ],
    lightingScript: {
      keySource: 'none: signal luminance itself',
      direction: '',
      quality: 'hard',
      fillAndShadow: 'bright equals overexposed signal white, dark equals dropped-signal black',
      rim: 'chromatic fringe edges from channel split',
      atmosphere: 'electric digital void',
      contrastRatio: 'maximal signal-on-black with neon channel colors',
      promptLine: 'no physical light, overexposed whites and dropped blacks, glow from saturated channel-split colors',
    },
    feelLexicon: [
      { feel: '结构化破坏', channel: 'composition', promptPhrase: 'corruption concentrated on 30 to 50 percent of the frame leaving the focal area readable', avoidWords: ['full-frame noise', 'total destruction'] },
      { feel: '信号撕裂', channel: 'surface', promptPhrase: 'bold red and cyan channel split with horizontal scan tearing', avoidWords: ['soft blur', 'film grain'] },
      { feel: '数据熔流', channel: 'surface', promptPhrase: 'vertical pixel-sorting streaks melting selected regions', avoidWords: ['watercolor', 'hand-drawn texture'] },
    ],
    negativeDiscipline: [
      { avoid: 'full-frame uniform noise', insteadSay: 'structured corruption zones against clean intact areas', severity: 'hard' },
      { avoid: 'vintage film grain aging', insteadSay: 'purely digital compression artifacts', severity: 'hard' },
      { avoid: 'destroying the focal information', insteadSay: 'key subject kept readable inside an intact zone', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：信号黑 #0A0A0F、红青错位对签名、破坏面积 30-50%、焦点区完好。同章节同批生成并冻结 model/size/quality；底图类型（人像/图表/风景）先声明再施加故障；修改时声明 keep corruption vocabulary and intact-zone discipline, change only the base image。',
    design: `# DESIGN：故障信号艺术（gd-glitch-datamosh）v1.0

## 一、风格宣言与定位

- 第一眼感觉：图像正在崩坏——RGB 三色错位撕裂，像素被拉成瀑布状条纹，块状马赛克在画面上冻结。
- 来源考证：以数字错误为媒介的艺术运动：Rosa Menkman《Glitch Studies Manifesto》（2010）确立理论，datamosh（压缩帧损坏）经 Takeshi Murata《Monster Movie》（2005）进入美术馆，pixel sorting 由 Kim Asendorf《ASDF Pixel Sort》（2010）开源普及。
- 一句话 DNA：RGB 红青错位 + 像素排序流瀑 + 宏块马赛克的结构化破坏。
- 温度性格：冷；破坏、锋利、数字朋克。
- 适用：信息论与压缩算法、网络安全与数据损坏、AI 幻觉与失真、媒介考古、混沌与噪声；不适用：温情疗愈、儿童向题材。
- 与库内近邻差异：st-chrome-y2k 仅在节拍重音处用 glitch 做两帧点缀；本条故障是画面的主体媒介与叙事主题。

## 二、复刻钥匙（身份证三把）

- ① RGB 红青通道错位：红 #FF2E4D 与青 #00F0C8 的错位对是第一签名。
- ② 像素排序流瀑（垂直/水平拉丝）+ 8×8 压缩宏块马赛克。
- ③ 结构化破坏：破坏集中在 30-50% 面积，焦点信息区保留可读。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #0A0A0F | 信号黑 |
| 主色 | #E8E8F0 | 噪声白 |
| 次色 | #2E4DFF | 错位蓝 |
| 强调一 | #FF2E4D | 错位红 |
| 强调二 | #00F0C8 | 错位青 |

- 色彩规律：#C8FF00 数据绿备用；底图可以是任何照片/图形；高饱和原色只出现在撕裂处。

## 四、光线模型

- 光照模型：无光照概念；「亮」即信号过曝白、「暗」即信号丢失黑。
- 阴影规则：无阴影；层次靠完好区与崩坏区对比。
- 调色风格名：signal-corruption。

## 五、质感与瑕疵参数

- 主纹理：datamosh 宏块 + 像素排序流瀑（3 档）。
- 次纹理：扫描撕裂条带、JPEG 伪影（各 2 档）。
- 颗粒等级：2（prompt 词：compression artifacts, scan tearing bands）；边缘品质：撕裂条带与宏块硬边；做旧等级：无（数字错误非模拟老化）。

## 六、形状与线条

- 水平撕裂条带（scan tearing）；像素排序的垂直/水平流瀑条纹。
- 8×8 压缩宏块马赛克；波形位移的正弦扭曲。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：glitch art with RGB channel split, pixel-sorting streaks, JPEG macroblock artifacts and datamosh smear
- 表面处理：信号面；禁胶片颗粒与手绘质感混入。

## 八、构图版式

- 以一张可辨认底图为锚（人像/风景/图表），破坏集中在 30-50% 面积。
- 撕裂沿水平轴分层；关键信息区保留可读。

## 九、字体图文

- 标题：思源黑体 Heavy（可配等宽字体做数据感）；正文：思源黑体 / Sarasa Mono SC。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加且置于完好区。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "glitch art composition, a recognizable base image corrupted by digital errors, bold RGB channel split with red and cyan fringes, vertical pixel-sorting streaks melting parts of the frame, JPEG macroblock mosaic patches, horizontal scan tearing bands, datamosh smear frozen mid-motion, high-contrast signal black and noise white, electric accent colors only inside corrupted zones, digital punk energy, deliberate structured destruction leaving focal area readable, no random full-frame noise, no photorealism"
- 负面短语："no full-frame uniform noise, no soft dreamy blur, no pastel gentle mood, no clean undamaged image, no vintage film grain, no watercolor, no hand-drawn texture, no gore, no horror faces, no text, no watermark"
- 色板行："Palette: signal black #0A0A0F, noise white #E8E8F0, split red #FF2E4D, split cyan #00F0C8, split blue #2E4DFF, data green #C8FF00"
- 冲突禁词：uniform noise / dreamy blur / pastel / film grain / watercolor / hand-drawn。

## 十一、动效倾向

- 能量档位：high；缓动人格：信号崩坏派——steps() 帧级跳变与瞬移，故障爆发 2-4 帧即恢复。
- 入场：ent-impact-frame（信号闪现）、ent-smear-in（排序拉丝）；转场：trn-flash-cut RGB 爆帧 + trn-hard-cut 信号黑帧。
- 动效禁忌：柔和叠化、慢速漂移、均匀持续的噪声（故障必须是事件）。

## 十二、禁止项与验收清单

- 禁止：全画面均匀噪声／破坏关键信息区／与胶片做旧混用／装饰温情题材。
- [ ] 1. 底图可辨认，破坏面积 30-50%。
- [ ] 2. RGB 红青错位在场。
- [ ] 3. 有像素排序流瀑或宏块马赛克。
- [ ] 4. 焦点信息区完好可读。
- [ ] 5. 无胶片颗粒等模拟老化混入。
`,
    builtIn: true,
  },
  {
    id: 'gd-molnar-generative-grid',
    name: '网格熵变绘图',
    nameEn: 'Molnár Generative Grid',
    category: '数字艺术',
    description:
      '一张纸上排满整齐的小方框，从上到下逐渐歪斜、错位、散开——秩序像被温度融化。等宽绘图仪墨线、宽白边、至多一个红色强调。理性、冥想，带着克制顽皮的中性算法艺术元命题。',
    suitableFor: '熵与热力学第二定律、随机性与概率、算法与参数思维、涌现与相变、艺术与计算史',
    palette: {
      bg: '#F5F2EA',
      primary: '#1C1C1E',
      secondary: '#8C8880',
      accent: ['#C43E2E'],
    },
    fonts: { display: '思源黑体 Light（版画装裱标签体）', body: '思源黑体 / Sarasa Mono SC（参数注记用等宽）' },
    mood: ['理性', '冥想', '克制的顽皮', '中性'],
    forbidden: [
      '禁止无梯度的均匀随机（扰动必须有方向性叙事）',
      '禁止多个强调色',
      '禁止曲线自由绘制混入（词汇=方与线）',
      '禁止填实大黑块（线性世界）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '参数递增派：linear 与 power1.inOut 交替，扰动幅度沿序列递增，节奏如节拍器',
      entranceStyle: '线条生长（ent-draw-on）绘图仪逐笔画出 + 列表错峰（cho-stagger-list）方格逐行浮现',
      transitionStyle: '数据交接（trn-data-handoff）参数重排重绘 + 图形匹配（trn-graphic-match）网格对位',
      notes: '招牌事件=扰动参数从 0 递增的可视化过程；绘图笔运笔声可配拍点；红色方块唯一强调按叙事时机出现',
    },
    mediumClaim: 'pen plotter generative drawing with uniform ink lines on archival paper',
    texture: {
      heroTexture: '绘图仪墨线起收笔痕（pen plotter ink）',
      secondary: ['档案画纸纹理（1 档）'],
      grainLevel: 1,
      grainPromptWord: 'slight ink texture on archival paper',
      edgeQuality: '0.3-0.8mm 等宽墨线，方格边缘精确',
      agingLevel: '1968-1970s 绘图仪时代版画感',
    },
    lighting: {
      model: '无光照；纯图形对比（flat graphic contrast）',
      shadow: '无阴影',
      gradeName: 'plotter-monochrome',
    },
    eraArtifacts: ['绘图仪墨线起收笔痕', '版画式宽白边装裱', '标题式小字参数注记'],
    promptKit: {
      styleSuffix:
        'generative plotter art in the style of Vera Molnár, a strict grid of small hand-plotted squares gradually descending into controlled disorder, rotation and offset perturbation increasing from top to bottom, uniform thin black ink lines on warm archival paper, wide clean margins like a print edition, one restrained red accent square, order-versus-entropy visual argument, precise pen plotter aesthetic with slight ink texture, meditative mathematical elegance, monochrome dominant, no gradients, no painterly rendering, no photorealism',
      negativePrompt:
        'no gradients, no painterly brushwork, no photorealism, no random chaos without gradient structure, no multiple accent colors, no 3D, no texture overlays, no decorative illustration, no dense black fills, no watermark',
      paletteLine:
        'Palette: archival paper #F5F2EA, plotter ink black #1C1C1E, lead gray #8C8880, signal red accent #C43E2E',
      bannedWords: ['gradient', 'painterly', 'chaos without structure', 'multiple accents', '3d', 'decorative'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5F2EA',
        '--primary': '#1C1C1E',
        '--secondary': '#8C8880',
        '--accent': '#C43E2E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '理性而冥想，像一页被温度慢慢融化的方格论证',
      priceFeel: 'premium',
      noiseFeel: 'quiet',
      timeFeel: 'timeless',
      edgeFeel: 'sharp',
      promptWords: 'meditative algorithmic order, controlled randomness, gallery-print restraint',
    },
    temperature: {
      axis: 'neutral',
      register: 'archival-paper-neutral',
      kelvinHint: '',
      promptWords: 'warm off-white archival paper carrying cool plotter ink',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'archival paper with pen ink',
      imperfection: 'slight plotter ink texture at stroke starts and ends',
      promptWords: 'uniform pen plotter ink lines, slight ink texture on archival paper',
    },
    referenceAnchors: [
      { term: 'Vera Molnar plotter drawings', type: 'deceasedArtist', strength: 'primary', legality: 'caution', contentLeak: 'Molnár 锚会带出方格阵列与(Dés)Ordres 式扰动母题——正是本体可保留；注意会偏单色，红强调需显式声明' },
      { term: 'pen plotter generative art', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能引入自由曲线流场图形，需锚定 strict square grid 词汇' },
    ],
    lightingScript: {
      keySource: 'none: pure graphic contrast',
      direction: '',
      quality: 'flat',
      fillAndShadow: 'no shadows, no fills, line-on-paper only',
      rim: 'none',
      atmosphere: 'clean gallery air',
      contrastRatio: 'ink black on paper white',
      promptLine: 'no lighting model, pure ink-on-paper graphic contrast with wide print margins',
    },
    feelLexicon: [
      { feel: '秩序融解', channel: 'composition', promptPhrase: 'a strict square grid dissolving gradually along one direction', avoidWords: ['random chaos everywhere', 'no gradient of disorder'] },
      { feel: '版画克制', channel: 'composition', promptPhrase: 'wide white margins framing the grid like an archival print', avoidWords: ['full-bleed', 'decorative border'] },
      { feel: '单点信号', channel: 'color', promptPhrase: 'at most one signal-red square inside the monochrome field', avoidWords: ['multiple accents', 'rainbow'] },
    ],
    negativeDiscipline: [
      { avoid: 'unstructured chaos', insteadSay: 'perturbation increasing along a single controlled gradient', severity: 'hard' },
      { avoid: 'free organic curves', insteadSay: 'square and line-segment vocabulary on an N-by-N lattice', severity: 'hard' },
      { avoid: 'multiple accent colors', insteadSay: 'one signal red or cobalt blue, never both', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：画纸米白 #F5F2EA、等宽墨线 0.3-0.8mm、N×N 网格+单向扰动梯度、宽白边、至多一个红强调。同系列冻结网格尺寸 N 与扰动方向；同批生成并冻结 model/size/quality；修改时声明 keep grid vocabulary and gradient direction, change only the perturbation parameters。',
    design: `# DESIGN：网格熵变绘图（gd-molnar-generative-grid）v1.0

## 一、风格宣言与定位

- 第一眼感觉：一张纸上排满整齐的小方框，从上到下逐渐歪斜、错位、散开——秩序像被温度融化。
- 来源考证：生成艺术教母 Vera Molnár（1924-2023）自 1968 年用计算机 + 绘图仪创作《(Dés)Ordres》《Interruptions》系列：严格方格阵列注入受控随机扰动，「秩序与无序」成为算法艺术的元命题；同代 Georg Nees、Frieder Nake 同属绘图仪先驱。
- 一句话 DNA：N×N 严格网格 + 单向递增的扰动梯度 + 等宽绘图仪墨线。
- 温度性格：中性；理性、冥想、克制的顽皮。
- 适用：熵与热力学第二定律、随机性与概率、算法与参数思维、涌现与相变、艺术与计算史；不适用：人物叙事、情绪浓烈题材。
- 与库内近邻差异：st-flow-field 是连续噪声场牵引的流动彩带；本条是离散网格 + 概率扰动的「秩序→失序」论证，图形词汇与数学骨架完全不同。

## 二、复刻钥匙（身份证三把）

- ① N×N 严格网格 + 单向递增的扰动梯度（旋转 ±α、位移 ±d、缺失概率 p）。
- ② 等宽绘图仪墨线（0.3-0.8mm）+ 版画式宽白边。
- ③ 至多一个强调色（信号红方块），颜色永远让位于结构。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F5F2EA | 画纸米白 |
| 主色 | #1C1C1E | 绘图仪墨黑 |
| 次色 | #8C8880 | 铅灰辅助 |
| 强调 | #C43E2E | 信号红（单强调） |

- 色彩规律：#2E4C8C 钴蓝为备选强调（与红二选一）；单色墨线为主体；纸白留边如版画装裱。

## 四、光线模型

- 光照模型：无光照；纯图形对比。
- 阴影规则：无阴影。
- 调色风格名：plotter-monochrome。

## 五、质感与瑕疵参数

- 主纹理：绘图仪墨线起收笔痕（1 档）。
- 次纹理：档案画纸纹理（1 档）。
- 颗粒等级：1（prompt 词：slight ink texture on archival paper）；边缘品质：等宽墨线精确边缘；做旧等级：绘图仪时代版画感。

## 六、形状与线条

- 基本词汇=方形/线段的 N×N 阵列。
- 扰动参数沿一个方向梯度递增；禁自由曲线。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：pen plotter generative drawing with uniform ink lines on archival paper
- 表面处理：纸上墨线，禁填实大黑块。

## 八、构图版式

- 正交网格铺满中央、四周留宽白边。
- 扰动梯度构成隐形视线动线（上稳下乱/左稳右乱）；标题式小字注参数可作装饰。

## 九、字体图文

- 标题：思源黑体 Light（版画装裱标签体）；参数注记：Sarasa Mono SC 等宽。
- 图内文字政策：图像生成默认 "no text"，参数小字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "generative plotter art in the style of Vera Molnár, a strict grid of small hand-plotted squares gradually descending into controlled disorder, rotation and offset perturbation increasing from top to bottom, uniform thin black ink lines on warm archival paper, wide clean margins like a print edition, one restrained red accent square, order-versus-entropy visual argument, precise pen plotter aesthetic with slight ink texture, meditative mathematical elegance, monochrome dominant, no gradients, no painterly rendering, no photorealism"
- 负面短语："no gradients, no painterly brushwork, no photorealism, no random chaos without gradient structure, no multiple accent colors, no 3D, no texture overlays, no decorative illustration, no dense black fills, no watermark"
- 色板行："Palette: archival paper #F5F2EA, plotter ink black #1C1C1E, lead gray #8C8880, signal red accent #C43E2E"
- 冲突禁词：gradient / painterly / chaos without structure / multiple accents / 3d / decorative。

## 十一、动效倾向

- 能量档位：medium；缓动人格：参数递增派——linear 与 power1.inOut 交替，扰动幅度沿序列递增。
- 入场：ent-draw-on（绘图仪逐笔画出）、cho-stagger-list（方格逐行浮现）；转场：trn-data-handoff 参数重排 + trn-graphic-match 网格对位。
- 动效禁忌：无梯度的随机乱跳、弹性过冲、装饰性粒子。

## 十二、禁止项与验收清单

- 禁止：无梯度均匀随机／多个强调色／自由曲线混入／填实大黑块。
- [ ] 1. 网格严格 N×N，扰动沿单一方向递增。
- [ ] 2. 墨线等宽 0.3-0.8mm。
- [ ] 3. 强调色至多一个（红或钴蓝）。
- [ ] 4. 四周宽白边如版画装裱。
- [ ] 5. 词汇只有方与线，无自由曲线。
`,
    builtIn: true,
  },
  {
    id: 'gd-anadol-data-pigment',
    name: '数据颜料雕塑',
    nameEn: 'Anadol Data Pigment',
    category: '数字艺术',
    description:
      '漆黑展厅的巨屏里，一团由亿万彩色微粒组成的流体正在翻涌、堆起又坍塌，像活的颜料海啸。黑场画框、自发光粒子、蓝紫橙连续谱渐变，震撼、催眠——机器的梦，内部翻涌暖彩的冷调纪念碑。',
    suitableFor: 'AI 与机器学习原理、大数据与集体记忆、流体力学与湍流、气候数据可视化、意识与梦',
    palette: {
      bg: '#050508',
      primary: '#2E6BFF',
      secondary: '#8A3DFF',
      accent: ['#FF5E3A', '#3AF2C8'],
    },
    fonts: { display: '思源黑体 Light（美术馆展签极简）', body: '思源黑体 Light / Sarasa Mono SC（数据标注）' },
    mood: ['震撼', '催眠', '机器的梦', '冷'],
    forbidden: [
      '禁止具象物体成形（抽象流体军规）',
      '禁止白底或亮底（黑场是画框）',
      '禁止硬边几何',
      '禁止满屏铺满（负空间 40% 以上）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '湍流呼吸派：sine.inOut 长周期涌动，形态持续演化永不静止，坍塌瞬间加速',
      entranceStyle: '自下升起（ent-rise）粒子云从黑场浮起聚合 + 模糊聚焦（ent-blur-focus）密度显影',
      transitionStyle: '形状变形（trn-shape-morph）流体形态连续演化 + 散焦叠化（trn-defocus-dissolve）粒子消散重聚',
      notes: '流体永不静止：amb-breathing 长周期涌动常驻；色谱沿湍流方向渐变滚动；坍塌与堆起是节拍事件',
    },
    mediumClaim: 'AI data sculpture rendering with millions of self-illuminated fluid particles in a void-black frame',
    texture: {
      heroTexture: '百万级流体粒子模拟（dense particle fluid simulation）',
      secondary: ['体积湍流雾（2 档）', '边缘粒子飞沫雾化'],
      grainLevel: 0,
      grainPromptWord: 'ultra-detailed particle density, no film grain',
      edgeQuality: '软边流体形态，边缘雾化成粒子飞沫',
      agingLevel: 'none（美术馆级数字原生）',
    },
    lighting: {
      model: '粒子自发光 + 密度自遮蔽；无外部光源；黑场负空间占 40-60%',
      shadow: '密度即暗部；无投影',
      gradeName: 'void-particle-glow',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'AI data sculpture in the style of Refik Anadol, a monumental fluid mass of millions of glowing particles surging inside a pitch-black gallery frame, continuous spectral gradient from deep blue through violet to molten orange inside the turbulence, foam-white crests only on wave fronts, soft particulate edges dissolving into darkness, self-illuminated volumetric flow, mesmerizing machine-dream mood, centered monumental composition with generous void, data-as-pigment aesthetic, ultra-detailed particle density, no external light source, no hard shapes, no photorealistic objects',
      negativePrompt:
        'no hard geometric shapes, no recognizable objects, no external lighting, no white background, no flat vector style, no text overlays, no lens flare, no film grain, no human figures, no watermark',
      paletteLine:
        'Palette: gallery black #050508, data blue #2E6BFF, spectral violet #8A3DFF, molten orange #FF5E3A, fluorescent teal #3AF2C8, foam white #F5F0E8',
      bannedWords: ['hard shapes', 'recognizable objects', 'external lighting', 'white background', 'lens flare', 'human figures'],
    },
    rendering: {
      cssVars: {
        '--bg': '#050508',
        '--primary': '#2E6BFF',
        '--secondary': '#8A3DFF',
        '--accent': '#FF5E3A',
        '--accent-2': '#3AF2C8',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.2,
    },
    firstImpression: {
      oneLiner: '震撼而催眠，像在黑展厅里看一场机器做的梦',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'contemporary',
      edgeFeel: 'gentle',
      promptWords: 'monumental mesmerizing presence, living fluid mass, museum-grade digital sublime',
    },
    temperature: {
      axis: 'cool',
      register: 'void-spectral-cool',
      kelvinHint: '',
      promptWords: 'cold void-black frame around a spectrum surging from blue-violet to molten orange',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'liquid particle swarm',
      imperfection: 'edges dissolving into particulate spray',
      promptWords: 'ultra-detailed self-illuminated particles, soft particulate edges',
    },
    referenceAnchors: [
      { term: 'AI data sculpture movement (Refik Anadol lineage)', type: 'movement', strength: 'primary', legality: 'avoid', contentLeak: '在世艺术家脉络锚：仅限内部研究理解风格语法；对外 prompt 改述为 AI data sculpture / particle fluid simulation 工艺词，不落艺术家姓名' },
      { term: 'fluid dynamics simulation render', type: 'process', strength: 'secondary', legality: 'safe', contentLeak: '可能拉向写实水体或烟雾，需锚定 data-as-pigment 谱色渐变防漂移' },
    ],
    lightingScript: {
      keySource: 'self-illuminated particles only',
      direction: 'glow radiating from density cores',
      quality: 'soft',
      fillAndShadow: 'density self-shadowing, darkness where particles thin out',
      rim: 'foam-white crests on wave fronts only',
      atmosphere: 'volumetric turbulence haze',
      contrastRatio: 'high glow-on-void, 40-60 percent negative space',
      promptLine: 'self-illuminated particle glow with density self-shadowing, no external light, foam-white crests on surge fronts',
    },
    feelLexicon: [
      { feel: '机器之梦', channel: 'combo', promptPhrase: 'a living fluid mass surging, piling and collapsing in slow dream logic', avoidWords: ['static shape', 'frozen'] },
      { feel: '数据海啸', channel: 'composition', promptPhrase: 'one monumental centered mass inside a vast void-black frame', avoidWords: ['full-frame coverage', 'scattered fragments'] },
      { feel: '谱色湍流', channel: 'color', promptPhrase: 'continuous spectral gradient flowing along the turbulence direction', avoidWords: ['flat single color', 'hard color blocks'] },
    ],
    negativeDiscipline: [
      { avoid: 'recognizable objects forming', insteadSay: 'pure abstract fluid turbulence', severity: 'hard' },
      { avoid: 'white or bright background', insteadSay: 'pitch-black gallery void as the frame', severity: 'hard' },
      { avoid: 'hard geometric edges', insteadSay: 'soft particulate edges dissolving into darkness', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：展厅黑 #050508 负空间 40-60%、蓝紫橙连续谱、粒子自发光无外光、居中纪念碑构图。同系列冻结色谱顺序与湍流方向；同批生成并冻结 model/size/quality；修改时声明 keep void frame and spectral flow, change only the surge shape。',
    design: `# DESIGN：数据颜料雕塑（gd-anadol-data-pigment）v1.0

## 一、风格宣言与定位

- 第一眼感觉：漆黑展厅的巨屏里，一团由亿万彩色微粒组成的流体正在翻涌、堆起又坍塌，像活的颜料海啸。
- 来源考证：Refik Anadol 工作室以「数据即颜料」确立 AI 原生数据艺术范式：《Machine Hallucinations》系列、MoMA 展出的《Unsupervised》（2022-23）用百万级数据点训练模型，让彩色流体粒子在黑场巨屏上翻涌成「会思考的物质」。
- 一句话 DNA：黑场画框 + 自发光粒子流体 + 蓝紫橙连续谱渐变。
- 温度性格：冷（内部暖彩）；震撼、催眠、机器的梦。
- 适用：AI 与机器学习原理、大数据与集体记忆、流体力学与湍流、气候数据可视化、意识与梦；不适用：具象叙事、人物题材。
- 与库内近邻差异：pm-light-painting 是长曝光光轨摄影、st-organic-lifeform 是软体数据生物角色；本条是黑场巨屏的百万粒子流体「数据物质」，尺度与媒介宣称皆不同。

## 二、复刻钥匙（身份证三把）

- ① 黑场 + 自发光粒子流体团块：无外部光源，粒子密度即亮度。
- ② 内部多色相连续谱渐变（蓝→紫→橙），亮度=粒子密度。
- ③ 浪涌锋面白色 + 边缘粒子飞沫：白只出现在湍流锋面，边缘雾化入黑。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #050508 | 展厅黑（画框） |
| 主色 | #2E6BFF | 数据蓝 |
| 次色 | #8A3DFF | 谱系紫 |
| 强调一 | #FF5E3A | 熔岩橙 |
| 强调二 | #3AF2C8 | 荧光青 |

- 色彩规律：#F5F0E8 泡沫白只出现在湍流锋面；粒子云内部做连续谱渐变；黑场负空间占 40-60%。

## 四、光线模型

- 光照模型：粒子自发光 + 密度自遮蔽；无外部光源。
- 阴影规则：密度即暗部；无投影。
- 调色风格名：void-particle-glow。

## 五、质感与瑕疵参数

- 主纹理：百万级流体粒子（3 档，粒子即颗粒）。
- 次纹理：体积湍流雾（2 档）、边缘粒子飞沫。
- 颗粒等级：0（prompt 词：ultra-detailed particle density, no film grain）；边缘品质：软边雾化；做旧等级：无。

## 六、形状与线条

- 无线条；一切是粒子密度形成的软边流体形态——浪涌、卷积、丝缕。
- 形态圆浑有机、边缘雾化成粒子飞沫。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：AI data sculpture rendering with millions of self-illuminated fluid particles in a void-black frame
- 表面处理：粒子云物质感，禁镜头光晕与胶片颗粒。

## 八、构图版式

- 单一巨型流体团块居中或顶天立地；黑场留白环绕。
- 正面纪念碑式取景（美术馆巨屏感）；可配细白色数据标注小字。

## 九、字体图文

- 标题：思源黑体 Light（美术馆展签极简）；数据标注：Sarasa Mono SC。
- 图内文字政策：图像生成默认 "no text"，数据小字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "AI data sculpture in the style of Refik Anadol, a monumental fluid mass of millions of glowing particles surging inside a pitch-black gallery frame, continuous spectral gradient from deep blue through violet to molten orange inside the turbulence, foam-white crests only on wave fronts, soft particulate edges dissolving into darkness, self-illuminated volumetric flow, mesmerizing machine-dream mood, centered monumental composition with generous void, data-as-pigment aesthetic, ultra-detailed particle density, no external light source, no hard shapes, no photorealistic objects"
- 负面短语："no hard geometric shapes, no recognizable objects, no external lighting, no white background, no flat vector style, no text overlays, no lens flare, no film grain, no human figures, no watermark"
- 色板行："Palette: gallery black #050508, data blue #2E6BFF, spectral violet #8A3DFF, molten orange #FF5E3A, fluorescent teal #3AF2C8, foam white #F5F0E8"
- 冲突禁词：hard shapes / recognizable objects / external lighting / white background / lens flare / human figures。

## 十一、动效倾向

- 能量档位：medium；缓动人格：湍流呼吸派——sine.inOut 长周期涌动，形态持续演化永不静止。
- 入场：ent-rise（粒子云浮起聚合）、ent-blur-focus（密度显影）；转场：trn-shape-morph 流体连续演化 + trn-defocus-dissolve 粒子消散重聚。
- 动效禁忌：静止定格、硬切、几何图形化的机械运动。

## 十二、禁止项与验收清单

- 禁止：具象物体成形／白底亮底／硬边几何／满屏铺满。
- [ ] 1. 黑场负空间 ≥40%，流体团块居中。
- [ ] 2. 粒子云内部为连续谱渐变（蓝→紫→橙）。
- [ ] 3. 白色只出现在湍流锋面。
- [ ] 4. 边缘雾化成粒子飞沫，无硬边。
- [ ] 5. 无可辨认具象物体。
`,
    builtIn: true,
  },
  {
    id: 'gd-scifi-fui-hologram',
    name: '全息指挥界面',
    nameEn: 'Sci-fi FUI Hologram',
    category: '数字艺术',
    description:
      '黑暗指挥舱里悬浮着几层青色全息投影——圆环刻度旋转、数据流滚动、一条橙色警示线锁定目标。细发光线、半透明多层、高密度数据纹理。精密、紧迫，未来指挥官视角的冷调电影界面。',
    suitableFor: '航天任务与轨道力学、雷达与传感原理、数据监控系统、军事科技、AI 决策可视化',
    palette: {
      bg: '#04080F',
      primary: '#39C6E8',
      secondary: '#8CA0B3',
      accent: ['#E8933A', '#7FE8F2'],
    },
    fonts: { display: '思源黑体 Light（全大写微缩数据字，可配 Sarasa Mono SC）', body: '思源黑体 Light / Sarasa Mono SC' },
    mood: ['精密', '紧迫', '未来指挥官', '冷'],
    forbidden: [
      '禁止实体面板与磨砂玻璃（全息必须透明悬浮）',
      '禁止青橙之外第三色系',
      '禁止粗线条（细线+辉光是身份证）',
      '禁止信息平均分布（焦点唯一）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '任务时钟派：power3.out 快速锁定落位，圆环匀速旋转常驻，数据滚动不停',
      entranceStyle: '线条生长（ent-draw-on）圆环刻度旋出 + 文字级联（ent-text-cascade）数据流填充',
      transitionStyle: '缩放穿越（trn-zoom-through）层间推进 + 数据交接（trn-data-handoff）界面重组',
      notes: '同心圆环永远缓速旋转（amb-breathing 变体）；警报事件=橙色线扫入 + emp-accent-pulse；层间用透明度与模糊区分景深',
    },
    mediumClaim: 'translucent holographic interface layers with fine glowing linework and subtle flicker',
    texture: {
      heroTexture: '多层半透明全息投影（layered translucent holograms）',
      secondary: ['全息闪烁扫描线（1 档）', '边缘辉光（2 档）'],
      grainLevel: 0,
      grainPromptWord: 'crisp glowing lines, subtle hologram flicker',
      edgeQuality: '0.5-1px 极细发光线',
      agingLevel: 'none（未来时态）',
    },
    lighting: {
      model: '界面元素全部自发光并向环境投青光；层与层用透明度与模糊区分景深；背景近黑',
      shadow: '无投影；青色环境光晕染舱室',
      gradeName: 'cyan-emissive-deck',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'cinematic sci-fi FUI hologram interface in the style of Territory Studio and Tron Legacy, layered translucent cyan projections floating in a dark command deck, concentric rotating rings with radial tick marks, hexagonal grids and fine 1px glowing linework, dense micro-typography as data texture, one orange target-lock accent line, self-emissive elements casting soft cyan spill, slight hologram flicker and depth blur between layers, high information density with a single focal point, futuristic mission-control urgency, no solid panels, no photorealistic objects',
      negativePrompt:
        'no solid opaque panels, no rainbow colors, no rounded friendly cartoon UI, no daylight, no skeuomorphic textures, no thick heavy lines, no glassmorphism frosted blur, no purple AI gradient, no cluttered equal emphasis, no text beyond the micro-typography data texture, no watermark',
      paletteLine:
        'Palette: deck black #04080F, hologram cyan #39C6E8, bright cyan highlight #7FE8F2, alert orange #E8933A, structure gray-blue #8CA0B3',
      bannedWords: ['solid panels', 'rainbow', 'cartoon UI', 'skeuomorphic', 'glassmorphism', 'thick lines'],
    },
    rendering: {
      cssVars: {
        '--bg': '#04080F',
        '--primary': '#39C6E8',
        '--secondary': '#8CA0B3',
        '--accent': '#E8933A',
        '--accent-2': '#7FE8F2',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '精密而紧迫，像坐进一间只属于指挥官的全息作战舱',
      priceFeel: 'premium',
      noiseFeel: 'busy',
      timeFeel: 'futuristic',
      edgeFeel: 'sharp',
      promptWords: 'mission-control urgency, layered translucent precision, cinematic data density',
    },
    temperature: {
      axis: 'cool',
      register: 'hologram-emissive-cool',
      kelvinHint: '',
      promptWords: 'cyan self-emissive glow spilling into a near-black command deck',
    },
    surface: {
      finish: 'gloss',
      tactileWord: 'weightless translucent projection',
      imperfection: 'subtle hologram flicker and scan shimmer',
      promptWords: 'translucent holographic layers, fine glowing linework, subtle flicker',
    },
    referenceAnchors: [
      { term: 'Territory Studio FUI design', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: '影视界面工作室锚：会带出电影级指挥舱布景与英文微缩字，需声明 no readable text 由渲染层叠字' },
      { term: 'Tron Legacy interface aesthetics', type: 'genre', strength: 'secondary', legality: 'caution', contentLeak: 'Tron 锚会带出光轮摩托与黑色紧身衣人物，纯界面画面需声明 interface only, no characters' },
    ],
    lightingScript: {
      keySource: 'self-emissive interface elements',
      direction: 'glow spilling outward from projections',
      quality: 'soft',
      fillAndShadow: 'no shadows, layers separated by transparency and depth blur',
      rim: 'bright cyan edge glow on ring contours',
      atmosphere: 'dark deck air tinted by cyan spill',
      contrastRatio: 'high emissive-on-black',
      promptLine: 'self-emissive cyan interface glow, soft ambient spill on the dark deck, depth blur between hologram layers',
    },
    feelLexicon: [
      { feel: '指挥官视角', channel: 'composition', promptPhrase: 'layered floating projections arranged around one focal ring', avoidWords: ['flat single plane', 'equal emphasis'] },
      { feel: '数据密度', channel: 'surface', promptPhrase: 'dense micro-typography and hexagonal grids as texture', avoidWords: ['empty minimal panel', 'thick lines'] },
      { feel: '锁定警报', channel: 'color', promptPhrase: 'one orange target-lock line cutting the cyan field', avoidWords: ['rainbow colors', 'third hue'] },
    ],
    negativeDiscipline: [
      { avoid: 'solid opaque panels', insteadSay: 'weightless translucent floating projections', severity: 'hard' },
      { avoid: 'third color family', insteadSay: 'cyan field with a single orange alert accent', severity: 'hard' },
      { avoid: 'thick heavy lines', insteadSay: 'fine 1px glowing linework with edge bloom', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：舱黑 #04080F、全息青主域+唯一警报橙、0.5-1px 细发光线、多层透明景深、唯一焦点。同系列冻结圆环/六边形/数据流词汇表；同批生成并冻结 model/size/quality；修改时声明 keep cyan-orange discipline and layer grammar, change only the mission data。',
    design: `# DESIGN：全息指挥界面（gd-scifi-fui-hologram）v1.0

## 一、风格宣言与定位

- 第一眼感觉：黑暗指挥舱里悬浮着几层青色全息投影——圆环刻度旋转、数据流滚动、一条橙色警示线锁定目标。
- 来源考证：FUI（Fictional/Fantasy UI）流派由影视界面设计工作室确立：Territory Studio（《银翼杀手 2049》《火星救援》）、GMUNK 与 Bradley G Munkowitz（《创：战纪》《遗落战境》）、Perception（钢铁侠 JARVIS 系），是科幻电影里「未来屏幕」的行业标准。
- 一句话 DNA：青色半透明多层全息 + 细发光线圆环刻度 + 唯一橙色警示。
- 温度性格：冷；精密、紧迫、未来指挥官。
- 适用：航天任务与轨道力学、雷达与传感原理、数据监控系统、军事科技、AI 决策可视化；不适用：温情人文、手作质感题材。
- 与库内近邻差异：dark-glass-tech 是磨砂玻璃实体面板的产品级 UI；本条是电影 FUI 的透明全息投影——无面板、细线圆环、高密度数据纹理。

## 二、复刻钥匙（身份证三把）

- ① 青色半透明多层全息 + 0.5-1px 细发光线（细线+辉光是身份证）。
- ② 同心圆环 + 径向刻度母题，六边形网格与十字准星做词汇。
- ③ 唯一橙色警示对抗色：只给警报与目标锁定。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #04080F | 舱室黑 |
| 主色 | #39C6E8 | 全息青（占 80%） |
| 次色 | #8CA0B3 | 结构灰蓝 |
| 强调一 | #E8933A | 警示橙（唯一对抗色） |
| 强调二 | #7FE8F2 | 亮青高光 |

- 色彩规律：#F2F7FA 数据白做微缩文字；一切颜色半透明发光、无实体色块。

## 四、光线模型

- 光照模型：界面元素全部自发光并向环境投青光。
- 阴影规则：无投影；层与层用透明度与模糊区分景深。
- 调色风格名：cyan-emissive-deck。

## 五、质感与瑕疵参数

- 主纹理：多层半透明全息投影（3 档）。
- 次纹理：全息闪烁扫描线（1 档）、边缘辉光（2 档）。
- 颗粒等级：0（prompt 词：crisp glowing lines, subtle hologram flicker）；边缘品质：极细发光线；做旧等级：无。

## 六、形状与线条

- 0.5-1px 极细发光线；同心圆环 + 径向刻度是母题。
- 六边形网格、三角标记、十字准星；文字全大写微缩字号成「数据纹理」。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：translucent holographic interface layers with fine glowing linework and subtle flicker
- 表面处理：无实体面；透明度即材质。

## 八、构图版式

- HUD 分层——中央 3D 目标 + 环绕数据环 + 四角状态栏。
- 透视微倾斜制造「悬浮在空间中」感；信息密度高但焦点唯一。

## 九、字体图文

- 标题：思源黑体 Light（全大写微缩数据字）；数据流：Sarasa Mono SC。
- 图内文字政策：图像生成默认 "no text"，数据纹理由渲染层微缩字号叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cinematic sci-fi FUI hologram interface in the style of Territory Studio and Tron Legacy, layered translucent cyan projections floating in a dark command deck, concentric rotating rings with radial tick marks, hexagonal grids and fine 1px glowing linework, dense micro-typography as data texture, one orange target-lock accent line, self-emissive elements casting soft cyan spill, slight hologram flicker and depth blur between layers, high information density with a single focal point, futuristic mission-control urgency, no solid panels, no photorealistic objects"
- 负面短语："no solid opaque panels, no rainbow colors, no rounded friendly cartoon UI, no daylight, no skeuomorphic textures, no thick heavy lines, no glassmorphism frosted blur, no purple AI gradient, no cluttered equal emphasis, no text beyond the micro-typography data texture, no watermark"
- 色板行："Palette: deck black #04080F, hologram cyan #39C6E8, bright cyan highlight #7FE8F2, alert orange #E8933A, structure gray-blue #8CA0B3"
- 冲突禁词：solid panels / rainbow / cartoon UI / skeuomorphic / glassmorphism / thick lines。

## 十一、动效倾向

- 能量档位：high；缓动人格：任务时钟派——power3.out 快速锁定落位，圆环匀速旋转常驻。
- 入场：ent-draw-on（圆环刻度旋出）、ent-text-cascade（数据流填充）；转场：trn-zoom-through 层间推进 + trn-data-handoff 界面重组。
- 动效禁忌：弹跳、慵懒漂移、无目的装饰旋转——一切运动都是任务信息。

## 十二、禁止项与验收清单

- 禁止：实体面板与磨砂玻璃／青橙之外第三色系／粗线条／信息平均分布。
- [ ] 1. 全部界面元素半透明自发光，无实体面板。
- [ ] 2. 有同心圆环 + 径向刻度母题。
- [ ] 3. 橙色只用于警报/锁定且唯一。
- [ ] 4. 线宽极细（0.5-1px 视觉）+ 辉光。
- [ ] 5. 信息密度高但焦点唯一。
`,
    builtIn: true,
  },
  {
    id: 'gd-cassette-futurism',
    name: '磁带未来主义',
    nameEn: 'Cassette Futurism',
    category: '数字艺术',
    description:
      '米色塑料机柜上布满拨杆与圆按钮，凸面小屏幕里琥珀色的字在闪——一个用磁带运转的未来。哑光塑料磨损、单色磷光 CRT、打字机标签。笨重可靠、模拟质感，蓝领太空的暖调硬件置景。',
    suitableFor: '航天史与任务控制、模拟电子学、存储介质演化、核电站与工业控制、复古未来学',
    palette: {
      bg: '#D8CDB8',
      primary: '#2A2620',
      secondary: '#8A8272',
      accent: ['#FFB000', '#C8402E'],
    },
    fonts: { display: '思源黑体 Medium（打字机标签气质，可配 Sarasa Mono SC）', body: '思源黑体 / Sarasa Mono SC' },
    mood: ['笨重可靠', '模拟质感', '蓝领太空', '暖'],
    forbidden: [
      '禁止触摸屏与玻璃拟态（一切交互必须物理实体）',
      '禁止彩色高清屏（单色磷光军规）',
      '禁止崭新无磨损（用旧感是可信度）',
      '禁止液态铬与霓虹（那是 Y2K/合成波）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '机电开关派：steps(2) 拨杆咔哒到位，指示灯硬切亮灭，屏幕字符逐行刷新',
      entranceStyle: '硬帧显影（ent-impact-frame）指示灯逐个亮起 + 文字级联（ent-text-cascade）磷光字符逐行打印',
      transitionStyle: '硬切（trn-hard-cut）机位切换配继电器声 + 遮罩擦除（trn-wipe-mask）屏幕刷新扫过',
      notes: '一切动效像机电装置：拨杆、指示灯、磁带轮的物理节奏；屏幕内容闪烁按帧不做平滑；镜头可用凸面畸变特写',
    },
    mediumClaim: 'matte aged plastic consoles with chunky physical controls and curved CRT phosphor glow',
    texture: {
      heroTexture: '磨损米色哑光塑料（worn beige plastic, scuffs）',
      secondary: ['CRT 扫描线（2 档）', '35mm 胶片颗粒（1 档）'],
      grainLevel: 1,
      grainPromptWord: '35mm film grain, worn matte plastic',
      edgeQuality: '圆角矩形机壳、倒角与散热栅格',
      agingLevel: 'worn utilitarian（磨损划痕的工业用旧感）',
    },
    lighting: {
      model: '实用主义顶光 + 屏幕磷光局部照明；指示灯点状光；整体低照度像船舱',
      shadow: '低照度舱室软影；屏幕辉光染周边',
      gradeName: 'amber-phosphor-cabin',
    },
    eraArtifacts: ['凸面单色磷光 CRT（琥珀或绿）', '打字机字体标签与标签机胶条', '实体旋钮拨杆指示灯阵列', '35mm 胶片颗粒与塑料磨损'],
    promptKit: {
      styleSuffix:
        'cassette futurism aesthetic in the style of Alien Nostromo and 1970s NASA mission control, beige and gray-brown plastic consoles covered with chunky physical buttons, toggle switches and indicator lights, a curved monochrome CRT screen glowing amber with simple character graphics, typewriter-font labels and tape-label strips, worn matte plastic with scuffs, exposed cables and vents, dim utilitarian cabin lighting with phosphor glow, analog retro-future reliability, 35mm film grain, cluttered blue-collar spaceship mood, no touchscreens, no sleek modern minimalism',
      negativePrompt:
        'no touchscreens, no sleek glass surfaces, no modern flat UI, no neon cyberpunk city, no chrome liquid metal, no clean white minimalism, no holographic projections, no RGB gaming lights, no photorealistic humans, no text beyond the typewriter-font labels, no watermark',
      paletteLine:
        'Palette: beige plastic #D8CDB8, panel dark brown #2A2620, gray-brown casing #8A8272, amber phosphor #FFB000, warning red #C8402E',
      bannedWords: ['touchscreen', 'sleek glass', 'modern flat UI', 'chrome', 'hologram', 'RGB lights'],
    },
    rendering: {
      cssVars: {
        '--bg': '#D8CDB8',
        '--primary': '#2A2620',
        '--secondary': '#8A8272',
        '--accent': '#FFB000',
        '--accent-2': '#C8402E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.15,
    },
    firstImpression: {
      oneLiner: '笨重而可靠，像一艘用磁带和拨杆运转的蓝领飞船',
      priceFeel: 'neutral',
      noiseFeel: 'busy',
      timeFeel: 'retrofuture',
      edgeFeel: 'balanced',
      promptWords: 'analog retro-future reliability, tactile machine honesty, lived-in industrial clutter',
    },
    temperature: {
      axis: 'warm',
      register: 'phosphor-cabin-warm',
      kelvinHint: 'dim utilitarian tungsten',
      promptWords: 'amber phosphor glow warming a dim beige-plastic cabin',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'worn beige plastic with scuffs',
      imperfection: 'scratches, tape-label strips, exposed cables, 35mm grain',
      promptWords: 'worn matte plastic, scuffed panels, 35mm film grain',
    },
    referenceAnchors: [
      { term: 'Alien Nostromo interior design', type: 'genre', strength: 'primary', legality: 'caution', contentLeak: 'Nostromo 锚会带出走廊压迫感与异形阴影暗示，科普场景需保持明确主体并避免 horror 词' },
      { term: '1970s NASA mission control', type: 'era', strength: 'secondary', legality: 'safe', contentLeak: '会带出大厅排桌与投影墙构图，小舱室场景需声明 cabin scale' },
    ],
    lightingScript: {
      keySource: 'overhead utilitarian lamps plus CRT phosphor',
      direction: 'top-down dim, local screen glow',
      quality: 'soft',
      fillAndShadow: 'low-light cabin soft shadows, phosphor spill tinting nearby panels',
      rim: 'point glints on toggle switches and indicator lights',
      atmosphere: 'dusty enclosed cabin air',
      contrastRatio: 'low-key 4:1 with glowing hotspots',
      promptLine: 'dim utilitarian cabin light, amber CRT phosphor spill, point indicator lights, soft low-key shadows',
    },
    feelLexicon: [
      { feel: '实体操控', channel: 'composition', promptPhrase: 'consoles crowded with chunky buttons, toggle switches and indicator arrays', avoidWords: ['touchscreen', 'sleek glass'] },
      { feel: '磁带时代', channel: 'surface', promptPhrase: 'typewriter-font labels and tape strips on worn plastic', avoidWords: ['clean minimalism', 'new-in-box'] },
      { feel: '磷光心跳', channel: 'light', promptPhrase: 'a curved amber monochrome CRT with simple character graphics', avoidWords: ['color LCD', 'hologram'] },
    ],
    negativeDiscipline: [
      { avoid: 'touchscreens and glassmorphism', insteadSay: 'physical buttons, toggles and mechanical controls only', severity: 'hard' },
      { avoid: 'color high-resolution screens', insteadSay: 'monochrome amber or green phosphor CRT', severity: 'hard' },
      { avoid: 'pristine unworn surfaces', insteadSay: 'scuffed lived-in industrial wear', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：米色塑料 #D8CDB8 机柜、实体按钮/拨杆/指示灯词汇、琥珀磷光 CRT、磨损做旧、35mm 颗粒。同系列冻结机柜布局语法与屏幕字色；同批生成并冻结 model/size/quality；修改时声明 keep analog hardware grammar and worn beige palette, change only the console function。',
    design: `# DESIGN：磁带未来主义（gd-cassette-futurism）v1.0

## 一、风格宣言与定位

- 第一眼感觉：米色塑料机柜上布满拨杆与圆按钮，凸面小屏幕里琥珀色的字在闪——一个用磁带运转的未来。
- 来源考证：命名于 2010s 网络美学考古（TV Tropes/CARI 词条），指 1970-80s 想象的未来硬件质感：《异形》Nostromo 号（Ron Cobb 设计）、《银翼杀手》终端、NASA 任务控制中心——米色塑料、实体按钮、单色磷光 CRT，《Alien: Isolation》（2014）为游戏端圣典。
- 一句话 DNA：米色哑光塑料 + 实体按钮拨杆 + 凸面单色磷光 CRT 的硬件置景。
- 温度性格：暖；笨重可靠、模拟质感、蓝领太空。
- 适用：航天史与任务控制、模拟电子学、存储介质演化、核电站与工业控制、复古未来学；不适用：轻盈现代 UI、霓虹夜景题材。
- 与库内近邻差异：ds-deco-futurism/ds-soviet-space 是海报排印复古未来；st-pixel-terminal 是屏幕内像素内容；本条是「硬件置景」美学——机柜、按钮、塑料与磷光屏的物质世界。

## 二、复刻钥匙（身份证三把）

- ① 米色哑光塑料 + 实体按钮拨杆指示灯阵列（一切交互物理实体）。
- ② 凸面单色磷光 CRT：琥珀或绿二选一，简单字符图形。
- ③ 打字机标签与磨损做旧：用旧感是可信度。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #D8CDB8 | 米色塑料 |
| 主色 | #2A2620 | 面板深褐 |
| 次色 | #8A8272 | 灰褐机壳 |
| 强调一 | #FFB000 | 琥珀磷光（屏色） |
| 强调二 | #C8402E | 警示红按钮 |

- 色彩规律：#33FF33 磷光绿为备选屏色（与琥珀二选一）；米色/灰褐哑光塑料域占 70%；红色只给物理警示按钮与标签。

## 四、光线模型

- 光照模型：实用主义顶光 + 屏幕磷光局部照明；指示灯点状光。
- 阴影规则：低照度舱室软影；屏幕辉光染周边。
- 调色风格名：amber-phosphor-cabin。

## 五、质感与瑕疵参数

- 主纹理：磨损米色哑光塑料（2 档）。
- 次纹理：CRT 扫描线（2 档）、35mm 胶片颗粒（1 档）。
- 颗粒等级：1（prompt 词：35mm film grain, worn matte plastic）；边缘品质：圆角机壳倒角；做旧等级：工业用旧感。

## 六、形状与线条

- 圆角矩形机壳、倒角与散热栅格；实体旋钮/拨杆/指示灯阵列。
- 标签用打字机字体 + 胶带标签机质感；屏幕带凸面弧度。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：matte aged plastic consoles with chunky physical controls and curved CRT phosphor glow
- 表面处理：哑光塑料 + 磷光玻璃弧面，禁光滑玻璃与镀铬。

## 八、构图版式

- 正面机柜阵列构图（控制墙）；屏幕特写用凸面畸变。
- HUD 层=屏幕内单色字符界面；空间拥挤、管线外露。

## 九、字体图文

- 标题：思源黑体 Medium（打字机标签气质）；屏幕字符：Sarasa Mono SC。
- 图内文字政策：图像生成默认 "no text"，屏幕字符与标签由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "cassette futurism aesthetic in the style of Alien Nostromo and 1970s NASA mission control, beige and gray-brown plastic consoles covered with chunky physical buttons, toggle switches and indicator lights, a curved monochrome CRT screen glowing amber with simple character graphics, typewriter-font labels and tape-label strips, worn matte plastic with scuffs, exposed cables and vents, dim utilitarian cabin lighting with phosphor glow, analog retro-future reliability, 35mm film grain, cluttered blue-collar spaceship mood, no touchscreens, no sleek modern minimalism"
- 负面短语："no touchscreens, no sleek glass surfaces, no modern flat UI, no neon cyberpunk city, no chrome liquid metal, no clean white minimalism, no holographic projections, no RGB gaming lights, no photorealistic humans, no text beyond the typewriter-font labels, no watermark"
- 色板行："Palette: beige plastic #D8CDB8, panel dark brown #2A2620, gray-brown casing #8A8272, amber phosphor #FFB000, warning red #C8402E"
- 冲突禁词：touchscreen / sleek glass / modern flat UI / chrome / hologram / RGB lights。

## 十一、动效倾向

- 能量档位：medium；缓动人格：机电开关派——steps(2) 拨杆咔哒到位，指示灯硬切亮灭。
- 入场：ent-impact-frame（指示灯逐个亮起）、ent-text-cascade（磷光字符逐行打印）；转场：trn-hard-cut 配继电器声 + trn-wipe-mask 屏幕刷新。
- 动效禁忌：顺滑玻璃质感动效、悬浮投影、无重量的漂移。

## 十二、禁止项与验收清单

- 禁止：触摸屏与玻璃拟态／彩色高清屏／崭新无磨损／液态铬与霓虹。
- [ ] 1. 一切交互为物理实体（按钮/拨杆/旋钮）。
- [ ] 2. 屏幕为凸面单色磷光（琥珀或绿）。
- [ ] 3. 塑料有磨损划痕，用旧感在场。
- [ ] 4. 打字机标签与胶条可见。
- [ ] 5. 无现代平面 UI 与镀铬霓虹混入。
`,
    builtIn: true,
  },
  {
    id: 'gd-neubrutalism-web',
    name: '新粗野主义',
    nameEn: 'Neubrutalism Web',
    category: '数字艺术',
    description:
      '亮黄底上几张白卡片带着粗黑描边和一块不模糊的黑影，按钮大得像标语牌——粗鲁但精神。硬偏移实心影、冲突高饱和色、超大标题字与贴纸式歪斜。直率、反叛，街头公告板的暖调数字原生语法。',
    suitableFor: '观点型社科评论、互联网产品与创作者经济、榜单对比、法规政策图解、青年向快节奏知识',
    palette: {
      bg: '#FFDE59',
      primary: '#111111',
      secondary: '#FFFFFF',
      accent: ['#FF90E8', '#4D61FF'],
    },
    fonts: { display: '站酷高端黑 / 思源黑体 Heavy（超大标语字）', body: '思源黑体 Bold' },
    mood: ['直率', '反叛', '街头公告板', '暖'],
    forbidden: [
      '禁止柔和模糊投影（影子必须实心零模糊）',
      '禁止渐变与玻璃质感',
      '禁止纤细线条（结构必须粗壮）',
      '禁止低饱和「高级灰」（冲突色是态度）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '标语牌拍击派：power4.out 拍上落位带一次 2° 歪斜回正，影子同步位移不分离',
      entranceStyle: '方向滑入（ent-slide-fade）卡片甩上桌 + 弹性放大（ent-pop-scale）按钮砰然出现',
      transitionStyle: '硬切（trn-hard-cut）翻牌换页 + 遮罩擦除（trn-wipe-mask）大色块扫屏',
      notes: '落位后元素保持轻微歪斜贴纸感；hover/强调=影子偏移瞬间增大 2px（emp-accent-pulse 变体）；禁一切柔和叠化',
    },
    mediumClaim: 'flat digital-native UI graphics with thick black outlines and hard offset solid shadows',
    texture: {
      heroTexture: '数字原生纯平色面（zero texture）',
      secondary: ['贴纸式轻微歪斜（1 档）'],
      grainLevel: 0,
      grainPromptWord: 'flat solid fills, zero blur',
      edgeQuality: '2-4px 均匀黑描边，直角或极小圆角',
      agingLevel: 'none（数字原生的生硬）',
    },
    lighting: {
      model: '无光照；「影子」是图形符号而非光学现象（graphic offset shadow）',
      shadow: '右下 4-8px 硬偏移实心纯黑影，零模糊',
      gradeName: 'poster-clash-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'neubrutalism web design aesthetic, bold flat UI cards with thick uniform black outlines and hard offset solid black shadows with zero blur, clashing high-saturation palette of poster yellow, hot pink and electric blue on white cards, oversized blunt typography as a graphic element, slightly tilted sticker-like components breaking the grid, raw honest anti-corporate energy, sharp corners and chunky buttons, flat solid fills with no gradients, playful bulletin-board layout, crisp digital-native rendering, no soft shadows, no glassmorphism, no photorealism',
      negativePrompt:
        'no soft blurred shadows, no gradients, no glassmorphism, no rounded pill corners everywhere, no muted corporate palette, no 3D render, no texture grain, no thin delicate lines, no minimal white space luxury, no watermark',
      paletteLine:
        'Palette: poster yellow #FFDE59, structure black #111111, card white #FFFFFF, hot pink #FF90E8, electric blue #4D61FF, mint teal #4DE1C1',
      bannedWords: ['soft shadows', 'gradient', 'glassmorphism', 'muted corporate', 'thin lines', '3d render'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FFDE59',
        '--primary': '#111111',
        '--secondary': '#FFFFFF',
        '--accent': '#FF90E8',
        '--accent-2': '#4D61FF',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '直率而反叛，像贴满标语的街头公告板闯进屏幕',
      priceFeel: 'playful-cheap',
      noiseFeel: 'busy',
      timeFeel: 'contemporary',
      edgeFeel: 'sharp',
      promptWords: 'raw anti-corporate energy, blunt oversized statements, bulletin-board playfulness',
    },
    temperature: {
      axis: 'warm',
      register: 'poster-clash-warm',
      kelvinHint: '',
      promptWords: 'poster-yellow ground clashing with hot pink and electric blue',
    },
    surface: {
      finish: 'matte',
      tactileWord: 'flat sticker sheets',
      imperfection: 'deliberate sticker tilt breaking the grid',
      promptWords: 'flat solid fills, zero blur, crisp digital-native rendering',
    },
    referenceAnchors: [
      { term: 'neubrutalism web design movement', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会带出按钮/卡片/表单等 UI 组件形态，非界面主体时改述为 bold outlined poster graphics' },
      { term: 'Gumroad 2021 redesign era', type: 'era', strength: 'secondary', legality: 'caution', contentLeak: '品牌事件锚：仅作脉络参照，prompt 内不写品牌名，用 anti-corporate web poster 描述' },
    ],
    lightingScript: {
      keySource: 'none: shadow is a graphic symbol',
      direction: 'offset shadow fixed to lower-right',
      quality: 'flat',
      fillAndShadow: 'solid black offset shadows 4-8px, zero blur',
      rim: 'none',
      atmosphere: 'clean digital space',
      contrastRatio: 'maximal black-on-saturated',
      promptLine: 'no lighting, hard offset solid black shadows lower-right, flat poster rendering',
    },
    feelLexicon: [
      { feel: '街头直给', channel: 'composition', promptPhrase: 'oversized blunt typography blocks claiming a third of the frame', avoidWords: ['delicate', 'minimal luxury'] },
      { feel: '结构暴露', channel: 'surface', promptPhrase: 'thick uniform black outlines wrapping every component', avoidWords: ['borderless', 'soft edges'] },
      { feel: '冲突配色', channel: 'color', promptPhrase: 'clashing high-saturation yellow, pink and blue over black-and-white bones', avoidWords: ['muted corporate palette', 'harmonious pastel'] },
    ],
    negativeDiscipline: [
      { avoid: 'soft blurred shadows', insteadSay: 'hard offset solid black shadows with zero blur', severity: 'hard' },
      { avoid: 'gradients and glassmorphism', insteadSay: 'flat solid color fills only', severity: 'hard' },
      { avoid: 'muted corporate minimalism', insteadSay: 'clashing saturated poster colors with raw energy', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：招贴黄 #FFDE59 底、2-4px 均匀黑描边、右下 4-8px 实心影、超大标题区、贴纸歪斜。同系列冻结冲突色组合（粉/蓝二选主）；同批生成并冻结 model/size/quality；修改时声明 keep outline-shadow grammar and clash palette, change only the card content。',
    design: `# DESIGN：新粗野主义（gd-neubrutalism-web）v1.0

## 一、风格宣言与定位

- 第一眼感觉：亮黄底上几张白卡片带着粗黑描边和一块不模糊的黑影，按钮大得像标语牌——粗鲁但精神。
- 来源考证：2020-2023 年由 Gumroad 改版（设计师圈标志事件）与 Figma 社区推波的 web 设计运动 neubrutalism/neobrutalism：继承建筑粗野主义「暴露结构」精神——黑描边、硬偏移实心影、冲突高饱和色、系统默认字，2024-26 演化出「2.0 加温」版本，仍是反企业极简的主流旗帜。
- 一句话 DNA：粗黑描边 + 硬偏移实心影 + 高饱和冲突色的数字 UI 组件语法。
- 温度性格：暖；直率、反叛、街头公告板。
- 适用：观点型社科评论、互联网产品与创作者经济、榜单对比、法规政策图解、青年向快节奏知识；不适用：静谧诗性、档案严肃题材。
- 与库内近邻差异：ds-memphis 是 80s 印刷孟菲斯图案、bauhaus-print 是构成主义海报；本条是数字 UI 组件语法（卡片/按钮/黑边/偏移影），补位「新丑风」空档。

## 二、复刻钥匙（身份证三把）

- ① 粗黑描边（2-4px 均匀）+ 硬偏移实心影（右下 4-8px、零模糊、纯黑）。
- ② 高饱和冲突色 + 黑白骨架：黑色承担全部结构（描边/阴影/文字）。
- ③ 超大标题字占 30% 画面 + 贴纸式轻微歪斜破网格。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #FFDE59 | 招贴黄 |
| 主色 | #111111 | 结构黑（描边/影/文字） |
| 次色 | #FFFFFF | 卡片白 |
| 强调一 | #FF90E8 | 冲突粉 |
| 强调二 | #4D61FF | 电光蓝 |

- 色彩规律：#4DE1C1 薄荷青备用；2-3 个高饱和冲突色 + 黑白骨架；配色允许「不和谐」但明度都高。

## 四、光线模型

- 光照模型：无光照；「影子」是图形符号而非光学现象。
- 阴影规则：右下 4-8px 硬偏移实心纯黑影，零模糊。
- 调色风格名：poster-clash-flat。

## 五、质感与瑕疵参数

- 主纹理：数字原生纯平色面（0 档）。
- 次纹理：贴纸式轻微歪斜（1 档）。
- 颗粒等级：0（prompt 词：flat solid fills, zero blur）；边缘品质：均匀黑描边直角；做旧等级：无。

## 六、形状与线条

- 2-4px 均匀黑描边包裹一切组件；直角或极小圆角。
- 元素轻微歪斜贴纸感；组件密而不叠、每个都有黑边隔离。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：flat digital-native UI graphics with thick black outlines and hard offset solid shadows
- 表面处理：纯平数字面，禁一切质感模拟。

## 八、构图版式

- 卡片网格但刻意错位/越界；超大号标题字占 30% 画面。
- HUD 层感强；按钮大如标语牌。

## 九、字体图文

- 标题：站酷高端黑 / 思源黑体 Heavy（超大标语字）；正文：思源黑体 Bold。
- 图内文字政策：图像生成默认 "no text"，大字由渲染层以卡片组件叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "neubrutalism web design aesthetic, bold flat UI cards with thick uniform black outlines and hard offset solid black shadows with zero blur, clashing high-saturation palette of poster yellow, hot pink and electric blue on white cards, oversized blunt typography as a graphic element, slightly tilted sticker-like components breaking the grid, raw honest anti-corporate energy, sharp corners and chunky buttons, flat solid fills with no gradients, playful bulletin-board layout, crisp digital-native rendering, no soft shadows, no glassmorphism, no photorealism"
- 负面短语："no soft blurred shadows, no gradients, no glassmorphism, no rounded pill corners everywhere, no muted corporate palette, no 3D render, no texture grain, no thin delicate lines, no minimal white space luxury, no watermark"
- 色板行："Palette: poster yellow #FFDE59, structure black #111111, card white #FFFFFF, hot pink #FF90E8, electric blue #4D61FF, mint teal #4DE1C1"
- 冲突禁词：soft shadows / gradient / glassmorphism / muted corporate / thin lines / 3d render。

## 十一、动效倾向

- 能量档位：high；缓动人格：标语牌拍击派——power4.out 拍上落位带一次 2° 歪斜回正，影子同步位移。
- 入场：ent-slide-fade（卡片甩上桌）、ent-pop-scale（按钮砰然出现）；转场：trn-hard-cut 翻牌 + trn-wipe-mask 大色块扫屏。
- 动效禁忌：柔和叠化、模糊运动、优雅缓滑——粗鲁即诚实。

## 十二、禁止项与验收清单

- 禁止：柔和模糊投影／渐变与玻璃质感／纤细线条／低饱和高级灰。
- [ ] 1. 一切组件有 2-4px 均匀黑描边。
- [ ] 2. 影子为硬偏移实心纯黑、零模糊。
- [ ] 3. 冲突色高饱和高明度，黑白承担结构。
- [ ] 4. 标题字超大，元素带贴纸歪斜。
- [ ] 5. 无渐变、无玻璃、无柔影。
`,
    builtIn: true,
  },
  {
    id: 'gd-solarpunk-eco-city',
    name: '太阳朋克绿城',
    nameEn: 'Solarpunk Eco-Future',
    category: '数字艺术',
    description:
      '白色曲线建筑披满垂直森林与光伏花瓣，风筝般的飞艇掠过运河上空——一个阳光下运转的绿色未来。新艺术曲线、三层绿色、斑驳阳光与染绿的软影。希望、生机，暖调的田园科技愿景。',
    suitableFor: '可再生能源、城市生态与绿色建筑、气候解决方案、农业与食物系统、可持续交通',
    palette: {
      bg: '#F5F9EA',
      primary: '#3E8A5A',
      secondary: '#7FBF5A',
      accent: ['#E8A03C', '#5EB8D9'],
    },
    fonts: { display: '思源宋体 Medium（新艺术曲线衬线气质）', body: '思源黑体 / 霞鹜文楷' },
    mood: ['希望', '生机', '田园科技', '暖'],
    forbidden: [
      '禁止灰暗反乌托邦元素（烟霾/废墟/铁丝网）',
      '禁止建筑与植物分离（必须共生咬合）',
      '禁止夜景霓虹化（阳光是主角）',
      '禁止冷灰混凝土占主导',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '生长舒展派：power2.out 如藤蔓舒展，元素入场带植物生长的顺滑弧线',
      entranceStyle: '线条生长（ent-draw-on）藤蔓与曲线建筑长出 + 自下升起（ent-rise）绿塔拔地生长',
      transitionStyle: '元素继承（trn-match-carry）飞艇/水鸟牵引换景 + 散焦叠化（trn-defocus-dissolve）树影斑驳过渡',
      notes: '树影斑驳 amb-breathing 缓慢摇曳；飞艇风筝 amb-float-drift 常驻天空；水面反射跟随主体运动加倍生机',
    },
    mediumClaim: 'painterly eco-future illustration with lush vegetation, soft clean architecture and translucent greenhouse glass',
    texture: {
      heroTexture: '柔和数字绘画植被（soft painterly foliage）',
      secondary: ['玻璃温室透明质感（1 档）', '轻微颗粒'],
      grainLevel: 1,
      grainPromptWord: 'soft painterly texture, airy clean light',
      edgeQuality: '无描边或极细暖褐线，有机曲线轮廓',
      agingLevel: 'none（崭新的未来）',
    },
    lighting: {
      model: '正午高角度阳光 + 树影斑驳（dappled light）；一切明亮通透',
      shadow: '阴影染绿不发灰（green-tinted soft shadows）',
      gradeName: 'high-key-dappled-green',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'solarpunk eco-future illustration, white organic architecture with art nouveau curves overgrown with vertical forests and gardens, golden photovoltaic petals and wind flowers on rooftops, canals reflecting bright dappled sunlight, airships and kites in a clear sky, lush painterly vegetation in three green layers, warm sandstone and translucent greenhouse glass, hopeful utopian daylight mood, green-tinted soft shadows, harmonious technology-and-nature integration, high-key palette, no dystopian grime, no gray concrete dominance',
      negativePrompt:
        'no dystopian mood, no gray concrete dominance, no neon cyberpunk night, no pollution haze, no dead vegetation, no military elements, no dark storm sky, no glossy corporate UI, no photorealism, no text, no watermark',
      paletteLine:
        'Palette: skylight cream-green #F5F9EA, canopy green #7FBF5A, deep leaf green #3E8A5A, warm sandstone #F2D8A0, canal blue #5EB8D9, photovoltaic gold #E8A03C',
      bannedWords: ['dystopian', 'concrete dominance', 'neon night', 'pollution', 'military', 'storm sky'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5F9EA',
        '--primary': '#3E8A5A',
        '--secondary': '#7FBF5A',
        '--accent': '#E8A03C',
        '--accent-2': '#5EB8D9',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    firstImpression: {
      oneLiner: '希望而生机，像一座在正午阳光下呼吸的绿色未来城',
      priceFeel: 'premium',
      noiseFeel: 'balanced',
      timeFeel: 'futuristic',
      edgeFeel: 'gentle',
      promptWords: 'hopeful utopian daylight, thriving biophilic abundance, airy transparent optimism',
    },
    temperature: {
      axis: 'warm',
      register: 'noon-utopia-warm',
      kelvinHint: 'high noon sunlight',
      promptWords: 'bright dappled sunlight over cream-green skylight tones',
    },
    surface: {
      finish: 'satin',
      tactileWord: 'soft painterly foliage and smooth plaster',
      imperfection: 'gentle painterly texture only',
      promptWords: 'lush painterly vegetation, translucent greenhouse glass, soft clean architecture',
    },
    referenceAnchors: [
      { term: 'solarpunk illustration movement', type: 'genre', strength: 'primary', legality: 'safe', contentLeak: '会带出飞艇、风筝与运河水城母题，是身份证可保留；注意防止漂向 cottagecore 乡村化，需保留城市尺度' },
      { term: 'art nouveau architectural curves', type: 'movement', strength: 'secondary', legality: 'safe', contentLeak: '可能追加铸铁花窗与装饰边框，建筑主体需保持白色轻质现代材料' },
    ],
    lightingScript: {
      keySource: 'high noon sun',
      direction: 'top-down through canopy',
      quality: 'soft',
      fillAndShadow: 'green-tinted soft shadows, never gray, bounced light from canals',
      rim: 'sun glints on photovoltaic gold',
      atmosphere: 'crystal-clean pollution-free air',
      contrastRatio: 'high-key 3:1 airy field',
      promptLine: 'noon dappled sunlight through leaves, green-tinted transparent shadows, canal reflections doubling the light',
    },
    feelLexicon: [
      { feel: '共生生长', channel: 'composition', promptPhrase: 'white organic architecture interlocked one-to-one with vertical forests', avoidWords: ['concrete dominance', 'barren facade'] },
      { feel: '光伏田园', channel: 'color', promptPhrase: 'golden photovoltaic petals glinting among three layers of green', avoidWords: ['neon', 'gray industrial'] },
      { feel: '轻盈通勤', channel: 'composition', promptPhrase: 'airships and kites drifting in the upper third of a clear sky', avoidWords: ['fighter jets', 'smog'] },
    ],
    negativeDiscipline: [
      { avoid: 'dystopian grime', insteadSay: 'hopeful thriving utopian daylight', severity: 'hard' },
      { avoid: 'gray concrete dominance', insteadSay: 'white curved architecture wrapped in living green', severity: 'hard' },
      { avoid: 'neon cyberpunk night', insteadSay: 'bright noon eco-city under a clear sky', severity: 'hard' },
    ],
    consistencyRecipe:
      '每图重申不变项：天光米绿 #F5F9EA、三层绿 50% 占比、光伏金仅给太阳能设施、阴影染绿、留 1/3 天空。同系列冻结建筑曲线语法与航空器种类；同批生成并冻结 model/size/quality；修改时声明 keep biophilic palette and dappled noon light, change only the district scene。',
    design: `# DESIGN：太阳朋克绿城（gd-solarpunk-eco-city）v1.0

## 一、风格宣言与定位

- 第一眼感觉：白色曲线建筑披满垂直森林与光伏花瓣，风筝般的飞艇掠过运河上空——一个阳光下运转的绿色未来。
- 来源考证：2008 年博客圈提出、2014 年《Solarpunk: Ecological and Fantastical Stories》选集定型的乐观未来主义运动；视觉锚点包括新艺术运动曲线 + 光伏建筑 + 垂直森林（常引 Imperial Boy 的东方水城插画与 Chobani 2021 动画广告），2024-26 随亲生物设计浪潮成为气候叙事默认美学。
- 一句话 DNA：白色有机曲线建筑 + 垂直森林共生 + 光伏金与斑驳阳光。
- 温度性格：暖；希望、生机、田园科技。
- 适用：可再生能源、城市生态与绿色建筑、气候解决方案、农业与食物系统、可持续交通；不适用：反乌托邦警示、暗黑悬疑题材。
- 与库内近邻差异：ds-frutiger-aero 是 2000s 光泽 UI 的「科技表面+自然物」拼合；本条是插画级生态建筑世界观——无按钮无玻璃 UI，讲的是城市与制度层面的绿色未来。

## 二、复刻钥匙（身份证三把）

- ① 白色有机曲线建筑 + 垂直森林共生：建筑与植物 1:1 咬合生长。
- ② 光伏金点缀 + 正午斑驳阳光：金色只给太阳能设施与阳光高光。
- ③ 三层绿色（亮草/中叶/深荫）+ 高明度通透色域，阴影染绿不发灰。

## 三、色彩系统

| 角色 | 色值 | 用途 |
|---|---|---|
| 背景 | #F5F9EA | 天光米绿 |
| 主色 | #3E8A5A | 深叶绿 |
| 次色 | #7FBF5A | 植被绿 |
| 强调一 | #E8A03C | 光伏金 |
| 强调二 | #5EB8D9 | 运河青 |

- 色彩规律：#F2D8A0 暖砂石做建筑底；绿色系分 3 层占 50%；全域高明度中饱和、无脏色。

## 四、光线模型

- 光照模型：正午高角度阳光 + 树影斑驳（dappled light）。
- 阴影规则：阴影染绿不发灰；一切明亮通透。
- 调色风格名：high-key-dappled-green。

## 五、质感与瑕疵参数

- 主纹理：柔和数字绘画植被（2 档）。
- 次纹理：玻璃温室透明质感（1 档）、轻微颗粒（1 档）。
- 颗粒等级：1（prompt 词：soft painterly texture, airy clean light）；边缘品质：有机曲线轮廓；做旧等级：无。

## 六、形状与线条

- 新艺术式有机曲线（建筑轮廓如植物茎叶生长）；圆窗与拱廊。
- 风力花与光伏板做几何点缀；无描边或极细暖褐线。

## 七、材质媒介宣称

- mediumClaim（写进每个 prompt）：painterly eco-future illustration with lush vegetation, soft clean architecture and translucent greenhouse glass
- 表面处理：绘画感软面 + 温室玻璃透光，禁企业级光泽。

## 八、构图版式

- 中景城市全景或街道平视；建筑与植物咬合生长。
- 天空留 1/3 给飞艇/风筝等轻航空器；水面反射加倍生机。

## 九、字体图文

- 标题：思源宋体 Medium（新艺术曲线衬线气质）；正文：思源黑体 / 霞鹜文楷。
- 图内文字政策：图像生成默认 "no text"，文字由渲染层叠加。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "solarpunk eco-future illustration, white organic architecture with art nouveau curves overgrown with vertical forests and gardens, golden photovoltaic petals and wind flowers on rooftops, canals reflecting bright dappled sunlight, airships and kites in a clear sky, lush painterly vegetation in three green layers, warm sandstone and translucent greenhouse glass, hopeful utopian daylight mood, green-tinted soft shadows, harmonious technology-and-nature integration, high-key palette, no dystopian grime, no gray concrete dominance"
- 负面短语："no dystopian mood, no gray concrete dominance, no neon cyberpunk night, no pollution haze, no dead vegetation, no military elements, no dark storm sky, no glossy corporate UI, no photorealism, no text, no watermark"
- 色板行："Palette: skylight cream-green #F5F9EA, canopy green #7FBF5A, deep leaf green #3E8A5A, warm sandstone #F2D8A0, canal blue #5EB8D9, photovoltaic gold #E8A03C"
- 冲突禁词：dystopian / concrete dominance / neon night / pollution / military / storm sky。

## 十一、动效倾向

- 能量档位：medium；缓动人格：生长舒展派——power2.out 如藤蔓舒展，元素入场带植物生长弧线。
- 入场：ent-draw-on（藤蔓与曲线建筑长出）、ent-rise（绿塔拔地生长）；转场：trn-match-carry 飞艇牵引换景 + trn-defocus-dissolve 树影过渡。
- 动效禁忌：机械硬切、阴郁慢镜、故障噪声——这是运转良好的绿色机器。

## 十二、禁止项与验收清单

- 禁止：灰暗反乌托邦元素／建筑与植物分离／夜景霓虹化／冷灰混凝土主导。
- [ ] 1. 建筑与植物共生咬合，无光秃立面。
- [ ] 2. 三层绿色占约 50%，阴影染绿。
- [ ] 3. 金色只给光伏设施与阳光高光。
- [ ] 4. 高明度通透，无烟霾无脏色。
- [ ] 5. 天空有轻航空器，阳光是主角。
`,
    builtIn: true,
  },
]
