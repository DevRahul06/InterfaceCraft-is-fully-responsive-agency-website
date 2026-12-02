import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

/** Full-bleed photo with scroll parallax and a single statement over it. */
export const PhotoBand = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="photo-band" aria-label="A technician at your home">
      <motion.img
        src="/photos/tech.webp"
        alt="A technician checking a car's wheel in a home driveway at sunset"
        loading="lazy"
        width={1200}
        height={800}
        style={{ y: reduce ? 0 : y, scaleX: -1 }}
      />
      <div className="photo-band-shade" aria-hidden="true" />
      <div className="photo-band-copy">
        <Reveal>
          <h2>Your car stays home. The work comes to you.</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p>Book ASAP or pick a time. A vetted technician arrives at your address with the tools to do the job.</p>
        </Reveal>
        <Reveal delay={0.2}>
          <Link className="cta-button" to="/how-it-works">
            See how it works <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
