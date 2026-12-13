// Build the React site and copy it into backend/dist so this server can host
// the site and the API together. Commit backend/dist: Hostinger runs Node from
// the backend folder and cannot see ../frontend.
//
// Run from the backend folder: npm run build:site

import { cp, rm, access } from 'node:fs/promises'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const frontendDir = path.resolve(backendDir, '../frontend')
const distDir = path.join(frontendDir, 'dist')
const distTarget = path.join(backendDir, 'dist')

function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' })
    child.on('error', reject)
    child.on('close', (code) =>
      code === 0 ? resolve() : reject(new Error(`${command} ${args.join(' ')} failed (${code})`)),
    )
  })
}

await run('npm', ['run', 'build'], frontendDir)

try {
  await access(distDir)
} catch {
  console.error('No frontend/dist folder. Run the build first.')
  process.exit(1)
}

await rm(distTarget, { recursive: true, force: true })
await cp(distDir, distTarget, { recursive: true })

console.log(`Site copied to ${distTarget}`)
