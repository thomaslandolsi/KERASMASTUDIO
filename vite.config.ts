import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps every asset path relative, so the built site works on
// GitHub Pages (any repo name) or any static host without changes.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    assetsInlineLimit: 0,
    // Four pages, one bundle: the site and its privacy policy, English at the root, Greek in el/.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        el: resolve(import.meta.dirname, 'el/index.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        'el-privacy': resolve(import.meta.dirname, 'el/privacy.html'),
      },
    },
  },
})
