import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import caregivers from '../data/caregivers'

function matchScore(needs, skills) {
  if (!needs || needs.length === 0) return 0
  const n = needs.map(x=>x.toLowerCase())
  const s = skills.map(x=>x.toLowerCase())
  const matched = n.filter(ni => s.some(si => si.includes(ni) || ni.includes(si)))
  return Math.round((matched.length / n.length) * 100)
}

function Stars({ r }) {
  return <span className="stars">{'★'.repeat(Math.floor(r))}{'☆'.repeat(5-Math.floor(r))} <span style={{color:'#64748B',fontSize:'0.8rem'}}>{r}</span></span>
}

export default function Matches() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [results, setResults] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const saved = localStorage.getItem('seniorProfile')
    if (!saved) { navigate('/profile'); return }
    const p = JSON.parse(saved)
    setProfile(p)
    const scored = caregivers.map(c => ({ ...c, score: matchScore(p.conditions, c.skills) })).sort((a,b)=>b.score-a.score)
    setResults(scored)
  }, [])

  const filtered = results.filter(c => {
    if (filter==='verified') return c.verified
    if (filter==='available') return c.available
    return true
  })

  if (!profile) return null

  return (
    <div className="container" style={{ paddingTop:'2.5rem' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'1rem', marginBottom:'0.5rem' }}>
        <div>
          <span className="badge badge-teal" style={{ marginBottom:'0.5rem' }}>Step 2 of 3</span>
          <h1 className="page-title">Best matches for {profile.seniorName}</h1>
          <p className="page-sub" style={{ marginBottom:'0' }}>Sorted by AI compatibility score</p>
        </div>
        <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', alignSelf:'flex-end' }}>
          {['all','verified','available'].map(f => (
            <button key={f} onClick={()=>setFilter(f)} className="btn" style={{ padding:'7px 14px', fontSize:'0.8rem', background:filter===f?'#0F766E':'#fff', color:filter===f?'#fff':'#64748B', border:'1.5px solid #E2E8F0' }}>
              {f.charAt(0).toUpperCase()+f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'2rem' }}>
        {profile.conditions.map(c => <span key={c} className="tag">{c}</span>)}
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
        {filtered.map((c,i) => (
          <div key={c.id} className="card" style={{ display:'flex', gap:'1.25rem', alignItems:'flex-start', opacity:c.available?1:0.65 }}>
            <img src={c.photo} alt={c.name} style={{ width:'72px', height:'72px', borderRadius:'50%', objectFit:'cover', flexShrink:0, border:'3px solid #E2E8F0' }} />
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'1rem' }}>
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap', marginBottom:'3px' }}>
                    <h3 style={{ fontSize:'1rem', fontWeight:700 }}>{c.name}</h3>
                    {c.verified && <span className="badge badge-green">✓ Verified</span>}
                    {!c.available && <span className="badge badge-gray">Unavailable</span>}
                    {i===0 && <span className="badge badge-amber">⭐ Best Match</span>}
                  </div>
                  <div style={{ fontSize:'0.8rem', color:'#64748B', marginBottom:'3px' }}>{c.experience_yrs} yrs · ${c.price_hr}/hr · {c.reviews} reviews</div>
                  <Stars r={c.rating} />
                </div>
                <div className="score-ring">
                  <span className="num">{c.score}%</span>
                  <span className="lbl">match</span>
                </div>
              </div>
              <p style={{ fontSize:'0.85rem', color:'#475569', margin:'10px 0', lineHeight:1.6 }}>{c.bio}</p>
              <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'12px' }}>
                {c.skills.map(s => <span key={s} className="tag">{s}</span>)}
              </div>
              <div style={{ display:'flex', gap:'8px' }}>
                <Link to={`/caregiver/${c.id}`} className="btn btn-outline" style={{ padding:'8px 16px', fontSize:'0.85rem' }}>View Profile</Link>
                {c.available && <Link to={`/book/${c.id}`} className="btn btn-primary" style={{ padding:'8px 16px', fontSize:'0.85rem' }}>Book Now</Link>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
