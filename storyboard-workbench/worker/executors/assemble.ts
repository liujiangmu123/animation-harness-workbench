import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import type { GenerationTask, Project } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { addAssetFromBuffer } from '@/lib/asset-store'
import { buildAssemblePlan, buildConcatListContent, buildFfmpegArgs, type AssemblePlan } from '@/lib/assemble-plan'
import { buildMixCommand } from '@/lib/ffmpeg-recipes'
import { probeDurationMs } from '@/lib/narration-store'
import { getProject, getProjectDir, updateProject } from '@/lib/project-store'
import { completeExternalTask } from '@/lib/task-store'
import { resolveInside } from '@/lib/path-safety'
import { spawnChecked } from '@/worker/executors/process'
import { log } from '@/worker/logger'

const FFMPEG_TIMEOUT_MS = 20 * 60_000
const PROBE_TIMEOUT_MS = 15_000

function dimensions(ratio: string): { width: number; height: number } {
  if (ratio === '16:9') return { width: 1920, height: 1080 }
  if (ratio === '1:1') return { width: 1080, height: 1080 }
  if (ratio === '4:3') return { width: 1440, height: 1080 }
  if (ratio === '4:5') return { width: 1080, height: 1350 }
  return { width: 1080, height: 1920 }
}

/** ffprobe 探测输入是否带音轨；探测失败按"有"处理（输入来自本管线，绝大多数已 mux 配音） */
async function probeHasAudio(absolutePath: string, cwd: string, signal?: AbortSignal): Promise<boolean> {
  try {
    const stdout = await spawnChecked(
      'ffprobe',
      ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=codec_type', '-of', 'csv=p=0', absolutePath],
      cwd,
      PROBE_TIMEOUT_MS,
      { signal },
    )
    return stdout.includes('audio')
  } catch {
    return true
  }
}

/**
 * 成片时间轴上的旁白窗口（ffmpeg-recipes 确定性 ducking 的输入）：
 * 段 i 起点 = Σ实测时长[0..i-1] − Σxfade重叠[0..i-1]（xfade 会把时间轴压短）；
 * 有配音的镜头产出一个 [段起点, 段起点+配音时长] 窗口，越界夹到总长。
 */
export function narrationDuckWindows(
  project: Project,
  plan: AssemblePlan,
  durationsSec: number[],
): { windows: Array<{ startMs: number; endMs: number }>; totalMs: number } {
  const startsMs: number[] = []
  let cursorMs = 0
  for (let i = 0; i < plan.segments.length; i += 1) {
    startsMs.push(cursorMs)
    const measured = durationsSec[i]
    // 非正数/缺失一律回退计划时长（?? 只挡 null/undefined，探测失败写 0 时也要回退）
    cursorMs += (typeof measured === 'number' && measured > 0 ? measured : plan.segments[i].durationSec) * 1000
    const seam = plan.seams[i]
    if (seam && seam.type === 'xfade') cursorMs -= seam.durationMs
  }
  const totalMs = Math.max(0, Math.round(cursorMs))
  const windows: Array<{ startMs: number; endMs: number }> = []
  plan.segments.forEach((segment, index) => {
    const shot = project.shots.find((item) => item.id === segment.shotId)
    const durationMs = shot?.narration?.durationMs ?? 0
    if (durationMs <= 0) return
    const startMs = Math.round(startsMs[index])
    const endMs = Math.min(startMs + Math.round(durationMs), totalMs)
    if (endMs > startMs) windows.push({ startMs, endMs })
  })
  return { windows, totalMs }
}

/**
 * 成片拼装执行器：读项目 → buildAssemblePlan（缺段即失败）→ ffprobe 实测各段时长/音轨
 * → buildFfmpegArgs → ffmpeg 执行 → 产物入资产库（挂首镜头，追加版本后还原素材指针，
 * 防止成片顶掉首镜头的单镜素材）→ 自行完结任务（completeExternalTask，模式同 tts 执行器）。
 */
export async function executeAssemble(task: GenerationTask, context: { signal?: AbortSignal } = {}) {
  const project = await getProject(task.projectId)
  const plan = buildAssemblePlan(project.shots)
  if (plan.missing.length > 0) {
    const list = plan.missing.map((item) => `#${item.sequence}(${item.shotId})`).join('、')
    throw new AppError('ASSEMBLE_MISSING_SEGMENTS', `以下镜头没有可用视频段，无法合成全片：${list}`, 422)
  }
  if (plan.segments.length === 0) throw new AppError('ASSEMBLE_EMPTY', '项目没有任何视频段可拼接', 422)

  const projectDir = getProjectDir(task.projectId)
  const workspace = resolveInside(projectDir, 'assemble', task.id)
  await mkdir(workspace, { recursive: true })
  const segmentPaths = plan.segments.map((segment) => resolveInside(projectDir, segment.relativePath))

  // 实测各段时长（xfade offset 依赖真实时长；探测失败回退计划占位值并记录）
  const durations: number[] = []
  for (let i = 0; i < plan.segments.length; i += 1) {
    const measured = await probeDurationMs(segmentPaths[i])
    if (measured && measured > 0) {
      durations.push(measured / 1000)
    } else {
      durations.push(plan.segments[i].durationSec)
      log('warn', 'ffprobe 时长探测失败，回退镜头计划时长', { taskId: task.id, projectId: task.projectId, executor: 'assemble', shotId: plan.segments[i].shotId })
    }
  }
  const hasAudio = plan.allCut
    ? undefined
    : await Promise.all(segmentPaths.map((p) => probeHasAudio(p, workspace, context.signal)))

  const outputPath = path.join(workspace, 'final-assembly.mp4')
  const concatListPath = path.join(workspace, 'concat-list.txt')
  if (plan.allCut) await writeFile(concatListPath, buildConcatListContent(segmentPaths), 'utf8')

  const commands = buildFfmpegArgs(
    plan,
    { segments: segmentPaths, output: outputPath, concatList: concatListPath, hasAudio, size: dimensions(project.aspectRatio) },
    durations,
  )
  for (const args of commands) {
    await spawnChecked('ffmpeg', args, workspace, FFMPEG_TIMEOUT_MS, { signal: context.signal })
  }

  // BGM 后处理（lib/ffmpeg-recipes 配方层）：项目带 BGM 时把拼好的成片再过一道混音——
  // 成片自身音轨（各段已 mux 的配音）作基准轨、BGM 循环铺底、按旁白窗口确定性 ducking、loudnorm 归一。
  // BGM 文件缺失/混音失败只降级警告，不失败整个拼装任务（无 BGM 成片仍是合格产物）。
  let deliverablePath = outputPath
  if (project.bgm?.relativePath) {
    try {
      const bgmPath = resolveInside(projectDir, project.bgm.relativePath)
      if (!existsSync(bgmPath)) throw new Error(`BGM 文件不存在：${project.bgm.relativePath}`)
      const { windows, totalMs } = narrationDuckWindows(project, plan, durations)
      const mixedPath = path.join(workspace, 'final-assembly-bgm.mp4')
      // 拼接产物可能无音轨（纯视频段直拼）：narration 轨引用 [1:a] 会直接报错，
      // 先探测——无音轨时 narration 传空（buildMixCommand 以静音源作时长基准轨，BGM 照铺、ducking 自动失效）
      const outputHasAudio = await probeHasAudio(outputPath, workspace, context.signal)
      const mixArgs = buildMixCommand(
        outputHasAudio ? [{ path: outputPath, startMs: 0 }] : [],
        { path: bgmPath, gainDb: project.bgm.gainDb },
        [],
        project.bgm.duckDb,
        {
          totalDurationMs: totalMs,
          output: mixedPath,
          videoPath: outputPath,
          ...(outputHasAudio && windows.length > 0 ? { duckWindows: windows } : {}),
        },
      )
      if (mixArgs.length > 0) {
        await spawnChecked('ffmpeg', mixArgs, workspace, FFMPEG_TIMEOUT_MS, { signal: context.signal })
        deliverablePath = mixedPath
        log('info', `BGM 已混入成片（${windows.length > 0 ? `确定性 ducking，${windows.length} 个旁白窗口` : '侧链自动闪避'}，压低 ${project.bgm.duckDb}dB）`, { taskId: task.id, projectId: task.projectId, executor: 'assemble' })
      }
    } catch (error) {
      log('warn', `BGM 混音失败，交付无 BGM 成片：${error instanceof Error ? error.message : String(error)}`, { taskId: task.id, projectId: task.projectId, executor: 'assemble' })
    }
  }

  // 产物入资产库：挂到首镜头（kind 由 mime 推导为 video）。addAssetFromBuffer 的 visual 路径
  // 会把该镜头 activeAssetId 指到成片并改写验收状态，这里追加完成后立即还原原指针。
  const firstShotId = plan.segments[0].shotId
  const prior = project.shots.find((shot) => shot.id === firstShotId)
  const buffer = await readFile(deliverablePath)
  const updated = await addAssetFromBuffer({
    projectId: task.projectId,
    shotId: firstShotId,
    buffer,
    mimeType: 'video/mp4',
    originalName: 'final-assembly.mp4',
    prompt: `全片拼装：${plan.segments.length} 段 / ${plan.seams.filter((seam) => seam.type === 'xfade').length} 处转场`,
    generator: 'assemble',
    model: 'ffmpeg',
    source: task.id,
  })
  const asset = updated.shots.find((shot) => shot.id === firstShotId)?.assetVersions.find((item) => item.source === task.id)
  if (!asset) throw new AppError('ASSEMBLE_OUTPUT_INVALID', '成片资产回填失败', 500)
  if (prior) {
    await updateProject(task.projectId, {
      shots: updated.shots.map((shot) =>
        shot.id === firstShotId
          ? { ...shot, activeAssetId: prior.activeAssetId, taskStatus: prior.taskStatus, reviewStatus: prior.reviewStatus }
          : shot,
      ),
    })
  }

  const output = {
    relativePath: asset.relativePath,
    mimeType: 'video/mp4',
    fileName: asset.fileName,
    fileSize: asset.fileSize,
    model: 'ffmpeg',
    source: 'assemble',
  }
  await completeExternalTask(task.projectId, task.id, output)
  // 渲后回测提示：只提示不自动跑（渲染任务不该被回测拖长），闭环见 scripts/verify-sync.ts
  log('info', `成片已合成，可运行渲后同步回测校验音画同步：npx tsx scripts/verify-sync.ts ${task.projectId}`, { taskId: task.id, projectId: task.projectId, executor: 'assemble' })
  return { buffer, ...output }
}
