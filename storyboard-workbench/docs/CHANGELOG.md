# 变更日志（自基线以来）

> **基线**：2026-07-17 的 5 个提交（`b63e44b` 设计文档 → `453ad13` feat: build complete Codex storyboard workbench → `cdf098a` chore），共 73 个文件——一个最小可用工作台：项目/分镜 CRUD、文件任务队列、4 个执行器、导出与设置，11 个 `lib/` 模块、3 个测试文件、3 篇文档。
>
> **本日志覆盖**：基线之后的全部工作（截至 2026-07-21，以未提交工作区形式存在：40 个基线文件被修改 + 270 个新文件）。规模对比：`lib/` 11 → 107 个 TS 模块，测试 3 → 127 个文件，文档 3 → 130+ 篇（其中 `docs/research/` 调研与审计报告 106 篇：2026-07-20 批次 105 篇、2026-07-21 批次 1 篇）。
>
> 本日志**按主题组织，不按时间轮次**。所有事实取自代码与 `README.md` / `docs/ARCHITECTURE.md`，文件锚点可直接打开核对。

---

## 给评审者的 5 分钟导读

### 这个项目是什么

Codex 分镜台：跑在本机的科普视频分镜与素材生产工作台。输入主题 → 生成结构化科普脚本与 A/B-Roll 分镜表 → 同一张表里编辑台词/时长/画面提示 → 素材任务进本地文件队列（GPT Image / Remotion / HyperFrames / TTS 四执行器并发 + Codex 外部代理领取）→ 验收回填 → 全片合成输出。全部数据在本机 `.storyboard-data/`，不配任何 API 也能跑通本地链路。两个进程（Next.js 应用 + 任务 Worker）不直接通信，唯一协作媒介是任务 JSON 文件（`docs/ARCHITECTURE.md` §1）。

### 基线之后最重要的 10 个变化

1. **配音驱动动画（V3）**：旁白配音成为整片主时间轴——TTS/上传 → 词级对齐三档（API 转写 → 本地估算回退 → 手动）→ AI 节拍单（24 条词→事件映射规则）→ 渲染按毫秒调度元素动画。`lib/narration-store.ts`、`lib/beat-generator.ts`、`lib/library/beat-rules.ts`。
2. **风格库 349 式（V2/V3 完美复刻字段）**：从基线的 0 到 349 个内置风格预设（39 类），每个带逐字锁定的 promptKit（styleSuffix / 负面提示 / 色板行 / 禁词表）；图像任务逐字拼装、自动剥离禁词。`lib/library/styles/`（24 个子模块）、`worker/executors/gpt-image.ts`。
3. **运动库 160 式 + 运动宪法 + 接缝系统**：九大类运动预设、全局运动宪法（入场减速/退场加速/禁裸淡入等硬规则）、接缝规格（矢量守恒/花式预算/J-L 声桥）。`lib/library/motion-seeds.ts`、`lib/library/motion-constitution.ts`、`lib/library/seam-rules.ts`。
4. **编辑器 13 个创作工具**：样片预览、节奏体检、构图体检、色彩系统、能量曲线、接缝体检、项目体检、音效提示单、无障碍体检、封面工作坊、发布复盘、角色库、流水线——全部规则化、可判定、给出处。`components/storyboard/`、`lib/*-lint.ts` 家族。
5. **预览即所渲**：`@remotion/player` 实时预览与 Worker 离线渲染共用同一份 props 构建代码（`lib/render-props.ts` 的 `buildSceneProp` 只写一份），预览看到的就是渲出来的。
6. **全片合成 + 渲后回测**：concat 快路径 / xfade 滤镜链 / J-L 声桥、BGM 自动 ducking；合成后 CLI 抽音轨实测音画同步出红黄绿评级。`lib/assemble-plan.ts`、`worker/executors/assemble.ts`、`scripts/verify-sync.ts`。
7. **系列化与成片模板**：项目一键升格系列母本（快照式继承 DESIGN/MOTION/角色库），模板提取/实例化/偏离体检三件套。`lib/series-store.ts`、`lib/project-template.ts`。
8. **AI 协作扩展生态**：skills 三件套（风格提取/动效提取/SFX 导入）+ MCP server（8 工具）+ 四库一键校验 `pnpm validate:library`。`skills/`、`scripts/mcp-server.mjs`、`scripts/validate-library.ts`。
9. **可靠性工程**：Windows 领取仲裁从 rename 改为 O_EXCL 独占创建（rename 在 Windows 无仲裁语义，探针 20/20 轮复现双领取）、损坏文件隔离 `.corrupt-*`、历史快照/回收站/自动备份三层防误操作。`lib/task-store.ts`、`lib/project-store.ts`、`lib/library-store.ts`。
10. **方法论产品化**：《发现你的未知》八模式逐一机制化——访谈问题库、风格试吃板（最远点采样）、实现笔记、发布测验与讲解包、创作者手册体系。`lib/interview-kit.ts`、`lib/style-tasting.ts`、`lib/ship-quiz.ts`、`docs/创作方法论-发现你的未知.md`。

### 怎么验证

```powershell
pnpm typecheck            # TS 全量类型检查
pnpm test                 # vitest 全量测试（127 个测试文件；2026-07-21 总账记录当轮新模块 20 文件 485 用例全绿）
pnpm build                # Next.js 生产构建
pnpm validate:library     # 四库一键校验（风格/运动/SFX/模板：schema、id 唯一性、质量红线、计数）——349/160 计数以此输出为准
```

合成产物另有渲后音画回测：`npx tsx scripts/verify-sync.ts <projectId>`。注意：并行会话在制品（pacing / export-formats 等）的红灯不属已完成工作的管辖范围，见 `docs/research/2026-07-21-感觉引擎与盲点扫描优化总账.md` §4。

---

## 一、核心生产闭环

基线只有「脚本生成 → 任务队列 → 素材回填」的骨架。此后闭环被补成完整生产线：科普脚本引擎按编导规则产出分镜（第一镜强制钩子、每镜一个信息点、A/B-Roll 交替），「常见误解」输入走误解纠正科学（refutation：先呈现误解再给因果替代解释）；配音与节拍层（V3）让配音时长决定镜头时长（`durationSec = narration.durationMs + tailMs`，默认尾余量 400ms，偏差 >200ms 以配音为准）；验收带 20 条三层核查清单（AI 伪影/科学事实/合规，P0-P2 分级）与正向化驳回模板（「应为 Y」优于「不要 X」，驳回原因逐字进入重做提示词）；合成支持硬切 concat 快路径与 xfade 花式链。无 API 时全链路回退可跑（本地模板脚本 → 上传录音 → 估算对齐 → 手动节拍）。

关键文件：`lib/science/`（脚本引擎与 schema）、`lib/narration-store.ts`（TTS/对齐/意群切分）、`lib/beat-generator.ts` + `lib/library/beat-rules.ts`（节拍单，`normalizeBeats` 落库修正）、`lib/review-checklist.ts` + `lib/review-prompt.ts`（验收与驳回）、`lib/assemble-plan.ts` + `lib/ffmpeg-recipes.ts`（合成计划与配方层）、`lib/subtitle-export.ts`（SRT/VTT/karaoke-VTT，Netflix 口径 833ms 硬线）、`lib/sync-verify.ts` + `scripts/verify-sync.ts`（渲后回测）、`lib/demo-project.ts`（内置示例《为什么天空是蓝色的》，全链路参照物）。

## 二、风格库（349 式）

16 个搜集批次（当代动效圈、设计史媒介、插画绘本、电影摄影、游戏数字艺术、世界文化博物志、当代艺术家、网站美学、AI 原生、美术史经典、网络美学部落、科幻视觉、唱片亚文化、建筑空间、摄影拓展、中华美学）收编为 349 个内置风格、39 个类别。V2「完美复刻」字段：媒介宣称、质感颗粒档位、光线模型、年代伪影、promptKit（逐字锁定 60-90 词英文 styleSuffix、负面提示、色板行、禁词表）；V3 增补感觉词典、参考锚点、光线脚本、负面纪律四字段（曾在应用风格时被丢弃，已修复直通并加回归锁）。应用风格 = DESIGN.md 整体替换（托管区块存活）+ MOTION.md 注入风格运动倾向 + style.json 机读快照。规模优化：列表 API `?view=summary` 瘦身 91.9%（3.55MB → 295KB）。

关键文件：`lib/library/styles/`（24 个子模块）、`lib/library/style-seeds.ts`（聚合）、`lib/library-store.ts`（`applyStyleToProject`、损坏隔离）、`lib/library/style-thumb.ts`（程序化缩略图）、`lib/library/calibration-pack.ts`（黄金集校准包）、`tests/lib/style-v3-passthrough.test.ts`（V3 直通回归锁）、`docs/风格使用指南.md`、`docs/风格家族消歧指南.md`、`docs/research/2026-07-20-盲点扫描C-风格库规模体验.md`。

## 三、运动库（160 式）与接缝系统

九大类分布：入场 19 / 退场 8 / 强调 24 / 转场 36 / 镜头 11 / 编排 12 / 氛围 11 / 数据 29 / 文字 10；shotcraft 实战移植 `sc-` 十四式与物理质感 `phy-` 八式已升格并入内置主表。配套三层纪律：全局运动宪法（入场减速、退场加速且快 30-50%、禁裸淡入、错峰 60-120ms、首个动画 0.15s 内开始）、配音节拍宪法（预载提前 200ms、撞拍峰值提前 100ms 等 lead/lag 常量）、接缝与转场宪法（硬切默认 80-90%、花式 ≤2 次/分钟、矢量守恒三定律）。渲染器对未知/空预设 id 自动回退默认（入场 `ent-slide-fade` / 退场 `ext-slide-accel` / 转场 `trn-push`），不渲染失败。二轮扩充评估的结论被执行：运动库的正确形态是「一套纪律」而非「一堆选项」，不与风格库同等扩张。

关键文件：`lib/library/motion-seeds.ts`、`lib/library/motion-constitution.ts`、`lib/library/seam-rules.ts`（`lintSeams` + 12 语义关系选型表 + 33 项 xfade 近似表）、`lib/library/sfx-map.ts`（音效提示单）、`lib/library/easing-personas.ts`、`remotion/motion-toolkit.ts`（确定性伪随机/错帧/弹压，渲染端禁 Math.random）、`docs/research/2026-07-20-盲点扫描B-渲染器疆域.md`（预设覆盖矩阵审计）。

## 四、编辑器 13 个创作工具

工具栏按创作时序排列的 13 个工具全部为基线后新增，共同特征：规则可判定、阈值给出处、只建议不越权。样片预览（字幕烧录样式与平台安全区遮罩）；节奏体检（语速分档/钩子时长/平台预算）；构图体检（一屏一主体 + 提示词四维评分 + 数据镜头 DS1-DS8 三规则源合一，柱形非零起点为 error 级）；色彩系统（60-30-10、强调色唯一、全片色彩弧线）；能量曲线（`Shot.energy` 四档 + 高原/长平/尾泄体检）；接缝体检；项目体检（七维度总分）；音效提示单；无障碍体检；封面工作坊；发布复盘；角色库；流水线（七阶段进度）。

关键文件：`lib/staging-lint.ts` / `lib/prompt-quality.ts` / `lib/data-shot-lint.ts`（构图三源）、`lib/color-system.ts`、`lib/energy-curve.ts` + `components/storyboard/EnergyCurve.tsx`、`lib/library/qc-rules.ts`（项目体检）、`lib/pacing.ts`、`lib/pipeline-status.ts`、`components/storyboard/NarrationDialog.tsx`（节拍时间轴微调）、`components/preview/`（样片预览）。

## 五、系列化与成片模板

系列（栏目化）：项目库一键「创建系列」把成熟项目的 DESIGN/MOTION/角色库/风格快照为系列母本（`.storyboard-data/series/`），该项目登记 EP1；新项目一键继承整套系列资产——**快照式拷贝，不做活引用**，系列变化不自动穿透既有集。成片模板三件套：提取（内容清空、节拍锚点降解为可迁移模式，时长锁占比不锁绝对毫秒）、实例化（id 重生成、时长按占比重排）、偏离体检（骨架是默认不是枷锁，偏离只提醒不阻断）；内置模板 `explainer-basic`。

关键文件：`lib/series-store.ts`、`lib/template-contracts.ts` / `lib/project-template.ts` / `lib/template-store.ts`、`lib/library/template-seeds.ts`、`docs/ARCHITECTURE.md` §1.3。

## 六、发布复盘

回填各平台指标 + 留存曲线采样点（V2）与关键时刻标注（dip / spike / rewatch），对照科普行业基准表出档位判定，并把「指标异常」翻译成「镜头级诊断」（哪一镜可能造成陡降）。数据存每项目 `retro.json`。

关键文件：`lib/retro-store.ts`（存储）、`lib/retro-benchmarks.ts`（基准表/档位/曲线诊断规则）、`docs/research/2026-07-20-留存曲线形态学调研.md`。

## 七、封面工作坊

封面变体 A/B 管理：变体 = 底图 × 大字 × 标题 × 诚实性登记，状态流转 draft → candidate → published → retired；小尺寸预览与平台死亡区遮罩；静态体检（大字字数红线、标题重复度、变体数量）。诚实性登记落实「封面→首帧→前三秒是连续设计」的承诺-兑现握手。

关键文件：`lib/cover-store.ts`（`covers.json`）、`lib/cover-lint.ts`、`docs/research/2026-07-20-封面与标题科学调研.md`、`docs/research/2026-07-20-封面首帧三秒连续性.md`。

## 八、无障碍

16 类可检规则出无障碍可读性分：字幕停留（Netflix 硬线 833ms；儿童受众 2s 教育媒体档）、CPS 阅读速度（成人 ≤9 字/秒，字数口径 `countSpeechUnits`）、行长（横屏 16 字/竖屏 13 字）、palette 对比度（WCAG AA）、色盲冲突色对、前庭高风险运动密度、闪烁频率。字幕导出层同口径执法：短 cue 先延长后合并、微间隔 <83ms 贴齐防闪跳。

关键文件：`lib/a11y-lint.ts`（`CUE_MIN_MS` 等阈值常量，出处注释到调研条目）、`lib/library/style-a11y.ts`、`lib/subtitle-export.ts`、`docs/research/2026-07-20-无障碍与包容性设计调研.md`。

## 九、可靠性与数据安全

本轮把「本地文件即数据库」的代价系统性还账：

- **Windows 领取仲裁修复**：疆域实测（纯 fs 探针 20/20 轮）证明两个并发 `fs.rename(pending→running)` 在 Windows 双双成功——libuv 按已打开句柄改名（MoveFileEx 语义），rename 不具备仲裁语义。`claimTask` 改用 `O_CREAT|O_EXCL` 独占创建（`writeFile` flag `'wx'`，NTFS/POSIX 均原子），并发恰一成功、输家 EEXIST → 409。注意 `docs/ARCHITECTURE.md` §2.3 的旧 rename 表述尚未同步更正，以 `lib/task-store.ts` 文件头注释为准。
- **损坏防覆灭**：自建风格库文件损坏时，原件隔离为 `.corrupt-*` 保全字节再重建，不覆灭存量。
- **三层防误操作**：破坏性操作前自动备份（`backups/`）、项目历史快照（间隔 ≥5 分钟、保留 30 份、可回滚）、回收站（保留 10 份）。
- **僵尸任务回收**：Worker 启动即回收宿主崩溃遗留的 running 任务，之后每 5 分钟一轮。
- **已知未修（特征测试固化，按设计排期）**：project.json 三类写者零协调丢失更新（P0）、fsync 缺失、schema 演进无迁移通道等，竞态特征测试采用包络断言（至少一胜/败者仅限 409），修复落地后收紧。

关键文件：`lib/task-store.ts`（O_EXCL 仲裁 + 疆域注释）、`tests/lib/task-store.test.ts`（并发契约回归）、`tests/lib/store-robustness.test.ts`（包络断言）、`lib/project-store.ts`（`atomicWriteJson`、快照/回收站）、`lib/library-store.ts`（`.corrupt-*` 隔离）、`worker/reaper.ts`、`lib/path-safety.ts`（`resolveInside` 路径越界防护）、`docs/research/2026-07-20-盲点扫描E-数据层健壮性.md`。

## 十、AI 协作与扩展生态

「AI 编程代理扩充资产库」成为一等公民工作流：skills 三件套（`style-extract` 网站/图片→风格预设、`motion-extract` 动效→配方卡→`cus-` 预设、`sfx-import` 找音效决策树+授权红线）随仓库分发；MCP server（stdio 薄壳网关 8 工具）让 AI 客户端一句话建项目/生成脚本/查库；全局 SFX 库预置 45 条带授权记录音频；四库一键校验可进 CI。

关键文件：`SKILL.md`（总入口）、`skills/`、`scripts/extract-style.mjs` / `scripts/validate-motion.ts` / `scripts/import-sfx.mjs`、`scripts/mcp-server.mjs`、`scripts/validate-library.ts`、`lib/sfx-library-store.ts`、`CONTRIBUTING-ASSETS.md`、`docs/扩展机制总设计.md`、`docs/MCP接入指南.md`。

## 十一、文档与方法论

文档从基线 3 篇扩至 130+ 篇，分三层：**创作者手册**（科普创作指南、配音节拍创作手册、接缝导演手册、世界级动画设计手册、日式动画演出手册、运动哲学手册、色彩与构图手册、创作者判断力手册、风格使用/消歧指南、整片质量验收清单）；**开发者文档**（ARCHITECTURE、扩展机制总设计、CODEX_TASK_PROTOCOL、TROUBLESHOOTING）；**调研与审计报告**（`docs/research/` 106 篇带日期文档 + 索引 INDEX.md，每篇标注落地状态）。方法论总纲《创作方法论-发现你的未知》把 fablezhidao 八模式映射到产品功能：误解输入（盲点扫描）、风格试吃板（多方案原型）、访谈问题库、示例项目（参照物）、实现笔记、发布测验与讲解包。机制层已就绪待接线的部分在 README「正在增强」如实登记（情绪弧线、色彩脚本、开场体检、音效编织界面、图生视频执行器骨架）。

关键文件：`docs/创作方法论-发现你的未知.md`、`docs/research/INDEX.md`（全部报告的主题分组索引）、`docs/research/2026-07-21-感觉引擎与盲点扫描优化总账.md`（最近一轮 14 代理工作总账）、`docs/research/2026-07-20-V8文档同步报告.md`（文档与代码口径对齐记录）。

---

## 附：自查与评审建议

- 想 10 分钟核对本日志真伪：打开任一主题的「关键文件」抽查 2-3 个锚点；跑 `pnpm validate:library` 核对 349/160 计数；跑 `pnpm test` 看测试全景。
- 想测试自己是否理解这批变更：做 [docs/发布测验.md](发布测验.md) 的 20 题（模式 8：解释不了变更就不拥有代码）。
