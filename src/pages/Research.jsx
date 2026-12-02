import Reveal from '../components/Reveal.jsx'
import { DOMAINS } from '../data.js'
export default function Research({ go }){
  return <main>
    <section className="section"><div className="container"><p className="eyebrow">Research</p><h1>Research Domains</h1><p>Six pillars. One mission: turn evidence and empathy into peace.</p>
      <div className="tabs" style={{marginTop:20}}>{DOMAINS.map(d=>(<a key={d.slug} className="tab" href={`#domain-${d.slug}`} onClick={e=>{e.preventDefault(); document.getElementById(`domain-${d.slug}`)?.scrollIntoView({behavior:'smooth'})}}>{d.name}</a>))}</div>
      <div className="grid grid-3" style={{marginTop:24}}>{DOMAINS.map((d,i)=>(<Reveal key={d.slug} delay={i*60}><div className="domain-card" onClick={()=>document.getElementById(`domain-${d.slug}`)?.scrollIntoView({behavior:'smooth'})} style={{cursor:'pointer'}}><img src={d.image} alt={d.name} /><p>{d.name}</p><p className="meta">{d.summary}</p></div></Reveal>))}</div>
    </div></section>
    {DOMAINS.map((d,idx)=>(
      <section key={d.slug} id={`domain-${d.slug}`} className="section" style={{background: idx%2===0?'var(--white)':'var(--grey-bg)'}}><div className="container"><div style={{display:'grid',gap:24}}><div><p className="eyebrow">Domain {idx+1}</p><h2>{d.name}</h2><p>{d.detail}</p><h3>Focus areas</h3><ul>{d.focus.map(f=>(<li key={f}>{f}</li>))}</ul><button className="link-arrow" onClick={()=>go('/publications')}>Related publications <span>→</span></button></div><img src={d.image} alt={d.name} style={{borderRadius:8,width:'100%',aspectRatio:'16/10',objectFit:'cover'}} /></div></div></section>
    ))}
  </main>
}
