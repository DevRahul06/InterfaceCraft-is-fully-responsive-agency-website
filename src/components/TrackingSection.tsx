import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BellRing, Check, MapPin, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ROUTE = "M18 172 C70 172 78 112 130 108 S214 60 236 26";

// The repair stages the backend reports for every job, in order.
const stages = [
  "Inspection",
  "Preparing equipment",
  "Repair started",
  "Repair in progress",
  "Quality check",
  "Completed",
];

const bullets = [
  { icon: MapPin, title: "See them on the map", body: "Watch your technician's location as they head to you." },
  { icon: MessageCircle, title: "Chat in the app", body: "Message your technician directly about parking, access or anything else." },
  { icon: BellRing, title: "Updates at every step", body: "Get a notification when they accept, arrive and finish, and follow each repair stage." },
];

const TechnicianDot = ({ reduce }: { reduce: boolean }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!path || !dot) return;
    const length = path.getTotalLength();
    const place = (t: number) => {
      const point = path.getPointAtLength(length * t);
      dot.setAttribute("transform", `translate(${point.x} ${point.y})`);
    };
    if (reduce) {
      place(0.7);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      place(((now - start) / 7000) % 1);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  return (
    <>
      <path ref={pathRef} d={ROUTE} fill="none" stroke="none" />
      <g ref={dotRef}>
        <circle r="14" className="tech-pulse" />
        <circle r="6" className="tech-dot" />
      </g>
    </>
  );
};

const TrackingPhone = () => {
  const reduce = useReducedMotion() ?? false;
  const [stage, setStage] = useState(2);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setStage((s) => (s + 1) % stages.length), 2200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div className="track-phone" aria-hidden="true">
      <span className="mini-notch" />
      <div className="track-map">
        <svg viewBox="0 0 260 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M26 0H0V26" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="260" height="200" fill="url(#grid)" />
          <motion.path
            d={ROUTE}
            fill="none"
            stroke="var(--orange)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 8"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduce ? 0 : 1.6, ease: "easeInOut" }}
          />
          <circle cx="236" cy="26" r="7" className="dest-dot" />
          <TechnicianDot reduce={reduce} />
        </svg>
      </div>
      <div className="track-card">
        <strong>Technician on the way</strong>
        <small>Arriving in 12 min</small>
      </div>
      <ol className="track-stages">
        {stages.map((name, index) => (
          <li key={name} className={index < stage ? "done" : index === stage ? "current" : ""}>
            <span>{index < stage ? <Check size={10} /> : index + 1}</span>
            {name}
          </li>
        ))}
      </ol>
      <div className="track-chat">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          I'm parked outside.
        </motion.p>
        <motion.p
          className="mine"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1 }}
        >
          Great, the car is by the gate.
        </motion.p>
      </div>
    </div>
  );
};

export const TrackingSection = () => (
  <section className="page-section" aria-labelledby="tracking-title">
    <div className="tracking">
      <div>
        <SectionHeading
          align="left"
          eyebrow="Live tracking"
          title="Follow your technician from *accept to done*."
          lead="No guessing when they will arrive. See where they are, talk to them, and watch the repair progress."
        />
        <ul className="tracking-list">
          {bullets.map((bullet, index) => {
            const Icon = bullet.icon;
            return (
              <Reveal as="li" key={bullet.title} delay={index * 0.08}>
                <span className="step-icon">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{bullet.title}</h3>
                  <p>{bullet.body}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
      <Reveal delay={0.1} y={40}>
        <TrackingPhone />
      </Reveal>
    </div>
  </section>
);
