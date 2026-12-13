import { useCallback, useEffect, useMemo, useState } from 'react'
import { api, uploadImage } from '../../lib/api'

function emptyValues(fields) {
  const values = {}
  fields.forEach((field) => {
    values[field.name] = field.defaultValue ?? ''
  })
  return values
}

function valuesFromRow(fields, row) {
  const values = {}
  fields.forEach((field) => {
    const raw = row[field.key || field.name]
    values[field.name] = raw === null || raw === undefined ? '' : String(raw)
  })
  return values
}

/**
 * Table + create/edit form for one API resource.
 *
 * Props:
 * - fields: form field config (name, label, type, options, required, wide)
 * - columns: table columns ({ key, label, render(row) })
 * - fromRow(row): map an API record to form values
 * - statusOptions/statusKey: optional inline status select
 */
export default function RecordManager({
  title,
  description,
  endpoint,
  fields,
  columns = [],
  fromRow,
  createLabel = 'Add new',
  canCreate = true,
  canDelete = false,
  editable = true,
  searchable = true,
  statusOptions,
  statusKey = 'status',
  statusPatch = true,
  emptyText = 'Nothing here yet.',
  apiOptions = {},
  filterOptions,
  filterKey = 'status',
}) {
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [editing, setEditing] = useState(null) // null | 'new' | row
  const [values, setValues] = useState({})
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [library, setLibrary] = useState({
    field: null,
    loading: false,
    images: [],
    nextCursor: null,
    error: '',
  })

  const limit = 20

  const load = useCallback(async () => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) })
    if (search.trim()) params.set('search', search.trim())
    if (filter) params.set(filterKey, filter)
    // Staff lists show drafts too when no status filter is chosen.
    if (!filter && filterKey === 'status') params.set('status', 'all')
    try {
      const data = await api(`${endpoint}?${params.toString()}`)
      setError('')
      setRows(data[apiOptions.listKey] || [])
      setTotal(data.total ?? 0)
    } catch (caught) {
      setError(caught.message)
    } finally {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, page, search, filter, filterKey])

  useEffect(() => {
    // Data fetching: state is updated after the API request resolves.
    load()
  }, [load])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  const pageCount = Math.max(1, Math.ceil(total / limit))

  function openCreate() {
    setEditing('new')
    setValues(emptyValues(fields))
    setFormError('')
  }

  function openEdit(row) {
    setEditing(row)
    setValues(fromRow ? fromRow(row) : valuesFromRow(fields, row))
    setFormError('')
  }

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
  }

  async function handleUpload(fieldName, file) {
    if (!file) return
    setUploading(true)
    setFormError('')
    try {
      const uploaded = await uploadImage(file)
      update(fieldName, uploaded.url)
    } catch (caught) {
      setFormError(caught.message)
    } finally {
      setUploading(false)
    }
  }

  async function openLibrary(fieldName) {
    setLibrary({ field: fieldName, loading: true, images: [], nextCursor: null, error: '' })
    try {
      const data = await api('/uploads/library?limit=24')
      setLibrary({
        field: fieldName,
        loading: false,
        images: data.images || [],
        nextCursor: data.nextCursor || null,
        error: '',
      })
    } catch (caught) {
      setLibrary((current) => ({ ...current, loading: false, error: caught.message }))
    }
  }

  async function loadMoreImages() {
    if (!library.nextCursor || library.loading) return
    setLibrary((current) => ({ ...current, loading: true, error: '' }))
    try {
      const data = await api(
        `/uploads/library?limit=24&cursor=${encodeURIComponent(library.nextCursor)}`,
      )
      setLibrary((current) => ({
        ...current,
        loading: false,
        images: [...current.images, ...(data.images || [])],
        nextCursor: data.nextCursor || null,
      }))
    } catch (caught) {
      setLibrary((current) => ({ ...current, loading: false, error: caught.message }))
    }
  }

  function closeLibrary() {
    setLibrary({ field: null, loading: false, images: [], nextCursor: null, error: '' })
  }

  function pickImage(url) {
    if (library.field) update(library.field, url)
    closeLibrary()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return
    const missing = fields.find(
      (field) =>
        (field.required || (editing === 'new' && field.requiredOnCreate)) &&
        String(values[field.name] ?? '').trim() === '',
    )
    if (missing) {
      setFormError(`${missing.label} is required.`)
      return
    }

    setSaving(true)
    setFormError('')
    try {
      if (editing === 'new') {
        await api(endpoint, { method: 'POST', body: values })
      } else {
        await api(`${endpoint}/${editing.id}`, { method: 'PATCH', body: values })
      }
      setEditing(null)
      setNotice(editing === 'new' ? 'Created.' : 'Saved.')
      if (editing === 'new') setPage(1)
      await load()
    } catch (caught) {
      setFormError(caught.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(row) {
    if (!window.confirm(`Delete this record? This cannot be undone.`)) return
    try {
      await api(`${endpoint}/${row.id}`, { method: 'DELETE' })
      setNotice('Deleted.')
      await load()
    } catch (caught) {
      setError(caught.message)
    }
  }

  async function changeStatus(row, nextStatus) {
    try {
      await api(`${endpoint}/${row.id}`, {
        method: 'PATCH',
        body: { [statusKey]: nextStatus },
      })
      setNotice('Status updated.')
      await load()
    } catch (caught) {
      setError(caught.message)
    }
  }

  const tableColumns = useMemo(() => {
    const list = [...columns]
    if (statusOptions && !list.some((column) => column.key === statusKey)) {
      list.push({
        key: statusKey,
        label: 'Status',
        render: (row) => row[statusKey],
      })
    }
    return list
  }, [columns, statusOptions, statusKey])

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <div>
          <h1>{title}</h1>
          {description && <p className="admin-muted">{description}</p>}
        </div>
        {canCreate && (
          <button type="button" className="button button-primary" onClick={openCreate}>
            {createLabel}
          </button>
        )}
      </header>

      <div className="admin-toolbar">
        {searchable && (
          <input
            type="search"
            className="admin-search"
            placeholder="Search"
            value={search}
            onChange={(event) => {
              setPage(1)
              setSearch(event.target.value)
            }}
          />
        )}
        {filterOptions && (
          <select
            value={filter}
            onChange={(event) => {
              setPage(1)
              setFilter(event.target.value)
            }}
            aria-label="Filter"
          >
            <option value="">All</option>
            {filterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
        <span className="admin-muted">{total} total</span>
      </div>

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

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              {tableColumns.map((column) => (
                <th key={column.key} scope="col">
                  {column.label}
                </th>
              ))}
              <th scope="col">
                <span className="visually-hidden">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={tableColumns.length + 1} className="admin-empty">
                  Loading…
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={tableColumns.length + 1} className="admin-empty">
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id}>
                  {tableColumns.map((column) => (
                    <td key={column.key}>
                      {column.key === statusKey && statusOptions && statusPatch ? (
                        <select
                          className={`admin-status status-${row[statusKey]}`}
                          value={row[statusKey]}
                          onChange={(event) => changeStatus(row, event.target.value)}
                          aria-label="Change status"
                        >
                          {statusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      ) : column.render ? (
                        column.render(row)
                      ) : (
                        row[column.key] ?? '—'
                      )}
                    </td>
                  ))}
                  <td className="admin-actions">
                    {editable && (
                      <button type="button" className="admin-link" onClick={() => openEdit(row)}>
                        Edit
                      </button>
                    )}
                    {canDelete && (
                      <button type="button" className="admin-link is-danger" onClick={() => handleDelete(row)}>
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pageCount > 1 && (
        <div className="admin-pager">
          <button
            type="button"
            className="button button-ghost"
            disabled={page <= 1}
            onClick={() => setPage((value) => value - 1)}
          >
            Previous
          </button>
          <span className="admin-muted">
            Page {page} of {pageCount}
          </span>
          <button
            type="button"
            className="button button-ghost"
            disabled={page >= pageCount}
            onClick={() => setPage((value) => value + 1)}
          >
            Next
          </button>
        </div>
      )}

      {editing && (
        <div className="admin-modal" role="dialog" aria-modal="true" aria-label={editing === 'new' ? createLabel : `Edit ${title}`}>
          <form className="admin-modal-card" onSubmit={handleSubmit} noValidate>
            <h2>{editing === 'new' ? createLabel : `Edit record #${editing.id}`}</h2>

            <div className="admin-form-grid">
              {fields.map((field) => {
                const id = `field-${field.name}`
                return (
                  <div className={`field ${field.wide || field.type === 'textarea' ? 'field-wide' : ''}`} key={field.name}>
                    <label htmlFor={id}>
                      {field.label}
                      {field.required ? <span className="required"> *</span> : null}
                    </label>

                    {field.type === 'textarea' ? (
                      <textarea
                        id={id}
                        rows={field.rows || 6}
                        value={values[field.name] ?? ''}
                        onChange={(event) => update(field.name, event.target.value)}
                      />
                    ) : field.type === 'select' ? (
                      <select
                        id={id}
                        value={values[field.name] ?? ''}
                        onChange={(event) => update(field.name, event.target.value)}
                      >
                        {field.allowEmpty && <option value="">—</option>}
                        {field.options.map((option) => {
                          const value = typeof option === 'string' ? option : option.value
                          const label = typeof option === 'string' ? option : option.label
                          return (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          )
                        })}
                      </select>
                    ) : field.type === 'image' ? (
                      <div className="admin-image-field">
                        <input
                          id={id}
                          type="text"
                          value={values[field.name] ?? ''}
                          placeholder="https://…"
                          onChange={(event) => update(field.name, event.target.value)}
                        />
                        <label className="button button-ghost admin-upload">
                          {uploading ? 'Uploading…' : 'Upload image'}
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            disabled={uploading}
                            onChange={(event) => handleUpload(field.name, event.target.files?.[0])}
                          />
                        </label>
                        <button
                          type="button"
                          className="button button-ghost admin-upload"
                          onClick={() => openLibrary(field.name)}
                        >
                          Choose existing
                        </button>
                        {values[field.name] ? (
                          <img className="admin-image-preview" src={values[field.name]} alt="" />
                        ) : null}
                      </div>
                    ) : (
                      <input
                        id={id}
                        type={field.type || 'text'}
                        value={values[field.name] ?? ''}
                        placeholder={field.placeholder}
                        onChange={(event) => update(field.name, event.target.value)}
                      />
                    )}
                  </div>
                )
              })}
            </div>

            {formError && (
              <p className="form-alert" role="alert">
                {formError}
              </p>
            )}

            <div className="admin-modal-actions">
              <button type="button" className="button button-ghost" onClick={() => setEditing(null)}>
                Cancel
              </button>
              <button type="submit" className="button button-primary" disabled={saving || uploading}>
                {saving ? 'Saving…' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
      {library.field && (
        <div className="admin-modal" role="dialog" aria-modal="true" aria-label="Choose an image">
          <div className="admin-modal-card admin-library-card">
            <h2>Choose an image</h2>
            <p className="admin-muted">
              These images are already in your Cloudinary account. Pick one to skip a new upload.
            </p>

            {library.error && (
              <p className="form-alert" role="alert">
                {library.error}
              </p>
            )}

            {library.images.length === 0 && library.loading ? (
              <p className="admin-muted">Loading…</p>
            ) : library.images.length === 0 ? (
              <p className="admin-muted">No images found yet. Upload one instead.</p>
            ) : (
              <div className="admin-library-grid">
                {library.images.map((image) => (
                  <button
                    type="button"
                    key={image.publicId}
                    className={`admin-library-item${values[library.field] === image.url ? ' is-selected' : ''}`}
                    onClick={() => pickImage(image.url)}
                    title={image.publicId}
                  >
                    <img src={image.url} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            <div className="admin-modal-actions">
              {library.nextCursor && (
                <button
                  type="button"
                  className="button button-ghost"
                  disabled={library.loading}
                  onClick={loadMoreImages}
                >
                  {library.loading ? 'Loading…' : 'Load more'}
                </button>
              )}
              <button type="button" className="button button-ghost" onClick={closeLibrary}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
