import { getPayload } from 'payload'
import config from '@/payload.config'
import type {
  Certification,
  Education,
  Experience,
  Project,
  Skill,
  UserProfile,
} from '@/payload-types'

export interface PortfolioData {
  profile: UserProfile | null
  projects: Project[]
  experiences: Experience[]
  educations: Education[]
  certifications: Certification[]
  skills: Skill[]
}

function extractDocs<T extends { id: number | string }>(
  items: (number | T)[] | null | undefined,
): T[] {
  if (!items) return []
  return items.filter((item): item is T => typeof item === 'object' && item !== null)
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const payload = await getPayload({ config: await config })

  const settings = await payload.findGlobal({
    slug: 'settings',
    depth: 2,
  })

  let profile: UserProfile | null = null
  const settingsProfile = settings?.profile
  if (settingsProfile && typeof settingsProfile === 'object') {
    profile = settingsProfile as UserProfile
  } else if (typeof settingsProfile === 'number') {
    profile = (await payload.findByID({
      collection: 'user-profile',
      id: settingsProfile,
      depth: 2,
    })) as UserProfile
  } else {
    const firstProfile = await payload.find({
      collection: 'user-profile',
      limit: 1,
      depth: 2,
    })
    profile = (firstProfile.docs[0] as UserProfile) ?? null
  }

  const linkedProjects = extractDocs<Project>(profile?.projects).filter((p) => !p.isHidden)
  const linkedExperiences = extractDocs<Experience>(profile?.experiences)
  const linkedEducations = extractDocs<Education>(profile?.educations)
  const linkedCertifications = extractDocs<Certification>(profile?.certifications)
  const linkedSkills = extractDocs<Skill>(profile?.skills)

  const [projectsRes, experiencesRes, educationsRes, certificationsRes, skillsRes] =
    await Promise.all([
      linkedProjects.length > 0
        ? Promise.resolve(null)
        : payload.find({
            collection: 'projects',
            where: { isHidden: { not_equals: true } },
            sort: '-startDate',
            limit: 100,
            depth: 2,
          }),
      linkedExperiences.length > 0
        ? Promise.resolve(null)
        : payload.find({
            collection: 'experiences',
            sort: '-startDate',
            limit: 100,
            depth: 1,
          }),
      linkedEducations.length > 0
        ? Promise.resolve(null)
        : payload.find({
            collection: 'educations',
            sort: '-startDate',
            limit: 100,
            depth: 1,
          }),
      linkedCertifications.length > 0
        ? Promise.resolve(null)
        : payload.find({
            collection: 'certifications',
            sort: '-issued',
            limit: 100,
            depth: 1,
          }),
      linkedSkills.length > 0
        ? Promise.resolve(null)
        : payload.find({
            collection: 'skills',
            limit: 200,
            depth: 0,
          }),
    ])

  return {
    profile,
    projects: projectsRes ? (projectsRes.docs as Project[]) : linkedProjects,
    experiences: experiencesRes ? (experiencesRes.docs as Experience[]) : linkedExperiences,
    educations: educationsRes ? (educationsRes.docs as Education[]) : linkedEducations,
    certifications: certificationsRes
      ? (certificationsRes.docs as Certification[])
      : linkedCertifications,
    skills: skillsRes ? (skillsRes.docs as Skill[]) : linkedSkills,
  }
}
