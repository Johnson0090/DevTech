// Build the React site into backend/dist so this server can host the site and
// the API together. Vite writes there directly (see frontend/vite.config.js).
// Commit backend/dist: this is the folder the server serves.
//
// Hostinger builds from a fresh clone and its first npm install step only
// installs what one package.json declares. Where its package.json sits
// varies with the panel settings (backend folder or repo root), so this
// script looks for Vite in every nearby node_modules folder, and runs the
// vite.js file directly. It never calls a bare vite command.
//
// The server only needs backend/dist. If no Vite is found, but the committed
// build exists, this script uses it and exits with success.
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

function findVite(startDirs) {
  for (const dir of startDirs) {
    const candidate = path.join(dir, 'node_modules', 'vite', 'bin', 'vite.js')
    if (fs.existsSync(candidate)) return candidate
    // vite can also live one level up (hoisted install at the repo root).
    const hoisted = path.join(dir, '..', 'node_modules', 'vite', 'bin', 'vite.js')
    if (fs.existsSync(hoisted)) return hoisted
  }
  return null
}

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

const hasFrontend = fs.existsSync(path.join(frontendDir, 'package.json'))
const hasDist = fs.existsSync(path.join(distDir, 'index.html'))
const viteScript = findVite([backendDir, repoDir, frontendDir])

if (!hasFrontend || !viteScript) {
  if (hasDist) {
    console.log('No Vite available. Using the committed build in backend/dist.')
    process.exit(0)
  }
  console.error('No Vite and no built site in backend/dist.')
  process.exit(1)
}

await runNode(viteScript, ['build'], frontendDir)
console.log(`Site built into ${distDir} using ${viteScript}`)
