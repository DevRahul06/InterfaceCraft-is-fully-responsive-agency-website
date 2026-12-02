import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { loadAnalytics, readConsent, saveConsent } from "../lib/analytics";

/** Asks before enabling analytics. Declining keeps the site fully working. */
export const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = readConsent();
    if (consent === "granted") loadAnalytics();
    setVisible(consent === null);
  }, []);

  const choose = (value: "granted" | "denied") => {
    saveConsent(value);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cookie-banner"
          role="dialog"
          aria-label="Privacy choices"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
        >
          <p>
            We use privacy-friendly analytics to improve the site. No ads, no tracking across sites.{" "}
            <Link to="/legal/privacy-policy">Privacy Policy</Link>
          </p>
          <div>
            <button type="button" className="ghost-button" onClick={() => choose("denied")}>
              Essential only
            </button>
            <button type="button" className="cta-button" onClick={() => choose("granted")}>
              Allow analytics
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
