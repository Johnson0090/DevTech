import { Router } from 'express'
import { query } from '../config/db.js'
import { authenticate, optionalAuth, staffOnly, adminOnly } from '../middleware/auth.js'
import { uniqueSlug } from '../lib/slug.js'
import {
  decimal,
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
const levels = ['starter', 'maker', 'innovator']
const statuses = ['draft', 'published']

const isStaff = (user) => user && ['admin', 'instructor'].includes(user.role)

async function findCourse(id) {
  const rows = await query('SELECT * FROM courses WHERE id = ? LIMIT 1', [id])
  if (rows.length === 0) throw notFound('Course not found.')
  return rows[0]
}

router.get('/', optionalAuth, async (req, res) => {
  const { page, limit, offset } = pagination(req.query)
  const filters = []
  const params = []

  const requestedStatus = req.query.status
  if (isStaff(req.user) && requestedStatus === 'all') {
    // Staff may list every course; no status filter.
  } else if (isStaff(req.user) && statuses.includes(requestedStatus)) {
    filters.push('status = ?')
    params.push(requestedStatus)
  } else {
    filters.push("status = 'published'")
  }

  if (levels.includes(req.query.level)) {
    filters.push('level = ?')
    params.push(req.query.level)
  }
  const search = String(req.query.search || '').trim()
  if (search) {
    filters.push('(title LIKE ? OR summary LIKE ?)')
    params.push(like(search), like(search))
  }

  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : ''
  const countRows = await query(`SELECT COUNT(*) AS total FROM courses${where}`, params)
  const courses = await query(
    `SELECT * FROM courses${where} ORDER BY FIELD(level, 'starter', 'maker', 'innovator'), title LIMIT ${limit} OFFSET ${offset}`,
    params,
  )
  res.json({ courses, total: Number(countRows[0].total), page, limit })
})

router.get('/:slug', optionalAuth, async (req, res) => {
  const rows = await query('SELECT * FROM courses WHERE slug = ? LIMIT 1', [req.params.slug])
  const course = rows[0]
  if (!course || (course.status !== 'published' && !isStaff(req.user))) {
    throw notFound('Course not found.')
  }
  res.json({ course })
})

router.post('/', authenticate, staffOnly, async (req, res) => {
  const title = text(req.body?.title, 'Title', { max: 160 })
  const slug = await uniqueSlug(query, 'courses', req.body?.slug || title)
  const summary = optionalText(req.body?.summary, 'Summary', { max: 400 }) || ''
  const description = optionalText(req.body?.description, 'Description', { max: 20000 })
  const level = oneOf(req.body?.level, 'Level', levels, 'starter')
  const ageGroup = optionalText(req.body?.ageGroup, 'Age group', { max: 80 })
  const duration = optionalText(req.body?.duration, 'Duration', { max: 80 })
  const price = req.body?.price === undefined || req.body?.price === null || req.body?.price === ''
    ? null
    : decimal(req.body.price, 'Price')
  const imageUrl = optionalText(req.body?.imageUrl, 'Image URL', { max: 500 })
  const status = oneOf(req.body?.status, 'Status', statuses, 'draft')

  const result = await query(
    `INSERT INTO courses (title, slug, summary, description, level, age_group, duration, price, image_url, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, slug, summary, description, level, ageGroup, duration, price, imageUrl, status],
  )
  res.status(201).json({ course: await findCourse(result.insertId) })
})

router.patch('/:id', authenticate, staffOnly, async (req, res) => {
  const current = await findCourse(integer(req.params.id, 'Course id', { min: 1 }))
  const title = req.body?.title === undefined ? current.title : text(req.body.title, 'Title', { max: 160 })
  const slug = req.body?.slug === undefined
    ? current.slug
    : (await uniqueSlug(query, 'courses', req.body.slug, current.id))
  const summary = req.body?.summary === undefined ? current.summary : optionalText(req.body.summary, 'Summary', { max: 400 }) || ''
  const description = req.body?.description === undefined ? current.description : optionalText(req.body.description, 'Description', { max: 20000 })
  const level = req.body?.level === undefined ? current.level : oneOf(req.body.level, 'Level', levels)
  const ageGroup = req.body?.ageGroup === undefined ? current.age_group : optionalText(req.body.ageGroup, 'Age group', { max: 80 })
  const duration = req.body?.duration === undefined ? current.duration : optionalText(req.body.duration, 'Duration', { max: 80 })
  const price = req.body?.price === undefined || req.body?.price === null || req.body?.price === ''
    ? null
    : decimal(req.body.price, 'Price')
  const imageUrl = req.body?.imageUrl === undefined ? current.image_url : optionalText(req.body.imageUrl, 'Image URL', { max: 500 })
  const status = req.body?.status === undefined ? current.status : optionalEnum(req.body.status, 'Status', statuses, current.status)

  await query(
    `UPDATE courses SET title = ?, slug = ?, summary = ?, description = ?, level = ?, age_group = ?,
     duration = ?, price = ?, image_url = ?, status = ? WHERE id = ?`,
    [title, slug, summary, description, level, ageGroup, duration, price, imageUrl, status, current.id],
  )
  res.json({ course: await findCourse(current.id) })
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  const id = integer(req.params.id, 'Course id', { min: 1 })
  await findCourse(id)
  await query('DELETE FROM courses WHERE id = ?', [id])
  res.json({ message: 'Course deleted.' })
})

export default router
