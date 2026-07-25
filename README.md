# 动画 Harness 工作台

这是一个建立在两个项目之上的新开发工作区：

- `storyboard-workbench/`：原 Codex 分镜台，负责项目、镜头、Attention、风格、运动、任务队列和验收。
- `auto-motion/`：Auto Motion，负责 Codex/Claude Code 调度、单镜头动画代码生成、HyperFrames 渲染和 FFmpeg 合成。

新的软件不把模型当作全能创作者，而是把模型放进一个可控制、可复现、可评测的 Self Harness 中。

核心开发哲学见 `docs/SELF-HARNESS-ATTENTION-FIRST.md`。
