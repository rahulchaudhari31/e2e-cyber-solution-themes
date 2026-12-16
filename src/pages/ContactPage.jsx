import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Icon from '../components/ui/Icon'
import ContactForm from '../components/ContactForm'
import { contactPage } from '../data/pages'

const MAP_EMBED =
  'https://www.google.com/maps?q=1204b+Stratford+Road,+Birmingham,+B28+8HN&z=15&output=embed'

export default function ContactPage() {
  return (
    <>
      <Seo title={contactPage.seo.title} description={contactPage.seo.description} />

      <PageHero
        title={contactPage.title}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        intro={contactPage.intro}
        eyebrow="Contact"
        shapeIndex={4}
        palette={1}
      />

      <section className="inner-section">
        <div className="inner-container contact-layout">
          <Reveal className="contact-form-panel">
            <div className="contact-form-panel__head">
              <span className="section-eyebrow">Start a project</span>
              <h2 className="contact-panel__title">Tell us about it.</h2>
              <p className="contact-panel__lede">
                A few details is all we need. We’ll review your message and come back with a clear next step.
              </p>
            </div>
            <ContactForm />
          </Reveal>

          <div className="contact-side">
            <Reveal className="contact-cards">
              {contactPage.details.map((item) => (
                <a className="contact-info-card" href={item.href} key={item.title} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
                  <span className="contact-info-card__icon">
                    <Icon name={item.icon} />
                  </span>
                  <div className="contact-info-card__body">
                    <h3>{item.title}</h3>
                    {item.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <span className="contact-info-card__arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </Reveal>

            <Reveal className="contact-hours">
              <p className="contact-hours__label">Opening hours</p>
              <ul className="contact-hours__list">
                {contactPage.hours.map((row) => (
                  <li key={row.day}>
                    <span>{row.day}</span>
                    <span className="contact-hours__time">{row.time}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="contact-map">
              <div className="contact-map__frame">
                <iframe
                  title="E2E Cyber Solutions location"
                  src={MAP_EMBED}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                className="contact-map__link"
                href="https://www.google.com/maps/search/?api=1&query=1204b+Stratford+Road+Birmingham+B28+8HN"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

