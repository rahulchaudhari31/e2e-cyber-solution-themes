import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import GradientButton from '../components/GradientButton'
import Reveal from '../components/Reveal'
import Icon from '../components/ui/Icon'
import CTABanner from '../components/CTABanner'
import { aboutPage } from '../data/pages'
import { content } from '../data/content'

export default function AboutPage() {
  const { process } = aboutPage

  return (
    <>
      <Seo title={aboutPage.seo.title} description={aboutPage.seo.description} />

      <PageHero
        title={aboutPage.title}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        intro={aboutPage.intro}
        eyebrow={aboutPage.labels.statement}
        shapeIndex={1}
        palette={1}
      />

      <section className="inner-section about-statement">
        <div className="inner-container">
          <SectionHeading eyebrow={aboutPage.labels.statement} title={aboutPage.statement} />
          <Reveal className="about-statement__body">
            <p>{aboutPage.statementBody}</p>
            <GradientButton to={content.about.buttonHref}>{content.about.button}</GradientButton>
          </Reveal>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container split-layout">
          <SectionHeading
            eyebrow={aboutPage.labels.mission}
            title={aboutPage.mission.heading}
            description={aboutPage.mission.body}
          />
          <div className="values-grid">
            {aboutPage.values.map((value) => (
              <GlassCard as={Reveal} className="value-card" key={value.title}>
                <Icon className="value-card__icon" name={value.icon} />
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container split-layout">
          <SectionHeading
            eyebrow={aboutPage.labels.statement}
            title={aboutPage.missingLink.heading}
          />
          <Reveal className="prose-copy">
            {aboutPage.missingLink.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <SectionHeading eyebrow={aboutPage.labels.process} title={process.heading} />
          <div className="timeline">
            {process.steps.map((step, index) => (
              <GlassCard as={Reveal} className="timeline__item" key={step.number} delay={index * 0.06}>
                <span className="timeline__number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <SectionHeading eyebrow={aboutPage.labels.team} title={aboutPage.labels.team} />
          <div className="team-grid">
            {aboutPage.team.map((member) => (
              <GlassCard as={Reveal} className="team-card" key={`${member.name}-${member.role}`}>
                <div
                  className="team-card__portrait"
                  style={{
                    background: `linear-gradient(145deg, ${member.gradient[0]}, ${member.gradient[1]})`,
                  }}
                >
                  <span>{member.role}</span>
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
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
