import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from "framer-motion";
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

/** The animations whose speed follows the page's scroll speed: road, streaks, wheels and dust. */
const SPEED_TARGETS = ".road i, .road b, .car-streaks span, .wheel-spin img, .car-dust";

/**
 * A photographic coupe on a moving road. The road, wheels and streaks run at a steady pace; scroll the page
 * and the car accelerates (everything speeds up and the nose lifts), then settles back when you stop.
 */
export const CarScene = () => {
  const reduce = useReducedMotion();
  const lite = useLiteMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sceneRef, { margin: "100px" });
  const animations = useRef<Animation[]>([]);
  const rate = useRef(1);

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const drift = useTransform(scrollY, [0, 800], [0, 200]);

  // Collect the running CSS animations once, after they have started.
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || reduce) return;
    const collect = () => {
      animations.current = scene
        .getAnimations({ subtree: true })
        .filter((animation) => {
          const target = (animation.effect as KeyframeEffect | null)?.target as Element | null;
          return !!target && target.matches(SPEED_TARGETS);
        });
    };
    const timer = window.setTimeout(collect, 300);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  useAnimationFrame(() => {
    if (reduce || !inView) return;
    const speed = Math.min(Math.abs(velocity.get()), 3200);
    const target = 1 + speed / 650;
    // Ease up quickly, settle back a little faster.
    rate.current += (target - rate.current) * (target > rate.current ? 0.12 : 0.2);
    const next = Math.round(rate.current * 100) / 100;
    for (const animation of animations.current) {
      if (Math.abs(animation.playbackRate - next) > 0.03) animation.updatePlaybackRate(next);
    }
    bodyRef.current?.style.setProperty("--lift", `${Math.min((rate.current - 1) * 0.9, 2.2).toFixed(2)}deg`);
  });

  return (
    <div className="car-scene" ref={sceneRef} aria-hidden="true">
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
        <div className="car-body" ref={bodyRef}>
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
        </div>
      </motion.div>
    </div>
  );
};
