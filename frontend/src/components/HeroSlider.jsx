import { useEffect, useState } from 'react'
import Media from './Media'

/**
 * Image slider for the home hero.
 * Slides come from the admin area (hero_slides table).
 * When the admin has added no images, the brand illustration shows instead.
 */
export default function HeroSlider({ slides = [], fallback }) {
  const total = slides.length
  const [rawIndex, setIndex] = useState(0)
  const index = total === 0 ? 0 : Math.min(rawIndex, total - 1)

  useEffect(() => {
    if (total < 2) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % total)
    }, 5000)
    return () => clearInterval(timer)
  }, [total])

  if (total === 0) return fallback || <Media kind="robot" label="Robotics and coding at DevTech" />

  const go = (next) => setIndex((next + total) % total)

  return (
    <div className="hero-slider" role="region" aria-label="Photos of DevTech work">
      <div className="hero-slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide, position) => (
          <div className="hero-slide" key={slide.id} aria-hidden={position !== index}>
            <img
              src={slide.image_url}
              alt={slide.caption || `DevTech photo ${position + 1}`}
              loading={position === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <div className="hero-slider-controls">
          <button type="button" className="hero-slider-arrow" onClick={() => go(index - 1)} aria-label="Previous image">
            ‹
          </button>
          <div className="hero-slider-dots">
            {slides.map((slide, position) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-slider-dot ${position === index ? 'is-active' : ''}`}
                onClick={() => go(position)}
                aria-label={`Show image ${position + 1}`}
                aria-current={position === index}
              />
            ))}
          </div>
          <button type="button" className="hero-slider-arrow" onClick={() => go(index + 1)} aria-label="Next image">
            ›
          </button>
        </div>
      )}
    </div>
  )
}
