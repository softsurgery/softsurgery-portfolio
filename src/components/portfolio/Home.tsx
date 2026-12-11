'use client'

import React, { useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'
import type { DisplayLimits, ProfileEducation, ProfileExperience } from '@/lib/portfolio-data'
import type {
  Certification,
  Project as ProjectDoc,
  Skill,
  UserProfile,
} from '@/payload-types'
import { ContactSection } from './ContactSection'
import { HeroSection } from './HeroSection'
import { JourneySection } from './JourneySection'
import { PortfolioHeader } from './PortfolioHeader'
import { ProjectDialog, ProjectsSection } from './ProjectsSection'
import { SkillsSection } from './SkillsSection'
import { getContactEmail } from './portfolio-utils'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export interface HomeProps {
  className?: string
  profile?: UserProfile
  projects?: ProjectDoc[]
  experiences?: ProfileExperience[]
  educations?: ProfileEducation[]
  certifications?: Certification[]
  skills?: Skill[]
  limits?: DisplayLimits
  pending?: boolean
}

export function Home({
  className,
  profile,
  projects = [],
  experiences = [],
  educations = [],
  certifications = [],
  skills = [],
  limits,
}: HomeProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectDoc | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const rootRef = useRef<HTMLDivElement>(null)
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null)

  const handle = profile?.identifier || 'Portfolio'
  const displayName = profile?.fullName || handle
  const contactEmail = getContactEmail(profile)
  const githubUrl = profile?.github || undefined
  const linkedinUrl = profile?.linkedin || undefined
  const twitterUrl = profile?.twitter || undefined

  const nameWords = displayName.trim().split(/\s+/)
  const lastWord = nameWords.length > 1 ? (nameWords.pop() ?? null) : null
  const leadingName = nameWords.join(' ')

  const specificSkills = useMemo(
    () => skills.filter((skill) => skill.kind === 'specific'),
    [skills],
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-gsap="scroll-progress"]', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        })

        const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        heroTl
          .from('[data-gsap="hero-badge"]', { y: 16, opacity: 0, duration: 0.6 })
          .from(
            '[data-gsap="hero-line"]',
            { yPercent: 115, opacity: 0, duration: 0.85, stagger: 0.1 },
            '-=0.35',
          )
          .from('[data-gsap="hero-sub"]', { y: 20, opacity: 0, duration: 0.65 }, '-=0.5')
          .from('[data-gsap="hero-bio"]', { y: 20, opacity: 0, duration: 0.65 }, '-=0.5')
          .from('[data-gsap="hero-chip"]', { y: 14, opacity: 0, duration: 0.5, stagger: 0.06 }, '-=0.45')
          .from('[data-gsap="hero-cta"]', { y: 16, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.4')
          .from('[data-gsap="hero-media"]', { opacity: 0, scale: 0.97, duration: 0.85 }, '-=0.75')
          .from(
            '[data-gsap="collage-tile"]',
            {
              scale: 0.82,
              opacity: 0,
              duration: 0.7,
              stagger: { amount: 0.65, from: 'center' },
              ease: 'back.out(1.4)',
            },
            '-=0.7',
          )
          .from('[data-gsap="kpi-card"]', { y: 18, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.45')

        gsap.to('[data-gsap="collage-img"]', {
          scale: 1.07,
          duration: 3.6,
          stagger: { each: 0.4, from: 'random', repeat: -1, yoyo: true },
          ease: 'sine.inOut',
        })

        gsap.utils.toArray<HTMLElement>('[data-gsap="kpi-number"]').forEach((el) => {
          const target = Number(el.dataset.target || '0')
          if (!Number.isFinite(target) || target <= 0) return
          const suffix = el.dataset.suffix || ''
          const pad = Number(el.dataset.pad || '0')
          const counter = { val: 0 }
          gsap.to(counter, {
            val: target,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
            onUpdate: () => {
              const rounded = Math.round(counter.val)
              const formatted = pad > 0 ? String(rounded).padStart(pad, '0') : String(rounded)
              el.textContent = `${formatted}${suffix}`
            },
          })
        })

        const marqueeTrack = document.querySelector<HTMLElement>('[data-gsap="marquee-track"]')
        if (marqueeTrack) {
          marqueeTweenRef.current = gsap.to(marqueeTrack, {
            xPercent: -50,
            duration: 30,
            repeat: -1,
            ease: 'none',
          })
        }

        gsap.utils.toArray<HTMLElement>('[data-gsap="section-head"]').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-gsap="project-card"]').forEach((card, idx) => {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.75,
            delay: (idx % 2) * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-gsap="project-img"]').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })

        const spine = document.querySelector<HTMLElement>('[data-gsap="timeline-spine"]')
        if (spine) {
          gsap.fromTo(
            spine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: '[data-gsap="timeline-list"]',
                start: 'top 76%',
                end: 'bottom 72%',
                scrub: 0.35,
              },
            },
          )
        }

        gsap.utils.toArray<HTMLElement>('[data-gsap="exp-item"]').forEach((item) => {
          gsap.from(item, {
            x: -20,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              once: true,
            },
          })
        })

        const credCards = gsap.utils.toArray<HTMLElement>('[data-gsap="cred-card"]')
        if (credCards.length > 0) {
          gsap.from(credCards, {
            y: 24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-gsap="cred-grid"]',
              start: 'top 86%',
              once: true,
            },
          })
        }

        const skillTiles = gsap.utils.toArray<HTMLElement>('[data-gsap="skill-tile"]')
        if (skillTiles.length > 0) {
          gsap.from(skillTiles, {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: { amount: 0.45, from: 'start' },
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '[data-gsap="skills-grid"]',
              start: 'top 86%',
              once: true,
            },
          })
        }

        gsap.from('[data-gsap="contact-panel"]', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-gsap="contact-panel"]',
            start: 'top 86%',
            once: true,
          },
        })
      })
    },
    { scope: rootRef, dependencies: [projects.length, experiences.length, skills.length] },
  )

  const scrollToSection = (id: string) => {
    setMobileNavOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div
      ref={rootRef}
      className={cn(
        'portfolio relative min-h-screen bg-background text-foreground [overflow-x:clip]',
        className,
      )}
    >
      <div
        data-gsap="scroll-progress"
        className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left scale-x-0 bg-signal"
        aria-hidden="true"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-40 hidden w-[50px] bg-background lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 z-40 hidden w-[50px] bg-background lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-[50px] z-[41] hidden w-px bg-border lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-[50px] z-[41] hidden w-px bg-border lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-[15px] z-[41] w-px bg-border lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-[15px] z-[41] w-px bg-border lg:hidden"
      />

      <PortfolioHeader
        handle={handle}
        displayName={displayName}
        contactEmail={contactEmail}
        mobileNavOpen={mobileNavOpen}
        onMobileNavOpenChange={setMobileNavOpen}
        onScrollToSection={scrollToSection}
      />

      <main className="mx-[15px] lg:mx-[50px]">
        <HeroSection
          profile={profile}
          leadingName={leadingName}
          lastWord={lastWord}
          contactEmail={contactEmail}
          githubUrl={githubUrl}
          linkedinUrl={linkedinUrl}
          twitterUrl={twitterUrl}
          specificSkills={specificSkills}
          marqueeTweenRef={marqueeTweenRef}
          onScrollToSection={scrollToSection}
        />

        <ProjectsSection
          projects={projects}
          maxProjects={limits?.maxProjects}
          onSelectProject={setSelectedProject}
        />

        <JourneySection
          experiences={experiences}
          educations={educations}
          certifications={certifications}
          maxExperiences={limits?.maxExperiences}
          maxCertifications={limits?.maxCertifications}
        />

        <SkillsSection specificSkills={specificSkills} maxSkills={limits?.maxSkills} />

        <ContactSection
          displayName={displayName}
          contactEmail={contactEmail}
          githubUrl={githubUrl}
          linkedinUrl={linkedinUrl}
          twitterUrl={twitterUrl}
        />

        <footer className="flex flex-wrap items-center justify-between gap-4 px-5 py-6 font-mono text-[11px] uppercase tracking-wider text-muted-foreground sm:px-8 lg:px-12">
          <span>
            © {new Date().getFullYear()} {displayName}
          </span>
          {profile?.location && <span>{profile.location}</span>}
        </footer>
      </main>

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
