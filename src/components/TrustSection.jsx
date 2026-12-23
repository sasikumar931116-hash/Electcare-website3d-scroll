import { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import Reveal from '../motion/Reveal.jsx'
import { DUR, EASE } from '../motion/motion.js'
import { IS_SAMPLE, clients, stats, testimonials, certs } from '../data/trust.sample.js'
import useLowPower from '../hooks/useLowPower.js'
import './trust.css'

function Sample() {
  return IS_SAMPLE ? <span className="sample-badge">SAMPLE</span> : null
}

function Stat({ value, suffix, label, real }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const rounded = useTransform(count, current => Math.round(current))

  useEffect(() => {
    if (!inView) return undefined

    if (reduceMotion) {
      count.set(value)
      return undefined
    }

    const controls = animate(count, value, { duration: DUR.slow, ease: EASE })
    return () => controls.stop()
  }, [count, inView, reduceMotion, value])

  return (
    <div ref={ref} className="trust-stat card">
      <b className="trust-stat__value">
        <motion.span>{rounded}</motion.span>{suffix}
      </b>
      <span className="trust-stat__label">{label}</span>
      {!real && <Sample />}
    </div>
  )
}

export default function TrustSection() {
  const lowPower = useLowPower()
  const marqueeClients = lowPower ? clients : [...clients, ...clients]

  return (
    <section className="section trust-section">
      <div className="container">
        <Reveal className="trust-section__heading">
          <span className="eyebrow">Trusted by industry</span>
          <h2>Built on reliability</h2>
        </Reveal>

        <div className={`trust-marquee${lowPower ? ' trust-marquee--static' : ''}`} aria-label="Industries served">
          <Sample />
          <div className="trust-marquee__track">
            {marqueeClients.map((client, index) => (
              <span
                key={`${client}-${index}`}
                className="trust-logo-chip"
                aria-hidden={!lowPower && index >= clients.length}
              >
                {client}
              </span>
            ))}
          </div>
        </div>

        <div className="trust-stats">
          {stats.map(stat => <Stat key={stat.label} {...stat} />)}
        </div>

        {testimonials.length > 0 && (
          <div className="trust-testimonials">
            {testimonials.map((testimonial, index) => (
              <Reveal
                key={testimonial.role}
                delay={index * 0.08}
                className="card trust-testimonial"
              >
                <Sample />
                <p>“{testimonial.text}”</p>
                <div className="trust-testimonial__author">
                  <i aria-hidden="true">
                    {testimonial.name.split(' ').map(part => part[0]).join('')}
                  </i>
                  <div>
                    <b>{testimonial.name}</b>
                    <small>{testimonial.role}</small>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <div className="trust-certifications">
          <Sample />
          <div className="trust-certifications__list">
            {certs.map(cert => (
              <span key={cert} className="trust-oem-tile">
                <i className="trust-oem-mono" aria-hidden="true">
                  {cert.slice(0, 2).toUpperCase()}
                </i>
                {cert}
              </span>
            ))}
          </div>
          <div className="trust-profile">
            <Sample />
            <a className="btn-primary trust-profile__button" href="/company-profile.pdf" download>
              Download company profile
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
