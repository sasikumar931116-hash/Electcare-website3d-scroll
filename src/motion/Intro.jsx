import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DUR, EASE } from './motion.js'
import useLowPower from '../hooks/useLowPower.js'

export default function Intro() {
  const lowPower = useLowPower()
  const [show, setShow] = useState(
    () =>
      !lowPower &&
      !window.sessionStorage.getItem('electcare-motion-intro') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (!show) return undefined
    window.sessionStorage.setItem('electcare-motion-intro', '1')
    const timeout = window.setTimeout(() => setShow(false), 1400)
    return () => window.clearTimeout(timeout)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="motion-intro"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: DUR.base, ease: EASE }}
          className="motion-intro"
          aria-hidden="true"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.base, ease: EASE }}
          >
            Elect<span>Care</span>
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
