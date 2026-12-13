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

const statuses = ['new', 'read', 'responded', 'archived']

async function findEnquiry(id) {
  const rows = await query('SELECT * FROM enquiries WHERE id = ? LIMIT 1', [id])
  if (rows.length === 0) throw notFound('Enquiry not found.')
  return rows[0]
}

router.post('/', publicLimiter, async (req, res) => {
  const formType = oneOf(req.body?.formType, 'Form type', ['general', 'school'], 'general')
  const name = text(req.body?.name, 'Name', { max: 160 })
  const address = email(req.body?.email)
  const phone = optionalText(req.body?.phone, 'Phone number', { max: 40 })
  const organisation = optionalText(req.body?.organisation, 'Organisation', { max: 190 })
  const service = optionalText(req.body?.service, 'Service', { max: 160 })
  const message = text(req.body?.message, 'Message', { max: 5000 })

  const result = await query(
    `INSERT INTO enquiries (form_type, name, email, phone, organisation, service, message)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [formType, name, address, phone, organisation, service, message],
  )
  res.status(201).json({
    enquiry: await findEnquiry(result.insertId),
    message: 'Your message has been received. We will reply as soon as we can.',
  })
})

router.get('/', authenticate, staffOnly, async (req, res) => {
  const { page, limit, offset } = pagination(req.query)
  const filters = []
  const params = []

  if (statuses.includes(req.query.status)) {
    filters.push('status = ?')
    params.push(req.query.status)
  }
  if (req.query.formType) {
    filters.push('form_type = ?')
    params.push(oneOf(req.query.formType, 'Form type', ['general', 'school']))
  }
  const search = String(req.query.search || '').trim()
  if (search) {
    filters.push('(name LIKE ? OR email LIKE ? OR organisation LIKE ? OR message LIKE ?)')
    params.push(like(search), like(search), like(search), like(search))
  }

  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : ''
  const countRows = await query(`SELECT COUNT(*) AS total FROM enquiries${where}`, params)
  const enquiries = await query(
    `SELECT * FROM enquiries${where} ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`,
    params,
  )
  res.json({ enquiries, total: Number(countRows[0].total), page, limit })
})

router.patch('/:id', authenticate, staffOnly, async (req, res) => {
  const id = integer(req.params.id, 'Enquiry id', { min: 1 })
  const current = await findEnquiry(id)
  const status = oneOf(req.body?.status, 'Status', statuses, current.status)
  await query('UPDATE enquiries SET status = ? WHERE id = ?', [status, id])
  res.json({ enquiry: await findEnquiry(id) })
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  const id = integer(req.params.id, 'Enquiry id', { min: 1 })
  await findEnquiry(id)
  await query('DELETE FROM enquiries WHERE id = ?', [id])
  res.json({ message: 'Enquiry deleted.' })
})

export default router
