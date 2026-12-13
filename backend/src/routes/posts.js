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

async function findPost(id) {
  const rows = await query(
    `SELECT p.*, u.name AS author_name FROM posts p
     LEFT JOIN users u ON u.id = p.author_id WHERE p.id = ? LIMIT 1`,
    [id],
  )
  if (rows.length === 0) throw notFound('Post not found.')
  return rows[0]
}

router.get('/', optionalAuth, async (req, res) => {
  const { page, limit, offset } = pagination(req.query)
  const filters = []
  const params = []

  if (isStaff(req.user) && req.query.status === 'all') {
    // Staff may list every post; no status filter.
  } else if (isStaff(req.user) && statuses.includes(req.query.status)) {
    filters.push('p.status = ?')
    params.push(req.query.status)
  } else {
    filters.push("p.status = 'published' AND p.published_at IS NOT NULL")
  }

  const category = String(req.query.category || '').trim()
  if (category && category !== 'All') {
    filters.push('p.category = ?')
    params.push(category)
  }
  const search = String(req.query.search || '').trim()
  if (search) {
    filters.push('(p.title LIKE ? OR p.excerpt LIKE ? OR p.content LIKE ?)')
    params.push(like(search), like(search), like(search))
  }

  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : ''
  const countRows = await query(`SELECT COUNT(*) AS total FROM posts p${where}`, params)
  const posts = await query(
    `SELECT p.id, p.title, p.slug, p.excerpt, p.category, p.cover_url, p.status, p.published_at,
            p.created_at, u.name AS author_name
     FROM posts p LEFT JOIN users u ON u.id = p.author_id${where}
     ORDER BY COALESCE(p.published_at, p.created_at) DESC LIMIT ${limit} OFFSET ${offset}`,
    params,
  )
  res.json({ posts, total: Number(countRows[0].total), page, limit })
})

router.get('/:slug', optionalAuth, async (req, res) => {
  const rows = await query(
    `SELECT p.*, u.name AS author_name FROM posts p
     LEFT JOIN users u ON u.id = p.author_id WHERE p.slug = ? LIMIT 1`,
    [req.params.slug],
  )
  const post = rows[0]
  if (!post || (post.status !== 'published' && !isStaff(req.user))) throw notFound('Post not found.')
  res.json({ post })
})

router.post('/', authenticate, staffOnly, async (req, res) => {
  const title = text(req.body?.title, 'Title', { max: 200 })
  const slug = await uniqueSlug(query, 'posts', req.body?.slug || title)
  const excerpt = optionalText(req.body?.excerpt, 'Excerpt', { max: 500 }) || ''
  const content = text(req.body?.content, 'Content', { max: 100000 })
  const category = optionalText(req.body?.category, 'Category', { max: 80 }) || 'Article'
  const coverUrl = optionalText(req.body?.coverUrl, 'Cover URL', { max: 500 })
  const status = oneOf(req.body?.status, 'Status', statuses, 'draft')

  const result = await query(
    `INSERT INTO posts (title, slug, excerpt, content, category, cover_url, author_id, status, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, slug, excerpt, content, category, coverUrl, req.user.id, status, status === 'published' ? new Date() : null],
  )
  res.status(201).json({ post: await findPost(result.insertId) })
})

router.patch('/:id', authenticate, staffOnly, async (req, res) => {
  const current = await findPost(integer(req.params.id, 'Post id', { min: 1 }))
  const title = req.body?.title === undefined ? current.title : text(req.body.title, 'Title', { max: 200 })
  const slug = req.body?.slug === undefined ? current.slug : await uniqueSlug(query, 'posts', req.body.slug, current.id)
  const excerpt = req.body?.excerpt === undefined ? current.excerpt : optionalText(req.body.excerpt, 'Excerpt', { max: 500 }) || ''
  const content = req.body?.content === undefined ? current.content : text(req.body.content, 'Content', { max: 100000 })
  const category = req.body?.category === undefined ? current.category : optionalText(req.body.category, 'Category', { max: 80 }) || 'Article'
  const coverUrl = req.body?.coverUrl === undefined ? current.cover_url : optionalText(req.body.coverUrl, 'Cover URL', { max: 500 })
  const status = req.body?.status === undefined ? current.status : optionalEnum(req.body.status, 'Status', statuses, current.status)
  const publishedAt = status === 'published' ? current.published_at || new Date() : null

  await query(
    `UPDATE posts SET title = ?, slug = ?, excerpt = ?, content = ?, category = ?, cover_url = ?,
     status = ?, published_at = ? WHERE id = ?`,
    [title, slug, excerpt, content, category, coverUrl, status, publishedAt, current.id],
  )
  res.json({ post: await findPost(current.id) })
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  const id = integer(req.params.id, 'Post id', { min: 1 })
  await findPost(id)
  await query('DELETE FROM posts WHERE id = ?', [id])
  res.json({ message: 'Post deleted.' })
})

export default router
