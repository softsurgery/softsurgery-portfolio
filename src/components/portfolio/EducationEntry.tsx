import React from 'react'
import { ProfileEducation } from '@/lib/portfolio-data'
import { Skill } from '@/payload-types'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'

interface EducationEntryProps {
  education: ProfileEducation
}

export const EducationEntry = ({ education }: EducationEntryProps) => {
  return (
    <Card className="p-6 hover:border-green-400">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-green-400">{education.title}</h3>
          <p className="text-lg text-orange-400 font-medium">{education.institution}</p>
          <p className="text-sm">{education.location}</p>
        </div>
        <Badge variant="outline" className="border-blue-400 text-blue-400 mt-2 md:mt-0 w-fit">
          {`${format(education.startDate ? new Date(education.startDate) : new Date(), 'MMM yyyy')} - ${
            education.endDate ? format(new Date(education.endDate), 'MMM yyyy') : 'Present'
          }`}
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        {(education.skills as Skill[])?.map((skill: Skill) => (
          <Badge key={skill.slug} variant="outline" className="text-xs">
            {skill.name}
          </Badge>
        ))}
      </div>
    </Card>
  )
}
