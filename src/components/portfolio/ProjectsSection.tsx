'use client'

import React from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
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
  ShowMoreCard,
  SkillIcon,
} from './PortfolioPrimitives'
import {
  CHIP_PALETTES,
  formatYear,
  getExpandMotionProps,
  getProjectImageUrl,
  getProjectStack,
  useExpandableList,
} from './portfolio-utils'

interface ProjectsSectionProps {
  projects: ProjectDoc[]
  maxProjects?: number | null
  onSelectProject: (project: ProjectDoc) => void
}

export function ProjectsSection({
  projects,
  maxProjects,
  onSelectProject,
}: ProjectsSectionProps) {
  const projectList = useExpandableList(projects, maxProjects)

  return (
    <section id="projects" className="border-b border-border">
      <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <SectionHeader
          index="01"
          eyebrow="Selected Work"
          title="Projects & Platforms"
          description="Production systems, developer tools, and interfaces shipped from architecture to deployment."
        />
      </div>

      {projects.length === 0 ? (
        <EmptyState message="No projects published in the database yet." />
      ) : (
        <div className="grid gap-px bg-border md:grid-cols-2">
          <AnimatePresence initial={false}>
            {projectList.visible.map((project, index) => {
              const imageUrl = getProjectImageUrl(project)
              const stack = getProjectStack(project)
              const year = formatYear(project.startDate)
              const palette = CHIP_PALETTES[index % CHIP_PALETTES.length]
              const featured = index === 0 && Boolean(imageUrl)

              return (
                <motion.article
                  key={project.id}
                  data-gsap="project-card"
                  {...getExpandMotionProps(index, projectList.limit)}
                  className={cn(
                    'project-card group flex flex-col bg-background',
                    featured && 'md:col-span-2 md:grid md:grid-cols-[1.15fr_.85fr]',
                  )}
                >
                  {imageUrl && (
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted md:aspect-auto md:border-b-0 md:border-r">
                      <img
                        data-gsap="project-img"
                        src={imageUrl}
                        alt={project.title}
                        className="h-[112%] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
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
                        {project.status || 'Project'}
                        {year && ` · ${year}`}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-3.5">
                      <ProjectIcon project={project} />
                      <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
                    </div>

                    {project.description && (
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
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
                        onClick={() => onSelectProject(project)}
                        className="h-9 rounded-[3px] border-border px-3.5 text-xs font-medium"
                      >
                        Case study <ArrowUpRight className="ml-1 size-3.5" />
                      </Button>
                      {project.githubUrl && (
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          className="size-9 rounded-[3px]"
                        >
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub`}
                          >
                            <Github className="size-4" />
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          className="size-9 rounded-[3px]"
                        >
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} live URL`}
                          >
                            <ArrowUpRight className="size-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
          <ShowMoreCard
            hasMore={projectList.hasMore}
            expanded={projectList.expanded}
            label="projects"
            onToggle={projectList.toggle}
            variant="project"
          />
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
