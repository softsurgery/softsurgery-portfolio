'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { ArrowUpRight, Calendar, FileText } from 'lucide-react'
import { Article, Media } from '@/payload-types'
import Link from 'next/link'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'

interface ArticleCardProps {
  article: Article
  className?: string
}

export const ArticleCard = ({ article, className }: ArticleCardProps) => {
  const coverImage =
    typeof article.coverImage === 'object' && article.coverImage !== null
      ? (article.coverImage as Media)
      : undefined
  const tags = article.tags || []

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return null
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <Link href={`/articles/${article.slug}`} className="block">
      <article
        className={cn(
          'group flex flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:border-signal/60 hover:bg-background md:flex-row',
          className,
        )}
      >
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-border bg-panel md:aspect-auto md:w-72 md:border-b-0 md:border-r lg:w-80">
          {coverImage?.url ? (
            <ImageWithLoader
              src={coverImage.url}
              alt={coverImage.alt || article.title}
              containerClassName="size-full"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full min-h-[180px] w-full items-center justify-center text-muted-foreground/35">
              <FileText className="h-10 w-10" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            {article.publishedAt && (
              <div className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <Calendar className="h-3.5 w-3.5 text-signal" />
                <span>{formatDate(article.publishedAt)}</span>
              </div>
            )}

            <h2 className="flex items-start justify-between gap-3 text-xl font-semibold tracking-tight transition-colors group-hover:text-signal sm:text-2xl">
              <span>{article.title}</span>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
            </h2>

            {article.excerpt && (
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {article.excerpt}
              </p>
            )}
          </div>

          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
              {tags.slice(0, 5).map((t, i) => (
                <Badge key={i} variant="secondary" className="font-mono text-[11px]">
                  {t.tag}
                </Badge>
              ))}
              {tags.length > 5 && (
                <Badge variant="outline" className="font-mono text-[11px]">
                  +{tags.length - 5}
                </Badge>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}
