'use client'

import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, CircleX, Info, Paintbrush, TriangleAlert } from 'lucide-react'
import type { Project, ProjectColorScript } from '@/lib/contracts'
import { NARRATIVE_ROLE_LABELS } from '@/lib/science/schemas'
import {
  TONE_LABELS,
  buildColorArc,
  lintColors,
  type ColorArcEntry,
  type ColorFinding,
  type ColorLevel,
} from '@/lib/color-system'
import { COLOR_ARC_TEMPLATES, computeProjectGrades, lintColorScript } from '@/lib/color-script'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/color-system.css'
import '@/app/styles/methodology.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
  /** 启用/停用全片色彩脚本（写 project.colorScript，由编辑器自动保存管道落盘） */
  onColorScript: (colorScript: ProjectColorScript | undefined) => void
}

/** 打开对话框后拉取到的当前风格(全库定位出完整 palette/promptKit);拉取失败或未应用时为 null */
type CurrentStyle = {
  name: string
  palette: { bg: string; primary: string; secondary: string; accent: string[] }
  promptKit?: { bannedWords?: string[] }
}

type LibraryStyle = { id?: string; name?: string; palette?: CurrentStyle['palette']; promptKit?: CurrentStyle['promptKit'] }

const LEVEL_GROUPS: Array<{ level: ColorLevel; label: string }> = [
  { level: 'error', label: '错误' },
  { level: 'warn', label: '警告' },
  { level: 'info', label: '提示' },
]

const pad2 = (sequence: number) => String(sequence).padStart(2, '0')

const roleLabel = (role: string) => (NARRATIVE_ROLE_LABELS as Record<string, string>)[role] ?? role

function LevelBadge({ level }: { level: ColorLevel }) {
  const icon = level === 'error' ? <CircleX size={13} /> : level === 'warn' ? <TriangleAlert size={13} /> : <Info size={13} />
  const label = level === 'error' ? '错误' : level === 'warn' ? '警告' : '提示'
  return <span className={`colorsys-badge colorsys-badge-${level}`}>{icon}{label}</span>
}

function FindingRow({ finding }: { finding: ColorFinding }) {
  return (
    <li className={`colorsys-finding colorsys-finding-${finding.level}`}>
      <LevelBadge level={finding.level} />
      <div className="colorsys-finding-main">
        <span className="colorsys-finding-where">
          {finding.shotSequence !== undefined ? `镜头 ${pad2(finding.shotSequence)}` : '全片'}
          <b>{finding.title}</b>
        </span>
        <p className="colorsys-finding-detail">{finding.detail}</p>
      </div>
    </li>
  )
}

function arcCellTitle(entry: ColorArcEntry): string {
  const parts = [`镜头 ${pad2(entry.shotSequence)}`, `${entry.durationSec}s`, `色温:${TONE_LABELS[entry.tone]}`]
  if (entry.narrativeRole !== undefined) parts.push(`角色:${roleLabel(entry.narrativeRole)}`)
  parts.push(entry.words.length > 0 ? `颜色词:${entry.words.join('、')}` : '未提到颜色词')
  return parts.join(' · ')
}

export function ColorSystemDialog({ project, open, onClose, onColorScript }: Props) {
  const [tab, setTab] = useState<'arc' | 'script' | 'lint'>('arc')
  const [styleLoading, setStyleLoading] = useState(false)
  const [style, setStyle] = useState<CurrentStyle | null>(null)
  // 色彩脚本浏览态:默认停在已启用模板(未启用则第一个),切换只预览、点「启用」才落盘
  const [scriptPreviewId, setScriptPreviewId] = useState(project.colorScript?.templateId ?? COLOR_ARC_TEMPLATES[0].id)

  useEffect(() => {
    if (open) setScriptPreviewId(project.colorScript?.templateId ?? COLOR_ARC_TEMPLATES[0].id)
  }, [open, project.colorScript?.templateId])

  useEffect(() => {
    if (!open) return
    let cancelled = false
    const load = async () => {
      setStyleLoading(true)
      try {
        const [currentRes, libraryRes] = await Promise.all([
          fetch(`/api/projects/${project.id}/apply-style`),
          fetch('/api/library/styles'),
        ])
        if (!currentRes.ok || !libraryRes.ok) throw new Error('风格读取失败')
        const current = (await currentRes.json()) as { data?: { styleId?: string; name?: string } }
        const library = (await libraryRes.json()) as { data?: LibraryStyle[] }
        const styleId = current.data?.styleId ?? ''
        const matched = styleId === '' ? undefined : (library.data ?? []).find((item) => item.id === styleId)
        if (cancelled) return
        setStyle(
          matched?.palette !== undefined
            ? {
                name: matched.name ?? current.data?.name ?? styleId,
                palette: matched.palette,
                ...(matched.promptKit !== undefined ? { promptKit: matched.promptKit } : {}),
              }
            : null,
        )
      } catch {
        // 降级为「未应用风格」:弧线无背景回退、禁词检查跳过,不打扰用户
        if (!cancelled) setStyle(null)
      } finally {
        if (!cancelled) setStyleLoading(false)
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [open, project.id])

  const arc = useMemo(() => buildColorArc(project, style?.palette.bg), [project, style])
  const report = useMemo(() => lintColors(project, style ?? undefined), [project, style])

  const scriptTemplate = COLOR_ARC_TEMPLATES.find((item) => item.id === scriptPreviewId) ?? COLOR_ARC_TEMPLATES[0]
  const scriptGrades = useMemo(
    () => computeProjectGrades(scriptTemplate, project.shots.length),
    [scriptTemplate, project.shots.length],
  )
  const scriptFindings = useMemo(
    () => lintColorScript(scriptTemplate, project.shots.length),
    [scriptTemplate, project.shots.length],
  )
  const scriptEnabled = project.colorScript?.templateId === scriptTemplate.id

  const paletteEntries = useMemo(() => {
    if (style === null) return []
    return [
      { label: '背景 ≈60%', hex: style.palette.bg },
      { label: '次级 ≈30%', hex: style.palette.secondary },
      { label: '主色(文字层)', hex: style.palette.primary },
      ...style.palette.accent.map((hex, index) => ({
        label: style.palette.accent.length > 1 ? `强调 ≤10% · ${index + 1}` : '强调 ≤10%',
        hex,
      })),
    ]
  }, [style])

  return (
    <Dialog open={open} title="色彩系统" onClose={onClose} wide>
      <div className="colorsys-body">
        <div className="colorsys-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'arc'}
            className={`colorsys-tab ${tab === 'arc' ? 'colorsys-tab-active' : ''}`}
            onClick={() => setTab('arc')}
          >
            全片色彩弧线
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'script'}
            className={`colorsys-tab ${tab === 'script' ? 'colorsys-tab-active' : ''}`}
            onClick={() => setTab('script')}
          >
            色彩脚本{project.colorScript ? '（已启用）' : ''}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'lint'}
            className={`colorsys-tab ${tab === 'lint' ? 'colorsys-tab-active' : ''}`}
            onClick={() => setTab('lint')}
          >
            配色体检{report.findings.length > 0 ? `（${report.findings.length}）` : ''}
          </button>
        </div>

        {tab === 'arc' && (
          <>
            <section className="colorsys-section">
              <h3 className="colorsys-section-title">当前风格色板</h3>
              {styleLoading ? (
                <p className="colorsys-hint">正在读取风格…</p>
              ) : style === null ? (
                <p className="colorsys-hint">未应用风格。色彩弧线仅基于提示词中的颜色词,无背景色可回退。</p>
              ) : (
                <div className="colorsys-palette-row">
                  <span className="colorsys-palette-name">{style.name}</span>
                  {paletteEntries.map((entry, index) => (
                    <div key={`${entry.hex}-${index}`} className="colorsys-swatch">
                      <span className="colorsys-swatch-block" style={{ background: entry.hex }} />
                      <span className="colorsys-swatch-meta">
                        <small>{entry.label}</small>
                        <code>{entry.hex}</code>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="colorsys-section">
              <h3 className="colorsys-section-title">色彩弧线（每镜一格,宽度 ∝ 时长）</h3>
              {arc.length === 0 ? (
                <p className="colorsys-hint">暂无镜头。</p>
              ) : (
                <div className="colorsys-arc">
                  {arc.map((entry) => (
                    <div
                      key={entry.shotSequence}
                      className={`colorsys-arc-cell ${entry.swatch === null ? 'colorsys-arc-cell-empty' : ''}`}
                      style={{ flexGrow: Math.max(entry.durationSec, 0.5), flexBasis: 0, ...(entry.swatch !== null ? { background: entry.swatch } : {}) }}
                      title={arcCellTitle(entry)}
                    >
                      <span className="colorsys-arc-seq">{pad2(entry.shotSequence)}</span>
                    </div>
                  ))}
                </div>
              )}
              <ul className="colorsys-legend">
                <li><span className="colorsys-legend-chip" style={{ background: '#e03131' }} />色块 = 该镜首个颜色词的近似色</li>
                <li><span className="colorsys-legend-chip colorsys-legend-chip-empty" />斜纹 = 未提到颜色词且无风格背景可回退</li>
                <li><span className="colorsys-legend-chip colorsys-legend-chip-bg" />无颜色词但已应用风格时,回退为风格背景色</li>
                <li>悬停查看颜色词、色温与叙事角色</li>
              </ul>
            </section>
          </>
        )}

        {tab === 'script' && (
          <>
            <section className="colorsys-section">
              <h3 className="colorsys-section-title">全片色彩弧线模板（事前意图层）</h3>
              <p className="colorsys-hint">
                「色彩弧线」标签页是事后体检——读提示词里已写的颜色；这里是事前意图——先声明「颜色随情绪起伏」的弧线，渲染时按镜头位置给每镜套上调色滤镜（只动饱和度/明度/色温，色相锁死，风格身份不被破坏）。
              </p>
              <div className="emo-template-row">
                <label>
                  弧线模板
                  <select value={scriptPreviewId} onChange={(event) => setScriptPreviewId(event.target.value)}>
                    {COLOR_ARC_TEMPLATES.map((item) => (
                      <option key={item.id} value={item.id}>{item.name}{project.colorScript?.templateId === item.id ? '（当前启用）' : ''}</option>
                    ))}
                  </select>
                </label>
                <span className="emo-template-meta">{scriptTemplate.intent}</span>
              </div>
            </section>

            <section className="colorsys-section">
              <h3 className="colorsys-section-title">逐镜调色预览（色块 = 风格背景色套上该镜滤镜后的样子）</h3>
              {project.shots.length === 0 ? (
                <p className="colorsys-hint">暂无镜头。</p>
              ) : (
                <div className="colorsys-arc">
                  {scriptGrades.map((grade, index) => (
                    <div
                      key={index}
                      className="colorsys-arc-cell"
                      style={{
                        flexGrow: Math.max(project.shots[index]?.durationSec ?? 1, 0.5),
                        flexBasis: 0,
                        background: style?.palette.bg ?? '#5a6b72',
                        ...(grade.cssFilter ? { filter: grade.cssFilter } : {}),
                      }}
                      title={`镜头 ${pad2(index + 1)} · ${grade.segmentNote} · ΔS=${grade.satDelta} ΔL=${grade.lightDelta} T=${grade.tempShift}${grade.cssFilter ? ` · ${grade.cssFilter}` : ' · 基线零偏移'}`}
                    >
                      <span className="colorsys-arc-seq">{pad2(index + 1)}</span>
                    </div>
                  ))}
                </div>
              )}
              <ul className="colorsys-legend">
                <li>悬停查看该镜所处弧线段、三参数与编译出的 CSS filter</li>
                <li>payoff 纪律：高潮前 payoff 色密度 &lt;{scriptTemplate.payoff.maxDensityBeforePct}%，唯一释放窗 {scriptTemplate.payoff.releaseWindow[0]}-{scriptTemplate.payoff.releaseWindow[1]}</li>
              </ul>
            </section>

            {scriptFindings.length > 0 && (
              <section className="colorsys-group">
                <h3 className="colorsys-group-title">模板体检 · {scriptFindings.length}</h3>
                <ul className="mth-finding-list">
                  {scriptFindings.map((finding, index) => (
                    <li key={index} className={`mth-finding mth-finding-${finding.level}`}>
                      <span className={`mth-badge mth-badge-${finding.level}`}>
                        {finding.level === 'error' ? <CircleX size={13} /> : <TriangleAlert size={13} />}
                        {finding.level === 'error' ? '错误' : '警告'}
                      </span>
                      <div className="mth-finding-main">
                        <span className="mth-finding-where"><b>{finding.code}</b></span>
                        <p className="mth-finding-detail">{finding.message}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="emo-actions">
              <Button
                variant="primary"
                icon={<Paintbrush size={15} />}
                disabled={scriptEnabled}
                onClick={() => onColorScript({ templateId: scriptTemplate.id })}
              >
                {scriptEnabled ? '已启用此弧线' : `启用「${scriptTemplate.name}」`}
              </Button>
              {project.colorScript && (
                <Button onClick={() => onColorScript(undefined)}>停用色彩脚本</Button>
              )}
              <span className="colorsys-hint">启用后立即生效于单镜实时预览与成片渲染（预览即所渲）。</span>
            </div>
          </>
        )}

        {tab === 'lint' && (
          <>
            <div className="colorsys-stats">
              <div className="colorsys-stat">
                <small>提到颜色的镜头</small>
                <strong>{Math.round(report.stats.colorfulShotRatio * 100)}%</strong>
              </div>
              <div className="colorsys-stat">
                <small>平均每镜颜色词</small>
                <strong>{report.stats.avgColorCount}</strong>
              </div>
              <div className="colorsys-stat">
                <small>暖色词占比</small>
                <strong>{Math.round(report.stats.warmRatio * 100)}%</strong>
              </div>
              <div className="colorsys-stat">
                <small>弧线色样数</small>
                <strong>{report.stats.arcVariety}</strong>
              </div>
            </div>

            {report.findings.length === 0 && (
              <div className="colorsys-pass">
                <CheckCircle2 size={20} />
                <strong>配色体检通过</strong>
                <span>已检查单镜颜色数量、强调词密度、相邻镜色温、全片色彩弧线、风格禁词冲突与受众色调适配,未发现问题。</span>
              </div>
            )}

            {LEVEL_GROUPS.map(({ level, label }) => {
              const items = report.findings.filter((finding) => finding.level === level)
              if (items.length === 0) return null
              return (
                <section key={level} className="colorsys-group">
                  <h3 className="colorsys-group-title">{label} · {items.length}</h3>
                  <ul className="colorsys-finding-list">
                    {items.map((finding) => (
                      <FindingRow key={finding.id} finding={finding} />
                    ))}
                  </ul>
                </section>
              )
            })}
          </>
        )}
      </div>
      {tab === 'lint' && <footer className="colorsys-footnote">60-30-10 · 强调色唯一 · 色温服务情绪</footer>}
    </Dialog>
  )
}
