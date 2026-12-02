import { motion, useReducedMotion } from "framer-motion";
import { Check, ShieldCheck, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

const ease = [0.22, 1, 0.36, 1] as const;

const RouteVisual = () => {
  const reduce = useReducedMotion();
  return (
    <svg className="bento-route" viewBox="0 0 320 150" aria-hidden="true">
      <motion.path
        d="M12 128 C70 128 80 70 140 66 S250 30 306 18"
        fill="none"
        stroke="var(--orange)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 1.8, ease: "easeInOut" }}
      />
      <circle cx="306" cy="18" r="7" className="dest-dot" />
      <circle cx="12" cy="128" r="6" className="tech-dot" />
    </svg>
  );
};

const bubbles = ["I'm parked outside.", "Great, the car is by the gate.", "Starting the repair now."];

export const BentoSection = () => {
  const reduce = useReducedMotion();
  return (
    <section className="page-section" aria-labelledby="bento-title">
      <SectionHeading
        eyebrow="Why scuff"
        title="Everything a *workshop* does. At your door."
        lead="Built around one idea: your time is worth more than a waiting room."
      />
      <div className="bento">
        <Reveal className="bento-a">
          <SpotlightCard className="bento-card bento-photo">
            <img className="bento-bg" src="/photos/tech.webp" alt="" loading="lazy" width={1200} height={800} />
            <span className="bento-kicker">We come to you</span>
            <h3>A technician at your location</h3>
            <p>Book in the app and a vetted technician nearby drives to wherever your car is parked.</p>
            <RouteVisual />
          </SpotlightCard>
        </Reveal>
        <Reveal className="bento-b" delay={0.08}>
          <SpotlightCard className="bento-card">
            <span className="bento-kicker">Pay up front</span>
            <h3>The price you see</h3>
            <p>Pay in the app. No cash, no surprises.</p>
            <div className="bento-receipt">
              <div>
                <span>Curb Rash</span>
                <b>$49.00</b>
              </div>
              <motion.div
                className="bento-paid"
                initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring", stiffness: 300, damping: 16 }}
              >
                <Check size={14} /> Paid
              </motion.div>
            </div>
          </SpotlightCard>
        </Reveal>
        <Reveal className="bento-c" delay={0.14}>
          <SpotlightCard className="bento-card">
            <span className="bento-kicker">Automatic refund</span>
            <h3>3 minutes, or your money back</h3>
            <p>No technician accepts? You are refunded automatically.</p>
            <div className="bento-timer" aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 2.6, ease: "linear", delay: 0.3 }}
              />
            </div>
          </SpotlightCard>
        </Reveal>
        <Reveal className="bento-d" delay={0.2}>
          <SpotlightCard className="bento-card">
            <span className="bento-kicker">Live chat</span>
            <h3>Talk to your technician</h3>
            <div className="bento-chat" aria-hidden="true">
              {bubbles.map((text, index) => (
                <motion.p
                  key={text}
                  className={index === 1 ? "mine" : ""}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.45, duration: 0.5, ease }}
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>
        <Reveal className="bento-e" delay={0.26}>
          <SpotlightCard className="bento-card">
            <span className="bento-kicker">Vetted pros</span>
            <h3>Verified and rated</h3>
            <p>Documents checked. Every job rated by you.</p>
            <div className="bento-badges" aria-hidden="true">
              <span>
                <ShieldCheck size={16} /> Verified
              </span>
              <span className="stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={14} fill="currentColor" />
                ))}
              </span>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
