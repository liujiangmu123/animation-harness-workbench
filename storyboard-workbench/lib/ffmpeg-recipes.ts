/**
 * ffmpeg 成片配方生成器（纯函数，只生成不执行）——「最后一公里」的三块积木：
 * 1. buildMixCommand：旁白段（词级时间轴定位）+ BGM（循环铺底 + ducking）+ SFX 提示单 → 一条混音命令
 * 2. buildConcatCommand：镜头视频段 + 转场表 → xfade 拼接骨架（全 cut 可走 concat demuxer 快路径）
 * 3. buildBurnSubCommand：SRT/ASS 字幕烧录（force_style 参数化；.ass 走 ass 滤镜以支持卡拉OK \kf 标签）
 *
 * 与 lib/assemble-plan.ts 的关系：assemble-plan 消费项目 Shot/Seam 契约产出计划，本模块是
 * 不依赖项目契约的底层配方层（供一键出片编排器与外部脚本复用）；xfade 的 offset 链式公式与
 * 重叠夹取纪律与 assemble-plan 保持一致。
 *
 * 参数口径与来源（详见 docs/research/2026-07-20-盲点扫描F-成片组装疆域.md）：
 * - 三轨混音 amix 必须 normalize=0 + dropout_transition=0，否则短输入结束时其余轨音量跳变
 *   （https://ayosec.github.io/ffmpeg-filters-docs/7.1/Filters/Audio/amix.html）
 * - 自动闪避 sidechaincompress：threshold 0.02 / attack 50ms / release 600ms 为口播类内容
 *   的平滑起点（https://ffmpeg-cookbook.com/en/articles/add-bgm/）
 * - 词级窗口确定性 ducking：150ms 渐变沿与渲染端 bgmVolumeAt（remotion/props.ts）同刻度
 * - 响度归一 loudnorm I=-14:TP=-1.5:LRA=11 与 worker/executors/remotion.ts 的 buildLoudnormArgs 同参
 */

// ---------- 输入结构 ----------

/** 旁白段：startMs 为项目绝对时间轴上的入点（词级时间戳同源） */
export type NarrationClipInput = {
  path: string
  startMs: number
  /** 段级增益（dB），缺省 0 */
  gainDb?: number
}

/** BGM 素材：铺底基准增益即 ProjectBgm.gainDb；duck 量走 buildMixCommand 的 duckDb 参数 */
export type BgmTrackInput = {
  path: string
  gainDb?: number
}

/** SFX 提示单条目的可执行形态：素材路径 + 钉帧时刻 + 相对旁白的增益（对应 SfxCue.atMs/gainDb） */
export type SfxClipInput = {
  path: string
  atMs: number
  gainDb?: number
}

export type MixOptions = {
  /** 成片总时长（毫秒）：旁白基轨 pad 到该长度，BGM 循环裁到该长度 */
  totalDurationMs: number
  /** 产物路径（含扩展名；无视频时可给 .m4a） */
  output: string
  /** 提供时视频流原样拷贝进产物（-map 0:v -c:v copy），音频整轨替换 */
  videoPath?: string
  /**
   * 旁白窗口（毫秒，项目绝对时间轴）：提供时 ducking 走确定性音量包络
   * （150ms 渐变沿，精确复刻渲染端 bgmVolumeAt 行为）；缺省走 sidechaincompress 自动闪避。
   */
  duckWindows?: Array<{ startMs: number; endMs: number }>
  /** 尾部响度归一（-14 LUFS 流媒体标准），缺省开启 */
  loudnorm?: boolean
}

// ---------- 公共小工具 ----------

const SAMPLE_RATE = 48000
const AFORMAT = `aresample=${SAMPLE_RATE},aformat=sample_fmts=fltp:channel_layouts=stereo`
/** aloop 按采样数计，size 需给足（< 2^31-1）；2e9 采样 ≈ 11.5 小时 @48kHz */
const ALOOP_SIZE = 2000000000
/** 确定性 ducking 的渐变沿（秒）：与渲染端 bgmVolumeAt 的 150ms 同刻度 */
const DUCK_RAMP_SEC = 0.15

/** 数字 → 参数字符串：毫秒精度足够，固定 3 位小数再去尾零，保证纯函数输出稳定 */
function fmt(value: number): string {
  return String(Math.round(value * 1000) / 1000)
}

/** dB → 线性增益（10^(dB/20)），3 位小数 */
function dbToGain(db: number): number {
  return Math.round(10 ** (db / 20) * 1000) / 1000
}

/**
 * duckDb → sidechaincompress ratio 的近似档位映射。
 * 侧链压缩器无法精确承诺「压低 X dB」（压缩量随旁白响度浮动），按压低深度取压缩比：
 * 需要精确 dB 时应提供 duckWindows 走确定性包络。
 */
export function duckRatioFor(duckDb: number): number {
  const depth = Math.abs(duckDb)
  if (depth <= 6) return 4
  if (depth <= 12) return 8
  if (depth <= 20) return 12
  return 20
}

/**
 * 词级窗口 → volume 音量表达式（梯形包络：窗口内压到 duck 增益，窗口沿 150ms 线性渐变）。
 * 单窗覆盖度 cov = max(0, min(min((t-(S-R))/R, ((E+R)-t)/R), 1))——S 前 R 秒起坡、E 后 R 秒收坡；
 * 多窗取 max 链（ffmpeg 表达式的 min/max 均为二元函数，需嵌套）。
 * 最终增益 = 1 - depth·cov，depth = 1 - 10^(duckDb/20)。
 */
export function buildDuckVolumeExpr(windows: Array<{ startMs: number; endMs: number }>, duckDb: number): string {
  const depth = Math.round((1 - 10 ** (duckDb / 20)) * 1000) / 1000
  const coverages = windows.map(({ startMs, endMs }) => {
    const start = fmt(startMs / 1000)
    const end = fmt(endMs / 1000)
    const ramp = fmt(DUCK_RAMP_SEC)
    return `max(0,min(min((t-(${start}-${ramp}))/${ramp},((${end}+${ramp})-t)/${ramp}),1))`
  })
  const merged = coverages.reduce((acc, cov) => (acc === '' ? cov : `max(${cov},${acc})`), '')
  return `1-${fmt(depth)}*${merged}`
}

// ---------- 1. 三轨混音 ----------

/**
 * 旁白 + BGM + SFX → 一条 ffmpeg 混音命令（argv，不含可执行名）。
 *
 * 滤镜图骨架：
 *   旁白段: [i:a] 归一 → adelay 到词级入点 → volume → n 段 amix(normalize=0) → apad+atrim 到总长 [nar]
 *   BGM:   [j:a] 归一 → aloop 无限循环 → atrim 到总长 → volume(gainDb)
 *          → duckWindows ? volume='包络表达式':eval=frame : [nar] asplit 出侧链 → sidechaincompress
 *   SFX:   [k:a] 归一 → adelay=atMs → volume(gainDb)
 *   总混:  amix=duration=first:dropout_transition=0:normalize=0（first = 已 pad 到总长的旁白基轨）
 *   收尾:  loudnorm I=-14:TP=-1.5:LRA=11（可关）
 *
 * @param duckDb 旁白在场时 BGM 压低量（负 dB，语义同 ProjectBgm.duckDb）
 */
export function buildMixCommand(
  narration: NarrationClipInput[],
  bgm: BgmTrackInput | undefined,
  sfx: SfxClipInput[],
  duckDb: number,
  options: MixOptions,
): string[] {
  const totalSec = options.totalDurationMs / 1000
  if (options.totalDurationMs <= 0) return []
  if (narration.length === 0 && !bgm && sfx.length === 0) return []

  const inputs: string[] = []
  if (options.videoPath) inputs.push(options.videoPath)
  const narBase = inputs.length
  inputs.push(...narration.map((clip) => clip.path))
  const bgmIndex = bgm ? inputs.length : -1
  if (bgm) inputs.push(bgm.path)
  const sfxBase = inputs.length
  inputs.push(...sfx.map((clip) => clip.path))

  const parts: string[] = []

  // 旁白基轨：各段定位后合并，pad+trim 到总长（作为总混 duration=first 的时长基准）
  const narPad = `apad=whole_dur=${fmt(totalSec)},atrim=0:${fmt(totalSec)}`
  if (narration.length > 0) {
    narration.forEach((clip, i) => {
      const delay = Math.max(0, Math.round(clip.startMs))
      parts.push(`[${narBase + i}:a]${AFORMAT},adelay=${delay}|${delay},volume=${fmt(clip.gainDb ?? 0)}dB[n${i}]`)
    })
    if (narration.length === 1) {
      parts.push(`[n0]${narPad}[nar]`)
    } else {
      const labels = narration.map((_, i) => `[n${i}]`).join('')
      parts.push(
        `${labels}amix=inputs=${narration.length}:duration=longest:dropout_transition=0:normalize=0,${narPad}[nar]`,
      )
    }
  } else {
    // 无旁白时以静音源作时长基准轨（ducking 自动失效）
    parts.push(`anullsrc=channel_layout=stereo:sample_rate=${SAMPLE_RATE},atrim=0:${fmt(totalSec)}[nar]`)
  }

  // BGM：循环铺底 → 基准增益 → ducking（确定性包络 / 侧链压缩二选一）
  const mixInputs: string[] = []
  const useSidechain = Boolean(bgm) && narration.length > 0 && !options.duckWindows
  if (bgm) {
    const gain = `volume=${fmt(bgm.gainDb ?? 0)}dB`
    const bed = `[${bgmIndex}:a]${AFORMAT},aloop=loop=-1:size=${ALOOP_SIZE},atrim=0:${fmt(totalSec)},${gain}`
    if (options.duckWindows && options.duckWindows.length > 0) {
      parts.push(`${bed},volume='${buildDuckVolumeExpr(options.duckWindows, duckDb)}':eval=frame[bgmduck]`)
      mixInputs.push('[nar]', '[bgmduck]')
    } else if (useSidechain) {
      parts.push(`${bed}[bgm0]`)
      parts.push(`[nar]asplit=2[narmix][sc]`)
      parts.push(
        `[bgm0][sc]sidechaincompress=threshold=0.02:ratio=${duckRatioFor(duckDb)}:attack=50:release=600[bgmduck]`,
      )
      mixInputs.push('[narmix]', '[bgmduck]')
    } else {
      parts.push(`${bed}[bgm0]`)
      mixInputs.push('[nar]', '[bgm0]')
    }
  } else {
    mixInputs.push('[nar]')
  }

  // SFX：钉帧定位 + 相对增益
  sfx.forEach((clip, i) => {
    const delay = Math.max(0, Math.round(clip.atMs))
    parts.push(`[${sfxBase + i}:a]${AFORMAT},adelay=${delay}|${delay},volume=${fmt(clip.gainDb ?? 0)}dB[fx${i}]`)
    mixInputs.push(`[fx${i}]`)
  })

  // 总混与响度归一
  const finalLabel = options.loudnorm === false ? '[aout]' : '[mix]'
  if (mixInputs.length === 1) {
    // 单轨无需 amix：直接改标签（anull 是恒等滤镜）
    parts.push(`${mixInputs[0]}anull${finalLabel}`)
  } else {
    parts.push(
      `${mixInputs.join('')}amix=inputs=${mixInputs.length}:duration=first:dropout_transition=0:normalize=0${finalLabel}`,
    )
  }
  if (options.loudnorm !== false) parts.push(`[mix]loudnorm=I=-14:TP=-1.5:LRA=11[aout]`)

  const args = ['-y', ...inputs.flatMap((p) => ['-i', p]), '-filter_complex', parts.join(';')]
  if (options.videoPath) args.push('-map', '0:v', '-c:v', 'copy')
  args.push('-map', '[aout]', '-c:a', 'aac', '-b:a', '192k', '-ar', String(SAMPLE_RATE))
  args.push('-movflags', '+faststart', options.output)
  return args
}

// ---------- 2. xfade 拼接骨架 ----------

export type ConcatSegmentInput = {
  path: string
  /** ffprobe 实测时长（秒） */
  durationSec: number
}

/** 接缝：xfade 为 ffmpeg xfade transition 名（'cut' 或 durationMs<=0 视为硬切） */
export type ConcatTransitionInput = {
  xfade: string
  durationMs: number
}

export type ConcatOptions = {
  output: string
  /** 全 cut 时提供 → 走 concat demuxer 流复制快路径（清单文件由调用方写盘） */
  concatListPath?: string
  /** 统一画幅：防各段分辨率不一致导致 xfade 失败 */
  size?: { width: number; height: number }
  fps?: number
}

const DEFAULT_FPS = 30
/** cut 在混合滤镜链里的表示：单帧级淡化（33ms，视觉等同硬切），口径同 lib/assemble-plan.ts */
const CUT_SEC = 0.033

function isCut(transition: ConcatTransitionInput | undefined): boolean {
  return !transition || transition.xfade === 'cut' || transition.durationMs <= 0
}

/**
 * 镜头段 + 转场表 → ffmpeg 拼接命令（argv）。
 * - 全 cut 且给了 concatListPath：concat demuxer + 流复制快路径；
 * - 否则 filter_complex：各段 fps/settb/format（可选 scale+pad）归一后 xfade 两两串联，
 *   offset_k = offset_{k-1} + dur_{k-1} - d_k（重叠吃的是前段真实时长——handle 余量须在素材内预留），
 *   音频 acrossfade 同窗交叉；重叠时长夹在 [单帧, 两侧段长一半] 防吃穿短段。
 * @param transitions 与段间隙对齐（长度 = segments.length - 1；短缺的间隙按 cut 处理）
 */
export function buildConcatCommand(
  segments: ConcatSegmentInput[],
  transitions: ConcatTransitionInput[],
  options: ConcatOptions,
): string[] {
  const n = segments.length
  if (n === 0) return []
  if (n === 1) {
    return ['-y', '-i', segments[0].path, '-c', 'copy', '-movflags', '+faststart', options.output]
  }
  const allCut = segments.slice(1).every((_, k) => isCut(transitions[k]))
  if (allCut && options.concatListPath) {
    return ['-y', '-f', 'concat', '-safe', '0', '-i', options.concatListPath, '-c', 'copy', '-movflags', '+faststart', options.output]
  }

  const fps = options.fps ?? DEFAULT_FPS
  const scalePad = options.size
    ? `scale=${options.size.width}:${options.size.height}:force_original_aspect_ratio=decrease,pad=${options.size.width}:${options.size.height}:(ow-iw)/2:(oh-ih)/2,`
    : ''
  const parts: string[] = []
  for (let i = 0; i < n; i += 1) {
    parts.push(`[${i}:v]fps=${fps},${scalePad}settb=AVTB,format=yuv420p[v${i}]`)
    parts.push(`[${i}:a]${AFORMAT}[a${i}]`)
  }

  let vPrev = 'v0'
  let aPrev = 'a0'
  let offset = 0
  for (let k = 1; k < n; k += 1) {
    const transition = transitions[k - 1]
    const wanted = isCut(transition) ? CUT_SEC : transition.durationMs / 1000
    const d = Math.max(CUT_SEC, Math.min(wanted, segments[k - 1].durationSec / 2, segments[k].durationSec / 2))
    offset = Math.max(0, offset + segments[k - 1].durationSec - d)
    const name = isCut(transition) ? 'fade' : transition.xfade
    parts.push(`[${vPrev}][v${k}]xfade=transition=${name}:duration=${fmt(d)}:offset=${fmt(offset)}[vx${k}]`)
    parts.push(`[${aPrev}][a${k}]acrossfade=d=${fmt(d)}[ax${k}]`)
    vPrev = `vx${k}`
    aPrev = `ax${k}`
  }

  return [
    '-y',
    ...segments.flatMap((segment) => ['-i', segment.path]),
    '-filter_complex', parts.join(';'),
    '-map', `[${vPrev}]`, '-map', `[${aPrev}]`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k',
    '-movflags', '+faststart', '-shortest',
    options.output,
  ]
}

// ---------- 3. 字幕烧录 ----------

export type BurnSubStyle = {
  fontName?: string
  fontSize?: number
  /** #RRGGBB（转 ASS &H00BBGGRR） */
  primaryColorHex?: string
  outlineColorHex?: string
  /** 描边像素 */
  outline?: number
  /** 底边距（像素） */
  marginV?: number
  /** ASS 九宫格对齐（2 = 底部居中） */
  alignment?: number
}

export type BurnSubIo = {
  input: string
  output: string
}

/**
 * #RRGGBB → ASS 颜色 &H00BBGGRR（BGR 序 + 前置 alpha 00）。
 * 来源：ASS 规格 / https://www.ffmpeg-micro.com/blog/ffmpeg-subtitles-filter-guide
 */
export function hexToAssColor(hex: string): string {
  const matched = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim())
  if (!matched) return '&H00FFFFFF'
  const rr = matched[1].slice(0, 2)
  const gg = matched[1].slice(2, 4)
  const bb = matched[1].slice(4, 6)
  return `&H00${bb}${gg}${rr}`.toUpperCase()
}

/**
 * 滤镜参数内文件路径转义：反斜杠统一正斜杠（Windows），冒号转 \:（滤镜参数分隔符），
 * 单引号按 ffmpeg 引号规则断开重接（'\''，与 concat 清单同法）。调用方包裹在 '...' 内。
 */
export function escapeFilterPath(p: string): string {
  return p.replaceAll('\\', '/').replaceAll(':', '\\:').replaceAll("'", "'\\''")
}

/** force_style 串（ASS 样式覆盖键值，逗号分隔）；未提供任何字段返回空串 */
export function buildForceStyle(style: BurnSubStyle): string {
  const entries: string[] = []
  if (style.fontName) entries.push(`FontName=${style.fontName}`)
  if (style.fontSize !== undefined) entries.push(`FontSize=${style.fontSize}`)
  if (style.primaryColorHex) entries.push(`PrimaryColour=${hexToAssColor(style.primaryColorHex)}`)
  if (style.outlineColorHex) entries.push(`OutlineColour=${hexToAssColor(style.outlineColorHex)}`)
  if (style.outline !== undefined) entries.push(`Outline=${style.outline}`)
  if (style.alignment !== undefined) entries.push(`Alignment=${style.alignment}`)
  if (style.marginV !== undefined) entries.push(`MarginV=${style.marginV}`)
  return entries.join(',')
}

/**
 * 字幕烧录命令（argv）。
 * - .ass → ass 滤镜：完整渲染 \kf 卡拉OK逐词填色等高级标签（subtitles 滤镜对 SRT 之外的
 *   复杂样式还原不如 ass 滤镜；词级卡拉OK成片路径 = 词表 → .ass{\kf} → 本命令）；
 *   .ass 自带样式即真相，不叠加 force_style。
 * - 其余（SRT）→ subtitles 滤镜 + force_style 参数化样式。
 * 来源：https://ffmpeg-cookbook.com/en/articles/subtitles/
 * 视频重编码（烧录必须），音频流原样拷贝。
 */
export function buildBurnSubCommand(subPath: string, style: BurnSubStyle, io: BurnSubIo): string[] {
  const escaped = escapeFilterPath(subPath)
  let filter: string
  if (subPath.toLowerCase().endsWith('.ass')) {
    filter = `ass=filename='${escaped}'`
  } else {
    const forceStyle = buildForceStyle(style)
    filter = `subtitles=filename='${escaped}'${forceStyle ? `:force_style='${forceStyle}'` : ''}`
  }
  return [
    '-y', '-i', io.input,
    '-vf', filter,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
    '-c:a', 'copy',
    '-movflags', '+faststart',
    io.output,
  ]
}
