import { createApp } from './app.js'
import { env } from './config/env.js'
import { checkDatabase, pool } from './config/db.js'
import { cloudinaryReady } from './config/cloudinary.js'

async function start() {
  try {
    await checkDatabase()
  } catch (error) {
    console.error(`Cannot reach MySQL at ${env.db.host}:${env.db.port}/${env.db.name}: ${error.message}`)
    console.error('Start MySQL, then check the DB_* values in server/.env.')
    process.exit(1)
  }

  const app = createApp()
  const server = app.listen(env.port, () => {
    console.log(`DevTech API listening on http://localhost:${env.port}`)
    console.log(`Allowed client origin: ${env.clientOrigin}`)
    console.log(`Cloudinary uploads: ${cloudinaryReady ? 'enabled' : 'not configured'}`)
  })

  async function shutdown(signal) {
    console.log(`${signal} received. Shutting down.`)
    server.close(async () => {
      await pool.end()
      process.exit(0)
    })
  }

  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
}

start()
