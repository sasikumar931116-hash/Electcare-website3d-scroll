import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const image = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#005ca4"/>
        <stop offset="1" stop-color="#00ae4d"/>
      </linearGradient>
      <radialGradient id="glow">
        <stop offset="0" stop-color="#00ae4d" stop-opacity=".2"/>
        <stop offset="1" stop-color="#062a4d" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="#062a4d"/>
    <circle cx="1020" cy="90" r="430" fill="url(#glow)"/>
    <text x="100" y="260" fill="#fff" font-family="Arial, Helvetica, sans-serif" font-size="86" font-weight="700">ElectCare</text>
    <text x="104" y="340" fill="#c5d3e1" font-family="Arial, Helvetica, sans-serif" font-size="42">Feel the Excellence</text>
    <rect x="104" y="390" width="360" height="10" rx="5" fill="url(#brand)"/>
    <text x="104" y="485" fill="#eaf1f8" font-family="Arial, Helvetica, sans-serif" font-size="27">Electrical services · Industrial automation · Spare supply</text>
  </svg>
`)
const favicon = await readFile(path.join(publicDir, 'favicon.svg'))

await sharp(image).jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(publicDir, 'og-image.jpg'))
await sharp(favicon).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'))

console.log('Generated public/og-image.jpg (1200x630) and public/apple-touch-icon.png (180x180).')
