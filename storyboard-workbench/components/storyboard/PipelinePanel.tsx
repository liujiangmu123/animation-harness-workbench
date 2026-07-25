'use client'

import { useMemo, useState } from 'react'
import { Check, Clapperboard, FileText, Film, Images, ListMusic, Lock, Mic, Shapes } from 'lucide-react'
import type { GenerationTask, Project } from '@/lib/contracts'
import { computePipeline, stageState, type PipelineStageId } from '@/lib/pipeline-status'
import { EnergyCurve } from '@/components/storyboard/EnergyCurve'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/pipeline.css'

type Props = {
  project: Project
  tasks: GenerationTask[]
  open: boolean
  onClose: () => void
  /** 复用编辑器现有回调：批量 TTS / 全部节拍 / 批量生图 */
  onBatchNarration: () => Promise<void> | void
  onGenerateBeats: () => Promise<void> | void
  onBatchVisual: () => Promise<void> | void
  onToast?: (message: string) => void
}

const STAGE_ICONS: Record<PipelineStageId, React.ReactNode> = {
  script: <FileText size={15} />,
  narration: <Mic size={15} />,
  beats: <ListMusic size={15} />,
  elements: <Shapes size={15} />,
  visual: <Images size={15} />,
  render: <Clapperboard size={15} />,
  assemble: <Film size={15} />,
}

const STATE_LABELS = { complete: '完成', partial: '进行中', pending: '未开始', locked: '未就绪' } as const

export function PipelinePanel({ project, tasks, open, onClose, onBatchNarration, onGenerateBeats, onBatchVisual, onToast }: Props) {
  const [busyId, setBusyId] = useState<PipelineStageId | null>(null)
  const [notice, setNotice] = useState('')
  const stages = useMemo(() => computePipeline(project, tasks), [project, tasks])
  const completedCount = stages.filter((stage) => stageState(stage) === 'complete').length

  const queueAssemble = async () => {
    const response = await fetch(`/api/projects/${project.id}/assemble`, { method: 'POST' })
    const body = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(body?.error?.message || '创建合成任务失败')
    onToast?.('全片合成任务已入队，可在任务抽屉查看进度')
  }

  const actions: Partial<Record<PipelineStageId, { label: string; run: () => Promise<void> | void }>> = {
    narration: { label: '批量生成配音', run: onBatchNarration },
    beats: { label: '生成全部节拍', run: onGenerateBeats },
    visual: { label: '批量生成画面', run: onBatchVisual },
    assemble: { label: '发起全片合成', run: queueAssemble },
  }

  const runAction = async (id: PipelineStageId, run: () => Promise<void> | void) => {
    if (busyId) return
    setBusyId(id)
    setNotice('')
    try {
      await run()
    } catch (error) {
      setNotice(error instanceof Error ? error.message : '操作失败')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <Dialog open={open} title="生产流水线" onClose={onClose} wide>
      <div className="pipeline-body">
        <p className="pipeline-summary">
          从脚本到成片共 7 个阶段，已完成 <strong>{completedCount}</strong> / 7。
          任务入队后计数随后台进度自动刷新。
        </p>
        <ol className="pipeline-steps">
          {stages.map((stage) => {
            const state = stageState(stage)
            const action = actions[stage.id]
            const showAction = action !== undefined && state !== 'complete' && state !== 'locked'
            return (
              <li key={stage.id} className={`pipeline-step pipeline-step-${state}`}>
                <span className="pipeline-bubble" aria-hidden="true">
                  {state === 'complete' ? <Check size={16} /> : state === 'locked' ? <Lock size={14} /> : STAGE_ICONS[stage.id]}
                </span>
                <span className="pipeline-label">
                  {stage.label}
                  {stage.optional && <em className="pipeline-optional">可选</em>}
                </span>
                <span className="pipeline-count">{stage.done} / {stage.total}</span>
                <span className="pipeline-state">{STATE_LABELS[state]}</span>
                <p className="pipeline-hint">{stage.hint}</p>
                {showAction && (
                  <Button
                    className="pipeline-action"
                    disabled={busyId !== null}
                    onClick={() => void runAction(stage.id, action.run)}
                  >
                    {busyId === stage.id ? '执行中…' : action.label}
                  </Button>
                )}
              </li>
            )
          })}
        </ol>
        <EnergyCurve shots={project.shots} />
        {notice && <p className="form-error pipeline-notice">{notice}</p>}
      </div>
    </Dialog>
  )
}
