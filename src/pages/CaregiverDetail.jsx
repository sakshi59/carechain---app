import { useParams, Link } from 'react-router-dom'
import caregivers from '../data/caregivers'

const REVIEWS = [
  { name:'Sarah M.', text:'Absolutely wonderful. My mother felt so comfortable and cared for. Would 100% recommend.', date:'April 2025' },
  { name:'David R.', text:'Professional, punctual, and very knowledgeable. A huge relief for our family.', date:'March 2025' },
  { name:'Emma K.', text:'My father looked forward to her visits every day. She goes above and beyond.', date:'March 2025' },
]

function Stars({ r }) {
  return <span className="stars">{'★'.repeat(Math.floor(r))}{'☆'.repeat(5-Math.floor(r))} <span style={{color:'#64748B'}}>{r}</span></span>
}

export default function CaregiverDetail() {
  const { id } = useParams()
  const c = caregivers.find(x => x.id === Number(id))
  if (!c) return <div className="container"><p>Not found.</p></div>

  return (
    <div className="container" style={{ paddingTop:'2.5rem' }}>
      <Link to="/matches" style={{ fontSize:'0.875rem', color:'#0F766E', display:'inline-flex', alignItems:'center', gap:'4px', marginBottom:'1.5rem' }}>← Back to matches</Link>

      <div className="card" style={{ marginBottom:'1.25rem' }}>
        <div style={{ display:'flex', gap:'1.5rem', alignItems:'flex-start', flexWrap:'wrap' }}>
          <img src={c.photo} alt={c.name} style={{ width:'96px', height:'96px', borderRadius:'50%', objectFit:'cover', border:'4px solid #E2E8F0' }} />
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', alignItems:'center', gap:'10px', flexWrap:'wrap', marginBottom:'6px' }}>
              <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'1.75rem', fontWeight:400 }}>{c.name}</h1>
              {c.verified && <span className="badge badge-green">✓ License Verified</span>}
              {!c.available && <span className="badge badge-gray">Currently Unavailable</span>}
            </div>
            <div style={{ fontSize:'0.875rem', color:'#64748B', marginBottom:'6px' }}>Age {c.age} · {c.experience_yrs} years experience · {c.reviews} reviews</div>
            <Stars r={c.rating} />
            <p style={{ marginTop:'1rem', fontSize:'0.95rem', color:'#475569', lineHeight:1.7 }}>{c.bio}</p>
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'1rem', marginBottom:'1.25rem' }}>
        {[{ label:'Hourly Rate', val:`$${c.price_hr}/hr` },{ label:'Experience', val:`${c.experience_yrs} years` },{ label:'Rating', val:`${c.rating} / 5.0` },{ label:'Availability', val:c.available?'Available now':'Unavailable' }].map(m => (
          <div key={m.label} style={{ background:'#F8FAFC', borderRadius:'10px', padding:'1rem', textAlign:'center', border:'1px solid #E2E8F0' }}>
            <div style={{ fontSize:'0.72rem', color:'#94A3B8', fontWeight:700, letterSpacing:'0.06em', marginBottom:'4px' }}>{m.label.toUpperCase()}</div>
            <div style={{ fontSize:'1.2rem', fontWeight:800, color:'#0F766E' }}>{m.val}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom:'1.25rem' }}>
        <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>Skills & Specializations</h3>
        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
          {c.skills.map(s => <span key={s} className="tag" style={{ fontSize:'0.85rem', padding:'5px 14px' }}>{s}</span>)}
        </div>
      </div>

      {c.verified && (
        <div className="card" style={{ marginBottom:'1.25rem', border:'1.5px solid #99F6E4', background:'#F0FDFA' }}>
          <h3 style={{ fontWeight:700, marginBottom:'0.75rem', color:'#0F766E' }}>🔒 Blockchain Verification</h3>
          <p style={{ fontSize:'0.875rem', color:'#475569', lineHeight:1.6, marginBottom:'0.75rem' }}>
            This caregiver's license has been verified and recorded on the Polygon blockchain.
          </p>
          <div style={{ fontFamily:'monospace', fontSize:'0.75rem', background:'#fff', padding:'10px 14px', borderRadius:'8px', color:'#64748B', wordBreak:'break-all' }}>
            Tx Hash: 0x3f4a8c...b291e7 · Polygon Amoy Testnet · Verified April 2025
          </div>
        </div>
      )}

      <div className="card" style={{ marginBottom:'2rem' }}>
        <h3 style={{ fontWeight:700, marginBottom:'1rem' }}>Family Reviews</h3>
        {REVIEWS.map((r,i) => (
          <div key={i} style={{ paddingBottom:i<REVIEWS.length-1?'1rem':0, borderBottom:i<REVIEWS.length-1?'1px solid #F1F5F9':'none', marginBottom:i<REVIEWS.length-1?'1rem':0 }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'4px' }}>
              <span style={{ fontWeight:700, fontSize:'0.875rem' }}>{r.name}</span>
              <span style={{ fontSize:'0.78rem', color:'#94A3B8' }}>{r.date}</span>
            </div>
            <div className="stars" style={{ fontSize:'0.75rem', marginBottom:'4px' }}>★★★★★</div>
            <p style={{ fontSize:'0.875rem', color:'#475569', lineHeight:1.6 }}>{r.text}</p>
          </div>
        ))}
      </div>

      {c.available && <Link to={`/book/${c.id}`} className="btn btn-primary btn-lg btn-block">Book {c.name} →</Link>}
    </div>
  )
}
