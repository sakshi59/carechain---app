import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const loc = useLocation()
  const isNurse = loc.pathname.startsWith('/nurse')
  const menuRef = useRef(null)

  // Close when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Close on route change
  useEffect(() => { setMenuOpen(false) }, [loc.pathname])

  return (
    <nav className="navbar" ref={menuRef}>
      <Link to="/" className="navbar-logo">⛓ Care<span>Chain</span></Link>

      {/* Desktop links */}
      <div className="navbar-links desktop-links">
        <Link to="/">Home</Link>
        <Link to="/joy-report">Joy Report</Link>
        {isNurse ? (
          <>
            <Link to="/nurse/dashboard" style={{ color:'#0F766E', fontWeight:600 }}>My Dashboard</Link>
            <Link to="/nurse/login" className="btn btn-outline" style={{ padding:'8px 18px', fontSize:'0.85rem' }}>Nurse Login</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" style={{ color:'#0F766E', fontWeight:600 }}>My Bookings</Link>
            <Link to="/nurse/signup" style={{ fontSize:'0.85rem', color:'#64748B' }}>Join as Nurse</Link>
            <Link to="/login" className="btn btn-outline" style={{ padding:'8px 18px', fontSize:'0.85rem' }}>Login</Link>
            <Link to="/profile" className="btn btn-primary" style={{ padding:'8px 18px', fontSize:'0.85rem' }}>Find a Nurse</Link>
          </>
        )}
      </div>

      {/* Hamburger button */}
      <button onClick={() => setMenuOpen(o => !o)} className="hamburger-btn"
        style={{ display:'none', background:'none', border:'none', cursor:'pointer', padding:'8px', flexDirection:'column', gap:'5px', zIndex:101 }}>
        <span style={{ display:'block', width:'22px', height:'2px', background:'#0F172A', borderRadius:'2px', transition:'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
        <span style={{ display:'block', width:'22px', height:'2px', background:'#0F172A', borderRadius:'2px', transition:'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
        <span style={{ display:'block', width:'22px', height:'2px', background:'#0F172A', borderRadius:'2px', transition:'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
      </button>

      {/* Mobile menu dropdown */}
      <div style={{
        position:'absolute', top:'68px', left:0, right:0,
        background:'rgba(255,255,255,0.98)', backdropFilter:'blur(16px)',
        borderBottom:'1px solid #E2E8F0', padding: menuOpen ? '1rem 1.5rem' : '0 1.5rem',
        display:'flex', flexDirection:'column', gap:'0',
        boxShadow: menuOpen ? '0 8px 24px rgba(0,0,0,0.08)' : 'none',
        maxHeight: menuOpen ? '400px' : '0',
        overflow:'hidden',
        transition:'all 0.3s ease',
        zIndex:99,
      }}>
        {[
          { to:'/', label:'🏠 Home' },
          { to:'/joy-report', label:'💛 Joy Report' },
          { to:'/dashboard', label:'📅 My Bookings' },
          { to:'/nurse/signup', label:'👩‍⚕️ Join as Nurse' },
        ].map(l => (
          <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
            style={{ padding:'13px 0', fontSize:'0.95rem', fontWeight:500, color:'#374151', borderBottom:'1px solid #F1F5F9', display:'block', transition:'color 0.15s' }}
            onMouseEnter={e => e.target.style.color='#0F766E'}
            onMouseLeave={e => e.target.style.color='#374151'}>
            {l.label}
          </Link>
        ))}
        <div style={{ display:'flex', gap:'10px', marginTop:'1rem', marginBottom:'0.5rem' }}>
          <Link to="/login" className="btn btn-outline" style={{ flex:1, justifyContent:'center' }} onClick={() => setMenuOpen(false)}>Login</Link>
          <Link to="/profile" className="btn btn-primary" style={{ flex:1, justifyContent:'center' }} onClick={() => setMenuOpen(false)}>Find a Nurse</Link>
        </div>
      </div>
    </nav>
  )
}
