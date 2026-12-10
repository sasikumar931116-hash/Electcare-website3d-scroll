import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const heroPreloadPlugin = {
  name: 'hero-image-preload',
  transformIndexHtml(html) {
    if (existsSync(resolve(process.cwd(), 'public/images/home-hero-1920.webp'))) return html
    return html.replace(/<link\b(?=[^>]*\bdata-hero-preload\b)[^>]*>/, '')
  },
}

export default defineConfig({
  plugins: [
    react(),
    heroPreloadPlugin,
    visualizer({
      filename: 'dist/stats.html',
      gzipSize: true,
      brotliSize: true,
      open: false,
    }),
  ],
  css: {
    postcss: './postcss.config.cjs',
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/')

          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(normalizedId)) {
            return 'react'
          }

          if (normalizedId.includes('/node_modules/react-router')) {
            return 'react-router-dom'
          }

          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(normalizedId)) {
            return 'framer-motion'
          }
        },
      },
    },
  },
})
