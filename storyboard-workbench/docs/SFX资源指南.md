# SFX 资源指南（免费商用音源 + 科普片推荐清单）

> 调研时间 2026-07；授权细节与出处见 `docs/research/2026-07-20-SFX扩展生态调研.md`。
> 使用流程（AI 代理操作手册）见 `skills/sfx-import/SKILL.md`；批量导入用 `scripts/import-sfx.mjs`。
> **红线**：本项目成片会商用投放——只收「免费商用」素材；需署名的素材必须把署名要求记进库（`license` 字段）。

## 一、来源站对比表

### 首选（零署名、免费商用）

| 来源 | 规模/音质 | 授权 | 署名 | API/批量 | 科普动画适用类目 |
|---|---|---|---|---|---|
| **Pixabay Audio**（pixabay.com/sound-effects） | 12 万+，mp3，社区上传质量参差需试听 | Pixabay Content License：免费商用，禁原样转售 | 不需要 | 有 API（禁系统性批量抓取，结果需缓存 24h） | 全类目最全：whoosh/riser/UI/自然拟音都有，第一站 |
| **Mixkit**（mixkit.co） | 数千条，官方精选质量稳 | Mixkit SFX Free License：免费商用，禁原样转售 | 不需要 | 无 API，站内分类页手动下载 | 转场 whoosh、UI pop、cinematic 重音，精选省筛选时间 |
| **Freesound（筛 CC0）**（freesound.org） | 60 万+ 总量，CC0 子集也极大；wav 居多 | 逐条三档：**CC0 / CC-BY / CC-BY-NC**——只收 CC0；CC-BY 要记署名 | CC0 不需要 | **有正式 APIv2**：`filter='license:"Creative Commons 0"'`，可按时长/评分过滤 | 拟音最强（水滴/玻璃/纸张/机械），冷门材质声首选 |
| **Kenney.nl** | UI Audio 50 条、Interface Sounds 100 条等成包 ogg/wav | **CC0 1.0** 全站 | 不需要 | 直接下 zip 包，一次入库整包 | UI 弹出/点击/切换的批量底料，游戏感干净 |
| **Sonniss GDC 包**（sonniss.com/gameaudiogdc） | 10 年累计 200GB+ 专业厂商 wav，音质天花板 | GDC Bundle License：免费商用免署名；禁转售原始文件、**禁 AI 训练** | 不需要 | 种子/zip 整包下载 | cinematic whoosh/impact/riser 专业级；体积大按需挑 |
| **OpenGameArt（筛 CC0）** | 游戏音效为主 | 逐条标注，认准 CC0（也有 CC-BY/GPL） | CC0 不需要 | 无 API，按 tag 浏览 | UI/合成器 blip/8-bit 点缀 |

### 可用但有条件（署名或档位限制）

| 来源 | 条件 | 用法建议 |
|---|---|---|
| **Zapsplat**（16 万+，分类细） | 免费档需署名 "ZapSplat"，且限 mp3 + 每小时 4 个下载；Gold（小额捐赠/订阅）后免署名+wav | 免费档用时 `license` 记 `ZapSplat Standard License（需署名 ZapSplat）`；批量需求建议一次性升 Gold |
| **YouTube 音频库**（YouTube Studio 内） | 音效档大多免署名，但**授权只明确覆盖 YouTube 平台**；标 CC-BY 的曲目跨平台可用需署名 | 只发 YouTube 的项目可用；多平台分发选别家 |
| **Kevin MacLeod / incompetech**（BGM 为主） | CC-BY 4.0：商用可，**必须署名**（曲名 + Kevin MacLeod (incompetech.com) + CC-BY 4.0）；付费 Standard License 可免署名 | BGM 兜底；署名文案原样记入 `license` 并写进成片简介 |
| **Uppbeat** | 免费档每月 3 个下载、每视频要贴专属 credit 码，且不覆盖企业/广告用途 | 流程太重，仅个人频道零星用；不作为批量来源 |
| **99Sounds / VideoEditingSFX / YouTubeSFX 等免费包站** | 各自站点授权（一般免费商用），下载前逐站确认 | 动效向精选包，一次入库整包省事 |

### 禁用

| 来源 | 原因 |
|---|---|
| **BBC Sound Effects**（33,000 条） | RemArc Licence 仅限个人/教育/研究用途，**商用必须另行购买**（走 Pro Sound Effects）——不进库 |
| Freesound 的 CC-BY-NC 条目 | 禁商用 |
| YouTube 音频库标注"仅限 YouTube"的素材 | 跨平台分发风险 |
| Meta AudioGen 生成物 | 模型权重 CC-BY-NC，禁商用 |
| ElevenLabs **免费档**生成物 | 免费档无商用授权（Starter $6/月起才有） |

## 二、科普动画推荐音效清单（72 条）

列说明：**对应事件类型** = 库内 tags（`SFX_EVENT_TYPES` 九枚举）；搜索关键词直接粘进来源站搜索框。声型对照：riser/impact/whoosh/tick 同名直落，sparkle→shimmer。

### A. UI 弹出系（pop）——元素入场 `ent-pop`、关键词强调 `txt-keyword`、地图点亮 `dat-map`

| # | 名称 | 用途 | 推荐来源 | 搜索关键词 | 事件类型 |
|---|---|---|---|---|---|
| 1 | pop-bubble-soft | 单元素轻弹出 | Pixabay | soft pop bubble ui | pop |
| 2 | pop-bubble-wet | 水感弹出（生物/化学题材） | Freesound CC0 | bubble pop wet plop | pop |
| 3 | pop-cartoon | 卡通感弹出（儿童向） | Mixkit | cartoon pop boing | pop |
| 4 | pop-cork | 瓶塞 pop（揭示语义） | Freesound CC0 | cork pop bottle | pop |
| 5 | pop-ui-click-set | UI 点击成组样本（防机枪感备双样本） | Kenney UI Audio | （整包）click switch | pop, tick |
| 6 | pop-blip-digital | 数字 blip（图表点亮） | OpenGameArt | blip ui digital short | pop, tick |
| 7 | pop-squash | 压扁回弹（`emp-squash`） | Pixabay | squash boing rubber | pop |
| 8 | pop-mouth | 口哨式 pop（拟人轻快） | Freesound CC0 | mouth pop click | pop |
| 9 | pop-notification | 通知弹窗感 | Mixkit | notification pop alert | pop, ding |
| 10 | pop-sonar-ping | 声呐 ping（地图/扫描） | Pixabay | sonar ping blip | pop, ding |

### B. Whoosh 系（whoosh）——入退场滑动/飞入、转场、运镜、组级联

| # | 名称 | 用途 | 推荐来源 | 搜索关键词 | 事件类型 |
|---|---|---|---|---|---|
| 11 | whoosh-soft-short | 元素滑入落定（`ent-slide/fly`） | Mixkit | soft whoosh swish short | whoosh |
| 12 | whoosh-airy | 气声 whoosh（轻转场） | Pixabay | airy whoosh soft transition | whoosh |
| 13 | whoosh-sharp-fast | 甩镜/金田冲拉（`trn-whip-pan`/`cam-kanada`） | Sonniss GDC | sharp whoosh whip fast | whoosh |
| 14 | whoosh-zip | 残影快入快出（`ent-smear`/`ext-obake`） | Pixabay | zip whoosh fast cartoon | whoosh |
| 15 | whoosh-fabric | 布料扫过（遮罩揭示 `ent-mask`） | Freesound CC0 | fabric swish cloth whoosh | whoosh |
| 16 | whoosh-paper-flip | 纸张翻页转场 | Freesound CC0 | paper flip page turn whoosh | whoosh, custom |
| 17 | whoosh-deep-cinematic | 章节级大转场（配 impact 用） | Sonniss GDC | cinematic whoosh transition deep | whoosh |
| 18 | whoosh-reverse | 倒放 whoosh（退场/倒叙） | Pixabay | reverse whoosh suck out | whoosh |
| 19 | whoosh-doppler | 多普勒掠过（飞行物） | Freesound CC0 | doppler flyby whoosh pass | whoosh |
| 20 | whoosh-group-cascade | 组级联一声盖全组（`cho-`） | Mixkit | soft whoosh sweep group | whoosh |
| 21 | whoosh-pitch-up | 音高上行（升起语义 `ent-rise`） | Pixabay | whoosh rise up pitch | whoosh, riser |
| 22 | whoosh-pitch-down | 音高下行（清场退位 `ext-`） | Pixabay | whoosh down descend out | whoosh |

### C. 数据/计数系（tick / ding）——数字滚动 `emp-count`/`dat-number`、清单落位、打字机

| # | 名称 | 用途 | 推荐来源 | 搜索关键词 | 事件类型 |
|---|---|---|---|---|---|
| 23 | tick-counter-loop | 数字滚动循环底（与读数同长） | Pixabay | tick counter loop ratchet | tick |
| 24 | tick-single-soft | 单发轻 tick（聚光命中 `dat-spotlight`） | Kenney Interface | soft tick click ui | tick |
| 25 | tick-ratchet | 棘轮感刻度（进度/表盘） | Freesound CC0 | ratchet click mechanical | tick |
| 26 | tick-typewriter | 打字机键击（`txt-typewriter`，按意群批配） | Freesound CC0 | typewriter key tap mechanical | tick |
| 27 | tick-keyboard-soft | 现代键盘轻敲（代码/输入场景） | Zapsplat | soft keyboard typing single | tick |
| 28 | tick-clock | 时钟滴答（时间流逝） | Pixabay | clock tick tock single | tick |
| 29 | tick-camera-shutter | 快门（定格/截图语义） | Mixkit | camera shutter click | tick, impact |
| 30 | ding-counter-end | 滚动定格收尾 ding（`emp-count` 结尾） | Pixabay | ding bell short counter end | ding |
| 31 | ding-glass-bright | 玻璃质感提示音（结论点亮 `dat-tame`） | Freesound CC0 | glass ding bright chime | ding |
| 32 | ding-correct | 答对/验证通过 | Kenney Interface | correct chime success | ding |
| 33 | ding-xylophone | 木琴单音（轻快强调） | Pixabay | xylophone single note ding | ding |
| 34 | ding-elevator | 到站 ding（步骤完成） | Freesound CC0 | elevator ding bell arrive | ding |

### D. 重音/冲击系（impact / rumble）——闪切 `trn-flash-cut`、大字砸落 `txt-tome`、冲击帧 `ent-impact`

| # | 名称 | 用途 | 推荐来源 | 搜索关键词 | 事件类型 |
|---|---|---|---|---|---|
| 35 | impact-cinematic-hit | 章节高潮落点（收束三段式中段） | Sonniss GDC | cinematic impact hit boom | impact |
| 36 | impact-soft-thud | 轻落地（元素落定补重量） | Mixkit | soft thud impact drop | impact |
| 37 | impact-taiko | 太鼓重击（`ent-impact`/`txt-tome`） | Freesound CC0 | taiko drum hit slam | impact |
| 38 | impact-stamp | 图章/stamp 落纸（结论盖章） | Pixabay | stamp slam thump | impact |
| 39 | impact-glass-break | 玻璃碎裂（打破误解语义） | Pixabay | glass break shatter | impact, custom |
| 40 | impact-punch-air | 空气重拳（对比揭穿） | Sonniss GDC | punch impact air whoosh | impact |
| 41 | impact-sub-drop | 亚低频下坠（震撼揭示） | Sonniss GDC | sub drop bass impact | impact, rumble |
| 42 | rumble-short | 短低鸣（震屏 `emp-shake`） | Pixabay | short rumble bass thud | rumble |
| 43 | rumble-earthquake | 持续低频（宏大尺度：地质/宇宙） | Freesound CC0 | earthquake rumble low deep | rumble |
| 44 | rumble-thunder-distant | 远雷（气象/紧张氛围） | Pixabay | distant thunder rumble | rumble |

### E. 铺垫/上扬系（riser）——蓄力 `emp-tame`、柱状图生长 `dat-bar`、推镜 `cam-push`

| # | 名称 | 用途 | 推荐来源 | 搜索关键词 | 事件类型 |
|---|---|---|---|---|---|
| 45 | riser-soft-swell | 柔和渐强（数据生长 400-800ms） | Pixabay | soft riser swell grow | riser |
| 46 | riser-cinematic | 章节高潮铺垫（收束三段式头段，≤1.5s） | Sonniss GDC | cinematic riser build up | riser |
| 47 | riser-tension | 蓄力张力（タメツメ `emp-tame`） | Mixkit | tension riser build suspense | riser |
| 48 | riser-white-noise | 白噪音上扬（现代动效感） | Pixabay | white noise riser sweep up | riser |
| 49 | riser-orchestral | 弦乐渐强（三回 PAN `trn-dezaki-pan`） | Freesound CC0 | orchestral swell crescendo | riser |
| 50 | riser-low-sub | 低频缓推（`cam-push/zoom`，察觉阈下） | Sonniss GDC | low swell sub riser drone | riser |

### F. 微光/尾韵系（shimmer，声型 sparkle）——淡入 `ent-fade`、叠化、impact 后收尾

| # | 名称 | 用途 | 推荐来源 | 搜索关键词 | 事件类型 |
|---|---|---|---|---|---|
| 51 | shimmer-sparkle-tail | impact 后 0.7-1s 进的尾韵（收束三段式尾段） | Pixabay | sparkle shimmer magic tail | shimmer |
| 52 | shimmer-airy-pad | 气声微光（`ent-fade`/`ent-blur` 氛围） | Mixkit | airy shimmer soft pad | shimmer |
| 53 | shimmer-glitter | 高频闪烁（粒子系视觉） | Freesound CC0 | glitter twinkle sparkle short | shimmer |
| 54 | shimmer-wind-chime | 风铃轻扫（reveal 扫光） | Pixabay | wind chime soft sweep | shimmer |
| 55 | shimmer-morph | 轮廓承接微光（`trn-match-shape`） | Freesound CC0 | soft shimmer morph swell | shimmer |
| 56 | shimmer-magic-wand | 魔法棒（童趣揭示） | Mixkit | magic wand sparkle | shimmer |

### G. 材质拟音系（custom 为主）——描画 `ent-draw`、划除 `txt-strike`、科普题材专用

| # | 名称 | 用途 | 推荐来源 | 搜索关键词 | 事件类型 |
|---|---|---|---|---|---|
| 57 | pencil-scribble | 手绘描画全程（`ent-draw`/`dat-line`） | Freesound CC0 | pencil scribble draw sketch | custom |
| 58 | pencil-strike-out | 删除线划除（`txt-strike`） | Freesound CC0 | pencil strike cross out scribble | custom |
| 59 | marker-squeak | 白板马克笔（板书语义） | Zapsplat | marker whiteboard squeak write | custom |
| 60 | paper-crumple | 纸张揉皱（否定/作废） | Pixabay | paper crumple crush | custom |
| 61 | paper-slide | 纸张抽出/滑动（卡片切换） | Freesound CC0 | paper slide drag sheet | custom, whoosh |
| 62 | water-drop | 水滴（水循环/液体题材，也可当轻 pop） | Pixabay | water drop single plop | custom, pop |
| 63 | water-bubble-loop | 水下气泡循环（海洋/生物底床） | Freesound CC0 | underwater bubbles loop | custom |
| 64 | fizz-soda | 气泡嘶嘶（化学反应） | Pixabay | soda fizz bubbles hiss | custom |
| 65 | electric-spark | 电流火花（电学/神经元） | Freesound CC0 | electric spark zap short | custom, impact |
| 66 | electric-hum | 电流嗡鸣底（科技感底床） | Pixabay | electric hum buzz loop | custom |
| 67 | heartbeat-single | 心跳单发（生物/紧张节拍） | Pixabay | heartbeat single thump | custom, rumble |
| 68 | heartbeat-loop | 心跳循环（倒计时/悬念底） | Mixkit | heartbeat loop slow | custom |
| 69 | glass-clink | 玻璃轻碰（实验器皿） | Freesound CC0 | glass clink tap light | custom, ding |
| 70 | liquid-pour | 倒液体（实验/烹饪） | Zapsplat | liquid pour water glass | custom |
| 71 | gear-mechanism | 齿轮机械转动（原理/机器题材） | Freesound CC0 | gear mechanism clockwork turn | custom, tick |
| 72 | robot-servo | 伺服电机（机器人/AI 题材） | Sonniss GDC | servo motor robot move | custom |

> 补充：环境底床（雨声/风声/人群/森林鸟鸣等 amb- 层）按 sfx-map 纪律由 BGM 承担氛围、不配一次性音效，故不入此清单；确需环境声时去 Pixabay/Freesound CC0 按 `ambience + 场景词` 搜，同样规范入库。

## 三、AI 生成兜底（搜不到就生成）

| 方案 | 质量/能力 | 价格 | 授权 | 定位 |
|---|---|---|---|---|
| **ElevenLabs SFX**（首选） | 文生音效质量目前最好，一次出 4 个候选；支持 0.5-30s 时长控制 | API $0.12/分钟；平台档 200 credits/次（Starter $6/月含 30k credits） | **付费档 royalty-free 可商用；免费档禁商用** | 冷门语义音效（"玻璃珠滚过木桌"这类搜不到的组合）快速定制 |
| **Stable Audio 3.0 Small SFX**（本地兜底） | 开放权重、消费级设备可跑；SFX 专用小模型 | 免费（本地推理） | Stability AI Community License：年收入 <$1M 免费商用，生成物归你 | 零成本批量生成、离线可用；质量略逊 ElevenLabs |
| Meta AudioGen | 研究级 | 免费 | 权重 CC-BY-NC **禁商用** | 排除 |

生成音效入库规范：`license` 写生成器+授权档位（如 `ElevenLabs 生成（Starter 档，royalty-free）`），`sourceUrl` 写生成服务页；命名与打标同真实素材。提示词技巧：英文描述「声源 + 材质 + 动作 + 时长/包络」（如 "short soft whoosh, air friction, 300ms, fast attack"）。

## 四、入库速查

```bash
# 库列表
curl http://localhost:3107/api/sfx
# 批量导入（详见 skills/sfx-import/SKILL.md）
node scripts/import-sfx.mjs ./downloads/批次 --source pixabay --dry-run
```
