import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  return (
    <Reveal
      className={`section-heading-block section-heading-block--${align} ${className}`.trim()}
    >
      {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
      <h2 className="section-heading">{title}</h2>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </Reveal>
  )
}
