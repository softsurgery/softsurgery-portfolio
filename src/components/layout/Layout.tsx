'use client'

import React from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { Nav, NavProvider } from '@/components/layout/Nav'
import { cn } from '@/lib/utils'
import { ThemeProvider } from './ThemeProvider'

interface LayoutProps {
  children: React.ReactNode
  className?: string
}

export const Layout = ({ children, className }: LayoutProps) => {
  const navItems = [
    { id: 'home', label: './home', icon: '~', url: '/' },
    { id: 'about', label: './about', icon: 'i', url: '/about' },
    { id: 'projects', label: './projects', icon: '#', url: '/projects' },
    { id: 'skills', label: './skills', icon: '*', url: '/skills' },
    { id: 'articles', label: './articles', icon: '^', url: '/articles' },
    { id: 'contact', label: './contact', icon: '@', url: '/contact' },
  ]

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <NavProvider>
        <div
          className={cn(
            'flex flex-col flex-1 overflow-hidden min-h-screen max-h-screen bg-background text-foreground font-mono',
            className,
          )}
        >
          <Header />
          <div className="flex flex-row flex-1 overflow-hidden">
            <Nav items={navItems} />
            <main className="flex flex-col flex-1 overflow-auto p-4 sm:p-8 container mx-auto no-scrollbar">
              {children}
            </main>
          </div>
          <Footer />
        </div>
      </NavProvider>
    </ThemeProvider>
  )
}
