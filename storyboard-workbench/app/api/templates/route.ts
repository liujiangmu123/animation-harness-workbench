import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { extractTemplateFromProject, listTemplates } from '@/lib/template-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** GET /api/templates：列出全部成片模板（内置 + 用户自建） */
export async function GET() {
  try {
    return NextResponse.json({ data: await listTemplates() })
  } catch (error) {
    return errorResponse(error)
  }
}

/** POST /api/templates：从现有项目抽取模板并存为用户模板（body 见 ExtractTemplateRequestSchema） */
export async function POST(request: Request) {
  try {
    return NextResponse.json({ data: await extractTemplateFromProject(await request.json()) }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
