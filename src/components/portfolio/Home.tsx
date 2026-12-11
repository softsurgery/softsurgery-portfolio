'use client'

import React, { FormEvent, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronRight,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Send,
  Twitter,
} from 'lucide-react'
import { ThemeSwitcher } from '@/components/ui/theme-switcher'
import { useTheme } from 'next-themes'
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
import type {
  Certification,
  Education as EducationDoc,
  Experience as ExperienceDoc,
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

function getProjectStack(project: ProjectDoc): string[] {
  if (!project.skills?.length) return []
  return project.skills
    .map((skill) => (typeof skill === 'object' && skill !== null ? skill.name : null))
    .filter((name): name is string => Boolean(name))
}

interface HomeProps {
  className?: string
  profile?: UserProfile
  projects?: ProjectDoc[]
  experiences?: ExperienceDoc[]
  educations?: EducationDoc[]
  certifications?: Certification[]
  skills?: Skill[]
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
}: HomeProps) {
  const { theme: colorMode, setTheme: setColorMode } = useTheme()
  const [selectedProject, setSelectedProject] = useState<ProjectDoc | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const rootRef = useRef<HTMLDivElement>(null)
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null)

  const handle = profile?.identifier || 'Portfolio'
  const displayName = profile?.fullName || handle
  const initials = getInitials(profile?.fullName, handle)
  const avatarUrl =
    profile?.avatar && typeof profile.avatar === 'object' ? (profile.avatar as Media).url : null
  const contactEmail = getContactEmail(profile)
  const githubUrl = profile?.github || undefined
  const linkedinUrl = profile?.linkedin || undefined
  const twitterUrl = profile?.twitter || undefined
  const yearsCount = profile?.experienceYearsCount
  const totalProjects = profile?.projectsCount ?? projects.length

  const nameWords = displayName.trim().split(/\s+/)
  const lastWord = nameWords.length > 1 ? nameWords.pop() : null
  const leadingName = nameWords.join(' ')

  const groupedSkills = useMemo(() => {
    const map = new Map<string, Skill[]>()
    for (const skill of skills) {
      const cat = skill.category?.trim() || 'Core Stack'
      const list = map.get(cat) ?? []
      list.push(skill)
      map.set(cat, list)
    }
    return Array.from(map.entries())
  }, [skills])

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
          .from('[data-gsap="kpi-card"]', { y: 18, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.45')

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

        const skillGroups = gsap.utils.toArray<HTMLElement>('[data-gsap="skill-group"]')
        if (skillGroups.length > 0) {
          gsap.from(skillGroups, {
            y: 28,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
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
            <span className="grid size-6 place-items-center bg-foreground text-[11px] font-bold tracking-tight text-background">
              {initials}
            </span>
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
            <ThemeSwitcher
              value={(colorMode as 'light' | 'dark' | 'system') ?? 'light'}
              onChange={setColorMode}
            />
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
        {/* HERO SECTION */}
        <section id="overview" className="border-b border-border">
          <div className="grid lg:grid-cols-[1.25fr_.75fr]">
            <div className="px-5 py-12 sm:px-8 md:py-20 lg:border-r lg:border-border lg:px-12">
              {profile?.availability && (
                <div
                  data-gsap="hero-badge"
                  className="mb-8 inline-flex items-center gap-2.5 border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground"
                >
                  <span className="size-2 rounded-full bg-success pulse-dot" />
                  <span>{profile.availability}</span>
                  {profile.location && (
                    <>
                      <span className="text-border">/</span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <MapPin className="size-3" /> {profile.location}
                      </span>
                    </>
                  )}
                </div>
              )}

              <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.02]">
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
                  className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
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
                          'brik-hero-chip inline-flex items-center rounded-[3px] border px-3 py-1.5 text-xs font-medium',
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
                <Button
                  data-gsap="hero-cta"
                  onClick={() => scrollToSection('projects')}
                  className="group h-11 rounded-[3px] bg-foreground px-6 text-xs font-medium uppercase tracking-wider text-background hover:bg-foreground/90"
                >
                  View Selected Work
                  <ArrowUpRight className="brik-send-arrow ml-2 size-4" />
                </Button>
                {contactEmail && (
                  <Button
                    data-gsap="hero-cta"
                    asChild
                    variant="outline"
                    className="h-11 rounded-[3px] border-border bg-card px-6 text-xs font-medium uppercase tracking-wider hover:bg-accent"
                  >
                    <a href={`mailto:${contactEmail}`}>
                      <Mail className="mr-2 size-3.5" /> Contact
                    </a>
                  </Button>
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

            {/* Right Architectural Portrait / Identity Column */}
            <div
              data-gsap="hero-media"
              className="flex flex-col justify-between border-t border-border bg-card p-6 sm:p-8 lg:border-t-0"
            >
              <div className="flex items-center justify-between border-b border-border pb-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <span>Profile</span>
                <span>{handle}</span>
              </div>

              <div className="my-8">
                {avatarUrl ? (
                  <div className="aspect-[4/4.2] w-full overflow-hidden border border-border bg-muted">
                    <img src={avatarUrl} alt={displayName} className="h-full w-full object-cover" />
                  </div>
                ) : (
                  <div className="grid aspect-[4/3.6] w-full place-items-center border border-border bg-panel p-8 text-center">
                    <div>
                      <span className="mx-auto grid size-20 place-items-center bg-signal text-2xl font-bold text-signal-foreground">
                        {initials}
                      </span>
                      <p className="mt-5 text-base font-semibold">{displayName}</p>
                      {profile?.location && (
                        <p className="mt-1 font-mono text-xs text-muted-foreground">
                          {profile.location}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
                <span>{projects.length} Case Studies</span>
                <span>{experiences.length} Roles</span>
                <span>{skills.length} Skills</span>
              </div>
            </div>
          </div>

          {/* 3-Column Hairline-Divided KPI Strip */}
          <div className="grid border-t border-border sm:grid-cols-3">
            <div
              data-gsap="kpi-card"
              className="border-b border-border bg-card px-6 py-7 sm:border-b-0 sm:border-r sm:px-8"
            >
              <p
                data-gsap="kpi-number"
                data-target={yearsCount ?? 0}
                data-suffix="+"
                data-pad="2"
                className="text-4xl font-semibold tracking-tight text-signal"
              >
                {yearsCount != null ? `${String(yearsCount).padStart(2, '0')}+` : '00'}
              </p>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Years shipping software
              </p>
            </div>
            <div
              data-gsap="kpi-card"
              className="border-b border-border bg-card px-6 py-7 sm:border-b-0 sm:border-r sm:px-8"
            >
              <p
                data-gsap="kpi-number"
                data-target={totalProjects}
                data-suffix="+"
                className="text-4xl font-semibold tracking-tight text-foreground"
              >
                {totalProjects}+
              </p>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Projects delivered
              </p>
            </div>
            <div data-gsap="kpi-card" className="bg-card px-6 py-7 sm:px-8">
              <p
                data-gsap="kpi-number"
                data-target={skills.length}
                className="text-4xl font-semibold tracking-tight text-foreground"
              >
                {skills.length}
              </p>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Technologies mastered
              </p>
            </div>
          </div>
        </section>

        {/* KINETIC SKILL MARQUEE */}
        {skills.length > 0 && (
          <div
            className="border-b border-border bg-panel py-4"
            onMouseEnter={() => marqueeTweenRef.current?.timeScale(0.25)}
            onMouseLeave={() => marqueeTweenRef.current?.timeScale(1)}
          >
            <div className="overflow-hidden">
              <div data-gsap="marquee-track" className="flex w-max items-center gap-7">
                {[...skills, ...skills].map((skill, idx) => {
                  const dotColors = ['#2d4ff9', '#f955b2', '#36d972', '#ff942e', '#9747ff']
                  return (
                    <span
                      key={`${skill.id}-${idx}`}
                      className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-foreground/85"
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: dotColors[idx % dotColors.length] }}
                      />
                      <span className="whitespace-nowrap">{skill.name}</span>
                    </span>
                  )
                })}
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
              {projects.map((project, index) => {
                const imageUrl = getProjectImageUrl(project)
                const stack = getProjectStack(project)
                const year = formatYear(project.startDate)
                const palette = CHIP_PALETTES[index % CHIP_PALETTES.length]
                const featured = index === 0 && Boolean(imageUrl)

                return (
                  <article
                    key={project.id}
                    data-gsap="project-card"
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

                      <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                        {project.title}
                      </h3>

                      {project.description && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                      )}

                      {stack.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-1.5">
                          {stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                            >
                              {tech}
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
                  </article>
                )
              })}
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
                  {experiences.map((exp) => {
                    const period = `${formatYear(exp.startDate)} — ${exp.endDate ? formatYear(exp.endDate) : 'Present'}`
                    const meta = [exp.location, exp.presence, exp.type]
                      .filter(Boolean)
                      .join(' · ')
                    const details = (exp.description || [])
                      .map((d) => d.text)
                      .filter((t): t is string => Boolean(t))

                    return (
                      <article
                        key={exp.id}
                        data-gsap="exp-item"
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
                      </article>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {(educations.length > 0 || certifications.length > 0) && (
            <div
              data-gsap="cred-grid"
              className="grid gap-px border-t border-border bg-border md:grid-cols-2"
            >
              {educations.map((edu) => {
                const period = `${formatYear(edu.startDate)} — ${edu.endDate ? formatYear(edu.endDate) : 'Present'}`
                return (
                  <div
                    key={`edu-${edu.id}`}
                    data-gsap="cred-card"
                    className="bg-card p-6 sm:p-8"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-signal">
                      <GraduationCap className="size-4" />
                      <span>Education</span>
                    </div>
                    <h4 className="mt-3 text-base font-semibold">{edu.title}</h4>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {[edu.institution, edu.location, period].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                )
              })}
              {certifications.map((cert) => (
                <div
                  key={`cert-${cert.id}`}
                  data-gsap="cred-card"
                  className="bg-card p-6 sm:p-8"
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#a10e64] dark:text-[#ff8ed0]">
                    <Award className="size-4" />
                    <span>Certification</span>
                  </div>
                  <h4 className="mt-3 text-base font-semibold">{cert.title}</h4>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {[cert.issuer, formatYear(cert.issued)].filter(Boolean).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CAPABILITIES / SKILLS */}
        <section id="skills" className="border-b border-border">
          <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <SectionHeader
              index="03"
              eyebrow="Capabilities"
              title="Technical Stack & Craft"
              description="Technologies and tools used across architecture, frontend, backend, and cloud."
            />
          </div>

          {groupedSkills.length === 0 ? (
            <EmptyState message="No skills added to the database yet." />
          ) : (
            <div
              data-gsap="skills-grid"
              className="grid gap-px bg-border md:grid-cols-2"
            >
              {groupedSkills.map(([category, items], index) => {
                const palette = CHIP_PALETTES[index % CHIP_PALETTES.length]
                return (
                  <div
                    key={category}
                    data-gsap="skill-group"
                    className={cn(
                      'bg-card p-6 sm:p-8',
                      groupedSkills.length % 2 === 1 &&
                        index === groupedSkills.length - 1 &&
                        'md:col-span-2',
                    )}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                        {category}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(items.length).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill.id}
                          className={cn(
                            'brik-hero-chip inline-flex items-center rounded-[3px] border px-3 py-1.5 text-xs font-medium',
                            palette.bg,
                            palette.border,
                            palette.text,
                          )}
                        >
                          {skill.name?.split('').map((ch, idx) => (
                            <span
                              key={idx}
                              className="brik-chip-letter"
                              style={{ animationDelay: `${idx * 20}ms` }}
                            >
                              {ch}
                            </span>
                          ))}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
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
              <DialogTitle className="mt-1 text-2xl font-semibold">{project.title}</DialogTitle>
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
                      key={tech}
                      className="border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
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
