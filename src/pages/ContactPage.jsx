import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import Reveal from '../components/Reveal'
import GradientButton from '../components/GradientButton'
import Icon from '../components/ui/Icon'
import { contactPage } from '../data/pages'

export default function ContactPage() {
  return (
    <>
      <Seo title={contactPage.seo.title} description={contactPage.seo.description} />

      <PageHero
        title={contactPage.title}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        intro={contactPage.intro}
        eyebrow={contactPage.seo.title}
        shapeIndex={4}
        palette={1}
      />

      <section className="inner-section">
        <div className="inner-container">
          <SectionHeading eyebrow="Contact" title="Choose your route in" description={contactPage.secondary} />
          <div className="contact-grid">
            {contactPage.details.map((item) => (
              <GlassCard as={Reveal} className="contact-card" key={item.title}>
                <Icon className="contact-card__icon" name={item.icon} />
                <h3>{item.title}</h3>
                {item.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <GradientButton href={item.href}>{item.title}</GradientButton>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
