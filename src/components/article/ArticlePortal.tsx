import { getPayload } from 'payload'
import config from '@/payload.config'
import { ArticleGallery } from './ArticleGallery'
import { cn } from '@/lib/utils'

interface ArticlePortalProps {
  className?: string
}

export const ArticlePortal = async ({ className }: ArticlePortalProps) => {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const { docs: articles } = await payload.find({
    collection: 'articles',
    where: { status: { equals: 'published' } },
    depth: 1,
    sort: '-publishedAt',
  })

  return (
    <div className={cn('container mx-auto px-4 py-8', className)}>
      <ArticleGallery articles={articles} />
    </div>
  )
}
