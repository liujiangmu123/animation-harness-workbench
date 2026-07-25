import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { readDesign, writeDesign } from '@/lib/project-store'

type Context = { params: Promise<{ projectId: string }> }

export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    return NextResponse.json({ data: await readDesign(projectId) })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function PUT(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const { content } = z.object({ content: z.string().max(100_000) }).parse(await request.json())
    await writeDesign(projectId, content)
    return NextResponse.json({ data: { saved: true } })
  } catch (error) {
    return errorResponse(error)
  }
}
