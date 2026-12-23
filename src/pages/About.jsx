import { useState } from 'react'
import { Link } from 'react-router-dom'
import AccentDots from '../components/AccentDots'
import Picture from '../components/Picture.jsx'
import Reveal from '../motion/Reveal.jsx'
import AboutPanel from '../components/AboutPanel'
import MaintenanceSection from '../components/MaintenanceSection'
import TrustSection from '../components/TrustSection.jsx'
import CTABanner from '../components/CTABanner'
import {
  Wrench,
  Lightbulb,
  Shield,
  ArrowRight,
  Award,
  CheckCircle2,
  Users,
  HeartHandshake,
  Scale,
  Target,
  Compass,
} from 'lucide-react'

const timeline = [
  { year: '2017', title: 'Humble Beginnings with a Clear Vision', desc: 'Founded in 2017, delivering reliable electrical services with precision and quality commitment.' },
  { year: '2018', title: 'From Vision to Reality', desc: 'Registered April 25, 2018, delivering trusted electrical control solutions.' },
  { year: '2019', title: 'Launched Trading Operations', desc: 'SVG Electric launched trading, delivering reliable, customer-focused electrical solutions.' },
  { year: '2020', title: 'Manufacturing Operations Launch', desc: 'Launched panel manufacturing, delivering end-to-end power solutions precisely.' },
  { year: '2021', title: 'Steady Growth, Purposeful Evolution', desc: 'Between 2021-2023, SVG Electric progressed with purpose and perseverance.' },
  { year: '2023', title: 'Laying the Foundation for the Future', desc: 'Acquired 1.62 acres in SIPCOT, advancing future expansion.' },
  { year: '2024', title: 'Expanding Toward New Possibilities', desc: 'SVG Electric rebranded as ElectCare Solutions, driving innovation, growth, and excellence.' },
  { year: '2025', title: 'New Chapter Begins', desc: 'ElectCare Solutions became Private Limited, powering progress with precision.' },
]

const aboutWhyItems = [
  {
    icon: <Wrench size={22} />,
    title: 'End-to-End Expertise',
    desc: 'Comprehensive electrical servicing — from installation and commissioning to preventive maintenance and repair — designed for demanding industrial operations.',
  },
  {
    icon: <Lightbulb size={22} />,
    title: 'Customer-Focused Approach',
    desc: "Fast response times, transparent communication, and tailored solutions built around your plant's specific operational needs.",
  },
  {
    icon: <Shield size={22} />,
    title: 'Commitment to Quality and Reliability',
    desc: 'Every service, part, and solution we provide reflects our dedication to maintaining your production continuity and energy efficiency.',
  },
]

const valueCards = [
  {
    title: 'Quality',
    icon: <Award size={20} />,
    imageSlot: 'gallery-1',
  },
  {
    title: 'Commitment & Responsibility',
    icon: <CheckCircle2 size={20} />,
    imageSlot: 'gallery-2',
  },
  {
    title: 'Team Work',
    icon: <Users size={20} />,
    imageSlot: 'gallery-3',
  },
  {
    title: 'Customer Focus',
    icon: <HeartHandshake size={20} />,
    imageSlot: 'gallery-4',
  },
  {
    title: 'Ethics',
    icon: <Scale size={20} />,
    imageSlot: 'gallery-5',
  },
]

export default function About() {
  const [activeWhy, setActiveWhy] = useState(0)

  return (
    <div>
      {/* Hero */}
      <section className="section section--hero relative w-full min-h-[85vh] overflow-hidden flex items-center">
        <Picture
          slot="about"
          alt="About Electcare Solutions"
          className="photo--cover"
          priority
          zoom
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-emerald-950/60 to-sky-950/40 z-10" />
        <div className="container relative z-20 w-full">
          <Reveal className="max-w-2xl">
            <AccentDots />
            <span className="eyebrow eyebrow-on-dark">Who we are</span>
            <h1 className="text-white">About Us</h1>
            <p className="text-white/85 max-w-lg">Smart Solutions for a Brighter Future</p>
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

      {/* About Overview */}
      <section className="section bg-white">
        <div className="container grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <Reveal direction="right" className="md:col-span-6">
            <AccentDots />
            <span className="eyebrow text-emerald-700">About Electcare</span>
            <h2 className="text-slate-900">
              Part of the SVG Group
            </h2>
            <p className="text-slate-600 leading-relaxed text-justify">
              Electcare Solutions, a proud part of the SVG Group, welcomes you. As an elite service provider, we dedicate ourselves to offering professional solutions for industrial automation and electrical panel services across a wide range of industry sectors. We specialize in maintenance and support for multi-brand General Electrical Systems, VFDs, DC Drives, PLCs, HMIs, DCS, SCADA, and Retrofitting solutions. Electcare Solutions has earned a reputation for providing reliable support and innovative approaches dedicated to optimizing your operations&apos; dependability and efficiency.
            </p>
          </Reveal>
          <Reveal direction="left" delay={0.12} className="md:col-span-6">
            <Picture
              slot="gallery-6"
              alt="Industrial Automation Engineering"
              className="w-full h-80 shadow-xl"
            />
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <AboutPanel />
      <section className="section bg-gradient-to-b from-emerald-50/50 via-sky-50/40 to-white">
        <div className="container">
          <Reveal className="text-center mb-12">
            <AccentDots centered />
            <span className="eyebrow text-emerald-700">What guides us</span>
            <h2 className="text-slate-900">Our Core Values</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Guided by engineering precision, integrity, and customer-first service across every industrial project.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {valueCards.map((v, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="premium-card group relative h-56 overflow-hidden rounded-3xl shadow-sm">
                  <Picture
                    slot={v.imageSlot}
                    alt={v.title}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 flex items-center justify-center mb-3 shadow">
                      {v.icon}
                    </div>
                    <h3 className="card-heading">{v.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="premium-card flex h-56 flex-col justify-between rounded-3xl bg-gradient-to-br from-emerald-600 to-sky-600 p-7 text-white shadow-md">
                <div>
                  <h3 className="card-heading">Electcare</h3>
                  <p className="small-copy text-white/85 mt-1">Quality and Service in one hand.</p>
                </div>
                <div>
                  <p className="small-copy text-[var(--on-dark)] uppercase tracking-wide">Client Satisfaction</p>
                  <p className="metric-value">98%</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal direction="right">
            <div className="premium-card h-full rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white p-8 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <Target size={24} />
              </div>
              <span className="eyebrow text-emerald-700">Our purpose</span>
              <h2 className="card-heading text-slate-900">Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                Our Mission at Electcare Solutions is to deliver exceptional electrical services that enhance operational efficiency, safety, and reliability for our clients. We are committed to providing innovative solutions, expert troubleshooting, and timely maintenance across industries, ensuring that every system we service operates at peak performance.
              </p>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.12}>
            <div className="premium-card h-full rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50/80 to-white p-8 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-5">
                <Compass size={24} />
              </div>
              <span className="eyebrow text-sky-700">Our direction</span>
              <h2 className="card-heading text-slate-900">Vision</h2>
              <p className="text-slate-600 leading-relaxed">
                Our vision at Electcare Solutions is to become a global leader in providing exceptional electrical services, industrial automation support, and reliable maintenance solutions. We aim to set industry standards through innovation, tailored service offerings, and a commitment to enhancing efficiency, reliability, and sustainability.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Evolution Grid */}
      <section className="section bg-gradient-to-b from-sky-50/40 to-emerald-50/40">
        <div className="container">
          <Reveal className="text-center mb-12">
            <AccentDots centered />
            <span className="eyebrow text-emerald-700">Our journey</span>
            <h2 className="text-slate-900">Our Evolution</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {timeline.map((item, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="premium-card h-full rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm hover:border-emerald-400">
                  <div className="font-bold text-xl bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">
                    {item.year}
                  </div>
                  <h3 className="card-heading text-slate-900 mt-1.5">{item.title}</h3>
                  <p className="small-copy text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseElectcare items={aboutWhyItems} activeWhy={activeWhy} setActiveWhy={setActiveWhy} />
      <TrustSection />
      <MaintenanceSection />
      <CTABanner />
    </div>
  )
}

export function WhyChooseElectcare({ items = aboutWhyItems, activeWhy, setActiveWhy }) {
  return (
    <section className="section bg-white">
      <div className="container max-w-5xl">
        <Reveal className="text-center mb-10">
          <AccentDots centered />
          <span className="eyebrow text-emerald-700">The Electcare difference</span>
          <h2 className="text-slate-900">Why Choose Electcare?</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-4">
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveWhy(i)}
                className={`premium-card flex items-center gap-3 rounded-full border px-6 py-4 text-left font-semibold transition-all duration-300 ${
                  activeWhy === i
                    ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white border-transparent shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                }`}
              >
                {item.icon}
                {item.title}
              </button>
            ))}
          </div>
          <div className="premium-card flex min-h-[190px] flex-col justify-center rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/70 p-8 shadow-sm">
            <div className="text-emerald-600 mb-3">{items[activeWhy].icon}</div>
            <h3 className="card-heading text-slate-900">{items[activeWhy].title}</h3>
            <p className="text-slate-600 leading-relaxed">{items[activeWhy].desc}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
