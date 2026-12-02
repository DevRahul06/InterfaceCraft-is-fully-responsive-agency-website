import { useEffect } from "react";
import { useLiteMotion } from "../hooks/useLiteMotion";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Slow aurora of blurred orange light that eases toward the pointer, with a faint
 * masked grid. Pattern inspired by the "Aurora Hero" component on 21st.dev.
 */
export const AuroraBackground = ({ className = "" }: { className?: string }) => {
  const reduce = useReducedMotion();
  const lite = useLiteMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 36, damping: 22, mass: 1.2 });
  const y = useSpring(py, { stiffness: 36, damping: 22, mass: 1.2 });

  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 1600], [0, -140]);

  useEffect(() => {
    if (reduce || lite) return;
    const move = (event: PointerEvent) => {
      px.set((event.clientX / window.innerWidth - 0.5) * 90);
      py.set((event.clientY / window.innerHeight - 0.5) * 60);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, lite, px, py]);

  return (
    <motion.div className={`aurora ${className}`} style={{ y: reduce ? 0 : drift }} aria-hidden="true">
      <motion.span className="aurora-blob blob-a" style={{ x, y }} />
      <motion.span className="aurora-blob blob-b" style={{ x: y, y: x }} />
      <span className="aurora-blob blob-c" />
      <span className="aurora-grid" />
    </motion.div>
  );
};
