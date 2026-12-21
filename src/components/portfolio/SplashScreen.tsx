'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/utils'

gsap.registerPlugin(useGSAP)

interface SplashScreenProps {
  displayName: string
  onComplete?: () => void
  className?: string
}

export function SplashScreen({ displayName, onComplete, className }: SplashScreenProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const dismissedRef = useRef(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!visible) return
    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    return () => {
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
    }
  }, [visible])

  const finish = useCallback(() => {
    if (dismissedRef.current) return
    dismissedRef.current = true
    setVisible(false)
    onComplete?.()
  }, [onComplete])

  const skip = useCallback(() => {
    if (dismissedRef.current) return
    timelineRef.current?.kill()
    const overlay = overlayRef.current
    if (!overlay) {
      finish()
      return
    }
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.out',
      onComplete: finish,
    })
  }, [finish])

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finish()
        return
      }

      const tl = gsap.timeline({ onComplete: finish })
      timelineRef.current = tl

      tl.from('[data-splash="name"]', {
        y: 12,
        opacity: 0,
        duration: 0.4,
        ease: 'power3.out',
      })
        .to(
          '[data-splash="bar"]',
          {
            scaleX: 1,
            duration: 0.6,
            ease: 'power2.inOut',
          },
          '-=0.15',
        )
        .to(overlayRef.current, {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
          delay: 0.1,
        })
    },
    { scope: overlayRef },
  )

  if (!visible) return null

  const nameWords = displayName.trim().split(/\s+/)
  const lastWord = nameWords.length > 1 ? nameWords.pop() : null
  const leadingName = nameWords.join(' ')

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label={`Loading ${displayName} portfolio`}
      onClick={skip}
      className={cn(
        'fixed inset-0 z-[60] flex cursor-pointer items-center justify-center bg-background px-6 text-foreground select-none',
        className,
      )}
    >
      <div className="w-full max-w-xs space-y-4 text-center">
        <p data-splash="name" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {leadingName && <span>{leadingName} </span>}
          {lastWord && <span className="text-signal">{lastWord}</span>}
        </p>
        <div className="mx-auto h-[2px] w-full overflow-hidden bg-border" aria-hidden="true">
          <div data-splash="bar" className="h-full w-full origin-left scale-x-0 bg-signal" />
        </div>
      </div>
    </div>
  )
}
