import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Confirmation() {
  const [booking, setBooking] = useState(null)
  useEffect(() => { const b = localStorage.getItem('lastBooking'); if(b) setBooking(JSON.parse(b)) }, [])
  const c = booking?.caregiver

  return (
    <div className="container-sm" style={{ paddingTop:'4rem', textAlign:'center' }}>
      <div style={{ width:'72px', height:'72px', background:'#DCFCE7', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', fontSize:'2rem' }}>✓</div>
      <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'2rem', fontWeight:400, marginBottom:'0.75rem' }}>Booking confirmed!</h1>
      <p style={{ color:'#64748B', marginBottom:'2rem', lineHeight:1.6 }}>Your nurse has been notified and will arrive at the scheduled time.</p>

      {booking && c && (
        <div className="card" style={{ textAlign:'left', marginBottom:'2rem' }}>
          <div style={{ display:'flex', gap:'1rem', alignItems:'center', marginBottom:'1.25rem' }}>
            <img src={c.photo} alt={c.name} style={{ width:'52px', height:'52px', borderRadius:'50%', objectFit:'cover' }} />
            <div>
              <div style={{ fontWeight:700 }}>{c.name}</div>
              <span className="badge badge-green">✓ Verified nurse</span>
            </div>
          </div>
          <div className="divider" />
          {[
            { label:'Date', val:new Date(booking.date).toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}) },
            { label:'Time', val:booking.time },
            { label:'Duration', val:`${booking.duration} hour${booking.duration>1?'s':''}` },
            { label:'Total', val:`$${Number(booking.duration)*c.price_hr}` },
          ].map(r => (
            <div key={r.label} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #F1F5F9', fontSize:'0.875rem' }}>
              <span style={{ color:'#64748B' }}>{r.label}</span>
              <span style={{ fontWeight:700 }}>{r.val}</span>
            </div>
          ))}
          {booking.notes && <div style={{ marginTop:'1rem', padding:'10px 14px', background:'#F8FAFC', borderRadius:'8px', fontSize:'0.85rem', color:'#475569' }}><strong>Notes:</strong> {booking.notes}</div>}
        </div>
      )}

      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
        <Link to="/joy-report" className="btn btn-primary btn-lg">View Daily Joy Report 💛</Link>
        <Link to="/" className="btn btn-outline btn-lg">Back to Home</Link>
      </div>
    </div>
  )
}
