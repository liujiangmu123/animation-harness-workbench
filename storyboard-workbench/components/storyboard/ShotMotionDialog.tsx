'use client'

import { useEffect, useMemo, useState } from 'react'
import { ClipboardCopy, Plus, Save, Trash2 } from 'lucide-react'
import type {
  AudioBridge,
  MotionCategory,
  MotionPreset,
  MotionVector,
  SeamCarryOver,
  SeamIntent,
  SeamSpec,
  SfxCue,
  ShotMotion,
  ShotSound,
} from '@/lib/contracts'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { MOTION_CATEGORY_LABELS, MOTION_ENERGY_LABELS } from '@/components/library/motion-meta'
import {
  AUDIO_BRIDGE_LABELS,
  AUDIO_BRIDGE_ORDER,
  CARRY_ROLE_LABELS,
  CARRY_ROLE_ORDER,
  CARRY_TRANSFORM_LABELS,
  CARRY_TRANSFORM_ORDER,
  MASK_SHAPE_LABELS,
  MASK_SHAPE_ORDER,
  SEAM_INTENT_LABELS,
  SEAM_INTENT_ORDER,
  SFX_TYPE_LABELS,
  SFX_TYPE_ORDER,
  VECTOR_SPEED_LABELS,
  VECTOR_SPEED_ORDER,
} from '@/components/storyboard/seam-meta'
import '@/app/styles/v2-seam-audio-style.css'

type MotionFieldKey = 'entrance' | 'emphasis' | 'exit' | 'transitionOut' | 'camera'
type StringMotionKey = MotionFieldKey | 'syncNotes'

const FIELDS: { key: MotionFieldKey; label: string; hint: string; categories: MotionCategory[] }[] = [
  { key: 'entrance', label: '入场', hint: '元素如何出现', categories: ['entrance', 'text', 'data', 'choreography'] },
  { key: 'emphasis', label: '强调', hint: '停留期间的重点动作', categories: ['emphasis', 'data', 'text'] },
  { key: 'exit', label: '退场', hint: '元素如何离开', categories: ['exit'] },
  { key: 'transitionOut', label: '转场', hint: '切向下一镜的方式', categories: ['transition'] },
  { key: 'camera', label: '镜头', hint: '虚拟镜头运动', categories: ['camera'] },
]

const truncate = (text: string, max: number) => (text.length > max ? `${text.slice(0, max)}…` : text)

type VectorDraft = { angle: string; speed: MotionVector['speed']; anchor: string }
type CarryDraft = {
  element: string
  fromRole: SeamCarryOver['fromRole']
  toRole: SeamCarryOver['toRole']
  transform: SeamCarryOver['transform']
}
type SfxRowDraft = { event: string; type: SfxCue['type']; atMs: string; gainDb: string; note: string }
type SeamDraft = {
  presetId: string
  intent: SeamIntent | ''
  overlapFrames: string
  carryOver: CarryDraft[]
  audioType: AudioBridge['type']
  audioOffsetMs: string
  zoomTarget: string
  maskShape: SeamSpec['maskShape']
  sfx: string
  note: string
}

const clamp = (value: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, value))

const parseNumber = (raw: string): number | undefined => {
  const text = raw.trim()
  if (!text) return undefined
  const value = Number(text)
  return Number.isFinite(value) ? value : undefined
}

const toVectorDraft = (vector?: MotionVector): VectorDraft => ({
  angle: vector?.angle === undefined ? '' : String(vector.angle),
  speed: vector?.speed ?? 'medium',
  anchor: vector?.anchor ?? '',
})

const toSeamDraft = (seam?: SeamSpec): SeamDraft => ({
  presetId: seam?.presetId ?? '',
  intent: seam?.intent ?? '',
  overlapFrames: seam?.overlapFrames === undefined ? '' : String(seam.overlapFrames),
  carryOver: (seam?.carryOver ?? []).map((item) => ({ ...item })),
  audioType: seam?.audioBridge?.type ?? 'none',
  audioOffsetMs: seam?.audioBridge ? String(seam.audioBridge.offsetMs) : '',
  zoomTarget: seam?.zoomTarget ?? '',
  maskShape: seam?.maskShape ?? '',
  sfx: seam?.sfx ?? '',
  note: seam?.note ?? '',
})

const toSfxRowDraft = (cue: SfxCue): SfxRowDraft => ({
  event: cue.event,
  type: cue.type,
  atMs: cue.atMs === undefined ? '' : String(cue.atMs),
  gainDb: cue.gainDb === undefined ? '' : String(cue.gainDb),
  note: cue.note,
})

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const holder = document.createElement('textarea')
    holder.value = text
    holder.style.position = 'fixed'
    holder.style.opacity = '0'
    document.body.appendChild(holder)
    holder.select()
    const done = document.execCommand('copy')
    holder.remove()
    return done
  }
}

function PresetHint({ preset }: { preset: MotionPreset }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="preset-hint-card">
      <strong>{preset.name}</strong>
      <span>{preset.intent}</span>
      <div className="preset-hint-meta">
        <span>推荐 {preset.durationMs.recommended}ms</span>
        {preset.easing && <code>{preset.easing}</code>}
        <span className={`energy-badge energy-${preset.energy}`}>{MOTION_ENERGY_LABELS[preset.energy]}</span>
      </div>
      {preset.narrationSync && <span className="preset-hint-sync">旁白同步：{preset.narrationSync}</span>}
      {preset.promptFragment && (
        <div className="preset-hint-fragment">
          <code>{preset.promptFragment}</code>
          <button
            className="fragment-copy"
            type="button"
            title="复制提示词片段，粘贴进画面描述给图像/视频生成器"
            onClick={async () => { if (await copyText(preset.promptFragment)) setCopied(true) }}
          ><ClipboardCopy size={12} />{copied ? '已复制' : '复制提示词'}</button>
        </div>
      )}
    </div>
  )
}

/** 按类别分组的预设选择面板：选中即把预设 id 写入字段（id 是渲染/音效/体检管线的共同键） */
function PresetPicker({
  label,
  categories,
  presets,
  onPick,
}: {
  label: string
  categories: MotionCategory[]
  presets: MotionPreset[]
  onPick: (presetId: string) => void
}) {
  return (
    <select
      className="preset-picker"
      value=""
      aria-label={`从运动库选择${label}预设`}
      onChange={(e) => { if (e.target.value) onPick(e.target.value) }}
    >
      <option value="">从库选择…</option>
      {categories.map((category) => {
        const options = presets.filter((preset) => preset.category === category)
        if (options.length === 0) return null
        return (
          <optgroup key={category} label={MOTION_CATEGORY_LABELS[category]}>
            {options.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {`${preset.name}｜${MOTION_ENERGY_LABELS[preset.energy]}｜${preset.durationMs.recommended}ms｜${truncate(preset.intent, 16)}`}
              </option>
            ))}
          </optgroup>
        )
      })}
    </select>
  )
}

function VectorRow({
  label,
  hint,
  value,
  onChange,
}: {
  label: string
  hint: string
  value: VectorDraft
  onChange: (next: VectorDraft) => void
}) {
  return (
    <div className="vector-row">
      <span className="vector-row-label">{label}<small>{hint}</small></span>
      <label className="vector-cell">角度 0-360
        <input
          type="number"
          min={0}
          max={360}
          step={5}
          value={value.angle}
          placeholder="—"
          aria-label={`${label}角度`}
          onChange={(e) => onChange({ ...value, angle: e.target.value })}
        />
      </label>
      <label className="vector-cell">速度
        <select
          value={value.speed}
          aria-label={`${label}速度`}
          onChange={(e) => onChange({ ...value, speed: e.target.value as MotionVector['speed'] })}
        >
          {VECTOR_SPEED_ORDER.map((speed) => <option key={speed} value={speed}>{VECTOR_SPEED_LABELS[speed]}</option>)}
        </select>
      </label>
      <label className="vector-cell vector-cell-anchor">锚点
        <input
          value={value.anchor}
          placeholder="如：主体质心 / 屏幕左缘"
          spellCheck={false}
          aria-label={`${label}锚点`}
          onChange={(e) => onChange({ ...value, anchor: e.target.value })}
        />
      </label>
    </div>
  )
}

type Props = {
  open: boolean
  shotLabel: string
  motion: ShotMotion
  sound?: ShotSound
  onClose: () => void
  onSave: (motion: ShotMotion, sound: ShotSound | undefined) => void
  /** 本镜 shotId：提供时接缝区显示「生成 AI 过渡」入口（创建 executor='video-gen' 任务） */
  shotId?: string
  /** AI 过渡任务入队成功后的通知（编辑器借此刷新任务抽屉） */
  onSeamVideoQueued?: () => void
}

/** 从地址栏取项目 id（本对话框 props 冻结，不带项目上下文） */
const projectIdFromPath = () => window.location.pathname.match(/\/projects\/([^/?#]+)/)?.[1]

export function ShotMotionDialog({ open, shotLabel, motion, sound, onClose, onSave, shotId, onSeamVideoQueued }: Props) {
  const [presets, setPresets] = useState<MotionPreset[]>([])
  // 挂载时初始化草稿；后台项目刷新不会打断正在编辑的内容（父组件按镜头 key 重挂载）
  const [draft, setDraft] = useState<ShotMotion>(motion)
  const [exitVec, setExitVec] = useState<VectorDraft>(() => toVectorDraft(motion.exitVector))
  const [entranceVec, setEntranceVec] = useState<VectorDraft>(() => toVectorDraft(motion.entranceVector))
  const [seamDraft, setSeamDraft] = useState<SeamDraft>(() => toSeamDraft(motion.seam))
  const [seamVideoBusy, setSeamVideoBusy] = useState(false)
  const [seamVideoNote, setSeamVideoNote] = useState('')
  const [sfxRows, setSfxRows] = useState<SfxRowDraft[]>(() => (sound?.sfx ?? []).map(toSfxRowDraft))
  const [bgmNote, setBgmNote] = useState(sound?.bgmNote ?? '')
  const [speech, setSpeech] = useState<{ chars: number; speechSec: number; durationSec: number } | null>(null)
  // 项目级 BGM（音频 L1）：整片循环铺底，旁白区间自动 duck；上传/移除走内联 fetch（api-client 无此方法）
  const [projectBgm, setProjectBgm] = useState<{ fileName: string; duckDb: number } | null>(null)
  const [bgmBusy, setBgmBusy] = useState(false)
  const [bgmError, setBgmError] = useState('')

  useEffect(() => {
    api.getMotionLibrary()
      .then(({ presets: list }) => setPresets(list))
      .catch(() => setPresets([]))
  }, [])

  useEffect(() => {
    const projectId = projectIdFromPath()
    if (!projectId) return
    let cancelled = false
    api.getProject(projectId)
      .then((project) => {
        if (cancelled) return
        setProjectBgm(project.bgm ? { fileName: project.bgm.fileName || 'BGM 音频', duckDb: project.bgm.duckDb } : null)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const uploadBgm = async (file: File) => {
    const projectId = projectIdFromPath()
    if (!projectId) return
    setBgmBusy(true)
    setBgmError('')
    try {
      const form = new FormData()
      form.append('file', file)
      const response = await fetch(`/api/projects/${projectId}/bgm`, { method: 'POST', body: form })
      const payload = (await response.json()) as { data?: { bgm?: { fileName?: string; duckDb?: number } }; error?: { message?: string } }
      if (!response.ok) throw new Error(payload.error?.message || 'BGM 上传失败')
      const bgm = payload.data?.bgm
      setProjectBgm(bgm ? { fileName: bgm.fileName || file.name, duckDb: bgm.duckDb ?? -12 } : null)
    } catch (error) {
      setBgmError(error instanceof Error ? error.message : 'BGM 上传失败')
    } finally {
      setBgmBusy(false)
    }
  }

  const removeBgm = async () => {
    const projectId = projectIdFromPath()
    if (!projectId) return
    setBgmBusy(true)
    setBgmError('')
    try {
      const response = await fetch(`/api/projects/${projectId}/bgm`, { method: 'DELETE' })
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: { message?: string } } | null
        throw new Error(payload?.error?.message || 'BGM 移除失败')
      }
      setProjectBgm(null)
    } catch (error) {
      setBgmError(error instanceof Error ? error.message : 'BGM 移除失败')
    } finally {
      setBgmBusy(false)
    }
  }

  useEffect(() => {
    // props 已冻结（父组件只传 shotLabel），台词长度由 URL 项目 id + 镜头序号反查（纯提示，查不到就不显示）
    const projectId = window.location.pathname.match(/\/projects\/([^/?#]+)/)?.[1]
    const sequence = Number(shotLabel.match(/(\d+)/)?.[1])
    if (!projectId || !Number.isFinite(sequence) || sequence < 1) return
    let cancelled = false
    api.getProject(projectId)
      .then((project) => {
        if (cancelled) return
        const shot = project.shots[sequence - 1]
        const chars = shot ? shot.scriptText.replace(/\s+/g, '').length : 0
        if (!shot || chars === 0) return
        setSpeech({ chars, speechSec: chars / 4.5, durationSec: shot.durationSec })
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [shotLabel])

  const transitionPresets = useMemo(() => presets.filter((preset) => preset.category === 'transition'), [presets])
  const seamPresetMatched = presets.find((preset) => preset.id === seamDraft.presetId.trim())

  const setField = (key: StringMotionKey, value: string) => setDraft((current) => ({ ...current, [key]: value }))

  /** 预设选中写入 id（渲染器/音效单/接缝体检都按 id 联动）；提示词片段在下方卡片一键复制进画面描述 */
  const pickPreset = (key: MotionFieldKey, label: string, presetId: string) => {
    const current = draft[key].trim()
    if (current && current !== presetId) {
      const preset = presets.find((item) => item.id === presetId)
      if (!window.confirm(`「${label}」已填写「${truncate(current, 30)}」，替换为预设「${preset?.name ?? presetId}」（${presetId}）？`)) return
    }
    setField(key, presetId)
  }

  const pickSeamPreset = (presetId: string) => {
    const current = seamDraft.presetId.trim()
    if (current && current !== presetId) {
      const preset = presets.find((item) => item.id === presetId)
      if (!window.confirm(`转场预设已填写「${truncate(current, 30)}」，替换为「${preset?.name ?? presetId}」（${presetId}）？`)) return
    }
    setSeamDraft((currentDraft) => ({ ...currentDraft, presetId }))
  }

  const addCarryRow = () =>
    setSeamDraft((current) => ({
      ...current,
      carryOver: [...current.carryOver, { element: '', fromRole: 'hero', toRole: 'prop', transform: 'position' }],
    }))
  const updateCarryRow = (index: number, patch: Partial<CarryDraft>) =>
    setSeamDraft((current) => ({
      ...current,
      carryOver: current.carryOver.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    }))
  const removeCarryRow = (index: number) =>
    setSeamDraft((current) => ({ ...current, carryOver: current.carryOver.filter((_, i) => i !== index) }))

  const addSfxRow = () => setSfxRows((current) => [...current, { event: '', type: 'whoosh', atMs: '', gainDb: '', note: '' }])
  const updateSfxRow = (index: number, patch: Partial<SfxRowDraft>) =>
    setSfxRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)))
  const removeSfxRow = (index: number) => setSfxRows((current) => current.filter((_, i) => i !== index))

  const buildVector = (vec: VectorDraft): MotionVector | undefined => {
    const angleRaw = parseNumber(vec.angle)
    const angle = angleRaw === undefined ? undefined : clamp(angleRaw, 0, 360)
    const anchor = vec.anchor.trim()
    // 全默认值（无角度、无锚点、中速）视为未设置，不写入数据
    if (angle === undefined && !anchor && vec.speed === 'medium') return undefined
    const vector: MotionVector = { speed: vec.speed, anchor }
    if (angle !== undefined) vector.angle = angle
    return vector
  }

  const buildSeam = (): SeamSpec | undefined => {
    const presetId = seamDraft.presetId.trim()
    const intent = seamDraft.intent === '' ? undefined : seamDraft.intent
    const overlapRaw = parseNumber(seamDraft.overlapFrames)
    const overlapFrames = overlapRaw === undefined ? undefined : Math.round(clamp(overlapRaw, 0, 90))
    const carryOver: SeamCarryOver[] = seamDraft.carryOver
      .map((row) => ({ element: row.element.trim(), fromRole: row.fromRole, toRole: row.toRole, transform: row.transform }))
      .filter((row) => row.element.length > 0)
    const audioBridge =
      seamDraft.audioType === 'none'
        ? undefined
        : { type: seamDraft.audioType, offsetMs: Math.round(clamp(parseNumber(seamDraft.audioOffsetMs) ?? 0, 0, 2000)) }
    const zoomTarget = seamDraft.zoomTarget.trim()
    const maskShape = seamDraft.maskShape
    const sfx = seamDraft.sfx.trim()
    const note = seamDraft.note.trim()
    const hasContent = Boolean(
      presetId || intent || overlapFrames !== undefined || carryOver.length > 0 || audioBridge || zoomTarget || maskShape || sfx || note,
    )
    if (!hasContent) return undefined
    const seam: SeamSpec = { presetId, carryOver, zoomTarget, maskShape, sfx, note }
    if (intent) seam.intent = intent
    if (overlapFrames !== undefined) seam.overlapFrames = overlapFrames
    if (audioBridge) seam.audioBridge = audioBridge
    return seam
  }

  const buildSound = (): ShotSound | undefined => {
    const sfx: SfxCue[] = []
    for (const row of sfxRows) {
      const event = row.event.trim()
      const note = row.note.trim()
      const atRaw = parseNumber(row.atMs)
      const gainRaw = parseNumber(row.gainDb)
      // 空行（仅剩类型下拉默认值）直接丢弃
      if (!event && !note && atRaw === undefined && gainRaw === undefined) continue
      const cue: SfxCue = { event, type: row.type, note }
      if (atRaw !== undefined) cue.atMs = Math.max(0, Math.round(atRaw))
      if (gainRaw !== undefined) cue.gainDb = clamp(gainRaw, -40, 0)
      sfx.push(cue)
    }
    const bgm = bgmNote.trim()
    if (sfx.length === 0 && !bgm) return undefined
    return { sfx, bgmNote: bgm }
  }

  const save = () => {
    const seam = buildSeam()
    const entranceVector = buildVector(entranceVec)
    const exitVector = buildVector(exitVec)
    const next: ShotMotion = {
      entrance: draft.entrance.trim(),
      emphasis: draft.emphasis.trim(),
      exit: draft.exit.trim(),
      // seam.presetId 非空时写回 transitionOut，两处保持同步
      transitionOut: seam?.presetId ? seam.presetId : draft.transitionOut.trim(),
      camera: draft.camera.trim(),
      syncNotes: draft.syncNotes.trim(),
    }
    if (entranceVector) next.entranceVector = entranceVector
    if (exitVector) next.exitVector = exitVector
    if (seam) next.seam = seam
    onSave(next, buildSound())
    onClose()
  }

  return (
    <Dialog open={open} title={`运动与声音设计 · ${shotLabel}`} onClose={onClose} wide>
      <div className="shot-motion-form">
        <p className="shot-motion-lead">从右侧分组面板选预设（写入预设 id），或在输入框直接写预设 id / 自由描述；选中预设后可一键复制提示词片段进画面描述。</p>
        {speech && (
          <p className="speech-hint">
            台词约 {speech.chars} 字 ≈ 口播 {speech.speechSec.toFixed(1)} 秒（按 4.5 字/秒）；入场+强调建议控制在镜头前 30%（约 {(speech.durationSec * 0.3).toFixed(1)} 秒）内完成，让画面先于台词就位，退场压在最后 0.5 秒余量里。
          </p>
        )}
        {FIELDS.map(({ key, label, hint, categories }) => {
          const options = presets.filter((preset) => categories.includes(preset.category))
          const matched = presets.find((preset) => preset.id === draft[key].trim())
          return (
            <div key={key} className="shot-motion-field">
              <label htmlFor={`shot-motion-${key}`}>{label}<small>{hint}</small></label>
              <div className="preset-input-row">
                <input
                  id={`shot-motion-${key}`}
                  list={`shot-motion-list-${key}`}
                  value={draft[key]}
                  onChange={(e) => setField(key, e.target.value)}
                  placeholder="预设 id 或自由描述"
                  spellCheck={false}
                />
                <PresetPicker label={label} categories={categories} presets={presets} onPick={(presetId) => pickPreset(key, label, presetId)} />
              </div>
              <datalist id={`shot-motion-list-${key}`}>
                {options.map((preset) => (
                  <option key={preset.id} value={preset.id}>{`${preset.name}｜${truncate(preset.intent, 24)}`}</option>
                ))}
              </datalist>
              {matched && <PresetHint key={matched.id} preset={matched} />}
            </div>
          )
        })}
        <div className="shot-motion-field">
          <label htmlFor="shot-motion-syncNotes">旁白同步备注<small>动效与台词的对位关系</small></label>
          <textarea
            id="shot-motion-syncNotes"
            value={draft.syncNotes}
            onChange={(e) => setField('syncNotes', e.target.value)}
            rows={3}
            placeholder="旁白读到“三倍速”时数字开始滚动，读完定格"
          />
        </div>

        <section className="seam-section">
          <h3>接缝（转场到下一镜）</h3>
          <p className="seam-section-lead">接缝归属本镜，声明与下一镜的衔接契约；全部留空则不写入数据。转场预设非空时，保存后会同步写回上方「转场」。</p>
          <div className="seam-grid">
            <label>叙事意图
              <select
                value={seamDraft.intent}
                onChange={(e) => setSeamDraft((current) => ({ ...current, intent: e.target.value as SeamIntent | '' }))}
              >
                <option value="">未声明</option>
                {SEAM_INTENT_ORDER.map((intent) => (
                  <option key={intent} value={intent}>{SEAM_INTENT_LABELS[intent]}（{intent}）</option>
                ))}
              </select>
            </label>
            <label>转场预设 presetId
              <div className="preset-input-row">
                <input
                  list="seam-preset-list"
                  value={seamDraft.presetId}
                  placeholder="trn-* 预设 id 或留空"
                  spellCheck={false}
                  onChange={(e) => setSeamDraft((current) => ({ ...current, presetId: e.target.value }))}
                />
                <PresetPicker label="转场" categories={['transition']} presets={presets} onPick={pickSeamPreset} />
              </div>
              <datalist id="seam-preset-list">
                {transitionPresets.map((preset) => (
                  <option key={preset.id} value={preset.id}>{`${preset.name}｜${truncate(preset.intent, 24)}`}</option>
                ))}
              </datalist>
            </label>
            <label>重叠帧 overlapFrames
              <input
                type="number"
                min={0}
                max={90}
                step={1}
                value={seamDraft.overlapFrames}
                placeholder="0-90"
                onChange={(e) => setSeamDraft((current) => ({ ...current, overlapFrames: e.target.value }))}
              />
            </label>
          </div>
          {seamPresetMatched && <PresetHint key={seamPresetMatched.id} preset={seamPresetMatched} />}
          <p className="seam-help">矢量守恒：本镜退场与下一镜入场默认同向（角度差≤30°）；仅转折/爆点允许对撞（150-180°）。角度语义：0=向右 90=向上 180=向左 270=向下。</p>
          <VectorRow label="退场矢量" hint="本镜 exitVector，接下一镜" value={exitVec} onChange={setExitVec} />
          <VectorRow label="入场矢量" hint="本镜 entranceVector，接上一镜" value={entranceVec} onChange={setEntranceVec} />
          <div className="seam-sub">
            <div className="seam-sub-head">
              <span className="seam-sub-title">跨镜存活元素 carryOver<small>元素名必须同时出现在前后两镜画面提示词</small></span>
              <Button icon={<Plus size={14} />} onClick={addCarryRow}>加一行</Button>
            </div>
            {seamDraft.carryOver.length === 0 && <p className="seam-empty-hint">未设置跨镜元素。</p>}
            {seamDraft.carryOver.map((row, index) => (
              <div key={index} className="carry-row">
                <input
                  aria-label={`跨镜元素 ${index + 1} 名称`}
                  value={row.element}
                  placeholder="元素名（如：红细胞）"
                  spellCheck={false}
                  onChange={(e) => updateCarryRow(index, { element: e.target.value })}
                />
                <select
                  aria-label={`跨镜元素 ${index + 1} 前镜角色`}
                  value={row.fromRole}
                  onChange={(e) => updateCarryRow(index, { fromRole: e.target.value as SeamCarryOver['fromRole'] })}
                >
                  {CARRY_ROLE_ORDER.map((role) => <option key={role} value={role}>{CARRY_ROLE_LABELS[role]}</option>)}
                </select>
                <span className="carry-arrow">→</span>
                <select
                  aria-label={`跨镜元素 ${index + 1} 后镜角色`}
                  value={row.toRole}
                  onChange={(e) => updateCarryRow(index, { toRole: e.target.value as SeamCarryOver['toRole'] })}
                >
                  {CARRY_ROLE_ORDER.map((role) => <option key={role} value={role}>{CARRY_ROLE_LABELS[role]}</option>)}
                </select>
                <select
                  aria-label={`跨镜元素 ${index + 1} 形变方式`}
                  value={row.transform}
                  onChange={(e) => updateCarryRow(index, { transform: e.target.value as SeamCarryOver['transform'] })}
                >
                  {CARRY_TRANSFORM_ORDER.map((item) => <option key={item} value={item}>{CARRY_TRANSFORM_LABELS[item]}</option>)}
                </select>
                <button
                  className="icon-button small danger"
                  title="删除该行"
                  aria-label={`删除跨镜元素 ${index + 1}`}
                  onClick={() => removeCarryRow(index)}
                ><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
          <div className="seam-grid">
            <label>声桥
              <select
                value={seamDraft.audioType}
                onChange={(e) => setSeamDraft((current) => ({ ...current, audioType: e.target.value as AudioBridge['type'] }))}
              >
                {AUDIO_BRIDGE_ORDER.map((type) => <option key={type} value={type}>{AUDIO_BRIDGE_LABELS[type]}</option>)}
              </select>
            </label>
            <label>声桥错位 offsetMs
              <input
                type="number"
                min={0}
                max={2000}
                step={50}
                value={seamDraft.audioOffsetMs}
                placeholder="0-2000"
                disabled={seamDraft.audioType === 'none'}
                onChange={(e) => setSeamDraft((current) => ({ ...current, audioOffsetMs: e.target.value }))}
              />
            </label>
            <label>遮罩形状 maskShape
              <select
                value={seamDraft.maskShape}
                onChange={(e) => setSeamDraft((current) => ({ ...current, maskShape: e.target.value as SeamSpec['maskShape'] }))}
              >
                {MASK_SHAPE_ORDER.map((shape) => <option key={shape} value={shape}>{MASK_SHAPE_LABELS[shape]}</option>)}
              </select>
            </label>
          </div>
          <div className="seam-grid">
            <label>缩放目标 zoomTarget
              <input
                value={seamDraft.zoomTarget}
                placeholder="前镜画面里的窗 / 屏 / 圆框"
                spellCheck={false}
                onChange={(e) => setSeamDraft((current) => ({ ...current, zoomTarget: e.target.value }))}
              />
            </label>
            <label>接缝音效 sfx
              <input
                value={seamDraft.sfx}
                placeholder="如：重音 whoosh（对撞矢量必配）"
                spellCheck={false}
                onChange={(e) => setSeamDraft((current) => ({ ...current, sfx: e.target.value }))}
              />
            </label>
            <label>接缝备注
              <input
                value={seamDraft.note}
                placeholder="给渲染器 / 剪辑的说明"
                onChange={(e) => setSeamDraft((current) => ({ ...current, note: e.target.value }))}
              />
            </label>
          </div>
          {shotId && (
            <div className="seam-sub">
              <div className="seam-sub-head">
                <span className="seam-sub-title">AI 过渡视频<small>前镜末帧 + 后镜首帧 → 图生视频补间（可灵/即梦/Runway，需配置服务商 Key）</small></span>
                <Button
                  disabled={seamVideoBusy}
                  onClick={async () => {
                    const projectId = projectIdFromPath()
                    if (!projectId) return
                    setSeamVideoBusy(true)
                    setSeamVideoNote('')
                    try {
                      const response = await fetch(`/api/projects/${projectId}/tasks`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ seamVideo: { fromShotId: shotId } }),
                      })
                      const body = (await response.json().catch(() => ({}))) as { error?: { message?: string } }
                      if (!response.ok) throw new Error(body.error?.message || `创建失败 (${response.status})`)
                      setSeamVideoNote('AI 过渡任务已入队：完成后出现在本镜素材版本里（不顶掉正片素材），装配时按接缝时长变速压缩。')
                      onSeamVideoQueued?.()
                    } catch (caught) {
                      setSeamVideoNote(caught instanceof Error ? caught.message : '创建失败')
                    } finally {
                      setSeamVideoBusy(false)
                    }
                  }}
                >
                  {seamVideoBusy ? '入队中…' : '生成 AI 过渡'}
                </Button>
              </div>
              {seamVideoNote && <p className="seam-empty-hint">{seamVideoNote}</p>}
            </div>
          )}
        </section>

        <section className="seam-section">
          <h3>声音（音效与 BGM）</h3>
          <p className="seam-section-lead">音效事件默认由运动预设自动映射（见工具栏「音效提示单」）；此处为人工覆盖与补充，全部留空则不写入数据。</p>
          <div className="seam-sub">
            <div className="seam-sub-head">
              <span className="seam-sub-title">音效事件 sfx<small>空行保存时自动丢弃</small></span>
              <Button icon={<Plus size={14} />} onClick={addSfxRow}>添加音效</Button>
            </div>
            {sfxRows.length === 0 && <p className="seam-empty-hint">未设置人工音效。</p>}
            {sfxRows.length > 0 && (
              <div className="sfx-head" aria-hidden="true">
                <span>事件</span><span>类型</span><span>时间点 ms</span><span>增益 dB</span><span>备注</span><span />
              </div>
            )}
            {sfxRows.map((row, index) => (
              <div key={index} className="sfx-row">
                <input
                  aria-label={`音效 ${index + 1} 事件`}
                  value={row.event}
                  placeholder="如：数字定格 / 白帧峰值"
                  spellCheck={false}
                  onChange={(e) => updateSfxRow(index, { event: e.target.value })}
                />
                <select
                  aria-label={`音效 ${index + 1} 类型`}
                  value={row.type}
                  onChange={(e) => updateSfxRow(index, { type: e.target.value as SfxCue['type'] })}
                >
                  {SFX_TYPE_ORDER.map((type) => <option key={type} value={type}>{SFX_TYPE_LABELS[type]}</option>)}
                </select>
                <input
                  aria-label={`音效 ${index + 1} 时间点（毫秒）`}
                  type="number"
                  min={0}
                  step={50}
                  value={row.atMs}
                  placeholder="—"
                  onChange={(e) => updateSfxRow(index, { atMs: e.target.value })}
                />
                <input
                  aria-label={`音效 ${index + 1} 增益（dB）`}
                  type="number"
                  min={-40}
                  max={0}
                  step={1}
                  value={row.gainDb}
                  placeholder="-16"
                  onChange={(e) => updateSfxRow(index, { gainDb: e.target.value })}
                />
                <input
                  aria-label={`音效 ${index + 1} 备注`}
                  value={row.note}
                  placeholder="备注"
                  onChange={(e) => updateSfxRow(index, { note: e.target.value })}
                />
                <button
                  className="icon-button small danger"
                  title="删除音效"
                  aria-label={`删除音效 ${index + 1}`}
                  onClick={() => removeSfxRow(index)}
                ><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
          <div className="shot-motion-field">
            <label htmlFor="shot-sound-bgm">BGM 备注<small>整镜配乐意图，L0 不做混音</small></label>
            <textarea
              id="shot-sound-bgm"
              value={bgmNote}
              onChange={(e) => setBgmNote(e.target.value)}
              rows={2}
              placeholder="如：低强度氛围垫乐，读到结论时收掉"
            />
          </div>
          <div className="shot-motion-field">
            <label htmlFor="project-bgm-file">项目 BGM<small>整片循环铺底，旁白区间自动压低（默认 -12dB），成片渲染时混入</small></label>
            {projectBgm ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13 }}>♪ {projectBgm.fileName}（duck {projectBgm.duckDb}dB）</span>
                <audio controls preload="none" src={`/api/projects/${projectIdFromPath() ?? ''}/bgm`} style={{ height: 28, maxWidth: 220 }} />
                <Button onClick={removeBgm} disabled={bgmBusy}>{bgmBusy ? '处理中…' : '移除 BGM'}</Button>
              </div>
            ) : (
              <input
                id="project-bgm-file"
                type="file"
                accept="audio/mpeg,audio/mp3,audio/wav,audio/x-wav,audio/mp4,audio/aac,audio/ogg,audio/flac"
                disabled={bgmBusy}
                aria-label="上传项目 BGM 音频"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) void uploadBgm(file)
                  e.target.value = ''
                }}
              />
            )}
            {bgmError && <span style={{ color: '#e5534b', fontSize: 12 }}>{bgmError}</span>}
          </div>
        </section>

        <footer className="dialog-actions">
          <Button onClick={onClose}>取消</Button>
          <Button variant="primary" icon={<Save size={16} />} onClick={save}>保存运动设计</Button>
        </footer>
      </div>
    </Dialog>
  )
}
