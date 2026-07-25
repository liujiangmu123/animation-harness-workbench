# motion-cards：动效配方卡目录

用户自定义动效的**知识层**。看到一个好动效（视频 / GIF / 竞品效果 / X 上的 demo），
经 motion-extract skill（`skills/motion-extract/SKILL.md`）逐帧观察提参数后，
先在这里落成一张人类可审的配方卡，人审通过再转成 MotionPreset 写入
`lib/library/motion/custom-moves.ts`（代码层）。

格式蓝本是 `05video-shotcraft参考/references/shots/` 的 106 张镜头配方卡
（frontmatter + 意图 + 动效核心 + 参数表带调节手感列 + 声音 + 已知坑），
适配科普解说语境后新增了"科普适用性"（frontmatter）与"科普配音对位"（正文章）。

## 目录规则

- `_TEMPLATE.md`——空模板，每节带填写说明；复制它起新卡，不要从零写。
- 每张卡一个文件，文件名与卡 frontmatter 的 `name` 一致，即将来入库的预设 id
  （`cus-` 前缀 + kebab-case，如 `cus-card-flip-reveal.md`）。
- 卡是知识源、预设是编译产物：改参数先改卡再同步预设；
  预设的 `intent` 会标注"来源卡：docs/motion-cards/<id>.md"保持双向可追溯。

## 生命周期

```
参考素材 → 逐帧观察 → 配方卡（状态: 草稿）→ 人审 → 转 MotionPreset
  → 写入 custom-moves.ts → npx tsx scripts/validate-motion.ts（必跑）
  → npx vitest run tests/lib/custom-moves.test.ts → 卡回填落库信息（状态: 已入库）
```

完整操作手册见 `skills/motion-extract/SKILL.md`。
