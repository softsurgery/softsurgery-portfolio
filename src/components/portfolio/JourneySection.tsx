'use client'

import React, { useEffect, useState } from 'react'
import { Award, Briefcase, ChevronDown, GraduationCap } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ProfileEducation, ProfileExperience } from '@/lib/portfolio-data'
import type { Certification } from '@/payload-types'
import {
  AdaptiveIconBox,
  EmptyState,
  SectionHeader,
  ShowMoreCard,
} from './PortfolioPrimitives'
import {
  formatYear,
  getExpandMotionProps,
  resolveIconUrl,
  useExpandableList,
} from './portfolio-utils'

interface JourneySectionProps {
  experiences: ProfileExperience[]
  educations: ProfileEducation[]
  certifications: Certification[]
  maxExperiences?: number | null
  maxCertifications?: number | null
}

export function JourneySection({
  experiences,
  educations,
  certifications,
  maxExperiences,
  maxCertifications,
}: JourneySectionProps) {
  const experienceList = useExpandableList(experiences, maxExperiences)
  const certificationList = useExpandableList(certifications, maxCertifications)
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({})

  const toggleDetails = (key: string) => {
    setExpandedDetails((prev) => ({ ...prev, [key]: !prev[key] }))
    requestAnimationFrame(() => ScrollTrigger.refresh())
    window.setTimeout(() => ScrollTrigger.refresh(), 300)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 350)
    return () => window.clearTimeout(timer)
  }, [experienceList.expanded])

  return (
    <section id="experience" className="border-b border-border">
      <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <SectionHeader
          index="02"
          eyebrow="Journey"
          title="Experience & Academic Background"
          description="Roles, shipped platforms, and continuous learning."
        />
      </div>

      <div>
        {experiences.length === 0 ? (
          <EmptyState message="No experience entries in the database yet." />
        ) : (
          <div className="grid gap-px bg-border">
              <AnimatePresence initial={false}>
                {experienceList.visible.map((exp, index) => {
                  const period = `${formatYear(exp.startDate)} — ${exp.endDate ? formatYear(exp.endDate) : 'Present'}`
                  const meta = [exp.location, exp.presence, exp.type]
                    .filter(Boolean)
                    .join(' · ')
                  const details = (exp.description || [])
                    .map((d) => d.text)
                    .filter((t): t is string => Boolean(t))
                  const expKey = String(exp.id ?? `exp-${index}`)
                  const hasMoreDetails = details.length > 2
                  const isDetailsExpanded = Boolean(expandedDetails[expKey])
                  const visibleDetails =
                    hasMoreDetails && !isDetailsExpanded ? details.slice(0, 2) : details

                  return (
                    <motion.article
                      key={exp.id ?? `exp-${index}`}
                      data-gsap="exp-item"
                      {...getExpandMotionProps(index, experienceList.limit)}
                      className="bg-card p-6 transition-colors duration-300 hover:bg-background sm:p-8"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="bg-[#e6ebff] px-2.5 py-1 font-mono text-[11px] font-medium text-[#193ef9] dark:bg-[#2d4ff9]/20 dark:text-[#8aa2ff]">
                          {period}
                        </span>
                        {meta && (
                          <span className="font-mono text-[11px] uppercase text-muted-foreground">
                            {meta}
                          </span>
                        )}
                      </div>
                      {exp.title && (
                        <div className="mt-4 flex items-start gap-4">
                          <AdaptiveIconBox
                            icon={resolveIconUrl(exp.logo, exp.logoMedia)}
                            darkIcon={resolveIconUrl(exp.darkLogo, exp.darkLogoMedia)}
                            alt={exp.company || exp.title || ''}
                            className="size-11 shrink-0 p-1.5"
                            imgClassName="size-full object-contain"
                            fallback={<Briefcase className="size-5 text-signal" />}
                          />
                          <div className="min-w-0">
                            <h3 className="text-xl font-semibold tracking-tight">{exp.title}</h3>
                            {exp.company && (
                              <p className="mt-1 text-sm font-medium text-signal">{exp.company}</p>
                            )}
                          </div>
                        </div>
                      )}
                      {!exp.title && exp.company && (
                        <p className="mt-4 text-sm font-medium text-signal">{exp.company}</p>
                      )}
                      {details.length > 0 && (
                        <div className="mt-4">
                          <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                            {visibleDetails.map((line, i) => (
                              <li key={i} className="flex gap-2.5">
                                <span className="mt-2 size-1 shrink-0 bg-signal" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                          {hasMoreDetails && (
                            <button
                              type="button"
                              onClick={() => toggleDetails(expKey)}
                              aria-expanded={isDetailsExpanded}
                              className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-signal transition-colors hover:text-foreground"
                            >
                              <span>
                                {isDetailsExpanded
                                  ? 'Show less'
                                  : `Show more (${details.length - 2} more)`}
                              </span>
                              <ChevronDown
                                className={`size-3.5 transition-transform duration-200 ${
                                  isDetailsExpanded ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>
                      )}
                    </motion.article>
                  )
                })}
              </AnimatePresence>
              <ShowMoreCard
                hasMore={experienceList.hasMore}
                expanded={experienceList.expanded}
                label="experiences"
                onToggle={experienceList.toggle}
                variant="experience"
              />
          </div>
        )}
      </div>

      {(educations.length > 0 || certifications.length > 0) && (
        <div
          data-gsap="cred-grid"
          className="grid gap-px border-t border-border bg-border md:grid-cols-2"
        >
          {educations.map((edu, index) => {
            const period = `${formatYear(edu.startDate)} — ${edu.endDate ? formatYear(edu.endDate) : 'Present'}`
            return (
              <div
                key={edu.id ? `edu-${edu.id}` : `edu-${index}`}
                data-gsap="cred-card"
                className="flex items-start gap-4 bg-card p-6 sm:p-8"
              >
                <AdaptiveIconBox
                  icon={resolveIconUrl(edu.logo, edu.logoMedia)}
                  darkIcon={resolveIconUrl(edu.darkLogo, edu.darkLogoMedia)}
                  alt={edu.institution || edu.title || ''}
                  className="size-12 p-1"
                  imgClassName="size-full"
                  fallback={<GraduationCap className="size-6 text-signal" />}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-signal">
                    <span>Education</span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold">{edu.title}</h4>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {[edu.institution, edu.location, period].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>
            )
          })}
          <AnimatePresence initial={false}>
            {certificationList.visible.map((cert, index) => (
              <motion.div
                key={`cert-${cert.id}`}
                data-gsap="cred-card"
                {...getExpandMotionProps(index, certificationList.limit)}
                className="flex items-start gap-4 bg-card p-6 sm:p-8"
              >
                <AdaptiveIconBox
                  icon={resolveIconUrl(cert.logo, cert.logoMedia)}
                  darkIcon={resolveIconUrl(cert.darkLogo, cert.darkLogoMedia)}
                  alt={cert.issuer || cert.title || ''}
                  className="size-12 p-1"
                  imgClassName="size-full"
                  fallback={<Award className="size-6 text-[#a10e64] dark:text-[#ff8ed0]" />}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#a10e64] dark:text-[#ff8ed0]">
                    <span>Certification</span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold">{cert.title}</h4>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {[cert.issuer, formatYear(cert.issued)].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <ShowMoreCard
            hasMore={certificationList.hasMore}
            expanded={certificationList.expanded}
            label="certifications"
            onToggle={certificationList.toggle}
            variant="credential"
          />
        </div>
      )}
    </section>
  )
}
