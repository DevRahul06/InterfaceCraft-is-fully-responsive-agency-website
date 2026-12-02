import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle } from 'framer-motion';
import { useMemo, useRef } from 'react';
import { MagneticButton } from '../components/shared/MagneticButton';
import { Marquee } from '../components/shared/Marquee';
import { Navbar } from '../components/shared/Navbar';
import { Reveal } from '../components/shared/Reveal';
import { SplitText } from '../components/shared/SplitText';
import { ScrollProgress } from '../components/shared/ScrollProgress';
import { PhoneAnchor } from '../components/shared/PhoneAnchor';
import { PhoneStage, type StorySections } from './PhoneStage';

const actions=[['↗','Move money','Send it anywhere, with no borders in your way.'],['⇩','Get paid','Collect payments with a link that just works.'],['◉','Build savings','Put your plans in motion, one smart move at a time.'],['♙','Stay connected','Share a simpler way to pay with your people.']];
const objections=['“I’ll remember it later.”','“Too busy to write it down.”','“Wait, what did we decide?”','“It’s all in my head somewhere.”','“No way I’m writing all that.”','“I just want to enjoy the moment.”'];
const ramp=(v:number,a:number,b:number)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)};
const mix=(from:string,to:string,k:number)=>`color-mix(in srgb, ${from}, ${to} ${(k*100).toFixed(1)}%)`;
const easeInOutCubic=(value:number)=>value<.5?4*value*value*value:1-Math.pow(-2*value+2,3)/2;

export function CombinedPage(){
 const heroRef=useRef<HTMLElement>(null),actionsRef=useRef<HTMLElement>(null),paymentsRef=useRef<HTMLElement>(null),cardsRef=useRef<HTMLElement>(null),transitionRef=useRef<HTMLElement>(null),bubblesRef=useRef<HTMLElement>(null),featuresRef=useRef<HTMLElement>(null),noWordsRef=useRef<HTMLElement>(null),testimonialsRef=useRef<HTMLElement>(null),ctaRef=useRef<HTMLElement>(null);
 const sectionRefs=useMemo<StorySections>(()=>({hero:heroRef,actions:actionsRef,payments:paymentsRef,cards:cardsRef,transition:transitionRef,bubbles:bubblesRef,features:featuresRef,noWords:noWordsRef,testimonials:testimonialsRef,cta:ctaRef}),[]);
 const {scrollYProgress:heroProgress}=useScroll({target:sectionRefs.hero,offset:['start start','end start']});const {scrollYProgress:transitionProgress}=useScroll({target:sectionRefs.transition,offset:['start start','end start']});const reduced=useReducedMotion();const heroOpacity=useTransform(heroProgress,[0,.2,.55,.9],[1,1,.12,.12]);const heroBlur=useTransform(heroProgress,[0,.55],[0,3]);const heroBlurFilter=useTransform(heroBlur,v=>`blur(${v}px)`);
 const easedProgress=useTransform(transitionProgress,easeInOutCubic);const reducedTarget=useTransform(transitionProgress,v=>Number(v>=1));const reducedFade=useSpring(reducedTarget,{duration:.2});const themeProgress=reduced?reducedFade:easedProgress;
 // ---- one theme driver: page flips at FLIP, phone leads by ~0.06 so it stays distinct from the page ----
 const PAGE_FLIP=.52,PHONE_FLIP=.46;
 const pageK=useTransform(themeProgress,v=>ramp(v,.46,.58)),phoneK=useTransform(themeProgress,v=>ramp(v,.40,.52));
 const pick=(at:number,dark:string,light:string)=>useTransform(themeProgress,v=>v<at?dark:light);
 const vars={
  '--bg':useTransform(pageK,k=>mix('#000000','#f3f2ee',k)),
  '--text':pick(PAGE_FLIP,'#ffffff','#1f2a30'),
  '--text-muted':pick(PAGE_FLIP,'rgba(255,255,255,.68)','#55646c'),
  '--border':pick(PAGE_FLIP,'rgba(255,255,255,.12)','rgba(31,42,48,.14)'),
  '--surface':useTransform(pageK,k=>mix('#0d0d0d','#ffffff',k)),
  '--surface-2':useTransform(pageK,k=>mix('#19191d','#ebe9e3',k)),
  '--nav-bg':useTransform(pageK,k=>mix('rgba(8,8,8,.78)','rgba(243,242,238,.82)',k)),
  '--nav-text':pick(PAGE_FLIP,'#ffffff','#1f2a30'),
  '--nav-button-bg':pick(PAGE_FLIP,'#ffffff','#1f2a30'),
  '--nav-button-text':pick(PAGE_FLIP,'#080808','#ffffff'),
  '--glow':useTransform(pageK,k=>mix('rgba(161,112,199,.30)','rgba(161,112,199,.14)',k)),
  '--phone-screen-bg':useTransform(phoneK,k=>mix('#080808','#f8f6f2',k)),
  '--phone-text':pick(PHONE_FLIP,'#f7f5f9','#1f2a30'),
  '--phone-muted':pick(PHONE_FLIP,'rgba(255,255,255,.68)','#5b6a72'),
  '--phone-border':pick(PHONE_FLIP,'rgba(255,255,255,.16)','rgba(31,42,48,.16)'),
  '--phone-accent':pick(PHONE_FLIP,'#c3a3e6','#6f52a8'),
  '--phone-surface':useTransform(phoneK,k=>mix('#19191d','#eeece7',k)),
  '--phone-surface-2':useTransform(phoneK,k=>mix('#252525','#e4e1da',k)),
  '--phone-shadow':pick(PHONE_FLIP,'0 36px 100px rgba(0,0,0,.55)','0 28px 70px rgba(31,42,48,.20)'),
  '--chip-bg':pick(PAGE_FLIP,'rgba(255,255,255,.045)','rgba(31,42,48,.05)'),
  '--accent-pink':pick(PAGE_FLIP,'#f5a5ac','#c0476a'),
  '--accent-lilac':pick(PAGE_FLIP,'#c3a3e6','#8a63c4'),
  '--accent-violet':pick(PAGE_FLIP,'#8f8ff5','#5a62c8')
 } as MotionStyle;
 return <motion.div className="combined-site" style={vars}><ScrollProgress light={false}/><Navbar/><PhoneStage sections={sectionRefs}/><motion.main className="combined-page" id="top">
  <section className="story-section pay-hero" ref={sectionRefs.hero} data-phone-section><div className="hero-kicker">A BETTER WAY TO MOVE MONEY <span>✳</span></div><motion.h1 style={{opacity:reduced?1:heroOpacity,filter:reduced?'blur(0px)':heroBlurFilter}}><SplitText label="Money in good hands." lines={['Money in',<em className="gradient-text">good hands.</em>]}/></motion.h1><div className="hero-support"><p>Make room for what’s next. A clearer, calmer way to pay, get paid, and keep moving—with a friend who remembers the details.</p><PhoneAnchor id="hero" screen="intro" rotateZ={-2}/><div className="hero-actions"><MagneticButton href="#download">Get the app</MagneticButton><a className="text-link" href="#features">Discover Payfold <span>↓</span></a></div></div><div className="hero-foot"><span>PAYFOLD + MEMORA</span><span>SCROLL TO EXPLORE　↓</span></div></section>
  <section className="story-section quick-section" id="features" ref={sectionRefs.actions} data-phone-section><div className="quick-copy"><div className="section-intro"><Reveal><span className="eyebrow">EVERYDAY, MADE EASIER</span><h2>More ways to<br/><em>move forward.</em></h2><p>Small details add up. Payfold brings the everyday money moments together in one simple place.</p></Reveal></div><div className="action-grid">{actions.map(([icon,title,desc],i)=><Reveal key={title} transition={{delay:i*.08}}><motion.article className="action-tile" whileHover={{y:-5,borderColor:'rgba(255,255,255,.24)'}}><span className="tile-icon">{icon}</span><h3>{title}</h3><p>{desc}</p><b>↗</b></motion.article></Reveal>)}</div></div><PhoneAnchor id="actions" screen="home"/></section>
  <section className="story-section pay-stat" id="how-it-works" ref={sectionRefs.payments} data-phone-section><PhoneAnchor id="payments" screen="transfer"/><Reveal><span className="eyebrow">BIG PLANS, SMALL FRICTION</span><h2>One million reasons<br/>to feel <em>in control.</em></h2><div className="stat-value">$1,000,000<span>+</span></div><p>Move larger amounts with confidence, clarity, and a little more peace of mind.</p></Reveal></section>
  <section className="story-section pay-cards" ref={sectionRefs.cards} data-phone-section><Reveal><span className="eyebrow">YOUR WALLET, REIMAGINED</span><h2>Say bye to<br/><em>the old way.</em></h2><p>One thoughtful card for all the ways you show up.</p></Reveal><PhoneAnchor id="cards"/><FanCards/></section>
  <section className="story-section color-bridge" ref={sectionRefs.transition} data-phone-section><Reveal><span className="eyebrow">A LITTLE MORE THAN MONEY</span><h2>And one friend<br/>who keeps the<br/><em>whole story.</em></h2><p>Payfold moves your money. Memora holds on to all the little things around it.</p></Reveal><PhoneAnchor id="bridge"/><div className="bridge-spark">✳</div></section>
  <section className="story-section bubble-section" ref={sectionRefs.bubbles} data-phone-section><Reveal><span className="eyebrow">SOUND FAMILIAR?</span><h2>It’s okay.<br/><em>We get it.</em></h2></Reveal><PhoneAnchor id="bubbles"/><div className="bubble-rows"><Marquee light items={objections.slice(0,3)}/><Marquee light reverse items={objections.slice(2,5)}/><Marquee light items={objections.slice(3)}/></div></section>
  <section className="story-section memo-features" ref={sectionRefs.features} data-phone-section><div className="memo-feature"><Reveal><span className="eyebrow">01 / INTERACTION</span><div className="chip-row"><span className="soft-chip">✦ Easy capture</span><span className="soft-chip">◌ Voice notes</span></div><h2>Find what you need, instantly.</h2><p>Save a thought in the moment. Memora gives it a home you can find later.</p><span className="feature-caption">A place for every passing thought</span></Reveal><PhoneAnchor id="feature-one"/><FloatingMemora/></div><div className="memo-feature feature-right"><Reveal><span className="eyebrow">02 / CONVERSATION</span><div className="chip-row"><span className="soft-chip">♡ Natural chat</span><span className="soft-chip">✧ Always there</span></div><h2>Talk it through, like a friend.</h2><p>Pick up where you left off without explaining the whole story again.</p><span className="feature-caption">Good conversations have a long memory</span></Reveal><PhoneAnchor id="feature-two"/></div><div className="memo-feature"><Reveal><span className="eyebrow">03 / ORGANIZED</span><div className="chip-row"><span className="soft-chip">⌕ Find anything</span><span className="soft-chip">◷ Smart recall</span></div><h2>Everything in its right place.</h2><p>Plans, details, and bright ideas are easy to search and simple to revisit.</p><span className="feature-caption">Less searching, more being there</span></Reveal><PhoneAnchor id="feature-three"/></div></section>
  <section className="story-section memo-no" ref={sectionRefs.noWords} data-phone-section><Reveal><span className="eyebrow">LESS OF THE BUSYWORK</span><h2><span>No</span><StrikeWord>Writing</StrikeWord><StrikeWord>Waiting</StrikeWord><StrikeWord>Saving</StrikeWord></h2><p>Just say what’s on your mind. Memora keeps the thread.</p></Reveal><PhoneAnchor id="no-words"/></section>
  <section className="story-section testimonials" id="stories" ref={sectionRefs.testimonials} data-phone-section><Reveal><span className="eyebrow">GOOD COMPANY, BETTER MONEY</span><h2>Trusted by people<br/>on the <em>move.</em></h2><div className="avatar-stack"><i>AM</i><i>JR</i><i>TK</i><i>SL</i><i>+500k</i></div></Reveal><PhoneAnchor id="testimonials"/><div className="marquee-set"><Marquee light items={['“The easiest part of my week.” — Sam','“Finally, money feels manageable.” — Riley','“It just makes sense.” — Jordan']}/><Marquee light reverse items={['“A little more freedom, every day.” — Ana','“Thoughtful in all the right places.” — Max','“The app I actually enjoy opening.” — Lee']}/></div></section>
  <section className="story-section final-cta" id="download" ref={sectionRefs.cta} data-phone-section><Reveal><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Your money.<br/><em>Your memory.</em></h2><p>Payfold moves you forward. Memora keeps the moments close.</p><MagneticButton>Get the Payfold app</MagneticButton></Reveal><PhoneAnchor id="cta"/><OrbitGlyphs/></section>
  <SiteFooter/>
 </motion.main></motion.div>
}

function StrikeWord({children}:{children:string}){const reduced=useReducedMotion();return <span className="strike-word">{children}<motion.i initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true,amount:.6}} transition={{duration:reduced?.25:.7,ease:[.16,1,.3,1]}}/></span>}
function FloatingMemora(){const reduced=useReducedMotion();return <div className="floating-memora"><motion.div className="memora-float chat-float" animate={reduced?undefined:{y:[0,-9,0]}} transition={{duration:4,repeat:Infinity,ease:'easeInOut'}}>Thursday at 4. You wanted to talk about Kyoto <span className="typing-dots"><i/><i/><i/></span></motion.div><motion.div className="memora-float note-float" animate={reduced?undefined:{y:[0,7,0]}} transition={{duration:4.8,repeat:Infinity,ease:'easeInOut'}}>✈ <b>Kyoto trip</b><small>May 12 · with Priya</small></motion.div></div>}
function FanCards(){const ref=useRef<HTMLDivElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});const a=useTransform(scrollYProgress,[0,.5,1],[30,0,-75]),b=useTransform(scrollYProgress,[0,.5,1],[10,0,-30]),c=useTransform(scrollYProgress,[0,.5,1],[-20,0,70]);return <div ref={ref} className="fan-cards" aria-label="Payfold cards"><motion.div style={{x:a,rotate:-13}} whileHover={{y:-12}} className="fan-card fan-a">PAYFOLD <span>◒</span><b>•••• 3241</b></motion.div><motion.div style={{x:b,rotate:0}} whileHover={{y:-12}} className="fan-card fan-b">PAYFOLD <span>◒</span><b>•••• 1086</b></motion.div><motion.div style={{x:c,rotate:13}} whileHover={{y:-12}} className="fan-card fan-c">PAYFOLD <span>◒</span><b>•••• 7620</b></motion.div></div>}
function OrbitGlyphs(){const reduced=useReducedMotion();return <motion.div className="cta-orbit" style={{x:'-50%',y:'-50%'}} animate={reduced?undefined:{rotate:360}} transition={reduced?undefined:{duration:40,repeat:Infinity,ease:'linear'}}>{['✧','◌','✳','·'].map((g,i)=><span className={`glyph glyph-${i}`} key={g}>{g}</span>)}</motion.div>}
function SiteFooter(){return <footer className="site-footer combined-footer"><div className="footer-top"><a className="brand" href="#top"><span className="brand-mark">◒</span>Payfold</a><p>Your money and your memory, in good hands.</p><div className="footer-links"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#stories">Stories</a><a href="#download">Download</a></div></div><Reveal className="footer-word-reveal"><div className="footer-word">Payfold</div></Reveal><div className="footer-bottom"><span>© 2025 Payfold Studio</span><span>MADE FOR THE MOMENTS IN BETWEEN　✳</span></div></footer>}
