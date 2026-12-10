import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const KEY = process.env.PEXELS_API_KEY
if (!KEY) throw new Error('Add PEXELS_API_KEY to .env (free key: pexels.com/api)')

const OUT = path.join(ROOT, 'public', 'images')
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'images.json')
const CREDITS_PATH = path.join(ROOT, 'CREDITS.md')
const WIDTHS = [640, 1024, 1920]
const MIN_WIDTH = 1920
const MIN_HEIGHT = 1080
const args = process.argv.slice(2)
const FORCE = args.includes('--force')
const onlyArgument = args.find(argument => argument.startsWith('--only='))
const onlyIndex = args.indexOf('--only')
const onlyValue = onlyArgument
  ? onlyArgument.slice('--only='.length)
  : onlyIndex >= 0
    ? args[onlyIndex + 1] || ''
    : ''
const ONLY = new Set(onlyValue.split(',').map(slot => slot.trim()).filter(Boolean))
const sleep = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds))

const SLOTS = {
  // HOME
  'home-hero': ['industrial electrical control panel', 'electrical switchgear factory', 'control panel wiring'],
  'home-about': ['industrial automation panel close up', 'industrial control room', 'plc cabinet wiring'],

  // ABOUT
  'about-hero': ['industrial control room monitors', 'electrical substation interior', 'factory electrical room'],
  'about-overview': ['industrial automation engineering', 'plc automation cabinet', 'factory automation'],
  'about-values-quality': ['precision industrial inspection', 'quality control factory machinery', 'measuring instrument industrial'],
  'about-values-commitment': ['industrial plant at sunrise', 'factory exterior sunrise', 'power plant sunrise'],
  'about-values-teamwork': ['gloved hands electrical work', 'technician hands wiring', 'hands tightening terminal'],
  'about-values-customer-focus': ['industrial maintenance service', 'control panel monitoring screen', 'industrial control interface'],
  'about-values-ethics': ['industrial safety equipment', 'hard hat on equipment', 'safety signage factory'],

  // SERVICES
  'services-hero': ['electrical switchgear industrial', 'industrial electrical panel room', 'motor control center'],
  'services-repairing': ['electrical repair industrial', 'multimeter testing circuit', 'technician repairing electrical panel'],
  'services-amc': ['industrial maintenance inspection', 'preventive maintenance machinery', 'inspection electrical cabinet'],
  'services-cmc': ['industrial equipment servicing', 'comprehensive maintenance plant', 'machinery maintenance factory'],
  'services-spares': ['circuit breakers electrical components', 'electrical spare parts', 'contactors relays'],
  'services-retrofitting': ['industrial control panel upgrade', 'plc controller wiring', 'automation upgrade cabinet'],
  'services-erection': ['electrical installation industrial', 'cable tray installation', 'industrial construction electrical'],
  'services-onsite-support': ['industrial technician at plant', 'engineer checking machinery', 'maintenance worker plant'],
  'services-maintenance-support': ['industrial machinery maintenance', 'motor inspection factory', 'maintenance tools industrial'],
  'services-online-support': ['remote monitoring dashboard industrial', 'scada screen', 'industrial monitoring laptop'],

  // SERVICES: generic equipment photos, not partner-branded products
  'services-partner-inovance': ['servo motor industrial', 'industrial motor drive', 'servo drive'],
  'services-partner-abb': ['industrial robot arm', 'robotic automation factory', 'robot welding factory'],
  'services-partner-siemens': ['plc controller', 'industrial automation plc', 'programmable logic controller'],
  'services-partner-danfoss': ['variable frequency drive', 'frequency converter', 'industrial drive cabinet'],
  'services-partner-omron': ['industrial sensors', 'proximity sensor machinery', 'sensor automation'],
  'services-partner-weintek': ['hmi touch screen industrial', 'industrial touch panel', 'hmi control'],
  'services-partner-schneider': ['electrical distribution board', 'low voltage switchgear', 'distribution panel'],
  'services-partner-eaton': ['circuit breaker panel industrial', 'busbar electrical', 'power distribution cabinet'],
  'services-partner-mitsubishi': ['automation control cabinet', 'industrial control system wiring', 'control cabinet'],
  'services-partner-polycab': ['electrical cables industrial', 'cable reel', 'power cable coils'],

  // INDUSTRIES
  'industries-hero': ['industrial power substation', 'power transmission towers dusk', 'industrial complex aerial'],
  'industries-cement': ['cement plant', 'cement factory', 'cement kiln industrial'],
  'industries-sugar': ['sugar factory industrial', 'sugar mill', 'sugarcane processing'],
  'industries-beverages': ['beverage bottling plant', 'bottling line factory', 'drink production line'],
  'industries-chemicals': ['chemical plant', 'chemical refinery pipes', 'petrochemical plant'],
  'industries-steel': ['steel mill', 'steel plant industrial', 'molten steel factory'],
  'industries-paper': ['paper mill', 'paper rolls factory', 'paper manufacturing'],
  'industries-water': ['water treatment plant', 'wastewater treatment plant', 'water pumping station'],

  // INDUSTRIES: generic sector photos, different from the sector showcase
  'industries-client-cement': ['cement silo plant', 'cement factory exterior', 'cement industry machinery'],
  'industries-client-chemical': ['chemical storage tanks', 'chemical industry pipes', 'industrial tanks'],
  'industries-client-power': ['power plant cooling tower', 'thermal power plant', 'electricity pylons'],
  'industries-client-beverages': ['bottles production line', 'beverage factory conveyor', 'bottling machinery'],
  'industries-client-sugar': ['sugarcane field harvest', 'sugar crystals industry', 'sugarcane truck'],
  'industries-client-steel': ['steel rolling mill', 'steel beams factory', 'metal foundry'],
  'industries-client-paper': ['paper roll warehouse', 'paper machine', 'paper industry'],
  'industries-client-water': ['water pipes industrial', 'water reservoir plant', 'filtration plant'],
  'industries-client-manufacturing': ['manufacturing assembly line', 'factory machinery', 'industrial manufacturing'],

  // SUGAR
  'sugar-hero': ['sugar mill factory', 'sugar refinery industrial', 'sugarcane factory chimney'],
  'sugar-overview': ['sugar processing machinery', 'industrial boiler plant', 'stainless steel processing'],

  // CONTACT
  'contact-hero': ['industrial skyline dusk', 'industrial park evening', 'factory night lights'],
}

for (const slot of ONLY) {
  if (!Object.hasOwn(SLOTS, slot)) throw new Error(`Unknown image slot "${slot}"`)
}

let manifest = {}
try {
  manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
  throw new TypeError('Image manifest must be a JSON object keyed by slot name')
}

const getSavedPexelsId = entry => {
  if (entry?.pexelsId !== undefined && entry?.pexelsId !== null) {
    return String(entry.pexelsId)
  }
  const savedUrl = entry?.url || entry?.source
  if (typeof savedUrl !== 'string') return null
  return savedUrl.match(/(?:-|\/)(\d+)\/?(?:[?#].*)?$/)?.[1] || null
}

const usedPexelsIds = new Set(
  Object.values(manifest).map(getSavedPexelsId).filter(Boolean),
)
const ok = []
const skipped = []
const noFhdMatch = []

async function requestPexels(url) {
  for (let retry = 0; retry <= 4; retry += 1) {
    await sleep(350)
    const response = await fetch(url, { headers: { Authorization: KEY } })

    if (response.status === 429) {
      if (retry === 4) throw new Error('Pexels rate limit exceeded after four retries')
      console.warn('Pexels rate limited this request; retrying in 15 seconds.')
      await sleep(15000)
      continue
    }

    if (!response.ok) throw new Error(`Pexels API returned ${response.status}`)
    return response.json()
  }

  throw new Error('Pexels request did not complete')
}

async function findPhoto(queries) {
  for (const query of queries) {
    for (let page = 1; page <= 3; page += 1) {
      const url = new URL('https://api.pexels.com/v1/search')
      url.search = new URLSearchParams({
        query,
        orientation: 'landscape',
        size: 'large',
        per_page: '40',
        page: String(page),
      })

      const result = await requestPexels(url)
      if (!Array.isArray(result.photos)) {
        throw new Error(`Pexels API response did not contain photos for "${query}"`)
      }

      const photo = result.photos.find(candidate =>
        candidate.id !== undefined &&
        candidate.width > candidate.height &&
        candidate.width >= MIN_WIDTH &&
        candidate.height >= MIN_HEIGHT &&
        !usedPexelsIds.has(String(candidate.id)),
      )
      if (photo) {
        usedPexelsIds.add(String(photo.id))
        return photo
      }
    }
  }
  return null
}

async function downloadAndOptimize(photo, slot) {
  const imageUrl = new URL(photo.src.original)
  imageUrl.searchParams.set('auto', 'compress')
  imageUrl.searchParams.set('cs', 'tinysrgb')
  imageUrl.searchParams.set('w', '2400')

  const response = await fetch(imageUrl)
  if (!response.ok) {
    throw new Error(`Pexels image download returned ${response.status} for "${slot}"`)
  }
  if (!response.headers.get('content-type')?.startsWith('image/')) {
    throw new Error(`Pexels returned a non-image response for "${slot}"`)
  }

  const input = Buffer.from(await response.arrayBuffer())
  const image = sharp(input).rotate()
  const dimensions = await image.metadata()
  if (
    !dimensions.width ||
    !dimensions.height ||
    dimensions.width < MIN_WIDTH ||
    dimensions.height < MIN_HEIGHT ||
    dimensions.width <= dimensions.height
  ) {
    throw new Error(`Downloaded image for "${slot}" is not landscape FHD or better`)
  }

  for (const width of WIDTHS) {
    const outputBase = path.join(OUT, `${slot}-${width}`)
    await image.clone().resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${outputBase}.webp`)
    await image.clone().resize({ width, withoutEnlargement: true }).avif({ quality: 55 }).toFile(`${outputBase}.avif`)
  }
}

async function rebuildCredits() {
  const lines = ['# Image credits (Pexels, free to use)', '']
  for (const [slot, entry] of Object.entries(manifest)) {
    const sourceUrl = entry?.url || (
      typeof entry?.source === 'string' && entry.source.startsWith('http')
        ? entry.source
        : ''
    )
    if (!sourceUrl || (entry.source !== 'pexels' && !sourceUrl.includes('pexels.com'))) continue
    lines.push(`- ${slot}: ${entry.photographer || 'Photographer unknown'} (${sourceUrl})`)
  }
  await fs.writeFile(CREDITS_PATH, `${lines.join('\n')}\n`, 'utf8')
}

await fs.mkdir(OUT, { recursive: true })
await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true })

try {
  for (const [slot, queries] of Object.entries(SLOTS)) {
    const existing = manifest[slot]
    const isRequested = ONLY.size === 0 || ONLY.has(slot)

    if (!isRequested) {
      skipped.push(slot)
      continue
    }
    if (existing?.source === 'ai-generated') {
      skipped.push(`${slot} (ai-generated, kept)`)
      continue
    }
    if (existing && !FORCE && !ONLY.has(slot)) {
      skipped.push(slot)
      continue
    }

    const photo = await findPhoto(queries)
    if (!photo) {
      noFhdMatch.push(slot)
      console.warn(`NO FHD MATCH: ${slot}`)
      continue
    }

    await downloadAndOptimize(photo, slot)
    manifest[slot] = {
      width: 1920,
      height: Math.round((1920 * photo.height) / photo.width),
      widths: WIDTHS,
      alt: (photo.alt || queries[0]).slice(0, 140),
      color: photo.avg_color || '#062a4d',
      source: 'pexels',
      pexelsId: photo.id,
      photographer: photo.photographer,
      url: photo.url,
    }
    await fs.writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
    ok.push(slot)
    console.log(`OK ${slot} - ${photo.photographer}`)
  }

  if (noFhdMatch.length > 0) process.exitCode = 1
} finally {
  await rebuildCredits()
  console.log(
    `\nDONE. Slots OK: ${ok.length} | slots skipped: ${skipped.length} | slots with NO FHD match: ${noFhdMatch.length}`,
  )
  if (noFhdMatch.length > 0) {
    console.log(`Fix queries for: ${noFhdMatch.join(', ')}`)
  }
}
