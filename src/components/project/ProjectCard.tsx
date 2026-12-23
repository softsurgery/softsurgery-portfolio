'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github, Calendar } from 'lucide-react'
import { Media, Project, Skill } from '@/payload-types'
import { useRouter } from 'next/navigation'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'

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

interface ProjectCardProps {
  project: Project
  className?: string
}

export const ProjectCard = ({ project, className }: ProjectCardProps) => {
  const router = useRouter()
  const coverUrl =
    typeof project.cover === 'object' && project.cover !== null ? project.cover.url : undefined
  const imageUrl = coverUrl || (project.image?.[0] as Media)?.url
  const skills = (project.skills as Skill[]) || []
  const status = project.status || 'in-progress'

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return null
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <Card
      className={cn(
        'group overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30 pt-0 cursor-pointer',
        className,
      )}
      onClick={() => {
        router.push(`/projects/${project.id}`)
      }}
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        <ImageWithLoader
          src={imageUrl || '/project-card-placeholder.jpg'}
          alt={project.title}
          containerClassName="size-full"
          className={cn(
            'h-full w-full object-cover transition-transform duration-300 group-hover:scale-105',
            !imageUrl && 'dark:invert',
          )}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-1 text-lg">{project.title}</CardTitle>
          <Badge className={cn('font-bold text-xs px-2 py-1', statusColors[status])}>
            {statusLabels[status]}
          </Badge>
        </div>

        {/* Date range */}
        {(project.startDate || project.endDate) && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="size-4" />
            <span>
              {formatDate(project.startDate)}
              {project.endDate && ` - ${formatDate(project.endDate)}`}
            </span>
          </div>
        )}
      </CardHeader>

      <CardContent>
        {/* Description */}
        {project.description && (
          <p className="mb-4 line-clamp-4 text-sm text-muted-foreground">{project.description}</p>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {skills.slice(0, 4).map((skill) => (
              <Badge key={skill.id} variant="outline" className="text-xs">
                {skill.name}
              </Badge>
            ))}
            {skills.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{skills.length - 4}
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="gap-2 border-t pt-4">
        {project.githubUrl && (
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-1 h-4 w-4" />
              Code
            </a>
          </Button>
        )}
        {project.liveUrl && (
          <Button variant="default" size="sm" className="flex-1" asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1 h-4 w-4" />
              Live
            </a>
          </Button>
        )}
        {!project.githubUrl && !project.liveUrl && (
          <p className="text-xs text-muted-foreground m-auto">No links available</p>
        )}
      </CardFooter>
    </Card>
  )
}
