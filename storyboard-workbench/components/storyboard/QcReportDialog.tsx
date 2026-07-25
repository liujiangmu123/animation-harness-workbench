'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, RefreshCw } from 'lucide-react'
import type { QcReport, QcSeverity } from '@/lib/library/qc-rules'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import styles from './QcReportDialog.module.css'

type Props = {
  projectId: string
  open: boolean
  onClose: () => void
}

const SEVERITY_LABELS: Record<QcSeverity, string> = { error: '错误', warn: '警告', info: '提示' }
const ISSUE_CLASSES: Record<QcSeverity, string> = {
  error: styles.issueError,
  warn: styles.issueWarn,
  info: styles.issueInfo,
}
const BADGE_CLASSES: Record<QcSeverity, string> = {
  error: styles.badgeError,
  warn: styles.badgeWarn,
  info: styles.badgeInfo,
}

function scoreClass(score: number) {
  if (score >= 85) return styles.scoreGood
  if (score >= 60) return styles.scoreMid
  return styles.scoreBad
}

export function QcReportDialog({ projectId, open, onClose }: Props) {
  const [report, setReport] = useState<QcReport | null>(null)
  const [error, setError] = useState('')
  const [nonce, setNonce] = useState(0)

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setReport(null)
    setError('')
    api.getQcReport(projectId)
      .then((data) => { if (!cancelled) setReport(data) })
      .catch((caught) => { if (!cancelled) setError(caught instanceof Error ? caught.message : '体检失败') })
    return () => { cancelled = true }
  }, [open, projectId, nonce])

  const totalIssues = report ? report.sections.reduce((sum, section) => sum + section.issues.length, 0) : 0

  return (
    <Dialog open={open} title="项目体检" onClose={onClose} wide>
      <div className={styles.body}>
        {report && (
          <div className={styles.summaryBar}>
            <div className={styles.scoreBlock}>
              <span className={`${styles.scoreValue} ${scoreClass(report.summary.score)}`}>{report.summary.score}</span>
              <span className={styles.scoreUnit}>/ 100</span>
            </div>
            <div className={styles.counts}>
              <span className={`${styles.countPill} ${styles.countError}`}>错误 {report.summary.errors}</span>
              <span className={`${styles.countPill} ${styles.countWarn}`}>警告 {report.summary.warnings}</span>
              <span className={`${styles.countPill} ${styles.countInfo}`}>提示 {report.summary.infos}</span>
            </div>
            <div className={styles.summarySpacer} />
            <Button icon={<RefreshCw size={14} />} onClick={() => setNonce((value) => value + 1)}>重新体检</Button>
          </div>
        )}
        {!report && !error && <p className={styles.statusLine}>正在做全维度体检…</p>}
        {error && (
          <>
            <p className="form-error">{error}</p>
            <div>
              <Button icon={<RefreshCw size={14} />} onClick={() => setNonce((value) => value + 1)}>重新体检</Button>
            </div>
          </>
        )}
        {report && totalIssues === 0 && (
          <div className={styles.passBlock}><CheckCircle2 size={18} />脚本、运动、接缝、声音、素材、风格六个维度全部通过。</div>
        )}
        {report && totalIssues > 0 && (
          <div className={styles.sectionList}>
            {report.sections.map((section) => (
              <section key={section.id} className={styles.section}>
                <header className={styles.sectionHead}>
                  <h3 className={styles.sectionTitle}>{section.title}</h3>
                  <span className={styles.sectionCount}>
                    {section.issues.length > 0 ? `${section.issues.length} 项` : ''}
                  </span>
                  {section.issues.length === 0 && (
                    <span className={styles.sectionPass}><CheckCircle2 size={13} />通过</span>
                  )}
                </header>
                {section.issues.length > 0 && (
                  <ul className={styles.issueList}>
                    {section.issues.map((issue, index) => (
                      <li key={`${issue.rule}-${issue.location}-${index}`} className={`${styles.issue} ${ISSUE_CLASSES[issue.severity]}`}>
                        <span className={`${styles.badge} ${BADGE_CLASSES[issue.severity]}`}>{SEVERITY_LABELS[issue.severity]}</span>
                        <div className={styles.issueMain}>
                          <span className={styles.issueLocation}>{issue.location}</span>
                          <p className={styles.issueMessage}>{issue.message}</p>
                          <p className={styles.issueFix}><strong>怎么修：</strong>{issue.fixHint}</p>
                          <span className={styles.issueRule}>{issue.rule}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}
      </div>
    </Dialog>
  )
}
