import { Check } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { GoldDustCanvas } from './components/GoldDustCanvas'
import { Lightbox, type LightboxItem } from './components/Lightbox'
import { ScrollProgress } from './components/ScrollProgress'
import { CONTENT, type Locale } from './data/content'
import { Adaptability } from './sections/Adaptability'
import { ContactInvite } from './sections/ContactInvite'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { RuneLegacy } from './sections/RuneLegacy'

export default function App() {
  const [locale, setLocale] = useState<Locale>('pt')
  const [toast, setToast] = useState<string | null>(null)
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[]
    index: number
  } | null>(null)

  const copy = CONTENT[locale]

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    document.title =
      locale === 'pt'
        ? 'Whandger Wolffenbüttel — Engenharia Full Stack, Agentes de IA & Rune Legacy'
        : 'Whandger Wolffenbüttel — Full Stack Engineering, AI Agents & Rune Legacy'
  }, [locale])

  const handleNotify = useCallback((message: string) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const handleOpenMedia = useCallback(
    (items: LightboxItem[], startIndex: number) => {
      setLightboxState({ items, index: startIndex })
    },
    [],
  )

  return (
    <>
      <GoldDustCanvas />
      <ScrollProgress />

      <Header
        locale={locale}
        onLocaleChange={setLocale}
        nav={copy.nav}
      />

      <main>
        <Hero data={copy.hero} />

        <div className="section-divider" aria-hidden="true" />
        <Adaptability data={copy.adaptability} />

        <div className="section-divider" aria-hidden="true" />
        <RuneLegacy data={copy.runeLegacy} onOpenMedia={handleOpenMedia} />

        <div className="section-divider" aria-hidden="true" />
        <Projects data={copy.projects} />

        <div className="section-divider" aria-hidden="true" />
        <Experience data={copy.trajectory} />

        <div className="section-divider" aria-hidden="true" />
        <ContactInvite data={copy.contact} onNotify={handleNotify} />
      </main>

      <Footer data={copy.footer} />

      <Lightbox
        items={lightboxState?.items ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) =>
            prev ? { ...prev, index: nextIndex } : null,
          )
        }
        labels={copy.lightbox}
      />

      {toast && (
        <div className="gold-toast" role="status" aria-live="polite">
          <Check size={16} />
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
