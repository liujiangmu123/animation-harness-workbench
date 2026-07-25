import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AppError, errorResponse } from '@/lib/errors'
import { addCustomStyle } from '@/lib/library-store'
import { getProviderConfig } from '@/lib/settings-store'
import {
  buildExtractionPrompt,
  buildExtractionUserText,
  extractWebsiteEvidence,
  formatWebsiteEvidence,
  hasUsableWebsiteEvidence,
  parseExtractionResult,
} from '@/lib/style-extractor'

/**
 * 从参考图/网站提取风格：
 * - { imageDataUrl } → 单图视觉分析（兼容旧客户端）
 * - { imageDataUrls: [...] } → 多图聚合分析（1-5 张同风格参考图 → 一条更稳的风格）
 * - { url } → 抓取网页 HTML 解析色值/字体证据；可与图片同时给做交叉验证
 * 以上返回 StylePreset 草稿（不入库，前端/CLI 预览）
 * - { preset, confirm: true } → 把用户确认后的草稿存入自定义风格库
 */

// 客户端约定压缩到 ≤2MB dataURL；服务端放宽到 4MB/张兜底，超限直接拒绝
const MAX_DATA_URL_LENGTH = 4 * 1024 * 1024
// 多图聚合上限：视觉模型消息体不宜过大，5 张 ×2MB 客户端压缩后足够
const MAX_IMAGES = 5
const MAX_TOTAL_DATA_URL_LENGTH = 12 * 1024 * 1024
// 网页抓取：只读前 2MB HTML，够拿到 <head> 与内联样式
const MAX_HTML_BYTES = 2 * 1024 * 1024
const FETCH_TIMEOUT_MS = 20_000

const DataUrlSchema = z
  .string()
  .regex(/^data:image\/(png|jpeg|jpg|webp);base64,/, '仅接受 png/jpeg/webp 的 base64 dataURL')

const AnalyzeSchema = z
  .object({
    imageDataUrl: DataUrlSchema.optional(),
    imageDataUrls: z.array(DataUrlSchema).min(1, 'imageDataUrls 至少 1 张').max(MAX_IMAGES, `一次最多聚合 ${MAX_IMAGES} 张参考图`).optional(),
    url: z.string().url('url 必须是合法网址').optional(),
  })
  .refine((value) => value.imageDataUrl || value.imageDataUrls?.length || value.url, {
    message: '请提供 imageDataUrl、imageDataUrls 或 url 至少一项',
  })

const ConfirmSchema = z.object({
  confirm: z.literal(true),
  preset: z.record(z.string(), z.unknown()),
})

/** 剪贴板 BYO-AI 通道：用户把提取指令发给任意外部 AI（GPT/Gemini/Claude 网页版），把回复原文贴回来解析 */
const RawTextSchema = z.object({
  rawText: z.string().min(20, '粘贴的内容太短，看起来不是完整的分析 JSON'),
})

function extractFailure(reason: string) {
  return new AppError('STYLE_EXTRACT_FAILED', `风格提取失败：${reason}`, 502, true)
}

/** 抓取网页 HTML（限量读取），失败时给出可操作的中文提示 */
async function fetchWebsiteHtml(url: string): Promise<string> {
  const parsed = new URL(url)
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new AppError('BAD_REQUEST', '网站提取仅支持 http/https 地址', 400)
  }
  let response: Response
  try {
    response = await fetch(url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: {
        // 部分站点对无 UA 请求返回 403；伪装成常规浏览器提高可达性
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml',
      },
    })
  } catch (error) {
    const reason = error instanceof Error && error.name === 'TimeoutError' ? `抓取超时（${FETCH_TIMEOUT_MS / 1000} 秒）` : '网络请求失败'
    throw new AppError(
      'WEBSITE_FETCH_FAILED',
      `无法抓取该网站（${reason}）。可改为：自己截图后走图片提取（imageDataUrl）。`,
      502,
      true,
    )
  }
  if (!response.ok) {
    throw new AppError(
      'WEBSITE_FETCH_FAILED',
      `网站返回 ${response.status}，无法抓取源码。可改为：自己截图后走图片提取（imageDataUrl）。`,
      502,
      true,
    )
  }
  const raw = await response.text()
  return raw.length > MAX_HTML_BYTES ? raw.slice(0, MAX_HTML_BYTES) : raw
}

interface AnalyzeInput {
  imageDataUrls: string[]
  websiteEvidence?: string
}

async function analyze(input: AnalyzeInput) {
  const provider = await getProviderConfig('text')
  if (!provider.apiKey || !provider.baseUrl || !provider.model) {
    throw new AppError(
      'PROVIDER_NOT_CONFIGURED',
      '文本服务未配置，无法进行视觉分析：请在「设置 → 文本服务」填写 baseUrl、模型与 API Key（模型需支持图片输入），保存后重试。',
      501,
    )
  }
  const endpoint = `${provider.baseUrl.replace(/\/$/, '')}/chat/completions`
  const userText = buildExtractionUserText(input.imageDataUrls.length, {
    hasWebsiteEvidence: Boolean(input.websiteEvidence),
  })
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify({
      model: provider.model,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: buildExtractionPrompt({ imageCount: input.imageDataUrls.length, websiteEvidence: input.websiteEvidence }),
        },
        {
          role: 'user',
          content: [
            { type: 'text', text: userText },
            ...input.imageDataUrls.map((url) => ({ type: 'image_url', image_url: { url } })),
          ],
        },
      ],
    }),
  })
  if (!response.ok) {
    throw extractFailure(`视觉服务返回 ${response.status}: ${(await response.text()).slice(0, 200)}`)
  }
  const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const content = result.choices?.[0]?.message?.content || ''
  if (!content.trim()) throw extractFailure('模型返回了空内容')
  try {
    return parseExtractionResult(content)
  } catch (error) {
    throw new AppError(
      'STYLE_EXTRACT_PARSE_FAILED',
      `模型输出无法组装为风格草稿：${error instanceof Error ? error.message : String(error)}。请换一张更清晰的参考图重试。`,
      422,
      true,
    )
  }
}

/**
 * GET：导出「手动提取指令」——剪贴板 BYO-AI 工作流的第一步。
 * 用户复制该指令 + 参考图发给任意外部 AI，把回复贴回 POST { rawText } 解析为草稿。
 * 指令文本与 API 自动分析用的 system prompt 同源（buildExtractionPrompt），不存在两套 prompt 漂移。
 */
export async function GET() {
  const prompt = [
    buildExtractionPrompt({ imageCount: 1 }),
    '',
    buildExtractionUserText(1),
  ].join('\n')
  return NextResponse.json({ data: { prompt } })
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
    if (!body || typeof body !== 'object') throw new AppError('BAD_REQUEST', '请求体必须是 JSON 对象', 400)

    if (body.confirm === true) {
      const { preset } = ConfirmSchema.parse(body)
      // addCustomStyle 内部会做 schema 校验并重新分配唯一 id，草稿 id 仅用于预览阶段
      const style = await addCustomStyle(preset)
      return NextResponse.json({ data: style }, { status: 201 })
    }

    // 剪贴板通道：外部 AI 的回复原文 → 与 API 自动分析同一解析器 → 草稿（不入库，前端预览后走 confirm）
    if (typeof body.rawText === 'string') {
      const { rawText } = RawTextSchema.parse(body)
      try {
        const preset = parseExtractionResult(rawText)
        return NextResponse.json({ data: preset })
      } catch (error) {
        throw new AppError(
          'STYLE_EXTRACT_PARSE_FAILED',
          `粘贴内容无法组装为风格草稿：${error instanceof Error ? error.message : String(error)}。请确认外部 AI 按指令输出了完整 JSON（可要求它「只输出 JSON」后重试）。`,
          422,
          true,
        )
      }
    }

    const parsed = AnalyzeSchema.parse(body)
    const imageDataUrls = parsed.imageDataUrls ?? (parsed.imageDataUrl ? [parsed.imageDataUrl] : [])
    let total = 0
    for (const dataUrl of imageDataUrls) {
      total += dataUrl.length
      if (dataUrl.length > MAX_DATA_URL_LENGTH) {
        throw new AppError('IMAGE_TOO_LARGE', '图片过大：请压缩到 2MB 以内的 dataURL 后重试', 413)
      }
    }
    if (total > MAX_TOTAL_DATA_URL_LENGTH) {
      throw new AppError('IMAGE_TOO_LARGE', `多图总体积过大：${MAX_IMAGES} 张图的 dataURL 总量请控制在 12MB 以内`, 413)
    }

    // 网站分支：抓 HTML → 解析证据；解析不出可用信号且又没有图片时直接拒绝，避免模型纯脑补
    let websiteEvidence: string | undefined
    if (parsed.url) {
      const evidence = extractWebsiteEvidence(await fetchWebsiteHtml(parsed.url))
      if (hasUsableWebsiteEvidence(evidence)) {
        websiteEvidence = formatWebsiteEvidence(evidence, { url: parsed.url })
      } else if (imageDataUrls.length === 0) {
        throw new AppError(
          'WEBSITE_EVIDENCE_EMPTY',
          '该网页解析不出可用的颜色/字体信号（可能是纯 JS 渲染的站点）。请自己截图后走图片提取，或补充参考图。',
          422,
        )
      }
    }

    const preset = await analyze({ imageDataUrls, websiteEvidence })
    return NextResponse.json({ data: preset })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError('BAD_REQUEST', error.issues[0]?.message || '请求参数不合法', 400))
    }
    if (error instanceof Error && error.name === 'TimeoutError') {
      return errorResponse(extractFailure('视觉服务响应超时（120 秒），请稍后重试'))
    }
    return errorResponse(error)
  }
}
