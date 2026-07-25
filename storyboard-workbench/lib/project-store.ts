import { randomUUID } from 'node:crypto'
import { cp, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  CreateProjectInputSchema,
  DEFAULT_DESIGN,
  EMPTY_SHOT_MOTION,
  ProjectSchema,
  ProjectStyleMetaSchema,
  type CreateProjectInput,
  type Project,
  type ProjectStyleMeta,
  type Shot,
} from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { DEFAULT_PROJECT_MOTION } from '@/lib/library/motion-constitution'
import { resolveInside, safeId } from '@/lib/path-safety'

export const DATA_ROOT = process.env.STORYBOARD_DATA_ROOT
  ? path.resolve(/* turbopackIgnore: true */ process.env.STORYBOARD_DATA_ROOT)
  : path.join(process.cwd(), '.storyboard-data')
export const PROJECTS_ROOT = path.join(DATA_ROOT, 'projects')
export const BACKUPS_ROOT = path.join(DATA_ROOT, 'backups')
export const TRASH_ROOT = path.join(DATA_ROOT, 'trash')

export async function ensureDataRoot() {
  await Promise.all([
    mkdir(PROJECTS_ROOT, { recursive: true }),
    mkdir(BACKUPS_ROOT, { recursive: true }),
  ])
}

export function getProjectDir(id: string) {
  return resolveInside(PROJECTS_ROOT, safeId(id))
}

export function getProjectFile(id: string) {
  return resolveInside(getProjectDir(id), 'project.json')
}

// ===== Windows 瞬时锁重试与 tmp 自愈 =====
// 疆域事实:Windows 杀软/搜索索引器会对刚写入或正被扫描的文件持有瞬时锁,此时 rename/rm
// 裸抛 EPERM/EACCES/EBUSY(graceful-fs 对 win32 rename 按 EACCES/EPERM 指数退避,上限 60 秒,
// 见 isaacs/node-graceful-fs#119;libuv#1981 与 npm/write-file-atomic#227 记录了同类现场)。
// 本实现与 task-store.retryTransientFs 同款语义:白名单错误码 5 次退避 10/40/160/640/1280ms
// (总 ~2.1s,把 graceful-fs 的 60s 上限收紧到秒级),穷尽后抛最后一次原始错误——写失败必须
// 暴露给调用方,绝不静默。task-store 依赖本模块,不能反向 import,故在此独立实现同款工具。
const TRANSIENT_FS_CODES = new Set(['EPERM', 'EACCES', 'EBUSY'])
const TRANSIENT_RETRY_DELAYS_MS = [10, 40, 160, 640, 1280]

function transientErrorCode(error: unknown): string | undefined {
  return typeof error === 'object' && error !== null && 'code' in error ? String((error as NodeJS.ErrnoException).code) : undefined
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** 仅对 EPERM/EACCES/EBUSY(Windows 瞬时锁)指数退避重试;其余错误码与穷尽后均抛原始错误。 */
async function retryTransientFs<T>(action: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await action()
    } catch (error) {
      if (!TRANSIENT_FS_CODES.has(transientErrorCode(error) ?? '') || attempt >= TRANSIENT_RETRY_DELAYS_MS.length) throw error
      await sleep(TRANSIENT_RETRY_DELAYS_MS[attempt])
    }
  }
}

/** rename 的瞬时锁重试版:白名单错误码退避重试,穷尽后抛原始错误(写失败必须暴露)。 */
export async function retryTransientRename(source: string, target: string): Promise<void> {
  await retryTransientFs(() => rename(source, target))
}

/**
 * 写 tmp → rename 覆盖目标的原子替换。tmp 名含 pid+时间戳+随机段:同进程同毫秒的并发写
 * 也不会共用同一 tmp(否则失败清理可能误删他人在途 tmp)。任何一步失败都尽力删掉本次 tmp
 * (force,清理失败不掩盖原错误),原错误原样上抛。
 */
async function atomicReplaceFile(file: string, data: string | Buffer) {
  const temporary = `${file}.${process.pid}.${Date.now()}.${randomUUID().slice(0, 8)}.tmp`
  try {
    await writeFile(temporary, data)
    await retryTransientRename(temporary, file)
  } catch (error) {
    await rm(temporary, { force: true }).catch(() => undefined)
    throw error
  }
}

/**
 * 清理目录内(单层,不递归)的 *.tmp 孤儿文件——原子写失败或进程中断可能留下残留。
 * 只删 mtime 早于 minAgeMs(默认 60s)的文件:并发 atomicWriteJson 在途的新鲜 tmp 不能碰,
 * 误删会让它的 rename 以 ENOENT 失败。尽力而为:单个删除失败(仍被占用)跳过不抛;
 * 目录不存在返回空数组。返回实际删除的绝对路径列表。供数据体检流程调用,本模块不自动触发。
 */
export async function sweepTmpFiles(dir: string, minAgeMs = 60_000): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => [])
  const cutoff = Date.now() - minAgeMs
  const removed: string[] = []
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.tmp')) continue
    const target = path.join(dir, entry.name)
    try {
      const info = await stat(target)
      if (info.mtimeMs > cutoff) continue
      await retryTransientFs(() => rm(target, { force: true }))
      removed.push(target)
    } catch {
      // 已消失或仍被占用:跳过,留给下一次体检
    }
  }
  return removed
}

export async function atomicWriteJson(file: string, value: unknown) {
  await mkdir(path.dirname(file), { recursive: true })
  await atomicReplaceFile(file, `${JSON.stringify(value, null, 2)}\n`)
}

export async function readJson(file: string): Promise<unknown> {
  return JSON.parse(await readFile(file, 'utf8'))
}

function createShot(index: number): Shot {
  const isARoll = index === 0 || index % 3 === 0
  return {
    id: `shot_${randomUUID().replaceAll('-', '').slice(0, 12)}`,
    sequence: index + 1,
    rollType: isARoll ? 'a-roll' : 'b-roll',
    mediaType: isARoll ? 'video' : index % 2 === 0 ? 'motion' : 'image',
    durationSec: isARoll ? 5 : 3,
    scriptText: '',
    visualPrompt: '',
    generationMethod: isARoll ? 'manual' : index % 2 === 0 ? 'remotion' : 'gpt-image',
    notes: '',
    motion: { ...EMPTY_SHOT_MOTION },
    assetVersions: [],
    taskStatus: 'idle',
    reviewStatus: 'unreviewed',
  }
}

export async function listProjects(): Promise<Project[]> {
  await ensureDataRoot()
  const entries = await readdir(PROJECTS_ROOT, { withFileTypes: true })
  const projects: Project[] = []
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    try {
      projects.push(ProjectSchema.parse(await readJson(path.join(PROJECTS_ROOT, entry.name, 'project.json'))))
    } catch {
      continue
    }
  }
  return projects.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function getProject(id: string): Promise<Project> {
  try {
    return ProjectSchema.parse(await readJson(getProjectFile(id)))
  } catch (error) {
    if (error instanceof AppError) throw error
    throw new AppError('PROJECT_NOT_FOUND', '项目不存在或数据已损坏', 404)
  }
}

export async function createProject(rawInput: CreateProjectInput): Promise<Project> {
  const input = CreateProjectInputSchema.parse(rawInput)
  await ensureDataRoot()
  const id = `project_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const now = new Date().toISOString()
  const project: Project = {
    version: '1.0',
    id,
    title: input.title,
    brief: input.brief,
    aspectRatio: input.aspectRatio,
    status: input.generateScript ? 'scripting' : 'draft',
    shots: Array.from({ length: input.shotCount }, (_, index) => createShot(index)),
    createdAt: now,
    updatedAt: now,
  }
  const dir = getProjectDir(id)
  await Promise.all([
    mkdir(path.join(dir, 'assets'), { recursive: true }),
    mkdir(path.join(dir, 'tasks', 'pending'), { recursive: true }),
    mkdir(path.join(dir, 'tasks', 'running'), { recursive: true }),
    mkdir(path.join(dir, 'tasks', 'completed'), { recursive: true }),
    mkdir(path.join(dir, 'tasks', 'failed'), { recursive: true }),
    mkdir(path.join(dir, 'renders'), { recursive: true }),
  ])
  await atomicWriteJson(getProjectFile(id), project)
  await writeFile(
    path.join(dir, 'DESIGN.md'),
    input.visualDirection ? `${DEFAULT_DESIGN}\n## 项目补充\n\n${input.visualDirection}\n` : DEFAULT_DESIGN,
    'utf8',
  )
  await writeFile(path.join(dir, 'MOTION.md'), DEFAULT_PROJECT_MOTION, 'utf8')
  return project
}

export async function updateProject(id: string, patch: Partial<Project>): Promise<Project> {
  const current = await getProject(id)
  const shots = (patch.shots ?? current.shots).map((shot, index) => ({ ...shot, sequence: index + 1 }))
  const updated = ProjectSchema.parse({
    ...current,
    ...patch,
    id: current.id,
    version: '1.0',
    shots,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  })
  // 覆盖写之前先做自动版本快照(内部节流,失败绝不阻断保存)
  await snapshotBeforeSave(id)
  await atomicWriteJson(getProjectFile(id), updated)
  return updated
}

export async function backupProject(id: string): Promise<string> {
  const source = getProjectDir(id)
  const backup = resolveInside(BACKUPS_ROOT, `${safeId(id)}-${Date.now()}`)
  await cp(source, backup, { recursive: true })
  return backup
}

export async function duplicateProject(id: string): Promise<Project> {
  const original = await getProject(id)
  const newId = `project_${randomUUID().replaceAll('-', '').slice(0, 16)}`
  const target = getProjectDir(newId)
  await cp(getProjectDir(id), target, { recursive: true })
  // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
  await retryTransientFs(() => rm(path.join(target, 'tasks'), { recursive: true, force: true }))
  await Promise.all(['pending','running','completed','failed'].map((state) => mkdir(path.join(target, 'tasks', state), { recursive: true })))
  const now = new Date().toISOString()
  const clone = ProjectSchema.parse({
    ...original,
    id: newId,
    title: `${original.title} 副本`,
    status: 'draft',
    shots: original.shots.map((shot) => ({ ...shot, taskStatus: 'idle' })),
    createdAt: now,
    updatedAt: now,
  })
  await atomicWriteJson(getProjectFile(newId), clone)
  return clone
}

export async function deleteProject(id: string) {
  await getProject(id)
  await backupProject(id)
  // rm 对 EPERM/EACCES/EBUSY(Windows 瞬时锁)退避重试;force 已宽容 ENOENT,语义不变
  await retryTransientFs(() => rm(getProjectDir(id), { recursive: true, force: true }))
}

export async function readDesign(id: string): Promise<string> {
  await getProject(id)
  return readFile(resolveInside(getProjectDir(id), 'DESIGN.md'), 'utf8')
}

export async function writeDesign(id: string, content: string) {
  await getProject(id)
  await atomicReplaceFile(resolveInside(getProjectDir(id), 'DESIGN.md'), content)
}

export async function readMotion(id: string): Promise<string> {
  await getProject(id)
  try {
    return await readFile(resolveInside(getProjectDir(id), 'MOTION.md'), 'utf8')
  } catch {
    // 旧项目没有 MOTION.md：落一份默认总纲，保证后续任务快照有内容
    await writeMotion(id, DEFAULT_PROJECT_MOTION)
    return DEFAULT_PROJECT_MOTION
  }
}

export async function writeMotion(id: string, content: string) {
  await getProject(id)
  await atomicReplaceFile(resolveInside(getProjectDir(id), 'MOTION.md'), content)
}

export async function readStyleMeta(id: string): Promise<ProjectStyleMeta | null> {
  await getProject(id)
  try {
    return ProjectStyleMetaSchema.parse(await readJson(resolveInside(getProjectDir(id), 'style.json')))
  } catch {
    return null
  }
}

export async function writeStyleMeta(id: string, meta: ProjectStyleMeta) {
  await getProject(id)
  await atomicWriteJson(resolveInside(getProjectDir(id), 'style.json'), ProjectStyleMetaSchema.parse(meta))
}

// ---------------- 自动版本快照(history) ----------------

const SNAPSHOT_INTERVAL_MS = 5 * 60 * 1000
const MAX_SNAPSHOTS_PER_PROJECT = 30
// 文件名形如 2026-07-20T07-19-00-123Z.json(Windows 文件名不允许 ":",时间戳统一用 "-" 连接)
const SNAPSHOT_NAME_PATTERN = /^(\d{4}-\d{2}-\d{2})T(\d{2})-(\d{2})-(\d{2})-(\d{3})Z(-before-restore)?\.json$/

// 每项目上次快照时间(ms)。仅进程内节流用;进程重启后由磁盘快照 mtime 兜底恢复。
const lastSnapshotAtByProject = new Map<string, number>()

export type ProjectSnapshotInfo = {
  file: string
  savedAt: string
  sizeBytes: number
  shotCount: number | null
}

export function getProjectHistoryDir(id: string) {
  return resolveInside(getProjectDir(id), 'history')
}

function snapshotFileName(date: Date, suffix = '') {
  return `${date.toISOString().replaceAll(':', '-').replace('.', '-')}${suffix}.json`
}

function parseSnapshotSavedAt(fileName: string): string | null {
  const match = SNAPSHOT_NAME_PATTERN.exec(fileName)
  if (!match) return null
  return `${match[1]}T${match[2]}:${match[3]}:${match[4]}.${match[5]}Z`
}

async function statOrNull(target: string) {
  try {
    return await stat(target)
  } catch {
    return null
  }
}

async function writeSnapshotFile(historyDir: string, fileName: string, data: string | Buffer) {
  await mkdir(historyDir, { recursive: true })
  await atomicReplaceFile(path.join(historyDir, fileName), data)
}

async function listSnapshotNames(historyDir: string): Promise<string[]> {
  try {
    return (await readdir(historyDir)).filter((name) => SNAPSHOT_NAME_PATTERN.test(name))
  } catch {
    return []
  }
}

async function pruneSnapshots(historyDir: string) {
  // 文件名以定长时间戳开头,字典序即时间序;超出上限删最旧
  const names = (await listSnapshotNames(historyDir)).sort()
  for (const name of names.slice(0, Math.max(0, names.length - MAX_SNAPSHOTS_PER_PROJECT))) {
    await rm(path.join(historyDir, name), { force: true })
  }
}

async function latestSnapshotMtimeMs(historyDir: string): Promise<number | null> {
  let latest: number | null = null
  for (const name of await listSnapshotNames(historyDir)) {
    const info = await statOrNull(path.join(historyDir, name))
    if (info && (latest === null || info.mtimeMs > latest)) latest = info.mtimeMs
  }
  return latest
}

/** 保存前自动快照:距上次快照 ≥5 分钟(或从无快照)时,把当前磁盘版本原样复制进 history/。任何失败只告警,不阻断保存。 */
async function snapshotBeforeSave(id: string) {
  try {
    const historyDir = getProjectHistoryDir(id)
    const now = Date.now()
    let last = lastSnapshotAtByProject.get(id)
    if (last === undefined) {
      // 进程重启后内存节流状态丢失:用磁盘上最新快照的 mtime 兜底
      const fromDisk = await latestSnapshotMtimeMs(historyDir)
      if (fromDisk !== null) {
        last = fromDisk
        lastSnapshotAtByProject.set(id, fromDisk)
      }
    }
    if (last !== undefined && now - last < SNAPSHOT_INTERVAL_MS) return
    const current = await readFile(getProjectFile(id))
    await writeSnapshotFile(historyDir, snapshotFileName(new Date(now)), current)
    lastSnapshotAtByProject.set(id, now)
    await pruneSnapshots(historyDir)
  } catch (error) {
    console.warn(`[project-store] 项目 ${id} 保存前快照失败(不阻断保存):`, error)
  }
}

export async function listProjectSnapshots(id: string): Promise<ProjectSnapshotInfo[]> {
  // 只要求项目目录存在,不要求 project.json 可解析——数据损坏时恰恰需要靠历史自救
  if (!(await statOrNull(getProjectDir(id)))) throw new AppError('PROJECT_NOT_FOUND', '项目不存在', 404)
  const historyDir = getProjectHistoryDir(id)
  const snapshots: ProjectSnapshotInfo[] = []
  for (const name of await listSnapshotNames(historyDir)) {
    const info = await statOrNull(path.join(historyDir, name))
    if (!info) continue
    let shotCount: number | null = null
    try {
      const parsed = JSON.parse(await readFile(path.join(historyDir, name), 'utf8')) as { shots?: unknown }
      if (Array.isArray(parsed.shots)) shotCount = parsed.shots.length
    } catch {
      // 快照本体损坏:shotCount 置空,列表仍可展示
    }
    snapshots.push({
      file: name,
      savedAt: parseSnapshotSavedAt(name) ?? info.mtime.toISOString(),
      sizeBytes: info.size,
      shotCount,
    })
  }
  return snapshots.sort((a, b) => b.savedAt.localeCompare(a.savedAt))
}

export async function restoreProjectSnapshot(id: string, fileName: string): Promise<Project> {
  if (!(await statOrNull(getProjectDir(id)))) throw new AppError('PROJECT_NOT_FOUND', '项目不存在', 404)
  if (!SNAPSHOT_NAME_PATTERN.test(fileName)) throw new AppError('INVALID_SNAPSHOT_FILE', '无效的快照文件名', 400)
  const historyDir = getProjectHistoryDir(id)
  const snapshotFile = resolveInside(historyDir, fileName)
  let raw: string
  try {
    raw = await readFile(snapshotFile, 'utf8')
  } catch {
    throw new AppError('SNAPSHOT_NOT_FOUND', '快照不存在', 404)
  }
  let restored: Project
  try {
    // id 强制回写为当前项目 id,防止历史文件与目录 id 不一致导致后续读取错乱
    restored = ProjectSchema.parse({ ...(JSON.parse(raw) as Record<string, unknown>), id: safeId(id) })
  } catch {
    throw new AppError('SNAPSHOT_CORRUPT', '快照数据损坏,无法回滚', 400)
  }
  // 回滚前把当前磁盘版本另存为 -before-restore 快照,给误回滚留退路;当前文件读不出来时仍允许回滚
  try {
    const current = await readFile(getProjectFile(id))
    await writeSnapshotFile(historyDir, snapshotFileName(new Date(), '-before-restore'), current)
    lastSnapshotAtByProject.set(id, Date.now())
    await pruneSnapshots(historyDir)
  } catch (error) {
    console.warn(`[project-store] 项目 ${id} 回滚前快照失败(继续回滚):`, error)
  }
  await atomicWriteJson(getProjectFile(id), restored)
  return restored
}

// ---------------- 回收站(软删除) ----------------

const MAX_TRASH_ENTRIES = 10
// 条目目录名形如 {projectId}-{Date.now()};贪婪匹配保证 id 自身含 "-数字" 时仍取最后一段为时间戳
const TRASH_ENTRY_PATTERN = /^(.+)-(\d{13,16})$/

export type TrashEntry = {
  entry: string
  projectId: string
  title: string | null
  deletedAt: string
}

function parseTrashEntryName(name: string): { projectId: string; deletedAtMs: number } | null {
  const match = TRASH_ENTRY_PATTERN.exec(name)
  if (!match) return null
  return { projectId: match[1], deletedAtMs: Number(match[2]) }
}

async function moveDirectory(source: string, target: string) {
  await mkdir(path.dirname(target), { recursive: true })
  try {
    await rename(source, target)
  } catch {
    // Windows 下目录被占用(杀毒/资源管理器句柄)时 rename 可能失败,退化为复制+删除
    await cp(source, target, { recursive: true })
    await rm(source, { recursive: true, force: true })
  }
}

async function listTrashEntryNames(): Promise<string[]> {
  try {
    return (await readdir(TRASH_ROOT, { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
  } catch {
    return []
  }
}

async function pruneTrash() {
  const names = await listTrashEntryNames()
  if (names.length <= MAX_TRASH_ENTRIES) return
  const entries: { name: string; deletedAtMs: number }[] = []
  for (const name of names) {
    let deletedAtMs = parseTrashEntryName(name)?.deletedAtMs
    if (deletedAtMs === undefined) deletedAtMs = (await statOrNull(path.join(TRASH_ROOT, name)))?.mtimeMs ?? 0
    entries.push({ name, deletedAtMs })
  }
  entries.sort((a, b) => a.deletedAtMs - b.deletedAtMs)
  for (const item of entries.slice(0, entries.length - MAX_TRASH_ENTRIES)) {
    await rm(path.join(TRASH_ROOT, item.name), { recursive: true, force: true })
  }
}

/** 软删除:项目目录整体移入回收站。回收站只保留最近 10 个条目,超出物理删除最旧。返回回收站条目名。 */
export async function trashProject(id: string): Promise<string> {
  const source = getProjectDir(id)
  if (!(await statOrNull(source))) throw new AppError('PROJECT_NOT_FOUND', '项目不存在', 404)
  const entryName = `${safeId(id)}-${Date.now()}`
  await moveDirectory(source, resolveInside(TRASH_ROOT, entryName))
  lastSnapshotAtByProject.delete(id)
  try {
    await pruneTrash()
  } catch (error) {
    console.warn('[project-store] 回收站清理失败(不影响删除):', error)
  }
  return entryName
}

export async function listTrash(): Promise<TrashEntry[]> {
  const entries: TrashEntry[] = []
  for (const name of await listTrashEntryNames()) {
    const parsed = parseTrashEntryName(name)
    let projectId = parsed?.projectId ?? name
    let title: string | null = null
    try {
      const project = JSON.parse(await readFile(path.join(TRASH_ROOT, name, 'project.json'), 'utf8')) as {
        id?: unknown
        title?: unknown
      }
      if (typeof project.id === 'string' && project.id) projectId = project.id
      if (typeof project.title === 'string') title = project.title
    } catch {
      // project.json 缺失或损坏:仍列出该条目,标题留空
    }
    const deletedAtMs = parsed?.deletedAtMs ?? (await statOrNull(path.join(TRASH_ROOT, name)))?.mtimeMs ?? 0
    entries.push({ entry: name, projectId, title, deletedAt: new Date(deletedAtMs).toISOString() })
  }
  return entries.sort((a, b) => b.deletedAt.localeCompare(a.deletedAt))
}

export async function restoreFromTrash(entryName: string): Promise<Project> {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{2,120}$/.test(entryName)) {
    throw new AppError('INVALID_TRASH_ENTRY', '无效的回收站条目名', 400)
  }
  const source = resolveInside(TRASH_ROOT, entryName)
  if (!(await statOrNull(source))) throw new AppError('TRASH_ENTRY_NOT_FOUND', '回收站中不存在该条目', 404)
  let project: Project
  try {
    project = ProjectSchema.parse(await readJson(path.join(source, 'project.json')))
  } catch {
    throw new AppError('TRASH_ENTRY_CORRUPT', '回收站条目数据损坏,无法恢复', 400)
  }
  let targetId = project.id
  if (await statOrNull(getProjectDir(targetId))) {
    // 原 id 已被占用:换带后缀的新 id 恢复
    targetId = safeId(`${project.id}-restored-${Date.now()}`)
  }
  await moveDirectory(source, getProjectDir(targetId))
  if (targetId === project.id) return project
  const renamed = ProjectSchema.parse({ ...project, id: targetId })
  await atomicWriteJson(getProjectFile(targetId), renamed)
  return renamed
}
