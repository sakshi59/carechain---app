import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const loc = useLocation()
  const isNurse = loc.pathname.startsWith('/nurse')

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">⛓ Care<span>Chain</span></Link>
      <div className="navbar-links">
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
    </nav>
  )
}
