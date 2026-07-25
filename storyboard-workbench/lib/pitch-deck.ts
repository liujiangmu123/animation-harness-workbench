import { readFile } from 'node:fs/promises'
import { lintA11y } from '@/lib/a11y-lint'
import { findAsset } from '@/lib/asset-store'
import { lintColors } from '@/lib/color-system'
import type { Project, ProjectStyleMeta, Shot } from '@/lib/contracts'
import { listCoverVariants, type CoverVariant } from '@/lib/cover-store'
import { lintDataShots } from '@/lib/data-shot-lint'
import { analyzeShotsEnergy, type PresetEnergyById } from '@/lib/energy-curve'
import { BUILTIN_MOTION_PRESETS } from '@/lib/library/motion-seeds'
import { analyzeProject } from '@/lib/pacing'
import { getProject, readDesign, readStyleMeta } from '@/lib/project-store'
import { SCIENCE_BENCHMARKS, benchmarkVerdict, diagnose, resolveMetricValue } from '@/lib/retro-benchmarks'
import { listRetroEntries, type RetroEntry } from '@/lib/retro-store'
import { seriesOfProject } from '@/lib/series-store'
import { lintStaging } from '@/lib/staging-lint'

/**
 * 提案册导出：把项目组装成完全自包含的 HTML 文档（样式与缩略图全部内嵌，无外链资源），
 * 浏览器打开即可阅读，顶部工具条 / Ctrl+P 可直接打印为 PDF 交付。
 * 独立于 export-service（zip 结构不含提案册），只读取项目数据。
 *
 * V2 扩展（页序：封面→概览→系列→风格→体检摘要→分镜→信源→复盘→尾页）：
 * - 封面页展示 published 封面变体与候选缩略框（covers.json）；
 * - 系列页（项目归属系列时）、复盘页（retro.json 有发布记录时）；
 * - 体检摘要页：静态运行节奏/构图/色彩/能量/无障碍/数据镜头六个纯函数引擎，
 *   帮评审者一眼看到「预期的失败点都已被检查过」。
 * 扩展数据源全部容错：读不到就整节省略，导出永不因扩展数据崩溃。
 */

/** 图片内嵌上限：超过 3MB 的图片不转 base64，显示占位框引导回工作台查看 */
const IMAGE_EMBED_LIMIT = 3 * 1024 * 1024

/** 默认墨青配色：项目没有 style.json 时的克制底色 */
const DEFAULT_PALETTE = { bg: '#f4f7f7', primary: '#1f4a55', secondary: '#4d7680', accent: ['#c8792f'] }

const NARRATIVE_ROLE_TEXT: Record<string, string> = { hook: '钩子', problem: '认知缺口', explain: '解释', analogy: '类比', evidence: '证据', summary: '总结', cta: '行动引导' }
const NARRATIVE_ROLE_COLORS: Record<string, string> = { hook: '#d95d4e', problem: '#e0913f', explain: '#3d7ea6', analogy: '#7c5cb0', evidence: '#2e8b6e', summary: '#5b6b76', cta: '#b8508c' }
const ROLL_TEXT: Record<string, string> = { 'a-roll': 'A-ROLL', 'b-roll': 'B-ROLL' }
const MEDIA_TEXT: Record<string, string> = { image: '图片', video: '视频', motion: '动效', manual: '手动' }
const AUDIENCE_TEXT: Record<string, string> = { children: '儿童', general: '大众', professional: '专业' }
const RATIO_CSS: Record<string, string> = { '16:9': '16 / 9', '9:16': '9 / 16', '1:1': '1 / 1', '4:3': '4 / 3', '4:5': '4 / 5' }

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/** 色值只放行 hex，防止 style 属性被注入外链或表达式，破坏自包含约束 */
function safeColor(value: unknown, fallback: string): string {
  return typeof value === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(value.trim()) ? value.trim() : fallback
}

function truncateChars(text: string, limit: number): string {
  const chars = [...text]
  return chars.length <= limit ? text : `${chars.slice(0, limit).join('')}……`
}

function padSequence(sequence: number): string {
  return String(sequence).padStart(2, '0')
}

function formatShotDuration(durationSec: number): string {
  return `${Number(durationSec.toFixed(2))}s`
}

function formatTotalSeconds(totalSec: number): string {
  const total = Math.round(totalSec)
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return minutes ? `${minutes} 分 ${String(seconds).padStart(2, '0')} 秒` : `${seconds} 秒`
}

// science 属并行迭代中的可选扩展，全程宽容读取：字段缺失、形态不符一律按“无数据”处理，绝不抛错
type ShotScienceView = { narrativeRole: string; sources: Array<{ title: string; url: string }> }

function readShotScience(shot: Shot): ShotScienceView | null {
  const science = (shot as { science?: unknown }).science
  if (!science || typeof science !== 'object') return null
  const record = science as Record<string, unknown>
  const rawSources = Array.isArray(record.sources) ? record.sources : []
  return {
    narrativeRole: typeof record.narrativeRole === 'string' ? record.narrativeRole : '',
    sources: rawSources
      .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
      .map((item) => ({
        title: typeof item.title === 'string' ? item.title.trim() : '',
        url: typeof item.url === 'string' ? item.url.trim() : '',
      }))
      .filter((item) => item.title || item.url),
  }
}

function readProjectScience(project: Project): { topic: string; audience: string } {
  const science = (project as { science?: unknown }).science
  const record = science && typeof science === 'object' ? (science as Record<string, unknown>) : {}
  return {
    topic: typeof record.topic === 'string' ? record.topic.trim() : '',
    audience: typeof record.audience === 'string' ? record.audience : '',
  }
}

type Palette = { bg: string; primary: string; secondary: string; accent: string[] }

function resolvePalette(style: ProjectStyleMeta | null): Palette {
  const raw = style?.palette
  const accent = (Array.isArray(raw?.accent) ? raw.accent : [])
    .map((color) => safeColor(color, DEFAULT_PALETTE.accent[0]))
    .slice(0, 2)
  return {
    bg: safeColor(raw?.bg, DEFAULT_PALETTE.bg),
    primary: safeColor(raw?.primary, DEFAULT_PALETTE.primary),
    secondary: safeColor(raw?.secondary, DEFAULT_PALETTE.secondary),
    accent: accent.length ? accent : [...DEFAULT_PALETTE.accent],
  }
}

type ShotThumb = { kind: 'image'; src: string } | { kind: 'placeholder'; label: string; hint: string }

async function resolveShotThumb(projectId: string, shot: Shot): Promise<ShotThumb> {
  const promptHint = shot.visualPrompt.trim() ? truncateChars(shot.visualPrompt.trim(), 60) : '尚未生成素材'
  if (!shot.activeAssetId) return { kind: 'placeholder', label: '暂无素材', hint: promptHint }
  try {
    const { asset, absolutePath } = await findAsset(projectId, shot.activeAssetId)
    if (asset.kind !== 'image') {
      const label = asset.kind === 'video' ? '视频素材' : asset.kind === 'audio' ? '音频素材' : '动效素材'
      return { kind: 'placeholder', label, hint: '请在工作台预览完整素材' }
    }
    if (asset.fileSize > IMAGE_EMBED_LIMIT) return { kind: 'placeholder', label: '图片过大，见工作台', hint: '超出 3MB 内嵌上限' }
    const buffer = await readFile(absolutePath)
    if (buffer.byteLength > IMAGE_EMBED_LIMIT) return { kind: 'placeholder', label: '图片过大，见工作台', hint: '超出 3MB 内嵌上限' }
    const mime = /^image\/[a-z0-9.+-]+$/i.test(asset.mimeType) ? asset.mimeType : 'image/png'
    return { kind: 'image', src: `data:${mime};base64,${buffer.toString('base64')}` }
  } catch {
    return { kind: 'placeholder', label: '素材缺失', hint: promptHint }
  }
}

function renderSourceUrl(url: string): string {
  const escaped = escapeHtml(url)
  return /^https?:\/\//i.test(url) ? `<a href="${escaped}">${escaped}</a>` : `<span>${escaped}</span>`
}

/** 扩展数据源与体检引擎全部走此包装:任何一路失败只丢那一节,绝不让提案册导出崩掉 */
function safeRun<T>(run: () => T): T | null {
  try {
    return run()
  } catch {
    return null
  }
}

// ---------------------------------------------------------------------------
// 封面工作坊区块(封面页内):published 变体展示 + 候选缩略框
// ---------------------------------------------------------------------------

/** 封面候选节最多展示的变体数 */
const COVER_VARIANT_LIMIT = 4
const COVER_STATUS_TEXT: Record<CoverVariant['status'], string> = { draft: '草稿', candidate: '候选', published: '已发布', retired: '已退役' }
const COVER_STATUS_RANK: Record<CoverVariant['status'], number> = { published: 0, candidate: 1, draft: 2, retired: 3 }

/** 候选节展示的变体:排除 retired,published → candidate → draft 排序,同状态按创建序,至多 4 个 */
function pickCoverVariants(variants: CoverVariant[]): CoverVariant[] {
  return variants
    .filter((variant) => variant.status !== 'retired')
    .sort((a, b) => COVER_STATUS_RANK[a.status] - COVER_STATUS_RANK[b.status] || a.createdAt.localeCompare(b.createdAt))
    .slice(0, COVER_VARIANT_LIMIT)
}

/** 变体底图内嵌:沿用镜头缩略图的 3MB 内嵌策略;不可解析/非图片/超限一律返回 null,退化为纯 CSS 框 */
async function resolveCoverThumb(projectId: string, variant: CoverVariant): Promise<string | null> {
  if (!variant.sourceAssetId) return null
  try {
    const { asset, absolutePath } = await findAsset(projectId, variant.sourceAssetId)
    if (asset.kind !== 'image' || asset.fileSize > IMAGE_EMBED_LIMIT) return null
    const buffer = await readFile(absolutePath)
    if (buffer.byteLength > IMAGE_EMBED_LIMIT) return null
    const mime = /^image\/[a-z0-9.+-]+$/i.test(asset.mimeType) ? asset.mimeType : 'image/png'
    return `data:${mime};base64,${buffer.toString('base64')}`
  } catch {
    return null
  }
}

/** 已发布封面展示块:overlayText 大字 + 配套标题/诚实性说明;无 published 变体时返回空 */
function renderPublishedCoverBlock(variants: CoverVariant[]): string {
  const published = variants.find((variant) => variant.status === 'published')
  if (!published) return ''
  const lines = [
    '<div class="cover-published">',
    `<span class="field-label">已发布封面 · 变体 ${escapeHtml(published.label)}</span>`,
    `<div class="cover-overlay-text">${escapeHtml(published.overlayText.trim() || '（未填写封面大字）')}</div>`,
  ]
  if (published.titleCandidate.trim()) lines.push(`<p class="section-note">配套标题：${escapeHtml(truncateChars(published.titleCandidate.trim(), 60))}</p>`)
  if (published.honestyNote.trim()) lines.push(`<p class="section-note">诚实性说明：${escapeHtml(truncateChars(published.honestyNote.trim(), 120))}</p>`)
  lines.push('</div>')
  return lines.join('\n')
}

/** 封面候选节:168×94 缩略框示意(纯 CSS 框 + 封面大字;底图可内嵌时作为背景) */
function renderCoverVariantsBlock(variants: CoverVariant[], thumbs: Array<string | null>): string {
  if (!variants.length) return ''
  const cards = variants
    .map((variant, index) => {
      const src = thumbs[index]
      const bigText = variant.overlayText.trim() || variant.label
      return `<figure class="cover-variant${variant.status === 'published' ? ' cover-variant-published' : ''}">
<div class="cover-variant-frame"${src ? ` style="background-image:url('${src}')"` : ''}><b>${escapeHtml(truncateChars(bigText, 12))}</b></div>
<figcaption>变体 ${escapeHtml(variant.label)} · ${COVER_STATUS_TEXT[variant.status]}</figcaption>
</figure>`
    })
    .join('\n')
  return `<h3 class="block-title">封面候选</h3>
<p class="section-note">168×94 示意框，仅示意封面大字与底图的关系，成品以封面工作坊为准。</p>
<div class="cover-variant-row">
${cards}
</div>`
}

function buildCss(palette: Palette, ratioCss: string): string {
  return `:root{--bg:${palette.bg};--primary:${palette.primary};--secondary:${palette.secondary};--accent:${palette.accent[0]};--paper:#ffffff;--ink:#22313a;--muted:#5f7078;--line:#dbe3e6}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Source Han Sans SC","Noto Sans CJK SC",sans-serif;font-size:14px;line-height:1.7;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.deck-toolbar{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 18px;background:var(--primary);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.18)}
.deck-toolbar-info{display:flex;flex-direction:column;min-width:0}
.deck-toolbar-info strong{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.deck-toolbar-info span{font-size:11px;opacity:.8}
.deck-toolbar button{flex-shrink:0;border:0;border-radius:6px;padding:8px 18px;background:#fff;color:var(--primary);font-size:13px;font-weight:600;cursor:pointer}
.deck-toolbar button:hover{opacity:.92}
main{max-width:980px;margin:0 auto;padding:24px 16px 56px;display:flex;flex-direction:column;gap:24px}
.page{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:36px 40px;box-shadow:0 1px 4px rgba(15,42,50,.06)}
h1,h2,h3{line-height:1.35;margin:0}
h2{font-size:20px;color:var(--primary);border-bottom:2px solid var(--accent);padding-bottom:8px;margin-bottom:14px;display:inline-block}
.section-note{color:var(--muted);font-size:12px;margin:6px 0 0}
.cover-band{height:10px;border-radius:5px;background:linear-gradient(90deg,var(--primary) 0%,var(--primary) 62%,var(--accent) 62%,var(--accent) 82%,var(--secondary) 82%,var(--secondary) 100%)}
.cover-tag{display:inline-block;margin-top:30px;font-size:12px;letter-spacing:.3em;color:var(--muted)}
#page-cover h1{font-size:34px;color:var(--primary);margin:10px 0 8px}
.cover-brief{color:var(--muted);font-size:14px;max-width:620px}
.cover-meta{margin-top:30px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 28px}
.cover-meta-item{border-left:3px solid var(--accent);padding:2px 0 2px 12px}
.cover-meta-item span{display:block;font-size:11px;color:var(--muted)}
.cover-meta-item strong{font-size:15px}
.cover-published{margin-top:28px;border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:8px;padding:12px 16px;background:#fafcfc}
.cover-overlay-text{font-size:24px;font-weight:700;color:var(--primary);line-height:1.4;margin-top:2px}
.cover-variant-row{display:flex;flex-wrap:wrap;gap:14px;margin-top:10px}
.cover-variant{margin:0;text-align:center;break-inside:avoid;page-break-inside:avoid}
.cover-variant-frame{width:168px;height:94px;border-radius:6px;border:1px solid var(--line);background:linear-gradient(135deg,var(--primary) 0%,var(--secondary) 100%);background-size:cover;background-position:center;display:flex;align-items:center;justify-content:center;overflow:hidden}
.cover-variant-frame b{color:#fff;font-size:14px;font-weight:700;line-height:1.5;padding:0 12px;text-align:center;text-shadow:0 1px 4px rgba(0,0,0,.55)}
.cover-variant-published .cover-variant-frame{outline:2px solid var(--accent);outline-offset:1px}
.cover-variant figcaption{font-size:11px;color:var(--muted);margin-top:5px}
.stat-table{width:100%;border-collapse:collapse;font-size:12px;margin-top:10px}
.stat-table th,.stat-table td{border:1px solid var(--line);padding:6px 10px;text-align:left;vertical-align:top}
.stat-table th{background:#f4f8f8;color:var(--primary)}
.hc{text-align:center;font-weight:700}
.hc-zero{color:#b8c4c8;font-weight:400}
.hc-error{color:#c0392b}
.hc-warn{color:#c87f2f}
.hc-info{color:#5b6b76}
.badge-error{background:#c0392b}
.badge-warn{background:#e0913f}
.badge-info{background:#5b6b76}
.badge-good{background:#2e8b6e}
.health-pass{margin:14px 0 4px;padding:22px;border:2px solid #2e8b6e;border-radius:10px;background:#eef8f3;text-align:center}
.health-pass b{display:block;font-size:22px;color:#2e8b6e}
.health-pass span{font-size:12px;color:var(--muted)}
.finding-list{margin:8px 0 0;padding:0;list-style:none;font-size:13px}
.finding-list li{display:flex;align-items:baseline;gap:8px;padding:6px 0;border-bottom:1px dashed var(--line);break-inside:avoid;page-break-inside:avoid}
.finding-list .badge{flex-shrink:0}
.finding-shot{flex-shrink:0;font-weight:600;color:var(--primary);font-size:12px;white-space:nowrap}
.finding-dim{flex-shrink:0;margin-left:auto;color:var(--muted);font-size:11px;white-space:nowrap}
.finding-detail{color:var(--muted);font-size:12px;margin-top:2px}
.metric-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:16px 0 24px}
.metric{border:1px solid var(--line);border-radius:8px;padding:12px 14px;background:#fafcfc}
.metric b{display:block;font-size:22px;color:var(--primary)}
.metric span{font-size:11px;color:var(--muted)}
h3.block-title{font-size:14px;margin:18px 0 6px}
.narrative-bar{display:flex;height:44px;border-radius:6px;overflow:hidden}
.nb-seg{display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px;min-width:18px}
.legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:8px;font-size:11px;color:var(--muted)}
.legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px}
.swatch-row{display:flex;flex-wrap:wrap;gap:12px;margin:14px 0 6px}
.swatch{text-align:center;font-size:11px;color:var(--muted)}
.swatch i{display:block;width:76px;height:46px;border-radius:6px;border:1px solid var(--line)}
.swatch code{display:block;margin-top:4px}
.tag{display:inline-block;padding:2px 10px;border-radius:999px;background:#eef4f4;color:var(--primary);font-size:12px;margin:0 6px 6px 0}
.tag-forbidden{background:#faeeec;color:#9c3f33}
.design-pre{white-space:pre-wrap;word-break:break-word;background:#f7fafa;border:1px solid var(--line);border-radius:8px;padding:14px 16px;font-size:12px;line-height:1.7;margin:8px 0 0}
.shot-grid{display:grid;gap:16px;margin-top:16px}
.shot-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.shot-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.shot-card{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#fff;display:flex;flex-direction:column;break-inside:avoid;page-break-inside:avoid}
.shot-head{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:8px 12px;background:#f4f8f8;border-bottom:1px solid var(--line)}
.shot-no{font-weight:700;color:var(--primary);font-size:13px}
.badge{display:inline-block;padding:1px 8px;border-radius:999px;font-size:10px;color:#fff;background:var(--secondary)}
.badge-roll-a{background:var(--primary)}
.badge-roll-b{background:var(--secondary)}
.shot-duration{margin-left:auto;color:var(--muted);font-size:11px}
.shot-thumb{aspect-ratio:${ratioCss};background:#edf2f3;display:flex;align-items:center;justify-content:center;overflow:hidden}
.shot-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.thumb-placeholder{text-align:center;color:var(--muted);font-size:11px;padding:10px 14px}
.thumb-placeholder b{display:block;font-size:13px;color:var(--secondary);margin-bottom:4px}
.shot-body{padding:10px 12px;display:flex;flex-direction:column;gap:8px;font-size:12px}
.field-label{display:block;font-size:10px;letter-spacing:.12em;color:var(--muted);margin-bottom:2px}
.shot-script{white-space:pre-wrap}
.shot-visual{color:var(--muted)}
.source-list{margin:12px 0 0;padding-left:20px;font-size:13px}
.source-list li{margin-bottom:8px}
.source-shot{display:inline-block;margin-right:8px;font-weight:600;color:var(--primary)}
.source-list a{color:var(--primary);word-break:break-all}
.disclosure-text{margin:8px 0 0;font-size:13px}
.deck-footer{margin-top:28px;padding-top:12px;border-top:1px solid var(--line);color:var(--muted);font-size:12px}
code{background:#f0f4f5;border-radius:4px;padding:1px 6px;font-size:12px}
@page{size:A4 portrait;margin:14mm 12mm}
@media print{
body{background:#fff}
.deck-toolbar{display:none}
main{max-width:none;padding:0;gap:0;display:block}
.page{border:0;border-radius:0;box-shadow:none;padding:0 0 8mm;break-after:page;page-break-after:always}
.page:last-of-type{break-after:auto;page-break-after:auto}
.shot-card{break-inside:avoid;page-break-inside:avoid}
}`
}

function renderCoverPage(project: Project, generatedAt: string, coverExtras: string): string {
  const science = readProjectScience(project)
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const metaItems: Array<[string, string]> = [
    ['画面比例', project.aspectRatio],
    ['镜头数', `${project.shots.length} 个`],
    ['总时长', `约 ${formatTotalSeconds(totalSec)}`],
    ['生成日期', generatedAt],
    ['核心知识点', science.topic || '—'],
    ['受众', science.audience ? AUDIENCE_TEXT[science.audience] ?? science.audience : '—'],
  ]
  const brief = project.brief.trim()
  return `<section class="page" id="page-cover">
<div class="cover-band"></div>
<span class="cover-tag">科普视频分镜提案册</span>
<h1>《${escapeHtml(project.title)}》</h1>
${brief ? `<p class="cover-brief">${escapeHtml(truncateChars(brief, 200))}</p>` : ''}
<div class="cover-meta">
${metaItems.map(([label, value]) => `<div class="cover-meta-item"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join('\n')}
</div>
${coverExtras}
</section>`
}

// ---------------------------------------------------------------------------
// 系列页(有归属时)
// ---------------------------------------------------------------------------

type SeriesAttribution = Awaited<ReturnType<typeof seriesOfProject>>

function renderSeriesPage(attribution: SeriesAttribution): string {
  if (!attribution) return ''
  const { series, episodeNo } = attribution
  const items: Array<[string, string]> = [
    ['系列名称', series.title],
    ['本集集号', `EP${episodeNo}`],
    ['系列已收录集数', `${series.episodes.length} 集`],
  ]
  const tagline = series.tagline.trim()
  return `<section class="page" id="page-series">
<h2>系列归属</h2>
${tagline ? `<p class="cover-brief">${escapeHtml(truncateChars(tagline, 200))}</p>` : ''}
<div class="cover-meta">
${items.map(([label, value]) => `<div class="cover-meta-item"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join('\n')}
</div>
<p class="section-note">本集继承该系列的视觉与角色规范快照，跨集一致性详情见系列工作台。</p>
</section>`
}

type BarSegment = { sequence: number; label: string; color: string; duration: number }

function buildBarSegments(project: Project): BarSegment[] {
  return project.shots.map((shot) => {
    const science = readShotScience(shot)
    const role = science && NARRATIVE_ROLE_TEXT[science.narrativeRole] ? science.narrativeRole : ''
    return {
      sequence: shot.sequence,
      label: role ? NARRATIVE_ROLE_TEXT[role] : ROLL_TEXT[shot.rollType] ?? shot.rollType,
      // 无 science 数据时按 rollType 着色（复用色板变量，跟随项目风格）
      color: role ? NARRATIVE_ROLE_COLORS[role] ?? 'var(--secondary)' : shot.rollType === 'a-roll' ? 'var(--primary)' : 'var(--secondary)',
      duration: Math.max(0.5, shot.durationSec),
    }
  })
}

function renderOverviewPage(project: Project): string {
  const totalSec = project.shots.reduce((sum, shot) => sum + shot.durationSec, 0)
  const aRoll = project.shots.filter((shot) => shot.rollType === 'a-roll').length
  const bRoll = project.shots.length - aRoll
  const approved = project.shots.filter((shot) => shot.reviewStatus === 'approved').length
  const segments = buildBarSegments(project)
  const legend = new Map<string, string>()
  for (const segment of segments) if (!legend.has(segment.label)) legend.set(segment.label, segment.color)
  const segmentsHtml = segments
    .map((segment) => {
      const tooltip = escapeHtml(`镜头 ${padSequence(segment.sequence)} · ${segment.label} · ${formatShotDuration(segment.duration)}`)
      return `<div class="nb-seg" style="flex:${segment.duration};background:${segment.color}" title="${tooltip}">${padSequence(segment.sequence)}</div>`
    })
    .join('')
  const legendHtml = [...legend]
    .map(([label, color]) => `<span><i style="background:${color}"></i>${escapeHtml(label)}</span>`)
    .join('')
  return `<section class="page" id="page-overview">
<h2>项目概览</h2>
<div class="metric-grid">
<div class="metric"><b>${project.shots.length}</b><span>镜头总数</span></div>
<div class="metric"><b>${escapeHtml(formatTotalSeconds(totalSec))}</b><span>预计总时长</span></div>
<div class="metric"><b>${aRoll}</b><span>A-Roll 口播镜头</span></div>
<div class="metric"><b>${bRoll}</b><span>B-Roll 素材镜头</span></div>
<div class="metric"><b>${approved}</b><span>已通过验收</span></div>
</div>
<h3 class="block-title">叙事结构（按镜头顺序，宽度与时长成正比）</h3>
<div class="narrative-bar">${segmentsHtml}</div>
<div class="legend">${legendHtml}</div>
</section>`
}

function renderStylePage(style: ProjectStyleMeta | null, palette: Palette, design: string): string {
  const parts: string[] = ['<section class="page" id="page-style">', '<h2>风格规范</h2>']
  if (style) {
    const name = style.name.trim() || style.styleId.trim() || '未命名风格'
    parts.push(`<h3 class="block-title">风格：${escapeHtml(name)}</h3>`)
    const swatches: Array<[string, string]> = [
      ['背景', palette.bg],
      ['主色', palette.primary],
      ['辅色', palette.secondary],
      ...palette.accent.map((color, index): [string, string] => [`强调色 ${index + 1}`, color]),
    ]
    parts.push(
      '<div class="swatch-row">',
      ...swatches.map(([label, color]) => `<div class="swatch"><i style="background:${color}"></i><code>${color}</code><span>${label}</span></div>`),
      '</div>',
    )
    const moods = style.mood.filter((item) => typeof item === 'string' && item.trim())
    if (moods.length) {
      parts.push('<h3 class="block-title">情绪基调</h3>', `<div>${moods.map((mood) => `<span class="tag">${escapeHtml(mood.trim())}</span>`).join('')}</div>`)
    }
    const banned = (style.promptKit?.bannedWords ?? []).filter((word) => typeof word === 'string' && word.trim())
    const negative = (style.promptKit?.negativePrompt ?? '').trim()
    if (banned.length || negative) {
      parts.push('<h3 class="block-title">禁止项</h3>')
      if (banned.length) parts.push(`<div>${banned.map((word) => `<span class="tag tag-forbidden">${escapeHtml(word.trim())}</span>`).join('')}</div>`)
      if (negative) parts.push(`<p class="section-note">负面提示词：${escapeHtml(truncateChars(negative, 200))}</p>`)
    }
  } else {
    parts.push('<p class="section-note">本项目尚未应用风格快照（style.json），提案册使用默认墨青配色。</p>')
  }
  if (design.trim()) {
    const chars = [...design]
    const clipped = chars.slice(0, 2000).join('')
    parts.push(
      `<h3 class="block-title">DESIGN.md 视觉方向${chars.length > 2000 ? '（前 2000 字）' : ''}</h3>`,
      `<pre class="design-pre">${escapeHtml(clipped)}</pre>`,
    )
  } else {
    parts.push('<p class="section-note">未找到 DESIGN.md，视觉方向以工作台为准。</p>')
  }
  parts.push('</section>')
  return parts.join('\n')
}

// ---------------------------------------------------------------------------
// 体检摘要页:六个纯函数 lint 引擎(节奏/构图/色彩/能量/无障碍/数据镜头)
// ---------------------------------------------------------------------------

type DeckLintLevel = 'error' | 'warn' | 'info'

type DeckLintFinding = { level: DeckLintLevel; shotSequence?: number; title: string; dimension: string }

type HealthDimension = { label: string; errorCount: number; warnCount: number; infoCount: number; conclusion: string }

type HealthSummary = { dimensions: HealthDimension[]; findings: DeckLintFinding[] }

const DECK_LEVEL_RANK: Record<DeckLintLevel, number> = { error: 0, warn: 1, info: 2 }
const DECK_LEVEL_TEXT: Record<DeckLintLevel, string> = { error: '错误', warn: '警告', info: '提示' }
/** 体检摘要页 TOP 发现条数上限 */
const HEALTH_TOP_LIMIT = 10

/** 内置运动预设 id → 能量档(模块级建一次,与 worker/executors/remotion.ts 同口径;能量体检的推断输入) */
const PRESET_ENERGY_BY_ID: PresetEnergyById = Object.fromEntries(
  BUILTIN_MOTION_PRESETS.map((preset) => [preset.id, preset.energy]),
)

function pctText(ratio: number): string {
  return `${Math.round(ratio * 100)}%`
}

/**
 * 跑六个体检引擎并汇总为摘要页数据。引擎全部是纯函数,理论上不抛;
 * 仍逐个 safeRun 包裹——单引擎异常只丢那一个维度,导出不崩(与 science 字段同一宽容纪律)。
 */
function runHealthChecks(project: Project, style: ProjectStyleMeta | null): HealthSummary {
  const dimensions: HealthDimension[] = []
  const findings: DeckLintFinding[] = []
  const collect = (
    label: string,
    list: ReadonlyArray<{ level: DeckLintLevel; shotSequence?: number; title: string }>,
    conclusion: string,
  ) => {
    dimensions.push({
      label,
      errorCount: list.filter((item) => item.level === 'error').length,
      warnCount: list.filter((item) => item.level === 'warn').length,
      infoCount: list.filter((item) => item.level === 'info').length,
      conclusion,
    })
    for (const item of list) {
      findings.push({
        level: item.level,
        ...(item.shotSequence !== undefined ? { shotSequence: item.shotSequence } : {}),
        title: item.title,
        dimension: label,
      })
    }
  }

  // 节奏:受众取项目 science(与工作台节奏体检同口径);提案册不承载目标平台上下文,平台预算规则不启用
  const audience = project.science?.audience
  const pacing = safeRun(() => analyzeProject(project, audience ? { audience } : {}))
  if (pacing) {
    collect('节奏', pacing.findings, `全片约 ${formatTotalSeconds(pacing.stats.totalSec)}，平均镜头 ${pacing.stats.avgShotSec} 秒，口播可朗读性 ${pacing.stats.readabilityScore} 分`)
  }
  const staging = safeRun(() => lintStaging(project))
  if (staging) {
    collect('构图', staging.findings, `三段式声明率 ${pctText(staging.stats.structuredRatio)}，平均每镜约 ${staging.stats.avgElementCount} 个元素`)
  }
  // 色彩:style.json 结构化兼容 ColorSystemStyle(palette.bg + promptKit.bannedWords)
  const color = safeRun(() => lintColors(project, style ?? undefined))
  if (color) {
    collect('色彩', color.findings, `${pctText(color.stats.colorfulShotRatio)} 的镜头提及颜色，色彩弧线含 ${color.stats.arcVariety} 种主色`)
  }
  const energy = safeRun(() => analyzeShotsEnergy(project.shots, PRESET_ENERGY_BY_ID))
  if (energy) {
    collect('能量', energy.report.findings, `平均能量 ${energy.report.stats.avgEnergy}，峰值位于全片 ${energy.report.stats.peakAtPercent}% 处，张弛度 ${energy.report.stats.rhythmScore}`)
  }
  // 无障碍:风格快照存在时启用 palette 对比度组;预设风险映射用引擎内置常量表(已覆盖全部内置预设)
  const a11y = safeRun(() => lintA11y(project, style ? { style: { name: style.name, palette: style.palette } } : {}))
  if (a11y) {
    collect('无障碍', a11y.findings, `无障碍得分 ${a11y.stats.score} 分，最高字幕速度 ${a11y.stats.maxCps} 字/秒`)
  }
  const dataShot = safeRun(() => lintDataShots(project))
  if (dataShot) {
    collect(
      '数据镜头',
      dataShot.findings,
      dataShot.stats.dataShotCount > 0
        ? `检出 ${dataShot.stats.dataShotCount} 个数据镜头，达标率 ${pctText(dataShot.stats.passRatio)}`
        : '未检出数据镜头',
    )
  }

  findings.sort((a, b) => DECK_LEVEL_RANK[a.level] - DECK_LEVEL_RANK[b.level] || (a.shotSequence ?? 0) - (b.shotSequence ?? 0))
  return { dimensions, findings }
}

function renderHealthPage(health: HealthSummary): string {
  if (!health.dimensions.length) return ''
  const total = health.findings.length
  const errorTotal = health.findings.filter((finding) => finding.level === 'error').length
  const warnTotal = health.findings.filter((finding) => finding.level === 'warn').length
  const infoTotal = total - errorTotal - warnTotal

  const cell = (count: number, kind: DeckLintLevel) => `<td class="hc ${count > 0 ? `hc-${kind}` : 'hc-zero'}">${count}</td>`
  const rows = health.dimensions
    .map((dimension) =>
      `<tr><td>${escapeHtml(dimension.label)}</td>${cell(dimension.errorCount, 'error')}${cell(dimension.warnCount, 'warn')}${cell(dimension.infoCount, 'info')}<td>${escapeHtml(dimension.conclusion)}</td></tr>`,
    )
    .join('\n')

  const parts = [
    '<section class="page" id="page-health">',
    '<h2>体检摘要</h2>',
    '<p class="section-note">导出时对分镜数据静态运行节奏 / 构图 / 色彩 / 能量 / 无障碍 / 数据镜头六项体检，结果为当次快照，修改分镜后重新导出即更新。</p>',
  ]
  if (total === 0) {
    parts.push('<div class="health-pass"><b>全部体检通过</b><span>六个维度均未发现问题，可放心进入评审。</span></div>')
  } else {
    parts.push(`<p class="disclosure-text">共发现 <strong>${total}</strong> 项：错误 ${errorTotal} · 警告 ${warnTotal} · 提示 ${infoTotal}。</p>`)
  }
  parts.push(
    '<table class="stat-table">',
    '<thead><tr><th>维度</th><th>错误</th><th>警告</th><th>提示</th><th>一句话结论</th></tr></thead>',
    `<tbody>\n${rows}\n</tbody>`,
    '</table>',
  )
  if (total > 0) {
    const top = health.findings
      .slice(0, HEALTH_TOP_LIMIT)
      .map(
        (finding) =>
          `<li><span class="badge badge-${finding.level}">${DECK_LEVEL_TEXT[finding.level]}</span><span class="finding-shot">${finding.shotSequence !== undefined ? `镜头 ${padSequence(finding.shotSequence)}` : '全片'}</span><span>${escapeHtml(finding.title)}</span><span class="finding-dim">${escapeHtml(finding.dimension)}</span></li>`,
      )
      .join('\n')
    parts.push(`<h3 class="block-title">重点发现 TOP ${Math.min(HEALTH_TOP_LIMIT, total)}</h3>`, `<ol class="finding-list">\n${top}\n</ol>`)
  }
  parts.push('</section>')
  return parts.join('\n')
}

function renderShotCard(shot: Shot, thumb: ShotThumb): string {
  const science = readShotScience(shot)
  const roleLabel = science ? NARRATIVE_ROLE_TEXT[science.narrativeRole] : ''
  const roleBadge = science && roleLabel
    ? `<span class="badge" style="background:${NARRATIVE_ROLE_COLORS[science.narrativeRole] ?? '#5b6b76'}">${escapeHtml(roleLabel)}</span>`
    : ''
  const thumbHtml = thumb.kind === 'image'
    ? `<img src="${escapeHtml(thumb.src)}" alt="镜头 ${padSequence(shot.sequence)} 素材">`
    : `<div class="thumb-placeholder"><b>${escapeHtml(thumb.label)}</b>${escapeHtml(thumb.hint)}</div>`
  const script = shot.scriptText.trim()
  const visual = shot.visualPrompt.trim()
  return `<article class="shot-card">
<header class="shot-head">
<span class="shot-no">镜头 ${padSequence(shot.sequence)}</span>
<span class="badge ${shot.rollType === 'a-roll' ? 'badge-roll-a' : 'badge-roll-b'}">${ROLL_TEXT[shot.rollType] ?? escapeHtml(shot.rollType)}</span>
<span class="badge">${escapeHtml(MEDIA_TEXT[shot.mediaType] ?? shot.mediaType)}</span>
${roleBadge}
<span class="shot-duration">${formatShotDuration(shot.durationSec)}</span>
</header>
<div class="shot-thumb">${thumbHtml}</div>
<div class="shot-body">
<div><span class="field-label">台词</span><div class="shot-script">${script ? escapeHtml(script) : '（本镜头暂无台词）'}</div></div>
<div><span class="field-label">画面描述</span><div class="shot-visual">${visual ? escapeHtml(truncateChars(visual, 300)) : '（未填写画面描述）'}</div></div>
</div>
</article>`
}

function renderShotsPage(project: Project, thumbs: ShotThumb[], columns: number): string {
  return `<section class="page" id="page-shots">
<h2>分镜详情</h2>
<div class="shot-grid cols-${columns}">
${project.shots.map((shot, index) => renderShotCard(shot, thumbs[index])).join('\n')}
</div>
</section>`
}

function renderSourcesPage(project: Project): string {
  const groups = project.shots
    .map((shot) => ({ shot, sources: readShotScience(shot)?.sources ?? [] }))
    .filter((group) => group.sources.length > 0)
  if (!groups.length) return ''
  const items = groups.flatMap(({ shot, sources }) =>
    sources.map((source) =>
      `<li><span class="source-shot">镜头 ${padSequence(shot.sequence)}</span>${escapeHtml(source.title || '（未命名信源）')}${source.url ? ` — ${renderSourceUrl(source.url)}` : ''}</li>`,
    ),
  )
  return `<section class="page" id="page-sources">
<h2>科普信源汇总</h2>
<p class="section-note">以下为各镜头声明的参考信源，供审稿方查证。</p>
<ol class="source-list">
${items.join('\n')}
</ol>
</section>`
}

// ---------------------------------------------------------------------------
// 复盘页(有发布记录时):最近一条发布的关键指标小表 + 诊断 TOP 3
// ---------------------------------------------------------------------------

const RETRO_PLATFORM_TEXT: Record<RetroEntry['platform'], string> = { douyin: '抖音', bilibili: 'B站', wechat: '视频号', xiaohongshu: '小红书', other: '其他平台' }
const RETRO_VERDICT_TEXT: Record<'excellent' | 'pass' | 'below', string> = { excellent: '优秀', pass: '及格', below: '未达标' }
/** 复盘诊断级别 → 徽章文案与配色(good/warn/bad 是 retro-benchmarks 的口径,与体检三级不同) */
const RETRO_BADGES: Record<string, { text: string; className: string }> = {
  bad: { text: '问题', className: 'badge-error' },
  warn: { text: '预警', className: 'badge-warn' },
  good: { text: '亮点', className: 'badge-good' },
}
const RETRO_LEVEL_RANK: Record<string, number> = { bad: 0, warn: 1, good: 2 }
/** 复盘诊断 TOP 条数上限 */
const RETRO_TOP_LIMIT = 3

function formatMetricValue(value: number): string {
  return String(Math.round(value * 10) / 10)
}

function renderRetroPage(project: Project, entries: RetroEntry[]): string {
  const latest = entries[0]
  if (!latest) return ''

  const metricRows: string[] = []
  if (latest.metrics.views !== undefined) metricRows.push(`<tr><td>播放量</td><td>${latest.metrics.views}</td><td>—</td></tr>`)
  for (const benchmark of SCIENCE_BENCHMARKS) {
    const value = resolveMetricValue(latest.metrics, benchmark.metric)
    if (value === null) continue
    const verdict = benchmarkVerdict(benchmark.metric, value)
    metricRows.push(
      `<tr><td>${escapeHtml(benchmark.label)}</td><td>${formatMetricValue(value)}${benchmark.unit}</td><td>${verdict ? RETRO_VERDICT_TEXT[verdict] : '—'}</td></tr>`,
    )
  }

  const diagnosis = safeRun(() => diagnose(latest, project)) ?? []
  const top = [...diagnosis]
    .sort((a, b) => (RETRO_LEVEL_RANK[a.level] ?? 9) - (RETRO_LEVEL_RANK[b.level] ?? 9))
    .slice(0, RETRO_TOP_LIMIT)

  const title = latest.titleUsed.trim()
  const headline = `${RETRO_PLATFORM_TEXT[latest.platform] ?? escapeHtml(latest.platform)} · ${escapeHtml(latest.publishedAt.slice(0, 10))}${title ? ` · 《${escapeHtml(truncateChars(title, 60))}》` : ''}`

  const parts = [
    '<section class="page" id="page-retro">',
    '<h2>发布复盘</h2>',
    `<p class="section-note">最近一次发布：${headline}。对标基准为科普/知识类短视频行业参考值。</p>`,
  ]
  if (metricRows.length) {
    parts.push(
      '<table class="stat-table">',
      '<thead><tr><th>指标</th><th>本次</th><th>对标判定</th></tr></thead>',
      `<tbody>\n${metricRows.join('\n')}\n</tbody>`,
      '</table>',
    )
  } else {
    parts.push('<p class="section-note">该发布记录尚未回填指标数据，回填后重新导出可见对标小表。</p>')
  }
  if (top.length) {
    const items = top
      .map((finding) => {
        const badge = RETRO_BADGES[finding.level] ?? { text: '记录', className: 'badge-info' }
        return `<li><span class="badge ${badge.className}">${badge.text}</span><span><strong>${escapeHtml(finding.title)}</strong><div class="finding-detail">${escapeHtml(truncateChars(finding.detail, 120))}</div></span></li>`
      })
      .join('\n')
    parts.push(`<h3 class="block-title">诊断 TOP ${top.length}</h3>`, `<ol class="finding-list">\n${items}\n</ol>`)
  }
  parts.push('</section>')
  return parts.join('\n')
}

/** AI 生成素材统计：任一素材版本 generator ≠ manual 即视为该镜头含 AI 生成素材 */
function collectAiShots(project: Project): { sequences: number[]; generators: string[] } {
  const sequences: number[] = []
  const generators = new Set<string>()
  for (const shot of project.shots) {
    let hasAi = false
    for (const version of shot.assetVersions) {
      const generator = version.generator.trim()
      if (generator && generator !== 'manual') {
        hasAi = true
        generators.add(generator)
      }
    }
    if (hasAi) sequences.push(shot.sequence)
  }
  return { sequences, generators: [...generators].sort() }
}

/**
 * AI 生成内容披露节（尾页）：镜头级统计 + 《人工智能生成合成内容标识办法》(2025-09-01 施行,
 * 配套强制国标 GB 45438-2025) 的显式标识操作提醒。设计依据 docs/research/2026-07-20-AI伪影与事实核查调研.md §5.3。
 */
function renderAiDisclosureBlock(project: Project): string {
  const { sequences, generators } = collectAiShots(project)
  const parts = ['<h3 class="block-title">AI 生成内容披露</h3>']
  if (sequences.length === 0) {
    parts.push('<p class="disclosure-text">本项目未检出 AI 生成素材，全部素材为人工制作或手动上传。若后续引入 AI 生成素材，请重新导出提案册以更新本节披露。</p>')
  } else {
    const shotList = sequences.map((sequence) => `镜头 ${padSequence(sequence)}`).join('、')
    parts.push(
      `<p class="disclosure-text">本项目 ${project.shots.length} 个镜头中，<strong>${sequences.length} 个镜头含 AI 生成素材</strong>（${shotList}${generators.length ? `；生成器：${generators.map((generator) => escapeHtml(generator)).join('、')}` : ''}）。</p>`,
      '<p class="disclosure-text">合规提醒：依据《人工智能生成合成内容标识办法》（2025-09-01 施行）及强制性国标 GB 45438-2025，成片发布时须在<strong>视频起始画面</strong>添加显式文字标识——同时包含「人工智能」或「AI」与「生成 / 合成」要素，置于画面边或角，文字高度不低于画面最短边的 5%，正常播放速度下持续时间不少于 2 秒；发布到国内平台时还须使用平台声明功能主动标识。</p>',
    )
  }
  return parts.join('\n')
}

function renderTailPage(project: Project, generatedAt: string): string {
  return `<section class="page" id="page-tail">
<h2>数据与交付说明</h2>
<p>本提案册为完全自包含的 HTML 文档：样式与镜头缩略图均已内嵌，无外链资源，可直接用浏览器打开阅读，或通过顶部「打印 / 另存为 PDF」按钮（快捷键 Ctrl+P）输出 PDF 交付。</p>
<p>完整工程数据保存在分镜台数据目录 <code>.storyboard-data/projects/${escapeHtml(project.id)}/</code>：<code>project.json</code> 分镜数据、<code>DESIGN.md</code> 视觉方向、<code>style.json</code> 风格快照、<code>assets/</code> 素材版本、<code>renders/</code> 合成产物。方案通过审核后，可在工作台使用「完整项目包 ZIP」导出移交全部工程文件。</p>
${renderAiDisclosureBlock(project)}
<div class="deck-footer">由 Codex 分镜台生成 · ${generatedAt}</div>
</section>`
}

export async function buildPitchDeckHtml(projectId: string): Promise<{ html: string; fileName: string }> {
  const project = await getProject(projectId)
  // 扩展数据源(封面变体/发布复盘/系列归属)全部容错:读不到就当没有,对应章节整节省略
  const [design, style, coverVariants, retroEntries, attribution] = await Promise.all([
    readDesign(projectId).catch(() => ''),
    readStyleMeta(projectId).catch(() => null),
    listCoverVariants(projectId).catch(() => [] as CoverVariant[]),
    listRetroEntries(projectId).catch(() => [] as RetroEntry[]),
    seriesOfProject(projectId).catch(() => null),
  ])
  const palette = resolvePalette(style)
  const thumbs = await Promise.all(project.shots.map((shot) => resolveShotThumb(projectId, shot)))
  const deckVariants = pickCoverVariants(coverVariants)
  const coverThumbs = await Promise.all(deckVariants.map((variant) => resolveCoverThumb(projectId, variant)))
  const health = runHealthChecks(project, style)
  const now = new Date()
  const generatedAt = `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日`
  // 16:9 等横版每行 2 张，9:16 / 4:5 竖版每行 3 张
  const columns = project.aspectRatio === '9:16' || project.aspectRatio === '4:5' ? 3 : 2
  const coverExtras = [renderPublishedCoverBlock(coverVariants), renderCoverVariantsBlock(deckVariants, coverThumbs)]
    .filter(Boolean)
    .join('\n')
  const pages = [
    renderCoverPage(project, generatedAt, coverExtras),
    renderOverviewPage(project),
    renderSeriesPage(attribution),
    renderStylePage(style, palette, design),
    renderHealthPage(health),
    renderShotsPage(project, thumbs, columns),
    renderSourcesPage(project),
    renderRetroPage(project, retroEntries),
    renderTailPage(project, generatedAt),
  ].filter(Boolean)
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>《${escapeHtml(project.title)}》提案册</title>
<style>
${buildCss(palette, RATIO_CSS[project.aspectRatio] ?? '16 / 9')}
</style>
</head>
<body>
<header class="deck-toolbar">
<div class="deck-toolbar-info"><strong>《${escapeHtml(project.title)}》提案册</strong><span>自包含 HTML · 打印时自动隐藏本工具条</span></div>
<button type="button" onclick="window.print()">打印 / 另存为 PDF</button>
</header>
<main>
${pages.join('\n')}
</main>
</body>
</html>
`
  const fileName = `${project.title.replace(/[^\p{L}\p{N}_-]+/gu, '-') || project.id}-提案册.html`
  return { html, fileName }
}
