import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { DUR, EASE } from '../motion/motion.js'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduceMotion = useReducedMotion()
  const smoothedProgress = useSpring(scrollYProgress, {
    duration: reduceMotion ? 0 : DUR.fast,
    ease: EASE,
  })

  return (
    <motion.div
      className="scroll-progress"
      aria-hidden="true"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothedProgress }}
    />
  )
}
