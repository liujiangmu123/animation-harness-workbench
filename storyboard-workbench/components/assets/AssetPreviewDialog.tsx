'use client'

import { useRef, useState } from 'react'
import { Check, ChevronDown, ChevronRight, Download, ImageIcon, Layers, RotateCcw, Star, Trash2, XCircle } from 'lucide-react'
import type { AssetVersion, Project, Shot } from '@/lib/contracts'
import { FACT_CHECK_LABELS } from '@/lib/science/schemas'
import { assetUrl } from '@/lib/api-client'
import {
  buildRejectionNote,
  checklistProgress,
  REJECTION_NOTE_MAX_CHARS,
  REJECTION_TEMPLATES,
  REVIEW_CHECKLIST,
  REVIEW_LAYER_LABELS,
  type ReviewLayer,
} from '@/lib/review-checklist'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/review.css'

async function mutate(projectId: string, assetId: string, init: RequestInit) {
  const response = await fetch(`/api/projects/${projectId}/assets/${assetId}`, init)
  const body = await response.json()
  if (!response.ok) throw new Error(body.error?.message || '操作失败')
  return body.data as Project
}

const LAYER_ORDER: ReviewLayer[] = ['artifact', 'fact', 'compliance']
const ZOOM_LEVELS = [1, 1.5, 2] as const

/** 模板归属层 = 其关联清单项的层(无关联时归入通用伪影层) */
function templateLayer(checklistId?: string): ReviewLayer {
  return REVIEW_CHECKLIST.find((item) => item.id === checklistId)?.layer ?? 'artifact'
}

export function AssetPreviewDialog({ project, shot, open, onClose, onProject, onRegenerate }: { project: Project; shot: Shot | null; open: boolean; onClose: () => void; onProject: (project: Project) => void; onRegenerate: (shotId: string) => void }) {
  if (!shot) return null
  const asset = shot.assetVersions.find((version) => version.id === shot.activeAssetId) || shot.assetVersions.at(-1)
  return (
    <Dialog open={open} title={`镜头 ${String(shot.sequence).padStart(2, '0')} · 素材验收`} onClose={onClose} wide>
      {/* key 按镜头+版本重置清单勾选/驳回草稿/缩放,不同素材各自独立验收 */}
      <ReviewBody key={`${shot.id}:${asset?.id ?? 'none'}`} project={project} shot={shot} asset={asset} onProject={onProject} onRegenerate={onRegenerate} />
    </Dialog>
  )
}

function ReviewBody({ project, shot, asset, onProject, onRegenerate }: { project: Project; shot: Shot; asset: AssetVersion | undefined; onProject: (project: Project) => void; onRegenerate: (shotId: string) => void }) {
  const science = shot.science
  // 证据镜头(narrativeRole=evidence 或已录信源):B 层自动展开,B 层 P0 必答
  const evidenceMode = science?.narrativeRole === 'evidence' || (science?.sources?.length ?? 0) > 0
  // factCheck 宽容读取:字段缺失或值不认识时按"未核实"呈现
  const factCheck = science?.factCheck
  const factLabel = (factCheck && FACT_CHECK_LABELS[factCheck]) || FACT_CHECK_LABELS.unverified
  const factClass = factCheck === 'verified' ? 'review-fact-verified' : factCheck === 'disputed' ? 'review-fact-disputed' : 'review-fact-unverified'

  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [panelOpen, setPanelOpen] = useState(true)
  const [layerOpen, setLayerOpen] = useState<Record<ReviewLayer, boolean>>({ artifact: true, fact: evidenceMode, compliance: true })
  const [rejectOpen, setRejectOpen] = useState(false)
  const [selectedTemplates, setSelectedTemplates] = useState<string[]>([])
  const [customNote, setCustomNote] = useState('')
  const [zoom, setZoom] = useState<number>(1)
  const [busy, setBusy] = useState(false)

  const progress = checklistProgress(checked)
  // 必答 P0:A/C 层恒必答;B 层(科学事实)仅证据镜头必答——非科普事实镜头不因 B 层空着被卡
  const requiredP0 = REVIEW_CHECKLIST.filter((item) => item.priority === 'P0' && (item.layer !== 'fact' || evidenceMode))
  const p0Remaining = requiredP0.filter((item) => !checked[item.id]).length
  // 清单面板开启时必答 P0 未全过 → 拦截"通过"(可经"跳过清单"链接确认放行);证据镜头时等价于 checklistProgress.p0Done
  const approveBlocked = panelOpen && p0Remaining > 0

  const rejectionNote = buildRejectionNote(selectedTemplates, customNote)
  const selectedTexts = REJECTION_TEMPLATES.filter((template) => selectedTemplates.includes(template.id)).map((template) => template.text)
  const rawNoteLength = [...selectedTexts, ...(customNote.trim() ? [customNote.trim()] : [])].join('\n').length
  const noteTruncated = rawNoteLength > REJECTION_NOTE_MAX_CHARS

  const action = async (name: 'activate' | 'approve' | 'cover', assetId = asset?.id) => {
    if (!assetId) return
    onProject(await mutate(project.id, assetId, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: name, note: '' }) }))
  }
  const confirmReject = async () => {
    if (!asset || !rejectionNote.trim()) return
    setBusy(true)
    try {
      onProject(await mutate(project.id, asset.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'reject', note: rejectionNote }) }))
      setRejectOpen(false)
      setSelectedTemplates([])
      setCustomNote('')
    } finally {
      setBusy(false)
    }
  }
  const skipChecklistApprove = () => {
    if (window.confirm('跳过验收清单,直接通过该素材?(建议仅在紧急情况下使用)')) void action('approve')
  }
  const remove = async () => {
    if (!asset || !window.confirm('删除当前素材版本？')) return
    onProject(await mutate(project.id, asset.id, { method: 'DELETE' }))
  }
  // 提升为背景板（两层素材模型）：把该图片素材复制进项目 backgrounds/，全片镜头可引用垫底
  const promoteBackground = async () => {
    if (!asset) return
    const response = await fetch(`/api/projects/${project.id}/backgrounds`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fromAssetId: asset.id }),
    })
    const body = await response.json().catch(() => ({}))
    if (!response.ok) return window.alert(body.error?.message || '提升失败')
    onProject(body.data.project as Project)
    window.alert(`已提升为背景板「${body.data.background?.name ?? ''}」，可在镜头素材栏的「背景」入口引用`)
  }
  const toggleCheck = (id: string) => setChecked((current) => ({ ...current, [id]: !current[id] }))
  const toggleTemplate = (id: string) => setSelectedTemplates((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  // 放大检查:150%/200% 时 overflow 拖动平移(报告 2.10 放大分区法)
  const scrollRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const onStageMouseDown = (event: React.MouseEvent) => {
    if (zoom === 1 || !scrollRef.current) return
    event.preventDefault()
    dragRef.current = { x: event.clientX, y: event.clientY, left: scrollRef.current.scrollLeft, top: scrollRef.current.scrollTop }
  }
  const onStageMouseMove = (event: React.MouseEvent) => {
    const drag = dragRef.current
    if (!drag || !scrollRef.current) return
    scrollRef.current.scrollLeft = drag.left - (event.clientX - drag.x)
    scrollRef.current.scrollTop = drag.top - (event.clientY - drag.y)
  }
  const onStageMouseUp = () => { dragRef.current = null }

  return (
    <div className="asset-review-layout">
      <div className="asset-stage review-stage-wrap">
        {asset && asset.kind !== 'video' && (
          <div className="review-zoom-bar" role="group" aria-label="放大检查">
            {ZOOM_LEVELS.map((level) => (
              <button key={level} type="button" className={zoom === level ? 'review-zoom-active' : ''} title={level === 1 ? '原始大小' : `放大到 ${level * 100}% 逐区检查手部/文字/反射等高危区`} onClick={() => setZoom(level)}>
                {level * 100}%
              </button>
            ))}
          </div>
        )}
        {asset ? (
          asset.kind === 'video' ? (
            <video src={assetUrl(project.id, asset.id)} controls autoPlay />
          ) : (
            <div ref={scrollRef} className={`review-stage-scroll ${zoom > 1 ? 'review-zoomed' : ''}`} onMouseDown={onStageMouseDown} onMouseMove={onStageMouseMove} onMouseUp={onStageMouseUp} onMouseLeave={onStageMouseUp}>
              <div className="review-zoom-inner" style={{ transform: zoom === 1 ? undefined : `scale(${zoom})` }}>
                <img src={assetUrl(project.id, asset.id)} alt="素材大图预览" draggable={false} />
              </div>
            </div>
          )
        ) : (
          <div className="missing-asset"><ImageIcon size={38} /><span>暂无素材</span></div>
        )}
      </div>
      <aside className="asset-review-panel">
        <div><span className="meta-label">台词</span><p>{shot.scriptText || '无台词'}</p></div>
        <div><span className="meta-label">生成提示词</span><p>{asset?.prompt || shot.visualPrompt || '无提示词'}</p></div>
        {asset && <div className="asset-meta"><span>{asset.generator}</span><span>{asset.model || '未记录模型'}</span><span>{(asset.fileSize / 1024 / 1024).toFixed(2)} MB</span></div>}
        <div className="review-fact-row">
          <span className={`review-fact-badge ${factClass}`}>事实核查:{factLabel}</span>
          <span className="review-fact-sources">信源 {science?.sources?.length ?? 0} 条{evidenceMode ? ' · 证据镜头,科学事实 P0 必答' : ''}</span>
        </div>
        <section className="review-checklist">
          <button type="button" className="review-checklist-summary" onClick={() => setPanelOpen((value) => !value)}>
            {panelOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            <span>验收清单</span>
            <span className="review-checklist-progress">{progress.done}/{progress.total}{p0Remaining === 0 ? ' · P0 必检已全过' : ` · P0 必检剩 ${p0Remaining} 项`}</span>
          </button>
          {panelOpen && (
            <div className="review-checklist-body">
              {LAYER_ORDER.map((layer) => {
                const items = REVIEW_CHECKLIST.filter((item) => item.layer === layer)
                const doneCount = items.filter((item) => checked[item.id]).length
                const isOpen = layerOpen[layer]
                return (
                  <div key={layer} className="review-layer">
                    <button type="button" className="review-layer-title" onClick={() => setLayerOpen((current) => ({ ...current, [layer]: !current[layer] }))}>
                      {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                      <span>{REVIEW_LAYER_LABELS[layer]}</span>
                      <span className="review-checklist-progress">{doneCount}/{items.length}</span>
                      {layer === 'fact' && evidenceMode && <span className="review-layer-note">必答</span>}
                    </button>
                    {isOpen && items.map((item) => (
                      <label key={item.id} className="review-check-item" title={item.hint}>
                        <input type="checkbox" checked={Boolean(checked[item.id])} onChange={() => toggleCheck(item.id)} />
                        {item.priority === 'P0' ? <span className="review-p0-dot" aria-label="P0 必检" /> : <span className="review-p-dot-placeholder" />}
                        <span className="review-check-label">{item.label}<span className="review-check-priority">{item.priority}</span></span>
                      </label>
                    ))}
                  </div>
                )
              })}
            </div>
          )}
        </section>
        <div className="version-rail">
          {shot.assetVersions.map((version, index) => <button key={version.id} className={version.id === asset?.id ? 'active' : ''} onClick={() => action('activate', version.id)}><span>V{index + 1}</span><small>{version.reviewStatus === 'approved' ? '通过' : version.reviewStatus === 'rejected' ? '驳回' : '待验收'}</small></button>)}
        </div>
        {asset && <div className="review-actions">
          <Button variant="primary" icon={<Check size={15} />} disabled={approveBlocked} title={approveBlocked ? `尚有 ${p0Remaining} 项 P0 必检未勾选,完成清单后才能通过;紧急时可用下方"跳过清单直接通过"` : undefined} onClick={() => action('approve')}>通过</Button>
          <Button icon={<XCircle size={15} />} onClick={() => setRejectOpen((value) => !value)}>驳回</Button>
          <Button icon={<RotateCcw size={15} />} onClick={() => onRegenerate(shot.id)}>重新生成</Button>
          <Button icon={<Star size={15} />} onClick={() => action('cover')}>设为封面</Button>
          {asset.kind === 'image' && <Button icon={<Layers size={15} />} title="复制为项目背景板：一个风格的背景生成一次，全片镜头引用垫底，镜头素材退化为前景层" onClick={promoteBackground}>提升为背景板</Button>}
          <a className="button button-secondary" href={assetUrl(project.id, asset.id)} download={asset.fileName}><Download size={15} /><span>下载</span></a>
          <Button variant="danger" icon={<Trash2 size={15} />} onClick={remove}>删除版本</Button>
        </div>}
        {asset && approveBlocked && <button type="button" className="review-skip-link" onClick={skipChecklistApprove}>跳过清单直接通过</button>}
        {asset && rejectOpen && (
          <div className="review-reject-panel">
            <h4>驳回原因(会逐字进入下一次生成任务的修正要求)</h4>
            {LAYER_ORDER.map((layer) => {
              const templates = REJECTION_TEMPLATES.filter((template) => templateLayer(template.checklistId) === layer)
              if (templates.length === 0) return null
              return (
                <div key={layer} className="review-template-group">
                  <div className="review-template-group-title">{REVIEW_LAYER_LABELS[layer]}</div>
                  <div className="review-template-list">
                    {templates.map((template) => (
                      <button key={template.id} type="button" className={selectedTemplates.includes(template.id) ? 'review-template-active' : ''} title={template.text} onClick={() => toggleTemplate(template.id)}>
                        {template.label}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
            <textarea className="review-custom-note" placeholder="自定义补充:该镜头特有的位置、正确文本、目标数量等(会拼在模板之后)" value={customNote} onChange={(event) => setCustomNote(event.target.value)} />
            <div className="review-note-preview">
              <div className="review-note-preview-title">
                <span>将发送的驳回文本</span>
                <span className={noteTruncated ? 'review-note-count-over' : ''}>{rejectionNote.length}/{REJECTION_NOTE_MAX_CHARS}{noteTruncated ? '(超限已截断)' : ''}</span>
              </div>
              {rejectionNote || '尚未选择模板或填写补充'}
            </div>
            <div className="review-reject-actions">
              <Button variant="danger" icon={<XCircle size={15} />} disabled={!rejectionNote.trim() || busy} onClick={confirmReject}>确认驳回</Button>
              <Button onClick={() => setRejectOpen(false)}>收起</Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
