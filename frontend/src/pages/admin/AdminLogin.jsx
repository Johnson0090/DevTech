import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login } from '../../lib/api'
import usePageMeta from '../../hooks/usePageMeta'

export default function AdminLogin() {
  usePageMeta({ title: 'Admin Sign In', description: 'Sign in to the DevTech admin area.' })

  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const user = await login(email, password)
      const next = location.state?.from?.pathname || (user.role === 'student' ? '/admin' : '/admin')
      navigate(next, { replace: true })
    } catch (caught) {
      setError(caught.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-login">
      <form className="admin-login-card" onSubmit={handleSubmit} noValidate>
        <p className="eyebrow">DevTech Admin</p>
        <h1>Sign in</h1>
        <p className="admin-muted">Use the administrator or instructor account given to you.</p>

        <div className="field">
          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {error && (
          <p className="form-alert" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button button-primary" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign In'}
        </button>

        <p className="admin-muted admin-login-back">
          <Link to="/">← Back to the website</Link>
        </p>
      </form>
    </div>
  )
}
