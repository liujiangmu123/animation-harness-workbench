'use client'

import { useEffect, useMemo, useState } from 'react'
import type { Shot } from '@/lib/contracts'
import {
  TIER_HIGH_MIN,
  TIER_MID_MIN,
  analyzeShotsEnergy,
  type EnergyPoint,
  type PresetEnergyById,
} from '@/lib/energy-curve'
import '@/app/styles/energy-strip.css'

/**
 * 迷你能量曲线条（流水线面板用）：横轴镜头序、纵轴能量分的纯 SVG 柱状图。
 * - 显式标注（Shot.energy）实色，推断值半透明区分；
 * - lintEnergy 的 warn 级发现在对应镜头顶部标红点；
 * - 悬停显示镜号 + 能量 + 来源 + 警告标题。
 * 设计依据：docs/research/2026-07-20-shotcraft模板工程拆解与成片模板方案.md §10.2 第 2 步。
 */

/* SVG 画布几何：viewBox 固定，随容器等比缩放 */
const VIEW_W = 560
const VIEW_H = 88
const PAD = { left: 6, right: 6, top: 12, bottom: 6 }
const INNER_W = VIEW_W - PAD.left - PAD.right
const INNER_H = VIEW_H - PAD.top - PAD.bottom
/** 柱间距（SVG 单位） */
const BAR_GAP = 2

type Props = { shots: Shot[] }

export function EnergyCurve({ shots }: Props) {
  const [presetEnergyById, setPresetEnergyById] = useState<PresetEnergyById>({})
  const [hovered, setHovered] = useState<EnergyPoint | null>(null)

  /* 挂载时拉运动库建 presetId → energy 映射；失败静默降级为「无运动加成」（显式标注镜头不受影响） */
  useEffect(() => {
    let cancelled = false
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
        if (!cancelled) setPresetEnergyById(map)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const { curve, report } = useMemo(() => analyzeShotsEnergy(shots, presetEnergyById), [shots, presetEnergyById])

  if (curve.length === 0) return null

  const warningsOf = (shotSequence: number) =>
    report.findings.filter((finding) => finding.level === 'warn' && finding.shotSequence === shotSequence)

  const pointText = (point: EnergyPoint) => {
    const warns = warningsOf(point.shotSequence)
    const source = point.explicit ? '标注' : '推断'
    return `镜 ${point.shotSequence} · 能量 ${point.energy}（${source}）${warns.length > 0 ? ` · 警告：${warns.map((finding) => finding.title).join('、')}` : ''}`
  }

  const barW = (INNER_W - BAR_GAP * (curve.length - 1)) / curve.length
  const xOf = (index: number) => PAD.left + index * (barW + BAR_GAP)
  const yOf = (energy: number) => PAD.top + (1 - energy / 100) * INNER_H

  return (
    <section className="energy-strip" aria-label="全片能量曲线">
      <div className="energy-strip-head">
        <span className="energy-strip-title">能量曲线</span>
        <span className="energy-strip-legend">实色=已标注 · 半透明=推断 · 红点=体检警告</span>
      </div>
      <div className="energy-strip-hoverbar" data-testid="energy-strip-hoverbar" data-idle={hovered === null ? '' : undefined}>
        {hovered !== null
          ? pointText(hovered)
          : `共 ${curve.length} 镜 · 峰值 ${report.stats.peakEnergy} @ ${report.stats.peakAtPercent}% · 节奏得分 ${report.stats.rhythmScore} · 悬停柱体查看单镜`}
      </div>
      <svg className="energy-strip-chart" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label="迷你能量柱状图">
        {[TIER_MID_MIN, TIER_HIGH_MIN].map((tier) => (
          <line
            key={tier}
            className="energy-strip-guide"
            x1={PAD.left}
            y1={yOf(tier)}
            x2={PAD.left + INNER_W}
            y2={yOf(tier)}
          />
        ))}
        {curve.map((point, index) => {
          const tier = point.energy >= TIER_HIGH_MIN ? 'high' : point.energy >= TIER_MID_MIN ? 'mid' : 'low'
          const warns = warningsOf(point.shotSequence)
          const x = xOf(index)
          const y = yOf(point.energy)
          const height = Math.max(2, PAD.top + INNER_H - y)
          return (
            <g
              key={point.shotSequence}
              onMouseEnter={() => setHovered(point)}
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                className={`energy-strip-bar energy-strip-bar-${tier} ${point.explicit ? '' : 'energy-strip-bar-inferred'}`}
                data-testid={`energy-bar-${point.shotSequence}`}
                data-explicit={point.explicit ? 'true' : 'false'}
                x={x}
                y={y}
                width={barW}
                height={height}
                rx={1.5}
              />
              {warns.length > 0 && (
                <circle
                  className="energy-strip-warn-dot"
                  data-testid={`energy-warn-${point.shotSequence}`}
                  cx={x + barW / 2}
                  cy={y - 5}
                  r={3}
                />
              )}
              <title>{pointText(point)}</title>
            </g>
          )
        })}
      </svg>
    </section>
  )
}
