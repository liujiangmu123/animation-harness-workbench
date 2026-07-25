# 资产库贡献指南（CONTRIBUTING-ASSETS）

> 写给第一次给资产库加条目的人（或 AI 代理）。照着任意一章走一遍，可以一次做对。
> 从素材到入库的**提取流程**见三个子 skill：[skills/style-extract](skills/style-extract/SKILL.md)（图片/网址→风格）、[skills/motion-extract](skills/motion-extract/SKILL.md)（动效参考→运动预设）、[skills/sfx-import](skills/sfx-import/SKILL.md)（音效下载与导入）——本文管"写进哪、怎么算合格"，skill 管"怎么提取"。
> 所有资产的契约（Zod schema）集中在 `lib/contracts.ts`——它是唯一权威，本文只是导读。
> 加完任何条目后，先跑一键校验再跑守门测试：
>
> ```bash
> pnpm validate:library        # 一键全库校验（等价 npx tsx scripts/validate-library.ts）
> npx vitest run tests/lib     # 聚合守门测试
> ```

四类资产库总览：

| 库 | 契约 schema | 聚合入口（barrel） | 条目形态 | 校验命令 |
|---|---|---|---|---|
| 风格库 | `StylePresetSchema` | `lib/library/style-seeds.ts` → `BUILTIN_STYLES` | 代码内种子 | `pnpm validate:library --lib styles` |
| 运动库 | `MotionPresetSchema` | `lib/library/motion-seeds.ts` → `BUILTIN_MOTION_PRESETS` + 挂靠包 | 代码内种子 | `pnpm validate:library --lib motion` |
| SFX 库 | `SfxCue['type']` 九类声型 | `lib/library/sfx-map.ts`（映射）+ `lib/sfx-library-store.ts`（运行时资产） | 映射规则 + 音频文件 | `pnpm validate:library --lib sfx` |
| 模板库 | `lib/template-contracts.ts`（建设中） | 待定 | 待定 | 校验器暂只探测存在性 |

> 注：直接跑 `npx tsx scripts/validate-library.ts --lib styles` 亦可，二者等价（pnpm 会把 `--lib` 参数透传给脚本）。

---

## 一、风格库（StylePreset）

### 1.1 目录结构

```
lib/
├── contracts.ts                     # StylePresetSchema（权威契约，只读勿改）
└── library/
    ├── style-seeds.ts               # barrel：核心 10 个内联 + 聚合全部模块 → BUILTIN_STYLES
    └── styles/                      # 主题模块，每文件一个批次
        ├── channels.ts              # ch- 科普频道基因
        ├── studio-trends.ts         # st- 工作室风潮
        ├── design-movements.ts      # ds- 设计运动
        ├── ...                      #（共 25 个模块，见 barrel 的 import 列表）
        └── chinese-aesthetics.ts    # zh- 中式美学
tests/lib/
    ├── style-seeds-all.test.ts      # 全库守门：总数、id 唯一、kebab-case、design 字数
    ├── style-seeds-<模块>.test.ts   # 各模块深度断言（每个模块配一个）
    └── style-v3.test.ts             # V3 字段槽位与"半填"检查
```

### 1.2 id 前缀与命名表

id 一律 kebab-case（`/^[a-z0-9]+(-[a-z0-9]+)*$/`），前缀即模块归属：

| 前缀 | 模块文件 | 主题 | | 前缀 | 模块文件 | 主题 |
|---|---|---|---|---|---|---|
| `ch-` | channels.ts | 科普频道基因 | | `xa-` | contemporary-artists.ts | 当代艺术家 |
| `st-` | studio-trends.ts | 工作室风潮 | | `web-` | web-aesthetics.ts | 网页美学 |
| `ds-` | design-movements.ts | 设计运动 | | `ai-` | ai-native.ts | AI 原生美学 |
| `pm-` | print-craft-science.ts | 印刷工艺科学 | | `fa-` | fine-art-classics.ts | 美术经典 |
| `il-` | illustrators.ts | 插画师风格 | | `net-` | net-aesthetics.ts | 网络美学 |
| `cn-` | cinema-photo.ts | 电影摄影 | | `sf-` | scifi-visions.ts | 科幻视界 |
| `gd-` | games-digital.ts | 游戏数字 | | `mus-` | music-subculture.ts | 音乐亚文化 |
| `wc-` | world-nature.ts | 世界自然 | | `ar-` | architecture-space.ts | 建筑空间 |
| `ed-` | data-editorial.ts | 数据编辑部 | | `ph-` | photography-extended.ts | 摄影扩展 |
| `swiss-` | swiss-modernist.ts | 瑞士现代主义 | | `zh-` | chinese-aesthetics.ts | 中式美学 |
| `mood-` | emotion-palette.ts | 情绪色板 | | `dg-` | digital-aesthetics.ts | 数字美学 |
| `iw-` | illustration-world.ts | 插画世界 | | （无前缀） | barrel 内联 / japanese-aesthetics.ts | 核心 10 / 日式 10 |

新开主题批次时：新建 `lib/library/styles/<主题>.ts`，选一个不与上表冲突的短前缀，并在模块头注释里写明来源调研报告。

### 1.3 新增步骤（以给 channels.ts 加一条为例）

**第 1 步**：在模块数组里追加种子。模块导出的是 `Array<z.input<typeof StylePresetSchema>>`，可省略带默认值的字段：

```ts
// lib/library/styles/channels.ts
export const CHANNEL_STYLE_SEEDS: Array<z.input<typeof StylePresetSchema>> = [
  // ……既有条目……
  {
    id: 'ch-my-new-style',            // 前缀对齐本模块，kebab-case，全库唯一
    name: '我的新风格',                // 中文名全库唯一
    nameEn: 'My New Style',
    category: '频道基因',
    description: '一句话说清画面气质与辨识点。',
    suitableFor: '适合哪类科普选题',
    palette: {
      bg: '#16213E',                   // 全部 hex；accent 数组 1-2 个
      primary: '#F7F7FF',
      secondary: '#2EC4B6',
      accent: ['#FF9F1C'],
    },
    fonts: { display: '思源黑体 Medium', body: '思源黑体' },
    mood: ['明快', '亲切'],
    forbidden: ['绝不出现纯黑背景', '绝不出现描边线条'],   // 质量红线：非空且具体
    motionDefaults: {
      energy: 'medium',
      easePersona: '缓动人格描述',
      entranceStyle: '引用真实运动预设 id，如 ent-pop-scale',
      transitionStyle: '如 trn-zoom-through',
      notes: '节奏纪律备注',
    },
    mediumClaim: 'flat vector illustration ...',   // 媒介声明（英文）
    promptKit: {
      styleSuffix: '60-90 词逐字锁定区，英文，只用流派/媒介/工艺词',
      negativePrompt: 'no photorealism, no text, no watermark, ...',
      paletteLine: 'Palette: navy #16213E, ...',
      bannedWords: ['photorealistic', 'glossy'],
    },
    design: `# 视觉规范：我的新风格\n\n（≥800 字符的 DESIGN.md 十二章模板：风格定位/色彩系统/字体/构图/图形材质/提示词修饰段/禁止项……参考同模块任意一条）`,
    builtIn: true,
  },
]
```

**第 2 步**（仅新建模块时）：在 `lib/library/style-seeds.ts` barrel 顶部 import、在 `BUILTIN_STYLES` 数组里 spread。既有模块加条目跳过此步。

**第 3 步**：更新守门测试的计数。`tests/lib/style-seeds-all.test.ts` 的 `MODULE_COUNTS` 里该前缀的期望数量 +1；本模块的深度测试 `style-seeds-<模块>.test.ts` 如有 id 清单/计数断言，同步更新。

**第 4 步**：校验（见 1.5）。

### 1.4 质量红线（守门测试反推）

| 红线 | 出处 |
|---|---|
| id kebab-case、全库唯一；中文名全库唯一 | style-seeds-all.test.ts |
| `design` ≥800 字符，含「字幕安全区」「禁止项」章节（缺了 barrel 会自动补附录，但自己写全更好） | style-seeds-all + barrel 的 `withDesignEssentials` |
| `palette.bg/primary` 为 `#` 开头 hex；`accent` 1-2 个 | style-seeds-all + schema |
| `forbidden` 非空且写具体禁令（不是"保持风格统一"这类空话） | 各模块深度测试 |
| `promptKit.styleSuffix` 为逐字锁定区：英文、只用流派/媒介/工艺词，不出现在世艺术家/频道名/工作室名 | 模块头注释约定 + style-audit |
| `motionDefaults` 引用的运动预设 id 必须真实存在于运动库 | 模块约定 |
| **V3 字段要么不填、要么成套填**：填了 `firstImpression` 就必须有非空 `feelLexicon`；未迁移的条目 `referenceAnchors` 保持 `[]`、`consistencyRecipe` 保持 `''`（"半填"会被 style-v3.test.ts 拦下） | style-v3.test.ts |
| V3 成套填写时：`referenceAnchors` 的 `primary` 恰好 1 个、不含 `legality: 'avoid'`；`negativeDiscipline` 每条有 `insteadSay`、hard ≤6 条 | style-v3.test.ts（核心 10 口径） |

**常见错误**：
- barrel 是 `StylePresetSchema.parse` 聚合——任何一条 schema 不合规，**整个风格库 import 直接抛错**，全部风格测试一起红。先 `pnpm validate:library --lib styles` 定位那一条。
- accent 塞 3 个色（schema 上限 2）；palette 用 `rgb()`（要 hex）。
- 忘更新 `MODULE_COUNTS` → style-seeds-all 的总数断言失败（这是故意的：计数表逼你声明意图）。
- `styleSuffix` 里写了在世艺术家名（法务红线，改用工艺/流派词）。

### 1.5 加完怎么验证

```bash
pnpm validate:library --lib styles                       # schema/唯一性/红线/V3 覆盖率
npx vitest run tests/lib/style-seeds-all.test.ts tests/lib/style-v3.test.ts tests/lib/style-seeds-<模块>.test.ts
npx tsc --noEmit                                            # 类型检查
```

---

## 二、运动库（MotionPreset）

### 2.1 目录结构

```
lib/
├── contracts.ts                     # MotionPresetSchema + MotionCategorySchema 九类枚举（只读勿改）
└── library/
    ├── motion-seeds.ts              # barrel：BUILTIN_MOTION_PRESETS（内联+扩展包）、PHYSICS_MOTION_PRESETS、re-export SHOTCRAFT
    ├── motion-audit.ts              # CATEGORY_ID_PREFIX 前缀权威表 + auditMotionPresets 审计
    └── motion/
        ├── transition-grammar.ts    # 扩展包（并入 BUILTIN，builtIn: true）
        ├── physical-weight.ts       # 同上
        ├── rhythm-musical.ts        # 同上
        ├── gaze-guidance.ts         # 同上
        ├── data-perception.ts       # 同上
        └── shotcraft-moves.ts       # 挂靠包（独立导出，builtIn: false）
tests/lib/
    ├── motion-audit.test.ts / motion-expansion.test.ts / motion-feel.test.ts / shotcraft-moves.test.ts
    └── seam-and-sfx.test.ts         # 守门："全部内置预设均有音效映射规则"
```

### 2.2 id 前缀表（两种身份）

**内置九类**（`builtIn: true`，前缀必须与 category 严格对应，权威表 `motion-audit.ts` 的 `CATEGORY_ID_PREFIX`）：

| category | 前缀 | | category | 前缀 | | category | 前缀 |
|---|---|---|---|---|---|---|---|
| entrance | `ent-` | | transition | `trn-` | | ambient | `amb-` |
| exit | `ext-` | | camera | `cam-` | | data | `dat-` |
| emphasis | `emp-` | | choreography | `cho-` | | text | `txt-` |

**升格扩展包**（`builtIn: true`，前缀登记在 `motion-audit.ts` 的 `EXTENSION_ID_PREFIXES` 前缀族审计表）：`sc-`（shotcraft 移植 14 式，横跨 6 类）、`phy-`（物理演示 8 式）。已并入 `BUILTIN_MOTION_PRESETS` 主表，category 挂枚举内最近语义，且每条在 `sfx-map.ts` 有音效映射（内置 100% 命中是守门测试）。

**挂靠包**（`builtIn: false`，不并入主表）：`cus-`（用户自定义包 `motion/custom-moves.ts`，motion-extract skill 的写入目标）。挂靠包的 category 同样挂最近语义，**必须 `builtIn: false`**——否则击穿"内置前缀审计"与"全部内置预设均有音效映射"两道守门（升格需同时登记 `EXTENSION_ID_PREFIXES` 并补音效映射，参照 sc-/phy- 升格先例）。

### 2.3 新增步骤

**情形 A：给内置九类加一条**（如新入场动效）

1. 决定落点：语义属于哪个扩展包就写进 `lib/library/motion/<包>.ts`；通用条目直接写进 barrel 的 `BUILTIN_MOTION_PRESETS` 内联区对应类别段。
2. 先全库搜重：`grep` 新 id 与近义预设，确认与既有条目差异化（模块头有"差异化声明"惯例，写清与最近亲戚的分工）。
3. 写条目：

```ts
{
  id: 'ent-my-move',                 // 前缀=类别前缀
  name: '我的入场',
  nameEn: 'My Entrance',
  category: 'entrance',
  intent: '为什么存在：解决什么叙事问题、适合什么语境（答不出就不该建）。',
  energy: 'medium',                  // calm | medium | high
  durationMs: { min: 200, max: 400, recommended: 300 },   // 必须 min≤recommended≤max
  easing: 'power3.out',              // 弹性纪律：back 系数 ≤1.4（dat- 语境 ≤1.2）；elastic 仅 elastic.out(1, 0.3)；bounce 全禁
  params: '参数域与推荐值（像素/百分比/时序），写"域"不是写死一个数',
  applicableTo: ['正文', '图标'],    // 至少 1 个
  narrationSync: '与旁白的对齐建议（提前多少 ms、锚在哪个音节）',
  forbidden: ['至少一条反模式，写具体（如"匀速滑入"）'],
  promptFragment: 'english fragment for image/video generators',
  gsapHint: 'gsap.from(el, { x: 60, opacity: 0, duration: 0.3, ease: "power3.out" })',
  builtIn: true,
  // 可选知识字段（配方卡工程五件套，能填尽量填）：
  // tuningNotes / knownPitfalls / soundHint / audienceFeeling / holdRestMs
}
```

4. **检查音效映射**：`lib/library/sfx-map.ts` 的 `SFX_RULES` 必须能按前缀命中新 id（守门测试要求内置预设 100% 命中）。已有前缀族（如 `ent-slide`、`ent-pop`）通常已覆盖；新开前缀族（如 `ent-glitch-`）要同时在 SFX_RULES 加一条映射规则（模式见 2.4 表下注）。
5. 更新相关测试计数/清单（哪个测试守哪个包，见各测试文件头注释）。

**情形 B：给用户自定义包加一条**（`cus-` 前缀）

1. 写进 `lib/library/motion/custom-moves.ts` 的 `CUSTOM_MOTION_PRESETS`（motion-extract skill 的标准写入目标，格式见该文件头注释与示例块），全部 `builtIn: false`，category 挂最近语义。
2. 写完必跑 `npx tsx scripts/validate-motion.ts`（12 条规则逐条 pass/fail）+ `pnpm validate:library`。
3. barrel 已接好 re-export，无需再动 `motion-seeds.ts`。

**情形 C：新建挂靠包或升格**（新前缀族，如未来的 `xyz-`）

1. 新建 `lib/library/motion/<包名>.ts` 导出预设数组，全部 `builtIn: false`；在 barrel `motion-seeds.ts` 里 re-export（参照 `CUSTOM_MOTION_PRESETS` 的写法——**不要**并入 `BUILTIN_MOTION_PRESETS`）。
2. 写包级守门测试（参照 `tests/lib/custom-moves.test.ts`）。
3. 一键校验器会自动发现 barrel 新导出的预设数组并纳入全局 id 唯一/前缀/时长检查。
4. 若要升格为内置：`EXTENSION_ID_PREFIXES`（motion-audit.ts）登记前缀族→sfx-map 逐条补映射→builtIn 翻 true 并入主表→适配计数断言，完整先例见 `docs/research/2026-07-20-预设升格报告.md`。

### 2.4 质量红线（守门测试反推）

| 红线 | 出处 |
|---|---|
| `durationMs` 三值序 min≤recommended≤max；主动画 ≤600ms（ambient 周期循环豁免） | motion-audit + motion-expansion |
| `intent`/`promptFragment`/`gsapHint`/`applicableTo`/`narrationSync` 非空（审计六要素） | motion-audit.ts |
| `forbidden` 非空——没有反模式的预设等于没写完 | motion-expansion |
| 内置 id 前缀=类别前缀；挂靠包 `builtIn: false` 且不占用九类前缀 | motion-audit + validate-library |
| id 全库唯一（内置+全部挂靠包合并视角）；**已有 id 一律勿改**（渲染管线按 id 映射） | motion-expansion + barrel 头注释 |
| 弹性纪律：back ≤1.4（dat- ≤1.2）、elastic 仅 `elastic.out(1, 0.3)`、bounce 全禁（easing 与 gsapHint 双通道扫描） | motion-feel / motion-expansion |
| 内置预设 100% 命中 sfx-map 映射规则 | seam-and-sfx.test.ts |
| 每类别最少条数：≥3，data/text ≥4（删条目时留意） | motion-audit.ts `auditMotionCoverage` |

**常见错误**：
- 挂靠包条目误标 `builtIn: true` → 前缀审计立刻红。
- 新前缀族忘加 SFX_RULES → seam-and-sfx 的"全部内置预设都有映射规则"红。
- gsapHint 里随手写了 `back.out(1.7)`（GSAP 默认值！）→ 弹性纪律红，改 ≤1.4。
- 抄近亲条目改数值但忘改 id → id 重复。

### 2.5 加完怎么验证

```bash
pnpm validate:library --lib motion
npx vitest run tests/lib/motion-audit.test.ts tests/lib/motion-expansion.test.ts tests/lib/motion-feel.test.ts tests/lib/seam-and-sfx.test.ts
npx tsc --noEmit
```

---

## 三、SFX 库（映射规则 + 运行时资产）

SFX 库分两半：**代码内映射**（事件 → 声型建议，`lib/library/sfx-map.ts`）与**运行时音频资产**（`.storyboard-data/sfx-library/`，经 UI/API 上传，不改代码）。

### 3.1 目录结构

```
lib/
├── sfx-library-store.ts             # 运行时资产库：SFX_EVENT_TYPES 九类声型、MIME 白名单、index.json 读写
└── library/
    └── sfx-map.ts                   # SFX_RULES 前缀映射表 + SFX_TYPE_SEARCH_KEYWORDS + SOUND_PHRASES 声型库
.storyboard-data/
└── sfx-library/                     # 音频文件 + index.json（运行时生成，勿手编）
tests/lib/
    ├── seam-and-sfx.test.ts         # 映射覆盖与语义抽查
    └── sfx-library-store.test.ts    # 运行时库读写
```

### 3.2 命名与声型表

九类声型（`SfxCue['type']`，权威在 `contracts.ts`，运行时枚举在 `sfx-library-store.ts` 的 `SFX_EVENT_TYPES`，两处有编译期对齐检查）：

`whoosh` 呼啸 / `pop` 弹出 / `tick` 滴答 / `impact` 重击 / `riser` 上扬 / `ding` 提示 / `rumble` 低鸣 / `shimmer` 微光 / `custom` 按语义检索

映射规则以**运动预设 id 前缀**为键（如 `ent-pop`、`trn-whip`），`matchSfxRule` 最长前缀优先。

### 3.3 新增步骤

**情形 A：给新运动前缀族加映射规则**（最常见，随运动库扩充联动）

在 `lib/library/sfx-map.ts` 的 `SFX_RULES` 数组加一条（更具体的前缀放前面；扩展包规则放各 motion 模块导出的 `*_SFX_RULES` 里再 spread 进来）：

```ts
{
  prefix: 'ent-glitch',              // 唯一，勿与既有 prefix 重复（重复会被遮蔽）
  sfxType: 'custom',                 // 九类声型之一
  anchor: '视觉锚点事件描述（决定 atMs 语义），如"故障闪烁首帧"',
  durationHint: '80-200ms',
  peakOffsetHint: '0~+20ms（音频只许滞后不许提前，提前 >1 帧会被察觉）',
  energy: 1,                         // 0=静默建议 1=轻 2=中 3=重
  gainDb: -16,                       // 相对旁白，[-40, 0]
  searchKeywords: 'glitch static digital error',   // 素材站英文检索词
  note: '防机枪感招法等备注',
}
```

克制原则：装饰性/常驻层动效给 `energy: 0`（生成提示单时跳过）；同族密集出现只配首个。

**情形 B：新增声型**（罕见，需动 contracts，先确认有权限）：`contracts.ts` 的 `SfxCue.type` 枚举 + `sfx-library-store.ts` 的 `SFX_EVENT_TYPES`（有编译期对齐检查，漏一处直接类型报错）+ `sfx-map.ts` 的 `SFX_TYPE_SEARCH_KEYWORDS` 加中英文检索词。

**情形 C：往运行时资产库加音频**：走 UI（资产页）或 API 上传，tag 从九类声型里选。仅支持常见音频 MIME、单文件 ≤50MB。不要手编 `.storyboard-data/sfx-library/index.json`。

### 3.4 质量红线（守门测试反推）

| 红线 | 出处 |
|---|---|
| 九类声型在 `SFX_TYPE_SEARCH_KEYWORDS` 全覆盖，且每类含中文检索词（剪辑师中英混搜） | seam-and-sfx.test.ts |
| 全部内置运动预设命中至少一条映射规则 | seam-and-sfx.test.ts |
| `prefix` 全表唯一；`gainDb` ∈ [-40, 0]；`energy` ∈ {0,1,2,3} | validate-library |
| peak 时机：音频相对视觉事件只许滞后（0~+30ms 量级）不许提前 | 各规则字段惯例 |

### 3.5 加完怎么验证

```bash
pnpm validate:library --lib sfx
npx vitest run tests/lib/seam-and-sfx.test.ts tests/lib/sfx-library-store.test.ts
```

---

## 四、模板库（建设中）

模板库契约 `lib/template-contracts.ts` 由并行任务建设中，本指南待其落地后补全。当前约定：

- 一键校验器已预留探测：模板契约文件存在时会在报告中提示，校验规则待契约稳定后接入。
- 新增模板类资产前，先确认 `lib/template-contracts.ts` 是否已存在、schema 长什么样；不存在时不要自行发明契约。

---

## 五、一键校验器（scripts/validate-library.ts）

```bash
pnpm validate:library                # 全库：风格 + 运动 + SFX + 模板探测
pnpm validate:library --lib styles    # 单库：styles | motion | sfx
```

- 输出按库分组的 `[PASS]/[FAIL]` 检查行、`[INFO]` 统计行（V3 覆盖率、分包计数、类别分布），末尾是总计数徽章行；任何 FAIL 时 exit 1（CI 可直接用）。
- 校验逻辑是可导入的纯函数（`validateStyles` / `validateMotionPacks` / `validateSfxMap`），测试在 `tests/lib/validate-library.test.ts`。
- 对并行开发宽容：可选挂靠模块（如 `motion/custom-moves.ts`）不存在时跳过并提示；某库 barrel 加载失败只 FAIL 该库，不阻塞其他库校验。
