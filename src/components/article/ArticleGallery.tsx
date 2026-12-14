'use client'

import React, { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { Article } from '@/payload-types'
import { ArticleCard } from './ArticleCard'
import { FileText, Search, X } from 'lucide-react'

interface ArticleGalleryProps {
  articles: Article[]
  className?: string
}

export const ArticleGallery = ({ articles, className }: ArticleGalleryProps) => {
  const [query, setQuery] = useState('')

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return articles

    return articles.filter((article) => {
      const titleMatch = article.title?.toLowerCase().includes(q)
      const excerptMatch = article.excerpt?.toLowerCase().includes(q)
      const tagMatch = article.tags?.some((t) => t.tag?.toLowerCase().includes(q))
      return Boolean(titleMatch || excerptMatch || tagMatch)
    })
  }, [articles, query])

  if (articles.length === 0) {
    return (
      <div className={cn('flex flex-col items-center justify-center py-16', className)}>
        <FileText className="mb-4 h-16 w-16 text-muted-foreground/50" />
        <h3 className="text-lg font-medium text-muted-foreground">No articles yet</h3>
        <p className="text-sm text-muted-foreground/70">Articles will appear here once published.</p>
      </div>
    )
  }

  return (
    <div className={cn(className)}>
      <div
        data-gsap="articles-head"
        className="flex flex-col justify-between gap-6 border-b border-border px-5 py-12 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:py-16"
      >
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
            <span>01</span>
            <span>/</span>
            <span>Writing</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">Articles</h1>
          <p className="mt-3 text-base text-muted-foreground">
            {query.trim()
              ? `${filteredArticles.length} of ${articles.length} article${articles.length !== 1 ? 's' : ''}`
              : `${articles.length} article${articles.length !== 1 ? 's' : ''} published`}
          </p>
        </div>

        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, topic, or tag..."
            aria-label="Search articles"
            className="h-10 w-full rounded-[3px] border border-border bg-card pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-signal focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <Search className="mb-3 h-10 w-10 text-muted-foreground/40" />
          <h3 className="text-lg font-medium text-foreground">No matching articles</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            No articles matched &ldquo;{query.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 font-mono text-xs uppercase tracking-wider text-signal hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-6 px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          {filteredArticles.map((article) => (
            <div key={article.id} data-gsap="article-card">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
