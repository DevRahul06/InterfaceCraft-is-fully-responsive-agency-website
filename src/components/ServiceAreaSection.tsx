import { MapPin } from "lucide-react";
import { serviceCities } from "../data/content";
import { NotifyForm } from "./NotifyForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export const ServiceAreaSection = () => (
  <section className="page-section narrow" aria-labelledby="area-title">
    <SectionHeading
      as="h1"
      eyebrow="Service area"
      title="Where we *work*."
      lead={
        serviceCities.length > 0
          ? "Technicians come to you in these cities."
          : "We are opening city by city. Before you pay, the app checks whether a technician is available at your address."
      }
    />
    {serviceCities.length > 0 && (
      <ul className="city-list">
        {serviceCities.map((city, index) => (
          <Reveal as="li" key={city} delay={index * 0.05}>
            <MapPin size={16} /> {city}
          </Reveal>
        ))}
      </ul>
    )}
    <Reveal>
      <div className="notify-card">
        <h2>Not in your city yet?</h2>
        <p>Leave your email and we will tell you when technicians reach you.</p>
        <NotifyForm />
      </div>
    </Reveal>
  </section>
);
