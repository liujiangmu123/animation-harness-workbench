import { NextResponse } from 'next/server'
import { z } from 'zod'
import { AppError, errorResponse } from '@/lib/errors'
import { deleteCharacter, listCharacters, upsertCharacter } from '@/lib/character-store'

type Context = { params: Promise<{ projectId: string }> }

export async function GET(_request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    return NextResponse.json({ data: await listCharacters(projectId) })
  } catch (error) {
    return errorResponse(error)
  }
}

export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    return NextResponse.json({ data: await upsertCharacter(projectId, await request.json()) })
  } catch (error) {
    // store 用 .parse 校验入参:裸 ZodError 会被 errorResponse 映射为 500,这里对齐 covers/retro 的 400 口径
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError('INVALID_CHARACTER_INPUT', '角色数据不合法', 400, false, error.issues))
    }
    return errorResponse(error)
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const characterId = new URL(request.url).searchParams.get('characterId')
    if (!characterId) throw new AppError('INVALID_INPUT', '缺少 characterId 参数', 400)
    await deleteCharacter(projectId, characterId)
    return NextResponse.json({ data: { deleted: true } })
  } catch (error) {
    return errorResponse(error)
  }
}
