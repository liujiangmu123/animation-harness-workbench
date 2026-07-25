// 一次性工具：导出全库风格清单（含未接线模块），供新增风格搜集代理去重核对。
import { writeFileSync } from 'node:fs'
import { BUILTIN_STYLES } from '../lib/library/style-seeds'

const all = [...BUILTIN_STYLES]
const lines = [
  '# 风格库全量清单（2026-07-20 生成，用于新增风格去重核对）',
  '',
  `> 共 ${all.length} 条（含已写成未接线的 cin-/ed- 模块）。新增风格的 id、中文名、英文名、风格概念都不得与下表重复或高度相似。`,
  '',
  '| id | 中文名 | 英文名 | 类别 | 一句话 |',
  '|---|---|---|---|---|',
]
for (const s of all) {
  lines.push(`| ${s.id} | ${s.name} | ${s.nameEn} | ${s.category} | ${(s.description || '').slice(0, 60).replaceAll('|', '/')} |`)
}
writeFileSync('docs/research/_style-inventory-full.md', lines.join('\n'), 'utf8')
console.log('written', all.length)
