import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { SpotlightSurface } from '../components/SpotlightSurface'
import type { PortfolioContent, ProjectCategory } from '../data/content'

interface ProjectsProps {
  data: PortfolioContent['projects']
}

export function Projects({ data }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all')

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return data.featured
    return data.featured.filter((project) => project.category === filter)
  }, [data.featured, filter])

  return (
    <section id="projects" className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <SectionHeader
            index={data.index}
            eyebrow={data.eyebrow}
            title={data.title}
            accent={data.accent}
            subtitle={data.subtitle}
          />
        </div>

        {/* Category Filter */}
        <Reveal delay={60} style={{ marginBottom: '1.8rem' }}>
          <div
            className="filter-pills"
            role="group"
            aria-label="Project category filter"
          >
            {data.filters.map((item) => (
              <button
                key={item.id}
                id={`projects-filter-${item.id}`}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`filter-pill ${filter === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Featured Editorial Grid */}
        <div className="projects-grid" data-filtered={filter}>
          {visibleProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 70}
              className={`project-card-slot ${project.spanWide ? 'project-card-slot--wide' : ''}`}
            >
              <SpotlightSurface as="article" className="project-card">
                <div className="project-cover">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="project-cover-overlay">
                    {project.badge ? (
                      <span className="project-badge">{project.badge}</span>
                    ) : (
                      <span />
                    )}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--gold-champagne)',
                        background: 'rgba(8, 7, 6, 0.72)',
                        padding: '0.24rem 0.55rem',
                        borderRadius: '3px',
                        border: '1px solid var(--line-subtle)',
                      }}
                    >
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="project-body">
                  <div className="project-meta-row">
                    <span>{project.categoryLabel}</span>
                  </div>

                  <h3
                    className="display-serif"
                    style={{
                      fontSize: 'var(--text-xl)',
                      lineHeight: 1.15,
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      color: 'var(--ink-secondary)',
                      fontSize: 'var(--text-sm)',
                      lineHeight: 1.68,
                    }}
                  >
                    {project.summary}
                  </p>

                  <ul className="pillar-list" style={{ gap: '0.52rem' }}>
                    {project.highlights.map((bullet) => (
                      <li key={bullet} style={{ fontSize: '0.83rem' }}>
                        <span
                          className="pillar-list-bullet"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.4rem',
                      paddingTop: '0.2rem',
                    }}
                  >
                    {project.stack.map((tech) => (
                      <span key={tech} className="spec-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link project-action-link--primary"
                      >
                        <ExternalLink size={14} />
                        {data.liveCta}
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link"
                      >
                        <Code2 size={14} />
                        {data.codeCta}
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.secondaryRepoUrl && (
                      <a
                        href={project.secondaryRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link"
                      >
                        <Code2 size={14} />
                        {project.secondaryRepoLabel ?? 'Backend'}
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.statusNote && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          minHeight: 40,
                          padding: '0.45rem 0.9rem',
                          borderRadius: 'var(--radius-xs)',
                          border: '1px solid var(--line-medium)',
                          background: 'hsla(40, 48%, 52%, 0.1)',
                          color: 'var(--gold-champagne)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.74rem',
                          letterSpacing: '0.04em',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: 'var(--gold-bright)',
                            boxShadow: '0 0 8px hsla(42, 72%, 66%, 0.75)',
                          }}
                        />
                        {project.statusNote}
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightSurface>
            </Reveal>
          ))}
        </div>

        {/* Engineering Archive Ledger */}
        <Reveal delay={100} className="archive-block">
          <div>
            <h3
              className="display-serif"
              style={{ fontSize: 'var(--text-2xl)' }}
            >
              {data.archiveTitle}
            </h3>
            <p
              style={{
                color: 'var(--ink-secondary)',
                fontSize: 'var(--text-sm)',
                marginTop: '0.35rem',
                maxWidth: '58ch',
              }}
            >
              {data.archiveSubtitle}
            </p>
          </div>

          <div className="archive-ledger">
            {data.archive.map((item) => (
              <div key={item.id} className="archive-row">
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-primary)',
                    }}
                  >
                    {item.year} · {item.domain}
                  </span>
                  <h4
                    className="display-serif"
                    style={{
                      fontSize: '1.38rem',
                      color: 'var(--ink-primary)',
                      marginTop: '0.18rem',
                    }}
                  >
                    {item.title}
                  </h4>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                  }}
                >
                  <p
                    style={{
                      color: 'var(--ink-secondary)',
                      fontSize: 'var(--text-sm)',
                      lineHeight: 1.6,
                    }}
                  >
                    {item.summary}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
                    {item.stack.map((tech) => (
                      <span key={tech} className="spec-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-link project-action-link--primary"
                    >
                      <ExternalLink size={14} />
                      {data.liveCta}
                    </a>
                  )}
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-link"
                  >
                    <Code2 size={14} />
                    {data.codeCta}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
