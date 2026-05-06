'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Article } from '@/payload-types'
import { ArticleCard } from './ArticleCard'
import { FileText } from 'lucide-react'

interface ArticleGalleryProps {
  articles: Article[]
  className?: string
}

export const ArticleGallery = ({ articles, className }: ArticleGalleryProps) => {
  if (articles.length === 0) {
    return (
      <div className={cn('flex flex-col items-center justify-center py-16', className)}>
        <FileText className="h-16 w-16 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">No articles yet</h3>
        <p className="text-sm text-muted-foreground/70">Articles will appear here once published.</p>
      </div>
    )
  }

  return (
    <div className={cn('space-y-8', className)}>
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Articles</h1>
        <p className="mt-2 text-muted-foreground">
          {articles.length} article{articles.length !== 1 ? 's' : ''} published
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  )
}
