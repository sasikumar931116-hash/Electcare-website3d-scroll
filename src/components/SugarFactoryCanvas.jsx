import { useEffect, useRef } from 'react'

export default function SugarFactoryCanvas() {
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
    let animationId
    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Refined sugar crystal particles on conveyor
    const crystals = Array.from({ length: 42 }, (_, i) => ({
      t: i / 42,
      offset: (Math.random() - 0.5) * 18,
      size: 2 + Math.random() * 2.5,
      sparkle: Math.random() * Math.PI * 2,
    }))

    // Floating holographic data nodes
    const nodes = Array.from({ length: 14 }, () => ({
      x: 0.48 + Math.random() * 0.48,
      y: 0.16 + Math.random() * 0.65,
      r: 2 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.6,
      isAmber: Math.random() > 0.55,
    }))

    const startTime = performance.now()

    const render = (now) => {
      const elapsed = (now - startTime) * 0.001

      // Deep dark-slate/teal base (keeps left & center dark for white hero text)
      const bgGrad = ctx.createLinearGradient(0, 0, width, height)
      bgGrad.addColorStop(0, color('--navy'))
      bgGrad.addColorStop(0.45, color('--navy'))
      bgGrad.addColorStop(0.82, color('--primary-hover'))
      bgGrad.addColorStop(1, color('--accent-text'))
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, width, height)

      // Soft ambient golden-amber & cool cyan lighting on right side
      const cyanGlow = ctx.createRadialGradient(
        width * 0.78,
        height * 0.38,
        10,
        width * 0.78,
        height * 0.38,
        width * 0.42
      )
      cyanGlow.addColorStop(0, color('--blue', 0.18))
      cyanGlow.addColorStop(0.48, color('--green', 0.12))
      cyanGlow.addColorStop(1, color('--navy', 0))
      ctx.fillStyle = cyanGlow
      ctx.fillRect(0, 0, width, height)

      const amberGlow = ctx.createRadialGradient(
        width * 0.68,
        height * 0.72,
        10,
        width * 0.68,
        height * 0.72,
        width * 0.35
      )
      amberGlow.addColorStop(0, color('--accent', 0.14))
      amberGlow.addColorStop(1, color('--accent', 0))
      ctx.fillStyle = amberGlow
      ctx.fillRect(0, 0, width, height)

      // Perspective floor grid (fades out on left)
      ctx.save()
      ctx.strokeStyle = brandGradient(width * 0.35, 0, width, height, 0.08)
      ctx.lineWidth = 1
      const horizonY = height * 0.58
      for (let i = 0; i < 10; i++) {
        const y = horizonY + Math.pow(i / 9, 1.5) * (height - horizonY)
        ctx.beginPath()
        ctx.moveTo(width * 0.35, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
      for (let i = 0; i <= 8; i++) {
        const xBottom = width * 0.38 + (i / 8) * (width * 0.68)
        ctx.beginPath()
        ctx.moveTo(width * 0.65, horizonY)
        ctx.lineTo(xBottom, height)
        ctx.stroke()
      }
      ctx.restore()

      // 3D-perspective Conveyor Belt (right-center to bottom-right)
      const beltStartX = width * 0.45
      const beltStartY = height * 0.76
      const beltEndX = width * 0.98
      const beltEndY = height * 0.66

      ctx.save()
      ctx.beginPath()
      ctx.moveTo(beltStartX, beltStartY)
      ctx.lineTo(beltEndX, beltEndY)
      ctx.lineTo(beltEndX, beltEndY + 26)
      ctx.lineTo(beltStartX, beltStartY + 34)
      ctx.closePath()
      ctx.fillStyle = color('--navy', 0.9)
      ctx.fill()
      ctx.strokeStyle = brandGradient(beltStartX, beltStartY, beltEndX, beltEndY, 0.7)
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.restore()

      // Refined White Sugar Crystals moving along conveyor
      crystals.forEach((c) => {
        const progress = (c.t + elapsed * 0.12) % 1
        const x = beltStartX + (beltEndX - beltStartX) * progress
        const y = beltStartY + (beltEndY - beltStartY) * progress + c.offset * 0.35 + 8
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 4 + c.sparkle)

        ctx.save()
        ctx.fillStyle = color('--on-dark', 0.85 * pulse)
        ctx.shadowColor = color('--accent', 0.6)
        ctx.shadowBlur = 6
        ctx.translate(x, y)
        ctx.rotate(progress * Math.PI * 2)
        ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size)
        ctx.restore()
      })

      // Sugarcane Processing Silos / Machinery (background right)
      const siloX = width * 0.84
      const siloY = height * 0.34
      ctx.save()
      ctx.fillStyle = color('--navy', 0.85)
      ctx.strokeStyle = color('--accent', 0.35)
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.roundRect(siloX, siloY, 54, 150, 12)
      ctx.fill()
      ctx.stroke()

      ctx.beginPath()
      ctx.roundRect(siloX + 68, siloY + 24, 46, 126, 10)
      ctx.fill()
      ctx.stroke()
      ctx.restore()

      // Friendly Futuristic Industrial Robot (right side)
      const rx = width * 0.72
      const ry = height * 0.46 + Math.sin(elapsed * 1.8) * 5

      ctx.save()
      // Robot base
      ctx.fillStyle = color('--navy')
      ctx.strokeStyle = brandGradient(rx - 32, ry + 52, rx + 32, ry + 110)
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.roundRect(rx - 32, ry + 52, 64, 58, 14)
      ctx.fill()
      ctx.stroke()

      // Robot chest core (amber glow)
      ctx.fillStyle = color('--accent', 0.85)
      ctx.shadowColor = color('--accent')
      ctx.shadowBlur = 12
      ctx.beginPath()
      ctx.arc(rx, ry + 80, 7, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      // Robot head
      ctx.fillStyle = color('--navy')
      ctx.strokeStyle = brandGradient(rx - 26, ry, rx + 26, ry + 38)
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.roundRect(rx - 26, ry, 52, 38, 12)
      ctx.fill()
      ctx.stroke()

      // Friendly glowing cyan eyes
      ctx.fillStyle = color('--accent')
      ctx.shadowColor = color('--accent')
      ctx.shadowBlur = 10
      ctx.beginPath()
      ctx.arc(rx - 10, ry + 19, 4.5, 0, Math.PI * 2)
      ctx.arc(rx + 10, ry + 19, 4.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      // Glowing Articulated Robotic Arm monitoring conveyor
      const armAngle = Math.sin(elapsed * 1.4) * 0.22
      ctx.translate(rx - 30, ry + 64)
      ctx.rotate(armAngle)
      ctx.strokeStyle = brandGradient(rx - 30, ry + 64, rx - 85, ry + 122)
      ctx.lineWidth = 7
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(-55, 22)
      ctx.lineTo(-85, 58)
      ctx.stroke()

      // Scanner beam from robotic arm
      ctx.fillStyle = color('--blue', 0.16)
      ctx.beginPath()
      ctx.moveTo(-85, 58)
      ctx.lineTo(-115, 105)
      ctx.lineTo(-55, 105)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // Floating Holographic Data Nodes
      nodes.forEach((n, idx) => {
        const nx = n.x * width
        const ny = n.y * height + Math.sin(elapsed * n.speed + n.phase) * 8
        ctx.save()
        ctx.fillStyle = n.isAmber
          ? color('--accent', 0.75)
          : brandGradient(nx - n.r, ny, nx + n.r, ny, 0.75)
        ctx.shadowColor = color(n.isAmber ? '--accent' : '--blue')
        ctx.shadowBlur = 8
        ctx.beginPath()
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2)
        ctx.fill()

        if (idx % 3 === 0) {
          ctx.strokeStyle = color('--primary-text', 0.22)
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(nx, ny, n.r + 6, 0, Math.PI * 2)
          ctx.stroke()
        }
        ctx.restore()
      })

      // Left-side dark readability vignette for hero text
      const leftVignette = ctx.createLinearGradient(0, 0, width * 0.65, 0)
      leftVignette.addColorStop(0, color('--navy', 0.88))
      leftVignette.addColorStop(0.6, color('--navy', 0.55))
      leftVignette.addColorStop(1, color('--navy', 0))
      ctx.fillStyle = leftVignette
      ctx.fillRect(0, 0, width, height)

      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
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
