import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { useEffect } from 'react'

export interface LightboxItem {
  id: string
  src: string
  title: string
  caption: string
  kind: 'animated' | 'screenshot' | 'concept'
  tag: string
}

interface LightboxProps {
  items: LightboxItem[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
  labels: {
    close: string
    previous: string
    next: string
    animatedBadge: string
    screenshotBadge: string
    conceptBadge: string
  }
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  labels,
}: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined

  useEffect(() => {
    if (!isOpen || activeIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length)
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, activeIndex, items.length, onClose, onNavigate])

  if (!isOpen || activeIndex === null) return null
  const current = items[activeIndex]

  return (
    <div
      id="media-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(6, 5, 4, 0.94)',
        backdropFilter: 'blur(18px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 'clamp(1rem, 3vw, 2.25rem)',
        animation: 'panelFadeIn 220ms var(--ease-luxury) both',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(100%, 1080px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--gold-bright)',
                letterSpacing: '0.14em',
              }}
            >
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.24rem 0.65rem',
                borderRadius: '3px',
                border: '1px solid var(--line-medium)',
                background: 'hsla(39, 51%, 56%, 0.14)',
                color: 'var(--gold-champagne)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {current.kind === 'animated' && <Sparkles size={12} />}
              {current.kind === 'animated'
                ? labels.animatedBadge
                : current.kind === 'concept'
                  ? labels.conceptBadge
                  : labels.screenshotBadge}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--ink-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {current.tag}
            </span>
          </div>

          <button
            id="lightbox-close-btn"
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid var(--line-medium)',
              background: 'hsla(34, 16%, 10%, 0.9)',
              color: 'var(--ink-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'border-color 220ms ease, color 220ms ease',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Media frame */}
        <div
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--line-medium)',
            background: '#050404',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 'clamp(240px, 42dvh, 420px)',
            maxHeight: '68dvh',
            boxShadow: '0 30px 90px rgba(0,0,0,0.85)',
          }}
        >
          <img
            key={current.id}
            src={current.src}
            alt={current.title}
            style={{
              width: '100%',
              maxHeight: '68dvh',
              objectFit: 'contain',
              animation: 'panelFadeIn 280ms var(--ease-luxury) both',
            }}
          />

          <button
            id="lightbox-prev-btn"
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + items.length) % items.length)
            }
            aria-label={labels.previous}
            style={{
              position: 'absolute',
              left: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid var(--line-medium)',
              background: 'rgba(10, 8, 6, 0.78)',
              color: 'var(--gold-champagne)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(8px)',
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <button
            id="lightbox-next-btn"
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label={labels.next}
            style={{
              position: 'absolute',
              right: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1px solid var(--line-medium)',
              background: 'rgba(10, 8, 6, 0.78)',
              color: 'var(--gold-champagne)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(8px)',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Caption */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.3rem',
            paddingInline: '0.25rem',
          }}
        >
          <h3
            className="display-serif"
            style={{ fontSize: 'var(--text-xl)', color: 'var(--gold-champagne)' }}
          >
            {current.title}
          </h3>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
            {current.caption}
          </p>
        </div>
      </div>
    </div>
  )
}
