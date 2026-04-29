import { useEffect, useRef } from 'react'

export default function CursorEffect() {
  const canvasRef = useRef(null)
  const particles = useRef([])
  const animRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    function onMove(e) {
      // Only 1 subtle particle on move
      if (Math.random() > 0.4) return
      particles.current.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8 - 0.5,
        life: 1,
        size: Math.random() * 3 + 1,
        color: '15,118,110',
      })
    }

    function onClick(e) {
      // Small gentle burst on click — only 8 particles
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8
        const speed = Math.random() * 2 + 1
        particles.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: Math.random() * 4 + 2,
          color: i % 2 === 0 ? '15,118,110' : '20,184,166',
        })
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('click', onClick)

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.current = particles.current.filter(p => p.life > 0)
      particles.current.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.03
        p.life -= 0.04
        p.size *= 0.96
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(0, p.size), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color},${Math.max(0, p.life * 0.5)})`
        ctx.fill()
      })
      animRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100vw', height: '100vh',
        pointerEvents: 'none', zIndex: 9999,
      }}
    />
  )
}
