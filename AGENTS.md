# 动画 Harness 工作台规则

后续在本工作区开发前，必须先阅读 `docs/SELF-HARNESS-ATTENTION-FIRST.md`，并以其作为跨项目的最高开发哲学。

本目录包含两个独立项目：

- `storyboard-workbench/` 是控制平面；
- `auto-motion/` 是自动化执行层。

新增集成功能优先写在工作区根目录的新模块或明确的桥接层，不修改两项目的原有职责边界。每次只实现一个可验证的小闭环。
