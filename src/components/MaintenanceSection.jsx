import { Wrench, Box, Truck, Zap } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import FxCard from './FxCard'
import AccentDots from './AccentDots'

const features = [
  {
    icon: <Wrench size={26} className="text-emerald-600" />,
    title: 'Preventive Maintenance',
    desc: 'Regular system checks and predictive servicing to prevent failures and extend lifespan.',
  },
  {
    icon: <Box size={26} className="text-sky-600" />,
    title: 'Technical Support & Training',
    desc: 'Expert assistance and training to empower your team.',
  },
  {
    icon: <Truck size={26} className="text-teal-600" />,
    title: 'Genuine Spare Parts Supply',
    desc: 'Authentic, high-quality components ensuring durability and performance.',
  },
  {
    icon: <Zap size={26} className="text-sky-600" />,
    title: 'On-Site Service & Troubleshooting',
    desc: 'Fast diagnostics and corrective actions to reduce downtime.',
  },
]

export default function MaintenanceSection({ animateCards = false }) {
  return (
    <section className="section bg-gradient-to-b from-emerald-50/40 via-sky-50/40 to-white">
      <div className="container">
        <Reveal className="text-center mb-12">
          <AccentDots centered />
          <span className="eyebrow text-emerald-700">Lifecycle support</span>
          <h2 className="text-slate-900">
            Comprehensive Maintenance and Lifecycle Support
          </h2>
          <p className="text-slate-500 italic">We go beyond repairs — we ensure lasting performance.</p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const CardWrapper = animateCards ? FxCard : Reveal
            const wrapperProps = animateCards ? { index: i, className: 'h-full' } : { delay: i * 0.08 }

            return (
              <CardWrapper key={f.title} {...wrapperProps}>
                <div className={`${animateCards ? '' : 'premium-card '}group h-full rounded-2xl border border-emerald-100/80 bg-white p-6 shadow-sm hover:border-emerald-400`}>
                  <div className="micro-icon mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-sky-50">
                    {f.icon}
                  </div>
                  <h3 className="card-heading text-slate-900">{f.title}</h3>
                  <p className="small-copy text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              </CardWrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}
