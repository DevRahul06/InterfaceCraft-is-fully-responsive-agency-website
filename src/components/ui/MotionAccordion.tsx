/**
 * Motion FAQs Accordion — adapted from 21st.dev "Unlumen Motion Faqs Accordion"
 * by Léo Wicki (Unlumen UI, MIT). Changes: imports from framer-motion, styled with
 * the site's own CSS (.acc-* in site.css), and the open item is controlled
 * internally with a reduced-motion fallback.
 */
import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

export type MotionAccordionItem = {
  question: React.ReactNode;
  answer: React.ReactNode;
};

type ItemProps = {
  item: MotionAccordionItem;
  isOpen: boolean;
  onToggle: () => void;
  itemId: string;
  panelId: string;
  reduce: boolean;
};

const AccordionItem = ({ item, isOpen, onToggle, itemId, panelId, reduce }: ItemProps) => {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = React.useState(0);

  React.useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setContentHeight(el.scrollHeight));
    observer.observe(el);
    setContentHeight(el.scrollHeight);
    return () => observer.disconnect();
  }, []);

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 340, damping: 34, mass: 0.9 };

  return (
    <motion.div
      layout={!reduce}
      className={`acc-item${isOpen ? " is-open" : ""}`}
      transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
      animate={{ scale: isOpen || reduce ? 1 : 0.985 }}
      initial={false}
      style={{ originX: 0.5, originY: 0 }}
    >
      <button
        id={itemId}
        type="button"
        aria-controls={panelId}
        aria-expanded={isOpen}
        onClick={onToggle}
        className="acc-trigger"
      >
        <span className="acc-question">{item.question}</span>
        <motion.span
          aria-hidden="true"
          className="acc-icon"
          initial={false}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 28 }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path
              d={isOpen ? "M1 7h12" : "M7 1v12M1 7h12"}
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </motion.span>
      </button>

      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={itemId}
        initial={false}
        animate={{ height: isOpen ? contentHeight : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ height: spring, opacity: { duration: reduce ? 0 : 0.2, ease: "easeOut" } }}
        style={{ overflow: "hidden" }}
      >
        <motion.div
          ref={contentRef}
          className="acc-panel"
          animate={{ y: isOpen || reduce ? 0 : -8 }}
          transition={spring}
        >
          <p>{item.answer}</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const MotionAccordion = ({ items }: { items: MotionAccordionItem[] }) => {
  const baseId = `acc-${React.useId().replace(/:/g, "")}`;
  const reduce = useReducedMotion() ?? false;
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <div className="acc-list">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex((prev) => (prev === index ? null : index))}
          itemId={`${baseId}-trigger-${index}`}
          panelId={`${baseId}-panel-${index}`}
          reduce={reduce}
        />
      ))}
    </div>
  );
};
