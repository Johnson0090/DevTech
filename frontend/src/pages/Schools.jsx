import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import Media from '../components/Media'
import Icon from '../components/Icon'
import EnquiryForm from '../components/EnquiryForm'
import { CTABand, PageHero, Section, SectionHeading } from '../components/ui'
import { schoolServices } from '../data/site'

const partnershipFields = [
  {
    name: 'contactName',
    label: 'Contact person',
    type: 'text',
    required: true,
    autoComplete: 'name',
    placeholder: 'Full name',
  },
  {
    name: 'organisation',
    label: 'School or organisation',
    type: 'text',
    required: true,
    autoComplete: 'organization',
    placeholder: 'Name of the school or organisation',
  },
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    required: true,
    autoComplete: 'email',
    placeholder: 'you@example.com',
  },
  {
    name: 'phone',
    label: 'Phone number',
    type: 'tel',
    autoComplete: 'tel',
    placeholder: '+233 …',
  },
  {
    name: 'interest',
    label: 'Area of interest',
    type: 'select',
    required: true,
    options: schoolServices.map((service) => service.title),
  },
  {
    name: 'message',
    label: 'What would you like to achieve?',
    type: 'textarea',
    required: true,
    rows: 4,
    placeholder: 'A short note about your learners, staff or timetable.',
    wide: true,
  },
]

export default function Schools() {
  usePageMeta({
    title: 'Schools & Organisations',
    description:
      'DevTech partners with schools and organisations to establish robotics and STEM clubs, deliver coding education, train teachers and run technology workshops.',
  })

  return (
    <>
      <PageHero
        page="schools"
        eyebrow="Partnerships"
        title="Schools & Organisations"
        subtitle="Practical technology education for your learners and staff."
        actions={
          <Link className="button button-primary" to="/schools#partner">
            Start a Partnership
          </Link>
        }
        media={<Media kind="school" label="Technology education in schools" />}
      />

      <Section>
        <SectionHeading
          eyebrow="What we offer"
          title="Programmes for schools"
          text="Choose one activity or combine several into a term programme."
        />

        <div className="value-grid">
          {schoolServices.map((service) => (
            <article className="value-card" key={service.title}>
              <span className="value-icon" aria-hidden="true">
                <Icon name={service.icon} size={20} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="subtle" id="partner">
        <div className="split split-wide">
          <div className="split-copy">
            <p className="eyebrow">Partnership enquiry</p>
            <h2>Let&apos;s work together</h2>
            <p>
              Tell us about your school and what you would like to achieve. We will follow up to
              discuss options.
            </p>
            <ul className="contact-list">
              <li>
                <Icon name="users" size={18} />
                <span>Schools, colleges and community organisations</span>
              </li>
              <li>
                <Icon name="tools" size={18} />
                <span>Clubs, workshops and teacher training</span>
              </li>
            </ul>
          </div>

          <div className="form-card">
            <EnquiryForm
              formName="partnership"
              formType="school"
              fields={partnershipFields}
              subject="School / organisation partnership enquiry"
              submitLabel="Send Partnership Enquiry"
              successTitle="Thank you — your partnership enquiry has been received."
              successText="We will review your details and contact you to discuss options."
            />
          </div>
        </div>
      </Section>

      <CTABand
        title="Prefer to talk it through first?"
        text="Send us a short message and we will suggest a programme that fits your learners."
        primary={{ to: '/contact', label: 'Contact Us' }}
        secondary={{ to: '/programmes', label: 'View Programmes' }}
      />
    </>
  )
}
