import React from 'react'
import type { Metadata } from 'next'
import './styles.css'
import { Layout } from '@/components/layout/Layout'
import { getPortfolioData } from '@/lib/portfolio-data'

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPortfolioData()
  const name = profile?.fullName || profile?.identifier || 'Portfolio'
  const role = profile?.progressiveText || profile?.tagline || ''
  const title = role ? `${name} — ${role}` : name
  const description = profile?.description || ''

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  )
}
