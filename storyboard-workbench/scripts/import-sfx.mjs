#!/usr/bin/env node
/**
 * 批量导入音效到全局音效库（走 /api/sfx 上传接口，node 直跑、零依赖）。
 *
 * 用法：
 *   node scripts/import-sfx.mjs <目录或文件...> [选项]
 *
 * 选项：
 *   --tags whoosh,pop        手动指定标签（覆盖文件名猜测；必须是事件类型枚举值）
 *   --source mixkit          来源站别名（自动补 license/sourceUrl 缺省值，见 KNOWN_SOURCES）
 *   --license "CC0"          授权名称（覆盖 --source 的缺省；需署名的授权把署名要求写进来）
 *   --source-url <url>       素材来源页 URL（覆盖 --source 的缺省）
 *   --base http://...        服务地址（缺省 http://localhost:3107，即 pnpm dev 端口）
 *   --dry-run                只打印将导入什么，不实际上传
 *
 * 示例：
 *   node scripts/import-sfx.mjs ./downloads/mixkit-whoosh --source mixkit --tags whoosh
 *   node scripts/import-sfx.mjs a.mp3 b.wav --license "CC0" --source-url https://kenney.nl/assets/ui-audio
 */
import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

// ── 常量表（与 lib/sfx-library-store.ts 的口径对齐；本脚本零依赖不 import TS 模块）──

/** 事件类型枚举（对齐 SFX_EVENT_TYPES；--tags 校验用） */
const EVENT_TYPES = ['whoosh', 'pop', 'tick', 'impact', 'riser', 'ding', 'rumble', 'shimmer', 'custom']

/** 扩展名 → MIME（对齐 SFX_ALLOWED_MIME 白名单） */
const MIME_BY_EXT = {
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.flac': 'audio/flac',
  '.webm': 'audio/webm',
  '.weba': 'audio/webm',
}

/**
 * 文件名关键词 → 声型标签映射（按文件名猜标签，可被 --tags 整体覆盖）。
 * 关键词表来自 docs/SFX资源指南.md 的检索词汇总：来源站命名习惯 + sfx-map 检索词。
 * 顺序即优先级：一个文件可命中多个类型（如 "riser-hit" 同时打 riser+impact）。
 */
const TAG_KEYWORDS = [
  ['whoosh', ['whoosh', 'woosh', 'swish', 'swoosh', 'sweep', 'swipe', 'zip', 'flyby', 'whip']],
  ['pop', ['pop', 'plop', 'bubble', 'blip', 'boing', 'bounce', 'squash']],
  ['tick', ['tick', 'click', 'tap', 'counter', 'typewriter', 'keyboard', 'clock', 'ratchet', 'switch']],
  ['impact', ['impact', 'hit', 'slam', 'boom', 'punch', 'thud', 'stomp', 'smash', 'stamp', 'drop']],
  ['riser', ['riser', 'rise', 'buildup', 'build-up', 'build_up', 'swell', 'uplift', 'tension']],
  ['ding', ['ding', 'bell', 'chime', 'notification', 'alert', 'correct', 'success', 'achievement']],
  ['rumble', ['rumble', 'sub-bass', 'subbass', 'earthquake', 'thunder', 'drone']],
  ['shimmer', ['shimmer', 'sparkle', 'magic', 'glitter', 'twinkle', 'glisten', 'fairy', 'reveal']],
]

/**
 * 已知来源站别名 → 授权缺省值（--source 提供；--license/--source-url 可覆盖）。
 * 授权口径来自 docs/research/2026-07-20-SFX扩展生态调研.md，入库前仍需人工核对来源页。
 */
const KNOWN_SOURCES = {
  mixkit: { license: 'Mixkit Sound Effects Free License（免署名，禁止原样转售）', sourceUrl: 'https://mixkit.co/free-sound-effects/' },
  pixabay: { license: 'Pixabay Content License（免署名，禁止原样转售）', sourceUrl: 'https://pixabay.com/sound-effects/' },
  'freesound-cc0': { license: 'CC0 1.0（Freesound，筛选 license:"Creative Commons 0"）', sourceUrl: 'https://freesound.org/' },
  kenney: { license: 'CC0 1.0（Kenney.nl）', sourceUrl: 'https://kenney.nl/assets' },
  sonniss: { license: 'Sonniss GDC Bundle License（免署名商用，禁止转售原始文件与 AI 训练）', sourceUrl: 'https://sonniss.com/gameaudiogdc/' },
  opengameart: { license: 'CC0 1.0（OpenGameArt，下载前确认单条授权确为 CC0）', sourceUrl: 'https://opengameart.org/' },
  elevenlabs: { license: 'ElevenLabs 生成（付费档 royalty-free 商用；免费档不可商用）', sourceUrl: 'https://elevenlabs.io/sound-effects' },
  'stable-audio': { license: 'Stability AI Community License 生成（年收入 <$1M 可商用）', sourceUrl: 'https://stability.ai/stable-audio' },
}

// ── 参数解析（手写解析器，避免引依赖）──

function parseArgs(argv) {
  const options = { inputs: [], tags: undefined, source: undefined, license: undefined, sourceUrl: undefined, base: 'http://localhost:3107', dryRun: false }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    const next = () => {
      i += 1
      if (i >= argv.length) fail(`选项 ${arg} 缺少参数值`)
      return argv[i]
    }
    if (arg === '--tags') options.tags = next().split(',').map((tag) => tag.trim()).filter(Boolean)
    else if (arg === '--source') options.source = next().toLowerCase()
    else if (arg === '--license') options.license = next()
    else if (arg === '--source-url' || arg === '--sourceUrl') options.sourceUrl = next()
    else if (arg === '--base') options.base = next().replace(/\/+$/, '')
    else if (arg === '--dry-run') options.dryRun = true
    else if (arg === '--help' || arg === '-h') { printUsage(); process.exit(0) }
    else if (arg.startsWith('--')) fail(`未知选项：${arg}（--help 查看用法）`)
    else options.inputs.push(arg)
  }
  return options
}

function printUsage() {
  console.log('用法：node scripts/import-sfx.mjs <目录或文件...> [--tags whoosh,pop] [--source mixkit] [--license "..."] [--source-url <url>] [--base http://localhost:3107] [--dry-run]')
  console.log(`已知来源别名（--source）：${Object.keys(KNOWN_SOURCES).join(', ')}`)
}

function fail(message) {
  console.error(`[导入失败] ${message}`)
  process.exit(1)
}

// ── 文件收集与标签推断 ──

/** 递归收集音频文件（按 MIME_BY_EXT 白名单过滤），返回绝对路径列表 */
async function collectAudioFiles(inputs) {
  const files = []
  for (const input of inputs) {
    const absolute = path.resolve(input)
    let info
    try {
      info = await stat(absolute)
    } catch {
      fail(`路径不存在：${input}`)
    }
    if (info.isFile()) {
      if (MIME_BY_EXT[path.extname(absolute).toLowerCase()]) files.push(absolute)
      else console.warn(`[跳过] 非受支持音频格式：${input}`)
    } else if (info.isDirectory()) {
      const children = await readdir(absolute, { recursive: true, withFileTypes: true })
      for (const child of children) {
        if (!child.isFile()) continue
        if (!MIME_BY_EXT[path.extname(child.name).toLowerCase()]) continue
        // withFileTypes+recursive 下 parentPath 是该文件所在目录
        files.push(path.join(child.parentPath ?? child.path ?? absolute, child.name))
      }
    }
  }
  return [...new Set(files)].sort()
}

/** 按文件名猜声型标签（小写包含匹配；命中多个类型全都打上） */
function guessTags(fileName) {
  const lower = fileName.toLowerCase()
  const tags = []
  for (const [tag, keywords] of TAG_KEYWORDS) {
    if (keywords.some((keyword) => lower.includes(keyword))) tags.push(tag)
  }
  return tags
}

// ── 上传 ──

/** 单文件上传：POST multipart 到 /api/sfx（字段口径对齐 app/api/sfx/route.ts） */
async function uploadOne(base, filePath, { tags, license, sourceUrl }) {
  const buffer = await readFile(filePath)
  const ext = path.extname(filePath).toLowerCase()
  const name = path.basename(filePath, ext)
  const form = new FormData()
  form.append('file', new Blob([buffer], { type: MIME_BY_EXT[ext] }), path.basename(filePath))
  form.append('name', name)
  if (tags.length > 0) form.append('tags', JSON.stringify(tags))
  if (license) form.append('license', license)
  if (sourceUrl) form.append('sourceUrl', sourceUrl)
  const response = await fetch(`${base}/api/sfx`, { method: 'POST', body: form })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = payload?.error?.message ?? `HTTP ${response.status}`
    throw new Error(`${payload?.error?.code ?? 'UPLOAD_FAILED'}：${message}`)
  }
  return payload.data
}

// ── 主流程 ──

async function main() {
  const options = parseArgs(process.argv.slice(2))
  if (options.inputs.length === 0) {
    printUsage()
    fail('请至少提供一个目录或音频文件')
  }
  if (options.tags) {
    const unknown = options.tags.filter((tag) => !EVENT_TYPES.includes(tag))
    if (unknown.length > 0) fail(`未知标签：${unknown.join(', ')}（可用值：${EVENT_TYPES.join(', ')}）`)
  }
  if (options.source && !KNOWN_SOURCES[options.source]) {
    fail(`未知来源别名：${options.source}（可用值：${Object.keys(KNOWN_SOURCES).join(', ')}；或直接用 --license/--source-url）`)
  }
  const sourceDefaults = options.source ? KNOWN_SOURCES[options.source] : {}
  const license = options.license ?? sourceDefaults.license
  const sourceUrl = options.sourceUrl ?? sourceDefaults.sourceUrl
  if (!license) {
    console.warn('[提醒] 未提供 --license/--source：本批条目将没有授权记录。规范要求每条入库素材记录授权来源（见 skills/sfx-import/SKILL.md）。')
  }

  const files = await collectAudioFiles(options.inputs)
  if (files.length === 0) fail('没有找到受支持的音频文件（mp3/wav/ogg/m4a/aac/flac/webm）')

  console.log(`共 ${files.length} 个音频文件，目标 ${options.base}${options.dryRun ? '（dry-run，不实际上传）' : ''}`)
  if (license) console.log(`授权记录：${license}${sourceUrl ? `｜${sourceUrl}` : ''}`)
  console.log('')

  const results = []
  for (const filePath of files) {
    const tags = options.tags ?? guessTags(path.basename(filePath))
    const display = path.relative(process.cwd(), filePath)
    if (options.dryRun) {
      results.push({ 文件: display, 标签: tags.join(',') || '（无：入库后靠名字关键词兜底检索）', 结果: 'dry-run' })
      continue
    }
    try {
      const entry = await uploadOne(options.base, filePath, { tags, license, sourceUrl })
      results.push({ 文件: display, 标签: entry.tags.join(',') || '（无）', 结果: `已入库 ${entry.id}` })
    } catch (error) {
      results.push({ 文件: display, 标签: tags.join(','), 结果: `失败：${error.message}` })
    }
  }

  console.table(results)
  const failed = results.filter((row) => row.结果.startsWith('失败'))
  if (!options.dryRun) {
    console.log(`导入完成：成功 ${results.length - failed.length}/${results.length}${failed.length > 0 ? `，失败 ${failed.length}（见上表）` : ''}`)
  }
  if (failed.length > 0) process.exitCode = 1
}

main().catch((error) => {
  // fetch 连不上服务时给出可操作的提示（最常见的失败原因）
  if (error?.cause?.code === 'ECONNREFUSED' || /fetch failed/i.test(String(error?.message))) {
    fail(`连不上服务（${error.message}）。请先在 04动画分镜台复刻 目录跑 pnpm dev（端口 3107），或用 --base 指定地址。`)
  }
  fail(error?.stack ?? String(error))
})
