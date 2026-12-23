import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import AccentDots from '../components/AccentDots'
import Picture from '../components/Picture.jsx'
import Reveal from '../motion/Reveal.jsx'
import CoreHighlights from '../components/CoreHighlights.jsx'
import MaintenanceSection from '../components/MaintenanceSection'
import FaqSection from '../components/FaqSection.jsx'
import CTABanner from '../components/CTABanner'
import {
  Wrench,
  CalendarCheck,
  FileCheck2,
  PackageCheck,
  RefreshCw,
  HardHat,
  MapPin,
  Settings,
  Headphones,
  ArrowRight,
  Check,
} from 'lucide-react'

const services = [
  {
    icon: <Wrench size={20} />,
    title: 'Repairing',
    imageSlot: 'service-electrical',
    description: 'Breakdowns can affect productivity, which is why our repair service is focused on quick response and precision. Our skilled technicians diagnose faults accurately and resolve them with the right tools and expertise to restore your systems effectively.',
    features: ['Fault Diagnostics', 'Panel Repairs', 'VFD & Drive Repairs', 'Emergency Response'],
  },
  {
    icon: <CalendarCheck size={20} />,
    title: 'Annual Maintenance Charges (AMC)',
    imageSlot: 'service-amc',
    description: 'Our AMC packages provide you with planned maintenance on a yearly basis at a predictable cost. With regular visits and inspections, we help reduce the risk of breakdowns and improve system performance.',
    features: ['Scheduled Inspections', 'Priority Support', 'Cost Predictability', 'Detailed Reporting'],
  },
  {
    icon: <FileCheck2 size={20} />,
    title: 'Comprehensive Maintenance Contract (CMC)',
    imageSlot: 'service-cmc',
    description: 'Our CMC offers complete coverage for all your equipment needs, going beyond AMC. This includes routine servicing, repair work, and even replacement of parts when required under one agreement.',
    features: ['Full Parts Coverage', 'Labour Included', 'Preventive & Corrective', 'All-in-One Agreement'],
  },
  {
    icon: <PackageCheck size={20} />,
    title: 'Genuine Spares Supply',
    imageSlot: 'service-spares',
    description: "We provide only genuine and high-quality spare parts that match your equipment's specifications. Using authentic spares ensures the safety, reliability, and long-lasting performance of your machinery.",
    features: ['OEM-Grade Parts', 'Fast Delivery', 'Multi-Brand Support', 'Quality Certified'],
  },
  {
    icon: <RefreshCw size={20} />,
    title: 'Retrofitting Solutions',
    imageSlot: 'service-retrofitting',
    description: 'We specialize in retrofitting solutions that modernize your existing systems. By upgrading outdated machinery with advanced components, we help improve efficiency and performance without requiring complete replacement.',
    features: ['System Upgrades', 'Cost Savings', 'Life Extension', 'Latest Technology'],
  },
  {
    icon: <HardHat size={20} />,
    title: 'Erection Support',
    imageSlot: 'service-erection',
    description: 'Proper installation is key to safe and efficient operations. We handle the entire process of equipment erection with precision and care, ensuring correct alignment, setup, and compliance.',
    features: ['Professional Setup', 'Industry Compliance', 'Precision Alignment', 'Safety Assured'],
  },
  {
    icon: <MapPin size={20} />,
    title: 'On Site Support',
    imageSlot: 'service-onsite',
    description: "Our on-site support services bring technical expertise directly to your location. Whether it's troubleshooting, repairs, or optimization, our specialists provide hands-on assistance tailored to your needs.",
    features: ['On-Location Service', 'Expert Technicians', 'Quick Resolution', 'Minimal Downtime'],
  },
  {
    icon: <Settings size={20} />,
    title: 'Maintenance Support',
    imageSlot: 'service-maintenance',
    description: 'Our maintenance support covers everything from routine care to emergency response. With dedicated teams, we ensure that your equipment receives timely attention to prevent breakdowns.',
    features: ['Preventive Care', 'Emergency Response', 'Performance Optimization', 'Dedicated Teams'],
  },
  {
    icon: <Headphones size={20} />,
    title: 'Online Support',
    imageSlot: 'service-online',
    description: 'With our online support, help is just a click away. We provide remote troubleshooting and expert guidance to resolve issues quickly, reducing the need for physical visits.',
    features: ['Remote Diagnostics', '24/7 Availability', 'Quick Resolution', 'Expert Guidance'],
  },
]

const partners = [
  { name: 'Inovance', imageSlot: 'partner-inovance' },
  { name: 'ABB', imageSlot: 'partner-abb' },
  { name: 'Siemens', imageSlot: 'partner-siemens' },
  { name: 'Danfoss', imageSlot: 'partner-danfoss' },
  { name: 'Omron', imageSlot: 'partner-omron' },
  { name: 'Weintek', imageSlot: 'partner-weintek' },
  { name: 'Schneider', imageSlot: 'partner-schneider' },
  { name: 'Eaton', imageSlot: 'partner-eaton' },
  { name: 'Mitsubishi', imageSlot: 'partner-mitsubishi' },
  { name: 'Polycab', imageSlot: 'service-trading' },
]

function ServiceExplorer() {
  const [active, setActive] = useState(0)
  const s = services[active]

  return (
    <section id="services-list" className="section bg-white">
      <div className="container">
        <Reveal className="text-center mb-12">
          <AccentDots centered />
          <span className="eyebrow text-emerald-700">Service portfolio</span>
          <h2 className="text-slate-900">Our Services</h2>
          <p className="text-slate-500">Select a service to explore capabilities and coverage</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Service Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {services.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
              <button
                onClick={() => setActive(i)}
                className={`premium-card flex w-full items-center gap-3.5 rounded-2xl border px-5 py-3.5 text-left font-medium transition-all duration-300 ${
                  active === i
                    ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white border-transparent shadow-md translate-x-1'
                    : 'bg-slate-50/70 text-slate-700 border-slate-200/80 hover:border-emerald-300 hover:bg-emerald-50/40'
                }`}
              >
                <span className={`p-2 rounded-xl ${active === i ? 'bg-white/20 text-white' : 'bg-white text-emerald-600 shadow-sm'}`}>
                  {item.icon}
                </span>
                <span className="text-sm font-semibold">{item.title}</span>
              </button>
              </Reveal>
            ))}
          </div>

          {/* Right: Spotlight Detail Card */}
          <div className="premium-card rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/60 via-white to-sky-50/60 p-6 shadow-lg md:p-8 lg:col-span-7">
            <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
              <Picture
                slot={s.imageSlot}
                alt={`${s.title} industrial equipment`}
                className="w-full h-64 md:h-72"
              />
            </div>
            <div className="flex items-center gap-3 text-emerald-700 mb-3">
              <span className="p-2 rounded-xl bg-emerald-100">{s.icon}</span>
              <h3 className="card-heading text-slate-900">{s.title}</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">{s.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {s.features.map((f, i) => (
                <div key={i} className="premium-card flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-xs">
                  <Check size={16} className="text-emerald-600 shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PartnerLogos() {
  const [start, setStart] = useState(0)
  const visible = 4
  const timer = useRef(null)

  useEffect(() => {
    timer.current = setInterval(() => setStart(s => (s + 1) % partners.length), 3000)
    return () => clearInterval(timer.current)
  }, [])

  const shown = [...partners, ...partners].slice(start, start + visible)

  return (
    <section className="section section--compact bg-gradient-to-b from-white to-sky-50/50">
      <div className="container">
        <Reveal className="text-center mb-10">
          <span className="eyebrow text-sky-700">Trusted network</span>
          <h2 className="text-slate-900">Our Partners</h2>
          <p className="text-slate-500">Trusted by world-class technology leaders</p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {shown.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className="partner-photo-card premium-card relative flex h-24 items-center justify-center overflow-hidden rounded-2xl border border-emerald-100/70 bg-white shadow-sm hover:border-emerald-400">
                <Picture
                  slot={p.imageSlot}
                  alt={`${p.name} industrial automation equipment`}
                  className="partner-photo"
                />
                <span className="relative z-10 rounded-full bg-[color-mix(in_srgb,var(--navy)_75%,transparent)] px-3 py-1 text-sm font-semibold text-white">
                  {p.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="section section--hero relative w-full min-h-[85vh] overflow-hidden flex items-center">
        <Picture
          slot="service-panels"
          alt="Our Services"
          className="photo--cover"
          priority
          zoom
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-emerald-950/55 to-sky-950/35 z-10" />
        <div className="container relative z-20 w-full">
          <Reveal className="max-w-2xl">
            <AccentDots />
            <span className="eyebrow eyebrow-on-dark">What we do</span>
            <h1 className="text-white">Our Services</h1>
            <p className="text-white/85 max-w-lg">
              Professional services with cutting-edge technology and unmatched expertise
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#services-list"
                className="btn-primary w-fit"
              >
                Explore Services
                <span className="arrow">
                  <ArrowRight size={18} />
                </span>
              </a>
              <Link
                to="/contact"
                className="btn-ghost btn-ghost-on-dark backdrop-blur-md"
              >
                Request Quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section section--compact bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600">
        <div className="container grid grid-cols-2 md:grid-cols-5 gap-6">
          {[
            ['500+', 'Projects Completed'],
            ['400+', 'Happy Clients'],
            ['11+', 'Years Experience'],
            ['24/7', 'Emergency Service'],
            ['100%', 'Assured Genuine Spares'],
          ].map(([v, l], i) => (
            <Reveal key={i} delay={i * 0.08} direction="scale">
              <div className="premium-card rounded-2xl border border-white/25 bg-white/10 px-4 py-6 text-center text-white">
                <div className="text-3xl font-bold">{v}</div>
                <div className="text-sm text-white/85 mt-1">{l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CoreHighlights />
      <ServiceExplorer />
      <CaseStudies />
      <MaintenanceSection />
      <PartnerLogos />
      <FaqSection />
      <CTABanner />
    </div>
  )
}

function CaseStudies() {
  const cases = [
    {
      tag: 'Sugar Mill Drives',
      title: 'Zero-Interruption Crushing Season Readiness',
      challenge: 'High-torque cane mill VFDs and legacy MCC panels risked unplanned stoppages during peak crushing.',
      solution: 'Preventive diagnostics, drive tuning, genuine OEM spare stocking, and dedicated AMC inspection schedules.',
      outcome: 'Higher uptime continuity and faster fault isolation across continuous shifts.',
    },
    {
      tag: 'Panel Retrofitting',
      title: 'Legacy Control Panel Modernization',
      challenge: 'Outdated relay logic and aging switchgear increased maintenance cost and tripped production lines.',
      solution: 'Targeted enclosure retrofit with modern PLC, HMI, and multi-brand variable frequency drives.',
      outcome: 'Extended machinery life and improved energy efficiency without full line replacement.',
    },
    {
      tag: '24/7 Lifecycle Support',
      title: 'Rapid Remote & On-Site Recovery',
      challenge: 'Process plants needed immediate expert diagnostics when electrical faults struck outside business hours.',
      solution: 'Combined online remote troubleshooting with fast-dispatch field engineers from Hosur.',
      outcome: 'Reduced mean time to recovery and predictable maintenance coverage under CMC.',
    },
  ]

  return (
    <section className="section bp-grid-bg" style={{ backgroundColor: 'var(--surface-2)' }}>
      <div className="container">
        <Reveal className="text-center mb-12">
          <AccentDots centered />
          <span className="eyebrow">Typical engagements</span>
          <h2>How We Solve Plant Challenges</h2>
          <p className="mx-auto max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            Challenge → Solution → Outcome across continuous manufacturing environments.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article
                className="premium-card h-full rounded-2xl border p-6 flex flex-col gap-3"
                style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
              >
                <span
                  className="inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                  style={{ background: 'linear-gradient(110deg, #005FAB, #00A650)', color: '#ffffff' }}
                >
                  {item.tag}
                </span>
                <h3 className="card-heading" style={{ color: 'var(--text)' }}>{item.title}</h3>
                <p className="small-copy" style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                  <strong style={{ color: '#005FAB' }}>Challenge:</strong> {item.challenge}
                </p>
                <p className="small-copy" style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                  <strong style={{ color: '#005FAB' }}>Solution:</strong> {item.solution}
                </p>
                <p className="small-copy" style={{ color: 'var(--text)', marginBottom: 0 }}>
                  <strong style={{ color: '#00A650' }}>Outcome:</strong> {item.outcome}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
