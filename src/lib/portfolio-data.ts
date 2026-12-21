import { getPayload } from 'payload'
import config from '@/payload.config'
import type {
  Article,
  Certification,
  Project,
  Skill,
  User,
} from '@/payload-types'

export type ProfileExperience = NonNullable<User['experiences']>[number]
export type ProfileEducation = NonNullable<User['educations']>[number]

export interface DisplayLimits {
  maxExperiences?: number | null
  maxProjects?: number | null
  maxSkills?: number | null
  maxCertifications?: number | null
  maxArticles?: number | null
}

export interface PortfolioData {
  profile: User | null
  projects: Project[]
  experiences: ProfileExperience[]
  educations: ProfileEducation[]
  certifications: Certification[]
  skills: Skill[]
  articles: Article[]
  pinnedArticles: Article[]
  limits: DisplayLimits
}

function extractDocs<T extends { id: number | string }>(
  items: (number | T)[] | null | undefined,
): T[] {
  if (!items) return []
  return items.filter((item): item is T => typeof item === 'object' && item !== null)
}

/** Sort experiences: ongoing roles first (earliest startDate first), then ended roles by most recent endDate/startDate. */
export function sortExperiences(experiences: ProfileExperience[]): ProfileExperience[] {
  return [...experiences].sort((a, b) => {
    const aOngoing = !a.endDate
    const bOngoing = !b.endDate
    if (aOngoing !== bOngoing) return aOngoing ? -1 : 1

    const aStart = a.startDate ? new Date(a.startDate).getTime() : 0
    const bStart = b.startDate ? new Date(b.startDate).getTime() : 0
    if (aOngoing && bOngoing) return aStart - bStart

    const aEnd = a.endDate ? new Date(a.endDate).getTime() : 0
    const bEnd = b.endDate ? new Date(b.endDate).getTime() : 0
    if (bEnd !== aEnd) return bEnd - aEnd
    return bStart - aStart
  })
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const payload = await getPayload({ config: await config })

  const settings = await payload.findGlobal({
    slug: 'settings',
    depth: 4,
  })

  let profile: User | null = null
  const settingsProfile = settings?.profile
  if (settingsProfile && typeof settingsProfile === 'object') {
    profile = settingsProfile as User
  } else if (typeof settingsProfile === 'number') {
    profile = (await payload.findByID({
      collection: 'users',
      id: settingsProfile,
      depth: 3,
    })) as User
  } else {
    const firstProfile = await payload.find({
      collection: 'users',
      limit: 1,
      depth: 3,
    })
    profile = (firstProfile.docs[0] as User) ?? null
  }

  const linkedProjects = extractDocs<Project>(profile?.projects).filter((p) => !p.isHidden)
  const experiences = sortExperiences(profile?.experiences ?? [])
  const educations = profile?.educations ?? []
  const linkedCertifications = extractDocs<Certification>(profile?.certifications)
  const linkedSkills = extractDocs<Skill>(profile?.skills)
  const pinnedArticles = extractDocs<Article>(settings?.pinnedArticles).filter(
    (article) => article.status === 'published',
  )

  const [projectsRes, certificationsRes, skillsRes, articlesRes] = await Promise.all([
    linkedProjects.length > 0
      ? Promise.resolve(null)
      : payload.find({
          collection: 'projects',
          where: { isHidden: { not_equals: true } },
          sort: '-startDate',
          limit: 100,
          depth: 2,
        }),
    linkedCertifications.length > 0
      ? Promise.resolve(null)
      : payload.find({
          collection: 'certifications',
          sort: '-issued',
          limit: 100,
          depth: 2,
        }),
    linkedSkills.length > 0
      ? Promise.resolve(null)
      : payload.find({
          collection: 'skills',
          limit: 200,
          depth: 1,
        }),
    payload.find({
      collection: 'articles',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 50,
      depth: 1,
    }),
  ])

  return {
    profile,
    projects: projectsRes ? (projectsRes.docs as Project[]) : linkedProjects,
    experiences,
    educations,
    certifications: certificationsRes
      ? (certificationsRes.docs as Certification[])
      : linkedCertifications,
    skills: skillsRes ? (skillsRes.docs as Skill[]) : linkedSkills,
    articles: articlesRes.docs as Article[],
    pinnedArticles,
    limits: {
      maxExperiences: settings?.maxExperiences ?? null,
      maxProjects: settings?.maxProjects ?? null,
      maxSkills: settings?.maxSkills ?? null,
      maxCertifications: settings?.maxCertifications ?? null,
      maxArticles: settings?.maxArticles ?? null,
    },
  }
}
