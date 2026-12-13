import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import Icon from '../components/Icon'
import Media from '../components/Media'
import { Bullets, CTABand, PageHero, Section } from '../components/ui'
import { serviceGroups } from '../data/services'

export default function Services() {
  usePageMeta({
    title: 'Our Services',
    description:
      'Practical technology education, digital solutions and innovation services: coding and robotics training, website and software development, electronics and automation.',
  })

  return (
    <>
      <PageHero
        page="services"
        eyebrow="What we offer"
        title="Our Services"
        subtitle="Practical Technology Education, Digital Solutions and Innovation Services."
        actions={
          <Link className="button button-primary" to="/contact">
            Make an Enquiry
          </Link>
        }
        media={<Media kind="code" label="Software development services" />}
      />

      <Section>
        <nav className="service-nav" aria-label="Service categories">
          {serviceGroups.map((group) => (
            <a className="button button-ghost button-sm" href={`#${group.id}`} key={group.id}>
              {group.division}
            </a>
          ))}
        </nav>

        {serviceGroups.map((group) => (
          <div className="service-group" id={group.id} key={group.id}>
            <div className="service-group-head">
              <div className="section-heading" style={{ marginBottom: 0 }}>
                <p className="eyebrow">{group.division}</p>
                <h2>{group.heading}</h2>
                <p className="section-text">{group.intro}</p>
              </div>
              <Link className="button button-ghost button-sm" to={`/contact?division=${group.id}`}>
                Enquire about {group.division}
              </Link>
            </div>

            <div className="service-list">
              {group.items.map((service) => (
                <article className="service-item" id={service.slug} key={service.slug}>
                  <div className="service-item-head">
                    <span className="division-icon" aria-hidden="true">
                      <Icon name={service.icon} size={21} />
                    </span>
                    <h3>{service.title}</h3>
                  </div>
                  <p>{service.text}</p>

                  <Bullets items={service.offerings.slice(0, 4)} />

                  <Link className="button button-secondary button-sm" to={`/contact?service=${service.slug}`}>
                    Enquire about this service
                  </Link>
                </article>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <CTABand
        title="Not sure which service fits your needs?"
        text="Send us a short description of what you are trying to do and we will point you to the right division."
        primary={{ to: '/contact', label: 'Talk to DevTech' }}
        secondary={{ to: '/programmes', label: 'View Programmes' }}
      />
    </>
  )
}
