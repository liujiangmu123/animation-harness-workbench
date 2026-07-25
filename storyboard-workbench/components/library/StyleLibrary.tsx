'use client'

import { useEffect, useMemo, useState, type KeyboardEvent } from 'react'
import { FilterX, ImagePlus, Plus, Search, Trash2 } from 'lucide-react'
import type { StylePreset } from '@/lib/contracts'
import { api } from '@/lib/api-client'
import {
  styleSummaryThumbDataUri,
  toStyleSummary,
  type BrowseStyleSummary,
} from '@/components/library/style-summary'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { StyleDetailDialog } from '@/components/library/StyleDetailDialog'
import { StyleExtractDialog } from '@/components/library/StyleExtractDialog'
import { StyleA11yBadges, StyleAuditBadge, resolveStyleA11y } from '@/components/library/StyleBrowsePanel'
import { PaletteStrip } from '@/components/library/PaletteStrip'
import { MOTION_ENERGY_LABELS } from '@/components/library/motion-meta'
import { aggregateMoods, aggregateTopics, buildCategoryChips } from '@/components/library/style-filtering'
import {
  EMPTY_BROWSE_FILTER,
  RECOMMENDED_GROUP_LABEL,
  filterBrowseStyles,
  groupStylesForBrowse,
  hasActiveBrowseFilter,
  type StyleBrowseFilter,
} from '@/components/library/style-browse'
import css from './style-library.module.css'
import '@/app/styles/style-library.css'
import '@/app/styles/v2-seam-audio-style.css'

const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/
const SEARCH_DEBOUNCE_MS = 150

const ENERGY_OPTIONS = [
  { value: 'calm', label: MOTION_ENERGY_LABELS.calm },
  { value: 'medium', label: MOTION_ENERGY_LABELS.medium },
  { value: 'high', label: MOTION_ENERGY_LABELS.high },
] as const

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (next: string) => void }) {
  return (
    <label className="color-field">
      {label}
      <span className="color-field-row">
        <input
          type="color"
          aria-label={`${label}取色`}
          value={HEX_PATTERN.test(value) ? value : '#888888'}
          onChange={(e) => onChange(e.target.value)}
        />
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="#0f1115" spellCheck={false} />
      </span>
    </label>
  )
}

function StyleCard({
  style,
  onOpen,
  onRemove,
}: {
  style: BrowseStyleSummary
  onOpen: () => void
  onRemove: (style: BrowseStyleSummary) => void
}) {
  const thumb = useMemo(() => styleSummaryThumbDataUri(style), [style])
  // summary 视图受字段契约限制不带 a11y，按色板客户端补算（同一纯函数，与选择器徽章一致）
  const a11y = useMemo(() => resolveStyleA11y(style), [style])
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onOpen()
  }
  return (
    <article
      className={css.card}
      role="button"
      tabIndex={0}
      aria-label={`查看风格 ${style.name}`}
      onClick={onOpen}
      onKeyDown={onKeyDown}
    >
      <img className={css.cardThumb} src={thumb} alt="" aria-hidden="true" loading="lazy" decoding="async" width={320} height={180} />
      <div className={css.cardBody}>
        <header className={css.cardHead}>
          <h3 className={css.cardName}>{style.name}</h3>
          {style.builtIn
            ? <span className={`${css.cardBadge} ${css.cardBadgeBuiltin}`}>内置</span>
            : <span className={`${css.cardBadge} ${css.cardBadgeCustom}`}>自定义</span>}
          {!style.builtIn && (
            <button
              className={css.deleteButton}
              title="删除风格"
              aria-label={`删除风格 ${style.name}`}
              onClick={(e) => { e.stopPropagation(); onRemove(style) }}
            ><Trash2 size={14} /></button>
          )}
        </header>
        <StyleAuditBadge passed={style.auditPassed} />
        <StyleA11yBadges a11y={a11y} />
        {style.nameEn && <span className={css.cardNameEn}>{style.nameEn}</span>}
        <span className={css.cardPalette}><PaletteStrip palette={style.palette} /></span>
        {style.mood.length > 0 && (
          <div className={css.cardMoodRow}>
            {style.mood.slice(0, 4).map((item) => <span key={item} className={css.cardMood}>{item}</span>)}
          </div>
        )}
        {style.suitableFor && <p className={css.cardMeta} title={style.suitableFor}>适合：{style.suitableFor}</p>}
        <p className={css.cardMeta}>{style.category} · {MOTION_ENERGY_LABELS[style.motionDefaults.energy]}</p>
      </div>
    </article>
  )
}

export function StyleLibrary() {
  const [styles, setStyles] = useState<BrowseStyleSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [detail, setDetail] = useState<StylePreset | null>(null)
  const [creating, setCreating] = useState(false)
  const [extracting, setExtracting] = useState(false)
  const [message, setMessage] = useState('')

  const [filter, setFilter] = useState<StyleBrowseFilter>(EMPTY_BROWSE_FILTER)
  const [searchInput, setSearchInput] = useState('')

  const [name, setName] = useState('')
  const [category, setCategory] = useState('通用')
  const [description, setDescription] = useState('')
  const [suitableFor, setSuitableFor] = useState('')
  const [bg, setBg] = useState('#101418')
  const [primary, setPrimary] = useState('#e8eef1')
  const [secondary, setSecondary] = useState('#8fa1ab')
  const [accent, setAccent] = useState('#11a8be')
  const [mood, setMood] = useState('')
  const [design, setDesign] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    // 浏览用 summary 视图（~295KB），比全量列表（~3.5MB）小 12x；详情打开时再按 id 拉全量
    api.getStyleSummaries()
      .then(setStyles)
      .catch((caught) => setError(caught instanceof Error ? caught.message : '加载失败'))
      .finally(() => setLoading(false))
  }, [])

  // 搜索防抖：输入立即回显，150ms 静默后才真正参与筛选，避免 200+ 卡片逐键重排
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilter((current) => (current.query === searchInput ? current : { ...current, query: searchInput }))
    }, SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  const categoryChips = useMemo(() => buildCategoryChips(styles), [styles])
  const topics = useMemo(() => aggregateTopics(styles), [styles])
  const moodChips = useMemo(() => aggregateMoods(styles, 24), [styles])
  const visible = useMemo(() => filterBrowseStyles(styles, filter), [styles, filter])
  const groups = useMemo(() => groupStylesForBrowse(visible), [visible])
  const filtering = hasActiveBrowseFilter(filter)

  const clearFilter = () => {
    setFilter(EMPTY_BROWSE_FILTER)
    setSearchInput('')
  }

  const toggleMood = (word: string) => {
    setFilter((current) => {
      const selected = current.moods ?? []
      const moods = selected.includes(word) ? selected.filter((item) => item !== word) : [...selected, word]
      return { ...current, moods }
    })
  }

  const removeStyle = async (style: BrowseStyleSummary) => {
    if (!window.confirm(`删除自定义风格“${style.name}”？`)) return
    try {
      await api.deleteStyle(style.id)
      setStyles((current) => current.filter((item) => item.id !== style.id))
      setMessage('风格已删除')
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '删除失败')
    }
  }

  /** 卡片点开详情：summary 列表不带 design/promptKit，按 id 拉全量后再开弹窗 */
  const openDetail = async (summary: BrowseStyleSummary) => {
    try {
      setDetail(await api.getStyleDetail(summary.id))
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '加载风格详情失败')
    }
  }

  const submit = async () => {
    setSubmitting(true)
    setFormError('')
    try {
      const created = await api.createStyle({
        name: name.trim(),
        category: category.trim() || '通用',
        description: description.trim(),
        suitableFor: suitableFor.trim(),
        palette: { bg: bg.trim(), primary: primary.trim(), secondary: secondary.trim(), accent: [accent.trim()] },
        mood: mood.split(/[,，]/).map((item) => item.trim()).filter(Boolean),
        design: design.trim(),
      })
      setStyles((current) => [...current, toStyleSummary(created)])
      setCreating(false)
      setName(''); setDescription(''); setSuitableFor(''); setMood(''); setDesign('')
      setMessage('风格已创建')
    } catch (caught) {
      setFormError(caught instanceof Error ? caught.message : '创建失败')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="library-panel">
      <div className="library-panel-head">
        <div>
          <h1>视觉风格库</h1>
          <p>每套风格包含完整 DESIGN.md、色板、提示词套件与运动倾向，可一键应用到项目。</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button icon={<ImagePlus size={16} />} onClick={() => setExtracting(true)}>从图片提取风格</Button>
          <Button variant="primary" icon={<Plus size={16} />} onClick={() => setCreating(true)}>新建风格</Button>
        </div>
      </div>

      {loading && <div className="library-loading">正在加载风格…</div>}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && styles.length > 0 && (
        <>
          <div className={css.toolbar}>
            <div className={css.searchRow}>
              <label className={css.searchBox}>
                <Search size={15} aria-hidden="true" />
                <input
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="搜索名称 / 英文名 / 描述 / 情绪 / 题材…"
                  aria-label="搜索风格"
                />
              </label>
              <span className={css.count} role="status">
                共 <strong>{styles.length}</strong> 个风格 · 筛后 <strong>{visible.length}</strong> 个
              </span>
              {filtering && (
                <button className={css.clearButton} onClick={clearFilter}>
                  <FilterX size={13} />清空筛选
                </button>
              )}
            </div>
            <div className={css.chipRow} aria-label="按类别过滤">
              <button
                className={`${css.chip}${filter.category === 'all' ? ` ${css.chipActive}` : ''}`}
                onClick={() => setFilter((current) => ({ ...current, category: 'all' }))}
              >
                全部<span className={css.chipBadge}>{styles.length}</span>
              </button>
              {categoryChips.map(({ value, count }) => (
                <button
                  key={value}
                  className={`${css.chip}${filter.category === value ? ` ${css.chipActive}` : ''}`}
                  onClick={() => setFilter((current) => ({ ...current, category: current.category === value ? 'all' : value }))}
                >
                  {value}<span className={css.chipBadge}>{count}</span>
                </button>
              ))}
            </div>
            <div className={css.chipRow} aria-label="按能量档位过滤">
              <span className={css.chipRowLabel}>能量档位</span>
              <button
                className={`${css.chip}${filter.energy === 'all' ? ` ${css.chipActive}` : ''}`}
                onClick={() => setFilter((current) => ({ ...current, energy: 'all' }))}
              >
                不限
              </button>
              {ENERGY_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  className={`${css.chip}${filter.energy === value ? ` ${css.chipActive}` : ''}`}
                  onClick={() => setFilter((current) => ({ ...current, energy: current.energy === value ? 'all' : value }))}
                >
                  {label}
                </button>
              ))}
            </div>
            {topics.length > 0 && (
              <div className={css.chipRow} aria-label="按适合题材过滤">
                <span className={css.chipRowLabel}>适合题材</span>
                {topics.map((topic) => (
                  <button
                    key={topic}
                    className={`${css.chip} ${css.topicChip}${filter.topic === topic ? ` ${css.chipActive}` : ''}`}
                    onClick={() => setFilter((current) => ({ ...current, topic: current.topic === topic ? '' : topic }))}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            )}
            {moodChips.length > 0 && (
              <div className={css.chipRow} aria-label="按情绪关键词过滤（可多选）">
                <span className={css.chipRowLabel}>情绪 mood</span>
                {moodChips.map((word) => {
                  const active = (filter.moods ?? []).includes(word)
                  return (
                    <button
                      key={word}
                      className={`${css.chip} ${css.topicChip}${active ? ` ${css.chipActive}` : ''}`}
                      aria-pressed={active}
                      onClick={() => toggleMood(word)}
                    >
                      {word}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className={css.groups}>
            {groups.map((group) => (
              <section key={group.label}>
                <h3 className={`${css.groupTitle}${group.label === RECOMMENDED_GROUP_LABEL ? ` ${css.groupTitleRecommended}` : ''}`}>
                  {group.label}
                  <small>{group.styles.length} 个</small>
                </h3>
                <div className={css.grid}>
                  {group.styles.map((style) => (
                    <StyleCard key={style.id} style={style} onOpen={() => openDetail(style)} onRemove={removeStyle} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {visible.length === 0 && (
            <div className={css.emptyState}>
              <strong>没有匹配的风格</strong>
              <p>试试换个关键词，或放宽类别 / 能量 / 题材 / 情绪筛选。</p>
              <button className={css.clearButton} onClick={clearFilter}>
                <FilterX size={13} />清空全部筛选
              </button>
            </div>
          )}
        </>
      )}

      {!loading && styles.length === 0 && !error && <div className="library-loading">暂无风格，点击“新建风格”创建第一个。</div>}

      <StyleDetailDialog style={detail} onClose={() => setDetail(null)} notify={setMessage} />

      <StyleExtractDialog
        open={extracting}
        onClose={() => setExtracting(false)}
        onSaved={(created) => {
          setStyles((current) => [...current, toStyleSummary(created)])
          setExtracting(false)
          setMessage(`风格「${created.name}」已入库`)
        }}
      />

      <Dialog open={creating} title="新建视觉风格" onClose={() => setCreating(false)} wide>
        <div className="form-stack">
          <div className="form-grid">
            <label>名称<input value={name} onChange={(e) => setName(e.target.value)} placeholder="例如：午夜实验室" /></label>
            <label>类别<input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="通用 / 科技 / 人文……" /></label>
          </div>
          <label>描述<textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="一句话概括这套风格的气质" /></label>
          <label>适用题材<input value={suitableFor} onChange={(e) => setSuitableFor(e.target.value)} placeholder="例如：硬核科技、宇宙天文" /></label>
          <div className="color-field-grid">
            <ColorField label="背景色 bg" value={bg} onChange={setBg} />
            <ColorField label="主色 primary" value={primary} onChange={setPrimary} />
            <ColorField label="辅色 secondary" value={secondary} onChange={setSecondary} />
            <ColorField label="强调色 accent" value={accent} onChange={setAccent} />
          </div>
          <label>情绪关键词（逗号分隔）<input value={mood} onChange={(e) => setMood(e.target.value)} placeholder="冷静, 精密, 未来感" /></label>
          <label>DESIGN.md 内容<textarea className="design-textarea" value={design} onChange={(e) => setDesign(e.target.value)} rows={12} spellCheck={false} placeholder={'# DESIGN.md\n\n## 视觉方向\n\n- ……'} /></label>
          {formError && <p className="form-error">{formError}</p>}
          <footer className="dialog-actions">
            <Button onClick={() => setCreating(false)}>取消</Button>
            <Button variant="primary" disabled={!name.trim() || !design.trim() || submitting} onClick={submit}>
              {submitting ? '创建中' : '创建风格'}
            </Button>
          </footer>
        </div>
      </Dialog>
      {message && <div className="toast" role="status" onAnimationEnd={() => setMessage('')}>{message}</div>}
    </div>
  )
}
