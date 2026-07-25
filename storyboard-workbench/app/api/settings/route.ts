import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { getSettings, saveSettings } from '@/lib/settings-store'

export async function GET() {
  try { return NextResponse.json({ data: await getSettings() }) } catch (error) { return errorResponse(error) }
}

export async function PUT(request: Request) {
  try { return NextResponse.json({ data: await saveSettings(await request.json()) }) } catch (error) { return errorResponse(error) }
}
