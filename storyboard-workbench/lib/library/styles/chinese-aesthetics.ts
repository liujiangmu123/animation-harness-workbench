import type { z } from 'zod'
import type { StylePresetSchema } from '@/lib/contracts'

// 风格搜集 P：中华美学新章 10 式（zh- 前缀）。
// 数据来源：docs/research/2026-07-20-风格搜集P-中华美学.md
// promptKit.styleSuffix 逐字取自报告（含工艺专名与 hex），为锁定区禁止同义改写；
// design 为 12 章 DESIGN.md：来源考证（含博物馆链接）进宣言、复刻钥匙单独成节、第一眼感觉进宣言首句。
// 本文件由风格写入代理填充；聚合入口在 lib/library/style-seeds.ts（接线由聚合代理负责）。

export const CHINESE_AESTHETICS_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  {
    id: 'zh-han-stone-rubbing',
    name: '汉拓画像',
    nameEn: 'Han Stone Relief Rubbing',
    category: '中华美学',
    description:
      '一张黑得发亮的纸上，白线勾出两千年前的车马出行——像石头自己拓印出来的底片。黑底白线负像、扑拓斑驳石花、横向条带 frieze 构图，肃穆雄浑的金石纪念碑气。',
    suitableFor: '考古与文物保护、汉代社会史（车马仪制/宴饮庖厨）、印刷术前夜的复制传播史、浮雕与拓印原理、图像学与神话体系',
    palette: {
      bg: '#16130F',
      primary: '#E8E0CE',
      secondary: '#D8CBB2',
      accent: ['#8C2F24', '#A89678'],
    },
    fonts: { display: '方正隶书 / 汉仪隶书（汉碑蚕头雁尾）', body: '思源宋体 Light' },
    mood: ['肃穆', '雄浑', '金石气', '纪念碑感'],
    forbidden: [
      '禁止把白线画成粉笔/制图线（必须带石刻方厚与毛边）',
      '禁止出现墨分五色的湿润渐变（拓墨是干斑驳不是水晕）',
      '禁止第二处彩色（朱红只许一枚藏印）',
      '禁止透视与光影体积（浮雕平面军规）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '金石凝重派：power2.out 缓入定格，无弹性无过冲，如拓包按压般沉稳',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如拓包扫过显影 + 线条生长（ent-draw-on）白线在墨地上被拓出',
      transitionStyle: '横向擦除换幕（trn-wipe-mask）沿条带方向 + 压黑过场（trn-dip-black）如换纸上石',
      notes:
        '镜头以横向平移（cam-pan / trn-world-pan）沿 frieze 条带巡行；车马行列用 cho-stagger-list 依次显影；强调用 emp-highlight-sweep 做拓墨浓淡呼吸；禁弹跳、旋转与纵深推拉',
    },
    mediumClaim: 'ink-on-paper stone rubbing, Han dynasty pictorial stone relief taken by traditional tapping technique on xuan paper',
    texture: {
      heroTexture: '扑拓墨斑与石花残泐——白线边缘微毛、墨地带浓淡呼吸',
      secondary: ['宣纸纹理与斑驳折痕', '石面凿刻的方厚体块感'],
      grainLevel: 3,
      grainPromptWord: 'mottled ink rubbing grain',
      edgeQuality: '白线宽窄由凿刻决定、边缘微毛，凿刻方厚，无光滑矢量线',
      agingLevel: '重度——石花残泐与纸面斑驳是本体',
    },
    lighting: {
      model: '平面正拓无光源模型，明度即拓墨密度（flat frontal rubbing, tonal value equals ink dabbing density）',
      shadow: '无投影——白线自墨地中透亮',
      gradeName: 'stone-rubbing-negative',
    },
    eraArtifacts: ['石花崩损与凿刻残泐', '宣纸折痕与斑驳', '历代递藏朱印一枚'],
    promptKit: {
      styleSuffix:
        'Han dynasty stone relief rubbing, ink-on-paper rubbing of a carved pictorial stone, solid charcoal-black ground #16130F with figures reserved as pale paper lines #E8E0CE, chariot-and-horse procession in strict profile, blocky archaic low-relief silhouettes with incised interior lines, mottled stone grain and chipped edges showing through uneven ink dabbing, horizontal register bands like a stone frieze, one small vermilion collector seal #8C2F24, solemn monumental Han epigraphic mood, flat frontal composition, no perspective, aged xuan paper texture',
      negativePrompt:
        'no brush calligraphy strokes, no ink wash gradients, no white background, no color except one red seal, no perspective depth, no chalkboard or blueprint look, no photorealism, no smooth vector lines, no modern objects, no text, no watermark',
      paletteLine:
        'Palette: rubbing ink black #16130F, stone shadow #2B241C, reserved paper white #E8E0CE, mottled xuan #D8CBB2, stone pitting gray-brown #A89678, collector seal vermilion #8C2F24',
      bannedWords: ['brush calligraphy', 'ink wash gradient', 'white background', 'perspective depth', 'chalkboard', 'blueprint'],
    },
    rendering: {
      cssVars: {
        '--bg': '#16130F',
        '--primary': '#E8E0CE',
        '--secondary': '#D8CBB2',
        '--accent': '#8C2F24',
        '--accent-2': '#A89678',
      },
      grainOverlayOpacity: 0.2,
      halftone: false,
      vignette: 0.15,
    },
    design: `# DESIGN：汉拓画像（zh-han-stone-rubbing）v1.0

## 一、风格宣言

- 第一眼感觉：一张黑得发亮的纸上，白线勾出两千年前的车马出行——像石头自己拓印出来的底片。
- 来源考证：东汉画像石以山东嘉祥武氏祠为巅峰（建于桓、灵时期约公元 147-167 年），雕刻技法为「减地平面阴线刻」；传拓技艺约 6 世纪南北朝出现并延续至今，优秀拓片被誉为「仅下真迹一等」。代表文物：武氏祠《车马出行图》（197×86.5cm）、武梁祠西壁东壁拓片；山东博物馆藏石刻拓片逾万幅。参考：山东博物馆「武梁祠——石刻图像艺术展」 http://news.e23.cn/shandong/2024-02-05/2024020500049.html ；武氏祠左石室画像石深读 http://www.silkroads.org.cn/portal.php?aid=42381&mod=view
- 一句话 DNA：从石头上取墨的负像——黑底白线、石花斑驳、汉代车马程式。
- 温度与性格：冷｜肃穆、雄浑、纪念碑式的金石凝重。
- 适用：考古文保、汉代社会史、复制传播史、浮雕与拓印原理、图像学神话体系；不适用：轻快活泼与高彩度题材。

## 二、复刻钥匙

1. 黑底白线负像＋扑拓斑驳石花——白线是「未着墨的纸」而非画上去的线。
2. 车马侧影程式＋横向分层 frieze 条带——上神话、中故事、下车马。
3. 一枚朱印做全画唯一彩色锚点。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #16130F | rubbing ink black | 墨拓浓黑主域（占 70% 以上） |
| 主色 | #E8E0CE | reserved paper white | 留白线暖白（人物车马） |
| 次色 | #D8CBB2 | mottled xuan | 宣纸斑驳与天头地脚 |
| 强调一 | #8C2F24 | seal vermilion | 藏印朱红（唯一彩色） |
| 强调二 | #A89678 | stone pitting | 石花残泐灰褐 |

- 规律：黑占七成以上且带扑拓的浓淡呼吸；石面暗部 #2B241C 做黑域层次；白线是「未着墨的纸」而非画上去的线；朱红只允许一枚收藏印，禁第二处彩色。

## 四、光线模型

- 模型：平面正拓、无光源模型，明度即拓墨密度，白线自墨地中透亮。
- 英文描述词：flat frontal rubbing, no light source model, tonal value equals ink dabbing density, pale reserved lines glow against solid ink field。
- 调色名：stone-rubbing-negative。

## 五、质感与年代伪影

- 拓墨斑驳 3 档（mottled ink dabbing）、石花残泐 2 档（stone pitting and erosion）、纸纹 2 档（xuan paper grain）。
- 边缘品质：白线宽窄由凿刻决定、边缘微毛，凿刻方厚；做旧等级：重度——残泐斑驳是本体。
- 年代伪影：石花崩损、宣纸折痕斑驳、历代递藏朱印一枚。

## 六、画幅与构图律

- 画幅：横卷优先（frieze 条带天然横向），16:9 取单条带；竖幅取多条带叠层。
- 铁律：横向分层条带式（frieze registers）；车马行列朝同一方向行进；满印到边或留窄纸边天头地脚。
- 无透视、无重叠纵深——浮雕平面军规；藏印钤在角落。

## 七、图形与材质语言

- 人物车马是侧面剪影程式：马腿前后伸展、华盖弧线、人物拱手；体块朴拙方厚，细节以阴线刻在剪影内部。
- 材质隐喻：石面、宣纸、干拓墨——一切像从两千年石头上拓下来的。

## 八、媒介宣称

- mediumClaim：ink-on-paper stone rubbing, Han dynasty pictorial stone relief taken by traditional tapping technique on xuan paper。
- 表面处理：matte 干拓墨面，禁湿润水晕与光泽反射。

## 九、字体图文

- 标题：方正隶书 / 汉仪隶书（汉碑蚕头雁尾）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕以留白线暖白 #E8E0CE 排在墨地上，可加界格线。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Han dynasty stone relief rubbing, ink-on-paper rubbing of a carved pictorial stone, solid charcoal-black ground #16130F with figures reserved as pale paper lines #E8E0CE, chariot-and-horse procession in strict profile, blocky archaic low-relief silhouettes with incised interior lines, mottled stone grain and chipped edges showing through uneven ink dabbing, horizontal register bands like a stone frieze, one small vermilion collector seal #8C2F24, solemn monumental Han epigraphic mood, flat frontal composition, no perspective, aged xuan paper texture"
- 负面短语："no brush calligraphy strokes, no ink wash gradients, no white background, no color except one red seal, no perspective depth, no chalkboard or blueprint look, no photorealism, no smooth vector lines, no modern objects, no text, no watermark"
- 色板行："Palette: rubbing ink black #16130F, stone shadow #2B241C, reserved paper white #E8E0CE, mottled xuan #D8CBB2, stone pitting gray-brown #A89678, collector seal vermilion #8C2F24"
- 冲突禁词：brush calligraphy / ink wash gradient / white background / perspective depth / chalkboard / blueprint。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：金石凝重派——power2.out 缓入定格，无弹性无过冲，如拓包按压般沉稳。
- 入场：ent-mask-reveal 拓包扫过显影、ent-draw-on 白线被拓出；转场：trn-wipe-mask 沿条带擦除、trn-dip-black 换纸上石。
- 运镜：cam-pan / trn-world-pan 沿 frieze 条带横向巡行；车马行列 cho-stagger-list 依次显影；强调 emp-highlight-sweep 拓墨浓淡呼吸。
- 禁忌：弹跳、旋转、快切、纵深推拉。

## 十二、禁止项与验收清单

- 禁止把白线画成粉笔/制图线；禁止墨分五色湿润渐变；禁止第二处彩色；禁止透视与光影体积。
- [ ] 1. 画面黑域占比 ≥70%，带扑拓浓淡呼吸与石花斑驳。
- [ ] 2. 白线边缘微毛带凿刻方厚感，无光滑矢量线。
- [ ] 3. 车马人物为严格侧面剪影程式，按横向条带分层。
- [ ] 4. 全画唯一彩色为一枚朱红藏印，钤在角落。
- [ ] 5. 并排缩略图与已验收帧同属一批「石头拓出来的底片」。
`,
    builtIn: true,
  },
  {
    id: 'zh-bronze-taotie',
    name: '青铜饕餮',
    nameEn: 'Bronze Taotie Patina',
    category: '中华美学',
    description:
      '深绿锈色的青铜器上，一张对称的饕餮兽面从细密雷纹里瞪着你，凸棱高点闪着暗金。绿蓝锈层裹着铸造浮雕，狞厉庄严，礼器的威仪自近黑背景中压来。',
    suitableFor: '冶金与合金配比（铜锡铅、范铸法）、礼制与权力符号、纹样符号学、金属腐蚀化学、考古断代方法',
    palette: {
      bg: '#191C1A',
      primary: '#3E5C50',
      secondary: '#557C86',
      accent: ['#8A7440', '#6E3B2E'],
    },
    fonts: { display: '方正小篆 / 思源宋体 Heavy（钟鼎铭文感）', body: '思源黑体 Light' },
    mood: ['狞厉', '庄严', '神秘', '礼器威仪'],
    forbidden: [
      '禁止把锈色画成鲜艳翡翠绿（锈是灰调地质色）',
      '禁止兽面不对称（严格左右镜像军规）',
      '禁止取消雷纹地（三层花满地纹是身份证）',
      '禁止抛光崭新金属感（做旧是本体，鎏金只在高点）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '礼器青铜派：power3.inOut 重物慢启慢停，落位带一顿的分量感，威仪不许轻佻',
      entranceStyle: '虚焦浮现（ent-blur-focus）自暗场显形 + 遮罩揭示（ent-mask-reveal）沿纹带展开',
      transitionStyle: '压黑过场（trn-dip-black）祭坛换器 + 对称图形匹配（trn-match-shape）兽面对兽面',
      notes:
        '缓慢推进（cam-push-in）逼近兽面双目；鎏金高点用 amb-glow-pulse 微息；纹带分区用 cho-parallax-layers 前后错动；重音处 emp-hit-stop 配钟磬落点；禁快速晃动与弹性过冲',
    },
    mediumClaim: 'cast bronze ritual vessel with layered mineral patina, museum artifact photography of Shang-Zhou bronzeware',
    texture: {
      heroTexture: '孔雀石绿-蓝铜矿蓝的层叠锈蚀，覆在铸造浮雕之上，金属底透过锈层呼吸',
      secondary: ['铸造凸棱与范线阴影', '鎏金高点的哑金微光与红斑锈呼吸'],
      grainLevel: 2,
      grainPromptWord: 'weathered verdigris patina',
      edgeQuality: '铸造凸棱硬边＋锈层软蚀边缘，扉棱打断轮廓剪影',
      agingLevel: '重度——三千年锈层地质学是本体',
    },
    lighting: {
      model: '博物馆侧打浮雕光，锈面吸光成哑光绿蓝、凸棱与双目接住暖金高光（raking museum spotlight across relief）',
      shadow: '范线与凹槽落入近黑深影，背景落向近黑',
      gradeName: 'bronze-patina-raking',
    },
    eraArtifacts: ['孔雀石/蓝铜矿/赤铜矿三系锈斑', '范线与铸造气孔', '土沁与埋藏痕'],
    promptKit: {
      styleSuffix:
        'Shang and Zhou dynasty bronze ritual vessel aesthetic, taotie monster mask motif in bold symmetrical low relief, dense leiwen square-spiral thunder pattern filling the ground, weathered verdigris patina of malachite green #3E5C50 and azurite blue #557C86 over dark metal, gilded highlights #8A7440 on raised ridges and eyes, flanges and kui-dragon border bands, cuprite red rust blooms, solemn ceremonial gravitas of ancient Chinese bronze casting, frontal bilateral symmetry, cast metallic relief texture with seam shadows, museum spotlight on near-black field, archaic mythic power',
      negativePrompt:
        'no painted brush texture, no shiny polished gold, no bright saturated colors, no cartoon monster, no asymmetry in the mask, no smooth plastic surface, no Greek or Egyptian ornament, no photorealistic human figures, no neon glow, no text, no watermark',
      paletteLine:
        'Palette: malachite green #3E5C50, deep bronze green #27403A, azurite blue #557C86, gilded gold #8A7440, cuprite red #6E3B2E, seam shadow black #191C1A',
      bannedWords: ['polished gold', 'saturated colors', 'cartoon monster', 'asymmetry', 'plastic surface', 'neon glow'],
    },
    rendering: {
      cssVars: {
        '--bg': '#191C1A',
        '--primary': '#3E5C50',
        '--secondary': '#557C86',
        '--accent': '#8A7440',
        '--accent-2': '#6E3B2E',
      },
      grainOverlayOpacity: 0.14,
      halftone: false,
      vignette: 0.3,
    },
    design: `# DESIGN：青铜饕餮（zh-bronze-taotie）v1.0

## 一、风格宣言

- 第一眼感觉：深绿锈色的青铜器上，一张对称的饕餮兽面从细密雷纹里瞪着你，凸棱高点闪着暗金。
- 来源考证：商晚期至西周青铜礼器纹样体系（约公元前 13-前 10 世纪）。代表文物：后母戊鼎（商晚期，1939 年安阳武官村出土，高 133cm 重 832.84kg，以云雷纹为地、腹周缘与足上部饰饕餮纹、耳外侧双虎食人首纹；经定量分析含铜 84.77%、锡 11.64%、铅 2.79%，与《考工记》所记比例基本相符），现藏中国国家博物馆。参考：国博藏品页「后母戊」青铜方鼎 https://www.chnmuseum.cn/zp/zpml/kgfjp/202008/t20200824_247255.shtml ；国博百年国宝专页 https://www.chnmuseum.cn/Portals/0/web/zt/100n/guobao_content-4.html?id=26
- 一句话 DNA：锈蚀地质学裹着的对称兽面——饕餮浮雕、雷纹填地、鎏金高点。
- 温度与性格：冷而神秘｜狞厉、庄严、礼器的威仪感。
- 适用：冶金合金、礼制权力符号、纹样符号学、腐蚀化学、考古断代；不适用：轻松萌系与高饱和欢快题材。

## 二、复刻钥匙

1. 饕餮对称浮雕＋雷纹填地的「三层花」语法——主纹、地纹、纹上纹三层叠加。
2. 绿锈-蓝锈-鎏金-红斑的四层锈蚀材质，金属底透过锈层呼吸。
3. 正面纹带分区构图＋博物馆侧打浮雕光，背景落入近黑。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #191C1A | seam shadow black | 近黑背景与范线阴影 |
| 主色 | #3E5C50 | malachite green | 孔雀石锈绿主域 |
| 次色 | #557C86 | azurite blue | 蓝铜矿蓝锈 |
| 强调一 | #8A7440 | gilded gold | 鎏金泛金高点 |
| 强调二 | #6E3B2E | cuprite red | 赤铜矿红斑锈 |

- 规律：绿-蓝锈占主域，深铜绿 #27403A 做暗部层次；金色只出现在浮雕受光高点，红斑做局部呼吸；整体像「金属底透过锈层呼吸」。

## 四、光线模型

- 模型：博物馆侧打浮雕光——锈面吸光成哑光绿蓝，凸棱与双目接住暖金高光，背景落向近黑。
- 英文描述词：raking museum spotlight across relief, patina absorbs light into matte green-blue, raised ridges and eyes catch warm metallic highlights, background falls to near-black。
- 调色名：bronze-patina-raking。

## 五、质感与年代伪影

- 锈蚀层 3 档（layered malachite-azurite patina）、铸造浮雕 3 档（cast bronze relief）、金属光 1 档（muted gilding sheen）。
- 边缘品质：铸造凸棱硬边＋锈层软蚀；做旧等级：重度——三千年锈层是本体。
- 年代伪影：三系锈斑（孔雀石/蓝铜矿/赤铜矿）、范线与铸造气孔、土沁埋藏痕。

## 六、画幅与构图律

- 画幅：竖幅 4:5 或 1:1 单器居中如祭坛；16:9 取「一目一角」局部特写，或纹样满铺成壁纸式场。
- 铁律：正面对称构图，兽面居中轴；纹样按器物部位分带（口沿带-腹带-足带）。
- 兽面严格左右对称——双目双角双爪，目为半球凸起。

## 七、图形与材质语言

- 纹样线是铸造出的凸棱与凹槽而非绘制；地纹是方折回旋的细密雷纹；扉棱在轮廓与转角处打断剪影；夔龙纹、蝉纹、弦纹做辅助纹带。
- 材质隐喻：铸造金属、锈层矿物、鎏金——一切像从祭坛上请下来的礼器。

## 八、媒介宣称

- mediumClaim：cast bronze ritual vessel with layered mineral patina, museum artifact photography of Shang-Zhou bronzeware。
- 表面处理：matte 锈面为主、鎏金高点 satin 微光，禁抛光镜面与塑料感。

## 九、字体图文

- 标题：方正小篆 / 思源宋体 Heavy（钟鼎铭文感）；正文：思源黑体 Light。
- 图内文字政策：图像生成默认 no text；字幕以鎏金色 #8A7440 小字排在近黑背景上，如铭文拓出。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Shang and Zhou dynasty bronze ritual vessel aesthetic, taotie monster mask motif in bold symmetrical low relief, dense leiwen square-spiral thunder pattern filling the ground, weathered verdigris patina of malachite green #3E5C50 and azurite blue #557C86 over dark metal, gilded highlights #8A7440 on raised ridges and eyes, flanges and kui-dragon border bands, cuprite red rust blooms, solemn ceremonial gravitas of ancient Chinese bronze casting, frontal bilateral symmetry, cast metallic relief texture with seam shadows, museum spotlight on near-black field, archaic mythic power"
- 负面短语："no painted brush texture, no shiny polished gold, no bright saturated colors, no cartoon monster, no asymmetry in the mask, no smooth plastic surface, no Greek or Egyptian ornament, no photorealistic human figures, no neon glow, no text, no watermark"
- 色板行："Palette: malachite green #3E5C50, deep bronze green #27403A, azurite blue #557C86, gilded gold #8A7440, cuprite red #6E3B2E, seam shadow black #191C1A"
- 冲突禁词：polished gold / saturated colors / cartoon monster / asymmetry / plastic surface / neon glow。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：礼器青铜派——power3.inOut 重物慢启慢停，威仪不许轻佻。
- 入场：ent-blur-focus 自暗场显形、ent-mask-reveal 沿纹带展开；转场：trn-dip-black 祭坛换器、trn-match-shape 兽面对兽面。
- 运镜：cam-push-in 缓慢逼近兽面双目；鎏金高点 amb-glow-pulse 微息；纹带分区 cho-parallax-layers 前后错动；重音 emp-hit-stop 配钟磬落点。
- 禁忌：快速晃动、弹性过冲、旋转飞入。

## 十二、禁止项与验收清单

- 禁止鲜艳翡翠绿锈色；禁止兽面不对称；禁止取消雷纹地；禁止抛光崭新金属感。
- [ ] 1. 兽面沿中轴严格对称，双目为半球凸起。
- [ ] 2. 主纹之下可见细密雷纹填地（三层花语法成立）。
- [ ] 3. 吸管抽查锈色落在灰调绿蓝域，金色只在凸棱高点。
- [ ] 4. 侧打光方向一致，背景落入近黑。
- [ ] 5. 并排缩略图与已验收帧同属一批「出土礼器」。
`,
    builtIn: true,
  },
  {
    id: 'zh-ru-kiln-celadon',
    name: '汝窑天青',
    nameEn: 'Ru Kiln Celadon',
    category: '中华美学',
    description:
      '一件天青色的瓷器安静立在素色空间里，釉面细碎的冰裂纹像雨过天青的天空结了霜。单一青色域微差呼吸、开片棕线做唯一线条、口沿一丝粉光，素雅内敛的宋人极简。',
    suitableFor: '材料科学（釉的玻璃相与开片形成）、烧成化学（铁元素还原呈色）、宋代审美史与文人文化、稀缺性与文物经济学、极简设计思想',
    palette: {
      bg: '#A9C1BB',
      primary: '#8A7A66',
      secondary: '#8FA8A6',
      accent: ['#B79E8E', '#C3D5CC'],
    },
    fonts: { display: '思源宋体 ExtraLight（宋人素雅细宋）', body: '思源宋体 Light' },
    mood: ['素雅', '内敛', '克制', '宋人极简'],
    forbidden: [
      '禁止画任何釉上彩绘纹样（素面军规）',
      '禁止开片画成粗黑龟裂（是极细的棕色斜裂网）',
      '禁止镜面高反光（釉是玉质半哑光）',
      '禁止背景抢戏（一屏一器，器是唯一主角）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '宋瓷静观派：sine.inOut 极缓呼吸，动作幅度极小，一切运动如釉面微光流转',
      entranceStyle: '虚焦聚现（ent-blur-focus）如器物在晨光中显形 + 缓慢上浮（ent-rise）供奉式登场',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）+ 留白呼吸拍（trn-ma-beat）一屏一器之间静默一拍',
      notes:
        '特写用 cam-push-focus 贴近开片棕线与支钉痕；全片 amb-breathing 微呼吸；强调只许 emp-moving-hold 式的静中微动；禁一切弹跳、抖动与快切',
    },
    mediumClaim: 'Northern Song Ru kiln porcelain with sky-blue celadon glaze, museum still of a single glazed vessel',
    texture: {
      heroTexture: '玉质半哑光天青釉，细碎冰裂开片走极细棕线网',
      secondary: ['口沿薄釉处的一丝粉光', '底部芝麻状支钉痕'],
      grainLevel: 0,
      grainPromptWord: '',
      edgeQuality: '器形轮廓是唯一大曲线——直口、弧壁、莲瓣、圈足皆圆润收敛，无硬边',
      agingLevel: '轻——只有开片棕线记录岁月',
    },
    lighting: {
      model: '北窗漫射天光，积釉处暗、薄釉棱线浅、口沿泛粉光（soft diffuse north-window daylight, glaze pooling darkens recesses）',
      shadow: '单一柔影，无镜面高光点',
      gradeName: 'celadon-soft-daylight',
    },
    eraArtifacts: ['冰裂纹/蟹爪纹开片棕线', '芝麻状支钉痕', '釉面棕眼微点'],
    promptKit: {
      styleSuffix:
        'Ru kiln celadon glaze aesthetic of Northern Song dynasty, sky-after-rain pale blue-green glaze #A9C1BB with fine ice-crackle craquelure lines #8A7A66, minimalist undecorated porcelain forms with soft full curves, thin buff-gray body showing faint pinkish sheen at rim, tiny sesame-seed spur marks on base, matte-satin jade-like glaze depth with subtle pooling gradients, single vessel centered in generous plain background, serene austere Song literati restraint, soft diffuse daylight, extreme material elegance, no ornament, no bright colors, no busy detail',
      negativePrompt:
        'no decoration or painted patterns, no bright saturated colors, no glossy mirror reflections, no multiple objects cluttered, no gold trim, no dark dramatic lighting, no rough pottery texture, no modern ceramic look, no photorealistic hands, no text, no watermark',
      paletteLine:
        'Palette: sky-blue celadon #A9C1BB, glaze highlight #C3D5CC, pooled deep celadon #8FA8A6, rim pink sheen #B79E8E, crackle brown #8A7A66, buff-gray body #ADA394',
      bannedWords: ['painted decoration', 'saturated colors', 'mirror gloss', 'gold trim', 'clutter', 'dramatic lighting'],
    },
    rendering: {
      cssVars: {
        '--bg': '#A9C1BB',
        '--primary': '#8A7A66',
        '--secondary': '#8FA8A6',
        '--accent': '#B79E8E',
        '--accent-2': '#C3D5CC',
      },
      grainOverlayOpacity: 0.03,
      halftone: false,
      vignette: 0.08,
    },
    design: `# DESIGN：汝窑天青（zh-ru-kiln-celadon）v1.0

## 一、风格宣言

- 第一眼感觉：一件天青色的瓷器安静立在素色空间里，釉面细碎的冰裂纹像雨过天青的天空结了霜。
- 来源考证：北宋汝窑为宫廷烧造约二十年（约 1086-1106），传世不足百件，居「汝官哥钧定」五大名窑之首；文献载以玛瑙入釉，胎呈香灰色，满釉支烧留芝麻状支钉痕，釉面开细碎「蟹爪纹/冰裂纹」。代表文物：故宫博物院藏汝窑天青釉弦纹樽（仿汉铜樽，传世仅两件）；台北故宫藏汝窑青瓷莲花式温碗（故瓷 016929，国宝，同型器举世唯一）。参考：台北故宫开放数据藏品页 https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/35?dep=U&mode=full ；故宫弦纹樽鉴赏档案 http://www.jianbaodangan.com/ruyao/471.html
- 一句话 DNA：一层玻璃质釉的物性极简——天青色域、冰裂开片、供奉式一屏一器。
- 温度与性格：中性偏冷（口沿一丝粉光回暖）｜素雅、内敛、宋人式的克制极简。
- 适用：材料科学、烧成化学、宋代审美史、文物经济学、极简设计思想；不适用：热闹多彩与信息密集题材。

## 二、复刻钥匙

1. 单一天青色域的微差呼吸——明度差不超过两档，全画面是一个青色的呼吸。
2. 开片棕线做唯一「线条」＋口沿与棱线薄釉处的粉光细节。
3. 一屏一器＋超大素色留白的供奉式构图，背景占 60% 以上。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #A9C1BB | sky-blue celadon | 天青釉主色域 |
| 主色 | #8A7A66 | crackle brown | 开片棕线（唯一线条）与文字 |
| 次色 | #8FA8A6 | pooled celadon | 积釉深青暗部 |
| 强调一 | #B79E8E | rim pink sheen | 口沿薄釉粉光 |
| 强调二 | #C3D5CC | glaze highlight | 釉面高光青白 |

- 规律：全画面是一个青色域的微差呼吸（明度差不超过两档）；香灰胎 #ADA394 只在圈足与支钉处露出；粉光只在口沿与棱线等釉薄处；无任何第二色相。

## 四、光线模型

- 模型：北窗漫射天光——积釉处暗、薄釉棱线浅、口沿泛一丝粉光，单一柔影。
- 英文描述词：soft diffuse north-window daylight, glaze pooling darkens recesses, thin-glaze edges show a faint pinkish sheen, gentle single soft shadow, no specular hotspots。
- 调色名：celadon-soft-daylight。

## 五、质感与年代伪影

- 釉面光泽 2 档（satin jade-like glaze sheen）、开片密度 2 档（ice-crackle craquelure）、支钉痕 1 档（sesame-seed spur marks）、颗粒 0 档。
- 边缘品质：器形轮廓圆润收敛，无硬边；做旧等级：轻——只有开片棕线记录岁月。
- 年代伪影：冰裂纹/蟹爪纹开片、芝麻支钉痕、釉面棕眼微点。

## 六、画幅与构图律

- 画幅：4:3 或 1:1 单器居中；16:9 时背景留白更阔。
- 铁律：单器居中、机位略低平视如供奉；背景大片素色留白（浅灰米或深灰）占 60% 以上。
- 特写镜头怼近釉面拍开片与支钉；一屏一器，绝不堆叠。

## 七、图形与材质语言

- 几乎无线条——器形轮廓是唯一大曲线（直口、弧壁、莲瓣、圈足）；开片呈不规则斜向网状细裂；弦纹凸棱处釉薄色浅形成柔和浅色棱线。
- 器形词汇：樽、洗、盘、莲花式温碗；材质隐喻：玛瑙入釉的玻璃相、香灰胎、玉质半哑光。

## 八、媒介宣称

- mediumClaim：Northern Song Ru kiln porcelain with sky-blue celadon glaze, museum still of a single glazed vessel。
- 表面处理：matte-satin 玉质半哑光，禁镜面反射与高光点。

## 九、字体图文

- 标题：思源宋体 ExtraLight（宋人素雅细宋）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕以开片棕 #8A7A66 细字排在留白处，字距舒朗。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Ru kiln celadon glaze aesthetic of Northern Song dynasty, sky-after-rain pale blue-green glaze #A9C1BB with fine ice-crackle craquelure lines #8A7A66, minimalist undecorated porcelain forms with soft full curves, thin buff-gray body showing faint pinkish sheen at rim, tiny sesame-seed spur marks on base, matte-satin jade-like glaze depth with subtle pooling gradients, single vessel centered in generous plain background, serene austere Song literati restraint, soft diffuse daylight, extreme material elegance, no ornament, no bright colors, no busy detail"
- 负面短语："no decoration or painted patterns, no bright saturated colors, no glossy mirror reflections, no multiple objects cluttered, no gold trim, no dark dramatic lighting, no rough pottery texture, no modern ceramic look, no photorealistic hands, no text, no watermark"
- 色板行："Palette: sky-blue celadon #A9C1BB, glaze highlight #C3D5CC, pooled deep celadon #8FA8A6, rim pink sheen #B79E8E, crackle brown #8A7A66, buff-gray body #ADA394"
- 冲突禁词：painted decoration / saturated colors / mirror gloss / gold trim / clutter / dramatic lighting。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：宋瓷静观派——sine.inOut 极缓呼吸，动作幅度极小。
- 入场：ent-blur-focus 晨光显形、ent-rise 供奉式缓浮；转场：trn-defocus-dissolve 失焦叠化、trn-ma-beat 器与器之间静默一拍。
- 运镜：cam-push-focus 贴近开片棕线与支钉痕；全片 amb-breathing 微呼吸；强调只许 emp-moving-hold 静中微动。
- 禁忌：弹跳、抖动、快切、大幅位移。

## 十二、禁止项与验收清单

- 禁止釉上彩绘纹样；禁止粗黑龟裂开片；禁止镜面高反光；禁止背景抢戏。
- [ ] 1. 全画同属一个天青色域，明度差不超过两档。
- [ ] 2. 开片为极细棕色斜裂网，是画面唯一线条。
- [ ] 3. 口沿与棱线处可见一丝粉光，圈足处露香灰胎。
- [ ] 4. 一屏一器居中，素色留白占 60% 以上。
- [ ] 5. 并排缩略图与已验收帧同属一批「雨过天青」。
`,
    builtIn: true,
  },
  {
    id: 'zh-shadow-puppet-glow',
    name: '皮影透光',
    nameEn: 'Shadow Puppet Glow',
    category: '中华美学',
    description:
      '暖黄幕布后透出彩色皮影——镂空的衣纹像剪影蕾丝，关节人物正踩着锣鼓点亮相。半透明染色牛皮如彩色玻璃被灯点亮，热闹民俗的灯下戏台魔术。',
    suitableFor: '光学与投影原理（光的直线传播/透射）、动画与电影前史、叙事艺术起源、机械关节与联动结构、非遗保护与口头传统',
    palette: {
      bg: '#F5C86E',
      primary: '#1F1B16',
      secondary: '#B33A26',
      accent: ['#2E5A46', '#C8842F'],
    },
    fonts: { display: '方正剪纸 / 站酷快乐体（民间戏台感）', body: '思源黑体 Regular' },
    mood: ['热闹', '民俗', '灯下魔术', '戏台感'],
    forbidden: [
      '禁止正面或四分之三侧脸（严格正侧面军规）',
      '禁止不透光的平涂色块（颜色必须像透光彩玻璃）',
      '禁止取消镂空花纹（大块实心黑影即穿帮）',
      '禁止冷白背光（灯是油灯暖黄）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '锣鼓点派：back.out 亮相带小过冲，动作跟锣鼓节拍走，关节滞后跟随如提线',
      entranceStyle: '侧向滑入（ent-slide-fade）人偶自幕侧登台 + 预备亮相（ent-anticip-in）先蓄势后定格',
      transitionStyle: '道具遮挡换场（trn-occlusion-wipe）桌椅山石扫过 + 硬切（trn-hard-cut）锣声落点换幕',
      notes:
        '关节联动用 cho-drag-chain 做头身臂腿的滞后跟随；武打重音 emp-hit-stop 定格亮相；幕布灯光 amb-glow-pulse 微微摇曳；机位平视横移（cam-pan）；禁纵深推拉与正面机位',
    },
    mediumClaim: 'translucent dyed leather shadow puppet lit from behind a muslin screen, live shadow theatre still',
    texture: {
      heroTexture: '半透明染色牛皮的透光色块，如彩色玻璃被灯点亮',
      secondary: ['镂空雪花纹/万字纹/鱼鳞纹衣袍', '幕布经纬布纹在光晕中隐现'],
      grainLevel: 2,
      grainPromptWord: 'backlit muslin weave',
      edgeQuality: '刀刻利落硬边镂空轮廓，头帽花饰如剪影蕾丝',
      agingLevel: '中——皮质温润带使用包浆',
    },
    lighting: {
      model: '幕后单盏暖灯，透光色即颜色、实区即黑影、中心亮四角暗（single warm lamp behind the screen, translucent color transmission）',
      shadow: '无投影——人偶本身就是影子，幕布光晕中心热点向四角渐暗',
      gradeName: 'lantern-backlit-warm',
    },
    eraArtifacts: ['牛皮包浆与刀口毛边', '幕布经纬布纹', '油灯暖光晕圈微微摇曳'],
    promptKit: {
      styleSuffix:
        'Chinese shadow puppetry aesthetic, intricately carved translucent leather puppets glowing against a warm backlit muslin screen #F5C86E, jointed silhouette figures in strict profile view, openwork lattice carving inside costumes, translucent dyed panels of cinnabar red #B33A26 and mineral green #2E5A46 like stained glass, solid ink-black hair and outlines, soft lamplight halo at screen center fading to darker edges, ornate headdress filigree, folk opera stage energy, flat side-view theatrical composition, visible fabric weave of the screen, glowing folk storytelling warmth',
      negativePrompt:
        'no front lighting, no three-quarter or frontal faces, no paper layers with drop shadows, no opaque flat colors, no 3D volume shading, no modern clothing, no cold blue palette, no clean vector minimalism, no photorealism, no text, no watermark',
      paletteLine:
        'Palette: backlit warm yellow #F5C86E, screen center ivory #F9EDD3, translucent cinnabar #B33A26, mineral green #2E5A46, honey hide brown #C8842F, solid ink black #1F1B16',
      bannedWords: ['front lighting', 'frontal face', 'paper layers', 'opaque flat colors', '3D volume', 'cold blue'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5C86E',
        '--primary': '#1F1B16',
        '--secondary': '#B33A26',
        '--accent': '#2E5A46',
        '--accent-2': '#C8842F',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0.35,
    },
    design: `# DESIGN：皮影透光（zh-shadow-puppet-glow）v1.0

## 一、风格宣言

- 第一眼感觉：暖黄幕布后透出彩色皮影——镂空的衣纹像剪影蕾丝，关节人物正踩着锣鼓点亮相。
- 来源考证：中国皮影戏，宋《梦粱录》已载「初以素纸雕簇，后以羊皮雕形，用彩色装饰」；影偶以牛皮/驴皮/羊皮制成，经制皮、刻制、染色、熨烫、定缀、装杆等 24 道工序、手工雕约 3000 刀，影人有 12-24 个可动关节，上色以红黄青绿黑五种纯色为主；2011 年入选 UNESCO 人类非物质文化遗产代表作名录。参考：UNESCO 项目页 https://ich.unesco.org/en/RL/chinese-shadow-puppetry-00421 ；中国非遗数字博物馆译介 https://www.ihchina.cn/art/detail/id/7250.html ；陕西非遗馆工艺详解 https://www.sxfycc.com/home/Index/library_detail.html?id=706
- 一句话 DNA：半透明染色兽皮在幕布后被灯点亮——透染彩玻璃色、关节剪影、暖黄幕布。
- 温度与性格：暖｜热闹、民俗、灯下戏台的魔术感。
- 适用：光学投影原理、动画电影前史、叙事艺术起源、机械关节结构、非遗保护；不适用：冷峻科技感与写实肖像题材。

## 二、复刻钥匙

1. 半透明染色皮革＋镂空花纹的透光材质——一切颜色都是被灯点亮的「透光色」。
2. 严格正侧面＋关节铆点的人偶剪影，肢体分段以铆点相连。
3. 暖黄幕布中心亮四角暗＋布纹隐现的舞台光学。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5C86E | backlit warm yellow | 幕布透光暖黄 |
| 主色 | #1F1B16 | solid ink black | 墨黑实区（发髻/轮廓） |
| 次色 | #B33A26 | translucent cinnabar | 皮影透染朱红 |
| 强调一 | #2E5A46 | mineral green | 透染石绿 |
| 强调二 | #C8842F | honey hide brown | 牛皮蜜棕本色 |

- 规律：一切颜色都是「透光色」——像彩色玻璃被灯点亮，饱和而微暖；幕布中心亮米白 #F9EDD3 向四角渐暗；黑是不透光实区。

## 四、光线模型

- 模型：幕后单盏暖灯——透光色即颜色、实区即黑影，中心热点向四角渐暗，光晕中隐现布纹。
- 英文描述词：single warm lamp behind the screen, translucent color transmission through dyed leather, solid areas read as black silhouette, center hotspot fading to darker vignette corners, faint fabric weave in the glow。
- 调色名：lantern-backlit-warm。

## 五、质感与年代伪影

- 皮革透光 3 档（translucent dyed leather）、镂空密度 3 档（openwork lattice carving）、幕布布纹 2 档（backlit muslin weave）。
- 边缘品质：刀刻利落硬边镂空轮廓；做旧等级：中——皮质温润带使用包浆。
- 年代伪影：牛皮包浆与刀口毛边、幕布经纬布纹、油灯光晕微微摇曳。

## 六、画幅与构图律

- 画幅：16:9 舞台横幅平视优先；竖幅取单人偶全身亮相。
- 铁律：严格侧面的舞台平视视角；人物立于画面下半、高约幕布三分之二；多人对戏时左右对峙。
- 桌椅山石等道具同为镂刻剪影；云头纹或台框做上缘装饰。

## 七、图形与材质语言

- 镂空阳刻/阴刻交替（雪花纹、万字纹、鱼鳞纹填满衣袍）；人物头部严格正侧面（只见一目）、身体半侧。
- 肢体分段（头、胸、腹、双臂、双手、双腿）以铆点相连，关节处可见圆点；材质隐喻：染色牛皮、幕布、油灯。

## 八、媒介宣称

- mediumClaim：translucent dyed leather shadow puppet lit from behind a muslin screen, live shadow theatre still。
- 表面处理：透光 satin——颜色由透射产生，禁不透光平涂与 3D 体积。

## 九、字体图文

- 标题：方正剪纸 / 站酷快乐体（民间戏台感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕以墨黑实区色 #1F1B16 排在幕布暖黄上，可仿戏折题名。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese shadow puppetry aesthetic, intricately carved translucent leather puppets glowing against a warm backlit muslin screen #F5C86E, jointed silhouette figures in strict profile view, openwork lattice carving inside costumes, translucent dyed panels of cinnabar red #B33A26 and mineral green #2E5A46 like stained glass, solid ink-black hair and outlines, soft lamplight halo at screen center fading to darker edges, ornate headdress filigree, folk opera stage energy, flat side-view theatrical composition, visible fabric weave of the screen, glowing folk storytelling warmth"
- 负面短语："no front lighting, no three-quarter or frontal faces, no paper layers with drop shadows, no opaque flat colors, no 3D volume shading, no modern clothing, no cold blue palette, no clean vector minimalism, no photorealism, no text, no watermark"
- 色板行："Palette: backlit warm yellow #F5C86E, screen center ivory #F9EDD3, translucent cinnabar #B33A26, mineral green #2E5A46, honey hide brown #C8842F, solid ink black #1F1B16"
- 冲突禁词：front lighting / frontal face / paper layers / opaque flat colors / 3D volume / cold blue。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：锣鼓点派——back.out 亮相带小过冲，动作跟锣鼓节拍走。
- 入场：ent-slide-fade 人偶自幕侧登台、ent-anticip-in 先蓄势后定格亮相；转场：trn-occlusion-wipe 道具扫过换场、trn-hard-cut 锣声落点。
- 编排：cho-drag-chain 关节滞后跟随如提线；emp-hit-stop 武打定格亮相；amb-glow-pulse 灯光微摇；cam-pan 平视横移。
- 禁忌：纵深推拉、正面机位、无节拍的匀速漂移。

## 十二、禁止项与验收清单

- 禁止正面或四分之三侧脸；禁止不透光平涂色块；禁止取消镂空花纹；禁止冷白背光。
- [ ] 1. 人物头部严格正侧面（只见一目），关节铆点可见。
- [ ] 2. 色块呈透光彩玻璃感，黑为不透光实区。
- [ ] 3. 衣袍内可见镂空花纹（雪花/万字/鱼鳞）。
- [ ] 4. 幕布中心亮四角暗，光晕中隐现布纹。
- [ ] 5. 并排缩略图与已验收帧同属一场「灯下影戏」。
`,
    builtIn: true,
  },
  {
    id: 'zh-nianhua-woodblock',
    name: '木版年画',
    nameEn: 'Nianhua Woodblock Print',
    category: '中华美学',
    description:
      '白胖娃娃抱着大鲤鱼从桃红柳绿里蹦出来，墨线套色微微错版，满纸都是过年的喜气。墨线主版＋高饱和套色平涂＋开脸粉晕，喜庆饱满的人间烟火祈愿。',
    suitableFor: '民俗学与年节文化、雕版印刷技术史、色彩心理学与节庆情绪、吉祥符号语义学（谐音双关：莲/连、鱼/余）、民间信仰与家宅观念',
    palette: {
      bg: '#F4E7C7',
      primary: '#E8493F',
      secondary: '#3D8C5F',
      accent: ['#F5A81C', '#4467A8'],
    },
    fonts: { display: '方正综艺 / 汉仪大黑（年画标题浓墨感）', body: '思源黑体 Regular' },
    mood: ['喜庆', '饱满', '烟火气', '祈愿感'],
    forbidden: [
      '禁止明暗体积塑造（除开脸粉晕外全部平涂）',
      '禁止低饱和灰调（喜庆色军规）',
      '禁止取消墨线主版（线是骨架）',
      '禁止构图留大片空白（年画怕「穷」、满即是福）',
    ],
    motionDefaults: {
      energy: 'high',
      easePersona: '喜庆蹦跳派：back.out 弹性落位，胖娃式挤压回弹但墨线线框不破',
      entranceStyle: '弹性放大登场（ent-pop-scale）胖娃蹦出 + 滑入淡显（ent-slide-fade）吉祥符号列队入画',
      transitionStyle: '遮罩擦除（trn-wipe-mask）如刷版套色 + 红色接力（trn-color-carry）大红块从上幕带入下幕',
      notes:
        '主角用 emp-squash-pop 做胖娃弹性强调；符号群用 cho-stagger-list 依次蹦入四角；标题词 txt-keyword-pop 跳出；满构图军规——动效不许清空画面',
    },
    mediumClaim: 'half-printed half-painted Chinese nianhua woodblock print on rice paper with hand-blushed details',
    texture: {
      heroTexture: '木版套印平涂色块，允许 1-2mm 套版错位',
      secondary: ['开脸手绘粉晕（全画唯一渐变）', '米黄纸底纸纹与版框压痕'],
      grainLevel: 2,
      grainPromptWord: 'rice paper grain',
      edgeQuality: '墨线主版等宽圆润流畅，色块压线平涂',
      agingLevel: '轻——纸底微黄可见',
    },
    lighting: {
      model: '无光源模型的版印平面光，颜色是符号而非明暗（flat woodblock print rendering, color is symbolic not tonal）',
      shadow: '无投影，只有开脸粉晕的柔过渡',
      gradeName: 'nianhua-flat-festive',
    },
    eraArtifacts: ['套版错位 1-2mm', '纸底微黄与版框压痕'],
    promptKit: {
      styleSuffix:
        'Chinese New Year woodblock print in Yangliuqing and Taohuawu folk style, half-printed half-painted nianhua, bold even black keyblock outlines with flat overprinted colors of peach red #E8493F, gamboge yellow #F5A81C, willow green #3D8C5F and indigo blue #4467A8, chubby auspicious baby hugging a giant carp and lotus, door god armor patterns, hand-blushed pink cheek gradients, slight woodblock registration offset, cream rice paper base, dense symmetrical festive composition filled with folk auspicious symbols, jubilant Lunar New Year mood, flat decorative folk print, no shading, no perspective',
      negativePrompt:
        'no western realistic shading, no perspective depth, no muted desaturated palette, no thin sketchy lines, no empty minimalist background, no modern objects, no anime style, no watercolor bleeding, no gloomy mood, no text, no watermark',
      paletteLine:
        'Palette: peach red #E8493F, gamboge yellow #F5A81C, willow green #3D8C5F, indigo blue #4467A8, cheek blush pink #E3B8C8, rice paper cream #F4E7C7',
      bannedWords: ['realistic shading', 'perspective', 'desaturated palette', 'sketchy lines', 'minimalist background', 'watercolor bleeding'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F4E7C7',
        '--primary': '#E8493F',
        '--secondary': '#3D8C5F',
        '--accent': '#F5A81C',
        '--accent-2': '#4467A8',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：木版年画（zh-nianhua-woodblock）v1.0

## 一、风格宣言

- 第一眼感觉：白胖娃娃抱着大鲤鱼从桃红柳绿里蹦出来，墨线套色微微错版，满纸都是过年的喜气。
- 来源考证：天津杨柳青木版年画始于明末、清中期全盛（「家家会点染，户户善丹青」），与苏州桃花坞并称「南桃北柳」，2006 年列入首批国家级非物质文化遗产；工序为「勾、刻、印、绘、裱」，核心特征「半印半画」——木版套印线纹与单色版后再手工彩绘开脸。代表作：杨柳青《连年有余》（童颜佛身的娃娃抱鲤鱼执莲）、门神秦琼尉迟恭、桃花坞《一团和气》。参考：中国非遗数字博物馆杨柳青专题 https://www.ihchina.cn/project_details/10643 ；「南桃北柳」综述 https://www.rmzxw.com.cn/c/2016-02-25/708137.shtml
- 一句话 DNA：半印半画——墨线主版、桃红柳绿套色、开脸粉晕、门神胖娃程式。
- 温度与性格：暖｜喜庆、饱满、人间烟火的祈愿感。
- 适用：民俗年节、雕版印刷史、色彩心理学、吉祥符号语义学、民间信仰；不适用：冷峻极简与哀伤沉重题材。

## 二、复刻钥匙

1. 墨线主版＋桃红柳绿高饱和套色平涂——线是骨架、色靠墨线镇住。
2. 开脸粉晕是全画唯一渐变（脸颊手部手绘柔过渡）。
3. 满构图对称＋吉祥符号填角（蝙蝠、铜钱、莲花、卷云）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F4E7C7 | rice paper cream | 纸底米黄 |
| 主色 | #E8493F | peach red | 年画大红/桃红 |
| 次色 | #3D8C5F | willow green | 柳绿 |
| 强调一 | #F5A81C | gamboge yellow | 藤黄 |
| 强调二 | #4467A8 | indigo blue | 靛青 |

- 规律：桃红柳绿高饱和套色互撞、靠墨线主版镇住；开脸桃粉 #E3B8C8 晕染是全画唯一渐变；纸底微黄可见；允许 1-2mm 套版错位。

## 四、光线模型

- 模型：无光源模型的版印平面光——颜色是符号而非明暗，只有脸部带手绘粉晕柔过渡。
- 英文描述词：no light model, flat woodblock print rendering, color is symbolic not tonal, only faces carry soft hand-painted blush gradients。
- 调色名：nianhua-flat-festive。

## 五、质感与年代伪影

- 木版套印错位 2 档（registration offset）、纸纹 2 档（rice paper grain）、手绘晕染 2 档（hand-blushed face shading）。
- 边缘品质：墨线主版等宽圆润流畅（「勾」的功夫），色块压线平涂；做旧等级：轻——纸底微黄。
- 年代伪影：套版错位 1-2mm、纸底微黄与版框压痕。

## 六、画幅与构图律

- 画幅：门神成对竖幅 4:5；娃娃题材方形或横幅均可，皆取满构图。
- 铁律：满构图、左右对称或成对（门神必成对）；主角居中占画面 60% 以上。
- 四角与空隙填吉祥符号（蝙蝠、铜钱、莲花、卷云）；上方常留题字横批位。

## 七、图形与材质语言

- 造型程式：娃娃「童颜佛身、戏姿武架」，门神顶盔贯甲对称站立；衣纹甲片图案化排布。
- 材质隐喻：梨木雕版、水色套印、宣纸——一切像刚从年画作坊里刷印出来的。

## 八、媒介宣称

- mediumClaim：half-printed half-painted Chinese nianhua woodblock print on rice paper with hand-blushed details。
- 表面处理：matte 水印平涂，禁光泽与体积渲染。

## 九、字体图文

- 标题：方正综艺 / 汉仪大黑（年画标题浓墨感）；正文：思源黑体 Regular。
- 图内文字政策：图像生成默认 no text；字幕以墨黑排在题字横批位，可配大红底色块。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese New Year woodblock print in Yangliuqing and Taohuawu folk style, half-printed half-painted nianhua, bold even black keyblock outlines with flat overprinted colors of peach red #E8493F, gamboge yellow #F5A81C, willow green #3D8C5F and indigo blue #4467A8, chubby auspicious baby hugging a giant carp and lotus, door god armor patterns, hand-blushed pink cheek gradients, slight woodblock registration offset, cream rice paper base, dense symmetrical festive composition filled with folk auspicious symbols, jubilant Lunar New Year mood, flat decorative folk print, no shading, no perspective"
- 负面短语："no western realistic shading, no perspective depth, no muted desaturated palette, no thin sketchy lines, no empty minimalist background, no modern objects, no anime style, no watercolor bleeding, no gloomy mood, no text, no watermark"
- 色板行："Palette: peach red #E8493F, gamboge yellow #F5A81C, willow green #3D8C5F, indigo blue #4467A8, cheek blush pink #E3B8C8, rice paper cream #F4E7C7"
- 冲突禁词：realistic shading / perspective / desaturated palette / sketchy lines / minimalist background / watercolor bleeding。

## 十一、动效倾向（运镜语言）

- 能量档位：high；缓动人格：喜庆蹦跳派——back.out 弹性落位，挤压回弹但墨线线框不破。
- 入场：ent-pop-scale 胖娃蹦出、ent-slide-fade 吉祥符号列队入画；转场：trn-wipe-mask 如刷版套色、trn-color-carry 大红块接力。
- 编排：emp-squash-pop 胖娃弹性强调；cho-stagger-list 符号依次蹦入四角；txt-keyword-pop 标题词跳出。
- 禁忌：清空画面的动效、缓慢阴郁的漂移、打破对称的散乱运动。

## 十二、禁止项与验收清单

- 禁止明暗体积塑造；禁止低饱和灰调；禁止取消墨线主版；禁止大片空白构图。
- [ ] 1. 墨线主版等宽圆润，色块平涂压线，允许微错版。
- [ ] 2. 吸管抽查主色落在桃红/藤黄/柳绿/靛青高饱和家族。
- [ ] 3. 脸颊手部可见手绘粉晕，为全画唯一渐变。
- [ ] 4. 满构图对称，四角填吉祥符号，无大片空白。
- [ ] 5. 并排缩略图与已验收帧同属一批「过年的画」。
`,
    builtIn: true,
  },
  {
    id: 'zh-indigo-calico',
    name: '蓝印花布',
    nameEn: 'Indigo Calico Resist',
    category: '中华美学',
    description:
      '靛蓝布面上开满白色点线小花，像夜空里的星图，大块白花里还带着细细的冰裂纹。一蓝一白两极统治全画、断刀点线互不连通，素朴安静的布衣温情。',
    suitableFor: '化学防染原理（靛蓝还原-氧化显色）、植物染料与色素化学、纺织史与棉作农业、图案数学（连续纹样与对称群）、可持续手工艺',
    palette: {
      bg: '#1E3F66',
      primary: '#EFE8D8',
      secondary: '#3C5E85',
      accent: ['#16304F', '#6E7F95'],
    },
    fonts: { display: '方正宋刻本秀楷 / 思源宋体（布衣素朴）', body: '思源宋体 Light' },
    mood: ['素朴', '安静', '布衣温情', '星图感'],
    forbidden: [
      '禁止白形互相连通成长线条（断刀军规）',
      '禁止出现蓝白之外的颜色',
      '禁止把白画成冷纯白（是豆浆暖灰白）',
      '禁止蜡染式的自由曲线细线（那是 batik 的 canting 语法）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '布衣素朴派：power1.inOut 匀缓位移，点线各自独立出现，无连笔无拖尾',
      entranceStyle: '遮罩揭示（ent-mask-reveal）如刮浆显花 + 缓慢升起（ent-rise）纹样自布面浮现',
      transitionStyle: '图形匹配（trn-graphic-match）团花对团花 + 遮罩擦除（trn-wipe-mask）沿布幅方向',
      notes:
        '点线纹样用 cho-stagger-cascade 逐点显现（呼应断刀点线互不连通）；布面 amb-breathing 手染斑驳微呼吸；强调用 emp-accent-pulse 白花微亮；禁连续线条生长类动效',
    },
    mediumClaim: 'paste-resist indigo-dyed cotton calico textile, hand-stenciled and vat-dyed folk cloth',
    texture: {
      heroTexture: '靛蓝棉布纹与手染斑驳，大白面内走极细冰裂纹',
      secondary: ['豆灰浆防染白花点线', '布边手染不匀的呼吸'],
      grainLevel: 2,
      grainPromptWord: 'cotton weave texture',
      edgeQuality: '断刀点线互不连通，白形边缘微晕',
      agingLevel: '中——手作布衣的使用感',
    },
    lighting: {
      model: '平面织物光，无投影，手染不匀即全部明暗生命（flat textile lighting, hand-dye unevenness as tonal life）',
      shadow: '无投影，布面哑光',
      gradeName: 'indigo-matte-cloth',
    },
    eraArtifacts: ['冰裂纹（灰浆龟裂渗染）', '手染深浅不匀', '布幅毛边与折痕'],
    promptKit: {
      styleSuffix:
        'Nantong indigo blue calico textile aesthetic, Chinese soybean-and-lime paste-resist stencil dyeing, deep indigo cotton ground #1E3F66 with reserved white patterns #EFE8D8, motifs built entirely from disconnected dots, short broken knife-cut lines and small petal shapes, phoenix, lotus and auspicious folk emblems arranged in symmetrical medallions, fine ice-crackle veins where dye seeped into large white areas, slightly uneven hand-dyed mottling, visible cotton weave texture, rustic Jiangnan folk charm, strict two-color blue and white, flat quilt-cover pattern composition, no gradients, no third color',
      negativePrompt:
        'no third color, no smooth vector shapes, no connected continuous outlines, no photographic negative look, no wax batik lines, no glossy fabric, no perspective, no shading, no navy-black crush, no text, no watermark',
      paletteLine:
        'Palette: indigo ground #1E3F66, deep indigo #16304F, light indigo #3C5E85, soybean resist white #EFE8D8, gray-blue halo #6E7F95, paste residue tan #A79E8C',
      bannedWords: ['third color', 'connected outlines', 'wax batik', 'photographic negative', 'glossy fabric', 'vector shapes'],
    },
    rendering: {
      cssVars: {
        '--bg': '#1E3F66',
        '--primary': '#EFE8D8',
        '--secondary': '#3C5E85',
        '--accent': '#16304F',
        '--accent-2': '#6E7F95',
      },
      grainOverlayOpacity: 0.1,
      halftone: false,
      vignette: 0.05,
    },
    design: `# DESIGN：蓝印花布（zh-indigo-calico）v1.0

## 一、风格宣言

- 第一眼感觉：靛蓝布面上开满白色点线小花，像夜空里的星图，大块白花里还带着细细的冰裂纹。
- 来源考证：民间蓝草染色可溯春秋战国，宋称「药斑布」、明称「浇花布」；南通蓝印花布印染技艺 2006 年列入首批国家级非物质文化遗产（蓝印花布主产区首个国家级项目）。工艺：牛皮纸刷桐油刻花版→黄豆粉+石灰粉（比例约 1:0.7）调防染浆刮浆→靛蓝缸反复浸染氧化→刮灰显花；刻版以「断刀」刀法表现大块图案，成品带染色中自然形成的冰裂纹。参考：中国非遗数字博物馆项目页 https://www.ihchina.cn/project_details/14296/ ；南通大学蓝印花布简介 https://fzfz.ntu.edu.cn/2019/1106/c2224a63310/page.htm
- 一句话 DNA：豆灰浆防染的蓝白两极——断刀点线互不连通、大白面冰裂纹、棉布呼吸。
- 温度与性格：冷（色）而温（情）｜素朴、安静、布衣人家的日常温情。
- 适用：化学防染原理、植物染料化学、纺织史、图案数学、可持续手工艺；不适用：多彩绚丽与高科技题材。

## 二、复刻钥匙

1. 靛蓝深浅两阶＋豆灰暖白的两极色制——一蓝一白统治全画，无第三色。
2. 断刀点线面互不连通的纹样语法（镂空版必须连版，故所有白形不连通）。
3. 大白面内的冰裂纹＋手染斑驳与布边呼吸。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #1E3F66 | indigo ground | 靛蓝主底 |
| 主色 | #EFE8D8 | soybean resist white | 防染白花（豆浆灰白偏暖） |
| 次色 | #3C5E85 | light indigo | 浅靛过渡 |
| 强调一 | #16304F | deep indigo | 深靛（多次浸染） |
| 强调二 | #6E7F95 | gray-blue halo | 灰蓝晕边 |

- 规律：一蓝一白两极统治全画；白不是纯白而是豆灰暖白；蓝有深浅两阶靠复染次数区分；灰浆残痕土色 #A79E8C 点到即止；无第三色。

## 四、光线模型

- 模型：平面织物光——无投影，手染不匀提供全部明暗生命，布面哑光。
- 英文描述词：flat textile lighting, no cast shadows, slight hand-dye unevenness provides all tonal life, matte cloth surface。
- 调色名：indigo-matte-cloth。

## 五、质感与年代伪影

- 棉布纹 2 档（cotton weave texture）、染色斑驳 2 档（hand-dye mottling）、冰裂纹 2 档（resist crackle veins）。
- 边缘品质：断刀点线互不连通、白形边缘微晕；做旧等级：中——手作布衣的使用感。
- 年代伪影：冰裂纹（灰浆龟裂渗染）、手染深浅不匀、布幅毛边与折痕。

## 六、画幅与构图律

- 画幅：被面式方形或 4:3；二方连续/四方连续横向铺满时取 16:9。
- 铁律：纹样铺满或中心团花＋四角隅纹的被面式布局；严格平面无透视。
- 叙事场景也压成剪影纹样；可露布幅毛边与折痕暗示实物。

## 七、图形与材质语言

- 纹样由点、短线、小块面构成且彼此断开（断刀军规）；花卉禽鸟高度几何化程式化（凤穿牡丹、狮子滚绣球、五福捧寿）。
- 材质隐喻：靛蓝染缸、豆灰防染浆、棉布——一切像从染坊竹竿上晾下来的。

## 八、媒介宣称

- mediumClaim：paste-resist indigo-dyed cotton calico textile, hand-stenciled and vat-dyed folk cloth。
- 表面处理：matte 布面哑光，禁光泽面料与丝绸反光。

## 九、字体图文

- 标题：方正宋刻本秀楷 / 思源宋体（布衣素朴）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕以豆灰白 #EFE8D8 排在靛蓝底上，笔画可做断点处理呼应断刀。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Nantong indigo blue calico textile aesthetic, Chinese soybean-and-lime paste-resist stencil dyeing, deep indigo cotton ground #1E3F66 with reserved white patterns #EFE8D8, motifs built entirely from disconnected dots, short broken knife-cut lines and small petal shapes, phoenix, lotus and auspicious folk emblems arranged in symmetrical medallions, fine ice-crackle veins where dye seeped into large white areas, slightly uneven hand-dyed mottling, visible cotton weave texture, rustic Jiangnan folk charm, strict two-color blue and white, flat quilt-cover pattern composition, no gradients, no third color"
- 负面短语："no third color, no smooth vector shapes, no connected continuous outlines, no photographic negative look, no wax batik lines, no glossy fabric, no perspective, no shading, no navy-black crush, no text, no watermark"
- 色板行："Palette: indigo ground #1E3F66, deep indigo #16304F, light indigo #3C5E85, soybean resist white #EFE8D8, gray-blue halo #6E7F95, paste residue tan #A79E8C"
- 冲突禁词：third color / connected outlines / wax batik / photographic negative / glossy fabric / vector shapes。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：布衣素朴派——power1.inOut 匀缓位移，点线各自独立出现。
- 入场：ent-mask-reveal 如刮浆显花、ent-rise 纹样自布面浮现；转场：trn-graphic-match 团花对团花、trn-wipe-mask 沿布幅擦除。
- 编排：cho-stagger-cascade 逐点显现呼应断刀语法；amb-breathing 手染斑驳微呼吸；emp-accent-pulse 白花微亮。
- 禁忌：连续线条生长、彩色闪烁、透视纵深运动。

## 十二、禁止项与验收清单

- 禁止白形连通成长线；禁止蓝白之外的颜色；禁止冷纯白；禁止蜡染自由曲线。
- [ ] 1. 所有白形互不连通，由点、短线、小块面构成。
- [ ] 2. 吸管抽查只有蓝白两系，白为豆灰暖白。
- [ ] 3. 大块白面内可见极细冰裂纹。
- [ ] 4. 布面带手染深浅不匀与棉布纹。
- [ ] 5. 并排缩略图与已验收帧同属一匹「染坊蓝布」。
`,
    builtIn: true,
  },
  {
    id: 'zh-kesi-silk-sheen',
    name: '缂绣丝光',
    nameEn: 'Kesi Silk Tapestry Sheen',
    category: '中华美学',
    description:
      '素缎上一枝荷花由深到浅晕出五阶丝光，颜色像会随视角流动，色界处有刀刻般的细缝。通经断纬的画面级织造、劈丝细腻、色界断痕，典雅精微的宫廷气。',
    suitableFor: '纺织工程（经纬结构、通经断纬）、蚕丝蛋白与光泽光学（各向异性反射）、蚕桑生命周期、劳动价值与时间经济学（一寸缂丝一寸金）、精细运动技能与专注力',
    palette: {
      bg: '#E8E2D4',
      primary: '#C97F94',
      secondary: '#4E7D5B',
      accent: ['#C8A345', '#86A8C8'],
    },
    fonts: { display: '思源宋体 Medium（宫廷典雅衬线）', body: '思源宋体 Light' },
    mood: ['典雅', '精微', '宫廷气', '丝光流转'],
    forbidden: [
      '禁止出现绣绷/麻布底/十字绣格（西式 embroidery 联想是最大污染源）',
      '禁止平滑喷枪渐变（渐变必须是可见的丝线阶梯）',
      '禁止墨线勾边（边界靠色纬交换产生）',
      '禁止满画金线（金是点睛不是主角，面积不超 5%）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '丝光流转派：sine.inOut 柔缓，高光沿丝线方向扫过，动作如织机节奏细密均匀',
      entranceStyle: '遮罩揭示（ent-mask-reveal）沿纬线横向织出 + 虚焦聚现（ent-blur-focus）丝光渐显',
      transitionStyle: '失焦叠化（trn-defocus-dissolve）+ 色彩接力（trn-color-carry）荷粉色阶带入下一幕',
      notes:
        '各向异性丝光用 emp-highlight-sweep 沿丝线方向扫光；织纹特写 cam-push-focus 贴近色界断痕；缎面 amb-glow-pulse 微闪；文字 txt-mask-rise 如从缎面织出；禁大幅快动',
    },
    mediumClaim: 'kesi cut-silk tapestry weave with split-floss embroidery details, courtly silk textile artifact',
    texture: {
      heroTexture: '各向异性丝光渐晕，一色劈 3-5 阶的可见丝线阶梯',
      secondary: ['色界雕镂断痕与细密横向织纹', '钉金线骨架点睛（面积不超 5%）'],
      grainLevel: 1,
      grainPromptWord: 'fine weft texture',
      edgeQuality: '无墨线——形状边界由色纬交换产生的细小竖向断痕',
      agingLevel: '无——宫廷织造如新，素缎底至多微微泛黄',
    },
    lighting: {
      model: '柔和定向丝光，各向异性高光随丝线方向流转（soft directional anisotropic silk sheen）',
      shadow: '无投影——每块色随视角微微发光',
      gradeName: 'kesi-silk-luster',
    },
    eraArtifacts: ['色界雕镂细缝（通经断纬遗迹）', '素缎底微微泛黄'],
    promptKit: {
      styleSuffix:
        'Chinese kesi silk tapestry and Suzhou embroidery aesthetic, cut-silk tapestry weave with painterly color gradations, lotus pond with mandarin ducks in the manner of Song dynasty kesi masterpieces, lustrous split-silk floss shading each petal through four or five tonal steps from #C97F94 to #E8E2D4, fine horizontal weft texture with tiny slit gaps along color boundaries, couched gold thread accents #C8A345, pale cream silk ground with generous emptiness, elegant courtly refinement, soft directional sheen shifting across shapes, precise botanical drawing, dense luminous thread detail, no ink outlines, no rough canvas, no chunky yarn',
      negativePrompt:
        'no embroidery hoop, no burlap or linen canvas, no cross-stitch pixel look, no chunky knitting yarn, no black outlines, no flat vector fills, no watercolor bleeding, no photorealism, no gaudy saturation, no text, no watermark',
      paletteLine:
        'Palette: cream silk ground #E8E2D4, lotus pink #C97F94, leaf green sheen #4E7D5B, blue-gray feather #86A8C8, couched gold #C8A345, dark brown weft #75604E',
      bannedWords: ['embroidery hoop', 'cross-stitch', 'burlap canvas', 'chunky yarn', 'black outlines', 'airbrush gradient'],
    },
    rendering: {
      cssVars: {
        '--bg': '#E8E2D4',
        '--primary': '#C97F94',
        '--secondary': '#4E7D5B',
        '--accent': '#C8A345',
        '--accent-2': '#86A8C8',
      },
      grainOverlayOpacity: 0.05,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：缂绣丝光（zh-kesi-silk-sheen）v1.0

## 一、风格宣言

- 第一眼感觉：素缎上一枝荷花由深到浅晕出五阶丝光，颜色像会随视角流动，色界处有刀刻般的细缝。
- 来源考证：缂丝（kesi，「织中之圣」）以生丝为经、彩色熟丝为纬，「通经断纬」局部挖织，图案轮廓处「承空观之，如雕镂之象」故名缂丝；南宋朱克柔创「朱缂法」以多色阶纬线长短参差产生晕色，代表作《莲塘乳鸭图》（上海博物馆藏，存世七件中唯一有图题名款字章者）；苏州缂丝织造技艺 2006 年列入首批国家级非遗、2009 年并入 UNESCO 人类非遗「中国传统桑蚕丝织技艺」。苏绣以「劈丝」著称——一根丝线可劈至十六分之一甚至更细。参考：苏州非遗信息网缂丝项目页 https://szfy.wglj.suzhou.com.cn/fy-project/473 ；中国非遗数字博物馆缂丝页 https://www.ihchina.cn/art/detail/id/14279.html
- 一句话 DNA：通经断纬的画面级织造——丝光渐晕、劈丝细腻、色界雕镂断痕。
- 温度与性格：暖（缎光柔和）｜典雅、精微、「一寸缂丝一寸金」的宫廷气。
- 适用：纺织工程、光泽光学、蚕桑生物、劳动价值经济学、精细技能；不适用：粗犷街头与快节奏爆点题材。

## 二、复刻钥匙

1. 一色劈 3-5 阶的丝光渐晕＋各向异性微闪——渐变是可见的丝线阶梯而非喷枪。
2. 色界「雕镂」断痕与细密横向织纹——无墨线，边界由色纬交换产生。
3. 宋画折枝构图＋素缎大留白，金线只做骨架点睛。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #E8E2D4 | cream silk ground | 素缎底色 |
| 主色 | #C97F94 | lotus pink | 荷粉渐晕主色 |
| 次色 | #4E7D5B | leaf green sheen | 叶绿丝光 |
| 强调一 | #C8A345 | couched gold | 钉金线（面积不超 5%） |
| 强调二 | #86A8C8 | blue-gray feather | 青灰羽色 |

- 规律：颜色以「渐晕色阶」出现（一色劈 3-5 阶，阶间可见）；每块色随丝线方向带各向异性微闪；深棕勾纬 #75604E 做最深一阶；金线只做骨架与点睛。

## 四、光线模型

- 模型：柔和定向丝光——各向异性高光随丝线方向流转，每块色随视角微微发光，无投影。
- 英文描述词：soft directional sheen, anisotropic silk highlights shifting across thread direction, each color patch glows subtly at a different angle, no cast shadows, luminous textile surface。
- 调色名：kesi-silk-luster。

## 五、质感与年代伪影

- 丝光 3 档（anisotropic silk sheen）、织纹 2 档（fine weft texture）、劈丝细节 2 档（split-floss stitch detail）、金线 1 档（couched gold thread）。
- 边缘品质：无墨线，边界为色纬交换的细小竖向断痕；做旧等级：无——宫廷织造如新。
- 年代伪影：色界雕镂细缝、素缎底微微泛黄。

## 六、画幅与构图律

- 画幅：立轴/册页比例优先（4:5、3:4）；16:9 取横卷折枝局部。
- 铁律：宋画式折枝花鸟构图，主体偏置、大片素缎地留白。
- 密度对比——主体织纹细密 vs 底子素净；特写镜头贴近显露织纹与断痕。

## 七、图形与材质语言

- 花鸟为宋画写生程式（折枝、乳鸭、湖石）；渐变是纬线阶梯（长短戗、木梳戗）而非平滑喷枪；可见细密横向织纹。
- 材质隐喻：生丝经线、熟丝彩纬、钉金线——一切像从缂机上剪下来的画。

## 八、媒介宣称

- mediumClaim：kesi cut-silk tapestry weave with split-floss embroidery details, courtly silk textile artifact。
- 表面处理：satin 各向异性丝光，禁镜面反光与粗麻质感。

## 九、字体图文

- 标题：思源宋体 Medium（宫廷典雅衬线）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕以深棕勾纬色 #75604E 细字排在素缎留白处。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese kesi silk tapestry and Suzhou embroidery aesthetic, cut-silk tapestry weave with painterly color gradations, lotus pond with mandarin ducks in the manner of Song dynasty kesi masterpieces, lustrous split-silk floss shading each petal through four or five tonal steps from #C97F94 to #E8E2D4, fine horizontal weft texture with tiny slit gaps along color boundaries, couched gold thread accents #C8A345, pale cream silk ground with generous emptiness, elegant courtly refinement, soft directional sheen shifting across shapes, precise botanical drawing, dense luminous thread detail, no ink outlines, no rough canvas, no chunky yarn"
- 负面短语："no embroidery hoop, no burlap or linen canvas, no cross-stitch pixel look, no chunky knitting yarn, no black outlines, no flat vector fills, no watercolor bleeding, no photorealism, no gaudy saturation, no text, no watermark"
- 色板行："Palette: cream silk ground #E8E2D4, lotus pink #C97F94, leaf green sheen #4E7D5B, blue-gray feather #86A8C8, couched gold #C8A345, dark brown weft #75604E"
- 冲突禁词：embroidery hoop / cross-stitch / burlap canvas / chunky yarn / black outlines / airbrush gradient。
- 污染预警：图像模型听到 embroidery 默认给「绣绷+麻布+粗线十字绣」，锚点必须始终携带 kesi silk tapestry、split-silk floss、Song dynasty 三词并配足负面提示。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：丝光流转派——sine.inOut 柔缓，动作如织机节奏细密均匀。
- 入场：ent-mask-reveal 沿纬线横向织出、ent-blur-focus 丝光渐显；转场：trn-defocus-dissolve 失焦叠化、trn-color-carry 荷粉色阶接力。
- 编排：emp-highlight-sweep 沿丝线方向扫光；cam-push-focus 贴近色界断痕；amb-glow-pulse 缎面微闪；txt-mask-rise 文字如从缎面织出。
- 禁忌：大幅快动、弹跳、硬切连发。

## 十二、禁止项与验收清单

- 禁止绣绷/麻布底/十字绣格；禁止平滑喷枪渐变；禁止墨线勾边；禁止满画金线。
- [ ] 1. 渐变呈可见的 3-5 阶丝线阶梯，非喷枪柔化。
- [ ] 2. 色界处可见细小竖向雕镂断痕，无墨线勾边。
- [ ] 3. 每块色带各向异性丝光微闪，方向随形。
- [ ] 4. 金线面积不超 5%，只做骨架点睛。
- [ ] 5. 并排缩略图与已验收帧同属一批「缂机上的画」。
`,
    builtIn: true,
  },
  {
    id: 'zh-seal-carving',
    name: '金石篆刻',
    nameEn: 'Seal Carving Vermilion',
    category: '中华美学',
    description:
      '一方朱红大印钤在米白纸面正中，白文笔画带着刀刻崩边，红得庄严又斑驳。朱白反转的两极图面、刀痕崩边与钤印斑驳，文人风骨的斩钉截铁。',
    suitableFor: '文字学与汉字演变（篆隶楷脉络）、身份认证与信用史（印信制度→数字签名）、材料硬度与工具力学、减法创作思维、书法与图形设计的负空间',
    palette: {
      bg: '#F5EFDF',
      primary: '#C8352A',
      secondary: '#2A2622',
      accent: ['#A82A20', '#C4B49A'],
    },
    fonts: { display: '方正小篆 / 汉仪篆书（印面篆书）', body: '思源宋体 Regular' },
    mood: ['金石气', '决断', '文人风骨', '斩钉截铁'],
    forbidden: [
      '禁止画成西式火漆蜡封或橡皮图章（污染源，负面提示压制）',
      '禁止笔画光滑无崩边（刀味是本体）',
      '禁止朱色做纯色平涂（钤盖必有斑驳飞白）',
      '禁止红白黑之外的颜色',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '刀笔决断派：power4.out 快落慢收，钤印一按到底，落点带一帧震颤',
      entranceStyle: '预备下压（ent-anticip-in）如印章举起落下 + 弹性落位（ent-pop-scale）钤印按压瞬间',
      transitionStyle: '硬切（trn-hard-cut）刀起刀落 + 方形图形匹配（trn-match-shape）印面对印面',
      notes:
        '钤印落点用 emp-hit-stop + emp-shake 单帧震颤如盖印；朱白反转做图形匹配转场；边款小字 txt-word-by-word 竖行浮现；禁缓慢漂移——每个动作都要斩钉截铁',
    },
    mediumClaim: 'cinnabar seal paste impression stamped on rice paper, Chinese seal carving print',
    texture: {
      heroTexture: '朱砂印泥钤盖斑驳，带飞白与钤压不匀',
      secondary: ['刀痕崩边与印框残破', '纸白纸纹与青田石面颗粒（刻石特写用）'],
      grainLevel: 2,
      grainPromptWord: 'mottled seal paste',
      edgeQuality: '直中带崩、转角见刀的篆书刻痕，边框残破',
      agingLevel: '中——崩边残破是刀味本体',
    },
    lighting: {
      model: '平面钤印光，印泥浓淡即唯一明暗（flat stamped impression, paste density as the only tonality）',
      shadow: '无光源模型，钤压不匀处见飞白',
      gradeName: 'seal-vermilion-flat',
    },
    eraArtifacts: ['刀痕崩边与印框残破', '钤印飞白与叠印重影'],
    promptKit: {
      styleSuffix:
        'Chinese seal carving art, giant zhuwen and baiwen seal impression as the whole picture, cinnabar-red seal paste #C8352A stamped on pale rice paper #F5EFDF, archaic seal script characters with knife-cut strokes, chipped crumbling edges and worn border frame, red-field seal with white intaglio characters paired with white-field seal with red relief characters, mottled uneven paste texture from hand stamping, small black side-inscription calligraphy, square composition with grid divisions, bold epigraphic strength of Xiling Seal Society tradition, monumental minimal red-and-white graphic, no gradients, no photorealism',
      negativePrompt:
        'no rubber stamp look, no western wax seal, no smooth clean vector edges, no gradients, no third color beyond red white and a little black, no rounded modern typography, no glossy plastic, no busy background, no photorealistic hands, no text, no watermark',
      paletteLine:
        'Palette: cinnabar seal red #C8352A, deep stamped red #A82A20, rice paper white #F5EFDF, inscription ink black #2A2622, Qingtian stone #C4B49A, knife-cut gray #8C8072',
      bannedWords: ['rubber stamp', 'wax seal', 'smooth vector edges', 'gradients', 'glossy plastic', 'rounded typography'],
    },
    rendering: {
      cssVars: {
        '--bg': '#F5EFDF',
        '--primary': '#C8352A',
        '--secondary': '#2A2622',
        '--accent': '#A82A20',
        '--accent-2': '#C4B49A',
      },
      grainOverlayOpacity: 0.08,
      halftone: false,
      vignette: 0,
    },
    design: `# DESIGN：金石篆刻（zh-seal-carving）v1.0

## 一、风格宣言

- 第一眼感觉：一方朱红大印钤在米白纸面正中，白文笔画带着刀刻崩边，红得庄严又斑驳。
- 来源考证：中国印章史逾 3000 年（商玺→秦汉印制度高峰→明清文人流派印），篆刻以石材为载体、刻刀为工具、篆书为表象；「金石篆刻（西泠印社）」2006 年列入首批国家级非遗，「中国篆刻」2009 年由西泠印社（1904 年创立，「天下第一名社」）与中国篆刻艺术院联合申报入选 UNESCO 人类非物质文化遗产代表作名录。核心语法：朱文（阳刻红字）与白文（阴刻红底白字）、刀痕崩边、朱砂印泥钤盖。参考：中国非遗数字博物馆中国篆刻专题 http://www.ihchina.cn/jinshizhuanke.html ；文旅部 2009 年人类非遗名录中国项目简介 https://www.mct.gov.cn/whzx/bnsj/fwzwhycs/201111/t20111128_765135.html
- 一句话 DNA：方寸印面放大为整幅画面——朱白反转、刀痕崩边、钤印斑驳。
- 温度与性格：暖（朱砂）｜金石气、决断、文人风骨的斩钉截铁。
- 适用：文字学汉字演变、印信与信用史、材料工具力学、减法思维、负空间设计；不适用：柔和渐变与多彩缤纷题材。

## 二、复刻钥匙

1. 朱白反转的两极图面——朱文（红色阳线）与白文（红底白字）双语法并置。
2. 刀痕崩边＋钤印斑驳——直中带崩、转角见刀、飞白可见。
3. 方寸界格＋边款墨黑小字＋大片纸白呼吸。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #F5EFDF | rice paper white | 纸白/白文留白 |
| 主色 | #C8352A | cinnabar seal red | 印泥朱砂红 |
| 次色 | #2A2622 | inscription ink black | 边款墨黑小字 |
| 强调一 | #A82A20 | deep stamped red | 朱红深部（钤压不匀） |
| 强调二 | #C4B49A | Qingtian stone | 青田石色（刻石场景用） |

- 规律：一朱一白定乾坤，朱面积与白面积的博弈就是构图；朱面带钤盖的细微斑驳与飞白；刀痕灰 #8C8072 只在刻石特写；黑只出现在边款小字。

## 四、光线模型

- 模型：平面钤印光——印泥浓淡即唯一明暗，钤压不匀处见干笔飞白，无光源模型。
- 英文描述词：flat stamped impression, paste density variation as the only tonality, slightly dry-brush edges where pressure was uneven, no light source model。
- 调色名：seal-vermilion-flat。

## 五、质感与年代伪影

- 印泥斑驳 2 档（mottled paste impression）、崩边残破 3 档（chipped knife-cut erosion）、纸纹 1 档（rice paper grain）、石面颗粒 1 档（stone grain，刻石特写用）。
- 边缘品质：直中带崩、转角见刀、边框残破；做旧等级：中——崩边残破是刀味本体。
- 年代伪影：刀痕崩边与印框残破、钤印飞白与叠印重影。

## 六、画幅与构图律

- 画幅：方形 1:1 优先（印面正方为主）；16:9 时朱白双印左右并置。
- 铁律：方形印面居中放大占屏；边款竖行小字居侧；大面积纸白呼吸。
- 笔画排布讲究疏密对比（「疏可走马、密不透风」）；界格（田字/日字）分字；刻石特写时刀口斜切、石屑迸溅定格。

## 七、图形与材质语言

- 篆书笔画经刀刻转译——直中带崩、转角见刀、边框残破；朱文是红色阳线、白文是红底白字的负形反转。
- 材质隐喻：青田石、刻刀、朱砂印泥、宣纸——一切像文人案头刚钤下的一方印。

## 八、媒介宣称

- mediumClaim：cinnabar seal paste impression stamped on rice paper, Chinese seal carving print。
- 表面处理：matte 钤印平面，禁光泽塑料与立体浮雕效果。

## 九、字体图文

- 标题：方正小篆 / 汉仪篆书（印面篆书）；正文：思源宋体 Regular。
- 图内文字政策：图像生成默认 no text；字幕以边款墨黑 #2A2622 竖行小字居侧，如刻款。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "Chinese seal carving art, giant zhuwen and baiwen seal impression as the whole picture, cinnabar-red seal paste #C8352A stamped on pale rice paper #F5EFDF, archaic seal script characters with knife-cut strokes, chipped crumbling edges and worn border frame, red-field seal with white intaglio characters paired with white-field seal with red relief characters, mottled uneven paste texture from hand stamping, small black side-inscription calligraphy, square composition with grid divisions, bold epigraphic strength of Xiling Seal Society tradition, monumental minimal red-and-white graphic, no gradients, no photorealism"
- 负面短语："no rubber stamp look, no western wax seal, no smooth clean vector edges, no gradients, no third color beyond red white and a little black, no rounded modern typography, no glossy plastic, no busy background, no photorealistic hands, no text, no watermark"
- 色板行："Palette: cinnabar seal red #C8352A, deep stamped red #A82A20, rice paper white #F5EFDF, inscription ink black #2A2622, Qingtian stone #C4B49A, knife-cut gray #8C8072"
- 冲突禁词：rubber stamp / wax seal / smooth vector edges / gradients / glossy plastic / rounded typography。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：刀笔决断派——power4.out 快落慢收，钤印一按到底。
- 入场：ent-anticip-in 印章举起落下、ent-pop-scale 钤印按压瞬间；转场：trn-hard-cut 刀起刀落、trn-match-shape 印面对印面。
- 编排：emp-hit-stop + emp-shake 钤印落点单帧震颤；txt-word-by-word 边款竖行浮现。
- 禁忌：缓慢漂移、弹性摇摆、柔化叠化——每个动作都要斩钉截铁。

## 十二、禁止项与验收清单

- 禁止西式火漆蜡封或橡皮图章；禁止笔画光滑无崩边；禁止朱色纯色平涂；禁止红白黑之外的颜色。
- [ ] 1. 印面笔画直中带崩、转角见刀，边框残破。
- [ ] 2. 朱面带钤盖斑驳与飞白，非纯色平涂。
- [ ] 3. 朱文/白文两语法可辨，负形反转成立。
- [ ] 4. 全画只有红白黑三色，黑仅在边款小字。
- [ ] 5. 并排缩略图与已验收帧同属一批「钤在纸上的方寸」。
`,
    builtIn: true,
  },
  {
    id: 'zh-garden-lattice',
    name: '漏窗框景',
    nameEn: 'Garden Lattice Framing',
    category: '中华美学',
    description:
      '白墙上一轮月洞门框住半架芭蕉一块湖石，花格漏窗把阳光筛成满墙碎影。墙-窗-景三层纵深取景、白墙大负空间做裱边，幽静含蓄的藏露游观。',
    suitableFor: '视觉心理与构图原理（框选注意力）、摄影取景教学、建筑空间设计、园林生态与微气候、中式美学哲学（藏露/虚实/借景思维）',
    palette: {
      bg: '#EDE7DA',
      primary: '#3A3E3B',
      secondary: '#4A6E4F',
      accent: ['#96A8B5', '#7A5C40'],
    },
    fonts: { display: '方正清刻本悦宋 / 思源宋体（文人园记）', body: '思源宋体 Light' },
    mood: ['幽静', '含蓄', '藏与露', '游观感'],
    forbidden: [
      '禁止框内塞满景物（框景要「少而精」，一石一蕉足矣）',
      '禁止取消白墙负空间（墙即画纸）',
      '禁止正面对称死板机位（东方取景是偏侧游观）',
      '禁止艳阳高对比（漫射天光军规）',
    ],
    motionDefaults: {
      energy: 'calm',
      easePersona: '游园漫步派：power1.inOut 匀缓横移，如沿游廊缓行，视线随框景停留',
      entranceStyle: '洞门遮罩揭示（ent-mask-reveal）月洞门为天然圆形遮罩 + 缓慢升起（ent-rise）景物入框',
      transitionStyle: '穿门纵深转场（trn-zoom-through）镜头穿过月洞门入下一景 + 墙面遮挡换场（trn-occlusion-wipe）白墙横移掠过',
      notes:
        '墙-窗-景三层用 cho-parallax-layers 做纵深视差；芭蕉竹影 amb-float-drift 微摆；花格碎影 amb-breathing 随云影呼吸；机位缓推（cam-push-in）向框内探入；禁快速剪切',
    },
    mediumClaim: 'classical Suzhou garden scene viewed through a lattice window, quiet architectural photography with painterly restraint',
    texture: {
      heroTexture: '粉墙灰浆肌理承接花格碎影',
      secondary: ['花格光影三档变化的碎影层', '框内湖石芭蕉的植物层次'],
      grainLevel: 1,
      grainPromptWord: 'whitewashed plaster',
      edgeQuality: '窗洞轮廓几何精确，植物边缘松动自然',
      agingLevel: '轻——墙面微驳落带雨痕',
    },
    lighting: {
      model: '江南漫射天光，花格在白墙筛出满墙碎影、框内略亮于墙面（diffuse Jiangnan daylight with lattice shadow play）',
      shadow: '花格碎影是画面第二层画，柔和有形',
      gradeName: 'garden-diffuse-daylight',
    },
    eraArtifacts: ['墙面驳落与雨痕', '瓦当滴水的岁月苔痕'],
    promptKit: {
      styleSuffix:
        'classical Suzhou garden framed-scenery composition, view through a circular moon gate or ornamental lattice leak-window in a whitewashed wall #EDE7DA with dark gray tile coping #3A3E3B, geometric ice-crackle window lattice casting dappled patterned shadows, framed vignette of Taihu rock, banana leaves and bamboo #4A6E4F beyond the wall, layered depth of wall, window and garden, quiet diffuse Jiangnan daylight, asymmetric literati composition with generous blank wall as negative space, borrowed scenery framing technique, serene scholarly stillness, ink-painting restraint with precise architectural geometry, no bright saturation, no clutter',
      negativePrompt:
        'no symmetrical western architecture, no bright saturated colors, no people crowds, no modern buildings, no harsh direct sunlight, no fisheye distortion, no dense jungle filling the frame, no neon, no photorealistic HDR look, no text, no watermark',
      paletteLine:
        'Palette: whitewashed wall #EDE7DA, dark tile gray #3A3E3B, Taihu rock gray-green #6E7D6A, banana bamboo green #4A6E4F, water sky blue-gray #96A8B5, wooden lattice brown #7A5C40',
      bannedWords: ['western architecture', 'saturated colors', 'modern buildings', 'harsh sunlight', 'fisheye', 'neon'],
    },
    rendering: {
      cssVars: {
        '--bg': '#EDE7DA',
        '--primary': '#3A3E3B',
        '--secondary': '#4A6E4F',
        '--accent': '#96A8B5',
        '--accent-2': '#7A5C40',
      },
      grainOverlayOpacity: 0.04,
      halftone: false,
      vignette: 0.06,
    },
    design: `# DESIGN：漏窗框景（zh-garden-lattice）v1.0

## 一、风格宣言

- 第一眼感觉：白墙上一轮月洞门框住半架芭蕉一块湖石，花格漏窗把阳光筛成满墙碎影。
- 来源考证：江南古典园林造景语法，明末计成《园冶》已论「漏砖墙/漏明墙」；框景（洞门空窗为画框摄景入画）、漏景（花窗透景似隔非隔）、借景（远借北寺塔式的园外纳景）为三大取景法。代表实例：拙政园 260 余个形态各异的花窗与「梧竹幽居」月洞门、留园长廊漏窗阵列；苏州古典园林 1997 年列入世界文化遗产。参考：苏州市园林局造园艺术专页 https://ylj.suzhou.gov.cn/szsylj/ylys/201903/484421d38f504f5787a8f307925e3ad7.shtml ；中国科普博览园林漏窗页 http://www.kepu.net.cn/gb/civilization/gardens/adorn/ado505.html
- 一句话 DNA：景在框中、框亦是景——月洞门做画框、白墙做裱边、湖石芭蕉偏置留白。
- 温度与性格：中性偏冷｜幽静、含蓄、「藏与露」的文人游观感。
- 适用：构图原理、摄影取景教学、建筑空间设计、园林生态、中式美学哲学；不适用：热闹拥挤与高饱和商业题材。

## 二、复刻钥匙

1. 墙-窗-景的三层纵深取景法——框内是「画」、框外是「裱」。
2. 白墙大负空间（占 40% 以上）＋花格筛出的满墙碎影。
3. 太湖石/芭蕉/竹的园林道具词汇表，框内景物少而精。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #EDE7DA | whitewashed wall | 粉墙暖白（墙即画纸） |
| 主色 | #3A3E3B | dark tile gray | 黛瓦深灰与窗洞轮廓 |
| 次色 | #4A6E4F | banana bamboo green | 芭蕉竹绿（框内探出） |
| 强调一 | #96A8B5 | water sky blue-gray | 水面天光青灰 |
| 强调二 | #7A5C40 | wooden lattice brown | 木色窗棂 |

- 规律：黑白灰建筑域占七成，植物绿只从框内探出一两处；太湖石灰绿 #6E7D6A 做框内主角；框内景物饱和度略高于框外白墙；光影在白墙上作第二层画。

## 四、光线模型

- 模型：江南漫射天光——花格在白墙上筛出满墙碎影，框内略亮于墙面，框外柔和空气感纵深。
- 英文描述词：diffuse Jiangnan daylight, lattice casting patterned shadows on the white wall, framed view slightly brighter than the wall plane, soft atmospheric depth beyond the opening。
- 调色名：garden-diffuse-daylight。

## 五、质感与年代伪影

- 墙面灰浆肌理 1 档（whitewashed plaster）、花格光影 3 档（lattice shadow play）、植物层次 2 档（layered foliage）。
- 边缘品质：窗洞轮廓几何精确，植物边缘松动自然；做旧等级：轻——墙面微驳落带雨痕。
- 年代伪影：墙面驳落雨痕、瓦当滴水苔痕。

## 六、画幅与构图律

- 画幅：16:9 游廊连窗横卷；竖幅取单窗全景。
- 铁律：框景三层纵深（墙-窗洞-园景）；月洞门居中或漏窗偏置于三分线；白墙负空间占 40% 以上。
- 游廊连窗的连续构图宜横卷；框内是「画」、框外是「裱」。

## 七、图形与材质语言

- 月洞正圆/宝瓶/海棠/蕉叶等窗洞轮廓；窗芯花格分直线系（冰裂纹、定胜、万字）与曲线系（鱼鳞、海棠花）。
- 框内湖石讲「瘦皱漏透」、芭蕉大叶与竹竿细直成对比；材质隐喻：灰浆白墙、青瓦、木棂、湖石。

## 八、媒介宣称

- mediumClaim：classical Suzhou garden scene viewed through a lattice window, quiet architectural photography with painterly restraint。
- 表面处理：matte 灰浆与漫射天光，禁 HDR 高对比与镜面反射。

## 九、字体图文

- 标题：方正清刻本悦宋 / 思源宋体（文人园记）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕以黛瓦深灰 #3A3E3B 排在白墙负空间处，如园记题刻。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "classical Suzhou garden framed-scenery composition, view through a circular moon gate or ornamental lattice leak-window in a whitewashed wall #EDE7DA with dark gray tile coping #3A3E3B, geometric ice-crackle window lattice casting dappled patterned shadows, framed vignette of Taihu rock, banana leaves and bamboo #4A6E4F beyond the wall, layered depth of wall, window and garden, quiet diffuse Jiangnan daylight, asymmetric literati composition with generous blank wall as negative space, borrowed scenery framing technique, serene scholarly stillness, ink-painting restraint with precise architectural geometry, no bright saturation, no clutter"
- 负面短语："no symmetrical western architecture, no bright saturated colors, no people crowds, no modern buildings, no harsh direct sunlight, no fisheye distortion, no dense jungle filling the frame, no neon, no photorealistic HDR look, no text, no watermark"
- 色板行："Palette: whitewashed wall #EDE7DA, dark tile gray #3A3E3B, Taihu rock gray-green #6E7D6A, banana bamboo green #4A6E4F, water sky blue-gray #96A8B5, wooden lattice brown #7A5C40"
- 冲突禁词：western architecture / saturated colors / modern buildings / harsh sunlight / fisheye / neon。

## 十一、动效倾向（运镜语言）

- 能量档位：calm；缓动人格：游园漫步派——power1.inOut 匀缓横移，视线随框景停留。
- 入场：ent-mask-reveal 月洞门为天然圆形遮罩、ent-rise 景物入框；转场：trn-zoom-through 穿过月洞门入下一景、trn-occlusion-wipe 白墙横移掠过。
- 编排：cho-parallax-layers 墙-窗-景三层纵深视差；amb-float-drift 芭蕉竹影微摆；amb-breathing 花格碎影随云影呼吸；cam-push-in 向框内缓推。
- 禁忌：快速剪切、鱼眼畸变、正面死板机位。

## 十二、禁止项与验收清单

- 禁止框内塞满景物；禁止取消白墙负空间；禁止正面对称死板机位；禁止艳阳高对比。
- [ ] 1. 画面存在墙-窗-景三层纵深，框内略亮于墙面。
- [ ] 2. 白墙负空间占 40% 以上，光影在墙上作第二层画。
- [ ] 3. 框内景物少而精（一石一蕉足矣），饱和度略高于框外。
- [ ] 4. 窗洞/花格轮廓几何精确，机位偏侧非死板正面。
- [ ] 5. 并排缩略图与已验收帧同属一座「游观的园子」。
`,
    builtIn: true,
  },
  {
    id: 'zh-bamboo-slips',
    name: '简牍墨书',
    nameEn: 'Bamboo Slips Manuscript',
    category: '中华美学',
    description:
      '一排金黄竹条编成的卷册横展开来，每条竹片上一行浓黑隶书，编绳把它们串成时间的琴键。等宽竹条竖行阵列＋韦编绳横压，古奥书卷的两千年档案尘光。',
    suitableFor: '文字载体演进史（甲骨→简帛→纸→屏幕）、信息存储密度与检索、秦汉法律与行政制度（睡虎地秦律/里耶档案）、考古与文献学、书写材料科学',
    palette: {
      bg: '#C8A86A',
      primary: '#26201A',
      secondary: '#E0CFA8',
      accent: ['#8C6E48', '#5E4A34'],
    },
    fonts: { display: '方正隶变 / 汉仪隶书（秦汉古隶）', body: '思源宋体 Light' },
    mood: ['古奥', '书卷', '档案尘光', '竖行节奏'],
    forbidden: [
      '禁止画成纸质书页或西式羊皮卷（材料军规：竹条）',
      '禁止用印刷体（必须是毛笔隶书的手写呼吸）',
      '禁止竹条排列绝对整齐（微错位是真实感来源）',
      '禁止青绿新竹色（是陈年竹黄）',
    ],
    motionDefaults: {
      energy: 'medium',
      easePersona: '简册开卷派：power2.out 卷轴展开先快后缓，竹条落位如琴键依次按下',
      entranceStyle: '竹条依次滑入（ent-slide-fade）+ 文字级联（ent-text-cascade）隶书一简一行逐列浮现',
      transitionStyle: '整卷横移（trn-world-pan）卷轴继续展开即换幕 + 遮罩擦除（trn-wipe-mask）沿竹条竖向',
      notes:
        '竹条阵列用 cho-stagger-list 依次入场如编简；文字用 txt-word-by-word 随读随现；横向展卷用 cam-pan 匀速巡行；卷端陈化 amb-breathing 尘光微动；禁纸页翻页类动效',
    },
    mediumClaim: 'ink-brushed bamboo slips manuscript scroll, Qin-Han archive document artifact',
    texture: {
      heroTexture: '竹面纤维纹与纵向圆竹明暗，每根竹条带一线缎面微光',
      secondary: ['墨书浓淡与飞白', '编绳麻褐与卷端陈化深褐'],
      grainLevel: 2,
      grainPromptWord: 'bamboo fiber grain',
      edgeQuality: '等宽竹条硬边＋简端参差与个别残断',
      agingLevel: '重度——两千年档案尘光，卷端陈化深褐',
    },
    lighting: {
      model: '暖调中性档案光，圆竹条各带一线缎面微光、墨字哑黑（warm neutral archive light, satin sheen along rounded slats）',
      shadow: '卷端柔和陈化暗角',
      gradeName: 'bamboo-archive-warm',
    },
    eraArtifacts: ['卷端陈化深褐', '个别简条残断', '编绳磨损松脱'],
    promptKit: {
      styleSuffix:
        'ancient Chinese bamboo slips manuscript aesthetic, vertical strips of golden-tan bamboo #C8A86A bound with hemp cords into an unrolled scroll, dense columns of ink-black early clerical script #26201A brushed one line per narrow slat, subtle satin sheen and fiber grain of bamboo, two or three horizontal binding cords crossing the strips, slight stagger and rotation between slats, darkened aged scroll ends #5E4A34, horizontal unrolled composition with one end still coiled, Qin and Han dynasty archive document mood, scholarly antiquarian atmosphere, warm neutral lighting, strong vertical rhythm grid, no paper, no modern typography',
      negativePrompt:
        'no paper pages, no modern fonts, no printed text look, no white background, no vertical hanging scroll painting, no green fresh bamboo, no photorealistic hands, no book binding with spine, no bright colors, no text, no watermark',
      paletteLine:
        'Palette: bamboo tan #C8A86A, slat highlight #E0CFA8, slat edge brown #A8874E, carbon ink black #26201A, hemp cord brown #8C6E48, aged scroll end #5E4A34',
      bannedWords: ['paper pages', 'modern fonts', 'printed text', 'white background', 'fresh green bamboo', 'book spine'],
    },
    rendering: {
      cssVars: {
        '--bg': '#C8A86A',
        '--primary': '#26201A',
        '--secondary': '#E0CFA8',
        '--accent': '#8C6E48',
        '--accent-2': '#5E4A34',
      },
      grainOverlayOpacity: 0.12,
      halftone: false,
      vignette: 0.12,
    },
    design: `# DESIGN：简牍墨书（zh-bamboo-slips）v1.0

## 一、风格宣言

- 第一眼感觉：一排金黄竹条编成的卷册横展开来，每条竹片上一行浓黑隶书，编绳把它们串成时间的琴键。
- 来源考证：竹木简牍是纸张普及前（战国至魏晋）中国的主流书写载体，以丝麻绳编联成册（「韦编三绝」之韦即熟牛皮绳）。代表文物：睡虎地秦简（1975 年湖北云梦出土 1155 枚，简长 23.1-27.8cm、宽 0.5-0.8cm，残存上中下三道编连丝线痕，墨书秦隶，藏湖北省博物馆）；里耶秦简（2002 年湖南龙山出土 3.6 万余枚秦代县级行政档案，藏里耶秦简博物馆，含最早邮书「迁陵以邮行洞庭」）。参考：睡虎地秦简条目 https://zh.wikipedia.org/wiki/%E4%BA%91%E6%A2%A6%E7%9D%A1%E8%99%8E%E5%9C%B0%E7%A7%A6%E7%AE%80 ；里耶秦简条目 https://zh.wikipedia.org/wiki/%E9%87%8C%E8%80%B6%E7%A7%A6%E7%B0%A1
- 一句话 DNA：版式由材料决定——等宽竹条竖行阵列、韦编绳横压、秦汉古隶墨书。
- 温度与性格：暖（竹黄）｜古奥、书卷、两千年档案库的尘光感。
- 适用：文字载体演进、信息存储检索、秦汉法律行政、考古文献学、书写材料科学；不适用：现代科技感与多彩活泼题材。

## 二、复刻钥匙

1. 等宽竹条竖行网格（条宽约画幅 1/40-1/60）＋两三道编绳横压全卷。
2. 古隶墨书一简一行的文字节奏——蚕头雁尾、横向取势，文字密度即画面灰度。
3. 竹黄暖底＋卷端陈化＋半卷形制（一端卷起成筒）。

## 三、色彩系统

| 角色 | 色值 | 英文色名 | 用途 |
|---|---|---|---|
| 背景 | #C8A86A | bamboo tan | 竹黄底色暖域 |
| 主色 | #26201A | carbon ink black | 墨书浓黑（图） |
| 次色 | #E0CFA8 | slat highlight | 竹面高光 |
| 强调一 | #8C6E48 | hemp cord brown | 编绳麻褐 |
| 强调二 | #5E4A34 | aged scroll end | 卷端陈化深褐 |

- 规律：竹黄暖域为底、墨黑文字为图；竹条深部边缘 #A8874E 做条与条的分界；每根竹条自带一条纵向明暗（圆竹剖面）；编绳两三道横线是画面唯一横向元素。

## 四、光线模型

- 模型：暖调中性档案光——圆竹条各带一线缎面微光，墨字哑黑，卷端柔和陈化暗角。
- 英文描述词：warm neutral archive light, subtle satin sheen along each rounded slat, matte carbon ink, soft aging vignette at scroll ends。
- 调色名：bamboo-archive-warm。

## 五、质感与年代伪影

- 竹纹 2 档（bamboo fiber grain）、墨书浓淡 1 档（carbon ink density）、陈化做旧 2 档（aged darkened edges）。
- 边缘品质：等宽竹条硬边＋简端参差与个别残断；做旧等级：重度——两千年档案尘光。
- 年代伪影：卷端陈化深褐、个别简条残断、编绳磨损松脱。

## 六、画幅与构图律

- 画幅：16:9 或更宽横向展卷优先；竖幅取三五根简的局部特写。
- 铁律：竖行文字阵列横向铺展；卷轴半展（一端卷起成筒）暗示「册」的形制；题头写于简端。
- 条与条之间微错位微旋转；简端参差与个别残断制造节奏；文字密度即画面灰度。

## 七、图形与材质语言

- 等宽竹条竖向阵列（条宽约为画幅 1/40-1/60）；隶书笔画蚕头雁尾、横向取势、一简一行；编绳上中下三道横压全卷。
- 材质隐喻：陈年竹黄、麻绳、松烟墨——一切像从两千年档案库里取出的卷册。

## 八、媒介宣称

- mediumClaim：ink-brushed bamboo slips manuscript scroll, Qin-Han archive document artifact。
- 表面处理：竹面 satin 微光＋墨字 matte，禁纸面质感与印刷平滑。

## 九、字体图文

- 标题：方正隶变 / 汉仪隶书（秦汉古隶）；正文：思源宋体 Light。
- 图内文字政策：图像生成默认 no text；字幕以墨黑 #26201A 竖行排布呼应简册，一列不过十余字。

## 十、图像生成提示词修饰段

- styleSuffix（逐字锁定，禁止同义改写）：
  "ancient Chinese bamboo slips manuscript aesthetic, vertical strips of golden-tan bamboo #C8A86A bound with hemp cords into an unrolled scroll, dense columns of ink-black early clerical script #26201A brushed one line per narrow slat, subtle satin sheen and fiber grain of bamboo, two or three horizontal binding cords crossing the strips, slight stagger and rotation between slats, darkened aged scroll ends #5E4A34, horizontal unrolled composition with one end still coiled, Qin and Han dynasty archive document mood, scholarly antiquarian atmosphere, warm neutral lighting, strong vertical rhythm grid, no paper, no modern typography"
- 负面短语："no paper pages, no modern fonts, no printed text look, no white background, no vertical hanging scroll painting, no green fresh bamboo, no photorealistic hands, no book binding with spine, no bright colors, no text, no watermark"
- 色板行："Palette: bamboo tan #C8A86A, slat highlight #E0CFA8, slat edge brown #A8874E, carbon ink black #26201A, hemp cord brown #8C6E48, aged scroll end #5E4A34"
- 冲突禁词：paper pages / modern fonts / printed text / white background / fresh green bamboo / book spine。

## 十一、动效倾向（运镜语言）

- 能量档位：medium；缓动人格：简册开卷派——power2.out 展卷先快后缓，竹条落位如琴键依次按下。
- 入场：ent-slide-fade 竹条依次滑入、ent-text-cascade 隶书逐列浮现；转场：trn-world-pan 整卷横移续展、trn-wipe-mask 沿竹条竖向擦除。
- 编排：cho-stagger-list 竹条依次入场如编简；txt-word-by-word 文字随读随现；cam-pan 横向匀速巡卷；amb-breathing 尘光微动。
- 禁忌：纸页翻页、弹跳旋转、现代 UI 式滑动。

## 十二、禁止项与验收清单

- 禁止纸质书页或西式羊皮卷；禁止印刷体；禁止竹条绝对整齐；禁止青绿新竹色。
- [ ] 1. 画面由等宽竹条竖向阵列构成，条宽约画幅 1/40-1/60。
- [ ] 2. 两三道编绳横压全卷，是唯一横向元素。
- [ ] 3. 文字为手写隶书带浓淡飞白，一简一行。
- [ ] 4. 竹条微错位微旋转，简端参差带残断与陈化。
- [ ] 5. 并排缩略图与已验收帧同属一批「档案库的卷册」。
`,
    builtIn: true,
  },
]
