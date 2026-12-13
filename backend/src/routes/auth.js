import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { rateLimit } from 'express-rate-limit'
import { query } from '../config/db.js'
import { authenticate, signToken } from '../middleware/auth.js'
import { badRequest, email, forbidden, notFound, text, unauthorized } from '../lib/validate.js'

const router = Router()

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many sign-in attempts. Try again in 15 minutes.' },
})

router.post('/login', loginLimiter, async (req, res) => {
  const address = email(req.body?.email)
  const password = text(req.body?.password, 'Password', { max: 200 })

  const rows = await query(
    'SELECT id, name, email, password_hash, role, status FROM users WHERE email = ? LIMIT 1',
    [address],
  )
  const user = rows[0]
  const valid = user ? await bcrypt.compare(password, user.password_hash) : false

  if (!user || !valid) throw unauthorized('Email address or password is not correct.')
  if (user.status !== 'active') throw forbidden('This account is not active. Contact an administrator.')

  res.json({
    token: signToken(user),
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  })
})

router.get('/me', authenticate, async (req, res) => {
  res.json({ user: req.user })
})

router.patch('/me/password', authenticate, async (req, res) => {
  const currentPassword = text(req.body?.currentPassword, 'Current password', { max: 200 })
  const newPassword = text(req.body?.newPassword, 'New password', { min: 8, max: 200 })
  if (currentPassword === newPassword) throw badRequest('The new password must be different.')

  const rows = await query('SELECT password_hash FROM users WHERE id = ? LIMIT 1', [req.user.id])
  if (rows.length === 0) throw notFound('Account not found.')
  const valid = await bcrypt.compare(currentPassword, rows[0].password_hash)
  if (!valid) throw badRequest('Current password is not correct.')

  await query('UPDATE users SET password_hash = ? WHERE id = ?', [
    await bcrypt.hash(newPassword, 10),
    req.user.id,
  ])
  res.json({ message: 'Password updated.' })
})

export default router
