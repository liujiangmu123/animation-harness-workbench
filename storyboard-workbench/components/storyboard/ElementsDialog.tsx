'use client'

import { useMemo, useState } from 'react'
import { Plus, Save, Trash2 } from 'lucide-react'
import type { BeatEvent, ShotElement } from '@/lib/contracts'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/elements-editor.css'

const ROLE_ORDER: ShotElement['role'][] = ['protagonist', 'support', 'ambient']
const ROLE_LABELS: Record<ShotElement['role'], string> = {
  protagonist: '主体',
  support: '辅助',
  ambient: '氛围',
}

const FATE_ORDER: ShotElement['fate'][] = ['', 'exit', 'swap', 'persist']
const FATE_LABELS: Record<ShotElement['fate'], string> = {
  '': '未声明',
  exit: '退场（exit）',
  swap: '交接（swap）',
  persist: '跨镜存活（persist）',
}

type LintIssue = { severity: 'error' | 'warn' | 'hint'; text: string }

/** 编排纪律：主体恒 1（红警）、辅助 ≤2（警示）、非 persist 元素要有归宿——fate 留空即未声明（黄提示） */
function lintElements(rows: ShotElement[]): LintIssue[] {
  const issues: LintIssue[] = []
  const protagonistCount = rows.filter((row) => row.role === 'protagonist').length
  if (protagonistCount !== 1) issues.push({ severity: 'error', text: `主体数 ${protagonistCount} ≠ 1，编排纪律要求主体恒为 1` })
  const supportCount = rows.filter((row) => row.role === 'support').length
  if (supportCount > 2) issues.push({ severity: 'warn', text: `辅助元素 ${supportCount} 个，超过上限 2，建议合并或降级为氛围` })
  const missingFate = rows
    .map((row, index) => ({ row, index }))
    .filter(({ row }) => row.fate === '')
    .map(({ row, index }) => row.name.trim() || `第 ${index + 1} 行`)
  if (missingFate.length > 0) {
    issues.push({ severity: 'hint', text: `未声明归宿：${missingFate.join('、')}（非 persist 元素需声明 exit / swap，跨镜存活选 persist）` })
  }
  return issues
}

type Props = {
  open: boolean
  shotLabel: string
  elements?: ShotElement[]
  beats?: BeatEvent[]
  onClose: () => void
  onSave: (elements: ShotElement[] | undefined) => void
}

export function ElementsDialog({ open, shotLabel, elements, beats, onClose, onSave }: Props) {
  // 挂载时初始化草稿（父组件打开时才挂载本组件），后台项目刷新不打断编辑
  const [rows, setRows] = useState<ShotElement[]>(() => (elements ?? []).map((element) => ({ ...element })))

  const issues = useMemo(() => lintElements(rows), [rows])
  // 节拍 target 与元素名的语义对齐检查：纯显示，不阻塞保存
  const missingBeatTargets = useMemo(() => {
    const names = new Set(rows.map((row) => row.name.trim()).filter(Boolean))
    return [...new Set((beats ?? []).map((beat) => beat.target.trim()).filter(Boolean))].filter((target) => !names.has(target))
  }, [rows, beats])

  const updateRow = (index: number, patch: Partial<ShotElement>) =>
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)))
  const removeRow = (index: number) => setRows((current) => current.filter((_, i) => i !== index))
  // 新行默认角色：表里还没有主体时先补主体，否则默认辅助
  const addRow = () =>
    setRows((current) => [
      ...current,
      { name: '', role: current.some((row) => row.role === 'protagonist') ? 'support' : 'protagonist', description: '', fate: '' },
    ])

  const save = () => {
    const cleaned: ShotElement[] = rows
      .map((row) => ({ name: row.name.trim(), role: row.role, description: row.description.trim(), fate: row.fate }))
      .filter((row) => row.name.length > 0)
    onSave(cleaned.length > 0 ? cleaned : undefined)
    onClose()
  }

  return (
    <Dialog open={open} title={`元素编排 · ${shotLabel}`} onClose={onClose}>
      <div className="elements-form">
        {(rows.length > 0 || missingBeatTargets.length > 0) && (
          <div className="element-lint-stack">
            {rows.length > 0 && issues.map((issue) => (
              <p key={issue.text} className={`element-lint element-lint-${issue.severity}`}>{issue.text}</p>
            ))}
            {rows.length > 0 && issues.length === 0 && (
              <p className="element-lint element-lint-pass">编排纪律检查通过：主体恒 1、辅助 ≤2、归宿齐全。</p>
            )}
            {missingBeatTargets.length > 0 && (
              <p className="element-lint element-lint-info">节拍目标未在元素表：{missingBeatTargets.join('、')}（节拍 target 应与元素名对齐，仅提示不阻塞）</p>
            )}
          </div>
        )}
        <p className="elements-lead">显式声明本镜的主体 / 辅助 / 氛围元素与归宿；元素名与节拍 target、跨镜 carryOver 使用同一语义名。空名称行保存时自动丢弃。</p>
        {rows.length === 0 && <p className="elements-empty-hint">尚未编排元素，点击“添加元素”开始。</p>}
        {rows.length > 0 && (
          <div className="elements-table-head" aria-hidden="true"><span>名称</span><span>角色</span><span>描述</span><span>归宿</span><span /></div>
        )}
        {rows.map((row, index) => (
          <div key={index} className="elements-row">
            <input
              aria-label={`元素 ${index + 1} 名称`}
              value={row.name}
              placeholder="如：线粒体"
              spellCheck={false}
              onChange={(e) => updateRow(index, { name: e.target.value })}
            />
            <select
              aria-label={`元素 ${index + 1} 角色`}
              value={row.role}
              onChange={(e) => updateRow(index, { role: e.target.value as ShotElement['role'] })}
            >
              {ROLE_ORDER.map((role) => <option key={role} value={role}>{ROLE_LABELS[role]}</option>)}
            </select>
            <input
              aria-label={`元素 ${index + 1} 描述`}
              value={row.description}
              placeholder="视觉描述 / 在本镜的作用"
              onChange={(e) => updateRow(index, { description: e.target.value })}
            />
            <select
              aria-label={`元素 ${index + 1} 归宿`}
              value={row.fate}
              onChange={(e) => updateRow(index, { fate: e.target.value as ShotElement['fate'] })}
            >
              {FATE_ORDER.map((fate) => <option key={fate} value={fate}>{FATE_LABELS[fate]}</option>)}
            </select>
            <button
              className="icon-button small danger"
              title="删除该元素"
              aria-label={`删除元素 ${index + 1}`}
              onClick={() => removeRow(index)}
            ><Trash2 size={14} /></button>
          </div>
        ))}
        <div className="elements-add-row">
          <Button icon={<Plus size={14} />} onClick={addRow}>添加元素</Button>
        </div>
        <footer className="dialog-actions">
          <Button onClick={onClose}>取消</Button>
          <Button variant="primary" icon={<Save size={16} />} onClick={save}>保存元素编排</Button>
        </footer>
      </div>
    </Dialog>
  )
}
