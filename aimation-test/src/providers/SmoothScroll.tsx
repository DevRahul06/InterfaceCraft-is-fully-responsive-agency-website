import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useReducedMotion } from 'framer-motion';

const ScrollContext = createContext<Lenis | null>(null);
let singleton: Lenis | null = null;
let lifecycle = 0;
let createdCount = 0;
export const useLenis = () => useContext(ScrollContext);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
 const reduceMotion = useReducedMotion();
 const [lenis, setLenis] = useState<Lenis|null>(null);
 useEffect(() => {
  if (reduceMotion) { setLenis(null); return; }
  ++lifecycle;
  if (!singleton) {
   singleton = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
   createdCount += 1;
   if (import.meta.env.DEV) console.info(`[SmoothScroll] Lenis instances created: ${createdCount}`);
  }
  const instance = singleton;
  setLenis(instance);
  return () => {
   const cleanupGeneration = ++lifecycle;
   queueMicrotask(() => {
    if (lifecycle !== cleanupGeneration || singleton !== instance) return;
    instance.destroy(); singleton = null;
   });
  };
 }, [reduceMotion]);
 return <ScrollContext.Provider value={lenis}>{children}</ScrollContext.Provider>;
}
