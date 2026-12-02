import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { pricingPoints } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SERVICE_PRICE = 49;
const PROMO_PERCENT = 10;
const DISCOUNT = (SERVICE_PRICE * PROMO_PERCENT) / 100;
const TOTAL = SERVICE_PRICE - DISCOUNT;

const CountUp = ({ to, prefix = "$" }: { to: number; prefix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!inView || reduce) {
      node.textContent = `${prefix}${to.toFixed(2)}`;
      return;
    }
    const controls = animate(0, to, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        node.textContent = `${prefix}${value.toFixed(2)}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to, prefix]);

  return <span ref={ref}>{prefix}0.00</span>;
};

type PricingSectionProps = { standalone?: boolean };

export const PricingSection = ({ standalone = false }: PricingSectionProps) => (
  <section className="page-section" id="pricing" aria-labelledby="pricing-title">
    <SectionHeading
      as={standalone ? "h1" : "h2"}
      eyebrow="Pricing & transparency"
      title="The price you see is the *price you pay*."
      lead="No quotes after the fact. Pay in the app, and get refunded automatically if no technician accepts."
    />
    <div className="pricing-layout">
      <ol className="ledger">
        {pricingPoints.map((point, index) => (
          <Reveal as="li" key={point.title} delay={0.04} variant={index % 2 === 0 ? "left" : "right"} className="ledger-row">
            <span className="ledger-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="ledger-text">
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </div>
            <span className="ledger-tick" aria-hidden="true" />
          </Reveal>
        ))}
      </ol>
      <Reveal delay={0.1} variant="tilt" className="receipt-wrap">
        <div className="receipt" aria-label="Example receipt">
          <span className="receipt-tag">EXAMPLE</span>
          <h3>Curb Rash repair</h3>
          <dl>
            <div>
              <dt>Service</dt>
              <dd><CountUp to={SERVICE_PRICE} /></dd>
            </div>
            <div className="promo">
              <dt>Promo code ({PROMO_PERCENT}% off)</dt>
              <dd>−<CountUp to={DISCOUNT} /></dd>
            </div>
            <div className="total">
              <dt>You pay</dt>
              <dd><CountUp to={TOTAL} /></dd>
            </div>
          </dl>
          <p>Taxes, where they apply, appear on your booking summary before you pay.</p>
        </div>
      </Reveal>
    </div>
  </section>
);
