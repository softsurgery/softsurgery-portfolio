'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar } from 'lucide-react'
import { Article, Media } from '@/payload-types'
import Link from 'next/link'

interface ArticleCardProps {
  article: Article
  className?: string
}

export const ArticleCard = ({ article, className }: ArticleCardProps) => {
  const coverImage = article.coverImage as Media | undefined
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
    <Link href={`/articles/${article.slug}`}>
      <Card
        className={cn(
          'group overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30 pt-0 h-full',
          className,
        )}
      >
        {coverImage?.url && (
          <div className="relative h-48 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverImage.url}
              alt={coverImage.alt || article.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        )}

        <CardHeader className="pb-2">
          <CardTitle className="line-clamp-2 text-lg">{article.title}</CardTitle>
          {article.publishedAt && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          )}
        </CardHeader>

        <CardContent>
          {article.excerpt && (
            <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">{article.excerpt}</p>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {tags.slice(0, 4).map((t, i) => (
                <Badge key={i} variant="secondary" className="text-xs">
                  {t.tag}
                </Badge>
              ))}
              {tags.length > 4 && (
                <Badge variant="outline" className="text-xs">
                  +{tags.length - 4}
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
