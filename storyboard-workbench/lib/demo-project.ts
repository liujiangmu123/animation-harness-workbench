/**
 * 内置示例项目《为什么天空是蓝色的》——buildDemoProject() 纯函数，零外部 API。
 *
 * 给新用户一份"开箱即读"的全链路数据示范：
 * - 台词 + 估算对齐（alignedBy='estimate'）的词级时间戳：4.2 字/秒 + 标点分级停顿，
 *   无真实音频（assetId 留空 + source='none' 是 schema 的合法形态）
 * - beats 节拍单：enter 预载 -200ms / 字卡预载 -300ms / emphasize 撞拍 -100ms /
 *   exit 收尾 +120ms / count 数字滚动 / swap 换角（带 note）/ chart 计数器载荷
 * - elements 元素编排：主体唯一，fate 示范 exit / swap / persist
 * - seam 接缝：缩放穿越（zoomTarget）+ 元素继承（carryOver）+ 硬切 + audioBridge J 桥
 * 全部数据通过 ProjectSchema.parse，可直接落盘。
 */
import {
  ProjectSchema,
  type BeatEvent,
  type NarrationWord,
  type Project,
  type Shot,
  type ShotElement,
} from '@/lib/contracts'
import type { ShotScience } from '@/lib/science/schemas'

/** 示例项目应用的内置风格（style-seeds 真实 ID）：深空蓝底扁平矢量，贴合大气/光学主题 */
export const DEMO_STYLE_ID = 'kurzgesagt-flat-cosmos'

export const DEMO_TITLE_BASE = '《为什么天空是蓝色的》示例'

/** 纯函数产物的占位时间戳；真实落盘时由 project-store 写入当下时间 */
const DEMO_TIMESTAMP = '2026-07-20T00:00:00.000Z'

/** 示例项目标题带时间戳防重名（API 层调用） */
export function demoProjectTitle(now: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${DEMO_TITLE_BASE} ${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

// ---------- 词级时间戳装配：4.2 字/秒 + 标点分级停顿 ----------
// 停顿分级与 narration-store 估算口径一致：句读 360 / 分冒 240 / 逗顿 180 / 破省 350。
// 标点只产生停顿不产生词条；durationMs = 最后一个词的 endMs（尾部静音归 tailMs）。

const MS_PER_CHAR = 238 // 1000 / 4.2 ≈ 238ms/字
const NARRATION_TAIL_MS = 400

function pauseMsOf(token: string): number | null {
  if (/^[。！？]$/.test(token)) return 360
  if (/^[；：]$/.test(token)) return 240
  if (/^[，、]$/.test(token)) return 180
  if (/^[…—]+$/.test(token)) return 350
  return null
}

type NarrationTrack = { scriptText: string; words: NarrationWord[]; durationMs: number }

/** 手工分词的台词 → 词级时间戳：词按字数 × 238ms 推进，标点推进停顿 */
function buildTrack(tokens: string[]): NarrationTrack {
  const words: NarrationWord[] = []
  let cursor = 0
  for (const token of tokens) {
    const pause = pauseMsOf(token)
    if (pause !== null) {
      cursor += pause
      continue
    }
    const startMs = cursor
    const endMs = startMs + Array.from(token).length * MS_PER_CHAR
    words.push({ text: token, startMs, endMs })
    cursor = endMs
  }
  return {
    scriptText: tokens.join(''),
    words,
    durationMs: words.length ? words[words.length - 1].endMs : 0,
  }
}

function wordAt(track: NarrationTrack, text: string): NarrationWord {
  const word = track.words.find((item) => item.text === text)
  if (!word) throw new Error(`demo-project 装配错误：词表中不存在锚词「${text}」`)
  return word
}

// 节拍时机四式（与节拍工艺口径一致：宁早勿晚，绝不迟到）
const enterAt = (word: NarrationWord) => Math.max(0, word.startMs - 200) // 图形预载
const textEnterAt = (word: NarrationWord) => Math.max(0, word.startMs - 300) // 字卡/数据预载（须可读）
const hitAt = (word: NarrationWord) => Math.max(0, word.startMs - 100) // 撞拍提前约 3 帧
const exitAfter = (word: NarrationWord, lagMs = 120) => word.endMs + lagMs // 短语尾收势

type DemoShotInput = {
  id: string
  sequence: number
  track: NarrationTrack
  visualPrompt: string
  notes: string
  motion: Shot['motion']
  elements: ShotElement[]
  beats: BeatEvent[]
  science: ShotScience
}

function makeShot(input: DemoShotInput): Shot {
  // audio-first：镜头时长 = 配音 durationMs + tailMs（与 syncShotDurations 同一换算）
  const durationSec = Math.min(600, Math.max(0.5, Math.round((input.track.durationMs + NARRATION_TAIL_MS) / 100) / 10))
  return {
    id: input.id,
    sequence: input.sequence,
    rollType: 'b-roll',
    mediaType: 'motion',
    durationSec,
    scriptText: input.track.scriptText,
    visualPrompt: input.visualPrompt,
    generationMethod: 'remotion',
    notes: input.notes,
    motion: input.motion,
    narration: {
      assetId: '', // 无真实音频的合法形态：assetId 空串 + source='none'
      source: 'none',
      voice: '',
      model: '',
      durationMs: input.track.durationMs,
      tailMs: NARRATION_TAIL_MS,
      words: input.track.words,
      alignedBy: 'estimate',
      textSnapshot: input.track.scriptText,
    },
    beats: [...input.beats].sort((a, b) => a.atMs - b.atMs),
    elements: input.elements,
    assetVersions: [],
    taskStatus: 'idle',
    reviewStatus: 'unreviewed',
    science: input.science,
  }
}

// ---------- 五个镜头（两幕）----------

/** 镜头 1（第一幕·钩子）：enter -200 预载 / 撞拍 / count+chart 载荷 / zoom-through 接缝 */
function shot1(): Shot {
  const track = buildTrack([
    '你', '有没有', '想过', '，', '太阳光', '明明', '是', '白色的', '，',
    '天空', '却', '偏偏', '是', '蓝色的', '？',
    '答案', '不在', '天上', '，', '而在', '你', '头顶', '这层', '看不见的', '空气', '里', '。',
    '今天', '我们', '跟着', '一束', '阳光', '，', '走完', '这趟', '八分钟', '的', '旅程', '。',
  ])
  return makeShot({
    id: 'shot_demo_01',
    sequence: 1,
    track,
    visualPrompt:
      '主体: 太阳光束——一束暖白色平行光从左上角的太阳射向右下的地球，穿过深蓝黑的太空；地球边缘包着薄薄发光的大气层蓝色弧光；左下角一张等宽字体的光速读数计数器小卡片。扁平矢量插画，深空留白。',
    notes:
      '【第一幕·一束光的旅程｜示例镜头】开场用反差钩子而非"大家好"。示范：enter -200ms 预载、emphasize 撞拍、count+chart 计数器载荷、audio-first 时长（durationSec = 配音 + 尾余量）。',
    motion: {
      entrance: 'ent-slide-fade',
      emphasis: 'emp-accent-pulse',
      exit: 'ext-shrink-fade',
      transitionOut: 'trn-zoom-through',
      camera: '',
      syncNotes: '光束入场压「太阳光」，撞拍压「蓝色的」，光速计数与「八分钟」同步落定',
      seam: {
        presetId: 'trn-zoom-through',
        intent: 'zoom-in-detail',
        overlapFrames: 10,
        carryOver: [],
        zoomTarget: '大气层边缘的蓝色弧光',
        maskShape: '',
        sfx: 'whoosh',
        note: '总→分：从太空全景推进大气层内部，次级画框 = 大气层弧光',
      },
    },
    elements: [
      { name: '太阳光束', role: 'protagonist', description: '从左上射向地球的暖白色平行光束，末端带柔光', fate: 'persist' },
      { name: '大气层', role: 'support', description: '地球边缘一层薄薄发光的淡蓝色弧光壳', fate: 'persist' },
      { name: '光速读数', role: 'ambient', description: '角落等宽字体计数器卡片，滚动显示光速数值', fate: 'exit' },
    ],
    beats: [
      {
        atMs: enterAt(wordAt(track, '太阳光')),
        action: 'enter',
        target: '太阳光束',
        presetId: 'ent-slide-fade',
        anchor: '太阳光',
        note: '主体预载：比锚词早 200ms 滑入，词读完前落定',
      },
      {
        atMs: hitAt(wordAt(track, '蓝色的')),
        action: 'emphasize',
        target: '太阳光束',
        presetId: 'emp-accent-pulse',
        anchor: '蓝色的',
        note: '撞拍：峰值压在「蓝色的」重读音节上（提前约 3 帧）',
      },
      {
        atMs: enterAt(wordAt(track, '空气')),
        action: 'enter',
        target: '大气层',
        presetId: 'ent-mask-reveal',
        anchor: '空气',
        note: '揭示型入场：大气层本来就在那里，被擦亮呼应「看不见的空气」',
      },
      {
        atMs: wordAt(track, '八分钟').startMs,
        action: 'count',
        target: '光速读数',
        presetId: 'emp-count-up',
        anchor: '八分钟',
        note: 'chart:{"type":"counter","values":[299792458],"unit":"m/s"}',
      },
      {
        atMs: exitAfter(wordAt(track, '旅程')),
        action: 'exit',
        target: '光速读数',
        presetId: 'ext-shrink-fade',
        anchor: '旅程',
        note: '数据讲完即退：锚短语尾 +120ms 收势',
      },
    ],
    science: {
      narrativeRole: 'hook',
      analogy: '',
      sources: [{ title: '真空光速 c = 299792458 m/s（SI 定义值）；日地距离约 1.5 亿公里，阳光约 8 分钟到达' }],
      factCheck: 'verified',
      refutation: '',
    },
  })
}

/** 镜头 2（第一幕·认知缺口）：swap 换角带 note / fate exit·swap / carryOver 埋点 */
function shot2(): Shot {
  const track = buildTrack([
    '白色的', '阳光', '其实', '是', '一支', '七色军团', '，',
    '红橙黄绿青蓝紫', '全', '挤在', '同一束', '光里', '。',
    '可', '一头', '扎进', '大气层', '，',
    '它们', '就', '撞上了', '数不清的', '空气分子', '，',
    '一场', '看不见的', '大筛选', '就此', '开场', '。',
  ])
  return makeShot({
    id: 'shot_demo_02',
    sequence: 2,
    track,
    visualPrompt:
      '主体: 太阳光束触到大气层顶被棱镜式拆解成七色光谱扇面；微观视角里成群圆润的空气分子漂浮；光谱末端一颗亮蓝色发光的蓝色光子被高光单独勾出；大气层宏观弧光在角落淡出。扁平矢量插画。',
    notes:
      '【第一幕·一束光的旅程｜示例镜头】认知缺口。示范：swap 换角（带 note）、元素 fate=swap/exit、辅助元素预载；蓝色光子在此埋点，经 seam.carryOver 交棒下一镜。',
    motion: {
      entrance: 'ent-pop-scale',
      emphasis: 'emp-pulse',
      exit: 'ext-shrink-fade',
      transitionOut: 'trn-match-carry',
      camera: '',
      syncNotes: '拆解 swap 压「七色军团」，分子脉冲压「空气分子」',
      seam: {
        presetId: 'trn-match-carry',
        intent: 'cause-effect',
        overlapFrames: 12,
        carryOver: [{ element: '蓝色光子', fromRole: 'prop', toRole: 'hero', transform: 'scale-up' }],
        zoomTarget: '',
        maskShape: '',
        sfx: '',
        note: 'carryOver 示范：蓝色光子从光谱中被挑出，放大接管下一镜（前后镜提示词同名同色同形）',
      },
    },
    elements: [
      { name: '太阳光束', role: 'protagonist', description: '与第 1 镜同一束光，触到大气层顶后被拆解成七色光谱', fate: 'swap' },
      { name: '大气层', role: 'support', description: '宏观蓝色弧光，微观视角展开后退场', fate: 'exit' },
      { name: '空气分子', role: 'support', description: '圆润的浅蓝灰色小球分子，成群漂浮', fate: 'persist' },
      { name: '蓝色光子', role: 'support', description: '一颗亮蓝色发光圆点光子，带高光描边', fate: 'persist' },
    ],
    beats: [
      {
        atMs: enterAt(wordAt(track, '白色的')),
        action: 'enter',
        target: '太阳光束',
        presetId: 'ent-slide-fade',
        anchor: '白色的',
        note: '主体先入（预载钳到 0）：首拍不冷场',
      },
      {
        atMs: hitAt(wordAt(track, '七色军团')),
        action: 'swap',
        target: '太阳光束',
        presetId: '',
        anchor: '七色军团',
        note: 'swap 示范：白色太阳光束在此拆解，由七色光谱原位接棒（旧走新来一拍完成）',
      },
      {
        atMs: exitAfter(wordAt(track, '大气层')),
        action: 'exit',
        target: '大气层',
        presetId: 'ext-shrink-fade',
        anchor: '大气层',
        note: '宏观弧光退位：视角转入大气层内部，短语尾 +120ms 收',
      },
      {
        atMs: enterAt(wordAt(track, '撞上了')),
        action: 'enter',
        target: '空气分子',
        presetId: 'ent-pop-scale',
        anchor: '撞上了',
        note: '预载：分子在「撞上了」读出前 200ms 就位，撞击才有对象',
      },
      {
        atMs: hitAt(wordAt(track, '空气分子')),
        action: 'emphasize',
        target: '空气分子',
        presetId: 'emp-pulse',
        anchor: '空气分子',
        note: '点名撞拍：被点到的分子心跳一下',
      },
      {
        atMs: enterAt(wordAt(track, '大筛选')),
        action: 'enter',
        target: '蓝色光子',
        presetId: 'ent-pop-scale',
        anchor: '大筛选',
        note: '为交接预热：蓝色光子提前登场（seam.carryOver 的主角）',
      },
    ],
    science: {
      narrativeRole: 'problem',
      analogy: '白光是挤在同一束里的七色军团',
      sources: [],
      factCheck: 'verified',
      refutation: '',
    },
  })
}

/** 镜头 3（第二幕·核心机制）：carryOver 主角不重复 enter / count 真实数据 / 来源标注 */
function shot3(): Shot {
  const track = buildTrack([
    '秘密', '叫', '瑞利散射', '：',
    '波长', '越短', '的', '光', '，', '被', '分子', '弹开', '得', '越厉害', '。',
    '蓝光', '的', '波长', '只有', '四百五十', '纳米', '，',
    '被', '散射', '的', '本事', '是', '红光', '的', '五倍', '还多', '，',
    '于是', '整片', '天空', '都被', '抖落的', '蓝光', '点亮', '了', '。',
  ])
  return makeShot({
    id: 'shot_demo_03',
    sequence: 3,
    track,
    visualPrompt:
      '主体: 蓝色光子——与上一镜同一颗亮蓝色发光的蓝色光子，在成群空气分子之间弹珠般连续折向，散射路径用发光虚线描出；画面下方一把横向波长标尺，标出四百五十纳米（蓝）与七百纳米（红）刻度对比。扁平矢量插画。',
    notes:
      '【第二幕·蓝色的答案｜示例镜头】核心机制。示范：carryOver 到位的主角用 emphasize 回应而不重复 enter、count 数字与旁白同步落定、science.sources 数据来源标注。',
    motion: {
      entrance: 'ent-draw-on',
      emphasis: 'emp-accent-pulse',
      exit: 'ext-slide-accel',
      transitionOut: 'trn-hard-cut',
      camera: '',
      syncNotes: '标尺描线压「波长」，计数落定压「四百五十」，反差撞「五倍」',
      seam: {
        presetId: 'trn-hard-cut',
        intent: 'contrast',
        overlapFrames: 0,
        carryOver: [],
        zoomTarget: '',
        maskShape: '',
        sfx: '',
        note: '反问转折：硬切踩在下一镜「那为什么」的句读上（对撞语义留给 contrast）',
      },
    },
    elements: [
      { name: '蓝色光子', role: 'protagonist', description: '一颗亮蓝色发光圆点光子，带高光描边——与上一镜同一颗（carryOver 到位）', fate: 'persist' },
      { name: '空气分子', role: 'support', description: '圆润的浅蓝灰色小球分子，被撞时轻微弹开', fate: 'persist' },
      { name: '波长标尺', role: 'support', description: '横向刻度标尺，标出 450nm 蓝光与 700nm 红光对比', fate: 'exit' },
    ],
    beats: [
      {
        atMs: hitAt(wordAt(track, '瑞利散射')),
        action: 'emphasize',
        target: '蓝色光子',
        presetId: 'emp-accent-pulse',
        anchor: '瑞利散射',
        note: 'carryOver 主角已在场：点题时撞拍回应，不重复 enter',
      },
      {
        atMs: textEnterAt(wordAt(track, '波长')),
        action: 'enter',
        target: '波长标尺',
        presetId: 'ent-draw-on',
        anchor: '波长',
        note: '数据元素预载 -300ms：标尺在「波长」读出前描线就位',
      },
      {
        atMs: hitAt(wordAt(track, '弹开')),
        action: 'emphasize',
        target: '空气分子',
        presetId: 'emp-pulse',
        anchor: '弹开',
        note: '动作动词撞拍：分子把光弹开',
      },
      {
        atMs: wordAt(track, '四百五十').startMs,
        action: 'count',
        target: '波长标尺',
        presetId: 'emp-count-up',
        anchor: '四百五十',
        note: '蓝光波长 450 纳米（真实值）：读数与旁白同步，落定即重音',
      },
      {
        atMs: hitAt(wordAt(track, '五倍')),
        action: 'emphasize',
        target: '蓝色光子',
        presetId: 'emp-accent-pulse',
        anchor: '五倍',
        note: '数据反差撞拍：散射强度 (700/450)⁴ ≈ 5.8 倍',
      },
      {
        atMs: exitAfter(wordAt(track, '点亮')),
        action: 'exit',
        target: '波长标尺',
        presetId: 'ext-slide-accel',
        anchor: '点亮',
        note: '数据讲完退场：让位给整片天空被点亮的画面',
      },
    ],
    science: {
      narrativeRole: 'explain',
      analogy: '同样的风吹得动纸片吹不动石头——短波长的蓝光就是那张纸片',
      sources: [{ title: '瑞利散射：散射强度与波长四次方成反比', note: '(700/450)⁴ ≈ 5.8，蓝光被散射约为红光的 5-6 倍' }],
      factCheck: 'verified',
      refutation: '',
    },
  })
}

/** 镜头 4（第二幕·反例与推论）：双元素错峰退场 / audioBridge J 桥 */
function shot4(): Shot {
  const track = buildTrack([
    '那', '为什么', '不是', '紫色的', '天空', '？',
    '紫光', '确实', '散射得', '更凶', '，',
    '可', '太阳', '送来的', '紫光', '本来', '就少', '，',
    '人眼', '对它', '也', '不敏感', '。',
    '等到', '日落', '，', '阳光', '要', '斜穿', '更厚的', '大气', '，',
    '蓝光', '半路', '散尽', '，', '只剩', '红橙', '铺满', '天边', '。',
  ])
  return makeShot({
    id: 'shot_demo_04',
    sequence: 4,
    track,
    visualPrompt:
      '左半: 一颗黯淡的紫色光子与一枚简笔人眼图标，旁注「占比少·不敏感」；右半: 日落太阳贴着地平线，阳光斜穿更厚的大气层剖面，蓝光中途散失，红橙光铺满天边。扁平矢量插画，左右分栏构图。',
    notes:
      '【第二幕·蓝色的答案｜示例镜头】反例与推论。示范：双元素错峰退场（+120/+370ms）、seam.audioBridge J 桥（下一镜声音先行 400ms）、一镜内场景转换。',
    motion: {
      entrance: 'ent-blur-focus',
      emphasis: 'emp-highlight-sweep',
      exit: 'ext-mask-close',
      transitionOut: 'trn-hard-cut',
      camera: '',
      syncNotes: '紫色光子随「紫色的」入场，日落场景由虚到实聚焦，「红橙」扫光撞拍',
      seam: {
        presetId: 'trn-hard-cut',
        intent: 'chapter',
        overlapFrames: 0,
        carryOver: [],
        audioBridge: { type: 'J', offsetMs: 400 },
        zoomTarget: '',
        maskShape: '',
        sfx: '',
        note: '进入总结章：J 桥示范——下一镜结论字卡的声音先行 400ms 制造期待',
      },
    },
    elements: [
      { name: '日落太阳', role: 'protagonist', description: '贴着地平线的橙红色太阳，光线斜穿大气剖面', fate: 'persist' },
      { name: '紫色光子', role: 'support', description: '黯淡的紫色圆点光子，配「占比少·不敏感」小标注', fate: 'exit' },
      { name: '人眼图标', role: 'support', description: '简笔人眼图标，示意视觉灵敏度', fate: 'exit' },
    ],
    beats: [
      {
        atMs: enterAt(wordAt(track, '紫色的')),
        action: 'enter',
        target: '紫色光子',
        presetId: 'ent-pop-scale',
        anchor: '紫色的',
        note: '反例登场：紫色光子预载亮相',
      },
      {
        atMs: enterAt(wordAt(track, '人眼')),
        action: 'enter',
        target: '人眼图标',
        presetId: 'ent-slide-fade',
        anchor: '人眼',
        note: '证据元素入场：人眼灵敏度示意',
      },
      {
        atMs: exitAfter(wordAt(track, '不敏感')),
        action: 'exit',
        target: '人眼图标',
        presetId: 'ext-shrink-fade',
        anchor: '不敏感',
        note: '证据讲完先退（短语尾 +120ms）',
      },
      {
        atMs: exitAfter(wordAt(track, '不敏感'), 370),
        action: 'exit',
        target: '紫色光子',
        presetId: 'ext-shrink-fade',
        anchor: '不敏感',
        note: '紫色被排除：与人眼图标错峰 250ms 收场',
      },
      {
        atMs: enterAt(wordAt(track, '日落')),
        action: 'enter',
        target: '日落太阳',
        presetId: 'ent-blur-focus',
        anchor: '日落',
        note: '场景转入黄昏：由虚到实聚焦',
      },
      {
        atMs: hitAt(wordAt(track, '红橙')),
        action: 'emphasize',
        target: '日落太阳',
        presetId: 'emp-highlight-sweep',
        anchor: '红橙',
        note: '结论色撞拍：红橙扫过天边',
      },
    ],
    science: {
      narrativeRole: 'evidence',
      analogy: '',
      sources: [
        { title: '为什么天空不是紫色：太阳光谱中紫光占比低 + 人眼对紫光灵敏度低', note: '日落偏红 = 光程变长，短波长中途散尽' },
      ],
      factCheck: 'verified',
      refutation: '',
    },
  })
}

/** 镜头 5（第二幕·总结）：字卡 -300ms 预载 / 底线强调 / 末镜省略 seam 的合法形态 */
function shot5(): Shot {
  const track = buildTrack([
    '所以', '天空', '的', '蓝', '，',
    '不是', '大气', '本来的', '颜色', '，',
    '而是', '亿万', '空气分子', '替', '太阳光', '做的', '一次', '筛选', '。',
    '下次', '抬头', '，',
    '你', '看到的', '其实', '是', '一场', '进行了', '四十六亿年', '的', '光的', '散射', '实验', '。',
  ])
  return makeShot({
    id: 'shot_demo_05',
    sequence: 5,
    track,
    visualPrompt:
      '主体: 结论字卡——「天空的蓝 = 空气分子的筛选」居中排版；背景一颗小小的亮蓝色发光的蓝色光子悬浮，四周稀疏的空气分子点阵；深蓝渐变底，安静收束。扁平矢量插画。',
    notes:
      '【第二幕·蓝色的答案｜示例镜头】总结收束。示范：字卡类 -300ms 预载（此处钳到 0）、emp-underline-draw 底线强调、末镜不设 seam（省略即合法）。',
    motion: {
      entrance: 'ent-text-cascade',
      emphasis: 'emp-underline-draw',
      exit: 'ext-shrink-fade',
      transitionOut: '',
      camera: '',
      syncNotes: '字卡级联跟读「所以…」，底线描画压「四十六亿年」',
    },
    elements: [
      { name: '结论字卡', role: 'protagonist', description: '居中排版的结论字卡：「天空的蓝 = 空气分子的筛选」', fate: 'persist' },
      { name: '蓝色光子', role: 'support', description: '一颗亮蓝色发光圆点光子，带高光描边（全片线索谢幕）', fate: 'exit' },
    ],
    beats: [
      {
        atMs: textEnterAt(wordAt(track, '所以')),
        action: 'enter',
        target: '结论字卡',
        presetId: 'ent-text-cascade',
        anchor: '所以',
        note: '字卡预载 -300ms（钳到 0）：逐词级联跟随语速',
      },
      {
        atMs: enterAt(wordAt(track, '抬头')),
        action: 'enter',
        target: '蓝色光子',
        presetId: 'ent-pop-scale',
        anchor: '抬头',
        note: '主角谢幕回归：呼应全片线索',
      },
      {
        atMs: hitAt(wordAt(track, '四十六亿年')),
        action: 'emphasize',
        target: '结论字卡',
        presetId: 'emp-underline-draw',
        anchor: '四十六亿年',
        note: '关键数字底线描画：太阳已照耀约 46 亿年',
      },
      {
        atMs: exitAfter(wordAt(track, '实验')),
        action: 'exit',
        target: '蓝色光子',
        presetId: 'ext-shrink-fade',
        anchor: '实验',
        note: '收尾：光子缩回天空，片终',
      },
    ],
    science: {
      narrativeRole: 'summary',
      analogy: '',
      sources: [{ title: '太阳年龄约 46 亿年', note: '太阳系形成于约 45.7-46 亿年前' }],
      factCheck: 'verified',
      refutation: '',
    },
  })
}

/**
 * 构建内置示例项目（纯函数，可重复调用，结果确定）。
 * 落盘时由调用方负责替换 id/title/时间戳（见 app/api/projects/demo/route.ts）。
 */
export function buildDemoProject(): Project {
  const project: Project = {
    version: '1.0',
    id: 'project_demo_sky_blue',
    title: DEMO_TITLE_BASE,
    brief:
      '内置示例：用两幕五个镜头讲清"为什么天空是蓝色的"。本项目展示台词、配音词级时间戳（估算对齐）、节拍单、元素编排、接缝转场与 chart 载荷的完整数据形态，无需任何外部 API，可直接改写复用。',
    aspectRatio: '16:9',
    status: 'draft',
    shots: [shot1(), shot2(), shot3(), shot4(), shot5()],
    createdAt: DEMO_TIMESTAMP,
    updatedAt: DEMO_TIMESTAMP,
    science: {
      topic: '为什么天空是蓝色的',
      audience: 'general',
      keyTakeaway: '天空的蓝色来自空气分子对短波长蓝光的瑞利散射，而非大气本身有颜色',
      misconceptions: ['天空是蓝色的，因为它反射了海洋的颜色', '大气本身是一种蓝色气体', '日落变红是因为空气里灰尘更多'],
      openLoops: [],
    },
  }
  return ProjectSchema.parse(project)
}
