'use client'

import { Calendar, ExternalLink, Github } from 'lucide-react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { ArticlesShell } from '@/components/article/ArticlesShell'
import { ProjectIcon, SkillIcon } from '@/components/portfolio/PortfolioPrimitives'
import { getProjectImageUrl, getProjectStack } from '@/components/portfolio/portfolio-utils'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Project, User } from '@/payload-types'

interface ProjectDetailsProps {
  project: Project
  profile?: User | null
}

const STATUS_LABELS: Record<string, string> = {
  'in-progress': 'In progress',
  completed: 'Live',
  maintained: 'Maintained',
  'on-hold': 'On hold',
  archived: 'Archived',
}

const LIVE_STATUSES = new Set(['completed', 'maintained'])

export const ProjectDetails = ({ project, profile }: ProjectDetailsProps) => {
  const coverUrl = getProjectImageUrl(project)

  const stack = getProjectStack(project)
  const highlights = (project.highlights || [])
    .map((h) => h.text)
    .filter((t): t is string => Boolean(t))

  const statusKey = project.status || 'in-progress'
  const statusLabel = STATUS_LABELS[statusKey] || statusKey
  const isLive = LIVE_STATUSES.has(statusKey)

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return null
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })
  }

  const startDate = formatDate(project.startDate)
  const endDate = formatDate(project.endDate)

  return (
    <ArticlesShell profile={profile} animateKey={project.id}>
      <article className="w-full">
        <header
          data-gsap="articles-head"
          className="border-b border-border bg-panel"
        >
          <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {startDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-signal" />
                  {startDate} — {endDate || 'Present'}
                </span>
              )}
              <span
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-[11px]',
                  isLive
                    ? 'bg-foreground text-background'
                    : 'border border-border bg-card text-foreground',
                )}
              >
                {isLive ? '●' : '◐'} {statusLabel}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <ProjectIcon
                project={project}
                className="size-14 rounded-[10px] md:size-16"
              />
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>
            </div>

            {project.description && (
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {project.description}
              </p>
            )}

            {stack.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <Badge
                    key={tech.name}
                    variant="secondary"
                    className="inline-flex items-center gap-1.5 border border-border bg-card font-mono text-[11px] text-foreground"
                  >
                    <SkillIcon
                      icon={tech.icon}
                      darkIcon={tech.darkIcon}
                      alt=""
                      className="size-3.5 shrink-0 object-contain"
                    />
                    {tech.name}
                  </Badge>
                ))}
              </div>
            )}

            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-7 flex flex-wrap gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-background transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
                  >
                    [ Live demo <ExternalLink className="h-3.5 w-3.5" /> ]
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-foreground bg-background px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    [ View source <Github className="h-3.5 w-3.5" /> ]
                  </a>
                )}
              </div>
            )}

          </div>

          {coverUrl && (
            <div className="w-full overflow-hidden border-t border-border bg-muted">
              <ImageWithLoader
                src={coverUrl}
                alt={project.title}
                containerClassName="aspect-[1200/630] w-full"
                className="size-full object-cover object-top"
              />
            </div>
          )}
        </header>

        {highlights.length > 0 && (
          <section className="border-b border-border">
            <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
              <h2 className="font-mono text-xs uppercase tracking-wider text-signal">
                // Key Highlights
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2 size-1.5 shrink-0 bg-signal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {project.content && (
          <div
            data-gsap="article-body"
            className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14"
          >
            <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:tracking-tight prose-a:text-signal prose-pre:border prose-pre:border-border prose-pre:bg-[#0d1117]">
              <RichText data={project.content} />
            </div>
          </div>
        )}
      </article>
    </ArticlesShell>
  )
}
