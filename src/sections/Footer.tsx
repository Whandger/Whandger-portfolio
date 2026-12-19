import { ArrowUp } from 'lucide-react'
import type { PortfolioContent } from '../data/content'
import { PROFILE_LINKS } from '../data/content'

interface FooterProps {
  data: PortfolioContent['footer']
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ data }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <span className="brand-monogram" aria-hidden="true">
            W
          </span>
          <div>
            <div
              className="display-serif"
              style={{
                fontSize: '1.15rem',
                color: 'var(--ink-primary)',
                fontWeight: 600,
              }}
            >
              {PROFILE_LINKS.name}
            </div>
            <p
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--ink-muted)',
              }}
            >
              {data.tagline}
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--ink-muted)',
            }}
          >
            © {CURRENT_YEAR} {data.rights}
          </span>

          <a
            id="footer-back-to-top"
            href="#top"
            className="btn-outline-gold"
            style={{
              minHeight: 40,
              padding: '0.45rem 0.95rem',
              fontSize: '0.78rem',
            }}
          >
            <ArrowUp size={14} />
            {data.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
