import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '../components/ui/MagneticButton'
import { content } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function AboutIntro({ tier }) {
  const sectionRef = useRef(null)
  const { about } = content
  const words = about.heading.split(' ')

  useLayoutEffect(() => {
    if (tier.reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        '.about-word',
        { color: 'rgba(246, 242, 233, 0.22)' },
        {
          color: '#f6f2e9',
          stagger: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'bottom 32%',
            scrub: true,
          },
        },
      )

      gsap.from('.about-column', {
        y: 42,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-columns',
          start: 'top 86%',
        },
      })
    }, sectionRef)

    return () => context.revert()
  }, [tier.reducedMotion])

  return (
    <section className="section about-intro" id="about" ref={sectionRef}>
      <div className="section-head">
        <span className="section-eyebrow">{about.eyebrow}</span>
        <h2 className="about-heading">
          {words.map((word, index) => (
            <span className="about-word" key={`${word}-${index}`}>
              {word}
            </span>
          ))}
        </h2>
      </div>

      <div className="about-layout">
        <div className="about-divider" aria-hidden="true">
          <span />
        </div>
        <div className="about-columns">
          {about.body.map((paragraph, index) => (
            <p className="about-column" key={index}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <MagneticButton className="about-button" to={about.buttonHref.startsWith('/') ? about.buttonHref : undefined} href={about.buttonHref}>
        {about.button}
      </MagneticButton>
    </section>
  )
}

