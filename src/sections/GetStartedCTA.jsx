import MagneticButton from '../components/ui/MagneticButton'
import Icon from '../components/ui/Icon'
import { content } from '../data/content'

export default function GetStartedCTA() {
  const { getStarted } = content

  return (
    <section className="section get-started" id="contact">
      <div className="cta-head">
        <span className="section-eyebrow">{getStarted.eyebrow}</span>
        <h2 className="cta-heading">{getStarted.heading}</h2>
      </div>

      <div className="cta-copy">
        {getStarted.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <MagneticButton className="magnetic-button--huge" href={getStarted.buttonHref}>
        {getStarted.button}
      </MagneticButton>

      <div className="cta-cards">
        {getStarted.cards.map((card) => (
          <a className="cta-card" href={card.href} key={card.title}>
            <Icon className="cta-card__icon" name={card.icon} />
            <h3>{card.title}</h3>
            {card.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </a>
        ))}
      </div>
    </section>
  )
}
