---
name: sfx-import
description: "用户想扩充音效库、找某种音效、批量导入 SFX 时使用。覆盖：按事件类型/声型找音效的决策树、免费商用来源站与搜索关键词、授权红线核对、批量导入命令（scripts/import-sfx.mjs）、命名与打标规范、授权记录要求。"
---

# SFX 导入操作手册（AI 代理用）

帮用户"找音效→核授权→下载→入库→打标"的标准流程。素材来源对比表和 60+ 条科普片音效清单在 `docs/SFX资源指南.md`（本手册引用它，不重复）；库的实现在 `lib/sfx-library-store.ts` + `app/api/sfx/`。

## 找音效决策树

按顺序走，任何一步命中就停：

1. **把需求翻译成事件类型/声型**。用户说"要一个元素弹出的声音"→ `pop`；"数字滚动"→ `tick`；"章节高潮铺垫"→ `riser`。九个事件类型枚举：`whoosh / pop / tick / impact / riser / ding / rumble / shimmer / custom`（对齐 `lib/library/sfx-map.ts` 的 `SfxCue['type']`）。
2. **先查本地库**：`GET {base}/api/sfx`（开发服务端口 3107），按 `tags` 精确匹配 + `name` 关键词模糊匹配筛选。服务没起时可直接读 `.storyboard-data/sfx-library/index.json`。库里有能用的就推荐给用户，不要重复下载。
3. **库里没有 → 按来源站搜**。打开 `docs/SFX资源指南.md` 的推荐清单表，找到对应条目的「推荐来源 + 搜索关键词」；清单没覆盖的需求，按指南的来源站对比表选站（首选零署名的 Pixabay / Mixkit / Kenney(CC0) / Freesound 筛 CC0）。
4. **搜不到 → AI 生成兜底**：ElevenLabs SFX（需付费档才可商用）或本地 Stable Audio Small SFX（Community License，年收入 <$1M 可商用）。生成物同样按下文规范入库，license 写生成器及其授权档位。
5. **下载 → 重命名 → 批量导入**（见下文命令）。

## 授权核对红线（下载前必查）

- **必须免费商用**。本项目产出是会投放/变现的科普动画，非商用素材一律不进库。
- **禁用来源**（常见坑）：
  - BBC Sound Effects：RemArc 授权仅限个人/教育/研究，商用要另行付费买断——不进库；
  - Freesound 上 CC-BY-NC / Sampling+ 的条目（只收 CC0，CC-BY 要慎用并记署名）；
  - YouTube 音频库中标注"仅限 YouTube"的素材（跨平台分发有风险）；
  - Meta AudioGen 权重生成物（权重 CC-BY-NC，禁商用）；
  - ElevenLabs 免费档生成物（免费档无商用授权，须 Starter 及以上）。
- **需署名的可以用，但署名要求必须记录**：CC-BY（Freesound 部分条目、Kevin MacLeod/incompetech）、Zapsplat 免费档（标准授权需署名 "ZapSplat"）。把署名文案原样写进 `license` 字段（如 `CC-BY 4.0（署名：Kevin MacLeod / incompetech.com）`），并在交付时提醒用户把署名加进成片简介/片尾。
- **通用禁令**（几乎所有免费站共有）：不得把素材原样单独转售/再分发；Sonniss 额外禁止用于 AI 训练。
- **每条入库必须带授权记录**：`license`（授权名+署名要求）+ `sourceUrl`（素材来源页；批量包可写包页面）。没有授权信息的素材宁可不进库。

## 下载与命名规范

下载到临时目录后**先重命名再导入**（库按文件名猜标签，规范命名能自动打准）：

- 格式：`类型-材质-强度-序号`，全小写英文 + 连字符。类型用九枚举词或其近义词（whoosh/pop/tick/impact/riser/ding/rumble/shimmer）。
- 例：`whoosh-soft-01.mp3`、`whoosh-sharp-fast-02.wav`、`impact-boom-heavy-01.wav`、`tick-typewriter-01.ogg`、`pop-bubble-light-03.mp3`、`shimmer-sparkle-tail-01.wav`。
- 同类多样本用序号区分——防机枪感三招要求连发时双样本交替，同型至少备 2 个样本。
- 格式支持：mp3/wav/ogg/m4a/aac/flac/webm，单文件 ≤50MB。短音效优先 wav（无损、对齐 transient 更准），长氛围可 mp3。

## 批量导入命令

在 `04动画分镜台复刻` 目录、开发服务运行中（`pnpm dev`，端口 3107）执行：

```bash
# 先 dry-run 看导入计划（文件、猜出的标签、授权记录）
node scripts/import-sfx.mjs ./downloads/批次目录 --source pixabay --dry-run

# 确认无误后去掉 --dry-run 实际导入
node scripts/import-sfx.mjs ./downloads/批次目录 --source pixabay

# 标签猜不准时手动指定（--tags 整体覆盖猜测；多文件不同标签就分批导）
node scripts/import-sfx.mjs whoosh-a.mp3 whoosh-b.mp3 --tags whoosh --source mixkit

# 无别名来源：手写授权与来源页
node scripts/import-sfx.mjs ./kenney-ui-audio --license "CC0 1.0（Kenney.nl）" --source-url https://kenney.nl/assets/ui-audio
```

`--source` 支持的别名（自动补 license/sourceUrl 缺省值）：`mixkit / pixabay / freesound-cc0 / kenney / sonniss / opengameart / elevenlabs / stable-audio`。别名只是缺省值，单条素材的真实来源页尽量用 `--source-url` 覆盖。

## 打标规范

- **标签体系 = 事件类型九枚举**（`SFX_EVENT_TYPES`），一条素材可打多个（如 riser+hit 组合素材打 `riser,impact`）。
- **声型（sound phrase）标签怎么落**：五声型 `riser / impact / sparkle / whoosh / tick` 中，`sparkle` 落到 `shimmer`，其余同名直落。给"收束三段式"备料时，确保库里三个声型各有 ≥2 个样本。
- **自动打标规则**（导入脚本内置，文件名小写包含匹配）：`whoosh/swish/swoosh/sweep→whoosh`；`pop/plop/bubble/boing→pop`；`tick/click/tap/typewriter→tick`；`impact/hit/slam/boom/thud→impact`；`riser/buildup/swell/tension→riser`；`ding/bell/chime/notification→ding`；`rumble/thunder/drone→rumble`；`shimmer/sparkle/magic/twinkle→shimmer`。没命中就空标签入库（检索时靠名字关键词兜底），导入后应该人工补标。
- **导入后修正**：`PATCH {base}/api/sfx/{sfxId}`，body `{"tags":["whoosh","riser"]}`（全量替换）。
- 打标后可用 `GET {base}/api/sfx` 复核：每个常用事件类型（whoosh/pop/tick/impact/riser）建议库存 ≥3 条不同质感的样本，`ding/rumble/shimmer` ≥2 条。

## 入库后自检清单

1. 导入结果表全部"已入库"，失败条目查原因（最常见：服务没起、MIME 不在白名单、超 50MB）；
2. 每条都有 `license` + `sourceUrl`（`GET /api/sfx` 里核对）；
3. 需署名的素材：告知用户成片需要加的署名文案；
4. 在库中心「音效」tab 试听确认音质（无爆音、无长空白头尾——头部静音会毁掉音画同步）。
