import gsap from 'gsap'
import Icon from '../components/ui/Icon'
import { content } from '../data/content'

export default function WhyUs({ tier }) {
  const { why } = content

  const handlePointerMove = (event) => {
    if (tier.reducedMotion) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    gsap.to(card, {
      rotationY: x * 12,
      rotationX: -y * 12,
      transformPerspective: 900,
      transformOrigin: 'center center',
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handlePointerLeave = (event) => {
    if (tier.reducedMotion) return
    gsap.to(event.currentTarget, {
      rotationY: 0,
      rotationX: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.5)',
      overwrite: 'auto',
    })
  }

  return (
    <section className="section why-us" id="why-us">
      <div className="section-head">
        <span className="section-eyebrow">{why.eyebrow}</span>
        <h2 className="section-heading">{why.heading}</h2>
      </div>

      <div className="why-grid">
        {why.cards.map((card, index) => (
          <article
            className="why-card"
            key={card.title}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <span className="why-card__index">{String(index + 1).padStart(2, '0')}</span>
            <Icon className="why-card__icon" name={card.icon} />
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
