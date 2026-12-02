import { useEffect, useState } from 'react'
import HeroSlider from '../components/HeroSlider.jsx'
import Reveal from '../components/Reveal.jsx'
import { DOMAINS, OBJECTIVES, PUBLICATIONS, EVENTS, EXPERTS, fmtDate } from '../data.js'

function Counter({ to, suffix }){
  const [n,setN]=useState(0)
  useEffect(()=>{
    let start=null
    let raf
    const step=(t)=>{ if(!start) start=t; const p=Math.min(1,(t-start)/1200); setN(Math.round(to*(0.2+0.8*p*p))); if(p<1) raf=requestAnimationFrame(step) }
    raf=requestAnimationFrame(step)
    return ()=>cancelAnimationFrame(raf)
  },[to])
  return <span>{n}{suffix}</span>
}

export default function Home({ go }){
  const pubs = PUBLICATIONS.slice(0,6)
  const upcoming = EVENTS.filter(e=>e.type==='upcoming')[0]
  const recent = EVENTS.filter(e=>e.type==='recent')
  return <>
    <HeroSlider />
    <div className="marquee"><div className="marquee-inner">PEACE • DIPLOMACY • PSYCHOLOGY • DIALOGUE • RESEARCH • YOUTH •&nbsp;&nbsp;PEACE • DIPLOMACY • PSYCHOLOGY • DIALOGUE • RESEARCH • YOUTH •&nbsp;&nbsp;</div></div>

    <section className="section"><div className="container">
      <div className="stats">
        {[{v:120,s:'+',l:'Dialogue Events'},{v:850,s:'+',l:'Network Members'},{v:12,s:'',l:'Research Publications'},{v:4,s:'',l:'City Chapters'}].map((s,i)=>(
          <div className="stat" key={s.l}><b><Counter to={s.v} suffix={s.s} /></b><span>{s.l}</span></div>
        ))}
      </div>
    </div></section>

    <section className="section president"><div className="container"><div className="president-grid">
      <Reveal><p className="eyebrow">Leadership</p><h2>President's Message</h2>
        <p>When we founded Bridging Point Network, we asked a simple question: what if diplomacy and psychology sat at the same table? Diplomacy knows how to negotiate. Psychology knows why people fear, trust and forgive. Together, they can build peace that lasts.</p>
        <p>Peace is not the absence of disagreement. It is the presence of a way to disagree without dehumanising each other. That way has to be built — in classrooms, in newsrooms, in community halls and in quiet rooms where former adversaries learn to listen again.</p>
        <p>That is why BPN does three things at once: we research, we convene, and we train. Our research gives decision-makers clarity. Our dialogues give communities a safe place to speak honestly. Our fellowships give young leaders the skills to carry this work forward.</p>
        <p>I invite you to join us — as a member, a fellow, a partner, or simply as a reader who believes that differences can be bridged. Peace begins with a conversation. Let us start it together.</p>
        <p><b>— Dr. Ayesha Rahman</b><br/><span className="meta">President, Bridging Point Network</span></p>
      </Reveal>
      <Reveal delay={120}><div className="president-photo"><img src="/images/domain-2.webp" alt="President of Bridging Point Network" /><div className="president-bar"><b>Dr. Ayesha Rahman</b><span>President, Bridging Point Network</span></div><div style={{padding:'12px',textAlign:'center'}}><span className="badge">Est. 2026 • Islamabad</span></div></div></Reveal>
    </div></div></section>

    <section className="section"><div className="container" style={{textAlign:'center'}}>
      <Reveal><span className="pill">Our Objectives</span></Reveal>
      <div className="objectives">{OBJECTIVES.map((o,i)=>(<Reveal key={o.title} delay={i*90}><div className="obj"><small>0{i+1}</small><h3 style={{color:'#fff'}}>{o.title}</h3><p>{o.text}</p></div></Reveal>))}</div>
    </div></section>

    <section className="section"><div className="container"><div style={{display:'grid',gap:24}}><div><p className="eyebrow">Research</p><h2>Our Key Research Domains</h2><p style={{color:'var(--grey-text)'}}>Six pillars that connect peace, diplomacy and psychology — from the seminar room to the community hall. Click a domain to explore it.</p></div>
      <div className="grid grid-3">{DOMAINS.map((d,i)=>(<Reveal key={d.slug} delay={i*70}><div className="domain-card" onClick={()=>go('/research')} style={{cursor:'pointer'}}><img src={d.image} alt={d.name} /><p>{d.name}</p><p className="meta">{d.summary}</p></div></Reveal>))}</div>
    </div></div></section>

    <section className="section" style={{background:'var(--grey-bg)'}}><div className="container"><div style={{textAlign:'center'}}><h2>Think Points</h2><p style={{color:'var(--grey-text)'}}>Latest analysis from our network — short, readable, and built on evidence.</p></div>
      <div className="grid grid-3" style={{marginTop:24}}>{pubs.map((p,i)=>(<Reveal key={p.slug} delay={i*70}><article className="card" onClick={()=>go('/article/'+p.slug)} style={{cursor:'pointer'}}><img src={p.image} alt={p.title} /><div className="card-body"><span className="eyebrow">{p.category}</span><h3>{p.title}</h3><p className="meta">By {p.author} | {fmtDate(p.date)}</p><p>{p.excerpt}</p><span className="link-arrow">Read More <span>→</span></span></div></article></Reveal>))}</div>
      <div style={{textAlign:'center',marginTop:24}}><button className="btn" onClick={()=>go('/publications')}>View All Publications →</button></div>
    </div></section>

    <section className="section"><div className="container"><h2>Upcoming Events</h2>
      <div className="event-large"><img src={upcoming.image} alt={upcoming.title} /><div style={{padding:24}}><span className="badge">{upcoming.kind}</span><h3 style={{marginTop:12}}>{upcoming.title}</h3><p className="meta">📅 {fmtDate(upcoming.date)} • {upcoming.note}</p><p>Join policymakers, scholars and community leaders for honest dialogue and practical ideas.</p><div style={{display:'flex',gap:16,flexWrap:'wrap'}}><a href="#" onClick={e=>e.preventDefault()} className="link-arrow">View PDF <span>→</span></a><a href="#" onClick={e=>e.preventDefault()} className="link-arrow">Download <span>→</span></a></div><button className="btn" style={{marginTop:16}} onClick={()=>go('/events')}>All Events →</button></div></div>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="container"><h2>Recent Events &amp; Documents</h2><div className="grid grid-3">{recent.map((e,i)=>(<Reveal key={e.slug} delay={i*70}><article className="card"><img src={e.image} alt={e.title} /><div className="card-body"><h3>{e.title}</h3><p className="meta">📅 {fmtDate(e.date)}</p><p className="meta">{e.note}</p><div style={{display:'flex',gap:16}}><a href="#" onClick={ev=>ev.preventDefault()} className="link-arrow">View PDF</a><a href="#" onClick={ev=>ev.preventDefault()} className="link-arrow">Download</a></div></div></article></Reveal>))}</div></div></section>

    <section className="section"><div className="container"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><h2>Our Experts</h2><button className="link-arrow" onClick={()=>go('/experts')}>View All Experts <span>→</span></button></div>
      <div className="grid grid-4">{EXPERTS.slice(0,4).map((ex,i)=>(<Reveal key={ex.name} delay={i*70}><div className="expert"><div className="expert-avatar">{ex.initials}</div><b>{ex.name}</b><span>{ex.title}</span></div></Reveal>))}</div>
    </div></section>

    <section className="opps-strip"><div className="container"><h2 style={{textAlign:'center'}}>Opportunities</h2><div className="opps-grid" style={{marginTop:24}}>
      {[['Internship Program','Learn peace work by doing it — research, events and dialogues with a mentor.'],['Membership','Join a community of peacemakers with briefings, dialogues and fellowships.'],['Fellowship','Six months to design and deliver your own peace project with mentorship.']].map(([t,d])=>(<div key={t} className="card"><div className="card-body"><h3>{t}</h3><p>{d}</p><button className="link-arrow" onClick={()=>go('/opportunities')}>Learn More <span>→</span></button></div></div>))}
    </div></div></section>
  </>
}
