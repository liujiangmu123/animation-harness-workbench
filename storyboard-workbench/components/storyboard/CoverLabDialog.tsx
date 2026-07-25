'use client'

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  Archive,
  BadgeCheck,
  CircleX,
  Flame,
  Info,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  TriangleAlert,
  Undo2,
} from 'lucide-react'
import type { Project } from '@/lib/contracts'
import type { CoverStatus, CoverVariant } from '@/lib/cover-store'
import {
  MANUAL_CHECKLIST_ITEMS,
  checklistProgress,
  lintCoverVariant,
  lintCovers,
  titleHookSignals,
  type CoverFinding,
  type CoverLintLevel,
} from '@/lib/cover-lint'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/cover-lab.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
}

// 抖音死亡区(报告 2.1 节,1080×1920 竖版):顶 ~200px 状态栏/导航,底 ~350px 文案/话题/唱片,右 ~150px 头像与赞评转
const DEAD_ZONE_TOP_PCT = (200 / 1920) * 100
const DEAD_ZONE_BOTTOM_PCT = (350 / 1920) * 100
const DEAD_ZONE_RIGHT_PCT = (150 / 1080) * 100
// 主页作品墙裁切为中央 3:4(1080×1440):上下各留 240/1920 = 12.5%
const SAFE_34_INSET_PCT = ((1920 - 1440) / 2 / 1920) * 100

const pct = (value: number) => `${value}%`

const STATUS_LABELS: Record<CoverStatus, string> = {
  draft: '草稿',
  candidate: '候选',
  published: '已发布',
  retired: '退役',
}

const LEVEL_META: Record<CoverLintLevel, { label: string; icon: typeof CircleX }> = {
  error: { label: '错误', icon: CircleX },
  warn: { label: '警告', icon: TriangleAlert },
  info: { label: '提示', icon: Info },
}

type FormState = {
  id: string | null
  label: string
  sourceAssetId: string
  overlayText: string
  titleCandidate: string
  honestyNote: string
  checklist: Record<string, boolean>
}

function emptyForm(): FormState {
  return { id: null, label: '', sourceAssetId: '', overlayText: '', titleCandidate: '', honestyNote: '', checklist: {} }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  const body = await response.json().catch(() => null)
  if (!response.ok) throw new Error(body?.error?.message || '请求失败')
  return body.data as T
}

/** 双预览:168×94 信息流实际尺寸 + 抖音 9:16 死亡区遮罩(同一底图同一大字) */
function CoverFrames({ projectId, variant }: { projectId: string; variant: Pick<CoverVariant, 'label' | 'sourceAssetId' | 'overlayText'> }) {
  const src = variant.sourceAssetId ? `/api/projects/${projectId}/assets/${variant.sourceAssetId}` : null
  const overlay = variant.overlayText.trim()
  return (
    <div className="coverlab-frames">
      <figure className="coverlab-thumb">
        <div className="coverlab-frame coverlab-frame-169">
          {src ? <img src={src} alt={`变体 ${variant.label} 底图`} /> : <span className="coverlab-noimg">无底图</span>}
          {overlay !== '' && <span className="coverlab-overlay-text">{overlay}</span>}
        </div>
        <figcaption>168×94 · 信息流实际尺寸</figcaption>
      </figure>
      <figure className="coverlab-thumb">
        <div className="coverlab-frame coverlab-frame-916">
          {src ? <img src={src} alt="" /> : <span className="coverlab-noimg">无底图</span>}
          {overlay !== '' && <span className="coverlab-overlay-text coverlab-overlay-text-916">{overlay}</span>}
          <i className="coverlab-dz coverlab-dz-top" style={{ height: pct(DEAD_ZONE_TOP_PCT) }} title="顶部 ~200px：状态栏/导航遮挡" />
          <i className="coverlab-dz coverlab-dz-bottom" style={{ height: pct(DEAD_ZONE_BOTTOM_PCT) }} title="底部 ~350px：文案/话题/唱片遮挡" />
          <i
            className="coverlab-dz coverlab-dz-right"
            style={{ width: pct(DEAD_ZONE_RIGHT_PCT), top: pct(DEAD_ZONE_TOP_PCT), bottom: pct(DEAD_ZONE_BOTTOM_PCT) }}
            title="右侧 ~150px：头像与赞/评/转按钮"
          />
          <i
            className="coverlab-safe34"
            style={{ top: pct(SAFE_34_INSET_PCT), bottom: pct(SAFE_34_INSET_PCT) }}
            title="虚线内=中央 3:4：主页作品墙裁切安全区，核心信息放这里"
          />
        </div>
        <figcaption>抖音 9:16 · 红区=UI 遮挡</figcaption>
      </figure>
    </div>
  )
}

export function CoverLabDialog({ project, open, onClose }: Props) {
  const [variants, setVariants] = useState<CoverVariant[] | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [busy, setBusy] = useState(false)

  // 项目内可提升为封面底图的图片素材
  const imageAssets = useMemo(() => {
    const options: { id: string; label: string }[] = []
    for (const shot of project.shots) {
      for (const asset of shot.assetVersions) {
        if (asset.kind === 'image') options.push({ id: asset.id, label: `镜头 ${String(shot.sequence).padStart(2, '0')} · ${asset.fileName}` })
      }
    }
    return options
  }, [project])

  const load = useCallback(async () => {
    try {
      setVariants(await requestJson<CoverVariant[]>(`/api/projects/${project.id}/covers`))
    } catch (error) {
      setVariants([])
      window.alert(error instanceof Error ? error.message : '加载封面变体失败')
    }
  }, [project.id])

  useEffect(() => {
    if (!open) return
    setVariants(null)
    setFormOpen(false)
    load()
  }, [open, load])

  const openCreate = () => { setForm(emptyForm()); setFormOpen(true) }
  const openEdit = (variant: CoverVariant) => {
    setForm({
      id: variant.id,
      label: variant.label,
      sourceAssetId: variant.sourceAssetId ?? '',
      overlayText: variant.overlayText,
      titleCandidate: variant.titleCandidate,
      honestyNote: variant.honestyNote,
      checklist: { ...variant.checklist },
    })
    setFormOpen(true)
  }

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    try {
      await requestJson<CoverVariant>(`/api/projects/${project.id}/covers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(form.id ? { id: form.id } : {}),
          ...(form.label.trim() ? { label: form.label.trim() } : {}),
          ...(form.sourceAssetId ? { sourceAssetId: form.sourceAssetId } : {}),
          overlayText: form.overlayText,
          titleCandidate: form.titleCandidate,
          honestyNote: form.honestyNote,
          checklist: form.checklist,
        }),
      })
      setFormOpen(false)
      await load()
    } catch (error) {
      window.alert(error instanceof Error ? error.message : '保存封面变体失败')
    } finally {
      setBusy(false)
    }
  }

  const patchStatus = async (variant: CoverVariant, status: CoverStatus) => {
    setBusy(true)
    try {
      setVariants(await requestJson<CoverVariant[]>(`/api/projects/${project.id}/covers`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId: variant.id, status }),
      }))
    } catch (error) {
      window.alert(error instanceof Error ? error.message : '状态更新失败')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (variant: CoverVariant) => {
    if (!window.confirm(`删除封面变体「${variant.label}」？`)) return
    setBusy(true)
    try {
      await requestJson(`/api/projects/${project.id}/covers?variantId=${encodeURIComponent(variant.id)}`, { method: 'DELETE' })
      await load()
    } catch (error) {
      window.alert(error instanceof Error ? error.message : '删除封面变体失败')
    } finally {
      setBusy(false)
    }
  }

  // 客户端镜像 coverPublishGuard 的判定口径:candidate 且无 error 级发现 = 可发布
  const readyIds = useMemo(() => {
    if (!variants) return new Set<string>()
    return new Set(
      variants
        .filter((variant) => variant.status === 'candidate' && lintCoverVariant(variant).every((finding) => finding.level !== 'error'))
        .map((variant) => variant.id),
    )
  }, [variants])
  const publishedVariant = variants?.find((variant) => variant.status === 'published') ?? null
  const collectionFindings = useMemo(
    () => (variants ? lintCovers(variants).filter((finding) => !finding.variantId) : []),
    [variants],
  )
  const guardLine = variants === null
    ? '正在加载封面变体…'
    : `发布位：${publishedVariant ? `变体 ${publishedVariant.label}` : '空缺'} · ${readyIds.size > 0 ? `${readyIds.size} 个候选通过自动体检，可设为发布` : '暂无通过体检的候选（先补齐清单并修完 error）'}`

  const statusActions = (variant: CoverVariant, hasError: boolean) => {
    switch (variant.status) {
      case 'draft':
        return (
          <Button icon={<BadgeCheck size={13} />} disabled={busy} title="走完人工清单后升为候选，进入发布对比池" onClick={() => patchStatus(variant, 'candidate')}>升为候选</Button>
        )
      case 'candidate':
        return (
          <>
            <Button
              variant="primary"
              icon={<BadgeCheck size={13} />}
              disabled={busy || hasError}
              title={hasError ? '存在 error 级体检问题，修复后才能发布' : '设为对外使用的封面（其余已发布的自动降为候选）'}
              onClick={() => patchStatus(variant, 'published')}
            >
              设为发布
            </Button>
            <Button icon={<Undo2 size={13} />} disabled={busy} onClick={() => patchStatus(variant, 'draft')}>退回草稿</Button>
          </>
        )
      case 'published':
        return (
          <Button icon={<Archive size={13} />} disabled={busy} title="退役后保留数据，可随时重新启用" onClick={() => patchStatus(variant, 'retired')}>退役</Button>
        )
      case 'retired':
        return (
          <Button icon={<RotateCcw size={13} />} disabled={busy} onClick={() => patchStatus(variant, 'candidate')}>重新启用</Button>
        )
    }
  }

  const renderCard = (variant: CoverVariant) => {
    const findings = lintCoverVariant(variant)
    const countOf = (level: CoverLintLevel) => findings.filter((finding) => finding.level === level).length
    const hasError = countOf('error') > 0
    const hooks = titleHookSignals(variant.titleCandidate)
    const progress = checklistProgress(variant.checklist)
    return (
      <article key={variant.id} className={`coverlab-card coverlab-card-${variant.status}`}>
        <CoverFrames projectId={project.id} variant={variant} />
        <div className="coverlab-card-head">
          <strong className="coverlab-label">{variant.label}</strong>
          <span className={`coverlab-status coverlab-status-${variant.status}`}>{STATUS_LABELS[variant.status]}</span>
          {hooks.length > 0 && (
            <span className="coverlab-hook" title={`标题含${hooks.join('、')}。RCT 证据：平均每个负面词 CTR +2.3%；列表式优于疑问式`}>
              <Flame size={11} />强钩子
            </span>
          )}
          <span className="coverlab-checklist-chip" title="人工体检清单勾选进度">清单 {progress.checked}/{progress.total}</span>
        </div>
        <p className="coverlab-title-line">{variant.titleCandidate.trim() ? `标题：${variant.titleCandidate}` : '未配标题候选'}</p>
        <p className={`coverlab-honesty${variant.honestyNote.trim() ? '' : ' coverlab-honesty-empty'}`}>
          {variant.honestyNote.trim() ? `兑现：${variant.honestyNote}` : '诚实性未登记——封面承诺对应哪一镜？'}
        </p>
        <details className="coverlab-lint">
          <summary>
            <span>自动体检</span>
            {findings.length === 0 && <span className="coverlab-lint-chip coverlab-lint-pass">全部通过</span>}
            {(['error', 'warn', 'info'] as const).map((level) => {
              const count = countOf(level)
              if (count === 0) return null
              const IconOf = LEVEL_META[level].icon
              return (
                <span key={level} className={`coverlab-lint-chip coverlab-lint-${level}`}>
                  <IconOf size={11} />{LEVEL_META[level].label} {count}
                </span>
              )
            })}
          </summary>
          {findings.length > 0 && (
            <ul className="coverlab-finding-list">
              {findings.map((finding: CoverFinding) => (
                <li key={finding.id} className={`coverlab-finding coverlab-finding-${finding.level}`}>
                  <b>{finding.title}</b>
                  <span>{finding.detail}</span>
                </li>
              ))}
            </ul>
          )}
        </details>
        <div className="coverlab-actions">
          <Button icon={<Pencil size={13} />} disabled={busy} onClick={() => openEdit(variant)}>编辑</Button>
          {statusActions(variant, hasError)}
          <Button variant="danger" icon={<Trash2 size={13} />} disabled={busy} onClick={() => remove(variant)}>删除</Button>
        </div>
      </article>
    )
  }

  return (
    <Dialog open={open} title="封面工作坊" onClose={onClose} wide>
      <div className="coverlab-body">
        <div className="coverlab-topbar">
          <div className="coverlab-intro">
            <p className="coverlab-motto">封面先行：MrBeast 流程是先有封面再定内容；判胜看播放 × 完播，不只看 CTR。</p>
            <p className="coverlab-guard">{guardLine}</p>
            {collectionFindings.map((finding) => (
              <p key={finding.id} className="coverlab-collection-info"><Info size={12} />{finding.title}：{finding.detail}</p>
            ))}
          </div>
          <Button variant="primary" icon={<Plus size={14} />} onClick={openCreate}>新建变体</Button>
        </div>

        {formOpen && (
          <form className="coverlab-form" onSubmit={save}>
            <div className="coverlab-form-main">
              <div className="coverlab-form-fields">
                <div className="coverlab-form-grid">
                  <label>变体名（留空自动 A/B/C）
                    <input value={form.label} maxLength={24} placeholder="如：好奇缺口版" onChange={(event) => setForm((current) => ({ ...current, label: event.target.value }))} />
                  </label>
                  <label>底图素材（从项目素材提升）
                    <select value={form.sourceAssetId} onChange={(event) => setForm((current) => ({ ...current, sourceAssetId: event.target.value }))}>
                      <option value="">无底图（纯文字概念稿）</option>
                      {imageAssets.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
                    </select>
                  </label>
                  <label>封面大字（≤12 字，主字 ≤8 字最佳）
                    <input value={form.overlayText} placeholder="如：第 3 个最危险" onChange={(event) => setForm((current) => ({ ...current, overlayText: event.target.value }))} />
                  </label>
                  <label>配套标题（抖音信息流约露前 20 字）
                    <input value={form.titleCandidate} placeholder="如：肝不好的 5 个信号" onChange={(event) => setForm((current) => ({ ...current, titleCandidate: event.target.value }))} />
                  </label>
                  <label className="coverlab-form-span">诚实性自查：封面承诺在视频哪一镜兑现
                    <input value={form.honestyNote} placeholder="如：第 3 镜给出实验画面兑现" onChange={(event) => setForm((current) => ({ ...current, honestyNote: event.target.value }))} />
                  </label>
                </div>
                <fieldset className="coverlab-checklist">
                  <legend>人工体检清单（自动规则测不了的，靠眼睛勾；悬停看判据）</legend>
                  {MANUAL_CHECKLIST_ITEMS.map((item) => (
                    <label key={item.id} title={item.hint}>
                      <input
                        type="checkbox"
                        checked={form.checklist[item.id] === true}
                        onChange={(event) => setForm((current) => ({ ...current, checklist: { ...current.checklist, [item.id]: event.target.checked } }))}
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </fieldset>
              </div>
              <div className="coverlab-form-preview">
                <p>实时预览</p>
                <CoverFrames
                  projectId={project.id}
                  variant={{ label: form.label || '新变体', sourceAssetId: form.sourceAssetId || undefined, overlayText: form.overlayText }}
                />
              </div>
            </div>
            <div className="coverlab-form-actions">
              <Button type="button" variant="ghost" onClick={() => setFormOpen(false)}>取消</Button>
              <Button type="submit" variant="primary" disabled={busy}>{busy ? '保存中…' : form.id ? '保存修改' : '创建变体'}</Button>
            </div>
          </form>
        )}

        {variants === null && <p className="coverlab-loading">正在加载封面变体…</p>}
        {variants !== null && variants.length === 0 && !formOpen && (
          <div className="coverlab-empty">
            <h3>还没有封面变体</h3>
            <p>为这条视频准备 2-3 个概念级不同的封面候选（不是同图微调）：每个候选绑定封面大字、配套标题与「承诺在哪一镜兑现」的诚实性登记；体检通过后升为候选，发布时择一设为发布。</p>
            <Button variant="primary" icon={<Plus size={15} />} onClick={openCreate}>新建第一个变体</Button>
          </div>
        )}
        {variants !== null && variants.length > 0 && (
          <div className="coverlab-grid">{variants.map(renderCard)}</div>
        )}

        <p className="coverlab-footnote">
          对比判胜护栏：每变体 &lt;1000 播放不要判胜（小样本「赢家」复测假阳性率 43%）；顺序发布的 A/B 存在时段/平台混杂，结论仅供参考。发布后到「发布复盘」记录本次用的封面变体与实际标题。
        </p>
      </div>
    </Dialog>
  )
}
