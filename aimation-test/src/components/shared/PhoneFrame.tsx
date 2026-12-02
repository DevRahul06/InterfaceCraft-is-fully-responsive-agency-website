import { motion } from 'framer-motion';

export function PhoneFrame({ children }: { children: React.ReactNode }) {
 return <div className="phone"><div className="phone-side"/><motion.div className="phone-screen"><div className="status"><span>9:41</span><span>●●● ▰</span></div><div className="dynamic-island"/>{children}</motion.div></div>;
}
