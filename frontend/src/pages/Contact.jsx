import { Link, useSearchParams } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import Media from '../components/Media'
import Icon from '../components/Icon'
import EnquiryForm from '../components/EnquiryForm'
import { PageHero, Section } from '../components/ui'
import { site } from '../data/site'
import { getService } from '../data/services'

const subjects = [
  'General enquiry',
  'Service enquiry',
  'Programme enquiry',
  'Project enquiry',
  'School or organisation partnership',
  'Something else',
]

const contactFields = [
  {
    name: 'fullName',
    label: 'Full name',
    type: 'text',
    required: true,
    autoComplete: 'name',
    placeholder: 'Your name',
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
    name: 'subject',
    label: 'Subject',
    type: 'select',
    required: true,
    options: subjects,
  },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    required: true,
    rows: 6,
    placeholder: 'Tell us what you need help with.',
    wide: true,
  },
]

export default function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description:
      'Contact DevTech IT Solutions about technology education, a digital project or a school partnership. Email devtechsolutionsgh@gmail.com.',
  })

  const [searchParams] = useSearchParams()
  const service = getService(searchParams.get('service') || '')

  const initialValues = service
    ? {
        subject: 'Service enquiry',
        message: `I would like to know more about ${service.title} (${service.division}).`,
      }
    : {}

  return (
    <>
      <PageHero
        page="contact"
        eyebrow="Contact us"
        title="Let's Talk Technology"
        subtitle="Whether you want to learn, build or partner with us, we would like to hear from you."
        media={<Media kind="mail" label="Contact DevTech IT Solutions" />}
      />

      <Section>
        <div className="contact-grid">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>How can we help?</h2>
            <p className="section-text">
              Send a message and we will reply with the next steps. For programmes, use the{' '}
              <Link to="/programmes">programmes page</Link>.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <Icon name="mail" size={19} />
                </span>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </div>

              {site.phone && (
                <div className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <Icon name="phone" size={19} />
                  </span>
                  <div>
                    <h3>Phone</h3>
                    <a href={`tel:${site.phone.replace(/\s+/g, '')}`}>{site.phone}</a>
                  </div>
                </div>
              )}

              {site.location && (
                <div className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <Icon name="pin" size={19} />
                  </span>
                  <div>
                    <h3>Location</h3>
                    <p>{site.location}</p>
                  </div>
                </div>
              )}
            </div>

            <p className="contact-note">We aim to reply within a few working days.</p>
          </div>

          <div className="form-card">
            <h2>Send a message</h2>
            <p>Fields marked with an asterisk are required.</p>
            <EnquiryForm
              key={searchParams.get('service') || 'general'}
              formName="contact"
              formType="general"
              fields={contactFields}
              subject="Website enquiry"
              initialValues={initialValues}
              submitLabel="Send Message"
            />
          </div>
        </div>
      </Section>
    </>
  )
}
