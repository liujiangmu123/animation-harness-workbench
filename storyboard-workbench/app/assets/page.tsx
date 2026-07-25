import type { Metadata } from 'next'
import { AssetSearchView, type AssetSearchInitialFilters } from '@/components/asset-search/AssetSearchView'

export const metadata: Metadata = {
  title: '素材检索 · Codex 分镜台',
  description: '跨项目检索历史生成素材，按提示词、类型、生成器与验收状态复用',
}

export const dynamic = 'force-dynamic'

const KINDS = ['image', 'video', 'motion'] as const
const REVIEW_STATUSES = ['unreviewed', 'approved', 'rejected'] as const

export default async function AssetsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const first = (key: string): string => {
    const value = params[key]
    return (Array.isArray(value) ? value[0] : value) ?? ''
  }
  const initialFilters: AssetSearchInitialFilters = {
    query: first('query'),
    kind: KINDS.find((kind) => kind === first('kind')) ?? '',
    generator: first('generator'),
    reviewStatus: REVIEW_STATUSES.find((status) => status === first('reviewStatus')) ?? '',
    projectId: first('projectId'),
  }
  return <AssetSearchView initialFilters={initialFilters} />
}
