/**
 * 封面自动体检(纯函数):依据《封面与标题科学调研》(docs/research/2026-07-20-封面与标题科学调研.md)
 * 的"封面设计检查清单 16 条"落地可静态判定的自动规则,Finding 结构与 lib/pacing.ts 对齐。
 * 本模块零 Node 依赖,可同时在服务端与客户端(CoverLabDialog)运行。
 */

import type { CoverVariant } from '@/lib/cover-store'

export type CoverLintLevel = 'error' | 'warn' | 'info'

export type CoverFinding = {
  id: string
  level: CoverLintLevel
  /** 归属变体 id;集合级发现(如变体数不足)不带 */
  variantId?: string
  title: string
  detail: string
}

// ---------------------------------------------------------------------------
// 阈值常量(全部来自调研报告,注明出处强度)
// ---------------------------------------------------------------------------

/** 封面大字警戒线:中文 ≤12 字(抖音/B站第三方实测口径,C 级;主字 ≤8 字最佳) */
export const OVERLAY_WARN_CHARS = 12
/** 封面大字硬上限:>16 字在 168×94 小尺寸下完全不可读(英文研究 8+ 词比无文字差 20-30%,C+ 级) */
export const OVERLAY_ERROR_CHARS = 16
/** 抖音信息流标题折叠后约露 20-22 字(第三方实测,C 级),取保守值 20 */
export const TITLE_VISIBLE_CHARS = 20
/** 封面大字与标题字符重合 ≥60% 视为语义重复(MrBeast"封面不复述标题"原则的操作化) */
export const OVERLAP_WARN_RATIO = 0.6
/** candidate 状态的人工清单通过率下限 */
export const CHECKLIST_PASS_RATIO = 0.7
/** A/B 对比最少变体数(YouTube 官方:变体差异要够大、至少两个概念) */
export const MIN_VARIANTS_FOR_AB = 2

/** 负面框架词表(Nature Human Behaviour 2023:2.2 万场 RCT,每个负面词 CTR +2.3%,A 级) */
export const HOOK_NEGATIVE_WORDS: ReadonlyArray<string> = [
  '错', '危险', '误区', '坑', '别再', '后悔', '警惕', '致命', '伤害', '毁掉', '风险',
]
/** 悬念/好奇缺口词表(具体性倒 U:知道是什么、不知道答案,A 级) */
export const HOOK_CURIOSITY_WORDS: ReadonlyArray<string> = [
  '为什么', '真相', '原来', '居然', '竟然', '秘密', '没想到', '其实', '背后', '到底',
]
/** Loud/夸大词表(YouTube 官方政策明令反对,A 级;中文平台降权风险,C 级)——与钩子词表刻意不重叠 */
export const LOUD_WORDS: ReadonlyArray<string> = [
  '震惊', '惊呆', '吓死', '千万别', '不看后悔', '速看', '疯传',
]

/** 人工体检清单(报告 16 条中需人眼判断的条目,勾选状态存 variant.checklist,键=id) */
export type ManualChecklistItem = { id: string; label: string; hint: string }

export const MANUAL_CHECKLIST_ITEMS: ReadonlyArray<ManualChecklistItem> = [
  { id: 'glance-readable', label: '缩小后仍可辨', hint: '缩到 168×94(手机上约 3cm 宽)后 1 秒内能看懂主题——唯一可靠的检验是缩小看' },
  { id: 'single-focus', label: '单一焦点', hint: '一张图只讲一个想法:1 个主体、总元素 ≤5,压成剪影仍可辨' },
  { id: 'subject-large', label: '主体占比大', hint: '主体近景、占画面主导地位,小尺寸下不沦为背景噪点' },
  { id: 'face-emotion', label: '表情可读', hint: '有人物时脸占画面 1/4-1/2,情绪清晰;科普用好奇/惊讶/专注,慎用狂喜(方向要靠自家 A/B 验证)' },
  { id: 'text-contrast', label: '文字对比够', hint: '文字与背景对比 ≥4.5:1(WCAG AA),或加 2-4px 描边/半透明底块' },
  { id: 'competitor-distinct', label: '与竞品区分', hint: '和 5-8 张同题材竞品截图拼网格并排看,你的图能第一眼跳出来' },
  { id: 'dead-zone-clear', label: '避开遮挡区', hint: '抖音竖版顶 200px/底 350px/右 150px 无关键信息,核心内容在中央 3:4 安全区' },
  { id: 'series-consistent', label: '系列一致', hint: '同栏目固定字体/色板/版式,老粉 0.3 秒认出是这个频道' },
]

const LEVEL_RANK: Record<CoverLintLevel, number> = { error: 0, warn: 1, info: 2 }

// ---------------------------------------------------------------------------
// 文本度量小工具
// ---------------------------------------------------------------------------

const PUNCT_SPACE_RE = /[\s\p{P}\p{S}]/gu

/** 去标点与空白后的可见字数(封面大字口径:"第3个最危险"= 6 字) */
export function countVisibleChars(text: string): number {
  return [...text.replace(PUNCT_SPACE_RE, '')].length
}

/** 标题展示字数:标点占展示位、只剔除空白 */
export function countDisplayChars(text: string): number {
  return [...text.replace(/\s+/g, '')].length
}

function normalizeForOverlap(text: string): string {
  return text.replace(PUNCT_SPACE_RE, '').toLowerCase()
}

/** 封面大字与标题的重复度:完全包含或去重字符交集占比 ≥60% 即判重复 */
export function overlayTitleRedundancy(
  overlayText: string,
  titleCandidate: string,
): { redundant: boolean; contained: boolean; ratio: number } {
  const a = normalizeForOverlap(overlayText)
  const b = normalizeForOverlap(titleCandidate)
  if (!a || !b) return { redundant: false, contained: false, ratio: 0 }
  const contained = a.includes(b) || b.includes(a)
  const setA = new Set(a)
  const setB = new Set(b)
  let shared = 0
  for (const char of setA) if (setB.has(char)) shared += 1
  const ratio = shared / Math.min(setA.size, setB.size)
  return { redundant: contained || ratio >= OVERLAP_WARN_RATIO, contained, ratio }
}

/** 标题强钩子信号:数字/负面框架/悬念词(存在≠必须,缺席也只出 info) */
export function titleHookSignals(titleCandidate: string): string[] {
  const signals: string[] = []
  if (/\d/.test(titleCandidate)) signals.push('数字')
  if (HOOK_NEGATIVE_WORDS.some((word) => titleCandidate.includes(word))) signals.push('负面词')
  if (HOOK_CURIOSITY_WORDS.some((word) => titleCandidate.includes(word))) signals.push('悬念词')
  return signals
}

function loudHits(text: string): string[] {
  const hits = LOUD_WORDS.filter((word) => text.includes(word))
  if (/[!！]{2,}/.test(text)) hits.push('连续感叹号')
  return hits
}

/** 人工清单进度(分母固定为 MANUAL_CHECKLIST_ITEMS,额外键忽略) */
export function checklistProgress(checklist: Record<string, boolean>): { checked: number; total: number; ratio: number } {
  const total = MANUAL_CHECKLIST_ITEMS.length
  const checked = MANUAL_CHECKLIST_ITEMS.filter((item) => checklist[item.id] === true).length
  return { checked, total, ratio: total > 0 ? checked / total : 0 }
}

// ---------------------------------------------------------------------------
// 单变体体检(8+1 条自动规则)
// ---------------------------------------------------------------------------

export function lintCoverVariant(variant: CoverVariant): CoverFinding[] {
  const findings: CoverFinding[] = []
  const overlay = variant.overlayText.trim()
  const title = variant.titleCandidate.trim()

  // 规则 1:空封面(既无底图也无大字)——清单条 16 的下限
  if (!variant.sourceAssetId && overlay === '') {
    findings.push({
      id: `cover-empty-${variant.id}`,
      level: 'error',
      variantId: variant.id,
      title: '空封面',
      detail: '既没有底图素材也没有封面大字,这是一张空封面。从项目素材提升一张图,或至少写一句封面大字。',
    })
  }

  // 规则 2:封面大字字数(清单条 4:中文 ≤12 字,>16 字小尺寸完全不可读)
  const overlayChars = countVisibleChars(overlay)
  if (overlayChars > OVERLAY_ERROR_CHARS) {
    findings.push({
      id: `overlay-too-long-${variant.id}`,
      level: 'error',
      variantId: variant.id,
      title: '封面大字过长',
      detail: `封面大字去标点后 ${overlayChars} 字,超过 ${OVERLAY_ERROR_CHARS} 字,在 168×94 的信息流小尺寸下完全不可读(英文研究:8+ 词的封面比无文字还差 20-30%)。封面只放一个短钩子,信息量交给标题。`,
    })
  } else if (overlayChars > OVERLAY_WARN_CHARS) {
    findings.push({
      id: `overlay-too-long-${variant.id}`,
      level: 'warn',
      variantId: variant.id,
      title: '封面大字偏长',
      detail: `封面大字去标点后 ${overlayChars} 字,超过 ${OVERLAY_WARN_CHARS} 字(抖音/B站实测口径:封面大字 ≤12 字,主字 ≤8 字最佳)。缩小到手机 3cm 宽后很难一眼读完,建议压缩。`,
    })
  }

  // 规则 3:封面大字与标题语义重复(清单条 7:封面加"第二钩子"而非复述标题)
  if (overlay && title) {
    const { redundant, contained, ratio } = overlayTitleRedundancy(overlay, title)
    if (redundant) {
      findings.push({
        id: `overlay-repeats-title-${variant.id}`,
        level: 'warn',
        variantId: variant.id,
        title: '封面与标题应互补不重复',
        detail: `封面大字与标题${contained ? '互相包含' : `共享 ${Math.round(ratio * 100)}% 字符`},两条信息通道重复了。MrBeast 团队原则:封面文字从不复述标题,而是加第二个钩子——标题给语义承诺,封面给视觉/情绪证据。`,
      })
    }
  }

  // 规则 4:标题截断风险(2.3 节截断表:抖音信息流约露 20-22 字)
  const titleChars = countDisplayChars(title)
  if (titleChars > TITLE_VISIBLE_CHARS) {
    findings.push({
      id: `title-truncation-${variant.id}`,
      level: 'warn',
      variantId: variant.id,
      title: '标题可能被截断',
      detail: `标题 ${titleChars} 字,抖音信息流折叠后约只露 ${TITLE_VISIBLE_CHARS}-22 字,超出部分观众看不到。重要词与钩子前置(前 8 字定生死),集数/栏目名放最后。`,
    })
  }

  // 规则 5:标题无强钩子(RCT:每个负面词 CTR +2.3%;列表式优于疑问式——只做 info 不做 error)
  if (title && titleHookSignals(title).length === 0) {
    findings.push({
      id: `title-hook-missing-${variant.id}`,
      level: 'info',
      variantId: variant.id,
      title: '标题没有强钩子',
      detail: '标题不含数字、负面框架或悬念词。Upworthy 2.2 万场 RCT:平均每多一个负面词 CTR +2.3%(正面词反而降低);列表式数字标题在受控实验中优于疑问式。这是提示不是硬规则——诚实优先,别为钩子而钩子。',
    })
  }

  // 规则 6:Loud/夸大式包装(清单条 15:YouTube 官方政策反对连续感叹号与震惊体)
  const loud = loudHits(`${title} ${overlay}`)
  if (loud.length > 0) {
    findings.push({
      id: `title-loud-${variant.id}`,
      level: 'warn',
      variantId: variant.id,
      title: '夸大式包装(Loud)',
      detail: `标题或封面大字命中「${loud.join('、')}」。YouTube 官方政策明令反对 Loud/sensational 式包装(全大写、连续感叹号、震惊体),中文平台也有降权/审核风险。把音量降下来,用具体事实制造好奇。`,
    })
  }

  // 规则 7:诚实性自查未登记(清单条 8:封面承诺必须能在视频中兑现)
  if (variant.honestyNote.trim() === '') {
    findings.push({
      id: `honesty-note-empty-${variant.id}`,
      level: 'warn',
      variantId: variant.id,
      title: '诚实性自查未登记',
      detail: '封面承诺必须能在视频中兑现——写明封面画面/大字对应视频第几镜兑现。YouTube 官方:不准确的包装导致观众弃看,反而伤害后续表现;MrBeast 流程"先许诺,再拍出兑现"。',
    })
  }

  // 规则 8:candidate 状态但人工清单通过率不足 70%
  if (variant.status === 'candidate') {
    const progress = checklistProgress(variant.checklist)
    if (progress.ratio < CHECKLIST_PASS_RATIO) {
      findings.push({
        id: `checklist-low-pass-${variant.id}`,
        level: 'warn',
        variantId: variant.id,
        title: '候选清单通过率不足',
        detail: `已设为候选,但人工清单只勾了 ${progress.checked}/${progress.total} 项(通过率 ${Math.round(progress.ratio * 100)}%,低于 ${Math.round(CHECKLIST_PASS_RATIO * 100)}%)。候选应先走完缩小可读、遮挡区、对比度等人工检查,再进入发布对比。`,
      })
    }
  }

  return findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level])
}

// ---------------------------------------------------------------------------
// 集合体检:集合级规则 + 逐变体规则
// ---------------------------------------------------------------------------

export function lintCovers(variants: CoverVariant[]): CoverFinding[] {
  const findings: CoverFinding[] = []

  // 规则 9(集合级):变体数 <2(清单条 16:至少两个概念级不同的候选才能对比)
  if (variants.length < MIN_VARIANTS_FOR_AB) {
    findings.push({
      id: 'variant-count-low',
      level: 'info',
      title: '至少两个变体才能对比',
      detail: `当前只有 ${variants.length} 个封面变体。YouTube 官方建议变体差异要"概念级"而非"微调级"(太相似测不出胜负);MrBeast 流程是每条视频 ≥3 个概念草稿再收敛。`,
    })
  }

  for (const variant of variants) findings.push(...lintCoverVariant(variant))
  return findings.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level])
}
