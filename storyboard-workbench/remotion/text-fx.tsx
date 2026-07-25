/**
 * 渲染端文字表现力组件库:karaoke 逐词填色 + hires 高分辨率文字栅格化。
 *
 * ## KaraokeText(卡拉OK逐词填色)
 * 出处:shotcraft type-rhythm-sync 卡 B 式(karaoke-fill-sync)——旁白读到哪个词,
 * 哪个词从左到右点亮,"说到哪动到哪"的字面实现。纪律与参数原值:
 * - 字不动、属性动:无位移、无入退场,纯颜色/填充在词边界上呼吸;
 * - 每词双层同文本叠放:底层灰阶 + 上层主色 clipPath: inset(0 X% 0 0),X=(1−p)·100,
 *   逐词独立叠层免量测词宽占比(卡片"填色实现"原值);
 * - 词内 linear 填充,读完保持;词间换气窗(卡片 4-10f)由生成端排词保证——
 *   渲染端在间隙期前词 clamp 1、后词 clamp 0、读指卸载,画面自然真静止;
 * - 读指下划线:活跃词下宽度 = p·100%,读完的词不留线;卡片原值 8px@130px 字号
 *   (4px 在 1080p 缩略下不可见的实渲判例),本库字号更小,换算为 max(4px, 0.1em) 自适应;
 * - 正读词轻微 scale 1.02 强调(防呆板),词首尾精确回 1,transform-origin 钉在基线中点;
 * - 确定性:全部纯帧函数,无随机无时间源,缓动用 motion-toolkit 的 cubicBezier。
 *
 * ## 数据来源约定(与生成端代理商定,见 docs/research/2026-07-20-karaoke节拍生成接线.md §5)
 * BeatEvent.note 以 `karaoke:` 前缀承载 JSON(模仿 charts.tsx 的 chart: 先例):
 *   karaoke:{"words":[{"text":"能量","startMs":700,"endMs":1200},...],"style":"fill"}
 * 字段约定:
 * - words 必填:[{ text, startMs, endMs }...]。**时间系:与 shot.narration.words 同系,
 *   即相对镜头(=音频)起点的绝对毫秒**;事件 atMs 为整段基准(= words[0].startMs),
 *   渲染端用 frame→ms 直接与词区间比较,零偏移运算(同系消费,双端各省一次加减);
 *   坏词条目(text 空白/时间非法/endMs<startMs)逐条过滤,全坏 → null;按 startMs 排序;
 * - style 可选:'fill'(双层填色+读指,默认)| 'highlight'(强调色块随进度扫过)
 *   | 'underline'(下划线随进度画出并保留);未知值回落 'fill'。
 * 解析入口 parseKaraokePayload:前缀不符 / JSON 坏 / words 缺失非法 → null,绝不 throw
 * (生成端对坏载荷已有剥前缀降级,此处是渲染端的最后防线)。
 *
 * ## HiresText(高分辨率文字栅格化)
 * 出处:shotcraft hires-rasterize-3d-text 卡——Chromium 对合成层按布局尺寸栅格化再
 * GPU 放大,文字先降采样后放大必糊,与相机参数无关;解法是布局级放大(该卡用 CSS zoom,
 * 本组件用等价的 k 倍字号排版)让字形按放大后的尺寸栅格化,再 transform scale(1/k)
 * 缩回装配——配合外层 ≤k 倍的推近动画,纹理全程向下采样,不发糊。
 * 适用条件:带 >1.3 倍 scale 动画的**文字元素**(HIRES_MIN_BENEFIT_SCALE;更小的放大
 * 肉眼无感,双层栅格化不划算,组件自动退化为单层);上限 4 倍(卡片 hero 元素 4x 截图口径)。
 * 布局零影响:1x 隐形占位层撑出原始盒尺寸,高清层绝对定位、k 倍宽 + k 倍字号
 * (换行点与 1x 完全同构)后缩回,恰好覆盖占位层。
 * 仅数值 fontSize / 数值 letterSpacing / textShadow 内 px 长度会同步放大,
 * 其余 px 长度样式(padding/border 等)不在适用范围——本组件只服务纯文本元素。
 */

import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { useCurrentFrame, useVideoConfig } from 'remotion'
import { clamp01 } from './easing'
import { cubicBezier } from './motion-toolkit'
import type { RenderBeat, RenderNarrationWord } from './props'

// ---------- karaoke 载荷解析(纯函数) ----------

export type KaraokeStyle = 'fill' | 'highlight' | 'underline'

export type KaraokePayload = {
  /** 过滤排序后的词表,时间系=镜头绝对毫秒(与 narration.words 同系);1-KARAOKE_MAX_WORDS 个 */
  words: RenderNarrationWord[]
  /** 填色式样,未知/缺省回落 'fill' */
  style: KaraokeStyle
}

export const KARAOKE_NOTE_PREFIX = 'karaoke:'
/**
 * 渲染端词数硬上限(防爆安全阀,不是式样纪律):载荷词就是屏上文字,截掉词=截掉字,
 * 故上限给足一整句的余量(中文金句 ≤40 词)。"金句 ≤1 句话、词数 ≤6/屏(大字标语)"
 * 之类式样纪律由生成端 lintKaraokeBeats 把关,渲染端不重复裁。
 */
export const KARAOKE_MAX_WORDS = 48

/** 词间换气窗(帧 @30fps):卡片参数表原值 4-10f。生成端排词纪律(词间隙均匀铺满读作
 *  机器朗读),渲染端不消费——间隙期各通道自然 clamp 在端值,画面真静止。导出供测试对照。 */
export const KARAOKE_BREATH_MIN_FRAMES = 4
export const KARAOKE_BREATH_MAX_FRAMES = 10

const KARAOKE_STYLES: readonly KaraokeStyle[] = ['fill', 'highlight', 'underline']

/**
 * 从 beat.note 解析 karaoke 载荷:前缀不符 / JSON 坏 / words 缺失非法 → null,绝不 throw。
 * 坏词条目逐条过滤(text 空白、startMs/endMs 非有限数或为负、endMs<startMs),
 * 全部过滤光 → null;按 startMs 升序排序;词数截断到 KARAOKE_MAX_WORDS。
 */
export function parseKaraokePayload(note: string): KaraokePayload | null {
  if (typeof note !== 'string') return null
  const trimmed = note.trim()
  if (!trimmed.startsWith(KARAOKE_NOTE_PREFIX)) return null
  let raw: unknown
  try {
    raw = JSON.parse(trimmed.slice(KARAOKE_NOTE_PREFIX.length))
  } catch {
    return null
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const data = raw as Record<string, unknown>
  if (!Array.isArray(data.words)) return null
  const words: RenderNarrationWord[] = []
  for (const item of data.words) {
    if (words.length >= KARAOKE_MAX_WORDS) break
    if (!item || typeof item !== 'object') continue
    const entry = item as Record<string, unknown>
    const text = typeof entry.text === 'string' ? entry.text : ''
    if (!text.trim()) continue
    const startMs =
      typeof entry.startMs === 'number' && Number.isFinite(entry.startMs) && entry.startMs >= 0
        ? entry.startMs
        : undefined
    const endMs =
      typeof entry.endMs === 'number' && Number.isFinite(entry.endMs) && entry.endMs >= 0
        ? entry.endMs
        : undefined
    if (startMs === undefined || endMs === undefined || endMs < startMs) continue
    words.push({ text, startMs, endMs })
  }
  if (words.length === 0) return null
  words.sort((a, b) => a.startMs - b.startMs)
  const style = KARAOKE_STYLES.find((entry) => entry === data.style) ?? 'fill'
  return { words, style }
}

export type KaraokeBeatMatch = { beat: RenderBeat; payload: KaraokePayload }

/** 在节拍表中找出首个携带 karaoke 载荷的节拍(多个命中取最早的一个);无命中返回 null */
export function findKaraokeBeat(beats: RenderBeat[]): KaraokeBeatMatch | null {
  for (const beat of beats) {
    const payload = parseKaraokePayload(beat.note)
    if (payload) return { beat, payload }
  }
  return null
}

// ---------- karaoke 词状态机(纯函数;ms 与词表同一时间系,即镜头绝对毫秒) ----------

export type KaraokeWordState = 'unread' | 'reading' | 'read'

type KaraokeWordSpan = Pick<RenderNarrationWord, 'startMs' | 'endMs'>

/**
 * 词状态判定:ms < startMs → unread;startMs ≤ ms < endMs → reading;ms ≥ endMs → read。
 * 零时长词(startMs=endMs)没有 reading 态,到点即 read(阶跃)。
 */
export function karaokeWordStateAt(ms: number, word: KaraokeWordSpan): KaraokeWordState {
  if (!(ms >= word.startMs)) return 'unread'
  if (ms >= word.endMs) return 'read'
  return 'reading'
}

/** 词内填充进度:linear 0→1(卡片"词内 linear 填充"原值),词外 clamp;零时长词到点阶跃到 1 */
export function karaokeFillAt(ms: number, word: KaraokeWordSpan): number {
  const dur = word.endMs - word.startMs
  if (dur <= 0) return ms >= word.startMs ? 1 : 0
  return clamp01((ms - word.startMs) / dur)
}

/** 正读词强调 scale 峰值:1.02(轻微凸出防呆板,远低于 5% 落定过冲甜点) */
export const KARAOKE_READ_SCALE = 1.02
/** 强调 scale 的升降沿时长(ms):词首爬升、词尾回落各 ≤120ms,短词折半退化为三角包络 */
export const KARAOKE_SCALE_RAMP_MS = 120

/** 强调沿的缓动:减速抵达(motion-toolkit cubicBezier,与库内 glide 族同气质) */
const KARAOKE_SCALE_EASE = cubicBezier(0.33, 0, 0.25, 1)

/**
 * 正读词 scale 包络:词外与词首尾精确 1(换气期真静止),词中爬升到 KARAOKE_READ_SCALE;
 * 升降沿各 min(120ms, 词长/2)——短词退化为三角包络,峰值仍 ≤1.02。纯函数确定性。
 */
export function karaokeWordScaleAt(ms: number, word: KaraokeWordSpan): number {
  const dur = word.endMs - word.startMs
  if (dur <= 0 || ms <= word.startMs || ms >= word.endMs) return 1
  const ramp = Math.min(KARAOKE_SCALE_RAMP_MS, dur / 2)
  const edge = Math.min(ms - word.startMs, word.endMs - ms)
  return 1 + (KARAOKE_READ_SCALE - 1) * KARAOKE_SCALE_EASE(clamp01(edge / ramp))
}

/** 相邻拉丁/数字词之间需补空格防粘连(与 subtitle-export/scenes 旧词高亮同规则) */
export function needsWordGap(left: string, right: string): boolean {
  return /[A-Za-z0-9]$/.test(left) && /^[A-Za-z0-9]/.test(right)
}

// ---------- karaoke 金句时间窗(供整句字幕定位填色子段) ----------

export type KaraokeSpan = { startMs: number; endMs: number }

/** 载荷覆盖的时间窗:首词起点 → 末词终点(words 已按 startMs 升序,终点取全体最大值兜底) */
export function karaokeSpanOf(payload: KaraokePayload): KaraokeSpan {
  let endMs = payload.words[0].endMs
  for (const word of payload.words) endMs = Math.max(endMs, word.endMs)
  return { startMs: payload.words[0].startMs, endMs }
}

/**
 * 判定字幕词是否落在金句时间窗内:词区间完整包含于窗内才算成员
 * (载荷词由生成端从同一份 narration.words 截取,时间逐毫秒相同,包含判定即成员判定;
 * 骑窗边界的词不点亮,宁可少亮不错亮)。
 */
export function isWordInKaraokeSpan(word: KaraokeWordSpan, span: KaraokeSpan): boolean {
  return word.startMs >= span.startMs && word.endMs <= span.endMs
}

// ---------- KaraokeText 组件 ----------

/** 读指/下划线厚度:卡片原值 8px@130px 字号 ≈0.06em,本库字号偏小上浮到 0.1em,
 *  并以 4px 保底(4px 以下在 1080p 缩略不可见的实渲判例) */
const KARAOKE_POINTER_HEIGHT = 'max(4px, 0.1em)'
/** 高亮块透明度:强调色垫底不抢文字 */
const KARAOKE_HIGHLIGHT_OPACITY = 0.24

const pct = (value: number) => Math.round(value * 1000) / 1000

/** 单词渲染:双层填色 + 式样附件(读指/高亮块/持久下划线),全部由 ms 纯函数驱动 */
function KaraokeWord({
  word,
  ms,
  mode,
  primary,
  muted,
  accent,
}: {
  word: RenderNarrationWord
  ms: number
  mode: KaraokeStyle
  primary: string
  muted: string
  accent: string
}) {
  const state = karaokeWordStateAt(ms, word)
  const fill = karaokeFillAt(ms, word)
  const scale = karaokeWordScaleAt(ms, word)
  // 读指只挂在活跃词下(读完的词不留线);下划线式读完保留(划过的痕迹即本体);
  // 附件在窗外条件卸载而非 opacity 0——真静止 = 无动画子树
  const showPointer = mode === 'fill' && state === 'reading'
  const showHighlight = mode === 'highlight' && state === 'reading'
  const showUnderline = mode === 'underline' && state !== 'unread' && fill > 0
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        // origin 钉在基线中点:1.02 的凸出向上生长,基线不跳
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: '50% 100%',
      }}
    >
      {showHighlight ? (
        <span
          style={{
            position: 'absolute',
            left: '-0.08em',
            top: '-0.05em',
            bottom: '-0.05em',
            width: `calc(${pct(fill * 100)}% + 0.16em)`,
            background: accent,
            opacity: KARAOKE_HIGHLIGHT_OPACITY,
            borderRadius: '0.12em',
          }}
        />
      ) : null}
      {/* 底层:灰阶未读字(position relative 压住高亮块) */}
      <span style={{ position: 'relative', color: muted }}>{word.text}</span>
      {/* 上层:主色按词内进度从左到右揭开(逐词独立叠层,免量测词宽占比) */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          color: primary,
          clipPath: `inset(0 ${pct((1 - fill) * 100)}% 0 0)`,
        }}
      >
        {word.text}
      </span>
      {showPointer || showUnderline ? (
        <span
          style={{
            position: 'absolute',
            left: 0,
            bottom: '-0.14em',
            width: `${pct(fill * 100)}%`,
            height: KARAOKE_POINTER_HEIGHT,
            background: accent,
          }}
        />
      ) : null}
    </span>
  )
}

/**
 * 卡拉OK逐词填色组件:words + 当前帧 → 已读主色 / 正读渐变填充中(+1.02 强调)/ 未读灰阶。
 * 词表时间系 = 镜头绝对毫秒(与 narration.words 同系,接线报告 §5),直接与帧毫秒比较,
 * 不需要 beat.atMs 参与偏移——因此对层间错峰调度(scheduleLayerBeats 改写 atMs)天然免疫。
 * 字体排版继承挂载处容器(与 scenes 旧词高亮同约定);词间静默期(换气)所有通道钉在端值。
 */
export function KaraokeText({
  payload,
  primary,
  muted,
  accent,
}: {
  payload: KaraokePayload
  /** 已读/填充主色(通常 theme.text) */
  primary: string
  /** 未读灰阶(通常 theme.muted) */
  muted: string
  /** 读指/高亮块强调色(与旧词高亮同色系,统一「正在读」信号) */
  accent: string
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const ms = (frame * 1000) / fps
  return (
    <>
      {payload.words.map((word, index) => {
        const next = payload.words[index + 1]
        const gap = next && needsWordGap(word.text, next.text) ? ' ' : ''
        return (
          <Fragment key={`${index}-${word.startMs}`}>
            <KaraokeWord word={word} ms={ms} mode={payload.style} primary={primary} muted={muted} accent={accent} />
            {gap}
          </Fragment>
        )
      })}
    </>
  )
}

/**
 * 整句字幕的 karaoke 挂载适配件:金句只是台词的一个子句,整段字幕仍需完整显示——
 * 窗内词(isWordInKaraokeSpan)走 karaoke 填色三式,窗外词保持旧版行为
 * (继承容器颜色 + 正读词变强调色),句子结构与阅读连续性不被破坏。
 * 无词级字幕数据(words 空)时退化为只渲染载荷词(载荷是仅存的词级真相)。
 */
export function KaraokeSentence({
  words,
  payload,
  primary,
  muted,
  accent,
}: {
  /** 整句字幕词表(scene.narration.words,与载荷同时间系) */
  words: RenderNarrationWord[]
  payload: KaraokePayload
  primary: string
  muted: string
  accent: string
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const ms = (frame * 1000) / fps
  if (words.length === 0) {
    return <KaraokeText payload={payload} primary={primary} muted={muted} accent={accent} />
  }
  const span = karaokeSpanOf(payload)
  return (
    <>
      {words.map((word, index) => {
        const next = words[index + 1]
        const gap = next && needsWordGap(word.text, next.text) ? ' ' : ''
        if (isWordInKaraokeSpan(word, span)) {
          return (
            <Fragment key={`${index}-${word.startMs}`}>
              <KaraokeWord word={word} ms={ms} mode={payload.style} primary={primary} muted={muted} accent={accent} />
              {gap}
            </Fragment>
          )
        }
        // 窗外词:旧版逐词高亮行为(继承色 + 正读变强调色),与 scenes 旧 KaraokeText 同构
        const active = ms >= word.startMs && ms < word.endMs
        return (
          <span key={`${index}-${word.startMs}`} style={active ? { color: accent } : undefined}>
            {word.text + gap}
          </span>
        )
      })}
    </>
  )
}

// ---------- HiresText 缩放数学(纯函数) ----------

/** 双层栅格化的收益门槛:目标 scale ≤1.3 时高清层不划算,直接单层渲染 */
export const HIRES_MIN_BENEFIT_SCALE = 1.3
/** 高清倍率上限:卡片 hero 元素 4x 截图口径,再高纹理内存与栅格化开销爆炸 */
export const HIRES_TEXT_MAX_SCALE = 4

/**
 * 归一化高清倍率:非有限数 / 低于收益门槛 → 1(单层渲染),否则夹到 [门槛, 4]。
 * 返回 1 意味着 HiresText 退化为普通 div,零额外开销。
 */
export function hiresScaleOf(maxScale: number): number {
  if (typeof maxScale !== 'number' || !Number.isFinite(maxScale)) return 1
  if (maxScale < HIRES_MIN_BENEFIT_SCALE) return 1
  return Math.min(maxScale, HIRES_TEXT_MAX_SCALE)
}

/** 把文本(如 textShadow 值)里的 px 长度全部乘以 factor(保留 3 位小数,确定性输出) */
export function scalePxLengths(text: string, factor: number): string {
  return text.replace(
    /(-?\d*\.?\d+)px/g,
    (_match, num: string) => `${Math.round(parseFloat(num) * factor * 1000) / 1000}px`,
  )
}

/**
 * 高清层样式:k 倍字号 + k 倍宽度(换行点与 1x 占位层完全同构,每个字形位置恰为 k 倍),
 * transform scale(1/k) 从左上角缩回,恰好覆盖占位层——净效果是文字按 k 倍分辨率栅格化。
 * 数值 letterSpacing 与 textShadow 内 px 同步放大,unitless lineHeight 天然随字号缩放。
 */
export function hiresLayerStyle(style: CSSProperties, factor: number): CSSProperties {
  const scaled: CSSProperties = {
    ...style,
    position: 'absolute',
    top: 0,
    left: 0,
    width: `${pct(factor * 100)}%`,
    transform: `scale(${1 / factor})`,
    transformOrigin: 'top left',
  }
  if (typeof style.fontSize === 'number') scaled.fontSize = style.fontSize * factor
  if (typeof style.letterSpacing === 'number') scaled.letterSpacing = style.letterSpacing * factor
  if (typeof style.textShadow === 'string') scaled.textShadow = scalePxLengths(style.textShadow, factor)
  return scaled
}

// ---------- HiresText 组件 ----------

/**
 * 高分辨率文字:给定文字与目标最大 scale,内部以 maxScale 倍字号排版后 scale(1/maxScale)
 * 缩回装配。外层推近/放大动画(≤maxScale)全程对高清纹理向下采样,字形边缘不发糊。
 *
 * 适用条件(务必核对再接入):
 * - 带 >1.3 倍 scale 动画的文字元素(HIRES_MIN_BENEFIT_SCALE;更小的放大肉眼无感,
 *   双层栅格化白付出——此时本组件自动退化为单层普通 div);
 * - style.fontSize 必须是数值 px(高清层按它倍乘;字符串字号无法安全放大,同样退化单层);
 * - 纯文本内容(标题/标语),不适用带 px 内边距/边框的复合排版盒。
 * 布局零影响:隐形 1x 占位层撑出原始盒尺寸,高清层绝对定位覆盖,文档流不感知放大。
 */
export function HiresText({
  maxScale,
  style,
  children,
}: {
  /** 外层动画会到达的最大 scale(如 slam 起始 1.5);<1.3 时自动单层渲染 */
  maxScale: number
  /** 文字排版样式(fontSize 数值 px);高清层自动倍乘 fontSize/letterSpacing/textShadow-px */
  style?: CSSProperties
  children: ReactNode
}) {
  const factor = hiresScaleOf(maxScale)
  if (factor <= 1 || typeof style?.fontSize !== 'number') {
    return <div style={style}>{children}</div>
  }
  return (
    <div style={{ position: 'relative' }}>
      {/* 1x 占位层:不可见,只撑布局(高度/换行与显示层同构) */}
      <div style={{ ...style, visibility: 'hidden' }}>{children}</div>
      <div style={hiresLayerStyle(style, factor)}>{children}</div>
    </div>
  )
}
