import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 N：建筑与空间美学 10 式（ar- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集N-建筑空间.md
// promptKit.styleSuffix 逐字取自报告（在世建筑师已用属性词规避，已故者与建筑物名可入提示词），
// 为锁定区禁止同义改写；design 为 12 章 DESIGN.md：来源考证进宣言、复刻钥匙单独成节。
// 本批统一媒介宣称为「建筑摄影级空间写实」，与库内图解/排印/摄影调色系天然分层。
// 本文件由风格库写入代理填充。

export const ARCHITECTURE_SPACE_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'ar-brutalist-beton',
    name: '粗野主义清水巨构',
    nameEn: 'Brutalist Béton Brut',
    category: '建筑空间',
    description:
      '一座灰色混凝土巨舰压在阴天下，成百个深阴影阳台排成军阵，墙面留着木板模的年轮和凿痕。冷峻诚实的纪念碑式乌托邦，用三层混凝土肌理与体量压迫感说话。',
    suitableFor: '城市化与社会住宅、战后重建史、混凝土材料学、公共空间设计、建筑遗产保护与「丑陋建筑」争议',
    palette: {
      bg: '#C9CDCF',
      primary: '#33302B',
      secondary: '#8F8A80',
      accent: ['#A9452F', '#B4ADA1'],
    },
    fonts: { display: '思源黑体 Heavy（混凝土般粗壮的几何无衬线）', body: '思源黑体 Regular' },
    mood: ['纪念碑', '诚实', '粗粝', '乌托邦'],
    forbidden: [
      '禁止混凝土光滑如新（板模痕与风化是本体）',
      '禁止大面积饱和色（彩色只准藏进阳台侧板与门窗内侧）',
      '禁止玻璃幕墙混入（那是另一个现代主义）',
      '禁止用雾遮体量（肌理必须清晰，与雾中巨物划界）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '混凝土配重派：power2.out 重物落定，起步沉收尾稳，零弹跳零过冲',
      entranceStyle: '上升入场（ent-rise）如体量自地面浇筑升起 + 遮罩揭示（ent-mask-reveal）沿阳台阴影格逐块显形',
      transitionStyle: '硬切（trn-hard-cut）配大体量正拍 + 世界横移（trn-world-pan）沿立面模数平移换幕',
      notes:
        '运镜以缓慢仰视推近（cam-push-in）为主；重复阳台阵列用 cho-stagger-list 等距错峰点亮；禁手持晃动与弹性缓动——一切运动像起重机吊装一样稳',
    },
    mediumClaim: 'crisp architectural documentary photography, medium-format film with tactile concrete texture',
    texture: {
      heroTexture: '板模木纹+凿毛骨料+风化污渍的三层混凝土肌理',
      secondary: ['深退台阳台的重复阴影阵列', '浇筑接缝与模数分格线'],
      grainLevel: 1,
      grainPromptWord: 'subtle documentary film grain',
      edgeQuality: '刀切平直的体量轮廓，细节全在表面肌理起伏',
      agingLevel: 'heavy（风化污渍与水痕 2 档，岁月即可信度）',
    },
    lighting: {
      model: '阴天漫射天光为主，深退台阳台自造强烈明暗节奏（overcast diffuse skylight, deep recessed shadows）',
      shadow: '阳台深槽近黑硬影成阵列节奏，侧光时板模肌理起伏毕现',
      gradeName: 'overcast-beton-gray',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        "brutalist concrete megastructure in the spirit of the Barbican Estate and Le Corbusier's Unite d'Habitation, monumental beton brut towers and terraces, board-marked and bush-hammered concrete with visible formwork seams and exposed aggregate, deep repeating balconies casting strong shadow rhythms, elevated walkways, sculptural rooftop vents and stair towers, overcast diffuse daylight on weathered gray concrete, small primary-color accents recessed in loggias, heroic low-angle perspective with tiny human figures for scale, raw honest materiality, massive geometric repetition, postwar social-housing utopia mood, muted gray palette with warm undertones, crisp architectural documentary photography",
      negativePrompt:
        'no glossy new concrete, no smooth plaster walls, no glass curtain-wall skyscraper, no bright cheerful colors, no overgrown vegetation, no fog hiding the building, no neon lights, no cartoon style, no ornament, no text, no watermark',
      paletteLine:
        'Palette: overcast sky gray #C9CDCF, weathered concrete #8F8A80, warm formwork gray #B4ADA1, deep shadow gray #57534B, corridor near-black #33302B, Corbusier red #A9452F',
      bannedWords: ['glossy new concrete', 'glass curtain wall', 'bright cheerful colors', 'vegetation', 'fog', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C9CDCF',
        '--primary': '#33302B',
        '--secondary': '#8F8A80',
        '--accent': '#A9452F',
        '--accent-2': '#B4ADA1',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：粗野主义清水巨构（ar-brutalist-beton）v1.0

## 一、风格宣言

- 第一眼感觉：一座灰色混凝土巨舰压在阴天下，成百个深阴影阳台排成军阵，墙面留着木板模的年轮和凿痕。
- 来源考证：源于柯布西耶 1947-1952 马赛公寓（Unité d'Habitation）的 béton brut（清水混凝土）——战后钢材短缺被迫裸露浇筑混凝土，反成流派命名来源；伦敦 Barbican Estate（Chamberlin, Powell and Bon 设计，1963-1982 建成，2001 列入 II 级保护）把板模浇筑+人工凿毛（露出花岗骨料）推到工艺巅峰。参考链接：ArchDaily「AD Classics: Barbican Estate」（https://www.archdaily.com/790453/ad-classics-barbican-estate-london-chamberlin-powell-bon）、柯布西耶基金会马赛公寓项目页（fondationlecorbusier.fr）。
- 一句话 DNA：真实混凝土的三层肌理+深阳台阴影阵列的纪念碑体量诗。
- 温度与性格：冷｜纪念碑式、诚实、粗粝的乌托邦理想主义。
- 与库内近邻差异：gd-neubrutalism-web 是网页 UI 组件语法（黑描边+硬偏移影）仅借「粗野」一词；ds-bauhaus/bauhaus-print 是纸面海报的几何排印；cn-villeneuve-monolith 靠雾与单色渐变藏形——本条肌理必须清晰，是建成实体的材料美学。
- 适用：城市化与社会住宅、战后重建史、混凝土材料学、公共空间、遗产保护争议；不适用：轻快明亮与奢华精致题材。

## 二、复刻钥匙

1. 板模木纹+凿毛骨料+风化污渍的三层混凝土肌理——混凝土必须「有年轮」。
2. 深退台阳台的重复阴影阵列，模数单元成百次复制出军阵节奏。
3. 阴天灰阶+小面积柯布红点缀+仰视英雄机位与微小人影尺度对比。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C9CDCF | overcast sky gray | 阴天天光灰底 |
| 主色 | #33302B | corridor near-black | 廊道近黑与文字压秤 |
| 次色 | #8F8A80 | weathered concrete | 风化混凝土主灰 |
| 强调一 | #A9452F | Corbusier red | 柯布红藏进阳台侧板 |
| 强调二 | #B4ADA1 | warm formwork gray | 板模亮面暖灰 |

- 规律：灰阶占 85% 以上、从暖灰到近黑切 4 档（另含深槽阴影灰 #57534B）；饱和色只允许小面积藏在阳台侧板与门窗内侧（马赛公寓语法）；天空永远低饱和阴灰，让混凝土肌理当主角。

## 四、光线模型

- 模型：阴天漫射光为主，深退台阳台自造强烈明暗节奏；侧光时板模肌理起伏毕现；无任何人工辉光。
- 英文描述词：overcast diffuse skylight, deep recessed shadows from repeated balconies, raking side light revealing formwork texture。
- 调色名：overcast-beton-gray。

## 五、质感与年代伪影

- 板模木纹肌理 3 档（board-marked concrete, visible formwork grain）；凿毛骨料 2 档（bush-hammered exposed aggregate）；风化污渍 2 档（weathering streaks, water stains）；颗粒 1 档。
- 边缘品质：轮廓刀切平直，细节全在表面肌理；做旧等级：heavy——风化是可信度不是缺陷。
- 年代伪影：无媒介伪影（风化属于建筑本体而非胶片）。

## 六、画幅与构图律

- 仰视低机位英雄透视为默认机位；立面正拍强调模数重复但保留透视纵深（与均质网格摄影划界）。
- 画面底部放微小人影做尺度对比；高架步道与多层地面制造纵深层次。
- 留白即天空：低饱和阴灰天占上部四分之一到三分之一。

## 七、图形与材质语言

- 巨型正交体量+重复模数单元（阳台、窗洞成百次复制）；粗壮架空柱（pilotis）、雕塑感屋顶烟囱与楼梯塔。
- 材质隐喻：raw béton brut, board-marked texture, exposed aggregate, weathered stains——一切像直接从模板里脱出来的。

## 八、媒介宣称

- mediumClaim：crisp architectural documentary photography, medium-format film with tactile concrete texture。
- 表面处理：粗粝哑光，禁高光泽与塑料感；建筑摄影级空间写实，与图解/插画系血统分层。

## 九、字体图文

- 标题：思源黑体 Heavy（混凝土般粗壮的几何无衬线）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，用粗壮字重呼应体量感。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "brutalist concrete megastructure in the spirit of the Barbican Estate and Le Corbusier's Unite d'Habitation, monumental beton brut towers and terraces, board-marked and bush-hammered concrete with visible formwork seams and exposed aggregate, deep repeating balconies casting strong shadow rhythms, elevated walkways, sculptural rooftop vents and stair towers, overcast diffuse daylight on weathered gray concrete, small primary-color accents recessed in loggias, heroic low-angle perspective with tiny human figures for scale, raw honest materiality, massive geometric repetition, postwar social-housing utopia mood, muted gray palette with warm undertones, crisp architectural documentary photography"
- 负面短语："no glossy new concrete, no smooth plaster walls, no glass curtain-wall skyscraper, no bright cheerful colors, no overgrown vegetation, no fog hiding the building, no neon lights, no cartoon style, no ornament, no text, no watermark"
- 色板行："Palette: overcast sky gray #C9CDCF, weathered concrete #8F8A80, warm formwork gray #B4ADA1, deep shadow gray #57534B, corridor near-black #33302B, Corbusier red #A9452F"
- 冲突禁词：glossy new concrete / glass curtain wall / bright cheerful colors / vegetation / fog / neon。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：混凝土配重派——power2.out 重物落定，起步沉收尾稳，零弹跳零过冲。
- 入场：ent-rise 体量自地面浇筑升起、ent-mask-reveal 沿阳台阴影格逐块显形。
- 转场：trn-hard-cut 大体量正拍硬切、trn-world-pan 沿立面模数平移换幕。
- 运镜与编排：cam-push-in 缓慢仰视推近；重复阳台阵列用 cho-stagger-list 等距错峰点亮。
- 禁忌：手持晃动、弹性过冲、轻快节奏——一切运动像起重机吊装一样稳。

## 十二、禁止项与验收清单

- 禁止混凝土光滑如新；禁止大面积饱和色；禁止玻璃幕墙混入；禁止用雾遮体量。
- [ ] 1. 混凝土面可见板模木纹或凿毛骨料，非光滑新浇。
- [ ] 2. 吸管抽查 3 处均落在灰阶家族，饱和色仅小面积藏于阳台侧板。
- [ ] 3. 存在重复模数单元（阳台/窗洞）形成的阴影阵列节奏。
- [ ] 4. 天空为低饱和阴灰，无晴空万里也无雾遮体量。
- [ ] 5. 机位为仰视或平视透视，画面有微小人影或等价尺度参照。
`,
    builtIn: true,
  },
  {
    id: 'ar-concrete-light-chapel',
    name: '光之清水混凝土',
    nameEn: 'Silken Concrete Light',
    category: '建筑空间',
    description:
      '黑暗的混凝土房间里，一道十字形的光从墙上裂开，灰墙细腻得像丝绸，空间安静得能听见光。静谧精密的禁欲神圣感——暗是光的容器，光形是唯一焦点。',
    suitableFor: '光学与光的行为、空间心理学与冥想、混凝土工艺与材料科学、极简主义哲学、宗教空间的人类学',
    palette: {
      bg: '#1B1C1E',
      primary: '#C8C6C0',
      secondary: '#9A988F',
      accent: ['#F3EFE2', '#4C3D2E'],
    },
    fonts: { display: '思源宋体 Light（禁欲细字，如光缝般精确）', body: '思源黑体 Light' },
    mood: ['静谧', '精密', '禁欲', '神圣'],
    forbidden: [
      '禁止混凝土出现粗粝凿毛与污渍（丝绸质感是身份证，粗糙即滑向粗野主义）',
      '禁止多开窗（光必须唯一且成形）',
      '禁止把房间照亮（暗是光的容器）',
      '禁止装饰物与家具堆叠（空即内容）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '光行僧派：power1.inOut 极缓滑行，如光斑在混凝土上爬行，全程无突变',
      entranceStyle: '模糊聚焦（ent-blur-focus）从暗中浮现 + 遮罩揭示（ent-mask-reveal）如光缝自墙面拉开',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）暗部过渡 + 入黑转场（trn-dip-black）章节间沉入黑暗再亮起',
      notes:
        '运镜仅一点对称缓推（cam-push-in）；强调用 emp-tome-e 静止长凝；氛围层 amb-breathing 极微明度呼吸模拟光斑爬行；禁一切快速运动与弹跳',
    },
    mediumClaim: 'long-exposure architectural photography, large-format capture with silky tonal gradation',
    texture: {
      heroTexture: '丝绸级清水混凝土面，板模接缝与螺栓孔等距成阵',
      secondary: ['旧脚手架木地板的深褐低区', '光缝边缘的微晕光雾'],
      grainLevel: 0,
      grainPromptWord: 'grain-free silky tonal surface',
      edgeQuality: '精确正交的切口边缘，光形轮廓锐利而边缘微晕',
      agingLevel: 'none（混凝土精密如绢，无风化无污渍）',
    },
    lighting: {
      model: '全暗空间+单一开口进光，光缝过曝发光（single-aperture daylight in a dark volume, glowing light slit）',
      shadow: '明暗对比极大但过渡如丝，暗部占画 60% 以上',
      gradeName: 'silken-light-cross',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'minimalist Japanese concrete chapel interior, silky smooth cast-in-place concrete walls with precise formwork joint lines and neat tie-hole grids, a glowing cruciform slit of daylight cutting floor-to-ceiling through the dark altar wall, luminous haze spilling across polished concrete, shadow gradations from near-black to silver gray, dark reclaimed-wood floor boards, one geometric light opening as the only ornament, serene emptiness and monastic stillness, precise orthogonal geometry, quiet meditative sacred atmosphere, cool muted palette warmed only by the light itself, long-exposure architectural photography calm',
      negativePrompt:
        'no rough aggregate concrete, no ornament beyond the single light opening, no furniture clutter, no warm cozy lamps, no colorful accents, no bright evenly lit room, no graffiti or weathering stains, no people crowds, no gothic church elements, no text, no watermark',
      paletteLine:
        'Palette: silken concrete #C8C6C0, mid gray #9A988F, shaded deep gray #55534E, chapel near-black #1B1C1E, warm light cross #F3EFE2, reclaimed wood brown #4C3D2E',
      bannedWords: ['rough aggregate', 'furniture clutter', 'cozy lamps', 'colorful accents', 'evenly lit', 'gothic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1B1C1E',
        '--primary': '#C8C6C0',
        '--secondary': '#9A988F',
        '--accent': '#F3EFE2',
        '--accent-2': '#4C3D2E',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.25,
    },
    design: `# DESIGN：光之清水混凝土（ar-concrete-light-chapel）v1.0

## 一、风格宣言

- 第一眼感觉：黑暗的混凝土房间里，一道十字形的光从墙上裂开，灰墙细腻得像丝绸，整个空间安静得能听见光。
- 来源考证：血统为安藤忠雄（1941-，在世，提示词全用属性词规避）；圣典是 1989 年大阪茨木「光之教堂」——三个 5.9m 混凝土立方体被 15° 斜墙刺穿，祭坛后整面墙切出通高通宽的十字缝，光缝与板模接缝严格对齐；墙厚 38cm，地板与座椅用施工脚手架旧木。现浇工艺精密到「丝绸质感」，与粗野主义的粗粝凿毛判然两途。参考链接：ArchDaily「AD Classics: Church of the Light」（https://www.archdaily.com/101260/ad-classics-church-of-the-light-tadao-ando）、维基 Church of the Light 词条（en.wikipedia.org/wiki/Church_of_the_Light）。
- 一句话 DNA：全暗容器里唯一的几何光形——丝绸混凝土上的光之仪式。
- 温度与性格：中性偏冷｜静谧、精密、禁欲的神圣感。
- 与库内近邻差异：与 ar-brutalist-beton 同为混凝土但两极——丝面精密+光的仪式 vs 纪念碑重量+粗粝肌理；cn-kubrick-onepoint 是广角无菌恐惧的电影镜头语法；ma-minimal-white 是纸面排版的留白——本条是可走进去的物理暗室。
- 适用：光学、冥想空间、混凝土工艺、极简哲学、宗教空间人类学；不适用：热闹多彩与信息密集题材。

## 二、复刻钥匙

1. 丝绸级清水混凝土+等距螺栓孔网格（每块板模 6 孔 P-con 圆点成阵）。
2. 全暗空间里唯一的几何光形（十字/缝/矩形）——光缝过曝发光、边缘微晕。
3. 近黑到银灰的 5 档丝滑灰阶+一点对称静观构图，暗部占画 60% 以上。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1B1C1E | chapel near-black | 堂内近黑暗部底色 |
| 主色 | #C8C6C0 | silken concrete | 绢面混凝土亮灰 |
| 次色 | #9A988F | mid gray | 混凝土中灰过渡 |
| 强调一 | #F3EFE2 | warm light cross | 光十字暖白（唯一的「颜色」） |
| 强调二 | #4C3D2E | reclaimed wood brown | 旧脚手木深褐低区 |

- 规律：灰阶从近黑到亮银切 5 档（另含阴面深灰 #55534E）、占画面 90%；唯一的「颜色」是光本身的暖白；木色只出现在地板低区；无任何装饰色。

## 四、光线模型

- 模型：全暗空间+单一开口进光；光缝过曝发光、边缘微晕，光斑在混凝土上缓慢爬行；明暗对比极大但过渡如丝。
- 英文描述词：single-aperture daylight in a dark volume, glowing overexposed light slit, soft luminous haze on polished concrete, extreme but silky tonal gradation。
- 调色名：silken-light-cross。

## 五、质感与年代伪影

- 丝绸级清水混凝土 3 档（silky smooth cast-in-place concrete）；板模接缝+螺栓孔网格 2 档（formwork joint lines, tie-hole grid）；旧木地板 1 档；颗粒 0-1 档。
- 边缘品质：精确正交的切口边缘，光形轮廓锐利而边缘微晕；做旧等级：none——混凝土精密如绢。
- 年代伪影：无。

## 六、画幅与构图律

- 正对光缝的一点对称构图为默认；或斜 45° 让光斑拉长变形。
- 人物以背影剪影极小出现；大面积暗部占画 60% 以上，光形是唯一焦点。
- 开口极少而精确——一道缝、一个矩形，切口即构图。

## 七、图形与材质语言

- 严格正交几何+一道打破秩序的斜墙；墙面被板模模数划成规则网格（螺栓孔等距成阵）。
- 材质隐喻：silken polished concrete, precise formwork joints, neat tie-hole pattern, dark reclaimed wood——精密是禁欲的表达。

## 八、媒介宣称

- mediumClaim：long-exposure architectural photography, large-format capture with silky tonal gradation。
- 表面处理：绢面哑光，禁粗糙骨料与污渍；建筑摄影级空间写实，暗部保留丝滑层次。

## 九、字体图文

- 标题：思源宋体 Light（禁欲细字，如光缝般精确）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，字距放宽呼应空间的静。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "minimalist Japanese concrete chapel interior, silky smooth cast-in-place concrete walls with precise formwork joint lines and neat tie-hole grids, a glowing cruciform slit of daylight cutting floor-to-ceiling through the dark altar wall, luminous haze spilling across polished concrete, shadow gradations from near-black to silver gray, dark reclaimed-wood floor boards, one geometric light opening as the only ornament, serene emptiness and monastic stillness, precise orthogonal geometry, quiet meditative sacred atmosphere, cool muted palette warmed only by the light itself, long-exposure architectural photography calm"
- 负面短语："no rough aggregate concrete, no ornament beyond the single light opening, no furniture clutter, no warm cozy lamps, no colorful accents, no bright evenly lit room, no graffiti or weathering stains, no people crowds, no gothic church elements, no text, no watermark"
- 色板行："Palette: silken concrete #C8C6C0, mid gray #9A988F, shaded deep gray #55534E, chapel near-black #1B1C1E, warm light cross #F3EFE2, reclaimed wood brown #4C3D2E"
- 冲突禁词：rough aggregate / furniture clutter / cozy lamps / colorful accents / evenly lit / gothic。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：光行僧派——power1.inOut 极缓滑行，如光斑在混凝土上爬行，全程无突变。
- 入场：ent-blur-focus 从暗中浮现、ent-mask-reveal 如光缝自墙面拉开。
- 转场：trn-defocus-dissolve 暗部叠化、trn-dip-black 章节间沉入黑暗再亮起。
- 强调与氛围：emp-tome-e 静止长凝；amb-breathing 极微明度呼吸模拟光斑爬行；运镜仅一点对称缓推（cam-push-in）。
- 禁忌：快速运动、弹跳过冲、多光源乱闪——静止本身就是动效。

## 十二、禁止项与验收清单

- 禁止粗粝凿毛与污渍；禁止多开窗；禁止把房间照亮；禁止装饰物与家具堆叠。
- [ ] 1. 混凝土面丝滑细腻，板模接缝与螺栓孔成规则阵列。
- [ ] 2. 画面只有一个几何光形开口，光缝过曝发光。
- [ ] 3. 暗部占画 60% 以上，灰阶从近黑到银灰过渡如丝。
- [ ] 4. 无家具堆叠无装饰色，空间近乎空无。
- [ ] 5. 构图一点对称或 45° 斜切，光形是唯一视觉焦点。
`,
    builtIn: true,
  },
  {
    id: 'ar-weightless-white-pavilion',
    name: '白色轻盈浮亭',
    nameEn: 'Weightless White Pavilion',
    category: '建筑空间',
    description:
      '一片白色屋顶像纸一样浮在草坪上，撑着它的柱子细得不像承重，玻璃弯成弧线，室内室外分不清界限。轻盈透明的民主开放感，安静而略带失重的梦。',
    suitableFor: '玻璃与透明材料科学、轻结构力学、公共建筑与空间民主性、边界与知觉心理学、极限工程',
    palette: {
      bg: '#FAFAF7',
      primary: '#82898C',
      secondary: '#D9DDDE',
      accent: ['#A9C0B1', '#EEF2F2'],
    },
    fonts: { display: '思源黑体 ExtraLight（细到视觉消失临界的极细无衬线）', body: '思源黑体 Light' },
    mood: ['轻盈', '透明', '民主', '失重'],
    forbidden: [
      '禁止柱子变粗（细到危险才是身份证）',
      '禁止强阴影与低调布光（无影奶白是空气本体）',
      '禁止暖黄室内光（冷调透明感崩塌）',
      '禁止实体绿植大面积入画（绿只能是玻璃里的倒影）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '悬浮气垫派：sine.inOut 匀缓漂移，无重量感落位，如玻璃上滑动的倒影',
      entranceStyle: '模糊聚焦（ent-blur-focus）如隔玻璃对焦浮现 + 滑入淡显（ent-slide-fade）水平薄屋顶线滑入',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）透明层间过渡 + 世界横移（trn-world-pan）沿水平长幅平移',
      notes:
        '运镜以水平缓移与 cam-pull-back 缓退为主；视差层 cho-parallax-layers 做玻璃透明叠透明；氛围 amb-float-drift 极轻漂浮；禁快切与重落地',
    },
    mediumClaim: 'soft slightly overexposed architectural photography, high-key digital capture with milky diffusion',
    texture: {
      heroTexture: '白涂钢与铝的无缝哑白面，纸薄构件',
      secondary: ['曲面玻璃的多层透明与模糊反射', '草坪映绿的环境倒影'],
      grainLevel: 0,
      grainPromptWord: 'clean grain-free high-key surface',
      edgeQuality: '极细的垂直线与水平薄线，构件细到视觉消失的临界',
      agingLevel: 'none（一切崭新无瑕，白必须纯净）',
    },
    lighting: {
      model: '全阴天式奶白漫射光，近乎无影（milky diffuse daylight, nearly shadowless high-key exposure）',
      shadow: '阴影淡到几乎不存在，高调轻微过曝',
      gradeName: 'milky-highkey-white',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'ethereal white minimalist Japanese pavilion architecture, paper-thin white steel columns supporting a floating flat roof slab, full-height curved glass walls dissolving the border between interior and garden, milky diffuse daylight with almost no shadows, white walls and pale gray floors, transparent and translucent layers overlapping like mist, blurred reflections of trees sliding across curved glass, a few slender white chairs as the only furniture, weightless museum lightness hovering over a green lawn, high-key palette of layered whites, serene democratic openness, soft slightly overexposed architectural photography',
      negativePrompt:
        'no heavy concrete mass, no thick columns, no dark moody shadows, no warm orange interior lighting, no ornate detail, no reflective chrome, no clutter, no colorful facade, no brick or wood structure, no text, no watermark',
      paletteLine:
        'Palette: pavilion white #FAFAF7, glass pale cyan #EEF2F2, aluminium light gray #D9DDDE, soft shadow gray #C4C9C9, lawn reflection green #A9C0B1, slender column gray #82898C',
      bannedWords: ['heavy concrete', 'thick columns', 'dark moody shadows', 'warm orange lighting', 'chrome', 'clutter'],
    },
    rendering: {
      cssVars: {
        '--bg': '#FAFAF7',
        '--primary': '#82898C',
        '--secondary': '#D9DDDE',
        '--accent': '#A9C0B1',
        '--accent-2': '#EEF2F2',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：白色轻盈浮亭（ar-weightless-white-pavilion）v1.0

## 一、风格宣言

- 第一眼感觉：一片白色屋顶像纸一样浮在草坪上，撑着它的柱子细得不像承重，玻璃弯成弧线，室内室外分不清界限。
- 来源考证：血统为 SANAA（妹岛和世+西泽立卫，1995 创立，2010 普利兹克奖；二人在世，提示词全用属性词规避）。圣典：金泽 21 世纪美术馆（2004，圆形曲面玻璃+白色体块如「玻璃海中的冰山」）、洛桑劳力士学习中心（2010，起伏连续楼板轻触地面）；标志语汇是纸一样薄的白钢柱、通高曲面玻璃、几乎无影的奶白漫射光。参考链接：ArchDaily「Spotlight: SANAA」（https://www.archdaily.com/798275/spotlight-sanaa）、丹麦建筑中心金泽 21 世纪美术馆专页（dac.dk）。
- 一句话 DNA：纸薄白柱撑起漂浮屋顶——近无影奶白光里的物理轻盈。
- 温度与性格：中性｜轻盈、透明、民主的开放感，安静而略带失重的梦。
- 与库内近邻差异：ma-minimal-white 是原研哉式纸面排版的「空」；cn-kawauchi-airy 是过曝胶片的摄影语法——本条是物理空间的轻，细柱、曲玻璃、浮屋顶都是可建造的构件，媒介是建筑本体。
- 适用：透明材料科学、轻结构力学、公共空间民主性、知觉心理学、极限工程；不适用：厚重深色与怀旧做旧题材。

## 二、复刻钥匙

1. 纸薄白柱+悬浮薄屋顶——构件细到视觉消失的临界。
2. 曲面玻璃的多层透明与模糊反射（透过一层玻璃拍另一层空间）。
3. 近无影的奶白高调曝光，白分三档（亭白/玻璃白/影白）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #FAFAF7 | pavilion white | 亭体纯白底 |
| 主色 | #82898C | slender column gray | 细柱深灰点与文字 |
| 次色 | #D9DDDE | aluminium light gray | 铝框浅灰 |
| 强调一 | #A9C0B1 | lawn reflection green | 草坪映绿（只在玻璃倒影中） |
| 强调二 | #EEF2F2 | glass pale cyan | 玻璃青白 |

- 规律：全域高明度低饱和，白分三档（亭白/玻璃白/影白 #C4C9C9）；阴影淡到几乎不存在；绿色只作为玻璃上的环境倒影出现，不实体入画。

## 四、光线模型

- 模型：全阴天式奶白漫射光，近乎无影；玻璃制造多层透明与模糊反射的景深；高调轻微过曝。
- 英文描述词：milky diffuse daylight, nearly shadowless high-key exposure, layered glass transparency and soft reflections。
- 调色名：milky-highkey-white。

## 五、质感与年代伪影

- 白涂钢与铝 1 档（matte white steel, slim aluminium frames）；曲面玻璃透明+反射 2 档（curved glass, layered transparency and blurred reflections）；颗粒 0 档。
- 边缘品质：极细的垂直线与水平薄线；做旧等级：none——白必须崭新纯净。
- 年代伪影：无。

## 六、画幅与构图律

- 水平长幅构图，屋顶薄线横贯画面；平视或极低机位强调「浮」。
- 透过一层玻璃拍另一层空间（透明叠透明）；人物稀疏如点，留大量空白。
- 无装饰无线脚——一切构件退到视觉消失临界，空气感即构图。

## 七、图形与材质语言

- 极细垂直线（纸薄白柱）+一条水平薄屋顶线；大半径缓和曲线（曲面玻璃、圆形平面）。
- 材质隐喻：paper-thin white columns, curved slumped glass, milky translucency, seamless white surfaces——轻到失重。

## 八、媒介宣称

- mediumClaim：soft slightly overexposed architectural photography, high-key digital capture with milky diffusion。
- 表面处理：哑白无缝，禁镀铬反射与暖色内光；建筑摄影级空间写实的高调曝光。

## 九、字体图文

- 标题：思源黑体 ExtraLight（细到视觉消失临界的极细无衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，字重极细、行距放宽。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "ethereal white minimalist Japanese pavilion architecture, paper-thin white steel columns supporting a floating flat roof slab, full-height curved glass walls dissolving the border between interior and garden, milky diffuse daylight with almost no shadows, white walls and pale gray floors, transparent and translucent layers overlapping like mist, blurred reflections of trees sliding across curved glass, a few slender white chairs as the only furniture, weightless museum lightness hovering over a green lawn, high-key palette of layered whites, serene democratic openness, soft slightly overexposed architectural photography"
- 负面短语："no heavy concrete mass, no thick columns, no dark moody shadows, no warm orange interior lighting, no ornate detail, no reflective chrome, no clutter, no colorful facade, no brick or wood structure, no text, no watermark"
- 色板行："Palette: pavilion white #FAFAF7, glass pale cyan #EEF2F2, aluminium light gray #D9DDDE, soft shadow gray #C4C9C9, lawn reflection green #A9C0B1, slender column gray #82898C"
- 冲突禁词：heavy concrete / thick columns / dark moody shadows / warm orange lighting / chrome / clutter。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：悬浮气垫派——sine.inOut 匀缓漂移，无重量感落位，如玻璃上滑动的倒影。
- 入场：ent-blur-focus 隔玻璃对焦浮现、ent-slide-fade 水平薄屋顶线滑入。
- 转场：trn-defocus-dissolve 透明层间叠化、trn-world-pan 沿水平长幅平移。
- 运镜与氛围：cam-pull-back 缓退展开空间；cho-parallax-layers 玻璃透明叠透明的视差；amb-float-drift 极轻漂浮。
- 禁忌：快切、重落地、弹跳——运动要轻得像没有质量。

## 十二、禁止项与验收清单

- 禁止柱子变粗；禁止强阴影与低调布光；禁止暖黄室内光；禁止实体绿植大面积入画。
- [ ] 1. 白柱纸薄、屋顶呈悬浮薄线，无粗壮结构件。
- [ ] 2. 画面近乎无影，高调轻微过曝，白分三档可辨。
- [ ] 3. 存在曲面玻璃的透明叠层或模糊倒影。
- [ ] 4. 绿色只出现在玻璃倒影中，无实体绿植大面积入画。
- [ ] 5. 水平长幅或低机位构图，人物稀疏如点、留白充足。
`,
    builtIn: true,
  },
  {
    id: 'ar-zaha-fluid-parametric',
    name: '扎哈流体参数化',
    nameEn: 'Zaha Fluid Parametric',
    category: '建筑空间',
    description:
      '一朵冻结的白色巨浪从广场上隆起，找不到一条直线一根柱子，板缝像等高线一样顺着曲面流走。未来优雅的数学自信，纪念碑级的流动感。',
    suitableFor: '参数化设计与计算几何、曲面数学、流体力学隐喻、数字建造与机器人施工、结构壳体力学',
    palette: {
      bg: '#A5C7DF',
      primary: '#2F3E4C',
      secondary: '#F5F3ED',
      accent: ['#D9CEB8', '#B8B3A9'],
    },
    fonts: { display: '思源黑体 Medium（几何圆润的未来无衬线）', body: '思源黑体 Light' },
    mood: ['未来', '优雅', '流动', '数学自信'],
    forbidden: [
      '禁止任何直线直角混入（一条直缝即穿帮）',
      '禁止硬边明暗分界（曲面靠连续渐变塑形）',
      '禁止把壳体画出接缝错位与污渍（无缝纯净是宣言）',
      '禁止绿植攀附（与太阳朋克划界）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '流场滑翔派：power3.inOut 长弧滑行，加速减速全在连续曲线上，零折角零硬停',
      entranceStyle: '涂抹入场（ent-smear-in）沿曲率拖尾滑入 + 遮罩揭示（ent-mask-reveal）用流线形遮罩开幕',
      transitionStyle: '形状变形转场（trn-shape-morph）曲面间连续变形 + 穿越推进（trn-zoom-through）沿流线穿入下一幕',
      notes:
        '运镜走 cam-push-in 广角低机位沿 S 形流线推进；图形强调用 emp-highlight-sweep 顺板缝扫光；一切运动轨迹必须是曲线——直线位移即穿帮',
    },
    mediumClaim: 'pristine architectural photography, ultra-clean digital capture with seamless gradient shading',
    texture: {
      heroTexture: '无缝 GFRP 白板壳体，缎面微光泽',
      secondary: ['顺主曲率排布如流场线的板缝线', '广场浅色石材的均质铺面'],
      grainLevel: 0,
      grainPromptWord: 'flawless grain-free seamless surface',
      edgeQuality: '零直线零直角，双曲率连续曲面的柔和轮廓',
      agingLevel: 'none（无缝纯净是宣言，禁污渍禁错位）',
    },
    lighting: {
      model: '明亮均匀天光，柔和渐变阴影随曲率滑动塑形（bright even daylight, soft gradient shading）',
      shadow: '无硬投影，曲面自身的明度渐变就是体积语言',
      gradeName: 'parametric-white-gradient',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'fluid parametric architecture in the style of Zaha Hadid, a seamless white shell rising and folding like a frozen wave, no straight lines and no columns, continuous double-curved surfaces where plaza, wall and roof merge into one skin, panel seams flowing along the curvature like contour lines, soft gradient shadows sculpting the white surface, dark glazed cuts sweeping with the shell, pale stone plaza foreground with tiny figures, futuristic monumental elegance, dynamic swooping composition with strong flowing sightlines, pure white forms against a clear blue sky',
      negativePrompt:
        'no straight lines, no right angles, no visible columns, no brick or wood texture, no ornament, no vegetation growing on the shell, no neon cyberpunk glow, no gray gloomy overcast, no hard-edged shadows, no text, no watermark',
      paletteLine:
        'Palette: shell white #F5F3ED, curved transition gray #DEDAD2, underside shadow gray #B8B3A9, plaza stone beige #D9CEB8, glazed cut deep teal #2F3E4C, clear sky blue #A5C7DF',
      bannedWords: ['straight lines', 'right angles', 'visible columns', 'vegetation', 'neon glow', 'hard-edged shadows'],
    },
    rendering: {
      cssVars: {
        '--bg': '#A5C7DF',
        '--primary': '#2F3E4C',
        '--secondary': '#F5F3ED',
        '--accent': '#D9CEB8',
        '--accent-2': '#B8B3A9',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：扎哈流体参数化（ar-zaha-fluid-parametric）v1.0

## 一、风格宣言

- 第一眼感觉：一朵冻结的白色巨浪从广场上隆起，找不到一条直线一根柱子，板缝像等高线一样顺着曲面流走。
- 来源考证：扎哈·哈迪德（Zaha Hadid，1950-2016，已故可点名）；圣典为巴库阿利耶夫中心（Heydar Aliyev Center，2012 建成，与 Patrik Schumacher 联合设计——Schumacher 在世不点名）：连续白壳把广场、墙、屋顶折成一张无柱皮肤，GFRP 板缝顺曲率流动，「parametricism（参数化主义）」一词即 Schumacher 2008 年为此风格所造。参考链接：ArchDaily「Heydar Aliyev Center」（https://www.archdaily.com/448774/heydar-aliyev-center-zaha-hadid-architects）、Dezeen 参数化主义案例研究（dezeen.com）。
- 一句话 DNA：零直角的双曲白壳一笔连成——顺曲率流动的计算几何宣言。
- 温度与性格：中性偏冷｜未来、优雅、数学的自信，纪念碑级的流动感。
- 与库内近邻差异：gd-solarpunk-eco-city 的白色曲线必须与垂直森林共生且带新艺术装饰——本条是无机纯白的计算宣言，禁绿植禁装饰；st-perfect-curve 是 2D 动效的缓动曲线美学，非三维建成壳体。
- 适用：参数化设计、曲面数学、流体力学隐喻、数字建造、壳体力学；不适用：怀旧做旧与手工肌理题材。

## 二、复刻钥匙

1. 零直角的双曲白壳，地面-墙-屋顶一笔连成一张皮肤。
2. 顺主曲率排布如流场线的板缝线（等高线感）。
3. 柔和渐变阴影塑形+晴空蓝底+广角低机位流线构图。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #A5C7DF | clear sky blue | 晴空蓝（唯一环境饱和色） |
| 主色 | #2F3E4C | glazed cut deep teal | 玻璃幕深青灰切口与文字 |
| 次色 | #F5F3ED | shell white | 壳体白主体 |
| 强调一 | #D9CEB8 | plaza stone beige | 广场石米黄前景 |
| 强调二 | #B8B3A9 | underside shadow gray | 底面阴影灰 |

- 规律：白壳靠连续灰阶渐变塑形（过渡浅灰 #DEDAD2，绝无硬边明暗分界）；深色只在玻璃切口内；天空蓝是唯一环境饱和色；全画无杂色。

## 四、光线模型

- 模型：明亮均匀天光，柔和渐变阴影随曲率滑动塑形；无硬投影；曲面自身的明度渐变就是体积语言。
- 英文描述词：bright even daylight, soft gradient shading sculpted by surface curvature, no hard cast shadows。
- 调色名：parametric-white-gradient。

## 五、质感与年代伪影

- 无缝 GFRP/GFRC 白板 2 档（seamless fiber-reinforced panels）；曲率板缝线 2 档（panel seams following curvature like contour lines）；光泽 1 档（satin sheen）；颗粒 0 档。
- 边缘品质：零直线零直角的柔和轮廓；做旧等级：none——无缝纯净是宣言。
- 年代伪影：无。

## 六、画幅与构图律

- 广角低机位让壳体冲出画框；构图沿曲面「流线」组织视线（S 形导览）。
- 广场大留白+微小人物；轮廓与天空的负形同样被设计。
- 开口是顺势撕开的流线切口而非「窗」。

## 七、图形与材质语言

- 双曲率连续曲面；板缝线顺主曲率排布如流场线；开口顺势撕开。
- 材质隐喻：seamless white composite shell, flowing panel seams, satin smooth double-curved surfaces——数学般光洁。

## 八、媒介宣称

- mediumClaim：pristine architectural photography, ultra-clean digital capture with seamless gradient shading。
- 表面处理：缎面微光泽（satin sheen），禁镜面反射与做旧；建筑摄影级空间写实的超净版本。

## 九、字体图文

- 标题：思源黑体 Medium（几何圆润的未来无衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，可沿曲线路径排布呼应流线。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "fluid parametric architecture in the style of Zaha Hadid, a seamless white shell rising and folding like a frozen wave, no straight lines and no columns, continuous double-curved surfaces where plaza, wall and roof merge into one skin, panel seams flowing along the curvature like contour lines, soft gradient shadows sculpting the white surface, dark glazed cuts sweeping with the shell, pale stone plaza foreground with tiny figures, futuristic monumental elegance, dynamic swooping composition with strong flowing sightlines, pure white forms against a clear blue sky"
- 负面短语："no straight lines, no right angles, no visible columns, no brick or wood texture, no ornament, no vegetation growing on the shell, no neon cyberpunk glow, no gray gloomy overcast, no hard-edged shadows, no text, no watermark"
- 色板行："Palette: shell white #F5F3ED, curved transition gray #DEDAD2, underside shadow gray #B8B3A9, plaza stone beige #D9CEB8, glazed cut deep teal #2F3E4C, clear sky blue #A5C7DF"
- 冲突禁词：straight lines / right angles / visible columns / vegetation / neon glow / hard-edged shadows。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：流场滑翔派——power3.inOut 长弧滑行，加速减速全在连续曲线上，零折角零硬停。
- 入场：ent-smear-in 沿曲率拖尾滑入、ent-mask-reveal 流线形遮罩开幕。
- 转场：trn-shape-morph 曲面间连续变形、trn-zoom-through 沿流线穿入下一幕。
- 运镜与强调：cam-push-in 广角低机位沿 S 形流线推进；emp-highlight-sweep 顺板缝扫光。
- 禁忌：直线位移、折角轨迹、硬停——一切运动轨迹必须是曲线。

## 十二、禁止项与验收清单

- 禁止直线直角混入；禁止硬边明暗分界；禁止壳体接缝错位与污渍；禁止绿植攀附。
- [ ] 1. 全画找不到一条直线一个直角，壳体双曲连续。
- [ ] 2. 板缝线顺曲率流动如等高线，无错位无污渍。
- [ ] 3. 明暗靠连续渐变塑形，无硬边投影分界。
- [ ] 4. 深色仅在玻璃切口内，天空为晴空蓝，无杂色无绿植。
- [ ] 5. 构图有流线导览感（S 形视线），壳体冲出画框。
`,
    builtIn: true,
  },
  {
    id: 'ar-hightech-insideout',
    name: '高技派机械外露',
    nameEn: 'High-Tech Inside-Out',
    category: '建筑空间',
    description:
      '一栋把五脏六腑穿在外面的大厦——蓝绿黄红的管子爬满钢架，透明扶梯管斜挂立面，像一台快乐的巨型机器。乐观顽皮的机器时代节日感，诚实到炫耀。',
    suitableFor: '建筑设备系统（暖通/给排水/电气）、结构力学与桁架、基础设施可视化、模块化维护与设计寿命、博物馆与城市文化机构',
    palette: {
      bg: '#5C6268',
      primary: '#C7CBCE',
      secondary: '#D6392E',
      accent: ['#1F6FB5', '#F2C230'],
    },
    fonts: { display: '思源黑体 Bold（工业标牌式的功能主义粗黑）', body: '思源黑体 Regular' },
    mood: ['乐观', '顽皮', '机器节日', '诚实炫耀'],
    forbidden: [
      '禁止功能色码错位（蓝管输电即穿帮，色彩=语义）',
      '禁止把管线藏进墙里（外露是宣言）',
      '禁止锈蚀废土化（这是被精心维护的乐观机器）',
      '禁止夜景霓虹化（那是赛博朋克，不是高技派）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '机械传动派：power2.inOut 齿轮咬合般的准点起停，节奏如扶梯匀速运转，落位果断',
      entranceStyle: '绘制入场（ent-draw-on）管线沿路径逐段接通 + 弹入定位（ent-pop-scale）节点螺栓逐个就位',
      transitionStyle: '硬切（trn-hard-cut）配四色章节卡 + 推移换幕（trn-push）沿扶梯斜线方向整屏推进',
      notes:
        '数据与系统图解用 dat-line-draw 沿管线走向画线、cho-stagger-cascade 四色系统逐层点亮；运镜 cam-pan 沿立面横扫展示管线秩序；禁雾禁氛围滤镜——机器需要被看清',
    },
    mediumClaim: 'clean documentary architectural photography, sharp large-format capture with crisp industrial detailing',
    texture: {
      heroTexture: '涂漆钢桁架与圆截面管道的工业质感，铸钢节点如珠宝',
      secondary: ['透明扶梯管的玻璃弧面', '对角拉索与螺栓铰接件细节'],
      grainLevel: 0,
      grainPromptWord: 'crisp grain-free industrial clarity',
      edgeQuality: '三角桁架网格的锐利钢线，管道圆截面高光条',
      agingLevel: 'none（被精心维护的机器，无锈蚀无风化）',
    },
    lighting: {
      model: '晴天硬朗直射光+清晰投影（crisp direct daylight, clean cast shadows）',
      shadow: '投影清晰锐利，管线圆截面产生高光条',
      gradeName: 'machine-optimism-daylight',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'high-tech architecture in the style of the Centre Pompidou, an inside-out building wearing its structure and services on the facade, color-coded systems with blue air ducts, green water pipes, yellow electrical conduits and red escalators, white steel warren trusses, gerberettes and diagonal cross-bracing forming a giant open scaffold, a transparent escalator tube climbing the elevation, crisp daylight, precise industrial detailing with celebrated bolts and joints, gray Parisian rooftops behind, busy plaza with tiny figures for scale, festive machine optimism, playful 1970s techno-utopian mood, clean documentary architectural photography',
      negativePrompt:
        'no hidden services, no solid stone facade, no monochrome muted palette, no rust and decay, no cyberpunk night neon, no fog, no interior scene, no ornament moldings, no cartoon style, no text, no watermark',
      paletteLine:
        'Palette: circulation red #D6392E, air-duct blue #1F6FB5, water-pipe green #2E9E5B, electrical yellow #F2C230, steel silver white #C7CBCE, cityscape deep gray #5C6268',
      bannedWords: ['hidden services', 'stone facade', 'rust', 'decay', 'cyberpunk neon', 'fog'],
    },
    rendering: {
      cssVars: {
        '--bg': '#5C6268',
        '--primary': '#C7CBCE',
        '--secondary': '#D6392E',
        '--accent': '#1F6FB5',
        '--accent-2': '#F2C230',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：高技派机械外露（ar-hightech-insideout）v1.0

## 一、风格宣言

- 第一眼感觉：一栋把五脏六腑穿在外面的大厦——蓝绿黄红的管子爬满钢架，透明扶梯管斜挂立面，像一台快乐的巨型机器。
- 来源考证：1977 年巴黎蓬皮杜中心（Centre Pompidou）确立流派范式——伦佐·皮亚诺（在世，不点名）与理查德·罗杰斯（2021 卒，可点名）设计，Arup 的 Peter Rice 工程支持：把结构与设备全部翻到立面外，功能色码军规——蓝=空调风管、绿=水管、黄=电气、红=电梯扶梯（垂直交通）；48m 跨 Warren 桁架+铸钢 gerberette 悬臂件撑出无柱大平层。参考链接：ArchDaily「AD Classics: Centre Georges Pompidou」（https://www.archdaily.com/64028/ad-classics-centre-georges-pompidou-renzo-piano-richard-rogers）、RPBW 事务所官网项目页（rpbw.com）。
- 一句话 DNA：四色功能管线军规+外露钢桁架——把机器穿在身上的乐观宣言。
- 温度与性格：中性偏暖｜乐观、顽皮、机器时代的节日感，诚实到炫耀。
- 与库内近邻差异：ds-cutaway-view/ch-precision-teardown-3d 要把封闭物切开或炸开才能看见内部——蓬皮杜不用切，系统本来就挂在外面，是建成实体的摄影美学；blueprint 系是图纸线稿，本条是彩色实体管线。
- 适用：建筑设备系统、结构桁架、基础设施可视化、模块化维护、文化机构；不适用：静谧极简与怀旧衰变题材。

## 二、复刻钥匙

1. 蓝绿黄红四色功能管线军规——色彩即语义，严禁混用挪用。
2. 银灰钢桁架+铸钢节点的珠宝级细节（螺栓、铰接件被当珠宝展示）。
3. 透明扶梯管斜贯立面+晴天硬光清晰投影。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #5C6268 | cityscape deep gray | 玻璃与街景深灰底 |
| 主色 | #C7CBCE | steel silver white | 钢构银白桁架打底 |
| 次色 | #D6392E | circulation red | 循环红（扶梯/电梯） |
| 强调一 | #1F6FB5 | air-duct blue | 空调蓝风管 |
| 强调二 | #F2C230 | electrical yellow | 电气黄导管 |

- 规律：四原色各绑定一种功能（另含水管绿 #2E9E5B）、严禁混用挪用；结构桁架永远银白/灰打底；背景城市压低饱和，让彩色管线从灰底上跳出。

## 四、光线模型

- 模型：晴天硬朗直射光+清晰投影，让管线圆截面产生高光条；无雾无氛围滤镜——机器需要被看清。
- 英文描述词：crisp direct daylight, clean cast shadows, specular highlights running along tubular pipes。
- 调色名：machine-optimism-daylight。

## 五、质感与年代伪影

- 钢构与管道工业质感 2 档（painted steel trusses, tubular ducts）；节点细节 2 档（cast-steel joints, bolts and gussets celebrated）；玻璃管透明 1 档；颗粒 0-1 档。
- 边缘品质：三角桁架网格的锐利钢线；做旧等级：none——被精心维护的乐观机器。
- 年代伪影：无。

## 六、画幅与构图律

- 立面正拍展示「系统图般」的管线秩序；或街角 3/4 视角拍扶梯管斜线。
- 底部广场人群如豆做尺度；画面信息密集但四色各归其位。
- 透明扶梯管是立面第一动线，斜线贯穿构图。

## 七、图形与材质语言

- 外露钢桁架的三角网格+对角拉索；圆截面管道成束平行排布；铸钢节点、螺栓、铰接件珠宝级展示。
- 材质隐喻：color-coded service pipes, steel lattice frame, glass escalator tube, crisp industrial detailing——机器的诚实。

## 八、媒介宣称

- mediumClaim：clean documentary architectural photography, sharp large-format capture with crisp industrial detailing。
- 表面处理：涂漆钢面清晰锐利，禁锈蚀禁雾化；建筑摄影级空间写实的高清工业版本。

## 九、字体图文

- 标题：思源黑体 Bold（工业标牌式的功能主义粗黑）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，可用四色系统做信息分类标签。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "high-tech architecture in the style of the Centre Pompidou, an inside-out building wearing its structure and services on the facade, color-coded systems with blue air ducts, green water pipes, yellow electrical conduits and red escalators, white steel warren trusses, gerberettes and diagonal cross-bracing forming a giant open scaffold, a transparent escalator tube climbing the elevation, crisp daylight, precise industrial detailing with celebrated bolts and joints, gray Parisian rooftops behind, busy plaza with tiny figures for scale, festive machine optimism, playful 1970s techno-utopian mood, clean documentary architectural photography"
- 负面短语："no hidden services, no solid stone facade, no monochrome muted palette, no rust and decay, no cyberpunk night neon, no fog, no interior scene, no ornament moldings, no cartoon style, no text, no watermark"
- 色板行："Palette: circulation red #D6392E, air-duct blue #1F6FB5, water-pipe green #2E9E5B, electrical yellow #F2C230, steel silver white #C7CBCE, cityscape deep gray #5C6268"
- 冲突禁词：hidden services / stone facade / rust / decay / cyberpunk neon / fog。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：机械传动派——power2.inOut 齿轮咬合般的准点起停，节奏如扶梯匀速运转，落位果断。
- 入场：ent-draw-on 管线沿路径逐段接通、ent-pop-scale 节点螺栓逐个就位。
- 转场：trn-hard-cut 四色章节卡硬切、trn-push 沿扶梯斜线方向整屏推进。
- 数据与编排：dat-line-draw 沿管线走向画线；cho-stagger-cascade 四色系统逐层点亮；cam-pan 沿立面横扫。
- 禁忌：雾与氛围滤镜、色码错位的运动分组、锈蚀化做旧动画。

## 十二、禁止项与验收清单

- 禁止功能色码错位；禁止把管线藏进墙里；禁止锈蚀废土化；禁止夜景霓虹化。
- [ ] 1. 四色管线各归其位：蓝=风管、绿=水管、黄=电气、红=垂直交通。
- [ ] 2. 结构与设备全部外露在立面上，钢桁架银白打底。
- [ ] 3. 节点螺栓铰接件细节清晰，晴天硬光高光条沿管道滚动。
- [ ] 4. 无锈蚀无废土感，机器崭新被精心维护。
- [ ] 5. 背景城市低饱和压灰，彩色管线从灰底上跳出。
`,
    builtIn: true,
  },
  {
    id: 'ar-metabolist-capsule',
    name: '新陈代谢舱体',
    nameEn: 'Metabolist Capsule Stack',
    category: '建筑空间',
    description:
      '一摞洗衣机般的白盒子错位堆上天，每个盒子睁着一只圆舷窗，像细胞、像太空舱，也像正在生长的生物。复古未来的乐观+温柔的衰变感，机械与生命的双重隐喻。',
    suitableFor: '模块化与预制建造、系统论与城市新陈代谢、居住最小单元、建筑寿命与拆解回收、日本战后经济与技术史',
    palette: {
      bg: '#75808A',
      primary: '#343B41',
      secondary: '#C8C4B9',
      accent: ['#C05A28', '#918D83'],
    },
    fonts: { display: '思源黑体 Medium（70 年代工业铭牌感的模数字体）', body: '思源黑体 Light' },
    mood: ['复古未来', '模块生长', '温柔衰变', '细胞矩阵'],
    forbidden: [
      '禁止舱体整齐成完美网格（错位堆叠才是「生长」语法）',
      '禁止崭新无风化（时代包浆是可信度）',
      '禁止方窗（正圆舷窗是身份证）',
      '禁止等轴测玩具化视角（必须透视摄影感，与 diorama 系划界）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '吊装插件派：back.out(1.2) 轻微过冲后锁定，如舱体吊装对位「咔哒」挂上核心筒',
      entranceStyle: '弹入定位（ent-pop-scale）舱体逐个插件式挂载 + 上升入场（ent-rise）沿核心筒向上生长',
      transitionStyle: '推移换幕（trn-push）沿舱体阵列平移 + 匹配切换（trn-match-shape）圆舷窗对圆形元素接幕',
      notes:
        '群组编排走 cho-stagger-cascade 错位节奏逐舱点亮（禁整齐同步）；强调用 emp-accent-pulse 点亮唯一暖窗；运镜 cam-push-in 街角仰视推向舱体阵列',
    },
    mediumClaim: 'retro-futuristic documentary photography, 1970s color film with gentle grain and muted tones',
    texture: {
      heroTexture: '风化浅灰钢板涂层，岁月污痕顺板缝流下',
      secondary: ['可见接缝、螺栓与吊装件', '双混凝土核心筒的粗面'],
      grainLevel: 1,
      grainPromptWord: '1970s documentary film grain',
      edgeQuality: '等大矩形舱体的硬边轮廓+正圆舷窗的精确圆',
      agingLevel: 'medium（风化涂层与污痕 2 档，微微褪色如 70 年代照片）',
    },
    lighting: {
      model: '阴天城市漫射光，舱体块面靠朝向分明度（overcast urban daylight, facet shading on stacked boxes）',
      shadow: '块面阴影柔和分档，一两个舷窗透出暖光成为焦点',
      gradeName: 'showa-capsule-fade',
    },
    eraArtifacts: ['1970s documentary film grain', 'slightly faded 70s color palette'],
    promptKit: {
      styleSuffix:
        "Japanese Metabolism architecture in the style of Kisho Kurokawa's Nakagin Capsule Tower, prefabricated capsule modules stacked and bolted to twin concrete cores, each pod a white steel box with one round porthole window, staggered plug-in composition like cells of a growing organism, weathered light-gray panels with visible seams, bolts and streaks of age, dense muted Tokyo cityscape behind, a single warm glow inside one porthole, overcast urban daylight, modular megastructure utopia touched by gentle decay, low-angle view emphasizing the repetition of identical capsules, retro-futuristic documentary photography",
      negativePrompt:
        'no glass skyscraper, no clean futuristic white minimalism, no colorful facade, no vegetation, no isometric toy diorama view, no cyberpunk neon, no cartoon style, no shiny new surfaces, no text, no watermark',
      paletteLine:
        'Palette: capsule beige gray #C8C4B9, core concrete gray #918D83, porthole deep blue-gray #343B41, molded interior cream #EAE4D4, era warm orange #C05A28, Tokyo overcast blue-gray #75808A',
      bannedWords: ['glass skyscraper', 'colorful facade', 'vegetation', 'isometric diorama', 'cyberpunk neon', 'shiny new'],
    },
    rendering: {
      cssVars: {
        '--bg': '#75808A',
        '--primary': '#343B41',
        '--secondary': '#C8C4B9',
        '--accent': '#C05A28',
        '--accent-2': '#918D83',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.12,
    },
    design: `# DESIGN：新陈代谢舱体（ar-metabolist-capsule）v1.0

## 一、风格宣言

- 第一眼感觉：一摞洗衣机般的白盒子错位堆上天，每个盒子睁着一只圆舷窗，像细胞、像太空舱，也像正在生长的生物。
- 来源考证：新陈代谢派（Metabolism）1960 年东京世界设计大会发表宣言（黑川纪章、菊竹清训、槙文彦等，均已故可点名；精神导师丹下健三 2005 卒）；圣典是黑川纪章 1972 年中银胶囊塔（Nakagin Capsule Tower）：140 个 4×2.5m 预制钢舱体用 4 颗高强螺栓挂上双混凝土核心筒，设想每 25 年换舱「代谢」——从未实施，2022 年 4 月拆除，23 个舱体获救修复巡展。参考链接：维基 Nakagin Capsule Tower 词条（https://en.wikipedia.org/wiki/Nakagin_Capsule_Tower）、ArchDaily 拆除报道（archdaily.com/979591）。
- 一句话 DNA：等大舱体+正圆舷窗的错位堆叠矩阵——会生长的建筑细胞。
- 温度与性格：中性｜复古未来的乐观+温柔的衰变感，机械与生命的双重隐喻。
- 与库内近邻差异：pm-brick-built 是玩具积木的塑料螺柱拼装；ds-isometric-tech/st-isometric-diorama 是轴测图解沙盘——本条是真实预制建筑的透视摄影美学：螺栓、风化、都市尺度，外加「建筑会代谢」的思想背书。
- 适用：模块化预制、系统论、居住最小单元、拆解回收、日本战后技术史；不适用：崭新光洁与鸟瞰图解题材。

## 二、复刻钥匙

1. 等大舱体+正圆舷窗的错位堆叠矩阵（上下左右交错、非整齐网格）。
2. 米灰风化钢板+可见螺栓接缝与岁月污痕。
3. 阴天都市光+唯一暖窗焦点，微微褪色的 70 年代照片感。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #75808A | Tokyo overcast blue-gray | 东京阴天蓝灰底 |
| 主色 | #343B41 | porthole deep blue-gray | 舷窗深灰蓝（全画最深色成网点节奏） |
| 次色 | #C8C4B9 | capsule beige gray | 舱体米灰主体 |
| 强调一 | #C05A28 | era warm orange | 时代暖橙（只准一处：舷窗灯光或设备细节） |
| 强调二 | #918D83 | core concrete gray | 核心筒混凝土灰 |

- 规律：米灰舱体+灰核心筒占 80%（舱内模塑米白 #EAE4D4 仅特写用）；圆舷窗是全画最深色、成网点节奏；暖橙只准一处；整体像微微褪色的 70 年代照片。

## 四、光线模型

- 模型：阴天城市漫射光；舱体块面靠朝向分明度；一两个舷窗透出暖光成为焦点；黄昏变体可用蓝调天光+多窗暖点。
- 英文描述词：overcast urban daylight, facet shading on stacked boxes, one warm interior glow inside a porthole。
- 调色名：showa-capsule-fade。

## 五、质感与年代伪影

- 风化钢板涂层 2 档（weathered light-gray steel panels, streaks of age）；接缝螺栓细节 2 档（visible seams and bolts）；混凝土核心 1 档；胶片颗粒 1 档（1970s documentary grain）。
- 边缘品质：等大矩形舱体硬边+正圆舷窗精确圆；做旧等级：medium——时代包浆是可信度。
- 年代伪影：1970s documentary film grain、微微褪色的 70 年代彩色胶片调。

## 六、画幅与构图律

- 街角仰视让舱体阵列冲向天空；立面平拍强调「细胞矩阵」的重复与错位。
- 密集都市背景压灰退后；特写可拍单舱内部——环抱式模塑内壁+圆窗对城市。
- 错位堆叠是语法：上下左右交错，绝非整齐网格。

## 七、图形与材质语言

- 等大矩形舱体的错位堆叠；每舱一个正圆舷窗——方与圆的模数对话；可见接缝、螺栓、吊装件；双塔核心筒垂直贯穿。
- 材质隐喻：prefabricated steel capsules, weathered panel coating, round porthole windows, visible bolts and seams——工业预制的生命感。

## 八、媒介宣称

- mediumClaim：retro-futuristic documentary photography, 1970s color film with gentle grain and muted tones。
- 表面处理：风化涂层哑光，微褪色；建筑摄影级空间写实的昭和纪实版本。

## 九、字体图文

- 标题：思源黑体 Medium（70 年代工业铭牌感的模数字体）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，可配舱体编号式小标签。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Japanese Metabolism architecture in the style of Kisho Kurokawa's Nakagin Capsule Tower, prefabricated capsule modules stacked and bolted to twin concrete cores, each pod a white steel box with one round porthole window, staggered plug-in composition like cells of a growing organism, weathered light-gray panels with visible seams, bolts and streaks of age, dense muted Tokyo cityscape behind, a single warm glow inside one porthole, overcast urban daylight, modular megastructure utopia touched by gentle decay, low-angle view emphasizing the repetition of identical capsules, retro-futuristic documentary photography"
- 负面短语："no glass skyscraper, no clean futuristic white minimalism, no colorful facade, no vegetation, no isometric toy diorama view, no cyberpunk neon, no cartoon style, no shiny new surfaces, no text, no watermark"
- 色板行："Palette: capsule beige gray #C8C4B9, core concrete gray #918D83, porthole deep blue-gray #343B41, molded interior cream #EAE4D4, era warm orange #C05A28, Tokyo overcast blue-gray #75808A"
- 冲突禁词：glass skyscraper / colorful facade / vegetation / isometric diorama / cyberpunk neon / shiny new。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：吊装插件派——back.out(1.2) 轻微过冲后锁定，如舱体吊装对位「咔哒」挂上核心筒。
- 入场：ent-pop-scale 舱体逐个插件式挂载、ent-rise 沿核心筒向上生长。
- 转场：trn-push 沿舱体阵列平移、trn-match-shape 圆舷窗对圆形元素接幕。
- 编排与强调：cho-stagger-cascade 错位节奏逐舱点亮（禁整齐同步）；emp-accent-pulse 点亮唯一暖窗；cam-push-in 街角仰视推近。
- 禁忌：整齐网格式同步运动、等轴测旋转展示、崭新弹性卡通感。

## 十二、禁止项与验收清单

- 禁止舱体整齐成完美网格；禁止崭新无风化；禁止方窗；禁止等轴测玩具化视角。
- [ ] 1. 舱体错位堆叠有「生长」感，非整齐网格。
- [ ] 2. 每舱一个正圆舷窗，方与圆的模数对话成立。
- [ ] 3. 钢板有风化污痕与可见螺栓接缝，微微褪色 70 年代感。
- [ ] 4. 只有一处暖橙（某舷窗灯光），其余低饱和米灰。
- [ ] 5. 透视摄影机位（仰视/平拍），无等轴测玩具感。
`,
    builtIn: true,
  },
  {
    id: 'ar-soviet-cosmos',
    name: '苏联现代主义纪念碑',
    nameEn: 'Soviet Modernist Cosmos',
    category: '建筑空间',
    description:
      '铅灰天空下一只混凝土飞碟悬在细柱上，旁边整面墙的马赛克宇航员向着星空伸手，广场空得能听见风。宏大苍凉的失落未来，乌托邦坠落后的余温。',
    suitableFor: '冷战科学史与太空竞赛、建筑结构极限（悬挑力学）、集体主义与公共空间、建筑遗产保护、乌托邦思想史',
    palette: {
      bg: '#9B968C',
      primary: '#20508D',
      secondary: '#B4AFA3',
      accent: ['#B23A2E', '#C7A22B'],
    },
    fonts: { display: '思源黑体 Heavy（纪念碑式方正粗黑）', body: '思源黑体 Regular' },
    mood: ['宏大', '苍凉', '失落未来', '太空乡愁'],
    forbidden: [
      '禁止海报化排印元素混入（本条是建筑摄影不是宣传画）',
      '禁止晴空万里的度假感（铅灰天是情绪底色）',
      '禁止马赛克色溢出壁画面域污染混凝土灰',
      '禁止拆掉「空旷」（广场必须空，孤独感是主题）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '纪念碑凝视派：power2.out 沉重缓起缓收，长镜头静观，运动稀少而庄重',
      entranceStyle: '上升入场（ent-rise）巨构自地平线缓慢升起 + 遮罩揭示（ent-mask-reveal）马赛克壁画逐块拼亮',
      transitionStyle: '入黑转场（trn-dip-black）章节沉入暮色 + 世界横移（trn-world-pan）扫过空旷广场',
      notes:
        '运镜以 cam-push-in 仰视缓推与 cam-pull-back 缓退显孤独尺度为主；马赛克壁画用 dat-map-plot 式逐块点亮或 emp-highlight-sweep 扫光；氛围 amb-breathing 铅灰天微暗涌；禁快切禁欢快节奏',
    },
    mediumClaim: 'melancholic documentary photography of a lost future, medium-format film with muted tonality',
    texture: {
      heroTexture: '风化苏联混凝土面，预制板接缝与裂纹',
      secondary: ['smalti 玻璃马赛克的微不规则镶嵌网格', '碎裂铺装的空旷广场'],
      grainLevel: 1,
      grainPromptWord: 'documentary film grain',
      edgeQuality: '反重力悬挑几何的雕塑轮廓，混凝土体量边缘风化',
      agingLevel: 'heavy（风化混凝土 3 档+碎裂铺装，苍凉即主题）',
    },
    lighting: {
      model: '铅灰阴天漫射或低角度暮光（lead-gray overcast diffuse light, low dusk side light）',
      shadow: '巨构在天空下压成半剪影，空旷广场拉长孤独投影',
      gradeName: 'lost-future-lead-gray',
    },
    eraArtifacts: ['documentary film grain', 'weathered socialist-era concrete patina'],
    promptKit: {
      styleSuffix:
        'Soviet modernist architecture of the 1970s, a monumental raw concrete building shaped like a flying saucer hovering on a slender core, bold cantilevered volumes and sweeping ramps, a giant colorful smalti mosaic mural of cosmonauts, atoms and stars covering one facade wall, vast empty windswept plaza with cracked paving slabs, dramatic lead-gray overcast sky, cosmic utopian ambition meeting quiet decay, heroic low-angle perspective, weathered gray concrete punctured by saturated mosaic red, cobalt and gold, retro-futuristic socialist grandeur, melancholic documentary photography of a lost future',
      negativePrompt:
        'no propaganda poster graphics, no red typography, no bright sunny holiday mood, no modern glass towers, no crowds, no cars, no cartoon style, no heavy fog hiding the form, no neon lights, no text, no watermark',
      paletteLine:
        'Palette: weathered concrete gray #9B968C, precast panel light #B4AFA3, mosaic vermilion #B23A2E, cobalt inlay #20508D, turquoise tesserae #2F8DA1, golden smalti #C7A22B',
      bannedWords: ['propaganda poster', 'red typography', 'sunny holiday', 'glass towers', 'crowds', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#9B968C',
        '--primary': '#20508D',
        '--secondary': '#B4AFA3',
        '--accent': '#B23A2E',
        '--accent-2': '#C7A22B',
      },
      grainOverlayOpacity: 0.07,
      halftone: false,
      vignette: 0.15,
    },
    design: `# DESIGN：苏联现代主义纪念碑（ar-soviet-cosmos）v1.0

## 一、风格宣言

- 第一眼感觉：铅灰天空下一只混凝土飞碟悬在细柱上，旁边整面墙的马赛克宇航员向着星空伸手，广场空得能听见风。
- 来源考证：1960-80 年代勃列日涅夫时期的苏联晚期现代主义：基辅「飞碟」（乌克兰科技情报研究所，Florian Yuriev 设计，1971 建成，2020 列入文保）、克里米亚 Druzhba 疗养院（Igor Vasilevsky，1978-85，「悬在海崖上的齿轮飞船」）等混凝土巨构，立面常配航天/原子主题的 smalti 玻璃马赛克壁画；Frédéric Chaubin（在世，仅入考证不入提示词）2011 年 TASCHEN 摄影集《CCCP: Cosmic Communist Constructions Photographed》令其全球再发现。参考链接：ArchDaily「Druzhba Sanatorium」（https://www.archdaily.com/1038160/druzhba-sanatorium-a-soviet-monument-suspended-between-earth-and-sea）、METALOCUS「CCCP 摄影集」专题（metalocus.es）、publicdelivery.org 基辅飞碟专题。
- 一句话 DNA：反重力混凝土巨构+航天马赛克壁画——铅灰天下的失落未来。
- 温度与性格：冷｜宏大、苍凉、乌托邦坠落后的余温，「失落未来」的忧郁史诗。
- 与库内近邻差异：ds-soviet-space 是 1958-63 石版海报的红金对角英雄叙事——纸上宣传品；本条是 1970s 建成混凝土遗产的纪实摄影美学，苍凉衰变与马赛克是身份证。与 ar-brutalist-beton 的差异：粗野主义是西方社会住宅的理性模数，本条是苏联的太空表现主义+壁画彩色心脏。
- 适用：冷战科学史、悬挑力学、集体主义公共空间、遗产保护、乌托邦思想史；不适用：欢快度假与信息轻快题材。

## 二、复刻钥匙

1. 反重力悬挑混凝土巨构（飞碟/圆环/悬臂）+纤细支点的力学戏剧。
2. 灰底上唯一饱和的航天马赛克壁画（宇航员、原子轨道、星辰）。
3. 铅灰天+空旷广场+仰视纪念碑构图，人影极少极小。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #9B968C | weathered concrete gray | 风化混凝土灰底 |
| 主色 | #20508D | cobalt inlay | 钴蓝镶嵌与文字 |
| 次色 | #B4AFA3 | precast panel light | 预制板亮面 |
| 强调一 | #B23A2E | mosaic vermilion | 马赛克朱红 |
| 强调二 | #C7A22B | golden smalti | 金色 smalti 镶嵌 |

- 规律：灰混凝土占 70% 打底（另含土耳其青 #2F8DA1）；马赛克色全饱和但严格锁在壁画面域内；天空永远铅灰或暮色压情绪；无广告无现代玻璃幕干扰。

## 四、光线模型

- 模型：铅灰阴天漫射或低角度暮光；巨构在天空下压成半剪影、马赛克在灰底上自体发亮；空旷广场拉长孤独投影。
- 英文描述词：lead-gray overcast diffuse light, low dusk side light, saturated mosaic glowing against muted concrete。
- 调色名：lost-future-lead-gray。

## 五、质感与年代伪影

- 风化混凝土 3 档（weathered raw concrete, cracked panels）；smalti 马赛克 2 档（glass mosaic tesserae, slightly irregular grid）；碎裂铺装 1 档；胶片颗粒 1 档。
- 边缘品质：反重力悬挑的雕塑轮廓，体量边缘风化；做旧等级：heavy——苍凉即主题。
- 年代伪影：documentary film grain、社会主义时代混凝土包浆。

## 六、画幅与构图律

- 仰视英雄机位+大面积空旷前景（风吹广场）；正面对称拍纪念碑性。
- 壁画墙可全幅正拍当画中画；人影极少极小，强化「巨物与个体」的尺度诗。
- 广场必须空——空旷是主题不是缺陷。

## 七、图形与材质语言

- 反重力悬挑几何——飞碟、圆环、巨型悬臂、折板屋顶；粗壮雕塑体量+纤细支点的力学戏剧。
- 马赛克壁画里是程式化的宇航员、原子轨道、和平鸽与星辰。
- 材质隐喻：weathered Soviet concrete, smalti mosaic mural, cracked paving slabs——帝国的余温。

## 八、媒介宣称

- mediumClaim：melancholic documentary photography of a lost future, medium-format film with muted tonality。
- 表面处理：风化哑光混凝土+玻璃马赛克微光；建筑摄影级空间写实的苍凉纪实版本。

## 九、字体图文

- 标题：思源黑体 Heavy（纪念碑式方正粗黑）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text（尤禁红色宣传排印）；字幕由渲染层排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Soviet modernist architecture of the 1970s, a monumental raw concrete building shaped like a flying saucer hovering on a slender core, bold cantilevered volumes and sweeping ramps, a giant colorful smalti mosaic mural of cosmonauts, atoms and stars covering one facade wall, vast empty windswept plaza with cracked paving slabs, dramatic lead-gray overcast sky, cosmic utopian ambition meeting quiet decay, heroic low-angle perspective, weathered gray concrete punctured by saturated mosaic red, cobalt and gold, retro-futuristic socialist grandeur, melancholic documentary photography of a lost future"
- 负面短语："no propaganda poster graphics, no red typography, no bright sunny holiday mood, no modern glass towers, no crowds, no cars, no cartoon style, no heavy fog hiding the form, no neon lights, no text, no watermark"
- 色板行："Palette: weathered concrete gray #9B968C, precast panel light #B4AFA3, mosaic vermilion #B23A2E, cobalt inlay #20508D, turquoise tesserae #2F8DA1, golden smalti #C7A22B"
- 冲突禁词：propaganda poster / red typography / sunny holiday / glass towers / crowds / neon。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：纪念碑凝视派——power2.out 沉重缓起缓收，长镜头静观，运动稀少而庄重。
- 入场：ent-rise 巨构自地平线缓慢升起、ent-mask-reveal 马赛克壁画逐块拼亮。
- 转场：trn-dip-black 章节沉入暮色、trn-world-pan 扫过空旷广场。
- 运镜与强调：cam-push-in 仰视缓推、cam-pull-back 缓退显孤独尺度；emp-highlight-sweep 壁画扫光；amb-breathing 铅灰天微暗涌。
- 禁忌：快切、欢快节奏、海报式图形运动——庄重与苍凉是节拍器。

## 十二、禁止项与验收清单

- 禁止海报化排印元素；禁止晴空度假感；禁止马赛克色溢出壁画面域；禁止拆掉「空旷」。
- [ ] 1. 存在反重力悬挑体量（飞碟/圆环/悬臂），力学戏剧成立。
- [ ] 2. 饱和色全部锁在马赛克壁画面域内，混凝土保持灰阶。
- [ ] 3. 天空为铅灰或暮色，无晴空万里。
- [ ] 4. 广场空旷、人影极少极小，孤独尺度诗成立。
- [ ] 5. 无宣传海报排印元素，媒介为建筑纪实摄影。
`,
    builtIn: true,
  },
  {
    id: 'ar-cycladic-white-village',
    name: '地中海白村',
    nameEn: 'Cycladic White Village',
    category: '建筑空间',
    description:
      '一整片白色方糖沿悬崖跌落进蓝得发烫的海，教堂的蓝穹顶浮在白浪尖上，墙角全是被手抹圆的。明快纯净的地中海式松弛与盐味阳光。',
    suitableFor: '热力学与被动降温（反照率、热质量）、地中海气候与聚落形态、石灰材料化学、抗震几何、旅游经济与遗产',
    palette: {
      bg: '#F8F5EC',
      primary: '#1B6FA8',
      secondary: '#CBD5E0',
      accent: ['#2A5CA8', '#C1447E'],
    },
    fonts: { display: '思源黑体 Medium（圆角柔和的地中海手工感）', body: '思源黑体 Light' },
    mood: ['明快', '纯净', '松弛', '盐味阳光'],
    forbidden: [
      '禁止直角锐边（一切转角必须手抹圆润）',
      '禁止白墙脏旧发灰（石灰年年重刷，白是崭新的）',
      '禁止阴天（硬光下的冷暖双白是本体）',
      '禁止蓝色泛滥成整墙（蓝只属于穹顶、门窗与海天）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '海风台阶派：power2.inOut 沿台阶级级而下的轻快节奏，落位圆润无棱角',
      entranceStyle: '滑入淡显（ent-slide-fade）白盒子沿坡地逐级入画 + 弹入定位（ent-pop-scale）蓝穹顶圆润落位',
      transitionStyle: '推移换幕（trn-push）沿巷道纵深推进 + 匹配切换（trn-match-shape）穹顶圆对圆形元素接幕',
      notes:
        '群组编排 cho-stagger-list 白盒子沿悬崖错峰点亮；强调 emp-pulse 蓝穹顶轻脉冲；运镜 cam-pan 沿海平线横摇、cam-push-in 巷道纵深推进；节奏明快但不弹跳',
    },
    mediumClaim: 'clean sunlit travel-photography clarity, crisp digital capture with brilliant Mediterranean light',
    texture: {
      heroTexture: '厚涂石灰的手抹墙面，涂层下石砌微起伏',
      secondary: ['火山石步道的灰褐铺地', '手抹圆角的塑性转角'],
      grainLevel: 0,
      grainPromptWord: 'clean crisp sunlit surface',
      edgeQuality: '手工抹圆的柔和转角，无机器直角',
      agingLevel: 'none（石灰年年重刷，白是崭新的）',
    },
    lighting: {
      model: '正午高角度地中海硬光（brilliant Mediterranean sunlight, near-overexposed white walls）',
      shadow: '投影短而锐利，阴面染天空蓝，海面高光闪烁',
      gradeName: 'aegean-double-white',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'Cycladic white village architecture of Santorini, whitewashed lime-plastered cubic houses with rounded hand-smoothed corners, a blue-domed chapel and cobalt doors and shutters, stepped alleys and terraces cascading down a caldera cliff toward the Aegean sea, thick sculptural walls with small deep-set windows, brilliant Mediterranean sunlight casting crisp blue-tinted shadows on white walls, one magenta bougainvillea spilling over a wall, soft organic geometry stacked like sugar cubes, high-key white palette against saturated sea and sky blues, serene maritime stillness, vernacular passive-cooling architecture, clean sunlit travel-photography clarity',
      negativePrompt:
        'no gray weathered dirty walls, no sharp machine-cut edges, no dense modern city, no cars, no overcast gloom, no neon, no tropical resort kitsch, no crowds, no ornament moldings, no text, no watermark',
      paletteLine:
        'Palette: sunlit lime white #F8F5EC, cool shadow white #CBD5E0, dome cobalt #2A5CA8, Aegean blue #1B6FA8, bougainvillea magenta #C1447E, volcanic stone gray-brown #8B8072',
      bannedWords: ['dirty walls', 'machine-cut edges', 'overcast gloom', 'neon', 'resort kitsch', 'crowds'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F8F5EC',
        '--primary': '#1B6FA8',
        '--secondary': '#CBD5E0',
        '--accent': '#2A5CA8',
        '--accent-2': '#C1447E',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：地中海白村（ar-cycladic-white-village）v1.0

## 一、风格宣言

- 第一眼感觉：一整片白色方糖沿悬崖跌落进蓝得发烫的海，教堂的蓝穹顶浮在白浪尖上，墙角全是被手抹圆的。
- 来源考证：希腊基克拉泽斯群岛（圣托里尼/米科诺斯等）风土建筑：立方体石屋+石灰涂层（limewash 兼具反射降温与消毒，1930 年代政令统一白蓝配色呼应国旗与爱琴海）；厚墙小窗+穴居屋（yposkafa）利用热质量被动调温，拱与穹顶抗震，蓝穹顶教堂为天际线图腾——教科书级的被动式气候设计。参考链接：Greek News Agenda「Cycladic architecture」专题（https://www.greeknewsagenda.gr/cycladic-architecture/）、Santorini View 传统建筑专题（santorini-view.com）。
- 一句话 DNA：手抹圆角的白色方糖沿悬崖跌落——硬光下的双白与三层蓝。
- 温度与性格：中性偏暖｜明快、纯净、地中海式的松弛与盐味阳光。
- 与库内近邻差异：ma-minimal-white 是纸面排版的白——本条的白是石灰材料在硬光下的物理行为（冷暖双白+圆角体量）；wc-ndebele 是白墙上的彩绘几何纹样，本条墙面无纹样、靠体量与光说话。
- 适用：热力学被动降温、地中海聚落、石灰化学、抗震几何、旅游遗产；不适用：阴郁暗调与工业机械题材。

## 二、复刻钥匙

1. 手抹圆角的白色立方体堆叠韵律——无锐利机器直角。
2. 阳面暖白/阴面冷白的双白系统+穹顶/海/门窗三层蓝。
3. 悬崖跌落构图+正午硬光短影，一丛洋红三角梅点缀。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F8F5EC | sunlit lime white | 石灰白阳面底 |
| 主色 | #1B6FA8 | Aegean blue | 爱琴海蓝与文字 |
| 次色 | #CBD5E0 | cool shadow white | 白墙冷影 |
| 强调一 | #2A5CA8 | dome cobalt | 穹顶钴蓝 |
| 强调二 | #C1447E | bougainvillea magenta | 三角梅洋红（只准一丛花） |

- 规律：白占 60% 以上且必分「阳面暖白/阴面冷白」两档（白的立体全靠这对冷暖）；蓝分穹顶/海/门窗三层深浅；洋红只准一丛花；火山石步道灰褐 #8B8072 做地面低区。

## 四、光线模型

- 模型：正午高角度地中海硬光——白墙阳面近过曝、阴面染天空蓝；投影短而锐利；海面高光闪烁。
- 英文描述词：brilliant Mediterranean sunlight, near-overexposed white walls, crisp blue-tinted shadows, sparkling sea highlights。
- 调色名：aegean-double-white。

## 五、质感与年代伪影

- 石灰涂层肌理 2 档（thick limewash, hand-smoothed plaster）；涂层下石砌起伏 1 档（soft underlying stone bumps）；火山石铺地 1 档；颗粒 0-1 档。
- 边缘品质：手工抹圆的柔和转角；做旧等级：none——石灰年年重刷，白是崭新的。
- 年代伪影：无。

## 六、画幅与构图律

- 沿悬崖的斜向俯瞰让白村「流」向海面（透视景观视角，非地图鸟瞰）。
- 巷道内平视拍白墙峡谷+一线蓝天；蓝穹顶做前景锚点、海做背景幕布。
- 天际线是白色体块的堆叠韵律，巷道台阶顺地形自由生长。

## 七、图形与材质语言

- 手工抹圆的立方体——一切转角圆润如捏塑；穹顶、筒拱、外挂楼梯、矮烟囱的圆几何词汇。
- 材质隐喻：whitewashed lime plaster, rounded hand-smoothed corners, volcanic stone paving——阳光晒暖的石灰。

## 八、媒介宣称

- mediumClaim：clean sunlit travel-photography clarity, crisp digital capture with brilliant Mediterranean light。
- 表面处理：石灰哑光+海面高光；建筑摄影级空间写实的明快旅拍版本。

## 九、字体图文

- 标题：思源黑体 Medium（圆角柔和的地中海手工感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，用海蓝色文字压白底。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Cycladic white village architecture of Santorini, whitewashed lime-plastered cubic houses with rounded hand-smoothed corners, a blue-domed chapel and cobalt doors and shutters, stepped alleys and terraces cascading down a caldera cliff toward the Aegean sea, thick sculptural walls with small deep-set windows, brilliant Mediterranean sunlight casting crisp blue-tinted shadows on white walls, one magenta bougainvillea spilling over a wall, soft organic geometry stacked like sugar cubes, high-key white palette against saturated sea and sky blues, serene maritime stillness, vernacular passive-cooling architecture, clean sunlit travel-photography clarity"
- 负面短语："no gray weathered dirty walls, no sharp machine-cut edges, no dense modern city, no cars, no overcast gloom, no neon, no tropical resort kitsch, no crowds, no ornament moldings, no text, no watermark"
- 色板行："Palette: sunlit lime white #F8F5EC, cool shadow white #CBD5E0, dome cobalt #2A5CA8, Aegean blue #1B6FA8, bougainvillea magenta #C1447E, volcanic stone gray-brown #8B8072"
- 冲突禁词：dirty walls / machine-cut edges / overcast gloom / neon / resort kitsch / crowds。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：海风台阶派——power2.inOut 沿台阶级级而下的轻快节奏，落位圆润无棱角。
- 入场：ent-slide-fade 白盒子沿坡地逐级入画、ent-pop-scale 蓝穹顶圆润落位。
- 转场：trn-push 沿巷道纵深推进、trn-match-shape 穹顶圆对圆形元素接幕。
- 编排与运镜：cho-stagger-list 白盒子沿悬崖错峰点亮；emp-pulse 蓝穹顶轻脉冲；cam-pan 沿海平线横摇、cam-push-in 巷道纵深推进。
- 禁忌：阴郁慢板、机械硬直角轨迹、过度弹跳卡通感。

## 十二、禁止项与验收清单

- 禁止直角锐边；禁止白墙脏旧发灰；禁止阴天；禁止蓝色泛滥成整墙。
- [ ] 1. 一切转角手抹圆润，无机器切割直角锐边。
- [ ] 2. 白分阳面暖白/阴面冷白两档，立体感靠冷暖对比。
- [ ] 3. 蓝只出现在穹顶、门窗与海天，无整墙蓝色。
- [ ] 4. 正午硬光短影，白墙近过曝且崭新洁净。
- [ ] 5. 白色体块沿悬崖跌落的堆叠韵律成立，洋红仅一丛。
`,
    builtIn: true,
  },
  {
    id: 'ar-moroccan-riad',
    name: '摩洛哥庭院',
    nameEn: 'Moroccan Riad Courtyard',
    category: '建筑空间',
    description:
      '推开一扇不起眼的门，外面的喧嚣消失了——翡翠与钴蓝的马赛克喷泉在庭院正中低语，马蹄拱围出一圈阴凉，头顶是一方亮得晃眼的天。私密丰饶的工匠文明「内向天堂」。',
    suitableFor: '微气候与蒸发降温、伊斯兰几何数学（密铺与星形对称）、水与文明、隐私的社会学、手工艺与材料',
    palette: {
      bg: '#C97F55',
      primary: '#5A3E28',
      secondary: '#1E7A6F',
      accent: ['#274E9B', '#C9973B'],
    },
    fonts: { display: '思源宋体 Medium（工匠雕饰感的衬线）', body: '思源黑体 Light' },
    mood: ['私密', '丰饶', '工匠', '内向天堂'],
    forbidden: [
      '禁止外立面视角（riad 的美学是内向的，街面故意朴素）',
      '禁止装饰越区（zellige 只在下段、木雕只在顶部——三段论是语法）',
      '禁止冷调布光（暖土色是底温）',
      '禁止把马蹄拱画成哥特尖拱',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '庭院水波派：sine.inOut 如喷泉涟漪的柔缓律动，对称展开，落位温润',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如推门入庭的拱形开幕 + 文本级联（ent-text-cascade）zellige 纹样逐块铺开',
      transitionStyle: '穿越推进（trn-zoom-through）穿过马蹄拱进入下一景 + 匹配延续（trn-match-carry）以喷泉水面倒影接幕',
      notes:
        '中轴对称构图用 cho-hero-first 喷泉先行、回廊元素跟进；强调 emp-highlight-sweep 沿 zellige 星形纹样扫光；氛围 amb-glow-pulse 黄铜灯星形光斑微闪；运镜 cam-push-in 沿中轴推向喷泉',
    },
    mediumClaim: 'warm ambient interior photography, rich color capture with artisanal material detail',
    texture: {
      heroTexture: '手凿 zellige 釉面马赛克，微不规则的手工闪光',
      secondary: ['tadelakt 石灰抹光的丝滑墙面', '雕花石膏藤蔓密纹与彩绘雪松木顶'],
      grainLevel: 0,
      grainPromptWord: 'rich clean artisanal detail',
      edgeQuality: '马蹄拱的圆润弧线+zellige 密铺的锐利几何分格',
      agingLevel: 'light（手工微不规则与岁月温润包浆，非破败）',
    },
    lighting: {
      model: '顶部天井唯一大光源，正午光柱直落喷泉（top-lit courtyard with a bright sky aperture）',
      shadow: '回廊留在凉爽半影里，上亮下暗的明暗二分',
      gradeName: 'riad-topdown-warm',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'traditional Moroccan riad courtyard interior, a symmetrical garden court with a central zellige-tiled fountain, geometric mosaic tilework in emerald green and cobalt blue, horseshoe arches on carved white stucco columns, warm terracotta floor tiles, rose-pink tadelakt plaster walls, carved cedar lintels and painted wooden ceilings, orange trees and potted palms in four sunken garden quadrants, a bright strip of sky above the open patio, dappled light and cool shaded galleries, brass lanterns casting star-pattern glow, intimate inward-facing paradise, rich artisanal Islamic craftsmanship, warm inviting stillness',
      negativePrompt:
        'no exterior street view, no open landscape, no minimalist empty interior, no cold blue lighting, no gothic pointed cathedral arches, no chinese or european ornament, no modern furniture, no crowds, no text, no watermark',
      paletteLine:
        'Palette: Marrakech clay pink #C97F55, zellige emerald #1E7A6F, zellige cobalt #274E9B, terracotta tile #B4633A, cedar dark brown #5A3E28, brass lantern gold #C9973B',
      bannedWords: ['exterior street view', 'cold blue lighting', 'gothic arches', 'modern furniture', 'minimalist empty', 'crowds'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C97F55',
        '--primary': '#5A3E28',
        '--secondary': '#1E7A6F',
        '--accent': '#274E9B',
        '--accent-2': '#C9973B',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：摩洛哥庭院（ar-moroccan-riad）v1.0

## 一、风格宣言

- 第一眼感觉：推开一扇不起眼的门，外面的喧嚣消失了——翡翠与钴蓝的马赛克喷泉在庭院正中低语，马蹄拱围出一圈阴凉，头顶是一方亮得晃眼的天。
- 来源考证：riad（阿拉伯语 riyāḍ「花园」）是马格里布-安达卢西亚血统的内向庭院宅：四分园+中央喷泉的经典制式可追至 12 世纪马拉喀什 Almoravid 宫殿遗构；墙面三段论——胸高以下 zellige 手凿马赛克、中段雕花石膏（gebs）、顶部彩绘雪松木；tadelakt 石灰抹光防水墙面；马蹄拱回廊；庭院比街面凉 10-15°C 的蒸发降温+烟囱效应是教科书级微气候设计。参考链接：维基 Riad (architecture) 词条（https://en.wikipedia.org/wiki/Riad_(architecture)）、Moroccan Architecture Guide（moratra.com，Riads/Zellige 词条）。
- 一句话 DNA：中轴喷泉四分庭院+墙面三段论——顶光天井里的内向天堂。
- 温度与性格：暖｜私密、丰饶、工匠文明的「内向天堂」。
- 与库内近邻差异：wc-persian-miniature 是高地平线无阴影的细密画程式——纸上绘画；本条是真实庭院空间的光影与材质，zellige 是建筑表面而非画面纹样；wc-batik/wc-madhubani 是织物与民画的满铺图案，本条的装饰严格锁进建筑分区。
- 适用：微气候蒸发降温、伊斯兰几何、水与文明、隐私社会学、手工艺材料；不适用：开阔外景与冷调极简题材。

## 二、复刻钥匙

1. 中轴对称四分庭院+中央 zellige 马赛克喷泉。
2. 墙面三段论：zellige 下段/雕花石膏中段/雪松木顶部——装饰锁进建筑分区。
3. 顶光天井+回廊凉影的明暗二分，黄铜灯星形光斑。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C97F55 | Marrakech clay pink | 马拉喀什土粉墙底 |
| 主色 | #5A3E28 | cedar dark brown | 雪松木深褐与文字 |
| 次色 | #1E7A6F | zellige emerald | zellige 翡翠绿 |
| 强调一 | #274E9B | zellige cobalt | zellige 钴蓝 |
| 强调二 | #C9973B | brass lantern gold | 黄铜灯金 |

- 规律：暖土色打底（含陶土地砖 #B4633A）、冷宝石色做纹样；zellige 色永远以小块镶嵌出现、绝不整面平涂；金色只在灯具与门钉；上亮下暗（天光从顶洒下）。

## 四、光线模型

- 模型：顶部天井是唯一大光源——正午光柱直落喷泉，回廊留在凉爽半影里；黄铜镂空灯夜间投星形光斑。
- 英文描述词：top-lit courtyard with a bright sky aperture, cool shaded arcades, dappled foliage light, star-pattern lantern glow at dusk。
- 调色名：riad-topdown-warm。

## 五、质感与年代伪影

- zellige 手凿马赛克 3 档（hand-cut glazed tesserae, slight irregularity）；tadelakt 石灰抹光 2 档（silky polished lime plaster）；雕花石膏+雪松木雕 2 档（carved stucco, painted cedar）；颗粒 0-1 档。
- 边缘品质：马蹄拱圆润弧线+zellige 密铺锐利分格；做旧等级：light——手工微不规则与温润包浆。
- 年代伪影：无。

## 六、画幅与构图律

- 一点透视沿中轴对喷泉（对称仪式感）；回廊内向外拍「拱框中的庭院」画中画。
- 仰拍天井方形蓝天+四周挑檐；细节特写给 zellige 与水面反射。
- 严格中轴对称的四分庭院平面是构图骨架。

## 七、图形与材质语言

- 马蹄拱与尖拱的连拱廊；zellige 的星形/放射几何密铺（8/12 角星系统）；雕花石膏的藤蔓密纹。
- 一切装饰锁在建筑构件的分区里——三段论即语法。
- 材质隐喻：zellige mosaic tilework, tadelakt plaster, carved stucco, painted cedar ceilings, brass lanterns——工匠文明的层积。

## 八、媒介宣称

- mediumClaim：warm ambient interior photography, rich color capture with artisanal material detail。
- 表面处理：釉面马赛克微光+石灰抹光丝滑；建筑摄影级空间写实的暖调室内版本。

## 九、字体图文

- 标题：思源宋体 Medium（工匠雕饰感的衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，可用金色细线框呼应黄铜灯。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "traditional Moroccan riad courtyard interior, a symmetrical garden court with a central zellige-tiled fountain, geometric mosaic tilework in emerald green and cobalt blue, horseshoe arches on carved white stucco columns, warm terracotta floor tiles, rose-pink tadelakt plaster walls, carved cedar lintels and painted wooden ceilings, orange trees and potted palms in four sunken garden quadrants, a bright strip of sky above the open patio, dappled light and cool shaded galleries, brass lanterns casting star-pattern glow, intimate inward-facing paradise, rich artisanal Islamic craftsmanship, warm inviting stillness"
- 负面短语："no exterior street view, no open landscape, no minimalist empty interior, no cold blue lighting, no gothic pointed cathedral arches, no chinese or european ornament, no modern furniture, no crowds, no text, no watermark"
- 色板行："Palette: Marrakech clay pink #C97F55, zellige emerald #1E7A6F, zellige cobalt #274E9B, terracotta tile #B4633A, cedar dark brown #5A3E28, brass lantern gold #C9973B"
- 冲突禁词：exterior street view / cold blue lighting / gothic arches / modern furniture / minimalist empty / crowds。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：庭院水波派——sine.inOut 如喷泉涟漪的柔缓律动，对称展开，落位温润。
- 入场：ent-mask-reveal 推门入庭的拱形开幕、ent-text-cascade zellige 纹样逐块铺开。
- 转场：trn-zoom-through 穿过马蹄拱进入下一景、trn-match-carry 以喷泉水面倒影接幕。
- 编排与强调：cho-hero-first 喷泉先行、回廊元素跟进；emp-highlight-sweep 沿 zellige 星形纹样扫光；amb-glow-pulse 黄铜灯星形光斑微闪；cam-push-in 沿中轴推向喷泉。
- 禁忌：打破对称的乱序运动、冷调闪切、外景穿帮。

## 十二、禁止项与验收清单

- 禁止外立面视角；禁止装饰越区；禁止冷调布光；禁止马蹄拱画成哥特尖拱。
- [ ] 1. 视角在庭院内部，中轴对称、喷泉居中。
- [ ] 2. 墙面三段论成立：zellige 下段/石膏中段/雪松木顶部。
- [ ] 3. zellige 色以小块镶嵌出现，无整面平涂。
- [ ] 4. 光从顶部天井洒下，回廊留在凉影里，整体暖调。
- [ ] 5. 拱为马蹄拱/圆弧拱，无哥特尖拱与现代家具。
`,
    builtIn: true,
  },
  {
    id: 'ar-wabisabi-interior',
    name: '侘寂室内',
    nameEn: 'Wabi-Sabi Interior',
    category: '建筑空间',
    description:
      '昏暗的小房间里，粗糙土墙的稻草还看得见，凹间里一只歪歪的陶碗、一支枯枝——什么都旧，什么都静，时间在这里有质感。谦卑寂静、接纳不完美的深沉治愈。',
    suitableFor: '时间与熵（材料老化科学）、修复与可持续（金缮哲学）、日本美学史、不完美心理学与正念、传统营造材料',
    palette: {
      bg: '#B0A188',
      primary: '#3B342C',
      secondary: '#C9BB97',
      accent: ['#EDE5D3', '#6B5844'],
    },
    fonts: { display: '思源宋体 Light（枯笔感的细衬线）', body: '思源黑体 Light' },
    mood: ['谦卑', '寂静', '不完美', '时间质感'],
    forbidden: [
      '禁止崭新光洁（包浆、裂纹、褪色是内容本身）',
      '禁止对称与成双（不齐整是宇宙观）',
      '禁止照亮全屋（阴影是空间的一半，谷崎《阴翳礼赞》语境）',
      '禁止器物摆满（一碗一枝已是全部）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '呼吸凝视派：power1.out 极缓吐纳，元素如尘埃落定，运动少到近乎静止',
      entranceStyle: '模糊聚焦（ent-blur-focus）从昏暗中浮现 + 滑入淡显（ent-slide-fade）偏置一隅的低调入画',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）如障子光变化 + 留白呼吸拍（trn-ma-beat）转场间隙停一拍',
      notes:
        '强调用 emp-tome-e 静止长凝与 emp-moving-hold 微息保持；氛围 amb-breathing 障子光极缓呼吸；运镜 cam-push-in 低机位坐视线缓推凹间；禁一切快速与对称运动',
    },
    mediumClaim: 'quiet available-light interior photography, low-key film capture with tactile material presence',
    texture: {
      heroTexture: '土壁稻草肌理，可见黏土与稻秆的粗糙抹面',
      secondary: ['风化木柱梁的包浆木纹', '手捏乐烧陶的釉裂与不匀', '褪色榻榻米编织'],
      grainLevel: 2,
      grainPromptWord: 'soft low-light film grain',
      edgeQuality: '手工不均的柔化轮廓，直线只来自榻榻米缝与障子格',
      agingLevel: 'heavy（包浆、裂纹、褪色是内容本身，可选一处金缮）',
    },
    lighting: {
      model: '障子纸滤过的低照度漫光（dim diffused daylight through paper shoji）',
      shadow: '阴影深而透明，角落沉入近黑，低调影调',
      gradeName: 'shoji-dim-earthen',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'wabi-sabi Japanese tea-room interior, rough earthen plaster walls with visible clay and straw texture, weathered dark wooden posts and beams, a low tokonoma alcove holding one hand-formed raku ceramic bowl and a single dry branch, tatami flooring faded to soft straw yellow, dim diffused daylight glowing through paper shoji screens, deep quiet shadows filling the corners, asymmetric sparse composition with generous emptiness, patina, cracks and repairs celebrated as beauty, muted earth palette of clay brown, ash gray and charcoal, humble natural materials, meditative stillness where the passage of time is visible',
      negativePrompt:
        'no glossy new surfaces, no bright saturated colors, no symmetry, no clutter, no modern furniture, no plastic materials, no strong direct sunlight, no ornate gilded decoration, no pure white minimalism, no text, no watermark',
      paletteLine:
        'Palette: earthen wall gray-brown #B0A188, faded tatami straw #C9BB97, shoji glow cream #EDE5D3, dry branch brown #6B5844, charred timber charcoal #3B342C, ash glaze gray-green #8E9289',
      bannedWords: ['glossy new', 'saturated colors', 'symmetry', 'clutter', 'plastic', 'gilded decoration'],
    },
    rendering: {
      cssVars: {
        '--bg': '#B0A188',
        '--primary': '#3B342C',
        '--secondary': '#C9BB97',
        '--accent': '#EDE5D3',
        '--accent-2': '#6B5844',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.28,
    },
    design: `# DESIGN：侘寂室内（ar-wabisabi-interior）v1.0

## 一、风格宣言

- 第一眼感觉：昏暗的小房间里，粗糙土墙的稻草还看得见，凹间里一只歪歪的陶碗、一支枯枝——什么都旧，什么都静，时间在这里有质感。
- 来源考证：源于 15-16 世纪日本茶道美学，千利休（1522-1591）为定型者——1582 年待庵茶室仅两叠、土壁不施罩面、躙口（nijiriguchi）令武士卸刀躬身；乐烧茶碗以手捏不匀为贵；「侘」出茶道之简、「寂」出诗歌之老，合成词经 Leonard Koren（在世，仅入考证不入提示词）1994 年《Wabi-Sabi for Artists, Designers, Poets & Philosophers》向西方定名。参考链接：The Conversation「wabi-sabi 美学考」（https://theconversation.com/what-is-the-japanese-wabi-sabi-aesthetic-actually-about-miserable-tea-and-loneliness-for-starters-220026）、Remodelista「Koren《Wabi-Sabi》书评」（remodelista.com）。
- 一句话 DNA：土壁昏光里一碗一枝——时间包浆的不对称留空美学。
- 温度与性格：中性偏暖｜谦卑、寂静、接纳不完美的深沉治愈。
- 与库内近邻差异：ma-minimal-white 是原研哉纸面设计的「空」——崭新、明亮、平面；sumie-zen 是纸上水墨笔法程式；kyoto-daily-light 是动画的明亮窗光日常——本条是室内空间的材质哲学：粗土墙、包浆木、昏暗障子光，可触摸、偏暗、旧而深。
- 适用：材料老化科学、金缮哲学、日本美学史、不完美心理学、传统营造材料；不适用：明亮欢快与崭新科技题材。

## 二、复刻钥匙

1. 土壁稻草肌理+风化木+乐烧陶的三重材质包浆。
2. 障子昏光+深阴影的低调布光——阴影是空间的一半。
3. 不对称偏置+大留空+低坐视线（离地 40-60cm 茶室视角）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #B0A188 | earthen wall gray-brown | 土壁灰褐底 |
| 主色 | #3B342C | charred timber charcoal | 烧杉炭黑与文字 |
| 次色 | #C9BB97 | faded tatami straw | 褪色榻榻米黄 |
| 强调一 | #EDE5D3 | shoji glow cream | 障子纸漫光米白（唯一亮区） |
| 强调二 | #6B5844 | dry branch brown | 枯枝褐 |

- 规律：全域低饱和大地色（另含灰釉青灰 #8E9289）；明度中偏暗（障子是唯一亮区）；无纯白无纯黑，一切颜色像蒙了一层时间的灰；点缀色也必须是「褪色后」的。

## 四、光线模型

- 模型：障子纸滤过的低照度漫光——方向性弱、阴影深而透明；角落沉入近黑；无人工光或仅一点烛级暖光。
- 英文描述词：dim diffused daylight through paper shoji, deep transparent shadows, low-key tonal range, candle-level warm accent。
- 调色名：shoji-dim-earthen。

## 五、质感与年代伪影

- 土壁稻草肌理 3 档（rough earthen plaster with visible straw and clay）；木材风化包浆 3 档（weathered wood grain, patina）；陶器手捏釉面 2 档（hand-formed raku glaze, cracks）；榻榻米编织 1 档；金缮细节 0-1 档（可选 kintsugi gold seam 一处）；颗粒 2 档。
- 边缘品质：手工不均的柔化轮廓；做旧等级：heavy——包浆、裂纹、褪色是内容本身。
- 年代伪影：无媒介伪影（老化属于材料本体而非胶片）。

## 六、画幅与构图律

- 低机位坐视线（离地 40-60cm 的茶室视角）；凹间（tokonoma）做画中画焦点。
- 主体偏置一隅、留 50% 以上空；特写贴近材质让肌理占满画面。
- 不对称、不成对、不满铺——构图永远偏置留空。

## 七、图形与材质语言

- 歪斜的天然木柱保留节疤与弯曲；器物轮廓手工不均（乐烧碗的塌与歪）。
- 直线只来自榻榻米缝与障子格，且被材质柔化。
- 材质隐喻：earthen plaster, weathered timber, raku ceramics, faded tatami, paper shoji——时间的五种质感。

## 八、媒介宣称

- mediumClaim：quiet available-light interior photography, low-key film capture with tactile material presence。
- 表面处理：粗糙哑光+温润包浆；建筑摄影级空间写实的昏光茶室版本。

## 九、字体图文

- 标题：思源宋体 Light（枯笔感的细衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层排版，偏置留空、字色用炭黑非纯黑。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "wabi-sabi Japanese tea-room interior, rough earthen plaster walls with visible clay and straw texture, weathered dark wooden posts and beams, a low tokonoma alcove holding one hand-formed raku ceramic bowl and a single dry branch, tatami flooring faded to soft straw yellow, dim diffused daylight glowing through paper shoji screens, deep quiet shadows filling the corners, asymmetric sparse composition with generous emptiness, patina, cracks and repairs celebrated as beauty, muted earth palette of clay brown, ash gray and charcoal, humble natural materials, meditative stillness where the passage of time is visible"
- 负面短语："no glossy new surfaces, no bright saturated colors, no symmetry, no clutter, no modern furniture, no plastic materials, no strong direct sunlight, no ornate gilded decoration, no pure white minimalism, no text, no watermark"
- 色板行："Palette: earthen wall gray-brown #B0A188, faded tatami straw #C9BB97, shoji glow cream #EDE5D3, dry branch brown #6B5844, charred timber charcoal #3B342C, ash glaze gray-green #8E9289"
- 冲突禁词：glossy new / saturated colors / symmetry / clutter / plastic / gilded decoration。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：呼吸凝视派——power1.out 极缓吐纳，元素如尘埃落定，运动少到近乎静止。
- 入场：ent-blur-focus 从昏暗中浮现、ent-slide-fade 偏置一隅的低调入画。
- 转场：trn-defocus-dissolve 如障子光变化、trn-ma-beat 转场间隙停一拍（留白呼吸）。
- 强调与氛围：emp-tome-e 静止长凝、emp-moving-hold 微息保持；amb-breathing 障子光极缓呼吸；cam-push-in 低机位坐视线缓推凹间。
- 禁忌：快速运动、对称编排、满铺同步——静与空是节拍器。

## 十二、禁止项与验收清单

- 禁止崭新光洁；禁止对称与成双；禁止照亮全屋；禁止器物摆满。
- [ ] 1. 土壁可见黏土与稻草肌理，木面有包浆与节疤。
- [ ] 2. 器物不超过一碗一枝级别的稀疏，凹间为焦点。
- [ ] 3. 光只从障子透入，角落沉入近黑，低调影调成立。
- [ ] 4. 构图不对称偏置，留空 50% 以上。
- [ ] 5. 无纯白纯黑无饱和色，一切颜色蒙着时间的灰。
`,
    builtIn: true,
  },
]
