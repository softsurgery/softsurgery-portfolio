import React from 'react'
import './styles.css'
import { Layout } from '@/components/layout/Layout'

export const metadata = {
  title: 'Houssem Chibouni — Full Stack Developer & Code Architect',
  description:
    'Portfolio of Houssem Eddine Chibouni (softsurgery), full stack developer, code architect, and digital craftsman with 6+ years of experience building resilient systems.',
  openGraph: {
    title: 'Houssem Chibouni — Full Stack Developer',
    description: 'Full stack developer, code architect, and digital craftsman with 6+ years of experience.',
    type: 'website',
  },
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
