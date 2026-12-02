import { OPPORTUNITIES } from '../data.js'
export default function Opportunities({ go }){
  return <main><section className="section"><div className="container"><p className="eyebrow">Opportunities</p><h1>Opportunities</h1><p>Learn, join and lead with BPN.</p>
  {OPPORTUNITIES.map((o,idx)=>(
    <div key={o.slug} className="card" style={{marginTop:24}}><div className="card-body"><p className="eyebrow">0{idx+1}</p><h2>{o.title}</h2><p>{o.body}</p><p>{o.slug==='internship' ? 'Interns work across research, events and communications, with a mentor and a final project that you can publish.' : o.slug==='membership' ? 'Members receive briefings, invitations to closed dialogues, and priority for fellowships and workshops.' : 'Fellows receive mentorship, a small research budget for their project, and a platform at our Annual Dialogue Forum.'}</p><h3>Eligibility</h3><ul>{o.eligibility.map(e=>(<li key={e}>{e}</li>))}</ul><button className="btn" onClick={()=>go('/contact')}>Apply →</button></div></div>
  ))}
  <div className="note-box" style={{marginTop:24}}><b>Note:</b> Prospective members and collaborators are encouraged to align proposals with our research pillars to accelerate review and onboarding.</div>
  </div></section></main>
}
