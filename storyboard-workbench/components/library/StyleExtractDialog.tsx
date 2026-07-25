'use client'

import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties } from 'react'
import { Check, ChevronDown, ChevronRight, ClipboardCopy, ImagePlus, Loader2, RefreshCcw } from 'lucide-react'
import type { StylePreset } from '@/lib/contracts'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import css from './style-library.module.css'

/**
 * 从参考图提取风格，双通道：
 * - AI 自动分析：选图（客户端压缩到长边 1024、dataURL ≤2MB）→ 配置的视觉模型分析 → 草稿预览 → 确认入库；
 * - 手动剪贴板（免 API）：复制提取指令 → 用户发给任意外部 AI（GPT/Gemini/Claude 网页版）+ 参考图 →
 *   把回复 JSON 贴回 → 与自动通道同一解析器组装草稿 → 确认入库。
 * fetch 直接走 /api/library/styles/extract，草稿不入库，确认后由父组件刷新列表。
 */

const MAX_EDGE = 1024
const MAX_DATA_URL_LENGTH = 2 * 1024 * 1024
const JPEG_QUALITY_STEPS = [0.85, 0.7, 0.55, 0.4]

type Phase = 'pick' | 'analyzing' | 'preview' | 'saving'

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      URL.revokeObjectURL(url)
      resolve(image)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('无法读取该图片文件，请换一张图'))
    }
    image.src = url
  })
}

/** canvas 压缩：长边缩到 1024，JPEG 逐档降质直到 dataURL ≤2MB */
async function compressToDataUrl(file: File): Promise<string> {
  const image = await loadImage(file)
  const scale = Math.min(1, MAX_EDGE / Math.max(image.naturalWidth, image.naturalHeight))
  const width = Math.max(1, Math.round(image.naturalWidth * scale))
  const height = Math.max(1, Math.round(image.naturalHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('当前浏览器不支持 canvas，无法压缩图片')
  context.drawImage(image, 0, 0, width, height)
  for (const quality of JPEG_QUALITY_STEPS) {
    const dataUrl = canvas.toDataURL('image/jpeg', quality)
    if (dataUrl.length <= MAX_DATA_URL_LENGTH) return dataUrl
  }
  throw new Error('图片压缩后仍超过 2MB，请换一张尺寸小一些的参考图')
}

async function postExtract(payload: unknown): Promise<StylePreset> {
  const response = await fetch('/api/library/styles/extract', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const body = (await response.json().catch(() => ({}))) as { data?: StylePreset; error?: { message?: string } }
  if (!response.ok || !body.data) throw new Error(body.error?.message || `请求失败 (${response.status})`)
  return body.data
}

const thumbStyle: CSSProperties = {
  width: 148,
  height: 96,
  objectFit: 'cover',
  borderRadius: 8,
  border: '1px solid rgba(20, 24, 27, .14)',
  flexShrink: 0,
}

function DraftPalette({ palette }: { palette: StylePreset['palette'] }) {
  const entries = [
    { label: 'bg', color: palette.bg },
    { label: 'primary', color: palette.primary },
    { label: 'secondary', color: palette.secondary },
    ...palette.accent.map((color, index) => ({
      label: palette.accent.length > 1 ? `accent${index + 1}` : 'accent',
      color,
    })),
  ]
  return (
    <div className={css.swatchRow} aria-label="提取色板">
      {entries.map(({ label, color }) => (
        <span key={`${label}-${color}`} className={css.swatch}>
          <span className={css.swatchColor} style={{ background: color }} />
          <span className={css.swatchLabel}>{label}</span>
          <code className={css.swatchHex}>{color}</code>
        </span>
      ))}
    </div>
  )
}

function DesignFold({ design }: { design: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={css.foldBlock}>
      <button className={css.foldToggle} onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        DESIGN.md 预览
        <small>{design.length} 字</small>
      </button>
      {open && (
        <div className={css.foldBody}>
          <pre className="markdown-pre">{design}</pre>
        </div>
      )}
    </div>
  )
}

export function StyleExtractDialog({
  open,
  onClose,
  onSaved,
}: {
  open: boolean
  onClose: () => void
  onSaved: (style: StylePreset) => void
}) {
  const [phase, setPhase] = useState<Phase>('pick')
  const [mode, setMode] = useState<'auto' | 'manual'>('auto')
  const [imageDataUrl, setImageDataUrl] = useState('')
  const [draft, setDraft] = useState<StylePreset | null>(null)
  const [error, setError] = useState('')
  const [promptCopied, setPromptCopied] = useState(false)
  const [pastedText, setPastedText] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) return
    setPhase('pick')
    setMode('auto')
    setImageDataUrl('')
    setDraft(null)
    setError('')
    setPromptCopied(false)
    setPastedText('')
  }, [open])

  const copyExtractionPrompt = async () => {
    setError('')
    try {
      const response = await fetch('/api/library/styles/extract')
      const body = (await response.json().catch(() => ({}))) as { data?: { prompt: string }; error?: { message?: string } }
      if (!response.ok || !body.data) throw new Error(body.error?.message || `获取指令失败 (${response.status})`)
      await navigator.clipboard.writeText(body.data.prompt)
      setPromptCopied(true)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '复制失败')
    }
  }

  const parsePasted = async () => {
    setPhase('analyzing')
    setError('')
    setDraft(null)
    try {
      const preset = await postExtract({ rawText: pastedText })
      setDraft(preset)
      setPhase('preview')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '解析失败')
      setPhase('pick')
    }
  }

  const analyze = async (dataUrl: string) => {
    setPhase('analyzing')
    setError('')
    setDraft(null)
    try {
      const preset = await postExtract({ imageDataUrl: dataUrl })
      setDraft(preset)
      setPhase('preview')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '分析失败')
      setPhase('pick')
    }
  }

  const pickFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setError('')
    try {
      const dataUrl = await compressToDataUrl(file)
      setImageDataUrl(dataUrl)
      await analyze(dataUrl)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '图片处理失败')
    }
  }

  const save = async () => {
    if (!draft) return
    setPhase('saving')
    setError('')
    try {
      const saved = await postExtract({ preset: draft, confirm: true })
      onSaved(saved)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '入库失败')
      setPhase('preview')
    }
  }

  const busy = phase === 'analyzing' || phase === 'saving'

  return (
    <Dialog open={open} title="从图片提取风格" onClose={busy ? () => undefined : onClose} wide>
      <div className="form-stack">
        <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={pickFile} />

        {!draft && (
          <div style={{ display: 'flex', gap: 8 }} role="tablist" aria-label="提取方式">
            <Button variant={mode === 'auto' ? 'primary' : undefined} disabled={busy} onClick={() => { setMode('auto'); setError('') }}>
              AI 自动分析
            </Button>
            <Button variant={mode === 'manual' ? 'primary' : undefined} disabled={busy} onClick={() => { setMode('manual'); setError('') }}>
              手动 · 免 API
            </Button>
          </div>
        )}

        {mode === 'manual' && !draft && (
          <div style={{ display: 'grid', gap: 10 }}>
            <ol style={{ margin: 0, paddingLeft: 20, fontSize: 13, color: '#55646b', display: 'grid', gap: 4 }}>
              <li>复制提取指令，连同参考图一起发给任意 AI（GPT / Gemini / Claude 网页版均可）</li>
              <li>等它输出分析 JSON，把回复原文贴到下面解析</li>
            </ol>
            <div>
              <Button
                variant="primary"
                icon={promptCopied ? <Check size={14} /> : <ClipboardCopy size={14} />}
                disabled={busy}
                onClick={copyExtractionPrompt}
              >
                {promptCopied ? '已复制，去发给 AI' : '复制提取指令'}
              </Button>
            </div>
            <textarea
              aria-label="粘贴外部 AI 回复的分析 JSON"
              placeholder="把 AI 回复的 JSON 原文贴到这里（可以带 ```json 围栏与解说文字，会自动剥掉）"
              value={pastedText}
              onChange={(event) => setPastedText(event.target.value)}
              style={{ minHeight: 150, fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}
            />
            <div>
              <Button variant="primary" disabled={busy || pastedText.trim().length < 20} onClick={parsePasted}>
                {phase === 'analyzing' ? '解析中…' : '解析为风格草稿'}
              </Button>
            </div>
          </div>
        )}

        {mode === 'auto' && phase === 'pick' && !imageDataUrl && (
          <div style={{ display: 'grid', gap: 10, justifyItems: 'start' }}>
            <p style={{ margin: 0, fontSize: 13, color: '#55646b' }}>
              上传一张喜欢的参考图，视觉模型会取色、拆解材质与光线，自动生成一套可入库复刻的自定义风格（含完整 DESIGN.md）。
              图片会在本地压缩到长边 1024 后上传，仅用于本次分析。需要在设置页配置支持图片输入的文本服务；没有 API 就用「手动 · 免 API」。
            </p>
            <Button variant="primary" icon={<ImagePlus size={16} />} onClick={() => fileInputRef.current?.click()}>
              选择参考图（png / jpeg / webp）
            </Button>
          </div>
        )}

        {mode === 'auto' && imageDataUrl && (
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <img src={imageDataUrl} alt="参考图预览" style={thumbStyle} />
            <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
              {phase === 'analyzing' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#55646b' }} role="status">
                  <Loader2 size={15} aria-hidden="true" />
                  正在分析参考图的色板、材质与光线…（约 10-60 秒）
                </span>
              )}
              {phase !== 'analyzing' && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Button icon={<ImagePlus size={14} />} disabled={busy} onClick={() => fileInputRef.current?.click()}>
                    换一张图
                  </Button>
                  {!draft && (
                    <Button icon={<RefreshCcw size={14} />} disabled={busy} onClick={() => analyze(imageDataUrl)}>
                      重新分析
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {draft && (
          <div style={{ display: 'grid', gap: 12 }}>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>
                {draft.name}
                {draft.nameEn && <small style={{ marginLeft: 8, color: '#7b8a92', fontWeight: 500 }}>{draft.nameEn}</small>}
              </h3>
              <p style={{ margin: 0, fontSize: 13, color: '#55646b' }}>{draft.description}</p>
              {draft.firstImpression?.oneLiner && (
                <p className={css.firstImpression}>第一眼：{draft.firstImpression.oneLiner}</p>
              )}
            </div>

            <DraftPalette palette={draft.palette} />

            {draft.mood.length > 0 && (
              <div className={css.moodRow} aria-label="情绪关键词">
                {draft.mood.map((word) => (
                  <span key={word} className={css.moodTag}>{word}</span>
                ))}
              </div>
            )}

            {draft.promptKit?.styleSuffix && (
              <div className="suffix-block">
                <div className="suffix-head"><strong>styleSuffix · 提示词后缀</strong></div>
                <pre className="suffix-pre expanded">{draft.promptKit.styleSuffix}</pre>
              </div>
            )}

            <DesignFold design={draft.design} />
          </div>
        )}

        {error && <p className="form-error">{error}</p>}

        <footer className="dialog-actions">
          <Button disabled={busy} onClick={onClose}>取消</Button>
          <Button variant="primary" disabled={!draft || busy} onClick={save}>
            {phase === 'saving' ? '入库中…' : '入库为自定义风格'}
          </Button>
        </footer>
      </div>
    </Dialog>
  )
}
