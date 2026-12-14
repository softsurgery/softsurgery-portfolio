import { getPayload } from 'payload'
import config from '@/payload.config'
import { getPortfolioData } from '@/lib/portfolio-data'
import { Media } from '@/payload-types'
import { Badge } from '@/components/ui/badge'
import { Calendar, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { DefaultNodeTypes, SerializedBlockNode } from '@payloadcms/richtext-lexical'
import { ArticlesShell } from './ArticlesShell'
import { CodeBlockView } from './CodeBlockView'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'

interface CodeBlockFields {
  code?: string
  language?: string
}

function detectCodeLanguage(code: string): string {
  const trimmed = code.trim()
  if (/^<\?php|<\?=/.test(trimmed) || trimmed.includes('<?php')) return 'php'
  if (/(export\s+(default\s+)?(async\s+)?function|return\s+<[A-Za-z]|interface\s+\w+)/.test(trimmed)) {
    return 'tsx'
  }
  if (/(const|let|var|import|export)\s+/.test(trimmed)) return 'typescript'
  if (/^(pnpm|npm|yarn|npx|curl|git|docker)\s+/m.test(trimmed)) return 'bash'
  if (/^(SELECT|INSERT|UPDATE|DELETE|CREATE)\s+/i.test(trimmed)) return 'sql'
  if (/^\s*[\[{][\s\S]*[\]}]\s*$/.test(trimmed)) return 'json'
  return 'plaintext'
}

function extractMultiLineCodeParagraph(node: { children?: Array<{ type?: string; text?: string; format?: number }> }): {
  code: string
  language: string
} | null {
  const children = node.children
  if (!Array.isArray(children) || children.length === 0) return null

  const hasLinebreak = children.some((c) => c.type === 'linebreak')
  if (!hasLinebreak) return null

  const hasCodeFormat = children.some((c) => typeof c.format === 'number' && (c.format & 16) !== 0)
  const rawText = children
    .map((c) => (c.type === 'linebreak' ? '\n' : c.text || ''))
    .join('')

  const looksLikeFenceOrPhp =
    rawText.includes('```') || rawText.trimStart().startsWith('<?php')

  if (!hasCodeFormat && !looksLikeFenceOrPhp) return null

  let explicitLang = ''
  const cleaned = rawText
    .replace(/^```([a-zA-Z0-9_-]+)?\s*\n?/, (_m, lang) => {
      if (lang) explicitLang = lang.toLowerCase()
      return ''
    })
    .replace(/```/g, '')
    .trim()

  if (!cleaned) return null

  return {
    code: cleaned,
    language: explicitLang || detectCodeLanguage(cleaned),
  }
}

const jsxConverters: JSXConvertersFunction<
  DefaultNodeTypes | SerializedBlockNode<CodeBlockFields>
> = ({ defaultConverters }) => ({
  ...defaultConverters,
  paragraph: (args) => {
    const codeBlock = extractMultiLineCodeParagraph(
      args.node as unknown as { children?: Array<{ type?: string; text?: string; format?: number }> },
    )
    if (codeBlock) {
      return <CodeBlockView code={codeBlock.code} language={codeBlock.language} />
    }
    const defaultParagraph = defaultConverters.paragraph
    if (typeof defaultParagraph === 'function') {
      return defaultParagraph(args)
    }
    return null
  },
  blocks: {
    Code: ({ node }: { node: SerializedBlockNode<CodeBlockFields> }) => (
      <CodeBlockView
        code={node.fields.code || ''}
        language={node.fields.language || 'plaintext'}
      />
    ),
  },
})

interface ArticleViewProps {
  slug: string
  className?: string
}

export const ArticleView = async ({ slug, className }: ArticleViewProps) => {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [{ docs }, { profile }] = await Promise.all([
    payload.find({
      collection: 'articles',
      where: {
        slug: { equals: slug },
        status: { equals: 'published' },
      },
      depth: 1,
      limit: 1,
    }),
    getPortfolioData(),
  ])

  const article = docs[0]

  if (!article) {
    return (
      <ArticlesShell profile={profile} className={className} animateKey={slug}>
        <div className="flex flex-col items-center justify-center py-24">
          <h2 className="text-2xl font-bold text-muted-foreground">Article not found</h2>
          <Link href="/articles" className="mt-4 flex items-center gap-1 text-signal hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to articles
          </Link>
        </div>
      </ArticlesShell>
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
    <ArticlesShell profile={profile} className={className} animateKey={article.slug}>
      <article className="w-full">
        <header
          data-gsap="articles-head"
          className="relative overflow-hidden border-b border-border bg-panel"
        >
          {coverImage?.url && (
            <>
              <ImageWithLoader
                src={coverImage.url}
                alt={coverImage.alt || article.title}
                containerClassName="pointer-events-none absolute inset-0"
                className="h-full w-full object-cover opacity-35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/45 to-background/90"
              />
            </>
          )}

          <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            {article.publishedAt && (
              <div className="mb-3 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <Calendar className="h-3.5 w-3.5 text-signal" />
                <span>{formatDate(article.publishedAt)}</span>
              </div>
            )}

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {article.excerpt}
              </p>
            )}

            {tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {tags.map((t, i) => (
                  <Badge key={i} variant="secondary" className="font-mono text-[11px]">
                    {t.tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div
            data-gsap="article-body"
            className="prose prose-neutral dark:prose-invert max-w-none prose-headings:tracking-tight prose-a:text-signal prose-pre:border prose-pre:border-border prose-pre:bg-[#0d1117]"
          >
            <RichText data={article.content} converters={jsxConverters} />
          </div>
        </div>
      </article>
    </ArticlesShell>
  )
}
