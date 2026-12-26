'use client'

import React from 'react'
import type gsap from 'gsap'
import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ImageWithLoader } from '@/components/shared/ImageWithLoader'
import { cn } from '@/lib/utils'
import type { Skill, User } from '@/payload-types'
import { HeroSpaceRace } from './HeroSpaceRace'
import { SkillIcon } from './PortfolioPrimitives'
import { CHIP_PALETTES, resolveIconUrl } from './portfolio-utils'

interface HeroSectionProps {
  profile?: User
  leadingName: string
  lastWord: string | null
  contactEmail?: string
  githubUrl?: string
  linkedinUrl?: string
  twitterUrl?: string
  specificSkills: Skill[]
  marqueeTweenRef: React.MutableRefObject<gsap.core.Tween | null>
  onScrollToSection: (id: string) => void
}

export function HeroSection({
  profile,
  leadingName,
  lastWord,
  contactEmail,
  githubUrl,
  linkedinUrl,
  twitterUrl,
  specificSkills,
  marqueeTweenRef,
  onScrollToSection,
}: HeroSectionProps) {
  return (
    <>
      <section id="overview" className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <HeroSpaceRace />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/20 dark:from-[#04060c]/85 dark:via-[#04060c]/55 dark:to-[#04060c]/20" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end">
          <div className="w-full px-5 py-16 sm:px-8 md:w-1/2 md:py-24 md:pr-4 lg:py-28 lg:pl-12">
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
                  onClick={() => onScrollToSection('projects')}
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

          <div className="relative flex w-full items-end justify-end md:w-1/2 md:self-end">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full opacity-35 blur-3xl dark:opacity-50"
              style={{
                background:
                  'radial-gradient(circle at 55% 45%, rgba(168,85,247,0.28), rgba(56,189,248,0.18) 55%, transparent 78%)',
              }}
            />
            <ImageWithLoader
              src="/hero-illustration.png"
              alt="Developer workspace illustration"
              containerClassName="w-full"
              className="relative block h-auto w-full select-none object-contain object-bottom drop-shadow-[0_18px_36px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_20px_48px_rgba(0,0,0,0.75)]"
            />
          </div>
        </div>
      </section>

      {specificSkills.length > 0 && (
        <div className="relative z-20 border-b border-border bg-panel">
          <div className="pb-6 pt-12 [overflow-x:clip]">
            <div data-gsap="marquee-track" className="flex w-max items-center gap-10 px-6 sm:gap-14">
              {[...specificSkills, ...specificSkills].map((skill, idx) => (
                <div
                  key={`${skill.id}-${idx}`}
                  onMouseEnter={() => marqueeTweenRef.current?.pause()}
                  onMouseLeave={() => marqueeTweenRef.current?.play()}
                  className="group relative flex size-16 shrink-0 cursor-pointer items-center justify-center p-1 sm:size-20"
                  aria-label={skill.name || undefined}
                >
                  {resolveIconUrl(skill.icon, skill.iconMedia) ||
                  resolveIconUrl(skill.darkIcon, skill.darkIconMedia) ? (
                    <SkillIcon
                      icon={resolveIconUrl(skill.icon, skill.iconMedia)}
                      darkIcon={resolveIconUrl(skill.darkIcon, skill.darkIconMedia)}
                      alt={skill.name || ''}
                      className="size-14 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16"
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
    </>
  )
}
