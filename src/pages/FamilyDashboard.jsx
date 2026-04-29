import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import caregivers from '../data/caregivers'

const BOOKINGS = [
  { id:1, caregiver_id:1, date:'2025-04-29', time:'09:00', duration:2, total:24, status:'confirmed', notes:'Bring glucose kit' },
  { id:2, caregiver_id:3, date:'2025-04-30', time:'10:00', duration:3, total:45, status:'confirmed', notes:'Post-surgery follow-up' },
  { id:3, caregiver_id:2, date:'2025-05-01', time:'08:30', duration:2, total:20, status:'pending', notes:'' },
]

export default function FamilyDashboard() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('upcoming')

  useEffect(() => {
    const u = localStorage.getItem('familyUser')
    if (u) setUser(JSON.parse(u))
  }, [])

  const bookingsWithCaregiver = BOOKINGS.map(b => ({ ...b, caregiver: caregivers.find(c=>c.id===b.caregiver_id) }))
  const upcoming = bookingsWithCaregiver.filter(b=>b.status==='confirmed')
  const pending = bookingsWithCaregiver.filter(b=>b.status==='pending')

  return (
    <div className="container" style={{ paddingTop:'2rem' }}>
      <div style={{ marginBottom:'2rem' }}>
        <span className="badge badge-teal" style={{ marginBottom:'0.5rem' }}>Family Dashboard</span>
        <h1 className="page-title">Welcome back, {user?.name?.split(' ')[0] || 'Sarah'} 👋</h1>
        <p style={{ color:'#64748B' }}>Manage your care bookings and track your loved one's wellbeing</p>
      </div>

      {/* Quick actions */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:'1rem', marginBottom:'2rem' }}>
        {[
          { icon:'🔍', label:'Find a Nurse', sub:'Book a new visit', link:'/profile', color:'#F0FDFA', border:'#99F6E4' },
          { icon:'💛', label:'Joy Report', sub:'See today\'s summary', link:'/joy-report', color:'#FFFBEB', border:'#FDE68A' },
          { icon:'📅', label:'Schedule', sub:'View all bookings', link:'#', color:'#EFF6FF', border:'#BFDBFE' },
        ].map(a => (
          <Link key={a.label} to={a.link} style={{ background:a.color, border:`1.5px solid ${a.border}`, borderRadius:'12px', padding:'1.25rem', display:'block', textDecoration:'none' }}>
            <div style={{ fontSize:'1.5rem', marginBottom:'6px' }}>{a.icon}</div>
            <div style={{ fontWeight:700, fontSize:'0.95rem', color:'#0F172A', marginBottom:'2px' }}>{a.label}</div>
            <div style={{ fontSize:'0.8rem', color:'#64748B' }}>{a.sub}</div>
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:'1rem', marginBottom:'2rem' }}>
        {[
          { label:'Upcoming visits', val:upcoming.length },
          { label:'Pending requests', val:pending.length },
          { label:'Total spent', val:`$${BOOKINGS.reduce((a,b)=>a+b.total,0)}` },
          { label:'Nurses booked', val:'3' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign:'center' }}>
            <div style={{ fontSize:'0.72rem', color:'#94A3B8', fontWeight:700, letterSpacing:'0.06em', marginBottom:'4px' }}>{s.label.toUpperCase()}</div>
            <div style={{ fontSize:'1.5rem', fontWeight:800, color:'#0F766E' }}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:'4px', background:'#F1F5F9', padding:'4px', borderRadius:'10px', marginBottom:'1.5rem', width:'fit-content' }}>
        {['upcoming','pending','all'].map(t => (
          <button key={t} onClick={()=>setActiveTab(t)} className="btn" style={{ padding:'8px 18px', fontSize:'0.85rem', background:activeTab===t?'#fff':'transparent', color:activeTab===t?'#0F766E':'#64748B', fontWeight:activeTab===t?700:500, boxShadow:activeTab===t?'0 1px 3px rgba(0,0,0,0.1)':'none', border:'none' }}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      {/* Booking cards */}
      <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
        {(activeTab==='upcoming'?upcoming:activeTab==='pending'?pending:bookingsWithCaregiver).map(b => (
          <div key={b.id} className="card" style={{ display:'flex', gap:'1rem', alignItems:'flex-start', flexWrap:'wrap' }}>
            <img src={b.caregiver?.photo} alt={b.caregiver?.name} style={{ width:'56px', height:'56px', borderRadius:'50%', objectFit:'cover', border:'3px solid #E2E8F0' }} />
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'8px' }}>
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'3px' }}>
                    <span style={{ fontWeight:700 }}>{b.caregiver?.name}</span>
                    <span className={`badge ${b.status==='confirmed'?'badge-green':'badge-amber'}`}>{b.status}</span>
                  </div>
                  <div style={{ fontSize:'0.8rem', color:'#64748B' }}>{b.date} · {b.time} · {b.duration} hrs</div>
                  {b.notes && <div style={{ fontSize:'0.8rem', color:'#64748B', marginTop:'2px' }}>Note: {b.notes}</div>}
                  <div style={{ marginTop:'6px', display:'flex', gap:'4px', flexWrap:'wrap' }}>
                    {b.caregiver?.skills.map(s => <span key={s} className="tag" style={{ fontSize:'0.72rem' }}>{s}</span>)}
                  </div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontSize:'1.1rem', fontWeight:800, color:'#0F766E' }}>${b.total}</div>
                </div>
              </div>
              <div style={{ display:'flex', gap:'8px', marginTop:'12px' }}>
                <Link to={`/caregiver/${b.caregiver_id}`} className="btn btn-outline" style={{ padding:'7px 14px', fontSize:'0.8rem' }}>View nurse</Link>
                <Link to="/joy-report" className="btn btn-primary" style={{ padding:'7px 14px', fontSize:'0.8rem' }}>Joy Report 💛</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
