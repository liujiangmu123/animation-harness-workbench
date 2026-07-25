'use client'

import { useEffect, useState } from 'react'
import { Check, ClipboardCopy, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'

/**
 * SVG 素材的剪贴板 BYO-AI 工作流（免 API 配置）：
 * ① 复制该镜头的完整生成指令（与 svg-gen 执行器同源组装）→ ② 发给任意外部 AI（GPT/Gemini/Claude
 * 网页版均可）→ ③ 把回复的 SVG 原文贴回 → 经生产同款消毒校验落库为镜头素材版本。
 */
export function SvgClipboardDialog({
  projectId,
  shotId,
  shotLabel,
  open,
  onClose,
  onSaved,
}: {
  projectId: string
  shotId: string
  shotLabel: string
  open: boolean
  onClose: () => void
  onSaved: () => void
}) {
  const [copied, setCopied] = useState(false)
  const [copying, setCopying] = useState(false)
  const [pasted, setPasted] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ layers: string[]; warnings: string[] } | null>(null)

  useEffect(() => {
    if (open) return
    setCopied(false)
    setPasted('')
    setError('')
    setResult(null)
  }, [open])

  const copyPrompt = async () => {
    setCopying(true)
    setError('')
    try {
      const response = await fetch(`/api/projects/${projectId}/shots/${shotId}/svg-clipboard`)
      const body = (await response.json().catch(() => ({}))) as { data?: { prompt: string; hasSvgKit: boolean }; error?: { message?: string } }
      if (!response.ok || !body.data) throw new Error(body.error?.message || `获取指令失败 (${response.status})`)
      await navigator.clipboard.writeText(body.data.prompt)
      setCopied(true)
      if (!body.data.hasSvgKit) {
        setError('提示：项目还没有应用风格（无 svgKit），指令里缺少风格锁定段——建议先在工具栏应用一个视觉风格再复制。')
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '复制失败')
    } finally {
      setCopying(false)
    }
  }

  const save = async () => {
    setSaving(true)
    setError('')
    try {
      const response = await fetch(`/api/projects/${projectId}/shots/${shotId}/svg-clipboard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ svg: pasted }),
      })
      const body = (await response.json().catch(() => ({}))) as {
        data?: { layers: string[]; warnings: string[] }
        error?: { message?: string }
      }
      if (!response.ok || !body.data) throw new Error(body.error?.message || `入库失败 (${response.status})`)
      setResult({ layers: body.data.layers, warnings: body.data.warnings })
      onSaved()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '入库失败')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} title={`${shotLabel} · SVG 剪贴板生成（免 API）`} onClose={saving ? () => undefined : onClose} wide>
      <div className="form-stack">
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 13, color: '#55646b', display: 'grid', gap: 4 }}>
          <li>复制本镜头的生成指令（已包含项目风格锁定段与工程规范）</li>
          <li>发给任意 AI（GPT / Gemini / Claude 网页版都行），等它回复 SVG 代码</li>
          <li>把回复原文贴到下面，校验入库后即可预览与渲染</li>
        </ol>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Button
            variant="primary"
            icon={copied ? <Check size={14} /> : <ClipboardCopy size={14} />}
            disabled={copying}
            onClick={copyPrompt}
          >
            {copying ? '获取中…' : copied ? '已复制，去发给 AI' : '复制生成指令'}
          </Button>
        </div>

        <textarea
          aria-label="粘贴外部 AI 回复的 SVG"
          placeholder="把 AI 回复的 SVG 代码原文贴到这里（可以带 ```svg 围栏，会自动剥掉）"
          value={pasted}
          onChange={(event) => setPasted(event.target.value)}
          style={{ minHeight: 160, fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}
        />

        {result && (
          <div style={{ fontSize: 13, color: '#2c7a4b', display: 'grid', gap: 4 }}>
            <span>已入库为新素材版本。识别到图层：{result.layers.join('、') || '（无分组，渲染时走静态兜底）'}</span>
            {result.warnings.length > 0 && (
              <span style={{ color: '#8a6d1a' }}>消毒告警：{result.warnings.join('；')}</span>
            )}
          </div>
        )}

        {error && <p className="form-error">{error}</p>}

        <footer className="dialog-actions">
          <Button disabled={saving} onClick={onClose}>{result ? '完成' : '取消'}</Button>
          <Button variant="primary" disabled={saving || pasted.trim().length < 40} onClick={save}>
            {saving ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Loader2 size={14} /> 校验入库中…
              </span>
            ) : (
              '校验并入库'
            )}
          </Button>
        </footer>
      </div>
    </Dialog>
  )
}
