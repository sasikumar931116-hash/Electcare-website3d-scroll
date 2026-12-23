import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Phone, Power, Wrench } from 'lucide-react'
import './not-found.css'

export default function NotFound() {
  const [powerOn, setPowerOn] = useState(false)

  return (
    <section className={`nf-section${powerOn ? ' nf-section--on' : ''}`}>
      <div className="nf-grid-bg" aria-hidden="true" />
      <div className="container nf-wrap">
        <div className="nf-panel">
          <div className="nf-panel__bar" aria-hidden="true">
            <span className="nf-led" />
            <span className="nf-panel__tag">
              {powerOn ? 'CIRCUIT ONLINE · READY TO ROUTE' : 'FAULT: ROUTE_NOT_FOUND · PANEL MAIN'}
            </span>
          </div>

          <div className="nf-body">
            {/* Interactive MCB / Circuit Breaker Switch */}
            <div className="nf-breaker-col">
              <button
                type="button"
                className={`nf-breaker${powerOn ? ' nf-breaker--on' : ''}`}
                onClick={() => setPowerOn((v) => !v)}
                aria-pressed={powerOn}
                aria-label={powerOn ? 'Circuit restored — turn breaker off' : 'Reset circuit breaker'}
              >
                <span className="nf-breaker__labels" aria-hidden="true">
                  <span>I / ON</span>
                  <span>O / OFF</span>
                </span>
                <span className="nf-breaker__slot" aria-hidden="true">
                  <span className="nf-breaker__lever" />
                </span>
                <span className="nf-breaker__action">
                  <Power size={15} aria-hidden="true" />
                  {powerOn ? 'POWER RESTORED' : 'FLIP TO RESET'}
                </span>
              </button>
              <div className="nf-busbars" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="nf-copy">
              <span className="nf-code">404</span>
              <h1>
                {powerOn
                  ? 'Circuit restored — pick your destination'
                  : 'Looks like this circuit tripped'}
              </h1>
              <p>
                {powerOn
                  ? 'Power is flowing across the Electcare panel again. Jump straight back to the page you need below.'
                  : 'The URL you tried to reach does not exist or may have moved. Flip the breaker to restore power, or use the quick links below.'}
              </p>

              <div className="nf-actions">
                <Link to="/" className="btn-primary">
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
                <Link to="/services" className="btn-ghost nf-ghost">
                  <Wrench size={16} aria-hidden="true" />
                  <span>Explore Services</span>
                </Link>
                <Link to="/contact" className="btn-ghost nf-ghost">
                  <Phone size={16} aria-hidden="true" />
                  <span>Contact Team</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
