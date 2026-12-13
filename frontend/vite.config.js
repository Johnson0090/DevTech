import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))

// The backend declares react, react-dom and vite as normal dependencies so
// a Hostinger build (NODE_ENV=production, devDependencies skipped) can find
// them. Resolve a package from this folder first, then the backend, then
// the repo root, and import it by full path. This works wherever the
// dependencies were installed.
function findPkg(name, extraSubpath = '') {
  const candidates = [
    path.join(here, 'node_modules', name),
    path.join(here, '../backend/node_modules', name),
    path.join(here, '../../node_modules', name),
  ]
  for (const dir of candidates) {
    const target = path.join(dir, extraSubpath)
    if (fs.existsSync(target)) return target
  }
  return null
}

const vitePkg = findPkg('vite')
const reactPluginPkg = findPkg('@vitejs/plugin-react')
const reactPath = findPkg('react')
const reactDomPath = findPkg('react-dom')
const reactDomClientPath = findPkg('react-dom', 'client.js')
const routerPath = findPkg('react-router-dom')

if (!vitePkg || !reactPluginPkg) {
  throw new Error('Vite or @vitejs/plugin-react was not found in any node_modules folder.')
}

const { defineConfig } = await import(new URL('file:///' + vitePkg.replace(/\\/g, '/') + '/dist/node/index.js'))
const { default: react } = await import(new URL('file:///' + reactPluginPkg.replace(/\\/g, '/') + '/dist/index.js'))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Hostinger builds with NODE_ENV=production, so npm skips
    // devDependencies. The backend declares react, react-dom and vite as
    // normal dependencies so they exist there. Point imports at whichever
    // copy is present. A missing entry is left to normal resolution.
    alias: [
      ...(reactPath ? [{ find: /^(react)(\/.*)?$/, replacement: reactPath + '$2' }] : []),
      ...(reactDomPath ? [{ find: /^(react-dom)(\/.*)?$/, replacement: reactDomPath + '$2' }] : []),
      ...(routerPath ? [{ find: /^react-router-dom$/, replacement: routerPath }] : []),
    ],
  },
  build: {
    // The site is served by the API server, and Hostinger runs Node from the
    // backend folder, so the production files go there directly.
    outDir: '../backend/dist',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      // The DevTech API (backend/) runs on port 4000 during development.
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
})
