import { Mail, Phone } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import FxCard from './FxCard'

export default function CTABanner({ animateCard = false }) {
  const banner = (
    <div
      className={`${animateCard ? '' : 'premium-card '}container relative mx-auto max-w-5xl overflow-hidden rounded-3xl px-6 py-14 text-center text-white shadow-xl`}
      style={{ background: 'linear-gradient(110deg, #005FAB, #00A650)' }}
    >
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-sky-300/20 rounded-full blur-2xl pointer-events-none" />
      <span className="eyebrow eyebrow-on-dark relative z-10">Talk to our team</span>
      <h3 className="relative z-10 text-white">Ready to Get Started?</h3>
      <p className="relative z-10 mb-8 text-white/85">Contact us today for a free consultation and quote</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
        <a
          href="tel:+918870719804"
          className="btn-ghost btn-ghost-on-dark"
        >
          <Phone size={18} />
          +91 8870719804
        </a>
        <a
          href="mailto:venugopal@svgelectric.com"
          className="btn-primary"
        >
          <Mail size={18} />
          Get Free Quote
        </a>
      </div>
    </div>
  )

  return (
    <section className="section section--compact">
      {animateCard
        ? <FxCard className="w-full">{banner}</FxCard>
        : <Reveal>{banner}</Reveal>}
    </section>
  )
}
