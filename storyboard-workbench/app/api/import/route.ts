import { NextResponse } from 'next/server'
import { AppError, errorResponse } from '@/lib/errors'
import { importProjectZip } from '@/lib/export-service'

export async function POST(request: Request) {
  try { const file = (await request.formData()).get('file'); if (!(file instanceof File)) throw new AppError('IMPORT_FILE_REQUIRED', '请选择项目 ZIP', 400); return NextResponse.json({ data: await importProjectZip(Buffer.from(await file.arrayBuffer())) }, { status: 201 }) } catch (error) { return errorResponse(error) }
}
