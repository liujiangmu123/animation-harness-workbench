import { listProjects } from '@/lib/project-store'
import { ProjectLibrary } from '@/components/projects/ProjectLibrary'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const projects = await listProjects()
  return <ProjectLibrary initialProjects={projects} />
}
