import { motion, useReducedMotion } from 'framer-motion'
import { DUR, EASE } from './motion.js'

const initialByDirection = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 28 },
  right: { x: -28 },
  scale: { scale: 0.95 },
}

export default function Reveal({
  children,
  delay = 0,
  y = 28,
  as = 'div',
  className = '',
  direction = 'up',
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as] || motion.div
  const initial = direction === 'up' ? { y } : initialByDirection[direction] || { y }

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, ...initial }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: reduce ? 0 : DUR.base,
        delay: reduce ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </Tag>
  )
}
