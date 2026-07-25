import { readFile } from 'node:fs/promises'
import JSZip from 'jszip'
import { findAsset } from '@/lib/asset-store'
import type { AssetVersion, Project } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { listProjects } from '@/lib/project-store'

export type AssetSearchKind = 'image' | 'video' | 'motion'
export type AssetSearchReviewStatus = 'unreviewed' | 'approved' | 'rejected'

export type SearchFilters = {
  /** 关键词：对提示词 / 文件名 / 项目标题 / 镜头台词做不区分大小写的包含匹配 */
  query?: string
  kind?: AssetSearchKind
  generator?: string
  reviewStatus?: AssetSearchReviewStatus
  projectId?: string
  /** 单页条数，默认 60，上限 200 */
  limit?: number
  offset?: number
}

export type AssetHit = {
  projectId: string
  projectTitle: string
  shotId: string
  shotSequence: number
  /** 镜头台词前 30 字，便于在结果里快速确认上下文 */
  shotScriptExcerpt: string
  asset: AssetVersion
}

export type AssetSearchResult = {
  hits: AssetHit[]
  /** 过滤后的总条数（分页前） */
  total: number
  /** 全库去重后的生成器列表（不随过滤收窄，供筛选下拉） */
  generators: string[]
  /** 全部项目（按最近更新排序，供筛选下拉） */
  projects: { id: string; title: string }[]
}

const DEFAULT_LIMIT = 60
const MAX_LIMIT = 200

type IndexedHit = { hit: AssetHit; searchText: string }

function clampLimit(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return DEFAULT_LIMIT
  return Math.min(Math.max(Math.trunc(value), 1), MAX_LIMIT)
}

function clampOffset(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return 0
  return Math.max(Math.trunc(value), 0)
}

/** 展平全部项目的素材版本。配音音频与画面素材复用无关，不进入检索池。 */
function flattenProjects(projects: Project[]): IndexedHit[] {
  const pool: IndexedHit[] = []
  for (const project of projects) {
    for (const shot of project.shots) {
      for (const asset of shot.assetVersions) {
        if (asset.kind === 'audio') continue
        pool.push({
          hit: {
            projectId: project.id,
            projectTitle: project.title,
            shotId: shot.id,
            shotSequence: shot.sequence,
            shotScriptExcerpt: shot.scriptText.trim().slice(0, 30),
            asset,
          },
          searchText: `${asset.prompt}\n${asset.fileName}\n${project.title}\n${shot.scriptText}`.toLowerCase(),
        })
      }
    }
  }
  return pool
}

/**
 * 跨项目素材全局检索：单次 listProjects 全量扫描（本地几十个项目规模，无需索引），
 * 纯读操作，不写任何文件。
 */
export async function searchAssets(filters: SearchFilters = {}): Promise<AssetSearchResult> {
  const projects = await listProjects()
  const pool = flattenProjects(projects)
  const generators = [...new Set(pool.map((entry) => entry.hit.asset.generator).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b),
  )
  const projectOptions = projects.map((project) => ({ id: project.id, title: project.title }))

  const keyword = (filters.query ?? '').trim().toLowerCase()
  const matched = pool.filter(({ hit, searchText }) => {
    if (filters.kind && hit.asset.kind !== filters.kind) return false
    if (filters.generator && hit.asset.generator !== filters.generator) return false
    if (filters.reviewStatus && hit.asset.reviewStatus !== filters.reviewStatus) return false
    if (filters.projectId && hit.projectId !== filters.projectId) return false
    if (keyword && !searchText.includes(keyword)) return false
    return true
  })

  // createdAt 为 ISO 字符串，可直接按字典序倒排；同刻用 id 保证分页稳定
  matched.sort(
    (a, b) =>
      b.hit.asset.createdAt.localeCompare(a.hit.asset.createdAt) || b.hit.asset.id.localeCompare(a.hit.asset.id),
  )

  const limit = clampLimit(filters.limit)
  const offset = clampOffset(filters.offset)
  return {
    hits: matched.slice(offset, offset + limit).map((entry) => entry.hit),
    total: matched.length,
    generators,
    projects: projectOptions,
  }
}

// ---------- 批量打包下载 ----------

export type AssetExportSelection = { projectId: string; assetId: string }

/** 单次打包上限：超出部分裁剪（UI 选择与 API 校验各有前置拦截，此处兜底） */
export const ASSET_EXPORT_LIMIT = 50

const MANIFEST_HEADER = ['项目', '镜头', '提示词', '生成器', '路径', '错误'] as const

/** 与 projectToCsv 同口径：全引号 + 双引号转义 */
function csvLine(cells: readonly string[]): string {
  return cells.map((value) => `"${value.replaceAll('"', '""')}"`).join(',')
}

/** 与 exportProjectZip 的文件名安全化同口径：非字母/数字/下划线/连字符折叠为 '-' */
function safeProjectFolder(project: Project): string {
  return project.title.replace(/[^\p{L}\p{N}_-]+/gu, '-') || project.id
}

/** zip 内路径冲突（同镜头同名文件）时在扩展名前追加 _2/_3…，避免条目互相覆盖 */
function uniqueZipPath(used: Set<string>, candidate: string): string {
  if (!used.has(candidate)) {
    used.add(candidate)
    return candidate
  }
  const dot = candidate.lastIndexOf('.')
  const hasExtension = dot > candidate.lastIndexOf('/')
  const stem = hasExtension ? candidate.slice(0, dot) : candidate
  const extension = hasExtension ? candidate.slice(dot) : ''
  for (let index = 2; ; index += 1) {
    const next = `${stem}_${index}${extension}`
    if (!used.has(next)) {
      used.add(next)
      return next
    }
  }
}

/**
 * 把选中的素材打成 zip：条目路径 <项目题名安全化>/<镜头序号>_<原文件名>，根部附 manifest.csv。
 * 单条读取失败（项目/素材不存在、文件缺失）跳过该条并写入 manifest 的错误列，绝不整包失败。
 * 纯读操作：只读项目元数据与素材文件，不写盘。
 */
export async function exportAssetsZip(selection: AssetExportSelection[]): Promise<{ fileName: string; buffer: Buffer }> {
  const unique = new Map<string, AssetExportSelection>()
  for (const item of selection) {
    const key = `${item.projectId}\u0000${item.assetId}`
    if (!unique.has(key)) unique.set(key, item)
  }
  const items = [...unique.values()].slice(0, ASSET_EXPORT_LIMIT)
  if (items.length === 0) throw new AppError('EXPORT_EMPTY', '请至少选择一条素材', 400)

  const zip = new JSZip()
  const usedPaths = new Set<string>()
  const rows: string[] = [csvLine(MANIFEST_HEADER)]
  for (const item of items) {
    // 失败行保底信息：项目列先填 projectId，元数据解析成功后逐项覆盖
    const row = { project: item.projectId, shot: '', prompt: '', generator: '', path: '', error: '' }
    try {
      const { project, shot, asset, absolutePath } = await findAsset(item.projectId, item.assetId)
      row.project = project.title
      row.shot = String(shot.sequence).padStart(2, '0')
      row.prompt = asset.prompt
      row.generator = asset.generator
      const buffer = await readFile(absolutePath)
      const zipPath = uniqueZipPath(usedPaths, `${safeProjectFolder(project)}/${row.shot}_${asset.fileName}`)
      zip.file(zipPath, buffer)
      row.path = zipPath
    } catch (error) {
      row.error = `${item.assetId}: ${error instanceof Error ? error.message : String(error)}`
    }
    rows.push(csvLine([row.project, row.shot, row.prompt, row.generator, row.path, row.error]))
  }
  zip.file('manifest.csv', `\uFEFF${rows.join('\r\n')}`)
  return {
    fileName: `素材打包-${new Date().toISOString().slice(0, 10)}.zip`,
    buffer: await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }),
  }
}
