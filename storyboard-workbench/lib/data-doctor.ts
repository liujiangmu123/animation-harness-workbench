/**
 * 数据体检(data doctor):只读扫描 .storyboard-data 数据目录,报告坏链、孤儿素材、
 * 悬空指针、远古任务、损坏 JSON 与体积分布。
 *
 * 铁律:本模块绝不自动修复、移动或删除任何文件——每个问题项附 fixHint 手动修复指引,
 * 处置永远由用户自己动手。消费方:GET /api/data-doctor(设置对话框「数据体检」卡)。
 *
 * 与 lib/project-store.ts 的关键差异:listProjects 对损坏的 project.json 静默跳过
 * (项目在列表中隐身),本模块直接枚举 projects/ 下的目录,专门把这类静默损坏显形。
 */
import type { Dirent } from 'node:fs'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { GenerationTaskSchema, ProjectSchema, type Project } from '@/lib/contracts'
import { BACKUPS_ROOT, DATA_ROOT, PROJECTS_ROOT } from '@/lib/project-store'

export type DataDoctorLevel = 'ok' | 'warn' | 'bad'

export type DataDoctorItem = {
  id: string
  level: DataDoctorLevel
  /** 项目标题(project.json 损坏时退化为目录名);全局检查固定为「全局」 */
  scope: string
  title: string
  detail: string
  /** 手动修复指引;体检只读,绝不代为修复或删除 */
  fixHint?: string
}

export type DataDoctorStats = {
  /** project.json 可正常解析的项目数 */
  projectCount: number
  /** project.json 缺失或损坏的项目目录数 */
  corruptProjectCount: number
  /** 全部项目 assets/ 的素材总体积(字节) */
  assetsBytes: number
  /** 未被任何素材版本或 BGM 引用的孤儿文件数与体积 */
  orphanFileCount: number
  orphanBytes: number
  backupCount: number
  backupsBytes: number
  projectsBytes: number
  logsBytes: number
  /** 数据根目录总体积(全部子目录与散文件) */
  totalBytes: number
}

export type DataDoctorReport = { items: DataDoctorItem[]; stats: DataDoctorStats }

/** running 任务超过 24 小时视为远古遗留(Worker 自愈阈值是 30 分钟,能活到 24 小时说明 Worker 长期没跑) */
const STALE_RUNNING_MS = 24 * 60 * 60 * 1000
/** fixHint 里路径清单最多展示条数 */
const PREVIEW_LIMIT = 5
/** 备份目录体量告警阈值:份数或总体积任一超限即 warn */
const BACKUP_WARN_COUNT = 20
const BACKUP_WARN_BYTES = 1024 * 1024 * 1024

/** 每项目附属 JSON(存在才检查,损坏只降级不阻断,见各 store 的容错读取) */
const PROJECT_AUX_JSON = ['retro.json', 'covers.json', 'characters.json', 'elements.json'] as const

// 以下路径协议与各 store 保持一致(不 import,避免把风格种子等重模块拖进扫描链路):
// lib/library-store.ts LIBRARY_ROOT、lib/sfx-library-store.ts SFX_INDEX_FILE、lib/series-store.ts SERIES_ROOT
const LIBRARY_DIR = path.join(DATA_ROOT, 'library')
const SFX_LIBRARY_DIR = path.join(DATA_ROOT, 'sfx-library')
const SERIES_DIR = path.join(DATA_ROOT, 'series')

const LEVEL_ORDER: Record<DataDoctorLevel, number> = { bad: 0, warn: 1, ok: 2 }

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${bytes} B`
}

function preview(list: string[]): string {
  const head = list.slice(0, PREVIEW_LIMIT).join('、')
  return list.length > PREVIEW_LIMIT ? `${head}(等共 ${list.length} 条,仅列前 ${PREVIEW_LIMIT} 条)` : head
}

async function statOrNull(target: string) {
  try {
    return await stat(target)
  } catch {
    return null
  }
}

async function readTextOrNull(file: string): Promise<string | null> {
  try {
    return await readFile(file, 'utf8')
  } catch {
    return null
  }
}

async function listSubdirs(root: string): Promise<string[]> {
  try {
    return (await readdir(root, { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
  } catch {
    return []
  }
}

/** 递归列出目录下全部文件(相对路径统一正斜杠);目录不存在返回空,不抛错 */
async function walkFiles(root: string, prefix = ''): Promise<Array<{ rel: string; size: number }>> {
  let entries
  try {
    entries = await readdir(root, { withFileTypes: true })
  } catch {
    return []
  }
  const files: Array<{ rel: string; size: number }> = []
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(path.join(root, entry.name), rel)))
    } else if (entry.isFile()) {
      const info = await statOrNull(path.join(root, entry.name))
      if (info) files.push({ rel, size: info.size })
    }
  }
  return files
}

async function dirSizeBytes(root: string): Promise<number> {
  return (await walkFiles(root)).reduce((sum, file) => sum + file.size, 0)
}

/** relativePath 落盘约定为正斜杠(asset-store);比较前统一,防手工编辑出反斜杠 */
function normalizeRel(value: string): string {
  return value.replaceAll('\\', '/')
}

type ProjectScanResult = { items: DataDoctorItem[]; assetsBytes: number; orphanFileCount: number; orphanBytes: number }

/** 单项目体检:素材坏链/孤儿/悬空指针/远古任务/附属 JSON。全部检查通过时给一条 ok 汇总项。 */
async function inspectProject(dirName: string, project: Project): Promise<ProjectScanResult> {
  const projectDir = path.join(PROJECTS_ROOT, dirName)
  const scope = project.title
  const problems: DataDoctorItem[] = []

  // —— 引用集合:全部素材版本 + 项目 BGM(bgm 文件也放在 assets/ 下,不入集会被误判孤儿)
  const referenced = new Set<string>()
  for (const shot of project.shots) {
    for (const version of shot.assetVersions) referenced.add(normalizeRel(version.relativePath))
  }
  if (project.bgm?.relativePath) referenced.add(normalizeRel(project.bgm.relativePath))

  // —— 检查 1(bad):assetVersions.relativePath 指向的文件缺失
  const missing: string[] = []
  for (const shot of project.shots) {
    for (const version of shot.assetVersions) {
      if (!(await statOrNull(path.join(projectDir, version.relativePath)))) {
        missing.push(`镜头${shot.sequence} ${normalizeRel(version.relativePath)}`)
      }
    }
  }
  if (missing.length) {
    problems.push({
      id: `asset-missing:${project.id}`,
      level: 'bad',
      scope,
      title: '素材版本引用的文件缺失',
      detail: `${missing.length} 个素材版本指向不存在的文件:${preview(missing)}`,
      fixHint:
        '文件本体已丢失,引用侧无法找回:在分镜编辑器中删除对应素材版本,或对该镜头重新生成/重新上传素材,使引用与磁盘一致。若 backups/ 里有该项目的近期备份,也可从备份目录把同名文件拷回原路径。',
    })
  }

  // —— 检查 2(warn):assets/ 下未被任何版本或 BGM 引用的孤儿文件
  const assetFiles = await walkFiles(path.join(projectDir, 'assets'))
  const assetsBytes = assetFiles.reduce((sum, file) => sum + file.size, 0)
  const orphans = assetFiles.filter((file) => !referenced.has(`assets/${file.rel}`))
  const orphanBytes = orphans.reduce((sum, file) => sum + file.size, 0)
  if (orphans.length) {
    problems.push({
      id: `asset-orphan:${project.id}`,
      level: 'warn',
      scope,
      title: '孤儿素材文件',
      detail: `assets/ 下有 ${orphans.length} 个文件(共 ${formatSize(orphanBytes)})不被任何素材版本或 BGM 引用,应用界面看不到它们`,
      fixHint: `确认无需保留后可安全手动删除(路径相对项目目录 ${dirName}):${preview(orphans.map((file) => `assets/${file.rel}`))}`,
    })
  }

  // —— 检查 3(bad):activeAssetId 指向不存在的素材版本
  const danglingActive = project.shots.filter(
    (shot) => shot.activeAssetId && !shot.assetVersions.some((version) => version.id === shot.activeAssetId),
  )
  if (danglingActive.length) {
    problems.push({
      id: `active-dangling:${project.id}`,
      level: 'bad',
      scope,
      title: '镜头选用素材指针悬空',
      detail: `${danglingActive.length} 个镜头的 activeAssetId 指向不存在的素材版本:${preview(danglingActive.map((shot) => `镜头${shot.sequence}`))}`,
      fixHint: '在分镜编辑器中为这些镜头重新选定一个现有素材版本(素材版本列表里点「选用」),保存后指针即恢复一致;没有可用版本时重新生成或上传一份。',
    })
  }

  // —— 检查 4(warn):coverAssetId 悬空
  if (
    project.coverAssetId &&
    !project.shots.some((shot) => shot.assetVersions.some((version) => version.id === project.coverAssetId))
  ) {
    problems.push({
      id: `cover-dangling:${project.id}`,
      level: 'warn',
      scope,
      title: '封面素材指针悬空',
      detail: `项目 coverAssetId(${project.coverAssetId})不在任何镜头的素材版本里,封面会回退为占位图`,
      fixHint: '在项目里对任意现有素材执行「设为封面」重新指定;不处理只影响封面展示,不影响生产链路。',
    })
  }

  // —— 检查 5(warn):tasks/running 里的远古任务(startedAt 超 24 小时)
  const runningDir = path.join(projectDir, 'tasks', 'running')
  const stale: string[] = []
  let runningNames: string[] = []
  try {
    runningNames = (await readdir(runningDir)).filter((name) => name.endsWith('.json'))
  } catch {
    // 目录不存在 = 没有 running 任务
  }
  for (const name of runningNames) {
    const raw = await readTextOrNull(path.join(runningDir, name))
    if (raw === null) continue
    let parsed
    try {
      parsed = GenerationTaskSchema.safeParse(JSON.parse(raw))
    } catch {
      continue // 损坏的任务文件不属于本检查(Worker 自愈扫描同样跳过)
    }
    if (!parsed.success) continue
    const task = parsed.data
    const startedMs = Date.parse(task.startedAt ?? task.createdAt)
    if (!Number.isFinite(startedMs)) continue
    const ageMs = Date.now() - startedMs
    if (ageMs > STALE_RUNNING_MS) stale.push(`${task.id}(已滞留约 ${Math.floor(ageMs / 3_600_000)} 小时)`)
  }
  if (stale.length) {
    problems.push({
      id: `task-stale:${project.id}`,
      level: 'warn',
      scope,
      title: 'running 目录存在远古任务',
      detail: `${stale.length} 个任务在 tasks/running/ 滞留超过 24 小时:${preview(stale)}。Worker 的自愈阈值是 30 分钟,滞留这么久通常说明 Worker 一直没在运行`,
      fixHint: '启动 Worker 后它的自愈扫描会自动把超时任务判为失败回收,无需手工动文件;也可以在任务面板对这些任务执行「取消」。',
    })
  }

  // —— 检查 6(warn):retro/covers/characters/elements JSON 损坏(存在但解析不了)
  const corruptAux: string[] = []
  for (const name of PROJECT_AUX_JSON) {
    const raw = await readTextOrNull(path.join(projectDir, name))
    if (raw === null) continue // 不存在 = 正常(按需创建)
    try {
      JSON.parse(raw)
    } catch {
      corruptAux.push(name)
    }
  }
  if (corruptAux.length) {
    problems.push({
      id: `aux-corrupt:${project.id}`,
      level: 'warn',
      scope,
      title: '附属 JSON 文件损坏',
      detail: `${corruptAux.join('、')} 无法解析,对应模块(复盘/封面/角色/元素)读取时会降级为空数据`,
      fixHint:
        '打开对应文件手工修复 JSON 语法(常见是半截写入),或从 backups/ 的项目备份里找回旧版本覆盖;确认放弃这些数据时,把文件改名(如加 .bak 后缀)即可让应用重建,请勿删除整个项目目录。',
    })
  }

  const items: DataDoctorItem[] = problems.length
    ? problems
    : [
        {
          id: `project-ok:${project.id}`,
          level: 'ok',
          scope,
          title: '项目数据完好',
          detail: `素材引用、孤儿文件、验收指针、任务目录与附属 JSON 检查全部通过(素材文件 ${assetFiles.length} 个,共 ${formatSize(assetsBytes)})`,
        },
      ]
  return { items, assetsBytes, orphanFileCount: orphans.length, orphanBytes }
}

/** 只读扫描整个数据目录,产出体检项与体积统计;任何情况下都不修改磁盘 */
export async function runDataDoctor(): Promise<DataDoctorReport> {
  const items: DataDoctorItem[] = []

  // —— 顶层体积分布:一次遍历 DATA_ROOT 的每个顶层条目
  const topLevelBytes = new Map<string, number>()
  let topEntries: Dirent[] = []
  try {
    topEntries = await readdir(DATA_ROOT, { withFileTypes: true })
  } catch {
    // 数据根尚不存在(全新安装):按空目录出报告
  }
  for (const entry of topEntries) {
    const target = path.join(DATA_ROOT, entry.name)
    if (entry.isDirectory()) topLevelBytes.set(entry.name, await dirSizeBytes(target))
    else if (entry.isFile()) topLevelBytes.set(entry.name, (await statOrNull(target))?.size ?? 0)
  }
  const projectsBytes = topLevelBytes.get('projects') ?? 0
  const backupsBytes = topLevelBytes.get('backups') ?? 0
  const logsBytes = topLevelBytes.get('logs') ?? 0
  const totalBytes = [...topLevelBytes.values()].reduce((sum, size) => sum + size, 0)

  // —— 逐项目体检(直接枚举目录,不走 listProjects,否则损坏项目会静默隐身)
  let projectCount = 0
  let corruptProjectCount = 0
  let assetsBytes = 0
  let orphanFileCount = 0
  let orphanBytes = 0
  for (const dirName of (await listSubdirs(PROJECTS_ROOT)).sort()) {
    const raw = await readTextOrNull(path.join(PROJECTS_ROOT, dirName, 'project.json'))
    let failure: string | null = null
    let project: Project | null = null
    if (raw === null) {
      failure = '缺少 project.json'
    } else {
      try {
        const parsed = ProjectSchema.safeParse(JSON.parse(raw))
        if (parsed.success) project = parsed.data
        else failure = 'project.json 不符合当前数据合同'
      } catch {
        failure = 'project.json JSON 语法损坏'
      }
    }
    if (!project) {
      corruptProjectCount += 1
      items.push({
        id: `project-corrupt:${dirName}`,
        level: 'bad',
        scope: dirName,
        title: 'project.json 损坏',
        detail: `项目目录 ${dirName}:${failure ?? '无法读取'}。该项目在项目列表中已不可见(列表读取会静默跳过它)`,
        fixHint:
          '不要直接删目录。优先看目录内 history/ 的自动快照(最多 30 份),把最新一份内容拷回 project.json;backups/ 下也可能有整目录备份可整体拷回。修复前请勿在应用里新建同名项目。',
      })
      continue
    }
    projectCount += 1
    const result = await inspectProject(dirName, project)
    items.push(...result.items)
    assetsBytes += result.assetsBytes
    orphanFileCount += result.orphanFileCount
    orphanBytes += result.orphanBytes
  }

  // —— 全局:备份目录体积与份数(backups/ 只增不减,是最常见的静默膨胀点)
  const backupCount = (await listSubdirs(BACKUPS_ROOT)).length
  const backupsOversized = backupCount > BACKUP_WARN_COUNT || backupsBytes > BACKUP_WARN_BYTES
  items.push({
    id: 'backups',
    level: backupsOversized ? 'warn' : 'ok',
    scope: '全局',
    title: '备份目录体量',
    detail: `backups/ 共 ${backupCount} 份备份,占用 ${formatSize(backupsBytes)}。备份在删除项目与脚本替换前自动产生,只增不减`,
    fixHint: backupsOversized
      ? '确认不再需要回滚后,可手动删除 backups/ 下最旧的目录释放空间;目录名是「项目id-毫秒时间戳」,删除前按时间戳核对新旧。'
      : undefined,
  })

  // —— 全局:库自定义文件可解析性(custom-styles / custom-motion-presets / 音效库索引)
  const libraryFiles = [
    { label: '自定义风格库 library/custom-styles.json', file: path.join(LIBRARY_DIR, 'custom-styles.json') },
    { label: '自定义运动预设库 library/custom-motion-presets.json', file: path.join(LIBRARY_DIR, 'custom-motion-presets.json') },
    { label: '音效库索引 sfx-library/index.json', file: path.join(SFX_LIBRARY_DIR, 'index.json') },
  ]
  const libraryStatus: string[] = []
  const libraryCorrupt: string[] = []
  for (const { label, file } of libraryFiles) {
    const raw = await readTextOrNull(file)
    if (raw === null) {
      libraryStatus.push(`${label}:未创建(尚无自定义内容,正常)`)
      continue
    }
    try {
      JSON.parse(raw)
      libraryStatus.push(`${label}:可解析`)
    } catch {
      libraryStatus.push(`${label}:损坏`)
      libraryCorrupt.push(label)
    }
  }
  items.push({
    id: 'library-files',
    level: libraryCorrupt.length ? 'warn' : 'ok',
    scope: '全局',
    title: '库自定义文件可解析性',
    detail: libraryStatus.join(';'),
    fixHint: libraryCorrupt.length
      ? '损坏的库文件读取时会降级为空(自定义条目暂时消失),下次写入时原件会被隔离为同名 .corrupt-* 文件:可打开文件手工修复 JSON 语法,或从同目录 .corrupt-* 隔离件(如有)抢救内容。'
      : undefined,
  })

  // —— 全局:系列数据可解析性(series/<id>/series.json;列表读取同样静默跳过损坏项)
  const seriesDirs = await listSubdirs(SERIES_DIR)
  const corruptSeries: string[] = []
  for (const dirName of seriesDirs) {
    const raw = await readTextOrNull(path.join(SERIES_DIR, dirName, 'series.json'))
    if (raw === null) {
      corruptSeries.push(`${dirName}(缺少 series.json)`)
      continue
    }
    try {
      JSON.parse(raw)
    } catch {
      corruptSeries.push(`${dirName}(JSON 损坏)`)
    }
  }
  items.push({
    id: 'series-health',
    level: corruptSeries.length ? 'warn' : 'ok',
    scope: '全局',
    title: '系列数据可解析性',
    detail: seriesDirs.length
      ? corruptSeries.length
        ? `${seriesDirs.length} 个系列目录中 ${corruptSeries.length} 个损坏:${preview(corruptSeries)}(损坏系列在系列列表中不可见)`
        : `${seriesDirs.length} 个系列目录的 series.json 全部可解析`
      : '尚无系列数据',
    fixHint: corruptSeries.length
      ? '打开对应 series/<目录>/series.json 手工修复 JSON 语法;系列母本(DESIGN/MOTION/characters 快照)是独立文件,通常未受影响,修好主文件即可恢复。'
      : undefined,
  })

  // —— 全局:数据根体积分布
  const otherBytes = Math.max(0, totalBytes - projectsBytes - backupsBytes - logsBytes)
  items.push({
    id: 'size-distribution',
    level: 'ok',
    scope: '全局',
    title: '数据根体积分布',
    detail: `总计 ${formatSize(totalBytes)}:projects ${formatSize(projectsBytes)} / backups ${formatSize(backupsBytes)} / logs ${formatSize(logsBytes)},其余(系列、风格库、音效库、回收站等)${formatSize(otherBytes)}`,
  })

  items.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level])
  return {
    items,
    stats: {
      projectCount,
      corruptProjectCount,
      assetsBytes,
      orphanFileCount,
      orphanBytes,
      backupCount,
      backupsBytes,
      projectsBytes,
      logsBytes,
      totalBytes,
    },
  }
}
