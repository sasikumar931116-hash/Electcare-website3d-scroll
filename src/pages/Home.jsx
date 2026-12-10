import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Cpu, Wrench } from 'lucide-react'
import AccentDots from '../components/AccentDots'
import Picture from '../components/Picture.jsx'
import Reveal from '../motion/Reveal.jsx'
import AboutPanel from '../components/AboutPanel'
import FxCard from '../components/FxCard'
import MaintenanceSection from '../components/MaintenanceSection'
import CTABanner from '../components/CTABanner'
import TrustSection from '../components/TrustSection.jsx'

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutPanel />
      <CoreHighlights />
      <MaintenanceSection animateCards />
      <TrustSection />
      <CTABanner animateCard />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="section section--hero section--home-hero relative w-full min-h-screen overflow-hidden bg-[var(--navy)] flex items-center">
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <Picture
          slot="home-hero"
          src="/images/home-hero-1920.webp"
          alt="Industrial electrical control panel on a factory floor"
          className="photo--cover"
          priority
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[color-mix(in_srgb,var(--navy)_80%,transparent)] via-[color-mix(in_srgb,var(--navy)_40%,transparent)] to-transparent" />
      </div>

      <div className="container relative z-10 w-full pointer-events-none">
        <Reveal className="max-w-2xl">
          <AccentDots />
          <span className="eyebrow inline-block rounded-full bg-[color-mix(in_srgb,var(--navy)_70%,transparent)] px-4 py-1.5 border border-[color-mix(in_srgb,var(--accent)_40%,transparent)] backdrop-blur-md">
            <span className="text-[var(--on-navy-primary)]">
              Control Panel Manufacturing &amp; Industrial Automation
            </span>
          </span>
          <h1 className="text-white">
            ENGINEERING INTELLIGENCE.
            <span className="brand-gradient-text mt-1 block">
              POWERING INDUSTRIAL AUTOMATION.
            </span>
          </h1>
          <p className="text-slate-300 max-w-xl">
            Delivering reliable, innovative and precision-engineered electrical control panel solutions for modern industries.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              to="/services"
              className="btn-primary relative pointer-events-auto"
            >
              <span>Explore Our Solutions</span>
              <span className="arrow">
                <ArrowRight size={18} />
              </span>
            </Link>
            <Link
              to="/contact"
              className="btn-ghost btn-ghost-on-dark pointer-events-auto backdrop-blur-md"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
          </Reveal>
      </div>
    </section>
  )
}

function CoreHighlights() {
  const cards = [
    {
      icon: <Cpu size={24} className="text-emerald-600" />,
      title: 'Multi-Brand Automation',
      desc: 'Expert servicing for VFDs, DC Drives, PLCs, HMIs, DCS, and SCADA systems across leading global OEMs.',
    },
    {
      icon: <Wrench size={24} className="text-sky-600" />,
      title: 'Retrofitting & Upgrades',
      desc: 'Modernize legacy electrical panels and machinery to boost efficiency without full replacement costs.',
    },
    {
      icon: <ShieldCheck size={24} className="text-teal-600" />,
      title: 'AMC & CMC Coverage',
      desc: 'Predictable annual and comprehensive maintenance contracts designed for zero unplanned downtime.',
    },
  ]

  return (
    <section className="section bg-white">
      <div className="container">
        <Reveal className="text-center mb-12">
          <AccentDots centered />
          <span className="eyebrow text-emerald-700">Our expertise</span>
          <h2 className="text-slate-900">
            Powering Industrial Reliability
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Precision-driven electrical engineering tailored for continuous manufacturing.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {cards.map((c, i) => (
            <FxCard key={c.title} index={i} className="h-full">
              <div className="group h-full rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/60 via-white to-sky-50/70 p-7 hover:border-emerald-400">
                <div className="micro-icon mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                  {c.icon}
                </div>
                <h3 className="card-heading text-slate-900">{c.title}</h3>
                <p className="text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            </FxCard>
          ))}
        </div>
      </div>
    </section>
  )
}
