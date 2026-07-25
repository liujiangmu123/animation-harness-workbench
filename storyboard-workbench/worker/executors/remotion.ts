import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import type { BeatEvent, GenerationTask, MotionEnergy, Project, Shot, ShotMotion, ShotNarration } from '@/lib/contracts'
import { getProject, getProjectDir, getProjectFile, readJson, readStyleMeta } from '@/lib/project-store'
import { BUILTIN_MOTION_PRESETS } from '@/lib/library/motion-seeds'
import { resolveInside } from '@/lib/path-safety'
// Shot → RenderScene 的字段映射/降级阈值统一在 lib/render-props(与浏览器 @remotion/player 预览共用,预览即所渲)
import {
  MAX_AUDIO_BYTES,
  MAX_IMAGE_BYTES,
  activeAssetOf,
  buildSceneProp,
  colorGradeForShot,
  sourceTitlesOf,
  styleRenderProp as styleProp,
  type RenderAssetProp,
  type RenderSceneProp,
} from '@/lib/render-props'
import { normalizeScenes } from '@/remotion/props'
import { spawnChecked } from '@/worker/executors/process'

/** 任务输入里的运动快照:形状不对时丢弃,由组合端默认值兜底 */
function motionProp(value: unknown): ShotMotion | undefined {
  if (!value || typeof value !== 'object') return undefined
  return value as ShotMotion
}

// ---------- props 组装纯函数区(无 IO,供 tests/lib/remotion-executor-props.test.ts 直接断言) ----------

/** 内置预设 id → 能量档查表(模块级建一次;自定义 cus- 预设不在表内,查不到回退渲染端启发式) */
const PRESET_ENERGY = new Map<string, MotionEnergy>(
  BUILTIN_MOTION_PRESETS.map((preset) => [preset.id, preset.energy]),
)

const ENERGY_RANK: Record<MotionEnergy, number> = { calm: 0, medium: 1, high: 2 }

/**
 * 镜头运动的能量档裁决(纯查表):取 entrance/emphasis/exit/camera 四个预设 id
 * 在内置预设库里命中的最高能量档(calm < medium < high)。
 * 全部未命中(空 id/未知 id/自定义预设)返回 undefined——渲染端保持既有启发式推断,旧数据逐帧不变。
 */
export function motionEnergyOf(motion: ShotMotion | undefined): MotionEnergy | undefined {
  if (!motion) return undefined
  let best: MotionEnergy | undefined
  for (const id of [motion.entrance, motion.emphasis, motion.exit, motion.camera]) {
    const energy = id ? PRESET_ENERGY.get(id) : undefined
    if (!energy) continue
    if (!best || ENERGY_RANK[energy] > ENERGY_RANK[best]) best = energy
  }
  return best
}

/** 容错读取 science.narrativeRole(合法性裁决在渲染端 sanitizeNarrativeRole,worker 只透传非空字符串) */
export function narrativeRoleOf(science: unknown): string | undefined {
  if (!science || typeof science !== 'object') return undefined
  const role = (science as Record<string, unknown>).narrativeRole
  return typeof role === 'string' && role.trim() ? role.trim() : undefined
}

/**
 * 任务 cast 快照 → 渲染 props 子集:克制原则,渲染端只出姓名标签,
 * appearance/wardrobe/traits 等提示词域字段一律剥除(顺带控制 props.json 体积)。
 * 非数组/全坏条目返回 undefined,props 不带 cast 键。
 */
export function castProp(value: unknown): Array<{ name: string; role: string }> | undefined {
  if (!Array.isArray(value)) return undefined
  const cast: Array<{ name: string; role: string }> = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const raw = item as Record<string, unknown>
    const name = typeof raw.name === 'string' ? raw.name.trim() : ''
    if (!name) continue
    cast.push({ name, role: typeof raw.role === 'string' ? raw.role.trim() : '' })
  }
  return cast.length > 0 ? cast : undefined
}

/** 一景的组装原料:buildSceneProp 产物 + 该镜的 science/cast 快照(容错宽容形状) */
export type SceneAssembly = {
  scene: RenderSceneProp
  /** shot.science 快照(narrativeRole 从中提取;缺失/坏形状时该景不带角标) */
  science?: unknown
  /** 任务 input.cast 快照(TaskCastMemberSchema[] 的宽容形状;final-render 任务 input 无此字段) */
  cast?: unknown
}

export type BuildRemotionPropsInput = {
  title: string
  aspectRatio: string
  scenes: SceneAssembly[]
  /** 任务 input.style 快照(任务创建时的 style.json 冻结版,优先生效) */
  inputStyle?: unknown
  /** style.json 兜底快照(readStyleMeta 结果;input 无 style 的旧任务由此接上项目风格) */
  fallbackStyle?: unknown
  /** 项目 BGM(仅 final-render 传入) */
  bgm?: { src: string; gainDb: number; duckDb: number }
}

/**
 * 渲染 props 组装(纯函数,executeRemotion 与测试共用同一实现):
 * - 每景 motion 补 energy(motionEnergyOf 查预设库;motion 已带显式 energy 时不覆盖);
 * - seam 随 motion 原样透传(buildSceneProp 已含,此处不再触碰);
 * - science.narrativeRole / cast 以克制子集挂到景上(缺失时不加键,旧 props 形状不变);
 * - style 取 input.style,缺席时回落 style.json 快照(两者皆无时 props 不带 style);
 * - 预跑 normalizeScenes 收集归一化告警(如配音时长覆盖 durationSec)随 props 留档。
 * 新增字段全部为小型结构化数据(字符串枚举/短名单),props.json 体积增量可忽略
 * (大字段仍只有素材 data URL,维持现有 15MB/25MB 内联上限策略)。
 */
export function buildRemotionProps(input: BuildRemotionPropsInput): {
  props: Record<string, unknown>
  warnings: string[]
} {
  const scenes = input.scenes.map(({ scene, science, cast }) => {
    const enriched: Record<string, unknown> = { ...scene }
    const motion = scene.motion
    if (motion) {
      const explicit = (motion as { energy?: unknown }).energy
      const energy = explicit === undefined ? motionEnergyOf(motion) : undefined
      if (energy) enriched.motion = { ...motion, energy }
    }
    const narrativeRole = narrativeRoleOf(science)
    if (narrativeRole) enriched.narrativeRole = narrativeRole
    const castMembers = castProp(cast)
    if (castMembers) enriched.cast = castMembers
    return enriched
  })
  const style = styleProp(input.inputStyle) ?? styleProp(input.fallbackStyle)
  const warnings: string[] = []
  normalizeScenes(scenes, { warnings })
  return {
    props: {
      title: input.title,
      aspectRatio: input.aspectRatio,
      scenes,
      style,
      bgm: input.bgm,
      ...(warnings.length > 0 ? { warnings } : {}),
    },
    warnings,
  }
}

/** 配音快照容错读取:形状不对时丢弃,组合端 sanitizeNarration 兜底 */
function narrationProp(value: unknown): ShotNarration | undefined {
  if (!value || typeof value !== 'object') return undefined
  return value as ShotNarration
}

function beatsProp(value: unknown): BeatEvent[] | undefined {
  return Array.isArray(value) ? (value as BeatEvent[]) : undefined
}

/**
 * narration.assetId → 音频 data URL:与图片素材同机制内联进 props
 * (Remotion 渲染器的音频资产只接受 data:/http(s),file:// 仅视频帧提取可用)。
 * 资产缺失/越界/非音频/超限时返回 undefined,该景照常无声渲染。
 */
async function narrationSrcOf(
  projectDir: string,
  shot: Shot | undefined,
  narration: ShotNarration | undefined,
): Promise<string | undefined> {
  const assetId = narration?.assetId ?? ''
  if (!assetId || !shot) return undefined
  const asset = shot.assetVersions.find((item) => item.id === assetId)
  if (!asset || !asset.mimeType.startsWith('audio/')) return undefined
  try {
    const absolute = resolveInside(projectDir, asset.relativePath)
    if (!existsSync(absolute)) return undefined
    const info = await stat(absolute)
    if (info.size > MAX_AUDIO_BYTES) return undefined
    const buffer = await readFile(absolute)
    return `data:${asset.mimeType};base64,${buffer.toString('base64')}`
  } catch {
    return undefined
  }
}

/** 项目 BGM → 渲染 props:文件缺失/越界时返回 undefined,成片照常无配乐 */
function bgmProp(projectDir: string, project: Project): { src: string; gainDb: number; duckDb: number } | undefined {
  const bgm = project.bgm
  if (!bgm?.relativePath) return undefined
  try {
    const absolute = resolveInside(projectDir, bgm.relativePath)
    if (!existsSync(absolute)) return undefined
    return { src: pathToFileURL(absolute).href, gainDb: bgm.gainDb, duckDb: bgm.duckDb }
  } catch {
    return undefined
  }
}

/**
 * loudnorm 后处理命令(EBU R128 归一到 -14 LUFS 流媒体标准):
 * 视频流原样拷贝,音频重编码 aac;loudnorm 内部上采样到 192kHz,输出显式回 48kHz。
 * 导出为纯函数供测试拼装校验(mock spawn 不真跑 ffmpeg)。
 */
export function buildLoudnormArgs(input: string, output: string): string[] {
  return [
    '-y',
    '-i', input,
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-ar', '48000',
    output,
  ]
}

/**
 * 把镜头的激活素材转成组合可用的 props:
 * - 图片:读文件转 data URL(≤15MB);
 * - 视频:转 file:// 绝对地址,由 <OffthreadVideo> 播放;
 * - 解析失败/文件缺失/类型未知:返回 undefined,组合走无素材排版。
 */
async function buildAssetProp(
  projectDir: string,
  shot: Shot,
  options: { skipRemotionGenerated: boolean },
): Promise<RenderAssetProp | undefined> {
  const asset = activeAssetOf(shot)
  if (!asset) return undefined
  // 单镜头重渲时跳过本执行器自己生成的历史版本,避免"卡片套卡片"
  if (options.skipRemotionGenerated && asset.generator === 'remotion') return undefined
  let absolute: string
  try {
    absolute = resolveInside(projectDir, asset.relativePath)
  } catch {
    return undefined
  }
  if (!existsSync(absolute)) return undefined
  // SVG 矢量素材：data URL 内联（组件侧同步解码出源码做内联分层动画），kind 标记 svg 走独立渲染通道
  if (asset.mimeType === 'image/svg+xml') {
    try {
      const info = await stat(absolute)
      if (info.size > MAX_IMAGE_BYTES) return undefined
      const buffer = await readFile(absolute)
      return { kind: 'svg', src: `data:image/svg+xml;base64,${buffer.toString('base64')}` }
    } catch {
      return undefined
    }
  }
  if (asset.mimeType.startsWith('image/')) {
    try {
      const info = await stat(absolute)
      if (info.size > MAX_IMAGE_BYTES) return undefined
      const buffer = await readFile(absolute)
      return { kind: 'image', src: `data:${asset.mimeType};base64,${buffer.toString('base64')}` }
    } catch {
      return undefined
    }
  }
  if (asset.mimeType.startsWith('video/')) {
    return { kind: 'video', src: pathToFileURL(absolute).href, durationSec: asset.durationSec }
  }
  return undefined
}

/**
 * 背景板 → 渲染 props（两层素材模型）：shot.backgroundId → 项目背景列表 → data URL。
 * 判据与浏览器端 previewBackgroundProp 对齐（条目存在/图片类/不超上限），
 * 任一不满足返回 undefined，该景回落单层素材渲染。
 */
async function buildBackgroundProp(
  projectDir: string,
  shot: Shot,
  backgrounds: Project['backgrounds'],
): Promise<RenderAssetProp | undefined> {
  const backgroundId = shot.backgroundId ?? ''
  if (!backgroundId || !backgrounds?.length) return undefined
  const background = backgrounds.find((item) => item.id === backgroundId)
  if (!background) return undefined
  let absolute: string
  try {
    absolute = resolveInside(projectDir, background.relativePath)
  } catch {
    return undefined
  }
  if (!existsSync(absolute)) return undefined
  try {
    const info = await stat(absolute)
    if (info.size > MAX_IMAGE_BYTES) return undefined
    const buffer = await readFile(absolute)
    const kind = background.mimeType === 'image/svg+xml' ? 'svg' : background.mimeType.startsWith('image/') ? 'image' : null
    if (!kind) return undefined
    return { kind, src: `data:${background.mimeType};base64,${buffer.toString('base64')}` }
  } catch {
    return undefined
  }
}

/** 容错读取 shot.science.sources 中的信源标题(字段由并行迭代引入,可能不存在);标题解析委托共享函数 */
function sourcesFromRawShot(rawShot: unknown): string[] | undefined {
  if (!rawShot || typeof rawShot !== 'object') return undefined
  return sourceTitlesOf((rawShot as Record<string, unknown>).science)
}

/** 容错读取原始镜头的 science 快照(schema 解析失败的旧宽容形状也能拿到 narrativeRole) */
function scienceFromRawShot(rawShot: unknown): unknown {
  if (!rawShot || typeof rawShot !== 'object') return undefined
  return (rawShot as Record<string, unknown>).science
}

/** 读原始 project.json(绕过 schema 剥离),拿到 contracts 未收录的宽容字段 */
async function rawShotsById(projectId: string): Promise<Map<string, unknown>> {
  const map = new Map<string, unknown>()
  try {
    const raw = await readJson(getProjectFile(projectId))
    const shots = raw && typeof raw === 'object' ? (raw as Record<string, unknown>).shots : undefined
    if (Array.isArray(shots)) {
      for (const shot of shots) {
        const id = shot && typeof shot === 'object' ? (shot as Record<string, unknown>).id : undefined
        if (typeof id === 'string') map.set(id, shot)
      }
    }
  } catch {
    // 读不到原始文件时仅丢失 science 附加信息,不影响渲染
  }
  return map
}

export async function executeRemotion(task: GenerationTask) {
  const project = await getProject(task.projectId)
  const projectDir = getProjectDir(task.projectId)
  const input = task.input as Record<string, unknown>
  let assemblies: SceneAssembly[]
  if (task.kind === 'final-render') {
    const rawShots = await rawShotsById(task.projectId)
    // 字段映射走共享 buildSceneProp(与浏览器实时预览同一条通路),worker 只负责解析文件系统资源
    assemblies = await Promise.all(
      project.shots.map(async (shot, index) => ({
        scene: buildSceneProp(shot, {
          asset: await buildAssetProp(projectDir, shot, { skipRemotionGenerated: false }),
          sources: sourcesFromRawShot(rawShots.get(shot.id)),
          narrationSrc: await narrationSrcOf(projectDir, shot, shot.narration),
          // 色彩脚本(事前意图层):按镜头位置编译调色滤镜,未启用时 undefined 零调色
          colorGrade: colorGradeForShot(project.colorScript, index, project.shots.length),
          background: await buildBackgroundProp(projectDir, shot, project.backgrounds),
        }),
        // narrativeRole 优先取 schema 解析后的 science,旧宽容形状回落原始 JSON
        science: shot.science ?? scienceFromRawShot(rawShots.get(shot.id)),
        // final-render 任务 input 无 cast 快照(任务创建契约如此),成片不出角色标签
      })),
    )
  } else {
    const shot = task.shotId ? project.shots.find((item) => item.id === task.shotId) : undefined
    const narration = narrationProp(input.narration) ?? shot?.narration
    const shotIndex = shot ? project.shots.indexOf(shot) : -1
    assemblies = [
      {
        scene: {
          scriptText: String(input.scriptText || ''),
          visualPrompt: String(input.visualPrompt || ''),
          durationSec: Number(input.durationSec || 3),
          rollType: String(input.rollType || 'b-roll'),
          sequence: shot?.sequence,
          asset: shot ? await buildAssetProp(projectDir, shot, { skipRemotionGenerated: true }) : undefined,
          motion: motionProp(input.shotMotion) ?? shot?.motion,
          narration,
          narrationSrc: await narrationSrcOf(projectDir, shot, narration),
          beats: beatsProp(input.beats) ?? shot?.beats,
          energy: shot?.energy,
          // 单镜渲染同样吃全片位置的调色档(预览即所渲,与成片同口径)
          colorGrade: shotIndex >= 0 ? colorGradeForShot(project.colorScript, shotIndex, project.shots.length) : undefined,
          background: shot ? await buildBackgroundProp(projectDir, shot, project.backgrounds) : undefined,
        },
        science: shot?.science,
        cast: input.cast,
      },
    ]
  }
  const workspace = resolveInside(projectDir, 'remotion', task.id)
  await mkdir(workspace, { recursive: true })
  const propsFile = path.join(workspace, 'props.json')
  const output = path.join(workspace, `${task.id}.mp4`)
  // 组合的总帧数由 remotion/props.ts 的 totalFrames 在 calculateMetadata 里计算,
  // 花式接缝的重叠帧会在那里统一扣除,worker 侧无需重复推导时长
  // 项目 BGM 只随成片渲染(单镜头预览从镜头自身起点铺 BGM 语义不成立)
  const bgm = task.kind === 'final-render' ? bgmProp(projectDir, project) : undefined
  // style 兜底:任务 input 无风格快照(旧任务/手工任务)时读项目 style.json,读不到照常无风格
  const fallbackStyle = styleProp(input.style) ? undefined : ((await readStyleMeta(task.projectId)) ?? undefined)
  const { props, warnings } = buildRemotionProps({
    title: project.title,
    aspectRatio: project.aspectRatio,
    scenes: assemblies,
    inputStyle: input.style,
    fallbackStyle,
    bgm,
  })
  if (warnings.length > 0) console.warn(`[remotion] 任务 ${task.id} 归一化告警:\n${warnings.join('\n')}`)
  await writeFile(propsFile, JSON.stringify(props), 'utf8')
  const require = createRequire(import.meta.url)
  const remotionCli = path.join(path.dirname(require.resolve('@remotion/cli/package.json')), 'remotion-cli.js')
  const args = [remotionCli, 'render', path.resolve('remotion/index.ts'), 'StoryboardScene', output, '--props', propsFile, '--log=error', '--overwrite']
  const browser = process.env.REMOTION_BROWSER_EXECUTABLE || (process.platform === 'win32' ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : '')
  if (browser && existsSync(browser)) args.push('--browser-executable', browser)
  await spawnChecked(process.execPath, args, process.cwd(), 20 * 60_000)

  // 有音轨(旁白或 BGM)时响度归一到 -14 LUFS;全片无声时跳过,行为与旧管线完全一致
  let finalOutput = output
  const hasAudio = Boolean(bgm) || assemblies.some(({ scene }) => Boolean(scene.narrationSrc))
  if (hasAudio) {
    const normalized = path.join(workspace, `${task.id}.norm.mp4`)
    try {
      await spawnChecked('ffmpeg', buildLoudnormArgs(output, normalized), process.cwd(), 10 * 60_000)
      finalOutput = normalized
    } catch (error) {
      // loudnorm 失败不作废整次渲染:回退未归一的成片并留告警
      console.warn(`[remotion] 任务 ${task.id} loudnorm 后处理失败,回退未归一成片:${error instanceof Error ? error.message.split('\n')[0] : String(error)}`)
    }
  }
  return { buffer: await readFile(finalOutput), mimeType: 'video/mp4', fileName: `${task.id}.mp4`, model: 'remotion', source: 'remotion' }
}
