import { useEffect, useState } from "react";
import { isLiteMotion } from "../hooks/useLiteMotion";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const KEY = "scuff-intro-seen";
const LETTERS = "SCUFF".split("");

const alreadySeen = () => {
  try {
    return window.sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

/** Brand intro curtain, shown once per visit. Skipped for reduced motion. */
export const Intro = () => {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => !alreadySeen());

  useEffect(() => {
    if (!show) return;
    if (reduce) {
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setShow(false), isLiteMotion() ? 1300 : 1900);
    try {
      window.sessionStorage.setItem(KEY, "1");
    } catch {
      // Storage blocked: the intro simply plays again next visit.
    }
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          role="presentation"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="intro-glow" />
          <motion.img
            src="/logo-192.webp"
            alt=""
            width={96}
            height={96}
            initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="intro-word" aria-hidden="true">
            {LETTERS.map((letter, index) => (
              <span key={index} className="intro-mask">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.35 + index * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </div>
          <div className="intro-bar" aria-hidden="true">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
