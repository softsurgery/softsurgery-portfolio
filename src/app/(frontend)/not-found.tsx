import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, FileText, FolderKanban } from 'lucide-react'
import { StatusPage } from '@/components/shared/StatusPage'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page could not be found.',
}

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      command="GET /requested-route --status 404"
      badgeLabel="not_found"
      title="Page not found"
      description="The route you requested does not exist or may have been moved."
      variant="not-found"
      actions={
        <>
          <Button asChild>
            <Link href="/">
              <ArrowLeft />
              Return home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">
              <FolderKanban />
              Projects
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/articles">
              <FileText />
              Articles
            </Link>
          </Button>
        </>
      }
    />
  )
}
