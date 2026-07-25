'use client'

import { useCallback, useEffect, useRef, useState, type DragEvent } from 'react'
import { Music4, Trash2, UploadCloud } from 'lucide-react'
import type { SfxCue } from '@/lib/contracts'
import type { SfxLibraryEntry } from '@/lib/sfx-library-store'
import { SFX_TYPE_LABELS, SFX_TYPE_ORDER } from '@/components/storyboard/seam-meta'
import css from './sfx-library.module.css'

type SfxEventType = SfxCue['type']

async function errorMessageOf(response: Response, fallback: string): Promise<string> {
  try {
    const body = (await response.json()) as { error?: { message?: string } }
    return body.error?.message || fallback
  } catch {
    return fallback
  }
}

/** 浏览器侧探测音频时长（拿不到就缺省，不阻塞上传） */
function probeAudioDurationMs(file: File): Promise<number | undefined> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const audio = document.createElement('audio')
    const finish = (value: number | undefined) => {
      URL.revokeObjectURL(url)
      resolve(value)
    }
    audio.preload = 'metadata'
    audio.onloadedmetadata = () =>
      finish(Number.isFinite(audio.duration) && audio.duration > 0 ? Math.round(audio.duration * 1000) : undefined)
    audio.onerror = () => finish(undefined)
    audio.src = url
  })
}

function formatDuration(ms?: number): string {
  if (!ms) return '时长未知'
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`
}

function formatSize(bytes: number): string {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))}KB` : `${(bytes / (1024 * 1024)).toFixed(1)}MB`
}

export function SfxLibrary() {
  const [entries, setEntries] = useState<SfxLibraryEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<SfxEventType | 'all'>('all')
  const [dragActive, setDragActive] = useState(false)
  const [uploading, setUploading] = useState(0)
  const [busyIds, setBusyIds] = useState<Set<string>>(new Set())
  const [message, setMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch('/api/sfx')
      .then(async (response) => {
        if (!response.ok) throw new Error(await errorMessageOf(response, '加载音效库失败'))
        const body = (await response.json()) as { data: { entries: SfxLibraryEntry[] } }
        setEntries(body.data.entries)
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : '加载音效库失败'))
      .finally(() => setLoading(false))
  }, [])

  const uploadFiles = useCallback(async (files: File[]) => {
    const audioFiles = files.filter((file) => file.type.startsWith('audio/'))
    if (audioFiles.length === 0) {
      setMessage('请选择音频文件（mp3 / wav / ogg 等）')
      return
    }
    // 累加而非覆盖：上传中再拖入新批次时计数依然正确
    setUploading((count) => count + audioFiles.length)
    let failed = 0
    // 逐个上传：进度可见，也避免一次失败连坐整批
    for (const file of audioFiles) {
      try {
        const durationMs = await probeAudioDurationMs(file)
        const form = new FormData()
        form.append('file', file)
        form.append('name', file.name.replace(/\.[^.]+$/, ''))
        if (durationMs) form.append('durationMs', String(durationMs))
        const response = await fetch('/api/sfx', { method: 'POST', body: form })
        if (!response.ok) throw new Error(await errorMessageOf(response, '上传失败'))
        const body = (await response.json()) as { data: SfxLibraryEntry }
        setEntries((current) => [body.data, ...current])
      } catch {
        failed += 1
      } finally {
        setUploading((count) => count - 1)
      }
    }
    setMessage(failed === 0 ? `已上传 ${audioFiles.length} 个音效` : `上传完成：成功 ${audioFiles.length - failed}，失败 ${failed}`)
  }, [])

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragActive(false)
    void uploadFiles([...event.dataTransfer.files])
  }

  const withRowBusy = async (id: string, task: () => Promise<void>) => {
    setBusyIds((current) => new Set(current).add(id))
    try {
      await task()
    } finally {
      setBusyIds((current) => {
        const next = new Set(current)
        next.delete(id)
        return next
      })
    }
  }

  const toggleTag = (entry: SfxLibraryEntry, tag: SfxEventType) =>
    withRowBusy(entry.id, async () => {
      const tags = entry.tags.includes(tag) ? entry.tags.filter((item) => item !== tag) : [...entry.tags, tag]
      try {
        const response = await fetch(`/api/sfx/${entry.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tags }),
        })
        if (!response.ok) throw new Error(await errorMessageOf(response, '标签更新失败'))
        const body = (await response.json()) as { data: SfxLibraryEntry }
        setEntries((current) => current.map((item) => (item.id === entry.id ? body.data : item)))
      } catch (caught) {
        setMessage(caught instanceof Error ? caught.message : '标签更新失败')
      }
    })

  const removeEntry = (entry: SfxLibraryEntry) => {
    if (!window.confirm(`删除音效“${entry.name}”？该操作不可撤销。`)) return
    void withRowBusy(entry.id, async () => {
      try {
        const response = await fetch(`/api/sfx/${entry.id}`, { method: 'DELETE' })
        if (!response.ok) throw new Error(await errorMessageOf(response, '删除失败'))
        setEntries((current) => current.filter((item) => item.id !== entry.id))
        setMessage('音效已删除')
      } catch (caught) {
        setMessage(caught instanceof Error ? caught.message : '删除失败')
      }
    })
  }

  // 与后端 findSfxByEventType 同口径：tag 命中优先，名字含类型词兜底
  const visible = filter === 'all'
    ? entries
    : entries.filter((entry) => entry.tags.includes(filter) || entry.name.toLowerCase().includes(filter))

  return (
    <div className="library-panel">
      <div className="library-panel-head">
        <div>
          <h1>音效库</h1>
          <p>跨项目复用的全局音效仓库：上传素材、按事件类型打标，音效提示单会自动给出库内候选。</p>
        </div>
      </div>

      <div
        className={`${css.dropZone} ${dragActive ? css.dropZoneActive : ''}`}
        role="button"
        tabIndex={0}
        aria-label="上传音效"
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') fileInputRef.current?.click() }}
        onDragOver={(event) => { event.preventDefault(); setDragActive(true) }}
        onDragLeave={() => setDragActive(false)}
        onDrop={onDrop}
      >
        <UploadCloud size={26} />
        <strong>拖放音频到这里，或点击选择文件（可多选）</strong>
        <small>支持 mp3 / wav / ogg / flac / m4a 等常见格式，单个 ≤50MB；上传后点标签 chips 标注事件类型</small>
      </div>
      <input
        ref={fileInputRef}
        className={css.hiddenInput}
        type="file"
        accept="audio/*"
        multiple
        onChange={(event) => {
          void uploadFiles([...(event.target.files ?? [])])
          event.target.value = ''
        }}
      />
      {uploading > 0 && <p className={css.uploadingNote}>正在上传，剩余 {uploading} 个…</p>}

      <div className={css.toolbar}>
        <label>
          按事件类型筛选
          <select value={filter} onChange={(event) => setFilter(event.target.value as SfxEventType | 'all')}>
            <option value="all">全部类型</option>
            {SFX_TYPE_ORDER.map((type) => (
              <option key={type} value={type}>{SFX_TYPE_LABELS[type]}</option>
            ))}
          </select>
        </label>
        <span className={css.count}><strong>{visible.length}</strong> / {entries.length} 个音效</span>
      </div>

      {loading && <div className="library-loading">正在加载音效库…</div>}
      {error && <p className="form-error">{error}</p>}
      {!loading && !error && visible.length === 0 && (
        <div className="library-loading">
          {entries.length === 0 ? '音效库还是空的，把常用 whoosh / pop / tick 素材拖进来吧。' : '该事件类型下没有匹配的音效。'}
        </div>
      )}

      <div className={css.list}>
        {visible.map((entry) => {
          const busy = busyIds.has(entry.id)
          return (
            <article key={entry.id} className={css.row}>
              <div className={css.rowMain}>
                <h2 className={css.rowName}><Music4 size={14} /><span title={entry.name}>{entry.name}</span></h2>
                <span className={css.rowMeta}>{formatDuration(entry.durationMs)} · {formatSize(entry.sizeBytes)}</span>
              </div>
              <div className={css.tagChips} aria-label={`${entry.name} 的事件类型标签`}>
                {SFX_TYPE_ORDER.map((type) => (
                  <button
                    key={type}
                    className={`${css.tagChip} ${entry.tags.includes(type) ? css.tagChipActive : ''}`}
                    disabled={busy}
                    title={entry.tags.includes(type) ? '点击移除该标签' : '点击添加该标签'}
                    onClick={() => void toggleTag(entry, type)}
                  >{SFX_TYPE_LABELS[type]}</button>
                ))}
              </div>
              <audio className={css.audio} controls preload="none" src={`/api/sfx/${entry.id}`} />
              <button
                className="icon-button small danger"
                title="删除音效"
                aria-label={`删除音效 ${entry.name}`}
                disabled={busy}
                onClick={() => removeEntry(entry)}
              ><Trash2 size={14} /></button>
            </article>
          )
        })}
      </div>
      {message && <div className="toast" role="status" onAnimationEnd={() => setMessage('')}>{message}</div>}
    </div>
  )
}
