import type { AssetVersion, Shot } from '@/lib/contracts'

/**
 * 成片拼装规划器（纯函数，无 I/O）：
 * 1. buildAssemblePlan：镜头 + 资产 → 段列表 / 接缝列表 / 缺失清单
 * 2. buildFfmpegArgs：计划 + 实测时长 → ffmpeg 参数组（全 cut 走 concat demuxer 快路径，
 *    否则 filter_complex 的 xfade + acrossfade 链）
 */

// ---------- 计划结构 ----------

export type AssembleSegment = {
  shotId: string
  sequence: number
  assetId: string
  relativePath: string
  /** 计划期时长占位（秒，来自镜头时长）；执行期以 ffprobe 实测值覆盖 */
  durationSec: number
}

export type AssembleSeam = {
  fromShotId: string
  toShotId: string
  type: 'cut' | 'xfade'
  presetId: string
  /** 转场重叠时长（毫秒）；cut 恒为 0 */
  durationMs: number
  /** ffmpeg xfade 的 transition 名；cut 为空串 */
  xfadeName: string
  /** 声音桥：负值 = J-cut（下一段声音提前 |x|ms 入场），正值 = L-cut（上一段声音滞后 x ms 收尾），0 = 无桥 */
  audioOffsetMs: number
}

export type AssembleMissing = { shotId: string; sequence: number }

export type AssemblePlan = {
  segments: AssembleSegment[]
  seams: AssembleSeam[]
  missing: AssembleMissing[]
  /** 所有接缝都是纯 cut 且无声音桥 → 可走 concat demuxer 直拼快路径 */
  allCut: boolean
}

// ---------- trn 预设 → ffmpeg xfade 映射 ----------
// 本表是"执行子集"：渲染管线实际消费的映射。完整的"技法→xfade 近似"知识表（含 requiresRenderer
// 标注与近似损失说明）见 lib/library/seam-rules.ts 的 TRANSITION_XFADE_APPROX——两表已收录项的
// xfade 名与时长一致性由 tests/lib/transition-selection.test.ts 校验；本表未收录的 trn-*
// 运行时回退 fade（resolveSeam 兜底），近似升级（如 trn-flip-card→squeezeh）记为遗留项。

/** 语义上就是"切"的转场族：直拼，不做像素级交叉 */
export const CUT_FAMILY = new Set([
  'trn-hard-cut',
  'trn-match-action',
  'trn-graphic-match',
  'trn-color-carry',
  'trn-jump-cut',
  'trn-ma-beat',
])

/** trn 预设 id → xfade transition 名 + 缺省重叠时长（ms，取预设 recommended） */
export const TRN_XFADE: Record<string, { xfade: string; durationMs: number }> = {
  'trn-push': { xfade: 'smoothleft', durationMs: 530 },
  'trn-whip-pan': { xfade: 'slideleft', durationMs: 330 },
  'trn-world-pan': { xfade: 'coverleft', durationMs: 2000 },
  'trn-wipe-mask': { xfade: 'wipeleft', durationMs: 600 },
  'trn-occlusion-wipe': { xfade: 'wipeleft', durationMs: 465 },
  'trn-zoom-through': { xfade: 'zoomin', durationMs: 400 },
  'trn-infinite-zoom': { xfade: 'zoomin', durationMs: 2000 },
  'trn-flash-cut': { xfade: 'fadewhite', durationMs: 265 },
  'trn-dip-black': { xfade: 'fadeblack', durationMs: 1000 },
  'trn-defocus-dissolve': { xfade: 'hblur', durationMs: 1000 },
  'trn-speed-ramp': { xfade: 'fadefast', durationMs: 400 },
  'trn-shape-morph': { xfade: 'circleopen', durationMs: 800 },
  'trn-match-shape': { xfade: 'fade', durationMs: 500 },
  'trn-match-carry': { xfade: 'fade', durationMs: 600 },
  'trn-data-handoff': { xfade: 'fade', durationMs: 800 },
}

const FPS = 30
const DEFAULT_XFADE_MS = 500
/** cut 在混合 filter 链里的表示：单帧级淡化（33ms，与 trn-hard-cut recommended 一致，视觉等同硬切） */
const CUT_SEC = 0.033

// ---------- 资产挑选 ----------

/** 每镜头挑最新可用视频段：active 视频 > 最新 approved 视频 > 最新视频；排除 assemble 自产成片防递归 */
function pickVideoAsset(shot: Shot, versions: AssetVersion[]): AssetVersion | undefined {
  const videos = versions.filter((asset) => asset.kind === 'video' && asset.generator !== 'assemble')
  if (videos.length === 0) return undefined
  const active = videos.find((asset) => asset.id === shot.activeAssetId)
  if (active) return active
  const approved = videos.filter((asset) => asset.reviewStatus === 'approved')
  if (approved.length > 0) return approved[approved.length - 1]
  return videos[videos.length - 1]
}

// ---------- 接缝决策 ----------

function resolveSeam(from: Shot, to: Shot): AssembleSeam {
  const seam = from.motion.seam
  const presetId = seam?.presetId ?? ''
  const bridge = seam?.audioBridge
  const audioOffsetMs =
    bridge && bridge.type !== 'none' && bridge.offsetMs > 0
      ? (bridge.type === 'J' ? -bridge.offsetMs : bridge.offsetMs)
      : 0
  const overlapMs =
    seam?.overlapFrames && seam.overlapFrames > 0 ? Math.round((seam.overlapFrames / FPS) * 1000) : 0

  const base = { fromShotId: from.id, toShotId: to.id, presetId, audioOffsetMs }
  // 切族预设 / 无预设且无重叠帧 → 直拼
  if (CUT_FAMILY.has(presetId) || (!presetId && overlapMs <= 0)) {
    return { ...base, type: 'cut', durationMs: 0, xfadeName: '' }
  }
  const mapped = TRN_XFADE[presetId]
  // 遮罩擦除的 circle 形状换圆形开幕；其余按映射表；无映射回退 fade
  const xfadeName = presetId === 'trn-wipe-mask' && seam?.maskShape === 'circle' ? 'circleopen' : (mapped?.xfade ?? 'fade')
  const durationMs = overlapMs > 0 ? overlapMs : (mapped?.durationMs ?? DEFAULT_XFADE_MS)
  return { ...base, type: 'xfade', durationMs, xfadeName }
}

// ---------- 计划构建 ----------

/**
 * @param shots 项目镜头（按 sequence 排序后处理）
 * @param assets 可选的镜头 id → 资产列表覆盖表；缺省读 shot.assetVersions
 */
export function buildAssemblePlan(shots: Shot[], assets?: Record<string, AssetVersion[]>): AssemblePlan {
  const ordered = [...shots].sort((a, b) => a.sequence - b.sequence)
  const segments: AssembleSegment[] = []
  const missing: AssembleMissing[] = []
  const segmentShots: Shot[] = []
  for (const shot of ordered) {
    const picked = pickVideoAsset(shot, assets?.[shot.id] ?? shot.assetVersions)
    if (!picked) {
      missing.push({ shotId: shot.id, sequence: shot.sequence })
      continue
    }
    segments.push({
      shotId: shot.id,
      sequence: shot.sequence,
      assetId: picked.id,
      relativePath: picked.relativePath,
      durationSec: picked.durationSec && picked.durationSec > 0 ? picked.durationSec : shot.durationSec,
    })
    segmentShots.push(shot)
  }
  const seams: AssembleSeam[] = []
  for (let i = 0; i + 1 < segmentShots.length; i += 1) {
    seams.push(resolveSeam(segmentShots[i], segmentShots[i + 1]))
  }
  const allCut = seams.every((seam) => seam.type === 'cut' && seam.audioOffsetMs === 0)
  return { segments, seams, missing, allCut }
}

// ---------- ffmpeg 参数组装 ----------

export type AssembleFilePaths = {
  /** 与 plan.segments 对齐的输入绝对路径 */
  segments: string[]
  /** 产物 mp4 绝对路径 */
  output: string
  /** concat demuxer 清单文件绝对路径（全 cut 快路径时由执行器写入） */
  concatList: string
  /** 与 segments 对齐的"含音轨"标记；缺省全部视为有音轨 */
  hasAudio?: boolean[]
  /** 输出画幅；提供时 filter 链统一 scale+pad，防各段分辨率不一致导致 xfade 失败 */
  size?: { width: number; height: number }
}

/** concat demuxer 清单内容（单引号按 ffmpeg 规则转义），由执行器写盘 */
export function buildConcatListContent(segmentPaths: string[]): string {
  return segmentPaths.map((p) => `file '${p.replaceAll("'", "'\\''")}'`).join('\n') + '\n'
}

/** 数字 → 参数字符串：毫秒精度足够，固定 3 位小数再去尾零，保证纯函数输出稳定 */
function fmt(value: number): string {
  return String(Math.round(value * 1000) / 1000)
}

/**
 * 生成 ffmpeg 命令参数组（每个 string[] 是一次 ffmpeg 调用的 argv，不含可执行名）。
 * - 全 cut：concat demuxer + 流复制快路径
 * - 含转场：filter_complex 链，视频 xfade 两两串联（offset_k = offset_{k-1} + dur_{k-1} - d_k），
 *   音频 acrossfade 同窗口交叉；J-cut 加宽音频交叉窗 |off| 并给下一段音轨尾部补等长静音保持全局同步，
 *   L-cut 以慢出曲线（c1=esin）近似余韵
 * @param durations 与 plan.segments 对齐的 ffprobe 实测时长（秒）
 */
export function buildFfmpegArgs(plan: AssemblePlan, filePaths: AssembleFilePaths, durations: number[]): string[][] {
  const n = plan.segments.length
  if (n === 0) return []
  if (n === 1) {
    return [['-y', '-i', filePaths.segments[0], '-c', 'copy', '-movflags', '+faststart', filePaths.output]]
  }
  if (plan.allCut) {
    return [['-y', '-f', 'concat', '-safe', '0', '-i', filePaths.concatList, '-c', 'copy', '-movflags', '+faststart', filePaths.output]]
  }

  const hasAudio = filePaths.hasAudio ?? plan.segments.map(() => true)
  const parts: string[] = []

  // 输入归一：统一 fps/时间基/像素格式（可选统一画幅），否则 xfade 会因流参数不齐而失败
  const scalePad = filePaths.size
    ? `scale=${filePaths.size.width}:${filePaths.size.height}:force_original_aspect_ratio=decrease,pad=${filePaths.size.width}:${filePaths.size.height}:(ow-iw)/2:(oh-ih)/2,`
    : ''
  for (let i = 0; i < n; i += 1) {
    parts.push(`[${i}:v]fps=${FPS},${scalePad}settb=AVTB,format=yuv420p[v${i}]`)
  }
  for (let i = 0; i < n; i += 1) {
    // J-cut 加宽了本段与前段的音频交叉窗，为守恒总时长给本段音轨尾部补等长静音
    const inSeam = i > 0 ? plan.seams[i - 1] : undefined
    const jLeadSec = inSeam && inSeam.audioOffsetMs < 0 ? -inSeam.audioOffsetMs / 1000 : 0
    const pad = jLeadSec > 0 ? `,apad=pad_dur=${fmt(jLeadSec)}` : ''
    if (hasAudio[i] !== false) {
      parts.push(`[${i}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo${pad}[a${i}]`)
    } else {
      parts.push(`aevalsrc=0:s=48000:d=${fmt(durations[i] + jLeadSec)},aformat=sample_fmts=fltp:channel_layouts=stereo[a${i}]`)
    }
  }

  let vPrev = 'v0'
  let aPrev = 'a0'
  let offset = 0
  for (let k = 1; k < n; k += 1) {
    const seam = plan.seams[k - 1]
    // 重叠时长夹在 [单帧, 两侧段长一半] 内，防止转场吃穿短段导致 offset 倒挂
    const wanted = seam.type === 'cut' ? CUT_SEC : seam.durationMs / 1000
    const d = Math.max(CUT_SEC, Math.min(wanted, durations[k - 1] / 2, durations[k] / 2))
    offset = Math.max(0, offset + durations[k - 1] - d)
    const transition = seam.type === 'cut' ? 'fade' : seam.xfadeName
    parts.push(`[${vPrev}][v${k}]xfade=transition=${transition}:duration=${fmt(d)}:offset=${fmt(offset)}[vx${k}]`)

    const jLeadSec = seam.audioOffsetMs < 0 ? -seam.audioOffsetMs / 1000 : 0
    const da = Math.max(CUT_SEC, d + jLeadSec)
    const curves = seam.audioOffsetMs > 0 ? ':c1=esin:c2=tri' : ''
    parts.push(`[${aPrev}][a${k}]acrossfade=d=${fmt(da)}${curves}[ax${k}]`)
    vPrev = `vx${k}`
    aPrev = `ax${k}`
  }

  return [[
    '-y',
    ...filePaths.segments.flatMap((p) => ['-i', p]),
    '-filter_complex', parts.join(';'),
    '-map', `[${vPrev}]`, '-map', `[${aPrev}]`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k',
    '-movflags', '+faststart', '-shortest',
    filePaths.output,
  ]]
}
