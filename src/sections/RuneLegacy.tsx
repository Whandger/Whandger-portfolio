import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  Maximize2,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { AnimatedCounter } from '../components/AnimatedCounter'
import type { LightboxItem } from '../components/Lightbox'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { SpotlightSurface } from '../components/SpotlightSurface'
import type { PortfolioContent } from '../data/content'
import { PROFILE_LINKS } from '../data/content'

interface RuneLegacyProps {
  data: PortfolioContent['runeLegacy']
  onOpenMedia: (items: LightboxItem[], startIndex: number) => void
}

type MediaFilter = 'all' | 'animated' | 'screenshot'

const INITIAL_GALLERY_COUNT = 6

export function RuneLegacy({ data, onOpenMedia }: RuneLegacyProps) {
  const [chapterId, setChapterId] = useState(data.chapters[0].id)
  const [activeStageMediaId, setActiveStageMediaId] = useState<string | null>(
    null,
  )
  const [galleryFilter, setGalleryFilter] = useState<MediaFilter>('all')
  const [galleryExpanded, setGalleryExpanded] = useState(false)

  const mediaById = useMemo(() => {
    const map = new Map<string, LightboxItem>()
    for (const item of data.media) {
      map.set(item.id, item)
    }
    return map
  }, [data.media])

  const chapter =
    data.chapters.find((c) => c.id === chapterId) ?? data.chapters[0]

  const chapterMediaIds = [
    chapter.featuredMediaId,
    ...chapter.secondaryMediaIds,
  ]
  const currentStageId =
    activeStageMediaId && chapterMediaIds.includes(activeStageMediaId)
      ? activeStageMediaId
      : chapter.featuredMediaId
  const stageMedia =
    mediaById.get(currentStageId) ?? data.media[0]

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'all') return data.media
    if (galleryFilter === 'animated') {
      return data.media.filter((item) => item.kind === 'animated')
    }
    return data.media.filter((item) => item.kind !== 'animated')
  }, [data.media, galleryFilter])

  const visibleGallery = galleryExpanded
    ? filteredGallery
    : filteredGallery.slice(0, INITIAL_GALLERY_COUNT)

  const openFullGalleryAt = (mediaId: string) => {
    const idx = data.media.findIndex((m) => m.id === mediaId)
    onOpenMedia(data.media, idx >= 0 ? idx : 0)
  }

  return (
    <section id="rune-legacy" className="section rune-section">
      <div className="container">
        <SectionHeader
          index={data.index}
          eyebrow={data.eyebrow}
          title={data.title}
          accent={data.accent}
        />

        {/* Flagship Identity Banner */}
        <Reveal>
          <SpotlightSurface className="rune-hero-banner">
            <div className="rune-identity">
              <div className="rune-emblem">
                <img
                  src={PROFILE_LINKS.modIcon}
                  alt="Rune Legacy Emblem"
                  loading="lazy"
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                  flex: '1 1 280px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {data.versionTag}
                </span>
                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: 'var(--text-base)',
                    lineHeight: 1.72,
                    maxWidth: '66ch',
                  }}
                >
                  {data.lead}
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                alignItems: 'center',
              }}
            >
              <a
                id="rune-curseforge-cta"
                href={PROFILE_LINKS.curseforge}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <ExternalLink size={15} />
                {data.curseforgeCta}
              </a>
              <a
                id="rune-github-cta"
                href={PROFILE_LINKS.runeLegacyRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                <Code2 size={16} />
                {data.githubCta}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </SpotlightSurface>
        </Reveal>

        {/* Animated Metrics Strip */}
        <Reveal delay={80}>
          <div className="rune-stats-grid">
            {data.stats.map((stat) => (
              <div key={stat.id} className="rune-stat-cell">
                <span className="rune-stat-value">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </span>
                <span className="rune-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Interactive Chapter Selector */}
        <Reveal delay={120}>
          <div
            className="rune-chapter-tabs"
            role="tablist"
            aria-label="Rune Legacy Chapters"
          >
            {data.chapters.map((item) => {
              const isSelected = item.id === chapter.id
              return (
                <button
                  key={item.id}
                  id={`rune-chapter-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setChapterId(item.id)
                    setActiveStageMediaId(item.featuredMediaId)
                  }}
                  className={`rune-chapter-btn ${isSelected ? 'is-active' : ''}`}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontStyle: 'italic',
                      color: 'var(--gold-bright)',
                    }}
                  >
                    {item.index}.
                  </span>
                  <span>{item.tab}</span>
                </button>
              )
            })}
          </div>

          {/* Theatrical Stage */}
          <SpotlightSurface>
            <div
              key={chapter.id}
              role="tabpanel"
              aria-labelledby={`rune-chapter-tab-${chapter.id}`}
              className="rune-stage"
            >
              {/* Left: Main Visual + Chapter Thumbnails */}
              <div>
                <div
                  className="rune-stage-media"
                  onClick={() => openFullGalleryAt(stageMedia.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${data.openFullscreen}: ${stageMedia.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      openFullGalleryAt(stageMedia.id)
                    }
                  }}
                >
                  <span className="media-kind-badge">
                    {stageMedia.kind === 'animated' && <Sparkles size={11} />}
                    {stageMedia.kind === 'animated'
                      ? data.animatedBadge
                      : stageMedia.kind === 'concept'
                        ? data.conceptBadge
                        : data.screenshotBadge}
                  </span>
                  <img
                    key={stageMedia.id}
                    src={stageMedia.src}
                    alt={stageMedia.title}
                  />
                  <span className="media-expand-hint">
                    <Maximize2 size={13} />
                    {data.openFullscreen}
                  </span>
                </div>

                {/* Stage Caption */}
                <div
                  style={{
                    marginTop: '0.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                  }}
                >
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: 'var(--text-sm)',
                      color: 'var(--gold-champagne)',
                    }}
                  >
                    {stageMedia.title}
                  </span>
                  <span
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--ink-muted)',
                      lineHeight: 1.5,
                    }}
                  >
                    {stageMedia.caption}
                  </span>
                </div>

                {/* Chapter Thumbnails */}
                <div className="rune-stage-thumbs">
                  {chapterMediaIds.map((id) => {
                    const thumb = mediaById.get(id)
                    if (!thumb) return null
                    const activeThumb = thumb.id === stageMedia.id
                    return (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setActiveStageMediaId(thumb.id)}
                        className={`rune-thumb-btn ${activeThumb ? 'is-active' : ''}`}
                        aria-label={thumb.title}
                        title={thumb.title}
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.title}
                          loading="lazy"
                        />
                        {thumb.kind === 'animated' && (
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              right: 4,
                              bottom: 4,
                              width: 18,
                              height: 18,
                              borderRadius: '50%',
                              background: 'rgba(8, 7, 6, 0.82)',
                              border: '1px solid var(--line-strong)',
                              color: 'var(--gold-champagne)',
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <Sparkles size={10} />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Right: Narrative & Engineering Highlights */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.15rem',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-primary)',
                    }}
                  >
                    {chapter.subtitle}
                  </span>
                  <h3
                    className="display-serif"
                    style={{
                      fontSize: 'var(--text-2xl)',
                      marginTop: '0.35rem',
                    }}
                  >
                    {chapter.title}
                  </h3>
                </div>

                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: 'var(--text-base)',
                    lineHeight: 1.72,
                  }}
                >
                  {chapter.description}
                </p>

                <ul className="pillar-list">
                  {chapter.highlights.map((bullet) => (
                    <li key={bullet}>
                      <span className="pillar-list-bullet" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightSurface>
        </Reveal>

        {/* Full Interactive Media Gallery (GIFs/Animated WebPs + Screenshots) */}
        <Reveal>
          <div className="rune-gallery-header">
            <div>
              <h3
                className="display-serif"
                style={{ fontSize: 'var(--text-2xl)' }}
              >
                {data.galleryHeading}
              </h3>
              <p
                style={{
                  color: 'var(--ink-secondary)',
                  fontSize: 'var(--text-sm)',
                  marginTop: '0.35rem',
                  maxWidth: '58ch',
                }}
              >
                {data.gallerySub}
              </p>
            </div>

            <div className="filter-pills" role="group" aria-label="Media filter">
              {(
                [
                  { id: 'all', label: data.filterAll },
                  { id: 'animated', label: data.filterAnimated },
                  { id: 'screenshot', label: data.filterScreens },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  id={`rune-gallery-filter-${f.id}`}
                  type="button"
                  onClick={() => {
                    setGalleryFilter(f.id)
                    setGalleryExpanded(false)
                  }}
                  className={`filter-pill ${galleryFilter === f.id ? 'is-active' : ''}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="rune-gallery-grid">
          {visibleGallery.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 55}>
              <button
                type="button"
                className="rune-media-card"
                style={{ width: '100%', height: '100%' }}
                onClick={() => {
                  const indexInFiltered = filteredGallery.findIndex(
                    (g) => g.id === item.id,
                  )
                  onOpenMedia(
                    filteredGallery,
                    indexInFiltered >= 0 ? indexInFiltered : 0,
                  )
                }}
              >
                <div className="rune-media-thumb">
                  <span className="media-kind-badge">
                    {item.kind === 'animated' && <Sparkles size={11} />}
                    {item.kind === 'animated'
                      ? data.animatedBadge
                      : item.kind === 'concept'
                        ? data.conceptBadge
                        : data.screenshotBadge}
                  </span>
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="rune-media-body">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-primary)',
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.22rem',
                      fontWeight: 600,
                      color: 'var(--ink-primary)',
                      lineHeight: 1.2,
                    }}
                  >
                    {item.title}
                  </span>
                  <span
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--ink-muted)',
                      lineHeight: 1.5,
                    }}
                  >
                    {item.caption}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {filteredGallery.length > INITIAL_GALLERY_COUNT && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: '1.65rem',
            }}
          >
            <button
              id="rune-gallery-toggle-btn"
              type="button"
              onClick={() => setGalleryExpanded((prev) => !prev)}
              className="btn-outline-gold"
            >
              {galleryExpanded ? (
                <>
                  {data.showLessGallery}
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  {data.showAllGallery} ({filteredGallery.length})
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
