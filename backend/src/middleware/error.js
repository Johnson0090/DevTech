import multer from 'multer'
import { env } from '../config/env.js'

export function notFoundHandler(req, _res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`)
  error.status = 404
  next(error)
}

export function errorHandler(error, _req, res, _next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'The request body is not valid JSON.' })
  }
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'A record with that value already exists.' })
  }
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'The file is too large. The limit is 8 MB.' })
  }

  const status = error.status || 500
  if (status >= 500) console.error(error)
  res.status(status).json({
    error: status >= 500 && env.nodeEnv === 'production' ? 'Something went wrong.' : error.message,
  })
}

// Images only, held in memory, then streamed to Cloudinary.
export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) {
      return callback(Object.assign(new Error('Only image files are accepted.'), { status: 400 }))
    }
    callback(null, true)
  },
})
