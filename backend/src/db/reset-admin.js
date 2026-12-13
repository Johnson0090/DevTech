import bcrypt from 'bcryptjs'
import { env } from '../config/env.js'
import { pool } from '../config/db.js'

// Create the admin from ADMIN_EMAIL / ADMIN_PASSWORD, or reset the password
// if that email already exists. Run: npm run admin:reset
async function resetAdmin() {
  const email = env.admin.email.toLowerCase()
  const passwordHash = await bcrypt.hash(env.admin.password, 10)

  const [existing] = await pool.execute('SELECT id FROM users WHERE email = ? LIMIT 1', [email])
  if (existing.length === 0) {
    await pool.execute(
      'INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)',
      [env.admin.name, email, passwordHash, 'admin', 'active'],
    )
    console.log(`Created administrator ${email}.`)
  } else {
    await pool.execute(
      'UPDATE users SET password_hash = ?, role = ?, status = ? WHERE email = ?',
      [passwordHash, 'admin', 'active', email],
    )
    console.log(`Reset administrator ${email}.`)
  }

  console.log(`Log in at /admin with ${email}.`)
  await pool.end()
}

resetAdmin().catch((error) => {
  console.error('Admin reset failed:', error.message)
  process.exit(1)
})
