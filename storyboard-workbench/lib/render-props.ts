/**
 * 渲染 props 构建的共享通路：worker 离线渲染与浏览器 @remotion/player 实时预览共用。
 * 原则「预览即所渲」——Shot → RenderScene 的字段映射只存在于 buildSceneProp 一处，
 * 两端只在“资源地址如何解析”上分叉：
 * - worker（Node）：图片/配音内联 data URL、视频转 file://（见 worker/executors/remotion.ts）；
 * - 浏览器：走 /api/projects/:id/assets/:assetId 静态服务（preview* 系列函数）。
 * 本文件必须保持浏览器安全：禁止 import 任何 Node 内置模块。
 */

import type { AssetVersion, BeatEvent, ProjectBackground, ProjectColorScript, Shot, ShotEnergy, ShotMotion, ShotNarration } from '@/lib/contracts'
import { assetUrl } from '@/lib/api-client'
import { COLOR_ARC_TEMPLATES, computeShotGrade } from '@/lib/color-script'

/** 图片素材内联为 data URL 的上限（worker 侧），超限降级为无素材排版；预览端按记录的 fileSize 同口径降级 */
export const MAX_IMAGE_BYTES = 15 * 1024 * 1024

/** 配音音频内联为 data URL 的上限（约 4 分钟 wav / 25 分钟 mp3），超限降级为无声渲染；预览端同口径 */
export const MAX_AUDIO_BYTES = 25 * 1024 * 1024

export type RenderAssetProp = { kind: 'image' | 'video' | 'svg'; src: string; durationSec?: number }

/** 归一化前的 RenderScene 快照（组合端 normalizeScenes 再做防御性归一化） */
export type RenderSceneProp = {
  scriptText: string
  visualPrompt: string
  durationSec: number
  rollType: string
  sequence?: number
  asset?: RenderAssetProp
  /** 该镜头引用的信源标题；单镜头预览/渲染不带（避免多出片尾来源页），成片渲染才聚合 */
  sources?: string[]
  /** 镜头运动编排快照（含 seam 接缝规格） */
  motion?: ShotMotion
  /** 配音快照（时长/尾部余量/词级时间戳），组合端据此覆盖时长并做逐词字幕 */
  narration?: ShotNarration
  /** 配音音频地址：worker 侧为 data URL，浏览器预览为 HTTP 资产路由；缺失时该景无声 */
  narrationSrc?: string
  /** 节拍事件快照，组合端 sanitizeBeats 再做归一化 */
  beats?: BeatEvent[]
  /** 镜头能量档快照（Shot.energy 显式标注），组合端 sanitizeEnergy 归一化后驱动タメツメ/止め絵/缓动人格 */
  energy?: ShotEnergy
  /** 全片色彩脚本编译出的本镜调色滤镜（CSS filter 串），组合端 sanitizeColorGrade 归一化后套在场景容器上 */
  colorGrade?: string
  /** 背景板（两层素材模型的沉淀层）：背景层垫底静置，asset 作为前景层叠加（透明底 SVG / 局部元素） */
  background?: RenderAssetProp
}

/** 镜头的激活素材版本：activeAssetId 优先，兜底最新一版（两端同口径） */
export function activeAssetOf(shot: Shot): AssetVersion | undefined {
  return shot.assetVersions.find((asset) => asset.id === shot.activeAssetId) ?? shot.assetVersions.at(-1)
}

/** 项目风格快照（palette/fonts/rendering 子集），组合端 normalizeStyle 做防御性归一化 */
export function styleRenderProp(value: unknown): Record<string, unknown> | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const style: Record<string, unknown> = {}
  if (raw.palette && typeof raw.palette === 'object') style.palette = raw.palette
  if (raw.fonts && typeof raw.fonts === 'object') style.fonts = raw.fonts
  if (raw.rendering && typeof raw.rendering === 'object') style.rendering = raw.rendering
  return Object.keys(style).length > 0 ? style : undefined
}

/**
 * shot.science（或原始 JSON 的宽容形状）→ 信源标题列表：
 * 字符串条目取 trim 非空；对象条目 title 优先、url 兜底。空列表返回 undefined。
 */
export function sourceTitlesOf(science: unknown): string[] | undefined {
  if (!science || typeof science !== 'object') return undefined
  const list = (science as Record<string, unknown>).sources
  if (!Array.isArray(list)) return undefined
  const titles: string[] = []
  for (const entry of list) {
    if (typeof entry === 'string') {
      if (entry.trim()) titles.push(entry.trim())
      continue
    }
    if (entry && typeof entry === 'object') {
      const record = entry as Record<string, unknown>
      const title = typeof record.title === 'string' ? record.title.trim() : ''
      const url = typeof record.url === 'string' ? record.url.trim() : ''
      if (title) titles.push(title)
      else if (url) titles.push(url)
    }
  }
  return titles.length > 0 ? titles : undefined
}

/** buildSceneProp 的已解析资源：由调用端按各自运行时解析好地址后传入 */
export type ResolvedSceneAssets = {
  asset?: RenderAssetProp
  narrationSrc?: string
  sources?: string[]
  /** 全片色彩脚本编译出的本镜 CSS filter（colorGradeForShot 产物） */
  colorGrade?: string
  /** 背景板已解析地址（previewBackgroundProp / worker buildBackgroundProp 产物） */
  background?: RenderAssetProp
}

/**
 * 全片色彩脚本 → 本镜调色滤镜（两端共用，纯函数零 IO）：
 * project.colorScript.templateId 命中 COLOR_ARC_TEMPLATES 时按镜头位置编译 CSS filter；
 * 未启用色彩脚本 / 模板 id 未知 / 编译出恒等滤镜（空串）时返回 undefined，渲染行为与现状一致。
 */
export function colorGradeForShot(
  colorScript: ProjectColorScript | undefined,
  shotIndex: number,
  shotCount: number,
): string | undefined {
  const templateId = colorScript?.templateId
  if (!templateId) return undefined
  const template = COLOR_ARC_TEMPLATES.find((item) => item.id === templateId)
  if (!template) return undefined
  const grade = computeShotGrade(template, shotIndex, shotCount)
  return grade.cssFilter || undefined
}

/**
 * Shot + 已解析资源地址 → RenderScene 快照。
 * 这是两端唯一的字段映射点：worker 成片渲染与浏览器实时预览都必须经过这里，
 * 保证「编辑器看到的」与「渲染器吃到的」字段集合永远一致。
 */
export function buildSceneProp(shot: Shot, resolved: ResolvedSceneAssets = {}): RenderSceneProp {
  return {
    scriptText: shot.scriptText,
    visualPrompt: shot.visualPrompt,
    durationSec: shot.durationSec,
    rollType: shot.rollType,
    sequence: shot.sequence,
    asset: resolved.asset,
    sources: resolved.sources,
    motion: shot.motion,
    narration: shot.narration,
    narrationSrc: resolved.narrationSrc,
    beats: shot.beats,
    energy: shot.energy,
    colorGrade: resolved.colorGrade,
    background: resolved.background,
  }
}

/**
 * 浏览器端素材解析：激活素材 → HTTP 资产路由地址。
 * 降级条件与 worker 的 buildAssetProp 对齐：
 * - skipRemotionGenerated 时跳过本执行器生成的历史版本（避免“卡片套卡片”）；
 * - 图片超过内联上限时 worker 会降级为无素材排版，预览按记录的 fileSize 同口径降级；
 * - 非图片/视频类型返回 undefined 走无素材排版。
 * 与 worker 的差异：文件是否真实存在无法在浏览器侧预检，404 由 Player 的错误边界兜底。
 */
export function previewAssetProp(
  projectId: string,
  shot: Shot,
  options: { skipRemotionGenerated: boolean },
): RenderAssetProp | undefined {
  const asset = activeAssetOf(shot)
  if (!asset) return undefined
  if (options.skipRemotionGenerated && asset.generator === 'remotion') return undefined
  // SVG 矢量素材走独立通道：内联渲染 + 分层帧驱动动画（svg-layer.tsx），不走位图 Ken Burns
  if (asset.mimeType === 'image/svg+xml') {
    if (asset.fileSize > MAX_IMAGE_BYTES) return undefined
    return { kind: 'svg', src: assetUrl(projectId, asset.id) }
  }
  if (asset.mimeType.startsWith('image/')) {
    if (asset.fileSize > MAX_IMAGE_BYTES) return undefined
    return { kind: 'image', src: assetUrl(projectId, asset.id) }
  }
  if (asset.mimeType.startsWith('video/')) {
    return { kind: 'video', src: assetUrl(projectId, asset.id), durationSec: asset.durationSec }
  }
  return undefined
}

/**
 * 浏览器端背景板解析：shot.backgroundId → 项目背景列表 → HTTP 文件路由地址。
 * 判据与 worker 的 buildBackgroundProp 对齐：条目存在、图片类 MIME、不超内联上限；
 * 任一不满足返回 undefined，该景回落单层素材渲染（行为与无背景板时一致）。
 */
export function previewBackgroundProp(
  projectId: string,
  shot: Shot,
  backgrounds: ProjectBackground[] | undefined,
): RenderAssetProp | undefined {
  const backgroundId = shot.backgroundId ?? ''
  if (!backgroundId || !backgrounds?.length) return undefined
  const background = backgrounds.find((item) => item.id === backgroundId)
  if (!background) return undefined
  if (background.fileSize > MAX_IMAGE_BYTES) return undefined
  const src = `/api/projects/${projectId}/backgrounds/${background.id}`
  if (background.mimeType === 'image/svg+xml') return { kind: 'svg', src }
  if (background.mimeType.startsWith('image/')) return { kind: 'image', src }
  return undefined
}

/**
 * 浏览器端配音解析：narration.assetId → HTTP 音频地址。
 * 与 worker 的 narrationSrcOf 同判据：资产存在、mimeType 为 audio/*、不超内联上限；
 * 任一不满足返回 undefined，该景照常无声预览。
 */
export function previewNarrationSrc(
  projectId: string,
  shot: Shot,
  narration: ShotNarration | undefined = shot.narration,
): string | undefined {
  const assetId = narration?.assetId ?? ''
  if (!assetId) return undefined
  const asset = shot.assetVersions.find((item) => item.id === assetId)
  if (!asset || !asset.mimeType.startsWith('audio/')) return undefined
  if (asset.fileSize > MAX_AUDIO_BYTES) return undefined
  return assetUrl(projectId, asset.id)
}

/**
 * 浏览器端单镜预览 scene：与 worker 单镜头渲染分支完全同构——
 * skipRemotionGenerated=true、不带 sources（单镜不出片尾来源页）、narration 取镜头自身快照。
 * worker 单镜头分支的 input 本就是任务创建时的 shot 快照，因此对同一 shot 状态两端产出一致。
 */
export function buildShotPreviewScene(
  projectId: string,
  shot: Shot,
  colorGrade?: string,
  backgrounds?: ProjectBackground[],
): RenderSceneProp {
  return buildSceneProp(shot, {
    asset: previewAssetProp(projectId, shot, { skipRemotionGenerated: true }),
    narrationSrc: previewNarrationSrc(projectId, shot),
    colorGrade,
    background: previewBackgroundProp(projectId, shot, backgrounds),
  })
}

/**
 * 画幅 → 合成尺寸。与 remotion/Root.tsx 的 dimensions 同表（Root 归属并行代理不可动，
 * 两处如需调整必须同步；预览端 Player 不消费 Composition 注册，需要显式尺寸）。
 */
export function compositionDimensions(ratio: string): { width: number; height: number } {
  if (ratio === '16:9') return { width: 1920, height: 1080 }
  if (ratio === '1:1') return { width: 1080, height: 1080 }
  if (ratio === '4:3') return { width: 1440, height: 1080 }
  if (ratio === '4:5') return { width: 1080, height: 1350 }
  return { width: 1080, height: 1920 }
}
