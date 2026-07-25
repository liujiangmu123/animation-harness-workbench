# skills/ —— 分镜台扩展 skill 目录

本目录存放「资产库扩充」类 Agent Skill：每个子目录一个 skill，遵循
[Agent Skills 开放标准](https://agentskills.io)（`SKILL.md` + YAML frontmatter
`name`/`description`，可带 `references/`、`scripts/`、`assets/` 子目录，按需渐进加载）。
Claude Code / Codex / Cursor 等工具能直接发现并触发它们；总入口与触发路由见仓库根
`SKILL.md`，形态选型依据见 `docs/扩展机制总设计.md`。

## 子 skill 索引

| 子 skill | 用途 | 典型触发语 |
|---|---|---|
| `style-extract/` | 风格提取：把网站、图片、截图、海报等视觉素材反推成完整风格预设（色板/字体/提示词套件/禁忌/运动倾向），过 `StylePresetSchema` 后写入风格库 | "把这个网站的风格提取入库"、"照这张图做一个风格预设" |
| `motion-extract/` | 动效提取：把看到的动效、运镜、转场（视频片段/参考站/竞品动画）提炼成参数化运动预设（时长域/缓动/参数/禁忌/GSAP 提示），过 `MotionPresetSchema` 后写入运动库 | "把这个动效收进运动库"、"提取这个转场做成预设" |
| `sfx-import/` | 音效导入：下载/整理音效文件，按 9 类语义事件（whoosh/pop/tick/impact/riser/ding/rumble/shimmer/custom）打标，经 `POST /api/sfx` 批量导入全局 SFX 库 | "把这批音效导入音效库"、"帮我扩充 whoosh 类音效" |

> 注：三个子 skill 由并行代理各自建设中，以各目录内 `SKILL.md` 的实际流程为准；
> 本 README 只做索引，不复述其内部步骤。

## 通用约定（对所有子 skill 生效）

- **写入走 HTTP API 优先**（软件运行于 `http://localhost:3107` 时）：
  `POST /api/library/styles`、`POST /api/library/motion`、`POST /api/sfx`。
  API 内嵌 Zod 校验与原子写，避免绕过校验或与运行中进程发生写冲突。
- **产物必须过契约**：`lib/contracts.ts` 的 schema 是唯一入库标准，提取再漂亮、
  校验不过等于没做。
- **默认进自定义库**：新增条目落 `.storyboard-data/`（`builtIn: false`）；
  只有用户明确要求"收编为内置"时才改 `lib/library/` 代码，且需附调研文档。
- **新增子 skill 时**：目录名 = frontmatter `name`（小写连字符）；description
  写清"做什么 + 何时触发"（含用户会说的原话关键词）；正文 ≤500 行，细节下沉
  `references/`；同步在本 README 索引表加一行。
