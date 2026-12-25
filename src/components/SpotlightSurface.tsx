import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { useCallback, useRef } from 'react'

interface SpotlightSurfaceProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  as?: 'div' | 'article' | 'section'
}

export function SpotlightSurface({
  children,
  className = '',
  style,
  as = 'div',
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  const handlePointerMove = useCallback((e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }, [])

  const Tag = as
  return (
    <Tag
      ref={ref as never}
      onPointerMove={handlePointerMove}
      className={`spotlight-surface ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  )
}
