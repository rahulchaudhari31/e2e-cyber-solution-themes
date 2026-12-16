import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { content } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

function hideMissingImage(event) {
  event.currentTarget.style.opacity = '0'
}

export default function ProcessPinned({ tier }) {
  const sectionRef = useRef(null)
  const { process } = content
  const { steps } = process

  useLayoutEffect(() => {
    if (tier.reducedMotion) return undefined

    const coarse = window.matchMedia('(pointer: coarse)').matches
    const media = gsap.matchMedia()

    media.add('(min-width: 901px)', () => {
      if (coarse) return undefined
      const copies = gsap.utils.toArray('.process-step__copy', sectionRef.current)
      const numbers = gsap.utils.toArray('.process-step__number', sectionRef.current)
      const images = gsap.utils.toArray('.process-image', sectionRef.current)
      const fill = sectionRef.current.querySelector('.process-progress__fill')

      gsap.set(copies.slice(1), { yPercent: 110, autoAlpha: 0 })
      gsap.set(images.slice(1), { autoAlpha: 0 })
      gsap.set(numbers, { scale: 1, opacity: 0.35, transformOrigin: 'left center' })
      gsap.set(numbers[0], { scale: 1.45, opacity: 1 })
      gsap.set(fill, { scaleY: 0, transformOrigin: 'top center' })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=360%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      timeline.to(fill, { scaleY: 1, ease: 'none', duration: steps.length - 1 }, 0)

      steps.slice(1).forEach((_, segment) => {
        const index = segment + 1

        timeline
          .to(copies[index - 1], {
            yPercent: -110,
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power2.inOut',
          }, segment)
          .to(copies[index], {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.45,
            ease: 'power2.out',
          }, segment)
          .to(numbers[index - 1], { scale: 1, opacity: 0.35, duration: 0.45 }, segment)
          .to(numbers[index], { scale: 1.45, opacity: 1, duration: 0.45 }, segment)
          .to(images[index - 1], { autoAlpha: 0, duration: 0.45 }, segment)
          .to(images[index], { autoAlpha: 1, duration: 0.45 }, segment)
      })

      return () => {
        timeline.scrollTrigger?.kill()
        timeline.kill()
      }
    })

    return () => media.revert()
  }, [tier.reducedMotion, steps])

  return (
    <section className="section process-section" id="process" ref={sectionRef}>
      <div className="process-pin">
        <div className="section-head">
          <span className="section-eyebrow">{process.eyebrow}</span>
          <h2 className="section-heading">{process.heading}</h2>
        </div>

        <div className="process-layout">
          <div className="process-list">
            <div className="process-progress" aria-hidden="true">
              <span className="process-progress__fill" />
            </div>

            {steps.map((step, index) => (
              <div className={`process-step${index === 0 ? ' is-active' : ''}`} key={step.number}>
                <span className="process-step__number">{step.number}</span>
                <div className="process-step__mask">
                  <div className="process-step__copy">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </div>
                <div
                  className="process-step__mobile-image"
                  style={{
                    background: `linear-gradient(135deg, ${step.gradient[0]}, ${step.gradient[1]})`,
                  }}
                >
                  <img src={step.image} alt={step.title} loading="lazy" decoding="async" width="1200" height="900" onError={hideMissingImage} />
                </div>
              </div>
            ))}
          </div>

          <div className="process-images" aria-hidden="true">
            {steps.map((step, index) => (
              <div
                className={`process-image${index === 0 ? ' is-active' : ''}`}
                key={`${step.number}-image`}
                style={{
                  background: `linear-gradient(135deg, ${step.gradient[0]}, ${step.gradient[1]})`,
                }}
              >
                <span className="process-image__number">{step.number}</span>
                <img src={step.image} alt="" loading="lazy" decoding="async" width="1200" height="900" onError={hideMissingImage} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


