import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, Brush, CircleDashed, Clock, Disc3, Droplets, PanelTop, Sun, type LucideIcon } from "lucide-react";
import { catalog, categoryPhotos, type SubService } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

const categoryIcons: Record<string, LucideIcon> = {
  "wheel-repair": Disc3,
  windshield: PanelTop,
  "scratch-repair": Brush,
  "car-wash": Droplets,
  "window-tint": Sun,
  "tire-services": CircleDashed,
};

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const ServiceCard = ({ item, slug, index }: { item: SubService; slug: string; index: number }) => {
  const photo = categoryPhotos[slug];
  return (
  <motion.li
    layout
    className="service-item"
    initial={{ opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.97 }}
    transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
  >
    <SpotlightCard className="service-card">
      <div className="service-visual">
        <img src={photo.src} alt={photo.alt} loading="lazy" width={1200} height={800} style={{ objectPosition: photo.position }} />
      </div>
      <div className="service-head">
        <h3>{item.name}</h3>
        <span className="service-price">
          <small>from</small> {formatPrice(item.from)}
        </span>
      </div>
      <p className="service-desc">{item.description}</p>
      <span className="service-duration">
        <Clock size={14} /> {item.duration}
      </span>
      <ul className="service-included" aria-label={`What is included in ${item.name}`}>
        {item.included.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </SpotlightCard>
  </motion.li>
  );
};

/** Full catalog with category filter. */
export const ServicesCatalog = () => {
  const [active, setActive] = useState(catalog[0].slug);
  const category = catalog.find((c) => c.slug === active) ?? catalog[0];
  return (
    <section className="page-section" aria-labelledby="services-title">
      <SectionHeading
        as="h1"
        eyebrow="Our services"
        title="Pro work, done *where you park*."
        lead="Every service comes to your location. Prices show the starting amount you pay up front in the app."
      />
      <LayoutGroup>
        <div className="category-tabs" role="tablist" aria-label="Service categories">
          {catalog.map((c) => (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={c.slug === active}
              className={`category-tab${c.slug === active ? " active" : ""}`}
              onClick={() => setActive(c.slug)}
            >
              {c.slug === active && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              <span>{c.name}</span>
            </button>
          ))}
        </div>
        <p className="category-summary">{category.summary}</p>
        <motion.ul layout className="service-grid">
          <AnimatePresence mode="popLayout">
            {category.items.map((item, index) => (
              <ServiceCard key={`${category.slug}-${item.name}`} item={item} slug={category.slug} index={index} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
      <Reveal>
        <p className="fine-print">Prices are starting amounts. Final price is shown in the app before you pay.</p>
      </Reveal>
    </section>
  );
};

/** Category list for the home page: big rows that fill orange, with a photo that follows the cursor. */
export const ServicesPreview = () => {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });
  const photo = hovered ? categoryPhotos[hovered] : null;

  const track = (event: React.PointerEvent) => {
    if (event.pointerType === "touch") return;
    x.set(event.clientX + 28);
    y.set(event.clientY - 110);
  };

  return (
    <section className="page-section" aria-labelledby="services-preview-title">
      <SectionHeading
        eyebrow="What we do"
        title="Six services, *one app*."
        lead="From curb rash to a full detail, a technician comes to you."
      />
      <ul className="service-rows" onPointerMove={track} onPointerLeave={() => setHovered(null)}>
        {catalog.map((category, index) => {
          const Icon = categoryIcons[category.slug] ?? Disc3;
          const lowest = Math.min(...category.items.map((item) => item.from));
          return (
            <Reveal as="li" key={category.slug} delay={index * 0.05}>
              <Link
                to="/services"
                className="service-row"
                onPointerEnter={(event) => {
                  track(event);
                  setHovered(category.slug);
                }}
                onFocus={() => setHovered(category.slug)}
                onBlur={() => setHovered(null)}
              >
                <span className="row-name">{category.name}</span>
                <span className="row-summary">{category.summary}</span>
                <span className="row-price">
                  <small>from</small> {formatPrice(lowest)}
                </span>
                <span className="row-arrow">
                  <Icon size={22} className="row-icon" />
                  <ArrowRight size={22} />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
      <AnimatePresence>
        {photo && !reduce && (
          <motion.div
            key="preview"
            className="row-preview"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <AnimatePresence mode="popLayout">
              <motion.img
                key={photo.src + photo.position}
                src={photo.src}
                alt=""
                style={{ objectPosition: photo.position }}
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
