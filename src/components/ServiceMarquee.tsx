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
import { Sparkles } from "lucide-react";
import { catalog } from "../data/site";

const names = catalog.flatMap((category) => category.items.map((item) => item.name));
const half = Math.ceil(names.length / 2);
const rows = [names.slice(0, half), names.slice(half)];

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

type RowProps = { items: string[]; direction: 1 | -1; speed: number };

/** One ticker row. Speeds up and can reverse with the page's scroll velocity. */
const MarqueeRow = ({ items, direction, speed }: RowProps) => {
  const reduce = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const visible = useInView(holder, { margin: "200px" });
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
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
    <div className="marquee-row" ref={holder}>
      <motion.div className="marquee-track" style={{ x }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden="true">
            {items.map((name) => (
              <li key={`${copy}-${name}`}>
                <Sparkles size={14} /> {name}
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
};

/** Two opposing, scroll-reactive tickers listing every service. */
export const ServiceMarquee = () => (
  <div className="marquee" aria-label="Services we offer">
    <MarqueeRow items={rows[0]} direction={-1} speed={3.2} />
    <MarqueeRow items={rows[1]} direction={1} speed={3.2} />
    <ul className="sr-only">
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  </div>
);
