'use client'

import React from 'react'
import { ProfileExperience } from '@/lib/portfolio-data'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'

interface ExperienceEntryProps {
  job: ProfileExperience
  isExpanded: boolean
  onToggle: () => void
}

export const ExperienceEntry = ({ job, isExpanded, onToggle }: ExperienceEntryProps) => {
  const displayedDescription = isExpanded ? job.description : job?.description?.slice(0, 2)

  return (
    <Card className="p-6 hover:border-green-400">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-green-400">{job?.title}</h3>
          <p className="text-lg text-orange-400 font-medium">{job.company}</p>
          <p className="text-sm">{job.location}</p>
        </div>
        <Badge variant="outline" className="border-blue-400 text-blue-400 mt-2 md:mt-0 w-fit">
          {`${format(job.startDate ? new Date(job.startDate) : new Date(), 'MMM yyyy')} - ${
            job.endDate ? format(new Date(job.endDate), 'MMM yyyy') : 'Present'
          }`}
        </Badge>
      </div>
      <ul className="space-y-2 mb-2">
        {displayedDescription?.map((description: { text?: string | null }, i: number) => (
          <li key={i} className="text-sm flex items-start gap-2">
            <span className="text-green-400 mt-1">•</span>
            {description.text}
          </li>
        ))}
      </ul>
      {job?.description && job?.description?.length > 2 ? (
        <Button
          variant="outline"
          size="sm"
          className="hover:bg-green-400 hover:text-foreground w-fit"
          onClick={onToggle}
        >
          {isExpanded ? 'Show Less' : 'Show More'}
        </Button>
      ) : null}
    </Card>
  )
}
