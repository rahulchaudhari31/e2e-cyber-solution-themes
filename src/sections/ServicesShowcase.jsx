import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Icon from '../components/ui/Icon'
import { content } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function ServicesShowcase({ tier }) {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)
  const { services } = content

  useLayoutEffect(() => {
    if (tier.reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.utils.toArray('.service-row').forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        })
      })
    }, sectionRef)

    return () => context.revert()
  }, [tier.reducedMotion])

  return (
    <section className="section services-showcase" id="services" ref={sectionRef}>
      <div className="section-head">
        <span className="section-eyebrow">{services.eyebrow}</span>
        <h2 className="section-heading">{services.heading}</h2>
      </div>

      <div className="services-grid">
        <div className="service-list">
          {services.cards.map((card, index) => (
            <a
              className={`service-row${active === index ? ' is-active' : ''}`}
              href={card.href}
              key={card.id}
              onFocus={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
            >
              <span className="service-row__index">{String(index + 1).padStart(2, '0')}</span>
              <span className="service-row__name">{card.name}</span>
              <span className="service-row__mobile-copy">{card.description}</span>
              <span className="service-row__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>

        <div className="service-panel">
          {services.cards.map((card, index) => (
            <div
              className={`service-panel__item${active === index ? ' is-active' : ''}`}
              key={card.id}
            >
              <Icon className="service-icon" name={card.icon} />
              <p>{card.description}</p>
              <span className="service-panel__link">{card.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
