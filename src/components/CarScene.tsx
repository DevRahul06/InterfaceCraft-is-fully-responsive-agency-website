import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLiteMotion } from "../hooks/useLiteMotion";

/** One spinning alloy over the photo's wheel, with a faster blurred copy on top to smear the spokes. */
const Wheel = ({ className }: { className: string }) => (
  <span className={`wheel-spin ${className}`}>
    <img className="rim" src="/photos/wheel-rim.webp" width={512} height={512} alt="" decoding="async" />
    <img className="rim-blur" src="/photos/wheel-rim.webp" width={512} height={512} alt="" decoding="async" />
  </span>
);

const streaks = [
  { top: "28%", width: 260, delay: 0, duration: 0.9 },
  { top: "40%", width: 180, delay: 0.35, duration: 0.75 },
  { top: "52%", width: 320, delay: 0.15, duration: 1.1 },
  { top: "62%", width: 220, delay: 0.55, duration: 0.85 },
  { top: "72%", width: 280, delay: 0.25, duration: 1 },
];

/**
 * A photographic coupe on a moving road. The road, lane markings and speed streaks
 * run past, the body rocks on its suspension, and the car drifts with page scroll.
 */
export const CarScene = () => {
  const reduce = useReducedMotion();
  const lite = useLiteMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 800], [0, 200]);

  return (
    <div className="car-scene" aria-hidden="true">
      <div className="road">
        <i />
        <b />
      </div>
      <div className="car-streaks">
        {streaks.map((streak, index) => (
          <span
            key={index}
            style={{ top: streak.top, width: streak.width, animationDelay: `${streak.delay}s`, animationDuration: `${streak.duration}s` }}
          />
        ))}
      </div>
      <motion.div className="car-wrap" style={{ x: reduce || lite ? 0 : drift }}>
        <img
          className="car"
          src="/photos/car-side.webp"
          width={1500}
          height={643}
          alt=""
          decoding="async"
          fetchPriority="high"
        />
        <Wheel className="wheel-rear" />
        <Wheel className="wheel-front" />
        <span className="car-flare" />
        <span className="car-dust dust-a" />
        <span className="car-dust dust-b" />
        <span className="car-dust dust-c" />
      </motion.div>
    </div>
  );
};
