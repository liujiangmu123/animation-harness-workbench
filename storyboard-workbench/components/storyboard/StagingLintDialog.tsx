'use client'

import { useMemo } from 'react'
import { CheckCircle2, CircleX, Info, ListPlus, TriangleAlert, WandSparkles } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import { buildStructuredPromptTemplate, compareStagingFindings, lintStaging, type StagingLevel } from '@/lib/staging-lint'
import { lintPromptQuality, type PromptQualityFinding } from '@/lib/prompt-quality'
import { lintDataShots } from '@/lib/data-shot-lint'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/staging-lint.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
  onPatchShot: (shotId: string, patch: { visualPrompt: string }) => void
}

const LEVEL_GROUPS: Array<{ level: StagingLevel; label: string }> = [
  { level: 'error', label: '错误' },
  { level: 'warn', label: '警告' },
  { level: 'info', label: '提示' },
]

function LevelBadge({ level }: { level: StagingLevel }) {
  const icon = level === 'error' ? <CircleX size={13} /> : level === 'warn' ? <TriangleAlert size={13} /> : <Info size={13} />
  const label = level === 'error' ? '错误' : level === 'warn' ? '警告' : '提示'
  return <span className={`staging-badge staging-badge-${level}`}>{icon}{label}</span>
}

function RatioStat({ label, ratio }: { label: string; ratio: number }) {
  const percent = Math.round(ratio * 100)
  return (
    <div className={`staging-stat ${percent < 50 ? 'staging-stat-low' : ''}`}>
      <small>{label}</small>
      <strong>{percent}%</strong>
    </div>
  )
}

export function StagingLintDialog({ project, open, onClose, onPatchShot }: Props) {
  const report = useMemo(() => lintStaging(project), [project])
  const promptReport = useMemo(() => lintPromptQuality(project), [project])
  const dataReport = useMemo(() => lintDataShots(project), [project])
  const findings = useMemo<PromptQualityFinding[]>(
    () => [...report.findings, ...promptReport.findings, ...dataReport.findings].sort(compareStagingFindings),
    [report, promptReport, dataReport],
  )

  const insertTemplate = (shotSequence: number | undefined) => {
    if (shotSequence === undefined) return
    const shot = project.shots[shotSequence - 1]
    if (!shot) return
    if (!window.confirm(`将镜头 ${String(shotSequence).padStart(2, '0')} 的画面描述替换为三段式模板？原描述会保留为主体段初值。`)) return
    onPatchShot(shot.id, { visualPrompt: buildStructuredPromptTemplate(shot) })
  }

  const appendSuggestions = (shotSequence: number | undefined, suggestions: string[]) => {
    if (shotSequence === undefined || suggestions.length === 0) return
    const shot = project.shots[shotSequence - 1]
    if (!shot) return
    const phrase = suggestions.join('，')
    if (!window.confirm(`将建议短语「${phrase}」追加到镜头 ${String(shotSequence).padStart(2, '0')} 的画面描述末尾？`)) return
    const base = shot.visualPrompt.replace(/[\s，,。;；、]+$/, '')
    const joined = base === '' ? phrase : /[:：]$/.test(base) ? `${base} ${phrase}` : `${base}，${phrase}`
    onPatchShot(shot.id, { visualPrompt: joined })
  }

  return (
    <Dialog open={open} title="构图·提示词·数据镜头体检" onClose={onClose} wide>
      <div className="staging-body">
        <div className="staging-stats">
          <RatioStat label="结构化率（三段式镜头占比）" ratio={report.stats.structuredRatio} />
          <div className="staging-stat">
            <small>平均元素数</small>
            <strong>{report.stats.avgElementCount}</strong>
          </div>
          <RatioStat label="主体链完整度（交接顺畅的接缝占比）" ratio={report.stats.heroChainRatio} />
          <div className={`staging-stat ${promptReport.stats.scoredShotCount > 0 && promptReport.stats.avgScore < 60 ? 'staging-stat-low' : ''}`}>
            <small>提示词平均分（景别/光线/材质/构图/长度）</small>
            <strong>{promptReport.stats.scoredShotCount > 0 ? promptReport.stats.avgScore : '—'}</strong>
          </div>
          {dataReport.stats.dataShotCount > 0 ? (
            <RatioStat
              label={`数据镜头达标率（${dataReport.stats.dataShotCount} 个数据镜头）`}
              ratio={dataReport.stats.passRatio}
            />
          ) : (
            <div className="staging-stat">
              <small>数据镜头达标率（未检出数据镜头）</small>
              <strong>—</strong>
            </div>
          )}
        </div>

        {findings.length === 0 && (
          <div className="staging-pass">
            <CheckCircle2 size={20} />
            <strong>构图·提示词·数据镜头体检通过</strong>
            <span>已检查主体声明、主体唯一性、元素数量、主辅比例、主体连续性、剪影可读性，提示词四维（景别/光线/材质/构图）、长度带、景别多样性，以及数据镜头八项（时长预算/双轴/截断声明/同窗多变化/尾帧静置/比较静态/3D 饼图/数据来源），未发现问题。</span>
          </div>
        )}

        {LEVEL_GROUPS.map(({ level, label }) => {
          const items = findings.filter((finding) => finding.level === level)
          if (items.length === 0) return null
          return (
            <section key={level} className="staging-group">
              <h3 className="staging-group-title">{label} · {items.length}</h3>
              <ul className="staging-finding-list">
                {items.map((finding) => (
                  <li key={finding.id} className={`staging-finding staging-finding-${level}`}>
                    <LevelBadge level={level} />
                    <div className="staging-finding-main">
                      <span className="staging-finding-where">
                        {finding.shotSequence !== undefined ? `镜头 ${String(finding.shotSequence).padStart(2, '0')}` : '全片'}
                        <b>{finding.title}</b>
                      </span>
                      <p className="staging-finding-detail">{finding.detail}</p>
                      {finding.suggestions !== undefined && finding.suggestions.length > 0 && (
                        <div className="staging-suggestions">
                          {finding.suggestions.map((phrase) => (
                            <span key={phrase} className="staging-chip">{phrase}</span>
                          ))}
                          <Button
                            className="staging-fix staging-append"
                            icon={<ListPlus size={13} />}
                            onClick={() => appendSuggestions(finding.shotSequence, finding.suggestions ?? [])}
                          >
                            追加到画面描述
                          </Button>
                        </div>
                      )}
                    </div>
                    {finding.id.startsWith('hero-missing-') && (
                      <Button className="staging-fix" icon={<WandSparkles size={13} />} onClick={() => insertTemplate(finding.shotSequence)}>
                        插入三段式模板
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <footer className="staging-footnote">Staging：一屏一主体 · 剪影可读 · 提示词四维：景别/光线/材质/构图 · 数据：柱形从零 · 一帧一变化 · 比较用静态</footer>
    </Dialog>
  )
}
