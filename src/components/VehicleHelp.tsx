import { Check, CircleHelp } from "lucide-react";
import { vehicleHelp } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

export const VehicleHelp = () => (
  <section className="page-section narrow" aria-labelledby="vehicle-title">
    <SectionHeading
      eyebrow="Vehicle help"
      title="Which cars do we *work on*?"
      lead="If it has wheels, glass and paint, a technician can probably help."
    />
    <div className="vehicle-grid">
      <Reveal>
        <SpotlightCard className="vehicle-card">
          <h3>What is supported</h3>
          <ul>
            {vehicleHelp.supported.map((line) => (
              <li key={line}>
                <Check size={16} /> {line}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>
      <Reveal delay={0.1}>
        <SpotlightCard className="vehicle-card">
          <h3>
            <CircleHelp size={18} /> Why is the VIN optional?
          </h3>
          <p>{vehicleHelp.vinNote}</p>
          <p>{vehicleHelp.notSure}</p>
        </SpotlightCard>
      </Reveal>
    </div>
  </section>
);
