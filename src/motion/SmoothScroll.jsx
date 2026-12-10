import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { DUR, easeProgress } from './motion.js'
import useLowPower from '../hooks/useLowPower.js'

export default function SmoothScroll({ children }) {
  const lowPower = useLowPower()

  useEffect(() => {
    if (lowPower) return undefined

    const lenis = new Lenis({ duration: DUR.slow, easing: easeProgress })
    window.__lenis = lenis

    let frameId
    const raf = time => {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
      window.__lenis = null
    }
  }, [lowPower])

  return children
}
