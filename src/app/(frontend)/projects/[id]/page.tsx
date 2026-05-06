import { ProjectDetails } from '@/components/project/ProjectDetails'
import { getPayload } from 'payload'
import config from '@/payload.config'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const payloadConfig = await config

  const payload = await getPayload({ config: payloadConfig })

  const project = await payload.findByID({
    collection: 'projects',
    id,
  })

  return <ProjectDetails project={project} />
}
