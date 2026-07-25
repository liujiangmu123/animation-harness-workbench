'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Clapperboard } from 'lucide-react'
import { api } from '@/lib/api-client'
import type { AspectRatio, StylePreset } from '@/lib/contracts'
import type { Series } from '@/lib/series-store'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { PaletteStrip } from '@/components/library/PaletteStrip'
import '@/app/styles/series.css'

/** 系列下一集集号:当前最大集号 +1(空系列即 EP1) */
function nextEpisodeNo(series: Series): number {
  return series.episodes.reduce((max, episode) => Math.max(max, episode.episodeNo), 0) + 1
}

/** 系列是否录制过片头/片尾镜头模板(templates 为可选字段,旧系列没有) */
function hasSeriesTemplates(series: Series | undefined): boolean {
  return Boolean(series?.templates?.opener?.length || series?.templates?.ender?.length)
}

export function ProjectCreateDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [brief, setBrief] = useState('')
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16')
  const [shotCount, setShotCount] = useState(6)
  const [visualDirection, setVisualDirection] = useState('')
  const [styles, setStyles] = useState<StylePreset[]>([])
  const [styleId, setStyleId] = useState('')
  const [seriesList, setSeriesList] = useState<Series[]>([])
  const [seriesId, setSeriesId] = useState('')
  const [insertTemplates, setInsertTemplates] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.getStyles().then(setStyles).catch(() => setStyles([]))
  }, [])

  useEffect(() => {
    let cancelled = false
    const loadSeries = async () => {
      try {
        const response = await fetch('/api/series')
        if (!response.ok) return
        const body = (await response.json()) as { data?: Series[] }
        if (!cancelled && Array.isArray(body.data)) setSeriesList(body.data)
      } catch {
        // 无 API 环境(如测试)静默:下拉保持仅「无」
      }
    }
    void loadSeries()
    return () => {
      cancelled = true
    }
  }, [])

  const submit = async () => {
    setLoading(true)
    setError('')
    try {
      const project = await api.createProject({
        title,
        brief,
        aspectRatio,
        shotCount,
        visualDirection,
        ...(styleId ? { styleId } : {}),
        generateScript: true,
      })
      // 创建流程本身不改:创建成功后追加一步应用系列,失败只告警不阻断进入编辑器
      if (seriesId) {
        try {
          const response = await fetch(`/api/projects/${project.id}/apply-series`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              seriesId,
              insertTemplates: insertTemplates && hasSeriesTemplates(seriesList.find((series) => series.id === seriesId)),
            }),
          })
          if (!response.ok) throw new Error(`apply-series ${response.status}`)
        } catch (caught) {
          console.warn('[series] 新项目应用系列失败(可稍后在项目库重新应用):', caught)
        }
      }
      router.push(`/projects/${project.id}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '创建失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} title="新建分镜项目" onClose={onClose}>
      <div className="form-stack">
        <label>项目名称<input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="例如：忙碌不等于产出" /></label>
        <label>主题与要求<textarea value={brief} onChange={(e) => setBrief(e.target.value)} rows={4} placeholder="受众、语气、核心观点、预计时长……" /></label>
        <div className="form-grid">
          <label>画面比例<select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}>
            {['16:9', '9:16', '1:1', '4:3', '4:5'].map((value) => <option key={value}>{value}</option>)}
          </select></label>
          <label>镜头数量<input type="number" min={1} max={100} value={shotCount} onChange={(e) => setShotCount(Number(e.target.value))} /></label>
        </div>
        <label>视觉方向<textarea value={visualDirection} onChange={(e) => setVisualDirection(e.target.value)} rows={3} placeholder="写实、自然光、低饱和、适合知识短视频……" /></label>
        <div className="style-select-block">
          <span className="style-select-label">视觉风格</span>
          <div className="style-select-scroll">
            <button
              type="button"
              className={`style-select-card ${styleId === '' ? 'selected' : ''}`}
              onClick={() => setStyleId('')}
            >
              <span className="palette-strip palette-default" aria-hidden="true"><span /><span /><span /><span /></span>
              <strong>默认</strong>
            </button>
            {styles.map((style) => (
              <button
                type="button"
                key={style.id}
                className={`style-select-card ${styleId === style.id ? 'selected' : ''}`}
                title={style.description || style.name}
                onClick={() => setStyleId(style.id)}
              >
                <PaletteStrip palette={style.palette} />
                <strong>{style.name}</strong>
              </button>
            ))}
          </div>
        </div>
        {seriesList.length > 0 && (
          <div className="series-select-block">
            <label>
              所属系列
              <select value={seriesId} onChange={(e) => setSeriesId(e.target.value)}>
                <option value="">无</option>
                {seriesList.map((series) => (
                  <option key={series.id} value={series.id}>
                    {series.title} · 将登记为 EP{nextEpisodeNo(series)}
                  </option>
                ))}
              </select>
            </label>
            <p className="series-select-hint">新项目将继承系列的视觉规范、运动规范、角色库与风格</p>
            {seriesId && (() => {
              const selected = seriesList.find((series) => series.id === seriesId)
              const available = hasSeriesTemplates(selected)
              return (
                <div className="series-template-toggle">
                  <label className={available ? '' : 'disabled'}>
                    <input
                      type="checkbox"
                      disabled={!available}
                      checked={available && insertTemplates}
                      onChange={(e) => setInsertTemplates(e.target.checked)}
                    />
                    插入系列片头/片尾模板
                  </label>
                  {!available && <span className="series-template-note">该系列尚未录制模板</span>}
                </div>
              )
            })()}
          </div>
        )}
        {error && <p className="form-error">{error}</p>}
        <footer className="dialog-actions">
          <Button onClick={onClose}>取消</Button>
          <Button variant="primary" icon={<Clapperboard size={16} />} disabled={!title.trim() || loading} onClick={submit}>
            {loading ? '创建中' : '创建项目'}
          </Button>
        </footer>
      </div>
    </Dialog>
  )
}
