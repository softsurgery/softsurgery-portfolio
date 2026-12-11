'use client'

import React, { useEffect, useState } from 'react'
import { ChevronDown, Code2 } from 'lucide-react'
import { motion } from 'motion/react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'
import type { Project as ProjectDoc } from '@/payload-types'
import { resolveIconUrl } from './portfolio-utils'

export function SkillIcon({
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

export function AdaptiveIconBox({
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

  const hasDarkVersion = Boolean(darkIcon)
  const bgClass = hasDarkVersion
    ? 'bg-transparent'
    : !icon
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

export function ProjectIcon({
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
      className={cn('size-14 p-0.5', className)}
      imgClassName="size-full"
      fallback={<Code2 className="size-7 text-signal" aria-hidden="true" />}
    />
  )
}

export function ShowMoreCard({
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

export function SectionHeader({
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

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="bg-card p-10 text-center font-mono text-xs uppercase tracking-wider text-muted-foreground">
      {message}
    </div>
  )
}
