import { Helmet } from 'react-helmet-async'

export default function Seo({ title, description }) {
  const siteName = 'E2E Cyber Solutions'
  const pageTitle = title ? `${title} | ${siteName}` : siteName

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
    </Helmet>
  )
}
