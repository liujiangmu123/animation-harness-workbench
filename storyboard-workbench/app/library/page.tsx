import type { Metadata } from 'next'
import { LibraryCenter } from '@/components/library/LibraryCenter'

export const metadata: Metadata = {
  title: '资产库 · Codex 分镜台',
  description: '视觉风格与运动语言的共享资产库',
}

export default function LibraryPage() {
  return <LibraryCenter />
}
