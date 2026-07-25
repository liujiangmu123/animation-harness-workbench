/**
 * 自定义运动预设写入校验 CLI——motion-extract skill 的"写入后必跑"步骤。
 *
 * 用法：
 *   npx tsx scripts/validate-motion.ts        # 校验 CUSTOM_MOTION_PRESETS 并与全库对撞
 *
 * 职责：读 lib/library/motion/custom-moves.ts 的 CUSTOM_MOTION_PRESETS，逐条执行
 * MotionPresetSchema.safeParse + 附加质量规则（见 verifyCustomPack 的规则清单），
 * 输出逐条 pass/fail 表格与汇总；任何 fail 使进程以 exit 1 退出。
 * 空数组是合法状态（尚未写入任何自定义预设），直接通过。
 *
 * 设计（同 validate-library.ts）：规则全部是可导入的纯函数，CLI 壳只负责加载模块、
 * 组装输出与 exit code；测试见 tests/lib/custom-moves.test.ts。
 * 与 validate-library.ts 的分工：那边是全库四合一健康检查（宽容、聚合视角），
 * 这边是单包写入后的严格守门（每条预设逐规则报告，红线更细：forbidden ≥2、
 * promptFragment 纯英文 ≤50 词、弹性纪律、匀速豁免声明、来源卡可追溯）。
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { MotionPresetSchema } from '@/lib/contracts'

// ── 规则结果结构 ──────────────────────────────────────────

export type PresetVerdict = {
  /** 在 CUSTOM_MOTION_PRESETS 中的序号（0 起） */
  index: number
  /** 预设 id（schema 失败时尽力从原始对象取） */
  id: string
  pass: boolean
  /** 失败明细：每条为「规则名: 问题描述」 */
  issues: string[]
}

const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const CUSTOM_PREFIX = 'cus-'
/** promptFragment 上限词数（与 shotcraft 移植包守门口径一致） */
const PROMPT_MAX_WORDS = 50
/** forbidden 最少条数：已知坑是配方卡的核心资产，少于 2 条视为提炼不足 */
const FORBIDDEN_MIN = 2
/** back 缓动系数上限（手感章弹性纪律） */
const BACK_MAX = 1.4

function stringField(item: unknown, field: string): string {
  if (typeof item !== 'object' || item === null) return ''
  const value = (item as Record<string, unknown>)[field]
  return typeof value === 'string' ? value : ''
}

function idOf(item: unknown, index: number): string {
  return stringField(item, 'id') || `<第 ${index + 1} 条，无 id>`
}

/** zod 错误摘要：取前 2 条 issue 的 path+message */
function zodErrorSummary(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): string {
  return error.issues
    .slice(0, 2)
    .map((issue) => `${issue.path.join('.') || '(根)'}: ${issue.message}`)
    .join('，')
}

/**
 * 校验自定义预设包（纯函数）。
 *
 * @param presets    CUSTOM_MOTION_PRESETS 原始数组（unknown 视角，schema 失败也要能报告）
 * @param reservedIds 全库已占用 id → 所属包名（内置 + phy- + sc- 等，对撞检查基准）
 *
 * 规则清单（逐条执行，全部通过才 PASS）：
 *  1. schema        MotionPresetSchema.safeParse 通过
 *  2. id 前缀       以 cus- 开头（挂靠包独立前缀，不得占用九类内置前缀）
 *  3. id 命名       kebab-case
 *  4. id 对撞       全库唯一（含内置 + 挂靠包 + 本包内部重复）
 *  5. durationMs    min ≤ recommended ≤ max
 *  6. forbidden     ≥2 条非空（从配方卡"已知坑"提炼）
 *  7. promptFragment 非空、纯英文（无 CJK）、≤50 词
 *  8. 六要素        intent / gsapHint / applicableTo / narrationSync / nameEn 非空
 *  9. builtIn       必须为 false（标 true 会击穿内置前缀审计与音效映射守门）
 * 10. 弹性纪律      back 系数 ≤1.4；easing 不含 elastic；gsapHint 仅允许 elastic.out(1, 0.3)；bounce 全禁
 * 11. 匀速豁免      easing 用 none/linear 时必须注明豁免语义（机械/天体/扫掠等）
 * 12. 来源卡        intent 含"来源卡"字样（配方卡 → 预设可追溯）
 */
export function verifyCustomPack(
  presets: readonly unknown[],
  reservedIds: ReadonlyMap<string, string>,
): PresetVerdict[] {
  // 包内 id 计数（规则 4 的内部重复检查）
  const innerCounts = new Map<string, number>()
  for (const [index, raw] of presets.entries()) {
    const id = idOf(raw, index)
    innerCounts.set(id, (innerCounts.get(id) ?? 0) + 1)
  }

  return presets.map((raw, index) => {
    const issues: string[] = []
    const rawId = idOf(raw, index)

    // 规则 1：schema。失败则只再报 id 形状类问题（其余字段不可信，短路）
    const parsed = MotionPresetSchema.safeParse(raw)
    if (!parsed.success) {
      issues.push(`schema: ${zodErrorSummary(parsed.error)}`)
      return { index, id: rawId, pass: false, issues }
    }
    const preset = parsed.data

    // 规则 2：cus- 前缀
    if (!preset.id.startsWith(CUSTOM_PREFIX)) {
      issues.push(`id 前缀: 自定义预设 id 必须以「${CUSTOM_PREFIX}」开头，实际「${preset.id}」`)
    }

    // 规则 3：kebab-case
    if (!KEBAB_CASE.test(preset.id)) {
      issues.push(`id 命名: 「${preset.id}」不是 kebab-case（小写字母/数字 + 连字符）`)
    }

    // 规则 4：全库对撞 + 包内重复
    const occupiedBy = reservedIds.get(preset.id)
    if (occupiedBy) {
      issues.push(`id 对撞: 「${preset.id}」已被 ${occupiedBy} 占用，渲染映射会指向不确定的一个`)
    }
    if ((innerCounts.get(preset.id) ?? 0) > 1) {
      issues.push(`id 对撞: 「${preset.id}」在本包内出现 ${innerCounts.get(preset.id)} 次`)
    }

    // 规则 5：durationMs 三值序
    const { min, max, recommended } = preset.durationMs
    if (!(min <= recommended && recommended <= max)) {
      issues.push(`durationMs: ${min}/${recommended}/${max} 不满足 min≤recommended≤max`)
    }

    // 规则 6：forbidden ≥2 条非空
    const forbiddenCount = preset.forbidden.filter((item) => item.trim()).length
    if (forbiddenCount < FORBIDDEN_MIN) {
      issues.push(`forbidden: 只有 ${forbiddenCount} 条非空禁令（要求 ≥${FORBIDDEN_MIN}，从配方卡"已知坑"提炼）`)
    }

    // 规则 7：promptFragment 非空、纯英文、≤50 词
    const fragment = preset.promptFragment.trim()
    if (!fragment) {
      issues.push('promptFragment: 为空——图像/视频生成器拿不到该动效的提示词片段')
    } else {
      if (/[\u4e00-\u9fff]/.test(fragment)) issues.push('promptFragment: 混入中文（必须纯英文供生成器拼接）')
      const words = fragment.split(/\s+/).filter(Boolean).length
      if (words > PROMPT_MAX_WORDS) issues.push(`promptFragment: ${words} 词超上限 ${PROMPT_MAX_WORDS}`)
    }

    // 规则 8：六要素非空
    if (!preset.intent.trim()) issues.push('intent: 为空——说不出为什么存在的预设是噪声')
    if (!preset.gsapHint.trim()) issues.push('gsapHint: 为空——HyperFrames/Remotion 没有实现提示')
    if (preset.applicableTo.filter((item) => item.trim()).length === 0) {
      issues.push('applicableTo: 为空——使用者不知道该把它用在什么元素上')
    }
    if (!preset.narrationSync.trim()) issues.push('narrationSync: 为空——科普口播对齐是核心场景，不能留白')
    if (!preset.nameEn.trim()) issues.push('nameEn: 为空——英文名是跨语言检索的必填项')

    // 规则 9：builtIn 必须 false
    if (preset.builtIn) {
      issues.push('builtIn: 自定义预设不得标 true（cus- 前缀不在九类前缀表，会击穿内置审计与音效映射守门）')
    }

    // 规则 10：弹性纪律（easing 与 gsapHint 双通道扫描）
    const easingText = `${preset.easing} ${preset.gsapHint}`
    for (const match of easingText.matchAll(/back\.(?:out|in|inOut)\((\d+(?:\.\d+)?)/g)) {
      const coefficient = Number(match[1])
      if (coefficient > BACK_MAX) issues.push(`弹性纪律: back 系数 ${coefficient} 超上限 ${BACK_MAX}（廉价弹床禁区）`)
    }
    if (/elastic/i.test(preset.easing)) {
      issues.push('弹性纪律: easing 字段不得含 elastic（仅 gsapHint 允许 elastic.out(1, 0.3) 用于震屏/落地衰减）')
    }
    for (const match of preset.gsapHint.matchAll(/elastic\.\w+\([^)]*\)/g)) {
      if (match[0].replace(/\s+/g, '') !== 'elastic.out(1,0.3)') {
        issues.push(`弹性纪律: 非法 elastic 用法 ${match[0]}（白名单仅 elastic.out(1, 0.3)）`)
      }
    }
    if (/bounce\.(?:out|in|inOut)/.test(easingText)) {
      issues.push('弹性纪律: 含 bounce（全库禁用）')
    }

    // 规则 11：匀速豁免声明（硬禁令"匀速=进度条感"，机械/天体/扫掠语义豁免必须显式写在 easing 里）
    if (/(?:^|[^a-z])(?:none|linear)(?:[^a-z]|$)/i.test(preset.easing)) {
      if (!/匀速|机械|天体|扫掠|漂移|定格|瞬时|循环|等速|离散/.test(preset.easing)) {
        issues.push('匀速豁免: easing 用 none/linear 但未注明豁免语义（机械/天体/扫掠/循环等），默默匀速读作进度条')
      }
    }

    // 规则 12：来源卡可追溯
    if (!preset.intent.includes('来源卡')) {
      issues.push('来源卡: intent 未标注「来源卡：docs/motion-cards/<id>.md」——配方卡到预设必须可追溯')
    }

    return { index, id: preset.id, pass: issues.length === 0, issues }
  })
}

/** 从模块导出里收集「id → 包名」占用表（宽松识别 MotionPreset 数组，排除指定引用） */
export function collectReservedIds(
  mod: Record<string, unknown>,
  exclude: readonly unknown[] = [],
): Map<string, string> {
  const excludeSet = new Set(exclude)
  const reserved = new Map<string, string>()
  for (const [name, value] of Object.entries(mod)) {
    if (!Array.isArray(value) || excludeSet.has(value)) continue
    for (const item of value) {
      const id = stringField(item, 'id')
      if (id && typeof (item as Record<string, unknown>).durationMs === 'object') {
        if (!reserved.has(id)) reserved.set(id, name)
      }
    }
  }
  return reserved
}

// ── CLI 壳 ───────────────────────────────────────────────

async function main(): Promise<void> {
  console.log('━━━ 自定义运动预设校验 validate-motion ━━━')

  const [{ CUSTOM_MOTION_PRESETS }, barrel] = await Promise.all([
    import('@/lib/library/motion/custom-moves'),
    import('@/lib/library/motion-seeds') as Promise<Record<string, unknown>>,
  ])
  const reservedIds = collectReservedIds(barrel, [CUSTOM_MOTION_PRESETS])
  console.log(`包：CUSTOM_MOTION_PRESETS（lib/library/motion/custom-moves.ts），${CUSTOM_MOTION_PRESETS.length} 条`)
  console.log(`对撞基准：全库已占用 id ${reservedIds.size} 个（内置 + 挂靠包合并视角）`)

  if (CUSTOM_MOTION_PRESETS.length === 0) {
    console.log('\n自定义包为空——合法状态（尚未写入任何自定义预设），校验通过。')
    return
  }

  const verdicts = verifyCustomPack(CUSTOM_MOTION_PRESETS, reservedIds)

  console.log('\n| # | id | 结果 | 问题 |')
  console.log('|---|----|------|------|')
  for (const verdict of verdicts) {
    const mark = verdict.pass ? 'PASS' : 'FAIL'
    const detail = verdict.pass ? '—' : verdict.issues.join('；')
    console.log(`| ${verdict.index + 1} | ${verdict.id} | ${mark} | ${detail} |`)
  }

  const failed = verdicts.filter((verdict) => !verdict.pass)
  console.log('\n━━━ 汇总 ━━━')
  console.log(`${verdicts.length} 条中 ${verdicts.length - failed.length} 条通过、${failed.length} 条失败`)
  if (failed.length > 0) {
    console.log('结论：存在未达标预设——修正后重跑本脚本，全绿前不得声称入库完成')
    process.exit(1)
  }
  console.log('结论：全部通过。下一步：npx vitest run tests/lib/custom-moves.test.ts')
}

// 仅直接运行时执行 CLI（被测试 import 时只暴露纯函数）；path.relative 兼容 Windows 大小写
const selfPath = fileURLToPath(import.meta.url)
const argvPath = process.argv[1] ? path.resolve(process.argv[1]) : ''
if (argvPath !== '' && path.relative(selfPath, argvPath) === '') {
  main().catch((error) => {
    console.error('校验器意外崩溃：', error)
    process.exit(1)
  })
}
