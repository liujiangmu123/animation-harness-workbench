import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 H：惊艳网站与数字产品美学 10 式（web- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集H-网站美学.md
// promptKit.styleSuffix 逐字取自报告第 10 字段（仅剥离 markdown 反引号），为锁定区禁止同义改写；
// design 为 12 章 DESIGN.md：来源考证（含原始网站 URL）进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格库写入代理填充；聚合接线由主线完成。

export const WEB_AESTHETICS_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'web-aurora-dark-saas',
    name: '极夜辉光产品页',
    nameEn: 'Aurora Glow Dark SaaS',
    category: '网站美学',
    description:
      '深夜里一块被月光照亮的精密仪器：近黑画布上一团靛紫极光缓缓呼吸，托着一片悬浮的产品界面。无彩灰阶做全部骨架，层级靠白色透明度发丝线而非色相，全站唯一彩色是靛紫系——冷、精密、克制的工程师高级感。',
    suitableFor: '软件工程与开发者工具、AI 产品原理、效率系统与方法论、深夜话题（睡眠/天文）、需要高级科技感开场的镜头',
    palette: {
      bg: '#08090a',
      primary: '#f7f8f8',
      secondary: '#191a1b',
      accent: ['#5e6ad2', '#7170ff'],
    },
    fonts: { display: 'Inter / 思源黑体 Medium（精密工程无衬线）', body: '思源黑体 Light / Inter' },
    mood: ['精密', '克制', '深夜', '工程师高级感'],
    forbidden: [
      '禁止第二个彩色强调（靛紫系唯一）',
      '禁止极光盖过 UI（光只能当背景垫）',
      '禁止粗描边与实心投影（层级只靠发丝线与明度）',
      '禁止把近黑底做成纯黑 #000000（会丢掉蓝灰空气感）',
      '禁止高饱和满屏渐变',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '精密仪器派：power2.out 缓入缓出，位移小而准，辉光以极慢周期呼吸，落位零过冲',
      entranceStyle: '模糊聚焦（ent-blur-focus）如镜头对上焦点 + 上浮入场（ent-rise），面板自极光中缓缓浮起',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）+ 沉黑过场（trn-dip-black）章节卡，全程无硬切噪音',
      notes:
        '极光背景用 amb-glow-pulse 极慢呼吸、amb-breathing 微幅起伏；靛紫 CTA 与关键词用 emp-accent-pulse 单色脉冲；镜头只许 cam-push-in 缓慢推近悬浮面板，禁一切急促运动',
    },
    mediumClaim: 'crisp vector UI rendering with emissive aurora bloom, dark-first premium product-site aesthetic',
    texture: {
      heroTexture: '发丝级半透明白描边与细点阵底纹构成的精密 UI 面',
      secondary: ['UI 背后大半径高斯模糊的紫青极光光斑', '辉光上的细腻胶片噪点'],
      grainLevel: 1,
      grainPromptWord: 'subtle film grain over the glow',
      edgeQuality: '1px 发丝线与锐利矢量边缘，面板圆角 8-12px',
      agingLevel: 'none（永远是崭新的精密仪器）',
    },
    lighting: {
      model: '自发光 UI + 背景极光作唯一环境光（emissive UI glow, single ambient aurora light source）',
      shadow: '无实体投影；面板上缘 1px 内侧高光模拟月光顶光，画面四角轻渐晕',
      gradeName: 'midnight-aurora-precision',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'dark-first product landing hero, near-black #08090a canvas with a soft aurora glow of indigo #5e6ad2 and violet #7170ff blooming behind a floating UI panel, hairline translucent white borders tracing cards, luminous pale gray #f7f8f8 sans-serif headline with subtle vertical gradient fade, faint dot-grid texture, thin luminous keylines, one restrained accent color only, precision engineering mood, cinematic vignette, subtle film grain over the glow, generous negative space, premium developer-tool aesthetic, crisp vector rendering',
      negativePrompt:
        'no bright daylight background, no multiple accent colors, no thick borders, no glassy skeuomorphic panels, no neon cyberpunk clutter, no data dashboards with status lights, no photorealistic scenes, no gradients covering the whole frame, no text, no watermark',
      paletteLine:
        'Palette: near-black #08090a, panel graphite #191a1b, hairline gray #34343a, moonlight white #f7f8f8, brand indigo #5e6ad2, interactive violet #7170ff',
      bannedWords: ['daylight', 'neon', 'thick borders', 'skeuomorphic', 'dashboard', 'pure black'],
    },
    rendering: {
      cssVars: {
        '--bg': '#08090a',
        '--primary': '#f7f8f8',
        '--secondary': '#191a1b',
        '--accent': '#5e6ad2',
        '--accent-2': '#7170ff',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0.25,
    },
    design: `# DESIGN：极夜辉光产品页（web-aurora-dark-saas）v1.0

## 一、风格宣言

- 第一眼感觉：深夜里一块被月光照亮的精密仪器——近黑画布上一团靛紫极光缓缓呼吸，托着一片悬浮的产品界面。
- 来源考证：Linear（https://linear.app ，2019 年创立，联合创始人兼首席设计师 Karri Saarinen 确立「暗色优先」的营销站语法：近黑 #08090a 画布、半透明白发丝边框、全站唯一靛紫强调 #5e6ad2）。2022 年前后被开发者工具行业整体效仿，业内称 the Linear Look（考证文：https://frontend.horse/articles/the-linear-look/ ），扩散代表站 https://www.raycast.com 与 https://resend.com 。色值取自官网源码与第三方设计系统逆向。
- 一句话 DNA：极光辉光 + 发丝线 + 渐变文字 + 悬浮产品面板的暗色营销英雄区四件套。
- 温度与性格：冷｜精密、克制、工程师的高级感。
- 适用：软件工程与开发者工具、AI 产品原理、效率方法论、深夜话题；不适用：温暖手作、儿童向、乡土纪实题材。

## 二、复刻钥匙

1. 近黑 #08090a + 白 5%-8% 发丝线的无彩骨架——层级靠透明度而非色相。
2. 紫-青极光辉光永远在 UI 背后呼吸，光只能当背景垫。
3. 唯一靛紫强调 + 自上而下亮-暗渐变遮罩标题。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #08090a | near-black | 近黑画布 |
| 主色 | #f7f8f8 | moonlight white | 月光文字 |
| 次色 | #191a1b | panel graphite | 浮升面板 |
| 强调一 | #5e6ad2 | brand indigo | 靛紫品牌与 CTA |
| 强调二 | #7170ff | interactive violet | 交互紫辉光 |

- 规律：无彩灰阶做全部骨架（描边灰 #34343a 走发丝线）；全站唯一彩色是靛紫系，只出现在 CTA、辉光与渐变文字；极光是紫-青的大半径高斯模糊光斑，永远躲在 UI 背后。

## 四、光线模型

- 模型：自发光 UI + 背景极光当唯一环境光；面板上缘一条 1px 内侧高光模拟「月光顶光」；画面四角轻渐晕。
- 英文描述词：emissive UI glow, single ambient aurora light source, top-edge inner highlight, cinematic vignette。
- 调色名：midnight-aurora-precision。

## 五、质感与年代伪影

- 辉光 2 档（soft aurora bloom behind panels）、噪点 1 档（subtle film grain on glow）、玻璃 0-1 档（faint panel translucency）。
- 边缘品质：1px 半透明白发丝线与锐利矢量边缘，面板圆角 8-12px；做旧等级：无——永远是崭新的精密仪器。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9 横幅英雄区；产品截图以 3/4 微透视悬浮在极光之上。
- 铁律：居中单列英雄区；超大标题 + 一句副标 + 一枚按钮的三段式；大量近黑负空间，信息密度前松后紧。
- 细点阵/细网格底纹提供秩序感，永不喧宾夺主。

## 七、图形与材质语言

- 1px 半透明白发丝线勾卡片与分栏；圆角 8-12px 悬浮面板；标题常带自上而下的亮-暗渐变遮罩。
- 材质隐喻：黑曜石桌面上的精密光学仪器——冷金属、暗玻璃、月光。

## 八、媒介宣称

- mediumClaim：crisp vector UI rendering with emissive aurora bloom, dark-first premium product-site aesthetic。
- 表面处理：哑光近黑面 + 自发光元素，禁塑料高光与写实反射。

## 九、字体图文

- 标题：Inter / 思源黑体 Medium（精密工程无衬线）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；标题渐变遮罩由渲染层实现。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "dark-first product landing hero, near-black #08090a canvas with a soft aurora glow of indigo #5e6ad2 and violet #7170ff blooming behind a floating UI panel, hairline translucent white borders tracing cards, luminous pale gray #f7f8f8 sans-serif headline with subtle vertical gradient fade, faint dot-grid texture, thin luminous keylines, one restrained accent color only, precision engineering mood, cinematic vignette, subtle film grain over the glow, generous negative space, premium developer-tool aesthetic, crisp vector rendering"
- 负面短语："no bright daylight background, no multiple accent colors, no thick borders, no glassy skeuomorphic panels, no neon cyberpunk clutter, no data dashboards with status lights, no photorealistic scenes, no gradients covering the whole frame, no text, no watermark"
- 色板行："Palette: near-black #08090a, panel graphite #191a1b, hairline gray #34343a, moonlight white #f7f8f8, brand indigo #5e6ad2, interactive violet #7170ff"
- 冲突禁词：daylight / neon / thick borders / skeuomorphic / dashboard / pure black。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：精密仪器派——power2.out 缓入缓出，位移小而准，零过冲。
- 入场：ent-blur-focus 对焦亮相、ent-rise 自极光中缓缓上浮；转场：trn-defocus-dissolve 散焦叠化、trn-dip-black 沉黑章节卡。
- 氛围：amb-glow-pulse 极光极慢呼吸、amb-breathing 微幅起伏；强调：emp-accent-pulse 靛紫单色脉冲；镜头只许 cam-push-in 缓慢推近。
- 禁忌：急促弹跳、多光源乱闪、大幅甩镜。

## 十二、禁止项与验收清单

- 禁止第二个彩色强调；禁止极光盖过 UI；禁止粗描边与实心投影；禁止纯黑 #000000 底；禁止高饱和满屏渐变。
- [ ] 1. 吸管抽查背景为 #08090a 蓝灰近黑而非纯黑。
- [ ] 2. 全图唯一彩色为靛紫系，只出现在 CTA/辉光/渐变文字。
- [ ] 3. 卡片边框为 1px 半透明白发丝线，无粗描边。
- [ ] 4. 极光光斑在 UI 背后，未压过任何前景元素。
- [ ] 5. 并排缩略图与已验收帧同属一台「深夜精密仪器」。
`,
    builtIn: true,
  },
  {
    id: 'web-skewed-mesh-gradient',
    name: '斜切绸光渐变',
    nameEn: 'Skewed Mesh Gradient',
    category: '网站美学',
    description:
      '一匹被风吹动的彩色绸缎斜裁在雪白的工程文档页顶上——艳丽却一丝不苟。四色噪声渐变只活在页首 -12° 斜带里，其下是净白页面与藏蓝墨字的工程排印；中性偏暖，乐观、聪明、金融科技的明亮理性。',
    suitableFor: '金融与支付原理、API 与互联网基础设施、经济学图解、色彩与流体科学、严肃但乐观的技术话题',
    palette: {
      bg: '#f6f9fc',
      primary: '#0a2540',
      secondary: '#6ec3f4',
      accent: ['#3a3aff', '#ff61ab'],
    },
    fonts: { display: '思源黑体 Bold（明亮工程无衬线大标题）', body: '思源黑体 Regular / Inter' },
    mood: ['乐观', '聪明', '明亮理性', '金融科技'],
    forbidden: [
      '禁止渐变漫过全页（斜带以下必须回到净白）',
      '禁止取消 -12° 斜切（水平分界即失去身份证）',
      '禁止色带出现硬边断层（必须绸缎般连续）',
      '禁止在正文区使用彩色大色块（藏蓝墨字+白是正文军规）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '绸缎工程派：power2.inOut 平滑顺畅，渐变永远连续流动，UI 落位干脆利索',
      entranceStyle: '遮罩揭示（ent-mask-reveal）沿 -12° 斜线扫开绸光带 + 方向滑入（ent-slide-fade）卡片依次落位',
      transitionStyle: '斜向遮罩擦除（trn-wipe-mask）沿斜切角换幕 + 整屏推移（trn-push），斜线是唯一非正交运动方向',
      notes:
        '渐变带用 amb-float-drift 缓慢流动如绸缎不停歇；卡片群 cho-stagger-list 等距错峰入场；关键数据 emp-highlight-sweep 高光扫过；图表走 dat-line-draw 描线生长',
    },
    mediumClaim: 'clean flat web rendering with a silky WebGL mesh-gradient band, bright engineering documentation aesthetic',
    texture: {
      heroTexture: '噪声场驱动、绸缎般连续互渗的四色网格渐变带',
      secondary: ['净白页面的平面卡片与 8-16px 柔投影', '细线框 UI 元素与无描边插画点缀'],
      grainLevel: 0,
      grainPromptWord: '',
      edgeQuality: '-12° 精确斜切直线下缘；页面主体直角网格与圆角 6-8px 卡片',
      agingLevel: 'none',
    },
    lighting: {
      model: '渐变带自体发光如天光，页面主体是均匀无影的文档照明（self-luminous gradient band, even documentation lighting）',
      shadow: '卡片浮起靠 8-16px 柔投影（soft diffused card shadows）',
      gradeName: 'fintech-silk-bright',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'bright engineering landing page, a diagonal band of flowing mesh gradient skewed at -12 degrees across the top, luminous sky blue #6ec3f4, electric indigo #3a3aff, hot pink #ff61ab and coral red #e63946 blending like silk under gentle noise, clean white #f6f9fc page below with deep navy #0a2540 typography, crisp UI cards with soft shadows, optimistic fintech clarity, smooth airbrushed color transitions, precise grid alignment, generous whitespace, modern developer documentation aesthetic',
      negativePrompt:
        'no dark background, no full-page gradient flood, no hard color banding, no neon glow, no grunge texture, no skeuomorphic 3D buttons, no photography, no chaotic layout, no more than four gradient colors, no text, no watermark',
      paletteLine:
        'Palette: cloud white #f6f9fc, deep navy #0a2540, sky blue #6ec3f4, electric indigo #3a3aff, hot pink #ff61ab, coral red #e63946',
      bannedWords: ['dark background', 'neon', 'grunge', 'color banding', 'photography', 'skeuomorphic'],
    },
    rendering: {
      cssVars: {
        '--bg': '#f6f9fc',
        '--primary': '#0a2540',
        '--secondary': '#6ec3f4',
        '--accent': '#3a3aff',
        '--accent-2': '#ff61ab',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：斜切绸光渐变（web-skewed-mesh-gradient）v1.0

## 一、风格宣言

- 第一眼感觉：一匹被风吹动的彩色绸缎斜裁在雪白的工程文档页顶上——艳丽却一丝不苟。
- 来源考证：Stripe（https://stripe.com ，2016 年改版起首页顶部使用 WebGL 动态网格渐变：自研 minigl 微型引擎 + simplex 噪声顶点变形，画布容器 skewY(-12deg) 裁出标志性斜边）。社区逆向教程 https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/ 与复刻仓库 https://github.com/exzenter/gradient-stripe 完整还原了实现与原始四色（#6ec3f4 / #3a3aff / #ff61ab / #e63946，直接取自官网 CSS 变量）。
- 一句话 DNA：流动噪声渐变带 + 精确 -12° 斜切 + 净白工程文档页的三位一体，渐变是被几何驯服的。
- 温度与性格：中性偏暖｜乐观、聪明、金融科技的明亮理性。
- 适用：金融与支付原理、API 与基础设施、经济学图解、流体科学；不适用：暗黑情绪、复古做旧、混乱涂鸦题材。

## 二、复刻钥匙

1. 四色噪声绸光只占页首斜带，彩色与无彩的面积比约 1:3。
2. -12° 斜切直线下缘——全页唯一的非正交元素。
3. 净白 #f6f9fc + 藏蓝 #0a2540 的工程排印做压舱物。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #f6f9fc | cloud white | 云白页底 |
| 主色 | #0a2540 | deep navy | 藏蓝墨字 |
| 次色 | #6ec3f4 | sky blue | 天青渐变起点 |
| 强调一 | #3a3aff | electric indigo | 电靛蓝渐变 |
| 强调二 | #ff61ab | hot pink | 品红粉渐变 |

- 规律：四色（含珊瑚红 #e63946）只活在页首斜带里，以噪声场驱动的 screen/multiply 混合互相渗透；斜带以下是大面积净白与藏蓝正文；渐变永远从左上流向右下。

## 四、光线模型

- 模型：渐变带自体发光如天光；页面主体是均匀无影的文档照明；卡片浮起靠柔投影。
- 英文描述词：self-luminous gradient band, even documentation lighting, soft diffused card shadows。
- 调色名：fintech-silk-bright。

## 五、质感与年代伪影

- 绸光渐变 3 档（flowing silk-like mesh gradient）、颗粒 0-1 档、投影 1 档（soft card shadows）。
- 边缘品质：-12° 精确斜切直线下缘，主体直角网格与圆角 6-8px 卡片；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9 横幅；页首 40% 给斜切渐变带 + 白色大标题。
- 铁律：斜带以下净白区域排双栏卡片与代码块；斜线是全页唯一的非正交元素；渐变从左上流向右下。
- 留白：大面积净白呼吸，精确网格对齐。

## 七、图形与材质语言

- 渐变带下缘是精确直线斜切；细线框 UI 元素；无描边插画偶尔点缀。
- 材质隐喻：一匹绸缎盖在瓷白文档纸上——流体与几何、艳丽与理性的对位。

## 八、媒介宣称

- mediumClaim：clean flat web rendering with a silky WebGL mesh-gradient band, bright engineering documentation aesthetic。
- 表面处理：平面纯净页面 + airbrushed 连续色彩过渡，禁颗粒做旧。

## 九、字体图文

- 标题：思源黑体 Bold（明亮工程无衬线）；正文：思源黑体 Regular / Inter。
- 图内文字政策：图像生成默认 no text；白色大标题压渐变带由渲染层排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "bright engineering landing page, a diagonal band of flowing mesh gradient skewed at -12 degrees across the top, luminous sky blue #6ec3f4, electric indigo #3a3aff, hot pink #ff61ab and coral red #e63946 blending like silk under gentle noise, clean white #f6f9fc page below with deep navy #0a2540 typography, crisp UI cards with soft shadows, optimistic fintech clarity, smooth airbrushed color transitions, precise grid alignment, generous whitespace, modern developer documentation aesthetic"
- 负面短语："no dark background, no full-page gradient flood, no hard color banding, no neon glow, no grunge texture, no skeuomorphic 3D buttons, no photography, no chaotic layout, no more than four gradient colors, no text, no watermark"
- 色板行："Palette: cloud white #f6f9fc, deep navy #0a2540, sky blue #6ec3f4, electric indigo #3a3aff, hot pink #ff61ab, coral red #e63946"
- 冲突禁词：dark background / neon / grunge / color banding / photography / skeuomorphic。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：绸缎工程派——power2.inOut 平滑顺畅，UI 落位干脆利索。
- 入场：ent-mask-reveal 沿 -12° 斜线扫开绸光带、ent-slide-fade 卡片依次落位；转场：trn-wipe-mask 斜向遮罩擦除、trn-push 整屏推移。
- 氛围与数据：amb-float-drift 渐变缓慢流动不停歇；cho-stagger-list 卡片群错峰；emp-highlight-sweep 高光扫过关键数据；dat-line-draw 图表描线生长。
- 禁忌：渐变骤停、硬边闪切色带、正文区彩色噪声运动。

## 十二、禁止项与验收清单

- 禁止渐变漫过全页；禁止取消 -12° 斜切；禁止色带硬边断层；禁止正文区彩色大色块。
- [ ] 1. 渐变带下缘为精确 -12° 直线斜切。
- [ ] 2. 斜带以下吸管抽查为净白 #f6f9fc 与藏蓝 #0a2540。
- [ ] 3. 渐变四色绸缎般连续互渗，无硬边断层。
- [ ] 4. 卡片浮起靠 8-16px 柔投影，无描边硬影。
- [ ] 5. 并排缩略图与已验收帧同属一页「盖着绸缎的工程文档」。
`,
    builtIn: true,
  },
  {
    id: 'web-bento-launch-grid',
    name: '便当发布格栅',
    nameEn: 'Bento Launch Grid',
    category: '网站美学',
    description:
      '一板精心装配的日式便当——黑丝绒上每格一道菜：一颗巨型数字、一枚悬浮芯片、一句短语，两秒读完一场发布会。面积即层级、一格一事，彩色只活在数字与图标内部；冷、权威、发布会之夜的仪式感。',
    suitableFor: '知识点总结页与章节回顾、产品/技术参数对比、一集内容的开场目录或结尾要点、科技史里程碑盘点',
    palette: {
      bg: '#080808',
      primary: '#f5f5f7',
      secondary: '#1d1d1f',
      accent: ['#2997ff', '#bf5af2'],
    },
    fonts: { display: '苹方 / 思源黑体 Heavy（发布会级巨型数字）', body: '苹方 / 思源黑体 Light' },
    mood: ['权威', '克制', '仪式感', '发布会之夜'],
    forbidden: [
      '禁止格块等大均分（面积差就是层级，均分即失语）',
      '禁止一格塞两个信息点（一格一事是编辑纪律）',
      '禁止彩色溢出到格块底色（渐变只许在数字/图标内部）',
      '禁止白底化（黑丝绒是仪式感来源）',
      '禁止超过 9 格（拥挤即崩坏）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '发布会剪辑师派：power3.out 快起稳落，格块落位精准利落，数字滚动带权威感',
      entranceStyle: '格块弹入（ent-pop-scale）微缩放亮相 + 格栅 cho-stagger-cascade 对角线波次点亮、cho-hero-first 主角格先亮',
      transitionStyle: '硬切换幕（trn-hard-cut）如 Keynote 翻页 + 穿格推进（trn-zoom-through）钻入主格放大细节',
      notes:
        '巨型规格数字用 emp-count-up / dat-number-roll 滚动到位后以 emp-moving-hold 微幅保持不僵死；镜头 cam-push-in 推近格内产品特写；禁格块乱飞与弹性过冲',
    },
    mediumClaim: 'keynote-grade dark bento grid, glossy studio product photography with emissive typography, clean flat digital rendering',
    texture: {
      heroTexture: '哑光石墨格块面 + 格内亮泽棚拍产品微距',
      secondary: ['渐变只活在数字与图标内部', '纯黑缝隙分隔的平面格栅'],
      grainLevel: 0,
      grainPromptWord: '',
      edgeQuality: '圆角 16-24px 无描边格块，格间 8-12px 纯黑缝隙',
      agingLevel: 'none',
    },
    lighting: {
      model: '格内产品三点棚光 + 黑底吸光，文字与数字自发光（studio-lit product shots on light-absorbing black, emissive typography）',
      shadow: '无全局光源、无投影——格块是平面的',
      gradeName: 'keynote-black-velvet',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'premium product launch bento grid on a pure black #080808 canvas, asymmetric rounded rectangles in graphite #1d1d1f separated by thin dark gutters, each tile holding exactly one feature with a giant spec numeral or a floating product macro shot, pearl white #f5f5f7 typography, restrained gradient accents of azure #2997ff and violet #bf5af2 living only inside numerals and icons, area-based hierarchy with one dominant hero tile, glossy studio-lit photography, keynote presentation polish, dark minimal luxury mood, clean flat rendering',
      negativePrompt:
        'no white background, no visible borders or outlines on tiles, no more than nine tiles, no full-bleed gradient background, no clutter inside tiles, no hand-drawn elements, no grunge texture, no neon glow floods, no equal-sized uniform grid, no watermark',
      paletteLine:
        'Palette: pure black #080808, graphite tile #1d1d1f, pearl white #f5f5f7, azure #2997ff, gradient violet #bf5af2, gradient rose #ff375f',
      bannedWords: ['white background', 'visible borders', 'clutter', 'hand-drawn', 'grunge', 'uniform grid'],
    },
    rendering: {
      cssVars: {
        '--bg': '#080808',
        '--primary': '#f5f5f7',
        '--secondary': '#1d1d1f',
        '--accent': '#2997ff',
        '--accent-2': '#bf5af2',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：便当发布格栅（web-bento-launch-grid）v1.0

## 一、风格宣言

- 第一眼感觉：一板精心装配的日式便当——黑丝绒上每格一道「菜」：一颗巨型数字、一枚悬浮芯片、一句短语，两秒读完一场发布会。
- 来源考证：Apple（https://www.apple.com ，2022 年 9 月发布会起在 Keynote 与产品页大规模使用内部代号 bento 的总结格栅，WWDC23/24 延续并扩散为行业范式）。存档与拆解：https://www.deck.gallery/blog/apple-bento-grid-breakdown/ （黑底 #080808、6-9 格、面积即层级的编辑纪律）、https://thatvirtualboy.com/wwdc24-bentos/ （WWDC24 全套 bento 图存档）。#1d1d1f / #f5f5f7 / #2997ff 为官网标准深空灰/珍珠白/系统蓝。
- 一句话 DNA：黑丝绒便当盒——无描边格栅、面积即层级、一格一事、渐变只活在数字里。
- 温度与性格：冷｜权威、克制、发布会之夜的仪式感。
- 适用：知识点总结、参数对比、章节目录与结尾要点、里程碑盘点；不适用：叙事长文、温暖手作、复古做旧题材。

## 二、复刻钥匙

1. 纯黑底 #080808 + 石墨格 #1d1d1f + 深色缝隙的「便当盒」结构，无描边。
2. 面积即层级、一格一事——最大格是唯一主角。
3. 巨型渐变数字与浮空产品特写做格内主角，彩色永不溢出到格块底色。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #080808 | pure black | 纯黑画布 |
| 主色 | #f5f5f7 | pearl white | 珍珠白文字 |
| 次色 | #1d1d1f | graphite | 石墨格块 |
| 强调一 | #2997ff | azure | 湛蓝强调 |
| 强调二 | #bf5af2 | gradient violet | 紫渐变 |

- 规律：格块靠深灰缝隙分离而非描边；彩色（含桃红渐变 #ff375f）只允许活在数字渐变、图标与产品照内部；一板 6-9 格，最大格是唯一主角。

## 四、光线模型

- 模型：格内产品用三点棚光 + 黑底吸光；文字与数字自发光；无全局光源、无投影。
- 英文描述词：studio-lit product shots on light-absorbing black, emissive typography, flat tile surfaces。
- 调色名：keynote-black-velvet。

## 五、质感与年代伪影

- 产品摄影 2 档（glossy studio product macro）、渐变 1 档（仅数字/图标内部）、颗粒 0 档。
- 边缘品质：圆角 16-24px 无描边格块，格间 8-12px 纯黑缝隙；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9 满幅格栅，四边留窄黑边。
- 铁律：面积分级 = 信息优先级，一眼先读最大格；每格严格「一图一短语一数字」；文字置格内左上或居中，永不跨格。
- 一板 6-9 格，超过 9 格即崩坏。

## 七、图形与材质语言

- 不对称圆角矩形格；巨型无衬线数字占格高 60%+；产品特写以浮空姿态出现在格内。
- 材质隐喻：黑丝绒展台上的精密便当盒——哑光格面盛着亮泽产品。

## 八、媒介宣称

- mediumClaim：keynote-grade dark bento grid, glossy studio product photography with emissive typography, clean flat digital rendering。
- 表面处理：哑光深色格面与格内高光泽摄影的对比。

## 九、字体图文

- 标题：苹方 / 思源黑体 Heavy（发布会级巨型数字）；正文：苹方 / 思源黑体 Light。
- 图内文字政策：图像生成默认 no text；巨型数字与短语由渲染层按格排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "premium product launch bento grid on a pure black #080808 canvas, asymmetric rounded rectangles in graphite #1d1d1f separated by thin dark gutters, each tile holding exactly one feature with a giant spec numeral or a floating product macro shot, pearl white #f5f5f7 typography, restrained gradient accents of azure #2997ff and violet #bf5af2 living only inside numerals and icons, area-based hierarchy with one dominant hero tile, glossy studio-lit photography, keynote presentation polish, dark minimal luxury mood, clean flat rendering"
- 负面短语："no white background, no visible borders or outlines on tiles, no more than nine tiles, no full-bleed gradient background, no clutter inside tiles, no hand-drawn elements, no grunge texture, no neon glow floods, no equal-sized uniform grid, no watermark"
- 色板行："Palette: pure black #080808, graphite tile #1d1d1f, pearl white #f5f5f7, azure #2997ff, gradient violet #bf5af2, gradient rose #ff375f"
- 冲突禁词：white background / visible borders / clutter / hand-drawn / grunge / uniform grid。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：发布会剪辑师派——power3.out 快起稳落，落位精准利落。
- 入场：ent-pop-scale 格块微缩放亮相、cho-stagger-cascade 对角线波次点亮、cho-hero-first 主角格先亮再点亮从格。
- 强调与数据：emp-count-up / dat-number-roll 巨型数字滚动到位，emp-moving-hold 微幅保持不僵死。
- 转场：trn-hard-cut 如 Keynote 翻页、trn-zoom-through 钻入主格放大细节；镜头 cam-push-in 推近产品特写。
- 禁忌：格块乱飞、弹性过冲、全屏转场眩晕。

## 十二、禁止项与验收清单

- 禁止格块等大均分；禁止一格塞两个信息点；禁止彩色溢出格块底色；禁止白底化；禁止超过 9 格。
- [ ] 1. 格块无描边，格间为 8-12px 纯黑缝隙。
- [ ] 2. 面积分级明确，一眼先读最大主角格。
- [ ] 3. 渐变彩色只出现在数字/图标/产品照内部。
- [ ] 4. 每格恰好一个信息点，文字未跨格。
- [ ] 5. 并排缩略图与已验收帧同属一板「黑丝绒便当」。
`,
    builtIn: true,
  },
  {
    id: 'web-webgl-dark-room',
    name: '暗房流光剧场',
    nameEn: 'Immersive WebGL Dark Room',
    category: '网站美学',
    description:
      '走进一间关了灯的展厅，黑暗中央悬浮着一件会呼吸的发光流体雕塑，字大得像墙面投影。95% 画面是黑场，发光体是唯一光源与唯一彩色，色相锁定青-紫-桃荧光三角；冷、神秘、昂贵的暗场美术馆静电感。',
    suitableFor: '数据与算法的抽象可视化、流体与场论、神经网络与集群智能、暗物质/深海等不可见之物、高端技术品牌感开场',
    palette: {
      bg: '#050506',
      primary: '#e8ecf2',
      secondary: '#10121a',
      accent: ['#4de3ff', '#a26bff'],
    },
    fonts: { display: '思源黑体 Heavy（超大展示字）', body: '思源黑体 Light + JetBrains Mono 等宽展签' },
    mood: ['神秘', '昂贵', '静电感', '暗场美术馆'],
    forbidden: [
      '禁止一屏多件发光主体（展厅一次只展一件）',
      '禁止彩色文字（排印永远盐白）',
      '禁止 HUD 刻度环与数据流混入（会滑向 FUI）',
      '禁止提亮背景（黑场吸光是剧场前提）',
      '禁止荧光三角以外的色相乱入',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '暗展厅策展派：sine.inOut 丝滑慢速，粒子雕塑永远在极慢变形，字与光同频呼吸',
      entranceStyle: '模糊聚焦（ent-blur-focus）雕塑自薄雾中显影 + 上浮入场（ent-rise），超大排印以 txt-mask-rise 自遮罩底线升起',
      transitionStyle: '无限变焦（trn-infinite-zoom）钻入雕塑换展品 + 散焦叠化（trn-defocus-dissolve）',
      notes:
        '发光雕塑用 amb-float-drift 慢漂 + amb-glow-pulse 辉光呼吸；镜头 cam-push-focus 推近同时焦点转移；等宽展签 cho-stagger-list 四角错峰浮现；全程慢速优雅零急动',
    },
    mediumClaim: 'GPU shader rendering with volumetric bloom, luminous particle-fluid sculpture in a dark gallery void',
    texture: {
      heroTexture: '数百万发光粒子织成的丝绸光带与变形几何',
      secondary: ['体积辉光与薄雾', '边缘细微色差（subtle chromatic aberration）'],
      grainLevel: 1,
      grainPromptWord: 'faint cinematic noise',
      edgeQuality: '发丝般纤细的粒子边缘，无描边，前后景虚化',
      agingLevel: 'none',
    },
    lighting: {
      model: '自发光雕塑是唯一光源，照亮自身与周围薄雾（emissive sculpture as sole light source, volumetric haze）',
      shadow: '黑场吸掉一切反弹光；浅景深让前后景没入虚化',
      gradeName: 'dark-gallery-bloom',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'immersive dark-room website hero, a luminous particle-fluid sculpture floating in a near-black #050506 void, millions of glowing cyan #4de3ff and ultraviolet #a26bff particles forming silky ribbons and morphing geometry, volumetric bloom and soft haze, subtle chromatic aberration, oversized pale #e8ecf2 sans-serif display type interlocking with the sculpture, small monospaced corner labels like gallery tags, mysterious high-end tech gallery mood, cinematic depth of field, GPU shader aesthetic, elegant slow-motion energy',
      negativePrompt:
        'no bright background, no daylight, no flat vector illustration, no UI dashboards, no circular HUD scales or data rings, no photorealistic environments, no multiple competing light sources, no warm cozy mood, no clutter, no watermark',
      paletteLine:
        'Palette: gallery black #050506, deep space navy #10121a, electric cyan #4de3ff, ultraviolet glow #a26bff, rose spark #ff4f7d, salt white #e8ecf2',
      bannedWords: ['daylight', 'flat vector', 'dashboard', 'HUD rings', 'photorealistic', 'cozy'],
    },
    rendering: {
      cssVars: {
        '--bg': '#050506',
        '--primary': '#e8ecf2',
        '--secondary': '#10121a',
        '--accent': '#4de3ff',
        '--accent-2': '#a26bff',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0.35,
    },
    design: `# DESIGN：暗房流光剧场（web-webgl-dark-room）v1.0

## 一、风格宣言

- 第一眼感觉：走进一间关了灯的展厅，黑暗中央悬浮着一件会呼吸的发光流体雕塑，字大得像墙面投影。
- 来源考证：三家定义了「暗展厅式」沉浸官网的工作室——Active Theory（https://activetheory.net ，2012 年创立于 Venice Beach，自研 Hydra 引擎与 Proton FBO 粒子系统，官网多次 Awwwards SOTD）；Unseen Studio（https://unseen.co ，布里斯托/伦敦，CSSDA 2023 Best UI Site）；Lusion（https://lusion.co ，Awwwards 2023 Developer Site of the Year、CSSDA 2023 Website of the Year）。共同语法：近黑虚空 + 发光粒子/流体着色器雕塑 + 超大排印。
- 一句话 DNA：发光有机雕塑 × 超大展示字 × 等宽展签的网站英雄区三件套。
- 温度与性格：冷｜神秘、昂贵、暗场美术馆的静电感。
- 适用：抽象数据可视化、流体与场论、神经网络与集群智能、不可见之物；不适用：温暖生活、明亮日常、儿童向题材。

## 二、复刻钥匙

1. 95% 黑场 #050506 + 唯一自发光雕塑——展厅一次只展一件。
2. 青-紫-桃荧光三角 + 盐白 #e8ecf2 超大排印，文字靠字号不靠颜色。
3. 体积辉光 + 浅景深的「展厅摄影」质感，小号等宽标签散布四角如展签。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #050506 | gallery black | 展厅黑 |
| 主色 | #e8ecf2 | salt white | 盐白排印 |
| 次色 | #10121a | deep space navy | 深空蓝黑 |
| 强调一 | #4de3ff | electric cyan | 电青流光 |
| 强调二 | #a26bff | ultraviolet | 紫外辉光 |

- 规律：95% 画面是黑场；发光体是唯一光源与唯一彩色，色相锁定青-紫-桃（点缀 #ff4f7d）的荧光三角；文字永远盐白，层级靠字号不靠颜色。

## 四、光线模型

- 模型：自发光雕塑照亮自身与周围薄雾；黑场吸掉一切反弹光；浅景深前后虚化。
- 英文描述词：emissive sculpture as sole light source, volumetric haze, cinematic depth of field, light-absorbing void。
- 调色名：dark-gallery-bloom。

## 五、质感与年代伪影

- 粒子 3 档（GPU particle swarms）、辉光 3 档（volumetric bloom）、噪点 1 档、色差 1 档（subtle chromatic aberration at edges）。
- 边缘品质：发丝般纤细的粒子边缘，无描边；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9 一屏一件「展品」，居中或黄金位。
- 铁律：超大标题与雕塑咬合（字可被雕塑部分遮挡）；小号等宽标签（坐标、编号、年份）散布四角如展签；滚动即换展品。
- 负空间：黑场即留白，一屏只有一个视觉焦点。

## 七、图形与材质语言

- 无描边；主体是连续曲面的粒子集群/流体丝带/变形几何。
- 材质隐喻：黑丝绒展厅里的等离子有机体——丝绸光带、静电薄雾、深空玻璃。

## 八、媒介宣称

- mediumClaim：GPU shader rendering with volumetric bloom, luminous particle-fluid sculpture in a dark gallery void。
- 表面处理：自发光粒子面 + 吸光黑场，禁写实环境反射。

## 九、字体图文

- 标题：思源黑体 Heavy 超大展示字；标签：JetBrains Mono / IBM Plex Mono 小号等宽。
- 图内文字政策：图像生成默认 no text；超大排印与等宽展签由渲染层排版并可与雕塑做遮挡关系。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "immersive dark-room website hero, a luminous particle-fluid sculpture floating in a near-black #050506 void, millions of glowing cyan #4de3ff and ultraviolet #a26bff particles forming silky ribbons and morphing geometry, volumetric bloom and soft haze, subtle chromatic aberration, oversized pale #e8ecf2 sans-serif display type interlocking with the sculpture, small monospaced corner labels like gallery tags, mysterious high-end tech gallery mood, cinematic depth of field, GPU shader aesthetic, elegant slow-motion energy"
- 负面短语："no bright background, no daylight, no flat vector illustration, no UI dashboards, no circular HUD scales or data rings, no photorealistic environments, no multiple competing light sources, no warm cozy mood, no clutter, no watermark"
- 色板行："Palette: gallery black #050506, deep space navy #10121a, electric cyan #4de3ff, ultraviolet glow #a26bff, rose spark #ff4f7d, salt white #e8ecf2"
- 冲突禁词：daylight / flat vector / dashboard / HUD rings / photorealistic / cozy。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：暗展厅策展派——sine.inOut 丝滑慢速，雕塑永远在极慢变形。
- 入场：ent-blur-focus 雕塑自薄雾中显影、ent-rise 缓缓上浮、txt-mask-rise 超大排印自遮罩底线升起。
- 氛围：amb-float-drift 慢漂、amb-glow-pulse 辉光呼吸；展签 cho-stagger-list 四角错峰浮现。
- 转场与镜头：trn-infinite-zoom 钻入雕塑换展品、trn-defocus-dissolve 散焦叠化；cam-push-focus 推近同时焦点转移。
- 禁忌：急促弹跳、多主体乱闪、HUD 数据流。

## 十二、禁止项与验收清单

- 禁止一屏多件发光主体；禁止彩色文字；禁止 HUD 刻度环与数据流；禁止提亮背景；禁止荧光三角以外色相。
- [ ] 1. 黑场占比 90% 以上，唯一发光主体居中或黄金位。
- [ ] 2. 吸管抽查发光体色相落在青-紫-桃荧光三角。
- [ ] 3. 排印全部盐白，无彩色文字。
- [ ] 4. 有体积辉光与浅景深，无刻度环与数据流。
- [ ] 5. 并排缩略图与已验收帧同属一间「暗房展厅」。
`,
    builtIn: true,
  },
  {
    id: 'web-toy-physics-playground',
    name: '低模玩具游乐场',
    nameEn: 'Toy Physics Playground',
    category: '网站美学',
    description:
      '上帝视角俯瞰一张巨大的沙色桌面，一辆四轮小玩具车突突开过，撞翻一排保龄球瓶——忍不住想伸手拨一下。单色沙金大地台 + 低模 facet + matcap 软高光的玩具质感；暖、顽皮、玩具箱倒出来的快乐。',
    suitableFor: '物理启蒙（力/惯性/碰撞）、交通与城市系统、游戏化学习场景、机器人与控制原理、儿童向工程科普',
    palette: {
      bg: '#ECD06F',
      primary: '#3D3A33',
      secondary: '#F7EED2',
      accent: ['#DF6C4F', '#8FA65B'],
    },
    fonts: { display: '站酷快乐体 / 思源黑体 Heavy（敦实玩具字块）', body: '思源黑体 Regular' },
    mood: ['顽皮', '亲切', '玩具箱快乐', '暖阳'],
    forbidden: [
      '禁止地台出现多种底色（单色沙盘是身份证）',
      '禁止等轴测正交视角（必须自由透视俯瞰）',
      '禁止写实材质与贴图细节（facet 平面即质感）',
      '禁止主角占比过大（「小车大世界」的尺度差是快乐来源）',
      '禁止阴天冷光',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '玩具物理派：back.out 弹性落位带一点回弹，碰撞遵守惯性与摩擦，永远像真的玩具在滚',
      entranceStyle: '预备起跳（ent-anticip-in）先蓄力再弹出 + 弹跳落地（ent-pop-scale），道具像从玩具箱倒出散落',
      transitionStyle: '甩镜换场（trn-whip-pan）跟车甩头 + 世界横移（trn-world-pan）大地台连续滚动',
      notes:
        '主角小车 cam-pan 俯瞰跟随、爆点 cam-crash-zoom 冲撞推近；被撞道具 emp-squash-pop 挤压回弹、emp-overlap-settle 交叠落定；道具群 cho-drag-chain 拖拽链式跟随；3D 立体字块可被物理撞散',
    },
    mediumClaim: 'low-poly 3D render with soft matcap shading, matte toy plastic miniature world',
    texture: {
      heroTexture: '保留可见 facet 切面的无描边低多边形，如车削木质玩具',
      secondary: ['matcap 软高光', '接触处轻柔环境光遮蔽（gentle AO at contact）'],
      grainLevel: 0,
      grainPromptWord: '',
      edgeQuality: '圆润敦实的低模切面棱线，无描边',
      agingLevel: 'none（玩具永远崭新）',
    },
    lighting: {
      model: '单一暖阳高角度光（single warm sun, miniature tabletop lighting）',
      shadow: '超长柔和投影拉在沙金地台上；画面上下轻微虚化模拟微距移轴',
      gradeName: 'warm-toy-tabletop',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'playful low-poly 3D toy playground seen from a high bird\'s-eye view, a tiny toy car with chunky wheels driving across a vast warm sand #ECD06F ground plane, scattered props and bowling pins in brick orange #DF6C4F and olive #B49A4F, soft matcap shading with gentle ambient occlusion, faceted geometry like carved wooden toys, no outlines, long soft shadows from a single warm sun, cream #F7EED2 highlights, 3D letter blocks resting on the ground, cheerful miniature board-game world, clean uncluttered composition with generous empty ground',
      negativePrompt:
        'no realistic textures, no outlines, no isometric orthographic view, no voxel cubes, no dark mood, no dense clutter, no photorealism, no neon colors, no fog, no horror elements, no text, no watermark',
      paletteLine:
        'Palette: sand gold #ECD06F, brick orange #DF6C4F, olive shadow #B49A4F, cream highlight #F7EED2, bush green #8FA65B, charcoal #3D3A33',
      bannedWords: ['realistic textures', 'outlines', 'isometric', 'voxel', 'photorealism', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#ECD06F',
        '--primary': '#3D3A33',
        '--secondary': '#F7EED2',
        '--accent': '#DF6C4F',
        '--accent-2': '#8FA65B',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：低模玩具游乐场（web-toy-physics-playground）v1.0

## 一、风格宣言

- 第一眼感觉：上帝视角俯瞰一张巨大的沙色桌面，一辆四轮小玩具车突突开过，撞翻一排保龄球瓶——忍不住想伸手拨一下。
- 来源考证：Bruno Simon 个人作品集（https://bruno-simon.com ，2019 年 11 月上线即 Awwwards SOTD（评分 8.04）并获当月 SOTM——首个「开着小车逛」的作品集：Three.js 渲染 + Cannon.js 物理 + Blender 低模，2025 年以 WebGPU/TSL 重制并开源）。奖项与官方取色存档：https://www.awwwards.com/sites/bruno-simon-portfolio （官方色板 #ECD06F / #DF6C4F）；其课程 https://threejs-journey.com 把这套美学变成一代创意开发者的默认练习场。
- 一句话 DNA：自由透视俯瞰 + 物理玩具 + 单色大地台的嬉闹沙盘，运动与碰撞是内容本体。
- 温度与性格：暖｜顽皮、亲切、玩具箱倒出来的快乐。
- 适用：物理启蒙、交通与城市系统、游戏化学习、机器人控制、儿童向工程科普；不适用：严肃权威、暗黑情绪、写实纪实题材。

## 二、复刻钥匙

1. 单色沙金 #ECD06F 大地台占画面 70%+，主角占比不到 5%——「小车大世界」的尺度反差。
2. 无描边低模 facet + matcap 软高光的木质玩具质感。
3. 可被物理撞散的道具与 3D 立体字块摆件，单一暖阳超长柔影。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #ECD06F | sand gold | 沙金地台 |
| 主色 | #3D3A33 | charcoal | 深炭轮胎与字 |
| 次色 | #F7EED2 | cream | 奶白高光 |
| 强调一 | #DF6C4F | brick orange | 砖橙玩具红 |
| 强调二 | #8FA65B | bush green | 灌木绿 |

- 规律：全场一块单色沙金大地台像桌面沙盘，占画面 70%+；道具只用 2-3 个饱和玩具色（橄榄 #B49A4F 做同色系阴影）；明暗靠同色系加深，无环境色污染。

## 四、光线模型

- 模型：单一暖阳高角度光 + 超长柔和投影；无强反射。
- 英文描述词：single warm sun, long soft shadows, subtle top-bottom blur, miniature tabletop lighting。
- 调色名：warm-toy-tabletop。

## 五、质感与年代伪影

- matcap 软高光 2 档（soft matcap shading）、环境光遮蔽 1 档（gentle AO at contact）、颗粒 0 档。
- 边缘品质：圆润敦实的低模切面棱线，保留可见 facet，无描边；做旧等级：无——玩具永远崭新。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9 高空鸟瞰或 45° 俯视追车镜头。
- 铁律：主角（小车/小人）占画面不到 5%；道具成组散布、组间大片空地台呼吸；路径感（车辙、道路）引导视线。
- 禁等轴测正交——必须自由透视俯瞰。

## 七、图形与材质语言

- 无描边低多边形，保留可见 facet 切面；一切物体圆润敦实如木质玩具；文字以 3D 立体字块「摆」在地台上，可被车撞散。
- 材质隐喻：哑光玩具塑料与车削木块——桌面棋盘世界。

## 八、媒介宣称

- mediumClaim：low-poly 3D render with soft matcap shading, matte toy plastic miniature world。
- 表面处理：matte 玩具面 + matcap 柔高光，禁写实贴图与强反射。

## 九、字体图文

- 标题：站酷快乐体 / 思源黑体 Heavy（敦实玩具字块）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；3D 字块作为场景道具描述，字幕由渲染层排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "playful low-poly 3D toy playground seen from a high bird's-eye view, a tiny toy car with chunky wheels driving across a vast warm sand #ECD06F ground plane, scattered props and bowling pins in brick orange #DF6C4F and olive #B49A4F, soft matcap shading with gentle ambient occlusion, faceted geometry like carved wooden toys, no outlines, long soft shadows from a single warm sun, cream #F7EED2 highlights, 3D letter blocks resting on the ground, cheerful miniature board-game world, clean uncluttered composition with generous empty ground"
- 负面短语："no realistic textures, no outlines, no isometric orthographic view, no voxel cubes, no dark mood, no dense clutter, no photorealism, no neon colors, no fog, no horror elements, no text, no watermark"
- 色板行："Palette: sand gold #ECD06F, brick orange #DF6C4F, olive shadow #B49A4F, cream highlight #F7EED2, bush green #8FA65B, charcoal #3D3A33"
- 冲突禁词：realistic textures / outlines / isometric / voxel / photorealism / neon。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：玩具物理派——back.out 弹性落位带回弹，碰撞遵守惯性与摩擦。
- 入场：ent-anticip-in 先蓄力再弹出、ent-pop-scale 弹跳落地，道具像从玩具箱倒出散落。
- 强调：emp-squash-pop 挤压回弹、emp-overlap-settle 交叠落定；道具群 cho-drag-chain 拖拽链式跟随。
- 转场与镜头：trn-whip-pan 甩镜跟车、trn-world-pan 大地台连续横移；cam-pan 俯瞰跟随、cam-crash-zoom 冲撞爆点推近。
- 禁忌：漂浮失重、匀速滑行无惯性、主角巨大化。

## 十二、禁止项与验收清单

- 禁止地台多种底色；禁止等轴测正交视角；禁止写实材质贴图；禁止主角占比过大；禁止阴天冷光。
- [ ] 1. 地台为单色沙金，占画面 70% 以上。
- [ ] 2. 主角小车占比不到 5%，尺度反差成立。
- [ ] 3. 低模 facet 可见、无描边、matcap 软高光。
- [ ] 4. 单一暖阳方向一致，投影超长柔和。
- [ ] 5. 并排缩略图与已验收帧同属一张「玩具沙盘桌」。
`,
    builtIn: true,
  },
  {
    id: 'web-dialup-homepage',
    name: '拨号时代个人主页',
    nameEn: 'Dial-up Homepage Collage',
    category: '网站美学',
    description:
      '调制解调器叫了 30 秒之后，一页星空底的个人主页终于加载完：彩虹分隔线、旋转邮箱 gif、「本页访客第 0004217 位」——一切都在闪。web-safe 纯色对撞、表格排版、贴纸满屏；暖、天真、未经打磨的自我表达狂欢。',
    suitableFor: '互联网史与网络文化、Web 技术演化、数字考古与档案保存、媒介素养、千禧回忆杀开场',
    palette: {
      bg: '#000000',
      primary: '#00ff00',
      secondary: '#c0c0c0',
      accent: ['#ff00ff', '#0000ff'],
    },
    fonts: { display: 'Comic Sans MS / 文鼎 POP 体（自带描边阴影）', body: 'Times New Roman / 宋体（浏览器默认衬线）' },
    mood: ['天真', '热闹', '自我表达', '拥挤狂欢'],
    forbidden: [
      '禁止留白与「高级感」（拥挤即诚意）',
      '禁止统一网格对齐（歪打误撞是本体）',
      '禁止现代圆角卡片与柔投影混入',
      '禁止低饱和调和色（web-safe 纯色军规）',
      '禁止去掉访客计数器/施工中等仪式道具',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '万物皆闪派：steps 硬切帧率感 + linear 匀速滚动，gif 循环永不停，谁都在抢注意力',
      entranceStyle: '爆帧亮相（ent-impact-frame）贴纸砸进画面 + 弹跳入场（ent-pop-scale），元素像 gif 一帧帧蹦出来',
      transitionStyle: '硬切（trn-hard-cut）加载式换页 + 跳切（trn-jump-cut），零柔和叠化',
      notes:
        '闪烁文字 emp-pulse 高频脉冲、抖动贴纸 emp-shake 原地哆嗦；跑马灯标题 txt-typewriter-beat 逐字打出；瀑布内容 cho-stagger-list 从上往下堆；一切动效都理直气壮地廉价',
    },
    mediumClaim: 'dithered low-resolution web bitmap, tiled gif textures with beveled system widgets, 1990s browser rendering',
    texture: {
      heroTexture: '平铺星空/大理石位图贴图底与 gif 抖动颗粒',
      secondary: ['beveled 浮雕按钮高光斜面', 'JPEG 压缩痕与低分辨率锯齿'],
      grainLevel: 3,
      grainPromptWord: 'dithered gif grain',
      edgeQuality: '表格布局直角框 + 3px 花纹边框，文字自带描边或阴影求生',
      agingLevel: 'heavy（216 色年代的全部包浆）',
    },
    lighting: {
      model: '无光照概念——一切亮度是像素原生的（flat unlit web-safe colors）',
      shadow: '无阴影模型；发光感靠纯色高对比与闪烁动图',
      gradeName: 'web-safe-216',
    },
    eraArtifacts: [
      'GIF 抖动颗粒与 web-safe 216 色抖色',
      'JPEG 压缩痕与低分辨率锯齿',
      '访客计数器、留言板徽章、施工中路障 gif',
      '彩虹渐变水平分隔线与 beveled 浮雕按钮',
      '页尾「最佳分辨率 800×600」声明',
    ],
    promptKit: {
      styleSuffix:
        'nostalgic 1990s personal homepage collage, tiled starfield black #000000 background with animated sparkle gifs, rainbow horizontal divider bars, beveled silver #c0c0c0 buttons, glowing lime #00ff00 and magenta #ff00ff headline text with drop shadows, dancing pixel mascots and spinning email icons, a visitor hit counter and guestbook badge, under-construction striped barriers, underlined hyperlink blue #0000ff text, chaotic joyful table layout, dithered low-resolution charm, cluttered maximalist innocence',
      negativePrompt:
        'no modern flat design, no minimalism, no smooth gradients, no high-resolution photography, no muted palette, no consistent alignment, no dark terminal code, no CRT hardware bezels, no professional polish, no watermark',
      paletteLine:
        'Palette: starfield black #000000, hyperlink blue #0000ff, hot magenta #ff00ff, neon yellow #ffff00, neon lime #00ff00, system silver #c0c0c0',
      bannedWords: ['minimalism', 'smooth gradients', 'muted palette', 'modern flat design', 'professional polish', 'high-resolution'],
    },
    rendering: {
      cssVars: {
        '--bg': '#000000',
        '--primary': '#00ff00',
        '--secondary': '#c0c0c0',
        '--accent': '#ff00ff',
        '--accent-2': '#0000ff',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：拨号时代个人主页（web-dialup-homepage）v1.0

## 一、风格宣言

- 第一眼感觉：调制解调器叫了 30 秒之后，一页星空底的个人主页终于加载完：彩虹分隔线、旋转邮箱 gif、「本页访客第 0004217 位」——一切都在闪。
- 来源考证：GeoCities（1994-2009，雅虎关闭时逾 3800 万页的个人主页宇宙）。当代考古锚点：Cameron's World（https://www.cameronsworld.net ，2015 年，新西兰设计师 Cameron Askin 以上千 GeoCities 档案 gif 组装的网页拼贴致敬）；GifCities（https://gifcities.org ，Internet Archive 2016 年上线的 GeoCities GIF 搜索引擎）；Neocities（https://neocities.org ，2013 年起的当代手写主页复兴社区）。色板取自 web-safe 216 色与 Windows 系统色公约。
- 一句话 DNA：平铺星空贴图 + web-safe 纯色对撞 + gif 贴纸 + 访客计数器的网页文档考古拼贴。
- 温度与性格：暖｜天真、热闹、未经打磨的自我表达狂欢。
- 适用：互联网史与网络文化、Web 技术演化、数字考古、媒介素养、千禧回忆杀；不适用：高级极简、权威发布、严肃学术题材。

## 二、复刻钥匙

1. 平铺星空/大理石贴图底 + web-safe 纯色对撞，零调和。
2. 彩虹分隔线、beveled 浮雕按钮、访客计数器、施工中路障的道具制度。
3. GIF 抖动颗粒与永远在闪的自发光贴纸，表格排版理直气壮地拥挤。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #000000 | starfield black | 星空黑平铺底 |
| 主色 | #00ff00 | neon lime | 荧光绿标题 |
| 次色 | #c0c0c0 | system silver | 系统银按钮 |
| 强调一 | #ff00ff | hot magenta | 热品红 |
| 强调二 | #0000ff | hyperlink blue | 超链接蓝 |

- 规律：web-safe 纯色直接对撞、零调和（荧光黄 #ffff00 同级出场）；链接蓝/紫走浏览器默认；背景永远是平铺小贴图（星空/大理石/火焰）；文字自带描边或阴影求生。

## 四、光线模型

- 模型：无光照概念——一切亮度是像素原生的；发光感靠纯色高对比与闪烁动图。
- 英文描述词：flat unlit web-safe colors, blinking self-luminous gifs, no shading model。
- 调色名：web-safe-216。

## 五、质感与年代伪影

- GIF 抖动颗粒 3 档（dithered gif grain）、浮雕 2 档（beveled button relief）、JPEG 压缩痕 2 档。
- 边缘品质：表格布局直角框 + 3px 花纹边框；做旧等级：heavy——216 色年代的全部包浆。
- 年代伪影：GIF 抖色、JPEG 压缩痕、访客计数器、施工中路障、「最佳分辨率 800×600」页尾声明。

## 六、画幅与构图律

- 画幅：4:3 时代比例；单列瀑布式往下堆，居中对齐为主。
- 铁律：每两段内容夹一条彩虹分隔线；页尾必有访客计数器、留言板按钮与最佳分辨率声明；密不透风也理直气壮。
- 万物见缝插针：旋转地球、跳舞骷髅、施工路障沿页面空隙塞满。

## 七、图形与材质语言

- 表格直角框、彩虹渐变水平分隔线、beveled 浮雕按钮；万物皆贴纸。
- 材质隐喻：像素原生的位图拼贴簿——低分辨率的手工热情。

## 八、媒介宣称

- mediumClaim：dithered low-resolution web bitmap, tiled gif textures with beveled system widgets, 1990s browser rendering。
- 表面处理：平面像素位图，禁抗锯齿高清质感。

## 九、字体图文

- 标题：Comic Sans MS / 文鼎 POP 体（自带描边阴影）；正文：Times New Roman / 宋体（浏览器默认衬线）。
- 图内文字政策：图像生成默认 no text；跑马灯标语与计数器数字由渲染层实现。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "nostalgic 1990s personal homepage collage, tiled starfield black #000000 background with animated sparkle gifs, rainbow horizontal divider bars, beveled silver #c0c0c0 buttons, glowing lime #00ff00 and magenta #ff00ff headline text with drop shadows, dancing pixel mascots and spinning email icons, a visitor hit counter and guestbook badge, under-construction striped barriers, underlined hyperlink blue #0000ff text, chaotic joyful table layout, dithered low-resolution charm, cluttered maximalist innocence"
- 负面短语："no modern flat design, no minimalism, no smooth gradients, no high-resolution photography, no muted palette, no consistent alignment, no dark terminal code, no CRT hardware bezels, no professional polish, no watermark"
- 色板行："Palette: starfield black #000000, hyperlink blue #0000ff, hot magenta #ff00ff, neon yellow #ffff00, neon lime #00ff00, system silver #c0c0c0"
- 冲突禁词：minimalism / smooth gradients / muted palette / modern flat design / professional polish / high-resolution。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：万物皆闪派——steps 硬切帧率感 + linear 匀速滚动，gif 循环永不停。
- 入场：ent-impact-frame 贴纸砸进画面、ent-pop-scale 一帧帧蹦出来。
- 强调：emp-pulse 高频闪烁、emp-shake 原地哆嗦；标题 txt-typewriter-beat 逐字打出。
- 转场：trn-hard-cut 加载式换页、trn-jump-cut 跳切；内容 cho-stagger-list 从上往下堆。
- 禁忌：丝滑缓动、优雅叠化、克制留白——一切「高级感」动效都是背叛。

## 十二、禁止项与验收清单

- 禁止留白与高级感；禁止统一网格对齐；禁止现代圆角卡片与柔投影；禁止低饱和调和色；禁止去掉访客计数器/施工中等仪式道具。
- [ ] 1. 背景为平铺小贴图（星空/大理石/火焰）。
- [ ] 2. 吸管抽查文字色均为 web-safe 纯色，高对比对撞。
- [ ] 3. 出现彩虹分隔线与 beveled 浮雕按钮。
- [ ] 4. 有访客计数器/施工中/留言板至少两样仪式道具。
- [ ] 5. 并排缩略图与已验收帧同属一页「1998 年的个人主页」。
`,
    builtIn: true,
  },
  {
    id: 'web-jelly-web-collage',
    name: '千禧果冻网页拼贴',
    nameEn: 'Millennium Jelly Web Collage',
    category: '网站美学',
    description:
      '一台刚开机的千禧年概念电脑：铬银窗框浮在珠光底上，水蓝果冻按钮鼓着高光，光碟、蝴蝶发卡和像素字贴纸散落一屏。铬银+藏蓝占七成结构面，粉与酸绿只做贴纸级点缀；中性偏冷、亢奋、千禧前夜的科技乐观主义。',
    suitableFor: '互联网泡沫与千禧科技史、消费电子设计史、青年亚文化与审美循环、数字身份话题、复古未来反差感选题',
    palette: {
      bg: '#c0c4cc',
      primary: '#2e3192',
      secondary: '#87ceeb',
      accent: ['#ff69b4', '#7fff00'],
    },
    fonts: { display: 'Orbitron 宽体科幻字 + Press Start 2P 像素徽章', body: 'VT323 / 思源黑体 Regular' },
    mood: ['亢奋', '叛逆', '科技乐观主义', '千禧前夜'],
    forbidden: [
      '禁止黑场化（银白珠光亮场是与黑场液态铬的分界线）',
      '禁止粉/酸绿铺大面积（只能贴纸级）',
      '禁止元素全部摆正（微倾斜重叠是贴纸簿灵魂）',
      '禁止现代扁平按钮混入（果冻高光是材质军规）',
      '禁止全息渐变超过一件主角物',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '果冻弹力派：elastic.out 果冻回弹 + back.out 贴纸砸落，一切按钮都想被按一下',
      entranceStyle: '拖影甩入（ent-smear-in）贴纸拖着运动残影飞进来 + 弹性落位（ent-pop-scale）果冻按钮鼓一下',
      transitionStyle: '形状变形（trn-shape-morph）光碟变蝴蝶式换场 + 闪白切（trn-flash-cut）千禧闪光灯',
      notes:
        '果冻按钮 emp-squash-pop 按压回弹、像素字徽章 emp-pulse 眨眼闪烁；全息主角物 amb-glow-pulse 虹彩流转；贴纸群 cho-stagger-cascade 微倾斜依次贴上',
    },
    mediumClaim: '1999 studio product-shoot gloss, brushed chrome and glossy jelly translucency, cyber Y2K webpage collage',
    texture: {
      heroTexture: '拉丝铬银浮雕窗框与鼓着双层高光的果冻按钮',
      secondary: ['全息贴纸虹彩珠光', '磨砂半透明水蓝面板', '轻微胶片噪点'],
      grainLevel: 1,
      grainPromptWord: 'slight film grain',
      edgeQuality: '浮雕斜面镶边 + 圆鼓胶囊轮廓，元素微倾斜重叠如贴纸簿',
      agingLevel: 'light（千禧塑料的时代光泽而非磨损）',
    },
    lighting: {
      model: '顶部单点高光在铬面拉出锐利反射条，果冻件底部透光 + 顶部白高光双层光（sharp specular chrome streaks, double-lit jelly gloss）',
      shadow: '赛博藏蓝 #2e3192 阴影；1999 影棚产品光带轻微 bloom',
      gradeName: 'millennium-chrome-gloss',
    },
    eraArtifacts: [
      'Aqua 果冻按钮双层高光（1998-2003 OS 部件）',
      '铬银浮雕窗口镶边与系统滚动条',
      '全息贴纸虹彩与像素字徽章',
      '光碟/翻盖手机/蝴蝶发卡等千禧道具',
    ],
    promptKit: {
      styleSuffix:
        'millennium-era cyber webpage collage, brushed chrome silver #c0c4cc window frames with beveled edges, glossy aqua gel buttons in frosted icy blue #87ceeb, hot bubblegum pink #ff69b4 and acid lime #7fff00 sticker accents, one holographic pearl-gradient hero object, low-poly props like a tilted compact disc and a plastic butterfly clip, pixel arcade typography badges, deep cyber navy #2e3192 shadows, overlapping dialog boxes tilted like a sticker sheet, playful techno-optimism, slight film grain, 1999 studio product-shoot gloss',
      negativePrompt:
        'no vaporwave statues, no black-field liquid metal typography, no modern flat minimal UI, no muted corporate palette, no dark dystopian mood, no realistic photography backgrounds, no starfield tiled homepage clutter, no clean grid discipline, no lens flare floods, no watermark',
      paletteLine:
        'Palette: chrome silver #c0c4cc, bubblegum pink #ff69b4, acid lime #7fff00, frosted aqua #87ceeb, cyber navy #2e3192, holographic pearl gradient',
      bannedWords: ['vaporwave', 'liquid metal typography', 'flat minimal', 'muted corporate', 'dystopian', 'lens flare'],
    },
    rendering: {
      cssVars: {
        '--bg': '#c0c4cc',
        '--primary': '#2e3192',
        '--secondary': '#87ceeb',
        '--accent': '#ff69b4',
        '--accent-2': '#7fff00',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：千禧果冻网页拼贴（web-jelly-web-collage）v1.0

## 一、风格宣言

- 第一眼感觉：一台刚开机的千禧年概念电脑：铬银窗框浮在珠光底上，水蓝果冻按钮鼓着高光，光碟、蝴蝶发卡和像素字贴纸散落一屏。
- 来源考证：1998-2003 原生代（半透明糖果塑料一体机、Aqua 果冻按钮、PS2 世代铬光）；2020-2024 由 Z 世代复兴为 cyber Y2K 网页语言，聚集在创作者建站平台 Cargo（https://cargo.site ，艺术家/设计师圈层的反模板建站器）与转卖平台 Depop（https://www.depop.com ，市集界面整体 Y2K 化的商业标杆）。2026 视角的参数化规范：https://digitalheroesco.com/styles/y2k-nostalgia/ （铬银占 70%、六色板、三字体制度，色板取自该规范）。
- 一句话 DNA：铬银窗框 + Aqua 果冻按钮 + 贴纸拼贴在银白亮场上的「界面拼贴画」。
- 温度与性格：中性偏冷｜亢奋、叛逆、千禧前夜的科技乐观主义。
- 适用：互联网泡沫与千禧科技史、消费电子设计史、亚文化审美循环、数字身份；不适用：极简权威、自然纪实、暗黑沉重题材。

## 二、复刻钥匙

1. 铬银浮雕窗框 + 水蓝果冻按钮的 OS 部件画材库，银白珠光亮场。
2. 粉/酸绿贴纸级点缀 + 唯一全息主角物（全息渐变只赏给一件）。
3. 贴纸簿式微倾斜重叠构图与 1999 影棚产品光。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #c0c4cc | chrome silver | 铬银结构面 |
| 主色 | #2e3192 | cyber navy | 赛博藏蓝阴影与字 |
| 次色 | #87ceeb | frosted aqua | 磨砂水蓝果冻层 |
| 强调一 | #ff69b4 | bubblegum pink | 泡泡糖粉贴纸 |
| 强调二 | #7fff00 | acid lime | 酸柠绿贴纸 |

- 规律：铬银 + 藏蓝占 70% 结构面；粉与酸绿只做贴纸级点缀；水蓝负责半透明果冻层；珠光全息渐变（粉-薰衣草-薄荷-银的 conic 流转）只赏给一件主角物。

## 四、光线模型

- 模型：顶部单点高光在铬面拉出锐利反射条；果冻件有底部透光与顶部白高光的双层光。
- 英文描述词：sharp specular chrome streaks, double-lit jelly gloss, studio product lighting circa 1999, slight bloom。
- 调色名：millennium-chrome-gloss。

## 五、质感与年代伪影

- 铬反射 3 档（brushed chrome reflectance）、果冻半透明 2 档（glossy jelly translucency）、全息虹彩 2 档（holographic pearl shimmer）、噪点 1 档。
- 边缘品质：浮雕斜面镶边 + 圆鼓胶囊轮廓，元素微倾斜重叠如贴纸簿；做旧等级：light——时代光泽而非磨损。
- 年代伪影：Aqua 双层高光按钮、系统滚动条与对话框、全息贴纸虹彩、像素字徽章、光碟/翻盖手机/蝴蝶发卡道具。

## 六、画幅与构图律

- 画幅：16:9 或 4:3；窗口与对话框以贴纸簿逻辑轻微重叠、微倾斜。
- 铁律：一件全息主角物居画面 40%；四角撒像素字徽章与光标轨迹；背景留铬银/珠光的呼吸面。
- 元素轻微重叠但不糊成一团——贴纸簿是有编辑的混乱。

## 七、图形与材质语言

- 浮雕斜面窗口镶边、圆鼓胶囊按钮、对话框滚动条等 OS 部件当画材；低多边形道具（倾斜光碟、翻盖手机、蝴蝶）。
- 材质隐喻：糖果半透明塑料 + 拉丝铬 + 全息贴纸——千禧概念机的材质三件套。

## 八、媒介宣称

- mediumClaim：1999 studio product-shoot gloss, brushed chrome and glossy jelly translucency, cyber Y2K webpage collage。
- 表面处理：高光泽果冻面 + 铬面锐利反射条，禁现代扁平哑光。

## 九、字体图文

- 标题：Orbitron 宽体科幻字；徽章：Press Start 2P 像素字；正文：VT323 / 思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；像素字徽章与窗口标题由渲染层贴装。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "millennium-era cyber webpage collage, brushed chrome silver #c0c4cc window frames with beveled edges, glossy aqua gel buttons in frosted icy blue #87ceeb, hot bubblegum pink #ff69b4 and acid lime #7fff00 sticker accents, one holographic pearl-gradient hero object, low-poly props like a tilted compact disc and a plastic butterfly clip, pixel arcade typography badges, deep cyber navy #2e3192 shadows, overlapping dialog boxes tilted like a sticker sheet, playful techno-optimism, slight film grain, 1999 studio product-shoot gloss"
- 负面短语："no vaporwave statues, no black-field liquid metal typography, no modern flat minimal UI, no muted corporate palette, no dark dystopian mood, no realistic photography backgrounds, no starfield tiled homepage clutter, no clean grid discipline, no lens flare floods, no watermark"
- 色板行："Palette: chrome silver #c0c4cc, bubblegum pink #ff69b4, acid lime #7fff00, frosted aqua #87ceeb, cyber navy #2e3192, holographic pearl gradient"
- 冲突禁词：vaporwave / liquid metal typography / flat minimal / muted corporate / dystopian / lens flare。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：果冻弹力派——elastic.out 果冻回弹 + back.out 贴纸砸落。
- 入场：ent-smear-in 贴纸拖着运动残影飞进来、ent-pop-scale 果冻按钮鼓一下弹出。
- 强调：emp-squash-pop 按压回弹、emp-pulse 像素徽章眨眼；全息主角物 amb-glow-pulse 虹彩流转。
- 转场：trn-shape-morph 光碟变蝴蝶式形变换场、trn-flash-cut 千禧闪光灯；贴纸群 cho-stagger-cascade 微倾斜依次贴上。
- 禁忌：黑场化、优雅慢速、贴纸全部摆正。

## 十二、禁止项与验收清单

- 禁止黑场化；禁止粉/酸绿铺大面积；禁止元素全部摆正；禁止现代扁平按钮混入；禁止全息渐变超过一件主角物。
- [ ] 1. 底场为银白珠光亮场，铬银+藏蓝占七成结构面。
- [ ] 2. 果冻按钮有底部透光+顶部白高光的双层光。
- [ ] 3. 全息虹彩只出现在唯一主角物上。
- [ ] 4. 元素微倾斜重叠如贴纸簿，非正交网格。
- [ ] 5. 并排缩略图与已验收帧同属一台「千禧概念机」。
`,
    builtIn: true,
  },
  {
    id: 'web-hyperlink-index',
    name: '冷排印索引网页',
    nameEn: 'Hyperlink Editorial Index',
    category: '网站美学',
    description:
      '一页像图书馆卡片目录的网页：白纸、黑字、细灰线，唯一的颜色是几个带下划线的超链接蓝——安静得能听见翻页声。层级全靠字号两档与缩进，零圆角零投影零渐变；冷、智性、档案馆的秩序感。',
    suitableFor: '文献综述与知识体系梳理、时间线与年表、术语表/索引页、学术方法论、需要冷静可信气质的社科选题',
    palette: {
      bg: '#ffffff',
      primary: '#111111',
      secondary: '#888888',
      accent: ['#0000ee'],
    },
    fonts: { display: 'Graphik / Helvetica Neue / 思源黑体 Medium（严格两档字号）', body: '思源黑体 Regular / Arial' },
    mood: ['智性', '克制', '档案馆秩序', '安静'],
    forbidden: [
      '禁止第二个彩色（超链接蓝唯一且必带下划线）',
      '禁止大图英雄区（图只能小且贴格）',
      '禁止投影/圆角/渐变等「现代 UI 装饰」',
      '禁止字号超过两档（层级靠结构不靠嗓门）',
      '禁止取消发丝分隔线（表格感即档案感）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '图书馆管理员派：power1.out 短促无声，位移极小，一切动效像翻卡片目录一样克制',
      entranceStyle: '文字级联（ent-text-cascade）条目逐行浮现 + 方向滑入（ent-slide-fade）小图贴格落位',
      transitionStyle: '硬切（trn-hard-cut）如翻页 + 间白呼吸拍（trn-ma-beat）章节之间静一拍',
      notes:
        '索引列表 cho-stagger-list 等距错峰逐行点亮；超链接 emp-underline-draw 下划线描画是唯一的强调动效；正文 txt-word-by-word 随旁白逐词浮现；禁一切弹跳与缩放',
    },
    mediumClaim: 'flat zero-decoration web typography, pure document rendering with hairline rules',
    texture: {
      heroTexture: '零纹理零投影零渐变的纯排印平面',
      secondary: ['1px 发丝水平分隔线', '贴格小缩略图占位灰'],
      grainLevel: 0,
      grainPromptWord: '',
      edgeQuality: '零圆角零投影的直角模块网格，发丝级表格线',
      agingLevel: 'none',
    },
    lighting: {
      model: '无光照概念，亮度即字色灰阶（flat document lighting, tonal hierarchy by text gray levels only）',
      shadow: '无阴影；层级靠黑正文/灰注释/蓝链接三级灰阶',
      gradeName: 'archival-paper-flat',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'calm editorial index webpage, pure white #ffffff ground with a strict modular grid, dense numbered lists of black #111111 sans-serif entries in only two type sizes, underlined hyperlink blue #0000ee as the single accent color, hairline #f2f2f2 table rules between rows, small captions in gray #888888, tiny thumbnails aligned precisely to the grid, archival library atmosphere, flat zero-decoration rendering, generous column gutters and white space, disciplined Swiss typographic rhythm, quiet intellectual restraint',
      negativePrompt:
        'no decorative illustration, no colorful backgrounds, no gradients, no shadows, no rounded cards, no bold poster typography, no photography heroes, no data charts, no more than one accent color, no texture, no watermark',
      paletteLine:
        'Palette: paper white #ffffff, ink black #111111, hyperlink blue #0000ee, hairline gray #f2f2f2, caption gray #888888, thumbnail gray #e8e8e8',
      bannedWords: ['decorative illustration', 'gradients', 'shadows', 'rounded cards', 'poster typography', 'texture'],
    },
    rendering: {
      cssVars: {
        '--bg': '#ffffff',
        '--primary': '#111111',
        '--secondary': '#888888',
        '--accent': '#0000ee',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：冷排印索引网页（web-hyperlink-index）v1.0

## 一、风格宣言

- 第一眼感觉：一页像图书馆卡片目录的网页：白纸、黑字、细灰线，唯一的颜色是几个带下划线的超链接蓝——安静得能听见翻页声。
- 来源考证：Are.na（https://www.are.na ，2014 年上线的反算法研究收藏社区，以「零装饰、纯文字、结构即美」的界面成为设计圈精神角落）；Readymag（https://readymag.com ，其 Stories 编辑部系列自 2018 年起把 1950s 瑞士模块网格与 Graphik 字体系统移植为网页排印规范，官方复盘：https://medium.com/readymag/designing-stories-behind-the-scenes-of-readymags-editorial-series-9e00fc7d6ba0 ）。这一支在独立出版与作品集圈层被称作 editorial web / archival minimalism，超链接蓝下划线是其身份证。
- 一句话 DNA：超链接蓝 + 发丝表格线 + 索引列表的网页文档排印，档案馆的秩序即美。
- 温度与性格：冷｜智性、克制、档案馆的秩序感。
- 适用：文献综述、时间线年表、术语表/索引页、学术方法论、冷静可信的社科选题；不适用：热闹促销、儿童向、情绪渲染题材。

## 二、复刻钥匙

1. 白纸 #ffffff + 墨黑 #111111 + 超链接蓝 #0000ee 的三色军规，蓝必带下划线。
2. 两档字号 + 1px 发丝线 #f2f2f2 的索引列表结构。
3. 严格模块网格与 50%+ 负空间的档案呼吸感，图片只许小且贴格。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #ffffff | paper white | 纸白页底 |
| 主色 | #111111 | ink black | 墨黑正文 |
| 次色 | #888888 | caption gray | 次级注释灰 |
| 强调 | #0000ee | hyperlink blue | 超链接蓝（唯一彩色） |

- 规律：唯一彩色是浏览器原生超链接蓝且必带下划线；层级全靠字号（两档）、字重与缩进；发丝分隔灰 #f2f2f2 与缩略图占位灰 #e8e8e8 做结构线；表格线可见但永远发丝级。

## 四、光线模型

- 模型：无光照概念；「亮度」即字色灰阶——黑正文/灰注释/蓝链接三级。
- 英文描述词：flat document lighting, tonal hierarchy by text gray levels only。
- 调色名：archival-paper-flat。

## 五、质感与年代伪影

- 全部 0 档——零纹理零投影零渐变的纯排印平面（flat zero-decoration rendering, hairline rules）。
- 边缘品质：零圆角零投影的直角模块网格，1px 发丝水平线分隔条目；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：纵向长页；多栏索引列表纵向堆叠，行距宽松、栏间沟大。
- 铁律：严格模块网格（图片只许占 1/2、1/4，不许 1/3）；小图贴网格右缘或行首；负空间占 50%+。
- 页面像一张可无限下拉的目录卡。

## 七、图形与材质语言

- 编号、日期、箭头（→）等排印符号当图形用；零装饰。
- 材质隐喻：图书馆卡片目录与档案盒标签——纸、墨、发丝线。

## 八、媒介宣称

- mediumClaim：flat zero-decoration web typography, pure document rendering with hairline rules。
- 表面处理：纯平排印面，禁任何纹理投影渐变。

## 九、字体图文

- 标题与正文：Graphik / Helvetica Neue / 思源黑体（严格两档字号）；注释：小号灰字。
- 图内文字政策：图像生成默认 no text；列表文字与链接由渲染层排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "calm editorial index webpage, pure white #ffffff ground with a strict modular grid, dense numbered lists of black #111111 sans-serif entries in only two type sizes, underlined hyperlink blue #0000ee as the single accent color, hairline #f2f2f2 table rules between rows, small captions in gray #888888, tiny thumbnails aligned precisely to the grid, archival library atmosphere, flat zero-decoration rendering, generous column gutters and white space, disciplined Swiss typographic rhythm, quiet intellectual restraint"
- 负面短语："no decorative illustration, no colorful backgrounds, no gradients, no shadows, no rounded cards, no bold poster typography, no photography heroes, no data charts, no more than one accent color, no texture, no watermark"
- 色板行："Palette: paper white #ffffff, ink black #111111, hyperlink blue #0000ee, hairline gray #f2f2f2, caption gray #888888, thumbnail gray #e8e8e8"
- 冲突禁词：decorative illustration / gradients / shadows / rounded cards / poster typography / texture。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：图书馆管理员派——power1.out 短促无声，位移极小。
- 入场：ent-text-cascade 条目逐行浮现、ent-slide-fade 小图贴格落位；列表 cho-stagger-list 等距错峰。
- 强调：emp-underline-draw 下划线描画是唯一的强调动效；正文 txt-word-by-word 随旁白逐词浮现。
- 转场：trn-hard-cut 如翻页、trn-ma-beat 章节之间静一拍。
- 禁忌：弹跳、缩放、视差、一切装饰性运动。

## 十二、禁止项与验收清单

- 禁止第二个彩色；禁止大图英雄区；禁止投影/圆角/渐变；禁止字号超过两档；禁止取消发丝分隔线。
- [ ] 1. 全图唯一彩色为超链接蓝且带下划线。
- [ ] 2. 字号严格两档，层级靠结构不靠嗓门。
- [ ] 3. 条目间为 1px 发丝线，零投影零圆角。
- [ ] 4. 图片小且贴格（1/2 或 1/4 栏宽），负空间过半。
- [ ] 5. 并排缩略图与已验收帧同属一页「图书馆卡片目录」。
`,
    builtIn: true,
  },
  {
    id: 'web-daylight-liquid-glass',
    name: '晨光液态玻璃',
    nameEn: 'Daylight Liquid Glass',
    category: '网站美学',
    description:
      '清晨窗台上的一块磨砂玻璃——身后的天蓝与樱粉柔柔透过来，边缘一线高光像露水，干净得想呵一口气。乳白磨砂面板 + 1px 亮边 + 实时折射，文字永远石墨深色；中性偏暖、轻盈、通透、春日操作系统的柔和精致。',
    suitableFor: '光学与折射原理、人机交互与设计史、空间计算与 AR、材料科学（玻璃/透明材料）、轻盈明亮未来感的产品化讲解',
    palette: {
      bg: '#eef2f9',
      primary: '#1c1c1e',
      secondary: '#ffffff',
      accent: ['#0a84ff', '#ffd6e8'],
    },
    fonts: { display: 'SF Pro / 苹方 Medium（系统级人文无衬线）', body: '苹方 Regular / 思源黑体 Light' },
    mood: ['轻盈', '通透', '柔和精致', '春日'],
    forbidden: [
      '禁止暗底化（高调明亮是与暗玻璃的分界线）',
      '禁止玻璃层叠超过三层（通透感会浑浊）',
      '禁止彩色文字（文字永远石墨深色）',
      '禁止蓝天草地金鱼式自然摄影拼贴（背景只许抽象彩雾）',
      '禁止取消边缘高光与折射（没有「活的光」就只剩模糊）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '晨光呼吸派：power2.inOut 轻柔顺滑，玻璃层像浮在水面上，动效永远比想象再慢半拍',
      entranceStyle: '上浮入场（ent-rise）玻璃面板自下缓缓浮起 + 模糊聚焦（ent-blur-focus）磨砂由浊转清',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）玻璃虚化换景 + 元素跨镜延续（trn-match-carry）控件浮层带到下一幕',
      notes:
        '玻璃层 amb-breathing 微幅起伏、背景彩雾 amb-parallax-drift 缓慢漂移；层叠面板 cho-parallax-layers 视差进深；边缘高光 emp-highlight-sweep 镜面扫光是点睛动效',
    },
    mediumClaim: 'real-time rendered frosted glass material, high-key glassmorphism interface with soft refraction',
    texture: {
      heroTexture: '大半径磨砂模糊的乳白半透明玻璃面板（55% 不透明度）',
      secondary: ['边缘折射轻微弯曲背景', '1px 半透明白描边与上缘镜面高光'],
      grainLevel: 0,
      grainPromptWord: '',
      edgeQuality: '大圆角 20-28px 玻璃轮廓 + 1px 亮边，层与层错位悬浮',
      agingLevel: 'none',
    },
    lighting: {
      model: '高角度晨光 + 玻璃上缘镜面高光线（soft morning key light, top-edge specular glint）',
      shadow: '面板下方 20-40px 大半径柔投影托起悬浮感；背景彩雾提供环境反光',
      gradeName: 'morning-glass-highkey',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'light glassmorphism interface scene, frosted translucent milky-white glass panels floating over a bright airy backdrop of soft sky blue #bfd8ff and blush pink #ffd6e8 gradient glows on a pale #eef2f9 ground, delicate specular edge highlights and gentle refraction bending the backdrop, large rounded corners and capsule buttons, graphite #1c1c1e text with azure #0a84ff accent controls, layered floating depth with soft large-radius shadows, morning daylight mood, dewdrop clarity, premium minimal operating-system aesthetic, high-key luminous palette',
      negativePrompt:
        'no dark background, no night mode, no neon cyberpunk glow, no nature photography collage, no water droplets on grass, no heavy borders, no flat opaque cards, no low-key moody lighting, no grunge texture, no watermark',
      paletteLine:
        'Palette: mist white #eef2f9, milky glass #ffffff, ice blue glow #bfd8ff, blush pink glow #ffd6e8, azure accent #0a84ff, graphite text #1c1c1e',
      bannedWords: ['dark background', 'night mode', 'neon', 'nature photography', 'heavy borders', 'grunge'],
    },
    rendering: {
      cssVars: {
        '--bg': '#eef2f9',
        '--primary': '#1c1c1e',
        '--secondary': '#ffffff',
        '--accent': '#0a84ff',
        '--accent-2': '#ffd6e8',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：晨光液态玻璃（web-daylight-liquid-glass）v1.0

## 一、风格宣言

- 第一眼感觉：清晨窗台上的一块磨砂玻璃——身后的天蓝与樱粉柔柔透过来，边缘一线高光像露水，干净得想呵一口气。
- 来源考证：glassmorphism 于 2020 年前后在 UI 社区定名流行；Apple visionOS（https://www.apple.com/visionos/ ，2024）把磨砂玻璃层定为空间计算默认材质；2025 年 6 月 Apple 发布跨全平台的 Liquid Glass 材质系统（官方新闻稿：https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/ ——实时渲染的折射、镜面高光、随环境取色），把「轻玻璃」推为行业新默认；趋势综述：https://www.everydayux.net/glassmorphism-apple-liquid-glass-interface-design/ 。本条取「明亮高调」一路，与库内暗玻璃相对。
- 一句话 DNA：晨雾白底上的乳白磨砂浮层——折射亮边让光成为材质本身。
- 温度与性格：中性偏暖｜轻盈、通透、春日操作系统的柔和精致。
- 适用：光学与折射原理、人机交互与设计史、空间计算与 AR、材料科学、轻盈明亮未来感讲解；不适用：粗粝纪实、复古做旧、暗黑重金属题材。

## 二、复刻钥匙

1. 晨雾白底 #eef2f9 + 冰蓝/樱粉抽象彩雾做景深背景（2-3 团柔渐变光斑）。
2. 乳白磨砂面板（55% 不透明度）+ 1px 亮边 + 上缘镜面高光——「活的光」是身份证。
3. 大圆角 20-28px 悬浮层叠与 20-40px 大半径柔投影。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #eef2f9 | mist white | 晨雾白底 |
| 主色 | #1c1c1e | graphite | 石墨文字 |
| 次色 | #ffffff | milky glass | 乳白玻璃层 |
| 强调一 | #0a84ff | azure | 天蓝强调控件 |
| 强调二 | #ffd6e8 | blush pink | 樱粉背景光 |

- 规律：高明度底上飘 2-3 团彩色柔渐变（冰蓝 #bfd8ff 与樱粉）当「景深背景」；玻璃层 = 大半径模糊 + 半透明乳白 + 1px 亮边 + 内侧顶高光；文字永远石墨深色保证可读；彩色只活在背景与强调控件。

## 四、光线模型

- 模型：高角度晨光 + 玻璃上缘镜面高光线；背景彩雾提供环境反光。
- 英文描述词：soft morning key light, top-edge specular glint, large-radius soft drop shadows, colorful ambient bounce from backdrop。
- 调色名：morning-glass-highkey。

## 五、质感与年代伪影

- 磨砂模糊 3 档（heavy backdrop blur）、折射 2 档（gentle edge refraction bending the backdrop）、镜面高光 2 档（specular edge glints）、噪点 0-1 档。
- 边缘品质：大圆角玻璃轮廓 + 1px 半透明白描边，层与层错位悬浮；做旧等级：无。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：16:9；中央 1-2 块主玻璃面板 + 边缘小控件层叠。
- 铁律：背景彩雾光斑对角分布；元素间保持大呼吸距；玻璃层叠不超过三层。
- 整体像悬浮在浅空间里的静物摆拍。

## 七、图形与材质语言

- 大圆角玻璃面板与胶囊按钮、细线风格图标；层与层错位悬浮制造空间进深。
- 材质隐喻：清晨的磨砂玻璃与露水——光被折射、被弯曲、被当作材质本身。

## 八、媒介宣称

- mediumClaim：real-time rendered frosted glass material, high-key glassmorphism interface with soft refraction。
- 表面处理：磨砂半透明面 + 镜面边缘高光，禁平面不透明卡片。

## 九、字体图文

- 标题：SF Pro / 苹方 Medium（系统级人文无衬线）；正文：苹方 Regular / 思源黑体 Light。
- 图内文字政策：图像生成默认 no text；控件文字由渲染层以石墨深色排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "light glassmorphism interface scene, frosted translucent milky-white glass panels floating over a bright airy backdrop of soft sky blue #bfd8ff and blush pink #ffd6e8 gradient glows on a pale #eef2f9 ground, delicate specular edge highlights and gentle refraction bending the backdrop, large rounded corners and capsule buttons, graphite #1c1c1e text with azure #0a84ff accent controls, layered floating depth with soft large-radius shadows, morning daylight mood, dewdrop clarity, premium minimal operating-system aesthetic, high-key luminous palette"
- 负面短语："no dark background, no night mode, no neon cyberpunk glow, no nature photography collage, no water droplets on grass, no heavy borders, no flat opaque cards, no low-key moody lighting, no grunge texture, no watermark"
- 色板行："Palette: mist white #eef2f9, milky glass #ffffff, ice blue glow #bfd8ff, blush pink glow #ffd6e8, azure accent #0a84ff, graphite text #1c1c1e"
- 冲突禁词：dark background / night mode / neon / nature photography / heavy borders / grunge。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：晨光呼吸派——power2.inOut 轻柔顺滑，永远比想象慢半拍。
- 入场：ent-rise 玻璃面板自下缓缓浮起、ent-blur-focus 磨砂由浊转清。
- 氛围：amb-breathing 玻璃层微幅起伏、amb-parallax-drift 背景彩雾缓慢漂移；cho-parallax-layers 层叠视差进深。
- 强调与转场：emp-highlight-sweep 边缘镜面扫光点睛；trn-defocus-dissolve 玻璃虚化换景、trn-match-carry 控件浮层跨镜延续。
- 禁忌：急促弹跳、硬切闪屏、玻璃抖动。

## 十二、禁止项与验收清单

- 禁止暗底化；禁止玻璃层叠超过三层；禁止彩色文字；禁止自然摄影拼贴背景；禁止取消边缘高光与折射。
- [ ] 1. 底为晨雾白 #eef2f9 高调明亮，无暗夜元素。
- [ ] 2. 玻璃面板有 1px 亮边与上缘镜面高光。
- [ ] 3. 背景为抽象彩雾光斑（冰蓝/樱粉），非摄影。
- [ ] 4. 文字全部石墨深色，可读性无损。
- [ ] 5. 并排缩略图与已验收帧同属一块「清晨的磨砂玻璃」。
`,
    builtIn: true,
  },
  {
    id: 'web-digital-garden',
    name: '数字花园笔记页',
    nameEn: 'Digital Garden Sketchnote',
    category: '网站美学',
    description:
      '翻开某个聪明朋友的公开笔记本：衬线正文排得像好书，段落间插着一张歪歪扭扭的粉彩小图，链接下画着手绘波浪线——知识是长出来的，不是发表出来的。精致排印为骨架、手绘图示为插花；暖、亲切、书房窗边的安静热情。',
    suitableFor: '学习科学与知识管理、心智模型与思维工具、编程/技术概念图解、认知心理学、第一人称笔记式讲解',
    palette: {
      bg: '#faf8f4',
      primary: '#1a1a1a',
      secondary: '#a5d8ff',
      accent: ['#04a4ba', '#ffec99'],
    },
    fonts: { display: '思源宋体 SemiBold（书卷标题）+ Excalifont 风手写标签', body: '思源宋体 Regular / Literata（衬线正文）' },
    mood: ['亲切', '好奇', '安静热情', '书房窗边'],
    forbidden: [
      '禁止把整页画成白板（手绘只是正文的插花，排印才是骨架）',
      '禁止粉彩填色超过三种',
      '禁止青蓝强调挪作大面积底色',
      '禁止手绘线太工整（闭合完美即失去笔记感）',
      '禁止深色模式化（奶油纸的暖是身份证）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '笔记本手写派：power1.inOut 轻手轻脚，手绘元素以描画节奏出现，像有人边讲边画给你看',
      entranceStyle: '逐笔描画（ent-draw-on）歪抖图示当场画出来 + 文字级联（ent-text-cascade）正文如翻页浮现，成长徽章 ent-pop-scale 轻巧冒芽',
      transitionStyle: '遮罩擦除（trn-wipe-mask）如翻过一页笔记 + 间白呼吸拍（trn-ma-beat）段落间静一拍',
      notes:
        '链接 emp-underline-draw 手绘波浪线描画、重点 emp-highlight-sweep 荧光笔扫过；正文 txt-word-by-word 随旁白逐词点亮；图示数据 dat-tame-reveal 克制揭示',
    },
    mediumClaim: 'refined webpage typography with hand-drawn sketchnote diagrams, warm paper grain and pastel fills',
    texture: {
      heroTexture: '2-3px 歪抖手绘线与轻微边缘留隙的粉彩平涂',
      secondary: ['细腻纸纹（subtle paper grain）', '荧光笔半透明高亮条'],
      grainLevel: 1,
      grainPromptWord: 'subtle paper grain',
      edgeQuality: '不闭合的歪抖手绘轮廓混搭精致排印直线',
      agingLevel: 'none（是新写的笔记而非旧档案）',
    },
    lighting: {
      model: '无光照模型，纸面均匀明亮如窗边自然光（flat daylight page）',
      shadow: '无阴影；强调靠荧光笔黄半透明条而非光影',
      gradeName: 'cream-paper-daylight',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'digital garden webpage aesthetic, warm cream paper #faf8f4 ground with an elegant serif body-text column, hand-drawn sketchy diagrams with wobbly rounded rectangles and imperfect arrows in dark ink #1a1a1a, flat pastel fills of powder blue #a5d8ff and soft yellow #ffec99, a single teal #04a4ba accent for links and highlights, small botanical growth icons as metadata badges, handwritten annotation labels, translucent highlighter strokes, friendly personal-notebook mood, generous book-like margins, mixed refined typography and casual sketches, subtle paper grain, cozy intellectual warmth',
      negativePrompt:
        'no whiteboard marker live-drawing, no stick figures presenting, no dark mode, no corporate flat illustration, no neon colors, no heavy outlines everywhere, no cluttered layout, no photorealism, no 3D render, no chalkboard, no watermark',
      paletteLine:
        'Palette: cream paper #faf8f4, ink #1a1a1a, teal accent #04a4ba, sketch red #e03131, pastel blue #a5d8ff, highlighter yellow #ffec99',
      bannedWords: ['whiteboard', 'stick figures', 'dark mode', 'neon', 'photorealism', 'chalkboard'],
    },
    rendering: {
      cssVars: {
        '--bg': '#faf8f4',
        '--primary': '#1a1a1a',
        '--secondary': '#a5d8ff',
        '--accent': '#04a4ba',
        '--accent-2': '#ffec99',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：数字花园笔记页（web-digital-garden）v1.0

## 一、风格宣言

- 第一眼感觉：翻开某个聪明朋友的公开笔记本：衬线正文排得像好书，段落间插着一张歪歪扭扭的粉彩小图，链接下画着手绘波浪线——知识是长出来的，不是发表出来的。
- 来源考证：digital garden 运动 2020 年前后成型——公开生长、非线性链接的个人知识库。视觉标杆：Maggie Appleton 的花园站（https://maggieappleton.com ，设计师/人类学研究者，奶油纸底 + 青蓝强调 #04a4ba + 种子→嫩芽→常青的成长阶段图标 + 手绘插图与正文混排）；工具端 Excalidraw（https://excalidraw.com ，2020 年开源虚拟白板，歪抖矩形 + 粉彩填色成为互联网默认「手绘图示」语言）；Obsidian 社区（https://obsidian.md ）把双向链接笔记美学扩散为一代知识工作者的日常。
- 一句话 DNA：精致排印正文为骨架、歪抖手绘图示为插花的阅读页双语混排。
- 温度与性格：暖｜亲切、好奇、书房窗边的安静热情。
- 适用：学习科学与知识管理、心智模型、编程概念图解、认知心理学、第一人称笔记式讲解；不适用：权威发布、冷峻科技、高奢产品题材。

## 二、复刻钥匙

1. 精致排印正文 + 歪抖手绘图示的双语混排——排印是骨架，手绘只是插花。
2. 奶油纸底 #faf8f4 + 唯一青蓝强调 #04a4ba + 2-3 粉彩填色。
3. 成长隐喻徽章（种子/嫩芽/树）与荧光笔高亮的「笔记本仪式」。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #faf8f4 | cream paper | 奶油纸底 |
| 主色 | #1a1a1a | ink | 墨字与手绘描线 |
| 次色 | #a5d8ff | pastel blue | 粉彩蓝填色 |
| 强调一 | #04a4ba | teal | 青蓝链接与徽章 |
| 强调二 | #ffec99 | highlighter yellow | 荧光笔高亮 |

- 规律：纸白 + 墨字是正文骨架；青蓝只给链接、高亮与成长图标；手绘图示限用 2-3 个粉彩填色 + 深墨描线；手绘红 #e03131 只做圈注不做大面积。

## 四、光线模型

- 模型：无光照模型；纸面均匀明亮如窗边自然光；高亮用荧光笔黄色半透明条。
- 英文描述词：flat daylight page, translucent highlighter strokes, no shading。
- 调色名：cream-paper-daylight。

## 五、质感与年代伪影

- 纸纹 1 档（subtle paper grain）、手绘抖动 2 档（wobbly hand-drawn stroke jitter）、粉彩平涂 1 档（flat pastel fills with slight edge gaps）。
- 边缘品质：不闭合的歪抖手绘轮廓混搭精致排印直线；做旧等级：无——是新写的笔记而非旧档案。
- 年代伪影：无。

## 六、画幅与构图律

- 画幅：纵向阅读页；单栏正文 60-70 字符宽居中。
- 铁律：手绘图示以「插花」方式嵌在段落间、比正文窄；旁注与成长徽章挂在页缘；留白像书的天头地脚。
- 页面上松下松，阅读节奏由段落与图示交替驱动。

## 七、图形与材质语言

- 2-3px 歪抖手绘线：不闭合的矩形、弯曲的箭头、手写标签；小植物图标（种子/嫩芽/树）做元数据徽章；圆角与直角随手笔混用。
- 材质隐喻：好书的纸页 + 铅笔盒里的马克笔——印刷与手写的合奏。

## 八、媒介宣称

- mediumClaim：refined webpage typography with hand-drawn sketchnote diagrams, warm paper grain and pastel fills。
- 表面处理：哑光纸面 + 半透明荧光笔条，禁光泽渲染。

## 九、字体图文

- 标题与正文：思源宋体 / Literata（书卷衬线）；手写标签：Excalifont 风手写体。
- 图内文字政策：图像生成默认 no text；手写标签与旁注由渲染层贴装。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "digital garden webpage aesthetic, warm cream paper #faf8f4 ground with an elegant serif body-text column, hand-drawn sketchy diagrams with wobbly rounded rectangles and imperfect arrows in dark ink #1a1a1a, flat pastel fills of powder blue #a5d8ff and soft yellow #ffec99, a single teal #04a4ba accent for links and highlights, small botanical growth icons as metadata badges, handwritten annotation labels, translucent highlighter strokes, friendly personal-notebook mood, generous book-like margins, mixed refined typography and casual sketches, subtle paper grain, cozy intellectual warmth"
- 负面短语："no whiteboard marker live-drawing, no stick figures presenting, no dark mode, no corporate flat illustration, no neon colors, no heavy outlines everywhere, no cluttered layout, no photorealism, no 3D render, no chalkboard, no watermark"
- 色板行："Palette: cream paper #faf8f4, ink #1a1a1a, teal accent #04a4ba, sketch red #e03131, pastel blue #a5d8ff, highlighter yellow #ffec99"
- 冲突禁词：whiteboard / stick figures / dark mode / neon / photorealism / chalkboard。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：笔记本手写派——power1.inOut 轻手轻脚，像有人边讲边画给你看。
- 入场：ent-draw-on 歪抖图示当场逐笔画出、ent-text-cascade 正文如翻页浮现；成长徽章 ent-pop-scale 轻巧冒芽。
- 强调：emp-underline-draw 链接手绘波浪线描画、emp-highlight-sweep 荧光笔扫过重点；正文 txt-word-by-word 随旁白逐词点亮。
- 转场与数据：trn-wipe-mask 如翻过一页笔记、trn-ma-beat 段落间静一拍；图示数据 dat-tame-reveal 克制揭示。
- 禁忌：白板式满屏乱画、弹跳卖萌、深色反转。

## 十二、禁止项与验收清单

- 禁止把整页画成白板；禁止粉彩填色超过三种；禁止青蓝强调挪作大面积底色；禁止手绘线太工整；禁止深色模式化。
- [ ] 1. 底为奶油纸 #faf8f4，正文排印精致如书。
- [ ] 2. 手绘图示歪抖不闭合，只做段落间插花。
- [ ] 3. 唯一青蓝强调用于链接/高亮/成长图标。
- [ ] 4. 粉彩填色不超过三种，红色仅圈注。
- [ ] 5. 并排缩略图与已验收帧同属一本「公开笔记本」。
`,
    builtIn: true,
  },
]
