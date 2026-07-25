import { NextResponse } from 'next/server'
import { z } from 'zod'
import { errorResponse } from '@/lib/errors'
import { createRenderTask } from '@/lib/task-store'

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try { const { projectId } = await params; const { runtime } = z.object({ runtime: z.enum(['remotion','hyperframes']) }).parse(await request.json()); return NextResponse.json({ data: await createRenderTask(projectId, runtime) }, { status: 201 }) } catch (error) { return errorResponse(error) }
}
