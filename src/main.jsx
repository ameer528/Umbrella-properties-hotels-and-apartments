import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, X, Phone, MapPin, Wifi, Car, Coffee, BedDouble, ChevronDown, Instagram, Facebook, Send, CheckCircle2, Clock3, ShieldCheck, Sparkles, CalendarDays, Users, Mail } from 'lucide-react';
import './styles.css';

const PHONE = '2349167641873';
const displayPhone = '+234 916 764 1873';
const photos = {
  exterior: 'https://images.trvl-media.com/lodging/112000000/111240000/111235600/111235527/e1f287c2.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575',
  patio: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/791010108.jpg?hp=1&k=4d65ff9521768ed49997cbed224f44d4f6f65ca1aa2e463ce1e29c8635836041&o=',
  gate: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/659406460.jpg?hp=1&k=c2c7c752cba553bc32ae051d4f028d0c541f965473da2635dfe5ec82a9202fc2&o=',
  suite: 'https://content.skyscnr.com/available/2121383346/2121383346_WxH.jpg',
  room: 'https://images.trvl-media.com/lodging/112000000/111240000/111235600/111235527/8ba0302e.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575'
};

const rooms = [
  {name:'Deluxe King Suite', type:'Suite', detail:'A spacious retreat for guests who want room to unwind.', size:'23 m²', bed:'1 extra-large double bed', image:photos.suite, tag:'Featured stay'},
  {name:'Deluxe King Room', type:'Double room', detail:'A comfortable private room designed for an easy, restful stay.', size:'Varies by room', bed:'1 extra-large double bed', image:photos.room},
  {name:'Studio Apartment', type:'Studio', detail:'A self-contained space with practical in-room comforts.', size:'19 m²', bed:'1 large double bed', image:photos.room},
  {name:'One-Bedroom Apartment', type:'Apartment', detail:'A flexible apartment option with a separate living area.', size:'24 m²', bed:'1 double bed + 2 sofa beds', image:photos.suite}
];

const services = [
  {icon:BedDouble,title:'Comfortable accommodation',desc:'A choice of rooms, suites, studios and apartment-style stays.'},
  {icon:Wifi,title:'Complimentary Wi-Fi',desc:'Stay connected during your visit with guest Wi-Fi.'},
  {icon:Car,title:'Private parking',desc:'On-site private parking for guests arriving by car.'},
  {icon:Coffee,title:'In-room refreshments',desc:'Tea and coffee-making facilities in selected room categories.'},
  {icon:Sparkles,title:'Guest-focused care',desc:'Room service and support to help make your stay convenient.'},
  {icon:ShieldCheck,title:'A private, welcoming setting',desc:'A gated property with private entrances to guest accommodation.'}
];

function App(){
  const [menuOpen,setMenuOpen] = useState(false);
  const [booking,setBooking] = useState({checkin:'',checkout:'',guests:'2',room:'Deluxe King Suite',name:'',contact:'',notes:''});
  const [sent,setSent] = useState(false);
  const [activePhoto,setActivePhoto] = useState(0);
  const gallery = [photos.exterior,photos.patio,photos.suite,photos.room,photos.gate];
  const update = (e)=>setBooking({...booking,[e.target.name]:e.target.value});
  const sendBooking = (e)=>{
    e.preventDefault();
    const msg = `Hello Umbrella Properties, I would like to make a reservation enquiry.%0AName: ${encodeURIComponent(booking.name)}%0AContact: ${encodeURIComponent(booking.contact)}%0ARoom: ${encodeURIComponent(booking.room)}%0ACheck-in: ${booking.checkin}%0ACheck-out: ${booking.checkout}%0AGuests: ${booking.guests}%0ASpecial requests: ${encodeURIComponent(booking.notes || 'None')}`;
    window.open(`https://wa.me/${PHONE}?text=${msg}`,'_blank','noopener,noreferrer');
    setSent(true);
  };
  const nav = [['Home','#home'],['About','#about'],['Accommodation','#accommodation'],['Our Services','#services'],['Our Team','#team'],['Gallery','#gallery'],['Contact','#contact']];
  return <div>
    <div className="topbar"><div className="wrap topbar-inner"><span><MapPin size={13}/> Molarere Junction, Moniya, Ibadan</span><a href={`tel:+${PHONE}`}><Phone size={13}/> {displayPhone}</a><span className="top-note">A welcoming stay in Ibadan</span></div></div>
    <header className="header"><div className="wrap nav-wrap">
      <a href="#home" className="brand"><span className="brand-mark">U</span><span><b>UMBRELLA</b><small>PROPERTIES · HOTELS & APARTMENTS</small></span></a>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav open':'nav'}>{nav.map(([n,l])=><a key={n} href={l} onClick={()=>setMenuOpen(false)}>{n}</a>)}<a className="nav-cta" href="#booking">Make an enquiry <ArrowUpRight size={15}/></a></nav>
    </div></header>

    <main>
      <section className="hero" id="home" style={{backgroundImage:`linear-gradient(90deg,rgba(11,25,22,.84),rgba(11,25,22,.42) 55%,rgba(11,25,22,.12)),url("${photos.exterior}")`}}>
        <div className="wrap hero-content"><div className="eyebrow light"><span></span> YOUR STAY, THOUGHTFULLY CONSIDERED</div>
          <h1>Make room for<br/><em>a better stay.</em></h1>
          <p>Discover a welcoming place to pause, settle in and feel at ease at Umbrella Properties Hotels & Apartments, Moniya, Ibadan.</p>
          <div className="hero-actions"><a className="btn btn-gold" href="#booking">Enquire about a stay <ArrowUpRight size={17}/></a><a className="text-link light-link" href="#accommodation">Explore accommodation <span>→</span></a></div>
        </div>
        <div className="hero-caption"><span>01 / 05</span><span>UMBRELLA PROPERTIES · MONIYA, IBADAN</span></div>
      </section>

      <section className="booking-strip" id="booking"><div className="wrap booking-box"><div className="booking-intro"><span className="eyebrow">PLAN YOUR VISIT</span><h2>Let's find your stay.</h2><p>Send your preferred dates and room choice to our team.</p></div>
        <form className="booking-form" onSubmit={sendBooking}>
          <label><span>Check in</span><input type="date" name="checkin" value={booking.checkin} onChange={update} required/></label>
          <label><span>Check out</span><input type="date" name="checkout" value={booking.checkout} onChange={update} required/></label>
          <label><span>Guests</span><select name="guests" value={booking.guests} onChange={update}><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></label>
          <button className="btn btn-dark" type="submit">Check with us <ArrowUpRight size={16}/></button>
        </form>
      </div></section>

      <section className="section about" id="about"><div className="wrap two-col">
        <div className="about-visual"><img src={photos.patio} alt="Outdoor seating courtyard at Umbrella Properties" /><div className="image-note"><b>UMB. / MONIYA</b><span>A place to arrive and unwind</span></div></div>
        <div className="about-copy"><span className="eyebrow">A WARM WELCOME</span><h2>Space to settle in.<br/><em>Room to feel at home.</em></h2><p className="lead">At Umbrella Properties Hotels & Apartments, we bring together private accommodation and practical comforts in Moniya, Ibadan.</p><p>Whether you're visiting for a short break, travelling for work or planning a longer stay, explore a range of rooms and apartment-style options to suit your plans.</p><a className="under-link" href="#accommodation">Discover our accommodation <ArrowUpRight size={16}/></a></div>
      </div></section>

      <section className="section rooms-section" id="accommodation"><div className="wrap"><div className="section-head"><div><span className="eyebrow">STAY YOUR WAY</span><h2>Find your <em>kind of room.</em></h2></div><p>Explore a selection of accommodation options. Availability and rates are confirmed directly by our reservations team.</p></div>
        <div className="room-grid">{rooms.map((r,i)=><article className="room-card" key={r.name}><div className="room-image"><img src={r.image} alt={`${r.name} at Umbrella Properties`}/>{r.tag&&<span className="room-tag">{r.tag}</span>}<span className="room-number">0{i+1}</span></div><div className="room-info"><span className="room-type">{r.type}</span><h3>{r.name}</h3><p>{r.detail}</p><div className="room-meta"><span><BedDouble size={14}/>{r.bed}</span><span>{r.size}</span></div><a href="#booking" onClick={()=>setBooking({...booking,room:r.name})} className="under-link">Enquire about this room <ArrowUpRight size={15}/></a></div></article>)}</div>
      </div></section>

      <section className="section services-section" id="services"><div className="wrap"><div className="center-head"><span className="eyebrow">THE DETAILS THAT MATTER</span><h2>Our services & <em>facilities.</em></h2><p>Thoughtful essentials and guest conveniences for a more comfortable visit.</p></div><div className="service-grid">{services.map((s,i)=><div className="service-card" key={s.title}><div className="service-icon"><s.icon size={22}/></div><span className="service-no">0{i+1}</span><h3>{s.title}</h3><p>{s.desc}</p></div>)}</div><p className="fine-print">Service availability may vary by room type and operating arrangements. Please confirm specific requirements with the property before booking.</p></div></section>

      <section className="team-section" id="team"><div className="wrap team-layout"><div className="team-copy"><span className="eyebrow light">THE PEOPLE BEHIND YOUR STAY</span><h2>Hospitality is<br/><em>people first.</em></h2><p>Every welcoming stay begins with people who care about the details. Our team section is being prepared with the property’s approved staff profiles and photographs.</p><a className="text-link light-link" href="#contact">Speak with our team <span>→</span></a></div><div className="team-photo"><img src={photos.exterior} alt="Umbrella Properties hotel exterior"/><div className="team-overlay"><span>OUR TEAM</span><b>Here to help make<br/>your stay a good one.</b></div></div></div></section>

      <section className="section gallery-section" id="gallery"><div className="wrap"><div className="section-head"><div><span className="eyebrow">A CLOSER LOOK</span><h2>Spaces worth <em>exploring.</em></h2></div><p>A glimpse of the property and guest spaces at Umbrella Properties.</p></div><div className="gallery-layout"><div className="gallery-main"><img src={gallery[activePhoto]} alt="Umbrella Properties photo gallery"/></div><div className="gallery-side">{gallery.map((src,i)=><button key={src} onClick={()=>setActivePhoto(i)} className={activePhoto===i?'gallery-thumb selected':'gallery-thumb'}><img src={src} alt={`Property view ${i+1}`}/><span>0{i+1}</span></button>)}</div></div><div className="gallery-credit">Property photographs sourced from public accommodation listings. Final gallery should be approved by management.</div></div></section>

      <section className="location-section" id="contact"><div className="wrap location-grid"><div><span className="eyebrow light">COME FIND US</span><h2>Your next stay<br/><em>starts here.</em></h2><p>Find Umbrella Properties Hotels & Apartments at Molarere Junction, Moniya Train Station Road, Ibadan, Nigeria.</p><div className="contact-lines"><a href={`tel:+${PHONE}`}><Phone size={17}/>{displayPhone}</a><span><MapPin size={17}/>Molarere Junction, Moniya, Ibadan</span></div><a className="btn btn-gold" href="https://www.google.com/maps/search/?api=1&query=Umbrella+Properties+Hotels+and+Apartments+Moniya+Ibadan" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></div><div className="map-frame"><iframe title="Map showing Umbrella Properties in Moniya, Ibadan" src="https://maps.google.com/maps?q=Umbrella%20Properties%20Hotels%20and%20Apartments%20Moniya%20Ibadan&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe></div></div></section>

      <section className="section enquiry-section"><div className="wrap enquiry-wrap"><div><span className="eyebrow">RESERVATIONS & ENQUIRIES</span><h2>Tell us what<br/><em>you have in mind.</em></h2><p>Share your preferred dates and requirements. Our team can follow up to confirm room availability, rates and booking details.</p></div><form className="enquiry-form" onSubmit={sendBooking}><div className="form-row"><label>Your name<input name="name" value={booking.name} onChange={update} placeholder="Full name" required/></label><label>Phone / WhatsApp<input name="contact" value={booking.contact} onChange={update} placeholder="+234..." required/></label></div><div className="form-row"><label>Preferred room<select name="room" value={booking.room} onChange={update}>{rooms.map(r=><option key={r.name}>{r.name}</option>)}</select></label><label>Number of guests<select name="guests" value={booking.guests} onChange={update}><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></label></div><label>Anything else we should know?<textarea name="notes" value={booking.notes} onChange={update} rows="3" placeholder="Share any special requests..."/></label><button className="btn btn-dark full-btn" type="submit">Send reservation enquiry on WhatsApp <Send size={16}/></button>{sent&&<p className="success"><CheckCircle2 size={16}/> Your WhatsApp enquiry is ready. Complete sending it in WhatsApp.</p>}</form></div></section>
    </main>

    <footer className="footer"><div className="wrap"><div className="footer-top"><a href="#home" className="brand brand-footer"><span className="brand-mark">U</span><span><b>UMBRELLA</b><small>PROPERTIES · HOTELS & APARTMENTS</small></span></a><p>A welcoming place to stay in<br/>Moniya, Ibadan.</p><a href="#home" className="back-top">Back to top ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Umbrella Properties Hotels & Apartments.</span><span>Moniya · Ibadan · Nigeria</span><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={13}/></a></div></div></footer>
    <a className="floating-wa" href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hello Umbrella Properties, I would like to make an enquiry.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Phone size={19}/></a>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
