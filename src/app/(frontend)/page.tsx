import './styles.css'
import { Home } from '@/components/portfolio/Home'
import { getPortfolioData } from '@/lib/portfolio-data'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const data = await getPortfolioData()

  return (
    <Home
      profile={data.profile ?? undefined}
      projects={data.projects}
      experiences={data.experiences}
      educations={data.educations}
      certifications={data.certifications}
      skills={data.skills}
      articles={data.articles}
      pinnedArticles={data.pinnedArticles}
      limits={data.limits}
      pending={!data.profile}
    />
  )
}
