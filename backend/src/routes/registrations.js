import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { query } from '../config/db.js'
import { authenticate, staffOnly, adminOnly } from '../middleware/auth.js'
import {
  email,
  integer,
  like,
  notFound,
  oneOf,
  optionalText,
  pagination,
  text,
} from '../lib/validate.js'

const router = Router()

const publicLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please try again later.' },
})

const statuses = ['pending', 'contacted', 'confirmed', 'cancelled']

async function findRegistration(id) {
  const rows = await query(
    `SELECT r.*, c.title AS course_title FROM registrations r
     LEFT JOIN courses c ON c.id = r.course_id WHERE r.id = ? LIMIT 1`,
    [id],
  )
  if (rows.length === 0) throw notFound('Registration not found.')
  return rows[0]
}

router.post('/', publicLimiter, async (req, res) => {
  const fullName = text(req.body?.fullName, 'Full name', { max: 160 })
  const address = email(req.body?.email)
  const phone = text(req.body?.phone, 'Phone number', { max: 40 })
  const programme = text(req.body?.programme, 'Programme', { max: 160 })
  const ageGroup = optionalText(req.body?.ageGroup, 'Age group', { max: 80 })
  const school = optionalText(req.body?.school, 'School or organisation', { max: 190 })
  const message = optionalText(req.body?.message, 'Message', { max: 5000 })
  const courseId = req.body?.courseId ? integer(req.body.courseId, 'Course', { min: 1 }) : null
  if (courseId) {
    const course = await query('SELECT id FROM courses WHERE id = ? AND status = ? LIMIT 1', [courseId, 'published'])
    if (course.length === 0) throw notFound('Course not found.')
  }

  const result = await query(
    `INSERT INTO registrations (full_name, email, phone, programme, age_group, school, message, course_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [fullName, address, phone, programme, ageGroup, school, message, courseId],
  )
  res.status(201).json({
    registration: await findRegistration(result.insertId),
    message: 'Registration received. We will contact you with the next steps.',
  })
})

router.get('/', authenticate, staffOnly, async (req, res) => {
  const { page, limit, offset } = pagination(req.query)
  const filters = []
  const params = []

  if (statuses.includes(req.query.status)) {
    filters.push('r.status = ?')
    params.push(req.query.status)
  }
  const search = String(req.query.search || '').trim()
  if (search) {
    filters.push('(r.full_name LIKE ? OR r.email LIKE ? OR r.phone LIKE ? OR r.programme LIKE ?)')
    params.push(like(search), like(search), like(search), like(search))
  }

  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : ''
  const countRows = await query(`SELECT COUNT(*) AS total FROM registrations r${where}`, params)
  const registrations = await query(
    `SELECT r.*, c.title AS course_title FROM registrations r
     LEFT JOIN courses c ON c.id = r.course_id${where}
     ORDER BY r.created_at DESC LIMIT ${limit} OFFSET ${offset}`,
    params,
  )
  res.json({ registrations, total: Number(countRows[0].total), page, limit })
})

router.patch('/:id', authenticate, staffOnly, async (req, res) => {
  const id = integer(req.params.id, 'Registration id', { min: 1 })
  const current = await findRegistration(id)
  const status = oneOf(req.body?.status, 'Status', statuses, current.status)
  await query('UPDATE registrations SET status = ? WHERE id = ?', [status, id])
  res.json({ registration: await findRegistration(id) })
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  const id = integer(req.params.id, 'Registration id', { min: 1 })
  await findRegistration(id)
  await query('DELETE FROM registrations WHERE id = ?', [id])
  res.json({ message: 'Registration deleted.' })
})

export default router
