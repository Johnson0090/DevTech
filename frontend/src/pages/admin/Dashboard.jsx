import { useOutletContext } from 'react-router-dom'
import { Link } from 'react-router-dom'
import useApi from '../../hooks/useApi'
import { formatDateTime } from '../../lib/format'

const statusLabels = {
  new: 'New',
  read: 'Read',
  responded: 'Responded',
  archived: 'Archived',
  pending: 'Pending',
  contacted: 'Contacted',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
}

function StatCard({ label, value, hint }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value ?? '—'}</strong>
      {hint && <span className="admin-muted">{hint}</span>}
    </div>
  )
}

export default function Dashboard() {
  const { user } = useOutletContext()
  const { data, loading, error } = useApi('/analytics/summary')

  if (loading) return <div className="admin-page admin-muted">Loading dashboard…</div>

  if (error) {
    return (
      <div className="admin-page">
        <h1>Dashboard</h1>
        <p className="form-alert" role="alert">
          {error.message}
          {error.status === 403 ? ' Only administrator accounts can see the dashboard.' : ''}
        </p>
      </div>
    )
  }

  const registrations = data.registrations.byStatus
  const enquiries = data.enquiries.byStatus
  const newEnquiries = enquiries.new || 0
  const pendingRegistrations = registrations.pending || 0

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <div>
          <h1>Welcome back, {user.name.split(' ')[0]}</h1>
          <p className="admin-muted">A summary of the website activity.</p>
        </div>
        <Link className="button button-ghost" to="/" target="_blank" rel="noreferrer">
          Open website
        </Link>
      </header>

      <div className="stat-grid">
        <StatCard label="New enquiries" value={newEnquiries} hint="Waiting for a reply" />
        <StatCard label="Pending registrations" value={pendingRegistrations} hint="To review" />
        <StatCard label="Registrations (7 days)" value={data.registrations.lastSevenDays} />
        <StatCard label="Students" value={data.users.byRole.student || 0} hint={`${data.users.active} active users`} />
        <StatCard label="Published courses" value={data.courses.published} hint={`${data.courses.total} in total`} />
        <StatCard label="Published blog posts" value={data.content.posts} />
        <StatCard label="Published projects" value={data.content.projects} />
        <StatCard label="Instructors" value={data.users.byRole.instructor || 0} />
      </div>

      <div className="admin-columns">
        <section className="admin-panel">
          <div className="admin-panel-head">
            <h2>Recent registrations</h2>
            <Link className="admin-link" to="/admin/registrations">
              View all
            </Link>
          </div>
          {data.recent.registrations.length === 0 ? (
            <p className="admin-muted">No registrations yet.</p>
          ) : (
            <table className="admin-table">
              <tbody>
                {data.recent.registrations.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.full_name}</strong>
                      <br />
                      <span className="admin-muted">{row.programme}</span>
                    </td>
                    <td>{statusLabels[row.status] || row.status}</td>
                    <td className="admin-muted">{formatDateTime(row.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className="admin-panel">
          <div className="admin-panel-head">
            <h2>Recent enquiries</h2>
            <Link className="admin-link" to="/admin/enquiries">
              View all
            </Link>
          </div>
          {data.recent.enquiries.length === 0 ? (
            <p className="admin-muted">No enquiries yet.</p>
          ) : (
            <table className="admin-table">
              <tbody>
                {data.recent.enquiries.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.name}</strong>
                      <br />
                      <span className="admin-muted">{row.email}</span>
                    </td>
                    <td>{statusLabels[row.status] || row.status}</td>
                    <td className="admin-muted">{formatDateTime(row.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  )
}
