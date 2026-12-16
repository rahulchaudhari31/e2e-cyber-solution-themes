import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { content } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

function hideMissingImage(event) {
  event.currentTarget.style.opacity = '0'
}

export default function SelectedWork({ tier }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const { work } = content

  useLayoutEffect(() => {
    if (tier.reducedMotion) return undefined

    const coarse = window.matchMedia('(pointer: coarse)').matches
    const media = gsap.matchMedia()

    media.add('(min-width: 901px)', () => {
      if (coarse) return undefined
      const track = trackRef.current
      if (!track) return undefined

      const distance = () => Math.max(1, track.scrollWidth - window.innerWidth + 80)

      const horizontal = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      gsap.utils.toArray('.work-card', track).forEach((card) => {
        gsap.fromTo(
          card,
          { rotationY: 20, rotationX: 8, scale: 0.9 },
          {
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontal,
              start: 'left 92%',
              end: 'center center',
              scrub: true,
            },
          },
        )
      })

      return () => {
        horizontal.scrollTrigger?.kill()
        horizontal.kill()
        gsap.set(track, { clearProps: 'transform' })
      }
    })

    return () => media.revert()
  }, [tier.reducedMotion])

  return (
    <section className="section work-section" id="work" ref={sectionRef}>
      <div className="section-head work-head">
        <div>
          <span className="section-eyebrow">{work.eyebrow}</span>
          <h2 className="section-heading">{work.heading}</h2>
        </div>
        <p className="work-note">{work.note}</p>
      </div>

      <div className="work-viewport">
        <div className="work-track" ref={trackRef}>
          {work.projects.map((project) => (
            <article
              className="work-card"
              key={project.id}
              style={{ '--project-accent': project.accent }}
            >
              <div className={`work-device work-device--${project.type}`}>
                <div
                  className="work-screen"
                  style={{
                    background: `linear-gradient(135deg, ${project.screen[0]}, ${project.screen[1]})`,
                  }}
                >
                  {project.image ? (
                    <img src={project.image} alt={project.title} loading="lazy" decoding="async" width="1200" height="800" onError={hideMissingImage} />
                  ) : (
                    <span className="work-screen__label">{project.title}</span>
                  )}
                </div>
              </div>

              <div className="work-card__meta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
                <span>{project.year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


