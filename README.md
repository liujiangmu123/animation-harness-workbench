# Auto Motion Self Harness

这是 Auto Motion 的后续开发仓库。仓库完整保留两个独立源码项目，但它们不是两个平级的产品方向：

- `auto-motion/`：核心产品与后续优化主体，负责自动拆镜、模型调度、单镜头动画生成、渲染和整片合成。
- `storyboard-workbench/`：完整保留的参考项目，为 Auto Motion 提供已经形成的 Attention、运动、风格、任务控制和验收能力。

后续开发围绕整个 Auto Motion 展开。Storyboard Workbench 的有效能力按需提炼，通过工作区根目录的新模块或明确桥接层接入，不把 Auto Motion 重新做成两个软件的简单拼接。

Auto Motion 不把模型当作全能创作者，而是把模型放进一个可控制、可复现、可评测的 Self Harness 中。核心设计哲学见 `docs/SELF-HARNESS-ATTENTION-FIRST.md`。
