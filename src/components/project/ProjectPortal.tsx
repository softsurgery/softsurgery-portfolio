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

  const { docs: projects } = await payload.find({
    collection: 'projects',
    depth: 2, // Include related fields like skills and media
    sort: '-createdAt',
    where: {
      isHidden: { equals: false },
    },
  })

  return (
    <div className={cn('container mx-auto px-4 py-8', className)}>
      <ProjectGallery projects={projects} />
    </div>
  )
}
