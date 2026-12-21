'use client'

import './(frontend)/styles.css'
import { ErrorFallback } from '@/components/shared/ErrorFallback'

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>500 — Something Went Wrong</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground selection:bg-signal/20">
        <ErrorFallback error={error} retry={retry} fullReloadHome className="min-h-screen" />
      </body>
    </html>
  )
}
