import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 L：科幻视觉传统 10 式（sf- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集L-科幻视觉.md
// promptKit.styleSuffix 逐字取自报告，为锁定区禁止同义改写；
// 在世艺术家（Chris Foss、Rick Guidice、Don Davis 等）已按报告点名纪律以属性词规避，
// 已故大师（Syd Mead、Moebius、Beksinski）与机构/公有领域风格（NASA、JPL）可点名。
// design 为 12 章 DESIGN.md：来源考证进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格库写入代理填充；聚合入口在 lib/library/style-seeds.ts。

export const SCIFI_VISIONS_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'sf-gouache-futurism',
    name: '米德水粉未来',
    nameEn: 'Syd Mead Gouache Futurism',
    category: '科幻视觉',
    description:
      '光洁弧面的载具停在镜面广场上，粉彩天空的颜色顺着车身弧线流动——未来像刚出厂一样干净、乐观、买得起。水粉手绘的企业级精密未来，镜面反射带与时髦小人是身份证。',
    suitableFor: '城市规划与未来交通、工业设计史、能源基建、载具工程、技术乐观主义思潮史',
    palette: {
      bg: '#F4EFE6',
      primary: '#3E5C7A',
      secondary: '#C9D6E4',
      accent: ['#E8A45C', '#B23A30'],
    },
    fonts: { display: '思源黑体 Medium（Eurostile 式工业未来感）', body: '思源黑体 Light' },
    mood: ['乐观', '企业级精密', '光洁', '技术自信'],
    forbidden: [
      '禁止污渍与锈蚀（他的未来永远刚出厂）',
      '禁止密集管线堆料（greeble 是巨舰路线，不是米德）',
      '禁止霓虹夜景压倒画面（那是赛博朋克的领地）',
      '禁止松散笔触与描边（水粉必须磨到看不见笔痕）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '游廊巡航派：power2.inOut 长镜头匀速滑行，落位干净零过冲，位移舒展如展厅巡礼',
      entranceStyle: '方向滑入（ent-slide-fade）沿水平轨道优雅入场 + 聚焦入场（ent-blur-focus）如镜头对上光洁车身',
      transitionStyle: '整屏世界横移（trn-world-pan）+ 推镜穿越（trn-zoom-through）驶向下一座光洁广场',
      notes: '运镜以 cam-pan 水平舒展与 cam-push-in 缓推为主；群组展示走 cho-parallax-layers 前中后景分层滑动；镜面反射带用 amb-parallax-drift 缓慢流动',
    },
    mediumClaim: 'polished gouache concept painting, crisp speculars, reflective color banding',
    texture: {
      heroTexture: '水粉磨到看不见笔痕的镜面弧面，天空色以反射带流过车身',
      secondary: ['锐利近白的高光', '透明不发黑的暗部反弹色'],
      grainLevel: 1,
      grainPromptWord: 'clean surface, subtle paper tooth',
      edgeQuality: '无描边的流线弧面与利落切线（swooping curve + crisp tangent）',
      agingLevel: 'none（未来永远刚出厂）',
    },
    lighting: {
      model: '低角度太阳+锐利高光，天穹漫射补光，镜面地面把场景倒映成双份（low sun with razor-sharp speculars, sky-dome fill light, mirrored ground reflections）',
      shadow: '干净利落的投影，暗部带反弹色、透明不发黑',
      gradeName: 'mead-showroom-clean',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'retro-futurist concept painting in the style of Syd Mead, sleek curved vehicles and megastructures on a mirror-clean plaza, polished gouache rendering with crisp specular highlights, pearl white and chrome surfaces reflecting bands of amber sunset and cool blue sky, wide-angle low viewpoint making machines monumental, elegant tiny figures in fashionable uniforms for scale, optimistic corporate future mood, smooth immaculate gradients, precise industrial-design draftsmanship, expansive horizontal composition with a clean utopian skyline, everything factory-new and gleaming, 1970s-80s visual futurism',
      negativePrompt:
        'no grime, no rust, no dystopian decay, no cluttered greebles, no neon cyberpunk night, no rough sketch lines, no heavy outlines, no photo camera artifacts, no muted dirty palette, no text, no watermark',
      paletteLine:
        'Palette: pearl white #F4EFE6, chrome silver blue #C9D6E4, sky dome blue #8FB8D8, sunset amber #E8A45C, steel teal #3E5C7A, accent red #B23A30',
      bannedWords: ['grime', 'rust', 'dystopian decay', 'greebles', 'neon night', 'heavy outlines'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4EFE6',
        '--primary': '#3E5C7A',
        '--secondary': '#C9D6E4',
        '--accent': '#E8A45C',
        '--accent-2': '#B23A30',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：米德水粉未来（sf-gouache-futurism）v1.0

## 一、风格宣言

- 第一眼感觉：光洁弧面的载具停在镜面广场上，粉彩天空的颜色顺着车身弧线流动——未来像刚出厂一样干净、乐观、买得起。
- 来源考证：Syd Mead（1933-2019，已故可点名），自称「视觉未来学家」的美国工业设计师：洛杉矶 Art Center 毕业后为福特前瞻造型室、US Steel、飞利浦绘制企业未来愿景，后进入电影业——《星际迷航：无限太空》（1979）、《银翼杀手》（1982）、《创》（1982）、《2010》（1984）、《异形 2》（1986）皆出其手；终生以水粉作画，名言「科幻是提前到账的现实」。参考：sydmead.com/biography；en.wikipedia.org/wiki/Syd_Mead。
- 一句话 DNA：水粉手绘的企业级崭新未来——天空的颜色必须「流」在镜面车身上。
- 温度与性格：中性偏暖｜乐观、企业级精密、优雅的技术自信。
- 适用：未来交通、工业设计史、能源基建、载具工程、技术乐观主义思潮史；不适用：废土做旧与暗黑压抑题材。

## 二、复刻钥匙

1. 镜面弧面+彩色反射带——天空与落日的颜色必须以色带形式流动在车身弧面上。
2. 广角低视点+舒展地平线的纪念碑构图，把载具与建筑拍成丰碑。
3. 时髦小人只做比例尺与生活气，广场一尘不染。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F4EFE6 | pearl white | 珍珠白车体与画面底 |
| 主色 | #3E5C7A | steel teal | 钢青压秤与文字 |
| 次色 | #C9D6E4 | chrome silver blue | 铬银蓝反射面 |
| 强调一 | #E8A45C | sunset amber | 落日琥珀反射带 |
| 强调二 | #B23A30 | accent red | 一屏一处的点缀红 |

- 规律：大面积高明度中性面（白/银）承接天空色的反射带；天穹蓝 #8FB8D8 作辅助；强调色一屏一处；高光锐利近白，暗部透明不发黑。

## 四、光线模型

- 模型：低角度太阳+锐利高光，天穹漫射补光，镜面地面把场景倒映成双份。
- 英文描述词：low sun with razor-sharp speculars, sky-dome fill light, mirrored ground reflections doubling the scene, clean shadows with bounced color。
- 调色名：mead-showroom-clean。

## 五、质感与年代伪影

- 水粉平滑渲染 3 档（polished gouache rendering）、镜面反射 3 档（mirror reflections with colored bands）、颗粒 0-1 档（clean surface, subtle paper tooth）。
- 边缘品质：无描边的流线弧面与利落切线；做旧等级：无——未来永远刚出厂。
- 年代伪影：无（年代感来自造型语言而非画面损耗）。

## 六、画幅与构图律

- 画幅：水平舒展的宽银幕横幅。
- 铁律：广角低视点把载具/建筑拍成纪念碑；地平线干净、天空占三分之一以上。
- 前景人物群小而分散；一屏一个主角体量，天际线干净乌托邦。

## 七、图形与材质语言

- 流线弧面与利落切线的组合；载具宽扁低趴、建筑悬挑舒展。
- 人物小而时髦（制服、晚礼服），只做比例尺。
- 材质隐喻：珍珠漆、镀铬、抛光石材——一切平滑到看不见笔痕。

## 八、媒介宣称

- mediumClaim：polished gouache concept painting, crisp speculars, reflective color banding。
- 表面处理：gloss 镜面高反射，禁磨砂做旧与粗糙笔触。

## 九、字体图文

- 标题：思源黑体 Medium（Eurostile 式工业未来感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以干净几何字排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "retro-futurist concept painting in the style of Syd Mead, sleek curved vehicles and megastructures on a mirror-clean plaza, polished gouache rendering with crisp specular highlights, pearl white and chrome surfaces reflecting bands of amber sunset and cool blue sky, wide-angle low viewpoint making machines monumental, elegant tiny figures in fashionable uniforms for scale, optimistic corporate future mood, smooth immaculate gradients, precise industrial-design draftsmanship, expansive horizontal composition with a clean utopian skyline, everything factory-new and gleaming, 1970s-80s visual futurism"
- 负面短语："no grime, no rust, no dystopian decay, no cluttered greebles, no neon cyberpunk night, no rough sketch lines, no heavy outlines, no photo camera artifacts, no muted dirty palette, no text, no watermark"
- 色板行："Palette: pearl white #F4EFE6, chrome silver blue #C9D6E4, sky dome blue #8FB8D8, sunset amber #E8A45C, steel teal #3E5C7A, accent red #B23A30"
- 冲突禁词：grime / rust / dystopian decay / greebles / neon night / heavy outlines。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：游廊巡航派——power2.inOut 长镜头匀速滑行，落位干净零过冲。
- 入场：ent-slide-fade 水平轨道滑入、ent-blur-focus 对焦亮相；转场：trn-world-pan 整屏横移、trn-zoom-through 推镜穿越。
- 运镜：cam-pan 水平舒展、cam-push-in 缓推；分层展示 cho-parallax-layers；反射带 amb-parallax-drift 缓慢流动。
- 禁忌：手持晃动、快切、弹性过冲。

## 十二、禁止项与验收清单

- 禁止污渍锈蚀；禁止密集管线堆料；禁止霓虹夜景压场；禁止松散笔触与描边。
- [ ] 1. 车身/建筑弧面上有清晰的天空色反射带。
- [ ] 2. 吸管抽查高光近白、暗部透明不发黑。
- [ ] 3. 广角低视点，主体呈纪念碑感，地平线干净。
- [ ] 4. 画面无锈迹、无磨损、无堆料。
- [ ] 5. 缩略图并排看仍是「刚出厂的未来」。
`,
    builtIn: true,
  },
  {
    id: 'sf-striped-megaship',
    name: '条纹巨舰喷枪',
    nameEn: 'Striped Megaship Airbrush',
    category: '科幻视觉',
    description:
      '一艘涂着红白警示条纹的工业巨舰斜插过混浊星云——像一头悬浮在太空里的鲸鱼油轮，人类小到根本不在画里。高饱和涂装图形与灰浊星云的饱和度对撞，磅礴野性的机械乐观。',
    suitableFor: '航天工程的尺度感、星际航行与推进原理、小行星采矿、超重型运载与物流、科幻文学史',
    palette: {
      bg: '#46586B',
      primary: '#EDE4D4',
      secondary: '#8A5FA8',
      accent: ['#D93B2A', '#F2B833'],
    },
    fonts: { display: '思源黑体 Bold（工业模版字/危险标识感）', body: '思源黑体 Regular' },
    mood: ['磅礴', '工业', '野性', '机械乐观'],
    forbidden: [
      '禁止素色舰体（条纹/格纹涂装是身份证）',
      '禁止流线光洁极简（那是米德）',
      '禁止人物入前景（尺度感靠「无人」成立）',
      '禁止纯黑真空背景（必须有浊色星云托底）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '吨位漂移派：power1.inOut 超长时值缓动，巨物起步与停驻都拖着惯性，绝不轻快',
      entranceStyle: '巨舰以 ent-rise 缓慢升入画面 + ent-blur-focus 从星云尘雾中对焦浮现',
      transitionStyle: '缓慢世界平移（trn-world-pan）扫过舰体 + 散焦叠化（trn-defocus-dissolve）沉入星云',
      notes: '镜头用 cam-pull-back 缓慢拉远揭示吨位、cam-pan 沿舰体巡航；背景星云走 amb-float-drift 缓慢漂移；禁止任何弹跳与快切',
    },
    mediumClaim: 'airbrushed acrylic painting, hazy cloudscapes, dense hull greebles',
    texture: {
      heroTexture: '喷枪渐变的高饱和涂装舰体，条纹与棋盘格图形覆盖鲸形体量',
      secondary: ['浊色星云大气尘雾', '密集工业面板细节（尾鳍、吊舱、龙门架、天线）'],
      grainLevel: 1,
      grainPromptWord: 'airbrushed acrylic texture',
      edgeQuality: '无描边喷枪渲染，圆钝有机的「腹部」轮廓',
      agingLevel: '工业使用感的涂装，但非锈蚀',
    },
    lighting: {
      model: '单一戏剧主光斜扫舰体，星云环境辉光托底，饱和涂装亮在灰浊宇宙前（single dramatic key light raking across the hull, nebula ambient glow）',
      shadow: '沿舰体拉出的长而柔的影子',
      gradeName: 'megaship-nebula-murk',
    },
    eraArtifacts: ['70s 平装书封喷枪画的胶印质感'],
    promptKit: {
      styleSuffix:
        '1970s British space opera book cover airbrush painting, a colossal industrial starship with bold red and white hazard stripes and checkerboard livery, rounded whale-like hull bristling with mechanical pods, gantries and panel detail, drifting through murky ochre and violet nebula clouds, smooth airbrush gradients, single dramatic key light casting long soft shadows across the hull, low heroic camera angle, no human figures, saturated graphic paintwork against desaturated cosmic haze, monumental gas-tanker grandeur, retro sci-fi paperback energy, gouache and airbrush texture',
      negativePrompt:
        'no plain unpainted hull, no sleek minimalism, no human close-up, no clean vector shapes, no pitch-black empty space, no neon grid, no photorealistic CGI render, no cartoon outlines, no text, no watermark',
      paletteLine:
        'Palette: stripe vermilion #D93B2A, hazard yellow #F2B833, hull cream #EDE4D4, space grey blue #46586B, nebula violet #8A5FA8, asphalt brown #26221E',
      bannedWords: ['plain hull', 'sleek minimalism', 'human close-up', 'vector shapes', 'pitch-black space', 'neon grid'],
    },
    rendering: {
      cssVars: {
        '--bg': '#46586B',
        '--primary': '#EDE4D4',
        '--secondary': '#8A5FA8',
        '--accent': '#D93B2A',
        '--accent-2': '#F2B833',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.1,
    },
    design: `# DESIGN：条纹巨舰喷枪（sf-striped-megaship）v1.0

## 一、风格宣言

- 第一眼感觉：一艘涂着红白警示条纹的工业巨舰斜插过混浊星云——像一头悬浮在太空里的鲸鱼油轮，人类小到根本不在画里。
- 来源考证：血统出自 1970 年代英国平装书封面工业的巨舰喷枪传统（代表画家 Chris Foss 在世，按点名纪律不入提示词，仅以属性词复刻）：Asimov《基地》Panther 版、E. E. Smith《透镜人》等上千张封面确立「条纹涂装工业巨物」语法，并延伸到佐杜洛夫斯基版《沙丘》（1975）与《异形》《银河护卫队》概念设计，被公认为 70s 太空歌剧硬件美学的奠基。参考：chrisfossart.com；en.wikipedia.org/wiki/Chris_Foss。
- 一句话 DNA：高饱和条纹涂装巨舰 vs 灰浊星云的饱和度对撞。
- 温度与性格：中性｜磅礴、工业、野性的机械乐观。
- 适用：航天工程尺度感、星际航行与推进、小行星采矿、超重型运载、科幻文学史；不适用：人物特写与极简光洁题材。

## 二、复刻钥匙

1. 高饱和条纹/棋盘涂装 vs 灰浊星云的饱和度对撞——涂装图形是身份证。
2. 鲸形圆钝体量+密集工业附件（尾鳍、吊舱、龙门架、天线）。
3. 低角度仰望+巨舰斜插的吨位构图，画面无人。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #46586B | space grey blue | 太空青灰星云底 |
| 主色 | #EDE4D4 | hull cream | 舰体奶白 |
| 次色 | #8A5FA8 | nebula violet | 星云紫 |
| 强调一 | #D93B2A | stripe vermilion | 条纹朱红 |
| 强调二 | #F2B833 | hazard yellow | 危险黄 |

- 规律：舰体是高饱和涂装图形（条纹/棋盘格/巨型编号），背景是灰浊低饱和星云；沥青深褐 #26221E 收暗部；两者的饱和度对撞是身份证。

## 四、光线模型

- 模型：单一戏剧主光斜扫舰体，长而柔的影子，星云环境辉光托底。
- 英文描述词：single dramatic key light raking across the hull, long soft shadows, nebula ambient glow, saturated paintwork lit against desaturated cosmic murk。
- 调色名：megaship-nebula-murk。

## 五、质感与年代伪影

- 喷枪渐变 3 档（smooth airbrush gradients）、大气尘雾 2 档（murky nebula haze）、面板细节 2 档（industrial panel detailing）、颗粒 1 档。
- 边缘品质：无描边喷枪渲染，圆钝有机轮廓；做旧等级：工业使用感涂装，非锈蚀。
- 年代伪影：70s 平装书封喷枪画的胶印质感。

## 六、画幅与构图律

- 巨舰占画面 50-70%、斜对角闯入；低视角仰望强调吨位。
- 小行星与尘云做纵深；无地平线的悬浮感；常见僚舰或拖船衬尺度。
- 铁律：几乎从不画人——尺度感靠「无人」成立。

## 七、图形与材质语言

- 鲸/甲虫轮廓的圆钝「腹部」体量+密集工业附件。
- 材质隐喻：涂装钢板、加压舱体、油轮工业——一头悬浮的机械鲸鱼。

## 八、媒介宣称

- mediumClaim：airbrushed acrylic painting, hazy cloudscapes, dense hull greebles。
- 表面处理：satin 涂装漆面，微光泽非镜面。

## 九、字体图文

- 标题：思源黑体 Bold（工业模版字/危险标识感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；舰体编号类图形由渲染层以模版字排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1970s British space opera book cover airbrush painting, a colossal industrial starship with bold red and white hazard stripes and checkerboard livery, rounded whale-like hull bristling with mechanical pods, gantries and panel detail, drifting through murky ochre and violet nebula clouds, smooth airbrush gradients, single dramatic key light casting long soft shadows across the hull, low heroic camera angle, no human figures, saturated graphic paintwork against desaturated cosmic haze, monumental gas-tanker grandeur, retro sci-fi paperback energy, gouache and airbrush texture"
- 负面短语："no plain unpainted hull, no sleek minimalism, no human close-up, no clean vector shapes, no pitch-black empty space, no neon grid, no photorealistic CGI render, no cartoon outlines, no text, no watermark"
- 色板行："Palette: stripe vermilion #D93B2A, hazard yellow #F2B833, hull cream #EDE4D4, space grey blue #46586B, nebula violet #8A5FA8, asphalt brown #26221E"
- 冲突禁词：plain hull / sleek minimalism / human close-up / vector shapes / pitch-black space / neon grid。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：吨位漂移派——power1.inOut 超长时值缓动，起步与停驻都拖着惯性。
- 入场：ent-rise 缓慢升入、ent-blur-focus 从尘雾中对焦；转场：trn-world-pan 扫过舰体、trn-defocus-dissolve 沉入星云。
- 运镜：cam-pull-back 拉远揭示吨位、cam-pan 沿舰体巡航；星云 amb-float-drift 缓慢漂移。
- 禁忌：弹跳、快切、轻快节奏——巨物的每一次移动都要有惯性。

## 十二、禁止项与验收清单

- 禁止素色舰体；禁止流线极简；禁止人物入前景；禁止纯黑真空背景。
- [ ] 1. 舰体有清晰的条纹/棋盘涂装图形。
- [ ] 2. 背景为浊色星云，非纯黑真空。
- [ ] 3. 低角度仰望，巨舰斜插画面且占比 50% 以上。
- [ ] 4. 画面无人物前景，尺度靠僚舰或小行星衬托。
- [ ] 5. 吸管抽查：涂装饱和度明显高于背景星云。
`,
    builtIn: true,
  },
  {
    id: 'sf-moebius-crystal-desert',
    name: '莫比斯水晶荒漠',
    nameEn: 'Moebius Crystal Desert',
    category: '科幻视觉',
    description:
      '细墨线勾出的粉橙荒漠上漂着水晶晶簇，一位白翼骑士掠过蘑菇岩——天空干净得像梦刚醒，逻辑已经不适用了。极细呼吸线+粉彩平涂的法式科幻梦游。',
    suitableFor: '意识与梦的神经科学、结晶学与矿物、荒漠地质奇观、想象力与创造力、科幻美学史',
    palette: {
      bg: '#F7F0E0',
      primary: '#E8834E',
      secondary: '#8FD0DE',
      accent: ['#9C6BB8', '#C84A38'],
    },
    fonts: { display: '思源宋体 Light（法漫手写细线感）', body: '思源黑体 Light' },
    mood: ['梦游', '冥想', '无言自由', '粉彩'],
    forbidden: [
      '禁止厚涂与写实光影（线与平涂承担一切）',
      '禁止暗黑浊色（明快粉彩是本体）',
      '禁止密集排线（点画只做零星过渡）',
      '禁止把线画成等宽机械线（呼吸感是与游戏转译的分界线）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '梦游漂浮派：sine.inOut 呼吸般的缓动，一切位移轻得没有重量，像梦里滑行',
      entranceStyle: '线稿描画入场（ent-draw-on）让细线自己长出来 + ent-blur-focus 从留白中浮现',
      transitionStyle: '色彩延续转场（trn-color-carry）粉彩色相接力 + 图形匹配（trn-graphic-match）晶簇形状衔接',
      notes: '悬浮物常驻 amb-float-drift 失重漂移；镜头 cam-pan 缓慢横移扫过荒漠地平线；强调用 emp-moving-hold 微动保持而非脉冲',
    },
    mediumClaim: 'fine pen linework with flat pastel fills, delicate gradient skies, French comic album print',
    texture: {
      heroTexture: '0.5-1px 极细钢笔线带手写呼吸，粉彩平涂承担体积',
      secondary: ['天空一道水彩式微渐变', '零星点画过渡与细腻纸纹'],
      grainLevel: 0,
      grainPromptWord: 'flat pastel fills, delicate paper tooth',
      edgeQuality: '极细呼吸线（比游戏化清线更细更活），排线极少',
      agingLevel: 'none（明快干净如梦刚醒）',
    },
    lighting: {
      model: '明亮均匀的白昼光，几乎无影，色彩本身承担空间与纵深（bright even daylight, almost shadowless, color carries depth）',
      shadow: '偶发的硬边漫画影，克制使用',
      gradeName: 'moebius-pastel-noon',
    },
    eraArtifacts: ['法国漫画专辑印刷质感（Metal Hurlant 时代）'],
    promptKit: {
      styleSuffix:
        'surreal desert dreamscape in the style of Moebius, delicate fine ink linework with flat pastel color fills, pink and orange mesas, giant crystal clusters and mushroom rocks floating above clean dunes, a lone robed wanderer or white pterodactyl rider crossing the emptiness, vast sky with subtle watercolor gradient, bright even daylight with almost no shadows, sparse stipple shading, luminous candy-pastel palette with one unreal hue shift, French comic album aesthetic, meditative dream logic, generous negative space, crisp precise contours that still breathe like handwriting',
      negativePrompt:
        'no painterly impasto, no realistic lighting, no dark muddy colors, no dense crosshatching, no rigid uniform technical outlines, no gritty texture, no cyberpunk neon, no horror mood, no photorealism, no text, no watermark',
      paletteLine:
        'Palette: desert apricot #F2C98A, mesa orange #E8834E, sky cyan #8FD0DE, cloud white #F7F0E0, crystal violet #9C6BB8, crimson accent #C84A38',
      bannedWords: ['impasto', 'realistic lighting', 'muddy colors', 'dense crosshatching', 'uniform outlines', 'photorealism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F7F0E0',
        '--primary': '#E8834E',
        '--secondary': '#8FD0DE',
        '--accent': '#9C6BB8',
        '--accent-2': '#C84A38',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：莫比斯水晶荒漠（sf-moebius-crystal-desert）v1.0

## 一、风格宣言

- 第一眼感觉：细墨线勾出的粉橙荒漠上漂着水晶晶簇，一位白翼骑士掠过蘑菇岩——天空干净得像梦刚醒，逻辑已经不适用了。
- 来源考证：Jean Giraud（1938-2012，笔名 Moebius，已故可点名）：1975 年共创《Metal Hurlant》杂志与「人形联合」出版社，以《Arzach》（1975-76，白翼手龙骑士的无言漫游）、《密闭车库》（1979）、《伊甸纳世界》确立「细线+平涂+超现实地貌」的法式科幻语法，深刻影响《异形》《第五元素》、宫崎骏与大友克洋；2010 年巴黎卡地亚当代艺术基金会为其办大型回顾展。参考：moebius.fr/A-propos；en.wikipedia.org/wiki/Jean_Giraud。
- 一句话 DNA：极细呼吸线+粉彩平涂+梦逻辑地貌的无言漫游。
- 温度与性格：暖｜梦游、冥想、无言的自由。
- 适用：意识与梦、结晶学与矿物、荒漠地质、想象力与创造力、科幻美学史；不适用：写实光影与暗黑恐怖题材。

## 二、复刻钥匙

1. 极细呼吸线+粉彩平涂+水彩微渐变天空——线要活，不许等宽机械。
2. 水晶/蘑菇岩/悬浮巨石的梦逻辑地貌，重力随时失效。
3. 广袤留白里一个渺小漫游者，一屏允许一次超现实色相跳跃。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F7F0E0 | cloud white | 云白留白底 |
| 主色 | #E8834E | mesa orange | 岩橙地貌主色 |
| 次色 | #8FD0DE | sky cyan | 天青 |
| 强调一 | #9C6BB8 | crystal violet | 晶紫 |
| 强调二 | #C84A38 | crimson accent | 绯红点缀 |

- 规律：粉彩明快无浊色；荒漠杏 #F2C98A 作大面积过渡；大面积平涂+天空一道水彩式微渐变；一屏允许一次超现实色相跳跃（粉色天空、绿色岩石都合法）。

## 四、光线模型

- 模型：明亮均匀的白昼光，几乎无影，色彩本身承担空间与纵深。
- 英文描述词：bright even daylight, almost shadowless, color itself carries space and depth, occasional hard-edged comic shadow used sparingly。
- 调色名：moebius-pastel-noon。

## 五、质感与年代伪影

- 平涂+水彩微渐变 2 档（flat fills with subtle watercolor gradients）、点画 1 档（sparse stipple）、纸纹 1 档、颗粒 0 档。
- 边缘品质：0.5-1px 极细钢笔线带轻微手写呼吸；做旧等级：无。
- 年代伪影：法国漫画专辑印刷质感。

## 六、画幅与构图律

- 广袤地平线+单个渺小漫游者；巨物（晶簇/石拱/浮岩）居画面一侧压阵。
- 大量天空留白；物体违反重力悬浮是常规操作。
- 铁律：留白即呼吸——画面不许被填满。

## 七、图形与材质语言

- 地貌是蘑菇岩、水晶簇、石拱、悬浮巨石等器官化超现实形态。
- 人物是长袍漫游者与飞行骑士，比例渺小。
- 材质隐喻：钢笔墨线、水彩纸、矿物晶面——一切轻盈透气。

## 八、媒介宣称

- mediumClaim：fine pen linework with flat pastel fills, delicate gradient skies, French comic album print。
- 表面处理：matte 纸面哑光，禁厚涂肌理与写实反射。

## 九、字体图文

- 标题：思源宋体 Light（法漫手写细线感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕由渲染层以细线字克制排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "surreal desert dreamscape in the style of Moebius, delicate fine ink linework with flat pastel color fills, pink and orange mesas, giant crystal clusters and mushroom rocks floating above clean dunes, a lone robed wanderer or white pterodactyl rider crossing the emptiness, vast sky with subtle watercolor gradient, bright even daylight with almost no shadows, sparse stipple shading, luminous candy-pastel palette with one unreal hue shift, French comic album aesthetic, meditative dream logic, generous negative space, crisp precise contours that still breathe like handwriting"
- 负面短语："no painterly impasto, no realistic lighting, no dark muddy colors, no dense crosshatching, no rigid uniform technical outlines, no gritty texture, no cyberpunk neon, no horror mood, no photorealism, no text, no watermark"
- 色板行："Palette: desert apricot #F2C98A, mesa orange #E8834E, sky cyan #8FD0DE, cloud white #F7F0E0, crystal violet #9C6BB8, crimson accent #C84A38"
- 冲突禁词：impasto / realistic lighting / muddy colors / dense crosshatching / uniform outlines / photorealism。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：梦游漂浮派——sine.inOut 呼吸般缓动，位移轻得没有重量。
- 入场：ent-draw-on 细线自己长出来、ent-blur-focus 从留白中浮现；转场：trn-color-carry 粉彩色相接力、trn-graphic-match 晶簇形状衔接。
- 运镜：cam-pan 缓慢横移扫过地平线；悬浮物 amb-float-drift 失重漂移；强调 emp-moving-hold 微动保持。
- 禁忌：快切、弹跳、震屏——梦里没有急事。

## 十二、禁止项与验收清单

- 禁止厚涂与写实光影；禁止暗黑浊色；禁止密集排线；禁止等宽机械线。
- [ ] 1. 线宽极细且有手写呼吸，非等宽技术线。
- [ ] 2. 吸管抽查 3 处均为明快粉彩，无浊色。
- [ ] 3. 存在至少一处梦逻辑元素（悬浮物/晶簇/蘑菇岩）。
- [ ] 4. 大量留白，漫游者渺小。
- [ ] 5. 天空有一道水彩式微渐变，其余为平涂。
`,
    builtIn: true,
  },
  {
    id: 'sf-beksinski-surrealism',
    name: '贝克辛斯基暗黑超现实',
    nameEn: 'Beksinski Dystopian Surrealism',
    category: '科幻视觉',
    description:
      '血色雾天下浮出一座由骨骼、筋膜与蛛网长成的教堂，尺度大到让人心里发凉——没有故事，只有一场醒不来的梦。油彩肌理与风化裂纹长出的静默末日崇高，仅限成人向深度专题。',
    suitableFor: '深渊与深海热液、末日情景推演（核冬天/大灭绝）、瘟疫与病理史、宇宙热寂与熵、梦魇与创伤心理学（一律建议分级使用）',
    palette: {
      bg: '#1E1915',
      primary: '#D9C7A4',
      secondary: '#5C6B74',
      accent: ['#8C2A1E', '#C87F42'],
    },
    fonts: { display: '思源宋体 Heavy（碑铭衬线，克制使用）', body: '思源宋体 Regular' },
    mood: ['崇高', '梦魇', '静默末日', '压迫'],
    forbidden: [
      '禁止血腥直给（他的恐怖是崇高与静默，不是猎奇）',
      '禁止任何饱和彩色（全画无一处纯饱和色）',
      '禁止清晰的叙事符号与标题式含义（无题是原则）',
      '禁止卡通化或奇幻辉光',
      '使用警示：仅限成人向/深度专题科普，儿童内容与轻松选题禁用，建议搭配观看提示',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '深渊凝视派：power1.in 极缓起步的单向推进，无回弹无往复，像雾在慢慢逼近',
      entranceStyle: '巨物以 ent-blur-focus 从雾中显形 + ent-mask-reveal 自下而上缓慢揭示',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）沉入雾中 + 落黑转场（trn-dip-black）章节间的深渊停顿',
      notes: '全片只许 cam-push-in 极缓推近巨物与 cam-pull-back 缓慢退离；雾用 amb-breathing 近乎不可察觉的呼吸；禁止快节奏与弹性动效',
    },
    mediumClaim: 'textured oil painting on hardboard, impasto and erosion cracks, fog-swallowed horizon',
    texture: {
      heroTexture: '硬质纤维板上的油彩肌理与细密风化裂纹，构形即质感',
      secondary: ['雾吞噬的地平线', '纤维与侵蚀的有机细节'],
      grainLevel: 1,
      grainPromptWord: 'oil impasto texture, erosion cracks',
      edgeQuality: '无线条——油彩肌理构形，形态是骨骼、织物、蛛丝与废墟的融合体',
      agingLevel: '重度风化——裂纹即构形语言',
    },
    lighting: {
      model: '雾后垂死太阳般的暗弱低光，不见光源，长调渐变（dim low light like a dying sun behind fog, no visible light source）',
      shadow: '无明确投影——明暗溶在雾里，骨白是唯一亮部',
      gradeName: 'beksinski-haze-dirge',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'dystopian surrealist painting in the style of Zdzislaw Beksinski, a colossal cathedral-like structure grown from bone, sinew and cobweb looming over a barren plain, blood-rust and amber haze swallowing the horizon, textured oil on hardboard with cracked weathered impasto surfaces, elongated faceless figures dwarfed by monumental ruins, dim low light like a dying sun behind fog, monochromatic desaturated palette with ivory bone highlights, silent apocalyptic grandeur, oneiric gothic nightmare atmosphere, fine organic detail of fibers and erosion, no legible symbols, painterly fantastic realism',
      negativePrompt:
        'no gore, no blood splatter, no visible wounds, no saturated colors, no cartoon style, no clean vector shapes, no legible text or symbols, no cheerful daylight, no photorealistic camera look, no fantasy glow effects, no text, no watermark',
      paletteLine:
        'Palette: blood rust #8C2A1E, fog amber #C87F42, bone ivory #D9C7A4, scorched umber #4A4238, grey blue fog #5C6B74, abyss black #1E1915',
      bannedWords: ['gore', 'saturated colors', 'cartoon', 'legible symbols', 'cheerful daylight', 'fantasy glow'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1E1915',
        '--primary': '#D9C7A4',
        '--secondary': '#5C6B74',
        '--accent': '#8C2A1E',
        '--accent-2': '#C87F42',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.25,
    },
    design: `# DESIGN：贝克辛斯基暗黑超现实（sf-beksinski-surrealism）v1.0

## 一、风格宣言

- 第一眼感觉：血色雾天下浮出一座由骨骼、筋膜与蛛网长成的教堂，尺度大到让人心里发凉——没有故事，只有一场醒不来的梦。
- 来源考证：Zdzislaw Beksinski（1929-2005，波兰画家，已故可点名）：建筑学出身，1970-80 年代进入自称「幻想时期」（fantastic period）的巅峰——硬质纤维板上的油画，画骨骼长成的教堂、缠满蛛丝的废墟与血色雾天，从不给作品命名，自述「我想拍下梦的照片」。2005 年遇害后，家乡萨诺克历史博物馆依遗嘱成为唯一继承人，常设展 600 余件为全球最大收藏。参考：muzeum.sanok.pl/en/zbiory/zdzislaw-beksinski；en.wikipedia.org/wiki/Zdzislaw_Beksinski。
- 一句话 DNA：单一雾色统治的骨骼建筑梦魇——崇高、静默、无题。
- 温度与性格：冷（画面常是暖雾，情绪却是冰的）｜崇高、梦魇、静默的末日。
- 适用：深渊与深海热液、末日情景推演、瘟疫与病理史、宇宙热寂与熵、梦魇与创伤心理学——一律建议分级使用；不适用：儿童内容与轻松选题（禁用）。

## 二、复刻钥匙

1. 单一雾色统治全画（血红/琥珀/灰蓝三选一）+骨白唯一亮部。
2. 油彩肌理与风化裂纹长出的「生物建筑」——建筑像生物，生物立得像纪念碑。
3. 中央纪念碑构图+极小人形的尺度压迫，地面延伸进雾里没有尽头。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1E1915 | abyss black | 深渊黑底 |
| 主色 | #D9C7A4 | bone ivory | 骨白唯一亮部 |
| 次色 | #5C6B74 | grey blue fog | 灰蓝雾 |
| 强调一 | #8C2A1E | blood rust | 血锈红雾色 |
| 强调二 | #C87F42 | fog amber | 雾琥珀 |

- 规律：一幅只由一种雾色统治（血红/琥珀/灰蓝三选一），万物被同化进雾；焦褐 #4A4238 收中间调；骨白是唯一亮部；全画无一处纯饱和色。

## 四、光线模型

- 模型：雾后垂死太阳般的暗弱低光，不见光源，长调渐变。
- 英文描述词：dim low light like a dying sun behind fog, no visible light source, long tonal gradients, ivory highlights only on bone structures。
- 调色名：beksinski-haze-dirge。

## 五、质感与年代伪影

- 油画肌理 3 档（dense textured oil on hardboard）、风化裂纹 2 档（cracked weathered surfaces）、雾 2 档（atmospheric haze）、颗粒 1 档。
- 边缘品质：无线条——油彩肌理构形；做旧等级：重度风化，裂纹即构形语言。
- 年代伪影：无（画面自身即是时间的侵蚀）。

## 六、画幅与构图律

- 中央纪念碑式巨物+低地平线；近对称的正面性。
- 人形极小或缺席；地面延伸到雾里没有尽头。
- 铁律：无天外之物、无叙事道具——只有巨物、雾与凝视。

## 七、图形与材质语言

- 形态是骨骼、织物、蛛丝、废墟的融合体；人形拉长、残缺、无面目。
- 材质隐喻：骨、筋膜、锈蚀铁、风化石——一切都在缓慢崩解。

## 八、媒介宣称

- mediumClaim：textured oil painting on hardboard, impasto and erosion cracks, fog-swallowed horizon。
- 表面处理：matte 油彩肌理面，禁光滑数码渲染与辉光特效。

## 九、字体图文

- 标题：思源宋体 Heavy（碑铭衬线，克制使用）；正文：思源宋体 Regular。
- 图内文字政策：图像生成严格 no text no symbols（无题是原则）；字幕由渲染层以极简碑铭字排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "dystopian surrealist painting in the style of Zdzislaw Beksinski, a colossal cathedral-like structure grown from bone, sinew and cobweb looming over a barren plain, blood-rust and amber haze swallowing the horizon, textured oil on hardboard with cracked weathered impasto surfaces, elongated faceless figures dwarfed by monumental ruins, dim low light like a dying sun behind fog, monochromatic desaturated palette with ivory bone highlights, silent apocalyptic grandeur, oneiric gothic nightmare atmosphere, fine organic detail of fibers and erosion, no legible symbols, painterly fantastic realism"
- 负面短语："no gore, no blood splatter, no visible wounds, no saturated colors, no cartoon style, no clean vector shapes, no legible text or symbols, no cheerful daylight, no photorealistic camera look, no fantasy glow effects, no text, no watermark"
- 色板行："Palette: blood rust #8C2A1E, fog amber #C87F42, bone ivory #D9C7A4, scorched umber #4A4238, grey blue fog #5C6B74, abyss black #1E1915"
- 冲突禁词：gore / saturated colors / cartoon / legible symbols / cheerful daylight / fantasy glow。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：深渊凝视派——power1.in 极缓起步的单向推进，无回弹无往复。
- 入场：ent-blur-focus 从雾中显形、ent-mask-reveal 自下而上缓慢揭示；转场：trn-defocus-dissolve 沉入雾中、trn-dip-black 深渊停顿。
- 运镜：只许 cam-push-in 极缓推近与 cam-pull-back 缓慢退离；雾 amb-breathing 近乎不可察觉的呼吸。
- 禁忌：快节奏、弹性动效、任何欢快节拍。

## 十二、禁止项与验收清单

- 禁止血腥直给；禁止饱和彩色；禁止叙事符号；禁止卡通化与奇幻辉光。使用警示：仅限成人向/深度专题，建议搭配观看提示。
- [ ] 1. 全画由单一雾色统治，吸管抽查无纯饱和色。
- [ ] 2. 亮部只落在骨白结构上。
- [ ] 3. 巨物居中呈纪念碑正面性，人形极小或缺席。
- [ ] 4. 有可辨的油彩肌理与风化裂纹，无光滑数码感。
- [ ] 5. 画面无可读文字与叙事符号。
`,
    builtIn: true,
  },
  {
    id: 'sf-exoplanet-travel-poster',
    name: '系外行星旅行海报',
    nameEn: 'Visions-of-the-Future Travel Poster',
    category: '科幻视觉',
    description:
      '一张复古旅行海报邀你去双日行星度假——扁平色块的异星地景上站着复古宇航游客，文案一本正经地讲着真实的天文学。JPL 官方系列的幽默乐观与广告级邀请感。',
    suitableFor: '系外行星与宜居带、行星科学、太空旅游与未来畅想、天文发现史、科学传播设计本身',
    palette: {
      bg: '#1E2C4A',
      primary: '#F5EBD5',
      secondary: '#6E9E94',
      accent: ['#D94F30', '#F2C14E'],
    },
    fonts: { display: '方正兰亭圆 Bold（中古旅行海报几何标题）', body: '思源黑体 Regular' },
    mood: ['幽默', '乐观', '广告邀请感', '复古'],
    forbidden: [
      '禁止写实渲染（必须扁平印刷感）',
      '禁止无排印留白的满幅插画（海报版面是身份证）',
      '禁止编造天文奇观（科学卖点必须真实可考——双影、双日、流浪行星的永夜都来自论文）',
      '禁止阴暗惊悚调',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '广告牌节拍派：power2.out 干脆落位，海报元素一层一层拍上画面，明快不拖泥',
      entranceStyle: '剪影地景 ent-slide-fade 分层滑入 + 标题带 ent-mask-reveal 拉幕亮相 + 文字 ent-text-cascade 逐行浮现',
      transitionStyle: '遮罩擦除（trn-wipe-mask）如翻海报 + 图形匹配（trn-graphic-match）双日/环带图形接力',
      notes: '地景分层走 cho-parallax-layers 三层纵深；科学卖点数字用 dat-number-roll 滚动；游客剪影 cho-stagger-list 错峰入画',
    },
    mediumClaim: 'flat screen-print poster illustration, subtle grain, layered silhouettes',
    texture: {
      heroTexture: '扁平色块上统一压着丝网印刷颗粒',
      secondary: ['地景剪影分层推远', '天空柔渐变（muted gradients on skies）'],
      grainLevel: 2,
      grainPromptWord: 'subtle screen-print grain',
      edgeQuality: '无描边扁平色块，天体奇观几何化处理',
      agingLevel: '轻微复古印刷感',
    },
    lighting: {
      model: '图形化风格光——双日双影、间歇泉逆光、极光作扁平色带，无写实渲染（graphic stylized light, double shadows from twin suns）',
      shadow: '双影是科学卖点，剪影层间无写实阴影',
      gradeName: 'jpl-poster-spot-color',
    },
    eraArtifacts: ['丝网印刷颗粒', '20x30 英寸海报印刷版式'],
    promptKit: {
      styleSuffix:
        'retro space travel poster in the style of NASA JPL Visions of the Future series, flat screen-print style illustration, vintage-suited space tourists admiring an alien landscape, twin suns casting double shadows across red dunes, layered silhouette terrain in deep navy, coral orange and cream, subtle print grain, bold vertical poster composition reserving a wide band for title typography, one real scientific wonder staged as the hero attraction, optimistic tourism-advertisement humor, mid-century modern travel poster language, clean graphic shapes with muted gradients, public-domain space age charm',
      negativePrompt:
        'no photorealism, no 3D render, no dark horror mood, no cluttered detail, no neon cyberpunk, no gold ornament borders, no soviet propaganda heroics, no full-bleed scene without typography space, no text, no watermark',
      paletteLine:
        'Palette: deep space navy #1E2C4A, coral orange #D94F30, sand gold #F2C14E, lake teal #6E9E94, cream paper #F5EBD5, midnight violet #33203E',
      bannedWords: ['photorealism', '3D render', 'cluttered detail', 'neon cyberpunk', 'gold ornament', 'full-bleed scene'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1E2C4A',
        '--primary': '#F5EBD5',
        '--secondary': '#6E9E94',
        '--accent': '#D94F30',
        '--accent-2': '#F2C14E',
      },
      grainOverlayOpacity: 0.1,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：系外行星旅行海报（sf-exoplanet-travel-poster）v1.0

## 一、风格宣言

- 第一眼感觉：一张复古旅行海报邀你去双日行星度假——扁平色块的异星地景上站着复古宇航游客，文案一本正经地讲着真实的天文学。
- 来源考证：NASA 喷气推进实验室（JPL）2016 年 2 月发布的官方海报系列《Visions of the Future》（含 2015 年「系外行星旅游局」三张），共 14 张，由 JPL 内部创意团队 The Studio 策划、Invisible Creature 等设计工作室绘制：把开普勒发现的真实系外行星与太阳系目的地画成复古旅行广告——「在 Kepler-16b，你的影子永远有伴」（双恒星双影）、「体验 HD 40307g 的超级地球引力」。公有领域、官方免费下载 20x30 英寸印刷版。参考：jpl.nasa.gov/galleries/visions-of-the-future；jpl.nasa.gov/news/exotic-cosmic-locales-available-as-space-tourism-posters。
- 一句话 DNA：真实天文事实=旅游卖点的中古扁平海报。
- 温度与性格：中性偏暖｜幽默、乐观、广告级的邀请感。
- 适用：系外行星与宜居带、行星科学、太空旅游畅想、天文发现史、科学传播设计；不适用：阴暗惊悚题材与写实渲染需求。

## 二、复刻钥匙

1. 扁平剪影分层+丝网颗粒的中古海报工艺。
2. 「真实天文事实=旅游卖点」的文案构图——必留标题排印带。
3. 每张 3-4 专色的克制色彩制度，标题字色从画面主色中取。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1E2C4A | deep space navy | 深空海军蓝底 |
| 主色 | #F5EBD5 | cream paper | 奶油纸白 |
| 次色 | #6E9E94 | lake teal | 湖青 |
| 强调一 | #D94F30 | coral orange | 珊瑚橙 |
| 强调二 | #F2C14E | sand gold | 沙金 |

- 规律：每张海报锁 3-4 个专色；暗夜紫 #33203E 作备选深底；深底亮景或亮底深景二选一；细颗粒统一压在色块上；标题字色从画面主色中取。

## 四、光线模型

- 模型：图形化风格光——双日双影、间歇泉逆光、极光作扁平色带，无写实渲染。
- 英文描述词：graphic stylized light, double shadows from twin suns, glowing geysers backlit, aurora curtains as flat color bands。
- 调色名：jpl-poster-spot-color。

## 五、质感与年代伪影

- 扁平矢量形 1 档、丝网印刷颗粒 2 档（screen-print grain）、柔渐变 1 档（muted gradients on skies）。
- 边缘品质：无描边扁平色块，天体奇观几何化；做旧等级：轻微复古印刷感。
- 年代伪影：丝网印刷颗粒、20x30 英寸海报印刷版式。

## 六、画幅与构图律

- 竖幅海报；前景游客-中景奇观-远景天体的三层纵深。
- 上或下三分之一留给标题排印带——无排印留白的满幅插画违规。
- 铁律：每张必须有一个真实科学卖点当「景点」。

## 七、图形与材质语言

- 地景剪影分层推远；人物是复古太空服游客剪影（观景、跳伞、骑行）。
- 天体奇观（双日、环带、极光帘、间歇泉）几何化处理。
- 材质隐喻：丝网油墨、海报纸——一切为印刷服务。

## 八、媒介宣称

- mediumClaim：flat screen-print poster illustration, subtle grain, layered silhouettes。
- 表面处理：matte 海报纸面，禁 3D 渲染与写实光影。

## 九、字体图文

- 标题：方正兰亭圆 Bold（中古旅行海报几何标题）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text（标题带留白）；大字标题+小字科学注脚由渲染层排版，是版面部件。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "retro space travel poster in the style of NASA JPL Visions of the Future series, flat screen-print style illustration, vintage-suited space tourists admiring an alien landscape, twin suns casting double shadows across red dunes, layered silhouette terrain in deep navy, coral orange and cream, subtle print grain, bold vertical poster composition reserving a wide band for title typography, one real scientific wonder staged as the hero attraction, optimistic tourism-advertisement humor, mid-century modern travel poster language, clean graphic shapes with muted gradients, public-domain space age charm"
- 负面短语："no photorealism, no 3D render, no dark horror mood, no cluttered detail, no neon cyberpunk, no gold ornament borders, no soviet propaganda heroics, no full-bleed scene without typography space, no text, no watermark"
- 色板行："Palette: deep space navy #1E2C4A, coral orange #D94F30, sand gold #F2C14E, lake teal #6E9E94, cream paper #F5EBD5, midnight violet #33203E"
- 冲突禁词：photorealism / 3D render / cluttered detail / neon cyberpunk / gold ornament / full-bleed scene。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：广告牌节拍派——power2.out 干脆落位，明快不拖泥。
- 入场：ent-slide-fade 剪影分层滑入、ent-mask-reveal 标题带拉幕、ent-text-cascade 文字逐行浮现；转场：trn-wipe-mask 翻海报、trn-graphic-match 图形接力。
- 编排：cho-parallax-layers 三层纵深、cho-stagger-list 游客剪影错峰；数据 dat-number-roll 科学卖点数字滚动。
- 禁忌：写实镜头运动、抖动、恐怖节奏。

## 十二、禁止项与验收清单

- 禁止写实渲染；禁止无排印留白的满幅插画；禁止编造天文奇观；禁止阴暗惊悚调。
- [ ] 1. 画面为扁平剪影分层，压有统一丝网颗粒。
- [ ] 2. 上或下三分之一留有标题排印带。
- [ ] 3. 有一个真实可考的科学卖点当「景点」。
- [ ] 4. 吸管抽查专色不超过 4 个色族。
- [ ] 5. 并排缩略图仍像同一套旅游局海报。
`,
    builtIn: true,
  },
  {
    id: 'sf-space-colony-pastoral',
    name: '太空殖民地田园',
    nameEn: 'Space Colony Pastoral',
    category: '科幻视觉',
    description:
      '田园河谷卷成一个圆筒挂在头顶——70 年代的郊区别墅、农田与云，全都长在太空站的内壁上，阳光从镜面窗带里斜进来。被工程报告背书的田园乌托邦，认真的天真。',
    suitableFor: '太空移民与人工重力、封闭生态系统、巨构工程、人口与资源承载力、未来学与技术预测史',
    palette: {
      bg: '#F2EDDF',
      primary: '#5C7E9E',
      secondary: '#8FAE5C',
      accent: ['#E8C878', '#B8804E'],
    },
    fonts: { display: '思源黑体 Medium（70s 技术报告标题感）', body: '思源宋体 Regular' },
    mood: ['田园乌托邦', '暖阳', '认真的天真', '工程乐观'],
    forbidden: [
      '禁止平直地平线（卷曲上翻的地面是身份证）',
      '禁止反乌托邦破败（这是被工程报告背书的乐观）',
      '禁止空无人烟（野餐与农田是「宜居证据」）',
      '禁止赛博霓虹与玻璃摩天楼（内景是 70s 郊区，不是未来都会）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '周日午后派：sine.inOut 温和漂移，镜头像躺在草地上慢慢转头，处处从容',
      entranceStyle: '田园层 ent-slide-fade 缓入 + 剖面结构 ent-draw-on 如工程图纸画出',
      transitionStyle: '世界平移（trn-world-pan）沿旋转轴巡航 + 匹配承接（trn-match-carry）从外观切入剖面',
      notes: '内景用 cam-pan 沿圆筒轴向缓摇、cam-push-in 推进窗带；云与河流 amb-float-drift 缓慢漂移；工程数据用 dat-line-draw 画出结构层级',
    },
    mediumClaim: '1970s technical-report gouache-acrylic illustration, soft realism, engineering cutaway',
    texture: {
      heroTexture: '水粉丙烯写实渲染的巨构与田园，建筑细节精确',
      secondary: ['卷曲地平线上的柔和大气雾', '复古印刷颗粒'],
      grainLevel: 1,
      grainPromptWord: 'vintage print grain',
      edgeQuality: '无描边写实水粉，巨构是精确的旋转几何（圆筒/环/球+辐条）',
      agingLevel: '70s 技术报告印刷的轻微年代感',
    },
    lighting: {
      model: '明亮乐观的白昼光，镜面窗带投下长条阳光，弯曲内壁充满柔和大气雾（bright optimistic daylight, long mirrored sunlight strips）',
      shadow: '柔和日光影，壳外是深空黑',
      gradeName: 'colony-pastoral-noon',
    },
    eraArtifacts: ['1970s 技术报告印刷颗粒'],
    promptKit: {
      styleSuffix:
        '1970s NASA space settlement concept painting, a pastoral valley landscape curving up and overhead inside a colossal rotating cylinder habitat, suburban houses, farmland, rivers and clouds wrapping along the inner shell, long strips of mirrored sunlight, soft gouache and acrylic realism with fine architectural detail, bright optimistic daylight, tiny picnicking figures for scale, cutaway view exposing megastructure engineering, gentle atmospheric haze along the curved horizon, hopeful space-age utopia mood, meadow greens and sky blues held inside a white structural shell, retro futurism painted for a technical report',
      negativePrompt:
        'no dystopian ruin, no cyberpunk neon, no flat horizon, no empty lifeless interior, no cartoon outlines, no dark horror mood, no modern digital render look, no art nouveau ornament, no text, no watermark',
      paletteLine:
        'Palette: meadow green #8FAE5C, atmosphere blue #A9D3E8, structure white #F2EDDF, sunlight gold #E8C878, deep space blue #5C7E9E, field ochre #B8804E',
      bannedWords: ['dystopian ruin', 'cyberpunk neon', 'flat horizon', 'lifeless interior', 'digital render', 'art nouveau'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F2EDDF',
        '--primary': '#5C7E9E',
        '--secondary': '#8FAE5C',
        '--accent': '#E8C878',
        '--accent-2': '#B8804E',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：太空殖民地田园（sf-space-colony-pastoral）v1.0

## 一、风格宣言

- 第一眼感觉：田园河谷卷成一个圆筒挂在头顶——70 年代的郊区别墅、农田与云，全都长在太空站的内壁上，阳光从镜面窗带里斜进来。
- 来源考证：1975-1977 年 NASA Ames 研究中心与斯坦福大学夏季研究（普林斯顿物理学家 Gerard K. O'Neill 主导）委托绘制的太空殖民地概念画（代表画家 Rick Guidice 与 Don Davis 均在世，按点名纪律不入提示词，以机构风格指称）：伯纳尔球、斯坦福环、奥尼尔双圆筒的外观、剖面与内景——郊区、农田与河流卷在旋转巨构内壁上。NASA 编号档案（如 AC75-1086-1）现为公有领域。参考：nss.org/settlement/nasa/70sArtHiRes/70sArt/art.html；publicdomainreview.org/collection/space-colony-art-from-the-1970s。
- 一句话 DNA：田园地景卷在旋转圆筒内壁的工程报告水粉画。
- 温度与性格：暖｜田园乌托邦、周日下午的未来、认真的天真。
- 适用：太空移民与人工重力、封闭生态系统、巨构工程、资源承载力、未来学史；不适用：反乌托邦与赛博都会题材。

## 二、复刻钥匙

1. 田园地景沿圆筒内壁卷曲上翻、在头顶合拢——弯曲地平线是身份证。
2. 镜面窗带的阳光条+壳外深空黑。
3. 剖面 cutaway+野餐小人的「工程报告插画」气质。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F2EDDF | structure white | 结构白巨构壳 |
| 主色 | #5C7E9E | deep space blue | 舷窗外深空蓝 |
| 次色 | #8FAE5C | meadow green | 草甸绿 |
| 强调一 | #E8C878 | sunlight gold | 阳光金窗带 |
| 强调二 | #B8804E | field ochre | 田野赭 |

- 规律：内景用地球郊区色（绿/蓝/赭）被白色巨构框住；大气蓝带 #A9D3E8 作辅助；窗带外永远是深空蓝黑；阳光金以镜面条带状出现。

## 四、光线模型

- 模型：明亮乐观的白昼光，镜面窗带投下长条阳光，弯曲内壁充满柔和大气雾。
- 英文描述词：bright optimistic daylight, long mirrored sunlight strips from window bands, soft atmospheric haze filling the curved interior, deep space blackness outside the shell。
- 调色名：colony-pastoral-noon。

## 五、质感与年代伪影

- 水粉丙烯写实 2 档（gouache-acrylic illustration realism）、大气雾 2 档（haze along the curved horizon）、颗粒 1 档（vintage print grain）。
- 边缘品质：无描边写实水粉，精确旋转几何；做旧等级：70s 技术报告印刷的轻微年代感。
- 年代伪影：1970s 技术报告印刷颗粒。

## 六、画幅与构图律

- 内景沿旋转轴一点透视望去、地面卷上头顶合拢；或外观/剖面的上帝视角展示工程层级。
- 前景野餐、耕作、骑行的小人做比例尺与生活证据。
- 铁律：地平线必须弯曲上翻——平直地平线即失格。

## 七、图形与材质语言

- 巨构是精确的旋转几何（圆筒/环/球+辐条）；内景是起伏田园与低密度建筑。
- 剖面图 cutaway 揭开壳层看层级。
- 材质隐喻：白色工程壳体、草甸、河流、云——郊区装进机械里。

## 八、媒介宣称

- mediumClaim：1970s technical-report gouache-acrylic illustration, soft realism, engineering cutaway。
- 表面处理：matte 水粉哑光，禁现代数码渲染感。

## 九、字体图文

- 标题：思源黑体 Medium（70s 技术报告标题感）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；工程标注类文字由渲染层以图纸注记风格排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1970s NASA space settlement concept painting, a pastoral valley landscape curving up and overhead inside a colossal rotating cylinder habitat, suburban houses, farmland, rivers and clouds wrapping along the inner shell, long strips of mirrored sunlight, soft gouache and acrylic realism with fine architectural detail, bright optimistic daylight, tiny picnicking figures for scale, cutaway view exposing megastructure engineering, gentle atmospheric haze along the curved horizon, hopeful space-age utopia mood, meadow greens and sky blues held inside a white structural shell, retro futurism painted for a technical report"
- 负面短语："no dystopian ruin, no cyberpunk neon, no flat horizon, no empty lifeless interior, no cartoon outlines, no dark horror mood, no modern digital render look, no art nouveau ornament, no text, no watermark"
- 色板行："Palette: meadow green #8FAE5C, atmosphere blue #A9D3E8, structure white #F2EDDF, sunlight gold #E8C878, deep space blue #5C7E9E, field ochre #B8804E"
- 冲突禁词：dystopian ruin / cyberpunk neon / flat horizon / lifeless interior / digital render / art nouveau。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：周日午后派——sine.inOut 温和漂移，镜头像躺在草地上慢慢转头。
- 入场：ent-slide-fade 田园层缓入、ent-draw-on 剖面如图纸画出；转场：trn-world-pan 沿旋转轴巡航、trn-match-carry 从外观切入剖面。
- 运镜：cam-pan 沿圆筒轴向缓摇、cam-push-in 推进窗带；云与河流 amb-float-drift；数据 dat-line-draw 画出结构层级。
- 禁忌：快切、震屏、任何惊悚节奏。

## 十二、禁止项与验收清单

- 禁止平直地平线；禁止反乌托邦破败；禁止空无人烟；禁止赛博霓虹与玻璃摩天楼。
- [ ] 1. 地面沿内壁卷曲上翻，头顶可见对面田园。
- [ ] 2. 有镜面窗带阳光条，壳外为深空黑。
- [ ] 3. 有野餐/耕作/骑行小人做宜居证据。
- [ ] 4. 内景是 70s 郊区田园，无未来都会玻璃楼。
- [ ] 5. 整体像技术报告委托画，非现代数码渲染。
`,
    builtIn: true,
  },
  {
    id: 'sf-mission-patch',
    name: '任务徽章刺绣',
    nameEn: 'Mission Patch Embroidery',
    category: '科幻视觉',
    description:
      '一枚圆形绣线徽章——火箭沿椭圆轨道掠过星与月，金线沿边缘绣出一圈拉丁铭文，像一枚可以缝在袖子上的勋章。缎纹线光与纹章构图的工程师浪漫。',
    suitableFor: '航天任务史与盘点系列、符号学与纹章学、团队协作与工程文化、发射倒计时片头、「给每集做一枚徽章」的栏目化包装',
    palette: {
      bg: '#1C2B5E',
      primary: '#F2F1EA',
      secondary: '#4A7AB8',
      accent: ['#D4A93C', '#C8342A'],
    },
    fonts: { display: '思源黑体 Bold（圆周铭文大写感）', body: '思源黑体 Regular' },
    mood: ['仪式感', '荣誉', '工程师浪漫', '纹章'],
    forbidden: [
      '禁止照片写实场景（一切必须符号化到能被绣出来）',
      '禁止超过 6 色绣线',
      '禁止无锁边框（边即徽章的身体）',
      '禁止细渐变与微小细节（绣线的物理分辨率有限）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '授勋仪式派：power2.inOut 稳重对称的运动，徽章元素各就各位如列队，庄重不花哨',
      entranceStyle: '徽章 ent-pop-scale 如盖章落定 + 圆周铭文 ent-draw-on 沿弧线绣出',
      transitionStyle: '图形匹配（trn-match-shape）圆徽接圆徽 + 硬切（trn-hard-cut）配授勋节拍',
      notes: '铭文强调走 emp-underline-draw 沿圆周描线；多枚徽章盘点用 cho-stagger-list 等距列队；缎纹丝光用 emp-highlight-sweep 扫过线迹',
    },
    mediumClaim: 'embroidered fabric patch, satin-stitch thread, metallic gold border, photographed flat',
    texture: {
      heroTexture: '缎纹绣的方向性线迹充当笔触，丝光随线向变化',
      secondary: ['斜纹布底（twill base）', '外缘加厚锁边（merrowed border）'],
      grainLevel: 0,
      grainPromptWord: 'satin-stitch thread texture',
      edgeQuality: '绣线的物理边缘，图形一律符号化（轨道椭圆、五角星、鹰、火箭剪影）',
      agingLevel: 'none（新徽章的挺括）',
    },
    lighting: {
      model: '无场景光——丝光来自绣线方向变化，平铺拍摄（no scene lighting, sheen from thread direction changes, flat lay presentation）',
      shadow: '仅锁边微弱的实物投影',
      gradeName: 'patch-flatlay-satin',
    },
    eraArtifacts: [],
    promptKit: {
      styleSuffix:
        'embroidered space mission patch design, circular badge with satin-stitch thread texture and visible stitch direction, symbolic rocket, orbit ellipse, stars and eagle rendered as bold simplified shapes, navy twill background with metallic gold thread border, lettering band following the rim, limited flat spot colors of red, white, gold and sky blue, merrowed overlock edge, Latin motto typography curved along the circle, ceremonial aerospace heraldry mood, one heroic scene centered like a coat of arms, crisp emblem composition, fabric badge photographed flat, NASA crew insignia tradition',
      negativePrompt:
        'no photorealistic scene, no gradients, no more than six thread colors, no borderless design, no tiny unreadable detail, no painterly texture, no 3D perspective depth, no paper print look, no text outside the lettering band, no watermark',
      paletteLine:
        'Palette: navy twill #1C2B5E, gold thread #D4A93C, patch red #C8342A, thread white #F2F1EA, sky blue #4A7AB8, overlock black #1A181C',
      bannedWords: ['photorealistic scene', 'gradients', 'borderless', 'painterly texture', '3D perspective', 'paper print'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1C2B5E',
        '--primary': '#F2F1EA',
        '--secondary': '#4A7AB8',
        '--accent': '#D4A93C',
        '--accent-2': '#C8342A',
      },
      grainOverlayOpacity: 0,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：任务徽章刺绣（sf-mission-patch）v1.0

## 一、风格宣言

- 第一眼感觉：一枚圆形绣线徽章——火箭沿椭圆轨道掠过星与月，金线沿边缘绣出一圈拉丁铭文，像一枚可以缝在袖子上的勋章。
- 来源考证：1965 年 8 月双子座 5 号（Gordon Cooper 与 Pete Conrad）缝上第一枚刺绣任务徽章——康内斯托加篷车图案，标语「8 Days or Bust」被 NASA 局长 Webb 勒令用布片盖住；任务成功后 Webb 下令此后每次载人任务佩戴自己的徽章（内部称「Cooper patch」），传统延续至阿波罗（11 号无成员名的鹰徽、13 号「Ex Luna, Scientia」三驾马车）、航天飞机与 ISS 远征至今。徽章为缎纹绣线+锁边布章。参考：en.wikipedia.org/wiki/Mission_patch；spaceflighthistories.com/post/nasa-mission-patches。
- 一句话 DNA：缎纹线光+纹章符号+圆周铭文的布面勋章。
- 温度与性格：中性偏暖｜仪式感、荣誉、工程师的浪漫。
- 适用：航天任务史盘点、符号学与纹章学、工程文化、发射倒计时片头、栏目化徽章包装；不适用：需要写实场景与细腻渐变的题材。

## 二、复刻钥匙

1. 缎纹线光+方向性线迹+锁边的布章物质感。
2. 轨道椭圆+星+载具剪影的纹章式符号系统。
3. 圆周文字带与中央英雄场景的徽章构图，如国徽般均衡。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1C2B5E | navy twill | 海军蓝斜纹布底 |
| 主色 | #F2F1EA | thread white | 绣线白 |
| 次色 | #4A7AB8 | sky blue | 天蓝绣线 |
| 强调一 | #D4A93C | gold thread | 金线边框与铭文 |
| 强调二 | #C8342A | patch red | 徽章红 |

- 规律：专色绣线 4-6 色封顶；锁边黑 #1A181C 收外缘；金银线专供边框与铭文；无渐变——色阶靠换线色实现；底布纯色大面积。

## 四、光线模型

- 模型：无场景光——丝光来自绣线方向变化，平铺拍摄。
- 英文描述词：no scene lighting, sheen comes from thread direction changes, subtle satin luster, flat lay presentation。
- 调色名：patch-flatlay-satin。

## 五、质感与年代伪影

- 刺绣线纹 3 档（satin-stitch texture with visible thread direction）、斜纹布底 1 档（twill base）、锁边 2 档（raised merrowed edge）、颗粒 0 档。
- 边缘品质：绣线的物理边缘；做旧等级：无——新徽章的挺括。
- 年代伪影：无（物质感本身即年代证词）。

## 六、画幅与构图律

- 圆形/盾形徽章居中充满画面；同心环文字带（任务名+成员名/铭文）。
- 中央一个英雄场景（火箭+轨道+天体）；元素少而全、如国徽般均衡。
- 铁律：一切图形符号化到能被绣出来。

## 七、图形与材质语言

- 缎纹绣的方向性线迹充当「笔触」；外缘是加厚锁边（merrowed border）。
- 图形一律符号化——轨道椭圆、五角星、鹰、火箭剪影、月面；文字沿圆周排布。
- 材质隐喻：绣线、斜纹布、金属线——一枚可以缝上袖子的荣誉。

## 八、媒介宣称

- mediumClaim：embroidered fabric patch, satin-stitch thread, metallic gold border, photographed flat。
- 表面处理：satin 缎纹丝光，禁纸面印刷感与油画肌理。

## 九、字体图文

- 标题：思源黑体 Bold（圆周铭文大写感）；正文：思源黑体 Regular。
- 图内文字政策：铭文只许出现在圆周文字带内（lettering band），带外 no text；字幕由渲染层排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "embroidered space mission patch design, circular badge with satin-stitch thread texture and visible stitch direction, symbolic rocket, orbit ellipse, stars and eagle rendered as bold simplified shapes, navy twill background with metallic gold thread border, lettering band following the rim, limited flat spot colors of red, white, gold and sky blue, merrowed overlock edge, Latin motto typography curved along the circle, ceremonial aerospace heraldry mood, one heroic scene centered like a coat of arms, crisp emblem composition, fabric badge photographed flat, NASA crew insignia tradition"
- 负面短语："no photorealistic scene, no gradients, no more than six thread colors, no borderless design, no tiny unreadable detail, no painterly texture, no 3D perspective depth, no paper print look, no text outside the lettering band, no watermark"
- 色板行："Palette: navy twill #1C2B5E, gold thread #D4A93C, patch red #C8342A, thread white #F2F1EA, sky blue #4A7AB8, overlock black #1A181C"
- 冲突禁词：photorealistic scene / gradients / borderless / painterly texture / 3D perspective / paper print。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：授勋仪式派——power2.inOut 稳重对称，元素各就各位如列队。
- 入场：ent-pop-scale 如盖章落定、ent-draw-on 铭文沿弧线绣出；转场：trn-match-shape 圆徽接圆徽、trn-hard-cut 配授勋节拍。
- 强调：emp-underline-draw 沿圆周描线、emp-highlight-sweep 丝光扫过线迹；盘点 cho-stagger-list 等距列队。
- 禁忌：花哨弹跳、写实运镜、透视翻转。

## 十二、禁止项与验收清单

- 禁止照片写实场景；禁止超过 6 色绣线；禁止无锁边框；禁止细渐变与微小细节。
- [ ] 1. 徽章有清晰的加厚锁边，圆形/盾形居中。
- [ ] 2. 可见缎纹线迹方向变化产生的丝光。
- [ ] 3. 吸管抽查绣线色不超过 6 色。
- [ ] 4. 图形全部符号化，无写实渲染。
- [ ] 5. 文字只出现在圆周文字带内。
`,
    builtIn: true,
  },
  {
    id: 'sf-paperback-airbrush-dusk',
    name: '平装书喷枪暮光',
    nameEn: '70s Paperback Airbrush Dusk',
    category: '科幻视觉',
    description:
      '洋红烧到橙的渐变暮空下立着一座说不清用途的镀铬巨物，天空上方空着一块——那是留给书名的位置，故事已经开始了。地摊上的宇宙乡愁与廉价的崇高。',
    suitableFor: '费米悖论与大过滤器、戴森球等巨构假说、神秘天体（奥陌陌）、科幻文学与出版史、流行文化中的宇宙想象',
    palette: {
      bg: '#2A1E4E',
      primary: '#D8DEE6',
      secondary: '#B8367A',
      accent: ['#E86A32', '#F2E8B8'],
    },
    fonts: { display: '思源黑体 Heavy（镀铬斜体书名字感）', body: '思源黑体 Light' },
    mood: ['神秘', '廉价的崇高', '宇宙乡愁', '暮光'],
    forbidden: [
      '禁止细节堆满（一物一景的极简神秘是身份证）',
      '禁止扁平矢量与硬描边（喷枪柔渐变军规）',
      '禁止日常白昼光（永远是暮光或异星光）',
      '禁止把巨物解释清楚（「说不清用途」正是卖点）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '暮光屏息派：power1.inOut 缓慢庄严的单次推进，巨物永远只移动一点点，神秘靠慢',
      entranceStyle: '巨物 ent-blur-focus 从暮色中对焦 + 书名字位 ent-mask-reveal 缓慢拉开',
      transitionStyle: '散焦叠化（trn-defocus-dissolve）暮色沉降 + 颜色延续（trn-color-carry）洋红-橙渐变接力',
      notes: '镜头只用 cam-push-in 缓推与 cam-dolly-zoom 制造巨物压迫；地平线辉光 amb-glow-pulse 极缓呼吸；星点 amb-breathing；禁止快切与弹跳',
    },
    mediumClaim: 'airbrushed acrylic book cover art, glowing dusk sky, chrome reflections, mass-market print texture',
    texture: {
      heroTexture: '喷枪柔渐变的暮光天空与镀铬巨物反光',
      secondary: ['地平线辉光与轮廓光', '稀疏克制的星点'],
      grainLevel: 1,
      grainPromptWord: 'subtle offset print grain',
      edgeQuality: '无描边喷枪柔渐变，巨物形态光滑神秘',
      agingLevel: '平装书胶印的轻微年代感',
    },
    lighting: {
      model: '逆光辉光地平线作主光，柔和轮廓光描出巨物边缘（backlit glowing horizon as the key light, soft rim light tracing the monolith edge）',
      shadow: '冷靛影对抗暖余晖，星光稀疏',
      gradeName: 'paperback-dusk-afterglow',
    },
    eraArtifacts: ['70s 大众市场平装书胶印颗粒', '货架书封的镀铬书名字传统'],
    promptKit: {
      styleSuffix:
        '1970s science fiction paperback cover airbrush art, a mysterious colossal chrome artifact standing on a barren alien plain, magenta-to-orange gradient dusk sky with a glowing horizon, twin moons and sparse stars, smooth airbrush gradients with subtle offset print grain, cool indigo shadows against warm afterglow, low horizon minimalist composition leaving the upper sky open for chrome title lettering, enigmatic pulp grandeur, one object one landscape one light, vintage mass-market book cover framing, retro futurist mystery mood, soft rim light tracing the monolith edge',
      negativePrompt:
        'no cluttered detail, no flat vector shapes, no hard outlines, no daylight ordinary lighting, no photorealistic camera look, no neon grid, no busy crowds, no cartoon style, no gore, no text, no watermark',
      paletteLine:
        'Palette: indigo night #2A1E4E, magenta afterglow #B8367A, horizon orange #E86A32, chrome silver #D8DEE6, glow cream #F2E8B8, deep space black #141026',
      bannedWords: ['cluttered detail', 'flat vector', 'hard outlines', 'ordinary daylight', 'neon grid', 'busy crowds'],
    },
    rendering: {
      cssVars: {
        '--bg': '#2A1E4E',
        '--primary': '#D8DEE6',
        '--secondary': '#B8367A',
        '--accent': '#E86A32',
        '--accent-2': '#F2E8B8',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0.12,
    },
    design: `# DESIGN：平装书喷枪暮光（sf-paperback-airbrush-dusk）v1.0

## 一、风格宣言

- 第一眼感觉：洋红烧到橙的渐变暮空下立着一座说不清用途的镀铬巨物，天空上方空着一块——那是留给书名的位置，故事已经开始了。
- 来源考证：1970 年代英美廉价平装科幻书的封面工业：Panther、Sphere、Coronet、Ballantine 等社每周吞吐大量封面，Peter Elson（1947-1998）、Tim White（1952-2020）、John Berkey（1932-2008）等已故画家以喷枪造出「渐变暮空+镀铬字+神秘巨物」的货架语法；Stewart Cowley 的《Terran Trade Authority》手册（1978-80）甚至把现成封面画编纂成星际史。权威考据：Adam Rowe《Worlds Beyond Time: Sci-Fi Art of the 1970s》（Abrams 2023）及其 70s Sci-Fi Art 档案项目（70sscifiart.tumblr.com）。
- 一句话 DNA：渐变暮空+孤独镀铬巨物+书名字位的货架崇高。
- 温度与性格：中性偏冷｜神秘、廉价的崇高、地摊上的宇宙乡愁。
- 适用：费米悖论与大过滤器、巨构假说、神秘天体、科幻出版史、流行文化宇宙想象；不适用：细节密集与日常白昼题材。

## 二、复刻钥匙

1. 靛→洋红→橙的垂直渐变暮空+辉光地平线。
2. 孤独镀铬巨物+柔和轮廓光——一物、一景、一光。
3. 低地平线+上方留白字位的书封版面。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #2A1E4E | indigo night | 靛夜天空上段 |
| 主色 | #D8DEE6 | chrome silver | 镀铬银巨物与字 |
| 次色 | #B8367A | magenta afterglow | 洋红霞 |
| 强调一 | #E86A32 | horizon orange | 地平线橙 |
| 强调二 | #F2E8B8 | glow cream | 辉光米黄 |

- 规律：天空是贯穿画面的垂直大渐变（靛→洋红→橙）；深空黑 #141026 收顶部；地景压成剪影或半剪影；铬银只给巨物与字；星点稀疏克制。

## 四、光线模型

- 模型：逆光辉光地平线作主光，柔和轮廓光描出巨物边缘。
- 英文描述词：backlit glowing horizon as the key light, soft rim light tracing the monolith edge, cool indigo shadows against warm afterglow, sparse starlight。
- 调色名：paperback-dusk-afterglow。

## 五、质感与年代伪影

- 喷枪渐变 3 档（smooth airbrush gradients）、辉光 2 档（horizon glow and rim light）、胶印颗粒 1 档（offset print grain）、星点 1 档。
- 边缘品质：无描边喷枪柔渐变，形态光滑神秘；做旧等级：平装书胶印的轻微年代感。
- 年代伪影：70s 大众市场平装书胶印颗粒、货架书封的镀铬书名字传统。

## 六、画幅与构图律

- 竖幅书封比例；下三分之一地景+中部巨物+上部天空留白给书名字位。
- 巨物常居中或黄金分割位；人物若有则是底边一粒剪影。
- 铁律：元素做减法——一物、一景、一光。

## 七、图形与材质语言

- 地平线极低；主角是单一巨物——铬球、方尖碑、废舰、环状结构。
- 常配双月或行星环。
- 材质隐喻：镀铬、喷枪雾面、廉价铜版纸——地摊上的崇高。

## 八、媒介宣称

- mediumClaim：airbrushed acrylic book cover art, glowing dusk sky, chrome reflections, mass-market print texture。
- 表面处理：satin 喷枪柔面+巨物局部镜面铬，禁扁平矢量。

## 九、字体图文

- 标题：思源黑体 Heavy（镀铬斜体书名字感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text（上方字位留白）；书名式标题由渲染层以镀铬字风格排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1970s science fiction paperback cover airbrush art, a mysterious colossal chrome artifact standing on a barren alien plain, magenta-to-orange gradient dusk sky with a glowing horizon, twin moons and sparse stars, smooth airbrush gradients with subtle offset print grain, cool indigo shadows against warm afterglow, low horizon minimalist composition leaving the upper sky open for chrome title lettering, enigmatic pulp grandeur, one object one landscape one light, vintage mass-market book cover framing, retro futurist mystery mood, soft rim light tracing the monolith edge"
- 负面短语："no cluttered detail, no flat vector shapes, no hard outlines, no daylight ordinary lighting, no photorealistic camera look, no neon grid, no busy crowds, no cartoon style, no gore, no text, no watermark"
- 色板行："Palette: indigo night #2A1E4E, magenta afterglow #B8367A, horizon orange #E86A32, chrome silver #D8DEE6, glow cream #F2E8B8, deep space black #141026"
- 冲突禁词：cluttered detail / flat vector / hard outlines / ordinary daylight / neon grid / busy crowds。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：暮光屏息派——power1.inOut 缓慢庄严的单次推进，神秘靠慢。
- 入场：ent-blur-focus 从暮色中对焦、ent-mask-reveal 字位缓慢拉开；转场：trn-defocus-dissolve 暮色沉降、trn-color-carry 洋红-橙渐变接力。
- 运镜：cam-push-in 缓推、cam-dolly-zoom 巨物压迫；辉光 amb-glow-pulse 极缓呼吸、星点 amb-breathing。
- 禁忌：快切、弹跳、密集元素编排。

## 十二、禁止项与验收清单

- 禁止细节堆满；禁止扁平矢量与硬描边；禁止日常白昼光；禁止把巨物解释清楚。
- [ ] 1. 天空为靛→洋红→橙的垂直渐变，地平线有辉光。
- [ ] 2. 画面只有一座巨物+一片地景+一种光。
- [ ] 3. 上方天空留有书名字位空白。
- [ ] 4. 巨物有柔和轮廓光，材质含镀铬反光。
- [ ] 5. 有轻微胶印颗粒，无扁平矢量感。
`,
    builtIn: true,
  },
  {
    id: 'sf-theatrical-cyberpunk',
    name: '剧场版赛博朋克',
    nameEn: 'Theatrical Cyberpunk Anime',
    category: '科幻视觉',
    description:
      '霓虹夜城的高架桥上一辆红色摩托拖出车灯光带，胶片颗粒里每一扇楼窗都亮着——城市大得让人兴奋又不安。剧场版规格的精密描线、机械细节密度与多光源夜城。',
    suitableFor: '巨型都市与城市化、AI 与意识上传、脑机接口、技术伦理、日本泡沫经济与技术史',
    palette: {
      bg: '#141F38',
      primary: '#F2EEE2',
      secondary: '#3EC4D8',
      accent: ['#E8384A', '#E8B44C'],
    },
    fonts: { display: '思源黑体 Bold（剧场版片头明朝体混排感）', body: '思源黑体 Regular' },
    mood: ['躁动', '末世前夜', '机械浪漫', '霓虹'],
    forbidden: [
      '禁止 Q 版萌系造型（写实比例是剧场版尊严）',
      '禁止干净无颗粒的现代数码感（胶片质感是年代身份证）',
      '禁止空背景（机械与楼宇细节密度=预算感）',
      '禁止以白昼明快场景为主（夜城是主场）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '车灯拖影派：expo.out 爆发起步长尾收束，动得像高架飞驰，停得像急刹屏息',
      entranceStyle: '标题 ent-impact-frame 撞入 + 元素 ent-smear-in 拖影入画 + 霓虹字 ent-mask-reveal 亮灯揭示',
      transitionStyle: '甩镜转场（trn-whip-pan）+ 速度坡道（trn-speed-ramp）+ 闪白切（trn-flash-cut）配爆点',
      notes: '镜头用 cam-crash-zoom 急推霓虹招牌、cam-whip-pan 扫过城市峡谷；强调走 emp-hit-stop 急停帧与 emp-shake 震屏；霓虹常驻 amb-glow-pulse',
    },
    mediumClaim: 'theatrical cel animation frame, precision ink lines, optical glow compositing, film grain',
    texture: {
      heroTexture: '赛璐璐平涂+2-3 阶硬边色影，剧场版级精密描线',
      secondary: ['胶片颗粒与赛璐璐微尘', '透过光辉光与十字光斑（cross screen flare）'],
      grainLevel: 2,
      grainPromptWord: 'film grain and subtle cel dust',
      edgeQuality: '精密均匀的细描线（剧场版级别，无粗糙抖动），建筑透视严谨',
      agingLevel: '80-90s 胶片摄影的年代质感',
    },
    lighting: {
      model: '多光源夜景——霓虹、车灯、屏幕辉光各染一区，硬边赛璐璐色影分阶（multi-source night lighting, hard-edged cel shadow steps）',
      shadow: '2-3 阶硬边色影，逆光剪影与湿沥青倒影',
      gradeName: 'theatrical-neon-night',
    },
    eraArtifacts: ['胶片颗粒与赛璐璐微尘', '光学合成辉光（transmitted light glow）'],
    promptKit: {
      styleSuffix:
        '1980s-90s theatrical cyberpunk anime aesthetic in the style of Akira and Ghost in the Shell 1995, hand-painted cel animation with precise uniform linework, dense mechanical detail of cables, vents, rivets and antennas, neon-soaked night city canyon with glowing signs and wet asphalt reflections, hard-edged two-tone cel shadows, realistic human proportions, film grain and subtle cel dust, red taillight streaks along an elevated highway, indigo night palette with cyan and amber neon accents, brooding pre-apocalyptic megacity energy, cinematic wide-angle perspective, retro anime movie frame',
      negativePrompt:
        'no chibi proportions, no big sparkling anime eyes, no clean digital gradient shading, no noise-free modern digital look, no pastel daylight mood, no simple empty backgrounds, no vector flatness, no photorealism, no 3D render, no text, no watermark',
      paletteLine:
        'Palette: night city indigo #141F38, bike red #E8384A, neon cyan #3EC4D8, sodium amber #E8B44C, neon violet #8A4A9E, highlight white #F2EEE2',
      bannedWords: ['chibi', 'sparkling anime eyes', 'digital gradient shading', 'pastel daylight', 'vector flatness', 'photorealism'],
    },
    rendering: {
      cssVars: {
        '--bg': '#141F38',
        '--primary': '#F2EEE2',
        '--secondary': '#3EC4D8',
        '--accent': '#E8384A',
        '--accent-2': '#E8B44C',
      },
      grainOverlayOpacity: 0.1,
      halftone: false,
      vignette: 0.12,
    },
    design: `# DESIGN：剧场版赛博朋克（sf-theatrical-cyberpunk）v1.0

## 一、风格宣言

- 第一眼感觉：霓虹夜城的高架桥上一辆红色摩托拖出车灯光带，胶片颗粒里每一扇楼窗都亮着——城市大得让人兴奋又不安。
- 来源考证：1988-1995 日本剧场版动画的赛博朋克巅峰：大友克洋《阿基拉》（1988，为夜城光效专门新调约 50 种颜料、全片用色 327 种，手绘赛璐璐的技术天花板）与押井守《攻壳机动队》（1995，沖浦启之作画监督，光学合成的雨夜香港式都市）。剧场版规格意味着：精密均匀描线、机械细节作画密度、多光源色指定与胶片摄影质感——与同期 TV 动画是两个预算世界。参考：en.wikipedia.org/wiki/Akira_(1988_film)；en.wikipedia.org/wiki/Ghost_in_the_Shell_(1995_film)。
- 一句话 DNA：剧场版规格的精密描线夜城——多点霓虹分区染色+胶片颗粒。
- 温度与性格：冷（霓虹暖点缀）｜躁动、末世前夜、机械浪漫。
- 适用：巨型都市与城市化、AI 与意识上传、脑机接口、技术伦理、日本技术史；不适用：轻松萌系与白昼田园题材。

## 二、复刻钥匙

1. 精密描线+机械细节作画密度（管线、铆钉、排风口、天线阵）。
2. 藏蓝夜底+多点霓虹分区染色+硬边色影。
3. 胶片颗粒与车灯拖影的剧场版摄影感。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #141F38 | night city indigo | 夜城藏蓝底 |
| 主色 | #F2EEE2 | highlight white | 高光白 |
| 次色 | #3EC4D8 | neon cyan | 霓虹青 |
| 强调一 | #E8384A | bike red | 机车红（速度与警示专属） |
| 强调二 | #E8B44C | sodium amber | 钠灯琥珀 |

- 规律：藏蓝夜底上多点霓虹光源各自染亮一小片；霓虹紫 #8A4A9E 作辅助；红是速度与警示的专属色；肤色在夜光下偏冷；色影分阶硬边。

## 四、光线模型

- 模型：多光源夜景——霓虹、车灯、屏幕辉光各染一区，硬边赛璐璐色影分阶。
- 英文描述词：multi-source night lighting, neon signs, headlights, monitor glow each tinting its own zone, hard-edged cel shadow steps, backlit silhouettes, wet asphalt reflections。
- 调色名：theatrical-neon-night。

## 五、质感与年代伪影

- 赛璐璐平涂+2-3 阶色影 2 档（layered cel shading）、胶片颗粒 2 档（film grain and cel dust）、光效 2 档（transmitted-light glow, cross screen flare）。
- 边缘品质：精密均匀的细描线，建筑透视严谨如制图；做旧等级：80-90s 胶片摄影年代质感。
- 年代伪影：胶片颗粒与赛璐璐微尘、光学合成辉光。

## 六、画幅与构图律

- 广角俯瞰城市峡谷或低角度仰望巨厦；电线、高架与招牌切割天空。
- 速度用车灯拖影与斜线运动表达；人物常被城市体量压成小比例。
- 铁律：背景细节密度=预算感，空景即失格。

## 七、图形与材质语言

- 机械细节密度高——管线、铆钉、排风口、天线阵；人体写实比例、非 Q 版。
- 材质隐喻：赛璐璐、湿沥青、霓虹管、钢与混凝土——机械浪漫的城市峡谷。

## 八、媒介宣称

- mediumClaim：theatrical cel animation frame, precision ink lines, optical glow compositing, film grain。
- 表面处理：matte 赛璐璐平涂+局部透过光辉光，禁现代数码渐变。

## 九、字体图文

- 标题：思源黑体 Bold（剧场版片头明朝体混排感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；霓虹招牌类文字由渲染层以发光字排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1980s-90s theatrical cyberpunk anime aesthetic in the style of Akira and Ghost in the Shell 1995, hand-painted cel animation with precise uniform linework, dense mechanical detail of cables, vents, rivets and antennas, neon-soaked night city canyon with glowing signs and wet asphalt reflections, hard-edged two-tone cel shadows, realistic human proportions, film grain and subtle cel dust, red taillight streaks along an elevated highway, indigo night palette with cyan and amber neon accents, brooding pre-apocalyptic megacity energy, cinematic wide-angle perspective, retro anime movie frame"
- 负面短语："no chibi proportions, no big sparkling anime eyes, no clean digital gradient shading, no noise-free modern digital look, no pastel daylight mood, no simple empty backgrounds, no vector flatness, no photorealism, no 3D render, no text, no watermark"
- 色板行："Palette: night city indigo #141F38, bike red #E8384A, neon cyan #3EC4D8, sodium amber #E8B44C, neon violet #8A4A9E, highlight white #F2EEE2"
- 冲突禁词：chibi / sparkling anime eyes / digital gradient shading / pastel daylight / vector flatness / photorealism。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：车灯拖影派——expo.out 爆发起步长尾收束，停得像急刹屏息。
- 入场：ent-impact-frame 标题撞入、ent-smear-in 拖影入画、ent-mask-reveal 霓虹亮灯；转场：trn-whip-pan 甩镜、trn-speed-ramp 速度坡道、trn-flash-cut 闪白切。
- 运镜：cam-crash-zoom 急推招牌、cam-whip-pan 扫过峡谷；强调 emp-hit-stop 急停帧、emp-shake 震屏；霓虹 amb-glow-pulse 常驻。
- 禁忌：软绵绵的匀速漂移、无颗粒的干净运镜。

## 十二、禁止项与验收清单

- 禁止 Q 版萌系；禁止干净数码感；禁止空背景；禁止白昼明快为主。
- [ ] 1. 描线精密均匀，机械细节密度可数（管线/铆钉/天线）。
- [ ] 2. 夜底藏蓝，多点霓虹各染一区，色影硬边分阶。
- [ ] 3. 有胶片颗粒或赛璐璐微尘质感。
- [ ] 4. 人体写实比例，无大眼萌系。
- [ ] 5. 红色只出现在速度与警示元素上。
`,
    builtIn: true,
  },
  {
    id: 'sf-raygun-googie',
    name: '雷枪哥特原子街',
    nameEn: 'Raygun Gothic Googie',
    category: '科幻视觉',
    description:
      '回旋镖形的屋顶翘向天空，星爆霓虹招牌下停着尾鳍轿车，路牌上一枚镀铬火箭——五十年代的美国路边把太空梦装修成了汽水店。糖果色的原子时代消费乐观。',
    suitableFor: '原子时代科技史、太空竞赛的民间想象、消费文化与广告史、建筑与设计史、核能公众认知变迁',
    palette: {
      bg: '#F5F0E2',
      primary: '#2E2A26',
      secondary: '#3EC4C4',
      accent: ['#E8483A', '#F2D24C'],
    },
    fonts: { display: '方正综艺体（原子时代招牌字感）', body: '思源黑体 Regular' },
    mood: ['欢快', '消费乐观', '汽水味太空', '招摇'],
    forbidden: [
      '禁止末世阴暗（乐观是本体，废土化是《辐射》的二创不是本源）',
      '禁止 80s 霓虹网格混入（synthwave 是另一代人的怀旧）',
      '禁止排版成教科书图解（这是街边场景不是书页）',
      '禁止性冷淡极简（Googie 生来招摇）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '汽水气泡派：back.out(1.4) 弹性落位，招牌与星爆蹦出来像刚通电，欢快有弹性',
      entranceStyle: '招牌 ent-pop-scale 弹出 + 霓虹星爆 ent-draw-on 沿霓虹管点亮 + 标语 ent-text-cascade 逐字蹦入',
      transitionStyle: '形状变形（trn-shape-morph）回旋镖形变星爆 + 遮罩擦除（trn-wipe-mask）斜切换景',
      notes: '强调走 emp-squash-pop 果冻弹与 emp-accent-pulse 霓虹闪烁；多元素走 cho-stagger-cascade 连环弹入；镀铬高光 emp-highlight-sweep 扫过',
    },
    mediumClaim: 'mid-century commercial advertising illustration, enamel-clean color, polished chrome, neon signage',
    texture: {
      heroTexture: '中古商业插画平涂，色块边界干净如招牌漆',
      secondary: ['霓虹管发光（neon tube glow）', '镀铬装饰件的星形高光'],
      grainLevel: 1,
      grainPromptWord: 'subtle print grain',
      edgeQuality: '上翘斜线、抛物线拱与自由曲线轮廓，霓虹管描边',
      agingLevel: 'none（一切光洁如新开业）',
    },
    lighting: {
      model: '加州晴日+利落影子，或刚通电的黄昏霓虹，铬件上闪星形高光（cheerful California sunshine or early-dusk neon glow, sparkling star highlights on chrome）',
      shadow: '晴日利落影或霓虹柔光，明快均匀的商业照明',
      gradeName: 'googie-soda-shine',
    },
    eraArtifacts: ['中古广告印刷颗粒'],
    promptKit: {
      styleSuffix:
        '1950s American Googie raygun gothic scene, upswept boomerang roofline diner with a giant starburst neon sign, tail-finned chrome rocket on a roadside pylon, atomic orbit and amoeba motifs, parabolic arches and porthole windows, turquoise, coral red and lemon yellow palette with cream and chrome silver, cheerful California sunshine or early-dusk neon glow, mid-century commercial illustration flavor with subtle print grain, car-culture roadside composition with the sign as totem, space-age consumer optimism, playful atomic-age lettering energy, everything polished and jet-finned',
      negativePrompt:
        'no dystopian decay, no dark horror mood, no 80s neon grid synthwave, no textbook diagram layout, no minimalist emptiness, no gothic ornament, no rust and grime, no modern glass skyscrapers, no photorealistic camera artifacts, no text, no watermark',
      paletteLine:
        'Palette: turquoise #3EC4C4, coral red #E8483A, lemon yellow #F2D24C, cream white #F5F0E2, chrome silver #C4CBD2, coffee brown #2E2A26',
      bannedWords: ['dystopian decay', 'synthwave grid', 'textbook diagram', 'minimalist emptiness', 'rust and grime', 'glass skyscrapers'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5F0E2',
        '--primary': '#2E2A26',
        '--secondary': '#3EC4C4',
        '--accent': '#E8483A',
        '--accent-2': '#F2D24C',
      },
      grainOverlayOpacity: 0.06,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：雷枪哥特原子街（sf-raygun-googie）v1.0

## 一、风格宣言

- 第一眼感觉：回旋镖形的屋顶翘向天空，星爆霓虹招牌下停着尾鳍轿车，路牌上一枚镀铬火箭——五十年代的美国路边把太空梦装修成了汽水店。
- 来源考证：1950 年代南加州路边商业建筑风潮 Googie——得名于建筑师 John Lautner 1949 年设计的西好莱坞 Googies 咖啡馆，1952 年评论家 Douglas Haskell 在《House and Home》为其命名：上翘屋顶、回旋镖与阿米巴形、星爆霓虹、原子轨道符号，代表作有 LAX 主题楼（1961）、西雅图太空针塔（1962）与拉斯维加斯招牌群；「Raygun Gothic（雷枪哥特）」一词出自 William Gibson 短篇《The Gernsback Continuum》（1981），后泛指这套原子时代复古未来场景美学（《杰森一家》《辐射》均是其后裔）。参考：en.wikipedia.org/wiki/Googie_architecture；en.wikipedia.org/wiki/Raygun_Gothic。
- 一句话 DNA：上翘屋顶+星爆霓虹+镀铬尾翼的糖果色路边太空梦。
- 温度与性格：暖｜欢快、消费主义乐观、汽水味的太空时代。
- 适用：原子时代科技史、太空竞赛民间想象、消费文化与广告史、建筑设计史、核能认知变迁；不适用：末世废土与性冷淡极简题材。

## 二、复刻钥匙

1. 上翘回旋镖屋顶+星爆霓虹+镀铬尾翼的三件套符号。
2. 糖果三色（青红黄）+奶油白+铬银的招牌漆色制。
3. 路边汽车文化视角、招牌当图腾的构图。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5F0E2 | cream white | 奶油白底 |
| 主色 | #2E2A26 | coffee brown | 咖啡深褐细描与字 |
| 次色 | #3EC4C4 | turquoise | 松石青 |
| 强调一 | #E8483A | coral red | 珊瑚红 |
| 强调二 | #F2D24C | lemon yellow | 柠檬黄 |

- 规律：糖果三色（青红黄）+奶油白底+铬银 #C4CBD2 装饰件；黑褐只做细描与字；色块边界干净如招牌漆。

## 四、光线模型

- 模型：加州晴日+利落影子，或刚通电的黄昏霓虹，铬件上闪星形高光。
- 英文描述词：cheerful California sunshine with crisp shadows, or early-dusk neon just switched on, sparkling star highlights on chrome, bright even commercial lighting。
- 调色名：googie-soda-shine。

## 五、质感与年代伪影

- 中古商业插画平涂 2 档（mid-century commercial illustration flats）、印刷颗粒 1 档、霓虹管发光 2 档（neon tube glow）、镀铬 2 档（chrome trims）。
- 边缘品质：上翘斜线与自由曲线轮廓，霓虹管描边；做旧等级：无——一切光洁如新开业。
- 年代伪影：中古广告印刷颗粒。

## 六、画幅与构图律

- 路边汽车文化视角——巨型招牌当图腾居前、建筑斜插画面。
- 斜切的动感版式；星爆符号做画面点缀。
- 铁律：载具与建筑同框讲「生活方式」，招牌永远是主角。

## 七、图形与材质语言

- 上翘斜线、抛物线拱与悬挑薄板的建筑轮廓；回旋镖/阿米巴/调色板形的自由曲线。
- 星爆（starburst）与原子轨道是核心符号；尾翼、舷窗、镀铬包边的载具词汇。
- 材质隐喻：搪瓷招牌漆、霓虹管、镀铬件——汽水店级别的光亮。

## 八、媒介宣称

- mediumClaim：mid-century commercial advertising illustration, enamel-clean color, polished chrome, neon signage。
- 表面处理：gloss 搪瓷漆面+镀铬星光，禁做旧与哑光灰。

## 九、字体图文

- 标题：方正综艺体（原子时代招牌字感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；招牌标语由渲染层以原子时代字体排版。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "1950s American Googie raygun gothic scene, upswept boomerang roofline diner with a giant starburst neon sign, tail-finned chrome rocket on a roadside pylon, atomic orbit and amoeba motifs, parabolic arches and porthole windows, turquoise, coral red and lemon yellow palette with cream and chrome silver, cheerful California sunshine or early-dusk neon glow, mid-century commercial illustration flavor with subtle print grain, car-culture roadside composition with the sign as totem, space-age consumer optimism, playful atomic-age lettering energy, everything polished and jet-finned"
- 负面短语："no dystopian decay, no dark horror mood, no 80s neon grid synthwave, no textbook diagram layout, no minimalist emptiness, no gothic ornament, no rust and grime, no modern glass skyscrapers, no photorealistic camera artifacts, no text, no watermark"
- 色板行："Palette: turquoise #3EC4C4, coral red #E8483A, lemon yellow #F2D24C, cream white #F5F0E2, chrome silver #C4CBD2, coffee brown #2E2A26"
- 冲突禁词：dystopian decay / synthwave grid / textbook diagram / minimalist emptiness / rust and grime / glass skyscrapers。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：汽水气泡派——back.out(1.4) 弹性落位，蹦出来像刚通电。
- 入场：ent-pop-scale 招牌弹出、ent-draw-on 霓虹管点亮、ent-text-cascade 标语逐字蹦入；转场：trn-shape-morph 回旋镖变星爆、trn-wipe-mask 斜切换景。
- 强调：emp-squash-pop 果冻弹、emp-accent-pulse 霓虹闪烁、emp-highlight-sweep 镀铬扫光；编排 cho-stagger-cascade 连环弹入。
- 禁忌：阴沉慢节奏、末世滤镜、极简停滞。

## 十二、禁止项与验收清单

- 禁止末世阴暗；禁止 80s 霓虹网格；禁止教科书图解版式；禁止性冷淡极简。
- [ ] 1. 有上翘屋顶/星爆霓虹/镀铬尾翼三件套至少两件。
- [ ] 2. 吸管抽查为糖果三色+奶油白+铬银体系。
- [ ] 3. 招牌当图腾居前，路边汽车文化视角。
- [ ] 4. 画面无锈蚀、无废土、无阴暗滤镜。
- [ ] 5. 并排缩略图仍是「刚开业的汽水店」的欢快。
`,
    builtIn: true,
  },
]
