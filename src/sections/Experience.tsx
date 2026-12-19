import { Award, Briefcase, GraduationCap } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { SpotlightSurface } from '../components/SpotlightSurface'
import type { PortfolioContent } from '../data/content'

interface ExperienceProps {
  data: PortfolioContent['trajectory']
}

export function Experience({ data }: ExperienceProps) {
  return (
    <section id="trajectory" className="section">
      <div className="container">
        <SectionHeader
          index={data.index}
          eyebrow={data.eyebrow}
          title={data.title}
          accent={data.accent}
          subtitle={data.subtitle}
        />

        <div className="trajectory-grid">
          {/* Left: Current Enterprise Experience (AutoU) */}
          <Reveal direction="left">
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                marginBottom: '1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--gold-bright)',
              }}
            >
              <Briefcase size={14} />
              {data.experienceTitle}
            </div>

            <SpotlightSurface className="experience-card">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '0.5rem 1rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--line-subtle)',
                }}
              >
                <div>
                  <h3
                    className="display-serif"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      color: 'var(--gold-champagne)',
                    }}
                  >
                    {data.experience.company}
                  </h3>
                  <p
                    style={{
                      fontSize: 'var(--text-base)',
                      fontWeight: 500,
                      color: 'var(--ink-primary)',
                      marginTop: '0.15rem',
                    }}
                  >
                    {data.experience.role}
                  </p>
                </div>

                <div style={{ textAlign: 'left' }}>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: 'var(--gold-bright)',
                    }}
                  >
                    {data.experience.period}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.78rem',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {data.experience.location}
                  </span>
                </div>
              </div>

              <p
                style={{
                  color: 'var(--ink-secondary)',
                  fontSize: 'var(--text-base)',
                  lineHeight: 1.72,
                }}
              >
                {data.experience.summary}
              </p>

              <ul className="pillar-list">
                {data.experience.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span className="pillar-list-bullet" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  paddingTop: '0.5rem',
                }}
              >
                {data.experience.stack.map((tech) => (
                  <span key={tech} className="spec-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Right: Academic & Certification Timeline */}
          <Reveal delay={100}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                marginBottom: '1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--gold-bright)',
              }}
            >
              <GraduationCap size={15} />
              {data.educationTitle}
            </div>

            <div className="timeline-list">
              {data.education.map((edu) => (
                <div key={edu.role} className="timeline-item">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--gold-primary)',
                      }}
                    >
                      {edu.institution}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {edu.period}
                    </span>
                  </div>

                  <h4
                    className="display-serif"
                    style={{
                      fontSize: '1.3rem',
                      color: 'var(--ink-primary)',
                      lineHeight: 1.2,
                    }}
                  >
                    {edu.role}
                  </h4>

                  <p
                    style={{
                      color: 'var(--ink-secondary)',
                      fontSize: 'var(--text-sm)',
                      lineHeight: 1.6,
                    }}
                  >
                    {edu.detail}
                  </p>

                  {edu.highlight && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        marginTop: '0.35rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: 'var(--gold-champagne)',
                      }}
                    >
                      <Award size={14} />
                      {edu.highlight}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Structured Technical Stack Matrix */}
        <Reveal delay={120}>
          <div style={{ marginTop: 'clamp(2.8rem, 5vw, 4rem)' }}>
            <h3
              className="display-serif"
              style={{ fontSize: 'var(--text-2xl)' }}
            >
              {data.stackTitle}
            </h3>
            <div className="stack-matrix" style={{ marginTop: '1.25rem' }}>
              {data.stackGroups.map((group) => (
                <div key={group.label} className="stack-group-card">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-bright)',
                      paddingBottom: '0.65rem',
                      borderBottom: '1px solid var(--line-subtle)',
                    }}
                  >
                    {group.label}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {group.items.map((item) => (
                      <span key={item} className="spec-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Philosophy Quote */}
        <Reveal delay={140}>
          <blockquote className="quote-band">
            <p
              className="display-italic-gold"
              style={{
                fontSize: 'clamp(1.45rem, 2.6vw, 2.2rem)',
                lineHeight: 1.3,
                maxWidth: '34ch',
              }}
            >
              {data.quote.text}
            </p>
            <cite
              style={{
                fontStyle: 'normal',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
              }}
            >
              — {data.quote.author}
            </cite>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
