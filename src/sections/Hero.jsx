import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import MagneticButton from '../components/ui/MagneticButton'
import { useBirminghamClock } from '../hooks/useBirminghamClock'
import { content } from '../data/content'

function SplitWord({ word, gradient = false }) {
  const letters = Array.from(word)

  return (
    <span
      className={`hero-word${gradient ? ' hero-word--gradient' : ''}`}
      aria-hidden="true"
    >
      {letters.map((letter, index) => (
        <span className="hero-char-mask" key={`${word}-${index}`}>
          <span
            className={`hero-char${gradient ? ' hero-char--gradient' : ''}`}
            style={
              gradient
                ? { backgroundPosition: `${(index / Math.max(1, letters.length - 1)) * 100}% center` }
                : undefined
            }
          >
            {letter}
          </span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ ready, tier }) {
  const heroRef = useRef(null)
  const time = useBirminghamClock()
  const { brand, hero } = content

  useLayoutEffect(() => {
    if (tier.reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.set('.hero-char', { yPercent: 115, rotate: 3, opacity: 0 })
      gsap.set('.hero-subtitle', { y: 28, opacity: 0 })
      gsap.set('.hero-meta > *', { y: 18, opacity: 0 })

      if (!ready) return

      const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } })
      timeline
        .to('.hero-char', {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.035,
        }, 0.05)
        .to('.hero-subtitle', { y: 0, opacity: 1, duration: 0.9 }, 0.55)
        .to('.hero-meta > *', { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 }, 0.75)
    }, heroRef)

    return () => context.revert()
  }, [ready, tier.reducedMotion])

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <header className="hero__top">
        <a className="hero__brand" href="#hero">
          {brand.mark}<span>{brand.name}</span>
        </a>
        <span className="hero__tag">{brand.tagline}</span>
      </header>

      <div className="hero__center">
        <p className="hero__eyebrow">{hero.eyebrow}</p>

        <h1 className="hero__title" aria-label={hero.headingLabel}>
          <span className="hero-title__line">
            <SplitWord word={hero.headingWords[0]} />
          </span>
          <span className="hero-title__line hero-title__line--offset">
            <SplitWord word={hero.headingWords[1]} gradient />
            <span className="hero-title__dot" aria-hidden="true">
              {hero.headingSuffix}
            </span>
          </span>
        </h1>

        <p className="hero__subtitle">{hero.subtitle}</p>

        <MagneticButton to={hero.buttonHref.startsWith('/') ? hero.buttonHref : undefined} href={hero.buttonHref}>{hero.button}</MagneticButton>
      </div>

      <footer className="hero__bottom hero-meta">
        <a className="hero__phone" href={hero.phoneHref}>
          {hero.phoneLabel}
        </a>

        <div className="hero__clock">
          <span>{hero.clockLabel}</span>
          <time>{time}</time>
        </div>

        <a className="hero__scroll" href={hero.scrollHref}>
          <span>{hero.scrollLabel}</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </footer>
    </section>
  )
}

