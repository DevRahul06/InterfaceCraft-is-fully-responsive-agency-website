import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, type RefObject } from 'react';
import { PhoneFrame } from '../components/shared/PhoneFrame';

export type StorySections = { hero:RefObject<HTMLElement>; actions:RefObject<HTMLElement>; payments:RefObject<HTMLElement>; cards:RefObject<HTMLElement>; transition:RefObject<HTMLElement>; bubbles:RefObject<HTMLElement>; features:RefObject<HTMLElement>; noWords:RefObject<HTMLElement>; testimonials:RefObject<HTMLElement>; cta:RefObject<HTMLElement> };
type ScreenKind = 'intro'|'home'|'transfer';
type Anchor = { id:string; x:number; docY:number; scale:number; rotateX:number; rotateY:number; rotateZ:number; screen:ScreenKind };
const ids = ['intro','home','transfer'] as const;
const smoothstep = (v:number) => { const t=Math.max(0,Math.min(1,v)); return t*t*(3-2*t); };

function Screen({kind}:{kind:ScreenKind}) {
 return <div className={`app-ui screen-${kind}`}>
  {kind==='intro'&&<><div className="pay-logo"><b>◒</b> payfold</div><div className="donut"/><p className="screen-label">MONEY, WITHOUT BORDERS</p><h3>Borderless<br/>payments.</h3><button className="screen-button">Get started <span>↗</span></button></>}
  {kind==='home'&&<><div className="screen-top"><span><small>Good morning,</small><b>Alex Morgan</b></span><div className="avatar av2">AM</div></div><div className="add-card">＋ <span>Add your new card</span> <b>›</b></div><div className="bank-card"><div className="card-label">PAYFOLD <span>◒</span></div><div className="card-number">•••• &nbsp;•••• &nbsp;•••• &nbsp;3241</div><div className="card-footer"><div><small>Total Balance</small><b>$214,453.00</b></div><i>VISA</i></div></div><div className="screen-actions">{['↗','↙','◉','♙'].map((a,i)=><div key={a}><span>{a}</span><small>{['Transfer','Request','Savings','Contact'][i]}</small></div>)}</div><div className="history-title"><b>Recent activity</b><small>See all</small></div><div className="transaction-list">{[['Northstar Coffee','Today · 9:41 AM','− $8.50'],['Studio Supply','Yesterday','− $124.00'],['Morrow Market','Monday','− $42.18']].map(r=><div className="transaction" key={r[0]}><span className="merchant-icon">{r[0][0]}</span><div><b>{r[0]}</b><small>{r[1]}</small></div><strong>{r[2]}</strong></div>)}</div><div className="bottom-nav"><span>⌂</span><span>↕</span><b>▦</b><span>◷</span><span>◉</span></div></>}
  {kind==='transfer'&&<><div className="screen-top"><span>‹ &nbsp; Back</span><span>•••</span></div><p className="screen-label">SEND MONEY</p><h3>Transfer<br/>money</h3><div className="receiver"><div className="avatar av1">JM</div><div><b>Jordan Miller</b><small>•••• 4028 · Personal</small></div></div><div className="amount">$1,000,000<span>.00</span></div><div className="note-box">Add a note <span>＋</span></div><button className="screen-button">Send <span>↗</span></button></>}
 </div>;
}

export function PhoneStage({sections}:{sections:StorySections}) {
 const {scrollY}=useScroll(); const reduced=useReducedMotion(); const scroll=scrollY;
 const anchors=useRef<Anchor[]>([]); const viewport=useRef({w:window.innerWidth,h:window.innerHeight,phoneH:600}); const ctaEnd=useRef(Number.POSITIVE_INFINITY);
 const layoutRevision=useMotionValue(0);
 useEffect(()=>{
  let timer=0;
  const measure=()=>{
   const w=window.visualViewport?.width??window.innerWidth,h=window.visualViewport?.height??window.innerHeight; const phone=document.querySelector<HTMLElement>('.phone-holder'); const phoneH=phone?parseFloat(getComputedStyle(phone).height):600; viewport.current={w,h,phoneH:Number.isFinite(phoneH)?phoneH:600};
   anchors.current=[...document.querySelectorAll<HTMLElement>('[data-phone-anchor]')].map(node=>{const r=node.getBoundingClientRect();return{id:node.dataset.phoneAnchor??'',x:r.left+r.width/2-w/2,docY:r.top+window.scrollY+r.height/2,scale:Number(node.dataset.phoneScale)||1,rotateX:Number(node.dataset.phoneRotateX)||0,rotateY:Number(node.dataset.phoneRotateY)||0,rotateZ:Number(node.dataset.phoneRotateZ)||0,screen:(node.dataset.phoneScreen==='intro'||node.dataset.phoneScreen==='transfer'?node.dataset.phoneScreen:'home') as ScreenKind};}).sort((a,b)=>a.docY-b.docY);
   const cta=sections.cta.current; ctaEnd.current=cta?cta.getBoundingClientRect().bottom+window.scrollY:Number.POSITIVE_INFINITY;
   layoutRevision.set(layoutRevision.get()+1);
  };
  const schedule=()=>{window.clearTimeout(timer);timer=window.setTimeout(measure,80)};
  measure(); const ro=new ResizeObserver(schedule); document.querySelectorAll('section,[data-phone-anchor],img').forEach(el=>ro.observe(el)); window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule); document.fonts?.ready.then(schedule); document.querySelectorAll('img').forEach(img=>img.addEventListener('load',schedule,{once:true}));
  return()=>{clearTimeout(timer);ro.disconnect();window.removeEventListener('resize',schedule);window.visualViewport?.removeEventListener('resize',schedule)};
 },[sections]);
 const sample=(value:number,field:'x'|'y'|'scale'|'rotateX'|'rotateY'|'rotateZ')=>{
  const list=anchors.current,h=viewport.current.h;if(!list.length)return field==='scale'?1:0;
  const weights=list.map(a=>{const distance=Math.abs(a.docY-value-h/2);return smoothstep(1-distance/(h*.85));});
  const keepPhoneInView=(y:number)=>{if(field!=='y')return y;const limit=Math.max(0,(h-viewport.current.phoneH)/2-12);return Math.max(-limit,Math.min(limit,y));};
  if(reduced){const index=weights.indexOf(Math.max(...weights));const a=list[index];return field==='x'?a.x:field==='y'?keepPhoneInView(a.docY-value-h/2):a[field];}
  const total=weights.reduce((s,v)=>s+v,0)||1;
  const result=list.reduce((sum,a,i)=>sum+weights[i]*(field==='x'?a.x:field==='y'?a.docY-value-h/2:a[field]),0)/total;
  return field==='y'?keepPhoneInView(result):result;
 };
 const x=useTransform([scroll,layoutRevision],([v])=>sample(Number(v),'x')),y=useTransform([scroll,layoutRevision],([v])=>sample(Number(v),'y')),scale=useTransform([scroll,layoutRevision],([v])=>sample(Number(v),'scale')),rotateX=useTransform([scroll,layoutRevision],([v])=>sample(Number(v),'rotateX')),rotateY=useTransform([scroll,layoutRevision],([v])=>sample(Number(v),'rotateY')),rotateZ=useTransform([scroll,layoutRevision],([v])=>sample(Number(v),'rotateZ'));
 const visibility=useTransform([scroll,layoutRevision],([v])=>Number(v)+viewport.current.h>=ctaEnd.current?'hidden':'visible'); const opacity=useTransform([scroll,layoutRevision],([v])=>Number(v)+viewport.current.h>=ctaEnd.current?0:1);
 const screenOpacity=(kind:ScreenKind)=>useTransform([scroll,layoutRevision],([value])=>{const v=Number(value),list=anchors.current,h=viewport.current.h;if(!list.length)return kind==='home'?1:0;let nearest=list[0],distance=Math.abs(nearest.docY-v-h/2);for(let i=1;i<list.length;i++){const nextDistance=Math.abs(list[i].docY-v-h/2);if(nextDistance<distance){nearest=list[i];distance=nextDistance;}}return nearest.screen===kind?1:0;});
 const intro=screenOpacity('intro'),home=screenOpacity('home'),transfer=screenOpacity('transfer');
 return <motion.div className="phone-stage" aria-hidden="true" style={{opacity,visibility}}><motion.div className="phone-holder" style={{x,y,scale,rotateX,rotateY,rotateZ,transformPerspective:1200}}><div className="phone-glow"/><PhoneFrame>{ids.map(kind=><motion.div className="screen-layer" key={kind} style={{opacity:kind==='intro'?intro:kind==='home'?home:transfer}}><Screen kind={kind}/></motion.div>)}</PhoneFrame></motion.div></motion.div>;
}
