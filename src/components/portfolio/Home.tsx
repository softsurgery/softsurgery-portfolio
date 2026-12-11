'use client'

import React, { FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Send,
  Twitter,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { ThemeSwitcher } from '@/components/ui/theme-switcher'
import { useTheme } from 'next-themes'
import { HeroSpaceRace } from './HeroSpaceRace'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import type { DisplayLimits, ProfileEducation, ProfileExperience } from '@/lib/portfolio-data'
import type {
  Certification,
  Media,
  Project as ProjectDoc,
  Skill,
  UserProfile,
} from '@/payload-types'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Journey' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
] as const

const CHIP_PALETTES = [
  { bg: 'bg-[#ffe5f7] dark:bg-[#f955b2]/15', border: 'border-[#f955b2]/45', text: 'text-[#a10e64] dark:text-[#ff8ed0]' },
  { bg: 'bg-[#e6ebff] dark:bg-[#2d4ff9]/15', border: 'border-[#2d4ff9]/40', text: 'text-[#193ef9] dark:text-[#8aa2ff]' },
  { bg: 'bg-[#e2fbe9] dark:bg-[#36d972]/15', border: 'border-[#36d972]/45', text: 'text-[#006023] dark:text-[#6ee79a]' },
  { bg: 'bg-[#fff0e0] dark:bg-[#ff942e]/15', border: 'border-[#ff942e]/45', text: 'text-[#9e4c00] dark:text-[#ffb46e]' },
  { bg: 'bg-[#efe8ff] dark:bg-[#9747ff]/15', border: 'border-[#9747ff]/40', text: 'text-[#5b1db8] dark:text-[#c49bff]' },
] as const

function formatYear(dateStr?: string | null): string {
  if (!dateStr) return ''
  const year = new Date(dateStr).getFullYear()
  return Number.isNaN(year) ? '' : String(year)
}

function getInitials(name?: string | null, fallback = 'PF'): string {
  if (!name) return fallback.slice(0, 2).toUpperCase()
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return fallback.slice(0, 2).toUpperCase()
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function getContactEmail(profile?: UserProfile): string | undefined {
  if (profile?.contactEmail) return profile.contactEmail
  if (profile?.user && typeof profile.user === 'object') {
    return profile.user.email
  }
  return undefined
}

function getProjectImageUrl(project: ProjectDoc): string | undefined {
  if (!project.image?.length) return undefined
  const first = project.image[0]
  if (typeof first === 'object' && first !== null && 'url' in first) {
    return first.url ?? undefined
  }
  return undefined
}

function resolveIconUrl(
  link?: string | null,
  media?: number | Media | null,
): string | undefined {
  if (typeof media === 'object' && media !== null && media.url) {
    return media.url
  }
  return link || undefined
}

function getProjectStack(
  project: ProjectDoc,
): { name: string; icon?: string; darkIcon?: string }[] {
  if (!project.skills?.length) return []
  return project.skills
    .filter((skill): skill is Skill => typeof skill === 'object' && skill !== null && Boolean(skill.name))
    .map((skill) => ({
      name: skill.name!,
      icon: resolveIconUrl(skill.icon, skill.iconMedia),
      darkIcon: resolveIconUrl(skill.darkIcon, skill.darkIconMedia),
    }))
}

function SkillIcon({
  icon,
  darkIcon,
  alt,
  className,
}: {
  icon?: string | null
  darkIcon?: string | null
  alt: string
  className?: string
}) {
  if (!icon && !darkIcon) return null
  if (icon && darkIcon) {
    return (
      <>
        <img src={icon} alt={alt} className={cn(className, 'dark:hidden')} />
        <img src={darkIcon} alt={alt} className={cn(className, 'hidden dark:block')} />
      </>
    )
  }
  return <img src={(icon || darkIcon)!} alt={alt} className={className} />
}

function useIsMostlyLightImage(src?: string | null) {
  const [isMostlyLight, setIsMostlyLight] = useState(false)

  useEffect(() => {
    if (!src) {
      setIsMostlyLight(false)
      return
    }
    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      try {
        const size = 32
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        ctx.drawImage(img, 0, 0, size, size)
        const { data } = ctx.getImageData(0, 0, size, size)
        let opaque = 0
        let light = 0
        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3]
          if (a < 24) continue
          opaque++
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          if (r > 200 && g > 200 && b > 200) {
            light++
          }
        }
        setIsMostlyLight(opaque > 0 && light / opaque >= 0.45)
      } catch {
        setIsMostlyLight(false)
      }
    }
    img.onerror = () => {
      if (!cancelled) setIsMostlyLight(false)
    }
    img.src = src
    return () => {
      cancelled = true
    }
  }, [src])

  return isMostlyLight
}

function AdaptiveIconBox({
  icon,
  darkIcon,
  alt,
  fallback,
  className,
  imgClassName,
}: {
  icon?: string | null
  darkIcon?: string | null
  alt: string
  fallback: React.ReactNode
  className?: string
  imgClassName?: string
}) {
  const { resolvedTheme } = useTheme()
  const activeSrc = resolvedTheme === 'dark' ? (darkIcon || icon) : (icon || darkIcon)
  const isMostlyLight = useIsMostlyLightImage(activeSrc)

  const bgClass = !icon && !darkIcon
    ? 'bg-card'
    : isMostlyLight
      ? 'bg-zinc-900'
      : 'bg-white'

  return (
    <div
      className={cn(
        'grid shrink-0 place-items-center rounded-sm border border-border p-2 transition-colors',
        bgClass,
        className,
      )}
    >
      {icon || darkIcon ? (
        <SkillIcon
          icon={icon}
          darkIcon={darkIcon}
          alt={alt}
          className={cn('object-contain', imgClassName)}
        />
      ) : (
        fallback
      )}
    </div>
  )
}

function ProjectIcon({
  project,
  className,
}: {
  project: ProjectDoc
  className?: string
}) {
  return (
    <AdaptiveIconBox
      icon={resolveIconUrl(project.icon, project.iconMedia)}
      darkIcon={resolveIconUrl(project.darkIcon, project.darkIconMedia)}
      alt={project.title}
      className={cn('size-12 p-1', className)}
      imgClassName="size-full"
      fallback={<Code2 className="size-6 text-signal" aria-hidden="true" />}
    />
  )
}

interface HomeProps {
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

function useExpandableList<T>(items: T[], max?: number | null) {
  const [expanded, setExpanded] = useState(false)
  const limit = max && max > 0 ? max : null
  const hasMore = limit !== null && items.length > limit
  const visible = hasMore && !expanded ? items.slice(0, limit) : items

  const toggle = () => {
    setExpanded((prev) => !prev)
    requestAnimationFrame(() => ScrollTrigger.refresh())
    setTimeout(() => ScrollTrigger.refresh(), 300)
  }

  return { visible, hasMore, expanded, limit, toggle }
}

function getExpandMotionProps(index: number, limit: number | null) {
  const isExtra = limit !== null && index >= limit
  if (!isExtra) return {}
  return {
    initial: { opacity: 0, y: 14, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 0.98 },
    transition: {
      duration: 0.25,
      ease: [0.22, 1, 0.36, 1] as const,
      delay: Math.min((index - limit) * 0.03, 0.22),
    },
  }
}

function ShowMoreCard({
  hasMore,
  expanded,
  label,
  onToggle,
  variant,
}: {
  hasMore: boolean
  expanded: boolean
  label: string
  onToggle: () => void
  variant: 'project' | 'experience' | 'credential' | 'skill'
}) {
  if (!hasMore) return null

  const title = expanded ? `Show less ${label}` : `Show more ${label}`
  const icon = (
    <ChevronDown
      className={cn(
        'transition-transform duration-300',
        variant === 'project' || variant === 'skill' ? 'size-5' : 'size-4',
        expanded && 'rotate-180',
      )}
      aria-hidden="true"
    />
  )

  if (variant === 'skill') {
    return (
      <motion.button
        layout
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        type="button"
        onClick={onToggle}
        className="group flex flex-col items-center justify-center gap-4 bg-card px-4 py-8 text-center transition-colors hover:bg-background"
      >
        <span className="grid size-12 place-items-center border border-dashed border-border bg-panel font-mono text-sm font-semibold text-signal transition-colors group-hover:border-signal sm:size-14">
          {icon}
        </span>
        <span className="text-xs font-medium leading-tight text-foreground sm:text-sm">
          {expanded ? 'Show less' : 'Show more'}
        </span>
      </motion.button>
    )
  }

  if (variant === 'credential') {
    return (
      <motion.button
        layout
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        type="button"
        onClick={onToggle}
        className="group flex items-center gap-4 bg-card p-6 text-left transition-colors hover:bg-background sm:p-8"
      >
        <div className="grid size-11 shrink-0 place-items-center border border-dashed border-border bg-background font-mono text-xs font-semibold text-signal transition-colors group-hover:border-signal">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[11px] uppercase tracking-wider text-signal">
            {expanded ? 'Collapse' : 'More'}
          </div>
          <h4 className="mt-1 text-base font-semibold">{title}</h4>
        </div>
      </motion.button>
    )
  }

  if (variant === 'experience') {
    return (
      <motion.button
        layout
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        type="button"
        onClick={onToggle}
        className="group relative flex w-full items-center justify-between gap-4 border border-dashed border-border bg-card p-6 text-left transition-colors hover:border-signal hover:bg-background sm:p-8"
      >
        <span
          aria-hidden="true"
          className="absolute -left-[25px] top-1/2 size-2.5 -translate-y-1/2 bg-signal sm:-left-[33px]"
        />
        <span className="font-mono text-xs uppercase tracking-wider text-foreground">
          {title}
        </span>
        <span className="grid size-8 place-items-center border border-border bg-background font-mono text-xs font-semibold text-signal">
          {icon}
        </span>
      </motion.button>
    )
  }

  return (
    <motion.button
      layout
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      type="button"
      onClick={onToggle}
      className="group flex min-h-[220px] flex-col items-center justify-center gap-3 bg-card p-6 text-center transition-colors hover:bg-background sm:p-8 lg:p-10"
    >
      <span className="grid size-12 place-items-center border border-dashed border-border bg-background font-mono text-sm font-semibold text-signal transition-colors group-hover:border-signal">
        {icon}
      </span>
      <span className="font-mono text-xs uppercase tracking-wider text-foreground">
        {title}
      </span>
    </motion.button>
  )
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
  const { theme: colorMode, setTheme: setColorMode } = useTheme()
  const [selectedProject, setSelectedProject] = useState<ProjectDoc | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const rootRef = useRef<HTMLDivElement>(null)
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null)

  const handle = profile?.identifier || 'Portfolio'
  const displayName = profile?.fullName || handle
  const initials = getInitials(profile?.fullName, handle)
  const contactEmail = getContactEmail(profile)
  const githubUrl = profile?.github || undefined
  const linkedinUrl = profile?.linkedin || undefined
  const twitterUrl = profile?.twitter || undefined
  const yearsCount = profile?.experienceYearsCount
  const totalProjects = profile?.projectsCount ?? projects.length

  const nameWords = displayName.trim().split(/\s+/)
  const lastWord = nameWords.length > 1 ? nameWords.pop() : null
  const leadingName = nameWords.join(' ')

  const specificSkills = useMemo(
    () => skills.filter((skill) => skill.kind === 'specific'),
    [skills],
  )

  const projectList = useExpandableList(projects, limits?.maxProjects)
  const experienceList = useExpandableList(experiences, limits?.maxExperiences)
  const certificationList = useExpandableList(certifications, limits?.maxCertifications)
  const skillList = useExpandableList(specificSkills, limits?.maxSkills)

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
      className={cn('portfolio relative min-h-screen bg-background text-foreground [overflow-x:clip]', className)}
    >
      {/* Top GSAP scroll progress bar */}
      <div
        data-gsap="scroll-progress"
        className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left scale-x-0 bg-signal"
        aria-hidden="true"
      />

      {/* Brik-style Architectural Gutter Guards & 1px Vertical Structural Rails */}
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

      {/* Brik Sticky 50px Header */}
      <header className="sticky top-0 z-30 mx-[15px] h-[44px] border-b border-border bg-background/95 backdrop-blur-md lg:mx-0 lg:h-[50px] lg:px-[50px]">
        <div className="flex h-full items-center justify-between px-4 lg:px-7">
          <button
            onClick={() => scrollToSection('overview')}
            className="flex items-center gap-2.5 text-left focus:outline-none"
            aria-label="Back to top"
          >
           
            <span className="text-sm font-semibold tracking-tight">{handle}</span>
          </button>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="brik-nav-flip cursor-pointer text-[13px] font-medium text-foreground/85 transition-colors hover:text-signal"
              >
                {section.label.split('').map((char, idx) => (
                  <span
                    key={idx}
                    className="brik-nav-flip-letter"
                    style={{ animationDelay: `${idx * 32}ms` }}
                  >
                    {char}
                  </span>
                ))}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {contactEmail && (
              <Button
                asChild
                size="sm"
                className="group hidden h-8 rounded-[3px] bg-signal px-3.5 text-xs font-medium text-signal-foreground hover:bg-signal/90 sm:inline-flex"
              >
                <a href={`mailto:${contactEmail}`}>
                  Let&apos;s talk <ArrowUpRight className="brik-send-arrow ml-1 size-3.5" />
                </a>
              </Button>
            )}
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 md:hidden"
                  aria-label="Open navigation"
                >
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="border-border bg-background">
                <SheetHeader>
                  <SheetTitle>{displayName}</SheetTitle>
                  <SheetDescription>Portfolio navigation</SheetDescription>
                </SheetHeader>
                <div className="mt-8 grid gap-1 border-t border-border pt-4">
                  {SECTIONS.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className="flex items-center justify-between border-b border-border py-3 text-left text-sm font-medium hover:text-signal"
                    >
                      <span>{section.label}</span>
                      <ChevronRight className="size-4 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content Framed Inside the 50px (15px mobile) Architectural Rails */}
      <main className="mx-[15px] lg:mx-[50px]">
        {/* HERO SECTION — FULL-WIDTH WARP STARFIELD WITH TEXT ABOVE */}
        <section id="overview" className="relative overflow-hidden border-b border-border">
          <div aria-hidden="true" className="absolute inset-0 z-0">
            <HeroSpaceRace />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04060c]/85 via-[#04060c]/55 to-[#04060c]/25" />
          </div>

          <div className="relative z-10 px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28">
            <div className="w-full md:w-3/4">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.75rem] lg:leading-[1.02]">
                <span className="hero-mask block">
                  <span data-gsap="hero-line" className="block">
                    {leadingName}
                  </span>
                </span>
                {lastWord && (
                  <span className="hero-mask block">
                    <span data-gsap="hero-line" className="block text-signal">
                      {lastWord}
                    </span>
                  </span>
                )}
              </h1>

              {profile?.progressiveText && (
                <p
                  data-gsap="hero-sub"
                  className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground sm:text-sm"
                >
                  {profile.progressiveText}
                </p>
              )}

              {profile?.description && (
                <p
                  data-gsap="hero-bio"
                  className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                  {profile.description}
                </p>
              )}

              {/* Brik Color-Coded Wave Chips */}
              {profile?.titles && profile.titles.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-2">
                  {profile.titles.map((t, i) => {
                    if (!t.text) return null
                    const palette = CHIP_PALETTES[i % CHIP_PALETTES.length]
                    return (
                      <span
                        key={t.id || i}
                        data-gsap="hero-chip"
                        className={cn(
                          'brik-hero-chip inline-flex items-center rounded-[3px] border px-3 py-1.5 text-xs font-medium backdrop-blur-sm',
                          palette.bg,
                          palette.border,
                          palette.text,
                        )}
                      >
                        {t.text.split('').map((ch, idx) => (
                          <span
                            key={idx}
                            className="brik-chip-letter"
                            style={{ animationDelay: `${idx * 25}ms` }}
                          >
                            {ch}
                          </span>
                        ))}
                      </span>
                    )
                  })}
                </div>
              )}

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <span data-gsap="hero-cta" className="inline-block">
                  <Button
                    onClick={() => scrollToSection('projects')}
                    className="group h-11 rounded-[3px] bg-foreground px-6 text-xs font-medium uppercase tracking-wider text-background hover:bg-foreground/90"
                  >
                    View Selected Work
                    <ArrowUpRight className="brik-send-arrow ml-2 size-4" />
                  </Button>
                </span>
                {contactEmail && (
                  <span data-gsap="hero-cta" className="inline-block">
                    <Button
                      asChild
                      variant="outline"
                      className="h-11 rounded-[3px] border-border bg-card/85 px-6 text-xs font-medium uppercase tracking-wider backdrop-blur hover:bg-accent"
                    >
                      <a href={`mailto:${contactEmail}`}>
                        <Mail className="mr-2 size-3.5" /> Contact
                      </a>
                    </Button>
                  </span>
                )}
                <div data-gsap="hero-cta" className="flex items-center gap-1 pl-1">
                  {githubUrl && (
                    <Button asChild size="icon" variant="ghost" className="size-9 rounded-[3px]">
                      <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                        <Github className="size-4" />
                      </a>
                    </Button>
                  )}
                  {linkedinUrl && (
                    <Button asChild size="icon" variant="ghost" className="size-9 rounded-[3px]">
                      <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                        <Linkedin className="size-4" />
                      </a>
                    </Button>
                  )}
                  {twitterUrl && (
                    <Button asChild size="icon" variant="ghost" className="size-9 rounded-[3px]">
                      <a href={twitterUrl} target="_blank" rel="noreferrer" aria-label="Twitter">
                        <Twitter className="size-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KINETIC SKILL MARQUEE (SPECIFIC TECH ONLY, BIGGER ICONS + PAUSE & TOOLTIP ON HOVER) */}
        {specificSkills.length > 0 && (
          <div className="relative z-20 border-b border-border bg-panel">
            <div className="pb-6 pt-12 [overflow-x:clip]">
              <div data-gsap="marquee-track" className="flex w-max items-center gap-10 px-6 sm:gap-14">
                {[...specificSkills, ...specificSkills].map((skill, idx) => (
                  <div
                    key={`${skill.id}-${idx}`}
                    onMouseEnter={() => marqueeTweenRef.current?.pause()}
                    onMouseLeave={() => marqueeTweenRef.current?.play()}
                    className="group relative flex size-16 shrink-0 cursor-pointer items-center justify-center p-2.5 sm:size-20"
                    aria-label={skill.name || undefined}
                  >
                    {resolveIconUrl(skill.icon, skill.iconMedia) ||
                    resolveIconUrl(skill.darkIcon, skill.darkIconMedia) ? (
                      <SkillIcon
                        icon={resolveIconUrl(skill.icon, skill.iconMedia)}
                        darkIcon={resolveIconUrl(skill.darkIcon, skill.darkIconMedia)}
                        alt={skill.name || ''}
                        className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-14"
                      />
                    ) : (
                      <span className="font-mono text-sm font-semibold text-foreground">
                        {(skill.name || '').slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    {skill.name && (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-10 left-1/2 z-50 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[3px] border border-border bg-foreground px-3 py-1 font-mono text-xs font-medium text-background opacity-0 shadow-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                      >
                        {skill.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SELECTED WORK */}
        <section id="projects" className="border-b border-border">
          <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <SectionHeader
              index="01"
              eyebrow="Selected Work"
              title="Products & Engineering Case Studies"
              description="Systems crafted for reliability, clarity, and measurable impact."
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
                        <h3 className="text-2xl font-semibold tracking-tight">
                          {project.title}
                        </h3>
                      </div>

                      {project.description && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                      )}

                      {stack.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-1.5">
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
                          onClick={() => setSelectedProject(project)}
                          className="rounded-[3px] border-border bg-card px-4 text-xs font-medium hover:bg-foreground hover:text-background"
                        >
                          Case Study <ChevronRight className="ml-1 size-3.5" />
                        </Button>
                        {project.githubUrl && (
                          <Button
                            asChild
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-[3px]"
                          >
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} source`}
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
                            className="size-8 rounded-[3px]"
                          >
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} live`}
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

        {/* JOURNEY / EXPERIENCE & CREDENTIALS */}
        <section id="experience" className="border-b border-border">
          <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <SectionHeader
              index="02"
              eyebrow="Journey"
              title="Experience & Academic Background"
              description="Roles, shipped platforms, and continuous learning."
            />
          </div>

          <div className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            {experiences.length === 0 ? (
              <EmptyState message="No experience entries in the database yet." />
            ) : (
              <div data-gsap="timeline-list" className="relative pl-7 sm:pl-10">
                <div
                  data-gsap="timeline-spine"
                  className="absolute bottom-2 left-[7px] top-2 w-px bg-signal sm:left-[11px]"
                  aria-hidden="true"
                />
                <div className="space-y-8">
                  <AnimatePresence initial={false}>
                    {experienceList.visible.map((exp, index) => {
                      const period = `${formatYear(exp.startDate)} — ${exp.endDate ? formatYear(exp.endDate) : 'Present'}`
                      const meta = [exp.location, exp.presence, exp.type]
                        .filter(Boolean)
                        .join(' · ')
                      const details = (exp.description || [])
                        .map((d) => d.text)
                        .filter((t): t is string => Boolean(t))

                      return (
                        <motion.article
                          key={exp.id ?? `exp-${index}`}
                          data-gsap="exp-item"
                          {...getExpandMotionProps(index, experienceList.limit)}
                          className="relative border border-border bg-card p-6 sm:p-8"
                        >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[25px] top-8 size-2.5 bg-signal sm:-left-[33px]"
                        />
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
                          <h3 className="mt-4 text-xl font-semibold tracking-tight">{exp.title}</h3>
                        )}
                        {exp.company && (
                          <p className="mt-1 text-sm font-medium text-signal">{exp.company}</p>
                        )}
                        {details.length > 0 && (
                          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                            {details.map((line, i) => (
                              <li key={i} className="flex gap-2.5">
                                <span className="mt-2 size-1 shrink-0 bg-signal" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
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
                      className="size-11"
                      imgClassName="size-7"
                      fallback={<GraduationCap className="size-5 text-signal" />}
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
                      className="size-11"
                      imgClassName="size-7"
                      fallback={<Award className="size-5 text-[#a10e64] dark:text-[#ff8ed0]" />}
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

        {/* CAPABILITIES / SKILLS (FLAT GRID, SPECIFIC ONLY, BIGGER ICONS + NAMES UNDER) */}
        <section id="skills" className="border-b border-border">
          <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <SectionHeader
              index="03"
              eyebrow="Capabilities"
              title="Technical Stack & Craft"
              description="Technologies and tools used across architecture, frontend, backend, and cloud."
            />
          </div>

          {specificSkills.length === 0 ? (
            <EmptyState message="No specific skills added to the database yet." />
          ) : (
            <div
              data-gsap="skills-grid"
              className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
            >
              <AnimatePresence initial={false}>
                {skillList.visible.map((skill, index) => (
                  <motion.div
                    key={skill.id}
                    data-gsap="skill-tile"
                    {...getExpandMotionProps(index, skillList.limit)}
                    className="group flex flex-col items-center justify-center gap-4 bg-card px-4 py-8 text-center transition-colors hover:bg-background"
                  >
                    {resolveIconUrl(skill.icon, skill.iconMedia) ||
                    resolveIconUrl(skill.darkIcon, skill.darkIconMedia) ? (
                      <SkillIcon
                        icon={resolveIconUrl(skill.icon, skill.iconMedia)}
                        darkIcon={resolveIconUrl(skill.darkIcon, skill.darkIconMedia)}
                        alt={skill.name || ''}
                        className="size-12 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-14"
                      />
                    ) : (
                      <span className="grid size-12 place-items-center border border-border bg-panel font-mono text-sm font-semibold text-foreground sm:size-14">
                        {(skill.name || '').slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <span className="text-xs font-medium leading-tight text-foreground sm:text-sm">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <ShowMoreCard
                hasMore={skillList.hasMore}
                expanded={skillList.expanded}
                label="skills"
                onToggle={skillList.toggle}
                variant="skill"
              />
            </div>
          )}
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-b border-border">
          <div data-gsap="contact-panel">
            <ContactSection
              displayName={displayName}
              contactEmail={contactEmail}
              githubUrl={githubUrl}
              linkedinUrl={linkedinUrl}
              twitterUrl={twitterUrl}
            />
          </div>
        </section>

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

function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div data-gsap="section-head" className="max-w-2xl">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
        <span>{index}</span>
        <span>/</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base text-muted-foreground">{description}</p>
    </div>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="bg-card p-10 text-center font-mono text-xs uppercase tracking-wider text-muted-foreground">
      {message}
    </div>
  )
}

function ContactSection({
  displayName,
  contactEmail,
  githubUrl,
  linkedinUrl,
  twitterUrl,
}: {
  displayName: string
  contactEmail?: string
  githubUrl?: string
  linkedinUrl?: string
  twitterUrl?: string
}) {
  const [sent, setSent] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!contactEmail) return
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      return
    }
    setSent(true)
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `Portfolio inquiry from ${name}`,
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`)}`
  }

  return (
    <div className="grid lg:grid-cols-2">
      <div className="border-b border-border px-5 py-12 sm:px-8 lg:border-b-0 lg:border-r lg:px-12 lg:py-16">
        <span className="font-mono text-xs uppercase tracking-wider text-signal">
          04 / Contact
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Let&apos;s build something remarkable.
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          Have a product to launch, an architecture to scale, or a collaboration in mind? Reach out
          directly.
        </p>

        {contactEmail && (
          <a
            href={`mailto:${contactEmail}`}
            className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-medium text-signal hover:underline"
          >
            <Mail className="size-4" /> {contactEmail}
          </a>
        )}

        {(githubUrl || linkedinUrl || twitterUrl) && (
          <div className="mt-8 flex gap-2">
            {githubUrl && (
              <Button asChild variant="outline" size="icon" className="size-9 rounded-[3px]">
                <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github className="size-4" />
                </a>
              </Button>
            )}
            {linkedinUrl && (
              <Button asChild variant="outline" size="icon" className="size-9 rounded-[3px]">
                <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin className="size-4" />
                </a>
              </Button>
            )}
            {twitterUrl && (
              <Button asChild variant="outline" size="icon" className="size-9 rounded-[3px]">
                <a href={twitterUrl} target="_blank" rel="noreferrer" aria-label="Twitter">
                  <Twitter className="size-4" />
                </a>
              </Button>
            )}
          </div>
        )}
      </div>

      <form onSubmit={submit} className="bg-card px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        {sent ? (
          <div className="grid min-h-[280px] place-items-center text-center">
            <div>
              <span className="mx-auto grid size-12 place-items-center bg-success/15 text-success">
                <Check className="size-6" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">Message prepared</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Your email client should open to send to {displayName}.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Name
              </span>
              <Input
                name="name"
                required
                minLength={2}
                maxLength={100}
                placeholder="Your name"
                className="h-11 rounded-[3px] border-border bg-background"
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Email
              </span>
              <Input
                name="email"
                type="email"
                required
                maxLength={255}
                placeholder="you@company.com"
                className="h-11 rounded-[3px] border-border bg-background"
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Message
              </span>
              <Textarea
                name="message"
                required
                minLength={10}
                maxLength={1000}
                placeholder="Tell me about your project..."
                className="min-h-32 resize-none rounded-[3px] border-border bg-background"
              />
            </label>
            <Button
              type="submit"
              disabled={!contactEmail}
              className="group h-11 w-full rounded-[3px] bg-signal text-xs font-medium uppercase tracking-wider text-signal-foreground hover:bg-signal/90"
            >
              <Send className="brik-send-arrow mr-2 size-3.5" /> Send Message
            </Button>
          </div>
        )}
      </form>
    </div>
  )
}

function ProjectDialog({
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
