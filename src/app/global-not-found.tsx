import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, FileText, FolderKanban } from 'lucide-react'
import './(frontend)/styles.css'
import { StatusPage } from '@/components/shared/StatusPage'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page could not be found.',
}

export default function GlobalNotFound() {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground selection:bg-signal/20">
        <StatusPage
          className="min-h-screen"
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
      </body>
    </html>
  )
}
