import { content } from '../data/content'

export default function MarqueeTech() {
  const { tech } = content

  return (
    <section className="section tech-marquee" id="tech">
      <div className="section-head">
        <span className="section-eyebrow">{tech.eyebrow}</span>
        <h2 className="section-heading">{tech.heading}</h2>
      </div>

      <div className="marquee-window">
        <div className="marquee-track">
          {tech.items.map((item, index) => (
            <span className="marquee-item" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
          {tech.items.map((item, index) => (
            <span className="marquee-item" key={`${item}-echo-${index}`} aria-hidden="true">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
