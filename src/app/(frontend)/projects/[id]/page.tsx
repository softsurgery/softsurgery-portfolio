import { notFound } from 'next/navigation'
import { ProjectDetails } from '@/components/project/ProjectDetails'
import { getPortfolioData } from '@/lib/portfolio-data'
import { getPayload } from 'payload'
import config from '@/payload.config'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [project, { profile }] = await Promise.all([
    payload
      .findByID({
        collection: 'projects',
        id,
        depth: 2,
      })
      .catch(() => null),
    getPortfolioData(),
  ])

  if (!project || project.isHidden) {
    notFound()
  }

  return <ProjectDetails project={project} profile={profile} />
}
