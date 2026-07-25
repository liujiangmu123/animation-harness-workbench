'use client'

import { useEffect, useMemo, useState } from 'react'
import { FileText, Save, Sparkles } from 'lucide-react'
import { api } from '@/lib/api-client'
import { DEFAULT_PROJECT_MOTION } from '@/lib/library/motion-constitution'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/v2-seam-audio-style.css'

const STYLE_SECTION_HEADER = '## 风格运动倾向'

/** 提取风格库写入的「## 风格运动倾向」段（含标题行），不存在返回空串 */
function extractStyleSection(markdown: string): string {
  const start = markdown.indexOf(STYLE_SECTION_HEADER)
  if (start === -1) return ''
  const rest = markdown.slice(start + STYLE_SECTION_HEADER.length)
  const next = rest.search(/\n## /)
  const body = next === -1 ? rest : rest.slice(0, next)
  return `${STYLE_SECTION_HEADER}${body}`.trim()
}

export function MotionDialog({ projectId, open, onClose }: { projectId: string; open: boolean; onClose: () => void }) {
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (open) api.getMotion(projectId).then(setContent).catch((error) => setStatus(error.message))
  }, [open, projectId])

  const styleSection = useMemo(() => extractStyleSection(content), [content])

  const insertTemplate = () => {
    const preserved = extractStyleSection(content)
    if (content.trim() && !window.confirm('用运动总纲派生的规范模板替换当前内容？已应用的「风格运动倾向」段会自动保留。')) return
    const base = DEFAULT_PROJECT_MOTION.trimEnd()
    setContent(preserved ? `${base}\n\n${preserved}\n` : `${base}\n`)
    setStatus('已插入规范模板（未保存）')
  }

  const save = async () => {
    await api.saveMotion(projectId, content)
    setStatus('已保存')
    window.setTimeout(onClose, 450)
  }
  return (
    <Dialog open={open} title="项目运动规范 · MOTION.md" onClose={onClose} wide>
      <div className="design-editor">
        <div className="motion-doc-toolbar">
          <p>节奏、缓动与旁白同步规则会随每个动效生成任务一同下发；应用风格时会自动注入“## 风格运动倾向”段。</p>
          <Button
            icon={<FileText size={15} />}
            title="从运动总纲派生的项目规范模板；已有内容会被替换（风格段保留）"
            onClick={insertTemplate}
          >插入规范模板</Button>
        </div>
        {styleSection && (
          <div className="style-motion-section">
            <div className="style-motion-head"><Sparkles size={13} /><strong>风格运动倾向（风格库自动维护）</strong><span>编辑下方正文时请勿删除该段，重新应用风格会覆盖它</span></div>
            <pre>{styleSection}</pre>
          </div>
        )}
        <textarea aria-label="MOTION.md" value={content} onChange={(event) => setContent(event.target.value)} spellCheck={false} />
        <footer><span>{status}</span><Button variant="primary" icon={<Save size={16} />} onClick={save}>保存规范</Button></footer>
      </div>
    </Dialog>
  )
}
