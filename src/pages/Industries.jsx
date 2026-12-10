import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import AccentDots from '../components/AccentDots'
import Picture from '../components/Picture.jsx'
import Reveal from '../motion/Reveal.jsx'
import MaintenanceSection from '../components/MaintenanceSection'
import CTABanner from '../components/CTABanner'
import {
  Building2,
  Factory,
  CupSoda,
  FlaskConical,
  Hammer,
  FileText,
  Droplets,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

const industries = [
  {
    title: 'Cement',
    icon: <Building2 size={18} />,
    imageSlot: 'industry-cement',
    desc: 'The cement industry is vital in infrastructure, providing the foundation for modern construction. It plays a crucial role in shaping cities, building homes, roads, bridges, and industrial structures that drive economic growth.',
  },
  {
    title: 'Sugar',
    icon: <Factory size={18} />,
    imageSlot: 'industry-sugar',
    desc: 'Sugar industries process raw materials into refined sugar for beverages and food products, requiring continuous, reliable electrical and automation systems.',
  },
  {
    title: 'Beverages',
    icon: <CupSoda size={18} />,
    imageSlot: 'industry-beverages',
    desc: 'The beverage industry produces and distributes drinks worldwide, from soft drinks to energy beverages, relying on precision high-speed automation.',
  },
  {
    title: 'Chemicals',
    icon: <FlaskConical size={18} />,
    imageSlot: 'industry-chemicals',
    desc: 'The chemical industry drives innovation across pharmaceuticals, agriculture, and manufacturing with strict safety and process control requirements.',
  },
  {
    title: 'Steel',
    icon: <Hammer size={18} />,
    imageSlot: 'industry-steel',
    desc: 'The steel industry supports infrastructure, machinery, and technology manufacturing with heavy-duty power distribution and drive systems.',
  },
  {
    title: 'Paper',
    icon: <FileText size={18} />,
    imageSlot: 'industry-paper',
    desc: 'The paper industry transforms raw materials into essential products for communication, packaging, and hygiene.',
  },
  {
    title: 'Water',
    icon: <Droplets size={18} />,
    imageSlot: 'industry-water',
    desc: 'Water Treatment Plants ensure safe, clean water for industrial and domestic applications through automated pumping and SCADA monitoring.',
  },
]

const features = ["VFD's & DC Drives", 'PLC & HMI', 'Programming', 'Commissioning', 'Re-Commissioning', 'General Electric Systems']

const clients = [
  { slot: 'client-1', alt: 'Cement manufacturing facility' },
  { slot: 'client-2', alt: 'Chemical plant production equipment' },
  { slot: 'client-3', alt: 'Power generation turbines' },
  { slot: 'client-4', alt: 'Beverage production line' },
  { slot: 'client-5', alt: 'Sugar processing machinery' },
  { slot: 'client-6', alt: 'Steel production facility' },
  { slot: 'client-7', alt: 'Paper mill machinery' },
  { slot: 'client-8', alt: 'Water treatment equipment' },
  { slot: 'industry-manufacturing', alt: 'Industrial manufacturing facility' },
]

function IndustriesSelector() {
  const [current, setCurrent] = useState(0)
  const ind = industries[current]

  return (
    <section className="section bg-white">
      <div className="container">
        <Reveal className="text-center mb-10">
          <AccentDots centered />
          <span className="eyebrow text-emerald-700">Our expertise</span>
          <h2 className="text-slate-900">INDUSTRIES WE SERVE</h2>
        </Reveal>

        {/* Pill Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {industries.map((item, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`premium-card inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                current === i
                  ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white border-transparent shadow-md'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40'
              }`}
            >
              {item.icon}
              {item.title}
            </button>
          ))}
        </div>

        {/* Showcase Panel */}
        <div className="premium-card grid grid-cols-1 items-center gap-10 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50 p-6 shadow-lg md:grid-cols-2 md:p-10">
          <Picture
            slot={ind.imageSlot}
            alt={ind.title}
            className="w-full h-72 md:h-80 shadow-md"
          />
          <div>
            <div className="industry-badge eyebrow inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold uppercase tracking-wide">
              {ind.icon}
              {ind.title} Sector
            </div>
            <h3 className="card-heading text-slate-900">{ind.title} Industry</h3>
            <p className="text-slate-600 leading-relaxed">{ind.desc}</p>
            <ul className="grid grid-cols-2 gap-3">
              {features.map((f, i) => (
                <li key={i} className="premium-card flex items-center gap-2 rounded-xl border border-emerald-100 bg-white px-3.5 py-2 text-sm text-slate-700">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function ClientLogos() {
  const [start, setStart] = useState(0)
  const timer = useRef(null)

  useEffect(() => {
    timer.current = setInterval(() => setStart(s => (s + 1) % clients.length), 3000)
    return () => clearInterval(timer.current)
  }, [])

  const shown = [...clients, ...clients].slice(start, start + 4)

  return (
    <section className="section section--compact bg-gradient-to-b from-white to-emerald-50/40">
      <div className="container">
        <Reveal className="text-center mb-10">
          <span className="eyebrow text-emerald-700">Trusted worldwide</span>
          <h2 className="text-slate-900">Our Clients</h2>
          <p className="text-slate-500">Trusted by leading industries worldwide</p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {shown.map((src, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="premium-card relative h-24 overflow-hidden rounded-2xl border border-emerald-100/70 bg-white shadow-sm hover:border-emerald-400">
                <Picture
                  slot={src.slot}
                  alt={src.alt}
                  className="h-full w-full"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Industries() {
  return (
    <div>
      {/* Hero */}
      <section className="section section--hero relative w-full min-h-[85vh] overflow-hidden flex items-center">
        <Picture
          slot="industry-power"
          alt="Industrial power substation"
          className="photo--cover"
          priority
          zoom
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-emerald-950/55 to-sky-950/35 z-10" />
        <div className="container relative z-20 w-full">
          <Reveal className="max-w-2xl">
            <AccentDots />
            <span className="eyebrow eyebrow-on-dark">Industries we serve</span>
            <h1 className="text-white">Our Industries</h1>
            <p className="text-white/85 max-w-lg">Reliable solutions for industries worldwide.</p>
            <Link
              to="/services"
              className="btn-primary w-fit"
            >
              Know More
              <span className="arrow">
                <ArrowRight size={18} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <IndustriesSelector />
      <MaintenanceSection />
      <ClientLogos />
      <CTABanner />
    </div>
  )
}
