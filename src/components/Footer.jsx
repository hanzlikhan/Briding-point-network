import { SITE, DOMAINS } from '../data.js'
export default function Footer({ go }){
  const link=(p)=>(e)=>{e.preventDefault(); go(p)}
  return <>
    <div className="newsletter"><div className="container">
      <h2 style={{margin:0}}>Stay informed</h2>
      <p style={{color:'var(--grey-text)'}}>Subscribe to alerts, newsletters and event invitations from Bridging Point Network.</p>
      <form onSubmit={e=>{e.preventDefault(); alert('Form endpoint not connected yet.')}}>
        <input type="email" required placeholder="Your email address" aria-label="Email address" />
        <button className="btn" type="submit">Subscribe</button>
      </form>
    </div></div>
    <footer className="footer"><div className="container">
      <div className="footer-grid">
        <div><h3>About BPN</h3><p>Bridging Point Network brings together peace, diplomacy and psychology to research conflict, convene dialogue and support communities building peace together.</p>
          <div className="social"><a href="https://facebook.com/bridgingpointnetwork" aria-label="Facebook">f</a><a href="https://x.com/bpn_network" aria-label="X">𝕏</a><a href="https://linkedin.com/company/bridging-point-network" aria-label="LinkedIn">in</a><a href="https://youtube.com/@bridgingpointnetwork" aria-label="YouTube">▶</a></div></div>
        <div><h3>Quick Links</h3><a href="#/" onClick={link('/')}>Home</a><a href="#/about" onClick={link('/about')}>About</a><a href="#/publications" onClick={link('/publications')}>Publications</a><a href="#/events" onClick={link('/events')}>Events</a><a href="#/opportunities" onClick={link('/opportunities')}>Opportunities</a><a href="#/contact" onClick={link('/contact')}>Contact</a></div>
        <div><h3>Research</h3>{DOMAINS.map(d=>(<a key={d.slug} href="#/research" onClick={link('/research')}>{d.name}</a>))}</div>
        <div><h3>Contact</h3>
          <div className="contact-line"><span className="contact-icon">⌖</span><span>{SITE.address}</span></div>
          <div className="contact-line"><span className="contact-icon">✉</span><span>{SITE.email}</span></div>
          <div className="contact-line"><span className="contact-icon">☎</span><span>{SITE.phone}</span></div>
          <a href="#/contact" onClick={link('/contact')}>Send Us A Message →</a>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 Bridging Point Network. All rights reserved.</span><span>Privacy Policy | Terms of Use &nbsp;•&nbsp; Draft content — BPN team can replace names and details.</span></div>
    </div></footer>
  </>
}
