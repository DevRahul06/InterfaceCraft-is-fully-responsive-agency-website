import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { catalog } from "../data/site";
import { Reveal } from "./Reveal";

const serviceCount = catalog.reduce((sum, category) => sum + category.items.length, 0);

const stats = [
  { value: 3, suffix: " min", label: "Partner search, then an automatic refund" },
  { value: catalog.length, suffix: "", label: "Service categories" },
  { value: serviceCount, suffix: "", label: "Services, priced up front" },
  { value: 100, suffix: "%", label: "Paid in the app, never in cash" },
];

const Counter = ({ to, suffix }: { to: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!inView || reduce) {
      node.textContent = `${to}${suffix}`;
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        node.textContent = `${Math.round(value)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

export const StatsBand = () => (
  <section className="stats-band" aria-label="Scuff at a glance">
    <ul>
      {stats.map((stat, index) => (
        <Reveal as="li" key={stat.label} delay={index * 0.08}>
          <strong>
            <Counter to={stat.value} suffix={stat.suffix} />
          </strong>
          <span>{stat.label}</span>
        </Reveal>
      ))}
    </ul>
  </section>
);
