import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export type RevealVariant = "up" | "left" | "right" | "zoom" | "tilt";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  /** Where the content comes from. `left` and `right` slide in sideways, `zoom` grows, `tilt` swings up. */
  variant?: RevealVariant;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

const from = (variant: RevealVariant, y: number) => {
  switch (variant) {
    case "left":
      return { opacity: 0, x: -64, y: 0 };
    case "right":
      return { opacity: 0, x: 64, y: 0 };
    case "zoom":
      return { opacity: 0, scale: 0.88, y: 18 };
    case "tilt":
      return { opacity: 0, y: y + 30, rotateX: 18, transformPerspective: 900 };
    default:
      return { opacity: 0, y };
  }
};

/** Fades and lifts its children into view once, and respects reduced motion. */
export const Reveal = ({ children, delay = 0, y = 26, variant = "up", className, as = "div" }: RevealProps) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : from(variant, y)}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{ duration: variant === "up" ? 0.65 : 0.85, delay, ease }}
    >
      {children}
    </Tag>
  );
};
