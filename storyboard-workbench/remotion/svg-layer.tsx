/**
 * SVG 矢量素材的内联分层渲染（svg-gen 链路的渲染端）。
 *
 * 为什么内联而不是 <Img>：SVG 经 img 上下文渲染时外部资源被禁、只能整体动画；
 * 内联进文档后按顶层 <g id> 分层，每层由 useCurrentFrame() 帧驱动独立编排——
 * 这是矢量素材相对位图的核心增益（生成端分层契约见 lib/svg-prompt.ts 的 SVG_LAYER_CONVENTION）。
 *
 * 分层默认编排（遵守运动总纲：入场减速/禁裸淡入/错峰 60-120ms/常时微动/结尾定格）：
 * - bg    ：0 帧呈现，整镜头缓慢沉降 scale 1.035→1（calm 静止）；
 * - main-*：错峰滑入（translateY + opacity，easeOut cubic），首个动画帧 <0.15s；
 * - deco-*：main 之后错峰跟进，幅度更小；
 * - lines-*：描线动画——解析时给组内绘制元素注入 pathLength="1"，组上继承
 *   stroke-dasharray/dashoffset（帧驱动 0→1），零 getTotalLength、完全确定性；
 * - 整体：亚像素正弦微动（calm 关闭），种子决定相位避免多镜同相。
 *
 * 节拍（beats）的镜头级调度由外层 BeatLayer 承担（StoryboardComposition 已包），本组件不重复消费。
 */

import { useEffect, useMemo, useState } from 'react'
import { Easing, Img, continueRender, delayRender, interpolate, useCurrentFrame, useVideoConfig } from 'remotion'

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const
const EASE_OUT_CUBIC = Easing.out(Easing.cubic)

type SvgUnitRole = 'bg' | 'main' | 'deco' | 'lines' | 'rest'

export type SvgUnit = {
  role: SvgUnitRole
  id: string
  markup: string
}

export type SvgLayerPlan = {
  viewBox: string
  /** defs/style 等非分组头部节点，先于所有层输出（渐变引用等） */
  headMarkup: string
  /** 按文档顺序的可动画层单元（paint order 即数组顺序） */
  units: SvgUnit[]
}

/** data URL → SVG 源码文本（base64 与 URL-encoded 两种载荷；非 data URL 返回 null 走异步加载） */
export function decodeSvgDataUrl(src: string): string | null {
  if (!src.startsWith('data:image/svg+xml')) return null
  const comma = src.indexOf(',')
  if (comma < 0) return null
  const payload = src.slice(comma + 1)
  try {
    if (/;base64/i.test(src.slice(0, comma))) {
      const binary = atob(payload)
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
      return new TextDecoder('utf-8').decode(bytes)
    }
    return decodeURIComponent(payload)
  } catch {
    return null
  }
}

function roleOfGroupId(id: string): SvgUnitRole {
  if (id === 'bg' || id.startsWith('bg-')) return 'bg'
  if (id.startsWith('main')) return 'main'
  if (id.startsWith('deco')) return 'deco'
  if (id.startsWith('lines')) return 'lines'
  return 'rest'
}

/** 给描线组内的绘制元素注入 pathLength="1"（幂等：已带 pathLength 的元素跳过） */
function injectPathLength(markup: string): string {
  return markup.replace(/<(path|line|polyline|polygon|circle|ellipse|rect)(\s[^>]*?)?(\/?)>/gi, (whole, tag, attrs = '', selfClose) => {
    if (/pathLength\s*=/i.test(attrs)) return whole
    return `<${tag}${attrs} pathLength="1"${selfClose}>`
  })
}

/**
 * SVG 源码 → 分层计划（DOMParser 解析，Chrome 渲染环境与 jsdom 测试环境均可用）。
 * 解析失败（XML 非法 / 无根元素 / 环境无 DOMParser）返回 null，调用端降级为 <Img> 静态渲染。
 */
export function parseSvgLayers(source: string): SvgLayerPlan | null {
  if (typeof DOMParser === 'undefined') return null
  let doc: Document
  try {
    doc = new DOMParser().parseFromString(source, 'image/svg+xml')
  } catch {
    return null
  }
  if (doc.getElementsByTagName('parsererror').length > 0) return null
  const root = doc.documentElement
  if (!root || root.tagName.toLowerCase() !== 'svg') return null
  const viewBox = root.getAttribute('viewBox') ?? ''
  if (!viewBox.trim()) return null

  const serializer = new XMLSerializer()
  const headParts: string[] = []
  const units: SvgUnit[] = []
  let restBuffer: string[] = []
  let restIndex = 0

  const flushRest = () => {
    if (restBuffer.length === 0) return
    units.push({ role: 'rest', id: `rest-${restIndex++}`, markup: restBuffer.join('') })
    restBuffer = []
  }

  for (const node of Array.from(root.childNodes)) {
    if (node.nodeType !== 1) continue
    const element = node as Element
    const tag = element.tagName.toLowerCase()
    if (tag === 'defs' || tag === 'style' || tag === 'title' || tag === 'desc' || tag === 'metadata') {
      headParts.push(serializer.serializeToString(element))
      continue
    }
    const id = element.getAttribute('id') ?? ''
    if (tag === 'g' && id) {
      flushRest()
      const role = roleOfGroupId(id)
      // 整组透传（保留组自身属性语义），动画包在外层 wrapper <g> 上
      const markup = serializer.serializeToString(element)
      units.push({ role, id, markup: role === 'lines' ? injectPathLength(markup) : markup })
      continue
    }
    restBuffer.push(serializer.serializeToString(element))
  }
  flushRest()

  if (units.length === 0) return null
  return { viewBox, headMarkup: headParts.join(''), units }
}

/** 各角色的入场时序参数（帧数在组件内按 fps 换算，这里是秒与错峰口径） */
const ENTRANCE = {
  main: { delaySec: 0.08, staggerSec: 0.1, durSec: 0.42, driftRatio: 0.035 },
  deco: { delaySec: 0.3, staggerSec: 0.08, durSec: 0.32, driftRatio: 0.02 },
  rest: { delaySec: 0.08, staggerSec: 0.1, durSec: 0.42, driftRatio: 0.03 },
  lines: { delaySec: 0.32, staggerSec: 0.14, durSec: 0.7 },
} as const

function useSvgSource(src: string): string | null {
  const initial = useMemo(() => decodeSvgDataUrl(src), [src])
  const [fetched, setFetched] = useState<string | null>(null)
  useEffect(() => {
    if (initial !== null) return
    let cancelled = false
    const handle = delayRender('加载 SVG 素材源码')
    fetch(src)
      .then((response) => (response.ok ? response.text() : ''))
      .then((text) => {
        if (!cancelled) setFetched(text)
      })
      .catch(() => {
        if (!cancelled) setFetched('')
      })
      .finally(() => continueRender(handle))
    return () => {
      cancelled = true
    }
  }, [src, initial])
  return initial ?? fetched
}

type UnitPose = { opacity: number; transform: string; extra?: Record<string, string | number> }

function unitPoseAt(
  unit: SvgUnit,
  orderInRole: number,
  frame: number,
  fps: number,
  durationInFrames: number,
  still: boolean,
  viewHeight: number,
): UnitPose {
  if (unit.role === 'bg') {
    // 背景呈现即在场：不做透明度入场，只有整镜头级缓慢沉降（calm 静止锁构图）
    const settle = still ? 1 : interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.035, 1], CLAMP)
    return { opacity: 1, transform: `scale(${settle})` }
  }
  if (unit.role === 'lines') {
    const spec = ENTRANCE.lines
    const start = Math.round((spec.delaySec + orderInRole * spec.staggerSec) * fps)
    const dur = Math.max(1, Math.round(spec.durSec * fps))
    const progress = interpolate(frame, [start, start + dur], [0, 1], { ...CLAMP, easing: EASE_OUT_CUBIC })
    // pathLength=1 已注入组内元素：dasharray/dashoffset 从组上继承，逐元素按归一长度描线
    return {
      opacity: progress <= 0 ? 0 : 1,
      transform: 'none',
      extra: { strokeDasharray: 1, strokeDashoffset: 1 - progress },
    }
  }
  const spec = unit.role === 'deco' ? ENTRANCE.deco : ENTRANCE.rest
  const start = Math.round((spec.delaySec + orderInRole * spec.staggerSec) * fps)
  const dur = Math.max(1, Math.round(spec.durSec * fps))
  const progress = interpolate(frame, [start, start + dur], [0, 1], { ...CLAMP, easing: EASE_OUT_CUBIC })
  const drift = (1 - progress) * spec.driftRatio * viewHeight
  return { opacity: progress, transform: `translate(0, ${drift.toFixed(2)}px)` }
}

/** 无法解析分层时的静态兜底：直接把源地址交给 <Img>（data URL / http 均可显示） */
function StaticSvgFallback({ src }: { src: string }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  )
}

/**
 * SVG 场景层：内联分层动画主组件。
 * @param src   资产地址（worker 渲染为 data URL，浏览器预览为 HTTP 资产路由）
 * @param seed  镜头序号（微动相位种子，多镜头去同相）
 * @param still calm 能量档：背景沉降与微动关闭、入场保留（止め絵语义与位图层一致）
 */
export function SvgSceneLayer({ src, seed, still }: { src: string; seed: number; still?: boolean }) {
  const frame = useCurrentFrame()
  const { fps, durationInFrames, height } = useVideoConfig()
  const source = useSvgSource(src)
  const plan = useMemo(() => (source ? parseSvgLayers(source) : null), [source])

  if (source === null) return null
  if (source === '' ) return null
  if (!plan) return <StaticSvgFallback src={src} />

  // 常时微动：亚像素正弦漂浮（周期 6s，±2px），calm 关闭——「画面任何时刻至少一处微动」
  const floatY = still ? 0 : Math.sin(((frame / fps) * Math.PI * 2) / 6 + seed * 1.7) * 2

  const roleOrder: Record<string, number> = {}
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <svg
        viewBox={plan.viewBox}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block', transform: `translateY(${floatY.toFixed(2)}px)` }}
      >
        {plan.headMarkup ? <g dangerouslySetInnerHTML={{ __html: plan.headMarkup }} /> : null}
        {plan.units.map((unit, index) => {
          const order = roleOrder[unit.role] ?? 0
          roleOrder[unit.role] = order + 1
          const pose = unitPoseAt(unit, order, frame, fps, durationInFrames, Boolean(still), height)
          return (
            <g
              key={`${unit.id}-${index}`}
              style={{
                opacity: pose.opacity,
                transform: pose.transform,
                transformBox: 'fill-box',
                transformOrigin: 'center',
                ...(pose.extra ?? {}),
              }}
              dangerouslySetInnerHTML={{ __html: unit.markup }}
            />
          )
        })}
      </svg>
    </div>
  )
}
