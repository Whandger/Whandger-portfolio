import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react'

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ color: 'var(--gold-bright)', flexShrink: 0 }}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { SpotlightSurface } from '../components/SpotlightSurface'
import type { PortfolioContent } from '../data/content'
import { PROFILE_LINKS } from '../data/content'

interface ContactInviteProps {
  data: PortfolioContent['contact']
  onNotify: (message: string) => void
}

export function ContactInvite({ data, onNotify }: ContactInviteProps) {
  const [selectedScopeId, setSelectedScopeId] = useState(
    data.briefOptions[0].id,
  )
  const [customNote, setCustomNote] = useState('')
  const [copiedKey, setCopiedKey] = useState<'brief' | 'discord' | null>(null)

  const selectedOption =
    data.briefOptions.find((opt) => opt.id === selectedScopeId) ??
    data.briefOptions[0]

  const composedMessage = [
    data.emailGreeting,
    '',
    selectedOption.promptSnippet,
    ...(customNote.trim() ? ['', customNote.trim()] : []),
    '',
    data.emailClosing,
  ].join('\n')

  const mailtoHref = `mailto:${PROFILE_LINKS.email}?subject=${encodeURIComponent(
    selectedOption.subjectLine,
  )}&body=${encodeURIComponent(composedMessage)}`

  const copyText = async (
    text: string,
    key: 'brief' | 'discord',
    toastMessage: string,
  ) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedKey(key)
    onNotify(toastMessage)
    window.setTimeout(() => setCopiedKey(null), 2400)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          index={data.index}
          eyebrow={data.eyebrow}
          title={data.title}
          accent={data.accent}
          subtitle={data.subtitle}
        />

        <Reveal>
          <SpotlightSurface className="contact-panel">
            {/* Left: Interactive Concierge Project Brief */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.35rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {data.scopeLabel}
                </span>

                <div
                  className="scope-chips"
                  role="radiogroup"
                  aria-label={data.scopeLabel}
                >
                  {data.briefOptions.map((opt) => {
                    const active = opt.id === selectedOption.id
                    return (
                      <button
                        key={opt.id}
                        id={`brief-scope-${opt.id}`}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedScopeId(opt.id)}
                        className={`scope-chip ${active ? 'is-active' : ''}`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                }}
              >
                <label
                  htmlFor="client-brief-note"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {data.noteLabel}
                </label>
                <textarea
                  id="client-brief-note"
                  className="brief-textarea"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder={data.notePlaceholder}
                  rows={4}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.8rem',
                  alignItems: 'center',
                }}
              >
                <a
                  id="contact-send-email-btn"
                  href={mailtoHref}
                  className="btn-gold"
                >
                  <Send size={15} />
                  {data.sendEmailCta}
                </a>

                <button
                  id="contact-copy-brief-btn"
                  type="button"
                  onClick={() =>
                    copyText(composedMessage, 'brief', data.copiedToast)
                  }
                  className="btn-outline-gold"
                >
                  {copiedKey === 'brief' ? (
                    <Check size={15} style={{ color: 'var(--gold-champagne)' }} />
                  ) : (
                    <Copy size={15} />
                  )}
                  {data.copyBriefCta}
                </button>
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.73rem',
                  color: 'var(--ink-muted)',
                  letterSpacing: '0.03em',
                }}
              >
                {data.responseGuarantee}
              </p>
            </div>

            {/* Right: Direct Verified Channels */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-bright)',
                }}
              >
                {data.directChannelsLabel}
              </span>

              <div className="channel-list">
                <a
                  id="channel-email"
                  href={`mailto:${PROFILE_LINKS.email}`}
                  className="channel-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Mail size={18} style={{ color: 'var(--gold-bright)' }} />
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        E-mail
                      </div>
                      <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }}>
                        {PROFILE_LINKS.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--gold-primary)' }} />
                </a>

                <a
                  id="channel-linkedin"
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <LinkedinIcon size={18} />
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        LinkedIn
                      </div>
                      <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }}>
                        linkedin.com/in/whandger
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--gold-primary)' }} />
                </a>

                <a
                  id="channel-github"
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Code2 size={18} style={{ color: 'var(--gold-bright)' }} />
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        GitHub
                      </div>
                      <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }}>
                        github.com/Whandger
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--gold-primary)' }} />
                </a>

                <a
                  id="channel-curseforge"
                  href={PROFILE_LINKS.curseforge}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <ExternalLink size={18} style={{ color: 'var(--gold-bright)' }} />
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        CurseForge
                      </div>
                      <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }}>
                        Rune Legacy · Minecraft Mod
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--gold-primary)' }} />
                </a>

                <button
                  id="channel-discord-copy"
                  type="button"
                  onClick={() =>
                    copyText(
                      PROFILE_LINKS.discord,
                      'discord',
                      data.discordCopiedToast,
                    )
                  }
                  className="channel-row"
                  style={{ width: '100%', textAlign: 'left' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <MessageSquare
                      size={18}
                      style={{ color: 'var(--gold-bright)' }}
                    />
                    <div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        Discord
                      </div>
                      <div style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }}>
                        {PROFILE_LINKS.discord}
                      </div>
                    </div>
                  </div>
                  {copiedKey === 'discord' ? (
                    <Check size={17} style={{ color: 'var(--gold-champagne)' }} />
                  ) : (
                    <Copy size={16} style={{ color: 'var(--gold-primary)' }} />
                  )}
                </button>
              </div>
            </div>
          </SpotlightSurface>
        </Reveal>
      </div>
    </section>
  )
}
