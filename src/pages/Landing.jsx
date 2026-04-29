import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

const NURSES = [
  { name:'Sarah Johnson', role:'Diabetes & Wound Care', rating:'4.9', img:'https://randomuser.me/api/portraits/women/44.jpg', verified:true },
  { name:'Emily Williams', role:'Dementia Specialist', rating:'4.7', img:'https://randomuser.me/api/portraits/women/68.jpg', verified:true },
  { name:'Rachel Davis', role:'Cardiac Care Expert', rating:'5.0', img:'https://randomuser.me/api/portraits/women/26.jpg', verified:true },
  { name:'Patricia Brown', role:'Complex Care Nurse', rating:'4.8', img:'https://randomuser.me/api/portraits/women/12.jpg', verified:true },
  { name:'Lisa Anderson', role:'Medication & Wound', rating:'4.7', img:'https://randomuser.me/api/portraits/women/21.jpg', verified:true },
  { name:'Sandra Wilson', role:'Neuro & Cardiac', rating:'4.9', img:'https://randomuser.me/api/portraits/women/47.jpg', verified:true },
]

export default function Landing() {
  const [stepsRef, stepsInView] = useInView()
  const [featRef, featInView]   = useInView()
  const [nursesRef, nursesInView] = useInView()
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const h = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <div>
      {/* ─── HERO ─────────────────────────────── */}
      <section style={{ position:'relative', overflow:'hidden', minHeight:'92vh', display:'flex', alignItems:'center', background:'linear-gradient(160deg,#f0fdfa 0%,#e0f2fe 55%,#f0fdf4 100%)', padding:'5rem 1.5rem 4rem' }}>

        {/* Background blobs */}
        <div style={{ position:'absolute', top:'-100px', right:'-100px', width:'500px', height:'500px', borderRadius:'50%', background:'radial-gradient(circle,rgba(15,118,110,0.1) 0%,transparent 70%)', animation:'blob 9s ease-in-out infinite', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:'-80px', left:'-80px', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle,rgba(56,189,248,0.08) 0%,transparent 70%)', animation:'blob 11s ease-in-out infinite reverse', pointerEvents:'none' }} />

        <div style={{ maxWidth:'1100px', margin:'0 auto', width:'100%', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center' }}>

          {/* Left — text */}
          <div>
            <div className="animate-fade-up" style={{ marginBottom:'1.5rem' }}>
              <span className="badge badge-teal" style={{ fontSize:'0.8rem', padding:'6px 16px' }}>🔒 Blockchain-Verified Caregivers</span>
            </div>
            <h1 className="animate-fade-up delay-1" style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(2.2rem,4.5vw,3.5rem)', fontWeight:400, color:'#0F172A', lineHeight:1.15, marginBottom:'1.5rem' }}>
              Trusted care for<br/>your <span className="gradient-text">loved ones</span><br/>at home
            </h1>
            <p className="animate-fade-up delay-2" style={{ fontSize:'1.05rem', color:'#475569', lineHeight:1.8, marginBottom:'2.5rem' }}>
              CareChain connects families to verified, background-checked nurses — matched to your senior's exact medical needs using AI.
            </p>
            <div className="animate-fade-up delay-3" style={{ display:'flex', gap:'1rem', flexWrap:'wrap', marginBottom:'2rem' }}>
              <Link to="/profile" className="btn btn-primary btn-lg">Find a Nurse →</Link>
              <Link to="/joy-report" className="btn btn-outline btn-lg">See Joy Report</Link>
            </div>
            <div className="animate-fade-up delay-4" style={{ display:'flex', gap:'1.5rem', flexWrap:'wrap' }}>
              {['✓ No hidden fees','✓ Cancel anytime','✓ 24/7 support'].map(t => (
                <span key={t} style={{ fontSize:'0.85rem', color:'#64748B', fontWeight:500 }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Right — nurse cards */}
          <div className="animate-fade-up delay-2" style={{ position:'relative', height:'480px' }}>

            {/* Big featured card */}
            <div className="glass-card" style={{ position:'absolute', top:'0', right:'0', width:'260px', padding:'1.25rem', animation:'float 4s ease-in-out infinite' }}>
              <div style={{ display:'flex', gap:'12px', alignItems:'center', marginBottom:'12px' }}>
                <img src="https://randomuser.me/api/portraits/women/44.jpg" style={{ width:'52px', height:'52px', borderRadius:'50%', objectFit:'cover', border:'3px solid #CCFBF1' }} />
                <div>
                  <div style={{ fontWeight:700, fontSize:'0.9rem' }}>Sarah Johnson</div>
                  <div style={{ fontSize:'0.75rem', color:'#0F766E', fontWeight:600 }}>✓ Verified · 7 yrs exp</div>
                </div>
              </div>
              <div style={{ display:'flex', gap:'5px', flexWrap:'wrap', marginBottom:'10px' }}>
                {['Diabetes','Medication','Wound Care'].map(s => <span key={s} className="tag" style={{ fontSize:'0.68rem', padding:'3px 8px' }}>{s}</span>)}
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span className="stars" style={{ fontSize:'0.8rem' }}>★★★★★ <span style={{ color:'#64748B' }}>4.9</span></span>
                <span style={{ fontWeight:800, color:'#0F766E', fontSize:'0.9rem' }}>$12/hr</span>
              </div>
              {/* Match badge */}
              <div style={{ marginTop:'10px', background:'linear-gradient(135deg,#0F766E,#0D9488)', borderRadius:'8px', padding:'8px 12px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.85)', fontWeight:500 }}>AI Match Score</span>
                <span style={{ fontSize:'1.1rem', fontWeight:800, color:'#fff' }}>100%</span>
              </div>
            </div>

            {/* Second card */}
            <div className="glass-card" style={{ position:'absolute', top:'160px', left:'0', width:'230px', padding:'1rem', animation:'float 5s ease-in-out infinite', animationDelay:'1s' }}>
              <div style={{ display:'flex', gap:'10px', alignItems:'center' }}>
                <img src="https://randomuser.me/api/portraits/women/26.jpg" style={{ width:'44px', height:'44px', borderRadius:'50%', objectFit:'cover', border:'3px solid #CCFBF1' }} />
                <div>
                  <div style={{ fontWeight:700, fontSize:'0.85rem' }}>Rachel Davis</div>
                  <div style={{ fontSize:'0.7rem', color:'#64748B' }}>Cardiac Care · 10 yrs</div>
                </div>
              </div>
              <div style={{ marginTop:'10px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span className="stars" style={{ fontSize:'0.75rem' }}>★★★★★ <span style={{ color:'#64748B' }}>5.0</span></span>
                <span className="badge badge-green" style={{ fontSize:'0.65rem' }}>✓ Available</span>
              </div>
            </div>

            {/* Blockchain badge */}
            <div className="glass-card" style={{ position:'absolute', bottom:'60px', right:'20px', padding:'10px 14px', animation:'float 6s ease-in-out infinite', animationDelay:'2s' }}>
              <div style={{ fontSize:'0.65rem', color:'#0F766E', fontWeight:700, marginBottom:'2px' }}>🔒 Blockchain Verified</div>
              <div style={{ fontFamily:'monospace', fontSize:'0.65rem', color:'#64748B' }}>Tx: 0x3f4a8c...b291e7</div>
            </div>

            {/* Joy report badge */}
            <div className="glass-card" style={{ position:'absolute', bottom:'150px', left:'30px', padding:'10px 14px', animation:'float 4.5s ease-in-out infinite', animationDelay:'0.5s' }}>
              <div style={{ fontSize:'0.65rem', color:'#64748B', marginBottom:'2px' }}>Daily Joy Report</div>
              <div style={{ fontSize:'0.85rem', fontWeight:700, color:'#0F172A' }}>💛 Mood: 9/10</div>
            </div>

          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position:'absolute', bottom:'2rem', left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:'6px', opacity:scrollY>80?0:1, transition:'opacity 0.3s' }}>
          <span style={{ fontSize:'0.68rem', color:'#94A3B8', letterSpacing:'0.1em' }}>SCROLL</span>
          <div style={{ width:'1px', height:'36px', background:'linear-gradient(to bottom,#94A3B8,transparent)', animation:'float 1.5s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ─── STATS ─────────────────────────────── */}
      <section style={{ background:'#fff', borderTop:'1px solid #E2E8F0', borderBottom:'1px solid #E2E8F0' }}>
        <div style={{ maxWidth:'900px', margin:'0 auto', padding:'3rem 1.5rem', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'2rem' }}>
          {[{ num:'500+', label:'Verified nurses', icon:'👩‍⚕️' },{ num:'2,800+', label:'Families served', icon:'👨‍👩‍👧' },{ num:'4.9★', label:'Average rating', icon:'⭐' },{ num:'100%', label:'License verified', icon:'🔒' }].map((s,i) => (
            <div key={s.label} style={{ textAlign:'center', animation:`countUp 0.6s ease ${i*0.1}s both` }}>
              <div style={{ fontSize:'1.5rem', marginBottom:'4px' }}>{s.icon}</div>
              <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:'2.25rem', color:'#0F766E', lineHeight:1 }}>{s.num}</div>
              <div style={{ fontSize:'0.875rem', color:'#64748B', marginTop:'6px', fontWeight:500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── OUR NURSES ─────────────────────────────── */}
      <section ref={nursesRef} style={{ padding:'6rem 1.5rem', background:'var(--bg)' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'3rem' }}>
            <span className="badge badge-teal" style={{ marginBottom:'1rem' }}>Our caregivers</span>
            <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'2.5rem', fontWeight:400, marginBottom:'1rem' }}>Meet our verified nurses</h2>
            <p style={{ color:'#64748B', maxWidth:'480px', margin:'0 auto', lineHeight:1.7 }}>Every nurse is background-checked, license-verified, and ready to care</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:'1.25rem' }}>
            {NURSES.map((n,i) => (
              <div key={n.name} className="card card-hover" style={{ padding:'1.5rem', opacity:nursesInView?1:0, transform:nursesInView?'translateY(0)':'translateY(30px)', transition:`all 0.5s ease ${i*0.08}s`, textAlign:'center' }}>
                <div style={{ position:'relative', width:'80px', height:'80px', margin:'0 auto 1rem' }}>
                  <img src={n.img} alt={n.name} style={{ width:'80px', height:'80px', borderRadius:'50%', objectFit:'cover', border:'3px solid #CCFBF1' }} />
                  {n.verified && <div style={{ position:'absolute', bottom:'2px', right:'2px', width:'20px', height:'20px', background:'#0F766E', borderRadius:'50%', border:'2px solid #fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.6rem', color:'#fff', fontWeight:700 }}>✓</div>}
                </div>
                <h3 style={{ fontWeight:700, fontSize:'0.95rem', marginBottom:'3px' }}>{n.name}</h3>
                <p style={{ fontSize:'0.8rem', color:'#64748B', marginBottom:'8px' }}>{n.role}</p>
                <div className="stars" style={{ fontSize:'0.8rem', marginBottom:'10px' }}>★★★★★ <span style={{ color:'#64748B' }}>{n.rating}</span></div>
                <span className="badge badge-green" style={{ fontSize:'0.68rem' }}>✓ Verified</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign:'center', marginTop:'2.5rem' }}>
            <Link to="/profile" className="btn btn-primary btn-lg">Find your match →</Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────── */}
      <section ref={stepsRef} style={{ padding:'6rem 1.5rem', background:'#fff' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
            <span className="badge badge-teal" style={{ marginBottom:'1rem' }}>Simple process</span>
            <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'2.5rem', fontWeight:400, marginBottom:'1rem' }}>How CareChain works</h2>
            <p style={{ color:'#64748B', maxWidth:'480px', margin:'0 auto', lineHeight:1.7 }}>Find, verify, and book your perfect nurse in minutes</p>
          </div>

          {/* Steps with connecting line */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:'0', position:'relative' }}>
            {[
              { step:'01', icon:'📋', title:'Tell us about your senior', desc:'Fill in their age and medical conditions. Takes 2 minutes.', img:'https://images.unsplash.com/photo-1576765608622-067973a79f53?w=400&q=80', delay:'0s' },
              { step:'02', icon:'🤖', title:'AI finds your best matches', desc:'Our MatchScore algorithm ranks nurses by compatibility with your senior\'s specific needs.', img:'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&q=80', delay:'0.15s' },
              { step:'03', icon:'✅', title:'Book a verified nurse', desc:'Every nurse is background-checked and license-verified on blockchain. Book with confidence.', img:'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80', delay:'0.3s' },
            ].map((s,i) => (
              <div key={s.step} className="card card-hover" style={{ margin:'8px', opacity:stepsInView?1:0, transform:stepsInView?'translateY(0)':'translateY(30px)', transition:`all 0.6s ease ${s.delay}`, overflow:'hidden', padding:0 }}>
                <div style={{ height:'180px', overflow:'hidden', position:'relative' }}>
                  <img src={s.img} alt={s.title} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.4s' }}
                    onMouseEnter={e=>e.target.style.transform='scale(1.05)'}
                    onMouseLeave={e=>e.target.style.transform='scale(1)'} />
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(15,118,110,0.6),transparent)' }} />
                  <div style={{ position:'absolute', top:'12px', left:'12px', background:'rgba(255,255,255,0.9)', borderRadius:'8px', padding:'4px 10px', fontSize:'0.7rem', fontWeight:800, color:'#0F766E', letterSpacing:'0.1em' }}>STEP {s.step}</div>
                </div>
                <div style={{ padding:'1.5rem' }}>
                  <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>{s.icon}</div>
                  <h3 style={{ fontSize:'1rem', fontWeight:700, marginBottom:'0.5rem' }}>{s.title}</h3>
                  <p style={{ fontSize:'0.875rem', color:'#64748B', lineHeight:1.7 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─────────────────────────────── */}
      <section ref={featRef} style={{ padding:'6rem 1.5rem', background:'var(--bg)' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center' }}>
            <div>
              <span className="badge badge-teal" style={{ marginBottom:'1rem' }}>Why CareChain</span>
              <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'2.5rem', fontWeight:400, marginBottom:'1.5rem', lineHeight:1.2 }}>Built on trust,<br/>powered by AI</h2>
              <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                {[
                  { icon:'🤖', title:'AI Matching', desc:'MatchScore ranks nurses by exact compatibility with your senior\'s conditions.' },
                  { icon:'🔒', title:'Blockchain Verified', desc:'Every license is hashed on Polygon blockchain — tamper-proof forever.' },
                  { icon:'💛', title:'Daily Joy Report', desc:'AI-generated warm summary of your loved one\'s day — mood, meals, activities.' },
                  { icon:'📅', title:'Flexible Booking', desc:'1 to 8 hours, any day. Cancel or reschedule with no penalties.' },
                ].map((f,i) => (
                  <div key={f.title} style={{ display:'flex', gap:'1rem', alignItems:'flex-start', opacity:featInView?1:0, transform:featInView?'translateX(0)':'translateX(-20px)', transition:`all 0.5s ease ${i*0.1}s` }}>
                    <div style={{ width:'40px', height:'40px', borderRadius:'10px', background:'linear-gradient(135deg,#CCFBF1,#99F6E4)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', flexShrink:0 }}>{f.icon}</div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:'0.9rem', marginBottom:'3px' }}>{f.title}</div>
                      <div style={{ fontSize:'0.85rem', color:'#64748B', lineHeight:1.6 }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position:'relative', opacity:featInView?1:0, transform:featInView?'translateX(0)':'translateX(30px)', transition:'all 0.7s ease 0.2s' }}>
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80" alt="Elder care" style={{ width:'100%', borderRadius:'20px', objectFit:'cover', height:'420px', boxShadow:'0 20px 60px rgba(0,0,0,0.15)' }} />
              <div className="glass-card" style={{ position:'absolute', bottom:'-20px', left:'-20px', padding:'1rem 1.25rem' }}>
                <div style={{ fontSize:'0.75rem', color:'#64748B', marginBottom:'4px' }}>Today's Joy Report</div>
                <div style={{ fontWeight:700, fontSize:'0.9rem', color:'#0F172A' }}>💛 Robert had a great day!</div>
                <div style={{ fontSize:'0.75rem', color:'#64748B', marginTop:'2px' }}>Mood: 9/10 · Ate well · Walked 20min</div>
              </div>
              <div className="glass-card" style={{ position:'absolute', top:'-15px', right:'-15px', padding:'0.75rem 1rem' }}>
                <div style={{ fontWeight:800, fontSize:'1.5rem', color:'#0F766E', lineHeight:1 }}>100%</div>
                <div style={{ fontSize:'0.7rem', color:'#64748B' }}>Match score</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────── */}
      <section style={{ padding:'6rem 1.5rem', background:'#fff' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'3rem' }}>
            <span className="badge badge-teal" style={{ marginBottom:'1rem' }}>Testimonials</span>
            <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'2.5rem', fontWeight:400 }}>Families love CareChain</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1.25rem' }}>
            {[
              { name:'Sarah Mitchell', role:'Daughter', text:'Finding a nurse for my father was so stressful until CareChain. The AI matching found us the perfect fit in minutes. The blockchain verification gave us complete peace of mind.', avatar:'https://randomuser.me/api/portraits/women/32.jpg' },
              { name:'James Thompson', role:'Son', text:'The Daily Joy Report is incredible. Every evening I get a warm summary of how my mom spent her day. It\'s like being there without being there. Highly recommend.', avatar:'https://randomuser.me/api/portraits/men/45.jpg' },
              { name:'Emma Wilson', role:'Granddaughter', text:'Within 2 minutes we had 8 matched nurses ranked by compatibility. Booked our top match and she\'s been amazing. This app is a lifesaver for our whole family.', avatar:'https://randomuser.me/api/portraits/women/65.jpg' },
            ].map(t => (
              <div key={t.name} className="card card-hover" style={{ padding:'1.75rem' }}>
                <div className="stars" style={{ fontSize:'0.85rem', marginBottom:'1rem' }}>★★★★★</div>
                <p style={{ fontSize:'0.9rem', color:'#475569', lineHeight:1.8, marginBottom:'1.25rem', fontStyle:'italic' }}>"{t.text}"</p>
                <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                  <img src={t.avatar} style={{ width:'44px', height:'44px', borderRadius:'50%', objectFit:'cover', border:'2px solid #CCFBF1' }} />
                  <div>
                    <div style={{ fontWeight:700, fontSize:'0.875rem' }}>{t.name}</div>
                    <div style={{ fontSize:'0.75rem', color:'#94A3B8' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────── */}
      <section style={{ position:'relative', overflow:'hidden', background:'linear-gradient(135deg,#0F766E,#0D9488,#0F766E)', backgroundSize:'200% 200%', animation:'gradientMove 5s ease infinite', padding:'6rem 1.5rem' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:'url(https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1200&q=60)', backgroundSize:'cover', backgroundPosition:'center', opacity:0.07, pointerEvents:'none' }} />
        <div style={{ position:'relative', zIndex:1, textAlign:'center' }}>
          <div style={{ fontSize:'3rem', marginBottom:'1rem', animation:'heartbeat 2s ease-in-out infinite' }}>💛</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(1.75rem,4vw,2.75rem)', fontWeight:400, color:'#fff', marginBottom:'1rem', lineHeight:1.3 }}>
            Because when it comes to care,<br/>trust should never be optional.
          </h2>
          <p style={{ color:'rgba(255,255,255,0.8)', fontSize:'1rem', marginBottom:'2.5rem', maxWidth:'480px', margin:'0 auto 2.5rem', lineHeight:1.7 }}>
            Join thousands of families who found peace of mind through verified, AI-matched elder care.
          </p>
          <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/signup" className="btn btn-lg" style={{ background:'#fff', color:'#0F766E', padding:'16px 36px' }}>Get started free →</Link>
            <Link to="/nurse/signup" className="btn btn-lg" style={{ background:'transparent', color:'#fff', border:'2px solid rgba(255,255,255,0.5)', padding:'16px 36px' }}>Join as a nurse</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
