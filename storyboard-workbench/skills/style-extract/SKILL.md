---
name: style-extract
description: 用户给出图片路径、网站网址或多张同风格参考图，想把这套视觉风格提取进风格库时使用。覆盖完整链路：输入判别 → 视觉分析生成 V3 全字段风格草稿 → 按质量标准人审修订 → 写入自定义风格库 → 验证入库并告知预览位置。触发语示例："把这张图的风格提取入库""看看这个网站的风格能不能收进来""这几张图是一套风格，聚合提取一条"。
---

# 风格提取：图片 / 网站 → 自定义风格库

把用户丢来的参考素材变成一条**能指导 AI 稳定复刻**的 V3 风格预设（`StylePreset`），写入本仓库分镜台的自定义风格库。

核心工具：`scripts/extract-style.mjs`（零依赖 CLI，走本地 dev server 的 `/api/library/styles/extract` 接口）。
数据落点：`.storyboard-data/library/custom-styles.json`（由 API 写入，**永远不要手改这个文件**）。
预览位置：`http://localhost:3107/library` → 「视觉风格」tab → 搜索风格名（卡片带「自定义」徽标）。

## 0. 前置检查（第一次执行时必做）

1. **dev server 已启动**：在 `04动画分镜台复刻` 目录确认 3107 端口有响应，比如 `curl http://localhost:3107/api/library/styles`。没启动就跑 `pnpm dev:app`（仅 Web，不带 worker，够用）。端口不同就在后续命令里加 `--base http://localhost:<端口>`。
2. **文本服务已配置**：提取靠视觉模型，走「设置 → 文本服务」的 baseUrl/模型/API Key，模型需支持图片输入。未配置时 API 返回 501，把它的提示原样转告用户，让用户在设置页配好后再继续——**不要替用户猜测或硬编码 Key**。

## 1. 输入判别

| 用户给的东西 | 走哪条链路 | 命令形态 |
|---|---|---|
| 1 张本地图片 | 单图提取 | `node scripts/extract-style.mjs <图片路径>` |
| 2-5 张同风格图片 | 多图聚合（比单图稳，推荐凑 3 张以上） | `node scripts/extract-style.mjs a.png b.png c.png` |
| 网站 URL | **先截图**，截图+URL 一起传（交叉验证，最优） | `node scripts/extract-style.mjs shot.png https://site.com` |
| 网站 URL（无法截图时） | 仅 HTML 证据（服务端抓源码解析色值/字体） | `node scripts/extract-style.mjs https://site.com` |
| 6 张以上图片 | 让用户挑或你替用户挑最能代表风格的 5 张，说明取舍 | 同多图 |
| 图片 URL（http 开头的 .png/.jpg） | 先下载到本地临时文件再当本地图片传入 | 同单图 |

网站截图怎么拿：**用你自己会话里可用的浏览器/截图工具**（browser 工具、Playwright MCP、让用户手动截图都行）访问该 URL，截一张首屏全宽图存为 png。本仓库刻意不装无头浏览器依赖（package.json 无 playwright/puppeteer），不要为了截图往仓库加依赖。截不到图就退化为仅 URL 链路，但要知道它的局限：纯 JS 渲染（CSR）的站点源码里抓不到颜色，API 会返回 422 并提示改走截图。

判别时的额外纪律：

- 多图聚合的前提是「同一套风格」。用户混给了两套风格的图（比如 2 张水彩 + 2 张像素风），先问清楚或拆成两次提取，不要硬聚合。
- 一次只处理 1 个网址。用户给了同站多个页面，各截一张图后当多图传入。

## 2. 提取（永远先 dry-run）

```bash
cd 04动画分镜台复刻
node scripts/extract-style.mjs <输入...> --dry-run --out style-draft.json
```

- `--dry-run` 只分析不入库；`--out` 把草稿存成 JSON 文件方便你修订。
- CLI 会自动做「质量速检」并打印警告（negativeDiscipline 少于 3 条、styleSuffix 为空/词数异常、promptLine 缺失等）。**有警告必须先修订再入库。**
- 用户如果指定了风格名，加 `--name <名字>`。

## 3. 草稿人审（本 skill 的核心价值）

打开草稿 JSON，按下面的 V3 字段质量标准逐项检查。判断标尺始终是一句话：**换一个主体、按这份描述重新生成，观众能不能认出是同一套风格？** 不达标就直接改草稿 JSON（你是分析师的复核者，改字段值是分内事）。

### V3 字段质量标准（可执行版）

**palette / colors（一票否决项）**
- palette 四角色（bg/primary/secondary/accent）必须全是 6 位 hex，肉眼比对参考图不违和；accent 1-2 个。
- 草稿 `design` 色彩系统表应有 5-7 个以上颜色行，**每个 hex 必须带中文用途注释**（"苔原暗绿底""浆果红强调"），没有注释的色板指导不了复刻。
- 网站链路：源码证据里的 hex 比目测准，但要剔除明显的第三方组件色/广告色。

**styleSuffix（一票否决项）**
- 60-90 个英文单词，逗号分隔短语序列，顺序大致为：媒介宣称 → 色板关键词（可带 hex）→ 材质 → 光线 → 构图 → 质感收尾。
- **只写风格不写内容**：出现参考图里的具体主体（猫、建筑、某人物）就是漂移源，删掉。
- 用「有名有姓的名词」不用形容词堆砌：`risograph print, halftone dots` 优于 `vintage, textured, warm`（名词在训练数据里有紧致的图像簇，形容词没有）。

**negativeDiscipline（至少 3 条）**
- 每条必须 avoid + insteadSay 成对：自回归模型上**正向替代才是被执行的那半**，只有 avoid 的条目等于没写。
- 内容应是「这套风格最容易被画错的方向」——比如水彩风格写 `avoid: glossy 3D render → insteadSay: matte gouache on cold-press paper`，而不是泛泛的 no ugly。

**lightingScript**
- `promptLine` 必须非空且能逐字进 prompt：一行英文压缩主光源/方向/软硬/阴影/氛围/明暗比。
- 光线是否可信要与图对照：平涂插画风格 quality 应为 `flat`，别让模型编出「黄昏侧逆光」。

**referenceAnchors（1-3 个，primary 至多 1 个）**
- 只允许媒介/工艺/流派/年代/胶片型号/已故大师锚点；**在世艺术家与商业 IP 一律不写**（legality 风险 + 平台过滤）。
- 每个锚点检查 `contentLeak`（该词会渗漏什么内容偏好），漏写会导致复刻时莫名多出某类元素。

**firstImpression**
- `oneLiner` 必须是人话（"像清晨五点的苔原航拍，冷得干净"），不是术语堆砌；四轴（价格感/噪度/时间感/边缘感）没把握的留空好过瞎填。

**feelLexicon（建议 ≥2 条）**
- 每条是「中文感觉词 → 英文 promptPhrase」的查表映射，最好配 avoidWords。上游写画面提示词时靠它防自由发挥。

**consistencyRecipe**
- 非空，且包含三要素：不变项重申（每张图逐字带 styleSuffix 与色板行）、同批冻结（模型/尺寸/参数）、跨批参考图策略。

**其余快检**
- `name`：3-8 字中文、有画面感、不带"风格"二字；与库里已有风格重名就改。
- `design`：12 章 Markdown，必含「字幕安全区」与「禁止项」章节（缺了过不了投产审计）。
- `promptKit`：styleSuffix / negativePrompt / paletteLine / bannedWords 四要素非空（负面提示会自动补 no text / no watermark）。
- 多图聚合的草稿：确认写进去的是**跨图共性**，单图特例混进 styleSuffix 的删掉。
- 仅网站链路的草稿：光线/材质是推断出来的，把 description 里的「由网站源码推断」保留，方便日后用真图重提。

## 4. 写入 + 验证

```bash
# 修订完草稿后写入（跳过重新分析）
node scripts/extract-style.mjs --from-draft style-draft.json
```

CLI 成功时会输出风格 id 与预览地址。随后**必须验证真的入库**（下面命令 PowerShell 与 bash 通用）：

```bash
node -e "fetch('http://localhost:3107/api/library/styles').then(r=>r.json()).then(j=>console.log(JSON.stringify(j.data.filter(s=>!s.builtIn).map(s=>({id:s.id,name:s.name,auditPassed:s.auditPassed})),null,2)))"
```

确认新 id 存在且 `auditPassed: true`。false 说明有硬伤（色板非法 hex / promptKit 缺项 / design 缺章节），删掉重来后修草稿重新写入：

```bash
node -e "fetch('http://localhost:3107/api/library/styles/<风格id>',{method:'DELETE'}).then(r=>r.json()).then(j=>console.log(JSON.stringify(j)))"
```

最后向用户交付三件事：① 风格名与 id；② 预览位置（`http://localhost:3107/library` → 视觉风格 tab → 搜索风格名，点卡片看 12 章 DESIGN 全文与色板）；③ 人审时你改了什么、哪些字段是推断的（尤其仅网站链路）。

## 5. 常见失败与处理

| 症状 | 原因 | 处理 |
|---|---|---|
| `连不上 dev server` | 服务没启动或端口不对 | `pnpm dev:app` 启动；非 3107 端口加 `--base` |
| API 501 文本服务未配置 | 设置里没填视觉模型 | 转告用户去「设置 → 文本服务」配置，等配好再继续 |
| API 422 网页解析不出信号 | CSR 站点，HTML 里没有颜色/字体 | 用浏览器工具截图，改走 截图+URL 链路 |
| `WEBSITE_FETCH_FAILED` | 站点拒爬/超时 | 同上，截图后走图片链路 |
| 提取结果颜色不足 3 个 | 参考图太素/太糊 | 换更清晰、色彩更明确的参考图 |
| 模型输出不是 JSON / 解析失败 | 模型能力弱或图太复杂 | 重试一次；仍失败换更强的视觉模型 |
| 图片超 4MB 上限 | 原图太大 | 长边压到 1024px 再传（视觉分析够用） |
| 质量速检一堆警告 | 模型没吃透参考图 | 按第 3 节标准手工补齐字段，别原样入库 |
| 多图聚合结果四不像 | 输入不是同一套风格 | 拆分输入，一套风格一次提取 |
| auditPassed: false | 入库后审计缺陷 | DELETE 该风格 → 修草稿 → --from-draft 重新写入 |

## 6. 边界与纪律

- **禁止手改** `.storyboard-data/library/custom-styles.json` 与 `lib/library/style-seeds.ts`（前者走 API，后者是内置种子另有流程）。
- 不要为截图往仓库加浏览器依赖；截图是你（代理）自己工具箱的事。
- 草稿质量不达标时宁可多一轮修订，也不要「先入库再说」——库里的风格会被批量生成直接消费，脏数据的代价是整批片子风格漂移。
