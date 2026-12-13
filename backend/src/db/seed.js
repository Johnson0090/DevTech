import bcrypt from 'bcryptjs'
import { env } from '../config/env.js'
import { pool } from '../config/db.js'
import { slugify } from '../lib/slug.js'

const courses = [
  {
    title: 'Starter Programme',
    summary: 'Discover the world of technology: computer fundamentals, first code and simple robots.',
    level: 'starter',
    ageGroup: '10 – 13',
    description:
      'An introduction to computers, coding, electronics and robotics for learners taking their first steps with technology.',
  },
  {
    title: 'Maker Programme',
    summary: 'Learn by creating: programming fundamentals, Arduino circuits and practical STEM projects.',
    level: 'maker',
    ageGroup: '14 – 17',
    description:
      'Learners build working circuits and robots, write programs and complete practical STEM projects.',
  },
  {
    title: 'Innovator Programme',
    summary: 'Advanced programming, automation, embedded systems and prototyping for independent builders.',
    level: 'innovator',
    ageGroup: '18 – 24',
    description:
      'A project-led programme in advanced programming, IoT concepts and prototype development.',
  },
]

async function seed() {
  const passwordHash = await bcrypt.hash(env.admin.password, 10)

  const [existing] = await pool.execute('SELECT id FROM users WHERE email = ? LIMIT 1', [env.admin.email])
  if (existing.length === 0) {
    await pool.execute(
      'INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, ?)',
      [env.admin.name, env.admin.email.toLowerCase(), passwordHash, 'admin', 'active'],
    )
    console.log(`Created administrator ${env.admin.email}.`)
  } else {
    console.log(`Administrator ${env.admin.email} already exists.`)
  }

  for (const course of courses) {
    const slug = slugify(course.title)
    await pool.execute(
      `INSERT INTO courses (title, slug, summary, description, level, age_group, status)
       VALUES (?, ?, ?, ?, ?, ?, 'published')
       ON DUPLICATE KEY UPDATE title = VALUES(title)`,
      [course.title, slug, course.summary, course.description, course.level, course.ageGroup],
    )
  }
  console.log('Seeded starter courses.')

  await pool.end()
}

seed().catch((error) => {
  console.error('Seed failed:', error.message)
  process.exit(1)
})
