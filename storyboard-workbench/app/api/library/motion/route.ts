import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { addCustomMotionPreset, getMotionConstitution, listMotionPresets } from '@/lib/library-store'

export async function GET() {
  try {
    return NextResponse.json({
      data: {
        constitution: getMotionConstitution(),
        presets: await listMotionPresets(),
      },
    })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request) {
  try {
    const preset = await addCustomMotionPreset(await request.json())
    return NextResponse.json({ data: preset }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
