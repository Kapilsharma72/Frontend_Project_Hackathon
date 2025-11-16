import { useEffect, useRef } from 'react'

function rand(min, max) { return Math.random() * (max - min) + min }

export default function ParticleCanvas({ className = '' }) {
  const ref = useRef(null)
  const particles = useRef([])
  const confetti = useRef([])
  const running = useRef(true)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const palette = ['#60a5fa', '#a78bfa', '#22d3ee', '#f472b6']

    const addSparks = (x, y, n = 14) => {
      for (let i = 0; i < n; i++) {
        particles.current.push({
          x, y,
          vx: rand(-2, 2),
          vy: rand(-2.2, -0.4),
          life: rand(0.4, 0.9),
          size: rand(1, 2.4),
          color: palette[(Math.random() * palette.length) | 0],
          t: 0,
        })
      }
    }

    const burstConfetti = (x, y, n = 120) => {
      for (let i = 0; i < n; i++) {
        confetti.current.push({
          x, y,
          vx: rand(-3, 3),
          vy: rand(-6, -2),
          g: rand(0.08, 0.16),
          rot: rand(0, Math.PI * 2),
          vr: rand(-0.2, 0.2),
          w: rand(4, 8),
          h: rand(2, 6),
          alpha: 1,
          color: palette[(Math.random() * palette.length) | 0],
        })
      }
    }

    const onMove = (e) => {
      const target = e.target
      if (target && (target.classList?.contains('magnet') || target.classList?.contains('btn'))) {
        const rect = target.getBoundingClientRect()
        addSparks(e.clientX, rect.top + rect.height / 2)
      }
    }

    const onClick = (e) => {
      const target = e.target.closest('[data-confetti], .btn, .magnet')
      if (target) burstConfetti(e.clientX, e.clientY)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('click', onClick)

    let last = performance.now()
    const step = (now) => {
      if (!running.current) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // sparks
      particles.current = particles.current.filter(p => p.t < p.life)
      for (const p of particles.current) {
        p.t += dt
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.03
        const alpha = Math.max(0, 1 - p.t / p.life)
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // confetti
      confetti.current = confetti.current.filter(c => c.alpha > 0 && c.y < canvas.height + 20)
      for (const c of confetti.current) {
        c.vy += c.g
        c.x += c.vx
        c.y += c.vy
        c.rot += c.vr
        c.alpha *= 0.992
        ctx.save()
        ctx.globalAlpha = Math.max(0, Math.min(1, c.alpha))
        ctx.translate(c.x, c.y)
        ctx.rotate(c.rot)
        ctx.fillStyle = c.color
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h)
        ctx.restore()
      }

      requestAnimationFrame(step)
    }
    requestAnimationFrame(step)

    return () => {
      running.current = false
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('click', onClick)
    }
  }, [])

  return <canvas ref={ref} className={`fixed inset-0 -z-0 pointer-events-none ${className}`} />
}
