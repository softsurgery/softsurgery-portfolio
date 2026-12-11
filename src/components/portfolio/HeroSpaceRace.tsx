'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface Star3D {
  x: number
  y: number
  z: number
  pz: number
  temp: string
  size: number
}

const STAR_TEMPS = ['#ffffff', '#dbeafe', '#fef3c7', '#e0e7ff', '#fce7f3', '#bae6fd']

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

    let width = 600
    let height = 460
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

    const NUM_STARS = 2200
    const MAX_Z = 1000
    const stars: Star3D[] = Array.from({ length: NUM_STARS }, (_, i) => {
      const s1 = Math.sin(i * 12.9898) * 43758.5453
      const s2 = Math.sin(i * 78.233) * 43758.5453
      const s3 = Math.sin(i * 45.164) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const r2 = s2 - Math.floor(s2)
      const r3 = s3 - Math.floor(s3)
      const z = 25 + r3 * (MAX_Z - 25)
      return {
        x: (r1 - 0.5) * 2800,
        y: (r2 - 0.5) * 1800,
        z,
        pz: z,
        temp: STAR_TEMPS[i % STAR_TEMPS.length],
        size: 0.55 + (i % 4) * 0.4,
      }
    })

    let last = performance.now()
    let elapsed = 0

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!reduced) elapsed += dt

      const camOffsetX = reduced ? 0 : Math.sin(elapsed * 0.38) * 28
      const camOffsetY = reduced ? 0 : Math.cos(elapsed * 0.52) * 16
      const cx = width * 0.5 + camOffsetX
      const cy = height * 0.5 + camOffsetY

      // 1. Deep space background
      ctx.fillStyle = '#04060c'
      ctx.fillRect(0, 0, width, height)

      // 2. Subtle volumetric nebulae
      const neb1 = ctx.createRadialGradient(
        width * 0.35 + camOffsetX * 0.3,
        height * 0.38 + camOffsetY * 0.3,
        10,
        width * 0.35 + camOffsetX * 0.3,
        height * 0.38 + camOffsetY * 0.3,
        width * 0.58,
      )
      neb1.addColorStop(0, 'rgba(37, 99, 235, 0.16)')
      neb1.addColorStop(0.5, 'rgba(30, 58, 138, 0.06)')
      neb1.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = neb1
      ctx.fillRect(0, 0, width, height)

      const neb2 = ctx.createRadialGradient(
        width * 0.72 + camOffsetX * 0.25,
        height * 0.6 + camOffsetY * 0.25,
        10,
        width * 0.72 + camOffsetX * 0.25,
        height * 0.6 + camOffsetY * 0.25,
        width * 0.5,
      )
      neb2.addColorStop(0, 'rgba(139, 92, 246, 0.12)')
      neb2.addColorStop(0.55, 'rgba(236, 72, 153, 0.04)')
      neb2.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = neb2
      ctx.fillRect(0, 0, width, height)

      // 3. Dense 3D radial warp starfield rushing past
      const focal = Math.min(width, height) * 0.75
      const speed = 360

      for (let i = 0; i < stars.length; i++) {
        const st = stars[i]
        st.pz = st.z
        if (!reduced) {
          st.z -= speed * dt
          if (st.z <= 10) {
            st.z = MAX_Z
            st.pz = MAX_Z
          }
        }

        const sx = cx + (st.x / st.z) * focal
        const sy = cy + (st.y / st.z) * focal
        const px = cx + (st.x / st.pz) * focal
        const py = cy + (st.y / st.pz) * focal

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue

        const depthRatio = 1 - st.z / MAX_Z
        ctx.strokeStyle = st.temp
        ctx.globalAlpha = Math.min(1, 0.14 + depthRatio * 0.92)
        ctx.lineWidth = Math.max(0.55, st.size * (0.35 + depthRatio * 1.45))
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(sx, sy)
        ctx.stroke()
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
    <div
      ref={containerRef}
      className="relative h-full min-h-[340px] w-full overflow-hidden bg-[#04060c]"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="First-person warp view through deep space stars"
      />
    </div>
  )
}
