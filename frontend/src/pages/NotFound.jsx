import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { Section } from '../components/ui'
import { nav } from '../data/site'

export default function NotFound() {
  usePageMeta({
    title: 'Page not found',
    description: 'The page you are looking for could not be found.',
  })

  return (
    <Section>
      <div className="not-found">
        <p className="eyebrow">404</p>
        <h1>We couldn&apos;t find that page</h1>
        <p className="section-text">
          The address may have changed, or the link may be out of date. These pages might help:
        </p>
        <ul className="not-found-links">
          {nav.map((link) => (
            <li key={link.to}>
              <Link className="button button-ghost button-sm" to={link.to}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="button button-primary" to="/">
          Back to Home
        </Link>
      </div>
    </Section>
  )
}
