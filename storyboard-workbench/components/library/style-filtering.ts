import type { StyleSummary } from '@/components/library/style-summary'

/**
 * 风格库浏览的纯筛选逻辑：分类 chips、题材快捷筛选、mood 情绪筛选、搜索。
 * 与组件分离，保证 349+ 风格下的筛选行为确定且可复用。
 * 输入约束为 StyleSummary（浏览字段集）：全量 StylePreset 结构上兼容，两种数据都能直接传入。
 */

export interface StyleFilterState {
  /** 'all' 或某个 category 值 */
  category: string
  /** 搜索关键词（对 name/nameEn/description/mood/suitableFor 不区分大小写包含匹配） */
  query: string
  /** 「适合题材」快捷词；空字符串表示未启用 */
  topic: string
  /**
   * mood 情绪关键词多选（chip 取全库 mood 去重 Top N）；
   * 组内 OR（命中任一即通过）、与其他条件 AND。可选字段，缺省等价于空数组。
   */
  moods?: string[]
}

export const EMPTY_FILTER: StyleFilterState = { category: 'all', query: '', topic: '', moods: [] }

/** 搜集类的展示顺序；其余类别（核心 10 / 自定义）按首次出现顺序排在后面 */
const CANONICAL_CATEGORY_ORDER = [
  '频道基因',
  '工作室语言',
  '趋势前沿',
  '设计流派',
  '插画传统',
  '印刷媒介',
  '材质工艺',
  '科学影像',
  '日式美学',
  '插画大师',
  '绘本传统',
  '电影视觉',
  '摄影流派',
  '游戏美术',
  '数字艺术',
  '博物志',
  '世界文化',
  '信息设计',
  '当代数字美学',
  '世界插画工艺',
  '情绪色彩',
  '当代艺术家',
  '网站美学',
  'AI原生美学',
  '美术史经典',
  '网络美学',
  '科幻视觉',
  '唱片亚文化',
  '建筑空间',
  '摄影拓展',
  '中华美学',
]

export interface CategoryChip {
  value: string
  count: number
}

export function buildCategoryChips(styles: readonly StyleSummary[]): CategoryChip[] {
  const counts = new Map<string, number>()
  for (const style of styles) counts.set(style.category, (counts.get(style.category) ?? 0) + 1)
  const ordered: string[] = []
  for (const category of CANONICAL_CATEGORY_ORDER) if (counts.has(category)) ordered.push(category)
  for (const category of counts.keys()) if (!ordered.includes(category)) ordered.push(category)
  return ordered.map((value) => ({ value, count: counts.get(value) ?? 0 }))
}

/**
 * 从 suitableFor 聚合高频题材词（最多 limit 个）：
 * 候选词取分隔后长度 2-6 的短语，按"包含该词的风格数"排序，剔除互为子串的重复项。
 */
export function aggregateTopics(styles: readonly StyleSummary[], limit = 12): string[] {
  const candidates = new Set<string>()
  for (const style of styles) {
    for (const raw of style.suitableFor.split(/[、，,;；/]/)) {
      const token = raw.trim()
      if (token.length >= 2 && token.length <= 6) candidates.add(token)
    }
  }
  const scored = [...candidates]
    .map((token) => ({ token, count: styles.filter((style) => style.suitableFor.includes(token)).length }))
    .filter((entry) => entry.count >= 2)
    .sort((a, b) => b.count - a.count || a.token.length - b.token.length || a.token.localeCompare(b.token, 'zh-Hans-CN'))
  const picked: string[] = []
  for (const { token } of scored) {
    if (picked.length >= limit) break
    if (picked.some((existing) => existing.includes(token) || token.includes(existing))) continue
    picked.push(token)
  }
  return picked
}

/**
 * 从全库 mood 聚合高频情绪词（默认 Top 24）：
 * 逐词去重计数，按出现风格数降序，同频按中文排序，保证 chip 顺序稳定。
 */
export function aggregateMoods(styles: readonly StyleSummary[], limit = 24): string[] {
  const counts = new Map<string, number>()
  for (const style of styles) {
    const seen = new Set<string>()
    for (const raw of style.mood) {
      const word = raw.trim()
      if (!word || seen.has(word)) continue
      seen.add(word)
      counts.set(word, (counts.get(word) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-Hans-CN'))
    .slice(0, limit)
    .map(([word]) => word)
}

export function filterStyles<T extends StyleSummary>(styles: T[], state: StyleFilterState): T[] {
  const query = state.query.trim().toLowerCase()
  const moods = state.moods ?? []
  return styles.filter((style) => {
    if (state.category !== 'all' && style.category !== state.category) return false
    if (state.topic && !style.suitableFor.includes(state.topic)) return false
    if (moods.length > 0 && !moods.some((mood) => style.mood.includes(mood))) return false
    if (query) {
      const haystack = [style.name, style.nameEn, style.description, style.mood.join(' '), style.suitableFor]
        .join('\n')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })
}

export function hasActiveFilter(state: StyleFilterState): boolean {
  return state.category !== 'all' || state.query.trim() !== '' || state.topic !== '' || (state.moods?.length ?? 0) > 0
}
