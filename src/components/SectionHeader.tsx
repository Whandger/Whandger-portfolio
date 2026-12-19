import { Reveal } from './Reveal'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  accent?: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const isCentered = align === 'center'

  return (
    <Reveal
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCentered ? 'center' : 'flex-start',
        textAlign: isCentered ? 'center' : 'left',
        gap: '0.9rem',
        marginBottom: 'clamp(2.2rem, 4.5vw, 3.6rem)',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.85rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--gold-antique)',
            letterSpacing: '0.16em',
          }}
        >
          {index}
        </span>
        <span className="eyebrow">{eyebrow}</span>
      </div>

      <h2
        className="display-serif"
        style={{
          fontSize: 'var(--text-3xl)',
          maxWidth: isCentered ? '18ch' : '22ch',
        }}
      >
        {title}{' '}
        {accent && <span className="display-italic-gold">{accent}</span>}
      </h2>

      {subtitle && (
        <p
          style={{
            color: 'var(--ink-secondary)',
            fontSize: 'var(--text-base)',
            maxWidth: '62ch',
            lineHeight: 1.72,
          }}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
