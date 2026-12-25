import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import type { PortfolioContent } from '../data/content'
import { PROFILE_LINKS } from '../data/content'

interface HeroProps {
  data: PortfolioContent['hero']
}

export function Hero({ data }: HeroProps) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-ambient-arc" aria-hidden="true" />

      <div className="container">
        <div className="hero-grid">
          {/* Editorial Copy */}
          <div className="hero-copy">
            <div className="hero-stagger-1">
              <span className="eyebrow">{data.eyebrow}</span>
            </div>

            <h1 className="hero-title hero-stagger-2">
              {data.headlineStart}{' '}
              <span className="display-italic-gold">{data.headlineGold}</span>,{' '}
              {data.headlineEnd}
            </h1>

            <p className="hero-lead hero-stagger-3">{data.lead}</p>

            <div className="hero-cta-row hero-stagger-4">
              <a
                id="hero-primary-cta"
                href="#contact"
                className="btn-gold"
              >
                {data.primaryCta}
                <ArrowRight size={16} />
              </a>
              <a
                id="hero-secondary-cta"
                href="#rune-legacy"
                className="btn-outline-gold"
              >
                <Sparkles size={15} />
                {data.secondaryCta}
              </a>
            </div>

            <div className="hero-meta-bar hero-stagger-5">
              <span className="hero-meta-item">
                <span className="hero-meta-dot" aria-hidden="true" />
                {data.availability}
              </span>
              <span className="hero-meta-item">
                <MapPin size={13} style={{ color: 'var(--gold-primary)' }} />
                {data.location}
              </span>
            </div>
          </div>

          {/* Framed Executive Portrait */}
          <div className="hero-portrait-wrap hero-stagger-3">
            <div className="portrait-frame">
              <span
                className="portrait-corner portrait-corner--tl"
                aria-hidden="true"
              />
              <span
                className="portrait-corner portrait-corner--br"
                aria-hidden="true"
              />
              <div className="portrait-image-box">
                <img
                  src={PROFILE_LINKS.portrait}
                  alt={PROFILE_LINKS.name}
                  width={1100}
                  height={1375}
                  fetchPriority="high"
                />
                <div className="portrait-plate">
                  <span className="portrait-plate-name">{data.portraitRole}</span>
                  <span className="portrait-plate-meta">{data.portraitMeta}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Credentials Strip */}
        <div className="hero-metrics hero-stagger-5">
          {data.metrics.map((metric) => (
            <div key={metric.label} className="hero-metric-card">
              <span className="hero-metric-val">{metric.value}</span>
              <span className="hero-metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Kinetic Gold Marquee */}
      <div className="gold-marquee" aria-hidden="true">
        <div className="gold-marquee-track">
          {[...data.marqueeItems, ...data.marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="gold-marquee-item">
              {item}
              <span className="gold-marquee-diamond" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
