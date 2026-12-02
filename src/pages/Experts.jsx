import { useState } from 'react'
import { EXPERTS } from '../data.js'
const TABS=[['board','Board of Trustees & Counselors'],['leadership','Leadership'],['experts','Experts'],['non-resident','Non-resident Experts'],['staff','Program Staff']]
export default function Experts(){
  const [tab,setTab]=useState('board')
  const [sel,setSel]=useState(null)
  const list = EXPERTS.filter(e=>e.group===tab)
  return <main><section className="section"><div className="container"><p className="eyebrow">People</p><h1>Experts</h1><p>Researchers, mediators, psychologists and practitioners who make BPN work.</p>
  <div className="tabs" style={{marginTop:20}}>{TABS.map(([k,label])=>(<button key={k} className={`tab ${tab===k?'active':''}`} onClick={()=>setTab(k)}>{label}</button>))}</div>
  <div className="grid grid-4" style={{marginTop:24}}>{list.map(ex=>(<div key={ex.name} className="expert" onClick={()=>setSel(ex)} style={{cursor:'pointer'}}><div className="expert-avatar">{ex.initials}</div><b>{ex.name}</b><span>{ex.title}</span></div>))}
  {list.length===0 && <p>No experts in this group yet.</p>}</div>
  </div></section>
  {sel && <div className="overlay" onClick={()=>setSel(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSel(null)}>✕</button><div className="expert-avatar" style={{maxWidth:180}}>{sel.initials}</div><h2 style={{marginTop:16}}>{sel.name}</h2><p className="meta">{sel.title}</p><p style={{marginTop:12}}>{sel.bio}</p><p>Contact via the Contact page for speaking, research or partnership inquiries.</p></div></div>}
  </main>
}
