import { Link } from 'react-router-dom'
import Icon from './Icon'
import HeroSlider from './HeroSlider'
import useApi from '../hooks/useApi'

export function Section({ id, tone = 'default', className = '', children }) {
  const toneClass = tone === 'subtle' ? 'section-subtle' : tone === 'navy' ? 'section-navy' : ''
  return (
    <section id={id} className={`section ${toneClass} ${className}`.trim()}>
      <div className="container">{children}</div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`section-heading align-${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  )
}

export function PageHero({ page, eyebrow, title, subtitle, actions, media }) {
  const { data } = useApi(page ? `/hero-slides?place=${page}` : null, { auth: false })
  const slides = data?.slides || []

  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {subtitle && <p className="lead">{subtitle}</p>}
          {actions && <div className="hero-actions">{actions}</div>}
        </div>
        {page ? <HeroSlider slides={slides} fallback={media} /> : media}
      </div>
    </section>
  )
}

export function Bullets({ items, className = '' }) {
  return (
    <ul className={`bullets ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={15} strokeWidth={2.4} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function ArrowLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`arrow-link ${className}`.trim()}>
      {children}
      <Icon name="arrow" size={16} />
    </Link>
  )
}

export function CTABand({ title, text, primary, secondary }) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="hero-actions">
          {primary && (
            <Link className="button button-cyan" to={primary.to}>
              {primary.label}
            </Link>
          )}
          {secondary && (
            <Link className="button button-outline-light" to={secondary.to}>
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export function EmptyState({ icon = 'rocket', title, text, action }) {
  return (
    <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">
        <Icon name={icon} size={26} />
      </span>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action && (
        <Link className="button button-primary" to={action.to}>
          {action.label}
        </Link>
      )}
    </div>
  )
}

export function Tag({ children, tone = 'blue' }) {
  return <span className={`tag tag-${tone}`}>{children}</span>
}
