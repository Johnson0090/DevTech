import { Router } from 'express'
import { query } from '../config/db.js'
import { authenticate, optionalAuth, staffOnly, adminOnly } from '../middleware/auth.js'
import {
  integer,
  notFound,
  oneOf,
  optionalEnum,
  optionalText,
  text,
} from '../lib/validate.js'

const router = Router()
const statuses = ['active', 'inactive']
const pages = ['home', 'about', 'services', 'programmes', 'projects', 'resources', 'contact', 'schools']

const isStaff = (user) => user && ['admin', 'instructor'].includes(user.role)

async function findSlide(id) {
  const rows = await query('SELECT * FROM hero_slides WHERE id = ? LIMIT 1', [id])
  if (rows.length === 0) throw notFound('Slide not found.')
  return rows[0]
}

router.get('/', optionalAuth, async (req, res) => {
  const staffView = isStaff(req.user) && req.query.status === 'all'
  const filters = []
  const values = []

  if (!staffView) filters.push("status = 'active'")
  // "place" picks the page slot. It is not "page", because lists use
  // ?page=1 for pagination.
  if (req.query.place) {
    filters.push('page = ?')
    values.push(oneOf(req.query.place, 'Page', pages, 'home'))
  }

  const where = filters.length > 0 ? ` WHERE ${filters.join(' AND ')}` : ''
  const slides = await query(
    `SELECT id, image_url, caption, page, sort_order, status, created_at
     FROM hero_slides${where} ORDER BY sort_order ASC, id ASC`,
    values,
  )
  res.json({ slides, total: slides.length })
})

router.post('/', authenticate, staffOnly, async (req, res) => {
  const imageUrl = text(req.body?.imageUrl, 'Image', { max: 500 })
  const caption = optionalText(req.body?.caption, 'Caption', { max: 200 })
  const page = oneOf(req.body?.page, 'Page', pages, 'home')
  const sortOrder = req.body?.sortOrder === undefined || req.body?.sortOrder === ''
    ? 0
    : integer(req.body.sortOrder, 'Order', { min: 0, max: 9999 })
  const status = oneOf(req.body?.status, 'Status', statuses, 'active')

  const result = await query(
    'INSERT INTO hero_slides (image_url, caption, page, sort_order, status) VALUES (?, ?, ?, ?, ?)',
    [imageUrl, caption, page, sortOrder, status],
  )
  res.status(201).json({ slide: await findSlide(result.insertId) })
})

router.patch('/:id', authenticate, staffOnly, async (req, res) => {
  const current = await findSlide(integer(req.params.id, 'Slide id', { min: 1 }))
  const imageUrl = req.body?.imageUrl === undefined
    ? current.image_url
    : text(req.body.imageUrl, 'Image', { max: 500 })
  const caption = req.body?.caption === undefined
    ? current.caption
    : optionalText(req.body.caption, 'Caption', { max: 200 })
  const page = req.body?.page === undefined
    ? current.page
    : optionalEnum(req.body.page, 'Page', pages, current.page)
  const sortOrder = req.body?.sortOrder === undefined || req.body?.sortOrder === ''
    ? current.sort_order
    : integer(req.body.sortOrder, 'Order', { min: 0, max: 9999 })
  const status = req.body?.status === undefined
    ? current.status
    : optionalEnum(req.body.status, 'Status', statuses, current.status)

  await query(
    'UPDATE hero_slides SET image_url = ?, caption = ?, page = ?, sort_order = ?, status = ? WHERE id = ?',
    [imageUrl, caption, page, sortOrder, status, current.id],
  )
  res.json({ slide: await findSlide(current.id) })
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  const id = integer(req.params.id, 'Slide id', { min: 1 })
  await findSlide(id)
  await query('DELETE FROM hero_slides WHERE id = ?', [id])
  res.json({ message: 'Slide deleted.' })
})

export default router
