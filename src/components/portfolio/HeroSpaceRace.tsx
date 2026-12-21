'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface FallingStar {
  x: number
  y: number
  vx: number
  vy: number
  length: number
  size: number
  alpha: number
  color: string
}

interface AmbientStar {
  x: number
  y: number
  size: number
  phase: number
  speed: number
  color: string
}

const STAR_COLORS = ['#ffffff', '#dbeafe', '#fef3c7', '#bae6fd', '#e0e7ff', '#fce7f3']

export function HeroSpaceRace() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = mq.matches
    const onMq = (e: MediaQueryListEvent) => {
      reduced = e.matches
    }
    mq.addEventListener('change', onMq)

    let width = 800
    let height = 540
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(300, Math.floor(rect.width))
      height = Math.max(300, Math.floor(rect.height))
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const rand = (seed: number) => {
      const s = Math.sin(seed * 12.9898) * 43758.5453
      return s - Math.floor(s)
    }

    // Distant twinkling starfield
    const ambientStars: AmbientStar[] = Array.from({ length: 240 }, (_, i) => ({
      x: rand(i + 1),
      y: rand(i + 501),
      size: 0.6 + rand(i + 1001) * 1.4,
      phase: rand(i + 1501) * Math.PI * 2,
      speed: 0.8 + rand(i + 2001) * 2.2,
      color: STAR_COLORS[i % STAR_COLORS.length],
    }))

    // Falling stars / meteors
    const spawnFallingStar = (i: number, randomY: boolean): FallingStar => {
      const speedScale = 190 + rand(i * 7.1 + 3) * 320
      const angle = Math.PI * 0.62 + (rand(i * 3.7 + 9) - 0.5) * 0.08 // ~112deg diagonal down-left
      return {
        x: rand(i * 11.3 + 5) * (width * 1.35),
        y: randomY ? rand(i * 13.7 + 2) * height : -40 - rand(i * 5.9) * 180,
        vx: Math.cos(angle) * speedScale,
        vy: Math.sin(angle) * speedScale,
        length: 26 + rand(i * 17.3 + 1) * 75,
        size: 0.9 + rand(i * 19.1 + 4) * 1.5,
        alpha: 0.35 + rand(i * 23.7 + 8) * 0.65,
        color: STAR_COLORS[i % STAR_COLORS.length],
      }
    }

    const fallingStars: FallingStar[] = Array.from({ length: 85 }, (_, i) =>
      spawnFallingStar(i, true),
    )

    let last = performance.now()
    let elapsed = 0

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!reduced) elapsed += dt

      // 1. Deep night-space sky
      ctx.fillStyle = '#04060c'
      ctx.fillRect(0, 0, width, height)

      // 2. Subtle volumetric nebulae
      const neb1 = ctx.createRadialGradient(
        width * 0.32,
        height * 0.36,
        10,
        width * 0.32,
        height * 0.36,
        width * 0.58,
      )
      neb1.addColorStop(0, 'rgba(37, 99, 235, 0.16)')
      neb1.addColorStop(0.5, 'rgba(30, 58, 138, 0.06)')
      neb1.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = neb1
      ctx.fillRect(0, 0, width, height)

      const neb2 = ctx.createRadialGradient(
        width * 0.74,
        height * 0.58,
        10,
        width * 0.74,
        height * 0.58,
        width * 0.5,
      )
      neb2.addColorStop(0, 'rgba(139, 92, 246, 0.13)')
      neb2.addColorStop(0.55, 'rgba(56, 189, 248, 0.05)')
      neb2.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = neb2
      ctx.fillRect(0, 0, width, height)

      // 3. Twinkling background stars
      for (const s of ambientStars) {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase))
        ctx.globalAlpha = twinkle * 0.8
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x * width, s.y * height, s.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // 4. Falling stars with glowing trails
      for (let i = 0; i < fallingStars.length; i++) {
        const st = fallingStars[i]
        if (!reduced) {
          st.x += st.vx * dt
          st.y += st.vy * dt
          if (st.y > height + 80 || st.x < -120) {
            st.x = Math.random() * (width * 1.35)
            st.y = -40 - Math.random() * 140
          }
        }

        const norm = Math.hypot(st.vx, st.vy) || 1
        const tx = st.x - (st.vx / norm) * st.length
        const ty = st.y - (st.vy / norm) * st.length

        const grad = ctx.createLinearGradient(tx, ty, st.x, st.y)
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)')
        grad.addColorStop(0.7, st.color)
        grad.addColorStop(1, '#ffffff')

        ctx.globalAlpha = st.alpha
        ctx.strokeStyle = grad
        ctx.lineWidth = st.size
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(st.x, st.y)
        ctx.stroke()

        // Bright head
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(st.x, st.y, st.size * 0.9, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const tickFn = () => renderFrame(performance.now())
    gsap.ticker.add(tickFn)
    renderFrame(performance.now())

    return () => {
      gsap.ticker.remove(tickFn)
      ro.disconnect()
      mq.removeEventListener('change', onMq)
    }
  }, [])

  return (
    <div ref={containerRef} className="h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
