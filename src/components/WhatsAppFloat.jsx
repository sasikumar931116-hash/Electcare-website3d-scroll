import { useLocation, Link } from 'react-router-dom'
import { MessageCircle, Phone, Send } from 'lucide-react'
import { prefetchRoute } from '../motion/routePrefetch.js'

const ROUTE_MESSAGES = {
  '/': 'Hello Electcare Global, I explored your website and would like to discuss a requirement.',
  '/sugarindustry': 'Hello Electcare Global, I would like information about your Sugar Industry electrical & automation solutions.',
  '/services': 'Hello Electcare Global, I would like a quote for your electrical services / AMC / CMC.',
  '/industries': 'Hello Electcare Global, I would like to discuss automation support for our industry.',
  '/about': 'Hello Electcare Global, I would like to connect with your engineering team.',
  '/contact': 'Hello Electcare Global, I would like to request a quote.',
}

export default function WhatsAppFloat() {
  const { pathname } = useLocation()
  const message = ROUTE_MESSAGES[pathname] ?? ROUTE_MESSAGES['/']
  const href = `https://wa.me/918870719804?text=${encodeURIComponent(message)}`

  return (
    <>
      {/* Desktop floating WhatsApp CTA */}
      <a
        className="wa text-white"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
          <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.5-1.5l-.4-.2-4 1 1.1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7c0 1.6 1.2 3.2 1.3 3.4s2.3 3.5 5.6 4.9c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.4z" />
        </svg>
      </a>

      {/* Mobile sticky quick-action bar */}
      <nav className="mobile-action-bar" aria-label="Quick contact actions">
        <a href="tel:+918870719804">
          <Phone size={18} aria-hidden="true" />
          <span>Call</span>
        </a>
        <a href={href} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/contact"
          className="mobile-action-bar__quote"
          onFocus={() => prefetchRoute('/contact')}
        >
          <Send size={17} aria-hidden="true" />
          <span>Quote</span>
        </Link>
      </nav>
    </>
  )
}
