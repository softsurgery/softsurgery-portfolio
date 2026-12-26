'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import type { Project as ProjectDoc } from '@/payload-types'
import {
  EmptyState,
  ProjectIcon,
  SectionHeader,
  SkillIcon,
} from './PortfolioPrimitives'
import {
  formatYear,
  getProjectImageUrl,
  getProjectStack,
} from './portfolio-utils'

interface ProjectsSectionProps {
  projects: ProjectDoc[]
  maxProjects?: number | null
  onSelectProject?: (project: ProjectDoc) => void
}

const STATUS_LABELS: Record<string, string> = {
  'in-progress': 'In progress',
  completed: 'Live',
  maintained: 'Maintained',
  'on-hold': 'On hold',
  archived: 'Archived',
}

const LIVE_STATUSES = new Set(['completed', 'maintained'])

export function ProjectsSection({
  projects,
}: ProjectsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })
  const [isDragging, setIsDragging] = useState(false)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(projects.length > 3)

  const updateScrollBounds = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    setCanScrollPrev(el.scrollLeft > 4)
    setCanScrollNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4)
  }, [])

  useEffect(() => {
    updateScrollBounds()
    window.addEventListener('resize', updateScrollBounds)
    return () => window.removeEventListener('resize', updateScrollBounds)
  }, [projects.length, updateScrollBounds])

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.querySelector<HTMLElement>('[data-carousel-card]')
    const step = firstCard ? firstCard.offsetWidth + 1 : el.clientWidth * 0.8
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = trackRef.current
    if (!el) return
    dragRef.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.isDown) return
    const el = trackRef.current
    if (!el) return
    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dx) > 5) {
      dragRef.current.moved = true
    }
    el.scrollLeft = dragRef.current.scrollLeft - dx
  }

  const endDrag = () => {
    if (!dragRef.current.isDown) return
    dragRef.current.isDown = false
    setIsDragging(false)
  }

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      dragRef.current.moved = false
    }
  }

  return (
    <section id="projects" className="border-b border-border">
      <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            index="01"
            eyebrow="Selected Work"
            title="Projects & Platforms"
            description="Production systems, developer tools, and interfaces shipped from architecture to deployment."
          />

          {projects.length > 1 && (
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollPrev}
                aria-label="Previous projects"
                className="size-9 rounded-[3px] border-border"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollNext}
                aria-label="Next projects"
                className="size-9 rounded-[3px] border-border"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyState message="No projects published in the database yet." />
      ) : (
        <div data-gsap="project-card" className="overflow-hidden bg-border">
          <div
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects carousel"
            onScroll={updateScrollBounds}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={handleClickCapture}
            onDragStart={(e) => e.preventDefault()}
            className={cn(
              'flex gap-px overflow-x-auto bg-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
              isDragging ? 'cursor-grabbing select-none' : 'cursor-grab',
            )}
          >
            {projects.map((project, index) => {
              const imageUrl = getProjectImageUrl(project)
              const stack = getProjectStack(project)
              const year = formatYear(project.startDate)
              const statusKey = project.status || 'in-progress'
              const statusLabel = STATUS_LABELS[statusKey] || statusKey
              const isLive = LIVE_STATUSES.has(statusKey)
              const detailsHref = `/projects/${project.id}`
              const firstHighlight = (project.highlights || [])
                .map((h) => h.text)
                .find((t): t is string => Boolean(t))

              return (
                <article
                  key={project.id ?? index}
                  data-carousel-card
                  className="project-card group flex w-[85%] shrink-0 flex-col bg-background transition-colors hover:bg-card sm:w-[calc((100%-1px)/2)] lg:w-[calc((100%-2px)/3)]"
                >
                  <Link
                    href={detailsHref}
                    draggable={false}
                    aria-label={`View ${project.title} details`}
                    className="relative block aspect-[1200/630] w-full overflow-hidden border-b border-border bg-muted"
                  >
                    <ImageWithLoader
                      src={imageUrl || '/project-card-placeholder.jpg'}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      containerClassName="size-full"
                      className={cn(
                        'size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]',
                        !imageUrl && 'dark:invert',
                      )}
                    />
                    <span
                      className={cn(
                        'absolute left-0 top-0 px-3 py-1.5 font-sans text-xs font-semibold backdrop-blur',
                        isLive
                          ? 'border-b border-r border-border bg-[#f1efea] text-[#0b0c0e]'
                          : 'border-b border-r border-white/20 bg-black/70 text-[#f1efea]',
                      )}
                    >
                      {isLive ? '●' : '◐'} {statusLabel}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                    <div className="flex items-center gap-3.5">
                      <ProjectIcon
                        project={project}
                        className="size-12 rounded-[10px] md:size-14"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-[18px] font-medium leading-tight tracking-[-0.02em] md:text-[20px]">
                          <Link
                            href={detailsHref}
                            draggable={false}
                            className="transition-colors hover:text-signal"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        {year && (
                          <p className="mt-0.5 truncate font-mono text-[12px] uppercase tracking-wider text-muted-foreground">
                            {year}
                          </p>
                        )}
                      </div>
                    </div>

                    {project.description && (
                      <p className="mt-3 line-clamp-3 text-[14px] leading-[1.45] text-muted-foreground">
                        {project.description}
                      </p>
                    )}

                    {stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech.name}
                            className="inline-flex items-center gap-1.5 border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                          >
                            <SkillIcon
                              icon={tech.icon}
                              darkIcon={tech.darkIcon}
                              alt=""
                              className="size-3.5 shrink-0 object-contain"
                            />
                            {tech.name}
                          </span>
                        ))}
                        {stack.length > 5 && (
                          <span className="inline-flex items-center border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                            +{stack.length - 5}
                          </span>
                        )}
                      </div>
                    )}

                    {firstHighlight && (
                      <div className="mt-4 border-t border-border pt-3">
                        <p className="line-clamp-2 text-[13px] leading-snug text-muted-foreground">
                          {firstHighlight}
                        </p>
                      </div>
                    )}

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                      <Link
                        href={detailsHref}
                        draggable={false}
                        className="whitespace-nowrap border border-foreground px-2.5 py-1.5 font-mono text-[12px] uppercase tracking-wider transition-colors hover:bg-foreground hover:text-background"
                      >
                        [ Case study ↗ ]
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          draggable={false}
                          className="whitespace-nowrap border border-foreground bg-foreground px-2.5 py-1.5 font-mono text-[12px] uppercase tracking-wider text-background transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
                        >
                          [ Live ↗ ]
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          draggable={false}
                          className="whitespace-nowrap border border-border px-2.5 py-1.5 font-mono text-[12px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                        >
                          [ GitHub ↗ ]
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}

export function ProjectDialog({
  project,
  onClose,
}: {
  project: ProjectDoc | null
  onClose: () => void
}) {
  const imageUrl = project ? getProjectImageUrl(project) : undefined
  const stack = project ? getProjectStack(project) : []
  const year = project ? formatYear(project.startDate) : ''
  const highlights = (project?.highlights || [])
    .map((h) => h.text)
    .filter((t): t is string => Boolean(t))

  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-[4px] border-border bg-background p-0 sm:max-w-3xl">
        {project && (
          <>
            <DialogHeader className="border-b border-border p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-signal">
                {[project.status, year].filter(Boolean).join(' · ')}
              </p>
              <div className="mt-1 flex items-center gap-3.5">
                <ProjectIcon project={project} />
                <DialogTitle className="text-2xl font-semibold">{project.title}</DialogTitle>
              </div>
              {project.description && (
                <DialogDescription className="mt-2 max-w-xl leading-relaxed">
                  {project.description}
                </DialogDescription>
              )}
            </DialogHeader>

            {imageUrl && (
              <div className="border-b border-border bg-panel p-4">
                <ImageWithLoader
                  src={imageUrl}
                  alt={project.title}
                  containerClassName="aspect-[16/9] w-full"
                  className="size-full border border-border object-cover object-top"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              {highlights.length > 0 && (
                <div className="mb-6">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Highlights
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {highlights.map((item, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 size-1 shrink-0 bg-signal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {stack.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {stack.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground"
                    >
                      <SkillIcon
                        icon={tech.icon}
                        darkIcon={tech.darkIcon}
                        alt=""
                        className="size-3.5 shrink-0 object-contain"
                      />
                      {tech.name}
                    </span>
                  ))}
                </div>
              )}

              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <Button
                      asChild
                      className="rounded-[3px] bg-foreground px-5 text-xs font-medium uppercase tracking-wider text-background hover:bg-foreground/90"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        <Github className="mr-2 size-4" /> View Source
                      </a>
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-[3px] px-5 text-xs font-medium uppercase tracking-wider"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        Visit Live <ArrowUpRight className="ml-1 size-4" />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
