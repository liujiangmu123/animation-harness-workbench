import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 · 当代数字美学（2020s 数字视觉运动，5 个）。
 * 调研锚点（2026-07 WebSearch）：
 * - Frutiger Aero/Aurora：Wikipedia 与 Aesthetics Wiki——光泽拟物、自然意象；本包取其
 *   夜空分支 Frutiger Aurora（极光光带/光束/bokeh/深蓝紫绿夜空），与库内已有的白昼水色区分。
 * - sticker maximalism：Envato《Maximalism Graphic Design Trend》——sticker bomb 式层叠、
 *   kiss-cut 白边贴纸、冲突色簇群、controlled chaos。
 * - lo-fi wireframe：aesthetic.fyi/wireframe——#F5F5F5/#333/#999 灰阶、虚线框、对角 X 占位框、
 *   角标十字线、全大写小标注，「未完成感即诚实」。
 * - neumorphism：superdesign.dev 与 W3C WCAG 1.4.11——双影软浮雕（左上白/右下灰）；批评：
 *   边界对比常仅 ~1.4:1（低于 3:1 门槛），安全用法=装饰不当导航、文字 ≥4.5:1、状态配色点。
 * - terminal 绿字：retrocomputing.SE 与 gloam Phosphor 主题——P1 磷光体 525-528nm，
 *   #33FF33/#41FF00 一族，近黑绿底 #040804、字符辉光、扫描线、唯一例外色是警报红。
 * 结构遵循核心种子（style-seeds.ts）的七章 DESIGN 黄金样本；promptKit.styleSuffix 为逐字锁定区
 * （40-80 词），英文 prompt 只用流派/媒介/工艺词，不出现公司与产品名。
 * 反「AI 味」纪律：紫蓝光族与过度辉光在多数风格进 bannedWords；唯一例外（极光紫）
 * 为调研锚定的真实流派色，并在 design 中写明用量纪律。
 */
export const DIGITAL_AESTHETICS_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'dg-frutiger-aurora',
    name: '极光乌托邦',
    nameEn: 'Frutiger Aurora',
    category: '当代数字美学',
    description: 'Frutiger Aero 的夜空分支：深蓝极夜里，光泽的极光带像绸缎一样扫过天幕，绿与紫的光帘、上升的 bokeh 光珠、一次温柔的 lens flare。2000s 系统壁纸式的宁静乐观。',
    suitableFor: '地磁与太阳风、大气光学、极地科学、清洁能源愿景、睡眠与冥想氛围题材',
    palette: {
      bg: '#071630',
      primary: '#EAF6FF',
      secondary: '#123C63',
      accent: ['#43E8A0', '#8F6FE8'],
    },
    fonts: { display: '思源黑体 Light / Frutiger 系无衬线', body: '思源黑体 / Segoe UI' },
    mood: ['静谧', '流光', '辽阔', '乐观'],
    forbidden: ['日光场景（极光只住在夜里）', '颗粒噪点质感（光泽面必须干净）', '硬边几何图形（一切是流动的带与弧）', '写实地景照片（光带是图形化的）', '满屏发光（光带 ≤2 条，下半留暗）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '大气的呼吸：sine.inOut 长周期（10-16s）光带扫动，一切像风吹过光帘，无弹跳无急停',
      entranceStyle: '遮罩揭示（ent-mask-reveal，光从地平线漫上来）与模糊聚焦（ent-blur-focus）光珠浮现',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与光带扫过换场（trn-wipe-mask 弧形版）；禁硬切',
      notes: '光带常驻 amb-float-drift 缓慢波动且两条错峰；bokeh 光珠上升周期 12s 内错落；lens flare 全片限 1 次配结论时刻',
    },
    mediumClaim: 'glossy 2000s aurora screensaver artwork with flowing light ribbons and rising bokeh orbs',
    promptKit: {
      styleSuffix:
        'Frutiger Aurora style, glossy 2000s screensaver night sky, deep polar blue #071630, flowing aurora light ribbons in luminous green #43E8A0 and soft violet #8F6FE8 sweeping as smooth curtains, rising bokeh orbs and tiny sparkle glints, clean glassy gradients, one gentle lens flare, tranquil optimistic hi-definition wallpaper mood, fluid wavy motion frozen mid-sweep, pristine dark negative space below the lights, crisp digital gloss, no grain, no grunge, no photorealistic landscape photography',
      negativePrompt:
        'no grunge texture, no film grain, no daylight scenes, no hard geometric shapes, no photorealistic landscape photography, no harsh neon city lights, no clutter, no text, no watermark',
      paletteLine:
        'Palette: polar night blue #071630, ice white #EAF6FF, deep sea blue #123C63, aurora green #43E8A0, aurora violet #8F6FE8',
      bannedWords: ['grunge', 'grainy', 'daylight', 'harsh neon', 'photorealistic'],
    },
    design: `# 视觉规范：极光乌托邦

## 风格定位

Frutiger Aero 家族的夜空分支——调研界称之为 Frutiger Aurora：2000s 系统壁纸与屏保里的极夜天幕。深蓝的极地夜空上，一两条光泽的极光带像绸缎被风掀起，绿色为主、紫色作衬；光帘边缘干净光滑，几颗 bokeh 光珠缓缓上升，某个瞬间闪过一次温柔的 lens flare。它承接 Aero 的技术乐观主义，但把白昼的蓝天绿草换成了夜的宁静——光即希望。与库内近邻差异：ds-frutiger-aero 是白昼的水色乌托邦（玻璃/水珠/绿草金鱼），本条是夜空的光带乌托邦；st-grainy-aurora 是颗粒噪点的情绪渐变云，本条是零颗粒的高清光泽光帘，边界清晰流动。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #071630 | 极夜深蓝：天幕基调 | 约 50% |
| 主色 | #EAF6FF | 冰白：文字、光核、星点 | 约 12% |
| 结构色 | #123C63 | 深海蓝：远山剪影、暗部层 | 约 20% |
| 强调-绿 | #43E8A0 | 极光绿：主光带 | 合计 ≤18% |
| 强调-紫 | #8F6FE8 | 极光紫：副光带、光帘边缘 | 同上 |

- 光带纪律：一屏至多两条，绿主紫辅；紫只做衬色禁独挑大梁（防紫蓝 AI 味）。
- 画面下半保持暗部安静，光集中在上 2/3——暗是光的画框。

## 字体

- 标题：思源黑体 Light（回退 Frutiger 系无衬线如 Hind/Istok），细字重高易读
- 正文：思源黑体（回退 Segoe UI），行距 1.8 倍
- 字号阶梯：60 / 38 / 25 / 17px；文字可带极轻冷白外发光（半径小强度低）

## 构图与版式

- 低地平线：地平线压在下 1/5，剪影极简（山脊/树线一条），天幕统治画面
- 光带的弧线就是视线动线：从画面一角扫向信息焦点
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，光带与光珠在其上收束
- 一屏一信息：光帘之下只放一个焦点元素或一组数据

## 图形与材质语言

- 光带=多层平滑渐变的绸缎形：边缘干净、内部有纵向光丝，零噪点
- bokeh 光珠 3-6 颗，两档大小两档透明度，缓慢上升
- 图表流光化：曲线是光带的弧、数据点是光珠、结论亮起冰白
- lens flare 全片一次；星点稀疏成簇，禁满天均匀撒星

## 图像生成提示词修饰段

Frutiger Aurora style, glossy 2000s screensaver night sky, deep polar blue #071630, flowing aurora light ribbons in luminous green #43E8A0 and soft violet #8F6FE8 sweeping as smooth curtains, rising bokeh orbs and tiny sparkle glints, clean glassy gradients, one gentle lens flare, tranquil optimistic hi-definition wallpaper mood, fluid wavy motion frozen mid-sweep, pristine dark negative space below the lights, crisp digital gloss, no grain, no grunge, no photorealistic landscape photography

## 禁止项

- 禁止日光与白昼场景
- 禁止颗粒、噪点与做旧肌理（高清光泽是本体）
- 禁止硬边几何与直线结构（一切是流动弧线）
- 禁止写实地景摄影质感
- 禁止满屏发光与光带超过两条（下半必须留暗）
`,
    builtIn: true,
  },
  {
    id: 'dg-sticker-bomb',
    name: '贴纸炸弹',
    nameEn: 'Sticker Bomb Maximalism',
    category: '当代数字美学',
    description: '笔电盖上的最大主义：钴蓝底被 die-cut 乙烯基贴纸层层轰炸——每张都有厚白 kiss-cut 边，卡通涂鸦、星星火焰对话框歪斜堆叠，一处全息箔片闪光。多即是多。',
    suitableFor: '青少年科普、流行文化盘点、多元观点碰撞、创作者经济、轻松入门向知识合集',
    palette: {
      bg: '#2A5CE8',
      primary: '#FFFFFF',
      secondary: '#14161F',
      accent: ['#FFD23F', '#FF4F9A'],
    },
    fonts: { display: '站酷快乐体 / Baloo 2 圆胖体', body: '思源黑体 Bold / Noto Sans SC' },
    mood: ['热闹', '玩心', '拼贴', '青春'],
    forbidden: ['贴纸无白边（kiss-cut 白边是身份证）', '整齐网格排列（必须歪斜堆叠）', '做旧撕纸与复古纸纹（这是崭新的乙烯基）', '渐变与写实阴影（贴纸是平的）', '一屏少于 5 个元素（最大主义要密度）'],
    motionDefaults: {
      energy: 'high',
      easePersona: '拍贴纸的手感：back.out(1.7) 拍上带一次回弹，落位后保持歪斜；群体入场级联错峰 80-120ms',
      entranceStyle: '弹性放大（ent-pop-scale）贴上 + 方向滑入（ent-slide-fade）斜着甩进来；焦点贴纸最后压轴登场',
      transitionStyle: '大贴纸扫屏遮罩擦除（trn-wipe-mask）与揭页式硬切；重音处全屏"啪"贴一张',
      notes: '每张贴纸落位带 ±3-8° 随机旋转；强调=焦点贴纸放大 10% 其余降饱和；全息箔片闪光全片 ≤2 次；簇群式布点禁均匀撒',
    },
    mediumClaim: 'die-cut vinyl sticker bomb collage with thick white kiss-cut borders on a cobalt base',
    promptKit: {
      styleSuffix:
        'sticker bomb maximalism, saturated cobalt blue base #2A5CE8 densely layered with die-cut vinyl stickers, every sticker wearing a thick white kiss-cut border and a thin ink outline #14161F, flat cartoon doodles stars flames and speech bubbles, taxi yellow #FFD23F and bubblegum pink #FF4F9A clusters, slight random rotation with overlapping stacked depth, one subtle holographic foil glint, playful crowded laptop-lid collage energy, crisp flat colors, no gradients, no photorealism, no muted corporate palette',
      negativePrompt:
        'no gradients inside stickers, no photorealism, no muted corporate palette, no vintage paper texture, no torn magazine collage, no purple-blue AI glow, no 3D render, no text, no watermark',
      paletteLine:
        'Palette: cobalt blue #2A5CE8, sticker white #FFFFFF, outline ink #14161F, taxi yellow #FFD23F, bubblegum pink #FF4F9A',
      bannedWords: ['gradient', 'muted', 'vintage paper', 'purple-blue AI glow', 'photorealistic'],
    },
    design: `# 视觉规范：贴纸炸弹

## 风格定位

一台被贴满的笔电盖、一块滑板底——sticker bomb 文化的图解化：钴蓝底上，几十张 die-cut 乙烯基贴纸歪斜着层层堆叠，每张都有厚厚的白色 kiss-cut 边和一圈细墨线描边。卡通涂鸦、星星、火焰、对话框挤在一起，某张贴纸的全息箔片闪一下光。调研（Envato/Pinterest 2026 趋势）称之为 controlled chaos：有限色板+重度层叠+重复母题，乱是设计出来的。与库内近邻差异：st-archival-collage 是老杂志剪贴的达达拼贴（做旧、超现实、半调网点）；本条是崭新乙烯基贴纸的糖果拼贴——平涂、白边、高饱和，青春而非档案。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #2A5CE8 | 钴蓝底：笔电盖/滑板底 | 约 30% |
| 主色 | #FFFFFF | 贴纸白边+高光文字 | 约 25% |
| 结构色 | #14161F | 墨线描边、深色贴纸 | 约 15% |
| 强调-黄 | #FFD23F | 出租车黄：焦点贴纸 | 合计 ≤30% |
| 强调-粉 | #FF4F9A | 泡泡糖粉：次级焦点簇 | 同上 |

- 贴纸内部限 2-3 色平涂；冲突色允许相邻，白边负责调停。
- 焦点贴纸用黄，一屏一张最大最正；其余贴纸缩小让位。

## 字体

- 标题：站酷快乐体（回退 Baloo 2 圆胖体），本身就画成贴纸（白边+墨线）
- 正文：思源黑体 Bold（回退 Noto Sans SC），正文永远放在纯色气泡框内保证易读
- 字号阶梯：72 / 44 / 28 / 19px；标题贴纸允许压住别的贴纸

## 构图与版式

- 簇群构图：贴纸分 2-3 簇聚集，簇间留出底色呼吸，禁均匀铺满
- 层叠深度 2-4 层：被压住的贴纸只露 30-70%，重叠即景深
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，贴纸不越界
- 焦点贴纸最大、最正、白边最厚——尺寸即层级

## 图形与材质语言

- kiss-cut 白边 6-10px 等宽勾勒每张贴纸轮廓，转角圆润
- 贴纸内部：平涂色块+2-3px 墨线卡通描边，点眼腮红式表情
- 全息箔片贴纸一屏 ≤1 张（对角彩虹渐变仅限箔片内部，是唯一渐变豁免）
- 微弱贴纸投影（1-2px 实心暗蓝）表达"贴上去"的厚度，禁柔和大投影

## 图像生成提示词修饰段

sticker bomb maximalism, saturated cobalt blue base #2A5CE8 densely layered with die-cut vinyl stickers, every sticker wearing a thick white kiss-cut border and a thin ink outline #14161F, flat cartoon doodles stars flames and speech bubbles, taxi yellow #FFD23F and bubblegum pink #FF4F9A clusters, slight random rotation with overlapping stacked depth, one subtle holographic foil glint, playful crowded laptop-lid collage energy, crisp flat colors, no gradients, no photorealism, no muted corporate palette

## 禁止项

- 禁止无白边贴纸（kiss-cut 白边一张都不能少）
- 禁止整齐网格排列与水平垂直强迫症
- 禁止做旧、撕纸、复古纸纹混入
- 禁止贴纸内部渐变与写实光影（箔片闪光除外）
- 禁止稀疏排版（一屏元素 ≥5，密度是本体）
`,
    builtIn: true,
  },
  {
    id: 'dg-lofi-wireframe',
    name: '低保真线框',
    nameEn: 'Lo-fi Wireframe',
    category: '当代数字美学',
    description: '设计定稿前的诚实骨架：浅灰纸面上，虚线框、对角 X 占位图、波浪线假文与全大写小标注拼出一页"未完成"的图纸。唯一的颜色是一道红线批注。过程即美学。',
    suitableFor: '产品设计与 UX 方法、信息架构、软件开发流程、原型思维、认知框架与决策模型',
    palette: {
      bg: '#F5F5F5',
      primary: '#333333',
      secondary: '#999999',
      accent: ['#E5484D'],
    },
    fonts: { display: '思源黑体 Regular / Inter', body: '思源黑体 Light / Inter，标注全大写加宽字距' },
    mood: ['坦诚', '过程感', '素净', '理性'],
    forbidden: ['真实照片与彩色插图（占位框代替一切图像）', '红线之外的任何彩色', '装饰性图形与花边', '投影与立体效果', '精致完成感（未完成感是本体）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '绘图工具的节奏：power2.out 短促入位，虚线框匀速描画（机械语义豁免弧线），无弹性',
      entranceStyle: '描边生长（ent-draw-on）画出框线 + 淡入放置占位块；标注文字打字机逐字出现',
      transitionStyle: '整页推移（trn-push 像翻到下一张图纸）与硬切；禁华丽转场',
      notes: '过冲为 0；X 占位框两笔画完（对角线各一笔）；红线批注最后登场且全屏唯一；网格线常驻 8% 透明度',
    },
    mediumClaim: 'grayscale lo-fi product wireframe sheet with dashed placeholder boxes and one redline callout',
    promptKit: {
      styleSuffix:
        'lo-fi wireframe aesthetic, light gray canvas #F5F5F5, dark gray ink #333333 skeleton boxes, dashed and dotted placeholder frames in medium gray #999999, image boxes crossed with diagonal X marks, wavy lines standing in for text, small uppercase annotation labels with corner crosshair marks, visible layout grid, one thin redline #E5484D dimension callout only, deliberately unfinished blueprint honesty, generous whitespace, clean utilitarian sans-serif, flat grayscale world, no color fills, no gradients, no photorealism',
      negativePrompt:
        'no color fills beyond one redline accent, no gradients, no photos, no decorative illustration, no drop shadows, no purple-blue AI glow, no rounded bubbly cartoon shapes, no garbled letterforms, no watermark',
      paletteLine:
        'Palette: light gray #F5F5F5, ink gray #333333, mid gray #999999, redline red #E5484D',
      bannedWords: ['colorful', 'gradient', 'decorative', 'purple-blue AI glow', 'photorealistic'],
    },
    design: `# 视觉规范：低保真线框

## 风格定位

调研界定（aesthetic.fyi）：wireframe 美学"不是极简主义——极简做减法求优雅，线框保留未完成以示诚实"。浅灰的纸面上：实线框是定下来的，虚线框是待定的；图像的位置画一个打叉的空框，文字的位置画几条波浪线；角上有十字对位标，旁边是全大写、加宽字距的小标注。全世界只有灰阶——唯一的颜色是一道红线批注（redline），那是设计规格标注的行业惯例。脚手架本身就有美。与库内近邻差异：blueprint-engineering 是青蓝图纸上的白线机械制图（工程精确）；本条是灰阶纸面的产品线框（结构假设），画的不是零件而是"信息该放哪"。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F5F5F5 | 浅灰纸面 | 约 55% |
| 主色 | #333333 | 墨灰：实线框、标题、已定结构 | 约 20% |
| 结构色 | #999999 | 中灰：虚线框、占位、辅助 | 约 20% |
| 强调 | #E5484D | 红线：批注、尺寸标、当前讲解 | ≤5% |

- 灰阶五档齐备（F5F5F5/E5E5E5/CCCCCC/999999/333333），层级全靠灰度差。
- 红线一屏至多一处：一条尺寸线、一个圈注或一条批注引线。

## 字体

- 标题：思源黑体 Regular（回退 Inter），不加粗——未完成的世界不喊叫
- 正文：思源黑体 Light；标注小字全大写、字距 +0.1em，像图纸旁注
- 字号阶梯：48 / 30 / 20 / 14px；假文可用波浪线或灰条代替

## 构图与版式

- 页面即图纸：四周留 6% 边距，角落画十字对位标，可见网格 8% 透明度
- 框套框的骨架构图：大区块套小区块，层级即缩进
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，框线在其上收束
- 留白慷慨：线框世界永远画不满，"下一稿再补"是气质

## 图形与材质语言

- 三种框：实线 2px（已定）、虚线 2px dashed（待定）、点线（参考）
- 图像占位=矩形+对角 X；头像占位=圆+X；图表占位=灰条阵列
- 全平面：无投影无渐变无圆角滥用（圆角统一 2-4px）
- 手绘感克制：允许 0.5° 内的微倾，但线条本身干净利落

## 图像生成提示词修饰段

lo-fi wireframe aesthetic, light gray canvas #F5F5F5, dark gray ink #333333 skeleton boxes, dashed and dotted placeholder frames in medium gray #999999, image boxes crossed with diagonal X marks, wavy lines standing in for text, small uppercase annotation labels with corner crosshair marks, visible layout grid, one thin redline #E5484D dimension callout only, deliberately unfinished blueprint honesty, generous whitespace, clean utilitarian sans-serif, flat grayscale world, no color fills, no gradients, no photorealism

## 禁止项

- 禁止真实照片与彩色插图入画（一切图像用占位框）
- 禁止红线之外的任何彩色
- 禁止装饰性图形、花边与情绪化笔触
- 禁止投影、渐变与立体效果
- 禁止"完成感"（精修质感违背风格本体）
`,
    builtIn: true,
  },
  {
    id: 'dg-neumorphism-soft',
    name: '新拟物软浮雕',
    nameEn: 'Neumorphic Soft UI',
    category: '当代数字美学',
    description: '从同一块浅灰表面里挤出来的界面：左上白光、右下灰影的双影浮雕让组件像软硅胶枕。批评者说它看不清——所以文字用高对比墨色、状态配青色点，柔软但守 WCAG 纪律。',
    suitableFor: '交互设计史与可用性、无障碍设计、感官与触觉科学、极简生活、设计伦理与批评',
    palette: {
      bg: '#E0E5EC',
      primary: '#31384A',
      secondary: '#FFFFFF',
      accent: ['#0FA3A8'],
    },
    fonts: { display: '思源黑体 Medium / Poppins', body: '思源黑体 / Noto Sans SC' },
    mood: ['柔软', '触感', '安静', '克制'],
    forbidden: ['高对比硬描边（形体由双影浮雕定义）', '深色背景（软浮雕只活在浅灰上）', '玻璃反光与辉光', '仅靠阴影表达状态（必须配色点/图标冗余提示）', '密集信息排布（一屏 ≤3 个浮雕组件）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '硅胶的回弹：power2.inOut 按压凹陷与浮起，阴影方向随深度翻转，节奏缓慢无急停',
      entranceStyle: '从表面浮起（ent-rise 微量版 + 双影渐显）；组件像被从背景里挤出来',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）与按压下沉换场（凹下去再浮出新内容）',
      notes: '按压=凸影变凹影 + 青色状态点亮起（双通道冗余）；过冲 ≤3%；一屏只有一个组件在动；呼吸幅度 ±2% 周期 6s',
    },
    mediumClaim: 'soft neumorphic interface mockup extruded from a single pale gray surface with twin shadows',
    promptKit: {
      styleSuffix:
        'neumorphic soft UI style, single pale cloud-gray surface #E0E5EC, rounded pillow elements extruded from and pressed into the same background, twin soft shadows with white highlight from upper left and cool gray shade at lower right, matte satin plastic finish, high-contrast ink navy #31384A labels, one calm teal #0FA3A8 active accent dot, airy minimal dashboard layout, gentle tactile serenity, smooth even studio light, no hard outlines, no dark mode, no glossy glass, no photorealism',
      negativePrompt:
        'no hard black outlines, no dark backgrounds, no glossy glass reflections, no strong drop shadows, no neon glow, no purple-blue AI gradient, no busy dense layout, no photorealism, no watermark',
      paletteLine:
        'Palette: cloud gray #E0E5EC, ink navy #31384A, highlight white #FFFFFF, active teal #0FA3A8',
      bannedWords: ['glossy', 'neon', 'dark mode', 'purple-blue AI gradient', 'photorealistic'],
    },
    design: `# 视觉规范：新拟物软浮雕

## 风格定位

2020 年爆红又被迅速批评的 soft UI/neumorphism：组件与背景同色，全靠一对软影——左上一道白色高光影、右下一道冷灰暗影——把形体"挤"出表面，像按进硅胶里的枕头。批评（WCAG 1.4.11 视角）：软影边界对比常只有 ~1.4:1，远低于 3:1 组件边界门槛，"漂亮的按钮用户找不到"。因此本风格把批评写进纪律：浮雕只做氛围与容器（装饰不当导航），信息一律高对比墨字（≥4.5:1），激活状态必须"阴影翻转 + 青色点亮"双通道冗余。柔软，但看得清。与库内近邻差异：dark-glass-tech 是深底玻璃的透明层叠；本条是浅灰单一表面的同色浮雕，无透明无反光。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #E0E5EC | 云灰：唯一的表面材质 | 约 65% |
| 主色 | #31384A | 墨蓝灰：文字、图标（对比 ≥4.5:1） | 约 15% |
| 结构色 | #FFFFFF | 高光影：左上白影、浮雕亮缘 | 约 15% |
| 强调 | #0FA3A8 | 平静青：激活点、进度、结论 | ≤5% |

- 双影公式：白影(-6px,-6px,12px)与灰影(#A3B1C6, 6px,6px,12px)成对出现，缺一即失真。
- 青色只标状态与结论，禁做大色块；全画面无第二彩色。

## 字体

- 标题：思源黑体 Medium（回退 Poppins，圆润几何感）
- 正文：思源黑体（回退 Noto Sans SC）；读数用等宽数字
- 字号阶梯：52 / 32 / 22 / 16px；文字颜色一律墨蓝灰，禁灰字叠灰底

## 构图与版式

- 卡片浮雕构图：一屏 1-3 个浮雕组件，大间距漂在云灰面上
- 凸与凹的语法：容器凸起、输入与按下状态凹陷，方向即语义
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，软影不压字幕
- 大圆角家族统一：组件 20-24px、小件 12px，圆润但不果冻

## 图形与材质语言

- 哑光缎面塑料质感：无高光点、无反射贴图，只有双影的明暗过渡
- 图标 2px 圆头线性，凹槽刻线可作分隔
- 图表软浮雕化：进度是凹槽里的青色条、数据点是小凸起
- 光照全局统一：光永远来自左上，全片不换向

## 图像生成提示词修饰段

neumorphic soft UI style, single pale cloud-gray surface #E0E5EC, rounded pillow elements extruded from and pressed into the same background, twin soft shadows with white highlight from upper left and cool gray shade at lower right, matte satin plastic finish, high-contrast ink navy #31384A labels, one calm teal #0FA3A8 active accent dot, airy minimal dashboard layout, gentle tactile serenity, smooth even studio light, no hard outlines, no dark mode, no glossy glass, no photorealism

## 禁止项

- 禁止硬描边与高对比边框（形体只由双影定义）
- 禁止深色背景与暗黑模式（软浮雕在深底上是一团泥）
- 禁止玻璃反光、辉光与霓虹
- 禁止仅靠阴影表达状态（必须配青点/图标冗余）
- 禁止密集排布（一屏浮雕组件 ≤3，呼吸感是安全底线）
`,
    builtIn: true,
  },
  {
    id: 'dg-terminal-phosphor',
    name: '磷光绿终端',
    nameEn: 'Phosphor Terminal',
    category: '当代数字美学',
    description: 'P1 磷光体的单色宇宙：近黑绿底的 CRT 玻璃上，#33FF33 的等宽字符带着辉光晕逐字亮起，扫描线扫过微曲的屏面，光标固执地闪。唯一的例外色是警报红。',
    suitableFor: '编程与算法、网络安全、黑客文化史、密码学、命令行工具与计算机史',
    palette: {
      bg: '#040804',
      primary: '#33FF33',
      secondary: '#50A860',
      accent: ['#C0E8B8', '#FF4040'],
    },
    fonts: { display: 'Sarasa Mono SC / IBM Plex Mono', body: 'Sarasa Mono SC / 等宽中文' },
    mood: ['极客', '专注', '复古', '单色纪律'],
    forbidden: ['绿与一处警报红之外的任何色相', '现代扁平 UI 与彩色语法高亮', '比例字体（一切对齐等宽字符网格）', '照片与写实图像（图形由字符与线框构成）', '平滑缓动动画（运动必须逐字符步进）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '打字机步进：steps() 离散节奏，逐字符出现 30-60ms/字，无缓动曲线——一切运动都是字符网格上的跳变',
      entranceStyle: '打字机逐字打印（txt-typewriter-beat）+ 光标先行；图形按扫描顺序逐行点亮',
      transitionStyle: '清屏式硬切（trn-hard-cut 配一行扫描亮线掠过）与逐行刷新；禁叠化',
      notes: '光标闪烁 530ms 方波常驻；辉光是静态材质不参与动画；警报红只在错误/警告时刻出现一次；进度与强调用字符自身（>>> / █▓▒░）表达',
    },
    mediumClaim: 'P1 green phosphor CRT terminal screen with scanlines, character bloom and a blinking block cursor',
    promptKit: {
      styleSuffix:
        'vintage P1 phosphor terminal aesthetic, near-black green-tinted CRT screen #040804, bright monochrome phosphor green #33FF33 monospaced text and box-drawing characters, soft character bloom halo, horizontal scanlines and slight barrel curvature vignette, dim green afterglow trails #50A860, blinking block cursor, ASCII diagrams aligned to a strict character grid, single red alarm accent permitted, dark hacker console stillness, authentic 1980s computing mood, no full-color palette, no modern UI, no photorealism',
      negativePrompt:
        'no full-color palette beyond phosphor green and one alarm red, no modern flat UI, no purple-blue AI glow, no rainbow syntax highlighting, no photorealism, no paper texture, no lens flare, no watermark',
      paletteLine:
        'Palette: CRT near-black #040804, phosphor green #33FF33, phosphor decay #50A860, pale phosphor #C0E8B8, alarm red #FF4040',
      bannedWords: ['full color', 'rainbow', 'purple-blue AI glow', 'modern UI', 'photorealistic'],
    },
    design: `# 视觉规范：磷光绿终端

## 风格定位

70-80 年代终端机的单色宇宙：P1 磷光体（峰值波长 525-528nm）在近黑的玻璃后发光，字符是 #33FF33 一族的绿，笔画边缘带一圈柔和的辉光晕（bloom），刚熄灭的字符留着 #50A860 的余辉衰减。扫描线横过微微鼓起的屏面，四角有桶形暗角，块状光标以 530ms 方波固执地闪。全世界只有绿——唯一被允许的例外，是无法用磷光表达的警报红。单色不是限制，是专注。与库内近邻差异：st-pixel-terminal 是 16 色像素画的 8-bit 游戏腔、gd-ascii-ansi-matrix 是"用字符拼成图像"的字符马赛克艺术、ch-terminal-meme-rush 是现代编辑器彩色语法高亮的梗流；本条是严格单色 P1 磷光 CRT——一种颜色、一个屏幕、一个光标。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #040804 | CRT 近黑：向绿微染，禁纯黑 | 约 70% |
| 主色 | #33FF33 | 磷光绿：点亮的字符与线框 | 约 18% |
| 结构色 | #50A860 | 余辉绿：暗字符、衰减尾迹、注释 | 约 8% |
| 强调-亮 | #C0E8B8 | 苍磷光：笔画最热点、标题行 | ≤3% |
| 强调-红 | #FF4040 | 警报红：错误/警告，全片 ≤1 处 | ≤1% |

- 亮度四阶即层级：苍磷光 > 磷光绿 > 余辉绿 > 近黑，禁引入第五阶。
- 警报红是叙事事件不是配色：不出现则更好，出现必是重音。

## 字体

- 标题与正文一律等宽：Sarasa Mono SC（回退 IBM Plex Mono）
- 中文对齐全角格、英文数字对齐半角格，行高 1.6 倍
- 字号阶梯：44 / 28 / 20 / 16px；标题行用反色块（绿底黑字）或 ═ 双线框强调

## 构图与版式

- 字符网格即版式：一切元素对齐 80×24 意识的等宽网格，缩进即层级
- 框线用 box-drawing 字符（┌─┐│└┘），图表用 █▓▒░ 密度块与折线字符
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，扫描线与暗角不干扰字幕
- 提示符（>）开头的行是叙事主线，输出内容缩进两格

## 图形与材质语言

- 字符辉光：亮字符带 2-4px 同色 bloom 晕，苍磷光核心+绿色光边
- 扫描线常驻（2px 间隔、3-4% 透明度）；屏面微曲+四角桶形暗角
- 图形一律由字符/线框构成：地图是点阵、进度是块条、流程是箭头字符
- 余辉尾迹：刚变化的行短暂保留暗绿残影 0.3-0.5s

## 图像生成提示词修饰段

vintage P1 phosphor terminal aesthetic, near-black green-tinted CRT screen #040804, bright monochrome phosphor green #33FF33 monospaced text and box-drawing characters, soft character bloom halo, horizontal scanlines and slight barrel curvature vignette, dim green afterglow trails #50A860, blinking block cursor, ASCII diagrams aligned to a strict character grid, single red alarm accent permitted, dark hacker console stillness, authentic 1980s computing mood, no full-color palette, no modern UI, no photorealism

## 禁止项

- 禁止绿色系与一处警报红之外的任何色相
- 禁止现代扁平 UI、彩色语法高亮与图标语言
- 禁止比例字体（一切必须锁定等宽字符网格）
- 禁止照片与写实图像混入
- 禁止平滑缓动（运动必须是离散的字符步进）
`,
    builtIn: true,
  },
]
