import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

export default function BackToTop() {
  const [show, setShow] = useState(() => window.scrollY > 800)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const updateVisibility = () => setShow(window.scrollY > 800)
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  const goToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: reduceMotion })
      return
    }

    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={`back-to-top btn-ghost${show ? ' is-visible' : ''}`}
      onClick={goToTop}
      aria-label="Back to top"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
    >
      <span className="arrow arrow--up">
        <ArrowUp size={20} aria-hidden="true" />
      </span>
    </button>
  )
}
