'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronRight, Copy, FileDown, KeyRound } from 'lucide-react'
import type { StylePreset } from '@/lib/contracts'
import { buildCalibrationPack } from '@/lib/library/calibration-pack'
import { styleThumbDataUri } from '@/lib/library/style-thumb'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { MOTION_ENERGY_LABELS } from '@/components/library/motion-meta'
import css from './style-library.module.css'

function StyleSuffixFold({ suffix, onCopy }: { suffix: string; onCopy: (text: string, label: string) => void }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="suffix-block">
      <div className="suffix-head">
        <strong>styleSuffix · 逐字锁定段</strong>
        <button className={css.textAction} onClick={() => setExpanded((value) => !value)}>{expanded ? '收起' : '展开全文'}</button>
        <button className={css.textAction} onClick={() => onCopy(suffix, 'styleSuffix')}><Copy size={12} />一键复制</button>
      </div>
      <pre className={`suffix-pre${expanded ? ' expanded' : ''}`}>{suffix}</pre>
    </div>
  )
}

/** 折叠小节：负面提示 / 禁词表默认收起，点击标题展开 */
function FoldableBlock({ title, count, children }: { title: string; count?: number; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={css.foldBlock}>
      <button className={css.foldToggle} onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        {title}
        {typeof count === 'number' && <small>{count} 条</small>}
      </button>
      {open && <div className={css.foldBody}>{children}</div>}
    </div>
  )
}

/** 色板色卡：点击任意色块复制 hex */
function PaletteSwatches({ palette, onCopy }: { palette: StylePreset['palette']; onCopy: (text: string, label: string) => void }) {
  const entries: Array<{ label: string; color: string }> = [
    { label: 'bg', color: palette.bg },
    { label: 'primary', color: palette.primary },
    { label: 'secondary', color: palette.secondary },
    ...palette.accent.map((color, index) => ({ label: palette.accent.length > 1 ? `accent${index + 1}` : 'accent', color })),
  ]
  return (
    <div className={css.swatchRow} aria-label="色板（点击色卡复制 hex）">
      {entries.map(({ label, color }) => (
        <button
          key={`${label}-${color}`}
          className={css.swatch}
          title={`点击复制 ${color}`}
          onClick={() => onCopy(color, `${label} 色值`)}
        >
          <span className={css.swatchColor} style={{ background: color }} />
          <span className={css.swatchLabel}>{label}</span>
          <code className={css.swatchHex}>{color}</code>
        </button>
      ))}
    </div>
  )
}

interface DesignChapter {
  heading: string
  body: string
}

/** 把 design markdown 按 `## ` 切成章节；第一个 ## 之前的内容作为前言 */
function splitDesignChapters(design: string): { preamble: string; chapters: DesignChapter[] } {
  const lines = design.split(/\r?\n/)
  const chapters: DesignChapter[] = []
  const preambleLines: string[] = []
  let current: { heading: string; lines: string[] } | null = null
  for (const line of lines) {
    if (line.trimStart().startsWith('## ')) {
      if (current) chapters.push({ heading: current.heading, body: current.lines.join('\n').trim() })
      current = { heading: line.trim().replace(/^##\s*/, ''), lines: [] }
    } else if (current) {
      current.lines.push(line)
    } else {
      preambleLines.push(line)
    }
  }
  if (current) chapters.push({ heading: current.heading, body: current.lines.join('\n').trim() })
  return { preamble: preambleLines.join('\n').trim(), chapters }
}

const REPLICATION_KEY_HEADING = /复刻钥匙|关键特征|复刻要点/

/**
 * 从 design 提取「复刻钥匙 / 关键特征」小节：匹配任意层级（## / ###）标题，
 * 截取到下一个同级或更高级标题为止；没有命中则返回 null（区块整体跳过）。
 */
function extractReplicationKeys(design: string): { heading: string; body: string } | null {
  const lines = design.split(/\r?\n/)
  for (let index = 0; index < lines.length; index++) {
    const match = lines[index].trimStart().match(/^(#{2,4})\s+(.*)$/)
    if (!match || !REPLICATION_KEY_HEADING.test(match[2])) continue
    const level = match[1].length
    const bodyLines: string[] = []
    for (let cursor = index + 1; cursor < lines.length; cursor++) {
      const next = lines[cursor].trimStart().match(/^(#{2,4})\s/)
      if (next && next[1].length <= level) break
      bodyLines.push(lines[cursor])
    }
    const body = bodyLines.join('\n').trim()
    if (body) return { heading: match[2].trim(), body }
  }
  return null
}

function DesignChaptersView({ design }: { design: string }) {
  const { preamble, chapters } = useMemo(() => splitDesignChapters(design), [design])
  const [openSet, setOpenSet] = useState<ReadonlySet<number>>(new Set())
  const allOpen = chapters.length > 0 && openSet.size === chapters.length

  const toggle = (index: number) => {
    setOpenSet((current) => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  if (chapters.length === 0) return <pre className="markdown-pre">{design}</pre>

  return (
    <>
      <div className={css.chaptersBar}>
        <h3>DESIGN.md（{chapters.length} 章，点击展开）</h3>
        <button
          className={css.textAction}
          onClick={() => setOpenSet(allOpen ? new Set() : new Set(chapters.map((_, index) => index)))}
        >
          {allOpen ? '全部收起' : '全部展开'}
        </button>
      </div>
      {preamble && <pre className={css.designPreamble}>{preamble}</pre>}
      <div className={css.chapters}>
        {chapters.map((chapter, index) => {
          const open = openSet.has(index)
          return (
            <section key={`${index}-${chapter.heading}`} className={css.chapter}>
              <button className={css.chapterToggle} onClick={() => toggle(index)} aria-expanded={open}>
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                {chapter.heading}
                <small>{chapter.body.length} 字</small>
              </button>
              {open && <pre className={css.chapterBody}>{chapter.body || '（本章为空）'}</pre>}
            </section>
          )
        })}
      </div>
    </>
  )
}

/** 触发浏览器下载校准提示词包（纯前端 Blob，无网络请求） */
function downloadCalibrationPack(style: StylePreset) {
  const markdown = buildCalibrationPack(style)
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${style.id}-calibration.md`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

/** V3 可选字段防御式读取：并行升级中的 schema 可能已有 firstImpression，有则显示 */
function readFirstImpression(style: StylePreset): string {
  const value = (style as unknown as Record<string, unknown>).firstImpression
  return typeof value === 'string' ? value.trim() : ''
}

export function StyleDetailDialog({
  style,
  onClose,
  notify,
}: {
  style: StylePreset | null
  onClose: () => void
  notify: (message: string) => void
}) {
  const thumb = useMemo(() => (style ? styleThumbDataUri(style) : ''), [style])
  const replicationKeys = useMemo(() => (style ? extractReplicationKeys(style.design) : null), [style])
  const firstImpression = style ? readFirstImpression(style) : ''

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      notify(`${label}已复制`)
    } catch {
      notify('复制失败，请手动全选复制')
    }
  }

  const download = () => {
    if (!style) return
    try {
      downloadCalibrationPack(style)
      notify(`校准提示词包已下载：${style.id}-calibration.md`)
    } catch {
      notify('下载失败，请重试')
    }
  }

  return (
    <Dialog open={Boolean(style)} title={style ? `${style.name}${style.nameEn ? ` · ${style.nameEn}` : ''}` : ''} onClose={onClose} wide>
      {style && (
        <div className="style-detail">
          {/* 身份卡：大缩略图 + 可复制色卡 + mood 标签 */}
          <div className={css.identityCard}>
            <img className={css.detailThumb} src={thumb} alt={`${style.name} 程序化缩略图`} />
            <div className={css.detailTopRight}>
              <div className="style-detail-meta">
                <span>{style.category}</span>
                {style.suitableFor && <span>适用：{style.suitableFor}</span>}
                {style.builtIn && <span className="builtin-badge">内置</span>}
              </div>
              <PaletteSwatches palette={style.palette} onCopy={copyText} />
              {style.mood.length > 0 && (
                <div className={css.moodRow} aria-label="情绪关键词">
                  {style.mood.map((word) => <span key={word} className={css.moodTag}>{word}</span>)}
                </div>
              )}
              {firstImpression && <p className={css.firstImpression}>第一眼：{firstImpression}</p>}
              {style.mediumClaim && <p className="style-medium-claim">“{style.mediumClaim}”</p>}
            </div>
          </div>
          {style.description && <p className="style-detail-desc">{style.description}</p>}

          <div className={css.actionRow}>
            <Button variant="primary" icon={<FileDown size={15} />} onClick={download}>下载校准提示词包</Button>
            <span className={css.actionHint}>
              黄金集流程：同一批 3 张不同景别校准图全部合格后锁定 styleSuffix；任一不合格按第十二章验收清单微调。
            </span>
          </div>

          {replicationKeys && (
            <div className={css.keysBlock}>
              <h3 className={css.keysTitle}><KeyRound size={14} />复刻钥匙 · {replicationKeys.heading}</h3>
              <pre className={css.keysBody}>{replicationKeys.body}</pre>
            </div>
          )}

          {(style.texture || (style.lighting && (style.lighting.model || style.lighting.gradeName)) || style.eraArtifacts.length > 0) && (
            <>
              <h3>质感与光照（V2）</h3>
              <div className="style-v2-rows">
                {style.texture?.heroTexture && <span className="spec-tag">主质感 · {style.texture.heroTexture}</span>}
                {style.texture && (
                  <span className="spec-tag grain-meter" title={`颗粒感档位 ${style.texture.grainLevel}/3`}>
                    颗粒
                    {[1, 2, 3].map((step) => <i key={step} className={step <= (style.texture?.grainLevel ?? 0) ? 'on' : ''} />)}
                    <b>{style.texture.grainLevel}/3</b>
                  </span>
                )}
                {style.texture?.edgeQuality && <span className="spec-tag">边缘 · {style.texture.edgeQuality}</span>}
                {style.lighting?.model && <span className="spec-tag">光照 · {style.lighting.model}</span>}
                {style.lighting?.gradeName && <span className="spec-tag">调色 · {style.lighting.gradeName}</span>}
              </div>
              {style.eraArtifacts.length > 0 && (
                <div className="era-row">
                  <span className="spec-label">年代伪影</span>
                  <div className="chip-row">{style.eraArtifacts.map((item) => <span key={item} className="mood-chip era-chip">{item}</span>)}</div>
                </div>
              )}
            </>
          )}

          <h3>运动人格 motionDefaults</h3>
          <dl className={css.motionDl}>
            <dt>能量档位</dt>
            <dd>{MOTION_ENERGY_LABELS[style.motionDefaults.energy]}</dd>
            {style.motionDefaults.easePersona && (<><dt>缓动人格</dt><dd>{style.motionDefaults.easePersona}</dd></>)}
            {style.motionDefaults.entranceStyle && (<><dt>入场倾向</dt><dd>{style.motionDefaults.entranceStyle}</dd></>)}
            {style.motionDefaults.transitionStyle && (<><dt>转场倾向</dt><dd>{style.motionDefaults.transitionStyle}</dd></>)}
            {style.motionDefaults.notes && (<><dt>补充说明</dt><dd>{style.motionDefaults.notes}</dd></>)}
          </dl>

          {style.promptKit && (style.promptKit.styleSuffix || style.promptKit.negativePrompt || style.promptKit.bannedWords.length > 0) && (
            <>
              <h3>提示词套件（V2）</h3>
              {style.promptKit.styleSuffix && <StyleSuffixFold suffix={style.promptKit.styleSuffix} onCopy={copyText} />}
              {style.promptKit.negativePrompt && (
                <FoldableBlock title="负面提示 negativePrompt">
                  <div className={css.negativeRow}>
                    <code>{style.promptKit.negativePrompt}</code>
                    <button className={css.textAction} onClick={() => copyText(style.promptKit!.negativePrompt, '负面提示')}>
                      <Copy size={12} />复制
                    </button>
                  </div>
                </FoldableBlock>
              )}
              {style.promptKit.bannedWords.length > 0 && (
                <FoldableBlock title="禁用词（生成时程序化剔除）" count={style.promptKit.bannedWords.length}>
                  <div className="chip-row">{style.promptKit.bannedWords.map((word) => <span key={word} className="banned-chip">{word}</span>)}</div>
                </FoldableBlock>
              )}
            </>
          )}

          {style.forbidden.length > 0 && (
            <div className="forbidden-block">
              <h3>禁止项</h3>
              <ul>{style.forbidden.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )}

          <DesignChaptersView design={style.design} />
        </div>
      )}
    </Dialog>
  )
}
