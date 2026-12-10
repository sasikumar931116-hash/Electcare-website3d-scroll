import { useEffect, useRef } from 'react'

export default function ControlPanelHeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const color = (token, alpha = 1) => {
      const hex = getComputedStyle(document.documentElement).getPropertyValue(token).trim().replace('#', '')
      const channels = hex.match(/.{2}/g)?.map(channel => Number.parseInt(channel, 16))
      if (!channels || channels.length !== 3) return ''
      return `rgba(${channels.join(', ')}, ${alpha})`
    }
    const brandGradient = (x1, y1, x2, y2, alpha = 1) => {
      const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
      gradient.addColorStop(0, color('--blue', alpha))
      gradient.addColorStop(1, color('--green', alpha))
      return gradient
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationId
    let width = 0
    let height = 0
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    // Electrical pulse packets traveling along busbars/wires
    const pulses = [
      { path: 0, t: 0.0, speed: 0.35 },
      { path: 1, t: 0.3, speed: 0.42 },
      { path: 2, t: 0.6, speed: 0.38 },
      { path: 3, t: 0.15, speed: 0.45 },
    ]

    const startTime = performance.now()

    const draw = (now) => {
      const elapsed = prefersReducedMotion ? 2.5 : (now - startTime) * 0.001

      // Smooth mouse parallax interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05
      mouse.y += (mouse.targetY - mouse.y) * 0.05

      // Deep navy / charcoal black background
      const bg = ctx.createLinearGradient(0, 0, width, height)
      bg.addColorStop(0, color('--navy'))
      bg.addColorStop(0.45, color('--navy'))
      bg.addColorStop(0.8, color('--primary-hover'))
      bg.addColorStop(1, color('--accent-text'))
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)

      // Subtle electric blue & cyan ambient glow on the right
      const glow = ctx.createRadialGradient(
        width * 0.72 + mouse.x * 20,
        height * 0.5 + mouse.y * 20,
        20,
        width * 0.72,
        height * 0.5,
        width * 0.45
      )
      glow.addColorStop(0, color('--blue', 0.2))
      glow.addColorStop(0.42, color('--green', 0.14))
      glow.addColorStop(0.62, color('--accent', 0.08))
      glow.addColorStop(1, color('--navy', 0))
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      // Floating technical blueprint grid & engineering lines
      ctx.save()
      ctx.strokeStyle = brandGradient(0, 0, width, height, 0.06)
      ctx.lineWidth = 1
      const gridStep = 48
      const offsetX = (mouse.x * -12) % gridStep
      const offsetY = (mouse.y * -12) % gridStep
      for (let x = offsetX; x < width; x += gridStep) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = offsetY; y < height; y += gridStep) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
      ctx.restore()

      // Smooth camera orbit + parallax for the 3D Control Cabinet
      const camYaw = Math.sin(elapsed * 0.45) * 0.08 + mouse.x * 0.06
      const camPitch = Math.cos(elapsed * 0.35) * 0.04 + mouse.y * 0.04
      const revealProgress = Math.min(1, elapsed / 2.2) // Gradually reveals internal components

      const isMobile = width < 768
      const cabW = isMobile ? Math.min(270, width * 0.75) : Math.min(340, width * 0.28)
      const cabH = cabW * 1.32
      const cabX = isMobile ? width * 0.5 : width * 0.73 + camYaw * 90
      const cabY = isMobile ? height * 0.68 : height * 0.52 + camPitch * 60

      const left = cabX - cabW / 2
      const top = cabY - cabH / 2
      const depth = 36

      ctx.save()

      // 3D Cabinet Side Depth (Silver Metallic)
      ctx.fillStyle = color('--navy')
      ctx.strokeStyle = color('--on-dark-muted')
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(left + cabW, top)
      ctx.lineTo(left + cabW + depth, top - depth * 0.45)
      ctx.lineTo(left + cabW + depth, top + cabH - depth * 0.45)
      ctx.lineTo(left + cabW, top + cabH)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()

      // 3D Cabinet Top Depth
      ctx.fillStyle = color('--primary-hover')
      ctx.beginPath()
      ctx.moveTo(left, top)
      ctx.lineTo(left + depth, top - depth * 0.45)
      ctx.lineTo(left + cabW + depth, top - depth * 0.45)
      ctx.lineTo(left + cabW, top)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()

      // Main Cabinet Interior Backplate
      const plateGrad = ctx.createLinearGradient(left, top, left + cabW, top + cabH)
      plateGrad.addColorStop(0, color('--navy'))
      plateGrad.addColorStop(1, color('--primary-hover'))
      ctx.fillStyle = plateGrad
      ctx.strokeStyle = color('--on-dark-muted')
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.roundRect(left, top, cabW, cabH, 8)
      ctx.fill()
      ctx.stroke()

      // Internal Components (revealed gradually)
      ctx.globalAlpha = 0.25 + 0.75 * revealProgress

      const pad = cabW * 0.08
      const innerW = cabW - pad * 2
      const row1Y = top + cabH * 0.1
      const row2Y = top + cabH * 0.38
      const row3Y = top + cabH * 0.68

      // DIN Rails (Silver Metallic)
      ctx.fillStyle = color('--primary-hover')
      ctx.fillRect(left + pad, row1Y + 26, innerW, 4)
      ctx.fillRect(left + pad, row2Y + 28, innerW, 4)
      ctx.fillRect(left + pad, row3Y + 26, innerW, 4)

      // Row 1: PLC Controller + I/O Modules
      const plcW = innerW * 0.42
      ctx.fillStyle = color('--navy')
      ctx.strokeStyle = brandGradient(left, top, left + cabW, top + cabH)
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.roundRect(left + pad, row1Y, plcW, 56, 4)
      ctx.fill()
      ctx.stroke()
      // PLC status LEDs
      ctx.fillStyle = color('--accent')
      ctx.fillRect(left + pad + 10, row1Y + 10, 6, 6)
      ctx.fillStyle = color('--green')
      ctx.fillRect(left + pad + 22, row1Y + 10, 6, 6)

      // I/O Modules
      for (let i = 0; i < 3; i++) {
        const mx = left + pad + plcW + 10 + i * (innerW * 0.17)
        ctx.fillStyle = color('--navy')
        ctx.strokeStyle = color('--on-dark-muted')
        ctx.beginPath()
        ctx.roundRect(mx, row1Y + 4, innerW * 0.14, 48, 3)
        ctx.fill()
        ctx.stroke()
      }

      // Row 2: Circuit Breakers & Contactors
      for (let i = 0; i < 4; i++) {
        const bx = left + pad + i * (innerW * 0.255)
        ctx.fillStyle = color('--navy')
        ctx.strokeStyle = i % 2 === 0 ? brandGradient(bx, row2Y, bx + innerW * 0.22, row2Y + 60) : color('--on-dark-muted')
        ctx.beginPath()
        ctx.roundRect(bx, row2Y, innerW * 0.22, 60, 4)
        ctx.fill()
        ctx.stroke()
        // Breaker toggle
        ctx.fillStyle = color('--accent')
        ctx.fillRect(bx + innerW * 0.07, row2Y + 22, innerW * 0.08, 10)
      }

      // Row 3: Relays & Terminal Blocks
      for (let i = 0; i < 5; i++) {
        const rx = left + pad + i * (innerW * 0.202)
        ctx.fillStyle = color('--navy')
        ctx.strokeStyle = color('--on-dark-muted')
        ctx.beginPath()
        ctx.roundRect(rx, row3Y, innerW * 0.17, 50, 3)
        ctx.fill()
        ctx.stroke()
      }

      // Glowing Electrical Connection Lines
      const wirePaths = [
        [
          { x: left + pad + 20, y: row1Y + 56 },
          { x: left + pad + 20, y: row2Y - 12 },
          { x: left + pad + innerW * 0.3, y: row2Y - 12 },
          { x: left + pad + innerW * 0.3, y: row2Y },
        ],
        [
          { x: left + pad + plcW - 15, y: row1Y + 56 },
          { x: left + pad + plcW - 15, y: row2Y },
        ],
        [
          { x: left + pad + innerW * 0.11, y: row2Y + 60 },
          { x: left + pad + innerW * 0.11, y: row3Y },
        ],
        [
          { x: left + pad + innerW * 0.62, y: row2Y + 60 },
          { x: left + pad + innerW * 0.62, y: row3Y - 10 },
          { x: left + pad + innerW * 0.85, y: row3Y - 10 },
          { x: left + pad + innerW * 0.85, y: row3Y },
        ],
      ]

      ctx.strokeStyle = brandGradient(left, row1Y, left + cabW, row3Y, 0.55)
      ctx.lineWidth = 2
      wirePaths.forEach((pts) => {
        ctx.beginPath()
        ctx.moveTo(pts[0].x, pts[0].y)
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y)
        }
        ctx.stroke()
      })

      // Subtle Electrical Pulse Effects along wires
      pulses.forEach((p) => {
        const pts = wirePaths[p.path]
        const prog = (p.t + elapsed * p.speed) % 1
        const segIdx = Math.min(pts.length - 2, Math.floor(prog * (pts.length - 1)))
        const localT = prog * (pts.length - 1) - segIdx
        const px = pts[segIdx].x + (pts[segIdx + 1].x - pts[segIdx].x) * localT
        const py = pts[segIdx].y + (pts[segIdx + 1].y - pts[segIdx].y) * localT

        ctx.fillStyle = color('--accent')
        ctx.shadowColor = color('--accent')
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(px, py, 3.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      })

      ctx.restore()

      // Left-side dark readability vignette so white hero text is always crisp
      const vignette = ctx.createLinearGradient(0, 0, width * 0.62, 0)
      vignette.addColorStop(0, color('--navy', 0.94))
      vignette.addColorStop(0.65, color('--navy', 0.65))
      vignette.addColorStop(1, color('--navy', 0))
      ctx.fillStyle = vignette
      ctx.fillRect(0, 0, width, height)

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw)
      }
    }

    animationId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full block"
      aria-hidden="true"
    />
  )
}
