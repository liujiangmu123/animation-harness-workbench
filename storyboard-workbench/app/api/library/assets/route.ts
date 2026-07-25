import { NextResponse } from 'next/server'
import { z } from 'zod'
import { searchAssets } from '@/lib/asset-search'
import { errorResponse } from '@/lib/errors'

const QuerySchema = z.object({
  query: z.string().trim().max(200).optional(),
  kind: z.enum(['image', 'video', 'motion']).optional(),
  generator: z.string().trim().max(100).optional(),
  reviewStatus: z.enum(['unreviewed', 'approved', 'rejected']).optional(),
  projectId: z.string().trim().max(120).optional(),
  limit: z.coerce.number().int().min(1).max(200).optional(),
  offset: z.coerce.number().int().min(0).optional(),
})

export async function GET(request: Request) {
  try {
    const searchParams = new URL(request.url).searchParams
    const raw: Record<string, string> = {}
    for (const key of ['query', 'kind', 'generator', 'reviewStatus', 'projectId', 'limit', 'offset']) {
      const value = searchParams.get(key)
      if (value !== null && value !== '') raw[key] = value
    }
    return NextResponse.json({ data: await searchAssets(QuerySchema.parse(raw)) })
  } catch (error) {
    return errorResponse(error)
  }
}
