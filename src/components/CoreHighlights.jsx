import { Cpu, ShieldCheck, Wrench } from 'lucide-react'
import AccentDots from './AccentDots.jsx'
import FxCard from './FxCard.jsx'
import Reveal from '../motion/Reveal.jsx'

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

export default function CoreHighlights() {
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
