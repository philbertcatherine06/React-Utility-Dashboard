import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages lives under /React-Utility-Dashboard/; Vercel and local use /.
  base: process.env.BASE_PATH || '/',
})
