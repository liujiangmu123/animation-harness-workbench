import type { GenerationTask, Project, Shot } from '@/lib/contracts'

/** 生产流水线七阶段：脚本 → 配音 → 节拍 → 元素(可选) → 画面 → 成片渲染 → 全片合成 */
export type PipelineStageId = 'script' | 'narration' | 'beats' | 'elements' | 'visual' | 'render' | 'assemble'

export type PipelineStage = {
  id: PipelineStageId
  label: string
  /** 已完成数；单例阶段（渲染/合成）为 0 或 1 */
  done: number
  /** 分母；单例阶段恒为 1 */
  total: number
  /** 前置是否满足：false 时面板显示锁定态 */
  ready: boolean
  /** 可选阶段：未完成不阻塞后续 */
  optional: boolean
  hint: string
}

export type PipelineStageState = 'complete' | 'partial' | 'pending' | 'locked'

const hasScript = (shot: Shot) => shot.scriptText.trim().length > 0
const hasNarration = (shot: Shot) => (shot.narration?.durationMs ?? 0) > 0
const hasBeats = (shot: Shot) => (shot.beats?.length ?? 0) > 0
const hasElements = (shot: Shot) => (shot.elements?.length ?? 0) > 0
const hasPickedAsset = (shot: Shot) => Boolean(shot.activeAssetId)
/** 是否已有可拼装的视频资产：排除 assemble 自产成片，口径与 lib/assemble-plan 的挑选逻辑一致 */
const hasVideoAsset = (shot: Shot) =>
  shot.assetVersions.some((asset) => asset.kind === 'video' && asset.generator !== 'assemble')

const isInFlight = (task: GenerationTask) => task.status === 'pending' || task.status === 'running'
/** 画面类生成任务：镜头级 asset 任务里除 TTS 外都算（gpt-image/codex/remotion/hyperframes/custom） */
const isImageTask = (task: GenerationTask) => task.kind === 'asset' && task.executor !== 'tts'
const isRenderTask = (task: GenerationTask) =>
  task.kind === 'final-render' && (task.executor === 'remotion' || task.executor === 'hyperframes')
const isAssembleTask = (task: GenerationTask) => task.executor === 'assemble'

/**
 * 计算项目七阶段完成度。纯函数：只读 project 与 tasks，不发请求。
 * 分母口径：配音分母=有脚本镜头数；节拍分母=有配音镜头数；其余镜头级阶段分母=镜头总数。
 */
export function computePipeline(project: Project, tasks: GenerationTask[] = []): PipelineStage[] {
  const shots = project.shots
  const shotCount = shots.length
  const scripted = shots.filter(hasScript)
  const narrated = shots.filter(hasNarration)

  const scriptDone = scripted.length
  const narrationDone = scripted.filter(hasNarration).length
  const beatsDone = narrated.filter(hasBeats).length
  const elementsDone = shots.filter(hasElements).length
  const visualDone = shots.filter(hasPickedAsset).length
  const missingVideo = shots.filter((shot) => !hasVideoAsset(shot)).length

  const imageTasksInFlight = tasks.filter((task) => isImageTask(task) && isInFlight(task)).length
  const renderInFlight = tasks.filter((task) => isRenderTask(task) && isInFlight(task)).length
  const renderDone = tasks.some((task) => isRenderTask(task) && task.status === 'completed')
  const assembleInFlight = tasks.some((task) => isAssembleTask(task) && isInFlight(task))
  const assembleDone = tasks.some((task) => isAssembleTask(task) && task.status === 'completed')
  const assembleReady = shotCount > 0 && missingVideo === 0

  const visualHint = [
    visualDone < shotCount ? `${shotCount - visualDone} 个镜头缺定稿画面` : '全部镜头已有定稿画面',
    imageTasksInFlight > 0 ? `${imageTasksInFlight} 个画面生成任务进行中` : '',
  ].filter(Boolean).join('，')

  return [
    {
      id: 'script',
      label: '脚本',
      done: scriptDone,
      total: shotCount,
      ready: shotCount > 0,
      optional: false,
      hint: shotCount === 0 ? '项目还没有镜头' : scriptDone < shotCount ? `${shotCount - scriptDone} 个镜头缺台词脚本` : '全部镜头已有台词脚本',
    },
    {
      id: 'narration',
      label: '配音',
      done: narrationDone,
      total: scripted.length,
      ready: scripted.length > 0,
      optional: false,
      hint: scripted.length === 0 ? '先写脚本，再生成配音' : narrationDone < scripted.length ? `${scripted.length - narrationDone} 个镜头待配音` : '有脚本的镜头都已配音',
    },
    {
      id: 'beats',
      label: '节拍',
      done: beatsDone,
      total: narrated.length,
      ready: narrated.length > 0,
      optional: false,
      hint: narrated.length === 0 ? '先完成配音，再生成节拍单' : beatsDone < narrated.length ? `${narrated.length - beatsDone} 个镜头待生成节拍` : '有配音的镜头都已有节拍单',
    },
    {
      id: 'elements',
      label: '元素',
      done: elementsDone,
      total: shotCount,
      ready: shotCount > 0,
      optional: true,
      hint: shotCount === 0 ? '项目还没有镜头' : elementsDone < shotCount ? `可选：${shotCount - elementsDone} 个镜头未声明元素编排，不阻塞后续` : '全部镜头已声明元素编排',
    },
    {
      id: 'visual',
      label: '画面',
      done: visualDone,
      total: shotCount,
      ready: shotCount > 0,
      optional: false,
      hint: shotCount === 0 ? '项目还没有镜头' : visualHint,
    },
    {
      id: 'render',
      label: '成片渲染',
      done: renderDone ? 1 : 0,
      total: 1,
      ready: shotCount > 0,
      optional: false,
      hint: renderDone ? '成片渲染已完成' : renderInFlight > 0 ? `${renderInFlight} 个渲染任务进行中` : '尚未完成 Remotion / HyperFrames 渲染',
    },
    {
      id: 'assemble',
      label: '全片合成',
      done: assembleDone ? 1 : 0,
      total: 1,
      ready: assembleReady,
      optional: false,
      hint: assembleDone
        ? '全片已合成'
        : assembleInFlight
          ? '合成任务进行中'
          : !assembleReady
            ? shotCount === 0 ? '项目还没有镜头' : `${missingVideo} 个镜头缺视频资产，未达合成前置`
            : '前置就绪，可发起全片合成',
    },
  ]
}

/** 阶段展示态：完成 > 锁定 > 部分 > 未开始（供步骤条着色） */
export function stageState(stage: PipelineStage): PipelineStageState {
  if (stage.total > 0 && stage.done >= stage.total) return 'complete'
  if (!stage.ready) return 'locked'
  if (stage.done > 0) return 'partial'
  return 'pending'
}
