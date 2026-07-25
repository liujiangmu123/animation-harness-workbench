'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { LucideIcon } from 'lucide-react'
import { CircleCheck, Copy, Download, Eye, FileText, FolderOpen, Loader, Pencil, PenLine, Trash2 } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import { assetUrl } from '@/lib/api-client'

type ProjectStatusMeta = { key: string; label: string; icon: LucideIcon }

export const PROJECT_STATUS_META: Record<string, ProjectStatusMeta> = {
  draft: { key: 'draft', label: '草稿', icon: FileText },
  scripting: { key: 'scripting', label: '脚本中', icon: PenLine },
  producing: { key: 'producing', label: '生产中', icon: Loader },
  review: { key: 'review', label: '待验收', icon: Eye },
  done: { key: 'done', label: '已完成', icon: CircleCheck },
}

/** 相对时间：刚刚 / x 分钟前 / x 小时前 / x 天前 / 具体日期（超过 7 天）。 */
export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const time = new Date(iso ?? '').getTime()
  if (!Number.isFinite(time)) return '未知时间'
  const diffMs = now.getTime() - time
  if (diffMs < 60_000) return '刚刚'
  const minutes = Math.floor(diffMs / 60_000)
  if (minutes < 60) return `${minutes} 分钟前`
  const hours = Math.floor(diffMs / 3_600_000)
  if (hours < 24) return `${hours} 小时前`
  const days = Math.floor(diffMs / 86_400_000)
  if (days < 7) return `${days} 天前`
  const date = new Date(time)
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
}

/** 秒数格式化为 mm:ss（四舍五入到整秒）。 */
export function formatDuration(totalSec: number): string {
  const total = Number.isFinite(totalSec) && totalSec > 0 ? Math.round(totalSec) : 0
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/** 项目总时长（秒），宽容读取 shots / durationSec。 */
export function getProjectDuration(project: Project): number {
  return (project.shots ?? []).reduce((sum, shot) => {
    const value = Number(shot?.durationSec)
    return sum + (Number.isFinite(value) && value > 0 ? value : 0)
  }, 0)
}

/** 统计当前生效素材（activeAsset）已通过验收的镜头数。 */
export function countApprovedShots(project: Project): { approved: number; total: number } {
  const shots = project.shots ?? []
  const approved = shots.filter((shot) => {
    const versions = shot?.assetVersions ?? []
    const active = versions.find((asset) => asset?.id === shot?.activeAssetId)
    return active?.reviewStatus === 'approved'
  }).length
  return { approved, total: shots.length }
}

function formatAbsoluteTime(iso: string): string {
  const time = new Date(iso ?? '').getTime()
  if (!Number.isFinite(time)) return ''
  return new Date(time).toLocaleString('zh-CN', { hour12: false })
}

export function ProjectCard({
  project,
  onRename,
  onDuplicate,
  onDelete,
  selectable = false,
  selected = false,
  onToggleSelect,
}: {
  project: Project
  onRename: (project: Project, title: string) => Promise<void>
  onDuplicate: (project: Project) => void
  onDelete: (project: Project) => void
  /** 管理模式:显示左上角复选框,点击卡片=切换选中(替代打开) */
  selectable?: boolean
  selected?: boolean
  onToggleSelect?: () => void
}) {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(project.title)

  const shots = project.shots ?? []
  const cover = shots.flatMap((shot) => shot.assetVersions ?? []).find((asset) => asset.id === project.coverAssetId)
  const duration = getProjectDuration(project)
  const { approved, total } = countApprovedShots(project)
  const status = PROJECT_STATUS_META[project.status] ?? {
    key: 'draft',
    label: String(project.status || '草稿'),
    icon: FileText,
  }
  const StatusIcon = status.icon
  const updatedAbsolute = formatAbsoluteTime(project.updatedAt)

  const commitRename = () => {
    const value = draftTitle.trim()
    setEditing(false)
    if (!value || value === project.title) return
    void onRename(project, value)
  }

  const cancelRename = () => {
    setEditing(false)
    setDraftTitle(project.title)
  }

  return (
    <article
      className={`project-card pcard${selectable ? ' pcard--manage' : ''}${selectable && selected ? ' pcard--selected' : ''}`}
      tabIndex={0}
      aria-label={selectable ? `项目 ${project.title}，按空格切换选中` : `项目 ${project.title}，按回车打开`}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return
        if (selectable) {
          // 管理模式:Space(规范要求)与 Enter 均切换选中,打开被整体替代
          if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault()
            onToggleSelect?.()
          }
          return
        }
        if (event.key === 'Enter') router.push(`/projects/${project.id}`)
      }}
      onClickCapture={(event) => {
        if (!selectable) return
        // 捕获阶段拦截卡片内所有点击(封面链接/操作按钮),整卡变为选中开关
        event.preventDefault()
        event.stopPropagation()
        onToggleSelect?.()
      }}
    >
      {selectable && (
        <input
          type="checkbox"
          className="pcard-select"
          checked={selected}
          readOnly
          tabIndex={-1}
          aria-label={`选择项目 ${project.title}`}
        />
      )}
      <Link href={`/projects/${project.id}`} className="project-cover" tabIndex={-1} aria-label={`打开 ${project.title}`}>
        {cover ? (
          cover.kind === 'video' ? (
            <video src={assetUrl(project.id, cover.id)} muted playsInline preload="metadata" />
          ) : (
            <img src={assetUrl(project.id, cover.id)} alt="" />
          )
        ) : (
          <div className="cover-grid"><span>{project.aspectRatio}</span><small>{shots.length ? '等待素材' : '暂无镜头'}</small></div>
        )}
      </Link>
      <div className="project-card-body">
        {editing ? (
          <input
            className="pcard-rename-input"
            aria-label="项目名称"
            autoFocus
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                commitRename()
              } else if (event.key === 'Escape') {
                event.stopPropagation()
                cancelRename()
              }
            }}
            onBlur={cancelRename}
          />
        ) : (
          <h2 title={project.title}>{project.title}</h2>
        )}
        <div className="pcard-meta">
          <span className="ratio-badge" title="画面比例">{project.aspectRatio}</span>
          <span>{shots.length} 个镜头</span>
          <span className="pcard-dot" aria-hidden="true">·</span>
          <span title="预计总时长">{formatDuration(duration)}</span>
          <span className="pcard-dot" aria-hidden="true">·</span>
          <time dateTime={project.updatedAt} title={updatedAbsolute ? `更新于 ${updatedAbsolute}` : undefined}>
            {formatRelativeTime(project.updatedAt)}更新
          </time>
        </div>
        <div className="pcard-status-row">
          <span className={`pcard-badge pcard-badge--${status.key}`} title={`项目状态：${status.label}`}>
            <StatusIcon size={12} aria-hidden="true" />
            {status.label}
          </span>
          <span className="pcard-progress" title={total ? `已通过验收 ${approved}/${total} 个镜头` : '尚未添加镜头'}>
            <small>{total ? `${approved}/${total} 镜头已通过` : '暂无镜头'}</small>
            <span className="pcard-progress-bar" aria-hidden="true">
              <i style={{ width: total ? `${Math.round((approved / total) * 100)}%` : '0%' }} />
            </span>
          </span>
        </div>
        <div className="project-actions">
          <Link className="text-action" href={`/projects/${project.id}`}><FolderOpen size={14} aria-hidden="true" />打开</Link>
          <button
            className="text-action"
            onClick={() => {
              setDraftTitle(project.title)
              setEditing(true)
            }}
          >
            <Pencil size={14} aria-hidden="true" />重命名
          </button>
          <span className="pcard-actions-spacer" />
          <button
            className="icon-button small"
            title="复制项目"
            aria-label={`复制项目 ${project.title}`}
            onClick={() => onDuplicate(project)}
          >
            <Copy size={15} />
          </button>
          <button
            className="icon-button small"
            title="导出项目（ZIP）"
            aria-label={`导出项目 ${project.title}`}
            onClick={() => window.open(`/api/projects/${project.id}/export?format=zip`, '_blank', 'noopener')}
          >
            <Download size={15} />
          </button>
          <button
            className="icon-button small danger"
            title="删除项目"
            aria-label={`删除项目 ${project.title}`}
            onClick={() => onDelete(project)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </article>
  )
}
