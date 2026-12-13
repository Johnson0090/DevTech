import { Router } from 'express'
import { cloudinary, cloudinaryReady } from '../config/cloudinary.js'
import { env } from '../config/env.js'
import { uploadImage } from '../middleware/error.js'
import { authenticate, staffOnly } from '../middleware/auth.js'
import { HttpError } from '../lib/validate.js'

const router = Router()

router.get('/status', authenticate, staffOnly, (_req, res) => {
  res.json({ configured: cloudinaryReady })
})

// Images that are already in the Cloudinary account, so staff can reuse one
// instead of uploading the same picture again.
router.get('/library', authenticate, staffOnly, async (req, res) => {
  if (!cloudinaryReady) {
    throw new HttpError(503, 'Image uploads are not configured. Add the Cloudinary keys to backend/.env.')
  }

  const limit = Math.min(Number(req.query.limit) || 24, 60)
  const options = {
    type: 'upload',
    resource_type: 'image',
    max_results: limit,
    direction: 'desc',
    tags: true,
  }
  if (env.cloudinary.folder) options.prefix = `${env.cloudinary.folder}/`
  if (req.query.cursor) options.next_cursor = req.query.cursor

  const result = await cloudinary.api.resources(options)
  res.json({
    images: (result.resources || []).map((image) => ({
      url: image.secure_url,
      publicId: image.public_id,
      width: image.width,
      height: image.height,
      bytes: image.bytes,
      createdAt: image.created_at,
    })),
    nextCursor: result.next_cursor || null,
  })
})

router.post('/', authenticate, staffOnly, uploadImage.single('file'), async (req, res) => {
  if (!cloudinaryReady) {
    throw new HttpError(503, 'Image uploads are not configured. Add the Cloudinary keys to backend/.env.')
  }
  if (!req.file) throw new HttpError(400, 'Choose an image file to upload.')

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: env.cloudinary.folder, resource_type: 'image' },
      (error, uploaded) => (error ? reject(error) : resolve(uploaded)),
    )
    stream.end(req.file.buffer)
  })

  res.status(201).json({
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  })
})

export default router
