'use client'

import React, { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'
import { ContactSection } from '@/components/portfolio/ContactSection'
import { PortfolioHeader } from '@/components/portfolio/PortfolioHeader'
import { getContactEmail } from '@/components/portfolio/portfolio-utils'
import type { User } from '@/payload-types'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface ArticlesShellProps {
  profile?: User | null
  children: React.ReactNode
  className?: string
  animateKey?: string | number
}

export function ArticlesShell({
  profile,
  children,
  className,
  animateKey,
}: ArticlesShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const handle = profile?.identifier || 'Portfolio'
  const displayName = profile?.fullName || handle
  const contactEmail = getContactEmail(profile ?? undefined)
  const githubUrl = profile?.github || undefined
  const linkedinUrl = profile?.linkedin || undefined
  const twitterUrl = profile?.twitter || undefined

  const handleNavigateSection = (id: string) => {
    setMobileNavOpen(false)
    if (id === 'contact') {
      const target = document.getElementById('contact')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    if (id === 'overview') {
      router.push('/')
      return
    }
    router.push(`/#${id}`)
  }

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

        const head = gsap.utils.toArray<HTMLElement>('[data-gsap="articles-head"]')
        if (head.length > 0) {
          gsap.from(head, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
          })
        }

        const cards = gsap.utils.toArray<HTMLElement>('[data-gsap="article-card"]')
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 32,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 90%',
              once: true,
            },
          })
        }

        const body = gsap.utils.toArray<HTMLElement>('[data-gsap="article-body"]')
        if (body.length > 0) {
          gsap.from(body, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            delay: 0.12,
            ease: 'power3.out',
          })
        }
      })
    },
    { scope: rootRef, dependencies: [animateKey] },
  )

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

      <div className="px-[15px] sm:px-6">
        <div className="container mx-auto flex min-h-screen flex-col border-x border-border">
          <PortfolioHeader
            handle={handle}
            displayName={displayName}
            contactEmail={contactEmail}
            mobileNavOpen={mobileNavOpen}
            onMobileNavOpenChange={setMobileNavOpen}
            onScrollToSection={handleNavigateSection}
          />

          <main className="flex-1">{children}</main>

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
          </footer>
        </div>
      </div>
    </div>
  )
}
