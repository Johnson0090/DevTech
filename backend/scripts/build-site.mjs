// Build the React site into backend/dist so this server can host the site and
// the API together. Vite writes there directly (see frontend/vite.config.js).
// Commit backend/dist: this is the folder the server serves.
//
// Hostinger builds from a fresh clone. Clone has no frontend/node_modules,
// so vite would not be found. Install there first when needed, then build.
//
// Run from the backend folder: npm run build:site

import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const frontendDir = path.resolve(backendDir, '../frontend')
const viteBin = path.join(frontendDir, 'node_modules', '.bin', process.platform === 'win32' ? 'vite.cmd' : 'vite')

function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    })
    child.on('error', reject)
    child.on('close', (code) => {
      if (code !== 0) process.exit(code ?? 1)
      resolve()
    })
  })
}

if (!fs.existsSync(viteBin)) {
  console.log('Frontend tools not found. Installing them first...')
  await run('npm', ['install'], frontendDir)
}

await run('npm', ['run', 'build'], frontendDir)
console.log(`Site built into ${path.join(backendDir, 'dist')}`)
