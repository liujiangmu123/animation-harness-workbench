'use client'

import { useMemo } from 'react'
import { CheckCircle2, CircleX, TriangleAlert } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import {
  lintOpening,
  OPENING_FIRST_EVENT_MAX_MS,
  OPENING_FIRST_LINE_MAX_UNITS,
  OPENING_SHOT_MAX_SEC,
  OPENING_SHOT_MIN_SEC,
  type OpeningFinding,
} from '@/lib/opening-lint'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/methodology.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
}

const LEVEL_GROUPS: Array<{ level: OpeningFinding['level']; label: string }> = [
  { level: 'error', label: '错误' },
  { level: 'warn', label: '警告' },
]

function LevelBadge({ level }: { level: OpeningFinding['level'] }) {
  return (
    <span className={`mth-badge mth-badge-${level}`}>
      {level === 'error' ? <CircleX size={13} /> : <TriangleAlert size={13} />}
      {level === 'error' ? '错误' : '警告'}
    </span>
  )
}

/** 开场三秒体检：把《黄金三秒开场工程》的开场宪法跑在首镜上（lib/opening-lint 纯函数，改台词/节拍即时重检） */
export function OpeningLintDialog({ project, open, onClose }: Props) {
  const findings = useMemo(() => lintOpening(project), [project])
  const shotLabel = (shotId?: string) => {
    if (!shotId) return '开场'
    const index = project.shots.findIndex((shot) => shot.id === shotId)
    return index === -1 ? '开场' : `镜头 ${String(index + 1).padStart(2, '0')}`
  }

  return (
    <Dialog open={open} title="开场三秒体检" onClose={onClose} wide>
      <div className="mth-body">
        <p className="mth-hint">
          中位滑走点只有 1.9 秒：首镜首个视觉事件 ≤{OPENING_FIRST_EVENT_MAX_MS}ms、首句 ≤{OPENING_FIRST_LINE_MAX_UNITS} 字、
          0.5s 内要有声音、首镜时长 {OPENING_SHOT_MIN_SEC}-{OPENING_SHOT_MAX_SEC}s、前两镜禁问候语与元话语。规则依据《黄金三秒开场工程》。
        </p>
        {project.shots.length === 0 && <p className="mth-hint">项目还没有镜头——先写第 1 镜再体检开场。</p>}
        {project.shots.length > 0 && findings.length === 0 && (
          <div className="mth-pass">
            <CheckCircle2 size={20} />
            <strong>开场体检通过</strong>
            <span>已检查首镜运动起始、首个视觉事件时机、开场自杀短语、首镜时长、前半秒声音、开场信息预算与首句字数，未发现问题。</span>
          </div>
        )}
        {LEVEL_GROUPS.map(({ level, label }) => {
          const items = findings.filter((finding) => finding.level === level)
          if (items.length === 0) return null
          return (
            <section key={level} className="mth-group">
              <h3 className="mth-group-title">{label} · {items.length}</h3>
              <ul className="mth-finding-list">
                {items.map((finding) => (
                  <li key={finding.code} className={`mth-finding mth-finding-${finding.level}`}>
                    <LevelBadge level={finding.level} />
                    <div className="mth-finding-main">
                      <span className="mth-finding-where">
                        {shotLabel(finding.shotId)}
                        <b>{finding.code}</b>
                      </span>
                      <p className="mth-finding-detail">{finding.message}</p>
                      <p className="mth-finding-fix">修法：{finding.fix}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <footer className="mth-footnote">首个视觉事件 ≤500ms · 首句 ≤14 字 · 0.5s 内有声 · 首镜 2-8s · 0-3s 入场主体 ≤2</footer>
    </Dialog>
  )
}
