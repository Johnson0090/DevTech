import { Router } from 'express'
import { query } from '../config/db.js'
import { adminOnly, authenticate } from '../middleware/auth.js'
import { integer, notFound, pagination, text } from '../lib/validate.js'

const router = Router()
router.use(authenticate)

/** Notifications for the signed-in user: personal plus broadcasts (user_id NULL). */
router.get('/', async (req, res) => {
  const { limit, offset } = pagination(req.query, { defaultLimit: 30, maxLimit: 100 })
  const unreadOnly = req.query.unread === '1'
  const rows = await query(
    `SELECT id, user_id, title, body, read_at, created_at FROM notifications
     WHERE (user_id = ? OR user_id IS NULL)${unreadOnly ? ' AND read_at IS NULL AND user_id IS NOT NULL' : ''}
     ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`,
    [req.user.id],
  )
  const unread = await query(
    'SELECT COUNT(*) AS total FROM notifications WHERE user_id = ? AND read_at IS NULL',
    [req.user.id],
  )
  res.json({ notifications: rows, unread: Number(unread[0].total) })
})

router.patch('/:id/read', async (req, res) => {
  const id = integer(req.params.id, 'Notification id', { min: 1 })
  const rows = await query('SELECT id, user_id FROM notifications WHERE id = ? LIMIT 1', [id])
  if (rows.length === 0) throw notFound('Notification not found.')
  if (rows[0].user_id === null) {
    return res.json({ message: 'This is a broadcast announcement; it is shared by all users.' })
  }
  if (rows[0].user_id !== req.user.id) {
    throw notFound('Notification not found.')
  }
  await query('UPDATE notifications SET read_at = COALESCE(read_at, NOW()) WHERE id = ?', [id])
  res.json({ message: 'Marked as read.' })
})

/** Staff can see every notification they sent, for management. */
router.get('/admin/all', adminOnly, async (req, res) => {
  const { limit, offset } = pagination(req.query, { defaultLimit: 50, maxLimit: 200 })
  const notifications = await query(
    `SELECT n.*, u.name AS recipient_name FROM notifications n
     LEFT JOIN users u ON u.id = n.user_id
     ORDER BY n.created_at DESC LIMIT ${limit} OFFSET ${offset}`,
  )
  const total = await query('SELECT COUNT(*) AS total FROM notifications')
  res.json({ notifications, total: Number(total[0].total) })
})

/** Admin sends a notification to one user, or to everyone when userId is null. */
router.post('/', adminOnly, async (req, res) => {
  const title = text(req.body?.title, 'Title', { max: 200 })
  const body = text(req.body?.body, 'Message', { max: 5000 })
  const userId = req.body?.userId === undefined || req.body?.userId === null || req.body?.userId === ''
    ? null
    : integer(req.body.userId, 'Recipient', { min: 1 })

  if (userId) {
    const user = await query('SELECT id FROM users WHERE id = ? LIMIT 1', [userId])
    if (user.length === 0) throw notFound('Recipient not found.')
  }

  const result = await query(
    'INSERT INTO notifications (user_id, title, body, created_by) VALUES (?, ?, ?, ?)',
    [userId, title, body, req.user.id],
  )
  const rows = await query('SELECT * FROM notifications WHERE id = ? LIMIT 1', [result.insertId])
  res.status(201).json({ notification: rows[0] })
})

router.delete('/:id', adminOnly, async (req, res) => {
  const id = integer(req.params.id, 'Notification id', { min: 1 })
  const rows = await query('SELECT id FROM notifications WHERE id = ? LIMIT 1', [id])
  if (rows.length === 0) throw notFound('Notification not found.')
  await query('DELETE FROM notifications WHERE id = ?', [id])
  res.json({ message: 'Notification deleted.' })
})

export default router
