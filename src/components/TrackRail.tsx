import { useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/** A lap-timing rail fixed to the right edge; the dot is you, moving through the page's three sectors. */
export const TrackRail = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const top = useTransform(progress, (value) => `${value * 100}%`);
  const [sector, setSector] = useState(1);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setSector(value < 0.34 ? 1 : value < 0.67 ? 2 : 3);
  });

  if (reduce) return null;
  return (
    <div className="track-rail" aria-hidden="true">
      <span className="rail-label">S{sector}</span>
      <span className="rail-line">
        <motion.span className="rail-fill" style={{ scaleY: progress }} />
        <i style={{ top: "33.5%" }} />
        <i style={{ top: "66.5%" }} />
      </span>
      <motion.span className="rail-dot" style={{ top }} />
    </div>
  );
};
