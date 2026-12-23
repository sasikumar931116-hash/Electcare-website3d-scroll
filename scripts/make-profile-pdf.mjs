import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Pure Node PDF 1.4 generator for Electcare Global Private Limited's verified 1-page profile
// Contains ONLY facts verified from the existing website codebase (no placeholder content).

function escapePdfText(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

const lines = []
const addRect = (x, y, w, h, r, g, b) => {
  lines.push(`${r} ${g} ${b} rg ${x} ${y} ${w} ${h} re f`)
}
const addText = (x, y, font, size, r, g, b, text) => {
  lines.push(`BT /${font} ${size} Tf ${r} ${g} ${b} rg 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`)
}

// Page size: A4 (595 x 842 pt)
// Header banner: Primary Deep Blue (#005FA8 -> 0, 0.373, 0.659)
addRect(0, 720, 595, 122, 0.0, 0.373, 0.659)
// Accent bar: Vibrant Green (#00A650 -> 0, 0.651, 0.314)
addRect(0, 712, 595, 8, 0.0, 0.651, 0.314)

addText(44, 792, 'F2', 22, 1, 1, 1, 'ELECTCARE GLOBAL PRIVATE LIMITED')
addText(44, 766, 'F1', 11.5, 0.85, 0.94, 1, 'Feel the Excellence  |  Electrical Services, Trading & Industrial Automation')
addText(44, 742, 'F1', 9.5, 0.82, 0.96, 0.88, 'CIN: U27331TN2024PLC173781   |   PAN: AAHCH5637G   |   Hosur, Tamil Nadu, India')

// Key stats strip
addRect(44, 642, 507, 50, 0.93, 0.96, 0.985)
addRect(44, 642, 4, 50, 0.0, 0.651, 0.314)
const stats = [
  ['500+', 'Projects Completed'],
  ['400+', 'Happy Clients'],
  ['11+', 'Years Experience'],
  ['24/7', 'Emergency Service'],
  ['100%', 'Genuine Spares'],
]
stats.forEach(([num, lbl], idx) => {
  const sx = 62 + idx * 99
  addText(sx, 670, 'F2', 15, 0.0, 0.373, 0.659, num)
  addText(sx, 654, 'F1', 8, 0.33, 0.33, 0.33, lbl)
})

// Company Overview
addText(44, 610, 'F2', 13, 0.0, 0.373, 0.659, 'COMPANY OVERVIEW')
addRect(44, 603, 52, 2, 0.0, 0.651, 0.314)
addText(44, 584, 'F1', 10, 0.12, 0.16, 0.22, 'Electcare Global Private Limited (part of the SVG Group) delivers reliable electrical')
addText(44, 569, 'F1', 10, 0.12, 0.16, 0.22, 'services, control panel manufacturing, industrial automation, trading, and genuine spare')
addText(44, 554, 'F1', 10, 0.12, 0.16, 0.22, 'supply solutions for continuous manufacturing plants across India.')
addText(44, 534, 'F2', 10, 0.0, 0.478, 0.22, 'Mission: Deliver exceptional electrical services that enhance efficiency, safety & reliability.')

// Core Services (2 columns)
addText(44, 498, 'F2', 13, 0.0, 0.373, 0.659, 'CORE SERVICES')
addRect(44, 491, 52, 2, 0.0, 0.651, 0.314)

const leftServices = [
  'Repairing & Emergency Response',
  'Annual Maintenance Contracts (AMC)',
  'Comprehensive Maintenance (CMC)',
  'Genuine OEM Spares Supply',
  'Retrofitting & System Upgrades',
]
const rightServices = [
  'Erection & Commissioning Support',
  'On-Site Service & Troubleshooting',
  'Preventive & Predictive Maintenance',
  'Remote / Online Technical Support',
  'Multi-Brand VFDs, PLCs, HMIs & SCADA',
]
leftServices.forEach((s, i) => {
  addRect(44, 469 - i * 18, 5, 5, 0.0, 0.651, 0.314)
  addText(56, 468 - i * 18, 'F1', 9.8, 0.15, 0.19, 0.25, s)
})
rightServices.forEach((s, i) => {
  addRect(306, 469 - i * 18, 5, 5, 0.0, 0.373, 0.659)
  addText(318, 468 - i * 18, 'F1', 9.8, 0.15, 0.19, 0.25, s)
})

// Industries Served
addText(44, 360, 'F2', 13, 0.0, 0.373, 0.659, 'INDUSTRIES SERVED')
addRect(44, 353, 52, 2, 0.0, 0.651, 0.314)
addText(44, 333, 'F1', 10, 0.15, 0.19, 0.25, 'Sugar   |   Cement   |   Beverages   |   Chemicals   |   Steel   |   Paper   |   Water Treatment')
addText(44, 315, 'F1', 9.2, 0.33, 0.33, 0.33, 'Specialized sugar industry lifecycle support: Crushing, Processing, Refining & Packaging.')

// OEM Technology Brands
addText(44, 280, 'F2', 13, 0.0, 0.373, 0.659, 'MULTI-BRAND OEM EXPERTISE & PARTNERS')
addRect(44, 273, 52, 2, 0.0, 0.651, 0.314)
addText(44, 253, 'F1', 10, 0.15, 0.19, 0.25, 'Inovance   |   ABB   |   Siemens   |   Danfoss   |   Omron')
addText(44, 236, 'F1', 10, 0.15, 0.19, 0.25, 'Weintek   |   Schneider   |   Eaton   |   Mitsubishi   |   Polycab')

// Evolution highlights
addText(44, 200, 'F2', 13, 0.0, 0.373, 0.659, 'KEY MILESTONES')
addRect(44, 193, 52, 2, 0.0, 0.651, 0.314)
addText(44, 174, 'F1', 9.5, 0.15, 0.19, 0.25, '2017: Founded   |   2019: Trading Launched   |   2020: Control Panel Manufacturing')
addText(44, 157, 'F1', 9.5, 0.15, 0.19, 0.25, '2023: 1.62 Acres in SIPCOT   |   2024: Rebranded to ElectCare   |   2025: Private Limited')

// Contact Footer Box
addRect(0, 0, 595, 114, 0.024, 0.165, 0.302)
addRect(0, 114, 595, 4, 0.0, 0.651, 0.314)
addText(44, 86, 'F2', 12, 1, 1, 1, 'CONTACT US')
addText(44, 65, 'F1', 9.5, 0.9, 0.94, 0.98, 'Plot No. 136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar, Chinnaelasagiri,')
addText(44, 50, 'F1', 9.5, 0.9, 0.94, 0.98, 'Sipcot, Hosur - 635126, Krishnagiri District, Tamil Nadu, India')
addText(44, 30, 'F2', 10, 0.32, 0.9, 0.58, 'Phone: +91 8870719804     |     Email: venugopal@svgelectric.com     |     electcareglobal.com')

const stream = lines.join('\n')
const objects = [
  '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
  '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
  '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj',
  '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
  '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
  `6 0 obj << /Length ${Buffer.byteLength(stream, 'utf8')} >> stream\n${stream}\nendstream endobj`,
]

let pdf = '%PDF-1.4\n'
const offsets = [0]
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'utf8'))
  pdf += obj + '\n'
}
const xrefStart = Buffer.byteLength(pdf, 'utf8')
pdf += `xref\n0 ${objects.length + 1}\n`
pdf += '0000000000 65535 f \n'
for (let i = 1; i <= objects.length; i += 1) {
  pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n'
}
pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`

const outPath = resolve(process.cwd(), 'public/company-profile.pdf')
writeFileSync(outPath, pdf, 'utf8')
console.log(`Wrote ${outPath} (${Buffer.byteLength(pdf, 'utf8')} bytes)`)
