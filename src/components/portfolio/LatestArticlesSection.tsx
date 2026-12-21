'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Calendar, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'
import { cn } from '@/lib/utils'
import type { Article, Media } from '@/payload-types'
import { SectionHeader } from './PortfolioPrimitives'
import { CHIP_PALETTES } from './portfolio-utils'

interface LatestArticlesSectionProps {
  articles: Article[]
  pinnedArticles?: Article[]
}

function formatPublishedDate(dateStr?: string | null): string | null {
  if (!dateStr) return null
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function LatestArticlesSection({
  articles,
  pinnedArticles = [],
}: LatestArticlesSectionProps) {
  const displayedArticles = pinnedArticles.length > 0 ? pinnedArticles : articles.slice(0, 3)

  if (displayedArticles.length === 0) return null

  return (
    <section id="articles" className="border-b border-border">
      <div className="flex flex-col justify-between gap-6 border-b border-border px-5 py-12 sm:flex-row sm:items-end sm:px-8 lg:px-12 lg:py-16">
        <SectionHeader
          index="04"
          eyebrow="Writing"
          title="Pinned Articles"
          description="Featured essays and engineering notes."
        />
        <Button
          asChild
          variant="outline"
          size="sm"
          className="w-fit shrink-0 rounded-[3px] border-border bg-card font-mono text-xs uppercase tracking-wider hover:border-signal hover:text-signal"
        >
          <Link href="/articles">
            All articles <ArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
        {displayedArticles.map((article) => {
          const coverImage =
            typeof article.coverImage === 'object' && article.coverImage !== null
              ? (article.coverImage as Media)
              : undefined
          const tags = article.tags || []
          const formattedDate = formatPublishedDate(article.publishedAt)

          return (
            <article
              key={article.id}
              data-gsap="article-card"
              className="group flex flex-col bg-card transition-colors hover:bg-background"
            >
              <Link href={`/articles/${article.slug}`} className="flex h-full flex-col">
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-panel">
                  {coverImage?.url ? (
                    <ImageWithLoader
                      src={coverImage.url}
                      alt={coverImage.alt || article.title}
                      containerClassName="size-full"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground/35">
                      <FileText className="size-10" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    {formattedDate && (
                      <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        <Calendar className="size-3 text-signal" />
                        <span>{formattedDate}</span>
                      </div>
                    )}

                    <h3 className="flex items-start justify-between gap-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-signal">
                      <span className="line-clamp-2">{article.title}</span>
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
                    </h3>

                    {article.excerpt && (
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {article.excerpt}
                      </p>
                    )}
                  </div>

                  {tags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                      {tags.slice(0, 3).map((t, idx) => {
                        const palette = CHIP_PALETTES[idx % CHIP_PALETTES.length]
                        return (
                          <span
                            key={t.id || idx}
                            className={cn(
                              'border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                              palette.bg,
                              palette.border,
                              palette.text,
                            )}
                          >
                            {t.tag}
                          </span>
                        )
                      })}
                    </div>
                  )}
                </div>
              </Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}
