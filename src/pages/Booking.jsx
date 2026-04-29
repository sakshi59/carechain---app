import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import caregivers from '../data/caregivers'

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const c = caregivers.find(x => x.id === Number(id))
  const [form, setForm] = useState({ date:'', time:'', duration:'2', notes:'' })
  const [error, setError] = useState('')

  if (!c) return <div className="container"><p>Not found.</p></div>

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.date || !form.time) { setError('Please select a date and time.'); return }
    localStorage.setItem('lastBooking', JSON.stringify({ ...form, caregiver:c }))
    navigate('/confirmation')
  }

  const total = Number(form.duration) * c.price_hr

  return (
    <div className="container-sm" style={{ paddingTop:'2.5rem' }}>
      <Link to={`/caregiver/${c.id}`} style={{ fontSize:'0.875rem', color:'#0F766E', display:'inline-flex', alignItems:'center', gap:'4px', marginBottom:'1.5rem' }}>← Back to profile</Link>
      <span className="badge badge-teal" style={{ marginBottom:'0.75rem', display:'block', width:'fit-content' }}>Step 3 of 3</span>
      <h1 className="page-title">Book {c.name}</h1>
      <p className="page-sub">Select your preferred date and time for the home visit</p>

      <div className="card" style={{ marginBottom:'1.25rem', display:'flex', gap:'1rem', alignItems:'center' }}>
        <img src={c.photo} alt={c.name} style={{ width:'52px', height:'52px', borderRadius:'50%', objectFit:'cover' }} />
        <div>
          <div style={{ fontWeight:700 }}>{c.name}</div>
          <div style={{ fontSize:'0.85rem', color:'#64748B' }}>{c.experience_yrs} yrs exp · ${c.price_hr}/hr</div>
        </div>
        {c.verified && <span className="badge badge-green" style={{ marginLeft:'auto' }}>✓ Verified</span>}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom:'1.25rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem' }}>
            <div className="form-group" style={{ marginBottom:0 }}>
              <label className="form-label">Visit date</label>
              <input type="date" className="form-input" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={e=>setForm(f=>({...f,date:e.target.value}))} required />
            </div>
            <div className="form-group" style={{ marginBottom:0 }}>
              <label className="form-label">Start time</label>
              <input type="time" className="form-input" value={form.time} onChange={e=>setForm(f=>({...f,time:e.target.value}))} required />
            </div>
          </div>
          <div className="form-group" style={{ marginBottom:0 }}>
            <label className="form-label">Duration</label>
            <select className="form-input" value={form.duration} onChange={e=>setForm(f=>({...f,duration:e.target.value}))}>
              {[1,2,3,4,6,8].map(h => <option key={h} value={h}>{h} hour{h>1?'s':''}</option>)}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Notes for nurse <span style={{color:'#94A3B8',fontWeight:400}}>(optional)</span></label>
          <textarea className="form-input" rows={3} placeholder="e.g. Needs help with morning medication..." value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} style={{ resize:'vertical' }} />
        </div>

        <div className="card" style={{ marginBottom:'1.5rem', background:'#F8FAFC' }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.875rem', color:'#64748B', marginBottom:'8px' }}>
            <span>${c.price_hr}/hr × {form.duration} hours</span><span>${total}</span>
          </div>
          <div className="divider" style={{ margin:'8px 0' }} />
          <div style={{ display:'flex', justifyContent:'space-between', fontWeight:800, fontSize:'1.1rem' }}>
            <span>Total</span><span style={{ color:'#0F766E' }}>${total}</span>
          </div>
        </div>

        {error && <p style={{ color:'#DC2626', fontSize:'0.875rem', marginBottom:'1rem' }}>{error}</p>}
        <button type="submit" className="btn btn-primary btn-lg btn-block">Confirm Booking →</button>
      </form>
    </div>
  )
}
