import { useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, AudioLines, CalendarDays, Check, MessageCircle, Search, ShieldCheck } from "lucide-react";
import { useLiteMotion } from "../hooks/useLiteMotion";
import { Magnetic } from "./Magnetic";
import { PhoneFrame, type PhoneScreenName } from "./PhoneMock";

/**
 * The home page story: one pinned stage that stays on screen while the page scrolls.
 * Scrolling does not move the phone around the page (that needed measuring every section and broke on phones);
 * it moves a progress value, and the stage reacts to it: the phone slides and turns, the text swaps, the screen changes.
 * It uses plain `position: sticky`, so it works the same on desktop and on a phone.
 */

type Step = {
  id: string;
  screen: PhoneScreenName;
  eyebrow: string;
  title: string;
  body: string;
  proof?: { icon: typeof AudioLines; text: string };
  cards?: { icon: typeof ShieldCheck; tag: string; title: string; body: string }[];
  cta?: boolean;
};

const steps: Step[] = [
  {
    id: "feature-1",
    screen: "dashboard",
    eyebrow: "We come to you",
    title: "A technician at your door.",
    body: "No drop-off, no waiting room. A vetted technician nearby accepts your job and drives to wherever your car is parked.",
    proof: { icon: AudioLines, text: "Vetted, nearby technicians" },
  },
  {
    id: "feature-2",
    screen: "transfer",
    eyebrow: "Book in the app",
    title: "Book in under a minute.",
    body: "Choose a service, add your car and pick ASAP or a time that suits you. Pay up front and we start the search.",
    proof: { icon: CalendarDays, text: "ASAP or scheduled" },
  },
  {
    id: "feature-3",
    screen: "success",
    eyebrow: "Built for every drive",
    title: "Built for every drive.",
    body: "Your car is personal. Scuff brings expert care together in one place, so every journey feels as good as the first.",
    cards: [
      { icon: ShieldCheck, tag: "TRANSPARENCY", title: "Pay the price you saw", body: "Up-front pricing, paid in the app." },
      { icon: CalendarDays, tag: "PEACE OF MIND", title: "No technician? Full refund", body: "We search for 3 minutes, then refund you automatically." },
      { icon: MessageCircle, tag: "LIVE UPDATES", title: "Chat and follow progress", body: "Message your technician and see each repair stage." },
    ],
  },
  {
    id: "get-the-app",
    screen: "success",
    eyebrow: "Get the app",
    title: "Ready when your car is.",
    body: "Download Scuff, choose your service and a technician comes to you. Your car deserves a bolder kind of care.",
    cta: true,
  },
];

const lastStep = steps.length - 1;

/** Each word of a title rises out of a mask; the delay comes from the word's position. */
const Words = ({ text }: { text: string }) => (
  <>
    {text.split(" ").map((word, index) => (
      <span key={`${word}-${index}`}>
        <span className="story-word-mask">
          <span className="story-word" style={{ "--i": index } as CSSProperties}>
            {word}
          </span>
        </span>{" "}
      </span>
    ))}
  </>
);

const stateOf = (index: number, active: number) => (index === active ? "is-active" : index < active ? "is-past" : "is-next");

export const ScrollStory = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Step i is "on" when the scroll is closest to i, so the first step is on at the start and the last at the end.
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.min(lastStep, Math.max(0, Math.round(progress * lastStep)));
    setActive((current) => (current === next ? current : next));
  });

  // The phone drifts and turns a little with the scroll itself, on top of the slide between steps.
  const lite = useLiteMotion();
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  // Phones already get smoothed scroll from the OS; a JS spring on top is extra work per frame.
  const smooth = lite ? scrollYProgress : spring;
  const drift = useTransform(smooth, (v) => (reduce ? 0 : Math.sin(v * lastStep * Math.PI) * -22));
  const turn = useTransform(smooth, (v) => (reduce ? 0 : Math.sin(v * lastStep * Math.PI) * 10));
  const ghostY = useTransform(smooth, [0, 1], reduce ? [0, 0] : [120, -160]);
  const barScale = useTransform(smooth, [0, 1], [0, 1]);

  const goTo = (index: number) => {
    const node = ref.current;
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY;
    const distance = node.offsetHeight - window.innerHeight;
    const target = top + (distance * index) / lastStep;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target);
    else window.scrollTo({ top: target });
  };

  const current = steps[active];

  return (
    <section
      ref={ref}
      className="story"
      data-active={active}
      style={{ "--steps": steps.length } as CSSProperties}
      aria-label="How Scuff works"
    >
      <div className="story-stage">
        <div className="story-bg" aria-hidden="true">
          <span className="story-orb orb-a" />
          <span className="story-orb orb-b" />
          <span className="story-grid" />
          <motion.span className="story-ghost" style={{ y: ghostY }}>
            0{active + 1}
          </motion.span>
        </div>

        <div className="story-copy">
          {steps.map((step, index) => {
            const Icon = step.proof?.icon;
            const hidden = index !== active;
            return (
              <div
                key={step.id}
                id={step.id}
                className={`story-panel panel-${index} ${stateOf(index, active)}`}
                aria-hidden={hidden}
                {...(hidden ? { inert: true } : {})}
              >
                <span className="eyebrow">
                  <span className="eyebrow-dot" /> {step.eyebrow}
                </span>
                <h2 className="story-title">
                  <Words text={step.title} />
                </h2>
                <p className="story-body">{step.body}</p>

                {step.proof && Icon && (
                  <div className="story-proof">
                    <span className="proof-icon">
                      <Icon size={18} />
                    </span>
                    <span>{step.proof.text}</span>
                    <Check size={15} />
                  </div>
                )}

                {step.cta && (
                  <Magnetic>
                    <Link className="cta-button" to="/download">
                      Download the app <ArrowRight size={17} />
                    </Link>
                  </Magnetic>
                )}

                {step.cards && (
                  <ul className="story-cards">
                    {step.cards.map((card, cardIndex) => {
                      const CardIcon = card.icon;
                      return (
                        <li className={`story-card card-${cardIndex}`} style={{ "--c": cardIndex } as CSSProperties} key={card.tag}>
                          <span className="card-icon">
                            <CardIcon size={17} />
                          </span>
                          <small>{card.tag}</small>
                          <strong>{card.title}</strong>
                          <span className="card-body">{card.body}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <div className="story-phone" data-step={active}>
          <motion.div className="story-phone-motion" style={{ y: drift, rotateY: turn, transformPerspective: 1200 }}>
            <PhoneFrame screen={current.screen} />
          </motion.div>
        </div>

        <nav className="story-progress" aria-label="Story steps">
          <span className="story-bar" aria-hidden="true">
            <motion.i style={{ scaleY: barScale }} />
          </span>
          {steps.map((step, index) => (
            <button
              key={step.id}
              type="button"
              className={index === active ? "is-active" : undefined}
              onClick={() => goTo(index)}
              aria-label={`Step ${index + 1}: ${step.eyebrow}`}
              aria-current={index === active}
            >
              <span>{`0${index + 1}`}</span>
            </button>
          ))}
        </nav>

        <span className="story-hint" aria-hidden="true">
          <Search size={12} /> Scroll
        </span>
      </div>
    </section>
  );
};
