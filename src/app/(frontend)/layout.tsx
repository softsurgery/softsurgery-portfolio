import React from 'react'
import './styles.css'
import { Layout } from '@/components/layout/Layout'

export const metadata = {
  title: 'Softsurgery Portfolio',
  description:
    'This is a portfolio site built with Next.js and Payload CMS that serves as a showcase for my projects and skills.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  )
}
