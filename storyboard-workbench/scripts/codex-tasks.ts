import { stat } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { z } from 'zod'
import { ProjectStyleMetaSchema, ShotMotionSchema, TaskCastMemberSchema, type GenerationTask } from '@/lib/contracts'
import { castToPromptLines } from '@/lib/cast-utils'
import { claimNextTask, completeExternalTask, failTask, listTasks } from '@/lib/task-store'
import { getProjectDir, listProjects } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'

// ===== 纯格式化函数(无 IO,供 CLI 与 tests/lib/codex-cli-format.test.ts 共用) =====

const STYLE_SUFFIX_PREVIEW_CHARS = 80

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
}

const readText = (value: unknown) => (typeof value === 'string' ? value : '')
const readNumber = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) ? value : undefined)

/** 任务允许写入的目录(相对项目目录):final-render → renders/,asset → assets/<shot-id>/ */
export function allowedWriteDir(task: Pick<GenerationTask, 'kind' | 'shotId'>): string {
  if (task.kind === 'final-render') return 'renders/'
  return task.shotId ? `assets/${task.shotId}/` : '(任务无 shotId,输出位置见 docs/CODEX_TASK_PROTOCOL.md)'
}

/** list 输出行:一条任务的机读摘要(shotId 缺失的 final-render 用空串占位,保持列稳定) */
export function formatTaskBrief(task: GenerationTask, projectTitle = '') {
  return {
    project: projectTitle,
    projectId: task.projectId,
    taskId: task.id,
    shotId: task.shotId ?? '',
    kind: task.kind,
    executor: task.executor,
    status: task.status,
  }
}

/** show 输出:任务全文的人读格式。所有 input 字段缺省容错——final-render 的自由形状 input 同样能打印 */
export function formatTaskDetail(task: GenerationTask): string {
  const input = asRecord(task.input)
  const lines: string[] = []
  lines.push(`任务 ${task.id}  [${task.kind} / ${task.executor} / ${task.status}]  attempt ${task.attempt}/${task.maxAttempts}`)
  lines.push(`项目 ${task.projectId}${task.shotId ? `  镜头 ${task.shotId}` : ''}`)

  const basics: string[] = []
  const aspect = readText(input.aspectRatio)
  if (aspect) basics.push(`比例 ${aspect}`)
  const duration = readNumber(input.durationSec)
  if (duration !== undefined) basics.push(`时长 ${duration}s`)
  const rollType = readText(input.rollType)
  const mediaType = readText(input.mediaType)
  if (rollType || mediaType) basics.push(`类型 ${[rollType, mediaType].filter(Boolean).join(' / ')}`)
  if (basics.length > 0) lines.push(basics.join('  '))
  lines.push(`允许写入 ${allowedWriteDir(task)}(相对项目目录,禁止其他位置)`)

  const rejection = readText(input.rejectionReason).trim()
  if (rejection) lines.push('', `[驳回原因 rejectionReason|置顶处理,先针对性修正] ${rejection}`)
  if (task.error) lines.push('', `[上次失败 error] ${task.error}`)

  const script = readText(input.scriptText).trim()
  if (script) lines.push('', '[台词 scriptText]', script)
  const visual = readText(input.visualPrompt).trim()
  if (visual) lines.push('', '[画面提示词 visualPrompt]', visual)
  const notes = readText(input.notes).trim()
  if (notes) lines.push('', '[备注 notes]', notes)

  const cast = z.array(TaskCastMemberSchema).catch([]).parse(input.cast)
  const castLines = castToPromptLines(cast)
  if (castLines.length > 0) {
    lines.push('', `[角色外观锁定 cast ×${castLines.length}](画面中出现的角色必须符合,逐条落实)`)
    for (const line of castLines) lines.push(`- ${line}`)
  }

  const styleParsed = ProjectStyleMetaSchema.safeParse(input.style)
  if (styleParsed.success) {
    const style = styleParsed.data
    lines.push('', '[风格快照 style]')
    lines.push(`styleId: ${style.styleId || '(未设置)'}${style.name ? `(${style.name})` : ''}`)
    const suffix = style.promptKit?.styleSuffix?.trim() ?? ''
    if (suffix) {
      const preview = suffix.length > STYLE_SUFFIX_PREVIEW_CHARS
        ? `${suffix.slice(0, STYLE_SUFFIX_PREVIEW_CHARS)}…(共 ${suffix.length} 字,全文见任务 JSON)`
        : suffix
      lines.push(`styleSuffix(逐字拼接,禁止改写;前 ${STYLE_SUFFIX_PREVIEW_CHARS} 字): ${preview}`)
    }
    lines.push(`palette: bg ${style.palette.bg} / primary ${style.palette.primary} / secondary ${style.palette.secondary} / accent ${style.palette.accent.join(', ')}`)
    if (style.mood.length > 0) lines.push(`mood: ${style.mood.join(' / ')}`)
    const banned = style.promptKit?.bannedWords ?? []
    if (banned.length > 0) lines.push(`禁词 bannedWords: ${banned.join(', ')}`)
  }

  const motionParsed = ShotMotionSchema.safeParse(input.shotMotion)
  if (motionParsed.success) {
    const spec = motionParsed.data
    const slots = ([
      ['entrance', spec.entrance],
      ['emphasis', spec.emphasis],
      ['exit', spec.exit],
      ['transitionOut', spec.transitionOut],
      ['camera', spec.camera],
    ] as const).filter(([, value]) => value.trim() !== '')
    const seam = spec.seam
    const hasSeam = Boolean(seam && (seam.presetId || seam.intent))
    if (slots.length > 0 || hasSeam || spec.syncNotes.trim() !== '') {
      lines.push('', '[运动规格 shotMotion]')
      if (slots.length > 0) lines.push(slots.map(([key, value]) => `${key}=${value.trim()}`).join('  '))
      if (hasSeam && seam) lines.push(`seam: ${seam.presetId || '(未指定 presetId)'}${seam.intent ? `(intent=${seam.intent})` : ''}——存在时覆盖 transitionOut`)
      if (spec.syncNotes.trim() !== '') lines.push(`syncNotes: ${spec.syncNotes.trim()}`)
    }
  }

  const narration = asRecord(input.narration)
  const narrDurationMs = readNumber(narration.durationMs)
  if (narrDurationMs !== undefined) {
    const tailMs = readNumber(narration.tailMs) ?? 0
    const wordCount = Array.isArray(narration.words) ? narration.words.length : 0
    lines.push('', `[配音 narration] durationMs ${narrDurationMs} + tailMs ${tailMs} → 镜头时长 ${((narrDurationMs + tailMs) / 1000).toFixed(2)}s;词级时间戳 ${wordCount} 条(alignedBy=${readText(narration.alignedBy) || '未标注'})`)
  }

  const beatCount = Array.isArray(input.beats) ? input.beats.length : 0
  if (beatCount > 0) lines.push('', `[节拍单 beats] ${beatCount} 条(存在时动画调度必须按它执行,详见协议)`)

  const refs = Array.isArray(input.referenceAssets)
    ? input.referenceAssets.filter((item): item is string => typeof item === 'string' && item !== '')
    : []
  if (refs.length > 0) lines.push('', `[参考素材 referenceAssets] ${refs.join(', ')}(解析:项目 project.json → shots[].assetVersions[].id → relativePath,详见协议)`)

  const design = readText(input.design)
  const motionDoc = readText(input.motion)
  if (design !== '' || motionDoc !== '') {
    lines.push('', `[快照文档] design ${design.length} 字 / motion ${motionDoc.length} 字(全文在任务 JSON 的 input.design / input.motion,本命令不展开)`)
  }

  if (task.kind === 'final-render') {
    const sceneCount = Array.isArray(input.scenes) ? input.scenes.length : 0
    const title = readText(input.title)
    lines.push('', `[整片合成 final-render]${title ? ` ${title}` : ''} scenes ×${sceneCount}(逐场景运动/配音/beats 在 input.scenes[],输出写 renders/)`)
  }

  return lines.join('\n')
}

// ===== CLI 入口 =====

async function main() {
  const [command, ...args] = process.argv.slice(2)
  if (command === 'list') {
    const rows = []
    for (const project of await listProjects()) for (const task of await listTasks(project.id)) if (task.executor === 'codex' || task.executor === 'custom') rows.push(formatTaskBrief(task, project.title))
    console.log(JSON.stringify(rows, null, 2)); return
  }
  if (command === 'show') {
    const [projectId, taskId] = args
    if (!projectId || !taskId) throw new Error('用法：pnpm codex:tasks show <projectId> <taskId>')
    const task = (await listTasks(projectId)).find((item) => item.id === taskId)
    if (!task) throw new Error('任务不存在')
    console.log(formatTaskDetail(task)); return
  }
  if (command === 'claim-next') {
    const task = await claimNextTask(['codex', 'custom'])
    console.log(JSON.stringify(task, null, 2)); return
  }
  if (command === 'complete') {
    const [projectId, taskId, relativePath, mimeType] = args
    if (!projectId || !taskId || !relativePath || !mimeType) throw new Error('用法：pnpm codex:tasks complete <projectId> <taskId> <relativePath> <mimeType>')
    const file = resolveInside(getProjectDir(projectId), relativePath)
    const info = await stat(file)
    const task = await completeExternalTask(projectId, taskId, { relativePath: relativePath.replaceAll('\\','/'), mimeType, fileName: relativePath.split(/[\\/]/).at(-1) || taskId, fileSize: info.size, source: 'codex' })
    console.log(JSON.stringify(task, null, 2)); return
  }
  if (command === 'fail') {
    const [projectId, taskId, ...message] = args
    const task = (await listTasks(projectId)).find((item) => item.id === taskId)
    if (!task) throw new Error('任务不存在')
    console.log(JSON.stringify(await failTask(task, message.join(' ') || 'Codex 执行失败'), null, 2)); return
  }
  console.log('命令：list | show <projectId> <taskId> | claim-next | complete <projectId> <taskId> <relativePath> <mimeType> | fail <projectId> <taskId> <message>')
}

// 入口守卫:仅当本文件是被直接执行的脚本(tsx scripts/codex-tasks.ts)才跑 main,
// 测试 import 纯格式化函数时不触发 CLI。Windows 下盘符大小写可能不一致,按平台大小写不敏感比较。
const entryHref = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : ''
const isDirectRun = process.platform === 'win32'
  ? entryHref.toLowerCase() === import.meta.url.toLowerCase()
  : entryHref === import.meta.url
if (isDirectRun) main().catch((error) => { console.error(error instanceof Error ? error.message : error); process.exitCode = 1 })
