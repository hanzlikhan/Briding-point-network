import Reveal from '../components/Reveal.jsx'
import { PARTNERS, CHAPTERS } from '../data.js'
export default function About(){
  return <main>
    <section className="section"><div className="container"><p className="eyebrow">About</p><h1>About Bridging Point Network</h1><p style={{maxWidth:720}}>Bridging Point Network (BPN) is a non-governmental organisation working on peace, diplomacy and psychology. We publish research, run events, list experts, and offer memberships and fellowships.</p>
    <div className="grid" style={{gridTemplateColumns:'1fr',marginTop:32}}><div style={{display:'grid',gap:24}}><div style={{display:'grid',gap:24}}></div></div></div>
    <div className="grid grid-3" style={{marginTop:24}}>
      <div className="card"><div className="card-body"><span style={{fontSize:28}}>👁️</span><h2>Vision</h2><p>A region — and a world — where differences are bridged through dialogue, dignity and understanding, not division.</p></div></div>
      <div className="card"><div className="card-body"><span style={{fontSize:28}}>🎯</span><h2>Mission</h2><p>BPN brings together peace, diplomacy and psychology to research conflict, convene honest dialogue, train the next generation, and support communities healing and building together.</p><p>We believe peace is a practice — built in rooms, relationships and repeated encounters, not in slogans.</p></div></div>
      <div className="card"><div className="card-body"><span style={{fontSize:28}}>🤝</span><h2>Who We Serve</h2><p>Policymakers, academics, diplomats, students, media and civil society — anyone who wants to turn disagreement into understanding.</p></div></div>
    </div></div></section>
    <section className="section" style={{background:'var(--grey-bg)'}}><div className="container"><h2>Structure &amp; Governance</h2><div className="org" style={{marginTop:20}}><div>Board of Trustees — Governance, strategy &amp; accountability</div><div>↓</div><div>Executive Committee — Day-to-day leadership</div><div>↓</div><div>Program Teams — Research • Dialogue • Youth • Communications • Operations</div></div></div></section>
    <section className="section"><div className="container"><h2>Our Partners</h2><p className="meta">We work with universities, forums and civil society partners who share our mission.</p><div className="partner-grid" style={{marginTop:20}}>{PARTNERS.map(p=>(<div key={p} className="partner"><b style={{fontSize:28,color:'var(--blue-brand)'}}>{p.split(' ').map(w=>w[0]).join('').slice(0,3)}</b><div style={{marginTop:8,fontSize:13,fontWeight:600}}>{p}</div></div>))}</div></div></section>
    <section className="section" style={{background:'var(--grey-bg)'}}><div className="container"><h2>BPN Chapters</h2>{CHAPTERS.map(c=>(<div key={c.city} style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:12,padding:'16px 0',borderBottom:'1px solid var(--grey-line)'}}><b>{c.city}</b><span>Lead: {c.lead}</span><span style={{wordBreak:'break-all'}}>{c.email}</span></div>))}</div></section>
  </main>
}
