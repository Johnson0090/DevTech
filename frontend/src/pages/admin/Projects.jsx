import { useOutletContext } from 'react-router-dom'
import RecordManager from './RecordManager'
import { projectCategories } from '../../data/projects'

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
]

const categoryOptions = projectCategories
  .filter((category) => category.id !== 'all')
  .map((category) => ({ value: category.id, label: category.label }))

const fields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'select', options: categoryOptions, required: true },
  { name: 'summary', label: 'Summary', type: 'text', wide: true },
  { name: 'description', label: 'Description', type: 'textarea', rows: 8 },
  { name: 'client', label: 'Client', type: 'text' },
  { name: 'year', label: 'Year', type: 'number' },
  { name: 'imageUrl', label: 'Image', type: 'image' },
  { name: 'status', label: 'Status', type: 'select', options: statusOptions, required: true },
]

export default function Projects() {
  const { user } = useOutletContext()

  return (
    <RecordManager
      title="Projects"
      description="Portfolio entries shown on the Projects page."
      endpoint="/projects"
      apiOptions={{ listKey: 'projects' }}
      createLabel="New project"
      canDelete={user.role === 'admin'}
      statusOptions={statusOptions}
      filterOptions={statusOptions}
      fields={fields}
      fromRow={(row) => ({
        title: row.title,
        category: row.category,
        summary: row.summary,
        description: row.description || '',
        client: row.client || '',
        year: row.year ?? '',
        imageUrl: row.image_url || '',
        status: row.status,
      })}
      columns={[
        { key: 'title', label: 'Project' },
        {
          key: 'category',
          label: 'Category',
          render: (row) =>
            projectCategories.find((category) => category.id === row.category)?.label || row.category,
        },
        { key: 'client', label: 'Client' },
        { key: 'year', label: 'Year' },
      ]}
    />
  )
}
