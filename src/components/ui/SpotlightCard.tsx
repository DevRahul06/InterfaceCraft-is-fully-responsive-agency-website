/**
 * Spotlight Card — adapted from 21st.dev "Spotlight Card" by infiniterraetincelle
 * (PrequelUI Animate, MIT). Changes: imports from framer-motion, styled with the
 * site's own CSS tokens (see .spot-card in site.css) instead of shadcn classes.
 */
import * as React from "react";
import {
  type HTMLMotionProps,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export type SpotlightCardProps = Omit<HTMLMotionProps<"div">, "ref" | "children"> & {
  children?: React.ReactNode;
  /** Colour at the centre of the spotlight. */
  color?: string;
  /** Diameter of the spotlight in pixels. */
  size?: number;
  /** Maximum opacity of the spotlight. */
  intensity?: number;
  /** Keep the spotlight visible and centred without hovering. */
  alwaysOn?: boolean;
  /** Gently tilt the card toward the pointer (desktop only). */
  tilt?: boolean;
};

export const SpotlightCard = ({
  color = "rgba(255,128,0,0.22)",
  size = 340,
  intensity = 1,
  alwaysOn = false,
  tilt = false,
  className = "",
  children,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  ...props
}: SpotlightCardProps) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spring = { stiffness: 240, damping: 32, mass: 0.5 };
  const springX = useSpring(pointerX, spring);
  const springY = useSpring(pointerY, spring);
  const [active, setActive] = React.useState(alwaysOn);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 200, damping: 20 });

  const gradient = useMotionTemplate`radial-gradient(${size}px circle at ${springX}px ${springY}px, ${color}, transparent 68%)`;

  const place = React.useCallback(
    (clientX: number, clientY: number) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX.set(clientX - rect.left);
      pointerY.set(clientY - rect.top);
      node.style.setProperty("--mx", `${clientX - rect.left}px`);
      node.style.setProperty("--my", `${clientY - rect.top}px`);
      if (tilt && !reduce) {
        tiltY.set(((clientX - rect.left) / rect.width - 0.5) * 8);
        tiltX.set(-((clientY - rect.top) / rect.height - 0.5) * 8);
      }
    },
    [pointerX, pointerY, tilt, reduce, tiltX, tiltY],
  );

  React.useLayoutEffect(() => {
    if (!alwaysOn) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    pointerX.set(rect.width / 2);
    pointerY.set(rect.height / 2);
  }, [alwaysOn, pointerX, pointerY]);

  return (
    <motion.div
      ref={ref}
      className={`spot-card ${className}`}
      style={tilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (event.pointerType === "touch") return;
        place(event.clientX, event.clientY);
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (reduce || event.pointerType === "touch") return;
        place(event.clientX, event.clientY);
        setActive(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (!alwaysOn) setActive(false);
        tiltX.set(0);
        tiltY.set(0);
      }}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className="spot-card-glow"
        animate={{ opacity: active || alwaysOn ? intensity : 0 }}
        transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: gradient }}
      />
      <div className="spot-card-body">{children}</div>
    </motion.div>
  );
};
