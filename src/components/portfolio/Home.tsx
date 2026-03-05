'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '../ui/button'
import { Code, Coffee, Github, Linkedin, Mail, Zap } from 'lucide-react'
import { AvatarGroup } from '@/components/ui/avatar-group'
import { TwitterLogoIcon } from '@radix-ui/react-icons'
import { Certification, Education, Experience, Media, User, UserMeta } from '@/payload-types'
import { ExperienceEntry } from './ExperienceEntry'
import { EducationEntry } from './EducationEntry'
import { CertificationEntry } from './CertificationEntry'
import { ReadyToCollaborate } from './ReadyToCallaborate'
import { KPIEntry } from './KPIEntry'

interface HomeProps {
  className?: string
  userMeta: UserMeta
  pending: boolean
}

export const Home = ({ className, userMeta, pending = true }: HomeProps) => {
  const pictureUrl = React.useMemo(() => (userMeta?.avatar as Media)?.url as string, [userMeta])
  const [displayText, setDisplayText] = React.useState('')
  const [imageLoaded, setImageLoaded] = React.useState(false)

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

  // Effect to handle case where image is already cached or no image exists
  React.useEffect(() => {
    if (!pictureUrl) {
      setImageLoaded(true)
      return
    }

    // Safety timeout to clear loading state no matter what after 5s
    const safetyTimeout = setTimeout(() => {
      setImageLoaded(true)
    }, 5000)

    // Check if image is already cached
    const img = new Image()
    img.src = pictureUrl
    if (img.complete) {
      setImageLoaded(true)
      clearTimeout(safetyTimeout)
    }

    return () => clearTimeout(safetyTimeout)
  }, [pictureUrl])

  if (pending || (pictureUrl && !imageLoaded)) {
    return (
      <div className={cn('flex items-center justify-center h-screen', className)}>
        <p className="text-lg text-muted-foreground">Loading...</p>
        {/* Preload the image invisible to trigger onLoad */}
        {pictureUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={pictureUrl}
            alt="preloading"
            style={{ display: 'none' }}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(true)}
          />
        )}
      </div>
    )
  }

  return (
    <div className={cn('space-y-8', className)}>
      <div className="flex flex-col xl:flex-row items-center text-center gap-8">
        <AvatarGroup
          className="flex justify-center p-4"
          size={250}
          overlap={50}
          avatars={[
            {
              src: (userMeta?.avatar as Media)?.url as string,
              fallback: '?',
              alt: (userMeta?.avatar as Media)?.alt as string,
            },
          ]}
        />
        <div className="flex flex-col gap-2">
          <h1 className="text-md sm:text-2xl font-bold text-primary glow-text">
            {displayText}
            <span className="cursor-blink">|</span>
          </h1>
          {/* identifier */}
          {/* <p
            className="text-sm sm:text-xl"
            dangerouslySetInnerHTML={{ __html: userMeta?.identifier as string }}
          ></p> */}
          {/* description */}
          <p
            className="text-sm sm:text-xl font-bold"
            dangerouslySetInnerHTML={{ __html: userMeta?.description as string }}
          ></p>
          {/* titles */}
          <div>
            {userMeta?.titles?.map((title: { text?: string | null }, index: number) => (
              <span key={index} className="text-sm sm:text-xl text-muted-foreground">
                {title.text} {index < (userMeta?.titles?.length as number) - 1 && ' | '}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 w-full lg:w-fit mx-auto mt-4">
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
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <KPIEntry
          icon={<Code className="text-purple-400" size={24} />}
          title="Projects"
          value={userMeta?.projectsCount?.toString()}
          unit="Completed projects"
          textColor="text-purple-400"
        />
        <KPIEntry
          icon={<Zap className="text-green-400" size={24} />}
          title="Experience"
          value={userMeta?.experienceYearsCount?.toString()}
          unit="Years coding"
          textColor="text-green-400"
        />
        <KPIEntry
          icon={<Coffee className="text-blue-400" size={24} />}
          title="Cups"
          value="∞"
          unit="Cups consumed"
          textColor="text-blue-400"
        />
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
              .map((job: Experience, index: number) => (
                <ExperienceEntry
                  key={index}
                  job={job}
                  isExpanded={expandedJobs.includes(index)}
                  onToggle={() => toggleJob(index)}
                />
              ))}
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
              <EducationEntry key={education.id} education={education} />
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
                <CertificationEntry key={index} cert={cert} />
              ),
            )}
        </div>
      </div>
      <ReadyToCollaborate />
    </div>
  )
}
