import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Car,
  AudioLines,
  CalendarDays,
  Check,
  ShieldCheck,
  Wrench,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionStyle,
  type Variants,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const phoneWidth = 284;
const phoneHeight = 574;

/** Add / remove / reorder stops here. Each stop needs a matching <PhoneSlot>. */
const phoneStops = [
  { id: "hero", rotation: -7, scale: 1, screen: "welcome" },
  { id: "feature-1", rotation: 0, scale: 0.9, screen: "dashboard" },
  { id: "feature-2", rotation: 5, scale: 0.88, screen: "transfer" },
  { id: "feature-3", rotation: -2, scale: 0.86, screen: "success" },
  { id: "cta", rotation: 0, scale: 0.82, screen: "success" },
] as const;

/** Part of the scroll between two slots where the phone "rests" before moving sideways. */
const HOLD = 0.18;
/** Distance between the phone's bottom edge and the viewport bottom on mobile. */
const MOBILE_BOTTOM_GAP = 28;

type PhoneScreenName = (typeof phoneStops)[number]["screen"];
type SlotConfig = (typeof phoneStops)[number];
type Pose = {
  cx: number;
  cy: number;
  h: number;
  scale: number;
  rotation: number;
  screen: PhoneScreenName;
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const softEase = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/*  Text reveal helpers                                                */
/* ------------------------------------------------------------------ */

const headingVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const wordVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.72, ease: softEase } },
};

const reveal = (index = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, delay: 0.25 + index * 0.1, ease: softEase },
});

function AnimatedHeading({
  text,
  as = "h2",
  className = "",
  id,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const words = text.split(" ");
  return (
    <Tag
      id={id}
      className={`animated-heading ${className}`}
      aria-label={text}
      variants={headingVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      {words.map((word, index) => (
        <span className="heading-mask" aria-hidden="true" key={`${word}-${index}`}>
          <motion.span className="heading-word" variants={wordVariants}>
            {word}
          </motion.span>
          {index < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/*  Slots & sections                                                   */
/* ------------------------------------------------------------------ */

function PhoneSlot({ slot }: { slot: SlotConfig }) {
  return (
    <div
      className={`phone-slot slot-${slot.id}`}
      data-phone-slot={slot.id}
      style={{ "--slot-scale": slot.scale } as CSSProperties}
      aria-hidden="true"
    />
  );
}

function Hero({ slot }: { slot: SlotConfig }) {
  return (
    <section
      className="journey-section hero-section"
      id="top"
      data-journey-section="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="hero-orb" />
        <span className="hero-grid" />
        <span className="hero-star star-one">✳</span>
        <span className="hero-star star-two">✳</span>
      </div>
      <div className="hero-copy section-copy">
        <span className="eyebrow">
          <span className="eyebrow-dot" /> PREMIUM AUTO SERVICE
        </span>
        <AnimatedHeading as="h1" id="hero-title" className="hero-title" text="Speed. Precision. Performance." />
        <motion.p className="reveal-copy" {...reveal(0)}>
          From routine servicing to full diagnostics, Scuff keeps your car running at its best —
          done right, done on time.
        </motion.p>
        <motion.div className="store-actions reveal-copy" {...reveal(1)}>
          <a className="store-button" href="#download">
            <CalendarCheck size={18} />
            <span>
              <small>Reserve your slot</small>
              <strong>Book Service</strong>
            </span>
            <ArrowUpRight size={14} />
          </a>
          <a className="store-button" href="#download">
            <Phone size={17} />
            <span>
              <small>Talk to the workshop</small>
              <strong>Contact Us</strong>
            </span>
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
        <motion.a className="hero-scroll reveal-copy" href="#feature-1" {...reveal(2)}>
          SEE WHAT WE DO <ArrowDown size={14} />
        </motion.a>
      </div>
      <PhoneSlot slot={slot} />
    </section>
  );
}

function FeatureSection({
  slot,
  eyebrow,
  title,
  body,
  align,
  icon,
  number,
  proof,
}: {
  slot: SlotConfig;
  eyebrow: string;
  title: string;
  body: string;
  align: "left" | "right";
  icon: "audio" | "search" | "calendar";
  number: string;
  proof: string;
}) {
  const Icon = icon === "audio" ? AudioLines : icon === "search" ? Search : CalendarDays;
  return (
    <section
      className={`journey-section feature-section feature-${number} text-${align}`}
      id={slot.id}
      data-journey-section={slot.id}
      aria-labelledby={`${slot.id}-title`}
    >
      <div className="feature-copy section-copy">
        <span className="eyebrow">
          <span className="eyebrow-dot" /> {eyebrow}
        </span>
        <AnimatedHeading id={`${slot.id}-title`} text={title} className="feature-title" />
        <motion.p className="reveal-copy" {...reveal(0)}>
          {body}
        </motion.p>
        <motion.div className="feature-proof reveal-copy" {...reveal(1)}>
          <span className="proof-icon">
            <Icon size={18} />
          </span>
          <span>{proof}</span>
          <Check size={15} />
        </motion.div>
      </div>
      <PhoneSlot slot={slot} />
    </section>
  );
}

function FeatureThree({ slot }: { slot: SlotConfig }) {
  return (
    <section
      className="journey-section feature-section feature-three"
      id="feature-3"
      data-journey-section="feature-3"
      aria-labelledby="feature-3-title"
    >
      <div className="third-heading section-copy">
        <span className="eyebrow">
          <span className="eyebrow-dot" /> BUILT FOR EVERY DRIVE
        </span>
        <AnimatedHeading id="feature-3-title" text="Built for every drive." className="feature-title" />
        <motion.p className="reveal-copy" {...reveal(0)}>
          Your car is personal. Scuff brings expert care together in one place —
          so every journey feels as good as the first.
        </motion.p>
      </div>
      <motion.div className="orbit-card orbit-card-one reveal-card" {...reveal(1)}>
        <span className="card-icon">
          <ShieldCheck size={17} />
        </span>
          <small>TRANSPARENCY</small>
          <strong>Know what we do</strong>
          <span>Clear quotes and honest advice, no surprises.</span>
      </motion.div>
      <motion.div className="orbit-card orbit-card-two reveal-card" {...reveal(2)}>
        <span className="card-icon">
          <CalendarDays size={17} />
        </span>
          <small>CONVENIENCE</small>
          <strong>Service on your schedule</strong>
          <span>Pick the date and time that suits you.</span>
      </motion.div>
      <PhoneSlot slot={slot} />
      <motion.div className="orbit-card orbit-card-three reveal-card" {...reveal(3)}>
        <span className="card-icon">
          <MessageCircle size={17} />
        </span>
          <small>UPDATES</small>
          <strong>Stay in the loop</strong>
          <span>Follow your car’s progress from drop-off to pickup.</span>
      </motion.div>
    </section>
  );
}

function CTA({ slot }: { slot: SlotConfig }) {
  return (
    <section className="journey-section cta-section" id="download" data-journey-section="cta" aria-labelledby="cta-title">
      <div className="cta-glow" aria-hidden="true" />
      <div className="cta-copy section-copy">
        <span className="eyebrow">
          <span className="eyebrow-dot" /> DRIVE BETTER · LIVE BOLDER
        </span>
        <AnimatedHeading id="cta-title" text="Ready for your next service?" className="cta-title" />
        <motion.p className="reveal-copy" {...reveal(0)}>
          Book in minutes and let our technicians take care of the rest. Your car deserves a bolder kind of care.
        </motion.p>
        <motion.a
          className="cta-button reveal-copy"
          href="mailto:hello@scuff.app?subject=Service%20booking%20request"
          {...reveal(1)}
        >
          Book a service <ArrowRight size={17} />
        </motion.a>
      </div>
      <PhoneSlot slot={slot} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Phone                                                              */
/* ------------------------------------------------------------------ */

function PhoneScreenContent({ screen }: { screen: PhoneScreenName }) {
  return (
    <>
      <div className="screen-status">
        <span>9:41</span>
        <span>••• ▰</span>
      </div>
      {screen === "welcome" && (
        <div className="screen-ui welcome-ui">
          <span className="screen-kicker">SCUFF AUTO SERVICE</span>
          <h2>
            Drive better.
            <br />
            <em>Live bolder.</em>
          </h2>
          <div className="welcome-photo">
            <div className="photo-sun" />
          </div>
          <div className="screen-dots">
            <i className="active" />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
      {screen === "dashboard" && (
        <div className="screen-ui dashboard-ui">
          <span className="screen-kicker">NEXT SERVICE</span>
          <h2>
            Your car,
            <br />
            <em>ready.</em>
          </h2>
          <div className="screen-memory">
            <span className="screen-icon">
              <AudioLines size={15} />
            </span>
            <small>BOOKED · THURSDAY</small>
            <p>“Oil change and full inspection, 10:30 AM.”</p>
          </div>
          <div className="screen-gentle">
            <Sparkles size={14} />
            <span>We’ll remind you before your visit</span>
          </div>
          <div className="screen-action">
            <AudioLines size={20} />
          </div>
          <div className="screen-hint">TAP TO BOOK A SERVICE</div>
        </div>
      )}
      {screen === "transfer" && (
        <div className="screen-ui transfer-ui">
          <span className="screen-kicker">OUR SERVICES</span>
          <h2>
            What does
            <br />
            my car <em>need?</em>
          </h2>
          <div className="screen-search">
            <Search size={13} />
            <span>Brake noise, oil change…</span>
          </div>
          <div className="screen-answer">
            <span className="answer-kicker">
              <Sparkles size={11} /> RECOMMENDED
            </span>
            <p>
              A <strong>full service</strong> covers oil, filters, brakes and a complete safety check.
            </p>
            <div className="answer-footer">
              <span className="tiny-avatar">S</span> From the Scuff workshop <ArrowRight size={11} />
            </div>
          </div>
          <div className="screen-memory-row">
            <span>
              <Wrench size={13} />
            </span>
            <div>
              <strong>Oil change</strong>
              <small>Every 10,000 km</small>
            </div>
          </div>
          <div className="screen-memory-row">
            <span>
              <Car size={13} />
            </span>
            <div>
              <strong>Brake check</strong>
              <small>Safety first</small>
            </div>
          </div>
        </div>
      )}
      {screen === "success" && (
        <div className="screen-ui success-ui">
          <span className="screen-kicker">BOOKING CONFIRMED</span>
          <div className="success-check">
            <Check size={30} />
          </div>
          <h2>
            You’re all
            <br />
            <em>set.</em>
          </h2>
          <p>Your slot is reserved. We’ll take great care of your car.</p>
          <div className="success-link">
            <span className="tiny-avatar">S</span>
            <div>
              <strong>Full service</strong>
              <small>Thursday · 10:30 AM</small>
            </div>
            <ArrowRight size={13} />
          </div>
          <div className="screen-dots">
            <i />
            <i />
            <i />
            <i className="active" />
            <i />
          </div>
        </div>
      )}
      <div className="phone-tabbar">
        <span className="selected">
          <Zap size={15} />
        </span>
        <span>
          <MessageCircle size={15} />
        </span>
        <span>
          <Search size={15} />
        </span>
        <span>
          <CalendarDays size={15} />
        </span>
      </div>
    </>
  );
}

function TravelingPhone({
  screen,
  style,
  ready,
  idle,
}: {
  screen: PhoneScreenName;
  style: MotionStyle;
  ready: boolean;
  idle: boolean;
}) {
  return (
    <div className="travel-phone-layer" aria-hidden="true">
      <motion.div className="travel-phone" style={{ ...style, opacity: ready ? 1 : 0 }}>
        <div className="phone-glow" />
        <div className="phone-shadow" />
        <motion.div
          className="phone-idle"
          animate={idle ? { y: [0, -10, 0] } : { y: 0 }}
          transition={idle ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
        >
          <div className="phone-side side-left" />
          <div className="phone-side side-right" />
          <div className="phone-bezel">
            <div className="phone-screen">
              <div className="dynamic-island">
                <span />
              </div>
              <AnimatePresence initial={false}>
                <motion.div
                  key={screen}
                  className={`phone-screen-view screen-${screen}`}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: softEase }}
                >
                  <PhoneScreenContent screen={screen} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll engine: one phone, driven by slot positions                 */
/* ------------------------------------------------------------------ */

function useTravelingPhone(
  mainRef: React.RefObject<HTMLElement | null>,
  isMobile: boolean,
  reduced: boolean,
) {
  const [activeScreen, setActiveScreen] = useState<PhoneScreenName>(phoneStops[0].screen);
  const [ready, setReady] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const rotate = useMotionValue(0);
  const tilt = useMotionValue(0);

  // y is NOT sprung: it follows scroll exactly so the phone never drifts off-screen.
  const spring = { stiffness: 220, damping: 32, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sY = useSpring(y, spring);
  const sScale = useSpring(scale, spring);
  const sRotate = useSpring(rotate, spring);
  const sTilt = useSpring(tilt, spring);

  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    let poses: Pose[] = [];
    let mainOffset = 0;
    let rafId = 0;

    const measure = () => {
      const vh = window.innerHeight;
      // Shrink the phone on short screens so it never gets cut off.
      const fit = isMobile ? 1 : clamp((vh - 170) / phoneHeight, 0.6, 1);
      main.style.setProperty("--phone-fit", fit.toFixed(3));

      const mainRect = main.getBoundingClientRect();
      mainOffset = mainRect.top + window.scrollY;

      poses = phoneStops.map((stop) => {
        const slot = main.querySelector<HTMLElement>(`[data-phone-slot="${stop.id}"]`);
        const r = slot?.getBoundingClientRect();
        if (!r) return { cx: 0, cy: 0, h: phoneHeight, scale: 1, rotation: 0, screen: stop.screen };
        return {
          cx: r.left - mainRect.left + r.width / 2,
          cy: r.top - mainRect.top + r.height / 2,
          h: r.height,
          scale: r.width / phoneWidth,
          rotation: isMobile ? stop.rotation * 0.4 : stop.rotation,
          screen: stop.screen,
        };
      });
    };

    const update = (scroll: number, instant = false) => {
      if (poses.length < 2) return;
      const vh = window.innerHeight;
      // The line in the page where the phone's centre sits while travelling.
      const anchor = isMobile
        ? scroll - mainOffset + vh - MOBILE_BOTTOM_GAP - poses[0].h / 2
        : scroll - mainOffset + vh / 2;

      let i = 0;
      while (i < poses.length - 2 && anchor > poses[i + 1].cy) i += 1;
      const from = poses[i];
      const to = poses[i + 1];

      const raw = clamp((anchor - from.cy) / Math.max(1, to.cy - from.cy), 0, 1);
      const t = isMobile || reduced ? raw : easeInOut(clamp((raw - HOLD) / (1 - HOLD * 2), 0, 1));

      const cx = lerp(from.cx, to.cx, t);
      const cy = lerp(from.cy, to.cy, raw);

      x.set(cx - phoneWidth / 2);
      y.set(cy - phoneHeight / 2);
      scale.set(lerp(from.scale, to.scale, t));
      rotate.set(lerp(from.rotation, to.rotation, t));
      tilt.set(isMobile || reduced ? 0 : Math.sin(t * Math.PI) * 8);

      if (instant) {
        sx.jump(x.get());
        sY.jump(y.get());
        sScale.jump(scale.get());
        sRotate.jump(rotate.get());
        sTilt.jump(tilt.get());
      }

      const next = raw < 0.5 ? from.screen : to.screen;
      setActiveScreen((current) => (current === next ? current : next));
    };

    const refresh = (instant = false) => {
      measure();
      update(window.scrollY, instant);
    };

    refresh(true);
    setReady(true);

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => update(window.scrollY));
    };
    const onResize = () => refresh(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(() => refresh());
    observer.observe(main);
    main.querySelectorAll<HTMLElement>("[data-phone-slot]").forEach((slot) => observer.observe(slot));
    document.fonts?.ready.then(() => refresh());

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [isMobile, reduced, mainRef, x, y, scale, rotate, tilt, sx, sY, sScale, sRotate, sTilt]);

  const style: MotionStyle = {
    x: reduced ? x : sx,
    y: reduced ? y : sY,
    scale: reduced ? scale : sScale,
    rotate: reduced ? rotate : sRotate,
    rotateY: sTilt,
    transformPerspective: 1200,
  };

  return { style, activeScreen, ready };
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

function App() {
  const mainRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobile(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const { style, activeScreen, ready } = useTravelingPhone(mainRef, isMobile, reduced);

  return (
    <MotionConfig reducedMotion="user">
      <main className="scuff-site" ref={mainRef}>
        <header className="site-nav">
          <a className="brand" href="#top">
            <img className="brand-logo" src="/scuff-logo.webp" alt="" width={40} height={40} />
            Scuff
          </a>
          <nav>
            <a href="#top">Home</a>
            <a href="#feature-1">Features</a>
            <a href="#feature-3">About</a>
            <a href="#download">
              Book now <ArrowUpRight size={13} />
            </a>
          </nav>
          <a className="nav-pill" href="#download">
            Book now <ArrowUpRight size={13} />
          </a>
        </header>

        <TravelingPhone screen={activeScreen} style={style} ready={ready} idle={!reduced && !isMobile} />

        <Hero slot={phoneStops[0]} />
        <FeatureSection
          slot={phoneStops[1]}
          number="1"
          align="left"
          icon="audio"
          eyebrow="PRECISION DIAGNOSTICS"
          title="Every check, done to the detail."
          body="From oil changes to full diagnostics, we inspect, service and test your car with precision so nothing is missed."
          proof="Thorough inspection on every visit"
        />
        <FeatureSection
          slot={phoneStops[2]}
          number="2"
          align="right"
          icon="search"
          eyebrow="MADE FOR YOUR SCHEDULE"
          title="Book service with less fuss."
          body="Choose your service, pick a date and time, and drop off your car. A few clear steps, then we take over."
          proof="Easy online booking"
        />
        <FeatureThree slot={phoneStops[3]} />
        <CTA slot={phoneStops[4]} />

        <footer className="site-footer">
          <a className="brand" href="#top">
            <img className="brand-logo" src="/scuff-logo.webp" alt="" width={40} height={40} />
            Scuff
          </a>
          <span>MORE THAN A COLOR. A MINDSET.</span>
          <span>© 2026 SCUFF AUTO SERVICE</span>
        </footer>
      </main>
    </MotionConfig>
  );
}

export default App;
