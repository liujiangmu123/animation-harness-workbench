import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 D · 世界插画工艺（6 个，id 前缀 iw-，避免与已接线 illustrators.ts 的 il- 前缀计数混淆）。
 * 调研锚点（2026-07-20 WebSearch）：
 * - UPA Cartoon Modern：扁平图标化角色、消失的墙与漂浮家具、逐场景表现主义换色（animationobsessive.substack.com / cartoonresearch.com）；
 * - 剪切拼贴定格：维多利亚铜版画与旧照片素材、铰链关节、下颌单独开合、喷枪渐变背景、突兀步进运动（openculture.com / pixartprinting.co.uk / telegraph.co.uk）；
 * - Low-poly：每面单法线平面着色、顶点色代贴图、限色板、定向光切出几何明暗（tripo3d.ai / polylusion.com / hextantstudios.com）；
 * - 黏土浮雕插画：普通塑泥在插画板上抹压成浅浮雕、拇指晕色天空、梳齿/牙刷压纹、棚拍侧光（barbarareid.ca 工艺页）；
 * - 16-bit 像素：精灵 15 色+透明、抖动模拟渐变、禁抗锯齿（snes.nesdev.org / megacatstudios.com）；等距像素 2:1 双轴测网格；
 * - 水粉编辑插画：不透明哑光平涂、限 4-5 色相、阴影画成平面形状、干笔颗粒（posterlike.com / streamlinepublishing.com）。
 * 结构遵循 style-seeds.ts 七章 DESIGN 黄金样本（同 japanese-aesthetics.ts 最新格式）；
 * promptKit.styleSuffix 为逐字锁定区（40-80 词），英文 prompt 只用工艺/媒介/流派词，不出现艺术家名与作品名。
 * 与既有风格的差异点（pm-pixel-art / gd-snes-golden-pixel / ds-isometric-tech /
 * pm-claymation / st-clay-stopmotion / st-archival-collage / paper-craft-collage / whiteboard-sketch /
 * warm-storybook / watercolor-pastoral 等）逐一写进各自 design 的「风格定位」。
 */
export const ILLUSTRATION_WORLD_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'iw-cartoon-modern-fifties',
    name: '五〇卡通现代',
    nameEn: 'Fifties Cartoon Modern',
    category: '世界插画工艺',
    description: '五十年代现代主义动画的画风革命：角色是扁平的图标而非立体的人，墙壁消失、一把漂浮的椅子就定义了房间，底色随情绪逐场景换色。爵士节拍的有限动画，中世纪现代设计的动画分身。',
    suitableFor: '设计史与媒介史、心理学与行为科学、经济学原理、城市与家庭生活科学、想要爵士时代轻快讲解感的概念科普',
    palette: {
      bg: '#F3E9D6',
      primary: '#2B2A26',
      secondary: '#3A8E8C',
      accent: ['#E85C41', '#E9B44C'],
    },
    fonts: { display: '思源黑体 Heavy（几何硬朗，Futura 气质）', body: '思源黑体 / Noto Sans SC' },
    mood: ['爵士', '摩登', '机智', '图形化'],
    forbidden: ['写实透视与三维体积（画面必须坦率地扁平）', '柔和渐变阴影（明暗用色块切分）', '完整描绘的背景（背景只留一两件道具定义空间）', '轮廓线与色块严丝合缝（线可以故意偏出色块）', '迪士尼式圆润写实角色'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '有限动画的爵士节拍：power3.out 快入急停 + 1-2 拍保持，动作走姿态到姿态，禁丝滑长补间',
      entranceStyle: '方向滑入（ent-slide-fade）与弹性放大（ent-pop-scale）；角色入场后静止卡姿态，只动眼睛或一只手',
      transitionStyle: '硬切（trn-hard-cut）为主，情绪转折用整幅底色随景换色（trn-color-carry 继承图形、置换底色）',
      notes: '有限动画纪律：一次只动一个部位，背景永远静止；漂浮家具用 ent-rise 轻升定义新空间；换景=换底色（表现主义换色），一片至多 4 次',
    },
    mediumClaim: 'flat 1950s modernist cartoon cel with dry-brush paint texture on a paper-toned field',
    promptKit: {
      styleSuffix:
        '1950s modernist cartoon style, flat graphic shapes on a warm paper field #F3E9D6, angular simplified characters drawn as icons with thin charcoal #2B2A26 contour lines offset from their fill colors, abstract backgrounds where walls vanish and a single floating chair defines the room, bold flat zones of tomato red #E85C41, mustard #E9B44C and dusty teal #3A8E8C, expressionistic color shifts between scenes, dry-brush paint texture inside flat shapes, mid-century animation design, no realistic perspective, no soft shading, no photorealism',
      negativePrompt:
        'no realistic perspective depth, no soft airbrushed shading, no photorealism, no 3D render, no fully detailed realistic backgrounds, no anime style, no neon colors, no text, no watermark',
      paletteLine:
        'Palette: warm paper #F3E9D6, charcoal #2B2A26, dusty teal #3A8E8C, tomato red #E85C41, mustard #E9B44C',
      bannedWords: ['photorealistic', '3D render', 'soft shading', 'realistic perspective', 'anime'],
    },
    design: `# 视觉规范：五〇卡通现代

## 风格定位

五十年代的动画公司决定不再模仿现实：角色压扁成会走路的图标，鼻子是三角形，身体是一个色块；房间的墙消失了，一把漂浮的椅子加一盏吊在半空的灯就是全部布景；讲到伤心处，整幅底色直接换成蓝灰——颜色跟着情绪走而不是跟着物理走。轮廓线故意从色块上偏出去一点，像印刷套歪，也像爵士乐踩在反拍上。与「昭和赛璐璐」（showa-retro-cel，70 年代 TV 赛璐璐质感、胶片颗粒）的差异点：本风格是 50 年代现代主义设计感、纸底无胶片；与「中古企业现代主义」（ds-midcentury-corp，VI 手册的编号规格线）的差异点：本风格是动画叙事的舞台，角色永远是主角。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F3E9D6 | 暖纸底：可整幅随情绪换色 | 约 45% |
| 主色 | #2B2A26 | 炭黑细线：轮廓、文字（故意偏位） | 约 10% |
| 结构色 | #3A8E8C | 烟青：次级色块、冷静段落 | 约 20% |
| 强调-茄红 | #E85C41 | 番茄红：主角色块、重音 | 合计 ≤25% |
| 强调-芥末 | #E9B44C | 芥末黄：道具、高亮 | 同上 |

- 换景换底色：底色是情绪仪表盘，同一场景内保持不变。
- 色块之间无渐变无投影，重叠处直接压色。

## 字体

- 标题：思源黑体 Heavy，几何硬朗、可斜切排版
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：68 / 42 / 27 / 18px；标题可与图形色块穿插

## 构图与版式

- 舞台极简：一屏至多一个角色 + 两件漂浮道具，无墙无地平线
- 角色姿态即构图：剪影必须一眼可读（眯眼测试）
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距
- 非对称平衡：大色块偏置一侧，细线与小道具在对角找平

## 图形与材质语言

- 图标化造型：一切形体由三角、圆弧、梯形拼成，棱角分明
- 细轮廓线 1.5-2px 炭黑，允许偏出色块 2-4px（套歪的俏皮）
- 色块内部带干笔刷纹理（不透明度 4-5%），像颜料在纸上拖过
- 图表卡通化：柱状图是高低不一的色块楼房、箭头是角色的手势

## 图像生成提示词修饰段

1950s modernist cartoon style, flat graphic shapes on a warm paper field #F3E9D6, angular simplified characters drawn as icons with thin charcoal #2B2A26 contour lines offset from their fill colors, abstract backgrounds where walls vanish and a single floating chair defines the room, bold flat zones of tomato red #E85C41, mustard #E9B44C and dusty teal #3A8E8C, expressionistic color shifts between scenes, dry-brush paint texture inside flat shapes, mid-century animation design, no realistic perspective, no soft shading, no photorealism

## 禁止项

- 禁止写实透视、三维体积与投影
- 禁止柔和渐变与羽化阴影
- 禁止画满细节的完整背景
- 禁止迪士尼式圆润写实角色
- 禁止轮廓线与色块严丝合缝（必须带套歪感）
`,
    builtIn: true,
  },
  {
    id: 'iw-victorian-cutout-theater',
    name: '维多利亚剪贴剧场',
    nameEn: 'Victorian Cutout Theater',
    category: '世界插画工艺',
    description: '铜版画绅士被剪刀剪下四肢、装上纸铰链，在喷枪渐变的天空舞台上突兀地步进移动——说话只动下颌那一片。荒诞比例、正经面孔、达达式的冷幽默：科学史与辟谣题材的黑色喜剧容器。',
    suitableFor: '科学史与荒诞发明史、医学史、社会观念变迁、辟谣与批判性思维、带黑色幽默的盘点',
    palette: {
      bg: '#E8DCC3',
      primary: '#2E241C',
      secondary: '#8A7A5E',
      accent: ['#4A7FA5', '#C65D4F'],
    },
    fonts: { display: '思源宋体 Heavy（维多利亚海报衬线气质）', body: '思源宋体 / Noto Serif SC' },
    mood: ['荒诞', '冷幽默', '古董', '剧场'],
    forbidden: ['平滑补间运动（剪贴件必须步进瞬移）', '剪贴件边缘羽化（剪刀边必须生硬）', '现代摄影素材与数码质感', '恐怖血腥（荒诞要正经脸，不要吓人）', '整体做旧滤镜盖过剪贴层次'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '剪贴定格的突兀：steps() 步进瞬移为主，无缓动无惯性，动作快而果断如剪刀落下',
      entranceStyle: '硬切式突然出现与弹性放大（ent-pop-scale，像纸偶被拍上舞台）；大件从画外整片滑入（ent-slide-fade 无缓出）',
      transitionStyle: '硬切（trn-hard-cut）与遮罩闭合（ext-mask-close，像巨物从天而降压住上一景）',
      notes: '定格纪律：肢体绕纸铰链分段步进转动（8-12fps 感），说话只动下颌一片；移动瞬到位不补间；喷枪渐变背景永远静止，只有剪贴件动',
    },
    mediumClaim: 'stop-motion cutout collage of antique engravings over an airbrushed backdrop',
    promptKit: {
      styleSuffix:
        'surreal victorian cutout collage theater, figures scissored from antique copperplate engravings and sepia photographs with fine crosshatch shading, visible hard cut edges slightly darkened, hinged paper-doll joints and detached talking jaws, absurd scale collisions, smooth airbrushed gradient sky stage #4A7FA5 behind flat aged-paper ground #E8DCC3, dark umber ink #2E241C linework, one salmon red #C65D4F absurd accent object, deadpan stop-motion puppet-show framing, matte print finish, no photorealism, no digital smoothness, no anime style',
      negativePrompt:
        'no photorealism, no clean vector shapes, no anime style, no soft digital blending on cutout figures, no modern photographic elements, no horror gore, no neat symmetrical composition, no text, no watermark',
      paletteLine:
        'Palette: aged paper #E8DCC3, umber ink #2E241C, faded sepia #8A7A5E, airbrush sky blue #4A7FA5, salmon red #C65D4F',
      bannedWords: ['photorealistic', 'vector', 'anime', 'smooth blending', 'modern photo'],
    },
    design: `# 视觉规范：维多利亚剪贴剧场

## 风格定位

从旧图书馆的铜版画册里剪下一位正经绅士，把他的下颌单独剪开、四肢装上纸铰链，放到一片喷枪喷出来的渐变天空前——然后让一只巨大的脚从天而降。素材是交叉排线的维多利亚版画与泛褐旧照片，剪刀边生硬、边缘故意压深；运动是定格步进的、突兀的、毫无缓动的。画面越古董，荒诞越锋利。与「档案拼贴超现实」（st-archival-collage，半调网点老杂志照片的超现实缝合）的差异点：本风格素材是铜版画线稿而非网点照片，且强调铰链关节与剧场舞台感；与「编辑部纸感拼贴」（ch-editorial-paper-collage，牛皮纸证据板）的差异点：那是新闻调查的桌面，这是荒诞喜剧的舞台；与「纸艺拼贴」（paper-craft-collage，彩色卡纸的温暖层叠）的差异点：本风格的纸片是印刷品尸块，冷幽默不温暖。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #E8DCC3 | 老纸米褐：舞台地面与底色 | 约 35% |
| 主色 | #2E241C | 深棕黑：版画线稿、文字 | 约 20% |
| 结构色 | #8A7A5E | 褪色褐灰：照片中间调、暗部 | 约 25% |
| 强调-天 | #4A7FA5 | 喷枪天蓝：渐变天空舞台 | 合计 ≤20% |
| 强调-红 | #C65D4F | 鲑红：荒诞道具、点睛一物 | 同上 |

- 剪贴件保持素材原色（版画黑褐、照片棕灰），彩色只属于背景与荒诞道具。
- 天空渐变是全画唯一的平滑过渡，其余一律硬边。

## 字体

- 标题：思源宋体 Heavy，维多利亚海报衬线，可加双线框
- 正文：思源宋体（回退 Noto Serif SC）
- 字号阶梯：62 / 38 / 25 / 17px；标题可排成老戏单的堆叠居中式

## 构图与版式

- 舞台式正面构图：地平线低置，剪贴件像纸偶立在台口
- 荒诞比例：一屏必有一处尺度错乱（巨大的手、迷你的建筑）
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，剪贴件不压字
- 剪贴件 3-7 件封顶：荒诞靠并置的精准，不靠堆料

## 图形与材质语言

- 剪刀边：剪贴件轮廓生硬、微微压深一圈（像描过边的剪口）
- 铰链关节：肩肘膝处可见纸钉圆点，下颌是独立的一片
- 交叉排线质感：版画素材的排线方向保留，禁模糊
- 喷枪背景：大颗粒柔渐变（天蓝→纸白），像喷漆模板喷出

## 图像生成提示词修饰段

surreal victorian cutout collage theater, figures scissored from antique copperplate engravings and sepia photographs with fine crosshatch shading, visible hard cut edges slightly darkened, hinged paper-doll joints and detached talking jaws, absurd scale collisions, smooth airbrushed gradient sky stage #4A7FA5 behind flat aged-paper ground #E8DCC3, dark umber ink #2E241C linework, one salmon red #C65D4F absurd accent object, deadpan stop-motion puppet-show framing, matte print finish, no photorealism, no digital smoothness, no anime style

## 禁止项

- 禁止平滑补间运动气质进入画面设计（一切像定格）
- 禁止剪贴件边缘羽化或数码柔合
- 禁止现代摄影素材与数码 UI 元素
- 禁止恐怖血腥与惊吓向表达
- 禁止对称工整构图（荒诞需要失衡）
`,
    builtIn: true,
  },
  {
    id: 'iw-lowpoly-dusk-terrain',
    name: '低多边形黄昏',
    nameEn: 'Low-Poly Dusk Terrain',
    category: '世界插画工艺',
    description: '几百个三角面搭出的微缩世界：每个面一个颜色、一次受光，日落方向的定向光把地形切成亮橙与暗蓝两族几何图案。没有贴图、没有柔边，剪影和色板扛起全部叙事——数字时代的折纸。',
    suitableFor: '地理与地形、生态系统、能源与基建、气候与洋流、把抽象数据地形化的概念科普',
    palette: {
      bg: '#26314E',
      primary: '#F0E7D6',
      secondary: '#5A6B96',
      accent: ['#F08A4B', '#6FAF8E'],
    },
    fonts: { display: '思源黑体 Medium（几何无衬线）', body: '思源黑体 / Noto Sans SC' },
    mood: ['几何', '静谧', '微缩', '黄昏'],
    forbidden: ['平滑着色与法线过渡（每个面必须整面一色）', '贴图纹理与表面细节', '轮廓描边（形靠面的明暗相接界定）', '多光源与环境光堆叠（定向光唯一）', '有机曲面（一切曲面由折面逼近）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '面片的庄重：power2.inOut 缓推缓移，像模型在转台上被灯光检阅，零弹跳',
      entranceStyle: '三角面逐面翻入（ent-mask-reveal 分面揭示，80-120ms 错峰）与整体升起（ent-rise）；地形先立、道具后落',
      transitionStyle: '缓推入（cam-push-in）与视差分层（cho-parallax-layers）；章节用日照角度整体变化换场',
      notes: '低多边形纪律：光源方向全片唯一，物体转动时面的明暗整面跳变（无平滑过渡）；禁模糊与柔光辉光；剪影优先——轮廓在暗部也要可读',
    },
    mediumClaim: 'flat-shaded low-polygon 3D diorama with a single directional sunset light',
    promptKit: {
      styleSuffix:
        'low-poly 3D diorama illustration, faceted triangular geometry with hard-edged flat shading, one matte color per polygon face and no texture maps, stylized terrain scene against a dusk indigo backdrop #26314E, warm sunset key light #F08A4B raking across facets so lit and shadowed planes form clean geometric patterns, sage green #6FAF8E vegetation wedges, pale cream #F0E7D6 highlights, strong readable silhouettes built from few polygons, serene minimalist game-art mood, subtle vertex-color gradient sky, no smooth shading, no photorealism, no outlines',
      negativePrompt:
        'no smooth per-pixel shading, no texture maps, no outlines, no photorealism, no motion blur, no fog haze softening the facets, no organic curved surfaces, no watermark',
      paletteLine:
        'Palette: dusk indigo #26314E, pale cream #F0E7D6, slate blue #5A6B96, sunset orange #F08A4B, sage green #6FAF8E',
      bannedWords: ['smooth shading', 'texture map', 'photorealistic', 'motion blur', 'outline'],
    },
    design: `# 视觉规范：低多边形黄昏

## 风格定位

把一片山谷压缩到几百个三角面里：每个面只有一个颜色、一个法线、一次受光。太阳压在地平线上，定向光从侧面扫过来——朝光的面亮成橙金，背光的面沉进蓝紫，明与暗的交界不是渐变而是一条棱线。没有贴图、没有描边、没有柔光，形体全靠剪影立住，气氛全靠色板扛起。它像数字折纸：省略不是偷懒，是把世界削到只剩骨架还认得出来。与「纪念碑悖论几何」（gd-monument-isometric，等轴测粉彩悖论建筑）的差异点：本风格是透视视角的自然地形微缩景观、日落定向光切面；与「低保真 PS1」（gd-haunted-ps1-lofi，恐怖雾气与贴图扭曲）的差异点：本风格干净明亮、无贴图无噪点。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #26314E | 薄暮藏蓝：天幕与背光面基调 | 约 35% |
| 主色 | #F0E7D6 | 暖米白：受光高光面、文字 | 约 15% |
| 结构色 | #5A6B96 | 板岩蓝：中间调面、远景山体 | 约 25% |
| 强调-橙 | #F08A4B | 日落橙：受光面、关键道具 | 合计 ≤25% |
| 强调-绿 | #6FAF8E | 灰绿：植被楔形、生态元素 | 同上 |

- 明暗两族：受光面向橙偏、背光面向蓝偏，中间无过渡带。
- 天空允许极缓的顶点色渐变（藏蓝→暖橙），是全画唯一的渐变。

## 字体

- 标题：思源黑体 Medium，几何无衬线、字距微宽
- 正文：思源黑体（回退 Noto Sans SC）
- 字号阶梯：60 / 38 / 25 / 18px；文字排在天幕留白处

## 构图与版式

- 微缩地台构图：地形像一块悬浮的切片，四周留天幕呼吸
- 低视角斜俯拍：既见地形起伏，又保剪影轮廓
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距
- 一屏一地貌：山、谷、河口各占一景，禁全塞进一屏

## 图形与材质语言

- 三角面语言：曲面由折面逼近，面数越少的地方越靠剪影表意
- 平面着色：面内颜色均匀，面与面交界即"线"
- 无贴图无颗粒：质感来自面的疏密节奏，不来自表面细节
- 图表面片化：柱状图是棱柱、折线是山脊线、数据点是浮空多面体

## 图像生成提示词修饰段

low-poly 3D diorama illustration, faceted triangular geometry with hard-edged flat shading, one matte color per polygon face and no texture maps, stylized terrain scene against a dusk indigo backdrop #26314E, warm sunset key light #F08A4B raking across facets so lit and shadowed planes form clean geometric patterns, sage green #6FAF8E vegetation wedges, pale cream #F0E7D6 highlights, strong readable silhouettes built from few polygons, serene minimalist game-art mood, subtle vertex-color gradient sky, no smooth shading, no photorealism, no outlines

## 禁止项

- 禁止平滑着色与面内渐变
- 禁止贴图、颗粒与表面细节纹理
- 禁止轮廓描边
- 禁止第二光源与环境光堆叠
- 禁止真实有机曲面（一切曲面必须折面化）
`,
    builtIn: true,
  },
  {
    id: 'iw-clay-relief-storybook',
    name: '黏土浮雕绘本',
    nameEn: 'Plasticine Relief Storybook',
    category: '世界插画工艺',
    description: '塑泥在插画板上被拇指抹开：天空是蓝白晕开的指痕，草地压着梳齿纹，圆滚滚的角色带着体温般的指纹。棚拍侧光让浅浮雕鼓起一圈柔影——一页可以伸手摸的绘本。',
    suitableFor: '儿童自然科学、动物与植物、食物与健康、季节与天气、亲子向生活科学',
    palette: {
      bg: '#A9CDE3',
      primary: '#4A382C',
      secondary: '#8CB369',
      accent: ['#E2703A', '#F2CF4A'],
    },
    fonts: { display: '思源圆体 Bold（圆头如黏土搓条）', body: '思源黑体 / Noto Sans SC' },
    mood: ['手作体温', '童趣', '柔软', '可触摸'],
    forbidden: ['三维木偶与深景深布景（本风格是压平的浮雕）', '光滑无痕的表面（指纹与压痕是生命）', '硬黑描边（形靠黏土厚度的柔影界定）', '写实人脸', '金属与玻璃质感'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '捏塑的体温：12fps 定格步进，每帧像被手重新按过一次，无缓动曲线',
      entranceStyle: '黏土按压式出现（ent-pop-scale，轻微过冲如按压回弹）与遮罩揭示（ent-mask-reveal，像拇指把色块抹开）',
      transitionStyle: '遮罩擦除（trn-wipe-mask，新一层黏土抹过画面）与硬切（trn-hard-cut）',
      notes: '定格质感：一切位移走 12fps 步进保持捏塑感（steps() 无补间），元素轮廓每帧允许 1px 微抖如被重新按压；指纹与梳齿纹理常驻不参与动画',
    },
    mediumClaim: 'plasticine relief illustration on board photographed under raking studio light',
    promptKit: {
      styleSuffix:
        'plasticine relief illustration photographed straight on, modelling clay smeared and pressed in layers on illustration board, chubby rounded clay shapes with soft thickness and gentle raised-edge shadows under raking studio light, visible fingerprints and comb-pressed textures, sky field of thumb-blended blue clay #A9CDE3, grass green #8CB369 ground, warm orange #E2703A and sunflower yellow #F2CF4A story props, chocolate brown clay #4A382C details, cheerful handmade picture-book warmth, shallow relief depth only, no puppets, no photorealism, no smooth digital rendering',
      negativePrompt:
        'no stop-motion puppets, no deep 3D sets, no photorealistic skin, no smooth digital rendering, no visible armatures, no glossy plastic sheen, no hard black outlines, no text, no watermark',
      paletteLine:
        'Palette: sky-blue clay #A9CDE3, chocolate clay #4A382C, grass green #8CB369, warm orange #E2703A, sunflower yellow #F2CF4A',
      bannedWords: ['puppet', 'photorealistic', 'glossy', 'smooth render', 'armature'],
    },
    design: `# 视觉规范：黏土浮雕绘本

## 风格定位

一块插画板、几盒不会干的塑泥：拇指把蓝色和白色抹在一起就是天空，指痕的方向就是风向；草地用梳子压出草纹，云朵是搓圆再按扁的泥饼。所有东西都是浅浮雕——鼓出板面几毫米，棚拍侧光给每个边缘一圈柔软的影子。指纹不用修掉，那是这门手艺的体温。与「黏土定格」（pm-claymation）和「黏土定格质感」（st-clay-stopmotion）的差异点：那两位是三维木偶站在微缩布景里、浅景深摄影；本风格是压平在板上的浮雕插画、正面俯拍、构图完全绘本化。与「纸艺拼贴」（paper-craft-collage，裁切纸片的层叠）的差异点：黏土边缘是圆润鼓起的、带指纹压痕，不是刀切的纸边。与「温暖绘本」（warm-storybook，蜡笔手绘插画）的差异点：本风格是真实材料的照片级质感，不是画出来的。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #A9CDE3 | 天空蓝泥：拇指晕开的底 | 约 40% |
| 主色 | #4A382C | 巧克力泥：五官、细节、文字 | 约 10% |
| 结构色 | #8CB369 | 草绿泥：地面、植物 | 约 25% |
| 强调-橙 | #E2703A | 暖橙泥：主角、焦点道具 | 合计 ≤25% |
| 强调-黄 | #F2CF4A | 向日葵黄泥：太阳、高亮 | 同上 |

- 混色靠揉不靠调：两色泥揉到七分匀，保留大理石纹的搅拌痕。
- 暗部是"影子"不是"深色泥"：由浮雕厚度的侧光投影产生。

## 字体

- 标题：思源圆体 Bold，圆头字形像搓出来的泥条
- 正文：思源黑体（回退 Noto Sans SC），字号偏大
- 字号阶梯：64 / 42 / 28 / 20px；文字可做成泥条拼字的质感

## 构图与版式

- 绘本跨页式构图：地平线低置，主角居中偏左，天空大片留白
- 一屏一件事：主角 + 至多两个配角道具
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，浮雕影不入
- 正面俯拍视角固定：无透视畸变，像把书页平放着拍

## 图形与材质语言

- 浮雕厚度 2-4mm 感：每个形体边缘一圈侧光柔影（1-3px）
- 指纹、梳齿纹、牙刷点纹三件套：大面积必有至少一种压痕
- 圆滚造型：一切轮廓由圆弧构成，眼睛是两粒黑泥珠
- 图表黏土化：柱状图是一排泥柱、折线是搓长的泥条、数据点是泥球

## 图像生成提示词修饰段

plasticine relief illustration photographed straight on, modelling clay smeared and pressed in layers on illustration board, chubby rounded clay shapes with soft thickness and gentle raised-edge shadows under raking studio light, visible fingerprints and comb-pressed textures, sky field of thumb-blended blue clay #A9CDE3, grass green #8CB369 ground, warm orange #E2703A and sunflower yellow #F2CF4A story props, chocolate brown clay #4A382C details, cheerful handmade picture-book warmth, shallow relief depth only, no puppets, no photorealism, no smooth digital rendering

## 禁止项

- 禁止三维木偶、支架与深景深布景
- 禁止光滑无痕的数字渲染表面
- 禁止硬黑描边（形由厚度柔影界定）
- 禁止写实人脸与恐怖谷角色
- 禁止金属光泽与玻璃反射质感
`,
    builtIn: true,
  },
  {
    id: 'iw-pixel-iso-metropolis',
    name: '等距像素都市',
    nameEn: 'Isometric Pixel Metropolis',
    category: '世界插画工艺',
    description: '2:1 双轴测网格上一格一格砌出来的模拟经营城市：最近邻硬像素、手摆抖动阴影、三十二色以内的市政色板，窗户是四个像素的玻璃蓝。上帝视角俯瞰一座会呼吸的微缩系统。',
    suitableFor: '城市规划与交通、供应链与物流、经济系统模拟、计算机与游戏史、把系统流程沙盘化的科普',
    palette: {
      bg: '#96B482',
      primary: '#2A2D3A',
      secondary: '#C9C2AC',
      accent: ['#4E8FC7', '#D95B43'],
    },
    fonts: { display: 'DotGothic16 / Fusion Pixel 像素体', body: '思源黑体 / Noto Sans SC' },
    mood: ['模拟经营', '秩序', '怀旧数字', '上帝视角'],
    forbidden: ['抗锯齿与子像素平滑（像素必须最近邻硬边）', '脱离 2:1 网格的自由角度', '平滑渐变（只许 Bayer 抖动）', '超过 32 色的色板膨胀', '旋转与非整数缩放（会碎像素）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '像素的整格瞬移：steps() 步进，无补间无子像素插值，节奏像回合制推进',
      entranceStyle: '建筑逐格砌起（ent-mask-reveal 阶梯式自下而上）与整格滑入（ent-slide-fade，锁 2:1 网格方向）',
      transitionStyle: '整屏网格平移（trn-push，沿等距轴滑动）与硬切（trn-hard-cut）',
      notes: '像素纪律：一切位移走整像素步进瞬移、无补间；镜头平移锁 2:1 等距轴；禁旋转与非整数缩放；渐变一律 Bayer 抖动，禁平滑透明度过渡',
    },
    mediumClaim: 'isometric 2:1 pixel-art city rendered in crisp tile blocks',
    promptKit: {
      styleSuffix:
        'isometric pixel art city in 2:1 dimetric projection, crisp nearest-neighbor pixels with no anti-aliasing, buildings assembled from tile-based blocks on a visible diamond grid, hand-placed dither patterns for shadows and roof gradients, limited thirty-two color palette, grass tile green #96B482 ground, concrete beige #C9C2AC blocks, glass blue #4E8FC7 windows and brick red #D95B43 accents, dark navy #2A2D3A pixel outlines, tiny sprite citizens for scale, retro simulation-game management view, no smooth gradients, no photorealism, no 3D render',
      negativePrompt:
        'no anti-aliasing, no smooth gradients, no photorealism, no 3D render, no vector shapes, no rotated off-grid buildings, no motion blur, no text, no watermark',
      paletteLine:
        'Palette: grass tile green #96B482, dark navy outline #2A2D3A, concrete beige #C9C2AC, glass blue #4E8FC7, brick red #D95B43',
      bannedWords: ['anti-aliasing', 'smooth gradient', 'photorealistic', '3D render', 'motion blur'],
    },
    design: `# 视觉规范：等距像素都市

## 风格定位

九十年代模拟经营游戏的市政厅视角：城市铺在 2:1 的菱形网格上，每栋楼都是一摞积木般的像素块，屋顶阴影是手摆的棋盘格抖动，马路上两三个四像素高的小人在过街。没有透视灭点、没有镜头畸变，只有一位冷静的市长俯瞰自己的系统沙盘。与「像素艺术」（pm-pixel-art，PICO-8 十六色的平面像素）的差异点：本风格是等距投影的立体城市而非平面构成；与「黄金像素史诗」（gd-snes-golden-pixel，JRPG 俯视 3/4 视角的乡愁小镇）的差异点：本风格是 2:1 双轴测的系统模拟视角、市政色板无暖窗滤镜；与「等距技术插画」（ds-isometric-tech，矢量轴测）和「等轴测微缩剧场」（st-isometric-diorama，3D 渲染移轴）的差异点：本风格的最小单位是像素，一切边缘是硬的阶梯线。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #96B482 | 草地瓦片绿：地表网格底 | 约 35% |
| 主色 | #2A2D3A | 深藏青：像素描边、文字、暗部 | 约 15% |
| 结构色 | #C9C2AC | 混凝土米：楼体、道路 | 约 25% |
| 强调-蓝 | #4E8FC7 | 玻璃蓝：窗户、水体、数据高亮 | 合计 ≤25% |
| 强调-红 | #D95B43 | 砖红：焦点建筑、警示、路径 | 同上 |

- 全图限 32 色内：每种材质一条 3-4 阶的色阶 ramp，暗阶向藏青偏。
- 阴影统一投向左下 45°，用 50% 棋盘抖动而非半透明黑。

## 字体

- 标题：DotGothic16（回退 Fusion Pixel），像素字号取 8 的整数倍
- 正文：思源黑体（回退 Noto Sans SC，正文不必像素化）
- 字号阶梯：64 / 40 / 24 / 16px；标签牌可做成游戏 UI 弹窗样式

## 构图与版式

- 菱形网格构图：视线沿等距轴斜向流动，主体建筑置于网格交点
- 一屏一街区：讲流程时让道路/管线把视线从入口引到出口
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，网格线在其上淡出
- 边缘允许露出网格断面：像沙盘被切开的一角

## 图形与材质语言

- 像素阶梯线：2:1 斜线（走二格进一格）是全画的基本笔画
- Bayer 抖动：天空、水面、屋顶渐变全用有序抖动图案
- 描边规则：建筑外轮廓 1px 深藏青，内部结构线用色阶差表达
- 图表沙盘化：柱状图是楼层数、流程箭头是马路、数据点是站牌小人

## 图像生成提示词修饰段

isometric pixel art city in 2:1 dimetric projection, crisp nearest-neighbor pixels with no anti-aliasing, buildings assembled from tile-based blocks on a visible diamond grid, hand-placed dither patterns for shadows and roof gradients, limited thirty-two color palette, grass tile green #96B482 ground, concrete beige #C9C2AC blocks, glass blue #4E8FC7 windows and brick red #D95B43 accents, dark navy #2A2D3A pixel outlines, tiny sprite citizens for scale, retro simulation-game management view, no smooth gradients, no photorealism, no 3D render

## 禁止项

- 禁止抗锯齿、羽化与子像素渲染
- 禁止脱离 2:1 网格的自由角度与透视
- 禁止平滑渐变（只许 Bayer 抖动）
- 禁止色板膨胀超过 32 色
- 禁止旋转与非整数倍缩放
`,
    builtIn: true,
  },
  {
    id: 'iw-gouache-editorial-flats',
    name: '水粉编辑插画',
    nameEn: 'Gouache Editorial Flats',
    category: '世界插画工艺',
    description: '周末副刊插画版的那一幅画：不透明水粉平涂出干净利落的形状，阴影也是一块画上去的形，四五个低饱和色相撑起全部叙事。粉质哑光、边缘利落、留白从容——用一张画讲一个观点。',
    suitableFor: '心理学与社会观察、行为经济学、健康生活方式、职场与教育议题、人文视角的科学随笔',
    palette: {
      bg: '#F1E8D8',
      primary: '#2E3D51',
      secondary: '#C77E5E',
      accent: ['#7C9A6D', '#E3A93C'],
    },
    fonts: { display: '思源宋体 SemiBold（编辑部衬线）', body: '思源黑体 / Noto Sans SC' },
    mood: ['知性', '从容', '哑光', '观点'],
    forbidden: ['描边线条（形由色块相接界定）', '数字渐变与光泽（水粉是粉质哑光）', '阴影用半透明黑叠加（阴影必须是实色形状）', '超过五个色相', '照片写实与景深虚化'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '编辑部的沉着：power2.out 缓入，动作少而准，一切像翻开一页周末副刊',
      entranceStyle: '轻移淡入（ent-slide-fade，位移 ≤20px）与基线升起（txt-mask-rise）；主体先到，阴影形状同步跟随',
      transitionStyle: '整体推移（trn-push，如翻页）与失焦叠化（trn-defocus-dissolve，极轻）',
      notes: '一屏一个隐喻图像：插画是一幅画不是一堆图层；阴影形状与主体绑定移动；干笔颗粒纹理常驻不参与动画；节奏读满 2 拍再切',
    },
    mediumClaim: 'opaque matte gouache editorial illustration on warm cream paper',
    promptKit: {
      styleSuffix:
        'contemporary editorial gouache illustration, opaque matte paint in flat confident shapes with crisp hand-cut edges, limited muted palette of slate navy #2E3D51, terracotta #C77E5E, sage olive #7C9A6D and ochre #E3A93C on warm cream paper #F1E8D8, shadows painted as solid flat shapes never gradients, occasional dry-brush strokes revealing paper grain, simplified elongated figures and everyday objects staged with generous negative space, chalky velvety print-ready finish, quiet thoughtful magazine-essay mood, no outlines, no photorealism, no digital gradients, no glossy rendering',
      negativePrompt:
        'no outlines, no digital gradients, no glossy rendering, no photorealism, no neon colors, no cluttered composition, no watercolor bleeding, no text, no watermark',
      paletteLine:
        'Palette: cream paper #F1E8D8, slate navy #2E3D51, terracotta #C77E5E, sage olive #7C9A6D, ochre #E3A93C',
      bannedWords: ['outline', 'glossy', 'photorealistic', 'neon', 'digital gradient'],
    },
    design: `# 视觉规范：水粉编辑插画

## 风格定位

杂志社给一篇观点文章配的那幅插画：水粉是不透明的，一笔铺过去就是一块确定的形；阴影不是效果，是画家决定画上去的另一块形。人物被拉长简化成有姿态的剪影，道具只留能认出的轮廓，四五个低饱和色相在奶油纸上安静地讲完一个观点。粉质哑光的表面偶尔露出一道干笔擦痕——那是这幅画"被画过"的证据。与「水彩田园」（watercolor-pastoral，透明水彩湿画的背景美术、晕染无边）的差异点：本风格是不透明平涂、边缘利落、叙事主体是人与观念而非风景；与「手绘白板」（whiteboard-sketch，马克笔线稿讲解）的差异点：本风格无描边、靠色块造型，是一幅完成的画而非讲解草图。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F1E8D8 | 奶油纸底：留白即呼吸 | 约 40% |
| 主色 | #2E3D51 | 石板藏青：人物主形、文字 | 约 20% |
| 结构色 | #C77E5E | 陶土橘：肤色调、暖形状 | 约 20% |
| 强调-橄榄 | #7C9A6D | 鼠尾草绿：植物、平衡色 | 合计 ≤20% |
| 强调-赭 | #E3A93C | 赭黄：点睛道具、高亮形 | 同上 |

- 阴影色规则：主体色加藏青调暗一档，画成独立实色形状。
- 全色板像蒙了一层粉：饱和度整体压到中低档，禁纯色。

## 字体

- 标题：思源宋体 SemiBold，编辑部衬线气质，字距常规
- 正文：思源黑体（回退 Noto Sans SC），行距 1.8 倍
- 字号阶梯：58 / 36 / 24 / 17px；标题与插画分区排布不重叠

## 构图与版式

- 单幅插画式构图：一个隐喻图像居于视觉重心，四周大片留白
- 人物姿态叙事：拉长的身形、明确的动势线，脸部极简
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距
- 图文关系像杂志版面：画归画、字归字，边界干净

## 图形与材质语言

- 无描边世界：形与形靠色块相接与明度差分界
- 边缘利落如剪：水粉平涂的边缘干脆，允许极少的手绘微颤
- 干笔擦痕点缀：每屏 1-3 处干笔露纸，提示材料真实性
- 图表水粉化：柱形是色块、饼图是扇形色纸、箭头是一笔宽笔画

## 图像生成提示词修饰段

contemporary editorial gouache illustration, opaque matte paint in flat confident shapes with crisp hand-cut edges, limited muted palette of slate navy #2E3D51, terracotta #C77E5E, sage olive #7C9A6D and ochre #E3A93C on warm cream paper #F1E8D8, shadows painted as solid flat shapes never gradients, occasional dry-brush strokes revealing paper grain, simplified elongated figures and everyday objects staged with generous negative space, chalky velvety print-ready finish, quiet thoughtful magazine-essay mood, no outlines, no photorealism, no digital gradients, no glossy rendering

## 禁止项

- 禁止描边线条与轮廓勾勒
- 禁止数字渐变、光泽与辉光
- 禁止半透明黑色叠加做阴影
- 禁止超过五个色相入画
- 禁止照片写实与景深虚化
`,
    builtIn: true,
  },
]
