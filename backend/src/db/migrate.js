import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import mysql from 'mysql2/promise'
import { env } from '../config/env.js'

const here = path.dirname(fileURLToPath(import.meta.url))

async function migrate() {
  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    multipleStatements: true,
  })

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${env.db.name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    )
    await connection.changeUser({ database: env.db.name })
    const sql = await fs.readFile(path.join(here, 'schema.sql'), 'utf8')
    await connection.query(sql)
    console.log(`Schema applied to database "${env.db.name}".`)
  } finally {
    await connection.end()
  }
}

migrate().catch((error) => {
  console.error('Migration failed:', error.message)
  process.exit(1)
})
