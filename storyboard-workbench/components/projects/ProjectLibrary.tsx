'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowDownUp, Clapperboard, Download, FolderPlus, Images, Layers, ListChecks, PenLine, Plus, Search, Settings2, Sparkles, Trash2 } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import type { Series } from '@/lib/series-store'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { ProjectCard, getProjectDuration } from '@/components/projects/ProjectCard'
import { ProjectCreateDialog } from '@/components/projects/ProjectCreateDialog'
import { SettingsDialog } from '@/components/settings/SettingsDialog'
import { ImportProjectButton } from '@/components/projects/ImportProjectButton'
import '@/app/styles/library.css'
import '@/app/styles/series.css'

export type LibrarySortKey = 'updated' | 'created' | 'title' | 'duration'
export type LibraryStatusFilter = 'all' | 'active' | 'done'

export const SORT_OPTIONS: { value: LibrarySortKey; label: string }[] = [
  { value: 'updated', label: '最近更新' },
  { value: 'created', label: '创建时间' },
  { value: 'title', label: '标题' },
  { value: 'duration', label: '总时长' },
]

const STATUS_FILTERS: { value: LibraryStatusFilter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '进行中' },
  { value: 'done', label: '已完成' },
]

const PREFS_KEY = 'storyboard-library-prefs'

function toTime(value: string | undefined): number {
  const time = new Date(value ?? '').getTime()
  return Number.isFinite(time) ? time : 0
}

/** 排序比较器：最近更新 / 创建时间为倒序，标题为拼音升序，总时长为倒序。 */
export function compareProjects(a: Project, b: Project, sort: LibrarySortKey): number {
  switch (sort) {
    case 'title':
      return a.title.localeCompare(b.title, 'zh-CN')
    case 'duration':
      return getProjectDuration(b) - getProjectDuration(a)
    case 'created':
      return toTime(b.createdAt) - toTime(a.createdAt)
    case 'updated':
    default:
      return toTime(b.updatedAt) - toTime(a.updatedAt)
  }
}

export function matchesQuery(project: Project, query: string): boolean {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return true
  return (
    (project.title ?? '').toLowerCase().includes(keyword) ||
    (project.brief ?? '').toLowerCase().includes(keyword)
  )
}

export function matchesStatus(project: Project, filter: LibraryStatusFilter): boolean {
  if (filter === 'all') return true
  if (filter === 'done') return project.status === 'done'
  return project.status !== 'done'
}

/** 搜索 + 状态筛选 + 排序组合后的可见列表（纯函数，不修改入参）。 */
export function selectVisibleProjects(
  projects: Project[],
  view: { query: string; status: LibraryStatusFilter; sort: LibrarySortKey },
): Project[] {
  return projects
    .filter((project) => matchesQuery(project, view.query) && matchesStatus(project, view.status))
    .sort((a, b) => compareProjects(a, b, view.sort))
}

export function ProjectLibrary({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<LibrarySortKey>('updated')
  const [statusFilter, setStatusFilter] = useState<LibraryStatusFilter>('all')
  const [prefsHydrated, setPrefsHydrated] = useState(false)
  const [creating, setCreating] = useState(false)
  const [creatingDemo, setCreatingDemo] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [message, setMessage] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [seriesList, setSeriesList] = useState<Series[]>([])
  const [seriesDialogOpen, setSeriesDialogOpen] = useState(false)
  const [seriesSourceId, setSeriesSourceId] = useState('')
  const [seriesTitle, setSeriesTitle] = useState('')
  const [seriesTagline, setSeriesTagline] = useState('')
  const [creatingSeries, setCreatingSeries] = useState(false)
  // 管理模式(批量操作):选中集合只存 projectId,操作时再映射回项目
  const [manageMode, setManageMode] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false)
  const [bulkAcked, setBulkAcked] = useState(false)
  const [bulkProgress, setBulkProgress] = useState<{ done: number; total: number } | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const dialogOpenRef = useRef(false)
  dialogOpenRef.current = creating || settingsOpen || Boolean(deleteTarget) || seriesDialogOpen || bulkDeleteOpen
  const manageModeRef = useRef(false)
  manageModeRef.current = manageMode

  // 系列列表一次拉全,前端映射项目卡徽章;测试环境无 API 时静默(卡片不显示徽章)。
  useEffect(() => {
    let cancelled = false
    const loadSeries = async () => {
      try {
        const response = await fetch('/api/series')
        if (!response.ok) return
        const body = (await response.json()) as { data?: Series[] }
        if (!cancelled && Array.isArray(body.data)) setSeriesList(body.data)
      } catch {
        // 静默:系列徽章属增强信息,拉取失败不影响项目库
      }
    }
    void loadSeries()
    return () => {
      cancelled = true
    }
  }, [])

  // projectId → 系列归属(同一项目登记进多个系列时取最近更新的那个,与 listSeries 排序一致)
  const seriesByProject = useMemo(() => {
    const map = new Map<string, { seriesTitle: string; episodeNo: number }>()
    for (const series of seriesList) {
      for (const episode of series.episodes) {
        if (!map.has(episode.projectId)) {
          map.set(episode.projectId, { seriesTitle: series.title, episodeNo: episode.episodeNo })
        }
      }
    }
    return map
  }, [seriesList])

  // 只在客户端 useEffect 里读取本地偏好，避免 SSR 阶段访问 localStorage。
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PREFS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { sort?: string; status?: string }
        if (SORT_OPTIONS.some((option) => option.value === parsed.sort)) setSort(parsed.sort as LibrarySortKey)
        if (STATUS_FILTERS.some((option) => option.value === parsed.status)) setStatusFilter(parsed.status as LibraryStatusFilter)
      }
    } catch {
      // 本地存储不可用或数据损坏时静默回退到默认值
    }
    setPrefsHydrated(true)
  }, [])

  useEffect(() => {
    if (!prefsHydrated) return
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify({ sort, status: statusFilter }))
    } catch {
      // 写入失败不影响使用
    }
  }, [prefsHydrated, sort, statusFilter])

  // 快捷键：`/` 聚焦搜索（不在输入态时），Escape 清空搜索。
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName?.toLowerCase()
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target?.isContentEditable)
      if (event.key === '/' && !isTyping && !dialogOpenRef.current) {
        event.preventDefault()
        searchRef.current?.focus()
      } else if (event.key === 'Escape' && !dialogOpenRef.current) {
        if (isTyping && target !== searchRef.current) return
        if (manageModeRef.current && !isTyping) {
          setManageMode(false)
          setSelectedIds(new Set())
          return
        }
        setQuery('')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const visible = useMemo(
    () => selectVisibleProjects(projects, { query, status: statusFilter, sort }),
    [projects, query, statusFilter, sort],
  )

  const selectedProjects = useMemo(
    () => projects.filter((project) => selectedIds.has(project.id)),
    [projects, selectedIds],
  )
  const allVisibleSelected = visible.length > 0 && visible.every((project) => selectedIds.has(project.id))

  const toggleManage = () => {
    setManageMode((prev) => !prev)
    setSelectedIds(new Set())
  }

  const toggleSelect = (projectId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(projectId)) next.delete(projectId)
      else next.add(projectId)
      return next
    })
  }

  const toggleSelectAll = () => {
    setSelectedIds(allVisibleSelected ? new Set() : new Set(visible.map((project) => project.id)))
  }

  // 批量导出:逐个触发 <a download> 点击,间隔 300ms 防浏览器拦截连续下载
  const batchExport = () => {
    const targets = selectedProjects
    if (!targets.length) return
    if (
      targets.length > 10 &&
      !window.confirm(`本次将连续下载 ${targets.length} 个 ZIP,浏览器可能询问“允许下载多个文件”,是否继续?`)
    ) {
      return
    }
    targets.forEach((project, index) => {
      window.setTimeout(() => {
        const anchor = document.createElement('a')
        anchor.href = `/api/projects/${project.id}/export?format=zip`
        anchor.rel = 'noopener'
        anchor.download = ''
        document.body.appendChild(anchor)
        anchor.click()
        anchor.remove()
      }, index * 300)
    })
    setMessage(`已开始导出 ${targets.length} 个项目,ZIP 将陆续下载`)
  }

  const closeBulkDelete = () => {
    if (bulkProgress) return
    setBulkDeleteOpen(false)
    setBulkAcked(false)
  }

  // 批量删除:串行逐个 DELETE(每个项目删除前服务端自动移入回收站备份),失败项汇总提示
  const runBulkDelete = async () => {
    const targets = selectedProjects
    if (!targets.length) return
    setBulkProgress({ done: 0, total: targets.length })
    const deletedIds = new Set<string>()
    const failedTitles: string[] = []
    for (let index = 0; index < targets.length; index += 1) {
      setBulkProgress({ done: index + 1, total: targets.length })
      try {
        await api.deleteProject(targets[index].id)
        deletedIds.add(targets[index].id)
      } catch {
        failedTitles.push(targets[index].title)
      }
    }
    const remaining = projects.filter((item) => !deletedIds.has(item.id))
    setProjects(remaining)
    setSelectedIds((prev) => new Set([...prev].filter((id) => !deletedIds.has(id))))
    setBulkProgress(null)
    setBulkDeleteOpen(false)
    setBulkAcked(false)
    if (!remaining.length) setManageMode(false)
    setMessage(
      failedTitles.length
        ? `已删除 ${deletedIds.size} 个项目,${failedTitles.length} 个删除失败:${failedTitles.join('、')}`
        : `已删除 ${deletedIds.size} 个项目,备份保留在本机`,
    )
  }

  const rename = async (project: Project, title: string) => {
    try {
      const updated = await api.patchProject(project.id, { title })
      setProjects((current) => current.map((item) => (item.id === updated.id ? updated : item)))
      setMessage('项目已重命名')
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '重命名失败')
    }
  }

  const duplicate = async (project: Project) => {
    try {
      const clone = await api.duplicateProject(project.id)
      setProjects((current) => [clone, ...current])
      setMessage('项目副本已创建')
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '复制失败')
    }
  }

  const createDemo = async () => {
    setCreatingDemo(true)
    try {
      const response = await fetch('/api/projects/demo', { method: 'POST' })
      const body = (await response.json()) as { data?: Project; error?: { message?: string } }
      if (!response.ok || !body.data) throw new Error(body.error?.message || '示例项目创建失败')
      setProjects((current) => [body.data as Project, ...current])
      setMessage('示例项目已创建，打开即可查看台词、节拍与转场的完整示范')
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '示例项目创建失败')
    } finally {
      setCreatingDemo(false)
    }
  }

  const openSeriesDialog = (project?: Project) => {
    setSeriesSourceId(project?.id ?? projects[0]?.id ?? '')
    setSeriesTitle('')
    setSeriesTagline('')
    setSeriesDialogOpen(true)
  }

  const submitSeries = async () => {
    if (!seriesSourceId || !seriesTitle.trim()) return
    setCreatingSeries(true)
    try {
      const response = await fetch('/api/series', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: seriesSourceId,
          title: seriesTitle.trim(),
          ...(seriesTagline.trim() ? { tagline: seriesTagline.trim() } : {}),
        }),
      })
      const body = (await response.json().catch(() => ({}))) as { data?: Series; error?: { message?: string } }
      if (!response.ok || !body.data) throw new Error(body.error?.message || '系列创建失败')
      setSeriesList((current) => [body.data as Series, ...current])
      setSeriesDialogOpen(false)
      setMessage(`系列「${body.data.title}」已创建,母本项目登记为 EP1`)
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '系列创建失败')
    } finally {
      setCreatingSeries(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await api.deleteProject(deleteTarget.id)
      setProjects((current) => current.filter((item) => item.id !== deleteTarget.id))
      setDeleteTarget(null)
      setMessage('项目已删除，备份保留在本机')
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '删除失败')
    } finally {
      setDeleting(false)
    }
  }

  const hasProjects = projects.length > 0
  const filtered = query.trim() !== '' || statusFilter !== 'all'

  return (
    <main className="library-shell">
      <header className="app-header">
        <div className="brand-mark" aria-hidden="true">▦</div>
        <strong>Codex 分镜台</strong>
        <div className="header-spacer" />
        <button className="icon-button" title="设置" aria-label="设置" onClick={() => setSettingsOpen(true)}><Settings2 size={18} /></button>
        <Link className="button button-secondary" href="/assets" title="跨项目检索历史素材"><Images size={15} /><span>素材检索</span></Link>
        <ImportProjectButton />
        <Button icon={<Sparkles size={15} />} disabled={creatingDemo} title="一键创建《为什么天空是蓝色的》演示项目，无需任何 API" onClick={createDemo}>
          {creatingDemo ? '创建中' : '创建示例项目'}
        </Button>
        <Button variant="primary" icon={<Plus size={16} />} onClick={() => setCreating(true)}>新建项目</Button>
      </header>
      <section className="library-content">
        <div className="library-title-row">
          <div><h1>视频分镜项目</h1><p>脚本、素材与生成任务全部保存在本机。</p></div>
          <div className="series-title-actions">
            {hasProjects && (
              <Button
                icon={<Layers size={15} />}
                title="把一个项目的视觉规范、运动规范、角色库与风格快照为系列母本"
                onClick={() => openSeriesDialog()}
              >
                创建系列
              </Button>
            )}
            <span>{filtered ? `${visible.length} / ${projects.length} 个项目` : `${projects.length} 个项目`}</span>
          </div>
        </div>
        <div className="library-toolbar">
          <label className="search-box">
            <Search size={17} aria-hidden="true" />
            <input
              ref={searchRef}
              aria-label="搜索项目"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Escape') setQuery('') }}
              placeholder="搜索标题或简介（按 / 聚焦）"
            />
          </label>
          <div className="library-toolbar-spacer" />
          <div className="library-filter" role="group" aria-label="状态筛选">
            {STATUS_FILTERS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={statusFilter === option.value}
                onClick={() => setStatusFilter(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <label className="library-sort" title="排序方式">
            <ArrowDownUp size={14} aria-hidden="true" />
            <select aria-label="排序方式" value={sort} onChange={(event) => setSort(event.target.value as LibrarySortKey)}>
              {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          {hasProjects && (
            <Button
              icon={<ListChecks size={15} />}
              aria-pressed={manageMode}
              title="批量选择项目,一键导出或删除"
              onClick={toggleManage}
            >
              管理
            </Button>
          )}
        </div>
        {!hasProjects ? (
          <div className="library-empty">
            <div className="library-empty-icon" aria-hidden="true"><Clapperboard size={26} /></div>
            <h2>从一个科普选题开始</h2>
            <p>三步完成一支视频分镜，全部数据保存在本机。</p>
            <ol className="library-empty-steps">
              <li>
                <FolderPlus size={16} aria-hidden="true" />
                <div><strong>1 · 新建项目</strong><span>填写主题、画面比例与镜头数量</span></div>
              </li>
              <li>
                <PenLine size={16} aria-hidden="true" />
                <div><strong>2 · AI 写脚本</strong><span>自动生成每个镜头的旁白与画面提示</span></div>
              </li>
              <li>
                <Images size={16} aria-hidden="true" />
                <div><strong>3 · 生成素材</strong><span>按镜头生成图片或视频，逐一验收</span></div>
              </li>
            </ol>
            <div className="library-empty-actions">
              <Button variant="primary" icon={<Plus size={16} />} onClick={() => setCreating(true)}>新建项目</Button>
              <Button icon={<Sparkles size={15} />} disabled={creatingDemo} onClick={createDemo}>
                {creatingDemo ? '创建中' : '创建示例项目'}
              </Button>
            </div>
          </div>
        ) : visible.length === 0 ? (
          <div className="library-empty library-empty--search">
            <h2>没有匹配的项目</h2>
            <p>试试调整搜索关键词或状态筛选。</p>
            <div className="library-empty-actions">
              {query.trim() !== '' && <Button onClick={() => setQuery('')}>清空搜索</Button>}
              {statusFilter !== 'all' && <Button onClick={() => setStatusFilter('all')}>显示全部状态</Button>}
            </div>
          </div>
        ) : (
          <div className="project-grid">
            {visible.map((project) => {
              const membership = seriesByProject.get(project.id)
              return (
                <div className="series-card-wrap" key={project.id}>
                  {membership && (
                    <span
                      className="series-badge"
                      title={`属于系列「${membership.seriesTitle}」第 ${membership.episodeNo} 集`}
                    >
                      <Layers size={11} aria-hidden="true" />
                      {membership.seriesTitle} · EP{membership.episodeNo}
                    </span>
                  )}
                  <ProjectCard
                    project={project}
                    onRename={rename}
                    onDuplicate={duplicate}
                    onDelete={setDeleteTarget}
                    selectable={manageMode}
                    selected={selectedIds.has(project.id)}
                    onToggleSelect={() => toggleSelect(project.id)}
                  />
                </div>
              )
            })}
            {!manageMode && (
              <button className="new-project-tile" onClick={() => setCreating(true)}><Plus size={30} /><strong>新建项目</strong><span>选择名称与画面比例</span></button>
            )}
          </div>
        )}
        {manageMode && hasProjects && (
          <div className="library-bulkbar" role="toolbar" aria-label="批量操作">
            <strong className="library-bulkbar-count" aria-live="polite">已选 {selectedProjects.length} 个</strong>
            <button type="button" className="text-action" onClick={toggleSelectAll}>
              {allVisibleSelected ? '取消全选' : '全选'}
            </button>
            <span className="library-bulkbar-spacer" />
            <Button
              icon={<Download size={15} />}
              disabled={!selectedProjects.length}
              title="逐个下载所选项目的 ZIP 备份"
              onClick={batchExport}
            >
              批量导出
            </Button>
            <Button
              variant="danger"
              icon={<Trash2 size={15} />}
              disabled={!selectedProjects.length}
              onClick={() => setBulkDeleteOpen(true)}
            >
              批量删除
            </Button>
            <Button variant="ghost" onClick={toggleManage}>退出管理</Button>
          </div>
        )}
        {message && <div className="toast" role="status" onAnimationEnd={() => setMessage('')}>{message}</div>}
      </section>
      <ProjectCreateDialog open={creating} onClose={() => setCreating(false)} />
      <Dialog open={seriesDialogOpen} title="从项目创建系列" onClose={() => setSeriesDialogOpen(false)}>
        <div className="form-stack series-create-form">
          <p className="series-create-note">
            把所选项目的视觉规范、运动规范、角色库与风格快照为系列母本,该项目自动登记为 EP1;之后新建项目可选择此系列一键继承。
          </p>
          <label>
            母本项目
            <select value={seriesSourceId} onChange={(event) => setSeriesSourceId(event.target.value)}>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>{project.title}</option>
              ))}
            </select>
          </label>
          <label>
            系列名称
            <input
              autoFocus
              value={seriesTitle}
              maxLength={60}
              onChange={(event) => setSeriesTitle(event.target.value)}
              placeholder="例如:硬核生物课"
            />
          </label>
          <label>
            一句话定位(可选)
            <input
              value={seriesTagline}
              maxLength={200}
              onChange={(event) => setSeriesTagline(event.target.value)}
              placeholder="例如:用显微镜重新认识身边的世界"
            />
          </label>
          <footer className="dialog-actions">
            <Button onClick={() => setSeriesDialogOpen(false)}>取消</Button>
            <Button
              variant="primary"
              icon={<Layers size={15} />}
              disabled={!seriesTitle.trim() || !seriesSourceId || creatingSeries}
              onClick={submitSeries}
            >
              {creatingSeries ? '创建中' : '创建系列'}
            </Button>
          </footer>
        </div>
      </Dialog>
      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <Dialog open={bulkDeleteOpen} title="批量删除项目" onClose={closeBulkDelete}>
        <div className="library-confirm">
          <p className="library-confirm-title">确定删除以下 {selectedProjects.length} 个项目吗？</p>
          <ul className="library-bulk-list">
            {selectedProjects.map((project) => <li key={project.id}>{project.title}</li>)}
          </ul>
          <p className="library-confirm-hint">每个项目删除前会自动创建本地备份（移入回收站），脚本与素材可随时找回。</p>
          <label className="library-bulk-ack">
            <input
              type="checkbox"
              checked={bulkAcked}
              disabled={Boolean(bulkProgress)}
              onChange={(event) => setBulkAcked(event.target.checked)}
            />
            我已确认要删除上述项目
          </label>
          <footer className="dialog-actions">
            <Button disabled={Boolean(bulkProgress)} onClick={closeBulkDelete}>取消</Button>
            <Button
              variant="danger"
              icon={<Trash2 size={15} />}
              disabled={!bulkAcked || Boolean(bulkProgress) || !selectedProjects.length}
              onClick={runBulkDelete}
            >
              {bulkProgress ? `删除中 ${bulkProgress.done}/${bulkProgress.total}` : '删除全部'}
            </Button>
          </footer>
        </div>
      </Dialog>
      <Dialog open={Boolean(deleteTarget)} title="删除项目" onClose={() => setDeleteTarget(null)}>
        <div className="library-confirm">
          <p className="library-confirm-title">确定删除“{deleteTarget?.title}”吗？</p>
          <p className="library-confirm-hint">删除前会自动创建本地备份，脚本与素材可从备份目录找回。</p>
          <footer className="dialog-actions">
            <Button onClick={() => setDeleteTarget(null)}>取消</Button>
            <Button variant="danger" icon={<Trash2 size={15} />} disabled={deleting} onClick={confirmDelete}>
              {deleting ? '删除中' : '删除项目'}
            </Button>
          </footer>
        </div>
      </Dialog>
    </main>
  )
}
