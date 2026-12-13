import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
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
