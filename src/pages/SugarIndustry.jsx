import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import AccentDots from '../components/AccentDots'
import Picture from '../components/Picture.jsx'
import Reveal from '../motion/Reveal.jsx'
import MaintenanceSection from '../components/MaintenanceSection'
import CTABanner from '../components/CTABanner'
import SugarFactoryCanvas from '../components/SugarFactoryCanvas'
import { WhyChooseElectcare } from './About'
import {
  Wrench,
  Lightbulb,
  Shield,
  ArrowRight,
  Cog,
  Flame,
  Droplets,
  PackageCheck,
  CheckCircle2,
} from 'lucide-react'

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
  {
    step: '01',
    icon: <Cog size={22} />,
    title: 'Crushing',
    desc: 'High-torque VFD & DC drive control for cane mills and shredders.',
    highlights: [
      'Heavy-duty VFD & DC Drive commissioning',
      'Cane carrier & shredder load-sharing control',
      'Fault diagnostics & emergency mill support',
      'Motor Control Center (MCC) servicing',
    ],
  },
  {
    step: '02',
    icon: <Flame size={22} />,
    title: 'Processing',
    desc: 'Precision PLC & SCADA automation for boilers and evaporators.',
    highlights: [
      'Multi-brand PLC, HMI & SCADA integration',
      'Boiler & evaporator instrumentation support',
      'Legacy control panel retrofitting & upgrades',
      'Preventive thermography & routine inspection',
    ],
  },
  {
    step: '03',
    icon: <Droplets size={22} />,
    title: 'Refining',
    desc: 'Continuous motor control and panel servicing for centrifugals.',
    highlights: [
      'Centrifugal drive tuning & regenerative braking',
      'Power quality & switchgear reliability checks',
      'Scheduled AMC & comprehensive CMC coverage',
      'On-site troubleshooting for zero downtime',
    ],
  },
  {
    step: '04',
    icon: <PackageCheck size={22} />,
    title: 'Packaging',
    desc: 'Reliable conveyor automation and genuine OEM spare support.',
    highlights: [
      'Conveyor VFD synchronization & automation',
      'Sensor, relay & contactor replacement',
      '100% genuine multi-brand OEM spares',
      '24/7 remote & online technical assistance',
    ],
  },
]

export default function SugarIndustry() {
  const [activeWhy, setActiveWhy] = useState(0)
  const [activeStage, setActiveStage] = useState(0)
  const currentStage = stages[activeStage]
  const progressPct = ((activeStage + 1) / stages.length) * 100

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
            <span className="eyebrow">Sugar solutions</span>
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
                At <strong style={{ color: '#00A650' }}>Electcare Global Private Limited</strong>, we are dedicated to powering the sugar industry with reliable electrical services, maintenance solutions, and genuine spare parts. With deep expertise in electrical systems and process automation, we ensure seamless operation across every stage of sugar production — from crushing and processing to refining and packaging. Our skilled team provides comprehensive maintenance, panel servicing, and on-site support to minimize downtime and enhance productivity.
              </p>
            </Reveal>
          </div>

          {/* Interactive 4-Stage Sugar Process Stepper */}
          <div className="rounded-3xl border p-6 md:p-8 shadow-sm bp-grid-bg" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                Interactive Process Lifecycle
              </span>
              <span className="small-copy font-semibold" style={{ color: 'var(--grey)' }}>
                Stage {currentStage.step} of 04 — {currentStage.title}
              </span>
            </div>

            {/* Progress track */}
            <div
              className="w-full h-1.5 rounded-full overflow-hidden mb-6"
              style={{ backgroundColor: 'var(--border)' }}
              aria-hidden="true"
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #005FAB, #00A650)' }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>

            {/* Stage buttons */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6" role="tablist" aria-label="Sugar production stages">
              {stages.map((st, i) => {
                const isActive = activeStage === i
                return (
                  <button
                    key={st.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(i)}
                    className="flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all"
                    style={
                      isActive
                        ? {
                            background: 'linear-gradient(110deg, #005FAB, #00A650)',
                            borderColor: 'transparent',
                            color: '#ffffff',
                            boxShadow: '0 10px 24px rgba(0, 95, 171, 0.22)',
                          }
                        : {
                            background: 'var(--surface)',
                            borderColor: 'var(--border)',
                            color: 'var(--text)',
                          }
                    }
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={
                        isActive
                          ? { background: 'rgba(255,255,255,0.2)', color: '#ffffff' }
                          : { background: 'var(--surface-2)', color: '#005FAB' }
                      }
                    >
                      {st.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-bold tracking-wider uppercase opacity-80">
                        Step {st.step}
                      </span>
                      <span className="block font-bold text-sm truncate">{st.title}</span>
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Animated detail panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.title}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.26 }}
                className="rounded-2xl border p-6 md:p-7"
                style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="max-w-md">
                    <h3 className="card-heading" style={{ color: 'var(--text)' }}>
                      {currentStage.step} · {currentStage.title} Automation
                    </h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                      {currentStage.desc}
                    </p>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                    {currentStage.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm"
                        style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
                      >
                        <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: '#00A650' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <MaintenanceSection />
      <WhyChooseElectcare items={sugarWhyItems} activeWhy={activeWhy} setActiveWhy={setActiveWhy} />
      <CTABanner />
    </div>
  )
}
