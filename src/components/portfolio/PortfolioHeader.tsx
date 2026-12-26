'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronRight, Menu } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { ThemeSwitcher } from '@/components/ui/theme-switcher'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SECTIONS } from './portfolio-utils'

interface PortfolioHeaderProps {
  handle: string
  displayName: string
  contactEmail?: string
  mobileNavOpen: boolean
  onMobileNavOpenChange: (open: boolean) => void
  onScrollToSection: (id: string) => void
}

export function PortfolioHeader({
  handle,
  displayName,
  contactEmail,
  mobileNavOpen,
  onMobileNavOpenChange,
  onScrollToSection,
}: PortfolioHeaderProps) {
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-30 h-[44px] border-b border-border bg-background/95 backdrop-blur-md lg:h-[50px]">
      <div className="flex h-full items-center justify-between px-4 lg:px-7">
        <button
          onClick={() => onScrollToSection('overview')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="Back to top"
        >
          <span className="text-sm font-semibold tracking-tight">{handle}</span>
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {SECTIONS.map((section) => {
            const letters = section.label.split('').map((char, idx) => (
              <span
                key={idx}
                className="brik-nav-flip-letter"
                style={{ animationDelay: `${idx * 32}ms` }}
              >
                {char}
              </span>
            ))

            if (section.href) {
              return (
                <Link
                  key={section.id}
                  href={section.href}
                  className="brik-nav-flip cursor-pointer text-[13px] font-medium text-foreground/85 transition-colors hover:text-signal"
                >
                  {letters}
                </Link>
              )
            }

            return (
              <button
                key={section.id}
                onClick={() => onScrollToSection(section.id)}
                className="brik-nav-flip cursor-pointer text-[13px] font-medium text-foreground/85 transition-colors hover:text-signal"
              >
                {letters}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-4">
          {/* <ThemeSwitcher
            value={(theme as 'light' | 'dark' | 'system') ?? 'dark'}
            onChange={setTheme}
            defaultValue="dark"
          /> */}
          {contactEmail && (
            <Button
              asChild
              size="sm"
              className="group hidden h-8 rounded-[3px] bg-signal px-3.5 text-xs font-medium text-signal-foreground hover:bg-signal/90 sm:inline-flex"
            >
              <a href={`mailto:${contactEmail}`}>
                Let&apos;s talk <ArrowUpRight className="brik-send-arrow ml-1 size-3.5" />
              </a>
            </Button>
          )}
          <Sheet open={mobileNavOpen} onOpenChange={onMobileNavOpenChange}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 md:hidden"
                aria-label="Open navigation"
              >
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent className="border-border bg-background p-5 sm:p-6">
              <SheetHeader className="p-0">
                <SheetTitle>{displayName}</SheetTitle>
                <SheetDescription>Portfolio navigation</SheetDescription>
              </SheetHeader>
              <div className="grid gap-1 border-t border-border pt-3">
                {SECTIONS.map((section) =>
                  section.href ? (
                    <Link
                      key={section.id}
                      href={section.href}
                      onClick={() => onMobileNavOpenChange(false)}
                      className="flex items-center justify-between border-b border-border py-3 text-left text-sm font-medium hover:text-signal"
                    >
                      <span>{section.label}</span>
                      <ChevronRight className="size-4 text-muted-foreground" />
                    </Link>
                  ) : (
                    <button
                      key={section.id}
                      onClick={() => onScrollToSection(section.id)}
                      className="flex items-center justify-between border-b border-border py-3 text-left text-sm font-medium hover:text-signal"
                    >
                      <span>{section.label}</span>
                      <ChevronRight className="size-4 text-muted-foreground" />
                    </button>
                  ),
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
