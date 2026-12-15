import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'

const PageParticleScene = lazy(() => import('../components/three/PageParticleScene'))

export default function PageHero({ title, breadcrumb = [], intro, eyebrow, shapeIndex = 0, palette = 0 }) {
  return (
    <header className="page-hero">
      <Suspense fallback={null}>
        <PageParticleScene shapeIndex={shapeIndex} palette={palette} />
      </Suspense>

      <div className="page-hero__content">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          {breadcrumb.map((item, index) => {
            const label = typeof item === 'string' ? item : item.label
            const fallbackTo = index === 0 ? '/' : `/${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
            const to = typeof item === 'string' ? fallbackTo : item.to
            const isLast = index === breadcrumb.length - 1

            return (
              <span key={`${label}-${index}`}>
                {index > 0 ? <span className="breadcrumb__slash" aria-hidden="true">/</span> : null}
                {isLast ? (
                  <span aria-current="page">{label}</span>
                ) : (
                  <Link to={to}>{label}</Link>
                )}
              </span>
            )
          })}
        </nav>

        {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
        <h1 className="page-hero__title">{title}</h1>
        {intro ? <p className="page-hero__intro">{intro}</p> : null}
      </div>
    </header>
  )
}
