import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { prefetchRoute } from '../motion/routePrefetch.js'
import BrandLogo from './BrandLogo'

const LINKS = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Our Services'],
  ['/industries', 'Industries We Serve'],
  ['/sugarindustry', 'Sugar Industry'],
  ['/contact', 'Contact Us'],
]

export default function Footer() {
  return (
    <footer className="bg-navy text-[var(--on-dark)]">
      <div className="container grid grid-cols-1 gap-10 py-12 md:grid-cols-3">
        <div>
          <Link to="/" aria-label="Electcare Global Private Limited home" className="brand-lockup brand-lockup--footer">
            <BrandLogo />
          </Link>
          <p className="mt-4 max-w-sm leading-relaxed text-[var(--on-dark-muted)]">
            Electrical services, trading, and spare supply solutions for industries across India.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="card-heading text-white">Quick links</h2>
          <ul className="grid gap-2">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <Link
                  to={to}
                  end={to === '/'}
                  onMouseEnter={() => prefetchRoute(to)}
                  onFocus={() => prefetchRoute(to)}
                  className="text-[var(--on-dark-muted)] transition-colors hover:text-[var(--on-dark-accent)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="card-heading text-white">Contact</h2>
          <address className="grid gap-3 not-italic text-[var(--on-dark-muted)]">
            <span className="flex items-start gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--on-dark-accent)]" />
              <span>
                Plot No.136, 7th Cross, Behind Brooke Bond, Kamaraj Nagar,
                Chinnaelasagiri, Sipcot, Hosur, Krishnagiri (Dt) - 635126,
                Tamil Nadu, India
              </span>
            </span>
            <a
              href="tel:+918870719804"
              className="flex items-center gap-2 text-[var(--on-dark-muted)] transition-colors hover:text-white"
            >
              <Phone size={18} className="shrink-0 text-[var(--on-dark-accent)]" />
              +91 8870719804
            </a>
            <a
              href="mailto:venugopal@svgelectric.com"
              className="flex items-center gap-2 text-[var(--on-dark-muted)] transition-colors hover:text-white"
            >
              <Mail size={18} className="shrink-0 text-[var(--on-dark-accent)]" />
              venugopal@svgelectric.com
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container flex flex-col gap-2 py-4 text-sm text-[var(--on-dark-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Electcare Global Private Limited. All rights reserved.</p>
          <p>CIN: U27331TN2024PLC173781</p>
        </div>
      </div>
    </footer>
  )
}
