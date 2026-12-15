import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import GlassCard from '../components/GlassCard'
import CTABanner from '../components/CTABanner'
import Icon from '../components/ui/Icon'
import { Link } from 'react-router-dom'
import { serviceCategories, getServicesByCategory } from '../data/services'
import { content } from '../data/content'

export default function ServicesHub() {
  return (
    <>
      <Seo
        title="Services"
        description="Design, development, marketing and creative services from E2E Cyber Solutions."
      />

      <PageHero
        title="Services that move the needle."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        intro="Three connected disciplines, one joined-up team. Pick the starting point; we will connect the rest."
        eyebrow="Services"
        shapeIndex={2}
        palette={0.5}
      />

      <section className="inner-section">
        <div className="inner-container category-grid">
          {serviceCategories.map((category) => (
            <GlassCard
              as="article"
              className="category-card"
              key={category.slug}
              onPointerMove={(event) => {
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
                const card = event.currentTarget
                const rect = card.getBoundingClientRect()
                const x = (event.clientX - rect.left) / rect.width - 0.5
                const y = (event.clientY - rect.top) / rect.height - 0.5
                card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)'
              }}
            >
              <Icon className="category-card__icon" name={category.icon} />
              <h2>{category.title}</h2>
              <p>{category.summary}</p>
              <ul>
                {getServicesByCategory(category.slug).map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`}>{service.title}</Link>
                  </li>
                ))}
              </ul>
              <Link className="category-card__link" to={`/services/${category.slug}`}>
                Explore {category.title} <span aria-hidden="true">↗</span>
              </Link>
            </GlassCard>
          ))}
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
