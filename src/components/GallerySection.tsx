import { useState } from "react";
import { motion } from "framer-motion";
import { gallery, type GalleryItem } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const BeforeAfter = ({ item }: { item: GalleryItem }) => {
  const [after, setAfter] = useState(true);
  return (
    <figure className="ba-card">
      <button type="button" className="ba-image" onClick={() => setAfter((v) => !v)} aria-label={`Show ${after ? "before" : "after"} photo of ${item.title}`}>
        <motion.img
          key={after ? "after" : "before"}
          src={after ? item.after : item.before}
          alt={`${item.title}, ${after ? "after" : "before"}`}
          loading="lazy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        />
        <span className="ba-tag">{after ? "AFTER" : "BEFORE"}</span>
      </button>
      <figcaption>
        <strong>{item.title}</strong>
        <span>{item.service}</span>
      </figcaption>
    </figure>
  );
};

/** Renders only when real job photos exist in data/content.ts. */
export const GallerySection = () => {
  if (gallery.length === 0) return null;
  return (
    <section className="page-section" aria-labelledby="gallery-title">
      <SectionHeading eyebrow="Real jobs" title="Before and *after*." lead="Tap a photo to switch between before and after." />
      <ul className="gallery-grid">
        {gallery.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 0.07}>
            <BeforeAfter item={item} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
};
