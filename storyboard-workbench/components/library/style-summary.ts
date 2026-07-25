import type { MotionEnergy, StylePreset } from '@/lib/contracts'
import { styleThumbDataUri } from '@/lib/library/style-thumb'

/**
 * 风格列表的 summary 视图：`GET /api/library/styles?view=summary` 的字段契约。
 *
 * 字段集对照两处真实消费者裁定（tests/ui/style-summary-view.test.ts 逐字段作证）：
 * - 缩略图 styleThumbDataUri 的全部输入：id/category/mood/palette + texture.grainLevel +
 *   lighting.model + rendering.grainOverlayOpacity/vignette；
 * - 浏览筛选（style-filtering / style-browse）与卡片展示的全部输入：name/nameEn/description/
 *   suitableFor/mood/category + motionDefaults.energy + builtIn（徽章与删除位）。
 * design 全文、promptKit、V3 字段（feelLexicon/negativeDiscipline/…）只在详情里需要，
 * 由 `GET /api/library/styles/:styleId` 按需拉取。
 */
export interface StyleSummary {
  id: string
  name: string
  nameEn: string
  category: string
  description: string
  suitableFor: string
  palette: StylePreset['palette']
  mood: string[]
  builtIn: boolean
  motionDefaults: { energy: MotionEnergy }
  texture?: { grainLevel: number }
  lighting?: { model: string }
  rendering?: { grainOverlayOpacity: number; vignette: number }
}

/** 列表 API 为每行附带审计角标；全量 StylePreset 结构上满足本类型，浏览组件两种数据都能吃 */
export type BrowseStyleSummary = StyleSummary & { auditPassed?: boolean }

/** 全量风格 → summary 投影（纯函数；服务端 route 与客户端复用同一实现，字段集不会漂移） */
export function toStyleSummary(style: StylePreset): StyleSummary {
  return {
    id: style.id,
    name: style.name,
    nameEn: style.nameEn,
    category: style.category,
    description: style.description,
    suitableFor: style.suitableFor,
    palette: style.palette,
    mood: style.mood,
    builtIn: style.builtIn,
    motionDefaults: { energy: style.motionDefaults.energy },
    ...(style.texture ? { texture: { grainLevel: style.texture.grainLevel } } : {}),
    ...(style.lighting ? { lighting: { model: style.lighting.model } } : {}),
    ...(style.rendering
      ? {
          rendering: {
            grainOverlayOpacity: style.rendering.grainOverlayOpacity,
            vignette: style.rendering.vignette,
          },
        }
      : {}),
  }
}

/**
 * summary 对象生成缩略图：StyleSummary 覆盖了 styleThumbDataUri 的全部真实输入，
 * 断言见 tests/ui/style-summary-view.test.ts（349 个内置风格 summary 与全量输出逐一等值），
 * 这里的转换只是类型层面的收窄声明。
 */
export function styleSummaryThumbDataUri(summary: StyleSummary): string {
  return styleThumbDataUri(summary as unknown as StylePreset)
}
