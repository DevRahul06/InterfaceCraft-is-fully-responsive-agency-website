/**
 * Privacy-friendly analytics. Nothing loads until the visitor allows it, and only
 * when VITE_PLAUSIBLE_DOMAIN is set (Plausible is cookieless and stores no personal data).
 */
const CONSENT_KEY = "scuff-analytics-consent";

export type Consent = "granted" | "denied" | null;

export const readConsent = (): Consent => {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
};

export const saveConsent = (value: Exclude<Consent, null>) => {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage can be blocked (private mode); the choice then lasts for this visit only.
  }
  if (value === "granted") loadAnalytics();
};

export const loadAnalytics = () => {
  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
  if (!domain || document.querySelector("script[data-analytics]")) return;
  const script = document.createElement("script");
  script.defer = true;
  script.dataset.domain = domain;
  script.dataset.analytics = "plausible";
  script.src = "https://plausible.io/js/script.js";
  document.head.appendChild(script);
};
