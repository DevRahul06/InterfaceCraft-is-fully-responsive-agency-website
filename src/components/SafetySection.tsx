import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { safetyPoints } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type SafetySectionProps = { standalone?: boolean };

/**
 * Left: the heading stays put while you read. Right: the six promises stack on top of each other as you scroll
 * (each card sticks, the next one slides over it). A different shape from the card grids elsewhere on the page.
 */
export const SafetySection = ({ standalone = false }: SafetySectionProps) => (
  <section className="page-section safety-split" aria-labelledby="safety-title">
    <div className="safety-aside">
      <SectionHeading
        as={standalone ? "h1" : "h2"}
        align="left"
        eyebrow="Safety & trust"
        title="Technicians you can *trust* at your door."
        lead="Every technician is vetted and verified, every job is rated, and you are protected if the work is not right."
      />
      <div className="safety-shield" aria-hidden="true">
        <span className="ring ring-1" />
        <span className="ring ring-2" />
        <span className="ring ring-3" />
        <ShieldCheck size={44} />
      </div>
      {!standalone && (
        <Reveal>
          <Link className="text-link" to="/safety">
            How we keep you safe <ArrowRight size={15} />
          </Link>
        </Reveal>
      )}
    </div>

    <ol className="safety-stack">
      {safetyPoints.map((point, index) => {
        const Icon = point.icon;
        return (
          <li className="safety-card" style={{ "--i": index } as CSSProperties} key={point.title}>
            <span className="safety-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="safety-icon">
              <Icon size={26} />
            </span>
            <div>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  </section>
);
