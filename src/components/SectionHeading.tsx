import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLiteMotion } from "../hooks/useLiteMotion";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  /** Wrap words in *asterisks* to colour them orange. */
  title: string;
  lead?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

type Token = { word: string; accent: boolean; tight: boolean };

const tokenize = (title: string): Token[] => {
  const tokens: Token[] = [];
  let previous = "";
  for (const part of title.split(/(\*[^*]+\*)/g).filter(Boolean)) {
    const accent = part.startsWith("*") && part.endsWith("*");
    const text = accent ? part.slice(1, -1) : part;
    const words = text.split(" ");
    words.forEach((word, i) => {
      if (!word) return;
      // A word glued to the previous one (punctuation after an accent) gets no gap.
      const glued = i === 0 && !text.startsWith(" ") && !previous.endsWith(" ") && tokens.length > 0;
      if (glued) tokens[tokens.length - 1].tight = true;
      tokens.push({ word, accent, tight: false });
    });
    previous = text;
  }
  return tokens;
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const liteWord: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const word: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const SectionHeading = ({ eyebrow, title, lead, align = "center", as = "h2" }: SectionHeadingProps) => {
  const Tag = motion[as];
  const reduce = useReducedMotion();
  const lite = useLiteMotion();
  const tokens = tokenize(title);
  const plain = tokens.map((t) => t.word).join(" ");

  return (
    <div className={`section-heading align-${align}`}>
      <Reveal>
        <span className="eyebrow">
          <span className="eyebrow-dot" /> {eyebrow}
        </span>
      </Reveal>
      <Tag
        className="section-title"
        aria-label={plain}
        variants={container}
        initial={reduce ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
      >
        {tokens.map((token, index) => (
          <span className={`title-mask${token.tight ? " tight" : ""}`} aria-hidden="true" key={`${token.word}-${index}`}>
            <motion.span className={`title-word${token.accent ? " accent" : ""}`} variants={lite ? liteWord : word}>
              {token.word}
            </motion.span>
          </span>
        ))}
      </Tag>
      {lead && (
        <Reveal delay={0.2}>
          <p className="section-lead">{lead}</p>
        </Reveal>
      )}
    </div>
  );
};
