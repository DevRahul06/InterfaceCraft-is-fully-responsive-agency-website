import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useRef } from 'react';
export function MagneticButton({ children, href = '#', light = false }: { children: React.ReactNode; href?: string; light?: boolean }) {
 const ref = useRef<HTMLAnchorElement>(null); const reduced = useReducedMotion(); const px = useMotionValue(0); const py = useMotionValue(0); const x = useSpring(px,{stiffness:180,damping:16}); const y = useSpring(py,{stiffness:180,damping:16});
 return <motion.a ref={ref} href={href} className={`magnetic ${light?'magnetic-light':''}`} style={{x: reduced?0:x,y: reduced?0:y}} onMouseMove={e=>{if(reduced||!ref.current)return;const r=ref.current.getBoundingClientRect();px.set((e.clientX-r.left-r.width/2)*.16);py.set((e.clientY-r.top-r.height/2)*.16)}} onMouseLeave={()=>{px.set(0);py.set(0)}} whileHover={reduced?undefined:{scale:1.04}} whileTap={reduced?undefined:{scale:.97}}>{children}<span aria-hidden="true">↗</span></motion.a>
}
