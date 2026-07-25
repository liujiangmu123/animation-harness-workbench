'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Check, Grid2x2, UtensilsCrossed, Wand2 } from 'lucide-react'
import { api } from '@/lib/api-client'
import { styleThumbDataUri } from '@/lib/library/style-thumb'
import type { TastingBoard } from '@/lib/style-tasting'
import type { StyleRecommendation } from '@/lib/library/style-recommender'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { PaletteStrip } from '@/components/library/PaletteStrip'
import { MOTION_ENERGY_LABELS } from '@/components/library/motion-meta'
import {
  StyleA11yBadges,
  StyleAuditBadge,
  StyleBrowsePanel,
  resolveStyleA11y,
  type StyleA11ySummary,
} from '@/components/library/StyleBrowsePanel'
import type { BrowseStyle } from '@/components/library/style-browse'
import '@/app/styles/style-library.css'
import '@/app/styles/methodology.css'

type Props = {
  projectId: string
  open: boolean
  onClose: () => void
  onApplied: (styleName: string) => void
  /** 项目简介：品味试吃板与风格推荐的默认 brief（可在面板内改写后重开板） */
  brief?: string
}

/** 全量列表行 + 列表 API 附带的无障碍评级（旧缓存缺字段时由 resolveStyleA11y 客户端补算） */
type PickerStyle = BrowseStyle & { a11y?: StyleA11ySummary }

type ApplyStyleResponse = { applied: true; styleId: string; name: string; preservedBlocks?: string[] }

const PRESERVED_BLOCK_LABELS: Record<string, string> = {
  characters: '角色外观锁定',
  elements: '元素托管区块',
  series: '系列视觉规范',
  'series-motion': '系列运动规范',
}

function StylePreviewPane({
  style,
  applied,
  applying,
  onBack,
  onCancel,
  onApply,
}: {
  style: PickerStyle
  applied: boolean
  applying: boolean
  onBack: () => void
  onCancel: () => void
  onApply: () => void
}) {
  const thumb = useMemo(() => styleThumbDataUri(style), [style])
  const md = style.motionDefaults
  return (
    <div className="stylelib-detail">
      <button className="stylelib-detail-back" onClick={onBack}>
        <ArrowLeft size={13} />返回列表
      </button>
      <div className="stylelib-detail-head">
        <img className="stylelib-detail-thumb" src={thumb} alt={`${style.name} 缩略图`} />
        <div className="stylelib-detail-info">
          <div className="stylelib-detail-title-row">
            <h3>{style.name}</h3>
            {style.nameEn && <span className="stylelib-card-name-en">{style.nameEn}</span>}
            {applied && <span className="stylelib-badge current">当前</span>}
            {style.builtIn ? <span className="stylelib-badge builtin">内置</span> : <span className="stylelib-badge custom">自定义</span>}
            <StyleAuditBadge passed={style.auditPassed} />
            <StyleA11yBadges a11y={resolveStyleA11y(style)} />
          </div>
          <PaletteStrip palette={style.palette} />
          <p className="stylelib-card-meta">
            {style.category} · {MOTION_ENERGY_LABELS[md.energy]}
            {style.suitableFor ? ` · 适合：${style.suitableFor}` : ''}
          </p>
          {style.description && <p className="stylelib-detail-desc">{style.description}</p>}
        </div>
      </div>

      <div className="stylelib-detail-section">
        <h4>运动倾向 motionDefaults</h4>
        <dl className="stylelib-motion-dl">
          <dt>能量档位</dt>
          <dd>{MOTION_ENERGY_LABELS[md.energy]}</dd>
          {md.easePersona && (<><dt>缓动人格</dt><dd>{md.easePersona}</dd></>)}
          {md.entranceStyle && (<><dt>入场倾向</dt><dd>{md.entranceStyle}</dd></>)}
          {md.transitionStyle && (<><dt>转场倾向</dt><dd>{md.transitionStyle}</dd></>)}
          {md.notes && (<><dt>补充说明</dt><dd>{md.notes}</dd></>)}
        </dl>
      </div>

      {style.forbidden.length > 0 && (
        <div className="stylelib-detail-section">
          <h4>禁止项</h4>
          <ul className="stylelib-forbidden">
            {style.forbidden.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      )}

      <div className="stylelib-detail-section">
        <h4>DESIGN.md 全文预览</h4>
        <pre className="stylelib-design-scroll">{style.design}</pre>
      </div>

      <footer className="stylelib-detail-footer">
        <span className="stylelib-hint">
          应用将把风格文档整体写入项目 DESIGN.md 并注入运动倾向；原「## 项目补充」段与系列/角色/元素托管区块会原样保留。
        </span>
        <Button onClick={onCancel}>取消</Button>
        <Button variant="primary" icon={<Check size={15} />} disabled={applying} onClick={onApply}>
          {applying ? '应用中' : applied ? '重新应用此风格' : '应用此风格'}
        </Button>
      </footer>
    </div>
  )
}

type FinderView = 'browse' | 'tasting' | 'recommend'

export function StylePickerDialog({ projectId, open, onClose, onApplied, brief = '' }: Props) {
  const [styles, setStyles] = useState<PickerStyle[]>([])
  const [loading, setLoading] = useState(false)
  const [appliedStyleId, setAppliedStyleId] = useState('')
  const [preview, setPreview] = useState<PickerStyle | null>(null)
  const [error, setError] = useState('')
  const [applying, setApplying] = useState(false)
  // 找方向面板:tasting 给「最不一样的」暴露品味边界,recommend 给「最像的」快速命中
  const [finderView, setFinderView] = useState<FinderView>('browse')
  const [finderBrief, setFinderBrief] = useState('')
  const [finderLoading, setFinderLoading] = useState(false)
  const [finderError, setFinderError] = useState('')
  const [tasting, setTasting] = useState<TastingBoard | null>(null)
  const [recommendations, setRecommendations] = useState<StyleRecommendation[] | null>(null)

  useEffect(() => {
    if (!open) return
    setError('')
    setPreview(null)
    setFinderView('browse')
    setFinderBrief(brief)
    setFinderError('')
    setTasting(null)
    setRecommendations(null)
    setLoading(true)
    api.getStyles()
      .then((list) => setStyles(list as PickerStyle[]))
      .catch((caught) => setError(caught instanceof Error ? caught.message : '加载失败'))
      .finally(() => setLoading(false))
    // 当前已应用风格：仅用于「当前」徽章，失败不阻塞选择流程
    fetch(`/api/projects/${projectId}/apply-style`)
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { data?: { styleId?: string } } | null) => setAppliedStyleId(body?.data?.styleId ?? ''))
      .catch(() => setAppliedStyleId(''))
  }, [open, projectId, brief])

  const openTasting = async () => {
    const trimmed = finderBrief.trim()
    if (!trimmed) { setFinderError('先写一句话简介，试吃板按它从全库选出彼此距离最大的方向'); return }
    setFinderLoading(true)
    setFinderError('')
    try {
      setTasting(await api.getStyleTasting(trimmed))
      setFinderView('tasting')
    } catch (caught) {
      setFinderError(caught instanceof Error ? caught.message : '试吃板加载失败')
    } finally {
      setFinderLoading(false)
    }
  }

  const openRecommend = async () => {
    const trimmed = finderBrief.trim()
    if (!trimmed) { setFinderError('先写一句话简介，推荐按它从全库找最匹配的风格'); return }
    setFinderLoading(true)
    setFinderError('')
    try {
      setRecommendations(await api.getStyleRecommendations(trimmed))
      setFinderView('recommend')
    } catch (caught) {
      setFinderError(caught instanceof Error ? caught.message : '推荐加载失败')
    } finally {
      setFinderLoading(false)
    }
  }

  const openStyleById = (styleId: string) => {
    const style = styles.find((item) => item.id === styleId)
    if (style) { setError(''); setPreview(style) }
  }

  const apply = async () => {
    if (!preview) return
    setApplying(true)
    setError('')
    try {
      const result = (await api.applyStyle(projectId, preview.id)) as ApplyStyleResponse
      const preserved = (result.preservedBlocks ?? []).map((name) => PRESERVED_BLOCK_LABELS[name] ?? name)
      onApplied(preserved.length > 0 ? `${result.name}（已保留${preserved.join('、')}）` : result.name)
      setAppliedStyleId(result.styleId)
      setPreview(null)
      onClose()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '应用失败')
    } finally {
      setApplying(false)
    }
  }

  return (
    <Dialog open={open} title={preview ? `预览风格 · ${preview.name}` : '应用视觉风格'} onClose={onClose} wide>
      <div className="stylelib-picker-body">
        {preview ? (
          <StylePreviewPane
            style={preview}
            applied={Boolean(appliedStyleId) && preview.id === appliedStyleId}
            applying={applying}
            onBack={() => setPreview(null)}
            onCancel={onClose}
            onApply={apply}
          />
        ) : (
          <>
            <div className="tasting-toolbar">
              <input
                value={finderBrief}
                placeholder="一句话简介（默认取项目简介）——试吃与推荐都按它选"
                onChange={(event) => setFinderBrief(event.target.value)}
              />
              <Button icon={<UtensilsCrossed size={15} />} disabled={finderLoading} onClick={() => void openTasting()}>
                试吃 4 个迥异方向
              </Button>
              <Button icon={<Wand2 size={15} />} disabled={finderLoading} onClick={() => void openRecommend()}>
                推荐最像的
              </Button>
              {finderView !== 'browse' && (
                <Button icon={<Grid2x2 size={15} />} onClick={() => setFinderView('browse')}>回到全库浏览</Button>
              )}
            </div>
            {finderError && <p className="form-error">{finderError}</p>}
            {finderLoading && <div className="library-loading">正在按简介挑选方向…</div>}

            {finderView === 'tasting' && tasting && !finderLoading && (
              <>
                <p className="mth-hint">
                  品味是「见了才认得」：这 {tasting.options.length} 个方向彼此距离最大——相似的候选只能微调想象，迥异的候选才能标定品味边界。对每个说出「哪里对、哪里不对」。
                </p>
                {tasting.axes.length > 0 && (
                  <div className="tasting-axes">本板拉开差异的维度：{tasting.axes.map((axis) => <span key={axis}>{axis}</span>)}</div>
                )}
                <div className="tasting-grid">
                  {tasting.options.map((option) => {
                    const style = styles.find((item) => item.id === option.styleId)
                    return (
                      <button key={option.styleId} type="button" className="tasting-card" onClick={() => openStyleById(option.styleId)}>
                        {style && <img src={styleThumbDataUri(style)} alt={`${option.name} 缩略图`} />}
                        <span className="tasting-card-name">{option.name}<small>{option.category}</small></span>
                        <span className="tasting-axis-note">{option.axisNote}</span>
                        <p className="tasting-contrast">{option.contrastReason}</p>
                      </button>
                    )
                  })}
                </div>
                <div className="tasting-guide">
                  <strong>反应引导（把「说不清的感觉」逼成语言，写回视觉规范）</strong>
                  <ol>{tasting.reactionGuide.map((line, index) => <li key={index}>{line}</li>)}</ol>
                </div>
              </>
            )}

            {finderView === 'recommend' && recommendations && !finderLoading && (
              <>
                <p className="mth-hint">
                  按简介命中的「最像的」候选（与试吃板的「最不一样的」互补）。{recommendations.length === 0 ? '没有风格命中简介关键词——试试换个说法，或直接开试吃板。' : '点击查看详情并应用。'}
                </p>
                <ul className="reco-list">
                  {recommendations.map((item) => (
                    <li key={item.styleId}>
                      <button type="button" className="reco-item" onClick={() => openStyleById(item.styleId)}>
                        <span className="reco-score">{item.score}</span>
                        <span className="reco-main">
                          <span className="reco-name">{item.name}</span>
                          <p className="reco-reasons">{item.reasons.join('；')}</p>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {finderView === 'browse' && (
              <>
                {loading && <div className="library-loading">正在加载风格…</div>}
                {!loading && styles.length > 0 && (
                  <StyleBrowsePanel
                    styles={styles}
                    appliedStyleId={appliedStyleId}
                    onOpen={(style) => { setError(''); setPreview(style) }}
                  />
                )}
                {!loading && !error && styles.length === 0 && <div className="library-loading">暂无风格，可先到资产库创建。</div>}
              </>
            )}
          </>
        )}
        {error && <p className="form-error">{error}</p>}
      </div>
    </Dialog>
  )
}
