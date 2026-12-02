import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export function SplitText({lines,label,className=''}:{lines:ReactNode[];label:string;className?:string}){
 const reduced=useReducedMotion();
 return <span className={`split-text ${className}`} aria-label={label}>{lines.map((line,i)=><span className="split-text-line" key={i} aria-hidden="true"><motion.span initial={reduced?{opacity:0}:{y:'110%'}} animate={{y:0,opacity:1}} transition={{duration:.8,delay:i*.09,ease:[.16,1,.3,1]}}>{line}</motion.span></span>)}</span>;
}
