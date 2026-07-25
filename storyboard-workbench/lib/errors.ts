import { NextResponse } from 'next/server'

export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public status = 400,
    public retryable = false,
    public details?: unknown,
  ) {
    super(message)
  }
}

export function errorResponse(error: unknown) {
  const appError =
    error instanceof AppError
      ? error
      : new AppError('INTERNAL_ERROR', error instanceof Error ? error.message : '未知错误', 500)
  return NextResponse.json(
    {
      error: {
        code: appError.code,
        message: appError.message,
        details: appError.details,
        retryable: appError.retryable,
      },
    },
    { status: appError.status },
  )
}
