import { SITE } from '../data.js'
export default function Contact(){
  const submit=(e)=>{e.preventDefault(); alert('Form endpoint not connected yet.')}
  return <main>
    <section className="section"><div className="container"><p className="eyebrow">Contact</p><h1>Contact Us</h1>
    <div className="grid grid-3" style={{marginTop:20}}>
      <div className="card"><div className="card-body" style={{textAlign:'center'}}><div className="contact-icon" style={{margin:'0 auto 12px',width:48,height:48,fontSize:20}}>⌖</div><b>Address</b><p>{SITE.address}</p></div></div>
      <div className="card"><div className="card-body" style={{textAlign:'center'}}><div className="contact-icon" style={{margin:'0 auto 12px',width:48,height:48,fontSize:20}}>✉</div><b>Email</b><p style={{wordBreak:'break-all'}}>{SITE.email}</p></div></div>
      <div className="card"><div className="card-body" style={{textAlign:'center'}}><div className="contact-icon" style={{margin:'0 auto 12px',width:48,height:48,fontSize:20}}>☎</div><b>Phone</b><p>{SITE.phone}</p></div></div>
    </div></div></section>
    <section className="section" style={{background:'var(--grey-bg)'}}><div className="container"><div style={{textAlign:'center'}}><span style={{fontSize:32}}>💬</span><h2>Send Us A Message</h2><p className="meta">We usually reply within 2–3 working days.</p></div>
    <form className="form" onSubmit={submit} style={{marginTop:20}}>
      <div className="form-row"><div className="field"><label htmlFor="c-name">Name *</label><input id="c-name" required placeholder="Your name" /></div><div className="field"><label htmlFor="c-email">Email *</label><input id="c-email" required type="email" placeholder="Your email" /></div><div className="field"><label htmlFor="c-subject">Subject</label><input id="c-subject" placeholder="Subject" /></div></div>
      <div className="field"><label htmlFor="c-msg">Your Message *</label><textarea id="c-msg" required placeholder="Write your message..." /></div>
      <div style={{textAlign:'center'}}><button className="btn" type="submit">Submit</button></div>
      <div className="form-note">Form endpoint not connected yet. — Add your Formspree endpoint to connect this form.</div>
    </form></div></section>
    <section><div className="container" style={{padding:'0 0 32px'}}><div style={{height:280,background:'var(--blue-pale)',borderRadius:8,display:'grid',placeItems:'center',textAlign:'center',padding:20}}><div><span style={{fontSize:36}}>📍</span><h3>Map — {SITE.address}</h3><p className="meta">Map placeholder. Replace with Google Maps embed when office is confirmed.</p></div></div></div></section>
    <section className="section" style={{background:'var(--blue-pale)',paddingTop:32,paddingBottom:32}}><div className="container" style={{textAlign:'center'}}><h2>Careers at BPN</h2><p>We are a small team with a big mission. When we hire, we look for curiosity, kindness and rigour.</p><p><b>No open positions at the moment.</b> Join our mailing list to hear first.</p></div></section>
  </main>
}
