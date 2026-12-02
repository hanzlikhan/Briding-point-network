import { useState } from 'react'
export default function Header({ route, go, onSearch, onMega }){
  const [mobile,setMobile]=useState(false)
  const [openSub,setOpenSub]=useState(null)
  const nav=[
    {label:'Home',path:'/'},
    {label:'About',path:'/about',children:[['Vision and Mission','/about'],['Structure & Governance','/about'],['Our Partners','/about'],['BPN Chapters','/about']]},
    {label:'Research',path:'/research',children:[['Peace & Diplomacy','/research'],['Psychology & Wellbeing','/research'],['Youth & Leadership','/research']]},
    {label:'Publications',path:'/publications',children:[['Think Points','/publications'],['Op-Eds','/publications'],['Research Reports','/publications'],['Book Reviews','/publications']]},
    {label:'Events',path:'/events'},
    {label:'Opportunities',path:'/opportunities',children:[['Internship Program','/opportunities'],['Membership','/opportunities'],['Fellowship','/opportunities']]},
    {label:'Experts',path:'/experts'},
    {label:'Gallery',path:'/gallery'},
    {label:'Contact',path:'/contact'},
  ]
  const click=(p)=>{ go(p); setMobile(false) }
  return <header className="header">
    <div className="container">
      <div className="header-top">
        <a href="#/" onClick={e=>{e.preventDefault();click('/')}} className="logo" style={{textDecoration:'none'}}>
          <span className="logo-mark" aria-hidden="true">◉</span>
          <span className="logo-text">BRIDGING POINT NETWORK</span>
        </a>
        <div className="tagline">Bridging Differences. Building Peace.</div>
      </div>
      <div className="nav-row">
        <nav aria-label="Main"><ul className="nav">
          {nav.map(n=>(
            <li key={n.label} className="nav-item">
              <a href={`#${n.path}`} className={route===n.path?'active':''} onClick={e=>{e.preventDefault();click(n.path)}}>{n.label}</a>
              {n.children && <ul className="dropdown">{n.children.map(c=>(<li key={c[0]}><a href={`#${c[1]}`} onClick={e=>{e.preventDefault();click(c[1])}}>{c[0]}</a></li>))}</ul>}
            </li>
          ))}
        </ul></nav>
        <div style={{display:'flex',gap:8}}>
          <button className="icon-btn" aria-label="Search" onClick={onSearch}>🔍</button>
          <button className="icon-btn" aria-label="Open mega menu" onClick={onMega}>☰</button>
          <button className="icon-btn hamburger" aria-label="Open mobile menu" onClick={()=>setMobile(v=>!v)}>{mobile?'✕':'☰'}</button>
        </div>
      </div>
    </div>
    {mobile && <div className="mobile-menu">
      {nav.map(n=>(
        <div key={n.label}>
          <a href={`#${n.path}`} onClick={e=>{e.preventDefault(); if(n.children){ setOpenSub(openSub===n.label?null:n.label)} else click(n.path)}}>{n.label} {n.children?<span>{openSub===n.label?'▾':'▸'}</span>:null}</a>
          {n.children && <div className={`mobile-sub ${openSub===n.label?'open':''}`}>{n.children.map(c=>(<a key={c[0]} href={`#${c[1]}`} onClick={e=>{e.preventDefault();click(c[1])}}>{c[0]}</a>))}</div>}
        </div>
      ))}
      <a href="#/subscribe" onClick={e=>{e.preventDefault();click('/subscribe')}}>Subscribe →</a>
    </div>}
  </header>
}
