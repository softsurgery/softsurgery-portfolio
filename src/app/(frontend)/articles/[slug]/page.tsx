import { ArticleView } from '@/components/article/ArticleView'

export const dynamic = 'force-dynamic'

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <ArticleView slug={slug} />
}
