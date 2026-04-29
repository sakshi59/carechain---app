import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function NurseLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.password) { setError('Please enter your email and password.'); return }
    localStorage.setItem('nurseUser', JSON.stringify({ name:'Emily Johnson', email: form.email, verified:true, available:true }))
    navigate('/nurse/dashboard')
  }

  return (
    <div className="container-sm" style={{ paddingTop:'4rem' }}>
      <div style={{ textAlign:'center', marginBottom:'2rem' }}>
        <span className="badge badge-teal" style={{ marginBottom:'0.75rem' }}>Nurse Portal</span>
        <h1 className="page-title" style={{ textAlign:'center' }}>Nurse Sign In</h1>
        <p style={{ color:'#64748B', fontSize:'0.95rem' }}>Manage your profile, availability and bookings</p>
      </div>

      <div className="card" style={{ marginBottom:'1rem' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email address</label>
            <input className="form-input" type="email" placeholder="nurse@email.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="Enter your password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} required />
          </div>
          {error && <p style={{ color:'#DC2626', fontSize:'0.875rem', marginBottom:'1rem', background:'#FEE2E2', padding:'10px 14px', borderRadius:'8px' }}>{error}</p>}
          <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginBottom:'1rem' }}>Sign in →</button>
          <p style={{ textAlign:'center', fontSize:'0.875rem', color:'#64748B' }}>
            Not registered yet? <Link to="/nurse/signup" style={{ color:'#0F766E', fontWeight:600 }}>Join as a nurse</Link>
          </p>
        </form>
      </div>

      <div style={{ padding:'1rem', background:'#F0FDFA', borderRadius:'10px', border:'1px solid #99F6E4', marginBottom:'1rem' }}>
        <p style={{ fontSize:'0.8rem', color:'#0F766E', textAlign:'center', fontWeight:500 }}>Demo: enter any email + password to sign in</p>
      </div>

      <div className="divider" />
      <p style={{ textAlign:'center', fontSize:'0.875rem', color:'#64748B' }}>
        Are you a family? <Link to="/login" style={{ color:'#0F766E', fontWeight:600 }}>Family login →</Link>
      </p>
    </div>
  )
}
