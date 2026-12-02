import { useEffect, useState, useMemo } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Research from './pages/Research.jsx'
import Publications from './pages/Publications.jsx'
import Article from './pages/Article.jsx'
import Events from './pages/Events.jsx'
import Opportunities from './pages/Opportunities.jsx'
import Experts from './pages/Experts.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import Subscribe from './pages/Subscribe.jsx'
import { PUBLICATIONS, EVENTS, EXPERTS, fmtDate } from './data.js'

function parseHash(){
  const h = window.location.hash.replace(/^#/, '') || '/'
  if(h.startsWith('/article/')) return { page:'article', slug:h.replace('/article/','') }
  return { page:h, slug:null }
}

export default function App(){
  const [route,setRoute]=useState(parseHash())
  const [searchOpen,setSearchOpen]=useState(false)
  const [megaOpen,setMegaOpen]=useState(false)
  const [query,setQuery]=useState('')
  const [progress,setProgress]=useState(0)
  const [showTop,setShowTop]=useState(false)

  useEffect(()=>{
    const onHash=()=>setRoute(parseHash())
    window.addEventListener('hashchange', onHash)
    return ()=>window.removeEventListener('hashchange', onHash)
  },[])

  useEffect(()=>{
    window.scrollTo({top:0})
    setSearchOpen(false); setMegaOpen(false)
  },[route])

  useEffect(()=>{
    const onScroll=()=>{
      const h=document.documentElement
      const max=h.scrollHeight - h.clientHeight
      setProgress(max>0 ? (h.scrollTop/max)*100 : 0)
      setShowTop(h.scrollTop>600)
    }
    window.addEventListener('scroll', onScroll, {passive:true})
    return ()=>window.removeEventListener('scroll', onScroll)
  },[])

  const go=(path)=>{ window.location.hash = '#'+path }

  const results = useMemo(()=>{
    const q=query.trim().toLowerCase()
    if(!q) return []
    const pubs=PUBLICATIONS.filter(p=>p.title.toLowerCase().includes(q)).map(p=>({type:'Publication', title:p.title, sub:`${p.author} • ${fmtDate(p.date)}`, path:'/article/'+p.slug}))
    const evs=EVENTS.filter(e=>e.title.toLowerCase().includes(q)).map(e=>({type:'Event', title:e.title, sub:fmtDate(e.date), path:'/events'}))
    const exs=EXPERTS.filter(e=>e.name.toLowerCase().includes(q)).map(e=>({type:'Expert', title:e.name, sub:e.title, path:'/experts'}))
    return [...pubs,...evs,...exs].slice(0,8)
  },[query])

  const currentPath = route.page==='article' ? '/article' : route.page

  return <div>
    <div className="progress" style={{width:`${progress}%`}} />
    <Header route={currentPath} go={go} onSearch={()=>setSearchOpen(v=>!v)} onMega={()=>setMegaOpen(true)} />

    {searchOpen && <div className="search-bar"><div className="container"><div className="search-inner"><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search publications, events, experts..." aria-label="Search" /><button className="btn" onClick={()=>setSearchOpen(false)}>Close</button></div>
      {query && <div className="search-results">{results.length===0 ? <p>No results for “{query}”.</p> : results.map((r,i)=>(<a key={i} href={'#'+r.path} onClick={e=>{e.preventDefault(); go(r.path)}}><b>{r.type} — {r.title}</b><div className="meta">{r.sub}</div></a>))}</div>}
    </div></div>}

    {megaOpen && <div className="mega">
      <div className="mega-head"><h2 style={{margin:0}}>Explore BPN</h2><button className="icon-btn" style={{background:'#fff',color:'#000'}} onClick={()=>setMegaOpen(false)}>✕</button></div>
      <div className="mega-grid">
        <div><h3>Main Sections</h3>{['Analysis','Programs','Experts','Regions','Topics','Events','Digital Features','Charts','Podcasts','Newsletters','Videos','Microsites'].map(x=>(<a key={x} href="#/" onClick={e=>{e.preventDefault(); setMegaOpen(false); go('/')}}>{x}</a>))}</div>
        <div><h3>About</h3>{[['Home','/'],['About BPN','/about'],['Leadership & Staff','/experts'],['Membership Groups','/opportunities'],['Media Requests','/contact'],['Careers & Culture','/contact'],['Location & Contact','/contact']].map(([label,p])=>(<a key={label} href={'#'+p} onClick={e=>{e.preventDefault(); setMegaOpen(false); go(p)}}>{label}</a>))}</div>
        <div><h3>Upcoming Events</h3>{EVENTS.filter(e=>e.type==='upcoming').map(e=>(<a key={e.slug} href="#/events" onClick={e2=>{e2.preventDefault(); setMegaOpen(false); go('/events')}}>{e.title}<br/><span className="meta" style={{color:'var(--blue-light)'}}>{fmtDate(e.date)} • Webcast • <span className="badge" style={{fontSize:10}}>Live in 1 hour</span></span></a>))}<a href="#/events" onClick={e=>{e.preventDefault(); setMegaOpen(false); go('/events')}}><b>All Events →</b></a></div>
      </div>
    </div>}

    <main>
      {route.page==='/' && <Home go={go} />}
      {route.page==='/about' && <About />}
      {route.page==='/research' && <Research go={go} />}
      {route.page==='/publications' && <Publications go={go} />}
      {route.page==='article' && <Article slug={route.slug} go={go} />}
      {route.page==='/events' && <Events />}
      {route.page==='/opportunities' && <Opportunities go={go} />}
      {route.page==='/experts' && <Experts />}
      {route.page==='/gallery' && <Gallery />}
      {route.page==='/contact' && <Contact />}
      {route.page==='/subscribe' && <Subscribe />}
      {!['/','/about','/research','/publications','/events','/opportunities','/experts','/gallery','/contact','/subscribe','article'].includes(route.page) && <div className="section"><div className="container"><h1>Page not found</h1><button className="btn" onClick={()=>go('/')}>Back Home</button></div></div>}
    </main>

    <Footer go={go} />
    {showTop && !megaOpen && <button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑</button>}
  </div>
}
