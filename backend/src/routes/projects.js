import { Router } from 'express'
import { query } from '../config/db.js'
import { authenticate, optionalAuth, staffOnly, adminOnly } from '../middleware/auth.js'
import { uniqueSlug } from '../lib/slug.js'
import {
  integer,
  like,
  notFound,
  oneOf,
  optionalEnum,
  optionalText,
  pagination,
  text,
} from '../lib/validate.js'

const router = Router()
const statuses = ['draft', 'published']

const isStaff = (user) => user && ['admin', 'instructor'].includes(user.role)

async function findProject(id) {
  const rows = await query('SELECT * FROM projects WHERE id = ? LIMIT 1', [id])
  if (rows.length === 0) throw notFound('Project not found.')
  return rows[0]
}

router.get('/', optionalAuth, async (req, res) => {
  const { page, limit, offset } = pagination(req.query)
  const filters = []
  const params = []

  if (isStaff(req.user) && req.query.status === 'all') {
    // Staff may list every project; no status filter.
  } else if (isStaff(req.user) && statuses.includes(req.query.status)) {
    filters.push('status = ?')
    params.push(req.query.status)
  } else {
    filters.push("status = 'published'")
  }

  const category = String(req.query.category || '').trim()
  if (category && category !== 'All') {
    filters.push('category = ?')
    params.push(category)
  }
  const search = String(req.query.search || '').trim()
  if (search) {
    filters.push('(title LIKE ? OR summary LIKE ?)')
    params.push(like(search), like(search))
  }

  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : ''
  const countRows = await query(`SELECT COUNT(*) AS total FROM projects${where}`, params)
  const projects = await query(
    `SELECT * FROM projects${where} ORDER BY COALESCE(year, 0) DESC, created_at DESC LIMIT ${limit} OFFSET ${offset}`,
    params,
  )
  res.json({ projects, total: Number(countRows[0].total), page, limit })
})

router.get('/:slug', optionalAuth, async (req, res) => {
  const rows = await query('SELECT * FROM projects WHERE slug = ? LIMIT 1', [req.params.slug])
  const project = rows[0]
  if (!project || (project.status !== 'published' && !isStaff(req.user))) throw notFound('Project not found.')
  res.json({ project })
})

router.post('/', authenticate, staffOnly, async (req, res) => {
  const title = text(req.body?.title, 'Title', { max: 200 })
  const slug = await uniqueSlug(query, 'projects', req.body?.slug || title)
  const summary = optionalText(req.body?.summary, 'Summary', { max: 400 }) || ''
  const description = optionalText(req.body?.description, 'Description', { max: 100000 })
  const category = optionalText(req.body?.category, 'Category', { max: 80 }) || 'Project'
  const client = optionalText(req.body?.client, 'Client', { max: 160 })
  const year = req.body?.year ? integer(req.body.year, 'Year', { min: 1900, max: 2100 }) : null
  const imageUrl = optionalText(req.body?.imageUrl, 'Image URL', { max: 500 })
  const status = oneOf(req.body?.status, 'Status', statuses, 'draft')

  const result = await query(
    `INSERT INTO projects (title, slug, summary, description, category, client, year, image_url, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, slug, summary, description, category, client, year, imageUrl, status],
  )
  res.status(201).json({ project: await findProject(result.insertId) })
})

router.patch('/:id', authenticate, staffOnly, async (req, res) => {
  const current = await findProject(integer(req.params.id, 'Project id', { min: 1 }))
  const title = req.body?.title === undefined ? current.title : text(req.body.title, 'Title', { max: 200 })
  const slug = req.body?.slug === undefined ? current.slug : await uniqueSlug(query, 'projects', req.body.slug, current.id)
  const summary = req.body?.summary === undefined ? current.summary : optionalText(req.body.summary, 'Summary', { max: 400 }) || ''
  const description = req.body?.description === undefined ? current.description : optionalText(req.body.description, 'Description', { max: 100000 })
  const category = req.body?.category === undefined ? current.category : optionalText(req.body.category, 'Category', { max: 80 }) || 'Project'
  const client = req.body?.client === undefined ? current.client : optionalText(req.body.client, 'Client', { max: 160 })
  const year = req.body?.year === undefined || req.body?.year === null || req.body?.year === ''
    ? null
    : integer(req.body.year, 'Year', { min: 1900, max: 2100 })
  const imageUrl = req.body?.imageUrl === undefined ? current.image_url : optionalText(req.body.imageUrl, 'Image URL', { max: 500 })
  const status = req.body?.status === undefined ? current.status : optionalEnum(req.body.status, 'Status', statuses, current.status)

  await query(
    `UPDATE projects SET title = ?, slug = ?, summary = ?, description = ?, category = ?, client = ?,
     year = ?, image_url = ?, status = ? WHERE id = ?`,
    [title, slug, summary, description, category, client, year, imageUrl, status, current.id],
  )
  res.json({ project: await findProject(current.id) })
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  const id = integer(req.params.id, 'Project id', { min: 1 })
  await findProject(id)
  await query('DELETE FROM projects WHERE id = ?', [id])
  res.json({ message: 'Project deleted.' })
})

export default router
