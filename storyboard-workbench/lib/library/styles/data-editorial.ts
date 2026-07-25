import { z } from 'zod'
import { StylePresetSchema } from '@/lib/contracts'

/**
 * 风格搜集 D · 信息设计与编辑部（12 个）。
 * 调研锚点：Tufte 数据墨水比与 chartjunk 论（tufte-css 的 #FFFFF8 暖纸白）、
 * FT Origami 设计系统公开色板（paper #FFF1E5 / slate #262A33 / teal #0D7680 / claret #990F3D）、
 * 经济学人 2017 图表风格指南（Econ red #E3120B / 黑 #0C0C0C / 网格灰 #758D99 / 序列蓝 #006BA2）、
 * NYT 图形部的注释纪律（#333 软黑正文、直接标注替代图例、白话短注释贴数据）、
 * Neurath/Arntz 维也纳图画统计法 ISOTYPE（数量=重复同尺寸符号，禁放大禁透视）、
 * Beck 1933 拓扑线网图（仅水平/垂直/45°，TfL 官方线色 #E32017/#003688/#00782A/#FFD300）、
 * Nature 期刊图版规范（Helvetica 小字、a/b/c 加粗小写分图号、Okabe-Ito 色盲安全色板 #0072B2/#D55E00）、
 * 杜波依斯 1900 巴黎世博手绘统计图版（crimson #DC143C / gold #FFD700 / tan #D2B48C）、
 * GitHub Primer 暗色令牌（#0D1117/#161B22/#E6EDF3/#3FB950/#D29922）的监控仪表盘语言、
 * 现代理科教科书图解公约（编号引线、动脉红/静脉蓝）、
 * Gapminder Trendalyzer（x/y 双指标 + 气泡大小=体量 + 颜色=分组 + 时间滑杆，气泡沿轨迹滑行留尾迹）、
 * 彭博终端黑底琥珀（磷光 #FFB000 一族、等宽数字、涨绿跌红语义色）。
 * 其中 ed-gapminder-motion 与 ed-terminal-amber 由 data-storytelling（dataviz- 前缀）包去重决议后迁入。
 * 结构遵循核心种子（style-seeds.ts）的七章 DESIGN 黄金样本，另加「数据图表纪律」章；
 * promptKit.styleSuffix 为逐字锁定区（40-80 词），英文 prompt 只用流派/媒介/工艺词，
 * 不出现刊物名、机构名与在世作者名。
 */
export const DATA_EDITORIAL_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'ed-tufte-ink',
    name: '数据墨水极简',
    nameEn: 'Data-Ink Minimal',
    category: '信息设计',
    description: '统计图形经典著作里的一页图版：暖纸白 #FFFFF8、近黑发丝线，每一滴墨都必须携带数据，装饰被全部擦除。火花线与小倍数阵列，唯一的深红只落在关键序列上。诚实即美学。',
    suitableFor: '统计趋势、对比论证、任何要求"数据自己说话"的严肃数据科普镜头',
    palette: {
      bg: '#FFFFF8',
      primary: '#111111',
      secondary: '#6E6A62',
      accent: ['#8B0000'],
    },
    fonts: { display: '思源宋体 / Georgia', body: '思源宋体 / Noto Serif SC' },
    mood: ['克制', '诚实', '学术', '安静'],
    forbidden: ['装饰性网格、边框与底纹（非数据墨水一律擦除）', '3D 图表、阴影与立体效果', '深红之外的第二种强调色', '大面积色块填充与高饱和配色', '死白 #FFFFFF 背景（必须是暖纸白）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '论文的耐心：power2.out 缓入，数据描画匀速（机械语义豁免），无弹性零过冲',
      entranceStyle: '版面与坐标先静置落定，数据线用描边生长（dat-line-draw）逐条画出',
      transitionStyle: '硬切与失焦叠化；章节间整页推移像翻过一页书',
      notes: '数据先静后动：坐标与标题落定 1 拍后数据才开始描画；一次只动一条序列，其余序列静止；结论数字用 dat-number-roll 只滚一次',
    },
    mediumClaim: 'minimalist statistical print graphics with hairline ink lines on warm off-white paper',
    promptKit: {
      styleSuffix:
        'minimalist statistical graphics style, warm off-white paper #FFFFF8 with near-black ink #111111, hairline serif axis labels and small multiples, sparkline-like thin data lines, maximum data-ink ratio with every non-data pixel erased, one dark red #8B0000 highlight on the key series only, generous margins and quiet typography, flat print finish, no gridline clutter, no chartjunk, no gradients, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no decorative gridlines, no drop shadows, no gradients, no bright saturated colors, no heavy borders, no text, no watermark',
      paletteLine:
        'Palette: warm paper white #FFFFF8, ink black #111111, warm gray #6E6A62, dark red #8B0000',
      bannedWords: ['chartjunk', '3D render', 'decorative', 'glossy', 'colorful'],
    },
    design: `# 视觉规范：数据墨水极简

## 风格定位

一页从统计图形经典著作里裁下来的图版。暖白的纸（#FFFFF8，比死白软半度）、近黑的发丝线，没有一滴墨是多余的：每条线、每个点都在携带数据，装饰被全部擦除。网格淡到几乎不存在，坐标轴只保留必要的刻度，留白本身就是坐标系。唯一的深红只落在"你该看的那条序列"上。诚实是这个风格的全部美学：不夸张、不装饰、不撒谎。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FFFFF8 | 暖纸白：全画底色，禁死白 | 约 75% |
| 主色 | #111111 | 墨黑：数据线、正文、刻度 | 约 15% |
| 结构色 | #6E6A62 | 暖灰：次要序列、注释、辅助刻度 | 约 8% |
| 强调 | #8B0000 | 深红：唯一的关键序列/关键点 | ≤2% |

- 深红一屏至多一处：只标"最重要的那条线/那个点"，其余序列一律墨黑与暖灰。
- 无大色块填充：数据用线与点表达，面积图也只用极淡的灰。

## 字体

- 标题：思源宋体（回退 Georgia，书籍衬线气质），字重 Regular——标题不加粗是本风格的签名
- 正文与标注：思源宋体；数字用等宽数字保证表格对齐
- 字号阶梯：44 / 28 / 20 / 15px——整体比常规小一档，像书页而不是海报

## 构图与版式

- 书页式版式：大边距（左右 ≥10%），图表居中偏上，注释沿基线对齐
- 小倍数（small multiples）是招牌构图：同构小图阵列，一图一变量
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，任何刻度与注释不得进入
- 火花线（sparkline）可嵌入行文之中，与文字同高

## 图形与材质语言

- 发丝线数据：0.75-1.5px 墨线，数据点用 2-3px 小实心点
- 坐标轴极简：只留数据范围内的刻度，轴线本身可以省略
- 纸纹极轻（不透明度 ≤3%），像铜版纸的肌理，无做旧
- 注释用细引线直接指向数据，不用图例框

## 数据图表纪律

- 数据墨水比最大化：每一滴墨都必须携带数据信息，装饰元素一律擦除
- 柱状图坐标轴从零开始；截断轴必须画出断轴符号
- 禁 3D 饼图与一切 3D 图表；禁莫尔纹填充与重网格
- 一屏一个视觉焦点：唯一深红只标一条序列/一个点
- 图例改为直接标注：序列名写在线的末端

## 图像生成提示词修饰段

minimalist statistical graphics style, warm off-white paper #FFFFF8 with near-black ink #111111, hairline serif axis labels and small multiples, sparkline-like thin data lines, maximum data-ink ratio with every non-data pixel erased, one dark red #8B0000 highlight on the key series only, generous margins and quiet typography, flat print finish, no gridline clutter, no chartjunk, no gradients, no photorealism

## 禁止项

- 禁止装饰性网格、边框与底纹（非数据墨水一律擦除）
- 禁止 3D 图表、阴影与立体效果
- 禁止深红之外的第二种强调色
- 禁止大面积色块填充与高饱和配色
- 禁止死白 #FFFFFF 背景（必须是暖纸白）
`,
    builtIn: true,
  },
  {
    id: 'ed-ft-salmon',
    name: '鲑鱼纸财经图表',
    nameEn: 'Salmon Financial Broadsheet',
    category: '信息设计',
    description: '鲑鱼粉报纸的数据版：纸色 #FFF1E5 是不可妥协的身份证，石板墨做字，序列色只有 teal 蓝绿、oxford 蓝与 claret 酒红三支。横向细网格、线末直接标注、图下小字来源注——优雅、可信、纸感。',
    suitableFor: '宏观经济、市场行情、公司财务、商业趋势的图表叙事科普镜头',
    palette: {
      bg: '#FFF1E5',
      primary: '#262A33',
      secondary: '#CCC1B7',
      accent: ['#0D7680', '#990F3D'],
    },
    fonts: { display: '思源宋体 Bold / 金融衬线', body: '思源黑体 / Noto Sans SC' },
    mood: ['优雅', '可信', '纸感', '财经'],
    forbidden: ['死白背景（鲑鱼纸色即品牌）', '高饱和霓虹与彩虹配色', '3D 图表与投影', '图例框（一律线末直接标注）', '同屏超过三支序列色'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '老编辑的稳：power2.inOut 平移，dat-bar-grow 减速落位，无弹跳',
      entranceStyle: '基线与网格先落定，序列线从左至右描边生长（dat-line-draw）',
      transitionStyle: '整体推移（trn-push）换版与失焦叠化；禁闪切',
      notes: '数据先静后动：标题读完才起线；一次只动一条序列，主序列画完再画对比序列；网格与来源注不参与动画',
    },
    mediumClaim: 'flat editorial broadsheet chart printed on warm salmon-pink newspaper stock',
    promptKit: {
      styleSuffix:
        'financial broadsheet chart style, warm salmon-pink paper background #FFF1E5, dark slate ink #262A33 for headlines and axis text, restrained series palette of teal #0D7680, oxford blue #0F5499 and claret #990F3D, thin baseline rules and sparse horizontal gridlines, direct labels at line ends, small source note, elegant editorial serif and grotesque pairing, flat matte print finish, no chartjunk, no gradients, no 3D effects, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no pure white background, no neon colors, no gradients, no drop shadows, no more than three series colors, no photorealism, no watermark',
      paletteLine:
        'Palette: salmon paper #FFF1E5, slate ink #262A33, sand gray #CCC1B7, teal #0D7680, claret #990F3D',
      bannedWords: ['neon', '3D render', 'chartjunk', 'photorealistic', 'cluttered'],
    },
    design: `# 视觉规范：鲑鱼纸财经图表

## 风格定位

一份鲑鱼粉报纸摊开的数据版面。纸色 #FFF1E5 比白纸暖、比米色亮，是整个风格的身份证；石板墨近黑做标题与坐标，序列色克制到只有三支。图表像一位老编辑改过三遍的稿子：横向细网格恰到好处，序列名直接写在线末，图下一行小字标注来源。它不喊叫——可信本身就是最贵的视觉资产。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FFF1E5 | 鲑鱼纸：全版底色，禁换白 | 约 65% |
| 主色 | #262A33 | 石板墨：标题、正文、轴线 | 约 20% |
| 结构色 | #CCC1B7 | 沙灰：横向网格、辅助刻度 | 约 10% |
| 强调-青 | #0D7680 | teal 蓝绿：主序列 | 合计 ≤15% |
| 强调-酒红 | #990F3D | claret 酒红：对比序列、跌幅 | 同上 |

- 序列扩展第三支时用 oxford 蓝 #0F5499，此外不得引入新色相。
- 全部实色平涂：无渐变、无投影、无高光。

## 字体

- 标题：思源宋体 Bold（金融衬线气质），标题用陈述句写结论
- 正文与标注：思源黑体（回退 Noto Sans SC）；数字等宽对齐
- 字号阶梯：52 / 32 / 22 / 15px；来源注 13px 沙灰色置左下

## 构图与版式

- 报纸版式秩序：标题→副题→图表→来源注自上而下，左对齐
- 图表宽幅横构图，纵横比约 3:2；数轴只保留横向网格
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，来源注在其上收束
- 一版一图：图表是版面主角，配文永远短于图

## 图形与材质语言

- 序列线 2-2.5px 圆头；基线（零线）加重到 1.5px 深于网格
- 线末直接标注序列名，颜色与线同；禁图例框
- 纸纹极轻（不透明度 3-4%），像新闻纸的松软
- 数据点只在被讨论处放大成小圆点，其余不打点

## 数据图表纪律

- 柱状图坐标轴从零开始；折线图可不从零但必须标明起点值
- 同屏序列 ≤3 支；禁双 Y 轴误导性对比
- 禁 3D 饼图；占比表达优先用条形与堆叠条
- 来源注常驻左下角：数据没有来源就没有资格上版
- 直接标注替代图例：读者视线不离开数据

## 图像生成提示词修饰段

financial broadsheet chart style, warm salmon-pink paper background #FFF1E5, dark slate ink #262A33 for headlines and axis text, restrained series palette of teal #0D7680, oxford blue #0F5499 and claret #990F3D, thin baseline rules and sparse horizontal gridlines, direct labels at line ends, small source note, elegant editorial serif and grotesque pairing, flat matte print finish, no chartjunk, no gradients, no 3D effects, no photorealism

## 禁止项

- 禁止死白或纯灰背景（鲑鱼纸色不可替换）
- 禁止高饱和霓虹与彩虹序列色
- 禁止 3D 图表、投影与立体质感
- 禁止图例框与脱离数据的标注
- 禁止同屏超过三支序列色
`,
    builtIn: true,
  },
  {
    id: 'ed-economist-briefing',
    name: '简报红图表',
    nameEn: 'Briefing Red Charts',
    category: '信息设计',
    description: '周刊简报的图表车间：冷调米白底，左上角一块红色小签与贯穿顶部的红色细杆是身份签名，标题用粗黑体直接陈述结论。钢蓝与青做序列，灰色做语境——红从不画数据，除非它就是结论。',
    suitableFor: '观点型数据论证、国际比较、政策效果评估、周报式盘点科普镜头',
    palette: {
      bg: '#F5F4F0',
      primary: '#0C0C0C',
      secondary: '#758D99',
      accent: ['#E3120B', '#006BA2'],
    },
    fonts: { display: '思源黑体 Bold / 报刊粗黑', body: '思源黑体 / Noto Sans SC' },
    mood: ['论点', '干脆', '权威', '简报'],
    forbidden: ['红色用作普通数据序列（红=结构签名与结论）', '3D 图表与投影', '图例框（直接标注）', '彩虹序列色', '标题写主题不写结论（标题必须是论点）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '简报的干脆：power3.out 快出稳停，红杆先行，无过冲',
      entranceStyle: '红色顶杆与小签先落位（ent-slide-fade），标题次之，数据最后生长',
      transitionStyle: '硬切为主，章节间整版推移；红色元素做视觉锚继承（trn-color-carry）',
      notes: '数据先静后动：版面签名落定后数据才生长；一次只动一条序列；dat-bar-grow 错峰 60ms；结论红标记出现即重音，一屏只闪一次',
    },
    mediumClaim: 'flat weekly-briefing news chart with a red top rule on cool off-white ground',
    promptKit: {
      styleSuffix:
        'weekly briefing chart style, cool off-white ground #F5F4F0, a bold red #E3120B top rule and small red tag block anchoring the headline, near-black #0C0C0C sans-serif titles, chart series in steel blue #006BA2 and cyan #3EBCD2 with gray #758D99 context lines, minimal horizontal gridlines only, direct labeling instead of legends, one chart one message, flat editorial print finish, no chartjunk, no 3D pie charts, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no red data series except the conclusion marker, no gradients, no drop shadows, no rainbow palettes, no photorealism, no watermark',
      paletteLine:
        'Palette: cool off-white #F5F4F0, near-black #0C0C0C, grid gray #758D99, briefing red #E3120B, steel blue #006BA2',
      bannedWords: ['rainbow', '3D render', 'chartjunk', 'photorealistic', 'ornate'],
    },
    design: `# 视觉规范：简报红图表

## 风格定位

一间周刊的图表车间。冷调米白的底、近黑的粗黑体标题——标题从不写"XX 情况"，只写结论本身。左上角一块红色小签压着版面，一条红色细杆贯穿顶部：这是刊物的签名，不是数据的颜色。数据用钢蓝与青，语境序列退成灰。一图一论点，读者三秒读走结论，第十秒还想留下来看细节。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F5F4F0 | 冷米白：版面底 | 约 65% |
| 主色 | #0C0C0C | 近黑：标题、正文、轴线 | 约 18% |
| 结构色 | #758D99 | 蓝灰：网格、语境序列、注释 | 约 10% |
| 强调-红 | #E3120B | 简报红：顶杆、小签、结论标记 | ≤5% |
| 强调-蓝 | #006BA2 | 钢蓝：主序列 | ≤12% |

- 次序列用青 #3EBCD2、绿 #379A8B 顺延（2017 图表指南序列），禁自创色相。
- 红的纪律：只出现在顶杆、小签与"结论那一个点"，从不铺陈。

## 字体

- 标题：思源黑体 Bold（报刊粗黑气质），字距略紧，永远写论点
- 正文与标注：思源黑体（回退 Noto Sans SC）
- 字号阶梯：56 / 34 / 24 / 16px；小签内文字 14px 白色反白

## 构图与版式

- 简报版式：红顶杆→红签→结论标题→副题→图表，自上而下的固定秩序
- 图表纵横比约 4:3；只保留横向网格 3-5 条
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距
- 一图一信息：多论点拆成多帧，禁一图多轴堆叠

## 图形与材质语言

- 序列线 2.5px 方头利落；柱形直角无圆角
- 语境序列灰化处理（#758D99 或 40% 透明度），主序列全饱和
- 版面全平涂无纹理；红签是唯一的"实心色块"
- 结论点用红色小圆点+短注释直接钉在数据上

## 数据图表纪律

- 标题写结论不写主题："X 上升了 3 倍"而非"X 的变化"
- one chart one message：一图只回答一个问题
- 直接标注替代图例；注释 ≤15 词贴数据放置
- 柱状图从零开始；禁 3D 饼图与立体柱
- 红只做结构签名与结论标记，禁用作普通序列

## 图像生成提示词修饰段

weekly briefing chart style, cool off-white ground #F5F4F0, a bold red #E3120B top rule and small red tag block anchoring the headline, near-black #0C0C0C sans-serif titles, chart series in steel blue #006BA2 and cyan #3EBCD2 with gray #758D99 context lines, minimal horizontal gridlines only, direct labeling instead of legends, one chart one message, flat editorial print finish, no chartjunk, no 3D pie charts, no photorealism

## 禁止项

- 禁止红色用作普通数据序列
- 禁止 3D 图表、立体柱与投影
- 禁止图例框（一律直接标注）
- 禁止彩虹配色与自创序列色相
- 禁止标题写主题不写结论
`,
    builtIn: true,
  },
  {
    id: 'ed-newsroom-annotated',
    name: '编辑部注释图表',
    nameEn: 'Annotated Newsroom Graphic',
    category: '信息设计',
    description: '数字新闻编辑部的注释图：纯白页面、#333 软黑正文、极淡的横向网格，一条编辑部蓝主序列在灰色语境序列中被点亮，一两条 15 词以内的白话注释用细引线钉在数据拐点上。图不是插图，是文章本身。',
    suitableFor: '社会数据叙事、疫情与选举类解读、逐步展开的数据故事科普镜头',
    palette: {
      bg: '#FFFFFF',
      primary: '#333333',
      secondary: '#CCCCCC',
      accent: ['#326891', '#C7433A'],
    },
    fonts: { display: '思源宋体 Bold / 报纸衬线', body: '思源黑体 / Noto Sans SC' },
    mood: ['清晰', '叙事', '白净', '新闻'],
    forbidden: ['图例框（直接标注是铁律）', '纯黑 #000000 正文（一律 #333 软黑）', '3D 图表与装饰图标', '一屏超过两条注释', '彩虹序列色'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '新闻的克制：power2.out 缓入，注释浮现如排字，无弹性',
      entranceStyle: '灰色语境序列先呈现，主序列再被"点亮"（颜色渐入），注释最后浮现',
      transitionStyle: '滚动叙事式整体推移（trn-push），步进节奏一步只变一处',
      notes: '一步只改一个变量（高亮/缩放/注释三选一）；一次只动一条序列；注释出现前数据必须已静止；数据先静后动',
    },
    mediumClaim: 'clean digital newsroom data graphic with annotated line charts on white',
    promptKit: {
      styleSuffix:
        'clean newsroom data graphic style, pure white page, soft off-black #333333 text and axis ink, pale gray #CCCCCC hairline gridlines, one muted editorial blue #326891 hero series with gray context lines, short plain-language annotations placed beside the data with thin pointer lines, direct labels at line ends instead of legends, restrained typographic hierarchy, generous white space, flat vector finish, no chartjunk, no rainbow palettes, no 3D effects, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no legend boxes, no rainbow palettes, no gradients, no heavy black text, no decorative icons, no photorealism, no watermark',
      paletteLine:
        'Palette: page white #FFFFFF, off-black #333333, pale gray #CCCCCC, editorial blue #326891, editorial red #C7433A',
      bannedWords: ['rainbow', 'chartjunk', '3D render', 'photorealistic', 'decorative'],
    },
    design: `# 视觉规范：编辑部注释图表

## 风格定位

数字新闻编辑部凌晨两点定稿的那张图。纯白的页面像报纸的余白，正文与轴线是 #333 的软黑——比纯黑温和，读长文不刺眼。网格淡成发丝，一条编辑部蓝的主序列在一束灰色语境序列中被点亮。图上钉着一两条白话注释："这里是拐点"，细引线精确指向数据。图不解释文章，图就是文章。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FFFFFF | 页面白：数字报页底色 | 约 70% |
| 主色 | #333333 | 软黑：标题、正文、轴线 | 约 15% |
| 结构色 | #CCCCCC | 淡灰：发丝网格、语境序列 | 约 10% |
| 强调-蓝 | #326891 | 编辑部蓝：主序列、焦点 | 合计 ≤12% |
| 强调-红 | #C7433A | 编辑红：负向数据、警示拐点 | 同上 |

- 语境序列一律灰化（#CCCCCC 或主色 30-50% 透明度），主序列唯一饱和。
- 蓝管主叙事，红只标负向与警示，不同屏对撞铺陈。

## 字体

- 标题：思源宋体 Bold（报纸衬线气质），正文标题分层清晰
- 标注与轴标：思源黑体（回退 Noto Sans SC）——衬线讲故事，无衬线标功能
- 字号阶梯：48 / 30 / 21 / 15px；注释 15px 软黑

## 构图与版式

- 文章流版式：标题与导语在上，图表占中央大幅，注释浮在图内空白区
- 极淡横向网格 3-4 条；纵轴刻度直接标在网格线上端
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，注释不得进入
- 步进叙事构图：同一张图逐步高亮不同区段，构图骨架不变

## 图形与材质语言

- 主序列 2.5px 圆头线；语境序列 1.5px 灰线成束
- 注释系统：15 词内短句+细引线（1px）+小圆点锚定数据
- 全平涂零纹理：数字页面的干净是材质本身
- 事件区间用极淡的纵向色带（5-8% 透明度）标记

## 数据图表纪律

- 注释贴着数据放：说明写在拐点旁，不写在图外
- 一屏注释 ≤2 条，每条 ≤15 词，白话不用术语
- 直接标注替代图例：序列名写在线末
- 语境序列灰化 30-50%，主序列唯一高亮
- 柱状图从零；禁 3D 饼图与双轴误导

## 图像生成提示词修饰段

clean newsroom data graphic style, pure white page, soft off-black #333333 text and axis ink, pale gray #CCCCCC hairline gridlines, one muted editorial blue #326891 hero series with gray context lines, short plain-language annotations placed beside the data with thin pointer lines, direct labels at line ends instead of legends, restrained typographic hierarchy, generous white space, flat vector finish, no chartjunk, no rainbow palettes, no 3D effects, no photorealism

## 禁止项

- 禁止图例框（直接标注是铁律）
- 禁止纯黑 #000000 大面积文字（一律软黑 #333）
- 禁止 3D 图表、装饰图标与插画混入
- 禁止一屏超过两条注释
- 禁止彩虹序列色与多焦点高亮
`,
    builtIn: true,
  },
  {
    id: 'ed-isotype-rows',
    name: '图标统计画报',
    nameEn: 'Isotype Pictogram Rows',
    category: '信息设计',
    description: '维也纳图画统计法：数量=重复，不是放大。同尺寸的版画式剪影小人、麦捆、齿轮排成五个或十个一组的横行，多一格就多一个符号；无透视、无细节。红=工业、绿=农业、蓝=水运，黑管轮廓与文字。',
    suitableFor: '人口与社会统计、产量对比、历史数据科普、群体规模叙事镜头',
    palette: {
      bg: '#F4EFE3',
      primary: '#23201D',
      secondary: '#33619E',
      accent: ['#C8322B', '#3E7C4F'],
    },
    fonts: { display: '思源黑体 Heavy / 几何无衬线', body: '思源黑体 / Noto Sans SC' },
    mood: ['朴素', '秩序', '点数', '公共'],
    forbidden: ['放大符号表示更大数量（首要铁律：数量=重复）', '透视与立体符号', '符号内部细节与描边堆叠', '渐变与投影', '一屏超过四种符号'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '点数的节奏：power3.out 落位，图标逐个入列如盖章，节拍均匀',
      entranceStyle: '图标行阵逐个入场（cho-stagger-list，间隔 80-120ms），五个一组停半拍',
      transitionStyle: '整体推移换行阵；禁缩放穿越（符号尺寸=语义，不可变）',
      notes: '重复即数量：增长动画=新增图标逐个盖章入列，禁止图标放大；一次只动一行序列；计数与 dat-number-roll 同步；数据先静后动',
    },
    mediumClaim: 'flat mid-century pictogram statistics poster printed in solid inks on cream paper',
    promptKit: {
      styleSuffix:
        'mid-century pictogram statistics style, aged cream poster paper #F4EFE3, rows of identical flat linocut-style pictograms in solid ink black #23201D, poster red #C8322B and flat blue #33619E with green #3E7C4F for agriculture, quantities shown by repeating same-sized symbols in neat horizontal rows of five or ten, bold geometric silhouettes without perspective, thin caption rules, flat solid inks with slight print texture, no size scaling of symbols, no perspective, no gradients, no chartjunk, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no size-scaled pictograms, no perspective depth, no gradients, no ornate detail inside silhouettes, no photorealism, no watermark',
      paletteLine:
        'Palette: cream poster paper #F4EFE3, ink black #23201D, flat blue #33619E, poster red #C8322B, field green #3E7C4F',
      bannedWords: ['perspective', 'photorealistic', 'gradient', 'chartjunk', 'ornate'],
    },
    design: `# 视觉规范：图标统计画报

## 风格定位

上世纪二三十年代社会经济博物馆墙上的图画统计法。它只有一条铁律：更大的数量用更多的符号表示，绝不用更大的符号——因为放大无法比较（比高？比宽？比面积？），而重复可以点数。同尺寸的版画式剪影小人、麦捆、齿轮排成五个或十个一组的横行；剪影无透视、无内部细节，一眼即懂。这是为所有人设计的统计语言。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #F4EFE3 | 奶油画报纸底 | 约 55% |
| 主色 | #23201D | 版画黑：剪影、文字、分隔线 | 约 20% |
| 结构色 | #33619E | 平涂蓝：水运/寒冷类符号 | 约 10% |
| 强调-红 | #C8322B | 画报红：工业/能量类符号 | 合计 ≤15% |
| 强调-绿 | #3E7C4F | 田野绿：农业类符号 | 同上 |

- 色彩即语义：红=工业/能量、绿=农业、蓝=水运/寒冷，全片一以贯之不换义。
- 全部实色平涂：一个符号一种颜色，无描边无渐变。

## 字体

- 标题：思源黑体 Heavy（几何无衬线气质），全大写、字距放宽
- 正文与图注：思源黑体（回退 Noto Sans SC）
- 字号阶梯：54 / 32 / 22 / 15px；单位说明行（"一个符号 = 100 万人"）永远在图下方

## 构图与版式

- 行阵构图：符号左对齐排成横行，五个或十个一组，组间留半格空
- 行首放类目标签，行尾可放合计数字；行与行之间细分隔线
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，行阵在其上收束
- 一屏 ≤4 行对比；行阵之外大片留白

## 图形与材质语言

- 剪影符号：几何化人形/物形，圆头方身，无面部无衣纹
- 符号等距等宽：同一行内间距严格一致，便于点数
- 轻微印刷纹理（不透明度 4%）与极轻套印错位，画报的年代感
- 部分数量用半个符号表示（切半的剪影是合法词汇）

## 数据图表纪律

- 首要铁律：数量=重复同尺寸符号，禁止放大符号
- 一个符号=固定数值，图下必须标注单位换算行
- 行阵五/十一组便于点数；符号间距不得随意压缩
- 禁透视、禁 3D、禁饼图（占比也用行阵长短比）
- 色义一致：同一颜色在全片只代表同一类目

## 图像生成提示词修饰段

mid-century pictogram statistics style, aged cream poster paper #F4EFE3, rows of identical flat linocut-style pictograms in solid ink black #23201D, poster red #C8322B and flat blue #33619E with green #3E7C4F for agriculture, quantities shown by repeating same-sized symbols in neat horizontal rows of five or ten, bold geometric silhouettes without perspective, thin caption rules, flat solid inks with slight print texture, no size scaling of symbols, no perspective, no gradients, no chartjunk, no photorealism

## 禁止项

- 禁止放大符号表示更大数量（数量=重复）
- 禁止透视、立体与投影符号
- 禁止符号内部细节、描边与渐变
- 禁止一屏超过四种符号类目
- 禁止色义漂移（红绿蓝的类目含义全片固定）
`,
    builtIn: true,
  },
  {
    id: 'ed-beck-transit',
    name: '拓扑线网图',
    nameEn: 'Topological Transit Diagram',
    category: '信息设计',
    description: '1933 年制图室的拓扑革命：抛弃地理，只留关系。等宽彩色线路只允许水平、垂直与 45°，站点是等距短刻度，换乘站是空心圆，河流淡灰一条是唯一保留的地理要素。中心放大、边缘压缩，清晰高于真实。',
    suitableFor: '网络与系统关系、流程路线、换乘与物流、拓扑结构讲解科普镜头',
    palette: {
      bg: '#FFFFFF',
      primary: '#000000',
      secondary: '#A0A5A9',
      accent: ['#E32017', '#003688'],
    },
    fonts: { display: '思源黑体 Medium / 人文无衬线', body: '思源黑体 / Noto Sans SC' },
    mood: ['秩序', '清晰', '系统', '通勤'],
    forbidden: ['地理曲线与真实比例（拓扑优先）', '45° 之外的斜角', '线宽不一致（线路等宽是铁律）', '渐变与投影', '站点符号混用（刻度杆与空心圆各司其职）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '线网的确定：power2.inOut 匀加减速，线路描画匀速（机械语义豁免）',
      entranceStyle: '线路按色逐条描边生长（dat-line-draw），站点刻度随线浮现',
      transitionStyle: '沿线路方向整体推移（trn-push）；换乘节点做缩放穿越入口',
      notes: '一次只画一条线路，画完落站点再画下一条；45° 转角处减速强调；河流带最先入场定坐标；数据先静后动',
    },
    mediumClaim: 'flat topological transit diagram with uniform colored route lines on white',
    promptKit: {
      styleSuffix:
        'topological transit diagram style, clean white ground, colored route lines of uniform width running only horizontal vertical or at 45 degrees, signal red #E32017 and deep blue #003688 trunk lines with green #00782A and yellow #FFD300 branches, black #000000 station tick marks and interchange circles, evenly spaced stops, pale gray #A0A5A9 river band, humanist sans-serif labels, flat print finish, no geographic curves, no gradients, no chartjunk, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no geographic curves, no diagonal angles other than 45 degrees, no gradients, no drop shadows, no photorealism, no watermark',
      paletteLine:
        'Palette: diagram white #FFFFFF, ink black #000000, river gray #A0A5A9, signal red #E32017, deep blue #003688',
      bannedWords: ['geographic', 'photorealistic', 'gradient', 'chartjunk', 'sketchy'],
    },
    design: `# 视觉规范：拓扑线网图

## 风格定位

一位信号绘图员在失业的冬天画出的电路图式地图。它放弃了地理的忠实，换来了关系的清晰：乘客不关心隧道拐了几个弯，只关心"在哪站换乘"。等宽的彩色线路只走水平、垂直与 45°；站点是均匀的短刻度，换乘站是黑边空心圆；市中心被放大、郊区被压缩；唯一保留的地理要素是一条淡灰的河。清晰高于真实——这是信息设计史上最勇敢的一次取舍。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FFFFFF | 图纸白：线网的呼吸空间 | 约 65% |
| 主色 | #000000 | 墨黑：站名、刻度、换乘圈 | 约 10% |
| 结构色 | #A0A5A9 | 淡灰：河流带、辅助线路 | 约 8% |
| 强调-红 | #E32017 | 信号红：主干线路 | 合计 ≤17% |
| 强调-蓝 | #003688 | 深蓝：第二主干 | 同上 |

- 线路扩展色沿制式：绿 #00782A、黄 #FFD300、棕 #B36305，同图 ≤5 色。
- 每条线路一种颜色从一而终，颜色即线路身份。

## 字体

- 标题：思源黑体 Medium（人文无衬线气质，圆点字符）
- 站名标注：思源黑体，首字母对齐刻度；换乘站名可加粗
- 字号阶梯：50 / 30 / 20 / 14px；站名一律水平排，禁沿线倾斜

## 构图与版式

- 45° 网格铁律：所有线路只走水平/垂直/45°，转角用固定半径圆弧
- 中心放大边缘压缩：信息密的区域给更多空间，站距均匀化
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，线路在其上收束
- 河流淡灰带横贯做空间锚，其余地理要素一律省略

## 图形与材质语言

- 线路等宽 6-8px 圆头；平行线路间距=线宽
- 普通站=垂直于线路的短刻度杆；换乘站=黑边白心圆
- 全平涂零纹理零投影：印刷图纸的干净
- 线路终点站名加框强调，网络边界清晰

## 数据图表纪律

- 拓扑优先：连接关系必须正确，几何距离不做承诺
- 45° 铁律：任何连线不得出现其他角度
- 换乘节点空心圆唯一，跨线圆环合并绘制
- 站点等距分布：图上距离≠真实距离，须在旁白声明
- 禁地理底图叠加与写实地貌

## 图像生成提示词修饰段

topological transit diagram style, clean white ground, colored route lines of uniform width running only horizontal vertical or at 45 degrees, signal red #E32017 and deep blue #003688 trunk lines with green #00782A and yellow #FFD300 branches, black #000000 station tick marks and interchange circles, evenly spaced stops, pale gray #A0A5A9 river band, humanist sans-serif labels, flat print finish, no geographic curves, no gradients, no chartjunk, no photorealism

## 禁止项

- 禁止地理曲线与真实比例混入
- 禁止 45° 之外的任何斜角
- 禁止线路宽度不一致
- 禁止渐变、投影与立体质感
- 禁止站点符号混用（刻度杆与空心圆职责固定）
`,
    builtIn: true,
  },
  {
    id: 'ed-journal-figure',
    name: '期刊图版规范',
    nameEn: 'Journal Figure Plate',
    category: '信息设计',
    description: '投给顶级期刊的那张图版：白底细黑轴线、色盲安全的序列色、小号无衬线标签、左上角加粗小写的分图号 a b c，显微图必配比例尺。误差棒、样本数、从零坐标——诚实是排版出来的。',
    suitableFor: '实验结果呈现、医学与生物数据、方法学讲解、循证科普镜头',
    palette: {
      bg: '#FFFFFF',
      primary: '#000000',
      secondary: '#999999',
      accent: ['#0072B2', '#D55E00'],
    },
    fonts: { display: '思源黑体 / Helvetica', body: '思源黑体 / Arial' },
    mood: ['严谨', '诚实', '学术', '净'],
    forbidden: ['彩虹色图与红绿配对（色盲不可读）', '3D 图表与装饰渐变', '无误差棒的均值柱', '截断轴不加断轴符号', '剪贴画图标混入图版'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '审稿人的严谨：power2.out 缓入，误差棒最后落，零过冲',
      entranceStyle: '轴线与刻度先行，分图按 a/b/c 顺序浮现（ent-blur-focus）',
      transitionStyle: '失焦叠化与硬切；分图间用整体推移',
      notes: '数据先静后动：轴与刻度静置后序列才描画；一次只动一条序列；误差棒在数据线落定后 1 拍浮现；显著性标记最后出现',
    },
    mediumClaim: 'vector scientific journal figure plate with colorblind-safe series on white',
    promptKit: {
      styleSuffix:
        'scientific journal figure style, clean white plate, precise thin axis lines starting from zero, colorblind-safe series palette of blue #0072B2, vermillion #D55E00, sky blue #56B4E9 and bluish green #009E73, small sans-serif labels with bold lowercase panel letters, scale bars and error bars drawn honestly, multi-panel grid layout with generous even margins, vector-crisp 2D line work, flat publication finish, no chartjunk, no 3D pie charts, no decorative gradients, no rainbow colormaps, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no rainbow colormaps, no red-green color pairing, no decorative gradients, no clip-art icons, no photorealism, no watermark',
      paletteLine:
        'Palette: plate white #FFFFFF, axis black #000000, neutral gray #999999, safe blue #0072B2, vermillion #D55E00',
      bannedWords: ['rainbow', 'chartjunk', 'photorealistic', '3D render', 'decorative'],
    },
    design: `# 视觉规范：期刊图版规范

## 风格定位

一张按投稿规范排到最后一稿的期刊图版。白底上是细而精确的黑色轴线，序列色从色盲安全色板里取——蓝、朱红、天蓝、蓝绿，任何色觉的读者都能分辨。分图号是左上角加粗小写的 a、b、c；显微图配比例尺；均值柱带误差棒；坐标从零开始。这个风格的美不在装饰，在"每个像素都经得起审稿人质询"。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FFFFFF | 图版白：出版底色 | 约 70% |
| 主色 | #000000 | 轴黑：轴线、刻度、文字 | 约 12% |
| 结构色 | #999999 | 中性灰：对照组、辅助刻度 | 约 8% |
| 强调-蓝 | #0072B2 | 安全蓝：实验组主序列 | 合计 ≤12% |
| 强调-朱 | #D55E00 | 朱红：对比组、显著性标记 | 同上 |

- 序列扩展沿色盲安全色板：天蓝 #56B4E9、蓝绿 #009E73、橙 #E69F00，禁红绿配对。
- 连续数据用单色深浅梯度，禁彩虹色图。

## 字体

- 标题与标签：思源黑体（回退 Helvetica/Arial，期刊指定无衬线）
- 分图号：加粗小写 a/b/c 置各分图左上角
- 字号阶梯：42 / 26 / 18 / 13px；图内标签整体偏小，信息密度高而不挤

## 构图与版式

- 多分图网格：a/b/c 分图按阅读顺序排布，边距均匀对齐
- 每个分图自带完整坐标系与单位标注
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，图注在其上收束
- 图版整体居中，四周留白如期刊页边距

## 图形与材质语言

- 轴线 0.75-1px；序列线 1.5-2px；误差棒帽宽固定
- 数据点符号分组：圆/方/三角区分组别，色与形双编码
- 全矢量平涂零纹理；显微类图版预留比例尺位置
- 显著性标记（星号与横杆）是合法图形词汇

## 数据图表纪律

- 色盲安全色板强制；禁红绿组合与彩虹色图
- 柱状图坐标从零；截断必须画断轴符号
- 均值必须带误差棒并声明含义（SD/SEM/CI）
- 分图号加粗小写 a/b/c，全图版字体统一
- 禁 3D 饼图、伪 3D 柱与装饰渐变

## 图像生成提示词修饰段

scientific journal figure style, clean white plate, precise thin axis lines starting from zero, colorblind-safe series palette of blue #0072B2, vermillion #D55E00, sky blue #56B4E9 and bluish green #009E73, small sans-serif labels with bold lowercase panel letters, scale bars and error bars drawn honestly, multi-panel grid layout with generous even margins, vector-crisp 2D line work, flat publication finish, no chartjunk, no 3D pie charts, no decorative gradients, no rainbow colormaps, no photorealism

## 禁止项

- 禁止彩虹色图与红绿色对
- 禁止 3D 图表与装饰性渐变
- 禁止无误差棒的均值柱
- 禁止截断轴不加断轴符号
- 禁止剪贴画图标与装饰插画混入图版
`,
    builtIn: true,
  },
  {
    id: 'ed-atlas-handdrawn',
    name: '年鉴手绘统计',
    nameEn: 'Hand-drawn Data Atlas',
    category: '信息设计',
    description: '1900 年世博会式的手绘统计图版：墨水与水彩画在奶油色展板上，猩红、金黄、褐、黑的大色块，长条会折返、饼图会盘成螺旋——手工的几何抽象比先锋派早了二十年。数据庄重，笔触温热。',
    suitableFor: '历史统计、社会学科普、档案数据故事、纪念性数据叙事镜头',
    palette: {
      bg: '#E9E0CE',
      primary: '#221E1A',
      secondary: '#D2B48C',
      accent: ['#DC143C', '#FFD700'],
    },
    fonts: { display: '思源宋体 Bold / 手写正楷点缀', body: '思源黑体 / Noto Sans SC' },
    mood: ['庄重', '手工', '档案', '先锋'],
    forbidden: ['矢量完美直线（一切带手绘微颤）', '数字渐变与投影', '霓虹色与现代 UI 元素', '照片写实混贴', '数据比例失真（手绘但必须诚实）'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '手绘的庄重：power2.out 缓入，色块如上色般铺开，轻微不匀',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如水彩上色，长条从左端生长',
      transitionStyle: '整体推移如换一块展板；禁闪切',
      notes: '一次只动一条数据带；螺旋图沿弧线匀速生长（手工描画豁免）；数字逐位浮现如手写；数据先静后动',
    },
    mediumClaim: 'hand-drawn ink and watercolor statistical chart on aged cream board',
    promptKit: {
      styleSuffix:
        'hand-drawn statistical atlas style, aged cream presentation board #E9E0CE, bold flat bars and spiral charts painted in ink and watercolor, crimson #DC143C, gold #FFD700, tan #D2B48C and deep black fills with visible hand-ruled edges, small uppercase hand-lettered captions, geometric abstraction of social data from the year 1900, slight pigment unevenness and paper aging, museum archive mood, flat gouache finish, no digital gradients, no chartjunk, no 3D effects, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no digital gradients, no vector-perfect lines, no neon colors, no modern UI elements, no photorealism, no watermark',
      paletteLine:
        'Palette: aged cream board #E9E0CE, ink black-brown #221E1A, tan #D2B48C, crimson #DC143C, gold #FFD700',
      bannedWords: ['glossy', 'neon', 'photorealistic', 'chartjunk', 'modern UI'],
    },
    design: `# 视觉规范：年鉴手绘统计

## 风格定位

一块从 1900 年世博会展墙上取下来的统计图版。墨水与水彩手绘在奶油色的厚展板上：猩红、金黄、褐与黑的大色块，边缘是手尺画出的微颤直线。长条太长就折返拐弯，占比盘成螺旋——这些大胆的几何抽象比欧洲先锋派早了二十年。它是档案，也是宣言：数据被一笔一笔郑重地画出来，观者自然郑重地读。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #E9E0CE | 奶油展板：做旧微黄 | 约 50% |
| 主色 | #221E1A | 墨褐黑：文字、轮廓、黑色数据带 | 约 15% |
| 结构色 | #D2B48C | 茶褐 tan：辅助数据带、底纹 | 约 12% |
| 强调-猩红 | #DC143C | crimson：主数据带 | 合计 ≤20% |
| 强调-金 | #FFD700 | gold：次数据带、点睛 | 同上 |

- 扩展类目色沿史料：褐 #654321、粉 #FFC0CB、绿 #00AA00，同图 ≤5 色。
- 颜料感：同一色块内允许 5-8% 的深浅不匀，像水彩干燥后的痕迹。

## 字体

- 标题：思源宋体 Bold；小标题全大写、字距放宽（手写铭牌气质）
- 正文与图注：思源黑体（回退 Noto Sans SC）
- 字号阶梯：50 / 30 / 21 / 15px；图题永远置于图版顶端居中

## 构图与版式

- 展板构图：图题在顶、图形居中、图注在底的对称秩序
- 招牌图式：折返长条图、螺旋盘绕图、同心环图、蛇形时间线
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，图注在其上收束
- 大色块之间留展板底色缝隙，不同类目不贴边

## 图形与材质语言

- 手尺直线：直但带微颤，转角处轻微出头
- 色块平涂带颜料肌理（不透明度 5%），边缘偶有 1px 水彩渗出
- 展板做旧：四角极轻的黄化与磨损，禁撕裂与污渍
- 数字与百分号手写感排布，围绕数据带标注

## 数据图表纪律

- 手绘但诚实：数值比例必须准确，折返长条的刻度连续可验
- 每图配图题与单位说明，数据没有出处不上板
- 色=类目：同一颜色全片只代表同一类目
- 禁 3D、禁投影、禁透视缩放
- 螺旋与折返是空间压缩手段，不是装饰——弧长仍与数值成正比

## 图像生成提示词修饰段

hand-drawn statistical atlas style, aged cream presentation board #E9E0CE, bold flat bars and spiral charts painted in ink and watercolor, crimson #DC143C, gold #FFD700, tan #D2B48C and deep black fills with visible hand-ruled edges, small uppercase hand-lettered captions, geometric abstraction of social data from the year 1900, slight pigment unevenness and paper aging, museum archive mood, flat gouache finish, no digital gradients, no chartjunk, no 3D effects, no photorealism

## 禁止项

- 禁止矢量完美直线与机械圆（一切带手绘微颤）
- 禁止数字渐变、投影与立体效果
- 禁止霓虹色与现代 UI 元素
- 禁止照片写实元素混贴
- 禁止数据比例失真（手绘不等于随意）
`,
    builtIn: true,
  },
  {
    id: 'ed-mission-control',
    name: '指挥舱监控暗盘',
    nameEn: 'Mission Control Dark',
    category: '信息设计',
    description: '深夜指挥舱的监控墙：近黑蓝底 #0D1117 上浮着一格格暗面板，细边框、等宽数字，绿色=正常、琥珀=告警。曲线安静滚动，只有一个焦点面板允许被点亮——不是炫技 HUD，是值班工程师真的在看的盘。',
    suitableFor: '系统监控叙事、工程遥测、算法运行状态、太空任务数据科普镜头',
    palette: {
      bg: '#0D1117',
      primary: '#E6EDF3',
      secondary: '#161B22',
      accent: ['#3FB950', '#D29922'],
    },
    fonts: { display: '思源黑体 Medium / IBM Plex Mono', body: '思源黑体 / 等宽数字' },
    mood: ['冷静', '值守', '暗夜', '系统'],
    forbidden: ['彩虹渐变与赛博霓虹堆料', '多处辉光同屏（焦点唯一）', '纯黑 #000000 背景', '倾斜透视 HUD（面板一律正交平面）', '红色滥用（红只给故障）'],
    motionDefaults: {
      energy: 'calm',
      easePersona: '值班的稳定：power2.out 缓入，曲线滚动匀速，光效 sine 呼吸',
      entranceStyle: '面板先亮边框后亮内容（ent-blur-focus）；读数用 dat-number-roll',
      transitionStyle: '失焦叠化；告警时琥珀面板轻脉冲（amb-glow-pulse）一次',
      notes: '一次只动一条曲线，其余保持低速匀速滚动；告警脉冲一屏至多一处；数据先静后动：面板落位后曲线才开始走',
    },
    mediumClaim: 'dark flat telemetry dashboard interface with monospaced readouts',
    promptKit: {
      styleSuffix:
        'dark mission-control dashboard style, near-black blue ground #0D1117 with slightly lighter panel cards #161B22 and thin #30363D borders, cool gray-white telemetry text #E6EDF3, monospaced numerals, thin line charts and status readouts glowing softly in signal green #3FB950 and warning amber #D29922, restrained single-focus highlight, quiet grid alignment, flat 2D interface finish, subtle scanline-free clarity, no rainbow gradients, no lens flare, no chartjunk, no 3D pie charts, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no rainbow gradients, no lens flare, no multiple glow focal points, no pure black background, no photorealism, no watermark',
      paletteLine:
        'Palette: void navy #0D1117, telemetry white #E6EDF3, panel dark #161B22, signal green #3FB950, warning amber #D29922',
      bannedWords: ['rainbow', 'lens flare', 'photorealistic', 'chartjunk', 'colorful'],
    },
    design: `# 视觉规范：指挥舱监控暗盘

## 风格定位

凌晨三点的指挥舱监控墙。近黑蓝的底不是纯黑——#0D1117 里透着一点冷。面板一格一格浮在上面：#161B22 的暗卡片、一像素的细边框、等宽字体的读数。绿色数字表示一切正常，琥珀色表示需要看一眼，红色几乎从不出现——因为红色意味着今晚有人睡不成。这里没有炫技的花活，稳定本身就是美学。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #0D1117 | 深空蓝黑：舱内底色，禁纯黑 | 约 55% |
| 主色 | #E6EDF3 | 遥测白：读数、标签、曲线主体 | 约 18% |
| 结构色 | #161B22 | 面板暗卡：卡片底、分区 | 约 15% |
| 强调-绿 | #3FB950 | 信号绿：正常态、上行指标 | 合计 ≤12% |
| 强调-琥珀 | #D29922 | 告警琥珀：阈值告警、待办 | 同上 |

- 边框统一 #30363D 一像素；故障红 #F85149 全片至多出现一次。
- 光的纪律：焦点面板一处微辉光，其余面板全哑光。

## 字体

- 标题：思源黑体 Medium（回退 IBM Plex Mono，机房终端气质）
- 读数与数字：等宽字体强制，小数点对齐
- 字号阶梯：48 / 28 / 20 / 14px；大读数可独占一格面板

## 构图与版式

- 网格面板矩阵：4-6 格暗卡片对齐排布，格间距统一
- 主面板占双格居左，辅助面板小而多居右（大小即优先级）
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，面板在其上收束
- 每格面板：标签在上、读数居中、迷你曲线在下的固定内秩序

## 图形与材质语言

- 遥测曲线 1.5px 细线，波形区可垫同色 8% 透明度的淡面
- 状态点：实心小圆 6px，绿/琥珀/红三态语法
- 全平涂零噪点；辉光只给焦点面板（低强度大半径）
- 阈值线用虚线横杆，越线段变琥珀

## 数据图表纪律

- 状态色语法固定：绿=健康、琥珀=告警、红=故障（红极少用）
- 一次只动一条曲线，其余曲线低速匀速滚动
- 时间轴永远从左向右，最新数据在右端
- 禁 3D、禁饼图（占比用横条与环形刻度）
- 每个读数必须带单位与刷新语义（实时/分钟级）

## 图像生成提示词修饰段

dark mission-control dashboard style, near-black blue ground #0D1117 with slightly lighter panel cards #161B22 and thin #30363D borders, cool gray-white telemetry text #E6EDF3, monospaced numerals, thin line charts and status readouts glowing softly in signal green #3FB950 and warning amber #D29922, restrained single-focus highlight, quiet grid alignment, flat 2D interface finish, subtle scanline-free clarity, no rainbow gradients, no lens flare, no chartjunk, no 3D pie charts, no photorealism

## 禁止项

- 禁止彩虹渐变与赛博霓虹堆料
- 禁止多处辉光同屏（焦点唯一）
- 禁止纯黑 #000000 背景
- 禁止倾斜透视 HUD 与曲面屏效果
- 禁止红色滥用（红只给故障且全片 ≤1 次）
`,
    builtIn: true,
  },
  {
    id: 'ed-textbook-plate',
    name: '教科书图解',
    nameEn: 'Textbook Cutaway Diagram',
    category: '信息设计',
    description: '摊开的现代理科教科书插图页：暖纸白、轮廓清晰的剖面图、编号引线指向每个部件，动脉红静脉蓝的学科用色公约，浅蓝灰平涂填充，一步一格的流程小图。友好、准确、看完就能考试。',
    suitableFor: '结构拆解、生理与机械原理、步骤流程、考点式知识讲解科普镜头',
    palette: {
      bg: '#FAF7F0',
      primary: '#33302B',
      secondary: '#B9CBD6',
      accent: ['#C23B33', '#3E6FB0'],
    },
    fonts: { display: '思源黑体 Bold / 圆润教科书黑', body: '思源黑体 / Noto Sans SC' },
    mood: ['友好', '准确', '课堂', '条理'],
    forbidden: ['无引线的悬空标注（标注必须有引线锚点）', '写实血腥与临床恐怖感', '渐变与投影堆叠', '学科用色公约违背（动脉红/静脉蓝不可互换）', '一屏超过七条引线'],
    motionDefaults: {
      energy: 'medium',
      easePersona: '课堂的节奏：power3.out 稳落，引线描画匀速（机械语义豁免）',
      entranceStyle: '主图先呈现，引线逐条描边生长（ent-draw-on），编号随线端浮现',
      transitionStyle: '整体推移翻页；步骤小图逐格点亮（cho-stagger-list）',
      notes: '一次只讲一条引线：上一条读完再画下一条；步骤编号出现与旁白同步；数据图表先静后动，一次只动一条序列',
    },
    mediumClaim: 'flat modern textbook cutaway diagram with numbered leader-line labels',
    promptKit: {
      styleSuffix:
        'modern science textbook diagram style, soft warm paper #FAF7F0, clearly outlined cross-section illustration with flat pale fills #B9CBD6, artery red #C23B33 and vein blue #3E6FB0 following textbook color conventions, numbered leader lines pointing to labeled parts, small neutral sans-serif captions, orderly step-by-step panels, dark umber ink #33302B outlines, friendly precise pedagogical clarity, flat 2D print finish, no chartjunk, no gradients, no clutter, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no clutter, no gradients, no horror or clinical gore, no photorealism, no garbled labels, no watermark',
      paletteLine:
        'Palette: textbook paper #FAF7F0, umber ink #33302B, pale diagram blue #B9CBD6, artery red #C23B33, vein blue #3E6FB0',
      bannedWords: ['cluttered', 'photorealistic', 'gradient', 'chartjunk', 'scary'],
    },
    design: `# 视觉规范：教科书图解

## 风格定位

一本印刷精良的现代理科教科书摊开的插图页。暖纸白的底、深赭墨的清晰轮廓、浅蓝灰的平涂填充；剖面图切得干净利落，编号引线一条条指向部件，图注在页边排成整齐的清单。用色守学科公约：动脉红、静脉蓝，谁也不能互换。它不炫技、不吓人、不含糊——看完这页，你就能答对这道题。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FAF7F0 | 教科书纸白：微暖 | 约 55% |
| 主色 | #33302B | 深赭墨：轮廓、文字、引线 | 约 15% |
| 结构色 | #B9CBD6 | 浅图解蓝：剖面填充、底衬 | 约 18% |
| 强调-红 | #C23B33 | 动脉红：动脉、热流、输入路径 | 合计 ≤12% |
| 强调-蓝 | #3E6FB0 | 静脉蓝：静脉、冷流、输出路径 | 同上 |

- 学科公约不可违：动脉红/静脉蓝、热红/冷蓝、输入红/输出蓝。
- 填充全平涂，同结构同色；相邻结构用明度差区分。

## 字体

- 标题：思源黑体 Bold（圆润教科书黑气质）
- 图注与标注：思源黑体（回退 Noto Sans SC），标注编号用带圈数字
- 字号阶梯：50 / 30 / 21 / 15px；图注清单行距放宽 1.7 倍

## 构图与版式

- 主图居中偏左，图注清单沿右缘或下缘对齐排列
- 引线走折线（先斜后水平），线端小圆点锚定部件
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距，图注在其上收束
- 流程题材用一步一格的小图带，编号从 1 开始

## 图形与材质语言

- 轮廓线 2-2.5px 深赭墨；内部结构线 1-1.5px
- 剖面填充平涂+细排线表示切面（教科书制图语法）
- 纸纹极轻（不透明度 3%），像铜版纸印刷
- 放大镜圆窗做局部细节图，圆窗边框与主图轮廓同色

## 数据图表纪律

- 引线编号与图注清单一一对应，禁悬空标注
- 一屏引线 ≤7 条，超出拆分成第二页
- 剖面配色遵学科公约（动脉红/静脉蓝不可互换）
- 比例失真处必须标注"示意图"；流程编号从 1 起连续
- 图表坐标从零；禁 3D 饼图与装饰立体

## 图像生成提示词修饰段

modern science textbook diagram style, soft warm paper #FAF7F0, clearly outlined cross-section illustration with flat pale fills #B9CBD6, artery red #C23B33 and vein blue #3E6FB0 following textbook color conventions, numbered leader lines pointing to labeled parts, small neutral sans-serif captions, orderly step-by-step panels, dark umber ink #33302B outlines, friendly precise pedagogical clarity, flat 2D print finish, no chartjunk, no gradients, no clutter, no photorealism

## 禁止项

- 禁止无引线的悬空标注
- 禁止写实血腥与临床恐怖气质
- 禁止渐变、投影与立体堆叠
- 禁止违背学科用色公约（动脉红/静脉蓝）
- 禁止一屏超过七条引线
`,
    builtIn: true,
  },
  {
    id: 'ed-gapminder-motion',
    name: '气泡叙事',
    nameEn: 'Living Bubble Story',
    category: '信息设计',
    description: '世界在一张散点图上呼吸：白亮纸底、细灰网格，每个气泡是一个群组——双轴指标、气泡大小是体量、高饱和颜色是分组，背景巨大的年份数字翻动。气泡沿轨迹滑行并留尾迹，"从哪来到哪去"一目了然。',
    suitableFor: '跨国比较、发展趋势、多维时间序列等需要"看见变化过程"的数据镜头',
    palette: {
      bg: '#FCFBF5',
      primary: '#33322E',
      secondary: '#C4CDD4',
      accent: ['#FF5872', '#00D5E9'],
    },
    fonts: { display: '思源黑体 Heavy / Archivo', body: '思源黑体 / Noto Sans SC' },
    mood: ['乐观', '生动', '流动', '启蒙'],
    forbidden: [
      '气泡无轨迹地瞬移（禁跳变）',
      '3D 气泡与高光球体',
      '一屏超过四组分类色',
      '深底配色（这是明亮的白纸世界）',
      '图例框代替直接标注',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '时间的流速：时间轴线性驱动，气泡位移沿插值轨迹连续滑行，标注 power2.out',
      entranceStyle: '坐标舞台先落定，分组气泡一组一组慢揭示，边命名边上色',
      transitionStyle: '缩放穿越（聚焦单个气泡）与整体推移；大时间跨度用年份数字翻动',
      notes: '数据先静后动：坐标舞台落定后气泡才开始滑行；数值变化必须可追踪，禁跳变——气泡沿插值轨迹连续滑行并保留渐淡尾迹；一次只解说一组；暂停时刻全场静止让观众读图；背景年份数字与时间轴严格同源',
    },
    mediumClaim: 'animated statistical bubble chart poster in flat saturated vector on bright paper',
    promptKit: {
      styleSuffix:
        'animated bubble chart storytelling style, bright paper white #FCFBF5, large translucent circles in saturated categorical colors, coral red #FF5872 and cyan #00D5E9 group hues, thin gray grid with clear axis labels, motion trails tracing each bubble path, oversized year counter in the background, direct leader-line labels, clean flat vector look, joyful statistical documentary feel, no chartjunk, no 3D effects, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no glossy sphere highlights, no muddy desaturated colors, no gradients on bubbles, no drop shadows, no cluttered legend boxes, no dark background, no text, no watermark',
      paletteLine:
        'Palette: bright paper white #FCFBF5, near-black ink #33322E, mist blue-gray #C4CDD4, coral red #FF5872, lake cyan #00D5E9',
      bannedWords: ['chartjunk', '3D render', 'muddy', 'gloomy', 'photorealistic'],
    },
    design: `# 视觉规范：气泡叙事

## 风格定位

让世界在一张散点图上呼吸。白亮的纸底、退居幕后的细灰网格，每个气泡是一个国家或群组：横轴纵轴各管一个指标、气泡大小是体量、高饱和的颜色是分组。时间驱动一切——气泡沿插值轨迹滑行，身后拖着渐淡的尾迹，背景里巨大的年份数字随时间轴翻动。这是数据镜头里最有生命力的图表语法：观众不是看结果，是看见变化本身。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #FCFBF5 | 亮纸白：全画舞台 | 约 65% |
| 主色 | #33322E | 近黑：轴、标注、标题 | 约 12% |
| 结构色 | #C4CDD4 | 雾蓝灰：网格、背景年份数字 | 约 12% |
| 强调-红 | #FF5872 | 珊瑚红：分组 A / 焦点气泡 | 合计 ≤15% |
| 强调-青 | #00D5E9 | 湖青：分组 B | 同上 |

- 分类色高饱和但数量有纪律：一屏 ≤4 组，超出合并为"其他"用雾灰。
- 气泡半透明 75-85%，重叠区域依然可读。

## 字体

- 标题：思源黑体 Heavy（回退 Archivo），有讲台上的音量
- 正文与标注：思源黑体（回退 Noto Sans SC）；轴刻度等宽数字
- 字号阶梯：56 / 34 / 22 / 16px；背景年份数字可放大至 200px+，用结构色 12-18% 不透明度

## 构图与版式

- 全幅坐标舞台：图表本身就是场景，不加装饰边框
- 焦点气泡用引线+名字直接标注，引线颜色与气泡同色
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距；横轴刻度与来源行收在安全区上方

## 图形与材质语言

- 扁平矢量圆，无高光球体、无 3D；描边 0 或 1px 同色深一档
- 轨迹尾迹：同色 20-40% 不透明度的渐淡圆点串
- 网格细灰十字线退居气泡之后；年份数字压底不压数据
- 干净平光，禁纸纹与做旧（这是屏幕上的白纸世界）

## 数据图表纪律

- 轴线：轴标题必须带单位；使用对数刻度等比例变换时必须在轴标题注明
- 网格：细灰十字网格，明度贴近背景，永远在数据之下
- 标注：慢揭示——一次介绍一组，边命名边上色；只有焦点气泡拥有名字标签
- 来源行：图下"来源：×××（年份区间）"常驻，时间跨度必须交代
- 数值变化必须可追踪，禁跳变：气泡沿插值轨迹连续滑行，尾迹保留"来路"

## 图像生成提示词修饰段

animated bubble chart storytelling style, bright paper white #FCFBF5, large translucent circles in saturated categorical colors, coral red #FF5872 and cyan #00D5E9 group hues, thin gray grid with clear axis labels, motion trails tracing each bubble path, oversized year counter in the background, direct leader-line labels, clean flat vector look, joyful statistical documentary feel, no chartjunk, no 3D effects, no photorealism

## 禁止项

- 禁止气泡无轨迹地瞬移（禁跳变）
- 禁止 3D 气泡与高光球体
- 禁止一屏超过四组分类色
- 禁止深底配色（这是明亮的白纸世界）
- 禁止图例框代替直接标注
`,
    builtIn: true,
  },
  {
    id: 'ed-terminal-amber',
    name: '终端荧光',
    nameEn: 'Terminal Phosphor Data',
    category: '信息设计',
    description: '深夜交易室的黑底琥珀屏：近黑屏底 #0B0E0C、琥珀 #FFB000 等宽数字，荧光绿涨、警示红跌，磷光微晕与极轻扫描线。行情格、微型走势线、滚动的最新值——每个数字都像正在被刷新。',
    suitableFor: '实时行情、监控面板、高频数据流等强调"正在发生"的数据镜头',
    palette: {
      bg: '#0B0E0C',
      primary: '#FFB000',
      secondary: '#1F2A24',
      accent: ['#3DFF8C', '#FF5040'],
    },
    fonts: { display: '思源黑体 Medium / IBM Plex Mono', body: 'IBM Plex Mono / 思源黑体' },
    mood: ['实时', '专注', '荧光', '硬核'],
    forbidden: [
      '日光模式与浅色底',
      '圆角玻璃拟物卡片（终端世界是细线分割的）',
      '琥珀/绿/红之外的第四荧光色',
      '3D 图表与透视仪表盘',
      '数值一帧跳变刷新（变化必须可追踪）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '刷新的节拍：expo.out 快落位，数字滚动阶梯化，无弹跳',
      entranceStyle: '面板分割线先亮，行情格逐行点亮，主图曲线从右端生长',
      transitionStyle: '硬切（屏幕切页语义）与面板重排；禁叠化拖泥',
      notes: '数据先静后动：面板框架静置后数字才开始滚动；数值变化必须可追踪，禁跳变——数字用滚动过渡、曲线右端生长；闪烁只作新值提醒（≤2 次）不替代过渡；同屏滚动数字 ≤3 处',
    },
    mediumClaim: 'glowing amber data terminal screen with monospaced market charts on near-black glass',
    promptKit: {
      styleSuffix:
        'financial data terminal style, near-black screen #0B0E0C, glowing amber #FFB000 monospaced figures and axis labels, fluorescent green #3DFF8C rising series and red #FF5040 falling markers, dense grid of tickers and thin line charts, subtle scanlines and phosphor glow, dark dashboard panels with thin dividers, real-time market feel, flat 2D screen graphics, no 3D pie charts, no photorealism',
      negativePrompt:
        'no chartjunk, no 3D pie charts, no daylight interface, no pastel colors, no rounded glossy UI cards, no rainbow gradients, no photorealism, no lens flare, no text, no watermark',
      paletteLine:
        'Palette: near-black screen #0B0E0C, phosphor amber #FFB000, dark panel green-gray #1F2A24, fluorescent green #3DFF8C, alert red #FF5040',
      bannedWords: ['chartjunk', 'pastel', 'daylight', 'photorealistic', 'glossy'],
    },
    design: `# 视觉规范：终端荧光

## 风格定位

深夜交易室里一块黑底琥珀屏。近黑的屏底（禁纯黑）、琥珀色等宽数字是基底语言，荧光绿标上涨、警示红标下跌，字符边缘带一圈低强度磷光晕。信息密度就是气质：行情格阵列、微型走势线、右端不断生长的主图曲线。实时感的来源不是特效，而是"每个数字都像正在被刷新"的秩序。

## 色彩系统

| 角色 | 色值 | 用途 | 面积比 |
|---|---|---|---|
| 背景 | #0B0E0C | 屏黑：近黑微绿，禁纯黑 | 约 60% |
| 主色 | #FFB000 | 磷光琥珀：基底文字、轴标签 | 约 25% |
| 结构色 | #1F2A24 | 面板暗绿灰：分割、底格 | 约 10% |
| 强调-绿 | #3DFF8C | 荧光绿：上涨、正向、确认 | ≤10% |
| 强调-红 | #FF5040 | 警示红：下跌、告警 | ≤5% |

- 语义色纪律：绿=涨、红=跌，不得互换；琥珀承担一切中性信息。
- 荧光只做字符与线的微晕（1-2px），禁大面积辉光。

## 字体

- 标题：思源黑体 Medium（英文与数字一律 IBM Plex Mono）
- 正文与读数：IBM Plex Mono 等宽——数字列对齐是版式的生命线
- 字号阶梯：48 / 30 / 20 / 14px；小字全大写、字距略松

## 构图与版式

- 仪表盘网格：细分割线切出面板，主图占约 2/3，侧栏行情列表纵排
- 最新值用高亮块钉在曲线右端；行情格按列对齐
- 字幕安全区：底部 12% 高度留空，两侧留 5% 边距；终端状态栏（含来源与时间戳）收在安全区上方

## 图形与材质语言

- 数据线 1.5px 荧光线；柱与深度图用半透明荧光填充（≤30%）
- 扫描线常驻（不透明度约 3%），四角极轻 CRT 暗角
- 分割线 1px 结构色；禁圆角卡片与玻璃拟物
- 一切图形是"屏幕上画出的字符与线"，平面无透视

## 数据图表纪律

- 轴线：时间轴在下、数值轴在右（行情惯例），刻度一律等宽字体
- 网格：暗一档的点状或虚线网格，禁亮色实线网格
- 标注：涨跌用颜色+箭头双编码（色盲兜底）；最新值高亮块唯一
- 来源行：状态栏必须保留"来源：×××＋时间戳"——实时数据必须可溯源
- 数值变化必须可追踪，禁跳变：数字滚动、曲线右端生长，闪烁只提醒不替代过渡

## 图像生成提示词修饰段

financial data terminal style, near-black screen #0B0E0C, glowing amber #FFB000 monospaced figures and axis labels, fluorescent green #3DFF8C rising series and red #FF5040 falling markers, dense grid of tickers and thin line charts, subtle scanlines and phosphor glow, dark dashboard panels with thin dividers, real-time market feel, flat 2D screen graphics, no 3D pie charts, no photorealism

## 禁止项

- 禁止日光模式与浅色底
- 禁止圆角玻璃拟物卡片
- 禁止琥珀/绿/红之外的第四荧光色
- 禁止 3D 图表与透视仪表盘
- 禁止数值一帧跳变刷新（变化必须可追踪）
`,
    builtIn: true,
  },
]
