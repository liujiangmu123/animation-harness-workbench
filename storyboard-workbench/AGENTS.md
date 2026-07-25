# Codex 分镜台代理规则

当用户要求“领取素材任务”时：

1. MCP 可用时先调用 `list_tasks` 查看队列，再调用 `claim_next_task`，只处理返回的单个任务；MCP 不可用时运行 `pnpm codex:tasks claim-next`（可先用 `pnpm codex:tasks list` 看队列）。
2. 领取后调用 `get_task <projectId> <taskId>` 通读任务完整 JSON；CLI 兜底为 `pnpm codex:tasks show <projectId> <taskId>`，并补读任务 JSON 全文。必须覆盖比例、时长、台词、画面提示、**cast 角色外观逐条**、style、运动预设、驳回原因与允许写入目录。
3. 纪律三条：`rejectionReason` 存在时置顶处理、先修驳回点；画面中出现 `cast` 角色必须符合其外观锁定（appearance/wardrobe/traits 一字不差地当规格用）；`style.promptKit.styleSuffix` 逐字拼接进提示词，禁止改写或同义替换。
4. 素材只能写入任务项目的 `assets/<shot-id>/`（`final-render` 任务写 `renders/`）。
5. 完成后优先调用 `complete_task` 回填；MCP 不可用时运行 `pnpm codex:tasks complete <projectId> <taskId> <relativePath> <mimeType>`。
6. 失败时优先调用 `fail_task`；MCP 不可用时运行 `pnpm codex:tasks fail <projectId> <taskId> <原因>`。原因必须写清失败点与建议动作。

禁止覆盖旧素材、修改其它镜头、把素材写到项目目录外。协议详情见 `docs/CODEX_TASK_PROTOCOL.md`。

## 任务 input 中的风格与运动字段

- `design`：DESIGN.md 快照，视觉规范（色彩、构图、禁止项），生成画面必须符合。
- `motion`：MOTION.md 快照（运动总纲 + 项目运动倾向），**实现任何动画时必须遵守**。
- `shotMotion`：该镜头的运动规格（`entrance`/`emphasis`/`exit`/`transitionOut`/`camera`/`syncNotes`，扩展字段 `entranceVector`/`exitVector`/`seam`），字段值是运动预设 id 或自由文本；`syncNotes` 描述动画与旁白的对齐关系。
- `shotMotion.seam`（SeamSpec）：接缝契约，存在时以 `seam.presetId`（trn-*）为准，覆盖 `transitionOut`。字段：`intent` 叙事意图（sequence/parallel/contrast/zoom-in-detail/zoom-out-context/time-passage/time-compress/cause-effect/analogy/chapter/reveal/impact）、`carryOver` 跨镜存活元素（元素名必须同时出现在前后两镜提示词）、`audioBridge` J/L 声桥（offsetMs ≤2000）、`zoomTarget` 缩放目标子框架、`maskShape` 遮罩形状、`sfx` 切点音效。
- 矢量守恒：本镜 `exitVector` 与下一镜 `entranceVector` 默认同向（夹角 ≤30°、速度档相同或相邻）；对撞（150-180°）仅限 `intent=contrast/impact` 且必配重音音效；切点要么峰速切（≥60% 峰值）要么静止切（settle ≥8 帧），禁切减速中段。
- `style`：机读风格快照（`palette` 色板、`fonts` 字体、`mood`、`motionDefaults` 运动默认档位），上色与排版直接消费它。
- `narration`：配音快照——`assetId`（kind 为 `audio` 的素材）、`durationMs` 音频真实时长、`tailMs` 尾余量（默认 400ms）、`words` 词级时间戳 `[{text, startMs, endMs}]`、`textSnapshot` 对齐时的台词快照（与 `scriptText` 不一致 = 对齐已过期，同步精度放宽）。存在时**镜头时长 = durationMs + tailMs**，与 `durationSec` 偏差 >200ms 以配音为准。
- `beats`：节拍单 `[{atMs, action, target, presetId, anchor, note}]`——**渲染器按 beats 调度元素动画**：`atMs`（相对镜头/音频起点的毫秒）就是 `target` 元素执行 `action`（enter/emphasize/exit/camera/swap/count/draw）的时刻；atMs 已含 lead/lag（enter 提前锚词 120ms、exit 滞后 80ms、count 同步），照排即可不再加偏移；`presetId` 空时按 action 回退该类默认预设。beats 与 `syncNotes` 冲突时以 beats 为准（syncNotes 是人读的意图描述，beats 是机器时间表）。

## 运动总纲硬禁令（实现动画时必须遵守）

- 入场用减速缓动（power3.out 类），退场用加速（power2.in 类），位置移动用 inOut；禁止 linear 位移。
- 禁止裸淡入：opacity 变化必须伴随 y/x/scale/blur 至少一项。
- 禁止多元素同帧齐动：错峰 60-120ms，总窗 ≤500ms；退场比入场快 30-50%。
- overshoot 只用于 scale/position，幅度 1.03-1.08。
- 画面任何时刻至少一处微动（背景呼吸 scale ±1.5% 周期 3-5s 或漂浮 ±4px）。
- 首个动画在 0.15s 内开始；场景结尾留 ≥0.4s 定格；镜头推拉幅度 scale ≤1.06、贯穿全场景、sine.inOut。

## 运动预设 id 命名空间

`ent-` 入场 / `ext-` 退场 / `emp-` 强调 / `trn-` 转场 / `cam-` 镜头 / `cho-` 编排 / `amb-` 氛围 / `dat-` 数据 / `txt-` 文字。遇到未知 id 一律回退到该类默认预设（入场 `ent-slide-fade`、退场 `ext-slide-accel`、转场 `trn-push`）。

## 转场（trn-）预设 18 个

- `trn-hard-cut` 默认硬切踩点：切点压句读/重拍，峰速切或静止切
- `trn-match-action` 动作衔接切：动作 1/3 处切出，后镜同相位续接
- `trn-graphic-match` 图形匹配切：同形同位主体切换，隐喻跳跃
- `trn-color-carry` 色彩构图继承：背景色与视觉重心跨镜不变的隐形缝
- `trn-jump-cut` 跳切时间压缩：机位锁定，主体状态等间隔跳变 3-5 次
- `trn-push` 整体推移：两景作刚体同速推移一屏
- `trn-whip-pan` 甩镜转场：同向高速甩动，切点藏在模糊峰值帧
- `trn-speed-ramp` 速度斜坡：前镜加速后镜减速，跨切点钟形速度曲线
- `trn-world-pan` 世界平移：同一世界坐标上的镜头巡航长镜头
- `trn-wipe-mask` 遮罩擦除：语义化遮罩擦出新景（章节标点）
- `trn-occlusion-wipe` 前景遮挡切：合法前景物横穿，全遮挡帧内藏切点
- `trn-zoom-through` 缩放穿越：推进次级画框（zoomTarget）进入下一景
- `trn-infinite-zoom` 无限变焦链：尺度阶梯 log 域匀速连续坠落，≤4 级
- `trn-match-carry` 元素继承：跨镜元素 FLIP 接力换角色（carryOver）
- `trn-shape-morph` 形状形变：语义相关形状连续变形（类比物理化）
- `trn-data-handoff` 数据图表接力：同一份数据换画法，计数器不清零
- `trn-flash-cut` 曝光闪切：能量尖峰处高光色闪帧掩护换景
- `trn-defocus-dissolve` 失焦叠化：双侧模糊窗内叠化，语义=时间流逝

默认硬切（说不出叙事关系的缝一律 `trn-hard-cut`）；花式转场 ≤2 次/分钟、同种不连续两次；`trn-flash-cut` 全片 ≤3 次；叠化 ≤2s。每镜头首尾各留 0.5s 可牺牲帧（handle 余量）供交叉转场消耗。
