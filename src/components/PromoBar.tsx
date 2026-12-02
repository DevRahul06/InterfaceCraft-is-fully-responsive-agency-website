import { useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { promo } from "../data/content";

const storageKey = (id: string) => `scuff-promo-${id}`;

const wasDismissed = (id: string) => {
  try {
    return window.sessionStorage.getItem(storageKey(id)) === "1";
  } catch {
    return false;
  }
};

/** Site-wide offer banner. Hidden unless `promo` is set in data/content.ts. */
export const PromoBar = () => {
  const offer = promo;
  const [hidden, setHidden] = useState(() => (offer ? wasDismissed(offer.id) : true));
  if (!offer || hidden) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      window.sessionStorage.setItem(storageKey(offer.id), "1");
    } catch {
      // Ignore blocked storage; the banner just returns on the next visit.
    }
  };

  return (
    <div className="promo-bar" role="region" aria-label="Offer">
      <p>
        {offer.text} Use code <strong>{offer.code}</strong>.
      </p>
      <Link to="/download">Get the app</Link>
      <button type="button" onClick={dismiss} aria-label="Dismiss offer">
        <X size={16} />
      </button>
    </div>
  );
};
