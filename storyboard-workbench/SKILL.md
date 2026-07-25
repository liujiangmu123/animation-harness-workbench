---
name: storyboard-studio
description: Codex 分镜台——AI 科普动画生产软件（Next.js + Remotion，配音驱动节拍动画）的总入口 skill。在本仓库内做任何开发、创作或资产扩充前先读它。触发场景：用户说"提取这个网站/图片/截图的风格入库"、"把这个动效/运镜收进运动预设库"、"导入这批音效 / 扩充 SFX 库"、"用分镜台做一支科普视频"、"领取素材任务"，或需要查阅风格库（349+）、运动预设库（160+）、SFX 库与创作手册时使用。它是索引：告诉你何时读哪份文档、资产库的真相源在哪、扩展入口在 skills/ 子目录。
---

# Codex 分镜台：AI 科普动画生产软件

一个跑在本机的科普视频生产工作台（Next.js 16 + React 19 + TypeScript + Zod + Remotion）：
输入主题生成结构化分镜脚本，配音驱动节拍（audio-first：先有配音与词级时间戳，
动画按节拍单调度），素材任务由 Codex / GPT Image / Remotion / HyperFrames 执行，
验收回填后合成整片。所有数据 local-first 存在 `.storyboard-data/`。

它同时是一座**可生长的资产库**：风格预设、运动预设、SFX 音效、创作手册全部
结构化、可检索、可由 AI 编程代理（Claude / Codex / Cursor）直接扩充——
"看到一个好看的网站，一条命令提取成风格预设入库"是本仓库的一等公民工作流。

## 三种用法

1. **制作视频**：起 `pnpm dev`（app 端口 3107 + worker 双进程），在 UI 或经
   REST API 走完整流水线：脚本 → 配音节拍 → 素材 → 验收 → 合成。创作方法论
   读 `docs/科普创作指南.md` 与 `docs/配音节拍创作手册.md`。
2. **领取素材任务（外部代理协作）**：当用户说"领取素材任务"，按 `AGENTS.md`
   顶部协议执行。MCP 可用时走 `list_tasks` → `claim_next_task` → 按任务快照产素材 →
   `complete_task`/`fail_task`；MCP 不可用时由 `pnpm codex:tasks` CLI 兜底。
   协议细节见 `docs/CODEX_TASK_PROTOCOL.md`。
3. **扩充资产库（本 skill 的重点）**：看到风格素材 / 好动效 / 音效资源时，
   进入 `skills/` 下对应子 skill，按其流程提取并写入库。见下文「扩展资产库」。

## 核心理念

1. **配音驱动（audio-first）**：镜头时长 = 配音真实时长 + 尾余量；动画由节拍单
   `beats[]`（毫秒级 `atMs` + 动作 + 预设 id）调度，不是拍脑袋的时间轴。
2. **库驱动生产**：画面风格出自风格预设（色板/字体/提示词套件/禁忌），运动出自
   运动预设 id 命名空间（`ent-`/`ext-`/`emp-`/`trn-`/`cam-`/`cho-`/`amb-`/`dat-`/
   `txt-`/`sc-`/`phy-`），音效出自 SFX 语义映射。库越厚，生产越稳。
3. **Zod 契约入库**：一切资产写入都经 `lib/contracts.ts` 的 schema 校验
   （`StylePresetSchema` / `MotionPresetSchema` 等），不合契约的数据进不了库。
4. **内置库是代码，自定义库是数据**：内置条目（`builtIn: true`）常驻
   `lib/library/**/*.ts` 随版本演进，需走代码改动收编；用户/AI 日常新增落在
   `.storyboard-data/library/*.json` 与 `.storyboard-data/sfx-library/`，
   经 API 写入、可删除、不进代码仓库。
5. **运动与接缝有铁律**：入场减速、退场加速、禁裸淡入、禁齐动、矢量守恒等
   硬禁令见 `AGENTS.md`（实现任何动画前必读）。
6. **local-first**：无外部服务也能跑（本地模板脚本、手动素材、本地渲染）；
   API Key 存本机 `secrets.json` 或环境变量，绝不进导出包。

## 资产库清单

计数随并行扩充持续增长，以运行时 API 返回为准（下表为 2026-07 快照）：

| 库 | 规模 | 真相源（内置） | 写入口（新增） |
|---|---|---|---|
| 风格预设 | 349+ | `lib/library/style-seeds.ts` 聚合 `lib/library/styles/*.ts`（24 个主题批次） | `POST /api/library/styles`；图片反推走 `POST /api/library/styles/extract` |
| 运动预设 | 160 内置（trn 36 / dat 29 / emp 24 / ent 19 / cho 12 / cam 11 / amb 11 / txt 10 / ext 8；`sc-` 十四式与 `phy-` 八式已升格并入九大类计数），另有 `cus-` 自定义扩展包 | `lib/library/motion-seeds.ts` 聚合 `lib/library/motion/*.ts` | `POST /api/library/motion`；`cus-` 收编走 `lib/library/motion/custom-moves.ts` |
| SFX 音效 | 语义映射 9 类事件（whoosh/pop/tick/impact/riser/ding/rumble/shimmer/custom）+ 全局音频资产库 45+ 条带授权（`docs/SFX资产授权清单.md`） | 映射表 `lib/library/sfx-map.ts`；音频存 `.storyboard-data/sfx-library/` | `POST /api/sfx`（multipart 上传） |
| 运动宪法/节拍/接缝/QC 规则 | — | `lib/library/motion-constitution.ts`、`beat-rules.ts`、`seam-rules.ts`、`qc-rules.ts` | 代码改动 |
| 成片模板 | 1 个内置（explainer-basic）+ 用户自建 | `lib/library/template-seeds.ts`；契约 `lib/template-contracts.ts` | `POST /api/templates`（从项目提取）；实例化 `POST /api/templates/:id/instantiate` |

快速核对计数：`pnpm validate:library`（一键校验四库并输出计数徽章行，离线可用）；
或在线查 `GET http://localhost:3107/api/library/styles`、`/api/library/motion`、`/api/sfx`。

## 扩展资产库（skills/ 子目录）

"用户看到素材 → AI 提取 → 写入库"的三条流水线，各自是一个独立子 skill
（目录含 SKILL.md，按需读 references/、跑 scripts/）。索引见 `skills/README.md`：

| 你想… | 读 |
|---|---|
| 把网站 / 图片 / 截图提取成风格预设入库 | `skills/style-extract/SKILL.md` |
| 把看到的动效 / 运镜提炼成运动预设入库 | `skills/motion-extract/SKILL.md` |
| 下载 / 整理音效并导入 SFX 库 | `skills/sfx-import/SKILL.md` |

通用约定：提取产物必须过对应 Zod schema；写入优先走 HTTP API（软件运行中时，
避免跨进程写 JSON 的丢失更新）；新增默认进自定义库（数据），只有用户明确要求
"收编为内置"才改 `lib/library/` 代码并附调研依据。

## 何时读哪个文件

| 时机 | 读 |
|---|---|
| 在本仓库写任何代码 | `AGENTS.md`（代理规则+运动铁律）、`docs/ARCHITECTURE.md` |
| 领取素材任务 | `AGENTS.md` 顶部协议 + `docs/CODEX_TASK_PROTOCOL.md` |
| 生成/修改脚本与分镜 | `docs/科普创作指南.md` |
| 配音、词级对齐、节拍单 | `docs/配音节拍创作手册.md` |
| 为项目选风格 | `docs/风格使用指南.md`、`docs/风格家族消歧指南.md` |
| 实现任何动画/动效 | `AGENTS.md` 运动总纲硬禁令 → `docs/运动哲学手册.md`、`docs/世界级动画设计手册.md` |
| 设计镜头衔接/转场 | `docs/接缝导演手册.md` |
| 色彩与构图决策 | `docs/色彩与构图手册.md` |
| 日式演出手法 | `docs/日式动画演出手册.md` |
| 成片验收 | `docs/整片质量验收清单.md` |
| 扩充风格/运动/SFX 库 | `skills/README.md` → 对应子 skill |
| 扩展机制的设计依据 | `docs/扩展机制总设计.md` |
| 排查环境/渲染问题 | `docs/TROUBLESHOOTING.md` |

## 运行与 API 基座

- 启动：`pnpm install && pnpm dev` → `http://localhost:3107`（app + worker 双进程）。
- REST API 均在 `app/api/` 下（51 个 route），返回 `{ data }` 或
  `{ error: { code, message } }`；写入端点内嵌 Zod 校验，校验失败返回 400 与
  可读的中文错误信息。
- 数据目录 `.storyboard-data/`（可用 `STORYBOARD_DATA_ROOT` 重定向）：
  项目、素材、任务队列、自定义库、SFX 音频、渲染产物都在这里。
- 校验：`pnpm typecheck`、`pnpm test`（vitest）。
