import React, { useState, useEffect } from 'react';
import { site } from './site';
import { pricing, discountInfo } from './pricing';
import BoxHelper from './BoxHelper';
import Shop from './Shop';
import ChatBot from './ChatBot';
import Box3D from './Box3D';
import useScrollFx from './ScrollFx';
import { useTilt } from './Extras';
import HeroBox from './HeroBox';
import HeroBackground from './HeroBackground';
import Journey from './Journey';
import Products from './Products';
import About from './About';

const products = [
  { number:'01', image:'/images/product-3ply.webp', title:'3 Ply Corrugated Boxes', tag:'Everyday shipping', text:'Lightweight, practical packaging for routine transport and storage.' },
  { number:'02', image:'/images/product-5ply.webp', title:'5 Ply Corrugated Boxes', tag:'Added protection', text:'An excellent option when your products need a little more strength.' },
  { number:'03', image:'/images/product-7ply.webp', title:'7 Ply Corrugated Boxes', tag:'Heavy-duty packing', text:'Multi-layer packaging for demanding handling and bulk shipment needs.' },
  { number:'04', image:'/images/product-custom.webp', title:'Custom Die-Cut Boxes', tag:'Made to fit', text:'Tailored shapes, dimensions and practical packaging details.' },
];
const faqs = [
  ['Can I request custom box dimensions?', 'Yes. Include your desired length, width, height and approximate quantity in the enquiry form.'],
  ['What box types can I enquire about?', 'You can request 3-ply, 5-ply, 7-ply or custom die-cut corrugated boxes. Availability and specifications should be confirmed with the manufacturer.'],
  ['Can I get a price from this website?', 'Submit your specifications to prepare an enquiry. Pricing depends on box dimensions, material, quantity and printing requirements.'],
];
const currency = (value) => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:2}).format(value);
function ProductPrice({title}) {
  const record = pricing[title] || {};
  const price = Number(record.price);
  const original = Number(record.compareAt);
  const hasPrice = record.price !== null && record.price !== '' && Number.isFinite(price) && price > 0;
  const hasDiscount = hasPrice && record.compareAt !== null && record.compareAt !== '' && Number.isFinite(original) && original > price;
  const percent = hasDiscount ? Math.round((1-price/original)*100) : 0;
  return <div className="product-pricing">{hasDiscount&&<span className="discount-badge">{percent}% OFF</span>}{hasPrice?<div className="product-price-line"><strong>{currency(price)}</strong><small>/ box</small>{hasDiscount&&<del>{currency(original)}</del>}</div>:<span className="request-price">Price on request</span>}<small className="bulk-note">{discountInfo}</small></div>;
}
function Arrow({diagonal=false}) { return <span aria-hidden="true">{diagonal?'↗':'→'}</span>; }
function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:0.1, rootMargin:'0px 0px -25px 0px'});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const [menuOpen,setMenuOpen] = useState(false);
  useScrollFx();
  useTilt();
  const [current,setCurrent] = useState('home');
  const [hideBar,setHideBar] = useState(true);
  useEffect(() => {
    function onScroll() {
      const line = window.innerHeight * 0.35;
      let active = 'home';
      document.querySelectorAll('main section[id]').forEach(el => { if (el.getBoundingClientRect().top <= line) active = el.id; });
      setCurrent(active);
      const form = document.getElementById('contact').getBoundingClientRect();
      const helper = document.getElementById('helper').getBoundingClientRect();
      const shop = document.getElementById('shop').getBoundingClientRect();
      const helperShown = [helper, shop, document.getElementById('studio').getBoundingClientRect()].some(r => r.top < window.innerHeight && r.bottom > 0);
      setHideBar(window.scrollY < 400 || helperShown || form.top < window.innerHeight);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, {passive:true});
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  function useSuggestion(type, dimensions) {
    setForm(prev => ({...prev, type, dimensions: dimensions || prev.dimensions}));
    setCopied(false);
    document.getElementById('contact').scrollIntoView();
  }
  const [copied,setCopied] = useState(false);
  const [form,setForm] = useState({name:'',business:'',email:'',type:'5 Ply Corrugated Boxes',quantity:'',dimensions:'',message:''});
  function field(key,value){setForm(prev=>({...prev,[key]:value}));setCopied(false);}
  const enquiry = `Hello, I'd like a quotation for corrugated boxes.\nName: ${form.name}\nCompany: ${form.business || 'Not provided'}\nEmail: ${form.email}\nBox type: ${form.type}\nQuantity: ${form.quantity}\nDimensions: ${form.dimensions || 'To be discussed'}\nDetails: ${form.message || 'None'}`;
  async function submit(e) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    if(site.email){window.location.href=`mailto:${site.email}?subject=${encodeURIComponent('Corrugated box quote request')}&body=${encodeURIComponent(enquiry)}`;return;}
    try { await navigator.clipboard.writeText(enquiry); setCopied(true); }
    catch { const box=document.getElementById('enquiry-text');if(box){box.hidden=false;box.value=enquiry;box.select();setCopied(true);} }
  }
  const closeMenu=()=>setMenuOpen(false);
  return <>
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href="#home" aria-label={`${site.companyName}, home`} onClick={closeMenu}><img className="brand-logo" src="/logo.png" alt="" width="48" height="48" /><span className="brand-type"><strong>{site.companyName}</strong><small>PACKAGING SOLUTIONS</small></span></a>
      <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'Close ✕':'Menu ☰'}</button>
      <nav id="site-nav" className={menuOpen?'nav open':'nav'} aria-label="Main navigation"><a href="#home" aria-current={current==='home'} onClick={closeMenu}>Home</a><a href="#about" aria-current={current==='about'} onClick={closeMenu}>About us</a><a href="#products" aria-current={current==='products'} onClick={closeMenu}>Our products</a><a href="#solutions" aria-current={current==='solutions'} onClick={closeMenu}>Materials</a><a href="#industries" aria-current={current==='industries'} onClick={closeMenu}>Industries</a><a href="#process" aria-current={current==='process'} onClick={closeMenu}>How it works</a><a href="#faq" aria-current={current==='faq'} onClick={closeMenu}>FAQs</a><a href="#contact" className="nav-cta" onClick={closeMenu}>Get a quote</a></nav>
    </div>
    </header>
    
    <main>
      <section className="hero" id="home"><HeroBackground/><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow hero-eyebrow">Your packaging partner in Chennai</p><h1>Strong boxes.<br/><em>Better business.</em></h1><p>Thoughtful corrugated packaging for businesses that need their products packed, protected and ready to go.</p><div className="hero-foot"><span>Standard & custom sizes<br/><b>Packaging made for your needs</b></span></div></div>
      <HeroBox/></div><div className="hero-bottom container"><span>PACKAGING THAT MAKES A DIFFERENCE</span></div></section>
      <div className="value-strip"><div className="container value-grid"><div><b>3, 5 and 7 ply</b><small>For light to heavy loads</small></div><div><b>Custom die-cut</b><small>Shaped around your product</small></div><div><b>Logo printing</b><small>Ask about it in your enquiry</small></div><div><b>Based in Chennai</b><small>Tamil Nadu</small></div></div></div>
      <About/>
      <Products products={products} Price={ProductPrice} onQuote={title => field('type', title)}/>
      <Box3D onUse={dimensions => useSuggestion(form.type, dimensions)}/>

      <section className="materials-feature" id="solutions"><div className="materials-hero"><img className="materials-wide-image" src="/images/materials.webp" srcSet="/images/materials-sm.webp 720w, /images/materials.webp 1200w" sizes="100vw" loading="lazy" alt="AI-generated realistic close-up of corrugated box, fluted material and die-cut sheets"/><div className="materials-shade"></div><div className="container materials-hero-inner"><div className="materials-heading reveal"><span className="material-side-label">THE ANATOMY OF BETTER PACKAGING</span><h2>It's what's <em>inside</em><br/>that matters.</h2><p>Every layer has a job to do. Explore how better fit, the right board and a thoughtful finish can make a difference.</p><a href="#contact" className="material-hero-button">Find your perfect fit <Arrow diagonal/></a></div></div><span className="materials-vertical-caption">CRAFTED WITH PURPOSE / CHENNAI</span></div>
      <div className="container materials-detail"><h3 className="detail-title">Three details to consider</h3><div className="detail-grid"><article className="detail-card reveal"><div className="detail-art"><svg viewBox="0 0 240 150" aria-hidden="true"><path fill="#e3b77f" d="M60 55L130 80V128L60 103Z"/><path fill="#c99560" d="M130 80L185 52V100L130 128Z"/><path fill="#f0d0a2" d="M60 55L115 28L185 52L130 80Z"/><g stroke="#ffb224" strokeWidth="2" fill="none" strokeDasharray="4 3"><path d="M54 114L122 138"/><path d="M139 137L191 110"/><path d="M198 52V100"/></g><g fill="#fff" fontSize="13" fontWeight="700"><text x="76" y="140">L</text><text x="170" y="136">W</text><text x="206" y="81">H</text></g></svg></div><div className="detail-body"><h4>It starts with the fit.</h4><p>The right dimensions help protect your product without unnecessary space. Measure carefully and consider any internal cushioning.</p><a href="#contact">Discuss dimensions <Arrow/></a></div></article><article className="detail-card reveal"><div className="detail-art"><svg viewBox="0 0 240 150" aria-hidden="true"><path fill="#f0d0a2" d="M45 32H175L195 20H65Z"/><path fill="#c99560" d="M45 32H175V40H45ZM175 32L195 20V28L175 40Z"/><path fill="none" stroke="#ffb224" strokeWidth="6" strokeLinejoin="round" d="M45 75q10.8-30 21.7 0t21.7 0t21.6 0t21.7 0t21.7 0t21.6 0"/><path fill="#f0d0a2" d="M45 110H175L195 98H65Z"/><path fill="#c99560" d="M45 110H175V118H45ZM175 110L195 98V106L175 118Z"/></svg></div><div className="detail-body"><h4>Built in layers.</h4><p>Corrugated board uses outer liners and a fluted core. Match ply count, flute profile and board quality to your handling needs.</p><a href="#products">Browse board options <Arrow/></a></div></article><article className="detail-card reveal"><div className="detail-art"><svg viewBox="0 0 240 150" aria-hidden="true"><path fill="#e3b77f" d="M60 55L130 80V128L60 103Z"/><path fill="#c99560" d="M130 80L185 52V100L130 128Z"/><path fill="#f0d0a2" d="M60 55L115 28L185 52L130 80Z"/><path fill="#ffb224" d="M82 44L94 38L164 62L152 68ZM152 68L164 62V80L152 86Z"/><path fill="#fff" d="M72 72L112 86V108L72 94Z"/><path stroke="#12224a" strokeWidth="2" d="M78 81L104 90M78 88L96 94"/></svg></div><div className="detail-body"><h4>Finish with purpose.</h4><p>Closure, print, labels and customer presentation all play a part in choosing packaging that&apos;s practical and memorable.</p><a href="#contact">Explore custom boxes <Arrow/></a></div></article></div><p className="materials-footnote">The best specification depends on the actual product, transport conditions and packaging requirements.</p></div></section>
      <section className="uses" id="industries"><div className="container">
        <div className="uses-head reveal"><h2>Designed for the <em>work you do.</em></h2><p>From a small online order to an industrial component, the right packaging starts with the way a product moves.</p></div>
        <div className="uses-grid"><article className="use-card reveal"><div className="use-photo"><img src="/images/industry-ecommerce.webp" srcSet="/images/industry-ecommerce-sm.webp 480w, /images/industry-ecommerce.webp 800w" sizes="(max-width: 599px) 100vw, (max-width: 860px) 42vw, 400px" alt="AI-generated e-commerce & shipping. packaging scene" loading="lazy"/><span>01 / EVERYDAY PARCELS</span></div><div className="use-body"><h3>E-commerce & shipping.</h3><p>Give online orders a better fit, from packing bench to doorstep.</p><ul><li>Flat mailer boxes</li><li>Void fill and inserts</li><li>Logo printing</li></ul><a href="#shop">Buy e-commerce packaging →</a></div></article><article className="use-card reveal"><div className="use-photo"><img src="/images/industry-food.webp" srcSet="/images/industry-food-sm.webp 480w, /images/industry-food.webp 800w" sizes="(max-width: 599px) 100vw, (max-width: 860px) 42vw, 400px" alt="AI-generated food & fmcg cartons. packaging scene" loading="lazy"/><span>02 / DISTRIBUTION</span></div><div className="use-body"><h3>Food & FMCG cartons.</h3><p>Outer cartons for storage and handling. Confirm food-contact needs separately.</p><ul><li>Stackable outer cartons</li><li>Handling marks</li><li>Bulk packing</li></ul><a href="#contact">Ask about outer cartons →</a></div></article><article className="use-card reveal"><div className="use-photo"><img src="/images/industry-industrial.webp" srcSet="/images/industry-industrial-sm.webp 480w, /images/industry-industrial.webp 800w" sizes="(max-width: 599px) 100vw, (max-width: 860px) 42vw, 400px" alt="AI-generated industrial components. packaging scene" loading="lazy"/><span>03 / SPECIAL HANDLING</span></div><div className="use-body"><h3>Industrial components.</h3><p>Board strength, fit and dividers for parts that need careful handling.</p><ul><li>5 and 7 ply options</li><li>Dividers and inserts</li><li>Custom sizes</li></ul><a href="#contact">Enquire about inserts →</a></div></article></div>
        <div className="uses-more reveal"><h3>Also ask us about packaging for</h3><ul><li>Textiles and garments</li><li>Electronics</li><li>Pharma</li><li>Auto parts</li><li>Home moving</li><li>Export shipments</li></ul></div>
        <small>Photo illustrations are AI-generated concepts and do not represent completed customer projects.</small>
      </div></section>
      <Shop/>

      <section className="dispatch" id="dispatch"><div className="container">
        <div className="dispatch-copy reveal"><h2>Pack with <em>confidence.</em></h2><p>Products don't stay still. The right box helps you prepare for every stage.</p><a className="dispatch-button" href="#contact">Start a packaging enquiry <span aria-hidden="true">→</span></a></div>
        <figure className="dispatch-media reveal"><img src="/images/dispatch.webp" srcSet="/images/dispatch-sm.webp 720w, /images/dispatch.webp 1200w" sizes="(max-width: 760px) 100vw, 50vw" loading="lazy" alt="AI-generated warehouse scene with cartons awaiting dispatch"/></figure>
        <ol className="dispatch-steps reveal"><li><h3>Packing</h3><p>A box that fits your product.</p></li><li><h3>Storage</h3><p>Board chosen for stacking.</p></li><li><h3>Dispatch</h3><p>Ready for the journey.</p></li></ol>
        <small>AI-generated illustration, not a photograph of our premises.</small>
      </div></section>

      <Journey/>

      <section className="help" id="faq"><div className="container help-grid">
        <aside className="help-side reveal"><span className="help-mark" aria-hidden="true">?</span><h2>Good questions. <em>Clear answers.</em></h2><p>Practical answers before your first packaging enquiry.</p><a href="#contact">Still have a question? Ask us →</a></aside>
        <div className="help-list">{[...faqs, ...[["How do I choose between 3, 5 and 7 ply?", "It depends on the product weight, stacking and transport. As a general guide, 3 ply suits light items, 5 ply medium to heavy goods and 7 ply heavy loads."], ["Can my logo be printed on the box?", "Ask about printing in your enquiry and attach or describe your artwork."], ["What details should I send for a quote?", "Send the internal size, product weight, quantity, printing needs, delivery location and date needed."], ["Can I ask for a sample first?", "Yes, you can request one. Confirm availability, cost and timing with the supplier."], ["How should I measure a box?", "Measure the inside length, width and height, allowing space for any cushioning."]]].map(([q,a],i)=><details key={q} name="faq" className="help-item" style={{'--i':i}} open={i===0}><summary><b>{String(i+1).padStart(2,'0')}</b><span>{q}</span><i aria-hidden="true">+</i></summary><p>{a}</p></details>)}</div>
      </div></section>

      <BoxHelper onUse={useSuggestion}/>

      <section className="section contact" id="contact"><div className="container contact-grid reveal"><div className="contact-intro"><h2>Let's make<br/><em>something fit.</em></h2><p>Tell us a bit about your packaging requirements. We'll help you prepare an enquiry with the details a supplier needs.</p><div className="contact-extra"><b>Based in</b><span>{site.address}</span></div>{site.phone&&<a href={`tel:${site.phone.replace(/[^+\d]/g,'')}`} className="contact-direct">{site.phone}</a>}{site.whatsapp&&<a className="contact-direct" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>}</div><form className="quote-form" onSubmit={submit}><div className="form-intro"><h3>Request a quote</h3><p>Fields marked * are required.</p></div><div className="form-row"><label>Your name *<input required autoComplete="name" value={form.name} onChange={e=>field('name',e.target.value)} placeholder="Your full name"/></label><label>Business name<input value={form.business} onChange={e=>field('business',e.target.value)} placeholder="Company name"/></label></div><label>Email address *<input type="email" required autoComplete="email" value={form.email} onChange={e=>field('email',e.target.value)} placeholder="you@company.com"/></label><div className="form-row"><label>Box type *<select value={form.type} onChange={e=>field('type',e.target.value)}>{products.map(p=><option key={p.number}>{p.title}</option>)}</select></label><label>Estimated quantity *<input type="number" required min="1" step="1" max="100000000" value={form.quantity} onChange={e=>field('quantity',e.target.value)} placeholder="e.g. 500"/></label></div><label>Box dimensions (L × W × H)<input value={form.dimensions} onChange={e=>field('dimensions',e.target.value)} placeholder="e.g. 30 × 20 × 15 cm"/></label><label>Anything else?<textarea rows="3" value={form.message} onChange={e=>field('message',e.target.value)} placeholder="Material, printing or delivery details..."/></label><button className="button primary form-submit" type="submit">{site.email?'Prepare email enquiry':'Copy enquiry details'} <Arrow diagonal/></button>{copied&&<p className="form-feedback" role="status">Your enquiry has been copied. Paste it into an email or message to your supplier.</p>}<textarea id="enquiry-text" hidden readOnly aria-label="Enquiry text to copy"/><p className="form-note">{site.email?'This opens your email app. No information is stored on this site.':'Demo mode: add your business email in src/site.js to enable email enquiries. No information is submitted or stored.'}</p></form></div></section>
    </main>
    <a className={hideBar?'quote-bar hide':'quote-bar'} href="#contact">Get a quote</a>
    <ChatBot/>

    <footer className="footer" id="footer"><div className="container footer-top"><div className="footer-overline"><span>LET'S BUILD BETTER PACKAGING</span><a href="#contact">Start an enquiry <Arrow diagonal/></a></div><div className="footer-grid">
      <div className="footer-company"><a className="brand footer-brand" href="#home"><img className="brand-logo" src="/logo.png" alt="" width="48" height="48"/><span className="brand-type"><strong>{site.companyName}</strong><small>PACKAGING SOLUTIONS</small></span></a><p>Practical corrugated packaging ideas for confident packing, storage and shipping. Explore box types and request a quotation tailored to your needs.</p><div className="footer-social">{site.whatsapp&&<a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp ↗</a>}{site.instagramUrl&&<a href={site.instagramUrl} target="_blank" rel="noreferrer">Instagram ↗</a>}{site.linkedinUrl&&<a href={site.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>}</div></div>
      <div className="footer-column"><h3>Explore</h3><a href="#home">Home</a><a href="#about">About us</a><a href="#products">Products</a><a href="#solutions">Materials</a><a href="#process">Our process</a><a href="#faq">FAQs</a></div>
      <div className="footer-column"><h3>Packaging</h3><a href="#products">3 Ply Corrugated Boxes</a><a href="#products">5 Ply Corrugated Boxes</a><a href="#products">7 Ply Corrugated Boxes</a><a href="#products">Custom Die-Cut Boxes</a><a href="#contact" className="footer-quote-link">Get a quotation ↗</a></div>
      <div className="footer-column footer-contact"><h3>Get in touch</h3><div className="footer-detail"><span className="footer-detail-icon" aria-hidden="true">⌖</span><div><b>Address</b><p>{site.address || 'Add your full business address in src/site.js'}</p>{site.mapUrl&&<a href={site.mapUrl} target="_blank" rel="noreferrer">View on map ↗</a>}</div></div><div className="footer-detail"><span className="footer-detail-icon" aria-hidden="true">☎</span><div><b>Phone</b>{site.phone?<a href={`tel:${site.phone.replace(/[^+\d]/g,'')}`}>{site.phone}</a>:<p className="details-placeholder">Add your phone number in src/site.js</p>}</div></div><div className="footer-detail"><span className="footer-detail-icon" aria-hidden="true">✉</span><div><b>Email</b>{site.email?<a href={`mailto:${site.email}`}>{site.email}</a>:<p className="details-placeholder">Add your email in src/site.js</p>}</div></div>{site.businessHours&&<div className="footer-detail"><span className="footer-detail-icon" aria-hidden="true">◷</span><div><b>Business hours</b><p>{site.businessHours}</p></div></div>}</div>
    </div></div><div className="container footer-bottom"><div><span>© {new Date().getFullYear()} {site.companyName}. All rights reserved.</span><small>Visuals generated with Microsoft Copilot. Concept images, not actual factory photography.</small></div><a href="#home">Back to top ↑</a></div></footer>
  </>;
}
export default App;
