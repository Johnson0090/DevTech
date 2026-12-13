export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export const badRequest = (message) => new HttpError(400, message)
export const unauthorized = (message = 'Sign in to continue.') => new HttpError(401, message)
export const forbidden = (message = 'You do not have permission to do this.') => new HttpError(403, message)
export const notFound = (message = 'Not found.') => new HttpError(404, message)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function text(value, label, { max = 500, min = 1 } = {}) {
  if (typeof value !== 'string') throw badRequest(`${label} is required.`)
  const trimmed = value.trim()
  if (trimmed.length < min) throw badRequest(min === 1 ? `${label} is required.` : `${label} must be at least ${min} characters.`)
  if (trimmed.length > max) throw badRequest(`${label} must be ${max} characters or fewer.`)
  return trimmed
}

export function optionalText(value, label, { max = 500 } = {}) {
  if (value === undefined || value === null || value === '') return null
  if (typeof value !== 'string') throw badRequest(`${label} must be text.`)
  const trimmed = value.trim()
  if (!trimmed) return null
  if (trimmed.length > max) throw badRequest(`${label} must be ${max} characters or fewer.`)
  return trimmed
}

export function email(value) {
  const address = text(value, 'Email address', { max: 190 }).toLowerCase()
  if (!emailPattern.test(address)) throw badRequest('Enter a valid email address.')
  return address
}

export function oneOf(value, label, allowed, fallback) {
  if (value === undefined || value === null || value === '') {
    if (fallback !== undefined) return fallback
    throw badRequest(`${label} is required.`)
  }
  if (!allowed.includes(value)) throw badRequest(`${label} must be one of: ${allowed.join(', ')}.`)
  return value
}

export function optionalEnum(value, label, allowed, fallback) {
  if (value === undefined || value === null || value === '') return fallback
  return oneOf(value, label, allowed)
}

export function integer(value, label, { min = 0, max = 2147483647 } = {}) {
  const number = Number(value)
  if (!Number.isInteger(number) || number < min || number > max) {
    throw badRequest(`${label} must be a whole number between ${min} and ${max}.`)
  }
  return number
}

export function decimal(value, label) {
  const number = Number(value)
  if (!Number.isFinite(number) || number < 0) throw badRequest(`${label} must be a number of 0 or more.`)
  return Math.round(number * 100) / 100
}

export function pagination(query, { defaultLimit = 20, maxLimit = 100 } = {}) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1)
  const limit = Math.min(maxLimit, Math.max(1, Number.parseInt(query.limit, 10) || defaultLimit))
  return { page, limit, offset: (page - 1) * limit }
}

export function like(value) {
  return `%${String(value || '').trim()}%`
}
