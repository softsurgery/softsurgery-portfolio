'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '../ui/button'
import { ChevronRight, Code, Coffee, Github, Linkedin, Mail, X, Zap } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { AvatarGroup } from '@/components/ui/avatar-group'
import { TwitterLogoIcon } from '@radix-ui/react-icons'
import { Certification, Education, Experience, Media, Skill, User, UserMeta } from '@/payload-types'

interface HomeProps {
  className?: string
  userMeta: UserMeta
}

export const Home = ({ className, userMeta }: HomeProps) => {
  const [displayText, setDisplayText] = React.useState('')

  React.useEffect(() => {
    const progressiveText = userMeta?.progressiveText as string
    let i = 0
    const timer = setInterval(() => {
      if (i < progressiveText?.length) {
        setDisplayText(progressiveText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [])

  const [expandedJobs, setExpandedJobs] = React.useState<number[]>([])

  const toggleJob = (index: number) => {
    setExpandedJobs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    )
  }

  return (
    <div className={cn('space-y-8', className)}>
      <div className="text-center space-y-4">
        <AvatarGroup
          className="flex justify-center p-4"
          size={200}
          overlap={50}
          avatars={[
            {
              src: (userMeta?.avatar as Media)?.url as string,
              fallback: '?',
              alt: (userMeta?.avatar as Media)?.alt as string,
            },
          ]}
        />
        <h1 className="text-md sm:text-2xl font-bold text-primary glow-text">
          {displayText}
          <span className="cursor-blink">|</span>
        </h1>
        {/* identifier */}
        <p
          className="text-sm sm:text-xl"
          dangerouslySetInnerHTML={{ __html: userMeta?.identifier as string }}
        ></p>
        {/* description */}
        <p
          className="text-sm sm:text-xl"
          dangerouslySetInnerHTML={{ __html: userMeta?.description as string }}
        ></p>
        {/* titles */}
        {userMeta?.titles?.map((title: { text?: string | null }, index: number) => (
          <span key={index} className="text-sm sm:text-xl text-muted-foreground">
            {title.text} {index < (userMeta?.titles?.length as number) - 1 && ' | '}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 w-full lg:w-fit mx-auto">
        <Button
          variant="outline"
          size="sm"
          className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-foreground bg-transparent"
          onClick={() => window.open(userMeta.github as string, '_blank')}
        >
          <Github size={16} className="mr-2" />
          GitHub
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-foreground bg-transparent"
          onClick={() => window.open(userMeta.linkedin as string, '_blank')}
        >
          <Linkedin size={16} className="mr-2" />
          LinkedIn
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-cyan-600 text-cyan-400 hover:bg-cyan-400 hover:text-foreground bg-transparent"
          onClick={() => window.open(userMeta.twitter as string, '_blank')}
        >
          <TwitterLogoIcon className="mr-2" /> Twitter
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-red-400 text-red-400 hover:bg-red-400 hover:text-foreground bg-transparent"
          onClick={() => window.open(`mailto:${(userMeta.user as User)?.email}`, '_self')}
        >
          <Mail size={16} className="mr-2" />
          Contact
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="p-6 bg-muted rounded-lg border">
          <div className="flex items-center gap-3 mb-2">
            <Code className="text-purple-400" size={24} />
            <p className="text-lg font-semibold text-purple-400">Projects</p>
          </div>
          <p className="text-3xl font-bold text-purple-400">{userMeta?.projectsCount}+</p>
          <p className="text-sm">Completed projects</p>
        </div>
        <div className="p-6 bg-muted rounded-lg border">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-green-400" size={24} />
            <p className="text-lg font-semibold text-green-400">Experience</p>
          </div>
          <p className="text-3xl font-bold text-green-400 ">{userMeta?.experienceYearsCount}+</p>
          <p className="text-sm">Years coding</p>
        </div>
        <div className="p-6 bg-muted rounded-lg border">
          <div className="flex items-center gap-3 mb-2">
            <Coffee className="text-blue-400" size={24} />
            <p className="text-lg font-semibold text-blue-400">Coffee</p>
          </div>
          <p className="text-3xl font-bold text-blue-400">∞</p>
          <p className="text-sm">Cups consumed</p>
        </div>
      </div>

      {/* Work Experience Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <span className="text-green-400">$</span> ./experience --show
        </h2>
        {/** Track expanded jobs in state */}
        <div className="space-y-6">
          {userMeta?.experiences &&
            userMeta?.experiences.length > 0 &&
            (userMeta?.experiences as Experience[])
              ?.sort(
                (a: Experience, b: Experience) =>
                  new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
              )
              .map((job: Experience, index: number) => {
                const isExpanded = expandedJobs.includes(index)
                const displayedDescription = isExpanded
                  ? job.description
                  : job?.description?.slice(0, 2)
                return (
                  <Card key={index} className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-green-400">{job?.title}</h3>
                        <p className="text-lg text-orange-400 font-medium">{job.company}</p>
                        <p className="text-sm">{job.location}</p>
                      </div>
                      <Badge
                        variant="outline"
                        className="border-blue-400 text-blue-400 mt-2 md:mt-0 w-fit"
                      >
                        {`${format(job.startDate ? new Date(job.startDate) : new Date(), 'MMM yyyy')} - ${
                          job.endDate ? format(new Date(job.endDate), 'MMM yyyy') : 'Present'
                        }`}
                      </Badge>
                    </div>
                    <ul className="space-y-2 mb-2">
                      {displayedDescription?.map(
                        (description: { text?: string | null }, i: number) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <span className="text-green-400 mt-1">•</span>
                            {description.text}
                          </li>
                        ),
                      )}
                    </ul>
                    {job?.description && job?.description?.length > 2 ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="hover:bg-green-400 hover:text-foreground w-fit"
                        onClick={() => toggleJob(index)}
                      >
                        {isExpanded ? 'Show Less' : 'Show More'}
                      </Button>
                    ) : null}
                  </Card>
                )
              })}
        </div>
      </div>

      {/* Education Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <span className="text-green-400">$</span> ./education --list
        </h2>
        <div className="space-y-6">
          {userMeta?.educations &&
            userMeta?.educations.length > 0 &&
            (userMeta?.educations as Education[])?.map((education: Education) => (
              <Card key={education.id} className="p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-green-400">{education.title}</h3>
                    <p className="text-lg text-orange-400 font-medium">{education.institution}</p>
                    <p className="text-sm">{education.location}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-blue-400 text-blue-400 mt-2 md:mt-0 w-fit"
                  >
                    {`${format(education.startDate ? new Date(education.startDate) : new Date(), 'MMM yyyy')} - ${
                      education.endDate
                        ? format(new Date(education.endDate), 'MMM yyyy')
                        : 'Present'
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
            ))}
        </div>
      </div>

      {/* Licenses & Certifications Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-6 flex items-center gap-2">
          <span className="text-green-400">$</span> ./certifications --verify
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userMeta?.certifications &&
            userMeta.certifications.length > 0 &&
            (userMeta?.certifications as Certification[])?.map(
              (cert: Certification, index: number) => (
                <div
                  key={index}
                  className="p-6 hover:border-green-400 transition-colors bg-card border rounded-lg"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-green-400 mb-1">{cert.title}</h3>
                      <p className="text-orange-400 font-medium text-sm">{cert.issuer}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`${
                        cert.active ? 'border-green-400 text-green-400' : 'border-gray-400'
                      } text-xs`}
                    >
                      {cert.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <div className="space-y-1 mt-4">
                    <p className="text-xs">Issued: {cert.issued}</p>
                    <p className="text-xs font-mono">ID: {cert.issuerId}</p>
                  </div>
                </div>
              ),
            )}
        </div>
      </div>
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-orange-400 mb-4">Ready to collaborate?</h2>
        <p className="mb-6">Let&apos;s build something amazing together</p>
        <div className="flex justify-center gap-4">
          <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
            View My Work
            <ChevronRight size={16} className="ml-2" />
          </Button>
          <Button
            variant="outline"
            className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black bg-transparent"
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </div>
  )
}
