'use client'

import { useEffect, useMemo, useState } from 'react'
import { AudioWaveform, RefreshCw } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import type { WovenCue } from '@/lib/sound-weave'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/methodology.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
  /** 写回成功后刷新编辑器里的项目状态 */
  onProject: (project: Project) => void
  onToast: (message: string) => void
}

type WeaveRow = { shotId: string; cues: WovenCue[] }

/** 运动音效编织：按每镜节拍单与运动预设自动织出 SFX cue（dryRun 预览 → 确认写回 sound.sfx；重复编织幂等） */
export function SoundWeaveDialog({ project, open, onClose, onProject, onToast }: Props) {
  const [rows, setRows] = useState<WeaveRow[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [applying, setApplying] = useState(false)
  const [error, setError] = useState('')

  const preview = async () => {
    setLoading(true)
    setError('')
    try {
      const result = await api.weaveSfx(project.id, true)
      setRows(result.shots)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '编织预览失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!open) return
    setRows(null)
    void preview()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, project.id])

  const apply = async () => {
    setApplying(true)
    setError('')
    try {
      await api.weaveSfx(project.id, false)
      onProject(await api.getProject(project.id))
      onToast('音效编织已写回全部镜头的 sound.sfx（[auto] 行可重织，手填行原样保留）')
      onClose()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '写回失败')
    } finally {
      setApplying(false)
    }
  }

  const stats = useMemo(() => {
    const list = rows ?? []
    const all = list.flatMap((row) => row.cues)
    return {
      shots: list.filter((row) => row.cues.length > 0).length,
      total: all.length,
      primary: all.filter((cue) => cue.layer === 'primary').length,
      user: all.filter((cue) => cue.source === 'user').length,
    }
  }, [rows])

  const shotLabel = (shotId: string) => {
    const index = project.shots.findIndex((shot) => shot.id === shotId)
    return index === -1 ? shotId : `镜头 ${String(index + 1).padStart(2, '0')}`
  }
  const shotScript = (shotId: string) => {
    const shot = project.shots.find((item) => item.id === shotId)
    const text = shot?.scriptText.trim() ?? ''
    return text.length > 20 ? `${text.slice(0, 20)}…` : text
  }

  return (
    <Dialog open={open} title="音效编织" onClose={onClose} wide>
      <div className="mth-body">
        <p className="mth-hint">
          按每镜节拍单与运动预设的声音签名自动编织 SFX：primary 层压事件重音（每秒 ≤1 记、间隔 ≥600ms），subtle 层给细微动作低响度存在感。
          手填 cue 一律保留，[auto] 行重复编织幂等。预览满意后写回，「音效提示单」即可导出交给音效环节。
        </p>
        {loading && <p className="mth-hint">正在编织预览…</p>}
        {error && <p className="form-error">{error}</p>}

        {rows && !loading && (
          <>
            <div className="weave-summary">
              <div className="weave-stat"><small>有声镜头</small><strong>{stats.shots}/{project.shots.length}</strong></div>
              <div className="weave-stat"><small>总 cue 数</small><strong>{stats.total}</strong></div>
              <div className="weave-stat"><small>primary 重音</small><strong>{stats.primary}</strong></div>
              <div className="weave-stat"><small>手填保留</small><strong>{stats.user}</strong></div>
            </div>

            {rows.map((row) => (
              <section key={row.shotId} className="weave-shot">
                <div className="weave-shot-head">
                  {shotLabel(row.shotId)}
                  <span className="mth-hint">{shotScript(row.shotId)}</span>
                </div>
                {row.cues.length === 0 ? (
                  <p className="weave-empty">无节拍单与接缝声钉——该镜不编织（先在「配音与节拍」里生成节拍单）。</p>
                ) : (
                  <table className="weave-table">
                    <tbody>
                      {row.cues.map((cue, index) => (
                        <tr key={index}>
                          <td className="num">{cue.atMs !== undefined ? `${cue.atMs}ms` : '—'}</td>
                          <td>{cue.type}</td>
                          <td>{cue.event}</td>
                          <td className="num">{cue.gainDb !== undefined ? `${cue.gainDb}dB` : '—'}</td>
                          <td>
                            <span className={`weave-layer weave-layer-${cue.layer}`}>{cue.layer === 'primary' ? '重音' : '细语'}</span>
                            {cue.source === 'user' && <span className="weave-layer weave-source-user" style={{ marginLeft: 4 }}>手填</span>}
                          </td>
                          <td>{cue.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            ))}

            <div className="emo-actions">
              <Button icon={<RefreshCw size={15} />} disabled={loading} onClick={() => void preview()}>重新预览</Button>
              <Button variant="primary" icon={<AudioWaveform size={15} />} disabled={applying || stats.total === 0} onClick={() => void apply()}>
                {applying ? '写回中…' : '写回全部镜头'}
              </Button>
            </div>
          </>
        )}
      </div>
      <footer className="mth-footnote">primary 间隔 ≥600ms · 同 target 500ms 不重复 · 距手填 cue &lt;150ms 的 auto 行放弃 · 开场 400ms 至多 1 记重音</footer>
    </Dialog>
  )
}
