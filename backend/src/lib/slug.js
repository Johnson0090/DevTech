import { HttpError } from './validate.js'

/** URL-safe slug from a title, without a uniqueness check. */
export function slugify(value) {
  const slug = String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160)
  return slug || 'item'
}

/**
 * Return a slug that is not used yet in `table`, adding -2, -3 and so on.
 * `table` is a fixed internal name, never user input.
 */
export async function uniqueSlug(query, table, title, ignoreId = null) {
  const base = slugify(title)
  let candidate = base
  let counter = 1

  for (;;) {
    const rows = await query(
      `SELECT id FROM ${table} WHERE slug = ?${ignoreId ? ' AND id <> ?' : ''} LIMIT 1`,
      ignoreId ? [candidate, ignoreId] : [candidate],
    )
    if (rows.length === 0) return candidate
    counter += 1
    candidate = `${base}-${counter}`
  }
}

export function fail(status, message) {
  throw new HttpError(status, message)
}
