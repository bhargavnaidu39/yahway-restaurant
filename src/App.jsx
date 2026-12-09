import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, MapPin, Menu as MenuIcon, Phone, Star, X, Utensils, Navigation } from "lucide-react";

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Yahway+Family+Restaurant+MVP+Colony+Visakhapatnam";
const foodPhotos = [
  ["https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=85","Restaurant food"],
  ["https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1000&q=85","Indian meal"],
  ["https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=85","Fresh curry"]
];
function Reveal({children,delay=0,className=""}) {
  return <motion.div className={className} initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
export default function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const links = [["Our story","#story"],["Gallery","#gallery"],["Visit us","#visit"]];
  return <div className="site-shell">
    <div className="announcement"><span className="dot"/> A warm welcome awaits at Yahway Family Restaurant</div>
    <header className="header">
      <a className="brand" href="#home"><span className="brand-mark"><Utensils size={19}/></span><span className="brand-copy"><strong>YAHWAY</strong><small>FAMILY RESTAURANT</small></span></a>
      <nav className={menuOpen?"nav nav-open":"nav"}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="#visit" onClick={()=>setMenuOpen(false)}>Find us <ArrowUpRight size={15}/></a></nav>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<MenuIcon/>}</button>
    </header>
    <main>
      <section className="hero" id="home"><div className="hero-image"/><div className="hero-shade"/>
        <div className="hero-content">
          <motion.div className="eyebrow light" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span/> GOOD FOOD. GOOD MOMENTS.</motion.div>
          <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.1}}>Gather around<br/>something <em>delicious.</em></motion.h1>
          <motion.p initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.2}}>Your neighbourhood family restaurant in MVP Colony, Visakhapatnam. Come hungry, leave happy.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}><a className="button button-gold" href="#gallery">Explore the experience <ArrowRight size={17}/></a><a className="text-link light-link" href={mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></motion.div>
        </div>
        <div className="hero-bottom"><span>INDIAN · CHINESE · TANDOORI</span><a href="#story">SCROLL TO DISCOVER <ArrowDown size={14}/></a></div>
        <div className="hero-stamp"><span className="stamp-stars">★★★★★</span><strong>4.6 / 5</strong><small>GOOGLE · 16 REVIEWS</small></div>
      </section>
      <section className="intro section-pad" id="story">
        <Reveal className="intro-label"><span className="eyebrow"><span/> A PLACE TO COME TOGETHER</span></Reveal>
        <Reveal className="intro-copy" delay={.1}><h2>Made for sharing.<br/><em>Remembered for the moments.</em></h2><p>Yahway Family Restaurant brings Indian, Chinese and tandoori cuisine together in MVP Colony. Whether it is a family meal or a casual get-together, there is always room at the table.</p><a className="text-link dark-link" href="#visit">Plan your visit <ArrowUpRight size={16}/></a></Reveal>
        <Reveal className="intro-aside" delay={.2}><div className="aside-rule"/><Star size={22}/><p>A neighbourhood spot for good food and time well spent.</p></Reveal>
      </section>
      <section className="cuisine-band"><div className="cuisine-inner"><span>ON THE TABLE</span><strong>Indian</strong><i>✳</i><strong>Chinese</strong><i>✳</i><strong>Tandoori</strong></div></section>
      <section className="gallery section-pad" id="gallery">
        <Reveal className="section-heading"><div><span className="eyebrow"><span/> A LITTLE TASTE OF YAHWAY</span><h2>Good food brings<br/><em>everyone closer.</em></h2></div><p>Take a look around. Our gallery will grow with more photographs from the restaurant.</p></Reveal>
        <div className="photo-grid">{foodPhotos.map(([src,alt],i)=><Reveal key={src} delay={i*.1} className={i===1?"photo-card photo-tall":"photo-card"}><img src={src} alt={alt} loading="lazy"/><span className="photo-number">0{i+1}</span></Reveal>)}</div>
        <p className="image-note">These are illustrative food photographs, not confirmed photographs of Yahway. We will replace them with restaurant photos.</p>
      </section>
      <section className="visit section-pad" id="visit">
        <div className="visit-text"><Reveal><span className="eyebrow light"><span/> COME ON IN</span><h2>Your table<br/>is <em>waiting.</em></h2><p>Find Yahway Family Restaurant in MVP Colony, Visakhapatnam. Check the latest directions and opening information before you visit.</p><a className="button button-gold" href={mapsUrl} target="_blank" rel="noreferrer"><Navigation size={17}/> Open Google Maps <ArrowUpRight size={16}/></a></Reveal></div>
        <Reveal className="visit-card" delay={.15}><div className="visit-card-top"><span className="visit-icon"><MapPin size={21}/></span><span className="eyebrow">FIND OUR RESTAURANT</span></div><h3>Yahway Family<br/>Restaurant</h3><p className="address">MVP Colony, Visakhapatnam,<br/>Andhra Pradesh, India</p><div className="visit-divider"/>
          <div className="visit-detail"><Clock3 size={17}/><div><strong>Opening hours</strong><span>Listing shows closing at 12:00 AM. Please verify today's hours.</span></div></div>
          <div className="visit-detail"><Star size={17}/><div><strong>Guest rating</strong><span>4.6 out of 5 · 16 Google reviews, as shown in the supplied listing.</span></div></div>
          <a className="card-map-link" href={mapsUrl} target="_blank" rel="noreferrer">View location <ArrowUpRight size={16}/></a>
        </Reveal>
      </section>
      <section className="menu-note section-pad"><Reveal><span className="eyebrow"><span/> THE MENU</span><h2>Something tasty<br/><em>is on its way.</em></h2><p>We are preparing the restaurant's verified menu and prices. Check back soon for the full selection.</p></Reveal></section>
    </main>
    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Utensils size={18}/></span><span className="brand-copy"><strong>YAHWAY</strong><small>FAMILY RESTAURANT</small></span></a><span className="footer-caption">GOOD FOOD. GOOD MOMENTS.</span><a href={mapsUrl} target="_blank" rel="noreferrer">MVP COLONY, VISAKHAPATNAM <ArrowUpRight size={14}/></a><span className="copyright">© {new Date().getFullYear()} Yahway Family Restaurant</span></footer>
  </div>;
}