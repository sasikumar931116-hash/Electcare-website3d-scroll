import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { DUR, EASE } from '../motion/motion.js'
import { prefetchRoute } from '../motion/routePrefetch.js'
import BrandLogo from './BrandLogo.jsx'
import './header.css'

const LINKS = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Our Services'],
  ['/industries', 'Industries We Serve'],
  ['/sugarindustry', 'Sugar Industry'],
  ['/contact', 'Contact Us'],
]

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem('electcare-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const { pathname } = useLocation()
  const [menuPath, setMenuPath] = useState(null)
  const open = menuPath === pathname
  const reduceMotion = useReducedMotion()
  const mobileMenuRef = useRef(null)
  const burgerRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('electcare-theme', theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#041d35' : '#005FAB')
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    mobileMenuRef.current?.querySelector('a[href]')?.focus()

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setMenuPath(null)
        burgerRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const trapMenuFocus = event => {
    if (!open || event.key !== 'Tab') return

    const focusable = Array.from(mobileMenuRef.current?.querySelectorAll('a[href]') ?? [])
    if (!focusable.length) return

    const activeIndex = focusable.indexOf(document.activeElement)
    if (activeIndex === -1) {
      event.preventDefault()
      focusable[0].focus()
      return
    }

    const lastIndex = focusable.length - 1
    if (event.shiftKey && activeIndex === 0) {
      event.preventDefault()
      focusable[lastIndex].focus()
    } else if (!event.shiftKey && activeIndex === lastIndex) {
      event.preventDefault()
      focusable[0].focus()
    }
  }

  const closeMenu = () => setMenuPath(null)
  const toggleMenu = () => setMenuPath(current => current === pathname ? null : pathname)
  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')
  const solid = scrolled || pathname !== '/'

  return (
    <header
      className={`hdr${solid || open ? ' hdr--solid' : ''}`}
      onKeyDown={trapMenuFocus}
    >
      <div className="hdr__in">
        <Link
          to="/"
          className="brand-lockup brand-lockup--header hdr__logo"
          aria-label="Electcare Global Private Limited home"
          onClick={closeMenu}
          onMouseEnter={() => prefetchRoute('/')}
          onFocus={() => prefetchRoute('/')}
        >
          <BrandLogo />
        </Link>

        <nav className="hdr__nav" aria-label="Main navigation">
          {LINKS.map(([to, label]) => {
            const active = pathname === to
            return (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className="text-white"
                onMouseEnter={() => prefetchRoute(to)}
                onFocus={() => prefetchRoute(to)}
              >
                <span>{label}</span>
                {active && (
                  <motion.span
                    layoutId="hdr-active-indicator"
                    className="hdr__active-line"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </NavLink>
            )
          })}
        </nav>

        <button
          type="button"
          className="hdr__theme-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
        </button>

        <Link
          to="/contact"
          className="hdr__cta btn-primary text-white"
          onMouseEnter={() => prefetchRoute('/contact')}
          onFocus={() => prefetchRoute('/contact')}
        >
          <span>Request a Quote</span>
        </Link>

        <button
          ref={burgerRef}
          type="button"
          className="hdr__burger"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={toggleMenu}
        >
          <i />
          <i />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            ref={mobileMenuRef}
            id="mobile-navigation"
            className="hdr__mobile"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : DUR.base, ease: EASE }}
          >
            {LINKS.map(([to, label], index) => (
              <motion.div
                key={to}
                initial={reduceMotion ? false : { opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : DUR.fast,
                  delay: reduceMotion ? 0 : (index * DUR.fast) / LINKS.length,
                  ease: EASE,
                }}
              >
                <NavLink
                  to={to}
                  end={to === '/'}
                  className="text-white"
                  onClick={closeMenu}
                  onFocus={() => prefetchRoute(to)}
                >
                  {label}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
