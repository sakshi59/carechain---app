import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function FamilySignup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', phone:'', password:'', confirm:'' })
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) { setError('Please fill in all required fields.'); return }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    localStorage.setItem('familyUser', JSON.stringify({ name: form.name, email: form.email, phone: form.phone }))
    navigate('/profile')
  }

  return (
    <div className="container-sm" style={{ paddingTop:'3rem' }}>
      <div style={{ textAlign:'center', marginBottom:'2rem' }}>
        <span className="badge badge-teal" style={{ marginBottom:'0.75rem' }}>Family Account</span>
        <h1 className="page-title" style={{ textAlign:'center' }}>Create your account</h1>
        <p style={{ color:'#64748B', fontSize:'0.95rem' }}>Find and book verified nurses for your loved one</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full name <span style={{color:'#EF4444'}}>*</span></label>
            <input className="form-input" placeholder="e.g. Sarah Mitchell" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Email address <span style={{color:'#EF4444'}}>*</span></label>
            <input className="form-input" type="email" placeholder="sarah@example.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Phone number <span style={{color:'#94A3B8',fontWeight:400}}>(optional)</span></label>
            <input className="form-input" type="tel" placeholder="+1 234 567 8900" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} />
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
            <div className="form-group">
              <label className="form-label">Password <span style={{color:'#EF4444'}}>*</span></label>
              <input className="form-input" type="password" placeholder="Min 6 characters" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} required />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm password <span style={{color:'#EF4444'}}>*</span></label>
              <input className="form-input" type="password" placeholder="Repeat password" value={form.confirm} onChange={e=>setForm(f=>({...f,confirm:e.target.value}))} required />
            </div>
          </div>

          {error && <p style={{ color:'#DC2626', fontSize:'0.875rem', marginBottom:'1rem', background:'#FEE2E2', padding:'10px 14px', borderRadius:'8px' }}>{error}</p>}

          <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginBottom:'1rem' }}>
            Create account →
          </button>

          <p style={{ textAlign:'center', fontSize:'0.875rem', color:'#64748B' }}>
            Already have an account? <Link to="/login" style={{ color:'#0F766E', fontWeight:600 }}>Sign in</Link>
          </p>
        </form>
      </div>

      <div className="divider" />
      <p style={{ textAlign:'center', fontSize:'0.875rem', color:'#64748B' }}>
        Are you a nurse? <Link to="/nurse/signup" style={{ color:'#0F766E', fontWeight:600 }}>Register as a caregiver →</Link>
      </p>
    </div>
  )
}
