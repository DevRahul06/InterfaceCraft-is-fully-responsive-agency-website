import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, MapPin, ShieldCheck } from "lucide-react";

const chips = [
  { icon: MapPin, title: "Technician arriving", note: "12 min away", className: "chip-a", delay: 0 },
  { icon: BadgeCheck, title: "Paid in the app", note: "$49.00", className: "chip-b", delay: 0.6 },
  { icon: ShieldCheck, title: "Full refund", note: "if nobody accepts", className: "chip-c", delay: 1.2 },
];

/** Floating glass cards that orbit the hero phone. Hidden on small screens. */
export const HeroChips = () => {
  const reduce = useReducedMotion();
  return (
    <div className="hero-chips" aria-hidden="true">
      {chips.map((chip) => {
        const Icon = chip.icon;
        return (
          <motion.div
            key={chip.title}
            className={`hero-chip ${chip.className}`}
            initial={reduce ? false : { opacity: 0, scale: 0.8, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { delay: 0.9 + chip.delay, duration: 0.6 },
              scale: { delay: 0.9 + chip.delay, type: "spring", stiffness: 220, damping: 16 },
              y: { delay: 1.2 + chip.delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <span>
              <Icon size={16} />
            </span>
            <div>
              <strong>{chip.title}</strong>
              <small>{chip.note}</small>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
