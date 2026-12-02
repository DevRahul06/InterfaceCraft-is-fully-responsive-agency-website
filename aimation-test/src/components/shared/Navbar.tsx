import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';
import { useLenis } from '../../providers/SmoothScroll';

export function Navbar() {
 const [open,setOpen]=useState(false),[visible,setVisible]=useState(true); const {scrollY}=useScroll(); const lenis=useLenis();
 useMotionValueEvent(scrollY,'change',v=>{const prev=scrollY.getPrevious()??0;if(v<60)setVisible(true);else if(Math.abs(v-prev)>2)setVisible(v<prev)});
 const links=[['Features','#features'],['How it works','#how-it-works'],['Stories','#stories'],['Download','#download']];
 const go=(e:React.MouseEvent<HTMLAnchorElement>,target:string)=>{e.preventDefault();const el=document.querySelector(target);if(el){if(lenis)lenis.scrollTo(el,{offset:-82,duration:1.2});else el.scrollIntoView({behavior:'auto'})}setOpen(false)};
 return <motion.header className="navbar combined-navbar" initial={{y:-80,opacity:0}} animate={{y:visible?0:-100,opacity:visible?1:0}} transition={{duration:.5,ease:[.16,1,.3,1]}}>
  <a className="brand" href="#top" onClick={e=>go(e,'#top')}><span className="brand-mark">◒</span>Payfold</a>
  <nav className="nav-links">{links.map(([label,target])=><a href={target} key={target} onClick={e=>go(e,target)}>{label}</a>)}</nav>
  <motion.a className="nav-cta" href="#download" onClick={e=>go(e,'#download')}>Get app <span>↗</span></motion.a>
  <button className="menu-toggle" onClick={()=>setOpen(v=>!v)} aria-label={open?'Close menu':'Open menu'}><span/><span/></button>
  <AnimatePresence>{open&&<motion.div className="mobile-menu combined-menu" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><button onClick={()=>setOpen(false)}>Close ×</button>{links.map(([label,target],i)=><motion.a key={target} href={target} initial={{y:22,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:i*.06}} onClick={e=>go(e,target)}>{label}</motion.a>)}<a href="#download" onClick={e=>go(e,'#download')}>Get app ↗</a></motion.div>}</AnimatePresence>
 </motion.header>
}
