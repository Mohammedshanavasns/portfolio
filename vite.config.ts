import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project repo deployment, set base to '/portfolio/'.
// If you later change the repo name or deploy to a custom domain, update this base accordingly.
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})