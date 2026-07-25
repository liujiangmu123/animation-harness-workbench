'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, ChevronRight, CircleHelp, Mic, Plus, ScrollText, Trash2 } from 'lucide-react'
import type { MotionCategory, MotionEnergy, MotionPreset } from '@/lib/contracts'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import {
  MOTION_CATEGORY_LABELS,
  MOTION_CATEGORY_ORDER,
  MOTION_ENERGY_LABELS,
  MOTION_SOURCE_LABELS,
  MOTION_SOURCE_ORDER,
  motionSourceOf,
  type MotionSource,
} from '@/components/library/motion-meta'
import { MotionKnowledgeSection } from '@/components/library/MotionKnowledgeSection'
import { MotionExtendGuide } from '@/components/library/MotionExtendGuide'
import css from './motion-library.module.css'

const SOURCE_BADGE_CLASS: Record<MotionSource, string> = {
  builtin: css.sourceBuiltin,
  shotcraft: css.sourceShotcraft,
  physics: css.sourcePhysics,
  custom: css.sourceCustom,
}

export function MotionLibrary() {
  const [constitution, setConstitution] = useState('')
  const [presets, setPresets] = useState<MotionPreset[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [constitutionOpen, setConstitutionOpen] = useState(false)
  const [filter, setFilter] = useState<MotionCategory | 'all'>('all')
  const [sourceFilter, setSourceFilter] = useState<MotionSource | 'all'>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [message, setMessage] = useState('')

  const [name, setName] = useState('')
  const [nameEn, setNameEn] = useState('')
  const [category, setCategory] = useState<MotionCategory>('entrance')
  const [intent, setIntent] = useState('')
  const [energy, setEnergy] = useState<MotionEnergy>('medium')
  const [durationMin, setDurationMin] = useState(200)
  const [durationMax, setDurationMax] = useState(800)
  const [durationRecommended, setDurationRecommended] = useState(400)
  const [easing, setEasing] = useState('')
  const [params, setParams] = useState('')
  const [applicableTo, setApplicableTo] = useState('')
  const [narrationSync, setNarrationSync] = useState('')
  const [forbidden, setForbidden] = useState('')
  const [promptFragment, setPromptFragment] = useState('')
  const [gsapHint, setGsapHint] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    api.getMotionLibrary()
      .then(({ constitution: text, presets: list }) => { setConstitution(text); setPresets(list) })
      .catch((caught) => setError(caught instanceof Error ? caught.message : '加载失败'))
      .finally(() => setLoading(false))
  }, [])

  const visible = useMemo(
    () => presets
      .filter((preset) => filter === 'all' || preset.category === filter)
      .filter((preset) => sourceFilter === 'all' || motionSourceOf(preset) === sourceFilter),
    [presets, filter, sourceFilter],
  )

  // 来源维度按数据聚合：挂靠包（sc-/phy-）升格并入或用户建了自定义预设后，对应筛选项自动出现
  const sourceCounts = useMemo(() => {
    const counts = new Map<MotionSource, number>()
    for (const preset of presets) {
      const source = motionSourceOf(preset)
      counts.set(source, (counts.get(source) ?? 0) + 1)
    }
    return counts
  }, [presets])
  const presentSources = MOTION_SOURCE_ORDER.filter((source) => (sourceCounts.get(source) ?? 0) > 0)

  const removePreset = async (preset: MotionPreset) => {
    if (!window.confirm(`删除自定义运动预设“${preset.name}”？`)) return
    try {
      await api.deleteMotionPreset(preset.id)
      setPresets((current) => current.filter((item) => item.id !== preset.id))
      setMessage('运动预设已删除')
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : '删除失败')
    }
  }

  const submit = async () => {
    if (!(durationMin <= durationRecommended && durationRecommended <= durationMax)) {
      setFormError('时长窗不合法：需满足 最短 ≤ 推荐 ≤ 最长')
      return
    }
    setSubmitting(true)
    setFormError('')
    try {
      const created = await api.createMotionPreset({
        name: name.trim(),
        nameEn: nameEn.trim(),
        category,
        intent: intent.trim(),
        energy,
        durationMs: { min: durationMin, max: durationMax, recommended: durationRecommended },
        easing: easing.trim(),
        params: params.trim(),
        applicableTo: applicableTo.split(/[,，、]/).map((item) => item.trim()).filter(Boolean),
        narrationSync: narrationSync.trim(),
        forbidden: forbidden.split(/[,，]/).map((item) => item.trim()).filter(Boolean),
        promptFragment: promptFragment.trim(),
        gsapHint: gsapHint.trim(),
      })
      setPresets((current) => [...current, created])
      setCreating(false)
      setName(''); setNameEn(''); setIntent(''); setEasing(''); setParams(''); setApplicableTo('')
      setNarrationSync(''); setForbidden(''); setPromptFragment(''); setGsapHint('')
      setMessage('运动预设已创建')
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
          <h1>运动语言库</h1>
          <p>运动总纲约束整体节奏，预设描述每一种具体动效的意图与参数。</p>
        </div>
        <div className={css.headActions}>
          <Button icon={<CircleHelp size={16} />} onClick={() => setGuideOpen(true)}>如何添加动效</Button>
          <Button variant="primary" icon={<Plus size={16} />} onClick={() => setCreating(true)}>新建预设</Button>
        </div>
      </div>

      <section className={`constitution-panel ${constitutionOpen ? 'open' : ''}`}>
        <button className="constitution-toggle" onClick={() => setConstitutionOpen((open) => !open)} aria-expanded={constitutionOpen}>
          {constitutionOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <ScrollText size={15} />
          <strong>运动总纲</strong>
          <span>所有动效共同遵守的宪法级规则</span>
        </button>
        {constitutionOpen && <pre className="markdown-pre">{constitution || '（暂无内容）'}</pre>}
      </section>

      <div className="chip-filter-row" role="tablist" aria-label="按类别过滤">
        <button className={`filter-chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>全部 {presets.length}</button>
        {MOTION_CATEGORY_ORDER.map((value) => (
          <button key={value} className={`filter-chip ${filter === value ? 'active' : ''}`} onClick={() => setFilter(value)}>
            {MOTION_CATEGORY_LABELS[value]} {presets.filter((preset) => preset.category === value).length}
          </button>
        ))}
      </div>

      {/* 来源筛选：库里只有一种来源时不占版面；挂靠包并入后自动出现 */}
      {presentSources.length > 1 && (
        <div className={`chip-filter-row ${css.toolbar}`} role="tablist" aria-label="按来源过滤">
          <span className={css.toolbarLabel}>来源</span>
          <button className={`filter-chip ${sourceFilter === 'all' ? 'active' : ''}`} onClick={() => setSourceFilter('all')}>全部</button>
          {presentSources.map((source) => (
            <button
              key={source}
              className={`filter-chip ${sourceFilter === source ? 'active' : ''}`}
              onClick={() => setSourceFilter(source)}
            >
              {MOTION_SOURCE_LABELS[source]} {sourceCounts.get(source)}
            </button>
          ))}
        </div>
      )}

      {loading && <div className="library-loading">正在加载运动库…</div>}
      {error && <p className="form-error">{error}</p>}
      <div className="motion-grid">
        {visible.map((preset) => {
          const expanded = expandedId === preset.id
          const source = motionSourceOf(preset)
          return (
            <article key={preset.id} className={`motion-card ${expanded ? 'expanded' : ''}`} onClick={() => setExpandedId(expanded ? null : preset.id)}>
              <header className="motion-card-head">
                <h2>{preset.name}</h2>
                {preset.nameEn && <span className="motion-name-en">{preset.nameEn}</span>}
                <span className="header-spacer" />
                <span className={`${css.sourceBadge} ${SOURCE_BADGE_CLASS[source]}`}>{MOTION_SOURCE_LABELS[source]}</span>
                {/* cus- 代码包随版本库走（编辑 custom-moves.ts 移除），API 删除会 409，不给死胡同按钮 */}
                {!preset.builtIn && !preset.id.startsWith('cus-') && (
                  <button
                    className="icon-button small danger"
                    title="删除预设"
                    aria-label={`删除预设 ${preset.name}`}
                    onClick={(e) => { e.stopPropagation(); removePreset(preset) }}
                  ><Trash2 size={14} /></button>
                )}
              </header>
              <div className="motion-badges">
                <span className={`category-badge cat-${preset.category}`}>{MOTION_CATEGORY_LABELS[preset.category]}</span>
                <span className={`energy-badge energy-${preset.energy}`}>{MOTION_ENERGY_LABELS[preset.energy]}</span>
                <span className="duration-badge">{preset.durationMs.recommended}ms</span>
                {preset.narrationSync && (
                  <span className={css.syncBadge} title={`旁白同步：${preset.narrationSync}`}>
                    <Mic size={11} aria-hidden="true" />配音对位
                  </span>
                )}
              </div>
              <p className="motion-intent">{preset.intent}</p>
              {preset.easing && <code className="easing-code">{preset.easing}</code>}
              {expanded && (
                <div className="motion-detail" onClick={(e) => e.stopPropagation()}>
                  <dl>
                    <dt>时长范围</dt><dd>{preset.durationMs.min}–{preset.durationMs.max}ms（推荐 {preset.durationMs.recommended}ms）</dd>
                    {preset.params && <><dt>参数</dt><dd>{preset.params}</dd></>}
                    {preset.applicableTo.length > 0 && <><dt>适用对象</dt><dd>{preset.applicableTo.join('、')}</dd></>}
                    {preset.narrationSync && <><dt>旁白同步</dt><dd>{preset.narrationSync}</dd></>}
                    {preset.forbidden.length > 0 && <><dt>禁止</dt><dd>{preset.forbidden.join('；')}</dd></>}
                    {preset.promptFragment && <><dt>提示词片段</dt><dd><code>{preset.promptFragment}</code></dd></>}
                    {preset.gsapHint && <><dt>GSAP 提示</dt><dd><code>{preset.gsapHint}</code></dd></>}
                    <dt>预设 ID</dt><dd><code>{preset.id}</code></dd>
                  </dl>
                  <MotionKnowledgeSection preset={preset} />
                </div>
              )}
            </article>
          )
        })}
      </div>
      {!loading && visible.length === 0 && !error && <div className="library-loading">当前筛选下暂无预设。</div>}

      <MotionExtendGuide open={guideOpen} onClose={() => setGuideOpen(false)} />

      <Dialog open={creating} title="新建运动预设" onClose={() => setCreating(false)} wide>
        <div className="form-stack">
          <div className="form-grid">
            <label>名称<input value={name} onChange={(e) => setName(e.target.value)} placeholder="例如：数字滚动定格" /></label>
            <label>英文名（选填）<input value={nameEn} onChange={(e) => setNameEn(e.target.value)} placeholder="count-up-lock" spellCheck={false} /></label>
          </div>
          <div className="form-grid">
            <label>类别<select value={category} onChange={(e) => setCategory(e.target.value as MotionCategory)}>
              {MOTION_CATEGORY_ORDER.map((value) => <option key={value} value={value}>{MOTION_CATEGORY_LABELS[value]} · {value}</option>)}
            </select></label>
            <label>能量档位<select value={energy} onChange={(e) => setEnergy(e.target.value as MotionEnergy)}>
              {(['calm', 'medium', 'high'] as MotionEnergy[]).map((value) => <option key={value} value={value}>{MOTION_ENERGY_LABELS[value]} · {value}</option>)}
            </select></label>
          </div>
          <label>意图（这个动效为什么存在）<textarea value={intent} onChange={(e) => setIntent(e.target.value)} rows={2} placeholder="例如：让关键数据在旁白读出时逐步显形，强化可信感" /></label>
          <div className="duration-triple">
            <label>最短 (ms)<input type="number" min={0} value={durationMin} onChange={(e) => setDurationMin(Number(e.target.value))} /></label>
            <label>推荐 (ms)<input type="number" min={0} value={durationRecommended} onChange={(e) => setDurationRecommended(Number(e.target.value))} /></label>
            <label>最长 (ms)<input type="number" min={0} value={durationMax} onChange={(e) => setDurationMax(Number(e.target.value))} /></label>
          </div>
          <label>缓动 easing<input value={easing} onChange={(e) => setEasing(e.target.value)} placeholder="cubic-bezier(0.22, 1, 0.36, 1) / power3.out" spellCheck={false} /></label>
          <label>参数说明（选填）<input value={params} onChange={(e) => setParams(e.target.value)} placeholder="位移 24px；透明度 0→1" /></label>
          <label>适用对象（逗号分隔，选填）<input value={applicableTo} onChange={(e) => setApplicableTo(e.target.value)} placeholder="标题, 数据图表, 图标" /></label>
          <label>旁白同步（选填）<input value={narrationSync} onChange={(e) => setNarrationSync(e.target.value)} placeholder="旁白重音落点前 100ms 启动" /></label>
          <label>禁止项（逗号分隔，选填）<input value={forbidden} onChange={(e) => setForbidden(e.target.value)} placeholder="不与其它强调动效叠加, 不用于正文段落" /></label>
          <label>提示词片段（选填）<textarea value={promptFragment} onChange={(e) => setPromptFragment(e.target.value)} rows={2} spellCheck={false} /></label>
          <label>GSAP 提示（选填）<textarea value={gsapHint} onChange={(e) => setGsapHint(e.target.value)} rows={2} spellCheck={false} /></label>
          {formError && <p className="form-error">{formError}</p>}
          <footer className="dialog-actions">
            <Button onClick={() => setCreating(false)}>取消</Button>
            <Button variant="primary" disabled={!name.trim() || !intent.trim() || !easing.trim() || submitting} onClick={submit}>
              {submitting ? '创建中' : '创建预设'}
            </Button>
          </footer>
        </div>
      </Dialog>
      {message && <div className="toast" role="status" onAnimationEnd={() => setMessage('')}>{message}</div>}
    </div>
  )
}
