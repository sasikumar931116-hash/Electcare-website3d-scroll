import { useState } from 'react'
import { Link } from 'react-router-dom'
import AccentDots from '../components/AccentDots'
import Picture from '../components/Picture.jsx'
import Reveal from '../motion/Reveal.jsx'
import MaintenanceSection from '../components/MaintenanceSection'
import CTABanner from '../components/CTABanner'
import SugarFactoryCanvas from '../components/SugarFactoryCanvas'
import { WhyChooseElectcare } from './About'
import { Wrench, Lightbulb, Shield, ArrowRight, Cog, Flame, Droplets, PackageCheck } from 'lucide-react'

const sugarWhyItems = [
  {
    icon: <Wrench size={22} />,
    title: 'End-to-End Expertise',
    desc: 'Comprehensive electrical servicing — from installation and commissioning to preventive maintenance and repair — designed specifically for sugar manufacturing operations.',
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

const stages = [
  { icon: <Cog size={22} />, title: 'Crushing', desc: 'High-torque VFD & DC drive control for cane mills and shredders.' },
  { icon: <Flame size={22} />, title: 'Processing', desc: 'Precision PLC & SCADA automation for boilers and evaporators.' },
  { icon: <Droplets size={22} />, title: 'Refining', desc: 'Continuous motor control and panel servicing for centrifugals.' },
  { icon: <PackageCheck size={22} />, title: 'Packaging', desc: 'Reliable conveyor automation and genuine OEM spare support.' },
]

export default function SugarIndustry() {
  const [activeWhy, setActiveWhy] = useState(0)

  return (
    <div>
      {/* Hero */}
      <section className="section section--hero relative w-full min-h-[85vh] overflow-hidden flex items-center">
        <SugarFactoryCanvas />
        <div className="container relative z-20 w-full">
          <Reveal className="max-w-2xl">
            <AccentDots />
            <span className="eyebrow eyebrow-on-dark">Industry solutions</span>
            <h1 className="text-white">Sugar Industry</h1>
            <p className="text-white/85 max-w-xl">
              Powering sugar manufacturing with reliable electrical services, maintenance solutions, and genuine spare parts.
            </p>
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

      {/* Empowering Section */}
      <section className="section bg-white">
        <div className="container">
          <Reveal className="text-center mb-12">
            <AccentDots centered />
            <span className="eyebrow text-emerald-700">Sugar solutions</span>
            <h2 className="text-slate-900">Empowering the Sugar Industry</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <Reveal direction="right">
              <Picture
                slot="sugar-overview"
                alt="Sugar mill processing conveyor machinery"
                className="w-full h-80 shadow-xl"
              />
            </Reveal>
            <Reveal direction="left" delay={0.12}>
              <p className="text-slate-600 leading-relaxed text-justify">
                At <strong className="text-emerald-700">Electcare Private Limited</strong>, we are dedicated to powering the sugar industry with reliable electrical services, maintenance solutions, and genuine spare parts. With deep expertise in electrical systems and process automation, we ensure seamless operation across every stage of sugar production — from crushing and processing to refining and packaging. Our skilled team provides comprehensive maintenance, panel servicing, and on-site support to minimize downtime and enhance productivity.
              </p>
            </Reveal>
          </div>

          {/* 4-Stage Sugar Process Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stages.map((st, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="premium-card h-full rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/70 p-6 hover:border-emerald-400">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white flex items-center justify-center mb-4 shadow-sm">
                    {st.icon}
                  </div>
                  <h3 className="card-heading text-slate-900">{st.title}</h3>
                  <p className="small-copy text-slate-600 leading-relaxed">{st.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MaintenanceSection />
      <WhyChooseElectcare items={sugarWhyItems} activeWhy={activeWhy} setActiveWhy={setActiveWhy} />
      <CTABanner />
    </div>
  )
}
