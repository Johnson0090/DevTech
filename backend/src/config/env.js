import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

// Look for .env next to this backend folder, wherever the app is started from.
const here = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(here, '../../.env'), quiet: true })
dotenv.config({ path: path.resolve(process.cwd(), 'backend/.env'), quiet: true })
dotenv.config({ quiet: true })
dotenv.config({ path: path.resolve(process.cwd(), '.env'), quiet: true })

const required = (name) => {
  const value = process.env[name]
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ?? '',
    name: process.env.DB_NAME || 'devtech',
  },
  jwt: {
    secret: required('JWT_SECRET'),
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  },
  admin: {
    name: process.env.ADMIN_NAME || 'DevTech Admin',
    email: process.env.ADMIN_EMAIL || 'admin@devtech.gh',
    password: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    folder: process.env.CLOUDINARY_FOLDER || 'devtech',
  },
}

export const isProduction = env.nodeEnv === 'production'

// Loaded from the repo root when started from there; keeps `npm run dev` simple.
export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
