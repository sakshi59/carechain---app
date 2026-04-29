import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const BOOKINGS = [
  { id:1, family:'Sarah Mitchell', senior:'Robert Mitchell', date:'2025-04-29', time:'09:00', duration:2, total:24, status:'confirmed', conditions:['Diabetes','Medication Management'] },
  { id:2, family:'David Thompson', senior:'Margaret Thompson', date:'2025-04-30', time:'10:00', duration:3, total:36, status:'confirmed', conditions:['Dementia','Basic Care'] },
  { id:3, family:'Emma Wilson', senior:'Harold Wilson', date:'2025-05-01', time:'08:30', duration:4, total:48, status:'pending', conditions:['Mobility Issues','Physiotherapy'] },
]

export default function NurseDashboard() {
  const [nurse, setNurse] = useState(null)
  const [available, setAvailable] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const n = localStorage.getItem('nurseUser')
    if (n) setNurse(JSON.parse(n))
  }, [])

  const confirmed = BOOKINGS.filter(b=>b.status==='confirmed')
  const pending = BOOKINGS.filter(b=>b.status==='pending')

  return (
    <div className="container" style={{ paddingTop:'2rem' }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'1rem', marginBottom:'2rem' }}>
        <div>
          <span className="badge badge-teal" style={{ marginBottom:'0.5rem' }}>Nurse Portal</span>
          <h1 className="page-title">Welcome, {nurse?.name || 'Nurse'} 👋</h1>
          <p style={{ color:'#64748B', fontSize:'0.9rem' }}>Manage your availability and upcoming visits</p>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'10px', background:'#fff', padding:'10px 16px', borderRadius:'10px', border:'1px solid #E2E8F0' }}>
          <span style={{ fontSize:'0.875rem', fontWeight:600, color:'#374151' }}>Available for bookings</span>
          <div onClick={()=>setAvailable(a=>!a)} style={{ width:'44px', height:'24px', borderRadius:'12px', background:available?'#0F766E':'#CBD5E1', cursor:'pointer', position:'relative', transition:'background 0.2s' }}>
            <div style={{ width:'18px', height:'18px', borderRadius:'50%', background:'#fff', position:'absolute', top:'3px', left:available?'23px':'3px', transition:'left 0.2s', boxShadow:'0 1px 3px rgba(0,0,0,0.2)' }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'1rem', marginBottom:'2rem' }}>
        {[
          { label:'Confirmed visits', val:confirmed.length, color:'#0F766E', bg:'#F0FDFA' },
          { label:'Pending requests', val:pending.length, color:'#92400E', bg:'#FEF3C7' },
          { label:'Total earnings', val:`$${BOOKINGS.filter(b=>b.status==='confirmed').reduce((a,b)=>a+b.total,0)}`, color:'#0F766E', bg:'#F0FDFA' },
          { label:'This week', val:'3 visits', color:'#1E40AF', bg:'#EFF6FF' },
        ].map(s => (
          <div key={s.label} style={{ background:s.bg, borderRadius:'10px', padding:'1rem', border:'1px solid #E2E8F0' }}>
            <div style={{ fontSize:'0.72rem', color:'#94A3B8', fontWeight:700, letterSpacing:'0.06em', marginBottom:'4px' }}>{s.label.toUpperCase()}</div>
            <div style={{ fontSize:'1.5rem', fontWeight:800, color:s.color }}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:'4px', background:'#F1F5F9', padding:'4px', borderRadius:'10px', marginBottom:'1.5rem', width:'fit-content' }}>
        {['overview','bookings','profile'].map(t => (
          <button key={t} onClick={()=>setActiveTab(t)} className="btn" style={{ padding:'8px 18px', fontSize:'0.85rem', background:activeTab===t?'#fff':'transparent', color:activeTab===t?'#0F766E':'#64748B', fontWeight:activeTab===t?700:500, boxShadow:activeTab===t?'0 1px 3px rgba(0,0,0,0.1)':'none', border:'none' }}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {activeTab==='overview' && (
        <div>
          <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>Upcoming visits</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
            {BOOKINGS.map(b => (
              <div key={b.id} className="card" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'4px' }}>
                    <span style={{ fontWeight:700 }}>{b.senior}</span>
                    <span className={`badge ${b.status==='confirmed'?'badge-green':'badge-amber'}`}>{b.status}</span>
                  </div>
                  <div style={{ fontSize:'0.8rem', color:'#64748B' }}>Family: {b.family}</div>
                  <div style={{ fontSize:'0.8rem', color:'#64748B' }}>{b.date} · {b.time} · {b.duration} hrs</div>
                  <div style={{ marginTop:'6px', display:'flex', gap:'4px', flexWrap:'wrap' }}>
                    {b.conditions.map(c => <span key={c} className="tag" style={{ fontSize:'0.72rem' }}>{c}</span>)}
                  </div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontSize:'1.25rem', fontWeight:800, color:'#0F766E' }}>${b.total}</div>
                  <div style={{ fontSize:'0.75rem', color:'#94A3B8' }}>{b.duration} hrs</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bookings tab */}
      {activeTab==='bookings' && (
        <div>
          <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>All bookings</h3>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' }}>
              <thead>
                <tr style={{ background:'#F8FAFC', borderBottom:'2px solid #E2E8F0' }}>
                  {['Senior','Family','Date','Time','Duration','Total','Status'].map(h => (
                    <th key={h} style={{ padding:'10px 14px', textAlign:'left', fontWeight:700, color:'#374151', whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BOOKINGS.map((b,i) => (
                  <tr key={b.id} style={{ borderBottom:'1px solid #F1F5F9', background:i%2===0?'#fff':'#F8FAFC' }}>
                    <td style={{ padding:'10px 14px', fontWeight:600 }}>{b.senior}</td>
                    <td style={{ padding:'10px 14px', color:'#64748B' }}>{b.family}</td>
                    <td style={{ padding:'10px 14px', color:'#64748B' }}>{b.date}</td>
                    <td style={{ padding:'10px 14px', color:'#64748B' }}>{b.time}</td>
                    <td style={{ padding:'10px 14px', color:'#64748B' }}>{b.duration}h</td>
                    <td style={{ padding:'10px 14px', fontWeight:700, color:'#0F766E' }}>${b.total}</td>
                    <td style={{ padding:'10px 14px' }}><span className={`badge ${b.status==='confirmed'?'badge-green':'badge-amber'}`}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Profile tab */}
      {activeTab==='profile' && (
        <div>
          <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>My profile</h3>
          <div className="card" style={{ marginBottom:'1rem' }}>
            <div style={{ display:'flex', gap:'1rem', alignItems:'center', marginBottom:'1.25rem' }}>
              <div style={{ width:'64px', height:'64px', borderRadius:'50%', background:'#CCFBF1', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', fontWeight:800, color:'#0F766E' }}>
                {(nurse?.name||'N').charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight:700, fontSize:'1.1rem' }}>{nurse?.name || 'Your Name'}</div>
                <div style={{ fontSize:'0.875rem', color:'#64748B' }}>{nurse?.email}</div>
                <span className="badge badge-amber" style={{ marginTop:'4px' }}>⏳ Verification pending</span>
              </div>
            </div>
            <div className="divider" />
            <p style={{ fontSize:'0.875rem', color:'#475569', lineHeight:1.6, padding:'0.5rem 0' }}>
              Your profile is under review. Our team will verify your license within 24 hours. Once verified, you'll appear in search results for families.
            </p>
          </div>
          <div className="card" style={{ border:'1.5px solid #99F6E4', background:'#F0FDFA' }}>
            <h4 style={{ fontWeight:700, color:'#0F766E', marginBottom:'0.5rem' }}>🔒 License Verification</h4>
            <p style={{ fontSize:'0.875rem', color:'#475569', lineHeight:1.6 }}>Once verified, your profile will show a blockchain-verified badge. Your license hash will be recorded on the Polygon testnet for permanent transparency.</p>
          </div>
        </div>
      )}
    </div>
  )
}
