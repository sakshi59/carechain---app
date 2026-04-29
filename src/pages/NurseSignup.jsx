import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SKILLS = ['Diabetes','Dementia','Mobility Issues','Cardiac Care','Wound Care','Medication Management','Basic Care','Meal Preparation','Companionship','Hygiene Assistance','Physiotherapy','Stroke Recovery']

export default function NurseSignup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', phone:'', age:'', experience:'', price:'', bio:'', skills:[], password:'', confirm:'' })
  const [licenseFile, setLicenseFile] = useState(null)
  const [error, setError] = useState('')
  const [step, setStep] = useState(1)

  function toggleSkill(s) {
    setForm(f => ({ ...f, skills: f.skills.includes(s) ? f.skills.filter(x=>x!==s) : [...f.skills,s] }))
  }

  function handleNext(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) { setError('Please fill in all required fields.'); return }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return }
    setError(''); setStep(2)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (form.skills.length === 0) { setError('Please select at least one skill.'); return }
    if (!form.experience || !form.price) { setError('Please fill in experience and price.'); return }
    localStorage.setItem('nurseUser', JSON.stringify({ ...form, verified: false, available: true }))
    navigate('/nurse/dashboard')
  }

  return (
    <div className="container-sm" style={{ paddingTop:'2.5rem' }}>
      <div style={{ textAlign:'center', marginBottom:'2rem' }}>
        <span className="badge badge-teal" style={{ marginBottom:'0.75rem' }}>Nurse Account</span>
        <h1 className="page-title" style={{ textAlign:'center' }}>Join as a Caregiver</h1>
        <p style={{ color:'#64748B', fontSize:'0.95rem' }}>Register to start receiving care requests from families</p>
      </div>

      {/* Step indicator */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginBottom:'2rem' }}>
        {[1,2].map(s => (
          <div key={s} style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <div style={{ width:'28px', height:'28px', borderRadius:'50%', background:step>=s?'#0F766E':'#E2E8F0', color:step>=s?'#fff':'#94A3B8', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', fontWeight:700 }}>{s}</div>
            {s < 2 && <div style={{ width:'40px', height:'2px', background:step>s?'#0F766E':'#E2E8F0' }} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="card">
          <p style={{ fontWeight:700, marginBottom:'1.25rem', color:'#374151' }}>Personal details</p>
          <form onSubmit={handleNext}>
            <div className="form-group">
              <label className="form-label">Full name <span style={{color:'#EF4444'}}>*</span></label>
              <input className="form-input" placeholder="e.g. Emily Johnson" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div className="form-group">
                <label className="form-label">Email <span style={{color:'#EF4444'}}>*</span></label>
                <input className="form-input" type="email" placeholder="nurse@email.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" type="tel" placeholder="+1 234 567 8900" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} />
              </div>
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
            <button type="submit" className="btn btn-primary btn-lg btn-block">Next: Professional details →</button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <p style={{ fontWeight:700, marginBottom:'1.25rem', color:'#374151' }}>Professional details</p>
          <form onSubmit={handleSubmit}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'1rem' }}>
              <div className="form-group">
                <label className="form-label">Age</label>
                <input className="form-input" type="number" placeholder="28" min="18" max="70" value={form.age} onChange={e=>setForm(f=>({...f,age:e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Experience (yrs) <span style={{color:'#EF4444'}}>*</span></label>
                <input className="form-input" type="number" placeholder="5" min="0" value={form.experience} onChange={e=>setForm(f=>({...f,experience:e.target.value}))} required />
              </div>
              <div className="form-group">
                <label className="form-label">Price ($/hr) <span style={{color:'#EF4444'}}>*</span></label>
                <input className="form-input" type="number" placeholder="12" min="5" value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Bio</label>
              <textarea className="form-input" rows={3} placeholder="Describe your experience and approach to elder care..." value={form.bio} onChange={e=>setForm(f=>({...f,bio:e.target.value}))} style={{ resize:'vertical' }} />
            </div>

            <div className="form-group">
              <label className="form-label">Skills & specializations <span style={{color:'#EF4444'}}>*</span></label>
              <p className="form-hint" style={{ marginBottom:'10px' }}>Select all that apply</p>
              <div className="checkbox-grid">
                {SKILLS.map(s => (
                  <div key={s} className={`checkbox-item ${form.skills.includes(s)?'checked':''}`} onClick={()=>toggleSkill(s)}>
                    <input type="checkbox" readOnly checked={form.skills.includes(s)} />
                    <label>{s}</label>
                  </div>
                ))}
              </div>
              {form.skills.length > 0 && (
                <div style={{ marginTop:'10px', display:'flex', flexWrap:'wrap', gap:'6px' }}>
                  {form.skills.map(s => <span key={s} className="tag">{s}</span>)}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Upload license / certificate</label>
              <div style={{ border:'2px dashed #E2E8F0', borderRadius:'8px', padding:'1.5rem', textAlign:'center', cursor:'pointer', background:'#F8FAFC' }}
                onClick={()=>document.getElementById('licenseInput').click()}>
                <input id="licenseInput" type="file" style={{ display:'none' }} accept=".pdf,.jpg,.png" onChange={e=>setLicenseFile(e.target.files[0])} />
                {licenseFile ? (
                  <p style={{ color:'#0F766E', fontWeight:600, fontSize:'0.875rem' }}>✓ {licenseFile.name}</p>
                ) : (
                  <>
                    <p style={{ fontSize:'1.5rem', marginBottom:'6px' }}>📄</p>
                    <p style={{ fontSize:'0.875rem', color:'#64748B' }}>Click to upload PDF, JPG, or PNG</p>
                    <p className="form-hint">Your license will be verified before your profile goes live</p>
                  </>
                )}
              </div>
            </div>

            {error && <p style={{ color:'#DC2626', fontSize:'0.875rem', marginBottom:'1rem', background:'#FEE2E2', padding:'10px 14px', borderRadius:'8px' }}>{error}</p>}

            <div style={{ display:'flex', gap:'10px' }}>
              <button type="button" className="btn btn-outline" style={{ flex:1 }} onClick={()=>{setStep(1);setError('')}}>← Back</button>
              <button type="submit" className="btn btn-primary" style={{ flex:2 }}>Submit application →</button>
            </div>
          </form>
        </div>
      )}

      <div className="divider" />
      <p style={{ textAlign:'center', fontSize:'0.875rem', color:'#64748B' }}>
        Already registered? <Link to="/nurse/login" style={{ color:'#0F766E', fontWeight:600 }}>Nurse login →</Link>
      </p>
    </div>
  )
}
