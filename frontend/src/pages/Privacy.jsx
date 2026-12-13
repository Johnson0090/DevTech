import usePageMeta from '../hooks/usePageMeta'
import { PageHero, Section } from '../components/ui'
import { site } from '../data/site'

export default function Privacy() {
  usePageMeta({
    title: 'Privacy Policy',
    description: `How ${site.name} handles the information you send through this website.`,
  })

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How information sent through this website is handled."
      />

      <Section>
        <article className="prose">
          <p className="updated">Last updated: November 2026</p>

          <h2>Information we receive</h2>
          <p>
            This website does not have user accounts, and it does not ask you to create a password or
            provide payment details. When you complete an enquiry, registration or partnership form,
            you choose what to share: typically your name, email address, phone number, organisation
            and your message.
          </p>

          <h2>How form submissions work</h2>
          <p>
            There is currently no server that stores form submissions. When you submit a valid form,
            the website opens your email application with a message addressed to {site.email}, and
            you decide whether to send it. A copy of the details is also kept in your own browser’s
            local storage so that you can reopen the message; that copy stays on your device.
          </p>
          <p>
            You can remove that local copy at any time by clearing site data for this website in your
            browser settings.
          </p>

          <h2>How we use your details</h2>
          <p>
            Details you send by email are used only to respond to your enquiry, discuss a programme or
            project, and keep a record of the conversation. We do not sell your information, and we do
            not add you to a mailing list without your agreement.
          </p>

          <h2>Cookies and analytics</h2>
          <p>
            This website does not set advertising or tracking cookies and does not embed third-party
            analytics or social media widgets.
          </p>

          <h2>Third-party services</h2>
          <p>
            The site is served as static files by its hosting provider, which may keep standard access
            logs. Links to external websites are provided for convenience; those sites have their own
            privacy practices.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us what information we hold about you, request a correction, or ask us to
            delete it by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If this policy changes — for example when an online form service is added — the updated
            version will be published on this page with a new date.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy can be sent to{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </article>
      </Section>
    </>
  )
}
