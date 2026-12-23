import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const VIRTUAL_FRAMES_ID = 'virtual:frame-sequence'
const RESOLVED_VIRTUAL_FRAMES_ID = '\0' + VIRTUAL_FRAMES_ID

function encodeFrameUrl(folder, filename) {
  const encoded = encodeURIComponent(filename)
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
  return `/${folder}/${encoded}`
}

function scanFrameFolder(folder) {
  const dir = resolve(process.cwd(), 'public', folder)
  if (!existsSync(dir)) {
    return { dir, files: [], urls: [] }
  }

  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
  const files = readdirSync(dir)
    .filter((name) => name.toLowerCase().endsWith('.webp'))
    .sort((a, b) => collator.compare(a, b))

  return {
    dir,
    files,
    urls: files.map((file) => encodeFrameUrl(folder, file)),
  }
}

function validateFrameSequence(folder, files) {
  if (files.length === 0) return
  const nums = files
    .map((name) => {
      const match = name.match(/(\d+)\.webp$/i)
      return match ? Number.parseInt(match[1], 10) : null
    })
    .filter((n) => n !== null)

  if (nums.length !== files.length) {
    console.warn(`[frame-sequence] ${folder}: some .webp filenames do not end with a frame index.`)
    return
  }

  const gaps = []
  for (let i = 1; i < nums.length; i += 1) {
    if (nums[i] !== nums[i - 1] + 1) {
      gaps.push(`${nums[i - 1]} -> ${nums[i]}`)
    }
  }
  if (gaps.length > 0) {
    console.warn(`[frame-sequence] ${folder}: detected numbering gap(s): ${gaps.join(', ')}`)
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
      const desktop = scanFrameFolder('frames')
      const mobile = scanFrameFolder('frames-mobile')
      validateFrameSequence('public/frames', desktop.files)
      validateFrameSequence('public/frames-mobile', mobile.files)

      return [
        `export const FRAME_FILES = ${JSON.stringify(desktop.files)}`,
        `export const FRAME_URLS = ${JSON.stringify(desktop.urls)}`,
        `export const MOBILE_FRAME_URLS = ${JSON.stringify(mobile.urls)}`,
        `export const FRAME_COUNT = ${desktop.urls.length}`,
        `export const FRAME_FIRST = ${JSON.stringify(desktop.files[0] ?? '')}`,
        `export const FRAME_LAST = ${JSON.stringify(desktop.files[desktop.files.length - 1] ?? '')}`,
      ].join('\n')
    },
    configureServer(server) {
      const watchDirs = [
        resolve(process.cwd(), 'public/frames'),
        resolve(process.cwd(), 'public/frames-mobile'),
      ].filter((d) => existsSync(d))
      watchDirs.forEach((d) => server.watcher.add(d))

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
    const desktop = scanFrameFolder('frames')
    if (desktop.urls.length > 0) {
      const firstFrameLink = `<link rel="preload" as="image" href="${desktop.urls[0]}" type="image/webp" fetchpriority="high" data-hero-preload />`
      if (/<link\b(?=[^>]*\bdata-hero-preload\b)[^>]*>/.test(html)) {
        return html.replace(/<link\b(?=[^>]*\bdata-hero-preload\b)[^>]*>/, firstFrameLink)
      }
      return html.replace('</head>', `  ${firstFrameLink}\n  </head>`)
    }
    if (existsSync(resolve(process.cwd(), 'public/images/home-hero-1920.webp'))) return html
    return html.replace(/<link\b(?=[^>]*\bdata-hero-preload\b)[^>]*>/, '')
  },
}

const analyze = process.env.ANALYZE === 'true'

export default defineConfig({
  plugins: [
    react(),
    frameSequencePlugin(),
    heroPreloadPlugin,
    ...(analyze
      ? [
          visualizer({
            filename: 'dist/stats.html',
            gzipSize: true,
            brotliSize: true,
            open: false,
          }),
        ]
      : []),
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
