'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Check, Copy, Download, Images, SearchX, Search } from 'lucide-react'
import type { AssetHit, AssetSearchResult } from '@/lib/asset-search'
import { assetUrl } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import '@/app/styles/asset-search.css'

const PAGE_SIZE = 60
/** 与 lib/asset-search 的 ASSET_EXPORT_LIMIT 一致（该模块含 node:fs，client 侧只能镜像常量） */
const EXPORT_LIMIT = 50

type KindFilter = '' | 'image' | 'video' | 'motion'
type ReviewFilter = '' | 'unreviewed' | 'approved' | 'rejected'

export type AssetSearchInitialFilters = {
  query: string
  kind: KindFilter
  generator: string
  reviewStatus: ReviewFilter
  projectId: string
}

type Filters = AssetSearchInitialFilters

const KIND_OPTIONS: { value: KindFilter; label: string }[] = [
  { value: '', label: '全部类型' },
  { value: 'image', label: '图片' },
  { value: 'video', label: '视频' },
  { value: 'motion', label: '动效' },
]

const REVIEW_OPTIONS: { value: ReviewFilter; label: string }[] = [
  { value: '', label: '全部状态' },
  { value: 'unreviewed', label: '未验收' },
  { value: 'approved', label: '已通过' },
  { value: 'rejected', label: '已驳回' },
]

const REVIEW_BADGES: Record<'unreviewed' | 'approved' | 'rejected', { label: string; className: string }> = {
  unreviewed: { label: '未验收', className: 'asearch-review--unreviewed' },
  approved: { label: '已通过', className: 'asearch-review--approved' },
  rejected: { label: '已驳回', className: 'asearch-review--rejected' },
}

function buildSearchParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.query.trim()) params.set('query', filters.query.trim())
  if (filters.kind) params.set('kind', filters.kind)
  if (filters.generator) params.set('generator', filters.generator)
  if (filters.reviewStatus) params.set('reviewStatus', filters.reviewStatus)
  if (filters.projectId) params.set('projectId', filters.projectId)
  return params
}

async function fetchSearch(filters: Filters, offset: number, signal?: AbortSignal): Promise<AssetSearchResult> {
  const params = buildSearchParams(filters)
  params.set('limit', String(PAGE_SIZE))
  if (offset > 0) params.set('offset', String(offset))
  const response = await fetch(`/api/library/assets?${params.toString()}`, { signal })
  const body = (await response.json().catch(() => ({}))) as { data?: AssetSearchResult; error?: { message?: string } }
  if (!response.ok || !body.data) throw new Error(body.error?.message || `请求失败 (${response.status})`)
  return body.data
}

export function formatAssetTime(iso: string): string {
  const time = new Date(iso)
  if (Number.isNaN(time.getTime())) return '未知时间'
  return `${time.getFullYear()}年${time.getMonth() + 1}月${time.getDate()}日`
}

/** 从 Content-Disposition 的 filename*（RFC 5987）还原中文文件名，解析失败用兜底名 */
function fileNameFromContentDisposition(header: string | null): string {
  const match = /filename\*=UTF-8''([^;]+)/i.exec(header ?? '')
  if (match) {
    try {
      return decodeURIComponent(match[1])
    } catch {
      /* 非法编码时走兜底名 */
    }
  }
  return '素材打包.zip'
}

function AssetHitCard({
  hit,
  selected,
  onToggle,
  onCopy,
}: {
  hit: AssetHit
  selected: boolean
  onToggle: (hit: AssetHit) => void
  onCopy: (prompt: string) => void
}) {
  const review = REVIEW_BADGES[hit.asset.reviewStatus]
  const mediaUrl = assetUrl(hit.projectId, hit.asset.id)
  const prompt = hit.asset.prompt.trim()
  return (
    <article className={`asearch-card${selected ? ' asearch-card--selected' : ''}`}>
      <label className={`asearch-check${selected ? ' asearch-check--on' : ''}`} title={selected ? '取消选中' : '选中以打包下载'}>
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(hit)}
          aria-label={`选中素材 ${hit.asset.fileName}`}
        />
        <Check size={13} strokeWidth={3.2} aria-hidden="true" />
      </label>
      <div className="asearch-thumb">
        {hit.asset.kind === 'image' ? (
          <img src={mediaUrl} alt={hit.asset.fileName} loading="lazy" />
        ) : (
          <video src={mediaUrl} preload="metadata" muted playsInline />
        )}
      </div>
      <div className="asearch-card-body">
        <p className="asearch-prompt" title={prompt || '未记录提示词'}>{prompt || '（无提示词）'}</p>
        <div className="asearch-badge-row">
          <span className="asearch-generator-badge">{hit.asset.generator || 'manual'}</span>
          <span className={`asearch-review-badge ${review.className}`}><i aria-hidden="true" />{review.label}</span>
        </div>
        <p className="asearch-card-meta" title={hit.shotScriptExcerpt ? `台词：${hit.shotScriptExcerpt}` : undefined}>
          <span className="asearch-meta-project">{hit.projectTitle}</span>
          <span className="asearch-meta-dot" aria-hidden="true">·</span>
          镜头 {String(hit.shotSequence).padStart(2, '0')}
        </p>
      </div>
      <footer className="asearch-card-footer">
        <time dateTime={hit.asset.createdAt}>{formatAssetTime(hit.asset.createdAt)}</time>
        <button
          type="button"
          className="asearch-copy-button"
          disabled={!prompt}
          title={prompt ? '复制提示词' : '该素材未记录提示词'}
          onClick={() => onCopy(prompt)}
        >
          <Copy size={13} aria-hidden="true" />复制提示词
        </button>
      </footer>
      <a
        className="asearch-card-overlay"
        href={`/projects/${hit.projectId}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`打开项目「${hit.projectTitle}」的编辑页`}
        onKeyDown={(event) => {
          // Space 切换选中（阻止页面滚动）；Enter 保持链接原生跳转
          if (event.key === ' ') {
            event.preventDefault()
            onToggle(hit)
          }
        }}
      />
    </article>
  )
}

export function AssetSearchView({ initialFilters }: { initialFilters: AssetSearchInitialFilters }) {
  const router = useRouter()
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [queryInput, setQueryInput] = useState(initialFilters.query)
  const [hits, setHits] = useState<AssetHit[]>([])
  const [total, setTotal] = useState(0)
  const [generators, setGenerators] = useState<string[]>([])
  const [projects, setProjects] = useState<{ id: string; title: string }[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  // 选中集合 assetId → projectId（assetId 全局唯一）；跨分页/筛选保留，打包成功或手动清除时清空
  const [selected, setSelected] = useState<Map<string, string>>(new Map())
  const [exporting, setExporting] = useState(false)

  // 搜索输入防抖 300ms 后并入筛选条件
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilters((current) => (current.query === queryInput ? current : { ...current, query: queryInput }))
    }, 300)
    return () => window.clearTimeout(timer)
  }, [queryInput])

  // 筛选条件写入地址栏，刷新后可还原
  useEffect(() => {
    const qs = buildSearchParams(filters).toString()
    router.replace(qs ? `/assets?${qs}` : '/assets', { scroll: false })
  }, [filters, router])

  // 筛选条件变化即重新检索第一页
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    fetchSearch(filters, 0, controller.signal)
      .then((data) => {
        setHits(data.hits)
        setTotal(data.total)
        setGenerators(data.generators)
        setProjects(data.projects)
      })
      .catch((caught) => {
        if (controller.signal.aborted) return
        setError(caught instanceof Error ? caught.message : '检索失败')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [filters])

  const loadMore = async () => {
    setLoadingMore(true)
    try {
      const data = await fetchSearch(filters, hits.length)
      setHits((current) => {
        const seen = new Set(current.map((hit) => hit.asset.id))
        return [...current, ...data.hits.filter((hit) => !seen.has(hit.asset.id))]
      })
      setTotal(data.total)
    } catch (caught) {
      setToast(caught instanceof Error ? caught.message : '加载失败')
    } finally {
      setLoadingMore(false)
    }
  }

  const copyPrompt = async (prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt)
      setToast('提示词已复制')
    } catch {
      setToast('复制失败，请检查浏览器剪贴板权限')
    }
  }

  const toggleSelect = (hit: AssetHit) => {
    const next = new Map(selected)
    if (next.has(hit.asset.id)) {
      next.delete(hit.asset.id)
    } else {
      if (next.size >= EXPORT_LIMIT) {
        setToast(`一次最多打包 ${EXPORT_LIMIT} 条素材，请先打包下载或清除已选`)
        return
      }
      next.set(hit.asset.id, hit.projectId)
    }
    setSelected(next)
  }

  const allOnPageSelected = hits.length > 0 && hits.every((hit) => selected.has(hit.asset.id))
  const someOnPageSelected = hits.some((hit) => selected.has(hit.asset.id))

  const toggleCurrentPage = () => {
    const next = new Map(selected)
    if (allOnPageSelected) {
      for (const hit of hits) next.delete(hit.asset.id)
    } else {
      let clipped = false
      for (const hit of hits) {
        if (next.has(hit.asset.id)) continue
        if (next.size >= EXPORT_LIMIT) {
          clipped = true
          break
        }
        next.set(hit.asset.id, hit.projectId)
      }
      if (clipped) setToast(`一次最多打包 ${EXPORT_LIMIT} 条素材，本页超出部分未选入`)
    }
    setSelected(next)
  }

  const clearSelection = () => setSelected(new Map())

  const downloadSelection = async () => {
    if (exporting || selected.size === 0) return
    setExporting(true)
    try {
      const items = [...selected.entries()].map(([assetId, projectId]) => ({ projectId, assetId }))
      const response = await fetch('/api/library/assets/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: { message?: string } }
        throw new Error(body.error?.message || `打包失败 (${response.status})`)
      }
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = fileNameFromContentDisposition(response.headers.get('Content-Disposition'))
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
      setToast(`已打包 ${items.length} 条素材，明细见压缩包内 manifest.csv`)
      setSelected(new Map())
    } catch (caught) {
      setToast(caught instanceof Error ? caught.message : '打包下载失败')
    } finally {
      setExporting(false)
    }
  }

  const patchFilters = (patch: Partial<Filters>) => setFilters((current) => ({ ...current, ...patch }))

  const hasActiveFilters = useMemo(
    () =>
      Boolean(
        filters.query.trim() || filters.kind || filters.generator || filters.reviewStatus || filters.projectId,
      ),
    [filters],
  )

  const clearFilters = () => {
    setQueryInput('')
    setFilters({ query: '', kind: '', generator: '', reviewStatus: '', projectId: '' })
  }

  return (
    <main className="asearch-shell">
      <header className="app-header">
        <div className="brand-mark" aria-hidden="true">▦</div>
        <strong>素材检索</strong>
        <Link className="back-link" href="/"><ArrowLeft size={15} />项目首页</Link>
        <div className="header-spacer" />
      </header>
      <section className="asearch-content">
        <div className="asearch-title-row">
          <div>
            <h1>跨项目素材检索</h1>
            <p>按提示词、类型、生成器与验收状态检索全部项目的历史素材，点击卡片跳转所属项目复用。</p>
          </div>
          <span className="asearch-count" role="status">
            {loading ? '检索中…' : `共 ${total} 条素材`}
          </span>
        </div>
        <div className="asearch-toolbar">
          <label className="search-box">
            <Search size={17} aria-hidden="true" />
            <input
              aria-label="搜索素材"
              value={queryInput}
              onChange={(event) => setQueryInput(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Escape') setQueryInput('') }}
              placeholder="搜索提示词、文件名、项目或台词"
            />
          </label>
          <div className="asearch-toolbar-spacer" />
          <label className="asearch-select">
            <select aria-label="按类型筛选" value={filters.kind} onChange={(event) => patchFilters({ kind: event.target.value as KindFilter })}>
              {KIND_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label className="asearch-select">
            <select aria-label="按生成器筛选" value={filters.generator} onChange={(event) => patchFilters({ generator: event.target.value })}>
              <option value="">全部生成器</option>
              {filters.generator && !generators.includes(filters.generator) && (
                <option value={filters.generator}>{filters.generator}</option>
              )}
              {generators.map((generator) => <option key={generator} value={generator}>{generator}</option>)}
            </select>
          </label>
          <label className="asearch-select">
            <select aria-label="按验收状态筛选" value={filters.reviewStatus} onChange={(event) => patchFilters({ reviewStatus: event.target.value as ReviewFilter })}>
              {REVIEW_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <label className="asearch-select">
            <select aria-label="按项目筛选" value={filters.projectId} onChange={(event) => patchFilters({ projectId: event.target.value })}>
              <option value="">全部项目</option>
              {filters.projectId && !projects.some((project) => project.id === filters.projectId) && (
                <option value={filters.projectId}>{filters.projectId}</option>
              )}
              {projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}
            </select>
          </label>
        </div>
        {error ? (
          <div className="asearch-empty">
            <div className="asearch-empty-icon" aria-hidden="true"><SearchX size={24} /></div>
            <h2>检索出错</h2>
            <p>{error}</p>
            <Button onClick={() => patchFilters({})}>重试</Button>
          </div>
        ) : loading ? (
          <div className="asearch-loading">正在扫描各项目的素材……</div>
        ) : total === 0 ? (
          hasActiveFilters ? (
            <div className="asearch-empty">
              <div className="asearch-empty-icon" aria-hidden="true"><SearchX size={24} /></div>
              <h2>没有匹配的素材</h2>
              <p>试试更换关键词，或放宽类型、生成器、验收状态等筛选条件。</p>
              <Button onClick={clearFilters}>清空全部筛选</Button>
            </div>
          ) : (
            <div className="asearch-empty">
              <div className="asearch-empty-icon" aria-hidden="true"><Images size={24} /></div>
              <h2>素材库还是空的</h2>
              <p>去项目里生成或上传素材后，这里会自动汇总全部项目的历史素材。</p>
              <Link className="button button-secondary" href="/">回项目首页</Link>
            </div>
          )
        ) : (
          <>
            <div className="asearch-selectbar">
              <label className="asearch-selectall">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  ref={(element) => {
                    if (element) element.indeterminate = someOnPageSelected && !allOnPageSelected
                  }}
                  onChange={toggleCurrentPage}
                  aria-label="全选当前页素材"
                />
                全选本页
              </label>
              {selected.size > 0 ? (
                <>
                  <span className="asearch-selectbar-count" role="status">已选 {selected.size} / {EXPORT_LIMIT} 条</span>
                  <div className="asearch-selectbar-spacer" />
                  <Button variant="primary" icon={<Download size={14} aria-hidden="true" />} disabled={exporting} onClick={downloadSelection}>
                    {exporting ? '打包中…' : '打包下载'}
                  </Button>
                  <Button variant="ghost" onClick={clearSelection}>清除</Button>
                </>
              ) : (
                <span className="asearch-selectbar-hint">勾选素材（或在卡片上按空格）后可打包下载，一次最多 {EXPORT_LIMIT} 条</span>
              )}
            </div>
            <div className="asearch-grid">
              {hits.map((hit) => (
                <AssetHitCard
                  key={hit.asset.id}
                  hit={hit}
                  selected={selected.has(hit.asset.id)}
                  onToggle={toggleSelect}
                  onCopy={copyPrompt}
                />
              ))}
            </div>
            <footer className="asearch-pagination">
              <span>已显示 {hits.length} / {total} 条</span>
              {hits.length < total && (
                <Button disabled={loadingMore} onClick={loadMore}>
                  {loadingMore ? '加载中…' : '加载更多'}
                </Button>
              )}
            </footer>
          </>
        )}
        {toast && <div className="toast" role="status" onAnimationEnd={() => setToast('')}>{toast}</div>}
      </section>
    </main>
  )
}
