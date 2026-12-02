import { PUBLICATIONS, fmtDate } from '../data.js'
export default function Article({ slug, go }){
  const art = PUBLICATIONS.find(p=>p.slug===slug)
  if(!art) return <main className="section"><div className="container"><h1>Article not found.</h1><button className="btn" onClick={()=>go('/publications')}>Back to Publications</button></div></main>
  const related = PUBLICATIONS.filter(p=>p.slug!==slug).slice(0,3)
  return <main>
    <section className="section"><div className="container"><p className="meta"><a href="#/" onClick={e=>{e.preventDefault();go('/')}}>Home</a> / <a href="#/publications" onClick={e=>{e.preventDefault();go('/publications')}}>Publications</a> / {art.category}</p>
    <p className="eyebrow" style={{marginTop:16}}>{art.category}</p><h1>{art.title}</h1><p className="meta">By {art.author} | {fmtDate(art.date)}</p>
    <div style={{display:'flex',gap:8,margin:'12px 0'}}><button className="icon-btn" aria-label="Share on Facebook" onClick={()=>alert('Share link copied to clipboard (demo)')}>f</button><button className="icon-btn" aria-label="Share on X" onClick={()=>alert('Share link copied to clipboard (demo)')}>𝕏</button><button className="icon-btn" aria-label="Share on LinkedIn" onClick={()=>alert('Share link copied to clipboard (demo)')}>in</button><button className="icon-btn" aria-label="Copy link" onClick={()=>{navigator.clipboard?.writeText(window.location.href); alert('Link copied')}}>⧉</button></div>
    <img src={art.image} alt={art.title} style={{borderRadius:8,width:'100%',aspectRatio:'2/1',objectFit:'cover'}} /><p className="meta" style={{marginTop:8}}>{art.title} — Bridging Point Network.</p>
    <div className="article-body" style={{marginTop:24}}>{art.body.map((para,i)=>(<p key={i}>{para}</p>))}</div>
    <h2 style={{marginTop:40}}>Related Articles</h2><div className="grid grid-3">{related.map(r=>(<article key={r.slug} className="card" onClick={()=>go('/article/'+r.slug)} style={{cursor:'pointer'}}><img src={r.image} alt={r.title} /><div className="card-body"><span className="eyebrow">{r.category}</span><h3>{r.title}</h3><p className="meta">By {r.author} | {fmtDate(r.date)}</p></div></article>))}</div>
    </div></section>
  </main>
}
