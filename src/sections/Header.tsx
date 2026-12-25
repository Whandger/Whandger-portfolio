import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Locale, PortfolioContent } from '../data/content'
import { PROFILE_LINKS } from '../data/content'

interface HeaderProps {
  locale: Locale
  onLocaleChange: (next: Locale) => void
  nav: PortfolioContent['nav']
}

const NAV_IDS = [
  'adaptability',
  'rune-legacy',
  'projects',
  'trajectory',
  'contact',
] as const

export function Header({ locale, onLocaleChange, nav }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(
      Boolean,
    ) as HTMLElement[]
    if (!sections.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px' },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!drawerOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [drawerOpen])

  const links = [
    { id: 'adaptability', label: nav.adaptability },
    { id: 'rune-legacy', label: nav.runeLegacy },
    { id: 'projects', label: nav.projects },
    { id: 'trajectory', label: nav.trajectory },
    { id: 'contact', label: nav.contact },
  ]

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            id="brand-home-link"
            href="#top"
            className="brand-mark"
            aria-label={PROFILE_LINKS.name}
          >
            <span className="brand-monogram" aria-hidden="true">
              W
            </span>
            <span className="brand-text">
              <span className="brand-name">{PROFILE_LINKS.shortName}</span>
              <span className="brand-sub">Wolffenbüttel</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {links.map((item) => (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={`#${item.id}`}
                className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div
              className="lang-switch"
              role="group"
              aria-label="Language selector"
            >
              <button
                id="lang-btn-pt"
                type="button"
                onClick={() => onLocaleChange('pt')}
                className={`lang-btn ${locale === 'pt' ? 'is-active' : ''}`}
                aria-pressed={locale === 'pt'}
              >
                PT
              </button>
              <button
                id="lang-btn-en"
                type="button"
                onClick={() => onLocaleChange('en')}
                className={`lang-btn ${locale === 'en' ? 'is-active' : ''}`}
                aria-pressed={locale === 'en'}
              >
                EN
              </button>
            </div>

            <a
              id="header-cta-contact"
              href="#contact"
              className="btn-gold header-cta"
            >
              {nav.cta}
              <ArrowUpRight size={15} />
            </a>

            <button
              id="mobile-menu-toggle"
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label={nav.menuOpen}
              aria-expanded={drawerOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span className="brand-monogram" aria-hidden="true">
                  W
                </span>
                <button
                  id="mobile-menu-close"
                  type="button"
                  className="mobile-menu-btn"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={nav.menuClose}
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="mobile-drawer-nav" aria-label="Menu mobile">
                {links.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`mobile-drawer-link ${activeId === item.id ? 'is-active' : ''}`}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--gold-antique)',
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <a
                href="#contact"
                className="btn-gold"
                onClick={() => setDrawerOpen(false)}
                style={{ width: '100%' }}
              >
                {nav.cta}
                <ArrowUpRight size={16} />
              </a>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--ink-muted)',
                  textAlign: 'center',
                }}
              >
                {PROFILE_LINKS.email}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
