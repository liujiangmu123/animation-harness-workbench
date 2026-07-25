'use client'

import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, CircleX, Info, TriangleAlert } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import type { Finding, PacingLevel } from '@/lib/pacing'
import { buildPresetRiskMap, lintA11y, type A11yStyleInput, type PresetRisk } from '@/lib/a11y-lint'
import { auditStyleA11y, type ContrastGrade, type CvdGrade } from '@/lib/library/style-a11y'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/a11y-lint.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
}

type LibraryStyle = { id?: string; name?: string; palette?: A11yStyleInput['palette'] }
type LibraryMotionPreset = {
  id: string
  category?: string
  name?: string
  intent?: string
  builtIn?: boolean
  durationMs?: { recommended?: number }
}

const LEVEL_GROUPS: Array<{ level: PacingLevel; label: string }> = [
  { level: 'error', label: '错误' },
  { level: 'warn', label: '警告' },
  { level: 'info', label: '提示' },
]

const CONTRAST_BADGES: Record<ContrastGrade, { tone: 'pass' | 'warn' | 'fail'; label: string }> = {
  AA: { tone: 'pass', label: '对比 AA' },
  'AA-large': { tone: 'warn', label: '对比 AA-large' },
  fail: { tone: 'fail', label: '对比不足' },
}

const CVD_BADGES: Record<CvdGrade, { tone: 'pass' | 'warn' | 'fail'; label: string }> = {
  safe: { tone: 'pass', label: '色盲安全' },
  caution: { tone: 'warn', label: '色盲需注意' },
  risky: { tone: 'fail', label: '色盲高风险' },
}

const STYLE_REPLACE_ADVICE =
  '建议更换高对比风格,或把强调色替换为色盲安全组合:朱红 #D55E00 × 蓝 #0072B2 / 蓝绿 #009E73(Okabe-Ito 安全色板);评级是披露不是禁令,保留该风格时请为字幕加底加描边。'

function LevelBadge({ level }: { level: PacingLevel }) {
  const icon = level === 'error' ? <CircleX size={13} /> : level === 'warn' ? <TriangleAlert size={13} /> : <Info size={13} />
  const label = level === 'error' ? '错误' : level === 'warn' ? '警告' : '提示'
  return <span className={`a11y-badge a11y-badge-${level}`}>{icon}{label}</span>
}

function FindingRow({ finding }: { finding: Finding }) {
  return (
    <li className={`a11y-finding a11y-finding-${finding.level}`}>
      <LevelBadge level={finding.level} />
      <div className="a11y-finding-main">
        <span className="a11y-finding-where">
          {finding.shotSequence !== undefined ? `镜头 ${String(finding.shotSequence).padStart(2, '0')}` : '全片'}
          <b>{finding.title}</b>
        </span>
        <p className="a11y-finding-detail">{finding.detail}</p>
      </div>
    </li>
  )
}

export function A11yLintDialog({ project, open, onClose }: Props) {
  const [loading, setLoading] = useState(false)
  const [style, setStyle] = useState<A11yStyleInput | null>(null)
  const [riskMap, setRiskMap] = useState<Record<string, PresetRisk> | null>(null)

  useEffect(() => {
    if (!open) return
    let cancelled = false
    const loadStyle = async (): Promise<A11yStyleInput | null> => {
      const [currentRes, libraryRes] = await Promise.all([
        fetch(`/api/projects/${project.id}/apply-style`),
        fetch('/api/library/styles'),
      ])
      if (!currentRes.ok || !libraryRes.ok) throw new Error('风格读取失败')
      const current = (await currentRes.json()) as { data?: { styleId?: string; name?: string } }
      const library = (await libraryRes.json()) as { data?: LibraryStyle[] }
      const styleId = current.data?.styleId ?? ''
      const matched = styleId === '' ? undefined : (library.data ?? []).find((item) => item.id === styleId)
      if (matched?.palette === undefined) return null
      return { name: matched.name ?? current.data?.name ?? styleId, palette: matched.palette }
    }
    const loadRiskMap = async (): Promise<Record<string, PresetRisk>> => {
      const res = await fetch('/api/library/motion')
      if (!res.ok) throw new Error('运动库读取失败')
      const body = (await res.json()) as { data?: { presets?: LibraryMotionPreset[] } }
      return buildPresetRiskMap(body.data?.presets ?? [])
    }
    const load = async () => {
      setLoading(true)
      // 两路并行拉取;任一失败即降级(风格 → 跳过 palette 组,运动库 → 内置常量表),不打扰用户
      const [styleResult, riskResult] = await Promise.allSettled([loadStyle(), loadRiskMap()])
      if (cancelled) return
      setStyle(styleResult.status === 'fulfilled' ? styleResult.value : null)
      setRiskMap(riskResult.status === 'fulfilled' ? riskResult.value : null)
      setLoading(false)
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [open, project.id])

  const report = useMemo(
    () =>
      lintA11y(project, {
        ...(style !== null ? { style } : {}),
        ...(riskMap !== null ? { presetRiskById: riskMap } : {}),
      }),
    [project, style, riskMap],
  )

  const styleReport = useMemo(() => (style !== null ? auditStyleA11y({ palette: style.palette }) : null), [style])

  const swatches = useMemo(() => {
    if (style === null) return []
    return [
      { label: '背景', hex: style.palette.bg },
      { label: '主色', hex: style.palette.primary },
      { label: '次级', hex: style.palette.secondary },
      ...style.palette.accent.map((hex, index) => ({
        label: style.palette.accent.length > 1 ? `强调${index + 1}` : '强调',
        hex,
      })),
    ]
  }, [style])

  return (
    <Dialog open={open} title="无障碍体检" onClose={onClose} wide>
      <div className="a11y-body">
        <div className="a11y-stats">
          <div className={`a11y-stat ${report.stats.score < 60 ? 'a11y-stat-over' : ''}`}>
            <small>无障碍分</small>
            <strong>{report.stats.score}</strong>
          </div>
          <div className={`a11y-stat ${report.stats.riskShotCount > 0 ? 'a11y-stat-over' : ''}`}>
            <small>风险镜头</small>
            <strong>{report.stats.riskShotCount}/{report.stats.shotCount}</strong>
          </div>
          <div className="a11y-stat">
            <small>错误</small>
            <strong>{report.stats.errorCount}</strong>
          </div>
          <div className="a11y-stat">
            <small>警告</small>
            <strong>{report.stats.warnCount}</strong>
          </div>
          <div className="a11y-stat">
            <small>提示</small>
            <strong>{report.stats.infoCount}</strong>
          </div>
          <div className="a11y-stat">
            <small>最高字幕速度</small>
            <strong>{report.stats.maxCps > 0 ? `${report.stats.maxCps} 字/秒` : '—'}</strong>
          </div>
        </div>

        <section className="a11y-style-section">
          <h3 className="a11y-group-title">风格无障碍</h3>
          {loading ? (
            <p className="a11y-hint">正在读取当前风格与运动库…</p>
          ) : style === null || styleReport === null ? (
            <p className="a11y-hint">未应用风格:风格无障碍评级与 palette 对比度检查已跳过。在风格库应用风格后重新打开即可评级。</p>
          ) : (
            <div className="a11y-style-card">
              <div className="a11y-style-head">
                <span className="a11y-style-name">{style.name ?? '当前风格'}</span>
                <span className={`a11y-grade a11y-grade-${CONTRAST_BADGES[styleReport.contrast].tone}`}>
                  {CONTRAST_BADGES[styleReport.contrast].label}
                </span>
                <span className={`a11y-grade a11y-grade-${CVD_BADGES[styleReport.cvdSafe].tone}`}>
                  {CVD_BADGES[styleReport.cvdSafe].label}
                </span>
              </div>
              <div className="a11y-swatch-row">
                {swatches.map((entry, index) => (
                  <span key={`${entry.hex}-${index}`} className="a11y-swatch" title={`${entry.label} ${entry.hex}`}>
                    <i className="a11y-swatch-chip" style={{ background: entry.hex }} />
                    {entry.label}
                  </span>
                ))}
              </div>
              <ul className="a11y-style-notes">
                {styleReport.details.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
              {(styleReport.contrast === 'fail' || styleReport.cvdSafe === 'risky') && (
                <p className="a11y-style-advice">{STYLE_REPLACE_ADVICE}</p>
              )}
            </div>
          )}
        </section>

        {report.findings.length === 0 && (
          <div className="a11y-pass">
            <CheckCircle2 size={20} />
            <strong>无障碍体检通过</strong>
            <span>已检查字幕停留/阅读速度/行长、palette 对比度、色盲冲突色对、只靠颜色措辞、前庭高风险密度、循环频段、闪烁频率、信息性音效兜底与适老语速,未发现问题。</span>
          </div>
        )}

        {LEVEL_GROUPS.map(({ level, label }) => {
          const items = report.findings.filter((finding) => finding.level === level)
          if (items.length === 0) return null
          return (
            <section key={level} className="a11y-group">
              <h3 className="a11y-group-title">{label} · {items.length}</h3>
              <ul className="a11y-finding-list">
                {items.map((finding) => (
                  <FindingRow key={finding.id} finding={finding} />
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <footer className="a11y-footnote">WCAG 对比 4.5:1 · 字幕 ≤9 字/秒 · 闪烁 ≤3 次/秒</footer>
    </Dialog>
  )
}
