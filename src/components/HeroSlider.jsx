import { useEffect, useState, useRef } from 'react'
import { HERO_SLIDES } from '../data.js'
export default function HeroSlider(){
  const [idx,setIdx]=useState(0)
  const [paused,setPaused]=useState(false)
  const touchX=useRef(null)
  useEffect(()=>{
    if(paused) return
    const t=setInterval(()=>setIdx(i=>(i+1)%HERO_SLIDES.length),6000)
    return ()=>clearInterval(t)
  },[paused])
  const go=(d)=>setIdx(i=>(i+d+HERO_SLIDES.length)%HERO_SLIDES.length)
  return <div>
    <div className="hero" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}
      onTouchStart={e=>touchX.current=e.touches[0].clientX}
      onTouchEnd={e=>{ if(touchX.current==null) return; const dx=e.changedTouches[0].clientX-touchX.current; if(Math.abs(dx)>40) go(dx<0?1:-1); touchX.current=null }}>
      {HERO_SLIDES.map((s,i)=>(
        <div key={i} className={`hero-slide ${i===idx?'active':''}`} aria-hidden={i!==idx}>
          <img src={s.image} alt={s.caption} />
          <div className="hero-overlay" />
          <div className="hero-caption"><h2>{s.caption}</h2><p>{s.sub}</p></div>
        </div>
      ))}
      <button className="hero-arrow prev" aria-label="Previous slide" onClick={()=>go(-1)}>‹</button>
      <button className="hero-arrow next" aria-label="Next slide" onClick={()=>go(1)}>›</button>
    </div>
    <div className="hero-dots">
      {HERO_SLIDES.map((_,i)=>(<button key={i} className={`dot ${i===idx?'active':''}`} aria-label={`Go to slide ${i+1}`} onClick={()=>setIdx(i)} />))}
    </div>
  </div>
}
