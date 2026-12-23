import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'

const SRC_DIR = resolve(process.cwd(), 'public/frames')
const OUT_DIR = resolve(process.cwd(), 'public/frames-mobile')
const WIDTH = 960
const HEIGHT = 540
const QUALITY = 74

if (!existsSync(SRC_DIR)) {
  console.error('Source frames directory not found:', SRC_DIR)
  process.exit(1)
}

mkdirSync(OUT_DIR, { recursive: true })

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
const files = readdirSync(SRC_DIR)
  .filter((name) => name.toLowerCase().endsWith('.webp'))
  .sort((a, b) => collator.compare(a, b))

let totalIn = 0
let totalOut = 0
const concurrency = 6
let cursor = 0

async function worker() {
  while (cursor < files.length) {
    const file = files[cursor]
    cursor += 1
    const srcPath = resolve(SRC_DIR, file)
    const outPath = resolve(OUT_DIR, file)

    const { size: inSize } = await import('node:fs').then((fs) => fs.statSync(srcPath))
    totalIn += inSize

    const info = await sharp(srcPath)
      .resize(WIDTH, HEIGHT, { fit: 'cover' })
      .webp({ quality: QUALITY, effort: 4 })
      .toFile(outPath)

    totalOut += info.size
  }
}

await Promise.all(Array.from({ length: concurrency }, worker))

console.log(
  `Generated ${files.length} mobile frames (${WIDTH}x${HEIGHT} q${QUALITY}): ` +
    `${(totalIn / 1024 / 1024).toFixed(2)} MB -> ${(totalOut / 1024 / 1024).toFixed(2)} MB`,
)
