'use client'

import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Info, TriangleAlert } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import { NARRATIVE_ROLE_LABELS } from '@/lib/science/schemas'
import {
  CLIMAX_IDEAL_MAX_PERCENT,
  CLIMAX_IDEAL_MIN_PERCENT,
  TIER_HIGH_MIN,
  TIER_MID_MIN,
  analyzeEnergy,
  type EnergyFinding,
  type EnergyLevel,
  type EnergyPoint,
  type PresetEnergyById,
} from '@/lib/energy-curve'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/energy-curve.css'

type Props = { project: Project; open: boolean; onClose: () => void }

const LEVEL_GROUPS: Array<{ level: EnergyLevel; label: string }> = [
  { level: 'warn', label: '警告' },
  { level: 'info', label: '提示' },
]

/* SVG 画布几何：viewBox 固定，随容器等比缩放 */
const VIEW_W = 820
const VIEW_H = 250
const PAD = { left: 36, right: 16, top: 18, bottom: 24 }
const INNER_W = VIEW_W - PAD.left - PAD.right
const INNER_H = VIEW_H - PAD.top - PAD.bottom

function fmtSec(value: number): string {
  const rounded = Math.round(value * 10) / 10
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}

function LevelBadge({ level }: { level: EnergyLevel }) {
  const icon = level === 'warn' ? <TriangleAlert size={13} /> : <Info size={13} />
  return <span className={`energy-badge energy-badge-${level}`}>{icon}{level === 'warn' ? '警告' : '提示'}</span>
}

function FindingRow({ finding }: { finding: EnergyFinding }) {
  return (
    <li className={`energy-finding energy-finding-${finding.level}`}>
      <LevelBadge level={finding.level} />
      <div className="energy-finding-main">
        <span className="energy-finding-where">
          {finding.shotSequence !== undefined ? `镜头 ${String(finding.shotSequence).padStart(2, '0')}` : '全片'}
          <b>{finding.title}</b>
        </span>
        <p className="energy-finding-detail">{finding.detail}</p>
      </div>
    </li>
  )
}

export function EnergyCurveDialog({ project, open, onClose }: Props) {
  const [presetEnergyById, setPresetEnergyById] = useState<PresetEnergyById>({})
  const [libraryState, setLibraryState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [retryNonce, setRetryNonce] = useState(0)
  const [hovered, setHovered] = useState<EnergyPoint | null>(null)

  /* 打开时拉运动库建 presetId → energy 映射；失败降级为「无运动加成」并在顶部提示 */
  useEffect(() => {
    if (!open) return
    let cancelled = false
    setHovered(null)
    setLibraryState('loading')
    fetch('/api/library/motion')
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const body: unknown = await response.json()
        const presets = (body as { data?: { presets?: unknown } }).data?.presets
        const map: PresetEnergyById = {}
        if (Array.isArray(presets)) {
          for (const item of presets) {
            const preset = item as { id?: unknown; energy?: unknown }
            if (typeof preset.id !== 'string' || preset.id === '') continue
            if (preset.energy === 'calm' || preset.energy === 'medium' || preset.energy === 'high') {
              map[preset.id] = preset.energy
            }
          }
        }
        if (!cancelled) {
          setPresetEnergyById(map)
          setLibraryState('ready')
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPresetEnergyById({})
          setLibraryState('failed')
        }
      })
    return () => {
      cancelled = true
    }
  }, [open, retryNonce])

  const { curve, report, totalSec } = useMemo(
    () => analyzeEnergy(project, presetEnergyById),
    [project, presetEnergyById],
  )

  const xOf = (sec: number) => PAD.left + (totalSec > 0 ? (sec / totalSec) * INNER_W : 0)
  const yOf = (energy: number) => PAD.top + (1 - energy / 100) * INNER_H
  const centerOf = (point: EnergyPoint) => point.start + point.duration / 2
  const polyPoints = curve
    .map((point) => `${xOf(centerOf(point)).toFixed(1)},${yOf(point.energy).toFixed(1)}`)
    .join(' ')
  const bandX = xOf((CLIMAX_IDEAL_MIN_PERCENT / 100) * totalSec)
  const bandW = xOf((CLIMAX_IDEAL_MAX_PERCENT / 100) * totalSec) - bandX

  const roleLabelOf = (point: EnergyPoint): string => {
    const role: unknown = project.shots[point.shotSequence - 1]?.science?.narrativeRole
    return typeof role === 'string'
      ? ((NARRATIVE_ROLE_LABELS as Record<string, string | undefined>)[role] ?? '无角色')
      : '无角色'
  }
  const pointText = (point: EnergyPoint) => `镜 ${point.shotSequence} · 能量 ${point.energy} · 角色 ${roleLabelOf(point)}`

  return (
    <Dialog open={open} title="能量曲线" onClose={onClose} wide>
      <div className="energy-body">
        {libraryState === 'failed' && (
          <div className="energy-notice">
            <TriangleAlert size={14} />
            <span>运动库加载失败，能量分已按「无运动加成」降级计算（只含角色基础分与时长修正）。</span>
            <Button onClick={() => setRetryNonce((value) => value + 1)}>重试</Button>
          </div>
        )}

        {curve.length === 0 ? (
          <div className="energy-empty">项目还没有镜头。先在分镜表添加镜头，再回来看全片能量曲线。</div>
        ) : (
          <>
            <div className="energy-chart-wrap">
              <div className={`energy-hoverbar ${hovered === null ? 'energy-hoverbar-idle' : ''}`}>
                {hovered !== null
                  ? pointText(hovered)
                  : libraryState === 'loading'
                    ? '运动库加载中…'
                    : `共 ${curve.length} 镜 · 总时长 ${fmtSec(totalSec)}s · 悬停数据点查看单镜能量`}
              </div>
              <svg className="energy-chart" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label="全片能量折线图">
                <rect className="energy-band" x={bandX} y={PAD.top} width={bandW} height={INNER_H} />
                <text className="energy-band-label" x={bandX + 4} y={PAD.top + 12}>建议高潮区</text>

                {[25, 50, 75].map((percent) => {
                  const x = PAD.left + (INNER_W * percent) / 100
                  return (
                    <g key={percent}>
                      <line className="energy-grid" x1={x} y1={PAD.top} x2={x} y2={PAD.top + INNER_H} />
                      <text className="energy-axis-label" x={x} y={VIEW_H - 8} textAnchor="middle">{percent}%</text>
                    </g>
                  )
                })}

                {[TIER_MID_MIN, TIER_HIGH_MIN].map((tier) => (
                  <line
                    key={tier}
                    className="energy-guide"
                    x1={PAD.left}
                    y1={yOf(tier)}
                    x2={PAD.left + INNER_W}
                    y2={yOf(tier)}
                  />
                ))}
                {[0, TIER_MID_MIN, TIER_HIGH_MIN, 100].map((tick) => (
                  <text key={tick} className="energy-axis-label" x={PAD.left - 6} y={yOf(tick) + 3} textAnchor="end">
                    {tick}
                  </text>
                ))}
                <text className="energy-axis-label" x={PAD.left} y={VIEW_H - 8}>0s</text>
                <text className="energy-axis-label" x={PAD.left + INNER_W} y={VIEW_H - 8} textAnchor="end">
                  {fmtSec(totalSec)}s
                </text>

                <polyline className="energy-line" points={polyPoints} />
                {curve.map((point) => {
                  const tier = point.energy >= TIER_HIGH_MIN ? 'high' : point.energy >= TIER_MID_MIN ? 'mid' : 'low'
                  return (
                    <circle
                      key={point.shotSequence}
                      className={`energy-dot energy-dot-${tier}`}
                      cx={xOf(centerOf(point))}
                      cy={yOf(point.energy)}
                      r={hovered?.shotSequence === point.shotSequence ? 6 : 4}
                      onMouseEnter={() => setHovered(point)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <title>{pointText(point)}</title>
                    </circle>
                  )
                })}
              </svg>
            </div>

            <div className="energy-stats">
              <div className="energy-stat energy-stat-score">
                <small>节奏得分（张弛交替度）</small>
                <strong>{report.stats.rhythmScore}</strong>
              </div>
              <div className="energy-stat">
                <small>平均能量</small>
                <strong>{report.stats.avgEnergy}</strong>
              </div>
              <div className="energy-stat">
                <small>峰值能量</small>
                <strong>{report.stats.peakEnergy}</strong>
              </div>
              <div className="energy-stat">
                <small>峰值位置</small>
                <strong>{report.stats.peakAtPercent}%</strong>
              </div>
              <div className="energy-stat">
                <small>谷底数</small>
                <strong>{report.stats.valleyCount}</strong>
              </div>
            </div>

            {report.findings.length === 0 && (
              <div className="energy-pass">
                <CheckCircle2 size={20} />
                <strong>能量曲线体检通过</strong>
                <span>已按调研法则检查平原疲劳、全片无高潮、高潮位置、开场能量、结尾回落与锯齿疲劳六项，全片张弛形状未发现问题。</span>
              </div>
            )}

            {LEVEL_GROUPS.map(({ level, label }) => {
              const items = report.findings.filter((finding) => finding.level === level)
              if (items.length === 0) return null
              return (
                <section key={level} className="energy-group">
                  <h3 className="energy-group-title">{label} · {items.length}</h3>
                  <ul className="energy-finding-list">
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
      <footer className="energy-footnote">理想能量形状：张弛循环 · 高潮在 60-75% · 结尾回落 —— 阈值依据《2026-07-20 节奏与能量曲线调研》R1/R2/R3/R8/R10</footer>
    </Dialog>
  )
}
