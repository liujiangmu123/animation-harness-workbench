'use client'

import { useEffect, useState } from 'react'
import { ClipboardCopy, Download, FileSpreadsheet } from 'lucide-react'
import { cueSheetToMarkdown, searchKeywordsOf, type SfxCueSheetRow } from '@/lib/library/sfx-map'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { SFX_SLOT_LABELS, SFX_TYPE_LABELS } from '@/components/storyboard/seam-meta'
import '@/app/styles/v2-seam-audio-style.css'

type Props = {
  projectId: string
  open: boolean
  onClose: () => void
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const holder = document.createElement('textarea')
    holder.value = text
    holder.style.position = 'fixed'
    holder.style.opacity = '0'
    document.body.appendChild(holder)
    holder.select()
    const done = document.execCommand('copy')
    holder.remove()
    return done
  }
}

export function SfxCueSheetDialog({ projectId, open, onClose }: Props) {
  const [rows, setRows] = useState<SfxCueSheetRow[] | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setRows(null)
    setError('')
    setCopied(false)
    api.getSfxCueSheet(projectId)
      .then(({ rows: list }) => { if (!cancelled) setRows(list) })
      .catch((caught) => { if (!cancelled) setError(caught instanceof Error ? caught.message : '生成提示单失败') })
    return () => { cancelled = true }
  }, [open, projectId])

  const copyMarkdown = async () => {
    if (!rows) return
    if (await copyText(cueSheetToMarkdown(rows))) setCopied(true)
  }

  const hasRows = rows !== null && rows.length > 0

  return (
    <Dialog open={open} title="音效提示单" onClose={onClose} wide>
      <div className="cue-sheet-body">
        <div className="cue-sheet-toolbar">
          <p>按镜头运动预设自动映射（事件驱动），人工音效以「人工」槽位附于该镜头之后。规则：每镜头 ≤3 个自动音效；同帧最多一个重音效；峰值只允许落在视觉帧后 0-40ms；任何音效不得压过旁白。</p>
          <a
            className={`button button-secondary ${hasRows ? '' : 'button-disabled'}`}
            href={`/api/projects/${projectId}/sfx-cue-sheet?format=csv`}
            download
            aria-disabled={!hasRows}
          ><FileSpreadsheet size={15} /><span>下载 CSV</span></a>
          <Button
            icon={<ClipboardCopy size={15} />}
            disabled={!hasRows}
            title="复制 Markdown 表格，可直接粘进飞书/Notion 交给混音"
            onClick={copyMarkdown}
          >{copied ? '已复制' : '复制 Markdown'}</Button>
          <a
            className="button button-secondary"
            href={`/api/projects/${projectId}/sfx-cue-sheet?format=markdown`}
            download
          ><Download size={15} /><span>下载 Markdown</span></a>
        </div>
        {error && <p className="form-error">{error}</p>}
        {rows === null && !error && <div className="cue-empty">正在生成提示单…</div>}
        {rows !== null && rows.length === 0 && (
          <div className="cue-empty">
            <strong>当前没有可映射的音效事件</strong>
            <span>先在镜头的「运动设计」里选择入场/强调/转场预设（whoosh、pop、tick 等会按预设自动生成），或手动添加音效事件。</span>
          </div>
        )}
        {hasRows && (
          <div className="cue-table-wrap">
            <table className="cue-table">
              <thead>
                <tr>
                  <th>镜头</th><th>槽位</th><th>预设</th><th>类型</th><th>锚点 / 时间点</th><th>素材时长</th>
                  <th>峰值偏移</th><th>能量</th><th>增益</th><th>建议素材关键词</th><th>备注</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={`${row.shotId}-${row.slot}-${index}`} className={row.slot === 'manual' ? 'cue-row-manual' : ''}>
                    <td className="cue-shot">{String(row.shotSequence).padStart(2, '0')}</td>
                    <td>{SFX_SLOT_LABELS[row.slot]}</td>
                    <td>{row.presetId ? <code>{row.presetId}</code> : '—'}</td>
                    <td>{SFX_TYPE_LABELS[row.sfxType]}</td>
                    <td>{row.anchor}{row.atMs !== undefined ? `（${row.atMs}ms）` : ''}</td>
                    <td>{row.durationHint || '—'}</td>
                    <td>{row.peakOffsetHint || '—'}</td>
                    <td><span className={`cue-energy cue-energy-${row.energy}`}>{row.energy}</span></td>
                    <td>{row.gainDb}dB</td>
                    <td>{searchKeywordsOf(row)}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Dialog>
  )
}
