import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/errors'
import { runEnvironmentChecks } from '@/lib/runtime-checks'
import { getProviderConfig } from '@/lib/settings-store'

export async function POST(request: Request) {
  try {
    // 请求体仅为兼容旧客户端保留，体检始终执行完整套件
    await request.json().catch(() => ({}))
    const [text, image] = await Promise.all([getProviderConfig('text'), getProviderConfig('image')])
    const data = await runEnvironmentChecks({ text, image })
    return NextResponse.json({ data })
  } catch (error) {
    return errorResponse(error)
  }
}
