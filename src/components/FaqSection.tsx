import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { faqs, type Faq } from "../data/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { MotionAccordion } from "./ui/MotionAccordion";

const groups: ("All" | Faq["group"])[] = ["All", "Booking", "Payments", "Service"];

type FaqSectionProps = { standalone?: boolean; limit?: number };

export const FaqSection = ({ standalone = false, limit }: FaqSectionProps) => {
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const filtered = faqs.filter((faq) => group === "All" || faq.group === group);
  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="page-section narrow" id="faq" aria-labelledby="faq-title">
      <SectionHeading
        as={standalone ? "h1" : "h2"}
        eyebrow="Faq"
        title="Questions, *answered*."
        lead="Everything about booking, payment, refunds and what happens when you are not home."
      />
      {standalone && (
        <div className="category-tabs" role="group" aria-label="Filter questions">
          {groups.map((name) => (
            <button
              key={name}
              type="button"
              className={`category-tab${name === group ? " active" : ""}`}
              aria-pressed={name === group}
              onClick={() => setGroup(name)}
            >
              <span>{name}</span>
            </button>
          ))}
        </div>
      )}
      <Reveal>
        {/* key resets the open item when the filter changes */}
        <MotionAccordion key={group + (limit ?? "")} items={visible.map(({ question, answer }) => ({ question, answer }))} />
      </Reveal>
      {!standalone && (
        <Reveal>
          <Link className="text-link" to="/faq">
            See all questions <ArrowRight size={15} />
          </Link>
        </Reveal>
      )}
    </section>
  );
};
