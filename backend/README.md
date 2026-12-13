# DevTech API

Express + MySQL backend for the DevTech IT Solutions website. It handles the
admin dashboard, user accounts, courses, student registrations, enquiries,
blog posts, projects, notifications, basic analytics and Cloudinary image
uploads.

## Requirements

- Node.js 20.19+ (or 22.12+)
- MySQL 8 / MariaDB 10.4+ (XAMPP's MySQL works for local development)
- A Cloudinary account for image uploads (optional)

## Setup

```bash
cd backend
npm install
cp .env.example .env    # then set JWT_SECRET and the admin account
npm run setup           # creates the database tables and first admin
npm run dev             # http://localhost:4000
```

The frontend proxies `/api` to this API (see its `vite.config.js`), so
`npm run dev` in the frontend folder and `npm run dev` here run together.

## Building the site into the backend

The site is served by this server from `backend/dist`, so one Node app hosts
both the site and the API.

```bash
cd backend
npm run build:site      # builds ../frontend and copies it to backend/dist
npm start               # site at http://localhost:4000, API at /api
```

`backend/dist` is committed on purpose: on Hostinger the Node app runs from
the backend folder and cannot reach `../frontend`. Run `npm run build:site`
before you push, so the deployed files match the source. The site uses
absolute `/assets/...` paths, so it must be served at the domain root.

## Environment variables

| Variable                | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `PORT`                  | API port (default 4000)                        |
| `CLIENT_ORIGIN`         | Allowed browser origin(s), comma separated     |
| `DB_HOST` … `DB_NAME`   | MySQL connection                               |
| `JWT_SECRET`            | Signing key for access tokens — keep secret    |
| `JWT_EXPIRES_IN`        | Token lifetime (default `8h`)                  |
| `ADMIN_NAME/EMAIL/PASSWORD` | First administrator, used by `npm run db:seed` |
| `CLOUDINARY_*`          | Cloudinary cloud name, API key and secret      |

Image uploads return an error until the Cloudinary keys are set; every other
feature works without them.

## Roles

- **admin** — everything, including users, deleting records and analytics.
- **instructor** — enquiries, registrations, courses, posts, projects and
  uploads. No user management, no deleting records.
- **student** — can sign in and read their own notifications.

## API overview

Public:

| Method | Path                    | Purpose                          |
| ------ | ----------------------- | -------------------------------- |
| POST   | `/api/auth/login`       | Sign in, returns a JWT           |
| GET    | `/api/courses`          | Published courses                |
| GET    | `/api/courses/:slug`    | Course detail                    |
| POST   | `/api/registrations`    | Programme registration           |
| POST   | `/api/enquiries`        | Contact or school enquiry        |
| GET    | `/api/posts`            | Published articles               |
| GET    | `/api/posts/:slug`      | Article detail                   |
| GET    | `/api/projects`         | Published projects               |
| GET    | `/api/projects/:slug`   | Project detail                   |
| GET    | `/api/health`           | Health check                     |

Signed in (bearer token):

| Method | Path                          | Purpose                        |
| ------ | ----------------------------- | ------------------------------ |
| GET    | `/api/auth/me`                | Current account                |
| PATCH  | `/api/auth/me/password`       | Change own password            |
| GET    | `/api/notifications`          | Own notifications + broadcasts |
| PATCH  | `/api/notifications/:id/read` | Mark a personal one as read    |
| POST   | `/api/uploads`                | Upload an image to Cloudinary  |

Admin and instructor:

| Method                | Path                                    |
| --------------------- | --------------------------------------- |
| GET/PATCH             | `/api/enquiries`                        |
| GET/PATCH             | `/api/registrations`                    |
| GET/POST/PATCH        | `/api/courses`                          |
| GET/POST/PATCH        | `/api/posts`                            |
| GET/POST/PATCH        | `/api/projects`                         |
| GET                   | `/api/users` (admin only)               |
| GET                   | `/api/analytics/summary` (admin only)   |
| GET                   | `/api/uploads/status`                   |
| DELETE                | `…/:id` on any list (admin only)        |

Public list endpoints only return published content. Staff can pass
`?status=all` to see drafts.

## Database

`src/db/schema.sql` holds the tables:

- `users` — administrators, instructors and students
- `courses` — programme catalogue
- `registrations` — student registrations
- `enquiries` — contact and school enquiries
- `posts` — blog articles shown on the Resources page
- `projects` — portfolio entries
- `notifications` — personal messages and broadcasts

`npm run db:migrate` applies the schema; `npm run db:seed` adds the first admin
and three starter courses. Both are safe to run again.

## Tests

With the API running:

```bash
bash scripts/smoke-test.sh
```

The script covers login, permissions, public submissions, publishing rules,
notifications and analytics, then removes the records it created.
