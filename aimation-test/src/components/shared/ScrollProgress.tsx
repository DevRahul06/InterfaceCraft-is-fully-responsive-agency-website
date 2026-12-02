import { motion, useScroll, useSpring } from 'framer-motion';
export function ScrollProgress({ light = false }: { light?: boolean }) { const {scrollYProgress}=useScroll(); const scaleX=useSpring(scrollYProgress,{stiffness:100,damping:30,restDelta:.001}); return <motion.div className={`progress ${light?'progress-light':''}`} style={{scaleX,transformOrigin:'0%'}}/>; }
