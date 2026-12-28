import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// small plugin: the built index.html uses a normal script tag instead of type="module"
// so the built page also opens by double clicking index.html (file://)
function plainScriptTag() {
  return {
    name: 'plain-script-tag',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html
          .replace(' type="module" crossorigin', ' defer')
          .replace(' crossorigin', '')
      },
    },
  }
}

// base './' so the built site also works inside a GitHub Pages sub folder
export default defineConfig({
  plugins: [react(), plainScriptTag()],
  base: './',
  build: {
    rollupOptions: {
      output: { format: 'iife' },
    },
  },
})
