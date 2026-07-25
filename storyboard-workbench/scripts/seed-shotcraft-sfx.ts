/**
 * shotcraft SFX 资产迁移脚本：把 05video-shotcraft参考/assets/audio/ 里经过成片验收的
 * 46 个音频（41 个 SFX + 5 首 BGM）批量迁入全局音效库（.storyboard-data/sfx-library/）。
 *
 * 用法（在 04动画分镜台复刻 目录下运行）：
 *   npx tsx scripts/seed-shotcraft-sfx.ts            # 迁移入库 + 自动验证
 *   npx tsx scripts/seed-shotcraft-sfx.ts --dry-run  # 只打印将迁移什么，不写库
 *
 * 设计要点：
 * - 直接调 lib/sfx-library-store.ts 的 addSfx/listSfx（不走 HTTP，无需 dev server）
 * - 幂等：按入库名（name）匹配已有条目，重复运行自动跳过已存在的
 * - 授权：license/sourceUrl 逐条从参考仓库 ATTRIBUTION.md 提取，并统一带
 *   「迁自 video-shotcraft」来源标记。store 若尚未支持这两个可选字段，
 *   多余属性会被静默忽略（不报错），授权信息仍以 docs/SFX资产授权清单.md 为准；
 *   脚本运行完会检测返回条目并如实报告字段是否已生效
 * - BGM：tags 枚举（SFX_EVENT_TYPES）没有 bgm 值，用 custom 标签 + 名字带
 *   bgm- 前缀与实测 BPM（来自 ATTRIBUTION.md 的 librosa 实测值）承载检索语义
 * - 时长：优先现场 ffprobe 实测；机器没有 ffprobe 时退回本次盘点的实测兜底值
 */
import { execFile } from 'node:child_process'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { addSfx, listSfx, readSfxAudio, type SfxEventType } from '@/lib/sfx-library-store'

const execFileAsync = promisify(execFile)

// ── 参考仓库音频根目录：以本脚本位置定位，不依赖运行时 cwd ──
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url))
const SHOTCRAFT_AUDIO_ROOT = path.resolve(SCRIPT_DIR, '..', '..', '05video-shotcraft参考', 'assets', 'audio')

// ── 授权文案（从 ATTRIBUTION.md 提取；统一带来源标记，兼作 source: 'video-shotcraft'）──
const FROM = '迁自 video-shotcraft'
const LICENSE_MIXKIT_SFX_BATCH1 = `Mixkit License（免费商用免署名；首批批量下载无逐文件 URL，商用前建议回查）｜${FROM}`
const LICENSE_MIXKIT_SFX = `Mixkit Sound Effects Free License（免署名可商用）｜${FROM}`
const LICENSE_MIXKIT_MUSIC = `Mixkit Stock Music Free License（免署名可商用）｜${FROM}`
const LICENSE_MIXKIT_MUSIC_UNVERIFIED = `Mixkit Stock Music Free License（首批沿用无法逐曲反查，商用前复核）｜${FROM}`
const LICENSE_UNKNOWN = `来源待考（ATTRIBUTION.md 标注：商用前须确认）｜${FROM}`

type SeedItem = {
  /** 相对参考仓库 assets/audio/ 的文件路径 */
  file: string
  /** 入库名（幂等键；名字关键词兜底检索也靠它） */
  name: string
  /** 声型标签（必须是 SFX_EVENT_TYPES 枚举值） */
  tags: SfxEventType[]
  /** 本次盘点 ffprobe 实测时长兜底值（毫秒） */
  durationMsFallback: number
  /** 授权说明（含来源标记） */
  license: string
  /** 素材来源页/直链 URL（首批批量下载与待考条目无） */
  sourceUrl?: string
}

/**
 * 迁移映射表：文件 → 入库名 → 声型标签。
 * 标签按文件名 + Mixkit 原名语义推断（适用节拍事件的完整映射见迁移报告文档）。
 * 注意四对 MD5 相同的别名文件（impact-cine==impact-deep-whoosh 等）有意保留双份入库：
 * 两个名字各自的检索语义都有价值，文件体积小，去重收益低。
 */
const SEED_ITEMS: SeedItem[] = [
  // ── SFX：whoosh / sweep 类（运镜、入退场、转场的空气摩擦声）──
  { file: 'air-zoom-vacuum.mp3', name: 'air-zoom-vacuum', tags: ['whoosh'], durationMsFallback: 1310, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2608/2608-preview.mp3' },
  { file: 'sweep-fast-small.mp3', name: 'sweep-fast-small', tags: ['whoosh'], durationMsFallback: 810, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/166/166-preview.mp3' },
  { file: 'sweep-metal-quick.mp3', name: 'sweep-metal-quick', tags: ['whoosh'], durationMsFallback: 1750, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2639/2639-preview.mp3' },
  { file: 'sweep-scifi-fast.mp3', name: 'sweep-scifi-fast', tags: ['whoosh'], durationMsFallback: 1250, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/3114/3114-preview.mp3' },
  { file: 'swoosh-quick.mp3', name: 'swoosh-quick', tags: ['whoosh'], durationMsFallback: 810, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'transition-snap.mp3', name: 'transition-snap', tags: ['whoosh', 'tick'], durationMsFallback: 600, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'transition-soft.mp3', name: 'transition-soft', tags: ['whoosh'], durationMsFallback: 1310, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'whoosh-big.mp3', name: 'whoosh-big', tags: ['whoosh'], durationMsFallback: 2350, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'whoosh-fast.mp3', name: 'whoosh-fast', tags: ['whoosh'], durationMsFallback: 1800, license: LICENSE_MIXKIT_SFX_BATCH1 },

  // ── SFX：impact 类（重音落点、章节 stamp、闪切）──
  { file: 'bass-hit-futuristic.mp3', name: 'bass-hit-futuristic', tags: ['impact', 'rumble'], durationMsFallback: 2800, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2303/2303-preview.mp3' },
  { file: 'bass-hit-short.mp3', name: 'bass-hit-short', tags: ['impact', 'rumble'], durationMsFallback: 1150, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2299/2299-preview.mp3' },
  { file: 'drum-hit-trailer.mp3', name: 'drum-hit-trailer', tags: ['impact'], durationMsFallback: 5670, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/546/546-preview.mp3' },
  { file: 'drum-impact-subtle.mp3', name: 'drum-impact-subtle', tags: ['impact', 'rumble'], durationMsFallback: 4550, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/549/549-preview.mp3' },
  { file: 'impact-cine.mp3', name: 'impact-cine', tags: ['impact'], durationMsFallback: 4100, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'impact-deep-whoosh.mp3', name: 'impact-deep-whoosh', tags: ['impact', 'whoosh'], durationMsFallback: 4100, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/1143/1143-preview.mp3' },
  { file: 'impact-epic-trailer.mp3', name: 'impact-epic-trailer', tags: ['impact'], durationMsFallback: 4910, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2908/2908-preview.mp3' },
  { file: 'impact-movie-intro.mp3', name: 'impact-movie-intro', tags: ['impact'], durationMsFallback: 6030, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2902/2902-preview.mp3' },
  { file: 'impact-transition.mp3', name: 'impact-transition', tags: ['impact', 'whoosh'], durationMsFallback: 4910, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'impact-zoom-quick.mp3', name: 'impact-zoom-quick', tags: ['impact', 'whoosh'], durationMsFallback: 1250, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/772/772-preview.mp3' },
  { file: 'sub-bass-knock.mp3', name: 'sub-bass-knock', tags: ['rumble', 'impact'], durationMsFallback: 3060, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2300/2300-preview.mp3' },

  // ── SFX：riser 类（渐强铺垫、蓄力预告）──
  { file: 'drum-roll-tension.mp3', name: 'drum-roll-tension', tags: ['riser'], durationMsFallback: 14050, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/577/577-preview.mp3' },
  { file: 'reverse-impact.mp3', name: 'reverse-impact', tags: ['riser', 'impact'], durationMsFallback: 10110, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/784/784-preview.mp3' },
  { file: 'riser-cine.mp3', name: 'riser-cine', tags: ['riser'], durationMsFallback: 4860, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'riser-drama.mp3', name: 'riser-drama', tags: ['riser'], durationMsFallback: 31030, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/632/632-preview.mp3' },
  { file: 'riser-synth.mp3', name: 'riser-synth', tags: ['riser'], durationMsFallback: 9380, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/645/645-preview.mp3' },
  { file: 'riser-tech-choir.mp3', name: 'riser-tech-choir', tags: ['riser'], durationMsFallback: 17610, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/794/794-preview.mp3' },
  { file: 'riser-trailer.mp3', name: 'riser-trailer', tags: ['riser'], durationMsFallback: 2610, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/790/790-preview.mp3' },
  { file: 'bass-transition-pulse.mp3', name: 'bass-transition-pulse', tags: ['rumble', 'riser'], durationMsFallback: 7340, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2295/2295-preview.mp3' },

  // ── SFX：shimmer / sparkle 类（光效尾韵、reveal 扫光）──
  { file: 'shimmer-sparkle-sweep.mp3', name: 'shimmer-sparkle-sweep', tags: ['shimmer', 'whoosh'], durationMsFallback: 3030, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2633/2633-preview.mp3' },
  { file: 'sparkle.mp3', name: 'sparkle', tags: ['shimmer'], durationMsFallback: 4600, license: LICENSE_MIXKIT_SFX_BATCH1 },

  // ── SFX：tick / pop 类（轻点计数、快门、打字、气泡弹出）──
  { file: 'camera-shutter-hard.mp3', name: 'camera-shutter-hard', tags: ['tick', 'impact'], durationMsFallback: 680, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/1430/1430-preview.mp3' },
  { file: 'click-camera.mp3', name: 'click-camera', tags: ['tick'], durationMsFallback: 390, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'keyboard.mp3', name: 'keyboard', tags: ['tick'], durationMsFallback: 19670, license: LICENSE_MIXKIT_SFX_BATCH1 },
  { file: 'pop.mp3', name: 'pop', tags: ['pop'], durationMsFallback: 520, license: LICENSE_UNKNOWN },
  { file: 'tick-percussion.mp3', name: 'tick-percussion', tags: ['tick'], durationMsFallback: 24950, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/1047/1047-preview.mp3' },
  { file: 'typewriter.mp3', name: 'typewriter', tags: ['tick'], durationMsFallback: 260, license: LICENSE_UNKNOWN },

  // ── SFX：rumble / custom 类（低频、心跳、故障电子声）──
  { file: 'heartbeat-single.mp3', name: 'heartbeat-single', tags: ['rumble'], durationMsFallback: 1150, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/490/490-preview.mp3' },
  { file: 'glitch-electric-small.mp3', name: 'glitch-electric-small', tags: ['custom'], durationMsFallback: 1070, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2595/2595-preview.mp3' },
  { file: 'glitch-static.mp3', name: 'glitch-static', tags: ['custom'], durationMsFallback: 1440, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/1457/1457-preview.mp3' },
  { file: 'glitch-text-intro.mp3', name: 'glitch-text-intro', tags: ['custom'], durationMsFallback: 4620, license: LICENSE_MIXKIT_SFX, sourceUrl: 'https://assets.mixkit.co/active_storage/sfx/2950/2950-preview.mp3' },

  // ── BGM：5 首强节奏底床（tags 枚举无 bgm 值 → custom；名字带 bgm- 前缀 + librosa 实测 BPM）──
  { file: 'bgm/bgm-tech-house.mp3', name: 'bgm-tech-house-124bpm', tags: ['custom'], durationMsFallback: 288730, license: LICENSE_MIXKIT_MUSIC_UNVERIFIED },
  { file: 'bgm/cat-walk.mp3', name: 'bgm-cat-walk-129bpm', tags: ['custom'], durationMsFallback: 124030, license: LICENSE_MIXKIT_MUSIC, sourceUrl: 'https://assets.mixkit.co/music/371/371.mp3' },
  { file: 'bgm/g-eazy-nba-type.mp3', name: 'bgm-g-eazy-nba-type-86bpm', tags: ['custom'], durationMsFallback: 104360, license: LICENSE_MIXKIT_MUSIC, sourceUrl: 'https://assets.mixkit.co/music/403/403.mp3' },
  { file: 'bgm/house-vibez.mp3', name: 'bgm-house-vibez-123bpm', tags: ['custom'], durationMsFallback: 111460, license: LICENSE_MIXKIT_MUSIC, sourceUrl: 'https://assets.mixkit.co/music/745/745.mp3' },
  { file: 'bgm/tonight-hiphop.mp3', name: 'bgm-tonight-hiphop-103bpm', tags: ['custom'], durationMsFallback: 113480, license: LICENSE_MIXKIT_MUSIC, sourceUrl: 'https://assets.mixkit.co/music/841/841.mp3' },
]

/** ffprobe 现场实测时长（毫秒）；机器没有 ffprobe 或探测失败时返回 undefined */
async function probeDurationMs(filePath: string): Promise<number | undefined> {
  try {
    const { stdout } = await execFileAsync('ffprobe', [
      '-v', 'error',
      '-show_entries', 'format=duration',
      '-of', 'default=noprint_wrappers=1:nokey=1',
      filePath,
    ])
    const seconds = Number(stdout.trim())
    return Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds * 1000) : undefined
  } catch {
    return undefined
  }
}

type MigrationRow = { 名称: string; 标签: string; 结果: string }

async function main() {
  const dryRun = process.argv.includes('--dry-run')
  console.log(`shotcraft SFX 资产迁移：源 = ${SHOTCRAFT_AUDIO_ROOT}`)
  console.log(`映射表共 ${SEED_ITEMS.length} 条（SFX ${SEED_ITEMS.filter((item) => !item.name.startsWith('bgm-')).length} + BGM ${SEED_ITEMS.filter((item) => item.name.startsWith('bgm-')).length}）${dryRun ? '｜dry-run 模式，不写库' : ''}\n`)

  // 幂等基线：现有条目按 name 建索引，重复运行时跳过已存在的
  const existingNames = new Set((await listSfx()).map((entry) => entry.name))

  const rows: MigrationRow[] = []
  const succeeded: string[] = []
  const skipped: string[] = []
  const failed: string[] = []
  /** 返回条目里 license 字段是否生效（store 是否已支持授权元数据字段） */
  let licenseFieldActive: boolean | undefined

  for (const item of SEED_ITEMS) {
    const absolutePath = path.join(SHOTCRAFT_AUDIO_ROOT, item.file)
    const tagText = item.tags.join(',')
    if (existingNames.has(item.name)) {
      skipped.push(item.name)
      rows.push({ 名称: item.name, 标签: tagText, 结果: '跳过（同名条目已在库）' })
      continue
    }
    if (dryRun) {
      rows.push({ 名称: item.name, 标签: tagText, 结果: 'dry-run（将入库）' })
      continue
    }
    try {
      const buffer = await readFile(absolutePath)
      const durationMs = (await probeDurationMs(absolutePath)) ?? item.durationMsFallback
      // 用变量对象传参（而非内联字面量）：store 的 addSfx 若已支持 license/sourceUrl
      // 可选字段则直接生效；尚未支持时多余属性被忽略、不会触发编译错误
      const input = {
        buffer,
        mimeType: 'audio/mpeg',
        name: item.name,
        tags: item.tags,
        durationMs,
        license: item.license,
        ...(item.sourceUrl ? { sourceUrl: item.sourceUrl } : {}),
      }
      const entry = await addSfx(input)
      licenseFieldActive ??= (entry as Record<string, unknown>).license !== undefined
      succeeded.push(item.name)
      rows.push({ 名称: item.name, 标签: entry.tags.join(','), 结果: `入库 ${entry.id}（${Math.round((entry.durationMs ?? 0) / 100) / 10}s）` })
    } catch (error) {
      failed.push(item.name)
      rows.push({ 名称: item.name, 标签: tagText, 结果: `失败：${error instanceof Error ? error.message : String(error)}` })
    }
  }

  console.table(rows)
  console.log(`迁移完成：成功 ${succeeded.length} / 跳过 ${skipped.length} / 失败 ${failed.length}（映射表共 ${SEED_ITEMS.length} 条）`)
  if (!dryRun && succeeded.length > 0) {
    console.log(
      licenseFieldActive
        ? '授权元数据：store 已支持 license/sourceUrl 字段，授权信息已随条目入库。'
        : '授权元数据：store 当前无 license/sourceUrl 字段，字段被忽略——授权以 docs/SFX资产授权清单.md 为准。',
    )
  }

  // ── 迁移后自动验证：条目数核对 + 抽 3 条读回音频核对字节数 ──
  if (!dryRun) {
    const entries = await listSfx()
    const seededEntries = entries.filter((entry) => SEED_ITEMS.some((item) => item.name === entry.name))
    console.log(`\n验证：库内现有 ${entries.length} 条，其中本映射表条目 ${seededEntries.length}/${SEED_ITEMS.length} 条`)
    const samples = [seededEntries[0], seededEntries[Math.floor(seededEntries.length / 2)], seededEntries.at(-1)].filter(
      (entry): entry is NonNullable<typeof entry> => entry !== undefined,
    )
    for (const sample of samples) {
      const { buffer } = await readSfxAudio(sample.id)
      const item = SEED_ITEMS.find((candidate) => candidate.name === sample.name)
      const sourceSize = item ? (await stat(path.join(SHOTCRAFT_AUDIO_ROOT, item.file))).size : -1
      const consistent = buffer.byteLength === sample.sizeBytes && buffer.byteLength === sourceSize
      console.log(`  抽查 ${sample.name}：落盘 ${buffer.byteLength}B，索引 ${sample.sizeBytes}B，源文件 ${sourceSize}B → ${consistent ? '一致' : '不一致！'}`)
      if (!consistent) process.exitCode = 1
    }
  }

  if (failed.length > 0) process.exitCode = 1
}

main().catch((error) => {
  console.error('[迁移失败]', error)
  process.exitCode = 1
})
