import usePageMeta from '../hooks/usePageMeta'
import Media from '../components/Media'
import Icon from '../components/Icon'
import { CTABand, PageHero, Section, SectionHeading } from '../components/ui'
import { coreValues, mission, vision } from '../data/site'

export default function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'DevTech IT Solutions is a technology education and digital solutions company building skills, creating solutions and inspiring innovation through technology.',
  })

  return (
    <>
      <PageHero
        page="about"
        eyebrow="About us"
        title="About DevTech IT Solutions"
        subtitle="Building Skills, Creating Solutions and Inspiring Innovation Through Technology."
        media={<Media kind="school" label="Technology education at DevTech" />}
      />

      <Section>
        <div className="split">
          <div className="split-copy">
            <p className="eyebrow">Who we are</p>
            <h2>Technology is more than devices</h2>
            <p>
              DevTech IT Solutions is a technology education and digital solutions company. We help
              people understand how technology works, build new skills and use what they learn to
              solve real problems.
            </p>
            <p>
              Our work spans technology education, software development, robotics, electronics and
              digital skills.
            </p>
          </div>
          <div className="grid-2 card-stack">
            <article className="card">
              <span className="card-icon" aria-hidden="true">
                <Icon name="target" size={22} />
              </span>
              <h3>Our Mission</h3>
              <p>{mission}</p>
            </article>
            <article className="card">
              <span className="card-icon card-icon-alt" aria-hidden="true">
                <Icon name="eye" size={22} />
              </span>
              <h3>Our Vision</h3>
              <p>{vision}</p>
            </article>
          </div>
        </div>
      </Section>

      <Section tone="subtle">
        <SectionHeading eyebrow="Our core values" title="What guides our work" />
        <div className="value-grid">
          {coreValues.map((value) => (
            <article className="value-card" key={value.title}>
              <span className="value-icon" aria-hidden="true">
                <Icon name={value.icon} size={20} />
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <CTABand
        title="Work With DevTech"
        text="Tell us what you are trying to achieve and we will suggest a practical way forward."
        primary={{ to: '/contact', label: 'Contact Us' }}
        secondary={{ to: '/services', label: 'Explore Services' }}
      />
    </>
  )
}
