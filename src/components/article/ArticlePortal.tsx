import { getPayload } from 'payload'
import config from '@/payload.config'
import { getPortfolioData } from '@/lib/portfolio-data'
import { ArticleGallery } from './ArticleGallery'
import { ArticlesShell } from './ArticlesShell'

interface ArticlePortalProps {
  className?: string
}

export const ArticlePortal = async ({ className }: ArticlePortalProps) => {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [{ docs: articles }, { profile }] = await Promise.all([
    payload.find({
      collection: 'articles',
      where: { status: { equals: 'published' } },
      depth: 1,
      sort: '-publishedAt',
    }),
    getPortfolioData(),
  ])

  return (
    <ArticlesShell profile={profile} className={className} animateKey={articles.length}>
      <ArticleGallery articles={articles} />
    </ArticlesShell>
  )
}
