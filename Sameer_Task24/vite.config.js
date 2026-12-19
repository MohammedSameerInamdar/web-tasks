import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' so the built site also works inside a GitHub Pages sub folder
export default defineConfig({
  plugins: [react()],
  base: './',
})
