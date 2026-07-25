# 架构说明

本文面向开发者，描述 Codex 分镜台的分层结构、关键设计决策、核心数据模型、API 路由清单和扩展点。修改代码前请先通读本文；涉及共享 schema（`lib/contracts.ts`）的改动，请阅读文末的扩展点章节。

## 1. 分层结构

系统由两个进程组成：Next.js 应用（界面与 API）和独立的任务 Worker。两者不直接通信，唯一的协作媒介是数据目录中的任务 JSON 文件。

```mermaid
flowchart TB
  subgraph 浏览器
    UI["React 19 界面<br/>app/page.tsx 项目首页<br/>app/projects/:projectId 分镜编辑器<br/>app/library 风格与运动库"]
    PLAYER["@remotion/player 实时预览<br/>ShotPlayerPreview（预览即所渲）"]
  end
  subgraph NextJS["Next.js 16 进程（端口 3107）"]
    API["API 路由 app/api/**<br/>Zod 校验 + 统一错误结构"]
    LIB["存储层 lib/*.ts<br/>project-store / task-store / asset-store<br/>settings-store / library-store / export-service"]
  end
  subgraph FS["文件系统 .storyboard-data/"]
    PJ["projects/&lt;id&gt;/project.json<br/>DESIGN.md / MOTION.md / style.json<br/>characters.json / covers.json / retro.json"]
    TASKS["projects/&lt;id&gt;/tasks/<br/>pending / running / completed / failed"]
    ASSETS["projects/&lt;id&gt;/assets/&lt;shot-id&gt;/"]
    RENDERS["projects/&lt;id&gt;/renders/"]
    SERIES["series/&lt;seriesId&gt;/<br/>series.json + 母本 DESIGN/MOTION/characters 快照"]
  end
  subgraph WorkerProc["Worker 独立进程 worker/index.ts"]
    LOOP["并发工作槽轮询领取<br/>claimNextTask + 僵尸任务回收"]
    EXEC["执行器分发 execute-task.ts<br/>gpt-image / remotion / hyperframes / tts / assemble"]
  end
  UI -->|"fetch /api/**"| API
  PLAYER -->|"lib/render-props 共享构建通路"| API
  API --> LIB
  LIB --> PJ
  LIB --> TASKS
  LIB --> ASSETS
  LIB --> SERIES
  LOOP -->|"原子移动 pending → running"| TASKS
  LOOP --> EXEC
  EXEC -->|"素材回填新版本"| ASSETS
  EXEC -->|"final-render 输出"| RENDERS
  CODEX["Codex 代理<br/>scripts/codex-tasks.ts CLI"] -->|"领取 codex/custom 任务"| TASKS
  CODEX -->|"写入素材"| ASSETS
  MCP["AI 客户端（Claude / Cursor / codex）<br/>scripts/mcp-server.mjs（stdio，14 工具）"] -->|"HTTP 转发"| API
```

要点：

- 浏览器只与 API 路由通信，不直接接触文件系统。
- API 路由层很薄：解析参数、Zod 校验、调用 `lib/` 存储层、返回统一错误结构（`code`、`message`、`details`、`retryable`，见 `lib/errors.ts`）。
- `lib/` 存储层是唯一读写数据目录的地方，Worker 与 CLI 复用同一套存储层函数，保证行为一致。
- Worker 以并发工作槽（设置 `concurrency`，1-8）轮询领取执行器为 `gpt-image`、`remotion`、`hyperframes`、`tts`、`assemble` 的任务；`codex` 与 `custom` 任务留给外部代理通过 `scripts/codex-tasks.ts` 领取。
- 长任务状态通过任务 JSON 文件与前端定时刷新同步，没有 WebSocket 等常驻连接。
- MCP server（`scripts/mcp-server.mjs`）是薄壳网关：stdio 接收 AI 客户端的工具调用、HTTP 转发到 API 路由，不直接碰数据文件；接入配置见 `docs/MCP接入指南.md`。

### 1.1 模块速览

| 模块 | 定位 |
| --- | --- |
| `lib/contracts.ts` | 共享数据模型的真相源（Zod schema），所有 JSON 读写都经它校验 |
| `lib/project-store.ts` / `lib/task-store.ts` / `lib/asset-store.ts` | 项目、任务、素材的文件存储层，原子写入与任务目录状态机在此实现 |
| `lib/settings-store.ts` / `lib/library-store.ts` | 设置存储（API Key 分离到 `secrets.json`）与风格 / 运动库存储 |
| `lib/library/` | 内置风格与运动预设种子（含日式集：日式美学风格与タメツメ、止め絵、間拍等运动预设）、运动宪法、接缝规则 `lintSeams`、事件→音效映射表 |
| `lib/library/seam-rules.ts` | 接缝体检 `lintSeams`（矢量守恒、花式预算、carry 契约、花式技法连用、甩镜重叠帧超限等规则的纯函数校验）+ 转场选型表 `TRANSITION_SELECTION_TABLE`（12 语义关系 × 2-3 候选技法）+ `suggestTransition` 按两镜实况调序 + `TRANSITION_XFADE_APPROX`（33 项技法→ffmpeg xfade 近似知识表） |
| `lib/library/sfx-map.ts` | 运动预设→音效事件映射表，`buildSfxCueSheet` / `cueSheetToMarkdown` 生成音效提示单（L0：只出提示单，混音在外部工具完成） |
| `lib/library/beat-rules.ts` | 配音节拍规则真相源：`LEAD_LAG` 预载/撞拍/密度常量、`BEAT_MAPPING_RULES` 词→事件映射 24 条、`lintBeats` 校验规则与 `normalizeBeats` 落库自动修正（排序 / 越界 clamp / 去重 / 抖动合并） |
| `lib/library/styles/` | 搜集风格预设子模块（频道基因、工作室语言、设计流派、印刷媒介、电影摄影、游戏数字艺术、中华美学等 24 个文件），由 `lib/library/style-seeds.ts` 聚合为 349 个内置风格 |
| `lib/library/style-thumb.ts` | 程序化风格缩略图（按色板 / 字体 / 质感生成 SVG 预览，风格卡片与选择器使用） |
| `lib/library/calibration-pack.ts` | 风格黄金集校准提示词包（三景别校准图提示词 + 验收清单，风格详情页一键下载 Markdown） |
| `lib/library/qc-rules.ts` | 项目一键体检质量规则清单（脚本编导 / 运动设计 / 元素编排 / 接缝转场 / 声音设计 / 素材生产 / 风格规范七维度，`GET /api/projects/:id/qc` 消费） |
| `lib/staging-lint.ts` / `lib/prompt-quality.ts` / `lib/data-shot-lint.ts` | 「构图体检」对话框的三个规则源（纯函数）：一屏一主体与三段式提示词（迪士尼 staging 原则）、提示词质量四维评分（景别 / 光线 / 材质 / 构图 + 长度带）、数据镜头感知规则（DS1-DS8，时长预算与图表诚实性） |
| `lib/color-system.ts` / `lib/color-script.ts` | 色彩双层：事后体检层（visualPrompt 颜色词分析、60-30-10 与强调色唯一、全片色彩弧线 `buildColorArc`）与事前意图层（章节级调色弧线模板 → 确定性 CSS filter，色相锁死纪律；「色彩系统 → 色彩脚本」标签页选模板存入 `project.colorScript`，渲染两端经 `colorGradeForShot` 同口径消费） |
| `lib/a11y-lint.ts` / `lib/library/style-a11y.ts` | 无障碍体检：字幕停留与 CPS、行长、palette 对比度（WCAG AA）、色盲冲突色对、前庭高风险密度、闪烁频率等规则，出无障碍可读性分 |
| `lib/opening-lint.ts` / `lib/library/opening-patterns.ts` | 开场三秒体检（黄金三秒宪法的静态规则化：首个视觉事件 ≤500ms、0.5s 内须有声、首句 ≤14 字、问候语开场禁令）与开场模式卡；体检中心「开场体检」（OpeningLintDialog）消费 |
| `lib/emotion-arc.ts` | 情绪弧线引擎（纯函数）：效价 × 唤醒双轴状态 → 动画能量档 / mood- 风格 / 声音档位 / 色彩方向四路镜头级建议，与 `energy-curve`（唤醒轴）互补；体检中心「情绪弧线」（EmotionArcDialog）消费，能量档可一键回写 `Shot.energy` |
| `lib/sound-weave.ts` | 运动音效编织引擎：按节拍单与运动预设推导毫秒级音效 cue（primary / subtle 双层、每秒配额、开场克制），`POST .../sound/weave` 消费（dryRun 预览 / 写回镜头 `sound.sfx`） |
| `lib/ffmpeg-recipes.ts` | ffmpeg 成片配方生成器（只生成不执行）：三轨混音（旁白 + BGM ducking + SFX）、xfade 拼接骨架、字幕烧录命令；与 `assemble-plan` 同参数口径的底层配方层 |
| `lib/cover-store.ts` / `lib/cover-lint.ts` | 封面工作坊：每项目 `covers.json` 管理封面变体（底图 × 大字 × 标题 × 诚实性登记，status 流转 draft→candidate→published→retired）与静态体检（大字字数红线、标题重复度、变体数量） |
| `lib/series-store.ts` | 系列存储（`.storyboard-data/series/`）：从项目快照 DESIGN/MOTION/characters/风格为系列母本、EP 登记、快照式应用到新项目（不做活引用，需显式重新应用） |
| `lib/review-checklist.ts` / `lib/review-prompt.ts` | 素材验收清单（AI 伪影 / 科学事实 / 合规三层 20 条，P0-P2 分级）与正向化驳回模板（「应为 Y」优于「不要 X」，驳回原因逐字进入重做提示词） |
| `lib/interview-kit.ts` | 访谈机制（纯函数）：≥18 题问题库按 archImpact 排序（答案会改变结构的问题优先），brief 已答信号跳过；「AI 写脚本」对话框（ScriptGenerateDialog）内嵌访谈块消费，答案一键并入主题 |
| `lib/ship-quiz.ts` | 发布测验与讲解包（纯函数）：从项目实际内容拼装 6-10 道发布前自测题（hook / payoff / promise），`buildExplainerPack` 生成可转发的 markdown 讲解包；发布菜单「发布测验」（ShipQuizDialog）消费 |
| `lib/style-tasting.ts` / `lib/library/style-recommender.ts` | 品味试吃板与风格推荐：recommend 按 brief 给「最像的」top N，tasting 用贪心最远点采样给「最不一样的」3-5 个方向供反应（多方案原型的机制化） |
| `lib/library/easing-personas.ts` | 缓动人格库：缓动曲线的情绪语义对位（`remotion/easing.ts` 消费） |
| `lib/pipeline-status.ts` | 生产流水线七阶段完成度计算（脚本 → 配音 → 节拍 → 元素 → 画面 → 渲染 → 合成，前置锁定与可选阶段语义） |
| `lib/demo-project.ts` | 内置示例项目《为什么天空是蓝色的》纯函数构建（词级时间戳 / 节拍 / 元素 / 接缝全链路示范数据，零外部 API），`POST /api/projects/demo` 消费 |
| `lib/narration-store.ts` | 配音存储与对齐链路：TTS 任务创建、音频上传落库、词级对齐（转写 API → 质检 → 估算回退，音节加权 + 标点分级停顿）、意群切分、镜头时长同步 |
| `lib/beat-generator.ts` | AI 节拍单生成：把词级时间戳 + 台词 + 画面提示 + 运动规格组装为提示词请求文本模型，产出 `beats[]` 后经 `normalizeBeats` 修正落库，支持单镜与全项目批量 |
| `lib/narration-polish.ts` | 旁白口播化润色：本地体检（长句 / 文言残留 / 括号夹注 / 裸大数字 / 缩写连串）与 AI 润色（意思零改变，只动表达） |
| `lib/subtitle-export.ts` | 字幕导出：词级时间戳按意群跨镜头合成 cue，输出 SRT / VTT / Karaoke-VTT（词内时间标签） |
| `lib/assemble-plan.ts` | 全片合成计划纯函数：按镜头视频资产与接缝规格产出 concat 直拼或 xfade 滤镜链方案（含 J/L 声桥错位） |
| `lib/sfx-library-store.ts` | 全局 SFX 音效库存储（`.storyboard-data/sfx-library/`，跨项目复用）：音效上传、九类事件标签管理与检索，音效提示单联动给出库内候选 |
| `lib/style-extractor.ts` | 图片提取风格：参考图交给视觉模型反推完整 `StylePreset`（色板 / 字体 / promptKit），一键入自建风格库 |
| `remotion/charts.tsx` | Remotion 数据图表组件：柱状生长 / 折线绘制 / 计数板 / 进度环，由节拍 `note` 的 `chart:` JSON 载荷驱动 |
| `remotion/text-fx.tsx` | 文字表现力组件：KaraokeText / KaraokeSentence（`karaoke:` 载荷驱动的逐词填色三式 fill / highlight / underline，按词级时间戳精确点亮）与 HiresText（≥1.3 倍放大的文字预栅格化，治推近发糊）；载荷解析与词状态机为导出纯函数 |
| `remotion/motion-toolkit.ts` | shotcraft 移植的动效工具函数库：确定性伪随机（mulberry32 / hashSeed）、拖拽层级错帧、落地弹压、硬件加速间隔、残影拖尾、落点震屏——全部纯帧函数，渲染端禁用 Math.random |
| `lib/render-props.ts` | 渲染 props 组装的共享通路（浏览器安全）：Shot → RenderScene 的字段映射只写在 `buildSceneProp` 一份，worker 离线渲染与 `@remotion/player` 实时预览共用，仅在资源地址解析上分叉（worker 走 data URL / file://，浏览器走 API 流式地址）——「预览即所渲」的地基 |
| `components/storyboard/ShotPlayerPreview.tsx` | 单镜「真渲染」实时预览对话框：`@remotion/player` 挂载与成片同一个 StoryboardComposition，改节拍 / 文案 / 时长即时可见；渲染组合惰性加载，不进编辑器首屏包 |
| `lib/template-contracts.ts` / `lib/project-template.ts` / `lib/template-store.ts` | 成片模板三件套：契约 schema（模板 = 骨架可复用 + 内容不迁移，能量档 / 节拍模式 / 时长占比锚点）、纯函数逻辑（extractTemplate / instantiateTemplate / lintTemplateFit）、存储层（内置 + 用户自建模板的列表与提取落库）；内置种子 `lib/library/template-seeds.ts`（explainer-basic） |
| `lib/energy-curve.ts` / `components/storyboard/EnergyCurve.tsx` | 能量曲线：每镜头 0-100 能量评分（`Shot.energy` 四档显式标注优先，缺省按叙事角色 + 运动 + 时长推断）与全片编排体检 `lintEnergy`（高原 / 长平 / 尾泄，只建议不阻断）；流水线面板迷你 SVG 曲线（显式实色 / 推断半透明，warn 角标 + 悬停提示） |
| `lib/sync-verify.ts` / `scripts/verify-sync.ts` | 渲后音画同步回测：纯计算模块（WAV PCM 解码 → RMS 包络 → 语音起始检测 → 与 assemble 计划的预期时间线逐镜比对，≤50ms 绿 / ≤100ms 黄评级）+ CLI（对项目最新成片抽音轨实测，输出 Markdown 报告；`--transcribe` 附转写词级 diff） |
| `lib/video-gen-contracts.ts` / `worker/executors/video-gen.ts` / `worker/executors/video-gen-task.ts` | 图生视频执行器（已接线）：首尾帧 + 过渡提示词契约、可灵 / 即梦（Seedance）/ Runway 三家适配器与任务薄封装——`createSeamVideoTask` 冻结前镜末帧 / 后镜首帧 / seam 快照进任务，Worker 生成后挂前镜资产版本并还原素材指针；UI 入口在「运动设计 → 接缝」区（生成 AI 过渡） |
| `lib/bgm-beat-grid.ts` | BGM 节拍网格：实测 BPM 与相位拟合出拍号时间线（`beatF(n)` / `snapToBeat`），强节奏 BGM 片的切点与动效吸附到拍点 |
| `worker/reaper.ts` | 僵尸任务回收：Worker 启动即回收一次宿主崩溃遗留的 `running` 任务，之后每 5 分钟一轮 |
| `components/storyboard/NarrationDialog.tsx` | 「配音与节拍」对话框：TTS / 上传 / 重对齐 / 时长同步、词条播放定位、右键插拍菜单、节拍时间轴（呼吸带 / 密度警示）与逐行时机提示、实时 lint |
| `components/storyboard/PipelinePanel.tsx` | 生产流水线面板：脚本 → 配音 → 节拍 → 元素 → 画面 → 渲染 → 合成七阶段进度与批量动作 |
| `remotion/transitions.tsx` / `remotion/theme.ts` | Remotion 自定义转场 presentation（失焦叠化、缩放穿越、甩镜与闪切叠加层）与场景主题（色板、字体；项目风格可覆盖强调色与展示字体） |
| `lib/science/` | 科普脚本引擎：叙事角色、受众、信源与事实核查 schema、提示词构建与生成器 |
| `lib/script-generator.ts` | 调用文本模型产出结构化分镜脚本 |
| `lib/export-service.ts` | 导出：项目 ZIP、CSV、SRT 字幕、提词稿、科普信源清单 |
| `lib/pitch-deck.ts` | 提案册导出：把分镜表、素材与风格规范排版为自包含 HTML（内嵌打印 CSS，浏览器打印即 PDF，零外部依赖） |
| `lib/asset-search.ts` | 素材全局检索：跨项目扫描素材版本并按关键词过滤，返回带项目与镜头上下文的结果 |
| `lib/pacing.ts` | 节奏体检：中文口播语速分档、平台时长预算与科普结构规则的静态校验，含镜头时长校准 |
| `lib/animatic/` | 动态样片预览的时间线组装：按镜头时长排布播放序列，携带字幕与安全区参数 |
| `lib/retro-store.ts` | 发布复盘记录（每项目 `retro.json`）的本地读写：各平台指标、留存曲线采样点（V2）与关键时刻标注（dip / spike / rewatch） |
| `lib/retro-benchmarks.ts` | 科普行业基准表、指标档位判定、留存曲线诊断与指标→镜头的诊断规则 |
| `lib/character-store.ts` | 角色外观库（`characters.json`）存储：角色外观锁定描述与参考图引用，并同步 `DESIGN.md` 托管区块（人读与 Codex 代理通道） |
| `lib/cast-utils.ts` | 出场角色判定与任务 cast 快照组装：按镜头文本匹配出场角色，生成注入图片提示词的角色锁定段（与风格 promptKit 共存） |
| `lib/path-safety.ts` / `lib/errors.ts` | 路径越界防护与统一错误结构 |
| `lib/runtime-checks.ts` | 运行环境检查（FFmpeg、Remotion、HyperFrames、Codex CLI） |
| `components/preview/` | 编辑器内动态样片预览界面：按镜头时长播放、字幕烧录样式、平台安全区遮罩、分段进度条 |
| `scripts/` 家族 | 面向代理与 CI 的 CLI 工具：`codex-tasks.ts`（任务领取回填）、`validate-library.ts`（四库一键校验，`pnpm validate:library`）、`mcp-server.mjs`（MCP stdio 网关，14 工具，含打开工作台与 Codex 任务闭环，`pnpm mcp`）、`verify-sync.ts`（渲后同步回测）、`extract-style.mjs` / `validate-motion.ts` / `import-sfx.mjs`（skills 三件套的配套执行脚本） |

### 1.2 音频驱动数据流（V3/V4）

配音是主时间轴，一个镜头从台词到成片的数据流如下（文字版）：

1. **台词**：`shot.scriptText` 由脚本生成器产出或手工编辑；可选经旁白润色器（`lib/narration-polish.ts`）做口播化整形。
2. **TTS / 上传**：`POST .../shots/:shotId/narration/generate` 创建 `tts` 任务（Worker 调 OpenAI 兼容 `/audio/speech`），或 `POST .../narration/upload` 直接上传录音。音频作为 `kind: 'audio'` 的 `AssetVersion` 落入素材库，ffprobe 实测时长写入 `shot.narration.durationMs`。
3. **词级对齐**：`alignShotNarration`（`lib/narration-store.ts`）首选转写 API（`/audio/transcriptions` 词级时间戳，已知台词作 prompt），词表经 `auditWordTimings` 质检（非单调 / 越界 / 覆盖率不足判弃用），不合格自动回退本地估算（音节加权 + 标点分级停顿，总时长归一）；结果写入 `narration.words[]` 与 `alignedBy`（`api` / `estimate` / `manual`），并快照 `textSnapshot` 用于过期检测。镜头时长可一键同步为 `durationMs + tailMs`。
4. **节拍**：`POST .../beats/generate`（单镜或项目级批量）把词表 + 台词 + 画面提示 + 运动规格交给文本模型，按 `beat-rules.ts` 的映射规则产出 `beats[]`，经 `normalizeBeats` 修正后写入 `shot.beats`；「配音与节拍」对话框内人工微调（右键插拍、时机提示、实时 lint）。
5. **渲染**：`remotion` / `hyperframes` 执行器按 `beats` 在精确毫秒调度元素动画，`narration` 音轨混入镜头视频，逐词字幕高亮；`narration` 时长与 `durationSec` 偏差 >200ms 时以配音为准。
6. **合成**：`POST .../assemble` 创建 `assemble` 任务，Worker 按 `lib/assemble-plan.ts` 的计划用 FFmpeg 拼装（全硬切 concat 直拼快路径 / 花式转场 xfade 滤镜链 / J-L 声桥错位；项目 BGM ducking 在渲染层完成），产物写入 `renders/`。字幕随时可经 `GET .../subtitles?format=srt|vtt|karaoke-vtt` 从词级时间戳导出。
7. **回测（可选）**：合成后跑 `npx tsx scripts/verify-sync.ts <projectId>`，对成片抽音轨实测语音起始，与 assemble 计划的预期时间线逐镜比对（`lib/sync-verify.ts` 纯函数），出红黄绿评级报告——「先合成后验证」把音画误差关在发布前。

### 1.3 模板实例化链路

成片模板把成熟项目的**骨架**（motion / seam / 节拍模式 / 时长占比 / 能量弧线）与**内容**（台词 / 画面提示 / 元素 / 素材）分离，只复用前者：

1. **提取**：`POST /api/templates` 调 `extractTemplate`（`lib/project-template.ts`）从既有项目抽出 `ProjectTemplate`（`lib/template-contracts.ts` 契约）——内容字段清空或置为占位文本，节拍锚点降解为可迁移的**模式**（时长占比 `durationRatio`、节拍密度与动作模式 `beatPattern`），绝不硬编码毫秒。
2. **实例化**：`POST /api/templates/:templateId/instantiate` 调 `instantiateTemplate`，模板 + 用户新内容 → 新项目：id 重新生成、时长按占比重排、节拍按模式回填锚点。内置模板 `explainer-basic`（`lib/library/template-seeds.ts`）随版本演进，用户自建模板经提取落库。
3. **体检**：`lintTemplateFit` 对实例化后的项目与模板骨架做能量 / 结构 diff——骨架是默认不是枷锁，用户改动产生偏离时只提醒不阻断。

### 1.4 预览即所渲链路

单镜实时预览与 Worker 离线渲染消费**同一份 props 构建代码**，保证预览看到的就是渲出来的：

- `lib/render-props.ts` 是共享层（浏览器安全，禁止 import Node 模块）：Shot → RenderScene 的全部字段映射（台词 / 节拍 / 配音 / 风格 / 运动规格）只写在 `buildSceneProp` 一份；两端只在「资源地址如何解析」上分叉——Worker（Node）把图片 / 音频转 data URL、视频转 `file://`（`worker/executors/remotion.ts`），浏览器端转 `/api/projects/:id/assets/:assetId` 流式地址（`preview*` 系列函数）。
- `components/storyboard/ShotPlayerPreview.tsx` 用 `@remotion/player` 挂载与成片同一个 `StoryboardComposition`，改节拍 / 文案 / 时长即时逐帧可见；渲染组合惰性加载（首次打开才拉 chunk），预览崩溃由错误边界降级为错误卡片，不炸编辑器。
- 由此新增渲染特性（如 karaoke 逐词填色、图表组件）天然同时作用于预览与成片，无需双端维护。

## 2. 关键设计决策

### 2.1 文件存储而非 SQLite

项目数据保存为项目目录内的 JSON、Markdown 和媒体文件，不使用数据库。原因：

- Codex、脚本和用户都能直接检查、修改和备份项目，不需要数据库客户端。
- 每个项目目录可独立移动、打包、导入。
- 任务领取与结果回填不依赖数据库连接，外部代理只要能读写文件就能参与生产。

代价是没有跨文件事务，因此配套了原子写入与状态机目录（见下）。

### 2.2 原子写入

`atomicWriteJson`（`lib/project-store.ts`）先写临时文件（`<file>.<pid>.<timestamp>.tmp`），再 `rename` 替换目标文件。`DESIGN.md`、`MOTION.md` 的写入同样采用临时文件加替换。这保证中途断电或进程被杀时，磁盘上要么是完整的旧文件，要么是完整的新文件，不会出现半个 JSON。

### 2.3 任务目录状态机

每个项目的 `tasks/` 下有四个目录：`pending/`、`running/`、`completed/`、`failed/`（取消的任务也落在 `failed/`，`status` 为 `cancelled`）。任务的状态就是它所在的目录，转移通过 `rename`（原子移动）完成：

```mermaid
stateDiagram-v2
  [*] --> pending: 创建任务
  pending --> running: claim（原子 rename，attempt+1）
  running --> completed: 执行成功，写入 output
  running --> failed: 执行失败，写入 error
  failed --> pending: retry（attempt 小于 maxAttempts）
  pending --> failed: cancel（status 为 cancelled）
  running --> failed: cancel（status 为 cancelled）
  completed --> [*]
```

`rename` 在同一文件系统内是原子操作：两个进程同时领取同一个任务时，只有一个 `rename` 成功，另一个会失败并跳过，从根上避免重复领取。

### 2.4 素材版本不可变追加

新素材永远作为新的 `AssetVersion` 追加到镜头的 `assetVersions` 数组，旧文件不被覆盖。用户可以在版本间切换、对比、回退。删除镜头时一并删除其素材目录；删除单个版本时，如果它是当前展示版本，自动切换到最近的可用版本。

### 2.5 路径安全 resolveInside

所有涉及相对路径的文件访问都经过 `resolveInside(root, ...segments)`（`lib/path-safety.ts`）：先解析出绝对路径，再校验它没有越出根目录，拒绝 `..` 与绝对路径注入。ID 一律经过 `safeId` 白名单校验（`^[a-zA-Z0-9][a-zA-Z0-9_-]{2,80}$`）。这防止任务文件或 API 参数读写项目目录之外的文件。导出 ZIP 时跳过符号链接，导入 ZIP 时同样过滤路径穿越条目。

### 2.6 破坏性操作前自动备份、历史快照与回收站

三层防误操作机制（均在 `lib/project-store.ts`）：

- **备份**：删除项目、脚本替换前调用 `backupProject` 把整个项目目录复制到 `backups/<projectId>-<时间戳>/`，可手工恢复。
- **历史快照**：项目保存时自动落 `project.json` 快照（同一项目两次快照间隔 ≥5 分钟，最多保留 30 份），`GET /api/projects/:id/history` 列出、`POST .../history/restore` 一键回滚（回滚前先把当前状态存为新快照）。
- **回收站**：删除项目移入 `trash/`（最多保留 10 份，超出淘汰最旧），`GET /api/projects/trash` 列出、`POST /api/projects/trash/restore` 恢复。

## 3. 核心数据模型

真相源是 `lib/contracts.ts` 中的 Zod schema，以下为摘要。所有 JSON 读入后都会经过 schema 校验，解析失败的文件会被跳过或报错，不会污染内存状态。

### 3.1 Project

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `version` | `'1.0'` | 数据格式版本 |
| `id` | `string` | 项目 ID，形如 `project_<16位随机>` |
| `title` | `string` | 项目名，1-120 字符 |
| `brief` | `string` | 主题与创作要求 |
| `aspectRatio` | 枚举 | `16:9`、`9:16`、`1:1`、`4:3`、`4:5` |
| `status` | 枚举 | `draft`、`scripting`、`producing`、`review`、`done` |
| `coverAssetId` | `string?` | 项目封面素材 ID |
| `shots` | `Shot[]` | 有序镜头数组，`sequence` 由服务端按数组顺序重排 |
| `createdAt` / `updatedAt` | ISO 时间戳 | 创建与最近更新时间 |

### 3.2 Shot

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `string` | 镜头 ID，形如 `shot_<12位随机>` |
| `sequence` | `number` | 顺序，从 1 开始 |
| `rollType` | 枚举 | `a-roll`（口播主线）、`b-roll`（插入画面） |
| `mediaType` | 枚举 | `image`、`video`、`motion`、`manual` |
| `durationSec` | `number` | 镜头时长，0.5-600 秒 |
| `scriptText` | `string` | 台词或旁白 |
| `visualPrompt` | `string` | 画面描述与生成提示词 |
| `generationMethod` | 枚举 | `codex`、`gpt-image`、`remotion`、`hyperframes`、`manual`、`custom` |
| `notes` | `string` | 拍摄、剪辑或验收说明 |
| `motion` | `ShotMotion` | 运动规格：`entrance`、`emphasis`、`exit`、`transitionOut`、`camera`、`syncNotes`；V2 扩展 `entranceVector`、`exitVector`、`seam`（见 3.5） |
| `sound` | `ShotSound?` | 镜头声音（V2 新增，音频 L0）：人工音效事件列表与 BGM 备注（见 3.5） |
| `narration` | `ShotNarration?` | 配音（V3 新增）：音频资产引用、实测时长、尾余量、词级时间戳与对齐档位（见 3.5） |
| `beats` | `BeatEvent[]?` | 节拍单（V3 新增）：按词级时间戳锚定的元素动画事件序列（见 3.5） |
| `elements` | `ShotElement[]?` | 元素编排（V4 新增）：镜头内元素的角色与归宿清单，`name` 供 `beats.target` 引用（见 3.5） |
| `energy` | `ShotEnergy?` | 能量档（V8 新增）：`calm / low / medium / high` 四档显式标注，喂渲染端タメツメ链路与能量曲线体检；缺省按叙事角色 + 运动规格推断（`lib/energy-curve.ts`） |
| `assetVersions` | `AssetVersion[]` | 素材版本列表，只追加 |
| `activeAssetId` | `string?` | 当前展示素材 |
| `taskStatus` | 枚举 | `idle`、`pending`、`running`、`completed`、`failed` |
| `reviewStatus` | 枚举 | `unreviewed`、`approved`、`rejected` |

### 3.3 AssetVersion

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `string` | 素材版本 ID |
| `kind` | 枚举 | `image`、`video`、`motion`、`audio`（配音音频） |
| `relativePath` | `string` | 项目目录内的相对路径，如 `assets/<shot-id>/<file>` |
| `mimeType` / `fileName` / `fileSize` | `string` / `string` / `number` | 文件元数据 |
| `width` / `height` / `durationSec` | `number?` | 媒体尺寸与时长 |
| `prompt` | `string` | 生成时使用的提示词 |
| `generator` | `string` | 生成器标识，默认 `manual` |
| `model` / `seed` | `string?` / `number?` | 模型与随机种子 |
| `source` | `string` | 来源标识（如任务 ID、`local`） |
| `reviewStatus` / `reviewNote` | 枚举 / `string` | 验收状态与驳回原因 |
| `createdAt` | ISO 时间戳 | 创建时间 |

### 3.4 GenerationTask

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `version` | `'1.0'` | 协议版本 |
| `id` | `string` | 任务 ID，形如 `task_<16位随机>` |
| `projectId` | `string` | 所属项目 |
| `shotId` | `string?` | 目标镜头；`final-render` 任务没有该字段 |
| `kind` | 枚举 | `asset`（单镜头素材）、`script`（脚本）、`final-render`（整片合成） |
| `executor` | 枚举 | `codex`、`gpt-image`、`remotion`、`hyperframes`、`tts`、`assemble`、`custom` |
| `status` | 枚举 | `pending`、`running`、`completed`、`failed`、`cancelled` |
| `input` | 对象 | 任务输入快照：比例、时长、台词、提示词、`DESIGN.md`、`MOTION.md`、风格快照、驳回原因、参考素材等 |
| `progress` | `number` | 0-100 |
| `attempt` / `maxAttempts` | `number` | 已尝试次数（领取时加一）与上限（素材任务默认 3，合成任务 2） |
| `error` | `string?` | 失败原因 |
| `createdAt` / `startedAt` / `finishedAt` | ISO 时间戳 | 生命周期时间点 |
| `output` | 对象? | 完成结果：`relativePath`、`mimeType`、`fileName`、`fileSize`、`model?`、`source` |

任务去重：同一镜头存在 `pending` 或 `running` 任务时，`createTasks` 会直接跳过，不重复创建。`generationMethod` 为 `manual` 的镜头不产生任务。

### 3.5 其他模型

- `PublicSettings`：文本、图片、视频服务的 `baseUrl`、`model` 与 `apiKeyConfigured` 标志，以及默认比例、镜头数、`maxAttempts`（1-10）、`concurrency`（1-8）、`customCommand`。API Key 本体只存在于 `secrets.json` 或环境变量，从不进入该结构。
- `StylePreset` / `MotionPreset`：风格预设与运动预设。内置条目常驻代码（`lib/library/`），用户自建条目保存在 `.storyboard-data/library/`。应用风格预设时会重写项目 `DESIGN.md`（保留「项目补充」段）、向 `MOTION.md` 注入「风格运动倾向」段，并写入机读的 `style.json`。
- `ProjectStyleMeta` / `ShotMotion`：项目风格快照与镜头级运动规格，随任务 `input` 快照下发给执行器。
- `SeamSpec` / `MotionVector`（V2 新增）：接缝契约与运动矢量。`ShotMotion` 扩展了 `entranceVector` / `exitVector`（角度 0-359、速度三档 `slow|medium|fast`、承载元素 `anchor`）与 `seam`。seam 归属前镜、描述它与下一镜的关系：转场预设 `presetId`、叙事意图 `intent`（12 种 `SeamIntent`：`sequence`/`parallel`/`contrast`/`zoom-in-detail`/`zoom-out-context`/`time-passage`/`time-compress`/`cause-effect`/`analogy`/`chapter`/`reveal`/`impact`）、重叠帧 `overlapFrames`（0-90）、跨镜元素 `carryOver`（元素名 + 前后镜角色 + 形变方式，上限 2 个）、声桥 `audioBridge`（J/L 型 + `offsetMs` 0-2000）、`zoomTarget`、`maskShape`、切点音效 `sfx` 与备注。校验逻辑见 `lib/library/seam-rules.ts`，API 为 `GET /api/projects/:projectId/seam-lint`。
- `ShotSound` / `SfxCue`（V2 新增）：镜头声音（音频 L0）。`Shot.sound` 可选，含人工音效事件列表 `sfx`（`event` / 九种 `type`（`whoosh|impact|pop|tick|rise|hit|swish|beep|ambience`）/ `atMs` / `gainDb` / `note`）与 `bgmNote` 备注；自动映射走 `lib/library/sfx-map.ts`，API 为 `GET /api/projects/:projectId/sfx-cue-sheet`。
- `StylePromptKit` 与风格 V2 字段（V2 新增）：`StylePreset` 扩展 `mediumClaim`（媒介宣称）、`texture`（主/次纹理、`grainLevel` 0-3 颗粒档位与英文程度词、边缘品质、做旧等级）、`lighting`（光照模型、阴影规则、调色名）、`eraArtifacts`（年代伪影清单）、`promptKit`（`styleSuffix` 逐字锁定段、内联 `negativePrompt`、`paletteLine` 色板行、`bannedWords` 禁词表）与 `rendering`（`cssVars`、颗粒叠加透明度、半调、暗角等渲染端后处理）。`ProjectStyleMeta` 同步快照 `mediumClaim` / `promptKit` / `rendering` 下发执行器：`gpt-image` 的 `buildImagePrompt` 按「主体段（剔除禁词）→ styleSuffix 逐字 → 色板行 → 负面段」拼装，带 promptKit 时不再附整份 `DESIGN.md`；Remotion / HyperFrames 按 `rendering` 做颗粒与暗角兜底。
- `ProjectBackground` 与两层素材模型（背景板）：`Project.backgrounds[]`（文件落 `backgrounds/` 目录）+ `Shot.backgroundId` 引用。设计动机：一个风格/系列的背景不变、生成一次全片复用，镜头素材退化为前景层（透明底全画幅 SVG——生成时由 AI 直接排版位置，零布局系统，叠层即合成）。背景板不引入独立生成链路：从既有镜头素材「提升」（`POST /api/projects/:id/backgrounds { fromAssetId }`，素材验收对话框入口）或剪贴板粘贴 SVG（`{ svg }`）。渲染两端：`previewBackgroundProp`（浏览器，`/backgrounds/:id` 文件路由）与 worker `buildBackgroundProp`（data URL）同判据解析，`RenderScene.background` 垫底完全静置（分层入场动画不随镜头重放），前景素材与节拍动画都发生在它之上；删除背景板时引用镜头的 `backgroundId` 一并清空。
- 剪贴板 BYO-AI 通道（免 API 配置）：提示词组装器与结果解析器是资产，传输通道（API / 剪贴板 / Codex 队列）可插拔——三通道共享同一套组装/解析代码，不存在两套 prompt 漂移。风格提取：`GET /api/library/styles/extract` 导出提取指令（与视觉分析 system prompt 同源），用户发给任意外部 AI 后把回复贴回 `POST { rawText }`（与 API 通道同一 `parseExtractionResult`）；SVG 素材：`GET/POST /api/projects/:id/shots/:shotId/svg-clipboard` 导出镜头生成指令（与 svg-gen 执行器同源组装）/ 粘贴 SVG 原文（同一把 `sanitizeSvg` 消毒落库）。UI 入口：风格库提取对话框「手动 · 免 API」模式、镜头素材栏「剪贴板」按钮。
- `SvgStyleKit`（SVG 矢量素材链路）：与 `promptKit`（扩散模型位图向）互补的「LLM 写 SVG 代码」风格沉淀包——`svgStylePrompt`（60-120 词矢量图形语言逐字段）、`paletteLine`（role hex 色板行）、`strokeSpec`（线条规格）、`gradientPolicy`（渐变与质感策略）、`motifs`（装饰母题池）、`bannedInSvg`（SVG 禁项）。分层模型：风格套件随 `style.json` 沉淀（系列级复用），每镜头主体描述来自 `visualPrompt`（一次性不沉淀）。来源两路：图片提取链路由视觉模型直接产出（`lib/style-extractor.ts` 提取 prompt 含 svgKit 字段）；存量 349 个内置风格与旧自建风格在 `applyStyleToProject` 时由 `compileSvgKit`（`lib/svg-style-kit.ts` 纯函数）从既有字段现场编译，开箱可用。渲染端契约：SVG 顶层 `<g id>` 分层（`bg` / `main-*` / `deco-*` / `lines-*`），`remotion/svg-layer.tsx` 内联解析后按层帧驱动编排（bg 沉降 / main 错峰滑入 / deco 跟进 / lines 借 `pathLength="1"` 继承 dasharray 描线 / 整体亚像素微动），SMIL 与 CSS 动画在生成端被禁、消毒端被剥（Remotion 逐帧渲染下不与帧同步）。
- `ShotNarration` / `NarrationWord`（V3 新增）：镜头配音。`assetId` 指向 `kind: 'audio'` 的素材版本，`source`（`tts|upload|none`）、`voice` / `model`、`durationMs`（ffprobe 实测）、`tailMs`（0-5000，默认 400，镜头时长 = `durationMs + tailMs`）、`words[]`（词级时间戳 `{text, startMs, endMs}`）、`alignedBy`（`api|estimate|manual|''` 三档对齐精度）与 `textSnapshot`（对齐时的台词快照，用于过期检测）。
- `BeatEvent`（V3 新增）：节拍事件。`atMs`（相对镜头/音频起点）、`action` 七选一（`enter|emphasize|exit|camera|swap|count|draw`）、`target`（元素名，与 `elements.name` / 画面提示对齐）、`presetId`（运动预设）、`anchor`（锚定词原文，台词改动后重锚用）、`note`（编导意图；数据镜头可带 `chart:` JSON 载荷驱动 Remotion 图表）。时机与密度口径的真相源在 `lib/library/beat-rules.ts`（`LEAD_LAG` / `BEAT_MAPPING_RULES` / `lintBeats` / `normalizeBeats`），创作方法见 `docs/配音节拍创作手册.md`。
- `ShotElement`（V4 新增）：元素编排。`name`（语义名，供 `beats.target` 引用）、`role`（`protagonist|support|ambient`，主体唯一）、`description`（与 visualPrompt 三段式对应）、`fate`（`exit|swap|persist|''` 归宿声明，缺失且节拍单无退场即「悬挂元素」告警）。项目体检 `comp-*` 规则消费该表。
- `ProjectBgm`（V4 新增）：项目级 BGM。`relativePath`（项目目录内音频）、`gainDb`（铺底基准增益，-40~6）、`duckDb`（旁白窗口压低量，默认 -12）；Remotion 渲染按旁白窗口逐帧计算音量包络（循环铺底 + 自动 ducking）。
- `ProjectCharacter`（角色外观库）：每项目 `characters.json`。角色外观锁定描述与参考图引用，写入时同步 `DESIGN.md` 托管区块；出场判定与任务 cast 快照组装见 `lib/cast-utils.ts`（角色锁定段与风格 promptKit 共存注入图片提示词）。
- `CoverVariant`（封面工作坊）：每项目 `covers.json`。变体 = 底图（从项目素材提升）× 封面大字 `overlayText` × 配套标题 `titleCandidate` × 诚实性登记 `honestyNote`（封面承诺对应哪一镜兑现），`status` 流转 `draft → candidate → published（全局唯一）→ retired`；静态体检 `lib/cover-lint.ts`（大字 ≤12 字警戒 / >16 字红线、封面与标题语义重复度等）。
- `RetroEntry`（发布复盘，V2 扩展）：每项目 `retro.json`。平台（douyin/bilibili/wechat/xiaohongshu/other）、指标组 `metrics`（播放 / 完播 / 5 秒留存 / 2 秒跳出 / 互动等）、留存曲线采样点 `retention[]`（进度百分比 → 在看百分比，推荐 5-12 个）与关键时刻标注 `keyMoments[]`（dip / spike / rewatch）；基准判定与镜头级诊断在 `lib/retro-benchmarks.ts`。
- `Series` / `SeriesEpisode`（系列化）：`.storyboard-data/series/<seriesId>/` 下 `series.json` 主文件 + 母本 `DESIGN.md` / `MOTION.md` / `characters.json` 快照。继承走「快照式拷贝」不做活引用：系列后续变化不自动穿透既有项目，需显式重新应用（`POST .../apply-series`）。

## 4. API 路由清单

所有路由位于 `app/api/`。错误统一返回 `{ error: { code, message, details, retryable } }`。

| 方法 | 路径 | 用途 |
| --- | --- | --- |
| GET / POST | `/api/projects` | 项目列表；新建项目（可选生成脚本） |
| GET / PATCH / DELETE | `/api/projects/:projectId` | 读取项目；更新项目与镜头（整表提交，服务端重排 `sequence`）；删除项目（先备份，移入回收站） |
| GET | `/api/projects/trash` | 回收站项目列表 |
| POST | `/api/projects/trash/restore` | 从回收站恢复项目 |
| POST | `/api/projects/demo` | 一键创建内置示例项目《为什么天空是蓝色的》（全链路示范数据，纯本地不调外部 API） |
| GET | `/api/projects/:projectId/history` | 项目历史快照列表（自动快照，间隔 ≥5 分钟，保留 30 份） |
| POST | `/api/projects/:projectId/history/restore` | 回滚到指定快照（回滚前自动保存当前状态） |
| POST | `/api/projects/:projectId/duplicate` | 复制项目（清空任务，镜头状态复位） |
| GET / PUT | `/api/projects/:projectId/design` | 读取与保存 `DESIGN.md` |
| GET / PUT | `/api/projects/:projectId/motion` | 读取与保存 `MOTION.md` |
| POST | `/api/projects/:projectId/apply-style` | 把风格预设应用到项目 |
| GET | `/api/projects/:projectId/style-meta` | 项目风格快照只读端点（`@remotion/player` 实时预览与渲染任务同源取 `style.json`） |
| GET | `/api/projects/:projectId/seam-lint` | 接缝体检：矢量守恒、花式转场预算与契约完整性校验，返回告警清单 |
| GET | `/api/projects/:projectId/sfx-cue-sheet` | 音效提示单：按镜头运动预设与事件→音效映射表生成（`?format=markdown` 输出 Markdown） |
| POST | `/api/projects/:projectId/sound/weave` | 运动音效编织：按节拍单推导毫秒级音效 cue（`dryRun` 默认 true 只预览；false 写回各镜 `sound.sfx`，用户手填 cue 保留） |
| GET | `/api/projects/:projectId/qc` | 项目一键体检：脚本编导 / 运动设计 / 元素编排 / 接缝转场 / 声音设计 / 素材生产 / 风格规范七维度规则诊断（带总分） |
| POST | `/api/projects/:projectId/polish` | 旁白润色（全项目）；单镜版为 `POST .../shots/:shotId/polish` |
| POST | `/api/projects/:projectId/shots/:shotId/narration/generate` | 创建镜头 TTS 配音任务（`tts` 执行器） |
| POST | `/api/projects/:projectId/shots/:shotId/narration/upload` | 上传配音音频（落库为 `audio` 素材并自动对齐） |
| POST | `/api/projects/:projectId/shots/:shotId/narration/align` | 重新词级对齐（转写 API 优先，估算回退） |
| POST | `/api/projects/:projectId/narration/sync-durations` | 按配音时长批量同步镜头 `durationSec`（= `durationMs + tailMs`） |
| POST | `/api/projects/:projectId/beats/generate` | AI 批量生成全项目节拍单；单镜版为 `POST .../shots/:shotId/beats/generate` |
| GET | `/api/projects/:projectId/subtitles` | 字幕导出：`?format=srt`、`vtt`、`karaoke-vtt`（词内时间标签） |
| POST | `/api/projects/:projectId/assemble` | 创建全片合成任务（`assemble` 执行器，产物写入 `renders/`） |
| POST / GET / DELETE | `/api/projects/:projectId/bgm` | 上传 / 读取 / 删除项目级 BGM（`gainDb` / `duckDb` 随传） |
| GET / POST / DELETE | `/api/projects/:projectId/characters` | 角色外观库：读取角色列表；新增或更新角色（同步 `DESIGN.md` 托管区块）；删除角色 |
| GET / POST / PATCH / DELETE | `/api/projects/:projectId/covers` | 封面工作坊：变体列表；新增或更新变体；状态流转（draft / candidate / published / retired，published 全局唯一）；删除变体（`?variantId=`） |
| POST | `/api/projects/:projectId/apply-series` | 把系列资产快照式应用到项目：风格 + DESIGN/MOTION 托管区块 + 角色合并 + EP 登记 |
| POST | `/api/projects/:projectId/script/generate` | 生成结构化脚本（替换前自动备份；追加或替换镜头） |
| POST | `/api/projects/:projectId/shots/:shotId/upload` | 本地素材上传，追加为新版本 |
| GET / POST | `/api/projects/:projectId/tasks` | 任务列表；按镜头批量创建素材任务 |
| PATCH | `/api/projects/:projectId/tasks/:taskId` | 任务操作：`cancel`、`retry`、`claim`、`complete`、`fail` |
| GET | `/api/projects/:projectId/tasks/:taskId/output` | 下载任务输出文件 |
| GET / PATCH / DELETE | `/api/projects/:projectId/assets/:assetId` | 素材流式读取（支持 Range）；验收操作 `activate`、`approve`、`reject`、`cover`；删除版本 |
| POST | `/api/projects/:projectId/render` | 创建最终合成任务（`runtime` 为 `remotion` 或 `hyperframes`） |
| GET / POST / DELETE | `/api/projects/:projectId/retro` | 发布复盘：读取复盘记录；回填各平台发布数据（自动做基准判定与镜头诊断）；删除记录 |
| GET | `/api/projects/:projectId/export` | 导出：`?format=zip`（默认）、`json`、`csv`、`srt`、`teleprompter`、`sources`、`design`、`pitch`（提案册，自包含 HTML，可经浏览器打印为 PDF） |
| POST | `/api/import` | 导入项目 ZIP（校验 manifest 与路径，分配新 ID） |
| GET / PUT | `/api/settings` | 读取与保存设置（API Key 写入 `secrets.json`） |
| POST | `/api/settings/check` | 运行环境与服务连通性检查 |
| GET / POST | `/api/templates` | 成片模板列表（内置 + 用户自建）；从既有项目提取模板落库 |
| POST | `/api/templates/:templateId/instantiate` | 模板实例化：模板骨架 + 用户新内容 → 新项目（时长按占比重排、节拍按模式回填） |
| GET / POST | `/api/series` | 系列列表；从既有项目创建系列（项目的 DESIGN/MOTION/角色库快照为母本，项目登记为 EP1） |
| GET / PATCH / DELETE | `/api/series/:seriesId` | 系列详情；改名；删除系列（只删系列目录，已登记项目与其已继承内容不动） |
| GET / POST | `/api/library/styles` | 风格预设列表；新增自定义风格 |
| POST | `/api/library/styles/extract` | 图片提取风格：参考图交给视觉模型反推完整风格预设 |
| GET | `/api/library/styles/recommend` | 按一句话简介推荐最匹配的候选风格（`?brief=…&topN=6`，topN 夹取 1-20） |
| GET | `/api/library/styles/tasting` | 品味试吃板：从全库选出彼此距离最大的迥异方向供反应（`?brief=…&count=4`，count 夹取 3-5；与 recommend 的「最像的」互补） |
| DELETE | `/api/library/styles/:styleId` | 删除自定义风格（内置不可删） |
| GET / POST | `/api/library/motion` | 运动预设列表；新增自定义预设 |
| DELETE | `/api/library/motion/:presetId` | 删除自定义运动预设（内置不可删） |
| GET | `/api/library/assets` | 素材全局检索：跨项目扫描素材版本，按关键词过滤，返回带项目与镜头上下文的素材清单 |
| GET / POST | `/api/sfx` | 全局 SFX 音效库：条目列表；上传音效 |
| GET / PATCH / DELETE | `/api/sfx/:sfxId` | 音效文件流式读取；更新事件标签；删除音效 |

## 5. Worker 与执行器

`worker/index.ts` 是独立 Node 进程（`pnpm worker` 或随 `pnpm dev` 启动），按设置中的 `concurrency`（1-8）启动多个工作槽，每槽循环调用 `claimNextTask(['gpt-image', 'remotion', 'hyperframes', 'tts', 'assemble'])`：没有任务时按指数退避休眠（1s 起步 ×1.5，封顶 5s）；领到任务后交给 `worker/execute-task.ts` 分发到对应执行器，成功调用 `finishTask` 回填，失败调用 `failTask` 记录原因。回填前会确认任务仍处于 `running`（未被用户取消）。启动时与之后每 5 分钟一轮，`worker/reaper.ts` 回收宿主崩溃遗留的僵尸 `running` 任务。收到停止信号后停止领新任务，最多等待在途任务 30 秒优雅退出。

| 执行器 | 文件 | 行为 |
| --- | --- | --- |
| `gpt-image` | `worker/executors/gpt-image.ts` | 调用 OpenAI 兼容 `/images/generations`，按比例映射输出尺寸，提示词由画面提示、`DESIGN.md` 快照与驳回原因拼接；风格带 V2 `promptKit` 时改为「主体段（剔除禁词）→ `styleSuffix` 逐字 → 色板行 → 负面段」拼装，不再附 `DESIGN.md`；`buildConsistencyBlock` 注入跨镜头一致性提示块（锚定元素点名 + 前镜定稿图作参考图），抑制同一主体跨镜漂移；未配置 API Key 时直接报错 |
| `svg-gen` | `worker/executors/svg-gen.ts` | 调用 OpenAI 兼容 `/chat/completions` 让文本模型直接手写 SVG 矢量素材（背景场景 / 透明底贴纸）：提示词按「主体段（镜头 visualPrompt，一次性）→ `svgKit` 风格段逐字（style.json 沉淀层）→ 色板行 → 工程规范」组装（`lib/svg-prompt.ts`）；产物经 `sanitizeSvg` 消毒（剥围栏、禁 script/foreignObject/image/SMIL/CSS 动画/外部 href、viewBox 校验），校验失败把错误逐字回喂模型重试一轮；落库 `image/svg+xml`，渲染端走内联分层动画（`remotion/svg-layer.tsx`） |
| `remotion` | `worker/executors/remotion.ts` | 在 `projects/<id>/remotion/<task-id>/` 写入 `props.json`（含 `narration` / `beats` / 项目 BGM 快照），用 `@remotion/cli` 渲染 `remotion/index.ts` 中的 `StoryboardScene` 组合输出 MP4；浏览器路径取 `REMOTION_BROWSER_EXECUTABLE`，Windows 默认 Chrome 安装路径；超时 20 分钟 |
| `hyperframes` | `worker/executors/hyperframes.ts` | 在 `projects/<id>/hyperframes/<task-id>/` 生成自包含 HTML 时间线（GSAP，消费 `narration` 音轨与 `beats` 毫秒调度），调用 HyperFrames CLI（`HYPERFRAMES_COMMAND`，默认 `hyperframes`）渲染 MP4；超时 20 分钟 |
| `tts` | `worker/executors/tts.ts` | 调用 OpenAI 兼容 `/audio/speech` 合成配音（合成与对齐前剥除舞台指示：各类括号内容不进嘴），音频落库为 `audio` 素材（不动画面素材指针），ffprobe 实测时长写入 `narration.durationMs`，随即词级对齐（转写 API 优先、估算回退） |
| `assemble` | `worker/executors/assemble.ts` | 按 `lib/assemble-plan.ts` 的计划用 FFmpeg 拼装全片：全硬切走 concat 直拼快路径，花式转场走 xfade 滤镜链，J/L 声桥按 `audioBridge.offsetMs` 错位；产物写入项目 `renders/` |

子进程统一通过 `worker/executors/process.ts` 的 `spawnChecked` 启动：不经 shell（Windows 上 HyperFrames 例外，经 `cmd.exe` 且命令模板经过危险字符校验）、收集 stdout/stderr、超时强杀。

`codex` 与 `custom` 执行器不在 Worker 内运行，由外部代理经 `scripts/codex-tasks.ts` 或 `PATCH /api/projects/:id/tasks/:taskId` 领取与回填。`final-render` 任务（`kind` 为 `final-render`，无 `shotId`）同样由 Worker 执行，结果写入项目 `renders/` 目录，而不是回填到镜头。

## 6. 扩展点：新增一种执行器

以新增执行器 `foo` 为例，需要动三处代码，全部改完后运行 `pnpm typecheck` 与 `pnpm test`：

1. `lib/contracts.ts`：在 `GenerationTaskSchema` 的 `executor` 枚举中加入 `'foo'`。如果它同时是用户可选的镜头生成方式，还要加入 `GenerationMethodSchema`，并在 `lib/task-store.ts` 的 `executorFor` 中补充映射。
2. `worker/executors/foo.ts`：实现 `executeFoo(task: GenerationTask)`，返回 `{ buffer, mimeType, fileName, model?, source }`。工作区请放在 `resolveInside(getProjectDir(task.projectId), 'foo', task.id)` 之内；子进程用 `spawnChecked` 启动并设置超时。
3. `worker/execute-task.ts`：加一行分发分支；同时把 `'foo'` 加入 `worker/index.ts` 中 `claimNextTask` 的执行器列表（若由本地 Worker 执行）。若由外部代理执行（类似 `codex`），则不要加入 Worker 列表，改为在 `scripts/codex-tasks.ts` 的领取列表中加入。

约束：

- 执行器只能写入所属项目目录内（`resolveInside` 强制），素材通过 `finishTask` 回填，不要直接改 `project.json`。
- 失败时抛出带清晰中文信息的 `Error` 或 `AppError`，Worker 会把它写入任务 `error` 字段供界面展示与重试。
- 不执行任务 JSON 中携带的任意命令；自定义命令只允许来自设置中显式配置的模板。

## 7. 测试

- `tests/lib/workflow.test.ts`：项目、镜头、任务、素材的核心流程。
- `tests/lib/path-safety.test.ts`：路径越界防护。
- 运行方式：`pnpm test`（单次）、`pnpm test:watch`（监听）。测试环境为 Vitest + jsdom。
