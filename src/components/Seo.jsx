import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.e2ecybersolutions.com').replace(/\/$/, '')
const SITE_NAME = 'E2E Cyber Solutions'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.svg`

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'E2E Cyber Solutions',
  image: DEFAULT_IMAGE,
  url: SITE_URL,
  telephone: '+44-121-271-0369',
  email: 'info@e2ecybersolutions.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1204b Stratford Road',
    addressLocality: 'Birmingham',
    postalCode: 'B28 8HN',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 52.4286,
    longitude: -1.8456,
  },
  areaServed: 'United Kingdom',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
}

export default function Seo({ title, description, image = DEFAULT_IMAGE, type = 'website', noindex = false }) {
  const { pathname } = useLocation()
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const canonical = `${SITE_URL}${pathname === '/' ? '' : pathname}`
  const desc = description || 'E2E Cyber Solutions — Birmingham digital studio for web development, design, marketing and creative systems.'

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={canonical} />
      {noindex ? <meta name="robots" content="noindex,nofollow" /> : <meta name="robots" content="index,follow" />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />

      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
    </Helmet>
  )
}
