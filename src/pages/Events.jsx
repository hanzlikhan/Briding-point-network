import { useState } from 'react'
import { EVENTS, fmtDate } from '../data.js'
export default function Events(){
  const [open,setOpen]=useState(false)
  const up = EVENTS.filter(e=>e.type==='upcoming')
  const rec = EVENTS.filter(e=>e.type==='recent')
  const past = EVENTS.filter(e=>e.type==='past')
  return <main><section className="section"><div className="container"><p className="eyebrow">Events</p><h1>Events</h1><h2 style={{marginTop:24}}>Upcoming Events</h2>
    <div style={{display:'grid',gap:24,marginTop:16}}>{up.map(e=>(<div key={e.slug} className="event-large"><img src={e.image} alt={e.title} /><div style={{padding:24}}><span className="badge">{e.kind} • LIVE IN 1 HOUR</span><h3 style={{marginTop:12}}>{e.title}</h3><p className="meta">📅 {fmtDate(e.date)} • {e.note}</p><p>Join us for dialogue, learning and practical ideas. Webcast available.</p><div style={{display:'flex',gap:16}}><a href="#" onClick={ev=>ev.preventDefault()} className="link-arrow">View PDF</a><a href="#" onClick={ev=>ev.preventDefault()} className="link-arrow">Download</a></div></div></div>))}</div>
    <h2 style={{marginTop:40}}>Recent Events &amp; Documents</h2><div className="grid grid-3" style={{marginTop:16}}>{rec.map(e=>(<article key={e.slug} className="card"><img src={e.image} alt={e.title} /><div className="card-body"><h3>{e.title}</h3><p className="meta">📅 {fmtDate(e.date)}</p><p className="meta">{e.note}</p><div style={{display:'flex',gap:16}}><a href="#" onClick={ev=>ev.preventDefault()} className="link-arrow">View PDF</a><a href="#" onClick={ev=>ev.preventDefault()} className="link-arrow">Download</a></div></div></article>))}</div>
    <button className="btn" style={{marginTop:32,width:'100%'}} onClick={()=>setOpen(v=>!v)}>{open?'Hide Past Events Archive ▲':'Past Events Archive — Click to Expand ▼'}</button>
    {open && <div className="grid grid-3" style={{marginTop:20}}>{past.map(e=>(<article key={e.slug} className="card"><img src={e.image} alt={e.title} /><div className="card-body"><h3>{e.title}</h3><p className="meta">📅 {fmtDate(e.date)}</p><p className="meta">{e.note}</p></div></article>))}</div>}
  </div></section></main>
}
