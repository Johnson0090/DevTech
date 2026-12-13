import usePageMeta from '../hooks/usePageMeta'
import { PageHero, Section } from '../components/ui'
import { site } from '../data/site'

export default function Terms() {
  usePageMeta({
    title: 'Terms and Conditions',
    description: `Terms for using the ${site.name} website and its content.`,
  })

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        subtitle="Terms for using this website and its content."
      />

      <Section>
        <article className="prose">
          <p className="updated">Last updated: November 2026</p>

          <h2>Using this website</h2>
          <p>
            This website is provided by {site.name} to describe our services, programmes and work. You
            may browse it, print pages and share links for personal or organisational use. You may not
            copy large parts of the content, or present it as your own, without written permission.
          </p>

          <h2>Information on the site</h2>
          <p>
            We aim to keep descriptions of services, programmes and resources accurate and current.
            Details such as programme schedules, fees and availability are confirmed directly with
            participants and clients, and are not published here as fixed prices or dates. Content is
            provided for general information and does not create a contract on its own.
          </p>

          <h2>Enquiries and registrations</h2>
          <p>
            Submitting a form on this website is an enquiry, not a confirmed booking or payment.
            Programme places, project work and partnerships are agreed separately in writing or by
            email.
          </p>

          <h2>Links to other websites</h2>
          <p>
            Where this site links to external websites, those sites are responsible for their own
            content and terms. A link does not imply that we endorse everything published there.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The {site.name} name, logo, written content and project descriptions on this website
            belong to {site.name}. Example code in learning resources may be used by learners in their
            own projects.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            We take care to keep the site working and its content correct, but we cannot guarantee
            uninterrupted availability. To the extent permitted by law, {site.name} is not liable for
            loss arising from reliance on general information published here.
          </p>

          <h2>Changes</h2>
          <p>
            These terms may be updated as the website develops. The current version always appears on
            this page.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </article>
      </Section>
    </>
  )
}
