import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { GenerationTask } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { addAssetFromBuffer } from '@/lib/asset-store'
import { getProject, getProjectDir, updateProject } from '@/lib/project-store'
import { completeExternalTask, type SeamVideoTaskInput } from '@/lib/task-store'
import { resolveInside } from '@/lib/path-safety'
import { buildSeamVideoRequest, type SeamSpecLike } from '@/lib/video-gen-contracts'
import { executeVideoGen } from '@/worker/executors/video-gen'
import { log } from '@/worker/logger'

/** 任务 input 的宽容读取：形状不对时报清晰错误而不是深处崩栈 */
function parseSeamVideoInput(task: GenerationTask): SeamVideoTaskInput {
  const input = task.input as Partial<SeamVideoTaskInput> | undefined
  if (
    !input ||
    input.kind !== 'seam-video' ||
    typeof input.firstFrameAsset !== 'string' ||
    typeof input.lastFrameAsset !== 'string' ||
    typeof input.fromShotId !== 'string' ||
    typeof input.toShotId !== 'string'
  ) {
    throw new AppError('VIDEO_GEN_BAD_INPUT', 'video-gen 任务 input 不是合法的 seam-video 形态（应由 createSeamVideoTask 创建）', 400)
  }
  return input as SeamVideoTaskInput
}

/**
 * seam 转场视频任务薄封装（骨架 executors/video-gen.ts 文件头接线清单第 2 步）：
 * 从任务快照取前后帧资产路径与 seam 契约 → buildSeamVideoRequest 组提示词 → executeVideoGen
 * 提交/轮询/下载 → 产物挂前镜资产版本并还原素材指针（转场视频不顶掉正片素材）→ 自行完结任务。
 */
export async function executeVideoGenTask(task: GenerationTask, context: { signal?: AbortSignal } = {}) {
  const input = parseSeamVideoInput(task)
  const projectDir = getProjectDir(task.projectId)
  const request = buildSeamVideoRequest(
    resolveInside(projectDir, input.firstFrameAsset),
    resolveInside(projectDir, input.lastFrameAsset),
    (input.seam ?? {}) as SeamSpecLike,
    { provider: input.provider, aspectRatio: input.aspectRatio },
  )
  log('info', 'seam 转场视频开始生成', { taskId: task.id, projectId: task.projectId, executor: 'video-gen', provider: input.provider })

  const result = await executeVideoGen(request, {
    signal: context.signal,
    outputDir: resolveInside(projectDir, path.join('video-gen', task.id)),
  })

  // 产物挂前镜资产版本;addAssetFromBuffer 会把 activeAssetId 指到新素材并改写验收状态,
  // 转场视频只是接缝素材、不是该镜正片,追加后立即还原原指针(模式同 assemble 执行器)
  const fromShotId = input.fromShotId
  const project = await getProject(task.projectId)
  const prior = project.shots.find((shot) => shot.id === fromShotId)
  const buffer = await readFile(result.videoPath)
  const fileName = `seam-${input.fromShotId}-to-${input.toShotId}.mp4`
  const updated = await addAssetFromBuffer({
    projectId: task.projectId,
    shotId: fromShotId,
    buffer,
    mimeType: 'video/mp4',
    originalName: fileName,
    prompt: request.prompt,
    generator: 'video-gen',
    model: result.model,
    source: task.id,
  })
  const asset = updated.shots.find((shot) => shot.id === fromShotId)?.assetVersions.find((item) => item.source === task.id)
  if (!asset) throw new AppError('VIDEO_GEN_OUTPUT_INVALID', '转场视频资产回填失败', 500)
  if (prior) {
    await updateProject(task.projectId, {
      shots: updated.shots.map((shot) =>
        shot.id === fromShotId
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
    model: result.model,
    source: 'video-gen',
  }
  await completeExternalTask(task.projectId, task.id, output)
  log('info', `seam 转场视频完成（${result.provider}/${result.model}，${result.durationSec}s，估算 ¥${result.costEstimateCny}）——装配时按 seam 实际过渡时长变速压缩`, { taskId: task.id, projectId: task.projectId, executor: 'video-gen' })
  return { buffer, ...output }
}
