'use client'

import { useMemo, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { Circle, FilterX, Search, Shield, ShieldAlert, ShieldCheck, Triangle, X, type LucideIcon } from 'lucide-react'
import {
  contrastGrade,
  cvdGrade,
  type ContrastGrade,
  type CvdGrade,
  type PaletteLike,
} from '@/lib/library/style-a11y'
import { styleSummaryThumbDataUri, type BrowseStyleSummary } from '@/components/library/style-summary'
import { PaletteStrip } from '@/components/library/PaletteStrip'
import { MOTION_ENERGY_LABELS } from '@/components/library/motion-meta'
import { aggregateTopics, buildCategoryChips } from '@/components/library/style-filtering'
import {
  EMPTY_BROWSE_FILTER,
  RECOMMENDED_GROUP_LABEL,
  filterBrowseStyles,
  groupStylesForBrowse,
  hasActiveBrowseFilter,
  type StyleBrowseFilter,
} from '@/components/library/style-browse'
import '@/app/styles/style-library.css'

const ENERGY_OPTIONS = [
  { value: 'calm', label: MOTION_ENERGY_LABELS.calm },
  { value: 'medium', label: MOTION_ENERGY_LABELS.medium },
  { value: 'high', label: MOTION_ENERGY_LABELS.high },
] as const

// ---------- 无障碍徽章（对比度 + 色盲安全） ----------

/** 列表 API 全量视图附带的无障碍评级；summary 视图受字段契约限制不带，由 resolveStyleA11y 客户端补算 */
export type StyleA11ySummary = { contrast: ContrastGrade; cvdSafe: CvdGrade }

/** 服务端已附 a11y 用现成的；否则用同一套纯函数按色板现算（确定性一致，349 个毫秒级） */
export function resolveStyleA11y(style: { palette: PaletteLike; a11y?: StyleA11ySummary }): StyleA11ySummary {
  return style.a11y ?? { contrast: contrastGrade(style.palette), cvdSafe: cvdGrade(style.palette) }
}

/** 「无障碍达标」口径：正文对比 AA 且三型色盲全安全 */
export function isA11yQualified(a11y: StyleA11ySummary): boolean {
  return a11y.contrast === 'AA' && a11y.cvdSafe === 'safe'
}

export type A11yBadgeMeta = {
  /** 形状通道：图标（盾/圆/三角/叉），色盲用户靠形状即可区分 */
  icon: LucideIcon
  /** 文字通道：徽章可见文案，不依赖颜色 */
  text: string
  /** 颜色通道（第三重冗余）：pass 绿 / warn 橙 / fail 红 */
  tone: 'pass' | 'warn' | 'fail'
  /** 悬停提示：一句话解释评级依据 */
  title: string
}

/**
 * 评级 → 徽章元数据的纯映射（吃自己的狗粮：形状 + 文字 + 颜色三通道冗余，
 * 不靠颜色单独表意，WCAG 1.4.1）。对比度轴用盾形系，色盲轴用 圆/三角/叉。
 */
export function a11yBadgeMeta(a11y: StyleA11ySummary): { contrast: A11yBadgeMeta; cvd: A11yBadgeMeta } {
  const contrast: A11yBadgeMeta =
    a11y.contrast === 'AA'
      ? { icon: ShieldCheck, text: '对比 AA', tone: 'pass', title: '主色×背景对比 ≥4.5:1，正文与烧录字幕可放心使用' }
      : a11y.contrast === 'AA-large'
        ? { icon: Shield, text: '对比仅大字', tone: 'warn', title: '对比仅达大字号档（≥3:1），小字号正文不可读，字幕需 ≥18pt 粗体' }
        : { icon: ShieldAlert, text: '对比不足', tone: 'fail', title: '主色×背景对比低于 3:1，烧录字幕与正文在此风格上不可读' }
  const cvd: A11yBadgeMeta =
    a11y.cvdSafe === 'safe'
      ? { icon: Circle, text: '色盲安全', tone: 'pass', title: '三型色盲模拟下各区分职责色对均可分' }
      : a11y.cvdSafe === 'caution'
        ? { icon: Triangle, text: '色盲需留意', tone: 'warn', title: '部分色对在色盲模拟下接近不可分，请辅以形状/文字区分信息' }
        : { icon: X, text: '色盲高危', tone: 'fail', title: '红/绿色盲模拟下有色对基本不可分，依赖颜色区分的画面会失效' }
  return { contrast, cvd }
}

/** 风格卡/预览页的无障碍徽章行：对比度 + 色盲安全，各自形状+文字表达 */
export function StyleA11yBadges({ a11y }: { a11y?: StyleA11ySummary }) {
  if (!a11y) return null
  const meta = a11yBadgeMeta(a11y)
  return (
    <span className="stylelib-a11y-row">
      {[meta.contrast, meta.cvd].map((badge) => {
        const Icon = badge.icon
        return (
          <span key={badge.text} className={`stylelib-badge a11y ${badge.tone}`} title={badge.title}>
            <Icon size={10} aria-hidden="true" />
            {badge.text}
          </span>
        )
      })}
    </span>
  )
}

/**
 * 349 张卡时跳过视口外卡片的渲染与布局（content-visibility Baseline 2024-09 起全引擎支持，
 * 不支持的浏览器自动忽略）；contain-intrinsic-size 占位避免滚动条跳动。
 * 内联写在这里而非 app/styles/style-library.css，保持全局样式表不动。
 */
const CARD_RENDER_HINTS: CSSProperties = {
  contentVisibility: 'auto',
  containIntrinsicSize: 'auto 300px',
}

export function StyleAuditBadge({ passed }: { passed?: boolean }) {
  if (passed !== false) return null
  return <span className="stylelib-badge audit" title="styleSuffix / 负面提示 / 色板行 / 禁用词有缺失，生成时无法锁定风格">提示词套件不完整</span>
}

function StyleBrowseCard({
  style,
  a11y,
  applied,
  active,
  onOpen,
  action,
}: {
  style: BrowseStyleSummary
  a11y?: StyleA11ySummary
  applied: boolean
  active: boolean
  onOpen: () => void
  action?: ReactNode
}) {
  const thumb = useMemo(() => styleSummaryThumbDataUri(style), [style])
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onOpen()
  }
  return (
    <article
      className={`stylelib-card${active ? ' active' : ''}${applied ? ' applied' : ''}`}
      style={CARD_RENDER_HINTS}
      role="button"
      tabIndex={0}
      aria-label={`查看风格 ${style.name}`}
      onClick={onOpen}
      onKeyDown={onKeyDown}
    >
      <img className="stylelib-card-thumb" src={thumb} alt="" aria-hidden="true" loading="lazy" decoding="async" width={320} height={180} />
      <div className="stylelib-card-body">
        <header className="stylelib-card-head">
          <h3 className="stylelib-card-name">{style.name}</h3>
          {applied && <span className="stylelib-badge current">当前</span>}
          {style.builtIn ? <span className="stylelib-badge builtin">内置</span> : <span className="stylelib-badge custom">自定义</span>}
          {action}
        </header>
        <StyleAuditBadge passed={style.auditPassed} />
        <StyleA11yBadges a11y={a11y} />
        {style.nameEn && <span className="stylelib-card-name-en">{style.nameEn}</span>}
        <PaletteStrip palette={style.palette} />
        {style.mood.length > 0 && (
          <div className="stylelib-mood-row">
            {style.mood.slice(0, 4).map((item) => <span key={item} className="stylelib-mood">{item}</span>)}
          </div>
        )}
        {style.suitableFor && <p className="stylelib-suitable" title={style.suitableFor}>适合：{style.suitableFor}</p>}
        <p className="stylelib-card-meta">{style.category} · {MOTION_ENERGY_LABELS[style.motionDefaults.energy]}</p>
      </div>
    </article>
  )
}

/**
 * 风格浏览面板：搜索 + 分类/能量/题材/无障碍筛选 + 「科普推荐置顶、其余按分类分组」网格。
 * StyleLibrary（资产库页，喂 summary 列表）与 StylePickerDialog（项目内选择器，喂全量列表）共用：
 * 泛型下界是 BrowseStyleSummary，全量 BrowseStyle 结构上满足，onOpen 回调保持调用方的元素类型。
 */
export function StyleBrowsePanel<T extends BrowseStyleSummary & { a11y?: StyleA11ySummary }>({
  styles,
  appliedStyleId = '',
  activeStyleId = '',
  onOpen,
  cardAction,
}: {
  styles: T[]
  /** 当前项目已应用的风格 id（卡片挂「当前」徽章） */
  appliedStyleId?: string
  /** 正被查看/选中的风格 id（卡片描边高亮） */
  activeStyleId?: string
  onOpen: (style: T) => void
  /** 卡片头部附加操作位（如自定义风格的删除按钮） */
  cardAction?: (style: T) => ReactNode
}) {
  const [filter, setFilter] = useState<StyleBrowseFilter>(EMPTY_BROWSE_FILTER)
  const [a11yOnly, setA11yOnly] = useState(false)

  // 全库评级一次算齐（纯色板数学，349 个毫秒级）；服务端已附带 a11y 的直接复用
  const a11yById = useMemo(() => new Map(styles.map((style) => [style.id, resolveStyleA11y(style)])), [styles])
  const qualifiedCount = useMemo(
    () => styles.reduce((count, style) => (isA11yQualified(a11yById.get(style.id)!) ? count + 1 : count), 0),
    [styles, a11yById],
  )

  const categoryChips = useMemo(() => buildCategoryChips(styles), [styles])
  const topics = useMemo(() => aggregateTopics(styles), [styles])
  const visible = useMemo(() => {
    const base = filterBrowseStyles(styles, filter)
    if (!a11yOnly) return base
    return base.filter((style) => isA11yQualified(a11yById.get(style.id)!))
  }, [styles, filter, a11yOnly, a11yById])
  const groups = useMemo(() => groupStylesForBrowse(visible), [visible])
  const filtering = hasActiveBrowseFilter(filter) || a11yOnly

  const clearAll = () => {
    setFilter(EMPTY_BROWSE_FILTER)
    setA11yOnly(false)
  }

  return (
    <>
      <div className="stylelib-toolbar">
        <div className="stylelib-search-row">
          <label className="stylelib-search">
            <Search size={15} aria-hidden="true" />
            <input
              value={filter.query}
              onChange={(e) => setFilter((current) => ({ ...current, query: e.target.value }))}
              placeholder="搜索名称 / 英文名 / 描述 / 情绪 / 题材…"
              aria-label="搜索风格"
            />
          </label>
          <span className="stylelib-count" role="status">
            {filtering
              ? <>筛出 <strong>{visible.length}</strong> / {styles.length} 个风格</>
              : <>共 <strong>{styles.length}</strong> 个风格</>}
          </span>
          {filtering && (
            <button className="stylelib-clear" onClick={clearAll}>
              <FilterX size={13} />清空筛选
            </button>
          )}
        </div>
        <div className="stylelib-chip-row" aria-label="按类别过滤">
          <button
            className={`stylelib-chip${filter.category === 'all' ? ' active' : ''}`}
            onClick={() => setFilter((current) => ({ ...current, category: 'all' }))}
          >
            全部<span className="stylelib-chip-badge">{styles.length}</span>
          </button>
          {categoryChips.map(({ value, count }) => (
            <button
              key={value}
              className={`stylelib-chip${filter.category === value ? ' active' : ''}`}
              onClick={() => setFilter((current) => ({ ...current, category: current.category === value ? 'all' : value }))}
            >
              {value}<span className="stylelib-chip-badge">{count}</span>
            </button>
          ))}
        </div>
        <div className="stylelib-chip-row" aria-label="按能量档位过滤">
          <span className="stylelib-chip-label">能量档位</span>
          <button
            className={`stylelib-chip${filter.energy === 'all' ? ' active' : ''}`}
            onClick={() => setFilter((current) => ({ ...current, energy: 'all' }))}
          >
            不限
          </button>
          {ENERGY_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              className={`stylelib-chip${filter.energy === value ? ' active' : ''}`}
              onClick={() => setFilter((current) => ({ ...current, energy: current.energy === value ? 'all' : value }))}
            >
              {label}
            </button>
          ))}
        </div>
        {topics.length > 0 && (
          <div className="stylelib-chip-row" aria-label="按适合题材过滤">
            <span className="stylelib-chip-label">适合题材</span>
            {topics.map((topic) => (
              <button
                key={topic}
                className={`stylelib-chip${filter.topic === topic ? ' active' : ''}`}
                onClick={() => setFilter((current) => ({ ...current, topic: current.topic === topic ? '' : topic }))}
              >
                {topic}
              </button>
            ))}
          </div>
        )}
        <div className="stylelib-chip-row" aria-label="按无障碍达标过滤">
          <span className="stylelib-chip-label">无障碍</span>
          <button
            className={`stylelib-chip${a11yOnly ? ' active' : ''}`}
            aria-pressed={a11yOnly}
            title="只看正文对比达 WCAG AA 且三型色盲模拟全安全的风格"
            onClick={() => setA11yOnly((current) => !current)}
          >
            <ShieldCheck size={12} aria-hidden="true" />
            无障碍达标<span className="stylelib-chip-badge">{qualifiedCount}</span>
          </button>
          <span className="stylelib-a11y-hint">儿童向内容建议只选达标风格</span>
        </div>
      </div>

      <div className="stylelib-groups">
        {groups.map((group) => (
          <section key={group.label}>
            <h3 className={`stylelib-group-title${group.label === RECOMMENDED_GROUP_LABEL ? ' recommended' : ''}`}>
              {group.label}
              <small>{group.styles.length} 个</small>
            </h3>
            <div className="stylelib-grid">
              {group.styles.map((style) => (
                <StyleBrowseCard
                  key={style.id}
                  style={style}
                  a11y={a11yById.get(style.id)}
                  applied={Boolean(appliedStyleId) && style.id === appliedStyleId}
                  active={Boolean(activeStyleId) && style.id === activeStyleId}
                  onOpen={() => onOpen(style)}
                  action={cardAction?.(style)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {styles.length > 0 && visible.length === 0 && (
        <div className="stylelib-empty">
          <strong>没有匹配的风格</strong>
          <p>试试换个关键词，或放宽类别 / 能量 / 题材 / 无障碍筛选。</p>
          <button className="stylelib-clear" onClick={clearAll}>
            <FilterX size={13} />清空全部筛选
          </button>
        </div>
      )}
    </>
  )
}
