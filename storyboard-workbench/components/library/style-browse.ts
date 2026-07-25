import type { MotionEnergy, StylePreset } from '@/lib/contracts'
import type { StyleSummary } from '@/components/library/style-summary'
import { filterStyles, hasActiveFilter, type StyleFilterState } from '@/components/library/style-filtering'

/**
 * 风格浏览的共享纯逻辑（StyleLibrary 与 StylePickerDialog 共用）：
 * 在 style-filtering 的分类/题材/搜索之上叠加能量档位筛选与「科普推荐置顶 + 按分类分组」排序。
 * 泛型约束是 StyleSummary（浏览字段集）：summary 列表与全量 StylePreset 列表都能直接传入。
 */

/** 全量风格 + 审计角标：StylePickerDialog 等仍拉全量列表的调用方使用 */
export type BrowseStyle = StylePreset & { auditPassed?: boolean }

export interface StyleBrowseFilter extends StyleFilterState {
  energy: MotionEnergy | 'all'
}

export const EMPTY_BROWSE_FILTER: StyleBrowseFilter = { category: 'all', query: '', topic: '', energy: 'all' }

export function filterBrowseStyles<T extends StyleSummary>(styles: T[], state: StyleBrowseFilter): T[] {
  const base = filterStyles(styles, state)
  if (state.energy === 'all') return base
  return base.filter((style) => style.motionDefaults.energy === state.energy)
}

export function hasActiveBrowseFilter(state: StyleBrowseFilter): boolean {
  return hasActiveFilter(state) || state.energy !== 'all'
}

const RECOMMENDED_CATEGORIES = new Set(['科教', '科普'])

export const RECOMMENDED_GROUP_LABEL = '科普推荐'

export interface StyleBrowseGroup<T extends StyleSummary> {
  label: string
  styles: T[]
}

/** 科普推荐（科教/科普）置顶为独立组，其余按 category 分组，组序取类别在数组中的首次出现顺序 */
export function groupStylesForBrowse<T extends StyleSummary>(styles: T[]): Array<StyleBrowseGroup<T>> {
  const recommended: T[] = []
  const byCategory = new Map<string, T[]>()
  for (const style of styles) {
    if (RECOMMENDED_CATEGORIES.has(style.category)) {
      recommended.push(style)
      continue
    }
    const bucket = byCategory.get(style.category)
    if (bucket) bucket.push(style)
    else byCategory.set(style.category, [style])
  }
  const groups: Array<StyleBrowseGroup<T>> = []
  if (recommended.length > 0) groups.push({ label: RECOMMENDED_GROUP_LABEL, styles: recommended })
  for (const [label, grouped] of byCategory) groups.push({ label, styles: grouped })
  return groups
}
