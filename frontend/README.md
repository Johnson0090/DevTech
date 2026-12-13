# DevTech IT Solutions — Website

Corporate website for DevTech IT Solutions ("Empowering Lives Through Technology."),
built with [React](https://react.dev) 19, [React Router](https://reactrouter.com) and
[Vite](https://vite.dev).

## Requirements

- Node.js 20.19+ (or 22.12+)
- npm 10+

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

The backend lives in the sibling `backend/` folder. Start it in a second
terminal:

```bash
npm run backend:setup   # once: create tables and the first admin
npm run backend         # http://localhost:4000
```

See [backend/README.md](../backend/README.md) for the API, environment variables
and roles.

## Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the development server          |
| `npm run build`   | Build an optimised bundle into `dist` |
| `npm run preview` | Serve the production build locally    |
| `npm run lint`    | Run ESLint over the project           |

## Pages

| Route              | Page                                                     |
| ------------------ | -------------------------------------------------------- |
| `/`                | Home — positioning, divisions, programmes, CTA           |
| `/about`           | About Us — story, mission, vision, values, approach      |
| `/services`        | Services — three divisions with offerings and enquiry links |
| `/programmes`      | Programmes — Starter, Maker, Innovator and registration  |
| `/programmes`      | Special programmes, age groups, how learning works       |
| `/projects`        | Our Projects — category filter, links to case studies    |
| `/projects/:slug`  | Project detail                                           |
| `/schools`         | Schools & Organisations — partnership offer and form     |
| `/resources`       | Resources — categories, search, article list             |
| `/resources/:slug` | Resource (article or tutorial) detail                    |
| `/contact`         | Contact — details and validated enquiry form             |
| `/privacy`         | Privacy Policy                                           |
| `/terms`           | Terms and Conditions                                     |
| `/admin`           | Admin dashboard (signed in)                              |
| `/admin/login`     | Admin sign in                                            |
| `*`                | Not found                                                |

## Project structure

```
DevTech/
├── frontend/               # This folder
│   ├── index.html          # Document shell, base metadata, Organisation JSON-LD
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── robots.txt      # Set the live domain here before publishing
│   │   └── sitemap.xml     # Replace the placeholder origin before publishing
│   ├── src/
│   │   ├── App.jsx         # Routes, scroll handling, layout shell
│   │   ├── App.css         # Page and component styles
│   │   ├── index.css       # Design tokens, reset, base typography
│   │   ├── main.jsx        # Entry point with BrowserRouter
│   │   ├── components/     # Header, Footer, Icon, Media, cards, forms, UI blocks
│   │   ├── data/           # Site config and all page content
│   │   ├── hooks/          # usePageMeta, useApi (data fetching)
│   │   ├── lib/            # api client, content mapping, formatters
│   │   └── pages/          # One component per route; admin/ holds the dashboard
│   ├── eslint.config.js
│   └── vite.config.js
└── backend/                # Express API, MySQL schema, smoke tests
    ├── src/
    │   ├── config/         # Environment, database pool, Cloudinary
    │   ├── db/             # schema.sql, migrate and seed scripts
    │   ├── lib/            # Validation and slug helpers
    │   ├── middleware/     # JWT auth, error handling, image upload
    │   └── routes/         # auth, users, courses, registrations, …
    ├── scripts/            # smoke-test.sh
    └── README.md
```

## Editing content

All copy lives in `src/data/`:

- `site.js` — company details, navigation, divisions, mission, values, school
  services.
- `services.js` — the three divisions, their offerings and benefits.
- `programmes.js` — programme levels, special programmes, age groups.
- `projects.js` — case studies. **Currently empty**; the projects page shows an
  empty state until entries are added.
- `resources.js` — articles and tutorials. **Currently empty**; the resources
  page shows an empty state until entries are added.

Example entry shapes are commented at the top of `projects.js` and
`resources.js`. Do not add clients, statistics, testimonials, awards or project
outcomes that the company has not confirmed.

Unconfirmed contact details are stored as empty strings in `site.js`; the UI
omits them rather than showing placeholders. Fill in `phone`, `whatsapp`,
`location` or `socials` and they appear automatically in the contact page,
header and footer.

## Forms

Forms validate required fields and email format in the browser, prevent double
submissions, and send the data to the DevTech API:

- contact and schools forms → `POST /api/enquiries`
- programme registration → `POST /api/registrations`

Submissions are stored in MySQL and appear in the admin area at `/admin`.
If the API cannot be reached, the form shows the error and offers an email
fallback link. `EnquiryForm` takes a `mode` prop (`enquiry` or `registration`)
and a `formType` prop (`general` or `school`).

Service pages link to `/contact?service=<slug>`, which pre-fills the contact
form. Programme cards link to `/programmes?programme=<id>#register`, which
pre-selects the programme.

## Backend and admin

The `backend/` folder is an Express API with MySQL, JWT sign-in and Cloudinary
uploads. It manages the dashboard, users, courses, registrations, enquiries,
blog posts, projects, notifications and analytics. The frontend reads projects
and resources from the API. Run `npm run backend` alongside `npm run dev`. The
Vite dev server proxies `/api` to port 4000. For production, build the frontend
and set `VITE_API_URL` to the API origin.

## SEO

- `usePageMeta` sets a unique title, description, Open Graph/Twitter tags and a
  canonical URL per page.
- `index.html` carries base metadata and `Organization` structured data.
- `public/robots.txt` allows all crawling; uncomment the `Sitemap:` line once the
  live domain is known.
- `public/sitemap.xml` lists the static routes — replace `https://your-domain.com`
  with the production origin and add detail-page URLs as content is published.

## Deployment

`npm run build` emits a static bundle to `dist/`. To serve the site from a
different origin than the API, set `VITE_API_URL` (for example
`https://api.devtech.example.com/api`) and add the site origin to the backend
`CLIENT_ORIGIN`. With both on one origin, the Vite proxy handles `/api` in
development and a reverse proxy can handle it in production.

Because routing is client-side, the host must serve `index.html` for unknown
paths (SPA fallback):

- **Netlify** — add `/* /index.html 200` to `public/_redirects`.
- **Vercel** — a rewrite of `/(.*)` to `/index.html` in `vercel.json`.
- **Nginx** — `try_files $uri $uri/ /index.html;`.

## Accessibility

Semantic landmarks, a skip link, visible focus styles, labelled form fields with
inline errors, `aria-current` navigation state and `aria-pressed` filter buttons
are built in. Animations respect `prefers-reduced-motion`, and no content relies
on colour alone.
