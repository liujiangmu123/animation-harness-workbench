import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { AssetVersion } from '@/lib/contracts'
import { buildAssemblePlan } from '@/lib/assemble-plan'
import { probeDurationMs, transcribeAlign } from '@/lib/narration-store'
import { getProject, getProjectDir } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'
import { spawnChecked } from '@/worker/executors/process'
import {
  buildExpectedOnsets,
  buildExpectedWordTimeline,
  computeRmsEnvelope,
  detectSpeechSegments,
  diffWordTimelines,
  fmtTimeMs,
  matchOnsets,
  parseWav,
  renderMarkdownReport,
  renderWordDiffSection,
  summarize,
  type ReportMeta,
  type SyncCheckEntry,
} from '@/lib/sync-verify'

/**
 * 渲后音画同步回测 CLI（方法论：shotcraft「渲后抽音轨回测切点误差 ≤3f」）。
 *
 * 用法（须在 04动画分镜台复刻 目录下运行，DATA_ROOT 按 cwd 解析）：
 *   npx tsx scripts/verify-sync.ts <projectId> [--video 成片路径] [--transcribe] [--keep-wav]
 *
 * 流程：找成片（缺省取项目里最新 assemble 产物）→ ffmpeg 抽音轨（pcm_s16le/16k/单声道）
 * → RMS 能量包络 → 语音起始检测 → 与预期起点表比对 → 控制台表格 + Markdown 报告
 * 写入 <项目目录>/sync-verify/。--transcribe 走路线 B：转写 API 重转写做词级 diff。
 * 退出码：总评红 = 1（可接 CI），绿/黄 = 0。
 */

const FFMPEG_TIMEOUT_MS = 5 * 60_000
/** 抽轨采样率：16kHz 对 20ms 能量窗足够（语音主能量 <8kHz），全片 wav 体积小转写也能用 */
const EXTRACT_SAMPLE_RATE = 16000

type CliArgs = { projectId: string; video?: string; transcribe: boolean; keepWav: boolean }

function parseArgs(argv: string[]): CliArgs {
  const rest = [...argv]
  const args: CliArgs = { projectId: '', transcribe: false, keepWav: false }
  while (rest.length > 0) {
    const token = rest.shift() as string
    if (token === '--video') {
      const value = rest.shift()
      if (!value) throw new Error('--video 需要指定成片路径')
      args.video = value
    } else if (token === '--transcribe') args.transcribe = true
    else if (token === '--keep-wav') args.keepWav = true
    else if (token.startsWith('--')) throw new Error(`未知参数：${token}`)
    else if (!args.projectId) args.projectId = token
    else throw new Error(`多余的位置参数：${token}`)
  }
  if (!args.projectId) {
    throw new Error('用法：npx tsx scripts/verify-sync.ts <projectId> [--video 成片路径] [--transcribe] [--keep-wav]')
  }
  return args
}

/** 项目里最新的 assemble 成片资产（按 createdAt 取最新；成片挂在首镜头，但这里全镜头扫描更稳） */
function findLatestAssembly(shots: Array<{ assetVersions: AssetVersion[] }>): AssetVersion | null {
  let latest: AssetVersion | null = null
  for (const shot of shots) {
    for (const asset of shot.assetVersions) {
      if (asset.kind !== 'video' || asset.generator !== 'assemble') continue
      if (!latest || asset.createdAt > latest.createdAt) latest = asset
    }
  }
  return latest
}

/** 控制台每镜表格（等宽近似对齐；中文占双列不强求，看清即可） */
function printConsoleTable(entries: SyncCheckEntry[]) {
  const header = ['#', '镜头', '预期', '检测', '误差', '评级', '首词']
  const rows = entries.map((entry) => [
    String(entry.sequence),
    entry.shotId,
    entry.expectedMs === null ? '—' : fmtTimeMs(entry.expectedMs),
    entry.detectedMs === null ? '—' : fmtTimeMs(entry.detectedMs),
    entry.deltaMs === null ? '—' : `${entry.deltaMs > 0 ? '+' : ''}${entry.deltaMs}ms`,
    entry.grade === 'skip' ? '跳过' : entry.grade === 'green' ? '绿' : entry.grade === 'yellow' ? '黄' : '红',
    entry.firstWord || '—',
  ])
  const widths = header.map((cell, column) => Math.max(cell.length, ...rows.map((row) => row[column].length)))
  const line = (cells: string[]) => cells.map((cell, column) => cell.padEnd(widths[column])).join('  ')
  console.log(line(header))
  console.log(widths.map((width) => '-'.repeat(width)).join('  '))
  for (const row of rows) console.log(line(row))
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const project = await getProject(args.projectId)
  const projectDir = getProjectDir(args.projectId)

  // ---------- 1. 定位成片 ----------
  let videoPath: string
  if (args.video) {
    videoPath = path.resolve(args.video)
  } else {
    const assembly = findLatestAssembly(project.shots)
    if (!assembly) {
      throw new Error('项目里没有 assemble 成片资产：请先合成全片，或用 --video 指定成片路径')
    }
    videoPath = resolveInside(projectDir, assembly.relativePath)
  }
  await stat(videoPath).catch(() => {
    throw new Error(`成片文件不存在：${videoPath}`)
  })
  console.log(`成片：${videoPath}`)

  // ---------- 2. 复算预期时间轴（与 assemble 执行器同源：计划 + ffprobe 实测段时长） ----------
  const plan = buildAssemblePlan(project.shots)
  if (plan.segments.length === 0) throw new Error('项目没有任何可拼接视频段，无法构建预期时间轴')
  if (plan.missing.length > 0) {
    const list = plan.missing.map((item) => `#${item.sequence}`).join('、')
    console.warn(`警告：镜头 ${list} 无视频段——预期时间轴按现存段复算，若成片合成时它们在场，比对将整体漂移`)
  }
  const durationsSec: number[] = []
  for (const segment of plan.segments) {
    const measured = await probeDurationMs(resolveInside(projectDir, segment.relativePath))
    if (measured && measured > 0) durationsSec.push(measured / 1000)
    else {
      durationsSec.push(segment.durationSec)
      console.warn(`警告：段 ${segment.shotId} ffprobe 探测失败，回退计划时长 ${segment.durationSec}s`)
    }
  }
  const expected = buildExpectedOnsets(project.shots, plan, durationsSec)

  // ---------- 3. ffmpeg 抽音轨（spawn 方式与 assemble 执行器一致） ----------
  const workspace = resolveInside(projectDir, 'sync-verify')
  await mkdir(workspace, { recursive: true })
  const stamp = new Date().toISOString().replaceAll(':', '-').replace(/\..+$/, '')
  const wavPath = path.join(workspace, `audio-${stamp}.wav`)
  console.log('抽取音轨中（pcm_s16le / 16kHz / 单声道）…')
  await spawnChecked(
    'ffmpeg',
    ['-y', '-i', videoPath, '-vn', '-acodec', 'pcm_s16le', '-ar', String(EXTRACT_SAMPLE_RATE), '-ac', '1', wavPath],
    workspace,
    FFMPEG_TIMEOUT_MS,
  )

  // ---------- 4. 能量包络 → 语音起始检测 → 误差表 ----------
  const wav = parseWav(await readFile(wavPath))
  const envelope = computeRmsEnvelope(wav.samples, wav.sampleRate)
  const segments = detectSpeechSegments(envelope)
  const entries = matchOnsets(expected, segments)
  const summary = summarize(entries)

  console.log(`\n音轨时长 ${fmtTimeMs(wav.durationMs)}，检测到 ${segments.length} 个语音段\n`)
  printConsoleTable(entries)
  console.log(
    `\n总评：${summary.overall === 'none' ? '无可比对镜头' : summary.overall}` +
      `（绿 ${summary.green} / 黄 ${summary.yellow} / 红 ${summary.red} / 跳过 ${summary.skipped}` +
      `${summary.maxAbsDeltaMs === null ? '' : `，最大误差 ${summary.maxAbsDeltaMs}ms`}）`,
  )

  // ---------- 5. 路线 B（可选）：成片音轨重转写 → 词级 diff ----------
  const extraSections: ReportMeta['extraSections'] = []
  if (args.transcribe) {
    console.log('\n路线 B：调转写服务对成片音轨重转写…')
    const fullText = plan.segments
      .map((segment) => project.shots.find((shot) => shot.id === segment.shotId)?.scriptText ?? '')
      .join('\n')
    const transcribed = await transcribeAlign(await readFile(wavPath), path.basename(wavPath), fullText, { timeoutMs: 180_000 })
    if (!transcribed) {
      const note = '转写服务未配置或调用失败（设置里配置 speech provider 后重试）；本次仅路线 A 能量包络结果有效。'
      console.warn(note)
      extraSections.push({ title: '路线 B：转写词级 diff（未执行）', body: note })
    } else {
      const expectedWords = buildExpectedWordTimeline(project.shots, plan, durationsSec)
      const diff = diffWordTimelines(expectedWords, transcribed.words)
      console.log(
        `转写命中率 ${(diff.matchedRatio * 100).toFixed(1)}%：` +
          `绿 ${diff.summary.green} / 黄 ${diff.summary.yellow} / 红 ${diff.summary.red}`,
      )
      extraSections.push({ title: '路线 B：转写词级 diff', body: renderWordDiffSection(diff) })
    }
  }

  // ---------- 6. Markdown 报告落盘 ----------
  const meta: ReportMeta = {
    projectId: project.id,
    projectTitle: project.title,
    videoPath,
    videoDurationMs: (await probeDurationMs(videoPath)) ?? wav.durationMs,
    detectedSegmentCount: segments.length,
    generatedAt: new Date().toISOString(),
    extraSections,
  }
  const reportPath = path.join(workspace, `report-${stamp}.md`)
  await writeFile(reportPath, renderMarkdownReport(entries, summary, meta), 'utf8')
  console.log(`\n报告已写入：${reportPath}`)

  if (!args.keepWav) await rm(wavPath, { force: true })
  else console.log(`音轨已保留：${wavPath}`)

  if (summary.overall === 'red') process.exitCode = 1
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
