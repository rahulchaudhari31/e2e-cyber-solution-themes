import { useEffect, useState } from 'react'

export default function HeroVideo({ enabled }) {
  const [visible, setVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Optional local asset: place /public/hero-loop.mp4 (or .webm). Missing file is fine.
  const src = '/hero-loop.mp4'
  const show = enabled && visible

  return (
    <div className="hero-video-layer" aria-hidden="true">
      {show ? <video src={src} autoPlay muted loop playsInline preload="metadata" onError={(e) => { e.currentTarget.style.display = 'none' }} /> : null}
      <div className="hero-video-overlay" />
    </div>
  )
}

