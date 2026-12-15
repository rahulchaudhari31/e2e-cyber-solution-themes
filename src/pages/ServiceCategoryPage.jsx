import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import CTABanner from '../components/CTABanner'
import Icon from '../components/ui/Icon'
import { Link } from 'react-router-dom'
import { getServicesByCategory } from '../data/services'
import { content } from '../data/content'

export default function ServiceCategoryPage({ category }) {
  const services = getServicesByCategory(category.slug)

  return (
    <>
      <Seo title={category.title} description={category.summary} />

      <PageHero
        title={category.title}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: category.title },
        ]}
        intro={category.summary}
        eyebrow="Services"
        shapeIndex={category.shapeIndex}
        palette={category.palette}
      />

      <section className="inner-section">
        <div className="inner-container">
          <SectionHeading eyebrow="Services" title="What is included" />
          <div className="subservice-grid">
            {services.map((service) => (
              <GlassCard as={Link} className="subservice-card" to={`/services/${service.slug}`} key={service.slug}>
                <Icon className="subservice-card__icon" name={service.icon} />
                <h3>{service.title}</h3>
                <p>{service.tagline}</p>
                <span className="subservice-card__arrow" aria-hidden="true">↗</span>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        eyebrow={content.getStarted.eyebrow}
        title={content.getStarted.heading}
        body={content.getStarted.paragraphs[0]}
        buttonLabel={content.getStarted.button}
        buttonTo={content.getStarted.buttonHref}
      />
    </>
  )
}
