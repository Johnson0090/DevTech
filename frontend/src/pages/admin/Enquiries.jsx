import { useOutletContext } from 'react-router-dom'
import RecordManager from './RecordManager'
import { formatDateTime } from '../../lib/format'

const statusOptions = [
  { value: 'new', label: 'New' },
  { value: 'read', label: 'Read' },
  { value: 'responded', label: 'Responded' },
  { value: 'archived', label: 'Archived' },
]

export default function Enquiries() {
  const { user } = useOutletContext()

  return (
    <RecordManager
      title="Enquiries"
      description="Messages from the contact and schools forms."
      endpoint="/enquiries"
      apiOptions={{ listKey: 'enquiries' }}
      canCreate={false}
      editable={false}
      canDelete={user.role === 'admin'}
      statusOptions={statusOptions}
      filterOptions={statusOptions}
      emptyText="No enquiries yet."
      columns={[
        {
          key: 'name',
          label: 'From',
          render: (row) => (
            <>
              <strong>{row.name}</strong>
              <br />
              <a className="admin-link" href={`mailto:${row.email}`}>
                {row.email}
              </a>
            </>
          ),
        },
        {
          key: 'form_type',
          label: 'Form',
          render: (row) => (row.form_type === 'school' ? 'School' : 'General'),
        },
        { key: 'organisation', label: 'Organisation' },
        { key: 'service', label: 'Subject / service' },
        {
          key: 'message',
          label: 'Message',
          render: (row) => <span className="admin-clip">{row.message}</span>,
        },
        {
          key: 'created_at',
          label: 'Received',
          render: (row) => <span className="admin-muted">{formatDateTime(row.created_at)}</span>,
        },
      ]}
    />
  )
}
