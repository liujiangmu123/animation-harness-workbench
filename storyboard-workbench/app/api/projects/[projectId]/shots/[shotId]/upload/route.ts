import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { saveUploadedAsset } from '@/lib/asset-store'

export const runtime = 'nodejs'

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string; shotId: string }> }) {
  try {
    const { projectId, shotId } = await params
    const file = (await request.formData()).get('file')
    if (!(file instanceof File)) throw new AppError('ASSET_FILE_REQUIRED', '请选择素材文件', 400)
    return NextResponse.json({ data: await saveUploadedAsset(projectId, shotId, file) }, { status: 201 })
  } catch (error) {
    return errorResponse(error)
  }
}
