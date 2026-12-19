import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(ratio)
      raf = 0
    }

    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        zIndex: 120,
        pointerEvents: 'none',
        background: 'rgba(209, 174, 106, 0.08)',
      }}
    >
      <div
        style={{
          height: '100%',
          width: '100%',
          transformOrigin: '0% 50%',
          transform: `scaleX(${progress})`,
          background:
            'linear-gradient(90deg, #9E7A38 0%, #D9B66E 65%, #F4E4BC 100%)',
          boxShadow: '0 0 10px rgba(226, 192, 120, 0.55)',
          transition: 'transform 80ms linear',
        }}
      />
    </div>
  )
}
