'use client'

import { Project, Media, Skill } from '@/payload-types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ExternalLink, Github, Calendar, Code2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'

interface ProjectDetailsProps {
  project: Project
}

const statusColors: Record<string, string> = {
  'in-progress': 'bg-blue-500/50 text-foreground border-blue-500',
  maintained: 'bg-green-500/50 text-foreground border-green-500',
  'on-hold': 'bg-yellow-500/50 text-foreground border-yellow-500',
  completed: 'bg-green-500/10 text-green-600 border-green-500',
  archived: 'bg-gray-500/10 text-gray-600 border-gray-200',
}

const statusLabels: Record<string, string> = {
  'in-progress': 'In Progress',
  completed: 'Completed',
  'on-hold': 'On Hold',
  maintained: 'Maintained',
  archived: 'Archived',
}

export const ProjectDetails = ({ project }: ProjectDetailsProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const images = (project.image as Media[]) || []
  const selectedImage = images[selectedImageIndex]
  const skills = (project.skills as Skill[]) || []
  const highlights = (project.highlights as Array<{ text: string }>) || []
  const status = project.status || 'in-progress'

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
    <div className="space-y-8">
      {/* Image Gallery */}
      {images.length > 0 && (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-lg bg-muted h-96 border w-full">
            <ImageWithLoader
              src={selectedImage?.url || '/project-card-placeholder.jpg'}
              alt={project.title}
              containerClassName="size-full"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Image Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((image, idx) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={cn(
                    'relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border-2 transition-colors',
                    selectedImageIndex === idx
                      ? 'border-primary'
                      : 'border-border hover:border-primary/50',
                  )}
                >
                  <ImageWithLoader
                    src={image.url || '/project-card-placeholder.jpg'}
                    alt={`${project.title} thumbnail ${idx + 1}`}
                    containerClassName="size-full"
                    spinnerSize="small"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Title and Status */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-3xl font-bold">{project.title}</h1>
          <Badge className={cn('font-bold text-sm px-3 py-1', statusColors[status])}>
            {statusLabels[status]}
          </Badge>
        </div>

        {/* Date Range */}
        {(startDate || endDate) && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-5 w-5" />
            <span>
              {startDate}
              {endDate && ` - ${endDate}`}
              {!endDate && ' - Present'}
            </span>
          </div>
        )}
      </div>

      {/* Description */}
      {project.description && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {project.description}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Highlights */}
      {highlights.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Code2 className="h-5 w-5" />
            Key Highlights
          </h2>
          <ul className="space-y-2">
            {highlights.map((highlight, idx) => (
              <li key={idx} className="flex gap-3 items-start">
                <span className="text-primary font-bold mt-1">•</span>
                <span className="text-muted-foreground">{highlight.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Technologies & Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill.id} variant="secondary" className="text-sm py-1.5">
                {skill.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      <div className="flex flex-wrap gap-3 pt-4 border-t">
        {project.githubUrl && (
          <Button asChild size="lg" variant="outline">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              View Code
            </a>
          </Button>
        )}
        {project.liveUrl && (
          <Button asChild size="lg">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-5 w-5" />
              Live Demo
            </a>
          </Button>
        )}
      </div>
    </div>
  )
}
