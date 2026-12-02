import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { useLiteMotion } from "../hooks/useLiteMotion";
import { usePageMeta } from "../hooks/usePageMeta";
import { StoreBadges } from "../components/StoreBadges";
import { HowItWorks } from "../components/HowItWorks";
import { ServicesPreview } from "../components/ServicesSection";
import { PricingSection } from "../components/PricingSection";
import { DownloadSection } from "../components/DownloadSection";
import { FaqSection } from "../components/FaqSection";
import { TrackingSection } from "../components/TrackingSection";
import { SafetySection } from "../components/SafetySection";
import { ReviewsSection } from "../components/ReviewsSection";
import { GallerySection } from "../components/GallerySection";
import { AuroraBackground } from "../components/AuroraBackground";
import { HeroChips } from "../components/HeroChips";
import { StatsBand } from "../components/StatsBand";
import { ServiceMarquee } from "../components/ServiceMarquee";
import { BentoSection } from "../components/BentoSection";
import { PhotoBand } from "../components/PhotoBand";
import { SpeedLines } from "../components/SpeedLines";
import { CarScene } from "../components/CarScene";
import { Ribbons } from "../components/TextBand";
import { PhoneFrame } from "../components/PhoneMock";
import { ScrollStory } from "../components/ScrollStory";
import { ArrowDown } from "lucide-react";
import { MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from "framer-motion";

const phoneHeight = 574;
const softEase = [0.22, 1, 0.36, 1] as const;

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

/** The phone in the hero: part of the hero itself (the scroll story below has its own). Sized by the .slot-hero rules. */
function HeroPhone() {
  const reduce = useReducedMotion();
  const lite = useLiteMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.6 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [9, -9]);

  // The phone turns toward the pointer on desktop; on touch it just floats.
  useEffect(() => {
    if (reduce || lite) return;
    const move = (event: PointerEvent) => {
      px.set(event.clientX / window.innerWidth - 0.5);
      py.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, lite, px, py]);

  return (
    <div className="phone-slot slot-hero hero-phone" style={{ "--slot-scale": 1 } as CSSProperties}>
      <motion.div
        className="hero-phone-inner"
        initial={{ opacity: 0, y: 60, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -7 }}
        transition={{ duration: 1.1, delay: 0.5, ease: softEase }}
      >
        <motion.div className="hero-phone-tilt" style={reduce || lite ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}>
          <PhoneFrame screen="welcome" />
        </motion.div>
      </motion.div>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Shrink the phone on short screens so it never gets cut off.
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const fit = () => {
      const narrow = window.matchMedia("(max-width: 767px)").matches;
      const value = narrow ? 1 : Math.min(1, Math.max(0.6, (window.innerHeight - 170) / phoneHeight));
      node.style.setProperty("--phone-fit", value.toFixed(3));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <section
      ref={ref}
      className="journey-section hero-section"
      id="top"
      data-journey-section="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-atmosphere" aria-hidden="true">
        <AuroraBackground />
        <SpeedLines />
        <span className="hero-orb" />
        <span className="hero-grid" />
        <span className="hero-star star-one">✳</span>
        <span className="hero-star star-two">✳</span>
      </div>
      <div className="hero-copy section-copy">
        <span className="eyebrow">
          <span className="eyebrow-dot" /> Mobile auto service, we come to you
        </span>
        <AnimatedHeading as="h1" id="hero-title" className="hero-title" text="Speed. Precision. Performance." />
        <motion.p className="reveal-copy" {...reveal(0)}>
          Book in the app and a vetted technician comes to your location. Pay up front, chat with
          them live, and get an automatic refund if nobody is found.
        </motion.p>
        <motion.div className="reveal-copy" {...reveal(1)}>
          <StoreBadges />
        </motion.div>
        <motion.a className="hero-scroll reveal-copy" href="#feature-1" {...reveal(2)}>
          SEE HOW IT WORKS <ArrowDown size={14} />
        </motion.a>
      </div>
      <HeroChips />
      <CarScene />
      <HeroPhone />
    </section>
  );
}

export function HomePage() {
  usePageMeta("Home", "Book a vetted technician who comes to your location for wheel, windshield, paint, tint, tire and detailing work. Pay up front in the app.", "/");

  return (
    <MotionConfig reducedMotion="user">
      <main className="scuff-site journey-root">
        <Hero />
        <ScrollStory />
      </main>
      <div className="home-extra">
        <Ribbons />
        <StatsBand />
        <ServiceMarquee />
        <BentoSection />
        <PhotoBand />
        <HowItWorks />
        <TrackingSection />
        <ServicesPreview />
        <SafetySection />
        <ReviewsSection />
        <GallerySection />
        <PricingSection />
        <DownloadSection />
        <FaqSection limit={5} />
      </div>
    </MotionConfig>
  );
}
