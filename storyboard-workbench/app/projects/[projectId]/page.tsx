import { notFound } from 'next/navigation'
import { StoryboardEditor } from '@/components/storyboard/StoryboardEditor'
import { getProject } from '@/lib/project-store'

export const dynamic = 'force-dynamic'

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params
  try {
    return <StoryboardEditor initialProject={await getProject(projectId)} />
  } catch {
    notFound()
  }
}
