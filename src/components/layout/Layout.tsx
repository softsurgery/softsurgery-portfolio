'use client'

import React from 'react'
import { ThemeProvider } from './ThemeProvider'
import { cn } from '@/lib/utils'

interface LayoutProps {
  children: React.ReactNode
  className?: string
}

export const Layout = ({ children, className }: LayoutProps) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
      <div
        className={cn(
          'min-h-screen bg-background text-foreground selection:bg-signal/20',
          className,
        )}
      >
        {children}
      </div>
    </ThemeProvider>
  )
}
