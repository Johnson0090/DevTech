import { iconPaths } from './iconPaths'

/**
 * Illustration panel used wherever a photograph has not been supplied yet.
 * Renders a consistent, brand-coloured graphic per category instead of a
 * generic stock placeholder, so no invented imagery appears on the site.
 */
export default function Media({ kind = 'code', label, className = '', decorative = false, src }) {
  const shape = iconPaths[kind] || iconPaths.code

  if (src) {
    return (
      <div className={`media ${className}`}>
        <img
          className="media-image"
          src={src}
          alt={decorative ? '' : label || ''}
          loading="lazy"
        />
      </div>
    )
  }

  const accessibility = decorative
    ? { 'aria-hidden': 'true' }
    : { role: 'img', 'aria-label': label || `${kind} illustration` }

  return (
    <div className={`media ${className}`} {...accessibility}>
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id={`media-bg-${kind}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#102A56" />
            <stop offset="100%" stopColor="#1769AA" />
          </linearGradient>
          <pattern id={`media-dots-${kind}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="rgba(255,255,255,0.16)" />
          </pattern>
        </defs>

        <rect width="400" height="250" fill={`url(#media-bg-${kind})`} />
        <rect width="400" height="250" fill={`url(#media-dots-${kind})`} />

        <circle cx="332" cy="42" r="78" fill="rgba(0,184,217,0.18)" />
        <circle cx="332" cy="42" r="46" fill="rgba(0,184,217,0.16)" />
        <circle cx="58" cy="216" r="64" fill="rgba(255,255,255,0.06)" />

        <g transform="translate(160 85) scale(3.3)" stroke="#ffffff" fill="none" strokeWidth="1.5" opacity="0.95">
          {shape}
        </g>

        <path d="M40 210h72" stroke="rgba(0,184,217,0.9)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  )
}
