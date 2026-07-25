#!/usr/bin/env node
// 风格提取 CLI：把本地图片 / 网站 URL（可多图聚合）提取为 StylePreset 并写入自定义风格库。
// 零依赖，node 直跑，走本地 dev server 的 /api/library/styles/extract 接口。
//
// 用法：
//   node scripts/extract-style.mjs <图片路径或URL ...> [--name 风格名] [--dry-run] [--out 草稿.json] [--base http://localhost:3107]
//   node scripts/extract-style.mjs --from-draft 草稿.json [--name 风格名]
//
// 示例：
//   node scripts/extract-style.mjs ref.png                          # 单图：分析并直接入库
//   node scripts/extract-style.mjs a.png b.png c.png --dry-run      # 多图聚合：只看草稿不入库
//   node scripts/extract-style.mjs https://example.com --name 示例站  # 网站：抓源码色值/字体证据分析
//   node scripts/extract-style.mjs shot.png https://example.com     # 截图 + 网站证据交叉验证（推荐的网站提取姿势）
//   node scripts/extract-style.mjs a.png --dry-run --out draft.json # 草稿存盘 → 人工修订 → --from-draft 写入
//   node scripts/extract-style.mjs --from-draft draft.json          # 跳过分析，把修订后的草稿写入库

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const DEFAULT_BASE = process.env.STORYBOARD_BASE_URL || 'http://localhost:3107'
// 与服务端约束对齐：单张 dataURL ≤4MB、最多 5 张（见 app/api/library/styles/extract/route.ts）
const MAX_DATA_URL_LENGTH = 4 * 1024 * 1024
const MAX_IMAGES = 5

const MIME_BY_EXT = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
}

const USAGE = `风格提取 CLI —— 图片/网站 → StylePreset → 自定义风格库

用法：
  node scripts/extract-style.mjs <图片路径或URL ...> [选项]
  node scripts/extract-style.mjs --from-draft <草稿.json> [选项]

输入（可混合，最多 ${MAX_IMAGES} 张图 + 1 个网址）：
  图片路径     png / jpg / jpeg / webp，多张视为同一风格聚合分析
  网址         http(s):// 开头，服务端抓取源码解析色值/字体证据
               （纯 JS 渲染的站点抓不到信号——请自己截图后当图片传入）

选项：
  --name <风格名>    覆盖模型起的风格名
  --dry-run          只输出草稿 JSON，不写入风格库
  --out <文件>       把草稿 JSON 存到文件（配合人工修订 → --from-draft 写入）
  --from-draft <文件> 跳过分析，直接把草稿 JSON 写入风格库
  --base <地址>      dev server 地址，默认 ${DEFAULT_BASE}（可用环境变量 STORYBOARD_BASE_URL 覆盖）
  --help             显示本说明

前置条件：
  1. dev server 已启动（在 04动画分镜台复刻 目录跑 pnpm dev 或 pnpm dev:app，端口 3107）
  2. 「设置 → 文本服务」已配置支持图片输入的模型与 API Key（--from-draft 不需要）`

// ---------------------------------------------------------------------------
// 参数解析
// ---------------------------------------------------------------------------

function parseArgs(argv) {
  const options = { inputs: [], name: '', dryRun: false, out: '', fromDraft: '', base: DEFAULT_BASE, help: false }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--help' || arg === '-h') options.help = true
    else if (arg === '--dry-run') options.dryRun = true
    else if (arg === '--name') options.name = argv[++i] ?? ''
    else if (arg === '--out') options.out = argv[++i] ?? ''
    else if (arg === '--from-draft') options.fromDraft = argv[++i] ?? ''
    else if (arg === '--base') options.base = argv[++i] ?? DEFAULT_BASE
    else if (arg.startsWith('--')) throw new Error(`未知选项：${arg}（--help 查看用法）`)
    else options.inputs.push(arg)
  }
  return options
}

function isHttpUrl(input) {
  return /^https?:\/\//i.test(input)
}

/** 把本地图片读成 base64 dataURL；格式不支持或超限时给出可操作提示 */
async function imageToDataUrl(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  const mime = MIME_BY_EXT[ext]
  if (!mime) throw new Error(`不支持的图片格式「${ext || '(无扩展名)'}」：${filePath}\n  仅支持 png / jpg / jpeg / webp`)
  let buffer
  try {
    buffer = await readFile(filePath)
  } catch {
    throw new Error(`读不到图片文件：${filePath}\n  请确认路径存在（Windows 路径含空格时记得加引号）`)
  }
  const dataUrl = `data:${mime};base64,${buffer.toString('base64')}`
  if (dataUrl.length > MAX_DATA_URL_LENGTH) {
    throw new Error(
      `图片过大：${filePath}（dataURL ${(dataUrl.length / 1024 / 1024).toFixed(1)}MB > 4MB 上限）\n  请先缩小图片（长边 1024px 足够视觉分析）再重试`,
    )
  }
  return dataUrl
}

// ---------------------------------------------------------------------------
// API 调用
// ---------------------------------------------------------------------------

/** POST 到 extract API；连接失败/错误响应统一转成中文可操作错误 */
async function postExtract(base, payload) {
  const endpoint = `${base.replace(/\/$/, '')}/api/library/styles/extract`
  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(180_000),
    })
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      throw new Error('分析超时（180 秒）：视觉服务响应过慢，请稍后重试')
    }
    throw new Error(
      `连不上 dev server（${endpoint}）\n  请先在 04动画分镜台复刻 目录启动：pnpm dev（或 pnpm dev:app），默认端口 3107\n  如果端口不同，用 --base http://localhost:<端口> 指定`,
    )
  }
  const body = await response.json().catch(() => ({}))
  if (!response.ok || !body.data) {
    const message = body?.error?.message || `请求失败 (HTTP ${response.status})`
    // 501 = 文本服务未配置；API 的 message 已含「设置 → 文本服务」指引，原样透出
    throw new Error(message)
  }
  return body.data
}

// ---------------------------------------------------------------------------
// 草稿质量速检（写入前的机器底线，人审要点见 skills/style-extract/SKILL.md）
// ---------------------------------------------------------------------------

const HEX6 = /^#[0-9a-fA-F]{6}$/

function quickAudit(preset) {
  const warnings = []
  const palette = preset.palette ?? {}
  const paletteColors = [palette.bg, palette.primary, palette.secondary, ...(palette.accent ?? [])]
  if (paletteColors.some((color) => !HEX6.test(String(color ?? '')))) warnings.push('palette 存在非 6 位 hex 的色值')
  if ((preset.negativeDiscipline ?? []).length < 3) warnings.push(`negativeDiscipline 只有 ${(preset.negativeDiscipline ?? []).length} 条（标准 ≥3 条）`)
  if (!(preset.promptKit?.styleSuffix ?? '').trim()) warnings.push('promptKit.styleSuffix 为空（无法逐字进图像 prompt）')
  const suffixWords = (preset.promptKit?.styleSuffix ?? '').split(/\s+/).filter(Boolean).length
  if (suffixWords > 0 && (suffixWords < 40 || suffixWords > 120)) warnings.push(`styleSuffix 词数 ${suffixWords}（建议 60-90 词）`)
  if (!(preset.lightingScript?.promptLine ?? '').trim()) warnings.push('lightingScript.promptLine 为空（光线无法逐字锁定）')
  if ((preset.feelLexicon ?? []).length === 0) warnings.push('feelLexicon 为空（上游写画面提示词时没有查表来源）')
  if (!(preset.consistencyRecipe ?? '').trim()) warnings.push('consistencyRecipe 为空（批量生成一致性无规程）')
  return warnings
}

// ---------------------------------------------------------------------------
// 主流程
// ---------------------------------------------------------------------------

async function main() {
  const options = parseArgs(process.argv.slice(2))
  if (options.help || (options.inputs.length === 0 && !options.fromDraft)) {
    console.log(USAGE)
    process.exit(options.help ? 0 : 1)
  }

  let draft

  if (options.fromDraft) {
    // 路径 A：写入已修订的草稿（跳过分析）
    if (options.inputs.length > 0) throw new Error('--from-draft 模式不接受图片/网址输入（草稿即全部信息）')
    let rawDraft
    try {
      rawDraft = await readFile(options.fromDraft, 'utf8')
    } catch {
      throw new Error(`读不到草稿文件：${options.fromDraft}`)
    }
    try {
      draft = JSON.parse(rawDraft)
    } catch {
      throw new Error(`草稿文件不是合法 JSON：${options.fromDraft}`)
    }
  } else {
    // 路径 B：分析输入 → 得到草稿
    const urls = options.inputs.filter(isHttpUrl)
    const imagePaths = options.inputs.filter((input) => !isHttpUrl(input))
    if (urls.length > 1) throw new Error(`一次只支持 1 个网址（收到 ${urls.length} 个）：同风格多页面请分别截图后作为多图传入`)
    if (imagePaths.length > MAX_IMAGES) throw new Error(`一次最多聚合 ${MAX_IMAGES} 张图（收到 ${imagePaths.length} 张）：请挑最能代表该风格的 ${MAX_IMAGES} 张`)

    const imageDataUrls = []
    for (const imagePath of imagePaths) {
      imageDataUrls.push(await imageToDataUrl(imagePath))
    }

    const payload = {}
    if (imageDataUrls.length === 1) payload.imageDataUrl = imageDataUrls[0]
    else if (imageDataUrls.length > 1) payload.imageDataUrls = imageDataUrls
    if (urls.length === 1) payload.url = urls[0]

    const parts = []
    if (imageDataUrls.length) parts.push(`${imageDataUrls.length} 张图`)
    if (urls.length) parts.push(`网址 ${urls[0]}`)
    console.log(`正在分析 ${parts.join(' + ')} ……（视觉模型最长 2 分钟）`)
    draft = await postExtract(options.base, payload)
  }

  if (options.name.trim()) draft.name = options.name.trim()

  // 质量速检：只警告不拦截（人审与修订标准见 skills/style-extract/SKILL.md）
  const warnings = quickAudit(draft)
  if (warnings.length) {
    console.log('\n[质量速检] 以下维度建议修订后再入库（--out 存草稿 → 修订 → --from-draft 写入）：')
    for (const warning of warnings) console.log(`  - ${warning}`)
  }

  if (options.out) {
    await writeFile(options.out, `${JSON.stringify(draft, null, 2)}\n`, 'utf8')
    console.log(`\n草稿已存盘：${options.out}`)
  }

  if (options.dryRun) {
    if (!options.out) console.log(`\n${JSON.stringify(draft, null, 2)}`)
    console.log(`\n[dry-run] 未写入风格库。确认草稿没问题后：
  node scripts/extract-style.mjs --from-draft ${options.out || '<草稿.json>'}`)
    return
  }

  const saved = await postExtract(options.base, { confirm: true, preset: draft })
  console.log(`
已写入自定义风格库：
  风格名：${saved.name}${saved.nameEn ? `（${saved.nameEn}）` : ''}
  风格 id：${saved.id}
  色板：bg ${saved.palette.bg} / primary ${saved.palette.primary} / secondary ${saved.palette.secondary} / accent ${saved.palette.accent.join(' ')}
  预览：打开 ${options.base}/library → 「视觉风格」tab → 搜索「${saved.name}」（卡片带「自定义」标记）`)
}

main().catch((error) => {
  console.error(`\n[提取失败] ${error instanceof Error ? error.message : String(error)}`)
  process.exit(1)
})
