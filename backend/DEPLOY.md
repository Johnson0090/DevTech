# Deploy to devtechskillz.com on Hostinger

The backend serves both the API (under `/api`) and the built site, so one Node
app runs the whole domain. The built site is in `backend/dist` and is in git.

## 1. Check the plan runs Node.js

In hPanel look for **Advanced → Node.js** (or **Website → Node.js**). Shared
plans without Node.js cannot run this app; you need a plan with Node.js
support or a VPS.

## 2. Create the database

**hPanel → Databases → Management → Create new database and user.**

Write down the full database name, user name and password. Hostinger usually
names them like `u123456_devtech` and `u123456_devtech`. The host is
`localhost`.

## 3. Create the Node.js app

**hPanel → Advanced → Node.js → Create application:**

| Field            | Value                                  |
| ---------------- | -------------------------------------- |
| Application root | `backend` (the folder inside the repo) |
| Node.js version  | 20.19 or newer (22 is fine)            |
| Build command    | `npm install`                          |
| Start command    | `npm start`                            |

If the panel asks for a repository, connect
`https://github.com/Johnson0090/DevTech`, branch `main`.

## 4. Add the environment variables

Copy `backend/.env.production.example` to `backend/.env` on the server and fill
it in. You can paste the keys in the panel's environment section, or upload the
file with **hPanel → Files → File Manager**.

The important values:

```ini
NODE_ENV=production
CLIENT_ORIGIN=https://devtechskillz.com,https://www.devtechskillz.com
DB_HOST=localhost
DB_PORT=3306
DB_USER=<database user from step 2>
DB_PASSWORD=<database password>
DB_NAME=<database name from step 2>
JWT_SECRET=<long random string; a fresh one is in the example file>
ADMIN_EMAIL=admin@devtechskillz.com
ADMIN_PASSWORD=<strong password of your choice>
CLOUDINARY_CLOUD_NAME=<same as local>
CLOUDINARY_API_KEY=<same as local>
CLOUDINARY_API_SECRET=<same as local>
CLOUDINARY_FOLDER=devtech
```

Do not commit the filled `.env` file. `.env` is in `.gitignore` for that reason.

## 5. Create the tables and the first admin

Open the panel terminal (or SSH) in the `backend` folder and run once:

```bash
npm install
npm run setup      # creates the tables, then the admin account
```

The Node.js app can now start. Restart it from the panel after any change to
`.env`.

## 6. Point the domain and turn on HTTPS

1. **hPanel → Domains**: set `devtechskillz.com` to point to this hosting, and
   add `www` as well.
2. Wait for DNS to settle.
3. **hPanel → Security → SSL**: install the free Let's Encrypt certificate and
   turn on **Force HTTPS**.

`CLIENT_ORIGIN` must list the exact address in the browser, including `www` if
you keep both.

## 7. Test

- `https://devtechskillz.com/api/health` must return `{"status":"ok",…}`.
- `https://devtechskillz.com/` shows the home page with the hero slider.
- `https://devtechskillz.com/programmes` opens the Programmes page.
- `https://devtechskillz.com/admin` lets you log in with the admin email and
  password from step 4.

Change the admin password after the first login.

## Updating the site later

The build runs on your computer, not on Hostinger:

```bash
cd frontend && npm run dev        # develop
cd backend && npm run build:site  # rebuild backend/dist
git add -A && git commit -m "..." && git push
```

Then redeploy or pull in the panel and restart the app. `backend/dist` is in
git because Hostinger runs Node from the backend folder and cannot reach
`../frontend`.

## Notes

- The site uses `/assets/...` paths, so serve it at the domain root, not in a
  subfolder.
- Uploads go to Cloudinary, so the server disk does not need image storage.
- Keep a database backup: **hPanel → Files → Backups**, or export with phpMyAdmin.
