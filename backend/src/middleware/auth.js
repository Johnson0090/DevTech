import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { query } from '../config/db.js'
import { forbidden, unauthorized } from '../lib/validate.js'

export function signToken(user) {
  return jwt.sign({ sub: String(user.id), role: user.role }, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  })
}

function readToken(req) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  const token = header.slice(7).trim()
  return token || null
}

async function userFromRequest(req) {
  const token = readToken(req)
  if (!token) return null

  let payload
  try {
    payload = jwt.verify(token, env.jwt.secret)
  } catch {
    throw unauthorized('Your session has ended. Please sign in again.')
  }

  const rows = await query(
    'SELECT id, name, email, role, phone, avatar_url, status FROM users WHERE id = ? LIMIT 1',
    [Number(payload.sub)],
  )
  const user = rows[0]
  if (!user || user.status !== 'active') throw unauthorized('This account is not active.')
  return user
}

/** Require a valid token and an active account. */
export async function authenticate(req, _res, next) {
  try {
    const user = await userFromRequest(req)
    if (!user) throw unauthorized()
    req.user = user
    next()
  } catch (error) {
    next(error)
  }
}

/** Attach req.user when a valid token is present; never rejects. */
export async function optionalAuth(req, _res, next) {
  try {
    req.user = await userFromRequest(req)
  } catch {
    req.user = null
  }
  next()
}

export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user) return next(unauthorized())
  if (!roles.includes(req.user.role)) return next(forbidden('This area is for ' + roles.join(' and ') + ' accounts.'))
  next()
}

export const staffOnly = requireRole('admin', 'instructor')
export const adminOnly = requireRole('admin')
