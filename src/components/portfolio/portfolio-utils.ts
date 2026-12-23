import { useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Media, Project as ProjectDoc, Skill, User } from '@/payload-types'

export const SECTIONS: readonly { id: string; label: string; href?: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Journey' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'articles', label: 'Articles', href: '/articles' },
  { id: 'contact', label: 'Contact' },
]

export const CHIP_PALETTES = [
  { bg: 'bg-[#ffe5f7] dark:bg-[#f955b2]/15', border: 'border-[#f955b2]/45', text: 'text-[#a10e64] dark:text-[#ff8ed0]' },
  { bg: 'bg-[#e6ebff] dark:bg-[#2d4ff9]/15', border: 'border-[#2d4ff9]/40', text: 'text-[#193ef9] dark:text-[#8aa2ff]' },
  { bg: 'bg-[#e2fbe9] dark:bg-[#36d972]/15', border: 'border-[#36d972]/45', text: 'text-[#006023] dark:text-[#6ee79a]' },
  { bg: 'bg-[#fff0e0] dark:bg-[#ff942e]/15', border: 'border-[#ff942e]/45', text: 'text-[#9e4c00] dark:text-[#ffb46e]' },
  { bg: 'bg-[#efe8ff] dark:bg-[#9747ff]/15', border: 'border-[#9747ff]/40', text: 'text-[#5b1db8] dark:text-[#c49bff]' },
] as const

export function formatYear(dateStr?: string | null): string {
  if (!dateStr) return ''
  const year = new Date(dateStr).getFullYear()
  return Number.isNaN(year) ? '' : String(year)
}

export function getInitials(name?: string | null, fallback = 'PF'): string {
  if (!name) return fallback.slice(0, 2).toUpperCase()
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return fallback.slice(0, 2).toUpperCase()
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function getContactEmail(profile?: User): string | undefined {
  return profile?.contactEmail || profile?.email || undefined
}

export function getProjectImageUrl(project: ProjectDoc): string | undefined {
  if (typeof project.cover === 'object' && project.cover !== null && project.cover.url) {
    return project.cover.url
  }
  if (!project.image?.length) return undefined
  const first = project.image[0]
  if (typeof first === 'object' && first !== null && 'url' in first) {
    return first.url ?? undefined
  }
  return undefined
}

export function resolveIconUrl(
  link?: string | null,
  media?: number | Media | null,
): string | undefined {
  if (typeof media === 'object' && media !== null && media.url) {
    return media.url
  }
  return link || undefined
}

export function getProjectStack(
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

export function useExpandableList<T>(items: T[], max?: number | null) {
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

export function getExpandMotionProps(index: number, limit: number | null) {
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
