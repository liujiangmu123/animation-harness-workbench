import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { deleteCustomMotionPreset } from '@/lib/library-store'

type Context = { params: Promise<{ presetId: string }> }

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const { presetId } = await params
    await deleteCustomMotionPreset(presetId)
    return NextResponse.json({ data: { deleted: true } })
  } catch (error) {
    return errorResponse(error)
  }
}
