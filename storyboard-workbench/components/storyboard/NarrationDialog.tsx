'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { Mic, Plus, RefreshCcw, Save, Sparkles, TimerReset, Trash2, Upload } from 'lucide-react'
import type { BeatEvent, MotionPreset, NarrationWord, Project, Shot, ShotNarration } from '@/lib/contracts'
import { api, assetUrl } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { BeatPreview } from '@/components/storyboard/BeatPreview'
import '@/app/styles/narration-beats.css'

export const BEAT_ACTION_ORDER: BeatEvent['action'][] = ['enter', 'emphasize', 'exit', 'camera', 'swap', 'count', 'draw']

export const BEAT_ACTION_LABELS: Record<BeatEvent['action'], string> = {
  enter: '入场',
  emphasize: '强调',
  exit: '退场',
  camera: '镜头',
  swap: '换件',
  count: '计数',
  draw: '描画',
}

const ALIGNED_BY_LABELS: Record<ShotNarration['alignedBy'], string> = {
  api: '词级对齐',
  estimate: '估算对齐',
  manual: '手动对齐',
  '': '未对齐',
}

/** 节拍可引用的运动预设命名空间（转场 trn- 属接缝，不在节拍范围） */
const BEAT_PRESET_PREFIXES = ['ent-', 'emp-', 'ext-', 'cam-', 'dat-', 'txt-']

/** 视觉事件相对锚词的默认提前量（anticipation lead） */
const ANCHOR_LEAD_MS = 120

/** 点词插拍菜单提供的动作（轻量四项） */
const WORD_MENU_ACTIONS: BeatEvent['action'][] = ['enter', 'emphasize', 'exit', 'count']

/** 词间停顿超过该值视为呼吸带 / 近似句边界（调研报告：>400ms 即停顿信号） */
const PAUSE_GAP_MS = 400

/** 两类事件时机合理区间（相对最近词起点，负=提前）：enter 预载提前 200–500ms；撞拍类 0～130ms 宁早勿晚 */
const ENTER_LEAD_RANGE = { min: -500, max: -200 } as const
const IMPACT_LEAD_RANGE = { min: -130, max: 0 } as const

/** 撞拍类动作：动作峰值必须落在重拍词上（exit/camera 属状态终止/短语级，不做区间判定） */
const IMPACT_ACTIONS: ReadonlySet<BeatEvent['action']> = new Set(['emphasize', 'count', 'swap', 'draw'])

/** 主事件动作：「一句一焦点」的计数对象（emphasize/camera/exit 记从属） */
const MAIN_BEAT_ACTIONS: ReadonlySet<BeatEvent['action']> = new Set(['enter', 'swap', 'count', 'draw'])

const clamp = (value: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, value))

const parseNumber = (raw: string): number | undefined => {
  const text = raw.trim()
  if (!text) return undefined
  const value = Number(text)
  return Number.isFinite(value) ? value : undefined
}

const formatSec = (ms: number) => (ms / 1000).toFixed(1)

/** 台词改动后对齐即失效（textSnapshot 是对齐时的台词快照） */
export function isNarrationStale(narration: ShotNarration | undefined, scriptText: string): boolean {
  if (!narration || !narration.assetId || !narration.alignedBy) return false
  return narration.textSnapshot.trim() !== scriptText.trim()
}

type BeatRowDraft = {
  key: string
  atMs: string
  action: BeatEvent['action']
  target: string
  presetId: string
  anchor: string
  note: string
}

const newRowKey = () => `beat_${crypto.randomUUID().replaceAll('-', '').slice(0, 10)}`

const toBeatRowDraft = (beat: BeatEvent): BeatRowDraft => ({
  key: newRowKey(),
  atMs: String(beat.atMs),
  action: beat.action,
  target: beat.target,
  presetId: beat.presetId,
  anchor: beat.anchor,
  note: beat.note,
})

const rowTime = (row: BeatRowDraft) => parseNumber(row.atMs) ?? Number.POSITIVE_INFINITY

/** 稳定排序：时间相同或未填时保持原有相对顺序（未填时间的行沉底，方便继续编辑） */
const sortRows = (list: BeatRowDraft[]) =>
  list
    .map((row, index) => ({ row, index }))
    .sort((a, b) => rowTime(a.row) - rowTime(b.row) || a.index - b.index)
    .map(({ row }) => row)

const rowHasContent = (row: BeatRowDraft) =>
  Boolean(row.atMs.trim() || row.target.trim() || row.presetId.trim() || row.anchor.trim() || row.note.trim())

/** 用词间 >400ms 停顿近似切句：返回每句时间窗 [from, to)，边界取停顿中点（事件常提前于词起点，取中点防误归句） */
function splitSentenceWindows(words: NarrationWord[]): { from: number; to: number }[] {
  if (words.length === 0) return []
  const windows: { from: number; to: number }[] = []
  let from = Number.NEGATIVE_INFINITY
  for (let i = 1; i < words.length; i += 1) {
    const gap = words[i].startMs - words[i - 1].endMs
    if (gap > PAUSE_GAP_MS) {
      const boundary = words[i - 1].endMs + gap / 2
      windows.push({ from, to: boundary })
      from = boundary
    }
  }
  windows.push({ from, to: Number.POSITIVE_INFINITY })
  return windows
}

type BeatTimingHint = { text: string; warn: boolean; title: string }

/** 两类事件时机提示：相对最近词起点的偏移（负=提前）。enter 预载 −500~−200ms 合理；撞拍类 −130~0ms 合理，宁早勿晚 */
function beatTimingHint(atMs: number, action: BeatEvent['action'], words: NarrationWord[]): BeatTimingHint | null {
  if (words.length === 0) return null
  let nearestStart = words[0].startMs
  for (const word of words) {
    if (Math.abs(atMs - word.startMs) < Math.abs(atMs - nearestStart)) nearestStart = word.startMs
  }
  const offset = Math.round(atMs - nearestStart)
  const signed = offset > 0 ? `+${offset}ms` : `${offset}ms`
  if (action === 'enter') {
    // atMs=0 视为首帧在场（开场无法再提前），不算预载不足
    const warn = atMs !== 0 && (offset < ENTER_LEAD_RANGE.min || offset > ENTER_LEAD_RANGE.max)
    return {
      text: `${signed} 预载`,
      warn,
      title: `相对最近词起点 ${signed}；enter 预载合理区间 ${ENTER_LEAD_RANGE.min}~${ENTER_LEAD_RANGE.max}ms（提前出现让视线就位）`,
    }
  }
  if (IMPACT_ACTIONS.has(action)) {
    const warn = offset < IMPACT_LEAD_RANGE.min || offset > IMPACT_LEAD_RANGE.max
    return {
      text: offset > 0 ? `${signed} 撞拍后` : `${signed} 撞拍`,
      warn,
      title: `相对最近词起点 ${signed}；撞拍类合理区间 ${IMPACT_LEAD_RANGE.min}~0ms（动作峰值压重拍词，宁早勿晚）`,
    }
  }
  return { text: `${signed} 距词首`, warn: false, title: `相对最近词起点 ${signed}（exit/camera 属状态终止/短语级，不做区间判定）` }
}

/** 简版本地 lint（不 import lib/library/beat-rules.ts，避免耦合并行代理的文件） */
function lintBeatRows(rows: BeatRowDraft[], words: NarrationWord[], durationMs: number, tailMs: number): string[] {
  const active = rows
    .map((row) => ({ at: parseNumber(row.atMs), action: row.action, target: row.target.trim() }))
    .filter((item): item is { at: number; action: BeatEvent['action']; target: string } => item.at !== undefined)
  if (active.length === 0) return []
  const warnings: string[] = []
  for (let i = 1; i < active.length; i += 1) {
    if (active[i].at < active[i - 1].at) {
      warnings.push('节拍时间乱序：时间输入框失焦后自动重排，保存时也会按时间排序')
      break
    }
  }
  const sorted = [...active].sort((a, b) => a.at - b.at)
  const times = sorted.map((item) => item.at)
  if (durationMs > 0) {
    const limit = Math.round(durationMs + tailMs)
    const outOfRange = times.filter((at) => at > limit).length
    if (outOfRange > 0) warnings.push(`${outOfRange} 个节拍越界：超出音频结尾 ${limit}ms（时长 + 尾部余量）`)
  }
  if (times[0] > 800) warnings.push(`首拍 ${Math.round(times[0])}ms 晚于 800ms，开场画面会冷启动`)
  for (let i = 0; i < times.length; i += 1) {
    const count = times.filter((at) => at >= times[i] && at < times[i] + 1000).length
    if (count > 2) {
      warnings.push(`${Math.round(times[i])}ms 起 1 秒内有 ${count} 个事件，密度超过 2 个/秒`)
      break
    }
  }
  // 同 target 重触发 <600ms：碎嘴效应（同一目标只报第一处）
  const lastAtByTarget = new Map<string, number>()
  const chattered = new Set<string>()
  for (const item of sorted) {
    if (!item.target) continue
    const prev = lastAtByTarget.get(item.target)
    if (prev !== undefined && !chattered.has(item.target) && item.at - prev < 600) {
      warnings.push(`「${item.target}」两次事件间隔 ${Math.round(item.at - prev)}ms 小于 600ms：同目标重触发过密（碎嘴效应），合并或删一拍`)
      chattered.add(item.target)
    }
    lastAtByTarget.set(item.target, item.at)
  }
  // 尾拍静默：音频结束前 500ms 内禁新 enter
  if (durationMs > 0) {
    const tailStart = Math.round(durationMs - 500)
    const tailEnters = sorted.filter((item) => item.action === 'enter' && item.at >= tailStart).length
    if (tailEnters > 0) warnings.push(`尾部 500ms（音频结束前）内有 ${tailEnters} 个新 enter：尾拍留给收势 settle，不再引入新元素`)
  }
  // 一句一焦点：词间 >400ms 停顿近似切句，每句主事件（enter/swap/count/draw）>1 即告警（只报第一句）
  if (words.length > 0) {
    const sentences = splitSentenceWindows(words)
    for (let s = 0; s < sentences.length; s += 1) {
      const mains = sorted.filter(
        (item) => MAIN_BEAT_ACTIONS.has(item.action) && item.at >= sentences[s].from && item.at < sentences[s].to,
      ).length
      if (mains > 1) {
        warnings.push(`第 ${s + 1} 句（按 >400ms 停顿近似切句）内有 ${mains} 个主事件：一句一焦点，1 主事件 + ≤2 从属`)
        break
      }
    }
  }
  return warnings
}

type Props = {
  open: boolean
  projectId: string
  shot: Shot
  shotLabel: string
  onClose: () => void
  onSave: (narration: ShotNarration | undefined, beats: BeatEvent[] | undefined) => void
  /** 上传/对齐/同步/生成节拍等接口返回整个 Project，交给外层刷新 */
  onProject: (project: Project) => void
  onToast: (message: string) => void
  /** TTS 任务入队后把本镜 taskStatus 置为 pending（乐观反馈，最终以任务轮询为准） */
  onQueued: () => void
}

export function NarrationDialog({ open, projectId, shot, shotLabel, onClose, onSave, onProject, onToast, onQueued }: Props) {
  const narration = shot.narration
  const words: NarrationWord[] = narration?.words ?? []
  const taskBusy = shot.taskStatus === 'pending' || shot.taskStatus === 'running'
  const stale = isNarrationStale(narration, shot.scriptText)

  const [presets, setPresets] = useState<MotionPreset[]>([])
  // 挂载时初始化草稿；后台项目刷新不会打断正在编辑的内容（父组件按镜头 key 重挂载）
  const [voice, setVoice] = useState(() => narration?.voice ?? '')
  const [tailMs, setTailMs] = useState(() => String(narration?.tailMs ?? 400))
  const [rows, setRows] = useState<BeatRowDraft[]>(() => sortRows((shot.beats ?? []).map(toBeatRowDraft)))
  const [busy, setBusy] = useState<'' | 'generate' | 'upload' | 'align' | 'sync' | 'beats'>('')
  const [positionMs, setPositionMs] = useState(-1)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [selectedRowKey, setSelectedRowKey] = useState('')
  const [wordMenu, setWordMenu] = useState<{ wordIndex: number; x: number; y: number } | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rowRefs = useRef(new Map<string, HTMLDivElement>())
  const longPressTimer = useRef<number | null>(null)

  useEffect(() => () => {
    if (longPressTimer.current !== null) window.clearTimeout(longPressTimer.current)
  }, [])

  useEffect(() => {
    api.getMotionLibrary()
      .then(({ presets: list }) => setPresets(list))
      .catch(() => setPresets([]))
    // 音色默认取 settings.speech.voice（用户已输入或镜头已有音色时不覆盖）
    api.getSettings()
      .then((settings) => setVoice((current) => current || settings.speech.voice))
      .catch(() => {})
  }, [])

  const beatPresets = useMemo(
    () => presets.filter((preset) => BEAT_PRESET_PREFIXES.some((prefix) => preset.id.startsWith(prefix))),
    [presets],
  )

  const activeWordIndex = useMemo(() => {
    if (positionMs < 0) return -1
    return words.findIndex((word) => positionMs >= word.startMs && positionMs < Math.max(word.endMs, word.startMs + 1))
  }, [words, positionMs])

  const lintWarnings = useMemo(
    () => lintBeatRows(rows.filter(rowHasContent), words, narration?.durationMs ?? 0, parseNumber(tailMs) ?? narration?.tailMs ?? 400),
    [rows, words, narration?.durationMs, narration?.tailMs, tailMs],
  )

  /** 时间轴总长 = 配音时长 + 尾部余量（无配音不画时间轴） */
  const timelineTotalMs = useMemo(() => {
    const duration = narration?.durationMs ?? 0
    if (duration <= 0) return 0
    return duration + Math.round(clamp(parseNumber(tailMs) ?? narration?.tailMs ?? 400, 0, 5000))
  }, [narration?.durationMs, narration?.tailMs, tailMs])

  /** 词间 >400ms 的停顿区（呼吸带） */
  const breathBands = useMemo(() => {
    const bands: { from: number; to: number }[] = []
    for (let i = 1; i < words.length; i += 1) {
      const gap = words[i].startMs - words[i - 1].endMs
      if (gap > PAUSE_GAP_MS) bands.push({ from: words[i - 1].endMs, to: words[i].startMs })
    }
    return bands
  }, [words])

  /** 密度警示区：任意 1s 窗口 >2 事件的时间段（重叠段合并） */
  const densityZones = useMemo(() => {
    const times = rows
      .map((row) => parseNumber(row.atMs))
      .filter((value): value is number => value !== undefined)
      .sort((a, b) => a - b)
    const zones: { from: number; to: number }[] = []
    for (let i = 0; i < times.length; i += 1) {
      const count = times.filter((at) => at >= times[i] && at < times[i] + 1000).length
      if (count <= 2) continue
      const last = zones[zones.length - 1]
      if (last && times[i] <= last.to) last.to = times[i] + 1000
      else zones.push({ from: times[i], to: times[i] + 1000 })
    }
    return zones
  }, [rows])

  const failMessage = (error: unknown, prefix: string) =>
    error instanceof Error ? `${prefix}：${error.message}` : prefix

  const runGenerate = async () => {
    setBusy('generate')
    try {
      const trimmed = voice.trim()
      await api.generateNarration(projectId, shot.id, trimmed ? { voice: trimmed } : undefined)
      onQueued()
      onToast('配音任务已入队，完成后自动刷新')
    } catch (error) {
      onToast(failMessage(error, '配音任务创建失败'))
    } finally {
      setBusy('')
    }
  }

  const runUpload = async (file: File) => {
    setBusy('upload')
    try {
      onProject(await api.uploadNarration(projectId, shot.id, file))
      onToast('音频已上传并完成对齐')
    } catch (error) {
      onToast(failMessage(error, '上传音频失败'))
    } finally {
      setBusy('')
    }
  }

  const onUploadFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) void runUpload(file)
  }

  const runAlign = async () => {
    setBusy('align')
    try {
      onProject(await api.alignNarration(projectId, shot.id))
      onToast('已重新对齐词级时间戳')
    } catch (error) {
      onToast(failMessage(error, '重新对齐失败'))
    } finally {
      setBusy('')
    }
  }

  const runSyncDuration = async () => {
    setBusy('sync')
    try {
      const updated = await api.syncNarrationDurations(projectId, [shot.id])
      onProject(updated)
      const next = updated.shots.find((item) => item.id === shot.id)
      onToast(next ? `镜头时长已同步为 ${next.durationSec}s` : '镜头时长已同步')
    } catch (error) {
      onToast(failMessage(error, '同步镜头时长失败'))
    } finally {
      setBusy('')
    }
  }

  const runGenerateBeats = async () => {
    setBusy('beats')
    try {
      const updated = await api.generateBeats(projectId, shot.id)
      onProject(updated)
      const nextBeats = updated.shots.find((item) => item.id === shot.id)?.beats ?? []
      setRows(sortRows(nextBeats.map(toBeatRowDraft)))
      onToast(`已生成 ${nextBeats.length} 个节拍`)
    } catch (error) {
      onToast(failMessage(error, 'AI 生成节拍失败'))
    } finally {
      setBusy('')
    }
  }

  const seekToWord = (word: NarrationWord) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = word.startMs / 1000
    setPositionMs(word.startMs)
    const played = audio.play() as Promise<void> | undefined
    played?.catch(() => {})
  }

  /** 点击时间轴标记：选中表格对应行并滚动到可见（jsdom 无 scrollIntoView，需守卫） */
  const selectBeatRow = (key: string) => {
    setSelectedRowKey(key)
    const element = rowRefs.current.get(key)
    if (element && typeof element.scrollIntoView === 'function') element.scrollIntoView({ block: 'nearest' })
  }

  const openWordMenu = (wordIndex: number, x: number, y: number) => setWordMenu({ wordIndex, x, y })

  const startWordLongPress = (wordIndex: number, x: number, y: number) => {
    cancelWordLongPress()
    longPressTimer.current = window.setTimeout(() => openWordMenu(wordIndex, x, y), 500)
  }

  const cancelWordLongPress = () => {
    if (longPressTimer.current !== null) {
      window.clearTimeout(longPressTimer.current)
      longPressTimer.current = null
    }
  }

  /** 点词插拍：按词 startMs 新增一行；target 默认 'main'（可改），anchor 记该词 */
  const insertBeatAtWord = (action: BeatEvent['action']) => {
    const word = wordMenu ? words[wordMenu.wordIndex] : undefined
    setWordMenu(null)
    if (!word) return
    const key = newRowKey()
    setRows((current) =>
      sortRows([...current, { key, atMs: String(Math.round(word.startMs)), action, target: 'main', presetId: '', anchor: word.text, note: '' }]),
    )
    setSelectedRowKey(key)
  }

  const addRow = () =>
    setRows((current) => [...current, { key: newRowKey(), atMs: '', action: 'enter', target: '', presetId: '', anchor: '', note: '' }])
  const updateRow = (key: string, patch: Partial<BeatRowDraft>) =>
    setRows((current) => current.map((row) => (row.key === key ? { ...row, ...patch } : row)))
  const removeRow = (key: string) => setRows((current) => current.filter((row) => row.key !== key))
  const commitSort = () => setRows((current) => sortRows(current))

  const pickAnchor = (key: string, raw: string) => {
    if (raw === '') {
      updateRow(key, { anchor: '' })
      return
    }
    const index = Number(raw)
    const word = words[index]
    if (!word) return
    // 选中锚定词：atMs 自动设为词起点 - 120ms（anticipation lead）
    setRows((current) =>
      sortRows(current.map((row) =>
        row.key === key ? { ...row, anchor: word.text, atMs: String(Math.max(0, Math.round(word.startMs - ANCHOR_LEAD_MS))) } : row,
      )),
    )
  }

  const anchorSelectValue = (row: BeatRowDraft) => {
    if (!row.anchor) return ''
    const index = words.findIndex((word) => word.text === row.anchor)
    return index === -1 ? '__missing' : String(index)
  }

  const buildNarration = (): ShotNarration | undefined => {
    const parsedTail = parseNumber(tailMs)
    const nextTail = parsedTail === undefined ? narration?.tailMs ?? 400 : Math.round(clamp(parsedTail, 0, 5000))
    if (!narration) {
      // 尚无配音且余量保持默认值：不写入数据
      if (nextTail === 400) return undefined
      return { assetId: '', source: 'none', voice: '', model: '', durationMs: 0, tailMs: nextTail, words: [], alignedBy: '', textSnapshot: '' }
    }
    return { ...narration, tailMs: nextTail }
  }

  const buildBeats = (): BeatEvent[] | undefined => {
    const events: BeatEvent[] = []
    for (const row of rows) {
      const target = row.target.trim()
      // 目标元素为空的行视为未完成，保存时丢弃
      if (!target) continue
      events.push({
        atMs: Math.max(0, Math.round(parseNumber(row.atMs) ?? 0)),
        action: row.action,
        target,
        presetId: row.presetId.trim(),
        anchor: row.anchor.trim(),
        note: row.note.trim(),
      })
    }
    events.sort((a, b) => a.atMs - b.atMs)
    return events.length > 0 ? events : undefined
  }

  // 预览器输入与保存口径一致（无目标行丢弃、按时间排序）；buildBeats 只读 rows，deps 完整
  const previewBeats = useMemo(() => buildBeats() ?? [], [rows]) // eslint-disable-line react-hooks/exhaustive-deps

  const save = () => {
    onSave(buildNarration(), buildBeats())
    onClose()
  }

  return (
    <Dialog open={open} title={`配音与节拍 · ${shotLabel}`} onClose={onClose} wide>
      <div className="narration-form">
        <section className="narration-section">
          <h3>配音</h3>
          <p className="narration-section-lead">主时间轴 = 配音音频；镜头时长 = 配音时长 + 尾部余量。生成或上传后自动词级对齐，失败时回退估算。</p>
          <div className="narration-status" role="status">
            {narration?.assetId ? (
              <>
                <strong>已生成</strong>
                <span>时长 {formatSec(narration.durationMs)} 秒</span>
                <span>·</span>
                <span>{ALIGNED_BY_LABELS[narration.alignedBy]}{words.length > 0 ? `（${words.length} 词）` : ''}</span>
                <span>·</span>
                <span>{narration.source === 'tts' ? `TTS${narration.voice ? ` · ${narration.voice}` : ''}` : narration.source === 'upload' ? '本地上传' : '未知来源'}</span>
              </>
            ) : taskBusy ? (
              <span className="narration-status-pending">配音任务生成中，完成后自动刷新……</span>
            ) : (
              <span>尚无配音：可 AI 生成 TTS，或上传录音。</span>
            )}
          </div>
          {stale && <p className="narration-stale">对齐已过期：台词在对齐后被修改，词级时间戳可能不准，请点「重新对齐」。</p>}
          <div className="narration-actions">
            <label className="narration-voice">音色 voice
              <input
                value={voice}
                placeholder="如 alloy（默认取设置页语音服务音色）"
                spellCheck={false}
                disabled={busy !== ''}
                onChange={(e) => setVoice(e.target.value)}
              />
            </label>
            <Button
              icon={<Mic size={15} />}
              disabled={busy !== '' || taskBusy}
              title={taskBusy ? '本镜已有任务在执行' : '创建 TTS 后台任务，完成后自动写回配音'}
              onClick={() => void runGenerate()}
            >
              {busy === 'generate' ? '入队中…' : 'AI 生成配音'}
            </Button>
            <label className={`button button-secondary narration-upload ${busy !== '' ? 'narration-upload-disabled' : ''}`}>
              <Upload size={15} />
              <span>{busy === 'upload' ? '上传中…' : '上传音频'}</span>
              <input type="file" accept="audio/*" disabled={busy !== ''} onChange={onUploadFile} />
            </label>
            <Button
              icon={<RefreshCcw size={15} />}
              disabled={busy !== '' || !narration?.assetId}
              title="对已有音频重新转写对齐（API 失败回退估算）"
              onClick={() => void runAlign()}
            >
              {busy === 'align' ? '对齐中…' : '重新对齐'}
            </Button>
            <Button
              icon={<TimerReset size={15} />}
              disabled={busy !== '' || !narration?.assetId}
              title="把配音时长 + 尾部余量写入镜头时长"
              onClick={() => void runSyncDuration()}
            >
              {busy === 'sync' ? '同步中…' : '同步镜头时长'}
            </Button>
          </div>
          {narration?.assetId && (
            <audio
              key={narration.assetId}
              ref={audioRef}
              className="narration-player"
              controls
              preload="metadata"
              src={assetUrl(projectId, narration.assetId)}
              onTimeUpdate={(e) => setPositionMs(Math.round(e.currentTarget.currentTime * 1000))}
              onPlay={() => setAudioPlaying(true)}
              onPause={() => setAudioPlaying(false)}
              onEnded={() => setPositionMs(-1)}
            />
          )}
          <label className="narration-tail">尾部余量 tailMs
            <input
              type="number"
              min={0}
              max={5000}
              step={50}
              value={tailMs}
              placeholder="400"
              aria-label="尾部余量 tailMs"
              onChange={(e) => setTailMs(e.target.value)}
            />
            <small>配音结束后画面停留的毫秒数（接缝 handle 可消耗），默认 400。</small>
          </label>
        </section>

        <section className="narration-section">
          <h3>词条时间轴</h3>
          {words.length === 0 ? (
            <p className="narration-empty-hint">先生成/上传配音并对齐，词条会显示在这里。</p>
          ) : (
            <div className="word-chip-flow">
              {words.map((word, index) => (
                <button
                  key={`${index}-${word.startMs}`}
                  type="button"
                  className={`word-chip ${index === activeWordIndex ? 'word-chip-active' : ''}`}
                  title={`${formatSec(word.startMs)}s - ${formatSec(word.endMs)}s，点击播放；右键/长按插拍`}
                  aria-label={`播放词条 ${word.text}`}
                  onClick={() => seekToWord(word)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    openWordMenu(index, e.clientX, e.clientY)
                  }}
                  onTouchStart={(e) => {
                    const touch = e.touches[0]
                    if (touch) startWordLongPress(index, touch.clientX, touch.clientY)
                  }}
                  onTouchEnd={cancelWordLongPress}
                  onTouchMove={cancelWordLongPress}
                >
                  {word.text}
                  <small>{formatSec(word.startMs)}s</small>
                </button>
              ))}
            </div>
          )}
          {wordMenu && words[wordMenu.wordIndex] && (
            <>
              <div
                className="word-beat-menu-backdrop"
                onClick={() => setWordMenu(null)}
                onContextMenu={(e) => {
                  e.preventDefault()
                  setWordMenu(null)
                }}
              />
              <div
                className="word-beat-menu"
                role="menu"
                aria-label={`在「${words[wordMenu.wordIndex].text}」处插拍`}
                style={{ left: wordMenu.x, top: wordMenu.y }}
              >
                <span className="word-beat-menu-title">
                  {words[wordMenu.wordIndex].text} · {formatSec(words[wordMenu.wordIndex].startMs)}s 插拍
                </span>
                {WORD_MENU_ACTIONS.map((action) => (
                  <button key={action} type="button" role="menuitem" onClick={() => insertBeatAtWord(action)}>
                    <i className={`beat-dot beat-dot-${action}`} aria-hidden="true" />
                    {BEAT_ACTION_LABELS[action]}
                  </button>
                ))}
              </div>
            </>
          )}
        </section>

        {timelineTotalMs > 0 && (
          <section className="narration-section">
            <h3>节拍时间轴</h3>
            <div className="beat-timeline" role="group" aria-label="节拍时间轴">
              <div className="beat-timeline-track">
                {breathBands.map((band) => (
                  <div
                    key={`breath-${band.from}`}
                    className="beat-timeline-breath"
                    title={`呼吸带：${Math.round(band.from)}–${Math.round(band.to)}ms 停顿（>400ms），不宜排新事件`}
                    style={{
                      left: `${clamp((band.from / timelineTotalMs) * 100, 0, 100)}%`,
                      width: `${clamp(((band.to - band.from) / timelineTotalMs) * 100, 0, 100)}%`,
                    }}
                  />
                ))}
                {words.map((word, index) => (
                  <div
                    key={`block-${index}-${word.startMs}`}
                    className={`beat-timeline-word ${index === activeWordIndex ? 'beat-timeline-word-active' : ''}`}
                    title={`${word.text} ${formatSec(word.startMs)}s - ${formatSec(word.endMs)}s`}
                    style={{
                      left: `${clamp((word.startMs / timelineTotalMs) * 100, 0, 100)}%`,
                      width: `${clamp(((Math.max(word.endMs, word.startMs + 1) - word.startMs) / timelineTotalMs) * 100, 0.4, 100)}%`,
                    }}
                  >
                    {word.text}
                  </div>
                ))}
                {densityZones.map((zone) => (
                  <div
                    key={`density-${zone.from}`}
                    className="beat-timeline-density"
                    title={`${Math.round(zone.from)}–${Math.round(zone.to)}ms：1 秒窗口内 >2 事件，密度警示`}
                    style={{
                      left: `${clamp((zone.from / timelineTotalMs) * 100, 0, 100)}%`,
                      width: `${clamp(((zone.to - zone.from) / timelineTotalMs) * 100, 0, 100)}%`,
                    }}
                  />
                ))}
                {positionMs >= 0 && (
                  <div
                    className="beat-timeline-playhead"
                    data-testid="beat-timeline-playhead"
                    style={{ left: `${clamp((positionMs / timelineTotalMs) * 100, 0, 100)}%` }}
                  />
                )}
                {rows.map((row, index) => {
                  const at = parseNumber(row.atMs)
                  if (at === undefined) return null
                  const target = row.target.trim()
                  return (
                    <button
                      key={row.key}
                      type="button"
                      className={`beat-marker beat-marker-${row.action} ${selectedRowKey === row.key ? 'beat-marker-selected' : ''}`}
                      style={{ left: `${clamp((at / timelineTotalMs) * 100, 0, 100)}%` }}
                      title={`${Math.round(at)}ms ${BEAT_ACTION_LABELS[row.action]}${target ? ` · ${target}` : ''}，点击选中表格行`}
                      aria-label={`时间轴节拍 ${index + 1}：${BEAT_ACTION_LABELS[row.action]} ${Math.round(at)}ms`}
                      onClick={() => selectBeatRow(row.key)}
                    />
                  )
                })}
              </div>
              <div className="beat-timeline-scale" aria-hidden="true">
                <span>0s</span>
                <span>{formatSec(timelineTotalMs)}s</span>
              </div>
            </div>
            <p className="narration-section-lead">
              词块按词条时间铺开；灰色竖带 = 词间 &gt;400ms 呼吸停顿；彩色圆点 = 节拍事件（绿入场 / 琥珀强调 / 红退场 / 蓝镜头 / 紫计数 / 青换件 / 灰描画），点击选中下方表格行；橙色底 = 1 秒内 &gt;2 事件的密度警示。
            </p>
          </section>
        )}

        <section className="narration-section">
          <h3>节拍预览</h3>
          <BeatPreview beats={previewBeats} narration={narration} currentMs={positionMs} playing={audioPlaying} />
        </section>

        <section className="narration-section">
          <div className="narration-section-head">
            <h3>节拍</h3>
            <div className="narration-section-head-actions">
              <Button
                icon={<Sparkles size={14} />}
                disabled={busy !== '' || !narration?.assetId}
                title={narration?.assetId ? '按词级时间戳生成元素动画事件（覆盖下方表格）' : '需先生成或上传配音'}
                onClick={() => void runGenerateBeats()}
              >
                {busy === 'beats' ? '生成中…' : 'AI 生成节拍'}
              </Button>
              <Button icon={<Plus size={14} />} onClick={addRow}>加一行</Button>
            </div>
          </div>
          <p className="narration-section-lead">节拍把词级时间戳映射为元素动画事件；选锚定词自动填 atMs = 词起点 - 120ms。目标元素为空的行保存时丢弃。</p>
          {lintWarnings.length > 0 && (
            <ul className="beat-lint-list">
              {lintWarnings.map((warning) => <li key={warning} className="beat-lint-item">{warning}</li>)}
            </ul>
          )}
          {rows.length === 0 && <p className="narration-empty-hint">未设置节拍。可「AI 生成节拍」或手动加行。</p>}
          {rows.length > 0 && (
            <div className="beat-head" aria-hidden="true">
              <span>时间 ms</span><span>动作</span><span>目标元素</span><span>预设 id</span><span>锚定词</span><span>备注</span><span />
            </div>
          )}
          {rows.map((row, index) => {
            const parsedAt = parseNumber(row.atMs)
            const timingHint = parsedAt === undefined ? null : beatTimingHint(parsedAt, row.action, words)
            return (
            <div
              key={row.key}
              ref={(element) => {
                if (element) rowRefs.current.set(row.key, element)
                else rowRefs.current.delete(row.key)
              }}
              className={`beat-row ${selectedRowKey === row.key ? 'beat-row-selected' : ''}`}
            >
              <div className="beat-at-cell">
                <input
                  aria-label={`节拍 ${index + 1} 时间（毫秒）`}
                  type="number"
                  min={0}
                  step={10}
                  value={row.atMs}
                  placeholder="0"
                  onChange={(e) => updateRow(row.key, { atMs: e.target.value })}
                  onBlur={commitSort}
                />
                {timingHint && (
                  <small className={`beat-offset-tag ${timingHint.warn ? 'beat-offset-warn' : ''}`} title={timingHint.title}>
                    {timingHint.text}
                  </small>
                )}
              </div>
              <select
                aria-label={`节拍 ${index + 1} 动作`}
                value={row.action}
                onChange={(e) => updateRow(row.key, { action: e.target.value as BeatEvent['action'] })}
              >
                {BEAT_ACTION_ORDER.map((action) => <option key={action} value={action}>{BEAT_ACTION_LABELS[action]}</option>)}
              </select>
              <input
                aria-label={`节拍 ${index + 1} 目标元素`}
                value={row.target}
                placeholder="元素名（与画面提示词对应）"
                spellCheck={false}
                onChange={(e) => updateRow(row.key, { target: e.target.value })}
              />
              <input
                aria-label={`节拍 ${index + 1} 预设 id`}
                list="narration-beat-preset-list"
                value={row.presetId}
                placeholder="ent-/emp-/ext-/…"
                spellCheck={false}
                onChange={(e) => updateRow(row.key, { presetId: e.target.value })}
              />
              <select
                aria-label={`节拍 ${index + 1} 锚定词`}
                value={anchorSelectValue(row)}
                disabled={words.length === 0}
                title={words.length === 0 ? '先生成/上传配音并对齐' : '选中后 atMs 自动设为词起点 - 120ms'}
                onChange={(e) => pickAnchor(row.key, e.target.value)}
              >
                <option value="">{words.length === 0 ? '无词条' : '不锚定'}</option>
                {words.map((word, wordIndex) => (
                  <option key={`${wordIndex}-${word.startMs}`} value={wordIndex}>{word.text} · {formatSec(word.startMs)}s</option>
                ))}
                {row.anchor && !words.some((word) => word.text === row.anchor) && (
                  <option value="__missing" disabled>{row.anchor}（词已失效）</option>
                )}
              </select>
              <input
                aria-label={`节拍 ${index + 1} 备注`}
                value={row.note}
                placeholder="备注"
                onChange={(e) => updateRow(row.key, { note: e.target.value })}
              />
              <button
                className="icon-button small danger"
                title="删除该节拍"
                aria-label={`删除节拍 ${index + 1}`}
                onClick={() => removeRow(row.key)}
              ><Trash2 size={14} /></button>
            </div>
            )
          })}
          <datalist id="narration-beat-preset-list">
            {beatPresets.map((preset) => (
              <option key={preset.id} value={preset.id}>{`${preset.name}｜${preset.intent.length > 24 ? `${preset.intent.slice(0, 24)}…` : preset.intent}`}</option>
            ))}
          </datalist>
        </section>

        <footer className="dialog-actions">
          <Button onClick={onClose}>取消</Button>
          <Button variant="primary" icon={<Save size={16} />} onClick={save}>保存配音与节拍</Button>
        </footer>
      </div>
    </Dialog>
  )
}
