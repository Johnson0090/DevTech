import { Router } from 'express'
import { query } from '../config/db.js'
import { authenticate, staffOnly } from '../middleware/auth.js'

const router = Router()
router.use(authenticate, staffOnly)

router.get('/summary', async (_req, res) => {
  const [
    usersByRole,
    activeUsers,
    courses,
    registrationsByStatus,
    registrationsRecent,
    enquiriesByStatus,
    published,
    recentRegistrations,
    recentEnquiries,
    registrationSeries,
  ] = await Promise.all([
    query('SELECT role, COUNT(*) AS total FROM users GROUP BY role'),
    query("SELECT COUNT(*) AS total FROM users WHERE status = 'active'"),
    query("SELECT COUNT(*) AS total, SUM(status = 'published') AS published FROM courses"),
    query('SELECT status, COUNT(*) AS total FROM registrations GROUP BY status'),
    query("SELECT COUNT(*) AS total FROM registrations WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)"),
    query('SELECT status, COUNT(*) AS total FROM enquiries GROUP BY status'),
    query("SELECT (SELECT COUNT(*) FROM posts WHERE status = 'published') AS posts, (SELECT COUNT(*) FROM projects WHERE status = 'published') AS projects"),
    query('SELECT id, full_name, email, programme, status, created_at FROM registrations ORDER BY created_at DESC LIMIT 5'),
    query('SELECT id, name, email, form_type, status, created_at FROM enquiries ORDER BY created_at DESC LIMIT 5'),
    query(
      `SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS day, COUNT(*) AS total
       FROM registrations WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
       GROUP BY day ORDER BY day`,
    ),
  ])

  const toCounts = (rows, key) =>
    rows.reduce((counts, row) => ({ ...counts, [row[key]]: Number(row.total) }), {})

  res.json({
    users: {
      byRole: toCounts(usersByRole, 'role'),
      active: Number(activeUsers[0].total),
    },
    courses: {
      total: Number(courses[0].total),
      published: Number(courses[0].published),
    },
    registrations: {
      byStatus: toCounts(registrationsByStatus, 'status'),
      lastSevenDays: Number(registrationsRecent[0].total),
      series: registrationSeries,
    },
    enquiries: { byStatus: toCounts(enquiriesByStatus, 'status') },
    content: {
      posts: Number(published[0].posts),
      projects: Number(published[0].projects),
    },
    recent: { registrations: recentRegistrations, enquiries: recentEnquiries },
  })
})

export default router
