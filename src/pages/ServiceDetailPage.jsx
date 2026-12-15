import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import Reveal from '../components/Reveal'
import ServiceSidebar from '../components/ServiceSidebar'
import FAQAccordion from '../components/FAQAccordion'
import CTABanner from '../components/CTABanner'
import GradientButton from '../components/GradientButton'
import Icon from '../components/ui/Icon'
import { getCategoryBySlug, getRelatedServices } from '../data/services'
import { content } from '../data/content'

export default function ServiceDetailPage({ service }) {
  const category = getCategoryBySlug(service.category)
  const related = getRelatedServices(service)

  return (
    <>
      <Seo title={service.title} description={service.tagline} />

      <PageHero
        title={service.title}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: category.title, to: `/services/${category.slug}` },
          { label: service.title },
        ]}
        intro={service.tagline}
        eyebrow={category.title}
        shapeIndex={category.shapeIndex}
        palette={category.palette}
      />

      <section className="inner-section service-detail__intro-section">
        <div className="inner-container service-detail__intro">
          <Reveal className="prose-copy prose-copy--large">
            <p>{service.intro}</p>
            <GradientButton to={content.getStarted.buttonHref}>{content.getStarted.button}</GradientButton>
          </Reveal>
          <ServiceSidebar service={service} />
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <SectionHeading eyebrow="What you get" title="Built for the outcome" />
          <div className="feature-grid">
            {service.features.map((feature, index) => (
              <GlassCard as={Reveal} className="feature-card" key={feature} delay={index * 0.05}>
                <Icon className="feature-card__icon" name="spark" />
                <p>{feature}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <SectionHeading eyebrow="How we work" title="A clear route forward" />
          <div className="approach-grid">
            {service.approach.map((step, index) => (
              <GlassCard as={Reveal} className="approach-card" key={step.title} delay={index * 0.06}>
                <span className="approach-card__number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container split-layout">
          <SectionHeading eyebrow="FAQ" title="Good questions, straight answers" />
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <SectionHeading eyebrow="Keep exploring" title="Related services" />
          <div className="related-grid">
            {related.map((item) => (
              <GlassCard as={Link} className="related-card" to={`/services/${item.slug}`} key={item.slug}>
                <span>{item.title}</span>
                <span aria-hidden="true">↗</span>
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
