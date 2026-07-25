/**
 * 实现笔记机制（fablezhidao 模式 6「Implementation Notes」的产品化）。
 *
 * 无论访谈与计划多充分，总有未知的未知潜伏在执行深处：AI 生成脚本时改了镜头数、
 * 素材生成撞上模型限制换了构图、渲染端不支持某转场被迫降级……这些"偏离预期的
 * 现场决策"若不落盘，下个项目会在同一处再撞一次。本模块给偏离一个结构化落点：
 * 偏离点（何时/哪个阶段）→ 预期 → 实际 → 决策 → 待跟进。
 *
 * 存储：项目目录下独立的 implementation-notes.json（只新增文件，绝不碰 project.json）。
 * 韧性（本地优先）：文件不存在→空数组；JSON 损坏→空数组不抛错；数组里混入
 * 坏条目→丢弃坏条目保留好条目。追加为读-改-写整体覆盖（原子写），单人本地
 * 工作台的并发追加是可接受的 last-writer-wins。
 */
import { readFile } from 'node:fs/promises'
import { z } from 'zod'
import { resolveInside } from '@/lib/path-safety'
import { atomicWriteJson, getProjectDir } from '@/lib/project-store'

export interface DeviationNote {
  /** 记录时间（ISO 8601，由 appendDeviation 写入） */
  at: string
  /** 偏离发生的流水线阶段 */
  stage: 'script' | 'asset' | 'render' | 'assemble' | 'other'
  /** 预期：计划/契约里原本要发生什么 */
  expected: string
  /** 实际：疆域里真正发生了什么 */
  actual: string
  /** 决策：当场选了什么方案（偏保守），为什么 */
  decision: string
  /** 待跟进：留给复盘清账的尾巴（可选） */
  followUp?: string
}

const DeviationNoteSchema = z.object({
  at: z.string().min(1),
  stage: z.enum(['script', 'asset', 'render', 'assemble', 'other']),
  expected: z.string(),
  actual: z.string(),
  decision: z.string(),
  followUp: z.string().optional(),
})

const NOTES_FILE_NAME = 'implementation-notes.json'

function notesFile(projectId: string): string {
  // getProjectDir 内部已做 safeId + resolveInside，两层防御与 project-store 同款
  return resolveInside(getProjectDir(projectId), NOTES_FILE_NAME)
}

/**
 * 读取项目的全部偏离笔记。
 * 文件不存在返回 []；整文件 JSON 损坏返回 [] 且不抛错；顶层不是数组返回 []；
 * 数组中单条损坏（缺字段/类型不对）只丢弃该条——笔记是复盘辅料，任何损坏都不该
 * 阻塞工作台主流程。
 */
export async function readDeviations(projectId: string): Promise<DeviationNote[]> {
  let raw: string
  try {
    raw = await readFile(notesFile(projectId), 'utf8')
  } catch {
    return []
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return []
  }
  if (!Array.isArray(parsed)) return []
  return parsed.flatMap((item): DeviationNote[] => {
    const result = DeviationNoteSchema.safeParse(item)
    return result.success ? [result.data] : []
  })
}

/**
 * 追加一条偏离笔记（at 由本函数以当前时刻写入）。
 * 读-改-写 + 原子落盘；若既有文件已损坏，按 readDeviations 语义视为空账本重新起头
 * ——损坏历史无法救回，但绝不能因此丢掉当下这条记录。
 */
export async function appendDeviation(projectId: string, note: Omit<DeviationNote, 'at'>): Promise<void> {
  const existing = await readDeviations(projectId)
  // parse 兼做入参校验与剥除多余键，保证落盘形状恒定
  const appended = DeviationNoteSchema.parse({ ...note, at: new Date().toISOString() })
  await atomicWriteJson(notesFile(projectId), [...existing, appended])
}

const STAGE_LABELS: Record<DeviationNote['stage'], string> = {
  script: '脚本',
  asset: '素材',
  render: '渲染',
  assemble: '成片',
  other: '其他',
}

/**
 * 把偏离笔记渲染成人读的 Deviations 文档（fablezhidao 模式 6 的格式：
 * 偏离点 / 预期 / 实际 / 决策 / 待跟进），可直接贴进复盘或提案。
 */
export function renderNotesMarkdown(notes: DeviationNote[]): string {
  const lines: string[] = [
    '# Deviations（实现偏离笔记）',
    '',
    '> 执行偏离预期时的现场决策记录：撞到计划外的情况，选保守方案，记下来，继续走。',
    '> 复盘时逐条核对「待跟进」，把这里的教训写回下个项目的计划里。',
    '',
  ]
  if (notes.length === 0) {
    lines.push('（暂无偏离记录——到目前为止，执行与预期一致。）', '')
    return lines.join('\n')
  }
  notes.forEach((note, index) => {
    lines.push(
      `## ${index + 1}. 偏离点：${STAGE_LABELS[note.stage]}阶段（${note.stage}）· ${note.at}`,
      '',
      `- 预期：${note.expected}`,
      `- 实际：${note.actual}`,
      `- 决策：${note.decision}`,
    )
    if (note.followUp) lines.push(`- 待跟进：${note.followUp}`)
    lines.push('')
  })
  return lines.join('\n')
}
