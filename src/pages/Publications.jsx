import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { PUBLICATIONS, fmtDate } from '../data.js'
const TABS=['All','Think Points','Op-Eds','Research Reports','Book Reviews']
export default function Publications({ go }){
  const [tab,setTab]=useState('All')
  const [visible,setVisible]=useState(9)
  const filtered = tab==='All' ? PUBLICATIONS : PUBLICATIONS.filter(p=>p.category===tab)
  const shown = filtered.slice(0,visible)
  return <main>
    <section className="section"><div className="container"><p className="eyebrow">Publications</p><h1>Publications</h1><p>Analysis that is short, readable and built on evidence.</p>
    <div className="tabs" style={{marginTop:20}}>{TABS.map(t=>(<button key={t} className={`tab ${tab===t?'active':''}`} onClick={()=>{setTab(t); setVisible(9)}}>{t}</button>))}</div>
    <div style={{display:'grid',gap:24,marginTop:24}}><div>
      <div className="grid grid-3">{shown.map((p,i)=>(<Reveal key={p.slug} delay={Math.min(i*50,300)}><article className="card" onClick={()=>go('/article/'+p.slug)} style={{cursor:'pointer'}}><img src={p.image} alt={p.title} /><div className="card-body"><span className="eyebrow">{p.category}</span><h3>{p.title}</h3><p className="meta">By {p.author} | {fmtDate(p.date)}</p><p>{p.excerpt}</p><span className="link-arrow">Read More <span>→</span></span></div></article></Reveal>))}</div>
      {visible < filtered.length && <div style={{textAlign:'center',marginTop:24}}><button className="btn" onClick={()=>setVisible(v=>v+9)}>Load More</button></div>}
      {filtered.length===0 && <p>No items yet.</p>}
    </div>
    <div className="card" style={{marginTop:24}}><div className="card-body"><h3>Subscriptions</h3><p>Subscribe to alerts, newsletters and podcasts.</p><form onSubmit={e=>{e.preventDefault(); alert('Form endpoint not connected yet.')}}><div className="field"><label>Email *</label><input required type="email" placeholder="Your email" /></div><div className="field"><label>First Name</label><input placeholder="First name" /></div><div className="field"><label>Last Name</label><input placeholder="Last name" /></div><button className="btn" type="submit">Subscribe</button></form></div></div>
    </div></div></section>
  </main>
}
