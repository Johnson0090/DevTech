// Build the React site into backend/dist so this server can host the site and
// the API together. Vite writes there directly (see frontend/vite.config.js).
// Commit backend/dist: this is the folder the server serves.
//
// Hostinger runs from inside the backend folder. Its first npm install step
// does not install the frontend, so vite is not on PATH. The backend
// package.json declares vite, and this script runs the local binary file
// (node_modules/vite/bin/vite.js) by full path, never a bare vite command.
//
// If the frontend folder is not staged at all, this script uses the
// already-built backend/dist that is committed in git.
//
// Run from the backend folder: npm run build:site

import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoDir = path.resolve(backendDir, '..')
const frontendDir = path.join(repoDir, 'frontend')
const distDir = path.join(backendDir, 'dist')
const viteScript = path.join(backendDir, 'node_modules', 'vite', 'bin', 'vite.js')

function runNode(script, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [script, ...args], {
      cwd,
      stdio: 'inherit',
    })
    child.on('error', reject)
    child.on('close', (code) => {
      if (code !== 0) process.exit(code ?? 1)
      resolve()
    })
  })
}

// The server only needs backend/dist, and it is committed in git.
// If there is no frontend next to the backend, nothing more is needed.
if (!fs.existsSync(path.join(frontendDir, 'package.json'))) {
  if (fs.existsSync(path.join(distDir, 'index.html'))) {
    console.log('No frontend folder. Using the committed build in backend/dist.')
    process.exit(0)
  }
  console.error('No frontend folder and no built site in backend/dist.')
  process.exit(1)
}

if (!fs.existsSync(viteScript)) {
  console.error(
    'Vite is not installed in backend/node_modules. ' +
      'Run npm install in backend/ first (Hostinger does this before the build).',
  )
  process.exit(1)
}

await runNode(viteScript, ['build'], frontendDir)
console.log(`Site built into ${distDir}`)
