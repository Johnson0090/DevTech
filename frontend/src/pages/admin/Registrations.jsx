import { useOutletContext } from 'react-router-dom'
import RecordManager from './RecordManager'
import { formatDateTime } from '../../lib/format'

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'cancelled', label: 'Cancelled' },
]

export default function Registrations() {
  const { user } = useOutletContext()

  return (
    <RecordManager
      title="Registrations"
      description="Programme registrations submitted on the website."
      endpoint="/registrations"
      apiOptions={{ listKey: 'registrations' }}
      canCreate={false}
      editable={false}
      canDelete={user.role === 'admin'}
      statusOptions={statusOptions}
      filterOptions={statusOptions}
      emptyText="No registrations yet."
      columns={[
        {
          key: 'full_name',
          label: 'Learner',
          render: (row) => (
            <>
              <strong>{row.full_name}</strong>
              <br />
              <a className="admin-link" href={`mailto:${row.email}`}>
                {row.email}
              </a>
            </>
          ),
        },
        { key: 'phone', label: 'Phone' },
        { key: 'programme', label: 'Programme' },
        { key: 'age_group', label: 'Age group' },
        { key: 'school', label: 'School' },
        {
          key: 'created_at',
          label: 'Received',
          render: (row) => <span className="admin-muted">{formatDateTime(row.created_at)}</span>,
        },
      ]}
    />
  )
}
