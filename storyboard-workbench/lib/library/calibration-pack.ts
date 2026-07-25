import type { StylePreset } from '@/lib/contracts'

/**
 * 黄金集校准工作流：把一套风格变成可直接执行的校准 markdown 文档（纯函数，无 IO，同输入同输出）。
 * 流程：同批 3 景别 × ≥3 候选 → 验收清单逐张打分 → 三景别全过才锁定 styleSuffix 为黄金集。
 * - 三条校准 prompt 是可直接粘贴的成品：景别主体句 + styleSuffix + 色板行 + Negative 行；
 *   主体句优先取 DESIGN 第十章示例，其次按 category 模板映射，未覆盖类别走通用模板。
 * - V3 可选字段有则增益、无则整节跳过（不输出空节）：lightingScript.promptLine 与
 *   surface.promptWords 追加在 styleSuffix 之后；negativeDiscipline 的 hard 条目增补
 *   Negative 行（去重）；firstImpression.oneLiner 进速览头；consistencyRecipe 出规程节。
 */

type ShotSlot = 'far' | 'mid' | 'close'

const SHOT_META: Record<ShotSlot, { title: string }> = {
  far: { title: '远景 · wide establishing' },
  mid: { title: '中景 · medium shot' },
  close: { title: '近景 · extreme close-up' },
}

const SHOT_ORDER: ShotSlot[] = ['far', 'mid', 'close']

/** 景别标签 → 槽位：远景/全景→far，中景→mid，特写/近景→close */
const SHOT_LABELS: Array<[RegExp, ShotSlot]> = [
  [/远景|全景/, 'far'],
  [/中景/, 'mid'],
  [/特写|近景/, 'close'],
]

type ShotTriple = Record<ShotSlot, string>

/** 未覆盖类别的通用三景别主体句（英文，直接可粘贴） */
const GENERIC_SUBJECTS: ShotTriple = {
  far: 'a wide establishing shot of the main subject in its environment',
  mid: 'a medium shot of the main subject with its key supporting elements',
  close: 'an extreme close-up of the most characteristic detail of the main subject',
}

/** 共享三景别主体句模板：CATEGORY_SUBJECTS 把 349 库的全部类别映射到这里 */
const SUBJECT_TEMPLATES = {
  science: {
    far: 'a wide establishing shot of the main subject in its environment',
    mid: 'a medium shot of the core mechanism with a clear focal hierarchy',
    close: 'an extreme close-up of the key detail that explains how it works',
  },
  engineering: {
    far: 'a wide establishing shot of the full machine or structure in its working context',
    mid: 'a medium shot of the core assembly with its key components visible',
    close: 'an extreme close-up of one precision joint or mechanism',
  },
  naturalHistory: {
    far: 'a wide field scene of flora and fauna in their natural habitat',
    mid: 'a medium shot of one specimen presented like a naturalist plate',
    close: 'an extreme close-up of the specimen\'s most distinctive detail',
  },
  tech: {
    far: 'a wide establishing shot of the futuristic world',
    mid: 'a medium shot of the hero device or figure at the center of the scene',
    close: 'an extreme close-up of glowing surface and interface detail',
  },
  culture: {
    far: 'a wide establishing shot of a traditional scene in its landscape',
    mid: 'a medium shot of the cultural motif at the center of the scene',
    close: 'an extreme close-up of craft pattern and material detail',
  },
  character: {
    far: 'a wide shot of the hero character standing small in a vast scene',
    mid: 'a medium shot of the hero character',
    close: 'a close-up of the hero character\'s face and expression',
  },
  graphicDesign: {
    far: 'a wide poster-like composition with bold shapes and structured layout',
    mid: 'a medium shot of the central graphic motif',
    close: 'an extreme close-up of typographic and geometric detail',
  },
  infographic: {
    far: 'a wide overview composition showing the whole data story',
    mid: 'a medium shot of the central chart or diagram',
    close: 'an extreme close-up of one annotated data point',
  },
  photography: {
    far: 'a wide establishing shot of the location at the decisive hour',
    mid: 'a medium shot of the subject caught in a candid moment',
    close: 'a tight close-up portrait with shallow depth of field',
  },
  cinema: {
    far: 'a wide cinematic establishing shot of the story\'s key location',
    mid: 'a medium shot of the protagonist in a quiet charged pause',
    close: 'an extreme close-up of a story-loaded object',
  },
  game: {
    far: 'a wide vista of the game world seen from a scenic overlook',
    mid: 'a medium shot of the player character ready for action',
    close: 'an extreme close-up of an iconic piece of equipment',
  },
  fineArt: {
    far: 'a wide composition of figures in a grand setting',
    mid: 'a medium shot of the central figure in an expressive gesture',
    close: 'an extreme close-up of surface texture and mark-making',
  },
  atmosphere: {
    far: 'a wide atmospheric scene that embodies the signature mood of this aesthetic',
    mid: 'a medium shot of the emblematic objects arranged as a still life',
    close: 'an extreme close-up of the signature texture and material',
  },
  webUi: {
    far: 'a wide full-page hero layout of the website on screen',
    mid: 'a medium shot of the key interface module',
    close: 'an extreme close-up of buttons, type and micro-interactions',
  },
  architecture: {
    far: 'a wide establishing shot of the building in its landscape',
    mid: 'a medium shot of the signature interior space in natural light',
    close: 'an extreme close-up of a material junction and structural detail',
  },
  craft: {
    far: 'a wide tabletop scene of the handcrafted world',
    mid: 'a medium shot of the crafted hero object',
    close: 'an extreme close-up of tactile material grain',
  },
  print: {
    far: 'a wide printed-page composition with the full layout visible',
    mid: 'a medium shot of the central printed illustration',
    close: 'an extreme close-up of ink, halftone dots and paper texture',
  },
} satisfies Record<string, ShotTriple>

/** category → 三景别主体句模板；未覆盖类别（含用户自造类别）回退 GENERIC_SUBJECTS */
const CATEGORY_SUBJECTS: Record<string, ShotTriple> = {
  通用: GENERIC_SUBJECTS,
  科教: SUBJECT_TEMPLATES.science,
  科普: SUBJECT_TEMPLATES.science,
  频道基因: SUBJECT_TEMPLATES.science,
  科学影像: SUBJECT_TEMPLATES.science,
  工程: SUBJECT_TEMPLATES.engineering,
  博物志: SUBJECT_TEMPLATES.naturalHistory,
  科技: SUBJECT_TEMPLATES.tech,
  科幻视觉: SUBJECT_TEMPLATES.tech,
  AI原生美学: SUBJECT_TEMPLATES.tech,
  数字艺术: SUBJECT_TEMPLATES.tech,
  当代数字美学: SUBJECT_TEMPLATES.tech,
  人文: SUBJECT_TEMPLATES.culture,
  世界文化: SUBJECT_TEMPLATES.culture,
  中华美学: SUBJECT_TEMPLATES.culture,
  日式美学: SUBJECT_TEMPLATES.culture,
  儿童: SUBJECT_TEMPLATES.character,
  绘本传统: SUBJECT_TEMPLATES.character,
  插画大师: SUBJECT_TEMPLATES.character,
  插画传统: SUBJECT_TEMPLATES.character,
  世界插画工艺: SUBJECT_TEMPLATES.character,
  工作室语言: SUBJECT_TEMPLATES.character,
  设计: SUBJECT_TEMPLATES.graphicDesign,
  设计流派: SUBJECT_TEMPLATES.graphicDesign,
  趋势前沿: SUBJECT_TEMPLATES.graphicDesign,
  信息设计: SUBJECT_TEMPLATES.infographic,
  摄影流派: SUBJECT_TEMPLATES.photography,
  摄影拓展: SUBJECT_TEMPLATES.photography,
  电影视觉: SUBJECT_TEMPLATES.cinema,
  游戏美术: SUBJECT_TEMPLATES.game,
  美术史经典: SUBJECT_TEMPLATES.fineArt,
  当代艺术家: SUBJECT_TEMPLATES.fineArt,
  网络美学: SUBJECT_TEMPLATES.atmosphere,
  情绪色彩: SUBJECT_TEMPLATES.atmosphere,
  唱片亚文化: SUBJECT_TEMPLATES.atmosphere,
  网站美学: SUBJECT_TEMPLATES.webUi,
  建筑空间: SUBJECT_TEMPLATES.architecture,
  材质工艺: SUBJECT_TEMPLATES.craft,
  印刷媒介: SUBJECT_TEMPLATES.print,
}

/** 从 design 中截取「## 十、」「## 十二、」这类章节（含标题行，到下一个 ## 之前） */
function extractChapter(design: string, chapterHead: string): string {
  const lines = design.split(/\r?\n/)
  const start = lines.findIndex((line) => line.trimStart().startsWith(`## ${chapterHead}`))
  if (start === -1) return ''
  let end = lines.length
  for (let index = start + 1; index < lines.length; index++) {
    if (lines[index].trimStart().startsWith('## ')) {
      end = index
      break
    }
  }
  return lines.slice(start, end).join('\n').trim()
}

/**
 * 清洗第十章示例行的主体句：剥掉引号与「…[SUFFIX]」「加/后接 styleSuffix」
 * 「接逐字后缀 + 色板行」等拼接标记，只留可直接复用的英文主体描述。
 */
function cleanSubject(raw: string): string {
  let text = raw.trim()
  text = text.replace(/^["“”'`「『]+/, '').replace(/["“”'`」』]+$/, '')
  text = text.replace(/[，,]?\s*(?:…|\.{3})?\s*\[SUFFIX\]\s*$/i, '')
  text = text.replace(/[，,]?\s*(?:后接|再接|接|加)\s*(?:逐字)?\s*(?:styleSuffix|后缀)(?:\s*\+\s*色板行)?\s*[。.．]?\s*$/i, '')
  text = text.replace(/[，,、\s。.…]+$/, '')
  return text.trim()
}

/** 从 design 第十章提取远/中/近示例主体句；缺哪个槽位就留空（由调用方走类别模板） */
function extractShotSubjects(design: string): Partial<Record<ShotSlot, string>> {
  const chapter = extractChapter(design, '十、')
  if (!chapter) return {}
  const subjects: Partial<Record<ShotSlot, string>> = {}
  for (const line of chapter.split(/\r?\n/)) {
    const match = line.match(/示例\s*[·•]\s*([^：:]{1,6})\s*[：:]\s*(.+)$/)
    if (!match) continue
    const slot = SHOT_LABELS.find(([pattern]) => pattern.test(match[1]))?.[1]
    if (!slot || subjects[slot]) continue
    const subject = cleanSubject(match[2])
    // 主体句必须是英文描述，否则视为提取失败走类别模板
    if (subject && /[A-Za-z]/.test(subject)) subjects[slot] = subject
  }
  return subjects
}

/**
 * 组装 Negative 内容：promptKit.negativePrompt 为底，negativeDiscipline 的 hard 条目
 * 逐词增补（大小写不敏感去重；多词条目按逗号拆分；统一带 no 前缀保持负面语气一致）。
 */
function composeNegative(style: StylePreset): string {
  const base = style.promptKit?.negativePrompt?.trim() ?? ''
  const hardTerms = (style.negativeDiscipline ?? [])
    .filter((entry) => entry.severity === 'hard')
    .flatMap((entry) => entry.avoid.split(/[,，]/))
    .map((term) => term.trim())
    .filter(Boolean)
  const parts: string[] = base ? [base] : []
  const baseKey = base.toLowerCase()
  const appended = new Set<string>()
  for (const term of hardTerms) {
    const key = term.toLowerCase()
    if (baseKey.includes(key) || appended.has(key)) continue
    appended.add(key)
    parts.push(key.startsWith('no ') ? term : `no ${term}`)
  }
  return parts.join(', ')
}

/**
 * 主体句 + styleSuffix（V3：后接 lightingScript.promptLine 与 surface.promptWords）
 * + paletteLine + Negative 拼成一条可直接粘贴的完整 prompt。
 */
function composePrompt(subject: string, style: StylePreset): string {
  const kit = style.promptKit
  const head = [
    subject,
    kit?.styleSuffix?.trim() ?? '',
    style.lightingScript?.promptLine?.trim() ?? '',
    style.surface?.promptWords?.trim() ?? '',
  ]
    .filter(Boolean)
    .join(', ')
  const lines = [head]
  const paletteLine = kit?.paletteLine?.trim() ?? ''
  if (paletteLine) lines.push(paletteLine)
  const negative = composeNegative(style)
  if (negative) lines.push(`Negative: ${negative}`)
  return lines.join('\n')
}

/**
 * 验收清单：优先取 DESIGN 十二章的「- [ ]」行原样列出；十二章没有则扫全文；
 * 仍提取不到时回退为 forbidden 列表转成的检查项；连禁止项都没有时给通用兜底检查项。
 */
function extractChecklist(style: StylePreset): { intro: string; items: string[] } {
  const checkboxLines = (text: string): string[] =>
    text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.startsWith('- [ ]'))

  const fromChapter = checkboxLines(extractChapter(style.design, '十二、'))
  if (fromChapter.length > 0) return { intro: '以下条目摘自该风格 DESIGN 第十二章，逐张逐条打分：', items: fromChapter }
  const fromDesign = checkboxLines(style.design)
  if (fromDesign.length > 0) return { intro: '以下条目摘自该风格 DESIGN，逐张逐条打分：', items: fromDesign }
  const forbidden = style.forbidden ?? []
  if (forbidden.length > 0) {
    return {
      intro: '该风格 DESIGN 未提供「- [ ]」验收清单，以下由禁止项转换生成：',
      items: forbidden.map((rule) => `- [ ] 无「${rule}」违规`),
    }
  }
  return {
    intro: '该风格未提供验收清单与禁止项，使用通用兜底检查项：',
    items: ['- [ ] 画面未偏离该风格 DESIGN 文档的既有约束'],
  }
}

/** 速览头：名称/id/类别/mediumClaim/色板 hex 行/mood；firstImpression.oneLiner 有则前置一句话 */
function overviewLines(style: StylePreset): string[] {
  const paletteHexes = [style.palette.bg, style.palette.primary, style.palette.secondary, ...style.palette.accent]
    .map((hex) => `\`${hex}\``)
    .join(' ')
  const rows: Array<[string, string]> = [
    ['名称', `${style.name}${style.nameEn ? `（${style.nameEn}）` : ''}`],
    ['id', `\`${style.id}\``],
    ['类别', style.category],
  ]
  if (style.mediumClaim) rows.push(['媒介宣称', style.mediumClaim])
  rows.push(['色板', paletteHexes])
  if ((style.mood ?? []).length > 0) rows.push(['氛围', style.mood.join(' / ')])

  const oneLiner = style.firstImpression?.oneLiner?.trim() ?? ''
  return [
    '## 风格速览',
    '',
    ...(oneLiner ? [`> 第一眼：${oneLiner}`, ''] : []),
    '| 项目 | 内容 |',
    '| --- | --- |',
    ...rows.map(([key, value]) => `| ${key} | ${value} |`),
  ]
}

/** 生成某个风格的校准提示词包（markdown 全文，可直接存为 .md 下载） */
export function buildCalibrationPack(style: StylePreset): string {
  const extracted = extractShotSubjects(style.design)
  const categoryTriple = CATEGORY_SUBJECTS[style.category]
  const bannedWords = style.promptKit?.bannedWords ?? []
  const checklist = extractChecklist(style)
  const consistencyRecipe = style.consistencyRecipe?.trim() ?? ''

  const promptSections = SHOT_ORDER.map((slot, index) => {
    const meta = SHOT_META[slot]
    const fromDesign = extracted[slot]
    const subject = fromDesign ?? (categoryTriple ?? GENERIC_SUBJECTS)[slot]
    const origin = fromDesign
      ? '主体句取自 DESIGN 第十章示例。'
      : categoryTriple
        ? `主体句按类别「${style.category}」三景别模板生成。`
        : `类别「${style.category}」未配置主体句模板，使用通用主体句。`
    return [
      `## 校准 Prompt ${index + 1} · ${meta.title}`,
      '',
      origin,
      '',
      '```',
      composePrompt(subject, style),
      '```',
    ].join('\n')
  })

  const parts: string[] = [
    `# 风格校准提示词包 · ${style.name}${style.nameEn ? `（${style.nameEn}）` : ''}`,
    '',
    '黄金集校准工作流：同批 3 景别 × ≥3 候选 → 验收清单打分 → 三景别全过则锁定 styleSuffix 为黄金集。',
    '',
    ...overviewLines(style),
    '',
    '## 黄金集流程',
    '',
    '1. **同批生成候选**：用下方 3 条校准 prompt 在同一批次生成（冻结模型、尺寸、质量与采样参数），每个景别 ≥3 张候选、共 ≥9 张，覆盖远/中/近三个景别。',
    '2. **清单逐张打分**：对照文末「验收清单」（摘自 DESIGN 十二章，或由禁止项转换）逐张逐条打分，任何一条不过即该张不合格；每个景别选出最佳 1 张。',
    '3. **三景别全过 → 锁定黄金集**：锁定 styleSuffix 为黄金集——此后逐字复用，禁止任何同义改写；3 张最佳图存档为该风格的参考图。',
    '4. **任一景别不过 → 整批重跑**：按验收清单定位失败条目，只微调主体句措辞（不动 styleSuffix），整批重跑，不要只重跑单张。',
    '',
    ...promptSections.flatMap((section) => [section, '']),
  ]

  parts.push('## 禁用词（生成前程序化剔除）', '')
  parts.push(bannedWords.length > 0 ? bannedWords.map((word) => `- ${word}`).join('\n') : '（该风格未声明禁用词）')
  parts.push('')

  parts.push('## 验收清单', '')
  parts.push(checklist.intro, '')
  parts.push(checklist.items.join('\n'))
  parts.push('')

  if (consistencyRecipe) {
    parts.push('## 一致性操作规程', '', consistencyRecipe, '')
  }

  return parts.join('\n')
}
