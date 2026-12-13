import { useEffect, useState } from 'react'
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { clearSession, getToken, loadSession } from '../../lib/api'
import usePageMeta from '../../hooks/usePageMeta'

const links = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/enquiries', label: 'Enquiries' },
  { to: '/admin/registrations', label: 'Registrations' },
  { to: '/admin/courses', label: 'Courses' },
  { to: '/admin/hero', label: 'Hero images' },
  { to: '/admin/posts', label: 'Blog' },
  { to: '/admin/projects', label: 'Projects' },
  { to: '/admin/notifications', label: 'Notifications' },
  { to: '/admin/users', label: 'Users', adminOnly: true },
]

export default function AdminLayout() {
  usePageMeta({ title: 'Admin', description: 'DevTech admin area.' })

  const navigate = useNavigate()
  const location = useLocation()
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(() => Boolean(getToken()))

  useEffect(() => {
    if (!getToken()) return undefined
    let active = true
    loadSession()
      .then((found) => {
        if (active) setUser(found)
      })
      .catch(() => {
        clearSession()
      })
      .finally(() => {
        if (active) setChecking(false)
      })
    return () => {
      active = false
    }
  }, [])

  if (!getToken()) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  if (checking) {
    return (
      <div className="admin-loading" role="status">
        Checking your session…
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  function handleSignOut() {
    clearSession()
    navigate('/admin/login', { replace: true })
  }

  const visibleLinks = links.filter((link) => !link.adminOnly || user.role === 'admin')

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>
            <strong>DevTech</strong>
            <small>Admin</small>
          </span>
        </div>

        <nav className="admin-nav" aria-label="Admin sections">
          {visibleLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-account">
          <p>
            {user.name}
            <small>{user.role}</small>
          </p>
          <button type="button" className="button button-ghost" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <Outlet context={{ user }} />
      </div>
    </div>
  )
}
