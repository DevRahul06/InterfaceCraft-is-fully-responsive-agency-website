import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { partnerBenefits, partnerRequirements, partnerSteps, payoutRules } from "../data/content";
import { site } from "../data/site";
import { IconCards } from "../components/IconCards";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { SpotlightCard } from "../components/ui/SpotlightCard";

const JoinButton = () =>
  site.partnerAppUrl ? (
    <a className="cta-button" href={site.partnerAppUrl} target="_blank" rel="noreferrer">
      Join as a partner <ArrowUpRight size={16} />
    </a>
  ) : (
    <Link className="cta-button" to="/contact">
      Join as a partner <ArrowUpRight size={16} />
    </Link>
  );

export const PartnersPage = () => {
  usePageMeta("Become a partner", "Join Scuff as a technician. Get paid jobs near you, keep 75% to 85% of the service price, and work when you want.", "/partners");
  return (
    <>
      <section className="page-section">
        <SectionHeading
          as="h1"
          eyebrow="Become a partner"
          title="Get paid jobs, on *your schedule*."
          lead="Scuff sends customers to you. You do the work you are good at, and keep most of the price."
        />
        <Reveal>
          <div className="center-cta">
            <JoinButton />
          </div>
        </Reveal>
      </section>

      <section className="page-section" aria-labelledby="why-join">
        <SectionHeading eyebrow="Why join" title="Built for *technicians*." />
        <IconCards items={partnerBenefits} columns="four" />
      </section>

      <section className="page-section narrow" aria-labelledby="join-steps">
        <SectionHeading eyebrow="How to join" title="Six steps to your *first job*." />
        <ol className="join-steps">
          {partnerSteps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.06}>
              <span className="join-number">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="page-section narrow" aria-labelledby="requirements">
        <SectionHeading eyebrow="Requirements" title="What you *need*." />
        <Reveal>
          <SpotlightCard className="vehicle-card">
            <ul>
              {partnerRequirements.map((line) => (
                <li key={line}>
                  <Check size={16} /> {line}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </section>

      <section className="page-section narrow" aria-labelledby="payouts">
        <SectionHeading
          eyebrow="Earnings & payouts"
          title="How and when you *get paid*."
          lead="Your share is 75% to 85% of the service price, based on your rating and number of reviews."
        />
        <ul className="payout-grid">
          {payoutRules.map((rule, index) => (
            <Reveal as="li" key={rule.label} delay={index * 0.08}>
              <SpotlightCard className="payout-card">
                <span>{rule.label}</span>
                <strong>{rule.value}</strong>
                <p>{rule.note}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <div className="center-cta">
            <JoinButton />
          </div>
        </Reveal>
      </section>
    </>
  );
};
