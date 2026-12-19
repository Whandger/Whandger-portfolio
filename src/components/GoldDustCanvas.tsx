import { useEffect, useRef } from 'react'

interface Mote {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  twinkleSpeed: number
  phase: number
  hue: number
}

/**
 * Subtle hardware-accelerated champagne gold dust canvas.
 * Automatically adapts density for mobile and disables cleanly under prefers-reduced-motion.
 */
export function GoldDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let rafId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    let pointerX = width * 0.5
    let pointerY = height * 0.35

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const count = width < 768 ? 26 : 52
    const motes: Mote[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.65 + Math.random() * 1.85,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.09 - Math.random() * 0.22,
      alpha: 0.14 + Math.random() * 0.38,
      twinkleSpeed: 0.008 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      hue: 38 + Math.random() * 8,
    }))

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX
      pointerY = e.clientY
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let time = 0
    const render = () => {
      time += 1
      ctx.clearRect(0, 0, width, height)

      // Gentle offset derived from pointer (subtle parallax without jitter)
      const driftX = (pointerX / Math.max(width, 1) - 0.5) * 0.18
      const driftY = (pointerY / Math.max(height, 1) - 0.5) * 0.1

      for (const m of motes) {
        m.x += m.vx + driftX * (m.r * 0.35)
        m.y += m.vy + driftY * (m.r * 0.25)

        if (m.y < -12) {
          m.y = height + 12
          m.x = Math.random() * width
        }
        if (m.x < -12) m.x = width + 12
        if (m.x > width + 12) m.x = -12

        const pulse = 0.55 + 0.45 * Math.sin(time * m.twinkleSpeed + m.phase)
        const currentAlpha = m.alpha * pulse

        // Soft warm bokeh halo for larger flecks
        if (m.r > 1.55) {
          const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.8)
          grad.addColorStop(0, `hsla(${m.hue}, 70%, 78%, ${currentAlpha})`)
          grad.addColorStop(1, `hsla(${m.hue}, 64%, 60%, 0)`)
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(m.x, m.y, m.r * 3.8, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = `hsla(${m.hue}, 68%, 78%, ${currentAlpha})`
          ctx.beginPath()
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.85,
      }}
    />
  )
}
