import { useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import AccentDots from './AccentDots.jsx'
import Reveal from '../motion/Reveal.jsx'
import './faq.css'

const FAQS = [
  {
    q: 'Which automation and electrical brands do you service?',
    a: 'We service and supply genuine spares for multi-brand industrial equipment including Inovance, ABB, Siemens, Danfoss, Omron, Weintek, Schneider, Eaton, Mitsubishi, and Polycab.',
  },
  {
    q: 'What is the difference between AMC and CMC contracts?',
    a: 'AMC (Annual Maintenance Charges) provides scheduled inspections, preventive checks, and priority support at a predictable yearly cost. CMC (Comprehensive Maintenance Contract) extends that coverage to include corrective repairs and required part replacements under one agreement.',
  },
  {
    q: 'Do you support continuous sugar manufacturing plants?',
    a: 'Yes. We provide dedicated electrical and automation support across crushing, processing, refining, and packaging — covering VFD & DC drives, PLC/SCADA systems, motor control panels, and genuine OEM spares.',
  },
  {
    q: 'How fast can I get emergency or remote technical support?',
    a: 'We offer 24/7 emergency and remote online troubleshooting to diagnose faults rapidly and minimize plant downtime, plus on-site dispatch from our Hosur, Tamil Nadu facility.',
  },
  {
    q: 'Can you retrofit legacy electrical control panels without full replacement?',
    a: 'Yes. Our retrofitting solutions upgrade outdated switchgear, drives, and automation controls inside existing enclosures to extend equipment life, improve energy efficiency, and reduce capital cost.',
  },
]

export default function FaqSection() {
  useEffect(() => {
    const id = 'electcare-faq-schema'
    let script = document.getElementById(id)
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    }

    if (!script) {
      script = document.createElement('script')
      script.id = id
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(schema)

    return () => {
      document.getElementById(id)?.remove()
    }
  }, [])

  return (
    <section className="section bp-grid-bg faq-section">
      <div className="container max-w-4xl">
        <Reveal className="text-center mb-10">
          <AccentDots centered />
          <span className="eyebrow">Common questions</span>
          <h2>Frequently Asked Questions</h2>
          <p className="mx-auto" style={{ color: 'var(--text-muted)' }}>
            Quick answers on our maintenance contracts, OEM brands, and plant support.
          </p>
        </Reveal>

        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-item__q">
                <span>{item.q}</span>
                <ChevronDown size={18} className="faq-item__icon" aria-hidden="true" />
              </summary>
              <p className="faq-item__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
