import path from 'node:path'
import { AppError } from '@/lib/errors'

const ID_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]{2,80}$/

export function safeId(value: string): string {
  if (!ID_PATTERN.test(value)) throw new AppError('INVALID_ID', '无效的资源标识', 400)
  return value
}

export function resolveInside(root: string, ...segments: string[]): string {
  const resolvedRoot = path.resolve(root)
  const resolved = path.resolve(resolvedRoot, ...segments)
  const relative = path.relative(resolvedRoot, resolved)
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new AppError('PATH_OUTSIDE_PROJECT', '路径超出项目目录', 400)
  }
  return resolved
}

export function safeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'asset'
}
