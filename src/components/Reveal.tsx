import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'scale'
  className?: string
  style?: CSSProperties
}

function shouldRevealImmediately(): boolean {
  if (typeof window === 'undefined') return true
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  )
}

export function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  style,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(shouldRevealImmediately)

  useEffect(() => {
    if (shouldRevealImmediately()) return
    const el = ref.current
    if (!el) return

    let revealed = false
    const revealNow = () => {
      if (revealed) return
      revealed = true
      setVisible(true)
      observer.disconnect()
      window.removeEventListener('scroll', checkViewport)
    }

    const checkViewport = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight + 24 && rect.bottom >= -24) {
        revealNow()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            revealNow()
            break
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -16px 0px' },
    )

    observer.observe(el)
    window.addEventListener('scroll', checkViewport, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', checkViewport)
    }
  }, [])

  return (
    <div
      ref={ref}
      data-direction={direction}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </div>
  )
}
