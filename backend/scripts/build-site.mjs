// Build the React site into backend/dist so this server can host the site and
// the API together. Vite writes there directly (see frontend/vite.config.js).
// Commit backend/dist: Hostinger runs Node from the backend folder and cannot
// see ../frontend.
//
// Run from the backend folder: npm run build:site

import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const frontendDir = path.resolve(backendDir, '../frontend')

const child = spawn('npm', ['run', 'build'], {
  cwd: frontendDir,
  stdio: 'inherit',
  shell: process.platform === 'win32',
})

child.on('error', (error) => {
  console.error(error)
  process.exit(1)
})

child.on('close', (code) => {
  if (code !== 0) process.exit(code ?? 1)
  console.log(`Site built into ${path.join(backendDir, 'dist')}`)
})
