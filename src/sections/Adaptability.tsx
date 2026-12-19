import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { SpotlightSurface } from '../components/SpotlightSurface'
import type { PortfolioContent } from '../data/content'
import { PROFILE_LINKS } from '../data/content'

interface AdaptabilityProps {
  data: PortfolioContent['adaptability']
}

export function Adaptability({ data }: AdaptabilityProps) {
  const [activeId, setActiveId] = useState(data.pillars[0].id)
  const active =
    data.pillars.find((p) => p.id === activeId) ?? data.pillars[0]

  return (
    <section id="adaptability" className="section">
      <div className="container">
        <SectionHeader
          index={data.index}
          eyebrow={data.eyebrow}
          title={data.title}
          accent={data.accent}
          subtitle={data.subtitle}
        />

        <div className="adaptability-layout">
          {/* Left: Luxury Sculptural Visual + Process Steps + Direct Client Callout */}
          <Reveal direction="left">
            <SpotlightSurface className="adapt-visual-card">
              <div className="adapt-visual-frame">
                <img
                  src={PROFILE_LINKS.aiAgentsVisual}
                  alt={data.visualCaption}
                  loading="lazy"
                />
                <div className="adapt-visual-overlay">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-bright)',
                    }}
                  >
                    {data.visualCaption}
                  </span>
                  <span
                    className="display-serif"
                    style={{
                      fontSize: 'var(--text-xl)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {data.visualSubcaption}
                  </span>
                </div>
              </div>

              <div className="adapt-process-strip">
                {data.processSteps.map((step) => (
                  <div key={step.num} className="adapt-process-item">
                    <span className="adapt-process-num">{step.num}</span>
                    <span>
                      <strong style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
                        {step.title}
                      </strong>{' '}
                      — {step.detail}
                    </span>
                  </div>
                ))}
              </div>

              <div className="adapt-invite-footer">
                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: 'var(--text-sm)',
                    lineHeight: 1.65,
                  }}
                >
                  {data.inviteLine}
                </p>
                <a
                  id="adaptability-invite-cta"
                  href="#contact"
                  className="btn-gold"
                  style={{ alignSelf: 'flex-start' }}
                >
                  {data.inviteCta}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Right: Interactive 4-Pillar Capability Studio */}
          <Reveal delay={120}>
            <div
              className="pillar-tabs"
              role="tablist"
              aria-label={data.deliverablesTitle}
            >
              {data.pillars.map((pillar) => {
                const isSelected = pillar.id === active.id
                return (
                  <button
                    key={pillar.id}
                    id={`pillar-tab-${pillar.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(pillar.id)}
                    className={`pillar-tab ${isSelected ? 'is-active' : ''}`}
                  >
                    <span className="pillar-tab-index">{pillar.index}</span>
                    <span>{pillar.tabLabel}</span>
                  </button>
                )
              })}
            </div>

            <SpotlightSurface>
              <div
                key={active.id}
                role="tabpanel"
                aria-labelledby={`pillar-tab-${active.id}`}
                className="pillar-panel"
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-primary)',
                    }}
                  >
                    {data.deliverablesTitle}
                  </span>
                  <h3
                    className="display-serif"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.35rem',
                    }}
                  >
                    {active.title}
                  </h3>
                </div>

                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: 'var(--text-base)',
                    lineHeight: 1.7,
                  }}
                >
                  {active.summary}
                </p>

                <ul className="pillar-list">
                  {active.deliverables.map((item) => (
                    <li key={item}>
                      <span className="pillar-list-bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {active.stack.map((tech) => (
                    <span key={tech} className="spec-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="pillar-proof">{active.proofLabel}</p>
              </div>
            </SpotlightSurface>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
