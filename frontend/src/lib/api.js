/**
 * Small API client for the DevTech backend (backend/).
 *
 * During development Vite proxies /api to http://localhost:4000, so the
 * frontend and API share an origin. In production set VITE_API_URL to the
 * public API origin and allow this site in the server's CLIENT_ORIGIN.
 */

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

const TOKEN_KEY = 'devtech:token'
const USER_KEY = 'devtech:user'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  } catch {
    return null
  }
}

export function storeSession(token, user) {
  try {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  } catch {
    // Private mode may block storage; the session still works for this tab.
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  } catch {
    // Ignore storage errors.
  }
}

export async function api(path, { method = 'GET', body, signal, auth = true } = {}) {
  const headers = { Accept: 'application/json' }
  const token = auth ? getToken() : null
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      signal,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('Cannot reach the server. Check your connection and try again.', 0)
  }

  const isJson = (response.headers.get('content-type') || '').includes('application/json')
  const data = isJson ? await response.json().catch(() => ({})) : {}

  if (!response.ok) {
    throw new ApiError(data.error || `Request failed (${response.status}).`, response.status)
  }
  return data
}

export async function login(email, password) {
  const data = await api('/auth/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  })
  storeSession(data.token, data.user)
  return data.user
}

export async function loadSession() {
  if (!getToken()) return null
  const data = await api('/auth/me')
  storeSession(getToken(), data.user)
  return data.user
}

export async function uploadImage(file) {
  const form = new FormData()
  form.append('file', file)
  const response = await fetch(`${API_BASE}/uploads`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: form,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new ApiError(data.error || 'Upload failed.', response.status)
  return data
}
