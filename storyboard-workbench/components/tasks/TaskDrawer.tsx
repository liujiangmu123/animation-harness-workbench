'use client'

import { Download, RefreshCcw, Square, X } from 'lucide-react'
import type { GenerationTask } from '@/lib/contracts'
import { Button } from '@/components/ui/Button'

const statusLabel = { pending: '等待领取', running: '执行中', completed: '已完成', failed: '失败', cancelled: '已取消' }

export function TaskDrawer({ open, tasks, onClose, onAction }: { open: boolean; tasks: GenerationTask[]; onClose: () => void; onAction: (task: GenerationTask, action: 'cancel' | 'retry') => void }) {
  if (!open) return null
  return (
    <aside className="task-drawer" aria-label="生成任务">
      <header><div><h2>生成任务</h2><span>{tasks.filter((task) => task.status === 'pending' || task.status === 'running').length} 个进行中</span></div><button className="icon-button" onClick={onClose} aria-label="关闭任务"><X size={17} /></button></header>
      <div className="task-list">
        {tasks.length === 0 && <div className="task-empty">尚未创建任务</div>}
        {tasks.map((task) => <article className="task-row" key={task.id}>
          <div className="task-row-title"><strong>{task.executor}</strong><span className={`task-status task-${task.status}`}>{statusLabel[task.status]}</span></div>
          <p>{task.shotId || '整片渲染'} · 尝试 {task.attempt}/{task.maxAttempts}</p>
          {task.status === 'running' && <div className="progress"><i style={{ width: `${task.progress}%` }} /></div>}
          {task.error && <pre>{task.error}</pre>}
          <footer><time>{new Date(task.createdAt).toLocaleString('zh-CN')}</time>{task.status === 'completed' && task.output && <a className="button button-secondary" href={`/api/projects/${task.projectId}/tasks/${task.id}/output`}><Download size={13} /><span>下载</span></a>}{(task.status === 'pending' || task.status === 'running') && <Button icon={<Square size={13} />} onClick={() => onAction(task, 'cancel')}>取消</Button>}{(task.status === 'failed' || task.status === 'cancelled') && task.attempt < task.maxAttempts && <Button icon={<RefreshCcw size={13} />} onClick={() => onAction(task, 'retry')}>重试</Button>}</footer>
        </article>)}
      </div>
    </aside>
  )
}
