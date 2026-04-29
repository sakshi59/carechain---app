import { useEffect, useRef } from 'react'

export default function CursorEffect() {
  const canvasRef = useRef(null)
  const particles = useRef([])
  const mouse = useRef({ x: 0, y: 0 })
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
      mouse.current = { x: e.clientX, y: e.clientY }
      // spawn 3 particles on move
      for (let i = 0; i < 3; i++) {
        particles.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 1,
          life: 1,
          size: Math.random() * 5 + 2,
          color: Math.random() > 0.5 ? '15,118,110' : '20,184,166',
        })
      }
    }

    function onClick(e) {
      // big burst on click
      for (let i = 0; i < 20; i++) {
        const angle = (Math.PI * 2 * i) / 20
        const speed = Math.random() * 4 + 2
        particles.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: Math.random() * 7 + 3,
          color: i % 3 === 0 ? '245,158,11' : i % 3 === 1 ? '15,118,110' : '20,184,166',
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
        p.vy += 0.05
        p.life -= 0.025
        p.size *= 0.97
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(0, p.size), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color},${Math.max(0, p.life)})`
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
