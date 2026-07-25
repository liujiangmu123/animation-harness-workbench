<h1 align="center">Codex 分镜台</h1>

<p align="center">
  本地优先的科普视频分镜与素材生产工作台。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22%2B-339933" alt="Node.js 22+">
  <img src="https://img.shields.io/badge/pnpm-11-F69220" alt="pnpm 11">
  <img src="https://img.shields.io/badge/Next.js-16-000000" alt="Next.js 16">
  <img src="https://img.shields.io/badge/Local--first-Yes-blue" alt="Local-first">
</p>

<p align="center">
  <a href="#这是什么">这是什么</a> ·
  <a href="#为什么适合科普创作">为什么适合科普创作</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#数据目录">数据目录</a> ·
  <a href="#codex-任务队列">Codex 任务队列</a> ·
  <a href="#ai-协作与扩展">AI 协作与扩展</a> ·
  <a href="#验证">验证</a> ·
  <a href="#文档导航">文档导航</a>
</p>

---

## 这是什么

Codex 分镜台是一个跑在本机的视频生产工作台：你输入主题和创作要求，它生成结构化的科普脚本和 A-Roll/B-Roll 分镜表；你在同一张表格里编辑台词、时长、画面提示和生成方式；素材任务进入本地文件队列，由 Codex、GPT Image、Remotion 或 HyperFrames 执行，结果自动回填到原镜头；你完成预览、通过、驳回和重做，最后合成整片。项目、脚本、素材、任务和验收状态全部保存在本机文件系统中，重启后完整保留。

```mermaid
flowchart LR
  A["输入主题<br/>与创作要求"] --> B["结构化科普脚本<br/>A-Roll / B-Roll 分镜"]
  B --> C["分镜表编辑<br/>台词 / 时长 / 画面提示"]
  C --> N["配音与节拍<br/>TTS / 词级对齐 / 节拍单"]
  N --> D["素材生成队列<br/>Codex / GPT Image / Remotion / HyperFrames"]
  D --> E["验收回填<br/>预览 / 通过 / 驳回重做"]
  E --> C
  E --> F["全片合成 + 字幕导出<br/>输出到 renders/"]
```

## 为什么适合科普创作

- 科普导向的脚本生成。内置脚本引擎按科普编导规则产出分镜：第一镜必须有钩子（反直觉事实、悬念提问或冲突），台词全部口语化，每个镜头只承载一个信息点，A-Roll 口播与 B-Roll 插入画面交替编排。方法论详见 [docs/科普创作指南.md](docs/科普创作指南.md)。
- 视觉与运动规范前置。每个项目自带 `DESIGN.md`（视觉规范）与 `MOTION.md`（运动总纲），可套用内置风格预设；每个素材任务都携带创建时的规范快照，保证系列视频风格统一、历史可复查。
- 生产信息一张表管到底。台词、时长、画面提示、生成方式、素材版本、验收状态都在同一张分镜表里，不需要在文档、表格和素材文件夹之间反复搬运。
- 本地数据不上云。所有项目数据保存在本机 `.storyboard-data/` 目录；API Key 单独保存在本机 `secrets.json`，不会进入项目导出包。没有配置任何外部服务时，本地模板脚本、手动上传素材、Codex 队列、Remotion/HyperFrames 本地渲染、导入导出仍然全部可用。

### 能力总览

**核心生产闭环**（不配任何 API 也能跑通本地链路）：

- **脚本**：内置科普脚本引擎按编导规则产出分镜（第一镜强制钩子、每镜一个信息点、A/B-Roll 交替）；「常见误解」输入会安排误解纠正镜头并预填因果替代解释（refutation 科学）；旁白润色器做口播化整形（意思零改变，只动表达）。
- **配音与节拍**：镜头级 TTS 合成 / 录音上传、词级对齐三档精度（API 转写 → 本地估算回退）、AI 节拍单生成（24 条词→事件映射规则）、节拍时间轴微调（右键插拍、时机提示、实时 lint）；karaoke 逐词填色三式（fill / highlight / underline）按词的真实发音区间点亮。创作方法见 [docs/配音节拍创作手册.md](docs/配音节拍创作手册.md)。
- **画面生产**：GPT Image / SVG 矢量 / Remotion / HyperFrames / TTS 五执行器并发 + Codex 外部队列；风格 promptKit 逐字拼装、跨镜头一致性提示块、角色外观锁定注入；验收带 20 条三层核查清单与正向化驳回模板（驳回原因逐字进入重做提示词）。
- **SVG 矢量素材链路**：`svg-gen` 执行器让文本模型直接手写 SVG（背景场景 / 透明底贴纸）——风格沉淀走 `svgKit`（图片提取时产出，或从任意风格预设自动编译，一次沉淀系列复用），素材按顶层 `<g id>` 分层契约（`bg`/`main-*`/`deco-*`/`lines-*`）生成，渲染端内联解析逐层帧驱动动画（背景沉降 / 主体错峰滑入 / 装饰跟进 / 线稿描线），矢量素材无限清晰且天生可元素级动画。
- **剪贴板 BYO-AI 通道（免 API 配置）**：风格提取与 SVG 素材生成都提供「复制指令 / 粘贴结果」双按钮——复制的指令与 API 自动链路同源组装，把它和参考图发给任意 AI（GPT / Gemini / Claude 网页版均可），回复原文贴回即经同一套解析/消毒代码入库。没有任何 API Key 也能跑通「图片风格 → SVG 素材 → 动画成片」全流程。
- **背景板（两层素材模型）**：一个风格的背景生成一次全片复用——素材验收对话框把任意图片素材「提升为背景板」，镜头素材栏选择背景垫底，本镜素材退化为透明底前景层（AI 生成时直接排版位置，叠层即合成，前景分层入场动画照常）。
- **实时预览（预览即所渲）**：`@remotion/player` 挂载成片同一个渲染组合，props 与 Worker 离线渲染共用一条构建通路——预览看到的就是渲出来的，改节拍 / 文案 / 时长即时可见。
- **合成与交付**：全片合成（硬切 concat 快路径 / 花式转场 xfade 滤镜链 / J-L 声桥错位，BGM 自动 ducking）；渲后音画同步回测 CLI（红黄绿评级）；字幕导出 `srt|vtt|karaoke-vtt`；提词稿 / 信源清单 / 提案册（自包含 HTML，打印即 PDF）/ 项目 ZIP。
- **安全网**：项目历史快照（间隔 ≥5 分钟，保留 30 份，可回滚）、回收站（保留 10 份）、破坏性操作前自动备份、Worker 僵尸任务自动回收重派。

**编辑器 17 个创作工具**（工具栏按创作时序排列）：

| 工具 | 一句话 |
| --- | --- |
| 样片预览 | 按镜头时长播放素材与占位卡（含字幕烧录样式与平台安全区遮罩），渲染前锁定节奏 |
| 开场体检 | 开场三秒宪法：首镜运动起始、首个视觉事件时机、自杀短语、首句字数与前半秒声音 |
| 节奏体检 | 口播语速分档、钩子时长、兴趣点间隔与平台时长预算校验，可一键回写建议时长 |
| 构图体检 | 一屏一主体、三段式提示词、提示词质量四维评分与数据镜头感知规则三个规则源合一 |
| 色彩系统 | 单镜配色体检（60-30-10、强调色唯一、禁词同族）、全片色彩弧线与色彩脚本（事前意图层，渲染直接消费） |
| 能量曲线 | 全片张弛节奏折线：高潮位置、平原疲劳、结尾回落；`Shot.energy` 四档显式标注 + 缺省推断 |
| 情绪弧线 | 效价×唤醒双轴：八条弧线模板逐镜给出能量档/情绪风格/声音/色彩方向建议，能量档一键回写 |
| 接缝体检 | 矢量守恒、花式转场预算、carry 契约校验，配 12 语义关系 × 候选技法的转场选型表 |
| 项目体检 | 脚本编导 / 运动设计 / 元素编排 / 接缝转场 / 声音设计 / 素材生产 / 风格规范七维度一键诊断带总分 |
| 音效编织 | 按节拍单与运动预设声音签名自动织出双层 SFX cue，预览后写回镜头（手填保留、重织幂等） |
| 音效提示单 | 按运动预设自动生成音效对照表，可导出 Markdown 交给音效环节 |
| 无障碍体检 | 字幕速度与行长、色彩对比度、色盲冲突、前庭与闪烁安全等规则，出无障碍可读性分 |
| 封面工作坊 | 封面变体 A/B 管理：小尺寸预览、死亡区遮罩、大字与标题静态体检、诚实性登记 |
| 发布测验 | 发布前脱稿自测（钩子/结论/带走三问 + 结构题）与可转发讲解包——解释不了就别发布 |
| 发布复盘 | 回填平台指标 + 留存曲线采样与关键时刻标注，对照科普行业基准出镜头级诊断 |
| 角色库 | 角色外观锁定描述直接注入生成提示词，跨镜头身份一致 |
| 流水线 | 脚本 → 配音 → 节拍 → 元素 → 画面 → 渲染 → 合成七阶段进度总览与批量动作 |

**双库与资产**：内置 349 个风格预设与 160 个内置运动预设（详见下文「风格库与运动库」）；全局 SFX 音效库预置 45 条带授权音频资产；成片模板系统提供提取 / 实例化 / 偏离体检三件套与内置 `explainer-basic` 模板；素材全局检索跨项目找回讲解员形象与常用画面。

**系列化（栏目化）**：项目库一键「创建系列」——把成熟项目的视觉规范、运动规范、角色库与风格快照为系列母本，该项目登记为 EP1；之后的新项目可一键继承整套系列资产（快照式拷贝，系列变化不自动穿透既有集），项目卡带系列归属徽章。

**方法论机制层**（《发现你的未知》的产品化，见 [docs/创作方法论-发现你的未知.md](docs/创作方法论-发现你的未知.md)），全链路已接线：

- **访谈问题库**（已知的未知）：「AI 写脚本」对话框内嵌访谈块——主题里没写的信息缺口先反问你，优先问会改变结构的问题（观众/情绪弧线/开场打法/核心承诺），已交代的题按关键词自动跳过，答案一键并入主题。
- **风格试吃板 + 推荐**（未知的已知）：「应用风格」对话框顶部的找方向面板——试吃板给「最不一样的 4 个」标定品味边界（附差异维度图例与反应引导），推荐给「最像的」快速命中，两者互补「先认得出，再找得到」。
- **开场三秒体检**（体检中心）：首镜运动起始、首个视觉事件时机、开场自杀短语、首句字数、前半秒声音、开场信息预算七项宪法检查。
- **情绪弧线**（体检中心）：八条弧线模板把效价×唤醒双轴翻译成逐镜「能量档 / 情绪风格 / 声音档位 / 色彩方向」四路建议，能量档可一键回写全部镜头；六规则曲线体检（负峰终 / 情绪平线 / 双轴锁死等）。
- **全片色彩脚本**（色彩系统 · 事前意图层）：八条章节级调色弧线模板（蓄势释放 / 谜题揭晓 / 敬畏沉思等），启用后渲染层按镜头位置给每镜套确定性 CSS filter（只动饱和度/明度/色温，色相锁死），单镜实时预览与成片渲染同口径生效。
- **运动音效编织**（声音菜单）：按节拍单与运动预设声音签名自动织出 SFX cue（primary 重音 + subtle 细语双层，600ms 间隔纪律），预览满意后写回，手填 cue 保留、重织幂等。
- **发布测验与讲解包**（发布菜单）：从项目实际内容拼装钩子/结论/带走三问 + 结构题的脱稿自测（答不出=结构问题）；讲解包一键复制/下载 markdown，可直接转发征求反馈。

### 增强能力

- **图生视频执行器（AI 过渡）**：镜头「运动设计」对话框的接缝区提供「生成 AI 过渡」——前镜末帧 + 后镜首帧交给可灵 / 即梦（Seedance）/ Runway 生成形变补间视频（seam 语义直译成运动提示词），产物挂前镜素材版本（不顶掉正片素材），装配时按接缝时长变速压缩。配置任一服务商 Key 即可用（`KLING_ACCESS_KEY`+`KLING_SECRET_KEY` / `ARK_API_KEY` / `RUNWAY_API_KEY`）。
- **成片拼装 BGM 混音**：ffmpeg 拼装链在 xfade/concat 完成后自动把项目 BGM 循环铺底混入成片——按各镜配音窗口做确定性 ducking（150ms 渐变沿，与渲染端同刻度），尾部 loudnorm 归一到 -14 LUFS；BGM 缺失时降级交付无 BGM 成片，不失败任务。
- **模板库校验**：`pnpm validate:library` 第四库——schema 全量（含槽位/骨架一一对应）、id/名称唯一、槽位时长占比总和 ≈1、beatPattern 预设引用有效、arc 段位镜序不越界，七项检查全部进 CI 门禁。

## 快速开始

### 环境要求

| 依赖 | 说明 |
| --- | --- |
| Node.js 22+ | 运行 Next.js 应用与 Worker |
| pnpm 11 | 包管理器（仓库锁定 `pnpm@11.9.0`） |
| FFmpeg | 视频处理；Windows 可用 `winget install Gyan.FFmpeg` 安装 |
| Chrome | Remotion 渲染需要本机浏览器 |
| HyperFrames CLI | 可选；仅在使用 HyperFrames 动效执行器时需要 |
| Codex CLI | 可选；仅在让 Codex 代理领取素材任务时需要 |

### 启动

```powershell
pnpm install
pnpm dev
```

打开 `http://localhost:3107`。`pnpm dev` 会同时启动 Next.js 应用和素材任务 Worker（两个进程，控制台前缀分别为 `app` 与 `worker`）。

### 配置 API Key（可选）

进入设置页，填写 OpenAI 兼容服务的地址、模型与 API Key：

- 文本模型：用于生成结构化科普脚本。未配置时新建项目使用本地模板镜头，可手动编辑。
- 图片模型（GPT Image）：用于图片素材生成。未配置时该执行器会明确报错，不会伪造结果。

API Key 保存在本机 `.storyboard-data/secrets.json`，也可以用环境变量 `TEXT_API_KEY`、`IMAGE_API_KEY`、`VIDEO_API_KEY` 提供。设置页提供连接测试与运行环境检查（FFmpeg、Remotion、HyperFrames、Codex CLI）。

### 常用环境变量

| 变量 | 用途 |
| --- | --- |
| `STORYBOARD_DATA_ROOT` | 自定义数据目录，默认是仓库内 `.storyboard-data/` |
| `REMOTION_BROWSER_EXECUTABLE` | Remotion 渲染使用的浏览器路径，默认 `C:\Program Files\Google\Chrome\Application\chrome.exe` |
| `HYPERFRAMES_COMMAND` | HyperFrames CLI 命令，默认 `hyperframes` |
| `TEXT_API_KEY` / `IMAGE_API_KEY` / `VIDEO_API_KEY` | 各服务 API Key，优先级高于 `secrets.json` |

## 数据目录

所有本地数据保存在 `.storyboard-data/`：

```text
.storyboard-data/
├── settings.json                    # 公开设置：服务地址、模型、默认参数
├── secrets.json                     # API Key，不进入项目导出包
├── library/                         # 自定义风格预设与运动预设
├── projects/
│   └── <project-id>/
│       ├── project.json             # 项目与全部镜头（原子写入）
│       ├── DESIGN.md                # 项目视觉规范
│       ├── MOTION.md                # 项目运动总纲
│       ├── style.json               # 风格快照（应用风格预设后生成）
│       ├── characters.json          # 角色外观库（角色锁定描述与参考图引用）
│       ├── covers.json              # 封面工作坊变体（A/B 候选与状态流转）
│       ├── retro.json               # 发布复盘记录（指标 / 留存曲线 / 关键时刻）
│       ├── assets/<shot-id>/        # 素材版本，只追加不覆盖
│       ├── tasks/
│       │   ├── pending/             # 待领取任务
│       │   ├── running/             # 执行中任务
│       │   ├── completed/           # 已完成任务
│       │   └── failed/              # 失败与取消任务
│       ├── history/                 # 项目自动快照（间隔 ≥5 分钟，保留 30 份，可回滚）
│       ├── remotion/<task-id>/      # Remotion 渲染工作区
│       ├── hyperframes/<task-id>/   # HyperFrames 渲染工作区
│       └── renders/                 # 最终合成视频
├── sfx-library/                     # 全局 SFX 音效库（跨项目复用）
├── series/                          # 系列（跨集资产母本：series.json + DESIGN/MOTION/characters 快照）
├── trash/                           # 项目回收站（保留 10 份，可恢复）
└── backups/                         # 删除项目或替换脚本前的自动备份
```

完整项目可从界面导出 ZIP（含 `manifest.json` 与全部素材），再通过首页导入；导入时自动分配新项目 ID，不会覆盖既有项目。分镜表还可单独导出 CSV 或 JSON。

## Codex 任务队列

分镜表中生成方式为 Codex 的镜头，会把任务写入项目的 `tasks/pending/` 目录，由 Codex 代理通过 CLI 领取与回填：

```powershell
pnpm codex:tasks list
pnpm codex:tasks claim-next
pnpm codex:tasks complete <projectId> <taskId> <relativePath> <mimeType>
pnpm codex:tasks fail <projectId> <taskId> <原因>
```

- `list`：列出所有项目中执行器为 `codex` 或 `custom` 的任务及状态。
- `claim-next`：原子领取下一个待执行任务，输出任务全文（含比例、台词、画面提示与 DESIGN.md 快照）。
- `complete`：校验素材文件存在于项目目录内后，把任务标记完成并回填为镜头的新素材版本。
- `fail`：将任务标记失败并记录原因。

任务文件协议见 [docs/CODEX_TASK_PROTOCOL.md](docs/CODEX_TASK_PROTOCOL.md)，代理行为规则见 [AGENTS.md](AGENTS.md)。

## 风格库与运动库

工作台内置「双库」：**风格库**决定画面长什么样（色板、字体、气质、视觉禁忌），**运动库**决定画面怎么动（入场、退场、强调、转场、镜头等运动预设）。两者在 `/library` 页面浏览与管理：内置条目随版本升级、不可删除，自建条目保存在 `.storyboard-data/library/`。

当前内置 **349 个风格预设**（核心 10 + 世界级搜集批次 A-P + 并行收编，39 个类别——从频道基因、电影摄影、游戏数字艺术、世界文化博物志，到当代艺术家、惊艳网站（附原始链接）、AI 原生美学、美术史经典、网络美学部落、科幻视觉、唱片亚文化、建筑空间、摄影拓展与中华美学）与 **160 个内置运动预设**（九大类分布：入场 19 / 退场 8 / 强调 24 / 转场 36 / 镜头 11 / 编排 12 / 氛围 11 / 数据 29 / 文字 10；shotcraft 实战移植 `sc-` 十四式与物理质感 `phy-` 八式已升格并入内置主表，另有 `cus-` 用户自定义扩展包挂靠、经 motion-extract skill 写入）。计数以 `pnpm validate:library` 输出为准。风格库选择详见 `docs/风格使用指南.md`，运动库单一性论证见 `docs/research/2026-07-20-库体系二轮扩充与运动库单一性评估.md`。

- **应用风格**：创建项目时选择风格，或在项目内切换。应用后 `DESIGN.md` 整体替换为该风格的视觉规范（保留「## 项目补充」段），`MOTION.md` 注入「## 风格运动倾向」段，`style.json` 写入机读风格快照（色板 / 字体 / 运动默认档位）。
- **风格 V2 字段（完美复刻）**：每个风格除色板字体外，还带媒介宣称（mediumClaim）、质感颗粒档位（0-3）、光线模型、年代伪影与提示词套件（promptKit：逐字锁定的 60-90 词英文 styleSuffix、负面提示、色板行、禁词表）。图像生成任务会自动剥离禁词并逐字拼装 styleSuffix，保证跨镜头风格一致；渲染层按 `rendering.cssVars` 与颗粒叠加还原同款质感。
- **接缝系统（段间无缝转场）**：每个镜头可带 `seam` 规格（叙事意图 / 转场预设 / 退场入场运动矢量 / 元素跨镜接力 carryOver / J-L 声桥）。运动总纲内置「接缝与转场宪法」：默认硬切占 80-90%、花式转场须有叙事动机、矢量守恒（同向 ≤30°、换轴需遮挡、对撞仅用于转折）。编辑器工具栏提供「接缝体检」（矢量守恒 / 花式预算 / 契约完整性校验）与「音效提示单」（按运动事件映射 SFX，可导出 Markdown 交给音效环节）。
- **MOTION.md**：项目级运动总纲，由全局「运动宪法」派生，可按项目改写。核心硬规则：入场减速、退场加速且比入场快 30-50%、禁止裸淡入、多元素错峰 60-120ms、画面任何时刻至少一处微动、首个动画 0.15s 内开始、场景结尾留 ≥0.4s 定格。
- **镜头运动设计**：每个镜头带 `motion` 规格（entrance / emphasis / exit / transitionOut / camera / syncNotes），值为运动预设 id（如 `ent-slide-fade`、`trn-push`）或自由文本；`syncNotes` 用「旁白读到X时……」格式描述音画对齐。AI 生成脚本时会按运动预设速查表为每个 B-Roll 镜头自动填写，A-Roll 口播镜头可留空。
- **任务快照字段**：创建生成任务时，`design`（DESIGN.md）、`motion`（MOTION.md）、`style`（style.json）、`shotMotion`（镜头运动规格；final-render 任务为 `scenes[].motion`）一并快照进任务 `input`。HyperFrames / Remotion 渲染器按 id 映射动效时间线并用 `style` 上色；外部 codex 执行者也必须遵守这些快照。
- **预设 id 命名空间**：`ent-` 入场、`ext-` 退场、`emp-` 强调、`trn-` 转场、`cam-` 镜头、`cho-` 编排、`amb-` 氛围、`dat-` 数据、`txt-` 文字；升格挂靠前缀 `sc-`（shotcraft 实战移植）与 `phy-`（物理质感）已并入内置主表，`cus-` 留给用户自定义包。渲染器遇到未知或空 id 时自动回退到该类默认预设（入场 `ent-slide-fade`、退场 `ext-slide-accel`、转场 `trn-push`），不会渲染失败。

## 配音驱动动画（V3）

旁白配音是整片的**主时间轴**：镜头时长由配音真实时长决定，镜头内每个元素的出现、强调、退场锚定到台词中具体词的时间戳。三层分段模型各管一件事：

| 层 | 单位 | 划分依据 | 决定什么 |
| --- | --- | --- | --- |
| L1 场景 | 若干镜头 | 叙事章节（钩子/问题/解释/总结） | 段落气质、镜头间接缝风格 |
| L2 镜头 | 一段旁白 = 一镜 | 一个信息点一段旁白 | 画面内容、镜头时长（= 配音时长 + 尾部余量） |
| L3 节拍 | 词/短语 | 配音词级时间戳 | 哪个元素在哪个词出现/强调/退场 |

工作流：**写台词 → 生成配音（TTS）或上传录音 → 词级对齐 → 同步镜头时长 → AI 节拍单 → 时间轴微调 → 渲染按节拍调度 → 全片合成**。逐步实操与案例见 [docs/配音节拍创作手册.md](docs/配音节拍创作手册.md)。

- **配音**：每个镜头可一键 TTS（OpenAI 兼容 `/audio/speech`，设置页配置语音服务与音色）或上传录音；音频进素材库（kind `audio`），真实时长（ffprobe 实测）写入 `narration.durationMs`，镜头时长 = 配音时长 + 尾余量（默认 400ms）。工具栏支持批量生成配音。
- **词级对齐（三档精度）**：首选转写 API（`/audio/transcriptions`，词级时间戳）把台词切成 `words[{text, startMs, endMs}]`；无转写服务或词表质检不过时自动回退本地估算（音节加权 + 标点分级停顿，数字按读法展开）；台词改动后对齐自动标记过期，可一键重新对齐。
- **AI 节拍单**：按「词→事件映射规则」（名词首现→enter、数字→count、转折→swap、列举→逐项 enter、强调词→emphasize、因果→draw 等 24 条，全表见运动总纲「配音节拍宪法」，真相源 `lib/library/beat-rules.ts`）把词表编排成 `beats[]`；预载类 enter 提前锚词 200ms（文字/字卡 300ms）让视线先就位，撞拍类 emphasize/swap/draw 峰值提前 100ms 压重拍词，count 与读数同步起（滚动 400-1200ms），exit 滞后短语尾 200ms；生成结果经 normalizeBeats 自动修正（排序 / 越界 / 去重 / 抖动合并）。
- **时间轴微调**：「配音与节拍」对话框提供词条播放定位、右键插拍菜单、节拍时间轴（呼吸带 / 密度警示区 / 事件圆点）与逐行时机提示；实时 lint 检查越界、乱序、首拍冷场（>800ms）、密度超标（1 秒 >2 事件）、同目标碎嘴（<600ms）与尾拍抢入场。
- **渲染**：Remotion / HyperFrames 按 `beats` 在精确毫秒调度元素动画（脉冲、数字滚动、分层入退场、图表生长），逐词字幕高亮，配音混入成片；`narration` 时长与 `durationSec` 偏差 >200ms 时以配音为准。项目级 BGM 按旁白窗口自动 ducking（默认压低 12dB）。

无 API 时的回退链：**上传录音 → 估算对齐（音节加权本地算法）→ 手动编排节拍（AI 生成需文本模型）→ 渲染带音轨**，全链路不依赖云服务也能跑通。没有节拍单的镜头退回 `syncNotes` 文字意图（「旁白读到X时……」）驱动渲染——beats 与 syncNotes 冲突时以 beats 为准。

## AI 协作与扩展

本仓库把"AI 编程代理扩充资产库"当一等公民工作流：看到一个好看的网站、一段好动效、一批好音效，对 Claude / Codex / Cursor 说一句话就能提取入库。总入口是仓库根 [SKILL.md](SKILL.md)（storyboard-studio），分层设计依据见 [docs/扩展机制总设计.md](docs/扩展机制总设计.md)。

- **skills 三件套**（[skills/README.md](skills/README.md) 索引，随仓库分发、克隆即得）：
  - [skills/style-extract](skills/style-extract/SKILL.md)：网站 / 图片 / 多图 → 完整风格预设（V3 字段）入库，配套 `scripts/extract-style.mjs`；
  - [skills/motion-extract](skills/motion-extract/SKILL.md)：动效参考 → 配方卡（`docs/motion-cards/`）→ `cus-` 运动预设入库，写入前跑 `npx tsx scripts/validate-motion.ts` 守门；
  - [skills/sfx-import](skills/sfx-import/SKILL.md)：找音效决策树 + 授权红线，配套 `scripts/import-sfx.mjs` 批量导入；免费商用音源与 72 条推荐清单见 [docs/SFX资源指南.md](docs/SFX资源指南.md)。
- **Codex 插件**：`plugins/codex-storyboard/` 把两个制作 Skill、MCP 与新版自动启动器封装为 `@codex-storyboard` 入口；插件只连接当前 3107 工作台，不携带旧版程序或旧数据。
- **MCP server**：`scripts/mcp-server.mjs`（stdio 薄壳网关，14 个工具：打开工作台、建项目、生成脚本、查流水线、查风格、提取风格、搜音效，以及素材任务的列出/读取/领取/完成/失败闭环）。配到 Claude Desktop / Cursor / codex CLI 后，AI 可以直接操作分镜台并领取生成任务。配置步骤见 [docs/MCP接入指南.md](docs/MCP接入指南.md)，手动调试用 `pnpm mcp`。
- **一键校验**：`pnpm validate:library` 全量校验风格 / 运动 / SFX / 模板四库（schema、id 唯一性、质量红线、计数统计），任何 FAIL 时 exit 1，可直接进 CI。
- **贡献指南**：给四库加条目前先读 [CONTRIBUTING-ASSETS.md](CONTRIBUTING-ASSETS.md)——id 前缀表、新增步骤、质量红线与常见错误，照着走一遍可以一次做对。

## 验证

```powershell
pnpm typecheck
pnpm test
pnpm build
pnpm validate:library    # 资产库一键校验（风格/运动/SFX/模板）
pnpm exec remotion compositions remotion/index.ts --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

渲后音画同步回测（对合成产物抽音轨实测，红黄绿评级）：

```powershell
npx tsx scripts/verify-sync.ts <projectId>
```

## 文档导航

| 文档 | 内容 |
| --- | --- |
| [docs/科普创作指南.md](docs/科普创作指南.md) | 科普短视频方法论：黄金结构、钩子公式、类比方法、信源规范、平台差异，以及如何在本工作台落地 |
| [docs/创作方法论-发现你的未知.md](docs/创作方法论-发现你的未知.md) | 创作方法论手册：选题的四象限（写得出的 / 知道没想清的 / 见了才认得的 / 想都没想过的）、误解输入 / 样片预览 / 各体检 / 发布复盘与方法论的逐一对应、创作者速查卡 |
| [docs/接缝导演手册.md](docs/接缝导演手册.md) | 接缝实操手册：三问决策树、18 个 `trn-` 转场速查表、矢量守恒三定律、花式预算纪律、元素接力与声桥填法、案例走查与「接缝体检」读报告 |
| [docs/配音节拍创作手册.md](docs/配音节拍创作手册.md) | 配音节拍实操手册：音频先行心法、八步全流程（TTS/对齐/AI 节拍/时间轴微调/体检/合成）、七动作时机口径速查、elements 编排协作、15 条 lint 修法与正反两个完整案例 |
| [docs/风格使用指南.md](docs/风格使用指南.md) | 风格库使用指南：全景导航与按题材反查、V2 完美复刻字段与提示词拼装原理、黄金集校准流程、自建风格教程、风格×运动联动 |
| [docs/风格家族消歧指南.md](docs/风格家族消歧指南.md) | 风格近亲消歧：17 个家族、193 行成员身份证、三问决策树与常见误选提醒——先按题材缩到血统，再在近亲之间挑那一个 |
| [docs/世界级动画设计手册.md](docs/世界级动画设计手册.md) | 世界级动画设计手册：十二原则的科普化六选、色彩感觉工程与 60-30-10、缓动情绪语义、Murch 剪切六法则、Tufte 数据墨水比、Mayer 注意力预算与发布前 12 问，与《日式动画演出手册》互为姊妹篇 |
| [docs/日式动画演出手册.md](docs/日式动画演出手册.md) | 日式演出语法：間的留白、一屏一主体、タメツメ蓄力爆发、主体交接、止め絵定格与收敛配色，素材有限靠演出取胜 |
| [docs/运动哲学手册.md](docs/运动哲学手册.md) | 运动哲学手册：动作先问目的、timing 与 spacing 之差、重量即语义、缓动人格对位叙事角色、节奏三律、视线优先，与发布前运动十问 |
| [docs/色彩与构图手册.md](docs/色彩与构图手册.md) | 色彩与构图手册：色彩三旋钮（色相/饱和/明度）、60-30-10 与强调色纪律、全片色彩弧线、构图格式塔、视觉重量、数据镜头诚实构图、字幕可读性，与发布前十问 |
| [docs/创作者判断力手册.md](docs/创作者判断力手册.md) | 每个验收环节的 5 分钟速成判断标准：选风格、验画面、听配音、审音效单、读体检报告——不是专业出身也能对方案做出反应 |
| [docs/research/2026-07-20-设计写作者独特见地汇编.md](docs/research/2026-07-20-设计写作者独特见地汇编.md) | 设计写作者观点汇编：Schoger/Kennedy/Kowalski/Freiberg/Friedman/Hollick 等 25 张观点卡片，按主题分组并标注本产品落点，含争议观点对照 |
| [docs/research/INDEX.md](docs/research/INDEX.md) | 调研文档索引：全部研究报告按主题分组，每篇一句话结论与落地状态 |
| [docs/整片质量验收清单.md](docs/整片质量验收清单.md) | 成片发布前的整片验收清单：节奏、音画、转场、字幕、能量编排逐项打勾 |
| [docs/CHANGELOG.md](docs/CHANGELOG.md) | 自基线以来的变更日志：给评审者的 5 分钟导读、按主题组织的十一个变更专题与关键文件锚点、验证命令 |
| [docs/发布测验.md](docs/发布测验.md) | 项目所有者 20 题自测（数据流 / 纪律 / 可靠性 / 方法论，附答案与出处文件）——解释不了变更就不拥有代码 |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 架构分层、设计决策、数据模型、API 路由清单与执行器扩展点 |
| [docs/扩展机制总设计.md](docs/扩展机制总设计.md) | AI 协作扩充资产库的分层架构：skill / CLI / API / MCP 四形态选型结论、各资产扩展路径速查表 |
| [docs/扩展生态使用教程.md](docs/扩展生态使用教程.md) | 写给使用者的扩展实操：看到好图 / 好动效 / 想加音效时，对 AI 说什么、AI 会做什么、你在哪一步点头 |
| [docs/MCP接入指南.md](docs/MCP接入指南.md) | Codex 插件与 MCP server 接入：`@codex-storyboard`、14 个工具清单、典型对话流与故障排查 |
| [CONTRIBUTING-ASSETS.md](CONTRIBUTING-ASSETS.md) | 四库（风格 / 运动 / SFX / 模板）贡献指南：id 前缀表、新增步骤、质量红线与一键校验 |
| [docs/SFX资源指南.md](docs/SFX资源指南.md) | 免费商用音源导航 + 科普动画 72 条推荐音效清单（含检索词与授权要点） |
| [docs/SFX资产授权清单.md](docs/SFX资产授权清单.md) | 已入库 45 条音频资产的逐条授权记录（绿 / 黄 / 红三档合规结论） |
| [docs/research/2026-07-20-库体系评估与角色库决策.md](docs/research/2026-07-20-库体系评估与角色库决策.md) | 库体系评估：软件本质、元素库问题诊断与角色外观库决策、四库审计结论、提案册导出与素材检索的落地论证 |
| [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | 常见问题排查：端口、FFmpeg、Chrome、任务卡住、素材不显示等 |
| [docs/CODEX_TASK_PROTOCOL.md](docs/CODEX_TASK_PROTOCOL.md) | Codex 素材任务协议：领取、回填、失败重试、CLI 快捷方式 |
| [AGENTS.md](AGENTS.md) | 代理工作规则：领取任务、写入边界、验证命令 |
| [docs/2026-07-17-Codex分镜台完整功能设计/Codex分镜台完整功能设计.md](docs/2026-07-17-Codex分镜台完整功能设计/Codex分镜台完整功能设计.md) | 完整功能设计文档 |

## 隐私说明

- 项目、脚本、素材、任务全部保存在本机数据目录，仓库不会自动上传任何数据。
- API Key 保存在本机 `secrets.json` 或环境变量中，不写入项目导出包，也不出现在浏览器日志里。
- 使用外部生成服务（文本、图片模型）时，提示词与参考素材会发送给对应服务，受其隐私条款约束。
