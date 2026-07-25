'use client'

import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'

export function DesignDialog({ projectId, open, onClose }: { projectId: string; open: boolean; onClose: () => void }) {
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (open) api.getDesign(projectId).then(setContent).catch((error) => setStatus(error.message))
  }, [open, projectId])
  const save = async () => {
    await api.saveDesign(projectId, content)
    setStatus('已保存')
    window.setTimeout(onClose, 450)
  }
  return (
    <Dialog open={open} title="项目视觉规范 · DESIGN.md" onClose={onClose} wide>
      <div className="design-editor">
        <p>颜色、字体、构图和禁用项会自动加入每一个新生成任务。</p>
        <textarea aria-label="DESIGN.md" value={content} onChange={(event) => setContent(event.target.value)} spellCheck={false} />
        <footer><span>{status}</span><Button variant="primary" icon={<Save size={16} />} onClick={save}>保存规范</Button></footer>
      </div>
    </Dialog>
  )
}
