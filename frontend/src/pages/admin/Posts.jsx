import { useOutletContext } from 'react-router-dom'
import RecordManager from './RecordManager'
import { resourceCategories } from '../../data/resources'
import { formatDay } from '../../lib/format'

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
]

const categoryOptions = resourceCategories
  .filter((category) => category.id !== 'all')
  .map((category) => ({ value: category.id, label: category.label }))

const fields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'select', options: categoryOptions, required: true },
  { name: 'excerpt', label: 'Summary', type: 'text', wide: true },
  { name: 'content', label: 'Article body', type: 'textarea', rows: 12, required: true },
  { name: 'coverUrl', label: 'Cover image', type: 'image' },
  { name: 'status', label: 'Status', type: 'select', options: statusOptions, required: true },
]

export default function Posts() {
  const { user } = useOutletContext()

  return (
    <RecordManager
      title="Blog & resources"
      description="Articles and tutorials published on the Resources page."
      endpoint="/posts"
      apiOptions={{ listKey: 'posts' }}
      createLabel="New post"
      canDelete={user.role === 'admin'}
      statusOptions={statusOptions}
      filterOptions={statusOptions}
      fields={fields}
      fromRow={(row) => ({
        title: row.title,
        category: row.category,
        excerpt: row.excerpt,
        content: row.content,
        coverUrl: row.cover_url || '',
        status: row.status,
      })}
      columns={[
        { key: 'title', label: 'Title' },
        {
          key: 'category',
          label: 'Category',
          render: (row) =>
            resourceCategories.find((category) => category.id === row.category)?.label || row.category,
        },
        {
          key: 'published_at',
          label: 'Published',
          render: (row) => <span className="admin-muted">{formatDay(row.published_at)}</span>,
        },
      ]}
    />
  )
}
