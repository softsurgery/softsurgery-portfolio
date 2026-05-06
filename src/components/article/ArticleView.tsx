import { getPayload } from 'payload'
import config from '@/payload.config'
import { cn } from '@/lib/utils'
import { Media } from '@/payload-types'
import { Badge } from '@/components/ui/badge'
import { Calendar, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { RichText } from '@payloadcms/richtext-lexical/react'

interface ArticleViewProps {
  slug: string
  className?: string
}

export const ArticleView = async ({ slug, className }: ArticleViewProps) => {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const { docs } = await payload.find({
    collection: 'articles',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    depth: 1,
    limit: 1,
  })

  const article = docs[0]

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <h2 className="text-2xl font-bold text-muted-foreground">Article not found</h2>
        <Link href="/articles" className="mt-4 text-primary hover:underline flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" /> Back to articles
        </Link>
      </div>
    )
  }

  const coverImage = article.coverImage as Media | undefined
  const tags = article.tags || []

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return null
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <article className={cn('container mx-auto max-w-3xl px-4 py-8', className)}>
      <Link href="/articles" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to articles
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{article.title}</h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
          {article.publishedAt && (
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          )}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((t, i) => (
              <Badge key={i} variant="secondary">
                {t.tag}
              </Badge>
            ))}
          </div>
        )}

        {coverImage?.url && (
          <div className="relative rounded-lg overflow-hidden mb-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverImage.url}
              alt={coverImage.alt || article.title}
              className="w-full h-auto object-cover max-h-96"
            />
          </div>
        )}
      </header>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <RichText data={article.content} />
      </div>
    </article>
  )
}
