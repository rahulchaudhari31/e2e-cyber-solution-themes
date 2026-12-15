import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import GradientButton from '../components/GradientButton'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." />

      <PageHero
        title="404 — off the map."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: '404' }]}
        intro="That page does not exist, but the next good idea is only one click away."
        eyebrow="Error"
        shapeIndex={3}
        palette={0}
      />

      <section className="inner-section not-found-section">
        <div className="inner-container">
          <GradientButton to="/">Back to home</GradientButton>
          <GradientButton to="/services">Browse services</GradientButton>
        </div>
      </section>
    </>
  )
}
