import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const VIRTUAL_FRAMES_ID = 'virtual:frame-sequence'
const RESOLVED_VIRTUAL_FRAMES_ID = '\0' + VIRTUAL_FRAMES_ID

function encodeFrameUrl(filename) {
  const encoded = encodeURIComponent(filename)
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
  return `/frames/${encoded}`
}

function detectFrames() {
  const framesDir = resolve(process.cwd(), 'public/frames')
  if (!existsSync(framesDir)) {
    return { dir: framesDir, files: [], urls: [] }
  }

  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
  const files = readdirSync(framesDir)
    .filter((name) => name.toLowerCase().endsWith('.webp'))
    .sort((a, b) => collator.compare(a, b))

  return {
    dir: framesDir,
    files,
    urls: files.map(encodeFrameUrl),
  }
}

function frameSequencePlugin() {
  return {
    name: 'electcare-frame-sequence',
    resolveId(id) {
      if (id === VIRTUAL_FRAMES_ID) return RESOLVED_VIRTUAL_FRAMES_ID
      return null
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_FRAMES_ID) return null
      const { files, urls } = detectFrames()
      const first = files[0] ?? ''
      const last = files[files.length - 1] ?? ''
      return [
        `export const FRAME_FILES = ${JSON.stringify(files)}`,
        `export const FRAME_URLS = ${JSON.stringify(urls)}`,
        `export const FRAME_COUNT = ${urls.length}`,
        `export const FRAME_FIRST = ${JSON.stringify(first)}`,
        `export const FRAME_LAST = ${JSON.stringify(last)}`,
      ].join('\n')
    },
    configureServer(server) {
      const framesDir = resolve(process.cwd(), 'public/frames')
      if (!existsSync(framesDir)) return
      server.watcher.add(framesDir)
      const invalidate = (filePath) => {
        if (!filePath.toLowerCase().endsWith('.webp')) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_FRAMES_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
          server.ws.send({ type: 'full-reload' })
        }
      }
      server.watcher.on('add', invalidate)
      server.watcher.on('unlink', invalidate)
    },
  }
}

const heroPreloadPlugin = {
  name: 'hero-image-preload',
  transformIndexHtml(html) {
    const { urls } = detectFrames()
    if (urls.length > 0) {
      const firstFrameLink = `<link rel="preload" as="image" href="${urls[0]}" type="image/webp" fetchpriority="high" data-hero-preload />`
      if (/<link\b(?=[^>]*\bdata-hero-preload\b)[^>]*>/.test(html)) {
        return html.replace(/<link\b(?=[^>]*\bdata-hero-preload\b)[^>]*>/, firstFrameLink)
      }
      return html.replace('</head>', `  ${firstFrameLink}\n  </head>`)
    }
    if (existsSync(resolve(process.cwd(), 'public/images/home-hero-1920.webp'))) return html
    return html.replace(/<link\b(?=[^>]*\bdata-hero-preload\b)[^>]*>/, '')
  },
}

export default defineConfig({
  plugins: [
    react(),
    frameSequencePlugin(),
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
