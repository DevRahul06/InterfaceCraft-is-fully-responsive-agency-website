import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
export function Marquee({items,light=false,reverse=false}:{items:string[];light?:boolean;reverse?:boolean}) {
 const reduced=useReducedMotion(); const base=useMotionValue(0),x=useTransform(base,v=>`${v}%`),speed=useSpring(1,{stiffness:70,damping:20}); const hovering=useRef(false);
 useAnimationFrame((_,delta)=>{if(reduced)return;speed.set(hovering.current?0:.65);let next=base.get()+(reverse?1:-1)*speed.get()*delta/22;if(next<=-50)next=0;if(next>=0)next=-50;base.set(next)});
 return <div className={`marquee-mask ${light?'marquee-light':''}`} onMouseEnter={()=>hovering.current=true} onMouseLeave={()=>hovering.current=false}><motion.div className="marquee-track" style={{x:reduced?0:x}}>{[...items,...items].map((item,i)=><span key={`${item}${i}`} className="quote-pill">{item}</span>)}</motion.div></div>
}
