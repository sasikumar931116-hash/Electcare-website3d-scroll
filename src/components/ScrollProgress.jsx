import { useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { DUR, EASE } from '../motion/motion.js'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduceMotion = useReducedMotion()
  const [supportsNativeTimeline] = useState(
    () =>
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline', 'scroll()'),
  )

  const smoothedProgress = useSpring(scrollYProgress, {
    duration: reduceMotion ? 0 : DUR.fast,
    ease: EASE,
  })

  if (supportsNativeTimeline && !reduceMotion) {
    return (
      <div
        className="scroll-progress scroll-progress--native"
        aria-hidden="true"
      />
    )
  }

  return (
    <motion.div
      className="scroll-progress"
      aria-hidden="true"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothedProgress }}
    />
  )
}
