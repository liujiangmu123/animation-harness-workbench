import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { duplicateProject } from '@/lib/project-store'

export async function POST(_request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  try {
    const { projectId } = await params
    return NextResponse.json({ data: await duplicateProject(projectId) }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
