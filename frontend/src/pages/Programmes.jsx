import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import useApi from '../hooks/useApi'
import Media from '../components/Media'
import Icon from '../components/Icon'
import EnquiryForm from '../components/EnquiryForm'
import { CTABand, PageHero, Section, SectionHeading } from '../components/ui'
import { PackageCard } from '../components/cards'
import { ageGroups, packages, programmeOptions, specialProgrammes } from '../data/programmes'
import { mapCourse } from '../lib/content'

function buildRegistrationFields(options) {
  return [
  {
    name: 'fullName',
    label: 'Full name',
    type: 'text',
    required: true,
    autoComplete: 'name',
    placeholder: 'e.g. Ama Mensah',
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
    required: true,
    autoComplete: 'tel',
    placeholder: '+233 …',
  },
  {
    name: 'programme',
    label: 'Programme of interest',
    type: 'select',
    required: true,
    options,
  },
  {
    name: 'ageGroup',
    label: 'Age group',
    type: 'select',
    required: true,
    options: ageGroups,
  },
  {
    name: 'school',
    label: 'School or organisation',
    type: 'text',
    placeholder: 'If registering on behalf of a school',
  },
  {
    name: 'message',
    label: 'Anything we should know?',
    type: 'textarea',
    rows: 4,
    placeholder: 'Preferred start period, current experience level, questions…',
    wide: true,
  },
  ]
}

export default function Programmes() {
  usePageMeta({
    title: 'Programmes',
    description:
      'Starter, Maker and Innovator technology programmes for learners, plus robotics clubs, coding bootcamps, teacher training and digital skills workshops.',
  })

  const [searchParams] = useSearchParams()
  const requested = searchParams.get('programme') || ''

  const { data, loading, error } = useApi('/courses?limit=100', { auth: false })

  const programmes = useMemo(() => {
    const fromApi = (data?.courses || []).map(mapCourse)
    return fromApi.length > 0 ? fromApi : packages
  }, [data])

  const programmeNames = useMemo(() => {
    const fromApi = (data?.courses || []).map((course) => course.title)
    if (fromApi.length === 0) return programmeOptions
    return [...fromApi, ...specialProgrammes.map((item) => item.title)]
  }, [data])

  const registrationFields = useMemo(
    () => buildRegistrationFields(programmeNames),
    [programmeNames],
  )

  const initialValues = requested && programmeNames.includes(requested) ? { programme: requested } : {}

  return (
    <>
      <PageHero
        page="programmes"
        eyebrow="Programmes"
        title="Explore. Learn. Build. Innovate."
        subtitle="Practical technology skills for learners, from first steps to independent projects."
        actions={
          <a className="button button-primary" href="#register">
            Register Interest
          </a>
        }
        media={<Media kind="school" label="Learners in a DevTech programme" />}
      />

      <Section>
        <SectionHeading
          eyebrow="Training packages"
          title="Three stages of learning"
          text="Start with the basics, then build and innovate."
        />

        {loading && !error ? (
          <p className="section-text">Loading programmes…</p>
        ) : (
          <div className="package-grid">
            {programmes.map((item) => (
              <PackageCard item={item} key={item.id} />
            ))}
          </div>
        )}

        <p className="fine-print">
          Fees, dates and venues are confirmed after registration.
        </p>
      </Section>

      <Section tone="subtle" id="special-programmes">
        <SectionHeading
          eyebrow="Special programmes"
          title="Training shaped around a specific group"
          text="For schools, teachers, organisations and community groups."
        />

        <div className="special-grid">
          {specialProgrammes.map((item) => (
            <article className="special-card" key={item.id}>
              <span className="value-icon" aria-hidden="true">
                <Icon name={item.icon} size={20} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link
                className="arrow-link"
                to={`/programmes?programme=${encodeURIComponent(item.title)}#register`}
              >
                Register interest
                <Icon name="arrow" size={16} />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section id="register">
        <div className="split split-wide">
          <div className="split-copy">
            <p className="eyebrow">Registration</p>
            <h2>Register your interest</h2>
            <p>
              Fill in the form and we will reply with the next available programme and what to
              prepare. Registration is an enquiry, not a payment.
            </p>
          </div>

          <div className="form-card">
            <EnquiryForm
              key={requested}
              formName="registration"
              mode="registration"
              fields={registrationFields}
              subject="Programme registration"
              initialValues={initialValues}
              submitLabel="Submit Registration"
              successTitle="Thank you — your registration has been received."
              successText="We will contact you with the next available programme and what to prepare."
            />
          </div>
        </div>
      </Section>

      <CTABand
        title="Looking for training for a whole school?"
        text="We design programmes for schools and organisations, including clubs and teacher training."
        primary={{ to: '/schools', label: 'Schools & Organisations' }}
        secondary={{ to: '/contact', label: 'Contact Us' }}
      />
    </>
  )
}
