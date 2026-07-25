'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Accessibility, Activity, ArrowLeft, AudioLines, AudioWaveform, BookOpenText, ChartColumn, FileOutput, Focus, Gauge, GraduationCap, HeartPulse, Image as ImageIcon, Images, Library, ListChecks, Mic, Palette, Play, Plus, Settings2, Sparkles, Stethoscope, SwatchBook, Timer, TimerReset, Users, WandSparkles, Waves, Workflow } from 'lucide-react'
import type { AspectRatio, BeatEvent, GenerationTask, MotionPreset, Project, Shot, ShotEnergy, ShotMotion, ShotNarration, ShotSound } from '@/lib/contracts'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { DesignDialog } from '@/components/storyboard/DesignDialog'
import { MotionDialog } from '@/components/storyboard/MotionDialog'
import { StylePickerDialog } from '@/components/storyboard/StylePickerDialog'
import { ShotMotionDialog } from '@/components/storyboard/ShotMotionDialog'
import { NarrationDialog } from '@/components/storyboard/NarrationDialog'
import { SeamLintDialog } from '@/components/storyboard/SeamLintDialog'
import { QcReportDialog } from '@/components/storyboard/QcReportDialog'
import { SfxCueSheetDialog } from '@/components/storyboard/SfxCueSheetDialog'
import { ScriptGenerateDialog } from '@/components/storyboard/ScriptGenerateDialog'
import { CharactersDialog } from '@/components/storyboard/CharactersDialog'
import { PacingDialog } from '@/components/storyboard/PacingDialog'
import { StagingLintDialog } from '@/components/storyboard/StagingLintDialog'
import { ColorSystemDialog } from '@/components/storyboard/ColorSystemDialog'
import { EnergyCurveDialog } from '@/components/storyboard/EnergyCurveDialog'
import { RetroDialog } from '@/components/storyboard/RetroDialog'
import { A11yLintDialog } from '@/components/storyboard/A11yLintDialog'
import { OpeningLintDialog } from '@/components/storyboard/OpeningLintDialog'
import { EmotionArcDialog } from '@/components/storyboard/EmotionArcDialog'
import { ShipQuizDialog } from '@/components/storyboard/ShipQuizDialog'
import { SoundWeaveDialog } from '@/components/storyboard/SoundWeaveDialog'
import { CoverLabDialog } from '@/components/storyboard/CoverLabDialog'
import { PipelinePanel } from '@/components/storyboard/PipelinePanel'
import { AnimaticDialog } from '@/components/preview/AnimaticDialog'
import { ShotPlayerPreview } from '@/components/storyboard/ShotPlayerPreview'
import { ShotRow } from '@/components/storyboard/ShotRow'
import { SvgClipboardDialog } from '@/components/storyboard/SvgClipboardDialog'
import { AssetPreviewDialog } from '@/components/assets/AssetPreviewDialog'
import { TaskDrawer } from '@/components/tasks/TaskDrawer'
import { SettingsDialog } from '@/components/settings/SettingsDialog'
import { ExportDialog } from '@/components/storyboard/ExportDialog'
import { ToolbarMenu } from '@/components/storyboard/ToolbarMenu'

function blankShot(index: number): Shot {
  return { id: `shot_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`, sequence: index + 1, rollType: 'b-roll', mediaType: 'image', durationSec: 3, scriptText: '', visualPrompt: '', generationMethod: 'gpt-image', notes: '', motion: { entrance: '', emphasis: '', exit: '', transitionOut: '', camera: '', syncNotes: '' }, assetVersions: [], taskStatus: 'idle', reviewStatus: 'unreviewed' }
}

export function StoryboardEditor({ initialProject }: { initialProject: Project }) {
  const [project, setProject] = useState(initialProject)
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'error'>('saved')
  const [designOpen, setDesignOpen] = useState(false)
  const [motionOpen, setMotionOpen] = useState(false)
  const [stylePickerOpen, setStylePickerOpen] = useState(false)
  const [motionShotId, setMotionShotId] = useState<string | null>(null)
  const [motionPresets, setMotionPresets] = useState<MotionPreset[]>([])
  const [toast, setToast] = useState('')
  const [scriptOpen, setScriptOpen] = useState(false)
  const [previewShotId, setPreviewShotId] = useState<string | null>(null)
  const [playerShotId, setPlayerShotId] = useState<string | null>(null)
  const [taskOpen, setTaskOpen] = useState(false)
  const [tasks, setTasks] = useState<GenerationTask[]>([])
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)
  const [seamLintOpen, setSeamLintOpen] = useState(false)
  const [qcOpen, setQcOpen] = useState(false)
  const [cueSheetOpen, setCueSheetOpen] = useState(false)
  const [charactersOpen, setCharactersOpen] = useState(false)
  const [animaticOpen, setAnimaticOpen] = useState(false)
  const [pacingOpen, setPacingOpen] = useState(false)
  const [stagingOpen, setStagingOpen] = useState(false)
  const [colorSystemOpen, setColorSystemOpen] = useState(false)
  const [energyOpen, setEnergyOpen] = useState(false)
  const [retroOpen, setRetroOpen] = useState(false)
  const [a11yOpen, setA11yOpen] = useState(false)
  const [openingOpen, setOpeningOpen] = useState(false)
  const [emotionOpen, setEmotionOpen] = useState(false)
  const [shipQuizOpen, setShipQuizOpen] = useState(false)
  const [soundWeaveOpen, setSoundWeaveOpen] = useState(false)
  const [coverLabOpen, setCoverLabOpen] = useState(false)
  const [pipelineOpen, setPipelineOpen] = useState(false)
  const [narrationShotId, setNarrationShotId] = useState<string | null>(null)
  const [svgClipboardShotId, setSvgClipboardShotId] = useState<string | null>(null)
  const [narrationBatchBusy, setNarrationBatchBusy] = useState(false)
  const [syncDurationsBusy, setSyncDurationsBusy] = useState(false)
  const first = useRef(true)
  const totalDuration = useMemo(() => project.shots.reduce((sum, shot) => sum + shot.durationSec, 0), [project.shots])
  const presetNames = useMemo(() => Object.fromEntries(motionPresets.map((preset) => [preset.id, preset.name])), [motionPresets])
  const batchableShots = useMemo(() => project.shots.filter((shot) => shot.generationMethod !== 'manual' && shot.reviewStatus !== 'approved'), [project.shots])
  // 批量配音候选：台词非空、还没有配音音频、且没有任务在跑
  const narrationCandidates = useMemo(
    () => project.shots.filter((shot) => shot.scriptText.trim() && !shot.narration?.assetId && shot.taskStatus !== 'pending' && shot.taskStatus !== 'running'),
    [project.shots],
  )

  useEffect(() => {
    api.getMotionLibrary().then(({ presets }) => setMotionPresets(presets)).catch(() => setMotionPresets([]))
  }, [])

  useEffect(() => {
    if (first.current) { first.current = false; return }
    setSaveState('saving')
    const timer = window.setTimeout(() => {
      api.patchProject(project.id, { title: project.title, aspectRatio: project.aspectRatio, shots: project.shots, colorScript: project.colorScript ?? null })
        .then((updated) => { setProject((current) => ({ ...current, updatedAt: updated.updatedAt })); setSaveState('saved') })
        .catch(() => setSaveState('error'))
    }, 650)
    return () => window.clearTimeout(timer)
  }, [project.id, project.title, project.aspectRatio, project.shots, project.colorScript])

  const patchShot = (index: number, patch: Partial<Shot>) => setProject((current) => ({ ...current, shots: current.shots.map((shot, i) => (i === index ? { ...shot, ...patch } : shot)) }))
  const moveShot = (index: number, direction: -1 | 1) => setProject((current) => { const shots = [...current.shots]; const [shot] = shots.splice(index, 1); shots.splice(index + direction, 0, shot); return { ...current, shots } })
  const duplicateShot = (index: number) => setProject((current) => { const shots = [...current.shots]; const source = shots[index]; shots.splice(index + 1, 0, { ...source, id: `shot_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`, assetVersions: [], activeAssetId: undefined, taskStatus: 'idle', reviewStatus: 'unreviewed' }); return { ...current, shots } })
  const deleteShot = (index: number) => { if (window.confirm('删除这个镜头及其关联素材？')) setProject((current) => ({ ...current, shots: current.shots.filter((_, i) => i !== index) })) }
  const addShot = () => setProject((current) => ({ ...current, shots: [...current.shots, blankShot(current.shots.length)] }))

  const motionShotIndex = project.shots.findIndex((shot) => shot.id === motionShotId)
  const motionShot = motionShotIndex === -1 ? null : project.shots[motionShotIndex]
  const saveShotMotion = (motion: ShotMotion, sound: ShotSound | undefined) => { if (motionShotIndex !== -1) patchShot(motionShotIndex, { motion, sound }) }

  const narrationShotIndex = project.shots.findIndex((shot) => shot.id === narrationShotId)
  const narrationShot = narrationShotIndex === -1 ? null : project.shots[narrationShotIndex]
  const saveShotNarration = (narration: ShotNarration | undefined, beats: BeatEvent[] | undefined) => { if (narrationShotIndex !== -1) patchShot(narrationShotIndex, { narration, beats }) }

  // 串行入队 TTS 任务（并发容易触发限流），完成后汇总 toast
  const batchGenerateNarration = async () => {
    const targets = narrationCandidates
    if (targets.length === 0 || narrationBatchBusy) return
    setNarrationBatchBusy(true)
    const queuedIds: string[] = []
    let firstError = ''
    for (const shot of targets) {
      try { await api.generateNarration(project.id, shot.id); queuedIds.push(shot.id) }
      catch (error) { if (!firstError) firstError = error instanceof Error ? error.message : '请求失败' }
    }
    if (queuedIds.length > 0) setProject((current) => ({ ...current, shots: current.shots.map((shot) => queuedIds.includes(shot.id) ? { ...shot, taskStatus: 'pending' } : shot) }))
    const failedCount = targets.length - queuedIds.length
    setToast(failedCount > 0 ? `配音任务已入队 ${queuedIds.length} 条，失败 ${failedCount} 条：${firstError}` : `配音任务已入队 ${queuedIds.length} 条，完成后自动刷新`)
    setNarrationBatchBusy(false)
  }

  const syncAllNarrationDurations = async () => {
    if (syncDurationsBusy) return
    setSyncDurationsBusy(true)
    try {
      setProject(await api.syncNarrationDurations(project.id))
      setToast('已把配音时长同步到全部镜头')
    } catch (error) {
      setToast(error instanceof Error ? `同步时长失败：${error.message}` : '同步时长失败')
    } finally {
      setSyncDurationsBusy(false)
    }
  }

  const createTask = async (shotIds: string[]) => {
    const created = await api.createTasks(project.id, { shotIds }) as GenerationTask[]
    setTasks((current) => [...created, ...current])
    setProject((current) => ({ ...current, shots: current.shots.map((shot) => shotIds.includes(shot.id) ? { ...shot, taskStatus: 'pending' } : shot) }))
  }

  useEffect(() => {
    const refresh = async () => {
      try {
        const values = await api.getTasks(project.id) as GenerationTask[]
        setTasks(values)
        if (saveState === 'saved' && values.some((task) => task.status === 'completed')) setProject(await api.getProject(project.id))
      } catch { /* keep current editor state */ }
    }
    refresh()
    const timer = window.setInterval(refresh, 2500)
    return () => window.clearInterval(timer)
  }, [project.id, saveState])

  const taskAction = async (task: GenerationTask, action: 'cancel' | 'retry') => {
    await api.updateTask(project.id, task.id, { action })
    setTasks(await api.getTasks(project.id) as GenerationTask[])
  }

  const upload = async (shotId: string, file: File) => {
    const form = new FormData(); form.set('file', file)
    const response = await fetch(`/api/projects/${project.id}/shots/${shotId}/upload`, { method: 'POST', body: form })
    const body = await response.json()
    if (!response.ok) return window.alert(body.error?.message || '上传失败')
    setProject(body.data)
  }

  return (
    <main className="editor-shell">
      <header className="app-header editor-header">
        <div className="brand-mark" aria-hidden="true">▦</div><strong>Codex 分镜台</strong>
        <Link className="back-link" href="/"><ArrowLeft size={15} />项目首页</Link>
        <input className="project-title-input" value={project.title} onChange={(e) => setProject((current) => ({ ...current, title: e.target.value }))} />
        <span className="ratio-badge">{project.aspectRatio}</span>
        <div className="header-spacer" />
        <span className={`save-state save-${saveState}`}>{saveState === 'saved' ? '已保存' : saveState === 'saving' ? '保存中' : '保存失败'}</span>
        <span className="duration-total">总时长 <strong>{totalDuration.toFixed(1)}s</strong></span>
        <Button icon={<WandSparkles size={16} />} onClick={() => setScriptOpen(true)}>AI 写脚本</Button>
        <Button icon={<Sparkles size={16} />} title="已通过的镜头会跳过" onClick={() => createTask(batchableShots.map((shot) => shot.id))}>批量生成 {batchableShots.length}</Button>
        <Button icon={<ListChecks size={16} />} onClick={() => setTaskOpen(true)}>任务 {tasks.filter((task) => task.status === 'pending' || task.status === 'running').length || ''}</Button>
        <Button icon={<Play size={16} />} title="按镜头时长播放素材与占位卡,渲染前锁定节奏" onClick={() => setAnimaticOpen(true)}>样片预览</Button>
        <Button variant="primary" icon={<Plus size={16} />} onClick={addShot}>新增镜头</Button>
      </header>
      <section className="editor-toolbar">
        <div className="toolbar-group"><label>画面比例<select value={project.aspectRatio} onChange={(e) => setProject((current) => ({ ...current, aspectRatio: e.target.value as AspectRatio }))}>{['16:9', '9:16', '1:1', '4:3', '4:5'].map((ratio) => <option key={ratio}>{ratio}</option>)}</select></label></div>
        <ToolbarMenu
          label="规范与资产"
          items={[
            { key: 'design', label: '视觉规范', icon: <BookOpenText size={15} />, onSelect: () => setDesignOpen(true) },
            { key: 'motion', label: '运动规范', icon: <Waves size={15} />, onSelect: () => setMotionOpen(true) },
            { key: 'style', label: '应用风格', icon: <Palette size={15} />, onSelect: () => setStylePickerOpen(true) },
            { key: 'characters', label: '角色库', icon: <Users size={15} />, title: '角色外观锁定直接注入生成提示词,保证跨镜头身份一致', onSelect: () => setCharactersOpen(true) },
            { key: 'library', label: '资产库', icon: <Library size={15} />, href: '/library' },
            { key: 'asset-search', label: '素材检索', icon: <Images size={15} />, title: '跨项目检索历史素材', href: '/assets' },
          ]}
        />
        <ToolbarMenu
          label="体检中心"
          items={[
            { key: 'opening', label: '开场体检', icon: <Timer size={15} />, title: '开场三秒宪法:首镜运动起始、自杀短语、首句字数与前半秒声音', onSelect: () => setOpeningOpen(true) },
            { key: 'pacing', label: '节奏体检', icon: <Gauge size={15} />, title: '检查口播语速、钩子、兴趣点间隔与平台时长预算', onSelect: () => setPacingOpen(true) },
            { key: 'staging', label: '构图体检', icon: <Focus size={15} />, title: '检查一屏一主体、元素数量与主体交接链', onSelect: () => setStagingOpen(true) },
            { key: 'color-system', label: '色彩系统', icon: <SwatchBook size={15} />, title: '单镜配色体检与全片色彩弧线', onSelect: () => setColorSystemOpen(true) },
            { key: 'energy', label: '能量曲线', icon: <Activity size={15} />, title: '全片张弛节奏的能量折线:高潮位置、平原疲劳、结尾回落', onSelect: () => setEnergyOpen(true) },
            { key: 'emotion', label: '情绪弧线', icon: <HeartPulse size={15} />, title: '效价×唤醒双轴:选弧线模板,逐镜给出能量档/情绪风格/声音/色彩方向建议', onSelect: () => setEmotionOpen(true) },
            { key: 'seam-lint', label: '接缝体检', icon: <Stethoscope size={15} />, title: '校验矢量守恒、花式转场预算与 carry 契约', onSelect: () => setSeamLintOpen(true) },
            { key: 'a11y', label: '无障碍体检', icon: <Accessibility size={15} />, title: '字幕速度、色彩对比、色盲安全与前庭安全检查', onSelect: () => setA11yOpen(true) },
            { key: 'qc', label: '项目体检', icon: <HeartPulse size={15} />, title: '脚本/运动/接缝/声音/素材/风格六维度全面诊断', onSelect: () => setQcOpen(true) },
          ]}
        />
        <ToolbarMenu
          label="声音"
          items={[
            { key: 'batch-narration', label: narrationBatchBusy ? '配音入队中…' : `批量生成配音 ${narrationCandidates.length || ''}`, icon: <Mic size={15} />, title: '为所有台词非空且未配音的镜头逐个创建 TTS 任务', disabled: narrationBatchBusy || narrationCandidates.length === 0, onSelect: () => void batchGenerateNarration() },
            { key: 'sync-durations', label: syncDurationsBusy ? '同步中…' : '同步全部时长', icon: <TimerReset size={15} />, title: '把配音时长 + 尾部余量写入全部镜头时长', disabled: syncDurationsBusy, onSelect: () => void syncAllNarrationDurations() },
            { key: 'sound-weave', label: '音效编织', icon: <AudioWaveform size={15} />, title: '按节拍单与运动预设声音签名自动编织 SFX cue,预览后写回镜头', onSelect: () => setSoundWeaveOpen(true) },
            { key: 'cue-sheet', label: '音效提示单', icon: <AudioLines size={15} />, title: '按运动预设自动生成音效对照表', onSelect: () => setCueSheetOpen(true) },
          ]}
        />
        <ToolbarMenu
          label="发布"
          items={[
            { key: 'cover-lab', label: '封面工作坊', icon: <ImageIcon size={15} />, title: '封面变体管理:小尺寸预览、死亡区遮罩与 A/B 候选', onSelect: () => setCoverLabOpen(true) },
            { key: 'ship-quiz', label: '发布测验', icon: <GraduationCap size={15} />, title: '发布前脱稿自测:钩子/结论/带走三问+结构题,配可转发讲解包', onSelect: () => setShipQuizOpen(true) },
            { key: 'retro', label: '发布复盘', icon: <ChartColumn size={15} />, title: '回填平台数据,对照科普行业基准生成镜头级诊断', onSelect: () => setRetroOpen(true) },
            { key: 'pipeline', label: '流水线', icon: <Workflow size={15} />, title: '七阶段完成度总览:脚本/配音/节拍/元素/画面/渲染/合成,可一键补齐缺失项', onSelect: () => setPipelineOpen(true) },
            { key: 'export', label: '导出', icon: <FileOutput size={15} />, onSelect: () => setExportOpen(true) },
          ]}
        />
        <Button icon={<Settings2 size={16} />} onClick={() => setSettingsOpen(true)}>设置</Button>
      </section>
      <section className="shot-table-wrap">
        <table className="shot-table">
          <colgroup><col className="col-num" /><col className="col-roll" /><col className="col-media" /><col className="col-duration" /><col className="col-script" /><col className="col-prompt" /><col className="col-motion" /><col className="col-method" /><col className="col-asset" /><col className="col-notes" /><col className="col-actions" /></colgroup>
          <thead><tr><th>#</th><th>镜头</th><th>媒体</th><th>时长</th><th>台词文案</th><th>画面描述 / 生成提示词</th><th>运动设计</th><th>生成方式</th><th>素材预览</th><th>备注</th><th>操作</th></tr></thead>
          <tbody>{project.shots.map((shot, index) => <ShotRow key={shot.id} projectId={project.id} shot={shot} index={index} total={project.shots.length} presetNames={presetNames} onPatch={(patch) => patchShot(index, patch)} onMove={(direction) => moveShot(index, direction)} onDuplicate={() => duplicateShot(index)} onDelete={() => deleteShot(index)} onGenerate={() => createTask([shot.id])} onUpload={(file) => upload(shot.id, file)} onPreview={() => setPreviewShotId(shot.id)} onEditMotion={() => setMotionShotId(shot.id)} onEditNarration={() => setNarrationShotId(shot.id)} onPlayerPreview={() => setPlayerShotId(shot.id)} onSvgClipboard={() => setSvgClipboardShotId(shot.id)} backgrounds={project.backgrounds} />)}</tbody>
        </table>
        {project.shots.length === 0 && <div className="table-empty">暂无镜头，点击“新增镜头”开始。</div>}
      </section>
      <DesignDialog projectId={project.id} open={designOpen} onClose={() => setDesignOpen(false)} />
      <MotionDialog projectId={project.id} open={motionOpen} onClose={() => setMotionOpen(false)} />
      <StylePickerDialog projectId={project.id} open={stylePickerOpen} onClose={() => setStylePickerOpen(false)} onApplied={(styleName) => setToast(`已应用风格“${styleName}”`)} brief={project.brief || project.title} />
      {motionShot && <ShotMotionDialog key={motionShot.id} open shotLabel={`镜头 ${String(motionShotIndex + 1).padStart(2, '0')}`} motion={motionShot.motion} sound={motionShot.sound} onClose={() => setMotionShotId(null)} onSave={saveShotMotion} shotId={motionShot.id} onSeamVideoQueued={() => { setToast('AI 过渡任务已入队，完成后自动出现在素材版本里'); void api.getTasks(project.id).then((values) => setTasks(values as GenerationTask[])).catch(() => undefined) }} />}
      {narrationShot && <NarrationDialog key={narrationShot.id} open projectId={project.id} shot={narrationShot} shotLabel={`镜头 ${String(narrationShotIndex + 1).padStart(2, '0')}`} onClose={() => setNarrationShotId(null)} onSave={saveShotNarration} onProject={setProject} onToast={setToast} onQueued={() => { if (narrationShotIndex !== -1) patchShot(narrationShotIndex, { taskStatus: 'pending' }) }} />}
      <ScriptGenerateDialog project={project} open={scriptOpen} onClose={() => setScriptOpen(false)} onGenerated={setProject} />
      <AssetPreviewDialog project={project} shot={project.shots.find((shot) => shot.id === previewShotId) || null} open={Boolean(previewShotId)} onClose={() => setPreviewShotId(null)} onProject={setProject} onRegenerate={(shotId) => createTask([shotId])} />
      <ShotPlayerPreview project={project} shot={project.shots.find((shot) => shot.id === playerShotId) || null} open={Boolean(playerShotId)} onClose={() => setPlayerShotId(null)} />
      {svgClipboardShotId && (
        <SvgClipboardDialog
          projectId={project.id}
          shotId={svgClipboardShotId}
          shotLabel={`镜头 ${String(project.shots.findIndex((shot) => shot.id === svgClipboardShotId) + 1).padStart(2, '0')}`}
          open
          onClose={() => setSvgClipboardShotId(null)}
          onSaved={() => { void api.getProject(project.id).then(setProject).catch(() => undefined); setToast('SVG 素材已入库') }}
        />
      )}
      <TaskDrawer open={taskOpen} tasks={tasks} onClose={() => setTaskOpen(false)} onAction={taskAction} />
      <SeamLintDialog projectId={project.id} open={seamLintOpen} onClose={() => setSeamLintOpen(false)} />
      <QcReportDialog projectId={project.id} open={qcOpen} onClose={() => setQcOpen(false)} />
      <SfxCueSheetDialog projectId={project.id} open={cueSheetOpen} onClose={() => setCueSheetOpen(false)} />
      <CharactersDialog project={project} open={charactersOpen} onClose={() => setCharactersOpen(false)} />
      <AnimaticDialog project={project} open={animaticOpen} onClose={() => setAnimaticOpen(false)} />
      <PacingDialog project={project} open={pacingOpen} onClose={() => setPacingOpen(false)} onApplyDurations={(updates) => setProject((current) => ({ ...current, shots: current.shots.map((shot) => (updates[shot.id] !== undefined ? { ...shot, durationSec: updates[shot.id] } : shot)) }))} />
      <StagingLintDialog project={project} open={stagingOpen} onClose={() => setStagingOpen(false)} onPatchShot={(shotId, patch) => setProject((current) => ({ ...current, shots: current.shots.map((shot) => (shot.id === shotId ? { ...shot, ...patch } : shot)) }))} />
      <ColorSystemDialog project={project} open={colorSystemOpen} onClose={() => setColorSystemOpen(false)} onColorScript={(colorScript) => setProject((current) => ({ ...current, colorScript }))} />
      <EnergyCurveDialog project={project} open={energyOpen} onClose={() => setEnergyOpen(false)} />
      <RetroDialog project={project} open={retroOpen} onClose={() => setRetroOpen(false)} />
      <A11yLintDialog project={project} open={a11yOpen} onClose={() => setA11yOpen(false)} />
      <OpeningLintDialog project={project} open={openingOpen} onClose={() => setOpeningOpen(false)} />
      <EmotionArcDialog project={project} open={emotionOpen} onClose={() => setEmotionOpen(false)} onApplyEnergy={(updates: Record<string, ShotEnergy>) => setProject((current) => ({ ...current, shots: current.shots.map((shot) => (updates[shot.id] !== undefined ? { ...shot, energy: updates[shot.id] } : shot)) }))} />
      <ShipQuizDialog project={project} open={shipQuizOpen} onClose={() => setShipQuizOpen(false)} />
      <SoundWeaveDialog project={project} open={soundWeaveOpen} onClose={() => setSoundWeaveOpen(false)} onProject={setProject} onToast={setToast} />
      <CoverLabDialog project={project} open={coverLabOpen} onClose={() => setCoverLabOpen(false)} />
      <PipelinePanel project={project} tasks={tasks} open={pipelineOpen} onClose={() => setPipelineOpen(false)} onBatchNarration={batchGenerateNarration} onGenerateBeats={async () => { setProject(await api.generateAllBeats(project.id)); setToast('已为有配音的镜头生成节拍单') }} onBatchVisual={() => createTask(batchableShots.map((shot) => shot.id))} onToast={setToast} />
      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <ExportDialog project={project} open={exportOpen} onClose={() => setExportOpen(false)} onRender={async (runtime) => { const response = await fetch(`/api/projects/${project.id}/render`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ runtime }) }); const body = await response.json(); if (!response.ok) return window.alert(body.error?.message || '创建合成任务失败'); setTasks((current) => [body.data, ...current]); setExportOpen(false); setTaskOpen(true) }} />
      {toast && <div className="toast" role="status" onAnimationEnd={() => setToast('')}>{toast}</div>}
    </main>
  )
}
