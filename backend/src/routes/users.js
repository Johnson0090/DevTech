import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { query } from '../config/db.js'
import { adminOnly, authenticate } from '../middleware/auth.js'
import {
  badRequest,
  email,
  forbidden,
  integer,
  like,
  notFound,
  oneOf,
  optionalText,
  pagination,
  text,
} from '../lib/validate.js'

const router = Router()
router.use(authenticate, adminOnly)

const roles = ['admin', 'instructor', 'student']
const statuses = ['active', 'inactive']
const publicColumns =
  'id, name, email, role, phone, avatar_url, status, created_at, updated_at'

async function activeAdminCount() {
  const rows = await query("SELECT COUNT(*) AS total FROM users WHERE role = 'admin' AND status = 'active'")
  return Number(rows[0].total)
}

async function findUser(id) {
  const rows = await query(`SELECT ${publicColumns} FROM users WHERE id = ? LIMIT 1`, [id])
  if (rows.length === 0) throw notFound('User not found.')
  return rows[0]
}

router.get('/', async (req, res) => {
  const { page, limit, offset } = pagination(req.query)
  const filters = []
  const params = []
  const role = req.query.role
  const status = req.query.status
  const search = String(req.query.search || '').trim()

  if (role && roles.includes(role)) {
    filters.push('role = ?')
    params.push(role)
  }
  if (status && statuses.includes(status)) {
    filters.push('status = ?')
    params.push(status)
  }
  if (search) {
    filters.push('(name LIKE ? OR email LIKE ?)')
    params.push(like(search), like(search))
  }

  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : ''
  const countRows = await query(`SELECT COUNT(*) AS total FROM users${where}`, params)
  const users = await query(
    `SELECT ${publicColumns} FROM users${where} ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`,
    params,
  )
  res.json({ users, total: Number(countRows[0].total), page, limit })
})

router.post('/', async (req, res) => {
  const name = text(req.body?.name, 'Name', { max: 120 })
  const address = email(req.body?.email)
  const password = text(req.body?.password, 'Password', { min: 8, max: 200 })
  const role = oneOf(req.body?.role, 'Role', roles, 'student')
  const phone = optionalText(req.body?.phone, 'Phone', { max: 40 })

  const result = await query(
    'INSERT INTO users (name, email, password_hash, role, phone) VALUES (?, ?, ?, ?, ?)',
    [name, address, await bcrypt.hash(password, 10), role, phone],
  )
  const user = await findUser(result.insertId)
  res.status(201).json({ user })
})

router.get('/:id', async (req, res) => {
  res.json({ user: await findUser(integer(req.params.id, 'User id', { min: 1 })) })
})

router.patch('/:id', async (req, res) => {
  const id = integer(req.params.id, 'User id', { min: 1 })
  const current = await findUser(id)

  const name = req.body?.name === undefined ? current.name : text(req.body.name, 'Name', { max: 120 })
  const address = req.body?.email === undefined ? current.email : email(req.body.email)
  const role = req.body?.role === undefined ? current.role : oneOf(req.body.role, 'Role', roles)
  const status = req.body?.status === undefined ? current.status : oneOf(req.body.status, 'Status', statuses)
  const phone = req.body?.phone === undefined ? current.phone : optionalText(req.body.phone, 'Phone', { max: 40 })
  const avatarUrl = req.body?.avatarUrl === undefined ? current.avatar_url : optionalText(req.body.avatarUrl, 'Avatar URL', { max: 500 })

  if (current.role === 'admin' && (role !== 'admin' || status !== 'active')) {
    const admins = await activeAdminCount()
    if (admins <= 1) throw badRequest('The last active administrator cannot be removed or deactivated.')
  }
  if (id === req.user.id && (role !== 'admin' || status !== 'active')) {
    throw forbidden('You cannot remove your own administrator access.')
  }

  let passwordUpdate = ''
  const params = [name, address, role, status, phone, avatarUrl]
  if (req.body?.password) {
    const password = text(req.body.password, 'Password', { min: 8, max: 200 })
    passwordUpdate = ', password_hash = ?'
    params.push(await bcrypt.hash(password, 10))
  }
  params.push(id)

  await query(
    `UPDATE users SET name = ?, email = ?, role = ?, status = ?, phone = ?, avatar_url = ?${passwordUpdate} WHERE id = ?`,
    params,
  )
  res.json({ user: await findUser(id) })
})

router.delete('/:id', async (req, res) => {
  const id = integer(req.params.id, 'User id', { min: 1 })
  if (id === req.user.id) throw badRequest('You cannot delete your own account.')
  const current = await findUser(id)
  if (current.role === 'admin' && (await activeAdminCount()) <= 1) {
    throw badRequest('The last active administrator cannot be deleted.')
  }
  await query('DELETE FROM users WHERE id = ?', [id])
  res.json({ message: 'User deleted.' })
})

export default router
