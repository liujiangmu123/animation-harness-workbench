'use client'

import { useState } from 'react'
import { ArrowDown, ArrowUp, Copy, Trash2 } from 'lucide-react'
import type { ProjectBackground, Shot } from '@/lib/contracts'
import { AssetCell } from '@/components/assets/AssetCell'
import { isNarrationStale } from '@/components/storyboard/NarrationDialog'
import { ElementsDialog } from '@/components/storyboard/ElementsDialog'
import { SEAM_INTENT_LABELS } from '@/components/storyboard/seam-meta'
import '@/app/styles/v2-seam-audio-style.css'
import '@/app/styles/narration-beats.css'

type Props = {
  shot: Shot
  projectId: string
  index: number
  total: number
  presetNames: Record<string, string>
  onPatch: (patch: Partial<Shot>) => void
  onMove: (direction: -1 | 1) => void
  onDuplicate: () => void
  onDelete: () => void
  onGenerate: () => void
  onUpload: (file: File) => void
  onPreview: () => void
  onEditMotion: () => void
  onEditNarration: () => void
  /** 打开 @remotion/player 真渲染实时预览（可选：未接入的调用方保持原布局） */
  onPlayerPreview?: () => void
  /** 打开 SVG 剪贴板生成对话框（免 API 的 BYO-AI 通道；仅 svg-gen 镜头显示入口） */
  onSvgClipboard?: () => void
  /** 项目背景板列表（两层素材模型）：非空时素材栏出现背景选择 */
  backgrounds?: ProjectBackground[]
}

/** 配音 chip 状态：过期 > 未对齐 > 已对齐；无配音时任务中显示生成中 */
function narrationChip(shot: Shot): { className: string; label: string } {
  const narration = shot.narration
  if (narration?.assetId) {
    if (isNarrationStale(narration, shot.scriptText)) return { className: 'narration-chip-stale', label: '过期' }
    if (!narration.alignedBy || narration.words.length === 0) return { className: 'narration-chip-unaligned', label: '未对齐' }
    return { className: 'narration-chip-ready', label: `${(narration.durationMs / 1000).toFixed(1)}s·${narration.words.length}词` }
  }
  if (shot.taskStatus === 'pending' || shot.taskStatus === 'running') return { className: 'narration-chip-pending', label: '生成中' }
  return { className: 'narration-chip-none', label: '无' }
}

const MOTION_CHIP_FIELDS: { key: 'entrance' | 'emphasis' | 'exit' | 'transitionOut' | 'camera'; prefix: string }[] = [
  { key: 'entrance', prefix: '入' },
  { key: 'emphasis', prefix: '强' },
  { key: 'exit', prefix: '出' },
  { key: 'transitionOut', prefix: '转' },
  { key: 'camera', prefix: '镜' },
]

/** 元素编排 chip：⬢ 主体名 +辅助数；主体数 ≠1 时亮红提示纪律违例 */
function elementsChip(shot: Shot): { className: string; label: string } | null {
  const elements = shot.elements
  if (!elements || elements.length === 0) return null
  const protagonists = elements.filter((element) => element.role === 'protagonist')
  const supportCount = elements.filter((element) => element.role === 'support').length
  return {
    className: protagonists.length === 1 ? '' : 'element-chip-alert',
    label: `${protagonists[0]?.name ?? '无主体'} +${supportCount}`,
  }
}

export function ShotRow({ shot, projectId, index, total, presetNames, onPatch, onMove, onDuplicate, onDelete, onGenerate, onUpload, onPreview, onEditMotion, onEditNarration, onPlayerPreview, onSvgClipboard, backgrounds }: Props) {
  const [elementsOpen, setElementsOpen] = useState(false)
  const elementChip = elementsChip(shot)
  const motionChips = MOTION_CHIP_FIELDS
    .filter(({ key }) => shot.motion[key].trim())
    .map(({ key, prefix }) => {
      const value = shot.motion[key].trim()
      const label = presetNames[value] || (value.length > 7 ? `${value.slice(0, 7)}…` : value)
      return { key, prefix, label }
    })
  const hasSync = shot.motion.syncNotes.trim().length > 0
  const seamSpec = shot.motion.seam
  const seamLabel = seamSpec
    ? seamSpec.intent
      ? SEAM_INTENT_LABELS[seamSpec.intent]
      : seamSpec.presetId
        ? presetNames[seamSpec.presetId] || (seamSpec.presetId.length > 7 ? `${seamSpec.presetId.slice(0, 7)}…` : seamSpec.presetId)
        : '已设置'
    : ''
  const sfxCount = shot.sound?.sfx.length ?? 0
  const hasSound = sfxCount > 0 || Boolean(shot.sound?.bgmNote.trim())
  const soundLabel = sfxCount > 0 ? `${sfxCount} 条音效` : 'BGM'
  const narration = narrationChip(shot)
  const beatsCount = shot.beats?.length ?? 0
  return (
    <tr>
      <td className="shot-number">{String(index + 1).padStart(2, '0')}</td>
      <td><select value={shot.rollType} onChange={(e) => onPatch({ rollType: e.target.value as Shot['rollType'] })}><option value="a-roll">● A-ROLL</option><option value="b-roll">● B-ROLL</option></select></td>
      <td><select value={shot.mediaType} onChange={(e) => onPatch({ mediaType: e.target.value as Shot['mediaType'] })}><option value="image">图片</option><option value="video">视频</option><option value="motion">动效</option><option value="manual">手动素材</option></select></td>
      <td><div className="duration-input"><input aria-label={`镜头 ${index + 1} 时长`} type="number" min={0.5} max={600} step={0.5} value={shot.durationSec} onChange={(e) => onPatch({ durationSec: Number(e.target.value) })} /><span>秒</span></div></td>
      <td><textarea aria-label={`镜头 ${index + 1} 台词`} value={shot.scriptText} onChange={(e) => onPatch({ scriptText: e.target.value })} /></td>
      <td><textarea aria-label={`镜头 ${index + 1} 画面描述`} value={shot.visualPrompt} onChange={(e) => onPatch({ visualPrompt: e.target.value })} /></td>
      <td>
        <div className="motion-cell-wrap">
          <button className="motion-cell" aria-label={`镜头 ${index + 1} 运动设计`} title="编辑运动设计" onClick={onEditMotion}>
            {motionChips.length === 0 && !hasSync && !seamSpec && !hasSound
              ? <span className="motion-cell-empty">未设置</span>
              : (
                <span className="motion-chip-stack">
                  {motionChips.map(({ key, prefix, label }) => <span key={key} className="motion-chip"><i>{prefix}</i>{label}</span>)}
                  {seamSpec && <span className="motion-chip motion-chip-seam"><i>缝</i>{seamLabel}</span>}
                  {hasSound && <span className="motion-chip motion-chip-sound"><i>声</i>{soundLabel}</span>}
                  {hasSync && <span className="motion-chip motion-chip-sync"><i>同</i>{shot.motion.syncNotes.trim().slice(0, 7)}{shot.motion.syncNotes.trim().length > 7 ? '…' : ''}</span>}
                </span>
              )}
          </button>
          <button className="narration-cell" aria-label={`镜头 ${index + 1} 配音与节拍`} title="编辑配音与节拍" onClick={onEditNarration}>
            <span className={`motion-chip ${narration.className}`}><i>音</i>{narration.label}</span>
            {beatsCount > 0 && <span className="motion-chip narration-chip-beats"><i>拍</i>{beatsCount}</span>}
          </button>
          {onPlayerPreview && (
            <button className="narration-cell" aria-label={`镜头 ${index + 1} 实时预览`} title="真渲染实时预览：@remotion/player 挂成片同一渲染组件，秒级看到当前镜头效果" onClick={onPlayerPreview}>
              <span className="motion-chip"><i>放</i>实时预览</span>
            </button>
          )}
          <button className="elements-cell" aria-label={`镜头 ${index + 1} 元素编排`} title="查看与编辑元素编排" onClick={() => setElementsOpen(true)}>
            {elementChip
              ? <span className={`motion-chip element-chip ${elementChip.className}`}><i>⬢</i>{elementChip.label}</span>
              : <span className="motion-chip element-chip-none"><i>⬢</i>元素未编排</span>}
          </button>
        </div>
        {elementsOpen && (
          <ElementsDialog
            open
            shotLabel={`镜头 ${String(index + 1).padStart(2, '0')}`}
            elements={shot.elements}
            beats={shot.beats}
            onClose={() => setElementsOpen(false)}
            onSave={(elements) => onPatch({ elements })}
          />
        )}
      </td>
      <td><select value={shot.generationMethod} onChange={(e) => onPatch({ generationMethod: e.target.value as Shot['generationMethod'] })}><option value="codex">Codex</option><option value="gpt-image">GPT Image</option><option value="svg-gen">SVG 矢量</option><option value="remotion">Remotion</option><option value="hyperframes">HyperFrames</option><option value="manual">本地上传</option><option value="custom">自定义任务</option></select></td>
      <td><AssetCell projectId={projectId} shot={shot} backgrounds={backgrounds} onPreview={onPreview} onGenerate={onGenerate} onUpload={onUpload} onClipboard={onSvgClipboard} onBackgroundChange={(backgroundId) => onPatch({ backgroundId: backgroundId || undefined })} /></td>
      <td><textarea aria-label={`镜头 ${index + 1} 备注`} value={shot.notes} onChange={(e) => onPatch({ notes: e.target.value })} /></td>
      <td><div className="row-actions"><button title="上移" disabled={index === 0} onClick={() => onMove(-1)}><ArrowUp size={15} /></button><button title="下移" disabled={index === total - 1} onClick={() => onMove(1)}><ArrowDown size={15} /></button><button title="复制" onClick={onDuplicate}><Copy size={15} /></button><button title="删除" onClick={onDelete}><Trash2 size={15} /></button></div></td>
    </tr>
  )
}
