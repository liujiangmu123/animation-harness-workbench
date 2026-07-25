'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, CircleX, Info, RefreshCw, TriangleAlert, WandSparkles } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import {
  AUDIENCE_LABELS,
  PLATFORM_BUDGETS,
  SPEECH_RATES,
  analyzeCutRhythm,
  analyzeProject,
  type Finding,
  type PacingAudience,
  type PacingLevel,
  type PacingPlatform,
} from '@/lib/pacing'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/pacing.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
  onApplyDurations: (updates: Record<string, number>) => void
}

const LEVEL_GROUPS: Array<{ level: PacingLevel; label: string }> = [
  { level: 'error', label: '错误' },
  { level: 'warn', label: '警告' },
  { level: 'info', label: '提示' },
]

/** 口语化检查的错误码 → 中文分组标题；这些发现单独归入「口语化」组，不进错误/警告/提示分组 */
const SPOKEN_GROUPS: Array<{ prefix: string; label: string }> = [
  { prefix: 'bookish-phrase-', label: '书面语台词' },
  { prefix: 'sentence-too-long-', label: '单句过长' },
  { prefix: 'number-unreadable-', label: '数字可读性' },
  { prefix: 'unreadable-token-', label: '念不出的内容' },
]

const isSpokenFinding = (id: string) => SPOKEN_GROUPS.some((group) => id.startsWith(group.prefix))

function fmtSec(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

function LevelBadge({ level }: { level: PacingLevel }) {
  const icon = level === 'error' ? <CircleX size={13} /> : level === 'warn' ? <TriangleAlert size={13} /> : <Info size={13} />
  const label = level === 'error' ? '错误' : level === 'warn' ? '警告' : '提示'
  return <span className={`pacing-badge pacing-badge-${level}`}>{icon}{label}</span>
}

function FindingRow({ finding, onFix }: { finding: Finding; onFix?: (finding: Finding) => void }) {
  return (
    <li className={`pacing-finding pacing-finding-${finding.level}`}>
      <LevelBadge level={finding.level} />
      <div className="pacing-finding-main">
        <span className="pacing-finding-where">
          {finding.shotSequence !== undefined ? `镜头 ${String(finding.shotSequence).padStart(2, '0')}` : '全片'}
          <b>{finding.title}</b>
        </span>
        <p className="pacing-finding-detail">{finding.detail}</p>
      </div>
      {finding.suggestedDurationSec !== undefined && onFix !== undefined && (
        <Button className="pacing-fix" onClick={() => onFix(finding)}>
          校准为 {fmtSec(finding.suggestedDurationSec)}s
        </Button>
      )}
    </li>
  )
}

export function PacingDialog({ project, open, onClose, onApplyDurations }: Props) {
  const [platform, setPlatform] = useState<PacingPlatform>('douyin')
  const [audience, setAudience] = useState<PacingAudience>('general')
  const [nonce, setNonce] = useState(0)

  const report = useMemo(() => {
    void nonce
    return analyzeProject(project, { platform, audience })
  }, [project, platform, audience, nonce])

  const rhythm = useMemo(() => {
    void nonce
    return analyzeCutRhythm(project.shots)
  }, [project.shots, nonce])

  const budget = PLATFORM_BUDGETS[platform]
  const overIdeal = report.stats.totalSec > budget.idealSec
  const overHard = report.stats.totalSec > budget.hardSec

  const shotIdBySequence = (sequence: number | undefined) =>
    sequence === undefined ? undefined : project.shots[sequence - 1]?.id

  const overloadUpdates = useMemo(() => {
    const updates: Record<string, number> = {}
    for (const finding of report.findings) {
      if (!finding.id.startsWith('speech-overload-') || finding.suggestedDurationSec === undefined) continue
      const shotId = finding.shotSequence === undefined ? undefined : project.shots[finding.shotSequence - 1]?.id
      if (shotId) updates[shotId] = finding.suggestedDurationSec
    }
    return updates
  }, [report.findings, project.shots])
  const overloadCount = Object.keys(overloadUpdates).length

  const applyOne = (finding: Finding) => {
    const shotId = shotIdBySequence(finding.shotSequence)
    if (shotId && finding.suggestedDurationSec !== undefined) onApplyDurations({ [shotId]: finding.suggestedDurationSec })
  }

  const spokenFindings = report.findings.filter((finding) => isSpokenFinding(finding.id))

  return (
    <Dialog open={open} title="节奏体检" onClose={onClose} wide>
      <div className="pacing-body">
        <div className="pacing-toolbar">
          <label className="pacing-control">
            平台预算
            <select value={platform} onChange={(event) => setPlatform(event.target.value as PacingPlatform)}>
              {(Object.keys(PLATFORM_BUDGETS) as PacingPlatform[]).map((key) => {
                const item = PLATFORM_BUDGETS[key]
                return (
                  <option key={key} value={key}>
                    {Number.isFinite(item.idealSec) ? `${item.label}（理想 ≤${item.idealSec}s）` : item.label}
                  </option>
                )
              })}
            </select>
          </label>
          <label className="pacing-control">
            受众语速
            <select value={audience} onChange={(event) => setAudience(event.target.value as PacingAudience)}>
              {(Object.keys(SPEECH_RATES) as PacingAudience[]).map((key) => (
                <option key={key} value={key}>{`${AUDIENCE_LABELS[key]}（${SPEECH_RATES[key]} 字/秒）`}</option>
              ))}
            </select>
          </label>
          <div className="pacing-toolbar-actions">
            <Button
              variant="primary"
              icon={<WandSparkles size={14} />}
              disabled={overloadCount === 0}
              title={overloadCount === 0 ? '当前没有台词超载镜头' : `把 ${overloadCount} 个超载镜头的时长改为建议值`}
              onClick={() => onApplyDurations(overloadUpdates)}
            >
              一键校准全部台词超载镜头{overloadCount > 0 ? `（${overloadCount}）` : ''}
            </Button>
            <Button icon={<RefreshCw size={14} />} onClick={() => setNonce((value) => value + 1)}>重新体检</Button>
          </div>
        </div>

        <div className="pacing-stats">
          <div className={`pacing-stat ${overIdeal ? 'pacing-stat-over' : ''}`}>
            <small>总时长{overHard ? '（超硬上限）' : overIdeal ? '（超预算）' : ''}</small>
            <strong>{fmtSec(report.stats.totalSec)}s</strong>
          </div>
          <div className="pacing-stat">
            <small>台词口播占比</small>
            <strong>{Math.round(report.stats.speechRatio * 100)}%</strong>
          </div>
          <div className="pacing-stat">
            <small>镜头数</small>
            <strong>{report.stats.shotCount}</strong>
          </div>
          <div className="pacing-stat">
            <small>平均镜头时长 ASL</small>
            <strong>{fmtSec(rhythm.asl)}s</strong>
          </div>
          <div className="pacing-stat">
            <small>节奏变异系数 CV</small>
            <strong>{rhythm.cv.toFixed(2)}</strong>
          </div>
          <div className="pacing-stat pacing-stat-pattern">
            <small title="短 < ASL×0.7 · 长 > ASL×1.4">节奏模式串</small>
            <strong className="pacing-pattern-text">{rhythm.pattern !== '' ? rhythm.pattern.split('').join('·') : '—'}</strong>
          </div>
        </div>

        {report.findings.length === 0 && (
          <div className="pacing-pass">
            <CheckCircle2 size={20} />
            <strong>节奏体检通过</strong>
            <span>已检查台词密度、开场钩子、兴趣点间隔、总结/行动引导、平台时长预算、剪辑节奏与台词口语化，未发现问题。</span>
          </div>
        )}

        {LEVEL_GROUPS.map(({ level, label }) => {
          const items = report.findings.filter((finding) => finding.level === level && !isSpokenFinding(finding.id))
          if (items.length === 0) return null
          return (
            <section key={level} className="pacing-group">
              <h3 className="pacing-group-title">{label} · {items.length}</h3>
              <ul className="pacing-finding-list">
                {items.map((finding) => (
                  <FindingRow key={finding.id} finding={finding} onFix={applyOne} />
                ))}
              </ul>
            </section>
          )
        })}

        {spokenFindings.length > 0 && (
          <section className="pacing-group">
            <h3 className="pacing-group-title">口语化 · {spokenFindings.length}</h3>
            {SPOKEN_GROUPS.map(({ prefix, label }) => {
              const items = spokenFindings.filter((finding) => finding.id.startsWith(prefix))
              if (items.length === 0) return null
              return (
                <div key={prefix} className="pacing-spoken-sub">
                  <h4 className="pacing-spoken-subtitle">{label} · {items.length}</h4>
                  <ul className="pacing-finding-list">
                    {items.map((finding) => (
                      <FindingRow key={finding.id} finding={finding} />
                    ))}
                  </ul>
                </div>
              )
            })}
          </section>
        )}
      </div>
      <footer className="pacing-footnote">语速基准：大众 4.5 字/秒 · 前 3 秒钩子 · 每 15-20 秒一个兴趣点 · ASL 参考：短视频 2-4s / B站 4-8s（经验值）</footer>
    </Dialog>
  )
}
