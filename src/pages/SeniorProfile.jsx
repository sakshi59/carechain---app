import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CONDITIONS = ['Diabetes','Dementia','Mobility Issues','Cardiac Care','Wound Care','Medication Management','Basic Care','Meal Preparation','Companionship','Hygiene Assistance','Physiotherapy','Stroke Recovery']

export default function SeniorProfile() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ familyName:'', seniorName:'', seniorAge:'', conditions:[] })
  const [error, setError] = useState('')

  function toggle(c) {
    setForm(f => ({ ...f, conditions: f.conditions.includes(c) ? f.conditions.filter(x=>x!==c) : [...f.conditions,c] }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.seniorName || !form.seniorAge || form.conditions.length === 0) {
      setError('Please fill in all fields and select at least one condition.')
      return
    }
    localStorage.setItem('seniorProfile', JSON.stringify(form))
    navigate('/matches')
  }

  return (
    <div className="container-sm" style={{ paddingTop:'3rem' }}>
      <span className="badge badge-teal" style={{ marginBottom:'0.75rem' }}>Step 1 of 3</span>
      <h1 className="page-title">Tell us about your senior</h1>
      <p className="page-sub">This helps our AI find the most compatible nurses for their specific needs.</p>

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom:'1rem' }}>
          <div className="form-group" style={{ marginBottom:0 }}>
            <label className="form-label">Your name</label>
            <input className="form-input" placeholder="e.g. Sarah Mitchell" value={form.familyName} onChange={e=>setForm(f=>({...f,familyName:e.target.value}))} />
          </div>
        </div>

        <div className="card" style={{ marginBottom:'1rem' }}>
          <p style={{ fontSize:'0.875rem', fontWeight:700, marginBottom:'1rem', color:'#374151' }}>Senior's details</p>
          <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:'1rem' }}>
            <div className="form-group" style={{ marginBottom:0 }}>
              <label className="form-label">Senior's name</label>
              <input className="form-input" placeholder="e.g. Robert Mitchell" value={form.seniorName} onChange={e=>setForm(f=>({...f,seniorName:e.target.value}))} required />
            </div>
            <div className="form-group" style={{ marginBottom:0 }}>
              <label className="form-label">Age</label>
              <input className="form-input" type="number" placeholder="72" min="50" max="110" value={form.seniorAge} onChange={e=>setForm(f=>({...f,seniorAge:e.target.value}))} required />
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom:'1.5rem' }}>
          <p style={{ fontSize:'0.875rem', fontWeight:700, marginBottom:'0.25rem', color:'#374151' }}>Medical conditions & care needs</p>
          <p className="form-hint" style={{ marginBottom:'1rem' }}>Select all that apply — this powers the AI matching</p>
          <div className="checkbox-grid">
            {CONDITIONS.map(c => (
              <div key={c} className={`checkbox-item ${form.conditions.includes(c)?'checked':''}`} onClick={()=>toggle(c)}>
                <input type="checkbox" readOnly checked={form.conditions.includes(c)} />
                <label>{c}</label>
              </div>
            ))}
          </div>
          {form.conditions.length > 0 && (
            <div style={{ marginTop:'1rem', display:'flex', flexWrap:'wrap', gap:'6px' }}>
              {form.conditions.map(c => <span key={c} className="tag">{c}</span>)}
            </div>
          )}
        </div>

        {error && <p style={{ color:'#DC2626', fontSize:'0.875rem', marginBottom:'1rem' }}>{error}</p>}
        <button type="submit" className="btn btn-primary btn-lg btn-block">Find my matches →</button>
      </form>
    </div>
  )
}
