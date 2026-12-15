import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import Preloader from '../components/ui/Preloader'
import HeroVideo from '../components/ui/HeroVideo'
import Seo from '../components/Seo'
import Hero from '../sections/Hero'
import AboutIntro from '../sections/AboutIntro'
import ServicesShowcase from '../sections/ServicesShowcase'
import SelectedWork from '../sections/SelectedWork'
import ProcessPinned from '../sections/ProcessPinned'
import StatsBand from '../sections/StatsBand'
import WhyUs from '../sections/WhyUs'
import MarqueeTech from '../sections/MarqueeTech'
import GetStartedCTA from '../sections/GetStartedCTA'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { content } from '../data/content'

const ParticleScene = lazy(() => import('../components/three/ParticleScene'))

export default function Home() {
  const tier = useDeviceTier()
  const [canvasReady, setCanvasReady] = useState(false)
  const [fontsReady, setFontsReady] = useState(false)
  const [minDelayReady, setMinDelayReady] = useState(false)

  const onCanvasReady = useCallback(() => setCanvasReady(true), [])

  useEffect(() => {
    let active = true
    const fonts = document.fonts?.ready ?? Promise.resolve()
    fonts.then(() => {
      if (active) setFontsReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setMinDelayReady(true), 600)
    return () => window.clearTimeout(timer)
  }, [])

  const ready = canvasReady && fontsReady && minDelayReady

  return (
    <>
      <Seo
        title="Creative Chaos"
        description={`${content.hero.subtitle} — E2E Cyber Solutions.`}
      />
      <HeroVideo enabled={!tier.lowPower} />

      <Suspense fallback={null}>
        <ParticleScene tier={tier} onReady={onCanvasReady} />
      </Suspense>

      <Preloader active={!ready} />

      <main className="home-story" id="home-story">
        <Hero ready={ready} tier={tier} />
        <AboutIntro tier={tier} />
        <ServicesShowcase tier={tier} />
        <SelectedWork tier={tier} />
        <ProcessPinned tier={tier} />
        <StatsBand tier={tier} />
        <WhyUs tier={tier} />
        <MarqueeTech />
        <GetStartedCTA />
      </main>
    </>
  )
}
