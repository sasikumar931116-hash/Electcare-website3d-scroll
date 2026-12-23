import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'
import { DUR, easeProgress } from './motion.js'
import useLowPower from '../hooks/useLowPower.js'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }) {
  const lowPower = useLowPower()

  useEffect(() => {
    if (lowPower) return undefined

    const lenis = new Lenis({ duration: DUR.slow, easing: easeProgress })
    window.__lenis = lenis

    const onLenisScroll = () => {
      ScrollTrigger.update()
    }
    lenis.on('scroll', onLenisScroll)

    let frameId
    const raf = time => {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frameId)
      lenis.off('scroll', onLenisScroll)
      lenis.destroy()
      window.__lenis = null
    }
  }, [lowPower])

  return children
}
