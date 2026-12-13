import { Link } from 'react-router-dom'
import { nav, site } from '../data/site'

const quickLinks = nav.reduce((links, link) => {
  links.push(link)
  if (link.to === '/programmes') {
    links.push({ label: 'Schools & Organisations', to: '/schools' })
  }
  return links
}, [])

const divisions = [
  { label: 'DevTech Academy', to: '/services#academy' },
  { label: 'DevTech Solutions', to: '/services#solutions' },
  { label: 'DevTech Innovation', to: '/services#innovation' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M9 6 4 12l5 6M15 6l5 6-5 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">DevTech</span>
              <span className="brand-sub">IT Solutions</span>
            </span>
          </Link>
          <p>{site.introduction}</p>
          <p className="footer-tagline">{site.tagline}</p>
        </div>

        <div className="footer-column">
          <h2>Quick Links</h2>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h2>Our Divisions</h2>
          <ul>
            {divisions.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h2>Contact</h2>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone.replace(/\s+/g, '')}`}>{site.phone}</a>
              </li>
            )}
            {site.location && <li>{site.location}</li>}
          </ul>

          {site.socials.length > 0 && (
            <ul className="footer-socials">
              {site.socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} {site.name}. All Rights Reserved.
        </p>
        <ul>
          <li>
            <Link to="/privacy">Privacy Policy</Link>
          </li>
          <li>
            <Link to="/terms">Terms and Conditions</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
