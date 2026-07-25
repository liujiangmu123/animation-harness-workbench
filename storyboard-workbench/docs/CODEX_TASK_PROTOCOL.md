# Codex 素材任务协议

Codex 只处理 `.storyboard-data/projects/<project-id>/tasks/pending/` 中 `executor` 为 `codex` 的任务。

## 基本流程

1. 领取：把任务 JSON 原子移动到同项目的 `tasks/running/`，并把 `status` 改为 `running`。领取语义（409/503）见「领取、失败与重试语义」。
2. 读取：严格使用任务 `input` 中的比例、时长、台词、提示词与各快照字段（完整字段表见「输入快照字段」）。**若 `input.rejectionReason` 存在，把它置顶为本次生成的第一优先级要求**；画面中出现 `input.cast` 里的角色时必须符合其外观锁定。
3. 写入：素材只能写入该项目的 `assets/<shot-id>/`（`final-render` 任务写 `renders/`）。

### input 中的风格与运动字段

- `design`：DESIGN.md 快照（视觉规范）。
- `motion`：MOTION.md 快照（运动总纲），实现动画时**必须遵守**其中的硬规则（入场减速、退场加速、禁止裸淡入、禁止同帧齐动、错峰 60-120ms、场景结尾定格 ≥0.4s 等）。
- `shotMotion`：镜头运动规格 `{entrance, emphasis, exit, transitionOut, camera, syncNotes}`（扩展字段 `entranceVector`/`exitVector`/`seam`），值为运动预设 id 或自由文本。预设 id 命名空间：`ent-` 入场、`ext-` 退场、`emp-` 强调、`trn-` 转场、`cam-` 镜头、`cho-` 编排、`amb-` 氛围、`dat-` 数据、`txt-` 文字；未知 id 回退到该类默认。
- `shotMotion.seam`：接缝规格（SeamSpec），描述本镜与下一镜的关系，存在时以 `seam.presetId` 为准（覆盖 `transitionOut`）。字段：`presetId`（trn-* 预设 id）、`intent`（叙事意图：sequence/parallel/contrast/zoom-in-detail/zoom-out-context/time-passage/time-compress/cause-effect/analogy/chapter/reveal/impact）、`carryOver[]`（跨镜存活元素 `{element, fromRole, toRole, transform}`，元素名必须同时出现在前后两镜画面提示词且描述一致）、`audioBridge`（`{type: J|L|none, offsetMs ≤2000}` 声画错位）、`zoomTarget`（缩放穿越的目标子框架）、`maskShape`（circle/inset/diagonal/custom）、`sfx`（切点音效）。
- 矢量守恒：本镜 `exitVector` 与下一镜 `entranceVector`（`{angle, speed, anchor}`，0=右 90=上 180=左）默认同向——夹角 ≤30°、速度档相同或相邻；对撞（150-180°）仅限 `intent=contrast/impact` 且必配重音音效；切点要么峰速切（两侧 ≥60% 峰值速度）要么静止切（settle ≥8 帧），禁止切在减速中段。
- `style`：机读风格快照，配色与字体直接取自它；`style.promptKit.styleSuffix` 为**逐字锁定区**（详见「输入快照字段」的 style 纪律）。
- `narration`：镜头配音快照 `{assetId, source, voice, model, durationMs, tailMs, words[], alignedBy, textSnapshot}`。`assetId` 指向 kind 为 `audio` 的素材版本；`durationMs` 是音频真实时长，**镜头时长 = durationMs + tailMs**（尾余量默认 400ms，可被接缝消耗），与 `durationSec` 偏差 >200ms 时以配音为准；`words` 是词级时间戳 `[{text, startMs, endMs}]`（`alignedBy` 标注来源：api 转写 / estimate 估算 / manual 手工）；`textSnapshot` 与 `scriptText` 不一致说明对齐已过期，同步精度放宽到短语级。
- `beats`：节拍单 `BeatEvent[]`——镜头内元素动画的机器时间表，存在时**动画调度必须按它执行**（优先于 `shotMotion.syncNotes` 的文字描述）。每条 `{atMs, action, target, presetId, anchor, note}`：`atMs` 相对镜头起点（= 音频起点）的毫秒；`action` 为 enter/emphasize/exit/camera/swap/count/draw；`target` 对应 `visualPrompt` 里的元素；`presetId` 为运动预设 id（空则按 action 回退默认）；`anchor` 是锚定词原文。atMs 已含 lead/lag 修正（enter 提前锚词 120ms、exit 滞后 80ms、count 与数字词同步），照排即可，不要再加偏移。

beats 示例：

```json
"beats": [
  { "atMs": 0, "action": "enter", "target": "标题", "presetId": "ent-rise", "anchor": "细胞", "note": "首句主体入场" },
  { "atMs": 1880, "action": "enter", "target": "线粒体", "presetId": "ent-pop-scale", "anchor": "线粒体", "note": "名词首现，已含 120ms 提前量" },
  { "atMs": 3400, "action": "count", "target": "数量标签", "presetId": "dat-number-roll", "anchor": "2000", "note": "滚动时长≈读数时长" },
  { "atMs": 5200, "action": "emphasize", "target": "线粒体", "presetId": "emp-pulse", "anchor": "关键", "note": "强调词打视觉重拍" }
]
```

- final-render 任务没有 `shotMotion`，运动规格在 `scenes[].motion` 中逐场景给出（`scenes[]` 同样携带各镜头的 `narration` 与 `beats`）。

转场（trn-）内置预设 18 个速查：

| id | 一句话 |
| --- | --- |
| `trn-hard-cut` | 默认硬切踩点：切点压句读/重拍，峰速切或静止切 |
| `trn-match-action` | 动作衔接切：动作 1/3 处切出，后镜同相位续接 |
| `trn-graphic-match` | 图形匹配切：同形同位主体切换，隐喻跳跃 |
| `trn-color-carry` | 色彩构图继承：背景色与视觉重心跨镜不变的隐形缝 |
| `trn-jump-cut` | 跳切时间压缩：机位锁定，主体状态等间隔跳变 3-5 次 |
| `trn-push` | 整体推移：两景作刚体同速推移一屏 |
| `trn-whip-pan` | 甩镜转场：同向高速甩动，切点藏在模糊峰值帧 |
| `trn-speed-ramp` | 速度斜坡：前镜加速后镜减速，跨切点钟形速度曲线 |
| `trn-world-pan` | 世界平移：同一世界坐标上的镜头巡航长镜头 |
| `trn-wipe-mask` | 遮罩擦除：语义化遮罩擦出新景（章节标点） |
| `trn-occlusion-wipe` | 前景遮挡切：合法前景物横穿，全遮挡帧内藏切点 |
| `trn-zoom-through` | 缩放穿越：推进次级画框（zoomTarget）进入下一景 |
| `trn-infinite-zoom` | 无限变焦链：尺度阶梯 log 域匀速连续坠落，≤4 级 |
| `trn-match-carry` | 元素继承：跨镜元素 FLIP 接力换角色（carryOver） |
| `trn-shape-morph` | 形状形变：语义相关形状连续变形（类比物理化） |
| `trn-data-handoff` | 数据图表接力：同一份数据换画法，计数器不清零 |
| `trn-flash-cut` | 曝光闪切：能量尖峰处高光色闪帧掩护换景 |
| `trn-defocus-dissolve` | 失焦叠化：双侧模糊窗内叠化，语义=时间流逝 |
4. 完成：把任务移入 `tasks/completed/`，将 `status` 改为 `completed`，并写入：

```json
{
  "output": {
    "relativePath": "assets/<shot-id>/<file-name>.png",
    "mimeType": "image/png",
    "fileName": "<file-name>.png",
    "fileSize": 123456,
    "source": "codex"
  }
}
```

5. 失败：把任务移入 `tasks/failed/`，将 `status` 改为 `failed`，并填写可执行的 `error`。

工作台读取完成任务后，会把素材作为新版本回填到原镜头。禁止写入项目目录外路径，禁止覆盖旧素材。`relativePath` 必须是项目目录内的相对路径，使用正斜杠分隔，不允许 `..` 与绝对路径。

## MCP 与 CLI 快捷方式

支持 MCP 的 AI 客户端优先使用 `storyboard_workbench` 的类型化工具：

```text
list_tasks → get_task / claim_next_task → 生成文件 → complete_task / fail_task
```

`claim_next_task` 一次只领取一个任务并返回完整 JSON；`complete_task` 会检查任务状态与允许写入目录，`fail_task` 只接受运行中的任务。MCP 不可用时再使用下面的 CLI。

优先使用 `pnpm codex:tasks` 系列命令代替手工移动文件，它会正确处理原子移动、状态字段、文件校验与素材回填：

```powershell
pnpm codex:tasks list
pnpm codex:tasks show <projectId> <taskId>
pnpm codex:tasks claim-next
pnpm codex:tasks complete <projectId> <taskId> <relativePath> <mimeType>
pnpm codex:tasks fail <projectId> <taskId> <原因>
```

| 命令 | 行为 |
| --- | --- |
| `list` | 输出所有项目中 `executor` 为 `codex` 或 `custom` 的任务（JSON 数组：`project` 项目名、`projectId`、`taskId`、`shotId`、`kind`、`executor`、`status`；`final-render` 无 shotId 时该列为空串） |
| `show` | 人读格式打印单个任务全文：比例/时长/类型、允许写入目录、**驳回原因（置顶）**、台词、画面提示词、**cast 角色外观逐条**、style 摘要（styleId + styleSuffix 前 80 字 + 色板 + 禁词）、shotMotion 预设与接缝、narration 时长换算、beats 条数、参考素材。`design`/`motion` 全文只报字数不展开，要全文读任务 JSON。**领取前先 show 一遍，对齐 cast 与 style 纪律再动手** |
| `claim-next` | 原子领取下一个可执行任务并输出任务全文（JSON）；没有任务时输出 `null`。领取会把 `status` 置为 `running`、记录 `startedAt` 并把 `attempt` 加一；单个任务领取撞车（409）或瞬时锁（503）时自动跳过换下一个候选 |
| `complete` | 先校验 `<relativePath>` 指向的文件真实存在于该项目目录内（拒绝越界路径），再写入 `completed` 任务并把素材回填为镜头的新版本；反斜杠路径会被自动规范为正斜杠 |
| `fail` | 把任务标记为 `failed` 并记录原因；原因要写清楚失败点和建议动作，供用户和重试参考 |

等价的 HTTP 接口是 `PATCH /api/projects/<projectId>/tasks/<taskId>`，`body` 为 `{ "action": "claim" | "complete" | "cancel" | "retry" | "fail", "output"?: {...}, "error"?: "失败原因" }`。

## 任务种类

任务 JSON 的 `kind` 字段区分三类任务：

| kind | shotId | 输出位置 | 说明 |
| --- | --- | --- | --- |
| `asset` | 有 | `assets/<shot-id>/` | 单镜头素材任务，完成后回填为该镜头的新素材版本 |
| `final-render` | 无 | `renders/` | 整片合成任务，`input` 携带全部镜头的 `scenes` 数组（台词、画面提示、时长、运动规格、当前素材），输出成片写入项目 `renders/` 目录，不回填到任何镜头 |
| `script` | 视情况 | 项目 `shots` | 脚本类任务，预留种类 |

`executor` 字段完整取值：`codex` / `gpt-image` / `remotion` / `hyperframes` / `tts` / `custom` / `assemble`。其中 `tts`（配音合成 + 词级对齐，kind 沿用 `asset`）由本地 Worker 的语音执行器处理，产出 `audio` 素材并写回镜头 `narration`；`assemble`（全片拼装）同为 Worker 内置。Codex 与 `custom` 执行者只领取自己的任务，不要碰其他 executor。

处理 `final-render` 任务时：输出文件写入 `renders/`，`output.relativePath` 形如 `renders/<file-name>.mp4`；`maxAttempts` 默认为 2（素材任务为 3）；其余领取、完成、失败语义与素材任务一致。工作台内置的 `final-render` 默认由本地 Worker 的 Remotion 或 HyperFrames 执行器承担。

## 领取、失败与重试语义

领取（`claim`）不再只有「成功 / 任务不存在」两种结果，注意区分两个错误码：

- **409 `TASK_NOT_AVAILABLE`**：任务已被别人领走、已取消或不存在——换下一个任务，不要重试同一个。
- **503 `TASK_CLAIM_RETRY`**（`retryable: true`）：Windows 文件系统瞬时锁（杀软/搜索索引器）导致领取失败，**任务仍留在 `pending/` 未被消费**——稍后重试同一任务即可。服务端内部已做约 2 秒指数退避，拿到 503 说明退避已穷尽，建议隔几秒再试。领取后校验失败、清理源文件失败也会回滚并报 503，语义相同：任务回到可领取状态。
- CLI 的 `claim-next` 对单任务的 409/503 自动跳过、继续找下一个候选，全部不可领时输出 `null`；直接调 HTTP `claim` 的代理需要自己按上述语义处理。

失败与重试：

- `attempt` 在每次领取时加一，`maxAttempts` 是尝试上限（素材任务默认 3，合成任务默认 2）。
- 任务失败后落在 `tasks/failed/`。用户在界面点重试（或 `PATCH` 接口 `action: "retry"`）会把任务移回 `pending/`，保留 `attempt` 计数。
- `attempt` 达到 `maxAttempts` 后不再允许重试（返回 `TASK_RETRY_LIMIT`），需要用户重新创建任务。
- 因此 `error` 字段必须可执行：写清楚缺什么、错在哪一步、建议怎么改，不要只写「失败」。
- 取消的任务也存放在 `tasks/failed/`，`status` 为 `cancelled`；不要领取或改写它们。
- 领取后如果发现任务已被用户取消（`running/` 中的文件消失），放弃写入结果。

## 输入快照字段

`asset` 任务的 `input` 包含生成所需的全部文字上下文，领取后不要再去读 DESIGN.md / MOTION.md / style.json 等项目文件（全文已在快照中）；唯一例外是参考图二进制，按下文 `referenceAssets` 的方式解析。字段与 `lib/contracts.ts` 的 `TaskInputSchema` 一一对应：

- `aspectRatio`、`durationSec`、`rollType`、`mediaType`：画面比例、时长与镜头类型。
- `scriptText`、`visualPrompt`、`notes`：台词、画面提示与备注。
- `design`、`motion`：任务创建时的 `DESIGN.md` 与 `MOTION.md` 全文快照。
- `shotMotion`：镜头级运动规格（入场、强调、退场、转场、镜头运动、同步说明；扩展 `entranceVector`/`exitVector`/`seam`），详见上文。
- `style`：项目风格快照，详见下文「style 纪律」。
- `narration`：配音快照（`assetId`/`durationMs`/`tailMs`/`words` 词级时间戳/`textSnapshot`），存在时镜头时长以 `durationMs + tailMs` 为准。
- `beats`：节拍单（元素动画事件时间表，atMs 锚定词级时间戳），存在时动画调度必须按它执行。
- `rejectionReason`：驳回原因，详见下文「rejectionReason 置顶处理」。
- `referenceAssets`：参考素材版本 ID 列表，详见下文「referenceAssets 参考图解析」。
- `cast`：角色外观锁定数组，详见下文「cast 角色外观锁定」。

### cast 角色外观锁定（必须遵守）

`cast` 是任务创建时从项目角色库按镜头匹配出的外观锁定数组（每镜头最多 4 个），每项：

```json
{ "name": "小科", "role": "host", "appearance": "35 岁女性,短黑发", "wardrobe": "白大褂", "traits": ["蓝色圆框眼镜"] }
```

- `role` 取值：`host` 讲解员 / `guest` 嘉宾 / `mascot` 吉祥物 / `figure` 人物形象。
- **画面中出现的每个 cast 角色都必须符合其 `appearance`（外观）、`wardrobe`（服装）、`traits`（特征）描述**——cast 是跨镜头角色一致性的唯一来源，禁止自行改设定、换服装、增减特征。
- 匹配规则（供理解，不需要复算）：角色名或别名出现在 `visualPrompt`/`scriptText` 中，或「常驻角色 + a-roll 镜头」。若某成员由常驻规则带入而未在 `visualPrompt` 文本中出现，按镜头语义决定是否入画；入画就必须符合锁定。
- `cast` 为空数组表示该镜头没有锁定角色，按 `visualPrompt` 自由发挥。

### style 纪律（styleSuffix 逐字拼接）

`style` 是机读风格快照（`ProjectStyleMetaSchema`）：`styleId`/`name`、`palette`（bg/primary/secondary/accent）、`fonts`、`mood`、`motionDefaults`（运动默认档位）、`mediumClaim`，及可选 `promptKit`、`rendering` 与 V3 字段（`surface`/`referenceAnchors`/`lightingScript`/`negativeDiscipline`）。存在时必须遵守：

- `style.promptKit.styleSuffix`：**逐字拼接进提示词，禁止改写、翻译、缩写、同义替换或重新排序**——同义词改写是头号风格漂移源。
- `style.promptKit.bannedWords` 与 `negativeDiscipline[]` 中 `severity: "hard"` 的 `avoid` 词：不得出现在提示词里；`negativeDiscipline` 每条附 `insteadSay` 正向替代，用替代说法表达同一意图。
- `style.lightingScript.promptLine`：同为逐字锁定的编译产物，存在时原样拼接。
- 配色、字体直接消费 `palette`/`fonts`，不要从 `design` 文本里再猜一遍。

### rejectionReason 置顶处理

`rejectionReason` 是上一版素材被驳回时评审写下的原因（取自任务创建时该镜头活跃素材的 `reviewNote`）。**存在时把它当作本次生成的第一优先级要求**：先针对性修正驳回点，再满足其余规格；产出若看不出修正痕迹，等于白烧一次 `attempt`。

### referenceAssets 参考图解析

`referenceAssets` 是素材版本 ID 列表（通常只有一项：被驳回的上一版，即任务创建时镜头的 `activeAssetId`）。ID 不是路径，解析方式：

1. 读项目 `.storyboard-data/projects/<project-id>/project.json`，在 `shots[]` 中找到本任务的 `shotId`。
2. 在该镜头 `assetVersions[]` 里按 `id` 匹配，取 `relativePath`（相对项目目录、正斜杠）。
3. `<项目目录>/<relativePath>` 即参考文件位置。

参考图用来对照「哪里被驳回、构图基线是什么」，配合 `rejectionReason` 做针对性修正，不是要照抄它。
