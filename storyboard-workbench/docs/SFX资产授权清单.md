# SFX 资产授权清单（video-shotcraft 迁移批次）

> 迁移日期：2026-07-20｜来源：`05video-shotcraft参考/assets/audio/`（经成片验收的实测好用资产）
> 授权依据：参考仓库 `ATTRIBUTION.md`（下载时当场记录）｜入库工具：`scripts/seed-shotcraft-sfx.ts`
> 每条的授权文本已同步写入音效库条目的 `license` 字段（`.storyboard-data/sfx-library/index.json`），来源 URL 写入 `sourceUrl` 字段。

## 授权合规总结

本批次共 **45 条**（SFX 40 + BGM 5），授权状况分三档：

1. **绿灯（31 条）**：Mixkit Sound Effects Free License / Mixkit Stock Music Free License，**免费商用、免署名**，逐条有下载 URL 可回溯。禁止事项仅为「原样转售素材本身」，用在成片里完全没问题。
2. **黄灯（12 条）**：首批批量下载的 Mixkit 素材（`whoosh-big`、`impact-cine`、`riser-cine`、`bgm-tech-house` 等），metadata 已被抹掉、**无逐文件 URL**。授权本身仍是 Mixkit License（免署名商用），但商用发布前建议逐个回 Mixkit 站内确认（参考仓库原文要求）。
3. **红灯（2 条）**：`pop.mp3`、`typewriter.mp3` **来源待考**，ATTRIBUTION.md 明确标注「商用前须确认」。内部制作/预览可用；**对外商用发布前必须先查明来源或用绿灯替代品换掉**（pop 可用 Mixkit 站内搜 "pop"，typewriter 可用绿灯的 `keyboard.mp3` 截段替代）。

结论：**内部使用全部可用；对外商用前处理 2 条红灯、复核 12 条黄灯即可。** 全批次均无署名要求。

## SFX 逐条记录（40 条）

来源列的「Mixkit（首批）」= 批量下载无逐文件 URL 的黄灯档。

| 文件名（入库名） | 用途标签 | 来源 | 授权 | 署名要求 |
|---|---|---|---|---|
| air-zoom-vacuum | whoosh | [Mixkit #2608](https://assets.mixkit.co/active_storage/sfx/2608/2608-preview.mp3) | Mixkit SFX Free License | 无 |
| sweep-fast-small | whoosh | [Mixkit #166](https://assets.mixkit.co/active_storage/sfx/166/166-preview.mp3) | Mixkit SFX Free License | 无 |
| sweep-metal-quick | whoosh | [Mixkit #2639](https://assets.mixkit.co/active_storage/sfx/2639/2639-preview.mp3) | Mixkit SFX Free License | 无 |
| sweep-scifi-fast | whoosh | [Mixkit #3114](https://assets.mixkit.co/active_storage/sfx/3114/3114-preview.mp3) | Mixkit SFX Free License | 无 |
| swoosh-quick | whoosh | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| transition-snap | whoosh, tick | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| transition-soft | whoosh | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| whoosh-big | whoosh | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| whoosh-fast | whoosh | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| bass-hit-futuristic | impact, rumble | [Mixkit #2303](https://assets.mixkit.co/active_storage/sfx/2303/2303-preview.mp3) | Mixkit SFX Free License | 无 |
| bass-hit-short | impact, rumble | [Mixkit #2299](https://assets.mixkit.co/active_storage/sfx/2299/2299-preview.mp3) | Mixkit SFX Free License | 无 |
| drum-hit-trailer | impact | [Mixkit #546](https://assets.mixkit.co/active_storage/sfx/546/546-preview.mp3) | Mixkit SFX Free License | 无 |
| drum-impact-subtle | impact, rumble | [Mixkit #549](https://assets.mixkit.co/active_storage/sfx/549/549-preview.mp3) | Mixkit SFX Free License | 无 |
| impact-cine | impact | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| impact-deep-whoosh | impact, whoosh | [Mixkit #1143](https://assets.mixkit.co/active_storage/sfx/1143/1143-preview.mp3) | Mixkit SFX Free License | 无 |
| impact-epic-trailer | impact | [Mixkit #2908](https://assets.mixkit.co/active_storage/sfx/2908/2908-preview.mp3) | Mixkit SFX Free License | 无 |
| impact-movie-intro | impact | [Mixkit #2902](https://assets.mixkit.co/active_storage/sfx/2902/2902-preview.mp3) | Mixkit SFX Free License | 无 |
| impact-transition | impact, whoosh | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| impact-zoom-quick | impact, whoosh | [Mixkit #772](https://assets.mixkit.co/active_storage/sfx/772/772-preview.mp3) | Mixkit SFX Free License | 无 |
| sub-bass-knock | rumble, impact | [Mixkit #2300](https://assets.mixkit.co/active_storage/sfx/2300/2300-preview.mp3) | Mixkit SFX Free License | 无 |
| drum-roll-tension | riser | [Mixkit #577](https://assets.mixkit.co/active_storage/sfx/577/577-preview.mp3) | Mixkit SFX Free License | 无 |
| reverse-impact | riser, impact | [Mixkit #784](https://assets.mixkit.co/active_storage/sfx/784/784-preview.mp3) | Mixkit SFX Free License | 无 |
| riser-cine | riser | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| riser-drama | riser | [Mixkit #632](https://assets.mixkit.co/active_storage/sfx/632/632-preview.mp3) | Mixkit SFX Free License | 无 |
| riser-synth | riser | [Mixkit #645](https://assets.mixkit.co/active_storage/sfx/645/645-preview.mp3) | Mixkit SFX Free License | 无 |
| riser-tech-choir | riser | [Mixkit #794](https://assets.mixkit.co/active_storage/sfx/794/794-preview.mp3) | Mixkit SFX Free License | 无 |
| riser-trailer | riser | [Mixkit #790](https://assets.mixkit.co/active_storage/sfx/790/790-preview.mp3) | Mixkit SFX Free License | 无 |
| bass-transition-pulse | rumble, riser | [Mixkit #2295](https://assets.mixkit.co/active_storage/sfx/2295/2295-preview.mp3) | Mixkit SFX Free License | 无 |
| shimmer-sparkle-sweep | shimmer, whoosh | [Mixkit #2633](https://assets.mixkit.co/active_storage/sfx/2633/2633-preview.mp3) | Mixkit SFX Free License | 无 |
| sparkle | shimmer | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| camera-shutter-hard | tick, impact | [Mixkit #1430](https://assets.mixkit.co/active_storage/sfx/1430/1430-preview.mp3) | Mixkit SFX Free License | 无 |
| click-camera | tick | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| keyboard | tick | Mixkit（首批） | Mixkit License（商用前建议回查） | 无 |
| **pop** | pop | **来源待考** | **商用前须确认** | 未知 |
| tick-percussion | tick | [Mixkit #1047](https://assets.mixkit.co/active_storage/sfx/1047/1047-preview.mp3) | Mixkit SFX Free License | 无 |
| **typewriter** | tick | **来源待考** | **商用前须确认** | 未知 |
| heartbeat-single | rumble | [Mixkit #490](https://assets.mixkit.co/active_storage/sfx/490/490-preview.mp3) | Mixkit SFX Free License | 无 |
| glitch-electric-small | custom | [Mixkit #2595](https://assets.mixkit.co/active_storage/sfx/2595/2595-preview.mp3) | Mixkit SFX Free License | 无 |
| glitch-static | custom | [Mixkit #1457](https://assets.mixkit.co/active_storage/sfx/1457/1457-preview.mp3) | Mixkit SFX Free License | 无 |
| glitch-text-intro | custom | [Mixkit #2950](https://assets.mixkit.co/active_storage/sfx/2950/2950-preview.mp3) | Mixkit SFX Free License | 无 |

## BGM 逐条记录（5 条）

BPM 为参考仓库 librosa 实测（beat grid 最小二乘拟合法，见 `05video-shotcraft参考/references/music-beat-sync.md`）。入库名带 BPM 后缀方便检索时直接看到节奏信息。

| 入库名 | 原曲名/艺术家 | 风格 | BPM | 来源 | 授权 | 署名要求 |
|---|---|---|---|---|---|---|
| bgm-tech-house-124bpm | （首批沿用，无法逐曲反查） | Tech House | ~124 | Mixkit（首批） | Mixkit Music License（商用前复核） | 无 |
| bgm-cat-walk-129bpm | Cat Walk / Arulo | House | ~129 | [Mixkit #371](https://assets.mixkit.co/music/371/371.mp3) | Mixkit Stock Music Free License | 无 |
| bgm-g-eazy-nba-type-86bpm | G Eazy NBA type / Arulo | Hip Hop | ~86 | [Mixkit #403](https://assets.mixkit.co/music/403/403.mp3) | Mixkit Stock Music Free License | 无 |
| bgm-house-vibez-123bpm | House Vibez / Lily J | House | ~123 | [Mixkit #745](https://assets.mixkit.co/music/745/745.mp3) | Mixkit Stock Music Free License | 无 |
| bgm-tonight-hiphop-103bpm | Tonight / Michael Ramir C. | Hip Hop | ~103 | [Mixkit #841](https://assets.mixkit.co/music/841/841.mp3) | Mixkit Stock Music Free License | 无 |

## 存储与追溯说明

- 音效库条目已带 `license`（授权名称 + 来源标记「迁自 video-shotcraft」）与 `sourceUrl`（有逐文件 URL 的 31 条）字段，UI 与 API 可直接读取。
- BGM 因音效库 tag 枚举（`SFX_EVENT_TYPES`）没有 `bgm` 值，统一打 `custom` 标签，靠 `bgm-` 名字前缀区分与检索。
- 重复文件说明：参考仓库有 4 对内容完全相同（MD5 一致）的别名文件——`impact-cine`==`impact-deep-whoosh`、`impact-transition`==`impact-epic-trailer`、`transition-soft`==`air-zoom-vacuum`、`swoosh-quick`==`sweep-fast-small`。两个名字的检索语义各有价值且体积小，均保留双份入库。
- 后续新素材入库请沿用本表格式追加记录，并在上传时填 `license`/`sourceUrl` 字段（`scripts/import-sfx.mjs` 的 `--source`/`--license` 选项）。
