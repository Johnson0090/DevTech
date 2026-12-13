import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import useApi from '../hooks/useApi'
import Media from '../components/Media'
import HeroSlider from '../components/HeroSlider'
import Icon from '../components/Icon'
import { ArrowLink, Bullets, CTABand, Section, SectionHeading } from '../components/ui'
import { PackageCard } from '../components/cards'
import { divisions, values } from '../data/site'
import { packages } from '../data/programmes'
import { mapCourse } from '../lib/content'

const facts = [
  'Practical, hands-on learning',
  'Schools and organisations welcome',
  'Based in Ghana',
]

const divisionIcons = {
  academy: 'school',
  solutions: 'code',
  innovation: 'chip',
}

export default function Home() {
  usePageMeta({
    title: 'Technology Education, Innovation and Digital Solutions in Ghana',
    description:
      'DevTech IT Solutions provides practical technology education, software and digital solutions, and robotics and electronics innovation for individuals, schools and businesses.',
  })

  const { data, loading, error } = useApi('/courses?limit=100', { auth: false })
  const { data: heroData } = useApi('/hero-slides?place=home', { auth: false })
  const heroSlides = heroData?.slides || []

  const homeProgrammes = useMemo(() => {
    const fromApi = (data?.courses || []).map(mapCourse)
    return fromApi.length > 0 ? fromApi : packages
  }, [data])

  const coursesLoading = loading && !error

  return (
    <>
      <section className="hero-home">
        <div className="container">
          <div className="hero-split">
            <div className="hero-panel">
              <p className="eyebrow">DevTech IT Solutions</p>
              <h1>Empowering Lives Through Technology.</h1>
              <p className="lead">
                We teach practical technology skills, build digital solutions and create with robotics
                and electronics — for learners, schools and businesses in Ghana.
              </p>
              <div className="hero-actions">
                <Link className="button button-cyan" to="/services">
                  Explore Our Services
                </Link>
                <Link className="button button-outline-light" to="/programmes">
                  Register Program
                </Link>
              </div>
              <ul className="hero-facts">
                {facts.map((fact) => (
                  <li key={fact}>
                    <Icon name="check" size={15} strokeWidth={2.4} />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-visual">
              <div className="hero-visual-frame">
                <HeroSlider
                  slides={heroSlides}
                  fallback={<Media kind="robot" label="Robotics and coding at DevTech" />}
                />
              </div>

              <div className="hero-anchor">
                <p className="hero-anchor-label">What we do</p>
                <ul className="hero-anchor-list">
                  {divisions.map((division) => (
                    <li key={division.id}>
                      <Link to={`/services#${division.id}`}>
                        <span className="hero-anchor-icon" aria-hidden="true">
                          <Icon name={divisionIcons[division.id]} size={16} />
                        </span>
                        {division.name.replace('DevTech ', '')}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section tone="subtle" id="divisions">
        <SectionHeading
          eyebrow="Our divisions"
          title="Three divisions, one goal"
          text="Education, digital solutions and hands-on innovation."
        />

        <div className="division-grid">
          {divisions.map((division) => (
            <article className="division-card" key={division.id}>
              <div className="division-card-head">
                <span className="division-icon" aria-hidden="true">
                  <Icon
                    name={
                      division.id === 'academy' ? 'school' : division.id === 'solutions' ? 'code' : 'chip'
                    }
                    size={21}
                  />
                </span>
                <h3>{division.name}</h3>
              </div>
              <p>{division.short}</p>
              <Bullets items={division.areas.slice(0, 3)} className="division-areas" />
              <ArrowLink to={`/services#${division.id}`}>
                Explore {division.name.split(' ')[1]}
              </ArrowLink>
            </article>
          ))}
        </div>
      </Section>

      <Section id="programmes">
        <div className="section-head-row">
          <SectionHeading
            eyebrow="Programmes"
            title="Learn. Create. Innovate."
            text="Three stages, from first steps in technology to independent projects."
          />
          <ArrowLink to="/programmes">View All Programmes</ArrowLink>
        </div>

        {coursesLoading ? (
          <p className="section-text">Loading programmes…</p>
        ) : (
          <div className="package-grid">
            {homeProgrammes.map((item) => (
              <PackageCard item={item} key={item.id} />
            ))}
          </div>
        )}
      </Section>

      <Section tone="subtle">
        <SectionHeading eyebrow="Why DevTech" title="Why Choose DevTech?" />

        <div className="value-grid">
          {values.slice(0, 3).map((value) => (
            <article className="value-card" key={value.title}>
              <span className="value-icon" aria-hidden="true">
                <Icon name={value.icon} size={20} />
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>

        <p className="fine-print">
          <Link to="/about">More about DevTech</Link> · <Link to="/schools">Schools &amp; Organisations</Link>
        </p>
      </Section>

      <CTABand
        title="Ready to get started?"
        text="Tell us what you would like to learn or build, and we will suggest a way forward."
        primary={{ to: '/contact', label: 'Get Started' }}
        secondary={{ to: '/programmes', label: 'View Programmes' }}
      />
    </>
  )
}
