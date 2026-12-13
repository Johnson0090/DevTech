import { useOutletContext } from 'react-router-dom'
import RecordManager from './RecordManager'

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
]

const levelOptions = [
  { value: 'starter', label: 'Starter' },
  { value: 'maker', label: 'Maker' },
  { value: 'innovator', label: 'Innovator' },
]

const fields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'level', label: 'Level', type: 'select', options: levelOptions, required: true },
  { name: 'summary', label: 'Summary', type: 'text', wide: true },
  { name: 'description', label: 'Description', type: 'textarea', rows: 6 },
  { name: 'ageGroup', label: 'Age group', type: 'text' },
  { name: 'duration', label: 'Duration', type: 'text', placeholder: 'e.g. 8 weeks' },
  { name: 'price', label: 'Price (optional)', type: 'number' },
  { name: 'imageUrl', label: 'Image', type: 'image' },
  { name: 'status', label: 'Status', type: 'select', options: statusOptions, required: true },
]

export default function Courses() {
  const { user } = useOutletContext()

  return (
    <RecordManager
      title="Courses"
      description="Programmes shown on the website. Only published courses are public."
      endpoint="/courses"
      apiOptions={{ listKey: 'courses' }}
      createLabel="New course"
      canDelete={user.role === 'admin'}
      statusOptions={statusOptions}
      filterOptions={statusOptions}
      fields={fields}
      fromRow={(row) => ({
        title: row.title,
        level: row.level,
        summary: row.summary,
        description: row.description || '',
        ageGroup: row.age_group || '',
        duration: row.duration || '',
        price: row.price ?? '',
        imageUrl: row.image_url || '',
        status: row.status,
      })}
      columns={[
        { key: 'title', label: 'Course' },
        {
          key: 'level',
          label: 'Level',
          render: (row) => row.level.charAt(0).toUpperCase() + row.level.slice(1),
        },
        { key: 'age_group', label: 'Age group' },
        { key: 'duration', label: 'Duration' },
      ]}
    />
  )
}
