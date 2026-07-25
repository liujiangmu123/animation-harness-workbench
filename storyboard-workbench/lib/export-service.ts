import { randomUUID } from 'node:crypto'
import { lstat, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import JSZip from 'jszip'
import { ProjectSchema, type BeatEvent, type Project } from '@/lib/contracts'
import { countSpeechUnits } from '@/lib/pacing'
import { runQcReport, type QcContext, type QcSeverity } from '@/lib/library/qc-rules'
import { atomicWriteJson, ensureDataRoot, getProject, getProjectDir } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'
import { buildSubtitleCues, toSrt } from '@/lib/subtitle-export'

async function addDirectory(zip: JSZip, root: string, current = root) {
  for (const entry of await readdir(current, { withFileTypes: true })) {
    const absolute = path.join(current, entry.name)
    const relative = path.relative(root, absolute).replaceAll('\\','/')
    const info = await lstat(absolute)
    if (info.isSymbolicLink()) continue
    if (entry.isDirectory()) await addDirectory(zip, root, absolute)
    else zip.file(relative, await readFile(absolute))
  }
}

type ScienceSource = { title: string; url: string; note: string; status: string }

// science 是并行迭代中的可选扩展字段（契约里可能尚未定义），因此全程宽容读取：
// 字段缺失、形态不符都按“无信源”处理，绝不抛错。
function readScienceSources(value: unknown): ScienceSource[] {
  const science = (value as { science?: { sources?: Array<Record<string, unknown>> } }).science
  const raw = Array.isArray(science?.sources) ? science.sources : []
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item) => ({
      title: typeof item.title === 'string' ? item.title.trim() : '',
      url: typeof item.url === 'string' ? item.url.trim() : '',
      note: typeof item.note === 'string' ? item.note.trim() : '',
      status: typeof item.status === 'string' ? item.status.trim() : '',
    }))
    .filter((item) => item.title || item.url)
}

function collectAllSources(project: Project): ScienceSource[] {
  const seen = new Set<string>()
  const collected: ScienceSource[] = []
  for (const source of [...readScienceSources(project), ...project.shots.flatMap((shot) => readScienceSources(shot))]) {
    const key = `${source.title}|${source.url}`
    if (seen.has(key)) continue
    seen.add(key)
    collected.push(source)
  }
  return collected
}

function padSequence(sequence: number) {
  return String(sequence).padStart(2, '0')
}

function formatShotDuration(durationSec: number) {
  return `${Number(durationSec.toFixed(2))}s`
}

function formatTotalSeconds(totalSec: number) {
  const total = Math.round(totalSec)
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return minutes ? `${minutes} 分 ${String(seconds).padStart(2, '0')} 秒` : `${seconds} 秒`
}

function shotMarker(shot: Project['shots'][number]) {
  return `【镜头 ${padSequence(shot.sequence)} · ${shot.rollType.toUpperCase()} · ${formatShotDuration(shot.durationSec)}】`
}

// ---------- 提词稿：速率文件头 + 气口分行 + 表演标记 + 拍摄检查清单 ----------
// 规格来源：docs/research/2026-07-20-口播表演与提词工艺调研.md §四「提词稿导出增强设计草案」

export type TeleprompterOptions = {
  /** 表演标记开关（// 大停顿、/ 小停顿、『』重音、∨ 气口），默认开启 */
  marks?: boolean
}

/** A-Roll 实拍语速 4.2 字/秒：真人口播比 TTS 多表演性停顿（占比 10-20%），故低于节奏体检的 4.5（调研§2 方向1） */
const TELEPROMPTER_RATE_CPS = 4.2
/** 提词器滚速 ≈ 252 字/分（= 4.2 字/秒 × 60）；实践共识滚速设为自然语速的 85-95%，文件头按 90% 给建议（调研§2 方向2） */
const TELEPROMPTER_SCROLL_CPM = Math.round(TELEPROMPTER_RATE_CPS * 60)
/** 一行 = 一口气 12-16 字，取上限 16：行短则眼球扫视角小、不易穿帮（提词器窄列行规范，调研§2 方向2/4） */
const TELEPROMPTER_LINE_MAX_UNITS = 16
/** 表演标记每句硬上限：播音工艺「重音宁少勿多」，标太密变机器人（调研§4.1） */
const TELEPROMPTER_MARKS_PER_SENTENCE = 2

/** 数字+单位不分离：断行时数字串向后吸附一个单位字 */
const TELEPROMPTER_UNIT_CHARS = '万亿千百十字秒分米克吨斤年月日天周倍元块次个条度岁'
/** 断行原子簇：『重音』整体 > 数字(+单位) > 单字；重音簇与数字簇不可从中间拆开 */
const TELEPROMPTER_CLUSTER_RE = new RegExp(`『[^』]*』|[0-9A-Za-z]+(?:\\.[0-9]+)?[%％]?[${TELEPROMPTER_UNIT_CHARS}]?|.`, 'gsu')
/** 重音候选一：句中第一组数字（可带单位），音高上扬说数字有注意定向的神经学依据（调研§2 方向1） */
const TELEPROMPTER_NUMBER_RE = new RegExp(`\\d+(?:\\.[0-9]+)?[%％]?[${TELEPROMPTER_UNIT_CHARS}]?`, 'u')
/** 重音候选二的启发式词典：跳过的常用非名词双字词 */
const EMPHASIS_SKIP_WORDS = ['大家', '我们', '你们', '他们', '她们', '今天', '明天', '现在', '这个', '那个', '其实', '但是', '所以', '因为', '如果', '就是', '可以', '没有', '不是', '还是', '已经', '真的', '非常', '特别', '为什么', '什么', '怎么', '这么', '那么', '一起', '可能', '首先', '其次', '然后', '接着', '最后']
/**
 * 名词块边界：常见虚词/代词/助词与高频单字动词，按边界切开后取首个 ≥2 字剩余块作重音。
 * 不含「么」（交给「什么/怎么」整词剔除）；不含「对/等/过/用/比」（高频出现在科学名词内：相对论/等离子体/过程/作用/比热）。
 */
const EMPHASIS_BOUNDARY_CHARS = new Set([...'的了吗呢吧啊呀嘛哦是就都也很还再又在和跟与或不没个这那你我他她它们咱要会能把被给让从向当而且但只太请别先讲说做看听想拿叫写读来去到着'])

/** 拍摄检查清单（固定段，调研§4.4 精简版：热身/提词器几何/试录回看/报条号/hook 多录/NG 改稿） */
const TELEPROMPTER_CHECKLIST = [
  '拍摄检查清单',
  '□ 开拍前热身 5 分钟：颈肩下颌放松 → 腹式呼吸 → 唇颤音 → 用本稿前两句带情绪试读',
  '□ 提词器几何自检：拍摄距离 ≥ 30 × 提词器宽度；文本区 2-3 行，视线固定在屏幕上 1/3 处',
  '□ 用真实稿件试录 20 秒回看：听是否赶、停顿是否落地、眼神是否追字',
  '□ 每条开拍先报条号，静止 1 秒再开口',
  '□ 开场 hook 至少拍 3 条备选',
  '□ 同一段连 NG 3 次就停下改稿——是稿的问题，不是你的问题',
] as const

const EMPHASIS_SKIP_RE = new RegExp(EMPHASIS_SKIP_WORDS.join('|'), 'gu')

/**
 * 重音关键词启发式：数字优先（音高上扬说数字有注意定向效应）；否则取 CJK 连续段按虚词/高频动词
 * 边界切块、再剔除常用非名词双字词，取首个 ≥2 字剩余块（截 5 字近似专名）。找不到返回空串（该句不加重音）。
 */
function findTeleprompterEmphasis(sentence: string): string {
  const num = sentence.match(TELEPROMPTER_NUMBER_RE)
  if (num) return num[0]
  for (const run of sentence.match(/\p{Script=Han}+/gu) ?? []) {
    const chunks: string[] = []
    let chunk = ''
    for (const char of run) {
      if (EMPHASIS_BOUNDARY_CHARS.has(char)) {
        if (chunk !== '') chunks.push(chunk)
        chunk = ''
      } else chunk += char
    }
    if (chunk !== '') chunks.push(chunk)
    for (const candidate of chunks) {
      for (const piece of candidate.split(EMPHASIS_SKIP_RE)) {
        if (piece.length >= 2) return piece.slice(0, 5)
      }
    }
  }
  return ''
}

/** 超过一口气上限的无标点段按原子簇贪心切片（每片 ≤16 字，数字+单位与『重音』不拆） */
function splitClusterPieces(segment: string): string[] {
  if (countSpeechUnits(segment) <= TELEPROMPTER_LINE_MAX_UNITS) return [segment]
  const clusters = segment.match(TELEPROMPTER_CLUSTER_RE) ?? [segment]
  const pieces: string[] = []
  let current = ''
  for (const cluster of clusters) {
    const candidate = current + cluster
    if (current !== '' && countSpeechUnits(candidate) > TELEPROMPTER_LINE_MAX_UNITS) {
      pieces.push(current)
      current = cluster
    } else current = candidate
  }
  if (current !== '') pieces.push(current)
  return pieces
}

/**
 * 镜头台词 → 提词稿正文行：按气口分行（每行 ≤16 字，标点处断行，段落=镜头），
 * marks 开启时注入表演标记，每句 ≤2 个，优先级 //（句间大停顿）> ∨（气口，长段的物理刚需）>
 * 『』（重音，每句 ≤1）> /（逗号小停顿）。调研 §4.1 表序为 ///-『』-∨，此处把 ∨ 提到重音前：
 * >16 字无标点段不标换气点会直接憋气，重音是锦上添花。
 */
function renderTeleprompterBody(script: string, marks: boolean): string[] {
  const normalized = script.replace(/\s+/g, ' ').trim()
  const sentences = normalized.split(/(?<=[。！？!?])/).map((part) => part.trim()).filter(Boolean)
  const lines: string[] = []
  for (const sentence of sentences) {
    let budget = marks ? TELEPROMPTER_MARKS_PER_SENTENCE : 0
    let useEndPause = false
    if (/[。！？!?]$/.test(sentence) && budget > 0) {
      useEndPause = true
      budget -= 1
    }
    const segments = sentence.split(/(?<=[，、；：,;:])/).map((part) => part.trim()).filter(Boolean)
    const breaksNeeded = segments.reduce((sum, segment) => sum + Math.max(0, splitClusterPieces(segment).length - 1), 0)
    let breathAllowed = 0
    if (budget > 0 && breaksNeeded > 0) {
      breathAllowed = Math.min(budget, breaksNeeded)
      budget -= breathAllowed
    }
    if (budget > 0) {
      const keyword = findTeleprompterEmphasis(sentence)
      const at = keyword === '' ? -1 : segments.findIndex((segment) => segment.includes(keyword))
      if (at !== -1) {
        segments[at] = segments[at].replace(keyword, `『${keyword}』`)
        budget -= 1
      }
    }
    if (budget > 0) {
      const at = segments.findIndex((segment) => /[，、,]$/.test(segment))
      if (at !== -1) {
        segments[at] = `${segments[at]}/`
        budget -= 1
      }
    }
    // 原子化：>16 字段的非末片强制断行（有 ∨ 预算则在断点标气口），其余段可与相邻贪心合并
    const atoms: Array<{ text: string; hardBreak: boolean }> = []
    let breathUsed = 0
    for (const segment of segments) {
      const pieces = splitClusterPieces(segment)
      pieces.forEach((piece, index) => {
        const last = index === pieces.length - 1
        let text = piece
        if (!last && breathUsed < breathAllowed) {
          text = `${piece}∨`
          breathUsed += 1
        }
        atoms.push({ text, hardBreak: !last })
      })
    }
    if (useEndPause && atoms.length > 0) atoms[atoms.length - 1].text += '//'
    let current = ''
    for (const atom of atoms) {
      const candidate = current === '' ? atom.text : current + atom.text
      if (current !== '' && countSpeechUnits(candidate) > TELEPROMPTER_LINE_MAX_UNITS) {
        lines.push(current)
        current = atom.text
      } else current = candidate
      if (atom.hardBreak) {
        lines.push(current)
        current = ''
      }
    }
    if (current !== '') lines.push(current)
  }
  return lines.length > 0 ? lines : [script.trim()]
}

export function projectToTeleprompter(project: Project, options: TeleprompterOptions = {}): string {
  const marks = options.marks ?? true
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const totalUnits = Math.round(project.shots.reduce((sum, shot) => sum + countSpeechUnits(shot.scriptText), 0))
  const speechSec = totalUnits / TELEPROMPTER_RATE_CPS
  const lines: string[] = [
    `《${project.title}》提词稿`,
    `镜头数：${project.shots.length} ｜ 总时长：约 ${formatTotalSeconds(totalSec)}`,
    `台词总字数：约 ${totalUnits} 字 ｜ 预计口播时长：约 ${formatTotalSeconds(speechSec)}（按 A-Roll 实拍 ${TELEPROMPTER_RATE_CPS} 字/秒）`,
    `提词器滚速 ≈ ${TELEPROMPTER_SCROLL_CPM} 字/分，建议设为自然语速的 90%（每行 12-16 字 = 一口气）`,
  ]
  if (marks) lines.push('标记说明：// 大停顿 ｜ / 小停顿 ｜ 『』重音 ｜ ∨ 换气')
  lines.push('────────────────────', '')
  for (const shot of project.shots) {
    const script = shot.scriptText.trim()
    if (shot.rollType !== 'a-roll' && !script) continue
    if (!script) {
      lines.push(shotMarker(shot), '（本镜头暂无台词）', '')
      continue
    }
    lines.push(shotMarker(shot), ...renderTeleprompterBody(script, marks), '')
  }
  const sources = collectAllSources(project)
  if (sources.length) {
    lines.push('参考来源')
    sources.forEach((source, index) => {
      lines.push(`${index + 1}. ${source.title || source.url}${source.title && source.url ? `（${source.url}）` : ''}`)
    })
    lines.push('')
  }
  lines.push(...TELEPROMPTER_CHECKLIST, '')
  return lines.join('\n')
}

/** 导出 SRT：委托 lib/subtitle-export 的统一 cue 管线（Netflix 简中纪律：833ms 最短停留、
 *  16 字行长（竖屏 13）、CPS≤9、反闪跳间隔贴齐；有词级时间戳按意群切条，无配音数据时
 *  整段台词一条 cue 回退，时间轴仍按镜头时长累计）。签名与输出语义不变：标准 SRT 文本、
 *  无 BOM、序号从 1 连续、空项目输出空串。旧的 40 字折行本地实现已被统一管线取代。 */
export function projectToSrt(project: Project): string {
  return toSrt(buildSubtitleCues(project))
}

function renderSourceLines(source: ScienceSource): string[] {
  const lines = [`- **${source.title || '（未命名信源）'}**${source.url ? ` — ${source.url}` : ''}`]
  if (source.note) lines.push(`  - 备注：${source.note}`)
  lines.push(`  - 核查状态：${source.status || 'unverified'}`)
  return lines
}

export function projectToSourcesMarkdown(project: Project): string {
  const projectSources = readScienceSources(project)
  const shotGroups = project.shots
    .map((shot) => ({ shot, sources: readScienceSources(shot) }))
    .filter((group) => group.sources.length > 0)
  const all = [...projectSources, ...shotGroups.flatMap((group) => group.sources)]
  const lines: string[] = [`# 《${project.title}》科普信源清单`, '']
  if (all.length === 0) {
    lines.push('> 本项目暂未录入任何科普信源。在镜头的科普核查信息中补充信源（标题 / 链接 / 备注 / 核查状态）后重新导出，即可生成完整清单。', '')
  } else {
    if (projectSources.length) {
      lines.push('## 项目级信源', '')
      for (const source of projectSources) lines.push(...renderSourceLines(source))
      lines.push('')
    }
    for (const { shot, sources } of shotGroups) {
      lines.push(`## 镜头 ${padSequence(shot.sequence)} · ${shot.rollType.toUpperCase()}`, '')
      for (const source of sources) lines.push(...renderSourceLines(source))
      lines.push('')
    }
  }
  const stats = { verified: 0, unverified: 0, disputed: 0 }
  for (const source of all) {
    if (source.status === 'verified') stats.verified += 1
    else if (source.status === 'disputed') stats.disputed += 1
    else stats.unverified += 1
  }
  lines.push(
    '## 核查状态统计',
    '',
    `- 已核实 verified：${stats.verified} 条`,
    `- 未核实 unverified：${stats.unverified} 条`,
    `- 有争议 disputed：${stats.disputed} 条`,
    `- 合计：${all.length} 条`,
    '',
  )
  return lines.join('\n')
}

// ---------- 生产文档三件套：QC 体检报告 / 节拍单 / 配音稿 ----------

/** 与 qc-rules 内部评分权重一致（qc-rules 未导出权重，此处镜像一份用于维度小计） */
const QC_WEIGHTS: Record<QcSeverity, number> = { error: 8, warn: 3, info: 1 }
const QC_SEVERITY_TEXT: Record<QcSeverity, string> = { error: '错误', warn: '警告', info: '提示' }
const QC_SEVERITY_ORDER: QcSeverity[] = ['error', 'warn', 'info']

/** 与 qc-rules 语速基准一致：4.5 字/秒 ±35% 为可读区间 */
const NARRATION_CHARS_PER_SECOND = 4.5
const NARRATION_RATE_TOLERANCE = 0.35

function formatDateTime(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

/** 去掉空白、标点、符号后按字符计数（中文一字一拍的近似，与 qc-rules 同口径） */
function countScriptChars(text: string) {
  return text.replace(/[\s\p{P}\p{S}]/gu, '').length
}

/** markdown 表格单元格：压平换行、转义竖线，空值以「—」占位 */
function mdCell(value: string) {
  const flat = value.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim()
  return flat || '—'
}

export function projectToQcReportMarkdown(project: Project, context: QcContext = {}, generatedAt: Date = new Date()): string {
  const report = runQcReport(project, context)
  const { summary } = report
  const lines: string[] = [
    `# 《${project.title}》QC 体检报告`,
    '',
    `- 总分：**${summary.score} / 100**`,
    `- 问题统计：错误 ${summary.errors} ｜ 警告 ${summary.warnings} ｜ 提示 ${summary.infos}`,
    `- 生成时间：${formatDateTime(generatedAt)}`,
    '',
    '## 各维度得分',
    '',
    '| 维度 | 得分 | 错误 | 警告 | 提示 |',
    '| --- | --- | --- | --- | --- |',
  ]
  for (const section of report.sections) {
    const counts: Record<QcSeverity, number> = { error: 0, warn: 0, info: 0 }
    for (const issue of section.issues) counts[issue.severity] += 1
    const deduction = counts.error * QC_WEIGHTS.error + counts.warn * QC_WEIGHTS.warn + counts.info * QC_WEIGHTS.info
    lines.push(`| ${section.title} | ${Math.max(0, 100 - deduction)} | ${counts.error} | ${counts.warn} | ${counts.info} |`)
  }
  lines.push('', '## 问题清单（按严重度）', '')
  const allIssues = report.sections.flatMap((section) => section.issues)
  if (!allIssues.length) {
    lines.push('未发现任何问题，可以进入生产。', '')
  } else {
    for (const severity of QC_SEVERITY_ORDER) {
      const group = allIssues.filter((issue) => issue.severity === severity)
      if (!group.length) continue
      lines.push(`### ${QC_SEVERITY_TEXT[severity]}（${group.length}）`, '')
      for (const issue of group) {
        lines.push(`- **${issue.rule}** ｜ ${issue.location} ｜ ${issue.message}`, `  - 修复提示：${issue.fixHint}`)
      }
      lines.push('')
    }
  }
  return lines.join('\n')
}

const BEAT_ACTION_TEXT: Record<BeatEvent['action'], string> = {
  enter: '入场',
  emphasize: '强调',
  exit: '退场',
  camera: '运镜',
  swap: '替换',
  count: '计数',
  draw: '描画',
}

/** 节拍时间 mm:ss.mmm（atMs 相对镜头/配音起点） */
function beatTimestamp(ms: number) {
  const total = Math.max(0, Math.round(ms))
  const minutes = Math.floor(total / 60_000)
  const seconds = Math.floor((total % 60_000) / 1000)
  const milliseconds = total % 1000
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(3, '0')}`
}

export function projectToBeatSheetMarkdown(project: Project): string {
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const lines: string[] = [
    `# 《${project.title}》节拍单`,
    '',
    `镜头数：${project.shots.length} ｜ 总时长：约 ${formatTotalSeconds(totalSec)}`,
    '',
    '> 节拍时间为镜头内相对时间（mm:ss.mmm，相对镜头/配音起点）。',
    '',
  ]
  for (const shot of project.shots) {
    const script = shot.scriptText.replace(/\s+/g, ' ').trim()
    const beats = [...(shot.beats ?? [])].sort((a, b) => a.atMs - b.atMs)
    lines.push(
      `## 镜头 ${padSequence(shot.sequence)} · ${shot.rollType.toUpperCase()} · ${formatShotDuration(shot.durationSec)}`,
      '',
      `- 台词：${script || '（无台词）'}`,
      `- 词数：${countScriptChars(script)} 字`,
    )
    if (!beats.length) {
      lines.push('- 节拍：未编排', '')
      continue
    }
    lines.push(`- 节拍：共 ${beats.length} 拍`, '', '| 时间 | 动作 | 目标 | 预设 | 备注 |', '| --- | --- | --- | --- | --- |')
    for (const beat of beats) {
      lines.push(`| ${beatTimestamp(beat.atMs)} | ${BEAT_ACTION_TEXT[beat.action]} | ${mdCell(beat.target)} | ${mdCell(beat.presetId)} | ${mdCell(beat.note)} |`)
    }
    lines.push('')
  }
  return lines.join('\n')
}

/** 按标点意群分行：句末标点（。！？；… ! ? ;）后断行，段内空白压平 */
function splitNarrationLines(text: string): string[] {
  return text
    .split(/(?<=[。！？；…!?;])\s*|\n+/)
    .map((segment) => segment.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
}

/** 语速提示 = 字数 ÷ 时长，按 4.5 字/秒 ±35% 判偏快/偏慢 */
function narrationPaceHint(chars: number, durationSec: number): string {
  if (durationSec <= 0) return '语速 —'
  const rate = chars / durationSec
  const low = NARRATION_CHARS_PER_SECOND * (1 - NARRATION_RATE_TOLERANCE)
  const high = NARRATION_CHARS_PER_SECOND * (1 + NARRATION_RATE_TOLERANCE)
  const label = rate > high ? '偏快' : rate < low ? '偏慢' : '适中'
  return `≈${rate.toFixed(1)} 字/秒 · ${label}`
}

export function projectToNarrationScriptMarkdown(project: Project): string {
  const spoken = project.shots
    .map((shot) => ({ shot, text: shot.scriptText.trim(), chars: countScriptChars(shot.scriptText) }))
    .filter((entry) => entry.text)
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const totalChars = spoken.reduce((sum, entry) => sum + entry.chars, 0)
  const lines: string[] = [
    `# 《${project.title}》真人配音稿`,
    '',
    `镜头数：${project.shots.length} ｜ 有台词镜头：${spoken.length} ｜ 语速基准：${NARRATION_CHARS_PER_SECOND} 字/秒`,
    '',
  ]
  if (!spoken.length) {
    lines.push('> 本项目暂无台词。为镜头补写台词后重新导出，即可生成可朗读的配音稿。', '')
  }
  for (const { shot, text, chars } of spoken) {
    lines.push(
      `## 镜头 ${padSequence(shot.sequence)} ｜ 预计 ${formatShotDuration(shot.durationSec)} ｜ ${chars} 字 ｜ ${narrationPaceHint(chars, shot.durationSec)}`,
      '',
      ...splitNarrationLines(text),
      '',
    )
  }
  const spokenSec = spoken.reduce((sum, entry) => sum + entry.shot.durationSec, 0)
  lines.push('---', '', `- 台词总字数：${totalChars} 字`, `- 全片总时长：约 ${formatTotalSeconds(totalSec)}`)
  if (spokenSec > 0) lines.push(`- 有台词镜头平均语速：≈${(totalChars / spokenSec).toFixed(1)} 字/秒`)
  lines.push('')
  return lines.join('\n')
}

// ---------- AI 生成内容披露：《人工智能生成合成内容标识办法》(2025-09-01 施行) + 强制国标 GB 45438-2025 ----------
// 设计依据 docs/research/2026-07-20-AI伪影与事实核查调研.md §5.3（manifest 隐式标识先行 + ai-disclosure.md 合规自查清单）。

type AiDisclosureStats = {
  /** 含 AI 生成素材的镜头（任一素材版本 generator ≠ manual 即命中）及其去重生成器名 */
  aiShots: { sequence: number; generators: string[] }[]
  aiGeneratedShotCount: number
  totalShotCount: number
  note: string
}

function collectAiDisclosure(project: Project): AiDisclosureStats {
  const aiShots = project.shots
    .map((shot) => ({
      sequence: shot.sequence,
      generators: [...new Set(
        shot.assetVersions
          .map((version) => version.generator.trim())
          .filter((generator) => generator && generator !== 'manual'),
      )].sort(),
    }))
    .filter((item) => item.generators.length > 0)
  const totalShotCount = project.shots.length
  const note = aiShots.length === 0
    ? '未检出 AI 生成素材：全部素材版本均为人工制作或手动上传（generator=manual）。'
    : `共 ${totalShotCount} 个镜头，其中 ${aiShots.length} 个含 AI 生成素材；发布前须按《人工智能生成合成内容标识办法》在视频起始画面加显式标识（持续不少于 2 秒），并在发布平台主动声明。`
  return { aiShots, aiGeneratedShotCount: aiShots.length, totalShotCount, note }
}

/** 平台标识义务一句话清单（2025-09 起国内平台细则与 YouTube 现行政策） */
const PLATFORM_DISCLOSURE_DUTIES = [
  '- **抖音**：发布页「高级设置 → 发文助手自主声明」勾选「内容由 AI 生成」，主动声明；未标识的 AI 内容会被限流，多次违规可能封号。',
  '- **视频号**：发布页「添加声明」中勾选「AI 创作声明」；平台检测到疑似 AI 内容会提示补充标识并二次审核。',
  '- **B 站**：投稿时使用创作声明中的「包含 AI 生成内容」选项主动声明；平台可对未声明内容补充标识，禁止删除、篡改或隐匿标识。',
  '- **YouTube**：仅当内容为照片级真实（以假乱真的真实人物 / 事件 / 场景）时，须在 Studio「Altered content」中申报；明显风格化动画通常豁免，但不得错误申报。',
] as const

export function projectToAiDisclosureMarkdown(project: Project): string {
  const stats = collectAiDisclosure(project)
  const lines: string[] = [`# 《${project.title}》AI 生成内容披露`, '']
  if (stats.aiGeneratedShotCount === 0) {
    lines.push('> 本项目未检出 AI 生成素材，全部素材为人工制作或手动上传（素材版本 generator=manual）。若后续引入 AI 生成素材，请重新导出本清单。', '')
  } else {
    lines.push(
      `- 镜头总数：${stats.totalShotCount} 个`,
      `- 含 AI 生成素材的镜头：${stats.aiGeneratedShotCount} 个`,
      '',
      '## 逐镜头明细',
      '',
      ...stats.aiShots.map((item) => `- 镜头 ${padSequence(item.sequence)}：生成器 ${item.generators.join('、')}`),
      '',
    )
  }
  lines.push(
    '## 发布平台标识义务清单',
    '',
    ...PLATFORM_DISCLOSURE_DUTIES,
    '',
    '## 显式标识要求（《人工智能生成合成内容标识办法》2025-09-01 施行 · GB 45438-2025）',
    '',
    '- 视频起始画面添加文字提示，须同时包含「人工智能」或「AI」与「生成」和/或「合成」要素；',
    '- 标识置于画面边或角，字型清晰可辨，文字高度不低于画面最短边长度的 5%；',
    '- 正常播放速度下，标识持续时间不少于 2 秒；',
    '- 发布时使用平台声明功能主动声明，不得删除、篡改、伪造或隐匿标识。',
    '',
  )
  return lines.join('\n')
}

const ZIP_EXPORT_FILES = ['teleprompter.txt', 'subtitles.srt', 'sources.md', 'shots.csv'] as const

export async function exportProjectZip(projectId: string) {
  const project = await getProject(projectId)
  const zip = new JSZip()
  const disclosure = collectAiDisclosure(project)
  // exports 列表保持不变（既有导入方按它枚举四件套）；aiDisclosure 为新增只读元数据，充当隐式标识的雏形
  zip.file('manifest.json', JSON.stringify({
    format: 'codex-storyboard',
    version: '1.0',
    projectId,
    exportedAt: new Date().toISOString(),
    exports: ZIP_EXPORT_FILES,
    aiDisclosure: { aiGeneratedShotCount: disclosure.aiGeneratedShotCount, totalShotCount: disclosure.totalShotCount, note: disclosure.note },
  }, null, 2))
  zip.file('teleprompter.txt', projectToTeleprompter(project))
  zip.file('subtitles.srt', projectToSrt(project))
  zip.file('sources.md', projectToSourcesMarkdown(project))
  zip.file('shots.csv', projectToCsv(project))
  zip.file('ai-disclosure.md', projectToAiDisclosureMarkdown(project))
  const folder = zip.folder('project')!
  await addDirectory(folder, getProjectDir(projectId))
  return { fileName: `${project.title.replace(/[^\p{L}\p{N}_-]+/gu,'-') || project.id}.zip`, buffer: await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }) }
}

export function projectToCsv(project: Project) {
  const rows = [['序号','镜头','媒体','时长','台词文案','画面描述','生成方式','备注'], ...project.shots.map((shot) => [shot.sequence,shot.rollType,shot.mediaType,shot.durationSec,shot.scriptText,shot.visualPrompt,shot.generationMethod,shot.notes])]
  return '\uFEFF' + rows.map((row) => row.map((value) => `"${String(value).replaceAll('"','""')}"`).join(',')).join('\r\n')
}

export async function importProjectZip(buffer: Buffer) {
  await ensureDataRoot()
  const zip = await JSZip.loadAsync(buffer)
  const projectEntry = zip.file('project/project.json')
  if (!projectEntry) throw new Error('压缩包缺少 project/project.json')
  const original = ProjectSchema.parse(JSON.parse(await projectEntry.async('text')))
  const id = `project_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const root = getProjectDir(id)
  await mkdir(root, { recursive: true })
  for (const entry of Object.values(zip.files)) {
    if (entry.dir || !entry.name.startsWith('project/') || entry.name === 'project/project.json') continue
    const relative = entry.name.slice('project/'.length)
    if (!relative || relative.split('/').includes('..')) continue
    const target = resolveInside(root, relative)
    await mkdir(path.dirname(target), { recursive: true })
    let data = Buffer.from(await entry.async('uint8array'))
    if (relative.startsWith('tasks/') && relative.endsWith('.json')) {
      try { const task = JSON.parse(data.toString('utf8')); data = Buffer.from(JSON.stringify({ ...task, projectId: id }, null, 2)) } catch { /* preserve unreadable history */ }
    }
    await writeFile(target, data)
  }
  const now = new Date().toISOString()
  const project = ProjectSchema.parse({ ...original, id, title: `${original.title}（导入）`, createdAt: now, updatedAt: now })
  await atomicWriteJson(path.join(root, 'project.json'), project)
  return project
}
