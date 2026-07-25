import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import type { GenerationTask, MotionVector, ProjectStyleMeta, Shot, ShotMotion, StyleRendering } from '@/lib/contracts'
import { getProject, getProjectDir } from '@/lib/project-store'
import { resolveInside } from '@/lib/path-safety'
import { sanitizeBeats, sanitizeNarration } from '@/remotion/props'
import { spawnChecked } from '@/worker/executors/process'
import {
  anyNeedsDipLayer,
  buildMotionScripts,
  resolveSceneOverrides,
  sceneNeedsClones,
  sceneNeedsFlash,
  type SceneMotionPlan,
} from '@/worker/hyperframes-motion'

// ---------- 数据准备 ----------

/** 运行时节拍(at 单位秒,相对镜头起点),由 BeatEvent 归一化换算而来;note 供 hit-stop 等语义判定 */
type SceneBeat = { at: number; action: string; presetId: string; note?: string }

type SceneSpec = {
  scriptText: string
  visualPrompt: string
  durationSec: number
  rollType: string
  motion: ShotMotion
  beats?: SceneBeat[]
}

/** narration 存在时单镜时长改用 (durationMs + tailMs)/1000(audio-first 主时间轴) */
function narrationAwareDuration(base: number, narration: unknown): number {
  const normalized = sanitizeNarration(narration)
  if (normalized && normalized.durationMs > 0) return (normalized.durationMs + normalized.tailMs) / 1000
  return base
}

function toSceneBeats(value: unknown): SceneBeat[] | undefined {
  const beats = sanitizeBeats(value)
  if (!beats) return undefined
  // sanitizeBeats(props.ts,只读契约)会丢弃 BeatEvent.note;这里按 atMs+action+target 回查
  // 原始条目补回 note——GSAP 端 hit-stop 判定(presetId 含 hit 或 note 含「重音」)需要它
  const notes = new Map<string, string>()
  if (Array.isArray(value)) {
    for (const item of value) {
      if (!item || typeof item !== 'object') continue
      const raw = item as Record<string, unknown>
      if (typeof raw.note !== 'string' || !raw.note.trim()) continue
      if (typeof raw.atMs !== 'number' || typeof raw.target !== 'string') continue
      notes.set(`${raw.atMs}|${String(raw.action)}|${raw.target.trim()}`, raw.note)
    }
  }
  return beats.map((beat) => ({
    at: beat.atMs / 1000,
    action: beat.action,
    presetId: beat.presetId,
    note: notes.get(`${beat.atMs}|${beat.action}|${beat.target}`),
  }))
}

type Palette = { bg: string; primary: string; secondary: string; accent: string; accent2: string }
type Fonts = { display: string; body: string }

const DEFAULT_PALETTE: Palette = { bg: '#0d1417', primary: '#f2f7f8', secondary: '#8fa1a8', accent: '#15aac0', accent2: '#15aac0' }

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] || char)
}

function dimensions(ratio: string) {
  return ratio === '16:9' ? [1920, 1080] : ratio === '1:1' ? [1080, 1080] : ratio === '4:3' ? [1440, 1080] : ratio === '4:5' ? [1080, 1350] : [1080, 1920]
}

function toMotionVector(value: unknown): MotionVector | undefined {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const speed = raw.speed === 'static' || raw.speed === 'slow' || raw.speed === 'medium' || raw.speed === 'fast' ? raw.speed : 'medium'
  return {
    angle: typeof raw.angle === 'number' && Number.isFinite(raw.angle) ? ((raw.angle % 360) + 360) % 360 : undefined,
    speed,
    anchor: String(raw.anchor || ''),
  }
}

function toSeamSpec(value: unknown): ShotMotion['seam'] {
  if (!value || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const maskShape = raw.maskShape === 'circle' || raw.maskShape === 'inset' || raw.maskShape === 'diagonal' || raw.maskShape === 'custom' ? raw.maskShape : ''
  return {
    presetId: String(raw.presetId || ''),
    intent: undefined,
    overlapFrames: typeof raw.overlapFrames === 'number' && Number.isFinite(raw.overlapFrames) ? Math.trunc(raw.overlapFrames) : undefined,
    carryOver: [],
    audioBridge: undefined,
    zoomTarget: String(raw.zoomTarget || ''),
    maskShape,
    sfx: String(raw.sfx || ''),
    note: String(raw.note || ''),
  }
}

function toShotMotion(value: unknown): ShotMotion {
  const m = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>
  return {
    entrance: String(m.entrance || ''),
    emphasis: String(m.emphasis || ''),
    exit: String(m.exit || ''),
    transitionOut: String(m.transitionOut || ''),
    camera: String(m.camera || ''),
    syncNotes: String(m.syncNotes || ''),
    entranceVector: toMotionVector(m.entranceVector),
    exitVector: toMotionVector(m.exitVector),
    seam: toSeamSpec(m.seam),
  }
}

function resolvePalette(style: ProjectStyleMeta | undefined): Palette {
  if (!style?.palette) return DEFAULT_PALETTE
  const accent = style.palette.accent[0] || DEFAULT_PALETTE.accent
  return {
    bg: style.palette.bg || DEFAULT_PALETTE.bg,
    primary: style.palette.primary || DEFAULT_PALETTE.primary,
    secondary: style.palette.secondary || DEFAULT_PALETTE.secondary,
    accent,
    accent2: style.palette.accent[1] || accent,
  }
}

function resolveFonts(style: ProjectStyleMeta | undefined): Fonts {
  return { display: style?.fonts?.display || '', body: style?.fonts?.body || '' }
}

function fontStack(preferred: string) {
  const fallback = `'Microsoft YaHei', 'PingFang SC', sans-serif`
  return preferred.trim() ? `${preferred}, ${fallback}` : fallback
}

/** 台词按标点与长度拆成 标题 + 2-4 行正文 */
function splitScript(scriptText: string, visualPrompt: string): { title: string; lines: string[] } {
  const text = scriptText.trim() || visualPrompt.trim()
  if (!text) return { title: '（待补台词）', lines: [] }
  const segments = text
    .split(/(?<=[。！？；!?;])|(?<=[，、,：:])/)
    .map((segment) => segment.trim())
    .filter(Boolean)
  const title = segments[0] ?? text
  const lines: string[] = []
  for (const segment of segments.slice(1)) {
    const last = lines[lines.length - 1]
    if (last !== undefined && last.length + segment.length <= 22) lines[lines.length - 1] = last + segment
    else if (lines.length < 4) lines.push(segment)
    else lines[lines.length - 1] += segment
  }
  return { title, lines }
}

function extractScenes(task: GenerationTask, projectShots: SceneSpec[]): SceneSpec[] {
  const input = task.input as Record<string, unknown>
  if (task.kind === 'final-render') {
    const raw = input.scenes
    if (Array.isArray(raw) && raw.length) {
      return raw.map((item) => {
        const scene = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>
        return {
          scriptText: String(scene.scriptText || ''),
          visualPrompt: String(scene.visualPrompt || ''),
          durationSec: narrationAwareDuration(
            Number(scene.durationSec) > 0 ? Number(scene.durationSec) : 3,
            scene.narration,
          ),
          rollType: String(scene.rollType || 'b-roll'),
          motion: toShotMotion(scene.motion),
          beats: toSceneBeats(scene.beats),
        }
      })
    }
    return projectShots
  }
  return [{
    scriptText: String(input.scriptText || ''),
    visualPrompt: String(input.visualPrompt || ''),
    durationSec: narrationAwareDuration(
      Number(input.durationSec) > 0 ? Number(input.durationSec) : 3,
      input.narration,
    ),
    rollType: String(input.rollType || 'b-roll'),
    motion: toShotMotion(input.shotMotion),
    beats: toSceneBeats(input.beats),
  }]
}

// ---------- 运行时时间线（内嵌进 HTML，禁止使用模板字符串以免与外层冲突） ----------

const RUNTIME_SCRIPT = `
var CFG = window.__SCENE_CONFIG
var tl = gsap.timeline({ paused: true, defaults: { duration: 0.6, ease: 'power3.out' } })
function q(id) { return document.getElementById(id) }

// handle 余量：入场须在前 0.5s 内完成、退场从「时长-0.5s」才开始，
// 首尾各 0.5s 画面完整可裁，供成片合成时的交叉转场消耗；短镜头按时长 35% 压缩
var HANDLE = 0.5
function handleOf(duration) { return Math.min(HANDLE, duration * 0.35) }

// 矢量角度 → 屏幕方向分量：0=向右 90=向上 180=向左 270=向下（CSS y 轴向下取负 sin）
function dirOf(angle) {
  var rad = (angle || 0) * Math.PI / 180
  return { x: Math.cos(rad), y: -Math.sin(rad) }
}
// 速度档位 → 退场时长/距离/缓动：快档走得更远更陡（加速离场）
var EXIT_SPEED = {
  static: { dur: 0.42, dist: 0, ease: 'power2.in' },
  slow: { dur: 0.5, dist: 90, ease: 'power2.in' },
  medium: { dur: 0.42, dist: 150, ease: 'power2.in' },
  fast: { dur: 0.32, dist: 260, ease: 'power3.in' }
}
var ENTER_DIST = { static: 0, slow: 70, medium: 110, fast: 180 }

// 词级拆分：中日韩逐字、拉丁按词，供 text-cascade 使用
function splitWords(el) {
  var text = el.textContent
  el.textContent = ''
  var tokens = text.match(/[A-Za-z0-9]+|\\s+|[^\\sA-Za-z0-9]/g) || []
  var spans = []
  tokens.forEach(function (tok) {
    if (/^\\s+$/.test(tok)) { el.appendChild(document.createTextNode(tok)); return }
    var span = document.createElement('span')
    span.className = 'w'
    span.textContent = tok
    el.appendChild(span)
    spans.push(span)
  })
  return spans
}

// 找到第一个数字并包进 span，供 emp-count-up 补间
function setupCountUp(container) {
  var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    var node = walker.currentNode
    var match = node.nodeValue.match(/\\d+(?:\\.\\d+)?/)
    if (!match) continue
    var span = document.createElement('span')
    span.className = 'count'
    span.textContent = match[0]
    var parent = node.parentNode
    parent.insertBefore(document.createTextNode(node.nodeValue.slice(0, match.index)), node)
    parent.insertBefore(span, node)
    node.nodeValue = node.nodeValue.slice(match.index + match[0].length)
    return { el: span, target: parseFloat(match[0]), decimals: (match[0].split('.')[1] || '').length }
  }
  return null
}

function normalizeEntrance(id) {
  if (id === 'ent-draw-on') return 'ent-mask-reveal'
  if (id === 'ent-text-cascade' || id === 'txt-word-by-word' || id === 'txt-keyword-pop') return 'cascade'
  if (id === 'ent-pop-scale' || id === 'ent-rise' || id === 'ent-blur-focus' || id === 'ent-mask-reveal' || id === 'ent-slide-fade') return id
  return 'ent-slide-fade'
}

// 入场变体：全部带位移/缩放/模糊，禁止裸淡入；入场统一减速缓动
// 弹性档位换算（与 Remotion 端同一 ζ 口径）：back.out(1.2) ≈ 过冲 5% ≈ ζ0.7
// ≈ spring{damping:14,stiffness:100}；back.out(1.6) 过冲 ≈9.5% 逼近廉价区（ζ<0.55 即过冲>12%），已降档
function entranceTween(targets, kind, at, dur, stagger) {
  var vars = { duration: dur, ease: 'power3.out', stagger: stagger || 0 }
  if (kind === 'ent-pop-scale') {
    tl.fromTo(targets, { scale: 0.8, autoAlpha: 0 }, Object.assign({ scale: 1, autoAlpha: 1, ease: 'back.out(1.2)' }, vars, { ease: 'back.out(1.2)' }), at)
  } else if (kind === 'ent-rise') {
    tl.fromTo(targets, { y: 40, autoAlpha: 0 }, Object.assign({ y: 0, autoAlpha: 1 }, vars), at)
  } else if (kind === 'ent-blur-focus') {
    tl.fromTo(targets, { filter: 'blur(8px)', autoAlpha: 0 }, Object.assign({ filter: 'blur(0px)', autoAlpha: 1 }, vars), at)
  } else if (kind === 'ent-mask-reveal') {
    tl.fromTo(targets, { clipPath: 'inset(0% 100% 0% 0%)', y: 16 }, Object.assign({ clipPath: 'inset(0% 0% 0% 0%)', y: 0, ease: 'power3.inOut' }, vars, { ease: 'power3.inOut' }), at)
  } else {
    tl.fromTo(targets, { x: 60, autoAlpha: 0 }, Object.assign({ x: 0, autoAlpha: 1 }, vars), at)
  }
}

// 背景微动：呼吸/漂浮周期按场景时长整分，保证有限次 repeat 且总长恰好覆盖场景
function breathe(target, prop, amount, start, total, targetPeriod) {
  if (!target || total <= 0.4) return
  var n = Math.max(1, Math.round(total / targetPeriod))
  var leg = total / (2 * n)
  var from = {}
  from[prop] = prop === 'scale' ? 1 : 0
  var to = { duration: leg, ease: 'sine.inOut', yoyo: true, repeat: 2 * n - 1, immediateRender: false }
  to[prop] = amount
  tl.fromTo(target, from, to, start)
}

function addCamera(cam, id, start, total) {
  var vars = { duration: total, ease: 'sine.inOut', immediateRender: false }
  if (id === 'cam-pull-back') tl.fromTo(cam, { scale: 1.05 }, Object.assign({ scale: 1 }, vars), start)
  else if (id === 'cam-pan') tl.fromTo(cam, { x: 14 }, Object.assign({ x: -14 }, vars), start)
  else if (id === 'cam-whip-pan') tl.fromTo(cam, { x: 22 }, Object.assign({ x: -22 }, vars), start)
  else if (id === 'cam-crash-zoom') tl.fromTo(cam, { scale: 1 }, Object.assign({ scale: 1.06 }, vars), start)
  else if (id) tl.fromTo(cam, { scale: 1 }, Object.assign({ scale: 1.05 }, vars), start)
}

// 退场：起点固定在「场景末尾 - handle」；矢量存在时位移方向按 angle、时长与距离按 speed 档位，
// 缓动接力：exit 用加速 ease（power2.in/power3.in），与下一镜的减速入场在缝上速度连续
function addExit(id, content, indexEl, exitAt, hout, vec) {
  var spec = EXIT_SPEED[vec && vec.speed ? vec.speed : 'medium'] || EXIT_SPEED.medium
  var dur = Math.min(spec.dur, hout)
  var to = { autoAlpha: 0, duration: dur, ease: spec.ease }
  if (id === 'ext-shrink-fade') to.scale = 0.92
  if (id === 'ext-mask-close') { to.clipPath = 'inset(0% 100% 0% 0%)'; to.y = -14 }
  if (vec && typeof vec.angle === 'number' && spec.dist > 0) {
    var d = dirOf(vec.angle)
    to.x = d.x * spec.dist
    to.y = d.y * spec.dist
  } else if (id !== 'ext-shrink-fade' && id !== 'ext-mask-close') {
    to.x = -40
  }
  tl.to(content, to, exitAt)
  if (indexEl) tl.to(indexEl, { y: -10, autoAlpha: 0, duration: Math.min(0.24, dur), ease: 'power2.in' }, exitAt)
}

// 新转场预设的单镜内「出侧准备动作」：成片合成时由 Remotion 完成双侧衔接，
// 这里只负责让镜头以正确的运动趋势收尾；返回 true 表示已替代标准退场
function addSeamPrep(presetId, seam, vec, cam, content, endT, hout) {
  var d = vec && typeof vec.angle === 'number' ? dirOf(vec.angle) : { x: -1, y: 0 }
  if (presetId === 'trn-whip-pan') {
    // 甩镜：末端容器快速平移 + blur 渐增模拟方向模糊
    tl.to(cam, { xPercent: d.x * 38, yPercent: d.y * 38, duration: 0.3, ease: 'power2.in' }, endT - 0.3)
    tl.fromTo(cam, { filter: 'blur(0px)' }, { filter: 'blur(14px)', duration: 0.3, ease: 'power2.in', immediateRender: false }, endT - 0.3)
    return true
  }
  if (presetId === 'trn-zoom-through' || presetId === 'trn-infinite-zoom') {
    // 缩放穿越：向焦点放大 + 轻微 blur；zoomTarget 是文字描述，
    // 焦点统一取内容重心偏上，精确坐标需布局系统提供
    var zoomK = seam && seam.zoomTarget ? 5 : 4
    tl.to(cam, { scale: zoomK, transformOrigin: '50% 42%', duration: 0.38, ease: 'power2.in' }, endT - 0.38)
    tl.fromTo(cam, { filter: 'blur(0px)' }, { filter: 'blur(6px)', duration: 0.3, ease: 'power2.in', immediateRender: false }, endT - 0.3)
    return true
  }
  if (presetId === 'trn-shape-morph') {
    // 形变：主内容用 clip-path 收束为简单几何形，为下一镜的形变交接做准备
    var clip = seam && seam.maskShape === 'inset' ? 'inset(36% 32% 36% 32% round 28px)' : 'circle(9% at 50% 50%)'
    tl.to(content, { clipPath: clip, duration: 0.44, ease: 'power3.inOut' }, endT - 0.48)
    return true
  }
  if (presetId === 'trn-speed-ramp') {
    // 速度斜坡：逐帧渲染下 timeScale 补间不可寻址，
    // 用等效的「压缩窗口 + expo.in 长距位移」表达 exit 段整体加速
    tl.to(content, { x: d.x * 320, y: d.y * 320, autoAlpha: 0, duration: 0.26, ease: 'expo.in' }, endT - 0.26)
    tl.to(cam, { xPercent: d.x * 8, yPercent: d.y * 8, duration: 0.26, ease: 'expo.in' }, endT - 0.26)
    return true
  }
  if (presetId === 'trn-world-pan') {
    // 世界平移：整景按矢量方向横移，线性 ease 不减速到零，保持巡航速度出画
    tl.to(cam, { xPercent: d.x * 55, yPercent: d.y * 55, duration: hout, ease: 'none' }, endT - hout)
    return true
  }
  return false
}

// 场景切换：位移/擦除/穿越接力，禁止裸 crossfade；vec/seam 来自前镜
function addTransition(id, prevSel, nextSel, boundary, vec, seam) {
  var d = vec && typeof vec.angle === 'number' ? dirOf(vec.angle) : { x: -1, y: 0 }
  if (id === 'trn-hard-cut') {
    tl.to(prevSel, { autoAlpha: 0, duration: 0.02, ease: 'none' }, boundary)
    tl.fromTo(nextSel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: 'none' }, boundary)
  } else if (id === 'trn-wipe-mask') {
    if (seam && seam.maskShape === 'circle') {
      tl.fromTo(nextSel, { clipPath: 'circle(0% at 50% 50%)', autoAlpha: 1 }, { clipPath: 'circle(142% at 50% 50%)', duration: 0.55, ease: 'power3.inOut' }, boundary - 0.2)
    } else {
      tl.fromTo(nextSel, { clipPath: 'inset(0% 0% 0% 100%)', autoAlpha: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'power3.inOut' }, boundary - 0.2)
    }
    tl.to(prevSel, { autoAlpha: 0, duration: 0.08, ease: 'none' }, boundary + 0.3)
  } else if (id === 'trn-zoom-through' || id === 'trn-infinite-zoom') {
    // 前镜已由 addSeamPrep 向焦点放大，这里接后镜的反向对称入场
    tl.to(prevSel, { autoAlpha: 0, duration: 0.16, ease: 'power1.in' }, boundary - 0.1)
    tl.fromTo(nextSel, { scale: 0.25, autoAlpha: 0, filter: 'blur(6px)' }, { scale: 1, autoAlpha: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power3.out' }, boundary - 0.08)
  } else if (id === 'trn-whip-pan') {
    // 后镜从矢量反方向入画同向运动，blur 渐清，与前镜的甩出共享一条运动曲线
    tl.to(prevSel, { autoAlpha: 0, duration: 0.04, ease: 'none' }, boundary)
    tl.fromTo(nextSel, { xPercent: -d.x * 38, yPercent: -d.y * 38, filter: 'blur(14px)', autoAlpha: 1 }, { xPercent: 0, yPercent: 0, filter: 'blur(0px)', duration: 0.34, ease: 'power3.out' }, boundary - 0.02)
  } else if (id === 'trn-shape-morph') {
    // 后镜从前镜收束成的同一几何形里展开
    var closed = seam && seam.maskShape === 'inset' ? 'inset(36% 32% 36% 32% round 28px)' : 'circle(9% at 50% 50%)'
    var open = seam && seam.maskShape === 'inset' ? 'inset(0% 0% 0% 0% round 0px)' : 'circle(142% at 50% 50%)'
    tl.fromTo(nextSel, { clipPath: closed, autoAlpha: 1 }, { clipPath: open, duration: 0.5, ease: 'power3.inOut' }, boundary - 0.04)
    tl.to(prevSel, { autoAlpha: 0, duration: 0.1, ease: 'none' }, boundary + 0.12)
  } else if (id === 'trn-speed-ramp') {
    // 前镜已加速甩出，后镜从同向高速入画并减速接住
    tl.to(prevSel, { autoAlpha: 0, duration: 0.03, ease: 'none' }, boundary)
    tl.fromTo(nextSel, { x: -d.x * 180, y: -d.y * 180, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }, boundary - 0.02)
  } else if (id === 'trn-world-pan') {
    // 世界巡航：后镜作为相邻世界区域同向滑入，缓出但不急停
    tl.to(prevSel, { autoAlpha: 0, duration: 0.06, ease: 'none' }, boundary + 0.3)
    tl.fromTo(nextSel, { xPercent: -d.x * 60, yPercent: -d.y * 60, autoAlpha: 1 }, { xPercent: 0, yPercent: 0, duration: 0.55, ease: 'power1.out' }, boundary - 0.08)
  } else if (id === 'trn-flash-cut') {
    // 白闪：上升-保持-衰减的不对称包络，峰值处换景
    tl.fromTo('#flash-layer', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07, ease: 'power2.in' }, boundary - 0.07)
    tl.to('#flash-layer', { autoAlpha: 0, duration: 0.2, ease: 'power2.out' }, boundary + 0.07)
    tl.to(prevSel, { autoAlpha: 0, duration: 0.02, ease: 'none' }, boundary)
    tl.fromTo(nextSel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: 'none' }, boundary)
  } else if (id === 'trn-defocus-dissolve') {
    // 失焦叠化：透明度交叉只发生在双方都模糊的窗口内
    tl.fromTo(prevSel, { filter: 'blur(0px)' }, { filter: 'blur(16px)', duration: 0.45, ease: 'sine.in', immediateRender: false }, boundary - 0.45)
    tl.to(prevSel, { autoAlpha: 0, duration: 0.3, ease: 'sine.inOut' }, boundary - 0.15)
    tl.fromTo(nextSel, { autoAlpha: 0, filter: 'blur(16px)' }, { autoAlpha: 1, duration: 0.3, ease: 'sine.inOut' }, boundary - 0.15)
    tl.to(nextSel, { filter: 'blur(0px)', duration: 0.4, ease: 'sine.out' }, boundary + 0.15)
  } else if (id === 'trn-match-carry') {
    tl.to(prevSel, { scale: 1.05, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, boundary - 0.3)
    tl.fromTo(nextSel, { scale: 0.97, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, boundary - 0.08)
  } else {
    tl.to(prevSel, { xPercent: -10, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, boundary - 0.32)
    tl.fromTo(nextSel, { xPercent: 10, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out' }, boundary - 0.08)
  }
}

CFG.scenes.forEach(function (scene, i) {
  var S = scene.start
  var D = scene.duration
  // 扩展预设族的接管标志(hyperframes-motion 注入脚本负责被接管槽位的动作)
  var ovr = scene.overrides || {}
  var HIN = handleOf(D)
  var HOUT = handleOf(D)
  var cam = q('cam-' + i)
  var content = q('content-' + i)
  var title = q('title-' + i)
  var underline = q('underline-' + i)
  var kicker = q('kicker-' + i)
  var indexEl = q('index-' + i)
  var linesWrap = q('lines-' + i)
  var lines = Array.prototype.slice.call(linesWrap ? linesWrap.querySelectorAll('.line') : [])

  // V3 节拍调度:beats 里的绝对时间点(相对镜头起点,秒)优先于默认节奏
  var beats = scene.beats || []
  function beatsOf(action) { return beats.filter(function (b) { return b.action === action }) }
  var enterBeats = beatsOf('enter')
  var empBeats = beatsOf('emphasize')
  var countBeats = beatsOf('count')
  var exitBeats = beatsOf('exit')

  var wantCount = scene.emphasis === 'emp-count-up' || countBeats.length > 0
  var count = null
  if (wantCount && linesWrap) count = setupCountUp(linesWrap)
  if (!count && wantCount && title) count = setupCountUp(title)

  // 背景层：径向渐变呼吸 + 双色块漂浮视差（画面任何时刻至少一处微动）
  breathe(q('bg-' + i), 'scale', 1.015, S, D, 4)
  breathe(q('blob-a-' + i), 'y', -12, S, D, 3.4)
  breathe(q('blob-a-' + i), 'x', 8, S, D, 5)
  breathe(q('blob-b-' + i), 'y', 10, S, D, 4.6)
  addCamera(cam, scene.camera, S, D)

  // 入场：标题先、正文后；全部动作压缩在 handle 窗口（前 0.5s）内完成，首个动画 ≤0.15s
  // ovr.entrance=true 时标题/正文入场由扩展族注入脚本接管,这里只保留眉题/序号/矢量容器
  var kind = normalizeEntrance(scene.entrance)
  var inStart = S + (i === 0 ? 0.04 : 0.1)
  var inEnd = S + Math.max(HIN, (i === 0 ? 0.04 : 0.1) + 0.2)
  // V3:有 enter 节拍时入场序列起点改由最早的 enter 决定(fromTo 初始态让元素在该时点前保持隐藏)
  if (enterBeats.length) {
    inStart = S + Math.min(enterBeats[0].at, Math.max(0, D - HOUT - 0.4))
    inEnd = inStart + Math.max(0.3, HIN)
  }
  // snappy 入场时长 240-360ms(spec 带宽 240-400ms 取中偏下),power3.out 前 1/3 时间走完 70% 行程
  var dur = Math.max(0.24, Math.min(0.36, (inEnd - inStart) * 0.72))
  // 入场矢量：内容容器从矢量反方向入画、按矢量方向运动（元素级动画照常叠加其上）
  if (content && scene.entranceVector && typeof scene.entranceVector.angle === 'number') {
    var ed = dirOf(scene.entranceVector.angle)
    var edist = ENTER_DIST[scene.entranceVector.speed || 'medium'] || ENTER_DIST.medium
    if (edist > 0) tl.fromTo(content, { x: -ed.x * edist, y: -ed.y * edist }, { x: 0, y: 0, duration: Math.min(dur + 0.08, inEnd - inStart), ease: 'power3.out' }, inStart)
  }
  // 层间错峰:kicker 0 / title +0.04 / lines +0.1 / index +0.14(非等距滞后,禁同帧齐动)
  if (kicker) tl.fromTo(kicker, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: dur * 0.75 }, inStart)
  if (indexEl) tl.fromTo(indexEl, { y: -14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: dur * 0.75 }, inStart + 0.14)
  if (ovr.entrance) {
    // 扩展入场族(残影/冲击帧/坠落/级联/蓄力等)已由 hyperframes-motion 注入脚本实现
  } else if (kind === 'cascade') {
    if (title) {
      var titleSpans = splitWords(title)
      var titleAt = inStart + 0.04
      var titleAmount = Math.max(0, Math.min(0.1, inEnd - titleAt - dur))
      tl.fromTo(titleSpans, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: dur, stagger: { amount: titleAmount } }, titleAt)
    }
    if (lines.length && !count) {
      lines.forEach(function (line, li) {
        var spans = splitWords(line)
        var lineAt = inStart + 0.12 + li * 0.03
        var avail = Math.max(0.14, inEnd - lineAt)
        var lineDur = Math.max(0.12, Math.min(0.26, avail * 0.8))
        var amount = Math.max(0, Math.min(0.08, avail - lineDur))
        tl.fromTo(spans, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: lineDur, stagger: { amount: amount } }, lineAt)
      })
    } else if (lines.length) {
      entranceTween(lines, 'ent-rise', inStart + 0.12, dur * 0.9, 0.04)
    }
  } else {
    if (title) entranceTween(title, kind, inStart + 0.04, dur, 0)
    if (lines.length) entranceTween(lines, kind, inStart + 0.1, dur * 0.9, 0.04)
  }

  // 强调：非空 emphasis → 场景中段画 accent 底线；count-up 数字跳动；pulse/shake 附加
  // midT 上限保证强调动画（约 0.45s）完成后，退场 handle 前仍有短暂定格
  // V3:emphasize/count 节拍存在时,强调时间点从场景中段改为节拍指定(clamp 到入场后、退场前);
  // 显式节拍豁免 D>=1.8 的时长门槛(配音驱动的短镜头也要执行编导指定的节拍)
  var clampBeatT = function (t) { return Math.max(inEnd + 0.05, Math.min(t, S + D - 0.25)) }
  var hasBeatEmphasis = empBeats.length > 0 || countBeats.length > 0
  if (((scene.emphasis && D >= 1.8) || hasBeatEmphasis) && underline) {
    var midT = Math.max(inEnd + 0.15, Math.min(S + D * 0.45, S + D - HOUT - 0.55))
    var firstEmpT = hasBeatEmphasis
      ? clampBeatT(S + (empBeats.length ? empBeats[0].at : countBeats[0].at))
      : midT
    tl.fromTo(underline, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power3.inOut' }, firstEmpT)
    if (count) {
      var countT = countBeats.length ? clampBeatT(S + countBeats[0].at) : midT - 0.1
      // 滚动时长=读数时长的近似:词级时间戳到不了 GSAP 端(能力边界),
      // 用「到下一节拍的间隔」代读数时长,夹在 [0.4,1.2]s(<400ms 沦为闪变、>1.2s 观众嫌慢)
      var countDur
      if (countBeats.length) {
        var cAt = countBeats[0].at
        var nextAt = null
        beats.forEach(function (b) { if (b.at > cAt + 0.001 && (nextAt === null || b.at < nextAt)) nextAt = b.at })
        countDur = Math.max(0.4, Math.min(1.2, nextAt !== null ? nextAt - cAt : 0.8))
      } else countDur = Math.min(0.9, D * 0.3)
      var proxy = { v: 0 }
      tl.to(proxy, { v: count.target, duration: countDur, ease: 'power1.inOut', onUpdate: function () { count.el.textContent = proxy.v.toFixed(count.decimals) } }, countT)
    }
    if (empBeats.length && title) {
      empBeats.forEach(function (b) {
        var t = clampBeatT(S + b.at)
        if (/hit/i.test(b.presetId || '') || /重音/.test(b.note || '')) {
          // hit-stop 顿帧:预备下压 → atMs 起时间线空档 0.08s(≈2.4 帧,期间该目标无任何补间
          // =完全冻结)→ 弹出+落定;全片次数配额由 lint 把关,渲染端只执行
          tl.to(title, { scale: 0.985, duration: 0.08, ease: 'power2.in', transformOrigin: 'left center' }, t - 0.08)
          tl.to(title, { scale: 1.07, duration: 0.1, ease: 'power3.out', transformOrigin: 'left center' }, t + 0.08)
          tl.to(title, { scale: 1, duration: 0.26, ease: 'power2.inOut' }, t + 0.18)
        } else {
          // 撞拍脉冲:attack 提前 0.1s 起步使 scale 峰值恰落 atMs,decay 0.28s(攻短衰长)
          tl.to(title, { scale: 1.06, duration: 0.1, ease: 'power2.out', transformOrigin: 'left center' }, t - 0.1)
          tl.to(title, { scale: 1, duration: 0.28, ease: 'power2.inOut' }, t)
        }
      })
    } else if (scene.emphasis === 'emp-pulse' && title) {
      tl.to(title, { scale: 1.04, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1, transformOrigin: 'left center' }, midT)
    } else if (scene.emphasis === 'emp-shake' && title) {
      tl.to(title, { x: 6, duration: 0.06, ease: 'sine.inOut', yoyo: true, repeat: 5 }, midT)
    }
  }

  // 退场：多镜时最后一个场景保持定格；单镜任务若声明了 exit/seam/矢量则烘焙出侧动作，
  // 供成片交叉转场消耗（seam 准备动作优先于标准退场）
  var isLast = i === CFG.scenes.length - 1
  var bakeExit = !isLast || (CFG.scenes.length === 1 && !!(scene.exit || (scene.seam && scene.seam.presetId) || scene.exitVector))
  // V3:显式 exit 节拍强制烘焙退场,起点取最早 exit(clamp 到入场后、镜尾前)
  if (exitBeats.length) bakeExit = true
  if (bakeExit && content) {
    var exitAt = S + D - HOUT
    if (exitBeats.length) exitAt = Math.max(inEnd + 0.1, Math.min(S + exitBeats[0].at, S + D - 0.2))
    if (ovr.transition) {
      // 出侧被扩展转场片段整体接管(間拍要求镜尾全静止,序号也不再单独收)
    } else if (ovr.exit) {
      // 内容退场由扩展退场族注入脚本负责,这里只同步收掉序号
      if (indexEl) tl.to(indexEl, { y: -10, autoAlpha: 0, duration: 0.24, ease: 'power2.in' }, exitAt)
    } else {
      var seamId = scene.seam ? scene.seam.presetId : ''
      var prepped = seamId ? addSeamPrep(seamId, scene.seam, scene.exitVector, cam, content, S + D, HOUT) : false
      if (!prepped) addExit(scene.exit, content, indexEl, exitAt, HOUT, scene.exitVector)
      else if (indexEl) tl.to(indexEl, { autoAlpha: 0, duration: 0.2, ease: 'power2.in' }, S + D - 0.24)
    }
  }
})

// 场景切换由前一场景的接缝驱动（seam.presetId 优先于 transitionOut）；
// 扩展转场族(間拍/光圈/形状承接/三回PAN/压黑等)由注入脚本实现,默认转场让位
for (var i = 1; i < CFG.scenes.length; i++) {
  var prevScene = CFG.scenes[i - 1]
  if (prevScene.overrides && prevScene.overrides.transition) continue
  addTransition(prevScene.transitionOut || 'trn-push', '#scene-' + (i - 1), '#scene-' + i, CFG.scenes[i].start, prevScene.exitVector, prevScene.seam)
}
tl.fromTo('#scene-0', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'power2.out' }, 0)
tl.fromTo('#progress-fill', { scaleX: 0 }, { scaleX: 1, duration: CFG.duration, ease: 'none' }, 0)

window.__timelines = window.__timelines || {}
window.__timelines.storyboard = tl
`

// ---------- HTML 生成 ----------

function alphaHex(color: string, alpha: string, fallback: string) {
  return /^#[0-9a-fA-F]{6}$/.test(color) ? `${color}${alpha}` : fallback
}

/** SVG feTurbulence 噪点纹理 data URI（# 需转义为 %23） */
const GRAIN_URI = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='140' height='140' filter='url(%23n)' opacity='0.55'/></svg>")`

/** cssVars 注入 :root：键名归一为 --xxx 且只允许安全字符，值剔除会破坏 CSS 结构的符号 */
function cssVarBlock(vars: Record<string, string>): string {
  const rows: string[] = []
  for (const [rawKey, rawValue] of Object.entries(vars)) {
    const key = rawKey.startsWith('--') ? rawKey : `--${rawKey}`
    if (!/^--[a-zA-Z0-9_-]+$/.test(key)) continue
    const value = String(rawValue).replace(/[{};<>]/g, '').trim()
    if (!value) continue
    rows.push(`${key}:${value}`)
  }
  return rows.length ? `:root{${rows.join(';')}}\n` : ''
}

type MotionVectorConfig = { angle: number | null; speed: string } | null

function vectorConfig(vector: MotionVector | undefined): MotionVectorConfig {
  if (!vector) return null
  return { angle: typeof vector.angle === 'number' ? vector.angle : null, speed: vector.speed }
}

/** 场景数组 → 扩展族接管计划(时间口径与 RUNTIME_SCRIPT/config 完全一致) */
function buildScenePlans(scenes: SceneSpec[]): SceneMotionPlan[] {
  let cursor = 0
  return scenes.map((scene, index) => {
    const start = cursor
    cursor += scene.durationSec
    const seam = scene.motion.seam
    const beats = scene.beats ?? []
    return {
      index,
      start,
      durationSec: scene.durationSec,
      sceneCount: scenes.length,
      entrance: scene.motion.entrance,
      emphasis: scene.motion.emphasis,
      exit: scene.motion.exit,
      transitionId: seam?.presetId || scene.motion.transitionOut,
      maskShape: seam?.maskShape || '',
      exitAngle: typeof scene.motion.exitVector?.angle === 'number' ? scene.motion.exitVector.angle : null,
      hasEntranceVector: !!scene.motion.entranceVector,
      hasExitVector: !!scene.motion.exitVector,
      hasEnterBeats: beats.some((beat) => beat.action === 'enter'),
      hasEmphasisBeats: beats.some((beat) => beat.action === 'emphasize' || beat.action === 'count'),
      hasExitBeats: beats.some((beat) => beat.action === 'exit'),
    }
  })
}

// 导出供 tests/lib/hyperframes-motion.test.ts 做整页结构校验(纯函数,无 IO)
export function buildHtml(options: {
  scenes: SceneSpec[]
  width: number
  height: number
  palette: Palette
  fonts: Fonts
  title: string
  rendering?: StyleRendering
}) {
  const { scenes, width, height, palette, fonts, title, rendering } = options
  const halftone = rendering?.halftone === true
  const total = scenes.reduce((sum, scene) => sum + scene.durationSec, 0)
  const plans = buildScenePlans(scenes)
  const overrides = plans.map((plan) => resolveSceneOverrides(plan))
  let cursor = 0
  const sections = scenes.map((scene, index) => {
    const start = cursor
    cursor += scene.durationSec
    const { title: sceneTitle, lines } = splitScript(scene.scriptText, scene.visualPrompt)
    const blobColor = index % 2 ? palette.accent2 : palette.accent
    const blobColorB = index % 2 ? palette.accent : palette.secondary
    const clipStart = Math.max(0, start - 0.6)
    const clipDuration = Math.min(total - clipStart, scene.durationSec + 1.2)
    const lineHtml = lines.map((line) => `<p class="line">${escapeHtml(line)}</p>`).join('')
    // halftone 打开时阴影类色块改用 radial-gradient 网点纹理背景
    const blobStyle = (color: string) => halftone
      ? `background-color:transparent;background-image:radial-gradient(circle, ${escapeHtml(color)} 1.6px, transparent 2px);background-size:18px 18px`
      : `background:${escapeHtml(color)}`
    // 特效结构按需注入:残影族要标题克隆层(叠在 .title-wrap 内),冲击帧族要放射闪层;
    // 只对真正被接管的槽位注入(带 beats/超短镜头回退时不加冗余节点)
    const plan = plans[index]
    const ovr = overrides[index]
    const emphasisActive = !plan.hasEmphasisBeats && plan.durationSec >= 1.8
    const needsClones = sceneNeedsClones({
      entrance: ovr.entrance ? plan.entrance : '',
      emphasis: emphasisActive ? plan.emphasis : '',
      exit: ovr.exit ? plan.exit : '',
    })
    const escapedTitle = escapeHtml(sceneTitle)
    const titleBlock = needsClones
      ? `<div class="title-wrap"><h1 class="title" id="title-${index}">${escapedTitle}</h1><h1 class="title fx-clone" id="fx-clone-${index}-0" aria-hidden="true">${escapedTitle}</h1><h1 class="title fx-clone" id="fx-clone-${index}-1" aria-hidden="true">${escapedTitle}</h1></div>`
      : `<h1 class="title" id="title-${index}">${escapedTitle}</h1>`
    const flashLayer = ovr.entrance && sceneNeedsFlash(plan.entrance)
      ? `\n    <div class="fx-flash" id="fx-flash-${index}"></div>`
      : ''
    return `<section id="scene-${index}" class="clip scene" data-start="${clipStart}" data-duration="${clipDuration}" data-track-index="1">
  <div class="cam" id="cam-${index}">
    <div class="bg" id="bg-${index}">
      <div class="blob blob-a" id="blob-a-${index}" style="${blobStyle(blobColor)}"></div>
      <div class="blob blob-b" id="blob-b-${index}" style="${blobStyle(blobColorB)}"></div>
    </div>
    <div class="content" id="content-${index}">
      <div class="kicker" id="kicker-${index}">SCENE ${String(index + 1).padStart(2, '0')} · ${escapeHtml(scene.rollType.toUpperCase())}</div>
      ${titleBlock}
      <div class="underline" id="underline-${index}"></div>
      <div class="lines" id="lines-${index}">${lineHtml}</div>
    </div>
    <div class="index" id="index-${index}">${String(index + 1).padStart(2, '0')}</div>${flashLayer}
  </div>
</section>`
  }).join('\n')

  const config = {
    duration: total,
    scenes: scenes.reduce<Array<Record<string, unknown>>>((list, scene, index) => {
      const start = list.reduce((sum, item) => sum + Number(item.duration), 0)
      const seam = scene.motion.seam
      list.push({
        start,
        duration: scene.durationSec,
        entrance: scene.motion.entrance,
        emphasis: scene.motion.emphasis,
        exit: scene.motion.exit,
        // seam.presetId 优先于 transitionOut 快捷字符串
        transitionOut: seam?.presetId || scene.motion.transitionOut,
        camera: scene.motion.camera,
        entranceVector: vectorConfig(scene.motion.entranceVector),
        exitVector: vectorConfig(scene.motion.exitVector),
        seam: seam ? { presetId: seam.presetId, zoomTarget: seam.zoomTarget, maskShape: seam.maskShape } : null,
        beats: scene.beats && scene.beats.length > 0 ? scene.beats : null,
        // 扩展族接管标志:RUNTIME_SCRIPT 据此让位对应槽位的默认动作
        overrides: overrides[index],
      })
      return list
    }, []),
  }
  const configJson = JSON.stringify(config).replace(/</g, '\\u003c')
  // 扩展运动族注入脚本(空串 = 全部回退默认,不注入)
  const motionScript = buildMotionScripts(plans)
  const bgTint = alphaHex(palette.primary, '0f', 'rgba(255,255,255,0.06)')

  const grainOpacity = rendering?.grainOverlayOpacity ?? 0
  const vignette = rendering?.vignette ?? 0
  const overlays = [
    '<div class="flash" id="flash-layer"></div>',
    // 压黑转场族的全局黑场层,任一镜命中才注入
    anyNeedsDipLayer(plans.map((plan) => plan.transitionId)) ? '<div class="dip" id="dip-layer"></div>' : '',
    grainOpacity > 0 ? '<div class="overlay grain"></div>' : '',
    vignette > 0 ? '<div class="overlay vignette"></div>' : '',
  ].filter(Boolean).join('\n')

  const css = `${cssVarBlock(rendering?.cssVars ?? {})}*{box-sizing:border-box;margin:0}
html,body{width:100%;height:100%;overflow:hidden;background:${palette.bg};color:${palette.primary};font-family:${fontStack(fonts.body)}}
.root{position:relative;width:100%;height:100%}
.scene{position:absolute;inset:0;opacity:0;visibility:hidden;overflow:hidden}
.cam{position:absolute;inset:0;transform-origin:center center}
.bg{position:absolute;inset:-6%;background:radial-gradient(130% 105% at 22% 14%,${bgTint} 0%,${palette.bg} 62%)}
.blob{position:absolute;border-radius:50%;filter:blur(${halftone ? '3px' : '90px'})}
.blob-a{width:46vmax;height:46vmax;top:-14%;right:-12%;opacity:.16}
.blob-b{width:36vmax;height:36vmax;bottom:-16%;left:-10%;opacity:.12}
.content{position:absolute;left:8%;right:8%;bottom:14%;clip-path:inset(0% 0% 0% 0%)}
.kicker{font-size:clamp(16px,1.3vw,22px);letter-spacing:.32em;text-transform:uppercase;color:${palette.secondary};margin-bottom:26px}
.title{font-family:${fontStack(fonts.display)};font-size:clamp(44px,4.8vw,76px);line-height:1.24;font-weight:760;max-width:20em}
.underline{width:132px;height:6px;background:${palette.accent};border-radius:3px;margin:26px 0 6px;transform:scaleX(0);transform-origin:left center}
.lines{margin-top:22px}
.line{font-size:clamp(24px,2.1vw,34px);line-height:1.62;color:${palette.primary};opacity:.84;max-width:30em}
.index{position:absolute;top:6%;right:7%;font-family:${fontStack(fonts.display)};font-size:clamp(80px,8vw,150px);font-weight:760;color:${palette.primary};opacity:.1;line-height:1}
.count{color:${palette.accent};font-weight:760;font-variant-numeric:tabular-nums}
.w{display:inline-block;white-space:pre}
.title-wrap{position:relative}
.fx-clone{position:absolute;top:0;left:0;width:100%;opacity:0;visibility:hidden;pointer-events:none}
.fx-flash{position:absolute;inset:0;opacity:0;visibility:hidden;pointer-events:none;background:repeating-conic-gradient(from 0deg at 50% 45%, ${palette.primary} 0deg 3deg, ${palette.bg} 3deg 12deg);mix-blend-mode:difference}
.dip{position:absolute;inset:0;background:#000;opacity:0;visibility:hidden;pointer-events:none}
.flash{position:absolute;inset:0;background:#ffffff;opacity:0;visibility:hidden;pointer-events:none}
.overlay{position:absolute;inset:0;pointer-events:none}
.grain{background-image:${GRAIN_URI};background-repeat:repeat;opacity:${grainOpacity}}
.vignette{background:radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,${vignette}) 100%)}
.progress{position:absolute;left:0;right:0;bottom:0;height:5px;background:${alphaHex(palette.primary, '1a', 'rgba(255,255,255,0.1)')}}
.progress-fill{position:absolute;inset:0;background:${palette.accent};transform:scaleX(0);transform-origin:left center}`

  return `<!doctype html><html><head><meta charset="utf-8">
<meta name="hyperframes:composition" data-composition-id="storyboard" data-width="${width}" data-height="${height}" data-fps="30" data-duration="${total}">
<title>${escapeHtml(title)}</title>
<style>${css}</style>
<script src="./gsap.min.js"></script>
</head><body>
<main class="root">
${sections}
${overlays}
<div class="progress"><div class="progress-fill" id="progress-fill"></div></div>
</main>
<script>window.__SCENE_CONFIG=${configJson}</script>
<script>${RUNTIME_SCRIPT}</script>
${motionScript ? `<script>${motionScript}</script>` : ''}
</body></html>`
}

// ---------- 执行入口 ----------

/** narration.assetId → 镜头音频文件绝对路径;缺失/越界/非音频时返回 undefined */
function narrationAudioPath(projectDir: string, shot: Shot | undefined, narration: unknown): string | undefined {
  if (!shot || !narration || typeof narration !== 'object') return undefined
  const assetId = (narration as Record<string, unknown>).assetId
  if (typeof assetId !== 'string' || !assetId) return undefined
  const asset = shot.assetVersions.find((item) => item.id === assetId)
  if (!asset || !asset.mimeType.startsWith('audio/')) return undefined
  try {
    const absolute = resolveInside(projectDir, asset.relativePath)
    return existsSync(absolute) ? absolute : undefined
  } catch {
    return undefined
  }
}

export async function executeHyperframes(task: GenerationTask, context: { signal?: AbortSignal } = {}) {
  const project = await getProject(task.projectId)
  const input = task.input as Record<string, unknown>
  const projectShots: SceneSpec[] = project.shots.map((shot) => ({
    scriptText: shot.scriptText,
    visualPrompt: shot.visualPrompt,
    durationSec: narrationAwareDuration(shot.durationSec, shot.narration),
    rollType: shot.rollType,
    motion: shot.motion,
    beats: toSceneBeats(shot.beats),
  }))
  const scenes = extractScenes(task, projectShots)
  const style = input.style ? (input.style as ProjectStyleMeta) : undefined
  const workspace = resolveInside(getProjectDir(task.projectId), 'hyperframes', task.id)
  await mkdir(workspace, { recursive: true })
  await copyFile(path.resolve('node_modules/gsap/dist/gsap.min.js'), path.join(workspace, 'gsap.min.js'))
  const [width, height] = dimensions(project.aspectRatio)
  const html = buildHtml({
    scenes,
    width,
    height,
    palette: resolvePalette(style),
    fonts: resolveFonts(style),
    title: project.title,
    rendering: style?.rendering,
  })
  await writeFile(path.join(workspace, 'index.html'), html, 'utf8')
  const output = path.join(workspace, `${task.id}.mp4`)
  if (process.platform === 'win32') {
    const configured = process.env.HYPERFRAMES_COMMAND || 'hyperframes'
    if (/["&|<>]/.test(configured)) throw new Error('HYPERFRAMES_COMMAND 包含不安全字符')
    const commandLine = `${configured} render "${workspace}" --output "${output}"`
    await spawnChecked(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', commandLine], workspace, 20 * 60_000, { signal: context.signal })
  } else {
    await spawnChecked(process.env.HYPERFRAMES_COMMAND || 'hyperframes', ['render', workspace, '--output', output], workspace, 20 * 60_000, { signal: context.signal })
  }
  // 单镜任务有配音音频时,用 ffmpeg 把音轨 mux 进产出视频;失败不阻断,保留无声视频
  // (final-render 多景多音轨的拼接归 Remotion 管线,HyperFrames 成片保持无声现状)
  let finalOutput = output
  if (task.kind !== 'final-render') {
    const shot = task.shotId ? project.shots.find((item) => item.id === task.shotId) : undefined
    const narration = (input.narration && typeof input.narration === 'object' ? input.narration : undefined) ?? shot?.narration
    const audioPath = narrationAudioPath(getProjectDir(task.projectId), shot, narration)
    if (audioPath) {
      const muxed = path.join(workspace, `${task.id}-narrated.mp4`)
      try {
        await spawnChecked(
          'ffmpeg',
          ['-y', '-i', output, '-i', audioPath, '-c:v', 'copy', '-c:a', 'aac', '-shortest', muxed],
          workspace,
          5 * 60_000,
          { signal: context.signal },
        )
        finalOutput = muxed
      } catch (error) {
        console.warn(`[hyperframes] 配音 mux 失败,保留无声视频:${error instanceof Error ? error.message : String(error)}`)
      }
    }
  }
  return { buffer: await readFile(finalOutput), mimeType: 'video/mp4', fileName: `${task.id}.mp4`, model: 'hyperframes', source: 'hyperframes' }
}
