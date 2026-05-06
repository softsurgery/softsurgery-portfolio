'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Project } from '@/payload-types'
import { ProjectCard } from './ProjectCard'
import { FolderOpen } from 'lucide-react'

interface ProjectGalleryProps {
  projects: Project[]
  className?: string
}

export const ProjectGallery = ({ projects, className }: ProjectGalleryProps) => {
  if (projects.length === 0) {
    return (
      <div className={cn('flex flex-col items-center justify-center py-16', className)}>
        <FolderOpen className="h-16 w-16 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">No projects yet</h3>
        <p className="text-sm text-muted-foreground/70">Projects will appear here once added.</p>
      </div>
    )
  }

  return (
    <div className={cn('space-y-8', className)}>
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h1>
        <p className="mt-2 text-muted-foreground">
          A collection of {projects.length} project{projects.length !== 1 ? 's ' : ' '} I&apos;ve
          worked on
        </p>
      </div>

      {/* Project Grid */}
      <div className="flex flex-col lg:flex-row gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} className="w-full lg:w-1/2 xl:w-1/3" project={project} />
        ))}
      </div>
    </div>
  )
}
