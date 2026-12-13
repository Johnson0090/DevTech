import { useOutletContext } from 'react-router-dom'
import RecordManager from './RecordManager'

const statusOptions = [
  { value: 'active', label: 'Shown' },
  { value: 'inactive', label: 'Hidden' },
]

const pageOptions = [
  { value: 'home', label: 'Home page' },
  { value: 'about', label: 'About Us' },
  { value: 'services', label: 'Services' },
  { value: 'programmes', label: 'Programmes' },
  { value: 'projects', label: 'Our Projects' },
  { value: 'resources', label: 'Resources' },
  { value: 'contact', label: 'Contact Us' },
  { value: 'schools', label: 'Schools & Organisations' },
]

const pageLabel = (value) => pageOptions.find((option) => option.value === value)?.label || value

const fields = [
  { name: 'imageUrl', label: 'Image', type: 'image', required: true },
  { name: 'caption', label: 'Caption (alt text)', type: 'text', wide: true },
  {
    name: 'page',
    label: 'Page',
    type: 'select',
    options: pageOptions,
    required: true,
    defaultValue: 'home',
  },
  { name: 'sortOrder', label: 'Order (small number shows first)', type: 'number', defaultValue: '0' },
  { name: 'status', label: 'Status', type: 'select', options: statusOptions, required: true, defaultValue: 'active' },
]

export default function HeroSlides() {
  const { user } = useOutletContext()

  return (
    <RecordManager
      title="Hero images"
      description="Photos that slide in the picture frame of each page. Pick the page for each photo. The site shows only photos with status Shown, in order."
      endpoint="/hero-slides"
      apiOptions={{ listKey: 'slides' }}
      createLabel="Add image"
      canDelete={user.role === 'admin'}
      statusOptions={statusOptions}
      statusKey="status"
      filterOptions={statusOptions}
      searchable={false}
      fields={fields}
      fromRow={(row) => ({
        imageUrl: row.image_url || '',
        caption: row.caption || '',
        page: row.page || 'home',
        sortOrder: row.sort_order ?? 0,
        status: row.status,
      })}
      columns={[
        {
          key: 'image_url',
          label: 'Image',
          render: (row) =>
            row.image_url ? (
              <img className="admin-thumb" src={row.image_url} alt={row.caption || 'Hero image'} />
            ) : (
              '—'
            ),
        },
        { key: 'page', label: 'Page', render: (row) => pageLabel(row.page) },
        { key: 'caption', label: 'Caption' },
        { key: 'sort_order', label: 'Order' },
      ]}
    />
  )
}
