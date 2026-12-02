import { useRef } from "react";
import {
  motion,
  useInView,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

type TextBandProps = { text: string; direction?: 1 | -1; speed?: number; className?: string };

/** A looping line of display text. Speeds up, and reverses, with scroll velocity. */
export const TextBand = ({ text, direction = -1, speed = 4, className = "" }: TextBandProps) => {
  const reduce = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const visible = useInView(holder, { margin: "200px" });
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const heading = useRef<1 | -1>(direction);
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || !visible) return;
    let move = heading.current * speed * (delta / 1000);
    if (boost.get() < 0) heading.current = (-direction) as 1 | -1;
    else if (boost.get() > 0) heading.current = direction;
    move += heading.current * move * boost.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <div ref={holder} className={`text-band ${className}`} aria-hidden="true">
      <motion.div className="text-band-track" style={{ x }}>
        {[0, 1].map((copy) => (
          <span key={copy}>
            {Array.from({ length: 4 }, (_, i) => (
              <b key={i}>
                {text}
                <i />
              </b>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/** Two crossing ribbons, like hazard tape across the page. */
export const Ribbons = () => (
  <section className="ribbons" aria-label="Speed. Precision. Performance.">
    <div className="ribbon ribbon-orange">
      <TextBand text="Speed. Precision. Performance." direction={-1} speed={5} />
    </div>
    <div className="ribbon ribbon-dark">
      <TextBand text="We come to you" direction={1} speed={5} />
    </div>
  </section>
);
