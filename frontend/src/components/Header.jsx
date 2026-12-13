import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, site } from '../data/site'
import Icon from './Icon'

function Logo() {
  return (
    <Link className="brand" to="/" aria-label={`${site.name} home`}>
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
  )
}

export default function Header() {
  // Menu state is tied to the route it was opened on, so navigating closes it
  // without a state sync effect.
  const [openFor, setOpenFor] = useState(null)
  const { pathname } = useLocation()
  const open = openFor === pathname
  const closeMenu = () => setOpenFor(null)

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') setOpenFor(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        <nav
          id="site-navigation"
          className={`site-nav ${open ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {nav.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
          <Link className="button button-primary nav-cta" to="/contact" onClick={closeMenu}>
            Get Started
          </Link>
        </nav>

        <Link className="button button-primary header-cta" to="/contact">
          Get Started
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => (open ? closeMenu() : setOpenFor(pathname))}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  )
}
