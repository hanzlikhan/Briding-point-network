import { useState, useEffect, useCallback } from 'react'
import { GALLERY, fmtDate } from '../data.js'
export default function Gallery(){
  const [idx,setIdx]=useState(null)
  const close=useCallback(()=>setIdx(null),[])
  useEffect(()=>{
    if(idx===null) return
    const h=(e)=>{ if(e.key==='Escape') close(); if(e.key==='ArrowRight') setIdx(i=>(i+1)%GALLERY.length); if(e.key==='ArrowLeft') setIdx(i=>(i-1+GALLERY.length)%GALLERY.length) }
    window.addEventListener('keydown',h); return ()=>window.removeEventListener('keydown',h)
  },[idx,close])
  return <main><section className="section"><div className="container"><p className="eyebrow">Gallery</p><h1>Gallery</h1><p>Moments from dialogues, workshops and forums.</p>
  <div className="gallery" style={{marginTop:24}}>{GALLERY.map((g,i)=>(<figure key={i} className="gallery-item" onClick={()=>setIdx(i)}><img src={g.image} alt={g.caption} loading="lazy" /><figcaption>{g.caption} • {fmtDate(g.date)}</figcaption></figure>))}</div>
  </div></section>
  {idx!==null && <div className="overlay" onClick={close}><div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:12,maxWidth:'100%'}}><button className="modal-close" style={{position:'fixed',top:16,right:16}} onClick={close}>✕</button><img className="lightbox-img" src={GALLERY[idx].image} alt={GALLERY[idx].caption} /><p style={{color:'#fff',textAlign:'center'}}>{GALLERY[idx].caption} • {fmtDate(GALLERY[idx].date)}</p><div style={{display:'flex',gap:12}}><button className="lightbox-btn" onClick={e=>{e.stopPropagation(); setIdx(i=>(i-1+GALLERY.length)%GALLERY.length)}}>‹</button><button className="lightbox-btn" onClick={e=>{e.stopPropagation(); setIdx(i=>(i+1)%GALLERY.length)}}>›</button></div></div></div>}
  </main>
}
