import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import BrandLogo from './BrandLogo'
import './welcome-intro.css'
import { DUR, EASE } from '../motion/motion.js'

export default function WelcomeIntro({ onEnter }) {
  const reduceMotion = useReducedMotion()
  const still = reduceMotion ?? false

  return (
    <motion.div
      className="welcome-screen"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      initial={still ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: still ? 0 : DUR.fast, ease: EASE }}
    >
      <div className="welcome-grid" aria-hidden="true" />
      <motion.div
        className="welcome-glow welcome-glow--blue"
        aria-hidden="true"
        initial={still ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: still ? 0 : DUR.slow, ease: EASE }}
      />
      <motion.div
        className="welcome-glow welcome-glow--green"
        aria-hidden="true"
        initial={still ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: still ? 0 : DUR.slow, delay: still ? 0 : DUR.fast / 2, ease: EASE }}
      />

      <motion.div
        className="welcome-card"
        initial={still ? false : { opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: still ? 0 : DUR.base, ease: EASE }}
      >
        <div className="welcome-emblem" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="brand-lockup brand-lockup--welcome">
          <BrandLogo />
        </div>
        <p className="welcome-eyebrow eyebrow">INDUSTRIAL SOLUTIONS, ENGINEERED WITH CARE</p>
        <h1 id="welcome-title">Welcome to Electcare</h1>
        <button type="button" className="welcome-enter btn-primary" onClick={onEnter} autoFocus>
          <span>Enter the website</span>
          <span className="arrow">
            <ArrowRight size={19} aria-hidden="true" />
          </span>
        </button>
        <p className="welcome-note">Your trusted partner in industrial electrical solutions</p>
      </motion.div>

      <div className="welcome-orbit welcome-orbit--one" aria-hidden="true" />
      <div className="welcome-orbit welcome-orbit--two" aria-hidden="true" />
    </motion.div>
  )
}
