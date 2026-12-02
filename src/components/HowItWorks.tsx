import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { searchGuarantee, steps, type Step } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const RING_RADIUS = 34;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const SearchTimer = () => {
  const reduce = useReducedMotion();
  return (
    <div className="guarantee-ring" aria-hidden="true">
      <svg viewBox="0 0 80 80" width="80" height="80">
        <circle cx="40" cy="40" r={RING_RADIUS} className="ring-track" />
        <motion.circle
          cx="40"
          cy="40"
          r={RING_RADIUS}
          className="ring-fill"
          strokeDasharray={RING_LENGTH}
          initial={{ strokeDashoffset: RING_LENGTH }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduce ? 0 : 2.4, ease: "easeInOut", delay: 0.3 }}
        />
      </svg>
      <span>{searchGuarantee.minutes}:00</span>
    </div>
  );
};

type StepRowProps = { step: Step; index: number };

/** One step of the booking sequence. Lights up while it sits in the middle of the screen. */
const StepRow = ({ step, index }: StepRowProps) => {
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { margin: "-42% 0px -42% 0px" });
  const Icon = step.icon;
  return (
    <li ref={ref} className={`seq-row${active ? " is-active" : ""}`}>
      <span className="seq-number" aria-hidden="true">
        {index + 1}
      </span>
      <div className="seq-copy">
        <h3>{step.title}</h3>
        <p>{step.body}</p>
      </div>
      <span className="seq-icon" aria-hidden="true">
        <Icon size={30} />
      </span>
    </li>
  );
};

type HowItWorksProps = { standalone?: boolean };

export const HowItWorks = ({ standalone = false }: HowItWorksProps) => (
  <section className="page-section" id="how-it-works" aria-labelledby="how-title">
    <SectionHeading
      as={standalone ? "h1" : "h2"}
      eyebrow="How it works"
      title="From tap to technician in *five steps*."
      lead="Book in the app and a vetted technician comes to your location. No drop-off, no waiting room."
    />
    <ol className="seq">
      {steps.map((step, index) => (
        <StepRow key={step.title} step={step} index={index} />
      ))}
    </ol>
    <Reveal delay={0.1}>
      <div className="guarantee">
        <SearchTimer />
        <div>
          <h3>
            <ShieldCheck size={18} /> No technician found? You get your money back.
          </h3>
          <p>{searchGuarantee.text}</p>
        </div>
      </div>
    </Reveal>
  </section>
);
