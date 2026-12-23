import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DUR, EASE } from '../motion/motion.js'
import './fxcard.css'

export default function FxCard({ children, index = 0, className = '' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  const onMove = event => {
    if (event.pointerType === 'touch' || reduceMotion) return

    const element = ref.current
    if (!element) return

    const bounds = element.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const normX = (x / bounds.width) - 0.5
    const normY = (y / bounds.height) - 0.5

    element.style.setProperty('--mx', `${x}px`)
    element.style.setProperty('--my', `${y}px`)
    element.style.setProperty('--rx', `${(-normY * 4.5).toFixed(2)}deg`)
    element.style.setProperty('--ry', `${(normX * 4.5).toFixed(2)}deg`)
  }

  const onLeave = () => {
    const element = ref.current
    if (!element) return
    element.style.setProperty('--rx', '0deg')
    element.style.setProperty('--ry', '0deg')
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: reduceMotion ? 0 : DUR.base, delay: reduceMotion ? 0 : index * 0.08, ease: EASE }}
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`fx-card ${className}`}
      >
        {children}
      </div>
    </motion.div>
  )
}
