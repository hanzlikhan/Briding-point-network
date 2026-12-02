import { DOMAINS } from '../data.js'
export default function Subscribe(){
  return <main><section className="section"><div className="container"><div style={{display:'grid',gap:32}}><div>
    <p className="eyebrow">Subscribe</p><h1>Subscriptions</h1>
    <div style={{display:'flex',gap:8,flexWrap:'wrap',margin:'16px 0'}}><a className="tab" href="#subs">Subscriptions</a><a className="tab" href="#alerts">Alerts</a><a className="tab" href="#news">Newsletters</a><a className="tab" href="#pod">Podcast Notifications</a></div>
    <div id="subs"><h2>Subscribe</h2><p>One email a month. No spam. Unsubscribe anytime.</p></div>
    <form onSubmit={e=>{e.preventDefault(); alert('Form endpoint not connected yet.')}} style={{maxWidth:560,marginTop:16}}>
      <div className="field"><label>Email *</label><input required type="email" placeholder="Your email" /></div>
      <div className="field"><label>First Name</label><input placeholder="First name" /></div>
      <div className="field"><label>Last Name</label><input placeholder="Last name" /></div>
      <label style={{display:'flex',gap:12,alignItems:'center',minHeight:44}}><input type="checkbox" style={{width:24,height:24}} /> I am not a robot (reCAPTCHA placeholder)</label>
      <div id="alerts" style={{marginTop:24}}><h3>Alerts</h3><p>Subscribe to alerts, newsletters and podcasts. Choose the topics you care about:</p></div>
      <div style={{display:'grid',gap:8,margin:'12px 0'}}>{DOMAINS.map(d=>(<label key={d.slug} style={{display:'flex',gap:12,alignItems:'center',minHeight:44}}><input type="checkbox" style={{width:24,height:24}} /> {d.name}</label>))}<label style={{display:'flex',gap:12,alignItems:'center',minHeight:44}}><input type="checkbox" style={{width:24,height:24}} /> Event Invitations</label></div>
      <button className="btn" type="submit" style={{width:'100%'}}>Subscribe</button>
    </form>
    <div id="news" style={{marginTop:32}}><h3>Newsletters</h3><p>Monthly BPN Newsletter — research, events and fellowship news.</p></div>
    <div id="pod" style={{marginTop:16}}><h3>Podcast Notifications &amp; Updates</h3><p>Get notified when a new dialogue or lecture is published.</p></div>
  </div></div></div></section></main>
}
