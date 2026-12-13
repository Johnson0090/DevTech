import { useOutletContext } from 'react-router-dom'
import RecordManager from './RecordManager'
import { formatDay } from '../../lib/format'

const roleOptions = [
  { value: 'student', label: 'Student' },
  { value: 'instructor', label: 'Instructor' },
  { value: 'admin', label: 'Administrator' },
]

const statusOptions = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]

const fields = [
  { name: 'name', label: 'Full name', type: 'text', required: true },
  { name: 'email', label: 'Email address', type: 'email', required: true },
  { name: 'role', label: 'Role', type: 'select', options: roleOptions, required: true },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    requiredOnCreate: true,
    placeholder: 'Leave blank to keep the current password',
  },
  { name: 'phone', label: 'Phone', type: 'text' },
  { name: 'status', label: 'Status', type: 'select', options: statusOptions, required: true },
]

export default function Users() {
  const { user } = useOutletContext()

  if (user.role !== 'admin') {
    return (
      <div className="admin-page">
        <h1>Users</h1>
        <p className="form-alert" role="alert">
          Only administrators can manage user accounts.
        </p>
      </div>
    )
  }

  return (
    <RecordManager
      title="Users"
      description="Administrators, instructors and student accounts."
      endpoint="/users"
      apiOptions={{ listKey: 'users' }}
      createLabel="New user"
      canDelete
      statusOptions={statusOptions}
      filterOptions={roleOptions}
      filterKey="role"
      fields={fields}
      fromRow={(row) => ({
        name: row.name,
        email: row.email,
        role: row.role,
        password: '',
        phone: row.phone || '',
        status: row.status,
      })}
      columns={[
        {
          key: 'name',
          label: 'User',
          render: (row) => (
            <>
              <strong>{row.name}</strong>
              <br />
              <span className="admin-muted">{row.email}</span>
            </>
          ),
        },
        {
          key: 'role',
          label: 'Role',
          render: (row) => (row.id === user.id ? `${row.role} (you)` : row.role),
        },
        { key: 'phone', label: 'Phone' },
        {
          key: 'created_at',
          label: 'Added',
          render: (row) => <span className="admin-muted">{formatDay(row.created_at)}</span>,
        },
      ]}
    />
  )
}
