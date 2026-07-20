import { getPayload } from 'payload'
import config from '@/payload.config'
import { ProjectGallery } from './ProjectGallery'
import { cn } from '@/lib/utils'

interface ProjectPortalProps {
  className?: string
}

export const ProjectPortal = async ({ className }: ProjectPortalProps) => {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const projects = await payload.find({
    collection: 'projects',
    depth: 2,
    sort: '-createdAt',
    where: {
      isHidden: { equals: false },
    },
  })

  console.log({
    docs: projects.docs?.length,
    totalDocs: projects.totalDocs,
    limit: projects.limit,
    page: projects.page,
    totalPages: projects.totalPages,
  })

  return (
    <div className={cn('container mx-auto px-4 py-8', className)}>
      <ProjectGallery projects={projects.docs} />
    </div>
  )
}
