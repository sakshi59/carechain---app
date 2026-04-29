import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ minHeight:'60vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'2rem' }}>
      <div style={{ fontSize:'4rem', marginBottom:'1rem' }}>🏥</div>
      <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'2rem', fontWeight:400, marginBottom:'0.75rem' }}>Page not found</h1>
      <p style={{ color:'#64748B', marginBottom:'2rem', maxWidth:'400px', lineHeight:1.6 }}>
        The page you're looking for doesn't exist. It may have been moved or deleted.
      </p>
      <Link to="/" className="btn btn-primary btn-lg">Back to Home →</Link>
    </div>
  )
}
