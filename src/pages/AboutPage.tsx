import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { aboutValues } from "../data/content";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SpotlightCard } from "../components/ui/SpotlightCard";
import { ReviewsSection } from "../components/ReviewsSection";
import { GallerySection } from "../components/GallerySection";
import { DownloadSection } from "../components/DownloadSection";

export const AboutPage = () => {
  usePageMeta("About us", "Scuff brings vetted technicians to your door. Learn our story and what we stand for: speed, precision and performance.", "/about");
  return (
    <>
      <section className="page-section narrow">
        <SectionHeading
          as="h1"
          eyebrow="About us"
          title="More than a color. A *mindset*."
          lead="Scuff exists so that fixing your car never means losing your day."
        />
        <Reveal>
          <div className="prose">
            <p>
              Taking a car to a workshop means dropping it off, finding a ride and waiting. For a scuffed wheel or a
              chipped windshield, that is a lot of effort. We built Scuff to flip that around: you book in the app, and a
              vetted technician comes to wherever your car is parked.
            </p>
            <p>
              Our mission is simple: make car care fast, transparent and trustworthy. You see the price before you book,
              you pay up front, you can chat with the technician and follow the work, and if something is not right we
              make it right.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <figure className="about-photo">
            <img src="/photos/tech.webp" alt="A Scuff technician checking a car wheel in a driveway at sunset" loading="lazy" width={1200} height={800} />
          </figure>
        </Reveal>
        <ul className="values-grid">
          {aboutValues.map((value, index) => (
            <Reveal as="li" key={value.title} delay={index * 0.08}>
              <SpotlightCard className="icon-card">
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <Link className="text-link" to="/partners">
            Work with us as a technician <ArrowRight size={15} />
          </Link>
        </Reveal>
      </section>
      <ReviewsSection />
      <GallerySection />
      <DownloadSection />
    </>
  );
};
