'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Pause, Play } from 'lucide-react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { Button } from '@/components/ui/button'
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
  CHIP_PALETTES,
  formatYear,
  getProjectImageUrl,
  getProjectStack,
} from './portfolio-utils'

interface ProjectsSectionProps {
  projects: ProjectDoc[]
  maxProjects?: number | null
  onSelectProject: (project: ProjectDoc) => void
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 56 : -56,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -56 : 56,
    opacity: 0,
  }),
}

const AUTOPLAY_INTERVAL_MS = 6000

export function ProjectsSection({
  projects,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const total = projects.length
  const safeIndex = total > 0 ? activeIndex % total : 0

  const goTo = useCallback(
    (nextIndex: number, nextDirection?: number) => {
      if (total <= 1) return
      const normalized = ((nextIndex % total) + total) % total
      setDirection(nextDirection ?? (nextIndex >= safeIndex ? 1 : -1))
      setActiveIndex(normalized)
    },
    [safeIndex, total],
  )

  const goNext = useCallback(() => goTo(safeIndex + 1, 1), [goTo, safeIndex])
  const goPrev = useCallback(() => goTo(safeIndex - 1, -1), [goTo, safeIndex])

  useEffect(() => {
    if (total <= 1 || isPaused || isHovered) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const timer = window.setInterval(goNext, AUTOPLAY_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [goNext, isHovered, isPaused, total])

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (total <= 1) return
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext()
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev()
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    }
  }

  const currentProject = projects[safeIndex]

  return (
    <section id="projects" className="border-b border-border">
      <div className="flex flex-col gap-6 border-b border-border px-5 py-12 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-16">
        <SectionHeader
          index="01"
          eyebrow="Selected Work"
          title="Projects & Platforms"
          description="Production systems, developer tools, and interfaces shipped from architecture to deployment."
        />

        {total > 1 && (
          <div className="flex items-center gap-2 self-start lg:self-end">
            <span className="mr-2 font-mono text-xs tabular-nums text-muted-foreground">
              {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume project autoplay' : 'Pause project autoplay'}
              className="size-9 rounded-[3px] border-border"
            >
              {isPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goPrev}
              aria-label="Previous project"
              className="size-9 rounded-[3px] border-border"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goNext}
              aria-label="Next project"
              className="size-9 rounded-[3px] border-border"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </div>

      {total === 0 ? (
        <EmptyState message="No projects published in the database yet." />
      ) : (
        <div
          data-gsap="project-card"
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative overflow-hidden bg-background focus:outline-none"
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            {currentProject && (() => {
              const imageUrl = getProjectImageUrl(currentProject)
              const stack = getProjectStack(currentProject)
              const year = formatYear(currentProject.startDate)
              const palette = CHIP_PALETTES[safeIndex % CHIP_PALETTES.length]

              return (
                <motion.article
                  key={currentProject.id ?? safeIndex}
                  custom={direction}
                  variants={SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  drag={total > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  className={cn(
                    'project-card group flex flex-col bg-background',
                    imageUrl && 'md:grid md:min-h-[440px] md:grid-cols-[1.15fr_.85fr]',
                    total > 1 && 'cursor-grab active:cursor-grabbing',
                  )}
                >
                  {imageUrl && (
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted md:aspect-auto md:border-b-0 md:border-r">
                      <img
                        src={imageUrl}
                        alt={currentProject.title}
                        draggable={false}
                        className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="bg-image-shade absolute inset-0" />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-10">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'inline-flex items-center rounded-[3px] border px-2.5 py-0.5 font-mono text-[11px] uppercase',
                          palette.bg,
                          palette.border,
                          palette.text,
                        )}
                      >
                        {currentProject.status || 'Project'}
                        {year && ` · ${year}`}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(safeIndex + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-3.5">
                      <ProjectIcon project={currentProject} />
                      <h3 className="text-2xl font-semibold tracking-tight">
                        {currentProject.title}
                      </h3>
                    </div>

                    {currentProject.description && (
                      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                        {currentProject.description}
                      </p>
                    )}

                    {stack.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {stack.map((tech) => (
                          <span
                            key={tech.name}
                            className="inline-flex items-center gap-1.5 border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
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

                    <div className="mt-auto flex items-center gap-2 pt-8">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onSelectProject(currentProject)}
                        className="h-9 rounded-[3px] border-border px-3.5 text-xs font-medium"
                      >
                        Case study <ArrowUpRight className="ml-1 size-3.5" />
                      </Button>
                      {currentProject.githubUrl && (
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          className="size-9 rounded-[3px]"
                        >
                          <a
                            href={currentProject.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${currentProject.title} GitHub`}
                          >
                            <Github className="size-4" />
                          </a>
                        </Button>
                      )}
                      {currentProject.liveUrl && (
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          className="size-9 rounded-[3px]"
                        >
                          <a
                            href={currentProject.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${currentProject.title} live URL`}
                          >
                            <ArrowUpRight className="size-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.article>
              )
            })()}
          </AnimatePresence>

          {total > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-card/50 px-5 py-3.5 sm:px-8 lg:px-12">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select project">
                {projects.map((project, index) => {
                  const isActive = index === safeIndex
                  return (
                    <button
                      key={project.id ?? index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show project ${index + 1}: ${project.title}`}
                      onClick={() => goTo(index)}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-300',
                        isActive
                          ? 'w-8 bg-signal'
                          : 'w-2.5 bg-border hover:bg-muted-foreground/50',
                      )}
                    />
                  )
                })}
              </div>

              <span className="truncate font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {currentProject?.title}
              </span>
            </div>
          )}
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
                <img
                  src={imageUrl}
                  alt={project.title}
                  className="aspect-[16/9] w-full border border-border object-cover object-top"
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
