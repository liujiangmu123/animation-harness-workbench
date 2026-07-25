---
name: motion-extract
description: 用户给出动效参考（视频文件 / GIF / 逐帧截图序列 / 文字描述+链接，如竞品效果或 X 上的 demo）想提取为运动预设入库时使用。逐帧观察提参数 → 写配方卡（docs/motion-cards/）→ 人审 → 转 MotionPreset 写入 lib/library/motion/custom-moves.ts → 校验测试。用户说"把这个动效收进库里""照这个效果做个预设""提取这个动画"时触发。
---

# motion-extract：动效提取与配方卡入库

把"看到的好动效"变成"库里可复用的运动预设"。一条流水线六站：

```
输入 → 逐帧观察 → 写配方卡 → 人审 → 转 MotionPreset 写入 → 校验测试
```

知识分两层存放：**配方卡**（`docs/motion-cards/<id>.md`，人类可审的知识源）与
**MotionPreset**（`lib/library/motion/custom-moves.ts` 的 `CUSTOM_MOTION_PRESETS`
数组，机器可用的编译产物）。卡先行、预设后跟，双向可追溯。

开工前先读三个文件：`docs/motion-cards/_TEMPLATE.md`（卡模板）、
`lib/library/motion/custom-moves.ts` 文件头（写入格式）、本文全文。

## 第 0 站：先查重，再动手

提取前先扫一遍现有库（`lib/library/motion-seeds.ts` 的 BUILTIN 主表 +
PHYSICS / SHOTCRAFT / CUSTOM 挂靠包，共 160+ 条）：

- 已有近似预设且差异只是参数档位 → 不提卡，直接推荐现成预设给用户；
- 有近亲但语义分工不同（如"翻面入场"vs"翻面揭示"）→ 可以提，
  但卡的"意图"节必须写清分工声明（模仿 shotcraft-moves.ts 头部的差异化声明）；
- 全库无近亲 → 放心提。

查重招法：按动作动词（滑 / 弹 / 翻 / 描 / 滚 / 抖……）grep `name` 与 `intent`，
再按 category 扫同类条目的 nameEn。

## 第 1 站：输入形态与预处理

| 输入形态 | 预处理 |
|---|---|
| 视频文件 | `ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate,duration -of json <file>` 拿真实 fps；再 `ffmpeg -i <file> -vf fps=<fps> frames/%03d.png` 逐帧抽图（动效通常 <3s，全抽；长素材先粗看定位动效区间再 `-ss/-t` 截段抽帧） |
| GIF | 同上（ffmpeg 直接吃 GIF）；注意 GIF 常见 10-15fps 且逐帧 delay 不等，ffprobe 看不准时用 `-vf fps=30` 归一化后按输出帧数反推时长 |
| 逐帧截图序列 | 直接读图；**必须先问清或推断截图间隔**（每帧？每 2 帧？多少 fps 录的）——间隔不明则时长与缓动全不可信 |
| 文字描述 + 参考链接 | 能取到媒体就转上面三种路径；取不到（链接失效 / 无法访问）则基于描述 + 库内近亲预设的参数域做保守估计，卡的"来源"节写明"未逐帧观察，参数为估计值"，durationMs 值域取宽 |

抽出的帧按 3-5 帧一组连看（对比相邻帧差异），不要一帧一帧孤立看——
缓动形状与错峰只有在帧间差里才可见。

## 第 2 站：观察方法论（四步，缺一不可）

### 2.1 先数帧——总时长

- 找动效的**起动帧**（第一个像素开始变化）与**落定帧**（最后一次可感变化，
  含过冲回落），数出总帧数，记"NNf@MMfps"。
- 分段动效（如翻转 18f + 回弹 8f）逐段数，段边界通常是速度反转点或方向反转点。
- 落定后的静止帧也要数（hold），单独记——它进 holdRestMs，不进 durationMs。

### 2.2 辨缓动——曲线形状

看相邻帧位移差（Δ）的变化趋势，对号入座：

- **起快尾慢**（Δ 递减）＝ ease-out 族。收得干脆利落 → `power3.out`/`power4.out`；
  收得柔和绵长 → `power2.out`；对称呼吸感 → `sine` 族。
- **起慢尾快**（Δ 递增）＝ ease-in 族。多见于退场、加速撞击（`power2.in`）。
- **有回弹**（越过目标再回落）＝ `back` 族。量化过冲幅度：越过目标 ≈4% →
  `back.out(1.2)`；≈7% → `back.out(1.4)`——**本库 back 系数上限 1.4**，
  观察到更夸张的过冲照实记在卡里，入库时降档到 1.4 并在已知坑注明。
- **多次余振**（回摆 2 次以上）＝ elastic 形状——**本库仅允许
  `elastic.out(1, 0.3)` 用于震屏 / 落地衰减**，其余一律降档为 back 或
  拆成手写多段 keyframe（参考 phy-float-buoyancy 的 sine 衰减写法）。bounce 全禁。
- **匀速**（Δ 恒定）＝ linear——**警惕！** 匀速位移是本库硬禁令（进度条感）。
  先怀疑自己看错（抽帧太疏会把缓动抹平），确认真匀速则判断语义：
  机械 / 天体 / 扫掠 / 粒子流循环属于合法豁免（easing 里必须写明豁免语义），
  普通元素位移的匀速是参考素材的缺点，不搬运，卡的已知坑里记一笔。

### 2.3 量幅度——位移与缩放

- 位移：数起点到终点的像素距离，**换算成画面占比**（÷画面宽或高）记录——
  像素值不跨分辨率，比例才可移植。经验阈：1080p 全景机位下 <40px 位移
  读作原地淡入（等于没做），>80px 直线位移必须带 8-15% 弧线。
- 缩放：读起始 scale（元素初见帧的尺寸 ÷ 落定尺寸）与过冲峰值
  （最大帧尺寸 ÷ 落定尺寸）。峰值所在帧位置也要记（占总时长的百分比，
  健康区间 55-70%）。
- 透明度：opacity 何时补满（健康惯例：位移完成前 60% 内补满；
  opacity 绝不跟随 scale 过冲）。

### 2.4 看层级——错帧与配角

- 数**参与动画的图层**：主体之外有没有影子 / 残影 / 高光 / 粒子 / 背景反应？
- 逐层记起动帧：影子比主体晚几帧？残影副本几个、各差几帧？
  多元素群登场的错峰间隔几帧（60-120ms 是健康域）？
- 配角层常是效果的命门（如卡片翻面的侧棱高光、数字滚轮的错帧残影）——
  只搬主体不搬配角是复刻失败的头号原因，逐层记录进"动效核心"。

## 第 3 站：写配方卡

复制 `docs/motion-cards/_TEMPLATE.md` 为 `docs/motion-cards/<cus-语义名>.md`，
文件名即将来的预设 id。逐字段口径：

| 卡字段 | 填写口径 |
|---|---|
| frontmatter.name | `cus-` + kebab-case 语义名（动作导向，如 cus-card-flip-reveal，不要 cus-nice-effect 这类空名） |
| 一句话 | 30 字内"什么东西怎么动"；写不出说明还没看懂，回第 2 站 |
| 适用 | 叙事时刻（"结论揭晓时"），非元素清单 |
| 时长 | 帧数@fps + ms 换算，分段动效逐段列 |
| 能量 | calm（平叙）/ medium（讲重点）/ high（揭晓惊叹）三档 |
| 科普适用性 | 讲解语义（数据揭示 / 概念登场 / 因果演示 / 强调 / 转场）+ 适用元素（标题 / 正文 / 图标 / 卡片 / 数据图表 / 图像 / 全场景） |
| 来源 | 素材出处 + 观察日期；估计值要声明 |
| 意图 | 三件套：回答观众什么问题 + 观众应感受到什么 + 与库内近亲的分工声明 |
| 动效核心 | 第 2 站的全部观察结论：分段帧数、缓动形状、层级错帧、命门 |
| 参数表 | 参数 \| 典型值 \| 调节手感三列；调节手感写"调大调小的感官后果 + 哪头不得降档"，每行都要有 |
| 声音 | 声型 + 钉帧时机 + 防机枪感招法；无声音需求写"无——理由" |
| 已知坑 | ≥2 条，每条含具体数值与感官后果；观察到的原素材缺点也算坑 |
| 科普配音对位 | 起动提前量（惯例 150-400ms）+ 锚点帧对齐重读音节 + 落定 hold 时长 |

## 第 4 站：人审

把整张卡展示给用户过目，明确请求裁决：**"这张配方卡按此入库吗？"**
等待用户确认后才进第 5 站——预设一旦入库就会进选卡管线，人审是唯一的品味闸门。
用户提出修改 → 改卡 → 再次展示。用户只说"先存着" → 卡保持"状态: 草稿"，流程止步。

## 第 5 站：卡 → MotionPreset 转换与写入

### 5.1 字段映射表

| 预设字段 | 从卡的哪里来 | 转换规则 |
|---|---|---|
| id | frontmatter.name | 原样（cus- + kebab-case，全库唯一） |
| name / nameEn | 一句话提炼 | 中文 ≤6 字动作名 + 英文 Title Case |
| category | 科普适用性 | 挂靠九类枚举最近语义：entrance / exit / emphasis / transition / camera / choreography / ambient / data / text |
| intent | 意图节 | 浓缩为一段；**必须含"来源卡：docs/motion-cards/<id>.md"与分工声明** |
| energy | frontmatter.能量 | calm / medium / high 原样 |
| durationMs | 时长 + 参数表值域 | **帧→ms：ms = 帧数 ÷ fps × 1000**（本库 30fps 惯例 1f≈33ms）；recommended=观察值，min/max=参数表的合理值域端点；hold 不计入 |
| easing | 动效核心的缓动结论 | 按 2.2 的映射写 GSAP 命名；多段用"→"串接并括注每段语义；匀速豁免必须在字段内注明 |
| params | 参数表"典型值"列 | 拼成一段，保留值域与配比；弧线 / 错峰 / 残影等配角参数都要进来 |
| applicableTo | 科普适用性的元素清单 | 数组，用库内惯用词（标题 / 正文 / 图标 / 卡片 / 数据图表 / 图像 / 全场景） |
| narrationSync | 科普配音对位 | 起动提前量 + 锚点帧对齐规则 |
| forbidden | 已知坑提炼 | **每条格式"错误做法（感官后果 / 数值边界）"**；≥2 条；卡里的软性提醒升格为硬禁令措辞 |
| promptFragment | 一句话 + 动效核心 | **纯英文 ≤50 词**，给图像 / 视频生成器的画面描述，写运动不写实现（no GSAP terms） |
| gsapHint | 动效核心 | 可执行的 gsap./tl. 调用形态，含关键数值；复杂分段附 Remotion 帧函数思路 |
| tuningNotes | 参数表"调节手感"列 | 汇总成段：命门参数 + 两头拧过的感官后果 |
| knownPitfalls | 已知坑 | 数组原样搬运（含数值） |
| soundHint | 声音节 | 声型 + 钉帧 + 防机枪感 |
| audienceFeeling | 意图的观众感受句 | 原样 |
| holdRestMs | 科普配音对位的 hold | 数字（ms）；无明确 hold 需求可省略该字段 |
| builtIn | — | **恒为 false**（cus- 不在九类前缀表，标 true 击穿守门测试） |

### 5.2 写入

把转换好的对象**追加**进 `lib/library/motion/custom-moves.ts` 的
`CUSTOM_MOTION_PRESETS` 数组（文件头注有格式要求与完整示例注释块）。
只动这个数组，不碰文件其他部分，不碰其他 motion 模块。

### 5.3 落库回填

校验通过后（见第 6 站），回填配方卡的"落库信息"节
（预设 id / category / 入库日期 / 校验结果），frontmatter"状态"改为"已入库"。

## 第 6 站：校验测试（写入后必跑，全绿才算完成）

```bash
# 在 04动画分镜台复刻 目录下：
npx tsx scripts/validate-motion.ts                      # 逐条 pass/fail 表格（12 条规则）
npx vitest run tests/lib/custom-moves.test.ts           # 包守门：schema/barrel/全库撞 id
npx tsc --noEmit                                        # 类型检查
```

任何 FAIL：修正 custom-moves.ts（必要时连卡一起改）重跑，全绿前不得声称入库完成。

## 质量红线（validate-motion 逐条机器强制，写入前自查）

1. **id**：`cus-` 前缀 + kebab-case；全库唯一（与内置九类 + phy- + sc- 包对撞检查）。
2. **durationMs**：min ≤ recommended ≤ max。
3. **forbidden**：≥2 条非空，从已知坑提炼。
4. **promptFragment**：非空、纯英文（零 CJK 字符）、≤50 词。
5. **六要素非空**：intent / gsapHint / applicableTo / narrationSync / nameEn。
6. **builtIn = false**。
7. **弹性纪律**：back 系数 ≤1.4；easing 不含 elastic（gsapHint 白名单仅
   `elastic.out(1, 0.3)`）；bounce 全禁。
8. **匀速豁免**：easing 用 none / linear 必须注明豁免语义（机械 / 天体 / 扫掠 / 循环等）。
9. **来源卡可追溯**：intent 含"来源卡"标注。

## 边界与禁区

- 本 skill 只写 `docs/motion-cards/` 与 `lib/library/motion/custom-moves.ts`
  两处；`lib/contracts.ts`、BUILTIN 主表、其他 motion 模块、sfx-map 一律不碰。
- cus- 包没有音效前缀映射（sfx-map 不识别 cus-），声音知识全靠预设自身的
  soundHint 字段——这正是它必填的原因（无声音需求也要写明理由）。
- App 的运行时自定义预设 API（POST /api/library/motion，存
  `.storyboard-data/library/custom-motion-presets.json`，随机 id）是 UI 手加
  预设的通道，写入路径与本 skill 的代码路径互不相干；配方卡工作流一律走
  custom-moves.ts——进版本库、有测试守门、带知识字段。
- **读取侧是聚合的**：`GET /api/library/motion` 与库中心「运动预设」tab 会列出
  cus- 代码包条目（`builtIn: false`，来源标为自定义）。入库成功后去 UI 搜
  预设 id 应能看到；该 API 的 DELETE 对 cus- 条目返回 409（代码包只能改文件）。
