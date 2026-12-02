import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { reveal, viewport } from '../../lib/motion';
export function Reveal({ children, ...props }: HTMLMotionProps<'div'>) { const reduced=useReducedMotion(); const variants=reduced?{hidden:{opacity:0},show:{opacity:1,transition:{duration:.35}}}:reveal; return <motion.div variants={variants} initial="hidden" whileInView="show" viewport={viewport} {...props}>{children}</motion.div>; }
