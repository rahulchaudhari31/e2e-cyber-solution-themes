import GradientButton from './GradientButton'
import SectionHeading from './SectionHeading'

export default function CTABanner({ eyebrow, title, body, buttonLabel, buttonTo = '/contact' }) {
  return (
    <section className="cta-banner">
      <div className="cta-banner__inner">
        <SectionHeading eyebrow={eyebrow} title={title} description={body} align="center" />
        <GradientButton to={buttonTo}>{buttonLabel}</GradientButton>
      </div>
    </section>
  )
}
