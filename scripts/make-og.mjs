import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const panelFramePath = path.join(publicDir, 'frames', 'download (1)_045.webp')

const overlaySvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#005FAB"/>
        <stop offset="1" stop-color="#00A650"/>
      </linearGradient>
      <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#041d35" stop-opacity="0.92"/>
        <stop offset="0.58" stop-color="#041d35" stop-opacity="0.72"/>
        <stop offset="1" stop-color="#041d35" stop-opacity="0.22"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#scrim)"/>
    <rect x="0" y="618" width="1200" height="12" fill="url(#brand)"/>
    <rect x="82" y="138" width="12" height="12" rx="6" fill="#005FAB"/>
    <rect x="104" y="138" width="12" height="12" rx="6" fill="#00A650"/>
    <rect x="126" y="138" width="12" height="12" rx="6" fill="#555555"/>
    <text x="82" y="218" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="800">Electcare Global</text>
    <text x="82" y="286" fill="#00A650" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700">Private Limited</text>
    <text x="84" y="346" fill="#dce6f0" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="600">Feel the Excellence</text>
    <rect x="84" y="384" width="320" height="8" rx="4" fill="url(#brand)"/>
    <text x="84" y="446" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="25">Sugarcane &amp; Industrial Automation · Control Panels</text>
    <text x="84" y="484" fill="#dce6f0" font-family="Arial, Helvetica, sans-serif" font-size="22">AMC / CMC · Genuine OEM Spares · 24/7 Support</text>
    <text x="84" y="556" fill="#00A650" font-family="Arial, Helvetica, sans-serif" font-size="21" font-weight="700">electcareglobal.com  |  Hosur, Tamil Nadu, India</text>
  </svg>
`)

if (existsSync(panelFramePath)) {
  const base = await sharp(panelFramePath)
    .resize(1200, 630, { fit: 'cover' })
    .modulate({ brightness: 1.08, saturation: 1.12 })
    .toBuffer()

  await sharp(base)
    .composite([{ input: overlaySvg, top: 0, left: 0 }])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(publicDir, 'og-image.jpg'))
} else {
  const fallbackBase = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#041d35"/></svg>',
  )
  await sharp(fallbackBase)
    .composite([{ input: overlaySvg, top: 0, left: 0 }])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(publicDir, 'og-image.jpg'))
}

const favicon = await readFile(path.join(publicDir, 'favicon.svg'))
await sharp(favicon).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'))

console.log('Generated brand public/og-image.jpg (1200x630) and public/apple-touch-icon.png (180x180).')
