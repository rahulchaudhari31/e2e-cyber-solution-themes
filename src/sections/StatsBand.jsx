import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { content } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function StatsBand({ tier }) {
  const sectionRef = useRef(null)
  const numberRefs = useRef([])
  const { stats } = content

  useLayoutEffect(() => {
    if (tier.reducedMotion) {
      stats.items.forEach((item, index) => {
        const node = numberRefs.current[index]
        if (node) node.textContent = `${item.value}${item.suffix}`
      })
      return undefined
    }

    const context = gsap.context(() => {
      gsap.from('.stats-inner', {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      })

      stats.items.forEach((item, index) => {
        const counter = { value: 0 }
        const node = numberRefs.current[index]
        if (!node) return

        gsap.to(counter, {
          value: item.value,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            node.textContent = `${Math.round(counter.value)}${item.suffix}`
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => context.revert()
  }, [tier.reducedMotion, stats.items])

  return (
    <section className="stats-band" id="stats" ref={sectionRef}>
      <div className="stats-inner">
        <span className="section-eyebrow stats-eyebrow">{stats.eyebrow}</span>
        <h2 className="stats-heading">{stats.heading}</h2>

        <div className="stats-grid">
          {stats.items.map((item, index) => (
            <div className="stat" key={item.label}>
              <span
                className="stat__number"
                ref={(node) => {
                  numberRefs.current[index] = node
                }}
              >
                {tier.reducedMotion ? `${item.value}${item.suffix}` : `0${item.suffix}`}
              </span>
              <span className="stat__label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
