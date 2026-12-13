import { useCallback, useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { formatDateTime } from '../../lib/format'

export default function Notifications() {
  const [items, setItems] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({ title: '', body: '', userId: '' })

  const load = useCallback(async () => {
    try {
      const [notifications, people] = await Promise.all([
        api('/notifications/admin/all?limit=100'),
        api('/users?limit=100'),
      ])
      setError('')
      setItems(notifications.notifications)
      setUsers(people.users)
    } catch (caught) {
      setError(caught.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // Data fetching: state is updated after the API request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [load])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    if (!form.title.trim() || !form.body.trim()) {
      setError('A title and a message are required.')
      return
    }
    setSending(true)
    setError('')
    try {
      await api('/notifications', {
        method: 'POST',
        body: {
          title: form.title.trim(),
          body: form.body.trim(),
          userId: form.userId ? Number(form.userId) : null,
        },
      })
      setForm({ title: '', body: '', userId: '' })
      setNotice('Notification sent.')
      await load()
    } catch (caught) {
      setError(caught.message)
    } finally {
      setSending(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this notification?')) return
    try {
      await api(`/notifications/${id}`, { method: 'DELETE' })
      setNotice('Notification deleted.')
      await load()
    } catch (caught) {
      setError(caught.message)
    }
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <div>
          <h1>Notifications</h1>
          <p className="admin-muted">
            Send an announcement to everyone, or a message to one account. Users see these in their
            notifications feed after signing in.
          </p>
        </div>
      </header>

      <section className="admin-panel">
        <h2>Send a notification</h2>
        <form onSubmit={handleSubmit} className="admin-notify-form" noValidate>
          <div className="field">
            <label htmlFor="notify-recipient">Recipient</label>
            <select
              id="notify-recipient"
              value={form.userId}
              onChange={(event) => setForm((current) => ({ ...current, userId: event.target.value }))}
            >
              <option value="">Everyone (announcement)</option>
              {users.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name} — {person.role}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="notify-title">Title</label>
            <input
              id="notify-title"
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            />
          </div>

          <div className="field">
            <label htmlFor="notify-body">Message</label>
            <textarea
              id="notify-body"
              rows={4}
              value={form.body}
              onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))}
            />
          </div>

          <button type="submit" className="button button-primary" disabled={sending}>
            {sending ? 'Sending…' : 'Send notification'}
          </button>
        </form>
      </section>

      {error && (
        <p className="form-alert" role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className="admin-notice" role="status">
          {notice}
        </p>
      )}

      <section className="admin-panel">
        <h2>Sent notifications</h2>
        {loading ? (
          <p className="admin-muted">Loading…</p>
        ) : items.length === 0 ? (
          <p className="admin-muted">No notifications yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Recipient</th>
                <th scope="col">Sent</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.title}</strong>
                    <br />
                    <span className="admin-clip admin-muted">{item.body}</span>
                  </td>
                  <td>{item.recipient_name || 'Everyone'}</td>
                  <td className="admin-muted">{formatDateTime(item.created_at)}</td>
                  <td className="admin-actions">
                    <button type="button" className="admin-link is-danger" onClick={() => handleDelete(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}
