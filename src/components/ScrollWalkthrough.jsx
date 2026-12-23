import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, ChevronDown } from 'lucide-react'
import { FRAME_COUNT, FRAME_URLS, MOBILE_FRAME_URLS } from 'virtual:frame-sequence'
import AccentDots from './AccentDots.jsx'
import './scroll-walkthrough.css'

gsap.registerPlugin(ScrollTrigger)

const CHECKPOINTS = [
  { id: 'hero', num: '01', name: 'Sugarcane', label: '01 · Sugarcane', progress: 0.08 },
  { id: 'panels', num: '02', name: 'Control Panels', label: '02 · Control Panels', progress: 0.47 },
  { id: 'support', num: '03', name: '24/7 Support', label: '03 · 24/7 Support', progress: 0.84 },
]

const RING_RADIUS = 11
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function clamp01(value) {
  return Math.max(0, Math.min(1, value))
}

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
}

function shouldUseMobileFrames() {
  if (typeof window === 'undefined') return false
  if (MOBILE_FRAME_URLS.length === 0) return false
  const narrow = window.innerWidth < 768
  const conn = typeof navigator !== 'undefined' ? navigator.connection : undefined
  const slow = Boolean(conn?.saveData || ['slow-2g', '2g', '3g'].includes(conn?.effectiveType))
  return narrow || slow
}

function getPanelState(progress, index) {
  if (index === 0) {
    // 0%–30%: Sugarcane Industry & Hero (crisp immediately on load)
    if (progress <= 0.21) return { opacity: 1, y: 0, scale: 1 }
    if (progress >= 0.30) return { opacity: 0, y: -35, scale: 1.02 }
    const t = easeInOutQuad(clamp01((progress - 0.21) / 0.09))
    return {
      opacity: 1 - t,
      y: -35 * t,
      scale: 1 + 0.02 * t,
    }
  }

  if (index === 1) {
    // 30%–65%: Trading & Control Panel Solutions
    if (progress < 0.28) return { opacity: 0, y: 35, scale: 0.96 }
    if (progress > 0.66) return { opacity: 0, y: -35, scale: 1.02 }
    if (progress < 0.36) {
      const t = easeOutCubic(clamp01((progress - 0.28) / 0.08))
      return {
        opacity: t,
        y: 35 * (1 - t),
        scale: 0.96 + 0.04 * t,
      }
    }
    if (progress <= 0.57) return { opacity: 1, y: 0, scale: 1 }
    const t = easeInOutQuad(clamp01((progress - 0.57) / 0.09))
    return {
      opacity: 1 - t,
      y: -35 * t,
      scale: 1 + 0.02 * t,
    }
  }

  // 65%–100%: 24/7 Service, Maintenance & Support
  if (progress < 0.63) return { opacity: 0, y: 35, scale: 0.96 }
  if (progress < 0.72) {
    const t = easeOutCubic(clamp01((progress - 0.63) / 0.09))
    return {
      opacity: t,
      y: 35 * (1 - t),
      scale: 0.96 + 0.04 * t,
    }
  }
  if (progress <= 0.92) return { opacity: 1, y: 0, scale: 1 }
  // Graceful lift & fade handoff into the Contact section (92%–100%)
  const t = easeInOutQuad(clamp01((progress - 0.92) / 0.08))
  return {
    opacity: 1 - 0.45 * t,
    y: -22 * t,
    scale: 1 + 0.015 * t,
  }
}

function getActiveCheckpoint(progress) {
  if (progress < 0.30) return 0
  if (progress < 0.65) return 1
  return 2
}

export default function ScrollWalkthrough() {
  const ringGradId = useId()
  const containerRef = useRef(null)
  const stageRef = useRef(null)
  const exitFadeRef = useRef(null)
  const canvasRef = useRef(null)
  const ctxRef = useRef(null)
  const panelRefs = useRef([])
  const cueRef = useRef(null)
  const progressRingRef = useRef(null)

  const imagesRef = useRef([])
  const loadedRef = useRef([])
  const currentFrameRef = useRef(0)
  const lastDrawnRef = useRef(-1)
  const activeIndexRef = useRef(0)
  const canvasSizeRef = useRef({ width: 0, height: 0, dpr: 1 })
  const isVisibleRef = useRef(true)

  // Choose adaptive lighter 960x540 frames on mobile / data-saver connections
  const activeFrameUrls = useMemo(
    () => (shouldUseMobileFrames() ? MOBILE_FRAME_URLS : FRAME_URLS),
    [],
  )
  const totalFrames = activeFrameUrls.length || FRAME_COUNT

  const [loadPercent, setLoadPercent] = useState(totalFrames === 0 ? 100 : 0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReduceMotion(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const findNearestLoaded = useCallback((targetIndex) => {
    const loaded = loadedRef.current
    if (!loaded.length) return -1
    if (loaded[targetIndex]) return targetIndex

    const maxDist = loaded.length
    for (let dist = 1; dist < maxDist; dist += 1) {
      const prev = targetIndex - dist
      if (prev >= 0 && loaded[prev]) return prev
      const next = targetIndex + dist
      if (next < loaded.length && loaded[next]) return next
    }
    return -1
  }, [])

  const drawFrame = useCallback(
    (targetIndex, force = false) => {
      const canvas = canvasRef.current
      if (!canvas || totalFrames === 0) return

      const drawIndex = findNearestLoaded(targetIndex)
      if (drawIndex === -1) return
      // Skip redundant repaints when the rounded frame index has not changed
      if (!force && drawIndex === lastDrawnRef.current) return

      const img = imagesRef.current[drawIndex]
      if (!img || !img.naturalWidth || !img.naturalHeight) return

      let ctx = ctxRef.current
      if (!ctx) {
        ctx = canvas.getContext('2d', { alpha: false })
        if (!ctx) return
        ctxRef.current = ctx
      }

      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const prev = canvasSizeRef.current
      if (prev.width !== width || prev.height !== height || prev.dpr !== dpr) {
        canvas.width = Math.round(width * dpr)
        canvas.height = Math.round(height * dpr)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        canvasSizeRef.current = { width, height, dpr }
      }

      // Object-cover scaling preserving 16:9 aspect ratio crisply on desktop & mobile
      const canvasRatio = width / height
      const imgRatio = img.naturalWidth / img.naturalHeight
      let drawW = width
      let drawH = height
      let offsetX = 0
      let offsetY = 0

      if (canvasRatio > imgRatio) {
        drawW = width
        drawH = width / imgRatio
        offsetY = (height - drawH) * 0.5
      } else {
        drawH = height
        drawW = height * imgRatio
        offsetX = (width - drawW) * 0.5
      }

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH)
      lastDrawnRef.current = drawIndex
    },
    [findNearestLoaded, totalFrames],
  )

  // Preload all WebP frames with frame-0 priority + coarse stride pass + bounded concurrency
  useEffect(() => {
    if (reduceMotion || totalFrames === 0) return undefined

    let cancelled = false
    const total = totalFrames
    const images = new Array(total)
    const loaded = new Array(total).fill(false)
    imagesRef.current = images
    loadedRef.current = loaded

    let completed = 0
    const lowMem =
      (typeof navigator !== 'undefined' &&
        navigator.deviceMemory &&
        navigator.deviceMemory <= 4) ||
      (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches)

    const reportProgress = () => {
      if (cancelled) return
      const pct = Math.round((completed / total) * 100)
      setLoadPercent((prev) => (pct > prev ? pct : prev))
    }

    const loadSingle = (index) =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve()
          return
        }
        const img = new Image()
        img.decoding = index === 0 ? 'sync' : 'async'
        if (index === 0) {
          img.fetchPriority = 'high'
        }

        const finish = (ok) => {
          completed += 1
          if (ok && !cancelled) {
            images[index] = img
            loaded[index] = true
            if (index === 0 || index === currentFrameRef.current) {
              drawFrame(currentFrameRef.current, true)
            }
          }
          reportProgress()
          resolve()
        }

        img.onload = () => {
          if (!lowMem && typeof img.decode === 'function') {
            img.decode().then(() => finish(true), () => finish(true))
          } else {
            finish(true)
          }
        }
        img.onerror = () => finish(false)
        img.src = activeFrameUrls[index]
      })

    // Priority order: frame 0 first, then coarse stride for instant early scrubbing, then all remaining frames
    const queue = []
    const queued = new Set([0])
    const stride = 6
    for (let i = stride; i < total; i += stride) {
      queue.push(i)
      queued.add(i)
    }
    for (let i = 1; i < total; i += 1) {
      if (!queued.has(i)) queue.push(i)
    }

    const runPool = async () => {
      await loadSingle(0)
      if (cancelled) return

      const concurrency = lowMem ? 4 : 6
      let cursor = 0
      const workers = Array.from({ length: concurrency }, async () => {
        while (!cancelled && cursor < queue.length) {
          const nextIndex = queue[cursor]
          cursor += 1
          await loadSingle(nextIndex)
        }
      })
      await Promise.all(workers)
      if (!cancelled) {
        drawFrame(currentFrameRef.current, false)
      }
    }

    runPool()

    return () => {
      cancelled = true
    }
  }, [activeFrameUrls, drawFrame, reduceMotion, totalFrames])

  // Keep canvas crisp & properly scaled on viewport/container resizes
  useEffect(() => {
    if (reduceMotion) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let rafId = null
    const scheduleRedraw = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        canvasSizeRef.current = { width: 0, height: 0, dpr: 1 }
        lastDrawnRef.current = -1
        drawFrame(currentFrameRef.current, true)
      })
    }

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleRedraw) : null
    observer?.observe(canvas)
    window.addEventListener('resize', scheduleRedraw, { passive: true })
    window.addEventListener('orientationchange', scheduleRedraw, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      observer?.disconnect()
      window.removeEventListener('resize', scheduleRedraw)
      window.removeEventListener('orientationchange', scheduleRedraw)
    }
  }, [drawFrame, reduceMotion])

  const scrollToY = useCallback((targetY, duration = 1.05) => {
    if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      window.__lenis.scrollTo(targetY, { duration })
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }, [])

  const jumpToCheckpoint = useCallback(
    (progress) => {
      const container = containerRef.current
      if (!container) return
      const rect = container.getBoundingClientRect()
      const startY = window.scrollY + rect.top
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight)
      scrollToY(startY + scrollable * progress, 1.1)
    },
    [scrollToY],
  )

  const skipToContact = useCallback(() => {
    const contact = document.getElementById('contact')
    if (!contact) return
    const targetY = window.scrollY + contact.getBoundingClientRect().top - 64
    scrollToY(Math.max(0, targetY), 1.0)
  }, [scrollToY])

  // Keyboard ArrowDown / ArrowUp navigation between walkthrough scenes
  useEffect(() => {
    if (reduceMotion) return undefined

    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (!isVisibleRef.current) return

      const tag = event.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || event.target?.isContentEditable) {
        return
      }

      if (event.key === 'ArrowDown') {
        if (activeIndexRef.current < CHECKPOINTS.length - 1) {
          event.preventDefault()
          jumpToCheckpoint(CHECKPOINTS[activeIndexRef.current + 1].progress)
        }
      } else if (event.key === 'ArrowUp') {
        if (activeIndexRef.current > 0) {
          event.preventDefault()
          jumpToCheckpoint(CHECKPOINTS[activeIndexRef.current - 1].progress)
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [jumpToCheckpoint, reduceMotion])

  // GSAP ScrollTrigger with scrub: 1.2 inertia driving frames, 3D text parallax, ring & exit transition
  useEffect(() => {
    if (reduceMotion) return undefined
    const container = containerRef.current
    if (!container) return undefined

    const maxFrame = Math.max(0, totalFrames - 1)
    const playhead = { progress: 0 }
    let lastRoundedFrame = -1
    let lastActive = 0

    const applyProgress = (rawProgress) => {
      const progress = clamp01(rawProgress)
      const targetFrame = Math.round(progress * maxFrame)

      if (targetFrame !== lastRoundedFrame) {
        lastRoundedFrame = targetFrame
        currentFrameRef.current = targetFrame
        if (isVisibleRef.current) {
          drawFrame(targetFrame, false)
        }
      }

      // Animated text parallax & micro-reveal (y: 35 -> 0 -> -35, scale: 0.96 -> 1 -> 1.02)
      panelRefs.current.forEach((el, idx) => {
        if (!el) return
        const { opacity, y, scale } = getPanelState(progress, idx)
        el.style.opacity = opacity.toFixed(3)
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
      })

      // Update circular progress ring directly on SVG attribute (zero re-renders)
      if (progressRingRef.current) {
        const offset = RING_CIRCUMFERENCE * (1 - progress)
        progressRingRef.current.style.strokeDashoffset = offset.toFixed(2)
      }

      // Centered "Scroll to explore" cue fades away cleanly across 0%–8%
      if (cueRef.current) {
        const cueOpacity = clamp01(1 - progress / 0.08)
        const cueShift = (1 - cueOpacity) * 14
        cueRef.current.style.opacity = cueOpacity.toFixed(3)
        cueRef.current.style.transform = `translate3d(-50%, ${cueShift.toFixed(1)}px, 0)`
      }

      // Smooth end transition (92%–100%): subtle scale-down & fade into Contact section
      const exitT = easeInOutQuad(clamp01((progress - 0.92) / 0.08))
      if (stageRef.current) {
        const stageScale = 1 - 0.04 * exitT
        const stageOpacity = 1 - 0.35 * exitT
        const stageRadius = 24 * exitT
        stageRef.current.style.transform = `scale(${stageScale.toFixed(4)})`
        stageRef.current.style.opacity = stageOpacity.toFixed(3)
        stageRef.current.style.borderRadius = `${stageRadius.toFixed(1)}px`
      }
      if (exitFadeRef.current) {
        exitFadeRef.current.style.opacity = (exitT * 0.65).toFixed(3)
      }

      const nextActive = getActiveCheckpoint(progress)
      if (nextActive !== lastActive) {
        lastActive = nextActive
        activeIndexRef.current = nextActive
        setActiveIndex(nextActive)
      }
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          onToggle: (self) => {
            isVisibleRef.current = self.isActive
            if (self.isActive) {
              drawFrame(currentFrameRef.current, false)
            }
          },
        },
      })

      tl.to(playhead, {
        progress: 1,
        ease: 'none',
        duration: 1,
        onUpdate: () => applyProgress(playhead.progress),
      })

      const initialProgress = tl.scrollTrigger ? tl.scrollTrigger.progress : 0
      playhead.progress = initialProgress
      applyProgress(initialProgress)
    }, container)

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(refreshId)
      ctx.revert()
    }
  }, [drawFrame, reduceMotion, totalFrames])

  // Static fallback frames for prefers-reduced-motion users
  const staticBg = (idx) => {
    if (!reduceMotion || totalFrames === 0) return undefined
    const safeIdx = Math.min(totalFrames - 1, Math.max(0, idx))
    return {
      backgroundImage: `linear-gradient(95deg, rgb(0 0 0 / 0.35), rgb(0 0 0 / 0.12)), url("${activeFrameUrls[safeIdx]}")`,
    }
  }

  const activeCheckpoint = CHECKPOINTS[activeIndex]
  const totalLabel = String(CHECKPOINTS.length).padStart(2, '0')
  const midFrame = Math.floor(totalFrames * 0.5)
  const endFrame = Math.max(0, totalFrames - 1)

  return (
    <section
      ref={containerRef}
      className={`scroll-story${reduceMotion ? ' scroll-story--static' : ''}`}
      aria-label="Electcare interactive showcase"
    >
      <div className="scroll-story__sticky">
        <div ref={stageRef} className="scroll-story__stage">
          {!reduceMotion && (
            <>
              <canvas
                ref={canvasRef}
                className="scroll-story__canvas"
                aria-hidden="true"
              />
              <div className="scroll-story__overlay" aria-hidden="true" />
              <div className="scroll-story__vignette" aria-hidden="true" />
              <div className="scroll-story__accent-glow" aria-hidden="true" />
            </>
          )}

          <div className="scroll-story__panels">
            {/* Checkpoint 1 (0–30%): Hero — Sugarcane Industry Focus */}
            <div
              ref={(el) => {
                panelRefs.current[0] = el
              }}
              id="hero"
              className="scroll-story__panel scroll-story__panel--hero"
              data-active={reduceMotion || activeIndex === 0 ? 'true' : 'false'}
              aria-hidden={!reduceMotion && activeIndex !== 0}
              style={staticBg(0)}
            >
              <div className="scroll-story__inner">
                <div className="scroll-story__content">
                  <AccentDots />
                  <span className="scroll-story__eyebrow">
                    Electcare Global Private Limited
                  </span>
                  <h1 className="scroll-story__title">
                    ENGINEERING INTELLIGENCE.
                    <span className="scroll-story__title-accent">
                      POWERING SUGARCANE &amp; AUTOMATION.
                    </span>
                  </h1>
                  <p className="scroll-story__lead">
                    Reliable electrical control panels, automation, and genuine spare parts built for continuous sugar manufacturing.
                  </p>
                  <div className="scroll-story__actions">
                    <Link
                      to="/services"
                      className="scroll-story__btn-primary"
                      tabIndex={reduceMotion || activeIndex === 0 ? 0 : -1}
                    >
                      <span>Explore Our Solutions</span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Checkpoint 2 (30–65%): Trading & Control Panel Solutions */}
            <div
              ref={(el) => {
                panelRefs.current[1] = el
              }}
              id="solutions"
              className="scroll-story__panel"
              data-active={reduceMotion || activeIndex === 1 ? 'true' : 'false'}
              aria-hidden={!reduceMotion && activeIndex !== 1}
              style={staticBg(midFrame)}
            >
              <div className="scroll-story__inner">
                <div className="scroll-story__content">
                  <AccentDots />
                  <span className="scroll-story__eyebrow">
                    Trading &amp; Control Panel Solutions
                  </span>
                  <h2 className="scroll-story__heading">
                    Powering Industrial Reliability
                  </h2>
                  <p className="scroll-story__lead">
                    Multi-brand automation, custom control panels, and precision retrofitting backed by 11+ years of engineering expertise.
                  </p>
                  <div className="scroll-story__actions">
                    <Link
                      to="/services"
                      className="scroll-story__btn-primary"
                      tabIndex={reduceMotion || activeIndex === 1 ? 0 : -1}
                    >
                      <span>Our Services</span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Checkpoint 3 (65–100%): 24/7 Service, Maintenance & Support */}
            <div
              ref={(el) => {
                panelRefs.current[2] = el
              }}
              id="maintenance-support"
              className="scroll-story__panel"
              data-active={reduceMotion || activeIndex === 2 ? 'true' : 'false'}
              aria-hidden={!reduceMotion && activeIndex !== 2}
              style={staticBg(endFrame)}
            >
              <div className="scroll-story__inner">
                <div className="scroll-story__content">
                  <AccentDots />
                  <span className="scroll-story__eyebrow">
                    24/7 Service, Maintenance &amp; Support
                  </span>
                  <h2 className="scroll-story__heading">
                    Built for Zero Downtime
                  </h2>
                  <p className="scroll-story__lead">
                    Preventive maintenance, rapid on-site troubleshooting, and genuine OEM spares keeping your plant running around the clock.
                  </p>
                  <div className="scroll-story__actions">
                    <Link
                      to="/about"
                      className="scroll-story__btn-primary"
                      tabIndex={reduceMotion || activeIndex === 2 ? 0 : -1}
                    >
                      <span>About Electcare</span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Smooth end exit fade blending into Contact section below */}
          {!reduceMotion && (
            <div ref={exitFadeRef} className="scroll-story__exit-fade" aria-hidden="true" />
          )}
        </div>

        {/* Right-side interactive checkpoint rail + live scene counter with SVG progress ring */}
        {!reduceMotion && (
          <aside className="scroll-story__rail-wrap" aria-label="Walkthrough progress">
            <div className="scroll-story__counter" aria-live="polite">
              <svg
                className="scroll-story__ring"
                viewBox="0 0 28 28"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#005FAB" />
                    <stop offset="100%" stopColor="#00A650" />
                  </linearGradient>
                </defs>
                <circle
                  className="scroll-story__ring-track"
                  cx="14"
                  cy="14"
                  r={RING_RADIUS}
                />
                <circle
                  ref={progressRingRef}
                  className="scroll-story__ring-fill"
                  cx="14"
                  cy="14"
                  r={RING_RADIUS}
                  stroke={`url(#${ringGradId})`}
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                />
              </svg>
              <span key={activeCheckpoint.id} className="scroll-story__counter-inner">
                <strong>{activeCheckpoint.num}</strong>
                <span className="scroll-story__counter-total"> / {totalLabel}</span>
                <span className="scroll-story__counter-sep" aria-hidden="true">—</span>
                <span className="scroll-story__counter-name">{activeCheckpoint.name}</span>
              </span>
            </div>

            <nav className="scroll-story__rail" aria-label="Walkthrough sections">
              {CHECKPOINTS.map((cp, index) => (
                <button
                  key={cp.id}
                  type="button"
                  className="scroll-story__rail-btn"
                  aria-current={activeIndex === index ? 'step' : undefined}
                  aria-label={`Jump to ${cp.label}`}
                  onClick={() => jumpToCheckpoint(cp.progress)}
                >
                  <span className="scroll-story__rail-label">{cp.label}</span>
                  <span className="scroll-story__rail-dot" aria-hidden="true" />
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="scroll-story__skip-btn"
              onClick={skipToContact}
              aria-label="Skip walkthrough to Contact section"
            >
              <span>Skip</span>
              <ArrowDown size={13} aria-hidden="true" />
            </button>
          </aside>
        )}

        {/* Mobile bottom clickable pill switcher (visible <= 1024px) */}
        {!reduceMotion && (
          <nav className="scroll-story__mobile-nav" aria-label="Mobile walkthrough scenes">
            {CHECKPOINTS.map((cp, index) => (
              <button
                key={cp.id}
                type="button"
                className="scroll-story__mobile-pill"
                aria-current={activeIndex === index ? 'step' : undefined}
                aria-label={`Jump to ${cp.label}`}
                onClick={() => jumpToCheckpoint(cp.progress)}
              >
                {cp.num}
              </button>
            ))}
            <button
              type="button"
              className="scroll-story__mobile-pill scroll-story__mobile-pill--skip"
              onClick={skipToContact}
              aria-label="Skip to Contact section"
            >
              Contact <ArrowDown size={12} aria-hidden="true" />
            </button>
          </nav>
        )}

        {/* Centered pulsing scroll cue (0%–8% scroll) */}
        {!reduceMotion && (
          <div ref={cueRef} className="scroll-story__cue" aria-hidden="true">
            <span className="scroll-story__cue-text">Scroll to explore</span>
            <ChevronDown size={18} className="scroll-story__cue-chevron" />
          </div>
        )}

        {/* Subtle bottom-right frame preload pill (fades out at 100%) */}
        {!reduceMotion && (
          <div
            className={`scroll-story__loader${loadPercent >= 100 ? ' scroll-story__loader--done' : ''}`}
            aria-hidden="true"
          >
            <span>Frames {loadPercent}%</span>
            <span className="scroll-story__loader-track">
              <span
                className="scroll-story__loader-fill"
                style={{ width: `${loadPercent}%` }}
              />
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
