import path from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import authRouter from './routes/auth.js'
import usersRouter from './routes/users.js'
import coursesRouter from './routes/courses.js'
import registrationsRouter from './routes/registrations.js'
import enquiriesRouter from './routes/enquiries.js'
import postsRouter from './routes/posts.js'
import projectsRouter from './routes/projects.js'
import notificationsRouter from './routes/notifications.js'
import analyticsRouter from './routes/analytics.js'
import uploadsRouter from './routes/uploads.js'
import heroSlidesRouter from './routes/heroSlides.js'
import { errorHandler, notFoundHandler } from './middleware/error.js'

export function createApp() {
  const app = express()

  app.set('trust proxy', 1)
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          // Cloudinary holds the uploaded images.
          imgSrc: ["'self'", 'data:', 'https:'],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          fontSrc: ["'self'", 'data:'],
          connectSrc: ["'self'", 'https:'],
          frameAncestors: ["'self'"],
        },
      },
    }),
  )
  app.use(cors({ origin: env.clientOrigin.split(',').map((item) => item.trim()) }))
  app.use(express.json({ limit: '200kb' }))

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() })
  })

  app.use('/api/auth', authRouter)
  app.use('/api/users', usersRouter)
  app.use('/api/courses', coursesRouter)
  app.use('/api/registrations', registrationsRouter)
  app.use('/api/enquiries', enquiriesRouter)
  app.use('/api/posts', postsRouter)
  app.use('/api/projects', projectsRouter)
  app.use('/api/notifications', notificationsRouter)
  app.use('/api/analytics', analyticsRouter)
  app.use('/api/uploads', uploadsRouter)
  app.use('/api/hero-slides', heroSlidesRouter)

  // Serve the built React site from backend/dist when it exists.
  // Build it with: npm run build:site
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist')
  const siteIndex = path.join(siteDir, 'index.html')
  if (existsSync(siteIndex)) {
    // Hashed asset files never change, so they can be cached for a long time.
    app.use(
      '/assets',
      express.static(path.join(siteDir, 'assets'), { maxAge: '1y', immutable: true }),
    )
    app.use(express.static(siteDir, { index: false, maxAge: '1h' }))
    app.get(/^(?!\/api).*/, (req, res, next) => {
      if (!req.accepts('html')) return next()
      return res.sendFile(siteIndex, (error) => (error ? next() : undefined))
    })
  }

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
